import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 087. Reading word endings: thing, description, or action?
   * ===================================================================== */
  {
    id: '087',
    number: 87,
    sectionId: 7,
    stage: 3,
    title: 'Reading word endings: thing, description, or action?',
    subtitle: 'Thing endings: -tion, -ment, -ness, -ity (written approval).',
    patternPreview: '-tion/-ment, -ive/-al, -ly',
    coverLeft: 'assets/grammar/ch-087-a.jpg',
    coverRight: 'assets/grammar/ch-087-b.jpg',
    searchTerms:
      '087 87 reading word endings: thing, description, or action? -tion/-ment, -ive/-al, -ly 1. thing endings: -tion, -ment, -ness, -ity (written approval). 2. description endings: -al, -ive, -able, -ful (reliable app). 3. how-word -ly describes actions',
    colorKey: {
      aLabel: 'Thing or description ending',
      bLabel: 'How-word ending (-ly)',
    },
    points: [
      {
        number: 1,
        title: 'Thing endings: -tion, -ment, -ness, -ity',
        explain:
          'Endings like -tion, -ment, -ness, -ity, and -al often name a thing, idea, or state.',
        image: {
          src: 'assets/grammar/ch-087-a.jpg',
          alt: 'Coworkers reviewing a stamped approval form at a bright Tokyo office desk',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'We need written ' },
              { text: 'approval', tone: 'a', arrow: 'thing word', align: 'right' },
              { text: ' from the Tokyo office for our ' },
              { text: 'reservation', tone: 'a', arrow: '-tion thing', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Her clear ' },
              { text: 'explanation', tone: 'a', arrow: '-tion thing', align: 'right' },
              { text: ' brought real ' },
              { text: 'excitement', tone: 'a', arrow: '-ment thing', align: 'left' },
              { text: ' to the team.' },
            ],
          },
        ],
        build: {
          caption: 'Spotting common thing endings in daily life',
          headers: [
            { label: 'Ending', tone: 'a' },
            { label: 'Base word' },
            { label: 'Thing word', tone: 'a' },
          ],
          rows: [
            [
              { text: '-tion', tone: 'a' },
              { text: 'reserve' },
              { text: 'a reservation', tone: 'a' },
            ],
            [
              { text: '-ment', tone: 'a' },
              { text: 'pay' },
              { text: 'a payment', tone: 'a' },
            ],
            [
              { text: '-ness', tone: 'a' },
              { text: 'kind' },
              { text: 'kindness', tone: 'a' },
            ],
            [
              { text: '-ity', tone: 'a' },
              { text: 'safe' },
              { text: 'safety / clarity', tone: 'a' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Please check the ' },
              { text: 'payment', tone: 'a' },
              { text: ' email before you leave.' },
            ],
          },
          {
            parts: [
              { text: 'We appreciated the station staff for their ' },
              { text: 'kindness', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The new Shinkansen display has great ' },
              { text: 'clarity', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did we get ' },
              { text: 'approval', tone: 'a' },
              { text: ' for the Kyoto event?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I just sent the ' },
              { text: 'confirmation', tone: 'a' },
              { text: ' to Ken.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Description endings: -al, -ive, -able, -ful',
        explain:
          'Endings like -al, -ive, -able, and -ful usually describe a person, place, or thing.',
        image: {
          src: 'assets/grammar/ch-087-b.jpg',
          alt: 'A traveler checking a clean train booking app on a smartphone at a station',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Our new booking app is fast and ' },
              { text: 'reliable', tone: 'a', arrow: '-able description', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'That ' },
              { text: 'local', tone: 'a', arrow: '-al description', align: 'right' },
              { text: ' bakery has ' },
              { text: 'helpful', tone: 'a', arrow: '-ful description', align: 'left' },
              { text: ' staff.' },
            ],
          },
        ],
        build: {
          caption: 'Common endings that describe a thing or person',
          headers: [
            { label: 'Ending', tone: 'a' },
            { label: 'Example', tone: 'a' },
            { label: 'Plain clue' },
          ],
          rows: [
            [
              { text: '-al', tone: 'a' },
              { text: 'a local shop', tone: 'a' },
              { text: 'belongs to an area' },
            ],
            [
              { text: '-ive', tone: 'a' },
              { text: 'a creative team', tone: 'a' },
              { text: 'full of new ideas' },
            ],
            [
              { text: '-able', tone: 'a' },
              { text: 'a reliable train', tone: 'a' },
              { text: 'you can count on it' },
            ],
            [
              { text: '-ful', tone: 'a' },
              { text: 'a useful map', tone: 'a' },
              { text: 'full of help or use' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki shared a ' },
              { text: 'creative', tone: 'a' },
              { text: ' design for our cafe menu.' },
            ],
          },
          {
            parts: [
              { text: 'This pocket Wi-Fi is very ' },
              { text: 'reliable', tone: 'a' },
              { text: ' on long trips.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka gave me a ' },
              { text: 'helpful', tone: 'a' },
              { text: ' tip about Shibuya lockers.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is this train app really ' },
              { text: 'reliable', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Super ' },
              { text: 'useful', tone: 'a' },
              { text: '! It shows every transfer clearly.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'How-word -ly describes actions, not things',
        explain:
          'Add -ly to describe how someone does an action. Keep the plain describing word before a thing.',
        heroes: [
          {
            parts: [
              { text: 'Ken did a ' },
              { text: 'careful', tone: 'a', arrow: 'describes thing', align: 'right' },
              { text: ' check, and he checked ' },
              { text: 'carefully', tone: 'b', arrow: 'describes action', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The train runs ' },
              { text: 'smoothly', tone: 'b', arrow: 'how it runs', align: 'left' },
              { text: ' even in heavy rain.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Check the job in the sentence first! Put a describing word before a thing ("a careful check") and an -ly word with an action ("checked carefully").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina spoke ' },
              { text: 'clearly', tone: 'b' },
              { text: ' during the Osaka call.' },
            ],
          },
          {
            parts: [
              { text: 'We packed the ceramic bowls ' },
              { text: 'safely', tone: 'b' },
              { text: ' in bubble wrap.' },
            ],
          },
          {
            parts: [
              { text: 'That was a ' },
              { text: 'quick', tone: 'a' },
              { text: ' reply, and she answered ' },
              { text: 'quickly', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did Ren finish the ' },
              { text: 'final', tone: 'a' },
              { text: ' schedule?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, he read every line ' },
              { text: 'carefully', tone: 'b' },
              { text: ' before sending it.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Spot thing words by endings like -tion, -ment, -ness, and -ity ("reservation," "payment," "kindness").',
      'Spot describing words by endings like -al, -ive, -able, and -ful ("local," "creative," "reliable," "helpful").',
      'Put plain describing words before things ("careful check") and -ly words with actions ("checked carefully").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Spot the thing word',
        instruction: 'Tap the thing word that fits the sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Can we book the meeting room?',
          before: 'We need written',
          options: ['approval', 'approve'],
          circled: 'approval',
          after: 'from the manager first.',
        },
        slashItems: [
          {
            id: '087-s1',
            speakerA: 'Is our table ready at the izakaya?',
            before: 'I have a',
            options: ['reservation', 'reserve', 'reserved'],
            correct: 'reservation',
            after: 'under the name Sato.',
          },
          {
            id: '087-s2',
            speakerA: 'How can I pay for my rail pass?',
            before: 'You can make the',
            options: ['payment', 'pay', 'payable'],
            correct: 'payment',
            after: 'at the green ticket machine.',
          },
          {
            id: '087-s3',
            speakerA: 'Why did everyone smile at the cafe?',
            before: 'The owner is known for his',
            options: ['kindness', 'kind', 'kindly'],
            correct: 'kindness',
            after: 'to regular guests.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Pick the describing word',
        instruction: 'Tap the describing word for each thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Our new train app is fast and',
          options: ['reliable', 'rely'],
          circled: 'reliable',
          after: '.',
        },
        slashItems: [
          {
            id: '087-s4',
            speakerA: 'Where did you buy those rice balls?',
            before: 'At a small',
            options: ['local', 'locally', 'location'],
            correct: 'local',
            after: 'shop near Kichijoji Station.',
          },
          {
            id: '087-s5',
            speakerA: 'Was the station attendant nice?',
            before: 'Yes, she gave me very',
            options: ['helpful', 'helpfully', 'helpfulness'],
            correct: 'helpful',
            after: 'directions to platform six.',
          },
          {
            id: '087-s6',
            speakerA: "Why does everyone love Aoi's cafe?",
            before: 'She has really',
            options: ['creative', 'creation', 'creatively'],
            correct: 'creative',
            after: 'seasonal matcha drinks.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Turn describing words into how-words',
        instruction: 'Type the -ly form to describe the action.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Yuki read the lease',
          cue: 'careful',
          answer: 'carefully',
          after: '.',
        },
        transformItems: [
          {
            id: '087-t1',
            before: 'The Shinkansen moved',
            cue: 'smooth',
            accepted: ['smoothly'],
            displayAnswer: 'smoothly',
            after: 'out of Tokyo Station.',
          },
          {
            id: '087-t2',
            before: 'Sam explained the route',
            cue: 'clear',
            accepted: ['clearly'],
            displayAnswer: 'clearly',
            after: 'to the new interns.',
          },
          {
            id: '087-t3',
            before: 'Please pack the glass cups',
            cue: 'safe',
            accepted: ['safely'],
            displayAnswer: 'safely',
            after: 'in the box.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '087-own',
      cue: 'Write one sentence about an app, train, or shop using a describing ending (-al, -ive, -able, -ful) or an -ly word.',
      example: 'My train app is reliable and updates smoothly during rush hour.',
      placeholder: 'e.g. Our local cafe has helpful staff and serves coffee quickly.',
      checkRule: {
        groups: [
          [
            '\\b\\w+(tion|ment|ness|ity|al|ive|able|ful|ly)\\b',
          ],
        ],
        minWords: 4,
        hint: 'Include a word with an ending like -tion, -able, -ful, -al, -ive, or -ly.',
        success: 'Nice! You matched the word ending to its job in the sentence.',
      },
    },
  },

  /* =====================================================================
   * 088. Already, yet, still, anymore, and about to
   * ===================================================================== */
  {
    id: '088',
    number: 88,
    sectionId: 7,
    stage: 3,
    title: 'Already, yet, still, anymore, and about to',
    subtitle: 'just / already / not ... yet for recent news (note casual US I already ate).',
    patternPreview: 'timeline of waiting & change',
    coverLeft: 'assets/grammar/ch-088-a.jpg',
    coverRight: 'assets/grammar/ch-088-b.jpg',
    searchTerms:
      "088 88 already, yet, still, anymore, and about to timeline of waiting & change 1. just / already / not ... yet for recent news (note casual us i already ate). 2. still = hasn't changed (is still open, still hasn't arrived) vs. not ... anym",
    colorKey: {
      aLabel: 'Happened or unchanged (already / still)',
      bLabel: 'Waiting, stopped, or right now (yet / anymore / about to)',
    },
    points: [
      {
        number: 1,
        title: 'just, already, and not ... yet',
        explain:
          'Use just for moments ago, already for earlier than expected, and yet at the end of negatives and questions.',
        image: {
          src: 'assets/grammar/ch-088-a.jpg',
          alt: 'A traveler checking in at a small hotel counter in Kyoto with a backpack',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "I've " },
              { text: 'already', tone: 'a', arrow: 'done early', align: 'right' },
              { text: ' checked in, but Ken ' },
              { text: "hasn't", tone: 'b' },
              { text: ' arrived ' },
              { text: 'yet', tone: 'b', arrow: 'waiting at end', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Thanks, I ' },
              { text: 'already', tone: 'a', arrow: 'casual US past', align: 'right' },
              { text: ' ate lunch at the station.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why "I already ate" instead of "I\'ve already eaten"? In everyday US speech, simple past with "just," "already," and "yet" ("Did you eat yet?") is completely normal, while UK speakers usually keep "have."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki has ' },
              { text: 'just', tone: 'a' },
              { text: ' texted me from platform three.' },
            ],
          },
          {
            parts: [
              { text: 'Have you tried the new yuzu ramen shop ' },
              { text: 'yet', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'already', tone: 'a' },
              { text: ' bought our Shinkansen tickets online.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you ordered dinner ' },
              { text: 'yet', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I ' },
              { text: 'just', tone: 'a' },
              { text: ' ordered two bowls of curry udon.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'still vs. not ... anymore / no longer',
        explain:
          'Use still when something has not changed. Use not ... anymore or no longer when it has stopped.',
        image: {
          src: 'assets/grammar/ch-088-b.jpg',
          alt: 'Glowing lantern outside a late-night neighborhood izakaya in Tokyo',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The izakaya is ' },
              { text: 'still', tone: 'a', arrow: 'not changed', align: 'right' },
              { text: ' open, and I ' },
              { text: "don't", tone: 'b' },
              { text: ' commute to Shinagawa ' },
              { text: 'anymore', tone: 'b', arrow: 'stopped now', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The delivery ' },
              { text: 'still', tone: 'a', arrow: "before hasn't", align: 'right' },
              { text: " hasn't arrived, and that bus " },
              { text: 'no longer', tone: 'b', arrow: 'positive verb', align: 'left' },
              { text: ' stops here.' },
            ],
          },
        ],
        build: {
          caption: 'Where each time word sits in the sentence',
          headers: [
            { label: 'Word', tone: 'a' },
            { label: 'Meaning' },
            { label: 'Natural spot', tone: 'b' },
          ],
          rows: [
            [
              { text: 'still', tone: 'a' },
              { text: 'continues, no change' },
              { text: "is still open / still hasn't come", tone: 'b' },
            ],
            [
              { text: 'not ... anymore', tone: 'a' },
              { text: 'stopped now (everyday)' },
              { text: "doesn't live here anymore", tone: 'b' },
            ],
            [
              { text: 'no longer', tone: 'a' },
              { text: 'stopped now (neater)' },
              { text: 'no longer accepts cash', tone: 'b' },
            ],
            [
              { text: 'not ... yet', tone: 'a' },
              { text: 'expected soon' },
              { text: "hasn't opened yet", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Put still BEFORE negative helpers ("still hasn\'t arrived"), put anymore at the end of a negative line, and pair no longer with a positive verb ("no longer sells it").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'still', tone: 'a' },
              { text: ' lives near Meguro River.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: "doesn't", tone: 'b' },
              { text: ' drink energy drinks ' },
              { text: 'anymore', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'This vending machine ' },
              { text: 'no longer', tone: 'b' },
              { text: ' takes old coins.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you ' },
              { text: 'still', tone: 'a' },
              { text: ' work in Shinagawa?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, I ' },
              { text: "don't", tone: 'b' },
              { text: ' work there ' },
              { text: 'anymore', tone: 'b' },
              { text: '. Our startup moved to Shibuya.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Right on the edge: be about to',
        explain:
          'Use am, is, or are + about to + plain verb for something happening in just seconds.',
        heroes: [
          {
            parts: [
              { text: 'Hurry, the train doors ' },
              { text: 'are about to', tone: 'b', arrow: 'seconds away', align: 'left' },
              { text: ' close!' },
            ],
          },
          {
            parts: [
              { text: "I'm " },
              { text: 'about to', tone: 'b', arrow: 'right now', align: 'right' },
              { text: ' step into the station, so call me later.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Look at the sky; it ' },
              { text: 'is about to', tone: 'b' },
              { text: ' pour.' },
            ],
          },
          {
            parts: [
              { text: 'The ramen shop ' },
              { text: 'is about to', tone: 'b' },
              { text: ' open its curtains.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'are about to', tone: 'b' },
              { text: ' start the Tokyo team call.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can you grab me an iced matcha?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sure! I ' },
              { text: 'am about to', tone: 'b' },
              { text: ' walk past the cafe.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "just" for moments ago, "already" for earlier than expected, and "yet" at the end of negatives/questions.',
      'Use "still" when nothing changed ("still open") and "not ... anymore" or "no longer" when it stopped.',
      'Use "am / is / are about to + verb" for something happening in just seconds ("about to close").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'already, just, or yet?',
        instruction: 'Tap the time word that fits the line.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Want a rice ball?',
          before: "No thanks, I've",
          options: ['already', 'yet'],
          circled: 'already',
          after: 'eaten lunch.',
        },
        slashItems: [
          {
            id: '088-s1',
            speakerA: 'Is Mina on the train?',
            before: "No, she hasn't left the office",
            options: ['yet', 'already', 'just'],
            correct: 'yet',
            after: '.',
          },
          {
            id: '088-s2',
            speakerA: 'Why does the kitchen smell so good?',
            before: 'Taro has',
            options: ['just', 'yet', 'anymore'],
            correct: 'just',
            after: 'made fresh miso soup.',
          },
          {
            id: '088-s3',
            speakerA: 'Did you book the Kyoto hotel?',
            before: 'Yes, I',
            options: ['already', 'yet', 'still'],
            correct: 'already',
            after: 'booked it last night.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'still, anymore, or no longer?',
        instruction: 'Tap the word that matches whether things changed.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "Ken doesn't live in Ikebukuro",
          options: ['anymore', 'still'],
          circled: 'anymore',
          after: '.',
        },
        slashItems: [
          {
            id: '088-s4',
            speakerA: 'Can we grab late-night ramen?',
            before: 'Yes, the alley shop is',
            options: ['still', 'anymore', 'yet'],
            correct: 'still',
            after: 'open until midnight.',
          },
          {
            id: '088-s5',
            speakerA: 'Where is our package?',
            before: 'It',
            options: ["still hasn't", "hasn't still", 'anymore'],
            correct: "still hasn't",
            after: 'arrived.',
          },
          {
            id: '088-s6',
            speakerA: 'Does this bus stop at the old pier?',
            before: 'No, it',
            options: ['no longer', 'anymore', 'still'],
            correct: 'no longer',
            after: 'runs on that street.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Moments away with be about to',
        instruction: 'Complete each line with be + about to + the verb.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Hurry! The train doors',
          cue: 'close',
          answer: 'are about to close',
          after: '.',
        },
        transformItems: [
          {
            id: '088-t1',
            before: 'Grab an umbrella! It',
            cue: 'rain',
            accepted: ['is about to rain', "'s about to rain"],
            displayAnswer: 'is about to rain',
            after: '.',
          },
          {
            id: '088-t2',
            before: 'Hold on, I',
            cue: 'tap my Suica',
            accepted: ['am about to tap my Suica', "'m about to tap my Suica"],
            displayAnswer: 'am about to tap my Suica',
            after: '.',
          },
          {
            id: '088-t3',
            before: 'Quiet down, the movie',
            cue: 'start',
            accepted: ['is about to start', "'s about to start"],
            displayAnswer: 'is about to start',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '088-own',
      cue: 'Write one real sentence about your week using still, anymore, already, yet, or about to.',
      example: "I still drink iced coffee every morning, but I don't skip breakfast anymore.",
      placeholder: "e.g. I haven't booked my summer trip yet, or I'm about to head home.",
      checkRule: {
        groups: [
          ['\\b(already|yet|still|anymore|no longer|about to)\\b'],
        ],
        minWords: 4,
        hint: 'Use already, yet, still, anymore, no longer, or about to in your sentence.',
        success: 'Spot-on timeline! Say it aloud once so the word placement feels automatic.',
      },
    },
  },

  /* =====================================================================
   * 089. How long you have been doing something
   * ===================================================================== */
  {
    id: '089',
    number: 89,
    sectionId: 7,
    stage: 3,
    title: 'How long you have been doing something',
    subtitle:
      'have / has been + -ing for an activity still running up to now (or just stopped with a visible sign).',
    patternPreview: 'have been -ing, for / since',
    coverLeft: 'assets/grammar/ch-089-a.jpg',
    coverRight: 'assets/grammar/ch-089-b.jpg',
    searchTerms:
      '089 89 how long you have been doing something have been -ing, for / since 1. have / has been + -ing for an activity still running up to now (or just stopped with a visible sign). 2. for + length (for two hours) vs. since + start point',
    colorKey: {
      aLabel: 'have / has been + -ing',
      bLabel: 'Time span (for / since / How long)',
    },
    points: [
      {
        number: 1,
        title: 'Started earlier and still going now',
        explain:
          'Use have or has been + -ing for an activity that started earlier and is still running now.',
        image: {
          src: 'assets/grammar/ch-089-a.jpg',
          alt: 'Hungry friends standing in a sunny line outside a popular Tokyo ramen shop',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "I've " },
              { text: 'been standing', tone: 'a', arrow: 'started earlier, still now', align: 'right' },
              { text: ' in this ramen line ' },
              { text: 'since noon', tone: 'b', arrow: 'start point', align: 'left' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: 'Your shoes are wet! ' },
              { text: 'Has it been raining', tone: 'a', arrow: 'visible sign now', align: 'left' },
              { text: ' outside?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why "have been -ing"? It connects past to present in one breath: the action started earlier and is either still going right now or just stopped with visible proof ("Your shoes are wet!").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sora ' },
              { text: 'has been studying', tone: 'a' },
              { text: ' English every morning this year.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'have been walking', tone: 'a' },
              { text: ' around Kyoto all afternoon.' },
            ],
          },
          {
            parts: [
              { text: 'Ken looks tired because he ' },
              { text: 'has been painting', tone: 'a' },
              { text: ' his apartment.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are your hands covered in flour?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I've " },
              { text: 'been making', tone: 'a' },
              { text: ' homemade gyoza wrappers all morning.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'for + length vs. since + start point',
        explain:
          'Use for with a block of time, like two hours. Use since with the exact starting moment.',
        image: {
          src: 'assets/grammar/ch-089-b.jpg',
          alt: 'A cozy Tokyo cafe window with rain streaks and a wall clock showing two o clock',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "She's " },
              { text: 'been living', tone: 'a', arrow: 'still lives here', align: 'right' },
              { text: ' in Osaka ' },
              { text: 'for three years', tone: 'b', arrow: 'length of time', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "It's " },
              { text: 'been raining', tone: 'a', arrow: 'still raining', align: 'right' },
              { text: ' non-stop ' },
              { text: 'since Tuesday', tone: 'b', arrow: 'starting point', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Pick for (how long) or since (when it began)',
          headers: [
            { label: 'for + length', tone: 'b' },
            { label: 'since + start point', tone: 'b' },
          ],
          rows: [
            [
              { text: 'for 20 minutes', tone: 'b' },
              { text: 'since 11:30', tone: 'b' },
            ],
            [
              { text: 'for three days', tone: 'b' },
              { text: 'since Monday', tone: 'b' },
            ],
            [
              { text: 'for six months', tone: 'b' },
              { text: 'since April', tone: 'b' },
            ],
            [
              { text: 'for four years', tone: 'b' },
              { text: 'since 2022', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never use plain present for how long up to now. Say "I\'ve been living here for three years," not "I live here for three years."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hana ' },
              { text: 'has been waiting', tone: 'a' },
              { text: ' at the south exit ' },
              { text: 'for twenty minutes', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Taro ' },
              { text: 'has been working', tone: 'a' },
              { text: ' at that Shibuya startup ' },
              { text: 'since 2023', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'have been practicing', tone: 'a' },
              { text: ' guitar together ' },
              { text: 'for two months', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is Yuki still at the library?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, she ' },
              { text: 'has been reading', tone: 'a' },
              { text: ' there ' },
              { text: 'since nine', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Asking How long have you been...?',
        explain:
          'Start with How long + have or has + person + been + -ing to ask about time up to now.',
        heroes: [
          {
            parts: [
              { text: 'How long', tone: 'b', arrow: 'time question', align: 'right' },
              { text: ' ' },
              { text: 'have you been waiting', tone: 'a', arrow: 'have been -ing', align: 'right', pos: 'top' },
              { text: ' in this ramen line?' },
            ],
          },
          {
            parts: [
              { text: 'How long', tone: 'b', arrow: 'time question', align: 'right' },
              { text: ' ' },
              { text: 'has Maya been learning', tone: 'a', arrow: 'has for she', align: 'right', pos: 'top' },
              { text: ' Japanese?' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'How long', tone: 'b' },
              { text: ' ' },
              { text: 'have you been living', tone: 'a' },
              { text: ' in Yokohama?' },
            ],
          },
          {
            parts: [
              { text: 'How long', tone: 'b' },
              { text: ' ' },
              { text: 'has it been snowing', tone: 'a' },
              { text: ' in Sapporo?' },
            ],
          },
          {
            parts: [
              { text: 'How long', tone: 'b' },
              { text: ' ' },
              { text: 'have they been planning', tone: 'a' },
              { text: ' this Hokkaido trip?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How long', tone: 'b' },
              { text: ' ' },
              { text: 'have you been standing', tone: 'a' },
              { text: ' here?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Only ' },
              { text: 'for ten minutes', tone: 'b' },
              { text: '. The line moves pretty fast!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "have / has been + -ing" for actions started earlier and still going now ("been waiting since noon").',
      'Pair "for" with a time length ("for three years") and "since" with a start point ("since Tuesday").',
      'Ask duration up to now with "How long have you been ...ing?" (never plain "How long do you...").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Running up to right now',
        instruction: 'Type have/has been + -ing for each ongoing activity.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: 'wait in this line',
          answer: 'have been waiting in this line',
          after: 'all morning.',
        },
        transformItems: [
          {
            id: '089-t1',
            before: 'Haruka',
            cue: 'practice English',
            accepted: ['has been practicing English', "'s been practicing English"],
            displayAnswer: 'has been practicing English',
            after: 'every night this month.',
          },
          {
            id: '089-t2',
            before: 'We',
            cue: 'walk around Shibuya',
            accepted: ['have been walking around Shibuya', "'ve been walking around Shibuya"],
            displayAnswer: 'have been walking around Shibuya',
            after: 'all afternoon.',
          },
          {
            id: '089-t3',
            before: 'It',
            cue: 'rain',
            accepted: ['has been raining', "'s been raining"],
            displayAnswer: 'has been raining',
            after: 'all week in Tokyo.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'for or since?',
        instruction: 'Tap for (length) or since (start point).',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "Ken has been working in Shinjuku",
          options: ['for', 'since'],
          circled: 'since',
          after: '2021.',
        },
        slashItems: [
          {
            id: '089-s1',
            speakerA: 'How is the bakery line looking?',
            before: "We've been waiting",
            options: ['for', 'since'],
            correct: 'for',
            after: 'thirty minutes already.',
          },
          {
            id: '089-s2',
            speakerA: 'When did Aoi start learning piano?',
            before: "She's been playing",
            options: ['since', 'for'],
            correct: 'since',
            after: 'last April.',
          },
          {
            id: '089-s3',
            speakerA: 'Has Sam lived in Kyoto long?',
            before: "He's been living there",
            options: ['for', 'since'],
            correct: 'for',
            after: 'nearly five years.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Ask with How long',
        instruction: 'Tap the natural question opener.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['How long have you been', 'How long are you'],
          circled: 'How long have you been',
          after: 'studying at this cafe?',
        },
        slashItems: [
          {
            id: '089-s4',
            speakerA: 'Your matcha latte looks great.',
            before: '',
            options: ['How long have you been', 'How long do you', 'Since when are you'],
            correct: 'How long have you been',
            after: 'working from this coffee shop?',
          },
          {
            id: '089-s5',
            speakerA: 'Ren runs really fast now.',
            before: '',
            options: ['How long has he been', 'How long is he', 'How long does he'],
            correct: 'How long has he been',
            after: 'training for the Tokyo marathon?',
          },
          {
            id: '089-s6',
            speakerA: 'The streets look so snowy.',
            before: '',
            options: ['How long has it been', 'How long is it', 'How long did it'],
            correct: 'How long has it been',
            after: 'snowing in Sapporo?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '089-own',
      cue: 'Write one true sentence about something you have been doing lately, using for or since.',
      example: "I've been studying English for six months to prepare for my trip.",
      placeholder: "e.g. I've been living in Osaka since 2022.",
      checkRule: {
        groups: [
          ["\\b(have|'ve|has|'s)\\s+been\\s+\\w+ing\\b"],
          ['\\b(for|since)\\b'],
        ],
        minWords: 5,
        hint: 'Use have/has been + -ing together with for or since.',
        success: 'Natural rhythm! Now say it aloud with the short form like "I\'ve been..."',
      },
    },
  },

  /* =====================================================================
   * 090. Ongoing effort vs. finished result
   * ===================================================================== */
  {
    id: '090',
    number: 90,
    sectionId: 7,
    stage: 3,
    title: 'Ongoing effort vs. finished result',
    subtitle:
      'have been + -ing highlights ongoing effort or a busy process (been baking all afternoon).',
    patternPreview: 'have been -ing vs. have done',
    coverLeft: 'assets/grammar/ch-090-a.jpg',
    coverRight: 'assets/grammar/ch-090-b.jpg',
    searchTerms:
      '090 90 ongoing effort vs. finished result have been -ing vs. have done 1. have been + -ing highlights ongoing effort or a tiring/messy process (been baking all afternoon). 2. have + done highlights completion or a count (packed thr',
    colorKey: {
      aLabel: 'Ongoing effort (have been -ing)',
      bLabel: 'Finished result or count (have + third form)',
    },
    points: [
      {
        number: 1,
        title: 'Focus on the ongoing effort: have been -ing',
        explain:
          'Use have or has been + -ing when the ongoing effort, duration, or messy process is the point.',
        image: {
          src: 'assets/grammar/ch-090-a.jpg',
          alt: 'Haruka dusting flour off her apron while baking matcha cookies in a cozy kitchen',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'has been baking', tone: 'a', arrow: 'busy process', align: 'right' },
              { text: ' matcha cookies all afternoon.' },
            ],
          },
          {
            parts: [
              { text: 'My legs are sore because I ' },
              { text: 'have been biking', tone: 'a', arrow: 'tiring effort', align: 'left' },
              { text: ' up steep Kyoto hills.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why switch between the two? "Have been -ing" spotlights the effort, time, or busy process up to now ("been baking all afternoon"), while "have + third form" spotlights the finished count ("packed three boxes").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has been cleaning', tone: 'a' },
              { text: ' the balcony since nine this morning.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'have been testing', tone: 'a' },
              { text: ' the new app all week.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'has been reading', tone: 'a' },
              { text: ' that thick novel on every train ride.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'The apartment smells like roasted green tea!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I've " },
              { text: 'been baking', tone: 'a' },
              { text: ' cookies for my coworkers all afternoon.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Focus on completion or count: have + third form',
        explain:
          'Switch to have or has + third form when you show what is done or how many you finished.',
        image: {
          src: 'assets/grammar/ch-090-b.jpg',
          alt: 'Three neatly tied ribbon gift boxes of cookies sitting on a wooden kitchen counter',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'She ' },
              { text: 'has been baking', tone: 'a', arrow: 'process', align: 'right' },
              { text: ' all afternoon, and she ' },
              { text: 'has packed', tone: 'b', arrow: 'finished count', align: 'left' },
              { text: ' three gift boxes.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'has answered', tone: 'b', arrow: 'completed total', align: 'right' },
              { text: ' twenty client emails before lunch.' },
            ],
          },
        ],
        build: {
          caption: 'Same afternoon, two different spotlights',
          headers: [
            { label: 'Effort / how long', tone: 'a' },
            { label: 'Result / how many', tone: 'b' },
          ],
          rows: [
            [
              { text: "I've been writing emails all morning.", tone: 'a' },
              { text: "I've sent twelve emails.", tone: 'b' },
            ],
            [
              { text: "She's been visiting cafes in Kyoto.", tone: 'a' },
              { text: "She's visited four cafes today.", tone: 'b' },
            ],
            [
              { text: "We've been fixing the bike.", tone: 'a' },
              { text: "We've fixed the brakes!", tone: 'b' },
            ],
            [
              { text: "He's been reading that book.", tone: 'a' },
              { text: "He's read 80 pages.", tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Mina ' },
              { text: 'has visited', tone: 'b' },
              { text: ' six prefectures this year.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'have drunk', tone: 'b' },
              { text: ' three cups of barley tea today.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: 'have painted', tone: 'b' },
              { text: ' the whole living room white.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How many gift boxes ' },
              { text: 'have you packed', tone: 'b' },
              { text: ' so far?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I've " },
              { text: 'packed', tone: 'b' },
              { text: ' three boxes, and one tray is still cooling.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Keep knowing, loving, and owning out of -ing',
        explain:
          'Even with for or since, words like know, love, like, and have stay in have + third form.',
        heroes: [
          {
            parts: [
              { text: "I've " },
              { text: 'known', tone: 'b', arrow: 'no -ing with know', align: 'right' },
              { text: ' Sam for five years since our Osaka internship.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'has had', tone: 'b', arrow: 'owning stays plain', align: 'right' },
              { text: ' that yellow commuter bike since college.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never say "I\'ve been knowing him for five years" or "I\'ve been having this phone since 2023." Keep know, love, want, and have in have + third form.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'have loved', tone: 'b' },
              { text: ' this neighborhood ramen shop for years.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has wanted', tone: 'b' },
              { text: ' to hike Hokkaido since high school.' },
            ],
          },
          {
            parts: [
              { text: 'She ' },
              { text: 'has belonged', tone: 'b' },
              { text: ' to our running club since May.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How long ' },
              { text: 'have you known', tone: 'b' },
              { text: ' Taro?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I've " },
              { text: 'known', tone: 'b' },
              { text: ' him since our first week in Tokyo.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "have / has been + -ing" to spotlight ongoing effort or duration ("has been baking all afternoon").',
      'Use "have / has + third form" to show finished results or counts ("has packed three boxes").',
      'Keep state words like know, love, want, and have out of -ing ("I\'ve known Sam for five years").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Spot the ongoing process',
        instruction: 'Tap have/has been -ing when the line highlights effort or duration.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'You look sweaty!',
          before: 'I',
          options: ["'ve been running", "'ve run"],
          circled: "'ve been running",
          after: 'around the Imperial Palace.',
        },
        slashItems: [
          {
            id: '090-s1',
            speakerA: 'Why is the desk covered in sticky notes?',
            before: 'We',
            options: ['have been planning', 'have planned'],
            correct: 'have been planning',
            after: 'the Kyoto launch all morning.',
          },
          {
            id: '090-s2',
            speakerA: 'Are your hands tired?',
            before: 'Yeah, I',
            options: ['have been typing', 'have typed'],
            correct: 'have been typing',
            after: 'notes for three hours straight.',
          },
          {
            id: '090-s3',
            speakerA: 'Is Ren still in the kitchen?',
            before: 'Yes, he',
            options: ['has been simmering', 'has simmered'],
            correct: 'has been simmering',
            after: 'ramen broth since ten.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Process vs. finished count',
        instruction: 'Tap the form that fits the count or completed result.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Haruka has baked cookies all afternoon, and she',
          options: ['has packed', 'has been packing'],
          circled: 'has packed',
          after: 'three boxes already.',
        },
        slashItems: [
          {
            id: '090-s4',
            speakerA: 'How much progress did you make?',
            before: 'I',
            options: ['have replied to', 'have been replying to'],
            correct: 'have replied to',
            after: 'fifteen customer messages today.',
          },
          {
            id: '090-s5',
            speakerA: 'Did you enjoy Kyoto?',
            before: 'So much! We',
            options: ['have visited', 'have been visiting'],
            correct: 'have visited',
            after: 'five temples since yesterday.',
          },
          {
            id: '090-s6',
            speakerA: 'Is the bike ready for tomorrow?',
            before: 'All set! Ken',
            options: ['has replaced', 'has been replacing'],
            correct: 'has replaced',
            after: 'the flat tire.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Fix knowing and owning lines',
        instruction: 'Type have/has + third form (no -ing).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: 'know / Yuki',
          answer: 'have known Yuki',
          after: 'for six years.',
        },
        transformItems: [
          {
            id: '090-t1',
            before: 'Sora',
            cue: 'have / that camera',
            accepted: ['has had that camera', "'s had that camera"],
            displayAnswer: 'has had that camera',
            after: 'since 2021.',
          },
          {
            id: '090-t2',
            before: 'We',
            cue: 'know / the chef',
            accepted: ['have known the chef', "'ve known the chef"],
            displayAnswer: 'have known the chef',
            after: 'for a long time.',
          },
          {
            id: '090-t3',
            before: 'Maya',
            cue: 'love / matcha',
            accepted: ['has loved matcha', "'s loved matcha"],
            displayAnswer: 'has loved matcha',
            after: 'since her first trip to Uji.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '090-own',
      cue: 'Write one sentence contrasting effort (have been -ing) with a finished result (have + third form), OR one line with have known / have had.',
      example: "I've been cleaning my apartment all morning, and I've packed two boxes.",
      placeholder: "e.g. I've been studying all afternoon, and I've finished two chapters.",
      checkRule: {
        groups: [
          [
            "\\b(have|'ve|has|'s)\\s+been\\s+\\w+ing\\b",
            "\\b(have|'ve|has|'s)\\s+(known|had|loved|wanted|finished|packed|read|sent|made|written|visited|done)\\b",
          ],
        ],
        minWords: 5,
        hint: 'Use have/has been + -ing or have/has + third form (like known, had, finished, or packed).',
        success: 'Clean contrast! You chose the exact right spotlight.',
      },
    },
  },

  /* =====================================================================
   * 091. Things in general vs. one specific thing
   * ===================================================================== */
  {
    id: '091',
    number: 91,
    sectionId: 7,
    stage: 3,
    title: 'Things in general vs. one specific thing',
    subtitle:
      'Drop the for categories in general (Ramen is popular, I love convenience store onigiri).',
    patternPreview: 'no the vs. the',
    coverLeft: 'assets/grammar/ch-091-a.jpg',
    coverRight: 'assets/grammar/ch-091-b.jpg',
    searchTerms:
      '091 91 things in general vs. one specific thing no the vs. the 1. drop the for categories in general (ramen is popular, i love convenience store onigiri). 2. add the the moment you narrow down to a specific one (the salmon ',
    colorKey: {
      aLabel: 'In general (no the)',
      bLabel: 'Narrowed down (the)',
    },
    points: [
      {
        number: 1,
        title: 'Drop the for things in general',
        explain:
          'When you talk about a whole category in general, leave out the before plural or uncounted things.',
        image: {
          src: 'assets/grammar/ch-091-a.jpg',
          alt: 'Rows of colorful rice balls and snacks on a tidy Japanese convenience store shelf',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I love ' },
              { text: 'convenience store onigiri', tone: 'a', arrow: 'all in general', align: 'right' },
              { text: ', and ' },
              { text: 'ramen', tone: 'a', arrow: 'no the here', align: 'left', pos: 'top' },
              { text: ' is popular everywhere.' },
            ],
          },
          {
            parts: [
              { text: 'Japanese trains', tone: 'a', arrow: 'trains in general', align: 'right' },
              { text: ' are famous for arriving on time.' },
            ],
          },
        ],
        build: {
          caption: 'General category vs. specific item',
          headers: [
            { label: 'In general (no the)', tone: 'a' },
            { label: 'Specific one (with the)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Matcha tastes earthy.', tone: 'a' },
              { text: 'The matcha in this bowl is sweet.', tone: 'b' },
            ],
            [
              { text: 'I love stray cats.', tone: 'a' },
              { text: 'The cat by the bakery is friendly.', tone: 'b' },
            ],
            [
              { text: 'Convenience stores stay open late.', tone: 'a' },
              { text: 'The convenience store on our corner is busy.', tone: 'b' },
            ],
            [
              { text: 'Music helps me focus.', tone: 'a' },
              { text: 'The music in this cafe is relaxing.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why drop "the" for general categories? "The" points like a finger at one specific thing or group. When you mean ALL ramen or ALL trains everywhere, leave "the" off so the idea stays wide open.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Hana loves ' },
              { text: 'iced coffee', tone: 'a' },
              { text: ' even in winter.' },
            ],
          },
          {
            parts: [
              { text: 'Cherry blossoms', tone: 'a' },
              { text: ' usually bloom in late March.' },
            ],
          },
          {
            parts: [
              { text: 'Smartphones', tone: 'a' },
              { text: ' make train transfers much easier.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you like ' },
              { text: 'spicy food', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I love ' },
              { text: 'spicy ramen', tone: 'a' },
              { text: ' and ' },
              { text: 'hot curry', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Add the as soon as you narrow it down',
        explain:
          'Put the in front the moment you point to one exact shop, cup, or group we both know.',
        image: {
          src: 'assets/grammar/ch-091-b.jpg',
          alt: 'A hand picking one fresh salmon rice ball from a small neighborhood shop counter',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'I love ' },
              { text: 'onigiri', tone: 'a', arrow: 'in general', align: 'right' },
              { text: ', and ' },
              { text: 'the salmon one', tone: 'b', arrow: 'specific pick', align: 'left', pos: 'top' },
              { text: ' from this shop is the freshest.' },
            ],
          },
          {
            parts: [
              { text: 'Did you enjoy ' },
              { text: 'the music', tone: 'b', arrow: 'at that cafe', align: 'left' },
              { text: ' they played at the jazz cafe?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never add "the" to general likes ("I like cats," not "I like the cats"). And never drop "the" once you specify which one ("the coffee in this shop").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The trains', tone: 'b' },
              { text: ' on the Chuo Line were packed this morning.' },
            ],
          },
          {
            parts: [
              { text: 'Could you pass ' },
              { text: 'the soy sauce', tone: 'b' },
              { text: ' next to your plate?' },
            ],
          },
          {
            parts: [
              { text: 'The cherry blossoms', tone: 'b' },
              { text: ' along Meguro River look bright tonight.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How was ' },
              { text: 'the ramen', tone: 'b' },
              { text: ' at that new Shibuya spot?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'So good! ' },
              { text: 'The broth', tone: 'b' },
              { text: ' was rich without being heavy.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Leave out "the" when talking about a whole category in general ("Ramen is popular," "I love onigiri").',
      'Add "the" the moment you point to one specific thing we know ("the salmon one from this shop").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'General likes and facts',
        instruction: 'Tap the natural phrase with or without the.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'I usually drink',
          options: ['green tea', 'the green tea'],
          circled: 'green tea',
          after: 'after dinner.',
        },
        slashItems: [
          {
            id: '091-s1',
            speakerA: 'What do you like to do on weekends?',
            before: 'I love visiting',
            options: ['quiet cafes', 'the quiet cafes'],
            correct: 'quiet cafes',
            after: 'around Tokyo.',
          },
          {
            id: '091-s2',
            speakerA: 'Do you enjoy traveling by rail?',
            before: 'Yes,',
            options: ['bullet trains', 'the bullet trains'],
            correct: 'bullet trains',
            after: 'are super comfortable.',
          },
          {
            id: '091-s3',
            speakerA: 'Why did Yuki adopt Mochi?',
            before: 'She has always loved',
            options: ['cats', 'the cats'],
            correct: 'cats',
            after: 'since she was a kid.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Narrowed down to a specific one',
        instruction: 'Type the noun phrase with or without "the".',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Please pass me',
          cue: 'specific: salt on the table',
          answer: 'the salt',
          after: '.',
        },
        transformItems: [
          {
            id: '091-t1',
            before: 'Did you try',
            cue: 'specific: curry bread from this bakery',
            accepted: ['the curry bread'],
            displayAnswer: 'the curry bread',
            after: 'this morning?',
          },
          {
            id: '091-t2',
            before: 'Ken loves',
            cue: 'general: hot springs',
            accepted: ['hot springs'],
            displayAnswer: 'hot springs',
            after: 'in the winter.',
          },
          {
            id: '091-t3',
            before: 'Look at',
            cue: 'specific: cherry blossoms outside our window',
            accepted: ['the cherry blossoms'],
            displayAnswer: 'the cherry blossoms',
            after: 'today!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '091-own',
      cue: 'Write one sentence naming a food or thing you like in general (no the), plus one specific version with the.',
      example: 'I love iced coffee, and the iced coffee at our station cafe is amazing.',
      placeholder: 'e.g. I love ramen, and the miso ramen near my house is the best.',
      checkRule: {
        groups: [
          ['\\b(love|like|enjoy|eat|drink)\\b'],
          ['\\bthe\\s+[a-z]+\\b'],
        ],
        minWords: 6,
        hint: 'Name something you like in general, then narrow down to a specific one using "the".',
        success: 'Clean contrast! General stays open, and "the" zooms right in.',
      },
    },
  },

  /* =====================================================================
   * 092. Talking about two choices
   * ===================================================================== */
  {
    id: '092',
    number: 92,
    sectionId: 7,
    stage: 3,
    title: 'Talking about two choices',
    subtitle: 'Out of two: both (2), either (1 or the other), neither (0).',
    patternPreview: 'both, either, neither',
    coverLeft: 'assets/grammar/ch-092-a.jpg',
    coverRight: 'assets/grammar/ch-092-b.jpg',
    searchTerms:
      '092 92 talking about two choices both, either, neither 1. out of two: both (2), either (1 or the other), neither (0). 2. both of / either of / neither of + us / them / the (keep neither with a positive verb). 3. pai',
    colorKey: {
      aLabel: 'Two choices (both / either / neither)',
      bLabel: 'Paired match (and / or / nor)',
    },
    points: [
      {
        number: 1,
        title: 'Out of two: both (2), either (1), neither (0)',
        explain:
          'Use both for two together, either for one or the other, and neither for zero out of two.',
        image: {
          src: 'assets/grammar/ch-092-a.jpg',
          alt: 'Two trains standing side by side at a bright Tokyo platform headed to Yokohama',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Both', tone: 'a', arrow: '2 of 2, plural', align: 'right' },
              { text: ' trains stop at Yokohama, so ' },
              { text: 'either', tone: 'a', arrow: '1 or the other', align: 'left' },
              { text: ' train works.' },
            ],
          },
          {
            parts: [
              { text: 'Neither', tone: 'a', arrow: '0 of 2, singular', align: 'right' },
              { text: ' cafe is open at six in the morning.' },
            ],
          },
        ],
        build: {
          caption: 'Quick guide for two items',
          headers: [
            { label: 'Word', tone: 'a' },
            { label: 'How many' },
            { label: 'Example', tone: 'a' },
          ],
          rows: [
            [
              { text: 'both', tone: 'a' },
              { text: '2 out of 2' },
              { text: 'Both seats are free.', tone: 'a' },
            ],
            [
              { text: 'either', tone: 'a' },
              { text: 'this 1 or that 1' },
              { text: 'Either day works for me.', tone: 'a' },
            ],
            [
              { text: 'neither', tone: 'a' },
              { text: '0 out of 2' },
              { text: 'Neither road goes there.', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Keep "both," "either," and "neither" strictly for TWO choices. Once you have three or more options (like three cafes), switch to "all," "any," or "none" instead.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Both', tone: 'a' },
              { text: ' exits lead to Shibuya Crossing.' },
            ],
          },
          {
            parts: [
              { text: 'You can take ' },
              { text: 'either', tone: 'a' },
              { text: ' umbrella from the stand.' },
            ],
          },
          {
            parts: [
              { text: 'Neither', tone: 'a' },
              { text: ' locker fits my big suitcase.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should we take the local or the express?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Both', tone: 'a' },
              { text: ' trains stop at Kamakura, so ' },
              { text: 'either', tone: 'a' },
              { text: ' one is fine!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'both of, either of, neither of + us / them / the',
        explain:
          'Add of before us, you, them, or the/my + plural. Always keep neither with a positive verb.',
        image: {
          src: 'assets/grammar/ch-092-b.jpg',
          alt: 'Two friends laughing under a station roof during a sudden Tokyo rain shower without umbrellas',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Neither of us', tone: 'a', arrow: '0 of 2', align: 'right' },
              { text: ' ' },
              { text: 'brought', tone: 'b', arrow: 'positive verb', align: 'right', pos: 'top' },
              { text: ' an umbrella today!' },
            ],
          },
          {
            parts: [
              { text: 'Both of them', tone: 'a', arrow: '2 people', align: 'right' },
              { text: ' work near Tokyo Station.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never double-negate with neither! Neither already means "not one." Say "Neither of us went," never "Neither of us didn\'t go."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Do ' },
              { text: 'either of you', tone: 'a' },
              { text: ' have a spare phone charger?' },
            ],
          },
          {
            parts: [
              { text: 'Both of the', tone: 'a' },
              { text: ' matcha pastries sold out before noon.' },
            ],
          },
          {
            parts: [
              { text: 'Neither of the', tone: 'a' },
              { text: ' ticket machines takes 10,000-yen bills.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did Ken or Ren remember the bento boxes?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Oops, ' },
              { text: 'neither of them', tone: 'a' },
              { text: ' packed lunch today.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Matching pairs: both...and, either...or, neither...nor',
        explain:
          'Pair both with and, either with or, and neither with nor, keeping both sides the same shape.',
        heroes: [
          {
            parts: [
              { text: 'You can pay ' },
              { text: 'either', tone: 'a', arrow: 'option 1', align: 'right' },
              { text: ' with Suica ' },
              { text: 'or', tone: 'b', arrow: 'option 2', align: 'left' },
              { text: ' in cash.' },
            ],
          },
          {
            parts: [
              { text: 'That ryokan is ' },
              { text: 'both', tone: 'a', arrow: 'pair start', align: 'right' },
              { text: ' quiet ' },
              { text: 'and', tone: 'b', arrow: 'matching pair', align: 'left', pos: 'top' },
              { text: ' close to the station.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Neither', tone: 'a' },
              { text: ' Yuki ' },
              { text: 'nor', tone: 'b' },
              { text: ' Hana has been to Okinawa yet.' },
            ],
          },
          {
            parts: [
              { text: 'We can meet ' },
              { text: 'either', tone: 'a' },
              { text: ' on Saturday ' },
              { text: 'or', tone: 'b' },
              { text: ' on Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'Sam speaks ' },
              { text: 'both', tone: 'a' },
              { text: ' English ' },
              { text: 'and', tone: 'b' },
              { text: ' Japanese at work.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can I pay by card at this ramen vending machine?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yep! It takes ' },
              { text: 'both', tone: 'a' },
              { text: ' IC cards ' },
              { text: 'and', tone: 'b' },
              { text: ' cash.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'For two choices, use "both" (2), "either" (1 or the other), and "neither" (0).',
      'Add "of" before us, you, them, or the/my + plural, and keep "neither" with a positive verb.',
      'Match pairs cleanly: "both ... and," "either ... or," and "neither ... nor."',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick both, either, or neither',
        instruction: 'Tap the choice word that fits the meaning.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Which train goes to Yokohama?',
          before: '',
          options: ['Both', 'Neither'],
          circled: 'Both',
          after: 'trains stop there.',
        },
        slashItems: [
          {
            id: '092-s1',
            speakerA: 'Should we sit at the counter or by the window?',
            before: '',
            options: ['Either', 'Both', 'Neither'],
            correct: 'Either',
            after: 'spot is fine with me.',
          },
          {
            id: '092-s2',
            speakerA: 'Did you like the two ties?',
            before: 'Not really.',
            options: ['Neither', 'Either', 'Both'],
            correct: 'Neither',
            after: 'color matched my jacket.',
          },
          {
            id: '092-s3',
            speakerA: 'Are Ken and Aoi coming to dinner?',
            before: 'Yes,',
            options: ['both', 'either', 'neither'],
            correct: 'both',
            after: 'friends texted that they are on the way.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Using both of / either of / neither of',
        instruction: 'Type the right phrase with "of" and keep verbs positive after neither.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: '0 of 2 / us / brought a coat',
          answer: 'Neither of us brought a coat',
          after: '.',
        },
        transformItems: [
          {
            id: '092-t1',
            before: '',
            cue: '2 of 2 / them / live in Kyoto',
            accepted: ['Both of them live in Kyoto'],
            displayAnswer: 'Both of them live in Kyoto',
            after: '.',
          },
          {
            id: '092-t2',
            before: '',
            cue: '0 of 2 / us / knew the shortcut',
            accepted: ['Neither of us knew the shortcut'],
            displayAnswer: 'Neither of us knew the shortcut',
            after: '.',
          },
          {
            id: '092-t3',
            before: 'Do',
            cue: '1 of 2 / you / want iced tea',
            accepted: ['either of you want iced tea'],
            displayAnswer: 'either of you want iced tea',
            after: '?',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Complete the matching pair',
        instruction: 'Tap the partner word that matches both, either, or neither.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'You can pay either with Suica',
          options: ['or', 'and'],
          circled: 'or',
          after: 'in cash.',
        },
        slashItems: [
          {
            id: '092-s4',
            speakerA: 'What did you think of the hostel?',
            before: 'It was both clean',
            options: ['and', 'or', 'nor'],
            correct: 'and',
            after: 'close to Kyoto Station.',
          },
          {
            id: '092-s5',
            speakerA: 'Who has the spare key?',
            before: 'Neither Ren',
            options: ['nor', 'or', 'and'],
            correct: 'nor',
            after: 'Mina brought it today.',
          },
          {
            id: '092-s6',
            speakerA: 'Where should we grab lunch?',
            before: 'We can try either the soba place',
            options: ['or', 'nor', 'and'],
            correct: 'or',
            after: 'the curry shop.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '092-own',
      cue: 'Write one sentence about two places, foods, or options using both, either, or neither.',
      example: 'We can go to either Kyoto or Nara on Saturday, and both cities have great tea shops.',
      placeholder: 'e.g. Neither of us brought an umbrella, so we bought one at the station.',
      checkRule: {
        groups: [
          ['\\b(both|either|neither)\\b'],
        ],
        minWords: 5,
        hint: 'Use both, either, or neither to talk about two options.',
        success: 'Clean pairing! Remember to keep verbs positive right after neither.',
      },
    },
  },

  /* =====================================================================
   * 093. One more or the rest
   * ===================================================================== */
  {
    id: '093',
    number: 93,
    sectionId: 7,
    stage: 3,
    title: 'One more or the rest',
    subtitle: 'another = one extra or different single item (another table).',
    patternPreview: 'another, other, the other, others',
    coverLeft: 'assets/grammar/ch-093-a.jpg',
    coverRight: 'assets/grammar/ch-093-b.jpg',
    searchTerms:
      '093 93 one more or the rest another, other, the other, others 1. another = one extra or different single item (another table). 2. other + plural (other cafes) vs. the other (the remaining specific one/ones) vs. standalone ',
    colorKey: {
      aLabel: 'One extra / different (another)',
      bLabel: 'More or the remaining ones (other / the other / others)',
    },
    points: [
      {
        number: 1,
        title: 'another = one extra or one different item',
        explain:
          'Think of another as an + other. Use it before ONE singular thing or alone for one more.',
        image: {
          src: 'assets/grammar/ch-093-a.jpg',
          alt: 'A smiling barista serving a fresh second cup of iced matcha at a bright cafe counter',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "This seat is taken, so let's try " },
              { text: 'another', tone: 'a', arrow: 'one different', align: 'left' },
              { text: ' table.' },
            ],
          },
          {
            parts: [
              { text: 'That rice ball was delicious! Could I get ' },
              { text: 'another one', tone: 'a', arrow: 'one extra', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Remember "another" is literally "an + other" glued together. Because "an" means ONE, use "another" with one single thing ("another table") or one single chunk of time ("another three minutes").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The next Yamanote train comes in ' },
              { text: 'another', tone: 'a' },
              { text: ' three minutes.' },
            ],
          },
          {
            parts: [
              { text: "Let's pick " },
              { text: 'another', tone: 'a' },
              { text: ' day if it rains on Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ordered ' },
              { text: 'another', tone: 'a' },
              { text: ' iced latte for the walk back.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Would you like ' },
              { text: 'another', tone: 'a' },
              { text: ' cup of roasted tea?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, please! Just one more.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'other, the other, and standalone others',
        explain:
          'Use other before plurals, the other for the remaining specific one or ones, and others alone.',
        image: {
          src: 'assets/grammar/ch-093-b.jpg',
          alt: 'Friends looking across a cozy Tokyo cafe toward two empty tables near the window',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "Let's wait for " },
              { text: 'the other ones', tone: 'b', arrow: 'the remaining seats', align: 'right' },
              { text: ' to open, or check ' },
              { text: 'other cafes', tone: 'b', arrow: 'other + plural', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Some commuters nap on the train, while ' },
              { text: 'others', tone: 'b', arrow: 'stands alone', align: 'left' },
              { text: ' read manga.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the exact form of other',
          headers: [
            { label: 'Form', tone: 'a' },
            { label: 'Follows with' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'another', tone: 'a' },
              { text: '1 singular thing' },
              { text: 'try another table', tone: 'b' },
            ],
            [
              { text: 'other', tone: 'a' },
              { text: 'plural things' },
              { text: 'visit other cafes', tone: 'b' },
            ],
            [
              { text: 'the other', tone: 'a' },
              { text: 'remaining specific 1 or 2+' },
              { text: 'the other shoe / the other seats', tone: 'b' },
            ],
            [
              { text: 'others', tone: 'a' },
              { text: 'nothing (alone!)' },
              { text: 'Some left; others stayed.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never say "another tables" (use "other tables") or "others people" (use "other people" or standalone "others").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I found one glove in my bag, but where is ' },
              { text: 'the other', tone: 'b' },
              { text: ' one?' },
            ],
          },
          {
            parts: [
              { text: 'Do you know any ' },
              { text: 'other', tone: 'b' },
              { text: ' quiet parks near Shinjuku?' },
            ],
          },
          {
            parts: [
              { text: 'Two ramen shops were closed, so we checked ' },
              { text: 'the others', tone: 'b' },
              { text: ' down the alley.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are any ' },
              { text: 'other', tone: 'b' },
              { text: ' coworkers joining us?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ken is coming now, and ' },
              { text: 'the others', tone: 'b' },
              { text: ' will meet us at seven.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "another" (an + other) for one extra or different single item ("another table," "another one").',
      'Use "other" before plurals ("other cafes"), "the other" for the rest, and "others" on its own.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'One more or one different: another',
        instruction: 'Tap another or other to match singular vs. plural.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'This table is a bit tight.',
          before: "Let's move to",
          options: ['another', 'other'],
          circled: 'another',
          after: 'table by the window.',
        },
        slashItems: [
          {
            id: '093-s1',
            speakerA: 'Finished your iced coffee already?',
            before: 'Yeah, I might grab',
            options: ['another', 'other', 'others'],
            correct: 'another',
            after: 'cup before the meeting.',
          },
          {
            id: '093-s2',
            speakerA: 'Why did we miss the express?',
            before: 'No worries, there is',
            options: ['another', 'other', 'others'],
            correct: 'another',
            after: 'train in six minutes.',
          },
          {
            id: '093-s3',
            speakerA: 'Is there only one entrance to the museum?',
            before: 'No, there are two',
            options: ['other', 'another', 'others'],
            correct: 'other',
            after: 'gates on the north side.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'other, the other, or others',
        instruction: 'Type another, other, the other, or others to complete each line.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I found one chopstick, but where is',
          cue: 'the remaining 1 of 2',
          answer: 'the other',
          after: 'one?',
        },
        transformItems: [
          {
            id: '093-t1',
            before: 'Some people love spicy miso ramen, while',
            cue: 'standalone plural',
            accepted: ['others'],
            displayAnswer: 'others',
            after: 'prefer light shio broth.',
          },
          {
            id: '093-t2',
            before: 'Did you visit any',
            cue: 'before plural "cities"',
            accepted: ['other'],
            displayAnswer: 'other',
            after: 'cities besides Kyoto?',
          },
          {
            id: '093-t3',
            before: 'One exit goes to the mall, and',
            cue: 'remaining specific 1',
            accepted: ['the other'],
            displayAnswer: 'the other',
            after: 'exit goes to the park.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '093-own',
      cue: 'Write one sentence using another, other, the other, or others about cafes, trains, or friends.',
      example: "This bakery is full, so let's try another cafe or check other shops nearby.",
      placeholder: 'e.g. Some friends ordered ramen, while others ordered gyoza.',
      checkRule: {
        groups: [
          ['\\b(another|the other|others|other)\\b'],
        ],
        minWords: 5,
        hint: 'Include another, other, the other, or others in your sentence.',
        success: 'Nice choice! Keeping singular and plural clean makes this effortless.',
      },
    },
  },

  /* =====================================================================
   * 094. Actions coming back to yourself
   * ===================================================================== */
  {
    id: '094',
    number: 94,
    sectionId: 7,
    stage: 3,
    title: 'Actions coming back to yourself',
    subtitle: 'Use -self / -selves when doer and receiver are the same person (burned himself).',
    patternPreview: 'myself to themselves',
    coverLeft: 'assets/grammar/ch-094-a.jpg',
    coverRight: 'assets/grammar/ch-094-b.jpg',
    searchTerms:
      '094 94 actions coming back to yourself myself to themselves 1. use -self / -selves when doer and receiver are the same person (burned himself). 2. singular yourself vs. plural yourselves, plus ourselves / themselves. 3. ',
    colorKey: {
      aLabel: 'Doer',
      bLabel: 'Same person (-self / -selves)',
    },
    points: [
      {
        number: 1,
        title: 'Same doer and receiver: -self',
        explain:
          'When the action comes right back to the same person, end with -self instead of me, him, or her.',
        image: {
          src: 'assets/grammar/ch-094-a.jpg',
          alt: 'A friend warning another diner beside a steaming stone ramen bowl in a Tokyo shop',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "Watch out, that stone bowl is hot, so don't burn " },
              { text: 'yourself', tone: 'b', arrow: 'comes back to you', align: 'left' },
              { text: '!' },
            ],
          },
          {
            parts: [
              { text: 'Ken', tone: 'a', arrow: 'doer', align: 'right' },
              { text: ' taught ' },
              { text: 'himself', tone: 'b', arrow: 'same person', align: 'right', pos: 'top' },
              { text: ' how to make crisp gyoza.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Only add -self when the action truly loops back to you ("burned yourself"). Skip -self with everyday body or feeling verbs: say "relax," "feel tired," and "shower" (never "relax yourself").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I', tone: 'a' },
              { text: ' accidentally locked ' },
              { text: 'myself', tone: 'b' },
              { text: ' out of my apartment.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki', tone: 'a' },
              { text: ' introduced ' },
              { text: 'herself', tone: 'b' },
              { text: ' to the new Seattle team.' },
            ],
          },
          {
            parts: [
              { text: 'The ticket gate', tone: 'a' },
              { text: ' resets ' },
              { text: 'itself', tone: 'b' },
              { text: ' after two seconds.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Ouch! Is that iron skillet hot?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, be careful not to burn ' },
              { text: 'yourself', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Plurals: yourselves, ourselves, themselves',
        explain:
          'Switch -self to -selves for more than one person. Use yourself for one person, yourselves for a group.',
        image: {
          src: 'assets/grammar/ch-094-b.jpg',
          alt: 'A cheerful group of friends pouring tea and sharing snacks at an apartment table',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Everyone, make ' },
              { text: 'yourselves', tone: 'b', arrow: '2+ people', align: 'right' },
              { text: ' at home while we heat the tea!' },
            ],
          },
          {
            parts: [
              { text: 'We', tone: 'a', arrow: 'group doer', align: 'right' },
              { text: ' took a photo of ' },
              { text: 'ourselves', tone: 'b', arrow: '-selves plural', align: 'left' },
              { text: ' under the blossoms.' },
            ],
          },
        ],
        build: {
          caption: 'Full set of -self and -selves words',
          headers: [
            { label: 'One person (-self)', tone: 'a' },
            { label: 'Two or more (-selves)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'I -> myself', tone: 'a' },
              { text: 'we -> ourselves', tone: 'b' },
            ],
            [
              { text: 'you (1) -> yourself', tone: 'a' },
              { text: 'you (2+) -> yourselves', tone: 'b' },
            ],
            [
              { text: 'he -> himself', tone: 'a' },
              { text: 'they -> themselves', tone: 'b' },
            ],
            [
              { text: 'she / it -> herself / itself', tone: 'a' },
              { text: 'never hisself / theirselves!', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never say "hisself" or "theirselves." Also notice: "They talked to themselves" (each to self) vs. "They talked to each other" (back and forth).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The hikers', tone: 'a' },
              { text: ' packed snacks for ' },
              { text: 'themselves', tone: 'b' },
              { text: ' before Mount Takao.' },
            ],
          },
          {
            parts: [
              { text: 'We', tone: 'a' },
              { text: ' gave ' },
              { text: 'ourselves', tone: 'b' },
              { text: ' an extra hour at Haneda Airport.' },
            ],
          },
          {
            parts: [
              { text: 'Ken and Maya smiled at ' },
              { text: 'each other', tone: 'b' },
              { text: ' when the train arrived.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Welcome in, everyone! Please help ' },
              { text: 'yourselves', tone: 'b' },
              { text: ' to snacks.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Thanks, Aoi! Those rice crackers look great.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Warm everyday chunks: enjoy yourself, help yourself',
        explain:
          'English uses -self in friendly everyday phrases like enjoy yourself, help yourself, and take care of yourself.',
        heroes: [
          {
            parts: [
              { text: 'Help ' },
              { text: 'yourself', tone: 'b', arrow: 'feel free to take', align: 'right' },
              { text: ' to barley tea, and enjoy ' },
              { text: 'yourself', tone: 'b', arrow: 'have fun', align: 'left' },
              { text: ' in Kyoto!' },
            ],
          },
          {
            parts: [
              { text: 'Please take care of ' },
              { text: 'yourself', tone: 'b', arrow: 'warm goodbye', align: 'left' },
              { text: ' during the rainy season.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Did you ' },
              { text: 'enjoy yourself', tone: 'b' },
              { text: ' at the fireworks festival?' },
            ],
          },
          {
            parts: [
              { text: 'Feel free to ' },
              { text: 'help yourself', tone: 'b' },
              { text: ' to extra napkins.' },
            ],
          },
          {
            parts: [
              { text: 'Come in and ' },
              { text: 'make yourself', tone: 'b' },
              { text: ' comfortable.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: "I'm heading to Hokkaido tomorrow morning!" },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Awesome! ' },
              { text: 'Enjoy yourself', tone: 'b' },
              { text: ' and eat lots of soup curry.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use -self when the doer and receiver are the same person ("don\'t burn yourself," "taught himself").',
      'Switch to -selves for groups ("make yourselves at home," "took a photo of ourselves").',
      'Use friendly everyday chunks like "enjoy yourself," "help yourself," and "take care of yourself."',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Match the right -self word',
        instruction: 'Tap the -self word that matches the doer.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Be careful with that hot ramen bowl, or you will burn',
          options: ['yourself', 'you'],
          circled: 'yourself',
          after: '.',
        },
        slashItems: [
          {
            id: '094-s1',
            speakerA: 'Who taught Ren to edit videos?',
            before: 'Nobody! He taught',
            options: ['himself', 'hisself', 'him'],
            correct: 'himself',
            after: 'on weekends.',
          },
          {
            id: '094-s2',
            speakerA: 'Why are you standing in the hallway?',
            before: 'I accidentally locked',
            options: ['myself', 'me', 'my self'],
            correct: 'myself',
            after: 'out without my key.',
          },
          {
            id: '094-s3',
            speakerA: 'How did Mina know the new manager?',
            before: 'She walked over and introduced',
            options: ['herself', 'her', 'himself'],
            correct: 'herself',
            after: 'before the meeting.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Plural -selves or each other',
        instruction: 'Type ourselves, yourselves, themselves, or each other.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Welcome, everyone! Make',
          cue: 'you (group)',
          answer: 'yourselves',
          after: 'at home.',
        },
        transformItems: [
          {
            id: '094-t1',
            before: 'We gave',
            cue: 'we',
            accepted: ['ourselves'],
            displayAnswer: 'ourselves',
            after: 'plenty of time to catch the Shinkansen.',
          },
          {
            id: '094-t2',
            before: 'The kids bought snacks for',
            cue: 'they',
            accepted: ['themselves'],
            displayAnswer: 'themselves',
            after: 'at the convenience store.',
          },
          {
            id: '094-t3',
            before: 'Yuki and Hana always text',
            cue: 'back and forth',
            accepted: ['each other'],
            displayAnswer: 'each other',
            after: 'on the morning train.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Friendly -self phrases',
        instruction: 'Tap the natural everyday chunk.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The tea pot is right here, so please',
          options: ['help yourself', 'help you'],
          circled: 'help yourself',
          after: '.',
        },
        slashItems: [
          {
            id: '094-s4',
            speakerA: 'We are leaving for Okinawa tonight!',
            before: 'Have a great trip and',
            options: ['enjoy yourselves', 'enjoy you', 'enjoy themselves'],
            correct: 'enjoy yourselves',
            after: '!',
          },
          {
            id: '094-s5',
            speakerA: 'Thanks for inviting me over, Taro.',
            before: 'Come on in and',
            options: ['make yourself', 'make you', 'do yourself'],
            correct: 'make yourself',
            after: 'comfortable.',
          },
          {
            id: '094-s6',
            speakerA: 'I have a slight cold this week.',
            before: 'Drink warm soup and',
            options: ['take care of yourself', 'take care yourself', 'care of you'],
            correct: 'take care of yourself',
            after: '!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '094-own',
      cue: 'Write one sentence using myself, yourself, himself, herself, ourselves, or themselves.',
      example: 'I taught myself how to make iced matcha lattes at home.',
      placeholder: 'e.g. We enjoyed ourselves at the night market in Osaka.',
      checkRule: {
        groups: [
          ['\\b(myself|yourself|yourselves|himself|herself|itself|ourselves|themselves)\\b'],
        ],
        minWords: 4,
        hint: 'Use a -self or -selves word like myself, yourself, ourselves, or themselves.',
        success: 'Smooth! Saying chunks like "enjoy yourself" aloud makes them feel natural.',
      },
    },
  },

  /* =====================================================================
   * 095. What a tool is for vs. why you did something
   * ===================================================================== */
  {
    id: '095',
    number: 95,
    sectionId: 7,
    stage: 3,
    title: 'What a tool is for vs. why you did something',
    subtitle:
      'General purpose of a tool: for + -ing OR to + verb (use this thermos for keeping tea hot).',
    patternPreview: 'for -ing vs. to + verb',
    coverLeft: 'assets/grammar/ch-095-a.jpg',
    coverRight: 'assets/grammar/ch-095-b.jpg',
    searchTerms:
      '095 95 what a tool is for vs. why you did something for -ing vs. to + verb 1. general purpose of a tool: for + -ing or to + verb (use this thermos for keeping tea hot). 2. reason for one specific action: only to + verb (stopped by to f',
    colorKey: {
      aLabel: 'Tool job (for + -ing)',
      bLabel: 'Goal of an action (to + plain verb)',
    },
    points: [
      {
        number: 1,
        title: 'What a tool is for: for + -ing (or to + verb)',
        explain:
          'To say what an object or app is made to do in general, use for + -ing (or to + plain verb).',
        image: {
          src: 'assets/grammar/ch-095-a.jpg',
          alt: 'A sleek stainless steel thermos pouring steaming green tea on a wooden desk',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I use this thermos ' },
              { text: 'for keeping', tone: 'a', arrow: 'tool purpose', align: 'left' },
              { text: ' green tea hot all day.' },
            ],
          },
          {
            parts: [
              { text: 'This green machine is ' },
              { text: 'for buying', tone: 'a', arrow: 'general job', align: 'left' },
              { text: ' Shinkansen seats.' },
            ],
          },
        ],
        build: {
          caption: 'Tool job vs. one-time human goal',
          headers: [
            { label: 'Job of a tool / app', tone: 'a' },
            { label: 'Why a person did something', tone: 'b' },
          ],
          rows: [
            [
              { text: 'a thermos for keeping tea hot', tone: 'a' },
              { text: 'stopped by to fill it up', tone: 'b' },
            ],
            [
              { text: 'an app for checking train delays', tone: 'a' },
              { text: 'opened the app to check the time', tone: 'b' },
            ],
            [
              { text: 'a card for tapping at the gate', tone: 'a' },
              { text: 'went to the machine to recharge it', tone: 'b' },
            ],
            [
              { text: 'a knife for slicing veggies', tone: 'a' },
              { text: 'walked to the store to buy carrots', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'This little pocket is ' },
              { text: 'for holding', tone: 'a' },
              { text: ' my Suica card.' },
            ],
          },
          {
            parts: [
              { text: 'We use this chat room ' },
              { text: 'for sharing', tone: 'a' },
              { text: ' quick lunch spots.' },
            ],
          },
          {
            parts: [
              { text: 'You can also use this bottle ' },
              { text: 'to carry', tone: 'b' },
              { text: ' cold barley tea.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What is that small metal brush ' },
              { text: 'for', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "It's " },
              { text: 'for cleaning', tone: 'a' },
              { text: ' reusable straws.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Why you did something: ONLY to + plain verb',
        explain:
          'When you explain why a person did a specific action, always use to + plain verb, never for + -ing.',
        image: {
          src: 'assets/grammar/ch-095-b.jpg',
          alt: 'A commuter stopping at a sunny Tokyo station cafe counter to refill a thermos',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'I stopped by the station cafe ' },
              { text: 'to fill', tone: 'b', arrow: 'specific goal', align: 'left' },
              { text: ' my thermos up.' },
            ],
          },
          {
            parts: [
              { text: 'Sora went to Shibuya ' },
              { text: 'to buy', tone: 'b', arrow: 'never for buying', align: 'left' },
              { text: ' new running shoes.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never say "went to Shibuya for buying shoes." Use "for" + a thing ("for shoes") or a tool\'s general job ("for keeping tea hot"), but ALWAYS use "to + plain verb" for a person\'s goal ("to buy shoes").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken called the ryokan ' },
              { text: 'to confirm', tone: 'b' },
              { text: ' our check-in time.' },
            ],
          },
          {
            parts: [
              { text: 'We woke up at five ' },
              { text: 'to see', tone: 'b' },
              { text: ' the sunrise over Mount Fuji.' },
            ],
          },
          {
            parts: [
              { text: 'Mina stayed late ' },
              { text: 'to finish', tone: 'b' },
              { text: ' the client slides.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did you run back to the convenience store?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I went back ' },
              { text: 'to grab', tone: 'b' },
              { text: ' a clear umbrella!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Describe what a tool or app is made for with "for + -ing" ("for keeping green tea hot").',
      'Explain why a person did something with "to + plain verb" only ("went to Shibuya to buy shoes").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'What a tool or app is for',
        instruction: 'Tap the natural form after "for".',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'What is this insulated mug for?',
          before: 'I use it',
          options: ['for keeping', 'for keep'],
          circled: 'for keeping',
          after: 'coffee warm on the train.',
        },
        slashItems: [
          {
            id: '095-s1',
            speakerA: 'What is that green app on your phone?',
            before: 'It is great',
            options: ['for checking', 'for check', 'to checking'],
            correct: 'for checking',
            after: 'Yamanote Line delays.',
          },
          {
            id: '095-s2',
            speakerA: 'Why do you carry that folding bag?',
            before: 'I keep it',
            options: ['for carrying', 'for carry', 'to carrying'],
            correct: 'for carrying',
            after: 'groceries home from the supermarket.',
          },
          {
            id: '095-s3',
            speakerA: 'What is this small brush for?',
            before: 'It is',
            options: ['for dusting', 'for dust', 'to dusting'],
            correct: 'for dusting',
            after: 'my laptop keyboard.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Why someone did an action',
        instruction: "Type to + plain verb to show each person's goal.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I stopped by the cafe',
          cue: 'fill up my thermos',
          answer: 'to fill up my thermos',
          after: '.',
        },
        transformItems: [
          {
            id: '095-t1',
            before: 'Aoi went to Ginza',
            cue: 'buy a birthday gift',
            accepted: ['to buy a birthday gift'],
            displayAnswer: 'to buy a birthday gift',
            after: '.',
          },
          {
            id: '095-t2',
            before: 'Ken called the restaurant',
            cue: 'book a table for four',
            accepted: ['to book a table for four'],
            displayAnswer: 'to book a table for four',
            after: '.',
          },
          {
            id: '095-t3',
            before: 'We took the early Shinkansen',
            cue: 'arrive before lunch',
            accepted: ['to arrive before lunch'],
            displayAnswer: 'to arrive before lunch',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '095-own',
      cue: 'Write one sentence saying what a tool is for (for + -ing) OR why you went somewhere (to + plain verb).',
      example: 'I went to the station bookstore to buy a notebook for writing travel notes.',
      placeholder: 'e.g. I stopped by the convenience store to grab iced tea.',
      checkRule: {
        groups: [
          ['\\b(for\\s+\\w+ing|to\\s+[a-z]+)\\b'],
        ],
        minWords: 5,
        hint: 'Use "for + -ing" for a tool\'s job or "to + plain verb" for why you did something.',
        success: 'Clear purpose! Remembering "to + verb" for personal goals fixes a super common slip.',
      },
    },
  },

  /* =====================================================================
   * 096. Too much or just enough to do something
   * ===================================================================== */
  {
    id: '096',
    number: 96,
    sectionId: 7,
    stage: 3,
    title: 'Too much or just enough to do something',
    subtitle: 'too + description (+ for + person) + to + action (too hot for me to drink).',
    patternPreview: 'too ... to, enough ... to',
    coverLeft: 'assets/grammar/ch-096-a.jpg',
    coverRight: 'assets/grammar/ch-096-b.jpg',
    searchTerms:
      '096 96 too much or just enough to do something too ... to, enough ... to 1. too + description (+ for + person) + to + action (too hot for me to drink). 2. description + enough + to + action (warm enough to eat outside).',
    colorKey: {
      aLabel: 'Too much problem (too ... to)',
      bLabel: 'Just right (enough ... to)',
    },
    points: [
      {
        number: 1,
        title: 'too + description (+ for person) + to + action',
        explain:
          'Put too before a describing word, then to + plain verb, to show a limit stops the action.',
        image: {
          src: 'assets/grammar/ch-096-a.jpg',
          alt: 'Steam rising off a fresh hot matcha latte cup on a wooden cafe table in Tokyo',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The matcha latte was ' },
              { text: 'too hot', tone: 'a', arrow: 'over the limit', align: 'left' },
              { text: ' for me ' },
              { text: 'to drink', tone: 'a', arrow: 'blocked action', align: 'left' },
              { text: ' right away.' },
            ],
          },
          {
            parts: [
              { text: 'That suitcase is ' },
              { text: 'too heavy', tone: 'a', arrow: 'too + word', align: 'left' },
              { text: ' to lift onto the Shinkansen rack.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Watch "too" vs. "very"! "Very hot" just means high heat, while "too hot" ALWAYS means a problem that stops you ("too hot to drink"). Never say "too delicious" when you mean "really delicious."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The morning train was ' },
              { text: 'too crowded', tone: 'a' },
              { text: ' ' },
              { text: 'to open', tone: 'a' },
              { text: ' my book.' },
            ],
          },
          {
            parts: [
              { text: 'The sign was ' },
              { text: 'too small', tone: 'a' },
              { text: ' for Ken ' },
              { text: 'to read', tone: 'a' },
              { text: ' from the back.' },
            ],
          },
          {
            parts: [
              { text: 'It was ' },
              { text: 'too windy', tone: 'a' },
              { text: ' ' },
              { text: 'to ride', tone: 'a' },
              { text: ' bikes along the coast.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How is the freshly steamed nikuman?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Still ' },
              { text: 'too hot', tone: 'a' },
              { text: ' ' },
              { text: 'to bite', tone: 'a' },
              { text: ' into! Give it a minute.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'description + enough + to + action',
        explain:
          'Put enough AFTER the describing word, then to + plain verb, to say something meets the level.',
        image: {
          src: 'assets/grammar/ch-096-b.jpg',
          alt: 'Friends enjoying iced drinks and bento boxes on a sunny bench in Yoyogi Park',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "It's " },
              { text: 'warm enough', tone: 'b', arrow: 'word + enough', align: 'right' },
              { text: ' ' },
              { text: 'to sit', tone: 'b', arrow: 'possible action', align: 'left', pos: 'top' },
              { text: ' outside in Yoyogi Park.' },
            ],
          },
          {
            parts: [
              { text: 'We walked ' },
              { text: 'fast enough', tone: 'b', arrow: 'after fast', align: 'right' },
              { text: ' ' },
              { text: 'to catch', tone: 'b', arrow: 'to + verb', align: 'left', pos: 'top' },
              { text: ' the 8:05 express.' },
            ],
          },
        ],
        build: {
          caption: 'Watch where too and enough sit',
          headers: [
            { label: 'Blocked (too BEFORE)', tone: 'a' },
            { label: 'Ready (enough AFTER)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'too hot to drink', tone: 'a' },
              { text: 'cool enough to drink', tone: 'b' },
            ],
            [
              { text: 'too far to walk', tone: 'a' },
              { text: 'close enough to walk', tone: 'b' },
            ],
            [
              { text: 'too late to order', tone: 'a' },
              { text: 'early enough to order', tone: 'b' },
            ],
            [
              { text: 'too loud for us to talk', tone: 'a' },
              { text: 'quiet enough for us to talk', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Always put "enough" AFTER describing words and how-words ("warm enough to sit," "fast enough"), never "enough warm." Before a thing, put it first ("enough time").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'This ryokan room is ' },
              { text: 'big enough', tone: 'b' },
              { text: ' for four people ' },
              { text: 'to share', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The alley cafe is ' },
              { text: 'quiet enough', tone: 'b' },
              { text: ' ' },
              { text: 'to take', tone: 'b' },
              { text: ' a quick phone call.' },
            ],
          },
          {
            parts: [
              { text: 'My bag is not ' },
              { text: 'wide enough', tone: 'b' },
              { text: ' ' },
              { text: 'to hold', tone: 'b' },
              { text: ' a laptop.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is the weather ' },
              { text: 'nice enough', tone: 'b' },
              { text: ' ' },
              { text: 'to eat', tone: 'b' },
              { text: ' on the balcony?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Definitely! It feels ' },
              { text: 'warm enough', tone: 'b' },
              { text: ' even without jackets.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "too + description + to + action" when a limit stops you ("too hot for me to drink").',
      'Put "enough" AFTER the describing word ("warm enough to sit," "fast enough to catch").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Blocked by a limit: too ... to',
        instruction: 'Tap the clean too ... to pattern.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are you blowing on your ramen?',
          before: 'The broth is',
          options: ['too hot to eat', 'hot too to eat'],
          circled: 'too hot to eat',
          after: 'yet.',
        },
        slashItems: [
          {
            id: '096-s1',
            speakerA: 'Did you grab a seat on the Chuo Line?',
            before: 'No way, it was',
            options: ['too packed to move', 'packed too to move', 'enough packed to move'],
            correct: 'too packed to move',
            after: '.',
          },
          {
            id: '096-s2',
            speakerA: 'Can Hana reach the top shelf?',
            before: 'That box is',
            options: ['too high for her to reach', 'high too for her reach', 'too high to she reach'],
            correct: 'too high for her to reach',
            after: '.',
          },
          {
            id: '096-s3',
            speakerA: 'Should we walk from Kyoto Station to Arashiyama?',
            before: 'That is',
            options: ['too far to walk', 'too far for walking', 'far too to walk'],
            correct: 'too far to walk',
            after: 'in this heat.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build word + enough + to',
        instruction: 'Combine the cues into word + enough + to + action.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Today is',
          cue: 'warm / eat outside',
          answer: 'warm enough to eat outside',
          after: '.',
        },
        transformItems: [
          {
            id: '096-t1',
            before: 'The station is',
            cue: 'close / walk there',
            accepted: ['close enough to walk there'],
            displayAnswer: 'close enough to walk there',
            after: '.',
          },
          {
            id: '096-t2',
            before: 'We arrived',
            cue: 'early / get counter seats',
            accepted: ['early enough to get counter seats'],
            displayAnswer: 'early enough to get counter seats',
            after: '.',
          },
          {
            id: '096-t3',
            before: 'Is your phone battery',
            cue: 'full / last until evening',
            accepted: ['full enough to last until evening'],
            displayAnswer: 'full enough to last until evening',
            after: '?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '096-own',
      cue: 'Write one sentence about food, weather, or a trip using too ... to OR ... enough to.',
      example: 'My iced tea was cold enough to wake me up, but the bread was too hot to cut.',
      placeholder: 'e.g. This soup is too hot to drink right now.',
      checkRule: {
        groups: [
          ['\\b(too\\s+[a-z]+(\\s+for\\s+\\w+)?\\s+to\\s+[a-z]+|[a-z]+\\s+enough(\\s+for\\s+\\w+)?\\s+to\\s+[a-z]+)\\b'],
        ],
        minWords: 5,
        hint: 'Use "too + word + to + verb" or "word + enough + to + verb".',
        success: 'Nice balance! You nailed the exact word order for too and enough.',
      },
    },
  },

  /* =====================================================================
   * 097. Actions followed by -ing vs. to
   * ===================================================================== */
  {
    id: '097',
    number: 97,
    sectionId: 7,
    stage: 3,
    title: 'Actions followed by -ing vs. to',
    subtitle: "Feeling verbs take -ing (enjoy, feel like, can't stand, look forward to).",
    patternPreview: 'enjoy -ing vs. plan to',
    coverLeft: 'assets/grammar/ch-097-a.jpg',
    coverRight: 'assets/grammar/ch-097-b.jpg',
    searchTerms:
      "097 97 actions followed by -ing vs. to enjoy -ing vs. plan to 1. feeling verbs take -ing (enjoy, feel like, can't stand, look forward to). 2. plan, wish, and promise verbs take to + plain word (plan, hope, promise, decide)",
    colorKey: {
      aLabel: 'Followed by -ing',
      bLabel: 'Followed by to + plain verb',
    },
    points: [
      {
        number: 1,
        title: 'Feeling and reaction verbs take -ing',
        explain:
          'Verbs like enjoy, feel like, mind, avoid, can\'t stand, and look forward to always take -ing.',
        image: {
          src: 'assets/grammar/ch-097-a.jpg',
          alt: 'Friends smiling while walking toward a glowing neighborhood ramen shop at dusk',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "I don't " },
              { text: 'feel like cooking', tone: 'a', arrow: 'feel like + -ing', align: 'right' },
              { text: " tonight, and I'm " },
              { text: 'looking forward to trying', tone: 'a', arrow: 'to + -ing here', align: 'left' },
              { text: ' that ramen spot!' },
            ],
          },
          {
            parts: [
              { text: 'Aoi really ' },
              { text: 'enjoys biking', tone: 'a', arrow: 'enjoy + -ing', align: 'right' },
              { text: ' along the river on Sundays.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why "look forward to seeing you"? Here "to" points toward a thing ("to the weekend"), so the next verb must wear -ing like a thing ("to seeing you"). Also say "enjoy cooking," never "enjoy to cook."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: "can't stand waiting", tone: 'a' },
              { text: ' in long weekend theme park lines.' },
            ],
          },
          {
            parts: [
              { text: 'Do you ' },
              { text: 'mind holding', tone: 'a' },
              { text: ' my umbrella for a second?' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'avoid taking', tone: 'a' },
              { text: ' the Shinjuku transfer at eight.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are you ' },
              { text: 'looking forward to visiting', tone: 'a' },
              { text: ' Sapporo?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'So much! I really ' },
              { text: 'enjoy eating', tone: 'a' },
              { text: ' hot soup curry in winter.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Plan, wish, and promise verbs take to + plain verb',
        explain:
          'Verbs looking ahead to a decision, like plan, hope, promise, decide, and agree, take to + plain verb.',
        image: {
          src: 'assets/grammar/ch-097-b.jpg',
          alt: 'Ken holding two open bar stools at a warm ramen counter and texting friends',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'promised to save', tone: 'b', arrow: 'promise + to', align: 'right' },
              { text: ' two seats, and we ' },
              { text: 'plan to meet', tone: 'b', arrow: 'plan + to', align: 'left' },
              { text: ' at seven.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'decided to move', tone: 'b', arrow: 'decide + to', align: 'right' },
              { text: ' closer to the Ginza Line.' },
            ],
          },
        ],
        build: {
          caption: 'Quick two-column cheat sheet',
          headers: [
            { label: 'Takes -ing', tone: 'a' },
            { label: 'Takes to + plain verb', tone: 'b' },
          ],
          rows: [
            [
              { text: 'enjoy cooking', tone: 'a' },
              { text: 'plan to visit', tone: 'b' },
            ],
            [
              { text: 'feel like eating ramen', tone: 'a' },
              { text: 'hope to pass', tone: 'b' },
            ],
            [
              { text: "can't stand rushing", tone: 'a' },
              { text: 'promise to call', tone: 'b' },
            ],
            [
              { text: 'look forward to seeing you', tone: 'a' },
              { text: 'decide to stay / agree to help', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Easy way to remember: -ing verbs look at the activity itself ("enjoy biking," "avoid waiting"), while "to + verb" points forward to a future goal or decision ("plan to meet," "promise to save").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ' },
              { text: 'hope to catch', tone: 'b' },
              { text: ' the cherry blossoms in Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'agreed to share', tone: 'b' },
              { text: ' his Osaka cafe list.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'wants to learn', tone: 'b' },
              { text: ' pottery this fall.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What do you ' },
              { text: 'plan to do', tone: 'b' },
              { text: ' during Golden Week?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'decided to hike', tone: 'b' },
              { text: ' near Hakone with my sister.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Pair feeling and reaction verbs with -ing ("enjoy biking," "don\'t feel like cooking," "looking forward to trying").',
      'Pair plan, wish, and promise verbs with "to + plain verb" ("plan to meet," "promised to save").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Feeling verbs + -ing',
        instruction: 'Tap the right form after each feeling verb.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'What should we eat tonight?',
          before: 'I really feel like',
          options: ['eating', 'to eat'],
          circled: 'eating',
          after: 'crispy tonkatsu.',
        },
        slashItems: [
          {
            id: '097-s1',
            speakerA: 'See you at Tokyo Station on Friday!',
            before: 'I am looking forward to',
            options: ['seeing', 'see', 'saw'],
            correct: 'seeing',
            after: 'you again.',
          },
          {
            id: '097-s2',
            speakerA: 'What does Mina do to relax?',
            before: 'She really enjoys',
            options: ['baking', 'to bake', 'bake'],
            correct: 'baking',
            after: 'sourdough bread on weekends.',
          },
          {
            id: '097-s3',
            speakerA: 'Do you take the 8:15 train?',
            before: 'No, I avoid',
            options: ['riding', 'to ride', 'ride'],
            correct: 'riding',
            after: 'at peak rush hour.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Plan and promise verbs + to',
        instruction: 'Type to + the plain verb from the cue.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Ken promised',
          cue: 'save seats',
          answer: 'to save seats',
          after: 'at the ramen bar.',
        },
        transformItems: [
          {
            id: '097-t1',
            before: 'We plan',
            cue: 'visit Nara',
            accepted: ['to visit Nara'],
            displayAnswer: 'to visit Nara',
            after: 'next month.',
          },
          {
            id: '097-t2',
            before: 'Haruka hopes',
            cue: 'find a sunny apartment',
            accepted: ['to find a sunny apartment'],
            displayAnswer: 'to find a sunny apartment',
            after: 'near Meguro.',
          },
          {
            id: '097-t3',
            before: 'Ren decided',
            cue: 'take the night bus',
            accepted: ['to take the night bus'],
            displayAnswer: 'to take the night bus',
            after: 'to Osaka.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '097-own',
      cue: 'Write one sentence about your weekend using enjoy / look forward to + -ing OR plan / hope / promise + to.',
      example: 'I am looking forward to trying a new cafe, and I plan to read all afternoon.',
      placeholder: 'e.g. I enjoy walking by the river, and I hope to visit Kyoto soon.',
      checkRule: {
        groups: [
          [
            '\\b(enjoy|enjoys|enjoyed|feel like|felt like|mind|avoid|avoids|looking forward to|look forward to|stand)\\s+\\w+ing\\b',
            '\\b(plan|plans|planned|hope|hopes|hoped|promise|promises|promised|decide|decides|decided|agree|agrees|agreed)\\s+to\\s+[a-z]+\\b',
          ],
        ],
        minWords: 5,
        hint: 'Pair enjoy / look forward to / feel like with -ing, OR plan / hope / promise / decide with to + verb.',
        success: 'Spot-on pairing! Saying the verb + partner together trains your ear fast.',
      },
    },
  },

  /* =====================================================================
   * 098. Offers, promises, and how sure you are
   * ===================================================================== */
  {
    id: '098',
    number: 98,
    sectionId: 7,
    stage: 3,
    title: 'Offers, promises, and how sure you are',
    subtitle: "will / 'll for instant offers & promises vs. going to for set plans & visible signs.",
    patternPreview: "I'll, probably / definitely, doubt / know",
    coverLeft: 'assets/grammar/ch-098-a.jpg',
    coverRight: 'assets/grammar/ch-098-b.jpg',
    searchTerms:
      "098 98 offers, promises, and how sure you are i'll, probably / definitely, doubt / know 1. will / 'll for instant offers & promises vs. going to for set plans & visible signs. 2. word order: is definitely going to, will definitely, probably won't. ",
    colorKey: {
      aLabel: 'Future choice (going to / will)',
      bLabel: 'How sure (definitely / probably / doubt)',
    },
    points: [
      {
        number: 1,
        title: "will / 'll for instant offers vs. going to for signs & plans",
        explain:
          "Use 'll for a warm offer or promise right now. Use going to for plans already made or clear signs.",
        image: {
          src: 'assets/grammar/ch-098-a.jpg',
          alt: 'A friend grabbing two clear umbrellas by the apartment door while dark rain clouds gather outside',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: "It's " },
              { text: 'definitely', tone: 'b' },
              { text: ' ' },
              { text: 'going to rain', tone: 'a', arrow: 'dark clouds sign', align: 'right' },
              { text: ', so ' },
              { text: "I'll bring", tone: 'a', arrow: 'instant offer', align: 'left', pos: 'top' },
              { text: ' an extra umbrella.' },
            ],
          },
          {
            parts: [
              { text: "Don't worry, " },
              { text: "I'll text", tone: 'a', arrow: 'warm promise', align: 'right' },
              { text: ' you the second I reach Kyoto.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In real speech, almost everyone contracts offers to "\'ll" ("I\'ll get it!"). Saying full "I WILL bring one" sounds extra firm or defensive. You will also hear "going to" blend into "gonna" in casual talk.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'That bag looks heavy; ' },
              { text: "I'll carry", tone: 'a' },
              { text: ' it up the station stairs.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'are going to visit', tone: 'a' },
              { text: ' my grandparents in Nagano next month.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: "won't forget", tone: 'a' },
              { text: ' to bring back green tea Kit Kats!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Uh-oh, my phone is at two percent!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No problem, ' },
              { text: "I'll lend", tone: 'a' },
              { text: ' you my battery pack.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Word order with definitely and probably",
        explain:
          "Put definitely or probably AFTER will / be, but ALWAYS BEFORE won't.",
        image: {
          src: 'assets/grammar/ch-098-b.jpg',
          alt: 'Commuters glancing at a live typhoon alert screen on a train platform in Tokyo',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The ferry ' },
              { text: 'probably', tone: 'b', arrow: "before won't", align: 'right' },
              { text: " won't", tone: 'a' },
              { text: ' run in this wind, so the train ' },
              { text: 'will definitely', tone: 'b', arrow: 'after will', align: 'left' },
              { text: ' be packed.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'is definitely going to', tone: 'b', arrow: 'after is', align: 'right' },
              { text: ' love this little jazz bar.' },
            ],
          },
        ],
        build: {
          caption: 'Exact spot for probably and definitely',
          headers: [
            { label: 'Pattern', tone: 'a' },
            { label: 'Correct order', tone: 'b' },
          ],
          rows: [
            [
              { text: 'will + sure word', tone: 'a' },
              { text: 'It will probably snow tonight.', tone: 'b' },
            ],
            [
              { text: "sure word + won't", tone: 'a' },
              { text: "Ken probably won't drive.", tone: 'b' },
            ],
            [
              { text: 'be + sure word + going to', tone: 'a' },
              { text: 'We are definitely going to try it.', tone: 'b' },
            ],
            [
              { text: 'be + sure word + not going to', tone: 'a' },
              { text: "They're probably not going to wait.", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Always put probably and definitely BEFORE won\'t: "It probably won\'t rain" and "He definitely won\'t be late" (never "won\'t probably").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The bakery ' },
              { text: 'will probably', tone: 'b' },
              { text: ' sell out of curry bread by noon.' },
            ],
          },
          {
            parts: [
              { text: 'Sora ' },
              { text: 'definitely', tone: 'b' },
              { text: " won't", tone: 'a' },
              { text: ' miss the last Yamanote train.' },
            ],
          },
          {
            parts: [
              { text: 'This ramen spot ' },
              { text: 'is probably going to', tone: 'b' },
              { text: ' have a line at seven.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Will Ren join karaoke after dinner?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He ' },
              { text: 'probably', tone: 'b' },
              { text: " won't", tone: 'a' },
              { text: '. He has an early flight to Fukuoka.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Framing certainty: know, think, hope, doubt',
        explain:
          'Lead with I know, I think, I hope, or I doubt to show how sure you feel about the future.',
        heroes: [
          {
            parts: [
              { text: 'I doubt', tone: 'b', arrow: 'not likely', align: 'right' },
              { text: " we'll find a locker at noon, so " },
              { text: 'I hope', tone: 'b', arrow: 'warm wish', align: 'left' },
              { text: ' the hotel holds our bags.' },
            ],
          },
          {
            parts: [
              { text: 'I know', tone: 'b', arrow: '100% sure', align: 'right' },
              { text: " you'll do great in the Tokyo interview." },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'I think', tone: 'b' },
              { text: ' the typhoon ' },
              { text: 'will pass', tone: 'a' },
              { text: ' before morning.' },
            ],
          },
          {
            parts: [
              { text: 'I doubt', tone: 'b' },
              { text: ' the tiny noodle bar ' },
              { text: 'will take', tone: 'a' },
              { text: ' credit cards.' },
            ],
          },
          {
            parts: [
              { text: 'I hope', tone: 'b' },
              { text: ' the cherry blossoms ' },
              { text: 'last', tone: 'a' },
              { text: ' until Sunday.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should we line up now for the pancake cafe?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! ' },
              { text: 'I doubt', tone: 'b' },
              { text: " we'll get seats if we wait until noon." },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "\'ll" for instant offers or promises ("I\'ll text you") and "going to" for plans or clear signs.',
      'Put "probably" and "definitely" AFTER "will / be," but ALWAYS BEFORE "won\'t" ("probably won\'t run").',
      'Show how sure you feel with "I know," "I think," "I hope," or "I doubt" up front.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Instant offers ('ll) vs. clear signs (going to)",
        instruction: "Tap 'll or is/are going to for each scene.",
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'I left my reading glasses at home.',
          before: 'No problem, I',
          options: ["'ll read", 'am going to read'],
          circled: "'ll read",
          after: 'the menu aloud for you.',
        },
        slashItems: [
          {
            id: '098-s1',
            speakerA: 'Look at how black those clouds are!',
            before: 'It',
            options: ['is going to rain', 'will rain'],
            correct: 'is going to rain',
            after: 'any minute now.',
          },
          {
            id: '098-s2',
            speakerA: 'Wait, I have no coins for the ticket machine.',
            before: 'Hold on, I',
            options: ["'ll lend", 'am going to lend'],
            correct: "'ll lend",
            after: 'you 500 yen.',
          },
          {
            id: '098-s3',
            speakerA: 'Please let me know when you land at Narita.',
            before: 'Promise! I',
            options: ["'ll call", 'am going to call'],
            correct: "'ll call",
            after: 'you as soon as I clear customs.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Put probably / definitely in the right spot",
        instruction: 'Rewrite the phrase with the sure word in the exact spot.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The last bus',
          cue: "won't / probably / wait",
          answer: "probably won't wait",
          after: 'for us.',
        },
        transformItems: [
          {
            id: '098-t1',
            before: 'It',
            cue: "won't / definitely / snow",
            accepted: ["definitely won't snow"],
            displayAnswer: "definitely won't snow",
            after: 'in May.',
          },
          {
            id: '098-t2',
            before: 'Shibuya',
            cue: 'is / definitely / going to be busy',
            accepted: ['is definitely going to be busy', "'s definitely going to be busy"],
            displayAnswer: 'is definitely going to be busy',
            after: 'on Friday night.',
          },
          {
            id: '098-t3',
            before: 'Ken',
            cue: 'will / probably / bring snacks',
            accepted: ['will probably bring snacks', "'ll probably bring snacks"],
            displayAnswer: 'will probably bring snacks',
            after: 'for the train ride.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Match how sure you feel',
        instruction: "Tap the opener that matches the speaker's feeling.",
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Will the outdoor market stay open in a typhoon?',
          before: '',
          options: ['I doubt', 'I know'],
          circled: 'I doubt',
          after: 'it will open in heavy wind.',
        },
        slashItems: [
          {
            id: '098-s4',
            speakerA: 'You practiced that presentation ten times.',
            before: '',
            options: ['I know', 'I doubt', "I don't think"],
            correct: 'I know',
            after: "you'll nail it tomorrow.",
          },
          {
            id: '098-s5',
            speakerA: 'It is 11:45 PM already.',
            before: '',
            options: ['I doubt', 'I hope', 'I know'],
            correct: 'I doubt',
            after: 'the bakery is still open.',
          },
          {
            id: '098-s6',
            speakerA: 'Our Kyoto hike is this Saturday.',
            before: '',
            options: ['I hope', 'I doubt', 'I probably'],
            correct: 'I hope',
            after: 'the sky stays clear for us!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '098-own',
      cue: "Write one sentence about tomorrow using probably / definitely with will, won't, or going to.",
      example: "It will probably rain tomorrow morning, so I'll take the early subway.",
      placeholder: "e.g. I definitely won't stay up late tonight.",
      checkRule: {
        groups: [
          ['\\b(probably|definitely|doubt|hope)\\b'],
          ["\\b(will|'ll|won't|going to)\\b"],
        ],
        minWords: 5,
        hint: "Pair probably, definitely, doubt, or hope with will, 'll, won't, or going to.",
        success: "Great word order! Keeping probably before won't sounds super natural.",
      },
    },
  },

  /* =====================================================================
   * 099. Guessing what might have happened
   * ===================================================================== */
  {
    id: '099',
    number: 99,
    sectionId: 7,
    stage: 3,
    title: 'Guessing what might have happened',
    subtitle: 'might / might not + plain word for now/later.',
    patternPreview: 'might have / might not have',
    coverLeft: 'assets/grammar/ch-099-a.jpg',
    coverRight: 'assets/grammar/ch-099-b.jpg',
    searchTerms:
      '099 99 guessing what might have happened might have / might not have 1. might / might not + plain word for now/later. 2. might have / might not have + third form for earlier guesses (might have dropped it). 3. spoken shortcut mig',
    colorKey: {
      aLabel: 'Now or later (might + plain)',
      bLabel: 'Earlier guess (might have + third form)',
    },
    points: [
      {
        number: 1,
        title: 'Now or later: might / might not + plain verb',
        explain:
          'Use might or might not + plain verb for a 50/50 guess about right now or later.',
        image: {
          src: 'assets/grammar/ch-099-a.jpg',
          alt: 'A friend checking a phone outside a station exit wondering where a late coworker is',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ren ' },
              { text: 'might be', tone: 'a', arrow: 'guess right now', align: 'right' },
              { text: ' on the train, so he ' },
              { text: 'might not answer', tone: 'a', arrow: 'negative guess', align: 'left' },
              { text: ' his phone.' },
            ],
          },
          {
            parts: [
              { text: 'The ramen shop ' },
              { text: 'might close', tone: 'a', arrow: 'guess for later', align: 'left' },
              { text: ' early if the soup sells out.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Mina ' },
              { text: 'might work', tone: 'a' },
              { text: ' from home tomorrow.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'might not need', tone: 'a' },
              { text: ' heavy coats in Osaka.' },
            ],
          },
          {
            parts: [
              { text: 'That cafe ' },
              { text: 'might have', tone: 'a' },
              { text: ' open tables upstairs.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where is Haruka? She is usually early.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She ' },
              { text: 'might be', tone: 'a' },
              { text: ' grabbing iced coffee at the south gate.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Earlier guess: might have / might not have + third form',
        explain:
          'Add have + third form after might or might not to guess what happened earlier.',
        image: {
          src: 'assets/grammar/ch-099-b.jpg',
          alt: 'A woman patting her coat pockets outside her apartment door looking for a missing key',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "I can't find my apartment key, so I " },
              { text: 'might have dropped', tone: 'b', arrow: 'earlier guess', align: 'left' },
              { text: ' it at the convenience store.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'might not have seen', tone: 'b', arrow: 'maybe did not', align: 'right' },
              { text: ' our group message yet.' },
            ],
          },
        ],
        build: {
          caption: 'Now/later guess vs. earlier guess',
          headers: [
            { label: 'Now or later', tone: 'a' },
            { label: 'Earlier (past guess)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'might miss the train', tone: 'a' },
              { text: 'might have missed the train', tone: 'b' },
            ],
            [
              { text: 'might forget his umbrella', tone: 'a' },
              { text: 'might have forgotten his umbrella', tone: 'b' },
            ],
            [
              { text: 'might not hear the bell', tone: 'a' },
              { text: 'might not have heard the bell', tone: 'b' },
            ],
            [
              { text: 'might be busy', tone: 'a' },
              { text: 'might have been busy', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'might have left', tone: 'b' },
              { text: ' his Suica card in his other jacket.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: 'might have taken', tone: 'b' },
              { text: ' the wrong exit at Shinjuku Station.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'might not have heard', tone: 'b' },
              { text: ' the platform announcement.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Where is my blue folding umbrella?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'You ' },
              { text: 'might have left', tone: 'b' },
              { text: ' it in the stand at the ramen shop!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Spoken shortcut: might've (never might of!)",
        explain:
          "In fast speech, might have sounds like might've. Always write have or 've, never of.",
        heroes: [
          {
            parts: [
              { text: 'Oops, I ' },
              { text: "might've", tone: 'b', arrow: 'short for might have', align: 'right' },
              { text: ' ' },
              { text: 'sent', tone: 'b', arrow: 'third form', align: 'right', pos: 'top' },
              { text: ' the file to the wrong chat!' },
            ],
          },
          {
            parts: [
              { text: 'The bakery ' },
              { text: "might've", tone: 'b', arrow: 'never write of', align: 'right' },
              { text: ' sold out of melon bread already.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Saying "I might have dropped it" sounds much smoother than repeating "Maybe I dropped it." And even though "might\'ve" sounds like "might of," ALWAYS spell it have!',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Taro ' },
              { text: "might've", tone: 'b' },
              { text: ' caught the earlier express train.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "might've", tone: 'b' },
              { text: ' walked right past the hidden alley.' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: "might've", tone: 'b' },
              { text: ' fallen asleep on the Shinkansen.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why is the front porch wet?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It ' },
              { text: "might've", tone: 'b' },
              { text: ' rained briefly while we were on the subway.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "might / might not + verb" for a 50/50 guess now or later ("might close early").',
      'Use "might have / might not have + third form" to guess what happened earlier ("might have dropped it").',
      'Say "might\'ve" smoothly in speech, but always spell it "might have" or "might\'ve" (never "might of").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Now/later vs. earlier guesses',
        instruction: 'Tap the form that matches the time in the scene.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why is Aoi quiet in the chat?',
          before: 'She',
          options: ['might be', 'might have been'],
          circled: 'might be',
          after: 'in a client meeting right now.',
        },
        slashItems: [
          {
            id: '099-s1',
            speakerA: 'Where did my receipt go?',
            before: 'You',
            options: ['might have thrown', 'might throw'],
            correct: 'might have thrown',
            after: 'it away at the convenience store.',
          },
          {
            id: '099-s2',
            speakerA: 'Should we carry light jackets tonight?',
            before: 'Yes, it',
            options: ['might get', 'might have gotten'],
            correct: 'might get',
            after: 'chilly after sunset.',
          },
          {
            id: '099-s3',
            speakerA: "Why didn't Ren wave back?",
            before: 'He',
            options: ['might not have noticed', 'might not notice'],
            correct: 'might not have noticed',
            after: 'us across the crossing.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build earlier guesses with might have',
        instruction: 'Type might have or might not have + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I',
          cue: 'drop / my key',
          answer: 'might have dropped my key',
          after: 'near the ticket gate.',
        },
        transformItems: [
          {
            id: '099-t1',
            before: 'Ken',
            cue: 'miss / the 8:10 train',
            accepted: ['might have missed the 8:10 train', "might've missed the 8:10 train"],
            displayAnswer: 'might have missed the 8:10 train',
            after: '.',
          },
          {
            id: '099-t2',
            before: 'Hana',
            cue: 'leave / her scarf',
            accepted: ['might have left her scarf', "might've left her scarf"],
            displayAnswer: 'might have left her scarf',
            after: 'at the izakaya.',
          },
          {
            id: '099-t3',
            before: 'They',
            cue: 'not / hear / our call',
            accepted: ['might not have heard our call'],
            displayAnswer: 'might not have heard our call',
            after: 'on the noisy platform.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Check natural spelling of might've",
        instruction: 'Tap the cleanly spelled form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Oops, I',
          options: ["might've", 'might of'],
          circled: "might've",
          after: 'taken the local train by mistake.',
        },
        slashItems: [
          {
            id: '099-s4',
            speakerA: 'Where did all the strawberries go?',
            before: 'My brother',
            options: ["might've eaten", 'might of eaten', "might've ate"],
            correct: "might've eaten",
            after: 'them after school.',
          },
          {
            id: '099-s5',
            speakerA: 'Why is the cafe shutter down?',
            before: 'They',
            options: ["might've closed", 'might of closed', "might've close"],
            correct: "might've closed",
            after: 'early for the holiday.',
          },
          {
            id: '099-s6',
            speakerA: 'Why is my battery already empty?',
            before: 'I',
            options: ["might've forgotten", 'might of forgotten', "might've forgot"],
            correct: "might've forgotten",
            after: 'to plug it in last night.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '099-own',
      cue: 'Make one guess about why a friend is late or where you misplaced something using might have or might not have.',
      example: 'I might have left my IC card in my other coat pocket this morning.',
      placeholder: 'e.g. Ken might have missed the transfer at Shinjuku.',
      checkRule: {
        groups: [
          ["\\b(might have|might've|might not have)\\s+\\w+\\b"],
        ],
        minWords: 5,
        hint: "Use might have, might've, or might not have + third verb form.",
        success: "Smooth guess! Say it out loud as \"might've\" so it rolls off your tongue.",
      },
    },
  },

  /* =====================================================================
   * 100. Rules, bans, and optional things
   * ===================================================================== */
  {
    id: '100',
    number: 100,
    sectionId: 7,
    stage: 3,
    title: 'Rules, bans, and optional things',
    subtitle: 'must or have to / has to for strict requirements.',
    patternPreview: "must / have to, must not, don't have to",
    coverLeft: 'assets/grammar/ch-100-a.jpg',
    coverRight: 'assets/grammar/ch-100-b.jpg',
    searchTerms:
      "100 100 rules, bans, and optional things must / have to, must not, don't have to 1. must or have to / has to for strict requirements. 2. must not = forbidden/banned. 3. don't / doesn't have to = optional/no need (do i have to...?).",
    colorKey: {
      aLabel: 'Required or banned (must / have to / must not)',
      bLabel: 'Optional / no need (don\'t have to)',
    },
    points: [
      {
        number: 1,
        title: 'Strict requirements: must and have to / has to',
        explain:
          'Use must (signs and firm rules) or have to / has to (everyday speech) when something is required.',
        image: {
          src: 'assets/grammar/ch-100-a.jpg',
          alt: 'Tidy apartment recycling station in Tokyo with clear day-of-week sorting signs',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Passengers ' },
              { text: 'must', tone: 'a', arrow: 'written rule', align: 'right' },
              { text: ' tap out at the gate, and I ' },
              { text: 'have to', tone: 'a', arrow: 'daily speech', align: 'left' },
              { text: ' sort burnable trash on Tuesday.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'has to', tone: 'a', arrow: 'has for he/she', align: 'right' },
              { text: ' show his passport for the rail pass.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday US speech, people reach for "have to" ("I have to leave early"). "Must" sounds much stricter or more official, like a posted sign, written rule, or strong personal urge ("You must try this ramen!").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: 'must', tone: 'a' },
              { text: ' switch your phone to silent mode on the train.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'have to', tone: 'a' },
              { text: ' take off our shoes before stepping onto tatami.' },
            ],
          },
          {
            parts: [
              { text: 'Mina ' },
              { text: 'has to', tone: 'a' },
              { text: ' renew her apartment lease by Friday.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What time do we ' },
              { text: 'have to', tone: 'a' },
              { text: ' check out of the ryokan?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The card says guests ' },
              { text: 'must', tone: 'a' },
              { text: ' check out by ten.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Forbidden or banned: must not',
        explain:
          'Use must not (never "don\'t must") when an action is strictly against the rules.',
        image: {
          src: 'assets/grammar/ch-100-b.jpg',
          alt: 'A clean Japanese apartment hallway with a polite no-trash sign near the elevator',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'You ' },
              { text: 'must not', tone: 'a', arrow: 'strictly banned', align: 'right' },
              { text: ' leave trash in the hallway.' },
            ],
          },
          {
            parts: [
              { text: 'Visitors ' },
              { text: 'must not', tone: 'a', arrow: 'against rules', align: 'right' },
              { text: ' take flash photos inside the temple hall.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: 'must not', tone: 'a' },
              { text: ' lean against the subway doors.' },
            ],
          },
          {
            parts: [
              { text: 'Guests ' },
              { text: 'must not', tone: 'a' },
              { text: ' wear swimwear in a traditional hot spring.' },
            ],
          },
          {
            parts: [
              { text: 'Cyclists ' },
              { text: 'must not', tone: 'a' },
              { text: ' ride while looking at their phones.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can I leave my bike right outside the entrance?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, you ' },
              { text: 'must not', tone: 'a' },
              { text: ' park there. Use the rack behind the building.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "Optional / no need: don't have to & Do I have to...?",
        explain:
          "Use don't or doesn't have to when something is optional. Ask with Do or Does ... have to...?",
        heroes: [
          {
            parts: [
              { text: 'You ' },
              { text: 'must not', tone: 'a', arrow: 'banned', align: 'right' },
              { text: ' leave trash outside, but you ' },
              { text: "don't have to", tone: 'b', arrow: 'optional', align: 'left' },
              { text: ' sort cans until Friday.' },
            ],
          },
          {
            parts: [
              { text: 'Do I have to', tone: 'b', arrow: 'asking a rule', align: 'right' },
              { text: ' reserve a seat on the local train?' },
            ],
          },
        ],
        build: {
          caption: 'The critical difference between must not and don\'t have to',
          headers: [
            { label: 'Form', tone: 'a' },
            { label: 'Meaning' },
            { label: 'Example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'must / have to', tone: 'a' },
              { text: 'required (100% yes)' },
              { text: 'You have to tap your IC card.', tone: 'b' },
            ],
            [
              { text: 'must not', tone: 'a' },
              { text: 'banned (0% allowed!)' },
              { text: 'You must not smoke on this street.', tone: 'b' },
            ],
            [
              { text: "don't / doesn't have to", tone: 'b' },
              { text: 'optional (up to you)' },
              { text: "You don't have to tip in Japan.", tone: 'b' },
            ],
            [
              { text: 'Do / Does ... have to?', tone: 'b' },
              { text: 'checking if required' },
              { text: 'Does Ren have to wear a tie?', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Huge trap! "You must not go" means it is FORBIDDEN. "You don\'t have to go" means it is OPTIONAL (no need, totally up to you).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: "don't have to", tone: 'b' },
              { text: ' leave a tip at restaurants in Japan.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka ' },
              { text: "doesn't have to", tone: 'b' },
              { text: ' commute on Wednesdays.' },
            ],
          },
          {
            parts: [
              { text: 'Do we have to', tone: 'b' },
              { text: ' bring our own towels to the sento?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do I have to', tone: 'b' },
              { text: ' wear a suit to the Shibuya startup?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not at all! You ' },
              { text: "don't have to", tone: 'b' },
              { text: ' dress up. Jeans and sneakers are fine.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "must" (signs and firm rules) or "have to / has to" (everyday speech) for strict requirements.',
      'Use "must not" when something is strictly forbidden ("You must not leave trash here").',
      'Use "don\'t / doesn\'t have to" when something is optional, and ask with "Do / Does ... have to...?".',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Requirements with must, have to, has to',
        instruction: 'Tap the right form for each rule.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Yuki',
          options: ['has to', 'have to'],
          circled: 'has to',
          after: 'submit her expense sheet by five.',
        },
        slashItems: [
          {
            id: '100-s1',
            speakerA: 'Why are we getting up at six?',
            before: 'We',
            options: ['have to', 'has to', 'must to'],
            correct: 'have to',
            after: 'catch the first Shinkansen to Kyoto.',
          },
          {
            id: '100-s2',
            speakerA: 'What does the museum sign say?',
            before: 'Large backpacks',
            options: ['must', 'must to', 'has to'],
            correct: 'must',
            after: 'stay in the entrance lockers.',
          },
          {
            id: '100-s3',
            speakerA: 'Can Sam enter the hot spring right away?',
            before: 'First, he',
            options: ['has to', 'have to', 'must to'],
            correct: 'has to',
            after: 'wash thoroughly at the shower stalls.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Banned (must not) vs. optional (don't have to)",
        instruction: "Tap must not (banned) or don't/doesn't have to (optional).",
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Should I leave extra yen on the table?',
          before: 'No, you',
          options: ["don't have to", 'must not'],
          circled: "don't have to",
          after: 'tip at Tokyo cafes.',
        },
        slashItems: [
          {
            id: '100-s4',
            speakerA: 'Can I take a photo of that ancient statue?',
            before: 'Look at the sign: visitors',
            options: ['must not', "don't have to"],
            correct: 'must not',
            after: 'use cameras in this hall.',
          },
          {
            id: '100-s5',
            speakerA: 'Should I bring my own chopsticks?',
            before: 'You',
            options: ["don't have to", 'must not'],
            correct: "don't have to",
            after: 'bring any; the shop gives you a pair.',
          },
          {
            id: '100-s6',
            speakerA: 'Can I cross the yellow line while the train enters?',
            before: 'No! Passengers',
            options: ['must not', "don't have to"],
            correct: 'must not',
            after: 'step past the yellow tiles.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Ask and reply with have to",
        instruction: "Complete each line with don't/doesn't have to or Do/Does ... have to.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'You',
          cue: 'optional: rush',
          answer: "don't have to rush",
          after: '; the next train is in four minutes.',
        },
        transformItems: [
          {
            id: '100-t1',
            before: 'Aoi',
            cue: 'optional: work on Saturdays',
            accepted: ["doesn't have to work on Saturdays", 'does not have to work on Saturdays'],
            displayAnswer: "doesn't have to work on Saturdays",
            after: '.',
          },
          {
            id: '100-t2',
            before: '',
            cue: 'ask: I / buy a paper ticket',
            accepted: ['Do I have to buy a paper ticket', 'Do I have to buy a paper ticket?'],
            displayAnswer: 'Do I have to buy a paper ticket',
            after: '?',
          },
          {
            id: '100-t3',
            before: 'We',
            cue: 'optional: book in advance',
            accepted: ["don't have to book in advance", 'do not have to book in advance'],
            displayAnswer: "don't have to book in advance",
            after: 'for the lunch counter.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '100-own',
      cue: "Write one rule about your home, workplace, or Japan using must not OR don't have to.",
      example: "You must not talk loudly on the train, and you don't have to tip at cafes.",
      placeholder: "e.g. At my office, we don't have to wear suits on Fridays.",
      checkRule: {
        groups: [
          ["\\b(must not|mustn't|don't have to|do not have to|doesn't have to|does not have to)\\b"],
        ],
        minWords: 5,
        hint: "Use must not (banned) or don't/doesn't have to (optional) in your sentence.",
        success: 'Crystal clear! Keeping "banned" and "optional" separate avoids big misunderstandings.',
      },
    },
  },

  /* =====================================================================
   * 101. Making guesses from clues
   * ===================================================================== */
  {
    id: '101',
    number: 101,
    sectionId: 7,
    stage: 3,
    title: 'Making guesses from clues',
    subtitle: 'could / might when clues suggest a possibility (could be pollen).',
    patternPreview: "could / might / might not / can't",
    coverLeft: 'assets/grammar/ch-101-a.jpg',
    coverRight: 'assets/grammar/ch-101-b.jpg',
    searchTerms:
      "101 101 making guesses from clues could / might / might not / can't 1. could / might when clues suggest a possibility (could be pollen). 2. might not = maybe not true. 3. can't = 100% impossible now (that can't be ken; he's in o",
    colorKey: {
      aLabel: 'Possible guess (could / might / might not)',
      bLabel: "Ruled out (can't / couldn't)",
    },
    points: [
      {
        number: 1,
        title: 'Possible from clues: could and might',
        explain:
          'When clues point to a real possibility right now, use could or might + plain verb.',
        image: {
          src: 'assets/grammar/ch-101-a.jpg',
          alt: 'A Tokyo commuter rubbing itchy eyes under bright spring cedar trees in April',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'My eyes are itchy every April, so it ' },
              { text: 'could be', tone: 'a', arrow: 'likely clue', align: 'left' },
              { text: ' cedar pollen.' },
            ],
          },
          {
            parts: [
              { text: 'The line is huge; there ' },
              { text: 'might be', tone: 'a', arrow: 'open guess', align: 'left' },
              { text: ' a new seasonal dessert today.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'That tapping sound ' },
              { text: 'could be', tone: 'a' },
              { text: ' rain on the balcony roof.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'might be', tone: 'a' },
              { text: ' waiting at the west gate instead of the east gate.' },
            ],
          },
          {
            parts: [
              { text: 'This shortcut ' },
              { text: 'could save', tone: 'a' },
              { text: ' us ten minutes on foot.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why is the Yamanote platform so crowded at two PM?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'There ' },
              { text: 'could be', tone: 'a' },
              { text: ' a concert letting out near Harajuku.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Maybe not true: might not',
        explain:
          "Use might not (not couldn't!) when a clue suggests something is maybe not true.",
        image: {
          src: 'assets/grammar/ch-101-b.jpg',
          alt: 'Two friends looking across a busy Shibuya street at someone who looks like Ken',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The ramen shop is quiet; they ' },
              { text: 'might not', tone: 'a', arrow: 'maybe not', align: 'left' },
              { text: ' be open on Wednesdays.' },
            ],
          },
          {
            parts: [
              { text: "Don't rush; that seat " },
              { text: 'might not', tone: 'a', arrow: '50/50 no', align: 'left' },
              { text: ' even be ours.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why "might not," not "couldn\'t"? Positive "could" and "might" both mean "maybe." Flip them negative, and they split: "might not" still means "maybe not," while "couldn\'t" means "impossible!"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'That old vending machine ' },
              { text: 'might not', tone: 'a' },
              { text: ' accept Suica.' },
            ],
          },
          {
            parts: [
              { text: 'Taro ' },
              { text: 'might not', tone: 'a' },
              { text: ' know the party moved to Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'Your cough ' },
              { text: 'might not', tone: 'a' },
              { text: ' be a cold; the air is just dry.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should we walk straight to the bakery?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Check the map first; it ' },
              { text: 'might not', tone: 'a' },
              { text: ' be open on national holidays.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "100% impossible now: can't (and past couldn't)",
        explain:
          "Use can't + plain verb when facts prove a guess is impossible right now. Use couldn't for past inability.",
        heroes: [
          {
            parts: [
              { text: 'That ' },
              { text: "can't be", tone: 'b', arrow: '100% impossible', align: 'right' },
              { text: " Ken at Shibuya; he's in Osaka today!" },
            ],
          },
          {
            parts: [
              { text: 'It ' },
              { text: "can't be", tone: 'b', arrow: 'ruled out', align: 'right' },
              { text: ' the flu since I have zero fever.' },
            ],
          },
        ],
        build: {
          caption: 'Climb the certainty ladder from maybe to impossible',
          headers: [
            { label: 'Helper', tone: 'a' },
            { label: 'How sure' },
            { label: 'Clue sentence', tone: 'b' },
          ],
          rows: [
            [
              { text: 'could / might', tone: 'a' },
              { text: 'maybe yes (50/50)' },
              { text: 'It could be cedar pollen.', tone: 'b' },
            ],
            [
              { text: 'might not', tone: 'a' },
              { text: 'maybe no (50/50)' },
              { text: 'He might not be home yet.', tone: 'b' },
            ],
            [
              { text: "can't", tone: 'b' },
              { text: '0% possible now!' },
              { text: "That can't be Yuki's bike.", tone: 'b' },
            ],
            [
              { text: "couldn't", tone: 'b' },
              { text: 'past inability' },
              { text: "I couldn't open the jammed locker.", tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never use "mustn\'t" to say a guess is impossible! Say "That can\'t be true" or "He can\'t be at work yet," never "That mustn\'t be true."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'This bill ' },
              { text: "can't be", tone: 'b' },
              { text: ' right; we only ordered two coffees!' },
            ],
          },
          {
            parts: [
              { text: 'Sora ' },
              { text: "can't be", tone: 'b' },
              { text: ' hungry already; she just ate a huge bento.' },
            ],
          },
          {
            parts: [
              { text: 'Because of the crowd, we ' },
              { text: "couldn't", tone: 'b' },
              { text: ' hear the band clearly last night.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Hey, is that Mina waving across the platform?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, that ' },
              { text: "can't be", tone: 'b' },
              { text: ' Mina. She flew to Hokkaido this morning!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use "could" or "might" + plain verb when clues show a real possibility ("could be cedar pollen").',
      'Use "might not" (not "couldn\'t") when something is maybe not true ("might not be open").',
      'Use "can\'t + plain verb" when facts prove a guess is impossible right now ("That can\'t be Ken!").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Make a guess from clues',
        instruction: "Tap could/might (possible) or can't (impossible).",
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are my eyes watering outside?',
          before: 'It',
          options: ['could be', "can't be"],
          circled: 'could be',
          after: 'spring pollen in the air.',
        },
        slashItems: [
          {
            id: '101-s1',
            speakerA: 'Someone is knocking at the apartment door.',
            before: 'It',
            options: ['might be', "can't be", 'must not be'],
            correct: 'might be',
            after: 'the parcel delivery we scheduled.',
          },
          {
            id: '101-s2',
            speakerA: 'Why are the lights off inside the ramen bar?',
            before: 'They',
            options: ['could be', "can't be", 'must not be'],
            correct: 'could be',
            after: 'taking their afternoon break.',
          },
          {
            id: '101-s3',
            speakerA: 'Do you smell roasted chestnuts?',
            before: 'There',
            options: ['might be', "can't be", "couldn't be"],
            correct: 'might be',
            after: 'a street stall around the corner.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Maybe not true: might not',
        instruction: 'Type might not + the plain verb from the cue.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'That small ramen shop',
          cue: 'take cards',
          answer: 'might not take cards',
          after: ', so bring cash.',
        },
        transformItems: [
          {
            id: '101-t1',
            before: 'The cafe',
            cue: 'have Wi-Fi',
            accepted: ['might not have Wi-Fi', 'might not have wifi'],
            displayAnswer: 'might not have Wi-Fi',
            after: 'on the second floor.',
          },
          {
            id: '101-t2',
            before: 'Ken',
            cue: 'be ready',
            accepted: ['might not be ready'],
            displayAnswer: 'might not be ready',
            after: 'to leave by six.',
          },
          {
            id: '101-t3',
            before: 'This umbrella',
            cue: 'belong to Ren',
            accepted: ['might not belong to Ren'],
            displayAnswer: 'might not belong to Ren',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "Rule out impossible guesses with can't",
        instruction: "Tap can't (100% impossible now) or couldn't (past inability).",
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Is that Sam at Tokyo Station?',
          before: 'That',
          options: ["can't be", 'must not be'],
          circled: "can't be",
          after: 'Sam; he is in Seattle this week!',
        },
        slashItems: [
          {
            id: '101-s4',
            speakerA: 'Did we spend 20,000 yen on two bowls of udon?',
            before: 'No way, that receipt',
            options: ["can't be", 'must not be', 'might be'],
            correct: "can't be",
            after: 'ours!',
          },
          {
            id: '101-s5',
            speakerA: 'Why is Haruka still awake? Is she tired?',
            before: 'She',
            options: ["can't be", 'must not be', 'might not'],
            correct: "can't be",
            after: 'sleepy yet; she just drank an espresso.',
          },
          {
            id: '101-s6',
            speakerA: 'Did you get into the festival yesterday?',
            before: 'No, we',
            options: ["couldn't", "can't", 'might not'],
            correct: "couldn't",
            after: 'find any tickets left at the gate.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '101-own',
      cue: "Write one clue-based guess about right now using could be, might be, might not, or can't be.",
      example: "That loud music could be a street festival, and it can't be rain because the sky is clear.",
      placeholder: "e.g. That can't be Ken's umbrella because his is yellow.",
      checkRule: {
        groups: [
          ["\\b(could|might|might not|can't|cannot)\\s+[a-z]+\\b"],
        ],
        minWords: 5,
        hint: "Use could, might, might not, or can't + a plain verb (like be) to guess from clues.",
        success: "Sharp detective work! Using can't for impossible guesses sounds completely natural.",
      },
    },
  },

  /* =====================================================================
   * 102. Asking politely
   * ===================================================================== */
  {
    id: '102',
    number: 102,
    sectionId: 7,
    stage: 3,
    title: 'Asking politely',
    subtitle: 'Match tone: Can I (friends), Could I (strangers/coworkers), May I (formal/service).',
    patternPreview: 'Can I / Could I / May I, soft "no"',
    coverLeft: 'assets/grammar/ch-102-a.jpg',
    coverRight: 'assets/grammar/ch-102-b.jpg',
    searchTerms:
      '102 102 asking politely can i / could i / may i, soft "no" 1. match tone: can i (friends), could i (strangers/coworkers), may i (formal/service). 2. cushion refusals warmly with i\'m sorry, but... or i\'m afraid....',
    colorKey: {
      aLabel: 'Polite ask (Can / Could / May I)',
      bLabel: 'Soft refusal (I\'m afraid / I\'m sorry, but)',
    },
    points: [
      {
        number: 1,
        title: 'Match your tone: Can I, Could I, May I',
        explain:
          'Use Can I with friends, Could I with strangers or coworkers, and May I in formal or service settings.',
        image: {
          src: 'assets/grammar/ch-102-a.jpg',
          alt: 'A friendly passenger politely gesturing toward an open window seat on a sunny train',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Excuse me, ' },
              { text: 'could I', tone: 'a', arrow: 'polite everyday', align: 'right' },
              { text: ' sit by the window?' },
            ],
          },
          {
            parts: [
              { text: 'May I', tone: 'a', arrow: 'formal / service', align: 'right' },
              { text: ' check your ticket, please? / ' },
              { text: 'Can I', tone: 'a', arrow: 'casual friend', align: 'left' },
              { text: ' grab a napkin?' },
            ],
          },
        ],
        build: {
          caption: 'Pick the right level of politeness',
          headers: [
            { label: 'Opener', tone: 'a' },
            { label: 'Best with' },
            { label: 'Natural example', tone: 'a' },
          ],
          rows: [
            [
              { text: 'Can I ...?', tone: 'a' },
              { text: 'friends & family' },
              { text: 'Can I borrow your charger?', tone: 'a' },
            ],
            [
              { text: 'Could I ...?', tone: 'a' },
              { text: 'coworkers, cafes, strangers' },
              { text: 'Could I get an iced oat latte, please?', tone: 'a' },
            ],
            [
              { text: 'May I ...?', tone: 'a' },
              { text: 'hotels, staff, formal emails' },
              { text: 'May I see your boarding pass?', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why does "Could I...?" sound softer than "Can I...?" Past-shaped words create polite distance, making it easier for the other person to say no. In everyday US speech, "Could I...?" works smoothly almost everywhere.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Can I', tone: 'a' },
              { text: ' try a bite of your matcha cake, Yuki?' },
            ],
          },
          {
            parts: [
              { text: 'Could I', tone: 'a' },
              { text: ' open the meeting room window a bit, please?' },
            ],
          },
          {
            parts: [
              { text: 'May I', tone: 'a' },
              { text: ' leave my suitcase here until check-in?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Excuse me, ' },
              { text: 'could I', tone: 'a' },
              { text: ' get a cup of hot water, please?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Of course! I will bring it right over.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Softening a \"no\": I'm sorry, but... / I'm afraid...",
        explain:
          "Skip blunt \"No, you can't.\" Cushion a no warmly with I'm sorry, but... or I'm afraid..., then offer an option.",
        image: {
          src: 'assets/grammar/ch-102-b.jpg',
          alt: 'A cafe server warmly gesturing toward a sunny table while politely apologizing about a reserved window seat',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: "I'm afraid", tone: 'b', arrow: 'warm cushion', align: 'right' },
              { text: ' that window seat is taken, but you ' },
              { text: 'can', tone: 'a', arrow: 'helpful option', align: 'right' },
              { text: ' take this one.' },
            ],
          },
          {
            parts: [
              { text: "I'm sorry, but", tone: 'b', arrow: 'polite refusal', align: 'right' },
              { text: ' we only take cash at this counter.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Saying plain "No, you can\'t" sounds harsh to English ears. Add "please" when you ask ("Could I sit here, please?") and cushion refusals with "I\'m afraid..." or "I\'m sorry, but..."',
        },
        moreExamples: [
          {
            parts: [
              { text: "I'm afraid", tone: 'b' },
              { text: ' the melon bread just sold out, but fresh curry bread is ready!' },
            ],
          },
          {
            parts: [
              { text: "I'm sorry, but", tone: 'b' },
              { text: ' that power outlet is broken. Feel free to use mine.' },
            ],
          },
          {
            parts: [
              { text: "I'm afraid", tone: 'b' },
              { text: ' the last museum entry was at 4:30.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Excuse me, ' },
              { text: 'could I', tone: 'a' },
              { text: ' sit at this four-person table?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'm afraid", tone: 'b' },
              { text: ' it is reserved for seven, but the counter seats are open!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Match your ask: "Can I" with friends, "Could I" with strangers or coworkers, "May I" in formal settings.',
      'Skip blunt "No, you can\'t"; soften a no with "I\'m sorry, but..." or "I\'m afraid..." and offer an option.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the right tone',
        instruction: 'Tap the opener that best fits who you are talking to.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'At a quiet Kyoto hotel front desk:',
          before: 'Excuse me,',
          options: ['may I', 'can I'],
          circled: 'may I',
          after: 'check in a little early?',
        },
        slashItems: [
          {
            id: '102-s1',
            speakerA: 'Asking your best friend at lunch:',
            before: 'Hey Ken,',
            options: ['can I', 'may I'],
            correct: 'can I',
            after: 'borrow a pen for a second?',
          },
          {
            id: '102-s2',
            speakerA: 'Asking a cafe barista in Shibuya:',
            before: 'Hi,',
            options: ['could I', 'may you'],
            correct: 'could I',
            after: 'get an iced matcha with oat milk, please?',
          },
          {
            id: '102-s3',
            speakerA: 'A train conductor speaking to a passenger:',
            before: 'Good morning,',
            options: ['may I', 'can I'],
            correct: 'may I',
            after: 'see your reserved seat ticket?',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Turn blunt replies into warm refusals',
        instruction: "Rewrite each refusal softly starting with I'm afraid or I'm sorry, but.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: "I'm afraid / that seat is taken",
          answer: "I'm afraid that seat is taken",
          after: '.',
        },
        transformItems: [
          {
            id: '102-t1',
            before: '',
            cue: "I'm sorry, but / the kitchen is closed",
            accepted: ["I'm sorry, but the kitchen is closed", 'I am sorry, but the kitchen is closed'],
            displayAnswer: "I'm sorry, but the kitchen is closed",
            after: '.',
          },
          {
            id: '102-t2',
            before: '',
            cue: "I'm afraid / we are out of oat milk",
            accepted: ["I'm afraid we are out of oat milk", "I'm afraid we're out of oat milk", 'I am afraid we are out of oat milk'],
            displayAnswer: "I'm afraid we are out of oat milk",
            after: '.',
          },
          {
            id: '102-t3',
            before: '',
            cue: "I'm sorry, but / you can't film inside",
            accepted: ["I'm sorry, but you can't film inside", 'I am sorry, but you cannot film inside', "I'm sorry, but you cannot film inside"],
            displayAnswer: "I'm sorry, but you can't film inside",
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '102-own',
      cue: "Write one polite request at a cafe, train, or office using Could I or May I, OR one soft refusal with I'm afraid / I'm sorry, but.",
      example: 'Excuse me, could I get a window seat on the Shinkansen, please?',
      placeholder: "e.g. I'm afraid this locker is full, but there are more downstairs.",
      checkRule: {
        groups: [
          ["\\b(can i|could i|may i|i'm afraid|i am afraid|i'm sorry, but|i am sorry, but)\\b"],
        ],
        minWords: 5,
        hint: "Start with Could I / May I / Can I, or soften a no with I'm afraid / I'm sorry, but.",
        success: 'Warm and natural! People love hearing polite cushions in everyday English.',
      },
    },
  },

  /* =====================================================================
   * 103. Three-word everyday actions
   * ===================================================================== */
  {
    id: '103',
    number: 103,
    sectionId: 7,
    stage: 3,
    title: 'Three-word everyday actions',
    subtitle: 'Verb + two small words makes one everyday meaning (catch up with, get along with).',
    patternPreview: 'run out of, look up to, put up with',
    coverLeft: 'assets/grammar/ch-103-a.jpg',
    coverRight: 'assets/grammar/ch-103-b.jpg',
    searchTerms:
      '103 103 three-word everyday actions run out of, look up to, put up with 1. verb + two small words makes one everyday meaning (catch up with, get along with). 2. keep all three glued together even with it / them / her (run out of it)',
    colorKey: {
      aLabel: 'Three-word action',
      bLabel: 'Target at the end (never inside)',
    },
    points: [
      {
        number: 1,
        title: 'Verb + two small words = one natural meaning',
        explain:
          'Some everyday verbs pair with two small words to build one clear meaning, like run out of or catch up with.',
        image: {
          src: 'assets/grammar/ch-103-a.jpg',
          alt: 'Two friends laughing over iced lattes at a sunlit Tokyo neighborhood cafe table',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'We ' },
              { text: 'ran out of', tone: 'a', arrow: 'have none left', align: 'right' },
              { text: ' oat milk, so I am ' },
              { text: 'catching up with', tone: 'a', arrow: 'reconnecting', align: 'left' },
              { text: ' ' },
              { text: 'Hana', tone: 'b' },
              { text: ' at the cafe.' },
            ],
          },
          {
            parts: [
              { text: 'Ken really ' },
              { text: 'gets along with', tone: 'a', arrow: 'friendly with', align: 'right' },
              { text: ' ' },
              { text: 'his new Tokyo team', tone: 'b', arrow: 'always after all 3', align: 'left', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Six high-value three-word actions to know',
          headers: [
            { label: 'Three-word action', tone: 'a' },
            { label: 'Plain meaning' },
            { label: 'Everyday example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'run out of', tone: 'a' },
              { text: 'have zero left' },
              { text: 'ran out of green tea', tone: 'b' },
            ],
            [
              { text: 'catch up with', tone: 'a' },
              { text: 'chat and share news' },
              { text: 'catch up with Yuki', tone: 'b' },
            ],
            [
              { text: 'get along with', tone: 'a' },
              { text: 'have a good bond' },
              { text: 'gets along with everyone', tone: 'b' },
            ],
            [
              { text: 'put up with / look up to', tone: 'a' },
              { text: 'tolerate / admire' },
              { text: 'put up with the humidity', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'I really ' },
              { text: 'look up to', tone: 'a' },
              { text: ' ' },
              { text: 'my older sister', tone: 'b' },
              { text: ' for starting her own bakery.' },
            ],
          },
          {
            parts: [
              { text: 'How do you ' },
              { text: 'put up with', tone: 'a' },
              { text: ' ' },
              { text: 'the packed 8 AM train', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Sora ' },
              { text: 'came up with', tone: 'a' },
              { text: ' ' },
              { text: 'a clever slogan', tone: 'b' },
              { text: ' during lunch.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are we stopping at the convenience store?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'We ' },
              { text: 'ran out of', tone: 'a' },
              { text: ' ' },
              { text: 'coffee beans', tone: 'b' },
              { text: ' this morning!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Never split all three, even with it / them / her',
        explain:
          'Keep all three words glued together in order. Even it, them, him, or her goes right at the end.',
        image: {
          src: 'assets/grammar/ch-103-b.jpg',
          alt: 'A woman tipping an empty oat milk carton over her coffee mug in a bright kitchen',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Summer humidity is tough, so I just ' },
              { text: 'put up with', tone: 'a', arrow: 'stay glued', align: 'left' },
              { text: ' ' },
              { text: 'it', tone: 'b', arrow: 'at the end', align: 'left', pos: 'top' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'My boss is awesome, and everyone ' },
              { text: 'looks up to', tone: 'a', arrow: 'keep all 3', align: 'left' },
              { text: ' ' },
              { text: 'her', tone: 'b', arrow: 'never inside', align: 'left', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Unlike two-word "pick it up," NEVER split a three-word action! Always keep it / them / her after all three words ("put up with it," "run out of it," never "put it up with").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Where is the soy sauce? Oh, we ' },
              { text: 'ran out of', tone: 'a' },
              { text: ' ' },
              { text: 'it', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Taro is visiting from Osaka, so I am ' },
              { text: 'catching up with', tone: 'a' },
              { text: ' ' },
              { text: 'him', tone: 'b' },
              { text: ' tonight.' },
            ],
          },
          {
            parts: [
              { text: 'Our neighbors are so kind; we ' },
              { text: 'get along with', tone: 'a' },
              { text: ' ' },
              { text: 'them', tone: 'b' },
              { text: ' great.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you buy more rice?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! We nearly ' },
              { text: 'ran out of', tone: 'a' },
              { text: ' ' },
              { text: 'it', tone: 'b' },
              { text: ' last night.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Stress the middle word aloud',
        explain:
          'When you speak, lift your voice slightly on the middle word: run OUT of, look UP to, put UP with.',
        heroes: [
          {
            parts: [
              { text: 'I really look ' },
              { text: 'UP', tone: 'a', arrow: 'lift voice here', align: 'right' },
              { text: ' to my mentor, and we get ' },
              { text: 'ALONG', tone: 'a', arrow: 'middle beat', align: 'left' },
              { text: ' with each other well.' },
            ],
          },
          {
            parts: [
              { text: 'Hana came ' },
              { text: 'UP', tone: 'a', arrow: 'main beat', align: 'right' },
              { text: ' with a great weekend plan for Kyoto.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In fast speech, the last small word ("of," "with," "to") almost disappears ("run OUTTA milk"). Lifting your voice on the middle word ("run OUT of," "come UP with") makes the meaning instantly clear.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'We ran ' },
              { text: 'OUT', tone: 'a' },
              { text: ' of time before the museum closed.' },
            ],
          },
          {
            parts: [
              { text: "Let's catch " },
              { text: 'UP', tone: 'a' },
              { text: ' with Sam over ramen on Friday.' },
            ],
          },
          {
            parts: [
              { text: "I can't put " },
              { text: 'UP', tone: 'a' },
              { text: ' with this squeaky apartment fan anymore!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Who came ' },
              { text: 'UP', tone: 'a' },
              { text: ' with this cafe spot?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Mina did! I always look ' },
              { text: 'UP', tone: 'a' },
              { text: ' to her taste in coffee.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Pair a verb with two small words for one everyday meaning ("run out of," "catch up with," "get along with").',
      'Keep all three words glued together, putting "it," "them," or "her" at the very end ("put up with it").',
      'Lift your voice slightly on the middle word aloud ("run OUT of," "look UP to," "come UP with").',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Pick the matching three-word action',
        instruction: 'Tap the three-word action that matches the scene.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why did you walk to the store?',
          before: 'We',
          options: ['ran out of', 'looked up to'],
          circled: 'ran out of',
          after: 'eggs for breakfast.',
        },
        slashItems: [
          {
            id: '103-s1',
            speakerA: 'What are your plans with Yuki tonight?',
            before: 'We are going to',
            options: ['catch up with', 'run out of', 'put up with'],
            correct: 'catch up with',
            after: 'our college friends in Shibuya.',
          },
          {
            id: '103-s2',
            speakerA: 'Do you like your new roommates?',
            before: 'Yes! I really',
            options: ['get along with', 'run out of', 'come up with'],
            correct: 'get along with',
            after: 'both of them.',
          },
          {
            id: '103-s3',
            speakerA: 'Who designed that neat train poster?',
            before: 'Aoi',
            options: ['came up with', 'put up with', 'ran out of'],
            correct: 'came up with',
            after: 'the whole concept herself.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Keep all three words glued before it / them / her',
        instruction: 'Type the three-word action + pronoun in the right order.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The noise is annoying, but I',
          cue: 'put up with / it',
          answer: 'put up with it',
          after: '.',
        },
        transformItems: [
          {
            id: '103-t1',
            before: 'There is no matcha left because we',
            cue: 'ran out of / it',
            accepted: ['ran out of it'],
            displayAnswer: 'ran out of it',
            after: 'yesterday.',
          },
          {
            id: '103-t2',
            before: 'My grandmother is so brave; I really',
            cue: 'look up to / her',
            accepted: ['look up to her'],
            displayAnswer: 'look up to her',
            after: '.',
          },
          {
            id: '103-t3',
            before: 'Our Osaka coworkers are visiting, so let us',
            cue: 'catch up with / them',
            accepted: ['catch up with them'],
            displayAnswer: 'catch up with them',
            after: 'at lunch.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Spot the exact middle small word',
        instruction: 'Tap the right middle word to complete each phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'We ran',
          options: ['out', 'up'],
          circled: 'out',
          after: 'of time before the gate closed.',
        },
        slashItems: [
          {
            id: '103-s4',
            speakerA: 'Why do you admire Coach Sato?',
            before: 'Everyone looks',
            options: ['up', 'out', 'along'],
            correct: 'up',
            after: 'to him because he stays calm.',
          },
          {
            id: '103-s5',
            speakerA: 'Is Tokyo summer really that humid?',
            before: 'Yes, you just have to put',
            options: ['up', 'out', 'in'],
            correct: 'up',
            after: 'with it until September.',
          },
          {
            id: '103-s6',
            speakerA: 'Do Ren and Maya work well together?',
            before: 'Totally! They get',
            options: ['along', 'up', 'out'],
            correct: 'along',
            after: 'with each other effortlessly.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '103-own',
      cue: 'Write one true sentence using run out of, catch up with, get along with, look up to, put up with, or come up with.',
      example: 'I am catching up with my college friend at a Shibuya cafe this weekend.',
      placeholder: 'e.g. We ran out of coffee this morning, so I bought iced latte.',
      checkRule: {
        groups: [
          [
            '\\b(run|runs|ran|running)\\s+out\\s+of\\b',
            '\\b(catch|catches|caught|catching)\\s+up\\s+with\\b',
            '\\b(get|gets|got|getting)\\s+along\\s+with\\b',
            '\\b(look|looks|looked|looking)\\s+up\\s+to\\b',
            '\\b(put|puts|putting)\\s+up\\s+with\\b',
            '\\b(come|comes|came|coming)\\s+up\\s+with\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use a three-word action like run out of, catch up with, get along with, look up to, or put up with.',
        success: 'Natural rhythm! Lift your voice slightly on the middle word when you say it aloud.',
      },
    },
  },

  /* =====================================================================
   * 104. Short check-in tags for any action + pitch
   * ===================================================================== */
  {
    id: '104',
    number: 104,
    sectionId: 7,
    stage: 3,
    title: 'Short check-in tags for any action + pitch',
    subtitle: "Echo action verbs with don't / doesn't / didn't.",
    patternPreview: "didn't you?, shouldn't we?",
    coverLeft: 'assets/grammar/ch-104-a.jpg',
    coverRight: 'assets/grammar/ch-104-b.jpg',
    searchTerms:
      "104 104 short check-in tags for any action + pitch didn't you?, shouldn't we? 1. echo action verbs with don't / doesn't / didn't. 2. repeat helper verbs (should / could / would / have) in opposite polarity. 3. rising voice = genuine check",
    colorKey: {
      aLabel: 'Main action or helper',
      bLabel: 'Opposite tag ending',
    },
    points: [
      {
        number: 1,
        title: "Echo action verbs with don't, doesn't, didn't",
        explain:
          "When a sentence has a regular action verb, echo it with do, does, or did in the opposite form.",
        image: {
          src: 'assets/grammar/ch-104-a.jpg',
          alt: 'Two friends holding Shinkansen tickets while checking the departure board at Tokyo Station',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'You ' },
              { text: 'booked', tone: 'a', arrow: 'past action', align: 'right' },
              { text: ' the Shinkansen seats for Kyoto, ' },
              { text: "didn't you", tone: 'b', arrow: 'echo with did', align: 'left' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'lives', tone: 'a', arrow: 'he + -s action', align: 'right' },
              { text: ' near Meguro Station, ' },
              { text: "doesn't he", tone: 'b', arrow: 'echo with does', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never default to "isn\'t it?" after action verbs! Match the action: "You like ramen, don\'t you?" and "She went to Nara, didn\'t she?"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: 'like', tone: 'a' },
              { text: ' spicy miso ramen, ' },
              { text: "don't you", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'This bus ' },
              { text: "doesn't stop", tone: 'a' },
              { text: ' at Haneda, ' },
              { text: 'does it', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "didn't forget", tone: 'a' },
              { text: ' our rail passes, ' },
              { text: 'did we', tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'You ' },
              { text: 'brought', tone: 'a' },
              { text: ' your Suica card, ' },
              { text: "didn't you", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I did! Right here in my coat pocket.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Repeat helper verbs in the opposite form',
        explain:
          'When your line already uses a helper like should, can, will, would, or have, repeat that helper flipped.',
        image: {
          src: 'assets/grammar/ch-104-b.jpg',
          alt: 'Travelers smiling and checking their watches beside a gleaming bullet train on platform fourteen',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'We ' },
              { text: "shouldn't", tone: 'a', arrow: 'negative helper', align: 'right' },
              { text: ' miss the 8:10 train, ' },
              { text: 'should we', tone: 'b', arrow: 'flip to positive', align: 'left' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'has', tone: 'a', arrow: 'helper have/has', align: 'right' },
              { text: ' been to Hokkaido before, ' },
              { text: "hasn't she", tone: 'b', arrow: 'flip to negative', align: 'left' },
              { text: '?' },
            ],
          },
        ],
        build: {
          caption: 'Echo the exact helper or action family',
          headers: [
            { label: 'Main sentence', tone: 'a' },
            { label: 'Opposite tag', tone: 'b' },
          ],
          rows: [
            [
              { text: 'You drink iced tea,', tone: 'a' },
              { text: "don't you?", tone: 'b' },
            ],
            [
              { text: 'Ren packed the chargers,', tone: 'a' },
              { text: "didn't he?", tone: 'b' },
            ],
            [
              { text: 'We should leave now,', tone: 'a' },
              { text: "shouldn't we?", tone: 'b' },
            ],
            [
              { text: "They won't be late,", tone: 'a' },
              { text: 'will they?', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sam ' },
              { text: 'can', tone: 'a' },
              { text: ' read train maps fast, ' },
              { text: "can't he", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: "haven't", tone: 'a' },
              { text: ' tried yuzu sorbet yet, ' },
              { text: 'have you', tone: 'b' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: 'would', tone: 'a' },
              { text: ' love this pottery market, ' },
              { text: "wouldn't she", tone: 'b' },
              { text: '?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'We ' },
              { text: 'should', tone: 'a' },
              { text: ' grab bento boxes before boarding, ' },
              { text: "shouldn't we", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Good idea! The shop right by the gate is fast.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Rising voice = real check; falling voice = warm chat',
        explain:
          'Lift your voice on the tag when you genuinely need an answer. Drop it when you expect warm agreement.',
        heroes: [
          {
            parts: [
              { text: 'The locker closes at ten, ' },
              { text: "doesn't it?", tone: 'b', arrow: 'voice up: not sure', align: 'left' },
            ],
          },
          {
            parts: [
              { text: 'Kyoto looks gorgeous in autumn, ' },
              { text: "doesn't it?", tone: 'b', arrow: 'voice down: agree!', align: 'left' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Your pitch changes the whole goal: voice UP ("closes at ten, doesn\'t it?") asks a real question; voice DOWN ("gorgeous in autumn, doesn\'t it?") invites a friendly nod. In casual US chat, people often just say "right?"',
        },
        moreExamples: [
          {
            parts: [
              { text: 'You ' },
              { text: 'locked', tone: 'a' },
              { text: ' the balcony door, ' },
              { text: "didn't you", tone: 'b' },
              { text: '? (voice up: genuinely checking)' },
            ],
          },
          {
            parts: [
              { text: 'That curry bread ' },
              { text: 'smells', tone: 'a' },
              { text: ' amazing, ' },
              { text: "doesn't it", tone: 'b' },
              { text: '? (voice down: sharing a smile)' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'had', tone: 'a' },
              { text: ' such a fun weekend, ' },
              { text: "didn't we", tone: 'b' },
              { text: '? (voice down: warm agreement)' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'This iced matcha ' },
              { text: 'hits', tone: 'a' },
              { text: ' the spot after walking, ' },
              { text: "doesn't it", tone: 'b' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Totally! Best break of the day.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Echo regular actions with opposite do, does, or did ("You booked the seats, didn\'t you?").',
      'Repeat helper verbs like should, can, will, or have in the opposite form ("shouldn\'t miss it, should we?").',
      'Lift your voice on the tag to really check; drop your voice to invite warm agreement.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: "Echo action verbs with do / does / did",
        instruction: 'Tap the tag that matches the action verb.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Double-checking our Kyoto trip:',
          before: 'You booked the Shinkansen seats,',
          options: ["didn't you?", "isn't it?"],
          circled: "didn't you?",
          after: '',
        },
        slashItems: [
          {
            id: '104-s1',
            speakerA: 'Choosing dinner near Shibuya:',
            before: 'Haruka loves spicy miso ramen,',
            options: ["doesn't she?", "isn't she?", "don't she?"],
            correct: "doesn't she?",
            after: '',
          },
          {
            id: '104-s2',
            speakerA: 'Checking a commuter route:',
            before: 'You take the Yamanote Line to work,',
            options: ["don't you?", "aren't you?", "didn't you?"],
            correct: "don't you?",
            after: '',
          },
          {
            id: '104-s3',
            speakerA: 'Checking the station map:',
            before: "This bus doesn't stop at Tokyo Tower,",
            options: ['does it?', 'is it?', 'did it?'],
            correct: 'does it?',
            after: '',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Flip helper verbs in tags',
        instruction: 'Type the short opposite tag ending.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "We shouldn't miss the 8:10 train,",
          cue: 'tag',
          answer: 'should we?',
        },
        transformItems: [
          {
            id: '104-t1',
            before: 'Mina can speak Korean,',
            cue: 'tag',
            accepted: ["can't she", "can't she?"],
            displayAnswer: "can't she?",
          },
          {
            id: '104-t2',
            before: "They won't close before nine,",
            cue: 'tag',
            accepted: ['will they', 'will they?'],
            displayAnswer: 'will they?',
          },
          {
            id: '104-t3',
            before: 'Taro has visited Sapporo before,',
            cue: 'tag',
            accepted: ["hasn't he", "hasn't he?"],
            displayAnswer: "hasn't he?",
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Match pitch to meaning',
        instruction: 'Tap whether your voice rises (unsure) or falls (warm agreement).',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Looking at bright pink blossoms together:',
          before: "Spring in Kyoto feels wonderful, doesn't it? -> Voice goes",
          options: ['down (warm agreement)', 'up (not sure)'],
          circled: 'down (warm agreement)',
          after: '.',
        },
        slashItems: [
          {
            id: '104-s4',
            speakerA: 'Worrying outside your apartment door:',
            before: "You locked the balcony window, didn't you? -> Voice goes",
            options: ['up (real check)', 'down (warm agreement)'],
            correct: 'up (real check)',
            after: '.',
          },
          {
            id: '104-s5',
            speakerA: 'Sipping rich hot ramen on a snowy night:',
            before: "This broth tastes incredible, doesn't it? -> Voice goes",
            options: ['down (warm agreement)', 'up (real check)'],
            correct: 'down (warm agreement)',
            after: '.',
          },
          {
            id: '104-s6',
            speakerA: 'Unsure about the airport shuttle time:',
            before: "The bus leaves from stop four, doesn't it? -> Voice goes",
            options: ['up (real check)', 'down (warm agreement)'],
            correct: 'up (real check)',
            after: '.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '104-own',
      cue: "Write one check-in sentence about an action or plan using a tag like don't you?, didn't you?, shouldn't we?, or can't he?.",
      example: "We should grab iced coffee before the train leaves, shouldn't we?",
      placeholder: "e.g. You visited Osaka last spring, didn't you?",
      checkRule: {
        groups: [
          [
            "\\b(don't|doesn't|didn't|shouldn't|couldn't|wouldn't|can't|won't|haven't|hasn't)\\s+(you|we|they|he|she|it|i)\\b",
            '\\b(do|does|did|should|could|would|can|will|have|has)\\s+(you|we|they|he|she|it|i)\\s*\\??$',
          ],
        ],
        minWords: 5,
        hint: "End with an action or helper tag like didn't you?, don't you?, or shouldn't we?.",
        success: 'Nice tag! Practice saying it once rising (unsure) and once falling (warm chat).',
      },
    },
  },
]
