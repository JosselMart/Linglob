'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Loader2,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  InteractiveExercise,
  Lesson,
  LessonResult,
  PASSING_SCORE_PERCENT,
  SupportedLocale,
} from '@/types/linglob';

interface InteractiveLessonPlayerProps {
  lesson: Lesson;
  courseLanguage: 'english' | 'french';
  locale: SupportedLocale;
  previousResult?: LessonResult;
  hasNextLesson: boolean;
  onCompleteAttempt: (scorePercent: number) => Promise<{
    lessonResult: LessonResult;
    passedNow: boolean;
  }>;
  onGoToNextLesson: () => void;
}

type PlayerPhase = 'study' | 'practice' | 'result';

function deterministicShuffle<T>(items: T[], seedText: string): T[] {
  const copy = [...items];
  let seed = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    seed ^= seedText.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }
  for (let i = copy.length - 1; i > 0; i -= 1) {
    seed = Math.imul(seed ^ (seed >>> 15), 2246822507);
    const j = Math.abs(seed) % (i + 1);
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^[.,!?;:¿¡\s]+|[.,!?;:¿¡\s]+$/g, '')
    .replace(/\s+/g, ' ');
}

const COPY = {
  es: {
    stepStudy: '1. Estudio',
    stepPractice: '2. Práctica',
    stepResult: '3. Evaluación',
    keyConcept: 'Explicación de la lección',
    examplesTitle: 'Ejemplos y pronunciación',
    listen: 'Escuchar',
    listenSlow: 'Lento',
    startPractice: 'Comenzar práctica evaluada',
    practiceInfo: 'Consta de {count} ejercicios interactivos. Requiere {pass}% para aprobar.',
    exerciseOf: 'Ejercicio {current} de {total}',
    correctCountLabel: 'Aciertos actuales',
    typeLabels: {
      multiple_choice: 'Selección múltiple',
      listening: 'Comprensión auditiva',
      fill_blank: 'Completar texto',
      word_order: 'Construir oración',
      matching: 'Emparejar conceptos',
    },
    playAudio: 'Reproducir audio',
    playAudioSlow: 'Reproducir lento (0.75x)',
    typePlaceholder: 'Escribe tu respuesta aquí...',
    showHint: 'Ver pista',
    hideHint: 'Ocultar pista',
    selectedOrderLabel: 'Tu oración:',
    availableWordsLabel: 'Toca las palabras en orden:',
    emptyTrayHint: 'Selecciona las palabras de abajo para formar la oración.',
    clearOrder: 'Limpiar',
    matchingLeftTitle: 'Expresión',
    matchingRightTitle: 'Significado',
    matchingHelper: 'Toca una expresión de la izquierda y luego su significado de la derecha.',
    checkAnswer: 'Verificar respuesta',
    nextExercise: 'Siguiente ejercicio',
    finishLesson: 'Finalizar y guardar nota',
    savingResult: 'Guardando calificación...',
    correctBanner: '¡Respuesta correcta!',
    incorrectBanner: 'Respuesta incorrecta',
    expectedAnswer: 'Respuesta esperada:',
    passedTitle: '¡Lección aprobada!',
    failedTitle: 'Aún no alcanzas el mínimo aprobatorio',
    passedDesc:
      'Alcanzaste el {pass}% mínimo requerido. Tu calificación quedó registrada y ya puedes continuar.',
    failedDesc:
      'Obtuviste {score}%, pero necesitas al menos {pass}% para aprobar y desbloquear la siguiente lección.',
    scoreLabel: 'Calificación obtenida',
    hitsLabel: 'Aciertos',
    bestScoreLabel: 'Mejor nota guardada',
    attemptsLabel: 'Intentos registrados',
    retryBtn: 'Reintentar lección',
    reviewTheoryBtn: 'Repasar explicación',
    nextLessonBtn: 'Ir a la siguiente lección',
    courseDoneNote: '¡Completaste todas las lecciones de este curso!',
    previousBestBanner: 'Ya aprobaste esta lección con {score}% ({attempts} intentos). Puedes repasarla cuando quieras.',
  },
  en: {
    stepStudy: '1. Study',
    stepPractice: '2. Practice',
    stepResult: '3. Evaluation',
    keyConcept: 'Lesson explanation',
    examplesTitle: 'Examples & pronunciation',
    listen: 'Listen',
    listenSlow: 'Slow',
    startPractice: 'Start graded practice',
    practiceInfo: 'Includes {count} interactive exercises. Requires {pass}% to pass.',
    exerciseOf: 'Exercise {current} of {total}',
    correctCountLabel: 'Current correct',
    typeLabels: {
      multiple_choice: 'Multiple choice',
      listening: 'Listening comprehension',
      fill_blank: 'Fill in the blank',
      word_order: 'Sentence builder',
      matching: 'Match pairs',
    },
    playAudio: 'Play audio',
    playAudioSlow: 'Play slow (0.75x)',
    typePlaceholder: 'Type your answer here...',
    showHint: 'Show hint',
    hideHint: 'Hide hint',
    selectedOrderLabel: 'Your sentence:',
    availableWordsLabel: 'Tap the words in order:',
    emptyTrayHint: 'Select the tiles below to build the sentence.',
    clearOrder: 'Clear',
    matchingLeftTitle: 'Expression',
    matchingRightTitle: 'Meaning',
    matchingHelper: 'Select an expression on the left, then tap its match on the right.',
    checkAnswer: 'Check answer',
    nextExercise: 'Next exercise',
    finishLesson: 'Finish & save score',
    savingResult: 'Saving score...',
    correctBanner: 'Correct answer!',
    incorrectBanner: 'Incorrect answer',
    expectedAnswer: 'Expected answer:',
    passedTitle: 'Lesson passed!',
    failedTitle: 'Minimum passing score not reached yet',
    passedDesc:
      'You reached the {pass}% passing threshold. Your grade is saved and the next step is unlocked.',
    failedDesc:
      'You scored {score}%, but you need at least {pass}% to pass and unlock the next lesson.',
    scoreLabel: 'Score achieved',
    hitsLabel: 'Correct',
    bestScoreLabel: 'Best saved score',
    attemptsLabel: 'Total attempts',
    retryBtn: 'Retry lesson',
    reviewTheoryBtn: 'Review explanation',
    nextLessonBtn: 'Go to next lesson',
    courseDoneNote: 'You have completed every lesson in this course!',
    previousBestBanner: 'You already passed this lesson with {score}% ({attempts} attempts). Feel free to review it anytime.',
  },
};

export function InteractiveLessonPlayer({
  lesson,
  courseLanguage,
  locale,
  previousResult,
  hasNextLesson,
  onCompleteAttempt,
  onGoToNextLesson,
}: InteractiveLessonPlayerProps) {
  const t = COPY[locale];
  const speechLang = courseLanguage === 'french' ? 'fr-FR' : 'en-US';
  const exercises: InteractiveExercise[] = useMemo(
    () => lesson.interactiveExercises ?? [],
    [lesson.interactiveExercises]
  );

  const [phase, setPhase] = useState<PlayerPhase>('study');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);

  // Estados por tipo de ejercicio
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [fillText, setFillText] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [selectedTokenIndices, setSelectedTokenIndices] = useState<number[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({});

  // Revisión del ejercicio actual
  const [checked, setChecked] = useState(false);
  const [isCurrentCorrect, setIsCurrentCorrect] = useState(false);

  // Guardado final
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [savedResult, setSavedResult] = useState<LessonResult | null>(null);

  const currentExercise = exercises[currentIndex];

  const shuffledWordBank = useMemo(() => {
    if (!currentExercise || currentExercise.type !== 'word_order') return [];
    const combined = [
      ...currentExercise.correctTokens,
      ...(currentExercise.distractorTokens ?? []),
    ];
    return deterministicShuffle(combined, currentExercise.id);
  }, [currentExercise]);

  const shuffledRightPairs = useMemo(() => {
    if (!currentExercise || currentExercise.type !== 'matching') return [];
    return deterministicShuffle(
      currentExercise.pairs,
      `${currentExercise.id}-right`
    );
  }, [currentExercise]);

  const speakPhrase = (text: string, lang: 'en-US' | 'fr-FR', slow = false) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = slow ? 0.72 : 0.96;
    window.speechSynthesis.speak(utterance);
  };

  const resetExerciseState = () => {
    setSelectedOption(null);
    setFillText('');
    setShowHint(false);
    setSelectedTokenIndices([]);
    setSelectedLeftId(null);
    setMatchedPairs({});
    setChecked(false);
    setIsCurrentCorrect(false);
  };

  const startPractice = () => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setFinalScore(null);
    setSaveError(null);
    resetExerciseState();
    setPhase('practice');
  };

  const canCheckCurrent = (): boolean => {
    if (!currentExercise || checked) return false;
    if (
      currentExercise.type === 'multiple_choice' ||
      currentExercise.type === 'listening'
    ) {
      return selectedOption !== null;
    }
    if (currentExercise.type === 'fill_blank') {
      return fillText.trim().length > 0;
    }
    if (currentExercise.type === 'word_order') {
      return selectedTokenIndices.length > 0;
    }
    if (currentExercise.type === 'matching') {
      return (
        Object.keys(matchedPairs).length === currentExercise.pairs.length
      );
    }
    return false;
  };

  const handleCheck = () => {
    if (!currentExercise || checked) return;

    let passed = false;

    if (
      currentExercise.type === 'multiple_choice' ||
      currentExercise.type === 'listening'
    ) {
      passed = selectedOption === currentExercise.correctAnswerIndex;
    } else if (currentExercise.type === 'fill_blank') {
      const normalized = normalizeAnswer(fillText);
      passed = currentExercise.acceptedAnswers.some(
        (ans) => normalizeAnswer(ans) === normalized
      );
    } else if (currentExercise.type === 'word_order') {
      const userSentence = selectedTokenIndices
        .map((idx) => shuffledWordBank[idx])
        .join(' ');
      const expectedSentence = currentExercise.correctTokens.join(' ');
      passed = normalizeAnswer(userSentence) === normalizeAnswer(expectedSentence);
    } else if (currentExercise.type === 'matching') {
      passed = currentExercise.pairs.every(
        (pair) => matchedPairs[pair.id] === pair.id
      );
    }

    setIsCurrentCorrect(passed);
    setChecked(true);
    if (passed) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextOrFinish = async () => {
    if (currentIndex + 1 < exercises.length) {
      setCurrentIndex((prev) => prev + 1);
      resetExerciseState();
      return;
    }

    const total = Math.max(1, exercises.length);
    const computedScore = Math.round((correctCount / total) * 100);
    setFinalScore(computedScore);
    setSaving(true);
    setSaveError(null);

    try {
      const response = await onCompleteAttempt(computedScore);
      setSavedResult(response.lessonResult);
      setPhase('result');
    } catch (err) {
      setSaveError(
        err instanceof Error
          ? err.message
          : 'No se pudo guardar tu calificación.'
      );
    } finally {
      setSaving(false);
    }
  };

  const getExpectedAnswerText = (ex: InteractiveExercise): string => {
    if (ex.type === 'multiple_choice' || ex.type === 'listening') {
      return ex.options[locale][ex.correctAnswerIndex];
    }
    if (ex.type === 'fill_blank') {
      return ex.acceptedAnswers[0];
    }
    if (ex.type === 'word_order') {
      return ex.correctTokens.join(' ');
    }
    return ex.pairs
      .map((p) => `${p.phrase} → ${p.translation[locale]}`)
      .join(' · ');
  };

  const pairColorClasses = [
    'bg-blue-50 border-blue-400 text-blue-900',
    'bg-emerald-50 border-emerald-400 text-emerald-900',
    'bg-amber-50 border-amber-400 text-amber-900',
    'bg-indigo-50 border-indigo-400 text-indigo-900',
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Barra superior de pasos de la lección */}
      <div className="bg-slate-50 border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
            {locale === 'es'
              ? `Lección ${lesson.order}`
              : `Lesson ${lesson.order}`}
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
            {lesson.title[locale]}
          </h2>
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
          <span
            className={`px-3 py-1.5 rounded-lg ${
              phase === 'study'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-200/70 text-slate-600'
            }`}
          >
            {t.stepStudy}
          </span>
          <span
            className={`px-3 py-1.5 rounded-lg ${
              phase === 'practice'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-200/70 text-slate-600'
            }`}
          >
            {t.stepPractice}
          </span>
          <span
            className={`px-3 py-1.5 rounded-lg ${
              phase === 'result'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-200/70 text-slate-600'
            }`}
          >
            {t.stepResult}
          </span>
        </div>
      </div>

      {/* FASE 1: ESTUDIO DE TEORÍA Y EJEMPLOS */}
      {phase === 'study' && (
        <div className="p-6 sm:p-8 space-y-8">
          {previousResult?.passed && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm sm:text-base text-emerald-900 flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <span>
                {t.previousBestBanner
                  .replace('{score}', String(previousResult.bestScore))
                  .replace('{attempts}', String(previousResult.attempts))}
              </span>
            </div>
          )}

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {lesson.summary[locale]}
          </p>

          <section className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-700" />
              <span>{t.keyConcept}</span>
            </h3>
            <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
              {lesson.content[locale]}
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">
              {t.examplesTitle}
            </h3>
            <div className="space-y-3">
              {lesson.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="text-lg font-semibold text-slate-900">
                      {ex.phrase}
                    </p>
                    <p className="text-base text-slate-600">
                      {ex.translation[locale]}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakPhrase(ex.phrase, speechLang, false)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 px-3.5 py-2 text-sm font-semibold text-slate-800 transition cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4 text-blue-700" />
                      <span>{t.listen}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakPhrase(ex.phrase, speechLang, true)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                    >
                      <span>{t.listenSlow}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-slate-600">
              {t.practiceInfo
                .replace('{count}', String(exercises.length))
                .replace('{pass}', String(PASSING_SCORE_PERCENT))}
            </p>
            <button
              type="button"
              onClick={startPractice}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3.5 text-base transition cursor-pointer shrink-0"
            >
              <span>{t.startPractice}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* FASE 2: PRÁCTICA PASO A PASO (1 EJERCICIO A LA VEZ) */}
      {phase === 'practice' && currentExercise && (
        <div className="p-6 sm:p-8 space-y-6">
          {/* Progreso de ejercicios */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base">
              <span className="font-bold text-slate-900">
                {t.exerciseOf
                  .replace('{current}', String(currentIndex + 1))
                  .replace('{total}', String(exercises.length))}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-slate-600">
                  {t.correctCountLabel}:{' '}
                  <strong className="text-emerald-700">{correctCount}</strong>
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold">
                  {t.typeLabels[currentExercise.type]}
                </span>
              </div>
            </div>

            <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{
                  width: `${((currentIndex + (checked ? 1 : 0)) / exercises.length) * 100}%`,
                }}
              />
            </div>
          </div>

          {/* TIPO 1 y TIPO 4: SELECCIÓN MÚLTIPLE / COMPRENSIÓN AUDITIVA */}
          {(currentExercise.type === 'multiple_choice' ||
            currentExercise.type === 'listening') && (
            <div className="space-y-5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                {currentExercise.type === 'multiple_choice'
                  ? currentExercise.question[locale]
                  : currentExercise.instruction[locale]}
              </h3>

              {currentExercise.audioPhrase && (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      speakPhrase(
                        currentExercise.audioPhrase!,
                        currentExercise.audioLang ?? speechLang,
                        false
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 text-base font-semibold transition cursor-pointer"
                  >
                    <Volume2 className="w-5 h-5" />
                    <span>{t.playAudio}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      speakPhrase(
                        currentExercise.audioPhrase!,
                        currentExercise.audioLang ?? speechLang,
                        true
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-4 py-3 text-sm sm:text-base font-semibold transition cursor-pointer"
                  >
                    <span>{t.playAudioSlow}</span>
                  </button>
                </div>
              )}

              <div className="space-y-3">
                {currentExercise.options[locale].map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOpt = idx === currentExercise.correctAnswerIndex;

                  let styleClass =
                    'border-slate-200 bg-white text-slate-800 hover:border-blue-400 hover:bg-blue-50/40';
                  if (checked) {
                    if (isCorrectOpt) {
                      styleClass =
                        'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isSelected && !isCorrectOpt) {
                      styleClass =
                        'border-red-400 bg-red-50 text-red-900';
                    } else {
                      styleClass = 'border-slate-200 bg-slate-50 text-slate-400';
                    }
                  } else if (isSelected) {
                    styleClass =
                      'border-blue-700 bg-blue-50 text-blue-950 font-semibold ring-2 ring-blue-700/20';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={checked}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left rounded-xl border-2 px-5 py-4 text-base sm:text-lg transition flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {checked && isCorrectOpt && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {checked && isSelected && !isCorrectOpt && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TIPO 2: COMPLETAR ESCRIBIENDO */}
          {currentExercise.type === 'fill_blank' && (
            <div className="space-y-5">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                {currentExercise.instruction[locale]}
              </h3>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-lg sm:text-xl text-slate-900 leading-loose flex flex-wrap items-center gap-2.5">
                <span>{currentExercise.sentenceBefore}</span>
                <input
                  type="text"
                  disabled={checked}
                  value={fillText}
                  onChange={(e) => setFillText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && canCheckCurrent()) {
                      handleCheck();
                    }
                  }}
                  placeholder={t.typePlaceholder}
                  className="min-w-[160px] flex-1 sm:flex-none sm:w-48 rounded-xl border-2 border-slate-300 bg-white px-4 py-2 text-lg font-semibold text-blue-900 focus:outline-none focus:border-blue-700 disabled:bg-slate-100"
                />
                <span>{currentExercise.sentenceAfter}</span>
              </div>

              {currentExercise.hint && (
                <div>
                  <button
                    type="button"
                    onClick={() => setShowHint((v) => !v)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>{showHint ? t.hideHint : t.showHint}</span>
                  </button>
                  {showHint && (
                    <p className="mt-2 text-sm sm:text-base text-slate-600 bg-blue-50 border border-blue-200 rounded-xl px-4 py-2.5">
                      {currentExercise.hint[locale]}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TIPO 3: ORDENAR PALABRAS (CONSTRUCTOR DE ORACIONES) */}
          {currentExercise.type === 'word_order' && (
            <div className="space-y-5">
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {currentExercise.instruction[locale]}
                </h3>
                <p className="text-base text-slate-600">
                  {currentExercise.meaningHint[locale]}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">
                    {t.selectedOrderLabel}
                  </span>
                  {!checked && selectedTokenIndices.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedTokenIndices([])}
                      className="text-sm font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      {t.clearOrder}
                    </button>
                  )}
                </div>

                <div className="min-h-[76px] rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 flex flex-wrap items-center gap-2.5">
                  {selectedTokenIndices.length === 0 ? (
                    <span className="text-base text-slate-400">
                      {t.emptyTrayHint}
                    </span>
                  ) : (
                    selectedTokenIndices.map((bankIdx, pos) => (
                      <button
                        key={`${bankIdx}-${pos}`}
                        type="button"
                        disabled={checked}
                        onClick={() =>
                          setSelectedTokenIndices((prev) =>
                            prev.filter((_, i) => i !== pos)
                          )
                        }
                        className="rounded-xl border-2 border-blue-700 bg-white px-4 py-2 text-base sm:text-lg font-semibold text-slate-900 hover:bg-red-50 hover:border-red-300 transition cursor-pointer disabled:cursor-default"
                      >
                        {shuffledWordBank[bankIdx]}
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-semibold text-slate-700">
                  {t.availableWordsLabel}
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {shuffledWordBank.map((token, bankIdx) => {
                    const alreadyUsed = selectedTokenIndices.includes(bankIdx);
                    return (
                      <button
                        key={`${token}-${bankIdx}`}
                        type="button"
                        disabled={checked || alreadyUsed}
                        onClick={() =>
                          setSelectedTokenIndices((prev) => [...prev, bankIdx])
                        }
                        className={`rounded-xl border-2 px-4 py-2.5 text-base sm:text-lg font-medium transition ${
                          alreadyUsed
                            ? 'border-slate-200 bg-slate-100 text-slate-300 cursor-default'
                            : 'border-slate-300 bg-white text-slate-900 hover:border-blue-600 hover:bg-blue-50 cursor-pointer'
                        }`}
                      >
                        {token}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TIPO 5: EMPAREJAR CONCEPTOS */}
          {currentExercise.type === 'matching' && (
            <div className="space-y-5">
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {currentExercise.instruction[locale]}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-1">
                  {t.matchingHelper}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Columna izquierda */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.matchingLeftTitle}
                  </p>
                  {currentExercise.pairs.map((pair, idx) => {
                    const assignedRightId = matchedPairs[pair.id];
                    const isSelected = selectedLeftId === pair.id;
                    const colorClass = assignedRightId
                      ? pairColorClasses[idx % pairColorClasses.length]
                      : isSelected
                      ? 'bg-blue-50 border-blue-700 text-blue-950 ring-2 ring-blue-700/20'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-slate-400';

                    const checkHighlight = checked
                      ? assignedRightId === pair.id
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                        : 'border-red-400 bg-red-50 text-red-900'
                      : colorClass;

                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={checked}
                        onClick={() => setSelectedLeftId(pair.id)}
                        className={`w-full text-left rounded-xl border-2 px-4 py-3.5 text-base font-semibold transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${checkHighlight}`}
                      >
                        <span>{pair.phrase}</span>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-white/80 border border-current/20">
                          {idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Columna derecha */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {t.matchingRightTitle}
                  </p>
                  {shuffledRightPairs.map((rightItem) => {
                    const linkedLeftIndex = currentExercise.pairs.findIndex(
                      (p) => matchedPairs[p.id] === rightItem.id
                    );
                    const isLinked = linkedLeftIndex !== -1;

                    let styleClass = isLinked
                      ? pairColorClasses[linkedLeftIndex % pairColorClasses.length]
                      : selectedLeftId
                      ? 'bg-white border-slate-300 text-slate-900 hover:border-blue-600'
                      : 'bg-slate-50 border-slate-200 text-slate-700';

                    if (checked) {
                      const linkedLeftPair =
                        linkedLeftIndex !== -1
                          ? currentExercise.pairs[linkedLeftIndex]
                          : null;
                      styleClass =
                        linkedLeftPair?.id === rightItem.id
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-950'
                          : 'border-red-400 bg-red-50 text-red-900';
                    }

                    return (
                      <button
                        key={rightItem.id}
                        type="button"
                        disabled={checked || !selectedLeftId}
                        onClick={() => {
                          if (!selectedLeftId) return;
                          setMatchedPairs((prev) => {
                            const next = { ...prev };
                            for (const key of Object.keys(next)) {
                              if (next[key] === rightItem.id) {
                                delete next[key];
                              }
                            }
                            next[selectedLeftId] = rightItem.id;
                            return next;
                          });
                          setSelectedLeftId(null);
                        }}
                        className={`w-full text-left rounded-xl border-2 px-4 py-3.5 text-base font-medium transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${styleClass}`}
                      >
                        <span>{rightItem.translation[locale]}</span>
                        {isLinked && (
                          <span className="text-xs font-bold px-2 py-0.5 rounded bg-white/80 border border-current/20">
                            {linkedLeftIndex + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* FEEDBACK INMEDIATO TRAS VERIFICAR */}
          {checked && (
            <div
              className={`rounded-2xl border p-5 space-y-2 ${
                isCurrentCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-red-50 border-red-300 text-red-950'
              }`}
            >
              <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold">
                {isCurrentCorrect ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                ) : (
                  <XCircle className="w-6 h-6 text-red-700 shrink-0" />
                )}
                <span>
                  {isCurrentCorrect ? t.correctBanner : t.incorrectBanner}
                </span>
              </div>

              {!isCurrentCorrect && (
                <p className="text-sm sm:text-base font-semibold">
                  {t.expectedAnswer}{' '}
                  <span className="underline">
                    {getExpectedAnswerText(currentExercise)}
                  </span>
                </p>
              )}

              <p className="text-sm sm:text-base leading-relaxed opacity-90">
                {currentExercise.explanation[locale]}
              </p>
            </div>
          )}

          {saveError && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-800">
              {saveError}
            </div>
          )}

          {/* BOTÓN PRINCIPAL DE ACCIÓN */}
          <div className="pt-4 border-t border-slate-200 flex justify-end">
            {!checked ? (
              <button
                type="button"
                disabled={!canCheckCurrent()}
                onClick={handleCheck}
                className="rounded-xl bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white font-semibold px-6 py-3.5 text-base transition cursor-pointer disabled:cursor-not-allowed"
              >
                {t.checkAnswer}
              </button>
            ) : (
              <button
                type="button"
                disabled={saving}
                onClick={handleNextOrFinish}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold px-6 py-3.5 text-base transition cursor-pointer"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{t.savingResult}</span>
                  </>
                ) : (
                  <>
                    <span>
                      {currentIndex + 1 < exercises.length
                        ? t.nextExercise
                        : t.finishLesson}
                    </span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* FASE 3: RESULTADO FINAL Y DESBLOQUEO */}
      {phase === 'result' && finalScore !== null && (
        <div className="p-6 sm:p-10 text-center max-w-2xl mx-auto space-y-6">
          <div
            className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${
              finalScore >= PASSING_SCORE_PERCENT
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-amber-100 text-amber-700'
            }`}
          >
            {finalScore >= PASSING_SCORE_PERCENT ? (
              <Award className="w-9 h-9" />
            ) : (
              <RotateCcw className="w-8 h-8" />
            )}
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {finalScore >= PASSING_SCORE_PERCENT
                ? t.passedTitle
                : t.failedTitle}
            </h3>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {finalScore >= PASSING_SCORE_PERCENT
                ? t.passedDesc.replace('{pass}', String(PASSING_SCORE_PERCENT))
                : t.failedDesc
                    .replace('{score}', String(finalScore))
                    .replace('{pass}', String(PASSING_SCORE_PERCENT))}
            </p>
          </div>

          {/* Métricas reales guardadas en Firestore */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-left">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {t.scoreLabel}
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {finalScore}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {t.hitsLabel}
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {correctCount}/{exercises.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {t.bestScoreLabel}
              </p>
              <p className="text-2xl font-bold text-blue-700 mt-1">
                {savedResult?.bestScore ?? finalScore}%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {t.attemptsLabel}
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-1">
                {savedResult?.attempts ?? 1}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              type="button"
              onClick={() => setPhase('study')}
              className="rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-5 py-3 text-base font-semibold text-slate-700 transition cursor-pointer"
            >
              {t.reviewTheoryBtn}
            </button>

            <button
              type="button"
              onClick={startPractice}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 px-5 py-3 text-base font-semibold text-blue-800 transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.retryBtn}</span>
            </button>

            {(finalScore >= PASSING_SCORE_PERCENT || savedResult?.passed) &&
              hasNextLesson && (
                <button
                  type="button"
                  onClick={onGoToNextLesson}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 px-6 py-3 text-base font-semibold text-white transition cursor-pointer"
                >
                  <span>{t.nextLessonBtn}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              )}
          </div>

          {(finalScore >= PASSING_SCORE_PERCENT || savedResult?.passed) &&
            !hasNextLesson && (
              <p className="text-base font-semibold text-emerald-700 pt-2">
                {t.courseDoneNote}
              </p>
            )}
        </div>
      )}
    </div>
  );
}