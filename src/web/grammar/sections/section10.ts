import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 142. by myself vs. emphatic myself, and set phrases
   * ===================================================================== */
  {
    id: '142',
    number: 142,
    sectionId: 10,
    stage: 4,
    title: 'by myself vs. emphatic myself, and set phrases',
    subtitle: 'by myself = alone, no company (ate dinner by herself).',
    patternPreview: 'alone vs. personally',
    coverLeft: 'assets/grammar/ch-142-a.jpg',
    coverRight: 'assets/grammar/ch-142-b.jpg',
    searchTerms:
      '142 142 by myself vs. emphatic myself, and set phrases alone vs. personally 1. by myself = alone, no company (ate dinner by herself). 2. emphatic myself / herself = personally, without outside help (painted the wall herself). 3. natural',
    colorKey: {
      aLabel: 'Alone (by -self)',
      bLabel: 'Personally / Set phrase',
    },
    points: [
      {
        number: 1,
        title: 'by myself = alone, with no company',
        explain:
          'Add by before myself, yourself, or herself to mean alone with no one else around.',
        image: {
          src: 'assets/grammar/ch-142-a.jpg',
          alt: 'Aoi enjoying a quiet counter dinner alone at a warm Tokyo ramen shop',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Aoi ate lunch ' },
              { text: 'by herself', tone: 'a', arrow: 'alone, no company', align: 'left' },
              { text: ' at the counter near Shibuya Station.' },
            ],
          },
          {
            parts: [
              { text: 'Ken traveled to Kyoto ' },
              { text: 'by himself', tone: 'a', arrow: 'solo trip', align: 'left' },
              { text: ' last weekend.' },
            ],
          },
        ],
        build: {
          caption: 'Add by for "alone" vs. drop by for "personally"',
          headers: [
            { label: 'Alone (by + -self)', tone: 'a' },
            { label: 'Personally (-self)', tone: 'b' },
            { label: 'Plain meaning' },
          ],
          rows: [
            [
              { text: 'lived by myself', tone: 'a' },
              { text: 'fixed it myself', tone: 'b' },
              { text: 'solo vs. with my own hands' },
            ],
            [
              { text: 'ate by herself', tone: 'a' },
              { text: 'painted it herself', tone: 'b' },
              { text: 'no company vs. no outside help' },
            ],
            [
              { text: 'sat by himself', tone: 'a' },
              { text: 'built it himself', tone: 'b' },
              { text: 'alone vs. DIY' },
            ],
            [
              { text: 'stayed by themselves', tone: 'a' },
              { text: 'planned it themselves', tone: 'b' },
              { text: 'nobody else vs. did the work' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ren likes studying ' },
              { text: 'by himself', tone: 'a' },
              { text: ' at a quiet cafe on Sundays.' },
            ],
          },
          {
            parts: [
              { text: 'Did you go to the art museum in Ueno ' },
              { text: 'by yourself', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            parts: [
              { text: 'Mina lives ' },
              { text: 'by herself', tone: 'a' },
              { text: ' in a sunny apartment in Meguro.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Who did you hike Mount Takao with?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nobody! I actually went ' },
              { text: 'by myself', tone: 'a' },
              { text: ' early Saturday morning.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'myself / herself = personally, no outside help',
        explain:
          'Drop by to mean personally, doing a job with your own hands and no help.',
        image: {
          src: 'assets/grammar/ch-142-b.jpg',
          alt: 'Aoi painting her apartment hallway wall with a roller by her own hands',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Aoi painted the entire apartment hallway ' },
              { text: 'herself', tone: 'b', arrow: 'personally, DIY', align: 'right' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The chef ' },
              { text: 'himself', tone: 'b', arrow: 'in person', align: 'right' },
              { text: ' brought out our bowls of hot miso ramen.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Keep by myself (alone) separate from myself (personally, without help). Also never leave enjoy bare: say "enjoy yourself" or "enjoy the show," not just "I enjoyed."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sam built that wooden bookshelf ' },
              { text: 'himself', tone: 'b' },
              { text: ' over the weekend.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka wrote and edited the whole video ' },
              { text: 'herself', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: 'myself', tone: 'b' },
              { text: ' prefer walking to the station when it is cool.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Your new curtains look amazing! Did you hire someone?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, Yuki measured and hung them ' },
              { text: 'herself', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Everyday set phrases with -self',
        explain:
          'Some everyday actions naturally pair with myself, yourself, or herself as a set phrase.',
        heroes: [
          {
            parts: [
              { text: 'Take a few days to ' },
              { text: 'familiarize yourself with', tone: 'b', arrow: 'get to know', align: 'left' },
              { text: ' the Osaka train lines.' },
            ],
          },
          {
            parts: [
              { text: 'Hana ' },
              { text: 'found herself', tone: 'b', arrow: 'ended up unexpectedly', align: 'right' },
              { text: ' humming the station jingle all week.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In friendly speech, "Help yourself!" means "Please take as much as you like," not "do it alone." Hosts also say "Make yourself at home" to tell guests to relax.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Please ' },
              { text: 'make yourself at home', tone: 'b' },
              { text: ' while I brew some green tea.' },
            ],
          },
          {
            parts: [
              { text: 'Did you ' },
              { text: 'enjoy yourself', tone: 'b' },
              { text: ' at the summer fireworks festival?' },
            ],
          },
          {
            parts: [
              { text: 'Please ' },
              { text: 'help yourself', tone: 'b' },
              { text: ' to the rice crackers on the table.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Thanks for inviting me over to your new place in Kichijoji.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Of course! ' },
              { text: 'Make yourself at home', tone: 'b' },
              { text: ' and ' },
              { text: 'help yourself', tone: 'b' },
              { text: ' to iced barley tea.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Add by before -self to mean alone with no company (ate lunch by herself).',
      'Drop by to mean personally with no outside help (painted the wall herself).',
      'Keep set phrases whole: enjoy yourself, help yourself, and make yourself at home.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Alone with by + -self',
        instruction: 'Tap the choice that matches the meaning.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did anyone go with you to Kamakura?',
          before: 'No, I spent the afternoon at the beach',
          options: ['by myself', 'myself'],
          circled: 'by myself',
          after: '.',
        },
        slashItems: [
          {
            id: '142-s1',
            speakerA: 'Does Sora have roommates?',
            before: 'No, she lives',
            options: ['by herself', 'herself'],
            correct: 'by herself',
            after: 'near Nakano Station.',
          },
          {
            id: '142-s2',
            speakerA: 'Where is Taro eating lunch?',
            before: 'He is sitting',
            options: ['by himself', 'himself'],
            correct: 'by himself',
            after: 'at the window counter.',
          },
          {
            id: '142-s3',
            speakerA: 'Are Ken and Maya bringing friends?',
            before: 'No, they want to hike',
            options: ['by themselves', 'themselves'],
            correct: 'by themselves',
            after: 'this morning.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Personally, without help',
        instruction: 'Type the right -self word (without by) to show someone did it personally.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Aoi painted the hallway',
          cue: 'she, personally',
          answer: 'herself',
        },
        transformItems: [
          {
            id: '142-t1',
            before: 'Ken repaired his old bicycle',
            cue: 'he, personally',
            accepted: ['himself'],
            displayAnswer: 'himself',
          },
          {
            id: '142-t2',
            before: 'We organized the whole Kyoto trip',
            cue: 'we, personally',
            accepted: ['ourselves'],
            displayAnswer: 'ourselves',
          },
          {
            id: '142-t3',
            before: 'I baked this matcha pound cake',
            cue: 'I, personally',
            accepted: ['myself'],
            displayAnswer: 'myself',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Everyday set phrases',
        instruction: 'Tap the natural phrase to complete each chat.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How was the jazz concert in Roppongi?',
          before: 'It was great! We really',
          options: ['enjoyed ourselves', 'enjoyed'],
          circled: 'enjoyed ourselves',
          after: '.',
        },
        slashItems: [
          {
            id: '142-s4',
            speakerA: 'Is the new office software tricky?',
            before: 'Give it a day to',
            options: ['familiarize yourself with', 'familiarize by yourself'],
            correct: 'familiarize yourself with',
            after: 'the shortcuts.',
          },
          {
            id: '142-s5',
            speakerA: 'Do you miss Tokyo snacks?',
            before: 'Yes! I often',
            options: ['find myself', 'find by myself'],
            correct: 'find myself',
            after: 'craving convenience store onigiri.',
          },
          {
            id: '142-s6',
            speakerA: 'These warm towels smell so nice.',
            before: 'Please',
            options: ['help yourself', 'help by yourself'],
            correct: 'help yourself',
            after: 'to another cup of tea, too.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '142-own',
      cue: 'Write one sentence about something you like doing by yourself OR something you made or fixed yourself.',
      example: 'I love visiting quiet bookstores by myself, and I cooked curry myself last night.',
      placeholder: 'e.g. I like walking by myself, or I fixed my bike myself.',
      checkRule: {
        groups: [
          [
            '\\bby\\s+(myself|yourself|himself|herself|ourselves|themselves)\\b',
            '\\b(myself|yourself|himself|herself|ourselves|themselves)\\b',
          ],
        ],
        minWords: 4,
        hint: 'Use by myself (alone) or myself (personally) in a short natural sentence.',
        success: 'Clear and natural! You nailed the difference between alone and DIY.',
      },
    },
  },

  /* =====================================================================
   * 143. Actions whose meaning flips between to and -ing
   * ===================================================================== */
  {
    id: '143',
    number: 143,
    sectionId: 10,
    stage: 4,
    title: 'Actions whose meaning flips between to and -ing',
    subtitle: 'start / continue stay the same either way.',
    patternPreview: 'stop, remember, forget, try',
    coverLeft: 'assets/grammar/ch-143-a.jpg',
    coverRight: 'assets/grammar/ch-143-b.jpg',
    searchTerms:
      '143 143 actions whose meaning flips between to and -ing stop, remember, forget, try 1. start / continue stay the same either way. 2. with stop / remember / forget, -ing looks back at an ongoing habit or memory, while to points to a task (stoppe',
    colorKey: {
      aLabel: 'To + verb (goal / effort)',
      bLabel: '-ing (memory / habit / test)',
    },
    points: [
      {
        number: 1,
        title: 'start, begin, and continue: same meaning',
        explain:
          'Start, begin, and continue keep the same meaning with either to + verb or -ing.',
        image: {
          src: 'assets/grammar/ch-143-a.jpg',
          alt: 'Yuki pausing outside a Tokyo station to check her phone in light rain',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'It started ' },
              { text: 'to rain', tone: 'a', arrow: 'same meaning', align: 'right' },
              { text: ' just as we left the station.' },
            ],
          },
          {
            parts: [
              { text: 'It started ' },
              { text: 'raining', tone: 'b', arrow: 'same meaning', align: 'right' },
              { text: ' just as we left the station.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Ken continued ' },
              { text: 'to study', tone: 'a' },
              { text: ' / ' },
              { text: 'studying', tone: 'b' },
              { text: ' on the Shinkansen to Osaka.' },
            ],
          },
          {
            parts: [
              { text: 'Cherry blossoms begin ' },
              { text: 'to bloom', tone: 'a' },
              { text: ' / ' },
              { text: 'blooming', tone: 'b' },
              { text: ' in late March.' },
            ],
          },
          {
            parts: [
              { text: 'Mina started ' },
              { text: 'to jog', tone: 'a' },
              { text: ' / ' },
              { text: 'jogging', tone: 'b' },
              { text: ' by the Sumida River.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'When did Ren start ' },
              { text: 'learning', tone: 'b' },
              { text: ' to brew pour-over coffee?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He started ' },
              { text: 'to practice', tone: 'a' },
              { text: ' right after moving to Kyoto.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'stop, remember, and forget flip meaning',
        explain:
          'With stop, remember, and forget, -ing looks back at an action, while to points to a task.',
        image: {
          src: 'assets/grammar/ch-143-b.jpg',
          alt: 'A warm cup of coffee beside keys on an apartment entryway shelf',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Yuki stopped ' },
              { text: 'to check', tone: 'a', arrow: 'paused for a task', align: 'right' },
              { text: ' her phone, then forgot ' },
              { text: 'to lock', tone: 'a', arrow: 'missed a task', align: 'left' },
              { text: ' the balcony door.' },
            ],
          },
          {
            parts: [
              { text: 'Ken stopped ' },
              { text: 'drinking', tone: 'b', arrow: 'quit a habit', align: 'right' },
              { text: ' soda, and he still remembers ' },
              { text: 'seeing', tone: 'b', arrow: 'past memory', align: 'left' },
              { text: ' Fuji at dawn.' },
            ],
          },
        ],
        build: {
          caption: 'How meaning shifts between to + verb and -ing',
          headers: [
            { label: 'Verb' },
            { label: '+ to + verb (task ahead)', tone: 'a' },
            { label: '+ -ing (habit or memory)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'stop' },
              { text: 'stopped to buy coffee (paused)', tone: 'a' },
              { text: 'stopped buying coffee (quit)', tone: 'b' },
            ],
            [
              { text: 'remember' },
              { text: 'remembered to tap Suica (did task)', tone: 'a' },
              { text: 'remembered tapping Suica (recall)', tone: 'b' },
            ],
            [
              { text: 'forget' },
              { text: 'forgot to lock the door (missed)', tone: 'a' },
              { text: "won't forget visiting Nara (memory)", tone: 'b' },
            ],
            [
              { text: 'try' },
              { text: 'tried to open the lid (hard effort)', tone: 'a' },
              { text: 'tried heating the lid (experiment)', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Picture a time arrow: -ing points backward to a memory or an ongoing habit you quit; to points forward to a goal or task on your checklist.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Please remember ' },
              { text: 'to charge', tone: 'a' },
              { text: ' your IC card before rush hour.' },
            ],
          },
          {
            parts: [
              { text: "I'll never forget " },
              { text: 'eating', tone: 'b' },
              { text: ' fresh melon in Sapporo.' },
            ],
          },
          {
            parts: [
              { text: 'On the walk home, we stopped ' },
              { text: 'to grab', tone: 'a' },
              { text: ' warm taiyaki.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you remember ' },
              { text: 'to turn off', tone: 'a' },
              { text: ' the air conditioner?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I clearly remember ' },
              { text: 'pressing', tone: 'b' },
              { text: ' the button before putting on my shoes.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'try + -ing (experiment) vs. try + to (effort)',
        explain:
          'Use try + -ing to test an idea, and try + to for something hard to do.',
        heroes: [
          {
            parts: [
              { text: 'If the ticket machine freezes, try ' },
              { text: 'tapping', tone: 'b', arrow: 'test an idea', align: 'left' },
              { text: ' English mode.' },
            ],
          },
          {
            parts: [
              { text: 'Sora tried ' },
              { text: 'to lift', tone: 'a', arrow: 'hard effort', align: 'right' },
              { text: ' the heavy suitcase onto the train rack.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday talk, "try + -ing" is easy to do as a quick test ("try restarting it"). "Try to" means you push hard and might fail ("tried to lift it").',
        },
        moreExamples: [
          {
            parts: [
              { text: "Can't sleep? Try " },
              { text: 'drinking', tone: 'b' },
              { text: ' warm roasted green tea.' },
            ],
          },
          {
            parts: [
              { text: 'Taro tried ' },
              { text: 'to catch', tone: 'a' },
              { text: ' the express train, but the doors closed.' },
            ],
          },
          {
            parts: [
              { text: 'Try ' },
              { text: 'taking', tone: 'b' },
              { text: ' the back alley to skip the Shibuya crowd.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'I tried ' },
              { text: 'to get', tone: 'a' },
              { text: ' reservations at that ramen bar, but the site was full.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Try ' },
              { text: 'going', tone: 'b' },
              { text: ' right at 11:30 on a weekday instead.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Start, begin, and continue mean the same thing with to + verb or -ing.',
      'With stop, remember, and forget, -ing looks back (quit or memory); to points to a task.',
      'Use try + -ing to test an idea, and try + to for a hard effort.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Same meaning with start / continue',
        instruction: 'Tap the option that shows whether the meaning changes.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'It started to snow in Sapporo.',
          before: 'Using "started snowing" keeps the',
          options: ['same meaning', 'opposite meaning'],
          circled: 'same meaning',
          after: '.',
        },
        slashItems: [
          {
            id: '143-s1',
            speakerA: 'Haruka continued to read on the train.',
            before: 'You can also say "continued reading" with the',
            options: ['same meaning', 'different meaning'],
            correct: 'same meaning',
            after: '.',
          },
          {
            id: '143-s2',
            speakerA: 'The station crowd began to move.',
            before: 'Both "began to move" and',
            options: ['began moving', 'began moved'],
            correct: 'began moving',
            after: 'work naturally.',
          },
          {
            id: '143-s3',
            speakerA: 'When did you start cooking bento?',
            before: 'You can equally say "start',
            options: ['to cook', 'cooked'],
            correct: 'to cook',
            after: 'bento."',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'stop, remember, and forget',
        instruction: 'Tap to + verb (task) or -ing (habit or memory).',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why were you five minutes late?',
          before: 'I stopped',
          options: ['to buy', 'buying'],
          circled: 'to buy',
          after: 'an umbrella at the convenience store.',
        },
        slashItems: [
          {
            id: '143-s4',
            speakerA: 'Do you still drink energy drinks late at night?',
            before: 'No, I stopped',
            options: ['drinking', 'to drink'],
            correct: 'drinking',
            after: 'them last spring.',
          },
          {
            id: '143-s5',
            speakerA: 'Did you bring the Kyoto tickets?',
            before: 'Oh no! I completely forgot',
            options: ['to pack', 'packing'],
            correct: 'to pack',
            after: 'them in my bag.',
          },
          {
            id: '143-s6',
            speakerA: 'Have you ever been to Okinawa?',
            before: 'Yes! I still remember',
            options: ['swimming', 'to swim'],
            correct: 'swimming',
            after: 'in that bright blue water.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'try + -ing vs. try + to',
        instruction: 'Type to + verb (hard effort) or -ing (test an idea).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'If the room feels dry, try',
          cue: 'use / experiment',
          answer: 'using',
          after: 'a small humidifier.',
        },
        transformItems: [
          {
            id: '143-t1',
            before: 'Ken tried',
            cue: 'open / hard effort',
            accepted: ['to open'],
            displayAnswer: 'to open',
            after: 'the stuck apartment window.',
          },
          {
            id: '143-t2',
            before: 'Too salty? Try',
            cue: 'add / test idea',
            accepted: ['adding'],
            displayAnswer: 'adding',
            after: 'a splash of hot water to the broth.',
          },
          {
            id: '143-t3',
            before: 'Mina tried',
            cue: 'finish / hard effort',
            accepted: ['to finish'],
            displayAnswer: 'to finish',
            after: 'the report before the last train.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '143-own',
      cue: 'Write one sentence using stopped to..., stopped -ing, remembered to..., or tried -ing.',
      example: 'On my way to work, I stopped to buy a hot matcha latte.',
      placeholder: 'e.g. I stopped to grab coffee before catching the train.',
      checkRule: {
        groups: [
          [
            '\\b(stop|stops|stopped|remember|remembers|remembered|forget|forgets|forgot|try|tries|tried)\\s+(to\\s+[a-z]+|[a-z]+ing)\\b',
          ],
        ],
        minWords: 4,
        hint: 'Use stop, remember, forget, or try followed by to + verb or an -ing word.',
        success: 'Spot on! You matched the verb ending to the exact meaning.',
      },
    },
  },

  /* =====================================================================
   * 144. Matching boosters to normal vs. extreme words
   * ===================================================================== */
  {
    id: '144',
    number: 144,
    sectionId: 10,
    stage: 4,
    title: 'Matching boosters to normal vs. extreme words',
    subtitle: 'Normal scale (tired, cold, good) takes very / extremely / a bit.',
    patternPreview: 'very cold vs. absolutely freezing',
    coverLeft: 'assets/grammar/ch-144-a.jpg',
    coverRight: 'assets/grammar/ch-144-b.jpg',
    searchTerms:
      '144 144 matching boosters to normal vs. extreme words very cold vs. absolutely freezing 1. normal scale (tired, cold, good) takes very / extremely / a bit. 2. extreme words (exhausted, freezing, amazing) take absolutely / completely / totally. 3. r',
    colorKey: {
      aLabel: 'Normal scale (very / a bit)',
      bLabel: 'Extreme word (absolutely / completely)',
    },
    points: [
      {
        number: 1,
        title: 'Normal describing words: very, extremely, a bit',
        explain:
          'Everyday describing words like tired, cold, or good grow step by step with very, extremely, or a bit.',
        image: {
          src: 'assets/grammar/ch-144-a.jpg',
          alt: 'Hikers bundled in jackets enjoying chilly mountain air near Mount Fuji',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The morning breeze in Hakone was ' },
              { text: 'very cold', tone: 'a', arrow: 'normal scale', align: 'left' },
              { text: ', and we felt ' },
              { text: 'a bit tired', tone: 'a', arrow: 'mild step', align: 'left', pos: 'top' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The new station elevator is ' },
              { text: 'extremely convenient', tone: 'a', arrow: 'high normal scale', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Shinjuku was ' },
              { text: 'very crowded', tone: 'a' },
              { text: ' during Friday evening rush hour.' },
            ],
          },
          {
            parts: [
              { text: 'This yuzu ramen broth is ' },
              { text: 'a bit salty', tone: 'a' },
              { text: ', yet ' },
              { text: 'very tasty', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ren was ' },
              { text: 'extremely nervous', tone: 'a' },
              { text: ' before his Tokyo pitch.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was the highway bus to Nagano ' },
              { text: 'very long', tone: 'a' },
              { text: '?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Only ' },
              { text: 'a bit long', tone: 'a' },
              { text: ', and the seats were ' },
              { text: 'extremely comfortable', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Extreme words: absolutely, completely, totally',
        explain:
          'Extreme words like exhausted, freezing, or amazing already hit the top, so pair them with absolutely, completely, or totally.',
        image: {
          src: 'assets/grammar/ch-144-b.jpg',
          alt: 'Golden sunrise glowing above clouds from the summit of Mount Fuji',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'After the Mount Fuji hike, Haruka was ' },
              { text: 'completely exhausted', tone: 'b', arrow: 'extreme word', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The sunrise above the clouds was ' },
              { text: 'absolutely unforgettable', tone: 'b', arrow: 'top-level booster', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Pair the booster with the right strength',
          headers: [
            { label: 'Normal + very / a bit', tone: 'a' },
            { label: 'Extreme + absolutely / totally', tone: 'b' },
          ],
          rows: [
            [
              { text: 'very cold', tone: 'a' },
              { text: 'absolutely freezing', tone: 'b' },
            ],
            [
              { text: 'very tired', tone: 'a' },
              { text: 'completely exhausted', tone: 'b' },
            ],
            [
              { text: 'very good', tone: 'a' },
              { text: 'absolutely amazing', tone: 'b' },
            ],
            [
              { text: 'very full', tone: 'a' },
              { text: 'totally packed', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never say "very exhausted," "very freezing," or "very amazing." Extreme words already contain "very," so pair them with absolutely, completely, totally, or really.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The platform in Sapporo was ' },
              { text: 'absolutely freezing', tone: 'b' },
              { text: ' at six in the morning.' },
            ],
          },
          {
            parts: [
              { text: 'Our last ramen bowl in Osaka was ' },
              { text: 'totally delicious', tone: 'b' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Trying to park near Shibuya on Saturday is ' },
              { text: 'completely impossible', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How was the fireworks view from the rooftop?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It was ' },
              { text: 'absolutely incredible', tone: 'b' },
              { text: ', though the subway back was ' },
              { text: 'totally packed', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'really (both) and quite (meaning shift)',
        explain:
          'Really works with both groups, while quite means fairly on normal words and completely on extremes.',
        heroes: [
          {
            parts: [
              { text: 'That matcha tart is ' },
              { text: 'really good', tone: 'a', arrow: 'works on normal', align: 'left' },
              { text: ', and the cream is ' },
              { text: 'really amazing', tone: 'b', arrow: 'works on extreme', align: 'left', pos: 'top' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The hike was ' },
              { text: 'quite tiring', tone: 'a', arrow: 'fairly tiring', align: 'right' },
              { text: ', yet the view was ' },
              { text: 'quite extraordinary', tone: 'b', arrow: 'completely amazing', align: 'left', pos: 'top' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'When you are speaking fast and unsure which group a word belongs to, use "really." It sounds natural on both normal words (really tired) and extremes (really exhausted).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sam is ' },
              { text: 'really tired', tone: 'a' },
              { text: ' / ' },
              { text: 'really exhausted', tone: 'b' },
              { text: ' after the night shift.' },
            ],
          },
          {
            parts: [
              { text: 'Today feels ' },
              { text: 'quite warm', tone: 'a' },
              { text: ' for early March.' },
            ],
          },
          {
            parts: [
              { text: 'Finding a quiet seat in that cafe is ' },
              { text: 'quite impossible', tone: 'b' },
              { text: ' on Sundays.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are you sure we can catch the 8:05 express?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, I am ' },
              { text: 'quite certain', tone: 'b' },
              { text: '! The platform is ' },
              { text: 'really close', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Pair normal words like cold or tired with very, extremely, or a bit.',
      'Pair extreme words like freezing or exhausted with absolutely, completely, or totally (never very).',
      'Really works safely with both groups, while quite shifts meaning by word strength.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Boosters for normal describing words',
        instruction: 'Tap the natural booster for each normal word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How was the morning commute?',
          before: 'The train was',
          options: ['very crowded', 'absolutely crowded'],
          circled: 'very crowded',
          after: 'today.',
        },
        slashItems: [
          {
            id: '144-s1',
            speakerA: 'Do you need a jacket tonight?',
            before: 'Yes, the wind off Tokyo Bay is',
            options: ['extremely chilly', 'completely chilly'],
            correct: 'extremely chilly',
            after: '.',
          },
          {
            id: '144-s2',
            speakerA: 'How is the ramen line moving?',
            before: 'It is',
            options: ['a bit slow', 'totally slow'],
            correct: 'a bit slow',
            after: 'right now.',
          },
          {
            id: '144-s3',
            speakerA: 'Did Maya like the ryokan breakfast?',
            before: 'She thought the grilled fish was',
            options: ['very good', 'completely good'],
            correct: 'very good',
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Boosters for extreme words',
        instruction: 'Type absolutely, completely, or totally before each extreme word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'After climbing Mount Fuji, Ken was',
          cue: 'exhausted (boost)',
          answer: 'completely exhausted',
        },
        transformItems: [
          {
            id: '144-t1',
            before: 'The snow wind in Hokkaido was',
            cue: 'freezing (boost)',
            accepted: ['absolutely freezing', 'completely freezing', 'totally freezing'],
            displayAnswer: 'absolutely freezing',
          },
          {
            id: '144-t2',
            before: 'The autumn leaves in Kyoto looked',
            cue: 'stunning (boost)',
            accepted: ['absolutely stunning', 'completely stunning', 'totally stunning'],
            displayAnswer: 'absolutely stunning',
          },
          {
            id: '144-t3',
            before: 'By noon, the tiny bakery was',
            cue: 'empty (boost)',
            accepted: ['completely empty', 'totally empty', 'absolutely empty'],
            displayAnswer: 'completely empty',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Using really and quite',
        instruction: 'Tap the best word to match the sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Can really go with both cold and freezing?',
          before: 'Yes, you can say',
          options: ['really freezing', 'very freezing'],
          circled: 'really freezing',
          after: '.',
        },
        slashItems: [
          {
            id: '144-s4',
            speakerA: 'How tired is Yuki after the late shift?',
            before: 'She is',
            options: ['really exhausted', 'very exhausted'],
            correct: 'really exhausted',
            after: 'tonight.',
          },
          {
            id: '144-s5',
            speakerA: 'Was the quiz super hard?',
            before: 'No, it was',
            options: ['quite easy', 'absolutely easy'],
            correct: 'quite easy',
            after: 'actually.',
          },
          {
            id: '144-s6',
            speakerA: 'Are you totally sure about the train time?',
            before: 'Yes, I am',
            options: ['quite sure', 'very impossible'],
            correct: 'quite sure',
            after: 'it leaves at 7:15.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '144-own',
      cue: 'Write one sentence contrasting a normal booster (very / extremely) or using an extreme booster (absolutely / completely / totally).',
      example: 'Our walk in Kyoto was very long, and the temple garden was absolutely amazing.',
      placeholder: 'e.g. Today was absolutely freezing, so I felt completely exhausted.',
      checkRule: {
        groups: [
          [
            '\\b(absolutely|completely|totally)\\s+(freezing|exhausted|amazing|incredible|unforgettable|delicious|packed|impossible|huge|tiny|awful|wonderful|fantastic|stunning|starving|boiling|brilliant|empty|silent|terrifying)\\b',
            '\\b(very|extremely|really)\\s+[a-z]+\\b',
          ],
        ],
        minWords: 4,
        hint: 'Pair very / extremely with a normal word, or absolutely / completely / totally with an extreme word like freezing or amazing.',
        success: 'Natural balance! Your booster matches the strength of your describing word.',
      },
    },
  },

  /* =====================================================================
   * 145. Explaining formal goals and someone else's benefit
   * ===================================================================== */
  {
    id: '145',
    number: 145,
    sectionId: 10,
    stage: 4,
    title: "Explaining formal goals and someone else's benefit",
    subtitle: 'Formal goal: in order to / so as to (and in order not to to avoid something).',
    patternPreview: 'in order (not) to, so that',
    coverLeft: 'assets/grammar/ch-145-a.jpg',
    coverRight: 'assets/grammar/ch-145-b.jpg',
    searchTerms:
      "145 145 explaining formal goals and someone else's benefit in order (not) to, so that 1. formal goal: in order to / so as to (and in order not to to avoid something). 2. full result or another person's benefit: so that + person + can / could / wi",
    colorKey: {
      aLabel: 'Formal goal (in order to)',
      bLabel: 'Other person / result (so that)',
    },
    points: [
      {
        number: 1,
        title: 'Formal goals: in order (not) to / so as (not) to',
        explain:
          'Use in order to or so as to for clear, formal goals, and add not before to to avoid a problem.',
        image: {
          src: 'assets/grammar/ch-145-a.jpg',
          alt: 'Mina reviewing meeting notes early at a clean Tokyo office desk',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'We updated the booking app ' },
              { text: 'in order to', tone: 'a', arrow: 'formal goal', align: 'left' },
              { text: ' cut station wait times.' },
            ],
          },
          {
            parts: [
              { text: 'Ken left early ' },
              { text: 'in order not to', tone: 'a', arrow: 'avoid a problem', align: 'left' },
              { text: ' miss the Shinkansen to Osaka.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the right goal linker for your sentence',
          headers: [
            { label: 'Pattern', tone: 'a' },
            { label: 'What follows', tone: 'b' },
            { label: 'Best moment' },
          ],
          rows: [
            [
              { text: 'in order to / so as to', tone: 'a' },
              { text: 'plain verb (save time)', tone: 'b' },
              { text: 'same person, formal tone' },
            ],
            [
              { text: 'in order not to / so as not to', tone: 'a' },
              { text: 'plain verb (wake anyone)', tone: 'b' },
              { text: 'avoiding a mistake or problem' },
            ],
            [
              { text: 'so that', tone: 'b' },
              { text: 'person + can / could / will / would', tone: 'b' },
              { text: 'helping another person or full result' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never use "for + verb" for a goal: say "in order to test it" or just "to test it," never "for test it." Always put not right before to (in order not to miss it).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'She spoke softly ' },
              { text: 'so as not to', tone: 'a' },
              { text: ' wake the baby on the train.' },
            ],
          },
          {
            parts: [
              { text: 'The store opened an hour earlier ' },
              { text: 'in order to', tone: 'a' },
              { text: ' serve morning commuters.' },
            ],
          },
          {
            parts: [
              { text: 'Please arrive ten minutes early ' },
              { text: 'so as to', tone: 'a' },
              { text: ' check in smoothly.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why did the cafe move the pastry counter near the door?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'They moved it ' },
              { text: 'in order to', tone: 'a' },
              { text: ' speed up takeout orders during rush hour.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "Someone else's benefit: so that + person + helper",
        explain:
          'Use so that + person + can, could, will, or would to show a goal for someone else or a clear result.',
        image: {
          src: 'assets/grammar/ch-145-b.jpg',
          alt: 'Tokyo and Seattle teammates preparing questions together on a video call',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Mina shared the agenda early ' },
              { text: 'so that', tone: 'b', arrow: 'for others', align: 'left' },
              { text: ' the Seattle team ' },
              { text: 'could prepare', tone: 'b', arrow: 'past helper', align: 'left', pos: 'top' },
              { text: ' questions.' },
            ],
          },
          {
            parts: [
              { text: 'I will pin the map link ' },
              { text: 'so that', tone: 'b', arrow: 'clear result', align: 'left' },
              { text: ' everyone ' },
              { text: 'can find', tone: 'b', arrow: 'present helper', align: 'left', pos: 'top' },
              { text: ' the izakaya.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In casual speech, people usually drop "that" and just say "so" ("I\'ll send the link so you can find it"). Save "in order to" for formal writing or clear negative goals.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ren labeled every box ' },
              { text: 'so that', tone: 'b' },
              { text: ' the movers ' },
              { text: 'would know', tone: 'b' },
              { text: ' where to put them.' },
            ],
          },
          {
            parts: [
              { text: 'Save your seat number ' },
              { text: 'so that', tone: 'b' },
              { text: ' you ' },
              { text: "won't have to", tone: 'b' },
              { text: ' search your email.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki translated the menu ' },
              { text: 'so that', tone: 'b' },
              { text: ' Sam ' },
              { text: 'could order', tone: 'b' },
              { text: ' easily.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Thanks for sending the Kyoto slides last night!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No problem! I sent them early ' },
              { text: 'so that', tone: 'b' },
              { text: ' you ' },
              { text: 'could review', tone: 'b' },
              { text: ' the numbers on the train.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use in order (not) to or so as (not) to for clear, formal goals.',
      'Use so that + person + can/could/will/would when the goal helps someone else.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Formal goals with in order (not) to',
        instruction: 'Tap the clean formal goal phrase.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why did you leave your laptop at work?',
          before: 'I left it there',
          options: ['in order not to', 'in order to not'],
          circled: 'in order not to',
          after: 'carry extra weight on the hike.',
        },
        slashItems: [
          {
            id: '145-s1',
            speakerA: 'Why is the clinic adding online booking?',
            before: 'They added it',
            options: ['in order to', 'for'],
            correct: 'in order to',
            after: 'reduce waiting times.',
          },
          {
            id: '145-s2',
            speakerA: 'Why did Aoi take off her shoes so quietly?',
            before: 'She tiptoed inside',
            options: ['so as not to', 'so as to not'],
            correct: 'so as not to',
            after: 'wake her roommate.',
          },
          {
            id: '145-s3',
            speakerA: 'Why did the startup run a weekend test?',
            before: 'They ran it',
            options: ['in order to check', 'for check'],
            correct: 'in order to check',
            after: 'the payment screen.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Someone else's benefit with so that",
        instruction: 'Type so that + person + can / could to complete each sentence.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Mina shared the notes early',
          cue: 'we / could read',
          answer: 'so that we could read',
          after: 'them first.',
        },
        transformItems: [
          {
            id: '145-t1',
            before: 'Ken drew a quick station map',
            cue: 'Sam / could find',
            accepted: ['so that sam could find', 'so sam could find'],
            displayAnswer: 'so that Sam could find',
            after: 'the north exit.',
          },
          {
            id: '145-t2',
            before: 'I will turn down the music',
            cue: 'you / can study',
            accepted: ['so that you can study', 'so you can study'],
            displayAnswer: 'so that you can study',
            after: 'in peace.',
          },
          {
            id: '145-t3',
            before: 'Hana booked window seats',
            cue: 'her parents / could see',
            accepted: ['so that her parents could see', 'so her parents could see'],
            displayAnswer: 'so that her parents could see',
            after: 'Mount Fuji.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '145-own',
      cue: 'Write one sentence explaining a goal using in order (not) to OR so that + person + can / could.',
      example: 'I set two alarms in order not to miss the early train to Kyoto.',
      placeholder: 'e.g. I sent the map early so that my friend could find the cafe.',
      checkRule: {
        groups: [
          [
            '\\b(in order (not )?to|so as (not )?to)\\s+[a-z]+\\b',
            '\\bso that\\s+[a-z]+(\\s+[a-z]+)?\\s+(can|could|will|would|won\'t|wouldn\'t)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use in order (not) to + verb, or so that + person + can / could / will / would.',
        success: 'Super clear! Your goal and who benefits come through right away.',
      },
    },
  },

  /* =====================================================================
   * 146. Imagining a different past
   * ===================================================================== */
  {
    id: '146',
    number: 146,
    sectionId: 10,
    stage: 4,
    title: 'Imagining a different past',
    subtitle: 'Rewind an unreal past: If + had + third form, would / could / might have + third form.',
    patternPreview: 'If I had..., Had we known..., If only',
    coverLeft: 'assets/grammar/ch-146-a.jpg',
    coverRight: 'assets/grammar/ch-146-b.jpg',
    searchTerms:
      "146 146 imagining a different past if i had..., had we known..., if only 1. rewind an unreal past: if + had + third form, would / could / might have + third form (would've). 2. formal shortcut: drop if and flip had up front (had we c",
    colorKey: {
      aLabel: 'Unreal past (had + done)',
      bLabel: 'Imagined result (would have)',
    },
    points: [
      {
        number: 1,
        title: 'Rewinding the past: If + had + third form',
        explain:
          'To rewind a past moment, put had + third form after if, and would, could, or might have in the result.',
        image: {
          src: 'assets/grammar/ch-146-a.jpg',
          alt: 'Ren looking at a coastal typhoon alert on his phone beside a ferry dock',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'If Ren ' },
              { text: 'had checked', tone: 'a', arrow: 'had + third form', align: 'right' },
              { text: ' the typhoon alert, he ' },
              { text: "wouldn't have booked", tone: 'b', arrow: 'imagined result', align: 'left' },
              { text: ' the ferry.' },
            ],
          },
          {
            parts: [
              { text: 'If we ' },
              { text: 'had left', tone: 'a', arrow: 'earlier past', align: 'right' },
              { text: ' ten minutes earlier, we ' },
              { text: "could've caught", tone: 'b', arrow: 'past chance', align: 'left' },
              { text: ' the express.' },
            ],
          },
        ],
        build: {
          caption: 'Build an unreal past rewind in two halves',
          headers: [
            { label: 'If half (had + third form)', tone: 'a' },
            { label: 'Result half (would / could / might have)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'If I had packed an umbrella,', tone: 'a' },
              { text: "I wouldn't have gotten soaked.", tone: 'b' },
            ],
            [
              { text: 'If Yuki had called ahead,', tone: 'a' },
              { text: 'we could have saved a table.', tone: 'b' },
            ],
            [
              { text: 'If the train had arrived earlier,', tone: 'a' },
              { text: 'we might have seen the opening act.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never put "would have" in the if half ("If I had known," never "If I would have known"). In fast speech, had shrinks to \'d and would have to would\'ve (never "would of").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'If Sam ' },
              { text: 'had brought', tone: 'a' },
              { text: ' cash, he ' },
              { text: 'would have bought', tone: 'b' },
              { text: ' the handmade mug.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'might have missed', tone: 'b' },
              { text: ' the last bus if Aoi ' },
              { text: "hadn't reminded", tone: 'a' },
              { text: ' us.' },
            ],
          },
          {
            parts: [
              { text: 'If I ' },
              { text: 'had seen', tone: 'a' },
              { text: ' your text, I ' },
              { text: "would've waited", tone: 'b' },
              { text: ' at the south gate.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Oh no, the Hakone ropeway closed for wind!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If we ' },
              { text: 'had checked', tone: 'a' },
              { text: ' the website first, we ' },
              { text: "would've visited", tone: 'b' },
              { text: ' the museum instead.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Formal shortcut: drop if and flip Had up front',
        explain:
          'In formal emails or talks, drop if and move Had straight to the front of the sentence.',
        image: {
          src: 'assets/grammar/ch-146-b.jpg',
          alt: 'Haruka reading a calm formal project email on her laptop at a Kyoto cafe',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Had we checked', tone: 'a', arrow: 'formal, no if', align: 'right' },
              { text: ' the schedule earlier, we ' },
              { text: 'would have caught', tone: 'b', arrow: 'same result', align: 'left' },
              { text: ' the typo.' },
            ],
          },
          {
            parts: [
              { text: 'Had the client notified', tone: 'a', arrow: 'formal flipped Had', align: 'right' },
              { text: ' us sooner, we ' },
              { text: 'could have shipped', tone: 'b', arrow: 'same result', align: 'left' },
              { text: ' on Friday.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Had Ken known', tone: 'a' },
              { text: ' about the traffic, he ' },
              { text: 'would have taken', tone: 'b' },
              { text: ' the subway.' },
            ],
          },
          {
            parts: [
              { text: 'Had we not backed up', tone: 'a' },
              { text: ' the slides, we ' },
              { text: 'would have lost', tone: 'b' },
              { text: ' an hour of work.' },
            ],
          },
          {
            parts: [
              { text: 'Had the weather stayed', tone: 'a' },
              { text: ' clear, the flight ' },
              { text: 'would have landed', tone: 'b' },
              { text: ' on time.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How should I explain the shipping delay to our Seattle partner?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Write, "' },
              { text: 'Had we received', tone: 'a' },
              { text: ' the customs form Monday, the package ' },
              { text: 'would have arrived', tone: 'b' },
              { text: ' yesterday."' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Stronger regret: If only + had + third form',
        explain:
          'Start with If only + had + third form to express a deep wish that the past had gone differently.',
        heroes: [
          {
            parts: [
              { text: 'If only', tone: 'b', arrow: 'deep regret', align: 'right' },
              { text: ' I ' },
              { text: 'had booked', tone: 'a', arrow: 'past rewind', align: 'right', pos: 'top' },
              { text: ' that Kyoto ryokan a month earlier!' },
            ],
          },
          {
            parts: [
              { text: 'If only', tone: 'b', arrow: 'strong wish', align: 'right' },
              { text: ' we ' },
              { text: "hadn't skipped", tone: 'a', arrow: 'negative rewind', align: 'right', pos: 'top' },
              { text: ' breakfast before the hike!' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'If only', tone: 'b' },
              { text: ' I ' },
              { text: 'had brought', tone: 'a' },
              { text: ' a warmer coat to Sapporo!' },
            ],
          },
          {
            parts: [
              { text: 'If only', tone: 'b' },
              { text: ' Ren ' },
              { text: 'had charged', tone: 'a' },
              { text: ' his phone before boarding!' },
            ],
          },
          {
            parts: [
              { text: 'If only', tone: 'b' },
              { text: ' the bakery ' },
              { text: 'had stayed', tone: 'a' },
              { text: ' open ten more minutes!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'The limited cherry-blossom sweets just sold out.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Oh no! ' },
              { text: 'If only', tone: 'b' },
              { text: ' we ' },
              { text: 'had lined up', tone: 'a' },
              { text: ' before lunch!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Rewind the past with If + had + third form, then would/could/might have + third form.',
      'In formal writing, drop if and move Had up front (Had we checked earlier...).',
      'Start with If only + had + third form to share a strong past regret.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Rewinding the past with If + had',
        instruction: 'Tap the right verb form for each half.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did you get wet on the walk home?',
          before: 'If I',
          options: ['had checked', 'would have checked'],
          circled: 'had checked',
          after: 'the radar, I would have carried an umbrella.',
        },
        slashItems: [
          {
            id: '146-s1',
            speakerA: 'Why did Yuki miss the noon Shinkansen?',
            before: 'If she',
            options: ['had left', 'would have left'],
            correct: 'had left',
            after: 'ten minutes sooner, she would have made it.',
          },
          {
            id: '146-s2',
            speakerA: 'Did you try the matcha parfait?',
            before: 'If the line had been shorter, we',
            options: ['would have stayed', 'had stayed'],
            correct: 'would have stayed',
            after: '.',
          },
          {
            id: '146-s3',
            speakerA: 'Did Ken enjoy the coastal ferry?',
            before: 'If he had seen the storm warning, he',
            options: ["wouldn't have booked", "hadn't booked"],
            correct: "wouldn't have booked",
            after: 'it.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Formal flip with Had up front',
        instruction: 'Drop if and start cleanly with Had + person + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'If we had known earlier ->',
          cue: 'formal flip',
          answer: 'Had we known earlier',
          after: ', we would have rescheduled.',
        },
        transformItems: [
          {
            id: '146-t1',
            before: 'If we had checked the forecast ->',
            cue: 'formal flip',
            accepted: ['had we checked the forecast'],
            displayAnswer: 'Had we checked the forecast',
            after: ', we would have stayed indoors.',
          },
          {
            id: '146-t2',
            before: 'If Mina had received the email ->',
            cue: 'formal flip',
            accepted: ['had mina received the email'],
            displayAnswer: 'Had Mina received the email',
            after: ', she would have replied right away.',
          },
          {
            id: '146-t3',
            before: 'If I had seen your note ->',
            cue: 'formal flip',
            accepted: ['had i seen your note'],
            displayAnswer: 'Had I seen your note',
            after: ', I would have called back.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Deep past regret with If only',
        instruction: 'Tap the natural If only form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'All the Kyoto ryokan rooms are booked!',
          before: 'If only we',
          options: ['had reserved', 'would reserve'],
          circled: 'had reserved',
          after: 'a room in January!',
        },
        slashItems: [
          {
            id: '146-s4',
            speakerA: 'My phone died right before the sunset view.',
            before: 'If only I',
            options: ['had packed', 'packed'],
            correct: 'had packed',
            after: 'my portable charger!',
          },
          {
            id: '146-s5',
            speakerA: 'That ramen soup was way too spicy for me.',
            before: 'If only I',
            options: ["hadn't ordered", "didn't order"],
            correct: "hadn't ordered",
            after: 'extra chili oil!',
          },
          {
            id: '146-s6',
            speakerA: 'We missed the last bus down from Hakone.',
            before: 'If only we',
            options: ['had watched', 'would have watched'],
            correct: 'had watched',
            after: 'the clock!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '146-own',
      cue: 'Write one sentence imagining how a past moment could have gone differently (If I had..., I would have... OR If only I had...).',
      example: 'If I had checked the weather app earlier, I would have brought my umbrella.',
      placeholder: 'e.g. If I had woken up earlier, I would have caught the express train.',
      checkRule: {
        groups: [
          [
            "\\b(if\\s+[a-z]+\\s+(had|hadn't)|had\\s+[a-z]+|if\\s+only\\s+[a-z]+\\s+(had|hadn't))\\b",
          ],
          [
            "\\b(would|wouldn't|could|couldn't|might|might not)('ve|\\s+have)\\b",
            '\\bif\\s+only\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use If + person + had + third form with would/could/might have, OR start with If only + person + had.',
        success: 'Smooth rewind! Both halves fit together cleanly.',
      },
    },
  },

  /* =====================================================================
   * 147. Looking back with should have and shouldn't have
   * ===================================================================== */
  {
    id: '147',
    number: 147,
    sectionId: 10,
    stage: 4,
    title: "Looking back with should have and shouldn't have",
    subtitle: 'should have (or formal ought to have) + third form = smart move you missed.',
    patternPreview: 'hindsight regret',
    coverLeft: 'assets/grammar/ch-147-a.jpg',
    coverRight: 'assets/grammar/ch-147-b.jpg',
    searchTerms:
      "147 147 looking back with should have and shouldn't have hindsight regret 1. should have (or formal ought to have) + third form = smart move you missed. 2. shouldn't have + third form = past mistake you regret.",
    colorKey: {
      aLabel: 'Smart move missed (should have)',
      bLabel: 'Past mistake (shouldn\'t have)',
    },
    points: [
      {
        number: 1,
        title: 'should have / ought to have = smart move you missed',
        explain:
          'Use should have + third form to say a past action was the smart move you missed.',
        image: {
          src: 'assets/grammar/ch-147-a.jpg',
          alt: 'Aoi stepping off a Tokyo train into light rain while wishing she kept her umbrella',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: "should've hooked", tone: 'a', arrow: 'missed smart move', align: 'right' },
              { text: ' her clear umbrella over her wrist on the train.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'ought to have booked', tone: 'a', arrow: 'formal hindsight', align: 'right' },
              { text: ' Shinkansen seats before Golden Week.' },
            ],
          },
        ],
        build: {
          caption: 'Look back cleanly with should have and shouldn\'t have',
          headers: [
            { label: 'Helper', tone: 'a' },
            { label: 'Third form', tone: 'b' },
            { label: 'What really happened' },
          ],
          rows: [
            [
              { text: "should have / should've", tone: 'a' },
              { text: 'checked the radar', tone: 'b' },
              { text: "you didn't check (missed it)" },
            ],
            [
              { text: 'ought to have', tone: 'a' },
              { text: 'called ahead', tone: 'b' },
              { text: 'more formal smart move missed' },
            ],
            [
              { text: "shouldn't have", tone: 'b' },
              { text: 'stayed up past midnight', tone: 'b' },
              { text: 'you did stay up (regret it)' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'In fast talk, "should have" blends into "should\'ve" (or "shoulda"), which sounds like "should of," but always write have. Also remember: should have means it did NOT happen; must have guesses it DID.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'I ' },
              { text: 'should have charged', tone: 'a' },
              { text: ' my Suica card before rush hour.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: "should've brought", tone: 'a' },
              { text: ' a jacket for the windy ferry ride.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: 'should have seen', tone: 'a' },
              { text: ' the autumn maple trees in Nikko!' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'That ramen counter already sold out of yuzu broth!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Ah, we ' },
              { text: 'should have come', tone: 'a' },
              { text: ' right when they opened at eleven.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: "shouldn't have = past mistake you regret",
        explain:
          "Use shouldn't have + third form when you look back and regret doing something.",
        image: {
          src: 'assets/grammar/ch-147-b.jpg',
          alt: 'Yuki laughing at a tiny convenience store shelf after buying way too many snacks',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: "shouldn't have left", tone: 'b', arrow: 'regretted mistake', align: 'right' },
              { text: ' her umbrella leaning against the train seat.' },
            ],
          },
          {
            parts: [
              { text: 'I ' },
              { text: "shouldn't have drunk", tone: 'b', arrow: 'did it, regret it', align: 'right' },
              { text: ' iced coffee at ten last night.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Ren ' },
              { text: "shouldn't have skipped", tone: 'b' },
              { text: ' breakfast before climbing Mount Takao.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: "shouldn't have waited", tone: 'b' },
              { text: ' until Friday to reserve the hotel.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: "shouldn't have worn", tone: 'b' },
              { text: ' brand-new white shoes in the rainy season.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why are you yawning so much at the office today?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: "shouldn't have watched", tone: 'b' },
              { text: ' three more episodes after midnight!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use should have (or formal ought to have) + third form for a smart move you missed.',
      "Use shouldn't have + third form for a past choice you now regret.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Missed smart moves with should have',
        instruction: 'Tap the correct hindsight form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'My feet hurt after walking all day in Kyoto.',
          before: 'You',
          options: ['should have worn', 'should have wore'],
          circled: 'should have worn',
          after: 'your running sneakers.',
        },
        slashItems: [
          {
            id: '147-s1',
            speakerA: 'I missed the 7:40 express train by thirty seconds!',
            before: 'You',
            options: ['should have left', 'should leave'],
            correct: 'should have left',
            after: 'the apartment five minutes earlier.',
          },
          {
            id: '147-s2',
            speakerA: 'The cafe only takes cash today.',
            before: 'I',
            options: ["should've brought", 'should of brought'],
            correct: "should've brought",
            after: 'some yen bills just in case.',
          },
          {
            id: '147-s3',
            speakerA: 'Did we forget to tell the Tokyo office?',
            before: 'Yes, we',
            options: ['ought to have sent', 'ought to send'],
            correct: 'ought to have sent',
            after: 'them the schedule yesterday.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: "Regretting mistakes with shouldn't have",
        instruction: "Type shouldn't have + the third form of each verb.",
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'I drank espresso at midnight -> I',
          cue: 'drink',
          answer: "shouldn't have drunk",
          after: 'espresso at midnight.',
        },
        transformItems: [
          {
            id: '147-t1',
            before: 'Aoi left her umbrella on the train -> She',
            cue: 'leave',
            accepted: ["shouldn't have left", 'should not have left'],
            displayAnswer: "shouldn't have left",
            after: 'her umbrella on the train.',
          },
          {
            id: '147-t2',
            before: 'I bought four boxes of snacks -> I',
            cue: 'buy',
            accepted: ["shouldn't have bought", 'should not have bought'],
            displayAnswer: "shouldn't have bought",
            after: 'so many snacks.',
          },
          {
            id: '147-t3',
            before: 'Ken skipped lunch before the meeting -> He',
            cue: 'skip',
            accepted: ["shouldn't have skipped", 'should not have skipped'],
            displayAnswer: "shouldn't have skipped",
            after: 'lunch.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '147-own',
      cue: "Write one honest hindsight sentence about this week using should have / should've OR shouldn't have.",
      example: "I should've packed a light sweater for the cold office air conditioning today.",
      placeholder: "e.g. I shouldn't have stayed up so late last night.",
      checkRule: {
        groups: [
          ["\\b(should|shouldn't|should not|ought to)('ve|\\s+have)\\s+[a-z]+\\b"],
        ],
        minWords: 4,
        hint: "Use should have / should've or shouldn't have + a third form like gone, brought, or stayed.",
        success: 'Real and natural! Hindsight regrets feel much warmer with should have.',
      },
    },
  },

  /* =====================================================================
   * 148. Fixed word + small-word pairs
   * ===================================================================== */
  {
    id: '148',
    number: 148,
    sectionId: 10,
    stage: 4,
    title: 'Fixed word + small-word pairs',
    subtitle:
      'Learn key describing words, nouns, and verbs with their required small word (interested in, responsible for, increase in).',
    patternPreview: 'afraid of, increase in, talk to vs. about',
    coverLeft: 'assets/grammar/ch-148-a.jpg',
    coverRight: 'assets/grammar/ch-148-b.jpg',
    searchTerms:
      '148 148 fixed word + small-word pairs afraid of, increase in, talk to vs. about 1. learn key describing words, nouns, and verbs with their required small word (interested in, responsible for, increase in). 2. swapping the small word flips m',
    colorKey: {
      aLabel: 'Fixed pair',
      bLabel: 'Meaning / stress shift',
    },
    points: [
      {
        number: 1,
        title: 'Words that always travel with one small word',
        explain:
          'Many English describing words, things, and actions always travel with one exact small word.',
        image: {
          src: 'assets/grammar/ch-148-a.jpg',
          alt: 'Ken checking Kyoto hotel booking prices on a laptop at a sunny cafe table',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Ken is ' },
              { text: 'excited about', tone: 'a', arrow: 'fixed pair', align: 'right' },
              { text: ' the Kyoto trip, despite the ' },
              { text: 'increase in', tone: 'a', arrow: 'noun + in', align: 'left' },
              { text: ' hotel prices.' },
            ],
          },
          {
            parts: [
              { text: 'Haruka is ' },
              { text: 'responsible for', tone: 'a', arrow: 'fixed pair', align: 'right' },
              { text: ' the design, and she is ' },
              { text: 'interested in', tone: 'a', arrow: 'always + in', align: 'left' },
              { text: ' craft coffee.' },
            ],
          },
        ],
        build: {
          caption: 'High-frequency fixed pairs worth memorizing as one chunk',
          headers: [
            { label: 'Describing word', tone: 'a' },
            { label: 'Noun', tone: 'a' },
            { label: 'Action', tone: 'b' },
          ],
          rows: [
            [
              { text: 'interested in', tone: 'a' },
              { text: 'an increase in', tone: 'a' },
              { text: 'wait for', tone: 'b' },
            ],
            [
              { text: 'afraid of', tone: 'a' },
              { text: 'a reason for', tone: 'a' },
              { text: 'listen to', tone: 'b' },
            ],
            [
              { text: 'responsible for', tone: 'a' },
              { text: 'a solution to', tone: 'a' },
              { text: 'apologize for', tone: 'b' },
            ],
            [
              { text: 'worried about', tone: 'a' },
              { text: 'demand for', tone: 'a' },
              { text: 'depend on', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Always keep the small word in wait for, listen to, and apologize for. On the flip side, drop about right after discuss: say "discuss the plan," never "discuss about the plan."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'There has been a big ' },
              { text: 'demand for', tone: 'a' },
              { text: ' quiet coworking cafes in Tokyo.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'apologized for', tone: 'a' },
              { text: ' missing the morning stand-up.' },
            ],
          },
          {
            parts: [
              { text: 'Our weekend hike ' },
              { text: 'depends on', tone: 'a' },
              { text: ' the typhoon forecast.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Are you ' },
              { text: 'afraid of', tone: 'a' },
              { text: ' riding the Hakone cable car?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'A little, yes! I am more ' },
              { text: 'worried about', tone: 'a' },
              { text: ' the wind today.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Swapping the small word flips the meaning',
        explain:
          'Changing just the small word after the same verb can flip the whole meaning.',
        image: {
          src: 'assets/grammar/ch-148-b.jpg',
          alt: 'Mina and Sam chatting over matcha lattes while checking messages from a friend',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Mina ' },
              { text: 'talked to', tone: 'a', arrow: 'the listener', align: 'right' },
              { text: ' her manager and ' },
              { text: 'talked about', tone: 'b', arrow: 'the topic', align: 'left' },
              { text: ' remote days.' },
            ],
          },
          {
            parts: [
              { text: 'I have ' },
              { text: 'heard of', tone: 'a', arrow: 'know the name', align: 'right' },
              { text: ' that bakery, and I just ' },
              { text: 'heard from', tone: 'b', arrow: 'got a message', align: 'left' },
              { text: ' its owner!' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'smiled at', tone: 'a' },
              { text: ' the toddler, while the crowd ' },
              { text: 'laughed at', tone: 'b' },
              { text: ' the joke.' },
            ],
          },
          {
            parts: [
              { text: 'Please ' },
              { text: 'think about', tone: 'a' },
              { text: ' the offer and tell me what you ' },
              { text: 'think of', tone: 'b' },
              { text: ' the office.' },
            ],
          },
          {
            parts: [
              { text: 'Have you ' },
              { text: 'heard from', tone: 'b' },
              { text: ' Taro since he moved to Sapporo?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Have you ' },
              { text: 'heard of', tone: 'a' },
              { text: ' that new ramen spot in Ebisu?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! I just ' },
              { text: 'heard from', tone: 'b' },
              { text: ' Sora, and she is saving us seats there.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Stress shifts clarify one exact detail',
        explain:
          'Push your voice slightly louder on one single word to clear up or contrast that exact detail.',
        heroes: [
          {
            parts: [
              { text: 'I talked ' },
              { text: 'TO', tone: 'b', arrow: 'spoke with her', align: 'right' },
              { text: ' Hana, not ' },
              { text: 'ABOUT', tone: 'b', arrow: 'topic contrast', pos: 'top', align: 'center' },
              { text: ' her.' },
            ],
          },
          {
            parts: [
              { text: 'We booked the ' },
              { text: 'FRIDAY', tone: 'b', arrow: 'clarify day', align: 'right' },
              { text: ' Shinkansen, not the Saturday one.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In normal speech, tiny words like to, for, and about stay quiet and fast. Pushing your voice onto one tiny word immediately signals a contrast ("I talked TO Hana, not ABOUT her").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'She is interested in ' },
              { text: 'KYOTO', tone: 'b' },
              { text: ' pottery, not Osaka food.' },
            ],
          },
          {
            parts: [
              { text: 'I am waiting ' },
              { text: 'FOR', tone: 'b' },
              { text: ' Ken, not waiting ' },
              { text: 'WITH', tone: 'b' },
              { text: ' him.' },
            ],
          },
          {
            parts: [
              { text: 'The rise was in ' },
              { text: 'HOTEL', tone: 'b' },
              { text: ' prices, not train fares.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'So you heard about Ren from his sister?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, I heard ' },
              { text: 'FROM', tone: 'b' },
              { text: ' Ren himself this morning!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Learn fixed pairs as one chunk: interested in, responsible for, wait for, listen to.',
      'Drop extra small words after discuss: say discuss the plan, never discuss about.',
      'Swapping a small word or stressing one word shifts the exact meaning cleanly.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Required small-word pairs',
        instruction: 'Tap the exact small word that belongs with each word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why did the hotel bill go up?',
          before: 'There was a sudden increase',
          options: ['in', 'of', 'for'],
          circled: 'in',
          after: 'spring travel demand.',
        },
        slashItems: [
          {
            id: '148-s1',
            speakerA: 'Who runs the Osaka event?',
            before: 'Hana is responsible',
            options: ['for', 'of', 'in'],
            correct: 'for',
            after: 'booking the venue.',
          },
          {
            id: '148-s2',
            speakerA: 'Should we meet at three to go over the slides?',
            before: 'Sure, let us',
            options: ['discuss', 'discuss about'],
            correct: 'discuss',
            after: 'the timeline then.',
          },
          {
            id: '148-s3',
            speakerA: 'Why is Sam smiling at the station sign?',
            before: 'He is really interested',
            options: ['in', 'about', 'for'],
            correct: 'in',
            after: 'Japanese train maps.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Meaning flips with small words',
        instruction: 'Type the missing small word (to, about, of, or from).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Have you heard',
          cue: 'got a message',
          answer: 'from',
          after: 'Yuki lately?',
        },
        transformItems: [
          {
            id: '148-t1',
            before: 'Have you ever heard',
            cue: 'know the name',
            accepted: ['of'],
            displayAnswer: 'of',
            after: 'that tiny curry shop in Shimokitazawa?',
          },
          {
            id: '148-t2',
            before: 'Ken talked',
            cue: 'spoke with listener',
            accepted: ['to', 'with'],
            displayAnswer: 'to',
            after: 'the station staff about his lost Suica.',
          },
          {
            id: '148-t3',
            before: 'We talked',
            cue: 'topic',
            accepted: ['about'],
            displayAnswer: 'about',
            after: 'our summer plans in Hokkaido.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Clearing up one detail with stress',
        instruction: 'Tap the word you should stress aloud to correct the mix-up.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'So you talked about Maya at lunch?',
          before: 'No, I talked',
          options: ['TO', 'AT'],
          circled: 'TO',
          after: 'Maya at lunch!',
        },
        slashItems: [
          {
            id: '148-s4',
            speakerA: 'Did you hear about Aoi from someone else?',
            before: 'No, I heard',
            options: ['FROM', 'OF'],
            correct: 'FROM',
            after: 'Aoi directly.',
          },
          {
            id: '148-s5',
            speakerA: 'Are you waiting inside the ticket gate?',
            before: 'No, I am waiting',
            options: ['OUTSIDE', 'WAITING'],
            correct: 'OUTSIDE',
            after: 'the south ticket gate.',
          },
          {
            id: '148-s6',
            speakerA: 'Did the price drop happen in June?',
            before: 'No, there was an',
            options: ['INCREASE', 'HAPPEN'],
            correct: 'INCREASE',
            after: 'in June!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '148-own',
      cue: 'Write one sentence using a fixed pair like interested in, excited about, responsible for, worried about, or heard from.',
      example: 'I am really excited about my autumn weekend trip to Kyoto.',
      placeholder: 'e.g. I am interested in learning photography, and I just heard from Ken.',
      checkRule: {
        groups: [
          [
            '\\b(interested in|excited about|worried about|afraid of|responsible for|increase in|demand for|reason for|solution to|wait for|waiting for|listen to|listening to|apologize for|apologized for|depend on|depends on|heard from|heard of|talk to|talked to|talk about|talked about)\\b',
          ],
        ],
        minWords: 4,
        hint: 'Include one fixed pair such as interested in, excited about, responsible for, afraid of, or heard from.',
        success: 'Clean pairing! Memorizing these two-word chunks makes your English flow smoothly.',
      },
    },
  },

  /* =====================================================================
   * 149. Small vs. enough
   * ===================================================================== */
  {
    id: '149',
    number: 149,
    sectionId: 10,
    stage: 4,
    title: 'Small vs. enough',
    subtitle: 'few / little = disappointingly scarce; a few / a little = some, enough.',
    patternPreview: 'few / a few, little / a little, fewer / less',
    coverLeft: 'assets/grammar/ch-149-a.jpg',
    coverRight: 'assets/grammar/ch-149-b.jpg',
    searchTerms:
      '149 149 small vs. enough few / a few, little / a little, fewer / less 1. few / little = disappointingly scarce; a few / a little = some, enough. 2. understatements: quite a few = many items; quite a bit of = a lot of stuff. 3. few',
    colorKey: {
      aLabel: 'Positive / enough (a few / a little)',
      bLabel: 'Scarce / comparison (few / less)',
    },
    points: [
      {
        number: 1,
        title: 'a few / a little (enough) vs. few / little (not enough)',
        explain:
          'A few and a little mean enough to feel okay, while bare few and little feel sadly short.',
        image: {
          src: 'assets/grammar/ch-149-a.jpg',
          alt: 'Friends checking discount bento and snacks at a Tokyo station store before closing',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'We still have ' },
              { text: 'a little', tone: 'a', arrow: 'enough to grab tea', align: 'left' },
              { text: ' time and ' },
              { text: 'a few', tone: 'a', arrow: 'some snacks', align: 'left', pos: 'top' },
              { text: ' rice balls left.' },
            ],
          },
          {
            parts: [
              { text: 'Sadly, ' },
              { text: 'few', tone: 'b', arrow: 'almost no seats', align: 'right' },
              { text: ' seats remain, and we have ' },
              { text: 'little', tone: 'b', arrow: 'hardly any time', align: 'left' },
              { text: ' time to board.' },
            ],
          },
        ],
        build: {
          caption: 'Watch how one tiny "a" flips the feeling',
          headers: [
            { label: 'Counted items', tone: 'a' },
            { label: 'Uncounted stuff', tone: 'b' },
            { label: 'Feeling' },
          ],
          rows: [
            [
              { text: 'a few minutes', tone: 'a' },
              { text: 'a little time', tone: 'a' },
              { text: 'some, enough (positive)' },
            ],
            [
              { text: 'few passengers', tone: 'b' },
              { text: 'little time', tone: 'b' },
              { text: 'almost none (disappointing)' },
            ],
            [
              { text: 'quite a few snacks', tone: 'a' },
              { text: 'quite a bit of rain', tone: 'a' },
              { text: 'surprisingly many / a lot' },
            ],
            [
              { text: 'fewer people', tone: 'b' },
              { text: 'less cash / less time', tone: 'b' },
              { text: 'smaller count vs. smaller amount' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Adding "a" flips the mood: "a few / a little" feels positive (enough), while bare "few / little" feels sadly short. In casual talk, people often say "not many" or "not much" instead.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Sora knows ' },
              { text: 'a few', tone: 'a' },
              { text: ' hidden coffee roasters near Kiyosumi.' },
            ],
          },
          {
            parts: [
              { text: 'Very ' },
              { text: 'few', tone: 'b' },
              { text: ' shops stay open past ten in that quiet town.' },
            ],
          },
          {
            parts: [
              { text: 'Could I have ' },
              { text: 'a little', tone: 'a' },
              { text: ' extra sesame oil on my ramen?' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do we have enough time to grab iced matcha before the train?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, we have ' },
              { text: 'a little', tone: 'a' },
              { text: ' time! The train leaves in twelve minutes.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Understatements: quite a few & quite a bit of',
        explain:
          'Quite a few actually means many counted items, and quite a bit of means a lot of uncounted stuff.',
        image: {
          src: 'assets/grammar/ch-149-b.jpg',
          alt: 'A colorful tray of discounted seasonal snacks at a bright neighborhood market',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Even at eight, ' },
              { text: 'quite a few', tone: 'a', arrow: 'surprisingly many', align: 'left' },
              { text: ' seasonal snacks are still on sale.' },
            ],
          },
          {
            parts: [
              { text: 'It takes ' },
              { text: 'quite a bit of', tone: 'a', arrow: 'a lot of effort', align: 'right' },
              { text: ' patience to master handmade soba.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Quite a few', tone: 'a' },
              { text: ' coworkers biked to the Shibuya office today.' },
            ],
          },
          {
            parts: [
              { text: 'Hokkaido got ' },
              { text: 'quite a bit of', tone: 'a' },
              { text: ' snow overnight.' },
            ],
          },
          {
            parts: [
              { text: 'Maya has visited ' },
              { text: 'quite a few', tone: 'a' },
              { text: ' hot-spring towns this year.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Was the Sunday flea market in Yoyogi empty?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Not at all! There were ' },
              { text: 'quite a few', tone: 'a' },
              { text: ' vintage stalls open.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'fewer (counted) vs. less (uncounted, time, money, distance)',
        explain:
          'Use fewer with counted items, and less with uncounted stuff plus time, money, and distance.',
        heroes: [
          {
            parts: [
              { text: 'We have ' },
              { text: 'less than', tone: 'b', arrow: 'money uses less', align: 'right' },
              { text: ' 2,000 yen in cash, yet ' },
              { text: 'fewer', tone: 'b', arrow: 'counted people', align: 'left' },
              { text: ' people are in line.' },
            ],
          },
          {
            parts: [
              { text: 'The new shortcut takes ' },
              { text: 'less than', tone: 'b', arrow: 'time uses less', align: 'left' },
              { text: ' five minutes on foot.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Always use "less than" (never "fewer than") for time, money, and distance, even when the number is plural: "less than 10 minutes," "less than 500 yen," "less than two kilometers."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Tuesday mornings have ' },
              { text: 'fewer', tone: 'b' },
              { text: ' tourists at Sensoji Temple.' },
            ],
          },
          {
            parts: [
              { text: 'This rice bowl costs ' },
              { text: 'less than', tone: 'b' },
              { text: ' 800 yen.' },
            ],
          },
          {
            parts: [
              { text: 'Ken drinks ' },
              { text: 'less', tone: 'b' },
              { text: ' caffeine and eats ' },
              { text: 'fewer', tone: 'b' },
              { text: ' late-night snacks now.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How far is your new place from Meguro Station?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It is ' },
              { text: 'less than', tone: 'b' },
              { text: ' a kilometer, so there is ' },
              { text: 'less', tone: 'b' },
              { text: ' stress on rainy mornings.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'A few and a little mean enough; bare few and little mean sadly not enough.',
      'Quite a few and quite a bit of actually mean a lot.',
      'Use fewer for counted things, and less for uncounted stuff, time, money, and distance.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Enough (a few / a little) vs. scarce (few / little)',
        instruction: 'Tap the choice that matches the speaker\'s mood.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Can we grab a quick coffee before boarding?',
          before: 'Sure, we still have',
          options: ['a little', 'little'],
          circled: 'a little',
          after: 'time left.',
        },
        slashItems: [
          {
            id: '149-s1',
            speakerA: 'Why did the quiet mountain town feel so lonely?',
            before: 'Sadly, very',
            options: ['few', 'a few'],
            correct: 'few',
            after: 'young families live there now.',
          },
          {
            id: '149-s2',
            speakerA: 'Did Ren make friends in Osaka?',
            before: 'Yes! He already has',
            options: ['a few', 'few'],
            correct: 'a few',
            after: 'great coworkers to grab ramen with.',
          },
          {
            id: '149-s3',
            speakerA: 'Why did we rush out without breakfast?',
            before: 'We had very',
            options: ['little', 'a little'],
            correct: 'little',
            after: 'time before the airport bus left.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Using quite a few and quite a bit of',
        instruction: 'Type quite a few (counted) or quite a bit of (uncounted).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'There are',
          cue: 'many cafes',
          answer: 'quite a few',
          after: 'cozy cafes in Shimokitazawa.',
        },
        transformItems: [
          {
            id: '149-t1',
            before: 'We got',
            cue: 'a lot of rain',
            accepted: ['quite a bit of'],
            displayAnswer: 'quite a bit of',
            after: 'rain during June.',
          },
          {
            id: '149-t2',
            before: 'Yuki took',
            cue: 'many photos',
            accepted: ['quite a few'],
            displayAnswer: 'quite a few',
            after: 'photos at Nara Park.',
          },
          {
            id: '149-t3',
            before: 'Learning kanji takes',
            cue: 'a lot of practice',
            accepted: ['quite a bit of'],
            displayAnswer: 'quite a bit of',
            after: 'daily practice.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Choosing fewer vs. less',
        instruction: 'Tap fewer or less to fit each item.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'How long is the walk to the east exit?',
          before: 'It takes',
          options: ['less', 'fewer'],
          circled: 'less',
          after: 'than five minutes.',
        },
        slashItems: [
          {
            id: '149-s4',
            speakerA: 'Is the early train nicer?',
            before: 'Definitely! There are far',
            options: ['fewer', 'less'],
            correct: 'fewer',
            after: 'commuters at six in the morning.',
          },
          {
            id: '149-s5',
            speakerA: 'How much was that set lunch?',
            before: 'It cost',
            options: ['less', 'fewer'],
            correct: 'less',
            after: 'than 1,000 yen.',
          },
          {
            id: '149-s6',
            speakerA: 'Did you pack light for Kyoto?',
            before: 'Yes, I brought',
            options: ['less', 'fewer'],
            correct: 'less',
            after: 'luggage this time.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '149-own',
      cue: 'Write one sentence using a few / a little, quite a few, OR fewer / less than.',
      example: 'My apartment is less than ten minutes from the station, and there are quite a few bakeries nearby.',
      placeholder: 'e.g. I have a little free time tonight, and it takes less than ten minutes to walk there.',
      checkRule: {
        groups: [
          [
            '\\b(a few|a little|quite a few|quite a bit of|fewer|less than|less|few|little)\\b',
          ],
        ],
        minWords: 4,
        hint: 'Use a few, a little, quite a few, quite a bit of, fewer, or less than in your sentence.',
        success: 'Nice precision! One tiny word makes the whole tone click.',
      },
    },
  },

  /* =====================================================================
   * 150. Guessing what happened
   * ===================================================================== */
  {
    id: '150',
    number: 150,
    sectionId: 10,
    stage: 4,
    title: 'Guessing what happened',
    subtitle: 'must have + third form = clues make you almost sure yes.',
    patternPreview: "must have, might have, can't have",
    coverLeft: 'assets/grammar/ch-150-a.jpg',
    coverRight: 'assets/grammar/ch-150-b.jpg',
    searchTerms:
      "150 150 guessing what happened must have, might have, can't have 1. must have + third form = clues make you almost sure yes. 2. might / may / could have = open guess (might not have = maybe didn't). 3. can't have / couldn't h",
    colorKey: {
      aLabel: 'Strong yes (must have)',
      bLabel: 'Open / ruled out (might / can\'t have)',
    },
    points: [
      {
        number: 1,
        title: 'Almost sure yes: must have + third form',
        explain:
          'Use must have + third form when clues right now make you almost sure something happened.',
        image: {
          src: 'assets/grammar/ch-150-a.jpg',
          alt: 'Dark glass meeting room in a Tokyo startup office showing everyone already left',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The office lights are off; the team ' },
              { text: 'must have left', tone: 'a', arrow: 'strong clue: yes', align: 'left' },
              { text: ' early.' },
            ],
          },
          {
            parts: [
              { text: 'The pavement is soaked; it ' },
              { text: 'must have poured', tone: 'a', arrow: 'almost sure yes', align: 'left' },
              { text: ' overnight.' },
            ],
          },
        ],
        build: {
          caption: 'Match your past guess to how sure your clues make you',
          headers: [
            { label: 'How sure' },
            { label: 'Pattern + third form', tone: 'a' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: '95% sure YES' },
              { text: 'must have + done', tone: 'a' },
              { text: 'Ken must have taken the express.' },
            ],
            [
              { text: '50/50 open guess' },
              { text: 'might / may / could have + done', tone: 'b' },
              { text: 'She might have stopped for coffee.' },
            ],
            [
              { text: 'Maybe NOT' },
              { text: 'might not have + done', tone: 'b' },
              { text: 'He might not have seen my text.' },
            ],
            [
              { text: '100% ruled OUT' },
              { text: "can't / couldn't have + done", tone: 'b' },
              { text: "They can't have missed the alert." },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why is "must have" a guess and not a past rule? English uses "had to" for past rules, freeing "must have" (spoken "must\'ve") for detective guesses based on clues right now.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka is beaming; she ' },
              { text: 'must have passed', tone: 'a' },
              { text: ' the interview!' },
            ],
          },
          {
            parts: [
              { text: 'My umbrella is gone; someone ' },
              { text: 'must have taken', tone: 'a' },
              { text: ' it by mistake.' },
            ],
          },
          {
            parts: [
              { text: 'Climbing Mount Fuji in the wind ' },
              { text: 'must have been', tone: 'a' },
              { text: ' freezing.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Look, all the bento boxes are already gone!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The lunch rush ' },
              { text: 'must have been', tone: 'a' },
              { text: ' huge today.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Open past guess: might / may / could have',
        explain:
          'Use might have, may have, or could have for an open past guess, and might not have for maybe not.',
        image: {
          src: 'assets/grammar/ch-150-b.jpg',
          alt: 'Ren checking his watch near a quiet Shinjuku exit wondering where his friend went',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'might have stepped', tone: 'b', arrow: 'open guess', align: 'right' },
              { text: ' into the bookstore, or she ' },
              { text: 'might not have heard', tone: 'b', arrow: 'maybe did not', align: 'left' },
              { text: ' her phone.' },
            ],
          },
          {
            parts: [
              { text: 'Sam ' },
              { text: 'could have dropped', tone: 'b', arrow: 'possible past', align: 'right' },
              { text: ' his Suica at the ticket gate.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'The courier ' },
              { text: 'may have left', tone: 'b' },
              { text: ' the parcel in the delivery locker.' },
            ],
          },
          {
            parts: [
              { text: 'Taro ' },
              { text: 'might not have checked', tone: 'b' },
              { text: ' his email yet.' },
            ],
          },
          {
            parts: [
              { text: 'They ' },
              { text: 'could have taken', tone: 'b' },
              { text: ' the earlier ferry to Enoshima.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why hasn\'t Mina replied to our dinner message?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She ' },
              { text: 'might have fallen', tone: 'b' },
              { text: ' asleep on the Shinkansen, or she ' },
              { text: 'might not have seen', tone: 'b' },
              { text: ' it yet.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: "100% ruled out: can't have / couldn't have",
        explain:
          "Use can't have or couldn't have + third form when clues prove something was impossible.",
        heroes: [
          {
            parts: [
              { text: 'The team ' },
              { text: "can't have missed", tone: 'b', arrow: '100% ruled out', align: 'right' },
              { text: ' the Slack alert; everyone clicked ready.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: "couldn't have walked", tone: 'b', arrow: 'impossible past', align: 'right' },
              { text: ' from Shibuya to Tokyo Station in ten minutes.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'NEVER say "mustn\'t have" to rule out a past guess! The negative opposite of must have is always can\'t have or couldn\'t have ("He can\'t have forgotten").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: "can't have finished", tone: 'b' },
              { text: ' the entire report in five minutes.' },
            ],
          },
          {
            parts: [
              { text: 'You ' },
              { text: "couldn't have seen", tone: 'b' },
              { text: ' Ren in Shibuya yesterday; he was in Sapporo!' },
            ],
          },
          {
            parts: [
              { text: 'The bakery ' },
              { text: "can't have sold out", tone: 'b' },
              { text: ' already; it opened two minutes ago.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Wait, did Hana already leave the office?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'She ' },
              { text: "can't have gone", tone: 'b' },
              { text: ' home yet; her laptop and mug are right here.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use must have + third form when clues make you almost sure it happened.',
      'Use might have, may have, or could have for an open past guess.',
      "Rule something out with can't have or couldn't have (never mustn't have).",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Almost sure yes with must have',
        instruction: 'Tap the strong past guess that matches the clue.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Look at the empty bowls on the counter.',
          before: 'They',
          options: ['must have loved', 'must loved'],
          circled: 'must have loved',
          after: 'the spicy miso ramen.',
        },
        slashItems: [
          {
            id: '150-s1',
            speakerA: 'Every sidewalk outside is shiny and wet.',
            before: 'It',
            options: ['must have rained', 'must rain'],
            correct: 'must have rained',
            after: 'while we were in the theater.',
          },
          {
            id: '150-s2',
            speakerA: 'All the office desks are dark already.',
            before: 'Everyone',
            options: ['must have gone', 'must have went'],
            correct: 'must have gone',
            after: 'home before the typhoon.',
          },
          {
            id: '150-s3',
            speakerA: 'Yuki looks completely exhausted today.',
            before: 'She',
            options: ['must have worked', 'must working'],
            correct: 'must have worked',
            after: 'really late last night.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Open guesses with might / could have',
        instruction: 'Type might have, could have, or might not have + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Maybe Sam left his keys at work -> He',
          cue: 'might / leave',
          answer: 'might have left',
          after: 'his keys at work.',
        },
        transformItems: [
          {
            id: '150-t1',
            before: 'Maybe Ken took the earlier train -> He',
            cue: 'might / take',
            accepted: ['might have taken', "might've taken", 'could have taken', 'may have taken'],
            displayAnswer: 'might have taken',
            after: 'the earlier train.',
          },
          {
            id: '150-t2',
            before: 'Maybe Sora did not hear the bell -> She',
            cue: 'might not / hear',
            accepted: ['might not have heard', 'may not have heard'],
            displayAnswer: 'might not have heard',
            after: 'the bell.',
          },
          {
            id: '150-t3',
            before: 'Maybe the card fell out in the cab -> It',
            cue: 'could / fall',
            accepted: ['could have fallen', "could've fallen", 'might have fallen'],
            displayAnswer: 'could have fallen',
            after: 'out in the cab.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: "100% ruled out with can't / couldn't have",
        instruction: 'Tap the right way to rule out a past guess.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did Ren go to Osaka this morning?',
          before: 'He',
          options: ["can't have gone", "mustn't have gone"],
          circled: "can't have gone",
          after: '; I just saw him in the lobby!',
        },
        slashItems: [
          {
            id: '150-s4',
            speakerA: 'Did Aoi forget our Kyoto dinner?',
            before: 'She',
            options: ["couldn't have forgotten", "mustn't have forgotten"],
            correct: "couldn't have forgotten",
            after: '; she booked the table herself.',
          },
          {
            id: '150-s5',
            speakerA: 'Did you see Maya at Shibuya Station at noon?',
            before: 'You',
            options: ["can't have seen", "mustn't have seen"],
            correct: "can't have seen",
            after: 'her; her flight landed at three.',
          },
          {
            id: '150-s6',
            speakerA: 'Did Taro eat all twelve rice balls alone?',
            before: 'He',
            options: ["couldn't have eaten", "mustn't have eaten"],
            correct: "couldn't have eaten",
            after: 'all of them by himself!',
          },
        ],
      },
    ],
    yourTurn: {
      id: '150-own',
      cue: "Imagine your friend didn't answer your call. Write one past guess using must have, might have, or can't have.",
      example: 'My friend must have left his phone on silent during the movie.',
      placeholder: "e.g. She might have fallen asleep on the train, or she can't have heard it.",
      checkRule: {
        groups: [
          [
            "\\b(must|might|may|could|can't|cannot|couldn't|might not|may not)('ve|\\s+have)\\s+[a-z]+\\b",
          ],
        ],
        minWords: 4,
        hint: "Use must have, might have, could have, or can't have + a third form like left, forgotten, or missed.",
        success: 'Sharp detective work! Your certainty matches your clue.',
      },
    },
  },

  /* =====================================================================
   * 151. Mixing past choices with present results
   * ===================================================================== */
  {
    id: '151',
    number: 151,
    sectionId: 10,
    stage: 4,
    title: 'Mixing past choices with present results',
    subtitle: 'Past choice -> present reality (If I had taken that transfer, I would live in Osaka now).',
    patternPreview: 'If I had..., I would ... now',
    coverLeft: 'assets/grammar/ch-151-a.jpg',
    coverRight: 'assets/grammar/ch-151-b.jpg',
    searchTerms:
      "151 151 mixing past choices with present results if i had..., i would ... now 1. past choice -> present reality (if i had taken that transfer, i would live in osaka now). 2. ongoing trait -> past result (if ken weren't scared of heights, ",
    colorKey: {
      aLabel: 'Past time (had / would have)',
      bLabel: 'Present time (now / trait)',
    },
    points: [
      {
        number: 1,
        title: 'Past choice -> present reality',
        explain:
          'Pair If + had + third form with would + plain verb when a past choice changes life right now.',
        image: {
          src: 'assets/grammar/ch-151-a.jpg',
          alt: 'Yuki smiling near an electric keyboard in a sunlit Tokyo startup lounge',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'If Yuki ' },
              { text: 'had kept up', tone: 'a', arrow: 'past choice', align: 'right' },
              { text: ' piano, she ' },
              { text: 'would be playing', tone: 'b', arrow: 'result right now', align: 'left' },
              { text: ' in our Friday band now.' },
            ],
          },
          {
            parts: [
              { text: 'If I ' },
              { text: 'had taken', tone: 'a', arrow: 'past choice', align: 'right' },
              { text: ' that transfer, I ' },
              { text: 'would live', tone: 'b', arrow: 'present reality', align: 'left' },
              { text: ' in Osaka today.' },
            ],
          },
        ],
        build: {
          caption: 'Mix past and present by checking when each half happens',
          headers: [
            { label: 'Cause (If half)', tone: 'a' },
            { label: 'Result half', tone: 'b' },
            { label: 'Timeline' },
          ],
          rows: [
            [
              { text: 'If I had taken that job', tone: 'a' },
              { text: 'I would live in Osaka now.', tone: 'b' },
              { text: 'past choice -> present life' },
            ],
            [
              { text: 'If we had charged the phone', tone: 'a' },
              { text: "we wouldn't be lost right now.", tone: 'b' },
              { text: 'past action -> now' },
            ],
            [
              { text: "If Ken weren't scared of heights", tone: 'b' },
              { text: "he would've gone up Skytree.", tone: 'a' },
              { text: 'ongoing trait -> past trip' },
            ],
            [
              { text: 'If Mina spoke French', tone: 'b' },
              { text: 'she would have applied last year.', tone: 'a' },
              { text: 'general skill -> past choice' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never use "would have" for a result that is true right now! Say "she would be playing now" or "I would live in Osaka now," not "would have been playing now."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'If Sam ' },
              { text: 'had slept', tone: 'a' },
              { text: ' on the flight, he ' },
              { text: "wouldn't be", tone: 'b' },
              { text: ' so sleepy right now.' },
            ],
          },
          {
            parts: [
              { text: 'If we ' },
              { text: 'had bought', tone: 'a' },
              { text: ' umbrellas earlier, we ' },
              { text: 'would be', tone: 'b' },
              { text: ' dry now.' },
            ],
          },
          {
            parts: [
              { text: 'If Ren ' },
              { text: 'had saved', tone: 'a' },
              { text: ' the map offline, we ' },
              { text: 'would know', tone: 'b' },
              { text: ' which exit to take.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Do you ever wonder about that Kyoto office transfer?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Sometimes! If I ' },
              { text: 'had accepted', tone: 'a' },
              { text: ' it, I ' },
              { text: 'would be biking', tone: 'b' },
              { text: ' along the Kamo River today.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Ongoing trait -> past result',
        explain:
          'Pair If + past trait with would have + third form when who you are today changed a past moment.',
        image: {
          src: 'assets/grammar/ch-151-b.jpg',
          alt: 'Ken looking up nervously at Tokyo Skytree tower from the sidewalk below',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'If Ken ' },
              { text: "weren't", tone: 'b', arrow: 'always true trait', align: 'right' },
              { text: ' scared of heights, he ' },
              { text: "would've gone", tone: 'a', arrow: 'past trip', align: 'left' },
              { text: ' up Skytree with us.' },
            ],
          },
          {
            parts: [
              { text: 'If Haruka ' },
              { text: 'drove', tone: 'b', arrow: 'general ability', align: 'right' },
              { text: ', she ' },
              { text: 'would have rented', tone: 'a', arrow: 'past vacation', align: 'left', pos: 'top' },
              { text: ' a car in Hokkaido.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'The past form in the if-half ("if Ken weren\'t scared," "if she drove") signals an unreal present trait, not a one-time past event. In casual speech, "wasn\'t" is also common.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'If I ' },
              { text: 'liked', tone: 'b' },
              { text: ' super spicy food, I ' },
              { text: 'would have tried', tone: 'a' },
              { text: ' that chili ramen yesterday.' },
            ],
          },
          {
            parts: [
              { text: 'If Sora ' },
              { text: "weren't", tone: 'b' },
              { text: ' allergic to shrimp, she ' },
              { text: 'would have ordered', tone: 'a' },
              { text: ' the tempura set.' },
            ],
          },
          {
            parts: [
              { text: 'If Taro ' },
              { text: 'lived', tone: 'b' },
              { text: ' closer to Shibuya, he ' },
              { text: "would've stayed", tone: 'a' },
              { text: ' for the late set.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why didn\'t Ken join you on the Skytree glass floor?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If he ' },
              { text: "weren't", tone: 'b' },
              { text: ' afraid of heights, he ' },
              { text: 'would have come', tone: 'a' },
              { text: ' right up with us!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Quick two-question test: When is each half?',
        explain:
          'Ask two quick questions before speaking: is the cause past or now, and is the result past or now?',
        heroes: [
          {
            parts: [
              { text: 'Cause = PAST (' },
              { text: 'had eaten', tone: 'a', arrow: 'past action', align: 'left' },
              { text: ') -> Result = NOW (' },
              { text: "wouldn't be", tone: 'b', arrow: 'right now', align: 'left', pos: 'top' },
              { text: ' hungry now).' },
            ],
          },
          {
            parts: [
              { text: 'Cause = ALWAYS (' },
              { text: 'had a car', tone: 'b', arrow: 'general fact', align: 'left' },
              { text: ') -> Result = PAST (' },
              { text: 'would have driven', tone: 'a', arrow: 'past trip', align: 'left', pos: 'top' },
              { text: ' yesterday).' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'If Maya ' },
              { text: 'had packed', tone: 'a' },
              { text: ' gloves (past), her hands ' },
              { text: "wouldn't be", tone: 'b' },
              { text: ' freezing (now).' },
            ],
          },
          {
            parts: [
              { text: 'If we ' },
              { text: 'were', tone: 'b' },
              { text: ' morning people (always), we ' },
              { text: 'would have caught', tone: 'a' },
              { text: ' the 6 AM fish market (past).' },
            ],
          },
          {
            parts: [
              { text: 'If Ken ' },
              { text: 'had studied', tone: 'a' },
              { text: ' architecture (past), he ' },
              { text: 'would design', tone: 'b' },
              { text: ' stations today (now).' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why is my suitcase still so heavy?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'If you ' },
              { text: 'had shipped', tone: 'a' },
              { text: ' it from the hotel yesterday, your arms ' },
              { text: "wouldn't hurt", tone: 'b' },
              { text: ' right now!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Mix timelines freely: match each half to when it happens (past vs. now).',
      'Past choice affecting today: If + had + third form, would + plain verb now.',
      'Ongoing trait affecting the past: If + past form, would have + third form.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Past choice -> present reality',
        instruction: 'Tap the right verb form for a result happening right now.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are we standing outside in the rain?',
          before: 'If we had reserved early, we',
          options: ['would be sitting', 'would have been sitting'],
          circled: 'would be sitting',
          after: 'inside right now.',
        },
        slashItems: [
          {
            id: '151-s1',
            speakerA: 'Do you miss Osaka?',
            before: 'If I had taken that offer, I',
            options: ['would live', 'would have lived'],
            correct: 'would live',
            after: 'near Umeda today.',
          },
          {
            id: '151-s2',
            speakerA: 'Why is Ren yawning in class?',
            before: 'If he had gone to bed earlier, he',
            options: ["wouldn't feel", "wouldn't have felt"],
            correct: "wouldn't feel",
            after: 'so tired right now.',
          },
          {
            id: '151-s3',
            speakerA: 'Can Yuki play piano for the team party?',
            before: 'If she had kept practicing, she',
            options: ['would play', 'would have played'],
            correct: 'would play',
            after: 'for us tonight.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Ongoing trait -> past result',
        instruction: 'Type would have / would\'ve + third form for the past result.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: "If Ken weren't scared of heights, he",
          cue: 'go up Skytree',
          answer: 'would have gone up Skytree',
          after: 'last weekend.',
        },
        transformItems: [
          {
            id: '151-t1',
            before: 'If Mina had a driver\'s license, she',
            cue: 'rent a car',
            accepted: ['would have rented a car', "would've rented a car"],
            displayAnswer: 'would have rented a car',
            after: 'in Okinawa last month.',
          },
          {
            id: '151-t2',
            before: 'If Sam liked spicy curry, he',
            cue: 'order the red one',
            accepted: ['would have ordered the red one', "would've ordered the red one"],
            displayAnswer: 'would have ordered the red one',
            after: 'yesterday.',
          },
          {
            id: '151-t3',
            before: "If Aoi weren't allergic to cats, she",
            cue: 'visit the cat cafe',
            accepted: ['would have visited the cat cafe', "would've visited the cat cafe"],
            displayAnswer: 'would have visited the cat cafe',
            after: 'with us.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Check the timeline of both halves',
        instruction: 'Tap the choice that matches the time clue in the sentence.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why are we starving right now?',
          before: 'If we had eaten lunch, we',
          options: ["wouldn't be", "wouldn't have been"],
          circled: "wouldn't be",
          after: 'hungry now.',
        },
        slashItems: [
          {
            id: '151-s4',
            speakerA: 'Why didn\'t Taro speak at the Tokyo summit?',
            before: 'If he',
            options: ['spoke', 'had spoken'],
            correct: 'spoke',
            after: 'more confidently in general, he would have presented yesterday.',
          },
          {
            id: '151-s5',
            speakerA: 'Why is your phone battery at 2% now?',
            before: 'If I',
            options: ['had plugged', 'plugged'],
            correct: 'had plugged',
            after: 'it in last night, it would be full right now.',
          },
          {
            id: '151-s6',
            speakerA: 'Why did Haruka take the bus instead of biking?',
            before: 'If she owned a bike, she',
            options: ['would have ridden', 'would ride'],
            correct: 'would have ridden',
            after: 'along the river this morning.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '151-own',
      cue: 'Write one mixed-time "what if" sentence linking a past choice to today (If I had..., I would ... now).',
      example: 'If I had started studying English earlier, I would speak even more smoothly now.',
      placeholder: 'e.g. If I had slept earlier last night, I would feel much fresher now.',
      checkRule: {
        groups: [
          ["\\bif\\s+[a-z]+(\\s+[a-z]+)?\\s+(had|hadn't|were|weren't|[a-z]+ed|spoke|drove|liked|knew|lived|owned)\\b"],
          ["\\b(would|wouldn't|'d)\\s+(be|feel|have|live|speak|know|work|play|[a-z]+)\\b"],
        ],
        minWords: 6,
        hint: 'Mix past and present: start with If + had + third form, then use would + plain verb (with now/today).',
        success: 'Spot-on timeline! Mixing past and present unlocks super natural reflections.',
      },
    },
  },

  /* =====================================================================
   * 152. Open choices and "no matter what"
   * ===================================================================== */
  {
    id: '152',
    number: 152,
    sectionId: 10,
    stage: 4,
    title: 'Open choices and "no matter what"',
    subtitle: 'Leave person, time, place, or option open (Sit wherever you like, Call whenever you land).',
    patternPreview: 'whoever, whichever, whatever, whenever',
    coverLeft: 'assets/grammar/ch-152-a.jpg',
    coverRight: 'assets/grammar/ch-152-b.jpg',
    searchTerms:
      '152 152 open choices and "no matter what" whoever, whichever, whatever, whenever 1. leave person, time, place, or option open (sit wherever you like, call whenever you land). 2. "no matter what" attitude (whatever the forecast says, we\'re go',
    colorKey: {
      aLabel: 'Open choice (-ever)',
      bLabel: 'Menu vs. open (whichever / whatever)',
    },
    points: [
      {
        number: 1,
        title: 'Leaving person, time, or place open',
        explain:
          'Add -ever to who, what, where, or when to say any person, thing, place, or time is fine.',
        image: {
          src: 'assets/grammar/ch-152-a.jpg',
          alt: 'Friends relaxing at a spacious Tokyo cafe choosing seats freely near the window',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Sit ' },
              { text: 'wherever', tone: 'a', arrow: 'any spot', align: 'right' },
              { text: ' you like, and call me ' },
              { text: 'whenever', tone: 'a', arrow: 'any time', align: 'left' },
              { text: ' you land at Haneda.' },
            ],
          },
          {
            parts: [
              { text: 'Whoever', tone: 'a', arrow: 'any person', align: 'right' },
              { text: ' finishes the checklist first can lock the office.' },
            ],
          },
        ],
        build: {
          caption: 'Pick the -ever word that matches what stays open',
          headers: [
            { label: '-ever word', tone: 'a' },
            { label: 'Plain meaning' },
            { label: 'Everyday example', tone: 'b' },
          ],
          rows: [
            [
              { text: 'whoever', tone: 'a' },
              { text: 'any person who' },
              { text: 'Whoever arrives first saves a seat.', tone: 'b' },
            ],
            [
              { text: 'wherever', tone: 'a' },
              { text: 'any place' },
              { text: 'Sit wherever you feel comfortable.', tone: 'b' },
            ],
            [
              { text: 'whenever', tone: 'a' },
              { text: 'any time' },
              { text: 'Text me whenever you are free.', tone: 'b' },
            ],
            [
              { text: 'whichever / whatever', tone: 'b' },
              { text: 'small menu vs. unlimited' },
              { text: 'Pick whichever train fits your schedule.', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'Please stop by ' },
              { text: 'whenever', tone: 'a' },
              { text: ' you are in Shibuya.' },
            ],
          },
          {
            parts: [
              { text: 'Hana takes her film camera ' },
              { text: 'wherever', tone: 'a' },
              { text: ' she travels in Japan.' },
            ],
          },
          {
            parts: [
              { text: 'Whoever', tone: 'a' },
              { text: ' left this green thermos in the lounge can grab it at reception.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What time should I come over for dinner?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Come ' },
              { text: 'whenever', tone: 'a' },
              { text: ' you finish work! Order ' },
              { text: 'whatever', tone: 'b' },
              { text: ' you feel like on the way.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: '"No matter what" attitude',
        explain:
          'Start with whatever, wherever, or whenever to mean no matter what, showing your plan will not change.',
        image: {
          src: 'assets/grammar/ch-152-b.jpg',
          alt: 'Two cheerful hikers wearing raincoats heading out toward a misty mountain trail',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Whatever', tone: 'b', arrow: 'no matter what', align: 'right' },
              { text: ' the forecast says, we are still going to Kyoto.' },
            ],
          },
          {
            parts: [
              { text: 'Wherever', tone: 'a', arrow: 'no matter where', align: 'right' },
              { text: ' Ren moves next, he always finds a good jazz cafe.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Careful in speech: a bare one-word "Whatever." sounds dismissive or annoyed. Keep it warm by finishing the phrase ("Whatever works for you!" or "Whatever you prefer").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Whatever', tone: 'b' },
              { text: ' happens with the train, call us so we can wait.' },
            ],
          },
          {
            parts: [
              { text: 'Whoever', tone: 'a' },
              { text: ' wins the office cook-off, everyone gets free curry!' },
            ],
          },
          {
            parts: [
              { text: 'Whenever', tone: 'a' },
              { text: ' I visit Osaka, I somehow eat too much takoyaki.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What if the line at the bakery wraps around the corner?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Whatever', tone: 'b' },
              { text: ' the wait is, those fresh melon buns are worth it!' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'whichever (small menu) vs. whatever (unlimited)',
        explain:
          'Use whichever for a small set of real choices, and whatever when the menu is completely open.',
        heroes: [
          {
            parts: [
              { text: 'Whoever', tone: 'a', arrow: 'any teammate', align: 'right' },
              { text: ' finishes first can pick ' },
              { text: 'whichever', tone: 'b', arrow: 'from our 2-3 spots', align: 'left' },
              { text: ' ramen shop we go to.' },
            ],
          },
          {
            parts: [
              { text: 'Here are two extra scarves; borrow ' },
              { text: 'whichever', tone: 'b', arrow: 'pick 1 of 2', align: 'left' },
              { text: ' one feels warmer.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Use whichever (not whatever) when choosing from a small, concrete list on the table ("whichever of these two seats"). Use whatever when the sky is the limit ("eat whatever you want").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Take ' },
              { text: 'whichever', tone: 'b' },
              { text: ' exit is closer to your hotel, North or South.' },
            ],
          },
          {
            parts: [
              { text: 'You can cook ' },
              { text: 'whatever', tone: 'b' },
              { text: ' you feel like tonight; I am not picky.' },
            ],
          },
          {
            parts: [
              { text: 'Choose ' },
              { text: 'whichever', tone: 'b' },
              { text: ' meeting slot works best, Tuesday or Thursday.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Should we take the Nozomi or the Hikari to Kyoto?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Let us hop on ' },
              { text: 'whichever', tone: 'b' },
              { text: ' train leaves first!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Add -ever (whoever, wherever, whenever, whatever) to leave the choice completely open.',
      'Start with whatever, wherever, or whenever to mean "no matter what happens."',
      'Pick whichever for a small set of options, and whatever for an open menu.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Open person, place, and time',
        instruction: 'Tap the right -ever word for each chat.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Where should I put my suitcase?',
          before: 'Put it',
          options: ['wherever', 'whenever'],
          circled: 'wherever',
          after: 'there is extra floor space.',
        },
        slashItems: [
          {
            id: '152-s1',
            speakerA: 'When can I return your charger?',
            before: 'Drop it off',
            options: ['whenever', 'wherever'],
            correct: 'whenever',
            after: 'you are near my desk.',
          },
          {
            id: '152-s2',
            speakerA: 'Who gets the last strawberry mochi?',
            before: '',
            options: ['Whoever', 'Wherever'],
            correct: 'Whoever',
            after: 'cleans the kitchen table first!',
          },
          {
            id: '152-s3',
            speakerA: 'Where do you want to sit in the cafe?',
            before: 'Let us grab seats',
            options: ['wherever', 'whoever'],
            correct: 'wherever',
            after: 'the sun hits the table.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: '"No matter what" openings',
        instruction: 'Rewrite each "No matter..." opener as one clean -ever word.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'No matter what happens ->',
          cue: 'one word',
          answer: 'Whatever',
          after: 'happens, stay calm.',
        },
        transformItems: [
          {
            id: '152-t1',
            before: 'No matter what the forecast says ->',
            cue: 'one word',
            accepted: ['whatever'],
            displayAnswer: 'Whatever',
            after: 'the forecast says, bring a light jacket.',
          },
          {
            id: '152-t2',
            before: 'No matter where Maya goes ->',
            cue: 'one word',
            accepted: ['wherever'],
            displayAnswer: 'Wherever',
            after: 'Maya goes, she finds great ramen.',
          },
          {
            id: '152-t3',
            before: 'No matter who calls ->',
            cue: 'one word',
            accepted: ['whoever'],
            displayAnswer: 'Whoever',
            after: 'calls, tell them I am in a meeting.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'whichever (small list) vs. whatever (open)',
        instruction: 'Tap whichever for a small list, or whatever for unlimited options.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'I have green tea and roasted barley tea.',
          before: 'I will happily drink',
          options: ['whichever', 'whatever'],
          circled: 'whichever',
          after: 'one you brew.',
        },
        slashItems: [
          {
            id: '152-s4',
            speakerA: 'Do you want the window seat or the aisle seat?',
            before: 'You can pick',
            options: ['whichever', 'whatever'],
            correct: 'whichever',
            after: 'seat you like better.',
          },
          {
            id: '152-s5',
            speakerA: 'What should we eat for dinner in Shibuya?',
            before: 'I am starving, so let us eat',
            options: ['whatever', 'whichever'],
            correct: 'whatever',
            after: 'sounds delicious to you.',
          },
          {
            id: '152-s6',
            speakerA: 'We narrowed the hotel down to two spots in Kyoto.',
            before: 'Book',
            options: ['whichever', 'whatever'],
            correct: 'whichever',
            after: 'one is closer to the station.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '152-own',
      cue: 'Write one friendly line using whoever, whichever, whatever, wherever, or whenever.',
      example: 'Call me whenever you get off the train, and we can pick whichever cafe is open.',
      placeholder: 'e.g. Text me whenever you finish work, and we can eat whatever you like.',
      checkRule: {
        groups: [['\\b(whoever|whichever|whatever|wherever|whenever)\\b']],
        minWords: 4,
        hint: 'Use one -ever word such as whoever, whichever, whatever, wherever, or whenever.',
        success: 'Easygoing and natural! That -ever word opens the door smoothly.',
      },
    },
  },

  /* =====================================================================
   * 153. Reporting news without naming a source
   * ===================================================================== */
  {
    id: '153',
    number: 153,
    sectionId: 10,
    stage: 4,
    title: 'Reporting news without naming a source',
    subtitle: 'Distance yourself with It is said / believed / reported that.',
    patternPreview: 'It is said that..., is known to be...',
    coverLeft: 'assets/grammar/ch-153-a.jpg',
    coverRight: 'assets/grammar/ch-153-b.jpg',
    searchTerms:
      '153 153 reporting news without naming a source it is said that..., is known to be... 1. distance yourself with it is said / believed / reported that.... 2. topic up front: [subject] is known / expected + to [verb] (or to have + done for past). 3',
    colorKey: {
      aLabel: 'It is said that...',
      bLabel: 'Topic + is said to...',
    },
    points: [
      {
        number: 1,
        title: 'Distance frame: It is said / believed / reported that...',
        explain:
          'Start with It is said, believed, or reported that to share news without naming one exact source.',
        image: {
          src: 'assets/grammar/ch-153-a.jpg',
          alt: 'Warm lantern light glowing outside a famous hidden back-alley ramen shop in Shibuya',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'It is said that', tone: 'a', arrow: 'general rumor', align: 'right' },
              { text: ' this back-alley shop simmers its broth for eighteen hours.' },
            ],
          },
          {
            parts: [
              { text: 'It is reported that', tone: 'a', arrow: 'news distance', align: 'right' },
              { text: ' the new station line will open next spring.' },
            ],
          },
        ],
        build: {
          caption: 'Two clean ways to report general belief without a source',
          headers: [
            { label: 'It-opener (full line)', tone: 'a' },
            { label: 'Topic first (+ to + verb)', tone: 'b' },
          ],
          rows: [
            [
              { text: 'It is said that the broth is rich.', tone: 'a' },
              { text: 'The broth is said to be rich.', tone: 'b' },
            ],
            [
              { text: 'It is known that Kyoto gets busy.', tone: 'a' },
              { text: 'Kyoto is known to get busy.', tone: 'b' },
            ],
            [
              { text: 'It is expected that fares will rise.', tone: 'a' },
              { text: 'Fares are expected to rise.', tone: 'b' },
            ],
            [
              { text: 'It is thought that he lived here.', tone: 'a' },
              { text: 'He is thought to have lived here.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'News reporters and articles love "It is said that..." to stay neutral when a fact isn\'t proven yet. In everyday chat, people usually just say "I heard..." or "They say...".',
        },
        moreExamples: [
          {
            parts: [
              { text: 'It is believed that', tone: 'a' },
              { text: ' the wooden shrine dates back over four hundred years.' },
            ],
          },
          {
            parts: [
              { text: 'It is thought that', tone: 'a' },
              { text: ' cherry blossoms will peak early in Tokyo this year.' },
            ],
          },
          {
            parts: [
              { text: 'It is expected that', tone: 'a' },
              { text: ' the startup will hire twenty more designers.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why is there always a line down that tiny Shibuya street?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It is said that', tone: 'a' },
              { text: ' the chef trained in Sapporo for fifteen years.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Topic up front: is said / known / expected to...',
        explain:
          'Put the topic first with is said, known, or expected + to + verb (or to have + third form for past).',
        image: {
          src: 'assets/grammar/ch-153-b.jpg',
          alt: 'A steaming bowl of rich miso ramen served on a dark wood counter in Tokyo',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'That tiny Shibuya ramen shop ' },
              { text: 'is said to have', tone: 'b', arrow: 'topic up front', align: 'left' },
              { text: ' the richest broth in Tokyo.' },
            ],
          },
          {
            parts: [
              { text: 'The castle gate ' },
              { text: 'is believed to have been', tone: 'b', arrow: 'past: to have done', align: 'left' },
              { text: ' built in 1603.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never mix the two frames! Never say "He is said that he is rich." Pick ONE clean track: either "It is said that he is rich" OR "He is said to be rich."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The Shinkansen ' },
              { text: 'is known to be', tone: 'b' },
              { text: ' one of the most punctual trains in the world.' },
            ],
          },
          {
            parts: [
              { text: 'The typhoon ' },
              { text: 'is expected to reach', tone: 'b' },
              { text: ' Osaka by Friday evening.' },
            ],
          },
          {
            parts: [
              { text: 'A famous poet ' },
              { text: 'is thought to have stayed', tone: 'b' },
              { text: ' at this Hakone inn.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is that old jazz bar in Ginza really that famous?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Oh yes! It ' },
              { text: 'is known to have', tone: 'b' },
              { text: ' over five thousand vinyl records.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Existence rumors: There is / are thought to be...',
        explain:
          'Use There is thought to be (one) or There are said to be (2+) for rumors about what exists.',
        heroes: [
          {
            parts: [
              { text: 'There are said to be', tone: 'b', arrow: '2+ things exist', align: 'right' },
              { text: ' over ten thousand ramen shops in greater Tokyo.' },
            ],
          },
          {
            parts: [
              { text: 'There is thought to be', tone: 'b', arrow: '1 hidden thing', align: 'right' },
              { text: ' a secret garden behind the Kyoto temple.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'There are believed to be', tone: 'b' },
              { text: ' several hot springs under that valley.' },
            ],
          },
          {
            parts: [
              { text: 'There is reported to be', tone: 'b' },
              { text: ' a delay near Shinagawa Station.' },
            ],
          },
          {
            parts: [
              { text: 'There are expected to be', tone: 'b' },
              { text: ' record crowds for cherry-blossom weekend.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How many tiny bars fit inside Golden Gai?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'There are said to be', tone: 'b' },
              { text: ' more than two hundred tucked into those six alleys!' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use It is said / believed / reported that... to share news without naming a source.',
      'Or put the topic first with is said / known / expected + to + verb.',
      'Never mix both patterns; use There is / are thought to be for rumors about numbers.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Distancing with It is said / reported that',
        instruction: 'Tap the clean source-free opener.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did you hear about the new airport express?',
          before: '',
          options: ['It is reported that', 'It reports that'],
          circled: 'It is reported that',
          after: 'trains will run every ten minutes.',
        },
        slashItems: [
          {
            id: '153-s1',
            speakerA: 'Why do locals love that tiny tea shop?',
            before: '',
            options: ['It is said that', 'It is saying that'],
            correct: 'It is said that',
            after: 'the owner roasts every batch by hand.',
          },
          {
            id: '153-s2',
            speakerA: 'How old is the stone bridge in Kyoto?',
            before: '',
            options: ['It is believed that', 'It believes that'],
            correct: 'It is believed that',
            after: 'it was built three centuries ago.',
          },
          {
            id: '153-s3',
            speakerA: 'Will the new Tokyo tower open this autumn?',
            before: '',
            options: ['It is expected that', 'It expects that'],
            correct: 'It is expected that',
            after: 'the observation deck will open in October.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Moving the topic up front (+ to + verb)',
        instruction: 'Rewrite each line with is / are + said / known / expected + to.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'It is said that this broth is amazing -> This broth',
          cue: 'said / be',
          answer: 'is said to be',
          after: 'amazing.',
        },
        transformItems: [
          {
            id: '153-t1',
            before: 'It is expected that the storm will pass soon -> The storm',
            cue: 'expected / pass',
            accepted: ['is expected to pass'],
            displayAnswer: 'is expected to pass',
            after: 'soon.',
          },
          {
            id: '153-t2',
            before: 'It is known that Kyoto has calm mornings -> Kyoto',
            cue: 'known / have',
            accepted: ['is known to have'],
            displayAnswer: 'is known to have',
            after: 'calm mornings.',
          },
          {
            id: '153-t3',
            before: 'It is thought that the artist lived here -> The artist',
            cue: 'thought / live (past)',
            accepted: ['is thought to have lived'],
            displayAnswer: 'is thought to have lived',
            after: 'here.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Existence rumors with There is / are',
        instruction: 'Tap is or are to match the number of things.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Are there really many hot springs in Kyushu?',
          before: 'There',
          options: ['are said to be', 'is said to be'],
          circled: 'are said to be',
          after: 'thousands of natural springs there.',
        },
        slashItems: [
          {
            id: '153-s4',
            speakerA: 'Is there a quiet trail behind the shrine?',
            before: 'There',
            options: ['is thought to be', 'are thought to be'],
            correct: 'is thought to be',
            after: 'a hidden cedar path behind the main hall.',
          },
          {
            id: '153-s5',
            speakerA: 'Will crowds be big for the fireworks?',
            before: 'There',
            options: ['are expected to be', 'is expected to be'],
            correct: 'are expected to be',
            after: 'huge crowds along the riverbanks.',
          },
          {
            id: '153-s6',
            speakerA: 'Is that bakery famous in Nagoya?',
            before: 'That shop',
            options: ['is said to serve', 'is said that it serves'],
            correct: 'is said to serve',
            after: 'the softest toast in town.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '153-own',
      cue: 'Write one news or food-rumor sentence using It is said / believed that... OR ... is said / known to...',
      example: 'That corner bakery in Kyoto is said to make the best curry bread in the city.',
      placeholder: 'e.g. It is said that this ramen shop has the richest broth in Tokyo.',
      checkRule: {
        groups: [
          [
            '\\b(it is|it\'s)\\s+(said|believed|reported|thought|known|expected)\\s+that\\b',
            '\\b(is|are|was|were)\\s+(said|believed|reported|thought|known|expected)\\s+to\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use It is said / believed / reported that..., OR [topic] is said / known / expected to...',
        success: 'Sounds just like a polished journalist or food critic!',
      },
    },
  },

  /* =====================================================================
   * 154. Rules and hindsight on the receiver
   * ===================================================================== */
  {
    id: '154',
    number: 154,
    sectionId: 10,
    stage: 4,
    title: 'Rules and hindsight on the receiver',
    subtitle: 'Present/future rule on receiver: must / can / should + be + third form.',
    patternPreview: 'must be approved, should have been told',
    coverLeft: 'assets/grammar/ch-154-a.jpg',
    coverRight: 'assets/grammar/ch-154-b.jpg',
    searchTerms:
      '154 154 rules and hindsight on the receiver must be approved, should have been told 1. present/future rule on receiver: must / can / should + be + third form. 2. past hindsight on receiver: should / could / might + have been + third form.',
    colorKey: {
      aLabel: 'Present/future rule (+ be + done)',
      bLabel: 'Past hindsight (+ have been + done)',
    },
    points: [
      {
        number: 1,
        title: 'Rules & choices now: must / can / should + be + third form',
        explain:
          'Put must, can, or should + be + third form when a rule or choice focuses on what receives the action.',
        image: {
          src: 'assets/grammar/ch-154-a.jpg',
          alt: 'Apartment renovation floor plans stamped with approval on a Tokyo desk',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'All apartment renovation permits ' },
              { text: 'must be approved', tone: 'a', arrow: 'rule on receiver', align: 'left' },
              { text: ' in advance.' },
            ],
          },
          {
            parts: [
              { text: 'Your IC card ' },
              { text: 'can be recharged', tone: 'a', arrow: 'option on receiver', align: 'right' },
              { text: ' at any pink machine.' },
            ],
          },
        ],
        build: {
          caption: 'Keep be (now) or have been (past) before the third form',
          headers: [
            { label: 'Time' },
            { label: 'Helper + be form', tone: 'a' },
            { label: 'Third form', tone: 'b' },
          ],
          rows: [
            [
              { text: 'Rule now' },
              { text: 'must be / should be', tone: 'a' },
              { text: 'approved / sorted / checked', tone: 'b' },
            ],
            [
              { text: 'Option now' },
              { text: 'can be / may be', tone: 'a' },
              { text: 'recharged / reserved / picked up', tone: 'b' },
            ],
            [
              { text: 'Missed past' },
              { text: 'should have been', tone: 'b' },
              { text: 'notified / fixed / cleaned', tone: 'b' },
            ],
            [
              { text: 'Past possibility' },
              { text: 'could / might have been', tone: 'b' },
              { text: 'delayed / damaged / moved', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never drop be or have been! Say "must be checked" (never "must checked") and "should have been told" (never "should have told" when talking about the person who needed the news).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Plastic bottles ' },
              { text: 'should be rinsed', tone: 'a' },
              { text: ' before Thursday recycling pickup.' },
            ],
          },
          {
            parts: [
              { text: 'Large suitcases ' },
              { text: 'must be booked', tone: 'a' },
              { text: ' ahead on the Tokaido Shinkansen.' },
            ],
          },
          {
            parts: [
              { text: 'These ramen tickets ' },
              { text: 'cannot be refunded', tone: 'a' },
              { text: ' after the kitchen starts cooking.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Can I bring my iced coffee onto the museum floor?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No, all drinks ' },
              { text: 'must be kept', tone: 'a' },
              { text: ' in a locker or finished outside.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Past hindsight: should / could / might + have been + third form',
        explain:
          'Use should, could, or might + have been + third form to look back at what should have happened to someone.',
        image: {
          src: 'assets/grammar/ch-154-b.jpg',
          alt: 'Neighbors reading a renovation notice board inside a bright Japanese apartment lobby',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The neighbors ' },
              { text: 'should have been notified', tone: 'b', arrow: 'missed past action', align: 'right' },
              { text: ' before the drilling started.' },
            ],
          },
          {
            parts: [
              { text: 'Your missing umbrella ' },
              { text: 'might have been turned in', tone: 'b', arrow: 'past guess on item', align: 'left' },
              { text: ' at the station office.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Focusing on the receiver lets you point out a missed step politely ("They should have been notified") without blaming one person by name. In speech, "have been" blends to "\'ve been."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'That leaky kitchen faucet ' },
              { text: 'should have been fixed', tone: 'b' },
              { text: ' last month.' },
            ],
          },
          {
            parts: [
              { text: 'The parcel ' },
              { text: 'could have been delivered', tone: 'b' },
              { text: ' to the wrong building.' },
            ],
          },
          {
            parts: [
              { text: 'Passengers ' },
              { text: 'should have been told', tone: 'b' },
              { text: ' about the platform change sooner.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Why is the hallway elevator shut off right now?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Maintenance! Honestly, residents ' },
              { text: 'should have been warned', tone: 'b' },
              { text: ' yesterday.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'For rules on a receiver now, use must / can / should + be + third form.',
      'For past hindsight on a receiver, use should / could / might + have been + third form.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Rules & choices on the receiver',
        instruction: 'Tap the correct helper + be + third form.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'When is the office travel form due?',
          before: 'All receipts',
          options: ['must be submitted', 'must submitted'],
          circled: 'must be submitted',
          after: 'by Friday at five.',
        },
        slashItems: [
          {
            id: '154-s1',
            speakerA: 'Where can I buy a reserve seat for Osaka?',
            before: 'Tickets',
            options: ['can be bought', 'can bought'],
            correct: 'can be bought',
            after: 'online or at the green machine.',
          },
          {
            id: '154-s2',
            speakerA: 'How do we sort glass bottles in Shibuya?',
            before: 'Caps',
            options: ['should be removed', 'should removed'],
            correct: 'should be removed',
            after: 'before placing them in the crate.',
          },
          {
            id: '154-s3',
            speakerA: 'Is flash photography okay inside the temple?',
            before: 'No, cameras',
            options: ['must be turned off', 'must turn off'],
            correct: 'must be turned off',
            after: 'inside the main hall.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Past hindsight on the receiver',
        instruction: 'Type should / might / could + have been + the third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The neighbors',
          cue: 'should / notify',
          answer: 'should have been notified',
          after: 'last week.',
        },
        transformItems: [
          {
            id: '154-t1',
            before: 'The broken ticket gate',
            cue: 'should / repair',
            accepted: ['should have been repaired', "should've been repaired"],
            displayAnswer: 'should have been repaired',
            after: 'before morning rush hour.',
          },
          {
            id: '154-t2',
            before: 'My lost scarf',
            cue: 'might / find',
            accepted: ['might have been found', "might've been found"],
            displayAnswer: 'might have been found',
            after: 'by the station cleaner.',
          },
          {
            id: '154-t3',
            before: 'Our Tokyo team',
            cue: 'should / tell',
            accepted: ['should have been told', "should've been told"],
            displayAnswer: 'should have been told',
            after: 'about the schedule change earlier.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '154-own',
      cue: 'Write one office, train, or apartment sentence using must / can / should be + third form OR should have been + third form.',
      example: 'Phones should be kept on silent mode on every train in Japan.',
      placeholder: 'e.g. Shoes must be taken off at the door, or We should have been told earlier.',
      checkRule: {
        groups: [
          [
            "\\b(must|can|cannot|can't|should|shouldn't|could|might|may)\\s+(be|have been|'ve been)\\s+[a-z]+\\b",
          ],
        ],
        minWords: 4,
        hint: 'Use must / can / should + be + third form, or should / could / might + have been + third form.',
        success: 'Crisp and official! You kept be / have been right where it belongs.',
      },
    },
  },

  /* =====================================================================
   * 155. Softening claims
   * ===================================================================== */
  {
    id: '155',
    number: 155,
    sectionId: 10,
    stage: 4,
    title: 'Softening claims',
    subtitle: 'Tone down sweeping claims with suggest, tends to, arguably, in general.',
    patternPreview: 'seems to, appears to, tends to, would seem',
    coverLeft: 'assets/grammar/ch-155-a.jpg',
    coverRight: 'assets/grammar/ch-155-b.jpg',
    searchTerms:
      '155 155 softening claims seems to, appears to, tends to, would seem 1. tone down sweeping claims with suggest, tends to, arguably, in general. 2. polite distance: it seems / appears that... or [subject] seems / appears to.... 3.',
    colorKey: {
      aLabel: 'Soft claim (tends to / suggest)',
      bLabel: 'Polite distance (seems / would seem)',
    },
    points: [
      {
        number: 1,
        title: 'Softening bold claims: suggest, tends to, arguably, in general',
        explain:
          'Soften bold claims with suggest, tend to, arguably, or in general so your point sounds fair and smart.',
        image: {
          src: 'assets/grammar/ch-155-a.jpg',
          alt: 'Mina presenting neighborhood survey charts to coworkers in a calm Tokyo meeting room',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Recent surveys ' },
              { text: 'suggest', tone: 'a', arrow: 'softer than prove', align: 'left' },
              { text: ' locals ' },
              { text: 'tend to', tone: 'a', arrow: 'usual habit', align: 'left', pos: 'top' },
              { text: ' prefer the old skyline.' },
            ],
          },
          {
            parts: [
              { text: 'In general', tone: 'a', arrow: 'broad pattern', align: 'right' },
              { text: ', Kyoto is ' },
              { text: 'arguably', tone: 'a', arrow: 'fair opinion', align: 'left' },
              { text: ' prettiest right after sunrise.' },
            ],
          },
        ],
        build: {
          caption: 'Turn a sweeping claim into a balanced, credible point',
          headers: [
            { label: 'Too absolute' },
            { label: 'Balanced soft version', tone: 'a' },
          ],
          rows: [
            [
              { text: 'Trains are always packed.' },
              { text: 'Trains tend to get crowded around eight.', tone: 'a' },
            ],
            [
              { text: 'The survey proves people hate it.' },
              { text: 'The survey suggests people prefer quieter streets.', tone: 'a' },
            ],
            [
              { text: 'The storm is slowing down.' },
              { text: 'The storm appears to be slowing down.', tone: 'b' },
            ],
            [
              { text: 'There was a billing mistake.' },
              { text: 'It would seem that there was a small error.', tone: 'b' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Sounding 100% certain ("Locals hate the new tower") can feel blunt or easy to argue against. Softeners like "tend to" and "suggest" actually make your point sound calmer and more trustworthy.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'In general', tone: 'a' },
              { text: ', neighborhood bakeries ' },
              { text: 'tend to', tone: 'a' },
              { text: ' sell out before three.' },
            ],
          },
          {
            parts: [
              { text: 'Early numbers ' },
              { text: 'suggest', tone: 'a' },
              { text: ' remote workers spend more at local cafes.' },
            ],
          },
          {
            parts: [
              { text: 'Hokkaido has ' },
              { text: 'arguably', tone: 'a' },
              { text: ' the freshest dairy ice cream in Japan.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Does every commuter in Tokyo hate rainy Mondays?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Well, ' },
              { text: 'in general', tone: 'a' },
              { text: ', trains ' },
              { text: 'tend to', tone: 'a' },
              { text: ' run slower when it pours.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Polite distance: seems / appears',
        explain:
          'Use It seems / appears that or put the topic first with seems / appears to when signs point one way.',
        image: {
          src: 'assets/grammar/ch-155-b.jpg',
          alt: 'Clouds breaking softly over Tokyo Bay as a summer typhoon moves away',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The typhoon ' },
              { text: 'appears to be', tone: 'b', arrow: 'signs show this', align: 'right' },
              { text: ' slowing down near the coast.' },
            ],
          },
          {
            parts: [
              { text: 'It seems that', tone: 'b', arrow: 'polite distance', align: 'right' },
              { text: ' our courier dropped the box at the wrong lobby.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never stack like and that together! Say "It seems that..." (clean/formal) OR "It seems like..." (casual speech), never "It seems like that..."',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'seems to enjoy', tone: 'b' },
              { text: ' her new design team in Osaka.' },
            ],
          },
          {
            parts: [
              { text: 'It appears that', tone: 'b' },
              { text: ' the east elevator is out of service.' },
            ],
          },
          {
            parts: [
              { text: 'The ticket machine ' },
              { text: 'seems to have', tone: 'b' },
              { text: ' frozen on the payment screen.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is the afternoon ferry to Enoshima still running?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It appears that', tone: 'b' },
              { text: ' the wind is calming down, so it ' },
              { text: 'seems to be', tone: 'b' },
              { text: ' back on schedule.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Extra tact: It would seem / would appear',
        explain:
          'Add would before seem or appear to sound extra polite and careful in formal emails or discussions.',
        heroes: [
          {
            parts: [
              { text: 'It would seem that', tone: 'b', arrow: 'extra polite tact', align: 'right' },
              { text: ' the attachment was left off the email.' },
            ],
          },
          {
            parts: [
              { text: 'The invoice ' },
              { text: 'would appear to', tone: 'b', arrow: 'gentle correction', align: 'right' },
              { text: ' include last month twice.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'It would appear that', tone: 'b' },
              { text: ' we booked two rooms under the same name.' },
            ],
          },
          {
            parts: [
              { text: 'There ' },
              { text: 'would seem to be', tone: 'b' },
              { text: ' a small mix-up with the delivery date.' },
            ],
          },
          {
            parts: [
              { text: 'It would seem that', tone: 'b' },
              { text: ' both teams share the exact same goal.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'How can I point out this budget typo without sounding harsh?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Try: "' },
              { text: 'It would seem that', tone: 'b' },
              { text: ' the March total is slightly off."' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Tone down sweeping claims with suggest, tend to, arguably, or in general.',
      'Use seems or appears (+ that / to) to share a careful read of the clues.',
      'Add would seem or would appear for extra tact in formal work emails.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Softening sweeping claims',
        instruction: 'Tap the balanced word that softens the claim.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Are Kyoto summers always quiet?',
          before: 'In general, tourist spots',
          options: ['tend to', 'prove to'],
          circled: 'tend to',
          after: 'stay lively all August.',
        },
        slashItems: [
          {
            id: '155-s1',
            speakerA: 'What did the commuter poll find?',
            before: 'The numbers',
            options: ['suggest', 'force'],
            correct: 'suggest',
            after: 'riders prefer quieter morning cars.',
          },
          {
            id: '155-s2',
            speakerA: 'Is autumn the best time for Nikko?',
            before: 'October is',
            options: ['arguably', 'never'],
            correct: 'arguably',
            after: 'the prettiest month to visit.',
          },
          {
            id: '155-s3',
            speakerA: 'Do neighborhood cafes close early on Sundays?',
            before: '',
            options: ['In general,', 'Always'],
            correct: 'In general,',
            after: 'small roasters tend to close around six.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Using seems and appears cleanly',
        instruction: 'Tap the clean frame without stacking like and that.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Why is the station screen blank?',
          before: '',
          options: ['It seems that', 'It seems like that'],
          circled: 'It seems that',
          after: 'the board is restarting.',
        },
        slashItems: [
          {
            id: '155-s4',
            speakerA: 'Is the typhoon moving north?',
            before: 'Yes, the storm',
            options: ['appears to be', 'appears that be'],
            correct: 'appears to be',
            after: 'weakening near Tokyo Bay.',
          },
          {
            id: '155-s5',
            speakerA: 'Did Ren get our message?',
            before: '',
            options: ['It appears that', 'It appears like that'],
            correct: 'It appears that',
            after: 'his phone is still in airplane mode.',
          },
          {
            id: '155-s6',
            speakerA: 'How is Maya liking her new apartment?',
            before: 'She',
            options: ['seems to love', 'seems loving'],
            correct: 'seems to love',
            after: 'the sunny balcony.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Extra tact with would seem / would appear',
        instruction: 'Soften each blunt line with It would seem that or would appear to.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'You forgot the file ->',
          cue: 'It would seem...',
          answer: 'It would seem that',
          after: 'the file was not attached.',
        },
        transformItems: [
          {
            id: '155-t1',
            before: 'There is a typo in the total ->',
            cue: 'It would seem...',
            accepted: ['it would seem that', 'it would appear that'],
            displayAnswer: 'It would seem that',
            after: 'there is a small typo in the total.',
          },
          {
            id: '155-t2',
            before: 'The schedule has a conflict -> The schedule',
            cue: 'would appear / have',
            accepted: ['would appear to have', 'would seem to have'],
            displayAnswer: 'would appear to have',
            after: 'a small conflict on Friday.',
          },
          {
            id: '155-t3',
            before: 'The shipment went to Osaka ->',
            cue: 'It would appear...',
            accepted: ['it would appear that', 'it would seem that'],
            displayAnswer: 'It would appear that',
            after: 'the shipment was sent to Osaka.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '155-own',
      cue: 'Write one thoughtful, softened claim about travel, weather, or work using tend(s) to, seems to, appears to, or It would seem that.',
      example: 'In general, trains in Tokyo tend to get quieter after nine in the morning.',
      placeholder: 'e.g. It seems that spring starts earlier each year, and locals tend to love outdoor cafes.',
      checkRule: {
        groups: [
          [
            '\\b(tends? to|seems? to|appears? to|it seems (that|like)|it appears that|it would (seem|appear) that|would (seem|appear) to|suggests?\\b|arguably|in general)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Soften your sentence with tend(s) to, seems to, appears to, suggest, arguably, or It would seem that.',
        success: 'Measured and persuasive! Softening a claim makes listeners trust you more.',
      },
    },
  },
]
