'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';

interface TutorMessage {
  id: string;
  role: 'user' | 'tutor';
  text: string;
}

interface TutorCorrection {
  original: string;
  corrected: string;
  explanation: string;
}

interface TutorAnalysis {
  score: number;
  strengths: string[];
  corrections: TutorCorrection[];
  suggestedNextReply: string;
  proTip: string;
}

interface SpeechRecognitionResultItem {
  transcript: string;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<SpeechRecognitionResultItem>>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

const COPY = {
  es: {
    sectionTag: 'Laboratorio Conversacional',
    title: 'Práctica Oral Guiada',
    subtitle:
      'Conversa en inglés o francés mediante texto o voz y recibe evaluación gramatical por cada turno.',
    englishSession: 'Sesión en Inglés',
    frenchSession: 'Sesión en Francés',
    sessionHintEn: 'Practica conversación real en inglés',
    sessionHintFr: 'Practica conversación real en francés',
    beginner: 'Nivel A1 · Principiante',
    intermediate: 'Nivel B1 · Intermedio',
    advanced: 'Nivel C1 · Avanzado',
    autoVoiceOn: 'Lectura automática',
    autoVoiceOff: 'Solo texto',
    reset: 'Reiniciar sesión',
    emptyTitle: 'Inicia una conversación de práctica',
    emptyDescEn:
      'Escribe o usa el micrófono para hablar en inglés. Al terminar tu turno verás tus aciertos y correcciones en el panel derecho.',
    emptyDescFr:
      'Escribe o usa el micrófono para hablar en francés. Al terminar tu turno verás tus aciertos y correcciones en el panel derecho.',
    placeholderEn: 'Escribe o dicta tu mensaje en inglés...',
    placeholderFr: 'Escribe o dicta tu mensaje en francés...',
    analysisTitle: 'Evaluación del Turno',
    analysisEmpty:
      'Envía un mensaje escrito o hablado para revisar tu puntaje, aciertos y correcciones.',
    strengthsLabel: 'Aciertos detectados',
    correctionsLabel: 'Ajustes recomendados',
    noCorrections: 'Oración natural y gramaticalmente correcta.',
    suggestedLabel: 'Ejemplo para continuar la charla:',
    proTipTitle: 'Recomendación Pedagógica',
    proTipDefault:
      'Utiliza el micrófono para entrenar tu pronunciación en voz alta y escucha las respuestas para afinar tu comprensión auditiva.',
    listening: 'Escuchando... habla ahora',
    micUnsupported:
      'Tu navegador no soporta dictado por voz. Puedes escribir tu mensaje normalmente.',
    micError:
      'No se pudo acceder al micrófono. Revisa los permisos del navegador.',
    listenBtn: 'Escuchar pronunciación',
    startersEn: [
      'Hi! I want to practice ordering food at a restaurant.',
      'Hello! Can you ask me about my daily routine?',
    ],
    startersFr: [
      'Bonjour ! Je voudrais pratiquer une conversation au café.',
      'Salut ! Pouvez-vous me poser des questions sur ma journée ?',
    ],
  },
  en: {
    sectionTag: 'Conversational Lab',
    title: 'Guided Oral Practice',
    subtitle:
      'Practice speaking or writing in English or French and receive structured feedback on every turn.',
    englishSession: 'English Session',
    frenchSession: 'French Session',
    sessionHintEn: 'Practice real conversation in English',
    sessionHintFr: 'Practice real conversation in French',
    beginner: 'Level A1 · Beginner',
    intermediate: 'Level B1 · Intermediate',
    advanced: 'Level C1 · Advanced',
    autoVoiceOn: 'Auto voice',
    autoVoiceOff: 'Text only',
    reset: 'Reset session',
    emptyTitle: 'Start a practice conversation',
    emptyDescEn:
      'Type or use the microphone to speak in English. You will see strengths and corrections in the right panel.',
    emptyDescFr:
      'Type or use the microphone to speak in French. You will see strengths and corrections in the right panel.',
    placeholderEn: 'Type or dictate your message in English...',
    placeholderFr: 'Type or dictate your message in French...',
    analysisTitle: 'Turn Evaluation',
    analysisEmpty:
      'Send a text or voice message to inspect your score, strengths, and corrections.',
    strengthsLabel: 'Strengths detected',
    correctionsLabel: 'Recommended adjustments',
    noCorrections: 'Natural and grammatically accurate sentence.',
    suggestedLabel: 'Suggested follow-up reply:',
    proTipTitle: 'Pedagogical Recommendation',
    proTipDefault:
      'Use the microphone to train pronunciation aloud and listen to each reply to sharpen your listening comprehension.',
    listening: 'Listening... speak now',
    micUnsupported:
      'Your browser does not support voice dictation. You can type your message normally.',
    micError: 'Could not access the microphone. Check browser permissions.',
    listenBtn: 'Listen pronunciation',
    startersEn: [
      'Hi! I want to practice ordering food at a restaurant.',
      'Hello! Can you ask me about my daily routine?',
    ],
    startersFr: [
      'Bonjour ! Je voudrais pratiquer une conversation au café.',
      'Salut ! Pouvez-vous me poser des questions sur ma journée ?',
    ],
  },
};

export default function TutorPage() {
  const router = useRouter();
  const { firebaseUser: user, loading, locale } = useAuth();
  const t = COPY[locale];

  const [targetLanguage, setTargetLanguage] = useState<'en' | 'fr'>('en');
  const [level, setLevel] = useState<'beginner' | 'intermediate' | 'advanced'>(
    'beginner'
  );
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [analysis, setAnalysis] = useState<TutorAnalysis | null>(null);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [loading, user, router]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakText = (text: string, lang: 'en' | 'fr') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'fr' ? 'fr-FR' : 'en-US';
    utterance.rate = level === 'beginner' ? 0.9 : 1;
    window.speechSynthesis.speak(utterance);
  };

  const handleReset = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setMessages([]);
    setAnalysis(null);
    setErrorMsg(null);
    setInput('');
  };

  const handleLanguageChange = (newLang: 'en' | 'fr') => {
    if (newLang === targetLanguage) return;
    setTargetLanguage(newLang);
    handleReset();
  };

  const sendMessage = async (textToSend?: string) => {
    const cleanText = (textToSend ?? input).trim();
    if (!cleanText || sending) return;

    setErrorMsg(null);
    setInput('');

    const userMsg: TutorMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      text: cleanText,
    };

    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    setSending(true);

    try {
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: cleanText,
          history: messages.map((m) => ({ role: m.role, text: m.text })),
          targetLanguage,
          level,
          uiLocale: locale,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Error al conectar con el Tutor.');
      }

      const tutorMsg: TutorMessage = {
        id: `${Date.now()}-tutor`,
        role: 'tutor',
        text: data.reply,
      };

      setMessages((prev) => [...prev, tutorMsg]);
      setAnalysis({
        score: data.score ?? 85,
        strengths: Array.isArray(data.strengths) ? data.strengths : [],
        corrections: Array.isArray(data.corrections) ? data.corrections : [],
        suggestedNextReply: data.suggestedNextReply ?? '',
        proTip: data.proTip ?? t.proTipDefault,
      });

      if (autoSpeak && data.reply) {
        speakText(data.reply, targetLanguage);
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Error inesperado en el Tutor.';
      setErrorMsg(msg);
    } finally {
      setSending(false);
    }
  };

  const toggleMicrophone = () => {
    setErrorMsg(null);

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognitionAPI =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setErrorMsg(t.micUnsupported);
      return;
    }

    try {
      const recognition = new SpeechRecognitionAPI();
      recognition.lang = targetLanguage === 'fr' ? 'fr-FR' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim() ?? '';
        if (transcript) {
          setInput((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };

      recognition.onerror = () => {
        setErrorMsg(t.micError);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setErrorMsg(t.micError);
      setIsListening(false);
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-blue-700" />
      </div>
    );
  }

  const starters = targetLanguage === 'fr' ? t.startersFr : t.startersEn;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              {t.sectionTag}
            </p>
            <h1 className="text-3xl font-bold text-slate-900 mt-1">
              {t.title}
            </h1>
            <p className="text-base text-slate-600 mt-1 max-w-2xl">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1">
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  targetLanguage === 'en'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('fr')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  targetLanguage === 'fr'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Français
              </button>
            </div>

            <select
              value={level}
              onChange={(e) =>
                setLevel(
                  e.target.value as 'beginner' | 'intermediate' | 'advanced'
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm sm:text-base font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-700"
            >
              <option value="beginner">{t.beginner}</option>
              <option value="intermediate">{t.intermediate}</option>
              <option value="advanced">{t.advanced}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Panel izquierdo: Conversación */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 flex flex-col h-[600px]">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-bold text-slate-900 text-base sm:text-lg">
                    {targetLanguage === 'fr'
                      ? t.frenchSession
                      : t.englishSession}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {targetLanguage === 'fr'
                      ? t.sessionHintFr
                      : t.sessionHintEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAutoSpeak((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  {autoSpeak ? (
                    <Volume2 className="w-4 h-4 text-blue-700" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-slate-400" />
                  )}
                  <span className="hidden sm:inline">
                    {autoSpeak ? t.autoVoiceOn : t.autoVoiceOff}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.reset}</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
                    <MessageSquare className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-slate-900 text-xl">
                      {t.emptyTitle}
                    </h3>
                    <p className="text-base text-slate-600 leading-relaxed">
                      {targetLanguage === 'fr' ? t.emptyDescFr : t.emptyDescEn}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 w-full pt-2">
                    {starters.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => sendMessage(starter)}
                        className="text-left px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-base text-slate-800 transition cursor-pointer"
                      >
                        “{starter}”
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex ${
                        msg.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-base leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-slate-900 text-white rounded-br-xs'
                            : 'bg-slate-100 text-slate-900 rounded-bl-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                        {msg.role === 'tutor' && (
                          <button
                            type="button"
                            onClick={() => speakText(msg.text, targetLanguage)}
                            className="mt-2.5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                            <span>{t.listenBtn}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {sending && (
                    <div className="flex justify-start">
                      <div className="bg-slate-100 text-slate-600 rounded-2xl px-5 py-3.5 text-base inline-flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-blue-700" />
                        <span>...</span>
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </>
              )}
            </div>

            {errorMsg && (
              <div className="mx-6 mb-2 px-4 py-2.5 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-4 border-t border-slate-200 flex items-center gap-3"
            >
              <button
                type="button"
                onClick={toggleMicrophone}
                title={isListening ? t.listening : 'Mic'}
                className={`w-11 h-11 rounded-xl flex items-center justify-center transition shrink-0 cursor-pointer ${
                  isListening
                    ? 'bg-red-600 text-white animate-pulse'
                    : 'border border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-5 h-5" />
                ) : (
                  <Mic className="w-5 h-5" />
                )}
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  isListening
                    ? t.listening
                    : targetLanguage === 'fr'
                    ? t.placeholderFr
                    : t.placeholderEn
                }
                disabled={sending}
                className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-700"
              />

              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="w-11 h-11 rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white flex items-center justify-center transition shrink-0 cursor-pointer"
              >
                {sending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </form>
          </div>

          {/* Panel derecho: Evaluación del turno + Recomendación sobria */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="w-5 h-5 text-blue-700" />
                  <h2 className="font-bold text-slate-900 text-base sm:text-lg">
                    {t.analysisTitle}
                  </h2>
                </div>
                {analysis && (
                  <span className="px-3 py-1 rounded-lg bg-slate-900 text-white text-sm font-bold">
                    {analysis.score}/100
                  </span>
                )}
              </div>

              <div className="p-6">
                {!analysis ? (
                  <p className="text-base text-slate-500 text-center py-8 leading-relaxed">
                    {t.analysisEmpty}
                  </p>
                ) : (
                  <div className="space-y-5 text-base">
                    {analysis.strengths.length > 0 && (
                      <div className="space-y-2">
                        <p className="font-bold text-emerald-800 flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          <span>{t.strengthsLabel}</span>
                        </p>
                        <ul className="space-y-1.5 text-slate-700 pl-6 list-disc">
                          {analysis.strengths.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="space-y-2.5">
                      <p className="font-bold text-slate-900">
                        {t.correctionsLabel}
                      </p>
                      {analysis.corrections.length === 0 ? (
                        <p className="text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-sm sm:text-base font-medium">
                          {t.noCorrections}
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {analysis.corrections.map((c, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-amber-50 border border-amber-200 p-4 space-y-1.5"
                            >
                              <p className="line-through text-red-700 text-sm sm:text-base">
                                {c.original}
                              </p>
                              <p className="font-bold text-emerald-800 text-base">
                                {c.corrected}
                              </p>
                              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                                {c.explanation}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {analysis.suggestedNextReply && (
                      <div className="pt-3 border-t border-slate-200 space-y-2">
                        <p className="text-sm font-bold text-slate-700">
                          {t.suggestedLabel}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setInput(analysis.suggestedNextReply)
                          }
                          className="w-full text-left p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-base text-slate-800 transition cursor-pointer"
                        >
                          “{analysis.suggestedNextReply}”
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl bg-slate-900 text-white p-6 space-y-2">
              <h3 className="font-bold text-base sm:text-lg">
                {t.proTipTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {analysis?.proTip || t.proTipDefault}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}