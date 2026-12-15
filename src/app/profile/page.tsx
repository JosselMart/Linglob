'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { collection, getDocs } from 'firebase/firestore';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  Loader2,
  Lock,
  Settings,
  Target,
  Trophy,
} from 'lucide-react';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';
import { COURSES_CATALOG } from '@/data/courses';
import { isLessonUnlocked } from '@/lib/learningService';
import { CourseProgress } from '@/types/linglob';

const COPY = {
  es: {
    sectionTag: 'Historial Académico',
    title: 'Mi Expediente y Progreso',
    editBtn: 'Editar cuenta en Configuración',
    preferredLang: 'Idioma de interfaz',
    streakLabel: 'Racha actual',
    days: 'días',
    lessonsLabel: 'Lecciones aprobadas',
    avgLabel: 'Promedio global',
    completedLabel: 'Cursos completados',
    progressTitle: 'Desglose Detallado por Curso y Lección',
    noCourses: 'Todavía no te has inscrito a ningún curso.',
    browseCourses: 'Explorar cursos',
    statusCompleted: 'Completado',
    statusInProgress: 'En progreso',
    continueBtn: 'Continuar curso',
    reviewBtn: 'Repasar curso',
    colLesson: 'Lección',
    colStatus: 'Estado',
    colBest: 'Mejor nota',
    colLast: 'Última nota',
    colAttempts: 'Intentos',
    colDate: 'Última fecha',
    passed: 'Aprobada',
    pending: 'Disponible',
    locked: 'Bloqueada',
  },
  en: {
    sectionTag: 'Academic Record',
    title: 'My Profile & Progress',
    editBtn: 'Edit in Settings',
    preferredLang: 'Interface language',
    streakLabel: 'Current streak',
    days: 'days',
    lessonsLabel: 'Lessons passed',
    avgLabel: 'Overall average',
    completedLabel: 'Completed courses',
    progressTitle: 'Detailed Breakdown by Course & Lesson',
    noCourses: 'You have not enrolled in any courses yet.',
    browseCourses: 'Browse courses',
    statusCompleted: 'Completed',
    statusInProgress: 'In Progress',
    continueBtn: 'Continue course',
    reviewBtn: 'Review course',
    colLesson: 'Lesson',
    colStatus: 'Status',
    colBest: 'Best grade',
    colLast: 'Last grade',
    colAttempts: 'Attempts',
    colDate: 'Last activity',
    passed: 'Passed',
    pending: 'Available',
    locked: 'Locked',
  },
};

export default function ProfilePage() {
  const { firebaseUser, profile, locale } = useAuth();
  const t = COPY[locale];

  const [progressMap, setProgressMap] = useState<Record<string, CourseProgress>>(
    {}
  );
  const [loadingProgress, setLoadingProgress] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      if (!firebaseUser) return;
      setLoadingProgress(true);
      try {
        const snap = await getDocs(
          collection(db, 'users', firebaseUser.uid, 'progress')
        );
        const map: Record<string, CourseProgress> = {};
        snap.docs.forEach((d) => {
          map[d.id] = d.data() as CourseProgress;
        });
        setProgressMap(map);
      } catch (err) {
        console.error('Error cargando progreso del perfil:', err);
      } finally {
        setLoadingProgress(false);
      }
    };

    loadProgress();
  }, [firebaseUser]);

  const displayName =
    profile?.nickname || firebaseUser?.displayName || 'Estudiante';
  const email = profile?.email || firebaseUser?.email || '';
  const initial = displayName.charAt(0).toUpperCase();

  const progressList = Object.values(progressMap);
  const completedCoursesCount = progressList.filter(
    (p) => p.status === 'completed'
  ).length;

  const globalAverage = useMemo(() => {
    let sum = 0;
    let count = 0;
    for (const prog of progressList) {
      if (!prog.lessonResults) continue;
      for (const res of Object.values(prog.lessonResults)) {
        sum += res.bestScore;
        count += 1;
      }
    }
    return count > 0 ? Math.round(sum / count) : null;
  }, [progressList]);

  const formatDate = (isoDate?: string | null) => {
    if (!isoDate) return '—';
    try {
      return new Intl.DateTimeFormat(locale === 'es' ? 'es-MX' : 'en-US', {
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-700">
              {t.sectionTag}
            </p>
            <h1 className="text-3xl font-bold text-slate-900 mt-1">
              {t.title}
            </h1>
          </div>

          <Link
            href="/settings"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm sm:text-base font-semibold text-slate-800 hover:bg-slate-50 self-start"
          >
            <Settings className="w-4 h-4 text-blue-700" />
            <span>{t.editBtn}</span>
          </Link>
        </div>

        {/* Tarjeta del alumno */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5">
          {profile?.profilePictureUrl ? (
            <img
              src={profile.profilePictureUrl}
              alt={displayName}
              className="w-20 h-20 rounded-full object-cover border-2 border-slate-200 shrink-0"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-slate-900 text-white text-2xl font-bold flex items-center justify-center shrink-0">
              {initial}
            </div>
          )}

          <div className="space-y-1 min-w-0">
            <h2 className="text-2xl font-bold text-slate-900 truncate">
              {displayName}
            </h2>
            <p className="text-base text-slate-600 truncate">{email}</p>
            <p className="text-sm text-slate-500">
              {t.preferredLang}:{' '}
              <span className="font-semibold text-slate-800">
                {locale === 'es' ? 'Español' : 'English'}
              </span>
            </p>
          </div>
        </div>

        {/* 4 Indicadores reales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>{t.streakLabel}</span>
              <Flame className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {profile?.streakDays ?? 0}{' '}
              <span className="text-base font-medium text-slate-500">
                {t.days}
              </span>
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>{t.lessonsLabel}</span>
              <Target className="w-5 h-5 text-emerald-700" />
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {profile?.completedLessonsCount ?? 0}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>{t.avgLabel}</span>
              <Award className="w-5 h-5 text-blue-700" />
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {globalAverage !== null ? `${globalAverage}%` : '—'}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>{t.completedLabel}</span>
              <Trophy className="w-5 h-5 text-amber-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">
              {completedCoursesCount}
            </p>
          </div>
        </div>

        {/* Desglose completo por curso y cada una de sus lecciones */}
        <div className="space-y-5">
          <h2 className="text-xl font-bold text-slate-900">
            {t.progressTitle}
          </h2>

          {loadingProgress ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 flex items-center justify-center">
              <Loader2 className="w-7 h-7 animate-spin text-blue-700" />
            </div>
          ) : progressList.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4">
              <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
              <p className="text-base text-slate-600">{t.noCourses}</p>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 text-white px-5 py-3 text-base font-semibold hover:bg-blue-800 transition"
              >
                <span>{t.browseCourses}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {progressList.map((prog) => {
                const course = COURSES_CATALOG.find(
                  (c) => c.id === prog.courseId
                );
                if (!course) return null;

                const isDone = prog.status === 'completed';
                const sortedLessons = [...course.lessons].sort(
                  (a, b) => a.order - b.order
                );

                return (
                  <div
                    key={course.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                  >
                    <div className="p-6 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-2 flex-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold text-slate-900">
                            {course.title[locale]}
                          </h3>
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
                              isDone
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}
                          >
                            {isDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                            <span>
                              {isDone ? t.statusCompleted : t.statusInProgress}
                            </span>
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                          <span>
                            Avance: <strong>{prog.progressPercent}%</strong>
                          </span>
                          <span>
                            {t.avgLabel}:{' '}
                            <strong className="text-blue-700">
                              {prog.averageScore && prog.averageScore > 0
                                ? `${prog.averageScore}%`
                                : '—'}
                            </strong>
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`/courses/${course.id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-5 py-2.5 text-sm sm:text-base font-semibold text-white transition shrink-0"
                      >
                        <span>{isDone ? t.reviewBtn : t.continueBtn}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                            <th className="px-6 py-3">{t.colLesson}</th>
                            <th className="px-6 py-3">{t.colStatus}</th>
                            <th className="px-6 py-3">{t.colBest}</th>
                            <th className="px-6 py-3">{t.colLast}</th>
                            <th className="px-6 py-3">{t.colAttempts}</th>
                            <th className="px-6 py-3">{t.colDate}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-sm sm:text-base">
                          {sortedLessons.map((lesson) => {
                            const unlocked = isLessonUnlocked(
                              course,
                              lesson.id,
                              prog
                            );
                            const passed =
                              prog.completedLessonIds.includes(lesson.id);
                            const res = prog.lessonResults?.[lesson.id];

                            return (
                              <tr key={lesson.id}>
                                <td className="px-6 py-3.5 font-semibold text-slate-900">
                                  {lesson.order}. {lesson.title[locale]}
                                </td>
                                <td className="px-6 py-3.5">
                                  {passed ? (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-800">
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                      {t.passed}
                                    </span>
                                  ) : unlocked ? (
                                    <span className="inline-flex items-center rounded-md bg-blue-100 px-2.5 py-0.5 text-xs font-bold text-blue-800">
                                      {t.pending}
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-500">
                                      <Lock className="w-3 h-3" />
                                      {t.locked}
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-3.5 font-bold text-slate-900">
                                  {res ? `${res.bestScore}%` : '—'}
                                </td>
                                <td className="px-6 py-3.5 text-slate-700">
                                  {res ? `${res.lastScore}%` : '—'}
                                </td>
                                <td className="px-6 py-3.5 text-slate-600">
                                  {res ? res.attempts : 0}
                                </td>
                                <td className="px-6 py-3.5 text-slate-500 whitespace-nowrap">
                                  {formatDate(res?.lastAttemptAt)}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </DashboardShell>
  );
}