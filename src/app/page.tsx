'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Flame,
  Target,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { COURSES_CATALOG } from '@/data/courses';
import { getUserProgressMap } from '@/lib/learningService';
import { CourseProgress, LessonResult } from '@/types/linglob';

interface GradeHistoryEntry {
  courseId: string;
  courseTitle: string;
  lessonId: string;
  lessonOrder: number;
  lessonTitle: string;
  result: LessonResult;
}

export default function PanelPage() {
  const { firebaseUser, profile, locale } = useAuth();
  const [progressMap, setProgressMap] = useState<Record<string, CourseProgress>>(
    {}
  );
  const [loadingProgress, setLoadingProgress] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      if (!firebaseUser) return;
      try {
        const map = await getUserProgressMap(firebaseUser.uid);
        if (active) setProgressMap(map);
      } catch (error) {
        console.error('Error al cargar progreso del panel:', error);
      } finally {
        if (active) setLoadingProgress(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [firebaseUser]);

  const isEs = locale === 'es';
  const displayName = profile?.nickname || 'Estudiante';

  const enrolledCourses = useMemo(
    () =>
      COURSES_CATALOG.filter((course) =>
        profile?.courseIds.includes(course.id)
      ),
    [profile?.courseIds]
  );

  const { globalAverage, gradeHistory } = useMemo(() => {
    const entries: GradeHistoryEntry[] = [];
    let totalScores = 0;
    let scoreCount = 0;

    for (const course of COURSES_CATALOG) {
      const progress = progressMap[course.id];
      if (!progress?.lessonResults) continue;

      for (const lesson of course.lessons) {
        const res = progress.lessonResults[lesson.id];
        if (!res) continue;

        totalScores += res.bestScore;
        scoreCount += 1;

        entries.push({
          courseId: course.id,
          courseTitle: course.title[locale],
          lessonId: lesson.id,
          lessonOrder: lesson.order,
          lessonTitle: lesson.title[locale],
          result: res,
        });
      }
    }

    entries.sort((a, b) =>
      b.result.lastAttemptAt.localeCompare(a.result.lastAttemptAt)
    );

    return {
      globalAverage:
        scoreCount > 0 ? Math.round(totalScores / scoreCount) : null,
      gradeHistory: entries.slice(0, 6),
    };
  }, [progressMap, locale]);

  const formatDate = (isoDate: string) => {
    try {
      return new Intl.DateTimeFormat(isEs ? 'es-MX' : 'en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date(isoDate));
    } catch {
      return isoDate.slice(0, 10);
    }
  };

  return (
    <DashboardShell>
      <div className="space-y-8">
        {/* Encabezado limpio */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              {isEs ? 'Resumen Académico' : 'Academic Overview'}
            </p>
            <h1 className="text-3xl font-bold text-slate-900 mt-1">
              {isEs
                ? `Bienvenido, ${displayName}`
                : `Welcome, ${displayName}`}
            </h1>
            <p className="text-base text-slate-600 mt-1">
              {isEs
                ? 'Consulta tu avance por curso, calificaciones registradas y retoma tu siguiente lección.'
                : 'Review your course progress, recorded grades, and resume your next lesson.'}
            </p>
          </div>

          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-3 text-sm sm:text-base font-semibold text-white transition shrink-0"
          >
            <span>{isEs ? 'Explorar catálogo' : 'Browse catalog'}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 4 Indicadores reales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isEs ? 'Racha de estudio' : 'Study Streak'}
              </span>
              <Flame className="h-5 w-5 text-amber-600" />
            </div>
            <p className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              {profile?.streakDays ?? 0}{' '}
              <span className="text-base font-medium text-slate-500">
                {isEs ? 'días' : 'days'}
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isEs ? 'Cursos activos' : 'Active Courses'}
              </span>
              <BookOpen className="h-5 w-5 text-blue-700" />
            </div>
            <p className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              {enrolledCourses.length}{' '}
              <span className="text-base font-medium text-slate-500">
                / {COURSES_CATALOG.length}
              </span>
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isEs ? 'Lecciones aprobadas' : 'Lessons Passed'}
              </span>
              <Target className="h-5 w-5 text-emerald-700" />
            </div>
            <p className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              {profile?.completedLessonsCount ?? 0}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isEs ? 'Promedio general' : 'Overall Average'}
              </span>
              <Award className="h-5 w-5 text-blue-700" />
            </div>
            <p className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900">
              {globalAverage !== null ? `${globalAverage}%` : '—'}
            </p>
          </div>
        </div>

        {/* Mis Cursos en Progreso */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">
              {isEs ? 'Mis Cursos Inscritos' : 'My Enrolled Courses'}
            </h2>
            <Link
              href="/profile"
              className="text-sm sm:text-base font-semibold text-blue-700 hover:underline inline-flex items-center gap-1"
            >
              <span>
                {isEs ? 'Ver expediente completo' : 'View full record'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {loadingProgress ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-base text-slate-500">
              {isEs ? 'Cargando tu progreso...' : 'Loading your progress...'}
            </div>
          ) : enrolledCourses.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
              <div className="max-w-2xl space-y-3">
                <h3 className="text-xl font-bold text-slate-900">
                  {isEs
                    ? 'Inicia tu primer curso estructurado'
                    : 'Start your first structured course'}
                </h3>
                <p className="text-base text-slate-600 leading-relaxed">
                  {isEs
                    ? 'Cada curso cuenta con 4 lecciones secuenciales y 20 ejercicios interactivos de lectura, audio, escritura y ordenamiento. Aprueba cada nivel con al menos 70%.'
                    : 'Each course includes 4 sequential lessons and 20 interactive reading, listening, writing, and sentence-building exercises. Pass each level with at least 70%.'}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/courses/ingles-desde-cero"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-700 hover:bg-blue-800 px-5 py-3 text-base font-semibold text-white transition"
                  >
                    <span>
                      {isEs ? 'Comenzar Inglés A1' : 'Start English A1'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/courses/frances-desde-cero"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 px-5 py-3 text-base font-semibold text-slate-800 transition"
                  >
                    <span>
                      {isEs ? 'Comenzar Francés A1' : 'Start French A1'}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {enrolledCourses.map((course) => {
                const progress = progressMap[course.id];
                const percent = progress?.progressPercent ?? 0;
                const avg = progress?.averageScore ?? 0;
                const passedCount = progress?.completedLessonIds.length ?? 0;
                const isCompleted = progress?.status === 'completed';

                return (
                  <div
                    key={course.id}
                    className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-40 overflow-hidden bg-slate-900">
                        <img
                          src={course.imageUrl}
                          alt={course.title[locale]}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                            {course.language === 'english'
                              ? isEs
                                ? 'Inglés'
                                : 'English'
                              : isEs
                              ? 'Francés'
                              : 'French'}{' '}
                            · {course.level.toUpperCase()}
                          </span>

                          {isCompleted ? (
                            <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {isEs ? 'Completado' : 'Completed'}
                            </span>
                          ) : (
                            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                              {isEs ? 'En curso' : 'In progress'}
                            </span>
                          )}
                        </div>

                        <h3 className="text-xl font-bold text-slate-900">
                          {course.title[locale]}
                        </h3>
                        <p className="text-base text-slate-600 line-clamp-2 leading-relaxed">
                          {course.description[locale]}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 space-y-4">
                      <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-center">
                        <div>
                          <p className="text-xs font-semibold text-slate-500">
                            {isEs ? 'Avance' : 'Progress'}
                          </p>
                          <p className="text-lg font-bold text-slate-900">
                            {percent}%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-500">
                            {isEs ? 'Lecciones' : 'Lessons'}
                          </p>
                          <p className="text-lg font-bold text-slate-900">
                            {passedCount}/{course.lessons.length}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-500">
                            {isEs ? 'Promedio' : 'Average'}
                          </p>
                          <p className="text-lg font-bold text-blue-700">
                            {avg > 0 ? `${avg}%` : '—'}
                          </p>
                        </div>
                      </div>

                      <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isCompleted ? 'bg-emerald-600' : 'bg-blue-700'
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>

                      <Link
                        href={`/courses/${course.id}`}
                        className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-base font-semibold text-white transition ${
                          isCompleted
                            ? 'bg-emerald-700 hover:bg-emerald-800'
                            : 'bg-slate-900 hover:bg-slate-800'
                        }`}
                      >
                        <span>
                          {isCompleted
                            ? isEs
                              ? 'Repasar curso'
                              : 'Review course'
                            : isEs
                            ? 'Continuar lección'
                            : 'Continue lesson'}
                        </span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Historial tangible de calificaciones evaluadas */}
        <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <ClipboardList className="h-5 w-5 text-blue-700" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {isEs
                  ? 'Registro Reciente de Evaluaciones'
                  : 'Recent Evaluation Record'}
              </h2>
            </div>
            <Link
              href="/profile"
              className="text-sm font-semibold text-blue-700 hover:underline"
            >
              {isEs ? 'Historial detallado →' : 'Full history →'}
            </Link>
          </div>

          {gradeHistory.length === 0 ? (
            <div className="p-8 text-center text-base text-slate-500">
              {isEs
                ? 'Aún no has completado evaluaciones de lección. Cuando termines una práctica, tu nota, intentos y fecha aparecerán aquí.'
                : 'No lesson evaluations recorded yet. Once you complete a practice quiz, your score, attempts, and date will appear here.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-3.5">
                      {isEs ? 'Curso' : 'Course'}
                    </th>
                    <th className="px-6 py-3.5">
                      {isEs ? 'Lección' : 'Lesson'}
                    </th>
                    <th className="px-6 py-3.5">
                      {isEs ? 'Mejor Nota' : 'Best Grade'}
                    </th>
                    <th className="px-6 py-3.5">
                      {isEs ? 'Intentos' : 'Attempts'}
                    </th>
                    <th className="px-6 py-3.5">
                      {isEs ? 'Estado' : 'Status'}
                    </th>
                    <th className="px-6 py-3.5">
                      {isEs ? 'Fecha' : 'Date'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm sm:text-base">
                  {gradeHistory.map((item) => (
                    <tr
                      key={`${item.courseId}-${item.lessonId}`}
                      className="hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        {item.courseTitle}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {item.lessonOrder}. {item.lessonTitle}
                      </td>
                      <td className="px-6 py-4 font-bold text-slate-900">
                        {item.result.bestScore}%
                      </td>
                      <td className="px-6 py-4 text-slate-600">
                        {item.result.attempts}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold ${
                            item.result.passed
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {item.result.passed
                            ? isEs
                              ? 'Aprobada'
                              : 'Passed'
                            : isEs
                            ? 'Por aprobar'
                            : 'Needs ≥70%'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-slate-500 whitespace-nowrap">
                        {formatDate(item.result.lastAttemptAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}