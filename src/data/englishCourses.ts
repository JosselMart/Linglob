import { Course } from '@/types/linglob';

const EN_A1_COVER =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 420'><rect width='800' height='420' fill='%230F172A'/><circle cx='680' cy='80' r='160' fill='%231D4ED8' fill-opacity='0.35'/><circle cx='140' cy='360' r='120' fill='%232563EB' fill-opacity='0.25'/><text x='56' y='185' fill='%2393C5FD' font-family='system-ui,sans-serif' font-size='26' font-weight='700' letter-spacing='3'>CEFR A1 · ENGLISH</text><text x='56' y='245' fill='%23FFFFFF' font-family='system-ui,sans-serif' font-size='44' font-weight='800'>Foundations</text><text x='56' y='292' fill='%23CBD5E1' font-family='system-ui,sans-serif' font-size='22'>Greetings · To Be · Routines · Places</text></svg>";

const EN_B1_COVER =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 420'><rect width='800' height='420' fill='%231E293B'/><circle cx='690' cy='340' r='180' fill='%234338CA' fill-opacity='0.35'/><circle cx='110' cy='70' r='110' fill='%232563EB' fill-opacity='0.25'/><text x='56' y='185' fill='%23A5B4FC' font-family='system-ui,sans-serif' font-size='26' font-weight='700' letter-spacing='3'>CEFR B1 · ENGLISH</text><text x='56' y='245' fill='%23FFFFFF' font-family='system-ui,sans-serif' font-size='44' font-weight='800'>Intermediate Fluency</text><text x='56' y='292' fill='%23CBD5E1' font-family='system-ui,sans-serif' font-size='22'>Past · Present Perfect · Modals · Conditionals</text></svg>";

export const ENGLISH_COURSES: Course[] = [
  {
    id: 'ingles-desde-cero',
    title: {
      es: 'Inglés desde Cero: Fundamentos',
      en: 'English from Scratch: Foundations',
    },
    description: {
      es: 'Domina saludos, verbo to be, rutinas diarias y vocabulario esencial paso a paso con práctica interactiva y audio.',
      en: 'Master greetings, the verb to be, daily routines, and essential vocabulary step by step with interactive audio practice.',
    },
    language: 'english',
    level: 'beginner',
    imageUrl: EN_A1_COVER,
    estimatedHours: 6,
    lessons: [
      {
        id: 'en-beg-1',
        order: 1,
        title: {
          es: 'Saludos, Presentaciones y Cortesía',
          en: 'Greetings, Introductions & Courtesy',
        },
        summary: {
          es: 'Aprende a saludar según la hora del día, presentarte con naturalidad y despedirte con cortesía.',
          en: 'Learn to greet people by time of day, introduce yourself naturally, and say goodbye politely.',
        },
        content: {
          es: 'En inglés el saludo cambia según el momento del día: "Good morning" por la mañana, "Good afternoon" por la tarde y "Good evening" al llegar por la noche. Recuerda un detalle clave: "Good night" solo se usa para despedirse o ir a dormir, nunca al llegar. Para presentarte usa "My name is..." o "I am...", seguido de "Nice to meet you" (Mucho gusto).',
          en: 'In English, greetings depend on the time of day: "Good morning", "Good afternoon", and "Good evening" when arriving at night. Keep in mind that "Good night" is only used as a farewell or before going to sleep, never as a greeting upon arrival. To introduce yourself, say "My name is..." or "I am...", followed by "Nice to meet you".',
        },
        examples: [
          {
            phrase: 'Good morning! My name is Sofia. Nice to meet you.',
            translation: {
              es: '¡Buenos días! Mi nombre es Sofía. Mucho gusto en conocerte.',
              en: 'Standard polite morning introduction.',
            },
          },
          {
            phrase: 'Good evening, how are you doing today?',
            translation: {
              es: 'Buenas noches (al llegar), ¿cómo estás hoy?',
              en: 'Formal or polite evening greeting.',
            },
          },
          {
            phrase: 'See you tomorrow. Have a good night!',
            translation: {
              es: '¡Nos vemos mañana. Que tengas buenas noches!',
              en: 'Polite farewell at the end of the day.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-beg-1-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Llegas a una reunión a las 8:00 p. m. ¿Cuál es el saludo correcto al entrar?',
              en: 'You arrive at a meeting at 8:00 PM. Which greeting is correct upon arrival?',
            },
            audioPhrase: 'Good evening, everyone.',
            audioLang: 'en-US',
            options: {
              es: ['Good night', 'Good evening', 'Good afternoon'],
              en: ['Good night', 'Good evening', 'Good afternoon'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Good evening" se usa para saludar al llegar por la noche; "Good night" es únicamente para despedirse.',
              en: '"Good evening" is used when arriving at night; "Good night" is only used as a farewell.',
            },
          },
          {
            id: 'en-beg-1-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha el audio en inglés y selecciona la frase que escuchaste.',
              en: 'Listen to the English audio and select the sentence you heard.',
            },
            audioPhrase: 'Hi, my name is Daniel. Nice to meet you.',
            audioLang: 'en-US',
            options: {
              es: [
                'Hi, my name is Daniel. See you tomorrow.',
                'Hi, my name is Daniel. Nice to meet you.',
                'Good morning, Daniel. How old are you?',
              ],
              en: [
                'Hi, my name is Daniel. See you tomorrow.',
                'Hi, my name is Daniel. Nice to meet you.',
                'Good morning, Daniel. How old are you?',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'En el audio se escucha claramente la presentación "Hi, my name is Daniel. Nice to meet you."',
              en: 'The audio clearly says the introduction "Hi, my name is Daniel. Nice to meet you."',
            },
          },
          {
            id: 'en-beg-1-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe la palabra faltante para completar la presentación.',
              en: 'Type the missing word to complete the introduction.',
            },
            sentenceBefore: 'Hello, I',
            sentenceAfter: 'Carlos and I live in Acapulco.',
            acceptedAnswers: ['am', "'m"],
            hint: {
              es: 'Primera persona del verbo to be (2 letras).',
              en: 'First person singular of the verb to be (2 letters).',
            },
            explanation: {
              es: 'Con el pronombre "I" siempre se utiliza "am" (I am Carlos).',
              en: 'With the pronoun "I", always use "am" (I am Carlos).',
            },
          },
          {
            id: 'en-beg-1-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para formar la expresión "Mucho gusto en conocerte".',
              en: 'Order the tiles to build the phrase "Nice to meet you."',
            },
            meaningHint: {
              es: 'Mucho gusto en conocerte.',
              en: 'Polite phrase after someone tells you their name.',
            },
            correctTokens: ['Nice', 'to', 'meet', 'you.'],
            distractorTokens: ['meets', 'your'],
            explanation: {
              es: 'La expresión fija correcta es "Nice to meet you" (sin "s" en meet).',
              en: 'The fixed polite expression is "Nice to meet you".',
            },
          },
          {
            id: 'en-beg-1-ex5',
            type: 'matching',
            instruction: {
              es: 'Empareja cada expresión en inglés con su significado correcto.',
              en: 'Match each English expression with its correct meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Good morning',
                translation: { es: 'Buenos días', en: 'Morning greeting' },
              },
              {
                id: 'p2',
                phrase: 'Excuse me',
                translation: { es: 'Disculpa / Con permiso', en: 'Polite interruption' },
              },
              {
                id: 'p3',
                phrase: 'See you later',
                translation: { es: 'Nos vemos luego', en: 'Casual farewell' },
              },
              {
                id: 'p4',
                phrase: 'Thank you very much',
                translation: { es: 'Muchas gracias', en: 'Expressing gratitude' },
              },
            ],
            explanation: {
              es: 'Dominar estas cuatro fórmulas básicas te permite iniciar y cerrar cualquier conversación cordial.',
              en: 'Mastering these four expressions allows you to open and close polite conversations naturally.',
            },
          },
        ],
      },
      {
        id: 'en-beg-2',
        order: 2,
        title: {
          es: 'El Verbo "To Be": Afirmativo, Negativo y Preguntas',
          en: 'Verb "To Be": Affirmative, Negative & Questions',
        },
        summary: {
          es: 'Domina am, is y are para describir identidades, estados y hacer preguntas directas.',
          en: 'Master am, is, and are to describe identities, states, and ask direct questions.',
        },
        content: {
          es: 'El verbo "to be" (ser o estar) cambia según el sujeto: "I am", "he/she/it is" y "you/we/they are". Para negar solo agregas "not" después del verbo ("She is not ready"). Para hacer una pregunta, inviertes el orden colocando el verbo al inicio ("Are you a student?").',
          en: 'The verb "to be" changes by subject: "I am", "he/she/it is", and "you/we/they are". To make negative sentences, add "not" after the verb ("She is not ready"). To ask a yes/no question, invert the subject and verb ("Are you a student?").',
        },
        examples: [
          {
            phrase: 'We are ready for the English class.',
            translation: {
              es: 'Nosotros estamos listos para la clase de inglés.',
              en: 'Plural affirmative with "are".',
            },
          },
          {
            phrase: 'They are not from Spain; they are from Mexico.',
            translation: {
              es: 'Ellos no son de España; son de México.',
              en: 'Negative and affirmative contrast.',
            },
          },
          {
            phrase: 'Is your sister at the university today?',
            translation: {
              es: '¿Tu hermana está en la universidad hoy?',
              en: 'Question form placing "Is" before the subject.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-beg-2-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Elige la forma correcta: "My brother ___ at work right now."',
              en: 'Choose the right form: "My brother ___ at work right now."',
            },
            audioPhrase: 'My brother is at work right now.',
            audioLang: 'en-US',
            options: {
              es: ['am', 'are', 'is'],
              en: ['am', 'are', 'is'],
            },
            correctAnswerIndex: 2,
            explanation: {
              es: '"My brother" equivale a "he" (tercera persona singular), por lo que corresponde "is".',
              en: '"My brother" equals "he" (third person singular), so it takes "is".',
            },
          },
          {
            id: 'en-beg-2-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la oración y elige exactamente lo que dice.',
              en: 'Listen to the sentence and choose exactly what it says.',
            },
            audioPhrase: 'They are not tired today.',
            audioLang: 'en-US',
            options: {
              es: [
                'They are very tired today.',
                'They are not tired today.',
                'Are they tired today?',
              ],
              en: [
                'They are very tired today.',
                'They are not tired today.',
                'Are they tired today?',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'La oración negativa incluye "not" justo después de "are": "They are not tired today."',
              en: 'The negative sentence places "not" right after "are": "They are not tired today."',
            },
          },
          {
            id: 'en-beg-2-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Completa la oración negativa con la forma correcta del verbo to be.',
              en: 'Complete the negative sentence with the correct form of to be.',
            },
            sentenceBefore: 'Laura',
            sentenceAfter: 'not in the classroom; she is in the library.',
            acceptedAnswers: ['is'],
            hint: {
              es: 'Sujeto singular femenino (2 letras).',
              en: 'Third person singular (2 letters).',
            },
            explanation: {
              es: 'Para "Laura" (she) se usa "is", formando "Laura is not...".',
              en: 'For "Laura" (she), we use "is" to form "Laura is not...".',
            },
          },
          {
            id: 'en-beg-2-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para formar la pregunta "¿Eres estudiante universitario?".',
              en: 'Order the words to ask "Are you a university student?".',
            },
            meaningHint: {
              es: '¿Eres un estudiante universitario?',
              en: 'Yes/no question inverting verb and subject.',
            },
            correctTokens: ['Are', 'you', 'a', 'university', 'student?'],
            distractorTokens: ['Is', 'not'],
            explanation: {
              es: 'Las preguntas con "to be" siempre inician con el verbo: "Are you a university student?"',
              en: 'Questions with "to be" start with the verb before the subject: "Are you a university student?"',
            },
          },
          {
            id: 'en-beg-2-ex5',
            type: 'matching',
            instruction: {
              es: 'Relaciona cada pronombre y forma con su equivalente correcto.',
              en: 'Match each subject-verb phrase with its correct meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'I am ready',
                translation: { es: 'Yo estoy listo', en: '1st person singular' },
              },
              {
                id: 'p2',
                phrase: 'She is not here',
                translation: { es: 'Ella no está aquí', en: '3rd person negative' },
              },
              {
                id: 'p3',
                phrase: 'We are friends',
                translation: { es: 'Somos amigos', en: '1st person plural' },
              },
              {
                id: 'p4',
                phrase: 'Are they students?',
                translation: { es: '¿Ellos son estudiantes?', en: '3rd person plural question' },
              },
            ],
            explanation: {
              es: 'Asociar cada pronombre con am / is / are evita errores comunes al hablar.',
              en: 'Linking each pronoun to am / is / are prevents agreement mistakes when speaking.',
            },
          },
        ],
      },
      {
        id: 'en-beg-3',
        order: 3,
        title: {
          es: 'Rutinas Diarias y Presente Simple',
          en: 'Daily Routines & Present Simple',
        },
        summary: {
          es: 'Habla de tus hábitos diarios usando verbos frecuentes, tercera persona (-s) y auxiliares do/does.',
          en: 'Describe daily habits using common verbs, third-person -s, and do/does auxiliaries.',
        },
        content: {
          es: 'El Presente Simple expresa hábitos y verdades generales. Con I, you, we y they el verbo queda igual ("I study"). Con he, she e it agregamos "-s" o "-es" al verbo en afirmativo ("She studies", "He works"). Para negar o preguntar usamos "do" o "does", y el verbo principal vuelve a su forma base ("She does not work").',
          en: 'The Present Simple expresses habits and general facts. With I, you, we, and they, use the base verb ("I study"). With he, she, and it, add "-s" or "-es" in affirmative statements ("She studies", "He works"). In negatives and questions, use "do" or "does" and keep the main verb in its base form.',
        },
        examples: [
          {
            phrase: 'I wake up at seven and drink coffee.',
            translation: {
              es: 'Me despierto a las siete y tomo café.',
              en: 'First person daily routine.',
            },
          },
          {
            phrase: 'My sister practices French every afternoon.',
            translation: {
              es: 'Mi hermana practica francés todas las tardes.',
              en: 'Third person singular adding -s.',
            },
          },
          {
            phrase: 'He does not work on Sundays.',
            translation: {
              es: 'Él no trabaja los domingos.',
              en: 'Third person negative with "does not".',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-beg-3-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Completa la rutina: "Ana ___ English every morning before class."',
              en: 'Complete the routine: "Ana ___ English every morning before class."',
            },
            audioPhrase: 'Ana studies English every morning before class.',
            audioLang: 'en-US',
            options: {
              es: ['study', 'studies', 'studying'],
              en: ['study', 'studies', 'studying'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Al ser tercera persona singular ("Ana"), el verbo termina en consonante + y, cambia a "-ies": studies.',
              en: 'With third-person singular ("Ana"), "study" changes to "studies".',
            },
          },
          {
            id: 'en-beg-3-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha el horario diario e identifica la hora exacta mencionada.',
              en: 'Listen to the daily schedule and identify the exact phrase.',
            },
            audioPhrase: 'I wake up at six and take the bus at seven.',
            audioLang: 'en-US',
            options: {
              es: [
                'I wake up at seven and take the bus at eight.',
                'I wake up at six and take the bus at seven.',
                'I go to sleep at six and work at seven.',
              ],
              en: [
                'I wake up at seven and take the bus at eight.',
                'I wake up at six and take the bus at seven.',
                'I go to sleep at six and work at seven.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El audio menciona "wake up at six" (6:00) y "take the bus at seven" (7:00).',
              en: 'The speaker wakes up at six and takes the bus at seven.',
            },
          },
          {
            id: 'en-beg-3-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe el auxiliar correcto para formar la oración negativa.',
              en: 'Type the correct auxiliary verb for the negative sentence.',
            },
            sentenceBefore: 'He',
            sentenceAfter: 'not eat meat; he prefers vegetables.',
            acceptedAnswers: ['does'],
            hint: {
              es: 'Auxiliar para he/she/it en presente simple (4 letras).',
              en: 'Present simple auxiliary for he/she/it (4 letters).',
            },
            explanation: {
              es: 'En presente simple negativo, con "he" usamos "does not" y el verbo queda en forma base ("eat").',
              en: 'With "he", use "does not" plus the base verb ("eat").',
            },
          },
          {
            id: 'en-beg-3-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para preguntar "¿Practicas inglés todos los días?".',
              en: 'Arrange the tiles to ask "Do you practice English every day?".',
            },
            meaningHint: {
              es: '¿Practicas inglés todos los días?',
              en: 'Question using the auxiliary "Do".',
            },
            correctTokens: ['Do', 'you', 'practice', 'English', 'every', 'day?'],
            distractorTokens: ['Does', 'practices'],
            explanation: {
              es: 'Con "you" la pregunta inicia con "Do" y el verbo "practice" no lleva "s".',
              en: 'With "you", start with "Do" and keep "practice" in its base form.',
            },
          },
          {
            id: 'en-beg-3-ex5',
            type: 'matching',
            instruction: {
              es: 'Une cada acción diaria en inglés con su traducción.',
              en: 'Match each daily action in English with its translation.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Wake up early',
                translation: { es: 'Despertarse temprano', en: 'Morning start' },
              },
              {
                id: 'p2',
                phrase: 'Have breakfast',
                translation: { es: 'Desayunar', en: 'First meal of the day' },
              },
              {
                id: 'p3',
                phrase: 'Go to work',
                translation: { es: 'Ir al trabajo', en: 'Commute to job' },
              },
              {
                id: 'p4',
                phrase: 'Read before bed',
                translation: { es: 'Leer antes de dormir', en: 'Night habit' },
              },
            ],
            explanation: {
              es: 'Estas colocaciones frecuentes ("have breakfast", "go to work") te ayudan a sonar natural.',
              en: 'These common collocations ("have breakfast", "go to work") make your speech sound natural.',
            },
          },
        ],
      },
      {
        id: 'en-beg-4',
        order: 4,
        title: {
          es: 'Lugares, Direcciones y Pedidos Cotidianos',
          en: 'Places, Directions & Everyday Requests',
        },
        summary: {
          es: 'Pide comida o indicaciones en la ciudad usando preposiciones de lugar y peticiones amables.',
          en: 'Ask for directions or order politely using prepositions of place and courteous requests.',
        },
        content: {
          es: 'Para orientarte en una ciudad necesitas tres claves: preguntar con "Excuse me, where is...?", dar indicaciones con imperativos ("Turn left", "Go straight") y ubicar lugares con preposiciones ("next to" = al lado de, "across from" = enfrente de, "between" = entre). En cafés o restaurantes, pide con "Could I have...?" o "I would like...".',
          en: 'To navigate a city, master three tools: asking "Excuse me, where is...?", giving directions with imperatives ("Turn left", "Go straight"), and using prepositions ("next to", "across from", "between"). In cafés or restaurants, order politely with "Could I have...?" or "I would like...".',
        },
        examples: [
          {
            phrase: 'The library is next to the main cafeteria.',
            translation: {
              es: 'La biblioteca está al lado de la cafetería principal.',
              en: 'Using "next to" for location.',
            },
          },
          {
            phrase: 'Go straight two blocks and turn right.',
            translation: {
              es: 'Ve derecho dos cuadras y gira a la derecha.',
              en: 'Giving clear street directions.',
            },
          },
          {
            phrase: 'Could I have a bottle of water, please?',
            translation: {
              es: '¿Me podría dar una botella de agua, por favor?',
              en: 'Polite request in a store or café.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-beg-4-ex1',
            type: 'multiple_choice',
            question: {
              es: '¿Cuál es la forma más cortés de pedir un café en una cafetería?',
              en: 'Which is the most polite way to order a coffee at a café?',
            },
            audioPhrase: 'Could I have a black coffee, please?',
            audioLang: 'en-US',
            options: {
              es: [
                'Give me coffee now.',
                'Could I have a black coffee, please?',
                'Coffee I want.',
              ],
              en: [
                'Give me coffee now.',
                'Could I have a black coffee, please?',
                'Coffee I want.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Could I have..., please?" es la fórmula estándar de cortesía al pedir algo.',
              en: '"Could I have..., please?" is the standard polite formula for ordering.',
            },
          },
          {
            id: 'en-beg-4-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la indicación y selecciona dónde está la farmacia.',
              en: 'Listen to the direction and select where the pharmacy is located.',
            },
            audioPhrase: 'The pharmacy is across from the central bank.',
            audioLang: 'en-US',
            options: {
              es: [
                'Está detrás del banco central.',
                'Está enfrente del banco central.',
                'Está lejos del banco central.',
              ],
              en: [
                'It is behind the central bank.',
                'It is across from the central bank.',
                'It is far from the central bank.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Across from" significa enfrente o cruzando la calle frente a ese lugar.',
              en: '"Across from" means directly opposite / facing the central bank.',
            },
          },
          {
            id: 'en-beg-4-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe la palabra interrogativa para preguntar la ubicación.',
              en: 'Type the question word used to ask for a location.',
            },
            sentenceBefore: 'Excuse me,',
            sentenceAfter: 'is the nearest subway station?',
            acceptedAnswers: ['where'],
            hint: {
              es: 'Significa "¿dónde?" en inglés (5 letras).',
              en: 'Question word for place (5 letters).',
            },
            explanation: {
              es: 'Siempre usamos "Where is...?" para preguntar por la ubicación de un lugar.',
              en: 'Always use "Where is...?" when asking for the location of a place.',
            },
          },
          {
            id: 'en-beg-4-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para dar la indicación "Gira a la derecha en la siguiente esquina".',
              en: 'Order the tiles to say "Turn right at the next corner."',
            },
            meaningHint: {
              es: 'Gira a la derecha en la siguiente esquina.',
              en: 'Street direction imperative.',
            },
            correctTokens: ['Turn', 'right', 'at', 'the', 'next', 'corner.'],
            distractorTokens: ['turns', 'under'],
            explanation: {
              es: 'Las indicaciones usan el imperativo sin sujeto: "Turn right at the next corner."',
              en: 'Directions use the base imperative verb: "Turn right at the next corner."',
            },
          },
          {
            id: 'en-beg-4-ex5',
            type: 'matching',
            instruction: {
              es: 'Empareja cada indicación o lugar con su significado.',
              en: 'Match each direction or place expression with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Go straight ahead',
                translation: { es: 'Sigue todo derecho', en: 'Continue forward' },
              },
              {
                id: 'p2',
                phrase: 'Next to the bank',
                translation: { es: 'Al lado del banco', en: 'Right beside' },
              },
              {
                id: 'p3',
                phrase: 'Turn left',
                translation: { es: 'Gira a la izquierda', en: 'Left turn' },
              },
              {
                id: 'p4',
                phrase: 'The check, please',
                translation: { es: 'La cuenta, por favor', en: 'Asking for the bill' },
              },
            ],
            explanation: {
              es: 'Estas frases resuelven situaciones reales de viaje, transporte y restaurantes.',
              en: 'These expressions solve real travel, transit, and restaurant situations.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'gramatica-intermedia-fluidez',
    title: {
      es: 'Gramática Intermedia y Fluidez',
      en: 'Intermediate Grammar & Fluency',
    },
    description: {
      es: 'Perfecciona el pasado simple, presente perfecto, verbos modales y condicionales para comunicarte con nivel B1.',
      en: 'Master past simple, present perfect, modal verbs, and conditionals to communicate at a B1 level.',
    },
    language: 'english',
    level: 'intermediate',
    imageUrl: EN_B1_COVER,
    estimatedHours: 8,
    lessons: [
      {
        id: 'en-int-1',
        order: 1,
        title: {
          es: 'Pasado Simple y Verbos Irregulares',
          en: 'Past Simple & Irregular Verbs',
        },
        summary: {
          es: 'Narra hechos concluidos en el pasado usando verbos regulares (-ed), irregulares y el auxiliar did.',
          en: 'Narrate completed past events using regular (-ed), irregular verbs, and the auxiliary did.',
        },
        content: {
          es: 'El Pasado Simple describe acciones terminadas en un momento específico (yesterday, last week, in 2022). En afirmativo los verbos regulares añaden "-ed" (worked, visited), pero los irregulares cambian su forma (go -> went, buy -> bought, see -> saw). En negativo y pregunta usamos "did" + verbo en forma base: "Did you go?" y "I did not buy it".',
          en: 'The Past Simple describes finished actions at a specific past time (yesterday, last week, in 2022). In affirmative sentences, regular verbs add "-ed" (worked), while irregular verbs change form (go -> went, buy -> bought). In negatives and questions, use "did" + base verb: "Did you go?" and "I did not buy it".',
        },
        examples: [
          {
            phrase: 'Yesterday I bought a new notebook and wrote my notes.',
            translation: {
              es: 'Ayer compré un cuaderno nuevo y escribí mis apuntes.',
              en: 'Two irregular verbs in past simple.',
            },
          },
          {
            phrase: 'She did not attend the conference last Friday.',
            translation: {
              es: 'Ella no asistió a la conferencia el viernes pasado.',
              en: 'Negative past simple keeping base verb "attend".',
            },
          },
          {
            phrase: 'Did you finish the final report on time?',
            translation: {
              es: '¿Terminaste el informe final a tiempo?',
              en: 'Past simple yes/no question with "Did".',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-int-1-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Elige la opción correcta: "They ___ go to the meeting yesterday."',
              en: 'Choose the right option: "They ___ go to the meeting yesterday."',
            },
            audioPhrase: 'They did not go to the meeting yesterday.',
            audioLang: 'en-US',
            options: {
              es: ['did not went', 'did not go', 'were not go'],
              en: ['did not went', 'did not go', 'were not go'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Cuando ya usamos el auxiliar "did not", el verbo principal siempre va en su forma base ("go", nunca "went").',
              en: 'Once "did not" is used, the main verb stays in its base form ("go", never "went").',
            },
          },
          {
            id: 'en-int-1-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la narración en pasado y selecciona la opción exacta.',
              en: 'Listen to the past narration and select the exact sentence.',
            },
            audioPhrase: 'We spoke with the professor after class.',
            audioLang: 'en-US',
            options: {
              es: [
                'We speak with the professor before class.',
                'We spoke with the professor after class.',
                'We walked to the library after class.',
              ],
              en: [
                'We speak with the professor before class.',
                'We spoke with the professor after class.',
                'We walked to the library after class.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Spoke" es el pasado irregular de "speak" y en el audio ocurre "after class".',
              en: '"Spoke" is the irregular past of "speak", happening "after class".',
            },
          },
          {
            id: 'en-int-1-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe el pasado irregular del verbo "go" para completar la frase.',
              en: 'Type the irregular past form of "go" to complete the sentence.',
            },
            sentenceBefore: 'Last summer, my family',
            sentenceAfter: 'to Oaxaca for five days.',
            acceptedAnswers: ['went'],
            hint: {
              es: 'Pasado irregular de "go" (4 letras).',
              en: 'Irregular past of "go" (4 letters).',
            },
            explanation: {
              es: 'El pasado simple de "go" es "went".',
              en: 'The past simple form of "go" is "went".',
            },
          },
          {
            id: 'en-int-1-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para preguntar "¿Terminaste el proyecto a tiempo?".',
              en: 'Order the tiles to ask "Did you finish the project on time?".',
            },
            meaningHint: {
              es: '¿Terminaste el proyecto a tiempo?',
              en: 'Past simple question with base verb.',
            },
            correctTokens: ['Did', 'you', 'finish', 'the', 'project', 'on', 'time?'],
            distractorTokens: ['finished', 'does'],
            explanation: {
              es: 'Al preguntar con "Did", el verbo principal "finish" va sin "-ed".',
              en: 'In questions starting with "Did", keep "finish" without "-ed".',
            },
          },
          {
            id: 'en-int-1-ex5',
            type: 'matching',
            instruction: {
              es: 'Relaciona cada verbo irregular en pasado con su significado.',
              en: 'Match each irregular past verb phrase with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'I saw',
                translation: { es: 'Yo vi', en: 'Past of see' },
              },
              {
                id: 'p2',
                phrase: 'She bought',
                translation: { es: 'Ella compró', en: 'Past of buy' },
              },
              {
                id: 'p3',
                phrase: 'We wrote',
                translation: { es: 'Nosotros escribimos', en: 'Past of write' },
              },
              {
                id: 'p4',
                phrase: 'They took',
                translation: { es: 'Ellos tomaron', en: 'Past of take' },
              },
            ],
            explanation: {
              es: 'Memorizar estos verbos irregulares de alta frecuencia agiliza tus narraciones en pasado.',
              en: 'Mastering these high-frequency irregular verbs speeds up past storytelling.',
            },
          },
        ],
      },
      {
        id: 'en-int-2',
        order: 2,
        title: {
          es: 'Presente Perfecto vs. Pasado Simple',
          en: 'Present Perfect vs. Past Simple',
        },
        summary: {
          es: 'Conecta experiencias pasadas con el presente usando have/has + participio pasado, for y since.',
          en: 'Connect past experiences to the present using have/has + past participle, for, and since.',
        },
        content: {
          es: 'Usa el Presente Perfecto (have/has + participio pasado) para experiencias sin fecha cerrada o acciones que iniciaron atrás y siguen vigentes ("I have lived here for three years"). Usa "for" con duración de tiempo (for two months) y "since" con un punto de inicio exacto (since 2022). Si dices exactamente cuándo terminó (yesterday, in 2020), debes usar Pasado Simple.',
          en: 'Use the Present Perfect (have/has + past participle) for life experiences without a specific closed time or actions continuing into the present ("I have lived here for three years"). Use "for" with duration (for two months) and "since" with a starting point (since 2022). When you state a finished past time (yesterday, in 2020), use the Past Simple.',
        },
        examples: [
          {
            phrase: 'I have worked on this project for six months.',
            translation: {
              es: 'He trabajado en este proyecto durante seis meses.',
              en: 'Ongoing duration with "for".',
            },
          },
          {
            phrase: 'She has studied English since 2023.',
            translation: {
              es: 'Ella ha estudiado inglés desde 2023.',
              en: 'Starting point with "since".',
            },
          },
          {
            phrase: 'Have you ever visited another country?',
            translation: {
              es: '¿Alguna vez has visitado otro país?',
              en: 'Asking about life experience with "ever".',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-int-2-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Completa la experiencia: "Have you ever ___ in another country?"',
              en: 'Complete the experience question: "Have you ever ___ in another country?"',
            },
            audioPhrase: 'Have you ever lived in another country?',
            audioLang: 'en-US',
            options: {
              es: ['live', 'lived', 'living'],
              en: ['live', 'lived', 'living'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El Presente Perfecto siempre exige have/has + participio pasado ("lived").',
              en: 'The Present Perfect always requires have/has + past participle ("lived").',
            },
          },
          {
            id: 'en-int-2-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la frase y distingue si usa "for" o "since".',
              en: 'Listen to the sentence and distinguish whether it uses "for" or "since".',
            },
            audioPhrase: 'We have known each other since high school.',
            audioLang: 'en-US',
            options: {
              es: [
                'We have known each other for five years.',
                'We have known each other since high school.',
                'We knew each other in high school.',
              ],
              en: [
                'We have known each other for five years.',
                'We have known each other since high school.',
                'We knew each other in high school.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Se escucha "since high school" porque indica el punto exacto en que comenzó la amistad.',
              en: 'It says "since high school" because it marks the starting point.',
            },
          },
          {
            id: 'en-int-2-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe el auxiliar correcto del presente perfecto para tercera persona.',
              en: 'Type the correct Present Perfect auxiliary for third person singular.',
            },
            sentenceBefore: 'Elena',
            sentenceAfter: 'already finished all four lessons.',
            acceptedAnswers: ['has'],
            hint: {
              es: 'Auxiliar para he/she/it en presente perfecto (3 letras).',
              en: 'Present Perfect auxiliary for he/she/it (3 letters).',
            },
            explanation: {
              es: 'Con "Elena" (she) el auxiliar es "has" ("Elena has already finished...").',
              en: 'With "Elena" (she), the auxiliary is "has".',
            },
          },
          {
            id: 'en-int-2-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para decir "Nunca hemos visitado Londres antes".',
              en: 'Order the tiles to build "We have never visited London before."',
            },
            meaningHint: {
              es: 'Nosotros nunca hemos visitado Londres antes.',
              en: 'Negative life experience with "never".',
            },
            correctTokens: ['We', 'have', 'never', 'visited', 'London', 'before.'],
            distractorTokens: ['has', 'visiting'],
            explanation: {
              es: '"Never" va entre el auxiliar "have" y el participio "visited".',
              en: '"Never" goes between the auxiliary "have" and the past participle "visited".',
            },
          },
          {
            id: 'en-int-2-ex5',
            type: 'matching',
            instruction: {
              es: 'Empareja cada marcador temporal con su uso correcto.',
              en: 'Match each time marker with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'For three years',
                translation: { es: 'Durante tres años (duración)', en: 'Duration of time' },
              },
              {
                id: 'p2',
                phrase: 'Since January',
                translation: { es: 'Desde enero (punto de inicio)', en: 'Starting point' },
              },
              {
                id: 'p3',
                phrase: 'Already finished',
                translation: { es: 'Ya terminado', en: 'Completed earlier' },
              },
              {
                id: 'p4',
                phrase: 'Not yet',
                translation: { es: 'Todavía no', en: 'Expected soon' },
              },
            ],
            explanation: {
              es: 'Diferenciar "for" (duración) y "since" (origen) es esencial en el nivel B1.',
              en: 'Distinguishing "for" (duration) and "since" (starting point) is core to B1 fluency.',
            },
          },
        ],
      },
      {
        id: 'en-int-3',
        order: 3,
        title: {
          es: 'Verbos Modales: Consejo, Obligación y Posibilidad',
          en: 'Modal Verbs: Advice, Obligation & Possibility',
        },
        summary: {
          es: 'Expresa recomendaciones, deberes y probabilidades reales con should, must, have to y might.',
          en: 'Express recommendations, obligations, and possibilities with should, must, have to, and might.',
        },
        content: {
          es: 'Los verbos modales van seguidos directamente del verbo base sin "to" (excepto "have to"). Usa "should" para dar consejos ("You should rest"), "must" o "have to" para obligaciones fuertes ("Students must submit the report"), "don\'t have to" cuando algo NO es necesario, y "might / may" para expresar posibilidad ("It might rain").',
          en: 'Modal verbs are followed directly by the base verb without "to" (except "have to"). Use "should" for advice ("You should rest"), "must" or "have to" for strong obligation ("Students must submit the report"), "don\'t have to" when something is unnecessary, and "might / may" for possibility ("It might rain").',
        },
        examples: [
          {
            phrase: 'You look tired; you should get some rest.',
            translation: {
              es: 'Te ves cansado; deberías descansar un poco.',
              en: 'Giving friendly advice with "should".',
            },
          },
          {
            phrase: 'Students must submit the report before Friday.',
            translation: {
              es: 'Los estudiantes deben entregar el reporte antes del viernes.',
              en: 'Formal obligation with "must".',
            },
          },
          {
            phrase: 'You do not have to pay anything for this course.',
            translation: {
              es: 'No tienes que pagar nada por este curso.',
              en: 'Lack of necessity with "do not have to".',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-int-3-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Tu amigo tiene examen mañana. ¿Qué modal expresa un consejo amable?',
              en: 'Your friend has an exam tomorrow. Which modal gives friendly advice?',
            },
            audioPhrase: 'You should review your notes tonight.',
            audioLang: 'en-US',
            options: {
              es: [
                'You should review your notes tonight.',
                'You must to review your notes tonight.',
                'You might not review anything.',
              ],
              en: [
                'You should review your notes tonight.',
                'You must to review your notes tonight.',
                'You might not review anything.',
              ],
            },
            correctAnswerIndex: 0,
            explanation: {
              es: '"Should" expresa consejo y nunca lleva "to" después ("should review", no "must to review").',
              en: '"Should" gives advice and never takes "to" before the base verb.',
            },
          },
          {
            id: 'en-int-3-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la regla académica y elige la frase correcta.',
              en: 'Listen to the academic rule and select the accurate sentence.',
            },
            audioPhrase: 'All participants must bring their ID card.',
            audioLang: 'en-US',
            options: {
              es: [
                'All participants should bring a notebook.',
                'All participants must bring their ID card.',
                'Participants might lose their ID card.',
              ],
              en: [
                'All participants should bring a notebook.',
                'All participants must bring their ID card.',
                'Participants might lose their ID card.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El audio establece la obligación "All participants must bring their ID card."',
              en: 'The audio states the requirement "All participants must bring their ID card."',
            },
          },
          {
            id: 'en-int-3-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Completa la frase con un modal que indique posibilidad incierta.',
              en: 'Complete the sentence with a modal expressing uncertainty or possibility.',
            },
            sentenceBefore: 'The sky is dark; it',
            sentenceAfter: 'rain later tonight.',
            acceptedAnswers: ['might', 'may', 'could'],
            hint: {
              es: 'Por ejemplo "might" o "may".',
              en: 'For example "might" or "may".',
            },
            explanation: {
              es: 'Tanto "might", "may" como "could" expresan que algo es posible en el futuro cercano.',
              en: '"Might", "may", and "could" express future possibility.',
            },
          },
          {
            id: 'en-int-3-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para expresar "No tienes que preocuparte".',
              en: 'Order the tiles to express "You do not have to worry."',
            },
            meaningHint: {
              es: 'No tienes que preocuparte.',
              en: 'Lack of obligation.',
            },
            correctTokens: ['You', 'do', 'not', 'have', 'to', 'worry.'],
            distractorTokens: ['must', 'worrying'],
            explanation: {
              es: '"Do not have to" significa que algo no es obligatorio ni necesario.',
              en: '"Do not have to" means something is not necessary.',
            },
          },
          {
            id: 'en-int-3-ex5',
            type: 'matching',
            instruction: {
              es: 'Une cada modal con la intención comunicativa que expresa.',
              en: 'Match each modal expression with its communicative function.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'You should practice',
                translation: { es: 'Consejo / Recomendación', en: 'Advice' },
              },
              {
                id: 'p2',
                phrase: 'You must stop here',
                translation: { es: 'Obligación estricta', en: 'Strict obligation' },
              },
              {
                id: 'p3',
                phrase: "You don't have to come",
                translation: { es: 'No es obligatorio', en: 'No necessity' },
              },
              {
                id: 'p4',
                phrase: 'She might arrive late',
                translation: { es: 'Posibilidad', en: 'Possibility' },
              },
            ],
            explanation: {
              es: 'Distinguir obligación ("must") de falta de necesidad ("don\'t have to") evita malentendidos.',
              en: 'Distinguishing obligation ("must") from lack of necessity ("don\'t have to") prevents confusion.',
            },
          },
        ],
      },
      {
        id: 'en-int-4',
        order: 4,
        title: {
          es: 'Condicionales Primero y Segundo',
          en: 'First & Second Conditionals',
        },
        summary: {
          es: 'Plantea consecuencias reales del futuro e hipótesis imaginarias usando "if", "will" y "would".',
          en: 'Express real future outcomes and hypothetical situations using "if", "will", and "would".',
        },
        content: {
          es: 'El Primer Condicional habla de situaciones reales y probables: "If + Presente Simple, ... will + verbo base" ("If it rains, we will stay home"). El Segundo Condicional imagina situaciones poco probables o hipotéticas hoy: "If + Pasado Simple, ... would + verbo base" ("If I had more time, I would travel"). Nota clave: nunca pongas "will" ni "would" dentro de la parte con "if".',
          en: 'The First Conditional describes real, likely situations: "If + Present Simple, ... will + base verb" ("If it rains, we will stay home"). The Second Conditional describes imaginary or unlikely present situations: "If + Past Simple, ... would + base verb" ("If I had more time, I would travel"). Key rule: never put "will" or "would" inside the "if" clause.',
        },
        examples: [
          {
            phrase: 'If you study every day, you will pass the exam.',
            translation: {
              es: 'Si estudias todos los días, aprobarás el examen.',
              en: 'First conditional (real possibility).',
            },
          },
          {
            phrase: 'If I had more free time, I would learn a third language.',
            translation: {
              es: 'Si tuviera más tiempo libre, aprendería un tercer idioma.',
              en: 'Second conditional (hypothetical situation).',
            },
          },
          {
            phrase: 'What would you do if you won a scholarship?',
            translation: {
              es: '¿Qué harías si ganaras una beca?',
              en: 'Question using Second Conditional.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'en-int-4-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Completa el Primer Condicional: "If it ___ tomorrow, we will stay inside."',
              en: 'Complete the First Conditional: "If it ___ tomorrow, we will stay inside."',
            },
            audioPhrase: 'If it rains tomorrow, we will stay inside.',
            audioLang: 'en-US',
            options: {
              es: ['will rain', 'rains', 'rained'],
              en: ['will rain', 'rains', 'rained'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Después de "if" en el Primer Condicional siempre va Presente Simple ("rains"), nunca "will".',
              en: 'In the "if" clause of the First Conditional, always use Present Simple ("rains"), never "will".',
            },
          },
          {
            id: 'en-int-4-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la oración hipotética e identifica cuál es correcta.',
              en: 'Listen to the hypothetical sentence and identify the exact match.',
            },
            audioPhrase: 'If I lived in Paris, I would practice French daily.',
            audioLang: 'en-US',
            options: {
              es: [
                'If I live in Paris, I will practice French daily.',
                'If I lived in Paris, I would practice French daily.',
                'When I lived in Paris, I practiced French daily.',
              ],
              en: [
                'If I live in Paris, I will practice French daily.',
                'If I lived in Paris, I would practice French daily.',
                'When I lived in Paris, I practiced French daily.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Es un Segundo Condicional claro: "If I lived..." combinado con "...I would practice...".',
              en: 'This is a Second Conditional: "If I lived..." paired with "...I would practice...".',
            },
          },
          {
            id: 'en-int-4-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe el auxiliar de futuro necesario en el Primer Condicional.',
              en: 'Type the future auxiliary required in the First Conditional.',
            },
            sentenceBefore: 'If she finishes early, she',
            sentenceAfter: 'help us review the slides.',
            acceptedAnswers: ['will', "'ll"],
            hint: {
              es: 'Auxiliar de futuro (4 letras).',
              en: 'Future modal auxiliary (4 letters).',
            },
            explanation: {
              es: 'La cláusula principal del Primer Condicional se forma con "will" + verbo base ("will help").',
              en: 'The result clause of the First Conditional uses "will" + base verb ("will help").',
            },
          },
          {
            id: 'en-int-4-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para preguntar "¿Qué harías si ganaras?".',
              en: 'Order the tiles to ask "What would you do if you won?".',
            },
            meaningHint: {
              es: '¿Qué harías si ganaras?',
              en: 'Hypothetical question in Second Conditional.',
            },
            correctTokens: ['What', 'would', 'you', 'do', 'if', 'you', 'won?'],
            distractorTokens: ['will', 'win'],
            explanation: {
              es: 'En Segundo Condicional preguntamos con "would" y usamos pasado simple ("won") tras "if".',
              en: 'Use "would" in the question clause and past simple ("won") after "if".',
            },
          },
          {
            id: 'en-int-4-ex5',
            type: 'matching',
            instruction: {
              es: 'Une cada mitad de oración condicional con su continuación lógica.',
              en: 'Match each conditional clause with its logical ending.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'If I study hard,',
                translation: { es: 'I will pass the test.', en: '1st Conditional result' },
              },
              {
                id: 'p2',
                phrase: 'If I had a car,',
                translation: { es: 'I would drive to work.', en: '2nd Conditional result' },
              },
              {
                id: 'p3',
                phrase: 'If you heat ice,',
                translation: { es: 'it melts quickly.', en: 'General fact' },
              },
              {
                id: 'p4',
                phrase: 'If she calls me,',
                translation: { es: 'I will answer right away.', en: 'Real future promise' },
              },
            ],
            explanation: {
              es: 'Combinar tiempos correctamente en ambos lados de la oración demuestra control gramatical B1.',
              en: 'Matching verb tenses across both clauses shows solid B1 grammatical control.',
            },
          },
        ],
      },
    ],
  },
];