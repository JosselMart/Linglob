'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Loader2,
  MessageSquare,
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';
import { SupportedLocale } from '@/types/linglob';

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
    title: 'Tutor de Simulación IA',
    subtitle: 'Chatea en inglés o francés y recibe correcciones detalladas al instante.',
    englishSession: 'Sesión de Inglés',
    frenchSession: 'Sesión de Francés',
    sessionHintEn: 'Habla o escribe en inglés',
    sessionHintFr: 'Habla o escribe en francés',
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
    autoVoiceOn: 'Voz automática',
    autoVoiceOff: 'Solo texto',
    reset: 'Reiniciar',
    emptyTitle: '¡Empieza la práctica!',
    emptyDescEn:
      'Escribe o usa el micrófono para hablar en inglés. El tutor te responderá y corregirá tu gramática.',
    emptyDescFr:
      'Escribe o usa el micrófono para hablar en francés. El tutor te responderá y corregirá tu gramática.',
    placeholderEn: 'Escribe tu mensaje en inglés...',
    placeholderFr: 'Escribe tu mensaje en francés...',
    analysisTitle: 'Análisis del Tutor',
    analysisEmpty:
      'Envía un mensaje de voz o texto para ver tus aciertos y áreas de mejora.',
    scoreLabel: 'Fluidez y precisión',
    strengthsLabel: 'Aciertos',
    correctionsLabel: 'Correcciones',
    noCorrections: '¡Excelente! Tu oración fue natural y correcta.',
    suggestedLabel: 'Puedes responder algo como:',
    proTipTitle: 'Consejo Pro',
    proTipDefault:
      'Usa el icono del micrófono para practicar tu pronunciación. El Tutor IA entenderá lo que digas y te ayudará a sonar más natural.',
    listening: 'Escuchando... habla ahora',
    micUnsupported:
      'Tu navegador no soporta dictado por voz. Puedes escribir tu mensaje normalmente.',
    micError: 'No se pudo acceder al micrófono. Revisa los permisos del navegador.',
    listenBtn: 'Escuchar',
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
    title: 'AI Simulation Tutor',
    subtitle: 'Chat in English or French and receive detailed corrections instantly.',
    englishSession: 'English Session',
    frenchSession: 'French Session',
    sessionHintEn: 'Speak or type in English',
    sessionHintFr: 'Speak or type in French',
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    autoVoiceOn: 'Auto voice',
    autoVoiceOff: 'Text only',
    reset: 'Reset',
    emptyTitle: 'Start practicing!',
    emptyDescEn:
      'Type or use the microphone to speak in English. The tutor will reply and review your grammar.',
    emptyDescFr:
      'Type or use the microphone to speak in French. The tutor will reply and review your grammar.',
    placeholderEn: 'Type your message in English...',
    placeholderFr: 'Type your message in French...',
    analysisTitle: 'Tutor Analysis',
    analysisEmpty:
      'Send a voice or text message to see your strengths and areas to improve.',
    scoreLabel: 'Fluency & accuracy',
    strengthsLabel: 'Strengths',
    correctionsLabel: 'Corrections',
    noCorrections: 'Great job! Your sentence was natural and accurate.',
    suggestedLabel: 'Suggested next reply:',
    proTipTitle: 'Pro Tip',
    proTipDefault:
      'Use the microphone icon to practice your pronunciation. The AI Tutor will understand you and help you sound more natural.',
    listening: 'Listening... speak now',
    micUnsupported:
      'Your browser does not support voice dictation. You can type your message normally.',
    micError: 'Could not access the microphone. Check browser permissions.',
    listenBtn: 'Listen',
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
  const { firebaseUser: user, profile, loading, locale } = useAuth();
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
    utterance.rate = level === 'beginner' ? 0.92 : 1;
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
        throw new Error(data.error || 'Error al conectar con el Tutor IA.');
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
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const starters = targetLanguage === 'fr' ? t.startersFr : t.startersEn;

  return (
    <DashboardShell>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
              {t.title}
            </h1>
            <p className="text-slate-500 mt-1 text-sm md:text-base">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  targetLanguage === 'en'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('fr')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  targetLanguage === 'fr'
                    ? 'bg-blue-600 text-white'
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
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="beginner">{t.beginner}</option>
              <option value="intermediate">{t.intermediate}</option>
              <option value="advanced">{t.advanced}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Panel izquierdo: Conversación */}
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col h-[560px]">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900 text-sm md:text-base">
                    {targetLanguage === 'fr'
                      ? t.frenchSession
                      : t.englishSession}
                  </h2>
                  <p className="text-xs italic text-slate-500">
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition"
                >
                  {autoSpeak ? (
                    <Volume2 className="w-4 h-4 text-blue-600" />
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
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.reset}</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-500 flex items-center justify-center">
                    <MessageSquare className="w-7 h-7" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-slate-900 text-lg">
                      {t.emptyTitle}
                    </h3>
                    <p className="text-sm text-slate-500">
                      {targetLanguage === 'fr' ? t.emptyDescFr : t.emptyDescEn}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 w-full pt-2">
                    {starters.map((starter) => (
                      <button
                        key={starter}
                        type="button"
                        onClick={() => sendMessage(starter)}
                        className="text-left px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 text-xs sm:text-sm text-slate-700 transition"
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
                        className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-blue-600 text-white rounded-br-xs'
                            : 'bg-slate-100 text-slate-800 rounded-bl-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                        {msg.role === 'tutor' && (
                          <button
                            type="button"
                            onClick={() => speakText(msg.text, targetLanguage)}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>{t.listenBtn}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  {sending && (
                    <div className="flex justify-start">
                      <div className="bg-slate-100 text-slate-500 rounded-2xl px-4 py-3 text-sm inline-flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                        <span>...</span>
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </>
              )}
            </div>

            {errorMsg && (
              <div className="mx-5 mb-2 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-4 border-t border-slate-100 flex items-center gap-2.5"
            >
              <button
                type="button"
                onClick={toggleMicrophone}
                title={isListening ? t.listening : 'Mic'}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition shrink-0 ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'border border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {isListening ? (
                  <MicOff className="w-4 h-4" />
                ) : (
                  <Mic className="w-4 h-4" />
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
                className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                disabled={sending || !input.trim()}
                className="w-10 h-10 rounded-full bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white flex items-center justify-center transition shrink-0"
              >
                {sending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </form>
          </div>

          {/* Panel derecho: Análisis + Consejo Pro */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-500" />
                  <h2 className="font-semibold text-slate-900 text-sm">
                    {t.analysisTitle}
                  </h2>
                </div>
                {analysis && (
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold">
                    {analysis.score}/100
                  </span>
                )}
              </div>

              <div className="p-5">
                {!analysis ? (
                  <p className="text-xs italic text-slate-500 text-center py-6">
                    {t.analysisEmpty}
                  </p>
                ) : (
                  <div className="space-y-4 text-xs">
                    {analysis.strengths.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="font-semibold text-emerald-700 flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{t.strengthsLabel}</span>
                        </p>
                        <ul className="space-y-1 text-slate-600 pl-5 list-disc">
                          {analysis.strengths.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="space-y-2">
                      <p className="font-semibold text-slate-800">
                        {t.correctionsLabel}
                      </p>
                      {analysis.corrections.length === 0 ? (
                        <p className="text-emerald-700 bg-emerald-50 rounded-xl p-2.5">
                          {t.noCorrections}
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {analysis.corrections.map((c, idx) => (
                            <div
                              key={idx}
                              className="rounded-xl bg-amber-50/70 border border-amber-200/70 p-2.5 space-y-1"
                            >
                              <p className="line-through text-red-600">
                                {c.original}
                              </p>
                              <p className="font-semibold text-emerald-700">
                                {c.corrected}
                              </p>
                              <p className="text-slate-600">{c.explanation}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {analysis.suggestedNextReply && (
                      <div className="pt-2 border-t border-slate-100 space-y-1.5">
                        <p className="font-semibold text-slate-700">
                          {t.suggestedLabel}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setInput(analysis.suggestedNextReply)
                          }
                          className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 text-slate-700 transition"
                        >
                          “{analysis.suggestedNextReply}”
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 text-white p-5 shadow-sm">
              <Sparkles className="w-16 h-16 text-white/15 absolute -right-2 -top-2" />
              <h3 className="font-bold text-base mb-1.5">{t.proTipTitle}</h3>
              <p className="text-xs sm:text-sm text-blue-50 leading-relaxed relative z-10">
                {analysis?.proTip || t.proTipDefault}
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}