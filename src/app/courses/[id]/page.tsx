'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  BookOpen,
  Award,
  Loader2,
  ArrowRight,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { getCourseById } from '@/data/courses';
import {
  completeLessonWithStreak,
  getCourseProgress,
} from '@/lib/learningService';
import { CourseProgress } from '@/types/linglob';

function CourseDetailContent() {
  const params = useParams<{ id: string }>();
  const courseId = params?.id ?? '';
  const course = getCourseById(courseId);

  const { firebaseUser, locale, refreshProfile } = useAuth();

  const [progress, setProgress] = useState<CourseProgress | null>(null);
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedExercises, setCheckedExercises] = useState<Record<string, boolean>>({});
  const [savingLesson, setSavingLesson] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!firebaseUser || !course) return;
      const currentProgress = await getCourseProgress(firebaseUser.uid, course.id);
      if (active) setProgress(currentProgress);
    }
    load();
    return () => {
      active = false;
    };
  }, [firebaseUser, course]);

  const isEs = locale === 'es';

  if (!course) {
    return (
      <DashboardShell>
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
          <h1 className="text-lg font-bold text-slate-900">
            {isEs ? 'Curso no encontrado' : 'Course not found'}
          </h1>
          <Link
            href="/courses"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#6495ED] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            {isEs ? 'Volver a Cursos' : 'Back to Courses'}
          </Link>
        </div>
      </DashboardShell>
    );
  }

  const activeLesson = course.lessons[activeLessonIndex];
  const completedIds = progress?.completedLessonIds ?? [];
  const isLessonCompleted = completedIds.includes(activeLesson.id);
  const isCourseCompleted = progress?.status === 'completed';
  const progressPercent = progress?.progressPercent ?? 0;

  const handleSelectOption = (exerciseId: string, optionIndex: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [exerciseId]: optionIndex }));
    setCheckedExercises((prev) => ({ ...prev, [exerciseId]: true }));
  };

  const handleCompleteLesson = async () => {
    if (!firebaseUser) return;
    setSavingLesson(true);
    setFeedbackBanner(null);

    try {
      const updated = await completeLessonWithStreak(
        firebaseUser.uid,
        course,
        activeLesson.id
      );
      setProgress(updated);
      await refreshProfile();

      if (updated.status === 'completed') {
        setFeedbackBanner(
          isEs
            ? '¡Felicidades! Completaste todas las lecciones y cerraste el curso como Completado.'
            : 'Congratulations! You finished all lessons and completed this course.'
        );
      } else {
        setFeedbackBanner(
          isEs
            ? '¡Lección completada! Tu progreso y racha diaria se guardaron en Firestore.'
            : 'Lesson completed! Your progress and daily streak were saved.'
        );
      }
    } catch (error) {
      console.error('Error al completar lección:', error);
    } finally {
      setSavingLesson(false);
    }
  };

  const handleSelectLesson = (index: number) => {
    setActiveLessonIndex(index);
    setFeedbackBanner(null);
  };

  return (
    <DashboardShell>
      {/* Enlace superior de regreso */}
      <div className="mb-4">
        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#6495ED]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{isEs ? 'Volver a todos los cursos' : 'Back to all courses'}</span>
        </Link>
      </div>

      {/* Cabecera del curso con progreso real */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 mb-6 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#6495ED]">
                {course.language === 'english' ? 'English' : 'Français'}
              </span>
              {isCourseCompleted ? (
                <span className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                  <Award className="h-3 w-3" />
                  {isEs ? 'Curso Completado' : 'Course Completed'}
                </span>
              ) : (
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-600">
                  {isEs ? 'En progreso' : 'In progress'}
                </span>
              )}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              {course.title[locale]}
            </h1>
          </div>

          <div className="sm:w-56">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-slate-500">
                {completedIds.length}/{course.lessons.length} {isEs ? 'lecciones' : 'lessons'}
              </span>
              <span className="font-bold text-slate-900">{progressPercent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  isCourseCompleted ? 'bg-emerald-500' : 'bg-[#6495ED]'
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contenido en 2 columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de lecciones */}
        <aside className="rounded-xl border border-slate-200 bg-white p-4 h-fit">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3 px-2">
            {isEs ? 'Contenido del curso' : 'Course Curriculum'}
          </h2>
          <div className="space-y-1.5">
            {course.lessons.map((lesson, idx) => {
              const done = completedIds.includes(lesson.id);
              const isActive = idx === activeLessonIndex;

              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => handleSelectLesson(idx)}
                  className={`w-full flex items-start gap-2.5 rounded-lg p-3 text-left transition cursor-pointer ${
                    isActive
                      ? 'bg-blue-50/70 border border-[#6495ED]/60'
                      : 'hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-300 mt-0.5 shrink-0" />
                  )}
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">
                      {isEs ? `Lección ${lesson.order}` : `Lesson ${lesson.order}`}
                    </p>
                    <p
                      className={`text-xs font-medium ${
                        isActive ? 'text-slate-900' : 'text-slate-700'
                      }`}
                    >
                      {lesson.title[locale]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Área principal de estudio y ejercicios */}
        <section className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6495ED] mb-1">
              <BookOpen className="h-4 w-4" />
              <span>
                {isEs
                  ? `Lección ${activeLesson.order} de ${course.lessons.length}`
                  : `Lesson ${activeLesson.order} of ${course.lessons.length}`}
              </span>
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {activeLesson.title[locale]}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {activeLesson.summary[locale]}
            </p>
          </div>

          <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              {isEs ? 'Explicación clave' : 'Key Explanation'}
            </h3>
            <p className="text-sm leading-relaxed text-slate-700">
              {activeLesson.content[locale]}
            </p>
          </div>

          {/* Ejemplos prácticos */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
              {isEs ? 'Ejemplos en contexto' : 'Examples in Context'}
            </h3>
            <div className="space-y-2.5">
              {activeLesson.examples.map((ex, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-slate-200 px-4 py-3 bg-white"
                >
                  <p className="text-sm font-semibold text-slate-900">{ex.phrase}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {ex.translation[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Ejercicios interactivos */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-3">
              {isEs ? 'Práctica rápida' : 'Quick Practice'}
            </h3>
            <div className="space-y-4">
              {activeLesson.exercises.map((exercise, exIndex) => {
                const selected = selectedAnswers[exercise.id];
                const isChecked = checkedExercises[exercise.id];
                const isCorrect = selected === exercise.correctAnswerIndex;

                return (
                  <div
                    key={exercise.id}
                    className="rounded-lg border border-slate-200 p-4 bg-slate-50/50"
                  >
                    <p className="text-sm font-medium text-slate-900 mb-3">
                      {exIndex + 1}. {exercise.question[locale]}
                    </p>
                    <div className="space-y-2">
                      {exercise.options[locale].map((option, optIdx) => {
                        const chosen = selected === optIdx;
                        const rightOption = optIdx === exercise.correctAnswerIndex;

                        let btnStyle =
                          'border-slate-200 bg-white text-slate-700 hover:bg-slate-50';
                        if (isChecked && chosen && isCorrect) {
                          btnStyle =
                            'border-emerald-400 bg-emerald-50 text-emerald-800 font-medium';
                        } else if (isChecked && chosen && !isCorrect) {
                          btnStyle =
                            'border-red-300 bg-red-50 text-red-700 font-medium';
                        } else if (isChecked && rightOption) {
                          btnStyle =
                            'border-emerald-300 bg-emerald-50/60 text-emerald-800';
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(exercise.id, optIdx)}
                            className={`w-full text-left rounded-md border px-3.5 py-2 text-xs transition cursor-pointer ${btnStyle}`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>

                    {isChecked && (
                      <p
                        className={`mt-2.5 text-xs ${
                          isCorrect ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {isCorrect
                          ? isEs
                            ? '✓ ¡Correcto! '
                            : '✓ Correct! '
                          : isEs
                          ? '✕ Casi: '
                          : '✕ Not quite: '}
                        {exercise.explanation[locale]}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {feedbackBanner && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800">
              {feedbackBanner}
            </div>
          )}

          {/* Botones inferiores */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleCompleteLesson}
              disabled={savingLesson}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold text-white transition cursor-pointer ${
                isLessonCompleted
                  ? 'bg-emerald-600 hover:bg-emerald-700'
                  : 'bg-[#6495ED] hover:bg-[#5282dc]'
              }`}
            >
              {savingLesson ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              {isLessonCompleted
                ? isEs
                  ? 'Lección completada ✓'
                  : 'Lesson completed ✓'
                : isEs
                ? 'Completar Lección y Guardar Progreso'
                : 'Complete Lesson & Save Progress'}
            </button>

            {activeLessonIndex < course.lessons.length - 1 && (
              <button
                type="button"
                onClick={() => handleSelectLesson(activeLessonIndex + 1)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition cursor-pointer"
              >
                <span>{isEs ? 'Siguiente Lección' : 'Next Lesson'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </section>
      </div>
    </DashboardShell>
  );
  
}
export default function CourseDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#fafbfc]">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#6495ED] border-t-transparent" />
        </div>
      }
    >
      <CourseDetailContent />
    </Suspense>
  );
}