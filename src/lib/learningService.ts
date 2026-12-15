import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import {
  Course,
  CourseProgress,
  LessonResult,
  PASSING_SCORE_PERCENT,
  UserProfile,
} from '@/types/linglob';

/**
 * Obtiene la fecha local en formato "YYYY-MM-DD" (evita errores de zona horaria UTC).
 */
function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Calcula cuántos días de diferencia hay entre dos fechas "YYYY-MM-DD".
 */
function getDayDifference(previousDateKey: string, currentDateKey: string): number {
  const [py, pm, pd] = previousDateKey.split('-').map(Number);
  const [cy, cm, cd] = currentDateKey.split('-').map(Number);
  const prev = new Date(py, pm - 1, pd).getTime();
  const curr = new Date(cy, cm - 1, cd).getTime();
  return Math.round((curr - prev) / (1000 * 60 * 60 * 24));
}

/**
 * Calcula la nueva racha diaria según la última fecha de actividad del estudiante.
 */
function calculateNextStreak(
  currentStreak: number,
  lastActivityDate: string | null,
  todayKey: string
): number {
  if (!lastActivityDate) {
    return 1; // Primera actividad registrada
  }

  const diff = getDayDifference(lastActivityDate, todayKey);
  if (diff <= 0) {
    return Math.max(1, currentStreak);
  }
  if (diff === 1) {
    return currentStreak + 1;
  }
  return 1;
}

/**
 * Calcula el promedio de calificaciones (bestScore) registradas en un curso.
 */
function calculateCourseAverageScore(
  lessonResults: Record<string, LessonResult>
): number {
  const entries = Object.values(lessonResults);
  if (entries.length === 0) return 0;

  const total = entries.reduce((sum, item) => sum + item.bestScore, 0);
  return Math.round(total / entries.length);
}

/**
 * Determina si una lección está desbloqueada para el estudiante.
 * Regla secuencial:
 * - La Lección 1 siempre está desbloqueada.
 * - Cualquier lección posterior requiere haber aprobado la lección inmediatamente anterior.
 */
export function isLessonUnlocked(
  course: Course,
  lessonId: string,
  progress: CourseProgress | null | undefined
): boolean {
  const sortedLessons = [...course.lessons].sort((a, b) => a.order - b.order);
  const index = sortedLessons.findIndex((lesson) => lesson.id === lessonId);

  if (index <= 0) {
    return true;
  }

  const completedIds = progress?.completedLessonIds ?? [];
  const previousLesson = sortedLessons[index - 1];

  return (
    completedIds.includes(lessonId) || completedIds.includes(previousLesson.id)
  );
}

/**
 * Lee todos los documentos de progreso de un usuario ("users/{uid}/progress").
 */
export async function getUserProgressMap(
  uid: string
): Promise<Record<string, CourseProgress>> {
  const progressRef = collection(db, 'users', uid, 'progress');
  const snapshot = await getDocs(progressRef);

  const map: Record<string, CourseProgress> = {};
  snapshot.forEach((docSnap) => {
    const data = docSnap.data() as CourseProgress;
    map[docSnap.id] = data;
  });

  return map;
}

/**
 * Lee el progreso de un curso específico para el usuario.
 */
export async function getCourseProgress(
  uid: string,
  courseId: string
): Promise<CourseProgress | null> {
  const docRef = doc(db, 'users', uid, 'progress', courseId);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return snapshot.data() as CourseProgress;
}

/**
 * Inscribe al usuario en un curso y crea su documento inicial de progreso si no existía.
 */
export async function enrollInCourse(uid: string, courseId: string): Promise<void> {
  const userRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'progress', courseId);
  const nowIso = new Date().toISOString();

  await setDoc(
    userRef,
    {
      courseIds: arrayUnion(courseId),
      updatedAt: nowIso,
    },
    { merge: true }
  );

  const progressSnap = await getDoc(progressRef);
  if (!progressSnap.exists()) {
    const initialProgress: CourseProgress = {
      courseId,
      completedLessonIds: [],
      lessonResults: {},
      averageScore: 0,
      progressPercent: 0,
      status: 'in_progress',
      updatedAt: nowIso,
      completedAt: null,
    };
    await setDoc(progressRef, initialProgress);
  }
}

export interface SubmitLessonAttemptResult {
  progress: CourseProgress;
  lessonResult: LessonResult;
  passedNow: boolean;
  newlyCompleted: boolean;
}

/**
 * Registra el intento real de una lección con su calificación (0-100).
 * - Valida que la lección esté desbloqueada (secuencia obligatoria).
 * - Guarda intentos, última nota y mejor nota en Firestore aunque no apruebe.
 * - Solo marca la lección como completada, desbloquea la siguiente y suma racha si alcanza >= 70%.
 */
export async function submitLessonAttempt(
  uid: string,
  course: Course,
  lessonId: string,
  rawScorePercent: number
): Promise<SubmitLessonAttemptResult> {
  const scorePercent = Math.max(0, Math.min(100, Math.round(rawScorePercent)));
  const userRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'progress', course.id);
  const nowIso = new Date().toISOString();
  const todayKey = getLocalDateKey();

  await enrollInCourse(uid, course.id);

  const [userSnap, progressSnap] = await Promise.all([
    getDoc(userRef),
    getDoc(progressRef),
  ]);

  const userData = (userSnap.data() ?? {}) as Partial<UserProfile>;
  const existingProgress: CourseProgress = progressSnap.exists()
    ? (progressSnap.data() as CourseProgress)
    : {
        courseId: course.id,
        completedLessonIds: [],
        lessonResults: {},
        averageScore: 0,
        progressPercent: 0,
        status: 'in_progress',
        updatedAt: nowIso,
        completedAt: null,
      };

  // Candado de seguridad: impide saltar lecciones sin haber aprobado la anterior
  if (!isLessonUnlocked(course, lessonId, existingProgress)) {
    throw new Error(
      'Debes aprobar la lección anterior con al menos 70% antes de completar esta lección.'
    );
  }

  const existingResults = existingProgress.lessonResults ?? {};
  const previousLessonResult = existingResults[lessonId];
  const wasAlreadyCompleted =
    existingProgress.completedLessonIds.includes(lessonId);

  const passedThisAttempt = scorePercent >= PASSING_SCORE_PERCENT;
  const isNowPassed = Boolean(previousLessonResult?.passed || wasAlreadyCompleted || passedThisAttempt);

  const updatedLessonResult: LessonResult = {
    lessonId,
    bestScore: Math.max(previousLessonResult?.bestScore ?? 0, scorePercent),
    lastScore: scorePercent,
    attempts: (previousLessonResult?.attempts ?? 0) + 1,
    passed: isNowPassed,
    lastAttemptAt: nowIso,
    passedAt:
      previousLessonResult?.passedAt ?? (isNowPassed ? nowIso : null),
  };

  const nextLessonResults: Record<string, LessonResult> = {
    ...existingResults,
    [lessonId]: updatedLessonResult,
  };

  const nextCompletedLessonIds =
    isNowPassed && !wasAlreadyCompleted
      ? [...existingProgress.completedLessonIds, lessonId]
      : existingProgress.completedLessonIds;

  const totalLessons = course.lessons.length;
  const nextPercent =
    totalLessons > 0
      ? Math.min(
          100,
          Math.round((nextCompletedLessonIds.length / totalLessons) * 100)
        )
      : 100;

  const isCourseCompleted =
    totalLessons > 0 && nextCompletedLessonIds.length >= totalLessons;

  const updatedProgress: CourseProgress = {
    courseId: course.id,
    completedLessonIds: nextCompletedLessonIds,
    lessonResults: nextLessonResults,
    averageScore: calculateCourseAverageScore(nextLessonResults),
    progressPercent: nextPercent,
    status: isCourseCompleted ? 'completed' : 'in_progress',
    updatedAt: nowIso,
    completedAt: isCourseCompleted
      ? existingProgress.completedAt ?? nowIso
      : null,
  };

  // Si aprobó esta lección (aunque fuera repaso), actualizamos su racha diaria
  const newlyCompleted = isNowPassed && !wasAlreadyCompleted;
  const currentTotalLessons =
    typeof userData.completedLessonsCount === 'number'
      ? userData.completedLessonsCount
      : 0;

  const userUpdates: Record<string, unknown> = {
    updatedAt: nowIso,
  };

  if (passedThisAttempt) {
    userUpdates.streakDays = calculateNextStreak(
      typeof userData.streakDays === 'number' ? userData.streakDays : 0,
      userData.lastActivityDate ?? null,
      todayKey
    );
    userUpdates.lastActivityDate = todayKey;
  }

  if (newlyCompleted) {
    userUpdates.completedLessonsCount = currentTotalLessons + 1;
  }

  await Promise.all([
    setDoc(progressRef, updatedProgress),
    setDoc(userRef, userUpdates, { merge: true }),
  ]);

  return {
    progress: updatedProgress,
    lessonResult: updatedLessonResult,
    passedNow: passedThisAttempt,
    newlyCompleted,
  };
}

/**
 * Mantiene compatibilidad temporal con la vista actual hasta actualizar el reproductor en el Paso 3.
 */
export async function completeLessonWithStreak(
  uid: string,
  course: Course,
  lessonId: string
): Promise<CourseProgress> {
  const result = await submitLessonAttempt(uid, course, lessonId, 100);
  return result.progress;
}