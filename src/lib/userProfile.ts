import { User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { SupportedLocale, UserProfile } from '@/types/linglob';

interface SyncOptions {
  nickname?: string;
  preferredLanguage?: SupportedLocale;
}

/**
 * Lee el documento del usuario en "users/{uid}".
 * - Si el usuario es nuevo, lo crea completo.
 * - Si ya existía en tu base anterior de Firebase Studio, conserva sus datos
 *   y solo rellena los campos nuevos que le falten (como rachas o lecciones).
 */
export async function syncUserProfile(
  firebaseUser: User,
  options?: SyncOptions
): Promise<UserProfile> {
  const userRef = doc(db, 'users', firebaseUser.uid);
  const snapshot = await getDoc(userRef);
  const nowIso = new Date().toISOString();

  // Caso 1: Usuario nuevo (nunca había entrado antes)
  if (!snapshot.exists()) {
    const fallbackName =
      options?.nickname?.trim() ||
      firebaseUser.displayName?.trim() ||
      firebaseUser.email?.split('@')[0] ||
      'Estudiante';

    const newProfile: UserProfile = {
      id: firebaseUser.uid,
      email: firebaseUser.email ?? '',
      nickname: fallbackName,
      preferredLanguage: options?.preferredLanguage ?? 'es',
      profilePictureUrl: firebaseUser.photoURL ?? '',
      courseIds: [],
      streakDays: 0,
      lastActivityDate: null,
      completedLessonsCount: 0,
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    await setDoc(userRef, newProfile);
    return newProfile;
  }

  // Caso 2: Usuario que ya existía en Firestore (migración automática y segura)
  const existing = snapshot.data() as Partial<UserProfile>;

  const normalizedProfile: UserProfile = {
    id: existing.id ?? firebaseUser.uid,
    email: existing.email ?? firebaseUser.email ?? '',
    nickname:
      existing.nickname ||
      options?.nickname?.trim() ||
      firebaseUser.displayName ||
      'Estudiante',
    preferredLanguage: existing.preferredLanguage ?? options?.preferredLanguage ?? 'es',
    profilePictureUrl: existing.profilePictureUrl ?? firebaseUser.photoURL ?? '',
    courseIds: Array.isArray(existing.courseIds) ? existing.courseIds : [],
    streakDays: typeof existing.streakDays === 'number' ? existing.streakDays : 0,
    lastActivityDate: existing.lastActivityDate ?? null,
    completedLessonsCount:
      typeof existing.completedLessonsCount === 'number'
        ? existing.completedLessonsCount
        : 0,
    createdAt: existing.createdAt ?? nowIso,
    updatedAt: nowIso,
  };

  // Solo escribimos en Firestore si al documento viejo le faltaba algún campo nuevo
  const needsMigration =
    existing.streakDays === undefined ||
    existing.completedLessonsCount === undefined ||
    existing.lastActivityDate === undefined ||
    !Array.isArray(existing.courseIds);

  if (needsMigration) {
    await setDoc(userRef, normalizedProfile, { merge: true });
  }

  return normalizedProfile;
}

/**
 * Actualiza el idioma preferido del usuario en Firestore ("es" o "en").
 */
export async function updateUserLocale(
  uid: string,
  preferredLanguage: SupportedLocale
): Promise<void> {
  const userRef = doc(db, 'users', uid);
  await setDoc(
    userRef,
    {
      preferredLanguage,
      updatedAt: new Date().toISOString(),
    },
    { merge: true }
  );
}