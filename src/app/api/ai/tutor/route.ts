import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import { GEMINI_MODEL, getGeminiClient } from '@/lib/gemini';

interface TutorTurn {
  role: 'user' | 'tutor';
  text: string;
}

interface TutorRequestBody {
  message?: string;
  history?: TutorTurn[];
  targetLanguage?: 'en' | 'fr';
  level?: 'beginner' | 'intermediate' | 'advanced';
  uiLocale?: 'es' | 'en';
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as TutorRequestBody;
    const message = body.message?.trim();
    const targetLanguage = body.targetLanguage === 'fr' ? 'fr' : 'en';
    const level =
      body.level === 'intermediate' || body.level === 'advanced'
        ? body.level
        : 'beginner';
    const uiLocale = body.uiLocale === 'en' ? 'en' : 'es';
    const history = Array.isArray(body.history) ? body.history.slice(-10) : [];

    if (!message) {
      return NextResponse.json(
        {
          error:
            uiLocale === 'en'
              ? 'Please enter or speak a message first.'
              : 'Por favor escribe o dicta un mensaje primero.',
        },
        { status: 400 }
      );
    }

    const languageName = targetLanguage === 'fr' ? 'French' : 'English';
    const feedbackLang = uiLocale === 'en' ? 'English' : 'Spanish';

    const levelDescription =
      level === 'beginner'
        ? 'Beginner (A1-A2): short sentences, simple vocabulary, warm encouragement.'
        : level === 'intermediate'
        ? 'Intermediate (B1-B2): natural conversation, moderate idioms, constructive grammar notes.'
        : 'Advanced (C1): fluent, nuanced conversation, subtle phrasing improvements.';

    const conversationHistoryText =
      history.length > 0
        ? history
            .map(
              (turn) =>
                `${turn.role === 'user' ? 'Student' : 'Tutor'}: ${turn.text}`
            )
            .join('\n')
        : 'No previous messages in this session.';

    const systemInstruction = `You are an interactive language simulation tutor inside LinGlob.
- Conduct the conversation naturally in ${languageName}.
- Adapt your reply complexity to: ${levelDescription}.
- Always end your "reply" with a short, natural follow-up question in ${languageName} so the student keeps practicing.
- Write all pedagogical explanations ("strengths", "corrections[].explanation", "proTip") in ${feedbackLang}.
- Be honest and encouraging: if the student's sentence is already grammatically natural, return an empty "corrections" array and praise what they did well.
- Keep "proTip" short (1-2 sentences) and focused on pronunciation, fluency, or phrasing for this turn.`;

    const prompt = `Conversation history so far:
${conversationHistoryText}

Latest student message in ${languageName}:
"${message}"

Respond with your conversational reply in ${languageName} and structured pedagogical feedback in ${feedbackLang}.`;

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reply: {
              type: Type.STRING,
              description: `Natural conversational reply in ${languageName} including a follow-up question.`,
            },
            score: {
              type: Type.INTEGER,
              description: 'Communication quality score from 0 to 100.',
            },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: `1 to 3 positive highlights written in ${feedbackLang}.`,
            },
            corrections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  original: { type: Type.STRING },
                  corrected: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ['original', 'corrected', 'explanation'],
              },
              description: `Specific grammar or vocabulary corrections; empty if none needed.`,
            },
            suggestedNextReply: {
              type: Type.STRING,
              description: `Optional sample sentence in ${languageName} the student could say next.`,
            },
            proTip: {
              type: Type.STRING,
              description: `Practical 1-2 sentence speaking or grammar tip in ${feedbackLang}.`,
            },
          },
          required: [
            'reply',
            'score',
            'strengths',
            'corrections',
            'suggestedNextReply',
            'proTip',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      throw new Error('Gemini no devolvió contenido para el tutor.');
    }

    const parsed = JSON.parse(rawText);
    return NextResponse.json(parsed, { status: 200 });
  } catch (error) {
    console.error('Error en /api/ai/tutor:', error);
    const errorMessage =
      error instanceof Error ? error.message : 'Error interno en el Tutor IA.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}