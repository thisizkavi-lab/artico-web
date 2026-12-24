import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 038: Happening right now
   * ===================================================================== */
  {
    id: '038',
    number: 38,
    sectionId: 3,
    stage: 2,
    title: 'Happening right now',
    subtitle: 'Use am / is / are + -ing for actions happening right now.',
    patternPreview: 'am / is / are + -ing',
    coverLeft: 'assets/grammar/ch-038-a.jpg',
    coverRight: 'assets/grammar/ch-038-b.jpg',
    searchTerms:
      '038 38 happening right now am / is / are + -ing 1. use am / is / are + -ing for actions happening right now. 2. spelling: drop silent -e (taking), double short final letter (cutting). 3. add not after am / is',
    colorKey: {
      aLabel: 'am / is / are (+ not)',
      bLabel: 'action + -ing',
    },
    points: [
      {
        number: 1,
        title: 'Use am / is / are + -ing',
        explain: 'Use am, is, or are plus an -ing word for actions happening right now.',
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'is', tone: 'a', arrow: 'be helper', pos: 'top' },
              { text: ' ' },
              { text: 'holding', tone: 'b', arrow: 'happening now', align: 'right' },
              { text: ' his IC card at the gate.' },
            ],
          },
          {
            parts: [
              { text: 'We' },
              { text: "'re", tone: 'a', arrow: 'short for are', align: 'right' },
              { text: ' ' },
              { text: 'waiting', tone: 'b', arrow: 'action + -ing', pos: 'top' },
              { text: ' on platform two.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-038-a.jpg',
          alt: 'Ken holding his IC card at a bright station ticket gate',
          tone: 'a',
        },
        build: {
          caption: 'How to build it',
          headers: [
            { label: 'Person' },
            { label: 'am / is / are', tone: 'a' },
            { label: 'Action + -ing', tone: 'b' },
            { label: 'Rest' },
          ],
          rows: [
            [
              { text: 'I' },
              { text: "am ('m)", tone: 'a' },
              { text: 'eating', tone: 'b' },
              { text: 'hot ramen.' },
            ],
            [
              { text: 'Ken / She' },
              { text: "is ('s)", tone: 'a' },
              { text: 'holding', tone: 'b' },
              { text: 'his IC card.' },
            ],
            [
              { text: 'You / We / They' },
              { text: "are ('re)", tone: 'a' },
              { text: 'waiting', tone: 'b' },
              { text: 'for the train.' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'An -ing word alone cannot carry a sentence, so never drop am, is, or are. Say "I\'m eating ramen," never "I eating ramen."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I' },
              { text: "'m", tone: 'a' },
              { text: ' ' },
              { text: 'drinking', tone: 'b' },
              { text: ' iced matcha by the window.' },
            ],
          },
          {
            parts: [
              { text: 'The express train ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'arriving', tone: 'b' },
              { text: ' at Shinjuku.' },
            ],
          },
          {
            parts: [
              { text: 'Hana and Sora ' },
              { text: 'are', tone: 'a' },
              { text: ' ' },
              { text: 'ordering', tone: 'b' },
              { text: ' rice balls.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where are you right now, Ken?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I' },
              { text: "'m", tone: 'a' },
              { text: ' ' },
              { text: 'walking', tone: 'b' },
              { text: ' out of the east exit now.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Clean -ing spelling',
        explain: 'Drop a silent -e before -ing. Double a short final letter like t, n, or m.',
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'taking', tone: 'b', arrow: 'drop silent -e', align: 'right' },
              { text: ' a photo of Tokyo Tower.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'cutting', tone: 'b', arrow: 'double the t', align: 'right' },
              { text: ' green onions for dinner.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-038-b.jpg',
          alt: 'Ren cutting fresh green onions on a wooden kitchen board',
          tone: 'b',
        },
        build: {
          caption: 'Quick -ing spelling rules',
          headers: [
            { label: 'Plain word' },
            { label: 'Spelling tweak' },
            { label: '-ing form', tone: 'b' },
          ],
          rows: [
            [{ text: 'hold / eat' }, { text: 'Just add -ing' }, { text: 'holding / eating', tone: 'b' }],
            [{ text: 'take / make' }, { text: 'Drop silent -e' }, { text: 'taking / making', tone: 'b' }],
            [{ text: 'cut / sit' }, { text: 'Double last letter' }, { text: 'cutting / sitting', tone: 'b' }],
            [{ text: 'run / swim' }, { text: 'Double last letter' }, { text: 'running / swimming', tone: 'b' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Maya ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'making', tone: 'b' },
              { text: ' fresh curry at home.' },
            ],
          },
          {
            parts: [
              { text: 'We' },
              { text: "'re", tone: 'a' },
              { text: ' ' },
              { text: 'sitting', tone: 'b' },
              { text: ' near the counter.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'running', tone: 'b' },
              { text: ' to catch the last bus.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Smells amazing! What are you cooking?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I' },
              { text: "'m", tone: 'a' },
              { text: ' ' },
              { text: 'making', tone: 'b' },
              { text: ' miso soup and ' },
              { text: 'cutting', tone: 'b' },
              { text: ' tofu.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Saying "not" right now',
        explain: 'Put not right after am, is, or are. The -ing word stays the same.',
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: "isn't", tone: 'a', arrow: 'is + not', align: 'right' },
              { text: ' ' },
              { text: 'wearing', tone: 'b', arrow: 'stays -ing', pos: 'top' },
              { text: ' his headphones today.' },
            ],
          },
          {
            parts: [
              { text: 'I' },
              { text: "'m not", tone: 'a', arrow: 'short negative', align: 'right' },
              { text: ' ' },
              { text: 'working', tone: 'b' },
              { text: ' this afternoon.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In fast speech, people also say "He\'s not working" or "They\'re not watching," and -ing often sounds like "-in\'" ("walkin\'"). Know it for listening, and write -ing.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'It ' },
              { text: "isn't", tone: 'a' },
              { text: ' ' },
              { text: 'raining', tone: 'b' },
              { text: ' in Shibuya anymore.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: "aren't", tone: 'a' },
              { text: ' ' },
              { text: 'watching', tone: 'b' },
              { text: ' TV right now.' },
            ],
          },
          {
            parts: [
              { text: 'I' },
              { text: "'m not", tone: 'a' },
              { text: ' ' },
              { text: 'carrying', tone: 'b' },
              { text: ' my laptop today.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Sorry to call! Are you busy at your desk?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No worries! I' },
              { text: "'m not", tone: 'a' },
              { text: ' ' },
              { text: 'working', tone: 'b' },
              { text: ' right now.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Use am, is, or are + -ing for actions happening right now (I'm eating ramen).",
      'Drop silent -e (taking) and double short final letters (cutting, sitting) before -ing.',
      "Put not right after am, is, or are to make negatives (I'm not working).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick am, is, or are + -ing',
        instruction: 'Tap the right words for what is happening right now.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Where is Ken?',
          before: 'He',
          options: ['is holding', 'holding'],
          circled: 'is holding',
          after: 'his IC card at the gate.',
        },
        slashItems: [
          {
            id: '038-s1',
            speakerA: 'Can you talk for a minute?',
            before: 'Sure, I',
            options: ["'m waiting", 'waiting'],
            correct: "'m waiting",
            after: 'for the train right now.',
          },
          {
            id: '038-s2',
            speakerA: 'Where are Hana and Aoi?',
            before: 'They',
            options: ['is buying', 'are buying'],
            correct: 'are buying',
            after: 'coffee at the convenience store.',
          },
          {
            id: '038-s3',
            speakerA: 'What is Yuki doing?',
            before: 'She',
            options: ['is reading', 'are reading'],
            correct: 'is reading',
            after: 'the station map.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Spell the -ing form',
        instruction: 'Change each plain word to its clean -ing form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'take',
          answer: 'taking',
        },
        transformItems: [
          {
            id: '038-t1',
            before: 'Ren is',
            cue: 'cut',
            accepted: ['cutting'],
            displayAnswer: 'cutting',
            after: 'green onions.',
          },
          {
            id: '038-t2',
            before: 'Maya is',
            cue: 'make',
            accepted: ['making'],
            displayAnswer: 'making',
            after: 'matcha tea.',
          },
          {
            id: '038-t3',
            before: 'We are',
            cue: 'sit',
            accepted: ['sitting'],
            displayAnswer: 'sitting',
            after: 'by the window.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Make it negative',
        instruction: 'Flip each sentence to say it is NOT happening right now.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'He is wearing headphones.',
          answer: "He isn't wearing headphones.",
        },
        transformItems: [
          {
            id: '038-t4',
            cue: 'Ken is wearing his jacket.',
            accepted: ["Ken isn't wearing his jacket", 'Ken is not wearing his jacket', "Ken's not wearing his jacket"],
            displayAnswer: "Ken isn't wearing his jacket.",
          },
          {
            id: '038-t5',
            cue: 'I am working today.',
            accepted: ["I'm not working today", 'I am not working today'],
            displayAnswer: "I'm not working today.",
          },
          {
            id: '038-t6',
            cue: 'They are waiting outside.',
            accepted: ["They aren't waiting outside", 'They are not waiting outside', "They're not waiting outside"],
            displayAnswer: "They aren't waiting outside.",
          },
        ],
      },
    ],
    yourTurn: {
      id: '038-own',
      cue: 'Write one sentence about what you are doing (or not doing) right now.',
      example: "I'm sitting at a quiet cafe and drinking iced tea.",
      placeholder: "I'm ... right now.",
      checkRule: {
        groups: [
          ["\\b(am|is|are|isn't|aren't)\\b|'(m|s|re)\\b"],
          ['\\b[a-z]{2,}ing\\b'],
        ],
        minWords: 4,
        hint: "Use am, is, or are (or 'm, 's, 're) plus an -ing action word.",
        success: 'Nice! You linked be and -ing cleanly.',
      },
    },
  },

  /* =====================================================================
   * 039: Asking about right now
   * ===================================================================== */
  {
    id: '039',
    number: 39,
    sectionId: 3,
    stage: 2,
    title: 'Asking about right now',
    subtitle: 'Put am / is / are before the person for yes/no checks (Are you waiting?).',
    patternPreview: 'Are you waiting?, Where is he running?',
    coverLeft: 'assets/grammar/ch-039-a.jpg',
    coverRight: 'assets/grammar/ch-039-b.jpg',
    searchTerms:
      '039 39 asking about right now are you waiting?, where is he running? 1. put am / is / are before the person for yes/no checks (are you waiting?). 2. put what / where / who / why at the front for details (where is ren running?).',
    colorKey: {
      aLabel: 'Question word + am / is / are',
      bLabel: 'action + -ing',
    },
    points: [
      {
        number: 1,
        title: 'Yes/no checks: Are you waiting?',
        explain: 'Move am, is, or are before the person to ask about right now.',
        heroes: [
          {
            parts: [
              { text: 'Are', tone: 'a', arrow: 'move to front', align: 'right' },
              { text: ' you ' },
              { text: 'waiting', tone: 'b', arrow: 'stays -ing', pos: 'top' },
              { text: ' for the express train?' },
            ],
          },
          {
            parts: [
              { text: 'Is', tone: 'a', arrow: 'is + he/she', align: 'right' },
              { text: ' Yuki ' },
              { text: 'working', tone: 'b' },
              { text: ' from home today?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-039-a.jpg',
          alt: 'Two friends looking at the train departure board while waiting on a platform',
          tone: 'a',
        },
        build: {
          caption: 'Flip be to the front',
          headers: [
            { label: 'am / is / are', tone: 'a' },
            { label: 'Person' },
            { label: 'Action + -ing', tone: 'b' },
            { label: 'Short reply' },
          ],
          rows: [
            [{ text: 'Are', tone: 'a' }, { text: 'you' }, { text: 'waiting?', tone: 'b' }, { text: 'Yes, I am.' }],
            [{ text: 'Is', tone: 'a' }, { text: 'Yuki' }, { text: 'working?', tone: 'b' }, { text: "No, she isn't." }],
            [{ text: 'Are', tone: 'a' }, { text: 'they' }, { text: 'eating?', tone: 'b' }, { text: 'Yes, they are.' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In short positive replies, keep the full word: say "Yes, I am" or "Yes, she is," never "Yes, I\'m." Short forms work only in negatives ("No, she isn\'t").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Are', tone: 'a' },
              { text: ' you ' },
              { text: 'heading', tone: 'b' },
              { text: ' to Shibuya now?' },
            ],
          },
          {
            parts: [
              { text: 'Is', tone: 'a' },
              { text: ' it ' },
              { text: 'raining', tone: 'b' },
              { text: ' outside?' },
            ],
          },
          {
            parts: [
              { text: 'Are', tone: 'a' },
              { text: ' Ken and Sam ' },
              { text: 'studying', tone: 'b' },
              { text: ' at the library?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are', tone: 'a' },
              { text: ' you ' },
              { text: 'waiting', tone: 'b' },
              { text: ' near Hachiko?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I ' },
              { text: 'am', tone: 'a' },
              { text: '! I see you waving!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Open questions: Where is he running?',
        explain: 'Put What, Where, Who, or Why first, then am, is, or are.',
        heroes: [
          {
            parts: [
              { text: 'Where is', tone: 'a', arrow: 'question + is', align: 'right' },
              { text: ' Ren ' },
              { text: 'running', tone: 'b', arrow: 'happening now', pos: 'top' },
              { text: ' with two umbrellas?' },
            ],
          },
          {
            parts: [
              { text: 'What are', tone: 'a', arrow: 'never use do', align: 'right' },
              { text: ' you ' },
              { text: 'eating', tone: 'b' },
              { text: ' for lunch?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-039-b.jpg',
          alt: 'Ren hurrying down a wet street carrying two colorful umbrellas',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Never mix do or does with -ing. Say "What are you eating?" instead of "What do you eating?"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Who are', tone: 'a' },
              { text: ' you ' },
              { text: 'texting', tone: 'b' },
              { text: ' right now?' },
            ],
          },
          {
            parts: [
              { text: 'Why is', tone: 'a' },
              { text: ' that line ' },
              { text: 'moving', tone: 'b' },
              { text: ' so slowly?' },
            ],
          },
          {
            parts: [
              { text: 'What is', tone: 'a' },
              { text: ' Mina ' },
              { text: 'baking', tone: 'b' },
              { text: ' in the kitchen?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where is', tone: 'a' },
              { text: ' Ren ' },
              { text: 'running', tone: 'b' },
              { text: ' with two umbrellas?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He' },
              { text: "'s", tone: 'a' },
              { text: ' ' },
              { text: 'meeting', tone: 'b' },
              { text: ' his sister at the station!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Move am, is, or are before the person for yes/no questions (Are you waiting?).',
      'Put What, Where, Who, or Why first, then am, is, or are (Where is Ren running?).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Yes/no questions right now',
        instruction: 'Tap the right starter for each right-now question.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['Are you waiting', 'Do you waiting'],
          circled: 'Are you waiting',
          after: 'for the train?',
        },
        slashItems: [
          {
            id: '039-s1',
            before: '',
            options: ['Is Ken working', 'Does Ken working'],
            correct: 'Is Ken working',
            after: 'at the Shibuya office today?',
          },
          {
            id: '039-s2',
            before: '',
            options: ['Are they ordering', 'Do they ordering'],
            correct: 'Are they ordering',
            after: 'ramen right now?',
          },
          {
            id: '039-s3',
            speakerA: 'Is it snowing in Hokkaido?',
            before: 'Yes, it',
            options: ['is.', 'does.'],
            correct: 'is.',
            after: '',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build open questions',
        instruction: 'Turn each cue into a natural right-now question.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Where / Ren / run',
          answer: 'Where is Ren running?',
        },
        transformItems: [
          {
            id: '039-t1',
            cue: 'What / you / eat',
            accepted: ['What are you eating', 'What are you eating?'],
            displayAnswer: 'What are you eating?',
          },
          {
            id: '039-t2',
            cue: 'Who / Yuki / call',
            accepted: ['Who is Yuki calling', 'Who is Yuki calling?', "Who's Yuki calling", "Who's Yuki calling?"],
            displayAnswer: 'Who is Yuki calling?',
          },
          {
            id: '039-t3',
            cue: 'Why / they / laugh',
            accepted: ['Why are they laughing', 'Why are they laughing?'],
            displayAnswer: 'Why are they laughing?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '039-own',
      cue: 'Ask a friend one question about what they are doing right now.',
      example: 'Where are you going with that huge tote bag?',
      placeholder: 'What are you ...?',
      checkRule: {
        groups: [
          ['\\b(am|is|are)\\b'],
          ['\\b[a-z]{2,}ing\\b'],
          ['\\?'],
        ],
        minWords: 4,
        hint: 'Use am, is, or are before the person, an -ing word, and a question mark.',
        success: 'Spot on! That sounds super natural in everyday chat.',
      },
    },
  },

  /* =====================================================================
   * 040: Action words vs. feeling and thinking words
   * ===================================================================== */
  {
    id: '040',
    number: 40,
    sectionId: 3,
    stage: 2,
    title: 'Action words vs. feeling and thinking words',
    subtitle: 'Use -ing with visible actions happening now (drinking, walking).',
    patternPreview: 'is drinking vs. loves / knows',
    coverLeft: 'assets/grammar/ch-040-a.jpg',
    coverRight: 'assets/grammar/ch-040-b.jpg',
    searchTerms:
      '040 40 action words vs. feeling and thinking words is drinking vs. loves / knows 1. use -ing with visible actions happening now (drinking, walking). 2. keep feeling, thinking, and owning words (love, want, know, like, have) out of -ing even ',
    colorKey: {
      aLabel: 'Visible action (be + -ing)',
      bLabel: 'Feeling / thinking / owning (plain)',
    },
    points: [
      {
        number: 1,
        title: 'Visible actions take -ing',
        explain: 'Use am, is, or are + -ing for actions you can watch happening right now.',
        heroes: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'is drinking', tone: 'a', arrow: 'visible action', align: 'right' },
              { text: ' an iced matcha latte.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'is walking', tone: 'a', arrow: 'can watch it', align: 'right' },
              { text: ' toward the south exit.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-040-a.jpg',
          alt: 'Aoi sipping an iced matcha latte by a sunny cafe window',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'is reading', tone: 'a' },
              { text: ' a manga on the sofa.' },
            ],
          },
          {
            parts: [
              { text: 'They' },
              { text: "'re cooking", tone: 'a' },
              { text: ' gyoza together.' },
            ],
          },
          {
            parts: [
              { text: 'The barista ' },
              { text: 'is pouring', tone: 'a' },
              { text: ' steamed milk.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What is Aoi doing at the table?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She' },
              { text: "'s drinking", tone: 'a' },
              { text: ' matcha and ' },
              { text: 'writing', tone: 'a' },
              { text: ' postcards.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Keep feeling, thinking, and owning words plain',
        explain: 'Keep words like love, want, know, like, and have plain, even right now.',
        heroes: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'is drinking', tone: 'a', arrow: 'action now', pos: 'top' },
              { text: ' matcha, and she ' },
              { text: 'loves', tone: 'b', arrow: 'feeling: no -ing', align: 'left' },
              { text: ' this quiet cafe.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'know', tone: 'b', arrow: 'thinking: plain', align: 'right' },
              { text: ' that ramen shop, and I ' },
              { text: 'want', tone: 'b', arrow: 'no -ing here', align: 'left' },
              { text: ' a bowl now.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-040-b.jpg',
          alt: 'Warm cozy Japanese cafe corner with a wooden table and steaming cup',
          tone: 'b',
        },
        build: {
          caption: 'Action vs. inside-the-head words',
          headers: [
            { label: 'Visible action (use -ing)', tone: 'a' },
            { label: 'Keep plain (no -ing)', tone: 'b' },
          ],
          rows: [
            [{ text: 'is drinking / is eating', tone: 'a' }, { text: 'loves / likes / hates', tone: 'b' }],
            [{ text: 'is walking / is running', tone: 'a' }, { text: 'wants / needs', tone: 'b' }],
            [{ text: 'is reading / is talking', tone: 'a' }, { text: 'knows / remembers / understands', tone: 'b' }],
            [{ text: 'is buying / is carrying', tone: 'a' }, { text: 'has / owns', tone: 'b' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Feeling and knowing words are steady states, not start-and-stop actions, so keep know, want, love, like, and have plain (unlike Japanese "~te iru"). Casual speech bends this for right-now excitement: "I\'m loving this ramen!"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'know', tone: 'b' },
              { text: ' the owner of that bakery in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Sora ' },
              { text: 'wants', tone: 'b' },
              { text: ' a cold bottle of green tea right now.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has', tone: 'b' },
              { text: ' two umbrellas at the office.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you ' },
              { text: 'know', tone: 'b' },
              { text: ' the cafe Aoi is visiting?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I ' },
              { text: 'love', tone: 'b' },
              { text: ' their cheesecake, and I ' },
              { text: 'want', tone: 'b' },
              { text: ' some now!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use be + -ing for visible actions happening right now (Aoi is drinking matcha).',
      'Keep feeling, thinking, and owning words plain, even right now (I know him. I want water).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Write the right-now action',
        instruction: 'Use am, is, or are + -ing for each visible action.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Aoi',
          cue: 'drink',
          answer: 'is drinking',
          after: 'iced matcha.',
        },
        transformItems: [
          {
            id: '040-t1',
            before: 'Ken',
            cue: 'walk',
            accepted: ['is walking', "'s walking"],
            displayAnswer: 'is walking',
            after: 'to Shibuya Station.',
          },
          {
            id: '040-t2',
            before: 'We',
            cue: 'wait',
            accepted: ['are waiting', "'re waiting"],
            displayAnswer: 'are waiting',
            after: 'for our table.',
          },
          {
            id: '040-t3',
            before: 'Hana',
            cue: 'eat',
            accepted: ['is eating', "'s eating"],
            displayAnswer: 'is eating',
            after: 'a warm melonpan.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Keep feeling and thinking words plain',
        instruction: 'Tap the natural English form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Does Aoi enjoy that cafe?',
          before: 'Yes, she',
          options: ['loves', 'is loving'],
          circled: 'loves',
          after: 'the quiet music there.',
        },
        slashItems: [
          {
            id: '040-s1',
            speakerA: 'Are you hungry right now?',
            before: 'Yes, I',
            options: ['want', 'am wanting'],
            correct: 'want',
            after: 'hot udon!',
          },
          {
            id: '040-s2',
            speakerA: 'Have you met Sam before?',
            before: 'Yes, I',
            options: ['know', 'am knowing'],
            correct: 'know',
            after: 'him from our Osaka office.',
          },
          {
            id: '040-s3',
            speakerA: 'Can Ken lend us a charger?',
            before: 'Sure, he',
            options: ['has', 'is having'],
            correct: 'has',
            after: 'an extra one in his bag.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '040-own',
      cue: 'Write one sentence with an -ing action happening now and one plain word like love, want, or know.',
      example: "I'm sitting on the train now, and I want a hot coffee.",
      placeholder: "I'm ... now, and I want / love / know ...",
      checkRule: {
        groups: [
          ["\\b(am|is|are)\\b|'(m|s|re)\\b"],
          ['\\b[a-z]{2,}ing\\b'],
          ['\\b(love|loves|like|likes|want|wants|know|knows|need|needs|have|has|hate|hates|remember|remembers|understand|understands)\\b'],
        ],
        minWords: 6,
        hint: 'Include one be + -ing action and one plain word (love, like, want, need, know, or have).',
        success: 'Awesome contrast! Action in -ing, feeling or thinking word kept plain.',
      },
    },
  },

  /* =====================================================================
   * 041: Talking about your feelings
   * ===================================================================== */
  {
    id: '041',
    number: 41,
    sectionId: 3,
    stage: 2,
    title: 'Talking about your feelings',
    subtitle: "feel works smoothly with -ing (How are you feeling? / I'm feeling nervous).",
    patternPreview: 'How are you feeling?, really / so',
    coverLeft: 'assets/grammar/ch-041-a.jpg',
    coverRight: 'assets/grammar/ch-041-b.jpg',
    searchTerms:
      "041 41 talking about your feelings how are you feeling?, really / so 1. feel works smoothly with -ing (how are you feeling? / i'm feeling nervous). 2. or reply directly with be (i'm excited). 3. boost feelings with very / really ",
    colorKey: {
      aLabel: 'be feeling / am, is, are',
      bLabel: 'Booster + feeling word',
    },
    points: [
      {
        number: 1,
        title: 'Ask and reply with feel + -ing',
        explain: 'Feel works smoothly with -ing when you check in on someone right now.',
        heroes: [
          {
            parts: [
              { text: 'How ' },
              { text: 'are you feeling', tone: 'a', arrow: 'natural right now', align: 'right' },
              { text: ' before the contest?' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'is feeling', tone: 'a', arrow: 'be + feeling', align: 'right' },
              { text: ' ' },
              { text: 'nervous', tone: 'b', arrow: 'feeling word', pos: 'top' },
              { text: ' before karaoke.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-041-a.jpg',
          alt: 'Hana holding a microphone looking slightly nervous before singing',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: 'Why can feel take -ing? Both "I feel nervous" and "I\'m feeling nervous" work right now, but -ing sounds warmer and highlights a passing mood in the moment.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I' },
              { text: "'m feeling", tone: 'a' },
              { text: ' ' },
              { text: 'calm', tone: 'b' },
              { text: ' after a short walk.' },
            ],
          },
          {
            parts: [
              { text: 'Are you feeling', tone: 'a' },
              { text: ' ' },
              { text: 'sleepy', tone: 'b' },
              { text: ' after lunch?' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'is feeling', tone: 'a' },
              { text: ' ' },
              { text: 'confident', tone: 'b' },
              { text: ' about his talk.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How ' },
              { text: 'are you feeling', tone: 'a' },
              { text: ' before the karaoke contest?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Honestly, I' },
              { text: "'m feeling", tone: 'a' },
              { text: ' a little ' },
              { text: 'nervous', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Direct replies with am, is, are',
        explain: 'You can also skip feel and put the feeling word straight after be.',
        heroes: [
          {
            parts: [
              { text: 'Sam ' },
              { text: 'is', tone: 'a', arrow: 'straight with be', align: 'right' },
              { text: ' ' },
              { text: 'excited', tone: 'b', arrow: 'feeling word', pos: 'top' },
              { text: ' about the trip to Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'We' },
              { text: "'re", tone: 'a' },
              { text: ' ' },
              { text: 'relaxed', tone: 'b', arrow: 'no feel needed', align: 'right' },
              { text: ' after the hot spring.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-041-b.jpg',
          alt: 'Sam smiling excitedly on a sunny platform with his weekend backpack',
          tone: 'b',
        },
        build: {
          caption: 'Two easy ways to share feelings',
          headers: [
            { label: 'Style' },
            { label: 'Starter', tone: 'a' },
            { label: 'Booster', tone: 'b' },
            { label: 'Feeling', tone: 'b' },
          ],
          rows: [
            [{ text: 'With feel' }, { text: "I'm feeling", tone: 'a' }, { text: 'a little', tone: 'b' }, { text: 'nervous.', tone: 'b' }],
            [{ text: 'Direct' }, { text: 'Sam is', tone: 'a' }, { text: 'really', tone: 'b' }, { text: 'excited.', tone: 'b' }],
            [{ text: 'Direct' }, { text: "We're", tone: 'a' }, { text: 'so', tone: 'b' }, { text: 'happy.', tone: 'b' }],
            [{ text: 'Direct' }, { text: 'Yuki is', tone: 'a' }, { text: 'very', tone: 'b' }, { text: 'tired.', tone: 'b' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'I' },
              { text: "'m", tone: 'a' },
              { text: ' ' },
              { text: 'glad', tone: 'b' },
              { text: ' we caught the express train.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'surprised', tone: 'b' },
              { text: ' by the snow.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'is', tone: 'a' },
              { text: ' ' },
              { text: 'hungry', tone: 'b' },
              { text: ' after her shift.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you ready to sing next, Sam?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I' },
              { text: "'m", tone: 'a' },
              { text: ' ' },
              { text: 'excited', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Boost feelings with very, really, and so',
        explain: 'Put very, really, or so right before a feeling word to make it stronger.',
        heroes: [
          {
            parts: [
              { text: 'Sam is ' },
              { text: 'really', tone: 'b', arrow: 'boosts feeling', align: 'right' },
              { text: ' ' },
              { text: 'excited', tone: 'b' },
              { text: ' about tonight.' },
            ],
          },
          {
            parts: [
              { text: "I'm " },
              { text: 'so', tone: 'b', arrow: 'warm & strong', align: 'right' },
              { text: ' ' },
              { text: 'proud', tone: 'b' },
              { text: ' of our startup team!' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Put very before feeling words (very happy), never before a doing word. Say "I really like it," never "I very like it."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina is ' },
              { text: 'very tired', tone: 'b' },
              { text: ' after the long commute.' },
            ],
          },
          {
            parts: [
              { text: 'We are ' },
              { text: 'so happy', tone: 'b' },
              { text: ' to see you in Osaka!' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'really', tone: 'b' },
              { text: ' love this cozy matcha shop.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you enjoy the fireworks in Yokohama?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I ' },
              { text: 'really', tone: 'b' },
              { text: ' loved them, and everyone was ' },
              { text: 'so excited', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Ask "How are you feeling?" and answer with feel + -ing (I\'m feeling nervous).',
      'Or skip feel and put the feeling word right after am, is, or are (Sam is excited).',
      'Put very, really, or so before feeling words to boost them (so proud, really excited).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Check in with feel + -ing',
        instruction: 'Tap the natural question or reply.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'How',
          options: ['are you feeling', 'do you feeling'],
          circled: 'are you feeling',
          after: 'today?',
        },
        slashItems: [
          {
            id: '041-s1',
            speakerA: 'How is Hana before her speech?',
            before: 'She',
            options: ['is feeling', 'feeling'],
            correct: 'is feeling',
            after: 'nervous right now.',
          },
          {
            id: '041-s2',
            before: 'How',
            options: ['are you feeling', 'is you feeling'],
            correct: 'are you feeling',
            after: 'after the flight?',
          },
          {
            id: '041-s3',
            speakerA: 'Are you okay to keep walking?',
            before: 'Yes, I',
            options: ["'m feeling", 'am feel'],
            correct: "'m feeling",
            after: 'much better now.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Direct be + feeling replies',
        instruction: 'Build a short direct sentence with am, is, or are.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'Sam / excited',
          answer: 'Sam is excited.',
        },
        transformItems: [
          {
            id: '041-t1',
            cue: 'I / tired',
            accepted: ["I'm tired", 'I am tired'],
            displayAnswer: "I'm tired.",
          },
          {
            id: '041-t2',
            cue: 'Hana / nervous',
            accepted: ['Hana is nervous', "Hana's nervous"],
            displayAnswer: 'Hana is nervous.',
          },
          {
            id: '041-t3',
            cue: 'We / relaxed',
            accepted: ["We're relaxed", 'We are relaxed'],
            displayAnswer: "We're relaxed.",
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Pick the right booster',
        instruction: 'Tap the natural booster (watch out for very before doing words!).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I',
          options: ['really', 'very'],
          circled: 'really',
          after: 'like this quiet cafe.',
        },
        slashItems: [
          {
            id: '041-s4',
            before: 'Sam is',
            options: ['really excited', 'excited really'],
            correct: 'really excited',
            after: 'about the Hokkaido trip.',
          },
          {
            id: '041-s5',
            before: 'Hana',
            options: ['really enjoys', 'very enjoys'],
            correct: 'really enjoys',
            after: 'singing with friends.',
          },
          {
            id: '041-s6',
            before: "I'm",
            options: ['so glad', 'glad so'],
            correct: 'so glad',
            after: 'the rain stopped!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '041-own',
      cue: 'Tell a friend how you are feeling today using really, very, or so.',
      example: "I'm feeling really excited about my weekend trip.",
      placeholder: "I'm feeling really ... / I'm so ...",
      checkRule: {
        groups: [
          ["\\b(am|is|are|feel|feeling)\\b|'(m|s|re)\\b"],
          ['\\b(really|very|so|a little|a bit|pretty)\\b'],
        ],
        minWords: 4,
        hint: "Use I'm or I'm feeling plus a booster like really, very, or so.",
        success: 'Warm and natural! That sounds just like real everyday talk.',
      },
    },
  },

  /* =====================================================================
   * 042: Usually, or just now?
   * NOTE: Matches ch-042-a.jpg (walking on sunny sidewalk) & ch-042-b.jpg (stepping onto city bus in raincoat/umbrella)
   * ===================================================================== */
  {
    id: '042',
    number: 42,
    sectionId: 3,
    stage: 2,
    title: 'Usually, or just now?',
    subtitle: 'Regular habit + usually / often (I usually take the train).',
    patternPreview: "usually walk vs. today I'm taking",
    coverLeft: 'assets/grammar/ch-042-a.jpg',
    coverRight: 'assets/grammar/ch-042-b.jpg',
    searchTerms:
      "042 42 usually, or just now? usually walk vs. today i'm taking 1. regular habit + usually / often (i usually take the train). 2. temporary switch + today / this week + be + -ing (today i'm biking). 3. feeling/knowing words ",
    colorKey: {
      aLabel: 'Regular habit (plain / +s)',
      bLabel: 'Temporary switch (be + -ing)',
    },
    points: [
      {
        number: 1,
        title: 'Regular habits with usually or often',
        explain: 'Use the plain doing word (or +s) for habits you do regularly.',
        heroes: [
          {
            parts: [
              { text: 'Mina ' },
              { text: 'usually', tone: 'a', arrow: 'habit clue', pos: 'top' },
              { text: ' ' },
              { text: 'walks', tone: 'a', arrow: 'regular habit', align: 'right' },
              { text: ' to work along the sunny street.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'often', tone: 'a' },
              { text: ' ' },
              { text: 'walk', tone: 'a', arrow: 'plain for I', align: 'right' },
              { text: ' to the station on clear mornings.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-042-a.jpg',
          alt: 'Mina walking cheerfully down a sunny tree-lined sidewalk with a tote bag',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'usually takes', tone: 'a' },
              { text: ' the Yamanote Line to Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'often grab', tone: 'a' },
              { text: ' iced coffee before work.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'cooks', tone: 'a' },
              { text: ' dinner at home every weeknight.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How do you get to your office?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'usually walk', tone: 'a' },
              { text: ' along the tree-lined street.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'A temporary switch today or this week',
        explain: 'Switch to am, is, or are + -ing for a short change today or this week.',
        heroes: [
          {
            parts: [
              { text: 'Mina usually ' },
              { text: 'walks', tone: 'a', arrow: 'normal habit', pos: 'top' },
              { text: ', but today she' },
              { text: "'s taking", tone: 'b', arrow: 'switch today', align: 'right' },
              { text: ' the city bus.' },
            ],
          },
          {
            parts: [
              { text: 'This week', tone: 'b', arrow: 'temporary', align: 'right' },
              { text: ', Ken ' },
              { text: 'is biking', tone: 'b', arrow: 'short change', pos: 'top' },
              { text: ' along the river.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-042-b.jpg',
          alt: 'Mina in a raincoat holding a green umbrella stepping onto a city bus in the rain',
          tone: 'b',
        },
        build: {
          caption: 'Routine vs. short switch',
          headers: [
            { label: 'Time clue' },
            { label: 'Usual habit', tone: 'a' },
            { label: 'Temporary switch', tone: 'b' },
          ],
          rows: [
            [{ text: 'usually / today' }, { text: 'Mina walks to work.', tone: 'a' }, { text: "Today she's taking the bus.", tone: 'b' }],
            [{ text: 'on weekdays / this week' }, { text: 'Ken takes the train.', tone: 'a' }, { text: "This week he's biking.", tone: 'b' }],
            [{ text: 'every morning / right now' }, { text: 'I drink hot tea.', tone: 'a' }, { text: "Right now I'm drinking coffee.", tone: 'b' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'When today or this week breaks your normal routine, switch to be + -ing ("Today I\'m taking the bus," not "Today I take"). It signals "just for now," even outside this exact second.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I usually ' },
              { text: 'pack', tone: 'a' },
              { text: ' a bento, but today I' },
              { text: "'m buying", tone: 'b' },
              { text: ' ramen.' },
            ],
          },
          {
            parts: [
              { text: 'Hana usually ' },
              { text: 'works', tone: 'a' },
              { text: ' in Tokyo, but this week she' },
              { text: "'s working", tone: 'b' },
              { text: ' from Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Today it' },
              { text: "'s pouring", tone: 'b' },
              { text: ', so we' },
              { text: "'re taking", tone: 'b' },
              { text: ' a taxi.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hey Mina! You usually ' },
              { text: 'walk', tone: 'a' },
              { text: ' to work, right?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yeah, but it' },
              { text: "'s raining", tone: 'b' },
              { text: ' hard, so today I' },
              { text: "'m taking", tone: 'b' },
              { text: ' the bus.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Feeling and knowing words stay plain',
        explain: 'Even when talking about today, keep feeling and knowing words plain with no -ing.',
        heroes: [
          {
            parts: [
              { text: 'Today I' },
              { text: "'m taking", tone: 'b', arrow: 'action today', pos: 'top' },
              { text: ' the bus, and I ' },
              { text: 'need', tone: 'a', arrow: 'stays plain', align: 'left' },
              { text: ' my raincoat.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: "'s riding", tone: 'b' },
              { text: ' the bus now, and she ' },
              { text: 'knows', tone: 'a', arrow: 'no -ing here', align: 'right' },
              { text: ' every stop.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Today I' },
              { text: "'m staying", tone: 'b' },
              { text: ' inside because I ' },
              { text: 'hate', tone: 'a' },
              { text: ' cold rain.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'is trying', tone: 'b' },
              { text: ' matcha curry, and he ' },
              { text: 'loves', tone: 'a' },
              { text: ' it!' },
            ],
          },
          {
            parts: [
              { text: 'We' },
              { text: "'re visiting", tone: 'b' },
              { text: ' Osaka this week, and we ' },
              { text: 'want', tone: 'a' },
              { text: ' fresh takoyaki.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you okay waiting at the bus stop?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I ' },
              { text: 'have', tone: 'a' },
              { text: ' my umbrella, and the bus ' },
              { text: 'is coming', tone: 'b' },
              { text: ' now.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use plain doing words (or +s) for regular habits (Mina usually walks to work).',
      "Switch to be + -ing for a short change today or this week (Today she's taking the bus).",
      'Keep feeling and knowing words plain, even for today (I need my raincoat).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Routine or today?',
        instruction: 'Tap the form that matches the time clue.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Mina usually',
          options: ['walks', 'is walking'],
          circled: 'walks',
          after: 'to work on sunny days.',
        },
        slashItems: [
          {
            id: '042-s1',
            before: 'Ken often',
            options: ['takes', 'is taking'],
            correct: 'takes',
            after: 'the Yamanote Line.',
          },
          {
            id: '042-s2',
            before: 'It is pouring, so today Mina',
            options: ['takes', 'is taking'],
            correct: 'is taking',
            after: 'the city bus.',
          },
          {
            id: '042-s3',
            before: 'This week I',
            options: ['work', 'am working'],
            correct: 'am working',
            after: 'at our Kyoto branch.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Make a temporary switch',
        instruction: 'Complete today\'s switch with am, is, or are + -ing.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'She usually walks, but today she',
          cue: 'take',
          answer: 'is taking',
          after: 'the bus.',
        },
        transformItems: [
          {
            id: '042-t1',
            before: 'I usually take the train, but today I',
            cue: 'bike',
            accepted: ['am biking', "'m biking"],
            displayAnswer: 'am biking',
            after: 'to work.',
          },
          {
            id: '042-t2',
            before: 'Ken usually cooks, but tonight he',
            cue: 'eat',
            accepted: ['is eating', "'s eating"],
            displayAnswer: 'is eating',
            after: 'at a ramen shop.',
          },
          {
            id: '042-t3',
            before: 'They usually study at home, but this week they',
            cue: 'study',
            accepted: ['are studying', "'re studying"],
            displayAnswer: 'are studying',
            after: 'at the library.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Spot the plain feeling or knowing word',
        instruction: 'Tap the right form even in a "today" sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Today Mina is taking the bus, and she',
          options: ['needs', 'is needing'],
          circled: 'needs',
          after: 'her umbrella.',
        },
        slashItems: [
          {
            id: '042-s4',
            before: "Right now I'm resting at home, and I",
            options: ['want', 'am wanting'],
            correct: 'want',
            after: 'a hot cup of tea.',
          },
          {
            id: '042-s5',
            before: 'Mina is riding the bus today, and she',
            options: ['knows', 'is knowing'],
            correct: 'knows',
            after: 'the driver.',
          },
          {
            id: '042-s6',
            before: "This week we're visiting Nara, and we",
            options: ['love', 'are loving'],
            correct: 'love',
            after: 'the quiet parks.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '042-own',
      cue: 'Compare your usual habit with something you are doing differently today or this week.',
      example: "I usually walk to the station, but today I'm taking the bus.",
      placeholder: "I usually ..., but today I'm ...",
      checkRule: {
        groups: [
          ['\\b(usually|normally|often|always|every)\\b'],
          ['\\b(today|now|tonight|this week|this morning)\\b'],
          ['\\b[a-z]{2,}ing\\b'],
        ],
        minWords: 6,
        hint: 'Include a habit word (usually/often), a now word (today/this week), and an -ing action.',
        success: 'Clean contrast! Both the habit and today\'s switch shine.',
      },
    },
  },

  /* =====================================================================
   * 043: Saying you don't feel well
   * ===================================================================== */
  {
    id: '043',
    number: 43,
    sectionId: 3,
    stage: 2,
    title: "Saying you don't feel well",
    subtitle: "General: I'm sick, I don't feel well, I'm not feeling well.",
    patternPreview: "I'm sick, have a headache, my back hurts",
    coverLeft: 'assets/grammar/ch-043-a.jpg',
    coverRight: 'assets/grammar/ch-043-b.jpg',
    searchTerms:
      "043 43 saying you don't feel well i'm sick, have a headache, my back hurts 1. general: i'm sick, i don't feel well, i'm not feeling well. 2. specific: have a ...ache (headache, stomachache) or a pain in my .... 3. direct spot: my back ",
    colorKey: {
      aLabel: 'General / have a ...ache',
      bLabel: 'Body part + hurt / hurts',
    },
    points: [
      {
        number: 1,
        title: 'Saying you feel sick overall',
        explain: "Use I'm sick, I don't feel well, or I'm not feeling well.",
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: "isn't feeling well", tone: 'a', arrow: 'right now', align: 'right' },
              { text: ' today.' },
            ],
          },
          {
            parts: [
              { text: 'I' },
              { text: "'m sick", tone: 'a', arrow: 'US everyday word', align: 'right' },
              { text: ', so I am resting at home.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-043-a.jpg',
          alt: 'Ken resting on a sofa at home with a mug of hot lemon tea',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: "don't feel well", tone: 'a' },
              { text: ', so I might leave work early.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'is sick', tone: 'a' },
              { text: ' with a summer cold.' },
            ],
          },
          {
            parts: [
              { text: 'Are you ' },
              { text: 'feeling okay', tone: 'a' },
              { text: ' today?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Hey Ken, are you coming to the office?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sorry, I' },
              { text: "'m not feeling well", tone: 'a' },
              { text: ' today.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Specific aches: have a headache / a pain in my...',
        explain: 'Use have a + ...ache (headache, stomachache) or have a pain in my + spot.',
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has a', tone: 'a', arrow: 'use have + a', align: 'right' },
              { text: ' bad ' },
              { text: 'headache', tone: 'a', arrow: 'one word', pos: 'top' },
              { text: ' this morning.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'have a pain in my', tone: 'a', arrow: 'exact spot', align: 'right' },
              { text: ' left shoulder.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-043-b.jpg',
          alt: 'Ken gently rubbing his forehead beside a glass of water',
          tone: 'b',
        },
        build: {
          caption: 'Three clean ways to describe pain',
          headers: [
            { label: 'Pattern' },
            { label: 'Example' },
            { label: 'Tip' },
          ],
          rows: [
            [{ text: 'General', tone: 'a' }, { text: "I'm sick. / I don't feel well." }, { text: 'US prefers sick over ill.' }],
            [{ text: 'have a ...ache', tone: 'a' }, { text: 'I have a stomachache.' }, { text: 'Always keep a!' }],
            [{ text: 'a pain in my...', tone: 'a' }, { text: 'She has a pain in her neck.' }, { text: 'Works for any spot.' }],
            [{ text: 'part + hurt(s)', tone: 'b' }, { text: 'My back hurts. / My knees hurt.' }, { text: '1 = hurts, 2+ = hurt.' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Say "I have a headache," never "I am headache" or "My head is hurt." US English prefers "sick" and one-word "stomachache."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sora ' },
              { text: 'has a stomachache', tone: 'a' },
              { text: ' after eating too fast.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'have a toothache', tone: 'a' },
              { text: ', so I called the dentist.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'has a pain in his', tone: 'a' },
              { text: ' right ankle.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'What is wrong, Ken? Do you have a fever?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No fever, I just ' },
              { text: 'have a bad headache', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Direct spot: My back hurts',
        explain: 'Put the body part first, then hurts for one part or hurt for two.',
        heroes: [
          {
            parts: [
              { text: 'My back ' },
              { text: 'hurts', tone: 'b', arrow: 'one part: +s', align: 'right' },
              { text: ' from sitting on the train.' },
            ],
          },
          {
            parts: [
              { text: 'My knees ' },
              { text: 'hurt', tone: 'b', arrow: 'two parts: plain', align: 'right' },
              { text: ' after hiking Mount Takao.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use "hurts" for an ache right now ("My back hurts"). Saying "My back is hurt" sounds like an accident injury, and two body parts drop -s ("My knees hurt").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My throat ' },
              { text: 'hurts', tone: 'b' },
              { text: ' when I talk.' },
            ],
          },
          {
            parts: [
              { text: 'My feet ' },
              { text: 'hurt', tone: 'b' },
              { text: ' from walking around Kyoto all day.' },
            ],
          },
          {
            parts: [
              { text: 'His shoulder ' },
              { text: 'hurts', tone: 'b' },
              { text: ' after tennis practice.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Want to go running after work?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Maybe tomorrow, my knees ' },
              { text: 'hurt', tone: 'b' },
              { text: ' today.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Say "I\'m sick," "I don\'t feel well," or "I\'m not feeling well" when feeling unwell.',
      'Use have a + ...ache (have a headache) or have a pain in my + spot.',
      'Name the body part first, then hurts for one part or hurt for two (My knees hurt).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'General health lines',
        instruction: 'Tap the natural way to say you feel sick.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "Ken isn't",
          options: ['feeling well', 'feel well'],
          circled: 'feeling well',
          after: 'today.',
        },
        slashItems: [
          {
            id: '043-s1',
            before: "I'm staying home because I",
            options: ["don't feel well.", "am not feel well."],
            correct: "don't feel well.",
            after: '',
          },
          {
            id: '043-s2',
            before: 'Yuki is',
            options: ['sick', 'headache'],
            correct: 'sick',
            after: 'today, so she took the day off.',
          },
          {
            id: '043-s3',
            before: "I'm not",
            options: ['feeling well', 'feeling sick well'],
            correct: 'feeling well',
            after: 'this morning.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Use have a ...ache',
        instruction: 'Tap the right ache phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ken',
          options: ['has a headache', 'is headache'],
          circled: 'has a headache',
          after: 'right now.',
        },
        slashItems: [
          {
            id: '043-s4',
            before: 'I',
            options: ['have a stomachache.', 'am stomachache.'],
            correct: 'have a stomachache.',
            after: '',
          },
          {
            id: '043-s5',
            before: 'Hana',
            options: ['has a toothache.', 'has toothache.'],
            correct: 'has a toothache.',
            after: '',
          },
          {
            id: '043-s6',
            before: 'Ren has a pain',
            options: ['in his back.', 'at his back.'],
            correct: 'in his back.',
            after: '',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Say what hurts',
        instruction: 'Write "My ... hurts" (1 part) or "My ... hurt" (2+ parts).',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'back',
          answer: 'My back hurts.',
        },
        transformItems: [
          {
            id: '043-t1',
            cue: 'throat',
            accepted: ['My throat hurts'],
            displayAnswer: 'My throat hurts.',
          },
          {
            id: '043-t2',
            cue: 'knees',
            accepted: ['My knees hurt'],
            displayAnswer: 'My knees hurt.',
          },
          {
            id: '043-t3',
            cue: 'feet',
            accepted: ['My feet hurt'],
            displayAnswer: 'My feet hurt.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '043-own',
      cue: "Write a short message to a coworker saying you don't feel well and what hurts.",
      example: "I'm not feeling well today because I have a headache and my throat hurts.",
      placeholder: "I don't feel well today because ...",
      checkRule: {
        groups: [
          ["\\b(sick|don't feel well|not feeling well|headache|stomachache|toothache|backache|cold|fever|pain|hurt|hurts)\\b"],
        ],
        minWords: 4,
        hint: "Use a health phrase like I'm sick, I have a headache, or My ... hurts.",
        success: 'Clear and polite! Any coworker or clinic will understand right away.',
      },
    },
  },

  /* =====================================================================
   * 044: Talking about the weather and temperature
   * ===================================================================== */
  {
    id: '044',
    number: 44,
    sectionId: 3,
    stage: 2,
    title: 'Talking about the weather and temperature',
    subtitle: "Ask What's the weather like? and answer with It's + weather word (It's sunny).",
    patternPreview: "What's the weather like?, It's snowing",
    coverLeft: 'assets/grammar/ch-044-a.jpg',
    coverRight: 'assets/grammar/ch-044-b.jpg',
    searchTerms:
      "044 44 talking about the weather and temperature what's the weather like?, it's snowing 1. ask what's the weather like? and answer with it's + weather word (it's sunny). 2. falling right now: it's raining / snowing. 3. temperature: it's [number] de",
    colorKey: {
      aLabel: "It's + weather / degrees",
      bLabel: "It's + -ing / I'm freezing",
    },
    points: [
      {
        number: 1,
        title: "Ask What's the weather like? and reply with It's",
        explain: "Ask What's the weather like? and start your reply with It's plus a weather word.",
        heroes: [
          {
            parts: [
              { text: "What's the weather " },
              { text: 'like', tone: 'a', arrow: 'means "how is it?"', align: 'left' },
              { text: ' in Sapporo today?' },
            ],
          },
          {
            parts: [
              { text: "It's ", tone: 'a', arrow: 'always start It\'s', align: 'right' },
              { text: 'sunny', tone: 'a' },
              { text: ' and breezy by the bay.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-044-a.jpg',
          alt: 'Bright sunny afternoon with light breeze over Tokyo Bay',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: 'Here "like" means "how is it," not "enjoy." Always start weather replies with It\'s ("It\'s raining," never "Today is rain").',
        },
        moreExamples: [
          {
            parts: [
              { text: "It's cloudy", tone: 'a' },
              { text: ' and humid in Tokyo this morning.' },
            ],
          },
          {
            parts: [
              { text: "It's windy", tone: 'a' },
              { text: ' near the beach in Kamakura.' },
            ],
          },
          {
            parts: [
              { text: "It's chilly", tone: 'a' },
              { text: ' tonight, so bring a sweater.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "What's the weather " },
              { text: 'like', tone: 'a' },
              { text: ' in Osaka?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "It's sunny", tone: 'a' },
              { text: ' and warm here!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Falling right now: raining and snowing',
        explain: "When rain or snow is falling right now, say It's raining or It's snowing.",
        heroes: [
          {
            parts: [
              { text: "It's " },
              { text: 'snowing', tone: 'b', arrow: 'falling now', align: 'right' },
              { text: ' hard in Sapporo right now!' },
            ],
          },
          {
            parts: [
              { text: 'Grab an umbrella, ' },
              { text: "it's raining", tone: 'b', arrow: 'action now', align: 'left' },
              { text: ' outside.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-044-b.jpg',
          alt: 'Snowflakes falling thickly outside a warm Sapporo cafe window',
          tone: 'b',
        },
        build: {
          caption: 'Weather and temperature patterns',
          headers: [
            { label: 'Talking about' },
            { label: 'Starter', tone: 'a' },
            { label: 'Weather / Temp', tone: 'b' },
          ],
          rows: [
            [{ text: 'Sky / air' }, { text: "It's", tone: 'a' }, { text: 'sunny / cloudy / humid.', tone: 'a' }],
            [{ text: 'Falling now' }, { text: "It's", tone: 'a' }, { text: 'raining / snowing.', tone: 'b' }],
            [{ text: 'Temperature' }, { text: "It's", tone: 'a' }, { text: '28 degrees today.', tone: 'a' }],
            [{ text: 'How YOU feel' }, { text: "I'm", tone: 'b' }, { text: 'freezing / boiling!', tone: 'b' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: "It's pouring", tone: 'b' },
              { text: ' during rainy season.' },
            ],
          },
          {
            parts: [
              { text: "It isn't snowing", tone: 'b' },
              { text: ' in Nagano yet.' },
            ],
          },
          {
            parts: [
              { text: 'Look outside, ' },
              { text: "it's snowing", tone: 'b' },
              { text: '!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "What's the weather like in Sapporo today?" },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "It's snowing", tone: 'b' },
              { text: ' hard, and ' },
              { text: "I'm freezing", tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Temperature and how it feels to you',
        explain: "Use It's + number + degrees for temperature, and I'm freezing or boiling for yourself.",
        heroes: [
          {
            parts: [
              { text: "It's " },
              { text: 'two degrees', tone: 'a', arrow: 'outside temp', align: 'right' },
              { text: ' outside, and ' },
              { text: "I'm freezing", tone: 'b', arrow: 'how I feel', align: 'left' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: "It's " },
              { text: '35 degrees', tone: 'a' },
              { text: ' in Kyoto, so ' },
              { text: "I'm boiling", tone: 'b', arrow: 'super hot', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use "It\'s hot/cold" for the weather and "I\'m hot/cold" for your body. Watch temperature scales too: Japan uses Celsius (35 degrees is hot), while the US uses Fahrenheit.',
        },
        moreExamples: [
          {
            parts: [
              { text: "It's 22 degrees", tone: 'a' },
              { text: ' and sunny, perfect for a picnic.' },
            ],
          },
          {
            parts: [
              { text: "It's minus three degrees", tone: 'a' },
              { text: ' in Hokkaido tonight.' },
            ],
          },
          {
            parts: [
              { text: 'Turn up the AC, ' },
              { text: "I'm boiling", tone: 'b' },
              { text: '!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How cold is it outside right now?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "It's four degrees", tone: 'a' },
              { text: ', and ' },
              { text: "I'm freezing", tone: 'b' },
              { text: ' without gloves.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Ask "What\'s the weather like?" and answer with It\'s + a weather word (It\'s sunny).',
      "Use It's raining or It's snowing when rain or snow is falling right now.",
      "Say It's + number + degrees for temperature, and I'm freezing or boiling for yourself.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Ask and answer about the weather',
        instruction: 'Tap the natural weather line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ["What's the weather like", 'How do you like the weather'],
          circled: "What's the weather like",
          after: 'in Kyoto today?',
        },
        slashItems: [
          {
            id: '044-s1',
            speakerA: "What's the weather like in Okinawa?",
            before: '',
            options: ["It's sunny", 'Today is sunny'],
            correct: "It's sunny",
            after: 'and warm.',
          },
          {
            id: '044-s2',
            speakerA: 'Do I need a jacket?',
            before: 'Yes,',
            options: ["it's windy", 'windy is'],
            correct: "it's windy",
            after: 'near the station.',
          },
          {
            id: '044-s3',
            before: '',
            options: ["What's the weather like", 'What is weather'],
            correct: "What's the weather like",
            after: 'in Sapporo this week?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Say what is falling now',
        instruction: "Write a right-now weather sentence starting with It's or It isn't.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'snow',
          answer: "It's snowing.",
        },
        transformItems: [
          {
            id: '044-t1',
            cue: 'rain',
            accepted: ["It's raining", 'It is raining'],
            displayAnswer: "It's raining.",
          },
          {
            id: '044-t2',
            cue: 'snow / hard',
            accepted: ["It's snowing hard", 'It is snowing hard'],
            displayAnswer: "It's snowing hard.",
          },
          {
            id: '044-t3',
            cue: 'not rain',
            accepted: ["It isn't raining", "It's not raining", 'It is not raining'],
            displayAnswer: "It isn't raining.",
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Temperature and freezing / boiling',
        instruction: 'Tap the right word for temperature or how you feel.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ["It's 34 degrees", 'There is 34 degrees'],
          circled: "It's 34 degrees",
          after: 'in Osaka today.',
        },
        slashItems: [
          {
            id: '044-s4',
            before: 'I forgot my coat, and',
            options: ["I'm freezing!", "I'm frozen!"],
            correct: "I'm freezing!",
            after: '',
          },
          {
            id: '044-s5',
            before: 'In July,',
            options: ["it's 35 degrees", 'today has 35 degrees'],
            correct: "it's 35 degrees",
            after: 'almost every afternoon.',
          },
          {
            id: '044-s6',
            before: 'Wait in the shade,',
            options: ["I'm boiling!", "I'm boiled!"],
            correct: "I'm boiling!",
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '044-own',
      cue: "Describe today's weather and temperature where you are right now.",
      example: "It's raining lightly today, and it's 14 degrees outside.",
      placeholder: "It's ... today, and ...",
      checkRule: {
        groups: [
          ["\\b(it's|it is)\\b"],
          ['\\b(sunny|cloudy|windy|foggy|humid|warm|cool|hot|cold|chilly|raining|rainy|snowing|snowy|clear|degrees|freezing|boiling|pouring)\\b'],
        ],
        minWords: 4,
        hint: "Start with It's and add a weather or temperature word (sunny, raining, 20 degrees).",
        success: "Smooth! Starting straight with It's sounds totally natural.",
      },
    },
  },

  /* =====================================================================
   * 045: Starting with it for time, distance, and quick reactions
   * ===================================================================== */
  {
    id: '045',
    number: 45,
    sectionId: 3,
    stage: 2,
    title: 'Starting with it for time, distance, and quick reactions',
    subtitle: "Start with It is for days and distance (It's two kilometers to the station).",
    patternPreview: 'It takes, It is easy to',
    coverLeft: 'assets/grammar/ch-045-a.jpg',
    coverRight: 'assets/grammar/ch-045-b.jpg',
    searchTerms:
      "045 45 starting with it for time, distance, and quick reactions it takes, it is easy to 1. start with it is for days and distance (it's two kilometers to the station). 2. say how long a trip or task lasts with it takes [person] [time] to.... 3. lea",
    colorKey: {
      aLabel: "It's / It takes",
      bLabel: 'distance / time / easy to...',
    },
    points: [
      {
        number: 1,
        title: "Start with It's for days and distance",
        explain: "English needs a starter word. Put It's before days, dates, and distances.",
        heroes: [
          {
            parts: [
              { text: "It's", tone: 'a', arrow: 'never drop It', align: 'right' },
              { text: ' ' },
              { text: 'two kilometers', tone: 'b', arrow: 'distance', pos: 'top' },
              { text: ' to the station.' },
            ],
          },
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'Friday', tone: 'b', arrow: 'day of week', align: 'right' },
              { text: ' already!' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-045-a.jpg',
          alt: 'Neighborhood street signpost showing two kilometers to the station',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: 'Why start with "It"? Every English sentence needs a front slot filled. Here "It" is just an empty placeholder so the sentence flows smoothly, not a real object.',
        },
        moreExamples: [
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: '500 meters', tone: 'b' },
              { text: ' from my apartment to the park.' },
            ],
          },
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'Monday', tone: 'b' },
              { text: ', so the museum is closed.' },
            ],
          },
          {
            parts: [
              { text: 'How far ' },
              { text: 'is it', tone: 'a' },
              { text: ' to Kyoto by train?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How far ' },
              { text: 'is it', tone: 'a' },
              { text: ' to the river from here?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' only ' },
              { text: 'one kilometer', tone: 'b' },
              { text: '. Let\'s walk!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'How long a trip lasts: It takes',
        explain: 'Use It takes (+ person) + time + to... for how long something lasts.',
        heroes: [
          {
            parts: [
              { text: 'It takes', tone: 'a', arrow: 'takes, not needs', align: 'right' },
              { text: ' ' },
              { text: '20 minutes', tone: 'b', arrow: 'how long', pos: 'top' },
              { text: ' to get to Tokyo Station.' },
            ],
          },
          {
            parts: [
              { text: 'It takes', tone: 'a' },
              { text: ' Yuki ' },
              { text: 'half an hour', tone: 'b', arrow: 'person + time', align: 'left' },
              { text: ' to bike home.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-045-b.jpg',
          alt: 'Traveler recharging a Suica card easily at a bright Tokyo Station kiosk',
          tone: 'b',
        },
        build: {
          caption: 'All three It openers side by side',
          headers: [
            { label: 'Job' },
            { label: 'Starter', tone: 'a' },
            { label: 'Middle' },
            { label: 'Rest', tone: 'b' },
          ],
          rows: [
            [{ text: 'Distance' }, { text: "It's", tone: 'a' }, { text: 'two kilometers' }, { text: 'to the station.', tone: 'b' }],
            [{ text: 'Trip time' }, { text: 'It takes', tone: 'a' }, { text: '20 minutes' }, { text: 'to get to Tokyo.', tone: 'b' }],
            [{ text: 'With person' }, { text: 'It takes', tone: 'a' }, { text: 'me ten minutes' }, { text: 'to cook curry.', tone: 'b' }],
            [{ text: 'Reaction' }, { text: "It's", tone: 'a' }, { text: 'easy' }, { text: 'to recharge a Suica.', tone: 'b' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never drop It at the start (say "It takes 20 minutes," never "Takes 20 minutes"). Use takes for time, not needs.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'It takes', tone: 'a' },
              { text: ' ' },
              { text: 'two hours', tone: 'b' },
              { text: ' to reach Kyoto by Shinkansen.' },
            ],
          },
          {
            parts: [
              { text: 'How long ' },
              { text: 'does it take', tone: 'a' },
              { text: ' to walk to Shibuya?' },
            ],
          },
          {
            parts: [
              { text: 'It takes', tone: 'a' },
              { text: ' me ' },
              { text: 'five minutes', tone: 'b' },
              { text: ' to make coffee.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How long ' },
              { text: 'does it take', tone: 'a' },
              { text: ' to get to Tokyo Station?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It takes', tone: 'a' },
              { text: ' ' },
              { text: '20 minutes', tone: 'b' },
              { text: ' on the Chuo Line.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Quick reactions: It's easy / hard / nice to...",
        explain: "Lead quick opinions with It's + describing word + to + plain action.",
        heroes: [
          {
            parts: [
              { text: "It's", tone: 'a', arrow: 'smooth opener', align: 'right' },
              { text: ' ' },
              { text: 'easy to recharge', tone: 'b', arrow: 'to + plain word', pos: 'top' },
              { text: ' a Suica card.' },
            ],
          },
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'nice to see', tone: 'b', arrow: 'warm reaction', align: 'right' },
              { text: ' you again!' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'hard to find', tone: 'b' },
              { text: ' a seat at 8:00 a.m.' },
            ],
          },
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'fun to explore', tone: 'b' },
              { text: ' side streets in Osaka.' },
            ],
          },
          {
            parts: [
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'important to check', tone: 'b' },
              { text: ' the last train time.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is the ticket machine confusing?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not at all! ' },
              { text: "It's", tone: 'a' },
              { text: ' ' },
              { text: 'easy to tap', tone: 'b' },
              { text: ' the English button.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Start days, dates, and distances with It's (It's Friday. It's two kilometers to the station).",
      'Use It takes (+ person) + time + to... for how long something lasts.',
      "Lead quick opinions with It's + describing word + to + plain action (It's easy to use).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Start with It's",
        instruction: 'Tap the natural opener for days and distance.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ["It's", "There's"],
          circled: "It's",
          after: 'two kilometers to the station.',
        },
        slashItems: [
          {
            id: '045-s1',
            before: '',
            options: ["It's", 'Today has'],
            correct: "It's",
            after: 'Saturday! No alarm clock today.',
          },
          {
            id: '045-s2',
            before: 'How far',
            options: ['is it', 'does it'],
            correct: 'is it',
            after: 'from Shibuya to Shinjuku?',
          },
          {
            id: '045-s3',
            before: '',
            options: ["It's", 'Is'],
            correct: "It's",
            after: 'only 300 meters to the bakery.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Say how long with It takes',
        instruction: 'Build a clean "It takes ..." sentence.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: '20 minutes / get to Tokyo Station',
          answer: 'It takes 20 minutes to get to Tokyo Station.',
        },
        transformItems: [
          {
            id: '045-t1',
            cue: '15 minutes / walk home',
            accepted: ['It takes 15 minutes to walk home', 'It takes fifteen minutes to walk home'],
            displayAnswer: 'It takes 15 minutes to walk home.',
          },
          {
            id: '045-t2',
            cue: 'me 10 minutes / cook ramen',
            accepted: ['It takes me 10 minutes to cook ramen', 'It takes me ten minutes to cook ramen'],
            displayAnswer: 'It takes me 10 minutes to cook ramen.',
          },
          {
            id: '045-t3',
            cue: 'two hours / fly to Sapporo',
            accepted: ['It takes two hours to fly to Sapporo', 'It takes 2 hours to fly to Sapporo'],
            displayAnswer: 'It takes two hours to fly to Sapporo.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Lead reactions with It's ... to ...",
        instruction: "Turn each cue into a smooth \"It's ... to ...\" sentence.",
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'easy / recharge a Suica',
          answer: "It's easy to recharge a Suica.",
        },
        transformItems: [
          {
            id: '045-t4',
            cue: 'hard / wake up early',
            accepted: ["It's hard to wake up early", 'It is hard to wake up early'],
            displayAnswer: "It's hard to wake up early.",
          },
          {
            id: '045-t5',
            cue: 'nice / walk by the river',
            accepted: ["It's nice to walk by the river", 'It is nice to walk by the river'],
            displayAnswer: "It's nice to walk by the river.",
          },
          {
            id: '045-t6',
            cue: 'easy / use this map',
            accepted: ["It's easy to use this map", 'It is easy to use this map'],
            displayAnswer: "It's easy to use this map.",
          },
        ],
      },
    ],
    yourTurn: {
      id: '045-own',
      cue: 'Say how long it takes to get somewhere near you, OR share one "It\'s easy/hard to..." line.',
      example: 'It takes ten minutes to walk from my apartment to the station.',
      placeholder: "It takes ... to ... / It's easy to ...",
      checkRule: {
        groups: [
          ["\\b(it takes|it's|it is)\\b"],
          ['\\bto\\s+[a-z]+\\b'],
        ],
        minWords: 5,
        hint: "Start with It takes ... to ... or It's easy/hard/nice to ...",
        success: 'Clean and natural! That It opener makes English flow effortlessly.',
      },
    },
  },

  /* =====================================================================
   * 046: Comparing two things
   * ===================================================================== */
  {
    id: '046',
    number: 46,
    sectionId: 3,
    stage: 2,
    title: 'Comparing two things',
    subtitle: 'Add -er + than to short words (faster than).',
    patternPreview: '-er than, more ... than',
    coverLeft: 'assets/grammar/ch-046-a.jpg',
    coverRight: 'assets/grammar/ch-046-b.jpg',
    searchTerms:
      '046 46 comparing two things -er than, more ... than 1. add -er + than to short words (faster than). 2. spelling: closer, earlier, bigger. 3. put more before longer words (more comfortable than).',
    colorKey: {
      aLabel: 'short word + -er than',
      bLabel: 'more + longer word + than',
    },
    points: [
      {
        number: 1,
        title: 'Short words: add -er + than',
        explain: 'Add -er to short describing words and put than before the second thing.',
        heroes: [
          {
            parts: [
              { text: 'The Shinkansen is ' },
              { text: 'faster', tone: 'a', arrow: 'short + -er', pos: 'top' },
              { text: ' ' },
              { text: 'than', tone: 'a', arrow: 'always keep than', align: 'left' },
              { text: ' the highway bus.' },
            ],
          },
          {
            parts: [
              { text: 'Kyoto is ' },
              { text: 'quieter than', tone: 'a', arrow: '-er + than', align: 'right' },
              { text: ' central Tokyo.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-046-a.jpg',
          alt: 'Sleek white Shinkansen bullet train gliding past a highway bus',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The express train is ' },
              { text: 'faster than', tone: 'a' },
              { text: ' the local train.' },
            ],
          },
          {
            parts: [
              { text: 'Udon is ' },
              { text: 'cheaper than', tone: 'a' },
              { text: ' sushi at lunch.' },
            ],
          },
          {
            parts: [
              { text: 'Okinawa is ' },
              { text: 'warmer than', tone: 'a' },
              { text: ' Hokkaido in winter.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Should we take the highway bus or the Shinkansen?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The Shinkansen is much ' },
              { text: 'faster than', tone: 'a' },
              { text: ' the bus.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Three clean -er spelling tweaks',
        explain: 'Drop silent -e (closer), swap -y to -ier (earlier), and double short endings (bigger).',
        heroes: [
          {
            parts: [
              { text: 'The new bakery is ' },
              { text: 'closer', tone: 'a', arrow: 'drop silent -e', align: 'left' },
              { text: ' and ' },
              { text: 'bigger', tone: 'a', arrow: 'double the g', pos: 'top' },
              { text: ' than the old one.' },
            ],
          },
          {
            parts: [
              { text: 'Ken wakes up ' },
              { text: 'earlier', tone: 'a', arrow: 'y -> ier', align: 'right' },
              { text: ' than I do.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-046-b.jpg',
          alt: 'Wide comfortable Shinkansen seats looking out toward Mount Fuji',
          tone: 'b',
        },
        build: {
          caption: 'How each word compares two things',
          headers: [
            { label: 'Word kind' },
            { label: 'Plain word' },
            { label: 'Compare two', tone: 'a' },
          ],
          rows: [
            [{ text: 'Short word' }, { text: 'fast / cheap' }, { text: 'faster than / cheaper than', tone: 'a' }],
            [{ text: 'Ends in -e' }, { text: 'close / safe' }, { text: 'closer than / safer than', tone: 'a' }],
            [{ text: 'Ends in -y' }, { text: 'early / busy' }, { text: 'earlier than / busier than', tone: 'a' }],
            [{ text: 'Short end' }, { text: 'big / hot' }, { text: 'bigger than / hotter than', tone: 'a' }],
            [{ text: 'Longer word' }, { text: 'comfortable' }, { text: 'more comfortable than', tone: 'b' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Shibuya is ' },
              { text: 'busier than', tone: 'a' },
              { text: ' my hometown.' },
            ],
          },
          {
            parts: [
              { text: 'August is ' },
              { text: 'hotter than', tone: 'a' },
              { text: ' June in Tokyo.' },
            ],
          },
          {
            parts: [
              { text: 'This exit is ' },
              { text: 'closer than', tone: 'a' },
              { text: ' the north gate.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is the new coffee shop near your apartment?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! It is ' },
              { text: 'closer', tone: 'a' },
              { text: ' and ' },
              { text: 'bigger than', tone: 'a' },
              { text: ' the old one.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Longer words: more + word + than',
        explain: 'Put more before longer words and leave the describing word completely unchanged.',
        heroes: [
          {
            parts: [
              { text: 'The train ride is ' },
              { text: 'more comfortable', tone: 'b', arrow: 'more + long word', align: 'left' },
              { text: ' ' },
              { text: 'than', tone: 'b' },
              { text: ' flying.' },
            ],
          },
          {
            parts: [
              { text: 'Homemade bento is ' },
              { text: 'more delicious than', tone: 'b', arrow: 'no -er here', align: 'left' },
              { text: ' fast food.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Short 1-beat words and -y words take -er (faster, earlier); longer words take more (more comfortable) so they stay easy to say. Never combine both ("faster than," never "more faster than").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'IC cards are ' },
              { text: 'more convenient than', tone: 'b' },
              { text: ' paper tickets.' },
            ],
          },
          {
            parts: [
              { text: 'Matcha cake is ' },
              { text: 'more popular than', tone: 'b' },
              { text: ' vanilla cake here.' },
            ],
          },
          {
            parts: [
              { text: 'A taxi is ' },
              { text: 'more expensive than', tone: 'b' },
              { text: ' the subway.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Why do you prefer the train to flying?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The seats are ' },
              { text: 'more comfortable than', tone: 'b' },
              { text: ' airplane seats!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Add -er + than to short describing words (The Shinkansen is faster than the bus).',
      'Drop silent -e (closer), swap -y to -ier (earlier), and double short endings (bigger).',
      'Put more before longer words and keep them unchanged (more comfortable than flying).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Short words with -er than',
        instruction: 'Tap the clean comparison.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The Shinkansen is',
          options: ['faster than', 'more faster than'],
          circled: 'faster than',
          after: 'the bus.',
        },
        slashItems: [
          {
            id: '046-s1',
            before: 'Ramen is usually',
            options: ['cheaper than', 'more cheap than'],
            correct: 'cheaper than',
            after: 'steak.',
          },
          {
            id: '046-s2',
            before: 'Kyoto is quieter',
            options: ['than', 'that'],
            correct: 'than',
            after: 'Shinjuku.',
          },
          {
            id: '046-s3',
            before: 'May is',
            options: ['warmer than', 'more warmer than'],
            correct: 'warmer than',
            after: 'March.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Spell the -er form',
        instruction: 'Write the clean -er form for each word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'close',
          answer: 'closer',
        },
        transformItems: [
          {
            id: '046-t1',
            before: 'My new room is',
            cue: 'big',
            accepted: ['bigger'],
            displayAnswer: 'bigger',
            after: 'than my old one.',
          },
          {
            id: '046-t2',
            before: 'Ken arrives',
            cue: 'early',
            accepted: ['earlier'],
            displayAnswer: 'earlier',
            after: 'than Sam.',
          },
          {
            id: '046-t3',
            before: 'This lane is',
            cue: 'safe',
            accepted: ['safer'],
            displayAnswer: 'safer',
            after: 'for bikes.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Longer words with more ... than',
        instruction: 'Write "more + word + than" for each longer word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'comfortable',
          answer: 'more comfortable than',
        },
        transformItems: [
          {
            id: '046-t4',
            before: 'A Suica card is',
            cue: 'convenient',
            accepted: ['more convenient than'],
            displayAnswer: 'more convenient than',
            after: 'coins.',
          },
          {
            id: '046-t5',
            before: 'Taxis are',
            cue: 'expensive',
            accepted: ['more expensive than'],
            displayAnswer: 'more expensive than',
            after: 'trains.',
          },
          {
            id: '046-t6',
            before: 'That ramen alley is',
            cue: 'popular',
            accepted: ['more popular than'],
            displayAnswer: 'more popular than',
            after: 'the food court.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '046-own',
      cue: 'Compare two ways to travel or two places in your city using -er than or more ... than.',
      example: "The train is faster than the bus, and it's more comfortable too.",
      placeholder: '... is faster / more convenient than ...',
      checkRule: {
        groups: [
          ['\\b([a-z]{2,}er|more\\s+[a-z]{4,}|better|worse)\\b'],
          ['\\bthan\\b'],
        ],
        minWords: 5,
        hint: 'Use an -er word or more + long word, plus than before the second thing.',
        success: 'Crisp comparison! No doubled-up "more faster" anywhere.',
      },
    },
  },

  /* =====================================================================
   * 047: The biggest and the best
   * ===================================================================== */
  {
    id: '047',
    number: 47,
    sectionId: 3,
    stage: 2,
    title: 'The biggest and the best',
    subtitle: 'Short words: the + -est (the busiest, the biggest).',
    patternPreview: 'the -est, the most, better / best',
    coverLeft: 'assets/grammar/ch-047-a.jpg',
    coverRight: 'assets/grammar/ch-047-b.jpg',
    searchTerms:
      '047 47 the biggest and the best the -est, the most, better / best 1. short words: the + -est (the busiest, the biggest). 2. long words: the most + unchanged word (the most popular). 3. irregulars: better / best, worse / worst,',
    colorKey: {
      aLabel: 'the + -est / the most',
      bLabel: 'special forms (better / best)',
    },
    points: [
      {
        number: 1,
        title: 'Short words: the + -est',
        explain: 'To name #1 out of three or more, put the before short words + -est.',
        heroes: [
          {
            parts: [
              { text: 'Shinjuku is ' },
              { text: 'the busiest', tone: 'a', arrow: 'the + -iest', align: 'right' },
              { text: ' station in Tokyo.' },
            ],
          },
          {
            parts: [
              { text: 'That park has ' },
              { text: 'the biggest', tone: 'a', arrow: 'double the g', align: 'left' },
              { text: ' cherry tree in town.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-047-a.jpg',
          alt: 'Busy Shinjuku Station concourse with commuters and bright signs',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mount Fuji is ' },
              { text: 'the highest', tone: 'a' },
              { text: ' mountain in Japan.' },
            ],
          },
          {
            parts: [
              { text: 'August is ' },
              { text: 'the hottest', tone: 'a' },
              { text: ' month here.' },
            ],
          },
          {
            parts: [
              { text: 'This is ' },
              { text: 'the closest', tone: 'a' },
              { text: ' convenience store to our office.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Which station has the most commuters?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Shinjuku is ' },
              { text: 'the busiest', tone: 'a' },
              { text: ' station in the world!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Long words: the most + unchanged word',
        explain: 'For longer words, put the most in front and keep the word plain.',
        heroes: [
          {
            parts: [
              { text: 'Kiyomizu-dera is ' },
              { text: 'the most popular', tone: 'a', arrow: 'the most + word', align: 'left' },
              { text: ' temple on our trip.' },
            ],
          },
          {
            parts: [
              { text: 'This corner seat is ' },
              { text: 'the most comfortable', tone: 'a', arrow: 'stays plain', align: 'left' },
              { text: ' spot.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-047-b.jpg',
          alt: 'Steaming bowl of rich miso ramen on a cozy wooden counter',
          tone: 'b',
        },
        build: {
          caption: 'Comparing 2 vs. picking #1',
          headers: [
            { label: 'Plain word' },
            { label: 'Compare 2' },
            { label: 'Pick #1 (3+)', tone: 'b' },
          ],
          rows: [
            [{ text: 'busy / big' }, { text: 'busier / bigger' }, { text: 'the busiest / the biggest', tone: 'a' }],
            [{ text: 'popular' }, { text: 'more popular' }, { text: 'the most popular', tone: 'a' }],
            [{ text: 'good' }, { text: 'better', tone: 'b' }, { text: 'the best', tone: 'b' }],
            [{ text: 'bad' }, { text: 'worse', tone: 'b' }, { text: 'the worst', tone: 'b' }],
            [{ text: 'far' }, { text: 'farther', tone: 'b' }, { text: 'the farthest', tone: 'b' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Matcha tiramisu is ' },
              { text: 'the most famous', tone: 'a' },
              { text: ' dessert here.' },
            ],
          },
          {
            parts: [
              { text: 'That hotel is ' },
              { text: 'the most expensive', tone: 'a' },
              { text: ' one by the station.' },
            ],
          },
          {
            parts: [
              { text: 'Autumn is ' },
              { text: 'the most beautiful', tone: 'a' },
              { text: ' season in Kyoto.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Which pastry sells out first?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The curry bread is ' },
              { text: 'the most popular', tone: 'a' },
              { text: ' item!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Rule-breakers: good, bad, and far',
        explain: 'Good, bad, and far change shape: better/best, worse/worst, and farther/farthest.',
        heroes: [
          {
            parts: [
              { text: 'That alley shop has ' },
              { text: 'the best', tone: 'b', arrow: 'not the goodest', align: 'left' },
              { text: ' miso ramen in town.' },
            ],
          },
          {
            parts: [
              { text: 'Rush hour is ' },
              { text: 'the worst', tone: 'b', arrow: 'bad -> worst', align: 'right' },
              { text: ' time to carry big bags.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Only one thing can be #1, so keep "the" in front ("the best ramen," not "best ramen"). Good, bad, and far break the rules, so never say "gooder" or "most cheap."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'This green tea tastes ' },
              { text: 'better', tone: 'b' },
              { text: ' hot than iced.' },
            ],
          },
          {
            parts: [
              { text: 'Today\'s traffic is ' },
              { text: 'worse', tone: 'b' },
              { text: ' because of the typhoon.' },
            ],
          },
          {
            parts: [
              { text: 'Platform 14 is ' },
              { text: 'the farthest', tone: 'b' },
              { text: ' walk from the gate.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where should I take Sam for ramen?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Try the alley shop! They have ' },
              { text: 'the best', tone: 'b' },
              { text: ' miso ramen.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use the + -est on short words to name #1 out of three or more (the busiest station).',
      'Use the most + unchanged word for longer words (the most popular temple).',
      'Watch shape changers: good (better, best), bad (worse, worst), and far (farther, farthest).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Build the + -est',
        instruction: 'Change each short word into "the + -est".',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'busy',
          answer: 'the busiest',
        },
        transformItems: [
          {
            id: '047-t1',
            before: 'Tokyo Skytree is',
            cue: 'tall',
            accepted: ['the tallest'],
            displayAnswer: 'the tallest',
            after: 'tower in Japan.',
          },
          {
            id: '047-t2',
            before: 'August is',
            cue: 'hot',
            accepted: ['the hottest'],
            displayAnswer: 'the hottest',
            after: 'month in Osaka.',
          },
          {
            id: '047-t3',
            before: 'Shinjuku has',
            cue: 'big',
            accepted: ['the biggest'],
            displayAnswer: 'the biggest',
            after: 'station crowds.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Long words with the most',
        instruction: 'Tap the clean #1 form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Kyoto is',
          options: ['the most popular', 'the popularest'],
          circled: 'the most popular',
          after: 'stop in autumn.',
        },
        slashItems: [
          {
            id: '047-s1',
            before: 'This ramen is',
            options: ['the most delicious', 'most delicious'],
            correct: 'the most delicious',
            after: 'bowl on the menu.',
          },
          {
            id: '047-s2',
            before: 'The window seat is',
            options: ['the most comfortable', 'the comfortablest'],
            correct: 'the most comfortable',
            after: 'chair in the cafe.',
          },
          {
            id: '047-s3',
            before: 'That pass is',
            options: ['the most convenient', 'more convenientest'],
            correct: 'the most convenient',
            after: 'option for tourists.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Spot good, bad, and far',
        instruction: 'Tap the right special form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'This shop has',
          options: ['the best', 'the goodest'],
          circled: 'the best',
          after: 'matcha ice cream.',
        },
        slashItems: [
          {
            id: '047-s4',
            before: 'The rain is',
            options: ['worse', 'badder'],
            correct: 'worse',
            after: 'today than yesterday.',
          },
          {
            id: '047-s5',
            before: '8:15 a.m. is',
            options: ['the worst', 'worst'],
            correct: 'the worst',
            after: 'time to ride the train.',
          },
          {
            id: '047-s6',
            before: 'Hokkaido is',
            options: ['farther', 'more far'],
            correct: 'farther',
            after: 'from Tokyo than Osaka.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '047-own',
      cue: 'Name your #1 place or food using the + -est, the most ..., or the best.',
      example: 'The little shop near my station has the best curry in town.',
      placeholder: '... is the busiest / the most popular / the best ...',
      checkRule: {
        groups: [
          ['\\bthe\\s+(most\\s+[a-z]{4,}|best|worst|farthest|furthest|[a-z]{2,}est)\\b'],
        ],
        minWords: 5,
        hint: 'Use the + -est, the most + long word, or the best / the worst.',
        success: 'Awesome pick! You kept "the" right in front where it belongs.',
      },
    },
  },

  /* =====================================================================
   * 048: Asking about choices
   * ===================================================================== */
  {
    id: '048',
    number: 48,
    sectionId: 3,
    stage: 2,
    title: 'Asking about choices',
    subtitle: 'or asks to pick one option (tea or coffee?); and asks about both (tea and cake?).',
    patternPreview: 'Which vs. What, or vs. and',
    coverLeft: 'assets/grammar/ch-048-a.jpg',
    coverRight: 'assets/grammar/ch-048-b.jpg',
    searchTerms:
      '048 48 asking about choices which vs. what, or vs. and 1. or asks to pick one option (tea or coffee?); and asks about both (tea and cake?). 2. use which for a limited list of options, what for open questions.',
    colorKey: {
      aLabel: 'or (pick one) / and (both)',
      bLabel: 'Which (small list) vs. What (open)',
    },
    points: [
      {
        number: 1,
        title: 'Pick one (or) vs. ask about both (and)',
        explain: 'Use or when someone picks one choice. Use and when offering both together.',
        heroes: [
          {
            parts: [
              { text: 'Would you like hot tea ' },
              { text: 'or', tone: 'a', arrow: 'pick one', align: 'left' },
              { text: ' iced coffee?' },
            ],
          },
          {
            parts: [
              { text: 'Would you like tea ' },
              { text: 'and', tone: 'a', arrow: 'both together', align: 'left' },
              { text: ' matcha cake?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-048-a.jpg',
          alt: 'Cafe tray with a hot teacup and a tall iced coffee side by side',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: 'Never answer an "or" question with "Yes." If someone asks "Ramen or udon?", name your pick: "Ramen, please!"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Do you want ramen ' },
              { text: 'or', tone: 'a' },
              { text: ' udon for lunch?' },
            ],
          },
          {
            parts: [
              { text: 'Would you like a receipt ' },
              { text: 'and', tone: 'a' },
              { text: ' a bag?' },
            ],
          },
          {
            parts: [
              { text: 'Are you paying by card ' },
              { text: 'or', tone: 'a' },
              { text: ' cash?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Would you like hot ' },
              { text: 'or', tone: 'a' },
              { text: ' iced matcha?' },
            ],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Iced, please!' }],
          },
        ],
      },
      {
        number: 2,
        title: 'Which (small list) vs. What (wide open)',
        explain: 'Use Which for a small, clear list. Use What when any answer is possible.',
        heroes: [
          {
            parts: [
              { text: 'Which', tone: 'b', arrow: '2 clear spots', align: 'right' },
              { text: ' spot is better for cherry blossoms, Ueno Park ' },
              { text: 'or', tone: 'a' },
              { text: ' Meguro River?' },
            ],
          },
          {
            parts: [
              { text: 'What', tone: 'b', arrow: 'wide open', align: 'right' },
              { text: ' kind of Japanese food do you like best?' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-048-b.jpg',
          alt: 'Two cherry blossom spots highlighted on a Tokyo walking map',
          tone: 'b',
        },
        build: {
          caption: 'Choosing Which vs. What',
          headers: [
            { label: 'Word' },
            { label: 'How many options' },
            { label: 'Example' },
          ],
          rows: [
            [{ text: 'Which', tone: 'b' }, { text: '2 to 5 clear choices' }, { text: 'Which train is faster, local or express?' }],
            [{ text: 'Which', tone: 'b' }, { text: 'Right in front of you' }, { text: 'Which bento box do you want?' }],
            [{ text: 'What', tone: 'b' }, { text: 'Open / unlimited' }, { text: 'What music do you listen to?' }],
            [{ text: 'or vs. and', tone: 'a' }, { text: 'One vs. both' }, { text: 'Hot or iced? / Tea and cake?' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In everyday talk, "Which one?" is your go-to when looking at options right in front of you ("Which one is spicier?"). When the choice is wide open, stick with "What."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Which', tone: 'b' },
              { text: ' exit is closer, North ' },
              { text: 'or', tone: 'a' },
              { text: ' South?' },
            ],
          },
          {
            parts: [
              { text: 'What', tone: 'b' },
              { text: ' movies do you like to watch?' },
            ],
          },
          {
            parts: [
              { text: 'Which', tone: 'b' },
              { text: ' umbrella is yours, the blue one ' },
              { text: 'or', tone: 'a' },
              { text: ' the clear one?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Which', tone: 'b' },
              { text: ' spot is better, Ueno Park ' },
              { text: 'or', tone: 'a' },
              { text: ' Meguro River?' },
            ],
          },
          {
            speaker: 'B',
            parts: [{ text: 'Meguro River! The lanterns look lovely at night.' }],
          },
        ],
      },
    ],
    recap: [
      'Use or to ask someone to pick one (tea or coffee?) and and for both together.',
      'Use Which for a small, clear list, and What when any answer is possible.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick or / and, and answer cleanly',
        instruction: 'Tap the right connector or natural reply.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Do you want tea',
          options: ['or', 'and'],
          circled: 'or',
          after: 'coffee? Pick one.',
        },
        slashItems: [
          {
            id: '048-s1',
            speakerA: 'Would you like ramen or udon?',
            before: '',
            options: ['Ramen, please!', 'Yes, please!'],
            correct: 'Ramen, please!',
            after: '',
          },
          {
            id: '048-s2',
            before: 'Would you like soup',
            options: ['and', 'or'],
            correct: 'and',
            after: 'salad together with your set?',
          },
          {
            id: '048-s3',
            before: 'Should we take the train',
            options: ['or', 'and'],
            correct: 'or',
            after: 'the bus to Kyoto?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Choose Which or What',
        instruction: 'Write "Which + word" (small list) or "What + word" (open question).',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'line (Ginza or Marunouchi)',
          answer: 'Which line',
          after: 'goes to Shibuya?',
        },
        transformItems: [
          {
            id: '048-t1',
            cue: 'seat (window or aisle)',
            accepted: ['Which seat'],
            displayAnswer: 'Which seat',
            after: 'do you prefer?',
          },
          {
            id: '048-t2',
            cue: 'music (any kind)',
            accepted: ['What music', 'What kind of music'],
            displayAnswer: 'What music',
            after: 'do you listen to?',
          },
          {
            id: '048-t3',
            cue: 'exit (east or west)',
            accepted: ['Which exit'],
            displayAnswer: 'Which exit',
            after: 'is closer to the cafe?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '048-own',
      cue: 'Ask a friend to pick between two places, drinks, or foods using Which ... or ...?',
      example: 'Which drink do you want, matcha latte or iced coffee?',
      placeholder: 'Which ... do you prefer, ... or ...?',
      checkRule: {
        groups: [['\\bwhich\\b'], ['\\bor\\b'], ['\\?']],
        minWords: 5,
        hint: 'Start with Which, offer two options joined by or, and end with a question mark.',
        success: 'Great choice question! Super easy to answer.',
      },
    },
  },

  /* =====================================================================
   * 049: Reading large numbers
   * ===================================================================== */
  {
    id: '049',
    number: 49,
    sectionId: 3,
    stage: 2,
    title: 'Reading large numbers',
    subtitle: 'Never add -s after an exact number (three thousand, not thousands).',
    patternPreview: 'hundred, thousand, million',
    coverLeft: 'assets/grammar/ch-049-a.jpg',
    coverRight: 'assets/grammar/ch-049-b.jpg',
    searchTerms:
      '049 49 reading large numbers hundred, thousand, million 1. never add -s after an exact number (three thousand, not thousands). 2. read in 3-digit comma blocks (10,000 = ten thousand, 100,000 = one hundred thousand). ',
    colorKey: {
      aLabel: 'no -s on exact blocks',
      bLabel: '3-digit comma groups',
    },
    points: [
      {
        number: 1,
        title: 'Never add -s after an exact number',
        explain: 'Keep hundred, thousand, and million singular right after any exact number.',
        heroes: [
          {
            parts: [
              { text: 'This ramen bowl costs ' },
              { text: 'nine hundred', tone: 'a', arrow: 'no -s here', align: 'left' },
              { text: ' yen.' },
            ],
          },
          {
            parts: [
              { text: 'About ' },
              { text: 'three thousand', tone: 'a', arrow: 'never thousands', align: 'right' },
              { text: ' people visit daily.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-049-a.jpg',
          alt: 'Travel booking screen displaying 24,500 yen for a Hokkaido round-trip ticket',
          tone: 'a',
        },
        memo: {
          label: 'Note',
          text: 'Exact counts never take -s ("three thousand people"). Add -s only when you drop the exact number to mean a huge rough amount ("thousands of people").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'My iced coffee was ' },
              { text: 'five hundred', tone: 'a' },
              { text: ' yen.' },
            ],
          },
          {
            parts: [
              { text: 'The stadium holds ' },
              { text: 'fifty thousand', tone: 'a' },
              { text: ' fans.' },
            ],
          },
          {
            parts: [
              { text: 'Over ' },
              { text: 'two million', tone: 'a' },
              { text: ' riders use that hub.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How much is the museum ticket?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It is ' },
              { text: 'one thousand two hundred', tone: 'a' },
              { text: ' yen.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Read in 3-digit comma blocks',
        explain: 'Group big English numbers by three digits at every comma, not four.',
        heroes: [
          {
            parts: [
              { text: 'This ticket costs ' },
              { text: 'twenty-four thousand', tone: 'b', arrow: '24,000 block', pos: 'top' },
              { text: ' ' },
              { text: 'five hundred', tone: 'a', arrow: '500 block', align: 'left' },
              { text: ' yen.' },
            ],
          },
          {
            parts: [
              { text: '10,000 yen is ' },
              { text: 'ten thousand', tone: 'b', arrow: '10 + thousand', align: 'left' },
              { text: ' yen.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-049-b.jpg',
          alt: 'Crisp 10,000 yen banknote next to a notebook grouping 10 and 000',
          tone: 'b',
        },
        build: {
          caption: 'English 3-digit comma blocks',
          headers: [
            { label: 'Digits' },
            { label: 'Comma split', tone: 'b' },
            { label: 'Say out loud', tone: 'a' },
          ],
          rows: [
            [{ text: '1,200' }, { text: '1 , 200', tone: 'b' }, { text: 'one thousand two hundred', tone: 'a' }],
            [{ text: '10,000' }, { text: '10 , 000', tone: 'b' }, { text: 'ten thousand', tone: 'a' }],
            [{ text: '100,000' }, { text: '100 , 000', tone: 'b' }, { text: 'one hundred thousand', tone: 'a' }],
            [{ text: '1,000,000' }, { text: '1 , 000 , 000', tone: 'b' }, { text: 'one million', tone: 'a' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Watch out for Japanese "man" (4-digit blocks). English counts by 3 digits: 10,000 is "ten thousand," and 100,000 is "one hundred thousand."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Monthly rent is ' },
              { text: 'one hundred thousand', tone: 'b' },
              { text: ' yen.' },
            ],
          },
          {
            parts: [
              { text: 'That laptop costs ' },
              { text: 'one hundred fifty thousand', tone: 'b' },
              { text: ' yen.' },
            ],
          },
          {
            parts: [
              { text: 'I charged ' },
              { text: 'ten thousand', tone: 'b' },
              { text: ' yen to my Suica.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How much was your round-trip flight to Hokkaido?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It was ' },
              { text: 'twenty-four thousand', tone: 'b' },
              { text: ' ' },
              { text: 'five hundred', tone: 'a' },
              { text: ' yen.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Natural US speech skips "and"',
        explain: 'In US English, go straight from hundred to the next digits without saying and.',
        heroes: [
          {
            parts: [
              { text: 'That rice ball costs ' },
              { text: 'two hundred fifty', tone: 'a', arrow: 'no "and" needed', align: 'left' },
              { text: ' yen.' },
            ],
          },
          {
            parts: [
              { text: 'Tokyo has over ' },
              { text: 'fourteen million', tone: 'b', arrow: 'stays singular', align: 'left' },
              { text: ' residents.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The bakery opens at ' },
              { text: 'three hundred forty', tone: 'a' },
              { text: ' Main Street.' },
            ],
          },
          {
            parts: [
              { text: 'Lunch was ' },
              { text: 'one thousand one hundred fifty', tone: 'a' },
              { text: ' yen.' },
            ],
          },
          {
            parts: [
              { text: 'About ' },
              { text: 'six hundred twenty', tone: 'a' },
              { text: ' runners finished the race.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How much is this matcha cookie?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It is ' },
              { text: 'two hundred fifty', tone: 'a' },
              { text: ' yen.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Keep hundred, thousand, and million singular after exact numbers (three thousand, not thousands).',
      'Read big English numbers in 3-digit comma blocks (10,000 is ten thousand).',
      'In natural US speech, skip "and" after hundred (two hundred fifty yen).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Drop -s on exact numbers',
        instruction: 'Tap the clean exact number.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The ticket costs',
          options: ['three thousand', 'three thousands'],
          circled: 'three thousand',
          after: 'yen.',
        },
        slashItems: [
          {
            id: '049-s1',
            before: 'That curry plate is',
            options: ['nine hundred', 'nine hundreds'],
            correct: 'nine hundred',
            after: 'yen.',
          },
          {
            id: '049-s2',
            before: 'Over',
            options: ['two million', 'two millions'],
            correct: 'two million',
            after: 'people live in Nagoya.',
          },
          {
            id: '049-s3',
            before: 'We walked',
            options: ['eight thousand', 'eight thousands'],
            correct: 'eight thousand',
            after: 'steps in Kyoto.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Spell out 3-digit comma blocks',
        instruction: 'Write each number in plain English words.',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: '10,000',
          answer: 'ten thousand',
        },
        transformItems: [
          {
            id: '049-t1',
            cue: '100,000',
            accepted: ['one hundred thousand', 'a hundred thousand'],
            displayAnswer: 'one hundred thousand',
          },
          {
            id: '049-t2',
            cue: '24,500',
            accepted: [
              'twenty-four thousand five hundred',
              'twenty four thousand five hundred',
              'twenty-four thousand, five hundred',
              'twenty-four thousand and five hundred',
            ],
            displayAnswer: 'twenty-four thousand five hundred',
          },
          {
            id: '049-t3',
            cue: '50,000',
            accepted: ['fifty thousand'],
            displayAnswer: 'fifty thousand',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Read prices US style',
        instruction: 'Write each yen amount in words (you can skip "and").',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: '250',
          answer: 'two hundred fifty',
        },
        transformItems: [
          {
            id: '049-t4',
            cue: '350',
            accepted: ['three hundred fifty', 'three hundred and fifty'],
            displayAnswer: 'three hundred fifty',
          },
          {
            id: '049-t5',
            cue: '1,400',
            accepted: ['one thousand four hundred', 'a thousand four hundred', 'one thousand, four hundred'],
            displayAnswer: 'one thousand four hundred',
          },
          {
            id: '049-t6',
            cue: '820',
            accepted: ['eight hundred twenty', 'eight hundred and twenty'],
            displayAnswer: 'eight hundred twenty',
          },
        ],
      },
    ],
    yourTurn: {
      id: '049-own',
      cue: 'Write out a price or city size using words (hundred, thousand, or million).',
      example: 'My monthly train pass costs twelve thousand five hundred yen.',
      placeholder: 'This ticket costs ... thousand ... yen.',
      checkRule: {
        groups: [
          ['\\b(hundred|thousand|million)\\b'],
          ['\\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\\b'],
        ],
        minWords: 5,
        hint: 'Spell out the number using words like five hundred or ten thousand (no -s).',
        success: 'Clean block reading! Say it aloud once so the 3-digit rhythm sticks.',
      },
    },
  },

  /* =====================================================================
   * 050: Combining two things into one name
   * ===================================================================== */
  {
    id: '050',
    number: 50,
    sectionId: 3,
    stage: 2,
    title: 'Combining two things into one name',
    subtitle: 'Put the type first (usually singular) and main thing last (ticket gate, shoe store).',
    patternPreview: 'train station, a five-minute walk',
    coverLeft: 'assets/grammar/ch-050-a.jpg',
    coverRight: 'assets/grammar/ch-050-b.jpg',
    searchTerms:
      '050 50 combining two things into one name train station, a five-minute walk 1. put the type first (usually singular) and main thing last (ticket gate, shoe store). 2. keep number measurements singular before a thing (a five-minute walk,',
    colorKey: {
      aLabel: 'First word (type, no -s)',
      bLabel: 'Main thing (takes -s if 2+)',
    },
    points: [
      {
        number: 1,
        title: 'Type first, main thing last',
        explain: 'Put the kind of thing first (usually singular) and the main thing second.',
        heroes: [
          {
            parts: [
              { text: 'Meet me by the east ' },
              { text: 'ticket', tone: 'a', arrow: 'type: no -s', pos: 'top' },
              { text: ' ' },
              { text: 'gate', tone: 'b', arrow: 'main thing', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "There's a nice " },
              { text: 'shoe', tone: 'a', arrow: 'singular first', align: 'left' },
              { text: ' ' },
              { text: 'store', tone: 'b' },
              { text: ' on that corner.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-050-a.jpg',
          alt: 'Two friends meeting right beside a bright station east ticket gate',
          tone: 'a',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Wait by the ' },
              { text: 'bus', tone: 'a' },
              { text: ' ' },
              { text: 'stop', tone: 'b' },
              { text: ' across the street.' },
            ],
          },
          {
            parts: [
              { text: 'I lost my ' },
              { text: 'train', tone: 'a' },
              { text: ' ' },
              { text: 'pass', tone: 'b' },
              { text: ' this morning.' },
            ],
          },
          {
            parts: [
              { text: 'Where is the ' },
              { text: 'coffee', tone: 'a' },
              { text: ' ' },
              { text: 'machine', tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Where should we meet at Shinjuku?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Right outside the east ' },
              { text: 'ticket', tone: 'a' },
              { text: ' ' },
              { text: 'gate', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Keep number measurements singular before a thing',
        explain: 'Connect a number + time/size with a hyphen and drop -s before a thing.',
        heroes: [
          {
            parts: [
              { text: "It's a " },
              { text: 'five-minute', tone: 'a', arrow: 'no -s on minute', align: 'right' },
              { text: ' ' },
              { text: 'walk', tone: 'b', arrow: 'main thing', pos: 'top' },
              { text: ' from the east ticket gate.' },
            ],
          },
          {
            parts: [
              { text: "We're planning a " },
              { text: 'three-day', tone: 'a', arrow: 'no -s on day', align: 'left' },
              { text: ' ' },
              { text: 'trip', tone: 'b' },
              { text: ' to Kyoto.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-050-b.jpg',
          alt: 'Two neat bento boxes resting on a wooden table near a walking map',
          tone: 'b',
        },
        build: {
          caption: 'Keep the first part singular',
          headers: [
            { label: 'Type (no -s)', tone: 'a' },
            { label: 'Main thing', tone: 'b' },
            { label: 'More than one', tone: 'b' },
          ],
          rows: [
            [{ text: 'ticket', tone: 'a' }, { text: 'gate', tone: 'b' }, { text: 'two ticket gates', tone: 'b' }],
            [{ text: 'shoe', tone: 'a' }, { text: 'store', tone: 'b' }, { text: 'three shoe stores', tone: 'b' }],
            [{ text: 'bento', tone: 'a' }, { text: 'box', tone: 'b' }, { text: 'two bento boxes', tone: 'b' }],
            [{ text: 'five-minute', tone: 'a' }, { text: 'walk', tone: 'b' }, { text: 'two five-minute breaks', tone: 'b' }],
          ],
        },
        memo: {
          label: 'Note',
          text: 'The first word works like a describing label, and English labels never take -s. Say "a five-minute walk" and "shoe store," never "five-minutes walk" or "shoes store."',
        },
        moreExamples: [
          {
            parts: [
              { text: "Let's take a " },
              { text: 'ten-minute', tone: 'a' },
              { text: ' ' },
              { text: 'break', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'It is a ' },
              { text: 'two-hour', tone: 'a' },
              { text: ' ' },
              { text: 'ride', tone: 'b' },
              { text: ' to Osaka.' },
            ],
          },
          {
            parts: [
              { text: 'They stayed at a ' },
              { text: 'four-star', tone: 'a' },
              { text: ' ' },
              { text: 'hotel', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is the ramen shop far from the station?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "Not at all! It's a " },
              { text: 'five-minute', tone: 'a' },
              { text: ' ' },
              { text: 'walk', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Add -s only to the final word',
        explain: 'When you have two or more, add -s or -es only to the last word.',
        heroes: [
          {
            parts: [
              { text: 'We grabbed two ' },
              { text: 'bento', tone: 'a', arrow: 'stays plain', pos: 'top' },
              { text: ' ' },
              { text: 'boxes', tone: 'b', arrow: '+es at the end', align: 'left' },
              { text: ' for the train.' },
            ],
          },
          {
            parts: [
              { text: 'Please bring three ' },
              { text: 'coffee', tone: 'a' },
              { text: ' ' },
              { text: 'cups', tone: 'b', arrow: 'plural here only', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'I bought two ' },
              { text: 'movie', tone: 'a' },
              { text: ' ' },
              { text: 'tickets', tone: 'b' },
              { text: ' for Friday night.' },
            ],
          },
          {
            parts: [
              { text: 'There are four ' },
              { text: 'ramen', tone: 'a' },
              { text: ' ' },
              { text: 'shops', tone: 'b' },
              { text: ' on this block.' },
            ],
          },
          {
            parts: [
              { text: 'My bag has two ' },
              { text: 'phone', tone: 'a' },
              { text: ' ' },
              { text: 'chargers', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you get food for the Shinkansen?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I picked up two ' },
              { text: 'bento', tone: 'a' },
              { text: ' ' },
              { text: 'boxes', tone: 'b' },
              { text: ' and two ' },
              { text: 'tea', tone: 'a' },
              { text: ' ' },
              { text: 'bottles', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put the type first (singular) and the main thing second (ticket gate, shoe store).',
      'Connect number measurements with a hyphen and drop -s before a thing (a five-minute walk).',
      'When you have two or more, add -s only to the last word (two bento boxes).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Keep the first word singular',
        instruction: 'Tap the natural combined name.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Let\'s check that',
          options: ['shoe store', 'shoes store'],
          circled: 'shoe store',
          after: 'near the station.',
        },
        slashItems: [
          {
            id: '050-s1',
            before: 'Tap your IC card at the',
            options: ['ticket gate.', "ticket's gate."],
            correct: 'ticket gate.',
            after: '',
          },
          {
            id: '050-s2',
            before: 'Where is the nearest',
            options: ['train station?', 'trains station?'],
            correct: 'train station?',
            after: '',
          },
          {
            id: '050-s3',
            before: 'I bought this notebook at a',
            options: ['book store', 'books store'],
            correct: 'book store',
            after: 'in Shibuya.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build hyphen measurements',
        instruction: 'Turn each phrase into "a [number]-[unit] [thing]" (no -s on the unit).',
        kind: 'transform',
        example: {
          kind: 'transform',
          cue: 'walk of five minutes',
          answer: 'a five-minute walk',
        },
        transformItems: [
          {
            id: '050-t1',
            cue: 'trip of three days',
            accepted: ['a three-day trip', 'a 3-day trip'],
            displayAnswer: 'a three-day trip',
          },
          {
            id: '050-t2',
            cue: 'break of ten minutes',
            accepted: ['a ten-minute break', 'a 10-minute break'],
            displayAnswer: 'a ten-minute break',
          },
          {
            id: '050-t3',
            cue: 'ride of two hours',
            accepted: ['a two-hour ride', 'a 2-hour ride'],
            displayAnswer: 'a two-hour ride',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Make two or more',
        instruction: 'Change each singular phrase to plural (only the final word changes!).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Please bring two',
          cue: 'coffee cup',
          answer: 'coffee cups',
          after: 'for us.',
        },
        transformItems: [
          {
            id: '050-t4',
            before: 'We grabbed two',
            cue: 'bento box',
            accepted: ['bento boxes'],
            displayAnswer: 'bento boxes',
            after: 'for lunch.',
          },
          {
            id: '050-t5',
            before: 'I reserved three',
            cue: 'movie ticket',
            accepted: ['movie tickets'],
            displayAnswer: 'movie tickets',
            after: 'online.',
          },
          {
            id: '050-t6',
            before: 'There are two',
            cue: 'flower shop',
            accepted: ['flower shops'],
            displayAnswer: 'flower shops',
            after: 'near the exit.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '050-own',
      cue: 'Describe a short walk or trip using a hyphen phrase (like a five-minute walk) or a two-word name.',
      example: 'My favorite coffee shop is a five-minute walk from the train station.',
      placeholder: '... is a ten-minute walk from the ...',
      checkRule: {
        groups: [
          [
            '\\b(a|an|one|two|three|four|five|six|seven|eight|nine|ten|\\d+)\\s+[a-z0-9]+-(minute|hour|day|week|year|star|yen|floor|room|kilometer|mile)\\b',
            '\\b(train|bus|coffee|shoe|book|ticket|bento|ramen|tea|flower|bike|grocery|convenience|station|phone|laptop|water|movie)\\s+[a-z]+\\b',
          ],
        ],
        minWords: 5,
        hint: 'Include a pair like train station, coffee shop, or a five-minute walk (no -s on the first word).',
        success: 'Clean pairing! Keeping that first word singular sounds totally natural.',
      },
    },
  },

  /* =====================================================================
   * 051: Dates, years, was born, and ago
   * ===================================================================== */
  {
    id: '051',
    number: 51,
    sectionId: 3,
    stage: 2,
    title: 'Dates, years, was born, and ago',
    subtitle: 'US style: write October 3, say October third (1st, 2nd, 3rd, -th).',
    patternPreview: 'May 10, nineteen ninety-eight, ago',
    coverLeft: 'assets/grammar/ch-051-a.jpg',
    coverRight: 'assets/grammar/ch-051-b.jpg',
    searchTerms:
      '051 51 dates, years, was born, and ago may 10, nineteen ninety-eight, ago 1. us style: write october 3, say october third (1st, 2nd, 3rd, -th). 2. say years in pairs (1998 = nineteen ninety-eight) and use was born. 3. put ago after a ',
    colorKey: {
      aLabel: 'Month + order number / year',
      bLabel: 'was born / time + ago',
    },
    points: [
      {
        number: 1,
        title: 'Saying dates US style',
        explain: 'Write month + number (October 3), and say the order word (October third).',
        heroes: [
          {
            parts: [
              { text: 'Our Kyoto trip starts on ' },
              { text: 'May 10', tone: 'a', arrow: 'say "May tenth"', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "Ren's birthday is " },
              { text: 'October 3', tone: 'a', arrow: 'say "October third"', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-051-a.jpg',
          alt: 'Desk wall calendar opened to October with a red circle around October 3',
          tone: 'a',
        },
        build: {
          caption: 'How to read dates and years aloud',
          headers: [
            { label: 'You write' },
            { label: 'You say', tone: 'a' },
            { label: 'Quick note' },
          ],
          rows: [
            [{ text: 'May 1 / 2 / 3' }, { text: 'May first / second / third', tone: 'a' }, { text: 'Special: 1st, 2nd, 3rd.' }],
            [{ text: 'October 10' }, { text: 'October tenth', tone: 'a' }, { text: 'Most dates end in -th.' }],
            [{ text: '1998' }, { text: 'nineteen ninety-eight', tone: 'a' }, { text: 'Split into two pairs.' }],
            [{ text: '2024' }, { text: 'twenty twenty-four', tone: 'a' }, { text: 'Or "two thousand twenty-four."' }],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'New Year\'s Day is ' },
              { text: 'January 1', tone: 'a' },
              { text: ' (January first).' },
            ],
          },
          {
            parts: [
              { text: 'The festival begins on ' },
              { text: 'July 2', tone: 'a' },
              { text: ' (July second).' },
            ],
          },
          {
            parts: [
              { text: 'My flight leaves on ' },
              { text: 'March 21', tone: 'a' },
              { text: ' (March twenty-first).' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When does your Osaka workshop start?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'On ' },
              { text: 'May 10', tone: 'a' },
              { text: ' (May tenth)!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Years in pairs and was born',
        explain: 'Read most years in two pairs (nineteen ninety-eight). Always use was or were before born.',
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'was born', tone: 'b', arrow: 'always keep was', align: 'right' },
              { text: ' on ' },
              { text: 'October 3, 1998', tone: 'a', arrow: 'nineteen ninety-eight', pos: 'top' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'My sister and I ' },
              { text: 'were born', tone: 'b', arrow: 'were for 2+', align: 'left' },
              { text: ' in ' },
              { text: '2004', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        image: {
          src: 'assets/grammar/ch-051-b.jpg',
          alt: 'Ren smiling with moving boxes outside a sunny Osaka apartment building',
          tone: 'b',
        },
        memo: {
          label: 'Note',
          text: 'Always pair born with was or were ("I was born in 1998," never "I born"). For 2000 to 2009, say "two thousand four"; from 2010 on, use pairs ("twenty twenty-six").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'was born', tone: 'b' },
              { text: ' in ' },
              { text: '1995', tone: 'a' },
              { text: ' in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Where ' },
              { text: 'were you born', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Our startup started in ' },
              { text: '2021', tone: 'a' },
              { text: ' (twenty twenty-one).' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'When ' },
              { text: 'was Ren born', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He ' },
              { text: 'was born', tone: 'b' },
              { text: ' on ' },
              { text: 'October 3, 1998', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Counting back with ago',
        explain: 'Put ago right after a length of time to count back from right now.',
        heroes: [
          {
            parts: [
              { text: 'He moved to Osaka ' },
              { text: 'four years ago', tone: 'b', arrow: 'time + ago', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'That ramen shop opened ' },
              { text: 'three months ago', tone: 'b', arrow: 'no "in" before', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Ago always counts backward from right now, so put it right after the time with no "in": say "four years ago," never "in four years ago."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The express train left ' },
              { text: 'two minutes ago', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'I visited Sapporo ' },
              { text: 'five years ago', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'We met ' },
              { text: 'two weeks ago', tone: 'b' },
              { text: ' at a cafe in Shibuya.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'When did Ren move to Osaka?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He moved there ' },
              { text: 'four years ago', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Write month + number (October 3), and say the order word aloud (October third).',
      'Read most years in two pairs (nineteen ninety-eight), and always use was/were + born.',
      'Put ago right after a length of time to count back from now (four years ago).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Say dates cleanly',
        instruction: 'Tap the right spoken date or small word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'We say May 10 as',
          options: ['May tenth.', 'May ten.'],
          circled: 'May tenth.',
          after: '',
        },
        slashItems: [
          {
            id: '051-s1',
            before: 'We say October 3 as',
            options: ['October third.', 'October three.'],
            correct: 'October third.',
            after: '',
          },
          {
            id: '051-s2',
            before: 'My birthday is',
            options: ['on', 'in'],
            correct: 'on',
            after: 'July 1.',
          },
          {
            id: '051-s3',
            before: 'We say July 1 as',
            options: ['July first.', 'July one.'],
            correct: 'July first.',
            after: '',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Use was / were born and year pairs',
        instruction: 'Tap the natural English phrasing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Ren',
          options: ['was born', 'born'],
          circled: 'was born',
          after: 'in 1998.',
        },
        slashItems: [
          {
            id: '051-s4',
            before: 'Where',
            options: ['were you born?', 'did you born?'],
            correct: 'were you born?',
            after: '',
          },
          {
            id: '051-s5',
            before: 'We read 1998 aloud as',
            options: ['nineteen ninety-eight.', 'one thousand nine hundred ninety-eight.'],
            correct: 'nineteen ninety-eight.',
            after: '',
          },
          {
            id: '051-s6',
            before: 'My parents',
            options: ['were born', 'was born'],
            correct: 'were born',
            after: 'in Hokkaido.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Add ago after the time',
        instruction: 'Turn each length of time into a clean "... ago" phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ren moved to Osaka',
          cue: '4 years',
          answer: 'four years ago',
        },
        transformItems: [
          {
            id: '051-t1',
            before: 'He moved to Osaka',
            cue: '2 weeks',
            accepted: ['two weeks ago', '2 weeks ago'],
            displayAnswer: 'two weeks ago',
          },
          {
            id: '051-t2',
            before: 'The train left',
            cue: '10 minutes',
            accepted: ['ten minutes ago', '10 minutes ago'],
            displayAnswer: 'ten minutes ago',
          },
          {
            id: '051-t3',
            before: 'This cafe opened',
            cue: '3 months',
            accepted: ['three months ago', '3 months ago'],
            displayAnswer: 'three months ago',
          },
        ],
      },
    ],
    yourTurn: {
      id: '051-own',
      cue: 'Say when you were born OR when you started something using ago.',
      example: 'I was born on May 10, 1998, and I moved to Tokyo three years ago.',
      placeholder: 'I was born in ... / I moved here ... ago.',
      checkRule: {
        groups: [['\\b(was born|were born|ago)\\b']],
        minWords: 4,
        hint: 'Use was born (with a year or date) or a time + ago (like two years ago).',
        success: 'Natural and exact! Say the date or year aloud once to practice the rhythm.',
      },
    },
  },
]
