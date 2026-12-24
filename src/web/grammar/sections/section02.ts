// Section 02: Places, Things & Everyday Habits (Chapters 016 to 037).
// Plain-English visual grammar notes + mirrored Irodori worksheets.

import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  // =========================================================================
  // 016: Saying what is around
  // =========================================================================
  {
    id: '016',
    number: 16,
    sectionId: 2,
    stage: 1,
    title: 'Saying what is around',
    subtitle: "There's for one thing, There are for two or more.",
    patternPreview: "there is / there are / aren't any",
    coverLeft: 'assets/grammar/ch-016-a.jpg',
    coverRight: 'assets/grammar/ch-016-b.jpg',
    searchTerms:
      "016 16 saying what is around there is / there are / aren't any 1. there's for one thing, there are for two or more. 2. none there: there isn't a, there aren't any, or there are no. 3. ask is there a...? / are there any...? ",
    colorKey: {
      aLabel: "One thing (There's / Is there)",
      bLabel: "Two or more / none (There are / aren't any)",
    },
    points: [
      {
        number: 1,
        title: "There's for one, There are for two or more",
        explain:
          "Use There's (There is) for one thing nearby. Use There are for two or more things.",
        heroes: [
          {
            parts: [
              { text: "There's", tone: 'a', arrow: 'one thing', align: 'right' },
              { text: ' a bakery by the station, and ' },
              { text: 'there are', tone: 'b', arrow: 'two or more', align: 'left' },
              { text: ' two parks nearby.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-016-a.jpg',
          alt: 'A warm neighborhood bakery near a small train station and two leafy parks',
          tone: 'a',
        },
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'How many' },
            { label: 'Start with', tone: 'a' },
            { label: 'Thing + Place', tone: 'b' },
          ],
          rows: [
            [
              { text: 'One thing' },
              { text: "There's (There is)", tone: 'a' },
              { text: 'a bakery by the station.', tone: 'b' },
            ],
            [
              { text: 'Two or more' },
              { text: 'There are', tone: 'b' },
              { text: 'two parks nearby.', tone: 'b' },
            ],
            [
              { text: 'None (one)' },
              { text: "There isn't a", tone: 'a' },
              { text: 'bank on this block.', tone: 'b' },
            ],
            [
              { text: 'None (2+)' },
              { text: "There aren't any", tone: 'b' },
              { text: 'lockers on this floor.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Say "There\'s a shop near my place", not "My place has a shop". In casual talk people sometimes say "There\'s two parks," but always use "There are" in writing.',
        },
        moreExamples: [
          {
            parts: [
              { text: "There's", tone: 'a' },
              { text: ' a convenience store across from Ken\'s apartment.' },
            ],
          },
          {
            parts: [
              { text: 'There are', tone: 'b' },
              { text: ' three ramen shops near the west exit.' },
            ],
          },
          {
            parts: [
              { text: "There's", tone: 'a' },
              { text: ' a quiet cafe upstairs, and ' },
              { text: 'there are', tone: 'b' },
              { text: ' lots of seats.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What is your new neighborhood in Kichijoji like?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Great! ' },
              { text: "There's", tone: 'a' },
              { text: ' a huge park, and ' },
              { text: 'there are', tone: 'b' },
              { text: ' cozy bakeries everywhere.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Saying nothing is there',
        explain:
          "Use There isn't a for one missing thing. Use There aren't any or There are no for plural things.",
        heroes: [
          {
            parts: [
              { text: "There isn't a", tone: 'a', arrow: 'not even one', align: 'right' },
              { text: ' pharmacy on this street.' },
            ],
          },
          {
            parts: [
              { text: "There aren't any", tone: 'b', arrow: 'zero plural', align: 'right' },
              { text: ' coin lockers here, and ' },
              { text: 'there are no', tone: 'b', arrow: 'also zero', align: 'left' },
              { text: ' benches.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-016-b.jpg',
          alt: 'A quiet station corridor with no coin lockers or benches in sight',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: "There isn't a", tone: 'a' },
              { text: ' post office near our office.' },
            ],
          },
          {
            parts: [
              { text: "There aren't any", tone: 'b' },
              { text: ' empty tables right now.' },
            ],
          },
          {
            parts: [
              { text: 'There are no', tone: 'b' },
              { text: ' late buses after ten o\'clock.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Can I leave my suitcase in a locker at this small station?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sorry, ' },
              { text: "there aren't any", tone: 'b' },
              { text: ' lockers here, and ' },
              { text: "there isn't a", tone: 'a' },
              { text: ' staff desk either.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Asking Is there...? and Are there...?',
        explain:
          'Flip Is or Are before there to ask what is around. Echo there in your short reply.',
        heroes: [
          {
            parts: [
              { text: 'Is there', tone: 'a', arrow: 'flip for one', align: 'right' },
              { text: ' an ATM inside the station? Yes, ' },
              { text: 'there is', tone: 'a', arrow: 'echo there', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Are there any', tone: 'b', arrow: 'flip for 2+', align: 'right' },
              { text: ' cafes open early? No, ' },
              { text: "there aren't", tone: 'b', arrow: 'echo there', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always echo "there" in short replies: "Yes, there is" or "No, there isn\'t", never "Yes, it is".',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Is there', tone: 'a' },
              { text: ' a quiet seat near the window? Yes, ' },
              { text: 'there is', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Are there any', tone: 'b' },
              { text: ' bookstores in this mall? Yes, ' },
              { text: 'there are', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Excuse me, ' },
              { text: 'is there', tone: 'a' },
              { text: ' a restroom on this floor?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, ' },
              { text: 'there is', tone: 'a' },
              { text: ', right next to the elevator.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use There's for one thing nearby and There are for 2+ things (There's a bakery; there are two parks).",
      "Say There isn't a for one missing thing, and There aren't any or There are no for plurals.",
      'Ask Is there...? or Are there...? and echo there in short replies (Yes, there is).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "There's vs. There are",
        instruction: "Tap the right starter for one thing (There's) or two or more (There are).",
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ["There's", 'There are'],
          circled: "There's",
          after: 'a nice curry shop behind the station.',
        },
        slashItems: [
          {
            id: '016-s1',
            before: '',
            options: ["There's", 'There are'],
            correct: 'There are',
            after: 'three coffee shops on this corner.',
          },
          {
            id: '016-s2',
            before: 'Near Yuki\'s dorm,',
            options: ["there's", 'there are'],
            correct: "there's",
            after: 'a 24-hour laundromat.',
          },
          {
            id: '016-s3',
            before: 'In our neighborhood,',
            options: ["there's", 'there are'],
            correct: 'there are',
            after: 'two quiet parks by the river.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Say nothing is there',
        instruction: "Rewrite each cue using There isn't a or There aren't any.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'a movie theater here (no)',
          answer: "There isn't a movie theater here",
          after: '.',
        },
        transformItems: [
          {
            id: '016-t1',
            cue: 'a bank on this street (no)',
            accepted: [
              "There isn't a bank on this street",
              'There is not a bank on this street',
            ],
            displayAnswer: "There isn't a bank on this street",
            after: '.',
          },
          {
            id: '016-t2',
            cue: 'coin lockers upstairs (no)',
            accepted: [
              "There aren't any coin lockers upstairs",
              'There are not any coin lockers upstairs',
              'There are no coin lockers upstairs',
            ],
            displayAnswer: "There aren't any coin lockers upstairs",
            after: '.',
          },
          {
            id: '016-t3',
            cue: 'empty seats left (no)',
            accepted: [
              "There aren't any empty seats left",
              'There are not any empty seats left',
              'There are no empty seats left',
            ],
            displayAnswer: "There aren't any empty seats left",
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Questions and short replies',
        instruction: 'Tap the natural question or short reply in each mini-chat.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Is there an ATM near the south gate?',
          before: 'Yes,',
          options: ['there is', 'it is'],
          circled: 'there is',
          after: '.',
        },
        slashItems: [
          {
            id: '016-s4',
            before: '',
            options: ['Is there', 'Are there'],
            correct: 'Is there',
            after: 'a supermarket close to your apartment?',
          },
          {
            id: '016-s5',
            before: '',
            options: ['Is there any', 'Are there any'],
            correct: 'Are there any',
            after: 'good soba shops around here?',
          },
          {
            id: '016-s6',
            speakerA: 'Are there any parking spots behind the cafe?',
            before: 'No,',
            options: ["they aren't", "there aren't"],
            correct: "there aren't",
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '016-own',
      cue: 'Describe one thing that is around your home or station, and one thing that is not.',
      example: "There's a convenience store near my station, and there are two parks, but there isn't a gym.",
      placeholder: "There's a ... near my home, and there are ...",
      checkRule: {
        groups: [["\\bthere(?:'s|\\s+is|\\s+are|\\s+isn't|\\s+aren't)\\b"]],
        minWords: 5,
        hint: "Start with There's (There is) or There are (or There isn't / There aren't).",
        success: 'Clean picture of your neighborhood! Read it out loud once.',
      },
    },
  },

  // =========================================================================
  // 017: Choosing a, an, the, and some
  // =========================================================================
  {
    id: '017',
    number: 17,
    sectionId: 2,
    stage: 1,
    title: 'Choosing a, an, the, and some',
    subtitle: 'a / an for any one thing (an ATM).',
    patternPreview: 'any one vs. specific one',
    coverLeft: 'assets/grammar/ch-017-a.jpg',
    coverRight: 'assets/grammar/ch-017-b.jpg',
    searchTerms:
      '017 17 choosing a, an, the, and some any one vs. specific one 1. a / an for any one thing (an atm). 2. the when both people know which exact one (the south exit). 3. some for more than one (some great ramen shops).',
    colorKey: {
      aLabel: 'Any one or a few (a / an / some)',
      bLabel: 'The exact one we know (the)',
    },
    points: [
      {
        number: 1,
        title: 'a or an for any one thing',
        explain:
          'Use a or an for any single counted thing. Use an before a vowel sound like ATM or umbrella.',
        heroes: [
          {
            parts: [
              { text: 'I work in ' },
              { text: 'a bakery', tone: 'a', arrow: 'any one', align: 'right' },
              { text: ' next to ' },
              { text: 'an ATM', tone: 'a', arrow: 'vowel sound', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-017-a.jpg',
          alt: 'A friendly street bakery sitting right beside a glowing bank ATM',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: 'Pick a or an by spoken sound, not spelling: say an hour (silent h) and an ATM ("ay-tee-em"), but a university ("yoo-"). Never leave one counted thing bare (an umbrella).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Grab ' },
              { text: 'an umbrella', tone: 'a' },
              { text: ' before you leave.' },
            ],
          },
          {
            parts: [
              { text: 'Ren is looking for ' },
              { text: 'a quiet desk', tone: 'a' },
              { text: ' near ' },
              { text: 'an outlet', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'There is ' },
              { text: 'a small shrine', tone: 'a' },
              { text: ' at the top of the hill.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is there ' },
              { text: 'an ATM', tone: 'a' },
              { text: ' inside the convenience store?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, and there is ' },
              { text: 'a copy machine', tone: 'a' },
              { text: ' right next to it.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'the for the exact one we both know',
        explain:
          'Use the when both people know which exact one you mean, or when you mention it again.',
        heroes: [
          {
            parts: [
              { text: 'The bakery', tone: 'b', arrow: 'same one again', align: 'right' },
              { text: ' is right across from ' },
              { text: 'the south exit', tone: 'b', arrow: 'one clear exit', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-017-b.jpg',
          alt: 'Two friends pointing across the street from the station south exit to a specific bakery',
          tone: 'b',
        },
        build: {
          caption: 'How to pick the small word',
          headers: [
            { label: 'Meaning' },
            { label: 'Word', tone: 'a' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Any one (consonant sound)' },
              { text: 'a', tone: 'a' },
              { text: 'a bakery, a ticket', tone: 'a' },
            ],
            [
              { text: 'Any one (vowel sound)' },
              { text: 'an', tone: 'a' },
              { text: 'an ATM, an umbrella', tone: 'a' },
            ],
            [
              { text: 'Exact one we know' },
              { text: 'the', tone: 'b' },
              { text: 'the bakery, the south exit', tone: 'b' },
            ],
            [
              { text: 'More than one (not exact)' },
              { text: 'some', tone: 'a' },
              { text: 'some great ramen shops', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Introduce a new thing with a or an, then switch to the once both people picture it. Pronounce the like "thee" before vowel sounds (the exit, the ATM).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I bought ' },
              { text: 'a bento', tone: 'a' },
              { text: '. ' },
              { text: 'The bento', tone: 'b' },
              { text: ' has grilled salmon inside.' },
            ],
          },
          {
            parts: [
              { text: 'Meet me at ' },
              { text: 'the east gate', tone: 'b' },
              { text: ' at six.' },
            ],
          },
          {
            parts: [
              { text: 'Please close ' },
              { text: 'the window', tone: 'b' },
              { text: ' before the rain starts.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where is ' },
              { text: 'the cafe', tone: 'b' },
              { text: ' you told me about?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Walk out ' },
              { text: 'the south exit', tone: 'b' },
              { text: ', and you will see it on the left.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'some for more than one',
        explain:
          'Use some before plural things when the exact number does not matter.',
        heroes: [
          {
            parts: [
              { text: 'There are ' },
              { text: 'some', tone: 'a', arrow: '2+, not exact', align: 'right' },
              { text: ' great ramen ' },
              { text: 'shops', tone: 'a', arrow: 'plural -s', align: 'left' },
              { text: ' in this alley.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Hana picked up ' },
              { text: 'some fresh peaches', tone: 'a' },
              { text: ' at the market.' },
            ],
          },
          {
            parts: [
              { text: 'There are ' },
              { text: 'some cozy jazz bars', tone: 'a' },
              { text: ' in Shimokitazawa.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What should we bring to Yuki\'s housewarming?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Let\'s grab ' },
              { text: 'some green tea cookies', tone: 'a' },
              { text: ' from ' },
              { text: 'the bakery', tone: 'b' },
              { text: ' downstairs.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use a or an for any single counted thing, matching the first spoken sound (a bakery, an ATM).',
      'Use the when both people know which exact one you mean (the south exit, the bakery).',
      'Use some before plural things when the exact number does not matter (some great ramen shops).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick a or an',
        instruction: 'Listen to the first sound of the next word and tap a or an.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'There is',
          options: ['a', 'an'],
          circled: 'an',
          after: 'ATM right inside the door.',
        },
        slashItems: [
          {
            id: '017-s1',
            before: 'Don\'t forget to pack',
            options: ['a', 'an'],
            correct: 'an',
            after: 'umbrella today.',
          },
          {
            id: '017-s2',
            before: 'Aoi works at',
            options: ['a', 'an'],
            correct: 'a',
            after: 'small bookstore in Kyoto.',
          },
          {
            id: '017-s3',
            before: 'I have',
            options: ['a', 'an'],
            correct: 'an',
            after: 'idea for dinner tonight.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Any one (a / an) vs. exact one (the)',
        instruction: 'Tap a, an, or the to match whether both people know the exact one.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'I found a new ramen place.',
          before: 'Really? Where is',
          options: ['a', 'the'],
          circled: 'the',
          after: 'shop?',
        },
        slashItems: [
          {
            id: '017-s4',
            before: 'Let\'s meet outside',
            options: ['a', 'the'],
            correct: 'the',
            after: 'north exit of Shibuya Station.',
          },
          {
            id: '017-s5',
            before: 'Ken wants to rent',
            options: ['a', 'the'],
            correct: 'a',
            after: 'bright apartment near the park.',
          },
          {
            id: '017-s6',
            speakerA: 'I bought a matcha cake for our team.',
            before: 'Nice! Put',
            options: ['a', 'the'],
            correct: 'the',
            after: 'cake in the office fridge.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Add a, an, the, or some',
        instruction: 'Write the small word plus the noun to complete each phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'There are',
          cue: 'great cafes (2+)',
          answer: 'some great cafes',
          after: 'near here.',
        },
        transformItems: [
          {
            id: '017-t1',
            before: 'I need',
            cue: 'umbrella (any one)',
            accepted: ['an umbrella'],
            displayAnswer: 'an umbrella',
            after: 'for the rain.',
          },
          {
            id: '017-t2',
            before: 'Mina bought',
            cue: 'rice balls (2+)',
            accepted: ['some rice balls'],
            displayAnswer: 'some rice balls',
            after: 'at the station.',
          },
          {
            id: '017-t3',
            before: 'Wait by',
            cue: 'south exit (exact)',
            accepted: ['the south exit'],
            displayAnswer: 'the south exit',
            after: 'at five.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '017-own',
      cue: 'Write two short sentences: introduce one place with a / an, then say something about it with the.',
      example: 'I love a small bakery near my station. The bakery sells warm curry bread.',
      placeholder: 'There is a ... near here. The ... is ...',
      checkRule: {
        groups: [['\\b(?:a|an)\\s+[a-z]+'], ['\\bthe\\s+[a-z]+']],
        minWords: 6,
        hint: 'Use a or an in your first sentence, then the when you talk about it again.',
        success: 'Smooth switch from a / an to the! That sounds completely natural.',
      },
    },
  },

  // =========================================================================
  // 018: Giving directions and orders
  // =========================================================================
  {
    id: '018',
    number: 18,
    sectionId: 2,
    stage: 1,
    title: 'Giving directions and orders',
    subtitle: 'Start straight with the plain doing word, no you (Wait here, Be careful).',
    patternPreview: "Go straight, Don't turn",
    coverLeft: 'assets/grammar/ch-018-a.jpg',
    coverRight: 'assets/grammar/ch-018-b.jpg',
    searchTerms:
      "018 18 giving directions and orders go straight, don't turn 1. start straight with the plain doing word, no you (wait here, be careful). 2. route steps (go past the bank, take the first left). 3. add don't to stop an act",
    colorKey: {
      aLabel: 'Do this (plain action)',
      bLabel: "Stop / Warn (Don't + plain action)",
    },
    points: [
      {
        number: 1,
        title: 'Start straight with the plain doing word',
        explain:
          'Drop you and start straight with the plain doing word to give a clear order or tip.',
        heroes: [
          {
            parts: [
              { text: 'Wait', tone: 'a', arrow: 'no you here', align: 'right' },
              { text: ' here by the gate, and ' },
              { text: 'be', tone: 'a', arrow: 'keep be', align: 'left' },
              { text: ' careful on the wet steps.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-018-a.jpg',
          alt: 'A friend pointing to a dry spot by a station ticket gate during a light rain',
          tone: 'a',
        },
        build: {
          caption: 'How to build clear instructions',
          headers: [
            { label: 'Goal' },
            { label: 'Start with', tone: 'a' },
            { label: 'Rest of line' },
          ],
          rows: [
            [
              { text: 'Quick order' },
              { text: 'Wait / Tap / Sit', tone: 'a' },
              { text: 'here for a second.' },
            ],
            [
              { text: 'Polite ask' },
              { text: 'Please show', tone: 'a' },
              { text: 'your ticket at the gate.' },
            ],
            [
              { text: 'With feeling/state' },
              { text: 'Be', tone: 'a' },
              { text: 'careful! / quiet! / on time!' },
            ],
            [
              { text: 'Stop someone' },
              { text: "Don't forget", tone: 'b' },
              { text: 'your IC card.' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tap', tone: 'a' },
              { text: ' your Suica card on the blue reader.' },
            ],
          },
          {
            parts: [
              { text: 'Please stand', tone: 'a' },
              { text: ' behind the yellow line.' },
            ],
          },
          {
            parts: [
              { text: 'Be', tone: 'a' },
              { text: ' quick! Our train leaves in two minutes.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How do I recharge my IC card at this machine?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Tap', tone: 'a' },
              { text: ' English on the top right, then ' },
              { text: 'insert', tone: 'a' },
              { text: ' your card.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Giving street directions step by step',
        explain:
          'Guide people cleanly with Go straight, Go past, Turn right, or Take the first left.',
        heroes: [
          {
            parts: [
              { text: 'Go past', tone: 'a', arrow: 'walk past it', align: 'right' },
              { text: ' the convenience store and ' },
              { text: 'take', tone: 'a', arrow: 'turn onto', align: 'left' },
              { text: ' the first left.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-018-b.jpg',
          alt: 'A clean street map view showing a path past a convenience store and taking the first left',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Go straight', tone: 'a' },
              { text: ' for two blocks, then ' },
              { text: 'turn right', tone: 'a' },
              { text: ' at the bank.' },
            ],
          },
          {
            parts: [
              { text: 'Cross', tone: 'a' },
              { text: ' the crosswalk and ' },
              { text: 'look', tone: 'a' },
              { text: ' for the red lantern.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Excuse me, how do I get to the post office?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Go past', tone: 'a' },
              { text: ' the bookstore and ' },
              { text: 'take the second right', tone: 'a' },
              { text: '. It is right there.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Stopping an action with Don't",
        explain:
          "Put Don't right before the plain doing word to stop an action or warn a friend.",
        heroes: [
          {
            parts: [
              { text: "Don't cross", tone: 'b', arrow: 'stop action', align: 'right' },
              { text: ' the bridge, and ' },
              { text: "don't forget", tone: 'b', arrow: 'friendly warning', align: 'left' },
              { text: ' your IC card.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Keep "be" before describing words ("Don\'t be late!", never "Don\'t late!"). Skip "you" ("You wait here!" sounds bossy) and add "Please" with strangers.',
        },
        moreExamples: [
          {
            parts: [
              { text: "Don't be", tone: 'b' },
              { text: ' late for the morning Shinkansen!' },
            ],
          },
          {
            parts: [
              { text: "Don't leave", tone: 'b' },
              { text: ' your umbrella on the train.' },
            ],
          },
          {
            parts: [
              { text: "Please don't", tone: 'b' },
              { text: ' talk on the phone inside the train car.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'I am heading to the station now!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "Don't forget", tone: 'b' },
              { text: ' your umbrella, and ' },
              { text: "don't run", tone: 'b' },
              { text: ' on the wet stairs!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Drop you and start straight with the plain doing word for directions or tips (Wait here, Be careful).',
      'Guide someone step by step with Go straight, Go past, Turn right, or Take the first left.',
      "Put Don't before the plain doing word to warn or stop someone (Don't forget your IC card).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Clear orders and tips',
        instruction: 'Tap the clean action starter for each everyday tip.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Be', 'Are'],
          circled: 'Be',
          after: 'careful! The soup is boiling hot.',
        },
        slashItems: [
          {
            id: '018-s1',
            before: '',
            options: ['You tap', 'Tap'],
            correct: 'Tap',
            after: 'your IC card on the glowing pad.',
          },
          {
            id: '018-s2',
            before: 'Please',
            options: ['wait', 'waits'],
            correct: 'wait',
            after: 'behind the white line.',
          },
          {
            id: '018-s3',
            before: '',
            options: ['Quiet', 'Be quiet'],
            correct: 'Be quiet',
            after: 'in the study room, please.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Street route steps',
        instruction: 'Tap the right direction phrase for each route step.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Go past', 'Past'],
          circled: 'Go past',
          after: 'the bakery and look right.',
        },
        slashItems: [
          {
            id: '018-s4',
            before: 'Go straight, then',
            options: ['take', 'make'],
            correct: 'take',
            after: 'the first left at the bank.',
          },
          {
            id: '018-s5',
            before: '',
            options: ['Turn', 'Go'],
            correct: 'Turn',
            after: 'right at the big intersection.',
          },
          {
            id: '018-s6',
            before: '',
            options: ['Go straight', 'Straight'],
            correct: 'Go straight',
            after: 'for three blocks until you see the park.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Make a warning with Don't",
        instruction: "Turn each reminder into a clear Don't warning.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'cross the bridge (no)',
          answer: "Don't cross the bridge",
          after: '.',
        },
        transformItems: [
          {
            id: '018-t1',
            cue: 'forget your umbrella (no)',
            accepted: ["Don't forget your umbrella", 'Do not forget your umbrella'],
            displayAnswer: "Don't forget your umbrella",
            after: '!',
          },
          {
            id: '018-t2',
            cue: 'be late (no)',
            accepted: ["Don't be late", 'Do not be late'],
            displayAnswer: "Don't be late",
            after: '!',
          },
          {
            id: '018-t3',
            cue: 'turn right here (no)',
            accepted: ["Don't turn right here", 'Do not turn right here'],
            displayAnswer: "Don't turn right here",
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '018-own',
      cue: 'Give a friend a quick direction to your favorite spot, or a friendly warning with Don\'t.',
      example: "Go past the station, take the first left, and don't miss the little red sign!",
      placeholder: "Go straight ..., take ..., or Don't ...",
      checkRule: {
        groups: [
          [
            "\\b(?:go|turn|take|walk|cross|wait|be|tap|bring|check|don't|do not|please)\\b",
          ],
        ],
        minWords: 4,
        hint: "Start with a plain action word (Go, Turn, Take, Wait, Be) or Don't.",
        success: 'Super clear and easy to follow! Say it aloud like you are guiding a friend.',
      },
    },
  },

  // =========================================================================
  // 019: Connecting ideas with and and but
  // =========================================================================
  {
    id: '019',
    number: 19,
    sectionId: 2,
    stage: 1,
    title: 'Connecting ideas with and and but',
    subtitle: 'Join matching ideas with and, dropping repeated openers.',
    patternPreview: 'matching vs. contrast',
    coverLeft: 'assets/grammar/ch-019-a.jpg',
    coverRight: 'assets/grammar/ch-019-b.jpg',
    searchTerms:
      '019 19 connecting ideas with and and but matching vs. contrast 1. join matching ideas with and, dropping repeated openers. 2. lists of 3+ use commas and one and before the last item. 3. join opposite ideas with , but.',
    colorKey: {
      aLabel: 'Matching ideas & lists (and)',
      bLabel: 'Opposite contrast (, but)',
    },
    points: [
      {
        number: 1,
        title: 'Join matching ideas with and',
        explain:
          'Use and to join two matching ideas. Drop the repeated person or opener in the second half.',
        heroes: [
          {
            parts: [
              { text: 'Ken lives in Yokohama ' },
              { text: 'and', tone: 'a', arrow: 'no repeat of Ken', align: 'left' },
              { text: ' works in Tokyo.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-019-a.jpg',
          alt: 'Ken commuting smoothly from a sunny Yokohama platform to a Tokyo office street',
          tone: 'a',
        },
        build: {
          caption: 'How to link two ideas',
          headers: [
            { label: 'Idea 1' },
            { label: 'Link', tone: 'a' },
            { label: 'Idea 2', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Ken lives in Yokohama' },
              { text: 'and', tone: 'a' },
              { text: 'works in Tokyo.' },
            ],
            [
              { text: 'A grocery store, a cafe,' },
              { text: 'and', tone: 'a' },
              { text: 'a gym are nearby.' },
            ],
            [
              { text: 'The room is small' },
              { text: ', but', tone: 'b' },
              { text: 'it is very bright.', tone: 'b' },
            ],
            [
              { text: "There's a cafe nearby" },
              { text: ', but', tone: 'b' },
              { text: "there isn't a movie theater.", tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki grabs a coffee ' },
              { text: 'and', tone: 'a' },
              { text: ' reads the news on the train.' },
            ],
          },
          {
            parts: [
              { text: 'This station is clean ' },
              { text: 'and', tone: 'a' },
              { text: ' easy to navigate.' },
            ],
          },
          {
            parts: [
              { text: 'There is a bakery ' },
              { text: 'and', tone: 'a' },
              { text: ' a flower shop on our street.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What does Haruka do on Saturdays?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She sleeps in ' },
              { text: 'and', tone: 'a' },
              { text: ' meets friends in Shibuya.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Lists of three or more',
        explain:
          'Put commas between items in a list, and use just one and right before the last item.',
        heroes: [
          {
            parts: [
              { text: "There's a grocery store, a cafe" },
              { text: ', and', tone: 'a', arrow: 'one and at end', align: 'left' },
              { text: ' a gym nearby.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-019-b.jpg',
          alt: 'A lively Japanese street showing a grocery store, a corner cafe, and a gym side by side',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My bag has my laptop, my charger' },
              { text: ', and', tone: 'a' },
              { text: ' a water bottle.' },
            ],
          },
          {
            parts: [
              { text: 'We visited Kyoto, Nara' },
              { text: ', and', tone: 'a' },
              { text: ' Osaka last spring.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What is inside this convenience store bento?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Rice, grilled chicken, pickles' },
              { text: ', and', tone: 'a' },
              { text: ' a small rolled egg.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Show contrast with , but',
        explain:
          'Put , but before a second idea that surprises or pushes the opposite way.',
        heroes: [
          {
            parts: [
              { text: "There's a cafe nearby" },
              { text: ', but', tone: 'b', arrow: 'opposite turn', align: 'left' },
              { text: " there isn't a movie theater." },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Switch from "and" to "but" whenever the second half pushes the opposite way ("cheap, but far", "small, but cozy").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The ramen shop is tiny' },
              { text: ', but', tone: 'b' },
              { text: ' the broth is amazing.' },
            ],
          },
          {
            parts: [
              { text: 'This apartment is cheap' },
              { text: ', but', tone: 'b' },
              { text: ' it is far from the station.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you like the new cafe across the street?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The matcha is great' },
              { text: ', but', tone: 'b' },
              { text: ' there are no outlets for laptops.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Join matching ideas with and, and drop the repeated opener (Ken lives in Yokohama and works in Tokyo).',
      'For three or more items, use commas and put and only before the last one.',
      'Use , but when the second half contrasts or surprises (a cafe nearby, but no movie theater).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Join cleanly with and',
        instruction: 'Join the two short sentences with and, dropping the repeated starter.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Ken lives in Chiba. Ken works in Tokyo.',
          answer: 'Ken lives in Chiba and works in Tokyo',
          after: '.',
        },
        transformItems: [
          {
            id: '019-t1',
            cue: 'Yuki makes tea. Yuki reads a book.',
            accepted: ['Yuki makes tea and reads a book'],
            displayAnswer: 'Yuki makes tea and reads a book',
            after: '.',
          },
          {
            id: '019-t2',
            cue: 'The park is quiet. The park is green.',
            accepted: ['The park is quiet and green'],
            displayAnswer: 'The park is quiet and green',
            after: '.',
          },
          {
            id: '019-t3',
            cue: 'I take the bus. I walk two blocks.',
            accepted: ['I take the bus and walk two blocks'],
            displayAnswer: 'I take the bus and walk two blocks',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Clean lists of three',
        instruction: 'Tap the clean list format with commas and just one and.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'We bought',
          options: ['apples, pears, and grapes', 'apples and pears and grapes'],
          circled: 'apples, pears, and grapes',
          after: '.',
        },
        slashItems: [
          {
            id: '019-s1',
            before: 'There is',
            options: ['a bank, a cafe, and a gym', 'a bank and a cafe and a gym'],
            correct: 'a bank, a cafe, and a gym',
            after: 'on this street.',
          },
          {
            id: '019-s2',
            before: 'Sam likes',
            options: ['ramen and sushi and udon', 'ramen, sushi, and udon'],
            correct: 'ramen, sushi, and udon',
            after: '.',
          },
          {
            id: '019-s3',
            before: 'Please pack your',
            options: ['passport, ticket, and charger', 'passport and ticket and charger'],
            correct: 'passport, ticket, and charger',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Matching (and) vs. opposite (but)',
        instruction: 'Tap and for matching ideas or but for an opposite turn.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The bento is cheap,',
          options: ['and', 'but'],
          circled: 'but',
          after: 'it tastes really fresh.',
        },
        slashItems: [
          {
            id: '019-s4',
            before: 'Shibuya is exciting,',
            options: ['and', 'but'],
            correct: 'but',
            after: 'it gets super crowded at night.',
          },
          {
            id: '019-s5',
            before: 'Our office is bright',
            options: ['and', 'but'],
            correct: 'and',
            after: 'close to the subway.',
          },
          {
            id: '019-s6',
            before: 'There are two bakeries nearby,',
            options: ['and', 'but'],
            correct: 'but',
            after: "there isn't a bookstore.",
          },
        ],
      },
    ],
    yourTurn: {
      id: '019-own',
      cue: 'Describe your town, apartment, or favorite cafe using both matching (and) and contrast (but).',
      example: 'My neighborhood is quiet and safe, but it is a bit far from downtown.',
      placeholder: 'My place is ... and ..., but ...',
      checkRule: {
        groups: [['\\band\\b'], ['\\bbut\\b']],
        minWords: 6,
        hint: 'Try using both "and" and "but" in one natural sentence.',
        success: 'Nice contrast! That sounds balanced and natural.',
      },
    },
  },

  // =========================================================================
  // 020: Describing places and rough amounts
  // =========================================================================
  {
    id: '020',
    number: 20,
    sectionId: 2,
    stage: 1,
    title: 'Describing places and rough amounts',
    subtitle: 'Put describing words before the thing, with no -s (busy streets).',
    patternPreview: 'a quiet street, a few / lots of',
    coverLeft: 'assets/grammar/ch-020-a.jpg',
    coverRight: 'assets/grammar/ch-020-b.jpg',
    searchTerms:
      '020 20 describing places and rough amounts a quiet street, a few / lots of 1. put describing words before the thing, with no -s (busy streets). 2. put describing words after is / are (shibuya is noisy). 3. rough amounts: a few, some, l',
    colorKey: {
      aLabel: 'Describing word (before thing / after be)',
      bLabel: 'Rough amount (a few / some / lots of)',
    },
    points: [
      {
        number: 1,
        title: 'Describing words go before the thing',
        explain:
          'Put describing words right before the thing. Never add -s to a describing word, even with plurals.',
        heroes: [
          {
            parts: [
              { text: 'Kyoto is a ' },
              { text: 'peaceful', tone: 'a', arrow: 'before city', align: 'right' },
              { text: ' city with ' },
              { text: 'tiny', tone: 'a', arrow: 'no -s here', align: 'left' },
              { text: ' tea shops.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-020-a.jpg',
          alt: 'A peaceful wooden lane in Kyoto lined with tiny traditional tea shops',
          tone: 'a',
        },
        build: {
          caption: 'Two clean spots + rough amounts',
          headers: [
            { label: 'Pattern' },
            { label: 'Example', tone: 'a' },
            { label: 'Meaning', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Before a thing' },
              { text: 'busy streets, a quiet park', tone: 'a' },
              { text: 'Never add -s to busy' },
            ],
            [
              { text: 'After is / are' },
              { text: 'Shibuya is noisy.', tone: 'a' },
              { text: 'Describes the subject' },
            ],
            [
              { text: 'Small bunch' },
              { text: 'a few tiny shops', tone: 'b' },
              { text: '2 to 4 things', tone: 'b' },
            ],
            [
              { text: 'Big bunch' },
              { text: 'lots of old temples', tone: 'b' },
              { text: 'Many things', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tokyo has ' },
              { text: 'clean', tone: 'a' },
              { text: ' trains and ' },
              { text: 'busy', tone: 'a' },
              { text: ' streets.' },
            ],
          },
          {
            parts: [
              { text: 'We stopped at a ' },
              { text: 'cozy', tone: 'a' },
              { text: ' bakery near the river.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What do you love about Kamakura?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It has ' },
              { text: 'quiet', tone: 'a' },
              { text: ' beaches and ' },
              { text: 'old', tone: 'a' },
              { text: ' shrines.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Describing words after is or are',
        explain:
          'You can also place a describing word right after is or are to describe the whole place.',
        heroes: [
          {
            parts: [
              { text: 'Shibuya is ' },
              { text: 'noisy', tone: 'a', arrow: 'after is', align: 'right' },
              { text: ', and the side alleys are ' },
              { text: 'narrow', tone: 'a', arrow: 'after are', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-020-b.jpg',
          alt: 'Bright busy Shibuya crossing contrasted with a quiet narrow side lane',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Our neighborhood is ' },
              { text: 'safe', tone: 'a' },
              { text: ' and ' },
              { text: 'convenient', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The morning trains are ' },
              { text: 'packed', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is your new street loud at night?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not at all! The street is ' },
              { text: 'calm', tone: 'a' },
              { text: ', and the neighbors are ' },
              { text: 'friendly', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Rough amounts: a few, some, lots of',
        explain:
          'Use a few for a small number, some for a medium group, and lots of for a big bunch.',
        heroes: [
          {
            parts: [
              { text: 'There are ' },
              { text: 'lots of', tone: 'b', arrow: 'big bunch', align: 'right' },
              { text: ' old temples and ' },
              { text: 'a few', tone: 'b', arrow: 'small number', align: 'right' },
              { text: ' tiny tea shops.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Keep "a" in "a few" and "of" in "lots of" (both "lots of" and "a lot of" work in talk). Describing words never add "-s" (busy streets).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There are ' },
              { text: 'a few', tone: 'b' },
              { text: ' benches under the cherry trees.' },
            ],
          },
          {
            parts: [
              { text: 'Osaka has ' },
              { text: 'lots of', tone: 'b' },
              { text: ' lively street food stalls.' },
            ],
          },
          {
            parts: [
              { text: 'There are ' },
              { text: 'some', tone: 'b' },
              { text: ' nice vintage shops down that lane.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are there many restaurants near your hotel in Kyoto?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! There are ' },
              { text: 'lots of', tone: 'b' },
              { text: ' izakayas and ' },
              { text: 'a few', tone: 'b' },
              { text: ' late-night ramen bars.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put describing words before the thing, with no -s even for plurals (tiny tea shops).',
      'You can also put describing words after is or are (Shibuya is noisy; the alleys are narrow).',
      'Show rough amounts with a few (small), some (medium), and lots of (many).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Describing word before the thing',
        instruction: 'Tap the natural phrase with the describing word first and no -s.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Kyoto has',
          options: ['quiet streets', 'streets quiet'],
          circled: 'quiet streets',
          after: 'in the early morning.',
        },
        slashItems: [
          {
            id: '020-s1',
            before: 'Tokyo is famous for its',
            options: ['busies stations', 'busy stations'],
            correct: 'busy stations',
            after: '.',
          },
          {
            id: '020-s2',
            before: 'Hana lives on',
            options: ['a street peaceful', 'a peaceful street'],
            correct: 'a peaceful street',
            after: 'near the river.',
          },
          {
            id: '020-s3',
            before: 'There are',
            options: ['smalls cafes', 'small cafes'],
            correct: 'small cafes',
            after: 'all around Kichijoji.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Move the describing word after is / are',
        instruction: 'Rewrite each phrase as a full sentence using is or are.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'a noisy street',
          answer: 'The street is noisy',
          after: '.',
        },
        transformItems: [
          {
            id: '020-t1',
            cue: 'a quiet park',
            accepted: ['The park is quiet'],
            displayAnswer: 'The park is quiet',
            after: '.',
          },
          {
            id: '020-t2',
            cue: 'narrow alleys',
            accepted: ['The alleys are narrow'],
            displayAnswer: 'The alleys are narrow',
            after: '.',
          },
          {
            id: '020-t3',
            cue: 'a bright cafe',
            accepted: ['The cafe is bright'],
            displayAnswer: 'The cafe is bright',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Pick a few, some, or lots of',
        instruction: 'Tap the right rough-amount phrase for each scene.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'There are',
          options: ['lots of', 'lots'],
          circled: 'lots of',
          after: 'old temples in Nara.',
        },
        slashItems: [
          {
            id: '020-s4',
            before: 'We only have time to visit',
            options: ['a few', 'lots of'],
            correct: 'a few',
            after: 'shops before the train.',
          },
          {
            id: '020-s5',
            before: 'Shinjuku has',
            options: ['a few', 'lots of'],
            correct: 'lots of',
            after: 'tall office towers and neon signs.',
          },
          {
            id: '020-s6',
            before: 'There are',
            options: ['some', 'a'],
            correct: 'some',
            after: 'cozy bookstores near the campus.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '020-own',
      cue: 'Describe a city or neighborhood you know using a describing word and a few, some, or lots of.',
      example: 'My hometown is quiet, and there are lots of green hills and a few cozy cafes.',
      placeholder: '... is ..., and there are lots of / a few ...',
      checkRule: {
        groups: [['\\b(?:a few|some|lots of|a lot of)\\b']],
        minWords: 6,
        hint: 'Include "a few", "some", or "lots of" along with a describing word.',
        success: 'Vivid scene! You placed the describing words and amounts cleanly.',
      },
    },
  },

  // =========================================================================
  // 021: Giving reasons with because
  // =========================================================================
  {
    id: '021',
    number: 21,
    sectionId: 2,
    stage: 1,
    title: 'Giving reasons with because',
    subtitle: "Place because right before the reason (I walk because it's close).",
    patternPreview: 'result + because + reason',
    coverLeft: 'assets/grammar/ch-021-a.jpg',
    coverRight: 'assets/grammar/ch-021-b.jpg',
    searchTerms:
      "021 21 giving reasons with because result + because + reason 1. place because right before the reason (i walk because it's close). 2. answer why? directly with because ....",
    colorKey: {
      aLabel: 'Result / Choice',
      bLabel: 'Reason (because + full thought)',
    },
    points: [
      {
        number: 1,
        title: 'Place because right before your reason',
        explain:
          'Put your choice or result first, then add because plus a full reason.',
        heroes: [
          {
            parts: [
              { text: 'I take the train', tone: 'a', arrow: 'result first', align: 'right' },
              { text: ' ' },
              { text: 'because', tone: 'b', arrow: 'starts reason', align: 'left', pos: 'top' },
              { text: ' parking is expensive downtown.', tone: 'b' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-021-a.jpg',
          alt: 'A commuter stepping smoothly onto a clean city train past a pricey parking sign',
          tone: 'a',
        },
        build: {
          caption: 'How to connect a result and reason',
          headers: [
            { label: 'Result', tone: 'a' },
            { label: 'Connector', tone: 'b' },
            { label: 'Reason (who + verb)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I walk to work', tone: 'a' },
              { text: 'because', tone: 'b' },
              { text: "it's very close.", tone: 'b' },
            ],
            [
              { text: 'I take the train', tone: 'a' },
              { text: 'because', tone: 'b' },
              { text: 'parking is expensive.', tone: 'b' },
            ],
            [
              { text: 'Aoi loves that cafe', tone: 'a' },
              { text: 'because', tone: 'b' },
              { text: 'the chairs are cozy.', tone: 'b' },
            ],
            [
              { text: 'We leave early', tone: 'a' },
              { text: 'because', tone: 'b' },
              { text: 'the express gets packed.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never use BOTH "because" and "so" in one sentence. Say "I walk because it\'s close" OR "It\'s close, so I walk", never "Because it\'s close, so I walk".',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina brings a bento ', tone: 'a' },
              { text: 'because lunch lines are long.', tone: 'b' },
            ],
          },
          {
            parts: [
              { text: 'We love Kyoto in November ', tone: 'a' },
              { text: 'because the maple leaves turn bright red.', tone: 'b' },
            ],
          },
          {
            parts: [
              { text: 'Ken carries an umbrella ', tone: 'a' },
              { text: 'because June is rainy season.', tone: 'b' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'You always take the local train instead of the express!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, ' },
              { text: 'I take it ', tone: 'a' },
              { text: 'because I usually get a seat.', tone: 'b' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Answering Why? directly with Because...',
        explain:
          'In everyday talk, you can answer a Why? question straight with Because plus your reason.',
        heroes: [
          {
            parts: [
              { text: 'Why', tone: 'a', arrow: 'asks reason', align: 'right' },
              { text: ' do you bike to work? ' },
              { text: 'Because', tone: 'b', arrow: 'direct reply', align: 'left' },
              { text: ' the morning train is packed.', tone: 'b' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-021-b.jpg',
          alt: 'Two coworkers chatting outside a bike rack in front of a Tokyo office',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'In spoken English, answering Why? with "Because..." alone is completely normal. You will often hear it shortened to "\'cause" in fast everyday talk.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Why ', tone: 'a' },
              { text: 'is this ramen shop so popular? ' },
              { text: 'Because the noodles are handmade.', tone: 'b' },
            ],
          },
          {
            parts: [
              { text: 'Why ', tone: 'a' },
              { text: 'are you up so early? ' },
              { text: 'Because I have an eight o\'clock flight.', tone: 'b' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why', tone: 'a' },
              { text: ' do you study at the library every Saturday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Because', tone: 'b' },
              { text: ' my apartment is too noisy on weekends.', tone: 'b' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put the result first, then because + a full reason (I take the train because parking is expensive).',
      'In everyday talk, answer a Why? question directly with Because... (Because the train is packed).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the clean reason link',
        instruction: 'Tap the right word to link the result and reason cleanly.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I walk to the station',
          options: ['because', 'but'],
          circled: 'because',
          after: 'it takes only five minutes.',
        },
        slashItems: [
          {
            id: '021-s1',
            before: 'Yuki loves her new apartment',
            options: ['because', 'so'],
            correct: 'because',
            after: 'it gets lots of morning sun.',
          },
          {
            id: '021-s2',
            before: 'I never drive downtown',
            options: ['because', 'and'],
            correct: 'because',
            after: 'parking is super expensive.',
          },
          {
            id: '021-s3',
            before: '',
            options: [
              'We stay home because it is pouring',
              'Because it is pouring, so we stay home',
            ],
            correct: 'We stay home because it is pouring',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Answer Why? with Because',
        instruction: 'Turn each reason cue into a direct Because reply.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Why do you like this cafe?',
          cue: "it's quiet",
          answer: "Because it's quiet",
          after: '.',
        },
        transformItems: [
          {
            id: '021-t1',
            before: 'Why do you walk to work?',
            cue: "it's close",
            accepted: ["Because it's close", 'Because it is close'],
            displayAnswer: "Because it's close",
            after: '.',
          },
          {
            id: '021-t2',
            before: 'Why does Ren bring lunch?',
            cue: 'it saves money',
            accepted: ['Because it saves money'],
            displayAnswer: 'Because it saves money',
            after: '.',
          },
          {
            id: '021-t3',
            before: 'Why do you take the early train?',
            cue: 'I get a seat',
            accepted: ['Because I get a seat'],
            displayAnswer: 'Because I get a seat',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '021-own',
      cue: 'Explain one everyday habit or choice you make using because.',
      example: 'I drink iced coffee in summer because Tokyo gets really humid.',
      placeholder: 'I ... because ...',
      checkRule: {
        groups: [['\\bbecause\\b']],
        minWords: 5,
        hint: 'Connect your choice and reason with "because" (and skip "so").',
        success: 'Clear reason! One clean "because" makes your English flow smoothly.',
      },
    },
  },

  // =========================================================================
  // 022: Saying what you have
  // =========================================================================
  {
    id: '022',
    number: 22,
    sectionId: 2,
    stage: 1,
    title: 'Saying what you have',
    subtitle: 'have (I/you/we/they) vs. has (he/she/it, never haves).',
    patternPreview: "have / has, don't have, 've got",
    coverLeft: 'assets/grammar/ch-022-a.jpg',
    coverRight: 'assets/grammar/ch-022-b.jpg',
    searchTerms:
      "022 22 saying what you have have / has, don't have, 've got 1. have (i/you/we/they) vs. has (he/she/it, never haves). 2. negative: don't / doesn't have (always plain have). 3. casual 've got / 's got (never drop got).",
    colorKey: {
      aLabel: "Have / Has / 've got",
      bLabel: "Negative (don't / doesn't have)",
    },
    points: [
      {
        number: 1,
        title: 'have vs. has',
        explain:
          'Use have for I, you, we, they. Switch to has for he, she, it, or one thing. Never say haves.',
        heroes: [
          {
            parts: [
              { text: 'My apartment ' },
              { text: 'has', tone: 'a', arrow: 'one thing', align: 'right' },
              { text: ' a sunny balcony, and we ' },
              { text: 'have', tone: 'a', arrow: 'for I / we', align: 'left' },
              { text: ' two bikes.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-022-a.jpg',
          alt: 'A sunlit Tokyo apartment balcony with green plants and two bicycles parked below',
          tone: 'a',
        },
        build: {
          caption: 'How to match have and has',
          headers: [
            { label: 'Who / What' },
            { label: 'Yes', tone: 'a' },
            { label: 'No', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I / you / we / they' },
              { text: 'have', tone: 'a' },
              { text: "don't have", tone: 'b' },
            ],
            [
              { text: 'he / she / it / one thing' },
              { text: 'has', tone: 'a' },
              { text: "doesn't have", tone: 'b' },
            ],
            [
              { text: 'Casual yes (I / we)' },
              { text: "'ve got", tone: 'a' },
              { text: "don't have", tone: 'b' },
            ],
            [
              { text: 'Casual yes (he / she)' },
              { text: "'s got", tone: 'a' },
              { text: "doesn't have", tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has', tone: 'a' },
              { text: ' a folding umbrella in his backpack.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'have', tone: 'a' },
              { text: ' a small rice cooker and a kettle.' },
            ],
          },
          {
            parts: [
              { text: 'This station ' },
              { text: 'has', tone: 'a' },
              { text: ' four main exits.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Tell me about your new apartment in Meguro!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It ' },
              { text: 'has', tone: 'a' },
              { text: ' a huge window and a nice wooden floor.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Saying what you don't have",
        explain:
          "Use don't have or doesn't have. Once doesn't steps in, always drop back to plain have.",
        heroes: [
          {
            parts: [
              { text: 'It ' },
              { text: "doesn't have", tone: 'b', arrow: 'always plain have', align: 'right' },
              { text: ' a dishwasher, and I ' },
              { text: "don't have", tone: 'b', arrow: 'for I/you/we', align: 'left' },
              { text: ' a car.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-022-b.jpg',
          alt: 'A tidy compact Japanese apartment kitchen with dishes drying on a rack by the sink',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: "Because doesn't already carries the -s, always drop back to plain have (It doesn't have a dishwasher, never doesn't has).",
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hana ' },
              { text: "doesn't have", tone: 'b' },
              { text: ' a driver\'s license yet.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "don't have", tone: 'b' },
              { text: ' cash on us right now.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Can we pay by credit card at that little ramen shop?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, it ' },
              { text: "doesn't have", tone: 'b' },
              { text: ' a card reader, only a cash ticket machine.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Casual 've got and 's got",
        explain:
          "In relaxed speech, people also say 've got or 's got to mean have or has. Always keep got.",
        heroes: [
          {
            parts: [
              { text: "I've got", tone: 'a', arrow: 'casual have', align: 'right' },
              { text: ' a spare umbrella, and ' },
              { text: "Ren's got", tone: 'a', arrow: 'casual has', align: 'left' },
              { text: ' a charger.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday talk, "I\'ve got" and "she\'s got" just mean "I have" and "she has" right now. Always keep "got" (say "I\'ve got a bike", never "I\'ve a bike").',
        },
        moreExamples: [
          {
            parts: [
              { text: "We've got", tone: 'a' },
              { text: ' two extra tickets for the baseball game.' },
            ],
          },
          {
            parts: [
              { text: "She's got", tone: 'a' },
              { text: ' a cute little Shiba Inu.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Oh no, my phone is at two percent!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No worries! ' },
              { text: "I've got", tone: 'a' },
              { text: ' a portable battery right here.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use have with I, you, we, they, and has with he, she, it, or one thing (never haves).',
      "Say don't have or doesn't have for negatives, keeping plain have after doesn't (I don't have a car).",
      "In casual speech, use 've got or 's got to mean have or has, always keeping got.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick have or has',
        instruction: 'Tap have or has to match the person or thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki',
          options: ['have', 'has'],
          circled: 'has',
          after: 'a blue city bike.',
        },
        slashItems: [
          {
            id: '022-s1',
            before: 'Our apartment building',
            options: ['have', 'has'],
            correct: 'has',
            after: 'a bike parking area.',
          },
          {
            id: '022-s2',
            before: 'Ken and Maya',
            options: ['have', 'has'],
            correct: 'have',
            after: 'a meeting in Osaka tomorrow.',
          },
          {
            id: '022-s3',
            before: 'That matcha cafe',
            options: ['haves', 'has'],
            correct: 'has',
            after: 'free Wi-Fi.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Make it negative with don't / doesn't have",
        instruction: "Change each positive phrase to don't have or doesn't have.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'My apartment',
          cue: 'has a dryer (no)',
          answer: "doesn't have a dryer",
          after: '.',
        },
        transformItems: [
          {
            id: '022-t1',
            before: 'This room',
            cue: 'has a balcony (no)',
            accepted: ["doesn't have a balcony", 'does not have a balcony'],
            displayAnswer: "doesn't have a balcony",
            after: '.',
          },
          {
            id: '022-t2',
            before: 'I',
            cue: 'have a car (no)',
            accepted: ["don't have a car", 'do not have a car'],
            displayAnswer: "don't have a car",
            after: '.',
          },
          {
            id: '022-t3',
            before: 'Sora',
            cue: 'has a Suica card (no)',
            accepted: ["doesn't have a Suica card", 'does not have a Suica card'],
            displayAnswer: "doesn't have a Suica card",
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Keep got with 've got / 's got",
        instruction: 'Tap the natural everyday form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ["I've got", "I've"],
          circled: "I've got",
          after: 'a spare mask in my bag.',
        },
        slashItems: [
          {
            id: '022-s4',
            before: '',
            options: ["She's", "She's got"],
            correct: "She's got",
            after: 'a great camera for street photos.',
          },
          {
            id: '022-s5',
            before: '',
            options: ["We've got", "We've"],
            correct: "We've got",
            after: 'ten minutes before the bus leaves.',
          },
          {
            id: '022-s6',
            before: 'My brother',
            options: ["doesn't has", "doesn't have"],
            correct: "doesn't have",
            after: 'any classes on Wednesdays.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '022-own',
      cue: 'Write one sentence about something your apartment or bag has, and something it does not have.',
      example: "My apartment has a sunny window, but it doesn't have an oven.",
      placeholder: "My ... has ..., but it doesn't have ...",
      checkRule: {
        groups: [
          ['\\b(?:have|has|\'ve got|\'s got)\\b'],
          ["\\b(?:don't have|doesn't have|do not have|does not have)\\b"],
        ],
        minWords: 6,
        hint: "Use have / has (or 've got) and don't have / doesn't have in your sentence.",
        success: 'Spot on! You kept plain "have" right after doesn\'t / don\'t.',
      },
    },
  },

  // =========================================================================
  // 023: Asking what someone has
  // =========================================================================
  {
    id: '023',
    number: 23,
    sectionId: 2,
    stage: 1,
    title: 'Asking what someone has',
    subtitle: 'Start with Do or Does + have (always have, never has).',
    patternPreview: 'Do / Does ... have?',
    coverLeft: 'assets/grammar/ch-023-a.jpg',
    coverRight: 'assets/grammar/ch-023-b.jpg',
    searchTerms:
      "023 23 asking what someone has do / does ... have? 1. start with do or does + have (always have, never has). 2. reply shortly with do / don't or does / doesn't.",
    colorKey: {
      aLabel: 'Question (Do / Does ... have?)',
      bLabel: "Short reply (do / does / don't / doesn't)",
    },
    points: [
      {
        number: 1,
        title: 'Start with Do or Does + plain have',
        explain:
          'Start with Do (I/you/we/they) or Does (he/she/it). Always use plain have, never has.',
        heroes: [
          {
            parts: [
              { text: 'Do', tone: 'a', arrow: 'for you/they', align: 'right' },
              { text: ' you ' },
              { text: 'have', tone: 'a', arrow: 'always plain', align: 'right', pos: 'top' },
              { text: ' a Suica card?' },
            ],
          },
          {
            parts: [
              { text: 'Does', tone: 'a', arrow: 'for one thing', align: 'right' },
              { text: ' your apartment ' },
              { text: 'have', tone: 'a', arrow: 'never has', align: 'left' },
              { text: ' an elevator?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-023-a.jpg',
          alt: 'Two friends standing outside a modern Tokyo apartment building checking the lobby elevator',
          tone: 'a',
        },
        build: {
          caption: 'Questions and short replies',
          headers: [
            { label: 'Question', tone: 'a' },
            { label: 'Yes reply', tone: 'b' },
            { label: 'No reply', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Do you have a pen?', tone: 'a' },
              { text: 'Yes, I do.', tone: 'b' },
              { text: "No, I don't.", tone: 'b' },
            ],
            [
              { text: 'Do they have Wi-Fi?', tone: 'a' },
              { text: 'Yes, they do.', tone: 'b' },
              { text: "No, they don't.", tone: 'b' },
            ],
            [
              { text: 'Does it have an elevator?', tone: 'a' },
              { text: 'Yes, it does.', tone: 'b' },
              { text: "No, it doesn't.", tone: 'b' },
            ],
            [
              { text: 'Does Ken have a bike?', tone: 'a' },
              { text: 'Yes, he does.', tone: 'b' },
              { text: "No, he doesn't.", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Standard US English asks "Do you have...?" (you may also hear British "Have you got...?" in movies and podcasts).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Do', tone: 'a' },
              { text: ' you ' },
              { text: 'have', tone: 'a' },
              { text: ' an extra umbrella?' },
            ],
          },
          {
            parts: [
              { text: 'Does', tone: 'a' },
              { text: ' this cafe ' },
              { text: 'have', tone: 'a' },
              { text: ' oat milk?' },
            ],
          },
          {
            parts: [
              { text: 'Does', tone: 'a' },
              { text: ' Maya ' },
              { text: 'have', tone: 'a' },
              { text: ' time for lunch today?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Does', tone: 'a' },
              { text: ' your new place in Shibuya ' },
              { text: 'have', tone: 'a' },
              { text: ' an elevator?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, ' },
              { text: 'it does', tone: 'b' },
              { text: '! Luckily, I am on the fifth floor.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Reply shortly with do / don't or does / doesn't",
        explain:
          'Echo do or does in your short answer instead of repeating the word have.',
        heroes: [
          {
            parts: [
              { text: 'Does', tone: 'a', arrow: 'question helper', align: 'right' },
              { text: ' this train have a quiet car? Yes, ' },
              { text: 'it does', tone: 'b', arrow: 'echo does', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-023-b.jpg',
          alt: 'A smiling station attendant answering a traveler holding a Shinkansen ticket',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Match the question\'s helper word: answer "Do you have...?" with "Yes, I do" or "No, I don\'t" (not "Yes, I have").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Do', tone: 'a' },
              { text: ' you ' },
              { text: 'have', tone: 'a' },
              { text: ' small change? No, ' },
              { text: "I don't", tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Does', tone: 'a' },
              { text: ' Ren ' },
              { text: 'have', tone: 'a' },
              { text: ' a sister? Yes, ' },
              { text: 'he does', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do', tone: 'a' },
              { text: ' they ' },
              { text: 'have', tone: 'a' },
              { text: ' an English menu at this izakaya?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, ' },
              { text: 'they do', tone: 'b' },
              { text: '! Just ask the server.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Ask with Do or Does + person + plain have, never has (Does your apartment have an elevator?).',
      "Answer shortly with do/don't or does/doesn't instead of repeating have (Yes, it does).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick Do / Does and plain have',
        instruction: 'Tap the right helper or verb to complete each question.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Do', 'Does'],
          circled: 'Does',
          after: 'this building have a bike rack?',
        },
        slashItems: [
          {
            id: '023-s1',
            before: '',
            options: ['Do', 'Does'],
            correct: 'Do',
            after: 'you have a spare phone cable?',
          },
          {
            id: '023-s2',
            before: 'Does your office',
            options: ['have', 'has'],
            correct: 'have',
            after: 'a coffee machine?',
          },
          {
            id: '023-s3',
            speakerA: 'Does Hana have a brother?',
            before: 'No,',
            options: ["she haven't", "she doesn't"],
            correct: "she doesn't",
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Turn statements into questions',
        instruction: 'Rewrite each cue as a Do or Does ... have? question.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'you / a Suica card',
          answer: 'Do you have a Suica card',
          after: '?',
        },
        transformItems: [
          {
            id: '023-t1',
            cue: 'your apartment / an elevator',
            accepted: ['Does your apartment have an elevator'],
            displayAnswer: 'Does your apartment have an elevator',
            after: '?',
          },
          {
            id: '023-t2',
            cue: 'they / matcha ice cream',
            accepted: ['Do they have matcha ice cream'],
            displayAnswer: 'Do they have matcha ice cream',
            after: '?',
          },
          {
            id: '023-t3',
            cue: 'Ken / a car',
            accepted: ['Does Ken have a car'],
            displayAnswer: 'Does Ken have a car',
            after: '?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '023-own',
      cue: 'Ask a Do / Does ... have? question about a friend, cafe, or apartment, and add a short reply.',
      example: 'Does your favorite cafe have power outlets? Yes, it does.',
      placeholder: 'Does ... have ...? Yes, ... / No, ...',
      checkRule: {
        groups: [
          ['\\b(?:do|does)\\b'],
          ['\\bhave\\b'],
          ["\\b(?:do|does|don't|doesn't)\\b"],
        ],
        minWords: 5,
        hint: 'Ask with "Do / Does ... have?" and include a short reply like "Yes, it does."',
        success: 'Natural US question and crisp short reply!',
      },
    },
  },

  // =========================================================================
  // 024: Things you count vs. things you measure
  // =========================================================================
  {
    id: '024',
    number: 24,
    sectionId: 2,
    stage: 1,
    title: 'Things you count vs. things you measure',
    subtitle: 'Counted things use a / an, numbers, are; measured things use some and is (some rice).',
    patternPreview: 'eggs vs. rice, some / any',
    coverLeft: 'assets/grammar/ch-024-a.jpg',
    coverRight: 'assets/grammar/ch-024-b.jpg',
    searchTerms:
      '024 24 things you count vs. things you measure eggs vs. rice, some / any 1. counted things use a / an, numbers, are; measured things use some and is (some rice). 2. switch some to any in negatives and questions. 3. count measured thi',
    colorKey: {
      aLabel: 'Counted (a / numbers / are)',
      bLabel: 'Measured (some / any / is / containers)',
    },
    points: [
      {
        number: 1,
        title: 'Counted things vs. measured things',
        explain:
          'Counted things use a, numbers, and are. Measured things like rice or water use some and is, with no -s.',
        heroes: [
          {
            parts: [
              { text: 'There ' },
              { text: 'are some eggs', tone: 'a', arrow: 'counted, are', align: 'right' },
              { text: ' in the fridge, and ' },
              { text: "there's some rice", tone: 'b', arrow: 'measured, is', align: 'left' },
              { text: ' left.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-024-a.jpg',
          alt: 'An open Japanese kitchen counter with a carton of eggs and a warm bowl of steamed rice',
          tone: 'a',
        },
        build: {
          caption: 'Counted vs. measured food',
          headers: [
            { label: 'Kind' },
            { label: 'Yes', tone: 'a' },
            { label: 'No / Question', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Counted (1)' },
              { text: 'an egg, a banana', tone: 'a' },
              { text: "isn't an egg", tone: 'b' },
            ],
            [
              { text: 'Counted (2+)' },
              { text: 'some eggs / three eggs', tone: 'a' },
              { text: "aren't any eggs", tone: 'b' },
            ],
            [
              { text: 'Measured (mass)' },
              { text: 'some rice / some tea', tone: 'b' },
              { text: "isn't any rice", tone: 'b' },
            ],
            [
              { text: 'With container' },
              { text: 'two bottles of tea', tone: 'b' },
              { text: 'a bowl of rice', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Rice, bread, water, coffee, and money are measured in English: say "a slice of bread" or "a bowl of rice", never "a bread" or "two rices".',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There are ', tone: 'a' },
              { text: 'four apples', tone: 'a' },
              { text: ' on the counter.' },
            ],
          },
          {
            parts: [
              { text: "There's ", tone: 'b' },
              { text: 'some cold barley tea', tone: 'b' },
              { text: ' in the pitcher.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What can we make for breakfast?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'We have ' },
              { text: 'three eggs', tone: 'a' },
              { text: ' and ' },
              { text: 'some miso soup', tone: 'b' },
              { text: ' from last night.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Switch some to any in negatives and questions',
        explain:
          'Use some in yes lines. Switch to any in negatives and questions for both counted and measured things.',
        heroes: [
          {
            parts: [
              { text: "There isn't " },
              { text: 'any rice', tone: 'b', arrow: 'negative -> any', align: 'right' },
              { text: '. Do we have ' },
              { text: 'any noodles', tone: 'a', arrow: 'question -> any', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-024-b.jpg',
          alt: 'Ken peeking into a nearly empty rice cooker while Yuki checks the pantry for noodles',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'One friendly exception: use "some" in polite offers and requests when you expect yes ("Would you like some tea?" or "Can I have some water?").',
        },
        moreExamples: [
          {
            parts: [
              { text: "We don't have " },
              { text: 'any milk', tone: 'b' },
              { text: ' for coffee.' },
            ],
          },
          {
            parts: [
              { text: 'Are there ' },
              { text: 'any tomatoes', tone: 'a' },
              { text: ' in the basket?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is there ' },
              { text: 'any soy milk', tone: 'b' },
              { text: ' left?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, there ' },
              { text: "isn't any", tone: 'b' },
              { text: ', so I will pick up ' },
              { text: 'some', tone: 'b' },
              { text: ' on my way home.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Count measured things with containers',
        explain:
          'To count liquids or measured foods, count the container or piece first, then add of.',
        heroes: [
          {
            parts: [
              { text: 'Please grab ' },
              { text: 'two bottles of', tone: 'b', arrow: 'count container', align: 'right' },
              { text: ' green tea and ' },
              { text: 'a loaf of', tone: 'b', arrow: 'count piece', align: 'left' },
              { text: ' bread.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Aoi had ' },
              { text: 'a bowl of rice', tone: 'b' },
              { text: ' and ' },
              { text: 'a cup of matcha', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Can I have ' },
              { text: 'two slices of toast', tone: 'b' },
              { text: ' and ' },
              { text: 'a glass of water', tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'I am stopping by the convenience store. Need anything?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, please! ' },
              { text: 'Two bottles of water', tone: 'b' },
              { text: ' and ' },
              { text: 'a carton of milk', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Counted things take a/an, numbers, and are (some eggs); measured things take some and is (some rice).',
      'Use some in positive lines, and switch to any in negatives and questions (Do we have any noodles?).',
      'Count measured things by naming a container or piece plus of (two bottles of tea, a loaf of bread).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Counted vs. measured',
        instruction: 'Tap the right verb or word for counted and measured food.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'There',
          options: ['is', 'are'],
          circled: 'is',
          after: 'some warm rice in the cooker.',
        },
        slashItems: [
          {
            id: '024-s1',
            before: 'There',
            options: ['is', 'are'],
            correct: 'are',
            after: 'six eggs in the carton.',
          },
          {
            id: '024-s2',
            before: 'I usually have',
            options: ['a bread', 'some bread'],
            correct: 'some bread',
            after: 'for breakfast.',
          },
          {
            id: '024-s3',
            before: 'There',
            options: ['is', 'are'],
            correct: 'is',
            after: 'some cold green tea on the table.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Choose some or any',
        instruction: 'Tap some for yes lines and any for negatives or questions.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "There isn't",
          options: ['some', 'any'],
          circled: 'any',
          after: 'sugar in this jar.',
        },
        slashItems: [
          {
            id: '024-s4',
            before: 'Do we have',
            options: ['some', 'any'],
            correct: 'any',
            after: 'butter left?',
          },
          {
            id: '024-s5',
            before: 'Mina bought',
            options: ['some', 'any'],
            correct: 'some',
            after: 'fresh strawberries at the station.',
          },
          {
            id: '024-s6',
            before: "There aren't",
            options: ['some', 'any'],
            correct: 'any',
            after: 'lemons in the fridge.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Add the container + of',
        instruction: 'Turn each cue into a natural container phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'We need',
          cue: 'tea / 2 bottles',
          answer: 'two bottles of tea',
          after: '.',
        },
        transformItems: [
          {
            id: '024-t1',
            before: 'I would like',
            cue: 'rice / 1 bowl',
            accepted: ['a bowl of rice', 'one bowl of rice'],
            displayAnswer: 'a bowl of rice',
            after: '.',
          },
          {
            id: '024-t2',
            before: 'Ken ate',
            cue: 'bread / 2 slices',
            accepted: ['two slices of bread', '2 slices of bread'],
            displayAnswer: 'two slices of bread',
            after: '.',
          },
          {
            id: '024-t3',
            before: 'Please pass',
            cue: 'water / 1 glass',
            accepted: ['a glass of water', 'one glass of water'],
            displayAnswer: 'a glass of water',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '024-own',
      cue: 'Write one sentence about what is (or is not) in your kitchen using some, any, or a container.',
      example: "There are some eggs and a bottle of green tea in my fridge, but there isn't any milk.",
      placeholder: "There is some ..., and there isn't any ...",
      checkRule: {
        groups: [['\\b(?:some|any|bottle|bottles|cup|cups|bowl|bowls|slice|slices|glass|glasses)\\b']],
        minWords: 5,
        hint: 'Use "some", "any", or a container phrase like "a cup of..." or "a bottle of...".',
        success: 'Delicious and exact! Counted and measured nouns are right on target.',
      },
    },
  },

  // =========================================================================
  // 025: Asking amounts
  // =========================================================================
  {
    id: '025',
    number: 25,
    sectionId: 2,
    stage: 1,
    title: 'Asking amounts',
    subtitle: 'How many (counted) vs. How much (measured).',
    patternPreview: 'How many / much?, too many / much, enough',
    coverLeft: 'assets/grammar/ch-025-a.jpg',
    coverRight: 'assets/grammar/ch-025-b.jpg',
    searchTerms:
      '025 25 asking amounts how many / much?, too many / much, enough 1. how many (counted) vs. how much (measured). 2. over the limit: too many (counted) vs. too much (measured). 3. enough / not enough works before both kinds.',
    colorKey: {
      aLabel: 'Counted (How many / too many)',
      bLabel: 'Measured & limit (How much / too much / enough)',
    },
    points: [
      {
        number: 1,
        title: 'How many vs. How much',
        explain:
          'Ask How many before counted plural things. Ask How much before measured things or prices.',
        heroes: [
          {
            parts: [
              { text: 'How many', tone: 'a', arrow: 'counted 2+', align: 'right' },
              { text: ' rice balls should we buy?' },
            ],
          },
          {
            parts: [
              { text: 'How much', tone: 'b', arrow: 'measured thing', align: 'right' },
              { text: ' soy sauce do we need?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-025-a.jpg',
          alt: 'Haruka and Sam cooking dinner together with rice balls and a bottle of soy sauce',
          tone: 'a',
        },
        build: {
          caption: 'Matching counted and measured amounts',
          headers: [
            { label: 'Meaning' },
            { label: 'Counted (eggs, bags)', tone: 'a' },
            { label: 'Measured (sauce, time)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Ask amount' },
              { text: 'How many bags?', tone: 'a' },
              { text: 'How much soy sauce?', tone: 'b' },
            ],
            [
              { text: 'Too big (problem)' },
              { text: 'too many bags', tone: 'a' },
              { text: 'too much salt', tone: 'b' },
            ],
            [
              { text: 'Just right' },
              { text: 'enough chairs', tone: 'b' },
              { text: 'enough water', tone: 'b' },
            ],
            [
              { text: 'Short of need' },
              { text: 'not enough chairs', tone: 'b' },
              { text: 'not enough time', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'How many', tone: 'a' },
              { text: ' stops is it to Shinjuku?' },
            ],
          },
          {
            parts: [
              { text: 'How much', tone: 'b' },
              { text: ' is a one-way ticket to Kyoto?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How many', tone: 'a' },
              { text: ' people are coming to the picnic?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Six! ' },
              { text: 'How much', tone: 'b' },
              { text: ' ice do we need for the drinks?' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Over the limit: too many vs. too much',
        explain:
          'Use too many (counted) or too much (measured) when there is more than you want.',
        heroes: [
          {
            parts: [
              { text: "Careful, that's " },
              { text: 'too much', tone: 'b', arrow: 'measured problem', align: 'left' },
              { text: ' salt, and we packed ' },
              { text: 'too many', tone: 'a', arrow: 'counted problem', align: 'left' },
              { text: ' snacks!' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-025-b.jpg',
          alt: 'A funny kitchen moment pouring soy sauce with a pile of extra snack bags on the table',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: '"Too many" and "too much" always mean a problem. For a happy big amount, use "lots of" or "a lot of" ("Kyoto has lots of great food", not "too much").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There are ' },
              { text: 'too many', tone: 'a' },
              { text: ' people on the eight o\'clock train.' },
            ],
          },
          {
            parts: [
              { text: 'Don\'t drink ' },
              { text: 'too much', tone: 'b' },
              { text: ' coffee late at night.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Why is your suitcase so heavy?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I bought ' },
              { text: 'too many', tone: 'a' },
              { text: ' souvenirs in Hokkaido!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Just right: enough and not enough',
        explain:
          'Put enough or not enough right before both counted plural things and measured things.',
        heroes: [
          {
            parts: [
              { text: 'We have ' },
              { text: 'enough', tone: 'b', arrow: 'before counted', align: 'right' },
              { text: ' chairs, but we do not have ' },
              { text: 'enough', tone: 'b', arrow: 'before measured', align: 'left' },
              { text: ' water.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Do you have ' },
              { text: 'enough', tone: 'b' },
              { text: ' cash on your Suica card?' },
            ],
          },
          {
            parts: [
              { text: 'There are ' },
              { text: 'not enough', tone: 'b' },
              { text: ' power outlets in this cafe.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do we have ' },
              { text: 'enough', tone: 'b' },
              { text: ' time to grab a quick coffee?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, the train leaves in twenty minutes. That is ' },
              { text: 'enough', tone: 'b' },
              { text: ' time.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Ask How many for counted plurals (How many rice balls?) and How much for measured things or prices.',
      'Use too many (counted) or too much (measured) only when an amount is over the limit.',
      'Put enough or not enough right before counted plurals or measured things (enough chairs, not enough water).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'How many vs. How much',
        instruction: 'Tap How many (counted) or How much (measured).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['How many', 'How much'],
          circled: 'How much',
          after: 'milk goes in this recipe?',
        },
        slashItems: [
          {
            id: '025-s1',
            before: '',
            options: ['How many', 'How much'],
            correct: 'How many',
            after: 'tickets do we need for the museum?',
          },
          {
            id: '025-s2',
            before: '',
            options: ['How many', 'How much'],
            correct: 'How much',
            after: 'time do we have before boarding?',
          },
          {
            id: '025-s3',
            before: '',
            options: ['How many', 'How much'],
            correct: 'How many',
            after: 'cups of tea do you drink a day?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Too many, too much, or lots of',
        instruction: 'Pick the natural phrase for each problem or happy amount.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Whoa, this soup has',
          options: ['too many', 'too much'],
          circled: 'too much',
          after: 'pepper!',
        },
        slashItems: [
          {
            id: '025-s4',
            before: 'There are',
            options: ['too many', 'too much'],
            correct: 'too many',
            after: 'emails in my inbox today.',
          },
          {
            id: '025-s5',
            before: 'I love Osaka because it has',
            options: ['too much', 'lots of'],
            correct: 'lots of',
            after: 'amazing street food!',
          },
          {
            id: '025-s6',
            before: 'We spent',
            options: ['too many', 'too much'],
            correct: 'too much',
            after: 'money at the department store.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Build too many, too much, or enough',
        instruction: 'Turn each cue into a crisp amount phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'We have',
          cue: 'not / time',
          answer: 'not enough time',
          after: '.',
        },
        transformItems: [
          {
            id: '025-t1',
            before: 'There are',
            cue: 'not / chairs',
            accepted: ['not enough chairs'],
            displayAnswer: 'not enough chairs',
            after: 'for everyone.',
          },
          {
            id: '025-t2',
            before: 'This latte has',
            cue: 'too / sugar',
            accepted: ['too much sugar'],
            displayAnswer: 'too much sugar',
            after: '.',
          },
          {
            id: '025-t3',
            before: 'Ren carries',
            cue: 'too / bags',
            accepted: ['too many bags'],
            displayAnswer: 'too many bags',
            after: 'to work.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '025-own',
      cue: 'Write one sentence about food, work, or daily life using How many, How much, too much, too many, or enough.',
      example: 'I never have enough time in the morning, and I drink too much iced coffee.',
      placeholder: 'I have enough ... / I drink too much ...',
      checkRule: {
        groups: [['\\b(?:how many|how much|too many|too much|enough)\\b']],
        minWords: 5,
        hint: 'Use How many, How much, too many, too much, or enough.',
        success: 'Clean amount check! You matched counted and measured smoothly.',
      },
    },
  },

  // =========================================================================
  // 026: Checking if things fit
  // =========================================================================
  {
    id: '026',
    number: 26,
    sectionId: 2,
    stage: 1,
    title: 'Checking if things fit',
    subtitle: 'too goes BEFORE a describing word for a problem (too tight).',
    patternPreview: 'too + word, word + enough',
    coverLeft: 'assets/grammar/ch-026-a.jpg',
    coverRight: 'assets/grammar/ch-026-b.jpg',
    searchTerms:
      '026 26 checking if things fit too + word, word + enough 1. too goes before a describing word for a problem (too tight). 2. enough goes after a describing word (not long enough). 3. ask does it fit? or is it too ...?.',
    colorKey: {
      aLabel: 'Problem (too + describing word)',
      bLabel: 'Limit (describing word + enough)',
    },
    points: [
      {
        number: 1,
        title: 'too goes BEFORE a describing word',
        explain:
          'Put too right BEFORE a describing word when something goes over the limit and causes a problem.',
        heroes: [
          {
            parts: [
              { text: 'The shoulders are ' },
              { text: 'too tight', tone: 'a', arrow: 'too goes first', align: 'left' },
              { text: ', and this scarf is ' },
              { text: 'too bright', tone: 'a', arrow: 'a problem', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-026-a.jpg',
          alt: 'Ren trying on a snug winter coat in a Shibuya clothing shop mirror',
          tone: 'a',
        },
        build: {
          caption: 'Watch where too and enough sit',
          headers: [
            { label: 'Meaning' },
            { label: 'Order', tone: 'a' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Over limit (problem)' },
              { text: 'too + describing word', tone: 'a' },
              { text: 'too tight, too short', tone: 'a' },
            ],
            [
              { text: 'Meets mark' },
              { text: 'describing word + enough', tone: 'b' },
              { text: 'warm enough, big enough', tone: 'b' },
            ],
            [
              { text: 'Short of mark' },
              { text: 'not + describing word + enough', tone: 'b' },
              { text: 'not long enough', tone: 'b' },
            ],
            [
              { text: 'Check fit' },
              { text: 'Does it fit? / Do they fit?', tone: 'a' },
              { text: 'Is it too tight?', tone: 'a' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'These rain boots are ' },
              { text: 'too heavy', tone: 'a' },
              { text: ' for walking far.' },
            ],
          },
          {
            parts: [
              { text: 'This green tea is ' },
              { text: 'too hot', tone: 'a' },
              { text: ' to drink right now.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How do those sneakers feel?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'They look nice, but the toes are ' },
              { text: 'too tight', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'enough goes AFTER a describing word',
        explain:
          'Put enough right AFTER a describing word to say if something meets the mark.',
        heroes: [
          {
            parts: [
              { text: "The sleeves aren't " },
              { text: 'long enough', tone: 'b', arrow: 'enough goes after', align: 'left' },
              { text: ', but the coat is ' },
              { text: 'warm enough', tone: 'b', arrow: 'meets mark', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-026-b.jpg',
          alt: 'Yuki checking sleeve length on a warm wool coat in a bright fitting room',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Notice the flip: "enough" goes BEFORE a thing ("enough money"), but AFTER a describing word ("warm enough", never "enough warm").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Is this backpack ' },
              { text: 'big enough', tone: 'b' },
              { text: ' for your laptop?' },
            ],
          },
          {
            parts: [
              { text: 'My light jacket is not ' },
              { text: 'warm enough', tone: 'b' },
              { text: ' for Sapporo in January.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you getting that blue tote bag?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, it is not ' },
              { text: 'wide enough', tone: 'b' },
              { text: ' for my bento box.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Asking Does it fit? and Is it too...?',
        explain:
          'Ask Does it fit? for one item, Do they fit? for pairs like shoes or pants, or Is it too...?',
        heroes: [
          {
            parts: [
              { text: 'Does', tone: 'a', arrow: 'one item', align: 'right' },
              { text: ' this coat fit? Is it ' },
              { text: 'too short', tone: 'a', arrow: 'check problem', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Items with two halves (pants, jeans, shoes, glasses) count as plural in English, so ask "Do they fit?" and "Are they too tight?"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Do these jeans fit', tone: 'a' },
              { text: ', or are they ' },
              { text: 'too loose', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Does that helmet fit', tone: 'a' },
              { text: ' safely?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Does this cardigan fit', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! It fits nicely, and the color is not ' },
              { text: 'too dark', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put too before a describing word when something goes over the limit (too tight, too bright).',
      'Put enough after a describing word to say if it meets the mark (warm enough, not long enough).',
      'Ask Does it fit? for one item and Do they fit? for pairs like shoes or pants.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Spot too + describing word',
        instruction: 'Tap the right word for a problem or a happy level.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I cannot wear these shoes. They are',
          options: ['too', 'enough'],
          circled: 'too',
          after: 'small.',
        },
        slashItems: [
          {
            id: '026-s1',
            before: 'This ramen broth is',
            options: ['too', 'very'],
            correct: 'too',
            after: 'salty, so I cannot finish it.',
          },
          {
            id: '026-s2',
            before: 'The sweater looks nice, but the neck is',
            options: ['tight too', 'too tight'],
            correct: 'too tight',
            after: '.',
          },
          {
            id: '026-s3',
            before: 'This suitcase is',
            options: ['too big', 'enough big'],
            correct: 'too big',
            after: 'for the small train locker.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Put enough AFTER the describing word',
        instruction: 'Put each cue in the right order with enough.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'This coat is',
          cue: 'warm / enough',
          answer: 'warm enough',
          after: '.',
        },
        transformItems: [
          {
            id: '026-t1',
            before: 'The sleeves are',
            cue: 'not / long / enough',
            accepted: ['not long enough'],
            displayAnswer: 'not long enough',
            after: '.',
          },
          {
            id: '026-t2',
            before: 'Is this desk',
            cue: 'big / enough',
            accepted: ['big enough'],
            displayAnswer: 'big enough',
            after: 'for two monitors?',
          },
          {
            id: '026-t3',
            before: 'The water is',
            cue: 'not / hot / enough',
            accepted: ['not hot enough'],
            displayAnswer: 'not hot enough',
            after: 'for green tea.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Fitting room questions',
        instruction: 'Tap the matching question for one item or a pair.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Does this shirt fit', 'Do this shirt fit'],
          circled: 'Does this shirt fit',
          after: '?',
        },
        slashItems: [
          {
            id: '026-s4',
            before: '',
            options: ['Does those pants fit', 'Do those pants fit'],
            correct: 'Do those pants fit',
            after: '?',
          },
          {
            id: '026-s5',
            before: '',
            options: ['Is it too loose', 'Is it enough loose'],
            correct: 'Is it too loose',
            after: 'around the waist?',
          },
          {
            id: '026-s6',
            before: '',
            options: ['Does these boots fit', 'Do these boots fit'],
            correct: 'Do these boots fit',
            after: 'with thick winter socks?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '026-own',
      cue: 'Describe a coat, bag, room, or drink using "too + word" or "word + enough".',
      example: 'My winter jacket is warm enough for Tokyo, and the pockets are big enough for my phone.',
      placeholder: 'My ... is too ... / ... is not ... enough.',
      checkRule: {
        groups: [['\\b(?:too\\s+[a-z]+|[a-z]+\\s+enough)\\b']],
        minWords: 5,
        hint: 'Use "too + describing word" (too tight) or "describing word + enough" (warm enough).',
        success: 'Spot-on order! Putting enough right after the describing word sounds super natural.',
      },
    },
  },

  // =========================================================================
  // 027: Putting describing words in order
  // =========================================================================
  {
    id: '027',
    number: 27,
    sectionId: 2,
    stage: 1,
    title: 'Putting describing words in order',
    subtitle: 'Opinion (cute, great) comes before facts (small, blue, old).',
    patternPreview: 'opinion + fact + material',
    coverLeft: 'assets/grammar/ch-027-a.jpg',
    coverRight: 'assets/grammar/ch-027-b.jpg',
    searchTerms:
      '027 27 putting describing words in order opinion + fact + material 1. opinion (cute, great) comes before facts (small, blue, old). 2. material sits closest to the thing (leather bag, wooden bowl, woolen scarf).',
    colorKey: {
      aLabel: 'Opinion first (cute / great / cozy)',
      bLabel: 'Fact & material closer (little / blue / wooden)',
    },
    points: [
      {
        number: 1,
        title: 'Opinion comes before facts',
        explain:
          'Put what you think (cute, great, cozy) first, then plain facts like size, age, or color.',
        heroes: [
          {
            parts: [
              { text: 'We found a ' },
              { text: 'cozy', tone: 'a', arrow: 'opinion first', align: 'right' },
              { text: ' ' },
              { text: 'little blue', tone: 'b', arrow: 'facts next', align: 'left', pos: 'top' },
              { text: ' cafe near Kamakura Station.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-027-a.jpg',
          alt: 'A cozy little blue corner cafe with warm lights along a Kamakura street',
          tone: 'a',
        },
        build: {
          caption: 'Natural order before the thing',
          headers: [
            { label: '1. Opinion', tone: 'a' },
            { label: '2. Fact', tone: 'b' },
            { label: '3. Material', tone: 'b' },
            { label: '4. Thing' },
          ],
          rows: [
            [
              { text: 'cute', tone: 'a' },
              { text: 'little', tone: 'b' },
              { text: 'wooden', tone: 'b' },
              { text: 'teacup' },
            ],
            [
              { text: 'nice', tone: 'a' },
              { text: 'brown', tone: 'b' },
              { text: 'leather', tone: 'b' },
              { text: 'bag' },
            ],
            [
              { text: 'soft', tone: 'a' },
              { text: 'red', tone: 'b' },
              { text: 'woolen', tone: 'b' },
              { text: 'scarf' },
            ],
            [
              { text: 'great', tone: 'a' },
              { text: 'new', tone: 'b' },
              { text: 'glass', tone: 'b' },
              { text: 'building' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'You do not need to memorize a giant chart: in real talk people rarely stack more than two or three describing words before a thing.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There is a ' },
              { text: 'great', tone: 'a' },
              { text: ' ' },
              { text: 'new', tone: 'b' },
              { text: ' ramen shop by the river.' },
            ],
          },
          {
            parts: [
              { text: 'Ken wears a ' },
              { text: 'cool', tone: 'a' },
              { text: ' ' },
              { text: 'black', tone: 'b' },
              { text: ' jacket.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you see Mina\'s new bike?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! It is a ' },
              { text: 'cute', tone: 'a' },
              { text: ' ' },
              { text: 'small green', tone: 'b' },
              { text: ' city bike.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Material sits closest to the thing',
        explain:
          'Put what the thing is made of (wooden, leather, cotton, woolen) right next to the thing.',
        heroes: [
          {
            parts: [
              { text: 'Aoi bought a ' },
              { text: 'cute', tone: 'a', arrow: 'opinion first', align: 'right' },
              { text: ' little ' },
              { text: 'wooden teacup', tone: 'b', arrow: 'material closest', align: 'left' },
              { text: ' in Kyoto.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-027-b.jpg',
          alt: 'A handmade wooden teacup and a soft woolen scarf displayed on a Kyoto shop shelf',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Skip commas between an opinion and a fact ("a great new cafe", not "a great, new cafe"). Use "wooden" (not "wood") before a thing.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'This soup comes in a ' },
              { text: 'lovely', tone: 'a' },
              { text: ' ' },
              { text: 'wooden bowl', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Taro carries a ' },
              { text: 'nice', tone: 'a' },
              { text: ' ' },
              { text: 'brown leather bag', tone: 'b' },
              { text: ' to work.' },
            ],
          },
          {
            parts: [
              { text: 'She knitted a ' },
              { text: 'warm', tone: 'a' },
              { text: ' ' },
              { text: 'woolen scarf', tone: 'b' },
              { text: ' for winter.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What did you get at the Kyoto craft market?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I found a ' },
              { text: 'pretty', tone: 'a' },
              { text: ' ' },
              { text: 'round wooden tray', tone: 'b' },
              { text: ' for my tea set.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put opinion words first (cozy, cute), then plain facts like size, age, or color (a cozy little blue cafe).',
      'Place what the thing is made of closest to the thing (a cute little wooden teacup).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Opinion before facts',
        instruction: 'Tap the phrase that sounds natural in English.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'We tried',
          options: ['a great new cafe', 'a new great cafe'],
          circled: 'a great new cafe',
          after: 'in Shibuya.',
        },
        slashItems: [
          {
            id: '027-s1',
            before: 'Yuki adopted',
            options: ['a cute white cat', 'a white cute cat'],
            correct: 'a cute white cat',
            after: 'last month.',
          },
          {
            id: '027-s2',
            before: 'They stayed in',
            options: ['an old cozy inn', 'a cozy old inn'],
            correct: 'a cozy old inn',
            after: 'near Hakone.',
          },
          {
            id: '027-s3',
            before: 'Sam bought',
            options: ['a cool blue umbrella', 'a blue cool umbrella'],
            correct: 'a cool blue umbrella',
            after: 'at the station.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Put material right next to the thing',
        instruction: 'Arrange each cue in natural order: opinion -> fact -> material -> thing.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Aoi has a',
          cue: 'wooden / cute / cup',
          answer: 'cute wooden cup',
          after: '.',
        },
        transformItems: [
          {
            id: '027-t1',
            before: 'Ken carries a',
            cue: 'leather / brown / bag',
            accepted: ['brown leather bag'],
            displayAnswer: 'brown leather bag',
            after: '.',
          },
          {
            id: '027-t2',
            before: 'We ate from a',
            cue: 'wooden / nice / bowl',
            accepted: ['nice wooden bowl'],
            displayAnswer: 'nice wooden bowl',
            after: '.',
          },
          {
            id: '027-t3',
            before: 'She wears a',
            cue: 'woolen / warm / scarf',
            accepted: ['warm woolen scarf'],
            displayAnswer: 'warm woolen scarf',
            after: 'in January.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '027-own',
      cue: 'Describe one object you own or love using an opinion word plus a fact or material word.',
      example: 'I love my cozy little wooden desk near the window.',
      placeholder: 'I have a (opinion) (fact/material) ...',
      checkRule: {
        groups: [
          [
            '\\b(?:cute|nice|great|cozy|cool|lovely|pretty|warm|soft|good|favorite)\\b',
          ],
          [
            '\\b(?:small|little|big|old|new|red|blue|green|black|white|brown|wooden|leather|cotton|woolen|glass|paper|metal|ceramic)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Pair one opinion word (cute, nice, cozy, cool) with one fact or material word (small, blue, wooden, leather).',
        success: 'Effortless order! Opinion first, material closest to the thing.',
      },
    },
  },

  // =========================================================================
  // 028: Talking about sports
  // =========================================================================
  {
    id: '028',
    number: 28,
    sectionId: 2,
    stage: 1,
    title: 'Talking about sports',
    subtitle: 'go + -ing for moving outdoor activities (go running, go hiking).',
    patternPreview: 'go + -ing vs. play',
    coverLeft: 'assets/grammar/ch-028-a.jpg',
    coverRight: 'assets/grammar/ch-028-b.jpg',
    searchTerms:
      '028 28 talking about sports go + -ing vs. play 1. go + -ing for moving outdoor activities (go running, go hiking). 2. clean -ing spelling (skating, swimming). 3. play for ball games and matches (play basebal',
    colorKey: {
      aLabel: 'go + -ing (moving sports)',
      bLabel: 'play (ball games) & do (solo training)',
    },
    points: [
      {
        number: 1,
        title: 'go + -ing for moving outdoor sports',
        explain:
          'Use go + -ing for moving activities you go out to do, like running, hiking, swimming, or cycling.',
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'goes running', tone: 'a', arrow: 'go + -ing', align: 'right' },
              { text: ' along the river, and Aoi ' },
              { text: 'goes hiking', tone: 'a', arrow: 'outdoor move', align: 'left' },
              { text: ' on weekends.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-028-a.jpg',
          alt: 'Ken jogging along a sunny Tokyo riverside path with cherry trees overhead',
          tone: 'a',
        },
        build: {
          caption: 'Three clean sport pairings',
          headers: [
            { label: 'Helper', tone: 'a' },
            { label: 'When to use it' },
            { label: 'Examples', tone: 'b' },
          ],
          rows: [
            [
              { text: 'go + -ing', tone: 'a' },
              { text: 'Moving / outdoor sport' },
              { text: 'go running, go hiking, go swimming', tone: 'a' },
            ],
            [
              { text: 'play', tone: 'b' },
              { text: 'Ball games & matches' },
              { text: 'play baseball, play tennis, play soccer', tone: 'b' },
            ],
            [
              { text: 'do', tone: 'b' },
              { text: 'Solo training / martial arts' },
              { text: 'do yoga, do judo, do karate', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'go hiking', tone: 'a' },
              { text: ' up Mount Takao every autumn.' },
            ],
          },
          {
            parts: [
              { text: 'Sora ' },
              { text: 'goes cycling', tone: 'a' },
              { text: ' by the beach in Shonan.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What do you do to stay active?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'go running', tone: 'a' },
              { text: ' twice a week and ' },
              { text: 'go swimming', tone: 'a' },
              { text: ' on Sundays.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Clean -ing spelling (skating, swimming)',
        explain:
          'Drop silent -e (skate -> skating). Double the last letter in short words (swim -> swimming, run -> running).',
        heroes: [
          {
            parts: [
              { text: 'We go ' },
              { text: 'skating', tone: 'a', arrow: 'drop silent e', align: 'right' },
              { text: ' in winter and go ' },
              { text: 'swimming', tone: 'a', arrow: 'double m', align: 'left' },
              { text: ' in summer.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-028-b.jpg',
          alt: 'Hana serving a tennis ball at a bright neighborhood park court on Sunday',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hike -> go ' },
              { text: 'hiking', tone: 'a' },
              { text: '; cycle -> go ' },
              { text: 'cycling', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Run -> go ' },
              { text: 'running', tone: 'a' },
              { text: '; jog -> go ' },
              { text: 'jogging', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you do any winter sports in Hokkaido?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! My cousins and I ' },
              { text: 'go skiing', tone: 'a' },
              { text: ' and ' },
              { text: 'go skating', tone: 'a' },
              { text: ' every January.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'play for ball games and matches',
        explain:
          'Use play for ball games and matches (baseball, tennis, basketball). Use do for yoga or martial arts.',
        heroes: [
          {
            parts: [
              { text: 'Hana ' },
              { text: 'plays tennis', tone: 'b', arrow: 'ball / match', align: 'right' },
              { text: ' on Sundays, and Ren ' },
              { text: 'does judo', tone: 'b', arrow: 'martial art', align: 'left' },
              { text: ' after school.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Do not use "play" for every sport like Japanese "suru": say "play tennis", "go swimming", and "do yoga" or "do judo".',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My coworkers ' },
              { text: 'play baseball', tone: 'b' },
              { text: ' in the park on Saturdays.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: 'does yoga', tone: 'b' },
              { text: ' at home before breakfast.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you play any sports?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'play badminton', tone: 'b' },
              { text: ' with friends and ' },
              { text: 'do yoga', tone: 'b' },
              { text: ' on weeknights.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use go + -ing for moving outdoor activities (go running, go hiking, go swimming).',
      'Drop silent -e (skate -> skating) and double the final letter in short words (swim -> swimming).',
      'Use play for ball games (play tennis) and do for yoga or martial arts (do judo).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick go, play, or do',
        instruction: 'Tap the natural sport helper for each activity.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I usually',
          options: ['go', 'play'],
          circled: 'go',
          after: 'hiking in Nagano in October.',
        },
        slashItems: [
          {
            id: '028-s1',
            before: 'Taro and Sam',
            options: ['go', 'play'],
            correct: 'play',
            after: 'basketball every Tuesday night.',
          },
          {
            id: '028-s2',
            before: 'My sister likes to',
            options: ['play', 'go'],
            correct: 'go',
            after: 'swimming at the community pool.',
          },
          {
            id: '028-s3',
            before: 'Yuki and her mom',
            options: ['play', 'do'],
            correct: 'do',
            after: 'yoga on Sunday mornings.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Spell go + -ing cleanly',
        instruction: 'Turn each base verb into go + -ing with clean spelling.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'We',
          cue: 'skate -> go + -ing',
          answer: 'go skating',
          after: 'in winter.',
        },
        transformItems: [
          {
            id: '028-t1',
            before: 'I',
            cue: 'swim -> go + -ing',
            accepted: ['go swimming'],
            displayAnswer: 'go swimming',
            after: 'every Friday.',
          },
          {
            id: '028-t2',
            before: 'They',
            cue: 'hike -> go + -ing',
            accepted: ['go hiking'],
            displayAnswer: 'go hiking',
            after: 'near Mount Fuji.',
          },
          {
            id: '028-t3',
            before: 'We',
            cue: 'run -> go + -ing',
            accepted: ['go running'],
            displayAnswer: 'go running',
            after: 'before work.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Match he / she forms (goes, plays, does)',
        instruction: 'Tap the right verb for Ken, Hana, or Ren.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken',
          options: ['goes', 'plays'],
          circled: 'goes',
          after: 'running along the Sumida River.',
        },
        slashItems: [
          {
            id: '028-s4',
            before: 'Hana',
            options: ['goes', 'plays'],
            correct: 'plays',
            after: 'tennis at the neighborhood park.',
          },
          {
            id: '028-s5',
            before: 'Ren',
            options: ['plays', 'does'],
            correct: 'does',
            after: 'judo at a local dojo.',
          },
          {
            id: '028-s6',
            before: 'Aoi',
            options: ['goes', 'plays'],
            correct: 'goes',
            after: 'cycling every Saturday morning.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '028-own',
      cue: 'Write one sentence about a sport or activity you do (or want to try) using go + -ing, play, or do.',
      example: 'I go running along the river on Saturdays and play tennis with my sister.',
      placeholder: 'I go ...ing / I play ... / I do ...',
      checkRule: {
        groups: [
          [
            '\\b(?:go|goes)\\s+[a-z]+ing\\b',
            '\\b(?:play|plays)\\s+[a-z]+\\b',
            '\\b(?:do|does)\\s+(?:yoga|judo|karate|pilates|kendo|gymnastics)\\b',
          ],
        ],
        minWords: 4,
        hint: 'Pair "go + -ing" (go running), "play + ball game" (play tennis), or "do + yoga/judo".',
        success: 'Natural sport pairing! Zero "play swimming" slips here.',
      },
    },
  },

  // =========================================================================
  // 029: How often you do things
  // =========================================================================
  {
    id: '029',
    number: 29,
    sectionId: 2,
    stage: 1,
    title: 'How often you do things',
    subtitle: 'Place always / usually / often / sometimes / never BEFORE action words, and AFTER am / is / are.',
    patternPreview: 'always to never, How often?',
    coverLeft: 'assets/grammar/ch-029-a.jpg',
    coverRight: 'assets/grammar/ch-029-b.jpg',
    searchTerms:
      '029 29 how often you do things always to never, how often? 1. place always / usually / often / sometimes / never before action words, and after am / is / are. 2. keep specific times at the end (on sundays). 3. ask how o',
    colorKey: {
      aLabel: 'How often (always to never)',
      bLabel: 'Time & questions (on Sundays / How often?)',
    },
    points: [
      {
        number: 1,
        title: 'Before action words, after am / is / are',
        explain:
          'Put always, usually, often, sometimes, rarely, or never BEFORE action words, and AFTER am, is, or are.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'always grab', tone: 'a', arrow: 'before action', align: 'right' },
              { text: ' coffee before work, and ' },
              { text: "I'm rarely", tone: 'a', arrow: 'after am/is/are', align: 'left' },
              { text: ' late.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-029-a.jpg',
          alt: 'A smiling office worker picking up morning iced coffee before catching the train on time',
          tone: 'a',
        },
        build: {
          caption: 'The two slots for how-often words',
          headers: [
            { label: 'Scale' },
            { label: 'Before action', tone: 'a' },
            { label: 'After am / is / are', tone: 'b' },
          ],
          rows: [
            [
              { text: '100% always' },
              { text: 'I always grab coffee.', tone: 'a' },
              { text: "I'm always on time.", tone: 'b' },
            ],
            [
              { text: '80% usually' },
              { text: 'She usually cooks.', tone: 'a' },
              { text: 'The train is usually packed.', tone: 'b' },
            ],
            [
              { text: '50% sometimes' },
              { text: 'We sometimes walk.', tone: 'a' },
              { text: "It's sometimes rainy.", tone: 'b' },
            ],
            [
              { text: '0% never' },
              { text: 'He never skips lunch.', tone: 'a' },
              { text: "He's never late.", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never stack "don\'t" and "never" ("I never eat breakfast", not "I don\'t never eat"). Put the word AFTER "be" ("I\'m always sleepy", not "I always am sleepy").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina ' },
              { text: 'usually takes', tone: 'a' },
              { text: ' the Chuo Line to work.' },
            ],
          },
          {
            parts: [
              { text: 'The morning subway ' },
              { text: 'is always', tone: 'a' },
              { text: ' busy around eight.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you a morning person?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not really! I ' },
              { text: 'am always', tone: 'a' },
              { text: ' sleepy, so I ' },
              { text: 'never skip', tone: 'a' },
              { text: ' coffee.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Keep exact times at the end',
        explain:
          'Keep specific day or time phrases like on Mondays or at night right at the end.',
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'usually cooks', tone: 'a', arrow: 'how often', align: 'right' },
              { text: ' curry at home ' },
              { text: 'on Sundays', tone: 'b', arrow: 'exact time last', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-029-b.jpg',
          alt: 'Yuki stirring a warm pot of homemade Japanese curry on a relaxed Sunday afternoon',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'rarely stay', tone: 'a' },
              { text: ' out late ' },
              { text: 'on weeknights', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'This bakery ' },
              { text: 'is often', tone: 'a' },
              { text: ' sold out ' },
              { text: 'by three', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you ever eat ramen for lunch?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, my team ' },
              { text: 'often goes', tone: 'a' },
              { text: ' to the miso spot ' },
              { text: 'on Fridays', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Ask How often? vs. When?',
        explain:
          'Ask How often? to hear frequency (twice a week, rarely). Ask When? to hear a clock time or day.',
        heroes: [
          {
            parts: [
              { text: 'How often', tone: 'b', arrow: 'asks frequency', align: 'right' },
              { text: ' do you visit Kyoto? ' },
              { text: 'Once a year', tone: 'b', arrow: 'frequency reply', align: 'left' },
              { text: ', in autumn.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'How often', tone: 'b' },
              { text: ' do you go to the gym? Twice a week.' },
            ],
          },
          {
            parts: [
              { text: 'When', tone: 'b' },
              { text: ' do you go? On Tuesdays and Thursdays.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How often', tone: 'b' },
              { text: ' does the express train come?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Every ten minutes! And the next one leaves ' },
              { text: 'at 8:15', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put always, usually, often, sometimes, rarely, or never before action words and after am, is, or are.',
      'Keep exact day or time phrases at the end (Yuki usually cooks curry on Sundays).',
      'Ask How often? for frequency (twice a week) and When? for a specific day or time.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the right word order',
        instruction: 'Remember: before action words, after am / is / are.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken',
          options: ['always brings', 'brings always'],
          circled: 'always brings',
          after: 'his own mug to work.',
        },
        slashItems: [
          {
            id: '029-s1',
            before: 'The Yamanote Line',
            options: ['always is', 'is always'],
            correct: 'is always',
            after: 'on time.',
          },
          {
            id: '029-s2',
            before: 'I',
            options: ["don't never eat", 'never eat'],
            correct: 'never eat',
            after: 'heavy food right before bed.',
          },
          {
            id: '029-s3',
            before: 'Hana',
            options: ['often is', 'is often'],
            correct: 'is often',
            after: 'tired on Monday mornings.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Tuck the how-often word in the right spot',
        instruction: 'Rewrite each line with the how-often word in its natural slot.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'I drink tea (always)',
          answer: 'I always drink tea',
          after: '.',
        },
        transformItems: [
          {
            id: '029-t1',
            cue: 'She takes the bus (usually)',
            accepted: ['She usually takes the bus'],
            displayAnswer: 'She usually takes the bus',
            after: '.',
          },
          {
            id: '029-t2',
            cue: 'He is late (never)',
            accepted: ['He is never late', "He's never late"],
            displayAnswer: 'He is never late',
            after: '.',
          },
          {
            id: '029-t3',
            cue: 'We eat out on Fridays (often)',
            accepted: ['We often eat out on Fridays'],
            displayAnswer: 'We often eat out on Fridays',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'How often? vs. When?',
        instruction: 'Read the answer and tap the matching question starter.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['How often', 'When'],
          circled: 'How often',
          after: 'do you call your parents? Once a week.',
        },
        slashItems: [
          {
            id: '029-s4',
            before: '',
            options: ['How often', 'When'],
            correct: 'When',
            after: 'does the bakery open? At seven thirty.',
          },
          {
            id: '029-s5',
            before: '',
            options: ['How often', 'When'],
            correct: 'How often',
            after: 'do you clean your room? Every weekend.',
          },
          {
            id: '029-s6',
            before: '',
            options: ['How often', 'When'],
            correct: 'How often',
            after: 'does Ren travel to Osaka? Twice a month.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '029-own',
      cue: 'Write one sentence about your weekly routine using always, usually, often, sometimes, rarely, or never.',
      example: 'I usually grab a rice ball before work, and I am rarely late on Mondays.',
      placeholder: 'I usually ... / I am always ...',
      checkRule: {
        groups: [['\\b(?:always|usually|often|sometimes|rarely|never)\\b']],
        minWords: 5,
        hint: 'Include always, usually, often, sometimes, rarely, or never in your sentence.',
        success: 'Smooth routine rhythm! Check that it sits before actions and after am / is / are.',
      },
    },
  },

  // =========================================================================
  // 030: Talking about likes and dislikes
  // =========================================================================
  {
    id: '030',
    number: 30,
    sectionId: 2,
    stage: 1,
    title: 'Talking about likes and dislikes',
    subtitle: "Pair love / like / don't like / hate with a thing (love ramen).",
    patternPreview: 'love / like / hate + thing or -ing',
    coverLeft: 'assets/grammar/ch-030-a.jpg',
    coverRight: 'assets/grammar/ch-030-b.jpg',
    searchTerms:
      "030 30 talking about likes and dislikes love / like / hate + thing or -ing 1. pair love / like / don't like / hate with a thing (love ramen). 2. pair with an -ing activity (hate waiting in line). 3. ask do you like...? / why? and answe",
    colorKey: {
      aLabel: "Feeling word (love / like / don't like / hate)",
      bLabel: 'Thing or -ing activity (ramen / waiting)',
    },
    points: [
      {
        number: 1,
        title: 'Pair love, like, or hate with a thing',
        explain:
          "Put a thing straight after love, like, don't like, or hate. Use plural -s for counted things in general.",
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'love', tone: 'a', arrow: 'strong like', align: 'right' },
              { text: ' ' },
              { text: 'hot ramen', tone: 'b', arrow: 'liked thing', align: 'right', pos: 'top' },
              { text: ', but I ' },
              { text: "don't like", tone: 'a', arrow: 'soft dislike', align: 'left' },
              { text: ' crowded trains.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-030-a.jpg',
          alt: 'A steaming bowl of rich miso ramen with fresh green onions on a wooden counter',
          tone: 'a',
        },
        build: {
          caption: 'From love to hate',
          headers: [
            { label: 'Feeling', tone: 'a' },
            { label: '+ Thing', tone: 'b' },
            { label: '+ -ing activity', tone: 'b' },
          ],
          rows: [
            [
              { text: 'love', tone: 'a' },
              { text: 'hot ramen', tone: 'b' },
              { text: 'cooking at home', tone: 'b' },
            ],
            [
              { text: 'like', tone: 'a' },
              { text: 'green tea', tone: 'b' },
              { text: 'traveling by train', tone: 'b' },
            ],
            [
              { text: "don't like", tone: 'a' },
              { text: 'humid weather', tone: 'b' },
              { text: 'waking up early', tone: 'b' },
            ],
            [
              { text: 'hate', tone: 'a' },
              { text: 'long lines', tone: 'b' },
              { text: 'waiting in line', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'For counted things you like in general, use plural -s with no "the" ("I love cats," not "I love cat" or "I love the cats").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sam ' },
              { text: 'loves', tone: 'a' },
              { text: ' ' },
              { text: 'crispy gyoza', tone: 'b' },
              { text: ' and ' },
              { text: 'cold soba', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi ' },
              { text: "doesn't like", tone: 'a' },
              { text: ' ' },
              { text: 'super spicy food', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you a coffee or tea person?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'like', tone: 'a' },
              { text: ' ' },
              { text: 'coffee', tone: 'b' },
              { text: ', but I ' },
              { text: 'love', tone: 'a' },
              { text: ' ' },
              { text: 'roasted green tea', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Pair with an -ing activity',
        explain:
          'When you talk about an activity you enjoy or hate, add -ing to the doing word.',
        heroes: [
          {
            parts: [
              { text: 'I love ' },
              { text: 'cooking', tone: 'b', arrow: 'activity + -ing', align: 'right' },
              { text: ' at home, but I hate ' },
              { text: 'waiting', tone: 'b', arrow: 'activity + -ing', align: 'left' },
              { text: ' in long lines.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-030-b.jpg',
          alt: 'A long weekend queue outside a famous Tokyo ramen shop in light rain',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Never stop at bare "Yes, I like" (always add "it" or "them": "Yes, I like it"). Always add "-ing" to activities ("like traveling", never "like travel").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'loves', tone: 'a' },
              { text: ' ' },
              { text: 'taking photos', tone: 'b' },
              { text: ' in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'hate', tone: 'a' },
              { text: ' ' },
              { text: 'commuting', tone: 'b' },
              { text: ' during typhoons.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What do you enjoy doing on rainy Sundays?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'love', tone: 'a' },
              { text: ' ' },
              { text: 'baking bread', tone: 'b' },
              { text: ' and ' },
              { text: 'watching old movies', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Ask Do you like...? and reply with it / them',
        explain:
          'Ask Do you like...? and echo the thing with it (one/measured) or them (plural), plus because.',
        heroes: [
          {
            parts: [
              { text: 'Do you like', tone: 'a', arrow: 'ask taste', align: 'right' },
              { text: ' matcha? Yes, I ' },
              { text: 'love it', tone: 'b', arrow: 'never bare love', align: 'left' },
              { text: ' because it tastes smooth.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Do you like', tone: 'a' },
              { text: ' cherry blossoms? Yes, I ' },
              { text: 'love them', tone: 'b' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: 'Why do you ' },
              { text: 'hate', tone: 'a' },
              { text: ' ' },
              { text: 'riding', tone: 'b' },
              { text: ' the express? Because it is always packed.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you like', tone: 'a' },
              { text: ' Japanese curry?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I ' },
              { text: 'love it', tone: 'b' },
              { text: ' because it is warm and cozy!' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Put a thing after love, like, don't like, or hate, with plural -s for general things (crowded trains).",
      'Add -ing to a doing word when talking about activities you enjoy or hate (love cooking, hate waiting).',
      'Ask Do you like...? and answer with it or them (Yes, I love it because...).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Match love / like / hate to the person',
        instruction: 'Tap the right verb form for each speaker.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki',
          options: ['love', 'loves'],
          circled: 'loves',
          after: 'fresh melon bread.',
        },
        slashItems: [
          {
            id: '030-s1',
            before: 'My roommates',
            options: ['like', 'likes'],
            correct: 'like',
            after: 'cooking curry together.',
          },
          {
            id: '030-s2',
            before: 'Ren',
            options: ["don't like", "doesn't like"],
            correct: "doesn't like",
            after: 'super crowded malls.',
          },
          {
            id: '030-s3',
            before: 'I',
            options: ['hate', 'hates'],
            correct: 'hate',
            after: 'forgetting my umbrella.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Add -ing for activities',
        instruction: 'Turn each doing word into an -ing activity.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I like',
          cue: 'travel',
          answer: 'traveling',
          after: 'by Shinkansen.',
        },
        transformItems: [
          {
            id: '030-t1',
            before: 'Hana loves',
            cue: 'cook',
            accepted: ['cooking'],
            displayAnswer: 'cooking',
            after: 'at home on weekends.',
          },
          {
            id: '030-t2',
            before: 'Ken hates',
            cue: 'wait',
            accepted: ['waiting'],
            displayAnswer: 'waiting',
            after: 'in long lunch lines.',
          },
          {
            id: '030-t3',
            before: 'We enjoy',
            cue: 'walk',
            accepted: ['walking'],
            displayAnswer: 'walking',
            after: 'through Ueno Park.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Keep it or them in replies',
        instruction: 'Tap the complete reply with it or them.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Do you like sushi?',
          before: 'Yes,',
          options: ['I love', 'I love it'],
          circled: 'I love it',
          after: '!',
        },
        slashItems: [
          {
            id: '030-s4',
            speakerA: 'Do you like summer festivals?',
            before: 'Yes, I really like',
            options: ['it', 'them'],
            correct: 'them',
            after: '!',
          },
          {
            id: '030-s5',
            speakerA: 'Does Maya like iced matcha?',
            before: 'Yes, she loves',
            options: ['it', 'them'],
            correct: 'it',
            after: '.',
          },
          {
            id: '030-s6',
            before: 'Do you like',
            options: ['swim', 'swimming'],
            correct: 'swimming',
            after: 'in the ocean?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '030-own',
      cue: 'Write one sentence about an activity you love or hate doing, using -ing and because.',
      example: 'I love walking in Kyoto because the old streets feel peaceful.',
      placeholder: 'I love / hate ...ing because ...',
      checkRule: {
        groups: [
          ["\\b(?:love|like|don't like|hate)\\b"],
          ['\\b[a-z]+ing\\b'],
          ['\\bbecause\\b'],
        ],
        minWords: 6,
        hint: 'Pair love / like / hate with an -ing activity and a reason using "because".',
        success: 'Warm and natural! You kept the -ing ending right after your feeling word.',
      },
    },
  },

  // =========================================================================
  // 031: Picking your #1 favorite
  // =========================================================================
  {
    id: '031',
    number: 31,
    sectionId: 2,
    stage: 1,
    title: 'Picking your #1 favorite',
    subtitle: 'like / love are doing words; favorite labels your #1 pick (My favorite food is sushi).',
    patternPreview: 'like / love vs. my favorite',
    coverLeft: 'assets/grammar/ch-031-a.jpg',
    coverRight: 'assets/grammar/ch-031-b.jpg',
    searchTerms:
      '031 31 picking your #1 favorite like / love vs. my favorite 1. like / love are doing words; favorite labels your #1 pick (my favorite food is sushi). 2. use favorite type of for categories (my favorite type of music).',
    colorKey: {
      aLabel: 'Doing word (like / love)',
      bLabel: '#1 label (my favorite ... is)',
    },
    points: [
      {
        number: 1,
        title: 'like / love vs. my favorite',
        explain:
          'Like and love are doing words. Favorite is a describing word that needs my, your, his, or her.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'love', tone: 'a', arrow: 'doing word', align: 'right' },
              { text: ' Japanese food, and ' },
              { text: 'my favorite food is', tone: 'b', arrow: '#1 pick pattern', align: 'left' },
              { text: ' sushi.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-031-a.jpg',
          alt: 'A colorful plate of fresh salmon and tuna sushi on a wooden counter in Tokyo',
          tone: 'a',
        },
        build: {
          caption: 'Two ways to talk about favorites',
          headers: [
            { label: 'Style' },
            { label: 'Starter', tone: 'a' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Doing word' },
              { text: 'I like / I love', tone: 'a' },
              { text: 'I love ramen and curry.' },
            ],
            [
              { text: '#1 pick' },
              { text: 'My favorite ... is', tone: 'b' },
              { text: 'My favorite food is sushi.', tone: 'b' },
            ],
            [
              { text: 'Ask #1 pick' },
              { text: "What's your favorite...?", tone: 'b' },
              { text: "What's your favorite season?", tone: 'b' },
            ],
            [
              { text: 'Category #1' },
              { text: 'My favorite type of ... is', tone: 'b' },
              { text: 'My favorite type of music is jazz.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never use "favorite" as a doing word ("I favorite matcha" is wrong). Always put an owner word before it ("my favorite", "her favorite", "your favorite").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My favorite', tone: 'b' },
              { text: ' season in Japan is autumn.' },
            ],
          },
          {
            parts: [
              { text: 'Her favorite', tone: 'b' },
              { text: ' neighborhood in Tokyo is Shimokitazawa.' },
            ],
          },
          {
            parts: [
              { text: "What's " },
              { text: 'your favorite', tone: 'b' },
              { text: ' convenience store snack?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "What's " },
              { text: 'your favorite', tone: 'b' },
              { text: ' dish at this izakaya?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'like', tone: 'a' },
              { text: ' everything, but ' },
              { text: 'my favorite', tone: 'b' },
              { text: ' dish is grilled mackerel.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Categories with favorite type of',
        explain:
          'Add type of (or kind of) when naming your #1 pick inside a bigger category like music or movies.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'like', tone: 'a', arrow: 'doing word', align: 'right' },
              { text: ' pop, but ' },
              { text: 'my favorite type of', tone: 'b', arrow: 'category pick', align: 'left' },
              { text: ' music is jazz.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-031-b.jpg',
          alt: 'A cozy Tokyo vinyl record cafe playing smooth jazz records by warm lamps',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My favorite type of', tone: 'b' },
              { text: ' ramen is rich miso ramen.' },
            ],
          },
          {
            parts: [
              { text: "What's " },
              { text: 'your favorite type of', tone: 'b' },
              { text: ' movie? Sci-fi or comedy?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "What's " },
              { text: 'your favorite type of', tone: 'b' },
              { text: ' tea?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'love', tone: 'a' },
              { text: ' matcha, but ' },
              { text: 'my favorite type of', tone: 'b' },
              { text: ' tea is roasted hojicha.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Like and love are doing words; favorite needs an owner word before it (My favorite food is sushi).',
      'Add type of or kind of to name your #1 pick in a category (my favorite type of music).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'like / love vs. my favorite',
        instruction: 'Tap the clean sentence with the right word in each slot.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['I favorite ramen', 'My favorite food is ramen'],
          circled: 'My favorite food is ramen',
          after: '.',
        },
        slashItems: [
          {
            id: '031-s1',
            before: 'I',
            options: ['love', 'favorite'],
            correct: 'love',
            after: 'visiting Kyoto in November.',
          },
          {
            id: '031-s2',
            before: '',
            options: ['Favorite drink', 'My favorite drink'],
            correct: 'My favorite drink',
            after: 'is iced hojicha.',
          },
          {
            id: '031-s3',
            before: 'What is',
            options: ['you favorite', 'your favorite'],
            correct: 'your favorite',
            after: 'station cafe?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build your #1 favorite line',
        instruction: 'Turn each cue into a full "My favorite ... is ..." sentence.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'food / sushi',
          answer: 'My favorite food is sushi',
          after: '.',
        },
        transformItems: [
          {
            id: '031-t1',
            cue: 'season / autumn',
            accepted: ['My favorite season is autumn', 'My favorite season is fall'],
            displayAnswer: 'My favorite season is autumn',
            after: '.',
          },
          {
            id: '031-t2',
            cue: 'city / Osaka',
            accepted: ['My favorite city is Osaka'],
            displayAnswer: 'My favorite city is Osaka',
            after: '.',
          },
          {
            id: '031-t3',
            cue: 'type of music / jazz',
            accepted: ['My favorite type of music is jazz'],
            displayAnswer: 'My favorite type of music is jazz',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '031-own',
      cue: 'Name your #1 favorite food, season, city, or type of music using "My favorite ... is ...".',
      example: 'I like udon and soba, but my favorite type of noodles is spicy miso ramen.',
      placeholder: 'My favorite ... is ...',
      checkRule: {
        groups: [
          ['\\b(?:my|his|her|our|their)\\s+favorite\\b'],
          ['\\b(?:is|are)\\b'],
        ],
        minWords: 5,
        hint: 'Use "my favorite [thing] is..." (and remember never to use favorite as a doing word).',
        success: 'Crystal clear #1 pick! Natural US spelling and smooth rhythm.',
      },
    },
  },

  // =========================================================================
  // 032: Saying what you can and can't do
  // =========================================================================
  {
    id: '032',
    number: 32,
    sectionId: 2,
    stage: 1,
    title: "Saying what you can and can't do",
    subtitle: 'can + plain word for everyone (no -s, no to).',
    patternPreview: "can / cannot / can't",
    coverLeft: 'assets/grammar/ch-032-a.jpg',
    coverRight: 'assets/grammar/ch-032-b.jpg',
    searchTerms:
      "032 32 saying what you can and can't do can / cannot / can't 1. can + plain word for everyone (no -s, no to). 2. negative: can't or one-word cannot. 3. flip can to the front to ask (can you drive? -> yes, i can.).",
    colorKey: {
      aLabel: 'Able / Ask (can / Can you...?)',
      bLabel: "Not able (can't / cannot)",
    },
    points: [
      {
        number: 1,
        title: 'can + plain word for everyone',
        explain:
          'Use can plus a plain doing word for every person. Never add -s and never add to.',
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'can make', tone: 'a', arrow: 'no -s, no to', align: 'right' },
              { text: ' homemade gyoza, and Ken ' },
              { text: 'can read', tone: 'a', arrow: 'same for he', align: 'left' },
              { text: ' train maps fast.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-032-a.jpg',
          alt: 'Yuki neatly folding golden homemade gyoza dumplings at a warm kitchen table',
          tone: 'a',
        },
        build: {
          caption: 'One form for every person',
          headers: [
            { label: 'Form' },
            { label: 'Pattern', tone: 'a' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Yes (all people)' },
              { text: 'can + plain word', tone: 'a' },
              { text: 'She can make gyoza.' },
            ],
            [
              { text: 'No (talk)' },
              { text: "can't + plain word", tone: 'b' },
              { text: "She can't ride a motorcycle.", tone: 'b' },
            ],
            [
              { text: 'No (formal / sign)' },
              { text: 'cannot + plain word', tone: 'b' },
              { text: 'You cannot bring drinks inside.', tone: 'b' },
            ],
            [
              { text: 'Question + reply' },
              { text: 'Can + person + plain?', tone: 'a' },
              { text: "Can you drive? -> Yes, I can.", tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Can is a fixed helper word, so it never adds -s and never takes "to" (say "he can swim", never "he cans" or "can to swim"). Always write "cannot" as one word.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Maya ' },
              { text: 'can speak', tone: 'a' },
              { text: ' both English and Japanese.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: 'can tap', tone: 'a' },
              { text: ' your phone at every ticket gate.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Wow, these dumplings look amazing!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Thanks! My grandma taught me, so now I ' },
              { text: 'can fold', tone: 'a' },
              { text: ' thirty in ten minutes.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Negative: can't or one-word cannot",
        explain:
          "Use can't in everyday talk and one-word cannot in formal notes or signs.",
        heroes: [
          {
            parts: [
              { text: 'She ' },
              { text: "can't ride", tone: 'b', arrow: 'everyday talk', align: 'right' },
              { text: ' a motorcycle, and you ' },
              { text: 'cannot bring', tone: 'b', arrow: 'one word, formal', align: 'left' },
              { text: ' drinks inside.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-032-b.jpg',
          alt: 'Yuki laughing as she shakes her head beside a parked scooter on a sunny street',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'In everyday US speech, positive "can" sounds fast and light ("I kn cook"), while "can\'t" is longer and stressed clearly so listeners never mix them up.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: "can't eat", tone: 'b' },
              { text: ' super spicy ramen.' },
            ],
          },
          {
            parts: [
              { text: 'Visitors ' },
              { text: 'cannot take', tone: 'b' },
              { text: ' flash photos inside the museum.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you coming to karaoke after work?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sorry, I ' },
              { text: "can't stay", tone: 'b' },
              { text: ' out late tonight. I have an early train.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Flip Can to the front to ask',
        explain:
          "Move Can before the person to ask. Reply shortly with Yes, I can or No, I can't.",
        heroes: [
          {
            parts: [
              { text: 'Can you drive', tone: 'a', arrow: 'Can goes first', align: 'right' },
              { text: ' in Tokyo? No, ' },
              { text: "I can't", tone: 'b', arrow: 'short reply', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Can', tone: 'a' },
              { text: ' Ken ' },
              { text: 'play', tone: 'a' },
              { text: ' the piano? Yes, ' },
              { text: 'he can', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Can', tone: 'a' },
              { text: ' we ' },
              { text: 'pay', tone: 'a' },
              { text: ' with Suica here? Yes, ' },
              { text: 'you can', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can', tone: 'a' },
              { text: ' you ' },
              { text: 'read', tone: 'a' },
              { text: ' that kanji on the train board?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, ' },
              { text: 'I can', tone: 'a' },
              { text: '. It says "Local train for Yokohama".' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use can + plain doing word for every person, with no -s and no to (Yuki can make gyoza).',
      "Use can't in everyday speech and one-word cannot in formal notes or signs (She can't drive).",
      "Move Can to the front to ask, and echo can or can't in short replies (No, I can't).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Clean can + plain word',
        instruction: 'Tap the clean form with no -s and no to.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Aoi',
          options: ['can draw', 'cans draw', 'can to draw'],
          circled: 'can draw',
          after: 'cute watercolors.',
        },
        slashItems: [
          {
            id: '032-s1',
            before: 'Sam',
            options: ['can use', 'can to use'],
            correct: 'can use',
            after: 'chopsticks easily.',
          },
          {
            id: '032-s2',
            before: 'Hana',
            options: ['cans swim', 'can swim'],
            correct: 'can swim',
            after: 'two kilometers without stopping.',
          },
          {
            id: '032-s3',
            before: 'Passengers',
            options: ['can not', 'cannot'],
            correct: 'cannot',
            after: 'smoke on the platform.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Say what someone can't do",
        instruction: "Rewrite each skill cue with can't + plain word.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: 'drive (no)',
          answer: "can't drive",
          after: 'yet.',
        },
        transformItems: [
          {
            id: '032-t1',
            before: 'Yuki',
            cue: 'ride a motorcycle (no)',
            accepted: ["can't ride a motorcycle", 'cannot ride a motorcycle'],
            displayAnswer: "can't ride a motorcycle",
            after: '.',
          },
          {
            id: '032-t2',
            before: 'Ken',
            cue: 'eat raw oysters (no)',
            accepted: ["can't eat raw oysters", 'cannot eat raw oysters'],
            displayAnswer: "can't eat raw oysters",
            after: '.',
          },
          {
            id: '032-t3',
            before: 'We',
            cue: 'hear the announcement (no)',
            accepted: ["can't hear the announcement", 'cannot hear the announcement'],
            displayAnswer: "can't hear the announcement",
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Questions and short replies with Can',
        instruction: 'Tap the right question starter or short answer.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Can you cook', 'Do you can cook'],
          circled: 'Can you cook',
          after: 'Japanese curry?',
        },
        slashItems: [
          {
            id: '032-s4',
            before: '',
            options: ['Can he speaks', 'Can he speak'],
            correct: 'Can he speak',
            after: 'English on the phone?',
          },
          {
            id: '032-s5',
            speakerA: 'Can you ski?',
            before: 'Yes,',
            options: ['I do', 'I can'],
            correct: 'I can',
            after: '!',
          },
          {
            id: '032-s6',
            speakerA: 'Can we sit on the terrace?',
            before: 'No, sorry,',
            options: ["we can't", "we don't"],
            correct: "we can't",
            after: '. It is raining.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '032-own',
      cue: "Write one sentence about one skill you can do and one skill you can't do.",
      example: "I can make homemade miso soup, but I can't play the guitar yet.",
      placeholder: "I can ..., but I can't ...",
      checkRule: {
        groups: [['\\bcan\\b'], ["\\b(?:can't|cannot)\\b"]],
        minWords: 6,
        hint: "Include both \"can\" and \"can't\" (or \"cannot\") followed by plain doing words.",
        success: 'Clean and confident! No extra -s and no stray "to".',
      },
    },
  },

  // =========================================================================
  // 033: Describing how you do things
  // =========================================================================
  {
    id: '033',
    number: 33,
    sectionId: 2,
    stage: 1,
    title: 'Describing how you do things',
    subtitle: 'Add -ly (quietly, clearly) right after the action.',
    patternPreview: '-ly, well / hard, good at -ing',
    coverLeft: 'assets/grammar/ch-033-a.jpg',
    coverRight: 'assets/grammar/ch-033-b.jpg',
    searchTerms:
      '033 33 describing how you do things -ly, well / hard, good at -ing 1. add -ly (quietly, clearly) right after the action. 2. key rule-breakers: good -> well, hard -> hard, early -> early. 3. skill phrase: be good at / bad at + t',
    colorKey: {
      aLabel: 'How-word (-ly / well / hard)',
      bLabel: 'Skill phrase (good at / bad at)',
    },
    points: [
      {
        number: 1,
        title: 'Add -ly right after the action',
        explain:
          'Add -ly to most describing words to show HOW someone does an action. Put it after the action.',
        heroes: [
          {
            parts: [
              { text: 'Ken speaks English ' },
              { text: 'clearly', tone: 'a', arrow: 'clear + ly', align: 'left' },
              { text: ', and Aoi folds origami ' },
              { text: 'neatly', tone: 'a', arrow: 'neat + ly', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-033-a.jpg',
          alt: 'Ken calmly explaining a Tokyo subway map clearly to a visitor at a bright station',
          tone: 'a',
        },
        build: {
          caption: 'Describing word -> How-word',
          headers: [
            { label: 'Describing word' },
            { label: 'How-word', tone: 'a' },
            { label: 'In action', tone: 'b' },
          ],
          rows: [
            [
              { text: 'clear / quiet / slow' },
              { text: 'clearly / quietly / slowly', tone: 'a' },
              { text: 'speaks clearly' },
            ],
            [
              { text: 'easy / careful' },
              { text: 'easily / carefully', tone: 'a' },
              { text: 'packs carefully' },
            ],
            [
              { text: 'good (rule-breaker!)' },
              { text: 'well', tone: 'a' },
              { text: 'cooks well', tone: 'a' },
            ],
            [
              { text: 'hard / fast / early' },
              { text: 'hard / fast / early', tone: 'a' },
              { text: 'works hard, arrives early', tone: 'a' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Please talk ' },
              { text: 'quietly', tone: 'a' },
              { text: ' in the library.' },
            ],
          },
          {
            parts: [
              { text: 'The bartender poured the matcha ' },
              { text: 'slowly', tone: 'a' },
              { text: ' and ' },
              { text: 'carefully', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Could you understand the train announcement?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! The conductor spoke very ' },
              { text: 'clearly', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Key rule-breakers: well, hard, early',
        explain:
          'Good turns into well. Hard, fast, and early stay the exact same with no -ly.',
        heroes: [
          {
            parts: [
              { text: 'Hana cooks ' },
              { text: 'well', tone: 'a', arrow: 'not good', align: 'right' },
              { text: ', works ' },
              { text: 'hard', tone: 'a', arrow: 'no -ly here', pos: 'top', align: 'center' },
              { text: ', and arrives early.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-033-b.jpg',
          alt: 'Hana cheerfully preparing healthy bento lunches in a tidy sunny kitchen',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Say "speak well" (not "speak good"), "work hard" (not "work hardly", which means almost zero!), and "good at cooking" (not "good at cook").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Our whole startup team works ' },
              { text: 'hard', tone: 'a' },
              { text: ' before a launch.' },
            ],
          },
          {
            parts: [
              { text: 'The Shinkansen moves ' },
              { text: 'fast', tone: 'a' },
              { text: ', and we arrived ' },
              { text: 'early', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How does Sam speak Japanese?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He studies ' },
              { text: 'hard', tone: 'a' },
              { text: ', so he already speaks ' },
              { text: 'well', tone: 'a' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Skill phrase: good at / bad at + thing or -ing',
        explain:
          'Use am, is, or are + good at / bad at before a thing or an -ing activity.',
        heroes: [
          {
            parts: [
              { text: "He's " },
              { text: 'good at explaining', tone: 'b', arrow: 'good at + -ing', align: 'right' },
              { text: ' train routes, but I am ' },
              { text: 'bad at names', tone: 'b', arrow: 'bad at + thing', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Yuki is ' },
              { text: 'good at cooking', tone: 'b' },
              { text: ' traditional dishes.' },
            ],
          },
          {
            parts: [
              { text: 'I am ' },
              { text: 'bad at waking up', tone: 'b' },
              { text: ' in winter.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Your travel photos from Hokkaido look professional!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Thanks! I am ' },
              { text: 'good at taking', tone: 'b' },
              { text: ' landscape shots, but ' },
              { text: 'bad at', tone: 'b' },
              { text: ' selfies.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Add -ly to most describing words and put them after the action (speaks English clearly).',
      'Remember key rule-breakers: good becomes well, while hard, fast, and early stay unchanged (works hard).',
      'Use am, is, or are + good at / bad at before a thing or -ing (good at cooking).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Add -ly to show how',
        instruction: 'Change each describing word into a -ly how-word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ken speaks',
          cue: 'clear',
          answer: 'clearly',
          after: '.',
        },
        transformItems: [
          {
            id: '033-t1',
            before: 'Please close the door',
            cue: 'quiet',
            accepted: ['quietly'],
            displayAnswer: 'quietly',
            after: '.',
          },
          {
            id: '033-t2',
            before: 'Read the train sign',
            cue: 'careful',
            accepted: ['carefully'],
            displayAnswer: 'carefully',
            after: '.',
          },
          {
            id: '033-t3',
            before: 'Could you speak',
            cue: 'slow',
            accepted: ['slowly'],
            displayAnswer: 'slowly',
            after: ', please?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Spot the rule-breakers',
        instruction: 'Tap well, hard, fast, or early in each everyday line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki cooks Japanese curry',
          options: ['good', 'well'],
          circled: 'well',
          after: '.',
        },
        slashItems: [
          {
            id: '033-s1',
            before: 'Ren studies',
            options: ['hard', 'hardly'],
            correct: 'hard',
            after: 'every night for his exam.',
          },
          {
            id: '033-s2',
            before: 'Maya speaks Japanese',
            options: ['good', 'well'],
            correct: 'well',
            after: '.',
          },
          {
            id: '033-s3',
            before: 'The express train runs',
            options: ['fast', 'fastly'],
            correct: 'fast',
            after: 'between Tokyo and Osaka.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Use good at / bad at cleanly',
        instruction: 'Tap the right small word or -ing form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Aoi is good at',
          options: ['draw', 'drawing'],
          circled: 'drawing',
          after: 'city maps.',
        },
        slashItems: [
          {
            id: '033-s4',
            before: 'Ken is great',
            options: ['at', 'in'],
            correct: 'at',
            after: 'explaining directions.',
          },
          {
            id: '033-s5',
            before: 'I am terrible at',
            options: ['remember', 'remembering'],
            correct: 'remembering',
            after: 'passcodes.',
          },
          {
            id: '033-s6',
            before: 'Sora is good at',
            options: ['bake', 'baking'],
            correct: 'baking',
            after: 'cheesecake.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '033-own',
      cue: 'Write one sentence about how you do something (-ly, well, hard) or what you are good at / bad at.',
      example: 'I type fast, and I am good at cooking curry, but I am bad at drawing.',
      placeholder: 'I ... well / clearly, and I am good at ...',
      checkRule: {
        groups: [
          [
            '\\b(?:well|hard|fast|early|good at|bad at|[a-z]{3,}ly)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use a -ly word (clearly, quietly), a rule-breaker (well, hard, fast), or "good at / bad at".',
        success: 'Sharp and natural! You nailed how-words and skill phrases.',
      },
    },
  },

  // =========================================================================
  // 034: Saying how well
  // =========================================================================
  {
    id: '034',
    number: 34,
    sectionId: 2,
    stage: 1,
    title: 'Saying how well',
    subtitle: 'Put pretty / quite / very / really BEFORE how-words (plays really well).',
    patternPreview: 'pretty / quite / very / really',
    coverLeft: 'assets/grammar/ch-034-a.jpg',
    coverRight: 'assets/grammar/ch-034-b.jpg',
    searchTerms:
      '034 34 saying how well pretty / quite / very / really 1. put pretty / quite / very / really before how-words (plays really well). 2. put them before good at / bad at (very good at photography).',
    colorKey: {
      aLabel: 'Booster (pretty / quite / very / really)',
      bLabel: 'Skill word (well / clearly / good at)',
    },
    points: [
      {
        number: 1,
        title: 'Boosters go BEFORE how-words',
        explain:
          'Put pretty, quite, very, or really right BEFORE a how-word to tune the skill level.',
        heroes: [
          {
            parts: [
              { text: 'I can cook ' },
              { text: 'pretty well', tone: 'a', arrow: 'mid booster', align: 'right' },
              { text: ', and Sam plays guitar ' },
              { text: 'really well', tone: 'b', arrow: 'strong booster', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-034-a.jpg',
          alt: 'Sam strumming an acoustic guitar smoothly at a cozy living room hangout',
          tone: 'a',
        },
        build: {
          caption: 'Tuning skill levels from soft to strong',
          headers: [
            { label: 'Level' },
            { label: 'Booster', tone: 'a' },
            { label: '+ How-word / Skill', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Mid (everyday US)' },
              { text: 'pretty', tone: 'a' },
              { text: 'cooks pretty well', tone: 'b' },
            ],
            [
              { text: 'Mid (polite / neat)' },
              { text: 'quite', tone: 'a' },
              { text: 'speaks quite clearly', tone: 'b' },
            ],
            [
              { text: 'Strong' },
              { text: 'very', tone: 'a' },
              { text: 'very good at photography', tone: 'b' },
            ],
            [
              { text: 'Strong (warm talk)' },
              { text: 'really', tone: 'a' },
              { text: 'really good at making curry', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday US English, "pretty well" is the most natural mid-level phrase. Always put the booster FIRST ("very well", never "well very").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka speaks English ' },
              { text: 'very', tone: 'a' },
              { text: ' ' },
              { text: 'clearly', tone: 'b' },
              { text: ' in meetings.' },
            ],
          },
          {
            parts: [
              { text: 'Taro reads kanji ' },
              { text: 'pretty', tone: 'a' },
              { text: ' ' },
              { text: 'fast', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Can you cook Japanese food?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I can cook ' },
              { text: 'pretty', tone: 'a' },
              { text: ' ' },
              { text: 'well', tone: 'b' },
              { text: ', especially miso soup and teriyaki.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Boosters BEFORE good at and bad at',
        explain:
          'Place pretty, quite, very, or really right before good at or bad at.',
        heroes: [
          {
            parts: [
              { text: 'My mom is ' },
              { text: 'really', tone: 'a', arrow: 'before good at', align: 'right' },
              { text: ' good at making curry, and I am ' },
              { text: 'pretty', tone: 'a', arrow: 'before bad at', align: 'left' },
              { text: ' bad at drawing.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-034-b.jpg',
          alt: 'A mom smiling proudly over a fragrant pot of homemade curry in a warm kitchen',
          tone: 'b',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Aoi is ' },
              { text: 'very', tone: 'a' },
              { text: ' ' },
              { text: 'good at photography', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ken is ' },
              { text: 'quite', tone: 'a' },
              { text: ' ' },
              { text: 'good at fixing', tone: 'b' },
              { text: ' bicycles.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you good at karaoke?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Haha, I am ' },
              { text: 'pretty', tone: 'a' },
              { text: ' ' },
              { text: 'bad at singing', tone: 'b' },
              { text: ', but Mina is ' },
              { text: 'really', tone: 'a' },
              { text: ' ' },
              { text: 'good at it', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put pretty, quite, very, or really right before a how-word (cook pretty well, play really well).',
      'Put those same boosters right before good at or bad at (really good at making curry).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Booster BEFORE the how-word',
        instruction: 'Tap the natural word order in each line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki swims',
          options: ['pretty well', 'well pretty'],
          circled: 'pretty well',
          after: '.',
        },
        slashItems: [
          {
            id: '034-s1',
            before: 'The guide explains Kyoto history',
            options: ['really clearly', 'clearly really'],
            correct: 'really clearly',
            after: '.',
          },
          {
            id: '034-s2',
            before: 'Sam plays baseball',
            options: ['well very', 'very well'],
            correct: 'very well',
            after: '.',
          },
          {
            id: '034-s3',
            before: 'Our new intern types',
            options: ['quite fast', 'fast quite'],
            correct: 'quite fast',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build boosted skill phrases',
        instruction: 'Put the booster, skill phrase, and topic in clean order.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Aoi is',
          cue: 'very / good at / photography',
          answer: 'very good at photography',
          after: '.',
        },
        transformItems: [
          {
            id: '034-t1',
            before: 'My mom is',
            cue: 'really / good at / making curry',
            accepted: ['really good at making curry'],
            displayAnswer: 'really good at making curry',
            after: '.',
          },
          {
            id: '034-t2',
            before: 'I am',
            cue: 'pretty / bad at / drawing',
            accepted: ['pretty bad at drawing'],
            displayAnswer: 'pretty bad at drawing',
            after: '.',
          },
          {
            id: '034-t3',
            before: 'Ren is',
            cue: 'quite / good at / cooking',
            accepted: ['quite good at cooking'],
            displayAnswer: 'quite good at cooking',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '034-own',
      cue: 'Describe how well you (or a friend) do something using pretty, quite, very, or really.',
      example: 'I can cook ramen pretty well, and my sister is really good at photography.',
      placeholder: 'I ... pretty well, and ... is really good at ...',
      checkRule: {
        groups: [
          ['\\b(?:pretty|quite|very|really)\\s+(?:well|good|bad|fast|hard|clearly|quietly|slowly|easily)\\b'],
        ],
        minWords: 5,
        hint: 'Put pretty, quite, very, or really right before well, good at, bad at, or a -ly word.',
        success: 'Sounds just like a native US speaker! Smooth booster placement.',
      },
    },
  },

  // =========================================================================
  // 035: Direct wants vs. polite wishes
  // =========================================================================
  {
    id: '035',
    number: 35,
    sectionId: 2,
    stage: 1,
    title: 'Direct wants vs. polite wishes',
    subtitle: 'want to / wants to + plain word for a direct wish.',
    patternPreview: "want to vs. 'd like to",
    coverLeft: 'assets/grammar/ch-035-a.jpg',
    coverRight: 'assets/grammar/ch-035-b.jpg',
    searchTerms:
      "035 35 direct wants vs. polite wishes want to vs. 'd like to 1. want to / wants to + plain word for a direct wish. 2. would like to / 'd like to for a softer, polite wish (would never changes). 3. negatives: don't want to",
    colorKey: {
      aLabel: 'Direct wish (want to / wants to)',
      bLabel: "Polite wish ('d like to / would like to)",
    },
    points: [
      {
        number: 1,
        title: 'want to / wants to for a direct wish',
        explain:
          'Use want to (or wants to for he, she, it) plus a plain doing word for a clear, direct wish.',
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'want to ride', tone: 'a', arrow: 'keep to + plain', align: 'right' },
              { text: ' the bullet train, and Sora ' },
              { text: 'wants to visit', tone: 'a', arrow: '+s for she', align: 'left' },
              { text: ' Kyoto.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-035-a.jpg',
          alt: 'Friends smiling excitedly at a sleek white Shinkansen bullet train pulling into Tokyo Station',
          tone: 'a',
        },
        build: {
          caption: 'Direct vs. polite wishes',
          headers: [
            { label: 'Tone' },
            { label: 'Yes', tone: 'a' },
            { label: 'No', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Direct (I / you / we)' },
              { text: 'want to + plain', tone: 'a' },
              { text: "don't want to + plain", tone: 'a' },
            ],
            [
              { text: 'Direct (he / she / it)' },
              { text: 'wants to + plain', tone: 'a' },
              { text: "doesn't want to + plain", tone: 'a' },
            ],
            [
              { text: 'Polite (all people)' },
              { text: "'d like to / would like to", tone: 'b' },
              { text: "wouldn't like to", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In casual spoken English, "want to" often blends into "wanna" ("I wanna grab ramen"). Write "want to" in messages for work or school.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'want to see', tone: 'a' },
              { text: ' the autumn leaves in Nikko.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'wants to learn', tone: 'a' },
              { text: ' how to make fresh soba.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What are your plans for Golden Week?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'want to visit', tone: 'a' },
              { text: ' my grandparents in Kanazawa.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "would like to / 'd like to for a polite wish",
        explain:
          "Use would like to (short form 'd like to) for a softer, polite wish. Would never changes.",
        heroes: [
          {
            parts: [
              { text: "I'd like to try", tone: 'b', arrow: 'warm & polite', align: 'right' },
              { text: ' a matcha latte, and Ken ' },
              { text: 'would like to sit', tone: 'b', arrow: 'no -s on would', align: 'left' },
              { text: ' outside.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-035-b.jpg',
          alt: 'A customer politely ordering a warm matcha latte at a sunlit Tokyo specialty cafe counter',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Never drop "to" before a doing word ("I want to buy", not "I want buy"). At cafes and shops, "I\'d like to order..." sounds much warmer than "I want...".',
        },
        moreExamples: [
          {
            parts: [
              { text: "I'd like to book", tone: 'b' },
              { text: ' a table for two at seven.' },
            ],
          },
          {
            parts: [
              { text: "She'd like to check", tone: 'b' },
              { text: ' in early if possible.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Welcome! What can I get for you today?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "Hi! I'd like to order", tone: 'b' },
              { text: ' an iced matcha latte and one croissant, please.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Negatives: don't want to vs. wouldn't like to",
        explain:
          "Use don't / doesn't want to for a clear no, or wouldn't like to for a softer, careful no.",
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: "don't want to", tone: 'a', arrow: 'direct no', align: 'right' },
              { text: ' miss the last train, and I ' },
              { text: "wouldn't like to", tone: 'b', arrow: 'soft no', align: 'left' },
              { text: ' walk home.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Hana ' },
              { text: "doesn't want to", tone: 'a' },
              { text: ' carry a heavy suitcase up the stairs.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: "wouldn't like to", tone: 'b' },
              { text: ' bother them so late at night.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Should we take the highway bus overnight?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Honestly, I ' },
              { text: "wouldn't like to", tone: 'b' },
              { text: ' sleep on a bus. Let\'s take the morning train.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use want to or wants to + plain word for a direct wish (Sora wants to visit Kyoto).',
      "Use would like to ('d like to) + plain word for a softer, polite wish (I'd like to try it).",
      "Say don't / doesn't want to for a clear no, and wouldn't like to for a softer no.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Keep to with want to / wants to',
        instruction: 'Tap the clean form for each direct wish.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ['want to visit', 'want visit'],
          circled: 'want to visit',
          after: 'Hokkaido this summer.',
        },
        slashItems: [
          {
            id: '035-s1',
            before: 'Mina',
            options: ['want to buy', 'wants to buy'],
            correct: 'wants to buy',
            after: 'a new rain jacket.',
          },
          {
            id: '035-s2',
            before: 'We',
            options: ['want to try', 'want try'],
            correct: 'want to try',
            after: 'that new udon shop.',
          },
          {
            id: '035-s3',
            before: 'Ren',
            options: ['would likes to', 'would like to'],
            correct: 'would like to',
            after: 'learn basic Spanish.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Soften to polite I'd like to",
        instruction: "Rewrite each direct wish into a warm, polite I'd like to line.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'I want to order a latte',
          answer: "I'd like to order a latte",
          after: '.',
        },
        transformItems: [
          {
            id: '035-t1',
            cue: 'I want to try the matcha cake',
            accepted: ["I'd like to try the matcha cake", 'I would like to try the matcha cake'],
            displayAnswer: "I'd like to try the matcha cake",
            after: '.',
          },
          {
            id: '035-t2',
            cue: 'I want to book a window seat',
            accepted: ["I'd like to book a window seat", 'I would like to book a window seat'],
            displayAnswer: "I'd like to book a window seat",
            after: '.',
          },
          {
            id: '035-t3',
            cue: 'I want to pay by IC card',
            accepted: ["I'd like to pay by IC card", 'I would like to pay by IC card'],
            displayAnswer: "I'd like to pay by IC card",
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Clean negative wishes',
        instruction: 'Tap the right negative wish form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ["don't want to", "doesn't want to"],
          circled: "don't want to",
          after: 'wait outside in the rain.',
        },
        slashItems: [
          {
            id: '035-s4',
            before: 'Ken',
            options: ["don't want to", "doesn't want to"],
            correct: "doesn't want to",
            after: 'miss the kickoff.',
          },
          {
            id: '035-s5',
            before: 'She',
            options: ["wouldn't like to", "wouldn't likes to"],
            correct: "wouldn't like to",
            after: 'disturb the neighbors.',
          },
          {
            id: '035-s6',
            before: 'We',
            options: ["don't want leave", "don't want to leave"],
            correct: "don't want to leave",
            after: 'Kyoto so soon.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '035-own',
      cue: "Write one sentence about a place you want to visit or something you'd like to try.",
      example: "I want to visit Kanazawa this fall, and I'd like to try fresh seafood at the market.",
      placeholder: "I want to ... / I'd like to ...",
      checkRule: {
        groups: [["\\b(?:want to|wants to|would like to|'d like to|don't want to|wouldn't like to)\\b"]],
        minWords: 5,
        hint: "Use \"want to\" or \"'d like to\" (\"would like to\") followed by a plain doing word.",
        success: 'Warm and natural! Keeping "to" right before the verb makes it flow cleanly.',
      },
    },
  },

  // =========================================================================
  // 036: Asking about wishes and how strongly
  // =========================================================================
  {
    id: '036',
    number: 36,
    sectionId: 2,
    stage: 1,
    title: 'Asking about wishes and how strongly',
    subtitle: 'Casual ask: Do / Does ... want to...?.',
    patternPreview: 'Would you like to...?',
    coverLeft: 'assets/grammar/ch-036-a.jpg',
    coverRight: 'assets/grammar/ch-036-b.jpg',
    searchTerms:
      "036 36 asking about wishes and how strongly would you like to...? 1. casual ask: do / does ... want to...?. 2. polite invite: would you like to...? (yes, i would / no, thanks). 3. strength: 'd really like to vs. 'd kind of / q",
    colorKey: {
      aLabel: 'Ask & reply (Do you want to / Would you like to)',
      bLabel: 'Strength (really / kind of / quite)',
    },
    points: [
      {
        number: 1,
        title: 'Casual ask: Do / Does ... want to...?',
        explain:
          'With friends and family, start with Do or Does + person + want to + plain action word.',
        heroes: [
          {
            parts: [
              { text: 'Do you want to', tone: 'a', arrow: 'casual ask', align: 'right' },
              { text: ' ' },
              { text: 'grab', tone: 'a', arrow: 'plain word', align: 'left', pos: 'top' },
              { text: ' ramen after class?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-036-a.jpg',
          alt: 'Two smiling classmates chatting outside a Tokyo university gate about getting ramen',
          tone: 'a',
        },
        build: {
          caption: 'Asking, replying, and tuning strength',
          headers: [
            { label: 'Goal' },
            { label: 'Pattern', tone: 'a' },
            { label: 'Natural reply / nuance', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Casual ask' },
              { text: 'Do you want to grab lunch?', tone: 'a' },
              { text: 'Sure! / No, thanks.' },
            ],
            [
              { text: 'Polite invite' },
              { text: 'Would you like to join us?', tone: 'a' },
              { text: 'Yes, I would! / No, thanks.', tone: 'a' },
            ],
            [
              { text: 'Strong wish' },
              { text: "I'd really like to...", tone: 'b' },
              { text: 'Strong excitement', tone: 'b' },
            ],
            [
              { text: 'Mild wish' },
              { text: "I'd kind of / quite like to...", tone: 'b' },
              { text: 'Gentle maybe', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Does', tone: 'a' },
              { text: ' Sam ' },
              { text: 'want to come', tone: 'a' },
              { text: ' to the baseball game?' },
            ],
          },
          {
            parts: [
              { text: 'Do you want to', tone: 'a' },
              { text: ' split a plate of gyoza?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you want to', tone: 'a' },
              { text: ' stop by the bakery on the way home?' },
            ],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Yes! Let\'s grab some curry bread.' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Polite invite: Would you like to...?',
        explain:
          'Use Would you like to...? for a warm, polite invite. Answer Yes, I would or No, thanks.',
        heroes: [
          {
            parts: [
              { text: 'Would you like to', tone: 'a', arrow: 'polite invite', align: 'right' },
              { text: ' join our study group? ' },
              { text: 'Yes, I would', tone: 'a', arrow: "never Yes, I'd", align: 'left' },
              { text: '!' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-036-b.jpg',
          alt: 'Friendly coworkers inviting a colleague to join their English study table at a bright cafe',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Never shorten "Yes, I would" to "Yes, I\'d". To turn down an invite kindly, say "No, thanks" or "I\'d love to, but..." instead of blunt "No, I wouldn\'t".',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Would you like to', tone: 'a' },
              { text: ' sit near the window? ' },
              { text: 'Yes, I would', tone: 'a' },
              { text: ', thank you.' },
            ],
          },
          {
            parts: [
              { text: 'Would you like to', tone: 'a' },
              { text: ' try a free sample? ' },
              { text: 'No, thanks', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Would you like to', tone: 'a' },
              { text: ' come to our welcome dinner on Friday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I would', tone: 'a' },
              { text: '! Thank you so much for inviting me.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Strength: 'd really like to vs. 'd kind of like to",
        explain:
          'Tuck really before like to for a strong wish, or kind of / quite for a softer, mild wish.',
        heroes: [
          {
            parts: [
              { text: "I'd " },
              { text: 'really', tone: 'b', arrow: 'strong wish', align: 'right' },
              { text: ' like to practice speaking, and I\'d ' },
              { text: 'kind of', tone: 'b', arrow: 'mild wish', align: 'left' },
              { text: ' like to travel.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "Yuki'd " },
              { text: 'really', tone: 'b' },
              { text: ' like to visit Okinawa next spring.' },
            ],
          },
          {
            parts: [
              { text: "I'd " },
              { text: 'quite', tone: 'b' },
              { text: ' like to try a pottery class sometime.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you excited about joining the English club?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Definitely! ' },
              { text: "I'd really like to", tone: 'b' },
              { text: ' practice speaking every week.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Ask friends casually with Do or Does + want to + plain word (Do you want to grab ramen?).',
      'Invite politely with Would you like to...? and reply Yes, I would or No, thanks.',
      "Tune the strength with 'd really like to (strong) or 'd kind of like to (soft).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Casual Do / Does ... want to...?',
        instruction: 'Tap the right helper and plain word for each casual ask.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Do you want to', 'Are you want to'],
          circled: 'Do you want to',
          after: 'walk to the station?',
        },
        slashItems: [
          {
            id: '036-s1',
            before: '',
            options: ['Do', 'Does'],
            correct: 'Does',
            after: 'Haruka want to join us for lunch?',
          },
          {
            id: '036-s2',
            before: 'Do you want',
            options: ['grab', 'to grab'],
            correct: 'to grab',
            after: 'an iced coffee before the train?',
          },
          {
            id: '036-s3',
            before: 'Does Ren',
            options: ['want to go', 'wants to go'],
            correct: 'want to go',
            after: 'hiking on Sunday?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Polite invites and warm replies',
        instruction: 'Tap the natural polite invite or reply.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Would you like to try this green tea?',
          before: '',
          options: ['Yes, I would!', "Yes, I'd!"],
          circled: 'Yes, I would!',
          after: '',
        },
        slashItems: [
          {
            id: '036-s4',
            before: '',
            options: ['Would you like to', 'Do you like to'],
            correct: 'Would you like to',
            after: 'join our team dinner tonight?',
          },
          {
            id: '036-s5',
            speakerA: 'Would you like to come along to karaoke?',
            before: '',
            options: ["No, I wouldn't.", 'No, thanks. Maybe next time!'],
            correct: 'No, thanks. Maybe next time!',
            after: '',
          },
          {
            id: '036-s6',
            before: "I'd",
            options: ['really like to', 'like really to'],
            correct: 'really like to',
            after: 'learn how to make ramen broth.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Turn casual cues into polite invites',
        instruction: 'Rewrite each cue as a warm "Would you like to...?" invite.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'join our study group',
          answer: 'Would you like to join our study group',
          after: '?',
        },
        transformItems: [
          {
            id: '036-t1',
            cue: 'try a matcha latte',
            accepted: ['Would you like to try a matcha latte'],
            displayAnswer: 'Would you like to try a matcha latte',
            after: '?',
          },
          {
            id: '036-t2',
            cue: 'sit by the window',
            accepted: ['Would you like to sit by the window'],
            displayAnswer: 'Would you like to sit by the window',
            after: '?',
          },
          {
            id: '036-t3',
            cue: 'come to the festival',
            accepted: ['Would you like to come to the festival'],
            displayAnswer: 'Would you like to come to the festival',
            after: '?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '036-own',
      cue: "Write a polite invite with \"Would you like to...?\" OR a wish using \"I'd really / kind of like to...\".",
      example: "Would you like to join our coffee walk on Sunday? I'd really like to show you Kyoto.",
      placeholder: "Would you like to ...? / I'd really like to ...",
      checkRule: {
        groups: [
          [
            "\\bwould you like to\\b",
            "\\b(?:would|'d)\\s+(?:really|kind of|quite)\\s+like to\\b",
          ],
        ],
        minWords: 5,
        hint: "Use \"Would you like to...\" or \"'d really / kind of / quite like to...\".",
        success: 'Warm, polite, and super natural! Say it aloud with a friendly smile.',
      },
    },
  },

  // =========================================================================
  // 037: Everyday places without a or the
  // =========================================================================
  {
    id: '037',
    number: 37,
    sectionId: 2,
    stage: 1,
    title: 'Everyday places without a or the',
    subtitle: 'Drop a / the for the usual purpose (go to school, at work, go to bed).',
    patternPreview: 'go home, at work, go to bed',
    coverLeft: 'assets/grammar/ch-037-a.jpg',
    coverRight: 'assets/grammar/ch-037-b.jpg',
    searchTerms:
      '037 37 everyday places without a or the go home, at work, go to bed 1. drop a / the for the usual purpose (go to school, at work, go to bed). 2. home takes no to and no the (go home, at home). 3. add the for a specific building ',
    colorKey: {
      aLabel: 'Usual purpose (no a / no the)',
      bLabel: 'Specific building or object (add the)',
    },
    points: [
      {
        number: 1,
        title: 'Drop a or the for the usual purpose',
        explain:
          'Skip a and the with school, college, work, and bed when talking about their normal daily purpose.',
        heroes: [
          {
            parts: [
              { text: 'Yuki goes ' },
              { text: 'to college', tone: 'a', arrow: 'no the here', align: 'right' },
              { text: ' in Tokyo and goes ' },
              { text: 'to bed', tone: 'a', arrow: 'sleep purpose', align: 'right' },
              { text: ' at eleven.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-037-a.jpg',
          alt: 'Yuki walking through a sunny Tokyo college campus with her backpack and notebook',
          tone: 'a',
        },
        build: {
          caption: 'Usual daily purpose vs. one specific place',
          headers: [
            { label: 'Place' },
            { label: 'Usual purpose (no the)', tone: 'a' },
            { label: 'Exact spot (with the)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'school / college' },
              { text: 'go to school / college', tone: 'a' },
              { text: 'meet outside the school', tone: 'b' },
            ],
            [
              { text: 'work' },
              { text: 'go to work / at work', tone: 'a' },
              { text: 'walk past the office', tone: 'b' },
            ],
            [
              { text: 'bed' },
              { text: 'go to bed / in bed', tone: 'a' },
              { text: 'leave your bag on the bed', tone: 'b' },
            ],
            [
              { text: 'home' },
              { text: 'go home / at home (no to!)', tone: 'a' },
              { text: 'visit their new house', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken is still ' },
              { text: 'at work', tone: 'a' },
              { text: ', so he will eat dinner late.' },
            ],
          },
          {
            parts: [
              { text: 'The kids walk ' },
              { text: 'to school', tone: 'a' },
              { text: ' together every morning.' },
            ],
          },
          {
            parts: [
              { text: 'I love reading ' },
              { text: 'in bed', tone: 'a' },
              { text: ' on rainy nights.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What time do you usually leave for work?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I head ' },
              { text: 'to work', tone: 'a' },
              { text: ' at eight, and I go ' },
              { text: 'to bed', tone: 'a' },
              { text: ' around eleven.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'home takes NO to and NO the',
        explain:
          'Say go home, get home, and come home with NO to and NO the. Say at home when staying there.',
        heroes: [
          {
            parts: [
              { text: 'She studies ' },
              { text: 'at home', tone: 'a', arrow: 'no the here', align: 'right' },
              { text: ' and ' },
              { text: 'gets home', tone: 'a', arrow: 'no to here', align: 'left', pos: 'top' },
              { text: ' before dark.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-037-b.jpg',
          alt: 'Yuki studying peacefully at her apartment desk at home with warm evening light',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Why "go home" with no "to"? Home already works like a direction word (like "go there"), whereas "house" is a building. Note: US English always adds "the" to hospital (in the hospital).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Let\'s ' },
              { text: 'go home', tone: 'a' },
              { text: ' before the typhoon hits.' },
            ],
          },
          {
            parts: [
              { text: 'Mina works ' },
              { text: 'from home', tone: 'a' },
              { text: ' on Wednesdays.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you heading out tonight?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, I am staying ' },
              { text: 'at home', tone: 'a' },
              { text: '. I just want to ' },
              { text: 'go home', tone: 'a' },
              { text: ' and relax.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Add the for one exact building or object',
        explain:
          'Put the back in when you mean one specific building, meeting spot, or piece of furniture.',
        heroes: [
          {
            parts: [
              { text: "Let's meet outside " },
              { text: 'the school', tone: 'b', arrow: 'exact building', align: 'left' },
              { text: ', and put your bag on ' },
              { text: 'the bed', tone: 'b', arrow: 'exact object', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'There is a great bakery right across from ' },
              { text: 'the school', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'My uncle is ' },
              { text: 'in the hospital', tone: 'b' },
              { text: ' for a quick checkup.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where did you leave the clean towels?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I put them on ' },
              { text: 'the bed', tone: 'b' },
              { text: ' in the guest room.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Drop a and the before school, college, work, and bed when talking about their usual purpose (go to bed).',
      'Say go home, get home, and come home with no to and no the, and at home when staying there.',
      'Put the back in when you mean one specific building or object (outside the school, on the bed).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Usual purpose (drop a / the)',
        instruction: 'Tap the natural phrase with no extra the.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki goes',
          options: ['to college', 'to the college'],
          circled: 'to college',
          after: 'in Kyoto.',
        },
        slashItems: [
          {
            id: '037-s1',
            before: 'Ken is usually',
            options: ['at work', 'at the work'],
            correct: 'at work',
            after: 'by nine o\'clock.',
          },
          {
            id: '037-s2',
            before: 'I am tired, so I am going',
            options: ['to the bed', 'to bed'],
            correct: 'to bed',
            after: 'early tonight.',
          },
          {
            id: '037-s3',
            before: 'The kids ride their bikes',
            options: ['to school', 'to a school'],
            correct: 'to school',
            after: 'every weekday.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Clean phrases with home',
        instruction: 'Rewrite each cue cleanly with no "to" and no "the" before home.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I usually',
          cue: 'get / home',
          answer: 'get home',
          after: 'at seven.',
        },
        transformItems: [
          {
            id: '037-t1',
            before: 'Let\'s',
            cue: 'go / home',
            accepted: ['go home'],
            displayAnswer: 'go home',
            after: 'before it rains.',
          },
          {
            id: '037-t2',
            before: 'Hana is studying',
            cue: 'at / home',
            accepted: ['at home'],
            displayAnswer: 'at home',
            after: 'today.',
          },
          {
            id: '037-t3',
            before: 'What time do you',
            cue: 'come / home',
            accepted: ['come home'],
            displayAnswer: 'come home',
            after: 'on Fridays?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Usual purpose vs. exact building or object',
        instruction: 'Tap the right choice with or without the.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Please meet me in front of',
          options: ['school', 'the school'],
          circled: 'the school',
          after: 'at four.',
        },
        slashItems: [
          {
            id: '037-s4',
            before: 'Our cat loves sleeping on',
            options: ['bed', 'the bed'],
            correct: 'the bed',
            after: 'all afternoon.',
          },
          {
            id: '037-s5',
            before: 'My grandpa is resting in',
            options: ['hospital', 'the hospital'],
            correct: 'the hospital',
            after: 'after knee surgery.',
          },
          {
            id: '037-s6',
            before: 'There is a quiet coffee shop next to',
            options: ['college', 'the college'],
            correct: 'the college',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '037-own',
      cue: 'Write one sentence about your daily routine using go home, at home, at work, to school, or to bed.',
      example: 'I finish at work at six, go home by train, and go to bed around eleven.',
      placeholder: 'I go to work at ..., get home at ..., and go to bed ...',
      checkRule: {
        groups: [
          [
            '\\b(?:go home|get home|gets home|come home|at home|from home|to work|at work|to school|at school|to college|to bed|in bed)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use a clean everyday phrase like "go home", "at home", "at work", "to school", or "to bed".',
        success: 'Natural everyday rhythm! Zero stray "to" or "the" before home or daily places.',
      },
    },
  },
]
