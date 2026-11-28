import {
  arrayUnion,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Course, CourseProgress, UserProfile } from '@/types/linglob';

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
    // Ya estudió hoy: mantiene su racha actual sin duplicar
    return Math.max(1, currentStreak);
  }
  if (diff === 1) {
    // Estudió ayer y vuelve hoy: suma +1 día a la racha
    return currentStreak + 1;
  }
  // Pasaron más de 1 día sin estudiar: reinicia la racha en 1
  return 1;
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

  // 1. Agrega el ID del curso a courseIds sin duplicarlo
  await setDoc(
    userRef,
    {
      courseIds: arrayUnion(courseId),
      updatedAt: nowIso,
    },
    { merge: true }
  );

  // 2. Crea el documento de progreso en 0% solo si aún no existe
  const progressSnap = await getDoc(progressRef);
  if (!progressSnap.exists()) {
    const initialProgress: CourseProgress = {
      courseId,
      completedLessonIds: [],
      progressPercent: 0,
      status: 'in_progress',
      updatedAt: nowIso,
      completedAt: null,
    };
    await setDoc(progressRef, initialProgress);
  }
}

/**
 * Marca una lección como completada en Firestore, recalcula el porcentaje,
 * cierra el curso como "completed" al llegar al 100% y actualiza la racha diaria.
 */
export async function completeLessonWithStreak(
  uid: string,
  course: Course,
  lessonId: string
): Promise<CourseProgress> {
  const userRef = doc(db, 'users', uid);
  const progressRef = doc(db, 'users', uid, 'progress', course.id);
  const nowIso = new Date().toISOString();
  const todayKey = getLocalDateKey();

  // Aseguramos inscripción previa
  await enrollInCourse(uid, course.id);

  const [userSnap, progressSnap] = await Promise.all([
    getDoc(userRef),
    getDoc(progressRef),
  ]);

  const userData = (userSnap.data() ?? {}) as Partial<UserProfile>;
  const existingProgress = progressSnap.exists()
    ? (progressSnap.data() as CourseProgress)
    : {
        courseId: course.id,
        completedLessonIds: [],
        progressPercent: 0,
        status: 'in_progress' as const,
        updatedAt: nowIso,
        completedAt: null,
      };

  const alreadyCompleted = existingProgress.completedLessonIds.includes(lessonId);
  const nextCompletedLessonIds = alreadyCompleted
    ? existingProgress.completedLessonIds
    : [...existingProgress.completedLessonIds, lessonId];

  const totalLessons = course.lessons.length;
  const nextPercent =
    totalLessons > 0
      ? Math.min(100, Math.round((nextCompletedLessonIds.length / totalLessons) * 100))
      : 100;

  const isCourseCompleted = nextCompletedLessonIds.length >= totalLessons;

  const updatedProgress: CourseProgress = {
    courseId: course.id,
    completedLessonIds: nextCompletedLessonIds,
    progressPercent: nextPercent,
    status: isCourseCompleted ? 'completed' : 'in_progress',
    updatedAt: nowIso,
    completedAt: isCourseCompleted
      ? existingProgress.completedAt ?? nowIso
      : null,
  };

  // Calculamos la racha diaria y el total de lecciones completadas del usuario
  const nextStreak = calculateNextStreak(
    typeof userData.streakDays === 'number' ? userData.streakDays : 0,
    userData.lastActivityDate ?? null,
    todayKey
  );

  const currentTotalLessons =
    typeof userData.completedLessonsCount === 'number'
      ? userData.completedLessonsCount
      : 0;
  const nextTotalLessons = alreadyCompleted
    ? currentTotalLessons
    : currentTotalLessons + 1;

  await Promise.all([
    setDoc(progressRef, updatedProgress),
    setDoc(
      userRef,
      {
        streakDays: nextStreak,
        lastActivityDate: todayKey,
        completedLessonsCount: nextTotalLessons,
        updatedAt: nowIso,
      },
      { merge: true }
    ),
  ]);

  return updatedProgress;
}