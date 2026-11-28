// Contratos de datos (TypeScript) para toda la plataforma LinGlob.
// Mantenemos compatibilidad con los campos que ya existen en tu Firestore ("users")
// e incluimos soporte bilingüe (es/en) estricto para todo el contenido educativo.

export type SupportedLocale = 'es' | 'en';

export type CourseLanguage = 'english' | 'french';

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

// Texto bilingüe obligatorio para evitar secciones que se queden en un solo idioma
export interface LocalizedText {
  es: string;
  en: string;
}

// Perfil del estudiante guardado en Firestore: colección "users/{uid}"
export interface UserProfile {
  id: string;                        // Mismo UID de Firebase Auth (compatible con tu base actual)
  email: string;
  nickname: string;                  // Nombre visible del usuario (compatible con tu base actual)
  preferredLanguage: SupportedLocale;
  profilePictureUrl?: string;        // Foto de perfil de Google (opcional)
  courseIds: string[];               // IDs de cursos inscritos (compatible con tu base actual)
  streakDays: number;                // Días de racha acumulados
  lastActivityDate: string | null;   // Fecha "YYYY-MM-DD" de la última actividad
  completedLessonsCount: number;     // Total de lecciones terminadas
  createdAt?: string;
  updatedAt?: string;
}

// Pregunta interactiva de práctica dentro de una lección
export interface LessonExercise {
  id: string;
  question: LocalizedText;
  options: {
    es: string[];
    en: string[];
  };
  correctAnswerIndex: number;
  explanation: LocalizedText;
}

// Lección individual dentro de un curso
export interface Lesson {
  id: string;
  order: number;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText;
  examples: {
    phrase: string;                  // Frase en el idioma que se aprende (inglés o francés)
    translation: LocalizedText;      // Traducción para el estudiante según el idioma de la web
  }[];
  exercises: LessonExercise[];
}

// Estructura de cada curso del catálogo
export interface Course {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  language: CourseLanguage;
  level: CourseLevel;
  imageUrl: string;
  estimatedHours: number;
  lessons: Lesson[];
}

// Progreso del estudiante en un curso: "users/{uid}/progress/{courseId}"
export interface CourseProgress {
  courseId: string;
  completedLessonIds: string[];
  progressPercent: number;           // De 0 a 100
  status: 'in_progress' | 'completed';
  updatedAt: string;
  completedAt?: string | null;
}

// Tema o espacio de foro: "forums/{forumId}"
export interface ForumTopic {
  id: string;
  title: string;
  description: string;
  language: CourseLanguage;
  postsCount: number;
  lastPostAt: string | null;
  lastAuthorName: string | null;
  createdByUid: string;
  createdAt: string;
}

// Publicación dentro de un foro: "forums/{forumId}/posts/{postId}"
export interface ForumPost {
  id: string;
  forumId: string;
  authorUid: string;
  authorName: string;
  content: string;
  createdAt: string;
}

// Mensaje usado por el Chatbot y el Tutor IA
export interface AIChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}