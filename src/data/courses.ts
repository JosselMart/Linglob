import { Course } from '@/types/linglob';

// Catálogo bilingüe (ES / EN) optimizado de LinGlob:
// 4 cursos sólidos con 4 lecciones completas cada uno, ejemplos y ejercicios.
export const COURSES_CATALOG: Course[] = [
  {
    id: 'ingles-desde-cero',
    title: {
      es: 'Inglés desde Cero: Fundamentos',
      en: 'English from Scratch: Foundations',
    },
    description: {
      es: 'Aprende las bases esenciales del inglés de forma práctica: saludos, verbo to be, rutinas diarias y vocabulario para comunicarte desde el primer día.',
      en: 'Learn the essential foundations of English practically: greetings, verb to be, daily routines, and everyday vocabulary to communicate from day one.',
    },
    language: 'english',
    level: 'beginner',
    imageUrl:
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80',
    estimatedHours: 4,
    lessons: [
      {
        id: 'en-beg-1',
        order: 1,
        title: {
          es: 'Saludos, presentaciones y cortesía',
          en: 'Greetings, Introductions & Courtesy',
        },
        summary: {
          es: 'Cómo saludar en distintos momentos del día y presentarte con naturalidad.',
          en: 'How to greet people throughout the day and introduce yourself naturally.',
        },
        content: {
          es: 'En inglés existen saludos formales e informales. Para presentarte usamos "My name is..." o la forma corta "I am...". Recuerda que "Good evening" se usa al llegar de noche y "Good night" solo para despedirse antes de dormir.',
          en: 'English uses both formal and informal greetings. To introduce yourself, use "My name is..." or the shorter "I am...". Remember that "Good evening" is used when arriving at night, whereas "Good night" is only used as a farewell before going to sleep.',
        },
        examples: [
          {
            phrase: 'Hello! My name is Sofía. Nice to meet you.',
            translation: {
              es: '¡Hola! Mi nombre es Sofía. Mucho gusto.',
              en: 'Standard polite greeting and self-introduction.',
            },
          },
          {
            phrase: 'Good morning! How are you doing today?',
            translation: {
              es: '¡Buenos días! ¿Cómo estás hoy?',
              en: 'Friendly morning greeting asking how someone is doing.',
            },
          },
          {
            phrase: 'See you tomorrow, have a great night!',
            translation: {
              es: '¡Nos vemos mañana, que tengas excelente noche!',
              en: 'Warm farewell used at the end of the day.',
            },
          },
        ],
        exercises: [
          {
            id: 'en-beg-1-q1',
            question: {
              es: '¿Qué expresión usas al despedirte por la noche antes de ir a dormir?',
              en: 'Which expression do you use when saying goodbye late at night?',
            },
            options: {
              es: ['Good evening', 'Good night', 'Good afternoon'],
              en: ['Good evening', 'Good night', 'Good afternoon'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Good night" se usa únicamente como despedida nocturna; "Good evening" es para saludar al llegar.',
              en: '"Good night" is used strictly as a farewell; "Good evening" is used as a greeting.',
            },
          },
          {
            id: 'en-beg-1-q2',
            question: {
              es: 'Completa la presentación: "Hi, ___ Carlos."',
              en: 'Complete the introduction: "Hi, ___ Carlos."',
            },
            options: {
              es: ['I am', 'You is', 'They am'],
              en: ['I am', 'You is', 'They am'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: 'Con el pronombre "I" siempre se utiliza "am" (I am / I\'m).',
              en: 'With the pronoun "I", you always use "am" (I am / I\'m).',
            },
          },
        ],
      },
      {
        id: 'en-beg-2',
        order: 2,
        title: {
          es: 'El verbo To Be (Ser o Estar)',
          en: 'The Verb To Be',
        },
        summary: {
          es: 'Domina las tres formas del presente (am, is, are) en afirmativo y negativo.',
          en: 'Master the three present forms (am, is, are) in affirmative and negative sentences.',
        },
        content: {
          es: 'El verbo "to be" es la columna vertebral del inglés. Cambia según la persona: I am, You/We/They are, y He/She/It is. Para negar basta con agregar "not" después del verbo (is not / isn\'t, are not / aren\'t).',
          en: 'The verb "to be" is the backbone of English. It changes by subject: I am, You/We/They are, and He/She/It is. To make it negative, simply add "not" after the verb (is not / isn\'t, are not / aren\'t).',
        },
        examples: [
          {
            phrase: 'She is an engineering student.',
            translation: {
              es: 'Ella es estudiante de ingeniería.',
              en: 'Third-person singular affirmative using "is".',
            },
          },
          {
            phrase: 'We are ready for the English class.',
            translation: {
              es: 'Estamos listos para la clase de inglés.',
              en: 'First-person plural affirmative using "are".',
            },
          },
          {
            phrase: 'They are not from Mexico, they are from Canada.',
            translation: {
              es: 'Ellos no son de México, son de Canadá.',
              en: 'Negative form with "are not" followed by affirmative contrast.',
            },
          },
        ],
        exercises: [
          {
            id: 'en-beg-2-q1',
            question: {
              es: 'Elige la forma correcta: "My brother ___ at work right now."',
              en: 'Choose the correct form: "My brother ___ at work right now."',
            },
            options: {
              es: ['are', 'am', 'is'],
              en: ['are', 'am', 'is'],
            },
            correctAnswerIndex: 2,
            explanation: {
              es: '"My brother" equivale a "He" (tercera persona singular), por lo que lleva "is".',
              en: '"My brother" equals "He" (third-person singular), so it requires "is".',
            },
          },
          {
            id: 'en-beg-2-q2',
            question: {
              es: '¿Cuál oración está correctamente escrita en negativo?',
              en: 'Which sentence is written correctly in the negative form?',
            },
            options: {
              es: ['We isn\'t tired.', 'We are not tired.', 'We am not tired.'],
              en: ['We isn\'t tired.', 'We are not tired.', 'We am not tired.'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Con "We" corresponde usar "are not" o "aren\'t".',
              en: 'With "We", the proper negative form is "are not" or "aren\'t".',
            },
          },
        ],
      },
      {
        id: 'en-beg-3',
        order: 3,
        title: {
          es: 'Presente Simple y rutinas diarias',
          en: 'Simple Present & Daily Routines',
        },
        summary: {
          es: 'Habla de tus hábitos, horarios y actividades cotidianas.',
          en: 'Talk about your habits, schedules, and everyday activities.',
        },
        content: {
          es: 'El Presente Simple describe acciones habituales. Con I, You, We y They el verbo queda igual ("I study"). Con He, She e It se agrega "-s" o "-es" al final del verbo ("She studies"). Para preguntar usamos "Do" o "Does".',
          en: 'The Simple Present describes habits and routines. With I, You, We, and They the base verb stays unchanged ("I study"). With He, She, and It, add "-s" or "-es" ("She studies"). Questions begin with "Do" or "Does".',
        },
        examples: [
          {
            phrase: 'I practice English every morning for twenty minutes.',
            translation: {
              es: 'Practico inglés todas las mañanas durante veinte minutos.',
              en: 'Daily habit expressed with the base verb "practice".',
            },
          },
          {
            phrase: 'He works in a software company.',
            translation: {
              es: 'Él trabaja en una empresa de software.',
              en: 'Third-person singular adds "-s" to "work".',
            },
          },
          {
            phrase: 'Do you drink coffee in the morning?',
            translation: {
              es: '¿Tomas café en la mañana?',
              en: 'Yes/No question starting with the auxiliary "Do".',
            },
          },
        ],
        exercises: [
          {
            id: 'en-beg-3-q1',
            question: {
              es: 'Completa: "Laura ___ French on Mondays."',
              en: 'Complete: "Laura ___ French on Mondays."',
            },
            options: {
              es: ['study', 'studies', 'studying'],
              en: ['study', 'studies', 'studying'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'En tercera persona singular (Laura / She), los verbos terminados en consonante + y cambian a "-ies".',
              en: 'In third-person singular (Laura / She), verbs ending in consonant + y change to "-ies".',
            },
          },
          {
            id: 'en-beg-3-q2',
            question: {
              es: '¿Qué auxiliar inicia la pregunta: "___ they live near the beach?"',
              en: 'Which auxiliary starts the question: "___ they live near the beach?"',
            },
            options: {
              es: ['Does', 'Is', 'Do'],
              en: ['Does', 'Is', 'Do'],
            },
            correctAnswerIndex: 2,
            explanation: {
              es: 'Para preguntas en Presente Simple con "they" se utiliza el auxiliar "Do".',
              en: 'For Simple Present questions with "they", use the auxiliary "Do".',
            },
          },
        ],
      },
      {
        id: 'en-beg-4',
        order: 4,
        title: {
          es: 'Preguntas clave en viajes y restaurantes',
          en: 'Key Questions for Travel & Restaurants',
        },
        summary: {
          es: 'Frases prácticas con Where, How much y Can I have.',
          en: 'Practical phrases using Where, How much, and Can I have.',
        },
        content: {
          es: 'Para pedir algo con amabilidad en una tienda o restaurante usa "Can I have...?" o "I would like...". Para preguntar precios usa "How much is this?" y para ubicaciones "Where is...?".',
          en: 'To order politely in a shop or restaurant, use "Can I have...?" or "I would like...". Ask prices with "How much is this?" and locations with "Where is...?".',
        },
        examples: [
          {
            phrase: 'Excuse me, where is the nearest subway station?',
            translation: {
              es: 'Disculpe, ¿dónde está la estación de metro más cercana?',
              en: 'Polite way to ask for directions while traveling.',
            },
          },
          {
            phrase: 'Can I have a glass of water, please?',
            translation: {
              es: '¿Me podría dar un vaso de agua, por favor?',
              en: 'Standard polite request at a restaurant.',
            },
          },
          {
            phrase: 'How much is this notebook?',
            translation: {
              es: '¿Cuánto cuesta este cuaderno?',
              en: 'Asking the price of an item in a store.',
            },
          },
        ],
        exercises: [
          {
            id: 'en-beg-4-q1',
            question: {
              es: '¿Cómo preguntas de forma educada por el precio de un café?',
              en: 'How do you politely ask for the price of a coffee?',
            },
            options: {
              es: ['How much is the coffee?', 'Where is the coffee?', 'Who is the coffee?'],
              en: ['How much is the coffee?', 'Where is the coffee?', 'Who is the coffee?'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: '"How much" se utiliza para preguntar precios.',
              en: '"How much" is used to ask about prices.',
            },
          },
          {
            id: 'en-beg-4-q2',
            question: {
              es: '¿Qué frase suena más natural y cortés para ordenar comida?',
              en: 'Which sentence sounds most natural and polite when ordering food?',
            },
            options: {
              es: ['Give me a sandwich.', 'I would like a sandwich, please.', 'Where a sandwich?'],
              en: ['Give me a sandwich.', 'I would like a sandwich, please.', 'Where a sandwich?'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"I would like... please" es la forma estándar y educada para ordenar.',
              en: '"I would like... please" is the standard polite way to order.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'gramatica-intermedia-fluidez',
    title: {
      es: 'Inglés Intermedio: Fluidez y Tiempos Verbales',
      en: 'Intermediate English: Fluency & Verb Tenses',
    },
    description: {
      es: 'Da el salto de frases básicas a conversaciones fluidas dominando pasado simple, futuro, conectores y expresiones cotidianas en el trabajo.',
      en: 'Bridge the gap from basic phrases to fluent conversations by mastering past simple, future forms, connectors, and workplace expressions.',
    },
    language: 'english',
    level: 'intermediate',
    imageUrl:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
    estimatedHours: 6,
    lessons: [
      {
        id: 'en-int-1',
        order: 1,
        title: {
          es: 'Pasado Simple: regulares e irregulares',
          en: 'Simple Past: Regular & Irregular Verbs',
        },
        summary: {
          es: 'Cuenta anécdotas y experiencias pasadas con claridad.',
          en: 'Tell stories and describe past experiences clearly.',
        },
        content: {
          es: 'Los verbos regulares en pasado añaden "-ed" (worked, visited), mientras que los irregulares cambian su forma (go -> went, buy -> bought). Al negar o preguntar en pasado usamos "did / didn\'t" y el verbo vuelve a su forma base.',
          en: 'Regular past verbs add "-ed" (worked, visited), while irregular verbs change form (go -> went, buy -> bought). In negative sentences and questions, use "did / didn\'t" and return the main verb to its base form.',
        },
        examples: [
          {
            phrase: 'Yesterday I went to the library and studied for two hours.',
            translation: {
              es: 'Ayer fui a la biblioteca y estudié dos horas.',
              en: 'Combines an irregular verb ("went") and a regular verb ("studied").',
            },
          },
          {
            phrase: 'Did you finish the project on time?',
            translation: {
              es: '¿Terminaste el proyecto a tiempo?',
              en: 'Past question using "Did" + base verb "finish".',
            },
          },
          {
            phrase: 'We didn\'t see the email until this morning.',
            translation: {
              es: 'No vimos el correo hasta esta mañana.',
              en: 'Past negative using "didn\'t" + base verb "see".',
            },
          },
        ],
        exercises: [
          {
            id: 'en-int-1-q1',
            question: {
              es: 'Completa correctamente: "She didn\'t ___ to the meeting yesterday."',
              en: 'Complete correctly: "She didn\'t ___ to the meeting yesterday."',
            },
            options: {
              es: ['went', 'go', 'goes'],
              en: ['went', 'go', 'goes'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Después de "didn\'t" el verbo principal siempre va en su forma base ("go").',
              en: 'After "didn\'t", the main verb always stays in its base form ("go").',
            },
          },
          {
            id: 'en-int-1-q2',
            question: {
              es: '¿Cuál es el pasado del verbo irregular "buy" (comprar)?',
              en: 'What is the past form of the irregular verb "buy"?',
            },
            options: {
              es: ['buyed', 'bought', 'buying'],
              en: ['buyed', 'bought', 'buying'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Buy" es irregular y su forma en pasado simple es "bought".',
              en: '"Buy" is irregular and its Simple Past form is "bought".',
            },
          },
        ],
      },
      {
        id: 'en-int-2',
        order: 2,
        title: {
          es: 'Planes a futuro: Going to vs. Will',
          en: 'Future Plans: Going to vs. Will',
        },
        summary: {
          es: 'Distingue entre planes decididos de antemano y decisiones espontáneas.',
          en: 'Distinguish between prior plans and spontaneous decisions.',
        },
        content: {
          es: 'Usa "be going to" cuando ya tienes un plan pensado antes de hablar ("I am going to travel in July"). Usa "will" para promesas, predicciones generales o decisiones tomadas en ese instante ("Wait, I will help you!").',
          en: 'Use "be going to" when you already made a plan before speaking ("I am going to travel in July"). Use "will" for promises, general predictions, or instant decisions ("Wait, I will help you!").',
        },
        examples: [
          {
            phrase: 'I am going to present my thesis next month.',
            translation: {
              es: 'Voy a presentar mi tesis el próximo mes.',
              en: 'Scheduled plan expressed with "going to".',
            },
          },
          {
            phrase: 'Don\'t worry, I will send you the document tonight.',
            translation: {
              es: 'No te preocupes, te enviaré el documento esta noche.',
              en: 'Promise expressed naturally with "will".',
            },
          },
        ],
        exercises: [
          {
            id: 'en-int-2-q1',
            question: {
              es: 'Suena el teléfono y decides contestar en ese momento. ¿Qué dices?',
              en: 'The phone rings and you decide right now to answer it. What do you say?',
            },
            options: {
              es: ['I will answer it.', 'I going answer it.', 'I answered it tomorrow.'],
              en: ['I will answer it.', 'I going answer it.', 'I answered it tomorrow.'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: 'Para decisiones espontáneas tomadas al momento de hablar se usa "will".',
              en: 'For spontaneous decisions made at the moment of speaking, use "will".',
            },
          },
          {
            id: 'en-int-2-q2',
            question: {
              es: 'Ya compraste boletos para viajar la próxima semana. ¿Cómo lo expresas?',
              en: 'You already bought tickets to travel next week. How do you express it?',
            },
            options: {
              es: ['I am going to travel next week.', 'I travel yesterday.', 'I will travelling.'],
              en: ['I am going to travel next week.', 'I travel yesterday.', 'I will travelling.'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: 'Un plan ya organizado previamente se expresa con "be going to".',
              en: 'A previously arranged plan is expressed with "be going to".',
            },
          },
        ],
      },
      {
        id: 'en-int-3',
        order: 3,
        title: {
          es: 'Conectores para hablar con fluidez',
          en: 'Linking Words for Fluency',
        },
        summary: {
          es: 'Une tus ideas usando however, although, because y therefore.',
          en: 'Connect ideas smoothly with however, although, because, and therefore.',
        },
        content: {
          es: 'Hablar con fluidez no significa hablar rápido, sino enlazar bien las ideas. "Because" explica la causa, "However" introduce un contraste después de un punto, y "Therefore" señala una conclusión lógica.',
          en: 'Fluency is not about speaking fast, but about connecting thoughts clearly. "Because" explains cause, "However" introduces contrast, and "Therefore" signals a logical result.',
        },
        examples: [
          {
            phrase: 'I practiced every day; therefore, my pronunciation improved.',
            translation: {
              es: 'Practiqué todos los días; por lo tanto, mi pronunciación mejoró.',
              en: 'Shows logical consequence using "therefore".',
            },
          },
          {
            phrase: 'Although the exam was challenging, she passed with honors.',
            translation: {
              es: 'Aunque el examen fue difícil, ella aprobó con honores.',
              en: 'Contrasts two ideas inside a single sentence with "although".',
            },
          },
        ],
        exercises: [
          {
            id: 'en-int-3-q1',
            question: {
              es: 'Elige el conector de contraste adecuado: "I wanted to go out. ___, it started raining."',
              en: 'Choose the right contrast connector: "I wanted to go out. ___, it started raining."',
            },
            options: {
              es: ['Because', 'However', 'For example'],
              en: ['Because', 'However', 'For example'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"However" (sin embargo) conecta dos ideas opuestas.',
              en: '"However" connects two contrasting ideas.',
            },
          },
          {
            id: 'en-int-3-q2',
            question: {
              es: '¿Qué conector introduce la razón o causa de algo?',
              en: 'Which connector introduces the reason or cause of something?',
            },
            options: {
              es: ['Because', 'Although', 'Meanwhile'],
              en: ['Because', 'Although', 'Meanwhile'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: '"Because" introduce el motivo o causa.',
              en: '"Because" introduces a reason or cause.',
            },
          },
        ],
      },
      {
        id: 'en-int-4',
        order: 4,
        title: {
          es: 'Inglés profesional para entrevistas y juntas',
          en: 'Professional English for Interviews & Meetings',
        },
        summary: {
          es: 'Expresiones clave para explicar tu experiencia y colaborar en equipo.',
          en: 'Key expressions to describe your experience and collaborate effectively.',
        },
        content: {
          es: 'En entornos laborales se valoran frases claras y corteses: "In my previous role..." para experiencia, "Could you clarify...?" para pedir detalles y "Let\'s schedule a follow-up" para dar seguimiento.',
          en: 'Workplace communication values clarity and politeness: use "In my previous role..." for experience, "Could you clarify...?" to ask for details, and "Let\'s schedule a follow-up" to organize next steps.',
        },
        examples: [
          {
            phrase: 'In my previous project, I developed a web platform with React.',
            translation: {
              es: 'En mi proyecto anterior, desarrollé una plataforma web con React.',
              en: 'Professional way to highlight past technical experience.',
            },
          },
          {
            phrase: 'Could you share the agenda before the meeting?',
            translation: {
              es: '¿Podrías compartir la agenda antes de la reunión?',
              en: 'Polite workplace request using "Could you...".',
            },
          },
        ],
        exercises: [
          {
            id: 'en-int-4-q1',
            question: {
              es: '¿Cuál es la forma más profesional de pedir que repitan o aclaren un punto en una junta?',
              en: 'What is the most professional way to ask for clarification in a meeting?',
            },
            options: {
              es: ['What?! Repeat!', 'Could you clarify that last point, please?', 'No understand.'],
              en: ['What?! Repeat!', 'Could you clarify that last point, please?', 'No understand.'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Could you clarify... please?" es formal, claro y respetuoso.',
              en: '"Could you clarify... please?" is polite, clear, and professional.',
            },
          },
          {
            id: 'en-int-4-q2',
            question: {
              es: 'Completa: "I am responsible ___ managing the database."',
              en: 'Complete: "I am responsible ___ managing the database."',
            },
            options: {
              es: ['for', 'to', 'at'],
              en: ['for', 'to', 'at'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: 'La colocación correcta siempre es "responsible for + verbo-ing".',
              en: 'The standard collocation is always "responsible for + -ing".',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'frances-desde-cero',
    title: {
      es: 'Francés desde Cero: Primeros Pasos',
      en: 'French from Scratch: First Steps',
    },
    description: {
      es: 'Inicia en el idioma francés con pronunciación clara, saludos formales e informales, artículos y verbos fundamentales (être y avoir).',
      en: 'Start learning French with clear pronunciation tips, formal vs. informal greetings, articles, and essential verbs (être and avoir).',
    },
    language: 'french',
    level: 'beginner',
    imageUrl:
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80',
    estimatedHours: 4,
    lessons: [
      {
        id: 'fr-beg-1',
        order: 1,
        title: {
          es: 'Bonjour, Salut y presentaciones básicas',
          en: 'Bonjour, Salut & Basic Introductions',
        },
        summary: {
          es: 'Aprende a saludar con respeto y presentarte en francés.',
          en: 'Learn how to greet respectfully and introduce yourself in French.',
        },
        content: {
          es: 'En francés es muy importante distinguir entre el trato formal ("vous" / Bonjour) y el informal entre amigos ("tu" / Salut). Para decir tu nombre usa "Je m\'appelle..." y para despedirte "Au revoir" o "À bientôt" (hasta pronto).',
          en: 'In French, distinguishing formal ("vous" / Bonjour) from informal ("tu" / Salut) is essential. Say your name with "Je m\'appelle..." and say goodbye with "Au revoir" or "À bientôt" (see you soon).',
        },
        examples: [
          {
            phrase: 'Bonjour ! Je m\'appelle Jossel. Enchanté.',
            translation: {
              es: '¡Buenos días! Me llamo Jossel. Mucho gusto.',
              en: 'Hello! My name is Jossel. Nice to meet you.',
            },
          },
          {
            phrase: 'Salut, comment ça va aujourd\'hui ?',
            translation: {
              es: 'Hola, ¿cómo estás hoy?',
              en: 'Hi, how are you doing today?',
            },
          },
          {
            phrase: 'Merci beaucoup, au revoir !',
            translation: {
              es: '¡Muchas gracias, adiós!',
              en: 'Thank you very much, goodbye!',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-beg-1-q1',
            question: {
              es: '¿Qué saludo es el más adecuado al entrar a una tienda o hablar con un profesor?',
              en: 'Which greeting is most appropriate when entering a shop or speaking to a teacher?',
            },
            options: {
              es: ['Salut', 'Bonjour', 'Merci'],
              en: ['Salut', 'Bonjour', 'Merci'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Bonjour" es el saludo educado y estándar durante el día.',
              en: '"Bonjour" is the polite, standard daytime greeting.',
            },
          },
          {
            id: 'fr-beg-1-q2',
            question: {
              es: '¿Cómo se dice "Me llamo María" en francés?',
              en: 'How do you say "My name is María" in French?',
            },
            options: {
              es: ['Je suis Merci', 'Je m\'appelle María', 'Tu t\'appelles María'],
              en: ['Je suis Merci', 'Je m\'appelle María', 'Tu t\'appelles María'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Je m\'appelle..." significa literalmente "Me llamo...".',
              en: '"Je m\'appelle..." means "My name is...".',
            },
          },
        ],
      },
      {
        id: 'fr-beg-2',
        order: 2,
        title: {
          es: 'Los verbos Être (Ser/Estar) y Avoir (Tener)',
          en: 'The Verbs Être (To Be) & Avoir (To Have)',
        },
        summary: {
          es: 'Domina los dos verbos más usados en todo el idioma francés.',
          en: 'Master the two most frequently used verbs in French.',
        },
        content: {
          es: '"Être" sirve para describir quién eres o dónde estás (Je suis, Tu es, Il/Elle est). "Avoir" sirve para expresar posesión y también la edad en francés (J\'ai vingt ans = Tengo veinte años).',
          en: '"Être" describes who you are or where you are (Je suis, Tu es, Il/Elle est). "Avoir" expresses possession and also age in French (J\'ai vingt ans = I am twenty years old).',
        },
        examples: [
          {
            phrase: 'Je suis étudiant en informatique.',
            translation: {
              es: 'Soy estudiante de informática.',
              en: 'I am a computer science student.',
            },
          },
          {
            phrase: 'Elle a un livre de français.',
            translation: {
              es: 'Ella tiene un libro de francés.',
              en: 'She has a French book.',
            },
          },
          {
            phrase: 'Nous sommes prêts pour commencer.',
            translation: {
              es: 'Estamos listos para comenzar.',
              en: 'We are ready to begin.',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-beg-2-q1',
            question: {
              es: '¿Qué verbo usas en francés para decir tu edad ("Tengo 22 años")?',
              en: 'Which verb do you use in French to state your age ("I am 22 years old")?',
            },
            options: {
              es: ['Être (Je suis)', 'Avoir (J\'ai)', 'Aller (Je vais)'],
              en: ['Être (Je suis)', 'Avoir (J\'ai)', 'Aller (Je vais)'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'En francés la edad se expresa con el verbo avoir: "J\'ai 22 ans".',
              en: 'In French, age is expressed using avoir: "J\'ai 22 ans".',
            },
          },
          {
            id: 'fr-beg-2-q2',
            question: {
              es: 'Completa: "Tu ___ très gentil." (Tú eres muy amable)',
              en: 'Complete: "Tu ___ très gentil." (You are very kind)',
            },
            options: {
              es: ['es', 'suis', 'avons'],
              en: ['es', 'suis', 'avons'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: 'La conjugación de "être" para "tu" es "es" (tu es).',
              en: 'The conjugation of "être" for "tu" is "es" (tu es).',
            },
          },
        ],
      },
      {
        id: 'fr-beg-3',
        order: 3,
        title: {
          es: 'Artículos definidos e indefinidos',
          en: 'Definite & Indefinite Articles',
        },
        summary: {
          es: 'Usa correctamente le, la, l\', les y un, une, des.',
          en: 'Correctly use le, la, l\', les and un, une, des.',
        },
        content: {
          es: 'Todos los sustantivos en francés tienen género (masculino o femenino). "Le / un" son masculinos, "La / une" femeninos, "Les / des" plurales. Si la palabra empieza con vocal o "h" muda, "le" o "la" se contraen a "l\'" (l\'école).',
          en: 'Every French noun has a gender (masculine or feminine). "Le / un" are masculine, "La / une" are feminine, and "Les / des" are plural. Before a vowel or silent "h", "le" or "la" contracts to "l\'" (l\'école).',
        },
        examples: [
          {
            phrase: 'Le café et la baguette sont délicieux.',
            translation: {
              es: 'El café y la baguette están deliciosos.',
              en: 'The coffee and the baguette are delicious.',
            },
          },
          {
            phrase: 'L\'université est ouverte le matin.',
            translation: {
              es: 'La universidad está abierta por la mañana.',
              en: 'The university is open in the morning.',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-beg-3-q1',
            question: {
              es: '¿Qué artículo corresponde antes de "école" (escuela, empieza con vocal)?',
              en: 'Which article comes before "école" (school, starts with a vowel)?',
            },
            options: {
              es: ['la école', 'l\'école', 'le école'],
              en: ['la école', 'l\'école', 'le école'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Delante de vocal, "la" se elide y pasa a escribirse "l\'".',
              en: 'Before a vowel, "la" contracts to "l\'".',
            },
          },
          {
            id: 'fr-beg-3-q2',
            question: {
              es: '¿Cuál es el artículo plural definido ("los / las") en francés?',
              en: 'What is the plural definite article ("the") in French?',
            },
            options: {
              es: ['les', 'un', 'le'],
              en: ['les', 'un', 'le'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: '"Les" sirve para el plural tanto masculino como femenino.',
              en: '"Les" is used for both masculine and feminine plural nouns.',
            },
          },
        ],
      },
      {
        id: 'fr-beg-4',
        order: 4,
        title: {
          es: 'En el café y de compras por la ciudad',
          en: 'At the Café & Shopping Around Town',
        },
        summary: {
          es: 'Pide comida, pregunta precios y agradece con naturalidad.',
          en: 'Order food, ask prices, and thank people naturally.',
        },
        content: {
          es: 'La fórmula mágica de cortesía en Francia es "Je voudrais..." (Quisiera...) seguida de "s\'il vous plaît" (por favor). Para pedir la cuenta di "L\'addition, s\'il vous plaît".',
          en: 'The golden polite phrase in France is "Je voudrais..." (I would like...) followed by "s\'il vous plaît" (please). To ask for the check, say "L\'addition, s\'il vous plaît".',
        },
        examples: [
          {
            phrase: 'Je voudrais un croissant et un café, s\'il vous plaît.',
            translation: {
              es: 'Quisiera un croissant y un café, por favor.',
              en: 'I would like a croissant and a coffee, please.',
            },
          },
          {
            phrase: 'C\'est combien, s\'il vous plaît ?',
            translation: {
              es: '¿Cuánto cuesta, por favor?',
              en: 'How much is it, please?',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-beg-4-q1',
            question: {
              es: '¿Qué significa "Je voudrais un thé, s\'il vous plaît"?',
              en: 'What does "Je voudrais un thé, s\'il vous plaît" mean?',
            },
            options: {
              es: ['No quiero té', 'Quisiera un té, por favor', '¿Dónde venden té?'],
              en: ['I do not want tea', 'I would like a tea, please', 'Where do they sell tea?'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Je voudrais" equivale a "Quisiera" y es la forma más cortés de pedir algo.',
              en: '"Je voudrais" means "I would like" and is the politest way to order.',
            },
          },
          {
            id: 'fr-beg-4-q2',
            question: {
              es: '¿Cómo pides la cuenta al mesero en francés?',
              en: 'How do you ask the waiter for the bill in French?',
            },
            options: {
              es: ['Bonjour merci', 'L\'addition, s\'il vous plaît', 'Je m\'appelle'],
              en: ['Bonjour merci', 'L\'addition, s\'il vous plaît', 'Je m\'appelle'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"L\'addition" significa "la cuenta".',
              en: '"L\'addition" means "the bill/check".',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'frances-conversacional',
    title: {
      es: 'Francés Intermedio: Conversación y Cultura',
      en: 'Intermediate French: Conversation & Culture',
    },
    description: {
      es: 'Expresa opiniones, narra eventos pasados con Passé Composé y desenvuélvete en situaciones cotidianas en países francófonos.',
      en: 'Express opinions, narrate past events with Passé Composé, and navigate everyday conversations in French-speaking countries.',
    },
    language: 'french',
    level: 'intermediate',
    imageUrl:
      'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=80',
    estimatedHours: 5,
    lessons: [
      {
        id: 'fr-int-1',
        order: 1,
        title: {
          es: 'Verbos regulares en -ER en presente',
          en: 'Regular -ER Verbs in Present Tense',
        },
        summary: {
          es: 'Conjuga cientos de verbos cotidianos como parler, aimer y travailler.',
          en: 'Conjugate hundreds of everyday verbs like parler, aimer, and travailler.',
        },
        content: {
          es: 'Más del 80% de los verbos franceses terminan en "-er". Para conjugarlos quita "-er" y agrega: -e (je), -es (tu), -e (il/elle), -ons (nous), -ez (vous), -ent (ils/elles).',
          en: 'Over 80% of French verbs end in "-er". Drop "-er" and add: -e (je), -es (tu), -e (il/elle), -ons (nous), -ez (vous), -ent (ils/elles).',
        },
        examples: [
          {
            phrase: 'Nous parlons français pendant le cours.',
            translation: {
              es: 'Hablamos francés durante la clase.',
              en: 'We speak French during the class.',
            },
          },
          {
            phrase: 'Vous travaillez dans quelle ville ?',
            translation: {
              es: '¿En qué ciudad trabaja usted?',
              en: 'Which city do you work in?',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-int-1-q1',
            question: {
              es: 'Completa: "Nous ___ la musique française." (aimer)',
              en: 'Complete: "Nous ___ la musique française." (aimer)',
            },
            options: {
              es: ['aime', 'aimons', 'aimez'],
              en: ['aime', 'aimons', 'aimez'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Con "nous", los verbos regulares en -er siempre terminan en "-ons".',
              en: 'With "nous", regular -er verbs always end in "-ons".',
            },
          },
          {
            id: 'fr-int-1-q2',
            question: {
              es: 'Completa: "Tu ___ espagnol et anglais." (parler)',
              en: 'Complete: "Tu ___ espagnol et anglais." (parler)',
            },
            options: {
              es: ['parles', 'parlons', 'parlent'],
              en: ['parles', 'parlons', 'parlent'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: 'Para "tu" la terminación del presente regular es "-es".',
              en: 'For "tu", the regular present ending is "-es".',
            },
          },
        ],
      },
      {
        id: 'fr-int-2',
        order: 2,
        title: {
          es: 'La negación: Ne ... pas',
          en: 'Negation: Ne ... pas',
        },
        summary: {
          es: 'Aprende a negar correctamente rodeando el verbo.',
          en: 'Learn to form negative sentences by wrapping the verb.',
        },
        content: {
          es: 'En francés estándar la negación usa dos palabras que abrazan al verbo conjugado: "ne" antes y "pas" después ("Je ne sais pas"). Si el verbo empieza por vocal, "ne" se vuelve "n\'" ("Je n\'aime pas").',
          en: 'Standard French negation wraps the conjugated verb with two words: "ne" before and "pas" after ("Je ne sais pas"). Before a vowel, "ne" becomes "n\'" ("Je n\'aime pas").',
        },
        examples: [
          {
            phrase: 'Je ne comprends pas cette phrase.',
            translation: {
              es: 'No entiendo esta frase.',
              en: 'I do not understand this sentence.',
            },
          },
          {
            phrase: 'Il n\'habite pas à Paris, il habite à Lyon.',
            translation: {
              es: 'Él no vive en París, vive en Lyon.',
              en: 'He does not live in Paris; he lives in Lyon.',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-int-2-q1',
            question: {
              es: '¿Cómo se niega "J\'aime le froid" (Me gusta el frío)?',
              en: 'How do you negate "J\'aime le froid" (I like the cold)?',
            },
            options: {
              es: ['Je pas aime le froid.', 'Je n\'aime pas le froid.', 'Je ne pas aime le froid.'],
              en: ['Je pas aime le froid.', 'Je n\'aime pas le froid.', 'Je ne pas aime le froid.'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Ne" (contraído a "n\'" ante vocal) va antes del verbo y "pas" después.',
              en: '"Ne" (contracted to "n\'" before a vowel) goes before the verb and "pas" after.',
            },
          },
          {
            id: 'fr-int-2-q2',
            question: {
              es: '¿Dónde se colocan "ne" y "pas"?',
              en: 'Where are "ne" and "pas" placed in a sentence?',
            },
            options: {
              es: ['Al final de la oración', 'Alrededor del verbo conjugado', 'Antes del sujeto'],
              en: ['At the end of the sentence', 'Around the conjugated verb', 'Before the subject'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'La estructura estándar es Sujeto + ne + verbo + pas.',
              en: 'The standard structure is Subject + ne + verb + pas.',
            },
          },
        ],
      },
      {
        id: 'fr-int-3',
        order: 3,
        title: {
          es: 'Introducción al Passé Composé',
          en: 'Introduction to Passé Composé',
        },
        summary: {
          es: 'Habla sobre lo que hiciste ayer o la semana pasada.',
          en: 'Talk about what you did yesterday or last week.',
        },
        content: {
          es: 'El Passé Composé es el tiempo más usado para contar acciones terminadas en el pasado. Se forma con un auxiliar en presente (normalmente "avoir") + el participio pasado del verbo (parlé, mangé, fini).',
          en: 'Passé Composé is the most common tense for completed past actions. It combines a present auxiliary (usually "avoir") + the past participle (parlé, mangé, fini).',
        },
        examples: [
          {
            phrase: 'Hier, j\'ai regardé un film en français.',
            translation: {
              es: 'Ayer vi una película en francés.',
              en: 'Yesterday, I watched a movie in French.',
            },
          },
          {
            phrase: 'Nous avons visité le musée du Louvre.',
            translation: {
              es: 'Visitamos el museo del Louvre.',
              en: 'We visited the Louvre Museum.',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-int-3-q1',
            question: {
              es: 'Completa: "Hier, tu ___ fini la leçon !" (avoir)',
              en: 'Complete: "Hier, tu ___ fini la leçon !" (avoir)',
            },
            options: {
              es: ['es', 'as', 'a'],
              en: ['es', 'as', 'a'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Para "tu", el auxiliar "avoir" se conjuga como "as" (tu as fini).',
              en: 'For "tu", the auxiliary "avoir" conjugates as "as" (tu as fini).',
            },
          },
          {
            id: 'fr-int-3-q2',
            question: {
              es: '¿Cuál es el participio pasado de "parler"?',
              en: 'What is the past participle of "parler"?',
            },
            options: {
              es: ['parlé', 'parlant', 'parlerai'],
              en: ['parlé', 'parlant', 'parlerai'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: 'Los verbos en -er forman su participio terminado en "-é".',
              en: '-er verbs form their past participle ending in "-é".',
            },
          },
        ],
      },
      {
        id: 'fr-int-4',
        order: 4,
        title: {
          es: 'Expresar gustos y opiniones',
          en: 'Expressing Preferences & Opinions',
        },
        summary: {
          es: 'Debate en foros usando À mon avis, Je pense que y J\'adore.',
          en: 'Share opinions in forums using À mon avis, Je pense que, and J\'adore.',
        },
        content: {
          es: 'Para participar en conversaciones o foros usa "À mon avis..." (En mi opinión...), "Je pense que..." (Pienso que...) o "Je préfère..." (Prefiero...).',
          en: 'To participate in discussions or forums, use "À mon avis..." (In my opinion...), "Je pense que..." (I think that...), or "Je préfère..." (I prefer...).',
        },
        examples: [
          {
            phrase: 'À mon avis, apprendre une langue ouvre de nouvelles portes.',
            translation: {
              es: 'En mi opinión, aprender un idioma abre nuevas puertas.',
              en: 'In my opinion, learning a language opens new doors.',
            },
          },
          {
            phrase: 'Je pense que pratiquer avec l\'IA est très utile.',
            translation: {
              es: 'Pienso que practicar con la IA es muy útil.',
              en: 'I think that practicing with AI is very useful.',
            },
          },
        ],
        exercises: [
          {
            id: 'fr-int-4-q1',
            question: {
              es: '¿Qué expresión significa "En mi opinión"?',
              en: 'Which expression means "In my opinion"?',
            },
            options: {
              es: ['À mon avis', 'Au revoir', 'Bien sûr'],
              en: ['À mon avis', 'Au revoir', 'Bien sûr'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: '"À mon avis" se usa para dar tu punto de vista de manera natural.',
              en: '"À mon avis" is used to naturally introduce your point of view.',
            },
          },
          {
            id: 'fr-int-4-q2',
            question: {
              es: '¿Cómo dices "Pienso que es interesante"?',
              en: 'How do you say "I think it is interesting"?',
            },
            options: {
              es: ['Je pense que c\'est intéressant.', 'Je mange que c\'est intéressant.', 'Tu penses au revoir.'],
              en: ['Je pense que c\'est intéressant.', 'Je mange que c\'est intéressant.', 'Tu penses au revoir.'],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: '"Je pense que..." introduce una opinión personal.',
              en: '"Je pense que..." introduces a personal opinion.',
            },
          },
        ],
      },
    ],
  },
];

// Función auxiliar rápida para buscar un curso por su ID
export function getCourseById(courseId: string): Course | undefined {
  return COURSES_CATALOG.find((course) => course.id === courseId);
}