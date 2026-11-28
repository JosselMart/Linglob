import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { CourseLanguage, ForumPost, ForumTopic } from '@/types/linglob';

/**
 * Si la colección "forums" está vacía la primera vez, crea los dos foros
 * base de tus capturas ("English Language" y "Le Coin Français").
 */
export async function ensureStarterForums(uid: string): Promise<void> {
  const forumsRef = collection(db, 'forums');
  const existing = await getDocs(forumsRef);

  if (!existing.empty) return;

  const nowIso = new Date().toISOString();

  const starterForums: Omit<ForumTopic, 'id'>[] = [
    {
      title: 'English Language',
      description: 'Discute todo lo relacionado con el aprendizaje del inglés, dudas de gramática y práctica diaria.',
      language: 'english',
      postsCount: 0,
      lastPostAt: null,
      lastAuthorName: null,
      createdByUid: uid,
      createdAt: nowIso,
    },
    {
      title: 'Le Coin Français',
      description: 'Un espacio para practicar francés, compartir expresiones y resolver dudas con otros estudiantes.',
      language: 'french',
      postsCount: 0,
      lastPostAt: null,
      lastAuthorName: null,
      createdByUid: uid,
      createdAt: nowIso,
    },
  ];

  await Promise.all([
    setDoc(doc(db, 'forums', 'english-language'), starterForums[0]),
    setDoc(doc(db, 'forums', 'le-coin-francais'), starterForums[1]),
  ]);
}

/**
 * Obtiene la lista completa de foros ordenados por fecha de creación.
 */
export async function getForums(uid: string): Promise<ForumTopic[]> {
  await ensureStarterForums(uid);

  const forumsRef = collection(db, 'forums');
  const q = query(forumsRef, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...(docSnap.data() as Omit<ForumTopic, 'id'>),
  }));
}

/**
 * Crea un nuevo foro en Cloud Firestore (soluciona la creación funcional de foros).
 */
export async function createForum(params: {
  title: string;
  description: string;
  language: CourseLanguage;
  createdByUid: string;
}): Promise<ForumTopic> {
  const nowIso = new Date().toISOString();
  const payload: Omit<ForumTopic, 'id'> = {
    title: params.title.trim(),
    description: params.description.trim(),
    language: params.language,
    postsCount: 0,
    lastPostAt: null,
    lastAuthorName: null,
    createdByUid: params.createdByUid,
    createdAt: nowIso,
  };

  const docRef = await addDoc(collection(db, 'forums'), payload);
  return { id: docRef.id, ...payload };
}

/**
 * Lee la información de un foro individual por su ID.
 */
export async function getForumById(forumId: string): Promise<ForumTopic | null> {
  const docSnap = await getDoc(doc(db, 'forums', forumId));
  if (!docSnap.exists()) return null;
  return {
    id: docSnap.id,
    ...(docSnap.data() as Omit<ForumTopic, 'id'>),
  };
}

/**
 * Obtiene todas las publicaciones de un foro ordenadas cronológicamente.
 */
export async function getForumPosts(forumId: string): Promise<ForumPost[]> {
  const postsRef = collection(db, 'forums', forumId, 'posts');
  const q = query(postsRef, orderBy('createdAt', 'asc'));
  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...(docSnap.data() as Omit<ForumPost, 'id'>),
  }));
}

/**
 * Publica un comentario en un foro y actualiza el contador de publicaciones.
 */
export async function createForumPost(params: {
  forumId: string;
  authorUid: string;
  authorName: string;
  content: string;
}): Promise<ForumPost> {
  const nowIso = new Date().toISOString();
  const postPayload: Omit<ForumPost, 'id'> = {
    forumId: params.forumId,
    authorUid: params.authorUid,
    authorName: params.authorName,
    content: params.content.trim(),
    createdAt: nowIso,
  };

  const postRef = await addDoc(
    collection(db, 'forums', params.forumId, 'posts'),
    postPayload
  );

  // Actualizamos contador y último autor en el documento padre del foro
  await setDoc(
    doc(db, 'forums', params.forumId),
    {
      postsCount: increment(1),
      lastPostAt: nowIso,
      lastAuthorName: params.authorName,
    },
    { merge: true }
  );

  return { id: postRef.id, ...postPayload };
}