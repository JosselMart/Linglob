import { NextRequest, NextResponse } from 'next/server';
import { GEMINI_MODEL, getGeminiClient } from '@/lib/gemini';
import { COURSES_CATALOG } from '@/data/courses';

interface IncomingChatMessage {
  role: 'user' | 'model';
  text: string;
}

interface ChatRequestBody {
  messages: IncomingChatMessage[];
  locale?: 'es' | 'en';
  studentName?: string;
  enrolledCourseIds?: string[];
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const messages = Array.isArray(body.messages) ? body.messages : [];

    if (messages.length === 0) {
      return NextResponse.json(
        { error: 'Debes enviar al menos un mensaje.' },
        { status: 400 }
      );
    }

    const locale = body.locale === 'en' ? 'en' : 'es';
    const studentName = body.studentName || 'Estudiante';
    const enrolledIds = Array.isArray(body.enrolledCourseIds)
      ? body.enrolledCourseIds
      : [];

    // Construimos contexto real del catálogo y de los cursos inscritos del alumno
    const catalogSummary = COURSES_CATALOG.map(
      (c) => `- ${c.title[locale]} (${c.language}, nivel ${c.level}, ${c.lessons.length} lecciones)`
    ).join('\n');

    const enrolledTitles = COURSES_CATALOG.filter((c) =>
      enrolledIds.includes(c.id)
    )
      .map((c) => c.title[locale])
      .join(', ');

    const systemInstruction =
      locale === 'es'
        ? `Eres el asistente virtual oficial de LinGlob, una plataforma educativa de inglés y francés.
Responde en español claro, cercano y útil (salvo cuando des ejemplos en inglés o francés).
Usuario actual: ${studentName}.
Cursos en los que está inscrito actualmente: ${enrolledTitles || 'Ninguno todavía'}.
Catálogo disponible en LinGlob:
${catalogSummary}

Reglas:
1. Toma en cuenta todo el historial de mensajes para no repetir respuestas ni perder el hilo.
2. Si pregunta por dudas de inglés o francés, explícale con ejemplos breves y claros.
3. Si pregunta qué curso estudiar, recomiéndale opciones reales del catálogo anterior.
4. Sé conciso (máximo 2-3 párrafos cortos).`
        : `You are the official virtual assistant for LinGlob, an English and French learning platform.
Reply in clear, friendly English (including French examples when asked about French).
Current student: ${studentName}.
Currently enrolled courses: ${enrolledTitles || 'None yet'}.
Available LinGlob catalog:
${catalogSummary}

Rules:
1. Use the full conversation history so you never repeat canned answers or lose context.
2. When asked about English or French grammar/vocabulary, give short practical examples.
3. Recommend real courses from the catalog above when asked where to study next.
4. Keep responses concise (2-3 short paragraphs max).`;

    const ai = getGeminiClient();

    // Enviamos el historial completo en el formato oficial de Gemini (user / model)
    const contents = messages.slice(-16).map((msg) => ({
      role: msg.role === 'model' ? 'model' : 'user',
      parts: [{ text: msg.text }],
    }));

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return NextResponse.json(
        { error: 'Gemini devolvió una respuesta vacía. Intenta reformular tu pregunta.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (error: unknown) {
    console.error('Error en /api/ai/chat:', error);
    const message =
      error instanceof Error ? error.message : 'Error inesperado al conectar con Gemini.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}