'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  Copy,
  FileCheck2,
  Loader2,
  Volume2,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';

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
    sectionTag: 'Diagnóstico Lingüístico',
    title: 'Evaluación Escrita',
    subtitle:
      'Redacta un texto en inglés o francés para obtener revisión gramatical, nivel MCER y recomendación de curso.',
    submitCardTitle: 'Texto a evaluar',
    textLabel: 'Redacción del estudiante',
    placeholder:
      "Escribe o pega tu párrafo aquí... por ejemplo: 'Yesterday I went to the university and talked with my classmates.'",
    languageLabel: 'Idioma del texto',
    optionsLabel: 'Criterios de revisión',
    grammar: 'Gramática',
    vocabulary: 'Vocabulario',
    pronunciation: 'Guía de pronunciación',
    submitBtn: 'Evaluar texto',
    analyzingBtn: 'Evaluando redacción...',
    resultsCardTitle: 'Informe de Evaluación',
    emptyResults:
      'El diagnóstico detallado aparecerá aquí una vez que envíes tu texto.',
    levelLabel: 'Nivel MCER estimado',
    scoreLabel: 'Calificación',
    correctedTitle: 'Versión corregida sugerida',
    listen: 'Escuchar',
    copy: 'Copiar',
    copied: 'Copiado',
    grammarTitle: 'Observaciones de Gramática',
    vocabularyTitle: 'Sugerencias de Vocabulario',
    pronunciationTitle: 'Notas de Pronunciación',
    recommendedTitle: 'Curso sugerido según tu nivel',
    openCourse: 'Ir al curso recomendado',
    selectOneWarning: 'Selecciona al menos un criterio de revisión.',
  },
  en: {
    sectionTag: 'Linguistic Assessment',
    title: 'Writing Review',
    subtitle:
      'Submit a paragraph in English or French to receive grammar feedback, CEFR estimation, and a course recommendation.',
    submitCardTitle: 'Text for review',
    textLabel: 'Student composition',
    placeholder:
      "Write or paste your text here... for example: 'Yesterday I went to the university and talked with my classmates.'",
    languageLabel: 'Target language',
    optionsLabel: 'Evaluation criteria',
    grammar: 'Grammar',
    vocabulary: 'Vocabulary',
    pronunciation: 'Pronunciation guide',
    submitBtn: 'Evaluate text',
    analyzingBtn: 'Evaluating writing...',
    resultsCardTitle: 'Assessment Report',
    emptyResults:
      'Detailed feedback will appear here once you submit your writing.',
    levelLabel: 'Estimated CEFR',
    scoreLabel: 'Score',
    correctedTitle: 'Suggested corrected version',
    listen: 'Listen',
    copy: 'Copy',
    copied: 'Copied',
    grammarTitle: 'Grammar Notes',
    vocabularyTitle: 'Vocabulary Suggestions',
    pronunciationTitle: 'Pronunciation Notes',
    recommendedTitle: 'Suggested course for your level',
    openCourse: 'Open recommended course',
    selectOneWarning: 'Select at least one evaluation criterion.',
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
        <Loader2 className="w-8 h-8 animate-spin text-blue-700" />
      </div>
    );
  }

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            {t.sectionTag}
          </p>
          <h1 className="text-3xl font-bold text-slate-900 mt-1">{t.title}</h1>
          <p className="text-base text-slate-600 mt-1 max-w-2xl">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Formulario */}
          <form
            onSubmit={handleAnalyze}
            className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5"
          >
            <h2 className="text-xl font-bold text-slate-900">
              {t.submitCardTitle}
            </h2>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">
                {t.textLabel}
              </label>
              <textarea
                rows={7}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t.placeholder}
                required
                className="w-full rounded-xl border border-slate-300 bg-white p-4 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 resize-y leading-relaxed"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-bold text-slate-700">
                {t.languageLabel}
              </label>
              <select
                value={targetLanguage}
                onChange={(e) =>
                  setTargetLanguage(e.target.value as 'en' | 'fr')
                }
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
              >
                <option value="en">English</option>
                <option value="fr">Français</option>
              </select>
            </div>

            <div className="space-y-2.5">
              <span className="block text-sm font-bold text-slate-700">
                {t.optionsLabel}
              </span>
              <div className="flex flex-wrap items-center gap-5">
                <label className="inline-flex items-center gap-2.5 text-base text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={grammar}
                    onChange={(e) => setGrammar(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-700 focus:ring-blue-700"
                  />
                  <span>{t.grammar}</span>
                </label>

                <label className="inline-flex items-center gap-2.5 text-base text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vocabulary}
                    onChange={(e) => setVocabulary(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-700 focus:ring-blue-700"
                  />
                  <span>{t.vocabulary}</span>
                </label>

                <label className="inline-flex items-center gap-2.5 text-base text-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={pronunciation}
                    onChange={(e) => setPronunciation(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-700 focus:ring-blue-700"
                  />
                  <span>{t.pronunciation}</span>
                </label>
              </div>
            </div>

            {errorMsg && (
              <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting || !text.trim()}
              className="w-full rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold py-3.5 px-5 text-base inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>{t.analyzingBtn}</span>
                </>
              ) : (
                <>
                  <FileCheck2 className="w-5 h-5" />
                  <span>{t.submitBtn}</span>
                </>
              )}
            </button>
          </form>

          {/* Informe de evaluación */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 min-h-[480px] flex flex-col">
            <h2 className="text-xl font-bold text-slate-900 mb-5">
              {t.resultsCardTitle}
            </h2>

            {!result ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center text-slate-500 py-14 space-y-3">
                <BarChart3 className="w-10 h-10 text-slate-300" />
                <p className="text-base max-w-sm leading-relaxed">
                  {t.emptyResults}
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.levelLabel}
                    </p>
                    <p className="text-2xl font-bold text-blue-700 mt-1">
                      {result.cefrLevel}
                    </p>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.scoreLabel}
                    </p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {result.score}/100
                    </p>
                  </div>
                </div>

                <p className="text-base text-slate-700 leading-relaxed">
                  {result.summary}
                </p>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      {t.correctedTitle}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleSpeakCorrected}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        <span>{t.listen}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-slate-900 cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-emerald-700" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                        <span>{copied ? t.copied : t.copy}</span>
                      </button>
                    </div>
                  </div>
                  <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed">
                    {result.correctedText}
                  </p>
                </div>

                {result.grammarNotes.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">
                      {t.grammarTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-base text-slate-700">
                      {result.grammarNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.vocabularyNotes.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">
                      {t.vocabularyTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-base text-slate-700">
                      {result.vocabularyNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.pronunciationTips.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-slate-900">
                      {t.pronunciationTitle}
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-base text-slate-700">
                      {result.pronunciationTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.recommendedCourse && (
                  <div className="rounded-xl bg-blue-50 border border-blue-200 p-5 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-800">
                      {t.recommendedTitle}
                    </p>
                    <p className="font-bold text-slate-900 text-lg">
                      {locale === 'en'
                        ? result.recommendedCourse.titleEn
                        : result.recommendedCourse.titleEs}
                    </p>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {result.recommendationReason}
                    </p>
                    <Link
                      href={`/courses/${result.recommendedCourse.id}`}
                      className="inline-flex items-center gap-2 text-base font-semibold text-blue-800 hover:underline pt-1"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{t.openCourse}</span>
                      <ArrowRight className="w-4 h-4" />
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