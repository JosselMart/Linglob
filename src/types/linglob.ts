// Contratos de datos (TypeScript) para toda la plataforma LinGlob.
// Incluye compatibilidad con Firestore ("users" y "progress"), soporte bilingüe (es/en),
// 5 tipos de ejercicios interactivos y registro detallado de calificaciones por lección.

export type SupportedLocale = 'es' | 'en';

export type CourseLanguage = 'english' | 'french';

export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';

// Regla pedagógica oficial de LinGlob: mínimo 70% para aprobar y desbloquear la siguiente lección
export const PASSING_SCORE_PERCENT = 70;

// Texto bilingüe obligatorio para evitar secciones que se queden en un solo idioma
export interface LocalizedText {
  es: string;
  en: string;
}

// Perfil del estudiante guardado en Firestore: colección "users/{uid}"
export interface UserProfile {
  id: string;                        // Mismo UID de Firebase Auth
  email: string;
  nickname: string;                  // Nombre visible del usuario
  preferredLanguage: SupportedLocale;
  profilePictureUrl?: string;        // Foto de perfil de Google (opcional)
  courseIds: string[];               // IDs de cursos inscritos
  streakDays: number;                // Días de racha acumulados
  lastActivityDate: string | null;   // Fecha "YYYY-MM-DD" de la última actividad
  completedLessonsCount: number;     // Total de lecciones aprobadas
  createdAt?: string;
  updatedAt?: string;
}

// Tipos de ejercicios interactivos soportados por el reproductor de lecciones
export type ExerciseType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'word_order'
  | 'listening'
  | 'matching';

// 1. Selección múltiple (con audio opcional de apoyo)
export interface MultipleChoiceExercise {
  id: string;
  type: 'multiple_choice';
  question: LocalizedText;
  audioPhrase?: string;
  audioLang?: 'en-US' | 'fr-FR';
  options: {
    es: string[];
    en: string[];
  };
  correctAnswerIndex: number;
  explanation: LocalizedText;
}

// 2. Completar escribiendo la palabra o conjugación correcta
export interface FillBlankExercise {
  id: string;
  type: 'fill_blank';
  instruction: LocalizedText;
  sentenceBefore: string;
  sentenceAfter: string;
  acceptedAnswers: string[];         // Variantes válidas (ej. ["I'm", "I am"])
  hint?: LocalizedText;
  explanation: LocalizedText;
}

// 3. Ordenar palabras para construir una oración en inglés o francés
export interface WordOrderExercise {
  id: string;
  type: 'word_order';
  instruction: LocalizedText;
  meaningHint: LocalizedText;        // Significado en el idioma del estudiante
  correctTokens: string[];           // Palabras en el orden exacto correcto
  distractorTokens?: string[];       // Palabras extra opcionales para mayor reto
  explanation: LocalizedText;
}

// 4. Comprensión auditiva (escuchar frase real en inglés/francés y responder)
export interface ListeningExercise {
  id: string;
  type: 'listening';
  instruction: LocalizedText;
  audioPhrase: string;
  audioLang: 'en-US' | 'fr-FR';
  options: {
    es: string[];
    en: string[];
  };
  correctAnswerIndex: number;
  explanation: LocalizedText;
}

// 5. Emparejar expresiones en inglés/francés con su traducción correcta
export interface MatchingPair {
  id: string;
  phrase: string;                    // Frase en inglés o francés
  translation: LocalizedText;        // Traducción en español/inglés
}

export interface MatchingExercise {
  id: string;
  type: 'matching';
  instruction: LocalizedText;
  pairs: MatchingPair[];
  explanation: LocalizedText;
}

export type InteractiveExercise =
  | MultipleChoiceExercise
  | FillBlankExercise
  | WordOrderExercise
  | ListeningExercise
  | MatchingExercise;

// Contrato anterior (se mantiene temporalmente hasta migrar el banco completo en el Paso 2)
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
    translation: LocalizedText;      // Traducción para el estudiante
  }[];
  exercises: LessonExercise[];
  interactiveExercises?: InteractiveExercise[];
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

// Registro individual de desempeño por cada lección (se guarda en Firestore y se muestra en la web)
export interface LessonResult {
  lessonId: string;
  bestScore: number;                 // Mejor calificación obtenida (0 a 100)
  lastScore: number;                 // Calificación del último intento (0 a 100)
  attempts: number;                  // Cantidad de veces que se ha realizado
  passed: boolean;                   // true únicamente si bestScore >= PASSING_SCORE_PERCENT
  lastAttemptAt: string;             // Fecha ISO del último intento
  passedAt?: string | null;          // Fecha ISO en que se aprobó
}

// Progreso del estudiante en un curso: "users/{uid}/progress/{courseId}"
export interface CourseProgress {
  courseId: string;
  completedLessonIds: string[];
  lessonResults?: Record<string, LessonResult>;
  averageScore?: number;             // Promedio general de calificaciones del curso (0 a 100)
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