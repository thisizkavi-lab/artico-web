import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 105. Things that are always true
   * ===================================================================== */
  {
    id: '105',
    number: 105,
    sectionId: 8,
    stage: 3,
    title: 'Things that are always true',
    subtitle: 'Pair if / when + present with a present result for always-true habits and rules.',
    patternPreview: 'If / When + present, present',
    coverLeft: 'assets/grammar/ch-105-a.jpg',
    coverRight: 'assets/grammar/ch-105-b.jpg',
    searchTerms:
      '105 things that are always true if / when + present, present 1. pair if / when + present with a present result for universal rules and habits (when you tap your suica, the gate opens). 2. comma after an opening if / when half; no comma if reversed.',
    colorKey: {
      aLabel: 'Trigger (If / When + present)',
      bLabel: 'Always-true result (present)',
    },
    points: [
      {
        number: 1,
        title: 'If / When + present, present',
        explain:
          'Use plain present on both sides for rules, facts, and habits that happen every single time.',
        image: {
          src: 'assets/grammar/ch-105-a.jpg',
          alt: 'Rain falling on a busy Chuo Line train platform during rush hour in Tokyo',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'When', tone: 'a', arrow: 'every time', align: 'right' },
              { text: ' it ' },
              { text: 'rains', tone: 'a' },
              { text: ' heavily during rush hour, the Chuo Line ' },
              { text: 'slows down', tone: 'b', arrow: 'present result', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'If you ' },
              { text: 'tap', tone: 'a', arrow: 'plain present', align: 'right' },
              { text: ' your Suica card, the ticket gate ' },
              { text: 'opens', tone: 'b', arrow: 'always happens', align: 'right' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Both halves stay in the plain present',
          headers: [
            { label: 'If / When half', tone: 'a' },
            { label: 'Result half', tone: 'b' },
            { label: 'Why present?' },
          ],
          rows: [
            [
              { text: 'When you tap your Suica,', tone: 'a' },
              { text: 'the gate beeps.', tone: 'b' },
              { text: 'machine rule' },
            ],
            [
              { text: 'If I drink coffee late,', tone: 'a' },
              { text: "I can't sleep.", tone: 'b' },
              { text: 'personal habit' },
            ],
            [
              { text: 'When spring arrives,', tone: 'a' },
              { text: 'Ueno Park fills up.', tone: 'b' },
              { text: 'happens every year' },
            ],
            [
              { text: 'If you press this button,', tone: 'a' },
              { text: 'the ramen ticket prints.', tone: 'b' },
              { text: 'always true' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Keep both sides in the plain present when something happens every time. You do not need "will" here ("When you heat water, it boils," not "will boil").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'When', tone: 'a' },
              { text: ' Ken ' },
              { text: 'misses', tone: 'a' },
              { text: ' the 7:40 express, he ' },
              { text: 'takes', tone: 'b' },
              { text: ' the local train.' },
            ],
          },
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' you ' },
              { text: 'leave', tone: 'a' },
              { text: ' ice cream out in August, it ' },
              { text: 'melts', tone: 'b' },
              { text: ' in minutes.' },
            ],
          },
          {
            parts: [
              { text: 'When', tone: 'a' },
              { text: ' a typhoon ' },
              { text: 'gets', tone: 'a' },
              { text: ' close, convenience stores ' },
              { text: 'sell out', tone: 'b' },
              { text: ' of bread fast.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How do I pay at this ramen machine?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' you ' },
              { text: 'insert', tone: 'a' },
              { text: ' cash first, the menu buttons ' },
              { text: 'light up', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Flip the halves and watch the comma',
        explain:
          'Put a comma after an opening if or when half. Drop the comma when the result comes first.',
        image: {
          src: 'assets/grammar/ch-105-b.jpg',
          alt: 'A commuter tapping a Suica card at a glowing station ticket gate',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'When the wind blows hard', tone: 'a' },
              { text: ',', tone: 'a', arrow: 'comma after start', align: 'center', pos: 'top' },
              { text: ' the bay ferry ' },
              { text: 'stops running', tone: 'b', arrow: 'result second', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The ticket gate ' },
              { text: 'opens', tone: 'b', arrow: 'result first', align: 'right' },
              { text: ' right away ' },
              { text: 'when you tap', tone: 'a', arrow: 'no comma', align: 'left' },
              { text: ' your card.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'gets', tone: 'b' },
              { text: ' sleepy ' },
              { text: 'if she eats', tone: 'a' },
              { text: ' a huge curry lunch.' },
            ],
          },
          {
            parts: [
              { text: 'The cafe ' },
              { text: 'closes', tone: 'b' },
              { text: ' early ' },
              { text: 'when the beans run out', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'If you forget your umbrella', tone: 'a' },
              { text: ', it always ' },
              { text: 'pours', tone: 'b' },
              { text: ' on the walk home.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Does Yuki always walk to the office?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She ' },
              { text: 'walks', tone: 'b' },
              { text: ' ' },
              { text: 'when it is sunny', tone: 'a' },
              { text: ', and she ' },
              { text: 'takes', tone: 'b' },
              { text: ' the subway ' },
              { text: 'if it rains', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use plain present on both sides for always-true habits and rules (When you tap, the gate opens).',
      'Put a comma after an opening If or When half, and drop it when the result comes first.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Always-true habits and rules',
        instruction: 'Tap the plain present form that fits an always-true rule.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are the sidewalks so wet?',
          before: 'When it rains in June, the air',
          options: ['feels', 'will felt'],
          circled: 'feels',
          after: 'really humid.',
        },
        slashItems: [
          {
            id: '105-s1',
            speakerA: 'How does the station locker work?',
            before: 'When you tap your IC card, the green light',
            options: ['turns on', 'turned on', 'turning on'],
            correct: 'turns on',
            after: '.',
          },
          {
            id: '105-s2',
            speakerA: 'Do you drink espresso after dinner?',
            before: 'No! If I',
            options: ['drink', 'drank', 'will drink'],
            correct: 'drink',
            after: 'coffee at night, I stay awake until two.',
          },
          {
            id: '105-s3',
            speakerA: 'Why does Haruka leave early on Mondays?',
            before: 'When the Chuo Line is crowded, the commute',
            options: ['takes', 'took', 'taking'],
            correct: 'takes',
            after: 'ten extra minutes.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Flip the halves cleanly',
        instruction: 'Rewrite each line with the result first and no comma.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'When you press red, the machine stops.',
          answer: 'The machine stops when you press red.',
        },
        transformItems: [
          {
            id: '105-t1',
            cue: 'When it rains, Ren takes the bus.',
            accepted: ['Ren takes the bus when it rains', 'Ren takes the bus when it rains.'],
            displayAnswer: 'Ren takes the bus when it rains.',
          },
          {
            id: '105-t2',
            cue: 'If you heat water, it boils.',
            accepted: ['Water boils if you heat it', 'It boils if you heat water'],
            displayAnswer: 'It boils if you heat water.',
          },
          {
            id: '105-t3',
            cue: 'When the bakery opens, a line forms.',
            accepted: ['A line forms when the bakery opens', 'A line forms when the bakery opens.'],
            displayAnswer: 'A line forms when the bakery opens.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '105-own',
      cue: 'Write one personal habit that happens every time using If or When + plain present.',
      example: 'When I finish work early, I grab a matcha latte by the station.',
      placeholder: 'When I..., I...',
      checkRule: {
        groups: [['\\b(if|when)\\b'], ['\\b(i|you|we|they|he|she|it|my|the)\\b']],
        minWords: 6,
        hint: 'Start with If or When and keep both halves in the plain present.',
        success: 'Clean and natural! Both halves stay in the plain present for habits.',
      },
    },
  },

  /* =====================================================================
   * 106. Focusing on the process, not who does it
   * ===================================================================== */
  {
    id: '106',
    number: 106,
    sectionId: 8,
    stage: 3,
    title: 'Focusing on the process, not who does it',
    subtitle: 'Use is / are + third form when the process matters more than the doer (is whisked).',
    patternPreview: 'is / are + third form',
    coverLeft: 'assets/grammar/ch-106-a.jpg',
    coverRight: 'assets/grammar/ch-106-b.jpg',
    searchTerms:
      '106 focusing on the process, not who does it is / are + third form 1. use is / are + third form when the process matters more than the doer (is whisked). 2. match is (singular/uncounted) vs. are (plural). 3. negatives: is not / aren\'t + third form.',
    colorKey: {
      aLabel: 'Helper (is / are)',
      bLabel: 'Third form',
    },
    points: [
      {
        number: 1,
        title: 'Spotlight the process with is / are + third form',
        explain:
          'Put the thing first and add is or are + the third form when the process matters most.',
        image: {
          src: 'assets/grammar/ch-106-a.jpg',
          alt: 'A tea master whisking bright green matcha in a ceramic bowl in Kyoto',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'At this Kyoto shop, fresh matcha ' },
              { text: 'is', tone: 'a', arrow: 'helper be', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'whisked', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' by hand and ' },
              { text: 'served', tone: 'b' },
              { text: ' in warm bowls.' },
            ],
          },
          {
            parts: [
              { text: 'The noodles ' },
              { text: 'are', tone: 'a', arrow: 'helper for 2+', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'made', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' in the back kitchen every morning.' },
            ],
          },
        ],
        build: {
          caption: 'Thing first + is / are + third form',
          headers: [
            { label: 'Thing (focus)' },
            { label: 'is / are', tone: 'a' },
            { label: 'Third form', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Fresh matcha' },
              { text: 'is', tone: 'a' },
              { text: 'whisked by hand.', tone: 'b' },
            ],
            [
              { text: 'The broth' },
              { text: 'is', tone: 'a' },
              { text: 'simmered for ten hours.', tone: 'b' },
            ],
            [
              { text: 'Shinkansen seats' },
              { text: 'are', tone: 'a' },
              { text: 'cleaned in seven minutes.', tone: 'b' },
            ],
            [
              { text: 'Recycled bottles' },
              { text: 'are', tone: 'a' },
              { text: 'collected on Tuesdays.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Putting the thing first moves the spotlight onto the process when who does it is obvious or unimportant. That is why menus, signs, and recipes love this shape.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'This green tea ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'grown', tone: 'b' },
              { text: ' in Uji, just south of Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Tickets ' },
              { text: 'are', tone: 'a' },
              { text: ' ' },
              { text: 'checked', tone: 'b' },
              { text: ' automatically at the main gate.' },
            ],
          },
          {
            parts: [
              { text: 'Warm towels ' },
              { text: 'are', tone: 'a' },
              { text: ' ' },
              { text: 'brought', tone: 'b' },
              { text: ' to your table right away.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'This curry bread tastes amazing! Where does it come from?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'baked', tone: 'b' },
              { text: ' right here in the back every hour.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Match is (one) vs. are (more than one)',
        explain:
          'Use is for one thing or an uncounted substance. Use are for two or more things.',
        image: {
          src: 'assets/grammar/ch-106-b.jpg',
          alt: 'Rows of colorful Japanese bento boxes neatly arranged in a shop display',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The rice ' },
              { text: 'is', tone: 'a', arrow: 'uncounted = is', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'steamed', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' fresh before lunch.' },
            ],
          },
          {
            parts: [
              { text: 'These bento boxes ' },
              { text: 'are', tone: 'a', arrow: '2+ things = are', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'packed', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' at six every morning.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Soy sauce ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'brewed', tone: 'b' },
              { text: ' slowly in big wooden barrels.' },
            ],
          },
          {
            parts: [
              { text: 'All station signs ' },
              { text: 'are', tone: 'a' },
              { text: ' ' },
              { text: 'written', tone: 'b' },
              { text: ' in Japanese and English.' },
            ],
          },
          {
            parts: [
              { text: 'The express train ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'washed', tone: 'b' },
              { text: ' every night at the depot.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How often ' },
              { text: 'are', tone: 'a' },
              { text: ' the vending machines ' },
              { text: 'refilled', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Each machine ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'checked', tone: 'b' },
              { text: ' twice a week.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Negatives: isn't / aren't + third form",
        explain:
          "Add not right after is or are to say something is not done. Keep the third form.",
        heroes: [
          {
            parts: [
              { text: 'Cash ' },
              { text: "isn't", tone: 'a', arrow: 'is + not', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'accepted', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' at this coffee stand.' },
            ],
          },
          {
            parts: [
              { text: 'Phone calls ' },
              { text: "aren't", tone: 'a', arrow: 'are + not', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'allowed', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' on the train.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never drop is or are! Always say "Cash isn\'t accepted" or "Tickets aren\'t sold here," never "Cash not accept."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tips ' },
              { text: "aren't", tone: 'a' },
              { text: ' ' },
              { text: 'expected', tone: 'b' },
              { text: ' at restaurants in Japan.' },
            ],
          },
          {
            parts: [
              { text: 'Breakfast ' },
              { text: 'is not', tone: 'a' },
              { text: ' ' },
              { text: 'included', tone: 'b' },
              { text: ' in the basic hotel rate.' },
            ],
          },
          {
            parts: [
              { text: 'Large suitcases ' },
              { text: "aren't", tone: 'a' },
              { text: ' ' },
              { text: 'stored', tone: 'b' },
              { text: ' at the front desk after nine.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can I pay for this matcha latte in cash?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sorry, cash ' },
              { text: "isn't", tone: 'a' },
              { text: ' ' },
              { text: 'taken', tone: 'b' },
              { text: ' here, only cards and Suica.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put the thing first with is or are + third form to spotlight a process (Matcha is whisked).',
      'Use is for one or uncounted things (rice is steamed) and are for two or more (boxes are packed).',
      'Add not after is or are for rules against something (Cash isn\'t accepted; Calls aren\'t allowed).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Spotlight the process',
        instruction: 'Change the doing word into is / are + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'This ramen broth',
          cue: 'simmer (one)',
          answer: 'is simmered',
          after: 'for eight hours.',
        },
        transformItems: [
          {
            id: '106-t1',
            before: 'Fresh matcha',
            cue: 'whisk (uncounted)',
            accepted: ['is whisked'],
            displayAnswer: 'is whisked',
            after: 'with a bamboo brush.',
          },
          {
            id: '106-t2',
            before: 'These rice balls',
            cue: 'wrap (2+)',
            accepted: ['are wrapped'],
            displayAnswer: 'are wrapped',
            after: 'in crisp seaweed.',
          },
          {
            id: '106-t3',
            before: 'The cafe',
            cue: 'clean (one)',
            accepted: ['is cleaned'],
            displayAnswer: 'is cleaned',
            after: 'every evening at eight.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Match is vs. are',
        instruction: 'Tap is or are to match the thing at the start.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Hokkaido milk',
          options: ['is', 'are'],
          circled: 'is',
          after: 'used in this soft-serve ice cream.',
        },
        slashItems: [
          {
            id: '106-s1',
            before: 'All Shinkansen tickets',
            options: ['is', 'are'],
            correct: 'are',
            after: 'printed at the green machines.',
          },
          {
            id: '106-s2',
            before: 'Warm barley tea',
            options: ['is', 'are'],
            correct: 'is',
            after: 'served for free at this shop.',
          },
          {
            id: '106-s3',
            before: 'Plastic bottles',
            options: ['is', 'are'],
            correct: 'are',
            after: 'sorted into a separate bin.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Say what isn't done",
        instruction: "Complete each rule with isn't or aren't + third form.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Cash',
          cue: 'not / accept',
          answer: "isn't accepted",
          after: 'at this kiosk.',
        },
        transformItems: [
          {
            id: '106-t4',
            before: 'Flash photos',
            cue: 'not / allow',
            accepted: ["aren't allowed", 'are not allowed'],
            displayAnswer: "aren't allowed",
            after: 'inside the temple hall.',
          },
          {
            id: '106-t5',
            before: 'Breakfast',
            cue: 'not / include',
            accepted: ["isn't included", 'is not included'],
            displayAnswer: "isn't included",
            after: 'in this room plan.',
          },
          {
            id: '106-t6',
            before: 'Train passes',
            cue: 'not / sell',
            accepted: ["aren't sold", 'are not sold'],
            displayAnswer: "aren't sold",
            after: 'at the convenience store.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '106-own',
      cue: 'Describe one local food, drink, or shop rule using is / are + third form.',
      example: 'My favorite curry bread is baked fresh every morning at seven.',
      placeholder: 'At my favorite shop, ... is / are ...',
      checkRule: {
        groups: [['\\b(is|are|isn\'t|aren\'t)\\b'], ['\\b[a-z]+(ed|en|wn|ht|de|ld|pt|nt|lt|ft)\\b']],
        minWords: 5,
        hint: 'Use is or are (or isn\'t / aren\'t) plus a third form like baked, made, served, or sold.',
        success: 'Spot on! Putting the thing first keeps the focus right on the process.',
      },
    },
  },

  /* =====================================================================
   * 107. Real future results, unless, and quick fixes
   * ===================================================================== */
  {
    id: '107',
    number: 107,
    sectionId: 8,
    stage: 3,
    title: 'Real future results, unless, and quick fixes',
    subtitle: "Real future: If + present, will / won't (If the train is late, I'll text you).",
    patternPreview: 'If / Unless + present, will / command',
    coverLeft: 'assets/grammar/ch-107-a.jpg',
    coverRight: 'assets/grammar/ch-107-b.jpg',
    searchTerms:
      '107 real future results, unless, and quick fixes if / unless + present, will / command 1. real future: if + present, will / won\'t (if the train is late, i\'ll text you). 2. unless = if ... not (unless we leave now, we\'ll miss it). 3. problem fix: if + present, command (ask the gate staff).',
    colorKey: {
      aLabel: 'Condition (present)',
      bLabel: 'Future result / fix',
    },
    points: [
      {
        number: 1,
        title: "Real future: If + present, will / won't",
        explain:
          "Use If + plain present for a real future chance, and will or won't for the result.",
        image: {
          src: 'assets/grammar/ch-107-a.jpg',
          alt: 'Friends hurrying toward the last Yamanote Line train late at night in Tokyo',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'If the express train ' },
              { text: 'is', tone: 'a', arrow: 'stay present', align: 'right' },
              { text: ' delayed, ' },
              { text: "I'll text", tone: 'b', arrow: 'future result', align: 'left' },
              { text: ' you from the platform.' },
            ],
          },
          {
            parts: [
              { text: 'If it ' },
              { text: 'rains', tone: 'a', arrow: 'no will here', align: 'right' },
              { text: ' tonight, we ' },
              { text: "won't eat", tone: 'b', arrow: 'future negative', align: 'left' },
              { text: ' by the river.' },
            ],
          },
        ],
        build: {
          caption: 'Present inside If, will in the result',
          headers: [
            { label: 'If / Unless half (present)', tone: 'a' },
            { label: 'Result half', tone: 'b' },
            { label: 'Meaning' },
          ],
          rows: [
            [
              { text: 'If the train is late,', tone: 'a' },
              { text: "I'll text you.", tone: 'b' },
              { text: 'real future plan' },
            ],
            [
              { text: "If we don't hurry,", tone: 'a' },
              { text: "we'll miss the bus.", tone: 'b' },
              { text: 'warning' },
            ],
            [
              { text: 'Unless we leave now,', tone: 'a' },
              { text: "we'll miss the last train.", tone: 'b' },
              { text: 'unless = if not' },
            ],
            [
              { text: 'If the gate beeps red,', tone: 'a' },
              { text: 'ask the gate staff.', tone: 'b' },
              { text: 'quick fix' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Even when talking about tomorrow, "if" already points forward, so English keeps its verb plain present ("If it rains, I\'ll stay," never "If it will rain").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' the line ' },
              { text: 'is', tone: 'a' },
              { text: ' too long, we ' },
              { text: "'ll grab", tone: 'b' },
              { text: ' udon next door instead.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'will pick up', tone: 'b' },
              { text: ' dessert ' },
              { text: 'if he finishes', tone: 'a' },
              { text: ' before seven.' },
            ],
          },
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' you ' },
              { text: 'book', tone: 'a' },
              { text: ' the hotel tonight, you ' },
              { text: "'ll save", tone: 'b' },
              { text: ' twenty percent.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What if the typhoon hits Osaka on Friday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' the trains ' },
              { text: 'stop', tone: 'a' },
              { text: ', we ' },
              { text: "'ll move", tone: 'b' },
              { text: ' the meeting online.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Unless means "if ... not"',
        explain:
          'Swap if ... not for unless + a positive verb to keep warnings crisp.',
        image: {
          src: 'assets/grammar/ch-107-b.jpg',
          alt: 'Station attendant helping a commuter with a Suica card at a ticket gate',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Unless', tone: 'a', arrow: 'means if not', align: 'right' },
              { text: ' we catch the 11:30 Yamanote train, ' },
              { text: "we'll have to", tone: 'b', arrow: 'future result', align: 'left' },
              { text: ' take a taxi home.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: "won't get", tone: 'b', arrow: 'result first', align: 'right' },
              { text: ' a window seat ' },
              { text: 'unless you book', tone: 'a', arrow: 'positive verb', align: 'left' },
              { text: ' early.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Because "unless" already has "not" built inside, always follow it with a positive verb ("Unless we leave now," never "Unless we don\'t leave").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Unless', tone: 'a' },
              { text: ' you ' },
              { text: 'charge', tone: 'a' },
              { text: ' your Suica, you ' },
              { text: "won't get", tone: 'b' },
              { text: ' through the gate.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "'ll hike", tone: 'b' },
              { text: ' Mount Takao on Sunday ' },
              { text: 'unless it pours', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Unless', tone: 'a' },
              { text: ' Sora ' },
              { text: 'leaves', tone: 'a' },
              { text: ' in five minutes, she ' },
              { text: "'ll miss", tone: 'b' },
              { text: ' the airport bus.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should we order the last plate of gyoza now?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'Unless we order', tone: 'a' },
              { text: ' soon, the kitchen ' },
              { text: 'will close', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Quick fixes: If + present, direct action',
        explain:
          'Give clear advice or a quick fix by pairing If + present with a plain command.',
        heroes: [
          {
            parts: [
              { text: 'If your Suica ' },
              { text: 'beeps', tone: 'a', arrow: 'possible problem', align: 'right' },
              { text: ' red at the gate, ' },
              { text: 'ask', tone: 'b', arrow: 'direct fix', align: 'left' },
              { text: ' the gate staff.' },
            ],
          },
          {
            parts: [
              { text: 'If you ' },
              { text: 'get lost', tone: 'a', arrow: 'present check', align: 'right' },
              { text: ' inside Shinjuku Station, ' },
              { text: 'call', tone: 'b', arrow: 'plain command', align: 'left' },
              { text: ' me right away.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' the locker ' },
              { text: 'is', tone: 'a' },
              { text: ' full, ' },
              { text: 'try', tone: 'b' },
              { text: ' the ones by the west exit.' },
            ],
          },
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' you ' },
              { text: 'feel', tone: 'a' },
              { text: ' dizzy in the heat, ' },
              { text: 'drink', tone: 'b' },
              { text: ' cold water and ' },
              { text: 'rest', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Take', tone: 'b' },
              { text: ' a spare umbrella ' },
              { text: 'if you see', tone: 'a' },
              { text: ' dark clouds.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What should I do if the ticket machine eats my bill?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If that ' },
              { text: 'happens', tone: 'a' },
              { text: ', just ' },
              { text: 'press', tone: 'b' },
              { text: ' the silver call button.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Pair If + plain present with will or won\'t for real future results (If it rains, we\'ll stay in).',
      'Use unless + a positive verb to mean "if not" (Unless we leave now, we\'ll miss it).',
      'Pair If + present with a plain command for quick fixes (If the card beeps red, ask staff).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Real future results',
        instruction: 'Tap the right verb form for each real future line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Are we walking to Ueno Park?',
          before: 'If it',
          options: ['rains', 'will rain'],
          circled: 'rains',
          after: ", we'll take the subway.",
        },
        slashItems: [
          {
            id: '107-s1',
            speakerA: 'When are you leaving the office?',
            before: 'If I',
            options: ['finish', 'will finish', 'finished'],
            correct: 'finish',
            after: "by six, I'll meet you in Shibuya.",
          },
          {
            id: '107-s2',
            speakerA: 'Should we try that ramen spot?',
            before: 'If we arrive after noon, we',
            options: ['will wait', 'waited', 'wait for'],
            correct: 'will wait',
            after: 'half an hour.',
          },
          {
            id: '107-s3',
            speakerA: 'Will Maya join our Kyoto trip?',
            before: "She'll come if she",
            options: ['gets', 'will get', 'got'],
            correct: 'gets',
            after: 'Friday off.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Switch if ... not to unless',
        instruction: 'Rewrite the opening part with Unless + a positive verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: "If we don't leave now,",
          answer: 'Unless we leave now,',
          after: "we'll miss the bus.",
        },
        transformItems: [
          {
            id: '107-t1',
            cue: "If you don't hurry,",
            accepted: ['Unless you hurry', 'Unless you hurry,'],
            displayAnswer: 'Unless you hurry,',
            after: "we'll miss the 8:10 Shinkansen.",
          },
          {
            id: '107-t2',
            cue: "If it doesn't rain,",
            accepted: ['Unless it rains', 'Unless it rains,'],
            displayAnswer: 'Unless it rains,',
            after: "we'll have a picnic by the river.",
          },
          {
            id: '107-t3',
            cue: "If Ken doesn't reserve soon,",
            accepted: ['Unless Ken reserves soon', 'Unless Ken reserves soon,'],
            displayAnswer: 'Unless Ken reserves soon,',
            after: 'the hotel will sell out.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Quick fixes for everyday problems',
        instruction: 'Tap the clean command to finish each quick fix.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'If your phone battery drops to 10%,',
          options: ['plug', 'will plug'],
          circled: 'plug',
          after: 'it into the cafe outlet.',
        },
        slashItems: [
          {
            id: '107-s4',
            before: 'If the ticket gate stays closed,',
            options: ['show', 'showing', 'will show'],
            correct: 'show',
            after: 'your pass to the staff.',
          },
          {
            id: '107-s5',
            before: 'If the soup is too salty,',
            options: ['add', 'adds', 'will add'],
            correct: 'add',
            after: 'a splash of hot water.',
          },
          {
            id: '107-s6',
            before: "If you can't find the south exit,",
            options: ['follow', 'following', 'followed'],
            correct: 'follow',
            after: 'the yellow signs.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '107-own',
      cue: "Write a real weekend plan with If or Unless + present, plus will or won't.",
      example: "If the weather is nice on Sunday, I'll bike along the river.",
      placeholder: "If / Unless ..., I'll ...",
      checkRule: {
        groups: [['\\b(if|unless)\\b'], ["\\b(will|won't|'ll)\\b"]],
        minWords: 6,
        hint: "Use If or Unless with a present verb, then will, 'll, or won't in the result.",
        success: "Great! Present inside the condition, and will in the future result.",
      },
    },
  },

  /* =====================================================================
   * 108. What happens next
   * ===================================================================== */
  {
    id: '108',
    number: 108,
    sectionId: 8,
    stage: 3,
    title: 'What happens next',
    subtitle: 'Use when or as soon as + present for the first future event, paired with will for the next.',
    patternPreview: 'when and as soon as + present',
    coverLeft: 'assets/grammar/ch-108-a.jpg',
    coverRight: 'assets/grammar/ch-108-b.jpg',
    searchTerms:
      '108 what happens next when and as soon as + present 1. use when or as soon as (the very second) + present tense for the first future event, paired with will for the next. 2. add a comma only when when / as soon as starts the sentence.',
    colorKey: {
      aLabel: 'First event (present)',
      bLabel: 'Next event (will)',
    },
    points: [
      {
        number: 1,
        title: 'when and as soon as + present, then will',
        explain:
          'Even for the future, keep the verb plain present after when or as soon as. Put will in the next step.',
        image: {
          src: 'assets/grammar/ch-108-a.jpg',
          alt: 'A sleek Shinkansen bullet train pulling into Kyoto Station platform',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'As soon as', tone: 'a', arrow: 'the very second', align: 'right' },
              { text: ' the Shinkansen ' },
              { text: 'pulls', tone: 'a', arrow: 'present verb', align: 'center', pos: 'top' },
              { text: ' into Kyoto, ' },
              { text: "I'll grab", tone: 'b', arrow: 'next step', align: 'left' },
              { text: ' us two iced coffees.' },
            ],
          },
          {
            parts: [
              { text: 'When', tone: 'a', arrow: 'first event', align: 'right' },
              { text: ' Yuki ' },
              { text: 'gets', tone: 'a', arrow: 'no will here', align: 'center', pos: 'top' },
              { text: ' to Shinjuku, she ' },
              { text: 'will call', tone: 'b', arrow: 'after that', align: 'left' },
              { text: ' her sister.' },
            ],
          },
        ],
        build: {
          caption: 'First event stays present, second event uses will',
          headers: [
            { label: 'Time starter', tone: 'a' },
            { label: 'First event (present)', tone: 'a' },
            { label: 'Next event (will)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'When', tone: 'a' },
              { text: 'I get home,', tone: 'a' },
              { text: "I'll take a hot bath.", tone: 'b' },
            ],
            [
              { text: 'As soon as', tone: 'a' },
              { text: 'the meeting ends,', tone: 'a' },
              { text: "we'll go for ramen.", tone: 'b' },
            ],
            [
              { text: 'When', tone: 'a' },
              { text: 'the rain stops,', tone: 'a' },
              { text: "I'll walk the dog.", tone: 'b' },
            ],
            [
              { text: 'As soon as', tone: 'a' },
              { text: 'our seats open,', tone: 'a' },
              { text: 'the host will wave.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never put "will" after "when" or "as soon as" ("When I get home, I\'ll text you," never "When I will get home"). "As soon as" means immediately, the very second it happens.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'As soon as', tone: 'a' },
              { text: ' the bakery ' },
              { text: 'opens', tone: 'a' },
              { text: ' at seven, Ken ' },
              { text: 'will buy', tone: 'b' },
              { text: ' warm melon bread.' },
            ],
          },
          {
            parts: [
              { text: 'When', tone: 'a' },
              { text: ' Sam ' },
              { text: 'arrives', tone: 'a' },
              { text: ' at Haneda, he ' },
              { text: "'ll pick up", tone: 'b' },
              { text: ' a pocket Wi-Fi.' },
            ],
          },
          {
            parts: [
              { text: 'As soon as', tone: 'a' },
              { text: ' the typhoon warning ' },
              { text: 'clears', tone: 'a' },
              { text: ', the ferry ' },
              { text: 'will run', tone: 'b' },
              { text: ' again.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Let me know when you reach Osaka!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sure! ' },
              { text: 'As soon as I step', tone: 'a' },
              { text: ' off the train, ' },
              { text: "I'll send", tone: 'b' },
              { text: ' you a message.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Comma only when the time part comes first',
        explain:
          'Put a comma after an opening when or as soon as part. Skip the comma if will comes first.',
        image: {
          src: 'assets/grammar/ch-108-b.jpg',
          alt: 'A traveler texting on a smartphone right after walking out of an airport gate',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'When the meeting ends', tone: 'a' },
              { text: ',', tone: 'a', arrow: 'comma needed', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: "we'll order", tone: 'b', arrow: 'second half', align: 'left' },
              { text: ' sushi for the team.' },
            ],
          },
          {
            parts: [
              { text: "I'll text", tone: 'b', arrow: 'will first', align: 'right' },
              { text: ' you the gate number ' },
              { text: 'as soon as I land', tone: 'a', arrow: 'no comma', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "We'll head", tone: 'b' },
              { text: ' to the rooftop ' },
              { text: 'as soon as the rain stops', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'will pay', tone: 'b' },
              { text: ' you back ' },
              { text: 'when she gets', tone: 'a' },
              { text: ' to the ATM.' },
            ],
          },
          {
            parts: [
              { text: 'As soon as the kettle boils', tone: 'a' },
              { text: ', ' },
              { text: "I'll pour", tone: 'b' },
              { text: ' the roasted green tea.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are you going to unpack right away?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'll take", tone: 'b' },
              { text: ' a shower ' },
              { text: 'as soon as we check in', tone: 'a' },
              { text: ', then unpack.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Keep the verb plain present after when or as soon as, then put will in the next step.',
      'Use a comma when the time part starts the line, and drop it when will comes first.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'No will after when or as soon as',
        instruction: 'Tap the right present verb after when or as soon as.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'When will you send the slides?',
          before: 'As soon as I',
          options: ['finish', 'will finish'],
          circled: 'finish',
          after: "the last chart, I'll email them.",
        },
        slashItems: [
          {
            id: '108-s1',
            speakerA: 'Are we leaving for Hakone soon?',
            before: 'When Ren',
            options: ['gets', 'will get', 'got'],
            correct: 'gets',
            after: "here with the car, we'll head out.",
          },
          {
            id: '108-s2',
            speakerA: 'Do you know which gate to meet at?',
            before: 'As soon as the Shinkansen',
            options: ['stops', 'will stop', 'stopped'],
            correct: 'stops',
            after: ", I'll call you.",
          },
          {
            id: '108-s3',
            speakerA: 'Should we grab coffee now?',
            before: "We'll grab coffee when the shop",
            options: ['opens', 'will open', 'opened'],
            correct: 'opens',
            after: 'at eight.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Put will first and drop the comma',
        instruction: 'Flip each sentence so the will part comes first with no comma.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: "When I get home, I'll cook curry.",
          answer: "I'll cook curry when I get home.",
        },
        transformItems: [
          {
            id: '108-t1',
            cue: "As soon as the rain stops, we'll leave.",
            accepted: [
              "We'll leave as soon as the rain stops",
              'We will leave as soon as the rain stops',
            ],
            displayAnswer: "We'll leave as soon as the rain stops.",
          },
          {
            id: '108-t2',
            cue: "When the bus arrives, I'll text you.",
            accepted: [
              "I'll text you when the bus arrives",
              'I will text you when the bus arrives',
            ],
            displayAnswer: "I'll text you when the bus arrives.",
          },
          {
            id: '108-t3',
            cue: "As soon as Yuki lands, she'll call us.",
            accepted: [
              "She'll call us as soon as Yuki lands",
              "Yuki'll call us as soon as she lands",
              'Yuki will call us as soon as she lands',
              'She will call us as soon as Yuki lands',
            ],
            displayAnswer: 'Yuki will call us as soon as she lands.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '108-own',
      cue: "Tell what you'll do next using When or As soon as + present, plus will / 'll.",
      example: "As soon as I get home tonight, I'll make a hot mug of tea.",
      placeholder: "As soon as I ..., I'll ...",
      checkRule: {
        groups: [['\\b(when|as soon as)\\b'], ["\\b(will|won't|'ll)\\b"]],
        minWords: 6,
        hint: "Pair When or As soon as (+ present verb) with will or 'll for the next step.",
        success: "Smooth! Present after when/as soon as, then will for what happens next.",
      },
    },
  },

  /* =====================================================================
   * 109. Real chances vs. unlikely "what ifs"
   * ===================================================================== */
  {
    id: '109',
    number: 109,
    sectionId: 8,
    stage: 3,
    title: 'Real chances vs. unlikely "what ifs"',
    subtitle: "Unlikely or imagined now: If + past verb, would / 'd + plain word.",
    patternPreview: "If + past, would / 'd",
    coverLeft: 'assets/grammar/ch-109-a.jpg',
    coverRight: 'assets/grammar/ch-109-b.jpg',
    searchTerms:
      '109 real chances vs. unlikely "what ifs" if + past, would / \'d 1. unlikely or imagined now: if + past verb, would / \'d + plain word. 2. flip freely with no comma (i\'d bike if i lived closer). 3. contrast real if i see..., i\'ll vs. unlikely if i saw..., i\'d.',
    colorKey: {
      aLabel: 'Imagined if (past)',
      bLabel: 'Imagined result (would)',
    },
    points: [
      {
        number: 1,
        title: "Imagined now: If + past verb, would / 'd",
        explain:
          'Use a past verb after If to imagine something unreal right now, then would + a plain verb.',
        image: {
          src: 'assets/grammar/ch-109-a.jpg',
          alt: 'A commuter daydreaming about biking on a sunny riverside path while riding a crowded train',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'If I ' },
              { text: 'lived', tone: 'a', arrow: 'past = imagined', align: 'right' },
              { text: ' closer to the office, ' },
              { text: "I'd bike", tone: 'b', arrow: 'would + plain', align: 'left' },
              { text: ' to work.' },
            ],
          },
          {
            parts: [
              { text: 'If Ken ' },
              { text: 'had', tone: 'a', arrow: 'past verb', align: 'right' },
              { text: ' an extra week off, he ' },
              { text: 'would visit', tone: 'b', arrow: 'dream result', align: 'left' },
              { text: ' Hokkaido.' },
            ],
          },
        ],
        build: {
          caption: 'Step both halves back to show "just imagining"',
          headers: [
            { label: 'Real chance (now/future)' },
            { label: 'Imagined "what if"', tone: 'a' },
            { label: 'Imagined result', tone: 'b' },
          ],
          rows: [
            [
              { text: 'If I live closer...' },
              { text: 'If I lived closer,', tone: 'a' },
              { text: "I'd bike to work.", tone: 'b' },
            ],
            [
              { text: 'If she has time...' },
              { text: 'If she had time,', tone: 'a' },
              { text: "she'd learn pottery.", tone: 'b' },
            ],
            [
              { text: 'If we win tickets...' },
              { text: 'If we won tickets,', tone: 'a' },
              { text: "we'd fly to Okinawa.", tone: 'b' },
            ],
            [
              { text: "If he doesn't work..." },
              { text: "If he didn't work late,", tone: 'a' },
              { text: 'he would cook more.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'English borrows past verbs here to show distance from reality, not past time ("If I lived closer" means right now). Also never put "would" inside the "if" half ("If I had time, I\'d go").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' our apartment ' },
              { text: 'had', tone: 'a' },
              { text: ' a bigger kitchen, we ' },
              { text: "'d bake", tone: 'b' },
              { text: ' bread every weekend.' },
            ],
          },
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' Mina ' },
              { text: 'spoke', tone: 'a' },
              { text: ' French, she ' },
              { text: 'would apply', tone: 'b' },
              { text: ' for the Paris transfer.' },
            ],
          },
          {
            parts: [
              { text: 'If', tone: 'a' },
              { text: ' the Shinkansen ' },
              { text: 'cost', tone: 'a' },
              { text: ' half as much, I ' },
              { text: "'d visit", tone: 'b' },
              { text: ' Kyoto every month.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What would you do if you won a free flight anywhere?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If I ' },
              { text: 'won', tone: 'a' },
              { text: ' a free ticket, ' },
              { text: "I'd fly", tone: 'b' },
              { text: ' straight to Sapporo for snow season!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Flip freely with no comma',
        explain:
          'Start with would / wouldn\'t whenever you want. Drop the comma before if.',
        image: {
          src: 'assets/grammar/ch-109-b.jpg',
          alt: 'A friend laughing at a cozy Tokyo cafe while talking about dream travel plans',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "I'd bike", tone: 'b', arrow: 'result first', align: 'right' },
              { text: ' to work every morning ' },
              { text: 'if I lived', tone: 'a', arrow: 'no comma', align: 'left' },
              { text: ' closer.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ' },
              { text: "wouldn't ride", tone: 'b', arrow: 'would + not', align: 'right' },
              { text: ' the packed train ' },
              { text: 'if she worked', tone: 'a', arrow: 'imagined now', align: 'left' },
              { text: ' remotely.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday speech, "would" almost always shrinks to "\'d" ("I\'d bike," "she\'d love it"). Listen for that quick "d" sound right after I, you, we, or they.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'would adopt', tone: 'b' },
              { text: ' a Shiba Inu ' },
              { text: 'if his building allowed', tone: 'a' },
              { text: ' pets.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "'d stay", tone: 'b' },
              { text: ' an extra night in Hakone ' },
              { text: "if we didn't have", tone: 'a' },
              { text: ' work Monday.' },
            ],
          },
          {
            parts: [
              { text: 'Would you move', tone: 'b' },
              { text: ' to Osaka ' },
              { text: 'if your startup opened', tone: 'a' },
              { text: ' an office there?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you ever drive around Tokyo?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No way! I ' },
              { text: "wouldn't drive", tone: 'b' },
              { text: ' downtown even ' },
              { text: 'if I owned', tone: 'a' },
              { text: ' a car.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Real chance vs. unlikely dream',
        explain:
          "Use present + will when it could really happen. Use past + would when it feels unlikely.",
        heroes: [
          {
            parts: [
              { text: 'If I ' },
              { text: 'see', tone: 'a', arrow: 'real chance', align: 'right' },
              { text: ' Sora at lunch, ' },
              { text: "I'll tell", tone: 'b', arrow: 'real plan', align: 'left' },
              { text: ' her the news.' },
            ],
          },
          {
            parts: [
              { text: 'If I ' },
              { text: 'saw', tone: 'a', arrow: 'unlikely guess', align: 'right' },
              { text: ' a movie star on the train, ' },
              { text: "I'd smile", tone: 'b', arrow: 'just imagining', align: 'left' },
              { text: ' quietly.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Real: If the cafe ' },
              { text: 'has', tone: 'a' },
              { text: ' cheesecake today, ' },
              { text: "I'll buy", tone: 'b' },
              { text: ' two slices.' },
            ],
          },
          {
            parts: [
              { text: 'Dream: If I ' },
              { text: 'owned', tone: 'a' },
              { text: ' a cafe in Kamakura, ' },
              { text: "I'd serve", tone: 'b' },
              { text: ' matcha cheesecake.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are you getting a bigger apartment soon?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Only in my dreams! If rent ' },
              { text: 'dropped', tone: 'a' },
              { text: ' in Shibuya, ' },
              { text: "I'd move", tone: 'b' },
              { text: ' tomorrow.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use If + past verb, then would or \'d + plain verb for unlikely or imagined ideas now.',
      'Flip the sentence freely and drop the comma when would comes first (I\'d bike if I lived closer).',
      'Use present + will for real chances, and past + would for unlikely dreams.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Build imagined "what ifs"',
        instruction: 'Fill in the past verb or would + plain verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'If I',
          cue: 'live (imagined)',
          answer: 'lived',
          after: "near the beach, I'd surf before work.",
        },
        transformItems: [
          {
            id: '109-t1',
            before: 'If Aoi',
            cue: 'have (imagined)',
            accepted: ['had'],
            displayAnswer: 'had',
            after: "more vacation days, she'd visit Okinawa.",
          },
          {
            id: '109-t2',
            before: 'If the bus stopped outside my door, I',
            cue: 'would + take',
            accepted: ['would take', "'d take"],
            displayAnswer: 'would take',
            after: 'it every day.',
          },
          {
            id: '109-t3',
            before: 'If we',
            cue: 'know (imagined)',
            accepted: ['knew'],
            displayAnswer: 'knew',
            after: "the chef, we'd ask for the broth recipe.",
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Flip the order cleanly',
        instruction: 'Rewrite each dream with would first and no comma.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: "If I had a bike, I'd ride to work.",
          answer: "I'd ride to work if I had a bike.",
        },
        transformItems: [
          {
            id: '109-t4',
            cue: "If Ken lived in Kyoto, he'd visit temples.",
            accepted: [
              "Ken would visit temples if he lived in Kyoto",
              "He'd visit temples if Ken lived in Kyoto",
              "Ken'd visit temples if he lived in Kyoto",
            ],
            displayAnswer: 'Ken would visit temples if he lived in Kyoto.',
          },
          {
            id: '109-t5',
            cue: "If we won the lottery, we'd open a bakery.",
            accepted: [
              "We'd open a bakery if we won the lottery",
              'We would open a bakery if we won the lottery',
            ],
            displayAnswer: "We'd open a bakery if we won the lottery.",
          },
          {
            id: '109-t6',
            cue: "If it didn't snow, I wouldn't wear boots.",
            accepted: [
              "I wouldn't wear boots if it didn't snow",
              'I would not wear boots if it did not snow',
            ],
            displayAnswer: "I wouldn't wear boots if it didn't snow.",
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Real chance or unlikely dream?',
        instruction: 'Tap the form that matches the feeling of each line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Your sister is coming at five, right?',
          before: 'Yes! If she',
          options: ['arrives', 'arrived'],
          circled: 'arrives',
          after: "early, we'll get coffee first.",
        },
        slashItems: [
          {
            id: '109-s1',
            speakerA: 'Imagine winning ten million yen!',
            before: 'If I won that much, I',
            options: ["'d buy", "'ll buy", 'buy'],
            correct: "'d buy",
            after: 'a small house in Kamakura.',
          },
          {
            id: '109-s2',
            speakerA: 'Let me check if Taro is at his desk.',
            before: 'If you see him, tell him I',
            options: ["'ll call", "'d call", 'called'],
            correct: "'ll call",
            after: 'after three.',
          },
          {
            id: '109-s3',
            speakerA: 'Do you think dogs can read train maps?',
            before: 'Haha! If my dog',
            options: ['could', 'can', 'will'],
            correct: 'could',
            after: "read maps, he'd ride to the park alone.",
          },
        ],
      },
    ],
    yourTurn: {
      id: '109-own',
      cue: "Write one fun \"what if\" dream about your life right now using If + past, would / 'd.",
      example: "If I had an extra day every week, I'd explore small cafes around Kyoto.",
      placeholder: "If I ..., I'd ...",
      checkRule: {
        groups: [['\\bif\\b'], ["\\b(would|wouldn't|'d)\\b"]],
        minWords: 6,
        hint: "Use If + a past verb in one half, and would or 'd + a plain verb in the other.",
        success: "Love that dream! Past inside If plus would keeps it clearly imagined.",
      },
    },
  },

  /* =====================================================================
   * 110. Giving reasons and surprises
   * ===================================================================== */
  {
    id: '110',
    number: 110,
    sectionId: 8,
    stage: 3,
    title: 'Giving reasons and surprises',
    subtitle: 'because + full event vs. because of + thing (because of the wind).',
    patternPreview: 'because / because of, although / despite',
    coverLeft: 'assets/grammar/ch-110-a.jpg',
    coverRight: 'assets/grammar/ch-110-b.jpg',
    searchTerms:
      '110 giving reasons and surprises because / because of, although / despite 1. because + full event vs. because of + thing (because of the wind). 2. although / even though + full event vs. despite + thing or -ing (despite the line). 3. never pair although with but in the same sentence.',
    colorKey: {
      aLabel: 'Full event (person + verb)',
      bLabel: 'Thing or -ing only',
    },
    points: [
      {
        number: 1,
        title: 'because (full event) vs. because of (thing)',
        explain:
          'Use because before a full sentence with a verb. Add of (because of) before a thing alone.',
        image: {
          src: 'assets/grammar/ch-110-a.jpg',
          alt: 'Windy harbor waves beside a paused ferry dock in Yokohama',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The ferry stopped ' },
              { text: 'because', tone: 'a', arrow: '+ full event', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'the wind was strong', tone: 'a', arrow: 'has a verb', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The ferry stopped ' },
              { text: 'because of', tone: 'b', arrow: 'with of', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'the strong wind', tone: 'b', arrow: 'just a thing', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Check if a doing word follows the linker',
          headers: [
            { label: 'Job' },
            { label: '+ full event (with verb)', tone: 'a' },
            { label: '+ thing or -ing', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Reason' },
              { text: 'because it rained', tone: 'a' },
              { text: 'because of the rain', tone: 'b' },
            ],
            [
              { text: 'Reason' },
              { text: 'because the line was long', tone: 'a' },
              { text: 'because of the long line', tone: 'b' },
            ],
            [
              { text: 'Surprise' },
              { text: 'although it was cold', tone: 'a' },
              { text: 'despite the cold', tone: 'b' },
            ],
            [
              { text: 'Surprise' },
              { text: 'even though he was tired', tone: 'a' },
              { text: 'despite being tired', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'The Shinkansen slowed down ' },
              { text: 'because of', tone: 'b' },
              { text: ' ' },
              { text: 'the heavy snow', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'We walked home ' },
              { text: 'because', tone: 'a' },
              { text: ' ' },
              { text: 'the last bus had left', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Hana was late ' },
              { text: 'because of', tone: 'b' },
              { text: ' ' },
              { text: 'a signal check', tone: 'b' },
              { text: ' on the Yamanote Line.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why is the park trail closed today?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It is closed ' },
              { text: 'because of', tone: 'b' },
              { text: ' ' },
              { text: 'the fallen branches', tone: 'b' },
              { text: ' from last night.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'although / even though vs. despite',
        explain:
          'Use although or even though before a full event. Use despite before a thing or an -ing action.',
        image: {
          src: 'assets/grammar/ch-110-b.jpg',
          alt: 'Smiling friends waiting happily in a long ramen shop line on a rainy evening',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Although', tone: 'a', arrow: '+ full event', align: 'right' },
              { text: ' the ramen line ' },
              { text: 'was', tone: 'a', arrow: 'has a verb', align: 'center', pos: 'top' },
              { text: ' long, we waited for a bowl.' },
            ],
          },
          {
            parts: [
              { text: 'Despite', tone: 'b', arrow: 'no of here', align: 'right' },
              { text: ' ' },
              { text: 'the long line', tone: 'b', arrow: 'thing or -ing', align: 'center', pos: 'top' },
              { text: ', we waited for a bowl.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday speech, "even though" feels warmer and stronger than "although." Use it when you want to stress how surprising the result really is ("Even though it poured, we walked").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Even though', tone: 'a' },
              { text: ' ' },
              { text: 'it was raining', tone: 'a' },
              { text: ', Kyoto looked magical at dusk.' },
            ],
          },
          {
            parts: [
              { text: 'Despite', tone: 'b' },
              { text: ' ' },
              { text: 'waking up at five', tone: 'b' },
              { text: ', Ken felt energized for the hike.' },
            ],
          },
          {
            parts: [
              { text: 'We enjoyed the fireworks ' },
              { text: 'despite', tone: 'b' },
              { text: ' ' },
              { text: 'the huge crowd', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you still go to Enoshima in that wind?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah! ' },
              { text: 'Despite the chilly breeze', tone: 'b' },
              { text: ', the sunset view of Mount Fuji was clear.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Pick ONE contrast word (never although + but)',
        explain:
          'English uses only one surprise word per sentence. If you start with although, skip but.',
        heroes: [
          {
            parts: [
              { text: 'Although', tone: 'a', arrow: 'one contrast word', align: 'right' },
              { text: ' the cafe was tiny, ' },
              { text: 'we found', tone: 'b', arrow: 'no but here', align: 'left' },
              { text: ' two corner seats.' },
            ],
          },
          {
            parts: [
              { text: 'The cafe was tiny, ' },
              { text: 'but', tone: 'b', arrow: 'or use just but', align: 'left' },
              { text: ' we found two corner seats.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Two classic traps: never write "despite of" (just "despite" or "in spite of"), and never pair "Although ... , but ..." in the same sentence. Pick ONE!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Even though', tone: 'a' },
              { text: ' the curry was spicy, Sam finished the whole plate.' },
            ],
          },
          {
            parts: [
              { text: 'Although', tone: 'a' },
              { text: ' she forgot her map, Maya reached the shrine easily.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was the hotel room small?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Although', tone: 'a' },
              { text: ' it was compact, the bed was super comfy.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use because before a full sentence (because it rained) and because of before a thing (because of the rain).',
      'Use although or even though before a full sentence, and despite before a thing or -ing word.',
      'Pick only one surprise word per sentence: never pair although and but together.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'because vs. because of',
        instruction: 'Tap because (full event) or because of (thing).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Our flight was delayed',
          options: ['because', 'because of'],
          circled: 'because of',
          after: 'the thick fog.',
        },
        slashItems: [
          {
            id: '110-s1',
            before: 'We stayed inside',
            options: ['because', 'because of'],
            correct: 'because',
            after: 'it was pouring outside.',
          },
          {
            id: '110-s2',
            before: 'The train stopped',
            options: ['because', 'because of'],
            correct: 'because of',
            after: 'the strong typhoon winds.',
          },
          {
            id: '110-s3',
            before: 'Yuki took a cab',
            options: ['because', 'because of'],
            correct: 'because',
            after: 'her suitcase was heavy.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'although vs. despite',
        instruction: 'Tap although or despite to match what comes next.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Although', 'Despite'],
          circled: 'Despite',
          after: 'the cold wind, we walked across the bridge.',
        },
        slashItems: [
          {
            id: '110-s4',
            before: '',
            options: ['Although', 'Despite'],
            correct: 'Although',
            after: 'the bakery was crowded, service was fast.',
          },
          {
            id: '110-s5',
            before: '',
            options: ['Although', 'Despite'],
            correct: 'Despite',
            after: 'working late, Ren still went for a run.',
          },
          {
            id: '110-s6',
            before: 'We loved the festival',
            options: ['although', 'despite'],
            correct: 'despite',
            after: 'the sudden rain.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Fix the double contrast',
        instruction: 'Rewrite each line cleanly using Although (and drop but).',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'It was late, but the ramen shop was open.',
          answer: 'Although it was late, the ramen shop was open.',
        },
        transformItems: [
          {
            id: '110-t1',
            cue: 'The hike was steep, but we reached the top.',
            accepted: [
              'Although the hike was steep, we reached the top',
              'Although the hike was steep, we reached the top.',
            ],
            displayAnswer: 'Although the hike was steep, we reached the top.',
          },
          {
            id: '110-t2',
            cue: 'The seat was small, but I slept well.',
            accepted: [
              'Although the seat was small, I slept well',
              'Although the seat was small, I slept well.',
            ],
            displayAnswer: 'Although the seat was small, I slept well.',
          },
          {
            id: '110-t3',
            cue: 'It rained hard, but the concert continued.',
            accepted: [
              'Although it rained hard, the concert continued',
              'Although it rained hard, the concert continued.',
            ],
            displayAnswer: 'Although it rained hard, the concert continued.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '110-own',
      cue: 'Write a short sentence using because of or despite + a thing or -ing action.',
      example: 'Despite the rainy morning, I still walked to the coffee shop.',
      placeholder: 'Despite / Because of ..., ...',
      checkRule: {
        groups: [['\\b(because of|despite)\\b'], ['\\b(i|we|they|he|she|it|my|the)\\b']],
        minWords: 5,
        hint: 'Include because of or despite followed by a thing (like the rain) or an -ing word.',
        success: 'Nice work! Clean reason or surprise with zero extra "of" or "but."',
      },
    },
  },

  /* =====================================================================
   * 111. Giving friendly advice and fresh ideas
   * ===================================================================== */
  {
    id: '111',
    number: 111,
    sectionId: 8,
    stage: 3,
    title: 'Giving friendly advice and fresh ideas',
    subtitle: "Step into a friend's shoes with If I were you, I'd / I wouldn't... (always were).",
    patternPreview: 'If I were you, What about / Have you tried -ing?',
    coverLeft: 'assets/grammar/ch-111-a.jpg',
    coverRight: 'assets/grammar/ch-111-b.jpg',
    searchTerms:
      '111 giving friendly advice and fresh ideas if i were you, what about / have you tried -ing? 1. step into a friend\'s shoes with if i were you, i\'d / i wouldn\'t... (always were). 2. offer light ideas with what about + -ing? and have you tried + -ing?.',
    colorKey: {
      aLabel: 'Friendly advice (If I were you)',
      bLabel: 'Light idea (-ing)',
    },
    points: [
      {
        number: 1,
        title: "Step into their shoes: If I were you, I'd...",
        explain:
          "Start with If I were you to give warm advice without sounding bossy. Follow with I'd or I wouldn't.",
        image: {
          src: 'assets/grammar/ch-111-a.jpg',
          alt: 'Two friends talking over coffee while looking at a Tokyo apartment floor plan',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'If I ' },
              { text: 'were', tone: 'a', arrow: 'always were', align: 'right' },
              { text: ' you, ' },
              { text: "I wouldn't", tone: 'a', arrow: 'friendly advice', align: 'center', pos: 'top' },
              { text: ' sign that apartment lease today.' },
            ],
          },
          {
            parts: [
              { text: 'If I ' },
              { text: 'were you', tone: 'a', arrow: 'in your shoes', align: 'right' },
              { text: ', ' },
              { text: "I'd check", tone: 'a', arrow: 'would + plain', align: 'center', pos: 'top' },
              { text: ' the train noise at night first.' },
            ],
          },
        ],
        build: {
          caption: 'Three warm ways to help a friend decide',
          headers: [
            { label: 'Friendly opener', tone: 'a' },
            { label: 'Action shape', tone: 'b' },
            { label: 'Tone' },
          ],
          rows: [
            [
              { text: "If I were you, I'd", tone: 'a' },
              { text: 'book the morning train.', tone: 'b' },
              { text: 'warm advice' },
            ],
            [
              { text: "If I were you, I wouldn't", tone: 'a' },
              { text: 'skip breakfast.', tone: 'b' },
              { text: 'gentle warning' },
            ],
            [
              { text: 'What about', tone: 'b' },
              { text: 'staying near Kyoto Station?', tone: 'b' },
              { text: 'fresh idea' },
            ],
            [
              { text: 'Have you tried', tone: 'b' },
              { text: 'visiting the street at night?', tone: 'b' },
              { text: 'practical tip' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: '"If I were you" is the gold-standard form for friendly advice everywhere. You will hear casual "If I was you" in relaxed speech, but "were" always sounds polished and natural.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'If I were you', tone: 'a' },
              { text: ', ' },
              { text: "I'd pack", tone: 'a' },
              { text: ' a light jacket for the Hakone breeze.' },
            ],
          },
          {
            parts: [
              { text: 'If I were you', tone: 'a' },
              { text: ', ' },
              { text: "I wouldn't carry", tone: 'a' },
              { text: ' a giant suitcase onto the rush-hour train.' },
            ],
          },
          {
            parts: [
              { text: "I'd ask", tone: 'a' },
              { text: ' the landlord about bike parking ' },
              { text: 'if I were you', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I cannot decide whether to buy a JR Pass for this trip.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If I were you', tone: 'a' },
              { text: ', ' },
              { text: "I'd add up", tone: 'a' },
              { text: ' the single tickets first.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Light ideas: What about -ing? and Have you tried -ing?',
        explain:
          'Float an easy, zero-pressure idea with What about + -ing? or Have you tried + -ing?.',
        image: {
          src: 'assets/grammar/ch-111-b.jpg',
          alt: 'A traveler walking down a quiet lantern-lit residential street in Tokyo at dusk',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Have you tried ' },
              { text: 'checking', tone: 'b', arrow: 'use -ing here', align: 'right' },
              { text: ' the street at night first?' },
            ],
          },
          {
            parts: [
              { text: 'What about ' },
              { text: 'taking', tone: 'b', arrow: 'add -ing', align: 'right' },
              { text: ' the highway bus to Mount Fuji instead?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always follow "What about" and "Have you tried" with an -ing action ("Have you tried asking?"). Saying "tried to ask" sounds like a past struggle, not a friendly tip.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'What about', tone: 'b' },
              { text: ' ' },
              { text: 'splitting', tone: 'b' },
              { text: ' two different bowls of ramen?' },
            ],
          },
          {
            parts: [
              { text: 'Have you tried', tone: 'b' },
              { text: ' ' },
              { text: 'recharging', tone: 'b' },
              { text: ' your Suica right on your phone?' },
            ],
          },
          {
            parts: [
              { text: 'What about', tone: 'b' },
              { text: ' ' },
              { text: 'studying', tone: 'b' },
              { text: ' at that quiet library in Nakano?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'My legs are sore from walking around Osaka all day.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Have you tried', tone: 'b' },
              { text: ' ' },
              { text: 'soaking', tone: 'b' },
              { text: ' in a local bathhouse? ' },
              { text: 'What about', tone: 'b' },
              { text: ' ' },
              { text: 'going', tone: 'b' },
              { text: ' after dinner?' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use If I were you, I\'d or I wouldn\'t to give friendly advice without sounding bossy.',
      'Float zero-pressure ideas with What about + -ing? or Have you tried + -ing? (What about taking the bus?).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Give advice with If I were you',
        instruction: "Rewrite each tip starting with If I were you, I'd or I wouldn't.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Book the seats early.',
          answer: "If I were you, I'd book the seats early.",
        },
        transformItems: [
          {
            id: '111-t1',
            cue: 'Bring an umbrella.',
            accepted: [
              "If I were you, I'd bring an umbrella",
              'If I were you, I would bring an umbrella',
            ],
            displayAnswer: "If I were you, I'd bring an umbrella.",
          },
          {
            id: '111-t2',
            cue: "Don't skip lunch.",
            accepted: [
              "If I were you, I wouldn't skip lunch",
              'If I were you, I would not skip lunch',
            ],
            displayAnswer: "If I were you, I wouldn't skip lunch.",
          },
          {
            id: '111-t3',
            cue: 'Check the last train time.',
            accepted: [
              "If I were you, I'd check the last train time",
              'If I were you, I would check the last train time',
            ],
            displayAnswer: "If I were you, I'd check the last train time.",
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Float light ideas with -ing',
        instruction: 'Tap the clean -ing form after What about and Have you tried.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'This cafe has no seats left.',
          before: 'What about',
          options: ['trying', 'to try'],
          circled: 'trying',
          after: 'the bakery across the street?',
        },
        slashItems: [
          {
            id: '111-s1',
            speakerA: 'My Wi-Fi keeps dropping in the bedroom.',
            before: 'Have you tried',
            options: ['moving', 'move', 'to move'],
            correct: 'moving',
            after: 'the router closer to the hallway?',
          },
          {
            id: '111-s2',
            speakerA: 'Sunday looks sunny and warm.',
            before: 'What about',
            options: ['renting', 'rent', 'rented'],
            correct: 'renting',
            after: 'bikes near Kamakura Beach?',
          },
          {
            id: '111-s3',
            speakerA: 'I keep forgetting my new vocabulary words.',
            before: 'Have you tried',
            options: ['saying', 'say', 'said'],
            correct: 'saying',
            after: 'each sentence out loud twice?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '111-own',
      cue: "Give friendly advice to a visitor in Japan using If I were you, I'd... or Have you tried + -ing?.",
      example: "If I were you, I'd visit Kyoto early in the morning before the crowds.",
      placeholder: "If I were you, I'd ... / Have you tried ...?",
      checkRule: {
        groups: [['\\b(if i were you|what about|have you tried)\\b']],
        minWords: 6,
        hint: "Start with If I were you, I'd..., What about + -ing, or Have you tried + -ing.",
        success: 'Warm, helpful, and natural! Zero bossiness, great rhythm.',
      },
    },
  },

  /* =====================================================================
   * 112. Pinpointing which person or thing
   * ===================================================================== */
  {
    id: '112',
    number: 112,
    sectionId: 8,
    stage: 3,
    title: 'Pinpointing which person or thing',
    subtitle: 'Narrow down which person (who) or which thing (that) with no commas.',
    patternPreview: 'who / that, no commas',
    coverLeft: 'assets/grammar/ch-112-a.jpg',
    coverRight: 'assets/grammar/ch-112-b.jpg',
    searchTerms:
      '112 pinpointing which person or thing who / that, no commas 1. narrow down which person (who) or which thing (that) with no commas. 2. place the description right after the noun, even mid-sentence (the ramen shop that ken recommended is close).',
    colorKey: {
      aLabel: 'Person or thing first',
      bLabel: 'Pinpoint detail (who / that)',
    },
    points: [
      {
        number: 1,
        title: 'Narrow down which one with who or that',
        explain:
          'Name the person or thing first, then add who (people) or that (things) with no commas.',
        image: {
          src: 'assets/grammar/ch-112-a.jpg',
          alt: 'A friendly chef handing a steaming bowl of yuzu ramen over a wooden counter',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I met ' },
              { text: 'the chef', tone: 'a', arrow: 'person first', align: 'right' },
              { text: ' ' },
              { text: 'who makes', tone: 'b', arrow: 'who = person', align: 'center', pos: 'top' },
              { text: ' the best yuzu ramen in town.' },
            ],
          },
          {
            parts: [
              { text: 'This is ' },
              { text: 'the app', tone: 'a', arrow: 'thing first', align: 'right' },
              { text: ' ' },
              { text: 'that tracks', tone: 'b', arrow: 'that = thing', align: 'center', pos: 'top' },
              { text: ' Shinkansen delays live.' },
            ],
          },
        ],
        build: {
          caption: 'Put the thing or person FIRST, then attach who / that',
          headers: [
            { label: 'Person / thing', tone: 'a' },
            { label: 'Pinpoint detail (no comma)', tone: 'b' },
            { label: 'Rest of line' },
          ],
          rows: [
            [
              { text: 'the friend', tone: 'a' },
              { text: 'who lives in Sapporo', tone: 'b' },
              { text: 'sent us apples.' },
            ],
            [
              { text: 'the ramen shop', tone: 'a' },
              { text: 'that Ken recommended', tone: 'b' },
              { text: 'is around the corner.' },
            ],
            [
              { text: 'the train', tone: 'a' },
              { text: 'that leaves at 8:05', tone: 'b' },
              { text: 'skips three stops.' },
            ],
            [
              { text: 'the barista', tone: 'a' },
              { text: 'who drew the latte art', tone: 'b' },
              { text: 'won a contest.' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, people often drop "that" when another person comes next ("the ramen shop Ken likes"). Keep "who" or "that" whenever a verb comes right after ("the chef who makes it").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka knows ' },
              { text: 'a bakery', tone: 'a' },
              { text: ' ' },
              { text: 'that bakes', tone: 'b' },
              { text: ' hot curry bread at noon.' },
            ],
          },
          {
            parts: [
              { text: 'Do you remember ' },
              { text: 'the station staff member', tone: 'a' },
              { text: ' ' },
              { text: 'who helped', tone: 'b' },
              { text: ' us find platform nine?' },
            ],
          },
          {
            parts: [
              { text: 'We found ' },
              { text: 'a locker', tone: 'a' },
              { text: ' ' },
              { text: 'that fits', tone: 'b' },
              { text: ' both of our suitcases.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Which cafe are we meeting at?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Let us go to ' },
              { text: 'the little one', tone: 'a' },
              { text: ' ' },
              { text: 'that sells matcha cheesecake', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Place the detail right after the thing, even mid-sentence',
        explain:
          'Keep the who or that part glued right behind the thing it pinpoints, before the main verb.',
        image: {
          src: 'assets/grammar/ch-112-b.jpg',
          alt: 'Hungry diners lined up down a Tokyo side street outside a popular ramen shop',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The ramen shop', tone: 'a', arrow: 'thing first', align: 'right' },
              { text: ' ' },
              { text: 'that Ken recommended', tone: 'b', arrow: 'no extra it', align: 'center', pos: 'top' },
              { text: ' has a line down the block.' },
            ],
          },
          {
            parts: [
              { text: 'The coworker', tone: 'a', arrow: 'person first', align: 'right' },
              { text: ' ' },
              { text: 'who sits by the window', tone: 'b', arrow: 'no commas', align: 'center', pos: 'top' },
              { text: ' speaks three languages.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In English, name the person or thing FIRST, then add who or that after it. Never repeat "it" or "him" at the end ("the shop that Ken recommended," never "that Ken recommended it").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The umbrella', tone: 'a' },
              { text: ' ' },
              { text: 'that I bought yesterday', tone: 'b' },
              { text: ' already flipped inside out.' },
            ],
          },
          {
            parts: [
              { text: 'The colleague', tone: 'a' },
              { text: ' ' },
              { text: 'who planned the Osaka trip', tone: 'b' },
              { text: ' sent us the hotel map.' },
            ],
          },
          {
            parts: [
              { text: 'The bento box', tone: 'a' },
              { text: ' ' },
              { text: 'that Yuki packed', tone: 'b' },
              { text: ' looked like art.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How was ' },
              { text: 'the ryokan', tone: 'a' },
              { text: ' ' },
              { text: 'that Aoi booked', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Amazing! ' },
              { text: 'The outdoor bath', tone: 'a' },
              { text: ' ' },
              { text: 'that overlooks the pines', tone: 'b' },
              { text: ' was unforgettable.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Name the person or thing first, then add who (people) or that (things) with no commas.',
      'Glue the who or that detail right behind its noun, and never repeat it or him at the end.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick who (people) or that (things)',
        instruction: 'Tap who or that to pinpoint each person or thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'That is the train',
          options: ['who', 'that'],
          circled: 'that',
          after: 'goes straight to Narita Airport.',
        },
        slashItems: [
          {
            id: '112-s1',
            before: 'I have a cousin',
            options: ['who', 'that'],
            correct: 'who',
            after: 'works at a Kyoto tea house.',
          },
          {
            id: '112-s2',
            before: 'Do you know the shop',
            options: ['who', 'that'],
            correct: 'that',
            after: 'fixes cracked phone screens?',
          },
          {
            id: '112-s3',
            before: 'She is the designer',
            options: ['who', 'that'],
            correct: 'who',
            after: 'made our startup logo.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Join two short lines with who or that',
        instruction: 'Combine the two facts with who or that (and drop the extra it / she).',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'The ramen shop is busy. Ken recommended it.',
          answer: 'The ramen shop that Ken recommended is busy.',
        },
        transformItems: [
          {
            id: '112-t1',
            cue: 'The cafe is cozy. Yuki found it.',
            accepted: [
              'The cafe that Yuki found is cozy',
              'The café that Yuki found is cozy',
              'The cafe Yuki found is cozy',
              'The café Yuki found is cozy',
            ],
            displayAnswer: 'The cafe that Yuki found is cozy.',
          },
          {
            id: '112-t2',
            cue: 'The friend is coming. She lives in Kobe.',
            accepted: [
              'The friend who lives in Kobe is coming',
              'The friend that lives in Kobe is coming',
            ],
            displayAnswer: 'The friend who lives in Kobe is coming.',
          },
          {
            id: '112-t3',
            cue: 'The bakery closed early. It sells melon bread.',
            accepted: [
              'The bakery that sells melon bread closed early',
              'The bakery which sells melon bread closed early',
            ],
            displayAnswer: 'The bakery that sells melon bread closed early.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '112-own',
      cue: 'Pinpoint a favorite place or friend using who or that (no commas, no extra "it").',
      example: 'The bakery that sits near my station sells warm curry bread.',
      placeholder: 'The ... who / that ...',
      checkRule: {
        groups: [['\\b(who|that)\\b'], ['\\b(the|a|an|my)\\b']],
        minWords: 6,
        hint: 'Name the person or thing first, then attach who or that right after it.',
        success: 'Spot on! Thing first, pinpoint detail right behind it, no extra "it."',
      },
    },
  },

  /* =====================================================================
   * 113. Adding bonus details between commas
   * ===================================================================== */
  {
    id: '113',
    number: 113,
    sectionId: 8,
    stage: 3,
    title: 'Adding bonus details between commas',
    subtitle: 'Tuck extra side-note details between two commas with who or which, never that.',
    patternPreview: 'who / which, never that',
    coverLeft: 'assets/grammar/ch-113-a.jpg',
    coverRight: 'assets/grammar/ch-113-b.jpg',
    searchTerms:
      '113 adding bonus details between commas who / which, never that 1. tuck extra side-note details between two commas with who (people) or which (things/places); the main line still makes sense without it. 2. never use that after a comma.',
    colorKey: {
      aLabel: 'Main sentence',
      bLabel: 'Bonus detail (, who / which ,)',
    },
    points: [
      {
        number: 1,
        title: 'Tuck extra side-note info between two commas',
        explain:
          'When everyone already knows which person or place you mean, tuck bonus info between two commas.',
        image: {
          src: 'assets/grammar/ch-113-a.jpg',
          alt: 'Warm golden morning sunlight streaming into a small Japanese neighborhood bakery',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Our neighborhood bakery', tone: 'a' },
              { text: ', ' },
              { text: 'which opens at seven', tone: 'b', arrow: 'bonus side note', align: 'left' },
              { text: ', ' },
              { text: 'always smells', tone: 'a', arrow: 'main idea stays', align: 'center', pos: 'top' },
              { text: ' like fresh curry bread.' },
            ],
          },
          {
            parts: [
              { text: 'My sister Yuki', tone: 'a' },
              { text: ', ' },
              { text: 'who lives in Osaka', tone: 'b', arrow: 'two commas', align: 'left' },
              { text: ', ' },
              { text: 'sent us', tone: 'a', arrow: 'main action', align: 'center', pos: 'top' },
              { text: ' a box of sweets.' },
            ],
          },
        ],
        build: {
          caption: 'The main sentence still works if you lift the comma piece out',
          headers: [
            { label: 'Known person / place', tone: 'a' },
            { label: 'Bonus detail (, ... ,)', tone: 'b' },
            { label: 'Rest of main sentence', tone: 'a' },
          ],
          rows: [
            [
              { text: 'Mount Fuji', tone: 'a' },
              { text: ', which is 3,776 meters high,', tone: 'b' },
              { text: 'looked bright white today.', tone: 'a' },
            ],
            [
              { text: 'My coworker Ken', tone: 'a' },
              { text: ', who grew up in Nara,', tone: 'b' },
              { text: 'knows great tea spots.', tone: 'a' },
            ],
            [
              { text: 'Our local bakery', tone: 'a' },
              { text: ', which opens at seven,', tone: 'b' },
              { text: 'sells out by noon.', tone: 'a' },
            ],
            [
              { text: 'Yoyogi Park', tone: 'a' },
              { text: ', which sits next to Harajuku,', tone: 'b' },
              { text: 'is lovely in autumn.', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Think of the two commas like parentheses for a quick side note. If you lift the middle out ("My sister Yuki sent us sweets"), the main sentence still makes complete sense.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka', tone: 'a' },
              { text: ', ' },
              { text: 'who speaks fluent English', tone: 'b' },
              { text: ', ' },
              { text: 'led the client call from Tokyo', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The Yamanote Line', tone: 'a' },
              { text: ', ' },
              { text: 'which loops around central Tokyo', tone: 'b' },
              { text: ', ' },
              { text: 'runs every few minutes', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'My new thermos', tone: 'a' },
              { text: ', ' },
              { text: 'which I got in Ginza', tone: 'b' },
              { text: ', ' },
              { text: 'keeps tea hot all day', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where is your brother working now?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Taro', tone: 'a' },
              { text: ', ' },
              { text: 'who used to live in Fukuoka', tone: 'b' },
              { text: ', ' },
              { text: 'just joined a design studio in Shibuya', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Use who or which, NEVER that after a comma',
        explain:
          'After a comma, pick who for people and which for things or places. Never use that.',
        image: {
          src: 'assets/grammar/ch-113-b.jpg',
          alt: 'Scenic view of Kyoto roofs framed by green mountains in warm afternoon light',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Kyoto', tone: 'a' },
              { text: ', ' },
              { text: 'which', tone: 'b', arrow: 'never use that', align: 'right' },
              { text: ' sits in a ring of hills, ' },
              { text: 'gets', tone: 'a', arrow: 'close with comma', align: 'left' },
              { text: ' super hot in August.' },
            ],
          },
          {
            parts: [
              { text: 'We stayed near Ueno Park', tone: 'a' },
              { text: ', ' },
              { text: 'which', tone: 'b', arrow: 'which, not that', align: 'left' },
              { text: ' was five minutes from the station.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always close a mid-sentence bonus detail with a SECOND comma, and NEVER put "that" right after a comma ("Kyoto, which...", never "Kyoto, that...").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We tried monjayaki in Tsukishima', tone: 'a' },
              { text: ', ' },
              { text: 'which', tone: 'b' },
              { text: ' tasted even better than we expected.' },
            ],
          },
          {
            parts: [
              { text: 'Sam', tone: 'a' },
              { text: ', ' },
              { text: 'who', tone: 'b' },
              { text: ' just arrived from Seattle, loved his first onsen.' },
            ],
          },
          {
            parts: [
              { text: 'Hokkaido', tone: 'a' },
              { text: ', ' },
              { text: 'which', tone: 'b' },
              { text: ' is famous for dairy, has the best soft-serve.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you enjoy Kamakura?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! We rode the Enoden train', tone: 'a' },
              { text: ', ' },
              { text: 'which', tone: 'b' },
              { text: ' runs right along the ocean.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put extra side-note details between two commas when everyone already knows which one you mean.',
      'Use who (people) or which (things and places) after a comma, never that.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Tuck in a bonus detail with two commas',
        instruction: 'Combine each pair by tucking the bonus detail between two commas.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Ken loves jazz. (He lives in Shibuya.)',
          answer: 'Ken, who lives in Shibuya, loves jazz.',
        },
        transformItems: [
          {
            id: '113-t1',
            cue: 'Our bakery sells out fast. (It opens at seven.)',
            accepted: [
              'Our bakery, which opens at seven, sells out fast',
              'Our bakery, which opens at 7, sells out fast',
            ],
            displayAnswer: 'Our bakery, which opens at seven, sells out fast.',
          },
          {
            id: '113-t2',
            cue: 'My boss Maya is from Canada. (She loves ramen.)',
            accepted: ['My boss Maya, who loves ramen, is from Canada'],
            displayAnswer: 'My boss Maya, who loves ramen, is from Canada.',
          },
          {
            id: '113-t3',
            cue: 'Shinjuku Station is easy to get lost in. (It has over 200 exits.)',
            accepted: [
              'Shinjuku Station, which has over 200 exits, is easy to get lost in',
            ],
            displayAnswer: 'Shinjuku Station, which has over 200 exits, is easy to get lost in.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Pick who or which (never that)',
        instruction: 'Tap the right bonus linker after each comma.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Nara,',
          options: ['which', 'that'],
          circled: 'which',
          after: 'is famous for friendly deer, is a short ride from Kyoto.',
        },
        slashItems: [
          {
            id: '113-s1',
            before: 'My friend Ren,',
            options: ['who', 'which', 'that'],
            correct: 'who',
            after: 'works near Tokyo Station, recommended this izakaya.',
          },
          {
            id: '113-s2',
            before: 'The Narita Express,',
            options: ['which', 'that', 'who'],
            correct: 'which',
            after: 'has big luggage racks, takes about an hour.',
          },
          {
            id: '113-s3',
            before: 'We met outside Hachiko,',
            options: ['which', 'that', 'who'],
            correct: 'which',
            after: 'was packed with tourists.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '113-own',
      cue: 'Write one sentence about a city or friend with a bonus detail between two commas using who or which.',
      example: 'Osaka, which is famous for street food, is one of my favorite cities.',
      placeholder: '..., who / which ..., ...',
      checkRule: {
        groups: [['\\b(who|which)\\b'], [',.*(who|which)']],
        minWords: 7,
        hint: 'Add a comma before who or which, and remember to close a mid-sentence side note with a second comma.',
        success: 'Crisp and polished! Two neat commas and zero "that" after a comma.',
      },
    },
  },

  /* =====================================================================
   * 114. In the middle of a past moment
   * ===================================================================== */
  {
    id: '114',
    number: 114,
    sectionId: 8,
    stage: 3,
    title: 'In the middle of a past moment',
    subtitle: 'was / were + -ing for an action mid-way at a set past time (I was riding the train at six).',
    patternPreview: 'was / were + -ing',
    coverLeft: 'assets/grammar/ch-114-a.jpg',
    coverRight: 'assets/grammar/ch-114-b.jpg',
    searchTerms:
      '114 in the middle of a past moment was / were + -ing 1. was / were + -ing for an action mid-way at a set past time (i was riding the train at six). 2. questions (what were you doing?). 3. pair lines to paint a story background.',
    colorKey: {
      aLabel: 'was / were',
      bLabel: '-ing action',
    },
    points: [
      {
        number: 1,
        title: 'Mid-way through an action at a set past time',
        explain:
          'Use was or were + -ing to show an action already in progress at a specific moment in the past.',
        image: {
          src: 'assets/grammar/ch-114-a.jpg',
          alt: 'Warm home kitchen scene with someone stirring a pot of Japanese curry while music plays',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Sorry I missed your call at six; I ' },
              { text: 'was', tone: 'a', arrow: 'for I/he/she', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'cooking', tone: 'b', arrow: 'in progress then', align: 'left' },
              { text: ' curry.' },
            ],
          },
          {
            parts: [
              { text: 'At eight last night, we ' },
              { text: 'were', tone: 'a', arrow: 'for you/we/they', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'riding', tone: 'b', arrow: 'mid-way at 8', align: 'left' },
              { text: ' the Yamanote Line home.' },
            ],
          },
        ],
        build: {
          caption: 'Match was / were to the person, then add -ing',
          headers: [
            { label: 'Person' },
            { label: 'was / were', tone: 'a' },
            { label: '-ing action', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I / He / She' },
              { text: 'was / wasn\'t', tone: 'a' },
              { text: 'riding the train at six.', tone: 'b' },
            ],
            [
              { text: 'You / We / They' },
              { text: 'were / weren\'t', tone: 'a' },
              { text: 'waiting at the south gate.', tone: 'b' },
            ],
            [
              { text: 'Question (you)' },
              { text: 'What were you', tone: 'a' },
              { text: 'doing at noon?', tone: 'b' },
            ],
            [
              { text: 'Question (he)' },
              { text: 'Was Ken still', tone: 'a' },
              { text: 'working at nine?', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'At 7:30 this morning, Aoi ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'jogging', tone: 'b' },
              { text: ' along the Meguro River.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "weren't", tone: 'a' },
              { text: ' ' },
              { text: 'sleeping', tone: 'b' },
              { text: ' at midnight; we ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'packing', tone: 'b' },
              { text: ' for Hokkaido.' },
            ],
          },
          {
            parts: [
              { text: 'At lunchtime, everyone ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'checking', tone: 'b' },
              { text: ' the typhoon map.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I texted you around five. Were you busy?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sorry! I ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'presenting', tone: 'b' },
              { text: ' to our Osaka client then.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Asking What were you doing?',
        explain:
          'Flip was or were before the person to ask what was happening at that moment.',
        image: {
          src: 'assets/grammar/ch-114-b.jpg',
          alt: 'Evening rain falling outside a cozy Tokyo cafe window with warm light inside',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'What ' },
              { text: 'were', tone: 'a', arrow: 'always were + you', align: 'center', pos: 'top' },
              { text: ' you ' },
              { text: 'doing', tone: 'b', arrow: 'stay -ing', align: 'right' },
              { text: ' when the alert beeped?' },
            ],
          },
          {
            parts: [
              { text: 'Was', tone: 'a', arrow: 'flip was first', align: 'right' },
              { text: ' Ren still ' },
              { text: 'working', tone: 'b', arrow: 'verb + -ing', align: 'left' },
              { text: ' at the office at nine?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never drop was or were ("I was waiting," never "I waiting"). And always pair "you" with "were" ("What were you doing?", never "What was you doing?").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Where ' },
              { text: 'were', tone: 'a' },
              { text: ' you ' },
              { text: 'heading', tone: 'b' },
              { text: ' with two umbrellas earlier?' },
            ],
          },
          {
            parts: [
              { text: 'Was', tone: 'a' },
              { text: ' it ' },
              { text: 'snowing', tone: 'b' },
              { text: ' in Sapporo when your plane landed?' },
            ],
          },
          {
            parts: [
              { text: 'Who ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'playing', tone: 'b' },
              { text: ' guitar by the river last night?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What ' },
              { text: 'were', tone: 'a' },
              { text: ' you ' },
              { text: 'doing', tone: 'b' },
              { text: ' at ten last night?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'studying', tone: 'b' },
              { text: ' English at the desk by my window.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Pair two -ing lines to paint a story scene',
        explain:
          'Put two was / were + -ing lines side by side to set the mood at the start of a story.',
        heroes: [
          {
            parts: [
              { text: 'Rain ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'falling', tone: 'b', arrow: 'scene part 1', align: 'right' },
              { text: ' on the alley, and jazz ' },
              { text: 'was playing', tone: 'b', arrow: 'scene part 2', align: 'left' },
              { text: ' inside the cafe.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'cooking', tone: 'b', arrow: 'happening together', align: 'right' },
              { text: ' curry, and music ' },
              { text: 'was playing', tone: 'b', arrow: 'same moment', align: 'left' },
              { text: ' loudly.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Cherry petals ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'drifting', tone: 'b' },
              { text: ' down, and kids ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'laughing', tone: 'b' },
              { text: ' under the trees.' },
            ],
          },
          {
            parts: [
              { text: 'The sun ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'setting', tone: 'b' },
              { text: ' behind Mount Fuji, and commuters ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'hurrying', tone: 'b' },
              { text: ' home.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What was the festival like when you got there?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Lanterns ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'glowing', tone: 'b' },
              { text: ' and drums ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'echoing', tone: 'b' },
              { text: ' across the shrine.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use was or were + -ing for a mid-way past action (I was cooking curry at six).',
      'Flip was or were to the front to ask what was happening (What were you doing?).',
      'Pair two was / were + -ing lines to set a calm background scene for a story.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Say what was happening then',
        instruction: 'Complete each past moment with was or were + -ing.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'At 7 AM, Yuki',
          cue: 'drink coffee',
          answer: 'was drinking coffee',
          after: 'at the counter.',
        },
        transformItems: [
          {
            id: '114-t1',
            before: 'At 6 PM, I',
            cue: 'ride the train',
            accepted: ['was riding the train'],
            displayAnswer: 'was riding the train',
            after: 'home from Shinjuku.',
          },
          {
            id: '114-t2',
            before: 'At noon, Ken and Sam',
            cue: 'wait in line',
            accepted: ['were waiting in line'],
            displayAnswer: 'were waiting in line',
            after: 'outside the ramen shop.',
          },
          {
            id: '114-t3',
            before: 'At 9 PM, Mina',
            cue: 'not / watch TV',
            accepted: ["wasn't watching TV", 'was not watching TV'],
            displayAnswer: "wasn't watching TV",
            after: '; she was reading.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Ask about a past moment',
        instruction: 'Tap the right past question word order.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'What',
          options: ['were you doing', 'was you doing'],
          circled: 'were you doing',
          after: 'at eight last night?',
        },
        slashItems: [
          {
            id: '114-s1',
            before: 'Where',
            options: ['were they going', 'they were going', 'was they going'],
            correct: 'were they going',
            after: 'so early on Sunday?',
          },
          {
            id: '114-s2',
            before: '',
            options: ['Was Haruka studying', 'Did Haruka studying', 'Were Haruka studying'],
            correct: 'Was Haruka studying',
            after: 'at the cafe when you stopped by?',
          },
          {
            id: '114-s3',
            before: 'Why',
            options: ['were you running', 'was you running', 'you were running'],
            correct: 'were you running',
            after: 'down the platform?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Paint a story background',
        instruction: 'Fill in was / were + -ing to set the scene.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Soft snow',
          cue: 'fall',
          answer: 'was falling',
          after: 'outside the ryokan window.',
        },
        transformItems: [
          {
            id: '114-t4',
            before: 'Warm steam',
            cue: 'rise',
            accepted: ['was rising'],
            displayAnswer: 'was rising',
            after: 'from the hot spring pool.',
          },
          {
            id: '114-t5',
            before: 'Street lamps',
            cue: 'shine',
            accepted: ['were shining'],
            displayAnswer: 'were shining',
            after: 'on the wet Kyoto stone path.',
          },
          {
            id: '114-t6',
            before: 'Quiet jazz',
            cue: 'play',
            accepted: ['was playing'],
            displayAnswer: 'was playing',
            after: 'in the little coffee shop.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '114-own',
      cue: 'Say what you were in the middle of doing at 8 PM yesterday using was / were + -ing.',
      example: 'At 8 PM yesterday, I was eating ramen near Shibuya Station.',
      placeholder: 'At 8 PM yesterday, I was ...',
      checkRule: {
        groups: [['\\b(was|were)\\b'], ['\\b[a-z]+ing\\b']],
        minWords: 5,
        hint: 'Use was or were + an -ing verb to show what was in progress.',
        success: 'Nice scene! You put the listener right in the middle of that moment.',
      },
    },
  },

  /* =====================================================================
   * 115. Background action vs. sudden interruption
   * ===================================================================== */
  {
    id: '115',
    number: 115,
    sectionId: 8,
    stage: 3,
    title: 'Background action vs. sudden interruption',
    subtitle: 'Longer ongoing action in was / were -ing + sudden interruption after when in plain past.',
    patternPreview: 'was -ing when ...',
    coverLeft: 'assets/grammar/ch-115-a.jpg',
    coverRight: 'assets/grammar/ch-115-b.jpg',
    searchTerms:
      '115 background action vs. sudden interruption was -ing when ... 1. longer ongoing action in was / were -ing + sudden interruption after when in plain past. 2. flip freely, adding a comma if when opens the line.',
    colorKey: {
      aLabel: 'Longer action (was -ing)',
      bLabel: 'Sudden event (plain past)',
    },
    points: [
      {
        number: 1,
        title: 'Longer action (was -ing) + sudden event (when + past)',
        explain:
          'Put the longer action in was / were -ing, and use plain past after when for the sudden event.',
        image: {
          src: 'assets/grammar/ch-115-a.jpg',
          alt: 'Two surprised friends bumping into each other while crossing Shibuya Scramble',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'was crossing', tone: 'a', arrow: 'already mid-way', align: 'right' },
              { text: ' Shibuya Scramble when she ' },
              { text: 'bumped into', tone: 'b', arrow: 'sudden event', align: 'left' },
              { text: ' her roommate.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'was taking', tone: 'a', arrow: 'ongoing action', align: 'right' },
              { text: ' a shower when my phone ' },
              { text: 'rang', tone: 'b', arrow: 'cut right in', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Ongoing background meets a sudden short event',
          headers: [
            { label: 'Longer action (was / were -ing)', tone: 'a' },
            { label: 'Linker' },
            { label: 'Sudden event (plain past)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Haruka was crossing the street', tone: 'a' },
              { text: 'when' },
              { text: 'she spotted her friend.', tone: 'b' },
            ],
            [
              { text: 'We were walking to the shrine', tone: 'a' },
              { text: 'when' },
              { text: 'it started to pour.', tone: 'b' },
            ],
            [
              { text: 'Ken was tapping his Suica', tone: 'a' },
              { text: 'when' },
              { text: 'his card dropped.', tone: 'b' },
            ],
            [
              { text: 'They were eating gyoza', tone: 'a' },
              { text: 'when' },
              { text: 'the power blinked out.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Feel the difference! "I took a shower when the phone rang" sounds like you showered AFTER the call. "I was taking a shower when the phone rang" shows the call interrupted your shower.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sora ' },
              { text: 'was checking', tone: 'a' },
              { text: ' the train board when her boss ' },
              { text: 'called', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'were hiking', tone: 'a' },
              { text: ' down Mount Takao when a monkey ' },
              { text: 'ran', tone: 'b' },
              { text: ' across the path.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'was dozing', tone: 'a' },
              { text: ' on the Shinkansen when the conductor ' },
              { text: 'announced', tone: 'b' },
              { text: ' Kyoto.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How did you crack your phone screen?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'was rushing', tone: 'a' },
              { text: ' up the station stairs when it ' },
              { text: 'slipped', tone: 'b' },
              { text: ' out of my coat pocket.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Flip freely with a comma after opening When',
        explain:
          'You can start with When + plain past or While + was / were -ing. Just add a comma in the middle.',
        image: {
          src: 'assets/grammar/ch-115-b.jpg',
          alt: 'A bright rainbow arching over Tokyo Bay while travelers look up from a ferry pier',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'When the lights ' },
              { text: 'flickered', tone: 'b', arrow: 'sudden start', align: 'right' },
              { text: ', everyone ' },
              { text: 'was eating', tone: 'a', arrow: 'comma before it', align: 'left' },
              { text: ' ramen quietly.' },
            ],
          },
          {
            parts: [
              { text: 'While we ' },
              { text: 'were waiting', tone: 'a', arrow: 'while + -ing', align: 'right' },
              { text: ' for the ferry, a bright rainbow ' },
              { text: 'appeared', tone: 'b', arrow: 'sudden past', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use "while" before the longer ongoing action ("While we were waiting") and "when" before the quick event ("When the lights flickered"). In casual speech, "when" often works for both.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'When the rain ' },
              { text: 'started', tone: 'b' },
              { text: ', Maya ' },
              { text: 'was biking', tone: 'a' },
              { text: ' past Ueno Park.' },
            ],
          },
          {
            parts: [
              { text: 'While Ren ' },
              { text: 'was making', tone: 'a' },
              { text: ' coffee, the delivery driver ' },
              { text: 'rang', tone: 'b' },
              { text: ' the buzzer.' },
            ],
          },
          {
            parts: [
              { text: 'When the bell ' },
              { text: 'chimed', tone: 'b' },
              { text: ', Yuki ' },
              { text: 'was still tying', tone: 'a' },
              { text: ' her sneakers.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you see the fireworks from the balcony?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! While we ' },
              { text: 'were washing', tone: 'a' },
              { text: ' dishes, the first big burst ' },
              { text: 'lit up', tone: 'b' },
              { text: ' the sky.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put the longer background action in was / were -ing, and the sudden event in plain past.',
      'You can start with When or While and put a comma in the middle (While we were waiting, it rained).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Background action vs. sudden event',
        instruction: 'Tap the right verb form for the ongoing action or sudden event.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I was walking to the station when it suddenly',
          options: ['started', 'was starting'],
          circled: 'started',
          after: 'to rain.',
        },
        slashItems: [
          {
            id: '115-s1',
            before: 'Aoi',
            options: ['was reading', 'read', 'reads'],
            correct: 'was reading',
            after: 'on the train when she almost missed her stop.',
          },
          {
            id: '115-s2',
            before: 'We were paying at the register when Ken',
            options: ['realized', 'was realizing', 'realizes'],
            correct: 'realized',
            after: 'his wallet was at home.',
          },
          {
            id: '115-s3',
            before: 'They',
            options: ['were sitting', 'sat', 'sit'],
            correct: 'were sitting',
            after: 'at the izakaya when the chef brought out free edamame.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Start with When and add a comma',
        instruction: 'Flip each line so When opens the sentence with a comma.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'I was cooking when Sam arrived.',
          answer: 'When Sam arrived, I was cooking.',
        },
        transformItems: [
          {
            id: '115-t1',
            cue: 'Yuki was packing when the phone rang.',
            accepted: ['When the phone rang, Yuki was packing'],
            displayAnswer: 'When the phone rang, Yuki was packing.',
          },
          {
            id: '115-t2',
            cue: 'We were walking home when it started to snow.',
            accepted: ['When it started to snow, we were walking home'],
            displayAnswer: 'When it started to snow, we were walking home.',
          },
          {
            id: '115-t3',
            cue: 'Ren was biking when his chain broke.',
            accepted: ['When his chain broke, Ren was biking', "When Ren's chain broke, he was biking"],
            displayAnswer: 'When his chain broke, Ren was biking.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '115-own',
      cue: 'Tell a quick moment where one event interrupted another using was / were -ing + when.',
      example: 'I was walking out of the station when I bumped into my old teacher.',
      placeholder: 'I was ... when ...',
      checkRule: {
        groups: [['\\b(was|were)\\s+[a-z]+ing\\b'], ['\\b(when|while)\\b']],
        minWords: 6,
        hint: 'Pair was / were + -ing with when or while and a plain past interruption.',
        success: 'Awesome storytelling! The ongoing background and sudden moment snap right into focus.',
      },
    },
  },

  /* =====================================================================
   * 116. Past events focused on what was affected
   * ===================================================================== */
  {
    id: '116',
    number: 116,
    sectionId: 8,
    stage: 3,
    title: 'Past events focused on what was affected',
    subtitle: 'was / were + third form to spotlight who or what was affected in news and updates (was delayed).',
    patternPreview: 'was / were + third form',
    coverLeft: 'assets/grammar/ch-116-a.jpg',
    coverRight: 'assets/grammar/ch-116-b.jpg',
    searchTerms:
      '116 past events focused on what was affected was / were + third form 1. was / were + third form to spotlight who or what was affected in news and updates (was delayed). 2. match was vs. were and place not right after (wasn\'t hurt).',
    colorKey: {
      aLabel: 'was / were (past)',
      bLabel: 'Third form',
    },
    points: [
      {
        number: 1,
        title: 'Spotlight what was affected with was / were + third form',
        explain:
          'Put the affected thing or person first, then add was or were + the third form for past news.',
        image: {
          src: 'assets/grammar/ch-116-a.jpg',
          alt: 'Train status screen showing morning delays during a stormy Tokyo commute',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Three morning trains ' },
              { text: 'were', tone: 'a', arrow: '2+ = were', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'canceled', tone: 'b', arrow: 'third form', align: 'left' },
              { text: ' after the bridge was checked.' },
            ],
          },
          {
            parts: [
              { text: 'Our Kyoto express ' },
              { text: 'was', tone: 'a', arrow: 'one = was', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'delayed', tone: 'b', arrow: 'third form', align: 'left' },
              { text: ' by heavy rain.' },
            ],
          },
        ],
        build: {
          caption: 'Affected thing first + was / were + third form',
          headers: [
            { label: 'What was affected' },
            { label: 'was / were', tone: 'a' },
            { label: 'Third form', tone: 'b' },
          ],
          rows: [
            [
              { text: 'The Chuo Line' },
              { text: 'was', tone: 'a' },
              { text: 'delayed for twenty minutes.', tone: 'b' },
            ],
            [
              { text: 'Three morning trains' },
              { text: 'were', tone: 'a' },
              { text: 'canceled during the storm.', tone: 'b' },
            ],
            [
              { text: 'My lost wallet' },
              { text: 'was', tone: 'a' },
              { text: 'turned in at the box.', tone: 'b' },
            ],
            [
              { text: 'Nobody' },
              { text: 'was', tone: 'a' },
              { text: 'hurt in the slide.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Do not use plain active verbs when a thing was affected! Say "My bike was stolen" and "The train was delayed," never "My bike stole" or "The train delayed."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'That old wooden shrine ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'built', tone: 'b' },
              { text: ' over four hundred years ago.' },
            ],
          },
          {
            parts: [
              { text: 'Two station exits ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'closed', tone: 'b' },
              { text: ' briefly for track repairs.' },
            ],
          },
          {
            parts: [
              { text: 'Ken\'s lost Suica ' },
              { text: 'was', tone: 'a' },
              { text: ' ' },
              { text: 'found', tone: 'b' },
              { text: ' near platform four.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did the ferry trip to Enoshima stop early?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The afternoon boats ' },
              { text: 'were', tone: 'a' },
              { text: ' ' },
              { text: 'canceled', tone: 'b' },
              { text: ' because of high waves.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Match was vs. were and add not (wasn't / weren't)",
        explain:
          'Use was for one thing and were for two or more. Put not right after was or were for negatives.',
        image: {
          src: 'assets/grammar/ch-116-b.jpg',
          alt: 'Traditional red shrine gate standing untouched in sunny morning air after a storm',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Thankfully, Yuki ' },
              { text: "wasn't", tone: 'a', arrow: 'was + not', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'hurt', tone: 'b', arrow: 'third form', align: 'left' },
              { text: ' when her bike slipped.' },
            ],
          },
          {
            parts: [
              { text: 'The temple gates ' },
              { text: "weren't", tone: 'a', arrow: 'were + not', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'damaged', tone: 'b', arrow: 'third form', align: 'left' },
              { text: ' in the typhoon.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In casual speech, people often swap "was" for "got" for sudden bad news ("My bike got stolen," "Our train got delayed"). Keep "was / were" for official updates.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The concert ' },
              { text: "wasn't", tone: 'a' },
              { text: ' ' },
              { text: 'postponed', tone: 'b' },
              { text: '; it started right on time.' },
            ],
          },
          {
            parts: [
              { text: 'Our suitcases ' },
              { text: "weren't", tone: 'a' },
              { text: ' ' },
              { text: 'lost', tone: 'b' },
              { text: '; they came out on belt three.' },
            ],
          },
          {
            parts: [
              { text: 'Was', tone: 'a' },
              { text: ' your package ' },
              { text: 'delivered', tone: 'b' },
              { text: ' before you left for work?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Were', tone: 'a' },
              { text: ' any windows ' },
              { text: 'broken', tone: 'b' },
              { text: ' in the wind last night?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, they ' },
              { text: "weren't", tone: 'a' },
              { text: ' ' },
              { text: 'touched', tone: 'b' },
              { text: '. Just a few flowerpots tipped over.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put the affected thing first with was or were + third form for past news (Our train was delayed).',
      'Use was / wasn\'t for one thing and were / weren\'t for two or more (The gates weren\'t damaged).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Report past news on what was affected',
        instruction: 'Fill in was or were + the third form of each verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The 8:05 express',
          cue: 'delay (one)',
          answer: 'was delayed',
          after: 'by ten minutes.',
        },
        transformItems: [
          {
            id: '116-t1',
            before: 'Two outdoor concerts',
            cue: 'cancel (2+)',
            accepted: ['were canceled', 'were cancelled'],
            displayAnswer: 'were canceled',
            after: 'because of the storm.',
          },
          {
            id: '116-t2',
            before: 'My umbrella',
            cue: 'take (one)',
            accepted: ['was taken'],
            displayAnswer: 'was taken',
            after: 'by mistake at the ramen shop.',
          },
          {
            id: '116-t3',
            before: 'The bridge',
            cue: 'check (one)',
            accepted: ['was checked'],
            displayAnswer: 'was checked',
            after: 'by engineers early this morning.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Match was / were and wasn't / weren't",
        instruction: 'Tap the right past helper to match the affected thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How was the road after the rain?',
          before: 'The hiking trails',
          options: ["wasn't", "weren't"],
          circled: "weren't",
          after: 'flooded at all.',
        },
        slashItems: [
          {
            id: '116-s1',
            speakerA: 'Did your package arrive?',
            before: 'Yes! It',
            options: ['was', 'were'],
            correct: 'was',
            after: 'left in the lobby locker.',
          },
          {
            id: '116-s2',
            speakerA: 'Were any flights cut at Haneda?',
            before: 'Our Tokyo flights',
            options: ["wasn't", "weren't"],
            correct: "weren't",
            after: 'affected by the fog.',
          },
          {
            id: '116-s3',
            speakerA: 'Is Taro okay after slipping on the ice?',
            before: 'Totally fine! He',
            options: ["wasn't", "weren't"],
            correct: "wasn't",
            after: 'hurt at all.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '116-own',
      cue: 'Share a quick past update or fact using was / were + third form (like delayed, built, found, or canceled).',
      example: 'My morning train was delayed for ten minutes because of heavy rain.',
      placeholder: 'My ... was / were ...',
      checkRule: {
        groups: [['\\b(was|were|wasn\'t|weren\'t)\\b'], ['\\b[a-z]+(ed|en|wn|ht|lt|pt|nt|rt|nd|st|de|ne)\\b']],
        minWords: 5,
        hint: "Use was, were, wasn't, or weren't plus a third form (like delayed, built, found, or hurt).",
        success: 'Clear news update! Putting the affected thing first sounds super natural.',
      },
    },
  },

  /* =====================================================================
   * 117. What happened even earlier
   * ===================================================================== */
  {
    id: '117',
    number: 117,
    sectionId: 8,
    stage: 3,
    title: 'What happened even earlier',
    subtitle: 'had + third form marks which past event finished FIRST (The last train had already left).',
    patternPreview: 'had + third form',
    coverLeft: 'assets/grammar/ch-117-a.jpg',
    coverRight: 'assets/grammar/ch-117-b.jpg',
    searchTerms:
      '117 what happened even earlier had + third form 1. had + third form marks which past event finished first (the last train had already left). 2. earlier past cause with because + had. 3. skip had when simply listing chronological steps.',
    colorKey: {
      aLabel: 'Earlier event (had + 3rd form)',
      bLabel: 'Later past event',
    },
    points: [
      {
        number: 1,
        title: 'had + third form marks what finished FIRST',
        explain:
          'When two things happened in the past, use had + the third form for the one that finished earlier.',
        image: {
          src: 'assets/grammar/ch-117-a.jpg',
          alt: 'Two plates of steaming gyoza already waiting on a wooden izakaya table as a friend arrives',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'When Sam ' },
              { text: 'arrived', tone: 'b', arrow: 'later past', align: 'right' },
              { text: ' at the izakaya, Ken ' },
              { text: 'had already ordered', tone: 'a', arrow: 'finished first', align: 'left' },
              { text: ' two plates of gyoza.' },
            ],
          },
          {
            parts: [
              { text: 'By the time we ' },
              { text: 'reached', tone: 'b', arrow: 'past moment', align: 'right' },
              { text: ' Shinjuku, the last train ' },
              { text: 'had left', tone: 'a', arrow: 'already gone', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'had + third form works for every person (I, you, he, we, they)',
          headers: [
            { label: 'Later past point', tone: 'b' },
            { label: 'Even earlier event', tone: 'a' },
            { label: 'Timeline' },
          ],
          rows: [
            [
              { text: 'When Sam arrived,', tone: 'b' },
              { text: 'Ken had ordered gyoza.', tone: 'a' },
              { text: 'ordered -> arrived' },
            ],
            [
              { text: 'When we got there,', tone: 'b' },
              { text: 'the bakery had closed.', tone: 'a' },
              { text: 'closed -> got there' },
            ],
            [
              { text: 'By 9 PM,', tone: 'b' },
              { text: 'the storm had passed.', tone: 'a' },
              { text: 'passed -> 9 PM' },
            ],
            [
              { text: 'When I checked my bag,', tone: 'b' },
              { text: "I'd left my umbrella.", tone: 'a' },
              { text: 'left -> checked' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, "had" usually shrinks to "\'d" ("The train\'d already left," "She\'d forgotten her card"). Notice the third form right after "\'d" tells you it means "had," not "would."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'By the time Aoi ' },
              { text: 'woke up', tone: 'b' },
              { text: ', the morning snow ' },
              { text: 'had melted', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'When we ' },
              { text: 'got', tone: 'b' },
              { text: ' to the cinema in Shibuya, the previews ' },
              { text: 'had already started', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'looked', tone: 'b' },
              { text: ' at the empty plate; the cat ' },
              { text: 'had eaten', tone: 'a' },
              { text: ' his grilled fish!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you get a slice of that melon bread at noon?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No! By the time I ' },
              { text: 'walked in', tone: 'b' },
              { text: ', they ' },
              { text: 'had sold out', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Earlier past cause with because + had',
        explain:
          'Use because + had + third form to explain a past result using what happened before it.',
        image: {
          src: 'assets/grammar/ch-117-b.jpg',
          alt: 'A commuter patting her pockets outside a Tokyo train ticket gate after forgetting her Suica card',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: "couldn't", tone: 'b', arrow: 'later problem', align: 'right' },
              { text: ' tap through the gate because she ' },
              { text: 'had left', tone: 'a', arrow: 'earlier cause', align: 'left' },
              { text: ' her Suica at home.' },
            ],
          },
          {
            parts: [
              { text: 'The ramen shop ' },
              { text: 'was', tone: 'b', arrow: 'past result', align: 'right' },
              { text: ' closed early because the broth ' },
              { text: 'had sold out', tone: 'a', arrow: 'happened earlier', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Maya ' },
              { text: 'was', tone: 'b' },
              { text: ' tired on Monday because she ' },
              { text: "hadn't slept", tone: 'a' },
              { text: ' well on the night bus.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'knew', tone: 'b' },
              { text: ' the shortcut to the shrine because he ' },
              { text: 'had visited', tone: 'a' },
              { text: ' Nara twice before.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'took', tone: 'b' },
              { text: ' the local train because we ' },
              { text: 'had missed', tone: 'a' },
              { text: ' the express by two minutes.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did Haruka skip dinner last night?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She ' },
              { text: "wasn't", tone: 'b' },
              { text: ' hungry because she ' },
              { text: 'had eaten', tone: 'a' },
              { text: ' a late curry lunch at four.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Skip had when simply listing steps in order',
        explain:
          'When you tell events in plain 1-2-3 order, stick to plain past. Save had for flashbacks.',
        heroes: [
          {
            parts: [
              { text: 'First I ' },
              { text: 'tapped', tone: 'b', arrow: 'step 1 (past)', align: 'right' },
              { text: ' my card, then I ' },
              { text: 'ran', tone: 'b', arrow: 'step 2 (past)', align: 'left' },
              { text: ' down the stairs.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'ate', tone: 'b', arrow: 'single past fact', align: 'right' },
              { text: ' fresh sushi near Tsukiji ' },
              { text: 'yesterday', tone: 'b', arrow: 'no had needed', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Do not use "had" for one single past fact ("I ate sushi yesterday," NEVER "I had eaten sushi yesterday"). Only use "had" when you jump back earlier than another past moment.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'In order: Taro ' },
              { text: 'locked', tone: 'b' },
              { text: ' the door, ' },
              { text: 'grabbed', tone: 'b' },
              { text: ' his umbrella, and ' },
              { text: 'walked', tone: 'b' },
              { text: ' to the station.' },
            ],
          },
          {
            parts: [
              { text: 'Flashback: Taro ' },
              { text: 'reached', tone: 'b' },
              { text: ' the station and realized he ' },
              { text: "hadn't locked", tone: 'a' },
              { text: ' the balcony.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What did you do right after work?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'stopped', tone: 'b' },
              { text: ' by the grocery store, ' },
              { text: 'picked up', tone: 'b' },
              { text: ' ramen, and ' },
              { text: 'went', tone: 'b' },
              { text: ' straight home.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use had + third form to show which past event finished first (The last train had already left).',
      'Pair because + had + third form to explain a past result from an earlier cause.',
      'Skip had for plain 1-2-3 steps or single past facts; save it for flashbacks.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Mark which event finished first',
        instruction: 'Fill in had + third form for the earlier past event.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'When I reached the gate, the train',
          cue: 'already / leave',
          answer: 'had already left',
          after: '.',
        },
        transformItems: [
          {
            id: '117-t1',
            before: 'When Mina arrived at the party, everyone',
            cue: 'already / eat',
            accepted: ['had already eaten'],
            displayAnswer: 'had already eaten',
            after: 'the cake.',
          },
          {
            id: '117-t2',
            before: 'By the time we got to the bakery, the curry bread',
            cue: 'sell out',
            accepted: ['had sold out'],
            displayAnswer: 'had sold out',
            after: '.',
          },
          {
            id: '117-t3',
            before: 'When Ken opened the window, the rain',
            cue: 'stop',
            accepted: ['had stopped'],
            displayAnswer: 'had stopped',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Explain an earlier cause with because + had',
        instruction: 'Tap the right verb form for each earlier cause.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I missed the bus because I',
          options: ['had forgotten', 'forget'],
          circled: 'had forgotten',
          after: 'my keys upstairs.',
        },
        slashItems: [
          {
            id: '117-s1',
            before: 'Sora knew every Kyoto street because she',
            options: ['had lived', 'lives', 'living'],
            correct: 'had lived',
            after: 'there in college.',
          },
          {
            id: '117-s2',
            before: 'Sam was starving because he',
            options: ["hadn't eaten", "doesn't eat", "won't eat"],
            correct: "hadn't eaten",
            after: 'since breakfast.',
          },
          {
            id: '117-s3',
            before: 'The park bench was wet because it',
            options: ['had rained', 'rains', 'will rain'],
            correct: 'had rained',
            after: 'earlier that morning.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Plain past order vs. flashback had',
        instruction: 'Tap plain past for simple steps, or had for a jump backward.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yesterday I',
          options: ['bought', 'had bought'],
          circled: 'bought',
          after: 'a warm scarf in Ginza.',
        },
        slashItems: [
          {
            id: '117-s4',
            before: 'First Yuki unpacked her bag, and then she',
            options: ['took', 'had taken'],
            correct: 'took',
            after: 'a long bath.',
          },
          {
            id: '117-s5',
            before: 'At the cafe register, Ren noticed he',
            options: ['had left', 'leaves'],
            correct: 'had left',
            after: 'his wallet on his desk.',
          },
          {
            id: '117-s6',
            before: 'Last Sunday we',
            options: ['visited', 'had visited'],
            correct: 'visited',
            after: 'Sensoji Temple with Maya.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '117-own',
      cue: 'Write a quick flashback sentence using When / By the time / because + had + third form.',
      example: 'When I got to the station, the express train had already left.',
      placeholder: 'When I ..., ... had ...',
      checkRule: {
        groups: [['\\b(had|hadn\'t|\'d)\\b'], ['\\b(when|by the time|because|before|after)\\b']],
        minWords: 6,
        hint: 'Pair a past moment (When / By the time / because) with had + third form for what finished first.',
        success: 'Crystal clear timeline! Your flashback jumps back cleanly.',
      },
    },
  },

  /* =====================================================================
   * 118. Talking about first times
   * ===================================================================== */
  {
    id: '118',
    number: 118,
    sectionId: 8,
    stage: 3,
    title: 'Talking about first times',
    subtitle: 'First time now uses have / has never ... before; first time in the past uses had never ... before.',
    patternPreview: 'never ... before, first time ... ever',
    coverLeft: 'assets/grammar/ch-118-a.jpg',
    coverRight: 'assets/grammar/ch-118-b.jpg',
    searchTerms:
      '118 talking about first times never ... before, first time ... ever 1. first time now: have / has never ... before or it\'s the first time ... have / has ever .... 2. first time in the past: had never ... before or it was the first time ... had ever .... 3. place never / ever right after have / has / had.',
    colorKey: {
      aLabel: 'First time now (have / has)',
      bLabel: 'First time in past (had)',
    },
    points: [
      {
        number: 1,
        title: "First time NOW: have / has never ... before",
        explain:
          "For something new right now, use have / has never + third form + before, or It's the first time ... have ever.",
        image: {
          src: 'assets/grammar/ch-118-a.jpg',
          alt: 'Friends smiling over a sizzling griddle of monjayaki at a Tsukishima restaurant in Tokyo',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "It's the first time", tone: 'a', arrow: 'happening now', align: 'center', pos: 'top' },
              { text: ' I' },
              { text: "'ve ever tried", tone: 'a', arrow: 'have + ever', align: 'left' },
              { text: ' monjayaki in Tsukishima!' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'has never', tone: 'a', arrow: 'has + never', align: 'right' },
              { text: ' ridden a bullet train ' },
              { text: 'before', tone: 'a', arrow: 'end with before', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Match It is -> have / has, and It was -> had',
          headers: [
            { label: 'When?' },
            { label: 'never ... before' },
            { label: 'the first time ... ever' },
          ],
          rows: [
            [
              { text: 'Now (I / you / we)' },
              { text: "I've never tried it before.", tone: 'a' },
              { text: "It's the first time I've ever tried it.", tone: 'a' },
            ],
            [
              { text: 'Now (he / she)' },
              { text: 'She has never seen snow before.', tone: 'a' },
              { text: "It's the first time she's ever seen snow.", tone: 'a' },
            ],
            [
              { text: 'Past story' },
              { text: 'She had never seen Fuji before.', tone: 'b' },
              { text: 'It was the first time she had ever seen Fuji.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Avoid saying "It\'s my first time to eat monjayaki." Native English uses "It\'s the first time I\'ve ever tried monjayaki" or "I\'ve never tried monjayaki before."',
        },
        moreExamples: [
          {
            parts: [
              { text: "I've never", tone: 'a' },
              { text: ' tasted yuzu pepper ramen ' },
              { text: 'before', tone: 'a' },
              { text: ', and it is delicious!' },
            ],
          },
          {
            parts: [
              { text: "It's the first time", tone: 'a' },
              { text: ' Haruka ' },
              { text: 'has ever hosted', tone: 'a' },
              { text: ' friends in her new apartment.' },
            ],
          },
          {
            parts: [
              { text: "We've never", tone: 'a' },
              { text: ' stayed in a capsule hotel ' },
              { text: 'before', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How do you like this hot spring in Hakone?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I love it! ' },
              { text: "It's the first time I've ever soaked", tone: 'a' },
              { text: ' in an outdoor bath.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'First time in the PAST: had never ... before',
        explain:
          'In a past story, swap have or has for had: had never ... before or had ever.',
        image: {
          src: 'assets/grammar/ch-118-b.jpg',
          alt: 'Snow-capped Mount Fuji viewed clearly from a Shinkansen bullet train window',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Aoi was thrilled on the Shinkansen because she ' },
              { text: 'had never', tone: 'b', arrow: 'had + never', align: 'center', pos: 'top' },
              { text: ' seen Mount Fuji so clearly ' },
              { text: 'before', tone: 'b', arrow: 'up to that past', align: 'right' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'It was the first time', tone: 'b', arrow: 'past story', align: 'center', pos: 'top' },
              { text: ' Ken ' },
              { text: 'had ever visited', tone: 'b', arrow: 'past had ever', align: 'left' },
              { text: ' Hokkaido in winter.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Maya ' },
              { text: 'had never', tone: 'b' },
              { text: ' watched sumo live ' },
              { text: 'before', tone: 'b' },
              { text: ', so she cheered at every match.' },
            ],
          },
          {
            parts: [
              { text: 'It was the first time', tone: 'b' },
              { text: ' we ' },
              { text: 'had ever seen', tone: 'b' },
              { text: ' fireflies along the Kyoto canal.' },
            ],
          },
          {
            parts: [
              { text: 'Ren was nervous because he ' },
              { text: 'had never', tone: 'b' },
              { text: ' given a pitch in English ' },
              { text: 'before', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did Sam look so amazed at Shibuya Crossing last night?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He ' },
              { text: 'had never seen', tone: 'b' },
              { text: ' so many people cross at once ' },
              { text: 'before', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Place never / ever right after have / has / had',
        explain:
          'Tuck never or ever right between have / has / had and the third form.',
        heroes: [
          {
            parts: [
              { text: 'I' },
              { text: "'ve", tone: 'a', arrow: 'helper first', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'never', tone: 'a', arrow: 'right after have', align: 'right' },
              { text: ' tasted fresh yuzu honey like this before.' },
            ],
          },
          {
            parts: [
              { text: 'She ' },
              { text: 'had', tone: 'b', arrow: 'past helper', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'never', tone: 'b', arrow: 'right after had', align: 'right' },
              { text: ' stayed at a traditional ryokan before.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "It's the first time we" },
              { text: "'ve ever", tone: 'a' },
              { text: ' hiked Mount Takao at sunrise.' },
            ],
          },
          {
            parts: [
              { text: 'It was the first time Yuki ' },
              { text: 'had ever', tone: 'b' },
              { text: ' baked sourdough bread from scratch.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you been to Kanazawa before?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, I' },
              { text: "'ve never", tone: 'a' },
              { text: ' visited Ishikawa ' },
              { text: 'before', tone: 'a' },
              { text: '. I cannot wait!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'For a first time now, say have/has never ... before, or It\'s the first time I\'ve ever...',
      'In a past story, swap have / has for had (She had never seen Mount Fuji before).',
      'Tuck never or ever right between have / has / had and the third form.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Talk about a first time right now',
        instruction: "Rewrite each line with It's the first time + have / has ever + third form.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'I / try / monjayaki',
          answer: "It's the first time I've ever tried monjayaki.",
        },
        transformItems: [
          {
            id: '118-t1',
            cue: 'I / ride / the Shinkansen',
            accepted: [
              "It's the first time I've ever ridden the Shinkansen",
              'It is the first time I have ever ridden the Shinkansen',
              "It's the first time I have ever ridden the Shinkansen",
            ],
            displayAnswer: "It's the first time I've ever ridden the Shinkansen.",
          },
          {
            id: '118-t2',
            cue: 'Sam / eat / natto',
            accepted: [
              "It's the first time Sam has ever eaten natto",
              "It's the first time Sam's ever eaten natto",
              'It is the first time Sam has ever eaten natto',
            ],
            displayAnswer: "It's the first time Sam has ever eaten natto.",
          },
          {
            id: '118-t3',
            cue: 'we / visit / Okinawa',
            accepted: [
              "It's the first time we've ever visited Okinawa",
              'It is the first time we have ever visited Okinawa',
              "It's the first time we have ever visited Okinawa",
            ],
            displayAnswer: "It's the first time we've ever visited Okinawa.",
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Now (have / has) vs. Past story (had)',
        instruction: 'Tap have / has for now, or had for a past story.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki was excited yesterday because she',
          options: ['had never', 'has never'],
          circled: 'had never',
          after: 'seen cherry blossoms at night before.',
        },
        slashItems: [
          {
            id: '118-s1',
            before: "Whoa, this curry is rich! I",
            options: ["'ve never", 'had never'],
            correct: "'ve never",
            after: 'had soup curry like this before.',
          },
          {
            id: '118-s2',
            before: 'It was the first time Ken',
            options: ['had ever', 'has ever'],
            correct: 'had ever',
            after: 'driven on snow in Sapporo.',
          },
          {
            id: '118-s3',
            before: 'Look at that view! It is the first time Maya',
            options: ['has ever', 'had ever'],
            correct: 'has ever',
            after: 'stood at the top of Tokyo Tower.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Place never right after have / has / had',
        instruction: 'Complete each line with the right word order.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Aoi was thrilled because she',
          cue: 'never / see / Fuji',
          answer: 'had never seen Fuji',
          after: 'so clearly before.',
        },
        transformItems: [
          {
            id: '118-t4',
            before: 'Right now I',
            cue: 'never / try / matcha soba',
            accepted: ["have never tried matcha soba", "'ve never tried matcha soba"],
            displayAnswer: "have never tried matcha soba",
            after: 'before.',
          },
          {
            id: '118-t5',
            before: 'Last winter, Taro',
            cue: 'never / ski',
            accepted: ['had never skied'],
            displayAnswer: 'had never skied',
            after: 'in Hokkaido before.',
          },
          {
            id: '118-t6',
            before: 'Before last Friday, we',
            cue: 'never / meet',
            accepted: ['had never met'],
            displayAnswer: 'had never met',
            after: 'the Osaka team in person.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '118-own',
      cue: "Share a memorable first time using It's / It was the first time ... ever ... or never ... before.",
      example: "It's the first time I've ever made homemade ramen broth from scratch.",
      placeholder: "It's the first time I've ever ... / I had never ... before.",
      checkRule: {
        groups: [['\\b(first time|never)\\b'], ["\\b(have|has|had|'ve|'s|'d)\\b"]],
        minWords: 6,
        hint: "Use have / has / had with never ... before or the first time ... ever.",
        success: 'Natural and lively! Much smoother than saying "my first time to...".',
      },
    },
  },

  /* =====================================================================
   * 119. Putting a full story in time order
   * ===================================================================== */
  {
    id: '119',
    number: 119,
    sectionId: 8,
    stage: 3,
    title: 'Putting a full story in time order',
    subtitle: 'Blend was -ing (scene), plain past (main steps), and had done (backstory).',
    patternPreview: 'blending all 3 lenses + time linkers',
    coverLeft: 'assets/grammar/ch-119-a.jpg',
    coverRight: 'assets/grammar/ch-119-b.jpg',
    searchTerms:
      '119 putting a full story in time order blending all 3 lenses + time linkers 1. blend was -ing (scene), plain past (main steps), and had done (backstory). 2. link simultaneous moments (just as / at the very moment) and next steps (afterward). 3. point back (earlier / not long before + had).',
    colorKey: {
      aLabel: 'Scene / backstory (was -ing / had)',
      bLabel: 'Main action & time linkers',
    },
    points: [
      {
        number: 1,
        title: 'Blend three past lenses in one smooth story',
        explain:
          'Use was -ing to set the scene, plain past for the main moments, and had + third form for backstory.',
        image: {
          src: 'assets/grammar/ch-119-a.jpg',
          alt: 'A romantic proposal under glowing pink Kyoto cherry blossoms as people take photos nearby',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'People ' },
              { text: 'were taking', tone: 'a', arrow: 'scene in progress', align: 'right' },
              { text: ' photos under the Kyoto blossoms just as Ren ' },
              { text: 'proposed', tone: 'b', arrow: 'main moment', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'He ' },
              { text: 'had picked out', tone: 'a', arrow: 'earlier backstory', align: 'right' },
              { text: ' the ring in Ginza ' },
              { text: 'months earlier', tone: 'b', arrow: 'points back', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Three story lenses working together',
          headers: [
            { label: 'Story job' },
            { label: 'Verb lens', tone: 'a' },
            { label: 'Best time linkers', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Scene / mood' },
              { text: 'was / were + -ing', tone: 'a' },
              { text: 'while, just as', tone: 'b' },
            ],
            [
              { text: 'Main action' },
              { text: 'plain past', tone: 'b' },
              { text: 'at that moment, afterward', tone: 'b' },
            ],
            [
              { text: 'Backstory' },
              { text: 'had + third form', tone: 'a' },
              { text: 'earlier, not long before', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Snow ' },
              { text: 'was drifting', tone: 'a' },
              { text: ' over Sapporo when we ' },
              { text: 'stepped', tone: 'b' },
              { text: ' out; our friends ' },
              { text: 'had booked', tone: 'a' },
              { text: ' a warm soup-curry booth.' },
            ],
          },
          {
            parts: [
              { text: 'The cafe ' },
              { text: 'was buzzing', tone: 'a' },
              { text: ' when Yuki ' },
              { text: 'walked in', tone: 'b' },
              { text: ', so she ' },
              { text: 'was', tone: 'b' },
              { text: ' glad she ' },
              { text: 'had reserved', tone: 'a' },
              { text: ' a table.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How did the surprise party for Hana go?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'We ' },
              { text: 'were hiding', tone: 'a' },
              { text: ' behind the counter when she ' },
              { text: 'opened', tone: 'b' },
              { text: ' the door. Ken ' },
              { text: 'had baked', tone: 'a' },
              { text: ' her favorite cake!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Link same-time moments and next steps',
        explain:
          'Use just as or at the very moment for exact timing, and afterward for what came next.',
        image: {
          src: 'assets/grammar/ch-119-b.jpg',
          alt: 'Bright summer fireworks exploding above a ferry gliding across Tokyo Bay at night',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Just as', tone: 'b', arrow: 'exact same second', align: 'right' },
              { text: ' the ferry left the pier, the fireworks ' },
              { text: 'lit up', tone: 'b', arrow: 'main past step', align: 'right' },
              { text: ' Tokyo Bay.' },
            ],
          },
          {
            parts: [
              { text: 'We watched the lanterns float down the river; ' },
              { text: 'afterward', tone: 'b', arrow: 'next step', align: 'left' },
              { text: ', we grabbed hot udon.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'At the very moment', tone: 'b' },
              { text: ' the doors slid shut, Taro ' },
              { text: 'realized', tone: 'b' },
              { text: ' he was on the express.' },
            ],
          },
          {
            parts: [
              { text: 'Just as', tone: 'b' },
              { text: ' we stepped under the shrine roof, the rain ' },
              { text: 'poured', tone: 'b' },
              { text: ' down.' },
            ],
          },
          {
            parts: [
              { text: 'We finished our presentation at four; ' },
              { text: 'afterward', tone: 'b' },
              { text: ', the whole team ' },
              { text: 'celebrated', tone: 'b' },
              { text: ' in Ebisu.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you catch the sunset from Enoshima?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'Just as', tone: 'b' },
              { text: ' we reached the cliff, the clouds cleared; ' },
              { text: 'afterward', tone: 'b' },
              { text: ', we ate fresh seafood.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Point back cleanly with earlier and not long before',
        explain:
          'Pair earlier or not long before with had + third form to weave in backstory smoothly.',
        heroes: [
          {
            parts: [
              { text: 'Mina recognized the song because she ' },
              { text: 'had heard', tone: 'a', arrow: 'had + 3rd form', align: 'center', pos: 'top' },
              { text: ' it in a cafe ' },
              { text: 'not long before', tone: 'b', arrow: 'points earlier', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The streets were quiet; a brief shower ' },
              { text: 'had passed', tone: 'a', arrow: 'backstory lens', align: 'center', pos: 'top' },
              { text: ' through ' },
              { text: 'an hour earlier', tone: 'b', arrow: 'time pointer', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Match each time linker to its lens instead of chaining every line with "and then... and then...". Use "just as" for same-second timing, "afterward" for the next step, and "earlier" + "had" for backstory.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sam spotted a familiar face; he ' },
              { text: 'had met', tone: 'a' },
              { text: ' the barista at a language meetup ' },
              { text: 'weeks earlier', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The alley smelled like sweet butter because the baker ' },
              { text: 'had pulled', tone: 'a' },
              { text: ' out fresh croissants ' },
              { text: 'not long before', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How did you find that hidden jazz bar in Golden Gai?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A coworker ' },
              { text: 'had drawn', tone: 'a' },
              { text: ' me a little map ' },
              { text: 'the night before', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Blend was -ing (scene), plain past (main action), and had + third form (backstory) in one story.',
      'Use just as for same-second moments and afterward for the next step.',
      'Pair earlier or not long before with had + third form to weave in backstory cleanly.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the right story lens',
        instruction: 'Tap was -ing (scene), plain past (main step), or had (backstory).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Lanterns',
          options: ['were glowing', 'had glowed'],
          circled: 'were glowing',
          after: 'above the street when the parade started.',
        },
        slashItems: [
          {
            id: '119-s1',
            before: 'The crowd cheered when the first firework',
            options: ['burst', 'was bursting', 'had burst'],
            correct: 'burst',
            after: 'over the Sumida River.',
          },
          {
            id: '119-s2',
            before: 'Aoi smiled because she',
            options: ['had practiced', 'was practicing', 'practices'],
            correct: 'had practiced',
            after: 'her speech all week.',
          },
          {
            id: '119-s3',
            before: 'Commuters',
            options: ['were hurrying', 'hurry', 'had hurried'],
            correct: 'were hurrying',
            after: 'home when the typhoon alert sounded.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Choose the right time linker',
        instruction: 'Tap just as (same moment) or afterward (next step).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Just as', 'Afterward'],
          circled: 'Just as',
          after: 'we stepped onto the platform, the train pulled in.',
        },
        slashItems: [
          {
            id: '119-s4',
            before: 'We toured the Osaka Castle museum;',
            options: ['afterward', 'just as'],
            correct: 'afterward',
            after: ', we stopped for takoyaki.',
          },
          {
            id: '119-s5',
            before: '',
            options: ['Just as', 'Afterward'],
            correct: 'Just as',
            after: 'Ken opened his umbrella, the sun came back out.',
          },
          {
            id: '119-s6',
            before: 'The live jazz set wrapped up at ten;',
            options: ['afterward', 'just as'],
            correct: 'afterward',
            after: ', we walked to the station.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Weave in backstory with earlier / not long before',
        instruction: 'Fill in had + third form to match the backward time linker.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The snow was deep because a storm',
          cue: 'hit',
          answer: 'had hit',
          after: 'hours earlier.',
        },
        transformItems: [
          {
            id: '119-t1',
            before: 'Ren knew the cafe owner because they',
            cue: 'meet',
            accepted: ['had met'],
            displayAnswer: 'had met',
            after: 'a month earlier.',
          },
          {
            id: '119-t2',
            before: 'The kitchen smelled like ginger because Yuki',
            cue: 'cook',
            accepted: ['had cooked'],
            displayAnswer: 'had cooked',
            after: 'not long before.',
          },
          {
            id: '119-t3',
            before: 'The seats were warm because the train',
            cue: 'leave',
            accepted: ['had left'],
            displayAnswer: 'had left',
            after: 'the depot only minutes earlier.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '119-own',
      cue: 'Write a mini 1-to-2 sentence story blending two lenses (like was -ing + plain past, or plain past + had done).',
      example: 'Rain was falling just as we reached the shrine, and we were glad we had packed umbrellas earlier.',
      placeholder: 'Just as / While ..., ... had ...',
      checkRule: {
        groups: [['\\b(was|were|had|just as|afterward|earlier)\\b'], ['\\b(when|just as|because|afterward|earlier|before|while)\\b']],
        minWords: 8,
        hint: 'Blend a time linker (just as, afterward, earlier, when) with was -ing, plain past, or had.',
        success: 'Movie-grade storytelling! All the pieces click into crisp time order.',
      },
    },
  },

  /* =====================================================================
   * 120. Passing on what someone said
   * ===================================================================== */
  {
    id: '120',
    number: 120,
    sectionId: 8,
    stage: 3,
    title: 'Passing on what someone said',
    subtitle: 'Step present verbs back (feel -> felt, am -> was, will -> would, can -> could).',
    patternPreview: 'tense step-back + negative shifts',
    coverLeft: 'assets/grammar/ch-120-a.jpg',
    coverRight: 'assets/grammar/ch-120-b.jpg',
    searchTerms:
      '120 passing on what someone said tense step-back + negative shifts 1. step present verbs back (feel -> felt, am -> was, will -> would, can -> could). 2. shift only the negative helper back (don\'t -> didn\'t, can\'t -> couldn\'t, won\'t -> wouldn\'t), keeping main verb plain. 3. past quotes stay past or step to had + done.',
    colorKey: {
      aLabel: 'Original quote',
      bLabel: 'Reported step-back',
    },
    points: [
      {
        number: 1,
        title: 'Step present verbs back one notch',
        explain:
          'When you pass on what someone said earlier, step their present verbs back into the past.',
        image: {
          src: 'assets/grammar/ch-120-a.jpg',
          alt: 'Coworkers chatting at a Tokyo cafe while passing on a message from a friend on a phone',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: '"I ' },
              { text: 'feel', tone: 'a', arrow: 'original present', align: 'right' },
              { text: ' dizzy." -> Mina said she ' },
              { text: 'felt', tone: 'b', arrow: 'stepped back', align: 'left' },
              { text: ' dizzy.' },
            ],
          },
          {
            parts: [
              { text: '"I ' },
              { text: 'will', tone: 'a', arrow: 'will -> would', align: 'right' },
              { text: ' text later." -> She said she ' },
              { text: 'would', tone: 'b', arrow: 'stepped back', align: 'left' },
              { text: ' text us later.' },
            ],
          },
        ],
        build: {
          caption: 'Quick verb step-back chart',
          headers: [
            { label: 'Original words', tone: 'a' },
            { label: 'Reported words', tone: 'b' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'am / is / are', tone: 'a' },
              { text: 'was / were', tone: 'b' },
              { text: 'He said he was ready.' },
            ],
            [
              { text: 'live / feel', tone: 'a' },
              { text: 'lived / felt', tone: 'b' },
              { text: 'She said she felt fine.' },
            ],
            [
              { text: 'can / will', tone: 'a' },
              { text: 'could / would', tone: 'b' },
              { text: "He said he'd join us." },
            ],
            [
              { text: "don't / can't / won't", tone: 'a' },
              { text: "didn't / couldn't / wouldn't", tone: 'b' },
              { text: "She said she couldn't go." },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, people often skip the step-back if the fact is still true right now ("She said she loves Kyoto"). Stepping back to past always sounds safe and smooth.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken said he ' },
              { text: 'was', tone: 'b' },
              { text: ' already on the Yamanote Line.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka said she ' },
              { text: 'could', tone: 'b' },
              { text: ' bring iced matcha from the shop downstairs.' },
            ],
          },
          {
            parts: [
              { text: 'Sam said he ' },
              { text: 'loved', tone: 'b' },
              { text: ' the tiny ramen counter near his hotel.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did Yuki say anything about Friday dinner?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, she said she ' },
              { text: 'would', tone: 'b' },
              { text: ' finish work at six and ' },
              { text: 'could', tone: 'b' },
              { text: ' meet us in Ebisu.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Negatives: shift ONLY the helper back',
        explain:
          "Change don't to didn't, can't to couldn't, and won't to wouldn't. Keep the main verb plain!",
        image: {
          src: 'assets/grammar/ch-120-b.jpg',
          alt: 'A friend sending a quick text message from home with a warm mug of tea',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Mina said she ' },
              { text: "couldn't", tone: 'b', arrow: "can't -> couldn't", align: 'right' },
              { text: ' join lunch because she ' },
              { text: "didn't feel", tone: 'b', arrow: 'helper + plain', align: 'left' },
              { text: ' well.' },
            ],
          },
          {
            parts: [
              { text: 'Ken said the cafe ' },
              { text: "wouldn't", tone: 'b', arrow: "won't -> wouldn't", align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'open', tone: 'b', arrow: 'keep plain verb', align: 'left' },
              { text: ' until nine.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Remember to flip person words too ("I" -> "she", "my" -> "her"), and never double-mark a negative ("she didn\'t feel well," NEVER "she didn\'t felt well").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Taro said he ' },
              { text: "didn't know", tone: 'b' },
              { text: ' the exact exit number.' },
            ],
          },
          {
            parts: [
              { text: 'Maya said she ' },
              { text: "wouldn't be", tone: 'b' },
              { text: ' back from Osaka until Sunday night.' },
            ],
          },
          {
            parts: [
              { text: 'They said they ' },
              { text: "couldn't find", tone: 'b' },
              { text: ' any open coin lockers.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is Ren joining the karaoke night?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He said he ' },
              { text: "didn't have", tone: 'b' },
              { text: ' time tonight, but he' },
              { text: "'d", tone: 'b' },
              { text: ' come next week.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Past quotes stay past or step to had + third form',
        explain:
          'When someone quoted a past event, you can keep it plain past or step it back to had + third form.',
        heroes: [
          {
            parts: [
              { text: '"I ' },
              { text: 'missed', tone: 'a', arrow: 'past quote', align: 'right' },
              { text: ' the bus." -> He said he ' },
              { text: 'had missed', tone: 'b', arrow: 'or stayed missed', align: 'left' },
              { text: ' the bus.' },
            ],
          },
          {
            parts: [
              { text: '"We ' },
              { text: 'bought', tone: 'a', arrow: 'past quote', align: 'right' },
              { text: ' tickets." -> They said they ' },
              { text: 'had bought', tone: 'b', arrow: 'stepped back', align: 'left' },
              { text: ' tickets.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Aoi said she ' },
              { text: 'had left', tone: 'b' },
              { text: ' her charger at the Kyoto hotel.' },
            ],
          },
          {
            parts: [
              { text: 'He said he ' },
              { text: 'tried', tone: 'b' },
              { text: ' the spicy miso ramen and loved it.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did Sora get our package?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! She said it ' },
              { text: 'had arrived', tone: 'b' },
              { text: ' right before noon.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'When reporting speech later, step present verbs back one notch (feel -> felt, will -> would, can -> could).',
      'In negatives, shift only the helper (didn\'t, couldn\'t, wouldn\'t) and keep the main verb plain.',
      'Past quotes can stay plain past or step back to had + third form (said he had missed it).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Step present quotes back',
        instruction: 'Report each quote by stepping the verb back one notch.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '"I am ready." -> Ken said he',
          cue: 'step back',
          answer: 'was ready',
          after: '.',
        },
        transformItems: [
          {
            id: '120-t1',
            before: '"I live in Meguro." -> Yuki said she',
            cue: 'step back',
            accepted: ['lived in Meguro'],
            displayAnswer: 'lived in Meguro',
            after: '.',
          },
          {
            id: '120-t2',
            before: '"I will bring snacks." -> Sam said he',
            cue: 'step back',
            accepted: ['would bring snacks', "'d bring snacks"],
            displayAnswer: 'would bring snacks',
            after: '.',
          },
          {
            id: '120-t3',
            before: '"I can help tomorrow." -> Haruka said she',
            cue: 'step back',
            accepted: ['could help'],
            displayAnswer: 'could help',
            after: 'the next day.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Shift negative helpers cleanly',
        instruction: 'Tap the clean negative step-back (helper past + plain verb).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '"I don\'t drink milk." -> She said she',
          options: ["didn't drink", "didn't drank"],
          circled: "didn't drink",
          after: 'milk.',
        },
        slashItems: [
          {
            id: '120-s1',
            before: '"I can\'t find my Suica." -> Ren said he',
            options: ["couldn't find", "couldn't found", "can't found"],
            correct: "couldn't find",
            after: 'his Suica.',
          },
          {
            id: '120-s2',
            before: '"We won\'t be late." -> They said they',
            options: ["wouldn't be", "won't were", "wouldn't were"],
            correct: "wouldn't be",
            after: 'late.',
          },
          {
            id: '120-s3',
            before: '"I don\'t feel well." -> Mina said she',
            options: ["didn't feel", "didn't felt", "doesn't felt"],
            correct: "didn't feel",
            after: 'well.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Report past quotes with had + third form',
        instruction: 'Step each past quote back using had + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '"I booked the hotel." -> He said he',
          cue: 'had + 3rd form',
          answer: 'had booked the hotel',
          after: '.',
        },
        transformItems: [
          {
            id: '120-t4',
            before: '"I forgot my umbrella." -> Aoi said she',
            cue: 'had + 3rd form',
            accepted: ['had forgotten her umbrella', "'d forgotten her umbrella"],
            displayAnswer: 'had forgotten her umbrella',
            after: '.',
          },
          {
            id: '120-t5',
            before: '"We saw Mount Fuji." -> They said they',
            cue: 'had + 3rd form',
            accepted: ['had seen Mount Fuji', "'d seen Mount Fuji"],
            displayAnswer: 'had seen Mount Fuji',
            after: '.',
          },
          {
            id: '120-t6',
            before: '"I ate ramen." -> Taro said he',
            cue: 'had + 3rd form',
            accepted: ['had eaten ramen', "'d eaten ramen"],
            displayAnswer: 'had eaten ramen',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '120-own',
      cue: 'Pass on something a friend or coworker told you recently using said + a stepped-back verb.',
      example: "My friend said she couldn't meet for coffee because she was busy.",
      placeholder: 'My friend said ...',
      checkRule: {
        groups: [['\\bsaid\\b'], ["\\b(was|were|had|could|couldn't|would|wouldn't|didn't|'d|[a-z]+ed)\\b"]],
        minWords: 6,
        hint: "Use said plus a stepped-back verb like was, could, wouldn't, didn't, or a past verb.",
        success: 'Smooth reporting! Your tense step-back and person flip sound natural.',
      },
    },
  },

  /* =====================================================================
   * 121. say vs. tell, and shifting time and place
   * ===================================================================== */
  {
    id: '121',
    number: 121,
    sectionId: 8,
    stage: 3,
    title: 'say vs. tell, and shifting time and place',
    subtitle: 'say / said takes NO listener (said he was busy).',
    patternPreview: 'said vs. told me, the next day',
    coverLeft: 'assets/grammar/ch-121-a.jpg',
    coverRight: 'assets/grammar/ch-121-b.jpg',
    searchTerms:
      '121 say vs. tell, and shifting time and place said vs. told me, the next day 1. say / said takes no listener (said he was busy). 2. tell / told must name a listener (told me he was busy; that optional). 3. shift pointers (here -> there, today -> that day, tomorrow -> the next day).',
    colorKey: {
      aLabel: 'said (no listener)',
      bLabel: 'told + person / shifted pointer',
    },
    points: [
      {
        number: 1,
        title: 'say / said takes NO listener right after',
        explain:
          'Go straight from said into the message (with optional that). Do not put a person right after said.',
        image: {
          src: 'assets/grammar/ch-121-a.jpg',
          alt: 'A friendly barista behind a Tokyo coffee counter smiling and sharing news',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'said', tone: 'a', arrow: 'no listener after', align: 'right' },
              { text: ' he was stuck on the Chuo Line.' },
            ],
          },
          {
            parts: [
              { text: 'The barista ' },
              { text: 'said that', tone: 'a', arrow: 'that is optional', align: 'right' },
              { text: ' the matcha rolls were still warm.' },
            ],
          },
        ],
        build: {
          caption: 'said (straight to message) vs. told + listener',
          headers: [
            { label: 'Verb' },
            { label: 'Listener?' },
            { label: 'Clean example' },
          ],
          rows: [
            [
              { text: 'said', tone: 'a' },
              { text: 'No person right after' },
              { text: 'He said (that) he was busy.', tone: 'a' },
            ],
            [
              { text: 'told', tone: 'b' },
              { text: 'MUST name a person' },
              { text: 'He told me (that) he was busy.', tone: 'b' },
            ],
            [
              { text: 'Time / place' },
              { text: 'here -> there' },
              { text: 'today -> that day', tone: 'b' },
            ],
            [
              { text: 'Next / past day' },
              { text: 'tomorrow -> the next day' },
              { text: 'yesterday -> the day before', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, people usually drop "that" after "said" and "told me" ("Ken said he was busy") so the line flows faster. Keep "that" in formal emails or longer sentences.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The conductor ' },
              { text: 'said', tone: 'a' },
              { text: ' the train would depart in two minutes.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'said that', tone: 'a' },
              { text: ' the Kyoto exhibition was worth seeing.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: 'said', tone: 'a' },
              { text: ' the rooftop bar closed at eleven.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What did the station announcement say?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It ' },
              { text: 'said', tone: 'a' },
              { text: ' platform three was temporarily closed.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'tell / told MUST name a listener',
        explain:
          'Always put a person (me, us, Yuki, them) right after tell or told, then share the message.',
        image: {
          src: 'assets/grammar/ch-121-b.jpg',
          alt: 'An apartment landlord speaking warmly with a tenant outside a Tokyo building entrance',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The landlord ' },
              { text: 'told me', tone: 'b', arrow: 'must name listener', align: 'right' },
              { text: ' the repair guy was coming ' },
              { text: 'the next day', tone: 'b', arrow: 'tomorrow -> next day', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'told Haruka', tone: 'b', arrow: 'told + person', align: 'right' },
              { text: ' she loved the new Kyoto hotel.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never say "He said me..." or "He told that..."! Always pair "told" with a listener ("told me he was busy") and keep "said" without a listener ("said he was busy").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My manager ' },
              { text: 'told us', tone: 'b' },
              { text: ' we could leave early before the typhoon.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'told Ken', tone: 'b' },
              { text: ' that the miso ramen in Sapporo was incredible.' },
            ],
          },
          {
            parts: [
              { text: 'The front desk ' },
              { text: 'told me', tone: 'b' },
              { text: ' breakfast started at 6:30.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Who let you know about the gate change?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A helpful staff member ' },
              { text: 'told me', tone: 'b' },
              { text: ' the express left from track seven.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Shift time and place pointers when reporting later',
        explain:
          'When time or place has changed, shift here -> there, today -> that day, and tomorrow -> the next day.',
        heroes: [
          {
            parts: [
              { text: '"I\'ll wait ' },
              { text: 'here', tone: 'a', arrow: 'original spot', align: 'right' },
              { text: '." -> He said he\'d wait ' },
              { text: 'there', tone: 'b', arrow: 'shifted spot', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: '"I\'m free ' },
              { text: 'today', tone: 'a', arrow: 'original day', align: 'right' },
              { text: '." -> She told me she was free ' },
              { text: 'that day', tone: 'b', arrow: 'shifted day', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The landlord told me the repair guy was coming ' },
              { text: 'the next day', tone: 'b' },
              { text: ', not ' },
              { text: 'that afternoon', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Mina said she had visited Kamakura ' },
              { text: 'the day before', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ren told us the ticket office ' },
              { text: 'there', tone: 'b' },
              { text: ' opened at eight.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wait, did the bakery say the new menu starts today?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, yesterday they told me it started ' },
              { text: 'the next day', tone: 'b' },
              { text: ', so it starts now!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use say / said with no listener right after (Ken said he was stuck on the train).',
      'Always put a listener right after tell / told (She told me the bus was late).',
      'Shift time and place words when reporting later (here -> there, today -> that day, tomorrow -> the next day).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick said or told',
        instruction: 'Tap said (no person) or told (person right after).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Aoi',
          options: ['said', 'told'],
          circled: 'said',
          after: 'the ramen shop was already full.',
        },
        slashItems: [
          {
            id: '121-s1',
            before: 'The clerk',
            options: ['said', 'told'],
            correct: 'told',
            after: 'me the last ferry left at six.',
          },
          {
            id: '121-s2',
            before: 'Ken',
            options: ['said', 'told'],
            correct: 'said',
            after: 'that he loved the new coffee roaster.',
          },
          {
            id: '121-s3',
            before: 'Our guide',
            options: ['said', 'told'],
            correct: 'told',
            after: 'us to meet by the big red lantern.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Add the listener with told',
        instruction: 'Rewrite each line using told + the listener in parentheses.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Yuki said the bus was late. (me)',
          answer: 'Yuki told me the bus was late.',
        },
        transformItems: [
          {
            id: '121-t1',
            cue: 'Sam said the sushi was fresh. (us)',
            accepted: [
              'Sam told us the sushi was fresh',
              'Sam told us that the sushi was fresh',
            ],
            displayAnswer: 'Sam told us the sushi was fresh.',
          },
          {
            id: '121-t2',
            cue: 'The landlord said the key was ready. (me)',
            accepted: [
              'The landlord told me the key was ready',
              'The landlord told me that the key was ready',
            ],
            displayAnswer: 'The landlord told me the key was ready.',
          },
          {
            id: '121-t3',
            cue: 'Haruka said she was moving. (Ken)',
            accepted: [
              'Haruka told Ken she was moving',
              'Haruka told Ken that she was moving',
            ],
            displayAnswer: 'Haruka told Ken she was moving.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Shift time and place pointers',
        instruction: 'Replace the underlined pointer for reporting later.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '"I\'ll call tomorrow." -> She told me she\'d call',
          cue: 'tomorrow -> ?',
          answer: 'the next day',
          after: '.',
        },
        transformItems: [
          {
            id: '121-t4',
            before: '"I\'m busy today." -> He said he was busy',
            cue: 'today -> ?',
            accepted: ['that day'],
            displayAnswer: 'that day',
            after: '.',
          },
          {
            id: '121-t5',
            before: '"Leave the box here." -> She told me to leave the box',
            cue: 'here -> ?',
            accepted: ['there'],
            displayAnswer: 'there',
            after: '.',
          },
          {
            id: '121-t6',
            before: '"I went yesterday." -> He said he had gone',
            cue: 'yesterday -> ?',
            accepted: ['the day before', 'the previous day'],
            displayAnswer: 'the day before',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '121-own',
      cue: 'Report a real message someone gave you using told me / told us (or said with no listener).',
      example: 'My coworker told me the cafe by the station was closed that day.',
      placeholder: '... told me ... / ... said ...',
      checkRule: {
        groups: [['\\b(told\\s+(me|us|him|her|them|[a-z]+)|said)\\b']],
        minWords: 6,
        hint: 'Use told + a listener (like told me) OR said with no listener right after it.',
        success: 'Spot on! Clean split between said and told + listener.',
      },
    },
  },

  /* =====================================================================
   * 122. Showing how someone said it
   * ===================================================================== */
  {
    id: '122',
    number: 122,
    sectionId: 8,
    stage: 3,
    title: 'Showing how someone said it',
    subtitle: 'Upgrade said with admitted, explained, added, or promised + that + past.',
    patternPreview: 'admitted, explained, suggested',
    coverLeft: 'assets/grammar/ch-122-a.jpg',
    coverRight: 'assets/grammar/ch-122-b.jpg',
    searchTerms:
      '122 showing how someone said it admitted, explained, suggested 1. upgrade said with admitted, explained, added, or promised + that + past. 2. special rule: suggested that + person + plain verb (or suggested + -ing).',
    colorKey: {
      aLabel: 'Upgraded verb + past',
      bLabel: 'suggested + plain / -ing',
    },
    points: [
      {
        number: 1,
        title: 'Upgrade said with admitted, explained, added, or promised',
        explain:
          'Swap plain said for a richer verb to show the speaker\'s tone, followed by that + stepped-back past.',
        image: {
          src: 'assets/grammar/ch-122-a.jpg',
          alt: 'Two friends checking a street map outside a small Kyoto side alley while laughing',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'admitted', tone: 'a', arrow: 'shows honesty', align: 'center', pos: 'top' },
              { text: ' that she ' },
              { text: "didn't know", tone: 'a', arrow: 'stepped-back past', align: 'left' },
              { text: ' the shortcut to the shrine.' },
            ],
          },
          {
            parts: [
              { text: 'The staff member ' },
              { text: 'explained', tone: 'a', arrow: 'gives reason', align: 'center', pos: 'top' },
              { text: ' that the express ' },
              { text: 'skipped', tone: 'a', arrow: 'past verb', align: 'left' },
              { text: ' Nakano.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the verb that matches how they spoke',
          headers: [
            { label: 'Speaker\'s tone' },
            { label: 'Upgraded verb', tone: 'a' },
            { label: 'Clean pattern' },
          ],
          rows: [
            [
              { text: 'Owning a mistake' },
              { text: 'admitted', tone: 'a' },
              { text: 'admitted that she forgot the map.' },
            ],
            [
              { text: 'Making something clear' },
              { text: 'explained', tone: 'a' },
              { text: 'explained that the gate was closed.' },
            ],
            [
              { text: 'Giving extra info' },
              { text: 'added', tone: 'a' },
              { text: 'added that lunch was free.' },
            ],
            [
              { text: 'Giving a word' },
              { text: 'promised', tone: 'a' },
              { text: 'promised that he would arrive early.' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'promised', tone: 'a' },
              { text: ' that he ' },
              { text: 'would book', tone: 'a' },
              { text: ' the Shinkansen seats by tonight.' },
            ],
          },
          {
            parts: [
              { text: 'The guide ' },
              { text: 'added', tone: 'a' },
              { text: ' that the garden ' },
              { text: 'lit up', tone: 'a' },
              { text: ' after sunset.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: 'explained', tone: 'a' },
              { text: ' that her train ' },
              { text: 'had stopped', tone: 'a' },
              { text: ' for a signal check.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did Ren say why he was late for the pitch?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, he ' },
              { text: 'admitted', tone: 'a' },
              { text: ' that he ' },
              { text: 'had slept', tone: 'a' },
              { text: ' through his first alarm!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Special rule: suggested that + plain verb (or -ing)',
        explain:
          'After suggested, use that + person + a plain verb, OR go straight into -ing. Never use "person + to."',
        image: {
          src: 'assets/grammar/ch-122-b.jpg',
          alt: 'Friends stepping happily into a glowing neighborhood ramen shop on a cool evening',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Sam ' },
              { text: 'suggested', tone: 'b', arrow: 'no "us to"', align: 'center', pos: 'top' },
              { text: ' that we ' },
              { text: 'grab', tone: 'b', arrow: 'plain verb here', align: 'left' },
              { text: ' ramen instead.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'suggested', tone: 'b', arrow: 'or use -ing', align: 'right' },
              { text: ' ' },
              { text: 'grabbing', tone: 'b', arrow: 'verb + -ing', align: 'center', pos: 'top' },
              { text: ' ramen near the station instead.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Classic trap: NEVER say "suggested me to go." Say "suggested going" (most natural in speech) or "suggested that we go," keeping the plain verb even after "he" or "she" because it is an idea, not a fact yet.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'suggested', tone: 'b' },
              { text: ' that Ken ' },
              { text: 'take', tone: 'b' },
              { text: ' the earlier airport bus.' },
            ],
          },
          {
            parts: [
              { text: 'Our waiter ' },
              { text: 'suggested', tone: 'b' },
              { text: ' ' },
              { text: 'ordering', tone: 'b' },
              { text: ' the seasonal yuzu soba.' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: 'suggested', tone: 'b' },
              { text: ' that we ' },
              { text: 'meet', tone: 'b' },
              { text: ' outside the east exit at noon.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Whose idea was this cozy tea shop?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yuki ' },
              { text: 'suggested coming', tone: 'b' },
              { text: ' here after the museum closed.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Swap plain said for admitted, explained, added, or promised + that + past to show tone.',
      'After suggested, use -ing (suggested grabbing ramen) or that + plain verb, never person + to.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the verb that fits the tone',
        instruction: 'Tap admitted, explained, added, or promised to match each line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Taro',
          options: ['promised', 'admitted'],
          circled: 'promised',
          after: 'that he would send the notes before lunch.',
        },
        slashItems: [
          {
            id: '122-s1',
            before: 'The station clerk',
            options: ['explained', 'admitted', 'promised'],
            correct: 'explained',
            after: 'that the express only stopped at major hubs.',
          },
          {
            id: '122-s2',
            before: 'Ken laughed and',
            options: ['admitted', 'promised', 'explained'],
            correct: 'admitted',
            after: 'that he had never cooked curry from scratch.',
          },
          {
            id: '122-s3',
            before: 'The host smiled and',
            options: ['added', 'admitted'],
            correct: 'added',
            after: 'that green tea refills were free.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build clean suggested lines',
        instruction: 'Rewrite each idea using suggested + -ing OR suggested that we + plain verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Sam: "Let\'s grab ramen." (suggested + -ing)',
          answer: 'Sam suggested grabbing ramen.',
        },
        transformItems: [
          {
            id: '122-t1',
            cue: 'Yuki: "Let\'s take the express." (suggested + -ing)',
            accepted: ['Yuki suggested taking the express'],
            displayAnswer: 'Yuki suggested taking the express.',
          },
          {
            id: '122-t2',
            cue: 'Ken: "Let\'s wait inside." (suggested that we...)',
            accepted: ['Ken suggested that we wait inside', 'Ken suggested we wait inside'],
            displayAnswer: 'Ken suggested that we wait inside.',
          },
          {
            id: '122-t3',
            cue: 'Hana: "Let\'s split the gyoza." (suggested + -ing)',
            accepted: ['Hana suggested splitting the gyoza'],
            displayAnswer: 'Hana suggested splitting the gyoza.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '122-own',
      cue: 'Report a real tip or remark using admitted, explained, promised, or suggested (+ -ing or that + plain verb).',
      example: 'My friend suggested trying the new matcha cafe near Shibuya Station.',
      placeholder: 'My friend admitted / explained / suggested ...',
      checkRule: {
        groups: [['\\b(admitted|explained|added|promised|suggested)\\b']],
        minWords: 6,
        hint: 'Use admitted, explained, added, promised, or suggested (+ -ing or that + person + plain verb).',
        success: 'Way richer than repeating "said"! And zero "suggested me to" slip.',
      },
    },
  },

  /* =====================================================================
   * 123. Passing on requests, reminders, and warnings
   * ===================================================================== */
  {
    id: '123',
    number: 123,
    sectionId: 8,
    stage: 3,
    title: 'Passing on requests, reminders, and warnings',
    subtitle: 'Positive: verb + person + to + plain verb (reminded me to send the slides).',
    patternPreview: 'asked / reminded / warned + person + (not) to',
    coverLeft: 'assets/grammar/ch-123-a.jpg',
    coverRight: 'assets/grammar/ch-123-b.jpg',
    searchTerms:
      '123 passing on requests, reminders, and warnings asked / reminded / warned + person + (not) to 1. positive: verb + person + to + plain verb (reminded me to send the slides). 2. negative warnings: put not right before to (warned us not to lean on the doors).',
    colorKey: {
      aLabel: 'Verb + person',
      bLabel: '(not) to + plain verb',
    },
    points: [
      {
        number: 1,
        title: 'Positive: verb + person + to + plain verb',
        explain:
          'Pass on requests and reminders with asked, told, reminded, or advised + person + to + plain verb.',
        image: {
          src: 'assets/grammar/ch-123-a.jpg',
          alt: 'A Tokyo startup manager pointing gently to a laptop slide deck before a deadline',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'My manager ' },
              { text: 'reminded me', tone: 'a', arrow: 'verb + person', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'to send', tone: 'b', arrow: 'to + plain verb', align: 'left' },
              { text: ' the slides before five.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'asked Sam', tone: 'a', arrow: 'ask + person', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'to save', tone: 'b', arrow: 'to + plain verb', align: 'left' },
              { text: ' two seats by the window.' },
            ],
          },
        ],
        build: {
          caption: 'Verb + person + (not) to + plain verb',
          headers: [
            { label: 'Reporting verb + person', tone: 'a' },
            { label: 'Positive (to)', tone: 'b' },
            { label: 'Negative (not to)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'asked me', tone: 'a' },
              { text: 'to call back', tone: 'b' },
              { text: 'not to worry', tone: 'b' },
            ],
            [
              { text: 'reminded us', tone: 'a' },
              { text: 'to bring umbrellas', tone: 'b' },
              { text: 'not to forget the chart', tone: 'b' },
            ],
            [
              { text: 'told Ken', tone: 'a' },
              { text: 'to wait outside', tone: 'b' },
              { text: 'not to rush', tone: 'b' },
            ],
            [
              { text: 'warned riders', tone: 'a' },
              { text: 'to hold the strap', tone: 'b' },
              { text: 'not to lean on the doors', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'The hotel clerk ' },
              { text: 'asked us', tone: 'a' },
              { text: ' ' },
              { text: 'to leave', tone: 'b' },
              { text: ' our key card at the desk.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'reminded Ken', tone: 'a' },
              { text: ' ' },
              { text: 'to recharge', tone: 'b' },
              { text: ' his Suica before the trip.' },
            ],
          },
          {
            parts: [
              { text: 'The guide ' },
              { text: 'told everyone', tone: 'a' },
              { text: ' ' },
              { text: 'to wear', tone: 'b' },
              { text: ' comfortable walking shoes.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are you printing three extra copies?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Maya ' },
              { text: 'asked me', tone: 'a' },
              { text: ' ' },
              { text: 'to bring', tone: 'b' },
              { text: ' handouts for the Kyoto visitors.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Negative warnings: put not right before to',
        explain:
          'When passing on a "Don\'t..." rule or warning, put not directly in front of to.',
        image: {
          src: 'assets/grammar/ch-123-b.jpg',
          alt: 'A clear yellow safety notice beside sliding Tokyo subway train doors',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'My manager ' },
              { text: 'warned us', tone: 'a', arrow: 'verb + person', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'not to forget', tone: 'b', arrow: 'not before to', align: 'left' },
              { text: ' the budget chart.' },
            ],
          },
          {
            parts: [
              { text: 'The train sign ' },
              { text: 'warned riders', tone: 'a', arrow: 'who was warned', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'not to lean', tone: 'b', arrow: 'not before to', align: 'left' },
              { text: ' on the sliding doors.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always place "not" directly BEFORE "to" ("He told me not to wait," NEVER "He told me don\'t wait").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The doctor ' },
              { text: 'advised Taro', tone: 'a' },
              { text: ' ' },
              { text: 'not to stay up', tone: 'b' },
              { text: ' past midnight this week.' },
            ],
          },
          {
            parts: [
              { text: 'Mom ' },
              { text: 'reminded me', tone: 'a' },
              { text: ' ' },
              { text: 'not to leave', tone: 'b' },
              { text: ' my damp umbrella in the hall.' },
            ],
          },
          {
            parts: [
              { text: 'The temple sign ' },
              { text: 'asked visitors', tone: 'a' },
              { text: ' ' },
              { text: 'not to use', tone: 'b' },
              { text: ' flash photography.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should I wear my new white sneakers on the Mount Takao trail?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No! Sora ' },
              { text: 'warned us', tone: 'a' },
              { text: ' ' },
              { text: 'not to wear', tone: 'b' },
              { text: ' white shoes because the path is muddy.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Pass on requests and reminders with asked, told, reminded, or advised + person + to + plain verb.',
      'For "Don\'t..." warnings, put not right before to (warned us not to forget).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pass on requests and reminders',
        instruction: 'Tap the clean verb + person + to + plain verb shape.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken reminded me',
          options: ['to lock', 'lock'],
          circled: 'to lock',
          after: 'the balcony door.',
        },
        slashItems: [
          {
            id: '123-s1',
            before: 'The barista asked us',
            options: ['to wait', 'wait', 'waiting'],
            correct: 'to wait',
            after: 'by the side counter for two minutes.',
          },
          {
            id: '123-s2',
            before: 'My landlord told',
            options: ['me to sort', 'to sort me', 'me sort'],
            correct: 'me to sort',
            after: 'glass bottles on Wednesday mornings.',
          },
          {
            id: '123-s3',
            before: 'Aoi reminded her sister',
            options: ['to pack', 'packing', 'pack'],
            correct: 'to pack',
            after: 'a warm scarf for Sapporo.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Report "Don\'t..." with not to',
        instruction: 'Report each warning using verb + person + not to + plain verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '"Don\'t miss the 8:10 train." -> Yuki reminded me',
          cue: 'not to ...',
          answer: 'not to miss the 8:10 train',
          after: '.',
        },
        transformItems: [
          {
            id: '123-t1',
            before: '"Don\'t lean on the doors." -> The sign warned riders',
            cue: 'not to ...',
            accepted: ['not to lean on the doors'],
            displayAnswer: 'not to lean on the doors',
            after: '.',
          },
          {
            id: '123-t2',
            before: '"Don\'t forget the budget chart." -> My boss reminded us',
            cue: 'not to ...',
            accepted: ['not to forget the budget chart'],
            displayAnswer: 'not to forget the budget chart',
            after: '.',
          },
          {
            id: '123-t3',
            before: '"Don\'t drink too much coffee." -> The doctor advised Ken',
            cue: 'not to ...',
            accepted: ['not to drink too much coffee'],
            displayAnswer: 'not to drink too much coffee',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '123-own',
      cue: 'Report a request, reminder, or warning using asked / reminded / warned + person + (not) to.',
      example: 'My friend reminded me not to forget my Suica card before we left.',
      placeholder: '... asked / reminded / warned me (not) to ...',
      checkRule: {
        groups: [['\\b(asked|reminded|warned|told|advised)\\b'], ['\\b(not\\s+)?to\\s+[a-z]+\\b']],
        minWords: 6,
        hint: 'Use asked, reminded, warned, told, or advised + a person + (not) to + plain verb.',
        success: 'Clean and exact! Placing "not" right before "to" sounds sharp every time.',
      },
    },
  },

  /* =====================================================================
   * 124. Reporting what someone asked
   * ===================================================================== */
  {
    id: '124',
    number: 124,
    sectionId: 8,
    stage: 3,
    title: 'Reporting what someone asked',
    subtitle: 'Report questions using statement order, stepping tense back and adding if / whether for yes/no.',
    patternPreview: 'asked where / if / whether',
    coverLeft: 'assets/grammar/ch-124-a.jpg',
    coverRight: 'assets/grammar/ch-124-b.jpg',
    searchTerms:
      '124 reporting what someone asked asked where / if / whether 1. open questions: return to statement order (subject before verb), step tense back, and drop do / does / did. 2. yes/no and or choices: add if or whether + statement order.',
    colorKey: {
      aLabel: 'Question word / if / whether',
      bLabel: 'Statement order (person -> verb)',
    },
    points: [
      {
        number: 1,
        title: 'Open questions: return to statement order and drop do / does / did',
        explain:
          'Put the person BEFORE the verb, step the tense back, and drop do, does, or did. End with a period.',
        image: {
          src: 'assets/grammar/ch-124-a.jpg',
          alt: 'A friendly Japanese train station attendant helping a commuter at a ticket counter',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The attendant asked ' },
              { text: 'where', tone: 'a', arrow: 'question word', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'I was heading', tone: 'b', arrow: 'person before verb', align: 'left' },
              { text: ' that morning.' },
            ],
          },
          {
            parts: [
              { text: 'Maya asked ' },
              { text: 'what time', tone: 'a', arrow: 'drop does / did', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'the bakery opened', tone: 'b', arrow: 'statement order', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Direct question -> Reported statement order',
          headers: [
            { label: 'Direct question' },
            { label: 'Linker', tone: 'a' },
            { label: 'Statement order (past)', tone: 'b' },
          ],
          rows: [
            [
              { text: '"Where is the exit?"' },
              { text: 'where', tone: 'a' },
              { text: 'the exit was.', tone: 'b' },
            ],
            [
              { text: '"What time does it close?"' },
              { text: 'what time', tone: 'a' },
              { text: 'it closed.', tone: 'b' },
            ],
            [
              { text: '"Do you want a window seat?"' },
              { text: 'whether / if', tone: 'a' },
              { text: 'I wanted a window seat.', tone: 'b' },
            ],
            [
              { text: '"Is the ramen spicy?"' },
              { text: 'if / whether', tone: 'a' },
              { text: 'the ramen was spicy.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Because you are telling a story, not asking directly, the verb drops back into statement order ("asked where the exit was," never "where was the exit"). Drop do / does / did too.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'A tourist asked me ' },
              { text: 'how', tone: 'a' },
              { text: ' ' },
              { text: 'she could reach', tone: 'b' },
              { text: ' Meiji Shrine.' },
            ],
          },
          {
            parts: [
              { text: 'Ken asked ' },
              { text: 'why', tone: 'a' },
              { text: ' ' },
              { text: 'the Chuo Line was', tone: 'b' },
              { text: ' running slowly.' },
            ],
          },
          {
            parts: [
              { text: 'Our host asked ' },
              { text: 'when', tone: 'a' },
              { text: ' ' },
              { text: 'we planned', tone: 'b' },
              { text: ' to check out.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What did the delivery driver want on the phone?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He asked ' },
              { text: 'where', tone: 'a' },
              { text: ' ' },
              { text: 'the side entrance was', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Yes/no and or choices: add if or whether',
        explain:
          'When reporting a yes/no question, insert if or whether, then use statement order and step back.',
        image: {
          src: 'assets/grammar/ch-124-b.jpg',
          alt: 'A passenger picking a window seat on a Shinkansen ticket map at Tokyo Station',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The attendant asked ' },
              { text: 'whether', tone: 'a', arrow: 'for yes/no ask', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'I wanted', tone: 'b', arrow: 'no did, past verb', align: 'left' },
              { text: ' a reserved seat.' },
            ],
          },
          {
            parts: [
              { text: 'Ken asked me ' },
              { text: 'if', tone: 'a', arrow: 'if = whether', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'the ramen shop was', tone: 'b', arrow: 'thing before was', align: 'left' },
              { text: ' still open.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday speech, "if" and "whether" both work for yes/no questions, though "if" is more casual. Use "whether" when you add "or not" right after ("whether or not it fits").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The barista asked ' },
              { text: 'whether', tone: 'a' },
              { text: ' ' },
              { text: 'I preferred', tone: 'b' },
              { text: ' hot or iced matcha.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka asked ' },
              { text: 'if', tone: 'a' },
              { text: ' ' },
              { text: 'we had tried', tone: 'b' },
              { text: ' the new bakery in Nakameguro.' },
            ],
          },
          {
            parts: [
              { text: 'Sam asked ' },
              { text: 'whether', tone: 'a' },
              { text: ' ' },
              { text: 'cards were', tone: 'b' },
              { text: ' accepted at the izakaya.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did the waiter ask about allergies?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, she asked ' },
              { text: 'if', tone: 'a' },
              { text: ' ' },
              { text: 'anyone had', tone: 'b' },
              { text: ' a buckwheat allergy before bringing the soba.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Report questions in statement order (asked where the exit was), drop do / does / did, and use a period.',
      'For yes/no questions, add if or whether before statement order (asked if the shop was open).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Report open questions in statement order',
        instruction: 'Rewrite each direct question using statement order and no do / does / did.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '"Where is the south exit?" -> She asked',
          cue: 'statement order',
          answer: 'where the south exit was',
          after: '.',
        },
        transformItems: [
          {
            id: '124-t1',
            before: '"What time does the train leave?" -> Ken asked',
            cue: 'statement order',
            accepted: ['what time the train left'],
            displayAnswer: 'what time the train left',
            after: '.',
          },
          {
            id: '124-t2',
            before: '"Where do you live?" -> Maya asked me',
            cue: 'statement order',
            accepted: ['where I lived'],
            displayAnswer: 'where I lived',
            after: '.',
          },
          {
            id: '124-t3',
            before: '"Why is the shop closed?" -> Ren asked',
            cue: 'statement order',
            accepted: ['why the shop was closed'],
            displayAnswer: 'why the shop was closed',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Report yes/no questions with if / whether',
        instruction: 'Tap the clean statement-order wording after if or whether.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The clerk asked',
          options: ['if I needed', 'that did I need'],
          circled: 'if I needed',
          after: 'a shopping bag.',
        },
        slashItems: [
          {
            id: '124-s1',
            before: 'Yuki asked',
            options: ['whether the lockers were', 'whether were the lockers', 'that the lockers were'],
            correct: 'whether the lockers were',
            after: 'free near platform two.',
          },
          {
            id: '124-s2',
            before: 'The waiter asked',
            options: ['if we wanted', 'if did we want', 'that we wanted'],
            correct: 'if we wanted',
            after: 'cold water or hot tea.',
          },
          {
            id: '124-s3',
            before: 'Sora asked me',
            options: ['if I could join', 'if could I join', 'whether can I join'],
            correct: 'if I could join',
            after: 'the study group on Saturday.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '124-own',
      cue: 'Report a real question someone asked you recently using asked + where/what/if/whether + statement order.',
      example: 'My coworker asked if I wanted to grab ramen after the meeting.',
      placeholder: '... asked me where / if / whether ...',
      checkRule: {
        groups: [['\\basked\\b'], ['\\b(where|what|when|why|how|who|if|whether)\\b']],
        minWords: 6,
        hint: 'Use asked + a question word (or if / whether) followed by person-before-verb order.',
        success: 'Clean statement order! Zero extra "do / did" and zero "that."',
      },
    },
  },

  /* =====================================================================
   * 125. Asking polite everyday questions
   * ===================================================================== */
  {
    id: '125',
    number: 125,
    sectionId: 8,
    stage: 3,
    title: 'Asking polite everyday questions',
    subtitle: 'After a polite opener like Could you tell me, use statement word order and drop do / does.',
    patternPreview: 'Could you tell me ..., Do you happen to know ...',
    coverLeft: 'assets/grammar/ch-125-a.jpg',
    coverRight: 'assets/grammar/ch-125-b.jpg',
    searchTerms:
      '125 asking polite everyday questions could you tell me ..., do you happen to know ... 1. after a polite opener (could you tell me, do you know, do you happen to know), use statement word order and drop do / does. 2. polite yes/no: add if or whether + statement order.',
    colorKey: {
      aLabel: 'Polite opener',
      bLabel: 'Statement order (no do / does)',
    },
    points: [
      {
        number: 1,
        title: 'Polite opener + statement order (drop do / does)',
        explain:
          'When you lead with Could you tell me or Do you know, put the thing before the verb and drop do / does.',
        image: {
          src: 'assets/grammar/ch-125-a.jpg',
          alt: 'A traveler politely asking directions near the Hachiko exit sign at Shibuya Station',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Excuse me, ' },
              { text: 'could you tell me', tone: 'a', arrow: 'polite opener', align: 'center', pos: 'top' },
              { text: ' where ' },
              { text: 'the Hachiko exit is', tone: 'b', arrow: 'thing before is', align: 'left' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Do you know', tone: 'a', arrow: 'polite starter', align: 'center', pos: 'top' },
              { text: ' what time ' },
              { text: 'the last train leaves', tone: 'b', arrow: 'drop does, add -s', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        build: {
          caption: 'The polite opener already asks the question, so the rest stays flat',
          headers: [
            { label: 'Direct question' },
            { label: 'Polite opener', tone: 'a' },
            { label: 'Flat statement order', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Where is the exit?' },
              { text: 'Could you tell me', tone: 'a' },
              { text: 'where the exit is?', tone: 'b' },
            ],
            [
              { text: 'When does it open?' },
              { text: 'Do you know', tone: 'a' },
              { text: 'when it opens?', tone: 'b' },
            ],
            [
              { text: 'Are the lockers open?' },
              { text: 'Do you happen to know', tone: 'a' },
              { text: 'if the lockers are open?', tone: 'b' },
            ],
            [
              { text: 'Does this bus stop there?' },
              { text: 'Could you tell me', tone: 'a' },
              { text: 'whether this bus stops there?', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'The polite opener ("Could you...") already asks the question, so the second half stays flat statement order: "where the station is?" (never "where is the station?") and drop do / does ("what time it opens").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Could you tell me', tone: 'a' },
              { text: ' how much ' },
              { text: 'a one-day subway pass costs', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Do you know', tone: 'a' },
              { text: ' which platform ' },
              { text: 'the Kyoto Shinkansen uses', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Do you happen to know', tone: 'a' },
              { text: ' where ' },
              { text: 'the nearest ATM is', tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Excuse me, ' },
              { text: 'could you tell me', tone: 'a' },
              { text: ' where ' },
              { text: 'the airport bus stop is', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sure! Go straight out the west gate and turn right.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Polite yes/no: add if or whether + statement order',
        explain:
          'For polite yes/no questions, connect the opener with if or whether and keep flat statement order.',
        image: {
          src: 'assets/grammar/ch-125-b.jpg',
          alt: 'Rows of clean silver coin lockers inside a modern Japanese train station',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Do you happen to know', tone: 'a', arrow: 'extra polite', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'if the lockers are', tone: 'b', arrow: 'if + statement order', align: 'left' },
              { text: ' open right now?' },
            ],
          },
          {
            parts: [
              { text: 'Could you tell me', tone: 'a', arrow: 'polite ask', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'whether this bus stops', tone: 'b', arrow: 'drop does, add -s', align: 'left' },
              { text: ' at Kyoto Station?' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Do you know', tone: 'a' },
              { text: ' ' },
              { text: 'if this cafe has', tone: 'b' },
              { text: ' free Wi-Fi?' },
            ],
          },
          {
            parts: [
              { text: 'Could you tell me', tone: 'a' },
              { text: ' ' },
              { text: 'whether the museum is', tone: 'b' },
              { text: ' open on Mondays?' },
            ],
          },
          {
            parts: [
              { text: 'Do you happen to know', tone: 'a' },
              { text: ' ' },
              { text: 'if Suica works', tone: 'b' },
              { text: ' on this local bus?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you happen to know', tone: 'a' },
              { text: ' ' },
              { text: 'if there is', tone: 'b' },
              { text: ' a pharmacy inside the station?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! There is one right next to the bookstore on floor B1.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'After Could you tell me or Do you know, use flat statement order and drop do / does.',
      'For polite yes/no questions, link with if or whether plus statement order (Do you know if it\'s open?).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Make open questions polite and flat',
        instruction: 'Finish each polite question using statement order (and drop do / does).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Where is the south exit? -> Could you tell me',
          cue: 'flat order',
          answer: 'where the south exit is?',
        },
        transformItems: [
          {
            id: '125-t1',
            before: 'What time does the bakery open? -> Do you know',
            cue: 'flat order',
            accepted: ['what time the bakery opens', 'what time the bakery opens?'],
            displayAnswer: 'what time the bakery opens?',
          },
          {
            id: '125-t2',
            before: 'Where are the restrooms? -> Could you tell me',
            cue: 'flat order',
            accepted: ['where the restrooms are', 'where the restrooms are?'],
            displayAnswer: 'where the restrooms are?',
          },
          {
            id: '125-t3',
            before: 'How long does the ride take? -> Do you happen to know',
            cue: 'flat order',
            accepted: ['how long the ride takes', 'how long the ride takes?'],
            displayAnswer: 'how long the ride takes?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Polite yes/no with if or whether',
        instruction: 'Tap the clean statement-order ending after the polite opener.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Do you know',
          options: ['if this train stops', 'if does this train stop'],
          circled: 'if this train stops',
          after: 'at Shinagawa?',
        },
        slashItems: [
          {
            id: '125-s1',
            before: 'Excuse me, could you tell me',
            options: ['if this seat is', 'if is this seat', 'is this seat'],
            correct: 'if this seat is',
            after: 'taken?',
          },
          {
            id: '125-s2',
            before: 'Do you happen to know',
            options: ['whether they take', 'whether do they take', 'do they take'],
            correct: 'whether they take',
            after: 'credit cards here?',
          },
          {
            id: '125-s3',
            before: 'Do you know',
            options: ['if the rooftop garden is', 'if is the rooftop garden', 'is the rooftop garden'],
            correct: 'if the rooftop garden is',
            after: 'open in the rain?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '125-own',
      cue: 'Ask a polite stranger-ready question using Could you tell me, Do you know, or Do you happen to know.',
      example: 'Excuse me, could you tell me where the nearest convenience store is?',
      placeholder: 'Could you tell me / Do you know ...?',
      checkRule: {
        groups: [['\\b(could you tell me|do you know|do you happen to know)\\b'], ['\\b(where|what|when|how|which|if|whether)\\b']],
        minWords: 6,
        hint: 'Start with Could you tell me, Do you know, or Do you happen to know, then keep flat statement order.',
        success: 'Polite, smooth, and 100% natural! No flipped "where is..." slip.',
      },
    },
  },

  /* =====================================================================
   * 126. Wishes for now and regrets about the past
   * ===================================================================== */
  {
    id: '126',
    number: 126,
    sectionId: 8,
    stage: 3,
    title: 'Wishes for now and regrets about the past',
    subtitle: 'Wish about NOW: wish + past or wish I could (own ability).',
    patternPreview: 'wish + past / could / would / had',
    coverLeft: 'assets/grammar/ch-126-a.jpg',
    coverRight: 'assets/grammar/ch-126-b.jpg',
    searchTerms:
      '126 wishes for now and regrets about the past wish + past / could / would / had 1. wish about now: wish + past or wish i could (own ability). 2. annoying outside change: wish + [other] + would (wish this rain would stop). 3. past regret: wish + had / hadn\'t + third form.',
    colorKey: {
      aLabel: 'Wish about now (past / could / would)',
      bLabel: 'Past regret (had + 3rd form)',
    },
    points: [
      {
        number: 1,
        title: 'Wishes about NOW: wish + past or wish I could',
        explain:
          'Step the verb back to past to wish today were different, or use wish + could for your own ability.',
        image: {
          src: 'assets/grammar/ch-126-a.jpg',
          alt: 'An office worker gazing wistfully out a rain-streaked Tokyo window in the afternoon',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I wish I ' },
              { text: 'could leave', tone: 'a', arrow: 'own ability now', align: 'right' },
              { text: ' the office early today.' },
            ],
          },
          {
            parts: [
              { text: 'Ken wishes he ' },
              { text: 'lived', tone: 'a', arrow: 'past = wish now', align: 'left' },
              { text: ' closer to Yoyogi Park.' },
            ],
          },
        ],
        build: {
          caption: 'Three kinds of wishes and their matching forms',
          headers: [
            { label: 'What you wish' },
            { label: 'Pattern', tone: 'a' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'Different right now' },
              { text: 'wish + past / were', tone: 'a' },
              { text: 'I wish my room were bigger.' },
            ],
            [
              { text: 'Own ability now' },
              { text: 'wish + could', tone: 'a' },
              { text: 'I wish I could leave early.' },
            ],
            [
              { text: 'Annoying outside thing' },
              { text: 'wish + [other] + would', tone: 'a' },
              { text: 'I wish this rain would stop.' },
            ],
            [
              { text: 'Past regret' },
              { text: "wish + had / hadn't + 3rd", tone: 'b' },
              { text: "I wish I hadn't forgotten it." },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Just like imagined "if," "wish" borrows past verbs to show something is unreal right now ("I wish I lived closer"). In casual speech, "I wish I was" is common, while "I wish I were" sounds polished.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I wish I ' },
              { text: 'had', tone: 'a' },
              { text: ' a longer weekend to visit Kanazawa.' },
            ],
          },
          {
            parts: [
              { text: 'Sam wishes he ' },
              { text: 'could read', tone: 'a' },
              { text: ' handwritten izakaya menus faster.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi wishes her commute ' },
              { text: "weren't", tone: 'a' },
              { text: ' so crowded in the morning.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Look at that sunny sky over Kamakura.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I know! I wish I ' },
              { text: "didn't have", tone: 'a' },
              { text: ' a meeting at three so we ' },
              { text: 'could stay', tone: 'a' },
              { text: ' by the beach.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Annoying outside habits: wish + [other] + would',
        explain:
          'Use wish + someone or something else + would when you want an annoying habit or weather to change.',
        image: {
          src: 'assets/grammar/ch-126-b.jpg',
          alt: 'Rainy season puddles glistening outside a Tokyo train entrance with forgotten clear umbrellas',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'I wish ' },
              { text: 'the rainy season', tone: 'a', arrow: 'outside thing', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'would end', tone: 'a', arrow: 'want it to change', align: 'left' },
              { text: ' soon!' },
            ],
          },
          {
            parts: [
              { text: 'Hana wishes ' },
              { text: 'her neighbor', tone: 'a', arrow: 'another person', align: 'center', pos: 'top' },
              { text: ' ' },
              { text: 'would turn down', tone: 'a', arrow: 'annoying habit', align: 'left' },
              { text: ' the late music.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never use "will" after "wish", and never say "I wish I would..." about yourself (use "I wish I could..."). For real future plans, use "I hope" ("I hope it\'s sunny tomorrow," not "I wish").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I wish ' },
              { text: 'the express train would hurry up', tone: 'a' },
              { text: ' and arrive!' },
            ],
          },
          {
            parts: [
              { text: 'Ren wishes ' },
              { text: 'his phone battery wouldn\'t die', tone: 'a' },
              { text: ' every evening.' },
            ],
          },
          {
            parts: [
              { text: 'We all wish ' },
              { text: 'the humidity would drop', tone: 'a' },
              { text: ' a little this week.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is it still drizzling outside?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, I wish ' },
              { text: 'this rain would stop', tone: 'a' },
              { text: ' before the fireworks start.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Past regrets: wish + had / hadn't + third form",
        explain:
          "Use wish + had or hadn't + the third form to look back and wish you had done something differently.",
        heroes: [
          {
            parts: [
              { text: 'I wish I ' },
              { text: "hadn't forgotten", tone: 'b', arrow: "hadn't + 3rd form", align: 'right' },
              { text: ' my clear umbrella on the train.' },
            ],
          },
          {
            parts: [
              { text: 'Ren wishes he ' },
              { text: 'had booked', tone: 'b', arrow: 'had + 3rd form', align: 'left' },
              { text: ' the Kyoto hotel last month.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Yuki wishes she ' },
              { text: 'had brought', tone: 'b' },
              { text: ' a warmer coat to Sapporo.' },
            ],
          },
          {
            parts: [
              { text: 'I wish I ' },
              { text: "hadn't eaten", tone: 'b' },
              { text: ' that giant bowl of ramen at midnight.' },
            ],
          },
          {
            parts: [
              { text: 'They wish they ' },
              { text: 'had left', tone: 'b' },
              { text: ' ten minutes earlier for the airport.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are your sneakers soaked?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I wish I ' },
              { text: 'had checked', tone: 'b' },
              { text: ' the forecast before leaving my apartment!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use wish + past (or wish I could) to wish something about right now were different.',
      'Use wish + someone else + would for annoying outside habits or weather (I wish it would stop raining).',
      'Use wish + had / hadn\'t + third form for past regrets (I wish I hadn\'t forgotten my umbrella).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Wishes about right now',
        instruction: 'Tap the stepped-back verb or could for each present wish.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I wish I',
          options: ['could speak', 'can speak'],
          circled: 'could speak',
          after: 'three languages fluently.',
        },
        slashItems: [
          {
            id: '126-s1',
            before: 'Mina wishes she',
            options: ['lived', 'lives', 'will live'],
            correct: 'lived',
            after: 'closer to the sea in Kamakura.',
          },
          {
            id: '126-s2',
            before: 'I wish I',
            options: ['could take', 'would take', 'will take'],
            correct: 'could take',
            after: 'a nap right now.',
          },
          {
            id: '126-s3',
            before: 'Taro wishes his apartment',
            options: ['had', 'has', 'will have'],
            correct: 'had',
            after: 'a sunny balcony.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Outside changes (would) vs. real hopes',
        instruction: 'Tap the natural word for each annoying situation or real hope.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I wish this typhoon rain',
          options: ['would stop', 'will stop'],
          circled: 'would stop',
          after: 'soon!',
        },
        slashItems: [
          {
            id: '126-s4',
            before: 'I wish the person behind me',
            options: ['would stop', 'will stop', 'stops'],
            correct: 'would stop',
            after: 'kicking my train seat.',
          },
          {
            id: '126-s5',
            before: 'Tomorrow is our Hakone hike! I',
            options: ['hope', 'wish'],
            correct: 'hope',
            after: 'it stays sunny all morning.',
          },
          {
            id: '126-s6',
            before: 'Haruka wishes her boss',
            options: ["wouldn't schedule", "won't schedule", "doesn't schedule"],
            correct: "wouldn't schedule",
            after: 'Friday meetings at six.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Look back with wish + had / hadn\'t',
        instruction: "Rewrite each past regret using wish + had or hadn't + third form.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I forgot my umbrella. -> I wish I',
          cue: 'past regret',
          answer: "hadn't forgotten my umbrella",
          after: '.',
        },
        transformItems: [
          {
            id: '126-t1',
            before: "I didn't book the seat early. -> I wish I",
            cue: 'past regret',
            accepted: ['had booked the seat early', "'d booked the seat early"],
            displayAnswer: 'had booked the seat early',
            after: '.',
          },
          {
            id: '126-t2',
            before: 'Ken stayed up too late. -> Ken wishes he',
            cue: 'past regret',
            accepted: ["hadn't stayed up too late", 'had not stayed up too late'],
            displayAnswer: "hadn't stayed up too late",
            after: '.',
          },
          {
            id: '126-t3',
            before: "We didn't bring cash. -> We wish we",
            cue: 'past regret',
            accepted: ['had brought cash', "'d brought cash"],
            displayAnswer: 'had brought cash',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '126-own',
      cue: "Write one wish about now (wish + past / could / would) or one past regret (wish + had / hadn't).",
      example: 'I wish I could visit Hokkaido every winter for fresh ramen and snow.',
      placeholder: 'I wish I ...',
      checkRule: {
        groups: [['\\bwish(es)?\\b'], ["\\b(could|couldn't|would|wouldn't|had|hadn't|were|weren't|lived|spoke|knew|didn't|'d|[a-z]+ed)\\b"]],
        minWords: 5,
        hint: "Follow wish with a past verb, could, [other] + would, or had / hadn't + third form.",
        success: 'Heartfelt and accurate! You nailed the wish step-back.',
      },
    },
  },
]
