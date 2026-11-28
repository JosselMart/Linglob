import { NextRequest, NextResponse } from 'next/server';
import { Type } from '@google/genai';
import { GEMINI_MODEL, getGeminiClient } from '@/lib/gemini';

interface AnalysisRequestBody {
  text?: string;
  targetLanguage?: 'en' | 'fr';
  uiLocale?: 'es' | 'en';
  options?: {
    grammar?: boolean;
    vocabulary?: boolean;
    pronunciation?: boolean;
  };
  enrolledCourseIds?: string[];
  completedLessonsCount?: number;
}

const COURSE_CATALOG_SUMMARY = [
  {
    id: 'ingles-desde-cero',
    language: 'en',
    level: 'beginner',
    titleEs: 'Inglés desde Cero: Fundamentos',
    titleEn: 'English from Scratch: Foundations',
  },
  {
    id: 'gramatica-intermedia-fluidez',
    language: 'en',
    level: 'intermediate',
    titleEs: 'Gramática Intermedia y Fluidez',
    titleEn: 'Intermediate Grammar & Fluency',
  },
  {
    id: 'frances-desde-cero',
    language: 'fr',
    level: 'beginner',
    titleEs: 'Francés desde Cero: Bases Esenciales',
    titleEn: 'French from Scratch: Essential Basics',
  },
  {
    id: 'frances-conversacional',
    language: 'fr',
    level: 'intermediate',
    titleEs: 'Francés Conversacional y Cultura',
    titleEn: 'Conversational French & Culture',
  },
];

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as AnalysisRequestBody;
    const text = body.text?.trim();
    const targetLanguage = body.targetLanguage === 'fr' ? 'fr' : 'en';
    const uiLocale = body.uiLocale === 'en' ? 'en' : 'es';
    const options = {
      grammar: body.options?.grammar ?? true,
      vocabulary: body.options?.vocabulary ?? true,
      pronunciation: body.options?.pronunciation ?? false,
    };
    const enrolledCourseIds = Array.isArray(body.enrolledCourseIds)
      ? body.enrolledCourseIds
      : [];
    const completedLessonsCount =
      typeof body.completedLessonsCount === 'number'
        ? body.completedLessonsCount
        : 0;

    if (!text || text.length < 3) {
      return NextResponse.json(
        {
          error:
            uiLocale === 'en'
              ? 'Please write at least a short sentence to analyze.'
              : 'Por favor escribe al menos una oración para analizar.',
        },
        { status: 400 }
      );
    }

    const languageName = targetLanguage === 'fr' ? 'French' : 'English';
    const feedbackLang = uiLocale === 'en' ? 'English' : 'Spanish';

    const selectedCriteria = [
      options.grammar ? 'Grammar' : null,
      options.vocabulary ? 'Vocabulary' : null,
      options.pronunciation ? 'Pronunciation & Stress Guide' : null,
    ]
      .filter(Boolean)
      .join(', ');

    const prompt = `Analyze the following student text written in ${languageName}.
Feedback focus areas selected by the student: ${selectedCriteria || 'Grammar, Vocabulary'}.
Write all explanations, summaries, and notes in ${feedbackLang}.
Student learning context in LinGlob:
- Enrolled course IDs: ${enrolledCourseIds.length > 0 ? enrolledCourseIds.join(', ') : 'None yet'}
- Completed lessons count: ${completedLessonsCount}

Available LinGlob courses:
${JSON.stringify(COURSE_CATALOG_SUMMARY)}

Student text:
"""
${text}
"""

Rules:
- Estimate CEFR level (A1, A2, B1, B2, C1, or C2) and overall score (0-100).
- Provide a clean corrected version of the student's text in ${languageName}.
- Only populate grammarNotes if Grammar is selected (otherwise return []).
- Only populate vocabularyNotes if Vocabulary is selected (otherwise return []).
- Only populate pronunciationTips if Pronunciation is selected (otherwise return [], otherwise give practical phonetic/stress tips for tricky words in the text).
- Recommend the single best matching course id from Available LinGlob courses based on the text's language, detected level, and whether the student still needs foundational or intermediate practice.`;

    const ai = getGeminiClient();

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: prompt,
      config: {
        systemInstruction: `You are an expert ${languageName} language evaluator for LinGlob. Return precise, encouraging, actionable feedback in ${feedbackLang}.`,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            cefrLevel: { type: Type.STRING },
            score: { type: Type.INTEGER },
            summary: { type: Type.STRING },
            correctedText: { type: Type.STRING },
            grammarNotes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            vocabularyNotes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            pronunciationTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            recommendedCourseId: { type: Type.STRING },
            recommendationReason: { type: Type.STRING },
          },
          required: [
            'cefrLevel',
            'score',
            'summary',
            'correctedText',
            'grammarNotes',
            'vocabularyNotes',
            'pronunciationTips',
            'recommendedCourseId',
            'recommendationReason',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      throw new Error('Gemini no devolvió resultados para el análisis.');
    }

    const parsed = JSON.parse(rawText);
    const matchedCourse =
      COURSE_CATALOG_SUMMARY.find((c) => c.id === parsed.recommendedCourseId) ??
      COURSE_CATALOG_SUMMARY.find((c) => c.language === targetLanguage) ??
      COURSE_CATALOG_SUMMARY[0];

    return NextResponse.json(
      {
        ...parsed,
        recommendedCourse: matchedCourse,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error en /api/ai/analysis:', error);
    const errorMessage =
      error instanceof Error
        ? error.message
        : 'Error interno al analizar el texto.';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}