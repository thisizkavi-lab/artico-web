import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 074. Checking in with short be tag endings
   * ===================================================================== */
  {
    id: '074',
    number: 74,
    sectionId: 6,
    stage: 3,
    title: 'Checking in with short be tag endings',
    subtitle: "Positive be + negative tag (is cozy, isn't it?).",
    patternPreview: "is -> isn't it?, I'm -> aren't I?",
    coverLeft: 'assets/grammar/ch-074-a.jpg',
    coverRight: 'assets/grammar/ch-074-b.jpg',
    searchTerms:
      "074 74 checking in with short be tag endings is -> isn't it?, i'm -> aren't i? 1. positive be + negative tag (is cozy, isn't it?). 2. negative be + positive tag (isn't delayed, is it?). 3. special pair: i'm -> aren't i? and i'm not -> am i",
    colorKey: {
      aLabel: 'Main statement',
      bLabel: 'Opposite tag',
    },
    points: [
      {
        number: 1,
        title: 'Positive statement + negative tag',
        explain:
          'When your sentence has positive am, is, are, was, or were, add a short negative tag to check in.',
        image: {
          src: 'assets/grammar/ch-074-a.jpg',
          alt: 'Two friends smiling inside a warm neighborhood izakaya in Tokyo',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'This little izakaya ' },
              { text: 'is', tone: 'a', arrow: 'positive be', align: 'right' },
              { text: ' really cozy, ' },
              { text: "isn't it", tone: 'b', arrow: 'negative tag', align: 'left' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'The Kyoto trains ' },
              { text: 'were', tone: 'a', arrow: 'past positive', align: 'right' },
              { text: ' right on time, ' },
              { text: "weren't they", tone: 'b', arrow: 'past negative', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        build: {
          caption: 'Match the be word and flip positive to negative',
          headers: [
            { label: 'Positive start', tone: 'a' },
            { label: 'Negative tag', tone: 'b' },
            { label: 'Check-in feel' },
          ],
          rows: [
            [
              { text: 'Yuki is from Osaka,', tone: 'a' },
              { text: "isn't she?", tone: 'b' },
              { text: 'confirming a fact' },
            ],
            [
              { text: 'We are near Shibuya,', tone: 'a' },
              { text: "aren't we?", tone: 'b' },
              { text: 'checking location' },
            ],
            [
              { text: 'The broth was rich,', tone: 'a' },
              { text: "wasn't it?", tone: 'b' },
              { text: 'sharing a reaction' },
            ],
            [
              { text: 'The seats were full,', tone: 'a' },
              { text: "weren't they?", tone: 'b' },
              { text: 'checking a memory' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'That matcha roll ' },
              { text: 'is', tone: 'a' },
              { text: ' super fresh, ' },
              { text: "isn't it", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Haruka and Ren ' },
              { text: 'are', tone: 'a' },
              { text: ' at the south gate, ' },
              { text: "aren't they", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'The fireworks in Sumida ' },
              { text: 'were', tone: 'a' },
              { text: ' amazing, ' },
              { text: "weren't they", tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'This alley ramen shop ' },
              { text: 'is', tone: 'a' },
              { text: ' cozy, ' },
              { text: "isn't it", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, it ' },
              { text: 'is', tone: 'a' },
              { text: '! And the gyoza ' },
              { text: 'was', tone: 'a' },
              { text: ' great too, ' },
              { text: "wasn't it", tone: 'b' },
              { text: '?' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Negative statement + positive tag',
        explain:
          'When your sentence already has not, flip the tag to positive so the two halves balance.',
        image: {
          src: 'assets/grammar/ch-074-b.jpg',
          alt: 'Commuters looking up at a bright station departure board in Tokyo',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The last train ' },
              { text: "isn't", tone: 'a', arrow: 'negative be', align: 'right' },
              { text: ' delayed tonight, ' },
              { text: 'is it', tone: 'b', arrow: 'positive tag', align: 'left' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: "weren't", tone: 'a', arrow: 'past negative', align: 'right' },
              { text: ' stuck at Shinjuku, ' },
              { text: 'were you', tone: 'b', arrow: 'past positive', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Answer the real fact, not the word "not." If a friend asks "It isn\'t raining, is it?" and the sky is dry, say "No, it isn\'t" (never "Yes, it isn\'t").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The lockers ' },
              { text: "aren't", tone: 'a' },
              { text: ' full yet, ' },
              { text: 'are they', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'That bakery ' },
              { text: "wasn't", tone: 'a' },
              { text: ' closed on Mondays, ' },
              { text: 'was it', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: "isn't", tone: 'a' },
              { text: ' allergic to soba, ' },
              { text: 'is he', tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'The Yamanote Line ' },
              { text: "isn't", tone: 'a' },
              { text: ' delayed, ' },
              { text: 'is it', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, it ' },
              { text: "isn't", tone: 'a' },
              { text: '. The next train comes in two minutes.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Special pair: I'm -> aren't I?",
        explain:
          "With I'm, say aren't I? instead of amn't I?. With I'm not, use normal am I?.",
        heroes: [
          {
            parts: [
              { text: "I'm", tone: 'a', arrow: 'positive I am', align: 'right' },
              { text: ' on the right platform, ' },
              { text: "aren't I", tone: 'b', arrow: 'special tag', align: 'left' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: "I'm not", tone: 'a', arrow: 'negative I am', align: 'right' },
              { text: ' blocking your seat, ' },
              { text: 'am I', tone: 'b', arrow: 'normal positive', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        build: {
          caption: 'How I works in short be tags',
          headers: [
            { label: 'Sentence with I', tone: 'a' },
            { label: 'Tag ending', tone: 'b' },
            { label: 'Note' },
          ],
          rows: [
            [
              { text: "I'm in the right line,", tone: 'a' },
              { text: "aren't I?", tone: 'b' },
              { text: 'never "amn\'t I?"' },
            ],
            [
              { text: "I'm not too loud,", tone: 'a' },
              { text: 'am I?', tone: 'b' },
              { text: 'normal positive am' },
            ],
            [
              { text: 'I was clear earlier,', tone: 'a' },
              { text: "wasn't I?", tone: 'b' },
              { text: 'normal past tag' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why "aren\'t I?" Old "amn\'t I?" was too clumsy to say fast, so spoken English switched to "aren\'t I?" everywhere. With "I\'m not," just flip normally to "am I?"',
        },
        moreExamples: [
          {
            parts: [
              { text: "I'm", tone: 'a' },
              { text: ' early for the Kyoto bus, ' },
              { text: "aren't I", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: "I'm not", tone: 'a' },
              { text: ' forgetting anyone, ' },
              { text: 'am I', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: "I'm", tone: 'a' },
              { text: ' sitting in car four, ' },
              { text: "aren't I", tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "I'm", tone: 'a' },
              { text: ' next in line for the ticket machine, ' },
              { text: "aren't I", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, you are! Go right ahead.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Flip positive be sentences to a negative tag ("is cozy, isn\'t it?", "were on time, weren\'t they?").',
      'Flip negative be sentences to a positive tag ("isn\'t delayed, is it?"), and answer the real fact.',
      'Pair "I\'m" with "aren\'t I?" ("I\'m early, aren\'t I?"), and pair "I\'m not" with "am I?".',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Positive statement + negative tag',
        instruction: 'Tap the matching negative tag ending.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Look at that view of Mount Fuji.',
          before: 'The sky is crystal clear today,',
          options: ["isn't it?", 'is it?'],
          circled: "isn't it?",
          after: '',
        },
        slashItems: [
          {
            id: '074-s1',
            speakerA: 'This cafe plays great jazz.',
            before: 'The iced coffee is really smooth,',
            options: ["isn't it?", "aren't it?", 'is it?'],
            correct: "isn't it?",
            after: '',
          },
          {
            id: '074-s2',
            speakerA: 'Where are Ken and Maya?',
            before: 'They are already at the east exit,',
            options: ["isn't they?", "aren't they?", 'are they?'],
            correct: "aren't they?",
            after: '',
          },
          {
            id: '074-s3',
            speakerA: 'Did you like the ryokan in Hakone?',
            before: 'The hot spring was super relaxing,',
            options: ["wasn't it?", "weren't it?", 'was it?'],
            correct: "wasn't it?",
            after: '',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Negative statement + positive tag',
        instruction: 'Type the short positive tag ending.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "The last train isn't early,",
          cue: 'positive tag',
          answer: 'is it?',
        },
        transformItems: [
          {
            id: '074-t1',
            before: "This bento isn't spicy,",
            cue: 'positive tag',
            accepted: ['is it', 'is it?'],
            displayAnswer: 'is it?',
          },
          {
            id: '074-t2',
            before: "The station lockers aren't full,",
            cue: 'positive tag',
            accepted: ['are they', 'are they?'],
            displayAnswer: 'are they?',
          },
          {
            id: '074-t3',
            before: "The meeting wasn't long,",
            cue: 'positive tag',
            accepted: ['was it', 'was it?'],
            displayAnswer: 'was it?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Checking in with I'm and I'm not",
        instruction: "Tap the right tag for I'm or I'm not.",
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "I'm on the right train for Kyoto,",
          options: ["aren't I?", "amn't I?"],
          circled: "aren't I?",
          after: '',
        },
        slashItems: [
          {
            id: '074-s4',
            speakerA: 'Do we start at nine sharp?',
            before: "I'm a few minutes early,",
            options: ["aren't I?", "amn't I?", 'am I?'],
            correct: "aren't I?",
            after: '',
          },
          {
            id: '074-s5',
            speakerA: 'Please put your bag on the rack.',
            before: "I'm not taking up too much space,",
            options: ['am I?', "aren't I?", "isn't I?"],
            correct: 'am I?',
            after: '',
          },
          {
            id: '074-s6',
            speakerA: 'Welcome to the team dinner!',
            before: "I'm sitting next to Haruka,",
            options: ["aren't I?", 'am I?', "isn't I?"],
            correct: "aren't I?",
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '074-own',
      cue: 'Write one friendly check-in sentence about a cafe, train, or the weather using a short be tag.',
      example: "This neighborhood cafe is really quiet today, isn't it?",
      placeholder: "e.g. The weather is warm today, isn't it?",
      checkRule: {
        groups: [
          [
            "\\b(isn't|aren't|wasn't|weren't)\\s+(it|he|she|they|we|you|i)\\b",
            '\\b(is|are|was|were|am)\\s+(it|he|she|they|we|you|i)\\s*\\??$',
          ],
        ],
        minWords: 4,
        hint: "End with a short be tag like isn't it?, aren't I?, or is it?.",
        success: 'Smooth check-in! Try saying it aloud with a friendly rise or fall.',
      },
    },
  },

  /* =====================================================================
   * 075. Pinpointing exact places
   * ===================================================================== */
  {
    id: '075',
    number: 75,
    sectionId: 6,
    stage: 3,
    title: 'Pinpointing exact places',
    subtitle:
      'Geography pairings (in the mountains, on an island, on the coast, by the sea, off the coast).',
    patternPreview: 'on the coast, right next to, directly opposite',
    coverLeft: 'assets/grammar/ch-075-a.jpg',
    coverRight: 'assets/grammar/ch-075-b.jpg',
    searchTerms:
      '075 75 pinpointing exact places on the coast, right next to, directly opposite 1. geography pairings (in the mountains, on an island, on the coast, by the sea, off the coast). 2. exact street spots (right next to, halfway between, directly',
    colorKey: {
      aLabel: 'Geography spot',
      bLabel: 'Exact street spot',
    },
    points: [
      {
        number: 1,
        title: 'Fixed geography pairings',
        explain:
          'Pair each landscape with its fixed small word: in the mountains, on an island, on the coast, or by the sea.',
        image: {
          src: 'assets/grammar/ch-075-a.jpg',
          alt: 'Small coastal train passing blue ocean and green hills in Kamakura',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Kamakura sits ' },
              { text: 'on the coast', tone: 'a', arrow: 'touching shore', align: 'right' },
              { text: ', and Enoshima is ' },
              { text: 'on an island', tone: 'a', arrow: 'on, not in', align: 'left' },
              { text: ' nearby.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi stayed at a quiet inn ' },
              { text: 'in the mountains', tone: 'a', arrow: 'surrounded by', align: 'left' },
              { text: ' near Nagano.' },
            ],
          },
        ],
        build: {
          caption: 'Fixed place words for trips and maps',
          headers: [
            { label: 'Geography phrase', tone: 'a' },
            { label: 'Picture' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'in the mountains', tone: 'a' },
              { text: 'surrounded by peaks' },
              { text: 'a hot spring in the mountains' },
            ],
            [
              { text: 'on an island', tone: 'a' },
              { text: 'sitting on island land' },
              { text: 'a small cafe on an island' },
            ],
            [
              { text: 'on the coast / by the sea', tone: 'a' },
              { text: 'right along the shore' },
              { text: 'a town on the coast' },
            ],
            [
              { text: 'off the coast', tone: 'a' },
              { text: 'out in the water' },
              { text: 'Naoshima lies off the coast' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why "on an island" but "in the mountains"? Picture an island as a flat surface you stand on, while mountains surround you. Use "off the coast" for places out in the water.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There is a tiny art island just ' },
              { text: 'off the coast', tone: 'a' },
              { text: ' of Okayama.' },
            ],
          },
          {
            parts: [
              { text: 'Ren grew up in a quiet fishing town ' },
              { text: 'by the sea', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'We rented bikes ' },
              { text: 'on an island', tone: 'a' },
              { text: ' in the Seto Inland Sea.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where is your hometown in Shizuoka?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "It's right " },
              { text: 'on the coast', tone: 'a' },
              { text: ', with green tea hills ' },
              { text: 'in the mountains', tone: 'a' },
              { text: ' behind us.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Pinpointing exact street spots',
        explain:
          'Give crystal-clear directions with right next to, halfway between, and directly opposite.',
        image: {
          src: 'assets/grammar/ch-075-b.jpg',
          alt: 'Ramen shop right next to a convenience store across from a station exit',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The ramen shop is ' },
              { text: 'right next to', tone: 'b', arrow: 'touching side', align: 'right' },
              { text: ' the convenience store.' },
            ],
          },
          {
            parts: [
              { text: 'Our office sits ' },
              { text: 'directly opposite', tone: 'b', arrow: 'no "of" here', align: 'right' },
              { text: ' the south exit, ' },
              { text: 'halfway between', tone: 'b', arrow: 'middle of two', align: 'left' },
              { text: ' two cafes.' },
            ],
          },
        ],
        build: {
          caption: 'Exact phrases for meeting friends',
          headers: [
            { label: 'Exact street phrase', tone: 'b' },
            { label: 'Meaning' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'right next to', tone: 'b' },
              { text: 'immediately beside' },
              { text: 'right next to the pharmacy' },
            ],
            [
              { text: 'directly opposite', tone: 'b' },
              { text: 'straight across from' },
              { text: 'directly opposite the south exit' },
            ],
            [
              { text: 'halfway between ... and ...', tone: 'b' },
              { text: 'middle of two landmarks' },
              { text: 'halfway between Shibuya and Ebisu' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never add "of" after "opposite": say "directly opposite the exit." In everyday US speech, people also say "right across from the exit" for the exact same spot.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The bakery is ' },
              { text: 'directly opposite', tone: 'b' },
              { text: ' the east ticket gate.' },
            ],
          },
          {
            parts: [
              { text: 'My apartment is ' },
              { text: 'halfway between', tone: 'b' },
              { text: ' Nakameguro and Daikanyama.' },
            ],
          },
          {
            parts: [
              { text: 'Wait ' },
              { text: 'right next to', tone: 'b' },
              { text: ' the green vending machine.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'I just came out of the south exit. Where is the ramen shop?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Look straight ahead! It is ' },
              { text: 'directly opposite', tone: 'b' },
              { text: ' the exit, ' },
              { text: 'right next to', tone: 'b' },
              { text: ' the convenience store.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use fixed place pairs: in the mountains, on an island, on the coast, by the sea, off the coast.',
      'Pinpoint street spots with "right next to," "halfway between ... and ...," and "directly opposite" (no "of").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choosing geography pairings',
        instruction: 'Tap the natural small word for each place.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Enoshima sits',
          options: ['on an island', 'in an island'],
          circled: 'on an island',
          after: 'south of Tokyo.',
        },
        slashItems: [
          {
            id: '075-s1',
            speakerA: 'Where did Mina spend Golden Week?',
            before: 'She stayed at a cabin',
            options: ['in the mountains', 'on the mountains', 'off the mountains'],
            correct: 'in the mountains',
            after: 'near Karuizawa.',
          },
          {
            id: '075-s2',
            speakerA: 'How do you reach Miyajima?',
            before: 'Take a short ferry to the shrine',
            options: ['on an island', 'in an island', 'at an island'],
            correct: 'on an island',
            after: 'near Hiroshima.',
          },
          {
            id: '075-s3',
            speakerA: 'Where is Sado Island?',
            before: 'It lies just',
            options: ['off the coast', 'in the coast', 'under the coast'],
            correct: 'off the coast',
            after: 'of Niigata.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Sharpening street spots',
        instruction: 'Turn each rough clue into an exact street phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The cafe is',
          cue: 'straight across from',
          answer: 'directly opposite',
          after: 'the station.',
        },
        transformItems: [
          {
            id: '075-t1',
            before: 'The ramen shop is',
            cue: 'immediately beside',
            accepted: ['right next to'],
            displayAnswer: 'right next to',
            after: 'the bookstore.',
          },
          {
            id: '075-t2',
            before: 'Our gym sits',
            cue: 'middle of two spots',
            accepted: ['halfway between'],
            displayAnswer: 'halfway between',
            after: 'Shibuya and Harajuku.',
          },
          {
            id: '075-t3',
            before: 'The bus stop is',
            cue: 'straight across from',
            accepted: ['directly opposite'],
            displayAnswer: 'directly opposite',
            after: 'the north exit.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '075-own',
      cue: 'Pinpoint a favorite shop, park, or town using on the coast, in the mountains, right next to, halfway between, or directly opposite.',
      example: 'My favorite curry shop is right next to the station, directly opposite the park.',
      placeholder: 'e.g. Our office is directly opposite the east exit.',
      checkRule: {
        groups: [
          [
            '\\b(in the mountains|on an island|on the coast|by the sea|off the coast|right next to|halfway between|directly opposite)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use one exact place phrase like right next to, directly opposite, halfway between, or on the coast.',
        success: 'Pinpoint clear! Anyone could find that spot on the first try.',
      },
    },
  },

  /* =====================================================================
   * 076. Reading fractions, decimals, and percentages
   * ===================================================================== */
  {
    id: '076',
    number: 76,
    sectionId: 6,
    stage: 3,
    title: 'Reading fractions, decimals, and percentages',
    subtitle: 'Fractions: top regular number + bottom order number (a quarter, three fifths).',
    patternPreview: 'three fifths, point nine seven, percent',
    coverLeft: 'assets/grammar/ch-076-a.jpg',
    coverRight: 'assets/grammar/ch-076-b.jpg',
    searchTerms:
      '076 76 reading fractions, decimals, and percentages three fifths, point nine seven, percent 1. fractions: top regular number + bottom order number (a quarter, three fifths). 2. decimals: say point + each digit one by one (3.97 = three point nine seven)',
    colorKey: {
      aLabel: 'Number part',
      bLabel: 'How you say it',
    },
    points: [
      {
        number: 1,
        title: 'Saying fractions naturally',
        explain:
          'Say the top as a regular number and the bottom as an order number. Add -s when the top is 2 or more.',
        image: {
          src: 'assets/grammar/ch-076-a.jpg',
          alt: 'Tokyo team chart showing three fifths of staff working remotely',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'About ' },
              { text: 'three fifths', tone: 'a', arrow: 'top 2+ -> -s', align: 'right' },
              { text: ' of our Tokyo team works remotely.' },
            ],
          },
          {
            parts: [
              { text: 'Only ' },
              { text: 'a quarter', tone: 'b', arrow: '1/4 in speech', align: 'right' },
              { text: ' of the salmon bento boxes are left.' },
            ],
          },
        ],
        build: {
          caption: 'Reading common fractions aloud',
          headers: [
            { label: 'Written', tone: 'a' },
            { label: 'Spoken English', tone: 'b' },
            { label: 'Quick tip' },
          ],
          rows: [
            [
              { text: '1/2', tone: 'a' },
              { text: 'a half / one half', tone: 'b' },
              { text: 'never "one second"' },
            ],
            [
              { text: '1/4', tone: 'a' },
              { text: 'a quarter / one fourth', tone: 'b' },
              { text: 'both are common' },
            ],
            [
              { text: '2/3', tone: 'a' },
              { text: 'two thirds', tone: 'b' },
              { text: 'add -s for 2+' },
            ],
            [
              { text: '3/5', tone: 'a' },
              { text: 'three fifths', tone: 'b' },
              { text: 'add -s for 2+' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Roughly ' },
              { text: 'two thirds', tone: 'b' },
              { text: ' of the commuters use an IC card.' },
            ],
          },
          {
            parts: [
              { text: 'Add ' },
              { text: 'half', tone: 'b' },
              { text: ' a cup of dashi broth to the pan.' },
            ],
          },
          {
            parts: [
              { text: 'Nearly ' },
              { text: 'three quarters', tone: 'b' },
              { text: ' of the tickets sold out by noon.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How many people in the Osaka branch work from home?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'About ' },
              { text: 'three fifths', tone: 'b' },
              { text: ' of the team, and ' },
              { text: 'a quarter', tone: 'b' },
              { text: ' come in every day.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Saying decimals digit by digit',
        explain:
          'Say point for the dot, then read every number after the dot one single digit at a time.',
        image: {
          src: 'assets/grammar/ch-076-b.jpg',
          alt: 'Phone screen showing a 3.97 cafe rating and 12.5 percent growth',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'That ramen spot scored ' },
              { text: 'three point nine seven', tone: 'b', arrow: 'digit by digit', align: 'left' },
              { text: ' stars.' },
            ],
          },
          {
            parts: [
              { text: 'The shrine is ' },
              { text: 'zero point eight', tone: 'a', arrow: '0.8 = point eight', align: 'right' },
              { text: ' kilometers from the gate.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Read decimals digit by digit so 3.9 ("three point nine") never sounds smaller than 3.12 ("three point one two"). In everyday talk, "0.8" is often "point eight," and "percent" never adds -s.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The typhoon moved at ' },
              { text: 'two point five', tone: 'b' },
              { text: ' kilometers per hour.' },
            ],
          },
          {
            parts: [
              { text: 'A regular bottle holds ' },
              { text: 'zero point five', tone: 'b' },
              { text: ' liters of green tea.' },
            ],
          },
          {
            parts: [
              { text: 'The new battery lasted ' },
              { text: 'nine point four two', tone: 'b' },
              { text: ' hours.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What rating does that Kyoto bakery have online?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "It's " },
              { text: 'four point eight five', tone: 'b' },
              { text: ' out of five!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Saying percentages without -s',
        explain:
          'Say the number plus singular percent. Never add -s to percent, even for big numbers.',
        heroes: [
          {
            parts: [
              { text: 'Online orders rose ' },
              { text: 'twelve point five', tone: 'a', arrow: 'decimal number', align: 'right' },
              { text: ' ' },
              { text: 'percent', tone: 'b', arrow: 'no -s ever', pos: 'top' },
              { text: ' this spring.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Sales tax on takeout food is ' },
              { text: 'eight percent', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'This jacket is ' },
              { text: 'thirty percent', tone: 'b' },
              { text: ' off today.' },
            ],
          },
          {
            parts: [
              { text: 'My phone is down to ' },
              { text: 'five percent', tone: 'b' },
              { text: ' battery.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How did the Tokyo coffee shop do this quarter?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Morning orders jumped ' },
              { text: 'twelve point five percent', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Read fractions as top regular number + bottom order number, adding -s for two or more ("three fifths").',
      'Read decimals digit by digit after "point" (3.97 is "three point nine seven," never "ninety-seven").',
      'Always say singular "percent" after any number ("twelve point five percent," never "percents").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Writing fractions in words',
        instruction: 'Write how you say each fraction aloud.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'About',
          cue: '1/2',
          answer: 'half',
          after: 'of the class walks.',
        },
        transformItems: [
          {
            id: '076-t1',
            before: 'Only',
            cue: '1/4',
            accepted: ['a quarter', 'one quarter', 'one fourth', 'a fourth'],
            displayAnswer: 'a quarter',
            after: 'of the seats are open.',
          },
          {
            id: '076-t2',
            before: 'Roughly',
            cue: '3/5',
            accepted: ['three fifths', 'three-fifths'],
            displayAnswer: 'three fifths',
            after: 'of our team works remotely.',
          },
          {
            id: '076-t3',
            before: 'Almost',
            cue: '2/3',
            accepted: ['two thirds', 'two-thirds'],
            displayAnswer: 'two thirds',
            after: 'of the riders tap a phone.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Reading decimals cleanly',
        instruction: 'Tap the natural spoken form of each decimal.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The cafe scored 3.97, or',
          options: ['three point nine seven', 'three point ninety-seven'],
          circled: 'three point nine seven',
          after: 'stars.',
        },
        slashItems: [
          {
            id: '076-s1',
            speakerA: 'How far is the temple from here?',
            before: 'The map says 1.25 km, so',
            options: ['one point two five', 'one point twenty-five'],
            correct: 'one point two five',
            after: 'kilometers.',
          },
          {
            id: '076-s2',
            speakerA: 'What was the score?',
            before: 'It got 4.68, or',
            options: ['four point sixty-eight', 'four point six eight'],
            correct: 'four point six eight',
            after: 'out of five.',
          },
          {
            id: '076-s3',
            speakerA: 'How big is this tea bottle?',
            before: "It's 0.5 liters, or",
            options: ['zero point five', 'zero five'],
            correct: 'zero point five',
            after: 'liters.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Checking percent endings',
        instruction: 'Tap the clean percentage phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Takeout snacks are',
          options: ['twenty percent', 'twenty percents'],
          circled: 'twenty percent',
          after: 'off after 8 PM.',
        },
        slashItems: [
          {
            id: '076-s4',
            speakerA: 'How much did delivery orders grow?',
            before: 'They rose',
            options: ['twelve point five percent', 'twelve point five percents'],
            correct: 'twelve point five percent',
            after: 'in April.',
          },
          {
            id: '076-s5',
            speakerA: 'Is there a sale at the bookstore?',
            before: 'Yes, all notebooks are',
            options: ['fifteen percents', 'fifteen percent'],
            correct: 'fifteen percent',
            after: 'off today.',
          },
          {
            id: '076-s6',
            speakerA: 'How full is your phone battery?',
            before: 'It is at',
            options: ['ninety percent', 'ninety percents'],
            correct: 'ninety percent',
            after: 'right now.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '076-own',
      cue: 'Write a short fact about your work, study, or town using a fraction, decimal, or percent in words.',
      example: 'About three fifths of my coworkers take the train, and ten percent bike.',
      placeholder: 'e.g. Twenty percent of our team works from Osaka.',
      checkRule: {
        groups: [
          [
            '\\b(half|quarter|quarters|third|thirds|fourth|fourths|fifth|fifths|point\\s+[a-z0-9]+|percent)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Include a spoken fraction (half, quarter, thirds, fifths), "point ...", or "percent".',
        success: 'Clean numbers! Reading stats aloud just got much easier.',
      },
    },
  },

  /* =====================================================================
   * 077. Deadlines and stretches of time
   * ===================================================================== */
  {
    id: '077',
    number: 77,
    sectionId: 6,
    stage: 3,
    title: 'Deadlines and stretches of time',
    subtitle: 'by = deadline (by 4:30); until = continues up to (open until 5).',
    patternPreview: 'by / until, during / while, for',
    coverLeft: 'assets/grammar/ch-077-a.jpg',
    coverRight: 'assets/grammar/ch-077-b.jpg',
    searchTerms:
      '077 77 deadlines and stretches of time by / until, during / while, for 1. by = deadline (by 4:30); until = continues up to (open until 5). 2. during + named event (during the flight) vs. while + ongoing action (while the lights are',
    colorKey: {
      aLabel: 'Deadline / event',
      bLabel: 'Stretch / ongoing',
    },
    points: [
      {
        number: 1,
        title: 'by (deadline) vs. until (keeps going)',
        explain:
          'Use by for a finish-before deadline. Use until when something keeps going right up to that time.',
        image: {
          src: 'assets/grammar/ch-077-a.jpg',
          alt: 'Japanese neighborhood post office clock showing 4:30 before 5:00 closing',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The post office stays open ' },
              { text: 'until 5', tone: 'b', arrow: 'keeps going to 5', align: 'right' },
              { text: ', so drop the parcel ' },
              { text: 'by 4:30', tone: 'a', arrow: 'deadline limit', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the right time word for the job',
          headers: [
            { label: 'Time word' },
            { label: 'What it marks' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'by', tone: 'a' },
              { text: 'deadline (no later than)' },
              { text: 'Send the slides by Friday.' },
            ],
            [
              { text: 'until', tone: 'b' },
              { text: 'continues up to a stop' },
              { text: 'Stay inside until the rain stops.' },
            ],
            [
              { text: 'during', tone: 'a' },
              { text: 'inside a named event' },
              { text: "Don't text during the movie." },
            ],
            [
              { text: 'while', tone: 'b' },
              { text: 'with a person + ongoing action' },
              { text: 'Stretch while you wait.' },
            ],
            [
              { text: 'for', tone: 'b' },
              { text: 'a counted length of time' },
              { text: 'We stayed in Kyoto for three days.' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Quick test: ask if the action stops at that clock time or finishes before it. "Open until 5" keeps going right up to 5; "drop it off by 4:30" means 4:30 is the cutoff.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Please turn in the expense form ' },
              { text: 'by', tone: 'a' },
              { text: ' Wednesday noon.' },
            ],
          },
          {
            parts: [
              { text: 'That ramen shop stays open ' },
              { text: 'until', tone: 'b' },
              { text: ' midnight.' },
            ],
          },
          {
            parts: [
              { text: 'I will be at my desk ' },
              { text: 'until', tone: 'b' },
              { text: ' six, so call me ' },
              { text: 'by', tone: 'a' },
              { text: ' five-thirty.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When do I need to mail this parcel to Hokkaido?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The counter is open ' },
              { text: 'until', tone: 'b' },
              { text: ' 5, so drop it off ' },
              { text: 'by', tone: 'a' },
              { text: ' 4:30.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'during (event) vs. while (action)',
        explain:
          'Put a named event right after during. Put a person and ongoing action after while.',
        image: {
          src: 'assets/grammar/ch-077-b.jpg',
          alt: 'Passenger reading quietly on a flight to Sapporo while cabin lights dim',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Please stay seated ' },
              { text: 'during the flight', tone: 'a', arrow: 'named event', align: 'right' },
              { text: ', especially ' },
              { text: 'while the lights are off', tone: 'b', arrow: 'person + action', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never put an action after "during" ("while I was flying," never "during I was flying"), and never put a length of time after "during" ("for three days," never "during three days").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Keep your phone silent ' },
              { text: 'during', tone: 'a' },
              { text: ' the concert.' },
            ],
          },
          {
            parts: [
              { text: 'Ken listened to a podcast ' },
              { text: 'while', tone: 'b' },
              { text: ' he walked to the station.' },
            ],
          },
          {
            parts: [
              { text: 'It poured ' },
              { text: 'during', tone: 'a' },
              { text: ' rush hour, ' },
              { text: 'while', tone: 'b' },
              { text: ' we were waiting for a cab.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you sleep on the overnight bus to Osaka?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A little ' },
              { text: 'during', tone: 'a' },
              { text: ' the ride, ' },
              { text: 'while', tone: 'b' },
              { text: ' the highway was smooth.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'for + length of time',
        explain:
          'Use for right before a counted length of time, like twenty minutes or three days.',
        heroes: [
          {
            parts: [
              { text: 'Ren stayed in Fukuoka ' },
              { text: 'for three days', tone: 'b', arrow: 'length of time', align: 'left' },
              { text: ' on a work trip.' },
            ],
          },
          {
            parts: [
              { text: 'I napped on the Shinkansen ' },
              { text: 'for forty minutes', tone: 'b', arrow: 'how long', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'We waited in the ramen line ' },
              { text: 'for', tone: 'b' },
              { text: ' twenty minutes.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki lived in Kobe ' },
              { text: 'for', tone: 'b' },
              { text: ' four years.' },
            ],
          },
          {
            parts: [
              { text: 'Let the tea steep ' },
              { text: 'for', tone: 'b' },
              { text: ' two minutes.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How long are you visiting Sapporo?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Just ' },
              { text: 'for', tone: 'b' },
              { text: ' three days, then I fly back Sunday night.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "by" for a finish-before deadline ("by 4:30") and "until" when something keeps going ("open until 5").',
      'Put a named event after "during" ("during the flight") and a person + action after "while" ("while waiting").',
      'Use "for" right before a counted length of time ("for forty minutes," "for three days").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'by vs. until',
        instruction: 'Tap by for a deadline or until for a continuing stretch.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Please reply to the client',
          options: ['by', 'until'],
          circled: 'by',
          after: '5 PM today.',
        },
        slashItems: [
          {
            id: '077-s1',
            speakerA: 'When does the bakery close?',
            before: 'It stays open',
            options: ['by', 'until'],
            correct: 'until',
            after: 'seven on weekdays.',
          },
          {
            id: '077-s2',
            speakerA: 'When should we reach the boarding gate?',
            before: 'We need to be there',
            options: ['by', 'until'],
            correct: 'by',
            after: '8:20 AM.',
          },
          {
            id: '077-s3',
            speakerA: 'Are you leaving now?',
            before: 'No, I am going to wait here',
            options: ['by', 'until'],
            correct: 'until',
            after: 'the rain slows down.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'during vs. while',
        instruction: 'Tap during before a named event or while before an action.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Please silence your phone',
          options: ['during', 'while'],
          circled: 'during',
          after: 'the movie.',
        },
        slashItems: [
          {
            id: '077-s4',
            speakerA: 'When did you read my message?',
            before: 'I read it',
            options: ['during', 'while'],
            correct: 'while',
            after: 'I was riding the subway.',
          },
          {
            id: '077-s5',
            speakerA: 'Was Shibuya busy?',
            before: 'It was packed',
            options: ['during', 'while'],
            correct: 'during',
            after: 'the evening rush.',
          },
          {
            id: '077-s6',
            speakerA: 'How do you learn new words?',
            before: 'I listen to podcasts',
            options: ['during', 'while'],
            correct: 'while',
            after: 'I walk to work.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Fixing length-of-time phrases',
        instruction: 'Rewrite each phrase cleanly with for, during, or while.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'We stayed in Kyoto',
          cue: 'during three days',
          answer: 'for three days',
        },
        transformItems: [
          {
            id: '077-t1',
            before: 'Ken waited at the gate',
            cue: 'during twenty minutes',
            accepted: ['for twenty minutes', 'for 20 minutes'],
            displayAnswer: 'for twenty minutes',
          },
          {
            id: '077-t2',
            before: 'Hana studied English',
            cue: 'during two years',
            accepted: ['for two years', 'for 2 years'],
            displayAnswer: 'for two years',
          },
          {
            id: '077-t3',
            before: 'I drank hot tea',
            cue: 'during I was reading',
            accepted: ['while i was reading'],
            displayAnswer: 'while I was reading',
          },
        ],
      },
    ],
    yourTurn: {
      id: '077-own',
      cue: 'Write one line about your week using by, until, during, while, or for.',
      example: 'I need to send my slides by four, so I will work at the cafe until three.',
      placeholder: 'e.g. I study English for twenty minutes while riding the train.',
      checkRule: {
        groups: [['\\b(by|until|during|while|for)\\b']],
        minWords: 5,
        hint: 'Use at least one time linker: by, until, during, while, or for.',
        success: 'Spot-on timing! Your deadlines and time stretches are crystal clear.',
      },
    },
  },

  /* =====================================================================
   * 078. Almost zero without "not"
   * ===================================================================== */
  {
    id: '078',
    number: 78,
    sectionId: 6,
    stage: 3,
    title: 'Almost zero without "not"',
    subtitle: "Use hardly and barely with positive verbs (could hardly hear, never couldn't hardly).",
    patternPreview: 'hardly, barely, rarely; hard vs. hardly',
    coverLeft: 'assets/grammar/ch-078-a.jpg',
    coverRight: 'assets/grammar/ch-078-b.jpg',
    searchTerms:
      '078 78 almost zero without "not" hardly, barely, rarely; hard vs. hardly 1. use hardly and barely with positive verbs (could hardly hear, never couldn\'t hardly). 2. separate works hard (effort, after verb) from hardly works (almost n',
    colorKey: {
      aLabel: 'Almost-zero word',
      bLabel: 'Positive verb / effort',
    },
    points: [
      {
        number: 1,
        title: 'hardly and barely with positive verbs',
        explain:
          'Hardly, barely, and rarely already mean almost not, so always pair them with a positive verb.',
        image: {
          src: 'assets/grammar/ch-078-a.jpg',
          alt: 'Commuter on a noisy Tokyo train straining to hear a phone call',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'could', tone: 'b', arrow: 'stay positive', align: 'right' },
              { text: ' ' },
              { text: 'hardly', tone: 'a', arrow: 'almost not', pos: 'top' },
              { text: ' hear Sora on the noisy train.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'barely', tone: 'a', arrow: 'just almost not', align: 'right' },
              { text: ' caught the last express to Yokohama.' },
            ],
          },
        ],
        build: {
          caption: 'Keep the verb positive with almost-zero words',
          headers: [
            { label: 'Positive starter', tone: 'b' },
            { label: 'Almost-zero word', tone: 'a' },
            { label: 'Meaning' },
          ],
          rows: [
            [
              { text: 'I could', tone: 'b' },
              { text: 'hardly hear', tone: 'a' },
              { text: 'almost could not hear' },
            ],
            [
              { text: 'She', tone: 'b' },
              { text: 'hardly has time', tone: 'a' },
              { text: 'almost never has time' },
            ],
            [
              { text: 'We', tone: 'b' },
              { text: 'barely made it', tone: 'a' },
              { text: 'made it with seconds left' },
            ],
            [
              { text: 'Ken', tone: 'b' },
              { text: 'rarely eats out', tone: 'a' },
              { text: 'almost never eats out' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never stack "can\'t" or "don\'t" with "hardly" or "barely" ("I can hardly see," never "I can\'t hardly see"), and keep "work hard" (effort) separate from "hardly work" (almost zero).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'It was so foggy on Mount Fuji that we ' },
              { text: 'could', tone: 'b' },
              { text: ' ' },
              { text: 'barely', tone: 'a' },
              { text: ' see the trail.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: 'rarely', tone: 'a' },
              { text: ' ' },
              { text: 'misses', tone: 'b' },
              { text: ' her morning run.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'hardly', tone: 'a' },
              { text: ' ' },
              { text: 'slept', tone: 'b' },
              { text: ' before my flight to Osaka.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you catch the 7:40 express?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'barely', tone: 'a' },
              { text: ' ' },
              { text: 'made', tone: 'b' },
              { text: ' it! The doors closed right behind me.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'work hard (effort) vs. hardly work (almost zero)',
        explain:
          'Put hard AFTER the verb for strong effort. Put hardly BEFORE the verb to mean almost none.',
        image: {
          src: 'assets/grammar/ch-078-b.jpg',
          alt: 'Busy designer working hard at a Tokyo desk with a quick cup of tea',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Sora works ' },
              { text: 'hard', tone: 'b', arrow: 'effort, after verb', align: 'right' },
              { text: ' all week, so she ' },
              { text: 'hardly', tone: 'a', arrow: 'almost zero, before', align: 'left' },
              { text: ' has time to cook.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why doesn\'t "hardly" mean "in a hard way"? Even though most -ly words mean "how," "hardly" drifted to mean "almost zero." For strong effort, "hard" stays plain right after the verb ("study hard").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ren practiced ' },
              { text: 'hard', tone: 'b' },
              { text: ' for the Tokyo marathon.' },
            ],
          },
          {
            parts: [
              { text: 'It rained ' },
              { text: 'hard', tone: 'b' },
              { text: ' last night, so we ' },
              { text: 'hardly', tone: 'a' },
              { text: ' went outside.' },
            ],
          },
          {
            parts: [
              { text: 'My old heater ' },
              { text: 'hardly', tone: 'a' },
              { text: ' works anymore.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Does Taro still go to that Shibuya gym?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He works so ' },
              { text: 'hard', tone: 'b' },
              { text: ' lately that he ' },
              { text: 'hardly', tone: 'a' },
              { text: ' goes once a month.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'One negative word per thought',
        explain:
          'Pair hardly with any, anyone, or ever instead of no, nobody, or not.',
        heroes: [
          {
            parts: [
              { text: 'There was ' },
              { text: 'hardly any', tone: 'a', arrow: 'not "hardly no"', align: 'right' },
              { text: ' line at the ramen shop.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'hardly ever', tone: 'a', arrow: 'almost never', align: 'right' },
              { text: ' take taxis in Tokyo.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'There was ' },
              { text: 'hardly anyone', tone: 'a' },
              { text: ' at the shrine at 6 AM.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'have', tone: 'b' },
              { text: ' ' },
              { text: 'hardly any', tone: 'a' },
              { text: ' cash left on my IC card.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'hardly ever', tone: 'a' },
              { text: ' drinks soda.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Was the park crowded this morning?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not at all! There was ' },
              { text: 'hardly anyone', tone: 'a' },
              { text: ' there.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Pair "hardly," "barely," and "rarely" with positive verbs ("I could hardly hear," never "couldn\'t hardly").',
      'Put "hard" after the verb for effort ("work hard") and "hardly" before it for almost zero ("hardly work").',
      'Keep one negative per thought: pair "hardly" with "any," "anyone," or "ever" ("hardly ever").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Keeping the verb positive',
        instruction: 'Tap the clean form with no double negative.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The train was loud, so I',
          options: ['could hardly hear', "couldn't hardly hear"],
          circled: 'could hardly hear',
          after: 'my friend.',
        },
        slashItems: [
          {
            id: '078-s1',
            speakerA: 'Are you hungry after the hike?',
            before: 'Yes! I',
            options: ['barely ate', "didn't barely eat"],
            correct: 'barely ate',
            after: 'anything for breakfast.',
          },
          {
            id: '078-s2',
            speakerA: 'Can you read that small menu?',
            before: 'Sorry, I',
            options: ['can hardly see', "can't hardly see"],
            correct: 'can hardly see',
            after: 'it without my glasses.',
          },
          {
            id: '078-s3',
            speakerA: 'Does Ren drive in Tokyo?',
            before: 'No, he',
            options: ['rarely drives', "doesn't rarely drive"],
            correct: 'rarely drives',
            after: 'downtown.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'hard vs. hardly',
        instruction: 'Tap hard (effort) or hardly (almost zero).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki studied',
          options: ['hard', 'hardly'],
          circled: 'hard',
          after: 'for her interview.',
        },
        slashItems: [
          {
            id: '078-s4',
            speakerA: 'How was work this week?',
            before: 'Super busy, so I',
            options: ['hard', 'hardly'],
            correct: 'hardly',
            after: 'had time for lunch.',
          },
          {
            id: '078-s5',
            speakerA: 'Should I take an umbrella?',
            before: 'Yes, it is raining really',
            options: ['hard', 'hardly'],
            correct: 'hard',
            after: 'outside.',
          },
          {
            id: '078-s6',
            speakerA: 'Is your old coffee grinder okay?',
            before: 'Not really, it',
            options: ['hard', 'hardly'],
            correct: 'hardly',
            after: 'turns on anymore.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Removing double negatives',
        instruction: 'Fix each double negative into a clean positive phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: "couldn't hardly sleep",
          answer: 'could hardly sleep',
          after: 'last night.',
        },
        transformItems: [
          {
            id: '078-t1',
            before: 'There',
            cue: "isn't hardly any",
            accepted: ['is hardly any', "'s hardly any"],
            displayAnswer: 'is hardly any',
            after: 'oat milk left.',
          },
          {
            id: '078-t2',
            before: 'We',
            cue: "didn't barely catch",
            accepted: ['barely caught'],
            displayAnswer: 'barely caught',
            after: 'the last ferry.',
          },
          {
            id: '078-t3',
            before: 'I',
            cue: "don't hardly ever",
            accepted: ['hardly ever'],
            displayAnswer: 'hardly ever',
            after: 'eat late at night.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '078-own',
      cue: 'Write one true line about your week using hardly, barely, or rarely with a positive verb.',
      example: 'I worked hard all week, so I barely had time to clean my apartment.',
      placeholder: 'e.g. I hardly ever miss my morning train.',
      checkRule: {
        groups: [['\\b(hardly|barely|rarely)\\b']],
        minWords: 5,
        hint: 'Use hardly, barely, or rarely with a positive verb (no not or never).',
        success: 'Clean and natural! One almost-zero word does all the work.',
      },
    },
  },

  /* =====================================================================
   * 079. Two-word everyday actions and where it / them goes
   * ===================================================================== */
  {
    id: '079',
    number: 79,
    sectionId: 6,
    stage: 3,
    title: 'Two-word everyday actions and where it / them goes',
    subtitle: 'Verb + small word forms a new meaning; only the verb changes tense (ate out, got up).',
    patternPreview: 'pick up, pick it up',
    coverLeft: 'assets/grammar/ch-079-a.jpg',
    coverRight: 'assets/grammar/ch-079-b.jpg',
    searchTerms:
      '079 79 two-word everyday actions and where it / them goes pick up, pick it up 1. verb + small word forms a new meaning; only the verb changes tense (ate out, got up). 2. splitting verbs put nouns middle or end (pick up the card / pick the',
    colorKey: {
      aLabel: 'Two-word action',
      bLabel: 'Middle pronoun',
    },
    points: [
      {
        number: 1,
        title: 'Verb + small word = one new meaning',
        explain:
          'A verb plus a small word creates a fresh everyday meaning. Only the verb changes for past time.',
        image: {
          src: 'assets/grammar/ch-079-a.jpg',
          alt: 'Friends eating dinner out at a warm ramen shop in Shibuya',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'We ' },
              { text: 'ate out', tone: 'a', arrow: 'only verb changes', align: 'right' },
              { text: ' in Shibuya after Ken ' },
              { text: 'got up', tone: 'a', arrow: 'past of get up', align: 'left' },
              { text: ' late.' },
            ],
          },
        ],
        build: {
          caption: 'Only the first word changes for past time',
          headers: [
            { label: 'Now', tone: 'a' },
            { label: 'Past', tone: 'a' },
            { label: 'Plain meaning' },
          ],
          rows: [
            [
              { text: 'get up', tone: 'a' },
              { text: 'got up', tone: 'a' },
              { text: 'leave bed' },
            ],
            [
              { text: 'eat out', tone: 'a' },
              { text: 'ate out', tone: 'a' },
              { text: 'eat at a restaurant' },
            ],
            [
              { text: 'pick up', tone: 'a' },
              { text: 'picked up', tone: 'a' },
              { text: 'lift or collect' },
            ],
            [
              { text: 'turn off', tone: 'a' },
              { text: 'turned off', tone: 'a' },
              { text: 'switch power off' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'woke up', tone: 'a' },
              { text: ' at six to catch the Kyoto train.' },
            ],
          },
          {
            parts: [
              { text: 'Let us ' },
              { text: 'eat out', tone: 'a' },
              { text: ' near Nakameguro tonight.' },
            ],
          },
          {
            parts: [
              { text: 'The rain ' },
              { text: 'cleared up', tone: 'a' },
              { text: ' right before sunset.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you cook dinner last night?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, we ' },
              { text: 'ate out', tone: 'a' },
              { text: ' at a small soba shop by the station.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Nouns go in the middle or at the end',
        explain:
          'With a full thing name, splitting actions work both ways: pick up the card or pick the card up.',
        image: {
          src: 'assets/grammar/ch-079-b.jpg',
          alt: 'Friend picking up a dropped Suica IC card outside a Tokyo ticket gate',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'picked up', tone: 'a', arrow: 'thing at end', align: 'right' },
              { text: ' the Suica card by the gate.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'picked', tone: 'a', arrow: 'or split around', align: 'right' },
              { text: ' the Suica card ' },
              { text: 'up', tone: 'a', arrow: 'same meaning', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Please ' },
              { text: 'take off', tone: 'a' },
              { text: ' your shoes at the doorway.' },
            ],
          },
          {
            parts: [
              { text: 'Please ' },
              { text: 'take', tone: 'a' },
              { text: ' your shoes ' },
              { text: 'off', tone: 'a' },
              { text: ' at the doorway.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'turned', tone: 'a' },
              { text: ' the kitchen light ' },
              { text: 'off', tone: 'a' },
              { text: ' before leaving.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can you ' },
              { text: 'turn down', tone: 'a' },
              { text: ' the TV a little?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sure, I will ' },
              { text: 'turn', tone: 'a' },
              { text: ' the volume ' },
              { text: 'down', tone: 'a' },
              { text: ' right now.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Put it / them / him / her ALWAYS in the middle',
        explain:
          'When you swap the thing for it, them, him, or her, always tuck that short word in the middle.',
        heroes: [
          {
            parts: [
              { text: 'Your Suica fell out, so I picked ' },
              { text: 'it', tone: 'b', arrow: 'always middle', align: 'left' },
              { text: ' up for you.' },
            ],
          },
          {
            parts: [
              { text: 'My wet shoes are by the door, so I will put ' },
              { text: 'them', tone: 'b', arrow: 'never at end', align: 'left' },
              { text: ' away.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why "pick it up," never "pick up it"? Spoken English likes strong stress at the end. Tiny words like "it" and "them" feel too light to end the phrase, so they tuck inside: "pick it UP," "turn it OFF."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The room is cold, so please turn ' },
              { text: 'it', tone: 'b' },
              { text: ' up.' },
            ],
          },
          {
            parts: [
              { text: 'Those bento boxes are empty; let us throw ' },
              { text: 'them', tone: 'b' },
              { text: ' out.' },
            ],
          },
          {
            parts: [
              { text: 'Your scarf looks warm; put ' },
              { text: 'it', tone: 'b' },
              { text: ' on!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you remember to turn off the rice cooker?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I ' },
              { text: 'turned ', tone: 'a' },
              { text: 'it', tone: 'b' },
              { text: ' off', tone: 'a' },
              { text: ' right after breakfast.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Verb + small word makes one new meaning, and only the verb changes tense ("got up," "ate out").',
      'Full thing names go in the middle or at the end ("pick up the card" / "pick the card up").',
      'Always tuck "it," "them," "him," or "her" in the middle ("pick it up," "put them away").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Changing two-word actions to the past',
        instruction: 'Shift only the first word into the past.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Yesterday I',
          cue: 'get up',
          answer: 'got up',
          after: 'at six.',
        },
        transformItems: [
          {
            id: '079-t1',
            before: 'Last Friday we',
            cue: 'eat out',
            accepted: ['ate out'],
            displayAnswer: 'ate out',
            after: 'in Ebisu.',
          },
          {
            id: '079-t2',
            before: 'Sora',
            cue: 'wake up',
            accepted: ['woke up'],
            displayAnswer: 'woke up',
            after: 'early for her flight.',
          },
          {
            id: '079-t3',
            before: 'Ken',
            cue: 'pick up',
            accepted: ['picked up'],
            displayAnswer: 'picked up',
            after: 'some pastries on the way.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Checking two-word action order',
        instruction: 'Tap the natural everyday line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Could you',
          options: ['fill out this form', 'out fill this form'],
          circled: 'fill out this form',
          after: 'please?',
        },
        slashItems: [
          {
            id: '079-s1',
            speakerA: 'It is chilly outside.',
            before: 'Do not forget to',
            options: ['put your coat on', 'on put your coat'],
            correct: 'put your coat on',
            after: 'before heading out.',
          },
          {
            id: '079-s2',
            speakerA: 'That alarm is loud!',
            before: 'Sorry, I will',
            options: ['turn off the alarm', 'off turn the alarm'],
            correct: 'turn off the alarm',
            after: 'right now.',
          },
          {
            id: '079-s3',
            speakerA: 'We are inside the ryokan now.',
            before: 'Let us',
            options: ['take our shoes off', 'off take our shoes'],
            correct: 'take our shoes off',
            after: 'at the entrance.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Tucking it / them in the middle',
        instruction: 'Swap the thing for it or them in the right spot.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'pick up the card',
          answer: 'pick it up',
        },
        transformItems: [
          {
            id: '079-t4',
            cue: 'turn off the AC',
            accepted: ['turn it off'],
            displayAnswer: 'turn it off',
          },
          {
            id: '079-t5',
            cue: 'put away the bowls',
            accepted: ['put them away'],
            displayAnswer: 'put them away',
          },
          {
            id: '079-t6',
            cue: 'put on your jacket',
            accepted: ['put it on'],
            displayAnswer: 'put it on',
          },
        ],
      },
    ],
    yourTurn: {
      id: '079-own',
      cue: 'Write a short sentence using a two-word action with it or them in the middle (like pick it up, turn it off, or put them away).',
      example: 'My phone buzzed during the meeting, so I turned it off right away.',
      placeholder: 'e.g. I dropped my Suica, so Ken picked it up.',
      checkRule: {
        groups: [
          [
            '\\b(pick|picked|turn|turned|put|take|took|throw|threw|fill|filled|look|looked|clean|cleaned|wake|woke)\\s+(it|them|him|her)\\s+(up|off|on|out|away|down|in|back)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Tuck it, them, him, or her right in the middle (e.g., picked it up, turned it off).',
        success: 'Natural rhythm! Middle placement makes two-word actions sound effortless.',
      },
    },
  },

  /* =====================================================================
   * 080. Everyday action pairs people mix up
   * ===================================================================== */
  {
    id: '080',
    number: 80,
    sectionId: 6,
    stage: 3,
    title: 'Everyday action pairs people mix up',
    subtitle:
      'Direction: borrow from (coming to you) vs. lend to (going out); bring (toward here) vs..',
    patternPreview: 'borrow/lend, bring/take, hear/listen, do/make',
    coverLeft: 'assets/grammar/ch-080-a.jpg',
    coverRight: 'assets/grammar/ch-080-b.jpg',
    searchTerms:
      '080 80 everyday action pairs people mix up borrow/lend, bring/take, hear/listen, do/make 1. direction: borrow from (coming to you) vs. lend to (going out); bring (toward here) vs. take (away). 2. effort: automatic see / hear vs. focused look at / wa',
    colorKey: {
      aLabel: 'Inward / automatic / task',
      bLabel: 'Outward / focused / result',
    },
    points: [
      {
        number: 1,
        title: 'Direction: borrow/lend and bring/take',
        explain:
          'Borrow comes to you; lend goes out. Bring moves toward here; take moves away from here.',
        image: {
          src: 'assets/grammar/ch-080-a.jpg',
          alt: 'Coworker lending a phone charger across a bright Tokyo office desk',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Could I ' },
              { text: 'borrow', tone: 'a', arrow: 'coming to me', align: 'right' },
              { text: ' your charger? Sure, I can ' },
              { text: 'lend', tone: 'b', arrow: 'going to you', align: 'right' },
              { text: ' it to you.' },
            ],
          },
          {
            parts: [
              { text: 'Please ' },
              { text: 'bring', tone: 'a', arrow: 'toward here', align: 'right' },
              { text: ' snacks here, and ' },
              { text: 'take', tone: 'b', arrow: 'away from here', align: 'left' },
              { text: ' an umbrella when you go.' },
            ],
          },
        ],
        build: {
          caption: 'Four everyday pairs side by side',
          headers: [
            { label: 'Pair' },
            { label: 'Side A', tone: 'a' },
            { label: 'Side B', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Loans' },
              { text: 'borrow from (take in)', tone: 'a' },
              { text: 'lend to (give out)', tone: 'b' },
            ],
            [
              { text: 'Carrying' },
              { text: 'bring (toward here)', tone: 'a' },
              { text: 'take (away from here)', tone: 'b' },
            ],
            [
              { text: 'Senses' },
              { text: 'see / hear (automatic)', tone: 'a' },
              { text: 'look at / watch / listen to', tone: 'b' },
            ],
            [
              { text: 'Tasks vs. results' },
              { text: 'do homework / laundry', tone: 'a' },
              { text: 'make coffee / a mistake', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never say "borrow me." Picture the arrow: borrow pulls toward you ("Can I borrow it?"), while lend pushes out ("Lend me a pen"). Always keep "to" in "listen to music."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'lent', tone: 'b' },
              { text: ' her spare umbrella to Sam.' },
            ],
          },
          {
            parts: [
              { text: 'Can I ' },
              { text: 'borrow', tone: 'a' },
              { text: ' a pen from you for a second?' },
            ],
          },
          {
            parts: [
              { text: 'Don\'t forget to ' },
              { text: 'take', tone: 'b' },
              { text: ' your IC card when you leave.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Could I ' },
              { text: 'borrow', tone: 'a' },
              { text: ' your phone charger?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Of course! I can ' },
              { text: 'lend', tone: 'b' },
              { text: ' it to you until lunch.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Automatic see / hear vs. focused look at / watch / listen to',
        explain:
          'See and hear happen automatically. Look at, watch, and listen to mean you focus on purpose.',
        image: {
          src: 'assets/grammar/ch-080-b.jpg',
          alt: 'Traveler pausing on a station platform to listen to a staff announcement',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'heard', tone: 'a', arrow: 'automatic sound', align: 'right' },
              { text: ' an announcement, so I stopped to ' },
              { text: 'listen to', tone: 'b', arrow: 'focused + to', align: 'left' },
              { text: ' the staff.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'saw', tone: 'a' },
              { text: ' Mount Fuji from the Shinkansen window.' },
            ],
          },
          {
            parts: [
              { text: 'Let us ' },
              { text: 'look at', tone: 'b' },
              { text: ' the Kyoto bus map together.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'watches', tone: 'b' },
              { text: ' baseball on weekends.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you ' },
              { text: 'hear', tone: 'a' },
              { text: ' that station chime?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, wait, I am trying to ' },
              { text: 'listen to', tone: 'b' },
              { text: ' the platform number.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'do (tasks) vs. make (results)',
        explain:
          'Use do for chores, work, and general tasks. Use make when you create food, noise, or decisions.',
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'did', tone: 'a', arrow: 'chore or task', align: 'right' },
              { text: ' the dishes while Aoi ' },
              { text: 'made', tone: 'b', arrow: 'created food', align: 'left' },
              { text: ' hot miso soup.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Easy split for "do" vs. "make": "do" covers jobs and chores you tick off ("do homework," "do laundry"), while "make" creates a new result ("make coffee," "make a mistake").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina ' },
              { text: 'does', tone: 'a' },
              { text: ' her laundry on Sunday mornings.' },
            ],
          },
          {
            parts: [
              { text: 'Everyone ' },
              { text: 'makes', tone: 'b' },
              { text: ' a mistake sometimes.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'made', tone: 'b' },
              { text: ' a reservation at the izakaya for seven.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you ' },
              { text: 'done', tone: 'a' },
              { text: ' your English homework yet?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Almost! Let me ' },
              { text: 'make', tone: 'b' },
              { text: ' a cup of matcha first.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Check direction: "borrow" and "bring" come toward here; "lend" and "take" go away from here.',
      'Use "see" and "hear" for automatic senses; use "look at," "watch," and "listen to" for active focus.',
      'Use "do" for chores and tasks ("do the dishes") and "make" when you create results ("make soup").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'borrow/lend and bring/take',
        instruction: 'Tap the word that matches the right direction.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Could you',
          options: ['lend', 'borrow'],
          circled: 'lend',
          after: 'me 500 yen for the locker?',
        },
        slashItems: [
          {
            id: '080-s1',
            speakerA: 'My battery is at 3 percent.',
            before: 'May I',
            options: ['borrow', 'lend'],
            correct: 'borrow',
            after: 'your power bank?',
          },
          {
            id: '080-s2',
            speakerA: 'We are hosting dinner at our place!',
            before: 'Great, I will',
            options: ['bring', 'take'],
            correct: 'bring',
            after: 'some Kyoto sweets over.',
          },
          {
            id: '080-s3',
            speakerA: 'It might pour later downtown.',
            before: 'Okay, I will',
            options: ['bring', 'take'],
            correct: 'take',
            after: 'my folding umbrella with me.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'see/hear vs. look at/watch/listen to',
        instruction: 'Tap the verb that matches automatic vs. focused attention.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I love to',
          options: ['listen to', 'hear'],
          circled: 'listen to',
          after: 'lo-fi music on the train.',
        },
        slashItems: [
          {
            id: '080-s4',
            speakerA: 'Did anything wake you up?',
            before: 'Yes, I',
            options: ['heard', 'listened to'],
            correct: 'heard',
            after: 'thunder around 3 AM.',
          },
          {
            id: '080-s5',
            speakerA: 'Where is the Hachiko statue?',
            before: 'Hey,',
            options: ['look at', 'see'],
            correct: 'look at',
            after: 'the sign right above the gate.',
          },
          {
            id: '080-s6',
            speakerA: 'What do you do on rainy Sundays?',
            before: 'I stay home and',
            options: ['watch', 'see'],
            correct: 'watch',
            after: 'movies with hot tea.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'do vs. make',
        instruction: 'Tap do for tasks or make for results.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken needs to',
          options: ['do', 'make'],
          circled: 'do',
          after: 'his homework before dinner.',
        },
        slashItems: [
          {
            id: '080-s7',
            speakerA: 'Sorry about that typo in the email.',
            before: 'No worries, we all',
            options: ['do', 'make'],
            correct: 'make',
            after: 'mistakes when we rush.',
          },
          {
            id: '080-s8',
            speakerA: 'Are you free this morning?',
            before: 'After I',
            options: ['do', 'make'],
            correct: 'do',
            after: 'the laundry, yes!',
          },
          {
            id: '080-s9',
            speakerA: 'Is that izakaya busy on Fridays?',
            before: 'Very! Let us',
            options: ['do', 'make'],
            correct: 'make',
            after: 'a reservation tonight.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '080-own',
      cue: 'Write one everyday sentence using borrow, lend, listen to, do, or make.',
      example: 'I borrowed a charger from Yuki while listening to a podcast on the train.',
      placeholder: 'e.g. I made coffee and did my homework early.',
      checkRule: {
        groups: [
          [
            '\\b(borrow|borrowed|lend|lent|listen(?:ing|ed|s)?\\s+to|do|did|done|make|made)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use borrow, lend, listen to, do, or make in a full short sentence.',
        success: 'Clean pairing! You nailed the exact everyday verb.',
      },
    },
  },

  /* =====================================================================
   * 081. Stacking describing words in natural order
   * ===================================================================== */
  {
    id: '081',
    number: 81,
    sectionId: 6,
    stage: 3,
    title: 'Stacking describing words in natural order',
    subtitle: 'General opinion before specific opinion (a lovely, cozy cafe), both before facts.',
    patternPreview: 'opinion -> size -> shape -> age -> color -> material',
    coverLeft: 'assets/grammar/ch-081-a.jpg',
    coverRight: 'assets/grammar/ch-081-b.jpg',
    searchTerms:
      '081 81 stacking describing words in natural order opinion -> size -> shape -> age -> color -> material 1. general opinion before specific opinion (a lovely, cozy cafe), both before facts. 2. fact order: size -> shape -> age -> color -> material. 3. keep speech li',
    colorKey: {
      aLabel: 'Opinion first',
      bLabel: 'Facts in order',
    },
    points: [
      {
        number: 1,
        title: 'General opinion -> specific opinion -> facts',
        explain:
          'Put your general opinion first, then a specific opinion, and place all facts after opinions.',
        image: {
          src: 'assets/grammar/ch-081-a.jpg',
          alt: 'Cozy wooden neighborhood coffee shop on a narrow Kyoto backstreet',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'We found a ' },
              { text: 'lovely, cozy', tone: 'a', arrow: 'opinions first', align: 'right' },
              { text: ' ' },
              { text: 'wooden', tone: 'b', arrow: 'fact after', pos: 'top' },
              { text: ' cafe in Yanaka.' },
            ],
          },
          {
            parts: [
              { text: 'Ken bought a ' },
              { text: 'great', tone: 'a', arrow: 'opinion first', align: 'right' },
              { text: ' ' },
              { text: 'new black', tone: 'b', arrow: 'age then color', pos: 'top' },
              { text: ' backpack.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'We ate at a ' },
              { text: 'nice, quiet', tone: 'a' },
              { text: ' ' },
              { text: 'little', tone: 'b' },
              { text: ' noodle shop.' },
            ],
          },
          {
            parts: [
              { text: 'Maya wore a ' },
              { text: 'pretty', tone: 'a' },
              { text: ' ' },
              { text: 'light blue', tone: 'b' },
              { text: ' raincoat.' },
            ],
          },
          {
            parts: [
              { text: 'That is a ' },
              { text: 'charming', tone: 'a' },
              { text: ' ' },
              { text: 'old stone', tone: 'b' },
              { text: ' bridge in Kyoto.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where should we grab matcha this afternoon?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I know a ' },
              { text: 'lovely, cozy', tone: 'a' },
              { text: ' ' },
              { text: 'old wooden', tone: 'b' },
              { text: ' tea house near the shrine.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Fact order: size -> shape -> age -> color -> material',
        explain:
          'Line up facts in order: size, shape, age, color, and material closest to the thing.',
        image: {
          src: 'assets/grammar/ch-081-b.jpg',
          alt: 'Small round vintage wooden bowl displayed at a Kyoto craft market',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Hana picked a ' },
              { text: 'small round', tone: 'b', arrow: 'size then shape', align: 'right' },
              { text: ' vintage ' },
              { text: 'wooden', tone: 'b', arrow: 'material last', align: 'left' },
              { text: ' bowl.' },
            ],
          },
        ],
        build: {
          caption: 'Natural order from opinion to material',
          headers: [
            { label: 'Opinion', tone: 'a' },
            { label: 'Size / Shape', tone: 'b' },
            { label: 'Age / Color', tone: 'b' },
            { label: 'Material + Thing', tone: 'b' },
          ],
          rows: [
            [
              { text: 'lovely', tone: 'a' },
              { text: 'small', tone: 'b' },
              { text: 'old', tone: 'b' },
              { text: 'wooden temple', tone: 'b' },
            ],
            [
              { text: 'charming', tone: 'a' },
              { text: 'round', tone: 'b' },
              { text: 'vintage', tone: 'b' },
              { text: 'ceramic bowl', tone: 'b' },
            ],
            [
              { text: 'nice', tone: 'a' },
              { text: 'big', tone: 'b' },
              { text: 'black', tone: 'b' },
              { text: 'leather bag', tone: 'b' },
            ],
            [
              { text: 'cute', tone: 'a' },
              { text: 'tiny', tone: 'b' },
              { text: 'new white', tone: 'b' },
              { text: 'cotton pouch', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why does material sit closest to the thing? English puts permanent facts right against the object ("wooden bowl") and opinions first ("lovely wooden bowl"). Say "a nice big black bag," not "a black big nice bag."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Aoi bought a ' },
              { text: 'small square glass', tone: 'b' },
              { text: ' teapot.' },
            ],
          },
          {
            parts: [
              { text: 'There is a ' },
              { text: 'long dark wooden', tone: 'b' },
              { text: ' counter inside.' },
            ],
          },
          {
            parts: [
              { text: 'Ren packed his ' },
              { text: 'old brown leather', tone: 'b' },
              { text: ' camera case.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What did you buy at the Kyoto craft market?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A ' },
              { text: 'charming', tone: 'a' },
              { text: ' ' },
              { text: 'small round wooden', tone: 'b' },
              { text: ' soup bowl!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Keep everyday speech light (2 to 3 words)',
        explain:
          'In real conversation, stack just two or three describing words so your line sounds smooth.',
        heroes: [
          {
            parts: [
              { text: 'That is a ' },
              { text: 'cute', tone: 'a', arrow: 'opinion', align: 'right' },
              { text: ' ' },
              { text: 'little green', tone: 'b', arrow: 'size + color', pos: 'top' },
              { text: ' matcha tin.' },
            ],
          },
          {
            parts: [
              { text: 'He wears a ' },
              { text: 'warm', tone: 'a', arrow: 'opinion', align: 'right' },
              { text: ' ' },
              { text: 'gray wool', tone: 'b', arrow: 'color + material', pos: 'top' },
              { text: ' scarf.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'She brought a ' },
              { text: 'cool', tone: 'a' },
              { text: ' ' },
              { text: 'silver metal', tone: 'b' },
              { text: ' thermos.' },
            ],
          },
          {
            parts: [
              { text: 'We rented a ' },
              { text: 'bright', tone: 'a' },
              { text: ' ' },
              { text: 'new white', tone: 'b' },
              { text: ' compact car.' },
            ],
          },
          {
            parts: [
              { text: 'Taro found a ' },
              { text: 'neat', tone: 'a' },
              { text: ' ' },
              { text: 'vintage blue', tone: 'b' },
              { text: ' jacket.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Which bag is yours on the rack?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The ' },
              { text: 'small black canvas', tone: 'b' },
              { text: ' tote right on the left.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put your opinion before facts ("a lovely, cozy wooden cafe," "a great new black backpack").',
      'Order facts from outer to core: size, shape, age, color, then material closest to the thing.',
      'In everyday speech, stack just two or three describing words so your line stays light and natural.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Opinion before facts',
        instruction: 'Tap the phrase in natural English order.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'We stayed in a',
          options: ['lovely old ryokan', 'old lovely ryokan'],
          circled: 'lovely old ryokan',
          after: 'in Hakone.',
        },
        slashItems: [
          {
            id: '081-s1',
            speakerA: 'What is that new spot near Kichijoji?',
            before: 'It is a',
            options: ['cozy wooden cafe', 'wooden cozy cafe'],
            correct: 'cozy wooden cafe',
            after: 'with great pour-over coffee.',
          },
          {
            id: '081-s2',
            speakerA: 'I like your umbrella!',
            before: 'Thanks, it is a',
            options: ['clear cheap umbrella', 'nice clear umbrella'],
            correct: 'nice clear umbrella',
            after: 'from the station shop.',
          },
          {
            id: '081-s3',
            speakerA: 'Where did you get those postcards?',
            before: 'At a',
            options: ['tiny charming bookstore', 'charming tiny bookstore'],
            correct: 'charming tiny bookstore',
            after: 'near the river.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Putting facts in natural order',
        instruction: 'Reorder the describing words before the thing.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'a',
          cue: 'black / nice / big + bag',
          answer: 'nice big black bag',
        },
        transformItems: [
          {
            id: '081-t1',
            before: 'a',
            cue: 'wooden / small / round + table',
            accepted: ['small round wooden table'],
            displayAnswer: 'small round wooden table',
          },
          {
            id: '081-t2',
            before: 'a',
            cue: 'cotton / new / white + shirt',
            accepted: ['new white cotton shirt'],
            displayAnswer: 'new white cotton shirt',
          },
          {
            id: '081-t3',
            before: 'a',
            cue: 'leather / old / brown + wallet',
            accepted: ['old brown leather wallet'],
            displayAnswer: 'old brown leather wallet',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Natural light stacks in conversation',
        instruction: 'Tap the smooth everyday order.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Sora carries a',
          options: ['cute little green tin', 'green little cute tin'],
          circled: 'cute little green tin',
          after: 'of mints.',
        },
        slashItems: [
          {
            id: '081-s4',
            speakerA: 'What cup do you use at work?',
            before: 'A',
            options: ['ceramic white simple mug', 'simple white ceramic mug'],
            correct: 'simple white ceramic mug',
            after: 'from Osaka.',
          },
          {
            id: '081-s5',
            speakerA: 'Which scarf did Yuki buy?',
            before: 'The',
            options: ['soft gray wool scarf', 'wool gray soft scarf'],
            correct: 'soft gray wool scarf',
            after: 'in the window.',
          },
          {
            id: '081-s6',
            speakerA: 'How was the gift box?',
            before: 'It came in a',
            options: ['wooden neat square box', 'neat square wooden box'],
            correct: 'neat square wooden box',
            after: 'tied with red string.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '081-own',
      cue: 'Describe one object near you using 2 or 3 describing words in order (opinion -> size/age/color -> material).',
      example: 'I carry a nice small black leather wallet in my coat pocket.',
      placeholder: 'e.g. I drink tea from a cute small white ceramic mug.',
      checkRule: {
        groups: [
          [
            '\\b(nice|cute|lovely|cozy|warm|great|neat|soft|simple|pretty|cool|charming|small|little|big|tiny|long|round|square|new|old|vintage|black|white|blue|green|red|brown|gray|wooden|leather|cotton|wool|metal|glass|ceramic|canvas)\\s+(small|little|big|tiny|long|round|square|new|old|vintage|black|white|blue|green|red|brown|gray|wooden|leather|cotton|wool|metal|glass|ceramic|canvas)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Stack at least two describing words in order before a thing (e.g. small black leather bag).',
        success: 'Sounds totally natural! Opinion first, material closest to the thing.',
      },
    },
  },

  /* =====================================================================
   * 082. Showing big vs. small gaps in comparisons
   * ===================================================================== */
  {
    id: '082',
    number: 82,
    sectionId: 6,
    stage: 3,
    title: 'Showing big vs. small gaps in comparisons',
    subtitle: 'Small gap: a bit / a little / slightly + -er / more.',
    patternPreview: 'slightly / much, by far / one of',
    coverLeft: 'assets/grammar/ch-082-a.jpg',
    coverRight: 'assets/grammar/ch-082-b.jpg',
    searchTerms:
      '082 82 showing big vs. small gaps in comparisons slightly / much, by far / one of 1. small gap: a bit / a little / slightly + -er / more. 2. big gap: much / a lot / far + -er / more. 3. top rank: by far / easily or one of + the -est / most + ',
    colorKey: {
      aLabel: 'Small vs. big gap',
      bLabel: 'Top rank phrase',
    },
    points: [
      {
        number: 1,
        title: 'Small gaps: a bit, a little, slightly',
        explain:
          'Put a bit, a little, or slightly before -er or more to show a small difference.',
        image: {
          src: 'assets/grammar/ch-082-a.jpg',
          alt: 'Two steaming ramen bowls with slightly different prices on a counter menu',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'This ramen shop is ' },
              { text: 'slightly', tone: 'a', arrow: 'small gap', align: 'right' },
              { text: ' ' },
              { text: 'closer', tone: 'b', arrow: '-er after it', pos: 'top' },
              { text: ' to the station.' },
            ],
          },
          {
            parts: [
              { text: 'Oat milk is ' },
              { text: 'a bit', tone: 'a', arrow: 'casual small gap', align: 'right' },
              { text: ' more expensive than regular milk.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Today feels ' },
              { text: 'a little', tone: 'a' },
              { text: ' cooler than yesterday.' },
            ],
          },
          {
            parts: [
              { text: 'The new subway exit is ' },
              { text: 'slightly', tone: 'a' },
              { text: ' faster for my commute.' },
            ],
          },
          {
            parts: [
              { text: 'That curry bento is ' },
              { text: 'a bit', tone: 'a' },
              { text: ' spicier than usual.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is the express bus much cheaper than the train?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Only ' },
              { text: 'slightly', tone: 'a' },
              { text: ' cheaper, and it takes ' },
              { text: 'a little', tone: 'a' },
              { text: ' longer.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Big gaps: much, a lot, far',
        explain:
          'Put much, a lot, or far before -er or more for a big gap. Never use very.',
        image: {
          src: 'assets/grammar/ch-082-b.jpg',
          alt: 'Sleek Nozomi Shinkansen speeding past a slower local platform in Japan',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The Nozomi Shinkansen is ' },
              { text: 'much', tone: 'a', arrow: 'never "very"', align: 'right' },
              { text: ' ' },
              { text: 'faster', tone: 'b', arrow: 'big gap', pos: 'top' },
              { text: ' than the Kodama.' },
            ],
          },
          {
            parts: [
              { text: 'Rent in Shibuya is ' },
              { text: 'far', tone: 'a', arrow: 'huge gap', align: 'right' },
              { text: ' more expensive than in Kichijoji.' },
            ],
          },
        ],
        build: {
          caption: 'Sizing the gap cleanly',
          headers: [
            { label: 'How big' },
            { label: 'Booster', tone: 'a' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Small gap' },
              { text: 'a bit / a little / slightly', tone: 'a' },
              { text: 'slightly cheaper than', tone: 'b' },
            ],
            [
              { text: 'Big gap' },
              { text: 'much / a lot / far', tone: 'a' },
              { text: 'much faster than', tone: 'b' },
            ],
            [
              { text: 'Clear #1' },
              { text: 'by far / easily', tone: 'b' },
              { text: 'by far the busiest station', tone: 'b' },
            ],
            [
              { text: 'Top group' },
              { text: 'one of the', tone: 'b' },
              { text: 'one of the best shops (plural!)', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why not "very bigger"? "Very" boosts plain words ("very big"), while "-er / more" shows a gap between two things, so it needs gap words: "much," "a lot," or "far" ("much faster," never "very faster").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sapporo is ' },
              { text: 'a lot', tone: 'a' },
              { text: ' snowier than Tokyo in January.' },
            ],
          },
          {
            parts: [
              { text: 'My new apartment is ' },
              { text: 'much', tone: 'a' },
              { text: ' quieter at night.' },
            ],
          },
          {
            parts: [
              { text: 'Booking online is ' },
              { text: 'far', tone: 'a' },
              { text: ' easier than waiting at the counter.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Should we take the Kodama or the Nozomi to Osaka?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Take the Nozomi! It is ' },
              { text: 'much', tone: 'a' },
              { text: ' faster and ' },
              { text: 'a lot', tone: 'a' },
              { text: ' more convenient.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Top rank: by far, easily, one of the',
        explain:
          'Boost #1 with by far or easily. After one of the -est, always make the thing plural.',
        heroes: [
          {
            parts: [
              { text: 'Tokyo Station is ' },
              { text: 'easily', tone: 'b', arrow: 'clear #1', align: 'right' },
              { text: ' ' },
              { text: 'one of the busiest', tone: 'a', arrow: 'top group', pos: 'top' },
              { text: ' ' },
              { text: 'hubs', tone: 'b', arrow: 'plural thing!', align: 'left' },
              { text: ' in Japan.' },
            ],
          },
          {
            parts: [
              { text: 'This bakery makes ' },
              { text: 'by far', tone: 'b', arrow: 'way ahead', align: 'right' },
              { text: ' the freshest curry bread in town.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always make the thing plural after "one of the ...": say "one of the busiest hubs" (one out of many hubs, never "one of the busiest hub").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Kyoto is ' },
              { text: 'one of the most popular', tone: 'b' },
              { text: ' cities in Asia.' },
            ],
          },
          {
            parts: [
              { text: 'August is ' },
              { text: 'by far', tone: 'b' },
              { text: ' the hottest month in Osaka.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka is ' },
              { text: 'easily', tone: 'b' },
              { text: ' the fastest designer on our team.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How good is that ramen spot in Ikebukuro?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It is ' },
              { text: 'by far', tone: 'b' },
              { text: ' the best miso ramen, and ' },
              { text: 'one of the cheapest', tone: 'b' },
              { text: ' bowls around.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "a bit," "a little," or "slightly" before -er / more for a small gap ("slightly closer").',
      'Use "much," "a lot," or "far" for a big gap ("much faster," never "very faster").',
      'Boost #1 with "by far" or "easily," and keep the thing plural after "one of the" ("busiest hubs").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Small gap vs. big gap',
        instruction: 'Tap the right booster before each comparison.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The bullet train is',
          options: ['much', 'very'],
          circled: 'much',
          after: 'faster than the highway bus.',
        },
        slashItems: [
          {
            id: '082-s1',
            speakerA: 'Is the green tea cake pricey?',
            before: 'Only',
            options: ['slightly', 'very'],
            correct: 'slightly',
            after: 'more expensive than the plain one.',
          },
          {
            id: '082-s2',
            speakerA: 'How is your new commute?',
            before: 'It is',
            options: ['a lot', 'very'],
            correct: 'a lot',
            after: 'shorter now that I live near Shinagawa.',
          },
          {
            id: '082-s3',
            speakerA: 'Is Hokkaido colder than Tokyo?',
            before: 'Oh yes,',
            options: ['far', 'very'],
            correct: 'far',
            after: 'colder in February!',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Fixing comparison boosters',
        instruction: 'Rewrite each phrase without the "very" trap.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The express is',
          cue: 'very faster',
          answer: 'much faster',
          after: 'than the local.',
        },
        transformItems: [
          {
            id: '082-t1',
            before: 'This apartment is',
            cue: 'very bigger',
            accepted: ['much bigger', 'a lot bigger', 'far bigger'],
            displayAnswer: 'much bigger',
            after: 'than my old studio.',
          },
          {
            id: '082-t2',
            before: 'Shibuya is',
            cue: 'very more crowded',
            accepted: ['much more crowded', 'a lot more crowded', 'far more crowded'],
            displayAnswer: 'much more crowded',
            after: 'on Saturday nights.',
          },
          {
            id: '082-t3',
            before: 'Lunch here is',
            cue: 'a little cheap',
            accepted: ['a little cheaper'],
            displayAnswer: 'a little cheaper',
            after: 'on weekdays.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Top rank with by far and one of the',
        instruction: 'Tap the clean top-rank ending.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Shinjuku is one of the busiest',
          options: ['stations', 'station'],
          circled: 'stations',
          after: 'in the world.',
        },
        slashItems: [
          {
            id: '082-s4',
            speakerA: 'Why visit Nara in autumn?',
            before: 'It is one of the prettiest',
            options: ['parks', 'park'],
            correct: 'parks',
            after: 'in Kansai.',
          },
          {
            id: '082-s5',
            speakerA: 'Which iced latte won the taste test?',
            before: 'The Kichijoji cafe was',
            options: ['by far', 'a little'],
            correct: 'by far',
            after: 'the smoothest of all.',
          },
          {
            id: '082-s6',
            speakerA: 'Is Mount Takao popular?',
            before: 'Yes, it is',
            options: ['easily', 'slightly'],
            correct: 'easily',
            after: 'one of the best day hikes near Tokyo.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '082-own',
      cue: 'Compare two places, trains, or foods using slightly, much, a lot, by far, or one of the.',
      example: 'The Nozomi is much faster than the local train, and Kyoto is one of the prettiest cities.',
      placeholder: 'e.g. My new cafe is slightly closer and much quieter.',
      checkRule: {
        groups: [
          ['\\b(slightly|a bit|a little|much|a lot|far|by far|easily|one of the)\\b'],
          ['\\b([a-z]+er|more\\s+[a-z]+|better|worse|the\\s+[a-z]+est|the\\s+most\\s+[a-z]+|the\\s+best|the\\s+worst)\\b'],
        ],
        minWords: 5,
        hint: 'Pair a gap booster (slightly, much, a lot, by far, one of the) with a comparison word (-er, more, -est, best).',
        success: 'Sharp contrast! Your comparisons sound precise and vivid.',
      },
    },
  },

  /* =====================================================================
   * 083. Comparing how people do things
   * ===================================================================== */
  {
    id: '083',
    number: 83,
    sectionId: 6,
    stage: 3,
    title: 'Comparing how people do things',
    subtitle: '-ly how-words take more / less and the most / the least (speaks more clearly).',
    patternPreview: 'faster, more carefully, better / the best',
    coverLeft: 'assets/grammar/ch-083-a.jpg',
    coverRight: 'assets/grammar/ch-083-b.jpg',
    searchTerms:
      '083 83 comparing how people do things faster, more carefully, better / the best 1. -ly how-words take more / less and the most / the least (speaks more clearly). 2. short how-words take -er / -est (runs faster, arrives earlier). 3. irregula',
    colorKey: {
      aLabel: 'Comparing two',
      bLabel: 'Top #1 how-word',
    },
    points: [
      {
        number: 1,
        title: '-ly how-words take more / less and the most / the least',
        explain:
          'For how-words ending in -ly, put more or less before them for two, and the most or least for #1.',
        image: {
          src: 'assets/grammar/ch-083-a.jpg',
          alt: 'Team member Ken speaking clearly at a bright Tokyo office whiteboard',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ken speaks ' },
              { text: 'more clearly', tone: 'a', arrow: '-ly takes more', align: 'right' },
              { text: ' than anyone on our team.' },
            ],
          },
          {
            parts: [
              { text: 'Mina checked the timetable ' },
              { text: 'the most carefully', tone: 'b', arrow: '#1 with -ly', align: 'left' },
              { text: ' of all.' },
            ],
          },
        ],
        build: {
          caption: 'Comparing how actions happen',
          headers: [
            { label: 'How-word kind' },
            { label: 'Two (compare)', tone: 'a' },
            { label: 'Top (#1)', tone: 'b' },
          ],
          rows: [
            [
              { text: '-ly words' },
              { text: 'more clearly / less slowly', tone: 'a' },
              { text: '(the) most clearly', tone: 'b' },
            ],
            [
              { text: 'Short words' },
              { text: 'faster / harder / earlier', tone: 'a' },
              { text: '(the) fastest / earliest', tone: 'b' },
            ],
            [
              { text: 'well' },
              { text: 'better', tone: 'a' },
              { text: '(the) best', tone: 'b' },
            ],
            [
              { text: 'badly' },
              { text: 'worse', tone: 'a' },
              { text: '(the) worst', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Could you explain the route ' },
              { text: 'more slowly', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'This electric train runs ' },
              { text: 'more quietly', tone: 'a' },
              { text: ' than the old one.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki wrapped the Kyoto gifts ' },
              { text: 'the most neatly', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Who should lead the client demo tomorrow?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ken! He speaks ' },
              { text: 'more clearly', tone: 'a' },
              { text: ' than anyone else, and he answers questions ' },
              { text: 'the most calmly', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Short how-words take -er / -est',
        explain:
          'Short how-words like fast, hard, late, and early add -er or -est. Never put more in front.',
        image: {
          src: 'assets/grammar/ch-083-b.jpg',
          alt: 'Express train pulling into a Japanese station ahead of a local train',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The express arrives ' },
              { text: 'earlier', tone: 'a', arrow: 'no "more" here', align: 'right' },
              { text: ' than the local train.' },
            ],
          },
          {
            parts: [
              { text: 'Sora runs ' },
              { text: 'faster', tone: 'a', arrow: 'short + -er', align: 'right' },
              { text: ' than I do, and Ren finishes ' },
              { text: 'the fastest', tone: 'b', arrow: 'short + -est', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never say "more fast" or "more early" (say "faster / earlier"), and remember "better" compares how well you DO something ("cooks better," never "cooks more well").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The cafe stays open ' },
              { text: 'later', tone: 'a' },
              { text: ' on Fridays.' },
            ],
          },
          {
            parts: [
              { text: 'Hana trained ' },
              { text: 'harder', tone: 'a' },
              { text: ' than last season.' },
            ],
          },
          {
            parts: [
              { text: 'Taro always reaches the office ' },
              { text: 'the earliest', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Why are we taking the rapid line today?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It gets to Yokohama ten minutes ' },
              { text: 'earlier', tone: 'a' },
              { text: ' than the local.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Irregulars: well -> better / best, badly -> worse / worst',
        explain:
          'Well changes to better and the best. Badly changes to worse and the worst.',
        heroes: [
          {
            parts: [
              { text: 'Yuki explains train transfers ' },
              { text: 'better', tone: 'a', arrow: 'from well', align: 'left' },
              { text: ' than any map app.' },
            ],
          },
          {
            parts: [
              { text: 'Our team played ' },
              { text: 'worse', tone: 'a', arrow: 'from badly', align: 'right' },
              { text: ' in the rain, but Ken played ' },
              { text: 'the best', tone: 'b', arrow: 'top from well', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday spoken English, people often drop "the" before -est or "most" when comparing actions: "Ken played best" and "Ken played the best" both sound completely natural.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sam speaks Japanese much ' },
              { text: 'better', tone: 'a' },
              { text: ' now than last spring.' },
            ],
          },
          {
            parts: [
              { text: 'I slept ' },
              { text: 'worse', tone: 'a' },
              { text: ' during the humid week in July.' },
            ],
          },
          {
            parts: [
              { text: 'Of all the branches, the Kyoto store performed ' },
              { text: 'the best', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Your homemade curry tastes amazing!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Thanks! My mom still makes it ' },
              { text: 'the best', tone: 'b' },
              { text: ', though.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "more / less" and "the most / least" before -ly how-words ("speaks more clearly").',
      'Add -er / -est to short how-words like fast, hard, late, and early ("arrives earlier," never "more early").',
      'Switch irregulars cleanly: "well" becomes "better / the best," and "badly" becomes "worse / the worst."',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Comparing -ly how-words',
        instruction: 'Tap the clean comparison for each -ly how-word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken presents',
          options: ['more clearly', 'clearlier'],
          circled: 'more clearly',
          after: 'than anyone else.',
        },
        slashItems: [
          {
            id: '083-s1',
            speakerA: 'How is the new Shinkansen car?',
            before: 'It rides',
            options: ['more smoothly', 'smoothlier'],
            correct: 'more smoothly',
            after: 'than the older model.',
          },
          {
            id: '083-s2',
            speakerA: 'Please double-check the addresses.',
            before: 'Got it, I will read them',
            options: ['more carefully', 'carefullier'],
            correct: 'more carefully',
            after: 'this time.',
          },
          {
            id: '083-s3',
            speakerA: 'Who packed the fragile bowls?',
            before: 'Aoi wrapped them',
            options: ['the most safely', 'the safest'],
            correct: 'the most safely',
            after: 'of everyone.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Short how-words with -er',
        instruction: 'Turn each short how-word into its -er form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The express runs',
          cue: 'fast',
          answer: 'faster',
          after: 'than the local.',
        },
        transformItems: [
          {
            id: '083-t1',
            before: 'The morning ferry leaves',
            cue: 'early',
            accepted: ['earlier'],
            displayAnswer: 'earlier',
            after: 'in summer.',
          },
          {
            id: '083-t2',
            before: 'Maya works',
            cue: 'hard',
            accepted: ['harder'],
            displayAnswer: 'harder',
            after: 'before product launches.',
          },
          {
            id: '083-t3',
            before: 'On Fridays the izakaya stays open',
            cue: 'late',
            accepted: ['later'],
            displayAnswer: 'later',
            after: 'than on Tuesdays.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Using better, the best, and worse',
        instruction: 'Tap the right irregular how-word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ren cooks ramen',
          options: ['better', 'more well'],
          circled: 'better',
          after: 'than I do.',
        },
        slashItems: [
          {
            id: '083-s4',
            speakerA: 'How is your English listening now?',
            before: 'I understand podcasts much',
            options: ['better', 'more well'],
            correct: 'better',
            after: 'than last year.',
          },
          {
            id: '083-s5',
            speakerA: 'How did the old Wi-Fi work?',
            before: 'It worked even',
            options: ['worse', 'more badly'],
            correct: 'worse',
            after: 'during rainy evenings.',
          },
          {
            id: '083-s6',
            speakerA: 'Who sings karaoke in our group?',
            before: 'Hana sings',
            options: ['the best', 'the most well'],
            correct: 'the best',
            after: 'by a mile!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '083-own',
      cue: 'Compare how you or a friend do something using faster, earlier, more clearly, or better.',
      example: 'I speak English more clearly now, and I wake up earlier than last year.',
      placeholder: 'e.g. Ken cooks curry better than I do.',
      checkRule: {
        groups: [
          [
            '\\b(faster|fastest|earlier|earliest|harder|hardest|later|latest|better|best|worse|worst|(?:more|less|most|least)\\s+[a-z]+ly)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use a compared how-word like faster, earlier, better, or more clearly.',
        success: 'Clean action comparison! That flows smoothly in speech.',
      },
    },
  },

  /* =====================================================================
   * 084. Feelings vs. what causes them
   * ===================================================================== */
  {
    id: '084',
    number: 84,
    sectionId: 6,
    stage: 3,
    title: 'Feelings vs. what causes them',
    subtitle: '-ing = what causes the feeling (a tiring commute).',
    patternPreview: '-ed vs. -ing, quite / really / absolutely',
    coverLeft: 'assets/grammar/ch-084-a.jpg',
    coverRight: 'assets/grammar/ch-084-b.jpg',
    searchTerms:
      '084 84 feelings vs. what causes them -ed vs. -ing, quite / really / absolutely 1. -ing = what causes the feeling (a tiring commute). 2. -ed = the person feeling it (aoi felt relaxed). 3. boosters: quite (like/enjoy), really (all), absolute',
    colorKey: {
      aLabel: 'Cause (-ing)',
      bLabel: 'Person feeling (-ed)',
    },
    points: [
      {
        number: 1,
        title: '-ing = what causes the feeling',
        explain:
          'Use -ing to describe the thing, trip, or event that creates the feeling.',
        image: {
          src: 'assets/grammar/ch-084-a.jpg',
          alt: 'Crowded rainy-season train commute in Tokyo with wet umbrellas',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The rainy-season commute was ' },
              { text: 'exhausting', tone: 'a', arrow: 'causes tiredness', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'That new movie in Shibuya was ' },
              { text: 'exciting', tone: 'a', arrow: 'causes excitement', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Cause (-ing) vs. person feeling it (-ed)',
          headers: [
            { label: 'Cause (-ing)', tone: 'a' },
            { label: 'Person (-ed)', tone: 'b' },
            { label: 'Pair in action' },
          ],
          rows: [
            [
              { text: 'tiring / exhausting', tone: 'a' },
              { text: 'tired / exhausted', tone: 'b' },
              { text: 'tiring trip -> felt tired' },
            ],
            [
              { text: 'relaxing', tone: 'a' },
              { text: 'relaxed', tone: 'b' },
              { text: 'relaxing bath -> felt relaxed' },
            ],
            [
              { text: 'confusing', tone: 'a' },
              { text: 'confused', tone: 'b' },
              { text: 'confusing map -> felt confused' },
            ],
            [
              { text: 'boring', tone: 'a' },
              { text: 'bored', tone: 'b' },
              { text: 'boring talk -> felt bored' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Shinjuku Station exits can be ' },
              { text: 'confusing', tone: 'a' },
              { text: ' at first.' },
            ],
          },
          {
            parts: [
              { text: 'The mountain view in Hakone was ' },
              { text: 'amazing', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Standing on a delayed train is ' },
              { text: 'tiring', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How was your hike up Mount Takao?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The steep trail was ' },
              { text: 'tiring', tone: 'a' },
              { text: ', but the view at the top was ' },
              { text: 'amazing', tone: 'a' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: '-ed = the person feeling it',
        explain:
          'Use -ed to describe how a person feels inside.',
        image: {
          src: 'assets/grammar/ch-084-b.jpg',
          alt: 'Aoi feeling calm and relaxed at a steaming outdoor Japanese hot spring',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Aoi felt completely ' },
              { text: 'relaxed', tone: 'b', arrow: 'her feeling', align: 'left' },
              { text: ' at the Hakone hot spring.' },
            ],
          },
          {
            parts: [
              { text: 'Sam looked ' },
              { text: 'confused', tone: 'b', arrow: 'his feeling', align: 'right' },
              { text: ' by the Shinjuku transfer signs.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why do -ed and -ing feel backward at first? Think of -ing as sending the feeling out ("a boring movie") and -ed as receiving it inside ("I\'m bored"). Saying "I\'m boring" means you put people to sleep!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Everyone was ' },
              { text: 'excited', tone: 'b' },
              { text: ' about the Osaka food tour.' },
            ],
          },
          {
            parts: [
              { text: 'Ken felt ' },
              { text: 'exhausted', tone: 'b' },
              { text: ' after the long rainy commute.' },
            ],
          },
          {
            parts: [
              { text: 'I was ' },
              { text: 'surprised', tone: 'b' },
              { text: ' to bump into Mina in Kyoto.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'You look so ' },
              { text: 'relaxed', tone: 'b' },
              { text: ' today, Aoi!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I am! That hot spring weekend was super ' },
              { text: 'relaxing', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Matching boosters: quite, really, absolutely',
        explain:
          'Use quite with like or enjoy, absolutely with love or hate, and really with all four.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'quite', tone: 'a', arrow: 'like / enjoy', align: 'right' },
              { text: ' enjoy quiet jazz cafes, and I ' },
              { text: 'absolutely', tone: 'b', arrow: 'love / hate only', align: 'left' },
              { text: ' love hot yuzu tea.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Match the booster\'s strength to the verb: "quite" fits mild verbs ("quite enjoy"), "absolutely" fits strong verbs ("absolutely love"), and "really" works with all of them.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'really', tone: 'b' },
              { text: ' likes that tiny bakery in Koenji.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'absolutely', tone: 'b' },
              { text: ' hate getting my shoes soaked in June.' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: 'quite', tone: 'a' },
              { text: ' likes walking along the Meguro River.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you like working from that cafe?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'quite', tone: 'a' },
              { text: ' enjoy the vibe, and I ' },
              { text: 'absolutely', tone: 'b' },
              { text: ' love their hojicha latte.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use -ing for the thing or event that causes a feeling ("an exhausting commute," "an exciting movie").',
      'Use -ed for the person experiencing the feeling inside ("I\'m bored," "Aoi felt relaxed").',
      'Match boosters to verb strength: "quite like / enjoy," "absolutely love / hate," and "really" with any of them.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: '-ing cause vs. -ed feeling',
        instruction: 'Tap -ing for the cause or -ed for the person feeling it.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The rainy commute was really',
          options: ['exhausting', 'exhausted'],
          circled: 'exhausting',
          after: 'this morning.',
        },
        slashItems: [
          {
            id: '084-s1',
            speakerA: 'Why are you yawning?',
            before: 'I felt so',
            options: ['bored', 'boring'],
            correct: 'bored',
            after: 'during the two-hour slideshow.',
          },
          {
            id: '084-s2',
            speakerA: 'Did you find the transfer gate easily?',
            before: 'Not really, the signs were pretty',
            options: ['confused', 'confusing'],
            correct: 'confusing',
            after: 'at first.',
          },
          {
            id: '084-s3',
            speakerA: 'How did Hana react to the trip?',
            before: 'She was super',
            options: ['excited', 'exciting'],
            correct: 'excited',
            after: 'about visiting Sapporo.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Flipping cause to feeling',
        instruction: 'Turn the -ing cause into the person feeling (-ed).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The walk was tiring -> Ken felt',
          cue: 'tiring',
          answer: 'tired',
        },
        transformItems: [
          {
            id: '084-t1',
            before: 'The hot spring was relaxing -> Aoi felt',
            cue: 'relaxing',
            accepted: ['relaxed'],
            displayAnswer: 'relaxed',
          },
          {
            id: '084-t2',
            before: 'The news was surprising -> We were',
            cue: 'surprising',
            accepted: ['surprised'],
            displayAnswer: 'surprised',
          },
          {
            id: '084-t3',
            before: 'The puzzle was frustrating -> Ren felt',
            cue: 'frustrating',
            accepted: ['frustrated'],
            displayAnswer: 'frustrated',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Choosing quite, really, or absolutely',
        instruction: 'Tap the booster that fits the verb cleanly.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ['absolutely', 'quite'],
          circled: 'absolutely',
          after: 'love fresh Kyoto matcha.',
        },
        slashItems: [
          {
            id: '084-s4',
            speakerA: 'Do you like spicy miso ramen?',
            before: 'Yes, I',
            options: ['quite', 'absolutely'],
            correct: 'quite',
            after: 'enjoy it in winter.',
          },
          {
            id: '084-s5',
            speakerA: 'How do you feel about crowded rush-hour trains?',
            before: 'I',
            options: ['absolutely', 'quite'],
            correct: 'absolutely',
            after: 'hate getting squeezed by the door.',
          },
          {
            id: '084-s6',
            speakerA: 'Did Sam like the jazz club?',
            before: 'He',
            options: ['really', 'absolutely'],
            correct: 'really',
            after: 'enjoyed the live band.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '084-own',
      cue: 'Write one sentence using both an -ing cause word and an -ed feeling word (like tiring/tired or relaxing/relaxed).',
      example: 'The long flight was exhausting, so I felt relaxed at the hot spring.',
      placeholder: 'e.g. The commute was tiring, so I felt tired at home.',
      checkRule: {
        groups: [
          ['\\b(tiring|exhausting|relaxing|confusing|boring|exciting|surprising|amazing|frustrating|interesting)\\b'],
          ['\\b(tired|exhausted|relaxed|confused|bored|excited|surprised|amazed|frustrated|interested)\\b'],
        ],
        minWords: 5,
        hint: 'Include one -ing cause word (tiring, relaxing, confusing...) AND one -ed feeling word (tired, relaxed, confused...).',
        success: 'Crystal clear pair! Cause gets -ing, and the person feeling it gets -ed.',
      },
    },
  },

  /* =====================================================================
   * 085. Pushing back on a past fact with stressed did
   * ===================================================================== */
  {
    id: '085',
    number: 85,
    sectionId: 6,
    stage: 3,
    title: 'Pushing back on a past fact with stressed did',
    subtitle: 'Put stressed did + plain word to reassure or push back (I DID pay the bill!).',
    patternPreview: 'I DID lock it!',
    coverLeft: 'assets/grammar/ch-085-a.jpg',
    coverRight: 'assets/grammar/ch-085-b.jpg',
    searchTerms:
      '085 85 pushing back on a past fact with stressed did i did lock it! 1. put stressed did + plain word to reassure or push back (i did pay the bill!). 2. shift spoken stress onto one exact word to check or correct that single deta',
    colorKey: {
      aLabel: 'Stressed did + plain',
      bLabel: 'Exact stressed word',
    },
    points: [
      {
        number: 1,
        title: 'Stressed did + plain word to push back',
        explain:
          'Put stressed did before a plain verb to reassure someone or push back on a doubt.',
        image: {
          src: 'assets/grammar/ch-085-a.jpg',
          alt: 'Tenant showing a stamped bank receipt to reassure a friend about rent',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'did', tone: 'a', arrow: 'pushing back', align: 'right' },
              { text: ' ' },
              { text: 'pay', tone: 'b', arrow: 'plain verb!', pos: 'top' },
              { text: ' the apartment lease renewal yesterday.' },
            ],
          },
          {
            parts: [
              { text: 'Relax, Ken ' },
              { text: 'did', tone: 'a', arrow: 'reassuring', align: 'right' },
              { text: ' ' },
              { text: 'lock', tone: 'b', arrow: 'no -ed here', pos: 'top' },
              { text: ' the balcony door!' },
            ],
          },
        ],
        build: {
          caption: 'Normal past vs. stressed did + plain verb',
          headers: [
            { label: 'Normal past' },
            { label: 'Stressed pushback', tone: 'a' },
            { label: 'Plain verb', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I locked the door.' },
              { text: 'I DID', tone: 'a' },
              { text: 'lock the door!', tone: 'b' },
            ],
            [
              { text: 'She sent the slides.' },
              { text: 'She DID', tone: 'a' },
              { text: 'send the slides.', tone: 'b' },
            ],
            [
              { text: 'We paid the bill.' },
              { text: 'We DID', tone: 'a' },
              { text: 'pay the bill.', tone: 'b' },
            ],
            [
              { text: 'He called the shop.' },
              { text: 'He DID', tone: 'a' },
              { text: 'call the shop.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why drop back to the plain verb after "did"? "Did" already carries the past time AND the pushback stress, so the main verb stays plain: "I DID pay" (never "I did paid").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wait, I ' },
              { text: 'did', tone: 'a' },
              { text: ' ' },
              { text: 'text', tone: 'b' },
              { text: ' you from Tokyo Station!' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'did', tone: 'a' },
              { text: ' ' },
              { text: 'bring', tone: 'b' },
              { text: ' her passport; it is in her inside pocket.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'did', tone: 'a' },
              { text: ' ' },
              { text: 'check', tone: 'b' },
              { text: ' the last train time before dinner.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Oh no, did you forget to pay the lease renewal?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No worries! I ' },
              { text: 'did', tone: 'a' },
              { text: ' ' },
              { text: 'pay', tone: 'b' },
              { text: ' it yesterday, right before the bank closed.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Stressing one exact detail to correct it',
        explain:
          'Say one word louder to check or fix just that single detail in a sentence.',
        image: {
          src: 'assets/grammar/ch-085-b.jpg',
          alt: 'Two coworkers checking a Kyoto train booking date on a phone screen',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'We booked the ' },
              { text: 'Kyoto', tone: 'b', arrow: 'not Osaka!', align: 'right' },
              { text: ' train, not the Osaka one.' },
            ],
          },
          {
            parts: [
              { text: 'I sent the slides ' },
              { text: 'yesterday', tone: 'b', arrow: 'exact day', align: 'left' },
              { text: ', not this morning.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In spoken English, volume does the grammar work here. Making ONE word slightly louder and higher ("I sent it YESTERDAY") lets you fix a single detail without sounding rude or repeating everything.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hana ordered ' },
              { text: 'two', tone: 'b' },
              { text: ' iced coffees, not three.' },
            ],
          },
          {
            parts: [
              { text: 'We are meeting at the ' },
              { text: 'south', tone: 'b' },
              { text: ' exit, not the north one.' },
            ],
          },
          {
            parts: [
              { text: 'Ren', tone: 'b' },
              { text: ' made the curry, not me!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wait, did Maya book the Tuesday flight to Sapporo?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, she booked the ' },
              { text: 'Thursday', tone: 'b' },
              { text: ' flight so we can finish the release first.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Add stressed "did" + plain verb to push back or reassure ("I DID pay," never "I did paid").',
      'Say one key word louder to correct just that detail ("the KYOTO train, not the Osaka one").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pushing back with stressed did + plain verb',
        instruction: 'Rewrite each past action using stressed did + the plain verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hey, I',
          cue: 'locked the door',
          answer: 'did lock the door',
          after: '!',
        },
        transformItems: [
          {
            id: '085-t1',
            before: 'Check your inbox, I',
            cue: 'sent the slides',
            accepted: ['did send the slides'],
            displayAnswer: 'did send the slides',
            after: 'at four.',
          },
          {
            id: '085-t2',
            before: 'Relax, Ken',
            cue: 'paid the rent',
            accepted: ['did pay the rent'],
            displayAnswer: 'did pay the rent',
            after: 'yesterday.',
          },
          {
            id: '085-t3',
            before: 'Look in the fridge, I',
            cue: 'bought oat milk',
            accepted: ['did buy oat milk'],
            displayAnswer: 'did buy oat milk',
            after: 'on my way home.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Spotting clean plain verbs & detail fixes',
        instruction: 'Tap the clean form for each pushback or correction.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I swear I',
          options: ['did call', 'did called'],
          circled: 'did call',
          after: 'the ramen shop first.',
        },
        slashItems: [
          {
            id: '085-s1',
            speakerA: 'You forgot to bring the train tickets!',
            before: 'Wait, I',
            options: ['did bring', 'did brought'],
            correct: 'did bring',
            after: 'them! They are in my backpack.',
          },
          {
            id: '085-s2',
            speakerA: 'Did you skip lunch again?',
            before: 'No, I',
            options: ['did eat', 'did ate'],
            correct: 'did eat',
            after: 'two rice balls around noon.',
          },
          {
            id: '085-s3',
            speakerA: 'So we are meeting at the north gate?',
            before: 'Actually, we said the',
            options: ['south gate', 'did south gate'],
            correct: 'south gate',
            after: 'near the bakery.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '085-own',
      cue: 'Write a reassuring line pushing back on a doubt using stressed did + a plain verb (like I did lock..., I did send...).',
      example: 'Relax, I did lock the front door before we ran to the station.',
      placeholder: 'e.g. Hey, I did send the email before five!',
      checkRule: {
        groups: [['\\bdid\\s+[a-z]+\\b']],
        minWords: 5,
        hint: 'Use stressed did + a plain verb (e.g. I did lock..., She did send..., We did pay...).',
        success: 'Firm and polite! Stressed did pushes back cleanly without raising your voice.',
      },
    },
  },

  /* =====================================================================
   * 086. Flipping word meanings
   * ===================================================================== */
  {
    id: '086',
    number: 86,
    sectionId: 6,
    stage: 3,
    title: 'Flipping word meanings',
    subtitle: 'Opposites: un-, dis-, im-, ir-, il- (disorganized, impossible).',
    patternPreview: 'un-, dis-, im-, ir-, il-, re-, mis-, -ful, -less',
    coverLeft: 'assets/grammar/ch-086-a.jpg',
    coverRight: 'assets/grammar/ch-086-b.jpg',
    searchTerms:
      '086 86 flipping word meanings un-, dis-, im-, ir-, il-, re-, mis-, -ful, -less 1. opposites: un-, dis-, im-, ir-, il- (disorganized, impossible). 2. re- ("again": rewrite) and mis- ("wrongly": misread). 3. -ful ("full of") vs. -less ("with',
    colorKey: {
      aLabel: 'Word starter',
      bLabel: 'Word ending',
    },
    points: [
      {
        number: 1,
        title: 'Opposite starters: un-, dis-, im-, ir-, il-',
        explain:
          'Add un-, dis-, im-, ir-, or il- to the front of a word to flip its meaning.',
        image: {
          src: 'assets/grammar/ch-086-a.jpg',
          alt: 'Busy station rush hour where finding an empty seat is nearly impossible',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Finding a seat at 8:15 AM is almost ' },
              { text: 'impossible', tone: 'a', arrow: 'im- before p/m', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'My desk looked ' },
              { text: 'disorganized', tone: 'a', arrow: 'dis- = opposite', align: 'left' },
              { text: ' after deadline week.' },
            ],
          },
        ],
        build: {
          caption: 'Match each starter to the right word',
          headers: [
            { label: 'Starter', tone: 'a' },
            { label: 'Meaning / Sound clue' },
            { label: 'Everyday examples' },
          ],
          rows: [
            [
              { text: 'un- / dis-', tone: 'a' },
              { text: 'not / opposite' },
              { text: 'unfair, unlikely, disorganized, disagree' },
            ],
            [
              { text: 'im-', tone: 'a' },
              { text: 'before p or m' },
              { text: 'impossible, impolite, impatient' },
            ],
            [
              { text: 'il- / ir-', tone: 'a' },
              { text: 'before l / before r' },
              { text: 'illegal, irregular, irresponsible' },
            ],
            [
              { text: 're- / mis-', tone: 'a' },
              { text: 'again / wrongly' },
              { text: 'rewrite, recharge, misread, misunderstand' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why "im-," "il-," and "ir-" instead of "in-"? Your mouth naturally copies the next sound so words flow faster: "im-" before p/m (impolite), "il-" before l (illegal), and "ir-" before r (irregular).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Talking loudly on a quiet train feels ' },
              { text: 'impolite', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Typhoon winds caused ' },
              { text: 'irregular', tone: 'a' },
              { text: ' ferry times.' },
            ],
          },
          {
            parts: [
              { text: 'Parking bikes outside the marked zone is ' },
              { text: 'illegal', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Can we walk into that popular Kyoto sushi bar without booking?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'On a Saturday night, that is almost ' },
              { text: 'impossible', tone: 'a' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 're- ("again") and mis- ("wrongly")',
        explain:
          'Add re- to do something again. Add mis- when someone does it wrongly.',
        image: {
          src: 'assets/grammar/ch-086-b.jpg',
          alt: 'Maya checking a station platform sign after misreading the timetable',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Maya ' },
              { text: 'misread', tone: 'a', arrow: 'read wrongly', align: 'right' },
              { text: ' the train timetable, so we had to ' },
              { text: 'recheck', tone: 'a', arrow: 'check again', align: 'left' },
              { text: ' the platform.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'I need to ' },
              { text: 'recharge', tone: 'a' },
              { text: ' my Suica card at the gate.' },
            ],
          },
          {
            parts: [
              { text: 'Sorry, I ' },
              { text: 'misunderstood', tone: 'a' },
              { text: ' which exit you meant.' },
            ],
          },
          {
            parts: [
              { text: 'Ken decided to ' },
              { text: 'rewrite', tone: 'a' },
              { text: ' the email so it sounded warmer.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Why are we back at track 3?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'My fault! I ' },
              { text: 'misread', tone: 'a' },
              { text: ' the board and had to ' },
              { text: 'recheck', tone: 'a' },
              { text: ' the express stop.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: '-ful ("full of") vs. -less ("without")',
        explain:
          'Add -ful to mean full of something, and -less to mean completely without it.',
        heroes: [
          {
            parts: [
              { text: 'Rushing to the wrong platform was completely ' },
              { text: 'pointless', tone: 'b', arrow: 'without a point', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The station guard was really ' },
              { text: 'helpful', tone: 'b', arrow: 'full of help', align: 'right' },
              { text: ' with my IC card.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'This pocket map is super ' },
              { text: 'useful', tone: 'b' },
              { text: ' when my phone dies.' },
            ],
          },
          {
            parts: [
              { text: 'Be ' },
              { text: 'careful', tone: 'b' },
              { text: ' on the wet stairs; one ' },
              { text: 'careless', tone: 'b' },
              { text: ' step and you could slip.' },
            ],
          },
          {
            parts: [
              { text: 'Wait, a dead battery makes this mobile ticket ' },
              { text: 'useless', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did the staff help you fix your transit pass?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! They were so ' },
              { text: 'helpful', tone: 'b' },
              { text: ', and waiting in the other line would have been ' },
              { text: 'pointless', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Flip words to opposites with un-, dis-, im-, ir-, or il- ("disorganized," "impossible," "irregular").',
      'Add "re-" to do something again ("recheck") and "mis-" when it goes wrong ("misread").',
      'Add "-ful" for full of something ("helpful") and "-less" for completely without it ("pointless").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Matching opposite starters',
        instruction: 'Tap the right opposite word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Getting a seat at 8:15 AM is',
          options: ['impossible', 'unpossible'],
          circled: 'impossible',
          after: 'on the Yamanote Line.',
        },
        slashItems: [
          {
            id: '086-s1',
            speakerA: 'Why did the ferry schedule change?',
            before: 'The winter wind makes the boats',
            options: ['irregular', 'unregular'],
            correct: 'irregular',
            after: 'this week.',
          },
          {
            id: '086-s2',
            speakerA: 'Is it okay to take calls on the train?',
            before: 'No, people see that as',
            options: ['impolite', 'unpolite'],
            correct: 'impolite',
            after: 'here.',
          },
          {
            id: '086-s3',
            speakerA: 'Did you find the receipt on your desk?',
            before: 'Not yet, my papers are totally',
            options: ['disorganized', 'ilorganized'],
            correct: 'disorganized',
            after: 'right now.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Building words with re- and mis-',
        instruction: 'Add re- (again) or mis- (wrongly) to build one clean word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I need to',
          cue: 'charge again',
          answer: 'recharge',
          after: 'my Suica card.',
        },
        transformItems: [
          {
            id: '086-t1',
            before: 'Maya',
            cue: 'read wrongly',
            accepted: ['misread'],
            displayAnswer: 'misread',
            after: 'the departure time.',
          },
          {
            id: '086-t2',
            before: 'Let me',
            cue: 'write again',
            accepted: ['rewrite'],
            displayAnswer: 'rewrite',
            after: 'that short message.',
          },
          {
            id: '086-t3',
            before: 'I will',
            cue: 'check again',
            accepted: ['recheck'],
            displayAnswer: 'recheck',
            after: 'the Kyoto hotel booking.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: '-ful vs. -less',
        instruction: 'Tap -ful (full of) or -less (without).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Running to the wrong platform was',
          options: ['pointless', 'pointful'],
          circled: 'pointless',
          after: 'in the end.',
        },
        slashItems: [
          {
            id: '086-s4',
            speakerA: 'How was the station staff?',
            before: 'They were super',
            options: ['helpful', 'helpless'],
            correct: 'helpful',
            after: 'when I lost my ticket.',
          },
          {
            id: '086-s5',
            speakerA: 'Why did the cup crack?',
            before: 'Sorry, that was a',
            options: ['careful', 'careless'],
            correct: 'careless',
            after: 'mistake on my part.',
          },
          {
            id: '086-s6',
            speakerA: 'Do you still use that old transit app?',
            before: 'Yes, the exit photos are really',
            options: ['useful', 'useless'],
            correct: 'useful',
            after: 'in Shinjuku.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '086-own',
      cue: 'Write a short sentence using a flipped word with un-, dis-, im-, ir-, re-, mis-, -ful, or -less.',
      example: 'I misread the exit sign, so I asked a helpful guard for directions.',
      placeholder: 'e.g. I need to recharge my IC card before boarding.',
      checkRule: {
        groups: [
          [
            '\\b(un[a-z]{3,}|dis[a-z]{3,}|im[pm][a-z]{3,}|ir[r][a-z]{3,}|il[l][a-z]{3,}|re(?:write|read|check|charge|play|build|open|do|make|send|book|pack)[a-z]*|mis[a-z]{3,}|[a-z]{3,}ful|[a-z]{3,}less)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Include one word with un-, dis-, im-, ir-, il-, re-, mis-, -ful, or -less (like recharge, misread, helpful, or impossible).',
        success: 'Word-building pro! One small starter or ending unlocks dozens of words.',
      },
    },
  },
]
