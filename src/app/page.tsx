'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Flame,
  BookOpen,
  Target,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { COURSES_CATALOG } from '@/data/courses';
import { getUserProgressMap } from '@/lib/learningService';
import { CourseProgress } from '@/types/linglob';

export default function PanelPage() {
  const { firebaseUser, profile, locale } = useAuth();
  const [progressMap, setProgressMap] = useState<Record<string, CourseProgress>>({});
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
  const displayName = (profile?.nickname || 'Estudiante').toUpperCase();

  const enrolledCourses = COURSES_CATALOG.filter((course) =>
    profile?.courseIds.includes(course.id)
  );

  return (
    <DashboardShell>
      {/* Encabezado principal */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          {isEs ? 'Panel' : 'Dashboard'}
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {isEs ? `¡Bienvenido de vuelta, ${displayName}!` : `Welcome back, ${displayName}!`}
        </p>
      </div>

      {/* Tarjeta de Motivación Diaria */}
      <div className="mb-6 rounded-xl border border-rose-200/80 bg-white px-5 py-4 shadow-[0_2px_14px_rgba(244,63,94,0.08)]">
        <div className="flex items-start gap-2.5">
          <Sparkles className="h-4 w-4 text-slate-700 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-slate-900">
              {isEs ? '¡Tu Motivación Diaria!' : 'Your Daily Motivation!'}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              {isEs
                ? '¡Sigue con el buen trabajo! La constancia es la clave para la fluidez.'
                : 'Keep up the great work! Consistency is the key to fluency.'}
            </p>
          </div>
        </div>
      </div>

      {/* 3 Tarjetas KPI reales */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl border border-orange-100 bg-orange-50/50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
              {isEs ? 'Días de Racha' : 'Day Streak'}
            </span>
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {profile?.streakDays ?? 0}
          </p>
          <div className="mt-2 h-1 w-8 rounded-full bg-slate-300" />
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
              {isEs ? 'Cursos Inscritos' : 'Enrolled Courses'}
            </span>
            <BookOpen className="h-4 w-4 text-[#6495ED]" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {enrolledCourses.length}
          </p>
          <div className="mt-2 h-1 w-8 rounded-full bg-slate-300" />
        </div>

        <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold tracking-wider text-slate-600 uppercase">
              {isEs ? 'Lecciones Totales' : 'Total Lessons'}
            </span>
            <Target className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-900">
            {profile?.completedLessonsCount ?? 0}
          </p>
          <div className="mt-2 h-1 w-8 rounded-full bg-slate-300" />
        </div>
      </div>

      {/* Sección Continuar Aprendiendo + Sugerencia del Día */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-slate-600" />
              <span>{isEs ? 'Continuar Aprendiendo' : 'Continue Learning'}</span>
            </h2>
            <Link
              href="/courses"
              className="text-xs font-medium text-[#6495ED] hover:underline inline-flex items-center gap-1"
            >
              <span>{isEs ? 'Ver mis cursos' : 'View all courses'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {loadingProgress ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {isEs ? 'Cargando tus cursos...' : 'Loading your courses...'}
            </div>
          ) : enrolledCourses.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-slate-200 bg-white px-6 py-10 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-[#6495ED]">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                {isEs ? '¡Aún no tienes cursos!' : 'No courses yet!'}
              </h3>
              <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-slate-500">
                {isEs
                  ? 'Tu viaje hacia la fluidez comienza con un solo paso. Explora nuestra academia y elige tu primer nivel.'
                  : 'Your journey to fluency starts with a single step. Explore our academy and choose your first level.'}
              </p>
              <Link
                href="/courses"
                className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#6495ED] px-4 py-2 text-xs font-medium text-white hover:bg-[#5282dc] transition"
              >
                <span>{isEs ? 'Explorar Cursos' : 'Explore Courses'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {enrolledCourses.map((course) => {
                const progress = progressMap[course.id];
                const percent = progress?.progressPercent ?? 0;
                const isCompleted = progress?.status === 'completed';

                return (
                  <div
                    key={course.id}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col sm:flex-row shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
                  >
                    <div className="sm:w-56 h-40 sm:h-auto bg-gradient-to-br from-blue-100 to-indigo-100 shrink-0">
                      <img
                        src={course.imageUrl}
                        alt={course.title[locale]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#6495ED]">
                            {course.language === 'english' ? 'English' : 'Français'}
                          </span>
                          {isCompleted ? (
                            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                              <CheckCircle2 className="h-3 w-3" />
                              {isEs ? 'Completado' : 'Completed'}
                            </span>
                          ) : (
                            <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-amber-700">
                              {isEs ? 'En progreso' : 'In progress'}
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-slate-900">
                          {course.title[locale]}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                          {course.description[locale]}
                        </p>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-slate-500">
                            {isEs ? 'Progreso' : 'Progress'}
                          </span>
                          <span className="font-semibold text-slate-800">
                            {percent}%
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden mb-3">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isCompleted ? 'bg-emerald-500' : 'bg-[#6495ED]'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>

                        <Link
                          href={`/courses/${course.id}`}
                          className={`w-full inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-medium text-white transition ${
                            isCompleted
                              ? 'bg-emerald-600 hover:bg-emerald-700'
                              : 'bg-[#6495ED] hover:bg-[#5282dc]'
                          }`}
                        >
                          <span>
                            {isCompleted
                              ? isEs
                                ? 'Curso Completado · Repasar'
                                : 'Completed · Review'
                              : isEs
                              ? 'Continuar Aprendiendo'
                              : 'Continue Learning'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Tarjeta derecha: Sugerencia del día */}
        <div className="rounded-xl border border-[#6495ED]/60 bg-white p-6 flex flex-col justify-between h-fit shadow-[0_1px_4px_rgba(100,149,237,0.08)]">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6495ED]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{isEs ? 'Sugerencia del Día' : 'Daily Suggestion'}</span>
            </p>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              {isEs ? '¿No sabes por dónde empezar?' : "Don't know where to start?"}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              {isEs
                ? 'Te recomendamos el curso "Inglés desde Cero: Fundamentos". Es perfecto para construir una base sólida antes de saltar a niveles más complejos.'
                : 'We recommend "English from Scratch: Foundations". It is ideal for building a solid base before moving on to more advanced levels.'}
            </p>
          </div>

          <Link
            href="/courses/ingles-desde-cero"
            className="mt-6 w-full inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition"
          >
            {isEs ? 'Ver primer nivel' : 'View first level'}
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}