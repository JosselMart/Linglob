'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Loader2,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';
import { SupportedLocale } from '@/types/linglob';

interface AnalysisResult {
  cefrLevel: string;
  score: number;
  summary: string;
  correctedText: string;
  grammarNotes: string[];
  vocabularyNotes: string[];
  pronunciationTips: string[];
  recommendedCourseId: string;
  recommendationReason: string;
  recommendedCourse?: {
    id: string;
    titleEs: string;
    titleEn: string;
  };
}

const COPY = {
  es: {
    title: 'Análisis con IA',
    subtitle: 'Obtén feedback instantáneo sobre tu escritura.',
    submitCardTitle: 'Envía tu texto',
    textLabel: 'Texto para analizar',
    placeholder:
      "Escribe o pega tu texto aquí... por ejemplo: 'Yesterday I went to the store and bought some fruits.'",
    languageLabel: 'Idioma',
    optionsLabel: 'Opciones de Feedback',
    grammar: 'Gramática',
    vocabulary: 'Vocabulario',
    pronunciation: 'Pronunciación',
    submitBtn: 'Obtener Feedback',
    analyzingBtn: 'Analizando con IA...',
    resultsCardTitle: 'Resultados del Feedback',
    emptyResults: 'Tu feedback aparecerá aquí una vez que envíes tu texto.',
    levelLabel: 'Nivel estimado',
    scoreLabel: 'Puntaje',
    correctedTitle: 'Texto corregido',
    listen: 'Escuchar',
    copy: 'Copiar',
    copied: 'Copiado',
    grammarTitle: 'Notas de Gramática',
    vocabularyTitle: 'Sugerencias de Vocabulario',
    pronunciationTitle: 'Guía de Pronunciación',
    recommendedTitle: 'Curso recomendado para ti',
    openCourse: 'Ir al curso',
    selectOneWarning: 'Selecciona al menos una opción de feedback.',
  },
  en: {
    title: 'AI Writing Analysis',
    subtitle: 'Get instant feedback on your writing.',
    submitCardTitle: 'Submit your text',
    textLabel: 'Text to analyze',
    placeholder:
      "Write or paste your text here... for example: 'Yesterday I went to the store and bought some fruits.'",
    languageLabel: 'Language',
    optionsLabel: 'Feedback Options',
    grammar: 'Grammar',
    vocabulary: 'Vocabulary',
    pronunciation: 'Pronunciation',
    submitBtn: 'Get Feedback',
    analyzingBtn: 'Analyzing with AI...',
    resultsCardTitle: 'Feedback Results',
    emptyResults: 'Your feedback will appear here once you submit your text.',
    levelLabel: 'Estimated level',
    scoreLabel: 'Score',
    correctedTitle: 'Corrected version',
    listen: 'Listen',
    copy: 'Copy',
    copied: 'Copied',
    grammarTitle: 'Grammar Notes',
    vocabularyTitle: 'Vocabulary Suggestions',
    pronunciationTitle: 'Pronunciation Guide',
    recommendedTitle: 'Recommended course for you',
    openCourse: 'Go to course',
    selectOneWarning: 'Select at least one feedback option.',
  },
};

export default function AnalysisPage() {
  const router = useRouter();
 const { firebaseUser: user, profile, loading, locale } = useAuth();
  const t = COPY[locale];

  const [text, setText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState<'en' | 'fr'>('en');
  const [grammar, setGrammar] = useState(true);
  const [vocabulary, setVocabulary] = useState(true);
  const [pronunciation, setPronunciation] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [loading, user, router]);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!grammar && !vocabulary && !pronunciation) {
      setErrorMsg(t.selectOneWarning);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/ai/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          targetLanguage,
          uiLocale: locale,
          options: { grammar, vocabulary, pronunciation },
          enrolledCourseIds: profile?.courseIds ?? [],
          completedLessonsCount: profile?.completedLessonsCount ?? 0,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Error al analizar el texto.');
      }

      setResult(data);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Error inesperado al analizar.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleSpeakCorrected = () => {
    if (
      !result?.correctedText ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(result.correctedText);
    utterance.lang = targetLanguage === 'fr' ? 'fr-FR' : 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  const handleCopy = async () => {
    if (!result?.correctedText) return;
    await navigator.clipboard.writeText(result.correctedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <DashboardShell>
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
            {t.title}
          </h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Tarjeta izquierda: Formulario */}
          <form
            onSubmit={handleAnalyze}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900">
              {t.submitCardTitle}
            </h2>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                {t.textLabel}
              </label>
              <textarea
                rows={7}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.placeholder}
                required
                className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-slate-700">
                {t.languageLabel}
              </label>
              <select
                value={targetLanguage}
                onChange={(e) =>
                  setTargetLanguage(e.target.value as 'en' | 'fr')
                }
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </div>

            <div className="space-y-2.5">
              <span className="block text-sm font-semibold text-slate-700">
                {t.optionsLabel}
              </span>
              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={grammar}
                    onChange={(e) => setGrammar(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>{t.grammar}</span>
                </label>

                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vocabulary}
                    onChange={(e) => setVocabulary(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>{t.vocabulary}</span>
                </label>

                <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pronunciation}
                    onChange={(e) => setPronunciation(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>{t.pronunciation}</span>
                </label>
              </div>
            </div>

            {errorMsg && (
              <div className="px-3.5 py-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !text.trim()}
              className="w-full rounded-xl bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white font-semibold py-3 px-4 text-sm inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{t.analyzingBtn}</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>{t.submitBtn}</span>
                </>
              )}
            </button>
          </form>

          {/* Tarjeta derecha: Resultados */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 min-h-[450px] flex flex-col">
            <h2 className="text-xl font-bold text-slate-900 mb-4">
              {t.resultsCardTitle}
            </h2>

            {!result ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-500 py-14 space-y-3">
                <Wand2 className="w-9 h-9 text-slate-400" />
                <p className="text-sm max-w-xs">{t.emptyResults}</p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold">
                    {t.levelLabel}: {result.cefrLevel}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold">
                    {t.scoreLabel}: {result.score}/100
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {result.summary}
                </p>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      {t.correctedTitle}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSpeakCorrected}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{t.listen}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-800"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copied ? t.copied : t.copy}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-slate-900">
                    {result.correctedText}
                  </p>
                </div>

                {result.grammarNotes.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-slate-900">
                      {t.grammarTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
                      {result.grammarNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.vocabularyNotes.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-slate-900">
                      {t.vocabularyTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
                      {result.vocabularyNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.pronunciationTips.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold text-slate-900">
                      {t.pronunciationTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-600">
                      {result.pronunciationTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.recommendedCourse && (
                  <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4 space-y-2">
                    <div className="flex items-center gap-2 text-blue-700 text-xs font-bold uppercase tracking-wide">
                      <Sparkles className="w-4 h-4" />
                      <span>{t.recommendedTitle}</span>
                    </div>
                    <p className="font-bold text-slate-900 text-sm">
                      {locale === 'en'
                        ? result.recommendedCourse.titleEn
                        : result.recommendedCourse.titleEs}
                    </p>
                    <p className="text-xs text-slate-600">
                      {result.recommendationReason}
                    </p>
                    <Link
                      href={`/courses/${result.recommendedCourse.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 pt-1"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{t.openCourse}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}