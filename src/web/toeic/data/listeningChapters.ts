// Curated bilingual Listening modules organized by Part (About Listening + Parts 1-4).
// Displayed as calm scrollable cards by default, with Focus Mode theater on demand.

import type { ToeicPartModule } from '../types/toeic'

export const TOEIC_LISTENING_MODULES: readonly ToeicPartModule[] = [
  {
    id: 'l-about',
    section: 'listening',
    part: 0,
    partTag: { en: 'About', ja: '基本' },
    title: {
      en: 'About Listening',
      ja: 'リスニングの基本',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'l01-flow',
        kicker: { en: 'The exam format', ja: '試験の仕組み' },
        title: {
          en: '45 continuous minutes, zero replays',
          ja: '止まらない約45分間、音声は1回だけ',
        },
        lead: {
          en: 'Listening opens the test and moves straight through 100 questions across four parts. Build three calm habits before worrying about speed.',
          ja: '試験はリスニング100問から始まり、約45分間止まらずに進みます。まずは次の3つの習慣だけ押さえましょう。',
        },
        figure: 'listening-timeline',
        points: [
          {
            index: '01',
            title: { en: 'Miss one, let it go in 1 second', ja: '聞き逃したら1秒で手放す' },
            body: {
              en: 'Freezing on one question costs you the start of the next recording. Fill a bubble and move your eyes forward immediately.',
              ja: '1問に迷って止まると次の会話の冒頭まで聞き逃します。すぐマークして視線を次へ移しましょう。',
            },
          },
          {
            index: '02',
            title: { en: 'Parts 1-2 are audio-only; Parts 3-4 are printed', ja: 'Part 1-2は音声のみ、Part 3-4は設問が印刷' },
            body: {
              en: 'For Parts 1 and 2 nothing is printed except the photos. For Parts 3 and 4, use every short pause to scan the next three printed questions.',
              ja: 'Part 1-2は英文が印刷されません。Part 3-4は合間の数秒を使って次の3設問を先読みします。',
            },
          },
          {
            index: '03',
            title: { en: 'Wrong answers carry zero penalty', ja: '誤答の減点なし（空欄を作らない）' },
            body: {
              en: 'If you missed a line, mark your best elimination right away so you never leave a row blank on the sheet.',
              ja: '分からなくても消去法ですぐマークします。マークシートに空欄を残すのが一番損です。',
            },
          },
        ],
        note: {
          label: { en: 'Test-day note', ja: '本番メモ' },
          text: {
            en: 'In Japan public sittings (IIBC), you cannot write or underline in the test booklet. Keep your pencil tip resting on the next answer row.',
            ja: '日本の公開テストでは問題用紙への書き込みが禁止です。鉛筆の先を常に次のマーク欄に添えてリズムを保ちます。',
          },
        },
      },
      {
        kind: 'accent-studio',
        id: 'l01-accents',
        kicker: { en: '4 exam voices', ja: '4地域のナレーター' },
        title: {
          en: 'Hear the same announcement in US, UK, CA & AU',
          ja: '同じ社内アナウンスを4つのアクセントで聴く',
        },
        lead: {
          en: 'Official TOEIC recordings rotate evenly across four regions. Play each button to hear how water, schedule, thirty, fourth floor, and can’t shift.',
          ja: '本番では米・英・加・豪の4地域が均等に出ます。同じ英文で water・schedule・thirty・fourth floor・can’t の響きの違いを確かめましょう。',
        },
        sentences: [
          { text: 'Good morning, everyone.', marks: [] },
          {
            text: 'Today’s schedule has changed, so the seminar about water conservation will start at ten thirty on the fourth floor.',
            marks: [
              ['Today’s', 'cue'],
              ['schedule', 'cue'],
              ['about', 'cue'],
              ['water', 'cue'],
              ['thirty', 'cue'],
              ['fourth floor', 'cue'],
            ],
          },
          {
            text: 'If you can’t attend in person, please pick up a copy of the report at the front desk after the break.',
            marks: [
              ['can’t', 'cue'],
              ['after', 'cue'],
            ],
          },
        ],
        profiles: [
          {
            id: 'accent-us',
            code: 'US',
            name: { en: 'American', ja: 'アメリカ英語' },
            src: 'audio/toeic/guide/accent-us.mp3',
            duration: 14.97,
            timings: [
              [0.0, 1.35],
              [1.52, 9.08],
              [9.22, 14.97],
            ],
            note: {
              en: 'Soft flapped T in water (“wader”) and thirty (“thirdy”), with clear final R sounds in fourth floor and after.',
              ja: 'water・thirty の T が柔らかいラ行音になり、fourth floor や after の語末 R をはっきり発音します。',
            },
            noteMarksEn: [
              ['water', 'cue'],
              ['thirty', 'cue'],
              ['fourth floor', 'answer'],
              ['after', 'answer'],
            ],
            noteMarksJa: [
              ['water・thirty', 'cue'],
              ['fourth floor', 'answer'],
              ['after', 'answer'],
            ],
          },
          {
            id: 'accent-uk',
            code: 'UK',
            name: { en: 'British', ja: 'イギリス英語' },
            src: 'audio/toeic/guide/accent-uk.mp3',
            duration: 14.65,
            timings: [
              [0.0, 1.62],
              [1.75, 9.26],
              [9.34, 14.65],
            ],
            note: {
              en: 'Schedule sounds like “shed-yule”, T stays crisp in water and thirty, can’t is broad, and final R drops in fourth floor and after.',
              ja: 'schedule が「シェジュール」に近く、語末の R（fourth floor / after）を読まず、T と can’t がはっきり響きます。',
            },
            noteMarksEn: [
              ['Schedule', 'answer'],
              ['water', 'cue'],
              ['can’t', 'cue'],
              ['fourth floor', 'cue'],
            ],
            noteMarksJa: [
              ['schedule', 'answer'],
              ['fourth floor / after', 'cue'],
              ['can’t', 'cue'],
            ],
          },
          {
            id: 'accent-ca',
            code: 'CA',
            name: { en: 'Canadian', ja: 'カナダ英語' },
            src: 'audio/toeic/guide/accent-ca.mp3',
            duration: 15.18,
            timings: [
              [0.0, 1.48],
              [1.68, 9.2],
              [9.36, 15.18],
            ],
            note: {
              en: 'Very close to American clarity with crisp R sounds and a subtly tighter vowel in about.',
              ja: '米国英語に近い明瞭な R に加え、about の母音がわずかに引き締まって聞こえます。',
            },
            noteMarksEn: [
              ['crisp R', 'cue'],
              ['about', 'answer'],
            ],
            noteMarksJa: [['about', 'answer']],
          },
          {
            id: 'accent-au',
            code: 'AU',
            name: { en: 'Australian', ja: 'オーストラリア英語' },
            src: 'audio/toeic/guide/accent-au.mp3',
            duration: 14.15,
            timings: [
              [0.0, 1.44],
              [1.52, 8.92],
              [9.04, 14.15],
            ],
            note: {
              en: 'Drops final R like British English while shifting the vowel in Today’s and changed more openly, which surprises many first-time test-takers.',
              ja: '語末の R を落とす点は英国に似つつ、Today’s や changed の母音が大きく開くため初見で最も戸惑いやすいアクセントです。',
            },
            noteMarksEn: [
              ['Today’s', 'answer'],
              ['changed', 'answer'],
            ],
            noteMarksJa: [
              ['Today’s', 'answer'],
              ['changed', 'answer'],
            ],
          },
        ],
        note: {
          label: { en: 'Ear training tip', ja: '耳ならしメモ' },
          text: {
            en: 'Australian “Today” often sounds closer to “to-die” at exam speed, and British “can’t” sounds closer to “kahnt”. Hearing them once here removes the shock on test day.',
            ja: '豪英語の Today は「トゥダイ」、英英語の can’t は「カーント」に近く響きます。事前に一度聴いておくだけで本番の動揺が消えます。',
          },
        },
      },
      {
        kind: 'handoff',
        id: 'l01-handoff',
        kicker: { en: 'Next step', ja: '次のステップ' },
        title: { en: 'Ready for Part 1 Photographs?', ja: 'Part 1 写真描写へ進みましょう' },
        body: {
          en: 'Now that the 45-minute rhythm and four accents are clear, move to Part 1 to see how photographs appear and how to spot the empty-room trap.',
          ja: '45分の流れと4つのアクセントが掴めました。次は Part 1 で出題形式と定番の罠を確認します。',
        },
        nextPart: 1,
        nextPartTitle: { en: 'Part 1 · Photographs', ja: 'Part 1 · 写真描写' },
      },
    ],
  },

  {
    id: 'l-part-1',
    section: 'listening',
    part: 1,
    partTag: { en: 'Part 1', ja: 'Part 1' },
    title: {
      en: 'Photographs',
      ja: '写真描写',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'l02-figure',
        kicker: { en: 'How Part 1 appears', ja: 'Part 1 の出題形式' },
        title: { en: 'Classify the photo before the first word plays', ja: '音声が流れる前の1秒で写真を3分類する' },
        lead: {
          en: 'Your booklet shows only a photograph. You hear four short sentences (A-D) once with zero printed text. Roughly 1 or 2 photos have no people at all.',
          ja: '問題用紙には写真だけが印刷され、4つの短文(A-D)が音声のみで1回流れます。6枚のうち1〜2枚は人物が一切写っていない無人写真です。',
        },
        figure: 'photo-classify',
        points: [
          {
            index: '01',
            title: { en: 'People present: track hands, posture, and attire', ja: '人物あり：手元・姿勢・着用状態を見る' },
            body: {
              en: 'Check whether an action is actively happening right now (adjusting a dial) vs. already finished (wearing glasses).',
              ja: '今まさに動いている動作（adjusting）か、すでに完了した状態（wearing）かを切り分けます。',
            },
          },
          {
            index: '02',
            title: { en: 'Zero people: reject "is/are being + p.p." instantly', ja: '人物ゼロ："is/are being + 過去分詞" を即除外' },
            body: {
              en: 'Passive progressive requires a visible human doing the task right now. In an empty room, hearing "being" eliminates that option immediately.',
              ja: '進行受動態は「今まさに誰かが作業している」必要があります。無人写真で being が聞こえたら100%誤答です。',
            },
          },
          {
            index: '03',
            title: { en: 'Expect broader nouns (hypernyms)', ja: '具体的な物の「上位語」言い換えに備える' },
            body: {
              en: 'Higher-band answers replace exact objects with umbrella words: lab device -> equipment, apples -> produce, coats -> merchandise.',
              ja: '正答ほど具体名を避け、equipment（機器）・produce（農産物）・merchandise（商品）などの上位語を使います。',
            },
          },
        ],
      },
      {
        kind: 'trap-compare',
        id: 'l02-traps',
        kicker: { en: 'Japanese L1 trap', ja: '日本語話者が陥りやすい罠' },
        title: { en: 'Why Japanese “〜ている” causes Part 1 misses', ja: '日本語の「〜ている」が引き起こす2つの罠' },
        lead: {
          en: 'Japanese uses the same ending for an ongoing motion and a finished state. English separates them strictly.',
          ja: '日本語は「動作の途中」と「完了後の状態」をどちらも「〜ている」と言いますが、英語は明確に分けます。',
        },
        rows: [
          {
            trapLabel: { en: 'Ongoing motion (false if already on)', ja: '動作の途中（装着済みなら誤り）' },
            trapExample: 'She is putting on safety glasses.',
            trapMarks: [['putting on', 'trap']],
            trapWhy: {
              en: 'Hands must be actively lifting the glasses onto her face right now.',
              ja: '今まさに眼鏡を顔にかけている途中の動きが必要です。',
            },
            fixLabel: { en: 'Maintained state (matches photo)', ja: '着用している状態（写真と一致）' },
            fixExample: 'She is wearing safety glasses.',
            fixMarks: [['wearing', 'answer']],
            fixWhy: {
              en: 'Glasses are already resting on her face.',
              ja: 'すでに眼鏡をかけた状態を正確に表します。',
            },
          },
          {
            trapLabel: { en: 'Passive progressive (needs a human)', ja: '進行受動態（作業中の人が必要）' },
            trapExample: 'Chairs are being arranged in rows.',
            trapMarks: [['are being arranged', 'trap']],
            trapWhy: {
              en: 'Impossible in an empty hall because nobody is moving any chair.',
              ja: '人が写っていない無人写真では成立しません。',
            },
            fixLabel: { en: 'Completed state (empty room OK)', ja: '完了後の状態（無人写真で正解）' },
            fixExample: 'Rows of chairs have been set up.',
            fixMarks: [['have been set up', 'answer']],
            fixWhy: {
              en: 'Describes the finished arrangement cleanly with zero people present.',
              ja: 'すでに並べ終えた静止状態を正確に描写します。',
            },
          },
        ],
        note: {
          label: { en: 'Quick rule', ja: '覚え方メモ' },
          text: {
            en: 'Also watch for "trying on" vs. "wearing", "sitting down" vs. "seated", and "leaning against" vs. "holding".',
            ja: 'ほかにも trying on（試着中）と wearing、sitting down（腰を下ろす瞬間）と seated（着席状態）の対比が定番です。',
          },
        },
      },
      {
        kind: 'worked-audio',
        id: 'l02-demo-lab',
        kicker: { en: 'Worked example 1 · 1 person', ja: '実例 1 · 人物の動作' },
        title: { en: 'Watch the hands and catch the hypernym', ja: '手元の動きと上位語 equipment を聴き取る' },
        accentBadge: 'US narrator',
        audioSrc: 'audio/toeic/guide/demo-p1-lab.mp3',
        duration: 16.04,
        image: {
          src: 'assets/toeic/part1/p1-study-01.jpg',
          alt: 'A laboratory technician wearing clear safety glasses while turning a dial on a stainless-steel benchtop instrument.',
        },
        lines: [
          { key: 'A', start: 0.0, end: 3.65, text: 'She is putting on a pair of safety glasses.', marks: [['putting on', 'trap']] },
          { key: 'B', start: 4.1, end: 7.98, text: 'She is adjusting a piece of laboratory equipment.', marks: [['adjusting', 'answer'], ['laboratory equipment', 'cue']], correct: true },
          { key: 'C', start: 8.35, end: 12.05, text: 'She is pouring liquid into a glass beaker.', marks: [['pouring liquid', 'trap']] },
          { key: 'D', start: 12.55, end: 16.04, text: 'Bottles are being stacked on a lower shelf.', marks: [['are being stacked', 'trap']] },
        ],
        answerKey: 'B',
        answerText: 'She is adjusting a piece of laboratory equipment.',
        reason: {
          en: 'Her hands are visibly turning a dial, matching adjusting plus the umbrella noun laboratory equipment. Putting on fails because her glasses are already on, pouring liquid is a lab-schema guess, and are being stacked needs someone stacking bottles right now.',
          ja: '両手でダイヤルを回しているため adjusting と上位語 laboratory equipment が正解。眼鏡は装着済みなので putting on は誤り、pouring liquid は実験室からの連想罠、棚のボトルは静止しているため are being stacked も誤りです。',
        },
        reasonMarksEn: [
          ['adjusting', 'answer'],
          ['laboratory equipment', 'cue'],
          ['Putting on', 'trap'],
          ['pouring liquid', 'trap'],
          ['are being stacked', 'trap'],
        ],
        reasonMarksJa: [
          ['adjusting', 'answer'],
          ['laboratory equipment', 'cue'],
          ['putting on', 'trap'],
          ['pouring liquid', 'trap'],
          ['are being stacked', 'trap'],
        ],
      },
      {
        kind: 'worked-audio',
        id: 'l02-demo-hall',
        kicker: { en: 'Worked example 2 · Empty scene', ja: '実例 2 · 無人写真 (人物ゼロ)' },
        title: { en: 'Spot the empty-room trap in 1 second', ja: '無人写真の being 罠を1秒で落とす' },
        accentBadge: 'UK narrator',
        audioSrc: 'audio/toeic/guide/demo-p1-hall.mp3',
        duration: 17.85,
        image: {
          src: 'assets/toeic/part1/p1-study-02-hall.jpg',
          alt: 'An empty sunlit conference hall with straight rows of wooden chairs neatly set up facing a wooden podium beside tall curtainless windows.',
        },
        lines: [
          { key: 'A', start: 0.0, end: 4.0, text: 'Chairs are being arranged in straight rows.', marks: [['are being arranged', 'trap']] },
          { key: 'B', start: 4.4, end: 8.5, text: 'A presenter is standing behind a wooden podium.', marks: [['A presenter is standing', 'trap']] },
          { key: 'C', start: 8.9, end: 13.6, text: 'Rows of chairs have been set up facing a podium.', marks: [['have been set up', 'answer']], correct: true },
          { key: 'D', start: 14.1, end: 17.85, text: 'Curtains have been drawn across the tall windows.', marks: [['Curtains have been drawn', 'trap']] },
        ],
        answerKey: 'C',
        answerText: 'Rows of chairs have been set up facing a podium.',
        reason: {
          en: 'Zero people appear in the hall, eliminating are being arranged (ongoing human action) and A presenter is standing immediately. Have been set up cleanly describes the finished layout.',
          ja: '室内に人物が1人もいないため、進行動作の are being arranged と A presenter is standing を即除外。配置済みの状態を表す have been set up が正解です。',
        },
        reasonMarksEn: [
          ['are being arranged', 'trap'],
          ['A presenter is standing', 'trap'],
          ['Have been set up', 'answer'],
        ],
        reasonMarksJa: [
          ['are being arranged', 'trap'],
          ['A presenter is standing', 'trap'],
          ['have been set up', 'answer'],
        ],
      },
      {
        kind: 'quick-check',
        id: 'l02-check',
        kicker: { en: 'Quick check', ja: '理解チェック' },
        title: { en: 'Empty storefront photo: which choice survives?', ja: '無人の店頭写真：残るのはどの1文？' },
        context: {
          en: 'Imagine a photo of an empty bakery display case filled with loaves of bread. Zero people are visible.',
          ja: 'パンが並んだ無人のベーカリー陳列棚の写真を想像してください。人物は1人も写っていません。',
        },
        prompt: 'Which sentence could accurately describe this empty display case?',
        options: [
          {
            key: 'A',
            text: 'Loaves of bread are being placed inside a glass case.',
            feedback: {
              en: 'Trap: "are being placed" requires a visible baker actively putting bread inside right now.',
              ja: '罠：are being placed は今まさに店員が並べている動作が必要です。',
            },
          },
          {
            key: 'B',
            text: 'Baked goods have been arranged on display shelves.',
            correct: true,
            feedback: {
              en: 'Correct: "have been arranged" describes the finished static state and uses the hypernym "baked goods".',
              ja: '正解：完了受動態 have been arranged で静止状態を表し、上位語 baked goods も自然です。',
            },
          },
          {
            key: 'C',
            text: 'A customer is pointing at a menu board.',
            feedback: {
              en: 'Trap: Zero people appear anywhere in the photo.',
              ja: '罠：写真に人物が写っていません。',
            },
          },
        ],
        takeaway: {
          en: 'Zero people in frame -> cross out every "being + p.p." option immediately and listen for "have been + p.p." or location verbs.',
          ja: '無人写真では being + 過去分詞 を即除外し、have been + 過去分詞 や位置描写を待ちます。',
        },
      },
      {
        kind: 'handoff',
        id: 'l02-handoff',
        kicker: { en: 'Part 1 complete', ja: 'Part 1 完了' },
        title: { en: 'Practise Part 1 photos or move to Part 2', ja: 'Part 1 演習に進むか、Part 2 へ進みましょう' },
        body: {
          en: 'Try a short Part 1 Practice set to apply the 1-second photo rule with unseen audio, or continue straight to Part 2.',
          ja: '未見の Part 1 演習セットで1秒分類を試すか、そのまま Part 2 の学習へ進めます。',
        },
        practicePart: 1,
        nextPart: 2,
        nextPartTitle: { en: 'Part 2 · Question-Response', ja: 'Part 2 · 応答問題' },
      },
    ],
  },

  {
    id: 'l-part-2',
    section: 'listening',
    part: 2,
    partTag: { en: 'Part 2', ja: 'Part 2' },
    title: {
      en: 'Question-Response',
      ja: '応答問題',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'l03-figure',
        kicker: { en: 'How Part 2 appears', ja: 'Part 2 の出題形式' },
        title: { en: 'Nothing printed, only 3 choices (A, B, C)', ja: '問題用紙は白紙同様、選択肢は3つ (A-C) だけ' },
        lead: {
          en: 'Part 2 is a 25-question rapid-fire sprint. You hear one question or statement and three replies. Modern TOEIC rewards natural workplace meaning over word matching.',
          ja: 'Part 2は25問連続のスピード勝負です。1つの発言に対して3つの返答が流れます。近年の出題では「単語の一致」ではなく「会話として自然か」が問われます。',
        },
        figure: 'part2-echo-vs-meaning',
        points: [
          {
            index: '01',
            title: { en: 'Catch the very first 1-2 words', ja: '最初の1〜2語に全集中する' },
            body: {
              en: 'Who, When, Where, Why, How long, or Did/Are immediately narrows what counts as a valid answer and rules out Yes/No traps on Wh- questions.',
              ja: 'When / Where / Who などの疑問詞を冒頭で掴めば、Yes/No で始まる誤答を一瞬で落とせます。',
            },
          },
          {
            index: '02',
            title: { en: 'Distrust repeated words and look-alike sounds', ja: '同じ単語・似た音が出たらまず疑う' },
            body: {
              en: 'Examiners plant surface echoes (projector -> project, report -> report, copy -> coffee) inside wrong answers to hook distracted listeners.',
              ja: 'projector -> project や report の反復、copy / coffee のような似た音は典型的な誤答の目印です。',
            },
          },
          {
            index: '03',
            title: { en: 'Expect indirect replies in the second half', ja: '後半は「間接応答」が正解になりやすい' },
            body: {
              en: 'Deferring to a colleague (“Ask Kenji”), answering with a question, or explaining a reason (“The schedule changed”) is often the right answer.',
              ja: '「担当者に聞いて」「逆質問」「理由を答える」など、1語も被らない自然な返答が正答になります。',
            },
          },
        ],
      },
      {
        kind: 'worked-audio',
        id: 'l03-demo-wh',
        kicker: { en: 'Worked example 1 · Wh- question', ja: '実例 1 · 疑問詞と反復罠' },
        title: { en: 'Catch “When” and ignore the “report” echo', ja: '冒頭の When を掴み report 反復を落とす' },
        accentBadge: 'US Q · UK A-C',
        audioSrc: 'audio/toeic/guide/demo-p2-wh-trap.mp3',
        duration: 11.91,
        lines: [
          { key: 'Q', start: 0.0, end: 2.45, text: 'When is the revised budget report due?', marks: [['When', 'cue'], ['report', 'cue']], isQuestion: true },
          { key: 'A', start: 2.9, end: 5.65, text: 'Yes, I reviewed the report this morning.', marks: [['Yes', 'trap'], ['report', 'trap']] },
          { key: 'B', start: 6.05, end: 8.6, text: 'By four o’clock this afternoon.', marks: [['By four o’clock this afternoon', 'answer']], correct: true },
          { key: 'C', start: 9.05, end: 11.91, text: 'On the second floor near accounting.', marks: [['On the second floor', 'trap']] },
        ],
        answerKey: 'B',
        answerText: 'By four o’clock this afternoon.',
        reason: {
          en: 'When asks for a time, matching By four o’clock this afternoon. Option (A) fails twice with Yes plus the echoed noun report, while (C) answers Where.',
          ja: '冒頭 When は時刻を尋ねるので By four o’clock this afternoon が正解。(A)は Yes と report の反復罠、(C)は場所(Where)へのすり替えです。',
        },
        reasonMarksEn: [
          ['When', 'cue'],
          ['By four o’clock this afternoon', 'answer'],
          ['Yes', 'trap'],
          ['report', 'trap'],
        ],
        reasonMarksJa: [
          ['When', 'cue'],
          ['By four o’clock this afternoon', 'answer'],
          ['Yes', 'trap'],
          ['report', 'trap'],
        ],
      },
      {
        kind: 'worked-audio',
        id: 'l03-demo-indirect',
        kicker: { en: 'Worked example 2 · Indirect reply', ja: '実例 2 · 近年最頻出の間接応答' },
        title: { en: 'When the right answer shares zero words', ja: '1語も被らない会話が正解になる瞬間' },
        accentBadge: 'AU Q · CA A-C',
        audioSrc: 'audio/toeic/guide/demo-p2-indirect.mp3',
        duration: 12.71,
        lines: [
          { key: 'Q', start: 0.0, end: 2.5, text: 'Where did they move the conference projector?', marks: [['Where', 'cue'], ['projector', 'cue']], isQuestion: true },
          { key: 'A', start: 3.08, end: 5.75, text: 'The project starts next Monday.', marks: [['project', 'trap']] },
          { key: 'B', start: 6.22, end: 9.4, text: 'Ask Kenji, he set up the room earlier.', marks: [['Ask Kenji', 'answer'], ['set up the room', 'cue']], correct: true },
          { key: 'C', start: 9.82, end: 12.71, text: 'No, I haven’t been to the conference yet.', marks: [['No', 'trap'], ['conference', 'trap']] },
        ],
        answerKey: 'B',
        answerText: 'Ask Kenji, he set up the room earlier.',
        reason: {
          en: 'A real coworker who does not know the location points you to who does: Ask Kenji. Option (A) baits you with the similar sound project (from projector), and (C) echoes conference with a No trap.',
          ja: '場所を知らない同僚が担当者へ案内する Ask Kenji が自然な正解。(A)は projector に似た音 project、(C)は No と conference 反復の罠です。',
        },
        reasonMarksEn: [
          ['Ask Kenji', 'answer'],
          ['project', 'trap'],
          ['conference', 'trap'],
        ],
        reasonMarksJa: [
          ['Ask Kenji', 'answer'],
          ['projector', 'cue'],
          ['project', 'trap'],
          ['conference', 'trap'],
        ],
        note: {
          label: { en: 'Elimination habit', ja: '消去法メモ' },
          text: {
            en: 'Even if an indirect reply surprises you, eliminating (A) and (C) by sound/word traps leaves (B) with 100% certainty.',
            ja: '間接応答に一瞬迷っても、音の罠と反復の罠で他の2択を消せれば確信を持って選べます。',
          },
        },
      },
      {
        kind: 'handoff',
        id: 'l03-handoff',
        kicker: { en: 'Part 2 complete', ja: 'Part 2 完了' },
        title: { en: 'Drill Part 2 or advance to Conversations', ja: 'Part 2 演習へ進むか、Part 3 へ進みましょう' },
        body: {
          en: 'Test your ear on an unseen Part 2 audio set, or move on to Part 3 to master the pre-reading rhythm.',
          ja: '未見の Part 2 応答演習で耳を試すか、Part 3 の先読みリズムへ進みましょう。',
        },
        practicePart: 2,
        nextPart: 3,
        nextPartTitle: { en: 'Part 3 · Conversations', ja: 'Part 3 · 会話問題' },
      },
    ],
  },

  {
    id: 'l-part-3',
    section: 'listening',
    part: 3,
    partTag: { en: 'Part 3', ja: 'Part 3' },
    title: {
      en: 'Conversations',
      ja: '会話問題',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'l04-figure',
        kicker: { en: 'The Part 3 rhythm', ja: 'Part 3 の解き方ループ' },
        title: { en: 'Stay one step ahead during the question pauses', ja: '設問読み上げの合間に次のセットを先読みする' },
        lead: {
          en: 'Each workplace dialogue (2 or 3 speakers) has three printed questions. Almost every set delivers answers in top-to-bottom order (Q1 -> Q2 -> Q3).',
          ja: '2〜3人の職場会話ごとに3問が印刷されています。答えはほぼ設問の順番通り(Q1 -> Q2 -> Q3)に音声へ登場します。',
        },
        figure: 'part3-preread-loop',
        points: [
          {
            index: '01',
            title: { en: 'Track WHO the question asks about', ja: '設問が「男性・女性どちら」を問うか確認' },
            body: {
              en: 'Underline mentally whether Q3 asks what the man will do or what the woman is asked to do.',
              ja: '男性の行動か女性への依頼かを先読み段階で掴んでおくと、音声中の取り違えが激減します。',
            },
          },
          {
            index: '02',
            title: { en: 'Graphic sets never say the winning label directly', ja: '図表問題は「正解のラベル名」を直接言わない' },
            body: {
              en: 'Instead of saying “Room 412”, speakers say “the fourth-floor room with video conferencing”. Match the clue column to the row.',
              ja: '音声では Room 412 と言わず「4階のビデオ会議室」のように別列の情報を言います。表を横に辿って確定します。',
            },
          },
          {
            index: '03',
            title: { en: 'Wait through pivots like “Actually” or “Wait, isn’t...”', ja: 'Actually / Wait の後の最終決定を待つ' },
            body: {
              en: 'Early times or room numbers are often cancelled two lines later. Lock onto the final agreed plan.',
              ja: '最初に出た時刻や部屋は2行後に変更されがちです。会話の結論まで聞いて確定しましょう。',
            },
          },
        ],
      },
      {
        kind: 'worked-audio',
        id: 'l04-demo-conv',
        kicker: { en: 'Worked example · Graphic + pivot', ja: '実例 · 図表照合と時刻変更' },
        title: { en: 'Link spoken clues to a printed room schedule', ja: '会話の手がかりと印刷された会議室表を照合する' },
        lead: {
          en: 'Press Play and watch how each turn lights up as the three answers land in order.',
          ja: '再生して、3つの答えが順番通りに会話へ現れる流れを確かめましょう。',
        },
        accentBadge: 'US Woman · UK Man',
        audioSrc: 'audio/toeic/guide/demo-p3-conv.mp3',
        duration: 22.88,
        graphic: {
          title: 'Conference Room Directory',
          headers: ['Room', 'Floor', 'Equipment'],
          rows: [
            ['Room 204', '2nd Floor', 'Whiteboard'],
            ['Room 308', '3rd Floor', 'Overhead projector'],
            ['Room 412', '4th Floor', 'Video conferencing'],
          ],
        },
        lines: [
          {
            key: '1',
            speaker: 'Woman (US)',
            start: 0.0,
            end: 6.05,
            text: 'Hi Mark, did you see that our client presentation was moved from Room 204 to the room with video conferencing?',
            marks: [['Room 204', 'trap'], ['video conferencing', 'cue']],
          },
          {
            key: '2',
            speaker: 'Man (UK)',
            start: 6.25,
            end: 13.68,
            text: 'Actually, I just checked the schedule. Only the room on the fourth floor has a built-in camera, so we’ll need to bring our handouts upstairs.',
            marks: [['fourth floor', 'answer'], ['built-in camera', 'cue']],
          },
          {
            key: '3',
            speaker: 'Woman (US)',
            start: 13.88,
            end: 17.05,
            text: 'Wait, isn’t the fourth-floor room booked until two?',
            marks: [['until two', 'trap']],
          },
          {
            key: '4',
            speaker: 'Man (UK)',
            start: 17.22,
            end: 22.88,
            text: 'That’s why I pushed the client call back to two thirty. Could you let reception know so they direct our guests to the right floor?',
            marks: [['two thirty', 'answer'], ['let reception know', 'answer']],
          },
        ],
        questions: [
          {
            num: 32,
            tag: { en: 'Graphic link', ja: '図表照合' },
            prompt: 'Look at the graphic. Which room will the speakers use?',
            answer: '(C) Room 412',
            reason: {
              en: 'They never say “412”. Cross-referencing video conferencing and fourth floor maps straight to Room 412 while ruling out Room 204.',
              ja: '「412」とは一言も言いません。video conferencing と fourth floor を表で結ぶと Room 412 が確定し、元の Room 204 は除外されます。',
            },
            marksEn: [['video conferencing', 'cue'], ['fourth floor', 'cue'], ['Room 412', 'answer'], ['Room 204', 'trap']],
            marksJa: [['video conferencing', 'cue'], ['fourth floor', 'cue'], ['Room 412', 'answer'], ['Room 204', 'trap']],
          },
          {
            num: 33,
            tag: { en: 'Pivot detail', ja: '変更点' },
            prompt: 'What time will the client call begin?',
            answer: '(B) 2:30 P.M.',
            reason: {
              en: 'Until two is the prior booking conflict. The resolved start time is pushed back to two thirty.',
              ja: 'until two は既存予約の終了時刻（罠）。変更後の開始時刻は two thirty です。',
            },
            marksEn: [['Until two', 'trap'], ['two thirty', 'answer']],
            marksJa: [['until two', 'trap'], ['two thirty', 'answer']],
          },
          {
            num: 34,
            tag: { en: 'Paraphrase', ja: '言い換え' },
            prompt: 'What does the man ask the woman to do?',
            answer: '(D) Notify the front desk',
            reason: {
              en: 'Spoken let reception know is paraphrased on the printed choice as Notify the front desk.',
              ja: '音声の let reception know が選択肢では Notify the front desk に言い換えられています。',
            },
            marksEn: [['let reception know', 'cue'], ['Notify the front desk', 'answer']],
            marksJa: [['let reception know', 'cue'], ['Notify the front desk', 'answer']],
          },
        ],
      },
      {
        kind: 'handoff',
        id: 'l04-handoff',
        kicker: { en: 'Part 3 complete', ja: 'Part 3 完了' },
        title: { en: 'Practise Part 3 or finish Listening with Part 4', ja: 'Part 3 演習か、最後の Part 4 へ進みましょう' },
        body: {
          en: 'Practice a live Part 3 dialogue set now, or head to Part 4 Short Talks.',
          ja: 'Part 3 演習で先読みを試すか、Part 4 の説明文問題へ進みます。',
        },
        practicePart: 3,
        nextPart: 4,
        nextPartTitle: { en: 'Part 4 · Short Talks', ja: 'Part 4 · 説明文問題' },
      },
    ],
  },

  {
    id: 'l-part-4',
    section: 'listening',
    part: 4,
    partTag: { en: 'Part 4', ja: 'Part 4' },
    title: {
      en: 'Short Talks',
      ja: '説明文問題',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'l05-figure',
        kicker: { en: 'How Part 4 is built', ja: 'Part 4 の定番構造' },
        title: { en: 'One speaker, three predictable beats', ja: '1人の話し手、3つの定位置ビート' },
        lead: {
          en: 'Because there is no second speaker to reset your attention, Part 4 feels fast unless you expect its three-beat blueprint.',
          ja: '話し手が1人だけなので流れを見失いやすいパートですが、実はほぼすべてのトークが次の3段構成で進みます。',
        },
        figure: 'part4-three-beats',
        points: [
          {
            index: '01',
            title: { en: 'Opening 2 lines -> Q1 (purpose / speaker / setting)', ja: '冒頭2文 -> 1問目（目的・話者・場面）' },
            body: {
              en: 'Voicemails and announcements reveal why the speaker is talking right at the start ("this is Claire calling from...").',
              ja: '留守電や案内放送は冒頭の2文で必ず「誰が何のために話しているか」を伝えます。',
            },
          },
          {
            index: '02',
            title: { en: 'Mid-talk pivot -> Q2 (problem / change / graphic)', ja: '中盤の逆接 -> 2問目（問題・変更・図表）' },
            body: {
              en: 'Words like However, Unfortunately, or Please note signal the exact detail tested by Q2.',
              ja: 'However / Unfortunately / Please note が聞こえたら、その直後に2問目の根拠が来ます。',
            },
          },
          {
            index: '03',
            title: { en: 'Final sentence -> Q3 (next action / offer)', ja: '結びの1文 -> 3問目（次の行動・依頼）' },
            body: {
              en: 'Do not relax early: the listener’s required action almost always lands in the closing line.',
              ja: '最後まで気を抜かず、結びの依頼文（call / visit / bring など）を拾います。',
            },
          },
        ],
      },
      {
        kind: 'worked-audio',
        id: 'l05-demo-talk',
        kicker: { en: 'Worked example · Voicemail', ja: '実例 · 留守番電話メッセージ' },
        title: { en: 'Follow the three beats live', ja: '3ビートに沿って3問を連続で処理する' },
        accentBadge: 'AU narrator',
        audioSrc: 'audio/toeic/guide/demo-p4-talk.mp3',
        duration: 24.2,
        lines: [
          {
            key: '1',
            beat: 'Opening -> Q71',
            start: 0.0,
            end: 10.35,
            text: 'Hello Ms. Sato, this is Claire calling from Westside Printing. Your company’s trade-show brochures are ready ahead of schedule, so you can pick them up today instead of Friday.',
            marks: [['ahead of schedule', 'answer'], ['today', 'answer'], ['Friday', 'trap']],
          },
          {
            key: '2',
            beat: 'Pivot -> Q72',
            start: 10.4,
            end: 17.88,
            text: 'However, our main street entrance is closed for paving this afternoon, so please use the side gate on Oak Avenue.',
            marks: [['However', 'cue'], ['main street entrance is closed', 'answer'], ['side gate on Oak Avenue', 'cue']],
          },
          {
            key: '3',
            beat: 'Closing -> Q73',
            start: 17.95,
            end: 24.2,
            text: 'Give us a call at extension 204 when you arrive, and someone will bring the boxes right out to your car.',
            marks: [['call at extension 204', 'answer']],
          },
        ],
        questions: [
          {
            num: 71,
            prompt: 'Why is the speaker calling?',
            answer: '(A) To say a print order is ready early',
            reason: {
              en: 'Ahead of schedule and today instead of Friday confirm the order finished early (Friday is the old date).',
              ja: 'ahead of schedule と today instead of Friday が「予定より早く完成」の根拠。Friday は旧日程の罠です。',
            },
            marksEn: [['Ahead of schedule', 'answer'], ['today', 'answer'], ['Friday', 'trap']],
            marksJa: [['ahead of schedule', 'answer'], ['today instead of Friday', 'answer'], ['Friday', 'trap']],
          },
          {
            num: 72,
            prompt: 'What problem does the speaker mention?',
            answer: '(C) The main entrance is closed',
            reason: {
              en: 'The pivot word However introduces the exact obstacle: main street entrance is closed.',
              ja: '逆接の However 直後に問題点 main street entrance is closed がそのまま述べられます。',
            },
            marksEn: [['However', 'cue'], ['main street entrance is closed', 'answer']],
            marksJa: [['However', 'cue'], ['main street entrance is closed', 'answer']],
          },
          {
            num: 73,
            prompt: 'What should Ms. Sato do when she arrives?',
            answer: '(B) Phone extension 204',
            reason: {
              en: 'The closing line states the action directly: call at extension 204.',
              ja: '結びの1文 call at extension 204 がそのまま次の行動の正解になります。',
            },
            marksEn: [['call at extension 204', 'answer']],
            marksJa: [['call at extension 204', 'answer']],
          },
        ],
      },
      {
        kind: 'handoff',
        id: 'l05-handoff',
        kicker: { en: 'Listening complete', ja: 'リスニング全パート完了' },
        title: { en: 'You have the full Listening map', ja: 'リスニング全4パートの地図が揃いました' },
        body: {
          en: 'Practice a Part 4 set now, or continue on to Reading to master the 75-minute clock and Parts 5-7.',
          ja: 'Part 4 演習に取り組むか、リーディングへ進んで75分の時間配分と Part 5-7 を確認しましょう。',
        },
        practicePart: 4,
      },
    ],
  },
]
