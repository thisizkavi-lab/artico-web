// Section 01: First Sentences & Everyday Life (Chapters 001 to 015)

import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* ========================================================================
   * 001: Saying your name
   * ====================================================================== */
  {
    id: '001',
    number: 1,
    sectionId: 1,
    stage: 1,
    title: 'Saying your name',
    subtitle: 'Introduce yourself with I am or My name is.',
    patternPreview: "I am / I'm, My name's, spelling",
    coverLeft: 'assets/grammar/ch-001-a.jpg',
    coverRight: 'assets/grammar/ch-001-b.jpg',
    searchTerms:
      "001 1 saying your name i am / i'm, my name's, spelling 1. introduce yourself with i am or my name is. 2. shorten in speech (i'm, my name's). 3. ask and spell letter by letter (how do you spell...?).",
    colorKey: {
      aLabel: 'I am / My name is',
      bLabel: 'Short forms & spelling',
    },
    points: [
      {
        number: 1,
        title: 'Say hello with I am or My name is',
        explain: 'Start with I am or My name is to tell someone who you are.',
        heroes: [
          {
            parts: [
              { text: 'Hi! ' },
              { text: 'I am', tone: 'a', arrow: 'full form', align: 'right' },
              { text: ' Ken Sato.' },
            ],
          },
          {
            parts: [
              { text: 'Hello. ' },
              { text: 'My name is', tone: 'a', arrow: 'also polite', align: 'right' },
              { text: ' Yuki Tanaka.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-001-a.jpg',
          alt: 'Ken smiling and waving with a cup of green tea in a cozy cafe',
          tone: 'a',
        },
        build: {
          caption: 'Two clear ways to introduce yourself',
          headers: [
            { label: 'Greeting' },
            { label: 'Starter', tone: 'a' },
            { label: 'First name' },
            { label: 'Last name' },
          ],
          rows: [
            [{ text: 'Hi!' }, { text: 'I am', tone: 'a' }, { text: 'Ken' }, { text: 'Sato.' }],
            [{ text: 'Hello!' }, { text: 'My name is', tone: 'a' }, { text: 'Yuki' }, { text: 'Tanaka.' }],
            [{ text: 'Hi!' }, { text: "I'm", tone: 'b' }, { text: 'Maya' }, { text: 'Chen.' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In English, put your given name first (Ken Sato, not Sato Ken), and always write I as a big letter.',
        },
        moreExamples: [
          { parts: [{ text: 'Hello! ' }, { text: 'I am', tone: 'a' }, { text: ' Haruka Mori.' }] },
          { parts: [{ text: 'Nice to meet you. ' }, { text: 'My name is', tone: 'a' }, { text: ' Ren Suzuki.' }] },
          { parts: [{ text: 'Hi, ' }, { text: 'I am', tone: 'a' }, { text: ' Sam. Welcome to Tokyo!' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hi! ' }, { text: 'I am', tone: 'a' }, { text: ' Ken Sato.' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Nice to meet you, Ken. ' }, { text: 'My name is', tone: 'a' }, { text: ' Maya.' }],
          },
        ],
      },
      {
        number: 2,
        title: "Shorten to I'm and My name's in talk",
        explain: "In everyday talk, blend I am into I'm and My name is into My name's.",
        heroes: [
          {
            parts: [
              { text: 'Hi! ' },
              { text: "I'm", tone: 'b', arrow: 'I + am', align: 'right' },
              { text: ' Ken. ' },
              { text: "My last name's", tone: 'b', arrow: 'name + is', pos: 'top' },
              { text: ' Sato.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-001-b.jpg',
          alt: 'Two people introducing themselves and checking a name on a train platform',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: "In everyday English, short forms like I'm and My name's sound warm and natural, not rude. Save full I am for slow or formal speech.",
        },
        moreExamples: [
          { parts: [{ text: "Hi, " }, { text: "I'm", tone: 'b' }, { text: ' Aoi. Are you in this study group?' }] },
          { parts: [{ text: "My name's", tone: 'b' }, { text: ' Sora, and this is Taro.' }] },
          { parts: [{ text: "Hello! " }, { text: "I'm", tone: 'b' }, { text: ' Hana from the Osaka office.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: "Hi, " }, { text: "I'm", tone: 'b' }, { text: ' Yuki. What is your name?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "My name's", tone: 'b' }, { text: ' Sam. Good to meet you!' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Ask and spell letter by letter',
        explain: 'Use How do you spell...? when you want someone to say each letter.',
        heroes: [
          {
            parts: [
              { text: 'How do you ', tone: 'a' },
              { text: 'spell', tone: 'b', arrow: 'ask letters', align: 'right' },
              { text: ' your last name?' },
            ],
          },
          {
            parts: [
              { text: "It's " },
              { text: 'S-A-T-O', tone: 'b', arrow: 'say each letter', align: 'right' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          { parts: [{ text: 'How do you ' }, { text: 'spell', tone: 'b' }, { text: ' your first name? ' }, { text: 'H-A-N-A', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'Sorry, how do you ' }, { text: 'spell', tone: 'b' }, { text: ' Kyoto? ' }, { text: 'K-Y-O-T-O', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'My name is Mina. ' }, { text: "That's", tone: 'b' }, { text: ' M-I-N-A.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How do you ' }, { text: 'spell', tone: 'b' }, { text: ' your last name, please?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "My last name's Sato. " }, { text: 'S-A-T-O', tone: 'b' }, { text: '.' }],
          },
        ],
      },
    ],
    recap: [
      'Introduce yourself with I am or My name is plus your first and last name (I am Ken Sato).',
      "In everyday speech, shorten I am to I'm and My name is to My name's (I'm Yuki).",
      "Ask How do you spell...? to hear a name letter by letter (It's S-A-T-O).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'I am or My name is',
        instruction: 'Tap the right words to complete each introduction.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Hi!',
          options: ['I am', 'I is'],
          circled: 'I am',
          after: 'Ken Sato.',
        },
        slashItems: [
          {
            id: '001-s1',
            speakerA: 'Welcome to our Shibuya cafe!',
            before: 'Thanks!',
            options: ['My name is', 'My name am'],
            correct: 'My name is',
            after: 'Yuki.',
          },
          {
            id: '001-s2',
            before: 'Hello,',
            options: ['I am', 'My am'],
            correct: 'I am',
            after: 'Haruka Mori.',
          },
          {
            id: '001-s3',
            speakerA: 'Nice to meet you.',
            before: 'Nice to meet you, too.',
            options: ['My name is', 'My name are'],
            correct: 'My name is',
            after: 'Ren.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Make it short for speaking',
        instruction: 'Rewrite each underlined starter in its short spoken form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'I am Ken.',
          answer: "I'm Ken.",
        },
        transformItems: [
          {
            id: '001-t1',
            cue: 'I am Yuki.',
            accepted: ["I'm Yuki", "I'm Yuki."],
            displayAnswer: "I'm Yuki.",
          },
          {
            id: '001-t2',
            cue: 'My name is Mina.',
            accepted: ["My name's Mina", "My name's Mina."],
            displayAnswer: "My name's Mina.",
          },
          {
            id: '001-t3',
            cue: 'My last name is Sato.',
            accepted: ["My last name's Sato", "My last name's Sato."],
            displayAnswer: "My last name's Sato.",
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Asking how to spell',
        instruction: 'Tap the right word to ask for spelling.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'How do you',
          options: ['spell', 'spells'],
          circled: 'spell',
          after: 'your name?',
        },
        slashItems: [
          {
            id: '001-s4',
            speakerA: 'Your ticket is ready. What is your last name?',
            before: 'Sato. How do you',
            options: ['spell', 'spelling'],
            correct: 'spell',
            after: 'that? S-A-T-O.',
          },
          {
            id: '001-s5',
            before: 'Excuse me,',
            options: ['how', 'who'],
            correct: 'how',
            after: 'do you spell Shibuya?',
          },
          {
            id: '001-s6',
            speakerA: 'How do you spell your first name?',
            before: '',
            options: ["It's", 'I am'],
            correct: "It's",
            after: 'A-O-I.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '001-own',
      cue: 'Introduce yourself with your first and last name, just like you would at a cafe or class.',
      example: "Hi! I'm Ken Sato, and my first name is K-E-N.",
      placeholder: "Hi! I'm ...",
      checkRule: {
        groups: [["\\b(i am|i'm|my name is|my name's)\\b"]],
        minWords: 4,
        hint: "Start with I am, I'm, My name is, or My name's and add your name.",
        success: 'Warm and natural! Say it out loud once with a smile.',
      },
    },
  },

  /* ========================================================================
   * 002: Age, home, and am / is / are
   * ====================================================================== */
  {
    id: '002',
    number: 2,
    sectionId: 1,
    stage: 1,
    title: 'Age, home, and am / is / are',
    subtitle: 'Match am, is, or are to the person.',
    patternPreview: 'am/is/are, from Japan / Japanese',
    coverLeft: 'assets/grammar/ch-002-a.jpg',
    coverRight: 'assets/grammar/ch-002-b.jpg',
    searchTerms:
      '002 2 age, home, and am / is / are am/is/are, from japan / japanese 1. match am, is, or are to the person. 2. give age with am/is/are + number (+ optional years old). 3. say from + place or a nationality word.',
    colorKey: {
      aLabel: 'am / is / are',
      bLabel: 'Age, place & nationality',
    },
    points: [
      {
        number: 1,
        title: 'Match am, is, or are to the person',
        explain: 'Use am with I, is with one person or thing, and are with you, we, or they.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'am', tone: 'a', arrow: 'with I', align: 'right' },
              { text: ' Yuki, and she ' },
              { text: 'is', tone: 'a', arrow: 'for he, she, it', pos: 'top' },
              { text: ' my roommate.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'are', tone: 'a', arrow: 'for you, we, they', align: 'right' },
              { text: ' in Kyoto today.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-002-a.jpg',
          alt: 'Yuki making matcha tea in a sunlit tatami room with a bento box',
          tone: 'a',
        },
        build: {
          caption: 'How to match am, is, and are',
          headers: [
            { label: 'Person' },
            { label: 'Full form', tone: 'a' },
            { label: 'Short form', tone: 'a' },
            { label: 'Rest of sentence' },
          ],
          rows: [
            [{ text: 'I' }, { text: 'am', tone: 'a' }, { text: "I'm", tone: 'a' }, { text: 'from Osaka.' }],
            [{ text: 'He / She / It' }, { text: 'is', tone: 'a' }, { text: "He's / She's / It's", tone: 'a' }, { text: '25 years old.' }],
            [{ text: 'You / We / They' }, { text: 'are', tone: 'a' }, { text: "You're / We're / They're", tone: 'a' }, { text: 'in Tokyo.' }],
          ],
        },
        memo: {
          label: 'Note',
          text: "Be is English's oldest word, so it kept three forms: I am, one thing is, and groups (plus you, once plural/polite) are.\nUse it for things or unknown animals, but in everyday talk people call pets he or she.",
        },
        moreExamples: [
          { parts: [{ text: 'Ken ' }, { text: 'is', tone: 'a' }, { text: ' ready for work.' }] },
          { parts: [{ text: 'You ' }, { text: 'are', tone: 'a' }, { text: ' very kind.' }] },
          { parts: [{ text: 'They ' }, { text: 'are', tone: 'a' }, { text: ' at Kyoto Station.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'This ' }, { text: 'is', tone: 'a' }, { text: ' my friend Hana.' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Hi, Hana! We ' }, { text: 'are', tone: 'a' }, { text: ' happy to meet you.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Say your age with am / is / are',
        explain: 'Use am, is, or are plus the number. You can add years old or stop at the number.',
        heroes: [
          {
            parts: [
              { text: "I'm ", tone: 'a' },
              { text: '25 years old', tone: 'b', arrow: 'number + years old', align: 'right' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'is', tone: 'a', arrow: 'not has', pos: 'top' },
              { text: ' ' },
              { text: '27', tone: 'b', arrow: 'short form works too', align: 'right' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-002-b.jpg',
          alt: 'Yuki and her American friend Sam sharing an umbrella at a train station',
          tone: 'b',
        },
        moreExamples: [
          { parts: [{ text: 'My brother ' }, { text: 'is', tone: 'a' }, { text: ' ' }, { text: '22 years old', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'Mochi the cat ' }, { text: 'is', tone: 'a' }, { text: ' ' }, { text: 'four', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'How old ' }, { text: 'are', tone: 'a' }, { text: ' you? ' }, { text: "I'm", tone: 'a' }, { text: ' ' }, { text: '30', tone: 'b' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How old ' }, { text: 'is', tone: 'a' }, { text: ' your younger sister?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "She's ", tone: 'a' }, { text: '19 years old', tone: 'b' }, { text: '.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Say from + place or a nationality word',
        explain: 'Use from before a city or country. Drop from when you use a nationality word.',
        heroes: [
          {
            parts: [
              { text: "I'm ", tone: 'a' },
              { text: 'from Osaka', tone: 'b', arrow: 'from + place', align: 'right' },
              { text: ', and Sam is ' },
              { text: 'American', tone: 'b', arrow: 'no from here', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never say "I am 25 years" (say "25" or "25 years old") and never say "from Japanese" (pick "from Japan" or "Japanese").',
        },
        moreExamples: [
          { parts: [{ text: 'Yuki ' }, { text: 'is', tone: 'a' }, { text: ' ' }, { text: 'from Japan', tone: 'b' }, { text: '. She ' }, { text: 'is', tone: 'a' }, { text: ' ' }, { text: 'Japanese', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'Maya ' }, { text: 'is', tone: 'a' }, { text: ' ' }, { text: 'from Canada', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'Our neighbors ' }, { text: 'are', tone: 'a' }, { text: ' ' }, { text: 'Korean', tone: 'b' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where ' }, { text: 'are', tone: 'a' }, { text: ' you from, Sam?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "I'm ", tone: 'a' }, { text: 'from Seattle', tone: 'b' }, { text: '. I am ' }, { text: 'American', tone: 'b' }, { text: '.' }],
          },
        ],
      },
    ],
    recap: [
      'Match am with I, is with one person or thing, and are with you, we, or they.',
      "Say your age with am, is, or are plus the number (I'm 25 or I'm 25 years old).",
      'Use from before a place (from Japan), or drop from with a nationality (Japanese).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choose am, is, or are',
        instruction: 'Tap the right form to match each person.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken',
          options: ['am', 'is', 'are'],
          circled: 'is',
          after: 'from Sapporo.',
        },
        slashItems: [
          {
            id: '002-s1',
            before: 'I',
            options: ['am', 'is', 'are'],
            correct: 'am',
            after: 'happy to be in Tokyo.',
          },
          {
            id: '002-s2',
            before: 'Ken and Yuki',
            options: ['am', 'is', 'are'],
            correct: 'are',
            after: 'good friends.',
          },
          {
            id: '002-s3',
            before: 'This ramen shop',
            options: ['am', 'is', 'are'],
            correct: 'is',
            after: 'very popular.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Write the age',
        instruction: 'Turn each cue into a full short age sentence.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'I / 25',
          answer: "I'm 25 years old.",
        },
        transformItems: [
          {
            id: '002-t1',
            cue: 'She / 21',
            accepted: ["She's 21", 'She is 21', "She's 21 years old", 'She is 21 years old'],
            displayAnswer: "She's 21 years old.",
          },
          {
            id: '002-t2',
            cue: 'Sam / 27',
            accepted: ['Sam is 27', "Sam's 27", 'Sam is 27 years old', "Sam's 27 years old"],
            displayAnswer: 'Sam is 27.',
          },
          {
            id: '002-t3',
            cue: 'We / 30',
            accepted: ["We're 30", 'We are 30', "We're 30 years old", 'We are 30 years old'],
            displayAnswer: "We're 30.",
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Place or nationality',
        instruction: 'Tap the natural choice for each sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "I'm",
          options: ['from Japan', 'from Japanese'],
          circled: 'from Japan',
          after: '.',
        },
        slashItems: [
          {
            id: '002-s4',
            speakerA: 'Where is Aoi from?',
            before: "She's",
            options: ['from Osaka', 'from Osakaese'],
            correct: 'from Osaka',
            after: '.',
          },
          {
            id: '002-s5',
            before: 'Sam is',
            options: ['American', 'from American'],
            correct: 'American',
            after: '.',
          },
          {
            id: '002-s6',
            before: 'My coworkers are',
            options: ['Japanese', 'Japan'],
            correct: 'Japanese',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '002-own',
      cue: 'Write one line with your age and where you are from (or your nationality).',
      example: "I'm 26 years old, and I'm from Osaka.",
      placeholder: "I'm ... years old, and I'm from ...",
      checkRule: {
        groups: [
          ["\\b(i am|i'm|he is|he's|she is|she's|we are|we're)\\b"],
          ['\\b(from|japanese|american|korean|chinese|nepali|canadian|british|australian|years old|\\d{1,2})\\b'],
        ],
        minWords: 4,
        hint: "Use I'm (or I am) with your age and from + your hometown or country.",
        success: 'Clean and clear! Both your age and home sound totally natural.',
      },
    },
  },

  /* ========================================================================
   * 003: Who owns what
   * ====================================================================== */
  {
    id: '003',
    number: 3,
    sectionId: 1,
    stage: 1,
    title: 'Who owns what',
    subtitle: 'Put my / your before a person or thing.',
    patternPreview: 'my, your, his, her, its, our, their',
    coverLeft: 'assets/grammar/ch-003-a.jpg',
    coverRight: 'assets/grammar/ch-003-b.jpg',
    searchTerms:
      '003 3 who owns what my, your, his, her, its, our, their 1. put my / your before a person or thing. 2. match his / her / its to the owner, not the thing. 3. use our / their for shared owners.',
    colorKey: {
      aLabel: 'Owner word',
      bLabel: 'Person or thing',
    },
    points: [
      {
        number: 1,
        title: 'Put my or your right before a thing',
        explain: 'Place my or your directly in front of the person or thing.',
        heroes: [
          {
            parts: [
              { text: 'Here is ' },
              { text: 'my', tone: 'a', arrow: 'belongs to me', align: 'right' },
              { text: ' ' },
              { text: 'IC card', tone: 'b', arrow: 'thing comes next', pos: 'top' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Is that ' },
              { text: 'your', tone: 'a', arrow: 'belongs to you', align: 'right' },
              { text: ' ' },
              { text: 'umbrella', tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-003-a.jpg',
          alt: 'Ken holding his IC card near a Tokyo station ticket gate',
          tone: 'a',
        },
        build: {
          caption: 'Match the owner to the right word',
          headers: [
            { label: 'Owner' },
            { label: 'Owner word', tone: 'a' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [{ text: 'I / you' }, { text: 'my / your', tone: 'a' }, { text: 'my bag, your keys', tone: 'b' }],
            [{ text: 'he / she / it' }, { text: 'his / her / its', tone: 'a' }, { text: 'his mom, her cat, its bowl', tone: 'b' }],
            [{ text: 'we / they' }, { text: 'our / their', tone: 'a' }, { text: 'our apartment, their shop', tone: 'b' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'This is ' }, { text: 'my', tone: 'a' }, { text: ' ' }, { text: 'sister', tone: 'b' }, { text: ' Mina.' }] },
          { parts: [{ text: 'Where is ' }, { text: 'your', tone: 'a' }, { text: ' ' }, { text: 'coffee', tone: 'b' }, { text: '?' }] },
          { parts: [{ text: 'Thanks for ' }, { text: 'your', tone: 'a' }, { text: ' ' }, { text: 'help', tone: 'b' }, { text: '!' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is this ' }, { text: 'your', tone: 'a' }, { text: ' ' }, { text: 'Suica card', tone: 'b' }, { text: '?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Oh yes! That is ' }, { text: 'my', tone: 'a' }, { text: ' ' }, { text: 'card', tone: 'b' }, { text: '. Thank you!' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Match his, her, or its to the owner',
        explain: 'Pick his for a man, her for a woman, and its for an animal or thing.',
        heroes: [
          {
            parts: [
              { text: 'Mochi is ' },
              { text: 'her', tone: 'a', arrow: 'Yuki is the owner', align: 'right' },
              { text: ' ' },
              { text: 'cat', tone: 'b' },
              { text: ', and this is ' },
              { text: 'its', tone: 'a', arrow: 'no apostrophe', pos: 'top' },
              { text: ' ' },
              { text: 'bowl', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ken loves ' },
              { text: 'his', tone: 'a', arrow: 'matches Ken', align: 'right' },
              { text: ' ' },
              { text: 'mother', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-003-b.jpg',
          alt: 'Yuki petting her cat Mochi near a cozy apartment window',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: "His or her matches the owner, not the thing (Ken's mother = his mother). Owner its has no apostrophe; it's always means it is.",
        },
        moreExamples: [
          { parts: [{ text: 'Ren forgot ' }, { text: 'his', tone: 'a' }, { text: ' ' }, { text: 'bento', tone: 'b' }, { text: ' at home.' }] },
          { parts: [{ text: 'Haruka rode ' }, { text: 'her', tone: 'a' }, { text: ' ' }, { text: 'bike', tone: 'b' }, { text: ' to the station.' }] },
          { parts: [{ text: 'This cafe is famous for ' }, { text: 'its', tone: 'a' }, { text: ' ' }, { text: 'matcha cake', tone: 'b' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Who is that woman with Ken?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "That's " }, { text: 'his', tone: 'a' }, { text: ' ' }, { text: 'older sister', tone: 'b' }, { text: '.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Use our and their for shared owners',
        explain: 'Use our when you are part of the group, and their for other people.',
        heroes: [
          {
            parts: [
              { text: "That's " },
              { text: 'our', tone: 'a', arrow: 'we own it', align: 'right' },
              { text: ' ' },
              { text: 'apartment', tone: 'b' },
              { text: ' near the station.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi and Sora love ' },
              { text: 'their', tone: 'a', arrow: 'they own it', align: 'left' },
              { text: ' ' },
              { text: 'new neighborhood', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          { parts: [{ text: 'We walk to ' }, { text: 'our', tone: 'a' }, { text: ' ' }, { text: 'office', tone: 'b' }, { text: ' in Shibuya.' }] },
          { parts: [{ text: 'The bakery owners open ' }, { text: 'their', tone: 'a' }, { text: ' ' }, { text: 'shop', tone: 'b' }, { text: ' at seven.' }] },
          { parts: [{ text: 'Here are ' }, { text: 'our', tone: 'a' }, { text: ' ' }, { text: 'train tickets', tone: 'b' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where is ' }, { text: 'their', tone: 'a' }, { text: ' ' }, { text: 'ramen shop', tone: 'b' }, { text: '?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'It is right across from ' }, { text: 'our', tone: 'a' }, { text: ' ' }, { text: 'apartment', tone: 'b' }, { text: '!' }],
          },
        ],
      },
    ],
    recap: [
      'Put my or your right before a person or thing (my IC card, your umbrella).',
      "Match his, her, or its to the owner (Ken's mother = his mother, its bowl).",
      "Use our when you share ownership, and their for other people's things (our apartment, their shop).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'My or your',
        instruction: 'Tap the right owner word in each short chat.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Here is',
          options: ['my', 'I'],
          circled: 'my',
          after: 'phone.',
        },
        slashItems: [
          {
            id: '003-s1',
            speakerA: 'Excuse me, you dropped something!',
            before: 'Oh, thanks! That is',
            options: ['my', 'me'],
            correct: 'my',
            after: 'IC card.',
          },
          {
            id: '003-s2',
            before: 'Is',
            options: ['your', 'you'],
            correct: 'your',
            after: 'apartment close to the station?',
          },
          {
            id: '003-s3',
            before: 'I love',
            options: ['my', 'mine'],
            correct: 'my',
            after: 'morning matcha latte.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Match his, her, or its',
        instruction: 'Tap the word that matches the owner.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki is with',
          options: ['his', 'her'],
          circled: 'her',
          after: 'cat Mochi.',
        },
        slashItems: [
          {
            id: '003-s4',
            before: 'Ken called',
            options: ['his', 'her'],
            correct: 'his',
            after: 'mother in Nagoya.',
          },
          {
            id: '003-s5',
            before: 'Haruka likes',
            options: ['his', 'her'],
            correct: 'her',
            after: 'new coworkers.',
          },
          {
            id: '003-s6',
            before: 'Kyoto is famous for',
            options: ['its', "it's"],
            correct: 'its',
            after: 'old temples.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Change to our or their',
        instruction: 'Fill in the owner word for the group in each cue.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'we + office:',
          cue: 'we',
          answer: 'our office',
        },
        transformItems: [
          {
            id: '003-t1',
            before: 'we + apartment:',
            cue: 'we',
            accepted: ['our apartment', 'our'],
            displayAnswer: 'our apartment',
          },
          {
            id: '003-t2',
            before: 'they + bicycles:',
            cue: 'they',
            accepted: ['their bicycles', 'their'],
            displayAnswer: 'their bicycles',
          },
          {
            id: '003-t3',
            before: 'they + favorite cafe:',
            cue: 'they',
            accepted: ['their favorite cafe', 'their'],
            displayAnswer: 'their favorite cafe',
          },
        ],
      },
    ],
    yourTurn: {
      id: '003-own',
      cue: 'Write one sentence about something that belongs to you, a friend, or your family.',
      example: 'Mochi is her cat, and our apartment is near the park.',
      placeholder: 'My ... is ..., and ...',
      checkRule: {
        groups: [['\\b(my|your|his|her|its|our|their)\\b']],
        minWords: 4,
        hint: 'Use an owner word (my, your, his, her, its, our, or their) right before a thing or person.',
        success: 'Spot on! You matched the owner cleanly.',
      },
    },
  },

  /* ========================================================================
   * 004: Showing owners with 's
   * ====================================================================== */
  {
    id: '004',
    number: 4,
    sectionId: 1,
    stage: 1,
    title: "Showing owners with 's",
    subtitle: "Add 's to one owner (Yuki's umbrella).",
    patternPreview: "Yuki's bag, parents' house",
    coverLeft: 'assets/grammar/ch-004-a.jpg',
    coverRight: 'assets/grammar/ch-004-b.jpg',
    searchTerms:
      "004 4 showing owners with 's yuki's bag, parents' house 1. add 's to one owner (yuki's umbrella). 2. shared ownership puts 's on the last name (ken and yuki's kitchen). 3. plural -s owners take ' only (parents' car);",
    colorKey: {
      aLabel: "One or shared ('s)",
      bLabel: "Two or more (-s' / 's)",
    },
    points: [
      {
        number: 1,
        title: "Add 's to one owner",
        explain: "Put 's right after a single person's name to show what belongs to them.",
        heroes: [
          {
            parts: [
              { text: "That's " },
              { text: "Yuki's", tone: 'a', arrow: "one owner + 's", align: 'right' },
              { text: ' bike outside the cafe.' },
            ],
          },
          {
            parts: [
              { text: "Ken's", tone: 'a', arrow: 'not "bag of Ken"', align: 'right' },
              { text: ' umbrella is by the door.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-004-a.jpg',
          alt: 'Yuki wiping her light blue bicycle parked outside a wooden cafe',
          tone: 'a',
        },
        build: {
          caption: "Where the apostrophe goes",
          headers: [
            { label: 'Who owns it' },
            { label: 'Form', tone: 'a' },
            { label: 'Example' },
          ],
          rows: [
            [{ text: 'One person' }, { text: "name + 's", tone: 'a' }, { text: "Yuki's bike, Ken's bag" }],
            [{ text: 'Shared by two' }, { text: "last name + 's", tone: 'a' }, { text: "Ken and Yuki's kitchen" }],
            [{ text: '2+ ending in -s' }, { text: "s + '", tone: 'b' }, { text: "my parents' house" }],
            [{ text: '2+ without -s' }, { text: "word + 's", tone: 'b' }, { text: "the children's room" }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'For people, flip "the bag of Yuki" to "Yuki\'s bag." It sounds much more natural in English.',
        },
        moreExamples: [
          { parts: [{ text: 'Is this ' }, { text: "Hana's", tone: 'a' }, { text: ' bento box?' }] },
          { parts: [{ text: "Mina's", tone: 'a' }, { text: ' apartment is on the third floor.' }] },
          { parts: [{ text: 'I like ' }, { text: "Taro's", tone: 'a' }, { text: ' new jacket.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Whose blue bike is that?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "That's " }, { text: "Yuki's", tone: 'a' }, { text: ' bike. She works inside.' }],
          },
        ],
      },
      {
        number: 2,
        title: "Shared things take one 's on the last name",
        explain: "When two people share one thing, put 's only on the second name.",
        heroes: [
          {
            parts: [
              { text: 'Welcome to ' },
              { text: "Mom and Dad's", tone: 'a', arrow: "'s on last name", align: 'right' },
              { text: ' house in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: "Ken and Yuki's", tone: 'a', arrow: 'shared kitchen', align: 'right' },
              { text: ' kitchen is bright and sunny.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-004-b.jpg',
          alt: 'Young man with an umbrella showing his parents waving at their wooden Kyoto house',
          tone: 'b',
        },
        moreExamples: [
          { parts: [{ text: 'That is ' }, { text: "Ren and Aoi's", tone: 'a' }, { text: ' favorite ramen spot.' }] },
          { parts: [{ text: 'We met at ' }, { text: "Maya and Sam's", tone: 'a' }, { text: ' wedding.' }] },
          { parts: [{ text: "Hana and Sora's", tone: 'a' }, { text: ' cat sleeps on the sofa.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is this ' }, { text: "Ken and Yuki's", tone: 'a' }, { text: ' apartment?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes! Come on in.' }],
          },
        ],
      },
      {
        number: 3,
        title: "Plural owners: parents' vs. children's",
        explain: "If a 2+ word already ends in -s, add only '. If not, add 's.",
        heroes: [
          {
            parts: [
              { text: 'This is my ' },
              { text: "parents'", tone: 'b', arrow: "add ' only", align: 'right' },
              { text: ' house in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'The ' },
              { text: "children's", tone: 'b', arrow: "add 's here", align: 'right' },
              { text: ' shoes are by the entrance.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: "In speech, parents' sounds the exact same as parents. Only add an extra /iz/ sound when a single name already ends in -s, like Chris's bag.",
        },
        moreExamples: [
          { parts: [{ text: 'My ' }, { text: "friends'", tone: 'b' }, { text: ' band plays in Shimokitazawa.' }] },
          { parts: [{ text: 'Our ' }, { text: "coworkers'", tone: 'b' }, { text: ' desks are near the window.' }] },
          { parts: [{ text: 'Where is the ' }, { text: "women's", tone: 'b' }, { text: ' restroom, please?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you drive your ' }, { text: "parents'", tone: 'b' }, { text: ' car on weekends?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Sometimes! Usually I take the train.' }],
          },
        ],
      },
    ],
    recap: [
      "Add 's right after one person's name to show ownership (Yuki's bike, Ken's umbrella).",
      "When two people share one thing, put 's only on the second name (Mom and Dad's house).",
      "Add only ' to -s plurals (parents' house), and add 's to other plurals (children's shoes).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "One owner with 's",
        instruction: "Rewrite each phrase using 's.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'the bag of Yuki',
          answer: "Yuki's bag",
        },
        transformItems: [
          {
            id: '004-t1',
            cue: 'the umbrella of Ken',
            accepted: ["Ken's umbrella"],
            displayAnswer: "Ken's umbrella",
          },
          {
            id: '004-t2',
            cue: 'the bike of Haruka',
            accepted: ["Haruka's bike"],
            displayAnswer: "Haruka's bike",
          },
          {
            id: '004-t3',
            cue: 'the shop of my uncle',
            accepted: ["my uncle's shop"],
            displayAnswer: "my uncle's shop",
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Shared owners',
        instruction: "Tap the sentence with 's in the right spot.",
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'That is',
          options: ["Ken and Yuki's", "Ken's and Yuki's"],
          circled: "Ken and Yuki's",
          after: 'kitchen.',
        },
        slashItems: [
          {
            id: '004-s1',
            before: 'We visited',
            options: ["Mom and Dad's", "Mom's and Dad's"],
            correct: "Mom and Dad's",
            after: 'house in Kyoto.',
          },
          {
            id: '004-s2',
            before: 'I love',
            options: ["Ren and Aoi's", "Ren's and Aoi's"],
            correct: "Ren and Aoi's",
            after: 'little coffee shop.',
          },
          {
            id: '004-s3',
            before: 'This is',
            options: ["Maya and Sam's", "Maya's and Sam"],
            correct: "Maya and Sam's",
            after: 'new apartment.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Plural owners: ' or 's",
        instruction: 'Tap the right apostrophe form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'My',
          options: ["parents'", "parent's"],
          circled: "parents'",
          after: 'car is parked outside.',
        },
        slashItems: [
          {
            id: '004-s4',
            speakerA: 'Whose house is this?',
            before: 'It is my',
            options: ["parents'", "parents's"],
            correct: "parents'",
            after: 'house.',
          },
          {
            id: '004-s5',
            before: 'The',
            options: ["children's", "childrens'"],
            correct: "children's",
            after: 'books are on the low shelf.',
          },
          {
            id: '004-s6',
            before: 'My two',
            options: ["sisters'", "sister's"],
            correct: "sisters'",
            after: 'umbrellas are both pink.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '004-own',
      cue: "Write one sentence naming something that belongs to a friend or to your parents, using 's or s'.",
      example: "That's Yuki's bike, and my parents' house is in Kyoto.",
      placeholder: "My friend's ... is ...",
      checkRule: {
        groups: [["[a-z]+('s|s')\\s+[a-z]+"]],
        minWords: 4,
        hint: "Add 's to one owner (Yuki's bag) or ' after a plural -s owner (parents' house).",
        success: "Great! That apostrophe is in the exact right place.",
      },
    },
  },

  /* ========================================================================
   * 005: Pointing to things (Pilot chapter aligned with peach market art!)
   * ====================================================================== */
  {
    id: '005',
    number: 5,
    sectionId: 1,
    stage: 1,
    title: 'Pointing to things',
    subtitle: 'One thing: this (close) and that (far) + is.',
    patternPreview: 'this/that, these/those, +s/-es/-ies',
    coverLeft: 'assets/grammar/ch-005-a.jpg',
    coverRight: 'assets/grammar/ch-005-b.jpg',
    searchTerms:
      '005 5 pointing to things this/that, these/those, +s/-es/-ies 1. one thing: this (close) and that (far) + is. 2. more than one: these (close) and those (far) + are. 3. plurals: +s, +es (boxes), -ies (berries), shape change',
    colorKey: {
      aLabel: 'One thing (this / that)',
      bLabel: '2+ things (these / those)',
    },
    points: [
      {
        number: 1,
        title: 'One thing: this (close) and that (far)',
        explain: 'Use this for one thing right by you. Use that when you point farther away.',
        heroes: [
          {
            parts: [
              { text: 'This', tone: 'a', arrow: 'close, one', align: 'right' },
              { text: ' peach ' },
              { text: 'is', tone: 'a', arrow: 'for 1 thing', pos: 'top' },
              { text: ' ripe.' },
            ],
          },
          {
            parts: [
              { text: 'That', tone: 'a', arrow: 'far, one', align: 'right' },
              { text: ' jar ' },
              { text: 'is', tone: 'a' },
              { text: ' empty.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-005-a.jpg',
          alt: 'A hand holding one ripe peach close up',
          tone: 'a',
        },
        build: {
          caption: 'Pick the pointing word by distance and number',
          headers: [
            { label: 'How many' },
            { label: 'Right here', tone: 'a' },
            { label: 'Over there', tone: 'b' },
            { label: 'Matching word' },
          ],
          rows: [
            [{ text: '1 thing' }, { text: 'this peach', tone: 'a' }, { text: 'that jar', tone: 'a' }, { text: 'is' }],
            [{ text: '2+ things' }, { text: 'these rolls', tone: 'b' }, { text: 'those peaches', tone: 'b' }, { text: 'are' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'This', tone: 'a' }, { text: ' matcha cake ' }, { text: 'is', tone: 'a' }, { text: ' so soft.' }] },
          { parts: [{ text: 'That', tone: 'a' }, { text: ' train over there ' }, { text: 'is', tone: 'a' }, { text: ' an express.' }] },
          { parts: [{ text: 'How much is ' }, { text: 'this', tone: 'a' }, { text: ' melon?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How does ' }, { text: 'this', tone: 'a' }, { text: ' peach look?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'It looks great! And ' }, { text: 'that', tone: 'a' }, { text: ' honey jar ' }, { text: 'is', tone: 'a' }, { text: ' nice too.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'More than one: these (close) and those (far)',
        explain: 'Use these for 2+ things right here. Use those for 2+ things over there.',
        heroes: [
          {
            parts: [
              { text: 'These', tone: 'b', arrow: 'close, 2+', align: 'right' },
              { text: ' rolls ' },
              { text: 'are', tone: 'b', arrow: 'for 2+ things', pos: 'top' },
              { text: ' warm.' },
            ],
          },
          {
            parts: [
              { text: 'Those', tone: 'b', arrow: 'far, 2+', align: 'right' },
              { text: ' peaches look fresh.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-005-b.jpg',
          alt: 'Shopper at a market counter pointing to warm rolls and a wooden crate of peaches',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: "Never add an apostrophe for plain plurals (two trays, not two tray's). Always pair these / those with are and a 2+ word.",
        },
        moreExamples: [
          { parts: [{ text: 'These', tone: 'b' }, { text: ' rice balls ' }, { text: 'are', tone: 'b' }, { text: ' still warm.' }] },
          { parts: [{ text: 'Those', tone: 'b' }, { text: ' apples on the top shelf ' }, { text: 'are', tone: 'b' }, { text: ' from Aomori.' }] },
          { parts: [{ text: 'Can I take ' }, { text: 'these', tone: 'b' }, { text: ' two trays?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are ' }, { text: 'these', tone: 'b' }, { text: ' rolls fresh from the oven?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes! And ' }, { text: 'those', tone: 'b' }, { text: ' peaches in the crate ' }, { text: 'are', tone: 'b' }, { text: ' super sweet today.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'How 2+ words change endings',
        explain: 'Most words add -s. Watch for -es (boxes), -ies (berries), and shape changes (children).',
        heroes: [
          {
            parts: [
              { text: 'Two ' },
              { text: 'boxes', tone: 'b', arrow: '-x -> +es', align: 'right' },
              { text: ' of ' },
              { text: 'berries', tone: 'b', arrow: '-y -> -ies', pos: 'top' },
              { text: ', please.' },
            ],
          },
          {
            parts: [
              { text: 'Those ' },
              { text: 'women', tone: 'b', arrow: 'shape change', align: 'right' },
              { text: ' and ' },
              { text: 'children', tone: 'b', arrow: 'not childs', pos: 'top' },
              { text: ' are smiling.' },
            ],
          },
        ],
        build: {
          caption: 'Four common 2+ patterns',
          headers: [
            { label: 'One', tone: 'a' },
            { label: 'Two or more', tone: 'b' },
            { label: 'Rule' },
          ],
          rows: [
            [{ text: 'roll / tray', tone: 'a' }, { text: 'rolls / trays', tone: 'b' }, { text: 'Add -s' }],
            [{ text: 'peach / box', tone: 'a' }, { text: 'peaches / boxes', tone: 'b' }, { text: 'Add -es (-ch, -sh, -s, -x)' }],
            [{ text: 'berry / city', tone: 'a' }, { text: 'berries / cities', tone: 'b' }, { text: 'Swap -y for -ies' }],
            [{ text: 'woman / child', tone: 'a' }, { text: 'women / children', tone: 'b' }, { text: 'Shape change' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why add -es to box, bus, or watch? Because s, sh, ch, and x already hiss, so English adds an extra syllable to make the plural sayable.',
        },
        moreExamples: [
          { parts: [{ text: 'There are three ' }, { text: 'bento boxes', tone: 'b' }, { text: ' on the table.' }] },
          { parts: [{ text: 'These ' }, { text: 'strawberries', tone: 'b' }, { text: ' are from Tochigi.' }] },
          { parts: [{ text: 'Two ' }, { text: 'men', tone: 'b' }, { text: ' are waiting by the ticket gate.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you want two ' }, { text: 'boxes', tone: 'b' }, { text: ' of ' }, { text: 'berries', tone: 'b' }, { text: '?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes, please! The ' }, { text: 'children', tone: 'b' }, { text: ' love them.' }],
          },
        ],
      },
    ],
    recap: [
      'Use this for one close thing and that for one far thing (This peach is ripe).',
      'Use these for 2+ close things and those for 2+ far things with are (These rolls are warm).',
      'Make plurals with -s, -es (boxes), -ies (berries), or special forms like women and children.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'This or that (one thing)',
        instruction: 'Tap this (close) or that (far) for each scene.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '(holding it)',
          options: ['This', 'That'],
          circled: 'This',
          after: 'peach is ripe.',
        },
        slashItems: [
          {
            id: '005-s1',
            speakerA: 'Which jar do you mean?',
            before: '(pointing across the shelf) Look,',
            options: ['this', 'that'],
            correct: 'that',
            after: 'jar is empty.',
          },
          {
            id: '005-s2',
            before: '(holding a cup)',
            options: ['This', 'That'],
            correct: 'This',
            after: 'matcha tea is hot.',
          },
          {
            id: '005-s3',
            before: '(pointing across the street)',
            options: ['This', 'That'],
            correct: 'That',
            after: 'bakery is open late.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'These or those (2+ things)',
        instruction: 'Tap the right pointing word for more than one thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '(right by your hand)',
          options: ['These', 'Those'],
          circled: 'These',
          after: 'rolls are warm.',
        },
        slashItems: [
          {
            id: '005-s4',
            speakerA: 'Are the peaches by the window good?',
            before: 'Yes,',
            options: ['these', 'those'],
            correct: 'those',
            after: 'peaches look super fresh.',
          },
          {
            id: '005-s5',
            before: '(holding two tickets)',
            options: ['These', 'This'],
            correct: 'These',
            after: 'tickets are for Kyoto.',
          },
          {
            id: '005-s6',
            before: '(pointing at the far table)',
            options: ['That', 'Those'],
            correct: 'Those',
            after: 'bowls are handmade.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Make it 2 or more',
        instruction: 'Write the 2+ form of each word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: '1 peach -> 2',
          answer: 'peaches',
        },
        transformItems: [
          {
            id: '005-t1',
            cue: '1 box -> 3',
            accepted: ['boxes', 'three boxes', '3 boxes'],
            displayAnswer: 'boxes',
          },
          {
            id: '005-t2',
            cue: '1 berry -> 5',
            accepted: ['berries', 'five berries', '5 berries'],
            displayAnswer: 'berries',
          },
          {
            id: '005-t3',
            cue: '1 child -> 2',
            accepted: ['children', 'two children', '2 children'],
            displayAnswer: 'children',
          },
        ],
      },
    ],
    yourTurn: {
      id: '005-own',
      cue: 'Point to one thing close to you and 2+ things farther away in one short sentence.',
      example: 'This peach is ripe, and those peaches over there look fresh.',
      placeholder: 'This ... is ..., and those ... are ...',
      checkRule: {
        groups: [
          ['\\b(this|that)\\b'],
          ['\\b(these|those)\\b'],
        ],
        minWords: 5,
        hint: 'Use one singular pointer (this/that) and one plural pointer (these/those) in your sentence.',
        success: 'Nicely done! Your near/far and 1/2+ pointers match up cleanly.',
      },
    },
  },

  /* ========================================================================
   * 006: Mine, yours, hers, and theirs
   * ====================================================================== */
  {
    id: '006',
    number: 6,
    sectionId: 1,
    stage: 1,
    title: 'Mine, yours, hers, and theirs',
    subtitle: 'Use my / your / her / their before the thing.',
    patternPreview: 'my bag -> mine',
    coverLeft: 'assets/grammar/ch-006-a.jpg',
    coverRight: 'assets/grammar/ch-006-b.jpg',
    searchTerms:
      "006 6 mine, yours, hers, and theirs my bag -> mine 1. use my / your / her / their before the thing. 2. use mine / yours / hers / ours / theirs alone so you don't repeat the thing.",
    colorKey: {
      aLabel: 'Before the thing (my / her)',
      bLabel: 'Stands alone (mine / hers)',
    },
    points: [
      {
        number: 1,
        title: 'Use my, your, her, or their before the thing',
        explain: 'When you say the thing itself, put my, your, his, her, our, or their right before it.',
        heroes: [
          {
            parts: [
              { text: 'This is ' },
              { text: 'my', tone: 'a', arrow: 'before umbrella', align: 'right' },
              { text: ' clear umbrella.' },
            ],
          },
          {
            parts: [
              { text: 'That yellow one is ' },
              { text: 'her', tone: 'a', arrow: 'before umbrella', align: 'left' },
              { text: ' umbrella.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-006-a.jpg',
          alt: 'Woman holding her clear umbrella outside a cozy cafe next to an umbrella stand',
          tone: 'a',
        },
        build: {
          caption: 'Before a thing vs. standing alone',
          headers: [
            { label: 'Before a thing', tone: 'a' },
            { label: 'Stands alone', tone: 'b' },
          ],
          rows: [
            [{ text: 'my bag', tone: 'a' }, { text: 'mine', tone: 'b' }],
            [{ text: 'your umbrella', tone: 'a' }, { text: 'yours', tone: 'b' }],
            [{ text: 'his / her seat', tone: 'a' }, { text: 'his / hers', tone: 'b' }],
            [{ text: 'our / their bento', tone: 'a' }, { text: 'ours / theirs', tone: 'b' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'Is this ' }, { text: 'your', tone: 'a' }, { text: ' tote bag?' }] },
          { parts: [{ text: 'We left ' }, { text: 'our', tone: 'a' }, { text: ' umbrellas in the stand.' }] },
          { parts: [{ text: 'That is ' }, { text: 'their', tone: 'a' }, { text: ' table by the window.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wait, is this ' }, { text: 'your', tone: 'a' }, { text: ' clear umbrella?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes! ' }, { text: 'My', tone: 'a' }, { text: ' umbrella has a light wood handle.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Use mine, yours, hers, ours, theirs alone',
        explain: 'When everyone knows the thing, swap in mine, yours, his, hers, ours, or theirs so you do not repeat it.',
        heroes: [
          {
            parts: [
              { text: 'This clear umbrella is ' },
              { text: 'mine', tone: 'b', arrow: 'stands alone', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The yellow one is ' },
              { text: 'hers', tone: 'b', arrow: 'no apostrophe', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-006-b.jpg',
          alt: 'Woman holding a yellow umbrella beside an umbrella stand near a train station',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Never add an apostrophe (hers, yours, ours, theirs, never her\'s) and never say "my one" for "mine." His stays his in both spots because it already ends in -s.',
        },
        moreExamples: [
          { parts: [{ text: 'Is that iced coffee ' }, { text: 'yours', tone: 'b' }, { text: '?' }] },
          { parts: [{ text: 'The green bento is ' }, { text: 'his', tone: 'b' }, { text: ', and the red one is ' }, { text: 'mine', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'Our seats are 4A and 4B. Those two are ' }, { text: 'theirs', tone: 'b' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Whose yellow umbrella is by the station door?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "It's " }, { text: 'hers', tone: 'b' }, { text: '! And this clear one is ' }, { text: 'mine', tone: 'b' }, { text: '.' }],
          },
        ],
      },
    ],
    recap: [
      'Put my, your, his, her, our, or their right before a thing (my clear umbrella).',
      "Use mine, yours, his, hers, ours, or theirs alone so you do not repeat the thing (It's hers).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Before the thing or alone?',
        instruction: 'Tap the right word for each blank.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'That is',
          options: ['my', 'mine'],
          circled: 'my',
          after: 'backpack.',
        },
        slashItems: [
          {
            id: '006-s1',
            before: 'Please grab',
            options: ['your', 'yours'],
            correct: 'your',
            after: 'umbrella before we leave.',
          },
          {
            id: '006-s2',
            speakerA: 'Whose cup of matcha is this?',
            before: 'It is',
            options: ['my', 'mine'],
            correct: 'mine',
            after: '.',
          },
          {
            id: '006-s3',
            before: 'The yellow umbrella is',
            options: ['her', 'hers'],
            correct: 'hers',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Shorten without repeating the thing',
        instruction: 'Replace the underlined words with mine, yours, his, hers, ours, or theirs.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'This bag is',
          cue: 'my bag',
          answer: 'mine',
        },
        transformItems: [
          {
            id: '006-t1',
            before: 'Those seats are',
            cue: 'our seats',
            accepted: ['ours'],
            displayAnswer: 'ours',
          },
          {
            id: '006-t2',
            before: 'That umbrella is',
            cue: 'her umbrella',
            accepted: ['hers'],
            displayAnswer: 'hers',
          },
          {
            id: '006-t3',
            before: 'These bikes are',
            cue: 'their bikes',
            accepted: ['theirs'],
            displayAnswer: 'theirs',
          },
        ],
      },
    ],
    yourTurn: {
      id: '006-own',
      cue: 'Write one sentence comparing something that is yours with something that belongs to someone else.',
      example: 'This clear umbrella is mine, and the yellow one is hers.',
      placeholder: 'This ... is mine, and that ... is ...',
      checkRule: {
        groups: [['\\b(mine|yours|his|hers|ours|theirs)\\b']],
        minWords: 4,
        hint: 'Use a stand-alone word like mine, yours, his, hers, ours, or theirs without repeating the thing.',
        success: 'Smooth! No repeated words and zero extra apostrophes.',
      },
    },
  },

  /* ========================================================================
   * 007: Talking about jobs
   * ====================================================================== */
  {
    id: '007',
    number: 7,
    sectionId: 1,
    stage: 1,
    title: 'Talking about jobs',
    subtitle: 'Put a / an before one job, drop it for plurals (an engineer, nurses).',
    patternPreview: 'a / an + job, work in / on / with',
    coverLeft: 'assets/grammar/ch-007-a.jpg',
    coverRight: 'assets/grammar/ch-007-b.jpg',
    searchTerms:
      '007 7 talking about jobs a / an + job, work in / on / with 1. put a / an before one job, drop it for plurals (an engineer, nurses). 2. work in buildings, work on open sites, plus inside / outside. 3. work with people or',
    colorKey: {
      aLabel: 'a / an + job',
      bLabel: 'work in / on / with',
    },
    points: [
      {
        number: 1,
        title: 'Put a or an before one job',
        explain: 'Always put a or an before one job. Drop it when talking about 2+ people.',
        heroes: [
          {
            parts: [
              { text: 'Haruka is ' },
              { text: 'an engineer', tone: 'a', arrow: 'vowel sound -> an', align: 'right' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ken is ' },
              { text: 'a chef', tone: 'a', arrow: 'keep a', align: 'right' },
              { text: ', and his sisters are ' },
              { text: 'nurses', tone: 'a', arrow: '2+ -> no a', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-007-a.jpg',
          alt: 'Haruka working with a laptop and sketches at a bright Tokyo startup desk',
          tone: 'a',
        },
        build: {
          caption: 'How to talk about work cleanly',
          headers: [
            { label: 'Pattern', tone: 'a' },
            { label: 'When to use it' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [{ text: 'a / an + job', tone: 'a' }, { text: 'One person' }, { text: 'an engineer, a teacher', tone: 'b' }],
            [{ text: 'work in', tone: 'b' }, { text: 'Inside a building' }, { text: 'work in an office / a hospital', tone: 'b' }],
            [{ text: 'work on', tone: 'b' }, { text: 'Open land or site' }, { text: 'work on a farm / a site', tone: 'b' }],
            [{ text: 'work with', tone: 'b' }, { text: 'People or tools' }, { text: 'work with designers / kids', tone: 'b' }],
          ],
        },
        memo: {
          label: 'Note',
          text: "Never drop a or an before one job (I'm a nurse). Pick a/an by spoken sound, not spelling (an hour, a university). A job is counted, while work is not.",
        },
        moreExamples: [
          { parts: [{ text: 'I am ' }, { text: 'a barista', tone: 'a' }, { text: ' in Shimokitazawa.' }] },
          { parts: [{ text: 'Sora is ' }, { text: 'an artist', tone: 'a' }, { text: ' in Kyoto.' }] },
          { parts: [{ text: 'My parents are ' }, { text: 'teachers', tone: 'a' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What do you do, Haruka?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "I'm " }, { text: 'an engineer', tone: 'a' }, { text: ' at a small startup.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Work in buildings, work on open sites',
        explain: 'Use work in for closed places like offices or cafes, and work on for open sites like farms.',
        heroes: [
          {
            parts: [
              { text: 'She works ' },
              { text: 'in an office', tone: 'b', arrow: 'inside building', align: 'right' },
              { text: ' in Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'My uncle works ' },
              { text: 'on a farm', tone: 'b', arrow: 'open outdoor site', align: 'right' },
              { text: ' ' },
              { text: 'outside', tone: 'b', arrow: 'no "in" here', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-007-b.jpg',
          alt: 'Two coworkers chatting in a sunny cafe and a farmer working outdoors in Hokkaido',
          tone: 'b',
        },
        moreExamples: [
          { parts: [{ text: 'Mina works ' }, { text: 'in a bakery', tone: 'b' }, { text: ' near the station.' }] },
          { parts: [{ text: 'He works ' }, { text: 'in a hospital', tone: 'b' }, { text: ' ' }, { text: 'inside', tone: 'b' }, { text: ' all day.' }] },
          { parts: [{ text: 'Taro works ' }, { text: 'on a construction site', tone: 'b' }, { text: ' in Osaka.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you work ' }, { text: 'inside', tone: 'b' }, { text: ' or ' }, { text: 'outside', tone: 'b' }, { text: '?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'I work ' }, { text: 'in a cafe', tone: 'b' }, { text: ' near Tokyo Station.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Say who or what you work with',
        explain: 'Use work with right before the people, animals, or things in your job.',
        heroes: [
          {
            parts: [
              { text: 'Haruka works ' },
              { text: 'with designers', tone: 'b', arrow: 'people on team', align: 'right' },
              { text: ' every day.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi works ' },
              { text: 'with flowers', tone: 'b', arrow: 'things in job', align: 'right' },
              { text: ' at her shop.' },
            ],
          },
        ],
        moreExamples: [
          { parts: [{ text: 'Yuki works ' }, { text: 'with young kids', tone: 'b' }, { text: ' at a preschool.' }] },
          { parts: [{ text: 'Sam works ' }, { text: 'with computers', tone: 'b' }, { text: ' and audio gear.' }] },
          { parts: [{ text: 'I love my ' }, { text: 'job', tone: 'a' }, { text: ' because I work ' }, { text: 'with kind people', tone: 'b' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Who do you work ' }, { text: 'with', tone: 'b' }, { text: '?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'I work ' }, { text: 'with designers', tone: 'b' }, { text: ' and writers.' }],
          },
        ],
      },
    ],
    recap: [
      'Put a or an before one job (an engineer), and drop it for 2+ people (nurses).',
      'Say work in for indoor places (in an office) and work on for open sites (on a farm).',
      'Use work with before the people, animals, or things you deal with (work with designers).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'a, an, or nothing?',
        instruction: 'Tap the right choice for each job.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Haruka is',
          options: ['a', 'an'],
          circled: 'an',
          after: 'engineer.',
        },
        slashItems: [
          {
            id: '007-s1',
            before: 'My sister is',
            options: ['a', 'an', '(nothing)'],
            correct: 'a',
            after: 'nurse.',
          },
          {
            id: '007-s2',
            before: 'Ken and Ren are',
            options: ['a', 'an', '(nothing)'],
            correct: '(nothing)',
            after: 'chefs in Osaka.',
          },
          {
            id: '007-s3',
            before: 'Sora is',
            options: ['a', 'an'],
            correct: 'an',
            after: 'architect.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Work in or work on',
        instruction: 'Tap in or on to match each workplace.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'She works',
          options: ['in', 'on'],
          circled: 'in',
          after: 'an office.',
        },
        slashItems: [
          {
            id: '007-s4',
            before: 'My grandfather works',
            options: ['in', 'on'],
            correct: 'on',
            after: 'a rice farm.',
          },
          {
            id: '007-s5',
            before: 'Maya works',
            options: ['in', 'on'],
            correct: 'in',
            after: 'a bookstore in Kyoto.',
          },
          {
            id: '007-s6',
            before: 'He works',
            options: ['in', 'on'],
            correct: 'on',
            after: 'a building site outside.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Build a work sentence',
        instruction: 'Turn each cue into a short sentence with a/an or work with.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'She /',
          cue: 'designer',
          answer: 'is a designer',
        },
        transformItems: [
          {
            id: '007-t1',
            before: 'He /',
            cue: 'engineer',
            accepted: ['is an engineer', "he's an engineer"],
            displayAnswer: 'is an engineer',
          },
          {
            id: '007-t2',
            before: 'I work /',
            cue: 'kids',
            accepted: ['with kids', 'work with kids'],
            displayAnswer: 'with kids',
          },
          {
            id: '007-t3',
            before: 'They /',
            cue: 'doctors',
            accepted: ['are doctors', "they're doctors"],
            displayAnswer: 'are doctors',
          },
        ],
      },
    ],
    yourTurn: {
      id: '007-own',
      cue: 'Say what your job is (or a friend\'s job) and where or who you work with.',
      example: "I'm a designer, and I work in an office with engineers.",
      placeholder: "I'm a/an ..., and I work in/with ...",
      checkRule: {
        groups: [
          ['\\b(a|an)\\s+[a-z]+'],
          ['\\bwork(s)?\\s+(in|on|with|inside|outside|at|from)\\b'],
        ],
        minWords: 5,
        hint: 'Include a / an + a job and add work in, work on, or work with.',
        success: 'Crystal clear! Great job keeping a / an and the right workplace word.',
      },
    },
  },

  /* ========================================================================
   * 008: Telling the time
   * ====================================================================== */
  {
    id: '008',
    number: 8,
    sectionId: 1,
    stage: 1,
    title: 'Telling the time',
    subtitle: "Ask What time is it? and start replies with It's.",
    patternPreview: "It's 7:45, a quarter to eight",
    coverLeft: 'assets/grammar/ch-008-a.jpg',
    coverRight: 'assets/grammar/ch-008-b.jpg',
    searchTerms:
      "008 8 telling the time it's 7:45, a quarter to eight 1. ask what time is it? and start replies with it's. 2. number style (seven forty-five) plus 24-hour train boards (18:30). 3. clock-face style (a quarter after ",
    colorKey: {
      aLabel: "Question & It's",
      bLabel: 'Time phrase',
    },
    points: [
      {
        number: 1,
        title: "Ask What time is it? and reply with It's",
        explain: "Ask What time is it? Always start your answer with It's.",
        heroes: [
          {
            parts: [
              { text: 'What time is it?', tone: 'a', arrow: 'everyday question', align: 'right' },
            ],
          },
          {
            parts: [
              { text: "It's", tone: 'a', arrow: 'not "Now is"', align: 'right' },
              { text: ' ' },
              { text: "eight o'clock", tone: 'b', arrow: 'exact hour only', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-008-a.jpg',
          alt: 'Ken checking his wristwatch under a bright train station clock',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: "Always start with It's (never \"Now is 8:00\"). Only use o'clock on the exact hour, never after minutes (8:30 o'clock is wrong).",
        },
        moreExamples: [
          { parts: [{ text: "It's", tone: 'a' }, { text: ' ' }, { text: "seven o'clock", tone: 'b' }, { text: ' in the morning.' }] },
          { parts: [{ text: "It's", tone: 'a' }, { text: ' ' }, { text: 'noon', tone: 'b' }, { text: '. Time for lunch!' }] },
          { parts: [{ text: "It's", tone: 'a' }, { text: ' ' }, { text: 'midnight', tone: 'b' }, { text: ', and the last train is gone.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Excuse me, ' }, { text: 'what time is it', tone: 'a' }, { text: '?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "It's", tone: 'a' }, { text: ' ' }, { text: "nine o'clock", tone: 'b' }, { text: '.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Read numbers simply (plus train boards)',
        explain: 'Read the hour, then the minutes. For 24-hour train signs like 18:30, say six thirty p.m.',
        heroes: [
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'seven forty-five', tone: 'b', arrow: 'hour + minutes', align: 'right' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: 'The Shinkansen leaves at ' },
              { text: 'six thirty p.m.', tone: 'b', arrow: '18:30 on board', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-008-b.jpg',
          alt: 'Digital Shinkansen departure board glowing 18:30 at Tokyo Station',
          tone: 'b',
        },
        build: {
          caption: 'Two easy ways to say the same time',
          headers: [
            { label: 'Clock' },
            { label: 'Number style', tone: 'b' },
            { label: 'Clock-face style', tone: 'a' },
          ],
          rows: [
            [{ text: '7:05' }, { text: 'seven oh-five', tone: 'b' }, { text: 'five after seven', tone: 'a' }],
            [{ text: '7:15' }, { text: 'seven fifteen', tone: 'b' }, { text: 'a quarter after seven', tone: 'a' }],
            [{ text: '7:30' }, { text: 'seven thirty', tone: 'b' }, { text: 'half past seven', tone: 'a' }],
            [{ text: '7:45' }, { text: 'seven forty-five', tone: 'b' }, { text: 'a quarter to eight', tone: 'a' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, say "oh" for zero in single-digit minutes (8:05 sounds like "eight oh-five"). Most speakers use 12-hour times with a.m. or p.m.',
        },
        moreExamples: [
          { parts: [{ text: "It's", tone: 'a' }, { text: ' ' }, { text: 'eight oh-five', tone: 'b' }, { text: ' (8:05).' }] },
          { parts: [{ text: 'My meeting starts at ' }, { text: 'two thirty', tone: 'b' }, { text: ' (14:30).' }] },
          { parts: [{ text: 'The store closes at ' }, { text: 'nine fifty', tone: 'b' }, { text: ' (21:50).' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'The board says 18:30. When does our train leave?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'At ' }, { text: 'six thirty p.m.', tone: 'b' }, { text: ' We still have ten minutes.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Clock-face style: a quarter after and a quarter to',
        explain: 'Use a quarter after for :15, and a quarter to (+ next hour) for :45.',
        heroes: [
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'a quarter after seven', tone: 'b', arrow: '7:15', align: 'right' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'a quarter to eight', tone: 'b', arrow: '15 min before 8', align: 'right' },
              { text: '!' },
            ],
          },
        ],
        moreExamples: [
          { parts: [{ text: "It's", tone: 'a' }, { text: ' ' }, { text: 'ten after nine', tone: 'b' }, { text: ' (9:10).' }] },
          { parts: [{ text: 'The bus comes at ' }, { text: 'half past six', tone: 'b' }, { text: ' (6:30).' }] },
          { parts: [{ text: 'Hurry, ' }, { text: "it's", tone: 'a' }, { text: ' ' }, { text: 'five to ten', tone: 'b' }, { text: ' (9:55)!' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What time is it', tone: 'a' }, { text: '?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "It's", tone: 'a' }, { text: ' ' }, { text: 'a quarter to eight', tone: 'b' }, { text: '. Let us grab our bags!' }],
          },
        ],
      },
    ],
    recap: [
      "Ask What time is it? and always start your reply with It's (It's eight o'clock).",
      'Read the hour then minutes simply, and turn 24-hour signs into a.m. or p.m. (six thirty p.m.).',
      'Use a quarter after for :15 and a quarter to + the next hour for :45.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Start with It's",
        instruction: 'Tap the natural way to ask and tell the time.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ["It's", 'Now is'],
          circled: "It's",
          after: "ten o'clock.",
        },
        slashItems: [
          {
            id: '008-s1',
            speakerA: 'What time is it?',
            before: '',
            options: ["It's", 'Now is'],
            correct: "It's",
            after: 'seven thirty.',
          },
          {
            id: '008-s2',
            before: 'The cafe opens at',
            options: ["eight o'clock", "eight thirty o'clock"],
            correct: "eight o'clock",
            after: '.',
          },
          {
            id: '008-s3',
            before: 'Excuse me,',
            options: ['what time is it?', 'what is the time now?'],
            correct: 'what time is it?',
            after: '',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Write the time in words',
        instruction: 'Write each digital time in simple number style.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: '7:45',
          answer: 'seven forty-five',
        },
        transformItems: [
          {
            id: '008-t1',
            cue: '8:15',
            accepted: ['eight fifteen', 'a quarter after eight', 'quarter after eight', 'a quarter past eight'],
            displayAnswer: 'eight fifteen',
          },
          {
            id: '008-t2',
            cue: '6:30',
            accepted: ['six thirty', 'half past six'],
            displayAnswer: 'six thirty',
          },
          {
            id: '008-t3',
            cue: '18:30 (train board)',
            accepted: ['six thirty', 'six thirty pm', 'six thirty p.m.', '6:30 pm', '6:30 p.m.'],
            displayAnswer: 'six thirty p.m.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'After or to?',
        instruction: 'Tap the right clock-face phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '7:15 =',
          options: ['a quarter after seven', 'a quarter to seven'],
          circled: 'a quarter after seven',
          after: '',
        },
        slashItems: [
          {
            id: '008-s4',
            before: '7:45 = a quarter',
            options: ['to eight', 'after eight'],
            correct: 'to eight',
            after: '.',
          },
          {
            id: '008-s5',
            before: '9:15 = a quarter',
            options: ['after nine', 'to nine'],
            correct: 'after nine',
            after: '.',
          },
          {
            id: '008-s6',
            before: '10:50 = ten',
            options: ['to eleven', 'after eleven'],
            correct: 'to eleven',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '008-own',
      cue: "Look at the clock right now and write the time starting with It's.",
      example: "It's seven forty-five, a quarter to eight.",
      placeholder: "It's ...",
      checkRule: {
        groups: [
          ["\\b(it's|it is)\\b"],
          ["\\b(o'clock|quarter|half|noon|midnight|thirty|fifteen|forty|fifty|twenty|ten|five|\\d{1,2}:\\d{2})\\b"],
        ],
        minWords: 4,
        hint: "Start with It's and write a time (like It's seven thirty in the evening).",
        success: "Awesome! Starting with It's sounds crisp and natural.",
      },
    },
  },

  /* ========================================================================
   * 009: Everyday routines: I work vs. she works
   * ====================================================================== */
  {
    id: '009',
    number: 9,
    sectionId: 1,
    stage: 1,
    title: 'Everyday routines: I work vs. she works',
    subtitle: 'Plain doing word for I, you, we, they.',
    patternPreview: 'plain vs. +s / +es',
    coverLeft: 'assets/grammar/ch-009-a.jpg',
    coverRight: 'assets/grammar/ch-009-b.jpg',
    searchTerms:
      '009 9 everyday routines: i work vs. she works plain vs. +s / +es 1. plain doing word for i, you, we, they. 2. add -s for he, she, it, or any single person/thing. 3. add -es after -sh, -ch, -o, -ss, -x, -z (finishes, watches, ',
    colorKey: {
      aLabel: 'Plain word (I / you / we / they)',
      bLabel: '+s / +es (he / she / it)',
    },
    points: [
      {
        number: 1,
        title: 'Keep the doing word plain for I, you, we, they',
        explain: 'For daily habits with I, you, we, or they, use the plain doing word with no ending.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'finish', tone: 'a', arrow: 'plain word', align: 'right' },
              { text: ' work at six.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'drink', tone: 'a', arrow: 'no -s here', align: 'right' },
              { text: ' coffee before the train.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-009-a.jpg',
          alt: 'Ken packing up his laptop at six o clock in a warm office',
          tone: 'a',
        },
        build: {
          caption: 'Plain form vs. +s / +es',
          headers: [
            { label: 'I / you / we / they', tone: 'a' },
            { label: 'he / she / it', tone: 'b' },
            { label: 'Ending rule' },
          ],
          rows: [
            [{ text: 'work / leave', tone: 'a' }, { text: 'works / leaves', tone: 'b' }, { text: 'Add -s' }],
            [{ text: 'finish / watch', tone: 'a' }, { text: 'finishes / watches', tone: 'b' }, { text: 'Add -es (-sh, -ch)' }],
            [{ text: 'go / do', tone: 'a' }, { text: 'goes / does', tone: 'b' }, { text: 'Add -es (-o)' }],
            [{ text: 'study', tone: 'a' }, { text: 'studies', tone: 'b' }, { text: 'Swap -y for -ies' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'I ' }, { text: 'walk', tone: 'a' }, { text: ' to the station every morning.' }] },
          { parts: [{ text: 'You ' }, { text: 'make', tone: 'a' }, { text: ' great curry.' }] },
          { parts: [{ text: 'They ' }, { text: 'eat', tone: 'a' }, { text: ' ramen on Fridays.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What time do you ' }, { text: 'start', tone: 'a' }, { text: ' work?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'I ' }, { text: 'start', tone: 'a' }, { text: ' at nine and ' }, { text: 'finish', tone: 'a' }, { text: ' at six.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Add -s for he, she, it, or one thing',
        explain: 'When the person or thing is singular (he, she, it, Ken, the train), add -s.',
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'works', tone: 'b', arrow: 'she -> +s', align: 'right' },
              { text: ' near Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'The train ' },
              { text: 'leaves', tone: 'b', arrow: '1 thing -> +s', align: 'right' },
              { text: ' at 8:05.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-009-b.jpg',
          alt: 'Yuki leaving her bright Tokyo office at seven as evening lights glow',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'One thing still takes -s (The train leaves at 8:05). Listen for three ending sounds: /s/ (works), /z/ (leaves), and /iz/ (finishes).',
        },
        moreExamples: [
          { parts: [{ text: 'Ken ' }, { text: 'drinks', tone: 'b' }, { text: ' iced coffee every morning.' }] },
          { parts: [{ text: 'The bakery ' }, { text: 'opens', tone: 'b' }, { text: ' at seven.' }] },
          { parts: [{ text: 'She ' }, { text: 'reads', tone: 'b' }, { text: ' on the subway.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When does the express train leave?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'It ' }, { text: 'leaves', tone: 'b' }, { text: ' at 8:05 from track two.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Add -es after -sh, -ch, -o, -ss, -x, -z',
        explain: 'Add -es when a doing word ends in -sh, -ch, -o, -ss, -x, or -z.',
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'finishes', tone: 'b', arrow: '-sh -> +es', align: 'right' },
              { text: ' work at seven.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'watches', tone: 'b', arrow: '-ch -> +es', align: 'right' },
              { text: ' anime and ' },
              { text: 'goes', tone: 'b', arrow: '-o -> +es', pos: 'top' },
              { text: ' to bed early.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Watch out in speech: goes sounds like "goze," but does sounds like "duz." Words ending in a consonant + y flip to -ies (study -> studies).',
        },
        moreExamples: [
          { parts: [{ text: 'Hana ' }, { text: 'washes', tone: 'b' }, { text: ' the rice before dinner.' }] },
          { parts: [{ text: 'Taro ' }, { text: 'fixes', tone: 'b' }, { text: ' bikes on weekends.' }] },
          { parts: [{ text: 'Aoi ' }, { text: 'goes', tone: 'b' }, { text: ' to yoga after work.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When do you and Yuki get home?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'I ' }, { text: 'finish', tone: 'a' }, { text: ' at six, and Yuki ' }, { text: 'finishes', tone: 'b' }, { text: ' at seven.' }],
          },
        ],
      },
    ],
    recap: [
      'Keep the doing word plain for I, you, we, and they (I work, We drink coffee).',
      'Add -s for he, she, it, or one thing (Yuki works, The train leaves at 8:05).',
      'Add -es after -sh, -ch, -o, -ss, -x, or -z (finishes, watches, goes).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Plain word or +s?',
        instruction: 'Tap the right form to match the person.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ['work', 'works'],
          circled: 'work',
          after: 'in Tokyo.',
        },
        slashItems: [
          {
            id: '009-s1',
            before: 'We',
            options: ['take', 'takes'],
            correct: 'take',
            after: 'the Yamanote Line.',
          },
          {
            id: '009-s2',
            before: 'Ken',
            options: ['eat', 'eats'],
            correct: 'eats',
            after: 'bento at his desk.',
          },
          {
            id: '009-s3',
            before: 'They',
            options: ['live', 'lives'],
            correct: 'live',
            after: 'near Ueno Park.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Single person or thing',
        instruction: 'Tap the right form for he, she, or one thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The train',
          options: ['leave', 'leaves'],
          circled: 'leaves',
          after: 'at 8:05.',
        },
        slashItems: [
          {
            id: '009-s4',
            before: 'This matcha cafe',
            options: ['open', 'opens'],
            correct: 'opens',
            after: 'at ten.',
          },
          {
            id: '009-s5',
            before: 'Haruka',
            options: ['walk', 'walks'],
            correct: 'walks',
            after: 'along the river.',
          },
          {
            id: '009-s6',
            before: 'The last bus',
            options: ['stop', 'stops'],
            correct: 'stops',
            after: 'outside the station.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Add -s or -es for she / he',
        instruction: 'Change each doing word to match Yuki or Ren.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Yuki:',
          cue: 'finish',
          answer: 'finishes',
        },
        transformItems: [
          {
            id: '009-t1',
            before: 'Ren:',
            cue: 'watch',
            accepted: ['watches'],
            displayAnswer: 'watches',
          },
          {
            id: '009-t2',
            before: 'Yuki:',
            cue: 'go',
            accepted: ['goes'],
            displayAnswer: 'goes',
          },
          {
            id: '009-t3',
            before: 'Taro:',
            cue: 'fix',
            accepted: ['fixes'],
            displayAnswer: 'fixes',
          },
        ],
      },
    ],
    yourTurn: {
      id: '009-own',
      cue: 'Compare one of your daily routines (I ...) with a friend or family member (he / she ...).',
      example: 'I finish work at six, and Yuki finishes at seven.',
      placeholder: 'I ..., and my friend ...',
      checkRule: {
        groups: [
          ['\\bi\\s+[a-z]+'],
          ['\\b(he|she|my\\s+[a-z]+|[A-Z][a-z]+)\\s+[a-z]+(s|es)\\b'],
        ],
        minWords: 6,
        hint: 'Write one part with I + plain word and a second part with he / she / a name + -s or -es.',
        success: 'Nice contrast! Your plain word and +s/+es ending both click.',
      },
    },
  },

  /* ========================================================================
   * 010: Days, times, and how often
   * ====================================================================== */
  {
    id: '010',
    number: 10,
    sectionId: 1,
    stage: 1,
    title: 'Days, times, and how often',
    subtitle: 'at for clock times, on for days (on Mondays, on the weekend).',
    patternPreview: 'at, on, from...to, twice a week',
    coverLeft: 'assets/grammar/ch-010-a.jpg',
    coverRight: 'assets/grammar/ch-010-b.jpg',
    searchTerms:
      '010 10 days, times, and how often at, on, from...to, twice a week 1. at for clock times, on for days (on mondays, on the weekend). 2. weekly span with from ... to .... 3. put every day / once a week / twice a week at the end.',
    colorKey: {
      aLabel: 'at / on / from...to',
      bLabel: 'How often (at the end)',
    },
    points: [
      {
        number: 1,
        title: 'at for clock times, on for days',
        explain: 'Use at before exact clock times. Use on before days and the weekend.',
        heroes: [
          {
            parts: [
              { text: 'I wake up ' },
              { text: 'at', tone: 'a', arrow: 'clock time', align: 'right' },
              { text: ' 7:00 ' },
              { text: 'on', tone: 'a', arrow: 'day of week', pos: 'top' },
              { text: ' Mondays.' },
            ],
          },
          {
            parts: [
              { text: 'We relax ' },
              { text: 'on the weekend', tone: 'a', arrow: 'US style', align: 'right' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-010-a.jpg',
          alt: 'Wall calendar and wristwatch beside a warm cup of coffee on a wooden desk',
          tone: 'a',
        },
        build: {
          caption: 'Small time words at a glance',
          headers: [
            { label: 'Word', tone: 'a' },
            { label: 'Use it with' },
            { label: 'Example' },
          ],
          rows: [
            [{ text: 'at', tone: 'a' }, { text: 'Clock times' }, { text: 'at 7:30, at noon' }],
            [{ text: 'on', tone: 'a' }, { text: 'Days & weekends' }, { text: 'on Mondays, on the weekend' }],
            [{ text: 'from ... to ...', tone: 'a' }, { text: 'Start to finish' }, { text: 'from Monday to Friday' }],
            [{ text: 'every / once / twice', tone: 'b' }, { text: 'End of sentence' }, { text: 'every day, twice a week' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Picture a zoom lens: at pinpoints a clock time (at 7:00), on lands on a day (on Mondays), and in holds bigger blocks (in the morning).',
        },
        moreExamples: [
          { parts: [{ text: 'The store opens ' }, { text: 'at', tone: 'a' }, { text: ' ten.' }] },
          { parts: [{ text: 'Mina takes piano lessons ' }, { text: 'on', tone: 'a' }, { text: ' Wednesdays.' }] },
          { parts: [{ text: 'Ken visits Kyoto ' }, { text: 'on', tone: 'a' }, { text: ' the weekend.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When do you play tennis?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'I play ' }, { text: 'on', tone: 'a' }, { text: ' Saturdays ' }, { text: 'at', tone: 'a' }, { text: ' nine.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Show a span with from ... to ...',
        explain: 'Use from before the start day or time, and to before the end.',
        heroes: [
          {
            parts: [
              { text: 'I work ' },
              { text: 'from', tone: 'a', arrow: 'start', align: 'right' },
              { text: ' Monday ' },
              { text: 'to', tone: 'a', arrow: 'finish', pos: 'top' },
              { text: ' Friday.' },
            ],
          },
          {
            parts: [
              { text: 'The ramen shop is open ' },
              { text: 'from 11 to 9', tone: 'a', arrow: 'opening hours', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-010-b.jpg',
          alt: 'Ken jogging into a neighborhood gym with a water bottle after work',
          tone: 'b',
        },
        moreExamples: [
          { parts: [{ text: 'She studies ' }, { text: 'from', tone: 'a' }, { text: ' eight ' }, { text: 'to', tone: 'a' }, { text: ' ten.' }] },
          { parts: [{ text: 'Our cafe serves lunch ' }, { text: 'from', tone: 'a' }, { text: ' 11:30 ' }, { text: 'to', tone: 'a' }, { text: ' 2:30.' }] },
          { parts: [{ text: 'The museum is open ' }, { text: 'from', tone: 'a' }, { text: ' Tuesday ' }, { text: 'to', tone: 'a' }, { text: ' Sunday.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What are your work hours?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'I work ' }, { text: 'from', tone: 'a' }, { text: ' nine ' }, { text: 'to', tone: 'a' }, { text: ' six, ' }, { text: 'from', tone: 'a' }, { text: ' Monday ' }, { text: 'to', tone: 'a' }, { text: ' Friday.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Put every day, once, and twice at the end',
        explain: 'Place every day, once a week, or twice a week at the end of your sentence.',
        heroes: [
          {
            parts: [
              { text: 'I go to the gym ' },
              { text: 'twice a week', tone: 'b', arrow: 'not "two times"', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki calls her mom ' },
              { text: 'once a week', tone: 'b', arrow: 'at the end', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Say once and twice (not "one time / two times"). Drop on before every day (every day, not on every day). US English says on the weekend.',
        },
        moreExamples: [
          { parts: [{ text: 'Ren drinks green tea ' }, { text: 'every day', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'We clean the kitchen ' }, { text: 'once a week', tone: 'b' }, { text: '.' }] },
          { parts: [{ text: 'Aoi visits her parents ' }, { text: 'twice a month', tone: 'b' }, { text: '.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How often do you go to the gym?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'I go ' }, { text: 'twice a week', tone: 'b' }, { text: ', and I stretch ' }, { text: 'every morning', tone: 'b' }, { text: '.' }],
          },
        ],
      },
    ],
    recap: [
      'Use at for clock times (at 7:00) and on for days or the weekend (on Mondays).',
      'Show a time or day range with from ... to ... (from Monday to Friday).',
      'Put every day, once a week, or twice a week at the end (go to the gym twice a week).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'at or on?',
        instruction: 'Tap the right small word for each time or day.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The train arrives',
          options: ['at', 'on'],
          circled: 'at',
          after: '8:10.',
        },
        slashItems: [
          {
            id: '010-s1',
            before: 'I have English class',
            options: ['at', 'on'],
            correct: 'on',
            after: 'Tuesdays.',
          },
          {
            id: '010-s2',
            before: 'Hana eats lunch',
            options: ['at', 'on'],
            correct: 'at',
            after: 'noon.',
          },
          {
            id: '010-s3',
            before: 'We hike Mount Takao',
            options: ['at', 'on'],
            correct: 'on',
            after: 'the weekend.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build the span',
        instruction: 'Write each span using from ... to ....',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Monday / Friday',
          answer: 'from Monday to Friday',
        },
        transformItems: [
          {
            id: '010-t1',
            cue: '9:00 / 5:00',
            accepted: ['from 9:00 to 5:00', 'from nine to five', 'from 9 to 5'],
            displayAnswer: 'from 9:00 to 5:00',
          },
          {
            id: '010-t2',
            cue: 'Tuesday / Saturday',
            accepted: ['from Tuesday to Saturday'],
            displayAnswer: 'from Tuesday to Saturday',
          },
          {
            id: '010-t3',
            cue: '11 / 3',
            accepted: ['from 11 to 3', 'from eleven to three'],
            displayAnswer: 'from 11 to 3',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'How often?',
        instruction: 'Tap the natural phrase for each sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I run',
          options: ['twice a week', 'two times a week'],
          circled: 'twice a week',
          after: '.',
        },
        slashItems: [
          {
            id: '010-s4',
            before: 'Ken buys rice balls',
            options: ['every day', 'on every day'],
            correct: 'every day',
            after: '.',
          },
          {
            id: '010-s5',
            before: 'We eat ramen',
            options: ['once a week', 'one time a week'],
            correct: 'once a week',
            after: '.',
          },
          {
            id: '010-s6',
            before: 'She takes yoga class',
            options: ['twice a week', 'two time a week'],
            correct: 'twice a week',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '010-own',
      cue: 'Write one sentence about your weekly schedule using at, on, from...to, or once/twice a week.',
      example: 'I work from Monday to Friday, and I go to the gym twice a week.',
      placeholder: 'I ... on ..., and I ... twice a week.',
      checkRule: {
        groups: [
          ['\\b(at|on|from)\\b'],
          ['\\b(every\\s+\\w+|once\\s+a\\s+\\w+|twice\\s+a\\s+\\w+|to\\s+(monday|tuesday|wednesday|thursday|friday|saturday|sunday|\\d+))\\b'],
        ],
        minWords: 5,
        hint: 'Mix a time word (at, on, or from...to) with how often (every day, once a week, or twice a week).',
        success: 'Super clean schedule! Your time words are right on target.',
      },
    },
  },

  /* ========================================================================
   * 011: Saying "not" with am, is, are
   * ====================================================================== */
  {
    id: '011',
    number: 11,
    sectionId: 1,
    stage: 1,
    title: 'Saying "not" with am, is, are',
    subtitle: 'Add not right after am, is, are.',
    patternPreview: "I'm not, isn't, aren't",
    coverLeft: 'assets/grammar/ch-011-a.jpg',
    coverRight: 'assets/grammar/ch-011-b.jpg',
    searchTerms:
      '011 11 saying "not" with am, is, are i\'m not, isn\'t, aren\'t 1. add not right after am, is, are. 2. shorten i am not to i\'m not only (never amn\'t). 3. either short form for the rest (she\'s not / she isn\'t, they\'re not / t',
    colorKey: {
      aLabel: 'Full form (am/is/are not)',
      bLabel: "Short form (I'm not / isn't / aren't)",
    },
    points: [
      {
        number: 1,
        title: 'Add not right after am, is, or are',
        explain: 'To say "no" with am, is, or are, just drop not right after it.',
        heroes: [
          {
            parts: [
              { text: 'This cafe ' },
              { text: 'is not', tone: 'a', arrow: 'not right after is', align: 'right' },
              { text: ' open on Tuesdays.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'are not', tone: 'a', arrow: 'not right after are', align: 'right' },
              { text: ' late for the train.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-011-a.jpg',
          alt: 'Ken in a coffee apron holding a latte, smiling inside a cozy cafe',
          tone: 'a',
        },
        build: {
          caption: 'Full and short "not" forms',
          headers: [
            { label: 'Full form', tone: 'a' },
            { label: 'Short way 1', tone: 'b' },
            { label: 'Short way 2', tone: 'b' },
          ],
          rows: [
            [{ text: 'I am not', tone: 'a' }, { text: "I'm not", tone: 'b' }, { text: '(only one way)' }],
            [{ text: 'she is not', tone: 'a' }, { text: "she's not", tone: 'b' }, { text: "she isn't", tone: 'b' }],
            [{ text: 'it is not', tone: 'a' }, { text: "it's not", tone: 'b' }, { text: "it isn't", tone: 'b' }],
            [{ text: 'they are not', tone: 'a' }, { text: "they're not", tone: 'b' }, { text: "they aren't", tone: 'b' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'The water ' }, { text: 'is not', tone: 'a' }, { text: ' hot yet.' }] },
          { parts: [{ text: 'I ' }, { text: 'am not', tone: 'a' }, { text: ' tired today.' }] },
          { parts: [{ text: 'Those seats ' }, { text: 'are not', tone: 'a' }, { text: ' free.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is the ramen shop open right now?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'No, it ' }, { text: 'is not', tone: 'a' }, { text: ' open until eleven.' }],
          },
        ],
      },
      {
        number: 2,
        title: "Shorten I am not to I'm not only",
        explain: "For I am not, there is just one short form: I'm not. Never join am and not.",
        heroes: [
          {
            parts: [
              { text: "I'm a barista. " },
              { text: "I'm not", tone: 'b', arrow: "never amn't", align: 'left' },
              { text: ' a chef.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-011-b.jpg',
          alt: 'Quiet neighborhood cafe door showing a Closed Tuesday sign in the morning sun',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Keep a / an before one job or thing ("I\'m not a teacher") and keep -s for 2+ ("They aren\'t doctors").',
        },
        moreExamples: [
          { parts: [{ text: "I'm not", tone: 'b' }, { text: ' from Tokyo. I am from Sendai.' }] },
          { parts: [{ text: "I'm not", tone: 'b' }, { text: ' hungry yet.' }] },
          { parts: [{ text: "I'm not", tone: 'b' }, { text: ' a student anymore.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you a chef here?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "No, " }, { text: "I'm not", tone: 'b' }, { text: ' a chef. I make the coffee!' }],
          },
        ],
      },
      {
        number: 3,
        title: "Two short ways: she's not or she isn't",
        explain: "For he, she, it, you, we, and they, both short forms sound completely natural.",
        heroes: [
          {
            parts: [
              { text: 'This cafe ' },
              { text: "isn't", tone: 'b', arrow: 'is + not', align: 'right' },
              { text: ' open on Tuesdays.' },
            ],
          },
          {
            parts: [
              { text: "They're not", tone: 'b', arrow: 'or They aren\'t', align: 'right' },
              { text: ' doctors.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Both forms mean the same thing. Use she\'s not or they\'re not to stress the "not," and use isn\'t or aren\'t for a smooth everyday rhythm.',
        },
        moreExamples: [
          { parts: [{ text: "She isn't", tone: 'b' }, { text: ' at her desk right now.' }] },
          { parts: [{ text: "It's not", tone: 'b' }, { text: ' far from Shibuya Station.' }] },
          { parts: [{ text: "We aren't", tone: 'b' }, { text: ' ready to order yet.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is Yuki at the cafe today?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: "No, " }, { text: "she's not", tone: 'b' }, { text: ' in today. The cafe ' }, { text: "isn't", tone: 'b' }, { text: ' open.' }],
          },
        ],
      },
    ],
    recap: [
      'Put not right after am, is, or are to say no (This cafe is not open).',
      "Shorten I am not to I'm not only; never join am and not.",
      "Both short forms work for others: she's not or she isn't, and they're not or they aren't.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Put not in the right spot',
        instruction: 'Tap the right form to complete each line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The train',
          options: ['is not', 'not is'],
          circled: 'is not',
          after: 'crowded today.',
        },
        slashItems: [
          {
            id: '011-s1',
            before: 'We',
            options: ['are not', 'not are'],
            correct: 'are not',
            after: 'from Osaka.',
          },
          {
            id: '011-s2',
            before: 'This tea',
            options: ['is not', 'are not'],
            correct: 'is not',
            after: 'sweet.',
          },
          {
            id: '011-s3',
            before: 'Ken and Ren',
            options: ['is not', 'are not'],
            correct: 'are not',
            after: 'brothers.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Shorten with I'm not",
        instruction: 'Tap the only natural short form for I am not.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ["I'm not", "I amn't"],
          circled: "I'm not",
          after: 'a chef.',
        },
        slashItems: [
          {
            id: '011-s4',
            speakerA: 'Are you sleepy?',
            before: 'No,',
            options: ["I'm not", "I not"],
            correct: "I'm not",
            after: 'sleepy at all.',
          },
          {
            id: '011-s5',
            before: "I'm not",
            options: ['a teacher', 'teacher'],
            correct: 'a teacher',
            after: '.',
          },
          {
            id: '011-s6',
            before: "No, they aren't",
            options: ['doctors', 'a doctors'],
            correct: 'doctors',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Make it short',
        instruction: 'Rewrite each line using a short negative form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'It is not open.',
          answer: "It isn't open.",
        },
        transformItems: [
          {
            id: '011-t1',
            cue: 'She is not busy.',
            accepted: ["She isn't busy", "She's not busy"],
            displayAnswer: "She isn't busy.",
          },
          {
            id: '011-t2',
            cue: 'They are not ready.',
            accepted: ["They aren't ready", "They're not ready"],
            displayAnswer: "They aren't ready.",
          },
          {
            id: '011-t3',
            cue: 'I am not late.',
            accepted: ["I'm not late"],
            displayAnswer: "I'm not late.",
          },
        ],
      },
    ],
    yourTurn: {
      id: '011-own',
      cue: "Write one sentence saying what you are and what you aren't (or what a nearby shop isn't).",
      example: "I'm a barista, and I'm not a chef.",
      placeholder: "I'm not ..., and this place isn't ...",
      checkRule: {
        groups: [["\\b(i'm not|am not|isn't|is not|'s not|aren't|are not|'re not)\\b"]],
        minWords: 4,
        hint: "Use I'm not, isn't, or aren't (or the full form with not).",
        success: 'Clean and confident! Your negative form fits right in.',
      },
    },
  },

  /* ========================================================================
   * 012: Saying "no" to routines
   * ====================================================================== */
  {
    id: '012',
    number: 12,
    sectionId: 1,
    stage: 1,
    title: 'Saying "no" to routines',
    subtitle: "don't + plain word for I, you, we, they.",
    patternPreview: "don't and doesn't",
    coverLeft: 'assets/grammar/ch-012-a.jpg',
    coverRight: 'assets/grammar/ch-012-b.jpg',
    searchTerms:
      '012 12 saying "no" to routines don\'t and doesn\'t 1. don\'t + plain word for i, you, we, they. 2. doesn\'t + plain word for he, she, it. 3. drop -s from the main word once doesn\'t takes over.',
    colorKey: {
      aLabel: "don't (I / you / we / they)",
      bLabel: "doesn't + plain (he / she / it)",
    },
    points: [
      {
        number: 1,
        title: "Use don't + plain word for I, you, we, they",
        explain: "Put don't right before the plain doing word for I, you, we, and they.",
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: "don't", tone: 'a', arrow: 'do + not', align: 'right' },
              { text: ' take the bus to work.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "don't", tone: 'a', arrow: 'not "We not"', align: 'right' },
              { text: ' drink coffee at night.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-012-a.jpg',
          alt: 'Yuki walking past a city bus stop on her way to the train station',
          tone: 'a',
        },
        build: {
          caption: "How don't and doesn't work",
          headers: [
            { label: 'Person' },
            { label: 'Helper', tone: 'a' },
            { label: 'Plain doing word', tone: 'b' },
            { label: 'Rest' },
          ],
          rows: [
            [{ text: 'I / You' }, { text: "don't", tone: 'a' }, { text: 'take', tone: 'b' }, { text: 'the bus.' }],
            [{ text: 'We / They' }, { text: "don't", tone: 'a' }, { text: 'drink', tone: 'b' }, { text: 'coffee late.' }],
            [{ text: 'He / She / It' }, { text: "doesn't", tone: 'b' }, { text: 'live', tone: 'b' }, { text: 'near Shibuya.' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'I ' }, { text: "don't", tone: 'a' }, { text: ' eat breakfast before seven.' }] },
          { parts: [{ text: 'They ' }, { text: "don't", tone: 'a' }, { text: ' work on Sundays.' }] },
          { parts: [{ text: 'We ' }, { text: "don't", tone: 'a' }, { text: ' watch TV in the morning.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you take the bus to Shibuya?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'No, I ' }, { text: "don't", tone: 'a' }, { text: ' take the bus. I walk to the station.' }],
          },
        ],
      },
      {
        number: 2,
        title: "Use doesn't for he, she, it, or one thing",
        explain: "Switch to doesn't for he, she, it, or any single person or thing.",
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: "doesn't", tone: 'b', arrow: 'does + not', align: 'right' },
              { text: ' live near Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'This train ' },
              { text: "doesn't", tone: 'b', arrow: '1 thing -> doesn\'t', align: 'right' },
              { text: ' stop at Ebisu.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-012-b.jpg',
          alt: 'Ken relaxing at his quiet suburban apartment balcony far from busy Shibuya',
          tone: 'b',
        },
        moreExamples: [
          { parts: [{ text: 'Hana ' }, { text: "doesn't", tone: 'b' }, { text: ' like spicy food.' }] },
          { parts: [{ text: 'My phone ' }, { text: "doesn't", tone: 'b' }, { text: ' work well underground.' }] },
          { parts: [{ text: 'Sam ' }, { text: "doesn't", tone: 'b' }, { text: ' drive in Tokyo.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Does Ken live near Shibuya?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'No, he ' }, { text: "doesn't", tone: 'b' }, { text: ' live there anymore.' }],
          },
        ],
      },
      {
        number: 3,
        title: "Drop -s once doesn't takes over",
        explain: "Because doesn't already carries the -s, the main doing word stays completely plain.",
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: "doesn't", tone: 'b', arrow: 'carries the -s', pos: 'top' },
              { text: ' ' },
              { text: 'work', tone: 'b', arrow: 'no -s here', align: 'right' },
              { text: ' on Sundays.' },
            ],
          },
          {
            parts: [
              { text: 'This shop ' },
              { text: "doesn't", tone: 'b' },
              { text: ' ' },
              { text: 'open', tone: 'b', arrow: 'plain word', align: 'left' },
              { text: ' until ten.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: "English needs do or does to carry not (I don't drink, never I not drink). Because doesn't already holds the -s, keep the main word plain (She doesn't work).",
        },
        moreExamples: [
          { parts: [{ text: 'Ren ' }, { text: "doesn't", tone: 'b' }, { text: ' ' }, { text: 'drink', tone: 'b' }, { text: ' milk.' }] },
          { parts: [{ text: 'Aoi ' }, { text: "doesn't", tone: 'b' }, { text: ' ' }, { text: 'go', tone: 'b' }, { text: ' to bed late.' }] },
          { parts: [{ text: 'The store ' }, { text: "doesn't", tone: 'b' }, { text: ' ' }, { text: 'sell', tone: 'b' }, { text: ' umbrellas.' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Does Mina eat natto?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'No, she ' }, { text: "doesn't", tone: 'b' }, { text: ' ' }, { text: 'eat', tone: 'b' }, { text: ' it, but I love it!' }],
          },
        ],
      },
    ],
    recap: [
      "Put don't before the plain doing word for I, you, we, and they (I don't take the bus).",
      "Use doesn't for he, she, it, or one thing (Ken doesn't live near Shibuya).",
      "Drop -s from the main doing word after doesn't (Yuki doesn't work, not doesn't works).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "don't or doesn't?",
        instruction: 'Tap the right helper for each person or thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ["don't", "doesn't"],
          circled: "don't",
          after: 'take the bus.',
        },
        slashItems: [
          {
            id: '012-s1',
            before: 'Ken',
            options: ["don't", "doesn't"],
            correct: "doesn't",
            after: 'live near Shibuya.',
          },
          {
            id: '012-s2',
            before: 'We',
            options: ["don't", "doesn't"],
            correct: "don't",
            after: 'cook on Fridays.',
          },
          {
            id: '012-s3',
            before: 'This local train',
            options: ["don't", "doesn't"],
            correct: "doesn't",
            after: 'go to Yokohama.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Keep the main word plain',
        instruction: "Tap the clean plain form after doesn't.",
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "Yuki doesn't",
          options: ['work', 'works'],
          circled: 'work',
          after: 'on weekends.',
        },
        slashItems: [
          {
            id: '012-s4',
            before: "Sam doesn't",
            options: ['drink', 'drinks'],
            correct: 'drink',
            after: 'sweet tea.',
          },
          {
            id: '012-s5',
            before: "The bakery doesn't",
            options: ['open', 'opens'],
            correct: 'open',
            after: 'on Mondays.',
          },
          {
            id: '012-s6',
            before: "Hana doesn't",
            options: ['watch', 'watches'],
            correct: 'watch',
            after: 'late-night TV.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Say "no" to each routine',
        instruction: "Flip each routine into a negative with don't or doesn't.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'I drink coffee.',
          answer: "I don't drink coffee.",
        },
        transformItems: [
          {
            id: '012-t1',
            cue: 'Ken lives in Kyoto.',
            accepted: ["Ken doesn't live in Kyoto", 'Ken does not live in Kyoto'],
            displayAnswer: "Ken doesn't live in Kyoto.",
          },
          {
            id: '012-t2',
            cue: 'They take the subway.',
            accepted: ["They don't take the subway", 'They do not take the subway'],
            displayAnswer: "They don't take the subway.",
          },
          {
            id: '012-t3',
            cue: 'She finishes at five.',
            accepted: ["She doesn't finish at five", 'She does not finish at five'],
            displayAnswer: "She doesn't finish at five.",
          },
        ],
      },
    ],
    yourTurn: {
      id: '012-own',
      cue: "Write one sentence about a daily habit you don't do or a friend doesn't do.",
      example: "I don't take the bus, and Ken doesn't drink coffee at night.",
      placeholder: "I don't ..., and ... doesn't ...",
      checkRule: {
        groups: [["\\b(don't|do not|doesn't|does not)\\s+[a-z]+"]],
        minWords: 4,
        hint: "Use don't or doesn't followed by a plain doing word (no -s on the doing word).",
        success: "Spot on! Clean helper, clean plain verb.",
      },
    },
  },

  /* ========================================================================
   * 013: Yes/no questions with am, is, are
   * ====================================================================== */
  {
    id: '013',
    number: 13,
    sectionId: 1,
    stage: 1,
    title: 'Yes/no questions with am, is, are',
    subtitle: 'Move am, is, are before the person (Are you ready?).',
    patternPreview: 'Are you...?, short replies',
    coverLeft: 'assets/grammar/ch-013-a.jpg',
    coverRight: 'assets/grammar/ch-013-b.jpg',
    searchTerms:
      "013 13 yes/no questions with am, is, are are you...?, short replies 1. move am, is, are before the person (are you ready?). 2. lift your voice at the end. 3. echo am / is / are in short answers (yes, it is. / no, i'm not.).",
    colorKey: {
      aLabel: 'Flip am / is / are first',
      bLabel: 'Short echo reply',
    },
    points: [
      {
        number: 1,
        title: 'Move am, is, or are before the person',
        explain: 'Swap the first two pieces so am, is, or are comes right at the start.',
        heroes: [
          {
            parts: [
              { text: 'Is', tone: 'a', arrow: 'moves to front', align: 'right' },
              { text: ' this seat free?' },
            ],
          },
          {
            parts: [
              { text: 'Are', tone: 'a', arrow: 'before you', align: 'right' },
              { text: ' you ready to go?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-013-a.jpg',
          alt: 'Yuki pointing politely to an empty seat beside a friend in a cozy cafe',
          tone: 'a',
        },
        build: {
          caption: 'Statement -> Question -> Short reply',
          headers: [
            { label: 'Statement' },
            { label: 'Question', tone: 'a' },
            { label: 'Short reply', tone: 'b' },
          ],
          rows: [
            [{ text: 'This seat is free.' }, { text: 'Is this seat free?', tone: 'a' }, { text: "Yes, it is. / No, it isn't.", tone: 'b' }],
            [{ text: 'You are ready.' }, { text: 'Are you ready?', tone: 'a' }, { text: "Yes, I am. / No, I'm not.", tone: 'b' }],
            [{ text: 'They are open.' }, { text: 'Are they open?', tone: 'a' }, { text: "Yes, they are. / No, they aren't.", tone: 'b' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'Is', tone: 'a' }, { text: ' Ken from Osaka?' }] },
          { parts: [{ text: 'Are', tone: 'a' }, { text: ' we on the right platform?' }] },
          { parts: [{ text: 'Am', tone: 'a' }, { text: ' I late for the meeting?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Excuse me, ' }, { text: 'is', tone: 'a' }, { text: ' this seat free?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes, it is!', tone: 'b' }, { text: ' Go right ahead.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Lift your voice at the end',
        explain: 'For yes/no questions, let your voice rise gently on the last word.',
        heroes: [
          {
            parts: [
              { text: 'Are', tone: 'a' },
              { text: ' you visiting ' },
              { text: 'Kyoto?', tone: 'a', arrow: 'voice goes up', align: 'left' },
            ],
          },
          {
            parts: [
              { text: 'Is', tone: 'a' },
              { text: ' the express train ' },
              { text: 'late?', tone: 'a', arrow: 'rising tone', align: 'left' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-013-b.jpg',
          alt: 'Two smiling friends chatting at a sunny station platform',
          tone: 'b',
        },
        moreExamples: [
          { parts: [{ text: 'Is', tone: 'a' }, { text: ' this your umbrella?' }] },
          { parts: [{ text: 'Are', tone: 'a' }, { text: ' you hungry?' }] },
          { parts: [{ text: 'Is', tone: 'a' }, { text: ' the matcha iced?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are', tone: 'a' }, { text: ' you ready for lunch?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes, I am!', tone: 'b' }, { text: ' Let us get ramen.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Echo am, is, or are in short replies',
        explain: "Answer politely with Yes, + pronoun + full am/is/are, or No, + short not form.",
        heroes: [
          {
            parts: [
              { text: 'Yes, it is.', tone: 'b', arrow: 'full form in Yes', align: 'right' },
              { text: ' / ' },
              { text: "No, it isn't.", tone: 'b', arrow: 'short in No', pos: 'top' },
            ],
          },
          {
            parts: [
              { text: 'Yes, I am.', tone: 'b', arrow: "never \"Yes, I'm\"", align: 'right' },
              { text: ' / ' },
              { text: "No, I'm not.", tone: 'b' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never shorten positive short replies: say "Yes, I am" or "Yes, it is" (never "Yes, I\'m"). The last word needs full stress at the end of a reply.',
        },
        moreExamples: [
          { parts: [{ text: 'Is Yuki busy? ' }, { text: 'Yes, she is.', tone: 'b' }] },
          { parts: [{ text: 'Are they closed? ' }, { text: "No, they aren't.", tone: 'b' }] },
          { parts: [{ text: 'Are you tired? ' }, { text: "No, I'm not.", tone: 'b' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is', tone: 'a' }, { text: ' the convenience store open?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes, it is.', tone: 'b' }, { text: ' It is open 24 hours.' }],
          },
        ],
      },
    ],
    recap: [
      'Move am, is, or are to the front to ask a yes/no question (Are you ready?).',
      'Lift your voice slightly on the last word of a yes/no question.',
      "Answer yes with full am, is, or are (Yes, I am) and no with short forms (No, I'm not).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Flip into a question',
        instruction: 'Move am, is, or are to the front to ask a question.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'This seat is free.',
          answer: 'Is this seat free?',
        },
        transformItems: [
          {
            id: '013-t1',
            cue: 'You are ready.',
            accepted: ['Are you ready', 'Are you ready?'],
            displayAnswer: 'Are you ready?',
          },
          {
            id: '013-t2',
            cue: 'Ken is at work.',
            accepted: ['Is Ken at work', 'Is Ken at work?'],
            displayAnswer: 'Is Ken at work?',
          },
          {
            id: '013-t3',
            cue: 'The shops are open.',
            accepted: ['Are the shops open', 'Are the shops open?'],
            displayAnswer: 'Are the shops open?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Pick the right starter',
        instruction: 'Tap Am, Is, or Are to start each question.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Is', 'Are'],
          circled: 'Is',
          after: 'this your Suica card?',
        },
        slashItems: [
          {
            id: '013-s1',
            before: '',
            options: ['Is', 'Are'],
            correct: 'Are',
            after: 'you from Sapporo?',
          },
          {
            id: '013-s2',
            before: '',
            options: ['Is', 'Are'],
            correct: 'Is',
            after: 'the last train at midnight?',
          },
          {
            id: '013-s3',
            before: '',
            options: ['Am', 'Is'],
            correct: 'Am',
            after: 'I on the right platform?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Choose the right short reply',
        instruction: 'Tap the natural short answer.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Are you ready?',
          before: '',
          options: ['Yes, I am.', "Yes, I'm."],
          circled: 'Yes, I am.',
          after: '',
        },
        slashItems: [
          {
            id: '013-s4',
            speakerA: 'Is this seat free?',
            before: '',
            options: ['Yes, it is.', "Yes, it's."],
            correct: 'Yes, it is.',
            after: '',
          },
          {
            id: '013-s5',
            speakerA: 'Are you tired?',
            before: '',
            options: ["No, I'm not.", "No, I amn't."],
            correct: "No, I'm not.",
            after: '',
          },
          {
            id: '013-s6',
            speakerA: 'Are Mina and Aoi sisters?',
            before: '',
            options: ['Yes, they are.', "Yes, they're."],
            correct: 'Yes, they are.',
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '013-own',
      cue: 'Write one yes/no question starting with Is or Are, plus its short answer.',
      example: 'Is this seat free? Yes, it is.',
      placeholder: 'Are you ...? Yes, I am.',
      checkRule: {
        groups: [
          ['\\b(am|is|are)\\b.*\\?'],
          ["\\b(yes,\\s*(i am|he is|she is|it is|we are|they are)|no,\\s*(i'm not|he isn't|she isn't|it isn't|we aren't|they aren't|he's not|she's not|it's not|we're not|they're not))\\b"],
        ],
        minWords: 5,
        hint: 'Write a question starting with Am/Is/Are (with ?) and add a short echo reply like Yes, it is.',
        success: 'Spot on! Clean flip and natural short echo.',
      },
    },
  },

  /* ========================================================================
   * 014: Yes/no questions with do and does
   * ====================================================================== */
  {
    id: '014',
    number: 14,
    sectionId: 1,
    stage: 1,
    title: 'Yes/no questions with do and does',
    subtitle: 'Start with Do for I, you, we, they.',
    patternPreview: 'Do / Does...?, short replies',
    coverLeft: 'assets/grammar/ch-014-a.jpg',
    coverRight: 'assets/grammar/ch-014-b.jpg',
    searchTerms:
      "014 14 yes/no questions with do and does do / does...?, short replies 1. start with do for i, you, we, they. 2. start with does for he, she, it and keep the main word plain. 3. echo do / don't or does / doesn't in short replies.",
    colorKey: {
      aLabel: 'Do (I / you / we / they)',
      bLabel: 'Does + plain (he / she / it)',
    },
    points: [
      {
        number: 1,
        title: 'Start with Do for I, you, we, they',
        explain: 'Put Do at the very front to ask about habits for I, you, we, or they.',
        heroes: [
          {
            parts: [
              { text: 'Do', tone: 'a', arrow: 'action question', align: 'right' },
              { text: ' you live near Shibuya?' },
            ],
          },
          {
            parts: [
              { text: 'Do', tone: 'a', arrow: 'not "Are you..."', align: 'right' },
              { text: ' they sell hot matcha here?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-014-a.jpg',
          alt: 'Two friends checking the warm wooden sign outside a neighborhood ramen shop',
          tone: 'a',
        },
        build: {
          caption: 'How to ask and answer with do / does',
          headers: [
            { label: 'Helper', tone: 'a' },
            { label: 'Person / Thing' },
            { label: 'Plain word', tone: 'b' },
            { label: 'Short reply' },
          ],
          rows: [
            [{ text: 'Do', tone: 'a' }, { text: 'you' }, { text: 'work here?', tone: 'b' }, { text: "Yes, I do. / No, I don't." }],
            [{ text: 'Do', tone: 'a' }, { text: 'they' }, { text: 'take IC cards?', tone: 'b' }, { text: "Yes, they do. / No, they don't." }],
            [{ text: 'Does', tone: 'b' }, { text: 'this shop' }, { text: 'open at 11?', tone: 'b' }, { text: "Yes, it does. / No, it doesn't." }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'Do', tone: 'a' }, { text: ' you take the train every day?' }] },
          { parts: [{ text: 'Do', tone: 'a' }, { text: ' we need cash for the ticket machine?' }] },
          { parts: [{ text: 'Do', tone: 'a' }, { text: ' you like miso ramen?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do', tone: 'a' }, { text: ' you work near Tokyo Station?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes, I do.', tone: 'a' }, { text: ' Just five minutes away.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Start with Does for he, she, it (+ plain word)',
        explain: 'Use Does for one person or thing, and keep the main doing word plain (no -s).',
        heroes: [
          {
            parts: [
              { text: 'Does', tone: 'b', arrow: 'for 1 shop', align: 'right' },
              { text: ' this ramen shop ' },
              { text: 'open', tone: 'b', arrow: 'no -s here', pos: 'top' },
              { text: ' at eleven?' },
            ],
          },
          {
            parts: [
              { text: 'Does', tone: 'b' },
              { text: ' Yuki ' },
              { text: 'speak', tone: 'b', arrow: 'plain word', align: 'right' },
              { text: ' English?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-014-b.jpg',
          alt: 'Chef lifting a shop curtain at eleven o clock with a friendly nod',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Just like doesn\'t, Does already carries the -s, so the main word stays plain (Does Yuki speak...?). In fast speech, "Do you" often blends like "D\'ya."',
        },
        moreExamples: [
          { parts: [{ text: 'Does', tone: 'b' }, { text: ' Ken ' }, { text: 'live', tone: 'b' }, { text: ' in Osaka?' }] },
          { parts: [{ text: 'Does', tone: 'b' }, { text: ' this bus ' }, { text: 'go', tone: 'b' }, { text: ' to Kyoto Station?' }] },
          { parts: [{ text: 'Does', tone: 'b' }, { text: ' Haruka ' }, { text: 'drink', tone: 'b' }, { text: ' coffee?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Does', tone: 'b' }, { text: ' this ramen shop ' }, { text: 'open', tone: 'b' }, { text: ' at eleven?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes, it does!', tone: 'b' }, { text: ' Look, the chef is opening now.' }],
          },
        ],
      },
      {
        number: 3,
        title: "Echo do / don't or does / doesn't",
        explain: "Answer Do...? with do / don't, and answer Does...? with does / doesn't.",
        heroes: [
          {
            parts: [
              { text: 'Yes, it does.', tone: 'b', arrow: 'matches Does', align: 'right' },
              { text: ' / ' },
              { text: "No, it doesn't.", tone: 'b', arrow: 'not "No, it isn\'t"', pos: 'top' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never mix am/is/are into action questions ("Are you work here?" -> "Do you work here?"). Always match does in the reply ("Yes, she does," not "Yes, she is").',
        },
        moreExamples: [
          { parts: [{ text: 'Do you cook at home? ' }, { text: 'Yes, I do.', tone: 'a' }] },
          { parts: [{ text: 'Does Ren drive? ' }, { text: "No, he doesn't.", tone: 'b' }] },
          { parts: [{ text: 'Do they take Suica? ' }, { text: 'Yes, they do.', tone: 'a' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Does', tone: 'b' }, { text: ' Maya ' }, { text: 'live', tone: 'b' }, { text: ' in Tokyo?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes, she does.', tone: 'b' }, { text: ' She lives in Ebisu.' }],
          },
        ],
      },
    ],
    recap: [
      'Start with Do for I, you, we, and they to ask about habits (Do you live near Shibuya?).',
      'Start with Does for he, she, or it, and keep the main word plain (Does Yuki speak English?).',
      "Echo do/don't or does/doesn't in short replies (Yes, it does. / No, it doesn't.).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Do or Does?',
        instruction: 'Tap the right starter for each question.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Do', 'Does'],
          circled: 'Do',
          after: 'you drink green tea?',
        },
        slashItems: [
          {
            id: '014-s1',
            before: '',
            options: ['Do', 'Does'],
            correct: 'Does',
            after: 'this cafe open early?',
          },
          {
            id: '014-s2',
            before: '',
            options: ['Do', 'Are'],
            correct: 'Do',
            after: 'you work in Shinjuku?',
          },
          {
            id: '014-s3',
            before: '',
            options: ['Do', 'Does'],
            correct: 'Does',
            after: 'Sam speak Japanese?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Turn statements into questions',
        instruction: 'Start each question with Do or Does and keep the doing word plain.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Yuki works here.',
          answer: 'Does Yuki work here?',
        },
        transformItems: [
          {
            id: '014-t1',
            cue: 'This train stops at Ueno.',
            accepted: ['Does this train stop at Ueno', 'Does this train stop at Ueno?'],
            displayAnswer: 'Does this train stop at Ueno?',
          },
          {
            id: '014-t2',
            cue: 'They sell bento boxes.',
            accepted: ['Do they sell bento boxes', 'Do they sell bento boxes?'],
            displayAnswer: 'Do they sell bento boxes?',
          },
          {
            id: '014-t3',
            cue: 'Ken goes to the gym.',
            accepted: ['Does Ken go to the gym', 'Does Ken go to the gym?'],
            displayAnswer: 'Does Ken go to the gym?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Echo the right helper',
        instruction: 'Tap the matching short answer.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Does this shop open at 11?',
          before: '',
          options: ['Yes, it does.', 'Yes, it is.'],
          circled: 'Yes, it does.',
          after: '',
        },
        slashItems: [
          {
            id: '014-s4',
            speakerA: 'Does Hana live in Kyoto?',
            before: '',
            options: ['Yes, she does.', 'Yes, she is.'],
            correct: 'Yes, she does.',
            after: '',
          },
          {
            id: '014-s5',
            speakerA: 'Do you take the bus?',
            before: '',
            options: ["No, I don't.", "No, I'm not."],
            correct: "No, I don't.",
            after: '',
          },
          {
            id: '014-s6',
            speakerA: 'Does this cafe take cards?',
            before: '',
            options: ["No, it doesn't.", "No, it don't."],
            correct: "No, it doesn't.",
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '014-own',
      cue: 'Ask one yes/no question with Do or Does and write a short reply.',
      example: 'Does this ramen shop open at eleven? Yes, it does.',
      placeholder: 'Do you ...? Yes, I do.',
      checkRule: {
        groups: [
          ['\\b(do|does)\\b.*\\?'],
          ["\\b(yes,\\s*(i|you|we|they)\\s+do|no,\\s*(i|you|we|they)\\s+don't|yes,\\s*(he|she|it)\\s+does|no,\\s*(he|she|it)\\s+doesn't)\\b"],
        ],
        minWords: 5,
        hint: "Start with Do or Does (end with ?) and reply with do/don't or does/doesn't.",
        success: 'Awesome! Your question and echo reply match cleanly.',
      },
    },
  },

  /* ========================================================================
   * 015: Open questions
   * ====================================================================== */
  {
    id: '015',
    number: 15,
    sectionId: 1,
    stage: 1,
    title: 'Open questions',
    subtitle: 'Put the question word first.',
    patternPreview: 'what, where, when, who, why, how',
    coverLeft: 'assets/grammar/ch-015-a.jpg',
    coverRight: 'assets/grammar/ch-015-b.jpg',
    searchTerms:
      '015 15 open questions what, where, when, who, why, how 1. put the question word first. 2. follow directly with is / are for states (where is the exit?). 3. put do / does right after the question word for actions (wh',
    colorKey: {
      aLabel: 'Question word',
      bLabel: 'is/are or do/does',
    },
    points: [
      {
        number: 1,
        title: 'Put the question word first',
        explain: 'Start open questions with what, where, when, who, why, or how.',
        heroes: [
          {
            parts: [
              { text: 'Where', tone: 'a', arrow: 'place', align: 'right' },
              { text: ' ' },
              { text: 'is', tone: 'b' },
              { text: ' the ticket machine?' },
            ],
          },
          {
            parts: [
              { text: 'When', tone: 'a', arrow: 'time', align: 'right' },
              { text: ' ' },
              { text: 'does', tone: 'b' },
              { text: ' the express train leave?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-015-a.jpg',
          alt: 'Traveler asking a smiling station staff member near the ticket machines',
          tone: 'a',
        },
        build: {
          caption: 'Six everyday question words',
          headers: [
            { label: 'Question word', tone: 'a' },
            { label: 'Asks about' },
            { label: 'Example' },
          ],
          rows: [
            [{ text: 'What / Who', tone: 'a' }, { text: 'Thing / Person' }, { text: 'What is this? / Who is she?' }],
            [{ text: 'Where / When', tone: 'a' }, { text: 'Place / Time' }, { text: 'Where is the exit? / When does it open?' }],
            [{ text: 'Why / How', tone: 'a' }, { text: 'Reason / Way' }, { text: 'Why do you walk? / How do you pay?' }],
          ],
        },
        moreExamples: [
          { parts: [{ text: 'What', tone: 'a' }, { text: ' ' }, { text: 'is', tone: 'b' }, { text: ' your favorite ramen shop?' }] },
          { parts: [{ text: 'Who', tone: 'a' }, { text: ' ' }, { text: 'is', tone: 'b' }, { text: ' that man by the door?' }] },
          { parts: [{ text: 'Why', tone: 'a' }, { text: ' ' }, { text: 'do', tone: 'b' }, { text: ' you wake up at five?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where', tone: 'a' }, { text: ' ' }, { text: 'is', tone: 'b' }, { text: ' the ticket machine?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Right next to the south exit!' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Put is or are next for places and facts',
        explain: 'For states, places, or names, put is or are right after the question word.',
        heroes: [
          {
            parts: [
              { text: 'Where', tone: 'a' },
              { text: ' ' },
              { text: 'is', tone: 'b', arrow: 'right after Where', align: 'right' },
              { text: ' the south exit?' },
            ],
          },
          {
            parts: [
              { text: 'Who', tone: 'a' },
              { text: ' ' },
              { text: 'are', tone: 'b', arrow: 'for 2+ people', align: 'right' },
              { text: ' those designers?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-015-b.jpg',
          alt: 'Express train pulling into a clean platform as two friends check the time',
          tone: 'b',
        },
        moreExamples: [
          { parts: [{ text: 'What', tone: 'a' }, { text: ' ' }, { text: 'is', tone: 'b' }, { text: ' the Wi-Fi password?' }] },
          { parts: [{ text: 'Where', tone: 'a' }, { text: ' ' }, { text: 'are', tone: 'b' }, { text: ' the lockers?' }] },
          { parts: [{ text: 'How', tone: 'a' }, { text: ' ' }, { text: 'is', tone: 'b' }, { text: ' your new apartment?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where', tone: 'a' }, { text: ' ' }, { text: 'are', tone: 'b' }, { text: ' the coin lockers?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'They are downstairs by the north gate.' }],
          },
        ],
      },
      {
        number: 3,
        title: 'Put do or does next for actions',
        explain: 'When you ask about an action, put do or does right after the question word.',
        heroes: [
          {
            parts: [
              { text: 'When', tone: 'a' },
              { text: ' ' },
              { text: 'does', tone: 'b', arrow: 'helper for action', align: 'right' },
              { text: ' the express train ' },
              { text: 'leave', tone: 'b', arrow: 'plain word', pos: 'top' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Where', tone: 'a' },
              { text: ' ' },
              { text: 'do', tone: 'b', arrow: 'never drop do', align: 'right' },
              { text: ' you live?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never drop do or does in an action question ("Where do you live?", not "Where you live?") and keep the main word plain. Let your voice fall at the end.',
        },
        moreExamples: [
          { parts: [{ text: 'What', tone: 'a' }, { text: ' ' }, { text: 'do', tone: 'b' }, { text: ' you eat for breakfast?' }] },
          { parts: [{ text: 'How', tone: 'a' }, { text: ' ' }, { text: 'does', tone: 'b' }, { text: ' Ken get to work?' }] },
          { parts: [{ text: 'Why', tone: 'a' }, { text: ' ' }, { text: 'does', tone: 'b' }, { text: ' this cafe close at five?' }] },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When', tone: 'a' }, { text: ' ' }, { text: 'does', tone: 'b' }, { text: ' the express train leave?' }],
          },
          {
            speaker: 'B',
            parts: [{ text: 'It leaves at 8:15 from track three.' }],
          },
        ],
      },
    ],
    recap: [
      'Put the question word first: what, where, when, who, why, or how.',
      'Follow with is or are when asking about places, names, or facts (Where is the south exit?).',
      'Follow with do or does + plain word for actions (When does the train leave?).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the right question word',
        instruction: 'Tap the question word that matches the answer.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Where', 'When'],
          circled: 'Where',
          after: 'is the exit? Over there!',
        },
        slashItems: [
          {
            id: '015-s1',
            speakerA: 'It leaves at 8:15.',
            before: '',
            options: ['When', 'Who'],
            correct: 'When',
            after: 'does the train leave?',
          },
          {
            id: '015-s2',
            speakerA: 'That is our designer, Haruka.',
            before: '',
            options: ['Who', 'Where'],
            correct: 'Who',
            after: 'is she?',
          },
          {
            id: '015-s3',
            speakerA: 'Because walking wakes me up!',
            before: '',
            options: ['Why', 'What'],
            correct: 'Why',
            after: 'do you walk to work?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'is / are or do / does?',
        instruction: 'Tap the right word right after the question word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Where',
          options: ['is', 'does'],
          circled: 'is',
          after: 'the ticket machine?',
        },
        slashItems: [
          {
            id: '015-s4',
            before: 'Where',
            options: ['do', 'are'],
            correct: 'do',
            after: 'you live?',
          },
          {
            id: '015-s5',
            before: 'Where',
            options: ['is', 'are'],
            correct: 'are',
            after: 'the coin lockers?',
          },
          {
            id: '015-s6',
            before: 'What time',
            options: ['is', 'does'],
            correct: 'does',
            after: 'the bakery open?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Fix each open question',
        instruction: 'Add is, are, do, or does to make a complete question.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Where / you / live',
          answer: 'Where do you live?',
        },
        transformItems: [
          {
            id: '015-t1',
            cue: 'When / the train / leave',
            accepted: ['When does the train leave', 'When does the train leave?'],
            displayAnswer: 'When does the train leave?',
          },
          {
            id: '015-t2',
            cue: 'Where / the south exit',
            accepted: ['Where is the south exit', 'Where is the south exit?', "Where's the south exit", "Where's the south exit?"],
            displayAnswer: 'Where is the south exit?',
          },
          {
            id: '015-t3',
            cue: 'How / you / go to work',
            accepted: ['How do you go to work', 'How do you go to work?'],
            displayAnswer: 'How do you go to work?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '015-own',
      cue: 'Write one open question you could ask at a Japanese train station or cafe.',
      example: 'Where is the ticket machine, and when does the express train leave?',
      placeholder: 'Where is ...? / When does ...?',
      checkRule: {
        groups: [
          ['\\b(what|where|when|who|why|how)\\b'],
          ['\\b(is|are|do|does)\\b'],
        ],
        minWords: 4,
        hint: 'Start with a question word (what, where, when, who, why, how) and follow it with is/are or do/does.',
        success: 'Natural and polite! Ready to use right at the station.',
      },
    },
  },
]
