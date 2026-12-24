import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 156. Flipping word order for dramatic emphasis
   * ===================================================================== */
  {
    id: '156',
    number: 156,
    sectionId: 11,
    stage: 4,
    title: 'Flipping word order for dramatic emphasis',
    subtitle:
      'Front-load Never / Rarely / Seldom and flip helper + subject (Never have I tasted...).',
    patternPreview: 'Never have I..., Not only..., No sooner had...',
    coverLeft: 'assets/grammar/ch-156-a.jpg',
    coverRight: 'assets/grammar/ch-156-b.jpg',
    searchTerms:
      '156 156 flipping word order for dramatic emphasis never have i..., not only..., no sooner had... 1. front-load never / rarely / seldom and flip helper + subject (never have i tasted...). 2. add do / does / did when no helper exists (not only did she finish ',
    colorKey: {
      aLabel: 'Front opener',
      bLabel: 'Flipped helper + person',
    },
    points: [
      {
        number: 1,
        title: 'Front-loading Never, Rarely, or Seldom',
        explain:
          'Put Never, Rarely, or Seldom first for drama, then flip the helper before the person.',
        image: {
          src: 'assets/grammar/ch-156-a.jpg',
          alt: 'Friends amazed over steaming bowls of rich ramen at a tiny Kyoto shop',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Never', tone: 'a', arrow: 'front negative', align: 'right' },
              { text: ' ' },
              { text: 'have I', tone: 'b', arrow: 'helper first', align: 'right', pos: 'top' },
              { text: ' tasted ramen this rich in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Rarely', tone: 'a', arrow: 'front opener', align: 'right' },
              { text: ' ' },
              { text: 'have we', tone: 'b', arrow: 'flipped order', align: 'right', pos: 'top' },
              { text: ' seen Shibuya Crossing this peaceful.' },
            ],
          },
        ],
        build: {
          caption: 'Move the negative word up front and flip the helper first',
          headers: [
            { label: 'Normal order' },
            { label: 'Front opener', tone: 'a' },
            { label: 'Flipped helper + person', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I have never tasted...' },
              { text: 'Never', tone: 'a' },
              { text: 'have I tasted...', tone: 'b' },
            ],
            [
              { text: 'We rarely have...' },
              { text: 'Rarely', tone: 'a' },
              { text: 'do we have...', tone: 'b' },
            ],
            [
              { text: 'She seldom is...' },
              { text: 'Seldom', tone: 'a' },
              { text: 'is she...', tone: 'b' },
            ],
            [
              { text: 'Ken had never felt...' },
              { text: 'Never', tone: 'a' },
              { text: 'had Ken felt...', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Always flip helper before person after a front negative ("Never have I seen...", never "Never I have seen..."). It borrows question word order to signal instant drama in talks and stories.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Never', tone: 'a' },
              { text: ' ' },
              { text: 'had Aoi', tone: 'b' },
              { text: ' seen Mount Fuji look so clear from the train.' },
            ],
          },
          {
            parts: [
              { text: 'Seldom', tone: 'a' },
              { text: ' ' },
              { text: 'is the morning express', tone: 'b' },
              { text: ' delayed even two minutes.' },
            ],
          },
          {
            parts: [
              { text: 'Rarely', tone: 'a' },
              { text: ' ' },
              { text: 'can you', tone: 'b' },
              { text: ' find a quiet seat in Shinjuku at six.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How was that back-alley ramen shop near Kiyomizu?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Never', tone: 'a' },
              { text: ' ' },
              { text: 'have I', tone: 'b' },
              { text: ' tasted yuzu broth that fresh!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Bringing in do, does, or did with Not only and Little',
        explain:
          'When there is no helper word, add do, does, or did right after Not only or Little.',
        image: {
          src: 'assets/grammar/ch-156-b.jpg',
          alt: 'Coworker smiling at a desk after finishing slides early before a Tokyo office meeting',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Not only', tone: 'a', arrow: 'front boost', align: 'right' },
              { text: ' ' },
              { text: 'did Haruka', tone: 'b', arrow: 'add did first', align: 'right', pos: 'top' },
              { text: ' finish early, she also organized the handouts.' },
            ],
          },
          {
            parts: [
              { text: 'Little', tone: 'a', arrow: 'front surprise', align: 'right' },
              { text: ' ' },
              { text: 'did we', tone: 'b', arrow: 'helper + person', align: 'right', pos: 'top' },
              { text: ' know that the tiny cafe was world famous.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Not only', tone: 'a' },
              { text: ' ' },
              { text: 'does this pass', tone: 'b' },
              { text: ' cover trains, it also works on Kyoto buses.' },
            ],
          },
          {
            parts: [
              { text: 'Rarely', tone: 'a' },
              { text: ' ' },
              { text: 'do we', tone: 'b' },
              { text: ' get snow this heavy in central Tokyo.' },
            ],
          },
          {
            parts: [
              { text: 'Little', tone: 'a' },
              { text: ' ' },
              { text: 'did Ren', tone: 'b' },
              { text: ' expect his side project to go viral.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did Yuki really finish the Osaka client deck before lunch?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not only', tone: 'a' },
              { text: ' ' },
              { text: 'did she', tone: 'b' },
              { text: ' finish it, she also translated the summary.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Instant back-to-back drama: No sooner ... than / Hardly ... when',
        explain:
          'Show two events right on top of each other with No sooner had ... than or Hardly had ... when.',
        heroes: [
          {
            parts: [
              { text: 'No sooner', tone: 'a', arrow: 'instant opener', align: 'right' },
              { text: ' ' },
              { text: 'had we', tone: 'b', arrow: 'flipped had', align: 'right', pos: 'top' },
              { text: ' stepped off the Shinkansen in Kyoto ' },
              { text: 'than', tone: 'a', arrow: 'pairs with sooner', align: 'left' },
              { text: ' a warm spring shower started.' },
            ],
          },
          {
            parts: [
              { text: 'Hardly', tone: 'a', arrow: 'instant opener', align: 'right' },
              { text: ' ' },
              { text: 'had Ken', tone: 'b', arrow: 'flipped had', align: 'right', pos: 'top' },
              { text: ' sat down on the train ' },
              { text: 'when', tone: 'a', arrow: 'pairs with hardly', align: 'left' },
              { text: ' his phone started ringing.' },
            ],
          },
        ],
        build: {
          caption: 'Match each dramatic opener with its partner word',
          headers: [
            { label: 'Opener', tone: 'a' },
            { label: 'Flipped first event', tone: 'b' },
            { label: 'Partner + second event', tone: 'a' },
          ],
          rows: [
            [
              { text: 'No sooner', tone: 'a' },
              { text: 'had we stepped off', tone: 'b' },
              { text: 'than it started raining.', tone: 'a' },
            ],
            [
              { text: 'Hardly', tone: 'a' },
              { text: 'had the cafe opened', tone: 'b' },
              { text: 'when a line formed.', tone: 'a' },
            ],
            [
              { text: 'No sooner', tone: 'a' },
              { text: 'had Mina sent it', tone: 'b' },
              { text: 'than the client replied.', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Easy memory trick: "sooner" is an -er comparison word, so it always pairs with "than" (No sooner ... than). "Hardly" has no -er, so it pairs with "when."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'No sooner', tone: 'a' },
              { text: ' ' },
              { text: 'had we', tone: 'b' },
              { text: ' folded our umbrellas ' },
              { text: 'than', tone: 'a' },
              { text: ' the rain started pouring again.' },
            ],
          },
          {
            parts: [
              { text: 'Hardly', tone: 'a' },
              { text: ' ' },
              { text: 'had the bakery', tone: 'b' },
              { text: ' put out curry bread ' },
              { text: 'when', tone: 'a' },
              { text: ' the tray sold out.' },
            ],
          },
          {
            parts: [
              { text: 'No sooner', tone: 'a' },
              { text: ' ' },
              { text: 'had Sam', tone: 'b' },
              { text: ' boarded the express ' },
              { text: 'than', tone: 'a' },
              { text: ' the doors slid shut.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you get caught in that Kyoto rainstorm?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'No sooner', tone: 'a' },
              { text: ' ' },
              { text: 'had we', tone: 'b' },
              { text: ' left the station ' },
              { text: 'than', tone: 'a' },
              { text: ' the sky opened up.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put Never, Rarely, or Seldom first and flip helper + person (Never have I seen...).',
      'Add do, does, or did when there is no helper (Not only did she finish...).',
      'Pair No sooner had ... than and Hardly had ... when for instant back-to-back events.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Flipping helper + person after Never, Rarely, or Seldom',
        instruction: 'Tap the correct flipped order.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How was that ryokan in Hakone?',
          before: 'Never',
          options: ['have I', 'I have'],
          circled: 'have I',
          after: 'slept so well on a trip.',
        },
        slashItems: [
          {
            id: '156-s1',
            speakerA: 'Look at how clear Mount Fuji is today.',
            before: 'Rarely',
            options: ['have we', 'we have', 'we had'],
            correct: 'have we',
            after: 'seen the peak without a single cloud.',
          },
          {
            id: '156-s2',
            speakerA: 'Does the Narita Express run late?',
            before: 'Seldom',
            options: ['it is', 'is it', 'does it'],
            correct: 'is it',
            after: 'even one minute behind schedule.',
          },
          {
            id: '156-s3',
            speakerA: 'Did Maya enjoy the fireworks in Osaka?',
            before: 'Never',
            options: ['she had', 'had she', 'has she'],
            correct: 'had she',
            after: 'watched a summer show that huge before.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Adding do, does, or did with Not only and Little',
        instruction: 'Rewrite the start using the flipped helper and plain verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'She finished early. -> Not only',
          cue: 'did + she + finish',
          answer: 'did she finish',
          after: 'early, she also helped Ken.',
        },
        transformItems: [
          {
            id: '156-t1',
            before: 'We knew little. -> Little',
            cue: 'did + we + know',
            accepted: ['did we know'],
            displayAnswer: 'did we know',
            after: 'how famous the tiny ramen stall was.',
          },
          {
            id: '156-t2',
            before: 'This card works on trains. -> Not only',
            cue: 'does + this card + work',
            accepted: ['does this card work', 'does it work'],
            displayAnswer: 'does this card work',
            after: 'on trains, it pays at convenience stores too.',
          },
          {
            id: '156-t3',
            before: 'They rarely cancel the ferry. -> Rarely',
            cue: 'do + they + cancel',
            accepted: ['do they cancel'],
            displayAnswer: 'do they cancel',
            after: 'the morning ferry in calm weather.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'No sooner ... than vs. Hardly ... when',
        instruction: 'Tap the partner word that matches the dramatic opener.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'No sooner had we ordered our matcha',
          options: ['than', 'when'],
          circled: 'than',
          after: 'the cafe filled up completely.',
        },
        slashItems: [
          {
            id: '156-s4',
            speakerA: 'Was the Shinkansen platform busy?',
            before: 'No sooner had the train pulled in',
            options: ['than', 'when', 'that'],
            correct: 'than',
            after: 'hundreds of commuters stepped out.',
          },
          {
            id: '156-s5',
            speakerA: 'Did you get a chance to rest?',
            before: 'Hardly had Sora opened her book',
            options: ['than', 'when', 'while'],
            correct: 'when',
            after: 'her delivery buzzer rang.',
          },
          {
            id: '156-s6',
            speakerA: 'How fast did the sakura bloom this spring?',
            before: 'No sooner had the warm week begun',
            options: ['when', 'than', 'then'],
            correct: 'than',
            after: 'every tree along the river turned pink.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '156-own',
      cue: 'Write one dramatic sentence starting with Never have I..., Rarely do..., Not only did..., or No sooner had....',
      example: 'Never have I seen Shibuya Station so quiet on a Sunday morning.',
      placeholder: 'e.g. Never have I tasted ramen this good before.',
      checkRule: {
        groups: [
          [
            '^\\s*(never|rarely|seldom|not only|little|no sooner|hardly)\\s+(have|has|had|do|does|did|am|is|are|was|were|can|could|will|would)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Start with Never, Rarely, Not only, Little, No sooner, or Hardly, followed straight by a helper like have, did, or had.',
        success: 'Dramatic and crisp! Say the flipped start aloud to feel the rhythm.',
      },
    },
  },

  /* =====================================================================
   * 157. Putting the spotlight first
   * ===================================================================== */
  {
    id: '157',
    number: 157,
    sectionId: 11,
    stage: 4,
    title: 'Putting the spotlight first',
    subtitle:
      'Spotlight a feeling or takeaway: What ... is / was ... (What I love about Kyoto is the quiet mornings).',
    patternPreview: 'What I love is..., It was ... who...',
    coverLeft: 'assets/grammar/ch-157-a.jpg',
    coverRight: 'assets/grammar/ch-157-b.jpg',
    searchTerms:
      '157 157 putting the spotlight first what i love is..., it was ... who... 1. spotlight a feeling or takeaway: what ... is / was ... (what i love about kyoto is the quiet mornings). 2. category opener: the reason / the thing / the plac',
    colorKey: {
      aLabel: 'Spotlight opener',
      bLabel: 'Main focus',
    },
    points: [
      {
        number: 1,
        title: 'Spotlighting a takeaway with What ... is / was ...',
        explain:
          'Start with What plus a short idea, then add is or was to drop your main point at the end.',
        image: {
          src: 'assets/grammar/ch-157-a.jpg',
          alt: 'Quiet sunrise over a narrow wooden street in Kyoto with warm tea steam',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'What I love about Kyoto', tone: 'a', arrow: 'spotlight setup', align: 'right' },
              { text: ' is ' },
              {
                text: 'the quiet mornings',
                tone: 'b',
                arrow: 'main takeaway',
                align: 'left',
                pos: 'top',
              },
              { text: '.' },
            ],
          },
          {
            parts: [
              {
                text: 'What Ren needs right now',
                tone: 'a',
                arrow: 'spotlight setup',
                align: 'right',
              },
              { text: ' is ' },
              { text: 'a hot bath', tone: 'b', arrow: 'main focus', align: 'left', pos: 'top' },
              { text: ' and a long nap.' },
            ],
          },
        ],
        build: {
          caption: 'Turn a flat line into a clear spotlight',
          headers: [
            { label: 'Plain line' },
            { label: 'Spotlight setup', tone: 'a' },
            { label: 'Key focus', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I love quiet mornings.' },
              { text: 'What I love is', tone: 'a' },
              { text: 'the quiet mornings.', tone: 'b' },
            ],
            [
              { text: 'The speed surprised me.' },
              { text: 'What surprised me was', tone: 'a' },
              { text: 'how fast the train was.', tone: 'b' },
            ],
            [
              { text: 'We need extra seats.' },
              { text: 'What we need is', tone: 'a' },
              { text: 'two more chairs.', tone: 'b' },
            ],
            [
              { text: 'Humidity bothers Ken.' },
              { text: 'What bothers Ken is', tone: 'a' },
              { text: 'the July humidity.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Always start this spotlight with "What," never "That." Say "What I need is sleep" (never "That I need is sleep").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'What surprised Maya', tone: 'a' },
              { text: ' was ' },
              { text: 'how clean the train stations are', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'What I miss about Hokkaido', tone: 'a' },
              { text: ' is ' },
              { text: 'the crisp autumn air', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'What matters most today', tone: 'a' },
              { text: ' is ' },
              { text: 'catching the 8:10 Shinkansen', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you still enjoy walking through Gion before work?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'What I love most', tone: 'a' },
              { text: ' is ' },
              { text: 'hearing only footsteps and birds', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Category openers: The reason / The thing / The place',
        explain:
          'Start with The reason, The thing, or The place, then put your key answer right after is or was.',
        image: {
          src: 'assets/grammar/ch-157-b.jpg',
          alt: 'Steaming late-night ramen stall glowing warmly on a rainy Osaka street corner',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The place', tone: 'a', arrow: 'category opener', align: 'right' },
              { text: ' Yuki recommends most is ' },
              { text: 'a tiny matcha bar', tone: 'b', arrow: 'spotlight answer', align: 'left' },
              { text: ' in Uji.' },
            ],
          },
          {
            parts: [
              { text: 'The reason', tone: 'a', arrow: 'category opener', align: 'right' },
              { text: ' we left early was ' },
              { text: 'the typhoon warning', tone: 'b', arrow: 'spotlight answer', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The thing I appreciate about Sam', tone: 'a' },
              { text: ' is ' },
              { text: 'his calm attitude', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The only problem', tone: 'a' },
              { text: ' was ' },
              { text: 'the thirty-minute wait for lockers', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The person who helped us', tone: 'a' },
              { text: ' was ' },
              { text: 'the station attendant by gate four', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did you pick that neighborhood apartment?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The main reason', tone: 'a' },
              { text: ' was ' },
              { text: 'the five-minute walk to the Chuo Line', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Pinpointing one exact detail: It was ... who / that',
        explain:
          'Put It is or It was right before the exact person or thing you want to spotlight or correct.',
        heroes: [
          {
            parts: [
              { text: 'It was', tone: 'a', arrow: 'pinpoint opener', align: 'right' },
              { text: ' ' },
              { text: 'the late-night ramen stall', tone: 'b', arrow: 'exact focus', align: 'right', pos: 'top' },
              { text: ' near our hotel ' },
              { text: 'that', tone: 'a', arrow: 'links the rest', align: 'left' },
              { text: ' made the Osaka work trip unforgettable.' },
            ],
          },
          {
            parts: [
              { text: 'It was', tone: 'a', arrow: 'pinpoint opener', align: 'right' },
              { text: ' ' },
              {
                text: 'our teammate Mina',
                tone: 'b',
                arrow: 'exact person',
                align: 'right',
                pos: 'top',
              },
              { text: ' ' },
              { text: 'who', tone: 'a', arrow: 'links to action', align: 'left' },
              { text: ' booked the Shinkansen seats, not Ken.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the spotlight frame that matches your message',
          headers: [
            { label: 'Frame', tone: 'a' },
            { label: 'Best used for' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'What ... is / was', tone: 'a' },
              { text: 'Feelings and takeaways' },
              { text: 'What I want is hot tea.', tone: 'b' },
            ],
            [
              { text: 'The reason / place ... is', tone: 'a' },
              { text: 'Naming one category' },
              { text: 'The place I love is Nara.', tone: 'b' },
            ],
            [
              { text: 'It is / was [X] who / that', tone: 'a' },
              { text: 'Correcting or pinpointing' },
              { text: 'It was Aoi who called.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In English, listeners pay extra attention to the spotlight slot. "It was Mina who booked it" politely fixes a wrong guess while putting the true answer right up front.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'It was', tone: 'a' },
              { text: ' ' },
              { text: 'on Tuesday', tone: 'b' },
              { text: ' ' },
              { text: 'that', tone: 'a' },
              { text: ' the bakery introduced its new melon bread.' },
            ],
          },
          {
            parts: [
              { text: 'It is', tone: 'a' },
              { text: ' ' },
              { text: 'the friendly staff', tone: 'b' },
              { text: ' ' },
              { text: 'who', tone: 'a' },
              { text: ' keep regulars coming back to this cafe.' },
            ],
          },
          {
            parts: [
              { text: 'It was', tone: 'a' },
              { text: ' ' },
              { text: 'my IC card', tone: 'b' },
              { text: ' ' },
              { text: 'that', tone: 'a' },
              { text: ' I dropped, not my wallet.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did Ken design the new Tokyo office poster?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Actually, ' },
              { text: 'it was', tone: 'a' },
              { text: ' ' },
              { text: 'Haruka', tone: 'b' },
              { text: ' ' },
              { text: 'who', tone: 'a' },
              { text: ' designed the whole layout.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Start with What ... is / was ... to spotlight a feeling or takeaway (never That).',
      'Use The reason / The thing / The place ... is / was to name one category.',
      'Use It is / was [X] who / that to pinpoint or correct one exact detail.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Starting with What ... is / was ...',
        instruction: 'Tap the right spotlight opener.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are you smiling so much?',
          before: '',
          options: ['What I love', 'That I love'],
          circled: 'What I love',
          after: 'about spring is eating lunch in Yoyogi Park.',
        },
        slashItems: [
          {
            id: '157-s1',
            speakerA: 'You look tired after the commute.',
            before: '',
            options: ['What I need', 'That I need', 'Which I need'],
            correct: 'What I need',
            after: 'right now is a strong iced coffee.',
          },
          {
            id: '157-s2',
            speakerA: 'How was your first week in Osaka?',
            before: '',
            options: ['That surprised me', 'What surprised me', 'Who surprised me'],
            correct: 'What surprised me',
            after: 'was how warmly everyone greeted us.',
          },
          {
            id: '157-s3',
            speakerA: 'Are you still looking for an apartment?',
            before: '',
            options: ['What matters most', 'That matters most', 'It matters most'],
            correct: 'What matters most',
            after: 'is living near a quiet station.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Category openers: The reason / The thing / The place',
        instruction: 'Rewrite each line starting with the given opener.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I love the rooftop cafe most. ->',
          cue: 'The place I love most',
          answer: 'The place I love most is',
          after: 'the rooftop cafe.',
        },
        transformItems: [
          {
            id: '157-t1',
            before: 'We stayed inside because of the rain. ->',
            cue: 'The reason we stayed inside',
            accepted: ['the reason we stayed inside was', 'the reason we stayed inside is'],
            displayAnswer: 'The reason we stayed inside was',
            after: 'the heavy rain.',
          },
          {
            id: '157-t2',
            before: 'I admire Yuki for her patience. ->',
            cue: 'The thing I admire about Yuki',
            accepted: ['the thing i admire about yuki is'],
            displayAnswer: 'The thing I admire about Yuki is',
            after: 'her patience.',
          },
          {
            id: '157-t3',
            before: 'Ken found my lost umbrella. ->',
            cue: 'The person who found my umbrella',
            accepted: ['the person who found my umbrella was'],
            displayAnswer: 'The person who found my umbrella was',
            after: 'Ken.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Pinpointing with It is / It was ... who / that',
        instruction: 'Tap the correct linking word to spotlight the exact detail.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did Ren bring the Kyoto snacks?',
          before: 'No, it was Aoi',
          options: ['who', 'what'],
          circled: 'who',
          after: 'brought them from the station.',
        },
        slashItems: [
          {
            id: '157-s4',
            speakerA: 'Was the hotel room the best part of Osaka?',
            before: 'It was the street food',
            options: ['that', 'what', 'who'],
            correct: 'that',
            after: 'made the whole weekend unforgettable.',
          },
          {
            id: '157-s5',
            speakerA: 'Who fixed the office printer?',
            before: 'It was Sam',
            options: ['who', 'what', 'which'],
            correct: 'who',
            after: 'cleared the paper jam before nine.',
          },
          {
            id: '157-s6',
            speakerA: 'Did you move to Tokyo in spring?',
            before: 'Actually, it was in October',
            options: ['that', 'who', 'what'],
            correct: 'that',
            after: 'I finally unpacked my boxes.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '157-own',
      cue: 'Write one spotlight sentence starting with What I love..., The reason..., or It was ... who/that....',
      example: 'What I love about my neighborhood is the quiet bakery by the station.',
      placeholder: 'e.g. What I love about weekends is drinking matcha slowly at home.',
      checkRule: {
        groups: [
          [
            '^\\s*what\\b.+\\b(is|was|are|were)\\b',
            '^\\s*the\\s+(reason|thing|place|person|part)\\b.+\\b(is|was)\\b',
            '^\\s*it\\s+(is|was)\\b.+\\b(who|that)\\b',
          ],
        ],
        minWords: 6,
        hint: 'Start with "What ... is/was ...", "The reason/place/thing ... is/was ...", or "It is/was ... who/that ...".',
        success: 'Bright spotlight! Notice how the main point lands clearly at the end.',
      },
    },
  },

  /* =====================================================================
   * 158. Trimming and upgrading who / which
   * ===================================================================== */
  {
    id: '158',
    number: 158,
    sectionId: 11,
    stage: 4,
    title: 'Trimming and upgrading who / which',
    subtitle:
      "Drop who / that / which when it's the receiver (the cafe we tried), keep it when it's the doer.",
    patternPreview: 'dropping receiver that, , which comments, whom',
    coverLeft: 'assets/grammar/ch-158-a.jpg',
    coverRight: 'assets/grammar/ch-158-b.jpg',
    searchTerms:
      "158 158 trimming and upgrading who / which dropping receiver that, , which comments, whom 1. drop who / that / which when it's the receiver (the cafe we tried), keep it when it's the doer (the chef who opened it). 2. use , which to comment on a whole",
    colorKey: {
      aLabel: 'Trimmed or kept link',
      bLabel: 'Whole-idea comment',
    },
    points: [
      {
        number: 1,
        title: 'Dropping receiver that vs. keeping doer who / that',
        explain:
          'Drop who, that, or which when a new person follows. Keep it when an action word comes right next.',
        image: {
          src: 'assets/grammar/ch-158-a.jpg',
          alt: 'Two friends outside a popular neighborhood hair salon in Shibuya checking bookings',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The salon ' },
              { text: 'Yuki recommended', tone: 'a', arrow: 'drop that: Yuki next', align: 'right' },
              { text: ' was booked solid all week.' },
            ],
          },
          {
            parts: [
              { text: 'The chef ' },
              { text: 'who opened', tone: 'a', arrow: 'keep who: verb next', align: 'right' },
              { text: ' that ramen shop trained in Sapporo.' },
            ],
          },
        ],
        build: {
          caption: 'Check the very next word to decide: drop or keep?',
          headers: [
            { label: 'Next word' },
            { label: 'Rule' },
            { label: 'Natural English', tone: 'a' },
          ],
          rows: [
            [
              { text: 'New person (we, Yuki)' },
              { text: 'Drop who / that / which' },
              { text: 'the cafe we tried', tone: 'a' },
            ],
            [
              { text: 'New person (I, Ken)' },
              { text: 'Drop who / that' },
              { text: 'the friend I met', tone: 'a' },
            ],
            [
              { text: 'Action word (opened)' },
              { text: 'Keep who / that' },
              { text: 'the chef who opened it', tone: 'a' },
            ],
            [
              { text: 'Action word (stops)' },
              { text: 'Keep that / which' },
              { text: 'the train that stops here', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Keep "who" or "that" whenever no new person follows it. Say "the chef who opened it" (never "the chef opened it").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The matcha cake ' },
              { text: 'Haruka baked', tone: 'a' },
              { text: ' disappeared in five minutes.' },
            ],
          },
          {
            parts: [
              { text: 'Do you know the barista ' },
              { text: 'who works', tone: 'a' },
              { text: ' the morning shift?' },
            ],
          },
          {
            parts: [
              { text: 'The umbrella ' },
              { text: 'I left', tone: 'a' },
              { text: ' on the Yamanote Line was turned in.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How was the curry shop ' },
              { text: 'Sam told', tone: 'a' },
              { text: ' us about?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Awesome! The owner ' },
              { text: 'who runs', tone: 'a' },
              { text: ' it even gave us free iced tea.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Commenting on a whole sentence with , which',
        explain:
          'Add a comma and which to react to the whole earlier situation, not just one single word.',
        image: {
          src: 'assets/grammar/ch-158-b.jpg',
          alt: 'Coworkers relieved as a backup laptop charger saves a Tokyo presentation',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The salon Yuki recommended was booked solid' },
              { text: ', which', tone: 'b', arrow: 'whole situation', align: 'left' },
              { text: ' meant we had to wait until Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'Ren packed an extra adapter' },
              { text: ', which', tone: 'b', arrow: 'comments on all', align: 'left' },
              { text: ' saved our morning presentation.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always use ", which" (never ", that") to comment on the whole earlier idea. In speech, add a brief pause before "which" so listeners hear you are sharing a reaction.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The last express was canceled' },
              { text: ', which', tone: 'b' },
              { text: ' forced everyone onto the local train.' },
            ],
          },
          {
            parts: [
              { text: 'The landlord lowered the renewal fee' },
              { text: ', which', tone: 'b' },
              { text: ' was a huge relief for Aoi.' },
            ],
          },
          {
            parts: [
              { text: 'It stopped raining right at noon' },
              { text: ', which', tone: 'b' },
              { text: ' let us eat our bento in the park.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you make your flight from Haneda in time?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Security had zero line' },
              { text: ', which', tone: 'b' },
              { text: ' gave me time for a hot bowl of udon.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Recognizing formal whom',
        explain:
          'In formal emails or writing, whom replaces who for a receiver, especially right after to, with, or for.',
        heroes: [
          {
            parts: [
              { text: 'The mentor ' },
              { text: 'with whom', tone: 'a', arrow: 'formal after with', align: 'right' },
              { text: ' Haruka worked now leads the Osaka branch.' },
            ],
          },
          {
            parts: [
              { text: 'The colleague ' },
              { text: 'to whom', tone: 'a', arrow: 'formal writing', align: 'right' },
              { text: ' I sent the file replied within an hour.' },
            ],
          },
        ],
        build: {
          caption: 'How everyday English compares with formal whom',
          headers: [
            { label: 'Everyday speech' },
            { label: 'Formal writing', tone: 'a' },
          ],
          rows: [
            [
              { text: 'the manager I spoke to' },
              { text: 'the manager to whom I spoke', tone: 'a' },
            ],
            [
              { text: 'the designer Ken works with' },
              { text: 'the designer with whom Ken works', tone: 'a' },
            ],
            [
              { text: 'the guests we booked seats for' },
              { text: 'the guests for whom we booked seats', tone: 'a' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'The client ' },
              { text: 'for whom', tone: 'a' },
              { text: ' we built the demo loved the clean design.' },
            ],
          },
          {
            parts: [
              { text: 'In daily chat, we simply say the client ' },
              { text: 'we built', tone: 'a' },
              { text: ' the demo for.' },
            ],
          },
          {
            parts: [
              { text: 'She thanked the editor ' },
              { text: 'with whom', tone: 'a' },
              { text: ' she collaborated in Kyoto.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should I use "whom" in this formal introduction email?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sure! "The director ' },
              { text: 'with whom', tone: 'a' },
              { text: ' we met" sounds very polished.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Drop who, that, or which when a new person follows (the cafe we tried).',
      'Keep who or that when an action comes right next (the chef who opened it).',
      'Add , which to comment on a whole sentence, and spot formal whom in writing.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Drop who / that, or keep it?',
        instruction: 'Tap the natural choice (watch if a person or verb comes next).',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Where did you get that tote bag?',
          before: 'At the little craft shop',
          options: ['Yuki showed me', 'showed me'],
          circled: 'Yuki showed me',
          after: 'in Shimokitazawa.',
        },
        slashItems: [
          {
            id: '158-s1',
            speakerA: 'Who runs that new coffee stand?',
            before: 'The barista',
            options: ['who won', 'won', 'whom won'],
            correct: 'who won',
            after: "last year's Tokyo latte contest.",
          },
          {
            id: '158-s2',
            speakerA: 'Did you enjoy the onigiri?',
            before: 'Yes, the salmon rice ball',
            options: ['we bought', 'bought', 'who bought'],
            correct: 'we bought',
            after: 'at the station was still warm.',
          },
          {
            id: '158-s3',
            speakerA: 'Which bus goes to Kinkaku-ji?',
            before: 'Take the bus',
            options: ['that stops', 'stops', 'whom stops'],
            correct: 'that stops',
            after: 'right in front of the north exit.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Commenting on the whole situation with , which',
        instruction: 'Tap the word that comments on the entire earlier idea.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The typhoon passed offshore,',
          options: ['which', 'that'],
          circled: 'which',
          after: 'meant all morning trains ran normally.',
        },
        slashItems: [
          {
            id: '158-s4',
            speakerA: 'Did you get seats together?',
            before: 'Someone offered to switch seats,',
            options: ['which', 'that', 'what'],
            correct: 'which',
            after: 'was really kind of them.',
          },
          {
            id: '158-s5',
            speakerA: 'Why are you home so early?',
            before: 'Our client moved the meeting online,',
            options: ['that', 'which', 'who'],
            correct: 'which',
            after: 'saved me a ninety-minute commute.',
          },
          {
            id: '158-s6',
            speakerA: 'Did the bakery still have curry bread?',
            before: 'They had just pulled out a fresh tray,',
            options: ['which', 'that', 'whom'],
            correct: 'which',
            after: 'made my whole morning.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Upgrading to formal whom or trimming to everyday speech',
        instruction: 'Type the formal or trimmed phrase shown in the cue.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'the cafe that we visited ->',
          cue: 'trim that',
          answer: 'the cafe we visited',
        },
        transformItems: [
          {
            id: '158-t1',
            before: 'the mentor that Haruka worked with ->',
            cue: 'formal: with + whom',
            accepted: ['the mentor with whom haruka worked', 'with whom haruka worked'],
            displayAnswer: 'the mentor with whom Haruka worked',
          },
          {
            id: '158-t2',
            before: 'the book that Ken recommended ->',
            cue: 'trim that',
            accepted: ['the book ken recommended'],
            displayAnswer: 'the book Ken recommended',
          },
          {
            id: '158-t3',
            before: 'the director that I wrote to ->',
            cue: 'formal: to + whom',
            accepted: ['the director to whom i wrote', 'to whom i wrote'],
            displayAnswer: 'the director to whom I wrote',
          },
        ],
      },
    ],
    yourTurn: {
      id: '158-own',
      cue: 'Write one sentence with a ", which" comment on the whole situation (e.g. "... , which saved me a lot of time.").',
      example:
        'The ramen shop Ken recommended was closed, which meant we tried the curry place next door.',
      placeholder: 'e.g. The train arrived right on time, which made my morning calm.',
      checkRule: {
        groups: [[',\\s*which\\s+\\w+']],
        minWords: 6,
        hint: 'Add a comma plus "which" followed by a reaction to the whole earlier sentence (e.g. ", which saved us time").',
        success: 'Smooth flow! That ", which" comment wraps up the whole thought cleanly.',
      },
    },
  },

  /* =====================================================================
   * 159. Places, times, systems, ownership, and what
   * ===================================================================== */
  {
    id: '159',
    number: 159,
    sectionId: 11,
    stage: 4,
    title: 'Places, times, systems, ownership, and what',
    subtitle: 'Link places (where), times (when), and formal systems (whereby).',
    patternPreview: 'where, when, whereby, whose, what, both of which',
    coverLeft: 'assets/grammar/ch-159-a.jpg',
    coverRight: 'assets/grammar/ch-159-b.jpg',
    searchTerms:
      '159 159 places, times, systems, ownership, and what where, when, whereby, whose, what, both of which 1. link places (where), times (when), and formal systems (whereby). 2. ownership for people and companies/places (whose app went viral). 3. use what ("the thing',
    colorKey: {
      aLabel: 'Place / system / owner',
      bLabel: 'What / quantity link',
    },
    points: [
      {
        number: 1,
        title: 'Places (where), times (when), and systems (whereby)',
        explain:
          'Use where for inside a place, when for a moment in time, and whereby for a system or rule.',
        image: {
          src: 'assets/grammar/ch-159-a.jpg',
          alt: 'Tokyo startup teammates working remotely inside a sunny Kyoto wooden guesthouse',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'That is the quiet Kyoto cafe ' },
              { text: 'where', tone: 'a', arrow: 'inside that place', align: 'left' },
              { text: ' Sora wrote her first book.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi joined a startup with a system ' },
              { text: 'whereby', tone: 'a', arrow: 'by which rule', align: 'left' },
              { text: ' teams work from Kyoto once a month.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Only use "where" when an action happens IN or AT that place. If you visit, love, or photograph the place itself, use "that" or drop it ("the cafe that I visited," never "the cafe where I visited").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'April is the season ' },
              { text: 'when', tone: 'a' },
              { text: ' every riverside park turns pink.' },
            ],
          },
          {
            parts: [
              { text: 'The station introduced a rule ' },
              { text: 'whereby', tone: 'a' },
              { text: ' large suitcases need a reserved rack.' },
            ],
          },
          {
            parts: [
              { text: 'This is the bakery ' },
              { text: 'where', tone: 'a' },
              { text: ' Ren buys salt bread every Sunday.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is October a good time to visit Hokkaido?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, it is the month ' },
              { text: 'when', tone: 'a' },
              { text: ' the mountain leaves turn bright red.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Ownership with whose (people, companies, and places)',
        explain:
          'Put whose before a thing to show ownership, not only for people, but also for companies and places.',
        image: {
          src: 'assets/grammar/ch-159-b.jpg',
          alt: 'Young Japanese engineer holding a phone showing a popular transit app in Shibuya',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Aoi joined a Tokyo startup ' },
              { text: 'whose', tone: 'a', arrow: 'startup owns it', align: 'left' },
              { text: ' transit app went viral last spring.' },
            ],
          },
          {
            parts: [
              { text: 'We booked a ryokan ' },
              { text: 'whose', tone: 'a', arrow: 'place owns it', align: 'left' },
              { text: ' rooftop bath faces Mount Fuji.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the exact linking word for each role',
          headers: [
            { label: 'Link word', tone: 'a' },
            { label: 'Job' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'where', tone: 'a' },
              { text: 'Action happens inside a place' },
              { text: 'the park where we jog' },
            ],
            [
              { text: 'when', tone: 'a' },
              { text: 'Time or season' },
              { text: 'the day when we met' },
            ],
            [
              { text: 'whereby', tone: 'a' },
              { text: 'Formal rule or system' },
              { text: 'a policy whereby staff vote' },
            ],
            [
              { text: 'whose', tone: 'a' },
              { text: 'Owner (person, place, firm)' },
              { text: 'a shop whose broth is famous' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Many learners think "whose" is only for people, but English uses it for companies, cities, and hotels too ("a ryokan whose bath faces Fuji") because it sounds much smoother than "of which."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken knows a ceramic artist ' },
              { text: 'whose', tone: 'a' },
              { text: ' teacups are sold in Ginza.' },
            ],
          },
          {
            parts: [
              { text: 'Osaka is a city ' },
              { text: 'whose', tone: 'a' },
              { text: ' street food stays lively past midnight.' },
            ],
          },
          {
            parts: [
              { text: 'We partnered with a roaster ' },
              { text: 'whose', tone: 'a' },
              { text: ' beans come from small farms.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Which hotel did you pick in Kanazawa?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The small one ' },
              { text: 'whose', tone: 'a' },
              { text: ' lobby overlooks the cedar garden.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Using what and quantity links (both of which, most of whom)',
        explain:
          'Use what to mean "the thing that." Add both of which or most of whom to count a group.',
        heroes: [
          {
            parts: [
              { text: 'I packed ' },
              { text: 'what', tone: 'b', arrow: 'the things that', align: 'right' },
              { text: ' we need for our two-day hike in Nikko.' },
            ],
          },
          {
            parts: [
              { text: 'Sam tried two ramen shops, ' },
              { text: 'both of which', tone: 'b', arrow: '2 things counted', align: 'left' },
              { text: ' had a line down the block.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'That quiet park is exactly ' },
              { text: 'what', tone: 'b' },
              { text: ' I needed after a long week.' },
            ],
          },
          {
            parts: [
              { text: 'Thirty guests joined the meetup, ' },
              { text: 'most of whom', tone: 'b' },
              { text: ' worked in design or software.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ordered three pastries, ' },
              { text: 'all of which', tone: 'b' },
              { text: ' were still warm from the oven.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How were the apartments you toured near Meguro?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I saw two sunny places, ' },
              { text: 'both of which', tone: 'b' },
              { text: ' are close to the river.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use where for inside a place, when for a time, and formal whereby for a system.',
      'Use whose for ownership with people, companies, and places (a ryokan whose bath faces Fuji).',
      'Use what for "the thing that," and both of which / most of whom to count a group.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choosing where, when, whereby, or that',
        instruction: 'Tap the exact link word for each sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Remember that tiny bakery in Kobe?',
          before: 'That is the cafe',
          options: ['where', 'when'],
          circled: 'where',
          after: 'we hid from the rain last summer.',
        },
        slashItems: [
          {
            id: '159-s1',
            speakerA: 'Did you like the museum in Naoshima?',
            before: 'It is the coolest island',
            options: ['that', 'where', 'when'],
            correct: 'that',
            after: 'I have ever visited.',
          },
          {
            id: '159-s2',
            speakerA: 'How does your team choose remote days?',
            before: 'We follow a system',
            options: ['whereby', 'when', 'whose'],
            correct: 'whereby',
            after: 'each squad picks two in-office days.',
          },
          {
            id: '159-s3',
            speakerA: 'Do you miss the summer festivals?',
            before: 'August is the month',
            options: ['where', 'when', 'whereby'],
            correct: 'when',
            after: 'fireworks light up Tokyo Bay.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Joining ideas with whose',
        instruction: 'Combine the owner into one smooth phrase using whose.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'a startup (its app went viral) ->',
          cue: 'use whose',
          answer: 'a startup whose app went viral',
        },
        transformItems: [
          {
            id: '159-t1',
            before: 'a hotel (its garden is peaceful) ->',
            cue: 'use whose',
            accepted: ['a hotel whose garden is peaceful'],
            displayAnswer: 'a hotel whose garden is peaceful',
          },
          {
            id: '159-t2',
            before: 'a chef (his soup is famous) ->',
            cue: 'use whose',
            accepted: ['a chef whose soup is famous'],
            displayAnswer: 'a chef whose soup is famous',
          },
          {
            id: '159-t3',
            before: 'a city (its trains run on time) ->',
            cue: 'use whose',
            accepted: ['a city whose trains run on time'],
            displayAnswer: 'a city whose trains run on time',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Using what, both of which, and most of whom',
        instruction: 'Tap the right link for things or people.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Please write down',
          options: ['what', 'that'],
          circled: 'what',
          after: 'you want from the convenience store.',
        },
        slashItems: [
          {
            id: '159-s4',
            speakerA: "Who came to Hana's farewell dinner?",
            before: 'Twelve coworkers came,',
            options: ['most of whom', 'most of which', 'most of them'],
            correct: 'most of whom',
            after: 'had worked with her for years.',
          },
          {
            id: '159-s5',
            speakerA: 'Which tickets did you buy?',
            before: 'I grabbed two window seats,',
            options: ['both of whom', 'both of which', 'both of what'],
            correct: 'both of which',
            after: 'face Mount Fuji.',
          },
          {
            id: '159-s6',
            speakerA: "Did you hear the conductor's update?",
            before: 'Sorry, I missed',
            options: ['what', 'which', 'whose'],
            correct: 'what',
            after: 'he announced about platform five.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '159-own',
      cue: 'Write one sentence about a place, company, or person using where, whose, what, or both of which.',
      example: 'I stayed at a quiet hotel in Kyoto whose garden looked beautiful in the rain.',
      placeholder: 'e.g. Shibuya has a cafe where I like to read on Sundays.',
      checkRule: {
        groups: [
          [
            '\\b(where|whereby|whose)\\s+\\w+',
            '\\b(both|most|all|some|two|three)\\s+of\\s+(which|whom)\\b',
            '\\bwhat\\s+(i|we|you|he|she|they|my|our)\\b',
          ],
        ],
        minWords: 6,
        hint: 'Include where, whose, whereby, what, or a group link like both of which / most of whom.',
        success: 'Clean connection! Every detail clicks right into place.',
      },
    },
  },

  /* =====================================================================
   * 160. Trimming descriptions right after a thing
   * ===================================================================== */
  {
    id: '160',
    number: 160,
    sectionId: 11,
    stage: 4,
    title: 'Trimming descriptions right after a thing',
    subtitle: 'Use -ing right after a doer (people waiting = people who are waiting).',
    patternPreview: 'Passengers waiting..., Tickets bought online...',
    coverLeft: 'assets/grammar/ch-160-a.jpg',
    coverRight: 'assets/grammar/ch-160-b.jpg',
    searchTerms:
      '160 160 trimming descriptions right after a thing passengers waiting..., tickets bought online... 1. use -ing right after a doer (people waiting = people who are waiting). 2. use the third form right after a receiver (tickets bought online = tickets that wer',
    colorKey: {
      aLabel: 'Doer + -ing',
      bLabel: 'Receiver + third form',
    },
    points: [
      {
        number: 1,
        title: 'Trimming an active description with -ing',
        explain:
          'When a person or thing does the action, put the -ing word right after it and drop who is or that are.',
        image: {
          src: 'assets/grammar/ch-160-a.jpg',
          alt: 'Travelers lining up neatly on a Tokyo Station platform for the Narita Express',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Passengers ' },
              { text: 'waiting', tone: 'a', arrow: 'who are waiting', align: 'right' },
              { text: ' for the Narita Express should move to platform nine.' },
            ],
          },
          {
            parts: [
              { text: 'The train ' },
              { text: 'leaving', tone: 'a', arrow: 'that is leaving', align: 'right' },
              { text: ' at 8:15 stops at Shinagawa and Yokohama.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Commuters ' },
              { text: 'holding', tone: 'a' },
              { text: ' paper tickets should use the manned gate.' },
            ],
          },
          {
            parts: [
              { text: 'Anyone ' },
              { text: 'living', tone: 'a' },
              { text: ' near Meguro River knows how busy April gets.' },
            ],
          },
          {
            parts: [
              { text: 'The sign ' },
              { text: 'pointing', tone: 'a' },
              { text: ' to the Hachiko exit is easy to spot.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Which group is joining the Kyoto walking tour?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The travelers ' },
              { text: 'standing', tone: 'a' },
              { text: ' near the green umbrella over there.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Trimming a receiver description with the third form',
        explain:
          'When something was done to the thing, put the third form right after it and drop that was or were.',
        image: {
          src: 'assets/grammar/ch-160-b.jpg',
          alt: 'Commuter picking up an online-booked Shinkansen ticket at a green station machine',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Passengers ' },
              { text: 'waiting', tone: 'a', arrow: 'doer: -ing', align: 'right' },
              { text: ' for the express can pick up tickets ' },
              { text: 'bought', tone: 'b', arrow: 'receiver: 3rd form', align: 'left' },
              { text: ' online at any green machine.' },
            ],
          },
          {
            parts: [
              { text: 'Bento boxes ' },
              { text: 'made', tone: 'b', arrow: 'that were made', align: 'right' },
              { text: ' this morning are on the top shelf.' },
            ],
          },
        ],
        build: {
          caption: 'Trim who / that + be into one crisp word',
          headers: [
            { label: 'Full description' },
            { label: 'Trimmed version', tone: 'a' },
            { label: 'Role' },
          ],
          rows: [
            [
              { text: 'people who are waiting' },
              { text: 'people waiting', tone: 'a' },
              { text: 'doer (-ing)' },
            ],
            [
              { text: 'a bus that goes to Nara' },
              { text: 'a bus going to Nara', tone: 'a' },
              { text: 'doer (-ing)' },
            ],
            [
              { text: 'tickets that were bought online' },
              { text: 'tickets bought online', tone: 'b' },
              { text: 'receiver (3rd form)' },
            ],
            [
              { text: 'tea that is grown in Uji' },
              { text: 'tea grown in Uji', tone: 'b' },
              { text: 'receiver (3rd form)' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Think of it as fast English: "-ing" trims "who is doing" (passengers waiting), and the third form trims "that was done" (tickets bought online). Signs, news, and announcements use this constantly.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Lost items ' },
              { text: 'found', tone: 'b' },
              { text: ' on the train go to the station office.' },
            ],
          },
          {
            parts: [
              { text: 'The ramen ' },
              { text: 'served', tone: 'b' },
              { text: ' at this counter uses homemade noodles.' },
            ],
          },
          {
            parts: [
              { text: 'All slides ' },
              { text: 'sent', tone: 'b' },
              { text: ' before Friday will be printed in color.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where do I collect seats ' },
              { text: 'reserved', tone: 'b' },
              { text: ' on the app?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Scan your QR code at any machine ' },
              { text: 'marked', tone: 'b' },
              { text: ' "Express Pickup."' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Matching opening phrases to the real subject',
        explain:
          'When you start with an -ing or third-form phrase, put the matching person or thing right after the comma.',
        heroes: [
          {
            parts: [
              { text: 'After rinsing', tone: 'a', arrow: 'who rinsed?', align: 'right' },
              { text: ' the rice, ' },
              { text: 'Yuki', tone: 'b', arrow: 'matches opener', align: 'left' },
              { text: ' pressed start on the cooker.' },
            ],
          },
          {
            parts: [
              { text: 'Built', tone: 'b', arrow: 'what was built?', align: 'right' },
              { text: ' in 1964, ' },
              { text: 'the Shinkansen', tone: 'a', arrow: 'matches opener', align: 'left' },
              { text: ' reshaped travel across Japan.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always check who comes right after the comma! "After rinsing the rice, the pot boiled" makes it sound like the pot rinsed the rice. Put "Yuki" right after the comma.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Checking', tone: 'a' },
              { text: ' the typhoon map, ' },
              { text: 'Ken', tone: 'b' },
              { text: ' decided to work from home.' },
            ],
          },
          {
            parts: [
              { text: 'Packed', tone: 'b' },
              { text: ' with fresh fruit, ' },
              { text: 'this Kyoto sandwich', tone: 'a' },
              { text: ' sells out by noon.' },
            ],
          },
          {
            parts: [
              { text: 'Walking', tone: 'a' },
              { text: ' out of Shinjuku Station, ' },
              { text: 'Maya', tone: 'b' },
              { text: ' smelled roasted sweet potatoes.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why is that bakery line already around the corner?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Featured', tone: 'b' },
              { text: ' on TV last night, ' },
              { text: 'their melon bread', tone: 'a' },
              { text: ' is now a huge hit.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Put -ing right after a doer to trim who is / that are (passengers waiting).',
      'Put the third form right after a receiver to trim that was / were (tickets bought online).',
      'After an opening -ing or third-form phrase, put the matching person or thing right after the comma.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choosing -ing (doer) vs. third form (receiver)',
        instruction: 'Tap the right trimmed word after each noun.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Travelers',
          options: ['carrying', 'carried'],
          circled: 'carrying',
          after: 'big bags can take the wide elevator.',
        },
        slashItems: [
          {
            id: '160-s1',
            speakerA: 'Which cafe should we try?',
            before: 'The one',
            options: ['serving', 'served', 'serve'],
            correct: 'serving',
            after: 'hand-whisked matcha by the park.',
          },
          {
            id: '160-s2',
            speakerA: 'Are those seats free?',
            before: 'Only seats',
            options: ['marking', 'marked', 'mark'],
            correct: 'marked',
            after: '"Non-Reserved" are open to everyone.',
          },
          {
            id: '160-s3',
            speakerA: 'Who is that waving near the ticket gate?',
            before: 'The friend',
            options: ['wearing', 'worn', 'wear'],
            correct: 'wearing',
            after: 'the bright yellow raincoat is Sora.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Trimming full descriptions down to one crisp phrase',
        instruction: 'Trim who / that + be out of each phrase.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'tickets that were bought online ->',
          cue: 'trim it',
          answer: 'tickets bought online',
        },
        transformItems: [
          {
            id: '160-t1',
            before: 'people who are waiting in line ->',
            cue: 'trim it',
            accepted: ['people waiting in line'],
            displayAnswer: 'people waiting in line',
          },
          {
            id: '160-t2',
            before: 'noodles that are made by hand ->',
            cue: 'trim it',
            accepted: ['noodles made by hand'],
            displayAnswer: 'noodles made by hand',
          },
          {
            id: '160-t3',
            before: 'emails that were sent yesterday ->',
            cue: 'trim it',
            accepted: ['emails sent yesterday'],
            displayAnswer: 'emails sent yesterday',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Matching the opening phrase to the real subject',
        instruction: 'Tap the subject that matches the opening action cleanly.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'After checking the weather app,',
          options: ['Ren grabbed an umbrella.', 'an umbrella was grabbed.'],
          circled: 'Ren grabbed an umbrella.',
          after: '',
        },
        slashItems: [
          {
            id: '160-s4',
            before: 'After rinsing the rice,',
            options: [
              'Yuki turned on the cooker.',
              'the cooker turned on.',
              'the kitchen smelled nice.',
            ],
            correct: 'Yuki turned on the cooker.',
            after: '',
          },
          {
            id: '160-s5',
            before: 'Baked fresh every hour,',
            options: [
              'customers love these croissants.',
              'these croissants sell out fast.',
              'the chef smiles proudly.',
            ],
            correct: 'these croissants sell out fast.',
            after: '',
          },
          {
            id: '160-s6',
            before: 'Stepping off the Shinkansen in Osaka,',
            options: [
              'the city felt super lively.',
              'Sam heard cheerful voices everywhere.',
              'the station lights looked bright.',
            ],
            correct: 'Sam heard cheerful voices everywhere.',
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '160-own',
      cue: 'Write one trimmed sentence using a noun + -ing (e.g. people waiting) OR a noun + third form (e.g. tickets bought online).',
      example: 'Students studying in the cafe ordered pastries baked this morning.',
      placeholder: 'e.g. Commuters waiting for the express checked updates posted online.',
      checkRule: {
        groups: [
          [
            '\\b(people|passengers|commuters|students|friends|customers|trains|buses|anyone|travelers)\\s+\\w+ing\\b',
            '\\b(tickets|bento|pastries|seats|boxes|packages|emails|coffee|ramen|tea|items|updates|noodles)\\s+(bought|made|baked|served|sent|found|marked|packed|posted|grown|reserved|cooked)\\b',
            '^(after|before|while)?\\s*\\w+(ing|ed)\\b.+,\\s*[a-z]+\\b',
          ],
        ],
        minWords: 5,
        hint: 'Try a trimmed noun + -ing (like "people waiting") or noun + third form (like "tickets bought online").',
        success: 'Super crisp! Trimmed descriptions make your English sound effortlessly natural.',
      },
    },
  },

  /* =====================================================================
   * 161. Future ability and rules
   * ===================================================================== */
  {
    id: '161',
    number: 161,
    sectionId: 11,
    stage: 4,
    title: 'Future ability and rules',
    subtitle: "Never say will can: use will / won't be able to.",
    patternPreview: "will be able to, will have to, won't have to",
    coverLeft: 'assets/grammar/ch-161-a.jpg',
    coverRight: 'assets/grammar/ch-161-b.jpg',
    searchTerms:
      "161 161 future ability and rules will be able to, will have to, won't have to 1. never say will can: use will / won't be able to. 2. never say will must: use will have to (required) vs. won't have to (no longer needed). 3. shared helper h",
    colorKey: {
      aLabel: 'Future ability',
      bLabel: 'Future rule or no need',
    },
    points: [
      {
        number: 1,
        title: "Future ability: will be able to / won't be able to",
        explain:
          "Never put will and can side by side. Swap in will be able to or won't be able to for future ability.",
        image: {
          src: 'assets/grammar/ch-161-a.jpg',
          alt: 'Ken welcoming friends into his bright newly renovated Tokyo apartment',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'After the renovation ends, Ken ' },
              { text: 'will finally be able to', tone: 'a', arrow: 'not will can', align: 'left' },
              { text: ' host friends at home.' },
            ],
          },
          {
            parts: [
              { text: 'Sorry, I ' },
              { text: "won't be able to", tone: 'a', arrow: 'future cannot', align: 'right' },
              { text: ' make Friday dinner in Shibuya.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'With the new direct train, you ' },
              { text: 'will be able to', tone: 'a' },
              { text: ' reach Haneda in 25 minutes.' },
            ],
          },
          {
            parts: [
              { text: 'Will Aoi be able to', tone: 'a' },
              { text: ' join our Kyoto hike next weekend?' },
            ],
          },
          {
            parts: [
              { text: 'Once the rain clears, we' },
              { text: "'ll be able to", tone: 'a' },
              { text: ' see Mount Fuji from the balcony.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Will you be able to', tone: 'a' },
              { text: ' pick up your new sofa on Saturday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! The elevator repair finishes Friday, so they' },
              { text: "'ll be able to", tone: 'a' },
              { text: ' deliver it.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Future rules and relief: will have to vs. won't have to",
        explain:
          "Never say will must. Use will have to for a future rule, and won't have to when something is no longer needed.",
        image: {
          src: 'assets/grammar/ch-161-b.jpg',
          alt: 'Ken happily taking off earplugs as renovation noise stops outside his apartment',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'After the renovation ends, Ken ' },
              { text: "won't have to", tone: 'b', arrow: 'no longer needed', align: 'left' },
              { text: ' wear earplugs anymore.' },
            ],
          },
          {
            parts: [
              { text: 'If the typhoon hits, we ' },
              { text: 'will have to', tone: 'b', arrow: 'not will must', align: 'left' },
              { text: ' move the outdoor market inside.' },
            ],
          },
        ],
        build: {
          caption: 'How can and must switch shape in the future',
          headers: [
            { label: 'Present' },
            { label: 'Future positive', tone: 'a' },
            { label: 'Future negative', tone: 'b' },
          ],
          rows: [
            [
              { text: 'can / cannot' },
              { text: 'will be able to', tone: 'a' },
              { text: "won't be able to", tone: 'b' },
            ],
            [
              { text: 'must / have to' },
              { text: 'will have to', tone: 'b' },
              { text: 'must not (banned)', tone: 'b' },
            ],
            [
              { text: "don't have to" },
              { text: 'optional now' },
              { text: "won't have to (optional later)", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why no "will can" or "will must"? English only allows one main helper per verb, so swap to "will be able to" or "will have to." Also, "won\'t have to" means optional, not forbidden.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Next month, Mina ' },
              { text: "won't have to", tone: 'b' },
              { text: ' commute on Fridays anymore.' },
            ],
          },
          {
            parts: [
              { text: 'Travelers ' },
              { text: 'will have to', tone: 'b' },
              { text: ' reserve a spot for oversized suitcases.' },
            ],
          },
          {
            parts: [
              { text: 'Once we link our IC cards, we ' },
              { text: "won't have to", tone: 'b' },
              { text: ' wait at ticket machines.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do we still need paper forms for the Tokyo office pass?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Only this week. Starting Monday, you ' },
              { text: "won't have to", tone: 'b' },
              { text: ' print anything.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Reading shared helpers by context: rule vs. guess',
        explain:
          'Helpers like must and can shift meaning by context. Look at the whole clue to tell a rule from a guess.',
        heroes: [
          {
            parts: [
              { text: 'All riders ' },
              { text: 'must', tone: 'b', arrow: 'rule: required', align: 'right' },
              { text: ' tap their Suica when leaving the station.' },
            ],
          },
          {
            parts: [
              { text: "Hana's umbrella is dripping; it " },
              { text: 'must', tone: 'a', arrow: 'guess from clue', align: 'left' },
              { text: ' be pouring outside.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: 'can', tone: 'a' },
              { text: ' pay with cash or IC card at this ramen machine.' },
            ],
          },
          {
            parts: [
              { text: 'Tokyo summers ' },
              { text: 'can', tone: 'a' },
              { text: ' get surprisingly humid in August.' },
            ],
          },
          {
            parts: [
              { text: 'That ' },
              { text: "can't", tone: 'b' },
              { text: ' be Ren at the door; he is in Sapporo today.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Look at the line outside that bakery at 7 AM!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Their curry bread ' },
              { text: 'must', tone: 'a' },
              { text: ' be incredible.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Never say will can or will must: swap to will be able to and will have to.',
      "Use won't have to when something is no longer needed (not forbidden).",
      'Check context clues to tell if must or can means a rule or a guess.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Swapping will can to will / won't be able to",
        instruction: 'Rewrite each present ability into natural future English.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Now: I can visit Osaka. -> Next spring, I',
          cue: 'future ability',
          answer: 'will be able to visit',
          after: 'Osaka.',
        },
        transformItems: [
          {
            id: '161-t1',
            before: 'Now: Ken can host friends. -> Soon, Ken',
            cue: 'future ability',
            accepted: ['will be able to host', "'ll be able to host"],
            displayAnswer: 'will be able to host',
            after: 'friends in his apartment.',
          },
          {
            id: '161-t2',
            before: "Now: I can't attend Friday. -> Sorry, I",
            cue: 'future negative ability',
            accepted: ["won't be able to attend", 'will not be able to attend'],
            displayAnswer: "won't be able to attend",
            after: 'the Friday meetup.',
          },
          {
            id: '161-t3',
            before: 'Now: We can see Mount Fuji. -> Tomorrow morning, we',
            cue: 'future ability',
            accepted: ['will be able to see', "'ll be able to see"],
            displayAnswer: 'will be able to see',
            after: 'Mount Fuji clearly.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Choosing will have to, won't have to, or must not",
        instruction: 'Tap the right future rule or no-need phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Do I still need to bring paper tickets tomorrow?',
          before: 'No, you',
          options: ["won't have to", 'must not'],
          circled: "won't have to",
          after: 'bring paper; your phone QR code works fine.',
        },
        slashItems: [
          {
            id: '161-s1',
            speakerA: 'The repair ends tonight, right?',
            before: 'Yes! Tomorrow we',
            options: ["won't have to", 'will must', 'must not'],
            correct: "won't have to",
            after: 'take the detour to the west gate.',
          },
          {
            id: '161-s2',
            speakerA: 'What if the ferry is canceled?',
            before: 'Then we',
            options: ['will must', 'will have to', "won't have to"],
            correct: 'will have to',
            after: 'catch the coastal train instead.',
          },
          {
            id: '161-s3',
            speakerA: 'Can I leave my bike in front of the emergency exit?',
            before: 'No, residents',
            options: ["won't have to", 'must not', "won't be able to"],
            correct: 'must not',
            after: 'block the building hallway.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Rule or guess? Spot the helper meaning',
        instruction: 'Tap what the highlighted helper means in each everyday line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Sam has been hiking for six hours.',
          before: '"He must be starving" expresses a',
          options: ['strong guess', 'strict rule'],
          circled: 'strong guess',
          after: '.',
        },
        slashItems: [
          {
            id: '161-s4',
            speakerA: 'Sign at the gate: Passengers must hold the handrail.',
            before: 'Here, "must" expresses a',
            options: ['strict rule', 'strong guess', 'past habit'],
            correct: 'strict rule',
            after: '.',
          },
          {
            id: '161-s5',
            speakerA: 'All the cafe lights are off at 9 PM.',
            before: '"They must be closed already" is a',
            options: ['strict rule', 'strong guess', 'future plan'],
            correct: 'strong guess',
            after: '.',
          },
          {
            id: '161-s6',
            speakerA: 'Spring evenings in Sapporo can get chilly.',
            before: 'Here, "can" talks about a',
            options: ['common possibility', 'personal skill', 'polite request'],
            correct: 'common possibility',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '161-own',
      cue: "Write one sentence about your near future using will be able to, won't be able to, will have to, or won't have to.",
      example:
        "Next month I won't have to commute on Fridays, so I will be able to sleep in.",
      placeholder: 'e.g. Next weekend I will be able to visit my friends in Kyoto.',
      checkRule: {
        groups: [
          [
            "\\b(will|'ll|won't|will not)\\s+(finally\\s+)?(be able to|have to)\\b",
          ],
        ],
        minWords: 5,
        hint: "Use will be able to, won't be able to, will have to, or won't have to in your sentence.",
        success: 'Spot on! Clean, natural future English with zero "will can" or "will must."',
      },
    },
  },

  /* =====================================================================
   * 162. Talking about whole nationalities and social groups
   * ===================================================================== */
  {
    id: '162',
    number: 162,
    sectionId: 11,
    stage: 4,
    title: 'Talking about whole nationalities and social groups',
    subtitle:
      'Whole nationalities: the + no -s for -ese/-sh/-ch (the Japanese, the French); bare plural -s for others.',
    patternPreview: 'the Japanese, the elderly',
    coverLeft: 'assets/grammar/ch-162-a.jpg',
    coverRight: 'assets/grammar/ch-162-b.jpg',
    searchTerms:
      '162 162 talking about whole nationalities and social groups the japanese, the elderly 1. whole nationalities: the + no -s for -ese/-sh/-ch (the japanese, the french); bare plural -s for others (americans, koreans). 2. social groups: the + describ',
    colorKey: {
      aLabel: 'Whole group (plural)',
      bLabel: 'One single person',
    },
    points: [
      {
        number: 1,
        title: 'Whole nationalities: the Japanese vs. Americans',
        explain:
          'Use the with no -s for -ese, -sh, and -ch nationalities. Use a bare -s plural without the for others.',
        image: {
          src: 'assets/grammar/ch-162-a.jpg',
          alt: 'Commuters lining up neatly on a clean Tokyo platform as a punctual train arrives',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The Japanese', tone: 'a', arrow: 'the + no -s', align: 'right' },
              { text: ' value punctual trains and tidy station platforms.' },
            ],
          },
          {
            parts: [
              { text: 'Americans', tone: 'a', arrow: 'no the, add -s', align: 'right' },
              { text: ' often drive to big grocery stores on weekends.' },
            ],
          },
        ],
        build: {
          caption: 'How to name a whole nationality vs. one person',
          headers: [
            { label: 'Ending type' },
            { label: 'Whole nation (plural)', tone: 'a' },
            { label: 'One person', tone: 'b' },
          ],
          rows: [
            [
              { text: '-ese (Japanese, Chinese)' },
              { text: 'the Japanese', tone: 'a' },
              { text: 'a Japanese person', tone: 'b' },
            ],
            [
              { text: '-sh / -ch (British, French)' },
              { text: 'the French', tone: 'a' },
              { text: 'a French chef', tone: 'b' },
            ],
            [
              { text: '-an (American, Korean)' },
              { text: 'Americans / Koreans', tone: 'a' },
              { text: 'an American', tone: 'b' },
            ],
            [
              { text: 'Others (Thai, German)' },
              { text: 'Germans', tone: 'a' },
              { text: 'a German tourist', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'The French', tone: 'a' },
              { text: ' are famous for fresh morning baguettes.' },
            ],
          },
          {
            parts: [
              { text: 'Koreans', tone: 'a' },
              { text: ' and ' },
              { text: 'the Japanese', tone: 'a' },
              { text: ' share a love for cozy late-night cafes.' },
            ],
          },
          {
            parts: [
              { text: 'The British', tone: 'a' },
              { text: ' also form neat lines at bus stops.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What surprised you most on your first trip to Tokyo?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'How seriously ' },
              { text: 'the Japanese', tone: 'a' },
              { text: ' take train schedules!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Social groups: the + describing word (always plural)',
        explain:
          'Put the before a describing word like elderly, young, or injured for a whole group. Never add -s.',
        image: {
          src: 'assets/grammar/ch-162-b.jpg',
          alt: 'Bright priority seating signs and wide accessible walkways inside a Tokyo station',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Tokyo stations make clear pathways for ' },
              { text: 'the elderly', tone: 'a', arrow: 'group, no -s', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The injured', tone: 'a', arrow: 'takes plural verb', align: 'right' },
              { text: ' were helped right away after the quake.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never add -s to social groups ("the elderly," never "the elderlies"), and always use plural verbs ("The elderly need..."). For one individual, add a noun ("a Japanese designer," never bare "a Japanese").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Priority seats on the subway help ' },
              { text: 'the elderly', tone: 'a' },
              { text: ' travel comfortably.' },
            ],
          },
          {
            parts: [
              { text: 'The young', tone: 'a' },
              { text: ' often discover new Kyoto cafes on short video apps.' },
            ],
          },
          {
            parts: [
              { text: 'Tactile yellow tiles guide ' },
              { text: 'the blind', tone: 'a' },
              { text: ' safely through every platform.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are the station elevators so wide here?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'They make daily trips easier for ' },
              { text: 'the elderly', tone: 'a' },
              { text: ' and parents with strollers.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Naming one single person cleanly',
        explain:
          'To talk about one person from a -ese/-sh/-ch or social group, add a noun like person, chef, or neighbor.',
        heroes: [
          {
            parts: [
              { text: 'Maya met ' },
              { text: 'a Japanese designer', tone: 'b', arrow: 'add a noun', align: 'right' },
              { text: ' at the craft fair in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'An elderly neighbor', tone: 'b', arrow: 'one person', align: 'right' },
              { text: ' shared sweet persimmons from his yard.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In warm everyday chat, adding "people" ("Japanese people," "older people") often sounds friendlier than bare "the Japanese" or "the elderly," which lean slightly more formal or journalistic.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Our new pastry shop is run by ' },
              { text: 'a French baker', tone: 'b' },
              { text: ' who moved to Kobe.' },
            ],
          },
          {
            parts: [
              { text: 'Ken gave up his train seat to ' },
              { text: 'an elderly woman', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Sam is ' },
              { text: 'an American', tone: 'b' },
              { text: ' working at a Tokyo startup.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Who taught your pottery workshop in Mashiko?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A Japanese artist', tone: 'b' },
              { text: ' who has made tea bowls for forty years.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use the with no -s for -ese, -sh, and -ch nationalities (the Japanese, the French).',
      'Use bare plural -s for other nationalities (Americans), and the + describing word for social groups (the elderly).',
      'For one individual, always add a noun (a Japanese designer, an elderly neighbor).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Whole nationalities: the + no -s vs. bare -s plural',
        instruction: 'Tap the natural way to name each whole nationality.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['The Japanese', 'The Japaneses'],
          circled: 'The Japanese',
          after: 'love seasonal snacks in spring and autumn.',
        },
        slashItems: [
          {
            id: '162-s1',
            speakerA: 'Which country eats the most iced coffee in winter?',
            before: '',
            options: ['Koreans', 'The Korean', 'A Koreans'],
            correct: 'Koreans',
            after: 'are famous for drinking iced Americanos year-round.',
          },
          {
            id: '162-s2',
            speakerA: 'Who started that famous baking style?',
            before: '',
            options: ['The Frenches', 'The French', 'Frenchs'],
            correct: 'The French',
            after: 'perfected buttery flaky croissants.',
          },
          {
            id: '162-s3',
            speakerA: 'Do people tip in Tokyo cafes?',
            before: 'No,',
            options: ['the Japanese', 'Japaneses', 'a Japanese'],
            correct: 'the Japanese',
            after: 'include great service right in the menu price.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Social groups with the + describing word',
        instruction: 'Tap the correct group form and matching verb.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Bright signs help',
          options: ['the elderly', 'the elderlies'],
          circled: 'the elderly',
          after: 'find the station elevators fast.',
        },
        slashItems: [
          {
            id: '162-s4',
            speakerA: 'Did everyone get help after the storm?',
            before: 'Yes,',
            options: ['the injured were', 'the injured was', 'the injureds were'],
            correct: 'the injured were',
            after: 'checked by paramedics right away.',
          },
          {
            id: '162-s5',
            speakerA: 'Who uses the free city clinic?',
            before: 'The clinic supports',
            options: ['the unemployeds', 'the unemployed', 'unemployed'],
            correct: 'the unemployed',
            after: 'and low-income families.',
          },
          {
            id: '162-s6',
            speakerA: 'Why are the benches spaced so closely in the park?',
            before: 'So',
            options: ['the elderly have', 'the elderly has', 'the elderlies have'],
            correct: 'the elderly have',
            after: 'plenty of spots to rest.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Turning a group into one single person',
        instruction: 'Rewrite each phrase cleanly for one individual.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'the Japanese (1 designer) ->',
          cue: 'one person',
          answer: 'a Japanese designer',
        },
        transformItems: [
          {
            id: '162-t1',
            before: 'the elderly (1 neighbor) ->',
            cue: 'one person',
            accepted: ['an elderly neighbor'],
            displayAnswer: 'an elderly neighbor',
          },
          {
            id: '162-t2',
            before: 'the French (1 chef) ->',
            cue: 'one person',
            accepted: ['a french chef'],
            displayAnswer: 'a French chef',
          },
          {
            id: '162-t3',
            before: 'the Japanese (1 person) ->',
            cue: 'one person',
            accepted: ['a japanese person'],
            displayAnswer: 'a Japanese person',
          },
        ],
      },
    ],
    yourTurn: {
      id: '162-own',
      cue: 'Write one sentence about a whole nationality (like the Japanese or Americans) or a social group (like the elderly).',
      example:
        'Tokyo trains reserve bright priority seats for the elderly and parents with small kids.',
      placeholder: 'e.g. The Japanese really enjoy seasonal sweets in every convenience store.',
      checkRule: {
        groups: [
          [
            '\\bthe\\s+(japanese|chinese|french|british|spanish|dutch|elderly|young|injured|blind|unemployed|rich|poor|homeless)\\b',
            '\\b(americans|koreans|germans|canadians|australians|italians|brazilians)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use a whole-group label like "the Japanese," "the French," "Americans," or "the elderly."',
        success: 'Natural and respectful! No extra -s on "the elderly" or "the Japanese."',
      },
    },
  },

  /* =====================================================================
   * 163. Adapting to new routines
   * ===================================================================== */
  {
    id: '163',
    number: 163,
    sectionId: 11,
    stage: 4,
    title: 'Adapting to new routines',
    subtitle: 'get used to = process of adapting (getting used to Tokyo summers).',
    patternPreview: 'get used to vs. be used to + -ing',
    coverLeft: 'assets/grammar/ch-163-a.jpg',
    coverRight: 'assets/grammar/ch-163-b.jpg',
    searchTerms:
      '163 163 adapting to new routines get used to vs. be used to + -ing 1. get used to = process of adapting (getting used to tokyo summers). 2. be used to = already feels normal (is used to waking up at six). 3. always follow with ',
    colorKey: {
      aLabel: 'Adapting / normal state',
      bLabel: 'Thing or -ing after to',
    },
    points: [
      {
        number: 1,
        title: 'The adapting process: get used to',
        explain:
          'Use get used to when something felt new at first and you are adjusting to it over time.',
        image: {
          src: 'assets/grammar/ch-163-a.jpg',
          alt: 'Maya sorting bottles, cans, and paper neatly at a Tokyo apartment recycling station',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Maya quickly ' },
              { text: 'got used to', tone: 'a', arrow: 'adapted to it', align: 'right' },
              { text: ' ' },
              { text: 'sorting', tone: 'b', arrow: '-ing after to', align: 'left', pos: 'top' },
              { text: ' Tokyo recycling.' },
            ],
          },
          {
            parts: [
              { text: 'Sam is still ' },
              { text: 'getting used to', tone: 'a', arrow: 'still adapting', align: 'right' },
              { text: ' ' },
              { text: 'Tokyo summers', tone: 'b', arrow: 'thing after to', align: 'left', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'It took Haruka two weeks to ' },
              { text: 'get used to', tone: 'a' },
              { text: ' ' },
              { text: 'commuting', tone: 'b' },
              { text: ' on the Chuo Line.' },
            ],
          },
          {
            parts: [
              { text: 'You will soon ' },
              { text: 'get used to', tone: 'a' },
              { text: ' ' },
              { text: 'taking off', tone: 'b' },
              { text: ' your shoes at the door.' },
            ],
          },
          {
            parts: [
              { text: 'Ren never ' },
              { text: 'got used to', tone: 'a' },
              { text: ' ' },
              { text: 'the cold wind', tone: 'b' },
              { text: ' in Sapporo.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was Tokyo trash sorting confusing when you moved in?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'At first! Now I have ' },
              { text: 'gotten used to', tone: 'a' },
              { text: ' ' },
              { text: 'checking', tone: 'b' },
              { text: ' the schedule every Sunday.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Already feels normal: be used to',
        explain:
          'Use am, is, or are used to when a routine already feels totally normal for you.',
        image: {
          src: 'assets/grammar/ch-163-b.jpg',
          alt: 'Yuki smiling calmly while pouring coffee at 6 AM in a sunny apartment kitchen',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'is used to', tone: 'a', arrow: 'already normal', align: 'right' },
              { text: ' ' },
              { text: 'waking up', tone: 'b', arrow: 'always -ing', align: 'left', pos: 'top' },
              { text: ' at six for the express train.' },
            ],
          },
          {
            parts: [
              { text: "I'm not used to", tone: 'a', arrow: 'still feels odd', align: 'right' },
              { text: ' ' },
              { text: 'eating', tone: 'b', arrow: '-ing after to', align: 'left', pos: 'top' },
              { text: ' dinner after ten at night.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why does "be / get used to" take -ing? Here "to" points to a thing (used to the heat, used to it), so an action must become an -ing thing ("used to waking up early").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tokyo commuters ' },
              { text: 'are used to', tone: 'a' },
              { text: ' ' },
              { text: 'walking', tone: 'b' },
              { text: ' ten thousand steps a day.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'is used to', tone: 'a' },
              { text: ' ' },
              { text: 'spicy curry', tone: 'b' },
              { text: ', so she ordered level five.' },
            ],
          },
          {
            parts: [
              { text: 'Are you ' },
              { text: 'used to', tone: 'a' },
              { text: ' ' },
              { text: 'speaking', tone: 'b' },
              { text: ' English on video calls yet?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How are you so cheerful at 6:30 in the morning?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I' },
              { text: "'m used to", tone: 'a' },
              { text: ' ' },
              { text: 'starting', tone: 'b' },
              { text: ' early so I can beat the rush.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Do not mix up with old stopped habits: used to + plain verb',
        explain:
          'Plain used to + plain verb means an old stopped habit. With be or get, add a thing or -ing.',
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'used to live', tone: 'a', arrow: 'old habit, over', align: 'right' },
              { text: ' in Osaka during college.' },
            ],
          },
          {
            parts: [
              { text: 'Now he ' },
              { text: 'is used to', tone: 'a', arrow: 'normal today', align: 'right' },
              { text: ' ' },
              { text: 'living', tone: 'b', arrow: '-ing form', align: 'left', pos: 'top' },
              { text: ' near Shibuya.' },
            ],
          },
        ],
        build: {
          caption: 'Three "used to" patterns side by side',
          headers: [
            { label: 'Pattern', tone: 'a' },
            { label: 'What follows', tone: 'b' },
            { label: 'Meaning' },
          ],
          rows: [
            [
              { text: 'get used to', tone: 'a' },
              { text: 'thing / -ing', tone: 'b' },
              { text: 'in the middle of adapting' },
            ],
            [
              { text: 'be used to', tone: 'a' },
              { text: 'thing / -ing', tone: 'b' },
              { text: 'already feels normal' },
            ],
            [
              { text: 'used to (no be/get)', tone: 'a' },
              { text: 'plain verb', tone: 'b' },
              { text: 'past habit that stopped' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In spoken English, "used to" sounds like "yoos-tuh" with a soft s, not a z sound. That helps listeners instantly hear a habit or routine instead of the verb "use."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sora ' },
              { text: 'used to drive', tone: 'a' },
              { text: ' everywhere, but now she ' },
              { text: 'is used to', tone: 'a' },
              { text: ' ' },
              { text: 'taking', tone: 'b' },
              { text: ' the train.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'used to carry', tone: 'a' },
              { text: ' coins, and now we ' },
              { text: 'are used to', tone: 'a' },
              { text: ' ' },
              { text: 'tapping', tone: 'b' },
              { text: ' our phones.' },
            ],
          },
          {
            parts: [
              { text: 'Did you ' },
              { text: 'get used to', tone: 'a' },
              { text: ' ' },
              { text: 'biking', tone: 'b' },
              { text: ' up that hill yet?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you still miss driving your old car in Fukuoka?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A little! I ' },
              { text: 'used to drive', tone: 'a' },
              { text: ' daily, but now I' },
              { text: "'m used to", tone: 'a' },
              { text: ' ' },
              { text: 'walking', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use get used to for adapting to something new (getting used to Tokyo summers).',
      'Use be used to when a routine already feels normal (used to waking up early).',
      'Always put a thing or -ing after be/get used to; plain used to + verb is an old habit.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Choosing get used to vs. be used to',
        instruction: 'Tap the form that fits adapting vs. already normal.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How is Maya handling her first Tokyo July?',
          before: 'She is still',
          options: ['getting used to', 'used to'],
          circled: 'getting used to',
          after: 'the humid summer heat.',
        },
        slashItems: [
          {
            id: '163-s1',
            speakerA: 'Does the 6 AM alarm still feel brutal?',
            before: 'Not anymore! After three months, I',
            options: ['am used to', 'get used to', 'used to'],
            correct: 'am used to',
            after: 'waking up early.',
          },
          {
            id: '163-s2',
            speakerA: 'Did Sam learn the Tokyo recycling rules?',
            before: 'Yes, he quickly',
            options: ['got used to', 'was used', 'used to'],
            correct: 'got used to',
            after: 'separating cans and plastic bottles.',
          },
          {
            id: '163-s3',
            speakerA: 'Are you comfortable biking in Kyoto traffic?',
            before: 'Not yet, I am still',
            options: ['getting used to', 'used to', 'get used to'],
            correct: 'getting used to',
            after: 'riding along narrow streets.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Putting -ing right after be / get used to',
        instruction: 'Complete each sentence with be/get used to + -ing.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Yuki (is used to / wake up) -> Yuki',
          cue: 'be used to + -ing',
          answer: 'is used to waking up',
          after: 'at six every weekday.',
        },
        transformItems: [
          {
            id: '163-t1',
            before: 'Maya (got used to / sort) -> Maya',
            cue: 'got used to + -ing',
            accepted: ['got used to sorting'],
            displayAnswer: 'got used to sorting',
            after: 'her apartment recycling.',
          },
          {
            id: '163-t2',
            before: 'I (am not used to / drink) -> I',
            cue: 'be not used to + -ing',
            accepted: ['am not used to drinking', "'m not used to drinking"],
            displayAnswer: 'am not used to drinking',
            after: 'black coffee without milk.',
          },
          {
            id: '163-t3',
            before: 'Ken (is getting used to / work) -> Ken',
            cue: 'getting used to + -ing',
            accepted: ['is getting used to working', "'s getting used to working"],
            displayAnswer: 'is getting used to working',
            after: 'with the Seattle team online.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Plain verb (old habit) vs. -ing (normal / adapting)',
        instruction: 'Tap the right verb shape after used to.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'When I lived in Nara, I used to',
          options: ['walk', 'walking'],
          circled: 'walk',
          after: 'past deer every morning.',
        },
        slashItems: [
          {
            id: '163-s4',
            speakerA: 'Do you still get nervous speaking on Zoom?',
            before: 'No, I am used to',
            options: ['present', 'presenting', 'presented'],
            correct: 'presenting',
            after: 'our slides in English now.',
          },
          {
            id: '163-s5',
            speakerA: 'Did Ren always take the train to work?',
            before: 'No, he used to',
            options: ['biking', 'bike', 'biked'],
            correct: 'bike',
            after: 'when he lived closer to Shinjuku.',
          },
          {
            id: '163-s6',
            speakerA: 'How is Aoi liking her new standing desk?',
            before: 'She is finally getting used to',
            options: ['stand', 'standing', 'stood'],
            correct: 'standing',
            after: 'during morning meetings.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '163-own',
      cue: 'Write one sentence about a routine you are used to or getting used to (remember: noun or -ing after to!).',
      example: 'I am finally getting used to riding the crowded morning train to Shinjuku.',
      placeholder: 'e.g. I am used to drinking iced coffee even in winter.',
      checkRule: {
        groups: [
          [
            "\\b(am|'m|is|'s|are|'re|was|were|get|got|gotten|getting)\\s+(not\\s+|finally\\s+|still\\s+|quickly\\s+)?(getting\\s+)?used\\s+to\\s+(\\w+ing|the\\s+\\w+|my\\s+\\w+|tokyo|japanese|spicy|cold|hot|early|late|it)\\b",
          ],
        ],
        minWords: 5,
        hint: 'Use "be used to" or "get/getting used to" followed by an -ing word (like "waking up") or a thing (like "the heat").',
        success: 'Nailed the hardest advanced trap! That -ing after "used to" sounds 100% natural.',
      },
    },
  },

  /* =====================================================================
   * 164. Ideas you can't count, and when they turn countable
   * ===================================================================== */
  {
    id: '164',
    number: 164,
    sectionId: 11,
    stage: 4,
    title: "Ideas you can't count, and when they turn countable",
    subtitle:
      'General concepts stay uncounted with no a or -s (advice, progress, information, experience).',
    patternPreview: 'time / times, experience / an experience',
    coverLeft: 'assets/grammar/ch-164-a.jpg',
    coverRight: 'assets/grammar/ch-164-b.jpg',
    searchTerms:
      "164 164 ideas you can't count, and when they turn countable time / times, experience / an experience 1. general concepts stay uncounted with no a or -s (advice, progress, information, experience). 2. specific instances flip countable (plenty of time vs. three t",
    colorKey: {
      aLabel: 'Uncounted idea',
      bLabel: 'Counted instance',
    },
    points: [
      {
        number: 1,
        title: 'General ideas stay uncounted (no a, no -s)',
        explain:
          'Words like advice, information, progress, news, and luggage stay singular. Never add a, an, or -s.',
        image: {
          src: 'assets/grammar/ch-164-a.jpg',
          alt: 'Two coworkers sharing travel tips and notes over coffee at a Tokyo cafe',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Haruka gave me ' },
              { text: 'some great advice', tone: 'a', arrow: 'no a, no -s', align: 'left' },
              { text: ' about renting in Tokyo.' },
            ],
          },
          {
            parts: [
              { text: 'Our startup made ' },
              { text: 'real progress', tone: 'a', arrow: 'stays singular', align: 'left' },
              { text: ' on the new app this week.' },
            ],
          },
        ],
        build: {
          caption: 'How to count or soften everyday uncounted ideas',
          headers: [
            { label: 'Uncounted word', tone: 'a' },
            { label: 'Never say' },
            { label: 'Say this instead', tone: 'a' },
          ],
          rows: [
            [
              { text: 'advice', tone: 'a' },
              { text: 'an advice / advices' },
              { text: 'some advice / a piece of advice', tone: 'a' },
            ],
            [
              { text: 'information', tone: 'a' },
              { text: 'informations' },
              { text: 'a lot of information', tone: 'a' },
            ],
            [
              { text: 'progress', tone: 'a' },
              { text: 'good progresses' },
              { text: 'great progress', tone: 'a' },
            ],
            [
              { text: 'news / luggage', tone: 'a' },
              { text: 'a news / luggages' },
              { text: 'a piece of news / two bags', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never write "an advice," "informations," or "good progresses." Use "some advice," "a piece of news," or "a lot of information" instead.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The station website has ' },
              { text: 'clear information', tone: 'a' },
              { text: ' about typhoon delays.' },
            ],
          },
          {
            parts: [
              { text: 'Ken has ' },
              { text: 'good news', tone: 'a' },
              { text: ': his lease renewal went smoothly!' },
            ],
          },
          {
            parts: [
              { text: 'We packed light, so we only brought two pieces of ' },
              { text: 'luggage', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did the travel desk have ' },
              { text: 'any information', tone: 'a' },
              { text: ' on the Nikko pass?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, and the clerk gave me ' },
              { text: 'some helpful advice', tone: 'a' },
              { text: ' on early trains.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'When general ideas flip countable for one specific instance',
        explain:
          'Some ideas stay uncounted in general, but turn countable with a or -s for one specific event or cup.',
        image: {
          src: 'assets/grammar/ch-164-b.jpg',
          alt: 'Sam checking his watch outside Osaka Castle remembering earlier visits',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "Sam didn't have " },
              { text: 'much time', tone: 'a', arrow: 'general clock time', align: 'right' },
              { text: ' in Osaka, though he had visited ' },
              { text: 'a few times', tone: 'b', arrow: 'counted visits', align: 'left' },
              { text: ' before.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki has ' },
              { text: 'deep experience', tone: 'a', arrow: 'career skill', align: 'right' },
              { text: ', and biking Kyoto was ' },
              { text: 'an amazing experience', tone: 'b', arrow: 'one life event', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Uncounted in general vs. counted for one specific item',
          headers: [
            { label: 'Uncounted (general)', tone: 'a' },
            { label: 'Counted (specific instance)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'plenty of time (on the clock)', tone: 'a' },
              { text: 'three times (visits / occasions)', tone: 'b' },
            ],
            [
              { text: 'work experience (total skill)', tone: 'a' },
              { text: 'an unforgettable experience (event)', tone: 'b' },
            ],
            [
              { text: 'hot coffee (the drink)', tone: 'a' },
              { text: 'two iced coffees (two cups)', tone: 'b' },
            ],
            [
              { text: 'room for a bag (open space)', tone: 'a' },
              { text: 'a bright room (hotel space)', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Think "big stuff vs. one unit": uncounted "coffee" or "experience" means the general material or career background, while "a coffee" or "an experience" points to one cup or one memorable event.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Could we get ' },
              { text: 'two iced coffees', tone: 'b' },
              { text: ' and a glass of water, please?' },
            ],
          },
          {
            parts: [
              { text: 'There is not ' },
              { text: 'much room', tone: 'a' },
              { text: ' left on the overhead rack.' },
            ],
          },
          {
            parts: [
              { text: 'Staying at a mountain ryokan was ' },
              { text: 'a wonderful experience', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you have ' },
              { text: 'enough time', tone: 'a' },
              { text: ' before the Shinkansen leaves?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "Barely! Let's grab " },
              { text: 'two hot coffees', tone: 'b' },
              { text: ' to go.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Keep general words like advice, information, progress, news, and luggage uncounted (no a, no -s).',
      'Words like time, experience, and coffee turn countable with a or -s for one specific event or cup.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Keeping uncounted concepts clean (no a, no -s)',
        instruction: 'Tap the correct uncounted form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How is your Japanese study going?',
          before: 'I am making',
          options: ['steady progress', 'a steady progress'],
          circled: 'steady progress',
          after: 'every week.',
        },
        slashItems: [
          {
            id: '164-s1',
            speakerA: 'Where did you find that Kyoto map?',
            before: 'The tourist desk gave me',
            options: ['some useful information', 'some useful informations', 'a useful information'],
            correct: 'some useful information',
            after: 'for free.',
          },
          {
            id: '164-s2',
            speakerA: 'You seem calm about the interview!',
            before: 'Aoi shared',
            options: ['an advice', 'a great piece of advice', 'many advices'],
            correct: 'a great piece of advice',
            after: 'before I walked in.',
          },
          {
            id: '164-s3',
            speakerA: 'Did Ren hear back about his transfer?',
            before: 'Yes, the',
            options: ['news is', 'news are', 'newses are'],
            correct: 'news is',
            after: 'really exciting!',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Uncounted general vs. counted specific instance',
        instruction: 'Type the natural uncounted or counted phrase shown in the cue.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Clock minutes left -> We do not have',
          cue: 'much + time',
          answer: 'much time',
          after: 'before boarding.',
        },
        transformItems: [
          {
            id: '164-t1',
            before: 'Past visits to Osaka -> Sam has been there',
            cue: 'three + time(s)',
            accepted: ['three times', '3 times'],
            displayAnswer: 'three times',
            after: 'already.',
          },
          {
            id: '164-t2',
            before: 'One special trip -> Climbing Mount Takao was',
            cue: 'an + amazing + experience',
            accepted: ['an amazing experience'],
            displayAnswer: 'an amazing experience',
            after: 'for everyone.',
          },
          {
            id: '164-t3',
            before: 'Open space on the rack -> Is there',
            cue: 'enough + room',
            accepted: ['enough room'],
            displayAnswer: 'enough room',
            after: 'for my backpack?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '164-own',
      cue: 'Write one sentence using advice, information, or progress, OR contrasting time/times or experience/an experience.',
      example:
        'My friend gave me some helpful advice, and visiting Kyoto was an unforgettable experience.',
      placeholder: 'e.g. I have visited Osaka two times, and every trip was a fun experience.',
      checkRule: {
        groups: [
          [
            '\\b(advice|information|progress|news|luggage|much time|enough time|plenty of time|a few times|two times|three times|an?\\s+\\w*\\s*experience)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use an uncounted word (advice, information, progress, news) or a counted instance (three times, an amazing experience).',
        success: 'Clean and accurate! No stray "a" or "-s" on uncounted concepts.',
      },
    },
  },

  /* =====================================================================
   * 165. Actions in progress later
   * ===================================================================== */
  {
    id: '165',
    number: 165,
    sectionId: 11,
    stage: 4,
    title: 'Actions in progress later',
    subtitle: "Action mid-way at a future moment (At 8 PM, I'll be riding the Shinkansen).",
    patternPreview: 'will be -ing + polite Will you be...?',
    coverLeft: 'assets/grammar/ch-165-a.jpg',
    coverRight: 'assets/grammar/ch-165-b.jpg',
    searchTerms:
      "165 165 actions in progress later will be -ing + polite will you be...? 1. action mid-way at a future moment (at 8 pm, i'll be riding the shinkansen). 2. zero-pressure plan check (will you be stopping by the convenience store?). 3. ",
    colorKey: {
      aLabel: 'In progress later',
      bLabel: 'Polite check / now guess',
    },
    points: [
      {
        number: 1,
        title: 'Mid-way at a future moment: will be + -ing',
        explain:
          'Use will be + -ing when an action will already be happening at a set future time.',
        image: {
          src: 'assets/grammar/ch-165-a.jpg',
          alt: 'Passenger gazing out a glowing evening Shinkansen window speeding past city lights',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'At 8 PM tonight, I' },
              { text: "'ll be riding", tone: 'a', arrow: 'mid-trip at 8', align: 'left' },
              { text: ' the Shinkansen toward Osaka.' },
            ],
          },
          {
            parts: [
              { text: "Don't bother taking a cab; Ren " },
              { text: 'will be driving', tone: 'a', arrow: 'already on his way', align: 'left' },
              { text: ' past your apartment anyway.' },
            ],
          },
        ],
        build: {
          caption: 'Whole future event vs. mid-way future snapshot',
          headers: [
            { label: 'Plain will (whole step)' },
            { label: 'will be + -ing (in progress)', tone: 'a' },
          ],
          rows: [
            [
              { text: 'I will board at 7:30.' },
              { text: 'At 8:00, I will be riding the train.', tone: 'a' },
            ],
            [
              { text: 'We will eat around seven.' },
              { text: 'At 7:15, we will be eating ramen.', tone: 'a' },
            ],
            [
              { text: 'Aoi will call you later.' },
              { text: 'She will be working from Kyoto tomorrow.', tone: 'a' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'This time tomorrow, Hana ' },
              { text: 'will be soaking', tone: 'a' },
              { text: ' in a Hakone hot spring.' },
            ],
          },
          {
            parts: [
              { text: 'Please text instead of calling; I' },
              { text: "'ll be sitting", tone: 'a' },
              { text: ' on the quiet train.' },
            ],
          },
          {
            parts: [
              { text: 'We' },
              { text: "'ll be waiting", tone: 'a' },
              { text: ' right outside the Hachiko exit at six.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can I call you around 8 PM to go over the slides?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Better make it nine. At eight I' },
              { text: "'ll be riding", tone: 'a' },
              { text: ' home on the Chuo Line.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Zero-pressure plan checks: Will you be + -ing?',
        explain:
          "Ask Will you be + -ing? to check someone's existing plan politely without sounding pushy.",
        image: {
          src: 'assets/grammar/ch-165-b.jpg',
          alt: 'Coworker politely asking a friend near the office door if they are passing a store',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Will you be stopping', tone: 'b', arrow: 'soft plan check', align: 'right' },
              { text: ' by the convenience store on your way back?' },
            ],
          },
          {
            parts: [
              { text: 'Will you be using', tone: 'b', arrow: 'zero pressure', align: 'right' },
              { text: ' the conference room after three?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: '"Will you stop by the store?" can sound like a direct request. Switch to "Will you be stopping by the store?" for a friendly, zero-pressure check on their plans.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Will you be heading', tone: 'b' },
              { text: ' toward Shinjuku after the workshop?' },
            ],
          },
          {
            parts: [
              { text: 'Will Sam be joining', tone: 'b' },
              { text: ' us for lunch, or is he eating out?' },
            ],
          },
          {
            parts: [
              { text: 'How long ' },
              { text: 'will you be staying', tone: 'b' },
              { text: ' in Sapporo this winter?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Will you be passing', tone: 'b' },
              { text: ' the post office at lunch?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Actually, yes! Do you need me to drop off a letter?' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Natural guesses about right now: will be + -ing',
        explain:
          'You can also use will be + -ing to make an easy guess about what someone is doing right now.',
        heroes: [
          {
            parts: [
              { text: 'Look at the clock: Yuki ' },
              { text: 'will be landing', tone: 'b', arrow: 'guess about now', align: 'left' },
              { text: ' at Haneda right about now.' },
            ],
          },
          {
            parts: [
              { text: "Don't call Ken yet; he " },
              { text: 'will still be presenting', tone: 'b', arrow: 'likely right now', align: 'left' },
              { text: ' to the Osaka team.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'It is 7 AM in Seattle, so Maya ' },
              { text: 'will be making', tone: 'b' },
              { text: ' her morning coffee now.' },
            ],
          },
          {
            parts: [
              { text: 'My parents ' },
              { text: 'will be watching', tone: 'b' },
              { text: ' the evening news right now.' },
            ],
          },
          {
            parts: [
              { text: 'The ferry left at noon, so they' },
              { text: "'ll be crossing", tone: 'b' },
              { text: ' the bay now.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should I message Yuki to see if she got her luggage?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Wait ten minutes. She' },
              { text: "'ll just be walking", tone: 'b' },
              { text: ' off the plane now.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use will be + -ing for an action already mid-way at a set future time.',
      "Ask Will you be + -ing? to check someone's plan politely with zero pressure.",
      'Use will be + -ing to make a natural guess about what someone is doing right now.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Actions mid-way at a future moment',
        instruction: 'Complete each snapshot with will be + -ing.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'At 8 PM, I (ride) -> At 8 PM, I',
          cue: 'will be + -ing',
          answer: 'will be riding',
          after: 'the Shinkansen to Kyoto.',
        },
        transformItems: [
          {
            id: '165-t1',
            before: 'After dinner, Ren (drive) -> Ren',
            cue: 'will be + -ing',
            accepted: ['will be driving', "'ll be driving"],
            displayAnswer: 'will be driving',
            after: 'past your apartment anyway.',
          },
          {
            id: '165-t2',
            before: 'This time Sunday, we (hike) -> We',
            cue: 'will be + -ing',
            accepted: ['will be hiking', "'ll be hiking"],
            displayAnswer: 'will be hiking',
            after: 'up Mount Takao.',
          },
          {
            id: '165-t3',
            before: 'At noon, Aoi (meet) -> Aoi',
            cue: 'will be + -ing',
            accepted: ['will be meeting', "'ll be meeting"],
            displayAnswer: 'will be meeting',
            after: 'her mentor near Tokyo Station.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Friendly, zero-pressure plan checks',
        instruction: 'Tap the softer, more natural plan-check question.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'I might need stamps later.',
          before: '',
          options: ['Will you be stopping', 'Do you stop'],
          circled: 'Will you be stopping',
          after: 'by the convenience store on your way back?',
        },
        slashItems: [
          {
            id: '165-s1',
            speakerA: 'I want to borrow the projector if it is free.',
            before: '',
            options: ['Will you be using', 'Are you use', 'Will you used'],
            correct: 'Will you be using',
            after: "it after the two o'clock standup?",
          },
          {
            id: '165-s2',
            speakerA: 'We are splitting a cab to the station.',
            before: '',
            options: ['Will you be leaving', 'Will you left', 'Do you leaving'],
            correct: 'Will you be leaving',
            after: 'right after the talk ends?',
          },
          {
            id: '165-s3',
            speakerA: 'Let me know if you need a Kyoto restaurant list.',
            before: 'How long',
            options: ['will you be staying', 'will you stayed', 'are you stay'],
            correct: 'will you be staying',
            after: 'in town next week?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Guessing what someone is doing right now',
        instruction: 'Tap the natural right-now guess.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'It is 4:05 already.',
          before: 'Yuki',
          options: ['will be landing', 'will landed'],
          circled: 'will be landing',
          after: 'at Haneda about now.',
        },
        slashItems: [
          {
            id: '165-s4',
            speakerA: "Let's not ring Ken's desk phone yet.",
            before: 'He',
            options: ['will still be eating', 'will still ate', 'still be eating'],
            correct: 'will still be eating',
            after: 'lunch with the guests right now.',
          },
          {
            id: '165-s5',
            speakerA: 'Look at the sunset over Osaka Bay.',
            before: 'Sam and Mina',
            options: ['will be walking', 'will walked', 'be walking'],
            correct: 'will be walking',
            after: 'to the ramen alley right about now.',
          },
          {
            id: '165-s6',
            speakerA: 'It is already ten past eight.',
            before: 'The first express',
            options: ['will be pulling', 'will pulled', 'pulling'],
            correct: 'will be pulling',
            after: 'into Yokohama Station right now.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '165-own',
      cue: "Write one sentence with will be + -ing (or 'll be + -ing / Will you be + -ing?) about later today or tomorrow.",
      example: 'At seven tonight, I will be eating hot ramen with my friends in Shinjuku.',
      placeholder: "e.g. This time tomorrow, I'll be relaxing at a cafe in Kyoto.",
      checkRule: {
        groups: [
          [
            "\\b(will|'ll|won't)\\s+(still\\s+|just\\s+|probably\\s+)?be\\s+\\w+ing\\b",
            '\\bwill\\s+\\w+\\s+be\\s+\\w+ing\\b',
          ],
        ],
        minWords: 5,
        hint: 'Include "will be + -ing," "\'ll be + -ing," or a polite question "Will you be + -ing?".',
        success: 'Vivid future picture! You can almost see the scene happening.',
      },
    },
  },

  /* =====================================================================
   * 166. Looking back from a future deadline
   * ===================================================================== */
  {
    id: '166',
    number: 166,
    sectionId: 11,
    stage: 4,
    title: 'Looking back from a future deadline',
    subtitle: "Finished milestone by a future point: By 6 PM, we'll have sent the proposal.",
    patternPreview: 'will have done, will have been -ing',
    coverLeft: 'assets/grammar/ch-166-a.jpg',
    coverRight: 'assets/grammar/ch-166-b.jpg',
    searchTerms:
      "166 166 looking back from a future deadline will have done, will have been -ing 1. finished milestone by a future point: by 6 pm, we'll have sent the proposal. 2. ongoing streak reached by a future date: by april, aoi will have been living ",
    colorKey: {
      aLabel: 'Future deadline',
      bLabel: 'Finished or streak reached',
    },
    points: [
      {
        number: 1,
        title: 'Finished by a future point: will have + third form',
        explain:
          'Use will have + third form to look back from a future moment at a task already finished.',
        image: {
          src: 'assets/grammar/ch-166-a.jpg',
          alt: 'Ken closing a finished client brief as Kyoto appears outside the Shinkansen window',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'By 6 PM', tone: 'a', arrow: 'future deadline', align: 'right' },
              { text: ', we' },
              { text: "'ll have sent", tone: 'b', arrow: 'done before 6', align: 'right', pos: 'top' },
              { text: ' the final proposal to Seattle.' },
            ],
          },
          {
            parts: [
              { text: 'By the time', tone: 'a', arrow: 'future anchor', align: 'right' },
              { text: ' our Shinkansen reaches Kyoto, Ken ' },
              { text: 'will have finished', tone: 'b', arrow: 'done by arrival', align: 'left' },
              { text: ' the entire brief.' },
            ],
          },
        ],
        build: {
          caption: 'Finished milestone vs. ongoing streak at a future point',
          headers: [
            { label: 'Deadline anchor', tone: 'a' },
            { label: 'Pattern', tone: 'b' },
            { label: 'Focus' },
          ],
          rows: [
            [
              { text: 'By 6 PM,', tone: 'a' },
              { text: "we'll have sent it.", tone: 'b' },
              { text: 'completed task' },
            ],
            [
              { text: 'By next Friday,', tone: 'a' },
              { text: "she'll have packed.", tone: 'b' },
              { text: 'finished result' },
            ],
            [
              { text: 'By April,', tone: 'a' },
              { text: "Aoi'll have been living here 5 years.", tone: 'b' },
              { text: 'ongoing streak' },
            ],
            [
              { text: 'By midnight,', tone: 'a' },
              { text: "we'll have been working 10 hours.", tone: 'b' },
              { text: 'time in progress' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In natural speech, "will have" usually shrinks to "\'ll have" ("By six, we\'ll have sent it"). Saying full "will have" puts heavy stress on a firm promise or deadline.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'By the end of July', tone: 'a' },
              { text: ', the station ' },
              { text: 'will have opened', tone: 'b' },
              { text: ' its new south walkway.' },
            ],
          },
          {
            parts: [
              { text: "Don't rush; the bakery " },
              { text: "won't have sold out", tone: 'b' },
              { text: ' ' },
              { text: 'by nine', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Will you have checked', tone: 'b' },
              { text: ' the hotel map ' },
              { text: 'by tomorrow morning', tone: 'a' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Will the Tokyo slides be ready before the client call?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Definitely. ' },
              { text: "By four o'clock", tone: 'a' },
              { text: ', we' },
              { text: "'ll have reviewed", tone: 'b' },
              { text: ' every single chart.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Ongoing streak reached later: will have been + -ing',
        explain:
          'Use will have been + -ing to show how long an ongoing habit will reach by a future date.',
        image: {
          src: 'assets/grammar/ch-166-b.jpg',
          alt: 'Aoi smiling on a sunny Tokyo apartment balcony celebrating five years in the city',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'By next April', tone: 'a', arrow: 'future date', align: 'right' },
              { text: ', Aoi ' },
              { text: 'will have been living', tone: 'b', arrow: 'ongoing streak', align: 'right', pos: 'top' },
              { text: ' in Tokyo for five years.' },
            ],
          },
          {
            parts: [
              { text: 'By midnight, we' },
              { text: "'ll have been working", tone: 'b', arrow: 'length reached', align: 'left' },
              { text: ' on this launch for twelve straight hours.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'By October', tone: 'a' },
              { text: ', Ren ' },
              { text: 'will have been studying', tone: 'b' },
              { text: ' English every morning for two years.' },
            ],
          },
          {
            parts: [
              { text: 'By the time', tone: 'a' },
              { text: ' the bus stops, we' },
              { text: "'ll have been riding", tone: 'b' },
              { text: ' for four hours.' },
            ],
          },
          {
            parts: [
              { text: 'By next spring', tone: 'a' },
              { text: ', Sora ' },
              { text: 'will have been running', tone: 'b' },
              { text: ' her little cafe for a decade.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How long have you lived in your Meguro apartment?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'By March', tone: 'a' },
              { text: ', I' },
              { text: "'ll have been living", tone: 'b' },
              { text: ' here for four years!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Anchoring deadlines with by and by the time',
        explain:
          'Anchor these milestones with by or by the time + present verb, never until or will.',
        heroes: [
          {
            parts: [
              { text: 'By Friday', tone: 'a', arrow: 'by, not until', align: 'right' },
              { text: ', the cafe ' },
              { text: 'will have opened', tone: 'b', arrow: 'done by Friday', align: 'left' },
              { text: ' its rooftop terrace.' },
            ],
          },
          {
            parts: [
              { text: 'By the time', tone: 'a', arrow: 'present verb next', align: 'right' },
              { text: ' you land at Narita, I' },
              { text: "'ll have checked", tone: 'b', arrow: 'already done', align: 'left' },
              { text: ' into the hotel.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Pair future deadlines with "by," never "until" ("finished by Friday," not "finished until Friday"). Also keep a plain present verb right after "by the time" ("by the time it arrives," never "will arrive").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'By the time', tone: 'a' },
              { text: ' the rain stops, the cherry blossoms ' },
              { text: 'will have fallen', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'By 10 PM', tone: 'a' },
              { text: ', most small shops near the shrine ' },
              { text: 'will have closed', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'By the time', tone: 'a' },
              { text: ' Ken gets home, Hana ' },
              { text: 'will have cooked', tone: 'b' },
              { text: ' curry.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should I grab dinner before I meet you at nine?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Good idea. ' },
              { text: 'By the time', tone: 'a' },
              { text: ' you arrive, the kitchen ' },
              { text: 'will have closed', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use will have + third form for a task already finished by a future deadline.',
      'Use will have been + -ing for how long a streak will reach by a future date.',
      'Anchor deadlines with by (not until) and by the time + present verb (never will).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Looking back at a finished task: will have + third form',
        instruction: 'Complete each sentence with will have + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'By 6 PM, we (send) -> By 6 PM, we',
          cue: 'will have + 3rd form',
          answer: 'will have sent',
          after: 'the proposal.',
        },
        transformItems: [
          {
            id: '166-t1',
            before: 'By Kyoto, Ken (finish) -> Ken',
            cue: 'will have + 3rd form',
            accepted: ['will have finished', "'ll have finished"],
            displayAnswer: 'will have finished',
            after: 'reading the client brief.',
          },
          {
            id: '166-t2',
            before: 'By Friday, they (repair) -> They',
            cue: 'will have + 3rd form',
            accepted: ['will have repaired', "'ll have repaired"],
            displayAnswer: 'will have repaired',
            after: 'the station elevator.',
          },
          {
            id: '166-t3',
            before: 'By noon, the bakery (sell) -> The bakery',
            cue: 'will have + 3rd form',
            accepted: ['will have sold', "'ll have sold"],
            displayAnswer: 'will have sold',
            after: 'every curry bun.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Completed task vs. ongoing streak',
        instruction: 'Tap will have + third form (done) or will have been + -ing (streak).',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Aoi moved to Tokyo five years ago this April.',
          before: 'By April, she',
          options: ['will have been living', 'will have lived out'],
          circled: 'will have been living',
          after: 'here for five full years.',
        },
        slashItems: [
          {
            id: '166-s1',
            speakerA: 'How long has Sam worked on this app?',
            before: 'By June, he',
            options: ['will have been building', 'will have build', 'will be built'],
            correct: 'will have been building',
            after: 'it for eighteen months.',
          },
          {
            id: '166-s2',
            speakerA: 'Will your luggage be packed before 7 AM?',
            before: 'Yes! By 6:30, I',
            options: ['will have packed', 'will have been packing', 'will packed'],
            correct: 'will have packed',
            after: 'both bags completely.',
          },
          {
            id: '166-s3',
            speakerA: 'They started driving to Nagano at 5 AM.',
            before: 'By 9 AM, they',
            options: ['will have been driving', 'will have drove', 'will driving'],
            correct: 'will have been driving',
            after: 'for four hours straight.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Anchoring with by and by the time + present verb',
        instruction: 'Tap the clean deadline anchor.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['By Friday', 'Until Friday'],
          circled: 'By Friday',
          after: ', we will have wrapped up every review.',
        },
        slashItems: [
          {
            id: '166-s4',
            speakerA: 'When will the renovation be done?',
            before: '',
            options: ['By next Monday', 'Until next Monday', 'During next Monday'],
            correct: 'By next Monday',
            after: ', the painters will have finished the lobby.',
          },
          {
            id: '166-s5',
            speakerA: 'Should I wait for you at Tokyo Station?',
            before: 'By the time my train',
            options: ['arrives', 'will arrive', 'arrived'],
            correct: 'arrives',
            after: ', you will have finished your coffee.',
          },
          {
            id: '166-s6',
            speakerA: 'Will the sunset still be visible at seven?',
            before: 'No, by the time we',
            options: ['reach', 'will reach', 'reached'],
            correct: 'reach',
            after: 'the rooftop, the sun will have set.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '166-own',
      cue: 'Write one sentence starting with By ... using will have + third form OR will have been + -ing.',
      example:
        'By the end of this year, I will have saved enough for a trip to Hokkaido.',
      placeholder: 'e.g. By 9 PM tonight, I will have finished my homework.',
      checkRule: {
        groups: [
          ['\\bby\\b'],
          ["\\b(will|'ll|won't)\\s+have\\s+(been\\s+\\w+ing|\\w+)\\b"],
        ],
        minWords: 6,
        hint: 'Anchor with "By ..." and include "will have + third form" (or "will have been + -ing").',
        success: 'Future vision unlocked! That deadline anchor feels sharp and clear.',
      },
    },
  },

  /* =====================================================================
   * 167. Looking forward from the past
   * ===================================================================== */
  {
    id: '167',
    number: 167,
    sectionId: 11,
    stage: 4,
    title: 'Looking forward from the past',
    subtitle: 'Past prediction: swap will to would (knew the ramen line would be long).',
    patternPreview: 'was going to, knew it would',
    coverLeft: 'assets/grammar/ch-167-a.jpg',
    coverRight: 'assets/grammar/ch-167-b.jpg',
    searchTerms:
      '167 167 looking forward from the past was going to, knew it would 1. past prediction: swap will to would (knew the ramen line would be long). 2. past plans that changed: was / were going to (we were going to hike, but a typhoo',
    colorKey: {
      aLabel: 'Past viewpoint',
      bLabel: 'Future-in-the-past',
    },
    points: [
      {
        number: 1,
        title: 'Past predictions: knew / thought it would',
        explain:
          'When you look ahead from a past moment, step will back to would inside your thought or prediction.',
        image: {
          src: 'assets/grammar/ch-167-a.jpg',
          alt: 'Sam looking down a long winding ramen line under warm evening lanterns in Tokyo',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Sam ' },
              { text: 'knew', tone: 'a', arrow: 'past thought', align: 'right' },
              { text: ' the coastal train ' },
              { text: 'would be', tone: 'b', arrow: 'will -> would', align: 'left' },
              { text: ' crowded on a sunny Saturday.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'thought', tone: 'a', arrow: 'past guess', align: 'right' },
              { text: ' the typhoon ' },
              { text: 'would pass', tone: 'b', arrow: 'past prediction', align: 'left' },
              { text: ' before morning.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Keep the tense matched inside past thoughts. Say "I thought it would rain" (never "I thought it will rain").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'was sure', tone: 'a' },
              { text: ' the Shibuya ramen line ' },
              { text: 'would be', tone: 'b' },
              { text: ' long at noon.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'promised', tone: 'a' },
              { text: ' he ' },
              { text: "wouldn't forget", tone: 'b' },
              { text: ' his umbrella next time.' },
            ],
          },
          {
            parts: [
              { text: 'Nobody ' },
              { text: 'expected', tone: 'a' },
              { text: ' the tiny matcha shop ' },
              { text: 'would become', tone: 'b' },
              { text: ' so popular.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Were you surprised by the crowd in Kamakura?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not really. I ' },
              { text: 'knew', tone: 'a' },
              { text: ' it ' },
              { text: 'would be', tone: 'b' },
              { text: ' packed once the sun came out.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Past plans that changed: was / were going to',
        explain:
          'Use was or were going to for a plan you had before something interrupted or changed it.',
        image: {
          src: 'assets/grammar/ch-167-b.jpg',
          alt: 'Two friends smiling inside a cozy Kamakura cafe watching sudden rain outside',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'We ' },
              { text: 'were going to', tone: 'b', arrow: 'changed plan', align: 'right' },
              { text: ' hike in Kamakura, ' },
              { text: 'but', tone: 'a', arrow: 'what stopped it', align: 'left' },
              { text: ' a typhoon hit.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'was going to', tone: 'b', arrow: 'original plan', align: 'right' },
              { text: ' text you, but my battery died on the train.' },
            ],
          },
        ],
        build: {
          caption: 'Stepping every future form back into the past',
          headers: [
            { label: 'Looking ahead NOW' },
            { label: 'Looking ahead FROM THE PAST', tone: 'b' },
          ],
          rows: [
            [
              { text: 'It will be crowded.' },
              { text: 'Sam knew it would be crowded.', tone: 'b' },
            ],
            [
              { text: 'We are going to hike.' },
              { text: 'We were going to hike, but it rained.', tone: 'b' },
            ],
            [
              { text: 'She is catching the 7 PM flight.' },
              { text: 'She was catching the 7 PM flight.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Saying "I was going to..." (spoken "was gonna") immediately tells listeners the plan got canceled or changed, even before you say "but..." It is the go-to way to share broken plans.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'was going to', tone: 'b' },
              { text: ' cook curry, ' },
              { text: 'but', tone: 'a' },
              { text: ' her friends invited her out for sushi.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: 'were going to', tone: 'b' },
              { text: ' open the rooftop bar in May, ' },
              { text: 'but', tone: 'a' },
              { text: ' repairs took longer.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'was going to', tone: 'b' },
              { text: ' buy that jacket, ' },
              { text: 'but', tone: 'a' },
              { text: ' my size was sold out.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "Didn't you plan to bike along the river yesterday?" },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'We ' },
              { text: 'were going to', tone: 'b' },
              { text: ' go, ' },
              { text: 'but', tone: 'a' },
              { text: ' the wind got way too strong.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Booked plans from the past: was / were + -ing',
        explain:
          'Use was or were + -ing for a flight, meeting, or schedule that was already booked back then.',
        heroes: [
          {
            parts: [
              { text: 'Mina packed early because she ' },
              { text: 'was catching', tone: 'b', arrow: 'booked back then', align: 'left' },
              { text: ' the 7 PM flight from Haneda.' },
            ],
          },
          {
            parts: [
              { text: "Ren couldn't stay late since he " },
              { text: 'was meeting', tone: 'b', arrow: 'past calendar plan', align: 'left' },
              { text: ' his parents in Yokohama.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Sora left her desk at five because she ' },
              { text: 'was taking', tone: 'b' },
              { text: ' the evening Shinkansen.' },
            ],
          },
          {
            parts: [
              { text: 'We skipped lunch since we ' },
              { text: 'were having', tone: 'b' },
              { text: ' an early dinner in Ginza.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi was nervous because she ' },
              { text: 'was presenting', tone: 'b' },
              { text: ' to the Kyoto client next morning.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did Haruka hurry out of the office yesterday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She ' },
              { text: 'was catching', tone: 'b' },
              { text: ' the 6:20 express to Osaka!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Step will back to would inside past thoughts and predictions (knew it would rain).',
      'Use was / were going to for a past plan that changed or got interrupted.',
      'Use was / were + -ing for a flight, meeting, or schedule booked back then.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Stepping will back to would in past thoughts',
        instruction: 'Tap the past-aligned prediction.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why did you bring an umbrella?',
          before: 'I thought it',
          options: ['would rain', 'will rain'],
          circled: 'would rain',
          after: 'during the evening commute.',
        },
        slashItems: [
          {
            id: '167-s1',
            speakerA: 'How was that famous ramen shop?',
            before: 'Sam knew the line',
            options: ['will be', 'would be', 'is going to be'],
            correct: 'would be',
            after: 'huge on a Friday night.',
          },
          {
            id: '167-s2',
            speakerA: 'Did Ken remember to book the seats?',
            before: 'He promised he',
            options: ['would book', 'will book', 'books'],
            correct: 'would book',
            after: 'them right after lunch.',
          },
          {
            id: '167-s3',
            speakerA: 'Were you surprised the cafe stayed open?',
            before: 'Yes! I was sure it',
            options: ['will close', 'would close', 'closed'],
            correct: 'would close',
            after: 'early because of the storm.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Changed plans with was / were going to',
        instruction: 'Rewrite each changed plan using was or were going to.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Plan: We / visit Kamakura -> We',
          cue: 'were going to + verb',
          answer: 'were going to visit',
          after: 'Kamakura, but a typhoon hit.',
        },
        transformItems: [
          {
            id: '167-t1',
            before: 'Plan: I / call you -> I',
            cue: 'was going to + verb',
            accepted: ['was going to call'],
            displayAnswer: 'was going to call',
            after: 'you, but my train went underground.',
          },
          {
            id: '167-t2',
            before: 'Plan: They / eat outside -> They',
            cue: 'were going to + verb',
            accepted: ['were going to eat'],
            displayAnswer: 'were going to eat',
            after: 'outside, but the wind picked up.',
          },
          {
            id: '167-t3',
            before: 'Plan: Yuki / buy matcha cake -> Yuki',
            cue: 'was going to + verb',
            accepted: ['was going to buy'],
            displayAnswer: 'was going to buy',
            after: 'matcha cake, but the shop was closed.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Booked schedules from the past: was / were + -ing',
        instruction: 'Tap the natural booked-in-the-past form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Mina left early because she',
          options: ['was catching', 'is catching'],
          circled: 'was catching',
          after: 'the 7 PM flight from Haneda.',
        },
        slashItems: [
          {
            id: '167-s4',
            speakerA: "Why didn't Ren stay for dessert?",
            before: 'He',
            options: ['was meeting', 'is meeting', 'will meet'],
            correct: 'was meeting',
            after: 'his sister at Tokyo Station at nine.',
          },
          {
            id: '167-s5',
            speakerA: 'Why was Aoi reviewing notes on the bus?',
            before: 'She',
            options: ['is pitching', 'was pitching', 'will pitch'],
            correct: 'was pitching',
            after: 'her design to the Osaka team an hour later.',
          },
          {
            id: '167-s6',
            speakerA: 'Did you unpack right away in Kyoto?',
            before: 'No, we',
            options: ['were checking', 'are checking', 'will check'],
            correct: 'were checking',
            after: 'out early the very next morning.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '167-own',
      cue: 'Write one sentence about a past prediction (knew/thought ... would) OR a changed plan (was/were going to ..., but ...).',
      example:
        'I was going to walk home from Shibuya, but it started pouring right at six.',
      placeholder: 'e.g. I knew the Sunday train would be busy, so I left early.',
      checkRule: {
        groups: [
          [
            "\\b(was|were)\\s+going\\s+to\\s+\\w+",
            "\\b(knew|thought|hoped|expected|promised|was sure|were sure)\\b.+\\b(would|'d|wouldn't)\\b",
          ],
        ],
        minWords: 6,
        hint: 'Use "was/were going to ..." for a changed plan, or "knew/thought ... would ..." for a past guess.',
        success: 'Smooth storytelling! Looking forward from the past makes stories feel alive.',
      },
    },
  },
]
