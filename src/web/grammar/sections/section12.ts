import type { GrammarChapter } from '../types'

export const chapters: readonly GrammarChapter[] = [
  /* =====================================================================
   * 168. Leaving obvious words out to sound natural
   * ===================================================================== */
  {
    id: '168',
    number: 168,
    sectionId: 12,
    stage: 4,
    title: 'Leaving obvious words out to sound natural',
    subtitle:
      'Drop repeated subjects and helpers after and, but, or or (grabbed coffee, scanned her Suica).',
    patternPreview: 'trimming repeats & short Q&A',
    coverLeft: 'assets/grammar/ch-168-a.jpg',
    coverRight: 'assets/grammar/ch-168-b.jpg',
    searchTerms:
      '168 168 leaving obvious words out to sound natural trimming repeats & short q&a 1. drop repeated subjects and helpers after and, but, or or (grabbed coffee, scanned her suica, and made the train). 2. use clean short fragments in everyday q&',
    colorKey: {
      aLabel: 'Trimmed repeats',
      bLabel: 'Short Q&A replies',
    },
    points: [
      {
        number: 1,
        title: 'Drop repeated people and helpers',
        explain:
          'After and, but, or or, skip the same person or helper word so your sentence flows smoothly.',
        image: {
          src: 'assets/grammar/ch-168-a.jpg',
          alt: 'Woman holding an iced latte while tapping her Suica card at a Tokyo train gate',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Mina ' },
              { text: 'grabbed', tone: 'a', arrow: '1st action', align: 'right' },
              { text: ' an iced latte, ' },
              { text: 'scanned', tone: 'a', arrow: 'same person', align: 'right', pos: 'top' },
              { text: ' her Suica, and ' },
              { text: 'made', tone: 'a', arrow: 'no extra "she"', align: 'left' },
              { text: ' the train.' },
            ],
          },
          {
            parts: [
              { text: 'Ren has finished the slides ' },
              { text: 'and', tone: 'a' },
              { text: ' ' },
              { text: 'sent', tone: 'a', arrow: 'skips "has"', align: 'left' },
              { text: ' them to Osaka.' },
            ],
          },
        ],
        build: {
          caption: 'How to trim repeated words inside one sentence',
          headers: [
            { label: 'Full version (clunky)' },
            { label: 'Natural trimmed version', tone: 'a' },
            { label: 'What dropped' },
          ],
          rows: [
            [
              { text: 'Mina scanned her card, and she made it.' },
              { text: 'Mina scanned her card and made it.', tone: 'a' },
              { text: 'repeated person' },
            ],
            [
              { text: 'Ren has packed and he has locked up.' },
              { text: 'Ren has packed and locked up.', tone: 'a' },
              { text: 'person + has' },
            ],
            [
              { text: 'We can walk or we can take a cab.' },
              { text: 'We can walk or take a cab.', tone: 'a' },
              { text: 'person + can' },
            ],
            [
              { text: 'Yuki was tired, but she was happy.' },
              { text: 'Yuki was tired, but happy.', tone: 'a' },
              { text: 'person + was' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Only drop the person inside one sentence after and, but, or or. When starting a new sentence, keep the person ("She made it," not bare "Made it") so your meaning stays clear.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken stepped off the train, ' },
              { text: 'bought', tone: 'a' },
              { text: ' a warm tea, and ' },
              { text: 'walked', tone: 'a' },
              { text: ' to the office.' },
            ],
          },
          {
            parts: [
              { text: 'We can ride the local train or ' },
              { text: 'wait', tone: 'a' },
              { text: ' five minutes for the express.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi was soaked from the shower, but ' },
              { text: 'still smiling', tone: 'a' },
              { text: ' at the cafe.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did Mina catch the 8:15 express?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Barely! She grabbed a latte, ' },
              { text: 'tapped', tone: 'a' },
              { text: ' her Suica, and ' },
              { text: 'jumped', tone: 'a' },
              { text: ' right on.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Clean short replies in everyday Q&A',
        explain:
          'In casual chats, answer with just the key piece instead of repeating the whole question.',
        image: {
          src: 'assets/grammar/ch-168-b.jpg',
          alt: 'Two coworkers chatting warmly beside a bright Tokyo station departure board',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: '"What time does the bus leave?" "' },
              { text: 'Eight fifteen.', tone: 'b', arrow: 'just the answer', align: 'left' },
              { text: '"' },
            ],
          },
          {
            parts: [
              { text: '"Want iced matcha or hot?" "' },
              { text: 'Iced, please.', tone: 'b', arrow: 'clean short reply', align: 'left' },
              { text: '"' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Why do native speakers reply with short pieces like "Eight fifteen" instead of full textbook sentences? Repeating the whole question sounds stiff or robotic in real chat; short answers keep the pace warm and lively.',
        },
        moreExamples: [
          {
            parts: [
              { text: '"Where did you get that bento?" "' },
              { text: 'At Tokyo Station.', tone: 'b' },
              { text: '"' },
            ],
          },
          {
            parts: [
              { text: '"' },
              { text: 'Ready for lunch?', tone: 'b' },
              { text: '" "' },
              { text: 'Almost! Give me two minutes.', tone: 'b' },
              { text: '"' },
            ],
          },
          {
            parts: [
              { text: '"Which exit should we meet at?" "' },
              { text: 'The south one.', tone: 'b' },
              { text: '"' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'What time is our Kyoto train? ' },
              { text: 'Platform fourteen?', tone: 'b' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Eight fifteen', tone: 'b' },
              { text: ', and yes, ' },
              { text: 'right downstairs', tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Drop repeated people and helpers after and, but, or or inside one sentence.',
      'In casual Q&A, reply with just the key piece (Eight fifteen; Iced, please) instead of repeating everything.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Drop repeated people and helpers',
        instruction: 'Shorten the second half by dropping the repeated person (and helper if repeated).',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Mina grabbed coffee, and she made the train. -> Mina grabbed coffee',
          cue: 'trim repeat',
          answer: 'and made the train',
        },
        transformItems: [
          {
            id: '168-t1',
            before: 'Ken has printed the map and he has packed his bag. -> Ken has printed the map',
            cue: 'trim repeat',
            accepted: ['and packed his bag', 'and packed'],
            displayAnswer: 'and packed his bag',
          },
          {
            id: '168-t2',
            before: 'We can take the subway or we can walk home. -> We can take the subway',
            cue: 'trim repeat',
            accepted: ['or walk home'],
            displayAnswer: 'or walk home',
          },
          {
            id: '168-t3',
            before: 'Haruka checked her watch, and she ran for the bus. -> Haruka checked her watch',
            cue: 'trim repeat',
            accepted: ['and ran for the bus'],
            displayAnswer: 'and ran for the bus',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Natural short Q&A replies',
        instruction: 'Tap the cleanest, most natural everyday reply.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'What time does the izakaya open?',
          before: '',
          options: ['At five thirty.', 'Open at five thirty is.'],
          circled: 'At five thirty.',
          after: '',
        },
        slashItems: [
          {
            id: '168-s1',
            speakerA: 'Where did you buy those chopsticks?',
            before: '',
            options: ['In Kyoto.', 'Bought in Kyoto.'],
            correct: 'In Kyoto.',
            after: '',
          },
          {
            id: '168-s2',
            speakerA: 'Hot hojicha or iced?',
            before: '',
            options: ['Iced, please.', 'I want iced hojicha is please.'],
            correct: 'Iced, please.',
            after: '',
          },
          {
            id: '168-s3',
            speakerA: 'Did Sora catch the ferry?',
            before: 'Yes!',
            options: ['She made it right on time.', 'Made it right on time.'],
            correct: 'She made it right on time.',
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '168-own',
      cue: 'Write one sentence listing two or three actions you did today, dropping the repeated person after and, but, or or.',
      example:
        'I grabbed a warm coffee, tapped my Suica card, and caught the early train.',
      placeholder: 'e.g. I finished work, picked up dinner, and walked home.',
      checkRule: {
        groups: [
          ['\\b(and|but|or)\\s+(?!i\\b|he\\b|she\\b|we\\b|they\\b|you\\b)[a-z]+'],
        ],
        minWords: 5,
        hint: "Skip the repeated person right after and, but, or or (e.g., '...and caught the train').",
        success: 'Smooth flow! Notice how much lighter it sounds without repeating the person.',
      },
    },
  },

  /* =====================================================================
   * 169. Swapping repeated words
   * ===================================================================== */
  {
    id: '169',
    number: 169,
    sectionId: 12,
    stage: 4,
    title: 'Swapping repeated words',
    subtitle:
      'Replace nouns with one / ones / some, and compare cleanly with that of / those of (rent in Tokyo vs. that of Fukuoka).',
    patternPreview: 'one / ones / do / so / not / that of / those of',
    coverLeft: 'assets/grammar/ch-169-a.jpg',
    coverRight: 'assets/grammar/ch-169-b.jpg',
    searchTerms:
      '169 169 swapping repeated words one / ones / do / so / not / that of / those of 1. replace nouns with one / ones / some, and compare cleanly with that of / those of (rent in tokyo vs. that of fukuoka). 2. replace repeated actions with do / ',
    colorKey: {
      aLabel: 'Thing & action swaps',
      bLabel: 'Whole-idea replies (so / not)',
    },
    points: [
      {
        number: 1,
        title: 'Swap repeated things with one / ones / that of',
        explain:
          'Use one, ones, or some instead of repeating a thing. For formal comparisons, use that of or those of.',
        image: {
          src: 'assets/grammar/ch-169-a.jpg',
          alt: 'Apartment listings for Tokyo and Fukuoka spread on a wooden cafe table',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Rent in Tokyo is higher than ' },
              { text: 'that of', tone: 'a', arrow: '= the rent of', align: 'left' },
              { text: ' Fukuoka.' },
            ],
          },
          {
            parts: [
              { text: 'I lost my black umbrella, so I bought a clear ' },
              { text: 'one', tone: 'a', arrow: '= umbrella', align: 'right' },
              { text: '.' },
            ],
          },
        ],
        build: {
          caption: 'Quick swap map for repeated things',
          headers: [
            { label: 'What you replace' },
            { label: 'Swap word', tone: 'a' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'One counted thing' },
              { text: 'one', tone: 'a' },
              { text: 'a clear one (umbrella)' },
            ],
            [
              { text: '2+ counted things' },
              { text: 'ones', tone: 'a' },
              { text: 'the spicy ones (rice balls)' },
            ],
            [
              { text: 'Uncounted stuff' },
              { text: 'some', tone: 'a' },
              { text: 'grabbed some (oat milk)' },
            ],
            [
              { text: 'Formal compare (1 / 2+)' },
              { text: 'that of / those of', tone: 'a' },
              { text: 'that of Fukuoka / those of Osaka' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Save "that of / those of" for reports, news, or formal talks. In everyday chat, native speakers usually use \'s instead ("Tokyo\'s rent is higher than Fukuoka\'s").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'These matcha cookies are less sweet than the roasted tea ' },
              { text: 'ones', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'The train networks in Tokyo are bigger than ' },
              { text: 'those of', tone: 'a' },
              { text: ' most cities.' },
            ],
          },
          {
            parts: [
              { text: 'We ran out of iced coffee, so Sam picked up ' },
              { text: 'some', tone: 'a' },
              { text: ' downstairs.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Which walking shoes did you buy for Kyoto?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'The light gray ' },
              { text: 'ones', tone: 'a' },
              { text: '! My old ' },
              { text: 'ones', tone: 'a' },
              { text: ' were totally worn out.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Swap repeated actions with do / does / did',
        explain:
          'Use do, does, or did to echo an earlier action without repeating the same verb twice.',
        image: {
          src: 'assets/grammar/ch-169-b.jpg',
          alt: 'Two friends checking a train timetable app on a phone outside a station',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Yuki loves spicy miso ramen, and Ken ' },
              { text: 'does', tone: 'a', arrow: '= loves it', align: 'left' },
              { text: ' too.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi finished the Osaka report faster than I ' },
              { text: 'did', tone: 'a', arrow: '= finished it', align: 'right' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Ren bikes along the river every Sunday, and his sister ' },
              { text: 'does', tone: 'a' },
              { text: ' too.' },
            ],
          },
          {
            parts: [
              { text: "I didn't see the Sumida fireworks last night, but Maya " },
              { text: 'did', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Sora speaks more calmly in meetings than most people ' },
              { text: 'do', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you take the Chuo Line to work?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I ' },
              { text: 'do', tone: 'a' },
              { text: ', and Haruka ' },
              { text: 'does', tone: 'a' },
              { text: ' too.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Whole-idea replies with so and not',
        explain:
          'Swap a whole yes-or-no idea with so or not after think, hope, guess, or be afraid.',
        heroes: [
          {
            parts: [
              { text: '"Is the express delayed?" "' },
              { text: "I don't think so", tone: 'b', arrow: 'not + think so', align: 'right', pos: 'top' },
              { text: ', and ' },
              { text: 'I hope not', tone: 'b', arrow: 'hope + not', align: 'left' },
              { text: '."' },
            ],
          },
          {
            parts: [
              { text: '"Will the rain clear by evening?" "' },
              { text: 'I think so', tone: 'b', arrow: '= it will', align: 'left' },
              { text: '."' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Say "I don\'t think so" and "I hope not." Never say "I hope not so" or "I don\'t hope so."',
        },
        moreExamples: [
          {
            parts: [
              { text: '"Are the coin lockers by the north exit full?" "' },
              { text: "I'm afraid so.", tone: 'b' },
              { text: '"' },
            ],
          },
          {
            parts: [
              { text: '"Will the typhoon reach Kyoto tonight?" "' },
              { text: 'I guess not.', tone: 'b' },
              { text: '"' },
            ],
          },
          {
            parts: [
              { text: '"Did Taro reserve a table at the izakaya?" "' },
              { text: 'I believe so.', tone: 'b' },
              { text: '"' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is our favorite ramen stall still open at ten?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I hope so', tone: 'b' },
              { text: ', though on rainy nights ' },
              { text: "I'm afraid not", tone: 'b' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Swap repeated things with one, ones, or some, and use that of / those of in formal comparisons.',
      'Use do, does, or did to echo an earlier action without repeating the verb.',
      "Answer yes-or-no ideas cleanly with I think so, I don't think so, and I hope not.",
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Swap repeated things cleanly',
        instruction: 'Tap the right swap word so you do not repeat the thing.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The climate in Hokkaido is much cooler than',
          options: ['that of', 'those of'],
          circled: 'that of',
          after: 'Okinawa.',
        },
        slashItems: [
          {
            id: '169-s1',
            speakerA: 'Which bento box do you want?',
            before: 'The grilled salmon',
            options: ['one', 'ones', 'some'],
            correct: 'one',
            after: 'on the top shelf, please.',
          },
          {
            id: '169-s2',
            before: 'The streets of Kyoto are quieter than',
            options: ['that of', 'those of', 'ones of'],
            correct: 'those of',
            after: 'central Shibuya.',
          },
          {
            id: '169-s3',
            speakerA: 'Did we run out of green tea?',
            before: 'Almost, so I ordered',
            options: ['one', 'some', 'that of'],
            correct: 'some',
            after: 'online this morning.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Echo actions with do / does / did',
        instruction: 'Type do, does, or did to replace the repeated action.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Yuki walks to the station, and Ken',
          cue: 'echo action',
          answer: 'does',
          after: 'too.',
        },
        transformItems: [
          {
            id: '169-t1',
            before: 'Hana ordered iced matcha, and Sam',
            cue: 'echo past action',
            accepted: ['did'],
            displayAnswer: 'did',
            after: 'too.',
          },
          {
            id: '169-t2',
            before: 'Local bakeries open earlier than big department stores',
            cue: 'echo plural action',
            accepted: ['do'],
            displayAnswer: 'do',
            after: '.',
          },
          {
            id: '169-t3',
            before: 'Mina lives near Meguro River, and her brother',
            cue: 'echo present action',
            accepted: ['does'],
            displayAnswer: 'does',
            after: 'too.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Whole-idea replies with so and not',
        instruction: 'Tap the natural whole-idea reply.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Will the ferry be canceled tomorrow?',
          before: '',
          options: ['I hope not.', 'I hope not so.'],
          circled: 'I hope not.',
          after: '',
        },
        slashItems: [
          {
            id: '169-s4',
            speakerA: 'Is the Yamanote Line delayed right now?',
            before: '',
            options: ["I don't think so.", 'I think not so.'],
            correct: "I don't think so.",
            after: 'Trains look normal on the app.',
          },
          {
            id: '169-s5',
            speakerA: 'Did we miss the last express to Osaka?',
            before: '',
            options: ["I'm afraid so.", "I'm afraid it."],
            correct: "I'm afraid so.",
            after: 'The next one is a local.',
          },
          {
            id: '169-s6',
            speakerA: 'Will we have to work this Saturday?',
            before: '',
            options: ['I hope not!', "I don't hope so!"],
            correct: 'I hope not!',
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '169-own',
      cue: "Answer this question naturally using I think so, I don't think so, I hope so, or I hope not: 'Will it rain on your way home tonight?'",
      example: "I don't think so, and I really hope not because I forgot my umbrella.",
      placeholder: "e.g. I don't think so, and I hope not!",
      checkRule: {
        groups: [['\\b(think|hope|guess|believe|suppose|afraid)\\s+(so|not)\\b']],
        minWords: 4,
        hint: "Include a short reply like I think so, I don't think so, or I hope not.",
        success: 'Natural and crisp! Native speakers lean on those short swaps all day.',
      },
    },
  },

  /* =====================================================================
   * 170. Ending cleanly on to
   * ===================================================================== */
  {
    id: '170',
    number: 170,
    sectionId: 12,
    stage: 4,
    title: 'Ending cleanly on to',
    subtitle:
      "Stop cleanly at to instead of repeating the verb (wanted to stay, but couldn't afford to).",
    patternPreview: "I'd love to, if you don't want to",
    coverLeft: 'assets/grammar/ch-170-a.jpg',
    coverRight: 'assets/grammar/ch-170-b.jpg',
    searchTerms:
      "170 170 ending cleanly on to i'd love to, if you don't want to 1. stop cleanly at to instead of repeating the verb (wanted to stay, but couldn't afford to). 2. drop to completely after promise / try / forget, but always kee",
    colorKey: {
      aLabel: 'Stop cleanly on to',
      bLabel: 'Drop to completely',
    },
    points: [
      {
        number: 1,
        title: 'Stop right on to instead of repeating the action',
        explain:
          'When both people know the action, stop cleanly at to instead of saying the verb again.',
        image: {
          src: 'assets/grammar/ch-170-a.jpg',
          alt: 'Friends smiling outside a wooden Kyoto ryokan while checking train tickets',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'We wanted to stay another night in Kyoto, but we ' },
              { text: "couldn't afford to", tone: 'a', arrow: 'stops at to', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: '"Want to grab iced matcha after work?" "' },
              { text: "I'd love to", tone: 'a', arrow: 'no extra verb', align: 'left' },
              { text: '!"' },
            ],
          },
        ],
        build: {
          caption: 'Keep to vs. drop to at the end',
          headers: [
            { label: 'Verb family' },
            { label: 'Clean ending' },
            { label: 'Rule' },
          ],
          rows: [
            [
              { text: 'would love / would like' },
              { text: "I'd love to! / I'd like to.", tone: 'a' },
              { text: 'always keep to' },
            ],
            [
              { text: 'want / afford / expect / need' },
              { text: "couldn't afford to / don't want to", tone: 'a' },
              { text: 'always keep to' },
            ],
            [
              { text: 'promise / try / forget' },
              { text: 'I promise. / I tried. / I forgot!', tone: 'b' },
              { text: 'drop to completely' },
            ],
            [
              { text: 'would rather not' },
              { text: "I'd rather not.", tone: 'b' },
              { text: 'never takes to' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Why stop on "to" ("I\'d love to!")? Both speakers already know the action, so repeating it sounds heavy. Stopping cleanly on "to" keeps replies quick, friendly, and effortless.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Ken offered to carry the heavy box, even though he ' },
              { text: "didn't need to", tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "Mina couldn't get concert tickets in Shibuya, though she really " },
              { text: 'hoped to', tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: '"Can you join our Osaka call at three?" "' },
              { text: "I'd be happy to.", tone: 'a' },
              { text: '"' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Would you like to check out that new ramen shop tonight?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'd love to", tone: 'a' },
              { text: '! I actually ' },
              { text: 'meant to', tone: 'a' },
              { text: ' try it last week.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Drop to after promise, try, and forget',
        explain:
          'Drop to after promise, try, or forget. Keep to after want, would like, afford, and expect.',
        image: {
          src: 'assets/grammar/ch-170-b.jpg',
          alt: 'Two friends hiking a sunny cedar trail outside Kyoto with backpacks',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: '"Did you book the Shinkansen seats?" "Sorry, I ' },
              { text: 'forgot', tone: 'b', arrow: 'drop to here', align: 'left' },
              { text: '!"' },
            ],
          },
          {
            parts: [
              { text: "I didn't finish the whole deck, though I really " },
              { text: 'tried', tone: 'b', arrow: 'no to needed', align: 'right' },
              { text: '.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Never drop to after want or would like in statements or negatives. Always say "I don\'t want to" or "I\'d like to" (never bare "I don\'t want").',
        },
        moreExamples: [
          {
            parts: [
              { text: '"Will you message me once you land at Haneda?" "' },
              { text: 'I promise', tone: 'b' },
              { text: '!"' },
            ],
          },
          {
            parts: [
              { text: 'Haruka stayed until eight at the office, though she ' },
              { text: "didn't expect to", tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: "Taro wanted to upgrade his phone, but he just " },
              { text: "couldn't afford to", tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you remember to recharge your IC card?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Oops, I totally ' },
              { text: 'forgot', tone: 'b' },
              { text: '! Wait one second.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Keep to in negative if-lines',
        explain:
          'In polite if-lines with don\'t want or don\'t have, always keep to at the end.',
        heroes: [
          {
            parts: [
              { text: "You don't have to hike with us " },
              { text: "if you don't want to", tone: 'a', arrow: 'keep final to', align: 'left' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Leave the welcome party early ' },
              { text: 'if you need to', tone: 'a', arrow: 'clean ending', align: 'left' },
              { text: '.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Hana told Sam, "You don\'t have to eat natto ' },
              { text: "if you don't want to", tone: 'a' },
              { text: '."' },
            ],
          },
          {
            parts: [
              { text: 'You can work from your apartment Friday ' },
              { text: "if you'd like to", tone: 'a' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Take a cab home from Shinjuku ' },
              { text: 'if you have to', tone: 'a' },
              { text: '.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are you joining our Kyoto mountain hike Saturday?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: "I'd love to", tone: 'a' },
              { text: ', and thanks for saying I can skip the steep part ' },
              { text: "if I don't want to", tone: 'a' },
              { text: '.' },
            ],
          },
        ],
      },
    ],
    recap: [
      "Stop cleanly on to when both speakers already know the action (I'd love to!).",
      "Keep to after want, would like, afford, and need (I don't want to).",
      'Drop to completely after promise, try, forget, and would rather not (I forgot! I tried.).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Stop cleanly at to',
        instruction: 'Shorten the reply so it stops right on to.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Would you like to visit Nara with us? -> Yes,',
          cue: 'short reply with love',
          answer: "I'd love to",
          after: '!',
        },
        transformItems: [
          {
            id: '170-t1',
            before: 'We wanted to fly business class, but we',
            cue: "couldn't afford (short)",
            accepted: ["couldn't afford to", 'could not afford to'],
            displayAnswer: "couldn't afford to",
            after: '.',
          },
          {
            id: '170-t2',
            before: 'Ken stayed late to help, even though he',
            cue: "didn't have (short)",
            accepted: ["didn't have to", 'did not have to'],
            displayAnswer: "didn't have to",
            after: '.',
          },
          {
            id: '170-t3',
            before: 'Can you look over my Kyoto slides? -> Sure,',
            cue: "I'd be happy (short)",
            accepted: ["I'd be happy to", 'I would be happy to'],
            displayAnswer: "I'd be happy to",
            after: '.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Keep to vs. drop to',
        instruction: 'Tap the natural ending for each verb.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Did you water the balcony plants?',
          before: 'Oh no, I completely',
          options: ['forgot!', 'forgot to!'],
          circled: 'forgot!',
          after: '',
        },
        slashItems: [
          {
            id: '170-s1',
            speakerA: 'Will you call me when you reach Sapporo?',
            before: 'Yes, I',
            options: ['promise!', 'promise to!'],
            correct: 'promise!',
            after: '',
          },
          {
            id: '170-s2',
            speakerA: 'Want to eat sushi again tonight?',
            before: 'Honestly, I',
            options: ["don't want to.", "don't want."],
            correct: "don't want to.",
            after: '',
          },
          {
            id: '170-s3',
            speakerA: 'Did you get a seat on the early express?',
            before: 'No, though I really',
            options: ['tried.', 'tried to do.'],
            correct: 'tried.',
            after: '',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Polite negative if-lines',
        instruction: 'Tap the correct ending with or without to.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: "You don't have to come to karaoke",
          options: ["if you don't want to.", "if you don't want."],
          circled: "if you don't want to.",
          after: '',
        },
        slashItems: [
          {
            id: '170-s4',
            before: 'Skip the spicy chili oil',
            options: ["if you don't want to.", "if you don't want."],
            correct: "if you don't want to.",
            after: '',
          },
          {
            id: '170-s5',
            before: 'You can head home before the rain starts',
            options: ['if you need to.', 'if you need.'],
            correct: 'if you need to.',
            after: '',
          },
          {
            id: '170-s6',
            before: 'You can join the Kyoto walk on Sunday',
            options: ["if you'd like to.", "if you'd like."],
            correct: "if you'd like to.",
            after: '',
          },
        ],
      },
    ],
    yourTurn: {
      id: '170-own',
      cue: "Write one warm invite or polite reply that ends cleanly on 'to' (like I'd love to or if you don't want to).",
      example: "You don't have to wait for the late train if you don't want to.",
      placeholder: "e.g. You don't have to come early if you don't want to.",
      checkRule: {
        groups: [
          [
            '\\b(love|like|want|need|have|afford|expect|hope|mean|happy|glad|able)\\s+to(?=[.,!?;:"\'\\s]*$|\\s*,)',
          ],
        ],
        minWords: 4,
        hint: "End cleanly on 'to' after a verb like love to, want to, need to, or afford to.",
        success: "Spot on! Stopping on 'to' makes your spoken English sound effortless.",
      },
    },
  },

  /* =====================================================================
   * 171. Steering conversation naturally
   * ===================================================================== */
  {
    id: '171',
    number: 171,
    sectionId: 12,
    stage: 4,
    title: 'Steering conversation naturally',
    subtitle: 'Actually gently corrects an assumption or shares a surprise fact.',
    patternPreview: 'Actually, By the way, Anyway',
    coverLeft: 'assets/grammar/ch-171-a.jpg',
    coverRight: 'assets/grammar/ch-171-b.jpg',
    searchTerms:
      '171 171 steering conversation naturally actually, by the way, anyway 1. actually gently corrects an assumption or shares a surprise fact. 2. by the way shifts to a side note; as i was saying returns after an interruption. 3. anyw',
    colorKey: {
      aLabel: 'Correct or side-note',
      bLabel: 'Return or wrap up',
    },
    points: [
      {
        number: 1,
        title: 'Gently correct or surprise with Actually',
        explain:
          'Start with Actually to politely fix a wrong guess or share a surprising fact.',
        image: {
          src: 'assets/grammar/ch-171-a.jpg',
          alt: 'Two friends strolling down a sunny Tokyo side street pointing toward a bakery',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'Actually,', tone: 'a', arrow: 'polite correction', align: 'right' },
              { text: ' the salon moved one street over last month.' },
            ],
          },
          {
            parts: [
              { text: 'I expected rain in Osaka. ' },
              { text: 'Actually,', tone: 'a', arrow: 'surprise fact', align: 'left' },
              { text: ' it stayed sunny all day!' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Avoid using Actually as a blank filler before every sentence. Native ears hear it as a gentle "Wait, not quite!" correction.',
        },
        moreExamples: [
          {
            parts: [
              { text: '"Are you from Tokyo?" "' },
              { text: 'Actually,', tone: 'a' },
              { text: ' I grew up in Sapporo."' },
            ],
          },
          {
            parts: [
              { text: 'Actually,', tone: 'a' },
              { text: ' the last Shinkansen leaves ten minutes earlier on Sundays.' },
            ],
          },
          {
            parts: [
              { text: 'I usually skip coffee, ' },
              { text: 'actually', tone: 'a' },
              { text: '. I prefer roasted green tea.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: "Let's walk over to that salon by the east exit." }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Actually,', tone: 'a' },
              { text: ' it moved one street over, right next to the new bakery.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Side notes (By the way) and returning (As I was saying)',
        explain:
          'Use By the way for a side topic, and As I was saying after an interruption.',
        image: {
          src: 'assets/grammar/ch-171-b.jpg',
          alt: 'Two friends chatting over iced coffee at a Tokyo cafe table as one glances at a watch',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'By the way,', tone: 'a', arrow: 'quick side note', align: 'right' },
              { text: ' did you see the new bakery next door?' },
            ],
          },
          {
            parts: [
              { text: 'As I was saying,', tone: 'b', arrow: 'back after pause', align: 'right' },
              { text: ' our Kyoto hotel is right by the river.' },
            ],
          },
        ],
        build: {
          caption: 'Four smooth conversation steering words',
          headers: [
            { label: 'Opener' },
            { label: 'Job in chat' },
            { label: 'Quick example' },
          ],
          rows: [
            [
              { text: 'Actually,', tone: 'a' },
              { text: 'fix a guess / surprise' },
              { text: 'Actually, it moved one street over.' },
            ],
            [
              { text: 'By the way,', tone: 'a' },
              { text: 'add a side note' },
              { text: 'By the way, did you see that bakery?' },
            ],
            [
              { text: 'As I was saying,', tone: 'b' },
              { text: 'resume after pause' },
              { text: 'As I was saying, we leave at eight.' },
            ],
            [
              { text: 'Anyway,', tone: 'b' },
              { text: 'get back / wrap up' },
              { text: "Anyway, I'd better catch my train." },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'By the way,', tone: 'a' },
              { text: ' did Ren send you the Shibuya meeting link?' },
            ],
          },
          {
            parts: [
              { text: 'Sorry, let me grab my latte. ' },
              { text: 'As I was saying,', tone: 'b' },
              { text: ' the express leaves at eight.' },
            ],
          },
          {
            parts: [
              { text: 'Oh, ' },
              { text: 'by the way,', tone: 'a' },
              { text: " bring cash because the ramen machine doesn't take cards." },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'By the way,', tone: 'a' },
              { text: ' did you try the curry bread next door?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes! Oh, thanks for the water. ' },
              { text: 'As I was saying,', tone: 'b' },
              { text: ' we should book Kyoto early.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Get back on track or wrap up with Anyway',
        explain:
          'Use Anyway to return to the main point or warmly signal it is time to leave.',
        heroes: [
          {
            parts: [
              { text: 'Anyway,', tone: 'b', arrow: 'warm wrap-up', align: 'right' },
              { text: " I'd better head out and catch my train." },
            ],
          },
          {
            parts: [
              { text: 'That street got super loud. ' },
              { text: 'Anyway,', tone: 'b', arrow: 'back to topic', align: 'left' },
              { text: ' what did your manager decide?' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In real conversations, "Anyway..." paired with a short pause is a warm, polite wrap-up cue ("Anyway, I\'d better catch my train"). It signals goodbye smoothly without feeling abrupt.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Anyway,', tone: 'b' },
              { text: ' thanks so much for helping me move apartments today.' },
            ],
          },
          {
            parts: [
              { text: 'The ferry was delayed and it drizzled. ' },
              { text: 'Anyway,', tone: 'b' },
              { text: ' we still loved Naoshima.' },
            ],
          },
          {
            parts: [
              { text: 'Anyway,', tone: 'b' },
              { text: " I'll text you once I get off the Yamanote Line." },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'It was so nice catching up over matcha today!' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Same here! ' },
              { text: 'Anyway,', tone: 'b' },
              { text: " I'd better catch the 6:15 train before rush hour." },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use Actually to gently fix a wrong guess or share a surprise fact (not as blank filler).',
      'Use By the way for a side topic, and As I was saying to return after an interruption.',
      'Use Anyway to jump back to your main point or wrap up a chat warmly.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Polite correction with Actually',
        instruction: 'Tap the opener that fits the moment.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'So you live near Shinjuku, right?',
          before: '',
          options: ['Actually,', 'Anyway,'],
          circled: 'Actually,',
          after: 'I moved to Kichijoji last spring.',
        },
        slashItems: [
          {
            id: '171-s1',
            speakerA: 'Is that izakaya closed on Tuesdays?',
            before: '',
            options: ['Actually,', 'As I was saying,'],
            correct: 'Actually,',
            after: 'it is closed on Wednesdays now.',
          },
          {
            id: '171-s2',
            speakerA: 'You probably hated waiting in the rain.',
            before: '',
            options: ['Actually,', 'By the way,'],
            correct: 'Actually,',
            after: 'the shop gave us warm tea while we waited!',
          },
          {
            id: '171-s3',
            speakerA: 'Did Maya fly to Osaka?',
            before: '',
            options: ['Actually,', 'Anyway,'],
            correct: 'Actually,',
            after: 'she took the Nozomi Shinkansen instead.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Side notes vs. returning after a pause',
        instruction: 'Tap By the way or As I was saying.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'Oh,',
          options: ['by the way,', 'as I was saying,'],
          circled: 'by the way,',
          after: 'did you pick up the new IC card yet?',
        },
        slashItems: [
          {
            id: '171-s4',
            before: 'Sorry, the barista called my name.',
            options: ['As I was saying,', 'By the way,'],
            correct: 'As I was saying,',
            after: 'the Kyoto workshop starts at nine sharp.',
          },
          {
            id: '171-s5',
            before: '',
            options: ['By the way,', 'As I was saying,'],
            correct: 'By the way,',
            after: 'your sister sent a postcard from Hokkaido!',
          },
          {
            id: '171-s6',
            before: 'Excuse me, I had to silence my phone.',
            options: ['As I was saying,', 'By the way,'],
            correct: 'As I was saying,',
            after: 'the new office is two minutes from the south gate.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Pick the right conversation steer',
        instruction: 'Type Actually, By the way, or Anyway to match the cue.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: '',
          cue: 'warm wrap-up',
          answer: 'Anyway',
          after: ", I'd better catch the next train.",
        },
        transformItems: [
          {
            id: '171-t1',
            before: '',
            cue: 'polite correction',
            accepted: ['Actually', 'Actually,'],
            displayAnswer: 'Actually',
            after: ', the bakery opens at seven, not eight.',
          },
          {
            id: '171-t2',
            before: '',
            cue: 'quick side note',
            accepted: ['By the way', 'By the way,'],
            displayAnswer: 'By the way',
            after: ', did Ken tell you he adopted a cat?',
          },
          {
            id: '171-t3',
            before: 'Sorry for rambling about the traffic!',
            cue: 'return / wrap up',
            accepted: ['Anyway', 'Anyway,'],
            displayAnswer: 'Anyway',
            after: ', how was your weekend in Hakone?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '171-own',
      cue: 'Write one natural chat line starting with Actually, By the way, As I was saying, or Anyway.',
      example: "Anyway, I'd better head to the station before the rain starts.",
      placeholder: 'e.g. By the way, did you try the new cafe near the station?',
      checkRule: {
        groups: [['\\b(actually|by the way|as i was saying|anyway)\\b']],
        minWords: 5,
        hint: 'Start with Actually, By the way, As I was saying, or Anyway.',
        success: 'Smooth pivot! Those little cues make English conversations feel effortless.',
      },
    },
  },

  /* =====================================================================
   * 172. Did you do it, or book someone?
   * ===================================================================== */
  {
    id: '172',
    number: 172,
    sectionId: 12,
    stage: 4,
    title: 'Did you do it, or book someone?',
    subtitle:
      'Plain verb (+ myself) when you did it with your own hands (cut my hair myself).',
    patternPreview: 'have / get something done',
    coverLeft: 'assets/grammar/ch-172-a.jpg',
    coverRight: 'assets/grammar/ch-172-b.jpg',
    searchTerms:
      '172 172 did you do it, or book someone? have / get something done 1. plain verb (+ myself) when you did it with your own hands (cut my hair myself). 2. have / get + thing in the middle + third form when you booked a pro (had m',
    colorKey: {
      aLabel: 'Did it yourself',
      bLabel: 'Booked a pro / surprise',
    },
    points: [
      {
        number: 1,
        title: 'With your own hands: plain action (+ myself)',
        explain:
          'Use a plain action word (plus myself) when you did the job with your own hands.',
        image: {
          src: 'assets/grammar/ch-172-a.jpg',
          alt: 'Woman trimming her own bangs with scissors in front of a bathroom mirror',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'cut', tone: 'a', arrow: 'your own hands', align: 'right' },
              { text: ' my hair ' },
              { text: 'myself', tone: 'a', arrow: 'DIY, no stylist', pos: 'top' },
              { text: '.' },
            ],
          },
          {
            parts: [
              { text: 'Ken ' },
              { text: 'fixed', tone: 'a', arrow: 'did it himself', align: 'right' },
              { text: ' his bike tire on the balcony.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Aoi ' },
              { text: 'hemmed', tone: 'a' },
              { text: ' her trousers ' },
              { text: 'herself', tone: 'a' },
              { text: ' before the interview.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'washed', tone: 'a' },
              { text: ' his car at the coin wash on Sunday.' },
            ],
          },
          {
            parts: [
              { text: 'We ' },
              { text: 'painted', tone: 'a' },
              { text: ' the bookshelf ' },
              { text: 'ourselves', tone: 'a' },
              { text: ' over Golden Week.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Your bangs look super neat! Which salon did you go to?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Thanks! I actually ' },
              { text: 'cut', tone: 'a' },
              { text: ' them ' },
              { text: 'myself', tone: 'a' },
              { text: ' in the bathroom mirror.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Booked a pro: have / get + thing + third form',
        explain:
          'Put the thing between have or get and the third form when you pay a pro.',
        image: {
          src: 'assets/grammar/ch-172-b.jpg',
          alt: 'Woman relaxing in a salon chair while a hairstylist trims her hair',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'I ' },
              { text: 'had', tone: 'b', arrow: 'booked a pro', align: 'right' },
              { text: ' ' },
              { text: 'my hair', tone: 'a', arrow: 'thing in middle', pos: 'top' },
              { text: ' ' },
              { text: 'cut', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' yesterday.' },
            ],
          },
          {
            parts: [
              { text: 'Ren ' },
              { text: 'got', tone: 'b', arrow: 'casual pro', align: 'right' },
              { text: ' his suit ' },
              { text: 'dry-cleaned', tone: 'b', arrow: 'third form', align: 'left' },
              { text: ' before the summit.' },
            ],
          },
        ],
        build: {
          caption: 'DIY vs. booked a pro (thing sits in the middle)',
          headers: [
            { label: 'Your own hands', tone: 'a' },
            { label: 'Booked a pro', tone: 'b' },
            { label: 'Middle + third form' },
          ],
          rows: [
            [
              { text: 'I cut my hair myself.', tone: 'a' },
              { text: 'I had my hair cut.', tone: 'b' },
              { text: 'my hair + cut' },
            ],
            [
              { text: 'Ren ironed his suit.', tone: 'a' },
              { text: 'Ren got his suit dry-cleaned.', tone: 'b' },
              { text: 'his suit + dry-cleaned' },
            ],
            [
              { text: 'Ken fixed his bike.', tone: 'a' },
              { text: 'Ken got his bike fixed.', tone: 'b' },
              { text: 'his bike + fixed' },
            ],
            [
              { text: 'We cleaned the AC.', tone: 'a' },
              { text: "We're having the AC cleaned.", tone: 'b' },
              { text: 'the AC + cleaned' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: '"I cut my hair" means you held the scissors. Put the thing in the middle ("I had/got my hair cut") to show a pro did the work; "get" feels more casual in speech.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Haruka ' },
              { text: 'got', tone: 'b' },
              { text: ' her hair ' },
              { text: 'cut', tone: 'b' },
              { text: ' at a sunny salon in Omotesando.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki ' },
              { text: 'had', tone: 'b' },
              { text: ' her passport photo ' },
              { text: 'taken', tone: 'b' },
              { text: ' near Shibuya Station.' },
            ],
          },
          {
            parts: [
              { text: 'I need to ' },
              { text: 'get', tone: 'b' },
              { text: ' my cracked phone screen ' },
              { text: 'repaired', tone: 'b' },
              { text: ' this weekend.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Fresh haircut! Did you trim it yourself?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'No way! I ' },
              { text: 'had', tone: 'b' },
              { text: ' my hair ' },
              { text: 'cut', tone: 'b' },
              { text: ' in Omotesando yesterday.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Unlucky surprises with the same shape',
        explain:
          'Use the exact same have or get + thing + third form for an unwanted surprise.',
        heroes: [
          {
            parts: [
              { text: 'Taro ' },
              { text: 'got', tone: 'b', arrow: 'unlucky event', pos: 'top', align: 'center' },
              { text: ' his bike ' },
              { text: 'stolen', tone: 'b', arrow: 'third form', align: 'right' },
              { text: ' outside the station.' },
            ],
          },
          {
            parts: [
              { text: 'Maya ' },
              { text: 'had', tone: 'b', arrow: 'surprise', align: 'right' },
              { text: ' her flight ' },
              { text: 'canceled', tone: 'b', arrow: 'third form', align: 'left' },
              { text: ' by the typhoon.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Ken ' },
              { text: 'got', tone: 'b' },
              { text: ' his clear umbrella ' },
              { text: 'taken', tone: 'b' },
              { text: ' at the convenience store.' },
            ],
          },
          {
            parts: [
              { text: 'Sora ' },
              { text: 'had', tone: 'b' },
              { text: ' her suitcase ' },
              { text: 'damaged', tone: 'b' },
              { text: ' on the flight to Fukuoka.' },
            ],
          },
          {
            parts: [
              { text: 'I almost ' },
              { text: 'got', tone: 'b' },
              { text: ' my coat sleeve ' },
              { text: 'caught', tone: 'b' },
              { text: ' in the train door.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Why is Taro riding the bus to work this week?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'He ' },
              { text: 'got', tone: 'b' },
              { text: ' his bike ' },
              { text: 'stolen', tone: 'b' },
              { text: ' right outside the station last night.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use a plain verb (+ myself) when you did the job yourself (cut my hair myself).',
      'Use have / get + thing + third form when you booked a pro (had my hair cut).',
      'Use the exact same shape for unlucky surprises (got his bike stolen, had her flight canceled).',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'DIY vs. booked a pro',
        instruction: 'Tap the sentence that matches the real situation.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Haruka went to a salon in Omotesando.',
          before: 'She',
          options: ['got her hair cut.', 'cut her hair herself.'],
          circled: 'got her hair cut.',
          after: '',
        },
        slashItems: [
          {
            id: '172-s1',
            speakerA: 'Mina trimmed her own bangs at home.',
            before: 'She',
            options: ['cut her bangs herself.', 'had her bangs cut.'],
            correct: 'cut her bangs herself.',
            after: '',
          },
          {
            id: '172-s2',
            speakerA: 'Ren dropped his suit off at the cleaner.',
            before: 'He',
            options: ['got his suit dry-cleaned.', 'dry-cleaned his suit himself.'],
            correct: 'got his suit dry-cleaned.',
            after: '',
          },
          {
            id: '172-s3',
            speakerA: 'A repair technician came for our AC unit.',
            before: 'We',
            options: ['had the AC cleaned.', 'cleaned the AC ourselves.'],
            correct: 'had the AC cleaned.',
            after: '',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build have / get + thing + third form',
        instruction: 'Type the booked-pro phrase with the thing in the middle.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'A stylist cut my hair yesterday. -> I',
          cue: 'had ...',
          answer: 'had my hair cut',
          after: 'yesterday.',
        },
        transformItems: [
          {
            id: '172-t1',
            before: 'A mechanic fixed my bike at the shop. -> I',
            cue: 'got ...',
            accepted: ['got my bike fixed', 'had my bike fixed'],
            displayAnswer: 'got my bike fixed',
            after: 'at the shop.',
          },
          {
            id: '172-t2',
            before: 'A shop in Shibuya repaired her phone screen. -> She',
            cue: 'had ...',
            accepted: ['had her phone screen repaired', 'got her phone screen repaired'],
            displayAnswer: 'had her phone screen repaired',
            after: 'in Shibuya.',
          },
          {
            id: '172-t3',
            before: 'An optician checked his eyes before driving. -> He',
            cue: 'got ...',
            accepted: ['got his eyes checked', 'had his eyes checked'],
            displayAnswer: 'got his eyes checked',
            after: 'before driving.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Unlucky surprises',
        instruction: 'Type the surprise phrase using had or got + thing + third form.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Someone stole his bike outside the station. -> He',
          cue: 'got ...',
          answer: 'got his bike stolen',
          after: 'outside the station.',
        },
        transformItems: [
          {
            id: '172-t4',
            before: 'The typhoon canceled her flight to Sapporo. -> She',
            cue: 'had ...',
            accepted: [
              'had her flight canceled',
              'had her flight cancelled',
              'got her flight canceled',
              'got her flight cancelled',
            ],
            displayAnswer: 'had her flight canceled',
            after: 'by the typhoon.',
          },
          {
            id: '172-t5',
            before: 'Someone took my umbrella at the cafe. -> I',
            cue: 'got ...',
            accepted: ['got my umbrella taken', 'had my umbrella taken'],
            displayAnswer: 'got my umbrella taken',
            after: 'at the cafe.',
          },
          {
            id: '172-t6',
            before: 'The airline damaged his suitcase in Osaka. -> He',
            cue: 'had ...',
            accepted: ['had his suitcase damaged', 'got his suitcase damaged'],
            displayAnswer: 'had his suitcase damaged',
            after: 'in Osaka.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '172-own',
      cue: 'Write one sentence about something you had or got done by a pro recently (hair, bike, phone, suit, or glasses).',
      example: 'I got my hair cut at a quiet salon near my station last weekend.',
      placeholder: 'e.g. I had my bike fixed at a small shop near my apartment.',
      checkRule: {
        groups: [
          ['\\b(had|got|have|get|having|getting)\\b'],
          [
            '\\b(my|his|her|our|their|the|a)\\s+[a-z]+(?:\\s+[a-z]+)?\\s+(cut|fixed|repaired|cleaned|dry-cleaned|checked|trimmed|washed|painted|replaced|delivered|taken|made|adjusted|tuned|serviced|hemmed|pressed|polished|dyed|styled|printed|framed|tested|examined|stolen|broken|canceled|cancelled)\\b',
          ],
        ],
        minWords: 5,
        hint: 'Use have or get + the thing in the middle + the third form (e.g., got my hair cut).',
        success: 'Clean word order! Putting the thing right in the middle makes it crystal clear.',
      },
    },
  },

  /* =====================================================================
   * 173. Tricky subject-verb matching
   * ===================================================================== */
  {
    id: '173',
    number: 173,
    sectionId: 12,
    stage: 4,
    title: 'Tricky subject-verb matching',
    subtitle:
      'Ignore of / in / with phrases between subject and verb (The list of open shops is...), and split a number of vs. the number of.',
    patternPreview: 'of-phrases, a vs. the number of, team, neither...nor',
    coverLeft: 'assets/grammar/ch-173-a.jpg',
    coverRight: 'assets/grammar/ch-173-b.jpg',
    searchTerms:
      '173 173 tricky subject-verb matching of-phrases, a vs. the number of, team, neither...nor 1. ignore of / in / with phrases between subject and verb (the list of open shops is...), and split a number of (plural) vs. the number of (singular). 2. us tre',
    colorKey: {
      aLabel: 'Singular match (is / has)',
      bLabel: 'Plural match (are / have)',
    },
    points: [
      {
        number: 1,
        title: 'Skip of / in / with phrases, and split a vs. the number of',
        explain:
          'Match the main head word, not words after of or in. A number of is plural; the number of is singular.',
        image: {
          src: 'assets/grammar/ch-173-a.jpg',
          alt: 'Printed list of open neighborhood shops taped to a Tokyo bakery glass door',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The ' },
              { text: 'list', tone: 'a', arrow: 'head word (1)', align: 'right' },
              { text: ' of open shops ' },
              { text: 'is', tone: 'a', arrow: 'matches list', pos: 'top', align: 'center' },
              { text: ' taped on the door.' },
            ],
          },
          {
            parts: [
              { text: 'The number of', tone: 'a', arrow: 'one figure', align: 'right' },
              { text: ' riders ' },
              { text: 'is', tone: 'a', arrow: 'singular', pos: 'top' },
              { text: ' up, while a number of bakeries ' },
              { text: 'are', tone: 'b', arrow: 'plural (several)', align: 'left' },
              { text: ' sold out.' },
            ],
          },
        ],
        build: {
          caption: 'Find the real head word before choosing the verb',
          headers: [
            { label: 'Starter phrase' },
            { label: 'Verb', tone: 'a' },
            { label: 'Why' },
          ],
          rows: [
            [
              { text: 'The list of open shops' },
              { text: 'is / was', tone: 'a' },
              { text: 'one list (ignore "of shops")' },
            ],
            [
              { text: 'A number of bakeries' },
              { text: 'are / were', tone: 'b' },
              { text: '"a number of" = several (2+)' },
            ],
            [
              { text: 'The number of visitors' },
              { text: 'is / has', tone: 'a' },
              { text: '"the number" = one single count' },
            ],
            [
              { text: 'Neither the rain nor the delays' },
              { text: 'are', tone: 'b' },
              { text: 'matches closer "delays"' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Quick logic: "a number of" just means "several" (plural: a number of shops are open), while "the number of" points to one single count on a chart (singular: the number is rising).',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The ' },
              { text: 'price', tone: 'a' },
              { text: ' of Kyoto train tickets ' },
              { text: 'has', tone: 'a' },
              { text: ' stayed steady.' },
            ],
          },
          {
            parts: [
              { text: 'A number of', tone: 'b' },
              { text: ' our Tokyo coworkers ' },
              { text: 'are', tone: 'b' },
              { text: ' working remotely today.' },
            ],
          },
          {
            parts: [
              { text: 'The number of', tone: 'a' },
              { text: ' rainy days in June ' },
              { text: 'is', tone: 'a' },
              { text: ' surprisingly high.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Is', tone: 'a' },
              { text: ' the list of open cafes updated for the holiday?' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Yes, it ' },
              { text: 'is', tone: 'a' },
              { text: ', though ' },
              { text: 'a number of', tone: 'b' },
              { text: ' bakeries ' },
              { text: 'are', tone: 'b' },
              { text: ' already sold out.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Groups (team, staff) and singular -s words (news, ten minutes)',
        explain:
          'US English treats group words like team or staff and -s topics like news as singular.',
        image: {
          src: 'assets/grammar/ch-173-b.jpg',
          alt: 'Startup team gathered happily around a table in a sunlit Tokyo office',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Our Tokyo ' },
              { text: 'team', tone: 'a', arrow: '1 unit in US', align: 'right' },
              { text: ' ' },
              { text: 'is', tone: 'a', arrow: 'singular verb', pos: 'top' },
              { text: ' launching the new app Monday.' },
            ],
          },
          {
            parts: [
              { text: 'The ' },
              { text: 'news', tone: 'a', arrow: 'always singular', align: 'right' },
              { text: ' about the bonus ' },
              { text: 'is', tone: 'a', arrow: 'never "are"', align: 'left' },
              { text: ' great!' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'News is always singular ("The news is great," never "are"). Time or money blocks act as one amount too ("Ten minutes is plenty").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The hotel ' },
              { text: 'staff is', tone: 'a' },
              { text: ' always warm and helpful.' },
            ],
          },
          {
            parts: [
              { text: 'Ten minutes is', tone: 'a' },
              { text: ' enough time to transfer at Tokyo Station.' },
            ],
          },
          {
            parts: [
              { text: 'Three thousand yen is', tone: 'a' },
              { text: ' fair for a full izakaya dinner.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'Did you hear? The ' },
              { text: 'news', tone: 'a' },
              { text: ' from Osaka ' },
              { text: 'is', tone: 'a' },
              { text: ' wonderful!' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Awesome! Our whole ' },
              { text: 'team is', tone: 'a' },
              { text: ' celebrating tonight.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Either...or and Neither...nor match the closer word',
        explain:
          'With either...or or neither...nor, match the verb to the closer person or thing right next to it.',
        heroes: [
          {
            parts: [
              { text: 'Neither the rain nor ' },
              { text: 'the delays', tone: 'b', arrow: 'closer = plural', align: 'right' },
              { text: ' ' },
              { text: 'are', tone: 'b', arrow: 'matches delays', pos: 'top' },
              { text: ' slowing us down.' },
            ],
          },
          {
            parts: [
              { text: 'Either my friends or ' },
              { text: 'Ken', tone: 'a', arrow: 'closer = 1', align: 'right' },
              { text: ' ' },
              { text: 'is', tone: 'a', arrow: 'matches Ken', pos: 'top' },
              { text: ' bringing the snacks.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'Neither the buses nor ' },
              { text: 'the train is', tone: 'a' },
              { text: ' running during the storm.' },
            ],
          },
          {
            parts: [
              { text: 'Either Yuki or ' },
              { text: 'her coworkers have', tone: 'b' },
              { text: ' the extra keys.' },
            ],
          },
          {
            parts: [
              { text: 'Neither coffee nor ' },
              { text: 'tea wakes', tone: 'a' },
              { text: ' me up after a late flight.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Are we canceling our Kamakura trip because of the weather?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Nope! Neither the wind nor ' },
              { text: 'the small delays are', tone: 'b' },
              { text: ' stopping us.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Match the main head word, not words after of or in (The list of shops is...).',
      'A number of takes a plural verb (several); the number of takes a singular verb (one count).',
      'Treat team, news, and time/money blocks as singular; with either...or / neither...nor, match the closer word.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Ignore of-phrases & split a vs. the number of',
        instruction: 'Tap the verb that matches the true head word.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The list of open shops',
          options: ['is', 'are'],
          circled: 'is',
          after: 'taped to the front window.',
        },
        slashItems: [
          {
            id: '173-s1',
            before: 'A number of Kyoto inns',
            options: ['is', 'are'],
            correct: 'are',
            after: 'already booked for cherry blossom week.',
          },
          {
            id: '173-s2',
            before: 'The number of foreign tourists in Fukuoka',
            options: ['has', 'have'],
            correct: 'has',
            after: 'grown every year.',
          },
          {
            id: '173-s3',
            before: 'The box with six fragile matcha bowls',
            options: ['was', 'were'],
            correct: 'was',
            after: 'delivered safely this morning.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Groups and singular -s words',
        instruction: 'Tap the singular US verb.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'The news about the Shinkansen discount',
          options: ['is', 'are'],
          circled: 'is',
          after: 'great!',
        },
        slashItems: [
          {
            id: '173-s4',
            before: 'Our design team in Shibuya',
            options: ['is', 'are'],
            correct: 'is',
            after: 'testing the prototype today.',
          },
          {
            id: '173-s5',
            before: 'Fifteen minutes',
            options: ['is', 'are'],
            correct: 'is',
            after: 'plenty of time to buy a bento before boarding.',
          },
          {
            id: '173-s6',
            before: 'The station staff',
            options: ['helps', 'help'],
            correct: 'helps',
            after: 'lost travelers every single day.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Match the closer word with neither...nor / either...or',
        instruction: 'Type is, are, has, or have to match the closer noun.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'Neither the rain nor the train delays',
          cue: 'is / are',
          answer: 'are',
          after: 'slowing us down.',
        },
        transformItems: [
          {
            id: '173-t1',
            before: 'Neither the buses nor the subway',
            cue: 'is / are',
            accepted: ['is'],
            displayAnswer: 'is',
            after: 'running past midnight.',
          },
          {
            id: '173-t2',
            before: 'Either Hana or her teammates',
            cue: 'has / have',
            accepted: ['have'],
            displayAnswer: 'have',
            after: 'the projector cable.',
          },
          {
            id: '173-t3',
            before: 'Either the snacks or the iced tea',
            cue: 'is / are',
            accepted: ['is'],
            displayAnswer: 'is',
            after: 'still in the fridge.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '173-own',
      cue: "Write one sentence using 'The list/price of...', 'A/The number of...', 'The news is...', or 'Neither...nor...'.",
      example:
        'The news about the early cherry blossoms is exciting, and a number of parks are already lively.',
      placeholder: 'e.g. A number of cafes near my station are open early.',
      checkRule: {
        groups: [
          [
            '\\b(the\\s+(?:list|price|cost|number|box|set|group|schedule)\\s+of\\b.*\\b(is|was|has)\\b|a\\s+number\\s+of\\b.*\\b(are|were|have)\\b|the\\s+news\\b.*\\b(is|was|sounds)\\b|\\b(?:team|staff|family)\\b.*\\b(is|was|has)\\b|neither\\b.*\\bnor\\b.*\\b(is|are|was|were|has|have)\\b|either\\b.*\\bor\\b.*\\b(is|are|was|were|has|have)\\b)',
          ],
        ],
        minWords: 5,
        hint: "Try a pattern like 'The news is...', 'A number of ... are...', or 'Neither ... nor ...'.",
        success: 'Sharp matching! Skipping the middle clutter makes tricky verbs easy.',
      },
    },
  },

  /* =====================================================================
   * 174. Turning up the reaction
   * ===================================================================== */
  {
    id: '174',
    number: 174,
    sectionId: 12,
    stage: 4,
    title: 'Turning up the reaction',
    subtitle:
      'so + describing/how word (so packed) vs. such + (a/an) + thing (such a long line, such heavy rain).',
    patternPreview: 'so ... that, such ... that',
    coverLeft: 'assets/grammar/ch-174-a.jpg',
    coverRight: 'assets/grammar/ch-174-b.jpg',
    searchTerms:
      '174 174 turning up the reaction so ... that, such ... that 1. so + describing/how word (so packed) vs. such + (a/an) + noun phrase (such a long line, such heavy rain). 2. add that + outcome (so packed that i missed my e',
    colorKey: {
      aLabel: 'so + describing / amount',
      bLabel: 'such + (a/an) + thing',
    },
    points: [
      {
        number: 1,
        title: 'so (describing word) vs. such (thing at the end)',
        explain:
          'Use so before a describing or how-word alone. Switch to such whenever a thing sits at the end.',
        image: {
          src: 'assets/grammar/ch-174-a.jpg',
          alt: 'Heavy typhoon rain pouring outside a bright Shinkansen station lobby window',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The hotel lobby was ' },
              { text: 'so cozy', tone: 'a', arrow: 'so + describing', align: 'left' },
              { text: ' during the storm.' },
            ],
          },
          {
            parts: [
              { text: 'The typhoon brought ' },
              { text: 'such heavy rain', tone: 'b', arrow: 'such + thing', align: 'right' },
              { text: ' and ' },
              { text: 'such a long delay', tone: 'b', arrow: 'such a + thing', pos: 'top' },
              { text: '!' },
            ],
          },
        ],
        build: {
          caption: 'Check the end of the chunk to pick so or such',
          headers: [
            { label: 'Word', tone: 'a' },
            { label: 'What comes after' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'so', tone: 'a' },
              { text: 'describing / how-word only' },
              { text: 'so cozy / so quickly', tone: 'a' },
            ],
            [
              { text: 'such a / an', tone: 'b' },
              { text: '1 counted thing' },
              { text: 'such a long line', tone: 'b' },
            ],
            [
              { text: 'such', tone: 'b' },
              { text: 'plural or uncounted thing' },
              { text: 'such heavy rain / such kind hosts', tone: 'b' },
            ],
            [
              { text: 'so', tone: 'a' },
              { text: 'many / much / few / little' },
              { text: 'so many snacks / so much faster', tone: 'a' },
            ],
          ],
        },
        memo: {
          label: 'Note',
          text: 'Never say "so a good movie" or "such delicious." Check the end of the phrase: describing word only -> so; thing at the end -> such; amount word -> so.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'That ramen shop has ' },
              { text: 'such a long line', tone: 'b' },
              { text: ' on rainy Saturdays.' },
            ],
          },
          {
            parts: [
              { text: 'Yuki explained the design ' },
              { text: 'so clearly', tone: 'a' },
              { text: ' during the Kyoto meeting.' },
            ],
          },
          {
            parts: [
              { text: 'We had ' },
              { text: 'such fresh matcha ice cream', tone: 'b' },
              { text: ' in Uji.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'How was the fireworks festival by the river?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'It was ' },
              { text: 'so lively', tone: 'a' },
              { text: ', and we got ' },
              { text: 'such a great view', tone: 'b' },
              { text: '!' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Add that + the result',
        explain:
          'Follow so or such with that + the result to show how strong the moment was.',
        image: {
          src: 'assets/grammar/ch-174-b.jpg',
          alt: 'Friends relaxing with warm drinks inside a cozy station lounge while rain falls outside',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'The train was ' },
              { text: 'so packed', tone: 'a', arrow: 'strong cause', align: 'right' },
              { text: ' ' },
              { text: 'that', tone: 'a', arrow: 'result next', pos: 'top' },
              { text: ' I almost missed my exit.' },
            ],
          },
          {
            parts: [
              { text: 'It was ' },
              { text: 'such a cozy lobby', tone: 'b', arrow: 'such + thing', align: 'right' },
              { text: ' ' },
              { text: 'that', tone: 'b', arrow: 'result next', pos: 'top' },
              { text: ' nobody minded waiting.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In everyday talk, people often stretch "so" or "such" for drama and drop "that" completely ("The train was so packed I almost missed my exit!"). Keep "that" in clear writing.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'The typhoon brought ' },
              { text: 'such heavy rain that', tone: 'b' },
              { text: ' the Shinkansen paused for an hour.' },
            ],
          },
          {
            parts: [
              { text: 'Ken was ' },
              { text: 'so tired that', tone: 'a' },
              { text: ' he fell asleep on the express train.' },
            ],
          },
          {
            parts: [
              { text: 'Hana made ' },
              { text: 'such good gyoza that', tone: 'b' },
              { text: ' we cleared the plate in five minutes.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Did you make it to the izakaya on time?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Barely! The Chuo Line was ' },
              { text: 'so crowded that', tone: 'a' },
              { text: ' I had to wait for the next train.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'so with amounts and comparisons',
        explain:
          'Always use so before many, much, few, or little, and in so much + -er / more.',
        heroes: [
          {
            parts: [
              { text: 'There were ' },
              { text: 'so many', tone: 'a', arrow: 'amount -> so', align: 'right' },
              { text: ' cherry blossoms along Meguro River!' },
            ],
          },
          {
            parts: [
              { text: 'The Nozomi train is ' },
              { text: 'so much faster', tone: 'a', arrow: 'so much + -er', align: 'left' },
              { text: ' than the highway bus.' },
            ],
          },
        ],
        moreExamples: [
          {
            parts: [
              { text: 'We have ' },
              { text: 'so little', tone: 'a' },
              { text: ' time left before boarding!' },
            ],
          },
          {
            parts: [
              { text: 'Shibuya has ' },
              { text: 'so many', tone: 'a' },
              { text: ' tiny coffee stands tucked down side alleys.' },
            ],
          },
          {
            parts: [
              { text: 'Topping up Suica on my phone is ' },
              { text: 'so much easier', tone: 'a' },
              { text: ' than using cash.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Is the mobile IC card really worth setting up?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Totally! Recharging on your phone is ' },
              { text: 'so much faster', tone: 'a' },
              { text: ' than waiting at the machine.' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use so for a describing word (so cozy), and such before a thing (such a long line).',
      'Add that + the result to show how strong the moment was (so packed that I missed my stop).',
      'Always use so before many, much, few, little, and in so much + -er / more.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'so vs. such',
        instruction: 'Tap so, such, or such a.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'That alley ramen shop had',
          options: ['such a', 'so'],
          circled: 'such a',
          after: 'long line on Saturday!',
        },
        slashItems: [
          {
            id: '174-s1',
            before: 'The hot spring in Hakone was',
            options: ['so', 'such', 'such a'],
            correct: 'so',
            after: 'relaxing after our hike.',
          },
          {
            id: '174-s2',
            before: 'The storm brought',
            options: ['so', 'such', 'such a'],
            correct: 'such',
            after: 'heavy rain that the ferry stopped.',
          },
          {
            id: '174-s3',
            before: 'Sam is',
            options: ['so', 'such', 'such a'],
            correct: 'such a',
            after: 'thoughtful coworker.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Build so / such ... that results',
        instruction: 'Fill in the reaction + that chunk.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The lobby was',
          cue: 'cozy -> nobody left',
          answer: 'so cozy that',
          after: 'nobody wanted to leave.',
        },
        transformItems: [
          {
            id: '174-t1',
            before: 'The Yamanote train was',
            cue: 'packed -> missed my exit',
            accepted: ['so packed that'],
            displayAnswer: 'so packed that',
            after: 'I almost missed my exit.',
          },
          {
            id: '174-t2',
            before: 'It was',
            cue: 'good movie -> watched it twice',
            accepted: ['such a good movie that'],
            displayAnswer: 'such a good movie that',
            after: 'we watched it twice.',
          },
          {
            id: '174-t3',
            before: 'They gave us',
            cue: 'helpful advice -> found it fast',
            accepted: ['such helpful advice that'],
            displayAnswer: 'such helpful advice that',
            after: 'we found the shop right away.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Amounts and comparisons with so',
        instruction: 'Tap so or such.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: 'There were',
          options: ['so', 'such'],
          circled: 'so',
          after: 'many travelers at Tokyo Station today.',
        },
        slashItems: [
          {
            id: '174-s4',
            before: 'Kyoto feels',
            options: ['so', 'such'],
            correct: 'so',
            after: 'much quieter early in the morning.',
          },
          {
            id: '174-s5',
            before: 'We had',
            options: ['so', 'such'],
            correct: 'so',
            after: 'little time before the train doors closed!',
          },
          {
            id: '174-s6',
            before: 'Why did you pack',
            options: ['so', 'such'],
            correct: 'so',
            after: 'many sweaters for a two-day trip?',
          },
        ],
      },
    ],
    yourTurn: {
      id: '174-own',
      cue: "Write one strong reaction with a result using 'so ... that' or 'such (a/an) ... that'.",
      example: 'The ramen broth was so rich that I finished every last drop.',
      placeholder: 'e.g. It was such a warm evening that we walked along the river.',
      checkRule: {
        groups: [['\\b(so|such)\\b.+\\bthat\\b']],
        minWords: 6,
        hint: "Pair so or such (a/an) with 'that' plus the result.",
        success: 'Vivid and natural! You can really feel the reaction.',
      },
    },
  },

  /* =====================================================================
   * 175. Generalizing a whole class with The and special names
   * ===================================================================== */
  {
    id: '175',
    number: 175,
    sectionId: 12,
    stage: 4,
    title: 'Generalizing a whole class with The and special names',
    subtitle:
      'Formal class (inventions, species, instruments): The + singular (The Shinkansen reshaped travel).',
    patternPreview: 'The Shinkansen, a Ms. Kobayashi',
    coverLeft: 'assets/grammar/ch-175-a.jpg',
    coverRight: 'assets/grammar/ch-175-b.jpg',
    searchTerms:
      '175 175 generalizing a whole class with the and special names the shinkansen, a ms. kobayashi 1. formal class (inventions, species, instruments): the + singular (the shinkansen reshaped travel). 2. everyday speech: bare plural (bullet trains reshaped tra',
    colorKey: {
      aLabel: 'Whole class (The / plural)',
      bLabel: 'Special names (a / the)',
    },
    points: [
      {
        number: 1,
        title: 'Formal whole class: The + singular',
        explain:
          'In talks or articles, use The + one thing for a whole invention, animal species, or instrument.',
        image: {
          src: 'assets/grammar/ch-175-a.jpg',
          alt: 'Sleek white Shinkansen bullet train gliding past Mount Fuji at sunrise',
          tone: 'a',
        },
        heroes: [
          {
            parts: [
              { text: 'The Shinkansen', tone: 'a', arrow: 'whole invention', align: 'right' },
              { text: ' reshaped long-distance travel in Japan.' },
            ],
          },
          {
            parts: [
              { text: 'Aoi has played ' },
              { text: 'the cello', tone: 'a', arrow: 'instrument class', align: 'left' },
              { text: ' since college.' },
            ],
          },
        ],
        build: {
          caption: 'Formal class vs. casual plural vs. special names',
          headers: [
            { label: 'Tone / job' },
            { label: 'Pattern' },
            { label: 'Example' },
          ],
          rows: [
            [
              { text: 'Formal class / instrument' },
              { text: 'The + singular', tone: 'a' },
              { text: 'The Shinkansen / play the piano', tone: 'a' },
            ],
            [
              { text: 'Everyday general chat' },
              { text: 'bare plural (no the)', tone: 'a' },
              { text: 'Bullet trains are fast. / Dogs are loyal.', tone: 'a' },
            ],
            [
              { text: 'Unfamiliar caller / guest' },
              { text: 'a / an + name', tone: 'b' },
              { text: 'A Ms. Kobayashi just arrived.', tone: 'b' },
            ],
            [
              { text: 'Famous celebrity check' },
              { text: 'stressed the + name', tone: 'b' },
              { text: 'Wait, not the Ms. Kobayashi?', tone: 'b' },
            ],
          ],
        },
        moreExamples: [
          {
            parts: [
              { text: 'The smartphone', tone: 'a' },
              { text: ' changed how travelers navigate Tokyo Station.' },
            ],
          },
          {
            parts: [
              { text: 'The snow monkey', tone: 'a' },
              { text: ' is famous for soaking in Nagano hot springs.' },
            ],
          },
          {
            parts: [
              { text: 'Ren learned to play ' },
              { text: 'the guitar', tone: 'a' },
              { text: ' in college.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: "What's your design talk about tomorrow?" }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'How ' },
              { text: 'the Shinkansen', tone: 'a' },
              { text: ' reshaped trips between Tokyo and Osaka.' },
            ],
          },
        ],
      },
      {
        number: 2,
        title: 'Everyday general talk: bare plural',
        explain:
          'In daily conversation, drop the and use a bare plural instead of The + singular.',
        image: {
          src: 'assets/grammar/ch-175-b.jpg',
          alt: 'Receptionist smiling as a well-known Kyoto studio founder enters a bright office lobby',
          tone: 'b',
        },
        heroes: [
          {
            parts: [
              { text: 'Bullet trains', tone: 'a', arrow: 'casual general', align: 'right' },
              { text: ' make weekend trips to Kyoto effortless.' },
            ],
          },
          {
            parts: [
              { text: 'Shiba dogs', tone: 'a', arrow: 'no "the" here', align: 'right' },
              { text: ' are loyal, and ' },
              { text: 'convenience stores', tone: 'a', arrow: 'everyday plural', align: 'left' },
              { text: ' save busy commuters.' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'Save "The + singular" for formal articles, inventions, or instruments. In everyday chat, use bare plurals ("Dogs are loyal," not "The dog is loyal").',
        },
        moreExamples: [
          {
            parts: [
              { text: 'Electric bikes', tone: 'a' },
              { text: ' are super popular on hilly Osaka streets.' },
            ],
          },
          {
            parts: [
              { text: 'Bento boxes', tone: 'a' },
              { text: ' make train lunches quick and fun.' },
            ],
          },
          {
            parts: [
              { text: 'Cats', tone: 'a' },
              { text: ' love napping on sunny windowsills in winter.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [{ text: 'Do you enjoy riding trains in Japan?' }],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'I love it! ' },
              { text: 'Bullet trains', tone: 'a' },
              { text: ' are quiet, smooth, and right on time.' },
            ],
          },
        ],
      },
      {
        number: 3,
        title: 'Special names with a or stressed the',
        explain:
          'Names normally take no a or the. Add a for an unfamiliar person, or stressed the for a famous one.',
        heroes: [
          {
            parts: [
              { text: '"' },
              { text: 'A Ms. Kobayashi', tone: 'b', arrow: 'someone named...', align: 'right' },
              { text: ' just arrived at the front desk."' },
            ],
          },
          {
            parts: [
              { text: '"Wait, not ' },
              { text: 'the Ms. Kobayashi', tone: 'b', arrow: 'the famous one!', align: 'right' },
              { text: ' who founded the Kyoto studio?"' },
            ],
          },
        ],
        memo: {
          label: 'Note',
          text: 'In spoken English, that famous-person "the" is pronounced with a long "thee" sound and extra stress ("Wait, THEE Ms. Kobayashi?"). That sound cue tells listeners you mean the legendary one.',
        },
        moreExamples: [
          {
            parts: [
              { text: 'A Mr. Takahashi', tone: 'b' },
              { text: ' left a small parcel for you at reception.' },
            ],
          },
          {
            parts: [
              { text: 'We ran into ' },
              { text: 'the Kenji Sato', tone: 'b' },
              { text: ' from that Kyoto coffee documentary!' },
            ],
          },
          {
            parts: [
              { text: "There's " },
              { text: 'a Hana Yoshida', tone: 'b' },
              { text: ' on line two asking about the venue.' },
            ],
          },
        ],
        dialogue: [
          {
            speaker: 'A',
            parts: [
              { text: 'A Ms. Kobayashi', tone: 'b' },
              { text: ' just arrived for the 2 PM meeting.' },
            ],
          },
          {
            speaker: 'B',
            parts: [
              { text: 'Wait, not ' },
              { text: 'the Ms. Kobayashi', tone: 'b' },
              { text: ' who founded the famous Kyoto studio?' },
            ],
          },
        ],
      },
    ],
    recap: [
      'Use The + singular in formal talks for a whole invention, species, or instrument (The Shinkansen, the cello).',
      'In everyday chat, drop the and use a bare plural instead (Bullet trains, Shiba dogs).',
      'Put a before an unfamiliar name, or stressed the ("thee") before a famous one.',
    ],
    worksheetSections: [
      {
        pointNumber: 1,
        heading: 'Formal whole class & instruments',
        instruction: 'Tap the natural form for formal writing or instruments.',
        kind: 'slash',
        example: {
          kind: 'slash',
          before: '',
          options: ['The Shinkansen', 'A Shinkansen'],
          circled: 'The Shinkansen',
          after: 'transformed business travel in Japan.',
        },
        slashItems: [
          {
            id: '175-s1',
            before: 'Yuki has played',
            options: ['the piano', 'piano a'],
            correct: 'the piano',
            after: 'since she was six.',
          },
          {
            id: '175-s2',
            before: 'In our biology article,',
            options: ['the red-crowned crane', 'red-crowned crane'],
            correct: 'the red-crowned crane',
            after: 'is listed as a winter symbol of Hokkaido.',
          },
          {
            id: '175-s3',
            before: '',
            options: ['The internet', 'An internet'],
            correct: 'The internet',
            after: 'made remote work possible from any small town.',
          },
        ],
      },
      {
        pointNumber: 2,
        heading: 'Switch formal The + singular to everyday plural',
        instruction: 'Rewrite the formal subject as a natural everyday plural.',
        kind: 'transform',
        example: {
          kind: 'transform',
          before: 'The bullet train is fast. ->',
          cue: 'everyday plural',
          answer: 'Bullet trains',
          after: 'are fast.',
        },
        transformItems: [
          {
            id: '175-t1',
            before: 'The Shiba dog is loyal. ->',
            cue: 'everyday plural',
            accepted: ['Shiba dogs'],
            displayAnswer: 'Shiba dogs',
            after: 'are loyal.',
          },
          {
            id: '175-t2',
            before: 'The electric bike makes hills easy. ->',
            cue: 'everyday plural',
            accepted: ['Electric bikes'],
            displayAnswer: 'Electric bikes',
            after: 'make hills easy.',
          },
          {
            id: '175-t3',
            before: 'The convenience store stays open late. ->',
            cue: 'everyday plural',
            accepted: ['Convenience stores'],
            displayAnswer: 'Convenience stores',
            after: 'stay open late.',
          },
        ],
      },
      {
        pointNumber: 3,
        heading: 'Names: normal, unfamiliar (a), or famous (the)',
        instruction: 'Tap the right word before the name.',
        kind: 'slash',
        example: {
          kind: 'slash',
          speakerA: 'Someone you have not met yet called.',
          before: '',
          options: ['A Ms. Kobayashi', 'The Ms. Kobayashi'],
          circled: 'A Ms. Kobayashi',
          after: 'left a message at the front desk.',
        },
        slashItems: [
          {
            id: '175-s4',
            speakerA: 'Wait, you mean the famous architect?',
            before: 'Yes, it is',
            options: ['the', 'a'],
            correct: 'the',
            after: 'Ms. Kobayashi who designed the Kyoto museum!',
          },
          {
            id: '175-s5',
            speakerA: 'Who is waiting in the lobby?',
            before: '',
            options: ['A', 'The'],
            correct: 'A',
            after: 'Mr. Nakamura is here; he says he has an appointment.',
          },
          {
            id: '175-s6',
            speakerA: 'Who is leading our Friday walk?',
            before: '',
            options: ['Ken Sato', 'The Ken Sato'],
            correct: 'Ken Sato',
            after: 'is meeting us at the south exit at nine.',
          },
        ],
      },
    ],
    yourTurn: {
      id: '175-own',
      cue: "Write one sentence generalizing an invention or instrument with 'The + singular', OR one everyday general sentence with a bare plural.",
      example:
        'The Shinkansen changed how people travel across Japan, and bullet trains are still my favorite way to ride.',
      placeholder: 'e.g. Bullet trains are quiet, and I love playing the piano at home.',
      checkRule: {
        groups: [
          [
            '\\bthe\\s+[a-z][a-z-]+\\s+(?:changed|reshaped|transformed|plays?|lives?|is|was|has|made|helped|lets?|allows?|became)\\b|\\bplays?\\s+the\\s+[a-z]+\\b|\\b[a-z]+s\\s+(?:are|make|help|love|have|give|save|bring|change|changed|reshaped)\\b|\\b(?:a|the)\\s+(?:mr|ms|mrs|dr)\\.?\\s+[a-z]+\\b',
          ],
        ],
        minWords: 4,
        hint: "Try 'The [invention] ...', 'play the [instrument]', a bare plural like 'Trains are...', or 'A/The Ms. ...'.",
        success: 'Fantastic finish! You just wrapped up all of Essential Grammar.',
      },
    },
  },
]
