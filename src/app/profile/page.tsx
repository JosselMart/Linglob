'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { collection, getDocs } from 'firebase/firestore';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Loader2,
  Settings,
  Target,
  Trophy,
} from 'lucide-react';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';
import { DashboardShell } from '@/components/DashboardShell';
import { CourseProgress } from '@/types/linglob';

const COURSE_NAMES: Record<string, { es: string; en: string }> = {
  'ingles-desde-cero': {
    es: 'Inglés desde Cero: Fundamentos',
    en: 'English from Scratch: Foundations',
  },
  'gramatica-intermedia-fluidez': {
    es: 'Gramática Intermedia y Fluidez',
    en: 'Intermediate Grammar & Fluency',
  },
  'frances-desde-cero': {
    es: 'Francés desde Cero: Bases Esenciales',
    en: 'French from Scratch: Essential Basics',
  },
  'frances-conversacional': {
    es: 'Francés Conversacional y Cultura',
    en: 'Conversational French & Culture',
  },
};

const COPY = {
  es: {
    title: 'Mi Perfil',
    editBtn: 'Editar en Configuración',
    preferredLang: 'Idioma de la plataforma',
    streakLabel: 'Racha actual',
    days: 'días',
    lessonsLabel: 'Lecciones completadas',
    enrolledLabel: 'Cursos inscritos',
    completedLabel: 'Cursos completados',
    progressTitle: 'Mi Avance por Curso',
    noCourses: 'Todavía no te has inscrito a ningún curso.',
    browseCourses: 'Explorar cursos',
    statusCompleted: 'Completado',
    statusInProgress: 'En progreso',
    continueBtn: 'Continuar',
    reviewBtn: 'Repasar',
  },
  en: {
    title: 'My Profile',
    editBtn: 'Edit in Settings',
    preferredLang: 'Platform language',
    streakLabel: 'Current streak',
    days: 'days',
    lessonsLabel: 'Completed lessons',
    enrolledLabel: 'Enrolled courses',
    completedLabel: 'Completed courses',
    progressTitle: 'My Course Progress',
    noCourses: 'You have not enrolled in any courses yet.',
    browseCourses: 'Browse courses',
    statusCompleted: 'Completed',
    statusInProgress: 'In Progress',
    continueBtn: 'Continue',
    reviewBtn: 'Review',
  },
};

export default function ProfilePage() {
  const { firebaseUser, profile, locale } = useAuth();
  const t = COPY[locale];

  const [progressList, setProgressList] = useState<CourseProgress[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(true);

  useEffect(() => {
    const loadProgress = async () => {
      if (!firebaseUser) return;
      setLoadingProgress(true);
      try {
        const snap = await getDocs(
          collection(db, 'users', firebaseUser.uid, 'progress')
        );
        const items = snap.docs.map((d) => d.data() as CourseProgress);
        setProgressList(items);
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
  const completedCoursesCount = progressList.filter(
    (p) => p.status === 'completed'
  ).length;

  return (
    <DashboardShell>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            {t.title}
          </h1>
          <Link
            href="/settings"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 shadow-xs self-start"
          >
            <Settings className="w-4 h-4 text-[#6495ED]" />
            <span>{t.editBtn}</span>
          </Link>
        </div>

        {/* Tarjeta principal del alumno */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center gap-5">
          {profile?.profilePictureUrl ? (
            <img
              src={profile.profilePictureUrl}
              alt={displayName}
              className="w-20 h-20 rounded-full object-cover border-2 border-[#6495ED]/30 shrink-0"
            />
          ) : (
            <div className="w-20 h-20 rounded-full bg-[#6495ED]/15 text-[#6495ED] text-2xl font-bold flex items-center justify-center shrink-0">
              {initial}
            </div>
          )}

          <div className="space-y-1.5 min-w-0">
            <h2 className="text-xl font-bold text-slate-900 uppercase truncate">
              {displayName}
            </h2>
            <p className="text-sm text-slate-500 truncate">{email}</p>
            <p className="text-xs text-slate-500">
              {t.preferredLang}:{' '}
              <span className="font-semibold text-slate-700">
                {locale === 'es' ? 'Español' : 'English'}
              </span>
            </p>
          </div>
        </div>

        {/* Métricas reales */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>{t.streakLabel}</span>
              <Flame className="w-4 h-4 text-orange-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {profile?.streakDays ?? 0}{' '}
              <span className="text-sm font-medium text-slate-500">
                {t.days}
              </span>
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>{t.lessonsLabel}</span>
              <Target className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {profile?.completedLessonsCount ?? 0}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>{t.enrolledLabel}</span>
              <BookOpen className="w-4 h-4 text-[#6495ED]" />
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {profile?.courseIds?.length ?? 0}
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 uppercase">
              <span>{t.completedLabel}</span>
              <Trophy className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {completedCoursesCount}
            </p>
          </div>
        </div>

        {/* Avance por curso */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {t.progressTitle}
          </h2>

          {loadingProgress ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-[#6495ED]" />
            </div>
          ) : progressList.length === 0 ? (
            <div className="text-center py-8 space-y-3">
              <p className="text-sm text-slate-500">{t.noCourses}</p>
              <Link
                href="/courses"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#6495ED] text-white px-4 py-2 text-xs font-semibold hover:bg-blue-600 transition"
              >
                <span>{t.browseCourses}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {progressList.map((item) => {
                const courseTitle =
                  COURSE_NAMES[item.courseId]?.[locale] || item.courseId;
                const isDone = item.status === 'completed';

                return (
                  <div
                    key={item.courseId}
                    className="rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900 text-sm sm:text-base">
                          {courseTitle}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${
                            isDone
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-700'
                          }`}
                        >
                          {isDone && <CheckCircle2 className="w-3 h-3" />}
                          <span>
                            {isDone ? t.statusCompleted : t.statusInProgress}
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              isDone ? 'bg-emerald-500' : 'bg-[#6495ED]'
                            }`}
                            style={{ width: `${item.progressPercent}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-700 w-10 text-right">
                          {item.progressPercent}%
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/courses/${item.courseId}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#6495ED] hover:bg-blue-50 transition shrink-0"
                    >
                      <span>{isDone ? t.reviewBtn : t.continueBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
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