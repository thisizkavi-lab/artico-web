// Curated bilingual Reading modules organized by Part (About Reading + Parts 5-7).
// Displayed as calm scrollable cards by default, with Focus Mode theater on demand.

import type { ToeicPartModule } from '../types/toeic'

export const TOEIC_READING_MODULES: readonly ToeicPartModule[] = [
  {
    id: 'r-about',
    section: 'reading',
    part: 0,
    partTag: { en: 'About', ja: '基本' },
    title: {
      en: 'About Reading',
      ja: 'リーディングの基本',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'r01-clock',
        kicker: { en: 'The 75-minute budget', ja: '75分の時間戦略' },
        title: { en: 'Protect 55 minutes for Part 7', ja: 'Part 7 に「55分」を残すのが鉄則' },
        lead: {
          en: 'Reading starts the second Listening ends, with no voice announcing part transitions. More than half the questions (54 of 100) wait in Part 7.',
          ja: 'リスニング終了と同時に75分が始まり、途中で時間の合図は出ません。過半数の54問が最後の Part 7 に集中しています。',
        },
        figure: 'reading-clock-75',
        points: [
          {
            index: '01',
            title: { en: 'Finish Parts 5 and 6 in ~20 minutes total', ja: 'Part 5 + 6 を合計20分以内で駆け抜ける' },
            body: {
              en: 'Spending 30 minutes on Parts 5 and 6 forces rushed guessing on the final triple passages (Q185-200).',
              ja: 'Part 5-6 で30分使うと、最後のトリプル文書(Q185-200)が時間切れになります。',
            },
          },
          {
            index: '02',
            title: { en: 'Read in English word order, never translate backwards', ja: '左から右へ語順のまま読む（返り読みしない）' },
            body: {
              en: 'Grab [Subject -> Verb -> Object] linearly and hunt only for the specific detail each question asks.',
              ja: 'きれいな日本語訳は不要です。主語・動詞・目的語を頭から追い、設問の根拠だけを抜き出します。',
            },
          },
          {
            index: '03',
            title: { en: 'No underlining in the booklet; fill every bubble', ja: '書き込み厳禁・残り1分で未解答をすべて埋める' },
            body: {
              en: 'Rest your pencil tip beside a margin line when cross-checking two passages, and fill any leftover rows before time expires.',
              ja: '行の端に鉛筆の先を添えて照合し、誤答の減点がないため終了直前に空欄をゼロにします。',
            },
          },
        ],
        note: {
          label: { en: 'Pacing checkpoint', ja: '腕時計チェック目安' },
          text: {
            en: 'Set simple milestones on your wristwatch: Part 5 done at +10 min, Part 6 done at +20 min, Part 7 Singles done at +48 min, Double/Triple done by +74 min.',
            ja: '試験室では通信機能のない腕時計で「+10分でPart 5終了、+20分でPart 6終了、+48分でシングル終了」を目安にすると焦らず進めます。',
          },
        },
      },
      {
        kind: 'handoff',
        id: 'r01-handoff',
        kicker: { en: 'Next step', ja: '次のステップ' },
        title: { en: 'Speed up Part 5 first', ja: 'まずは Part 5 の時短スキルから' },
        body: {
          en: 'Move to Part 5 to learn the 1-second choice scan and clause skeleton method that solves grammar questions in under 15 seconds.',
          ja: 'Part 5 で、選択肢を1秒見て文法問題を15秒以内に解く「文骨格メソッド」を確認しましょう。',
        },
        nextPart: 5,
        nextPartTitle: { en: 'Part 5 · Incomplete Sentences', ja: 'Part 5 · 短文穴埋め' },
      },
    ],
  },

  {
    id: 'r-part-5',
    section: 'reading',
    part: 5,
    partTag: { en: 'Part 5', ja: 'Part 5' },
    title: {
      en: 'Incomplete Sentences',
      ja: '短文穴埋め',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'r02-scan',
        kicker: { en: 'The 1-second habit', ja: '最初の1秒の習慣' },
        title: { en: 'Look at choices (A-D) BEFORE reading the sentence', ja: '英文を読む前に、まず選択肢 (A-D) を1秒見る' },
        lead: {
          en: 'About half of Part 5 can be solved purely by structure without translating every word, once you recognize what the four choices are testing.',
          ja: 'Part 5 の約半分は、選択肢を見た瞬間に「品詞・動詞形の問題」だと見抜ければ全文を訳さずに10秒で解けます。',
        },
        figure: 'part5-scan-fork',
        points: [
          {
            index: '01',
            title: { en: 'Count the main verb first', ja: 'まず「本動詞がすでにあるか」を見る' },
            body: {
              en: 'One independent clause needs exactly one finite verb. Past-participle modifiers tucked after the subject are NOT the main verb.',
              ja: '1つの文には本動詞が1つ必要です。主語の後ろに挟まる過去分詞句(proposed by ...)を本動詞と勘違いしないことが鍵です。',
            },
          },
          {
            index: '02',
            title: { en: 'Ignore prepositional noise between subject and verb', ja: '主語と動詞の間の修飾句をカッコで括る' },
            body: {
              en: 'Examiners place a singular noun or past time word right before the blank to pull your eye off the true plural subject.',
              ja: '空所直前に単数名詞や過去の語(last month 等)を置いて目をそらすのが定番の罠です。',
            },
          },
        ],
      },
      {
        kind: 'worked-reading',
        id: 'r02-demo-skeleton',
        kicker: { en: 'Worked example · Clause skeleton', ja: '実例 · 長距離の主語と動詞' },
        title: { en: 'Defeat the “two words before the blank” trap', ja: '「空所直前の2語だけ見る罠」を見抜く' },
        speedBadge: { en: 'Solve in ~12s', ja: '目安 12秒' },
        layout: 'part5',
        sentence:
          'The safety revisions proposed by the regional auditing committee last month _____ effect across all plants next Monday.',
        sentenceMarks: [
          ['The safety revisions', 'cue'],
          ['committee', 'trap'],
          ['last month', 'trap'],
          ['next Monday', 'cue'],
        ],
        chunks: [
          { role: 'subject', label: { en: 'Plural subject', ja: '複数主語の核' }, text: 'The safety revisions' },
          { role: 'modifier', label: { en: 'Modifier (skip)', ja: '後置修飾 (カッコ)' }, text: '[proposed by the regional auditing committee last month]' },
          { role: 'blank', label: { en: 'Main verb', ja: '本動詞' }, text: '_____' },
          { role: 'object', label: { en: 'Object + future time', ja: '目的語・未来' }, text: 'effect ... next Monday.' },
        ],
        options: [
          { key: 'A', text: 'taking', trapTag: { en: 'Not a main verb', ja: '本動詞になれない' } },
          { key: 'B', text: 'takes', trapTag: { en: 'Pulled by "committee"', ja: 'committee に引かれた罠' } },
          { key: 'C', text: 'take', correct: true },
          { key: 'D', text: 'took', trapTag: { en: 'Pulled by "last month"', ja: 'last month に引かれた罠' } },
        ],
        answerKey: 'C',
        answerText: 'take',
        reason: {
          en: 'Looking only two words before the blank tricks you into takes (committee) or took (last month). The true subject head is plural safety revisions, and next Monday locks in simple present take.',
          ja: '空所直前の committee や last month だけを見ると takes・took に騙されます。本物の主語は複数 safety revisions、施行日は文末の next Monday なので take が正解です。',
        },
        reasonMarksEn: [
          ['takes', 'trap'],
          ['committee', 'trap'],
          ['took', 'trap'],
          ['last month', 'trap'],
          ['safety revisions', 'cue'],
          ['next Monday', 'cue'],
          ['take', 'answer'],
        ],
        reasonMarksJa: [
          ['committee', 'trap'],
          ['last month', 'trap'],
          ['takes・took', 'trap'],
          ['safety revisions', 'cue'],
          ['next Monday', 'cue'],
          ['take', 'answer'],
        ],
        note: {
          label: { en: 'Japanese L1 note', ja: '日本語との違いメモ' },
          text: {
            en: 'Because Japanese modifiers always come before the noun, English modifiers placed AFTER the noun ("revisions proposed by...") easily disguise themselves as the main verb.',
            ja: '日本語は修飾語が名詞の前に来るため、英語の後置修飾(proposed by ...)を本動詞と錯覚しやすい点だけ意識すると一気に見えるようになります。',
          },
        },
      },
      {
        kind: 'quick-check',
        id: 'r02-check',
        kicker: { en: 'Quick check · Mandative verb', ja: '理解チェック · 提案動詞の原形' },
        title: { en: 'Try a high-scoring Part 5 pattern', ja: '800点帯で差がつく定番文法を試す' },
        prompt: 'The director strongly recommended that every regional branch _____ its safety report before Friday.',
        promptMarks: [['recommended that', 'cue'], ['every regional branch', 'trap']],
        options: [
          {
            key: 'A',
            text: 'submit',
            correct: true,
            feedback: {
              en: 'Correct: After recommend / request / require + that + Subject, formal workplace English uses the bare verb (submit), even with singular subjects.',
              ja: '正解：recommend / request / require + that 節の中では、単数主語でも -s を付けず動詞の原形 submit を使います。',
            },
          },
          {
            key: 'B',
            text: 'submits',
            feedback: {
              en: 'Trap: Normal 3rd-person -s is overridden by the formal mandative pattern after "recommended that".',
              ja: '罠：通常の三単現の -s に見えがちですが、recommended that 節では原形がルールです。',
            },
          },
          {
            key: 'C',
            text: 'submitted',
            feedback: {
              en: 'Trap: Pulled by past tense "recommended", even though the report is still due in the future.',
              ja: '罠：前の recommended に引きずられた過去形トラップ。提出はこれからの行動です。',
            },
          },
          {
            key: 'D',
            text: 'submitting',
            feedback: {
              en: 'Trap: A that-clause requires a verb after its subject, not a participle.',
              ja: '罠：that 節の主語の後ろに分詞単独は置けません。',
            },
          },
        ],
        takeaway: {
          en: 'Memorize the 5 trigger verbs: recommend, suggest, request, require, insist + that + bare verb.',
          ja: 'recommend / suggest / request / require / insist + that + 動詞原形、の5語だけ押さえておけば即答できます。',
        },
      },
      {
        kind: 'format-figure',
        id: 'r03-verb-check',
        kicker: { en: 'Instant decision rule', ja: '3秒判別ルール' },
        title: { en: 'Check whether a verb follows the blank', ja: '空所の後ろに「動詞があるか」だけで即決' },
        lead: {
          en: 'TOEIC tests Preposition vs. Conjunction on almost every form. Never guess by Japanese translation alone because Despite and Although translate the same way.',
          ja: 'Despite と Although は日本語訳がどちらも「〜にもかかわらず」で同じになるため、訳ではなく後ろの形で判別します。',
        },
        figure: 'part5-verb-check',
        points: [
          {
            index: '01',
            title: { en: 'Noun phrase only (no verb) -> Preposition', ja: '後ろが名詞句だけ（動詞なし） -> 前置詞' },
            body: {
              en: 'Despite, during, because of, due to, and prior to all take nouns or -ing phrases.',
              ja: 'Despite / during / because of / due to / prior to は後ろに名詞だけを置きます。',
            },
          },
          {
            index: '02',
            title: { en: 'Subject + Verb -> Conjunction', ja: '後ろに主語 + 動詞 -> 接続詞' },
            body: {
              en: 'Although, even though, while, because, and unless require a clause with a verb.',
              ja: 'Although / while / because / unless は後ろに「主語＋動詞」の節を取ります。',
            },
          },
        ],
      },
      {
        kind: 'worked-reading',
        id: 'r03-demo-despite',
        kicker: { en: 'Worked example 1 · Preposition vs. conjunction', ja: '実例 1 · 前置詞と接続詞' },
        title: { en: 'Eliminate three conjunctions in 5 seconds', ja: '接続詞3つを一瞬で除外する' },
        speedBadge: { en: 'Solve in ~8s', ja: '目安 8秒' },
        layout: 'part5',
        sentence: '_____ the heavy snowfall earlier this morning, all commuter trains departed on schedule.',
        sentenceMarks: [
          ['the heavy snowfall earlier this morning', 'cue'],
          ['departed on schedule', 'answer'],
        ],
        options: [
          { key: 'A', text: 'Although', trapTag: { en: 'Conjunction (needs verb)', ja: '接続詞（動詞が必要）' } },
          { key: 'B', text: 'Despite', correct: true },
          { key: 'C', text: 'Because', trapTag: { en: 'Conjunction (needs verb)', ja: '接続詞（動詞が必要）' } },
          { key: 'D', text: 'Unless', trapTag: { en: 'Conjunction (needs verb)', ja: '接続詞（動詞が必要）' } },
        ],
        answerKey: 'B',
        answerText: 'Despite',
        reason: {
          en: 'The heavy snowfall earlier this morning is a pure noun phrase with zero verbs, immediately ruling out Although, Because, and Unless so Despite is the only grammatical fit.',
          ja: 'the heavy snowfall earlier this morning は動詞のない名詞句。接続詞の Although・Because・Unless は即除外され、前置詞 Despite だけが成立します。',
        },
        reasonMarksEn: [
          ['The heavy snowfall earlier this morning', 'cue'],
          ['Although', 'trap'],
          ['Because', 'trap'],
          ['Unless', 'trap'],
          ['Despite', 'answer'],
        ],
        reasonMarksJa: [
          ['the heavy snowfall earlier this morning', 'cue'],
          ['Although・Because・Unless', 'trap'],
          ['Despite', 'answer'],
        ],
      },
      {
        kind: 'worked-reading',
        id: 'r03-demo-collocation',
        kicker: { en: 'Worked example 2 · Collocation', ja: '実例 2 · ビジネス固定表現' },
        title: { en: 'Check the preposition right after the blank', ja: '空所直後の前置詞 for を決め手にする' },
        speedBadge: { en: 'Solve in ~12s', ja: '目安 12秒' },
        layout: 'part5',
        sentence: 'Customers who purchase a yearly pass are _____ for complimentary entry to all weekend workshops.',
        sentenceMarks: [
          ['are', 'cue'],
          ['for', 'cue'],
          ['complimentary entry', 'answer'],
        ],
        options: [
          { key: 'A', text: 'eligible', correct: true },
          { key: 'B', text: 'capable', trapTag: { en: 'Takes "of", not "for"', ja: 'of と組む' } },
          { key: 'C', text: 'reliable', trapTag: { en: 'Meaning does not fit', ja: '意味が合わない' } },
          { key: 'D', text: 'available', trapTag: { en: 'Takes "to" for people', ja: '人に対しては to' } },
        ],
        answerKey: 'A',
        answerText: 'eligible',
        reason: {
          en: 'Eligible pairs naturally with for (eligible for complimentary entry). Capable requires of, and available takes to when paired with people.',
          ja: '直後の前置詞 for が決定打。eligible for（〜の資格がある）が形・意味ともに合致し、capable (of) や available (to) は語法が合いません。',
        },
        reasonMarksEn: [
          ['Eligible', 'answer'],
          ['for', 'cue'],
          ['Capable', 'trap'],
          ['available', 'trap'],
        ],
        reasonMarksJa: [
          ['for', 'cue'],
          ['eligible for', 'answer'],
          ['capable (of)', 'trap'],
          ['available (to)', 'trap'],
        ],
        note: {
          label: { en: 'High-frequency pairs', ja: '頻出ペアメモ' },
          text: {
            en: 'Keep these four workplace pairs ready on sight: eligible for, comply with, prior to, and subject to.',
            ja: 'eligible for・comply with・prior to・subject to の4つは本番で何度も出る定番の組み合わせです。',
          },
        },
      },
      {
        kind: 'handoff',
        id: 'r03-handoff',
        kicker: { en: 'Part 5 complete', ja: 'Part 5 完了' },
        title: { en: 'Practise Part 5 or move to Part 6', ja: 'Part 5 演習へ進むか、Part 6 へ進みましょう' },
        body: {
          en: 'Drill Part 5 sets now to lock in your speed, or move to Part 6 Text Completion.',
          ja: 'Part 5 演習でスピードを定着させるか、Part 6 の長文穴埋めへ進みましょう。',
        },
        practicePart: 5,
        nextPart: 6,
        nextPartTitle: { en: 'Part 6 · Text Completion', ja: 'Part 6 · 長文穴埋め' },
      },
    ],
  },

  {
    id: 'r-part-6',
    section: 'reading',
    part: 6,
    partTag: { en: 'Part 6', ja: 'Part 6' },
    title: {
      en: 'Text Completion',
      ja: '長文穴埋め',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'r04-bridge',
        kicker: { en: 'How Part 6 works', ja: 'Part 6 の解き方' },
        title: { en: 'Always read the sentence RIGHT AFTER the blank', ja: '空所の「直後の1文」が正解を一発で決める' },
        lead: {
          en: 'Every Part 6 passage has 3 word/phrase blanks plus exactly 1 full-sentence insertion blank. Treating Part 6 like isolated Part 5 lines causes avoidable misses.',
          ja: '4つの文書すべてに「語句3問＋1文まるごと挿入1問」が入っています。直前の文だけに合う選択肢は典型的な罠です。',
        },
        figure: 'part6-bridge',
        points: [
          {
            index: '01',
            title: { en: 'Hunt for forward pronouns after the blank', ja: '直後の文の代名詞・指示語(This / Those / He)を探す' },
            body: {
              en: 'If the next line begins with “Those passes”, the inserted sentence MUST introduce passes or permits for the first time.',
              ja: '直後の文が Those passes で始まるなら、空所内で初めて通行証・許可証を登場させる文だけが正解です。',
            },
          },
          {
            index: '02',
            title: { en: 'Check document timelines across paragraphs', ja: '文書全体の時制・日付の流れを追う' },
            body: {
              en: 'An opening line saying “next week” determines verb tenses two paragraphs later.',
              ja: '冒頭の「来週から」などの日程が、後半の動詞の時制を決めることがあります。',
            },
          },
        ],
      },
      {
        kind: 'worked-reading',
        id: 'r04-demo-insert',
        kicker: { en: 'Worked example · Sentence insertion', ja: '実例 · 一文挿入問題' },
        title: { en: 'Link Level 2 closure to “Those passes”', ja: '直前の閉鎖と直後の Those passes をつなぐ' },
        layout: 'part6',
        doc: {
          tag: 'INTERNAL NOTICE · Q132',
          title: 'West Parking Garage Resurfacing',
          beforeBlank:
            'To keep our staff parking areas safe, Level 2 of the West Garage will be closed from Monday through Wednesday next week while crews repaint the lanes.',
          beforeMarks: [['Level 2 of the West Garage will be closed', 'cue']],
          blankNum: 132,
          afterBlank: 'Those passes can be picked up at the security desk starting Friday at 9:00 A.M.',
          afterMarks: [['Those passes', 'cue']],
        },
        options: [
          { key: 'A', text: 'The parking garage was originally built twenty years ago.', trapTag: { en: 'Unrelated history', ja: '無関係な過去情報' } },
          { key: 'B', text: 'Temporary permits for the East Lot will be issued to affected drivers.', correct: true },
          { key: 'C', text: 'Please remember to lock your bicycle in the basement rack.', trapTag: { en: 'Off-topic (bicycles)', ja: '話題のすり替え' } },
          { key: 'D', text: 'Resurfacing costs will be shared with neighboring offices.', trapTag: { en: 'No "passes" link', ja: 'passes につながらない' } },
        ],
        answerKey: 'B',
        answerText: 'Temporary permits for the East Lot will be issued to affected drivers.',
        reason: {
          en: 'The line right after [132] opens with Those passes. Only (B) introduces Temporary permits while answering the Level 2 closure, eliminating generic background choices (A) and (D).',
          ja: '直後の文が Those passes で始まります。空所内で初めて Temporary permits を登場させ、Level 2 閉鎖ともつながる (B) だけが正解です。',
        },
        reasonMarksEn: [
          ['Those passes', 'cue'],
          ['Temporary permits', 'answer'],
          ['Level 2 closure', 'cue'],
          ['(A)', 'trap'],
          ['(D)', 'trap'],
        ],
        reasonMarksJa: [
          ['Those passes', 'cue'],
          ['Temporary permits', 'answer'],
          ['Level 2 閉鎖', 'cue'],
        ],
      },
      {
        kind: 'handoff',
        id: 'r04-handoff',
        kicker: { en: 'Part 6 complete', ja: 'Part 6 完了' },
        title: { en: 'Practise Part 6 or enter Part 7', ja: 'Part 6 演習か、勝負の Part 7 へ進みましょう' },
        body: {
          en: 'Try a Part 6 text completion set now, or move into Part 7 Reading Comprehension where over half of Reading points live.',
          ja: 'Part 6 演習を1セット試すか、リーディングの勝負所である Part 7 読解問題へ進みましょう。',
        },
        practicePart: 6,
        nextPart: 7,
        nextPartTitle: { en: 'Part 7 · Reading Comprehension', ja: 'Part 7 · 読解問題' },
      },
    ],
  },

  {
    id: 'r-part-7',
    section: 'reading',
    part: 7,
    partTag: { en: 'Part 7', ja: 'Part 7' },
    title: {
      en: 'Reading Comprehension',
      ja: '読解問題',
    },
    cards: [
      {
        kind: 'format-figure',
        id: 'r05-para',
        kicker: { en: 'The golden rule of Part 7', ja: 'Part 7 の黄金ルール' },
        title: { en: 'Right answers paraphrase; wrong answers copy words', ja: '正解は「言い換え」、誤答は「本文の単語コピー」' },
        lead: {
          en: 'Single passages cover emails, notices, web pages, articles, and text-message chains. Questions follow the text order, and correct answers rephrase the evidence.',
          ja: 'メール・通知・チャット・記事など幅広い文書が出ます。設問はおおむね本文の順に並び、正解は別の言葉へ言い換えられます。',
        },
        figure: 'part7-paraphrase',
        points: [
          {
            index: '01',
            title: { en: 'Chat intent: ALWAYS read 1-2 messages ABOVE the quote', ja: 'チャット意図問題：引用行の「1〜2個上」を読む' },
            body: {
              en: 'A short reply like “I’m already by the print shop” only makes sense as an answer to the request sent right before it.',
              ja: '短い返信は単独では意味が決まりません。直前の依頼や質問への応答として解釈します。',
            },
          },
          {
            index: '02',
            title: { en: 'Sentence placement [1]-[4]: look for “this”, “also”, or “however”', ja: '文の位置 [1]-[4]：指示語や追加・逆接の語を見る' },
            body: {
              en: 'Read the given sentence carefully first: a single word like “This fee” or “In addition” locks down which slot fits.',
              ja: '挿入すべき1文の冒頭（This / In addition / However など）が、直前に必要な話題を教えてくれます。',
            },
          },
        ],
      },
      {
        kind: 'worked-reading',
        id: 'r05-demo-chat',
        kicker: { en: 'Worked example 1 · Text-chain intent', ja: '実例 1 · チャットの意図問題' },
        title: { en: 'Decode a short workplace chat reply', ja: '職場の短いチャット返信の意図を読む' },
        layout: 'part7-chat',
        chat: [
          { who: 'Maya Lin', time: '10:12 A.M.', text: 'Hi everyone, the caterer just confirmed lunch delivery for 12:15.' },
          {
            who: 'David Cho',
            time: '10:14 A.M.',
            text: 'Great! Could someone grab the extra printed menus from Maple Copy before noon?',
            marks: [['grab the extra printed menus from Maple Copy', 'cue']],
          },
          {
            who: 'Kenji Sato',
            time: '10:15 A.M.',
            text: 'I’m already by the print shop.',
            marks: [['I’m already by the print shop.', 'answer']],
            highlight: true,
          },
        ],
        questionStem: 'Q153. At 10:15 A.M., what does Mr. Sato most likely mean when he writes, “I’m already by the print shop”?',
        answerKey: 'B',
        answerText: 'He can pick up the printed menus now.',
        reason: {
          en: 'Read one message up: David asked who can grab the extra printed menus from Maple Copy. Replying “I’m already by the print shop” is Kenji volunteering to pick them up.',
          ja: '直前のメッセージで David が「誰か印刷所からメニューを取ってこれる？」と尋ねています。したがって「もう印刷所の近くにいます」は自分が引き受ける合図です。',
        },
        reasonMarksEn: [['grab the extra printed menus', 'cue'], ['I’m already by the print shop', 'answer']],
        reasonMarksJa: [['誰か印刷所からメニューを取ってこれる？', 'cue'], ['自分が引き受ける合図', 'answer']],
      },
      {
        kind: 'worked-reading',
        id: 'r05-demo-placement',
        kicker: { en: 'Worked example 2 · Sentence placement', ja: '実例 2 · 文の挿入位置 [1]-[4]' },
        title: { en: 'Follow “This upgrade” to the exact slot', ja: '指示語 This upgrade で挿入位置を特定する' },
        layout: 'part7-placement',
        doc: {
          tag: 'PRESS RELEASE · Q164',
          title: 'Harbor Ferry Terminal Improvements',
          placementSentence: 'This upgrade will cut average boarding wait times by nearly forty percent during peak commuter hours.',
          placementParagraph: [
            { text: 'Next month, Harbor Transit will open three renovated passenger docks along the north pier. ' },
            { slot: 1 },
            { text: ' Each gate will now feature automated mobile-ticket scanners instead of manual paper checks. ', marks: [['automated mobile-ticket scanners', 'cue']] },
            { slot: 2, correctSlot: true },
            { text: ' Ferry fares and weekday departure schedules will remain unchanged throughout the spring. ' },
            { slot: 3 },
            { text: ' Travelers can view live dock assignments on the Harbor Transit app. ' },
            { slot: 4 },
          ],
        },
        questionStem: 'Q164. In which of the positions marked [1], [2], [3], and [4] does the sentence best belong?',
        answerKey: 'B',
        answerText: '[2]',
        reason: {
          en: 'The sentence begins with This upgrade and talks about faster boarding. Slot [2] sits directly after automated mobile-ticket scanners (the upgrade) and before the topic shifts to fares.',
          ja: '挿入文は This upgrade（この改良）で始まり搭乗時間の短縮を述べています。自動改札スキャナー導入の直後かつ運賃の話題に変わる直前の [2] だけが自然につながります。',
        },
        reasonMarksEn: [['This upgrade', 'cue'], ['automated mobile-ticket scanners', 'cue'], ['[2]', 'answer']],
        reasonMarksJa: [['This upgrade', 'cue'], ['自動改札スキャナー導入', 'cue'], ['[2]', 'answer']],
      },
      {
        kind: 'format-figure',
        id: 'r06-cross',
        kicker: { en: 'How multi-passages work', ja: '複数文書の構造' },
        title: { en: 'One clue in Doc 1, the trigger in Doc 2', ja: '条件は文書1、適用日は文書2に置かれる' },
        lead: {
          en: 'The final 25 questions (Q176-200) pair 2 or 3 related items such as a rate table, an order email, and a policy update. At least 1-2 questions per set require linking two documents.',
          ja: '最後の25問(Q176-200)は料金表・注文メール・改定通知などの2〜3文書セットです。各セットに必ず複数文書を横断する設問が1〜2問含まれます。',
        },
        figure: 'part7-cross-doc',
        points: [
          {
            index: '01',
            title: { en: 'Always check the email Date header', ja: 'メールの日付欄(Date)を最初に見る' },
            body: {
              en: 'Fee tables and deadlines depend on WHEN an email was sent, not when the event happens.',
              ja: '早割・通常・当日料金のどれが適用されるかは、イベント日ではなくメールの送信日で決まることが非常に多いです。',
            },
          },
          {
            index: '02',
            title: { en: 'Watch for footnotes and fine print', ja: '表の下の注釈(*印)と例外条件を見落とさない' },
            body: {
              en: 'A one-line note such as “$30 discount for nonprofit members” or “excluding express shipping” often decides Q5.',
              ja: '表の下の小さな注釈や割引条件が、セット最後の難問の決め手になります。',
            },
          },
        ],
      },
      {
        kind: 'worked-reading',
        id: 'r06-demo-double',
        kicker: { en: 'Worked example · Double passage', ja: '実例 · ダブル文書の料金照合' },
        title: { en: 'Combine a rate table with an email date', ja: '料金表とメール送信日・割引条件を合算する' },
        layout: 'part7-double',
        doubleDocs: {
          tableTitle: 'ANNUAL DESIGN SUMMIT · REGISTRATION RATES',
          tableHeaders: ['Tier', 'Fee per person'],
          tableRows: [
            ['Early Bird (by May 10)', '$180'],
            ['Standard (May 11-25)', '$240'],
            ['On-site (May 26+)', '$290'],
          ],
          emailTag: 'E-MAIL · Sent May 18',
          emailTitle: 'Subject: Registration for two staff members',
          emailBody:
            'Hi Nora, I am submitting registration today for myself and Elena Ruiz. Because our organization holds a partner membership, please apply the $30 total partner credit to our invoice.',
          emailMarks: [
            ['May 18', 'cue'],
            ['myself and Elena Ruiz', 'cue'],
            ['$30 total partner credit', 'answer'],
          ],
        },
        questionStem: 'Q184. How much will the sender’s organization pay in total?',
        options: [
          { key: 'A', text: '$330', trapTag: { en: 'Used Early Bird ($180)', ja: '早割 $180 を使った罠' } },
          { key: 'B', text: '$450', correct: true },
          { key: 'C', text: '$480', trapTag: { en: 'Forgot the $30 credit', ja: '$30 割引を忘れた罠' } },
          { key: 'D', text: '$550', trapTag: { en: 'Used On-site ($290)', ja: '当日料金 $290 の罠' } },
        ],
        answerKey: 'B',
        answerText: '$450',
        reason: {
          en: 'Email date May 18 falls in Standard ($240). Two attendees cost $480, minus the $30 total partner credit = $450. Both $480 (forgot discount) and $330 (wrong tier) are classic distractors.',
          ja: '送信日 May 18 は Standard ($240) の期間。2名分で $480、そこから $30 total partner credit を引いて $450 が正解。割引忘れの $480 や期間違いの $330 が定番の誤答です。',
        },
        reasonMarksEn: [
          ['May 18', 'cue'],
          ['$240', 'cue'],
          ['$30 total partner credit', 'cue'],
          ['$450', 'answer'],
          ['$480', 'trap'],
          ['$330', 'trap'],
        ],
        reasonMarksJa: [
          ['May 18', 'cue'],
          ['Standard ($240)', 'cue'],
          ['$30 total partner credit', 'cue'],
          ['$450', 'answer'],
          ['$480', 'trap'],
          ['$330', 'trap'],
        ],
      },
      {
        kind: 'handoff',
        id: 'r06-handoff',
        kicker: { en: 'Reading complete', ja: 'リーディング全パート完了' },
        title: { en: 'You are ready for Practice & full Mock pacing', ja: 'リーディング全パート完了：演習と模試へ進めます' },
        body: {
          en: 'Work through Part 7 Practice sets or test your 75-minute rhythm on a full Mock Exam.',
          ja: 'Part 7 演習で実践するか、模擬試験で75分の本番ペースを試しましょう。',
        },
        practicePart: 7,
      },
    ],
  },
]
