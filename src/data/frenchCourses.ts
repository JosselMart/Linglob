import { Course } from '@/types/linglob';

const FR_A1_COVER =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 420'><rect width='800' height='420' fill='%230F172A'/><circle cx='690' cy='90' r='160' fill='%230F766E' fill-opacity='0.38'/><circle cx='120' cy='350' r='115' fill='%2314B8A6' fill-opacity='0.22'/><text x='56' y='185' fill='%235EEAD4' font-family='system-ui,sans-serif' font-size='26' font-weight='700' letter-spacing='3'>CEFR A1 · FRANÇAIS</text><text x='56' y='245' fill='%23FFFFFF' font-family='system-ui,sans-serif' font-size='44' font-weight='800'>Bases Essentielles</text><text x='56' y='292' fill='%23CBD5E1' font-family='system-ui,sans-serif' font-size='22'>Salutations · Être · Articles · Au Café</text></svg>";

const FR_B1_COVER =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 420'><rect width='800' height='420' fill='%231E293B'/><circle cx='680' cy='330' r='175' fill='%239F1239' fill-opacity='0.38'/><circle cx='120' cy='80' r='115' fill='%23E11D48' fill-opacity='0.22'/><text x='56' y='185' fill='%23FDA4AF' font-family='system-ui,sans-serif' font-size='26' font-weight='700' letter-spacing='3'>CEFR B1 · FRANÇAIS</text><text x='56' y='245' fill='%23FFFFFF' font-family='system-ui,sans-serif' font-size='44' font-weight='800'>Français Conversationnel</text><text x='56' y='292' fill='%23CBD5E1' font-family='system-ui,sans-serif' font-size='22'>Verbes -ER · Négation · Passé Composé · Opinions</text></svg>";

export const FRENCH_COURSES: Course[] = [
  {
    id: 'frances-desde-cero',
    title: {
      es: 'Francés desde Cero: Bases Esenciales',
      en: 'French from Scratch: Essential Basics',
    },
    description: {
      es: 'Iníciate en el francés con saludos, verbo être, artículos, pedidos en café y pronunciación guiada.',
      en: 'Get started in French with greetings, the verb être, articles, café orders, and guided pronunciation.',
    },
    language: 'french',
    level: 'beginner',
    imageUrl: FR_A1_COVER,
    estimatedHours: 6,
    lessons: [
      {
        id: 'fr-beg-1',
        order: 1,
        title: {
          es: 'Saludos, Cortesía y Presentaciones',
          en: 'Greetings, Courtesy & Introductions',
        },
        summary: {
          es: 'Saluda según la hora del día, diferencia el trato formal e informal y preséntate en francés.',
          en: 'Greet people by time of day, distinguish formal vs. informal speech, and introduce yourself.',
        },
        content: {
          es: 'En francés, "Bonjour" se usa durante todo el día hasta el atardecer, y "Bonsoir" al caer la tarde o noche. "Salut" es informal (entre amigos o jóvenes). Para presentarte di "Je m\'appelle..." (Me llamo...) seguido de "Enchanté(e)" (Mucho gusto). Para despedirte usa "Au revoir" (Adiós) o "À demain" (Hasta mañana).',
          en: 'In French, "Bonjour" is used throughout the day until evening, while "Bonsoir" is used in the evening. "Salut" is informal (among friends). To introduce yourself, say "Je m\'appelle..." followed by "Enchanté(e)". To say goodbye, use "Au revoir" or "À demain" (See you tomorrow).',
        },
        examples: [
          {
            phrase: "Bonjour, je m'appelle Claire. Enchantée !",
            translation: {
              es: 'Buenos días, me llamo Claire. ¡Mucho gusto!',
              en: 'Polite daytime introduction.',
            },
          },
          {
            phrase: 'Bonsoir monsieur, comment allez-vous ?',
            translation: {
              es: 'Buenas noches señor, ¿cómo está usted?',
              en: 'Formal evening greeting.',
            },
          },
          {
            phrase: 'Merci beaucoup et à demain !',
            translation: {
              es: '¡Muchas gracias y hasta mañana!',
              en: 'Polite thank you and farewell.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-beg-1-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Entras a un restaurante a las 8:30 p. m. ¿Cómo saludas al mesero con educación?',
              en: 'You enter a restaurant at 8:30 PM. How do you greet the server politely?',
            },
            audioPhrase: 'Bonsoir monsieur.',
            audioLang: 'fr-FR',
            options: {
              es: ['Bonjour', 'Bonsoir', 'À demain'],
              en: ['Bonjour', 'Bonsoir', 'À demain'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Bonsoir" es el saludo apropiado al llegar por la tarde-noche.',
              en: '"Bonsoir" is the appropriate greeting when arriving in the evening.',
            },
          },
          {
            id: 'fr-beg-1-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha el audio en francés y elige la oración que escuchaste.',
              en: 'Listen to the French audio and choose the sentence you heard.',
            },
            audioPhrase: "Bonjour, je m'appelle Marc. Enchanté.",
            audioLang: 'fr-FR',
            options: {
              es: [
                'Bonsoir, je suis Marc. Au revoir.',
                "Bonjour, je m'appelle Marc. Enchanté.",
                'Salut Marc, comment ça va ?',
              ],
              en: [
                'Bonsoir, je suis Marc. Au revoir.',
                "Bonjour, je m'appelle Marc. Enchanté.",
                'Salut Marc, comment ça va ?',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El audio dice claramente "Bonjour, je m\'appelle Marc. Enchanté."',
              en: 'The audio clearly says "Bonjour, je m\'appelle Marc. Enchanté."',
            },
          },
          {
            id: 'fr-beg-1-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Completa la frase con la forma correcta del verbo être para "Je".',
              en: 'Complete the sentence with the correct form of être for "Je".',
            },
            sentenceBefore: 'Bonjour, je',
            sentenceAfter: 'ravi de faire votre connaissance.',
            acceptedAnswers: ['suis'],
            hint: {
              es: 'Primera persona de "être" (4 letras).',
              en: 'First person singular of "être" (4 letters).',
            },
            explanation: {
              es: '"Je suis" significa "Yo soy / estoy".',
              en: '"Je suis" means "I am".',
            },
          },
          {
            id: 'fr-beg-1-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para preguntar formalmente "¿Cómo está usted hoy?".',
              en: 'Order the tiles to politely ask "Comment allez-vous aujourd\'hui ?"',
            },
            meaningHint: {
              es: '¿Cómo está usted hoy?',
              en: 'Formal question asking how someone is doing.',
            },
            correctTokens: ['Comment', 'allez-vous', "aujourd'hui", '?'],
            distractorTokens: ['va', 'merci'],
            explanation: {
              es: 'El trato formal utiliza "allez-vous" con "vous".',
              en: 'Formal French uses "allez-vous" with "vous".',
            },
          },
          {
            id: 'fr-beg-1-ex5',
            type: 'matching',
            instruction: {
              es: 'Empareja cada expresión francesa con su significado.',
              en: 'Match each French expression with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Bonjour',
                translation: { es: 'Buenos días / Hola', en: 'Good morning / Hello' },
              },
              {
                id: 'p2',
                phrase: 'Merci beaucoup',
                translation: { es: 'Muchas gracias', en: 'Thank you very much' },
              },
              {
                id: 'p3',
                phrase: 'Au revoir',
                translation: { es: 'Adiós', en: 'Goodbye' },
              },
              {
                id: 'p4',
                phrase: 'À demain',
                translation: { es: 'Hasta mañana', en: 'See you tomorrow' },
              },
            ],
            explanation: {
              es: 'Estas fórmulas básicas son indispensables en cualquier encuentro en francés.',
              en: 'These four expressions are essential in every French interaction.',
            },
          },
        ],
      },
      {
        id: 'fr-beg-2',
        order: 2,
        title: {
          es: 'El Verbo "Être" y Nacionalidades',
          en: 'The Verb "Être" & Nationalities',
        },
        summary: {
          es: 'Conjuga el verbo ser/estar en presente y describe profesiones y nacionalidades.',
          en: 'Conjugate être in the present tense and describe professions and nationalities.',
        },
        content: {
          es: 'El verbo "être" (ser/estar) es el más importante del francés. Su conjugación en presente es: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont. Recuerda que en francés los adjetivos de nacionalidad cambian si el sujeto es femenino ("mexicain" -> "mexicaine", "français" -> "française") y nunca llevan mayúscula inicial.',
          en: 'The verb "être" (to be) is foundational in French: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont. Nationality adjectives agree with gender ("mexicain" -> "mexicaine", "français" -> "française") and are not capitalized in French.',
        },
        examples: [
          {
            phrase: 'Nous sommes étudiants à l’université.',
            translation: {
              es: 'Nosotros somos estudiantes en la universidad.',
              en: 'Plural conjugation with "nous sommes".',
            },
          },
          {
            phrase: 'Elle est française et il est mexicain.',
            translation: {
              es: 'Ella es francesa y él es mexicano.',
              en: 'Gender agreement on nationalities.',
            },
          },
          {
            phrase: 'Vous êtes prêts pour le cours ?',
            translation: {
              es: '¿Están listos para la clase?',
              en: 'Plural / formal "vous êtes".',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-beg-2-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Elige la conjugación correcta: "Nous ___ très contents d\'être ici."',
              en: 'Choose the correct conjugation: "Nous ___ très contents d\'être ici."',
            },
            audioPhrase: "Nous sommes très contents d'être ici.",
            audioLang: 'fr-FR',
            options: {
              es: ['est', 'sommes', 'sont'],
              en: ['est', 'sommes', 'sont'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Con "nous" siempre corresponde "sommes" (nous sommes).',
              en: 'With "nous", the verb "être" takes "sommes".',
            },
          },
          {
            id: 'fr-beg-2-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la frase e identifica las nacionalidades correctas.',
              en: 'Listen to the sentence and identify the exact nationalities.',
            },
            audioPhrase: 'Elle est mexicaine et il est canadien.',
            audioLang: 'fr-FR',
            options: {
              es: [
                'Elle est française et il est mexicain.',
                'Elle est mexicaine et il est canadien.',
                'Nous sommes canadiens et mexicains.',
              ],
              en: [
                'Elle est française et il est mexicain.',
                'Elle est mexicaine et il est canadien.',
                'Nous sommes canadiens et mexicains.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Se escucha la terminación femenina "-aine" en "mexicaine" y masculina en "canadien".',
              en: 'You hear feminine "mexicaine" and masculine "canadien".',
            },
          },
          {
            id: 'fr-beg-2-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe la forma correcta de "être" para "Tu".',
              en: 'Type the correct form of "être" for "Tu".',
            },
            sentenceBefore: 'Tu',
            sentenceAfter: 'un excellent élève.',
            acceptedAnswers: ['es'],
            hint: {
              es: 'Segunda persona singular de être (2 letras).',
              en: 'Second person singular of être (2 letters).',
            },
            explanation: {
              es: 'Para "tu" la forma exacta es "es" (tu es).',
              en: 'For "tu", the exact conjugation is "es".',
            },
          },
          {
            id: 'fr-beg-2-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para decir "Ellos están en la clase".',
              en: 'Order the tiles to say "Ils sont dans la classe."',
            },
            meaningHint: {
              es: 'Ellos están en la clase.',
              en: 'Third person plural of être.',
            },
            correctTokens: ['Ils', 'sont', 'dans', 'la', 'classe.'],
            distractorTokens: ['est', 'sommes'],
            explanation: {
              es: 'Con "Ils" (ellos) usamos "sont": "Ils sont dans la classe."',
              en: 'With "Ils" (they), use "sont": "Ils sont dans la classe."',
            },
          },
          {
            id: 'fr-beg-2-ex5',
            type: 'matching',
            instruction: {
              es: 'Relaciona cada pronombre con su forma correcta del verbo être.',
              en: 'Match each pronoun with its correct form of être.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Je suis',
                translation: { es: 'Yo soy / estoy', en: 'I am' },
              },
              {
                id: 'p2',
                phrase: 'Elle est',
                translation: { es: 'Ella es / está', en: 'She is' },
              },
              {
                id: 'p3',
                phrase: 'Nous sommes',
                translation: { es: 'Nosotros somos / estamos', en: 'We are' },
              },
              {
                id: 'p4',
                phrase: 'Vous êtes',
                translation: { es: 'Usted es / Ustedes son', en: 'You are (formal/plural)' },
              },
            ],
            explanation: {
              es: 'Dominar estas cuatro conjugaciones es la base para describir personas y lugares.',
              en: 'Knowing these conjugations unlocks basic descriptions in French.',
            },
          },
        ],
      },
      {
        id: 'fr-beg-3',
        order: 3,
        title: {
          es: 'Artículos, Género y Objetos Cotidianos',
          en: 'Articles, Gender & Everyday Objects',
        },
        summary: {
          es: 'Distingue artículos definidos e indefinidos (le, la, un, une, les) según género y número.',
          en: 'Distinguish definite and indefinite articles (le, la, un, une, les) by gender and number.',
        },
        content: {
          es: 'En francés todos los sustantivos son masculinos o femeninos. Los artículos definidos son "le" (masculino: le livre), "la" (femenino: la table), "l\'" (antes de vocal o h muda: l\'école) y "les" (plural: les étudiants). Los indefinidos son "un" (masculino), "une" (femenino) y "des" (plural).',
          en: 'Every French noun is either masculine or feminine. Definite articles are "le" (masculine), "la" (feminine), "l\'" (before a vowel or silent h), and "les" (plural). Indefinite articles are "un" (masculine), "une" (feminine), and "des" (plural).',
        },
        examples: [
          {
            phrase: 'Le livre est sur la table.',
            translation: {
              es: 'El libro está sobre la mesa.',
              en: 'Masculine "le" and feminine "la".',
            },
          },
          {
            phrase: "J'ai deux cahiers et une règle.",
            translation: {
              es: 'Tengo dos cuadernos y una regla.',
              en: 'Counting everyday school items.',
            },
          },
          {
            phrase: "L'université est près du centre.",
            translation: {
              es: 'La universidad está cerca del centro.',
              en: 'Elision with "l\'" before a vowel.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-beg-3-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Elige el artículo correcto para "école" (empieza con vocal): "___ école ouvre à huit heures."',
              en: 'Choose the right article for "école" (starts with a vowel): "___ école ouvre à huit heures."',
            },
            audioPhrase: "L'école ouvre à huit heures.",
            audioLang: 'fr-FR',
            options: {
              es: ['Le', 'La', "L'"],
              en: ['Le', 'La', "L'"],
            },
            correctAnswerIndex: 2,
            explanation: {
              es: 'Delante de una vocal se contrae "le" o "la" en "l\'" (L\'école).',
              en: 'Before a vowel, "le" or "la" contracts to "l\'" (L\'école).',
            },
          },
          {
            id: 'fr-beg-3-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha qué objetos escolares tiene la persona en su mochila.',
              en: 'Listen to which school items the speaker has.',
            },
            audioPhrase: "J'ai deux cahiers et trois stylos bleus.",
            audioLang: 'fr-FR',
            options: {
              es: [
                "J'ai un cahier et deux stylos noirs.",
                "J'ai deux cahiers et trois stylos bleus.",
                "J'ai trois livres et deux crayons.",
              ],
              en: [
                "J'ai un cahier et deux stylos noirs.",
                "J'ai deux cahiers et trois stylos bleus.",
                "J'ai trois livres et deux crayons.",
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Menciona "deux cahiers" (dos cuadernos) y "trois stylos bleus" (tres plumas azules).',
              en: 'The speaker mentions "deux cahiers" and "trois stylos bleus".',
            },
          },
          {
            id: 'fr-beg-3-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe el artículo indefinido masculino para "un café".',
              en: 'Type the masculine indefinite article for "café".',
            },
            sentenceBefore: 'Je voudrais',
            sentenceAfter: 'café noir, s’il vous plaît.',
            acceptedAnswers: ['un'],
            hint: {
              es: 'Artículo masculino singular (2 letras).',
              en: 'Masculine singular article (2 letters).',
            },
            explanation: {
              es: '"Café" es masculino en francés, por eso se dice "un café".',
              en: '"Café" is masculine in French, so we say "un café".',
            },
          },
          {
            id: 'fr-beg-3-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para decir "El libro está sobre la mesa".',
              en: 'Order the tiles to say "Le livre est sur la table."',
            },
            meaningHint: {
              es: 'El libro está sobre la mesa.',
              en: 'Masculine and feminine definite articles.',
            },
            correctTokens: ['Le', 'livre', 'est', 'sur', 'la', 'table.'],
            distractorTokens: ['les', 'sont'],
            explanation: {
              es: '"Livre" es masculino ("Le livre") y "table" es femenino ("la table").',
              en: '"Livre" takes "Le" and "table" takes "la".',
            },
          },
          {
            id: 'fr-beg-3-ex5',
            type: 'matching',
            instruction: {
              es: 'Une cada sustantivo con artículo con su significado en español/inglés.',
              en: 'Match each noun phrase with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Un ordinateur',
                translation: { es: 'Una computadora', en: 'A computer' },
              },
              {
                id: 'p2',
                phrase: 'Une chaise',
                translation: { es: 'Una silla', en: 'A chair' },
              },
              {
                id: 'p3',
                phrase: 'Les étudiants',
                translation: { es: 'Los estudiantes', en: 'The students' },
              },
              {
                id: 'p4',
                phrase: "L'horloge",
                translation: { es: 'El reloj de pared', en: 'The clock' },
              },
            ],
            explanation: {
              es: 'Memorizar cada palabra junto con su artículo te ayuda a recordar el género.',
              en: 'Learning nouns together with their article locks in their gender.',
            },
          },
        ],
      },
      {
        id: 'fr-beg-4',
        order: 4,
        title: {
          es: 'En el Café y Pedidos Básicos',
          en: 'At the Café & Basic Orders',
        },
        summary: {
          es: 'Ordena bebidas y alimentos con cortesía, pregunta precios y pide la cuenta.',
          en: 'Order food and drinks politely, ask prices, and request the bill.',
        },
        content: {
          es: 'En Francia la cortesía es fundamental al entrar a cualquier tienda o café: empieza siempre con "Bonjour", pide usando "Je voudrais..." (Quisiera...) y termina con "s\'il vous plaît" (por favor). Para saber el precio pregunta "C\'est combien ?" o "Combien coûte...?", y al terminar solicita "L\'addition, s\'il vous plaît" (La cuenta, por favor).',
          en: 'In France, politeness is key: always begin with "Bonjour", order using "Je voudrais..." (I would like...), and end with "s\'il vous plaît". Ask prices with "C\'est combien ?" or "Combien coûte...?", and ask for the check with "L\'addition, s\'il vous plaît".',
        },
        examples: [
          {
            phrase: "Bonjour, je voudrais un croissant et un jus d'orange, s'il vous plaît.",
            translation: {
              es: 'Buenos días, quisiera un croissant y un jugo de naranja, por favor.',
              en: 'Polite café order.',
            },
          },
          {
            phrase: 'Combien coûte ce sandwich, s’il vous plaît ?',
            translation: {
              es: '¿Cuánto cuesta este sándwich, por favor?',
              en: 'Asking the price of an item.',
            },
          },
          {
            phrase: "L'addition, s'il vous plaît. Merci !",
            translation: {
              es: 'La cuenta, por favor. ¡Gracias!',
              en: 'Asking for the bill.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-beg-4-ex1',
            type: 'multiple_choice',
            question: {
              es: '¿Qué frase cortés se usa para pedir algo en un café francés?',
              en: 'Which polite phrase is used to order something at a French café?',
            },
            audioPhrase: "Je voudrais un thé vert, s'il vous plaît.",
            audioLang: 'fr-FR',
            options: {
              es: [
                'Je veux maintenant...',
                'Je voudrais..., s’il vous plaît.',
                'Donnez-moi vite...',
              ],
              en: [
                'Je veux maintenant...',
                'Je voudrais..., s’il vous plaît.',
                'Donnez-moi vite...',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: '"Je voudrais..., s\'il vous plaît" es mucho más educado que "Je veux" (Yo quiero).',
              en: '"Je voudrais..., s\'il vous plaît" is much more polite than "Je veux".',
            },
          },
          {
            id: 'fr-beg-4-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha el pedido del cliente y elige exactamente qué ordenó.',
              en: 'Listen to the customer’s order and select what they ordered.',
            },
            audioPhrase: "Je voudrais une eau minérale et un café au lait.",
            audioLang: 'fr-FR',
            options: {
              es: [
                "Un thé chaud et un jus d'orange.",
                'Une eau minérale et un café au lait.',
                'Deux croissants et une baguette.',
              ],
              en: [
                "Un thé chaud et un jus d'orange.",
                'Une eau minérale et un café au lait.',
                'Deux croissants et une baguette.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Pidió "une eau minérale" (agua mineral) y "un café au lait" (café con leche).',
              en: 'They ordered "une eau minérale" and "un café au lait".',
            },
          },
          {
            id: 'fr-beg-4-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Completa la pregunta para saber cuánto cuesta el producto.',
              en: 'Complete the question asking how much the item costs.',
            },
            sentenceBefore: 'Excusez-moi,',
            sentenceAfter: 'coûte ce croissant ?',
            acceptedAnswers: ['combien'],
            hint: {
              es: 'Significa "¿cuánto?" en francés (7 letras).',
              en: 'French word for "how much" (7 letters).',
            },
            explanation: {
              es: '"Combien coûte...?" significa "¿Cuánto cuesta...?".',
              en: '"Combien coûte...?" means "How much does... cost?".',
            },
          },
          {
            id: 'fr-beg-4-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las palabras para pedir "Quisiera un té caliente".',
              en: 'Order the tiles to say "Je voudrais un thé chaud."',
            },
            meaningHint: {
              es: 'Quisiera un té caliente.',
              en: 'Polite drink order.',
            },
            correctTokens: ['Je', 'voudrais', 'un', 'thé', 'chaud.'],
            distractorTokens: ['voulons', 'une'],
            explanation: {
              es: 'El adjetivo "chaud" (caliente) normalmente va después del sustantivo ("thé chaud").',
              en: 'Adjectives like "chaud" usually follow the noun in French ("thé chaud").',
            },
          },
          {
            id: 'fr-beg-4-ex5',
            type: 'matching',
            instruction: {
              es: 'Empareja cada frase útil en un restaurante con su significado.',
              en: 'Match each useful café phrase with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Je voudrais...',
                translation: { es: 'Quisiera...', en: 'I would like...' },
              },
              {
                id: 'p2',
                phrase: "S'il vous plaît",
                translation: { es: 'Por favor', en: 'Please' },
              },
              {
                id: 'p3',
                phrase: "L'addition",
                translation: { es: 'La cuenta', en: 'The bill / check' },
              },
              {
                id: 'p4',
                phrase: "C'est délicieux",
                translation: { es: 'Está delicioso', en: 'It is delicious' },
              },
            ],
            explanation: {
              es: 'Con estas cuatro frases puedes desenvolverte con cortesía en cualquier café francófono.',
              en: 'These four phrases let you order smoothly in any French café.',
            },
          },
        ],
      },
    ],
  },
  {
    id: 'frances-conversacional',
    title: {
      es: 'Francés Conversacional y Cultura',
      en: 'Conversational French & Culture',
    },
    description: {
      es: 'Domina verbos regulares en -ER, la negación ne...pas, el Passé Composé y cómo expresar opiniones.',
      en: 'Master regular -ER verbs, ne...pas negation, Passé Composé, and expressing opinions in French.',
    },
    language: 'french',
    level: 'intermediate',
    imageUrl: FR_B1_COVER,
    estimatedHours: 8,
    lessons: [
      {
        id: 'fr-int-1',
        order: 1,
        title: {
          es: 'Verbos Regulares en -ER en Presente',
          en: 'Regular -ER Verbs in the Present Tense',
        },
        summary: {
          es: 'Conjuga más del 80% de los verbos franceses aplicando terminaciones regulares.',
          en: 'Conjugate over 80% of French verbs using standard regular endings.',
        },
        content: {
          es: 'La mayoría de los verbos franceses terminan en "-er" (parler, aimer, travailler, étudier). Para conjugarlos en presente, quitas "-er" y añades: -e (je parle), -es (tu parles), -e (il/elle parle), -ons (nous parlons), -ez (vous parlez), -ent (ils/elles parlent). Nota de pronunciación: las terminaciones -e, -es y -ent suenan igual (no se pronuncia la consonante final).',
          en: 'Most French verbs end in "-er" (parler, aimer, travailler, étudier). Remove "-er" and add: -e (je parle), -es (tu parles), -e (il/elle parle), -ons (nous parlons), -ez (vous parlez), -ent (ils/elles parlent). Pronunciation tip: -e, -es, and -ent sound identical.',
        },
        examples: [
          {
            phrase: 'Nous parlons français tous les jours.',
            translation: {
              es: 'Nosotros hablamos francés todos los días.',
              en: 'First person plural ending in -ons.',
            },
          },
          {
            phrase: 'Vous travaillez dans une grande entreprise.',
            translation: {
              es: 'Ustedes trabajan en una gran empresa.',
              en: 'Formal/plural ending in -ez.',
            },
          },
          {
            phrase: 'Ils regardent un film à la maison.',
            translation: {
              es: 'Ellos ven una película en casa.',
              en: 'Third person plural ending in -ent.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-int-1-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Elige la conjugación correcta: "Nous ___ la leçon ensemble."',
              en: 'Select the right conjugation: "Nous ___ la leçon ensemble."',
            },
            audioPhrase: 'Nous étudions la leçon ensemble.',
            audioLang: 'fr-FR',
            options: {
              es: ['étudie', 'étudions', 'étudient'],
              en: ['étudie', 'étudions', 'étudient'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Para "nous" en verbos -ER la terminación siempre es "-ons" (nous étudions).',
              en: 'For "nous", regular -ER verbs always end in "-ons" (nous étudions).',
            },
          },
          {
            id: 'fr-int-1-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la frase e identifica el sujeto y verbo correctos.',
              en: 'Listen to the sentence and identify the exact subject and verb.',
            },
            audioPhrase: 'Vous écoutez de la musique française.',
            audioLang: 'fr-FR',
            options: {
              es: [
                'Nous écoutons de la musique française.',
                'Vous écoutez de la musique française.',
                'Tu écoutes de la musique classique.',
              ],
              en: [
                'Nous écoutons de la musique française.',
                'Vous écoutez de la musique française.',
                'Tu écoutes de la musique classique.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El sonido final "-ez" corresponde a "Vous écoutez...".',
              en: 'The ending "-ez" matches "Vous écoutez...".',
            },
          },
          {
            id: 'fr-int-1-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Conjuga el verbo "aimer" para "Tu" en presente.',
              en: 'Conjugate "aimer" for "Tu" in the present tense.',
            },
            sentenceBefore: 'Tu',
            sentenceAfter: 'pratiquer les langues étrangères ?',
            acceptedAnswers: ['aimes'],
            hint: {
              es: 'Terminación "-es" para "tu" (5 letras).',
              en: 'Ending "-es" for "tu" (5 letters).',
            },
            explanation: {
              es: 'Con "tu" agregamos "-es" a la raíz "aim-": "Tu aimes".',
              en: 'With "tu", add "-es" to the stem "aim-": "Tu aimes".',
            },
          },
          {
            id: 'fr-int-1-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para decir "Ellas estudian juntas en la biblioteca".',
              en: 'Order the tiles to say "Elles étudient ensemble à la bibliothèque."',
            },
            meaningHint: {
              es: 'Ellas estudian juntas en la biblioteca.',
              en: 'Third person plural -ER verb.',
            },
            correctTokens: [
              'Elles',
              'étudient',
              'ensemble',
              'à',
              'la',
              'bibliothèque.',
            ],
            distractorTokens: ['étudie', 'dans'],
            explanation: {
              es: '"Elles" lleva terminación "-ent" (étudient) y la preposición para ubicación es "à".',
              en: '"Elles" takes "-ent" (étudient) and location uses "à".',
            },
          },
          {
            id: 'fr-int-1-ex5',
            type: 'matching',
            instruction: {
              es: 'Une cada verbo conjugado con su significado correcto.',
              en: 'Match each conjugated verb with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'Je parle',
                translation: { es: 'Yo hablo', en: 'I speak' },
              },
              {
                id: 'p2',
                phrase: 'Tu écoutes',
                translation: { es: 'Tú escuchas', en: 'You listen' },
              },
              {
                id: 'p3',
                phrase: 'Nous travaillons',
                translation: { es: 'Nosotros trabajamos', en: 'We work' },
              },
              {
                id: 'p4',
                phrase: 'Ils regardent',
                translation: { es: 'Ellos miran / ven', en: 'They watch' },
              },
            ],
            explanation: {
              es: 'Reconocer las terminaciones -e, -es, -ons, -ent agiliza tu lectura y escritura.',
              en: 'Recognizing -e, -es, -ons, and -ent endings speeds up reading and writing.',
            },
          },
        ],
      },
      {
        id: 'fr-int-2',
        order: 2,
        title: {
          es: 'La Negación "Ne...Pas" y el Verbo "Avoir"',
          en: 'The "Ne...Pas" Negation & Verb "Avoir"',
        },
        summary: {
          es: 'Construye oraciones negativas correctas rodeando el verbo y domina el verbo tener (avoir).',
          en: 'Build proper negative sentences wrapping the verb and master the verb avoir (to have).',
        },
        content: {
          es: 'El verbo "avoir" (tener) se conjuga: j\'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont. Para negar cualquier verbo en francés, lo rodeamos como un sándwich con "ne" antes del verbo y "pas" después ("Je ne parle pas"). Si el verbo empieza con vocal, "ne" se convierte en "n\'" ("Je n\'ai pas le temps").',
          en: 'The verb "avoir" (to have) conjugates as: j\'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont. To negate any verb, wrap it with "ne" before and "pas" after ("Je ne parle pas"). Before a vowel, "ne" contracts to "n\'" ("Je n\'ai pas le temps").',
        },
        examples: [
          {
            phrase: "J'ai un cours de français à dix heures.",
            translation: {
              es: 'Tengo una clase de francés a las diez.',
              en: 'Affirmative "avoir" with first person.',
            },
          },
          {
            phrase: "Je n'ai pas le temps ce matin.",
            translation: {
              es: 'No tengo tiempo esta mañana.',
              en: 'Elided negation "n\'ai pas".',
            },
          },
          {
            phrase: 'Nous ne travaillons pas le dimanche.',
            translation: {
              es: 'Nosotros no trabajamos los domingos.',
              en: 'Standard negation wrapping the verb.',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-int-2-ex1',
            type: 'multiple_choice',
            question: {
              es: '¿Cuál oración niega correctamente "Elle a un passeport"?',
              en: 'Which sentence correctly negates "Elle a un passeport"?',
            },
            audioPhrase: "Elle n'a pas de passeport.",
            audioLang: 'fr-FR',
            options: {
              es: [
                'Elle pas a de passeport.',
                "Elle n'a pas de passeport.",
                'Elle ne a pas un passeport.',
              ],
              en: [
                'Elle pas a de passeport.',
                "Elle n'a pas de passeport.",
                'Elle ne a pas un passeport.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Antes de la vocal "a", "ne" se contrae en "n\'" ("n\'a pas").',
              en: 'Before the vowel "a", "ne" contracts to "n\'" ("n\'a pas").',
            },
          },
          {
            id: 'fr-int-2-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha el audio y detecta la expresión negativa exacta.',
              en: 'Listen to the audio and select the exact negative expression.',
            },
            audioPhrase: "Nous n'avons pas de questions aujourd'hui.",
            audioLang: 'fr-FR',
            options: {
              es: [
                "Nous avons beaucoup de questions aujourd'hui.",
                "Nous n'avons pas de questions aujourd'hui.",
                "Vous n'avez pas de questions aujourd'hui.",
              ],
              en: [
                "Nous avons beaucoup de questions aujourd'hui.",
                "Nous n'avons pas de questions aujourd'hui.",
                "Vous n'avez pas de questions aujourd'hui.",
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El audio dice "Nous n\'avons pas de questions aujourd\'hui."',
              en: 'The audio says "Nous n\'avons pas de questions aujourd\'hui."',
            },
          },
          {
            id: 'fr-int-2-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe la segunda parte obligatoria de la negación francesa.',
              en: 'Type the second required word of French negation.',
            },
            sentenceBefore: "Il n'a",
            sentenceAfter: 'son cahier dans le sac.',
            acceptedAnswers: ['pas'],
            hint: {
              es: 'Completa "ne ... ___" (3 letras).',
              en: 'Completes "ne ... ___" (3 letters).',
            },
            explanation: {
              es: 'La estructura completa de negación requiere "ne/n\' + verbo + pas".',
              en: 'Full French negation requires both "ne/n\'" and "pas" around the verb.',
            },
          },
          {
            id: 'fr-int-2-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para decir "No tengo dinero aquí".',
              en: 'Order the tiles to say "Je n\'ai pas d\'argent ici."',
            },
            meaningHint: {
              es: 'No tengo dinero aquí.',
              en: 'Negative sentence with avoir.',
            },
            correctTokens: ['Je', "n'ai", 'pas', "d'argent", 'ici.'],
            distractorTokens: ['ne', 'sommes'],
            explanation: {
              es: '"Je n\'ai pas" rodea al verbo "ai" con "n\'" y "pas".',
              en: '"Je n\'ai pas" wraps the verb "ai" with "n\'" and "pas".',
            },
          },
          {
            id: 'fr-int-2-ex5',
            type: 'matching',
            instruction: {
              es: 'Empareja cada forma del verbo avoir con su traducción.',
              en: 'Match each form of avoir with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: "J'ai",
                translation: { es: 'Yo tengo', en: 'I have' },
              },
              {
                id: 'p2',
                phrase: 'Tu as',
                translation: { es: 'Tú tienes', en: 'You have' },
              },
              {
                id: 'p3',
                phrase: "Nous n'avons pas",
                translation: { es: 'No tenemos', en: 'We do not have' },
              },
              {
                id: 'p4',
                phrase: 'Ils ont',
                translation: { es: 'Ellos tienen', en: 'They have' },
              },
            ],
            explanation: {
              es: 'Avoir sirve tanto para posesión como para formar el pasado (Passé Composé).',
              en: 'Avoir expresses possession and also serves as the auxiliary for Passé Composé.',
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
          es: 'Cuenta acciones terminadas en el pasado combinando el auxiliar avoir + participio pasado.',
          en: 'Narrate completed past actions combining the auxiliary avoir + past participle.',
        },
        content: {
          es: 'El Passé Composé es el tiempo más usado para hablar de hechos pasados ya terminados. Se forma con dos piezas: el auxiliar (casi siempre "avoir" en presente: j\'ai, tu as, il a...) + el participio pasado del verbo. En verbos terminados en "-er", el participio cambia a "-é" (parler -> parlé, visiter -> visité); otros comunes son finir -> fini y faire -> fait.',
          en: 'Passé Composé is the most common tense for completed past events. It has two parts: the auxiliary (usually "avoir" in present tense) + the past participle. Regular -ER verbs form the participle with "-é" (parler -> parlé, visiter -> visité); other common forms are finir -> fini and faire -> fait.',
        },
        examples: [
          {
            phrase: "Hier, j'ai regardé un film en français.",
            translation: {
              es: 'Ayer vi una película en francés.',
              en: 'Passé Composé with regular -ER verb.',
            },
          },
          {
            phrase: 'Nous avons visité le musée du Louvre.',
            translation: {
              es: 'Nosotros visitamos el museo del Louvre.',
              en: 'Plural auxiliary "avons" + "visité".',
            },
          },
          {
            phrase: 'Elle a fini son devoir avant six heures.',
            translation: {
              es: 'Ella terminó su tarea antes de las seis.',
              en: 'Auxiliary "a" + participle "fini".',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-int-3-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Completa el pasado: "Hier, j\'___ parlé avec mon professeur."',
              en: 'Complete the past sentence: "Hier, j\'___ parlé avec mon professeur."',
            },
            audioPhrase: "Hier, j'ai parlé avec mon professeur.",
            audioLang: 'fr-FR',
            options: {
              es: ['suis', 'ai', 'as'],
              en: ['suis', 'ai', 'as'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Con "parler" usamos el auxiliar "avoir": para "je" corresponde "ai" (j\'ai parlé).',
              en: '"Parler" uses the auxiliary "avoir", so "je" takes "ai" (j\'ai parlé).',
            },
          },
          {
            id: 'fr-int-3-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha qué hicieron ayer y selecciona la oración exacta.',
              en: 'Listen to what they did yesterday and select the exact sentence.',
            },
            audioPhrase: 'Nous avons visité le musée du Louvre.',
            audioLang: 'fr-FR',
            options: {
              es: [
                'Nous visitons le musée du Louvre.',
                'Nous avons visité le musée du Louvre.',
                'Ils ont visité la tour Eiffel.',
              ],
              en: [
                'Nous visitons le musée du Louvre.',
                'Nous avons visité le musée du Louvre.',
                'Ils ont visité la tour Eiffel.',
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'Se escucha el auxiliar "avons" seguido del participio "visité".',
              en: 'You hear the auxiliary "avons" followed by the past participle "visité".',
            },
          },
          {
            id: 'fr-int-3-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Escribe el participio pasado del verbo "parler".',
              en: 'Type the past participle of the verb "parler".',
            },
            sentenceBefore: 'Tu as',
            sentenceAfter: 'très clairement pendant la présentation.',
            acceptedAnswers: ['parlé', 'parle'],
            hint: {
              es: 'Cambia "-er" por "-é" (5 letras).',
              en: 'Change "-er" to "-é" (5 letters).',
            },
            explanation: {
              es: 'Todo verbo regular terminado en "-er" forma su participio en "-é": parlé.',
              en: 'Regular -ER verbs always form their past participle with "-é": parlé.',
            },
          },
          {
            id: 'fr-int-3-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para decir "Ella terminó su proyecto ayer".',
              en: 'Order the tiles to say "Elle a fini son projet hier."',
            },
            meaningHint: {
              es: 'Ella terminó su proyecto ayer.',
              en: 'Passé Composé sentence.',
            },
            correctTokens: ['Elle', 'a', 'fini', 'son', 'projet', 'hier.'],
            distractorTokens: ['finir', 'est'],
            explanation: {
              es: 'El auxiliar "a" va inmediatamente antes del participio "fini".',
              en: 'Place the auxiliary "a" directly before the participle "fini".',
            },
          },
          {
            id: 'fr-int-3-ex5',
            type: 'matching',
            instruction: {
              es: 'Relaciona cada frase en Passé Composé con su significado.',
              en: 'Match each Passé Composé phrase with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: "J'ai mangé",
                translation: { es: 'Yo comí', en: 'I ate' },
              },
              {
                id: 'p2',
                phrase: 'Nous avons étudié',
                translation: { es: 'Nosotros estudiamos', en: 'We studied' },
              },
              {
                id: 'p3',
                phrase: 'Il a fini',
                translation: { es: 'Él terminó', en: 'He finished' },
              },
              {
                id: 'p4',
                phrase: 'Tu as écrit',
                translation: { es: 'Tú escribiste', en: 'You wrote' },
              },
            ],
            explanation: {
              es: 'Identificar la pareja auxiliar + participio te permite narrar eventos reales en francés.',
              en: 'Combining auxiliary + participle lets you narrate past events in French.',
            },
          },
        ],
      },
      {
        id: 'fr-int-4',
        order: 4,
        title: {
          es: 'Expresar Gustos, Opiniones y Planes',
          en: 'Expressing Likes, Opinions & Plans',
        },
        summary: {
          es: 'Comparte tu punto de vista, preferencias culturales y planes cercanos con le futur proche.',
          en: 'Share your point of view, cultural preferences, and near future plans with futur proche.',
        },
        content: {
          es: 'Para dar tu opinión en conversaciones reales usa "À mon avis..." (En mi opinión...) o "Je pense que..." (Pienso que...). Para expresar gustos graduales utiliza "J\'adore" (Me encanta), "J\'aime bien" (Me gusta) o "Je préfère" (Prefiero). Y para hablar de tus planes próximos usa el Futur Proche: aller en presente + verbo en infinitivo ("Je vais pratiquer demain").',
          en: 'To share opinions in real conversations, use "À mon avis..." (In my opinion...) or "Je pense que..." (I think that...). For preferences, use "J\'adore", "J\'aime bien", or "Je préfère". For near-future plans, use Futur Proche: present tense of aller + infinitive ("Je vais pratiquer demain").',
        },
        examples: [
          {
            phrase: 'À mon avis, la pratique quotidienne est essentielle.',
            translation: {
              es: 'En mi opinión, la práctica diaria es esencial.',
              en: 'Introducing a clear opinion.',
            },
          },
          {
            phrase: 'J’adore la cuisine et le cinéma français.',
            translation: {
              es: 'Me encantan la gastronomía y el cine francés.',
              en: 'Expressing enthusiasm.',
            },
          },
          {
            phrase: 'Demain, nous allons pratiquer le français ensemble.',
            translation: {
              es: 'Mañana vamos a practicar francés juntos.',
              en: 'Near future plan with "aller + infinitive".',
            },
          },
        ],
        exercises: [],
        interactiveExercises: [
          {
            id: 'fr-int-4-ex1',
            type: 'multiple_choice',
            question: {
              es: 'Completa el plan cercano (Futur Proche): "Demain, je ___ voyager à Lyon."',
              en: 'Complete the near future plan: "Demain, je ___ voyager à Lyon."',
            },
            audioPhrase: 'Demain, je vais voyager à Lyon.',
            audioLang: 'fr-FR',
            options: {
              es: ['suis', 'vais', 'aller'],
              en: ['suis', 'vais', 'aller'],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El Futur Proche con "je" se forma con "je vais" + verbo en infinitivo ("voyager").',
              en: 'Futur Proche with "je" uses "je vais" + infinitive ("voyager").',
            },
          },
          {
            id: 'fr-int-4-ex2',
            type: 'listening',
            instruction: {
              es: 'Escucha la opinión sobre el curso y selecciona la frase correcta.',
              en: 'Listen to the opinion about the course and select the exact match.',
            },
            audioPhrase: 'Je pense que ce cours est très utile.',
            audioLang: 'fr-FR',
            options: {
              es: [
                'Je préfère un cours très court.',
                'Je pense que ce cours est très utile.',
                "À mon avis, c'est trop difficile.",
              ],
              en: [
                'Je préfère un cours très court.',
                'Je pense que ce cours est très utile.',
                "À mon avis, c'est trop difficile.",
              ],
            },
            correctAnswerIndex: 1,
            explanation: {
              es: 'El audio dice "Je pense que ce cours est très utile" (Pienso que este curso es muy útil).',
              en: 'The audio says "Je pense que ce cours est très utile."',
            },
          },
          {
            id: 'fr-int-4-ex3',
            type: 'fill_blank',
            instruction: {
              es: 'Completa la expresión "À mon ___" (En mi opinión).',
              en: 'Complete the phrase "À mon ___" (In my opinion).',
            },
            sentenceBefore: 'À mon',
            sentenceAfter: ', écouter des dialogues aide beaucoup.',
            acceptedAnswers: ['avis'],
            hint: {
              es: 'Palabra de 4 letras que significa opinión o parecer.',
              en: '4-letter word meaning opinion.',
            },
            explanation: {
              es: '"À mon avis" equivale a "En mi opinión" y es muy natural al debatir.',
              en: '"À mon avis" means "In my opinion".',
            },
          },
          {
            id: 'fr-int-4-ex4',
            type: 'word_order',
            instruction: {
              es: 'Ordena las fichas para decir "Vamos a practicar francés mañana".',
              en: 'Order the tiles to say "Nous allons pratiquer le français demain."',
            },
            meaningHint: {
              es: 'Nosotros vamos a practicar francés mañana.',
              en: 'Near future plan with "nous allons".',
            },
            correctTokens: [
              'Nous',
              'allons',
              'pratiquer',
              'le',
              'français',
              'demain.',
            ],
            distractorTokens: ['aller', 'pratique'],
            explanation: {
              es: 'Conjugamos "aller" para nosotros ("allons") y dejamos "pratiquer" en infinitivo.',
              en: 'Conjugate "aller" for nous ("allons") and keep "pratiquer" in the infinitive.',
            },
          },
          {
            id: 'fr-int-4-ex5',
            type: 'matching',
            instruction: {
              es: 'Empareja cada expresión conversacional con su significado.',
              en: 'Match each conversational phrase with its meaning.',
            },
            pairs: [
              {
                id: 'p1',
                phrase: 'À mon avis',
                translation: { es: 'En mi opinión', en: 'In my opinion' },
              },
              {
                id: 'p2',
                phrase: "J'adore",
                translation: { es: 'Me encanta', en: 'I love it' },
              },
              {
                id: 'p3',
                phrase: 'Je préfère',
                translation: { es: 'Prefiero', en: 'I prefer' },
              },
              {
                id: 'p4',
                phrase: 'Je vais étudier',
                translation: { es: 'Voy a estudiar', en: 'I am going to study' },
              },
            ],
            explanation: {
              es: 'Estas cuatro estructuras te permiten mantener conversaciones fluidas más allá de frases básicas.',
              en: 'These four structures let you hold natural B1 conversations.',
            },
          },
        ],
      },
    ],
  },
];