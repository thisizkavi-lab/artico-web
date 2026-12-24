import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* ============================================================================
   * 063 · Set plans on your calendar
   * ========================================================================== */
  {
    id: '063',
    number: 63,
    sectionId: 5,
    stage: 2,
    title: 'Set plans on your calendar',
    subtitle: "Use be + -ing with a future time for plans already booked with people (I'm meeting my sister Friday).",
    patternPreview: 'be + -ing + future time, on / in',
    coverLeft: 'assets/grammar/ch-063-a.jpg',
    coverRight: 'assets/grammar/ch-063-b.jpg',
    searchTerms:
      "063 63 set plans on your calendar be + -ing + future time, on / in 1. use be + -ing with a future time for plans already booked with people (i'm meeting my sister friday). 2. on for days/dates (on may 9), in for months/years (i",
    colorKey: {
      aLabel: 'Booked plan (be + -ing)',
      bLabel: 'Future time & warm no',
    },
    points: [
      {
        number: 1,
        title: 'Booked plans with be + -ing',
        explain: 'Use am, is, or are + -ing with a future time for plans already set with someone.',
        image: {
          src: 'assets/grammar/ch-063-a.jpg',
          alt: 'Yuki checking a Friday dinner plan on her phone near Shinjuku Station',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "I'm meeting", tone: 'a', arrow: 'booked plan', align: 'right' },
              { text: ' my sister in Shinjuku ' },
              { text: 'on Friday', tone: 'b', arrow: 'future time', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'is flying', tone: 'a', arrow: 'ticket booked', align: 'right', pos: 'top' },
              { text: ' to Osaka ' },
              { text: 'tomorrow morning', tone: 'b', arrow: 'when', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Person' },
            { label: 'be + -ing', tone: 'a' },
            { label: 'Plan' },
            { label: 'Future time', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I' },
              { text: "'m meeting", tone: 'a' },
              { text: 'my sister' },
              { text: 'on Friday.', tone: 'b' },
            ],
            [
              { text: 'Yuki' },
              { text: "'s taking", tone: 'a' },
              { text: 'the 8:10 train' },
              { text: 'tomorrow.', tone: 'b' },
            ],
            [
              { text: 'We' },
              { text: "'re having", tone: 'a' },
              { text: 'ramen in Shibuya' },
              { text: 'tonight.', tone: 'b' },
            ],
            [
              { text: 'They' },
              { text: "aren't working", tone: 'a' },
              { text: 'at the office' },
              { text: 'next Monday.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why use -ing for the future? Because the plan is already booked and in motion today. Use "I\'m meeting" (not "I will meet") for calendar plans, and add a future time.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'is visiting', tone: 'a' },
              { text: ' her parents in Sendai ' },
              { text: 'this weekend', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "We're seeing", tone: 'a' },
              { text: ' a new anime movie ' },
              { text: 'tonight', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Are you coming', tone: 'a' },
              { text: ' to the team lunch ' },
              { text: 'on Thursday', tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What ' },
              { text: 'are you doing', tone: 'a' },
              { text: ' ' },
              { text: 'this Saturday', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'm having", tone: 'a' },
              { text: ' brunch with Mina near Nakameguro.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'on for days, in for months and years',
        explain: 'Use on for one day or date. Use in for bigger blocks like months and years.',
        image: {
          src: 'assets/grammar/ch-063-b.jpg',
          alt: 'Open desk calendar with a circled date on May 9 and summer notes in July',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "We're moving", tone: 'a' },
              { text: ' to Kyoto ' },
              { text: 'on', tone: 'b', arrow: 'day or date', align: 'left' },
              { text: ' May 9.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'is starting', tone: 'a' },
              { text: ' her new job ' },
              { text: 'in', tone: 'b', arrow: 'month or year', align: 'left' },
              { text: ' July.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In casual US speech, people often drop "on" before days of the week ("I\'m meeting her Friday"). Keep "on" before exact dates ("on May 9") and "in" before months and years.',
        },
        moreExamples: [
          {
            parts: [
              { text: "I'm seeing", tone: 'a' },
              { text: ' the dentist ' },
              { text: 'on Tuesday', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "They're opening", tone: 'a' },
              { text: ' a new cafe ' },
              { text: 'in October', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'is coming', tone: 'a' },
              { text: ' back to Tokyo ' },
              { text: 'in 2027', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'When ' },
              { text: 'are you flying', tone: 'a' },
              { text: ' to Fukuoka?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'm leaving", tone: 'a' },
              { text: ' ' },
              { text: 'on May 12', tone: 'b' },
              { text: ', and my brother is joining me ' },
              { text: 'in June', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Soft turn-downs with a booked plan',
        explain: "Start with I'd love to, but... then share your booked plan so your no stays warm.",
        heroes: [
          {
            parts: [
              { text: "I'd love to", tone: 'b', arrow: 'warm opener', align: 'right' },
              { text: ', but ' },
              { text: "I'm meeting", tone: 'a', arrow: 'booked plan', align: 'right', pos: 'top' },
              { text: ' my sister at seven.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "I'd love to", tone: 'b' },
              { text: ' grab ramen, but ' },
              { text: "I'm working", tone: 'a' },
              { text: ' late tonight.' },
            ],
          },
          {
            parts: [
              { text: "I'd love to", tone: 'b' },
              { text: ' join you, but ' },
              { text: "I'm picking up", tone: 'a' },
              { text: ' Ren at the airport.' },
            ],
          },
          {
            parts: [
              { text: "I'd love to", tone: 'b' },
              { text: ', but ' },
              { text: "we're visiting", tone: 'a' },
              { text: ' my aunt ' },
              { text: 'on Sunday', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Want to grab ramen on Friday night?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'd love to", tone: 'b' },
              { text: ', but ' },
              { text: "I'm meeting", tone: 'a' },
              { text: ' my sister in Shinjuku at seven.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use be + -ing with a future time for plans already booked (I'm meeting my sister Friday).",
      'Use on for one day or date (on May 9), and in for months and years (in July).',
      'Start with "I\'d love to, but..." plus your booked plan for warm turn-downs.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Booked plans with be + -ing',
        instruction: 'Circle the best form for a plan already on your calendar.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Are you free tonight?',
          before: 'Sorry, I',
          options: ["'m having", 'have'],
          circled: "'m having",
          after: 'dinner with Ken at seven.',
        },
        slashItems: [
          {
            id: '063-s1',
            speakerA: 'When does your Kyoto trip start?',
            before: 'We',
            options: ["'re taking", 'take'],
            correct: "'re taking",
            after: 'the 9:00 Shinkansen tomorrow.',
          },
          {
            id: '063-s2',
            speakerA: 'Is Aoi in the office Friday?',
            before: 'No, she',
            options: ['is flying', 'flies'],
            correct: 'is flying',
            after: 'to Sapporo that morning.',
          },
          {
            id: '063-s3',
            before: 'What',
            options: ['are you doing', 'do you doing'],
            correct: 'are you doing',
            after: 'after work tonight?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'on or in with future times',
        instruction: 'Circle on for days and dates, or in for months and years.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'We are moving to our new place',
          options: ['on', 'in'],
          circled: 'on',
          after: 'May 9.',
        },
        slashItems: [
          {
            id: '063-s4',
            before: 'Sora is starting her design class',
            options: ['on', 'in'],
            correct: 'in',
            after: 'September.',
          },
          {
            id: '063-s5',
            before: "I'm meeting my old roommate",
            options: ['on', 'in'],
            correct: 'on',
            after: 'Saturday afternoon.',
          },
          {
            id: '063-s6',
            before: 'The new station mall is opening',
            options: ['on', 'in'],
            correct: 'in',
            after: '2028.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Turn down an invite warmly',
        instruction: 'Finish each polite reply using be + -ing.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "I'd love to, but",
          cue: 'I / meet my sister',
          answer: "I'm meeting my sister",
          after: 'at seven.',
        },
        transformItems: [
          {
            id: '063-t1',
            before: "I'd love to, but",
            cue: 'I / work late',
            accepted: ["I'm working late", 'I am working late'],
            displayAnswer: "I'm working late",
            after: 'tonight.',
          },
          {
            id: '063-t2',
            before: "I'd love to, but",
            cue: 'we / visit Kyoto',
            accepted: ["we're visiting Kyoto", 'we are visiting Kyoto'],
            displayAnswer: "we're visiting Kyoto",
            after: 'this weekend.',
          },
          {
            id: '063-t3',
            before: "I'd love to, but",
            cue: 'I / have dinner with Mina',
            accepted: ["I'm having dinner with Mina", 'I am having dinner with Mina'],
            displayAnswer: "I'm having dinner with Mina",
            after: 'on Friday.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '063-own',
      cue: 'Write one plan already on your calendar using be + -ing and a future time (like tonight, on Saturday, or in May).',
      example: "I'm meeting my friend for ramen in Shibuya on Saturday.",
      placeholder: "I'm meeting ... on ...",
      checkRule: {
        groups: [
          ["\\b(i'm|i am|we're|we are|he's|she's|is|are)\\s+[a-z]+ing\\b"],
          [
            '\\b(tonight|tomorrow|today|next|this|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|march|april|may|june|july|august|september|october|november|december|on\\s+\\w+|in\\s+\\w+|at\\s+\\d)\\b',
          ],
        ],
        minWords: 4,
        hint: "Use am, is, or are + an -ing action, plus a future time (like tonight, on Friday, or in July).",
        success: 'Sounds just like a real calendar plan! Say it aloud once.',
      },
    },
  },

  /* ============================================================================
   * 064 · Personal plans and deadlines
   * ========================================================================== */
  {
    id: '064',
    number: 64,
    sectionId: 5,
    stage: 2,
    title: 'Personal plans and deadlines',
    subtitle: 'am / is / are + going to + plain word for personal goals and intentions.',
    patternPreview: 'be going to, by',
    coverLeft: 'assets/grammar/ch-064-a.jpg',
    coverRight: 'assets/grammar/ch-064-b.jpg',
    searchTerms:
      "064 64 personal plans and deadlines be going to, by 1. am / is / are + going to + plain word for personal goals and intentions. 2. add not after be (isn't going to stay up). 3. use by + time for a deadline (by de",
    colorKey: {
      aLabel: 'Personal plan (be going to)',
      bLabel: 'Deadline (by + time)',
    },
    points: [
      {
        number: 1,
        title: 'Personal goals with be going to',
        explain: 'Use am, is, or are + going to + plain word for a personal goal you decided on.',
        image: {
          src: 'assets/grammar/ch-064-a.jpg',
          alt: 'Ren studying English flashcards at his desk with December circled on his calendar',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'is going to', tone: 'a', arrow: 'personal goal', align: 'right' },
              { text: ' ' },
              { text: 'pass', tone: 'a', arrow: 'plain word', align: 'right', pos: 'top' },
              { text: ' the English test.' },
            ],
          },
          {
            parts: [
              { text: "I'm going to", tone: 'a', arrow: 'I am going to', align: 'right' },
              { text: ' cook more at home this month.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Person' },
            { label: 'be + going to', tone: 'a' },
            { label: 'Plain word' },
            { label: 'Goal / deadline', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I' },
              { text: "'m going to", tone: 'a' },
              { text: 'save' },
              { text: 'money by summer.', tone: 'b' },
            ],
            [
              { text: 'Ren' },
              { text: 'is going to', tone: 'a' },
              { text: 'pass' },
              { text: 'the test by December.', tone: 'b' },
            ],
            [
              { text: 'We' },
              { text: "'re going to", tone: 'a' },
              { text: 'clean' },
              { text: 'the balcony by Sunday.', tone: 'b' },
            ],
            [
              { text: 'He' },
              { text: "isn't going to", tone: 'a' },
              { text: 'stay up' },
              { text: 'late anymore.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In fast talk, "going to" + an action shrinks to "gonna" ("I\'m gonna cook more") because it blends as one helper chunk. Never shrink it before a place ("going to Kyoto"), and write "going to" formally.',
        },
        moreExamples: [
          {
            parts: [
              { text: "I'm going to", tone: 'a' },
              { text: ' learn five new words every morning.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'is going to', tone: 'a' },
              { text: ' buy a lighter commuter bike.' },
            ],
          },
          {
            parts: [
              { text: 'Are you going to', tone: 'a' },
              { text: ' visit Hokkaido this winter?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What is your big goal this fall?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'm going to", tone: 'a' },
              { text: ' run a 10K along the Tama River.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Saying what you are not going to do',
        explain: 'Put not right after am, is, or are for things you decided to skip or quit.',
        image: {
          src: 'assets/grammar/ch-064-b.jpg',
          alt: 'Ren shutting his laptop early at night to get enough sleep before work',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'He ' },
              { text: "isn't going to", tone: 'a', arrow: 'not after be', align: 'right' },
              { text: ' ' },
              { text: 'stay up', tone: 'a', arrow: 'plain word', align: 'right', pos: 'top' },
              { text: ' late tonight.' },
            ],
          },
          {
            parts: [
              { text: "I'm not", tone: 'a', arrow: 'keep am', align: 'right' },
              { text: ' going to buy snacks at the convenience store.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "I'm not going to", tone: 'a' },
              { text: ' check work email on Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: "isn't going to", tone: 'a' },
              { text: ' drink coffee after 3 p.m.' },
            ],
          },
          {
            parts: [
              { text: "We aren't going to", tone: 'a' },
              { text: ' take a taxi when the train is right here.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you watching the late game tonight?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "No, I'm not going to", tone: 'a' },
              { text: ' stay up past eleven.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Deadlines with by + time',
        explain: 'Use by + a time for a finish line. It means done on or before that time.',
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'is going to', tone: 'a' },
              { text: ' pass the test ' },
              { text: 'by December', tone: 'b', arrow: 'no later than', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "I'm going to", tone: 'a' },
              { text: ' send the slides ' },
              { text: 'by five', tone: 'b', arrow: 'deadline', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never drop be ("I\'m going to study," not "I going to study"). Use by for a one-time finish deadline ("send it by five"); until is for an action continuing nonstop.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'is going to', tone: 'a' },
              { text: ' pack his suitcase ' },
              { text: 'by tonight', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "We're going to", tone: 'a' },
              { text: ' book our ryokan ' },
              { text: 'by Friday', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Taro ' },
              { text: 'is going to', tone: 'a' },
              { text: ' finish his novel ' },
              { text: 'by next spring', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When are you going to send the report?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'm going to", tone: 'a' },
              { text: ' email it ' },
              { text: 'by 4:30', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use am, is, or are + going to + plain word for personal goals (I'm going to cook more).",
      "Put not right after be for things you decided to skip (He isn't going to stay up).",
      'Use by + a time for a finish-line deadline (by December, by five).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Personal plans with be going to',
        instruction: 'Circle the correct form for a personal plan.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ["'m going to", 'going to'],
          circled: "'m going to",
          after: 'study for thirty minutes after dinner.',
        },
        slashItems: [
          {
            id: '064-s1',
            before: 'Ren',
            options: ['is going to', 'are going to'],
            correct: 'is going to',
            after: 'take the English test this winter.',
          },
          {
            id: '064-s2',
            before: 'We are going to',
            options: ['make', 'making'],
            correct: 'make',
            after: 'homemade curry this Sunday.',
          },
          {
            id: '064-s3',
            speakerA: 'What is your goal this year?',
            before: 'I',
            options: ["'m going to", 'going to'],
            correct: "'m going to",
            after: 'save money for a trip to Hokkaido.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Make it negative',
        instruction: 'Turn each note into a negative plan using not going to.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ren',
          cue: 'not / stay up',
          answer: "isn't going to stay up",
          after: 'late tonight.',
        },
        transformItems: [
          {
            id: '064-t1',
            before: 'I',
            cue: 'not / buy',
            accepted: ["'m not going to buy", 'am not going to buy'],
            displayAnswer: "'m not going to buy",
            after: 'iced coffee every morning.',
          },
          {
            id: '064-t2',
            before: 'Hana',
            cue: 'not / skip',
            accepted: ["isn't going to skip", 'is not going to skip'],
            displayAnswer: "isn't going to skip",
            after: 'her stretches after running.',
          },
          {
            id: '064-t3',
            before: 'We',
            cue: 'not / take',
            accepted: ["aren't going to take", 'are not going to take'],
            displayAnswer: "aren't going to take",
            after: 'a taxi from the station.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Set a deadline with by',
        instruction: 'Circle the right word for a finish-line deadline.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ren is going to finish the workbook',
          options: ['by', 'until'],
          circled: 'by',
          after: 'December.',
        },
        slashItems: [
          {
            id: '064-s4',
            before: "I'm going to pay the electric bill",
            options: ['by', 'until'],
            correct: 'by',
            after: 'Friday.',
          },
          {
            id: '064-s5',
            before: 'Yuki is going to send the photos',
            options: ['by', 'until'],
            correct: 'by',
            after: "eight o'clock tonight.",
          },
          {
            id: '064-s6',
            before: 'They are going to move to Osaka',
            options: ['by', 'until'],
            correct: 'by',
            after: 'April.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '064-own',
      cue: 'Write one personal goal with going to and a deadline with by.',
      example: "I'm going to finish this English notebook by December.",
      placeholder: "I'm going to ... by ...",
      checkRule: {
        groups: [
          ["\\b(am|'m|is|'s|are|'re|isn't|aren't)\\s+(not\\s+)?going\\s+to\\s+[a-z]+"],
          ['\\bby\\s+[a-z0-9]+'],
        ],
        minWords: 5,
        hint: "Include am/is/are + going to + plain word, and add a deadline with by (like by Friday).",
        success: 'Clear goal and clear deadline! Read it aloud once.',
      },
    },
  },

  /* ============================================================================
   * 065 · Making predictions
   * ========================================================================== */
  {
    id: '065',
    number: 65,
    sectionId: 5,
    stage: 2,
    title: 'Making predictions',
    subtitle: "Use be going to when clear signs right now show what's about to happen (Look at those clouds).",
    patternPreview: 'going to proof vs. will guess',
    coverLeft: 'assets/grammar/ch-065-a.jpg',
    coverRight: 'assets/grammar/ch-065-b.jpg',
    searchTerms:
      "065 65 making predictions going to proof vs. will guess 1. use be going to when clear signs right now show what's about to happen (look at those clouds). 2. use will / 'll / won't for gut opinions (you'll love kyoto)",
    colorKey: {
      aLabel: 'Clear signs now (be going to)',
      bLabel: 'Gut guess (will / won\'t)',
    },
    points: [
      {
        number: 1,
        title: 'Clear signs right now: be going to',
        explain: 'Use be going to when you can see or hear clear proof right now.',
        image: {
          src: 'assets/grammar/ch-065-a.jpg',
          alt: 'Dark typhoon clouds rolling over Tokyo Bay while commuters hurry under the sky',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Look at those clouds: ' },
              { text: "it's going to", tone: 'a', arrow: 'signs right now', align: 'left' },
              { text: ' pour soon.' },
            ],
          },
          {
            parts: [
              { text: 'Watch out! That cup ' },
              { text: 'is going to', tone: 'a', arrow: 'about to happen', align: 'left' },
              { text: ' fall.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The line is huge, so ' },
              { text: "we're going to", tone: 'a' },
              { text: ' wait twenty minutes.' },
            ],
          },
          {
            parts: [
              { text: 'Look at the clock! ' },
              { text: "We're going to", tone: 'a' },
              { text: ' miss the express train.' },
            ],
          },
          {
            parts: [
              { text: 'My phone is at 2%, so ' },
              { text: "it's going to", tone: 'a' },
              { text: ' die soon.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you see the sky over the river?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, ' },
              { text: "it's going to", tone: 'a' },
              { text: ' pour any minute now.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Gut opinions and guesses: will and \'ll',
        explain: "Use will or 'll + plain word for what you think, hope, or guess.",
        image: {
          src: 'assets/grammar/ch-065-b.jpg',
          alt: 'Maya and Aoi smiling over a Kyoto travel guidebook at a sunny cafe table',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "You'll", tone: 'b', arrow: 'you will', align: 'right' },
              { text: ' ' },
              { text: 'love', tone: 'b', arrow: 'plain word', align: 'right', pos: 'top' },
              { text: ' Kyoto in autumn.' },
            ],
          },
          {
            parts: [
              { text: 'I think that ramen shop ' },
              { text: 'will be', tone: 'b', arrow: 'gut guess', align: 'left' },
              { text: ' busy tonight.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Why you predict it' },
            { label: 'Form' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'Clear signs right now' },
              { text: 'be going to', tone: 'a' },
              { text: "It's going to pour soon.", tone: 'a' },
            ],
            [
              { text: 'Gut guess or opinion' },
              { text: "will / 'll", tone: 'b' },
              { text: "You'll love Kyoto.", tone: 'b' },
            ],
            [
              { text: 'Negative guess' },
              { text: "don't think ... will", tone: 'b' },
              { text: "I don't think the ferry will run.", tone: 'b' },
            ],
            [
              { text: 'Direct negative' },
              { text: "won't", tone: 'b' },
              { text: "The train won't be late.", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, people almost always shrink will to \'ll ("You\'ll love Kyoto," "It\'ll be busy"). Saying full "will" adds extra weight or sounds more formal.',
        },
        moreExamples: [
          {
            parts: [
              { text: "Sam'll", tone: 'b' },
              { text: ' enjoy the street food in Osaka.' },
            ],
          },
          {
            parts: [
              { text: 'I bet cherry blossoms ' },
              { text: 'will bloom', tone: 'b' },
              { text: ' early this year.' },
            ],
          },
          {
            parts: [
              { text: "It'll", tone: 'b' },
              { text: ' be sunny again by Monday.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is Kamakura worth a day trip?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Definitely! ' },
              { text: "You'll love", tone: 'b' },
              { text: ' the ocean view from the train.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Negative guesses: I don't think ... will",
        explain: "Put the negative at the start with I don't think ... will, or use won't.",
        heroes: [
          {
            parts: [
              { text: "I don't think", tone: 'b', arrow: 'not goes here', align: 'right' },
              { text: ' the ferry ' },
              { text: 'will run', tone: 'b', arrow: 'stay positive', align: 'right', pos: 'top' },
              { text: ' today.' },
            ],
          },
          {
            parts: [
              { text: 'The train ' },
              { text: "won't", tone: 'b', arrow: 'will not', align: 'right' },
              { text: ' be crowded after nine.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Say "I don\'t think it will snow" (not "I think it won\'t snow"). The short form of will not is won\'t, never willn\'t.',
        },
        moreExamples: [
          {
            parts: [
              { text: "I don't think", tone: 'b' },
              { text: ' it ' },
              { text: 'will snow', tone: 'b' },
              { text: ' in Tokyo tonight.' },
            ],
          },
          {
            parts: [
              { text: 'That cafe ' },
              { text: "won't", tone: 'b' },
              { text: ' have seats after noon.' },
            ],
          },
          {
            parts: [
              { text: "I don't think", tone: 'b' },
              { text: ' Ken ' },
              { text: 'will mind', tone: 'b' },
              { text: ' if we arrive five minutes late.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Will the Enoshima ferry run in this wind?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I don't think", tone: 'b' },
              { text: ' it ' },
              { text: 'will run', tone: 'b' },
              { text: ' until the typhoon passes.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use be going to when clear signs right now show what's coming (It's going to pour).",
      "Use will or 'll + plain word for gut opinions and guesses (You'll love Kyoto).",
      "Put the negative first with I don't think ... will, or use won't.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Signs right now vs. gut guesses',
        instruction: "Circle going to for clear proof right now, or will / 'll for a guess.",
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Look at those dark typhoon clouds. It',
          options: ["'s going to", 'will'],
          circled: "'s going to",
          after: 'rain any second.',
        },
        slashItems: [
          {
            id: '065-s1',
            before: 'Careful! Your bento box',
            options: ['is going to', 'will'],
            correct: 'is going to',
            after: 'slide off the seat.',
          },
          {
            id: '065-s2',
            before: 'Try the matcha parfait. I know you',
            options: ["'ll love", 'are going to loving'],
            correct: "'ll love",
            after: 'every bite.',
          },
          {
            id: '065-s3',
            before: 'The doors are closing right now! We',
            options: ["'re going to", 'will'],
            correct: "'re going to",
            after: 'miss this train.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Short forms and gut opinions',
        instruction: 'Circle the natural US English prediction.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I think Hana',
          options: ['will pass', 'will passing'],
          circled: 'will pass',
          after: 'the interview easily.',
        },
        slashItems: [
          {
            id: '065-s4',
            before: 'The highway bus',
            options: ["won't", "willn't"],
            correct: "won't",
            after: 'arrive before midnight.',
          },
          {
            id: '065-s5',
            before: 'I think the Kyoto trip',
            options: ['will be', 'will is'],
            correct: 'will be',
            after: 'so much fun.',
          },
          {
            id: '065-s6',
            before: 'My sister',
            options: ["'ll enjoy", 'will enjoys'],
            correct: "'ll enjoy",
            after: 'this quiet bakery.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Rewrite with I don't think ... will",
        instruction: "Make each prediction natural with I don't think ... will.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'snow tonight',
          answer: "I don't think it will snow",
          after: 'tonight.',
        },
        transformItems: [
          {
            id: '065-t1',
            cue: 'the ferry / run',
            accepted: ["I don't think the ferry will run", 'I do not think the ferry will run'],
            displayAnswer: "I don't think the ferry will run",
            after: 'in this storm.',
          },
          {
            id: '065-t2',
            cue: 'the shop / be open',
            accepted: ["I don't think the shop will be open", 'I do not think the shop will be open'],
            displayAnswer: "I don't think the shop will be open",
            after: "on New Year's Day.",
          },
          {
            id: '065-t3',
            cue: 'it / rain',
            accepted: ["I don't think it will rain", 'I do not think it will rain'],
            displayAnswer: "I don't think it will rain",
            after: 'this afternoon.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '065-own',
      cue: "Write one prediction about today's weather or a friend's trip using going to, will, or I don't think ... will.",
      example: "Look at the dark sky, it's going to rain soon, so I don't think the park will be busy.",
      placeholder: "It's going to ... / I think ... will ...",
      checkRule: {
        groups: [["\\b(going\\s+to|will|'ll|won't)\\s+[a-z]+"]],
        minWords: 5,
        hint: "Use be going to + plain word (for clear signs) or will / 'll / won't + plain word (for a guess).",
        success: 'Natural prediction! Notice how clear the difference feels.',
      },
    },
  },

  /* ============================================================================
   * 066 · Quick decisions in the moment
   * ========================================================================== */
  {
    id: '066',
    number: 66,
    sectionId: 5,
    stage: 2,
    title: 'Quick decisions in the moment',
    subtitle: "Use I'll / I won't when deciding right on the spot (I'll grab an umbrella).",
    patternPreview: "I'll ..., so / In that case",
    coverLeft: 'assets/grammar/ch-066-a.jpg',
    coverRight: 'assets/grammar/ch-066-b.jpg',
    searchTerms:
      "066 66 quick decisions in the moment i'll ..., so / in that case 1. use i'll / i won't when deciding right on the spot (i'll grab an umbrella). 2. link the cue with so or in that case,. 3. relaxed choice: i think i'll ....",
    colorKey: {
      aLabel: "Spot decision (I'll / I won't)",
      bLabel: 'Link & opener (so / In that case)',
    },
    points: [
      {
        number: 1,
        title: "Deciding right on the spot: I'll and I won't",
        explain: "Use I'll or I won't + plain word when you decide right at that second.",
        image: {
          src: 'assets/grammar/ch-066-a.jpg',
          alt: 'Ken grabbing a clear umbrella by his entryway as sudden rain taps the window',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "It's raining! " },
              { text: "I'll", tone: 'a', arrow: 'deciding now', align: 'left' },
              { text: ' ' },
              { text: 'grab', tone: 'a', arrow: 'plain word', align: 'right', pos: 'top' },
              { text: ' an umbrella.' },
            ],
          },
          {
            parts: [
              { text: "I'm full, so " },
              { text: "I won't", tone: 'a', arrow: 'quick no', align: 'right' },
              { text: ' order extra noodles.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'What just happened' },
            { label: 'Link', tone: 'b' },
            { label: 'Spot decision', tone: 'a' },
          ],
          rows: [
            [
              { text: 'Out of tonkotsu ramen' },
              { text: ', so', tone: 'b' },
              { text: "I'll try the spicy miso.", tone: 'a' },
            ],
            [
              { text: 'The express train left.' },
              { text: 'In that case,', tone: 'b' },
              { text: "I'll take the local.", tone: 'a' },
            ],
            [
              { text: 'Feeling a little tired.' },
              { text: 'I think', tone: 'b' },
              { text: "I'll head home now.", tone: 'a' },
            ],
            [
              { text: 'Coffee sounds strong.' },
              { text: ', so', tone: 'b' },
              { text: "I won't get a large.", tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'I\'ll tells the listener "I just decided this second" (unlike going to, which means you planned earlier). That\'s why at cafes you order on the spot with "I\'ll have..." never "I take."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'That bag looks heavy. ' },
              { text: "I'll carry", tone: 'a' },
              { text: ' it up the stairs for you.' },
            ],
          },
          {
            parts: [
              { text: "I'll have", tone: 'a' },
              { text: ' an iced matcha latte, please.' },
            ],
          },
          {
            parts: [
              { text: 'Oh, you are busy? ' },
              { text: "I won't", tone: 'a' },
              { text: ' bother you right now.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you ready to order?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, ' },
              { text: "I'll have", tone: 'a' },
              { text: ' the salmon bento and hot green tea, please.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Reacting with so and In that case',
        explain: 'Use so to link a reason in one sentence, or In that case, to react to news.',
        image: {
          src: 'assets/grammar/ch-066-b.jpg',
          alt: 'Mina smiling at a ramen shop counter and choosing spicy miso after tonkotsu sells out',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "They're out of tonkotsu, " },
              { text: 'so', tone: 'b', arrow: 'links reason', align: 'left' },
              { text: ' ' },
              { text: "I'll try", tone: 'a', arrow: 'new pick', align: 'left', pos: 'top' },
              { text: ' the spicy miso.' },
            ],
          },
          {
            parts: [
              { text: 'In that case,', tone: 'b', arrow: 'reacts to news', align: 'right' },
              { text: ' ' },
              { text: "I'll wait", tone: 'a', arrow: 'spot choice', align: 'right', pos: 'top' },
              { text: ' at the south gate.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The line is long, ' },
              { text: 'so', tone: 'b' },
              { text: " I'll grab", tone: 'a' },
              { text: ' a rice ball next door.' },
            ],
          },
          {
            parts: [
              { text: 'In that case,', tone: 'b' },
              { text: " we'll meet", tone: 'a' },
              { text: ' inside the bookstore instead.' },
            ],
          },
          {
            parts: [
              { text: 'Cash only? ' },
              { text: 'In that case,', tone: 'b' },
              { text: " I'll stop", tone: 'a' },
              { text: ' at the convenience store ATM.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Sorry, we just sold out of the tonkotsu ramen.' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'In that case,', tone: 'b' },
              { text: " I'll try", tone: 'a' },
              { text: ' the spicy miso instead!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Relaxed choices with I think I'll",
        explain: "Put I think before I'll when you are casually picking what sounds nice.",
        heroes: [
          {
            parts: [
              { text: 'I think', tone: 'b', arrow: 'soft choice', align: 'right' },
              { text: ' ' },
              { text: "I'll walk", tone: 'a', arrow: 'deciding now', align: 'right', pos: 'top' },
              { text: ' home along the river.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "It's sunny outside. " },
              { text: 'I think', tone: 'b' },
              { text: " I'll eat", tone: 'a' },
              { text: ' my bento in the park.' },
            ],
          },
          {
            parts: [
              { text: 'I think', tone: 'b' },
              { text: " I'll take", tone: 'a' },
              { text: ' a quick nap before dinner.' },
            ],
          },
          {
            parts: [
              { text: 'I think', tone: 'b' },
              { text: " I'll try", tone: 'a' },
              { text: ' that new bakery near the station.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you taking the bus home?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The breeze feels nice, so ' },
              { text: 'I think', tone: 'b' },
              { text: " I'll walk", tone: 'a' },
              { text: ' today.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use I'll or I won't + plain word for decisions made right on the spot (I'll grab an umbrella).",
      'Use so to link a reason, or "In that case," to react to news.',
      'Add "I think I\'ll..." when casually picking what sounds nice (I think I\'ll walk home).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Quick spot decisions with I'll",
        instruction: 'Circle the natural phrase for deciding right on the spot.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'What would you like to drink?',
          before: '',
          options: ["I'll have", 'I take'],
          circled: "I'll have",
          after: 'a hot hojicha latte, please.',
        },
        slashItems: [
          {
            id: '066-s1',
            speakerA: 'Oh no, it just started pouring!',
            before: 'Wait a second,',
            options: ["I'll grab", 'I grab'],
            correct: "I'll grab",
            after: 'two umbrellas from the closet.',
          },
          {
            id: '066-s2',
            speakerA: 'Your phone is ringing in the kitchen.',
            before: 'Thanks,',
            options: ["I'll get", 'I getting'],
            correct: "I'll get",
            after: 'it right now.',
          },
          {
            id: '066-s3',
            speakerA: 'This cake is super sweet.',
            before: 'Hmm, then',
            options: ["I won't", "I don't will"],
            correct: "I won't",
            after: 'order a whole slice.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Link with so or In that case',
        instruction: 'Circle so (middle of one line) or In that case, (start of a reply).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "They're out of tuna rice balls,",
          options: ['so', 'In that case,'],
          circled: 'so',
          after: "I'll get salmon instead.",
        },
        slashItems: [
          {
            id: '066-s4',
            speakerA: 'The cafe closes in ten minutes.',
            before: '',
            options: ['In that case,', 'So'],
            correct: 'In that case,',
            after: "I'll get my coffee to go.",
          },
          {
            id: '066-s5',
            before: 'My Suica balance is low,',
            options: ['so', 'In that case,'],
            correct: 'so',
            after: "I'll recharge it at the gate.",
          },
          {
            id: '066-s6',
            speakerA: 'Aoi is already waiting on Platform 3.',
            before: '',
            options: ['In that case,', 'So'],
            correct: 'In that case,',
            after: "I'll head straight up the stairs.",
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Say your quick choice with I'll",
        instruction: "Finish each decision using I'll or I think I'll.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "It's cold, so",
          cue: 'wear my scarf',
          answer: "I'll wear my scarf",
          after: 'today.',
        },
        transformItems: [
          {
            id: '066-t1',
            before: 'Tonkotsu is sold out, so',
            cue: 'try the spicy miso',
            accepted: ["I'll try the spicy miso", 'I will try the spicy miso'],
            displayAnswer: "I'll try the spicy miso",
            after: 'instead.',
          },
          {
            id: '066-t2',
            before: 'In that case,',
            cue: 'take the next train',
            accepted: ["I'll take the next train", 'I will take the next train'],
            displayAnswer: "I'll take the next train",
            after: 'at 8:15.',
          },
          {
            id: '066-t3',
            before: "I'm tired, so",
            cue: 'I think / go to bed',
            accepted: ["I think I'll go to bed", 'I think I will go to bed'],
            displayAnswer: "I think I'll go to bed",
            after: 'early tonight.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '066-own',
      cue: "Imagine your first menu pick is sold out. Write a quick spot decision using so or In that case and I'll.",
      example: "They're out of matcha cake, so I'll have the cheesecake instead.",
      placeholder: "They're out of ..., so I'll ...",
      checkRule: {
        groups: [
          ["\\b(i'll|i will|i won't|we'll|we will)\\s+[a-z]+"],
          ['\\b(so|in that case|i think)\\b'],
        ],
        minWords: 5,
        hint: "Use so or In that case, and decide on the spot with I'll + plain word.",
        success: 'Smooth spot decision! Great phrase to use at cafes too.',
      },
    },
  },

  /* ============================================================================
   * 067 · Future maybes
   * ========================================================================== */
  {
    id: '067',
    number: 67,
    sectionId: 5,
    stage: 2,
    title: 'Future maybes',
    subtitle: 'might / might not + plain word for a 50/50 future possibility (same for every person).',
    patternPreview: 'might and might not',
    coverLeft: 'assets/grammar/ch-067-a.jpg',
    coverRight: 'assets/grammar/ch-067-b.jpg',
    searchTerms:
      "067 67 future maybes might and might not 1. might / might not + plain word for a 50/50 future possibility (same for every person). 2. pair naturally with i'm not sure or i don't know.",
    colorKey: {
      aLabel: '50/50 maybe (might / might not)',
      bLabel: 'Undecided opener (not sure)',
    },
    points: [
      {
        number: 1,
        title: '50/50 chances with might and might not',
        explain: 'Use might or might not + plain word for a 50/50 chance. Might never changes.',
        image: {
          src: 'assets/grammar/ch-067-a.jpg',
          alt: 'Sora looking out at cloudy skies with hiking boots resting by the doorway',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'might', tone: 'a', arrow: '50/50 maybe', align: 'right' },
              { text: ' ' },
              { text: 'hike', tone: 'a', arrow: 'plain word', align: 'right', pos: 'top' },
              { text: ' Mount Takao on Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'might not', tone: 'a', arrow: 'two words', align: 'right' },
              { text: ' come to the office tomorrow.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Person' },
            { label: 'might / might not', tone: 'a' },
            { label: 'Plain word' },
            { label: 'Future detail' },
          ],
          rows: [
            [
              { text: 'I' },
              { text: 'might', tone: 'a' },
              { text: 'hike' },
              { text: 'Mount Takao on Sunday.' },
            ],
            [
              { text: 'Yuki' },
              { text: 'might', tone: 'a' },
              { text: 'visit' },
              { text: 'Kamakura next weekend.' },
            ],
            [
              { text: 'It' },
              { text: 'might', tone: 'a' },
              { text: 'rain' },
              { text: 'after six tonight.' },
            ],
            [
              { text: 'We' },
              { text: 'might not', tone: 'a' },
              { text: 'go' },
              { text: 'anywhere on Sunday.' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never stack Maybe I might... (pick one!). Never add to (say might go, not might to go), and use two-word might not.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Take an umbrella. It ' },
              { text: 'might rain', tone: 'a' },
              { text: ' on your way home.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'might move', tone: 'a' },
              { text: ' closer to Yokohama next spring.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'might not have', tone: 'a' },
              { text: ' time for dessert before the train.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is Taro joining us for karaoke?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He ' },
              { text: 'might stop', tone: 'a' },
              { text: ' by later, or he ' },
              { text: 'might not make', tone: 'a' },
              { text: ' it.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Pairing with I'm not sure and I don't know",
        explain: "Start with I'm not sure or I don't know, then add might for open plans.",
        image: {
          src: 'assets/grammar/ch-067-b.jpg',
          alt: 'Two friends talking over coffee while weighing two relaxed weekend ideas',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "I'm not sure", tone: 'b', arrow: 'open opener', align: 'right' },
              { text: ' yet, so I ' },
              { text: 'might hike', tone: 'a', arrow: '50/50 plan', align: 'right', pos: 'top' },
              { text: ' Mount Takao.' },
            ],
          },
          {
            parts: [
              { text: "I don't know", tone: 'b', arrow: 'undecided', align: 'right' },
              { text: ' yet. I ' },
              { text: 'might not go', tone: 'a', arrow: 'maybe stay in', align: 'right', pos: 'top' },
              { text: ' anywhere.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday American talk, might is the relaxed default for 50/50 plans ("I might go"). May means nearly the same thing, just slightly more formal or careful.',
        },
        moreExamples: [
          {
            parts: [
              { text: "I'm not sure", tone: 'b' },
              { text: ' about dinner. We ' },
              { text: 'might cook', tone: 'a' },
              { text: ' udon at home.' },
            ],
          },
          {
            parts: [
              { text: "I don't know", tone: 'b' },
              { text: ' when Ren finishes. He ' },
              { text: 'might be', tone: 'a' },
              { text: ' ten minutes late.' },
            ],
          },
          {
            parts: [
              { text: "I'm not sure", tone: 'b' },
              { text: ' about Saturday, so I ' },
              { text: 'might just read', tone: 'a' },
              { text: ' at a cafe.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Any plans for Sunday?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'm not sure", tone: 'b' },
              { text: ' yet. I ' },
              { text: 'might hike', tone: 'a' },
              { text: ' Mount Takao, or I ' },
              { text: 'might not go', tone: 'a' },
              { text: ' anywhere.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use might or might not + plain word for a 50/50 future chance (I might hike Sunday).',
      'Start open plans with "I\'m not sure" or "I don\'t know," then add might.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Clean might and might not',
        instruction: 'Circle the correct way to say a 50/50 future maybe.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Take a jacket because it',
          options: ['might get', 'might to get'],
          circled: 'might get',
          after: 'chilly by evening.',
        },
        slashItems: [
          {
            id: '067-s1',
            before: 'Aoi',
            options: ['might visit', 'mights visit'],
            correct: 'might visit',
            after: 'her aunt in Nagano next month.',
          },
          {
            id: '067-s2',
            before: 'I am tired today, so',
            options: ['I might stay', 'maybe I might stay'],
            correct: 'I might stay',
            after: 'home tonight.',
          },
          {
            id: '067-s3',
            before: 'That small ramen bar',
            options: ['might not take', 'might not to take'],
            correct: 'might not take',
            after: 'credit cards.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Rewrite with might or might not',
        instruction: 'Rewrite each "maybe" idea using might or might not (drop maybe).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "I'm not sure, so",
          cue: 'maybe I will cook',
          answer: 'I might cook',
          after: 'curry tonight.',
        },
        transformItems: [
          {
            id: '067-t1',
            before: "I don't know yet, so",
            cue: 'maybe I will hike',
            accepted: ['I might hike'],
            displayAnswer: 'I might hike',
            after: 'Mount Takao on Sunday.',
          },
          {
            id: '067-t2',
            before: 'The clouds look thick, so',
            cue: 'maybe it will rain',
            accepted: ['it might rain'],
            displayAnswer: 'it might rain',
            after: 'later tonight.',
          },
          {
            id: '067-t3',
            before: "I'm not sure about Friday, so",
            cue: 'maybe we will not go',
            accepted: ['we might not go'],
            displayAnswer: 'we might not go',
            after: 'out after work.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '067-own',
      cue: "Write one open weekend maybe using I'm not sure or I don't know with might or might not.",
      example: "I'm not sure about Sunday yet, so I might visit a bookstore or I might not go out.",
      placeholder: "I'm not sure yet, so I might ...",
      checkRule: {
        groups: [
          ['\\bmight(\\s+not)?\\s+[a-z]+'],
          ["\\b(not sure|don't know|do not know|unsure|yet)\\b"],
        ],
        minWords: 5,
        hint: "Start with I'm not sure or I don't know, and add might or might not + plain word.",
        success: 'Relaxed and natural! No stacked "maybe + might".',
      },
    },
  },

  /* ============================================================================
   * 068 · Advice and gentle ideas
   * ========================================================================== */
  {
    id: '068',
    number: 68,
    sectionId: 5,
    stage: 2,
    title: 'Advice and gentle ideas',
    subtitle: "should / shouldn't + plain word to recommend or warn.",
    patternPreview: 'should vs. could',
    coverLeft: 'assets/grammar/ch-068-a.jpg',
    coverRight: 'assets/grammar/ch-068-b.jpg',
    searchTerms:
      "068 68 advice and gentle ideas should vs. could 1. should / shouldn't + plain word to recommend or warn. 2. could + plain word for a relaxed, zero-pressure suggestion. 3. offer two ideas cleanly with could ..",
    colorKey: {
      aLabel: "Advice & warning (should / shouldn't)",
      bLabel: 'Gentle idea (could)',
    },
    points: [
      {
        number: 1,
        title: "Recommending or warning: should and shouldn't",
        explain: "Use should or shouldn't + plain word to give clear advice or a friendly warning.",
        image: {
          src: 'assets/grammar/ch-068-a.jpg',
          alt: 'Friend offering a rice ball and water bottle before a morning mountain hike',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'You ' },
              { text: "shouldn't", tone: 'a', arrow: 'clear warning', align: 'right' },
              { text: ' ' },
              { text: 'skip', tone: 'a', arrow: 'plain word', align: 'right', pos: 'top' },
              { text: ' breakfast before the hike.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: 'should', tone: 'a', arrow: 'strong tip', align: 'right' },
              { text: ' reserve Shinkansen seats during Golden Week.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Tone' },
            { label: 'Helper' },
            { label: 'Plain word' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'Clear advice' },
              { text: 'should', tone: 'a' },
              { text: 'try' },
              { text: 'You should try the yuzu ramen.' },
            ],
            [
              { text: 'Friendly warning' },
              { text: "shouldn't", tone: 'a' },
              { text: 'skip' },
              { text: "You shouldn't skip breakfast." },
            ],
            [
              { text: 'Zero-pressure idea' },
              { text: 'could', tone: 'b' },
              { text: 'grab' },
              { text: 'We could grab rice balls.' },
            ],
            [
              { text: 'Two easy ideas' },
              { text: 'could ... or', tone: 'b' },
              { text: 'walk / ride' },
              { text: 'We could walk or take the bus.' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: 'should bring', tone: 'a' },
              { text: ' cash for small temple shops.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: "shouldn't drink", tone: 'a' },
              { text: ' espresso right before bed.' },
            ],
          },
          {
            parts: [
              { text: 'Should we', tone: 'a' },
              { text: ' leave ten minutes early for the train?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: "I'm heading to Kyoto during cherry blossom week." }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nice! You ' },
              { text: 'should book', tone: 'a' },
              { text: ' your hotel early, and you ' },
              { text: "shouldn't wait", tone: 'a' },
              { text: ' until noon for Kiyomizu Temple.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Zero-pressure ideas with could',
        explain: 'Use could + plain word for a relaxed, friendly idea with no pressure.',
        image: {
          src: 'assets/grammar/ch-068-b.jpg',
          alt: 'Two smiling friends outside a cozy station cafe and rice ball stand choosing lunch',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'We ' },
              { text: 'could', tone: 'b', arrow: 'gentle idea', align: 'right' },
              { text: ' ' },
              { text: 'stop', tone: 'b', arrow: 'plain word', align: 'right', pos: 'top' },
              { text: ' by the station cafe first.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Could isn\'t only for past skills; here it softens an idea into a zero-pressure "maybe." Using should for casual plans can sound bossy, and never add to after should or could.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: 'could rent', tone: 'b' },
              { text: ' a bike along the Kamo River.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'could meet', tone: 'b' },
              { text: ' at the bookstore if it rains.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: 'could ask', tone: 'b' },
              { text: ' Mina for her favorite ramen list.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where should we get lunch near Shibuya?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'We ' },
              { text: 'could try', tone: 'b' },
              { text: ' that quiet soba shop behind the park.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Offering two options: could ... or ...',
        explain: 'Offer two relaxed ideas with could ... or ... and only say could once.',
        heroes: [
          {
            parts: [
              { text: 'We ' },
              { text: 'could', tone: 'b', arrow: 'say once', align: 'right' },
              { text: ' grab rice balls ' },
              { text: 'or', tone: 'b', arrow: 'option 2', align: 'left' },
              { text: ' eat at the cafe.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'could', tone: 'b' },
              { text: ' walk to Ueno ' },
              { text: 'or', tone: 'b' },
              { text: ' take the Yamanote Line.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: 'could', tone: 'b' },
              { text: ' stay in Osaka ' },
              { text: 'or', tone: 'b' },
              { text: ' take a quick train to Kobe.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'could', tone: 'b' },
              { text: ' watch a movie ' },
              { text: 'or', tone: 'b' },
              { text: ' play board games at home.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What do you feel like doing before the train?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'We ' },
              { text: 'could', tone: 'b' },
              { text: ' grab rice balls ' },
              { text: 'or', tone: 'b' },
              { text: ' sit at the station cafe.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use should or shouldn't + plain word for clear advice or a friendly warning.",
      'Use could + plain word for relaxed, zero-pressure ideas (We could stop by a cafe).',
      'Offer two easy options with could ... or ... and say could only once.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Advice with should and shouldn't",
        instruction: 'Circle the right advice form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'You',
          options: ['should wear', 'should to wear'],
          circled: 'should wear',
          after: 'good walking shoes in Kyoto.',
        },
        slashItems: [
          {
            id: '068-s1',
            before: 'You',
            options: ["shouldn't skip", 'should skip'],
            correct: "shouldn't skip",
            after: 'breakfast before a long mountain hike.',
          },
          {
            id: '068-s2',
            before: 'Yuki',
            options: ['should rest', 'should resting'],
            correct: 'should rest',
            after: 'at home if she has a fever.',
          },
          {
            id: '068-s3',
            before: 'You',
            options: ["shouldn't miss", "shouldn't to miss"],
            correct: "shouldn't miss",
            after: 'the last train at 11:50.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Choose advice (should) or relaxed idea (could)',
        instruction: 'Circle should for a real warning, or could for a chill suggestion.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: "I don't know what to eat tonight.",
          before: 'We',
          options: ['could', 'should'],
          circled: 'could',
          after: 'make curry or order pizza.',
        },
        slashItems: [
          {
            id: '068-s4',
            speakerA: 'My bag feels open on this packed train.',
            before: 'Whoa, you',
            options: ['should', 'could'],
            correct: 'should',
            after: 'zip it right away.',
          },
          {
            id: '068-s5',
            speakerA: 'We have an extra hour before the movie.',
            before: 'We',
            options: ['could', 'should'],
            correct: 'could',
            after: 'browse the bookstore next door.',
          },
          {
            id: '068-s6',
            speakerA: 'Any ideas for our Sunday afternoon?',
            before: 'We',
            options: ['could', 'should'],
            correct: 'could',
            after: 'walk around Yoyogi Park.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Offer two options with could ... or ...',
        instruction: 'Join each pair of ideas cleanly using could ... or ....',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'We',
          cue: 'walk / take the bus',
          answer: 'could walk or take the bus',
          after: 'to the park.',
        },
        transformItems: [
          {
            id: '068-t1',
            before: 'We',
            cue: 'grab rice balls / eat at the cafe',
            accepted: ['could grab rice balls or eat at the cafe'],
            displayAnswer: 'could grab rice balls or eat at the cafe',
            after: 'before the hike.',
          },
          {
            id: '068-t2',
            before: 'You',
            cue: 'visit Nara / stay in Kyoto',
            accepted: ['could visit Nara or stay in Kyoto'],
            displayAnswer: 'could visit Nara or stay in Kyoto',
            after: 'on Sunday.',
          },
          {
            id: '068-t3',
            before: 'We',
            cue: 'cook pasta / get ramen',
            accepted: ['could cook pasta or get ramen'],
            displayAnswer: 'could cook pasta or get ramen',
            after: 'for dinner tonight.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '068-own',
      cue: "Give a friend one tip with should or shouldn't, or offer two casual ideas with could ... or ....",
      example: 'You should pack a light rain jacket, and we could grab rice balls or eat at the station cafe.',
      placeholder: 'You should ... / We could ... or ...',
      checkRule: {
        groups: [["\\b(should|shouldn't|should not|could)\\s+[a-z]+"]],
        minWords: 5,
        hint: "Use should, shouldn't, or could followed straight by a plain doing word (no to).",
        success: 'Warm and helpful! Notice how relaxed could sounds.',
      },
    },
  },

  /* ============================================================================
   * 069 · Just finished with a result now
   * ========================================================================== */
  {
    id: '069',
    number: 69,
    sectionId: 5,
    stage: 2,
    title: 'Just finished with a result now',
    subtitle: "Use have / has + third verb form when a recent action affects right now (haven't / hasn't, Have you...?).",
    patternPreview: 'have / has + just + third form',
    coverLeft: 'assets/grammar/ch-069-a.jpg',
    coverRight: 'assets/grammar/ch-069-b.jpg',
    searchTerms:
      "069 69 just finished with a result now have / has + just + third form 1. have / has + third verb form when a recent action affects right now (haven't / hasn't, have you...?). 2. tuck just right between have / has and the verb (i'v",
    colorKey: {
      aLabel: 'Helper (have / has + just)',
      bLabel: 'Third form (result now)',
    },
    points: [
      {
        number: 1,
        title: 'Finished recently with a result now',
        explain: 'Use have or has + third form when a recent action changes right now.',
        image: {
          src: 'assets/grammar/ch-069-a.jpg',
          alt: 'Clean sparkling kitchen counter and empty dish rack in a bright apartment',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'has', tone: 'a', arrow: 'for he/she/it', align: 'right' },
              { text: ' ' },
              { text: 'finished', tone: 'b', arrow: 'third form', align: 'right', pos: 'top' },
              { text: ' the dishes, so the sink is clear.' },
            ],
          },
          {
            parts: [
              { text: 'Have', tone: 'a', arrow: 'flip to ask', align: 'right' },
              { text: ' you ' },
              { text: 'checked', tone: 'b', arrow: 'third form', align: 'right', pos: 'top' },
              { text: ' the train app?' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Person' },
            { label: 'have / has', tone: 'a' },
            { label: 'just', tone: 'a' },
            { label: 'Third form', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I' },
              { text: "'ve", tone: 'a' },
              { text: 'just', tone: 'a' },
              { text: 'wiped the counter.', tone: 'b' },
            ],
            [
              { text: 'Ren' },
              { text: 'has', tone: 'a' },
              { text: 'just', tone: 'a' },
              { text: 'done the dishes.', tone: 'b' },
            ],
            [
              { text: 'We' },
              { text: "haven't", tone: 'a' },
              { text: '-' },
              { text: 'opened the box.', tone: 'b' },
            ],
            [
              { text: 'She' },
              { text: "hasn't", tone: 'a' },
              { text: '-' },
              { text: 'left the office.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why use have/has instead of plain past? It bridges the past to right now: "Ren has finished" means the sink is clean now. In casual US speech, plain past ("just finished") is also common.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'have charged', tone: 'b' },
              { text: ' my Suica card, so we are ready.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: "hasn't packed", tone: 'a' },
              { text: ' her umbrella.' },
            ],
          },
          {
            parts: [
              { text: 'Have', tone: 'a' },
              { text: ' you ' },
              { text: 'booked', tone: 'b' },
              { text: ' the cafe table?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have', tone: 'a' },
              { text: ' you ' },
              { text: 'locked', tone: 'b' },
              { text: ' the balcony door?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I ' },
              { text: 'have', tone: 'a' },
              { text: '. We can head out now.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Moments ago: tuck just in the middle',
        explain: 'Put just right between have or has and the third form for moments ago.',
        image: {
          src: 'assets/grammar/ch-069-b.jpg',
          alt: 'Hand gesturing kindly beside a freshly wiped cafe counter with a damp cloth',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "Don't lean there! " },
              { text: "I've just", tone: 'a', arrow: 'just goes inside', align: 'left' },
              { text: ' ' },
              { text: 'wiped', tone: 'b', arrow: 'third form', align: 'right', pos: 'top' },
              { text: ' the counter.' },
            ],
          },
          {
            parts: [
              { text: 'The train ' },
              { text: 'has just', tone: 'a', arrow: 'moments ago', align: 'right' },
              { text: ' ' },
              { text: 'arrived', tone: 'b', arrow: 'third form', align: 'right', pos: 'top' },
              { text: ' at Platform 5.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Careful, the mug is hot! ' },
              { text: "I've just", tone: 'a' },
              { text: ' ' },
              { text: 'poured', tone: 'b' },
              { text: ' the tea.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: 'has just', tone: 'a' },
              { text: ' ' },
              { text: 'landed', tone: 'b' },
              { text: ' at Haneda Airport.' },
            ],
          },
          {
            parts: [
              { text: "We've just", tone: 'a' },
              { text: ' ' },
              { text: 'ordered', tone: 'b' },
              { text: ' two bowls of ramen.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Ooh, this bread smells amazing!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Right? The baker ' },
              { text: 'has just', tone: 'a' },
              { text: ' ' },
              { text: 'pulled', tone: 'b' },
              { text: ' it out of the oven.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Key irregular third forms',
        explain: 'Common verbs use a special third form after have or has: been, eaten, seen, done, left.',
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'has just', tone: 'a', arrow: 'helper + just', align: 'right' },
              { text: ' ' },
              { text: 'done', tone: 'b', arrow: 'not did', align: 'right', pos: 'top' },
              { text: ' the dishes.' },
            ],
          },
          {
            parts: [
              { text: "We've just", tone: 'a', arrow: 'have + just', align: 'right' },
              { text: ' ' },
              { text: 'eaten', tone: 'b', arrow: 'not ate', align: 'right', pos: 'top' },
              { text: ' lunch, so we are full.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: "Always use the third form after have or has (I've eaten and I've seen, never I've ate or I've saw). Put just after have, not before.",
        },
        moreExamples: [
          {
            parts: [
              { text: 'Too late! The bus ' },
              { text: 'has just', tone: 'a' },
              { text: ' ' },
              { text: 'left', tone: 'b' },
              { text: ' the stop.' },
            ],
          },
          {
            parts: [
              { text: 'Have', tone: 'a' },
              { text: ' you ' },
              { text: 'seen', tone: 'b' },
              { text: ' my IC card holder?' },
            ],
          },
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'has', tone: 'a' },
              { text: ' ' },
              { text: 'been', tone: 'b' },
              { text: ' busy all morning.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Want to grab a snack at the bakery?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Thanks, but ' },
              { text: "I've just", tone: 'a' },
              { text: ' ' },
              { text: 'eaten', tone: 'b' },
              { text: ' a huge bento!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use have or has + third form when a recent action changes right now (has finished).',
      "Tuck just right between have/has and the third form for moments ago (I've just wiped it).",
      'Use special third forms after have/has for common verbs (been, eaten, seen, done, left).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Match have / has with the person',
        instruction: 'Circle the right helper for each recent action.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken',
          options: ['has', 'have'],
          circled: 'has',
          after: 'finished his coffee, so we can leave.',
        },
        slashItems: [
          {
            id: '069-s1',
            before: 'My sister',
            options: ['has', 'have'],
            correct: 'has',
            after: 'cleaned the kitchen table.',
          },
          {
            id: '069-s2',
            before: 'We',
            options: ["haven't", "hasn't"],
            correct: "haven't",
            after: 'checked our suitcases at the counter.',
          },
          {
            id: '069-s3',
            before: '',
            options: ['Have you', 'Has you'],
            correct: 'Have you',
            after: 'locked the front door?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Tuck just right into the middle',
        instruction: 'Build each "moments ago" phrase with have/has + just + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "Don't lean there!",
          cue: 'I / wipe',
          answer: "I've just wiped",
          after: 'the counter.',
        },
        transformItems: [
          {
            id: '069-t1',
            before: 'The sink is empty because',
            cue: 'Ren / do',
            accepted: ['Ren has just done', "Ren's just done"],
            displayAnswer: 'Ren has just done',
            after: 'the dishes.',
          },
          {
            id: '069-t2',
            before: 'Hurry up!',
            cue: 'the train / arrive',
            accepted: ['the train has just arrived', "the train's just arrived"],
            displayAnswer: 'the train has just arrived',
            after: 'at Platform 3.',
          },
          {
            id: '069-t3',
            before: 'Smells great!',
            cue: 'I / brew',
            accepted: ["I've just brewed", 'I have just brewed'],
            displayAnswer: "I've just brewed",
            after: 'fresh green tea.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Pick the true third form',
        instruction: 'Circle the correct third form after have or has.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "No thanks, I've just",
          options: ['eaten', 'ate'],
          circled: 'eaten',
          after: 'a bowl of udon.',
        },
        slashItems: [
          {
            id: '069-s4',
            before: 'Have you',
            options: ['seen', 'saw'],
            correct: 'seen',
            after: 'my blue folding umbrella?',
          },
          {
            id: '069-s5',
            before: 'Hana has just',
            options: ['done', 'did'],
            correct: 'done',
            after: 'her laundry.',
          },
          {
            id: '069-s6',
            before: 'Oh no, the airport bus has just',
            options: ['left', 'leaved'],
            correct: 'left',
            after: 'the station.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '069-own',
      cue: 'Write one thing you or someone else has just finished right now using have/has + just.',
      example: "I've just made a fresh cup of matcha, so the kitchen smells wonderful.",
      placeholder: "I've just ... / ... has just ...",
      checkRule: {
        groups: [["\\b(have|has|'ve|'s)\\s+just\\s+[a-z]+"]],
        minWords: 5,
        hint: "Put just right between have/'ve/has and the third verb form (like I've just finished...).",
        success: 'Spot on! You tucked just right into the middle.',
      },
    },
  },

  /* ============================================================================
   * 070 · Saying something happened or will happen
   * ========================================================================== */
  {
    id: '070',
    number: 70,
    sectionId: 5,
    stage: 2,
    title: 'Saying something happened or will happen',
    subtitle: 'Past events: there was / there were.',
    patternPreview: 'there was / has been / will be',
    coverLeft: 'assets/grammar/ch-070-a.jpg',
    coverRight: 'assets/grammar/ch-070-b.jpg',
    searchTerms:
      '070 70 saying something happened or will happen there was / has been / will be 1. past events: there was / there were. 2. fresh news: there has been (one) / there have been (2+). 3. future events: there will be or there is going to be.',
    colorKey: {
      aLabel: 'Past & fresh news (there was / has been)',
      bLabel: 'Future events (there will be)',
    },
    points: [
      {
        number: 1,
        title: 'Past events: there was and there were',
        explain: 'Use there was for one past event and there were for two or more.',
        image: {
          src: 'assets/grammar/ch-070-a.jpg',
          alt: 'Train platform sign showing a Chuo Line delay announcement while commuters check the board',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'There was', tone: 'a', arrow: 'one past event', align: 'right' },
              { text: ' a small earthquake last night.' },
            ],
          },
          {
            parts: [
              { text: 'There were', tone: 'a', arrow: 'two or more', align: 'right' },
              { text: ' huge crowds at Shibuya Crossing.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Here "there" just announces an event, not a location. Never say "Yesterday had an earthquake." Lead with There was (past), There has been (fresh news), or There will be (future).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There was', tone: 'a' },
              { text: ' a summer festival near the river last Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'There were', tone: 'a' },
              { text: ' two long delays on the highway yesterday.' },
            ],
          },
          {
            parts: [
              { text: "There wasn't", tone: 'a' },
              { text: ' much wind during the morning walk.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you wake up around 3 a.m.?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'There was', tone: 'a' },
              { text: ' a quick earthquake.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Fresh news: there has been / there have been',
        explain: 'Use there has been (one) or there have been (two or more) for fresh news.',
        image: {
          src: 'assets/grammar/ch-070-b.jpg',
          alt: 'Bright summer fireworks blooming over a Tokyo river with people watching along the bank',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'There has been', tone: 'a', arrow: 'fresh news, one', align: 'right' },
              { text: ' a signal problem on the Chuo Line.' },
            ],
          },
          {
            parts: [
              { text: 'There have been', tone: 'a', arrow: 'fresh news, 2+', align: 'right' },
              { text: ' three train delays this morning.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Time' },
            { label: 'One event' },
            { label: 'Two or more events' },
          ],
          rows: [
            [
              { text: 'Past' },
              { text: 'There was a storm.', tone: 'a' },
              { text: 'There were two delays.', tone: 'a' },
            ],
            [
              { text: 'Fresh news' },
              { text: 'There has been a delay.', tone: 'a' },
              { text: 'There have been three delays.', tone: 'a' },
            ],
            [
              { text: 'Future' },
              { text: 'There will be a festival.', tone: 'b' },
              { text: 'There will be fireworks.', tone: 'b' },
            ],
            [
              { text: 'Forecast / sign' },
              { text: "There's going to be rain.", tone: 'b' },
              { text: 'There are going to be crowds.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, "There has been" usually shrinks to "There\'s been" ("There\'s been a delay"). Listen for "been" right after "There\'s" to catch fresh news.',
        },
        moreExamples: [
          {
            parts: [
              { text: "There's been", tone: 'a' },
              { text: ' a big change in the bus schedule.' },
            ],
          },
          {
            parts: [
              { text: 'There have been', tone: 'a' },
              { text: ' lots of rainy days this June.' },
            ],
          },
          {
            parts: [
              { text: 'Has there been', tone: 'a' },
              { text: ' any update from the airline?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Why is the platform so crowded right now?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'There has been', tone: 'a' },
              { text: ' a signal problem on the Chuo Line.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Future events: there will be / going to be',
        explain: 'Use there will be or there is going to be for upcoming events and weather.',
        heroes: [
          {
            parts: [
              { text: 'There will be', tone: 'b', arrow: 'coming up', align: 'right' },
              { text: ' a fireworks festival on Saturday.' },
            ],
          },
          {
            parts: [
              { text: "There's going to be", tone: 'b', arrow: 'clear sign', align: 'right' },
              { text: ' heavy rain tonight.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'There will be', tone: 'b' },
              { text: ' a short team meeting at 10 a.m.' },
            ],
          },
          {
            parts: [
              { text: "There won't be", tone: 'b' },
              { text: ' any seats left after six.' },
            ],
          },
          {
            parts: [
              { text: 'There are going to be', tone: 'b' },
              { text: ' food stalls all along the river.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is anything fun happening this weekend?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'There will be', tone: 'b' },
              { text: ' a fireworks festival on Saturday night.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use there was (one) or there were (two or more) to announce past events.',
      'Use there has been or there have been to announce fresh news affecting now.',
      "Use there will be or there's going to be for upcoming events and weather.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Past events: there was / there were',
        instruction: 'Circle the natural English opener for each past event.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['There was', 'Yesterday had'],
          circled: 'There was',
          after: 'a small earthquake at midnight.',
        },
        slashItems: [
          {
            id: '070-s1',
            before: '',
            options: ['There was', 'There were'],
            correct: 'There were',
            after: 'two great jazz bands at the park yesterday.',
          },
          {
            id: '070-s2',
            before: '',
            options: ['There was', 'Last night had'],
            correct: 'There was',
            after: 'a sudden storm over Osaka.',
          },
          {
            id: '070-s3',
            before: '',
            options: ['There was', 'There were'],
            correct: 'There was',
            after: 'a long line outside the ramen shop.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Fresh news: has been vs. have been',
        instruction: 'Circle there has been for one thing, or there have been for two or more.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['There has been', 'There have been'],
          circled: 'There has been',
          after: 'a signal problem on the Chuo Line.',
        },
        slashItems: [
          {
            id: '070-s4',
            before: '',
            options: ['There has been', 'There have been'],
            correct: 'There have been',
            after: 'four typhoons already this season.',
          },
          {
            id: '070-s5',
            before: '',
            options: ['There has been', 'There have been'],
            correct: 'There has been',
            after: 'an accident near the station entrance.',
          },
          {
            id: '070-s6',
            before: '',
            options: ['There has been', 'There have been'],
            correct: 'There have been',
            after: 'lots of visitors in Kyoto this week.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Upcoming events with there will be',
        instruction: 'Turn each calendar note into a future line with there will be or there is going to be.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'a fireworks festival',
          answer: 'There will be a fireworks festival',
          after: 'on Saturday.',
        },
        transformItems: [
          {
            id: '070-t1',
            cue: 'a team meeting',
            accepted: [
              'There will be a team meeting',
              "There'll be a team meeting",
              'There is going to be a team meeting',
              "There's going to be a team meeting",
            ],
            displayAnswer: 'There will be a team meeting',
            after: "at three o'clock.",
          },
          {
            id: '070-t2',
            cue: 'heavy rain',
            accepted: [
              "There's going to be heavy rain",
              'There is going to be heavy rain',
              'There will be heavy rain',
              "There'll be heavy rain",
            ],
            displayAnswer: "There's going to be heavy rain",
            after: 'tonight.',
          },
          {
            id: '070-t3',
            cue: 'a flea market',
            accepted: [
              'There will be a flea market',
              "There'll be a flea market",
              'There is going to be a flea market',
              "There's going to be a flea market",
            ],
            displayAnswer: 'There will be a flea market',
            after: 'at Yoyogi Park on Sunday.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '070-own',
      cue: 'Write one line about a past, fresh, or upcoming event using there was, there has been, or there will be.',
      example: 'There will be a night market near our station this Saturday.',
      placeholder: 'There was / There has been / There will be ...',
      checkRule: {
        groups: [
          [
            "\\bthere\\s+(was|were|has\\s+been|have\\s+been|'s\\s+been|will\\s+be|'ll\\s+be|is\\s+going\\s+to\\s+be|'s\\s+going\\s+to\\s+be|are\\s+going\\s+to\\s+be)\\b",
          ],
        ],
        minWords: 5,
        hint: 'Start with There was, There were, There has been, There have been, or There will be.',
        success: 'Clean event opener! Zero "Yesterday had..." slips.',
      },
    },
  },

  /* ============================================================================
   * 071 · Back already, or still away?
   * ========================================================================== */
  {
    id: '071',
    number: 71,
    sectionId: 5,
    stage: 2,
    title: 'Back already, or still away?',
    subtitle: "Have you ever... / have been to for life experiences when you're back home.",
    patternPreview: 'been to vs. gone to, dropping have',
    coverLeft: 'assets/grammar/ch-071-a.jpg',
    coverRight: 'assets/grammar/ch-071-b.jpg',
    searchTerms:
      "071 71 back already, or still away? been to vs. gone to, dropping have 1. have you ever... / have been to for life experiences when you're back home. 2. has gone to means they went and are still away right now. 3. drop have the mom",
    colorKey: {
      aLabel: 'Back home & life trips (been to)',
      bLabel: 'Still away now (gone to)',
    },
    points: [
      {
        number: 1,
        title: 'Back already & life trips: been to',
        explain: 'Use have or has been to when someone went and came back, or for life experiences.',
        image: {
          src: 'assets/grammar/ch-071-a.jpg',
          alt: 'Smiling woman standing back indoors holding letters and a parcel with her jacket over her arm',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'has been to', tone: 'a', arrow: 'back home now', align: 'right' },
              { text: ' the post office.' },
            ],
          },
          {
            parts: [
              { text: 'Have you ever', tone: 'a', arrow: 'in your life', align: 'right' },
              { text: ' ' },
              { text: 'been to', tone: 'a', arrow: 'visited & back', align: 'left', pos: 'top' },
              { text: ' Hokkaido?' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Where are they now?' },
            { label: 'Pattern' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'Back indoors now' },
              { text: 'have / has been to', tone: 'a' },
              { text: 'Yuki has been to the post office.', tone: 'a' },
            ],
            [
              { text: 'Life experience' },
              { text: 'Have you ever been to', tone: 'a' },
              { text: 'Have you ever been to Hokkaido?', tone: 'a' },
            ],
            [
              { text: 'Still out / away now' },
              { text: 'have / has gone to', tone: 'b' },
              { text: 'Ren has gone to Hokkaido.', tone: 'b' },
            ],
            [
              { text: 'Finished past time' },
              { text: 'plain past (no have)' },
              { text: 'Yuki went there in 2023.' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: "I've been to", tone: 'a' },
              { text: ' Kyoto three times, and I love it.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'has been to', tone: 'a' },
              { text: ' the bakery, so we have fresh bread here.' },
            ],
          },
          {
            parts: [
              { text: 'Have you ever been to', tone: 'a' },
              { text: ' Naoshima Island?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you ever been to', tone: 'a' },
              { text: ' Hokkaido?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: "I've been to", tone: 'a' },
              { text: ' Sapporo twice.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Still away right now: gone to',
        explain: 'Use has or have gone to when someone left and is still out right now.',
        image: {
          src: 'assets/grammar/ch-071-b.jpg',
          alt: 'Empty wooden chair beside an open door while a man walks away outside down the path',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'has gone to', tone: 'b', arrow: 'still away now', align: 'right' },
              { text: ' Hokkaido for work this week.' },
            ],
          },
          {
            parts: [
              { text: 'His chair is empty. He ' },
              { text: 'has gone to', tone: 'b', arrow: 'not back yet', align: 'left' },
              { text: ' the post office.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Think of "been to" as a round trip (went and returned) and "gone to" as one-way so far (still away). That\'s why you never say "I\'ve gone to Kyoto" once you are back home.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sorry, Ken is not at his desk. He ' },
              { text: 'has gone to', tone: 'b' },
              { text: ' lunch.' },
            ],
          },
          {
            parts: [
              { text: 'My parents ' },
              { text: 'have gone to', tone: 'b' },
              { text: ' Hakone until Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'Where is Sora? She ' },
              { text: "'s gone to", tone: 'b' },
              { text: ' the convenience store.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is Ren in the office today?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, he ' },
              { text: 'has gone to', tone: 'b' },
              { text: ' Hokkaido for work this week.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Drop have with a finished past time',
        explain: 'The moment you name a finished time like in 2023 or last winter, drop have.',
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'went', tone: 'a', arrow: 'plain past', align: 'right', pos: 'top' },
              { text: ' to Hokkaido ' },
              { text: 'in 2023', tone: 'b', arrow: 'finished time', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'visited', tone: 'a', arrow: 'no have here', align: 'right', pos: 'top' },
              { text: ' Kanazawa ' },
              { text: 'last winter', tone: 'b', arrow: 'closed time', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Have/has links to right now, so a closed time like "in 2023" or "last winter" breaks that bridge. Always switch to plain past ("went in 2023," never "have visited in 2023").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'went', tone: 'a' },
              { text: ' to Okinawa ' },
              { text: 'two years ago', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: 'tried', tone: 'a' },
              { text: ' soup curry in Sapporo ' },
              { text: 'last October', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'When ' },
              { text: 'did you go', tone: 'a' },
              { text: ' to Kyoto?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you ever been to', tone: 'a' },
              { text: ' Sapporo?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I ' },
              { text: 'went', tone: 'a' },
              { text: ' there ' },
              { text: 'in 2023', tone: 'b' },
              { text: ' for the snow festival.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use have/has been to for life experiences or trips you already returned from.',
      'Use have/has gone to when someone left and is still away right now.',
      'Drop have and use plain past whenever you name a finished time (went in 2023).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Back home (been to) vs. still away (gone to)',
        instruction: 'Circle been to if they are back, or gone to if they are still away.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Nice parcel! Where did you get that?',
          before: 'Yuki has',
          options: ['been to', 'gone to'],
          circled: 'been to',
          after: 'the post office and just got back.',
        },
        slashItems: [
          {
            id: '071-s1',
            speakerA: 'Is Ren at his desk?',
            before: 'No, he has',
            options: ['been to', 'gone to'],
            correct: 'gone to',
            after: 'Hokkaido for work until Friday.',
          },
          {
            id: '071-s2',
            before: 'Have you ever',
            options: ['been to', 'gone to'],
            correct: 'been to',
            after: 'Osaka Castle?',
          },
          {
            id: '071-s3',
            speakerA: 'Where is Mina right now?',
            before: 'She has',
            options: ['been to', 'gone to'],
            correct: 'gone to',
            after: 'the cafe downstairs for coffee.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Keep have or drop have?',
        instruction: 'Circle plain past whenever you see a finished past time.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki',
          options: ['went', 'has been'],
          circled: 'went',
          after: 'to Hokkaido in 2023.',
        },
        slashItems: [
          {
            id: '071-s4',
            before: 'We',
            options: ['visited', 'have visited'],
            correct: 'visited',
            after: 'Nara Park last spring.',
          },
          {
            id: '071-s5',
            before: 'I',
            options: ["'ve been", 'went'],
            correct: "'ve been",
            after: 'to Kyoto twice in my life.',
          },
          {
            id: '071-s6',
            before: 'Sam',
            options: ['flew', 'has flown'],
            correct: 'flew',
            after: 'to Fukuoka two months ago.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Complete with been to, gone to, or went',
        instruction: 'Fill in each short phrase based on where the person is now.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Yuki (back home now):',
          cue: 'the post office',
          answer: 'has been to the post office',
          after: 'this morning.',
        },
        transformItems: [
          {
            id: '071-t1',
            before: 'Ren (still away now):',
            cue: 'Hokkaido',
            accepted: ['has gone to Hokkaido', "'s gone to Hokkaido"],
            displayAnswer: 'has gone to Hokkaido',
            after: 'for work.',
          },
          {
            id: '071-t2',
            before: 'I (life trip):',
            cue: 'Okinawa',
            accepted: ["'ve been to Okinawa", 'have been to Okinawa'],
            displayAnswer: "'ve been to Okinawa",
            after: 'once.',
          },
          {
            id: '071-t3',
            before: 'Yuki (in 2023):',
            cue: 'Sapporo',
            accepted: ['went to Sapporo'],
            displayAnswer: 'went to Sapporo',
            after: 'in 2023.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '071-own',
      cue: "Write one place you've been to, then say when you went there using plain past (no have).",
      example: "I've been to Kyoto twice, and I went there last autumn with my family.",
      placeholder: "I've been to ..., and I went there ...",
      checkRule: {
        groups: [
          ["\\b(have|has|'ve|'s)\\s+(ever\\s+|never\\s+)?been\\s+to\\b"],
          ['\\b(went|visited|stayed|traveled|travelled|flew|saw|ate|in\\s+20\\d\\d|last\\s+\\w+|ago)\\b'],
        ],
        minWords: 6,
        hint: "Use I've been to + place first, then switch to plain past (like went there last year).",
        success: 'Nailed the switch from life trip to exact past time!',
      },
    },
  },

  /* ============================================================================
   * 072 · Unfinished time, already, and yet
   * ========================================================================== */
  {
    id: '072',
    number: 72,
    sectionId: 5,
    stage: 2,
    title: 'Unfinished time, already, and yet',
    subtitle: 'have / has for still-open time (today, this year) vs. plain past for closed time (yesterday).',
    patternPreview: 'today vs. yesterday, already / yet',
    coverLeft: 'assets/grammar/ch-072-a.jpg',
    coverRight: 'assets/grammar/ch-072-b.jpg',
    searchTerms:
      "072 72 unfinished time, already, and yet today vs. yesterday, already / yet 1. have / has for still-open time (today, this year) vs. plain past for closed time (yesterday). 2. already before the verb (i've already had two cups). 3. yet ",
    colorKey: {
      aLabel: 'Open time & already',
      bLabel: 'Closed time & yet',
    },
    points: [
      {
        number: 1,
        title: 'Still-open time vs. closed past time',
        explain: 'Use have or has for time still open (today, this year), and plain past for closed time (yesterday).',
        image: {
          src: 'assets/grammar/ch-072-a.jpg',
          alt: 'Two coffee cups beside a planner page dated Today on a sunny office desk',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "I've had", tone: 'a', arrow: 'today is open', align: 'right' },
              { text: ' two cups of coffee ' },
              { text: 'today', tone: 'a', arrow: 'not over yet', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'had', tone: 'b', arrow: 'plain past', align: 'right', pos: 'top' },
              { text: ' three cups ' },
              { text: 'yesterday', tone: 'b', arrow: 'closed time', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Time word' },
            { label: 'Status' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'today / this week' },
              { text: 'Still open', tone: 'a' },
              { text: "I've had two cups today.", tone: 'a' },
            ],
            [
              { text: 'this year' },
              { text: 'Still open', tone: 'a' },
              { text: 'Hana has read ten books this year.', tone: 'a' },
            ],
            [
              { text: 'yesterday' },
              { text: 'Closed', tone: 'b' },
              { text: 'I saw Ken yesterday.', tone: 'b' },
            ],
            [
              { text: 'last month' },
              { text: 'Closed', tone: 'b' },
              { text: 'We ate ramen last month.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Watch "this morning": while it is still morning, time is open ("I\'ve had two coffees this morning"). Once afternoon hits, morning is closed ("I had two coffees this morning").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'has worked', tone: 'a' },
              { text: ' from home twice ' },
              { text: 'this week', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'It ' },
              { text: 'rained', tone: 'b' },
              { text: ' hard ' },
              { text: 'last night', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'How many pages ' },
              { text: 'have you read', tone: 'a' },
              { text: ' ' },
              { text: 'this month', tone: 'a' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How much coffee ' },
              { text: 'have you had', tone: 'a' },
              { text: ' ' },
              { text: 'today', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Two cups so far, and I ' },
              { text: 'had', tone: 'b' },
              { text: ' three ' },
              { text: 'yesterday', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Done sooner than expected: already',
        explain: 'Put already right before the main verb in positive lines to show it is done.',
        image: {
          src: 'assets/grammar/ch-072-b.jpg',
          alt: 'Notebook checklist with finished tasks ticked off next to an unfinished report on a laptop',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "I've " },
              { text: 'already', tone: 'a', arrow: 'before main verb', align: 'right' },
              { text: ' ' },
              { text: 'had', tone: 'a', arrow: 'third form', align: 'right', pos: 'top' },
              { text: ' two cups today.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has already', tone: 'a', arrow: 'done early', align: 'right' },
              { text: ' booked the Shinkansen seats.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "We've " },
              { text: 'already', tone: 'a' },
              { text: ' packed our bags for Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'has already', tone: 'a' },
              { text: ' replied to the client.' },
            ],
          },
          {
            parts: [
              { text: "I've " },
              { text: 'already', tone: 'a' },
              { text: ' seen that anime movie twice.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do we still need to buy train tickets?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nope! ' },
              { text: "I've already", tone: 'a' },
              { text: ' booked them on the app.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Not done so far: yet at the end',
        explain: 'Put yet at the end of negatives and questions when you are still waiting.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: "haven't", tone: 'b', arrow: 'negative', align: 'right' },
              { text: ' finished my report ' },
              { text: 'yet', tone: 'b', arrow: 'at the end', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Have', tone: 'b', arrow: 'question', align: 'right' },
              { text: ' you eaten lunch ' },
              { text: 'yet', tone: 'b', arrow: 'at the end', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use already in positives and yet in negatives or questions (never "haven\'t eaten already" or "seen him yesterday"). In casual US speech, plain past with yet is also common ("Did you eat yet?").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Has the courier arrived ' },
              { text: 'yet', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: "hasn't called", tone: 'b' },
              { text: ' back ' },
              { text: 'yet', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ready to head out? ' },
              { text: 'Not yet', tone: 'b' },
              { text: ', give me two minutes.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you finished the slides ' },
              { text: 'yet', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not yet', tone: 'b' },
              { text: ', but ' },
              { text: "I've already", tone: 'a' },
              { text: ' checked all the numbers.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use have/has for still-open time (today, this year), and plain past for closed time (yesterday).',
      "Put already before the main verb in positives to show something is done (I've already eaten).",
      'Put yet at the end of negatives and questions when still waiting (Have you eaten yet?).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Open time vs. closed past time',
        instruction: 'Circle have/has for open time, or plain past for closed time.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ["'ve had", 'had'],
          circled: "'ve had",
          after: 'two cups of coffee today.',
        },
        slashItems: [
          {
            id: '072-s1',
            before: 'I',
            options: ['saw', "'ve seen"],
            correct: 'saw',
            after: 'Taro at Shibuya Station yesterday.',
          },
          {
            id: '072-s2',
            before: 'Mina',
            options: ['has baked', 'baked'],
            correct: 'has baked',
            after: 'three cakes so far this month.',
          },
          {
            id: '072-s3',
            before: 'We',
            options: ['went', 'have been'],
            correct: 'went',
            after: 'to a jazz bar last Friday.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'already vs. yet',
        instruction: 'Circle already for positive lines, or yet for negatives and questions.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "I've",
          options: ['already', 'yet'],
          circled: 'already',
          after: 'checked the train times.',
        },
        slashItems: [
          {
            id: '072-s4',
            before: 'Have you tried the new ramen shop',
            options: ['yet?', 'already?'],
            correct: 'yet?',
            after: '',
          },
          {
            id: '072-s5',
            before: 'Ken has',
            options: ['already', 'yet'],
            correct: 'already',
            after: 'sent the meeting link.',
          },
          {
            id: '072-s6',
            before: "I haven't unpacked my suitcase",
            options: ['yet.', 'already.'],
            correct: 'yet.',
            after: '',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Place already or yet cleanly',
        instruction: 'Build each sentence putting already before the verb or yet at the end.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: 'already / eat lunch',
          answer: "'ve already eaten lunch",
          after: 'today.',
        },
        transformItems: [
          {
            id: '072-t1',
            before: 'I',
            cue: 'not finish / my report / yet',
            accepted: ["haven't finished my report yet", 'have not finished my report yet'],
            displayAnswer: "haven't finished my report yet",
          },
          {
            id: '072-t2',
            before: 'Yuki',
            cue: 'already / book / the tickets',
            accepted: ['has already booked the tickets', "'s already booked the tickets"],
            displayAnswer: 'has already booked the tickets',
          },
          {
            id: '072-t3',
            cue: 'you / check / the email / yet?',
            accepted: ['Have you checked the email yet?', 'Have you checked the email yet'],
            displayAnswer: 'Have you checked the email yet?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '072-own',
      cue: "Write one thing you've already done today and one thing you haven't done yet.",
      example: "I've already studied English today, but I haven't cooked dinner yet.",
      placeholder: "I've already ..., but I haven't ... yet.",
      checkRule: {
        groups: [
          ['\\balready\\b'],
          ['\\byet\\b'],
          ["\\b(have|has|'ve|'s|haven't|hasn't)\\b"],
        ],
        minWords: 6,
        hint: "Use have/has + already for what is done, and haven't/hasn't + ... + yet at the end.",
        success: 'Awesome balance of already and yet!',
      },
    },
  },

  /* ============================================================================
   * 073 · Things I've done, wishes, and real plans
   * ========================================================================== */
  {
    id: '073',
    number: 73,
    sectionId: 5,
    stage: 2,
    title: "Things I've done, wishes, and real plans",
    subtitle: "Contrast unreached goals (I've never..., I haven't ... yet) with wishes (I'd like to) or real plans (I'm going to).",
    patternPreview: "never / yet + 'd like to vs. going to",
    coverLeft: 'assets/grammar/ch-073-a.jpg',
    coverRight: 'assets/grammar/ch-073-b.jpg',
    searchTerms:
      "073 73 things i've done, wishes, and real plans never / yet + 'd like to vs. going to 1. contrast unreached goals (i've never..., i haven't ... yet) with wishes (i'd like to) or real plans (i'm going to). 2. never is stronger; haven't ... yet kee",
    colorKey: {
      aLabel: "Not done (never / haven't ... yet)",
      bLabel: "Wish vs. plan ('d like to / going to)",
    },
    points: [
      {
        number: 1,
        title: 'Link unreached goals to wishes or real plans',
        explain: "Pair I've never or I haven't ... yet with a wish ('d like to) or a real plan (going to).",
        image: {
          src: 'assets/grammar/ch-073-a.jpg',
          alt: 'Hiker looking toward Mount Fuji while holding a trail map and planning a summer climb',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "I've never", tone: 'a', arrow: 'zero times so far', align: 'right' },
              { text: ' climbed Mount Fuji, but ' },
              { text: "I'm going to", tone: 'b', arrow: 'real plan', align: 'left' },
              { text: ' do it this summer.' },
            ],
          },
          {
            parts: [
              { text: "I haven't", tone: 'a', arrow: 'not so far', align: 'right' },
              { text: ' visited Kanazawa yet, and ' },
              { text: "I'd like to", tone: 'b', arrow: 'soft wish', align: 'left' },
              { text: ' go soon.' },
            ],
          },
        ],
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Where you are', tone: 'a' },
            { label: 'Next step', tone: 'b' },
            { label: 'Full line' },
          ],
          rows: [
            [
              { text: "I've never...", tone: 'a' },
              { text: "I'd like to (wish)", tone: 'b' },
              { text: "I've never tried surfing, and I'd like to try it." },
            ],
            [
              { text: "I haven't ... yet", tone: 'a' },
              { text: "I'm going to (plan)", tone: 'b' },
              { text: "I haven't booked the hut yet, but I'm going to tonight." },
            ],
            [
              { text: "I've never...", tone: 'a' },
              { text: 'I really want to (dream)', tone: 'b' },
              { text: "I've never seen snow in Sapporo, and I really want to go." },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: "I've never", tone: 'a' },
              { text: ' stayed at a hot-spring ryokan, and ' },
              { text: "I'd like to", tone: 'b' },
              { text: ' try one in Hakone.' },
            ],
          },
          {
            parts: [
              { text: "Hana hasn't", tone: 'a' },
              { text: ' taken the bullet train ' },
              { text: 'yet', tone: 'a' },
              { text: ', but ' },
              { text: "she's going to", tone: 'b' },
              { text: ' ride it next month.' },
            ],
          },
          {
            parts: [
              { text: "We've never", tone: 'a' },
              { text: ' made ramen from scratch, so ' },
              { text: "we're going to", tone: 'b' },
              { text: ' try this weekend.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Have you ever climbed Mount Fuji?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "No, I've never", tone: 'a' },
              { text: ' climbed it, but ' },
              { text: "I'm going to", tone: 'b' },
              { text: ' do it this August!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "never vs. haven't ... yet",
        explain: "Never states a clear zero. Haven't ... yet feels softer and keeps the door open.",
        image: {
          src: 'assets/grammar/ch-073-b.jpg',
          alt: 'Open travel journal showing completed trips checked off and a planned Mount Fuji hike',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "I've " },
              { text: 'never', tone: 'a', arrow: 'no not here', align: 'right' },
              { text: ' tried snowboarding.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: "haven't", tone: 'a', arrow: 'still open', align: 'right' },
              { text: ' booked the mountain hut ' },
              { text: 'yet', tone: 'a', arrow: 'coming soon', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never already carries the "no," so never stack it with not ("I\'ve never climbed," never "I haven\'t never climbed"). Use \'d like to for a wish and going to for a real plan.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has never', tone: 'a' },
              { text: ' driven on snowy roads.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: "haven't", tone: 'a' },
              { text: ' bought hiking boots ' },
              { text: 'yet', tone: 'a' },
              { text: ', so ' },
              { text: "I'm going to", tone: 'b' },
              { text: ' shop on Saturday.' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: 'has never', tone: 'a' },
              { text: ' visited Kyushu, so ' },
              { text: "she'd like to", tone: 'b' },
              { text: ' see Fukuoka.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you book the hut on Mount Fuji?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: "haven't", tone: 'a' },
              { text: ' booked it ' },
              { text: 'yet', tone: 'a' },
              { text: ', but ' },
              { text: "I'm going to", tone: 'b' },
              { text: ' reserve a spot tonight.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Strong personal dreams with really want to',
        explain: 'Use really want to + plain word when a dream excites you strongly.',
        heroes: [
          {
            parts: [
              { text: "I've never", tone: 'a', arrow: 'not done', align: 'right' },
              { text: ' seen Okinawa, and I ' },
              { text: 'really want to', tone: 'b', arrow: 'strong dream', align: 'left' },
              { text: ' go.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In relaxed everyday speech, "want to" often blends into "wanna" ("I really wanna go to Okinawa"). Write "want to," and keep "wants to" full for he or she.',
        },
        moreExamples: [
          {
            parts: [
              { text: "I've never", tone: 'a' },
              { text: ' watched a sumo match live, and I ' },
              { text: 'really want to', tone: 'b' },
              { text: ' see one.' },
            ],
          },
          {
            parts: [
              { text: "Sora hasn't", tone: 'a' },
              { text: ' opened her own bakery ' },
              { text: 'yet', tone: 'a' },
              { text: ', and she ' },
              { text: 'really wants to', tone: 'b' },
              { text: ' someday.' },
            ],
          },
          {
            parts: [
              { text: "I've never", tone: 'a' },
              { text: ' ridden the sleeper train, and I ' },
              { text: 'really want to', tone: 'b' },
              { text: ' try it.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What is at the top of your Japan travel list?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I've never", tone: 'a' },
              { text: ' been to Yakushima, and I ' },
              { text: 'really want to', tone: 'b' },
              { text: ' hike through the cedar forest!' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Pair I've never or I haven't ... yet with a wish ('d like to) or a real plan (going to).",
      "Use never for a clear zero, and haven't ... yet to keep the door open.",
      'Use really want to + plain word when a personal dream excites you strongly.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Wish vs. real plan',
        instruction: "Circle 'd like to for a wish, or 'm going to for a set plan.",
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "I've already bought the plane ticket, so I",
          options: ["'m going to", "'d like to"],
          circled: "'m going to",
          after: 'visit Sapporo in February.',
        },
        slashItems: [
          {
            id: '073-s1',
            before: "I've never tried pottery, and I",
            options: ["'d like to", "'m going to"],
            correct: "'d like to",
            after: 'take a class in Kyoto someday.',
          },
          {
            id: '073-s2',
            before: "I haven't booked the hut yet, so I",
            options: ["'m going to", "'d like to"],
            correct: "'m going to",
            after: 'call them right after lunch.',
          },
          {
            id: '073-s3',
            before: "I've never seen the Sapporo Snow Festival, and I",
            options: ['really want to', 'really wanting to'],
            correct: 'really want to',
            after: 'go with my friends.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Clean never vs. haven't ... yet",
        instruction: 'Circle the correct form without stacking not and never.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ["'ve never", "haven't never"],
          circled: "'ve never",
          after: 'climbed Mount Fuji.',
        },
        slashItems: [
          {
            id: '073-s4',
            before: 'Ren',
            options: ['has never', "hasn't never"],
            correct: 'has never',
            after: 'eaten natto for breakfast.',
          },
          {
            id: '073-s5',
            before: "We haven't tried that matcha cafe",
            options: ['yet,', 'never,'],
            correct: 'yet,',
            after: "so let's stop by today.",
          },
          {
            id: '073-s6',
            before: 'Yuki',
            options: ['has never', "hasn't never"],
            correct: 'has never',
            after: 'traveled abroad alone.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Build your goal line',
        instruction: 'Complete each sentence cleanly with never, yet, or a plan.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: 'never / climb',
          answer: "'ve never climbed",
          after: 'Mount Fuji, but I want to.',
        },
        transformItems: [
          {
            id: '073-t1',
            before: 'I',
            cue: 'not book / the hut / yet',
            accepted: ["haven't booked the hut yet", 'have not booked the hut yet'],
            displayAnswer: "haven't booked the hut yet",
            after: 'for August.',
          },
          {
            id: '073-t2',
            before: 'I',
            cue: 'never / visit',
            accepted: ["'ve never visited", 'have never visited'],
            displayAnswer: "'ve never visited",
            after: 'Okinawa, and I really want to go.',
          },
          {
            id: '073-t3',
            before: "I haven't started running yet, but",
            cue: 'I / going to start',
            accepted: ["I'm going to start", 'I am going to start'],
            displayAnswer: "I'm going to start",
            after: 'this Monday.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '073-own',
      cue: "Write one thing you've never done or haven't done yet, plus a wish ('d like to / really want to) or a real plan (going to).",
      example: "I've never been to Okinawa, and I really want to visit next spring.",
      placeholder: "I've never ..., and I'd like to / I'm going to ...",
      checkRule: {
        groups: [
          ["\\b(never|haven't|hasn't|have not|has not)\\b"],
          ["\\b('d like to|would like to|really want to|really wants to|want to|going to)\\s+[a-z]+"],
        ],
        minWords: 6,
        hint: "Pair I've never or I haven't ... yet with 'd like to, really want to, or going to.",
        success: 'Inspiring sentence! You connected your past and future cleanly.',
      },
    },
  },
]
