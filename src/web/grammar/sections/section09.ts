import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 127. When feeling words switch into actions
   * ===================================================================== */
  {
    id: '127',
    number: 127,
    sectionId: 9,
    stage: 4,
    title: 'When feeling words switch into actions',
    subtitle: "Plain form = quality, opinion, or ownership (tastes rich, think it's great).",
    patternPreview: 'tastes vs. is tasting, is being quiet',
    coverLeft: 'assets/grammar/ch-127-a.jpg',
    coverRight: 'assets/grammar/ch-127-b.jpg',
    searchTerms:
      "127 127 when feeling words switch into actions tastes vs. is tasting, is being quiet 1. plain form = quality, opinion, or ownership (tastes rich, think it's great). 2. switch to -ing when it becomes a deliberate action (is tasting the broth, am ",
    colorKey: {
      aLabel: 'Steady state / quality',
      bLabel: 'Live action / right now',
    },
    points: [
      {
        number: 1,
        title: 'Plain form for qualities, opinions, and owning',
        explain:
          'Use the plain form when taste, smell, think, or have describes a quality, opinion, or something you own.',
        image: {
          src: 'assets/grammar/ch-127-a.jpg',
          alt: 'Friends sipping hot bowls of yuzu ramen at a bright Tokyo counter',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'This yuzu ramen ' },
              { text: 'tastes', tone: 'a', arrow: 'food quality', align: 'right' },
              { text: ' rich, and I ' },
              { text: 'think', tone: 'a', arrow: 'my opinion', align: 'left' },
              { text: " it's the best in Shibuya." },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'has', tone: 'a', arrow: 'owns it', align: 'right' },
              { text: ' a small folding bike, and this matcha ' },
              { text: 'smells', tone: 'a', arrow: 'natural scent', align: 'left' },
              { text: ' super fresh.' },
            ],
          },
        ],
        build: {
          caption: 'Plain form = state or quality, not an action',
          headers: [
            { label: 'Plain verb', tone: 'a' },
            { label: 'Everyday example' },
            { label: 'What it shows' },
          ],
          rows: [
            [
              { text: 'tastes', tone: 'a' },
              { text: 'The miso broth tastes savory.' },
              { text: 'flavor quality' },
            ],
            [
              { text: 'think', tone: 'a' },
              { text: 'I think Kyoto is peaceful.' },
              { text: 'held opinion' },
            ],
            [
              { text: 'has', tone: 'a' },
              { text: 'Our apartment has a sunny balcony.' },
              { text: 'owning / feature' },
            ],
            [
              { text: 'looks', tone: 'a' },
              { text: 'That alley cafe looks cozy.' },
              { text: 'first impression' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'These warm melon buns ' },
              { text: 'smell', tone: 'a' },
              { text: ' sweet right out of the oven.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'thinks', tone: 'a' },
              { text: ' the early Shinkansen is easier than flying.' },
            ],
          },
          {
            parts: [
              { text: 'That ryokan ' },
              { text: 'has', tone: 'a' },
              { text: ' a quiet cedar bath overlooking the hills.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How does the seasonal yuzu ramen ' },
              { text: 'taste', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It ' },
              { text: 'tastes', tone: 'a' },
              { text: ' bright and light! I ' },
              { text: 'think', tone: 'a' },
              { text: " you'll love it." },
            ],
          },
        ],
      },
      {
        number: 2,
        title: '-ing when it becomes a live action',
        explain:
          'Switch to -ing when someone actively tastes, thinks over a plan, or enjoys a meal right now.',
        image: {
          src: 'assets/grammar/ch-127-b.jpg',
          alt: 'Haruka carefully tasting yuzu ramen broth from a wooden ladle in a kitchen',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'is tasting', tone: 'b', arrow: 'active check', align: 'right' },
              { text: ' the yuzu ramen broth, and she ' },
              { text: 'thinks', tone: 'a', arrow: 'her opinion', align: 'left' },
              { text: ' it tastes amazing.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'are thinking', tone: 'b', arrow: 'weighing a plan', align: 'right' },
              { text: ' about moving to Osaka, and right now we ' },
              { text: 'are having', tone: 'b', arrow: 'eating now', align: 'left' },
              { text: ' lunch.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Pure state words like know, own, and seem still stay out of -ing even when true right now. Say "I know Shinjuku well," never "I am knowing Shinjuku."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'is smelling', tone: 'b' },
              { text: ' the roasted tea leaves before picking a tin.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'is having', tone: 'b' },
              { text: ' a great time at his first fireworks festival.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'am thinking', tone: 'b' },
              { text: ' about taking the night bus to Nagano.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why ' },
              { text: 'is', tone: 'b' },
              { text: ' the chef ' },
              { text: 'tasting', tone: 'b' },
              { text: ' the soup again?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He wants to make sure it ' },
              { text: 'tastes', tone: 'a' },
              { text: ' balanced before we open.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'be + being for unusual behavior just now',
        explain:
          'Use am, is, or are + being when someone acts out of character just for today, not usually.',
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'is', tone: 'a', arrow: 'usual trait', align: 'right' },
              { text: ' normally chatty, but today he ' },
              { text: 'is being', tone: 'b', arrow: 'just today', align: 'left' },
              { text: ' unusually quiet.' },
            ],
          },
          {
            parts: [
              { text: 'Sorry if I ' },
              { text: 'am being', tone: 'b', arrow: 'temporary act', align: 'right' },
              { text: ' impatient; our express train leaves in five minutes.' },
            ],
          },
        ],
        build: {
          caption: 'Usual personality vs. acting right now',
          headers: [
            { label: 'Usual self (plain be)', tone: 'a' },
            { label: 'Just right now (be + being)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Ren is usually calm.', tone: 'a' },
              { text: 'Ren is being super picky today.', tone: 'b' },
            ],
            [
              { text: 'Hana is a polite coworker.', tone: 'a' },
              { text: 'Hana is being unusually quiet.', tone: 'b' },
            ],
            [
              { text: 'Mina is normally generous.', tone: 'a' },
              { text: "You're being really helpful right now.", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'You can only use "is being" for behavior a person can choose ("being quiet," "being picky"), never for height, age, or feelings ("She is hungry," never "She is being hungry").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Why ' },
              { text: 'are', tone: 'b' },
              { text: ' you ' },
              { text: 'being', tone: 'b' },
              { text: ' so secretive about the Kyoto gift?' },
            ],
          },
          {
            parts: [
              { text: 'Our cat ' },
              { text: 'is being', tone: 'b' },
              { text: ' extra friendly because she wants dinner.' },
            ],
          },
          {
            parts: [
              { text: 'Taro ' },
              { text: 'is', tone: 'a' },
              { text: ' usually easygoing, so he ' },
              { text: 'is being', tone: 'b' },
              { text: ' oddly strict today.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Ren ' },
              { text: 'is being', tone: 'b' },
              { text: ' unusually quiet during this lunch.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, he ' },
              { text: 'is', tone: 'a' },
              { text: ' usually the loudest one. Maybe he needs coffee.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use the plain form for steady qualities, opinions, and owning (tastes rich, I think, Yuki has a bike).',
      'Switch to -ing when someone actively does it right now (is tasting the soup, am thinking about moving).',
      'Use be + being for temporary out-of-character behavior just today (He is being unusually quiet).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Quality or opinion vs. live action',
        instruction: 'Tap the form that matches the meaning.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Try a spoonful of this curry.',
          before: 'Mmm, it',
          options: ['tastes', 'is tasting'],
          circled: 'tastes',
          after: 'rich and smoky!',
        },
        slashItems: [
          {
            id: '127-s1',
            speakerA: 'Do you like our new neighborhood?',
            before: 'Yes, I',
            options: ['think', 'am thinking'],
            correct: 'think',
            after: 'it is super convenient.',
          },
          {
            id: '127-s2',
            speakerA: 'Does Sora rent a car in Tokyo?',
            before: 'No, she',
            options: ['has', 'is having'],
            correct: 'has',
            after: 'a bike and a commuter pass.',
          },
          {
            id: '127-s3',
            speakerA: 'Wait, what is Mina doing by the stove?',
            before: 'She',
            options: ['tastes', 'is tasting'],
            correct: 'is tasting',
            after: 'the dashi soup before adding miso.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Switching into a live action',
        instruction: 'Write the live -ing form with am, is, or are.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Right now we',
          cue: 'have / ramen',
          answer: 'are having ramen',
          after: 'near Tokyo Station.',
        },
        transformItems: [
          {
            id: '127-t1',
            before: 'I',
            cue: 'think about / moving',
            accepted: ['am thinking about moving', "'m thinking about moving"],
            displayAnswer: 'am thinking about moving',
            after: 'to Yokohama next spring.',
          },
          {
            id: '127-t2',
            before: 'Haruka',
            cue: 'taste / the broth',
            accepted: ['is tasting the broth', "'s tasting the broth"],
            displayAnswer: 'is tasting the broth',
            after: 'to check the salt.',
          },
          {
            id: '127-t3',
            before: 'They',
            cue: 'have / a great time',
            accepted: ['are having a great time', "'re having a great time"],
            displayAnswer: 'are having a great time',
            after: 'at the Kyoto festival.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Usual trait vs. acting just today',
        instruction: 'Tap plain be for a usual trait or be + being for today only.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why did Ken leave without chatting?',
          before: 'He',
          options: ['is', 'is being'],
          circled: 'is being',
          after: 'unusually quiet today.',
        },
        slashItems: [
          {
            id: '127-s4',
            speakerA: 'Did your boss snap at everyone?',
            before: 'He is usually patient, so he',
            options: ['is', 'is being'],
            correct: 'is being',
            after: 'really impatient right now.',
          },
          {
            id: '127-s5',
            speakerA: 'Do you know Maya well?',
            before: 'Yes! I',
            options: ['know', 'am knowing'],
            correct: 'know',
            after: 'her from our Osaka design class.',
          },
          {
            id: '127-s6',
            speakerA: 'Thanks for carrying my heavy bags.',
            before: 'You',
            options: ['are', 'are being'],
            correct: 'are being',
            after: 'so kind to me today!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '127-own',
      cue: 'Write one sentence comparing a steady quality/opinion with a live action (like tastes / is tasting, am thinking about, or is being).',
      example: 'I am thinking about visiting Kyoto, and I think the autumn leaves look amazing.',
      placeholder: 'e.g. I am thinking about trying that ramen shop because the broth tastes rich.',
      checkRule: {
        groups: [
          [
            "\\b(am|'m|is|'s|are|'re)\\s+(tasting|smelling|thinking|having|being)\\b",
            '\\b(tastes?|smells?|thinks?|has|looks?)\\b',
          ],
          ["\\b(am|'m|is|'s|are|'re)\\s+(tasting|smelling|thinking|having|being)\\b"],
        ],
        minWords: 5,
        hint: 'Include a live -ing switch like am thinking, is tasting, are having, or is being.',
        success: 'Nice contrast! Notice how -ing turns a state word into a live moment.',
      },
    },
  },

  /* =====================================================================
   * 128. Leading with It is a shame that... or To...
   * ===================================================================== */
  {
    id: '128',
    number: 128,
    sectionId: 9,
    stage: 4,
    title: 'Leading with It is a shame that... or To...',
    subtitle: "It is + noun phrase + that + full idea (It's a shame that the bakery closed).",
    patternPreview: 'formal reactions & spotlights',
    coverLeft: 'assets/grammar/ch-128-a.jpg',
    coverRight: 'assets/grammar/ch-128-b.jpg',
    searchTerms:
      "128 128 leading with it is a shame that... or to... formal reactions & spotlights 1. it is + noun phrase + that + full idea (it's a shame that the bakery closed). 2. lead with a to + verb or -ing phrase to spotlight the action (to navigate sh",
    colorKey: {
      aLabel: 'Lead-in frame',
      bLabel: 'Main idea / action',
    },
    points: [
      {
        number: 1,
        title: 'It is + reaction + that + full idea',
        explain:
          'Start with It is + a short reaction + that when you react warmly or formally to a full event.',
        image: {
          src: 'assets/grammar/ch-128-a.jpg',
          alt: 'Friends looking at a closed wooden shutter outside a small Tokyo ramen stall',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "It's a shame", tone: 'a', arrow: 'starts with It', align: 'right' },
              { text: ' that our favorite neighborhood ramen stall ' },
              { text: 'closed early', tone: 'b', arrow: 'full event', align: 'left' },
              { text: ' tonight.' },
            ],
          },
          {
            parts: [
              { text: 'It is a relief', tone: 'a', arrow: 'reaction frame', align: 'right' },
              { text: ' that the last Yamanote train ' },
              { text: 'is still running', tone: 'b', arrow: 'full idea', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Keep starter It + reaction + that + full sentence',
          headers: [
            { label: 'Reaction opener', tone: 'a' },
            { label: 'Linker' },
            { label: 'Full idea', tone: 'b' },
          ],
          rows: [
            [
              { text: "It's a shame", tone: 'a' },
              { text: 'that' },
              { text: 'the old bakery closed.', tone: 'b' },
            ],
            [
              { text: "It's a pity", tone: 'a' },
              { text: 'that' },
              { text: 'you missed the fireworks.', tone: 'b' },
            ],
            [
              { text: "It's a relief", tone: 'a' },
              { text: 'that' },
              { text: 'Ken found his IC card.', tone: 'b' },
            ],
            [
              { text: "It's a surprise", tone: 'a' },
              { text: 'that' },
              { text: 'Kyoto was so quiet today.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never drop starter "It" ("It\'s a pity...," never "Is a pity..."). In everyday chat, you can drop "that" ("It\'s a shame the shop closed"), while keeping "that" sounds slightly neater.',
        },
        moreExamples: [
          {
            parts: [
              { text: "It's a pity", tone: 'a' },
              { text: ' that the cherry blossoms ' },
              { text: 'fell so fast', tone: 'b' },
              { text: ' in the rain.' },
            ],
          },
          {
            parts: [
              { text: 'It is a real surprise', tone: 'a' },
              { text: ' that the airport bus ' },
              { text: 'arrived early', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "It's a miracle", tone: 'a' },
              { text: ' that we ' },
              { text: 'got four counter seats', tone: 'b' },
              { text: ' on a Friday night.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "It's a shame", tone: 'a' },
              { text: ' that the corner melon-pan shop ' },
              { text: 'sold out', tone: 'b' },
              { text: ' already.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I know! Still, ' },
              { text: "it's a relief", tone: 'a' },
              { text: ' that the matcha cafe next door ' },
              { text: 'is open', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Spotlighting the action with To... or -ing',
        explain:
          'Put To + plain verb (formal) or an -ing phrase (everyday) up front to spotlight the action itself.',
        image: {
          src: 'assets/grammar/ch-128-b.jpg',
          alt: 'Commuters looking up at colorful exit signs inside busy Shinjuku Station',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'To navigate', tone: 'b', arrow: 'formal spotlight', align: 'right' },
              { text: ' Shinjuku Station without a map ' },
              { text: 'takes', tone: 'a', arrow: 'singular verb', align: 'right' },
              { text: ' real practice.' },
            ],
          },
          {
            parts: [
              { text: 'Finding', tone: 'b', arrow: 'everyday -ing', align: 'right' },
              { text: ' a quiet seat on a Friday Shinkansen ' },
              { text: 'is', tone: 'a', arrow: 'singular verb', align: 'right' },
              { text: ' tough.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday speech, starting with -ing ("Finding a seat is tough") sounds warm and natural. Opening with "To..." ("To navigate Shinjuku takes practice") feels more formal, great for talks and articles.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'To book', tone: 'b' },
              { text: ' a popular Kyoto ryokan in November ' },
              { text: 'requires', tone: 'a' },
              { text: ' early planning.' },
            ],
          },
          {
            parts: [
              { text: 'Walking', tone: 'b' },
              { text: ' along the Meguro River at sunrise ' },
              { text: 'feels', tone: 'a' },
              { text: ' calm and fresh.' },
            ],
          },
          {
            parts: [
              { text: 'To keep', tone: 'b' },
              { text: ' every train right on time ' },
              { text: 'takes', tone: 'a' },
              { text: ' teamwork across the city.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Switching', tone: 'b' },
              { text: ' lines at Tokyo Station ' },
              { text: 'gets', tone: 'a' },
              { text: ' easier once you know the colors.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'True! ' },
              { text: 'To find', tone: 'b' },
              { text: ' the right exit on day one ' },
              { text: 'is', tone: 'a' },
              { text: ' always a puzzle.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Lead with It\'s a shame / relief / pity (that) + a full sentence to react to news.',
      'Open with -ing (everyday) or To + verb (formal) plus a singular verb to spotlight an action.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Leading with It is + reaction + that',
        instruction: 'Tap the correct opening frame.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'The old ramen stall shut its doors at seven.',
          before: '',
          options: ["It's a shame that", 'Is a shame that'],
          circled: "It's a shame that",
          after: 'it closed so early tonight.',
        },
        slashItems: [
          {
            id: '128-s1',
            speakerA: 'Did your phone survive the heavy rain?',
            before: 'Yes!',
            options: ["It's a relief that", 'Is a relief that', 'That is relief'],
            correct: "It's a relief that",
            after: 'my case kept it dry.',
          },
          {
            id: '128-s2',
            speakerA: 'Hana could not make it to the farewell dinner.',
            before: '',
            options: ["It's a pity that", 'Is a pity that', "It's pity what"],
            correct: "It's a pity that",
            after: 'her flight got pushed back.',
          },
          {
            id: '128-s3',
            speakerA: 'The cafe had open window seats at noon.',
            before: '',
            options: ["It's a surprise that", 'Is a surprise that', "It's surprise"],
            correct: "It's a surprise that",
            after: 'it was not packed today.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Spotlighting the action up front',
        instruction: 'Rewrite the front action with To... or -ing plus the singular verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'find a quiet cafe / take time',
          answer: 'Finding a quiet cafe takes time',
          after: 'in Shibuya on weekends.',
        },
        transformItems: [
          {
            id: '128-t1',
            before: '',
            cue: 'To navigate Shinjuku / take',
            accepted: ['To navigate Shinjuku takes', 'Navigating Shinjuku takes'],
            displayAnswer: 'To navigate Shinjuku takes',
            after: 'a little practice.',
          },
          {
            id: '128-t2',
            before: '',
            cue: 'wake up early / feel',
            accepted: ['Waking up early feels', 'To wake up early feels'],
            displayAnswer: 'Waking up early feels',
            after: 'great in Kyoto.',
          },
          {
            id: '128-t3',
            before: '',
            cue: 'It / a shame / the shop closed',
            accepted: [
              "It's a shame that the shop closed",
              'It is a shame that the shop closed',
              "It's a shame the shop closed",
              'It is a shame the shop closed',
            ],
            displayAnswer: "It's a shame that the shop closed",
            after: 'before we got there.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '128-own',
      cue: "React to a small surprise or disappointment with It's a shame / relief / pity that..., or lead with To... / -ing.",
      example: "It's a shame that our favorite bakery closed before we arrived.",
      placeholder: "e.g. It's a relief that the train is still running tonight.",
      checkRule: {
        groups: [
          [
            "\\bit('s| is)\\s+a\\s+(shame|pity|relief|surprise|miracle|wonder)\\s+(that\\s+)?\\w+",
            '^to\\s+[a-z]+\\b.+\\b(is|takes|requires|feels|helps|means)\\b',
            '^[a-z]+ing\\b.+\\b(is|takes|requires|feels|helps|means)\\b',
          ],
        ],
        minWords: 5,
        hint: "Start with It's a shame / relief / pity that..., or open with an action like Finding... takes...",
        success: 'Clean lead-in! Putting the reaction or action first makes your point land right away.',
      },
    },
  },

  /* =====================================================================
   * 129. What had been happening before that moment
   * ===================================================================== */
  {
    id: '129',
    number: 129,
    sectionId: 9,
    stage: 4,
    title: 'What had been happening before that moment',
    subtitle:
      'had been + -ing measures how long an activity ran before a past turning point (had been waiting 40 minutes).',
    patternPreview: 'had been -ing vs. had done',
    coverLeft: 'assets/grammar/ch-129-a.jpg',
    coverRight: 'assets/grammar/ch-129-b.jpg',
    searchTerms:
      '129 129 what had been happening before that moment had been -ing vs. had done 1. had been + -ing measures how long an activity ran before a past turning point (had been waiting 40 minutes). 2. explain a past visible clue (her shoes were s',
    colorKey: {
      aLabel: 'Earlier ongoing run',
      bLabel: 'Past turning point / total',
    },
    points: [
      {
        number: 1,
        title: 'had been + -ing for how long before a past moment',
        explain:
          'Use had been + -ing to measure how long an action ran before a later past moment.',
        image: {
          src: 'assets/grammar/ch-129-a.jpg',
          alt: 'Yuki rehearsing a pitch deck at a Tokyo office desk as the lights flicker',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'had been rehearsing', tone: 'a', arrow: 'running before', align: 'right' },
              { text: ' her pitch for hours when the office lights ' },
              { text: 'flickered', tone: 'b', arrow: 'turning point', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'had been waiting', tone: 'a', arrow: '40-minute stretch', align: 'right' },
              { text: ' at the bus stop for 40 minutes before the shuttle ' },
              { text: 'arrived', tone: 'b', arrow: 'past moment', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Same helper had been + -ing for every person',
          headers: [
            { label: 'Person' },
            { label: 'Earlier stretch', tone: 'a' },
            { label: 'Past turning point', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Yuki' },
              { text: 'had been rehearsing for hours', tone: 'a' },
              { text: 'when the lights flickered.', tone: 'b' },
            ],
            [
              { text: 'We' },
              { text: 'had been standing since noon', tone: 'a' },
              { text: 'when the ramen shop opened.', tone: 'b' },
            ],
            [
              { text: 'Ken' },
              { text: 'had been living in Osaka', tone: 'a' },
              { text: 'before he moved to Tokyo.', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hana ' },
              { text: 'had been studying', tone: 'a' },
              { text: ' for three hours before she finally ' },
              { text: 'took', tone: 'b' },
              { text: ' a tea break.' },
            ],
          },
          {
            parts: [
              { text: 'The train ' },
              { text: 'had been running', tone: 'a' },
              { text: ' smoothly until a heavy gust ' },
              { text: 'hit', tone: 'b' },
              { text: ' the bridge.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'had been working', tone: 'a' },
              { text: ' at the Kyoto cafe for two years when he ' },
              { text: 'opened', tone: 'b' },
              { text: ' his own.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How long ' },
              { text: 'had', tone: 'a' },
              { text: ' you ' },
              { text: 'been waiting', tone: 'a' },
              { text: ' before the express finally ' },
              { text: 'came', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'had been standing', tone: 'a' },
              { text: ' on Platform 4 for nearly half an hour!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Explaining a visible clue in the past',
        explain:
          'Use had been + -ing to explain why someone looked tired, wet, or messy at a past moment.',
        image: {
          src: 'assets/grammar/ch-129-b.jpg',
          alt: 'Aoi stepping into a warm cafe with soaked shoes after walking in the rain',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "Aoi's shoes " },
              { text: 'were soaked', tone: 'b', arrow: 'visible clue', align: 'right' },
              { text: ' because she ' },
              { text: 'had been walking', tone: 'a', arrow: 'earlier cause', align: 'left' },
              { text: ' in the rain.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'looked exhausted', tone: 'b', arrow: 'past sign', align: 'right' },
              { text: ' since he ' },
              { text: 'had been coding', tone: 'a', arrow: 'long effort', align: 'left' },
              { text: ' since sunrise.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The kitchen ' },
              { text: 'smelled', tone: 'b' },
              { text: ' like garlic because Taro ' },
              { text: 'had been cooking', tone: 'a' },
              { text: ' gyoza.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: 'was out of breath', tone: 'b' },
              { text: ' because she ' },
              { text: 'had been running', tone: 'a' },
              { text: ' to catch the 8:05 train.' },
            ],
          },
          {
            parts: [
              { text: 'The streets ' },
              { text: 'were shiny', tone: 'b' },
              { text: ' at dawn because it ' },
              { text: 'had been raining', tone: 'a' },
              { text: ' all night.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why ' },
              { text: 'were', tone: 'b' },
              { text: ' your hands covered in flour yesterday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'had been kneading', tone: 'a' },
              { text: ' udon dough all afternoon for dinner.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'had been -ing (ongoing) vs. had done (finished count)',
        explain:
          'Use had been + -ing for duration or effort, and switch to had + third form for finished counts.',
        heroes: [
          {
            parts: [
              { text: 'Sora ' },
              { text: 'had been replying', tone: 'a', arrow: 'ongoing effort', align: 'right' },
              { text: ' all morning and ' },
              { text: 'had answered', tone: 'b', arrow: 'finished count', align: 'left' },
              { text: ' 30 emails by noon.' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: 'had been baking', tone: 'a', arrow: 'long process', align: 'right' },
              { text: ' since six, so she ' },
              { text: 'had packed', tone: 'b', arrow: 'exact total', align: 'left' },
              { text: ' four gift boxes.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use had been -ing for how long or a visible cause, but switch to had + third form the moment you give a finished total (30 emails, four boxes, three cups).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'had been walking', tone: 'a' },
              { text: ' for two hours and ' },
              { text: 'had visited', tone: 'b' },
              { text: ' four Kyoto shrines.' },
            ],
          },
          {
            parts: [
              { text: 'By 5 PM, Haruka ' },
              { text: 'had been editing', tone: 'a' },
              { text: ' all day and ' },
              { text: 'had finished', tone: 'b' },
              { text: ' twelve slides.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'had been talking', tone: 'a' },
              { text: ' for hours and ' },
              { text: 'had ordered', tone: 'b' },
              { text: ' three pots of tea.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'You looked worn out when I got to the Tokyo office at noon.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'had been answering', tone: 'a' },
              { text: ' messages since eight and ' },
              { text: 'had sent', tone: 'b' },
              { text: ' 30 replies!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use had been + -ing to show how long an activity ran before a past turning point.',
      'Use had been + -ing to explain a past clue (Her shoes were soaked because she had been walking).',
      'Switch from had been -ing to had + third form when you name a finished count (had answered 30 emails).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Measuring how long before a past moment',
        instruction: 'Tap the best verb form for the earlier ongoing stretch.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did the express bus finally show up?',
          before: 'Yes, we',
          options: ['had been waiting', 'have been waiting'],
          circled: 'had been waiting',
          after: 'for 40 minutes when it arrived.',
        },
        slashItems: [
          {
            id: '129-s1',
            speakerA: 'Why did Yuki pause her practice?',
            before: 'She',
            options: ['had been rehearsing', 'has been rehearsing', 'rehearses'],
            correct: 'had been rehearsing',
            after: 'for hours when the office lights flickered.',
          },
          {
            id: '129-s2',
            speakerA: 'When did Ren move back to Tokyo?',
            before: 'He',
            options: ['had been living', 'was live', 'has been living'],
            correct: 'had been living',
            after: 'in Sapporo for three years before he moved.',
          },
          {
            id: '129-s3',
            speakerA: 'Was the ramen line slow yesterday?',
            before: 'Super slow. We',
            options: ['had been standing', 'are standing', 'stood'],
            correct: 'had been standing',
            after: 'outside for 35 minutes when our seats opened.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Explaining a past visible clue',
        instruction: 'Type had been + -ing to explain the past clue.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "Aoi's shoes were soaked because she",
          cue: 'walk',
          answer: 'had been walking',
          after: 'in the rain.',
        },
        transformItems: [
          {
            id: '129-t1',
            before: 'Ken looked sleepy because he',
            cue: 'study',
            accepted: ['had been studying', "'d been studying"],
            displayAnswer: 'had been studying',
            after: 'for the exam all night.',
          },
          {
            id: '129-t2',
            before: 'The cafe smelled wonderful because they',
            cue: 'roast',
            accepted: ['had been roasting', "'d been roasting"],
            displayAnswer: 'had been roasting',
            after: 'fresh beans all morning.',
          },
          {
            id: '129-t3',
            before: 'Mina was out of breath because she',
            cue: 'run',
            accepted: ['had been running', "'d been running"],
            displayAnswer: 'had been running',
            after: 'up the station stairs.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Ongoing effort vs. finished total',
        instruction: 'Tap had been -ing for duration, or had + third form for a finished count.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did Sora finish her inbox before lunch?',
          before: 'Yes, she',
          options: ['had answered', 'had been answering'],
          circled: 'had answered',
          after: '30 emails by noon.',
        },
        slashItems: [
          {
            id: '129-s4',
            speakerA: 'How many temples did you see in Kyoto by three?',
            before: "By three o'clock, we",
            options: ['had visited', 'had been visiting'],
            correct: 'had visited',
            after: 'four temples already.',
          },
          {
            id: '129-s5',
            speakerA: 'How long did Maya bake before the guests came?',
            before: 'She',
            options: ['had been baking', 'had baked'],
            correct: 'had been baking',
            after: 'for three hours straight.',
          },
          {
            id: '129-s6',
            speakerA: 'Did Haruka finish the slides before the call?',
            before: 'Yes, she',
            options: ['had checked', 'had been checking'],
            correct: 'had checked',
            after: 'every single chart twice.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '129-own',
      cue: 'Write one past story line with had been + -ing showing how long something ran or why something looked a certain way.',
      example: 'I had been waiting for 20 minutes when the express train finally arrived.',
      placeholder: 'e.g. My shoes were wet because I had been walking in the rain.',
      checkRule: {
        groups: [
          ["\\b(had|'d)\\s+been\\s+[a-z]+ing\\b"],
          ['\\b(when|before|until|because|since|for)\\b'],
        ],
        minWords: 6,
        hint: 'Use had been + an -ing verb together with when, before, because, or for.',
        success: 'Great past timeline! Listeners can picture both the earlier stretch and the turning point.',
      },
    },
  },

  /* =====================================================================
   * 130. Firm advice and real warnings
   * ===================================================================== */
  {
    id: '130',
    number: 130,
    sectionId: 9,
    stage: 4,
    title: 'Firm advice and real warnings',
    subtitle: 'Step up strength: ought to (thoughtful advice) vs. must (warm urgent recommendation).',
    patternPreview: 'ought to, had better ... or, must',
    coverLeft: 'assets/grammar/ch-130-a.jpg',
    coverRight: 'assets/grammar/ch-130-b.jpg',
    searchTerms:
      '130 130 firm advice and real warnings ought to, had better ... or, must 1. step up strength: ought to (thoughtful advice) vs. must (warm urgent recommendation). 2. use had better (+ or...) for warnings where ignoring it causes real ',
    colorKey: {
      aLabel: 'Advice / warning word',
      bLabel: 'Plain action / consequence',
    },
    points: [
      {
        number: 1,
        title: 'ought to (thoughtful) vs. must (warm urgent tip)',
        explain:
          'Use ought to for thoughtful advice, and use must for a warm, excited recommendation to a friend.',
        image: {
          src: 'assets/grammar/ch-130-a.jpg',
          alt: 'Friends sharing roasted green tea cake at a warm Kyoto cafe table',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'You ' },
              { text: 'ought to', tone: 'a', arrow: 'thoughtful advice', align: 'right' },
              { text: ' ' },
              { text: 'book', tone: 'b', arrow: 'plain verb', pos: 'top', align: 'center' },
              { text: ' your Kyoto hotel early during cherry blossom week.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: 'must', tone: 'a', arrow: 'warm excited tip', align: 'right' },
              { text: ' ' },
              { text: 'try', tone: 'b', arrow: 'no "to" here', pos: 'top', align: 'center' },
              { text: ' the roasted matcha parfait at that Uji tea house!' },
            ],
          },
        ],
        build: {
          caption: 'Stepping up advice from gentle to real warning',
          headers: [
            { label: 'Helper', tone: 'a' },
            { label: 'Example' },
            { label: 'Feel' },
          ],
          rows: [
            [
              { text: 'ought to', tone: 'a' },
              { text: 'You ought to rest before the flight.' },
              { text: 'thoughtful, sensible' },
            ],
            [
              { text: 'must', tone: 'a' },
              { text: 'You must try this curry bread!' },
              { text: 'warm, enthusiastic' },
            ],
            [
              { text: "had better ('d better)", tone: 'a' },
              { text: "You'd better leave now, or you'll miss it." },
              { text: 'real trouble if ignored' },
            ],
            [
              { text: 'had better not', tone: 'a' },
              { text: "You'd better not forget your IC card." },
              { text: 'firm stop warning' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday chat, "should" is far more common than "ought to." Save "ought to" for calm, thoughtful advice, and use warm "You must try..." for excited recommendations.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'ought to', tone: 'a' },
              { text: ' ' },
              { text: 'check', tone: 'b' },
              { text: ' the typhoon forecast before booking the ferry.' },
            ],
          },
          {
            parts: [
              { text: 'If you visit Sapporo, you ' },
              { text: 'must', tone: 'a' },
              { text: ' ' },
              { text: 'eat', tone: 'b' },
              { text: ' fresh soup curry.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'ought to', tone: 'a' },
              { text: ' ' },
              { text: 'back up', tone: 'b' },
              { text: ' his presentation before the Tokyo meeting.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'We are heading to Kanazawa for the weekend!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Oh, you ' },
              { text: 'must', tone: 'a' },
              { text: ' ' },
              { text: 'visit', tone: 'b' },
              { text: ' the morning seafood market, and you ' },
              { text: 'ought to', tone: 'a' },
              { text: ' ' },
              { text: 'pack', tone: 'b' },
              { text: ' an umbrella.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'had better (+ or...) for real warnings',
        explain:
          "Use had better (usually shortened to 'd better) when ignoring the advice causes real trouble soon.",
        image: {
          src: 'assets/grammar/ch-130-b.jpg',
          alt: 'Two coworkers hurrying toward a Yamanote Line gate as the station clock nears midnight',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'You' },
              { text: "'d better", tone: 'a', arrow: 'real warning', align: 'right' },
              { text: ' leave now, ' },
              { text: 'or', tone: 'b', arrow: 'links trouble', align: 'left' },
              { text: " you'll miss the last Yamanote train." },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'had better', tone: 'a', arrow: 'urgent move', align: 'right' },
              { text: ' charge our Suica cards ' },
              { text: 'before', tone: 'b', arrow: 'tight timing', align: 'left' },
              { text: ' the evening rush hits.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Even though it uses "had," "had better" is about right now, and it carries a warning! Never use it for polite hospitality ("You must try this cake," not "You\'d better try this cake").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We' },
              { text: "'d better", tone: 'a' },
              { text: ' grab a bench now, ' },
              { text: 'or', tone: 'b' },
              { text: ' all the spots will be taken.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'had better', tone: 'a' },
              { text: ' send the receipt today, ' },
              { text: 'or', tone: 'b' },
              { text: ' accounting will delay the refund.' },
            ],
          },
          {
            parts: [
              { text: 'I' },
              { text: "'d better", tone: 'a' },
              { text: ' close the balcony window before the storm reaches Shibuya.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "It's already 11:45! We" },
              { text: "'d better", tone: 'a' },
              { text: ' head to the station now, ' },
              { text: 'or', tone: 'b' },
              { text: " we'll pay for a cab." },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "Good call! Let's settle the bill right away." },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Negative warnings with had better not',
        explain:
          'Put not right after better to warn someone away from a risky move. Never add to.',
        heroes: [
          {
            parts: [
              { text: 'You' },
              { text: "'d better not", tone: 'a', arrow: 'not after better', align: 'right' },
              { text: ' ' },
              { text: 'forget', tone: 'b', arrow: 'no "to" here', pos: 'top', align: 'center' },
              { text: ' your passport at the Haneda check-in.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'had better not', tone: 'a', arrow: 'firm warning', align: 'right' },
              { text: ' ' },
              { text: 'miss', tone: 'b', arrow: 'plain verb', pos: 'top', align: 'center' },
              { text: ' the 8:10 Shinkansen to Nagoya.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'We' },
              { text: "'d better not", tone: 'a' },
              { text: ' ' },
              { text: 'skip', tone: 'b' },
              { text: ' lunch before a four-hour workshop.' },
            ],
          },
          {
            parts: [
              { text: 'You' },
              { text: "'d better not", tone: 'a' },
              { text: ' ' },
              { text: 'leave', tone: 'b' },
              { text: ' your umbrella outside without a name tag.' },
            ],
          },
          {
            parts: [
              { text: 'I' },
              { text: "'d better not", tone: 'a' },
              { text: ' ' },
              { text: 'drink', tone: 'b' },
              { text: ' espresso at nine, or I will stay awake all night.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should I wear canvas sneakers for the Mount Takao hike?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'You' },
              { text: "'d better not", tone: 'a' },
              { text: ' ' },
              { text: 'wear', tone: 'b' },
              { text: ' thin shoes; the trail is muddy after last night.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use ought to for thoughtful advice and must for warm, excited tips to friends (You must try this!).',
      'Use \'d better (+ or...) for real warnings when ignoring advice brings trouble soon.',
      'Make negative warnings with had better not + plain verb, with no "to" (You\'d better not forget).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choosing ought to, must, or had better',
        instruction: 'Tap the helper that fits the tone.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'I made fresh matcha cheesecake for you!',
          before: 'Welcome in! You',
          options: ['must', 'had better'],
          circled: 'must',
          after: 'try a slice while it is chilled.',
        },
        slashItems: [
          {
            id: '130-s1',
            speakerA: 'We are planning a quick autumn trip to Kyoto.',
            before: 'You',
            options: ['ought to', 'had better not', 'ought'],
            correct: 'ought to',
            after: 'reserve your train seats a few weeks ahead.',
          },
          {
            id: '130-s2',
            speakerA: 'Have you tried the new ramen alley in Tokyo Station?',
            before: 'Yes! You',
            options: ['must', 'had better', 'ought'],
            correct: 'must',
            after: 'try the yuzu shio bowl next time you go!',
          },
          {
            id: '130-s3',
            speakerA: 'The last bus leaves in four minutes!',
            before: 'We',
            options: ["'d better", 'must not', 'ought'],
            correct: "'d better",
            after: 'hurry, or we will have to walk home.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Turning urgent situations into had better warnings',
        instruction: "Complete the warning using 'd better + plain verb.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'You',
          cue: 'leave now',
          answer: "'d better leave now",
          after: ', or you will miss the last train.',
        },
        transformItems: [
          {
            id: '130-t1',
            before: 'We',
            cue: 'grab an umbrella',
            accepted: ["'d better grab an umbrella", 'had better grab an umbrella'],
            displayAnswer: "'d better grab an umbrella",
            after: ', or we will get soaked.',
          },
          {
            id: '130-t2',
            before: 'Ken',
            cue: 'charge his phone',
            accepted: ["'d better charge his phone", 'had better charge his phone'],
            displayAnswer: "'d better charge his phone",
            after: 'before boarding the Shinkansen.',
          },
          {
            id: '130-t3',
            before: 'I',
            cue: 'save this file',
            accepted: ["'d better save this file", 'had better save this file'],
            displayAnswer: "'d better save this file",
            after: 'before the laptop battery dies.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Negative warnings with had better not',
        instruction: 'Tap the natural negative warning.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'The sidewalk is icy this morning.',
          before: 'You',
          options: ["'d better not run", "'d better not to run"],
          circled: "'d better not run",
          after: 'down the station steps.',
        },
        slashItems: [
          {
            id: '130-s4',
            speakerA: 'Our flight boards at seven sharp.',
            before: 'We',
            options: ["'d better not oversleep", "hadn't better oversleep", "'d better not to oversleep"],
            correct: "'d better not oversleep",
            after: 'tomorrow morning.',
          },
          {
            id: '130-s5',
            speakerA: 'That ceramic mug is super hot.',
            before: 'You',
            options: ["'d better not touch", "'d better don't touch", "'d better not to touch"],
            correct: "'d better not touch",
            after: 'the bottom without a coaster.',
          },
          {
            id: '130-s6',
            speakerA: 'Did you check the locker closing time?',
            before: 'Yes, we',
            options: ["'d better not stay", "'d better not to stay", "didn't better stay"],
            correct: "'d better not stay",
            after: 'past midnight, or it locks until six.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '130-own',
      cue: "Write a real warning using 'd better (not) or thoughtful advice using ought to / must.",
      example: "You'd better pack an umbrella today, or you'll get soaked on your walk home.",
      placeholder: "e.g. We'd better leave early, or we'll miss the last train.",
      checkRule: {
        groups: [
          ["\\b(had|'d)\\s+better(\\s+not)?\\s+[a-z]+\\b", '\\bought\\s+to\\s+[a-z]+\\b', '\\bmust\\s+[a-z]+\\b'],
        ],
        minWords: 5,
        hint: "Use 'd better (not) + plain verb, ought to + plain verb, or must + plain verb.",
        success: 'Spot-on tone! Notice how plain the verb stays right after better or must.',
      },
    },
  },

  /* =====================================================================
   * 131. Measured forecasts
   * ===================================================================== */
  {
    id: '131',
    number: 131,
    sectionId: 9,
    stage: 4,
    title: 'Measured forecasts',
    subtitle: 'Express smooth, professional likelihood with be likely to and be unlikely to.',
    patternPreview: 'be likely to, unlikely to, bound to',
    coverLeft: 'assets/grammar/ch-131-a.jpg',
    coverRight: 'assets/grammar/ch-131-b.jpg',
    searchTerms:
      '131 131 measured forecasts be likely to, unlikely to, bound to 1. express smooth, professional likelihood with be likely to and be unlikely to. 2. signal near-inevitable results with be bound to (the station is bound to be ',
    colorKey: {
      aLabel: 'Forecast phrase',
      bLabel: 'to + plain action',
    },
    points: [
      {
        number: 1,
        title: 'Smooth likelihood with be likely to / be unlikely to',
        explain:
          'Use be likely to for a smooth, realistic "probably," and be unlikely to for "probably not."',
        image: {
          src: 'assets/grammar/ch-131-a.jpg',
          alt: 'Designers reviewing a clean office opening schedule on a Tokyo startup whiteboard',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The new startup office ' },
              { text: 'is unlikely', tone: 'a', arrow: 'probably not', align: 'right' },
              { text: ' ' },
              { text: 'to open', tone: 'b', arrow: 'keep "to"', pos: 'top', align: 'center' },
              { text: ' before Monday morning.' },
            ],
          },
          {
            parts: [
              { text: 'Light rain ' },
              { text: 'is likely', tone: 'a', arrow: 'good chance', align: 'right' },
              { text: ' ' },
              { text: 'to start', tone: 'b', arrow: 'to + plain', pos: 'top', align: 'center' },
              { text: ' during the evening commute.' },
            ],
          },
        ],
        build: {
          caption: 'Always keep be + forecast word + to + plain verb',
          headers: [
            { label: 'Subject + be' },
            { label: 'Forecast', tone: 'a' },
            { label: 'to + plain verb', tone: 'b' },
          ],
          rows: [
            [
              { text: 'The cafe is' },
              { text: 'likely', tone: 'a' },
              { text: 'to stay open late.', tone: 'b' },
            ],
            [
              { text: 'Flights are' },
              { text: 'unlikely', tone: 'a' },
              { text: 'to be delayed today.', tone: 'b' },
            ],
            [
              { text: 'Shibuya is' },
              { text: 'bound', tone: 'a' },
              { text: 'to be packed Friday.', tone: 'b' },
            ],
            [
              { text: 'Sales are' },
              { text: 'expected', tone: 'a' },
              { text: 'to grow in spring.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Always keep both "be" and "to" in the frame. Say "It is likely to rain tonight," never "It likely will rain" or "It likely rains."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hotel prices in Kyoto ' },
              { text: 'are likely', tone: 'a' },
              { text: ' ' },
              { text: 'to jump', tone: 'b' },
              { text: ' during autumn foliage season.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'is unlikely', tone: 'a' },
              { text: ' ' },
              { text: 'to finish', tone: 'b' },
              { text: ' the report before seven.' },
            ],
          },
          {
            parts: [
              { text: 'This narrow alley ' },
              { text: 'is unlikely', tone: 'a' },
              { text: ' ' },
              { text: 'to have', tone: 'b' },
              { text: ' open parking.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is the new Osaka office ready for Monday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Honestly, it ' },
              { text: 'is unlikely', tone: 'a' },
              { text: ' ' },
              { text: 'to open', tone: 'b' },
              { text: ' until Wednesday afternoon.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Near-certain results with be bound to',
        explain:
          'Use be bound to when a future outcome feels almost 100% certain from everyday experience.',
        image: {
          src: 'assets/grammar/ch-131-b.jpg',
          alt: 'Bright neon signs and lively Friday evening crowds crossing Shibuya Scramble',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Shibuya ' },
              { text: 'is bound', tone: 'a', arrow: 'almost certain', align: 'right' },
              { text: ' ' },
              { text: 'to be', tone: 'b', arrow: 'to + plain', pos: 'top', align: 'center' },
              { text: ' packed on Friday night.' },
            ],
          },
          {
            parts: [
              { text: 'That popular bakery ' },
              { text: 'is bound', tone: 'a', arrow: 'sure to happen', align: 'right' },
              { text: ' ' },
              { text: 'to sell out', tone: 'b', arrow: 'plain verb', pos: 'top', align: 'center' },
              { text: ' before noon.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'If you forget your umbrella in June, it ' },
              { text: 'is bound', tone: 'a' },
              { text: ' ' },
              { text: 'to pour', tone: 'b' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: 'Your parents ' },
              { text: 'are bound', tone: 'a' },
              { text: ' ' },
              { text: 'to love', tone: 'b' },
              { text: ' the quiet ryokan in Hakone.' },
            ],
          },
          {
            parts: [
              { text: 'Leaving at 5:30, we ' },
              { text: 'are bound', tone: 'a' },
              { text: ' ' },
              { text: 'to hit', tone: 'b' },
              { text: ' rush hour on the Yamanote Line.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should we reserve a table for Friday in Shibuya?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Definitely! Every izakaya ' },
              { text: 'is bound', tone: 'a' },
              { text: ' ' },
              { text: 'to be', tone: 'b' },
              { text: ' full after seven.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Official updates with be expected to',
        explain:
          'Use be expected to in office updates, weather news, and train notices when reports point to a result.',
        heroes: [
          {
            parts: [
              { text: 'The typhoon ' },
              { text: 'is expected', tone: 'a', arrow: 'official report', align: 'right' },
              { text: ' ' },
              { text: 'to pass', tone: 'b', arrow: 'to + plain', pos: 'top', align: 'center' },
              { text: ' south of Osaka by midnight.' },
            ],
          },
          {
            parts: [
              { text: 'Shinkansen bookings ' },
              { text: 'are expected', tone: 'a', arrow: 'plural match', align: 'right' },
              { text: ' ' },
              { text: 'to peak', tone: 'b', arrow: 'plain verb', pos: 'top', align: 'center' },
              { text: ' on Saturday morning.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The new subway exit ' },
              { text: 'is expected', tone: 'a' },
              { text: ' ' },
              { text: 'to open', tone: 'b' },
              { text: ' early next spring.' },
            ],
          },
          {
            parts: [
              { text: 'Cherry blossoms in Tokyo ' },
              { text: 'are expected', tone: 'a' },
              { text: ' ' },
              { text: 'to bloom', tone: 'b' },
              { text: ' a week early.' },
            ],
          },
          {
            parts: [
              { text: 'Our Seattle client ' },
              { text: 'is expected', tone: 'a' },
              { text: ' ' },
              { text: 'to join', tone: 'b' },
              { text: ' the call at ten.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'When is the station renovation wrapping up?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The west wing ' },
              { text: 'is expected', tone: 'a' },
              { text: ' ' },
              { text: 'to reopen', tone: 'b' },
              { text: ' on May 1.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use be likely to (probably) and be unlikely to (probably not), always keeping both be and to.',
      'Use be bound to when a future outcome feels almost 100% certain (Shibuya is bound to be packed).',
      'Use be expected to for official forecasts, schedules, and work updates (Rain is expected to pass by midnight).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'be likely to and be unlikely to',
        instruction: 'Tap the clean forecast phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Will the new Tokyo office open Monday?',
          before: 'No, it',
          options: ['is unlikely to open', 'unlikely will open'],
          circled: 'is unlikely to open',
          after: 'until mid-week.',
        },
        slashItems: [
          {
            id: '131-s1',
            speakerA: 'Should I pack a coat for Hokkaido?',
            before: 'Yes, it',
            options: ['is likely to snow', 'likely will snow', 'is likely snowing'],
            correct: 'is likely to snow',
            after: 'later tonight.',
          },
          {
            id: '131-s2',
            speakerA: 'Will the morning express be late?',
            before: 'The tracks are clear, so it',
            options: ['is unlikely to be', 'unlikely is to be', 'is unlikely being'],
            correct: 'is unlikely to be',
            after: 'delayed today.',
          },
          {
            id: '131-s3',
            speakerA: 'Are the outdoor seats open?',
            before: 'With this wind, they',
            options: ['are likely to close', 'likely to close', 'are likely closing'],
            correct: 'are likely to close',
            after: 'the patio soon.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Near-certain results with be bound to',
        instruction: 'Complete the forecast using is/are bound to + plain verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Shibuya',
          cue: 'bound / be',
          answer: 'is bound to be',
          after: 'crowded on Friday night.',
        },
        transformItems: [
          {
            id: '131-t1',
            before: 'That alley ramen shop',
            cue: 'bound / have',
            accepted: ['is bound to have', "'s bound to have"],
            displayAnswer: 'is bound to have',
            after: 'a line at noon.',
          },
          {
            id: '131-t2',
            before: 'The cherry blossom spots',
            cue: 'bound / get',
            accepted: ['are bound to get', "'re bound to get"],
            displayAnswer: 'are bound to get',
            after: 'busy this weekend.',
          },
          {
            id: '131-t3',
            before: 'Maya',
            cue: 'bound / love',
            accepted: ['is bound to love', "'s bound to love"],
            displayAnswer: 'is bound to love',
            after: 'the quiet Kyoto tea house.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'News and office updates with be expected to',
        instruction: 'Tap the best match for each forecast update.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Any news on the afternoon storm?',
          before: 'The rain',
          options: ['is expected to clear', 'expected to clear'],
          circled: 'is expected to clear',
          after: 'before six.',
        },
        slashItems: [
          {
            id: '131-s4',
            speakerA: 'How busy will Narita Airport be this week?',
            before: 'Holiday crowds',
            options: ['are expected to peak', 'is expected to peak', 'expected to peak'],
            correct: 'are expected to peak',
            after: 'on Friday evening.',
          },
          {
            id: '131-s5',
            speakerA: 'When does the new software update ship?',
            before: 'The Tokyo team',
            options: ['is expected to launch', 'expected to launch', 'are expect to launch'],
            correct: 'is expected to launch',
            after: 'it before noon.',
          },
          {
            id: '131-s6',
            speakerA: 'Will ticket prices drop in July?',
            before: 'No, summer fares',
            options: ['are unlikely to drop', 'unlikely will drop', 'is unlikely to drop'],
            correct: 'are unlikely to drop',
            after: 'during festival season.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '131-own',
      cue: 'Make one smooth forecast about weather, crowds, or work using is/are likely to, unlikely to, bound to, or expected to.',
      example: 'Shinjuku Station is bound to be crowded during the Friday evening rush.',
      placeholder: 'e.g. It is likely to rain before we get home tonight.',
      checkRule: {
        groups: [
          ["\\b(is|are|am|'s|'re|'m)\\s+(likely|unlikely|bound|expected)\\s+to\\s+[a-z]+\\b"],
        ],
        minWords: 5,
        hint: 'Keep be + likely / unlikely / bound / expected + to + plain verb together.',
        success: 'Smooth, confident forecast! Keeping be + to locked in makes it sound natural.',
      },
    },
  },

  /* =====================================================================
   * 132. Connecting and organizing ideas: casual vs. formal
   * ===================================================================== */
  {
    id: '132',
    number: 132,
    sectionId: 9,
    stage: 4,
    title: 'Connecting and organizing ideas: casual vs. formal',
    subtitle:
      'Match job and tone: contrast (though / still vs. however), result (so vs. therefore / consequently).',
    patternPreview: 'however, therefore, in addition',
    coverLeft: 'assets/grammar/ch-132-a.jpg',
    coverRight: 'assets/grammar/ch-132-b.jpg',
    searchTerms:
      '132 132 connecting and organizing ideas: casual vs. formal however, therefore, in addition 1. match job and tone: contrast (though / still vs. however), result (so vs. therefore / consequently), adding (plus vs. in addition). 2. guide talks and emails',
    colorKey: {
      aLabel: 'Casual speech',
      bLabel: 'Polished writing / talks',
    },
    points: [
      {
        number: 1,
        title: 'Matching job and tone: contrast, result, and adding',
        explain:
          'Use though, so, and plus in casual chats; switch to however, therefore, and in addition in emails.',
        image: {
          src: 'assets/grammar/ch-132-a.jpg',
          alt: 'A startup founder writing a clean weekend sales update on a laptop in a cafe',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The rain slowed foot traffic; ' },
              { text: 'however,', tone: 'b', arrow: 'formal contrast', align: 'left' },
              { text: ' online orders stayed strong all weekend.' },
            ],
          },
          {
            parts: [
              { text: 'Our office sits right by the station; ' },
              { text: 'therefore,', tone: 'b', arrow: 'formal result', align: 'left' },
              { text: ' most staff commute by train.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the linker that fits both the job and the room',
          headers: [
            { label: 'Job' },
            { label: 'Casual chat', tone: 'a' },
            { label: 'Polished email / talk', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Contrast' },
              { text: 'though / still / but', tone: 'a' },
              { text: 'however / nevertheless', tone: 'b' },
            ],
            [
              { text: 'Result' },
              { text: 'so', tone: 'a' },
              { text: 'therefore / consequently', tone: 'b' },
            ],
            [
              { text: 'Adding' },
              { text: 'plus / also', tone: 'a' },
              { text: 'in addition / furthermore', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never stick "however" between two full sentences with only a comma. Start a new sentence ("...slowed. However, orders...") or use a semicolon ("...slowed; however, orders...").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The Kyoto cafe is tiny; ' },
              { text: 'in addition,', tone: 'b' },
              { text: ' it closes early on Wednesdays.' },
            ],
          },
          {
            parts: [
              { text: 'The ferry stopped for the wind; ' },
              { text: 'consequently,', tone: 'b' },
              { text: ' we took the coastal train instead.' },
            ],
          },
          {
            parts: [
              { text: 'The lunch bento is cheap, ' },
              { text: 'plus', tone: 'a' },
              { text: ' it comes with warm miso soup.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did the heavy rain hurt weekend cafe sales?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Walk-ins dipped; ' },
              { text: 'however,', tone: 'b' },
              { text: ' delivery orders jumped 20 percent.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Guiding listeners in talks and emails',
        explain:
          'Use signposts like First of all, For instance, and In short so readers and listeners follow effortlessly.',
        image: {
          src: 'assets/grammar/ch-132-b.jpg',
          alt: 'Haruka presenting clearly to teammates around a bright wooden table in Tokyo',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'First of all,', tone: 'b', arrow: 'opens points', align: 'right' },
              { text: ' our Osaka shop grew fast; ' },
              { text: 'for instance,', tone: 'b', arrow: 'gives example', align: 'left' },
              { text: ' iced matcha sales doubled.' },
            ],
          },
          {
            parts: [
              { text: 'In short,', tone: 'b', arrow: 'wraps up', align: 'right' },
              { text: ' the new Shinjuku schedule saves every commuter ten minutes.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'For instance,', tone: 'b' },
              { text: ' tapping an IC card works on both trains and convenience store counters.' },
            ],
          },
          {
            parts: [
              { text: 'First of all,', tone: 'b' },
              { text: ' thank you for hosting our team in Yokohama today.' },
            ],
          },
          {
            parts: [
              { text: 'In short,', tone: 'b' },
              { text: ' we should keep the simpler layout and launch on Friday.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can you sum up the client feedback in one line?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'In short,', tone: 'b' },
              { text: ' they love the clean design and want faster search.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Clean placement for casual still and though',
        explain:
          'Open a friendly contrast with Still, and tuck casual though right at the end of a spoken line.',
        heroes: [
          {
            parts: [
              { text: 'The ramen line was long. ' },
              { text: 'Still,', tone: 'a', arrow: 'casual contrast', align: 'left' },
              { text: ' the yuzu broth was totally worth it.' },
            ],
          },
          {
            parts: [
              { text: 'The hike was tiring. The view of Mount Fuji was amazing, ' },
              { text: 'though', tone: 'a', arrow: 'end-of-line contrast', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'End-of-sentence "though" is one of the most natural ways to soften a contrast in real speech ("It was tiring. Great view, though!"). Avoid it in formal essays; switch to "however" there.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My apartment is small. It is two minutes from the station, ' },
              { text: 'though', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The forecast looked cloudy. ' },
              { text: 'Still,', tone: 'a' },
              { text: ' we brought our cameras to Ueno Park.' },
            ],
          },
          {
            parts: [
              { text: 'The espresso was strong; ' },
              { text: 'however,', tone: 'b' },
              { text: ' the steamed oat milk softened the taste.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was the bullet train ticket pricey?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A little. Getting to Kyoto in two hours is awesome, ' },
              { text: 'though', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use though, so, and plus in casual chats; switch to however, therefore, and in addition in emails.',
      'Guide listeners clearly with signposts like First of all, For instance, and In short.',
      'Open a friendly contrast with Still, or tuck casual though right at the end of a spoken line.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choosing the right polished linker',
        instruction: 'Tap the linker that matches the logic (contrast, result, or adding).',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How did the rainy weekend affect the bakery?',
          before: 'Walk-ins dropped;',
          options: ['however,', 'therefore,'],
          circled: 'however,',
          after: 'online preorders hit a record high.',
        },
        slashItems: [
          {
            id: '132-s1',
            speakerA: 'Why did the ferry cancel its noon run?',
            before: 'Waves were high;',
            options: ['therefore,', 'however,', 'in addition,'],
            correct: 'therefore,',
            after: 'passengers switched to the coastal bus.',
          },
          {
            id: '132-s2',
            speakerA: 'What else comes with the hotel pass?',
            before: 'Breakfast is included;',
            options: ['in addition,', 'however,', 'consequently,'],
            correct: 'in addition,',
            after: 'guests get free bike rentals.',
          },
          {
            id: '132-s3',
            speakerA: 'Did the late start slow the workshop down?',
            before: 'We started ten minutes late;',
            options: ['however,', 'therefore,', 'plus,'],
            correct: 'however,',
            after: 'we finished every topic on time.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Signposting talks and emails',
        instruction: 'Tap the signpost that fits the job.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Many Tokyo shops stay open late;',
          options: ['for instance,', 'in short,'],
          circled: 'for instance,',
          after: 'our local pharmacy closes at midnight.',
        },
        slashItems: [
          {
            id: '132-s4',
            before: '',
            options: ['First of all,', 'In short,', 'Consequently,'],
            correct: 'First of all,',
            after: 'let me welcome our partners from Osaka.',
          },
          {
            id: '132-s5',
            before: 'We cut meeting time and simplified notes.',
            options: ['In short,', 'For instance,', 'In addition,'],
            correct: 'In short,',
            after: 'everyone gets three extra hours each week.',
          },
          {
            id: '132-s6',
            before: 'IC cards do more than trains;',
            options: ['for instance,', 'first of all,', 'in short,'],
            correct: 'for instance,',
            after: 'you can tap one at vending machines.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Upgrading casual linkers to polished email style',
        instruction: 'Type the formal linker (however, therefore, or in addition) with a comma.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The train was crowded;',
          cue: 'formal "but"',
          answer: 'however,',
          after: 'it arrived right on schedule.',
        },
        transformItems: [
          {
            id: '132-t1',
            before: 'The team missed the 4 PM cutoff;',
            cue: 'formal "so"',
            accepted: ['therefore,', 'therefore', 'consequently,', 'consequently'],
            displayAnswer: 'therefore,',
            after: 'the parcel will ship tomorrow.',
          },
          {
            id: '132-t2',
            before: 'The cafe serves pour-over coffee;',
            cue: 'formal "plus"',
            accepted: ['in addition,', 'in addition', 'furthermore,', 'furthermore'],
            displayAnswer: 'in addition,',
            after: 'it bakes fresh scones every morning.',
          },
          {
            id: '132-t3',
            before: 'The snow looked heavy;',
            cue: 'formal "still / but"',
            accepted: ['however,', 'however', 'nevertheless,', 'nevertheless'],
            displayAnswer: 'however,',
            after: 'the Sapporo airport stayed open.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '132-own',
      cue: 'Connect two ideas with a polished linker (however, therefore, in addition, for instance, or in short).',
      example: 'The station was packed; however, the express train left right on time.',
      placeholder: 'e.g. The cafe was tiny; however, the matcha latte was unforgettable.',
      checkRule: {
        groups: [
          ['\\b(however|therefore|consequently|in addition|for instance|in short|first of all)\\b'],
        ],
        minWords: 6,
        hint: 'Include one organizing linker like however, therefore, in addition, for instance, or in short.',
        success: 'Crisp connection! Using a period or semicolon before however keeps your writing sharp.',
      },
    },
  },

  /* =====================================================================
   * 133. Old habits and old realities
   * ===================================================================== */
  {
    id: '133',
    number: 133,
    sectionId: 9,
    stage: 4,
    title: 'Old habits and old realities',
    subtitle:
      'used to + plain verb works for both repeated past habits and past states (used to live, used to bike).',
    patternPreview: 'used to vs. would',
    coverLeft: 'assets/grammar/ch-133-a.jpg',
    coverRight: 'assets/grammar/ch-133-b.jpg',
    searchTerms:
      '133 133 old habits and old realities used to vs. would 1. used to + plain verb works for both repeated past habits and past states (used to live, used to bike). 2. would + plain verb works for nostalgic repeated act',
    colorKey: {
      aLabel: 'Past habit or state (used to)',
      bLabel: 'Nostalgic repeated action (would)',
    },
    points: [
      {
        number: 1,
        title: 'used to for both old habits and old states',
        explain:
          'Use used to + plain verb for routines you stopped AND past realities like where you lived or worked.',
        image: {
          src: 'assets/grammar/ch-133-a.jpg',
          alt: 'A quiet vintage side street in Ikebukuro with a bicycle parked outside an apartment',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'used to live', tone: 'a', arrow: 'old state', align: 'right' },
              { text: ' in Ikebukuro, and he ' },
              { text: 'used to bike', tone: 'a', arrow: 'old habit', align: 'left' },
              { text: ' to work every morning.' },
            ],
          },
          {
            parts: [
              { text: 'There ' },
              { text: 'used to be', tone: 'a', arrow: 'past reality', align: 'right' },
              { text: ' a tiny secondhand bookstore right beside our station exit.' },
            ],
          },
        ],
        build: {
          caption: 'When to pick used to, would, or plain past',
          headers: [
            { label: 'Past situation' },
            { label: 'Best choice', tone: 'a' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'Old state (live, have, be)' },
              { text: 'used to ONLY', tone: 'a' },
              { text: 'I used to live in Kyoto.' },
            ],
            [
              { text: 'Nostalgic repeated action' },
              { text: 'used to OR would', tone: 'b' },
              { text: 'Every Sunday he would walk by the river.' },
            ],
            [
              { text: 'One event or exact count' },
              { text: 'plain past ONLY' },
              { text: 'I visited Okinawa twice.' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In real speech, "used to" blends into "yoos-tuh" and always signals "it stopped now." Skip "used to" for exact counts ("I visited Okinawa twice," never "used to visit twice").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'used to have', tone: 'a' },
              { text: ' a tiny balcony overlooking the Sumida River.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'used to buy', tone: 'a' },
              { text: ' hot sweet potatoes from a truck in winter.' },
            ],
          },
          {
            parts: [
              { text: 'That ramen shop ' },
              { text: 'used to stay', tone: 'a' },
              { text: ' open until two in the morning.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'You know Ikebukuro really well!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, I ' },
              { text: 'used to live', tone: 'a' },
              { text: ' five minutes from the west exit.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'would for nostalgic repeated actions only',
        explain:
          'Once a past time is clear, use would + plain verb for warm, repeated actions, never for states.',
        image: {
          src: 'assets/grammar/ch-133-b.jpg',
          alt: 'Ken walking along a sunlit Tokyo river path holding a paper cup of hot coffee',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Every Sunday morning, Ken ' },
              { text: 'would walk', tone: 'b', arrow: 'repeated action', align: 'left' },
              { text: ' along the river and ' },
              { text: 'grab', tone: 'b', arrow: 'stays plain', align: 'right' },
              { text: ' hot coffee.' },
            ],
          },
          {
            parts: [
              { text: 'In summer, grandma ' },
              { text: 'would slice', tone: 'b', arrow: 'warm memory', align: 'left' },
              { text: ' cold watermelon on the wooden porch.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: '"Would" replays repeated actions like a warm movie scene ("we would walk"), so it never works for still past states like where you lived or what you owned ("I used to live in Kyoto").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'After school, my friends and I ' },
              { text: 'would stop', tone: 'b' },
              { text: ' by the convenience store for ice cream.' },
            ],
          },
          {
            parts: [
              { text: 'Every New Year in Nagano, we ' },
              { text: 'would listen', tone: 'b' },
              { text: ' to the temple bell at midnight.' },
            ],
          },
          {
            parts: [
              { text: 'Back in college, Mina ' },
              { text: 'would study', tone: 'b' },
              { text: ' at the all-night cafe near Shibuya.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What did you do on Sundays when you lived in Ikebukuro?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'would walk', tone: 'b' },
              { text: ' down to the river, buy coffee, and read on a bench.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Negatives and questions: drop the -d',
        explain:
          "Drop the -d from used to whenever didn't or Did carries past time: didn't use to and Did you use to?",
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: "didn't use to", tone: 'a', arrow: 'drop the -d', align: 'right' },
              { text: ' drink black coffee, but now I love it.' },
            ],
          },
          {
            parts: [
              { text: 'Did you ' },
              { text: 'use to', tone: 'a', arrow: 'no -d after Did', align: 'right' },
              { text: ' take the Chuo Line to college?' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Shibuya ' },
              { text: "didn't use to", tone: 'a' },
              { text: ' have so many glass skyscrapers.' },
            ],
          },
          {
            parts: [
              { text: 'Did Taro ' },
              { text: 'use to', tone: 'a' },
              { text: ' work at a bookstore in Kichijoji?' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: "didn't use to", tone: 'a' },
              { text: ' like spicy miso ramen, yet now I crave it.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you ' },
              { text: 'use to', tone: 'a' },
              { text: ' commute by bicycle?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, I ' },
              { text: "didn't use to", tone: 'a' },
              { text: ' own a bike until I moved near the river.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use used to + plain verb for old habits and old realities that stopped (used to live, used to bike).',
      'Use would + plain verb for nostalgic repeated actions once past time is clear, never for states.',
      'Drop the -d after didn\'t or Did (didn\'t use to drink, Did you use to take...?).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'used to vs. would vs. plain past',
        instruction: 'Tap the form that fits the past situation.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did Ken always live in Yokohama?',
          before: 'No, he',
          options: ['used to live', 'would live'],
          circled: 'used to live',
          after: 'in Ikebukuro.',
        },
        slashItems: [
          {
            id: '133-s1',
            speakerA: 'Have you been to Okinawa?',
            before: 'Yes, I',
            options: ['visited', 'used to visit', 'would visit'],
            correct: 'visited',
            after: 'Okinawa twice in college.',
          },
          {
            id: '133-s2',
            speakerA: 'Was there a bakery on this corner?',
            before: 'Yes, there',
            options: ['used to be', 'would be', 'use to be'],
            correct: 'used to be',
            after: 'a family bakery here for 30 years.',
          },
          {
            id: '133-s3',
            speakerA: 'Did your parents own a small shop?',
            before: 'Yes, they',
            options: ['used to own', 'would own', 'use to own'],
            correct: 'used to own',
            after: 'a tea shop in Kyoto.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Nostalgic repeated actions with would',
        instruction: 'Tap whether would works here or only used to works.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'What were your summers in Nagano like?',
          before: 'Every evening, we',
          options: ['would walk', 'would be'],
          circled: 'would walk',
          after: 'down to the lake.',
        },
        slashItems: [
          {
            id: '133-s4',
            speakerA: 'How did you spend Sundays back then?',
            before: 'Every Sunday, Ken',
            options: ['would ride', 'would live', 'would have'],
            correct: 'would ride',
            after: 'his bike along the riverbank.',
          },
          {
            id: '133-s5',
            speakerA: 'Did you like matcha as a kid?',
            before: 'Actually, I',
            options: ['used to hate', 'would hate'],
            correct: 'used to hate',
            after: 'anything bitter back then.',
          },
          {
            id: '133-s6',
            speakerA: 'Tell me about your grandma in Osaka.',
            before: 'Whenever we visited, she',
            options: ['would cook', 'would own', 'would know'],
            correct: 'would cook',
            after: 'a huge pot of oden.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Negatives and questions without the -d',
        instruction: "Rewrite using didn't use to or Did ... use to.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: 'not / drink coffee',
          answer: "didn't use to drink coffee",
          after: 'in high school.',
        },
        transformItems: [
          {
            id: '133-t1',
            before: 'Yuki',
            cue: 'not / wake up early',
            accepted: ["didn't use to wake up early", 'did not use to wake up early'],
            displayAnswer: "didn't use to wake up early",
            after: 'before she got a dog.',
          },
          {
            id: '133-t2',
            before: '',
            cue: 'Did you / live',
            accepted: ['Did you use to live'],
            displayAnswer: 'Did you use to live',
            after: 'near Shibuya Station?',
          },
          {
            id: '133-t3',
            before: 'That shop',
            cue: 'not / take IC cards',
            accepted: ["didn't use to take IC cards", 'did not use to take IC cards'],
            displayAnswer: "didn't use to take IC cards",
            after: ', only cash.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '133-own',
      cue: "Share one old habit or past place you lived using used to, didn't use to, or nostalgic would.",
      example: 'I used to live near a quiet park, and every morning I would walk there for coffee.',
      placeholder: 'e.g. I used to take the local bus, and I would read on the ride.',
      checkRule: {
        groups: [
          ["\\b(used to|didn't use to|did not use to|would)\\s+[a-z]+\\b"],
        ],
        minWords: 5,
        hint: "Use used to, didn't use to, or would + a plain verb.",
        success: 'Warm memory! Remember used to works for states too, while would is for repeated actions.',
      },
    },
  },

  /* =====================================================================
   * 134. Saying things match or fall short
   * ===================================================================== */
  {
    id: '134',
    number: 134,
    sectionId: 9,
    stage: 4,
    title: 'Saying things match or fall short',
    subtitle: 'as + word + as (equal) and not as ... as (softer gap).',
    patternPreview: 'as ... as, nowhere near as, as soon as I can',
    coverLeft: 'assets/grammar/ch-134-a.jpg',
    coverRight: 'assets/grammar/ch-134-b.jpg',
    searchTerms:
      '134 134 saying things match or fall short as ... as, nowhere near as, as soon as i can 1. as + word + as (equal) and not as ... as (softer gap). 2. fine-tune with just, almost, half, or nowhere near (half as crowded). 3. action limits: as quietly ',
    colorKey: {
      aLabel: 'Fine-tuner',
      bLabel: 'as ... as frame',
    },
    points: [
      {
        number: 1,
        title: 'Equal matches and softer gaps with as ... as',
        explain:
          'Put a plain describing word between as ... as to say two things match, or add not for a softer gap.',
        image: {
          src: 'assets/grammar/ch-134-a.jpg',
          alt: 'Golden croissants lined up on a wooden tray in a neighborhood Tokyo bakery',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'This neighborhood bakery is ' },
              { text: 'as good as', tone: 'b', arrow: 'equal match', align: 'left' },
              { text: ' the famous shop in Ginza.' },
            ],
          },
          {
            parts: [
              { text: 'The evening bus is ' },
              { text: 'not as fast as', tone: 'b', arrow: 'softer gap', align: 'left' },
              { text: ' the express train.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never say "as same as"! Use "the same as" ("My umbrella is the same as yours") or "as + word + as" ("as warm as yesterday").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Autumn in Kyoto is ' },
              { text: 'as colorful as', tone: 'b' },
              { text: ' spring.' },
            ],
          },
          {
            parts: [
              { text: 'This bento is ' },
              { text: 'not as salty as', tone: 'b' },
              { text: ' the station one.' },
            ],
          },
          {
            parts: [
              { text: 'Your new IC card holder is ' },
              { text: 'the same as', tone: 'b' },
              { text: ' mine!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is the new alley shop ' },
              { text: 'as good as', tone: 'b' },
              { text: ' the Ginza branch?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! And the croissants are ' },
              { text: 'not as pricey as', tone: 'b' },
              { text: ' the department store ones.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Fine-tuning with just, almost, half, or nowhere near',
        explain:
          'Place just, almost, half, or nowhere near right before as ... as to show the exact size of the gap.',
        image: {
          src: 'assets/grammar/ch-134-b.jpg',
          alt: 'A calm sunlit Tokyo cafe with plenty of open seats compared to a busy street outside',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'This bakery is ' },
              { text: 'just', tone: 'a', arrow: 'exact match', align: 'left' },
              { text: ' ' },
              { text: 'as good as', tone: 'b', arrow: 'as ... as', pos: 'top', align: 'center' },
              { text: ' the Ginza one, and ' },
              { text: 'half', tone: 'a', arrow: '50% less', align: 'left' },
              { text: ' as crowded.' },
            ],
          },
          {
            parts: [
              { text: "Today's drizzle is " },
              { text: 'nowhere near', tone: 'a', arrow: 'huge gap', align: 'left' },
              { text: ' ' },
              { text: 'as heavy as', tone: 'b', arrow: 'as ... as', pos: 'top', align: 'center' },
              { text: " yesterday's storm." },
            ],
          },
        ],
        build: {
          caption: 'Precision tuners before as ... as',
          headers: [
            { label: 'Tuner', tone: 'a' },
            { label: 'Example', tone: 'b' },
            { label: 'Meaning' },
          ],
          rows: [
            [
              { text: 'just', tone: 'a' },
              { text: 'just as fresh as', tone: 'b' },
              { text: '100% equal' },
            ],
            [
              { text: 'almost', tone: 'a' },
              { text: 'almost as fast as', tone: 'b' },
              { text: 'very close' },
            ],
            [
              { text: 'half / twice', tone: 'a' },
              { text: 'half as crowded as', tone: 'b' },
              { text: 'exact ratio' },
            ],
            [
              { text: 'nowhere near', tone: 'a' },
              { text: 'nowhere near as cold as', tone: 'b' },
              { text: 'far below' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday speech, "not as good as" often sounds gentler and more polite than "worse than." Add "nowhere near" when you want to make a huge gap crystal clear.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The local express is ' },
              { text: 'almost', tone: 'a' },
              { text: ' ' },
              { text: 'as quick as', tone: 'b' },
              { text: ' the limited express.' },
            ],
          },
          {
            parts: [
              { text: 'Rent in this quiet suburb is ' },
              { text: 'half', tone: 'a' },
              { text: ' ' },
              { text: 'as high as', tone: 'b' },
              { text: ' Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'Tokyo winters are ' },
              { text: 'nowhere near', tone: 'a' },
              { text: ' ' },
              { text: 'as snowy as', tone: 'b' },
              { text: ' Sapporo.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was the Sunday street market super crowded?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not at all! It was ' },
              { text: 'nowhere near', tone: 'a' },
              { text: ' ' },
              { text: 'as busy as', tone: 'b' },
              { text: ' last month.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Action limits: as ... as possible / as I can',
        explain:
          'Use as + how-word + as possible or as I can to describe doing an action to your fullest limit.',
        heroes: [
          {
            parts: [
              { text: "I'll send the updated Kyoto map " },
              { text: 'as soon as I can', tone: 'b', arrow: 'personal limit', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Please speak ' },
              { text: 'as quietly as possible', tone: 'b', arrow: 'top limit', align: 'right' },
              { text: ' in the quiet Shinkansen car.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Ken packed ' },
              { text: 'as lightly as possible', tone: 'b' },
              { text: ' for the three-day Osaka trip.' },
            ],
          },
          {
            parts: [
              { text: 'Let us leave ' },
              { text: 'as early as we can', tone: 'b' },
              { text: ' to beat the holiday rush.' },
            ],
          },
          {
            parts: [
              { text: 'Please reply ' },
              { text: 'as clearly as possible', tone: 'b' },
              { text: ' before the 5 PM deadline.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can you share the revised slides before noon?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sure thing! I will send them over ' },
              { text: 'as soon as I can', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use as + word + as for equal matches, and not as ... as for a softer gap.',
      'Add just, almost, half, or nowhere near before as ... as to show the exact gap size.',
      'Use as + how-word + as possible or as I can for doing something to your limit.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Matching and softer gaps with as ... as',
        instruction: 'Tap the correct comparison.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Is the corner bakery worth a visit?',
          before: 'Yes, it is',
          options: ['as good as', 'as better as'],
          circled: 'as good as',
          after: 'the famous one in Ginza.',
        },
        slashItems: [
          {
            id: '134-s1',
            speakerA: 'Does your travel mug match mine?',
            before: 'Yes, mine is',
            options: ['the same as', 'as same as', 'same as'],
            correct: 'the same as',
            after: 'yours, just in green.',
          },
          {
            id: '134-s2',
            speakerA: 'Is the local train fast?',
            before: 'No, it is',
            options: ['not as fast as', 'not as faster as', 'not fast as'],
            correct: 'not as fast as',
            after: 'the rapid express.',
          },
          {
            id: '134-s3',
            speakerA: 'How spicy is the red ramen?',
            before: 'It is',
            options: ['as spicy as', 'as spicier as', 'spicy as'],
            correct: 'as spicy as',
            after: 'the curry at the station.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Fine-tuning the gap',
        instruction: 'Tap the tuner that matches the clue.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Was today freezing like Sapporo?',
          before: 'Not even close! Tokyo is',
          options: ['nowhere near as', 'just as'],
          circled: 'nowhere near as',
          after: 'cold as Sapporo.',
        },
        slashItems: [
          {
            id: '134-s4',
            speakerA: 'Are the two matcha lattes equal?',
            before: 'Yes, the iced one is',
            options: ['just as', 'half as', 'nowhere near as'],
            correct: 'just as',
            after: 'rich as the hot one.',
          },
          {
            id: '134-s5',
            speakerA: 'It is 100 people vs. 50 people.',
            before: 'This cafe is',
            options: ['half as', 'just as', 'almost as'],
            correct: 'half as',
            after: 'crowded as the main street one.',
          },
          {
            id: '134-s6',
            speakerA: 'The express takes 18 minutes and the rapid takes 20.',
            before: 'The rapid train is',
            options: ['almost as', 'nowhere near as', 'twice as'],
            correct: 'almost as',
            after: 'fast as the express.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Action limits with as ... as possible / can',
        instruction: 'Complete each action limit cleanly.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "I'll text you",
          cue: 'soon / I can',
          answer: 'as soon as I can',
          after: 'once we land.',
        },
        transformItems: [
          {
            id: '134-t1',
            before: 'Please walk',
            cue: 'quietly / possible',
            accepted: ['as quietly as possible'],
            displayAnswer: 'as quietly as possible',
            after: 'down the ryokan hallway.',
          },
          {
            id: '134-t2',
            before: 'We left',
            cue: 'early / we could',
            accepted: ['as early as we could'],
            displayAnswer: 'as early as we could',
            after: 'to catch the sunrise.',
          },
          {
            id: '134-t3',
            before: 'This park is',
            cue: 'half / crowded / Yoyogi',
            accepted: ['half as crowded as Yoyogi', 'half as crowded as yoyogi'],
            displayAnswer: 'half as crowded as Yoyogi',
            after: 'on Sunday afternoons.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '134-own',
      cue: 'Compare two places, foods, or trips using just as ... as, half as ... as, nowhere near as ... as, or as ... as I can.',
      example: 'My neighborhood cafe is just as cozy as the Ginza one, and half as crowded.',
      placeholder: 'e.g. Today is nowhere near as hot as yesterday.',
      checkRule: {
        groups: [
          ['\\b(just|almost|half|twice|nowhere near|not)?\\s*as\\s+[a-z]+\\s+as\\b'],
        ],
        minWords: 5,
        hint: 'Use as + plain word + as (optionally with just, half, not, or nowhere near).',
        success: 'Super precise comparison! Putting the tuner right before as ... as sounds effortlessly natural.',
      },
    },
  },

  /* =====================================================================
   * 135. Linked changes
   * ===================================================================== */
  {
    id: '135',
    number: 135,
    sectionId: 9,
    stage: 4,
    title: 'Linked changes',
    subtitle: 'Link cause and effect: The + more/-er ..., the + more/-er ...',
    patternPreview: 'The more ..., the better, hotter and hotter',
    coverLeft: 'assets/grammar/ch-135-a.jpg',
    coverRight: 'assets/grammar/ch-135-b.jpg',
    searchTerms:
      '135 135 linked changes the more ..., the better, hotter and hotter 1. link cause and effect: the + more/-er ..., the + more/-er .... 2. crisp short replies (the sooner, the better). 3. steady ongoing trend: -er and -er / more a',
    colorKey: {
      aLabel: 'First change',
      bLabel: 'Linked result / trend',
    },
    points: [
      {
        number: 1,
        title: 'The + more/-er ..., the + more/-er ...',
        explain:
          'Start both halves with The + a comparing word to show one change directly driving another.',
        image: {
          src: 'assets/grammar/ch-135-a.jpg',
          alt: 'Friends boarding an early morning Shinkansen bound for sunny Kyoto',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The earlier', tone: 'a', arrow: 'first change', align: 'right' },
              { text: ' we catch the Shinkansen, ' },
              { text: 'the more', tone: 'b', arrow: 'linked result', align: 'left' },
              { text: " time we'll have in Kyoto." },
            ],
          },
          {
            parts: [
              { text: 'The closer', tone: 'a', arrow: 'starts with The', align: 'right' },
              { text: ' an apartment is to Shibuya, ' },
              { text: 'the higher', tone: 'b', arrow: 'needs "the" too', align: 'left' },
              { text: ' the rent gets.' },
            ],
          },
        ],
        build: {
          caption: 'Both halves always start with "the" + comparing word',
          headers: [
            { label: 'Cause half', tone: 'a' },
            { label: 'Result half', tone: 'b' },
          ],
          rows: [
            [
              { text: 'The earlier we leave,', tone: 'a' },
              { text: 'the sooner we reach Kyoto.', tone: 'b' },
            ],
            [
              { text: 'The more you practice,', tone: 'a' },
              { text: 'the easier speaking feels.', tone: 'b' },
            ],
            [
              { text: 'The warmer the weather gets,', tone: 'a' },
              { text: 'the busier Yoyogi Park becomes.', tone: 'b' },
            ],
            [
              { text: 'The less luggage you carry,', tone: 'a' },
              { text: 'the faster you clear the gate.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Always keep "the" at the start of BOTH halves. Say "The faster you walk, the sooner we arrive," never "Faster you walk, sooner we arrive."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The longer', tone: 'a' },
              { text: ' you simmer the broth, ' },
              { text: 'the richer', tone: 'b' },
              { text: ' the ramen tastes.' },
            ],
          },
          {
            parts: [
              { text: 'The more', tone: 'a' },
              { text: ' I walk around Kyoto, ' },
              { text: 'the more', tone: 'b' },
              { text: ' hidden tea shops I find.' },
            ],
          },
          {
            parts: [
              { text: 'The less', tone: 'a' },
              { text: ' coffee I drink at night, ' },
              { text: 'the better', tone: 'b' },
              { text: ' I sleep.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should we take the 7:30 Shinkansen to Kyoto?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'The earlier', tone: 'a' },
              { text: ' we arrive, ' },
              { text: 'the quieter', tone: 'b' },
              { text: ' the bamboo grove will be.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Crisp short replies: The sooner, the better',
        explain:
          'When the situation is already clear, drop extra verbs for punchy everyday replies like The sooner, the better.',
        image: {
          src: 'assets/grammar/ch-135-b.jpg',
          alt: 'Two coworkers smiling warmly over coffee while agreeing on an early launch date',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'When should we book the ryokan? ' },
              { text: 'The sooner,', tone: 'a', arrow: 'short half 1', align: 'left' },
              { text: ' ' },
              { text: 'the better', tone: 'b', arrow: 'short half 2', pos: 'top', align: 'center' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: 'How spicy do you like curry? ' },
              { text: 'The spicier,', tone: 'a', arrow: 'no verb needed', align: 'left' },
              { text: ' ' },
              { text: 'the better', tone: 'b', arrow: 'crisp reply', pos: 'top', align: 'center' },
              { text: '!' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'How big should our study group be? ' },
              { text: 'The more,', tone: 'a' },
              { text: ' ' },
              { text: 'the merrier', tone: 'b' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: 'How simple should the slide deck be? ' },
              { text: 'The simpler,', tone: 'a' },
              { text: ' ' },
              { text: 'the better', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'What time should I send the draft? ' },
              { text: 'The earlier,', tone: 'a' },
              { text: ' ' },
              { text: 'the better', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'When should we order our sakura picnic bento?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The sooner,', tone: 'a' },
              { text: ' ' },
              { text: 'the better', tone: 'b' },
              { text: '! They sell out fast.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Steady ongoing trends: -er and -er / more and more',
        explain:
          'Repeat -er and -er for short words, or more and more for longer words, to show a steady climb.',
        heroes: [
          {
            parts: [
              { text: 'Tokyo summers are getting ' },
              { text: 'hotter and hotter', tone: 'b', arrow: 'short word x2', align: 'left' },
              { text: ' every single year.' },
            ],
          },
          {
            parts: [
              { text: 'That alley coffee stand is becoming ' },
              { text: 'more and more', tone: 'b', arrow: 'long word trend', align: 'left' },
              { text: ' popular.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Paying by phone is getting ' },
              { text: 'easier and easier', tone: 'b' },
              { text: ' all over Japan.' },
            ],
          },
          {
            parts: [
              { text: 'The Yamanote platform grew ' },
              { text: 'more and more', tone: 'b' },
              { text: ' crowded after eight.' },
            ],
          },
          {
            parts: [
              { text: 'Days in Hokkaido get ' },
              { text: 'shorter and shorter', tone: 'b' },
              { text: ' in November.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you noticed how lively this neighborhood feels lately?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! The coffee shops here are getting ' },
              { text: 'more and more', tone: 'b' },
              { text: ' popular every month.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Start both halves with The + comparing word to link cause and effect (The earlier we leave, the better).',
      'Drop extra verbs for punchy everyday replies like The sooner, the better or The spicier, the better.',
      'Repeat -er and -er or more and more to show a steady climb (hotter and hotter).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Linking cause and effect with The ..., the ...',
        instruction: 'Tap the option that keeps "the" in both halves.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are we catching the 7 AM Shinkansen?',
          before: 'The earlier we leave,',
          options: ['the more time', 'more time'],
          circled: 'the more time',
          after: 'we get in Kyoto.',
        },
        slashItems: [
          {
            id: '135-s1',
            speakerA: 'Why is rent so steep near Shibuya?',
            before: 'The closer you live to the station,',
            options: ['the higher', 'higher', 'the highest'],
            correct: 'the higher',
            after: 'the monthly rent gets.',
          },
          {
            id: '135-s2',
            speakerA: 'Does daily shadowing really help?',
            before: 'Yes!',
            options: ['The more you practice,', 'More you practice,', 'Most you practice,'],
            correct: 'The more you practice,',
            after: 'the smoother your English sounds.',
          },
          {
            id: '135-s3',
            speakerA: 'Should I pack a big suitcase for Osaka?',
            before: 'Travel light! The less you carry,',
            options: ['the easier', 'easier', 'the easiest'],
            correct: 'the easier',
            after: 'train transfers feel.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Punchy short replies',
        instruction: 'Write the crisp two-part reply.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'When should we send the slides?',
          cue: 'soon / good',
          answer: 'The sooner, the better',
          after: '!',
        },
        transformItems: [
          {
            id: '135-t1',
            before: 'How close to the station should the hotel be?',
            cue: 'close / good',
            accepted: ['The closer, the better', 'the closer, the better'],
            displayAnswer: 'The closer, the better',
            after: '!',
          },
          {
            id: '135-t2',
            before: 'How cold do you like your mugicha tea?',
            cue: 'cold / good',
            accepted: ['The colder, the better', 'the colder, the better'],
            displayAnswer: 'The colder, the better',
            after: '!',
          },
          {
            id: '135-t3',
            before: 'How simple should the welcome screen be?',
            cue: 'simple / good',
            accepted: [
              'The simpler, the better',
              'the simpler, the better',
              'The more simple, the better',
            ],
            displayAnswer: 'The simpler, the better',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Steady trends with -er and -er / more and more',
        instruction: 'Tap the natural ongoing trend.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'July feels intense this year.',
          before: 'Summers in Tokyo are getting',
          options: ['hotter and hotter', 'more and more hot'],
          circled: 'hotter and hotter',
          after: 'every decade.',
        },
        slashItems: [
          {
            id: '135-s4',
            speakerA: 'Can we still walk into that Kyoto cafe without waiting?',
            before: 'Hardly. It is getting',
            options: ['more and more crowded', 'crowdeder and crowdeder', 'most and most crowded'],
            correct: 'more and more crowded',
            after: 'every weekend.',
          },
          {
            id: '135-s5',
            speakerA: 'How is your morning run going?',
            before: 'Great! Five kilometers feels',
            options: ['easier and easier', 'more and more easy', 'easiest and easiest'],
            correct: 'easier and easier',
            after: 'each week.',
          },
          {
            id: '135-s6',
            speakerA: 'Do many stores accept mobile IC cards now?',
            before: 'Yes, cashless stalls are becoming',
            options: ['more and more common', 'commoner and commoner', 'much and much common'],
            correct: 'more and more common',
            after: 'across Japan.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '135-own',
      cue: 'Write one linked-change line (The ..., the ...) or one ongoing trend (-er and -er / more and more).',
      example: 'The earlier we get to the ramen shop, the shorter the line will be.',
      placeholder: 'e.g. The more I speak English, the more confident I feel.',
      checkRule: {
        groups: [
          [
            '\\bthe\\s+(more|less|better|worse|[a-z]+er)\\b.+\\bthe\\s+(more|less|better|worse|[a-z]+er)\\b',
            '\\b([a-z]+er)\\s+and\\s+\\1\\b',
            '\\bmore\\s+and\\s+more\\s+[a-z]+\\b',
          ],
        ],
        minWords: 4,
        hint: 'Use The [more/-er]..., the [more/-er]... OR [short]-er and [short]-er / more and more.',
        success: 'Great rhythm! Keeping "the" on both halves makes linked changes sound crisp.',
      },
    },
  },

  /* =====================================================================
   * 136. Ballpark numbers and surprising figures
   * ===================================================================== */
  {
    id: '136',
    number: 136,
    sectionId: 9,
    stage: 4,
    title: 'Ballpark numbers and surprising figures',
    subtitle: 'Soften exact stats with approximately, roughly, just under, well over.',
    patternPreview: 'roughly, well over, as many/few as',
    coverLeft: 'assets/grammar/ch-136-a.jpg',
    coverRight: 'assets/grammar/ch-136-b.jpg',
    searchTerms:
      '136 136 ballpark numbers and surprising figures roughly, well over, as many/few as 1. soften exact stats with approximately, roughly, just under, well over. 2. spotlight surprise with as many / much as (high) vs. as few / little as (low). 3. g',
    colorKey: {
      aLabel: 'Ballpark / surprise phrase',
      bLabel: 'Number or amount',
    },
    points: [
      {
        number: 1,
        title: 'Softening numbers: roughly, approximately, just under, well over',
        explain:
          'Put roughly, approximately, just under, or well over before a number when giving a smart estimate.',
        image: {
          src: 'assets/grammar/ch-136-a.jpg',
          alt: 'Tokyo office commuters stepping off a morning train onto a bright platform',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Well over', tone: 'a', arrow: 'way above', align: 'right' },
              { text: ' ' },
              { text: '60 percent', tone: 'b', arrow: 'estimated stat', pos: 'top', align: 'center' },
              { text: ' of our Tokyo staff commute by train.' },
            ],
          },
          {
            parts: [
              { text: 'The Haneda bus takes ' },
              { text: 'roughly', tone: 'a', arrow: 'casual around', align: 'left' },
              { text: ' ' },
              { text: '45 minutes', tone: 'b', arrow: 'time figure', pos: 'top', align: 'center' },
              { text: ' in light traffic.' },
            ],
          },
        ],
        build: {
          caption: 'Pick ONE ballpark word before a number',
          headers: [
            { label: 'Ballpark word', tone: 'a' },
            { label: 'Example', tone: 'b' },
            { label: 'Feel' },
          ],
          rows: [
            [
              { text: 'approximately', tone: 'a' },
              { text: 'approximately 200 guests', tone: 'b' },
              { text: 'formal estimate' },
            ],
            [
              { text: 'roughly', tone: 'a' },
              { text: 'roughly half an hour', tone: 'b' },
              { text: 'everyday estimate' },
            ],
            [
              { text: 'just under', tone: 'a' },
              { text: 'just under 1,000 yen', tone: 'b' },
              { text: 'slightly below' },
            ],
            [
              { text: 'well over', tone: 'a' },
              { text: 'well over 60 percent', tone: 'b' },
              { text: 'clearly above' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never stack two estimate words together: say "approximately 50%" or "about 50%," never "about approximately 50%." In casual talk, "about" and "roughly" sound warmer than "approximately."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lunch at the station cafeteria costs ' },
              { text: 'just under', tone: 'a' },
              { text: ' ' },
              { text: '900 yen', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Approximately', tone: 'a' },
              { text: ' ' },
              { text: '120 people', tone: 'b' },
              { text: ' joined the Osaka design meetup.' },
            ],
          },
          {
            parts: [
              { text: 'There are ' },
              { text: 'well over', tone: 'a' },
              { text: ' ' },
              { text: 'ten cafes', tone: 'b' },
              { text: ' within two blocks of our office.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How long is the walk from Kichijoji Station to the park?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It takes ' },
              { text: 'roughly', tone: 'a' },
              { text: ' ' },
              { text: 'ten minutes', tone: 'b' },
              { text: ', or ' },
              { text: 'just under', tone: 'a' },
              { text: ' ' },
              { text: 'eight', tone: 'b' },
              { text: ' if you walk fast.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Spotlighting surprising highs and lows: as many / few as',
        explain:
          'Use as many / much as to highlight a surprisingly big figure, and as few / little as for a tiny one.',
        image: {
          src: 'assets/grammar/ch-136-b.jpg',
          alt: 'A small quiet parking lot with only five cars outside a bustling Tokyo office',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'As few as', tone: 'a', arrow: 'surprisingly low', align: 'right' },
              { text: ' ' },
              { text: 'five', tone: 'b', arrow: 'counted people', pos: 'top', align: 'center' },
              { text: ' coworkers drive to our Shibuya office.' },
            ],
          },
          {
            parts: [
              { text: 'A hot bowl of udon here costs ' },
              { text: 'as little as', tone: 'a', arrow: 'tiny price', align: 'left' },
              { text: ' ' },
              { text: '400 yen', tone: 'b', arrow: 'money amount', pos: 'top', align: 'center' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Match the word to what you measure: use "as many / few as" for counted items (five coworkers) and "as much / little as" for money or uncounted amounts (400 yen).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'During cherry blossom week, ' },
              { text: 'as many as', tone: 'a' },
              { text: ' ' },
              { text: '200 people', tone: 'b' },
              { text: ' line up before nine.' },
            ],
          },
          {
            parts: [
              { text: 'Peak-season hotels can charge ' },
              { text: 'as much as', tone: 'a' },
              { text: ' ' },
              { text: '40,000 yen', tone: 'b' },
              { text: ' a night.' },
            ],
          },
          {
            parts: [
              { text: 'You can reach Yokohama in ' },
              { text: 'as little as', tone: 'a' },
              { text: ' ' },
              { text: '25 minutes', tone: 'b' },
              { text: ' from Shibuya.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How much does a quick standing soba bowl cost inside the station?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'You can grab one for ' },
              { text: 'as little as', tone: 'a' },
              { text: ' ' },
              { text: '450 yen', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Gentle pushback on sweeping claims',
        explain:
          'When a huge number sounds doubtful, check politely with Is it really that high? or Surely not that many!',
        heroes: [
          {
            parts: [
              { text: 'Wait, ' },
              { text: 'is it really', tone: 'a', arrow: 'gentle check', align: 'right' },
              { text: ' ' },
              { text: 'that high', tone: 'b', arrow: 'echoes stat', pos: 'top', align: 'center' },
              { text: '? Let us check the report.' },
            ],
          },
          {
            parts: [
              { text: 'Two hundred people in one room? ' },
              { text: 'Surely not', tone: 'a', arrow: 'polite doubt', align: 'left' },
              { text: ' ' },
              { text: 'that many', tone: 'b', arrow: 'counted group', pos: 'top', align: 'center' },
              { text: '!' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Five thousand yen for one melon? ' },
              { text: 'Is it really', tone: 'a' },
              { text: ' ' },
              { text: 'that expensive', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'A three-hour wait for pancakes? ' },
              { text: 'Surely not', tone: 'a' },
              { text: ' ' },
              { text: 'that long', tone: 'b' },
              { text: ' on a Tuesday!' },
            ],
          },
          {
            parts: [
              { text: 'Wait, ' },
              { text: 'could it really be', tone: 'a' },
              { text: ' ' },
              { text: 'that low', tone: 'b' },
              { text: ' during holiday week?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I heard nearly 90 percent of our customers order iced coffee in winter.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Really? ' },
              { text: 'Is it really', tone: 'a' },
              { text: ' ' },
              { text: 'that high', tone: 'b' },
              { text: '? Let us pull up last month.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Soften estimates with roughly, approximately, just under, or well over, using just one estimate word.',
      'Spotlight surprising highs with as many / much as and tiny lows with as few / little as.',
      'Check doubtful big numbers politely with Is it really that high? or Surely not that many!',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choosing clean ballpark phrases',
        instruction: 'Tap the clean estimate without double-stacking words.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How much of the team commutes by train?',
          before: 'Honestly,',
          options: ['well over', 'about well over'],
          circled: 'well over',
          after: '60 percent take the subway or JR.',
        },
        slashItems: [
          {
            id: '136-s1',
            speakerA: 'How many guests signed up for the Kyoto workshop?',
            before: 'We have',
            options: ['approximately', 'about approximately', 'roughly about'],
            correct: 'approximately',
            after: '80 people on the list.',
          },
          {
            id: '136-s2',
            speakerA: 'The bento box is 980 yen.',
            before: 'Nice, that is',
            options: ['just under', 'well over', 'as many as'],
            correct: 'just under',
            after: '1,000 yen.',
          },
          {
            id: '136-s3',
            speakerA: 'How long does the airport bus usually take?',
            before: 'It takes',
            options: ['roughly', 'around roughly', 'just few'],
            correct: 'roughly',
            after: '50 minutes from Shinjuku.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Matching many/few vs. much/little',
        instruction: 'Tap the form that matches counted things vs. money/time.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How few coworkers drive to Shibuya?',
          before: '',
          options: ['As few as', 'As little as'],
          circled: 'As few as',
          after: 'five people drive in.',
        },
        slashItems: [
          {
            id: '136-s4',
            speakerA: 'Is standing udon cheap near the station?',
            before: 'Yes! A bowl starts at',
            options: ['as little as', 'as few as', 'as many as'],
            correct: 'as little as',
            after: '390 yen.',
          },
          {
            id: '136-s5',
            speakerA: 'How crowded does the ramen festival get?',
            before: 'On sunny weekends,',
            options: ['as many as', 'as much as', 'as little as'],
            correct: 'as many as',
            after: '5,000 visitors stop by.',
          },
          {
            id: '136-s6',
            speakerA: 'Can a round-trip holiday flight get pricey?',
            before: 'Yeah, it can cost',
            options: ['as much as', 'as many as', 'as few as'],
            correct: 'as much as',
            after: '60,000 yen in August.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Building estimates and gentle pushback',
        instruction: 'Type the ballpark or pushback phrase cleanly.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The express train gets there in',
          cue: 'surprisingly low / 15 minutes',
          answer: 'as little as 15 minutes',
          after: '.',
        },
        transformItems: [
          {
            id: '136-t1',
            before: 'Our cafe serves',
            cue: 'way above / 300 cups',
            accepted: ['well over 300 cups'],
            displayAnswer: 'well over 300 cups',
            after: 'of coffee on Saturdays.',
          },
          {
            id: '136-t2',
            before: 'Wait, 10,000 yen for one lunch?',
            cue: 'gentle check / really that high',
            accepted: ['Is it really that high?', 'Is it really that high', 'is it really that high?'],
            displayAnswer: 'Is it really that high?',
            after: '',
          },
          {
            id: '136-t3',
            before: 'That tiny stall has',
            cue: 'surprisingly low / six seats',
            accepted: ['as few as six seats', 'as few as 6 seats'],
            displayAnswer: 'as few as six seats',
            after: 'around the counter.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '136-own',
      cue: 'Share one real estimate about your city, commute, or spending using roughly, well over, just under, or as many/few/little as.',
      example: 'My commute takes roughly 35 minutes, and lunch near the office costs just under 1,000 yen.',
      placeholder: 'e.g. Roughly 70 percent of my coworkers take the train.',
      checkRule: {
        groups: [
          ['\\b(roughly|approximately|just under|well over|as many as|as much as|as few as|as little as)\\b'],
        ],
        minWords: 5,
        hint: 'Include one estimate phrase like roughly, approximately, just under, well over, or as little/many as.',
        success: 'Clean, natural estimate! Just one ballpark word keeps every stat crisp.',
      },
    },
  },

  /* =====================================================================
   * 137. Receiver-first across time + compact action nouns
   * ===================================================================== */
  {
    id: '137',
    number: 137,
    sectionId: 9,
    stage: 4,
    title: 'Receiver-first across time + compact action nouns',
    subtitle: 'Live work: is / was being + third form (Platform 2 is being repaired).',
    patternPreview: 'is being repaired, has been done, will be opened, handout',
    coverLeft: 'assets/grammar/ch-137-a.jpg',
    coverRight: 'assets/grammar/ch-137-b.jpg',
    searchTerms:
      '137 137 receiver-first across time + compact action nouns is being repaired, has been done, will be opened, handout 1. live work: is / was being + third form (platform 2 is being repaired). 2. completed change or future: has been renovated, will be opened. 3. skip passive for',
    colorKey: {
      aLabel: 'Time + be helper',
      bLabel: 'Third form / compact noun',
    },
    points: [
      {
        number: 1,
        title: 'Live work in progress: is / was being + third form',
        explain:
          'Use is, are, was, or were + being + third form when work on something is mid-way.',
        image: {
          src: 'assets/grammar/ch-137-a.jpg',
          alt: 'Neat orange safety cones on Platform 2 of a Tokyo train station during repairs',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Platform 2 ' },
              { text: 'is being', tone: 'a', arrow: 'happening now', align: 'right' },
              { text: ' ' },
              { text: 'repaired', tone: 'b', arrow: 'third form', pos: 'top', align: 'center' },
              { text: ' this week, so board on Platform 3.' },
            ],
          },
          {
            parts: [
              { text: 'The station escalators ' },
              { text: 'were being', tone: 'a', arrow: 'mid-way past', align: 'left' },
              { text: ' ' },
              { text: 'checked', tone: 'b', arrow: 'third form', pos: 'top', align: 'center' },
              { text: ' when we arrived.' },
            ],
          },
        ],
        build: {
          caption: 'Swap the helper to move receiver-first sentences across time',
          headers: [
            { label: 'Time' },
            { label: 'Helper', tone: 'a' },
            { label: 'Third form', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Right now' },
              { text: 'is / are being', tone: 'a' },
              { text: 'repaired', tone: 'b' },
            ],
            [
              { text: 'Mid-way past' },
              { text: 'was / were being', tone: 'a' },
              { text: 'checked', tone: 'b' },
            ],
            [
              { text: 'Finished update' },
              { text: 'has / have been', tone: 'a' },
              { text: 'renovated', tone: 'b' },
            ],
            [
              { text: 'Coming plan' },
              { text: 'will be', tone: 'a' },
              { text: 'opened', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Adding "being" lets you show an action is happening right this minute ("is being repaired") rather than a regular habit ("is repaired every spring").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Our ramen bowls ' },
              { text: 'are being', tone: 'a' },
              { text: ' ' },
              { text: 'prepared', tone: 'b' },
              { text: ' fresh in the back kitchen right now.' },
            ],
          },
          {
            parts: [
              { text: 'The Kyoto bridge ' },
              { text: 'was being', tone: 'a' },
              { text: ' ' },
              { text: 'painted', tone: 'b' },
              { text: ' when Maya visited in March.' },
            ],
          },
          {
            parts: [
              { text: 'Your parcel ' },
              { text: 'is being', tone: 'a' },
              { text: ' ' },
              { text: 'delivered', tone: 'b' },
              { text: ' to the Shibuya front desk now.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are the doors to the south elevator taped off?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It ' },
              { text: 'is being', tone: 'a' },
              { text: ' ' },
              { text: 'serviced', tone: 'b' },
              { text: " until two o'clock today." },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Completed updates and future openings: has been / will be',
        explain:
          'Use has / have been + third form for completed changes, and will be + third form for future plans.',
        image: {
          src: 'assets/grammar/ch-137-b.jpg',
          alt: 'A bright renovated Kyoto station lobby with fresh handouts placed neatly at the gate',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The old station lobby ' },
              { text: 'has been', tone: 'a', arrow: 'finished update', align: 'left' },
              { text: ' ' },
              { text: 'renovated', tone: 'b', arrow: 'third form', pos: 'top', align: 'center' },
              { text: ' with wider gates.' },
            ],
          },
          {
            parts: [
              { text: 'Clean route maps ' },
              { text: 'will be', tone: 'a', arrow: 'future plan', align: 'left' },
              { text: ' ' },
              { text: 'placed', tone: 'b', arrow: 'third form', pos: 'top', align: 'center' },
              { text: ' by the north exit tomorrow.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'All English signs at the station ' },
              { text: 'have been', tone: 'a' },
              { text: ' ' },
              { text: 'updated', tone: 'b' },
              { text: ' this spring.' },
            ],
          },
          {
            parts: [
              { text: 'The new rooftop garden ' },
              { text: 'will be', tone: 'a' },
              { text: ' ' },
              { text: 'opened', tone: 'b' },
              { text: ' to the public on Saturday.' },
            ],
          },
          {
            parts: [
              { text: 'Your Shinkansen tickets ' },
              { text: 'have been', tone: 'a' },
              { text: ' ' },
              { text: 'emailed', tone: 'b' },
              { text: ' to your work address.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wow, the East Exit looks brand new!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Right? The whole hall ' },
              { text: 'has been', tone: 'a' },
              { text: ' ' },
              { text: 'renovated', tone: 'b' },
              { text: ', and a new bakery ' },
              { text: 'will be', tone: 'a' },
              { text: ' ' },
              { text: 'opened', tone: 'b' },
              { text: ' next Friday.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Never flip happen / arrive, plus compact action nouns',
        explain:
          'Never add be before happened, arrived, or appeared. Turn two-word actions into crisp nouns like handout.',
        heroes: [
          {
            parts: [
              { text: 'The signal delay ' },
              { text: 'happened', tone: 'a', arrow: 'no "was" here', align: 'left' },
              { text: ' right before the noon express ' },
              { text: 'arrived', tone: 'a', arrow: 'plain past only', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Please grab a printed ' },
              { text: 'handout', tone: 'b', arrow: 'stress HAND-out', align: 'left' },
              { text: ' at the ' },
              { text: 'setup', tone: 'b', arrow: 'stress SET-up', pos: 'top', align: 'center' },
              { text: ' table.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Events like "happen," "arrive," and "appear" have no outside doer, so never add "was" ("The delay happened," never "was happened"). For compact nouns like HANDout and TAKEout, stress the first half.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'A small earthquake ' },
              { text: 'happened', tone: 'a' },
              { text: ' off the coast around three.' },
            ],
          },
          {
            parts: [
              { text: 'Our Kyoto ' },
              { text: 'takeout', tone: 'b' },
              { text: ' bento stayed warm all the way home.' },
            ],
          },
          {
            parts: [
              { text: 'A bright rainbow ' },
              { text: 'appeared', tone: 'a' },
              { text: ' over Tokyo Bay right after the shower.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you get the workshop ' },
              { text: 'handout', tone: 'b' },
              { text: ' at the door?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I grabbed one right when our trainer ' },
              { text: 'arrived', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use is / was being + third form when work on something is mid-way (Platform 2 is being repaired).',
      'Use has / have been + third form for finished updates and will be + third form for future plans.',
      'Never put be before happened or arrived, and stress the first half of nouns like HANDout and TAKEout.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Live work in progress (is / was being + third form)',
        instruction: 'Tap the receiver-first form for mid-way work.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Can we wait on Platform 2?',
          before: 'Not today. Platform 2',
          options: ['is being repaired', 'is repairing'],
          circled: 'is being repaired',
          after: 'until Friday.',
        },
        slashItems: [
          {
            id: '137-s1',
            speakerA: 'Where is our team meeting room?',
            before: 'Room B',
            options: ['is being cleaned', 'is cleaning', 'being cleaned'],
            correct: 'is being cleaned',
            after: 'right now, so let us use Room C.',
          },
          {
            id: '137-s2',
            speakerA: 'Why was the street blocked last night?',
            before: 'The water pipes',
            options: ['were being fixed', 'were fixing', 'was being fixed'],
            correct: 'were being fixed',
            after: 'while traffic was light.',
          },
          {
            id: '137-s3',
            speakerA: 'Is my espresso order ready?',
            before: 'Almost! Your oat latte',
            options: ['is being made', 'is making', 'has making'],
            correct: 'is being made',
            after: 'right now.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Finished updates and future plans',
        instruction: 'Type has/have been + third form OR will be + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The old station lobby',
          cue: 'finished / renovate',
          answer: 'has been renovated',
          after: 'this spring.',
        },
        transformItems: [
          {
            id: '137-t1',
            before: 'The new Kyoto cafe',
            cue: 'future / open',
            accepted: ['will be opened', "'ll be opened"],
            displayAnswer: 'will be opened',
            after: 'next Monday morning.',
          },
          {
            id: '137-t2',
            before: 'All ticket gates',
            cue: 'finished / upgrade',
            accepted: ['have been upgraded', "'ve been upgraded"],
            displayAnswer: 'have been upgraded',
            after: 'for mobile IC cards.',
          },
          {
            id: '137-t3',
            before: 'Printed handouts',
            cue: 'future / place',
            accepted: ['will be placed', "'ll be placed"],
            displayAnswer: 'will be placed',
            after: 'on every desk before nine.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'No "was" with happen / arrive, plus compact nouns',
        instruction: 'Tap the clean natural form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why did the Chuo Line pause for ten minutes?',
          before: 'A small signal issue',
          options: ['happened', 'was happened'],
          circled: 'happened',
          after: 'near Nakano.',
        },
        slashItems: [
          {
            id: '137-s4',
            speakerA: 'Did your parcel from Hokkaido reach Tokyo?',
            before: 'Yes! It',
            options: ['arrived', 'was arrived', 'is arrived'],
            correct: 'arrived',
            after: 'right at nine this morning.',
          },
          {
            id: '137-s5',
            speakerA: 'Where are the schedule sheets for the seminar?',
            before: 'Every',
            options: ['handout', 'hand out', 'handed out'],
            correct: 'handout',
            after: 'is sitting by the front entrance.',
          },
          {
            id: '137-s6',
            speakerA: 'What was that bright flash in the sky?',
            before: 'A shooting star',
            options: ['appeared', 'was appeared', 'is appeared'],
            correct: 'appeared',
            after: 'right over the mountains!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '137-own',
      cue: 'Write one update about a station, cafe, or project using is/are being, has/have been, or will be + third form.',
      example: 'The south exit is being renovated this month, and a new bakery will be opened soon.',
      placeholder: 'e.g. Our office kitchen has been painted this week.',
      checkRule: {
        groups: [
          ['\\b(is|are|was|were)\\s+being\\s+[a-z]+(ed|en|t|n)\\b', '\\b(has|have)\\s+been\\s+[a-z]+(ed|en|t|n)\\b', '\\bwill\\s+be\\s+[a-z]+(ed|en|t|n)\\b'],
        ],
        minWords: 5,
        hint: 'Use is/are being, has/have been, or will be + a third form like repaired, updated, or opened.',
        success: 'Super clear update! Switching the helper moves the spotlight smoothly across time.',
      },
    },
  },

  /* =====================================================================
   * 138. Precautions and "What if" setups
   * ===================================================================== */
  {
    id: '138',
    number: 138,
    sectionId: 9,
    stage: 4,
    title: 'Precautions and "What if" setups',
    subtitle:
      'in case = precaution taken beforehand (Pack a charger in case the train is delayed) vs. if = action when it happens.',
    patternPreview: 'in case vs. if, What if / Suppose',
    coverLeft: 'assets/grammar/ch-138-a.jpg',
    coverRight: 'assets/grammar/ch-138-b.jpg',
    searchTerms:
      '138 138 precautions and "what if" setups in case vs. if, what if / suppose 1. in case = precaution taken beforehand (pack a charger in case the train is delayed) vs. if = action only when it happens. 2. as long as / provided that = str',
    colorKey: {
      aLabel: 'Setup phrase',
      bLabel: 'Precaution or condition verb',
    },
    points: [
      {
        number: 1,
        title: 'in case (prepare ahead) vs. if (act when it happens)',
        explain:
          'Use in case for preparing BEFORE trouble starts, and use if for what you do ONLY when it starts.',
        image: {
          src: 'assets/grammar/ch-138-a.jpg',
          alt: 'Maya packing a light jacket and power bank into her tote bag before heading out',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Bring a light jacket ' },
              { text: 'in case', tone: 'a', arrow: 'pack it ahead', align: 'left' },
              { text: ' the coastal breeze ' },
              { text: 'picks up', tone: 'b', arrow: 'present verb', pos: 'top', align: 'center' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Put on that jacket ' },
              { text: 'if', tone: 'a', arrow: 'only when cold', align: 'left' },
              { text: ' the wind ' },
              { text: 'turns', tone: 'b', arrow: 'present verb', pos: 'top', align: 'center' },
              { text: ' chilly on deck.' },
            ],
          },
        ],
        build: {
          caption: 'Compare preparing ahead vs. reacting in the moment',
          headers: [
            { label: 'Setup', tone: 'a' },
            { label: 'Example' },
            { label: 'Timing' },
          ],
          rows: [
            [
              { text: 'in case', tone: 'a' },
              { text: 'Pack a charger in case the train is late.' },
              { text: 'do it BEFORE' },
            ],
            [
              { text: 'if', tone: 'a' },
              { text: 'Text me if the train is late.' },
              { text: 'do it WHEN it happens' },
            ],
            [
              { text: 'as long as', tone: 'a' },
              { text: "We'll hike as long as the trail stays dry." },
              { text: 'only if this holds' },
            ],
            [
              { text: 'What if / Suppose', tone: 'a' },
              { text: 'What if the ferry gets canceled?' },
              { text: 'testing a scenario' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: '"In case" is NOT a swap for "if." You carry an umbrella IN CASE it rains (before leaving), and you open it IF it starts raining. Never put "will" after in case.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Keep 2,000 yen in cash ' },
              { text: 'in case', tone: 'a' },
              { text: ' the rural shrine shop ' },
              { text: 'does not take', tone: 'b' },
              { text: ' cards.' },
            ],
          },
          {
            parts: [
              { text: 'Save the hotel address offline ' },
              { text: 'in case', tone: 'a' },
              { text: ' your signal ' },
              { text: 'drops', tone: 'b' },
              { text: ' in the mountains.' },
            ],
          },
          {
            parts: [
              { text: 'Call me ' },
              { text: 'if', tone: 'a' },
              { text: ' you ' },
              { text: 'get lost', tone: 'b' },
              { text: ' inside Shinjuku Station.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did you pack a second pair of socks for Kamakura?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Just ' },
              { text: 'in case', tone: 'a' },
              { text: ' a surprise shower ' },
              { text: 'soaks', tone: 'b' },
              { text: ' my sneakers!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Strict conditions: as long as and provided that',
        explain:
          'Use as long as (everyday) or provided that (formal) to mean "only if this key condition stays true."',
        image: {
          src: 'assets/grammar/ch-138-b.jpg',
          alt: 'Two friends checking a bright harbor ferry timetable board under clear skies',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'We can hike Mount Takao ' },
              { text: 'as long as', tone: 'a', arrow: 'only if', align: 'left' },
              { text: ' the trail ' },
              { text: 'stays', tone: 'b', arrow: 'present verb', pos: 'top', align: 'center' },
              { text: ' dry.' },
            ],
          },
          {
            parts: [
              { text: 'You can change your seat ' },
              { text: 'provided that', tone: 'a', arrow: 'formal rule', align: 'left' },
              { text: ' the car ' },
              { text: "isn't", tone: 'b', arrow: 'present verb', pos: 'top', align: 'center' },
              { text: ' full.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday chat, "as long as" is the warm, natural choice ("as long as the trail stays dry"). Save "provided that" for work emails, tickets, and official rules.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'You can borrow my bike ' },
              { text: 'as long as', tone: 'a' },
              { text: ' you ' },
              { text: 'lock', tone: 'b' },
              { text: ' it by the gate.' },
            ],
          },
          {
            parts: [
              { text: 'Remote work is fine ' },
              { text: 'provided that', tone: 'a' },
              { text: ' everyone ' },
              { text: 'joins', tone: 'b' },
              { text: ' the 10 AM standup.' },
            ],
          },
          {
            parts: [
              { text: 'I do not mind waiting ' },
              { text: 'as long as', tone: 'a' },
              { text: ' the ramen ' },
              { text: 'is', tone: 'b' },
              { text: ' worth it.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can I still cancel the Kyoto hotel without a fee?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, ' },
              { text: 'as long as', tone: 'a' },
              { text: ' you ' },
              { text: 'cancel', tone: 'b' },
              { text: ' before 6 PM Thursday.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Testing scenarios with What if and Suppose',
        explain:
          'Use What if or Suppose + present for real worries, and + past for fun or unlikely imagined ideas.',
        heroes: [
          {
            parts: [
              { text: 'What if', tone: 'a', arrow: 'real worry', align: 'right' },
              { text: ' the evening ferry ' },
              { text: 'gets', tone: 'b', arrow: 'present = real', align: 'left' },
              { text: ' canceled by the wind?' },
            ],
          },
          {
            parts: [
              { text: 'Suppose', tone: 'a', arrow: 'imagined setup', align: 'right' },
              { text: ' we ' },
              { text: 'worked', tone: 'b', arrow: 'past = imagined', pos: 'top', align: 'center' },
              { text: ' from a Kyoto cafe every Friday?' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'What if', tone: 'a' },
              { text: ' the coin lockers at Ueno Station ' },
              { text: 'are', tone: 'b' },
              { text: ' all taken?' },
            ],
          },
          {
            parts: [
              { text: 'Suppose', tone: 'a' },
              { text: ' our startup ' },
              { text: 'opened', tone: 'b' },
              { text: ' a tiny studio in Fukuoka next year?' },
            ],
          },
          {
            parts: [
              { text: 'What if', tone: 'a' },
              { text: ' we ' },
              { text: 'split', tone: 'b' },
              { text: ' three small plates instead of ordering mains?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What if', tone: 'a' },
              { text: ' the last coastal ferry ' },
              { text: 'stops', tone: 'b' },
              { text: ' running early?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No stress! We can catch the 7:40 express bus back to the station.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use in case for preparing ahead (Bring a jacket in case it gets cold), and if for reacting then.',
      'Use as long as (everyday) or provided that (formal) to set a strict "only if" condition.',
      'Test real worries with What if / Suppose + present, and fun imagined ideas with + past.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'in case (beforehand) vs. if (when it happens)',
        instruction: 'Tap in case for a precaution ahead of time, or if for acting when it happens.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are you bringing a battery pack?',
          before: 'I packed one',
          options: ['in case', 'if'],
          circled: 'in case',
          after: 'the Shinkansen gets delayed.',
        },
        slashItems: [
          {
            id: '138-s1',
            speakerA: 'What should I do at the ticket gate?',
            before: 'Ask the station staff',
            options: ['if', 'in case'],
            correct: 'if',
            after: 'your IC card beeps red.',
          },
          {
            id: '138-s2',
            speakerA: 'Why did Ren write down the hotel phone number?',
            before: 'He wrote it on paper',
            options: ['in case', 'if'],
            correct: 'in case',
            after: 'his phone battery dies.',
          },
          {
            id: '138-s3',
            speakerA: 'When should we open the folding umbrella?',
            before: 'Open it',
            options: ['if', 'in case'],
            correct: 'if',
            after: 'the rain starts getting heavy.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Strict conditions with as long as / provided that',
        instruction: 'Tap the clean present verb (no "will") after the condition phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Are we still biking along the river?',
          before: 'Yes, as long as the wind',
          options: ['stays', 'will stay'],
          circled: 'stays',
          after: 'calm.',
        },
        slashItems: [
          {
            id: '138-s4',
            speakerA: 'Can I switch to the 9:10 Shinkansen?',
            before: 'Yes, provided that seats',
            options: ['are', 'will be', 'were'],
            correct: 'are',
            after: 'still available.',
          },
          {
            id: '138-s5',
            speakerA: 'Can Sora stay at your place in Osaka?',
            before: 'Sure, as long as she',
            options: ['does not mind', 'will not mind', 'did not mind'],
            correct: 'does not mind',
            after: 'our playful cat.',
          },
          {
            id: '138-s6',
            speakerA: 'Will the outdoor market run Sunday?',
            before: 'Yes, as long as it',
            options: ['does not pour', 'will not pour', 'not pours'],
            correct: 'does not pour',
            after: 'in the morning.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Building precautions and What if questions',
        instruction: 'Fill in the clean setup phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Pack a light sweater',
          cue: 'precaution / it gets cold',
          answer: 'in case it gets cold',
          after: 'on the train.',
        },
        transformItems: [
          {
            id: '138-t1',
            before: '',
            cue: 'real worry / the cafe is closed',
            accepted: ['What if the cafe is closed', 'What if the cafe is closed?', 'Suppose the cafe is closed'],
            displayAnswer: 'What if the cafe is closed',
            after: 'when we arrive?',
          },
          {
            id: '138-t2',
            before: 'Bring some coins',
            cue: 'precaution / the machine needs cash',
            accepted: ['in case the machine needs cash'],
            displayAnswer: 'in case the machine needs cash',
            after: '.',
          },
          {
            id: '138-t3',
            before: 'We can sit outside',
            cue: 'only if / it stops raining',
            accepted: ['as long as it stops raining', 'provided that it stops raining'],
            displayAnswer: 'as long as it stops raining',
            after: 'before noon.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '138-own',
      cue: 'Write one smart precaution with in case, one strict condition with as long as, or a What if question.',
      example: 'I always keep a folding umbrella in my backpack in case it rains during my commute.',
      placeholder: 'e.g. Pack a power bank in case the train gets delayed.',
      checkRule: {
        groups: [
          ['\\b(in case|as long as|provided that|what if|suppose)\\b'],
        ],
        minWords: 5,
        hint: 'Use in case, as long as, provided that, What if, or Suppose.',
        success: 'Smart setup! Keep plain present after in case and as long as, never "will."',
      },
    },
  },

  /* =====================================================================
   * 139. Actions after small linking words
   * ===================================================================== */
  {
    id: '139',
    number: 139,
    sectionId: 9,
    stage: 4,
    title: 'Actions after small linking words',
    subtitle: 'Always use -ing after before, after, without, by, instead of (Instead of taking a cab).',
    patternPreview: 'before / without / instead of / apologize for / look forward to + -ing',
    coverLeft: 'assets/grammar/ch-139-a.jpg',
    coverRight: 'assets/grammar/ch-139-b.jpg',
    searchTerms:
      '139 139 actions after small linking words before / without / instead of / apologize for / look forward to + -ing 1. always use -ing after before, after, without, by, instead of (instead of taking a cab). 2. same rule after verb + small-word pairs, including to + -ing (apol',
    colorKey: {
      aLabel: 'Small linking word',
      bLabel: '-ing action',
    },
    points: [
      {
        number: 1,
        title: 'before, after, without, by, instead of + -ing',
        explain:
          'Whenever an action comes straight after before, after, without, by, or instead of, always add -ing.',
        image: {
          src: 'assets/grammar/ch-139-a.jpg',
          alt: 'Coworkers walking happily under Tokyo station arches instead of hailing a taxi',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Instead of', tone: 'a', arrow: 'small linker', align: 'right' },
              { text: ' ' },
              { text: 'taking', tone: 'b', arrow: 'always -ing', pos: 'top', align: 'center' },
              { text: ' a cab, Ren walked home after ' },
              { text: 'finishing', tone: 'b' },
              { text: ' the meeting.' },
            ],
          },
          {
            parts: [
              { text: 'Ken saved time ' },
              { text: 'by', tone: 'a', arrow: 'shows how', align: 'left' },
              { text: ' ' },
              { text: 'recharging', tone: 'b', arrow: 'always -ing', pos: 'top', align: 'center' },
              { text: ' his Suica card on his phone.' },
            ],
          },
        ],
        build: {
          caption: 'Small linking word -> -ing action every single time',
          headers: [
            { label: 'Linking word', tone: 'a' },
            { label: '-ing action', tone: 'b' },
            { label: 'Natural phrase' },
          ],
          rows: [
            [
              { text: 'instead of', tone: 'a' },
              { text: 'taking', tone: 'b' },
              { text: 'instead of taking a cab' },
            ],
            [
              { text: 'without', tone: 'a' },
              { text: 'checking', tone: 'b' },
              { text: 'without checking the map' },
            ],
            [
              { text: 'by', tone: 'a' },
              { text: 'booking', tone: 'b' },
              { text: 'by booking early online' },
            ],
            [
              { text: 'look forward to', tone: 'a' },
              { text: 'seeing', tone: 'b' },
              { text: 'look forward to seeing you' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Aoi left the apartment ' },
              { text: 'without', tone: 'a' },
              { text: ' ' },
              { text: 'grabbing', tone: 'b' },
              { text: ' her umbrella.' },
            ],
          },
          {
            parts: [
              { text: 'Before', tone: 'a' },
              { text: ' ' },
              { text: 'boarding', tone: 'b' },
              { text: ' the Shinkansen, we picked up two ekiben boxes.' },
            ],
          },
          {
            parts: [
              { text: 'You can beat the rush ' },
              { text: 'by', tone: 'a' },
              { text: ' ' },
              { text: 'leaving', tone: 'b' },
              { text: ' fifteen minutes earlier.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How did you get through Tokyo Station so fast?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'By', tone: 'a' },
              { text: ' ' },
              { text: 'following', tone: 'b' },
              { text: ' the yellow signs ' },
              { text: 'instead of', tone: 'a' },
              { text: ' ' },
              { text: 'guessing', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Verb + small word pairs, including look forward to + -ing',
        explain:
          'Keep -ing after verb + small-word pairs like apologize for, think about, and even look forward to.',
        image: {
          src: 'assets/grammar/ch-139-b.jpg',
          alt: 'Ren smiling warmly with a slight apology bow as he meets Yuki at a cafe table',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Ren apologized ' },
              { text: 'for', tone: 'a', arrow: 'small word', align: 'left' },
              { text: ' ' },
              { text: 'being', tone: 'b', arrow: 'always -ing', pos: 'top', align: 'center' },
              { text: ' late to the lunch meeting.' },
            ],
          },
          {
            parts: [
              { text: 'I am looking forward ' },
              { text: 'to', tone: 'a', arrow: 'linker "to"', align: 'left' },
              { text: ' ' },
              { text: 'visiting', tone: 'b', arrow: 'still -ing!', pos: 'top', align: 'center' },
              { text: ' Hokkaido this winter.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'After small linking words like "without," "for," or "instead of," always add -ing. Even in "look forward to," "to" points at a thing, so say "looking forward to seeing you," never "to see."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina is excited ' },
              { text: 'about', tone: 'a' },
              { text: ' ' },
              { text: 'starting', tone: 'b' },
              { text: ' her new job in Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'Sam insisted ' },
              { text: 'on', tone: 'a' },
              { text: ' ' },
              { text: 'paying', tone: 'b' },
              { text: ' for our round of matcha lattes.' },
            ],
          },
          {
            parts: [
              { text: 'We are thinking ' },
              { text: 'of', tone: 'a' },
              { text: ' ' },
              { text: 'renting', tone: 'b' },
              { text: ' bikes around Kyoto.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Thanks for setting up our Osaka visit!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'My pleasure! I am really looking forward ' },
              { text: 'to', tone: 'a' },
              { text: ' ' },
              { text: 'showing', tone: 'b' },
              { text: ' you around.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Person in the middle: thank / stop + person + small word + -ing',
        explain:
          'With thank, stop, or prevent, put the person first, then for or from, then -ing.',
        heroes: [
          {
            parts: [
              { text: 'Ren thanked Yuki ' },
              { text: 'for', tone: 'a', arrow: 'after person', align: 'left' },
              { text: ' ' },
              { text: 'helping', tone: 'b', arrow: '-ing action', pos: 'top', align: 'center' },
              { text: ' with the Tokyo pitch deck.' },
            ],
          },
          {
            parts: [
              { text: 'The heavy rain prevented us ' },
              { text: 'from', tone: 'a', arrow: 'after person', align: 'left' },
              { text: ' ' },
              { text: 'hiking', tone: 'b', arrow: '-ing action', pos: 'top', align: 'center' },
              { text: ' Mount Takao.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Hana thanked the clerk ' },
              { text: 'for', tone: 'a' },
              { text: ' ' },
              { text: 'finding', tone: 'b' },
              { text: ' her dropped transit card.' },
            ],
          },
          {
            parts: [
              { text: 'A quick reminder stopped me ' },
              { text: 'from', tone: 'a' },
              { text: ' ' },
              { text: 'missing', tone: 'b' },
              { text: ' the last Shinkansen.' },
            ],
          },
          {
            parts: [
              { text: 'Nothing can stop Ken ' },
              { text: 'from', tone: 'a' },
              { text: ' ' },
              { text: 'ordering', tone: 'b' },
              { text: ' extra noodles.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did the typhoon ruin your weekend plans?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It prevented us ' },
              { text: 'from', tone: 'a' },
              { text: ' ' },
              { text: 'taking', tone: 'b' },
              { text: ' the ferry, so we visited museums instead.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Always add -ing to an action straight after before, after, without, by, or instead of.',
      'Keep -ing after verb + small-word pairs, including look forward to (looking forward to seeing you).',
      'With thank, stop, or prevent, put the person first, then for or from, then -ing.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: '-ing after before, after, without, by, instead of',
        instruction: 'Tap the -ing form that follows the small linking word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did you grab a taxi to Shibuya?',
          before: 'No, instead of',
          options: ['taking', 'take'],
          circled: 'taking',
          after: 'a cab, we walked along the river.',
        },
        slashItems: [
          {
            id: '139-s1',
            speakerA: 'Why did Taro forget his bento?',
            before: 'He rushed out without',
            options: ['checking', 'check', 'to check'],
            correct: 'checking',
            after: 'the kitchen counter.',
          },
          {
            id: '139-s2',
            speakerA: 'How did you score cheap Shinkansen seats?',
            before: 'By',
            options: ['booking', 'book', 'to book'],
            correct: 'booking',
            after: 'three weeks ahead on the app.',
          },
          {
            id: '139-s3',
            speakerA: 'When did Yuki email the summary?',
            before: 'Right after',
            options: ['finishing', 'finish', 'to finish'],
            correct: 'finishing',
            after: 'the client workshop.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Verb + small word + -ing',
        instruction: 'Change the cue verb into the clean -ing form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I am looking forward to',
          cue: 'see',
          answer: 'seeing',
          after: 'you in Kyoto next month.',
        },
        transformItems: [
          {
            id: '139-t1',
            before: 'Ren apologized for',
            cue: 'arrive',
            accepted: ['arriving'],
            displayAnswer: 'arriving',
            after: 'ten minutes after the start.',
          },
          {
            id: '139-t2',
            before: 'We are looking forward to',
            cue: 'try',
            accepted: ['trying'],
            displayAnswer: 'trying',
            after: 'that new ramen counter.',
          },
          {
            id: '139-t3',
            before: 'Aoi is thinking about',
            cue: 'move',
            accepted: ['moving'],
            displayAnswer: 'moving',
            after: 'closer to the Yamanote Line.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Person in the middle: thank / stop / prevent',
        instruction: 'Tap the right small word + -ing pair.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did Ren thank Yuki for the slides?',
          before: 'Yes, he thanked her',
          options: ['for helping', 'to help'],
          circled: 'for helping',
          after: 'him polish the deck.',
        },
        slashItems: [
          {
            id: '139-s4',
            speakerA: 'Why did you skip the hike?',
            before: 'The heavy fog prevented us',
            options: ['from climbing', 'to climb', 'from climb'],
            correct: 'from climbing',
            after: 'to the top.',
          },
          {
            id: '139-s5',
            speakerA: 'That was kind of the station clerk.',
            before: 'I thanked him',
            options: ['for guiding', 'to guide', 'for guide'],
            correct: 'for guiding',
            after: 'me to the right platform.',
          },
          {
            id: '139-s6',
            speakerA: 'Did the quick text save you?',
            before: 'Yes, it stopped me',
            options: ['from boarding', 'to board', 'from board'],
            correct: 'from boarding',
            after: 'the wrong local train.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '139-own',
      cue: 'Write one sentence using instead of, without, by, apologize for, or look forward to + an -ing action.',
      example: 'Instead of taking the crowded bus, I look forward to walking along the river.',
      placeholder: 'e.g. I am looking forward to visiting Osaka this autumn.',
      checkRule: {
        groups: [
          [
            '\\b(instead of|without|by|before|after|for|from|about|on|look(ing)? forward to)\\s+[a-z]+ing\\b',
          ],
        ],
        minWords: 5,
        hint: 'Follow instead of, without, by, for, from, or look forward to directly with an -ing verb.',
        success: 'Rock solid! Whenever a small linking word comes right before an action, -ing locks right in.',
      },
    },
  },

  /* =====================================================================
   * 140. Pairing actions with another person
   * ===================================================================== */
  {
    id: '140',
    number: 140,
    sectionId: 9,
    stage: 4,
    title: 'Pairing actions with another person',
    subtitle: 'ask / allow / remind + person + to + verb (allowed the team to work remotely).',
    patternPreview: 'make / let + plain, ask ... to, watch ... -ing',
    coverLeft: 'assets/grammar/ch-140-a.jpg',
    coverRight: 'assets/grammar/ch-140-b.jpg',
    searchTerms:
      '140 140 pairing actions with another person make / let + plain, ask ... to, watch ... -ing 1. ask / allow / remind + person + to + verb (allowed the team to work remotely). 2. no to after make and let (let us leave early, made me wait). 3. watch / hea',
    colorKey: {
      aLabel: 'First verb + person',
      bLabel: 'Second action shape',
    },
    points: [
      {
        number: 1,
        title: 'ask / allow / remind + person + to + plain verb',
        explain:
          'After ask, allow, remind, advise, or want + a person, always put to before the second verb.',
        image: {
          src: 'assets/grammar/ch-140-a.jpg',
          alt: 'A friendly manager chatting with Tokyo office staff packing laptops before a storm',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Our company ' },
              { text: 'allowed the team', tone: 'a', arrow: 'verb + person', align: 'right' },
              { text: ' ' },
              { text: 'to work', tone: 'b', arrow: 'keep "to"', pos: 'top', align: 'center' },
              { text: ' remotely during the typhoon.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'reminded Ken', tone: 'a', arrow: 'verb + person', align: 'right' },
              { text: ' ' },
              { text: 'to tap', tone: 'b', arrow: 'to + plain', pos: 'top', align: 'center' },
              { text: ' his Suica at the transfer gate.' },
            ],
          },
        ],
        build: {
          caption: 'Three clean shapes after a person',
          headers: [
            { label: 'First verb + person', tone: 'a' },
            { label: 'Second action', tone: 'b' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'ask / allow / remind + person', tone: 'a' },
              { text: 'to + plain verb', tone: 'b' },
              { text: 'allowed us to work from home' },
            ],
            [
              { text: 'make / let + person', tone: 'a' },
              { text: 'plain verb (NO to)', tone: 'b' },
              { text: 'let us leave early' },
            ],
            [
              { text: 'watch / hear / catch + person', tone: 'a' },
              { text: '-ing (mid-action)', tone: 'b' },
              { text: 'watched her trimming bangs' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'The host ' },
              { text: 'asked us', tone: 'a' },
              { text: ' ' },
              { text: 'to remove', tone: 'b' },
              { text: ' our shoes at the ryokan entrance.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'wants me', tone: 'a' },
              { text: ' ' },
              { text: 'to meet', tone: 'b' },
              { text: ' him by the Hachiko statue.' },
            ],
          },
          {
            parts: [
              { text: 'The station attendant ' },
              { text: 'advised tourists', tone: 'a' },
              { text: ' ' },
              { text: 'to board', tone: 'b' },
              { text: ' car five.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did the manager ' },
              { text: 'allow everyone', tone: 'a' },
              { text: ' ' },
              { text: 'to work', tone: 'b' },
              { text: ' from home tomorrow?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! She just ' },
              { text: 'reminded us', tone: 'a' },
              { text: ' ' },
              { text: 'to bring', tone: 'b' },
              { text: ' our chargers home.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'No "to" after make and let',
        explain:
          'After make (force or cause) and let (allow) + a person, use the plain verb directly with NO to.',
        image: {
          src: 'assets/grammar/ch-140-b.jpg',
          alt: 'Hana watching a Tokyo hair stylist carefully trimming her bangs in a bright salon mirror',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Our manager ' },
              { text: 'let us', tone: 'a', arrow: 'allowed us', align: 'right' },
              { text: ' ' },
              { text: 'leave', tone: 'b', arrow: 'no "to" here', pos: 'top', align: 'center' },
              { text: ' early before the typhoon hit.' },
            ],
          },
          {
            parts: [
              { text: 'That spicy ramen ' },
              { text: 'made me', tone: 'a', arrow: 'caused me', align: 'left' },
              { text: ' ' },
              { text: 'drink', tone: 'b', arrow: 'plain verb', pos: 'top', align: 'center' },
              { text: ' three glasses of iced water!' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never add "to" after make or let! Say "let me go" and "made me wait," never "let me to go" or "made me to wait." (Notice allow takes "to," while let drops "to"!)',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The security check ' },
              { text: 'made passengers', tone: 'a' },
              { text: ' ' },
              { text: 'take', tone: 'b' },
              { text: ' laptops out of their bags.' },
            ],
          },
          {
            parts: [
              { text: 'Thanks for ' },
              { text: 'letting me', tone: 'a' },
              { text: ' ' },
              { text: 'borrow', tone: 'b' },
              { text: ' your spare umbrella.' },
            ],
          },
          {
            parts: [
              { text: 'That heartwarming anime ' },
              { text: 'made everyone', tone: 'a' },
              { text: ' ' },
              { text: 'smile', tone: 'b' },
              { text: ' at the end.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did the boss ' },
              { text: 'let you', tone: 'a' },
              { text: ' ' },
              { text: 'leave', tone: 'b' },
              { text: ' early before the storm?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! She even ' },
              { text: 'made us', tone: 'a' },
              { text: ' ' },
              { text: 'pack up', tone: 'b' },
              { text: ' by three.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Catching someone mid-action: watch / hear / catch + person + -ing',
        explain:
          'Use watch, see, hear, or catch + person + -ing when you notice someone right in the middle of doing it.',
        heroes: [
          {
            parts: [
              { text: 'Hana ' },
              { text: 'watched the stylist', tone: 'a', arrow: 'sense + person', align: 'right' },
              { text: ' ' },
              { text: 'trimming', tone: 'b', arrow: 'mid-action -ing', pos: 'top', align: 'center' },
              { text: ' her bangs in the mirror.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'heard my neighbor', tone: 'a', arrow: 'sense + person', align: 'right' },
              { text: ' ' },
              { text: 'practicing', tone: 'b', arrow: 'ongoing sound', pos: 'top', align: 'center' },
              { text: ' piano across the hall.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use -ing ("watched her trimming") to capture a slice in the middle, and a plain verb ("watched her trim") when you saw the whole action from start to finish.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'watched the chef', tone: 'a' },
              { text: ' ' },
              { text: 'pulling', tone: 'b' },
              { text: ' fresh noodles behind the glass.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'caught his cat', tone: 'a' },
              { text: ' ' },
              { text: 'napping', tone: 'b' },
              { text: ' right on top of his keyboard.' },
            ],
          },
          {
            parts: [
              { text: 'From the balcony, I ' },
              { text: 'saw commuters', tone: 'a' },
              { text: ' ' },
              { text: 'hurrying', tone: 'b' },
              { text: ' toward the station.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you enjoy watching the soba shop in Nagano?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I ' },
              { text: 'watched the owner', tone: 'a' },
              { text: ' ' },
              { text: 'slicing', tone: 'b' },
              { text: ' fresh noodles by hand.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'After ask, allow, remind, advise, or want + a person, always put to before the next verb.',
      'After make and let + a person, use the plain verb directly with no "to" (let us leave early).',
      'Use watch, see, hear, or catch + person + -ing when you notice someone mid-action.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'ask / allow / remind + person + to + verb',
        instruction: 'Tap the correct shape after the person.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are you working from your apartment today?',
          before: 'Our company allowed us',
          options: ['to work', 'work'],
          circled: 'to work',
          after: 'remotely before the storm.',
        },
        slashItems: [
          {
            id: '140-s1',
            speakerA: 'Did you remember your spare battery?',
            before: 'Yes, Yuki reminded me',
            options: ['to pack', 'pack', 'packing'],
            correct: 'to pack',
            after: 'it last night.',
          },
          {
            id: '140-s2',
            speakerA: 'What did the cafe owner say about the laptop?',
            before: 'She asked guests',
            options: ['to keep', 'keep', 'keeping'],
            correct: 'to keep',
            after: 'phone calls short inside.',
          },
          {
            id: '140-s3',
            speakerA: 'Does Ken want help with the Kyoto slides?',
            before: 'Yes, he wants us',
            options: ['to review', 'review', 'reviewing'],
            correct: 'to review',
            after: 'page four today.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Dropping "to" after make and let',
        instruction: 'Type the clean let/make + person + plain verb phrase (NO "to").',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Our manager',
          cue: 'let / us / leave',
          answer: 'let us leave',
          after: 'early before the typhoon.',
        },
        transformItems: [
          {
            id: '140-t1',
            before: 'The rain',
            cue: 'made / us / wait',
            accepted: ['made us wait'],
            displayAnswer: 'made us wait',
            after: 'under the station roof.',
          },
          {
            id: '140-t2',
            before: 'The cafe staff',
            cue: 'let / me / charge',
            accepted: ['let me charge'],
            displayAnswer: 'let me charge',
            after: 'my phone behind the counter.',
          },
          {
            id: '140-t3',
            before: 'That funny story',
            cue: 'made / everyone / laugh',
            accepted: ['made everyone laugh'],
            displayAnswer: 'made everyone laugh',
            after: 'during the team lunch.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Mid-action sights and sounds: watch / hear / catch + -ing',
        instruction: 'Tap the mid-action form after the sense verb.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How was the salon in Omotesando?',
          before: 'Relaxing! Hana watched the stylist',
          options: ['trimming', 'to trim'],
          circled: 'trimming',
          after: 'her bangs so neatly.',
        },
        slashItems: [
          {
            id: '140-s4',
            speakerA: 'Did you hear music in the hallway?',
            before: 'Yeah, I heard my neighbor',
            options: ['playing', 'to play', 'played'],
            correct: 'playing',
            after: 'guitar softly.',
          },
          {
            id: '140-s5',
            speakerA: 'Where did all the red bean snacks go?',
            before: 'I caught Taro',
            options: ['eating', 'to eat', 'ate'],
            correct: 'eating',
            after: 'the last bun in the break room!',
          },
          {
            id: '140-s6',
            speakerA: 'What was everyone staring at in the bakery window?',
            before: 'They were watching the baker',
            options: ['glazing', 'to glaze', 'glazed'],
            correct: 'glazing',
            after: 'hot cinnamon rolls.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '140-own',
      cue: 'Write one sentence about someone letting, making, asking, or reminding another person to do something.',
      example: 'My manager let us leave early today, and she reminded me to take an umbrella.',
      placeholder: 'e.g. My friend let me borrow his bike for the afternoon.',
      checkRule: {
        groups: [
          [
            '\\b(let|lets|letting|make|makes|made|making)\\s+[a-z]+\\s+[a-z]+\\b',
            '\\b(ask|asks|asked|allow|allows|allowed|remind|reminds|reminded|want|wants|wanted)\\s+[a-z]+\\s+to\\s+[a-z]+\\b',
            '\\b(watch|watches|watched|hear|hears|heard|catch|caught|see|saw)\\s+[a-z]+(\\s+[a-z]+)?\\s+[a-z]+ing\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use let/make + person + plain verb, ask/allow/remind + person + to + verb, or watch/hear + person + -ing.',
        success: 'Clean verb pairing! Remember: allow takes "to," while let and make drop "to."',
      },
    },
  },

  /* =====================================================================
   * 141. Two-target actions
   * ===================================================================== */
  {
    id: '141',
    number: 141,
    sectionId: 9,
    stage: 4,
    title: 'Two-target actions',
    subtitle: 'With full nouns, either order works (sent Yuki the slides or sent the slides to Yuki).',
    patternPreview: 'sent the slides to Yuki vs. sent it to Yuki',
    coverLeft: 'assets/grammar/ch-141-a.jpg',
    coverRight: 'assets/grammar/ch-141-b.jpg',
    searchTerms:
      '141 141 two-target actions sent the slides to yuki vs. sent it to yuki 1. with full nouns, either order works (sent yuki the slides or sent the slides to yuki). 2. when the item is it / them, put it first (handed it to them, never ',
    colorKey: {
      aLabel: 'Item sent or made',
      bLabel: 'Person receiving',
    },
    points: [
      {
        number: 1,
        title: 'Two valid orders with full item names',
        explain:
          'When you name the full item, put the person first (sent Yuki the slides) OR use to / for (sent the slides to Yuki).',
        image: {
          src: 'assets/grammar/ch-141-a.jpg',
          alt: 'Maya setting a colorful wrapped box of Kyoto sweets onto her team table',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ken sent ' },
              { text: 'Yuki', tone: 'b', arrow: 'person first', align: 'right' },
              { text: ' ' },
              { text: 'the updated slides', tone: 'a', arrow: 'item second', pos: 'top', align: 'center' },
              { text: ' before the Tokyo call.' },
            ],
          },
          {
            parts: [
              { text: 'Ken sent ' },
              { text: 'the updated slides', tone: 'a', arrow: 'item first', align: 'right' },
              { text: ' ' },
              { text: 'to Yuki', tone: 'b', arrow: 'to + person', pos: 'top', align: 'center' },
              { text: ' before the Tokyo call.' },
            ],
          },
        ],
        build: {
          caption: 'Full item = two orders; short it / them = ONE order only',
          headers: [
            { label: 'Order' },
            { label: 'Example' },
            { label: 'Works?' },
          ],
          rows: [
            [
              { text: 'Person + full item' },
              { text: 'sent Yuki the slides', tone: 'b' },
              { text: 'Yes!' },
            ],
            [
              { text: 'Full item + to/for + person' },
              { text: 'sent the slides to Yuki', tone: 'a' },
              { text: 'Yes!' },
            ],
            [
              { text: 'it / them + to/for + person' },
              { text: 'sent it to Yuki', tone: 'a' },
              { text: 'Yes!' },
            ],
            [
              { text: 'Person + it / them' },
              { text: 'sent Yuki it' },
              { text: 'NO! Never say this.' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hana gave ' },
              { text: 'Sam', tone: 'b' },
              { text: ' ' },
              { text: 'a spare Suica card', tone: 'a' },
              { text: ' at the airport.' },
            ],
          },
          {
            parts: [
              { text: 'Hana gave ' },
              { text: 'a spare Suica card', tone: 'a' },
              { text: ' ' },
              { text: 'to Sam', tone: 'b' },
              { text: ' at the airport.' },
            ],
          },
          {
            parts: [
              { text: 'Taro cooked ' },
              { text: 'his roommates', tone: 'b' },
              { text: ' ' },
              { text: 'a big pot of curry', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you share the Kyoto itinerary with everyone?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yep! I sent ' },
              { text: 'the whole team', tone: 'b' },
              { text: ' ' },
              { text: 'the final map', tone: 'a' },
              { text: ' this morning.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'When the item is it or them, put it FIRST',
        explain:
          'When the item becomes short it or them, ALWAYS put it or them first, followed by to or for.',
        image: {
          src: 'assets/grammar/ch-141-b.jpg',
          alt: 'Coworkers passing a wrapped Kyoto souvenir box happily across a bright office desk',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Maya brought Kyoto sweets and handed ' },
              { text: 'them', tone: 'a', arrow: 'put "them" first', align: 'right' },
              { text: ' ' },
              { text: 'to her team', tone: 'b', arrow: 'to + receiver', pos: 'top', align: 'center' },
              { text: ' right away.' },
            ],
          },
          {
            parts: [
              { text: 'The updated budget is ready, so I will email ' },
              { text: 'it', tone: 'a', arrow: 'put "it" first', align: 'right' },
              { text: ' ' },
              { text: 'to you', tone: 'b', arrow: 'to + person', pos: 'top', align: 'center' },
              { text: ' tonight.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Tiny words like "it" and "them" feel awkward stuck at the end, so put them first ("send it to Yuki," never "send Yuki it"). Also always say "explain the plan to me," never "explain me the plan."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'You dropped your train pass! Let me pass ' },
              { text: 'it', tone: 'a' },
              { text: ' ' },
              { text: 'to you', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi found those rare tea tins and bought ' },
              { text: 'them', tone: 'a' },
              { text: ' ' },
              { text: 'for her parents', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Could you explain ' },
              { text: 'the transfer route', tone: 'a' },
              { text: ' ' },
              { text: 'to me', tone: 'b' },
              { text: ' one more time?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where is the signed apartment lease?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I scanned the page and emailed ' },
              { text: 'it', tone: 'a' },
              { text: ' ' },
              { text: 'to the landlord', tone: 'b' },
              { text: ' at noon.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Choosing to (handing over) vs. for (doing a favor)',
        explain:
          'Use to when passing something along (give, send, lend, show), and use for when doing a favor (buy, cook, save).',
        heroes: [
          {
            parts: [
              { text: 'Haruka lent ' },
              { text: 'her spare umbrella', tone: 'a', arrow: 'handed over', align: 'right' },
              { text: ' ' },
              { text: 'to Sam', tone: 'b', arrow: 'use "to"', pos: 'top', align: 'center' },
              { text: ' at the station exit.' },
            ],
          },
          {
            parts: [
              { text: 'Maya bought ' },
              { text: 'a box of Kyoto sweets', tone: 'a', arrow: 'kind favor', align: 'right' },
              { text: ' ' },
              { text: 'for her team', tone: 'b', arrow: 'use "for"', pos: 'top', align: 'center' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Ren saved ' },
              { text: 'two window seats', tone: 'a' },
              { text: ' ' },
              { text: 'for us', tone: 'b' },
              { text: ' at the back of the cafe.' },
            ],
          },
          {
            parts: [
              { text: 'Could you show ' },
              { text: 'that shortcut', tone: 'a' },
              { text: ' ' },
              { text: 'to me', tone: 'b' },
              { text: ' on the map?' },
            ],
          },
          {
            parts: [
              { text: 'Mina made ' },
              { text: 'a warm mug of matcha', tone: 'a' },
              { text: ' ' },
              { text: 'for her sister', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you get seats at the ramen counter?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I saved ' },
              { text: 'the corner stool', tone: 'a' },
              { text: ' ' },
              { text: 'for you', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'With full item names, either order works (sent Yuki the slides OR sent the slides to Yuki).',
      'When the item is it or them, always put it first (handed them to her team, never handed her them).',
      'Use to when passing something along (give, send, lend) and for when doing a favor (buy, cook, save).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Clean word order (and the "explain" trap)',
        instruction: 'Tap the natural order.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'This station transfer looks confusing.',
          before: 'Could you',
          options: ['explain the route to me', 'explain me the route'],
          circled: 'explain the route to me',
          after: '?',
        },
        slashItems: [
          {
            id: '141-s1',
            speakerA: 'Did Yuki get the new schedule?',
            before: 'Yes, I',
            options: ['sent the slides to Yuki', 'sent to Yuki the slides', 'sent Yuki to the slides'],
            correct: 'sent the slides to Yuki',
            after: 'before lunch.',
          },
          {
            id: '141-s2',
            speakerA: 'How does the ticket refund work?',
            before: 'The clerk',
            options: ['explained the rule to us', 'explained us the rule', 'explained us to the rule'],
            correct: 'explained the rule to us',
            after: 'very clearly.',
          },
          {
            id: '141-s3',
            speakerA: 'Did Maya bring souvenirs from Kyoto?',
            before: 'Yes, she',
            options: ['brought her team sweets', 'brought to her team sweets', 'brought sweets her team'],
            correct: 'brought her team sweets',
            after: 'from Uji.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Putting short it / them FIRST',
        instruction: 'Rewrite with it or them first, followed by to or for + person.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The box is ready, so please hand',
          cue: 'it / them',
          answer: 'it to them',
          after: 'right away.',
        },
        transformItems: [
          {
            id: '141-t1',
            before: 'I finished the report and sent',
            cue: 'it / Yuki',
            accepted: ['it to Yuki', 'it to yuki'],
            displayAnswer: 'it to Yuki',
            after: 'at five.',
          },
          {
            id: '141-t2',
            before: 'Those cookies are fresh! Did you bake',
            cue: 'them / us',
            accepted: ['them for us'],
            displayAnswer: 'them for us',
            after: '?',
          },
          {
            id: '141-t3',
            before: 'My umbrella is dry, so I will lend',
            cue: 'it / you',
            accepted: ['it to you'],
            displayAnswer: 'it to you',
            after: 'for the walk home.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Choosing to (handing over) vs. for (doing a favor)',
        instruction: 'Tap to or for to match the verb.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Who is that matcha box for?',
          before: 'Maya bought it',
          options: ['for', 'to'],
          circled: 'for',
          after: 'her Tokyo teammates.',
        },
        slashItems: [
          {
            id: '141-s4',
            speakerA: 'Can I see your Kyoto photos?',
            before: 'Sure! Let me show them',
            options: ['to', 'for'],
            correct: 'to',
            after: 'you right now.',
          },
          {
            id: '141-s5',
            speakerA: 'Why did you grab two counter stools?',
            before: 'I saved one',
            options: ['for', 'to'],
            correct: 'for',
            after: 'Ken since his train is two minutes away.',
          },
          {
            id: '141-s6',
            speakerA: 'Where did my portable charger go?',
            before: 'You lent it',
            options: ['to', 'for'],
            correct: 'to',
            after: 'Haruka before the presentation!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '141-own',
      cue: 'Write one sentence about sending, lending, buying, or saving something using [item] + to / for + [person].',
      example: 'I bought a box of matcha cookies for my coworkers and handed it to them this morning.',
      placeholder: 'e.g. I sent the Kyoto map to my friend last night.',
      checkRule: {
        groups: [
          [
            '\\b(sent|send|gave|give|handed|hand|lent|lend|showed|show|emailed|email|explained|explain|passed|pass)\\b.+\\bto\\s+[a-z]+\\b',
            '\\b(bought|buy|made|make|cooked|cook|saved|save|baked|bake|picked|pick|got|get)\\b.+\\bfor\\s+[a-z]+\\b',
          ],
        ],
        minWords: 5,
        hint: 'Pair a passing verb (send, give, lend, show, hand) with "to [person]", or a favor verb (buy, make, save, cook) with "for [person]".',
        success: 'Smooth double-target line! Putting it / them first with to or for always sounds crisp.',
      },
    },
  },
]
