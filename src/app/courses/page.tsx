'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  Search,
} from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { COURSES_CATALOG } from '@/data/courses';
import { enrollInCourse, getUserProgressMap } from '@/lib/learningService';
import { CourseProgress } from '@/types/linglob';

export default function CoursesPage() {
  const router = useRouter();
  const { firebaseUser, profile, locale, refreshProfile } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [languageFilter, setLanguageFilter] = useState<
    'all' | 'english' | 'french'
  >('all');
  const [levelFilter, setLevelFilter] = useState<
    'all' | 'beginner' | 'intermediate' | 'advanced'
  >('all');
  const [progressMap, setProgressMap] = useState<Record<string, CourseProgress>>(
    {}
  );
  const [enrollingId, setEnrollingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!firebaseUser) return;
      const map = await getUserProgressMap(firebaseUser.uid);
      if (active) setProgressMap(map);
    }
    load();
    return () => {
      active = false;
    };
  }, [firebaseUser]);

  const filteredCourses = useMemo(() => {
    return COURSES_CATALOG.filter((course) => {
      if (languageFilter !== 'all' && course.language !== languageFilter) {
        return false;
      }
      if (levelFilter !== 'all' && course.level !== levelFilter) {
        return false;
      }
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        return (
          course.title.es.toLowerCase().includes(q) ||
          course.title.en.toLowerCase().includes(q) ||
          course.description.es.toLowerCase().includes(q) ||
          course.description.en.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [languageFilter, levelFilter, searchTerm]);

  const handleOpenCourse = async (courseId: string) => {
    if (!firebaseUser) return;
    setEnrollingId(courseId);
    try {
      await enrollInCourse(firebaseUser.uid, courseId);
      await refreshProfile();
      router.push(`/courses/${courseId}`);
    } catch (error) {
      console.error('Error al inscribir al curso:', error);
    } finally {
      setEnrollingId(null);
    }
  };

  const isEs = locale === 'es';

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="border-b border-slate-200 pb-5">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
            {isEs ? 'Plan de Estudios' : 'Curriculum'}
          </p>
          <h1 className="text-3xl font-bold text-slate-900 mt-1">
            {isEs ? 'Catálogo de Cursos' : 'Course Catalog'}
          </h1>
          <p className="text-base text-slate-600 mt-1">
            {isEs
              ? 'Cursos secuenciales de inglés y francés con práctica interactiva y evaluación continua.'
              : 'Sequential English and French courses with interactive practice and continuous assessment.'}
          </p>
        </div>

        {/* Barra de búsqueda y filtros */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="h-5 w-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isEs ? 'Buscar cursos...' : 'Search courses...'}
              className="w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none"
            />
          </div>

          <select
            value={languageFilter}
            onChange={(e) =>
              setLanguageFilter(e.target.value as 'all' | 'english' | 'french')
            }
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-800 focus:border-blue-700 focus:outline-none"
          >
            <option value="all">
              {isEs ? 'Todos los Idiomas' : 'All Languages'}
            </option>
            <option value="english">{isEs ? 'Inglés' : 'English'}</option>
            <option value="french">{isEs ? 'Francés' : 'French'}</option>
          </select>

          <select
            value={levelFilter}
            onChange={(e) =>
              setLevelFilter(
                e.target.value as
                  | 'all'
                  | 'beginner'
                  | 'intermediate'
                  | 'advanced'
              )
            }
            className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-base text-slate-800 focus:border-blue-700 focus:outline-none"
          >
            <option value="all">
              {isEs ? 'Todos los Niveles' : 'All Levels'}
            </option>
            <option value="beginner">
              {isEs ? 'Principiante (A1)' : 'Beginner (A1)'}
            </option>
            <option value="intermediate">
              {isEs ? 'Intermedio (B1)' : 'Intermediate (B1)'}
            </option>
          </select>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-base text-slate-500">
            {isEs
              ? 'No encontramos cursos con esos filtros.'
              : 'No courses matched your filters.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCourses.map((course) => {
              const isEnrolled = profile?.courseIds.includes(course.id);
              const progress = progressMap[course.id];
              const isCompleted = progress?.status === 'completed';
              const percent = progress?.progressPercent ?? 0;
              const averageScore = progress?.averageScore ?? 0;
              const totalExercises = course.lessons.reduce(
                (acc, l) => acc + (l.interactiveExercises?.length ?? 0),
                0
              );

              return (
                <div
                  key={course.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-slate-300 transition"
                >
                  <div>
                    <div className="h-44 overflow-hidden bg-slate-900">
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
                          ·{' '}
                          {course.level === 'intermediate'
                            ? isEs
                              ? 'Intermedio B1'
                              : 'Intermediate B1'
                            : isEs
                            ? 'Principiante A1'
                            : 'Beginner A1'}
                        </span>

                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isEs ? 'Completado' : 'Completed'}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {course.title[locale]}
                      </h2>
                      <p className="text-base leading-relaxed text-slate-600">
                        {course.description[locale]}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="h-4 w-4 text-slate-400" />
                          {course.lessons.length}{' '}
                          {isEs ? 'lecciones' : 'lessons'}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="h-4 w-4 text-slate-400" />
                          {totalExercises}{' '}
                          {isEs ? 'ejercicios' : 'exercises'}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-slate-400" />
                          {course.estimatedHours} h
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 space-y-4">
                    {isEnrolled && (
                      <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                        <div className="flex items-center justify-between text-sm font-semibold text-slate-700">
                          <span>
                            {isEs ? 'Avance:' : 'Progress:'}{' '}
                            <strong className="text-slate-900">{percent}%</strong>
                          </span>
                          <span>
                            {isEs ? 'Promedio:' : 'Average:'}{' '}
                            <strong className="text-blue-700">
                              {averageScore > 0 ? `${averageScore}%` : '—'}
                            </strong>
                          </span>
                        </div>
                        <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isCompleted ? 'bg-emerald-600' : 'bg-blue-700'
                            }`}
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => handleOpenCourse(course.id)}
                      disabled={enrollingId === course.id}
                      className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 text-base font-semibold text-white transition cursor-pointer ${
                        isCompleted
                          ? 'bg-emerald-700 hover:bg-emerald-800'
                          : isEnrolled
                          ? 'bg-slate-900 hover:bg-slate-800'
                          : 'bg-blue-700 hover:bg-blue-800'
                      }`}
                    >
                      {enrollingId === course.id ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <>
                          <span>
                            {isCompleted
                              ? isEs
                                ? 'Curso Completado · Repasar'
                                : 'Completed · Review'
                              : isEnrolled
                              ? isEs
                                ? 'Continuar Curso'
                                : 'Continue Course'
                              : isEs
                              ? 'Inscribirse y Comenzar'
                              : 'Enroll & Start'}
                          </span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}