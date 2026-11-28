import { GoogleGenAI } from '@google/genai';

export const GEMINI_MODEL = 'gemini-3.1-flash-lite';

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    throw new Error(
      'Falta configurar GEMINI_API_KEY en el archivo .env.local del servidor.'
    );
  }

  return new GoogleGenAI({ apiKey });
}