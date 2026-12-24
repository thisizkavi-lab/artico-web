import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* ======================================================================
   * CHAPTER 052: The past with was and were
   * ====================================================================== */
  {
    id: '052',
    number: 52,
    sectionId: 4,
    stage: 2,
    title: 'The past with was and were',
    subtitle: 'was (I/he/she/it, there was) vs. were (you/we/they, there were).',
    patternPreview: "was / were, wasn't / weren't, Was / Were...?",
    coverLeft: 'assets/grammar/ch-052-a.jpg',
    coverRight: 'assets/grammar/ch-052-b.jpg',
    searchTerms:
      "052 52 the past with was and were was / were, wasn't / weren't, was / were...? 1. was (i/he/she/it, there was) vs. were (you/we/they, there were). 2. add not right after (wasn't, weren't). 3. move was / were to the front to ask.",
    colorKey: {
      aLabel: 'was (I, he, she, it, 1 thing)',
      bLabel: 'were (you, we, they, 2+)',
    },
    points: [
      {
        number: 1,
        title: 'Match was and were to the person',
        explain: 'Use was for I, he, she, it, or one thing. Use were for you, we, they, or two or more.',
        heroes: [
          {
            parts: [
              { text: 'The station ' },
              { text: 'was', tone: 'a', arrow: 'one place', align: 'right' },
              { text: ' packed after the fireworks.' },
            ],
          },
          {
            parts: [
              { text: 'There ' },
              { text: 'were', tone: 'b', arrow: '2+ stalls', align: 'right' },
              { text: ' food stalls along the river.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-052-a.jpg',
          alt: 'Packed train station platform after a summer fireworks festival in Japan',
          tone: 'a',
        },
        build: {
          caption: 'How to match past be',
          headers: [
            { label: 'Person / opener' },
            { label: 'Past be', tone: 'a' },
            { label: 'Rest of sentence' },
          ],
          rows: [
            [{ text: 'I / Ken / It' }, { text: 'was', tone: 'a' }, { text: 'at the festival.' }],
            [{ text: 'There' }, { text: 'was', tone: 'a' }, { text: 'a long ticket line.' }],
            [{ text: 'You / We / They' }, { text: 'were', tone: 'b' }, { text: 'right on time.' }],
            [{ text: 'There' }, { text: 'were', tone: 'b' }, { text: 'bright fireworks.' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'was', tone: 'a' },
              { text: ' super tired after work yesterday.' },
            ],
          },
          {
            parts: [
              { text: 'There ' },
              { text: 'was', tone: 'a' },
              { text: ' a cool breeze by the river.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki and Ren ' },
              { text: 'were', tone: 'b' },
              { text: ' at the south gate.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Last night ' },
              { text: 'was', tone: 'a' },
              { text: ' so fun! The riverfront ' },
              { text: 'was', tone: 'a' },
              { text: ' full of lanterns.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I know! My friends ' },
              { text: 'were', tone: 'b' },
              { text: ' right near the bridge.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Add not for wasn't and weren't",
        explain: "Put not right after was or were. In everyday talk, shorten them to wasn't and weren't.",
        heroes: [
          {
            parts: [
              { text: 'The last train ' },
              { text: "wasn't", tone: 'a', arrow: 'was + not', align: 'right' },
              { text: ' crowded at all.' },
            ],
          },
          {
            parts: [
              { text: 'There ' },
              { text: "weren't", tone: 'b', arrow: 'were + not', align: 'right' },
              { text: ' any benches near the exit.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-052-b.jpg',
          alt: 'Quiet station walkway at night with no benches nearby',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The yakisoba line ' },
              { text: "wasn't", tone: 'a' },
              { text: ' very long.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "weren't", tone: 'b' },
              { text: ' cold in our yukata.' },
            ],
          },
          {
            parts: [
              { text: 'There ' },
              { text: "wasn't", tone: 'a' },
              { text: ' any rain all evening.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'My shoes ' },
              { text: "weren't", tone: 'b' },
              { text: ' comfortable for all that walking.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Same here, and the cafe ' },
              { text: "wasn't", tone: 'a' },
              { text: ' open anymore.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Move Was or Were to the front to ask',
        explain: 'Flip was or were before the person to ask a question. Echo was or were in your reply.',
        heroes: [
          {
            parts: [
              { text: 'Were', tone: 'b', arrow: 'starts question', align: 'right' },
              { text: ' you at the fireworks festival last night?' },
            ],
          },
          {
            parts: [
              { text: 'Yes, I ' },
              { text: 'was', tone: 'a', arrow: 'matches I', align: 'right' },
              { text: ', and the show ' },
              { text: 'was', tone: 'a', arrow: 'one show', align: 'left' },
              { text: ' amazing!' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Was and were are strong enough to flip to the front on their own, so never add did. Ask "Were you late?" or "Was it humid?", never "Did you were late?"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Was', tone: 'a' },
              { text: ' the train on time? Yes, it ' },
              { text: 'was', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Were', tone: 'b' },
              { text: ' your coworkers there? No, they ' },
              { text: "weren't", tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Where ' },
              { text: 'were', tone: 'b' },
              { text: ' you at eight o\'clock?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was', tone: 'a' },
              { text: ' the shaved ice stall still open?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, it ' },
              { text: "wasn't", tone: 'a' },
              { text: ', so we grabbed cold tea instead.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use was for I, he, she, it, or one thing, and were for you, we, they, or 2+.',
      "Add not right after for negatives, shortened in speech to wasn't and weren't.",
      'Move Was or Were to the front to ask questions (Were you there? Yes, I was).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick was or were',
        instruction: 'Tap the right past word for each sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The station',
          options: ['was', 'were'],
          circled: 'was',
          after: 'packed after the fireworks.',
        },
        slashItems: [
          {
            id: '052-s1',
            before: 'Ken and Mina',
            options: ['was', 'were'],
            correct: 'were',
            after: 'late for the 7:15 train.',
          },
          {
            id: '052-s2',
            before: 'There',
            options: ['was', 'were'],
            correct: 'was',
            after: 'a huge line outside the ramen shop.',
          },
          {
            id: '052-s3',
            before: 'There',
            options: ['was', 'were'],
            correct: 'were',
            after: 'twenty food stalls by the river.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Say it with wasn't or weren't",
        instruction: "Change each positive past word to wasn't or weren't.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The cafe',
          cue: 'was open',
          answer: "wasn't open",
          after: 'after nine.',
        },
        transformItems: [
          {
            id: '052-t1',
            before: 'The subway',
            cue: 'was',
            accepted: ["wasn't", 'was not'],
            displayAnswer: "wasn't",
            after: 'crowded on Sunday morning.',
          },
          {
            id: '052-t2',
            before: 'My roommates',
            cue: 'were',
            accepted: ["weren't", 'were not'],
            displayAnswer: "weren't",
            after: 'home last night.',
          },
          {
            id: '052-t3',
            before: 'There',
            cue: 'were',
            accepted: ["weren't", 'were not'],
            displayAnswer: "weren't",
            after: 'any lockers left at Shinjuku.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Ask and reply cleanly',
        instruction: 'Tap the right word to start each question or short reply.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Were you at the park yesterday?',
          before: 'Yes, I',
          options: ['was', 'were'],
          circled: 'was',
          after: 'there with Sam.',
        },
        slashItems: [
          {
            id: '052-s4',
            before: '',
            options: ['Was', 'Were', 'Did'],
            correct: 'Were',
            after: 'you tired after the hike?',
          },
          {
            id: '052-s5',
            speakerA: 'Was the curry spicy?',
            before: 'No, it',
            options: ["wasn't", "weren't", "didn't"],
            correct: "wasn't",
            after: 'at all.',
          },
          {
            id: '052-s6',
            before: '',
            options: ['Was', 'Were', 'Did'],
            correct: 'Was',
            after: 'Haruka at the office this morning?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '052-own',
      cue: 'Write one sentence about where you were yesterday or how the weather was.',
      example: "Yesterday I was at a quiet cafe near the station, and the rain wasn't heavy.",
      placeholder: 'Yesterday I was...',
      checkRule: {
        groups: [["\\b(was|were|wasn't|weren't)\\b"]],
        minWords: 4,
        hint: "Use was, were, wasn't, or weren't to talk about a past time.",
        success: 'Nice! Say it aloud once so was and were feel automatic.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 053: Regular past actions
   * ====================================================================== */
  {
    id: '053',
    number: 53,
    sectionId: 4,
    stage: 2,
    title: 'Regular past actions',
    subtitle: 'Add -ed for every person (danced, stopped, studied).',
    patternPreview: "-ed, didn't + plain, in / when",
    coverLeft: 'assets/grammar/ch-053-a.jpg',
    coverRight: 'assets/grammar/ch-053-b.jpg',
    searchTerms:
      "053 53 regular past actions -ed, didn't + plain, in / when 1. add -ed for every person (danced, stopped, studied). 2. negative: didn't + plain word (didn't watch). 3. anchor when with in + year or when + past age.",
    colorKey: {
      aLabel: 'past -ed & time words',
      bLabel: "didn't + plain word",
    },
    points: [
      {
        number: 1,
        title: 'Add -ed for every person',
        explain: 'Add -ed to regular actions for past time. The ending stays the same for everyone.',
        heroes: [
          {
            parts: [
              { text: 'Hana ' },
              { text: 'studied', tone: 'a', arrow: 'y -> ied', align: 'right' },
              { text: ' all evening at her desk.' },
            ],
          },
          {
            parts: [
              { text: 'She ' },
              { text: 'stopped', tone: 'a', arrow: 'double p + ed', align: 'right' },
              { text: ' by the convenience store for tea.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-053-a.jpg',
          alt: 'Hana studying at her desk with a convenience store cup of tea',
          tone: 'a',
        },
        build: {
          caption: 'Quick -ed spelling guide',
          headers: [
            { label: 'Plain word' },
            { label: 'Easy rule' },
            { label: 'Past word', tone: 'a' },
          ],
          rows: [
            [{ text: 'walk / watch' }, { text: 'add -ed' }, { text: 'walked / watched', tone: 'a' }],
            [{ text: 'dance / live' }, { text: 'ends in -e -> +d' }, { text: 'danced / lived', tone: 'a' }],
            [{ text: 'stop / plan' }, { text: 'short vowel -> double' }, { text: 'stopped / planned', tone: 'a' }],
            [{ text: 'study / try' }, { text: 'letter + y -> -ied' }, { text: 'studied / tried', tone: 'a' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In spoken English, -ed rarely adds an extra beat: "walked" sounds like "walkt" and "lived" sounds like "livd." Only say a clear "-id" beat after t or d ("waited," "needed").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'walked', tone: 'a' },
              { text: ' home along the river.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'tried', tone: 'a' },
              { text: ' homemade okonomiyaki in Osaka.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: 'danced', tone: 'a' },
              { text: ' at the summer bon festival.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'You look focused! I ' },
              { text: 'worked', tone: 'a' },
              { text: ' late too.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Thanks! I ' },
              { text: 'finished', tone: 'a' },
              { text: ' my notes and ' },
              { text: 'cooked', tone: 'a' },
              { text: ' quick noodles.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Say \"no\" with didn't + plain word",
        explain: "Put didn't before the plain action word for every person. Drop -ed once didn't appears.",
        heroes: [
          {
            parts: [
              { text: 'Hana ' },
              { text: "didn't", tone: 'b', arrow: 'past helper', align: 'right' },
              { text: ' ' },
              { text: 'watch', tone: 'b', arrow: 'stays plain', pos: 'top' },
              { text: ' TV last night.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-053-b.jpg',
          alt: 'Turned-off television in a calm Tokyo apartment living room at night',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Drop -ed as soon as didn\'t carries the past time. Say "She didn\'t watch TV," never "She didn\'t watched TV."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'It ' },
              { text: "didn't rain", tone: 'b' },
              { text: ' during our hike.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: "didn't call", tone: 'b' },
              { text: ' me back yet.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "didn't wait", tone: 'b' },
              { text: ' in the long ramen line.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I ' },
              { text: "didn't cook", tone: 'b' },
              { text: ' last night because I got home at ten.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: "didn't cook", tone: 'b' },
              { text: ' either. I grabbed a bento!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Say when with in and when',
        explain: 'Use in before a year. Use when before a past age or moment to anchor your story.',
        heroes: [
          {
            parts: [
              { text: 'Ken moved to Tokyo ' },
              { text: 'in 2021', tone: 'a', arrow: 'in + year', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'When', tone: 'a', arrow: 'past age', align: 'right' },
              { text: ' I was twelve, I lived in Sendai.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The little bakery opened ' },
              { text: 'in 2019', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'When', tone: 'a' },
              { text: ' Sora was eight, she played soccer every Saturday.' },
            ],
          },
          {
            parts: [
              { text: 'They visited Hokkaido ' },
              { text: 'in 2023', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'My sister started college ' },
              { text: 'in 2022', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Cool! ' },
              { text: 'When', tone: 'a' },
              { text: ' I was nineteen, I lived near that campus.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Add -ed for regular past actions, using the same form for everyone (studied, stopped).',
      "Use didn't + the plain word for negatives, dropping -ed (She didn't watch TV).",
      'Say when with in + year (in 2021) or when + a past age or moment.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Spell the past -ed form',
        instruction: 'Type the regular past form of each action word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hana',
          cue: 'study',
          answer: 'studied',
          after: 'all evening.',
        },
        transformItems: [
          {
            id: '053-t1',
            before: 'Ren',
            cue: 'stop',
            accepted: ['stopped'],
            displayAnswer: 'stopped',
            after: 'at the convenience store for coffee.',
          },
          {
            id: '053-t2',
            before: 'We',
            cue: 'dance',
            accepted: ['danced'],
            displayAnswer: 'danced',
            after: 'at the summer festival.',
          },
          {
            id: '053-t3',
            before: 'Maya',
            cue: 'try',
            accepted: ['tried'],
            displayAnswer: 'tried',
            after: 'matcha ice cream in Uji.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Switch to didn't + plain word",
        instruction: "Rewrite each past action as a negative with didn't.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hana',
          cue: 'watched TV',
          answer: "didn't watch TV",
          after: 'last night.',
        },
        transformItems: [
          {
            id: '053-t4',
            before: 'Ken',
            cue: 'cooked',
            accepted: ["didn't cook", 'did not cook'],
            displayAnswer: "didn't cook",
            after: 'dinner on Friday.',
          },
          {
            id: '053-t5',
            before: 'It',
            cue: 'rained',
            accepted: ["didn't rain", 'did not rain'],
            displayAnswer: "didn't rain",
            after: 'in Kyoto yesterday.',
          },
          {
            id: '053-t6',
            before: 'They',
            cue: 'waited',
            accepted: ["didn't wait", 'did not wait'],
            displayAnswer: "didn't wait",
            after: 'for the slow local train.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Pick in or when',
        instruction: 'Tap the right time opener for each past sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki moved to Osaka',
          options: ['in', 'when'],
          circled: 'in',
          after: '2020.',
        },
        slashItems: [
          {
            id: '053-s1',
            before: '',
            options: ['In', 'When'],
            correct: 'When',
            after: 'I was ten, I walked to school with my brother.',
          },
          {
            id: '053-s2',
            before: 'That coffee roaster opened',
            options: ['in', 'when'],
            correct: 'in',
            after: '2018.',
          },
          {
            id: '053-s3',
            before: 'Taro learned to ski',
            options: ['in', 'when'],
            correct: 'when',
            after: 'he was six years old.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '053-own',
      cue: "Write one sentence about something you did or didn't do last weekend.",
      example: "Last Sunday I cleaned my apartment, and I didn't check my work email.",
      placeholder: 'Last weekend I...',
      checkRule: {
        groups: [['\\b[a-z]{2,}ed\\b', "\\bdidn't\\s+[a-z]+\\b", '\\bdid not\\s+[a-z]+\\b']],
        minWords: 4,
        hint: "Include a past -ed word (like walked or studied) or didn't + a plain action word.",
        success: 'Great! Notice how clean the -ed and didn\'t rhythm feels.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 054: Past abilities
   * ====================================================================== */
  {
    id: '054',
    number: 54,
    sectionId: 4,
    stage: 2,
    title: 'Past abilities',
    subtitle: "could / couldn't + plain word for everyone (could climb).",
    patternPreview: "could and couldn't",
    coverLeft: 'assets/grammar/ch-054-a.jpg',
    coverRight: 'assets/grammar/ch-054-b.jpg',
    searchTerms:
      "054 54 past abilities could and couldn't 1. could / couldn't + plain word for everyone (could climb). 2. contrast past ability with can / can't today using when i was....",
    colorKey: {
      aLabel: "past ability (could / couldn't)",
      bLabel: "ability now (can / can't)",
    },
    points: [
      {
        number: 1,
        title: "Use could and couldn't for past skills",
        explain: "Put could or couldn't before a plain action word. It stays the same for every person.",
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'could', tone: 'a', arrow: 'past skill', align: 'right' },
              { text: ' ' },
              { text: 'climb', tone: 'a', arrow: 'plain word', pos: 'top' },
              { text: ' the temple stairs easily.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: "couldn't", tone: 'a', arrow: 'could + not', align: 'right' },
              { text: ' read kanji fast at first.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-054-a.jpg',
          alt: 'Young boy running effortlessly up stone temple stairs in Japan',
          tone: 'a',
        },
        build: {
          caption: 'Same form for every person',
          headers: [
            { label: 'Person' },
            { label: 'Past skill', tone: 'a' },
            { label: 'Plain word' },
            { label: 'Rest' },
          ],
          rows: [
            [{ text: 'I / You' }, { text: 'could', tone: 'a' }, { text: 'swim' }, { text: 'at age six.' }],
            [{ text: 'Ken / She' }, { text: 'could', tone: 'a' }, { text: 'climb' }, { text: 'steep steps.' }],
            [{ text: 'We / They' }, { text: "couldn't", tone: 'a' }, { text: 'sleep' }, { text: 'on the night bus.' }],
            [{ text: 'I' }, { text: "couldn't", tone: 'a' }, { text: 'ride' }, { text: 'a bike yet.' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never keep can when talking about the past, and never add to after could. Say "I could swim," never "I could to swim."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My grandpa ' },
              { text: 'could play', tone: 'a' },
              { text: ' the shamisen really well.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "couldn't find", tone: 'a' },
              { text: ' the east exit in the rain.' },
            ],
          },
          {
            parts: [
              { text: 'Sora ' },
              { text: 'could skate', tone: 'a' },
              { text: ' before she turned seven.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I ' },
              { text: "couldn't ride", tone: 'a' },
              { text: ' a bike until third grade.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Really? I ' },
              { text: 'could ride', tone: 'a' },
              { text: ' early, but I ' },
              { text: "couldn't swim", tone: 'a' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Compare back then with today',
        explain: "Pair when I was... and could with now and can or can't to show how skills change.",
        heroes: [
          {
            parts: [
              { text: 'When Ken was ten, he ' },
              { text: 'could climb', tone: 'a', arrow: 'back then', align: 'left' },
              { text: ' them fast,' },
            ],
          },
          {
            parts: [
              { text: 'but now he ' },
              { text: "can't run", tone: 'b', arrow: 'today', align: 'right' },
              { text: ' up the stairs.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-054-b.jpg',
          alt: 'Adult Ken pausing halfway up the same stone temple stairs catching his breath',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'When I was twenty, I ' },
              { text: "couldn't cook", tone: 'a' },
              { text: ', but now I ' },
              { text: 'can make', tone: 'b' },
              { text: ' great curry.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'could stay up', tone: 'a' },
              { text: ' till 2 a.m. in college, but now she ' },
              { text: "can't", tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: "couldn't use", tone: 'a' },
              { text: ' chopsticks last year, and now he ' },
              { text: 'can', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'When I was ten, I ' },
              { text: "couldn't eat", tone: 'a' },
              { text: ' wasabi at all.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'And now you ' },
              { text: 'can put', tone: 'b' },
              { text: ' it on everything!' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use could or couldn't + a plain word for past skills (Ken could climb fast).",
      "Compare back then with today using when I was... + could and now + can/can't.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Choose could or couldn't cleanly",
        instruction: 'Tap the right past ability phrase for each sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'When Ken was ten, he',
          options: ['can climb', 'could climb', 'could to climb'],
          circled: 'could climb',
          after: 'those steps fast.',
        },
        slashItems: [
          {
            id: '054-s1',
            before: 'At age five, Aoi',
            options: ['could swim', 'could to swim', 'can swim'],
            correct: 'could swim',
            after: 'across the pool.',
          },
          {
            id: '054-s2',
            before: 'It was so loud on the train that I',
            options: ["can't hear", "couldn't hear", "couldn't heard"],
            correct: "couldn't hear",
            after: 'the station name.',
          },
          {
            id: '054-s3',
            before: 'My mom',
            options: ['could play', 'could plays', 'could played'],
            correct: 'could play',
            after: 'the piano when she was young.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Shift from now to back then',
        instruction: "Change each present skill into a past skill with could or couldn't.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Now I can cook -> Back then I',
          cue: 'can cook',
          answer: 'could cook',
          after: 'only instant noodles.',
        },
        transformItems: [
          {
            id: '054-t1',
            before: 'When I was six, I',
            cue: "can't read",
            accepted: ["couldn't read", 'could not read'],
            displayAnswer: "couldn't read",
            after: 'train maps yet.',
          },
          {
            id: '054-t2',
            before: 'In high school, Taro',
            cue: 'can run',
            accepted: ['could run'],
            displayAnswer: 'could run',
            after: 'five kilometers easily.',
          },
          {
            id: '054-t3',
            before: 'Two years ago, Maya',
            cue: "can't speak",
            accepted: ["couldn't speak", 'could not speak'],
            displayAnswer: "couldn't speak",
            after: 'much Japanese.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '054-own',
      cue: "Compare one skill you could or couldn't do as a kid with what you can or can't do now.",
      example: "When I was a kid, I couldn't drink black coffee, but now I can enjoy it every morning.",
      placeholder: 'When I was ten, I could...',
      checkRule: {
        groups: [
          ["\\b(could|couldn't|could not)\\b"],
          ["\\b(can|can't|cannot)\\b"],
        ],
        minWords: 6,
        hint: "Use could (or couldn't) for back then and can (or can't) for today.",
        success: 'Awesome contrast! That then-vs-now rhythm sounds completely natural.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 055: Irregular past actions
   * ====================================================================== */
  {
    id: '055',
    number: 55,
    sectionId: 4,
    stage: 2,
    title: 'Irregular past actions',
    subtitle: 'Common everyday verbs change shape in the past (went, ate, bought, saw, came, had).',
    patternPreview: 'went, ate, bought, saw, had',
    coverLeft: 'assets/grammar/ch-055-a.jpg',
    coverRight: 'assets/grammar/ch-055-b.jpg',
    searchTerms:
      "055 55 irregular past actions went, ate, bought, saw, had 1. common everyday verbs change shape in the past (went, ate, bought, saw, came, had). 2. negatives reset straight back to didn't + plain word (didn't buy).",
    colorKey: {
      aLabel: 'new past shape',
      bLabel: "didn't + plain word",
    },
    points: [
      {
        number: 1,
        title: 'Common actions change shape in the past',
        explain: 'Many everyday actions do not add -ed. They change shape, and stay the same for everyone.',
        heroes: [
          {
            parts: [
              { text: 'Maya ' },
              { text: 'went', tone: 'a', arrow: 'past of go', align: 'right' },
              { text: ' to Tsukiji early and ' },
              { text: 'ate', tone: 'a', arrow: 'past of eat', align: 'left' },
              { text: ' fresh sushi.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-055-a.jpg',
          alt: 'Maya smiling over a fresh plate of sushi at Tsukiji market in Tokyo',
          tone: 'a',
        },
        build: {
          caption: 'Everyday shape changers',
          headers: [
            { label: 'Today (plain)' },
            { label: 'Yesterday (past)', tone: 'a' },
            { label: 'In a sentence' },
          ],
          rows: [
            [{ text: 'go / come' }, { text: 'went / came', tone: 'a' }, { text: 'We went to Kyoto.' }],
            [{ text: 'eat / drink' }, { text: 'ate / drank', tone: 'a' }, { text: 'Sam ate miso ramen.' }],
            [{ text: 'buy / see' }, { text: 'bought / saw', tone: 'a' }, { text: 'Aoi bought matcha.' }],
            [{ text: 'have / make' }, { text: 'had / made', tone: 'a' }, { text: 'Ren had a great trip.' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why do common words break the -ed rule? Because people say them every single day, their oldest shapes survived through constant speech while rarer words smoothed out to -ed.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'saw', tone: 'a' },
              { text: ' Mount Fuji clearly from the Shinkansen.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'bought', tone: 'a' },
              { text: ' two warm rice balls for the ride.' },
            ],
          },
          {
            parts: [
              { text: 'My cousin ' },
              { text: 'came', tone: 'a' },
              { text: ' to Tokyo for Golden Week.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: 'had', tone: 'a' },
              { text: ' iced hojicha at a quiet cafe.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I ' },
              { text: 'went', tone: 'a' },
              { text: ' to Tsukiji at seven and ' },
              { text: 'ate', tone: 'a' },
              { text: ' grilled scallops!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nice! I ' },
              { text: 'saw', tone: 'a' },
              { text: ' your photo and got hungry right away.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Reset to the plain word after didn't",
        explain: "In negatives, put didn't before the original plain word. Never keep the past shape after didn't.",
        heroes: [
          {
            parts: [
              { text: 'She ' },
              { text: "didn't", tone: 'b', arrow: 'carries past', align: 'right' },
              { text: ' ' },
              { text: 'buy', tone: 'b', arrow: 'back to plain', pos: 'top' },
              { text: ' any souvenirs at the market.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-055-b.jpg',
          alt: 'Maya stepping out of a souvenir shop empty-handed with a relaxed smile',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Never add -ed to shape changers (never "goed" or "buyed"), and always reset after didn\'t ("didn\'t go," never "didn\'t went").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: "didn't go", tone: 'b' },
              { text: ' to the office on Monday.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: "didn't eat", tone: 'b' },
              { text: ' lunch until three o\'clock.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "didn't have", tone: 'b' },
              { text: ' enough cash for the shrine stall.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Sorry, I ' },
              { text: "didn't buy", tone: 'b' },
              { text: ' any snacks for the train.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No worries! I ' },
              { text: 'made', tone: 'a' },
              { text: ' sandwiches before we left.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Common everyday verbs change shape in the past for every person (went, ate, bought, saw).',
      "After didn't, always reset back to the plain word (didn't go, didn't buy).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Use the past shape',
        instruction: 'Type the irregular past form of each everyday verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Maya',
          cue: 'eat',
          answer: 'ate',
          after: 'fresh sushi at Tsukiji.',
        },
        transformItems: [
          {
            id: '055-t1',
            before: 'Yesterday we',
            cue: 'go',
            accepted: ['went'],
            displayAnswer: 'went',
            after: 'to Kamakura by train.',
          },
          {
            id: '055-t2',
            before: 'Hana',
            cue: 'buy',
            accepted: ['bought'],
            displayAnswer: 'bought',
            after: 'a new umbrella at the station.',
          },
          {
            id: '055-t3',
            before: 'We',
            cue: 'see',
            accepted: ['saw'],
            displayAnswer: 'saw',
            after: 'cherry blossoms along the canal.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Reset after didn't",
        instruction: "Tap the clean negative form with didn't + plain word.",
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Maya',
          options: ["didn't buy", "didn't bought"],
          circled: "didn't buy",
          after: 'any souvenirs.',
        },
        slashItems: [
          {
            id: '055-s1',
            before: 'Ken was busy, so he',
            options: ["didn't come", "didn't came"],
            correct: "didn't come",
            after: 'to the team dinner.',
          },
          {
            id: '055-s2',
            before: 'We',
            options: ["didn't went", "didn't go"],
            correct: "didn't go",
            after: 'to the beach because of the typhoon.',
          },
          {
            id: '055-s3',
            before: 'Yuki',
            options: ["didn't had", "didn't have"],
            correct: "didn't have",
            after: 'her IC card in her pocket.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '055-own',
      cue: 'Write one sentence about somewhere you went or something you ate or bought recently.',
      example: 'Yesterday I went to a neighborhood bakery and bought two warm melon buns.',
      placeholder: 'Yesterday I went...',
      checkRule: {
        groups: [
          [
            '\\b(went|ate|bought|saw|came|had|drank|made|took|got|met|gave|read|wrote|left|found|felt|spent)\\b',
          ],
        ],
        minWords: 4,
        hint: 'Use a past shape changer like went, ate, bought, saw, came, or had.',
        success: 'Spot on! Saying those past shapes in real stories locks them in fast.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 056: Telling a story and giving past opinions
   * ====================================================================== */
  {
    id: '056',
    number: 56,
    sectionId: 4,
    stage: 2,
    title: 'Telling a story and giving past opinions',
    subtitle: 'Order events with First, Then, Next, After that, Finally.',
    patternPreview: 'First... Finally, about, because',
    coverLeft: 'assets/grammar/ch-056-a.jpg',
    coverRight: 'assets/grammar/ch-056-b.jpg',
    searchTerms:
      '056 56 telling a story and giving past opinions first... finally, about, because 1. order events with first, then, next, after that, finally. 2. name a topic with about (a movie about a bakery). 3. give past opinions + reasons (loved it beca',
    colorKey: {
      aLabel: 'story order & topic (about)',
      bLabel: 'past opinion & reason (because)',
    },
    points: [
      {
        number: 1,
        title: 'Line up steps with First, Then, Next, Finally',
        explain: 'Guide listeners through your story with First, Then, Next, After that, and Finally.',
        heroes: [
          {
            parts: [
              { text: 'First', tone: 'a', arrow: 'step 1', align: 'right' },
              { text: ' we took the train to Kobe. ' },
              { text: 'Finally', tone: 'a', arrow: 'last step', align: 'left' },
              { text: ' we watched the harbor lights.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-056-a.jpg',
          alt: 'Friends walking along the Kobe waterfront under glowing harbor lights',
          tone: 'a',
        },
        build: {
          caption: 'Story order road map',
          headers: [
            { label: 'Moment' },
            { label: 'Order word', tone: 'a' },
            { label: 'Example' },
          ],
          rows: [
            [{ text: 'Start' }, { text: 'First,', tone: 'a' }, { text: 'First, we met at the south gate.' }],
            [{ text: 'Step 2' }, { text: 'Then / Next,', tone: 'a' }, { text: 'Then we grabbed iced matcha.' }],
            [{ text: 'Step 3' }, { text: 'After that,', tone: 'a' }, { text: 'After that, we walked up the hill.' }],
            [{ text: 'End' }, { text: 'Finally,', tone: 'a' }, { text: 'Finally, we caught the 9:15 train.' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'First', tone: 'a' },
              { text: ', we visited the shrine. ' },
              { text: 'Then', tone: 'a' },
              { text: ' we ate soba for lunch.' },
            ],
          },
          {
            parts: [
              { text: 'After that', tone: 'a' },
              { text: ', we wandered around the old bookshops.' },
            ],
          },
          {
            parts: [
              { text: 'Finally', tone: 'a' },
              { text: ', we took the bus back to Kyoto Station.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How was Sunday? ' },
              { text: 'First', tone: 'a' },
              { text: ', we hiked behind Kamakura, and ' },
              { text: 'then', tone: 'a' },
              { text: ' we saw the sea.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sounds dreamy! ' },
              { text: 'After that', tone: 'a' },
              { text: ', did you grab pancakes by the beach?' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Name the topic with about',
        explain: 'Put about right after movie, book, show, or story to name the topic.',
        heroes: [
          {
            parts: [
              { text: 'We saw an anime movie ' },
              { text: 'about', tone: 'a', arrow: 'names topic', align: 'left' },
              { text: ' a tiny bakery in Kobe.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-056-b.jpg',
          alt: 'Warm illustrated movie poster of a little neighborhood bakery in Kobe',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina read a short book ' },
              { text: 'about', tone: 'a' },
              { text: ' tea farmers in Shizuoka.' },
            ],
          },
          {
            parts: [
              { text: 'Sam listened to a podcast ' },
              { text: 'about', tone: 'a' },
              { text: ' night trains in Japan.' },
            ],
          },
          {
            parts: [
              { text: 'We watched a cooking show ' },
              { text: 'about', tone: 'a' },
              { text: ' Osaka street food.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What was that new drama ' },
              { text: 'about', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It was ' },
              { text: 'about', tone: 'a' },
              { text: ' two sisters running a small ramen shop.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Share past opinions and reasons with because',
        explain: 'Give your past reaction, then add because plus a person or thing and an action.',
        heroes: [
          {
            parts: [
              { text: 'We ' },
              { text: 'loved it', tone: 'b', arrow: 'past opinion', align: 'right' },
              { text: ' ' },
              { text: 'because', tone: 'b', arrow: 'gives reason', pos: 'top' },
              { text: ' the story was so warm.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use -ing for what causes the feeling ("The movie was boring") and -ed for how you felt ("I was bored"). Keep a full mini-sentence after because ("because it was fun").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'enjoyed', tone: 'b' },
              { text: ' the museum ' },
              { text: 'because', tone: 'b' },
              { text: ' the garden was peaceful.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: "didn't like", tone: 'b' },
              { text: ' the sequel ' },
              { text: 'because', tone: 'b' },
              { text: ' the ending was boring.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'thought', tone: 'b' },
              { text: ' the concert was exciting ' },
              { text: 'because', tone: 'b' },
              { text: ' the crowd sang along.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you like the anime? I ' },
              { text: 'loved', tone: 'b' },
              { text: ' the music!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Me too! I ' },
              { text: 'liked', tone: 'b' },
              { text: ' it ' },
              { text: 'because', tone: 'b' },
              { text: ' the bakery felt so real.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Order past stories smoothly with First, Then, Next, After that, and Finally.',
      'Put about right after movie, book, show, or story to name the topic.',
      'Share your reaction, then add because + a full mini-sentence (because the story was warm).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Put the story in order',
        instruction: 'Tap the order word that fits each step of the day.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['First,', 'Finally,'],
          circled: 'First,',
          after: 'we bought our train tickets at Shinagawa.',
        },
        slashItems: [
          {
            id: '056-s1',
            before: 'We arrived in Kobe at noon.',
            options: ['First,', 'Then'],
            correct: 'Then',
            after: 'we walked straight to the bakery.',
          },
          {
            id: '056-s2',
            before: 'We ate fresh croissants by the park.',
            options: ['After that,', 'First,'],
            correct: 'After that,',
            after: 'we saw the movie.',
          },
          {
            id: '056-s3',
            before: 'It was a full day.',
            options: ['Next,', 'Finally,'],
            correct: 'Finally,',
            after: 'we caught the last bullet train home.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Name the topic with about',
        instruction: 'Tap the right small word to introduce each topic.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'It was an anime movie',
          options: ['about', 'for'],
          circled: 'about',
          after: 'a baker in Kobe.',
        },
        slashItems: [
          {
            id: '056-s4',
            before: 'Ken read an article',
            options: ['about', 'to'],
            correct: 'about',
            after: 'old coffee shops in Jinbocho.',
          },
          {
            id: '056-s5',
            before: 'We saw a fun show',
            options: ['with', 'about'],
            correct: 'about',
            after: 'a stray cat in Kyoto.',
          },
          {
            id: '056-s6',
            before: 'Haruka told a funny story',
            options: ['about', 'for'],
            correct: 'about',
            after: 'her first trip to Hokkaido.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Give past opinions and reasons',
        instruction: 'Tap the natural opinion or reason phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The movie was really',
          options: ['exciting', 'excited'],
          circled: 'exciting',
          after: 'from start to finish.',
        },
        slashItems: [
          {
            id: '056-s7',
            before: 'I fell asleep because the lecture was',
            options: ['boring', 'bored'],
            correct: 'boring',
            after: 'after lunch.',
          },
          {
            id: '056-s8',
            before: 'We loved the little inn',
            options: ['because', 'about'],
            correct: 'because',
            after: 'the owners were so kind.',
          },
          {
            id: '056-s9',
            before: 'Aoi liked the cafe because',
            options: ['quiet', 'it was quiet'],
            correct: 'it was quiet',
            after: 'on weekday mornings.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '056-own',
      cue: 'Write a short two-step story about a movie, book, or trip, and say why you liked or disliked it.',
      example: 'First I read a short book about Kyoto, and I loved it because the photos were relaxing.',
      placeholder: 'First I saw a movie about...',
      checkRule: {
        groups: [
          ['\\b(first|then|next|after that|finally)\\b'],
          ['\\bbecause\\b'],
        ],
        minWords: 6,
        hint: 'Use an order word (like First or Then) and because to give your reason.',
        success: 'Warm, clear storytelling! That flows like real everyday English.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 057: Asking about the past & negative question replies
   * ====================================================================== */
  {
    id: '057',
    number: 57,
    sectionId: 4,
    stage: 2,
    title: 'Asking about the past & negative question replies',
    subtitle: "Yes/no: Did + person + plain word (Yes, I did / No, I didn't).",
    patternPreview: 'Did you...?, "Didn\'t you...?" -> "No, I didn\'t"',
    coverLeft: 'assets/grammar/ch-057-a.jpg',
    coverRight: 'assets/grammar/ch-057-b.jpg',
    searchTerms:
      '057 57 asking about the past & negative question replies did you...?, "didn\'t you...?" -> "no, i didn\'t" 1. yes/no: did + person + plain word (yes, i did / no, i didn\'t). 2. open: what / where / how + did + person + plain word. 3. answer negative questions (didn\'t ',
    colorKey: {
      aLabel: 'Did + plain word',
      bLabel: 'reply by the real fact',
    },
    points: [
      {
        number: 1,
        title: 'Ask yes/no past questions with Did',
        explain: "Start with Did, add the person, and keep the action plain. Echo did or didn't back.",
        heroes: [
          {
            parts: [
              { text: 'Did', tone: 'a', arrow: 'past helper', align: 'right' },
              { text: ' you ' },
              { text: 'visit', tone: 'a', arrow: 'stays plain', pos: 'top' },
              { text: ' Nara last weekend?' },
            ],
          },
          {
            parts: [
              { text: 'Yes, I ' },
              { text: 'did', tone: 'a', arrow: 'echoes Did', align: 'right' },
              { text: '. The deer bowed for crackers!' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-057-a.jpg',
          alt: 'Friendly deer bowing to visitors in Nara Park on a sunny weekend',
          tone: 'a',
        },
        build: {
          caption: 'Past question pattern',
          headers: [
            { label: 'Question word' },
            { label: 'Helper', tone: 'a' },
            { label: 'Person' },
            { label: 'Plain word', tone: 'a' },
          ],
          rows: [
            [{ text: '(yes / no)' }, { text: 'Did', tone: 'a' }, { text: 'you' }, { text: 'visit Nara?', tone: 'a' }],
            [{ text: 'Where' }, { text: 'did', tone: 'a' }, { text: 'Taro' }, { text: 'eat lunch?', tone: 'a' }],
            [{ text: 'What' }, { text: 'did', tone: 'a' }, { text: 'she' }, { text: 'buy there?', tone: 'a' }],
            [{ text: 'How' }, { text: 'did', tone: 'a' }, { text: 'they' }, { text: 'get home?', tone: 'a' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Did already carries the past time, so keep the action plain ("Did you go?", never "Did you went?"). In fast speech, "Did you" often blends into "Didja."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Did', tone: 'a' },
              { text: ' you ' },
              { text: 'catch', tone: 'a' },
              { text: ' the express train? Yes, I ' },
              { text: 'did', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Did', tone: 'a' },
              { text: ' Ken ' },
              { text: 'bring', tone: 'a' },
              { text: ' his camera? No, he ' },
              { text: "didn't", tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Did', tone: 'a' },
              { text: ' it ' },
              { text: 'snow', tone: 'a' },
              { text: ' in Sapporo? Yes, it ' },
              { text: 'did', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did', tone: 'a' },
              { text: ' you ' },
              { text: 'try', tone: 'a' },
              { text: ' the persimmon leaf sushi in Nara?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I ' },
              { text: 'did', tone: 'a' },
              { text: '! We bought a box for the train.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Ask for details with What, Where, or How',
        explain: 'Put the question word first, then did, the person, and the plain action word.',
        heroes: [
          {
            parts: [
              { text: 'Where did', tone: 'a', arrow: 'word + did', align: 'right' },
              { text: ' you ' },
              { text: 'stay', tone: 'a', arrow: 'plain word', pos: 'top' },
              { text: ' in Nara?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-057-b.jpg',
          alt: 'Haruka looking at her dead smartphone battery beside an iced coffee',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'What did', tone: 'a' },
              { text: ' you ' },
              { text: 'order', tone: 'a' },
              { text: ' at the ramen shop?' },
            ],
          },
          {
            parts: [
              { text: 'When did', tone: 'a' },
              { text: ' the concert ' },
              { text: 'end', tone: 'a' },
              { text: ' last night?' },
            ],
          },
          {
            parts: [
              { text: 'How did', tone: 'a' },
              { text: ' Maya ' },
              { text: 'find', tone: 'a' },
              { text: ' that hidden bakery?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What did', tone: 'a' },
              { text: ' you ' },
              { text: 'do', tone: 'a' },
              { text: ' after the temple closed?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'We walked through Naramachi and drank hot green tea.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Answer "Didn\'t you...?" by the fact',
        explain: 'Ignore the "not" in Didn\'t you...? questions. Say Yes if it happened, and No if it did not.',
        heroes: [
          {
            parts: [
              { text: '"' },
              { text: "Didn't you", tone: 'a', arrow: 'negative check', align: 'right' },
              { text: ' get my message?"' },
            ],
          },
          {
            parts: [
              { text: '"' },
              { text: "No, I didn't.", tone: 'b', arrow: 'fact: no message', align: 'right' },
              { text: ' My battery died."' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Japanese "hai/iie" agrees with the question, but English always answers the real fact: happened = Yes, didn\'t happen = No. If you didn\'t go, answer "No, I didn\'t," never "Yes, I didn\'t."',
        },
        moreExamples: [
          {
            parts: [
              { text: '"Didn\'t you eat lunch?" "' },
              { text: "No, I didn't.", tone: 'b' },
              { text: ' I was in meetings."' },
            ],
          },
          {
            parts: [
              { text: '"Didn\'t you see Yuki?" "' },
              { text: 'Yes, I did!', tone: 'b' },
              { text: ' She waved from the escalator."' },
            ],
          },
          {
            parts: [
              { text: '"Didn\'t it rain?" "' },
              { text: "No, it didn't.", tone: 'b' },
              { text: ' The sky cleared up."' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "Didn't you", tone: 'a' },
              { text: ' bring your umbrella today?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "No, I didn't.", tone: 'b' },
              { text: ' I left it right by my front door!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Ask yes/no past questions with Did + person + plain word (Did you visit Nara?).',
      'Put What, Where, or How first, then did + person + plain word (Where did you stay?).',
      'Answer "Didn\'t you...?" by the real fact: Yes if it happened, No if it didn\'t.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Keep the action plain after Did',
        instruction: 'Tap the right verb form for each past question.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Did you',
          options: ['visit', 'visited'],
          circled: 'visit',
          after: 'Nara last weekend?',
        },
        slashItems: [
          {
            id: '057-s1',
            before: 'Did Ken',
            options: ['go', 'went'],
            correct: 'go',
            after: 'to the gym before work?',
          },
          {
            id: '057-s2',
            before: 'Did you',
            options: ['saw', 'see'],
            correct: 'see',
            after: 'the sunset from the roof?',
          },
          {
            id: '057-s3',
            before: 'Did Haruka',
            options: ['bought', 'buy'],
            correct: 'buy',
            after: 'a ticket for the express train?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build open past questions',
        instruction: 'Put the words in order using did + the plain action word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'where / you / stay',
          answer: 'Where did you stay',
          after: 'in Nara?',
        },
        transformItems: [
          {
            id: '057-t1',
            cue: 'what / Ken / eat',
            accepted: ['What did Ken eat'],
            displayAnswer: 'What did Ken eat',
            after: 'for breakfast?',
          },
          {
            id: '057-t2',
            cue: 'where / they / go',
            accepted: ['Where did they go'],
            displayAnswer: 'Where did they go',
            after: 'after work?',
          },
          {
            id: '057-t3',
            cue: 'how / you / get',
            accepted: ['How did you get'],
            displayAnswer: 'How did you get',
            after: 'to the airport?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Reply to "Didn\'t you...?" by the fact',
        instruction: 'Read the real situation and pick the true English answer.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: "Didn't you get my message?",
          before: '',
          options: ["No, I didn't.", 'Yes, I did.'],
          circled: "No, I didn't.",
          after: 'My phone battery died.',
        },
        slashItems: [
          {
            id: '057-s4',
            speakerA: "Didn't you eat breakfast?",
            before: '',
            options: ["No, I didn't.", "Yes, I didn't."],
            correct: "No, I didn't.",
            after: "I'm starving right now.",
          },
          {
            id: '057-s5',
            speakerA: "Didn't you lock the balcony door?",
            before: '',
            options: ['Yes, I did.', 'No, I did.'],
            correct: 'Yes, I did.',
            after: 'I checked it twice before we left.',
          },
          {
            id: '057-s6',
            speakerA: "Didn't Sora come to the picnic?",
            before: '',
            options: ["Yes, she didn't.", "No, she didn't."],
            correct: "No, she didn't.",
            after: 'She had a slight cold.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '057-own',
      cue: 'Write one past question to ask a friend about their weekend, starting with Did or What / Where did.',
      example: 'Where did you go for lunch last Saturday?',
      placeholder: 'Did you... / Where did you...',
      checkRule: {
        groups: [['\\bdid\\s+(you|he|she|they|we|[a-z]+)\\s+[a-z]+']],
        minWords: 4,
        hint: 'Use Did or What/Where/When/How did + a person + a plain action word.',
        success: 'Clean question! Notice how natural Did + plain word sounds.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 058: Who did it? vs. Who did you call?
   * ====================================================================== */
  {
    id: '058',
    number: 58,
    sectionId: 4,
    stage: 2,
    title: 'Who did it? vs. Who did you call?',
    subtitle: 'Put the past verb straight after Who / What for the doer, or use did for the receiver.',
    patternPreview: 'Who broke...? vs. Who did Mina call?',
    coverLeft: 'assets/grammar/ch-058-a.jpg',
    coverRight: 'assets/grammar/ch-058-b.jpg',
    searchTerms:
      '058 58 who did it? vs. who did you call? who broke...? vs. who did mina call? 1. asking who did the action: put the past verb straight after who / what, no did (who broke the bowl?). 2. asking who received the action: use did + person + p',
    colorKey: {
      aLabel: 'asking who did it (no did)',
      bLabel: 'asking who got it (use did)',
    },
    points: [
      {
        number: 1,
        title: 'Ask who did it: skip did',
        explain: 'When Who or What did the action, put the past verb right after it. Do not add did.',
        heroes: [
          {
            parts: [
              { text: 'Who', tone: 'a', arrow: 'the doer', align: 'right' },
              { text: ' ' },
              { text: 'broke', tone: 'a', arrow: 'past verb, no did', pos: 'top' },
              { text: ' the matcha bowl?' },
            ],
          },
          {
            parts: [
              { text: 'What', tone: 'a', arrow: 'caused it', align: 'right' },
              { text: ' ' },
              { text: 'happened', tone: 'a', arrow: 'straight to past', pos: 'top' },
              { text: ' on the Chuo Line?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-058-a.jpg',
          alt: 'Cracked green ceramic matcha bowl on a wooden Tokyo cafe counter',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: 'Why skip did? Because Who simply drops into the doer\'s spot in normal order ("Ken broke it" becomes "Who broke it?"). Never force did ("Who broke the bowl?", not "Who did break").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Who made', tone: 'a' },
              { text: ' this amazing ginger pork?' },
            ],
          },
          {
            parts: [
              { text: 'Who left', tone: 'a' },
              { text: ' a green Suica card on the counter?' },
            ],
          },
          {
            parts: [
              { text: 'What woke', tone: 'a' },
              { text: ' you up at five this morning?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Yum! ' },
              { text: 'Who brought', tone: 'a' },
              { text: ' these Kyoto green tea cookies?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Haruka did! She got back from her trip last night.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Ask who got the action: use did',
        explain: 'When you already know the doer and ask about the receiver, use did plus a plain verb.',
        heroes: [
          {
            parts: [
              { text: 'Who ' },
              { text: 'did Mina', tone: 'b', arrow: 'did + doer', align: 'right' },
              { text: ' ' },
              { text: 'call', tone: 'b', arrow: 'plain word', pos: 'top' },
              { text: ' for help?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-058-b.jpg',
          alt: 'Mina on her phone calling a pottery repair shop behind the tea counter',
          tone: 'b',
        },
        build: {
          caption: 'Doer vs. receiver at a glance',
          headers: [
            { label: 'You want to know...' },
            { label: 'Pattern' },
            { label: 'Example' },
          ],
          rows: [
            [{ text: 'Who did the call' }, { text: 'Who + past verb', tone: 'a' }, { text: 'Who called Mina?', tone: 'a' }],
            [{ text: 'Who Mina called' }, { text: 'Who + did + doer + plain', tone: 'b' }, { text: 'Who did Mina call?', tone: 'b' }],
            [{ text: 'What caused the delay' }, { text: 'What + past verb', tone: 'a' }, { text: 'What delayed the train?', tone: 'a' }],
            [{ text: 'What you saw' }, { text: 'What + did + doer + plain', tone: 'b' }, { text: 'What did you see?', tone: 'b' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Who ' },
              { text: 'did Sam meet', tone: 'b' },
              { text: ' at Shibuya Crossing?' },
            ],
          },
          {
            parts: [
              { text: 'What ' },
              { text: 'did Yuki order', tone: 'b' },
              { text: ' for dessert?' },
            ],
          },
          {
            parts: [
              { text: 'Who ' },
              { text: 'did you text', tone: 'b' },
              { text: ' after the show?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Who texted', tone: 'a' },
              { text: ' you just now? You look happy!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'My sister! Wait, who ' },
              { text: 'did you invite', tone: 'b' },
              { text: ' for Saturday?' },
            ],
          },
        ],
      },
    ],
    recap: [
      'When Who or What did the action, skip did and use the past word (Who broke it?).',
      'When asking who got the action, use did + person + plain word (Who did Mina call?).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Ask who did it (skip did)',
        instruction: 'Tap the clean question when asking who or what did the action.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Who broke', 'Who did break'],
          circled: 'Who broke',
          after: 'the matcha bowl?',
        },
        slashItems: [
          {
            id: '058-s1',
            before: '',
            options: ['Who did pay', 'Who paid'],
            correct: 'Who paid',
            after: 'for our iced coffees?',
          },
          {
            id: '058-s2',
            before: '',
            options: ['What caused', 'What did cause'],
            correct: 'What caused',
            after: 'the delay on the Yamanote Line?',
          },
          {
            id: '058-s3',
            before: '',
            options: ['Who did win', 'Who won'],
            correct: 'Who won',
            after: 'the baseball game last night?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Doer or receiver?',
        instruction: 'Write the exact question for the person in brackets.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Mina called Ken.',
          cue: 'Ask about Ken',
          answer: 'Who did Mina call?',
        },
        transformItems: [
          {
            id: '058-t1',
            before: 'Taro made the curry.',
            cue: 'Ask about Taro',
            accepted: ['Who made the curry', 'Who made the curry?'],
            displayAnswer: 'Who made the curry?',
          },
          {
            id: '058-t2',
            before: 'Aoi met Sam at the station.',
            cue: 'Ask about Sam',
            accepted: [
              'Who did Aoi meet',
              'Who did Aoi meet?',
              'Who did Aoi meet at the station',
              'Who did Aoi meet at the station?',
            ],
            displayAnswer: 'Who did Aoi meet?',
          },
          {
            id: '058-t3',
            before: 'Ren texted Haruka.',
            cue: 'Ask about Haruka',
            accepted: ['Who did Ren text', 'Who did Ren text?'],
            displayAnswer: 'Who did Ren text?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '058-own',
      cue: 'Write one question asking who did something (no did), like "Who cooked dinner last night?".',
      example: 'Who left the office lights on last night?',
      placeholder: 'Who made... / What happened...',
      checkRule: {
        groups: [['^(who|what)\\s+(?!did\\b)[a-z]+']],
        minWords: 4,
        hint: 'Start with Who or What followed straight by a past verb (no did).',
        success: 'Nailed it! Straight from Who/What into the past action sounds super crisp.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 059: People, things, and places
   * ====================================================================== */
  {
    id: '059',
    number: 59,
    sectionId: 4,
    stage: 2,
    title: 'People, things, and places',
    subtitle: 'Pair some-, any-, every-, and no- with -one, -thing, and -where, always with a singular verb.',
    patternPreview: 'someone / something / somewhere / anything',
    coverLeft: 'assets/grammar/ch-059-a.jpg',
    coverRight: 'assets/grammar/ch-059-b.jpg',
    searchTerms:
      '059 59 people, things, and places someone / something / somewhere / anything 1. match -one (people), -thing (objects), -where (places) with some- (yes), any- (questions/negatives or "no limit"), every-, no-, always with a singular verb. ',
    colorKey: {
      aLabel: '-one / -thing / -where (+ singular)',
      bLabel: 'describing word comes after',
    },
    points: [
      {
        number: 1,
        title: 'Match -one, -thing, and -where with singular verbs',
        explain: 'Pair some-, any-, every-, and no- with -one, -thing, or -where. Always follow them with a singular verb.',
        heroes: [
          {
            parts: [
              { text: 'Someone', tone: 'a', arrow: 'unknown person', align: 'right' },
              { text: ' left a blue umbrella by the door.' },
            ],
          },
          {
            parts: [
              { text: 'Everyone', tone: 'a', arrow: 'always singular', align: 'right' },
              { text: ' ' },
              { text: 'is', tone: 'a', arrow: 'is, not are', pos: 'top' },
              { text: ' ready for lunch.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-059-a.jpg',
          alt: 'Forgotten blue umbrella leaning by a cozy Tokyo cafe doorway',
          tone: 'a',
        },
        build: {
          caption: 'One simple grid for twelve words',
          headers: [
            { label: 'Meaning' },
            { label: 'Person (-one)', tone: 'a' },
            { label: 'Thing (-thing)', tone: 'a' },
            { label: 'Place (-where)', tone: 'a' },
          ],
          rows: [
            [{ text: 'some- (yes)' }, { text: 'someone', tone: 'a' }, { text: 'something', tone: 'a' }, { text: 'somewhere', tone: 'a' }],
            [{ text: 'any- (? / not / free)' }, { text: 'anyone', tone: 'a' }, { text: 'anything', tone: 'a' }, { text: 'anywhere', tone: 'a' }],
            [{ text: 'every- (all)' }, { text: 'everyone', tone: 'a' }, { text: 'everything', tone: 'a' }, { text: 'everywhere', tone: 'a' }],
            [{ text: 'no- (zero)' }, { text: 'no one', tone: 'a' }, { text: 'nothing', tone: 'a' }, { text: 'nowhere', tone: 'a' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Think of everyone as "every single one," which is why it always takes a singular verb ("Everyone is here," never "Everyone are"). Write "no one" as two words; somebody and someone mean the same.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Did ' },
              { text: 'anyone', tone: 'a' },
              { text: ' see my IC card?' },
            ],
          },
          {
            parts: [
              { text: 'No one', tone: 'a' },
              { text: ' ' },
              { text: 'knows', tone: 'a' },
              { text: ' why the elevator stopped.' },
            ],
          },
          {
            parts: [
              { text: 'You can sit ' },
              { text: 'anywhere', tone: 'a' },
              { text: ' in this car.' },
            ],
          },
          {
            parts: [
              { text: 'Everything', tone: 'a' },
              { text: ' on this menu ' },
              { text: 'looks', tone: 'a' },
              { text: ' delicious!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is ' },
              { text: 'everyone', tone: 'a' },
              { text: ' on the platform? I think ' },
              { text: 'someone', tone: 'a' },
              { text: ' is missing.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, ' },
              { text: 'no one', tone: 'a' },
              { text: ' is missing! Ren is right behind you.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Put describing words AFTER them',
        explain: 'Place describing words right after something, someone, or somewhere, never before them.',
        heroes: [
          {
            parts: [
              { text: "Let's find " },
              { text: 'somewhere', tone: 'a', arrow: 'place word', align: 'right' },
              { text: ' ' },
              { text: 'quiet', tone: 'b', arrow: 'comes after', pos: 'top' },
              { text: ' near the station.' },
            ],
          },
          {
            parts: [
              { text: 'I really want ' },
              { text: 'something', tone: 'a', arrow: 'thing word', align: 'right' },
              { text: ' ' },
              { text: 'warm', tone: 'b', arrow: 'comes after', pos: 'top' },
              { text: ' to drink.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-059-b.jpg',
          alt: 'Two friends entering a quiet warm cafe on a chilly Tokyo evening',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Unlike regular pairs ("a cold drink"), describing words always go AFTER something, someone, or somewhere: say "something cold" or "somewhere quiet," never "cold something."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Grab ' },
              { text: 'something', tone: 'a' },
              { text: ' ' },
              { text: 'cold', tone: 'b' },
              { text: ' from the vending machine.' },
            ],
          },
          {
            parts: [
              { text: 'Did you meet ' },
              { text: 'anyone', tone: 'a' },
              { text: ' ' },
              { text: 'new', tone: 'b' },
              { text: ' at the meetup?' },
            ],
          },
          {
            parts: [
              { text: 'There is ' },
              { text: 'nothing', tone: 'a' },
              { text: ' ' },
              { text: 'wrong', tone: 'b' },
              { text: ' with your phone.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are you hungry for ' },
              { text: 'anything', tone: 'a' },
              { text: ' ' },
              { text: 'sweet', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! Let\'s find ' },
              { text: 'somewhere', tone: 'a' },
              { text: ' ' },
              { text: 'cozy', tone: 'b' },
              { text: ' for matcha cake.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Pair some-, any-, every-, and no- with -one, -thing, or -where, always with a singular verb.',
      'Put describing words right after these words, never before them (something warm, somewhere quiet).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the right word and singular verb',
        instruction: 'Tap the natural choice for each sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Everyone in our team',
          options: ['is', 'are'],
          circled: 'is',
          after: 'coming to the dinner.',
        },
        slashItems: [
          {
            id: '059-s1',
            before: 'Did',
            options: ['someone', 'anyone'],
            correct: 'anyone',
            after: 'bring a phone charger?',
          },
          {
            id: '059-s2',
            before: 'Everything at that bakery',
            options: ['smell', 'smells'],
            correct: 'smells',
            after: 'fresh out of the oven.',
          },
          {
            id: '059-s3',
            before: 'My wallet was not in my bag, and I looked',
            options: ['everywhere', 'anywhere'],
            correct: 'everywhere',
            after: 'for it.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Put the describing word after',
        instruction: 'Combine the two words in natural English order.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I want',
          cue: 'warm + something',
          answer: 'something warm',
          after: 'to drink.',
        },
        transformItems: [
          {
            id: '059-t1',
            before: "Let's go",
            cue: 'quiet + somewhere',
            accepted: ['somewhere quiet'],
            displayAnswer: 'somewhere quiet',
            after: 'to talk.',
          },
          {
            id: '059-t2',
            before: 'Would you like',
            cue: 'cold + something',
            accepted: ['something cold'],
            displayAnswer: 'something cold',
            after: 'after your run?',
          },
          {
            id: '059-t3',
            before: 'Did you try',
            cue: 'new + anything',
            accepted: ['anything new'],
            displayAnswer: 'anything new',
            after: 'in Osaka?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '059-own',
      cue: 'Write one sentence using something, someone, or somewhere followed right after by a describing word.',
      example: 'After work, I want to go somewhere quiet and drink something warm.',
      placeholder: 'I want to find somewhere...',
      checkRule: {
        groups: [
          [
            '\\b(someone|anyone|everyone|no one|something|anything|everything|nothing|somewhere|anywhere|everywhere|nowhere)\\s+[a-z]{3,}',
          ],
        ],
        minWords: 4,
        hint: 'Use a word like something, someone, or somewhere with a describing word right after it (like something warm).',
        success: 'Smooth! Putting the describing word right after sounds 100% natural.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 060: Saying there is zero
   * ====================================================================== */
  {
    id: '060',
    number: 60,
    sectionId: 4,
    stage: 2,
    title: 'Saying there is zero',
    subtitle: "Put no straight before a thing (There's no oat milk left).",
    patternPreview: 'no, none, none of, one negative only',
    coverLeft: 'assets/grammar/ch-060-a.jpg',
    coverRight: 'assets/grammar/ch-060-b.jpg',
    searchTerms:
      "060 60 saying there is zero no, none, none of, one negative only 1. put no straight before a thing (there's no oat milk left). 2. answer with standalone none when the thing is obvious. 3. use none of the / my / them for a nam",
    colorKey: {
      aLabel: 'no + thing / standalone none',
      bLabel: 'none of + group (1 negative)',
    },
    points: [
      {
        number: 1,
        title: 'Put no straight before a thing',
        explain: 'Use no right before a thing with a positive verb to say zero is left.',
        heroes: [
          {
            parts: [
              { text: "Sorry, there's " },
              { text: 'no', tone: 'a', arrow: 'zero + thing', align: 'right' },
              { text: ' oat milk left today.' },
            ],
          },
          {
            parts: [
              { text: 'I have ' },
              { text: 'no cash', tone: 'a', arrow: 'positive verb + no', align: 'right' },
              { text: ' for the ticket machine.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-060-a.jpg',
          alt: 'Barista holding an empty oat milk carton behind a Tokyo espresso bar',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There are ' },
              { text: 'no seats', tone: 'a' },
              { text: ' left on the 8:00 train.' },
            ],
          },
          {
            parts: [
              { text: 'We had ' },
              { text: 'no problem', tone: 'a' },
              { text: ' finding the guest house.' },
            ],
          },
          {
            parts: [
              { text: 'There is ' },
              { text: 'no elevator', tone: 'a' },
              { text: ' in this tiny building.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Could I get an iced oat latte?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sorry, we have ' },
              { text: 'no oat milk', tone: 'a' },
              { text: ' left, but we have soy milk.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Answer with standalone none',
        explain: 'Use none all by itself when both people already know what thing you mean.',
        heroes: [
          {
            parts: [
              { text: '"How many bento boxes are left?" "' },
              { text: 'None', tone: 'a', arrow: 'stands alone', align: 'right' },
              { text: '. They sold out!"' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-060-b.jpg',
          alt: 'Quiet Shibuya side street at 6 a.m. with closed cafe shutters',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: '"How much milk is in the fridge?" "' },
              { text: 'None', tone: 'a' },
              { text: ', I drank the last glass."' },
            ],
          },
          {
            parts: [
              { text: '"How many mistakes did you make?" "' },
              { text: 'None', tone: 'a' },
              { text: '!"' },
            ],
          },
          {
            parts: [
              { text: 'I checked for green tea bags, and there were ' },
              { text: 'none', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How many window seats are still open?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'None', tone: 'a' },
              { text: ', sorry. Only aisle seats are left.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Use none of for a named group (one negative only)',
        explain: 'Say none of before the, my, these, or them. Keep the verb positive so you negate only once.',
        heroes: [
          {
            parts: [
              { text: 'None of', tone: 'b', arrow: 'zero in group', align: 'right' },
              { text: ' the cafes near Shibuya Station ' },
              { text: 'were', tone: 'b', arrow: 'positive verb', align: 'left' },
              { text: ' open at six.' },
            ],
          },
        ],
        build: {
          caption: 'Clean ways to say zero',
          headers: [
            { label: 'Pattern' },
            { label: 'Use it when...' },
            { label: 'Example' },
          ],
          rows: [
            [{ text: 'no + thing', tone: 'a' }, { text: 'straight before a thing' }, { text: "There's no oat milk.", tone: 'a' }],
            [{ text: 'none', tone: 'a' }, { text: 'alone, no thing after' }, { text: '"How many?" "None."', tone: 'a' }],
            [{ text: 'none of + the/my/them', tone: 'b' }, { text: 'zero inside a named set' }, { text: 'None of my friends came.', tone: 'b' }],
            [{ text: 'not + any', tone: 'b' }, { text: 'one negative only' }, { text: "I didn't see anyone.", tone: 'b' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Standard English allows only ONE negative per thought: say "I didn\'t see anyone" OR "I saw no one," never "I didn\'t see nobody." (Songs bend this for style, but avoid it in clear speech.)',
        },
        moreExamples: [
          {
            parts: [
              { text: 'None of my keys', tone: 'b' },
              { text: ' fit that old mailbox.' },
            ],
          },
          {
            parts: [
              { text: 'None of them', tone: 'b' },
              { text: ' knew the shortcut to the park.' },
            ],
          },
          {
            parts: [
              { text: 'None of the local trains', tone: 'b' },
              { text: ' stopped during the storm.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did any of the ramen shops stay open past midnight?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, ' },
              { text: 'none of them', tone: 'b' },
              { text: ' were open, so we grabbed convenience store udon.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put no before a thing with a positive verb to say zero is left (no oat milk).',
      'Use standalone none when both people already know what thing you mean.',
      'Use none of for a named group, and keep only one negative per sentence.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick no or none',
        instruction: 'Use no right before a thing, and none all by itself.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "Sorry, there's",
          options: ['no', 'none'],
          circled: 'no',
          after: 'oat milk left.',
        },
        slashItems: [
          {
            id: '060-s1',
            speakerA: 'How much sugar is left in the jar?',
            before: '',
            options: ['No.', 'None.'],
            correct: 'None.',
            after: "I'll pick up a bag on my way home.",
          },
          {
            id: '060-s2',
            before: 'I checked my wallet and had',
            options: ['no', 'none'],
            correct: 'no',
            after: 'coins for the locker.',
          },
          {
            id: '060-s3',
            before: 'There was',
            options: ['no', 'none'],
            correct: 'no',
            after: 'line at the bakery this morning.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Use none of cleanly',
        instruction: 'Tap the right zero phrase with only one negative.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['None of the', 'No the'],
          circled: 'None of the',
          after: 'cafes were open at six.',
        },
        slashItems: [
          {
            id: '060-s4',
            before: 'None of my coworkers',
            options: ['knew', "didn't know"],
            correct: 'knew',
            after: 'the meeting moved to Room 4.',
          },
          {
            id: '060-s5',
            before: 'I tried three shops, and',
            options: ['no of them', 'none of them'],
            correct: 'none of them',
            after: 'sold matcha powder.',
          },
          {
            id: '060-s6',
            before: 'Ken looked around the station, but he',
            options: ["didn't see anyone", "didn't see no one"],
            correct: "didn't see anyone",
            after: 'he recognized.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Swap not...any for no',
        instruction: 'Rewrite each phrase using a positive verb + no.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: "don't have any time",
          answer: 'have no time',
          after: 'before lunch.',
        },
        transformItems: [
          {
            id: '060-t1',
            before: 'I',
            cue: "don't have any cash",
            accepted: ['have no cash'],
            displayAnswer: 'have no cash',
            after: 'on me right now.',
          },
          {
            id: '060-t2',
            before: 'There',
            cue: "isn't any milk",
            accepted: ['is no milk', "'s no milk"],
            displayAnswer: 'is no milk',
            after: 'in the fridge.',
          },
          {
            id: '060-t3',
            before: 'We',
            cue: "didn't see anyone",
            accepted: ['saw no one'],
            displayAnswer: 'saw no one',
            after: 'on the trail.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '060-own',
      cue: 'Write one sentence about something you ran out of or a group where zero fit, using no, none, or none of.',
      example: 'There is no coffee left in the kitchen, and none of the shops are open yet.',
      placeholder: 'There is no... / None of my...',
      checkRule: {
        groups: [['\\b(no\\s+[a-z]+|none|none\\s+of)\\b']],
        minWords: 4,
        hint: 'Use no + a thing (like no coffee), standalone none, or none of + a group.',
        success: 'Clean and clear! One single negative keeps your English sharp.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 061: One by one, or the whole set
   * ====================================================================== */
  {
    id: '061',
    number: 61,
    sectionId: 4,
    stage: 2,
    title: 'One by one, or the whole set',
    subtitle: 'Keep the thing and action singular after each and every (every store sells).',
    patternPreview: 'each and every',
    coverLeft: 'assets/grammar/ch-061-a.jpg',
    coverRight: 'assets/grammar/ch-061-b.jpg',
    searchTerms:
      '061 61 one by one, or the whole set each and every 1. keep the thing and action singular after each and every (every store sells). 2. use each for 2 items or individual focus (each hand); every for 3+ together. ',
    colorKey: {
      aLabel: 'each / every + singular',
      bLabel: 'each of + plural thing',
    },
    points: [
      {
        number: 1,
        title: 'Keep things and actions singular after each and every',
        explain: 'Put one single thing and a singular verb right after each or every, even for many items.',
        heroes: [
          {
            parts: [
              { text: 'Every', tone: 'a', arrow: 'all of them', align: 'right' },
              { text: ' convenience store on this street ' },
              { text: 'sells', tone: 'a', arrow: 'singular +s', align: 'left' },
              { text: ' coffee.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-061-a.jpg',
          alt: 'Glowing convenience stores lined up along a Tokyo street at dusk',
          tone: 'a',
        },
        build: {
          caption: 'How each and every match the verb',
          headers: [
            { label: 'Starter' },
            { label: 'Thing' },
            { label: 'Action', tone: 'a' },
          ],
          rows: [
            [{ text: 'Every', tone: 'a' }, { text: 'store (1)', tone: 'a' }, { text: 'sells coffee.', tone: 'a' }],
            [{ text: 'Each', tone: 'a' }, { text: 'ticket (1)', tone: 'a' }, { text: 'has a seat number.', tone: 'a' }],
            [{ text: 'Each of the', tone: 'b' }, { text: 'rooms (2+)', tone: 'b' }, { text: 'has its own bath.', tone: 'a' }],
            [{ text: 'Each of my', tone: 'b' }, { text: 'friends (2+)', tone: 'b' }, { text: 'brought a snack.', tone: 'a' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Every train', tone: 'a' },
              { text: ' on this line ' },
              { text: 'stops', tone: 'a' },
              { text: ' at Shinagawa.' },
            ],
          },
          {
            parts: [
              { text: 'Each student', tone: 'a' },
              { text: ' ' },
              { text: 'gets', tone: 'a' },
              { text: ' a fresh worksheet.' },
            ],
          },
          {
            parts: [
              { text: 'Every person', tone: 'a' },
              { text: ' in our office ' },
              { text: 'brings', tone: 'a' },
              { text: ' a reusable mug.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Does ' },
              { text: 'every station', tone: 'a' },
              { text: ' here ' },
              { text: 'have', tone: 'a' },
              { text: ' coin lockers?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Almost! ' },
              { text: 'Every big station', tone: 'a' },
              { text: ' ' },
              { text: 'has', tone: 'a' },
              { text: ' plenty near the main gate.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Each for 2 or one-by-one; every for 3+ together',
        explain: 'Pick each for two items or individual focus. Pick every for three or more seen as a group.',
        heroes: [
          {
            parts: [
              { text: 'She held a warm pastry in ' },
              { text: 'each', tone: 'a', arrow: '2 hands only', align: 'left' },
              { text: ' hand.' },
            ],
          },
          {
            parts: [
              { text: 'Every', tone: 'a', arrow: '3+ as a set', align: 'right' },
              { text: ' seat on the Shinkansen was full.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-061-b.jpg',
          alt: 'Peaceful Kyoto ryokan room with its own private cedar soaking bath',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Never say "every people are" (say "every person is"), and never say "every hand" because you only have two hands (say "each hand").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There are cherry trees on ' },
              { text: 'each side', tone: 'a' },
              { text: ' of the Meguro River.' },
            ],
          },
          {
            parts: [
              { text: 'Ken checks the weather ' },
              { text: 'every morning', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The chef plated ' },
              { text: 'each bowl', tone: 'a' },
              { text: ' carefully by hand.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are you carrying a bag in ' },
              { text: 'each hand', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I bought gifts for ' },
              { text: 'every coworker', tone: 'a' },
              { text: ' on my floor!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Use each of + plural thing + singular action',
        explain: 'Say each of before the, my, these, or them with a plural thing, then keep the action singular.',
        heroes: [
          {
            parts: [
              { text: 'Each of the', tone: 'b', arrow: 'each of + plural', align: 'right' },
              { text: ' ryokan rooms ' },
              { text: 'has', tone: 'a', arrow: 'singular action', align: 'left' },
              { text: ' its own bath.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Even though "the rooms" is plural, the core word is still singular "each," so keep the action singular: "Each of the rooms has a bath."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Each of the boxes', tone: 'b' },
              { text: ' ' },
              { text: 'holds', tone: 'a' },
              { text: ' six handmade mochi.' },
            ],
          },
          {
            parts: [
              { text: 'Each of my friends', tone: 'b' },
              { text: ' ' },
              { text: 'lives', tone: 'a' },
              { text: ' on a different train line.' },
            ],
          },
          {
            parts: [
              { text: 'Each of us', tone: 'b' },
              { text: ' ' },
              { text: 'paid', tone: 'a' },
              { text: ' 2,000 yen for the hot pot.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How was the Hakone ryokan?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Amazing! ' },
              { text: 'Each of the rooms', tone: 'b' },
              { text: ' ' },
              { text: 'looks', tone: 'a' },
              { text: ' out over the cedar trees.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Follow each and every with one singular thing and a singular verb (every store sells coffee).',
      'Use each for two items or one-by-one focus, and every for three or more together.',
      'Use each of + the/my/these + a plural thing, then keep the action singular.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Keep it singular after each and every',
        instruction: 'Tap the singular pair that matches each or every.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Every convenience store on this block',
          options: ['sells', 'sell'],
          circled: 'sells',
          after: 'hot coffee.',
        },
        slashItems: [
          {
            id: '061-s1',
            before: 'Every',
            options: ['person is', 'people are'],
            correct: 'person is',
            after: 'welcome at the English club.',
          },
          {
            id: '061-s2',
            before: 'Each',
            options: ['ticket has', 'tickets have'],
            correct: 'ticket has',
            after: 'a QR code on the back.',
          },
          {
            id: '061-s3',
            before: 'Every morning train',
            options: ['arrives', 'arrive'],
            correct: 'arrives',
            after: 'right on the minute.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Pick each or every',
        instruction: 'Use each for two items, and every for three or more together.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'She held a shopping bag in',
          options: ['each', 'every'],
          circled: 'each',
          after: 'hand.',
        },
        slashItems: [
          {
            id: '061-s4',
            before: 'Old stone lanterns line',
            options: ['each', 'every'],
            correct: 'each',
            after: 'side of the shrine path.',
          },
          {
            id: '061-s5',
            before: 'Ren rides his bike to work almost',
            options: ['each', 'every'],
            correct: 'every',
            after: 'day of the week.',
          },
          {
            id: '061-s6',
            before: 'Yuki wore a small silver ring on',
            options: ['each', 'every'],
            correct: 'each',
            after: 'thumb.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Match the singular action after each of',
        instruction: 'Type the singular present form of each action word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Each of the ryokan rooms',
          cue: 'have',
          answer: 'has',
          after: 'its own bath.',
        },
        transformItems: [
          {
            id: '061-t1',
            before: 'Each of the bento boxes',
            cue: 'cost',
            accepted: ['costs'],
            displayAnswer: 'costs',
            after: '950 yen.',
          },
          {
            id: '061-t2',
            before: 'Each of the guides',
            cue: 'speak',
            accepted: ['speaks'],
            displayAnswer: 'speaks',
            after: 'English and Japanese.',
          },
          {
            id: '061-t3',
            before: 'Each of my roommates',
            cue: 'wash',
            accepted: ['washes'],
            displayAnswer: 'washes',
            after: 'their own dishes.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '061-own',
      cue: 'Write one sentence about your neighborhood or routine using every or each of the.',
      example: 'Every bakery near my station opens early, and each of them bakes fresh curry bread.',
      placeholder: 'Every shop near my home...',
      checkRule: {
        groups: [['\\b(each|every)\\b']],
        minWords: 5,
        hint: 'Use every or each + a singular thing (or each of the + plural).',
        success: 'Nicely done! Keeping the verb singular after each and every sounds crisp.',
      },
    },
  },

  /* ======================================================================
   * CHAPTER 062: Keeping conversation going
   * ====================================================================== */
  {
    id: '062',
    number: 62,
    sectionId: 4,
    stage: 2,
    title: 'Keeping conversation going',
    subtitle: "Echo be and action lines with Was it?, Did you?, and casual You didn't?",
    patternPreview: "Did you?, Was it?, You didn't?",
    coverLeft: 'assets/grammar/ch-062-a.jpg',
    coverRight: 'assets/grammar/ch-062-b.jpg',
    searchTerms:
      "062 62 keeping conversation going did you?, was it?, you didn't? 1. echo be lines with was it? / are you?. 2. echo action lines with do you? / did you?. 3. casual us speech also uses rising statement order (you didn't?).",
    colorKey: {
      aLabel: 'be echo (Was it? / Are you?)',
      bLabel: "action echo (Did you? / You didn't?)",
    },
    points: [
      {
        number: 1,
        title: 'Echo be lines with Was it? or Are you?',
        explain: 'Show warm interest by bouncing am, is, are, was, or were back as a tiny question.',
        heroes: [
          {
            parts: [
              { text: '"The race in Yokohama ' },
              { text: 'was', tone: 'a', arrow: 'be line', align: 'left' },
              { text: ' tough!"' },
            ],
          },
          {
            parts: [
              { text: '"' },
              { text: 'Was it?', tone: 'a', arrow: 'echoes be', align: 'right' },
              { text: ' How did your legs feel?"' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-062-a.jpg',
          alt: 'Runner smiling with a finisher medal along the Yokohama waterfront',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: '"I\'m moving to Osaka next month." "' },
              { text: 'Are you?', tone: 'a' },
              { text: ' That\'s huge news!"' },
            ],
          },
          {
            parts: [
              { text: '"The trains were super delayed." "' },
              { text: 'Were they?', tone: 'a' },
              { text: ' I\'m glad you made it."' },
            ],
          },
          {
            parts: [
              { text: '"That izakaya isn\'t expensive." "' },
              { text: "Isn't it?", tone: 'a' },
              { text: ' Let\'s go Friday!"' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I ' },
              { text: 'was', tone: 'a' },
              { text: ' stuck in Shibuya during the downpour last night.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Were you?', tone: 'a' },
              { text: ' Did you find a dry spot to wait?' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Echo action lines with Do you? or Did you?',
        explain: 'When someone uses an action verb, echo back with Do, Does, or Did to keep chatting.',
        heroes: [
          {
            parts: [
              { text: '"I ' },
              { text: 'ran', tone: 'b', arrow: 'past action', align: 'right' },
              { text: ' a half marathon in Yokohama yesterday."' },
            ],
          },
          {
            parts: [
              { text: '"' },
              { text: 'Did you?', tone: 'b', arrow: 'echoes action', align: 'right' },
              { text: ' That\'s awesome!"' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-062-b.jpg',
          alt: 'Two friends chatting enthusiastically over iced coffee at a bright cafe table',
          tone: 'b',
        },
        build: {
          caption: 'Match the verb family cleanly',
          headers: [
            { label: 'Your friend says...' },
            { label: 'Quick echo' },
            { label: 'Warm follow-up' },
          ],
          rows: [
            [{ text: 'It was amazing.' }, { text: 'Was it?', tone: 'a' }, { text: 'What was your favorite part?' }],
            [{ text: "I'm learning Korean." }, { text: 'Are you?', tone: 'a' }, { text: 'How do you like it?' }],
            [{ text: 'I ran a half marathon.' }, { text: 'Did you?', tone: 'b' }, { text: 'How long did it take?' }],
            [{ text: 'Sora bakes sourdough.' }, { text: 'Does she?', tone: 'b' }, { text: "I'd love to try a slice!" }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Go beyond repeating "Really?" every time. Match the verb family: past actions take "Did you?" ("I went to Okinawa." -> "Did you?", never "Were you?").',
        },
        moreExamples: [
          {
            parts: [
              { text: '"I love spicy tantanmen." "' },
              { text: 'Do you?', tone: 'b' },
              { text: ' I know the best spot in Ikebukuro."' },
            ],
          },
          {
            parts: [
              { text: '"Hana speaks French fluently." "' },
              { text: 'Does she?', tone: 'b' },
              { text: ' I had no idea!"' },
            ],
          },
          {
            parts: [
              { text: '"We saw Mount Fuji from Enoshima." "' },
              { text: 'Did you?', tone: 'b' },
              { text: ' You got so lucky with the sky!"' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I ' },
              { text: 'made', tone: 'b' },
              { text: ' homemade gyoza from scratch last night.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Did you?', tone: 'b' },
              { text: ' How many did you fold?' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Try casual rising replies like \"You didn't?\"",
        explain: 'In casual American talk, you can keep normal order and lift your voice to show friendly surprise.',
        heroes: [
          {
            parts: [
              { text: '"I didn\'t sleep a wink on the night bus."' },
            ],
          },
          {
            parts: [
              { text: '"' },
              { text: "You didn't?", tone: 'b', arrow: 'voice goes up', align: 'right' },
              { text: ' Let\'s grab strong coffee right now!"' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Voice tone is everything here: lift your voice gently at the end to sound warm and interested. A flat, falling voice on "Did you?" or "You didn\'t?" can sound bored or doubtful.',
        },
        moreExamples: [
          {
            parts: [
              { text: '"I met my favorite author in Kyoto." "' },
              { text: 'You did?', tone: 'b' },
              { text: ' No way!"' },
            ],
          },
          {
            parts: [
              { text: '"The ramen shop wasn\'t busy at all." "' },
              { text: "It wasn't?", tone: 'a' },
              { text: ' Usually the line wraps around the corner!"' },
            ],
          },
          {
            parts: [
              { text: '"Taro moved to Fukuoka." "' },
              { text: 'He did?', tone: 'b' },
              { text: ' When did he leave?"' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I ' },
              { text: "didn't see", tone: 'b' },
              { text: ' the fireworks because I fell asleep at eight.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "You didn't?", tone: 'b' },
              { text: ' You must have been exhausted!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Echo am, is, are, was, or were back as a tiny question (Was it? Are you?).',
      'Echo action lines with Do, Does, or Did to show warm interest (Did you?).',
      "In casual talk, keep normal order and lift your voice for friendly surprise (You didn't?).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Echo be lines warmly',
        instruction: 'Tap the quick be echo that matches your friend\'s line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'The half marathon was really tough.',
          before: '',
          options: ['Was it?', 'Did it?'],
          circled: 'Was it?',
          after: 'You still finished strong!',
        },
        slashItems: [
          {
            id: '062-s1',
            speakerA: "I'm thinking about adopting a cat.",
            before: '',
            options: ['Do you?', 'Are you?'],
            correct: 'Are you?',
            after: 'That would be so cute!',
          },
          {
            id: '062-s2',
            speakerA: 'The Kyoto temples were super quiet at 7 a.m.',
            before: '',
            options: ['Were they?', 'Did they?'],
            correct: 'Were they?',
            after: 'Smart idea going early.',
          },
          {
            id: '062-s3',
            speakerA: "Ken isn't coming to karaoke tonight.",
            before: '',
            options: ["Doesn't he?", "Isn't he?"],
            correct: "Isn't he?",
            after: 'He must be swamped at work.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Echo action lines cleanly',
        instruction: 'Tap the right do, does, or did echo.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'I ran a half marathon yesterday!',
          before: '',
          options: ['Did you?', 'Were you?'],
          circled: 'Did you?',
          after: 'Congrats!',
        },
        slashItems: [
          {
            id: '062-s4',
            speakerA: 'Maya went to Naoshima Island last weekend.',
            before: '',
            options: ['Was she?', 'Did she?'],
            correct: 'Did she?',
            after: 'I want to see the pumpkin sculpture too!',
          },
          {
            id: '062-s5',
            speakerA: 'My dad roasts his own coffee beans.',
            before: '',
            options: ['Is he?', 'Does he?'],
            correct: 'Does he?',
            after: 'Your house must smell amazing.',
          },
          {
            id: '062-s6',
            speakerA: 'I take the ferry to work every morning.',
            before: '',
            options: ['Do you?', 'Are you?'],
            correct: 'Do you?',
            after: 'What a relaxing commute!',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Write a quick conversation echo',
        instruction: 'Reply to each friend line with a two-word echo question.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Friend:',
          cue: 'I ran ten kilometers!',
          answer: 'Did you?',
          after: 'Awesome job!',
        },
        transformItems: [
          {
            id: '062-t1',
            before: 'Friend:',
            cue: 'I finished that whole novel in one day.',
            accepted: ['Did you?', 'Did you', 'You did?', 'You did'],
            displayAnswer: 'Did you?',
            after: 'Was it that good?',
          },
          {
            id: '062-t2',
            before: 'Friend:',
            cue: 'The miso ramen in Sapporo was incredible.',
            accepted: ['Was it?', 'Was it', 'It was?', 'It was'],
            displayAnswer: 'Was it?',
            after: 'Tell me the shop name!',
          },
          {
            id: '062-t3',
            before: 'Friend:',
            cue: "I didn't bring my jacket today.",
            accepted: ["You didn't?", "You didn't", "Didn't you?", "Didn't you"],
            displayAnswer: "You didn't?",
            after: 'Take my extra sweater!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '062-own',
      cue: 'Write a warm reply to "I climbed Mount Takao yesterday!" using a quick echo plus a short follow-up.',
      example: 'Did you? Was it crowded at the top?',
      placeholder: 'Did you? ...',
      checkRule: {
        groups: [["\\b(did you|was it|were you|you did|didn't you|do you|are you)\\b"]],
        minWords: 4,
        hint: 'Start with a quick echo like Did you?, Was it?, or You did?, then add a follow-up.',
        success: 'Warm and natural! That echo keeps the conversation flowing effortlessly.',
      },
    },
  },
]
