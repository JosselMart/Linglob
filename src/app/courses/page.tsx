'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, CheckCircle2, Clock, BookOpen, Loader2 } from 'lucide-react';
import { DashboardShell } from '@/components/DashboardShell';
import { useAuth } from '@/context/AuthContext';
import { COURSES_CATALOG } from '@/data/courses';
import { enrollInCourse, getUserProgressMap } from '@/lib/learningService';
import { CourseProgress } from '@/types/linglob';

export default function CoursesPage() {
  const router = useRouter();
  const { firebaseUser, profile, locale, refreshProfile } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [languageFilter, setLanguageFilter] = useState<'all' | 'english' | 'french'>('all');
  const [levelFilter, setLevelFilter] = useState<'all' | 'beginner' | 'intermediate' | 'advanced'>('all');
  const [progressMap, setProgressMap] = useState<Record<string, CourseProgress>>({});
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
      if (languageFilter !== 'all' && course.language !== languageFilter) return false;
      if (levelFilter !== 'all' && course.level !== levelFilter) return false;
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
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">
          {isEs ? 'Todos los Cursos' : 'All Courses'}
        </h1>
        <p className="text-sm text-slate-500 mt-0.5">
          {isEs
            ? 'Encuentra el curso perfecto para comenzar tu viaje lingüístico.'
            : 'Find the perfect course to start your language journey.'}
        </p>
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isEs ? 'Buscar cursos...' : 'Search courses...'}
            className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#6495ED] focus:outline-none"
          />
        </div>

        <select
          value={languageFilter}
          onChange={(e) =>
            setLanguageFilter(e.target.value as 'all' | 'english' | 'french')
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#6495ED] focus:outline-none"
        >
          <option value="all">{isEs ? 'Todos los Idiomas' : 'All Languages'}</option>
          <option value="english">{isEs ? 'Inglés' : 'English'}</option>
          <option value="french">{isEs ? 'Francés' : 'French'}</option>
        </select>

        <select
          value={levelFilter}
          onChange={(e) =>
            setLevelFilter(
              e.target.value as 'all' | 'beginner' | 'intermediate' | 'advanced'
            )
          }
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#6495ED] focus:outline-none"
        >
          <option value="all">{isEs ? 'Todos los Niveles' : 'All Levels'}</option>
          <option value="beginner">{isEs ? 'Principiante' : 'Beginner'}</option>
          <option value="intermediate">{isEs ? 'Intermedio' : 'Intermediate'}</option>
          <option value="advanced">{isEs ? 'Avanzado' : 'Advanced'}</option>
        </select>
      </div>

      {/* Cuadrícula de cursos */}
      {filteredCourses.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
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

            return (
              <div
                key={course.id}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between shadow-[0_1px_3px_rgba(15,23,42,0.03)] hover:shadow-md transition"
              >
                <div>
                  <div className="h-44 bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden">
                    <img
                      src={course.imageUrl}
                      alt={course.title[locale]}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#6495ED]">
                        {course.language === 'english' ? 'ENGLISH' : 'FRENCH'}
                      </span>
                      <span className="rounded bg-rose-50 px-2 py-0.5 text-[10px] font-semibold uppercase text-rose-600">
                        {course.level.toUpperCase()}
                      </span>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold uppercase text-emerald-700">
                          <CheckCircle2 className="h-3 w-3" />
                          {isEs ? 'Completado' : 'Completed'}
                        </span>
                      )}
                    </div>

                    <h2 className="text-lg font-bold text-slate-900">
                      {course.title[locale]}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                      {course.description[locale]}
                    </p>

                    <div className="mt-4 flex items-center gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        {course.lessons.length} {isEs ? 'lecciones' : 'lessons'}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {course.estimatedHours} h
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  {isEnrolled && (
                    <div className="mb-3">
                      <div className="flex justify-between text-[11px] text-slate-600 mb-1">
                        <span>{isEs ? 'Avance' : 'Progress'}</span>
                        <span className="font-semibold">{percent}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            isCompleted ? 'bg-emerald-500' : 'bg-[#6495ED]'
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
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium text-white transition cursor-pointer ${
                      isCompleted
                        ? 'bg-emerald-600 hover:bg-emerald-700'
                        : 'bg-[#6495ED] hover:bg-[#5282dc]'
                    }`}
                  >
                    {enrollingId === course.id && (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    )}
                    {isCompleted
                      ? isEs
                        ? 'Curso Completado · Repasar'
                        : 'Completed · Review'
                      : isEnrolled
                      ? isEs
                        ? 'Continuar Curso'
                        : 'Continue Course'
                      : isEs
                      ? 'Comenzar Curso'
                      : 'Start Course'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </DashboardShell>
  );
}