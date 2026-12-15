'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Loader2,
  Lock,
  PlayCircle,
  Trophy,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';
import { InteractiveLessonPlayer } from '@/components/InteractiveLessonPlayer';
import { getCourseById } from '@/data/courses';
import {
  enrollInCourse,
  getCourseProgress,
  isLessonUnlocked,
  submitLessonAttempt,
} from '@/lib/learningService';
import {
  CourseProgress,
  PASSING_SCORE_PERCENT,
} from '@/types/linglob';

const COPY = {
  es: {
    backToCourses: 'Volver a Cursos',
    notFoundTitle: 'Curso no encontrado',
    notFoundDesc: 'El curso que buscas no existe o fue movido.',
    englishLabel: 'Inglés',
    frenchLabel: 'Francés',
    beginnerLabel: 'Nivel Principiante (A1)',
    intermediateLabel: 'Nivel Intermedio (B1)',
    hoursWord: 'horas estimadas',
    progressTitle: 'Tu registro académico en este curso',
    completionLabel: 'Avance del curso',
    averageLabel: 'Promedio de notas',
    approvedLabel: 'Lecciones aprobadas',
    statusCompleted: 'Curso Completado',
    statusInProgress: 'En Progreso',
    syllabusTitle: 'Contenido secuencial del curso',
    syllabusRule: `Cada lección se desbloquea al aprobar la anterior con al menos ${PASSING_SCORE_PERCENT}%.`,
    passedBadge: 'Aprobada',
    availableBadge: 'Disponible',
    lockedBadge: 'Bloqueada',
    bestScore: 'Mejor nota',
    attemptsWord: 'intentos',
    lastAttempt: 'Último intento',
    lockedMessage:
      'Debes aprobar la lección anterior para desbloquear esta sección.',
  },
  en: {
    backToCourses: 'Back to Courses',
    notFoundTitle: 'Course not found',
    notFoundDesc: 'The course you are looking for does not exist or was moved.',
    englishLabel: 'English',
    frenchLabel: 'French',
    beginnerLabel: 'Beginner Level (A1)',
    intermediateLabel: 'Intermediate Level (B1)',
    hoursWord: 'estimated hours',
    progressTitle: 'Your academic record in this course',
    completionLabel: 'Course progress',
    averageLabel: 'Average grade',
    approvedLabel: 'Lessons passed',
    statusCompleted: 'Course Completed',
    statusInProgress: 'In Progress',
    syllabusTitle: 'Sequential course syllabus',
    syllabusRule: `Each lesson unlocks once you pass the previous one with at least ${PASSING_SCORE_PERCENT}%.`,
    passedBadge: 'Passed',
    availableBadge: 'Available',
    lockedBadge: 'Locked',
    bestScore: 'Best grade',
    attemptsWord: 'attempts',
    lastAttempt: 'Last attempt',
    lockedMessage:
      'You must pass the previous lesson to unlock this section.',
  },
};

function CourseDetailContent() {
  const params = useParams<{ id: string }>();
  const courseId = Array.isArray(params?.id) ? params.id[0] : params?.id;
  const course = courseId ? getCourseById(courseId) : undefined;

  const { firebaseUser, locale, refreshProfile } = useAuth();
  const t = COPY[locale];

  const [progress, setProgress] = useState<CourseProgress | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [lockNotice, setLockNotice] = useState<string | null>(null);

  const loadProgress = useCallback(async () => {
    if (!firebaseUser || !course) return;
    setLoadingProgress(true);
    try {
      await enrollInCourse(firebaseUser.uid, course.id);
      const data = await getCourseProgress(firebaseUser.uid, course.id);
      setProgress(data);

      const sortedLessons = [...course.lessons].sort(
        (a, b) => a.order - b.order
      );
      const firstPendingUnlocked =
        sortedLessons.find(
          (lesson) =>
            isLessonUnlocked(course, lesson.id, data) &&
            !(data?.completedLessonIds ?? []).includes(lesson.id)
        ) ?? sortedLessons[0];

      setActiveLessonId((prev) => prev || firstPendingUnlocked?.id || '');
    } catch (err) {
      console.error('Error al cargar progreso del curso:', err);
    } finally {
      setLoadingProgress(false);
    }
  }, [firebaseUser, course]);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  if (!course) {
    return (
      <DashboardShell>
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">
            {t.notFoundTitle}
          </h1>
          <p className="text-base text-slate-600">{t.notFoundDesc}</p>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToCourses}</span>
          </Link>
        </div>
      </DashboardShell>
    );
  }

  const sortedLessons = [...course.lessons].sort((a, b) => a.order - b.order);
  const activeLesson =
    sortedLessons.find((l) => l.id === activeLessonId) ?? sortedLessons[0];
  const activeIndex = sortedLessons.findIndex(
    (l) => l.id === activeLesson.id
  );
  const nextLesson =
    activeIndex >= 0 && activeIndex + 1 < sortedLessons.length
      ? sortedLessons[activeIndex + 1]
      : null;

  const completedCount = progress?.completedLessonIds.length ?? 0;
  const progressPercent = progress?.progressPercent ?? 0;
  const averageScore = progress?.averageScore ?? 0;
  const isCourseCompleted = progress?.status === 'completed';

  const handleCompleteAttempt = async (scorePercent: number) => {
    if (!firebaseUser) {
      throw new Error('Sesión no activa');
    }

    const result = await submitLessonAttempt(
      firebaseUser.uid,
      course,
      activeLesson.id,
      scorePercent
    );
    setProgress(result.progress);
    await refreshProfile();

    return {
      lessonResult: result.lessonResult,
      passedNow: result.passedNow,
    };
  };

  const handleSelectLesson = (lessonId: string) => {
    const unlocked = isLessonUnlocked(course, lessonId, progress);
    if (!unlocked) {
      setLockNotice(t.lockedMessage);
      return;
    }
    setLockNotice(null);
    setActiveLessonId(lessonId);
  };

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-slate-600 hover:text-slate-900 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToCourses}</span>
          </Link>

          <span
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold ${
              isCourseCompleted
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-blue-100 text-blue-800'
            }`}
          >
            {isCourseCompleted ? (
              <Trophy className="w-4 h-4" />
            ) : (
              <BookOpen className="w-4 h-4" />
            )}
            <span>
              {isCourseCompleted ? t.statusCompleted : t.statusInProgress}
            </span>
          </span>
        </div>

        {/* Encabezado académico del curso y resumen tangible del avance */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-xs space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-blue-700">
              <span>
                {course.language === 'french' ? t.frenchLabel : t.englishLabel}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-600">
                {course.level === 'intermediate'
                  ? t.intermediateLabel
                  : t.beginnerLabel}
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1 text-slate-500 font-medium normal-case">
                <Clock className="w-4 h-4" />
                <span>
                  {course.estimatedHours} {t.hoursWord}
                </span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              {course.title[locale]}
            </h1>
            <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
              {course.description[locale]}
            </p>
          </div>

          <div className="pt-5 border-t border-slate-100">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              {t.progressTitle}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold text-slate-600">
                  <span>{t.completionLabel}</span>
                  <span className="text-slate-900 font-bold">
                    {progressPercent}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      isCourseCompleted ? 'bg-emerald-600' : 'bg-blue-700'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-600">
                  {t.averageLabel}
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {averageScore > 0 ? `${averageScore}%` : '—'}
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-600">
                  {t.approvedLabel}
                </p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {completedCount} / {sortedLessons.length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {loadingProgress ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 flex items-center justify-center">
            <Loader2 className="w-8 h-8 animate-spin text-blue-700" />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Barra lateral de temario secuencial con candados y notas reales */}
            <aside className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  {t.syllabusTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {t.syllabusRule}
                </p>
              </div>

              {lockNotice && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs sm:text-sm text-amber-900 flex items-start gap-2">
                  <Lock className="w-4 h-4 shrink-0 mt-0.5 text-amber-700" />
                  <span>{lockNotice}</span>
                </div>
              )}

              <div className="space-y-2.5">
                {sortedLessons.map((lesson) => {
                  const unlocked = isLessonUnlocked(
                    course,
                    lesson.id,
                    progress
                  );
                  const passed =
                    progress?.completedLessonIds.includes(lesson.id) ?? false;
                  const resultRecord = progress?.lessonResults?.[lesson.id];
                  const isActive = lesson.id === activeLesson.id;

                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => handleSelectLesson(lesson.id)}
                      className={`w-full text-left rounded-xl border p-4 transition cursor-pointer ${
                        isActive
                          ? 'border-blue-700 bg-blue-50/70 ring-1 ring-blue-700/20'
                          : unlocked
                          ? 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50'
                          : 'border-slate-200 bg-slate-50/80 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2.5 min-w-0">
                          {passed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                          ) : unlocked ? (
                            <PlayCircle className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                          ) : (
                            <Lock className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                          )}
                          <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                              {locale === 'es'
                                ? `Lección ${lesson.order}`
                                : `Lesson ${lesson.order}`}
                            </p>
                            <p
                              className={`text-sm sm:text-base font-bold leading-snug mt-0.5 ${
                                unlocked ? 'text-slate-900' : 'text-slate-500'
                              }`}
                            >
                              {lesson.title[locale]}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${
                            passed
                              ? 'bg-emerald-100 text-emerald-800'
                              : unlocked
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {passed
                            ? t.passedBadge
                            : unlocked
                            ? t.availableBadge
                            : t.lockedBadge}
                        </span>
                      </div>

                      {resultRecord && (
                        <div className="mt-2.5 pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                          <span>
                            {resultRecord.passed
                              ? `${t.bestScore}: `
                              : `${t.lastAttempt}: `}
                            <strong className="text-slate-900">
                              {resultRecord.passed
                                ? resultRecord.bestScore
                                : resultRecord.lastScore}
                              %
                            </strong>
                          </span>
                          <span>
                            {resultRecord.attempts} {t.attemptsWord}
                          </span>
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Área principal: Reproductor de la lección activa */}
            <div className="lg:col-span-8">
              <InteractiveLessonPlayer
                key={activeLesson.id}
                lesson={activeLesson}
                courseLanguage={course.language}
                locale={locale}
                previousResult={progress?.lessonResults?.[activeLesson.id]}
                hasNextLesson={Boolean(nextLesson)}
                onCompleteAttempt={handleCompleteAttempt}
                onGoToNextLesson={() => {
                  if (nextLesson) {
                    setLockNotice(null);
                    setActiveLessonId(nextLesson.id);
                  }
                }}
              />
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}

export default function CourseDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-700 border-t-transparent" />
        </div>
      }
    >
      <CourseDetailContent />
    </Suspense>
  );
}