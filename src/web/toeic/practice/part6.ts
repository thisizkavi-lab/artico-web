// Practice Part 6: Text Completion (9 sets x 2 passages x 4 blanks = 72 Qs).
// Covers all 9 ETS Part 6 genres (>= 2 groups each) and all 6 Part 6 patterns,
// with exact 1 bidirectional full-sentence insertion per passage (4 opening, 9 middle, 5 closing).

import type { ToeicPracticeTask } from '../types/toeic.ts'

export const PART6_PRACTICE_TASKS: ToeicPracticeTask[] = [
  // =========================================================================
  // WAVE 1 (Sets 1-3): Clean Context Bridges & Core Tense / Lexical Flow
  // =========================================================================
  {
    id: 'prac-p6-set1',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '600-800',
    targetSeconds: 240,
    title: 'Customer Loyalty & Account Portal Updates',
    jaTitle: '顧客ロイヤルティと口座ポータル案内',
    summary: 'Two business e-mails (8 blanks total) covering rewards migration, multi-currency transfers, tense alignment, and middle-paragraph sentence insertion.',
    jaSummary: 'ポイント制度移行と法人外貨送金ポータル刷新の2通のメール（全8問）。比較構文・発信日ベースの時制判定・中盤の一文挿入を練習します。',
    remedialLessonId: 'r6-bidirectional-insertion',
    groups: [
      {
        id: 'prac-p6-set1-g1',
        range: [131, 134],
        doc: {
          genre: 'email',
          tabLabel: 'E-mail',
          title: 'Important Changes to Your Cedar Rewards Points',
          meta: [
            ['From', 'Cedar Roasters Member Services'],
            ['To', 'Valued Rewards Member'],
            ['Date', 'August 18'],
            ['Subject', 'Important Changes to Your Cedar Rewards Points'],
          ],
          paragraphs: [
            [
              'Thank you for being a loyal Cedar Roasters member over the past year. On September 1, we will launch an upgraded mobile rewards platform that makes redeeming points ',
              { blank: 131 },
              ' than ever before.',
            ],
            [
              {
                cohesion: true,
                text: 'Under the updated program, customers will earn three points for every dollar spent on whole-bean coffee and brewing accessories.',
              },
              ' ',
              { blank: 132 },
              ' ',
              {
                cohesion: true,
                text: 'Once transferred, those balances will remain valid for a full eighteen months with no minimum purchase required.',
              },
            ],
            [
              'To celebrate the launch, all members who sign in to the revised app before September 15 will ',
              { blank: 133 },
              ' a complimentary 250-gram bag of our autumn house blend.',
            ],
            [
              'If you have any questions about your account migration, please ',
              { blank: 134 },
              ' our support specialists via the in-app chat feature.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set1-b131',
            number: 131,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Comparative Adjective Object Complement',
            jaSkillTag: 'make + O + 比較級形容詞の構文',
            errorTag: 'Comparative Adjective Syntax',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: 'The structure "makes redeeming points ___ than ever before" pairs the object complement slot of "make" with the comparative marker "than", requiring the comparative adjective "simpler".',
            jaCohesionNote: 'make + O + C の補語位置に後ろの than が続くため、比較級形容詞 simpler が確定します。',
            cohesionNoteMarks: [
              ['"makes redeeming points ___ than ever before"', 'cue'],
              ['"simpler"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['make + O + C', 'cue'],
              ['than', 'cue'],
              ['比較級形容詞 simpler', 'answer'],
            ],
            l1Trap: 'Japanese learners sometimes pick an adverb ("simply") after "makes redeeming points", forgetting that "make + O + C" takes an adjective complement.',
            jaL1Trap: '「より簡単に使えるようにする」という意味から副詞 simply を選びやすいですが、make O C の C には形容詞の比較級 simpler を置きます。',
            l1TrapMarks: [
              ['"simply"', 'trap'],
              ['"make + O + C"', 'cue'],
            ],
            jaL1TrapMarks: [
              ['副詞 simply', 'trap'],
              ['make O C', 'cue'],
              ['形容詞の比較級 simpler', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'simple',
                trapTag: 'Base Adjective Trap',
                jaTrapTag: '原級の誤用',
                explain: 'Wrong: Base adjective "simple" cannot pair with the comparative conjunction "than" immediately after the blank.',
                jaExplain: '誤り: 直後に比較の than があるため、形容詞の原級 simple は文法的に合いません。',
                explainMarks: [
                  ['Base adjective "simple"', 'trap'],
                  ['"than"', 'cue'],
                ],
                jaExplainMarks: [
                  ['than', 'cue'],
                  ['原級 simple', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'simply',
                trapTag: 'Adverb Complement Trap',
                jaTrapTag: '副詞補語の罠',
                explain: 'Wrong: Adverb "simply" cannot fill the object-complement slot after "makes redeeming points".',
                jaExplain: '誤り: 副詞 simply は make + 目的語 + 補語 の補語位置に入れません。',
                explainMarks: [
                  ['Adverb "simply"', 'trap'],
                  ['object-complement slot', 'cue'],
                ],
                jaExplainMarks: [
                  ['副詞 simply', 'trap'],
                  ['make + 目的語 + 補語', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'simpler',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Comparative adjective "simpler" completes "makes redeeming points simpler than ever before".',
                jaExplain: '正解: 比較級形容詞 simpler が make O C 構文と後ろの than の両方に一致します。',
                explainMarks: [
                  ['Comparative adjective "simpler"', 'answer'],
                  ['"makes redeeming points simpler than ever before"', 'cue'],
                ],
                jaExplainMarks: [
                  ['比較級形容詞 simpler', 'answer'],
                  ['make O C', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'simplify',
                trapTag: 'Verb Form Trap',
                jaTrapTag: '動詞の誤用',
                explain: 'Wrong: Bare verb "simplify" cannot follow "makes redeeming points" before "than".',
                jaExplain: '誤り: 動詞の原形 simplify は目的語 redeeming points の後ろの比較補語位置に置けません。',
                explainMarks: [
                  ['Bare verb "simplify"', 'trap'],
                ],
                jaExplainMarks: [
                  ['動詞の原形 simplify', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set1-b132',
            number: 132,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Sentence Insertion',
            jaSkillTag: '前後文脈で解く一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Forward Bridge = "Once transferred, those balances will remain valid..." requires a preceding sentence introducing both existing point balances and their automatic transfer.',
            jaCohesionNote: '直後文の "Once transferred, those balances..." を成立させるには、直前に「既存ポイント残高の移行」を導入する文が必要で、B のみが一致します。',
            cohesionNoteMarks: [
              ['"Once transferred, those balances will remain valid..."', 'cue'],
              ['existing point balances and their automatic transfer', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['Once transferred, those balances', 'cue'],
              ['既存ポイント残高の移行', 'answer'],
              ['B', 'answer'],
            ],
            l1Trap: 'Never stop after reading only the sentence before the blank; the demonstrative phrase "those balances" right after the blank locks down the exact antecedent.',
            jaL1Trap: '空所の直前だけ読んで判断すると話題の合う他選択肢に迷いますが、直後文の "Once transferred, those balances" が先行詞を一意に絞り込みます。',
            l1TrapMarks: [
              ['"those balances"', 'cue'],
            ],
            jaL1TrapMarks: [
              ['Once transferred, those balances', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'Our regional flagship cafes will also extend weekend evening hours starting later this month.',
                trapTag: 'Off-Topic Detail Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Store operating hours provide no antecedent for "Once transferred, those balances" in the next sentence.',
                jaExplain: '誤り: 店舗営業時間延長の話では、直後文の Once transferred / those balances に繋がりません。',
                explainMarks: [
                  ['Store operating hours', 'trap'],
                  ['"Once transferred, those balances"', 'cue'],
                ],
                jaExplainMarks: [
                  ['店舗営業時間延長', 'trap'],
                  ['Once transferred / those balances', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Any unused points from your current account will automatically transfer to the new system on launch day.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Introduces both "unused points" (antecedent for "those balances") and "automatically transfer" (antecedent for "Once transferred").',
                jaExplain: '正解: unused points が直後の those balances を、automatically transfer が Once transferred を受ける完璧な橋渡しです。',
                explainMarks: [
                  ['"unused points"', 'answer'],
                  ['"those balances"', 'cue'],
                  ['"automatically transfer"', 'answer'],
                ],
                jaExplainMarks: [
                  ['unused points', 'answer'],
                  ['those balances', 'cue'],
                  ['automatically transfer', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'Seasonal barista training workshops are currently open to applicants across every metropolitan store location.',
                trapTag: 'Unrelated Hiring Trap',
                jaTrapTag: '別話題（採用・研修）',
                explain: 'Wrong: Barista training workshops are unrelated to customer point transfers and leave "those balances" unexplained.',
                jaExplain: '誤り: スタッフ研修の話は顧客ポイント移行と無関係で、直後の指示語が宙に浮きます。',
                explainMarks: [
                  ['Barista training workshops', 'trap'],
                  ['"those balances"', 'cue'],
                ],
                jaExplainMarks: [
                  ['スタッフ研修', 'trap'],
                  ['指示語', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'However, the updated mobile rewards application has not yet been reviewed by software engineers.',
                trapTag: 'Passage Contradiction Trap',
                jaTrapTag: '本文内容との矛盾',
                explain: 'Wrong: Claims the app is unreviewed, contradicting the September 1 launch announced in Paragraph 1.',
                jaExplain: '誤り: 第1段落の「9月1日公開予定」と矛盾し、直後のポイント移行の話にも繋がりません。',
                explainMarks: [
                  ['contradicting the September 1 launch', 'trap'],
                ],
                jaExplainMarks: [
                  ['9月1日公開予定', 'cue'],
                  ['矛盾', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set1-b133',
            number: 133,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Subject-Role Collocation Verb',
            jaSkillTag: '主語(会員)に合う特典受領動詞',
            errorTag: 'Role-Direction Verb Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'A',
            cohesionNote: 'The subject is "all members who sign in", and the object is "a complimentary 250-gram bag" -> members "receive" a promotional gift.',
            jaCohesionNote: '主語はログインした会員(all members)、目的語は無料プレゼント(complimentary bag)なので、受け取る意味の receive が正解です。',
            cohesionNoteMarks: [
              ['"all members who sign in"', 'cue'],
              ['"a complimentary 250-gram bag"', 'cue'],
              ['"receive"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['all members', 'cue'],
              ['complimentary bag', 'cue'],
              ['receive', 'answer'],
            ],
            l1Trap: 'Notice who performs the verb: the company delivers or charges, whereas members receive a complimentary item.',
            jaL1Trap: '主語が「会員」か「企業」かで動詞の向きが逆転します。会員が無料特典を得る文脈では deliver ではなく receive を選びます。',
            l1TrapMarks: [
              ['members receive', 'answer'],
            ],
            jaL1TrapMarks: [
              ['deliver', 'trap'],
              ['receive', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'receive',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Members signing into the revised app will "receive" a complimentary bag of coffee.',
                jaExplain: '正解: 会員が無料のコーヒー豆を「受け取る(receive)」という自然なコロケーションです。',
                explainMarks: [
                  ['"receive"', 'answer'],
                  ['complimentary bag of coffee', 'cue'],
                ],
                jaExplainMarks: [
                  ['受け取る(receive)', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'deliver',
                trapTag: 'Agent Direction Reversal',
                jaTrapTag: '行為の向き逆転',
                explain: 'Wrong: The company delivers goods, whereas customers receive them.',
                jaExplain: '誤り: 配達する(deliver)のは店舗側であり、主語である会員の行為と向きが逆です。',
                explainMarks: [
                  ['company delivers', 'trap'],
                ],
                jaExplainMarks: [
                  ['向きが逆', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'manufacture',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合',
                explain: 'Wrong: Coffee loyalty members do not manufacture bags of house blend.',
                jaExplain: '誤り: 会員がコーヒー豆を「製造する」という意味になり文脈に合いません。',
                explainMarks: [
                  ['do not manufacture', 'trap'],
                ],
                jaExplainMarks: [
                  ['製造する', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'charge',
                trapTag: 'Context Polarity Trap',
                jaTrapTag: '文脈矛盾（有料化）',
                explain: 'Wrong: "charge" contradicts "complimentary" (free of charge) and clashes with the subject "members".',
                jaExplain: '誤り: 直後の complimentary（無料）と意味が矛盾し、請求する主語としても不自然です。',
                explainMarks: [
                  ['contradicts "complimentary"', 'trap'],
                ],
                jaExplainMarks: [
                  ['complimentary', 'cue'],
                  ['矛盾', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set1-b134',
            number: 134,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Transitive Support Verb Selection',
            jaSkillTag: '前置詞なしで目的語を取る他動詞',
            errorTag: 'Intransitive Preposition Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Directly before the noun phrase "our support specialists" (no preposition "to"), only the transitive verb "contact" fits grammatically and semantically.',
            jaCohesionNote: '空所の直後が前置詞なしの our support specialists であるため、直接目的語を取れる他動詞 contact が正解です。',
            cohesionNoteMarks: [
              ['"our support specialists"', 'cue'],
              ['no preposition "to"', 'cue'],
              ['"contact"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['前置詞なしの our support specialists', 'cue'],
              ['他動詞 contact', 'answer'],
            ],
            l1Trap: 'Japanese "〜に連絡する/返信する" makes "reply" look right, but "reply" and "listen" are intransitive and require "to" before a person.',
            jaL1Trap: '日本語の「サポートに返信する」感覚で reply を選びたくなりますが、reply や listen は自動詞のため直後に人(our support specialists)を直接置けません。',
            l1TrapMarks: [
              ['"reply"', 'trap'],
              ['require "to"', 'cue'],
            ],
            jaL1TrapMarks: [
              ['reply', 'trap'],
              ['自動詞', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'reply',
                trapTag: 'Intransitive Verb Trap',
                jaTrapTag: '自動詞（to必須）の罠',
                explain: 'Wrong: "reply" is intransitive and requires "to" before "our support specialists".',
                jaExplain: '誤り: reply は自動詞のため、後ろに前置詞 to がないと目的語を取れません。',
                explainMarks: [
                  ['intransitive', 'trap'],
                  ['requires "to"', 'cue'],
                ],
                jaExplainMarks: [
                  ['自動詞', 'trap'],
                  ['前置詞 to', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'listen',
                trapTag: 'Intransitive Verb Trap',
                jaTrapTag: '自動詞（to必須）の罠',
                explain: 'Wrong: "listen" requires "to" and does not fit asking support questions via chat.',
                jaExplain: '誤り: listen も前置詞 to が必要で、チャットで質問する文脈にも合いません。',
                explainMarks: [
                  ['requires "to"', 'trap'],
                ],
                jaExplainMarks: [
                  ['前置詞 to', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'arrive',
                trapTag: 'Intransitive & Semantic Trap',
                jaTrapTag: '自動詞・意味不整合',
                explain: 'Wrong: "arrive" is intransitive ("arrive at") and makes no sense before "our support specialists".',
                jaExplain: '誤り: arrive は自動詞であり意味的にもサポート担当者に対して使えません。',
                explainMarks: [
                  ['intransitive', 'trap'],
                ],
                jaExplainMarks: [
                  ['自動詞', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'contact',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Standard transitive business verb taking "our support specialists" directly.',
                jaExplain: '正解: 前置詞なしで直接「サポート担当者」を目的語に取れる他動詞 contact です。',
                explainMarks: [
                  ['transitive business verb', 'answer'],
                  ['"our support specialists"', 'cue'],
                ],
                jaExplainMarks: [
                  ['他動詞 contact', 'answer'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set1-g2',
        range: [135, 138],
        doc: {
          genre: 'email',
          tabLabel: 'E-mail',
          title: 'Upcoming Upgrade to the Clearstream Multi-Currency Wire Settlement Portal',
          meta: [
            ['From', 'Client Operations Division, Clearstream Business Banking'],
            ['To', 'Commercial Treasury & Accounts Payable Subscribers'],
            ['Date', 'August 10'],
            ['Notice ID', 'CBB-8402'],
          ],
          paragraphs: [
            ['Dear Valued Client,'],
            [
              'To deliver faster international settlement and real-time exchange-rate tracking, Clearstream Business Banking ',
              { blank: 135 },
              ' all commercial treasury accounts to our upgraded Wire Settlement Portal on September 1. Once the migration goes live, cross-border transfers in fourteen major currencies will clear within two business hours instead of the previous one-day processing cycle.',
            ],
            [
              'Our systems engineers have scheduled the backend cutover for Sunday, August 31, between 1:00 A.M. and 4:00 A.M., ensuring minimal ',
              { blank: 136 },
              ' to scheduled vendor disbursements and recurring payroll batches. All saved beneficiary profiles and dual-approval workflows will transfer automatically.',
            ],
            [
              {
                cohesion: true,
                text: 'Commercial account holders who execute more than fifty overseas transfers per month will automatically be paired with a dedicated treasury liaison.',
              },
              ' ',
              { blank: 137 },
              ' ',
              {
                cohesion: true,
                text: 'During the session, clients can also configure custom signing limits for regional branch controllers.',
              },
            ],
            [
              'Standard telephone assistance will continue operating Monday through Friday from 7:00 A.M. to 8:00 P.M. ',
              { blank: 138 },
              ', our encrypted live-chat desk will expand to include Saturday coverage from 9:00 A.M. to 3:00 P.M. throughout September to assist finance teams with first-month filings.',
            ],
            ['Sincerely, Client Operations Division, Clearstream Business Banking'],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set1-b135',
            number: 135,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Header-Date Future Tense Anchor',
            jaSkillTag: '発信日ヘッダーと予定日による未来時制判定',
            errorTag: 'Header-Date Tense Mismatch',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Compare the e-mail Date ("August 10") with the rollout date ("on September 1") and the next sentence ("Once the migration goes live, ... will clear"): the migration is upcoming, requiring "will transition".',
            jaCohesionNote: 'ヘッダーの発信日(August 10)と実施日(September 1)、さらに次文の will clear から、移行が未来の予定であると分かり、will transition が確定します。',
            cohesionNoteMarks: [
              ['"August 10"', 'cue'],
              ['"on September 1"', 'cue'],
              ['"will transition"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['August 10', 'cue'],
              ['September 1', 'cue'],
              ['will transition', 'answer'],
            ],
            l1Trap: 'Always compare the Date header against dates inside Paragraph 1; choosing past tense ignores that August 10 precedes September 1.',
            jaL1Trap: '本文だけ読むと過去の発表文に見えがちですが、Part 6 では必ずヘッダー日付(August 10)と本文日付(September 1)の前後関係を確認します。',
            l1TrapMarks: [
              ['Date header', 'cue'],
              ['August 10 precedes September 1', 'cue'],
            ],
            jaL1TrapMarks: [
              ['ヘッダー日付(August 10)', 'cue'],
              ['本文日付(September 1)', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'transitioned',
                trapTag: 'Past Tense Mismatch',
                jaTrapTag: '過去時制の罠',
                explain: 'Wrong: Past simple contradicts the August 10 notice date announcing a September 1 launch.',
                jaExplain: '誤り: 8月10日発信で9月1日の移行を予告しているため、過去形は時制矛盾です。',
                explainMarks: [
                  ['Past simple', 'trap'],
                  ['August 10', 'cue'],
                ],
                jaExplainMarks: [
                  ['8月10日発信', 'cue'],
                  ['過去形', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'will transition',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Future tense matches the September 1 schedule relative to August 10 and aligns with "will clear" in Sentence 2.',
                jaExplain: '正解: 8月10日時点から見た9月1日の予定と次文の will clear に一致する未来形です。',
                explainMarks: [
                  ['Future tense', 'answer'],
                  ['September 1', 'cue'],
                ],
                jaExplainMarks: [
                  ['will clear', 'cue'],
                  ['未来形', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'has transitioned',
                trapTag: 'Present Perfect Future Trap',
                jaTrapTag: '現在完了と未来日付の衝突',
                explain: 'Wrong: Present perfect cannot pair with a future calendar date ("on September 1").',
                jaExplain: '誤り: 現在完了は未来の特定日付 on September 1 とは共起できません。',
                explainMarks: [
                  ['Present perfect', 'trap'],
                  ['"on September 1"', 'cue'],
                ],
                jaExplainMarks: [
                  ['現在完了', 'trap'],
                  ['on September 1', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'transitioning',
                trapTag: 'Missing Finite Verb',
                jaTrapTag: '述語動詞欠落',
                explain: 'Wrong: Standalone "-ing" participle leaves the main clause without a finite verb.',
                jaExplain: '誤り: 現在分詞単独では主語に対する本動詞がなくなってしまいます。',
                explainMarks: [
                  ['"-ing" participle', 'trap'],
                  ['without a finite verb', 'cue'],
                ],
                jaExplainMarks: [
                  ['現在分詞単独', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set1-b136',
            number: 136,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Derivational Noun Collocation',
            jaSkillTag: '形容詞 minimal の後ろの名詞派生語',
            errorTag: 'Adjective-Noun Word Form Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Adjective "minimal" requires a head noun before "to scheduled vendor disbursements"; "minimal disruption to" is the standard system-cutover collocation.',
            jaCohesionNote: '形容詞 minimal の後ろに目的語の中心となる名詞が必要で、定型表現 minimal disruption to を作る disruption が正解です。',
            cohesionNoteMarks: [
              ['Adjective "minimal"', 'cue'],
              ['"minimal disruption to"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['形容詞 minimal', 'cue'],
              ['disruption', 'answer'],
            ],
            l1Trap: 'Seeing "to" after the blank can tempt you to pick an adjective or verb, but "to" is a preposition linking "disruption" to "vendor disbursements".',
            jaL1Trap: '直後の to を見て動詞原形 disrupt や形容詞 disruptive に迷いやすいですが、この to は名詞 disruption と相性の良い前置詞です。',
            l1TrapMarks: [
              ['preposition', 'cue'],
              ['"disruption"', 'answer'],
            ],
            jaL1TrapMarks: [
              ['動詞原形 disrupt', 'trap'],
              ['前置詞', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'disrupt',
                trapTag: 'Verb Form Trap',
                jaTrapTag: '動詞の誤用',
                explain: 'Wrong: Base verb "disrupt" cannot function as the noun object modified by "minimal".',
                jaExplain: '誤り: 動詞原形 disrupt は形容詞 minimal に修飾される名詞位置に入りません。',
                explainMarks: [
                  ['Base verb "disrupt"', 'trap'],
                ],
                jaExplainMarks: [
                  ['動詞原形 disrupt', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'disruptive',
                trapTag: 'Double-Adjective Trap',
                jaTrapTag: '形容詞重複の罠',
                explain: 'Wrong: Adjective "disruptive" leaves "ensuring minimal ___" without a head noun.',
                jaExplain: '誤り: 形容詞 disruptive を置くと minimal の後ろの名詞が欠落します。',
                explainMarks: [
                  ['Adjective "disruptive"', 'trap'],
                  ['without a head noun', 'cue'],
                ],
                jaExplainMarks: [
                  ['形容詞 disruptive', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'disrupted',
                trapTag: 'Participle Modifier Trap',
                jaTrapTag: '過去分詞の誤用',
                explain: 'Wrong: Past participle "disrupted" cannot serve as the singular noun object of "ensuring".',
                jaExplain: '誤り: 過去分詞 disrupted は ensuring の目的語になる名詞として使えません。',
                explainMarks: [
                  ['Past participle "disrupted"', 'trap'],
                ],
                jaExplainMarks: [
                  ['過去分詞 disrupted', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'disruption',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Uncountable noun "disruption" completes "ensuring minimal disruption to scheduled vendor disbursements".',
                jaExplain: '正解: 不可算名詞 disruption により「支払い処理への支障を最小限にする」という自然な表現になります。',
                explainMarks: [
                  ['Uncountable noun "disruption"', 'answer'],
                  ['"ensuring minimal disruption to scheduled vendor disbursements"', 'cue'],
                ],
                jaExplainMarks: [
                  ['不可算名詞 disruption', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set1-b137',
            number: 137,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Sentence Insertion',
            jaSkillTag: '前後アンカーで解く一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Backward Anchor = "a dedicated treasury liaison" -> "That specialist". Forward Bridge = "During the session" -> "a complimentary walkthrough".',
            jaCohesionNote: '直前文の a dedicated treasury liaison を That specialist で受け、直後文の During the session の根拠となる無料操作説明会(walkthrough)を導入するのは A のみです。',
            cohesionNoteMarks: [
              ['"a dedicated treasury liaison"', 'cue'],
              ['"That specialist"', 'answer'],
              ['"During the session"', 'cue'],
            ],
            jaCohesionNoteMarks: [
              ['a dedicated treasury liaison', 'cue'],
              ['That specialist', 'answer'],
              ['During the session', 'cue'],
            ],
            l1Trap: 'Look for both anchors at once: the inserted sentence must connect to the existing points AND the future "those balances" referenced in Sentence 3.',
            jaL1Trap: '文挿入では「直前の名詞の言い換え(liaison -> specialist)」と「直後の指示語(During the session)」の2点を同時に満たす選択肢を探します。',
            l1TrapMarks: [
              ['both anchors', 'cue'],
            ],
            jaL1TrapMarks: [
              ['liaison -> specialist', 'cue'],
              ['During the session', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'That specialist will conduct a walkthrough of the new batch-upload dashboard before launch.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Links backward ("That specialist" = treasury liaison) and forward ("walkthrough" -> "During the session").',
                jaExplain: '正解: 専任担当者を That specialist で受け、操作説明会を導入することで直後の During the session に繋がります。',
                explainMarks: [
                  ['"That specialist"', 'answer'],
                  ['"walkthrough"', 'answer'],
                  ['"During the session"', 'cue'],
                ],
                jaExplainMarks: [
                  ['That specialist', 'answer'],
                  ['During the session', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Clients who prefer mailed paper statements may continue receiving monthly envelopes for a small fee.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Paper-statement fees have no connection to the treasury liaison or "During the session".',
                jaExplain: '誤り: 紙明細の郵送料の話では、専任担当者とも直後の During the session とも繋がりません。',
                explainMarks: [
                  ['no connection', 'trap'],
                  ['"During the session"', 'cue'],
                ],
                jaExplainMarks: [
                  ['During the session', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'Clearstream recently opened two retail checking branches near the downtown financial district this spring.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Retail branch openings are unrelated to commercial wire migration and never introduce any session.',
                jaExplain: '誤り: 個人向け支店の話題は法人送金ポータル移行と無関係で、セッションの先行詞がありません。',
                explainMarks: [
                  ['unrelated', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'However, wire transfers sent in local currency will no longer be supported after September 1.',
                trapTag: 'Service Contradiction Trap',
                jaTrapTag: '文脈不整合の罠',
                explain: 'Wrong: Introduces an unrelated restriction instead of explaining what the liaison does or what "the session" refers to.',
                jaExplain: '誤り: 突然のサービス制限の話で、専任担当者の役割にも直後のセッションにも繋がりません。',
                explainMarks: [
                  ['unrelated restriction', 'trap'],
                ],
                jaExplainMarks: [
                  ['繋がりません', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set1-b138',
            number: 138,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Additive Discourse Transition',
            jaSkillTag: '支援拡充を加える追加の接続副詞',
            errorTag: 'Discourse Connector Logic Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Sentence 1 confirms weekday phone support continues; Sentence 2 adds Saturday live-chat hours -> additive transition "Additionally".',
            jaCohesionNote: '平日の電話サポート継続に加え、土曜のチャット対応も拡大するという上乗せ関係なので、追加の接続副詞 Additionally が正解です。',
            cohesionNoteMarks: [
              ['adds Saturday live-chat hours', 'cue'],
              ['"Additionally"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['上乗せ関係', 'cue'],
              ['Additionally', 'answer'],
            ],
            l1Trap: 'Do not confuse "Instead" (replacing one thing with another) with "Additionally" (adding a second benefit alongside the first).',
            jaL1Trap: '電話対応が「継続(will continue)」した上でチャット対応が追加されるため、置き換えを表す Instead ではなく Additionally を選びます。',
            l1TrapMarks: [
              ['"Instead"', 'trap'],
              ['"Additionally"', 'answer'],
            ],
            jaL1TrapMarks: [
              ['継続(will continue)', 'cue'],
              ['Instead', 'trap'],
              ['Additionally', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Otherwise',
                trapTag: 'Conditional Warning Trap',
                jaTrapTag: '「さもなければ」の誤用',
                explain: 'Wrong: "Otherwise" warns of a negative consequence if a condition is not met, which does not fit adding Saturday chat.',
                jaExplain: '誤り: Otherwise は「さもなければ」という逆の帰結を表し、土曜窓口の追加には合いません。',
                explainMarks: [
                  ['negative consequence', 'trap'],
                ],
                jaExplainMarks: [
                  ['逆の帰結', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Instead',
                trapTag: 'Replacement Logic Trap',
                jaTrapTag: '置換（代わりに）の罠',
                explain: 'Wrong: "Instead" implies replacing weekday phone support, contradicting "will continue operating".',
                jaExplain: '誤り: Instead は平日の電話を廃止して切り替える意味になり、will continue operating と矛盾します。',
                explainMarks: [
                  ['contradicting "will continue operating"', 'trap'],
                ],
                jaExplainMarks: [
                  ['will continue operating', 'cue'],
                  ['矛盾', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'Additionally',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Smoothly adds Saturday encrypted live-chat coverage on top of ongoing weekday telephone assistance.',
                jaExplain: '正解: 平日電話対応に加えて土曜チャットも拡充するという追加関係にぴったりの Additionally です。',
                explainMarks: [
                  ['adds Saturday encrypted live-chat coverage', 'answer'],
                ],
                jaExplainMarks: [
                  ['追加関係', 'cue'],
                  ['Additionally', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'Nevertheless',
                trapTag: 'Contrast Logic Trap',
                jaTrapTag: '逆接の誤用',
                explain: 'Wrong: Concessive "Nevertheless" signals contrast rather than an extra support channel.',
                jaExplain: '誤り: 逆接の Nevertheless は、サポート拡充を並べる前向きな文脈に合いません。',
                explainMarks: [
                  ['Concessive "Nevertheless"', 'trap'],
                ],
                jaExplainMarks: [
                  ['逆接', 'trap'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SET 2 (Wave 1, 650-860): Press Release + Notice
  // =========================================================================
  {
    id: 'prac-p6-set2',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '650-860',
    targetSeconds: 240,
    title: 'Facility Openings & Supplier Notices',
    jaTitle: '物流拠点の開設と仕入先向け通知',
    summary: 'Complete a regional press release and a vendor compliance notice (8 blanks total), focusing on future date locks, deadline prepositions, and sentence insertion.',
    jaSummary: '物流拠点開設のプレスリリースと仕入先向け契約更新通知（全8問）。日付による時制特定・期限前置詞 by・前後文脈からの文挿入を演習します。',
    remedialLessonId: 'r6-tense-lexical-flow',
    groups: [
      {
        id: 'prac-p6-set2-g1',
        range: [131, 134],
        doc: {
          genre: 'press-release-newsletter',
          tabLabel: 'Press release',
          title: 'Willamette Packaging Opens Zero-Waste Distribution Center in Eugene',
          meta: [
            ['For Release', 'October 14'],
            ['Location', 'Eugene, Oregon'],
            ['Contact', 'Corporate Communications, Willamette Packaging Co.'],
          ],
          paragraphs: [
            [
              'EUGENE - Willamette Packaging Co. announced today that its newest regional distribution center ',
              { blank: 131 },
              ' full commercial operations on November 4. Located twelve miles east of the rail depot, the 180,000-square-foot facility was built to serve grocery and pharmaceutical clients across the Pacific Northwest.',
            ],
            [
              {
                cohesion: true,
                text: 'The facility incorporates rooftop solar arrays, rainwater recovery tanks, and automated sorting conveyors that cut energy consumption by nearly forty percent.',
              },
              ' ',
              { blank: 132 },
              ' ',
              {
                cohesion: true,
                text: 'Because of that investment, regional retailers will receive chilled shipments up to six hours sooner than under our previous hub network.',
              },
            ],
            [
              'To staff the expanding operation, Willamette plans to hire eighty-five full-time technicians and warehouse specialists over the coming quarter. Candidates with prior ',
              { blank: 133 },
              ' in automated inventory systems are especially encouraged to apply through the company careers page.',
            ],
            [
              'Community members and media representatives are invited to attend a guided ribbon-cutting tour on November 2. Those wishing to join the tour should register online by October 28 ',
              { blank: 134 },
              ' space in the main assembly hall is limited.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set2-b131',
            number: 131,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Release-Date Future Tense Lock',
            jaSkillTag: '発表日ヘッダーと稼働日から導く未来時制',
            errorTag: 'Header-Date Tense Mismatch',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Compare "For Release: October 14" with "on November 4": November 4 is three weeks after the announcement date, so future tense "will begin" is required.',
            jaCohesionNote: '発表日(October 14)から見て稼働予定日(November 4)は未来の日付であるため、未来形 will begin が正解です。',
            cohesionNoteMarks: [
              ['"For Release: October 14"', 'cue'],
              ['"on November 4"', 'cue'],
              ['"will begin"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['October 14', 'cue'],
              ['November 4', 'cue'],
              ['will begin', 'answer'],
            ],
            l1Trap: 'Notice "announced today" in the main clause does NOT pull the "that"-clause into past tense when the event date (November 4) is still in the future.',
            jaL1Trap: '主節が過去形 announced today でも、that節内の出来事(11月4日)が発表日(10月14日)より後なら「時制の一致」に引かれず未来形 will begin を使います。',
            l1TrapMarks: [
              ['"announced today"', 'trap'],
              ['future', 'cue'],
            ],
            jaL1TrapMarks: [
              ['announced today', 'trap'],
              ['時制の一致', 'trap'],
              ['未来形 will begin', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'began',
                trapTag: 'Sequence-of-Tense Trap',
                jaTrapTag: '時制の一致トラップ',
                explain: 'Wrong: Past tense "began" clashes with the October 14 press release announcing a future November 4 opening.',
                jaExplain: '誤り: 10月14日発表の記事で11月4日の稼働開始を過去形にするのは時制矛盾です。',
                explainMarks: [
                  ['Past tense "began"', 'trap'],
                  ['November 4', 'cue'],
                ],
                jaExplainMarks: [
                  ['11月4日', 'cue'],
                  ['過去形', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'will begin',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Future tense aligns with the upcoming November 4 commercial launch relative to October 14.',
                jaExplain: '正解: 10月14日時点から見た未来の11月4日稼働に一致する will begin です。',
                explainMarks: [
                  ['Future tense', 'answer'],
                  ['November 4', 'cue'],
                ],
                jaExplainMarks: [
                  ['will begin', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'has begun',
                trapTag: 'Present Perfect Future Trap',
                jaTrapTag: '現在完了と未来日付の衝突',
                explain: 'Wrong: Present perfect cannot pair with a specific future calendar date ("on November 4").',
                jaExplain: '誤り: 現在完了は未来の特定日 on November 4 と共起できません。',
                explainMarks: [
                  ['Present perfect', 'trap'],
                  ['"on November 4"', 'cue'],
                ],
                jaExplainMarks: [
                  ['現在完了', 'trap'],
                  ['on November 4', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'beginning',
                trapTag: 'Non-Finite Verb Trap',
                jaTrapTag: '分詞の誤用（動詞欠落）',
                explain: 'Wrong: Participle "beginning" leaves the "that"-clause without a finite verb.',
                jaExplain: '誤り: 現在分詞では that節内の述語動詞が欠落します。',
                explainMarks: [
                  ['without a finite verb', 'trap'],
                ],
                jaExplainMarks: [
                  ['述語動詞が欠落', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set2-b132',
            number: 132,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Sentence Insertion',
            jaSkillTag: '前後アンカーで解く一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Forward Bridge = "Because of that investment, regional retailers will receive chilled shipments up to six hours sooner..." requires introducing an investment in refrigerated dispatch.',
            jaCohesionNote: '直後文の "Because of that investment" と "chilled shipments" の両方を受ける「冷蔵搬出設備への投資」を導入しているのは A のみです。',
            cohesionNoteMarks: [
              ['"Because of that investment, regional retailers will receive chilled shipments up to six hours sooner..."', 'cue'],
              ['investment in refrigerated dispatch', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['Because of that investment', 'cue'],
              ['chilled shipments', 'cue'],
              ['A', 'answer'],
            ],
            l1Trap: 'Watch how two separate clues in Sentence 3 ("that investment" + "chilled shipments") converge on a single candidate.',
            jaL1Trap: '直後文の that investment と chilled shipments という2つの手がかりを同時に回収できるかを確認します。',
            l1TrapMarks: [
              ['"that investment"', 'cue'],
              ['"chilled shipments"', 'cue'],
            ],
            jaL1TrapMarks: [
              ['that investment', 'cue'],
              ['chilled shipments', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'In addition, Willamette invested $4.2 million in high-speed refrigerated loading bays to streamline cold-chain dispatch.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Builds on the facility features ("In addition") and supplies the exact antecedents for "that investment" and "chilled shipments".',
                jaExplain: '正解: 前文の設備紹介に繋ぎつつ、直後文の that investment と chilled shipments の根拠を両方導入します。',
                explainMarks: [
                  ['"that investment"', 'cue'],
                  ['"chilled shipments"', 'cue'],
                ],
                jaExplainMarks: [
                  ['that investment', 'cue'],
                  ['chilled shipments', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Founded in 1998, the company originally manufactured corrugated cardboard cartons for regional book publishers.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Early company history fails to introduce "that investment" or cold-chain delivery speed.',
                jaExplain: '誤り: 創業時の歴史では直後文の「その投資」や「冷蔵配送」に繋がりません。',
                explainMarks: [
                  ['Early company history', 'trap'],
                  ['"that investment"', 'cue'],
                ],
                jaExplainMarks: [
                  ['「その投資」', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'However, construction permits for the Eugene site have not yet been submitted to municipal officials.',
                trapTag: 'Passage Contradiction Trap',
                jaTrapTag: '本文内容との矛盾',
                explain: 'Wrong: Contradicts Paragraph 1, which states the facility was already built and opens November 4.',
                jaExplain: '誤り: 第1段落の「建設済み・11月4日稼働」と真っ向から矛盾します。',
                explainMarks: [
                  ['Contradicts Paragraph 1', 'trap'],
                ],
                jaExplainMarks: [
                  ['矛盾', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Employees are encouraged to submit annual vacation requests through the payroll portal before late December.',
                trapTag: 'Register & Topic Mismatch',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Internal HR vacation policy is out of place in an external corporate press release.',
                jaExplain: '誤り: 社内向けの休暇申請案内は社外プレスリリースの文脈から完全に逸脱しています。',
                explainMarks: [
                  ['out of place', 'trap'],
                ],
                jaExplainMarks: [
                  ['完全に逸脱', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set2-b133',
            number: 133,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Adjective + Noun Head Selection',
            jaSkillTag: '形容詞 prior の後ろの名詞選択',
            errorTag: 'Word-Family Noun Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Preposition "with" + adjective "prior" requires a noun head; "prior experience in [automated inventory systems]" is the standard recruiting collocation.',
            jaCohesionNote: '前置詞 with + 形容詞 prior の後ろに名詞が必要で、採用文脈の定番表現 prior experience in を作る experience が正解です。',
            cohesionNoteMarks: [
              ['adjective "prior"', 'cue'],
              ['"prior experience in [automated inventory systems]"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['形容詞 prior', 'cue'],
              ['prior experience in', 'answer'],
            ],
            l1Trap: 'Both "experiment" and "expectation" are nouns, so confirm meaning as well as part of speech after "with prior".',
            jaL1Trap: '品詞だけで名詞を選ぶと experiment や expectation と迷うため、採用条件のコロケーション prior experience in を意味で確認します。',
            l1TrapMarks: [
              ['"experiment"', 'trap'],
              ['"expectation"', 'trap'],
            ],
            jaL1TrapMarks: [
              ['experiment', 'trap'],
              ['expectation', 'trap'],
              ['prior experience in', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'experienced',
                trapTag: 'Adjective Form Trap',
                jaTrapTag: '形容詞の誤用',
                explain: 'Wrong: Adjective "experienced" cannot serve as the noun object of "with prior".',
                jaExplain: '誤り: 形容詞 experienced は with prior の後ろの名詞スロットに入りません。',
                explainMarks: [
                  ['Adjective "experienced"', 'trap'],
                ],
                jaExplainMarks: [
                  ['形容詞 experienced', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'experiment',
                trapTag: 'Lexical Confusable Trap',
                jaTrapTag: '語義混同（実験）',
                explain: 'Wrong: "experiment" means a scientific trial, not work background.',
                jaExplain: '誤り: experiment は「実験」の意味であり、職務経験を表す採用条件には不適です。',
                explainMarks: [
                  ['scientific trial', 'trap'],
                ],
                jaExplainMarks: [
                  ['「実験」', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'expectation',
                trapTag: 'Lexical Confusable Trap',
                jaTrapTag: '語義混同（期待）',
                explain: 'Wrong: "expectation" does not pair with "prior" and "in automated inventory systems" to describe job qualifications.',
                jaExplain: '誤り: 「以前の期待」では自動在庫システムの実務経験を表す文意になりません。',
                explainMarks: [
                  ['does not pair', 'trap'],
                ],
                jaExplainMarks: [
                  ['文意になりません', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'experience',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Uncountable noun "experience" forms the recruiting phrase "prior experience in automated inventory systems".',
                jaExplain: '正解: 採用条件の定番表現 prior experience in（〜における実務経験）を完成させます。',
                explainMarks: [
                  ['"prior experience in automated inventory systems"', 'answer'],
                ],
                jaExplainMarks: [
                  ['prior experience in', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set2-b134',
            number: 134,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Causal Conjunction vs. Preposition',
            jaSkillTag: '節(S+V)を導く理由の従属接続詞',
            errorTag: 'Preposition vs. Conjunction Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Followed by a full subject-verb clause ("space in the main assembly hall is limited") giving the reason to register by October 28 -> causal conjunction "since".',
            jaCohesionNote: '直後に S+V の節(space ... is limited)が続き事前登録の理由を表すため、理由の従属接続詞 since(= because) が正解です。',
            cohesionNoteMarks: [
              ['full subject-verb clause', 'cue'],
              ['"since"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['S+V の節', 'cue'],
              ['従属接続詞 since', 'answer'],
            ],
            l1Trap: 'Notice "because of" means reason too, but "because of" is a preposition and cannot precede a full clause with the verb "is".',
            jaL1Trap: '「理由だから because of」と飛びつくと品詞違反になります。後ろに動詞 is を含む節があるため前置詞句 because of は不可です。',
            l1TrapMarks: [
              ['"because of" is a preposition', 'trap'],
            ],
            jaL1TrapMarks: [
              ['because of', 'trap'],
              ['前置詞句', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'because of',
                trapTag: 'Preposition + Clause Trap',
                jaTrapTag: '前置詞句＋節の罠',
                explain: 'Wrong: Prepositional phrase "because of" takes a noun phrase, not a finite clause ("space... is limited").',
                jaExplain: '誤り: 前置詞句 because of の後ろに S+V の完全な節は置けません。',
                explainMarks: [
                  ['Prepositional phrase "because of"', 'trap'],
                  ['finite clause', 'cue'],
                ],
                jaExplainMarks: [
                  ['前置詞句 because of', 'trap'],
                  ['完全な節', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'despite',
                trapTag: 'Preposition & Contrast Trap',
                jaTrapTag: '前置詞＋逆接の罠',
                explain: 'Wrong: "despite" is a concessive preposition (requires a noun phrase and reverses the causal logic).',
                jaExplain: '誤り: despite は前置詞で節を取れず、意味も逆接になってしまいます。',
                explainMarks: [
                  ['concessive preposition', 'trap'],
                ],
                jaExplainMarks: [
                  ['前置詞', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'since',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Causal subordinating conjunction "since" (= because) introduces the clause explaining why early registration is needed.',
                jaExplain: '正解: 「会場の席数に限りがあるため」と事前登録の理由を節で導く接続詞 since です。',
                explainMarks: [
                  ['Causal subordinating conjunction "since"', 'answer'],
                ],
                jaExplainMarks: [
                  ['接続詞 since', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'unless',
                trapTag: 'Polarity Reversal Trap',
                jaTrapTag: '条件逆転の罠',
                explain: 'Wrong: "unless" reverses the logic ("register unless space is limited").',
                jaExplain: '誤り: unless では「席に限りがない限り登録せよ」と意味が逆転します。',
                explainMarks: [
                  ['reverses the logic', 'trap'],
                ],
                jaExplainMarks: [
                  ['意味が逆転', 'trap'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set2-g2',
        range: [135, 138],
        doc: {
          genre: 'notice',
          tabLabel: 'Notice',
          title: 'Annual Raw-Cotton Supply Agreement Renewal & Quality Audit Update',
          meta: [
            ['From', 'Procurement Compliance Office, Piedmont Textile Mills'],
            ['To', 'Contracted Yarn & Fiber Suppliers'],
            ['Date', 'October 14'],
            ['Reference', 'Supplier Circular #PTM-209'],
          ],
          paragraphs: [
            [
              'Piedmont Textile Mills values your ongoing partnership as a certified fiber supplier. Contracted vendors wishing to renew their standing bulk-pricing agreements for the upcoming fiscal year must upload updated organic certification records ',
              { blank: 135 },
              ' November 15.',
            ],
            [
              'Under our revised environmental compliance clause, every incoming bale of combed cotton must ',
              { blank: 136 },
              ' an independent moisture and dye-purity screening upon arrival at our Savannah receiving depot.',
            ],
            [
              {
                cohesion: true,
                text: 'Vendors whose sample lots satisfy all three purity thresholds for two consecutive quarters will automatically earn Preferred Partner status.',
              },
              ' ',
              { blank: 137 },
              ' ',
              {
                cohesion: true,
                text: 'In addition to faster payment, qualifying mills will receive early bidding access on our autumn upholstery weaving contracts.',
              },
            ],
            [
              'Should your logistics coordinators encounter any technical difficulty uploading digital lot certificates to the vendor portal, our onboarding specialists are ',
              { blank: 138 },
              ' available Monday through Friday from 8:00 A.M. to 5:00 P.M.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set2-b135',
            number: 135,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Deadline Preposition (by vs. until)',
            jaSkillTag: '提出期限の前置詞 (by vs until)',
            errorTag: 'By vs. Until L1 Confusion',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: '"upload updated organic certification records" is a single completion action with a cutoff date -> deadline preposition "by" ("no later than November 15").',
            jaCohesionNote: '書類を「アップロード完了する」という一回的行為の締切なので、期限を表す前置詞 by が必須です。',
            cohesionNoteMarks: [
              ['"upload updated organic certification records"', 'cue'],
              ['"by"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['アップロード完了する', 'cue'],
              ['前置詞 by', 'answer'],
            ],
            l1Trap: 'Both "by" and "until" translate to Japanese "〜までに/〜まで", but "until" marks a continuous state whereas "by" marks a submission deadline.',
            jaL1Trap: '日本語「11月15日まで(に)」の混同が典型的な L1 罠です。継続状態は until、提出や完了の締切は必ず by を使います。',
            l1TrapMarks: [
              ['"until"', 'trap'],
              ['"by"', 'answer'],
            ],
            jaL1TrapMarks: [
              ['until', 'trap'],
              ['by', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'until',
                trapTag: 'L1 Deadline Trap (by vs. until)',
                jaTrapTag: 'by / until 混同の罠',
                explain: 'Wrong: "until" marks an ongoing state continuing up to a point, not completing a file upload before a deadline.',
                jaExplain: '誤り: until は継続動作を表し、ファイル提出完了の締切には使えません。',
                explainMarks: [
                  ['ongoing state', 'trap'],
                ],
                jaExplainMarks: [
                  ['継続動作', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'during',
                trapTag: 'Period Preposition Trap',
                jaTrapTag: '期間前置詞の誤用',
                explain: 'Wrong: "during" requires a period or event noun ("during November"), not a single cutoff date ("November 15").',
                jaExplain: '誤り: during は期間の名詞を取り、特定の日付 November 15 の前には置けません。',
                explainMarks: [
                  ['period or event noun', 'trap'],
                  ['"November 15"', 'cue'],
                ],
                jaExplainMarks: [
                  ['期間の名詞', 'trap'],
                  ['November 15', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'by',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "by November 15" specifies the final deadline for completing the record upload.',
                jaExplain: '正解: 「11月15日までに」という完了期限を正確に表す前置詞 by です。',
                explainMarks: [
                  ['"by November 15"', 'answer'],
                ],
                jaExplainMarks: [
                  ['前置詞 by', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'among',
                trapTag: 'Spatial Preposition Trap',
                jaTrapTag: '空間前置詞の誤用',
                explain: 'Wrong: "among" requires three or more plural items and cannot express a calendar deadline.',
                jaExplain: '誤り: among は複数対象の間を表す空間前置詞であり、日付の期限には使えません。',
                explainMarks: [
                  ['three or more plural items', 'trap'],
                ],
                jaExplainMarks: [
                  ['空間前置詞', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set2-b136',
            number: 136,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Quality Compliance Verb Collocation',
            jaSkillTag: '品質検査の動詞コロケーション',
            errorTag: 'Prefix Verb Meaning Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'A',
            cohesionNote: 'Incoming cotton bales must be subjected to testing -> "undergo a screening" is the exact formal compliance collocation.',
            jaCohesionNote: '搬入された綿花梱包が独立検査を「受ける」という品質管理文脈に合う動詞は undergo です。',
            cohesionNoteMarks: [
              ['"undergo a screening"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['独立検査を「受ける」', 'cue'],
              ['undergo', 'answer'],
            ],
            l1Trap: 'Prefix verbs beginning with under-/over-/up- look similar on a quick scan; check that the subject "bale of combed cotton" receives the screening.',
            jaL1Trap: 'undergo / overtake / uphold / underline は接頭辞の形が似ており見誤りやすいため、品物が検査を「経験する・受ける」意味の undergo を正確に選びます。',
            l1TrapMarks: [
              ['subject "bale of combed cotton"', 'cue'],
            ],
            jaL1TrapMarks: [
              ['undergo', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'undergo',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "undergo a screening" means to be subjected to an inspection or test.',
                jaExplain: '正解: undergo a screening（検査を受ける）という極めて自然なビジネス表現です。',
                explainMarks: [
                  ['"undergo a screening"', 'answer'],
                ],
                jaExplainMarks: [
                  ['undergo a screening', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'overtake',
                trapTag: 'Prefix Confusable Trap',
                jaTrapTag: '語形類似語の罠',
                explain: 'Wrong: "overtake" means to pass a vehicle or surpass a rival, not pass through a quality test.',
                jaExplain: '誤り: overtake は「追い越す」という意味で品質検査を受ける文脈に合いません。',
                explainMarks: [
                  ['pass a vehicle', 'trap'],
                ],
                jaExplainMarks: [
                  ['「追い越す」', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'uphold',
                trapTag: 'Subject Semantic Mismatch',
                jaTrapTag: '主語との意味不整合',
                explain: 'Wrong: "uphold" means to defend a rule or court decision; cotton bales cannot uphold a screening.',
                jaExplain: '誤り: uphold は規則や判決を「支持・維持する」であり、綿花梱包が主語になりません。',
                explainMarks: [
                  ['defend a rule', 'trap'],
                ],
                jaExplainMarks: [
                  ['「支持・維持する」', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'underline',
                trapTag: 'Prefix Confusable Trap',
                jaTrapTag: '語形類似語の罠',
                explain: 'Wrong: "underline" means to emphasize a point or draw a line under text.',
                jaExplain: '誤り: underline は「下線を引く・強調する」であり、検査を受ける意味にはなりません。',
                explainMarks: [
                  ['emphasize a point', 'trap'],
                ],
                jaExplainMarks: [
                  ['「下線を引く・強調する」', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set2-b137',
            number: 137,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Sentence Insertion',
            jaSkillTag: '前後アンカーで解く一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Backward Anchor = "Preferred Partner status" -> "That designation". Forward Bridge = "In addition to faster payment" -> "accelerated ten-day invoice settlement".',
            jaCohesionNote: '直前文の Preferred Partner status を That designation で受け、直後文の In addition to faster payment の前提である「10日以内の早期決済」を述べるのは D のみです。',
            cohesionNoteMarks: [
              ['"Preferred Partner status"', 'cue'],
              ['"That designation"', 'answer'],
              ['"In addition to faster payment"', 'cue'],
            ],
            jaCohesionNoteMarks: [
              ['Preferred Partner status', 'cue'],
              ['That designation', 'answer'],
              ['In addition to faster payment', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'Our Savannah warehouse also expanded its covered loading bays for autumn textile exports.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Warehouse expansion introduces neither "Preferred Partner status" nor "faster payment".',
                jaExplain: '誤り: 倉庫拡張の話では、直後の「より早い支払いに加えて(faster payment)」に繋がりません。',
                explainMarks: [
                  ['"faster payment"', 'cue'],
                ],
                jaExplainMarks: [
                  ['faster payment', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Cotton bales failing moisture thresholds will be held in quarantine for forty-eight hours.',
                trapTag: 'Polarity Contradiction Trap',
                jaTrapTag: '特典文脈との逆転',
                explain: 'Wrong: Describes penalties for failing lots instead of the payment benefit of Preferred Partner status.',
                jaExplain: '誤り: 不合格品の隔離措置であり、優良パートナーの迅速決済特典という流れに反します。',
                explainMarks: [
                  ['penalties for failing lots', 'trap'],
                ],
                jaExplainMarks: [
                  ['隔離措置', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'Organic dye suppliers must attach safety data sheets to every incoming bill of lading.',
                trapTag: 'Off-Topic Rule Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Shipping paperwork rules break the connection to "In addition to faster payment".',
                jaExplain: '誤り: 安全データシート添付の話題は直後の早期支払い特典と無関係です。',
                explainMarks: [
                  ['"In addition to faster payment"', 'cue'],
                ],
                jaExplainMarks: [
                  ['早期支払い特典', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'That designation entitles participating mills to accelerated ten-day invoice settlement instead of the standard thirty-day cycle.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Links backward ("That designation" = Preferred Partner status) and forward ("accelerated ten-day invoice settlement" -> "faster payment").',
                jaExplain: '正解: 認定資格を That designation で受け、10日決済への短縮を示すことで直後文の faster payment と完璧に接続します。',
                explainMarks: [
                  ['"That designation"', 'answer'],
                  ['"accelerated ten-day invoice settlement"', 'answer'],
                ],
                jaExplainMarks: [
                  ['That designation', 'answer'],
                  ['10日決済への短縮', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set2-b138',
            number: 138,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Adverb Modifying Predicative Adjective',
            jaSkillTag: '叙述形容詞 available を修飾する副詞',
            errorTag: 'Adjective-Adjective Collision Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Predicative adjective "available" already completes "are"; only an adverb ("readily") can modify "available" in "readily available".',
            jaCohesionNote: 'be動詞の補語として形容詞 available がすでにあるため、その直前で程度・様子を修飾できるのは副詞 readily のみです。',
            cohesionNoteMarks: [
              ['Predicative adjective "available"', 'cue'],
              ['"readily available"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['形容詞 available', 'cue'],
              ['副詞 readily', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'ready',
                trapTag: 'Double-Adjective Trap',
                jaTrapTag: '形容詞重複の罠',
                explain: 'Wrong: Placing adjective "ready" directly before adjective "available" without a conjunction is ungrammatical.',
                jaExplain: '誤り: 形容詞 ready と形容詞 available を接続詞なしで連続させることはできません。',
                explainMarks: [
                  ['adjective "ready"', 'trap'],
                  ['ungrammatical', 'cue'],
                ],
                jaExplainMarks: [
                  ['形容詞 ready', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'readily',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Fixed business collocation "readily available" meaning promptly accessible to help.',
                jaExplain: '正解: readily available（すぐに対応可能である）という頻出コロケーションを作る副詞です。',
                explainMarks: [
                  ['"readily available"', 'answer'],
                ],
                jaExplainMarks: [
                  ['readily available', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'readiness',
                trapTag: 'Noun Form Trap',
                jaTrapTag: '名詞の誤用',
                explain: 'Wrong: Abstract noun "readiness" cannot modify the adjective "available".',
                jaExplain: '誤り: 名詞 readiness は後ろの形容詞 available を修飾できません。',
                explainMarks: [
                  ['Abstract noun "readiness"', 'trap'],
                ],
                jaExplainMarks: [
                  ['名詞 readiness', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'readied',
                trapTag: 'Participle Form Trap',
                jaTrapTag: '過去分詞の誤用',
                explain: 'Wrong: Past participle "readied" does not collocate before "available".',
                jaExplain: '誤り: 過去分詞 readied は形容詞 available の前には置けません。',
                explainMarks: [
                  ['Past participle "readied"', 'trap'],
                ],
                jaExplainMarks: [
                  ['過去分詞 readied', 'trap'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SET 3 (Wave 1, 650-860): Memo + Instructions (opening insertion #135)
  // =========================================================================
  {
    id: 'prac-p6-set3',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '650-860',
    targetSeconds: 240,
    title: 'HR Policy Memos & Lab Procedures',
    jaTitle: '人事通達メモと実験機器操作手順',
    summary: 'Complete an internal hybrid-work stipend memo and a benchtop centrifuge maintenance guide (8 blanks total), including mandative subjunctive, anaphoric reference, and an opening-paragraph insertion.',
    jaSummary: 'ハイブリッド勤務手当の社内通達と遠心分離機の校正手順書（全8問）。仮定法現在・指示語照応・冒頭段落の文挿入を演習します。',
    remedialLessonId: 'r6-bidirectional-insertion',
    groups: [
      {
        id: 'prac-p6-set3-g1',
        range: [131, 134],
        doc: {
          genre: 'memo',
          tabLabel: 'Memo',
          title: 'Updated Hybrid-Work Stipend and Equipment Policy',
          meta: [
            ['To', 'All Full-Time Staff, Ridgeview Financial Services'],
            ['From', 'Miriam Castellanos, Vice President of Human Resources'],
            ['Date', 'March 12'],
            ['Subject', 'Revised Home-Office Support Guidelines'],
          ],
          paragraphs: [
            [
              "Following last month's company-wide workplace survey, Human Resources has updated its reimbursement guidelines for employees working under our hybrid schedule. Effective April 1, eligible staff may claim up to $600 per calendar year toward ergonomic chairs, external monitors, and noise-canceling headsets. ",
              { blank: 131 },
              ', monthly residential broadband bills will no longer be itemized separately, as the annual stipend now covers connectivity costs as well.',
            ],
            [
              'To streamline approvals across regional divisions, the finance committee requested that every department manager ',
              { blank: 132 },
              ' itemized vendor receipts through the HR portal within ten business days of purchase.',
            ],
            [
              {
                cohesion: true,
                text: 'Equipment purchased with company stipend funds remains the property of the employee after twelve consecutive months of full-time service.',
              },
              ' ',
              { blank: 133 },
              ' ',
              {
                cohesion: true,
                text: 'In such cases, HR will provide a prepaid courier label so the hardware can be shipped back to headquarters at no personal expense.',
              },
            ],
            [
              'A list of pre-approved equipment vendors is available on the staff intranet, ',
              { blank: 134 },
              ' employees are free to purchase qualifying items from any licensed retailer.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set3-b131',
            number: 131,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Sentence-Initial Contrast Transition',
            jaSkillTag: '政策の但し書きを導く文頭の逆接副詞',
            errorTag: 'Discourse Connector Logic Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Sentence 2 grants a new $600 equipment benefit; Sentence 3 introduces the offsetting restriction that separate broadband claims are ending -> "However".',
            jaCohesionNote: '前文の「年間600ドル支給」という拡充に続き、次文で「通信費の個別精算は廃止」という制限へ転じるため逆接 However が正解です。',
            cohesionNoteMarks: [
              ['offsetting restriction', 'cue'],
              ['"However"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['年間600ドル支給', 'cue'],
              ['通信費の個別精算は廃止', 'cue'],
              ['However', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'For example',
                trapTag: 'Exemplification Trap',
                jaTrapTag: '例示の誤用',
                explain: 'Wrong: Ending separate broadband reimbursement is a limitation, not an example of office equipment.',
                jaExplain: '誤り: 通信費の個別精算廃止は、前文の備品例の具体化ではなく制限事項です。',
                explainMarks: [
                  ['limitation', 'trap'],
                ],
                jaExplainMarks: [
                  ['制限事項', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Otherwise',
                trapTag: 'Negative Consequence Trap',
                jaTrapTag: '条件不履行の誤用',
                explain: 'Wrong: "Otherwise" introduces a consequence of ignoring an instruction, not a policy exception.',
                jaExplain: '誤り: Otherwise は「さもなければ」という警告条件であり、制度の但し書きには合いません。',
                explainMarks: [
                  ['consequence of ignoring an instruction', 'trap'],
                ],
                jaExplainMarks: [
                  ['警告条件', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'However',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Signals the policy caveat contrasting with the new $600 equipment allowance.',
                jaExplain: '正解: 制度拡充に対して変更・制限を添える逆接の接続副詞 However です。',
                explainMarks: [
                  ['policy caveat', 'answer'],
                ],
                jaExplainMarks: [
                  ['逆接の接続副詞 However', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'In summary',
                trapTag: 'Paragraph Position Trap',
                jaTrapTag: '要約位置の不適合',
                explain: 'Wrong: Appears inside Paragraph 1 introducing a new detail rather than summarizing at the end.',
                jaExplain: '誤り: 冒頭段落で新規定の細則を述べる位置にあり、結びの要約ではありません。',
                explainMarks: [
                  ['inside Paragraph 1', 'trap'],
                ],
                jaExplainMarks: [
                  ['冒頭段落', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set3-b132',
            number: 132,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Mandative Subjunctive Base Verb',
            jaSkillTag: '要求動詞 requested that 節の仮定法現在',
            errorTag: 'Subjunctive Inflection Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: '"requested that every department manager ___" triggers the mandative subjunctive, requiring the bare base verb "verify" regardless of past "requested" or singular "manager".',
            jaCohesionNote: '要求動詞 requested that + 単数主語 の後ろは仮定法現在となり、主節の時制や主語の単複に関わらず動詞原形 verify が必須です。',
            cohesionNoteMarks: [
              ['"requested that every department manager ___"', 'cue'],
              ['bare base verb "verify"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['requested that', 'cue'],
              ['動詞原形 verify', 'answer'],
            ],
            l1Trap: 'Do not apply past-tense agreement ("verified") or 3rd-person singular ("verifies") inside a mandative "that"-clause after verbs like request, require, or recommend.',
            jaL1Trap: 'requested に引きずられて過去形 verified にしたり、単数主語に引きずられて verifies にするミスが頻発する仮定法現在の定石です。',
            l1TrapMarks: [
              ['"verified"', 'trap'],
              ['"verifies"', 'trap'],
            ],
            jaL1TrapMarks: [
              ['過去形 verified', 'trap'],
              ['verifies', 'trap'],
              ['仮定法現在', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'verifies',
                trapTag: '3rd-Person Singular Trap',
                jaTrapTag: '三単現の罠',
                explain: 'Wrong: 3rd-person singular indicative violates both the past main verb and mandative subjunctive syntax.',
                jaExplain: '誤り: 要求節の仮定法現在では単数主語でも三単現の -s は付けません。',
                explainMarks: [
                  ['3rd-person singular', 'trap'],
                ],
                jaExplainMarks: [
                  ['三単現の -s', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'verify',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Uninflected base verb required in a mandative subjunctive "that"-clause after "requested".',
                jaExplain: '正解: requested that 節内の仮定法現在（動詞原形）verify です。',
                explainMarks: [
                  ['Uninflected base verb', 'answer'],
                ],
                jaExplainMarks: [
                  ['仮定法現在（動詞原形）verify', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'verified',
                trapTag: 'Tense Sequence Trap',
                jaTrapTag: '時制の一致トラップ',
                explain: 'Wrong: Past tense "verified" is a sequence-of-tense trap inside a mandative subjunctive clause.',
                jaExplain: '誤り: 主節 requested に合わせた過去形 verified は仮定法現在のルールに反します。',
                explainMarks: [
                  ['sequence-of-tense trap', 'trap'],
                ],
                jaExplainMarks: [
                  ['過去形 verified', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'verification',
                trapTag: 'Noun Form Trap',
                jaTrapTag: '名詞の誤用（動詞欠落）',
                explain: 'Wrong: Noun "verification" leaves the subordinate clause without a verb.',
                jaExplain: '誤り: 名詞を入れると that節の中に述語動詞がなくなってしまいます。',
                explainMarks: [
                  ['without a verb', 'trap'],
                ],
                jaExplainMarks: [
                  ['述語動詞がなく', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set3-b133',
            number: 133,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Sentence Insertion',
            jaSkillTag: '前後アンカーで解く一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Backward Anchor = "twelve consecutive months of full-time service" -> "that one-year period". Forward Bridge = "In such cases, HR will provide a prepaid courier label so the hardware can be shipped back" -> "must return any reimbursed equipment".',
            jaCohesionNote: '直前文の twelve consecutive months を that one-year period で受け、直後文の In such cases / shipped back に「機器返却義務」で繋ぐのは D のみです。',
            cohesionNoteMarks: [
              ['"twelve consecutive months of full-time service"', 'cue'],
              ['"that one-year period"', 'answer'],
              ['"In such cases, HR will provide a prepaid courier label so the hardware can be shipped back"', 'cue'],
            ],
            jaCohesionNoteMarks: [
              ['twelve consecutive months', 'cue'],
              ['that one-year period', 'answer'],
              ['In such cases', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'Part-time contractors may also apply for complimentary parking permits at the downtown garage.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Garage parking permits do not link to the one-year service rule or shipping hardware back.',
                jaExplain: '誤り: 駐車場許可証の話では1年勤務条件にも機器返送にも繋がりません。',
                explainMarks: [
                  ['shipping hardware back', 'cue'],
                ],
                jaExplainMarks: [
                  ['機器返送', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Several ergonomic desk models have been backordered by our preferred office supplier since January.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Supplier backorders do not explain "In such cases" or returning reimbursed hardware.',
                jaExplain: '誤り: 納入遅延の話では「そのような場合(In such cases)」の返送手続きに結びつきません。',
                explainMarks: [
                  ['"In such cases"', 'cue'],
                ],
                jaExplainMarks: [
                  ['In such cases', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'Department heads will receive a quarterly summary of travel expenses every October and April.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Travel expense summaries break both the retention-period anchor and the hardware-return bridge.',
                jaExplain: '誤り: 出張費サマリーの話は在職1年規定とも機器返送とも断絶しています。',
                explainMarks: [
                  ['break both', 'trap'],
                ],
                jaExplainMarks: [
                  ['断絶', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Staff who depart before completing that one-year period must return any reimbursed equipment.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Links backward ("that one-year period" = twelve consecutive months) and forward ("must return any reimbursed equipment" -> "In such cases... shipped back").',
                jaExplain: '正解: 1年未満での退職者は補助機器を返却する義務があると述べ、前後の条件と返送手順を完璧に繋ぎます。',
                explainMarks: [
                  ['"that one-year period"', 'answer'],
                  ['"must return any reimbursed equipment"', 'answer'],
                ],
                jaExplainMarks: [
                  ['1年未満での退職者は補助機器を返却する義務', 'answer'],
                  ['返送手順', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set3-b134',
            number: 134,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Concessive Conjunction vs. Comma Splice',
            jaSkillTag: 'カンマ直後で2節を繋ぐ譲歩の接続詞',
            errorTag: 'Comma-Splice Conjunctive Adverb Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Two full clauses are separated only by a comma (", ___ employees are free to..."), so a subordinating conjunction ("though") is required rather than a conjunctive adverb.',
            jaCohesionNote: 'カンマ1つを挟んで2つのS+V節が並んでいるため、接続副詞(moreover/nonetheless)はカンマスプライス違反となり、接続詞 though が正解です。',
            cohesionNoteMarks: [
              ['separated only by a comma', 'cue'],
              ['subordinating conjunction ("though")', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['カンマ1つ', 'cue'],
              ['カンマスプライス違反', 'trap'],
              ['接続詞 though', 'answer'],
            ],
            l1Trap: '"Nonetheless" means "nevertheless", just like "though", so learners often pick it without checking the punctuation: adverbs cannot join two independent clauses after a bare comma.',
            jaL1Trap: '意味が同じ「それにもかかわらず」でも、副詞 nonetheless はカンマだけで2文を繋げません。必ず「前置詞・接続詞・接続副詞」の文法機能を確認しましょう。',
            l1TrapMarks: [
              ['"Nonetheless"', 'trap'],
              ['bare comma', 'cue'],
            ],
            jaL1TrapMarks: [
              ['副詞 nonetheless', 'trap'],
              ['カンマだけ', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'though',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Concessive conjunction "though" cleanly links the two contrasting clauses after a comma.',
                jaExplain: '正解: 推奨リストはあるが「それでも」他の認定店から購入してよいと節を繋ぐ接続詞 though です。',
                explainMarks: [
                  ['Concessive conjunction "though"', 'answer'],
                ],
                jaExplainMarks: [
                  ['接続詞 though', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'regardless of',
                trapTag: 'Preposition + Clause Trap',
                jaTrapTag: '前置詞句＋節の罠',
                explain: 'Wrong: Prepositional phrase "regardless of" cannot govern the full clause "employees are free to...".',
                jaExplain: '誤り: 前置詞句 regardless of の後ろに S+V の節は置けません。',
                explainMarks: [
                  ['Prepositional phrase', 'trap'],
                ],
                jaExplainMarks: [
                  ['前置詞句', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'moreover',
                trapTag: 'Comma-Splice Adverb Trap',
                jaTrapTag: '接続副詞カンマスプライス罠',
                explain: 'Wrong: Conjunctive adverb "moreover" creates a comma splice and expresses addition rather than concession.',
                jaExplain: '誤り: 接続副詞 moreover をカンマ直後に置くと文法違反であり、意味も逆接ではありません。',
                explainMarks: [
                  ['comma splice', 'trap'],
                ],
                jaExplainMarks: [
                  ['文法違反', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'nonetheless',
                trapTag: 'Comma-Splice Adverb Trap',
                jaTrapTag: '接続副詞カンマスプライス罠',
                explain: 'Wrong: Conjunctive adverb "nonetheless" requires a semicolon or period before it, not a bare comma joining two clauses.',
                jaExplain: '誤り: 逆接でも接続副詞 nonetheless はカンマ単独で2つの独立節を接続できません。',
                explainMarks: [
                  ['requires a semicolon or period', 'trap'],
                ],
                jaExplainMarks: [
                  ['接続副詞 nonetheless', 'trap'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set3-g2',
        range: [135, 138],
        doc: {
          genre: 'instructions',
          tabLabel: 'Instructions',
          title: 'Model KC-400 Benchtop Centrifuge: Quarterly Rotor Balance Calibration',
          meta: [
            ['Equipment', 'Kestrel Laboratory Equipment KC-400 Centrifuge'],
            ['Manual Section', 'Routine Calibration & Maintenance (Rev. 4.2)'],
            ['Support Desk', 'support@kestrellab.com'],
          ],
          paragraphs: [
            [
              'Routine speed and rotor-balance calibration ensures consistent sample separation and prevents premature bearing wear inside the KC-400 benchtop centrifuge. ',
              { blank: 135 },
              ' Before unlocking the chamber lid, confirm on the front diagnostic panel that the chamber temperature has cooled below 25 degrees Celsius.',
            ],
            [
              'Next, place two matched calibration tubes filled with equal volumes of distilled water into opposite slots on the rotor ring. Checking ',
              { blank: 136 },
              ' symmetry before closing the lid prevents excessive vibration during high-speed spin cycles.',
            ],
            [
              'Press and hold the CAL button for three seconds to launch the automated 6,000-RPM verification sequence. Once the rotor ',
              { blank: 137 },
              ' at target speed for forty-five seconds, the green Ready indicator will illuminate.',
            ],
            [
              'Finally, record the date, technician initials, and displayed variance reading inside the equipment maintenance logbook. Please ',
              { blank: 138 },
              ' the printed diagnostic strip stapled to the back of the log page for annual compliance audits.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set3-b135',
            number: 135,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Opening-Paragraph Insertion',
            jaSkillTag: '冒頭段落での前提条件の文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Sentence 1 states the benefit of quarterly calibration; Sentence 3 begins the hands-on step ("Before unlocking the chamber lid..."). Option D bridges from general overview to the exact start condition (powering down and disconnecting the unit or preparing the work area before calibration begins).',
            jaCohesionNote: '第1文の「定期校正の目的」から第3文の「チャンバー蓋を開ける前の温度確認」へ移行する間に、「開始頻度（3か月ごと・振動感知時）と準備指示」を挟む D のみが導入と実作業を自然に接続します。',
            cohesionNoteMarks: [
              ['Sentence 1 states the benefit', 'cue'],
              ['Sentence 3 begins the hands-on step', 'cue'],
              ['Option D', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['定期校正の目的', 'cue'],
              ['チャンバー蓋を開ける前の温度確認', 'cue'],
              ['D', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'After completing the logbook entry, technicians may discard the distilled water down the laboratory sink.',
                trapTag: 'Sequence Order Trap',
                jaTrapTag: '手順順序の誤り',
                explain: 'Wrong: Describes post-calibration cleanup from the final paragraph before the procedure has even begun.',
                jaExplain: '誤り: 最終段落の記録後の後片付けを手順開始前の冒頭に入れると時系列が破綻します。',
                explainMarks: [
                  ['post-calibration cleanup', 'trap'],
                ],
                jaExplainMarks: [
                  ['時系列が破綻', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Replacement glass vials can be ordered through the Kestrel parts catalog using form number P-19.',
                trapTag: 'Off-Topic Catalog Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Ordering replacement vials interrupts the transition from calibration purpose to Step 1.',
                jaExplain: '誤り: 部品発注の案内を挟むと校正手順の開始への流れが途切れます。',
                explainMarks: [
                  ['interrupts the transition', 'trap'],
                ],
                jaExplainMarks: [
                  ['流れが途切れます', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'By contrast, older floor-standing models require manual tachometer readings from an external service vendor.',
                trapTag: 'Wrong Model Digression',
                jaTrapTag: '別機種への脱線',
                explain: 'Wrong: Comparing unrelated floor-standing models distracts from launching the KC-400 procedure.',
                jaExplain: '誤り: 別機種と外部業者点検の話は、KC-400 の手順導入として不適切です。',
                explainMarks: [
                  ['unrelated floor-standing models', 'trap'],
                ],
                jaExplainMarks: [
                  ['別機種', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Perform this ninety-second check every three months or whenever a rotor assembly is swapped.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Specifies when to run "this ninety-second check" (= calibration) right before the first operational step.',
                jaExplain: '正解: 冒頭の目的説明を受け、いつこの点検を実施すべきかを示して直後の最初の手順へ自然に繋ぎます。',
                explainMarks: [
                  ['"this ninety-second check"', 'answer'],
                  ['before the first operational step', 'cue'],
                ],
                jaExplainMarks: [
                  ['いつこの点検を実施すべきか', 'answer'],
                  ['最初の手順', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set3-b136',
            number: 136,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Demonstrative Summary Reference',
            jaSkillTag: '前文の配置内容を要約して指す指示限定詞',
            errorTag: 'Anaphoric Reference Mismatch',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Singular uncountable noun "symmetry" refers directly back to placing two matched tubes into opposite slots -> demonstrative determiner "this" ("this symmetry").',
            jaCohesionNote: '直前文の「対称スロットへの等量チューブ配置」を指し、単数不可算名詞 symmetry を受ける指示詞 this が正解です。',
            cohesionNoteMarks: [
              ['uncountable noun "symmetry"', 'cue'],
              ['"this"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['単数不可算名詞 symmetry', 'cue'],
              ['指示詞 this', 'answer'],
            ],
            l1Trap: 'Remember number agreement on demonstratives: "these" and "those" require plural nouns and cannot precede uncountable "symmetry".',
            jaL1Trap: '日本語「こうした対称性」に引かれて plural 用の these/those や「そのような」の such と迷いやすいですが、直前文の具体的な配置を直接受ける単数名詞前は this です。',
            l1TrapMarks: [
              ['"these" and "those" require plural nouns', 'cue'],
            ],
            jaL1TrapMarks: [
              ['these/those', 'trap'],
              ['単数名詞前', 'cue'],
              ['this', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'this',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Singular demonstrative "this" refers cleanly back to the opposing-slot tube placement described in Sentence 1.',
                jaExplain: '正解: 直前文で述べた対向スロット配置を this symmetry で的確に指し示します。',
                explainMarks: [
                  ['Singular demonstrative "this"', 'answer'],
                ],
                jaExplainMarks: [
                  ['this symmetry', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'these',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（複数用）',
                explain: 'Wrong: Plural determiner "these" cannot modify singular uncountable "symmetry".',
                jaExplain: '誤り: 複数の these は単数不可算名詞 symmetry の前には置けません。',
                explainMarks: [
                  ['Plural determiner "these"', 'trap'],
                ],
                jaExplainMarks: [
                  ['複数の these', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'those',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（複数用）',
                explain: 'Wrong: Plural "those" clashes grammatically with singular "symmetry".',
                jaExplain: '誤り: 複数用の those は単数名詞 symmetry と数が一致しません。',
                explainMarks: [
                  ['Plural "those"', 'trap'],
                ],
                jaExplainMarks: [
                  ['複数用の those', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'their',
                trapTag: 'Possessive Pronoun Trap',
                jaTrapTag: '所有格代名詞の誤用',
                explain: 'Wrong: In "Checking ___ symmetry", "their" would refer to the tubes themselves rather than the balanced arrangement, and "symmetry" here summarizes the two-tube placement ("this symmetry").',
                jaExplain: '誤り: チューブそのものではなく前文の「対称に配置すること」全体を指す指示語が必要で、意味がぼやけます。',
                explainMarks: [
                  ['summarizes the two-tube placement', 'cue'],
                ],
                jaExplainMarks: [
                  ['前文の「対称に配置すること」全体', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set3-b137',
            number: 137,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Time-Clause Present Simple for Future',
            jaSkillTag: '時を表す接続詞 Once 節内の現在形ルール',
            errorTag: 'Future-in-Time-Clause Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: 'Main clause uses future "will illuminate", while the subordinate time clause after "Once" must use present simple ("stabilizes") rather than "will stabilize".',
            jaCohesionNote: '主節が未来形 will illuminate でも、時・条件の副詞節(Once...)の中は現在形を使うルールにより、三単現の stabilizes が正解です。',
            cohesionNoteMarks: [
              ['"will illuminate"', 'cue'],
              ['after "Once"', 'cue'],
              ['"stabilizes"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['will illuminate', 'cue'],
              ['時・条件の副詞節(Once...)', 'cue'],
              ['stabilizes', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'will stabilize',
                trapTag: 'Future-in-Time-Clause Trap',
                jaTrapTag: '時・条件節の will 誤用',
                explain: 'Wrong: Future "will" is banned inside a subordinate time clause introduced by "Once".',
                jaExplain: '誤り: 時を表す Once 節の内部では未来の意味でも will は使えません。',
                explainMarks: [
                  ['Future "will" is banned', 'trap'],
                  ['"Once"', 'cue'],
                ],
                jaExplainMarks: [
                  ['Once 節', 'cue'],
                  ['will は使えません', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'stabilized',
                trapTag: 'Past Tense Mismatch',
                jaTrapTag: '過去時制の誤用',
                explain: 'Wrong: Past tense conflicts with the procedural imperative and future "will illuminate".',
                jaExplain: '誤り: 現在手順の説明と主節の will illuminate に過去形は合いません。',
                explainMarks: [
                  ['Past tense', 'trap'],
                  ['"will illuminate"', 'cue'],
                ],
                jaExplainMarks: [
                  ['過去形', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'stabilizes',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Present simple "stabilizes" agrees with singular "the rotor" inside the "Once" time clause.',
                jaExplain: '正解: 時を表す Once 節内で単数主語 the rotor に一致する現在形 stabilizes です。',
                explainMarks: [
                  ['Present simple "stabilizes"', 'answer'],
                  ['"Once" time clause', 'cue'],
                ],
                jaExplainMarks: [
                  ['現在形 stabilizes', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'stabilizing',
                trapTag: 'Missing Finite Verb',
                jaTrapTag: '述語動詞欠落',
                explain: 'Wrong: Bare "-ing" participle leaves the "Once"-clause without a finite verb.',
                jaExplain: '誤り: 分詞 stabilizing だけでは Once 節の述語動詞が欠落します。',
                explainMarks: [
                  ['without a finite verb', 'trap'],
                ],
                jaExplainMarks: [
                  ['述語動詞が欠落', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set3-b138',
            number: 138,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Compliance Documentation Verb',
            jaSkillTag: '監査記録を「保持する」ビジネス動詞',
            errorTag: 'Opposite Meaning Verb Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Diagnostic strips must be kept for "annual compliance audits" -> formal transitive verb "retain" (= keep/preserve).',
            jaCohesionNote: '年次コンプライアンス監査に備えて診断結果票を「保管・保持する」という意味を表す動詞 retain が正解です。',
            cohesionNoteMarks: [
              ['"annual compliance audits"', 'cue'],
              ['"retain"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['年次コンプライアンス監査', 'cue'],
              ['retain', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'discard',
                trapTag: 'Opposite Meaning Trap',
                jaTrapTag: '逆意味（破棄する）',
                explain: 'Wrong: "discard" means to throw away, contradicting "for annual compliance audits".',
                jaExplain: '誤り: discard（廃棄する）は「年次監査のために」という目的と正反対です。',
                explainMarks: [
                  ['throw away', 'trap'],
                  ['"for annual compliance audits"', 'cue'],
                ],
                jaExplainMarks: [
                  ['廃棄する', 'trap'],
                  ['年次監査', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'retain',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Formal verb "retain" (= keep on file) pairs naturally with compliance records.',
                jaExplain: '正解: 監査証憑や記録を「手元に保管する」を表すフォーマルな動詞 retain です。',
                explainMarks: [
                  ['Formal verb "retain"', 'answer'],
                ],
                jaExplainMarks: [
                  ['動詞 retain', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'dissolve',
                trapTag: 'Lab-Context Distractor',
                jaTrapTag: '場面連想（溶かす）の罠',
                explain: 'Wrong: "dissolve" applies to chemical solutions, not paper diagnostic strips.',
                jaExplain: '誤り: dissolve（溶かす）は実験室という場面からの連想語で、紙の記録票には不適です。',
                explainMarks: [
                  ['chemical solutions', 'trap'],
                ],
                jaExplainMarks: [
                  ['連想語', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'vacate',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（退去する）',
                explain: 'Wrong: "vacate" means to leave a room or position, not preserve a document.',
                jaExplain: '誤り: vacate は場所や役職を「明け渡す」意味であり、記録票には使えません。',
                explainMarks: [
                  ['leave a room', 'trap'],
                ],
                jaExplainMarks: [
                  ['明け渡す', 'trap'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // WAVE 2 (Sets 4-6): Disguised Cross-Sentence Flow & Multi-Clause Anchors
  // =========================================================================
  {
    id: 'prac-p6-set4',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '650-860',
    targetSeconds: 240,
    title: 'IT Security Notices & Donor Correspondence',
    jaTitle: 'ITセキュリティ通達と法人協賛礼状',
    summary: 'Solve an internal IT security memo and a museum sponsorship letter (8 blanks total), featuring passive modals, anaphoric pronouns, and closing-paragraph insertion.',
    jaSummary: '社内ITセキュリティ通達と博物館の法人協賛礼状（全8問）。助動詞＋受動態・指示代名詞・最終段落の文挿入を演習します。',
    remedialLessonId: 'r6-bidirectional-insertion',
    groups: [
      {
        id: 'prac-p6-set4-g1',
        range: [131, 134],
        doc: {
          genre: 'memo',
          tabLabel: 'Memo',
          title: 'Mandatory Hardware Security Keys and Login Verification Rollout',
          meta: [
            ['To', 'All Tamarack Engineering Group Personnel'],
            ['From', 'Information Security Office <infosec@tamarackeng.com>'],
            ['Date', 'October 6'],
            ['Subject', 'Transition to Physical Multi-Factor Authentication Keys'],
          ],
          paragraphs: [
            [
              'Following an industry-wide surge in targeted credential-theft campaigns, Tamarack Engineering Group is strengthening sign-in protections to ',
              { blank: 131 },
              ' proprietary structural schematics and client bid records hosted on our cloud repositories. Effective October 24, SMS verification codes will be retired in favor of encrypted USB hardware security keys.',
            ],
            [
              {
                cohesion: true,
                text: 'Beginning Monday, October 13, IT support technicians will distribute pocket-sized USB security keys from the third-floor service counter between 9:00 A.M. and 4:00 P.M.',
              },
              ' ',
              { blank: 132 },
              ' ',
              {
                cohesion: true,
                text: 'Regardless of how you obtain the device, please pair it with your staff directory profile before the October 24 enforcement cutoff.',
              },
            ],
            [
              'To enforce uniform network protection across active project sites, unregistered laptops will automatically ',
              { blank: 133 },
              ' from accessing internal design servers starting at 8:00 A.M. on October 25. Project managers should verify that visiting field engineers complete enrollment prior to their next site upload.',
            ],
            [
              "Finally, please remain alert during our upcoming autumn awareness drills. Should you receive an unexpected login approval prompt on your work phone, do not tap 'Approve.' ",
              { blank: 134 },
              ', deny the notification and alert the Security Operations Desk immediately at extension 7720.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set4-b131',
            number: 131,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Security Context Verb Precision',
            jaSkillTag: 'セキュリティ文脈の動詞選択',
            errorTag: 'Verb Meaning Polarity Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: 'Strengthening sign-in protections against credential theft aims to protect confidential schematics and bid records -> "safeguard".',
            jaCohesionNote: '不正ログイン対策としてログイン保護を強化する目的なので、機密図面や入札記録を「保護する」を表す safeguard が正解です。',
            cohesionNoteMarks: [
              ['against credential theft', 'cue'],
              ['"safeguard"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['保護を強化する目的', 'cue'],
              ['safeguard', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'disclose',
                trapTag: 'Opposite Meaning Trap',
                jaTrapTag: '逆意味（開示する）',
                explain: 'Wrong: "disclose" means to reveal or make public, the exact opposite of protecting proprietary engineering data.',
                jaExplain: '誤り: disclose は「公表・開示する」という意味で、機密保護の目的と正反対です。',
                explainMarks: [
                  ['exact opposite', 'trap'],
                ],
                jaExplainMarks: [
                  ['正反対', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'overlook',
                trapTag: 'Opposite Meaning Trap',
                jaTrapTag: '逆意味（見落とす）',
                explain: 'Wrong: "overlook" means to ignore or fail to notice, contradicting the security mission.',
                jaExplain: '誤り: overlook は「見落とす・黙認する」であり、セキュリティ強化に反します。',
                explainMarks: [
                  ['fail to notice', 'trap'],
                ],
                jaExplainMarks: [
                  ['見落とす', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'safeguard',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Formal transitive verb "safeguard" (= protect from unauthorized access) collocates cleanly with proprietary records.',
                jaExplain: '正解: 機密データを不正アクセスから「保護する」という意味の他動詞 safeguard です。',
                explainMarks: [
                  ['Formal transitive verb "safeguard"', 'answer'],
                ],
                jaExplainMarks: [
                  ['他動詞 safeguard', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'postpone',
                trapTag: 'Object Collocation Trap',
                jaTrapTag: '目的語不適合',
                explain: 'Wrong: "postpone" delays scheduled events, not static files like schematics and bid records.',
                jaExplain: '誤り: postpone は予定を延期する動詞であり、図面や記録ファイルを目的語に取れません。',
                explainMarks: [
                  ['delays scheduled events', 'trap'],
                ],
                jaExplainMarks: [
                  ['予定を延期する', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set4-b132',
            number: 132,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Sentence Insertion',
            jaSkillTag: '前後アンカーで解く一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Forward Anchor = "Regardless of how you obtain the device" requires a SECOND acquisition method alongside Sentence 1\'s third-floor counter pickup; Option D supplies courier delivery and links backward via "theirs".',
            jaCohesionNote: '直後文の "Regardless of how you obtain the device"（どの方法で入手しても）を成立させるには2つ目の入手経路が必要。窓口配布に続けてリモート社員への郵送(theirs = キー)を補う D のみが一致します。',
            cohesionNoteMarks: [
              ['"Regardless of how you obtain the device"', 'cue'],
              ['SECOND acquisition method', 'answer'],
              ['"theirs"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['Regardless of how you obtain the device', 'cue'],
              ['2つ目の入手経路', 'answer'],
              ['D', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Visitors touring the Seattle laboratories must continue signing in at the lobby reception desk.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Visitor lobby rules neither reference USB security keys nor supply a second way to obtain the device.',
                jaExplain: '誤り: 来客の受付ルールは社員のUSBキー入手方法と無関係で、直後文に結びつきません。',
                explainMarks: [
                  ['Visitor lobby rules', 'trap'],
                ],
                jaExplainMarks: [
                  ['来客の受付ルール', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Several legacy desktop printers on the third floor will also be replaced during that week.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Printer replacements are unrelated to USB key distribution and break "Regardless of how you obtain the device".',
                jaExplain: '誤り: プリンター交換の話は認証キーの入手方法とは無関係です。',
                explainMarks: [
                  ['"Regardless of how you obtain the device"', 'cue'],
                ],
                jaExplainMarks: [
                  ['入手方法', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'The legacy SMS verification platform had been supplied by an outside vendor since 2019.',
                trapTag: 'Historical Digression Trap',
                jaTrapTag: '過去情報への脱線',
                explain: 'Wrong: Historical detail about the retired SMS vendor does not create a second method of receiving the new key.',
                jaExplain: '誤り: 旧SMS業者の経歴では、新しい認証キーの受取方法に繋がりません。',
                explainMarks: [
                  ['retired SMS vendor', 'trap'],
                ],
                jaExplainMarks: [
                  ['旧SMS業者', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Remote employees outside headquarters will receive theirs via tracked overnight courier by Wednesday.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "theirs" links backward to "USB security keys", and courier delivery supplies the second acquisition channel bridged by "Regardless of how you obtain the device".',
                jaExplain: '正解: theirs で認証キーを受けつつリモート社員向け郵送経路を示すことで、直後文の「入手方法にかかわらず」と完璧に噛み合います。',
                explainMarks: [
                  ['"theirs"', 'answer'],
                  ['second acquisition channel', 'answer'],
                ],
                jaExplainMarks: [
                  ['theirs', 'answer'],
                  ['入手方法にかかわらず', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set4-b133',
            number: 133,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Passive Modal Voice',
            jaSkillTag: '助動詞 will + 副詞 + 受動態の判定',
            errorTag: 'Active vs. Passive Modal Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Subject "unregistered laptops" receives the restriction (cannot restrict something else), and "from accessing" lacks a direct object before it -> passive modal "will automatically be restricted".',
            jaCohesionNote: '主語の「未登録ノートPC」はアクセスを制限される側であり、空所直後に目的語もないため、助動詞 will に続く受動態原形 be restricted が正解です。',
            cohesionNoteMarks: [
              ['"unregistered laptops"', 'cue'],
              ['"will automatically be restricted"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['未登録ノートPC', 'cue'],
              ['目的語もない', 'cue'],
              ['be restricted', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'restrict',
                trapTag: 'Active Voice Trap',
                jaTrapTag: '能動態の誤用',
                explain: 'Wrong: Active "will restrict" requires a direct object and wrongly makes laptops the agent imposing limits.',
                jaExplain: '誤り: 能動態 restrict では直後に目的語が欠け、PCが自ら何かを制限する不自然な意味になります。',
                explainMarks: [
                  ['Active "will restrict"', 'trap'],
                ],
                jaExplainMarks: [
                  ['能動態 restrict', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'be restricted',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Passive modal "will automatically be restricted from accessing" matches unregistered laptops being blocked.',
                jaExplain: '正解: 「サーバー接続を自動的に制限される」という受動表現 be restricted from〜 です。',
                explainMarks: [
                  ['Passive modal', 'answer'],
                  ['"will automatically be restricted from accessing"', 'answer'],
                ],
                jaExplainMarks: [
                  ['be restricted from', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'restricting',
                trapTag: 'Participle After Modal Trap',
                jaTrapTag: '助動詞直後の分詞誤用',
                explain: 'Wrong: Bare "-ing" form cannot follow auxiliary "will" without "be".',
                jaExplain: '誤り: 助動詞 will の後ろに be なしで分詞 restricting は置けません。',
                explainMarks: [
                  ['without "be"', 'trap'],
                ],
                jaExplainMarks: [
                  ['be なしで分詞', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'have restricted',
                trapTag: 'Active Perfect Modal Trap',
                jaTrapTag: '能動完了形の罠',
                explain: 'Wrong: Active future perfect lacks an object and conflicts with the passive meaning.',
                jaExplain: '誤り: 能動の未来完了は目的語を欠き、制限される側という文意に反します。',
                explainMarks: [
                  ['lacks an object', 'trap'],
                ],
                jaExplainMarks: [
                  ['目的語を欠き', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set4-b134',
            number: 134,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Replacement Transition After Negative Command',
            jaSkillTag: '否定命令に続いて代替行動を導く接続副詞',
            errorTag: 'Result vs. Replacement Connector Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: '"do not tap \'Approve.\' ___, deny the notification..." follows the classic replacement frame ("Do not X. Instead, do Y.") -> "Instead".',
            jaCohesionNote: '直前の「Approve を押さないでください」という否定命令を受け、「代わりに(Instead)拒否して通報してください」と代替行動を示すため Instead が正解です。',
            cohesionNoteMarks: [
              ['"Do not X. Instead, do Y."', 'cue'],
              ['"Instead"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['否定命令', 'cue'],
              ['代替行動', 'cue'],
              ['Instead', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Instead',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Directly follows negative imperative "do not tap \'Approve\'" to introduce the required alternative action.',
                jaExplain: '正解: 禁止行動の代わりに取るべき正しい手順を導く接続副詞 Instead です。',
                explainMarks: [
                  ['alternative action', 'answer'],
                ],
                jaExplainMarks: [
                  ['接続副詞 Instead', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'Furthermore',
                trapTag: 'Additive Logic Trap',
                jaTrapTag: '追加接続詞の誤用',
                explain: 'Wrong: "Furthermore" adds another point rather than substituting a correct action for a prohibited one.',
                jaExplain: '誤り: 「さらに」という追加の副詞では、禁止行為から正しい対処への切り替えになりません。',
                explainMarks: [
                  ['adds another point', 'trap'],
                ],
                jaExplainMarks: [
                  ['追加の副詞', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'Therefore',
                trapTag: 'Causal Result Trap',
                jaTrapTag: '因果結果の誤用',
                explain: 'Wrong: "Therefore" signals a logical outcome rather than a replacement step after "do not tap".',
                jaExplain: '誤り: 「したがって」という因果の結果ではなく、別の行動を取れという置き換えの指示です。',
                explainMarks: [
                  ['logical outcome', 'trap'],
                ],
                jaExplainMarks: [
                  ['因果の結果', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Meanwhile',
                trapTag: 'Simultaneity Trap',
                jaTrapTag: '同時進行の誤用',
                explain: 'Wrong: "Meanwhile" describes two simultaneous events, not replacing one user action with another.',
                jaExplain: '誤り: Meanwhile は別々の出来事の同時進行を表し、手順の置き換えには不適です。',
                explainMarks: [
                  ['two simultaneous events', 'trap'],
                ],
                jaExplainMarks: [
                  ['同時進行', 'trap'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set4-g2',
        range: [135, 138],
        doc: {
          genre: 'letter',
          tabLabel: 'Letter',
          title: 'Corporate Patron Preview Invitation & Sponsorship Acknowledgment',
          meta: [
            ['Date', 'September 22'],
            ['To', 'Ms. Angela Whitfield, Vice President, Crestview Holdings'],
            ['From', 'Arthur Pellegrini, Development Director, Maplewood Heritage Museum'],
            ['Contact', 'patron@maplewoodmuseum.org'],
          ],
          paragraphs: [
            ['Dear Ms. Whitfield,'],
            [
              'On behalf of the Maplewood Heritage Museum trustees, I extend our warmest thanks for Crestview Holdings\' renewed sponsorship of our Regional Industrial Photography Gallery. Over the past three years, your corporate grant ',
              { blank: 135 },
              ' our curatorial staff to digitize and preserve more than four thousand archival glass-plate negatives.',
            ],
            [
              'We are delighted to invite you and up to six senior colleagues to an exclusive evening preview of the newly restored Maritime Commerce Wing on Thursday, October 16. Please let us know how many guests will attend so our events team can reserve ',
              { blank: 136 },
              ' in the museum courtyard pavilion.',
            ],
            [
              'Complimentary valet parking will be available outside the North Carriage Entrance starting at 6:00 P.M. All corporate patrons are also ',
              { blank: 137 },
              ' for a private curator-led tour of our conservation laboratory prior to the reception.',
            ],
            [
              'Simply reply to this message or contact our patron desk by October 9 to confirm your party. ',
              { blank: 138 },
              '',
            ],
            ['With sincere appreciation, Arthur Pellegrini'],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set4-b135',
            number: 135,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Duration Anchor Present Perfect',
            jaSkillTag: '継続期間 Over the past three years と現在完了',
            errorTag: 'Perfect Timeline Mismatch',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Time marker "Over the past three years" tracks an ongoing achievement continuing up to the present acknowledgment letter -> present perfect "has enabled".',
            jaCohesionNote: '「過去3年間にわたり現在まで」という継続期間を示す Over the past three years と共起するのは現在完了 has enabled です。',
            cohesionNoteMarks: [
              ['"Over the past three years"', 'cue'],
              ['"has enabled"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['Over the past three years', 'cue'],
              ['現在完了 has enabled', 'answer'],
            ],
            l1Trap: 'Do not confuse "for the past three years" / "over the past three years" (continuing to now -> present perfect) with finished past markers like "three years ago" (simple past).',
            jaL1Trap: 'three years ago なら過去形ですが、over the past three years（過去3年間ずっと）は現在とのつながりを示すため現在完了が定石です。',
            l1TrapMarks: [
              ['present perfect', 'answer'],
              ['"three years ago"', 'trap'],
            ],
            jaL1TrapMarks: [
              ['three years ago', 'trap'],
              ['over the past three years', 'cue'],
              ['現在完了', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'enables',
                trapTag: 'Present Simple Duration Trap',
                jaTrapTag: '現在形と継続期間の衝突',
                explain: 'Wrong: Present simple "enables" does not express a cumulative three-year span up to now.',
                jaExplain: '誤り: 現在形では「過去3年間にわたり実現してきた」という継続の完了を表せません。',
                explainMarks: [
                  ['three-year span', 'cue'],
                ],
                jaExplainMarks: [
                  ['継続の完了', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'has enabled',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Present perfect "has enabled" pairs directly with "Over the past three years" and singular "your corporate grant".',
                jaExplain: '正解: Over the past three years と単数主語 your corporate grant に完全一致する現在完了です。',
                explainMarks: [
                  ['Present perfect "has enabled"', 'answer'],
                  ['"Over the past three years"', 'cue'],
                ],
                jaExplainMarks: [
                  ['Over the past three years', 'cue'],
                  ['現在完了', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'will enable',
                trapTag: 'Future Tense Mismatch',
                jaTrapTag: '未来時制の誤用',
                explain: 'Wrong: Future tense clashes directly with the past-to-present marker "Over the past three years".',
                jaExplain: '誤り: 「過去3年間」という時間表現に未来形 will enable は矛盾します。',
                explainMarks: [
                  ['clashes directly', 'trap'],
                ],
                jaExplainMarks: [
                  ['矛盾', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'is enabling',
                trapTag: 'Progressive Tense Mismatch',
                jaTrapTag: '現在進行形の誤用',
                explain: 'Wrong: Present progressive does not pair naturally with the multi-year cumulative span "Over the past three years".',
                jaExplain: '誤り: 3年間の累積成果を表す Over the past three years に現在進行形は不自然です。',
                explainMarks: [
                  ['cumulative span', 'cue'],
                ],
                jaExplainMarks: [
                  ['現在進行形は不自然', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set4-b136',
            number: 136,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Anaphoric Noun Phrase Reference',
            jaSkillTag: '前出の「招待席・場所」を受ける複数指示代名詞',
            errorTag: 'Pronoun Antecedent Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Sentence 1 asks "how many guests will attend"; Sentence 2 refers to reserving seating for those attending guests in the courtyard pavilion -> "seats for them".',
            jaCohesionNote: '直前の「何名のゲストが出席されるか」を受け、人数に応じた中庭パビリオンの「人数分の席(seats for them)」を選ぶ照応問題です。',
            cohesionNoteMarks: [
              ['"how many guests will attend"', 'cue'],
              ['"seats for them"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['何名のゲスト', 'cue'],
              ['seats for them', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'one for it',
                trapTag: 'Singular Pronoun Trap',
                jaTrapTag: '単数代名詞の罠',
                explain: 'Wrong: "it" is singular and cannot refer to "how many guests" (or "you and up to six senior colleagues").',
                jaExplain: '誤り: 単数代名詞 it は複数の出席予定者(guests)を受けられません。',
                explainMarks: [
                  ['singular', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数代名詞 it', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'each of it',
                trapTag: 'Ungrammatical Pronoun Trap',
                jaTrapTag: '代名詞文法誤り',
                explain: 'Wrong: "each of" requires a plural pronoun ("them"), not singular "it".',
                jaExplain: '誤り: each of の後ろに単数 it は置けません。',
                explainMarks: [
                  ['requires a plural pronoun', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数 it', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'those of yours',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '指示内容不適合',
                explain: 'Wrong: "those of yours" lacks a plural noun antecedent earlier in the sentence ("reserve those of yours" is unidiomatic).',
                jaExplain: '誤り: 前文に「あなたの〜たち」と受けるべき複数名詞がなく不自然です。',
                explainMarks: [
                  ['lacks a plural noun antecedent', 'trap'],
                ],
                jaExplainMarks: [
                  ['不自然', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'seats for them',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Plural pronoun "them" refers cleanly to the attending guests, completing "reserve seats for them".',
                jaExplain: '正解: 複数代名詞 them が出席予定のゲストを受け、「人数分の席を確保する」と自然に接続します。',
                explainMarks: [
                  ['Plural pronoun "them"', 'answer'],
                  ['attending guests', 'cue'],
                ],
                jaExplainMarks: [
                  ['複数代名詞 them', 'answer'],
                  ['ゲスト', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set4-b137',
            number: 137,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Privilege Adjective Collocation',
            jaSkillTag: '特典資格を表す形容詞 eligible for',
            errorTag: 'Preposition-Adjective Collocation Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'A',
            cohesionNote: 'Followed by "for a private curator-led tour" -> "eligible for" (= qualified to receive a benefit) is the exact workplace/patron collocation.',
            jaCohesionNote: '直後の前置詞 for と組み、「特別ツアーの対象・資格がある」を表す定番表現 eligible for が正解です。',
            cohesionNoteMarks: [
              ['"for a private curator-led tour"', 'cue'],
              ['"eligible for"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['前置詞 for', 'cue'],
              ['eligible for', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'eligible',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "eligible for [a tour]" means qualified to participate in the private curator-led tour.',
                jaExplain: '正解: eligible for〜（〜の対象・資格がある）という頻出コロケーションです。',
                explainMarks: [
                  ['"eligible for [a tour]"', 'answer'],
                ],
                jaExplainMarks: [
                  ['eligible for', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'generous',
                trapTag: 'Word-Field Distractor',
                jaTrapTag: '文脈連想（寛大な）の罠',
                explain: 'Wrong: Although the letter thanks a generous sponsor, "generous for a tour" is ungrammatical.',
                jaExplain: '誤り: 寄付への感謝文脈から「寛大な」に引きずられますが、are generous for a tour は語法として不適です。',
                explainMarks: [
                  ['"generous for a tour" is ungrammatical', 'trap'],
                ],
                jaExplainMarks: [
                  ['語法として不適', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'provisional',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（暫定的な）',
                explain: 'Wrong: "provisional" means temporary or conditional and does not pair with "for a private tour".',
                jaExplain: '誤り: provisional（暫定的な）はツアー参加資格を表す形容詞として合いません。',
                explainMarks: [
                  ['temporary or conditional', 'trap'],
                ],
                jaExplainMarks: [
                  ['暫定的な', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'reluctant',
                trapTag: 'Polarity Trap',
                jaTrapTag: '意味不整合（気が進まない）',
                explain: 'Wrong: "reluctant" means unwilling and clashes with offering a patron benefit.',
                jaExplain: '誤り: reluctant（乗り気でない）では協賛企業への特典案内に反します。',
                explainMarks: [
                  ['unwilling', 'trap'],
                ],
                jaExplainMarks: [
                  ['乗り気でない', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set4-b138',
            number: 138,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Closing-Paragraph Insertion',
            jaSkillTag: '結び段落を締める一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Sentence 1 asks Ms. Whitfield to RSVP by October 9. Closing Option C confirms what happens next after confirming (sending digital entry passes and valet directions).',
            jaCohesionNote: '直前文の「10月9日までに返事をお願いする」という出欠確認を受け、確認後に送付される電子入場パスと係員駐車の案内で礼状を自然に締めくくる C が正解です。',
            cohesionNoteMarks: [
              ['RSVP by October 9', 'cue'],
              ['Option C', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['出欠確認', 'cue'],
              ['電子入場パスと係員駐車', 'answer'],
              ['C', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Annual museum membership cards must be renewed in person at the downtown municipal tax office.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Municipal tax-office renewals are completely unrelated to the corporate preview RSVP.',
                jaExplain: '誤り: 市役所での会員更新という無関係な話で、前文のRSVP確認と断絶しています。',
                explainMarks: [
                  ['completely unrelated', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係な話', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Unfortunately, the Maritime Commerce Wing will remain closed to all visitors until late November.',
                trapTag: 'Passage Contradiction Trap',
                jaTrapTag: '本文内容との矛盾',
                explain: 'Wrong: Contradicts Paragraph 2, which invites Ms. Whitfield to preview that wing on October 16.',
                jaExplain: '誤り: 10月16日に同展示棟の先行内覧会へ招待している本文と真っ向から矛盾します。',
                explainMarks: [
                  ['Contradicts Paragraph 2', 'trap'],
                ],
                jaExplainMarks: [
                  ['矛盾', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'Upon receiving your response, we will send digital entry passes and parking directions.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Follows directly from "confirm your party" ("Upon receiving your response") and closes the invitation cleanly.',
                jaExplain: '正解: 直前の「出席連絡」を Upon receiving your response で受け、招待状の結びとして自然な後続案内を提示します。',
                explainMarks: [
                  ['"confirm your party"', 'cue'],
                  ['"Upon receiving your response"', 'answer'],
                ],
                jaExplainMarks: [
                  ['Upon receiving your response', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'The museum gift shop also stocks reproduction prints of nineteenth-century harbor maps and postcards.',
                trapTag: 'Register & Topic Shift',
                jaTrapTag: '唐突な話題転換',
                explain: 'Wrong: Advertising gift-shop postcards after an RSVP deadline fails to close the patron letter coherently.',
                jaExplain: '誤り: 出欠確認の直後に売店の商品紹介を入れると手紙の結びとして不自然です。',
                explainMarks: [
                  ['Advertising gift-shop postcards', 'trap'],
                ],
                jaExplainMarks: [
                  ['不自然', 'trap'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SET 5 (Wave 2, 730-900): Article + Advertisement (closing #134, opening #135)
  // =========================================================================
  {
    id: 'prac-p6-set5',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '730-900',
    targetSeconds: 240,
    title: 'Industry Profiles & Commercial Offers',
    jaTitle: '業界特集記事と法人向け製品プロモーション',
    summary: 'Complete a trade magazine company profile and a commercial solar microgrid advertisement (8 blanks total), featuring past-vs-perfect shifts, resultative adverbs, and summary-noun cohesion.',
    jaSummary: '精密光学メーカーの特集記事と法人向け太陽光システムの広告（全8問）。創業時制と現在完了の対比・結果を表す thereby・要約名詞の照応を演習します。',
    remedialLessonId: 'r6-tense-lexical-flow',
    groups: [
      {
        id: 'prac-p6-set5-g1',
        range: [131, 134],
        doc: {
          genre: 'article',
          tabLabel: 'Article',
          title: 'From Planetarium Prisms to Vineyard Drones: Inside Granite Peak Precision Optics',
          meta: [
            ['Publication', 'Pacific Industrial Quarterly'],
            ['Section', 'Regional Manufacturer Spotlight'],
            ['Issue', 'Autumn Edition'],
          ],
          paragraphs: [
            [
              'Founded in 1994 as a four-person lens-grinding workshop in Boise, Granite Peak Precision Optics originally ',
              { blank: 131 },
              ' custom viewing prisms for regional planetariums and university observatories. Over the past decade, however, the firm has ',
              { blank: 132 },
              ' diversified into multispectral camera lenses mounted on agricultural inspection drones.',
            ],
            [
              "Weighing less than 180 grams, Granite Peak's latest optical modules enable orchard managers to detect crop moisture stress days before visible wilting occurs, ",
              { blank: 133 },
              ' helping growers cut irrigation waste by nearly thirty percent during dry summers. Every glass element is ground and coated in-house to withstand dust, sudden altitude drops, and wide temperature swings.',
            ],
            [
              {
                cohesion: true,
                text: 'To keep pace with rising export orders from vineyards in Chile and New Zealand, Granite Peak broke ground last spring on a clean-room coating annex beside its main Boise plant.',
              },
              ' ',
              { blank: 134 },
              ' ',
              {
                cohesion: true,
                text: 'Company president Hannah Sorensen noted that the added capacity will also allow the workshop to hire twenty-four newly trained optical apprentices over the next two years.',
              },
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set5-b131',
            number: 131,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Historical Past Simple Contrast',
            jaSkillTag: '創業期(1994年)と現在完了の対比時制',
            errorTag: 'Past vs. Present Perfect Timeline Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: '"Founded in 1994 ... originally" anchors Sentence 1 in the firm\'s early history, contrasting with "Over the past decade, however, the firm has..." -> simple past "supplied".',
            jaCohesionNote: 'Founded in 1994 と originally が過去の創業期を示し、次文の Over the past decade, however（ここ10年で）と対比されているため過去形 supplied が確定します。',
            cohesionNoteMarks: [
              ['"Founded in 1994 ... originally"', 'cue'],
              ['"supplied"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['Founded in 1994', 'cue'],
              ['originally', 'cue'],
              ['過去形 supplied', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'supplies',
                trapTag: 'Present Tense Mismatch',
                jaTrapTag: '現在時制の誤用',
                explain: 'Wrong: Present simple conflicts with the 1994 founding anchor and "originally".',
                jaExplain: '誤り: 現在形 supplies は「1994年創業で当初は」という過去の時間軸と矛盾します。',
                explainMarks: [
                  ['1994 founding anchor', 'cue'],
                ],
                jaExplainMarks: [
                  ['過去の時間軸', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'will supply',
                trapTag: 'Future Tense Mismatch',
                jaTrapTag: '未来時制の誤用',
                explain: 'Wrong: Future tense is incompatible with the 1994 historical description.',
                jaExplain: '誤り: 未来形は1994年創業当時の実績説明に合いません。',
                explainMarks: [
                  ['1994 historical description', 'cue'],
                ],
                jaExplainMarks: [
                  ['1994年創業当時', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'has supplied',
                trapTag: 'Present Perfect Anchor Clash',
                jaTrapTag: '現在完了と過去限定の衝突',
                explain: 'Wrong: Present perfect clashes with "originally", which describes an earlier phase before diversifying.',
                jaExplain: '誤り: 現在完了は「当初は〜していた（その後多角化した）」という過去限定の対比に合いません。',
                explainMarks: [
                  ['clashes with "originally"', 'trap'],
                ],
                jaExplainMarks: [
                  ['過去限定の対比', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'supplied',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Simple past "supplied" anchors the firm\'s 1994 origin cleanly before Sentence 2 shifts to the past decade.',
                jaExplain: '正解: 1994年創業当時の事業内容を述べる過去形 supplied です。',
                explainMarks: [
                  ['Simple past "supplied"', 'answer'],
                ],
                jaExplainMarks: [
                  ['過去形 supplied', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set5-b132',
            number: 132,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Adverb Between Auxiliary and Participle',
            jaSkillTag: '完了形 has + [副詞] + 過去分詞の語順',
            errorTag: 'Auxiliary-Adverb-Participle Word Form Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'A',
            cohesionNote: 'Auxiliary "has" + past participle "diversified" already form a complete verb phrase; only the manner adverb "successfully" fits inside.',
            jaCohesionNote: 'has と過去分詞 diversified の間に挟んで動作を修飾できるのは副詞 successfully のみです。',
            cohesionNoteMarks: [
              ['"has" + past participle "diversified"', 'cue'],
              ['"successfully"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['has', 'cue'],
              ['diversified', 'cue'],
              ['副詞 successfully', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'successfully',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Adverb "successfully" modifies the past participle "diversified" inside "has successfully diversified".',
                jaExplain: '正解: 「多角化に成功した」と過去分詞を修飾する副詞 successfully です。',
                explainMarks: [
                  ['Adverb "successfully"', 'answer'],
                ],
                jaExplainMarks: [
                  ['副詞 successfully', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'successful',
                trapTag: 'Adjective Form Trap',
                jaTrapTag: '形容詞の誤用',
                explain: 'Wrong: Adjective "successful" cannot modify the verb element "diversified".',
                jaExplain: '誤り: 形容詞 successful は動詞要素 diversified を修飾できません。',
                explainMarks: [
                  ['Adjective "successful"', 'trap'],
                ],
                jaExplainMarks: [
                  ['形容詞 successful', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'success',
                trapTag: 'Noun Form Trap',
                jaTrapTag: '名詞の誤用',
                explain: 'Wrong: Noun "success" cannot sit between auxiliary "has" and participle "diversified".',
                jaExplain: '誤り: 名詞 success は助動詞 has と過去分詞の間に入れません。',
                explainMarks: [
                  ['Noun "success"', 'trap'],
                ],
                jaExplainMarks: [
                  ['名詞 success', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'succeed',
                trapTag: 'Double-Verb Trap',
                jaTrapTag: '動詞重複の誤用',
                explain: 'Wrong: Base verb "succeed" collides ungrammatically with both "has" and "diversified".',
                jaExplain: '誤り: 動詞原形 succeed を has と過去分詞の間に置くことはできません。',
                explainMarks: [
                  ['Base verb "succeed"', 'trap'],
                ],
                jaExplainMarks: [
                  ['動詞原形 succeed', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set5-b133',
            number: 133,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Resultative Adverb + Participial Clause',
            jaSkillTag: '分詞句の前に置いて結果を導く副詞 thereby',
            errorTag: 'Conjunction vs. Resultative Adverb Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Followed by the participial phrase "helping growers cut irrigation waste" (no subject + finite verb), expressing the positive result of early stress detection -> "thereby".',
            jaCohesionNote: '直後は主語＋定動詞のない分詞句 helping growers... であり、早期検知の「結果として」節水を助けることを表す副詞 thereby が正解です。',
            cohesionNoteMarks: [
              ['participial phrase "helping growers cut irrigation waste"', 'cue'],
              ['"thereby"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['分詞句 helping growers...', 'cue'],
              ['副詞 thereby', 'answer'],
            ],
            l1Trap: '"Whereas" and "unless" are conjunctions requiring a full S+V clause; only the adverb "thereby" pairs naturally before "-ing" here.',
            jaL1Trap: 'whereas や unless は接続詞のため後ろに S+V が必要です。コンマの後ろの -ing 形と直結して結果を示す thereby + V-ing は Part 6/5 の高得点定石です。',
            l1TrapMarks: [
              ['requiring a full S+V clause', 'cue'],
              ['"thereby"', 'answer'],
            ],
            jaL1TrapMarks: [
              ['whereas や unless', 'trap'],
              ['thereby + V-ing', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'despite',
                trapTag: 'Contrast Logic Trap',
                jaTrapTag: '逆接の誤用',
                explain: 'Wrong: Concessive "despite" reverses the positive cause-and-effect link between early detection and saving water.',
                jaExplain: '誤り: 逆接の前置詞 despite では「早期検知にもかかわらず節水を助ける」と論理が矛盾します。',
                explainMarks: [
                  ['reverses the positive cause-and-effect link', 'trap'],
                ],
                jaExplainMarks: [
                  ['論理が矛盾', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'whereas',
                trapTag: 'Conjunction Without Clause Trap',
                jaTrapTag: '節欠落の接続詞罠',
                explain: 'Wrong: Contrast conjunction "whereas" requires a full subject-verb clause and signals opposition rather than result.',
                jaExplain: '誤り: 対比の接続詞 whereas は後ろに S+V 節が必要で、意味も結果ではありません。',
                explainMarks: [
                  ['requires a full subject-verb clause', 'trap'],
                ],
                jaExplainMarks: [
                  ['S+V 節が必要', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'thereby',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Formal resultative adverb "thereby" pairs idiomatically with "-ing" ("thereby helping growers").',
                jaExplain: '正解: thereby + V-ing で「それによって〜を助ける」という結果関係を表します。',
                explainMarks: [
                  ['resultative adverb "thereby"', 'answer'],
                  ['"thereby helping growers"', 'cue'],
                ],
                jaExplainMarks: [
                  ['thereby + V-ing', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'unless',
                trapTag: 'Conjunction & Meaning Trap',
                jaTrapTag: '否定条件接続詞の誤用',
                explain: 'Wrong: Conditional conjunction "unless" requires a finite clause and makes no sense before "helping growers".',
                jaExplain: '誤り: 否定条件の unless は節を必要とし、分詞句の直前で結果を表す用法はありません。',
                explainMarks: [
                  ['requires a finite clause', 'trap'],
                ],
                jaExplainMarks: [
                  ['節を必要とし', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set5-b134',
            number: 134,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Closing-Paragraph Bidirectional Insertion',
            jaSkillTag: '最終段落の前後アンカー文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Backward Lock = "clean-room coating annex" -> "that expansion". Forward Lock = "the added capacity" -> "annual lens output is projected to increase by sixty percent".',
            jaCohesionNote: '直前文の clean-room coating annex を that expansion で受け、直後文の the added capacity の具体値である「生産量60%増見込み」を導入する B のみが一致します。',
            cohesionNoteMarks: [
              ['"that expansion"', 'answer'],
              ['"the added capacity"', 'cue'],
              ['increase by sixty percent', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['clean-room coating annex', 'cue'],
              ['that expansion', 'answer'],
              ['the added capacity', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'Early university planetarium orders accounted for fewer than five percent of revenue last year.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Planetarium revenue share ignores the new annex and never introduces "the added capacity".',
                jaExplain: '誤り: プラネタリウム売上比率の話では、増設棟とも直後の「増強された能力」とも繋がりません。',
                explainMarks: [
                  ['"the added capacity"', 'cue'],
                ],
                jaExplainMarks: [
                  ['「増強された能力」', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Once that expansion opens next April, annual lens output is projected to increase by sixty percent.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Links backward ("that expansion" = coating annex) and forward ("annual lens output is projected to increase by sixty percent" -> "the added capacity").',
                jaExplain: '正解: 増設工事を that expansion で受け、生産量60%増の見込みを示すことで直後の the added capacity に見事に繋がります。',
                explainMarks: [
                  ['"that expansion"', 'answer'],
                  ['"the added capacity"', 'cue'],
                ],
                jaExplainMarks: [
                  ['that expansion', 'answer'],
                  ['the added capacity', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'Agricultural drone operators must register flight plans with local aviation regulators before harvest.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Customer flight-plan rules break both the annex thread and the link to "the added capacity".',
                jaExplain: '誤り: ドローン飛行申請ルールは工場増設とも生産能力増強とも無関係です。',
                explainMarks: [
                  ['break both', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'However, port delays forced the company to suspend overseas demonstrations during August.',
                trapTag: 'Disruption Contradiction Trap',
                jaTrapTag: '文脈不整合の罠',
                explain: 'Wrong: Mentions suspended demos rather than linking the Boise annex to increased manufacturing capacity.',
                jaExplain: '誤り: デモ中止の話では、直後文の「増強された能力による24名採用」へ繋がりません。',
                explainMarks: [
                  ['suspended demos', 'trap'],
                ],
                jaExplainMarks: [
                  ['デモ中止', 'trap'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set5-g2',
        range: [135, 138],
        doc: {
          genre: 'advertisement',
          tabLabel: 'Advertisement',
          title: 'Cut Peak-Hour Utility Costs with Lindenwood Commercial Solar',
          meta: [
            ['Provider', 'Lindenwood Commercial Solar'],
            ['Promotion', 'Autumn Commercial Roof Assessment'],
            ['Contact', 'estimates@lindenwoodsolar.com'],
          ],
          paragraphs: [
            [
              'Rising midday electricity tariffs can quickly erode operating margins for cold-storage warehouses, clinics, and light manufacturing plants. ',
              { blank: 135 },
              ' Our engineered microgrid packages pair high-efficiency rooftop panels with compact lithium-iron battery cabinets tailored to flat industrial roofs.',
            ],
            [
              'Most commercial facilities recover their initial installation cost within forty-two months through lower daytime utility bills and regional clean-energy rebates. ',
              { blank: 136 },
              ' savings can then be reinvested directly into equipment upgrades or staff expansion.',
            ],
            [
              'Businesses that schedule a complimentary structural roof evaluation before November 30 will ',
              { blank: 137 },
              ' for a $2,500 permitting-fee credit toward any turnkey installation signed this year.',
            ],
            [
              'Once permitting drawings are approved by your municipal building office, our licensed electrical crews ',
              { blank: 138 },
              ' the entire rooftop array over a single weekend so your weekday floor operations continue uninterrupted.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set5-b135',
            number: 135,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Opening-Paragraph Insertion',
            jaSkillTag: '広告冒頭の問題提起から解決策へ繋ぐ文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Sentence 1 states the problem (rising midday electricity tariffs); Sentence 3 introduces "Our engineered microgrid packages". Option A bridges from the cost problem to Lindenwood\'s on-site solar solution.',
            jaCohesionNote: '第1文の「昼間の電気料金高騰」という課題から、第3文の「当社のマイクログリッド製品構成」へ橋渡しする解決策の提示は A のみです。',
            cohesionNoteMarks: [
              ['rising midday electricity tariffs', 'cue'],
              ['"Our engineered microgrid packages"', 'cue'],
              ['Option A', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['昼間の電気料金高騰', 'cue'],
              ['マイクログリッド製品', 'cue'],
              ['A', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Lindenwood helps regional facility owners generate predictable on-site solar power right overhead.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Transitions cleanly from the high-tariff problem in Sentence 1 to "Our engineered microgrid packages" in Sentence 3.',
                jaExplain: '正解: 第1文の電気代課題を受け、屋上発電による解決策を提示して第3文の自社パッケージ紹介に繋ぎます。',
                explainMarks: [
                  ['Transitions cleanly', 'answer'],
                  ['"Our engineered microgrid packages"', 'cue'],
                ],
                jaExplainMarks: [
                  ['電気代課題', 'cue'],
                  ['解決策', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'Residential homeowners should consult municipal zoning boards before painting exterior wooden window frames.',
                trapTag: 'Audience & Topic Mismatch',
                jaTrapTag: '読者対象・話題の逸脱',
                explain: 'Wrong: Residential window painting is completely irrelevant to commercial solar microgrids.',
                jaExplain: '誤り: 一般住宅の窓枠塗装は法人向け太陽光広告から完全に逸脱しています。',
                explainMarks: [
                  ['completely irrelevant', 'trap'],
                ],
                jaExplainMarks: [
                  ['完全に逸脱', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'After the forty-two-month payback period, expired tax forms should be archived by your corporate accountant.',
                trapTag: 'Premature Detail Trap',
                jaTrapTag: '後続文先取り・不自然',
                explain: 'Wrong: Mentions "the forty-two-month payback period" before Paragraph 2 even introduces forty-two months.',
                jaExplain: '誤り: 第2段落で初登場する「42か月の回収期間」が第1段落で唐突に出ており不整合です。',
                explainMarks: [
                  ['before Paragraph 2 even introduces', 'trap'],
                ],
                jaExplainMarks: [
                  ['第2段落で初登場', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'Our weekend electrical installation crew recently moved its parts warehouse closer to the highway.',
                trapTag: 'Irrelevant Logistics Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Warehouse relocation breaks the problem-solution pitch opening the advertisement.',
                jaExplain: '誤り: 部品倉庫移転の話題は、広告冒頭の課題提起とサービス提案の流れを壊します。',
                explainMarks: [
                  ['breaks the problem-solution pitch', 'trap'],
                ],
                jaExplainMarks: [
                  ['流れを壊します', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set5-b136',
            number: 136,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Anaphoric Summary Determiner (Such + plural)',
            jaSkillTag: '前文の「節約効果」を受ける指示語 Such',
            errorTag: 'Anaphoric Determiner Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Sentence 1 explains how businesses save money via lower daytime bills and clean-energy rebates; before the plural noun "savings", "Such" (= savings of that kind) accurately refers back to those combined cost reductions.',
            jaCohesionNote: '直前文の「昼間の電気代削減と補助金による節約」を受け、複数名詞 savings の前に置いて「そのような節約額」を指す Such が正解です。',
            cohesionNoteMarks: [
              ['plural noun "savings"', 'cue'],
              ['"Such"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['複数名詞 savings', 'cue'],
              ['Such', 'answer'],
            ],
            l1Trap: 'Remember "another" and "this" cannot precede plural "savings" ("savings" is always plural here), while "each" takes singular nouns.',
            jaL1Trap: '「この節約」と日本語で考えて this を選びがちですが、savings は複数形のため単数限定の this / another / each は文法的に置けません。',
            l1TrapMarks: [
              ['"another" and "this" cannot precede plural "savings"', 'trap'],
            ],
            jaL1TrapMarks: [
              ['this', 'trap'],
              ['savings は複数形', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'This',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（単数用）',
                explain: 'Wrong: Singular determiner "This" cannot modify plural "savings".',
                jaExplain: '誤り: 単数限定の This は複数名詞 savings を修飾できません。',
                explainMarks: [
                  ['Singular determiner "This"', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数限定の This', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Another',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（単数用）',
                explain: 'Wrong: "Another" requires a singular countable noun, not plural "savings".',
                jaExplain: '誤り: Another は可算単数名詞専用であり、複数形 savings には使えません。',
                explainMarks: [
                  ['singular countable noun', 'trap'],
                ],
                jaExplainMarks: [
                  ['可算単数名詞専用', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'Such',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Anaphoric determiner "Such" works cleanly with plural "savings" to refer back to lower utility bills and rebates.',
                jaExplain: '正解: Such savings で直前の電気代削減や補助金による「そのような節約額」を的確に受けます。',
                explainMarks: [
                  ['Anaphoric determiner "Such"', 'answer'],
                  ['plural "savings"', 'cue'],
                ],
                jaExplainMarks: [
                  ['Such savings', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'Each',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（単数用）',
                explain: 'Wrong: "Each" requires a singular countable noun ("Each dollar"), not plural "savings".',
                jaExplain: '誤り: Each も単数名詞を取るため、複数名詞 savings の前には置けません。',
                explainMarks: [
                  ['requires a singular countable noun', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数名詞を取る', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set5-b137',
            number: 137,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Promotional Eligibility Verb',
            jaSkillTag: '割引特典の「資格を得る」動詞 qualify for',
            errorTag: 'Preposition Verb Selection Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Subject "Businesses that schedule..." + "will ___ for a $2,500 permitting-fee credit" -> "qualify for" (= become eligible for a promotional credit).',
            jaCohesionNote: '前置詞 for に続けて「2,500ドルの許可手数料クレジットの資格を得る」を表す句動詞 qualify for が正解です。',
            cohesionNoteMarks: [
              ['"will ___ for a $2,500 permitting-fee credit"', 'cue'],
              ['"qualify for"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['前置詞 for', 'cue'],
              ['qualify', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'incur',
                trapTag: 'Polarity Trap (Cost vs. Credit)',
                jaTrapTag: '意味逆転（費用を負う）',
                explain: 'Wrong: "incur" means to bring upon oneself an unwanted expense or penalty, not earn a promotional credit, and does not take "for".',
                jaExplain: '誤り: incur は費用や罰則を「被る・負う」という他動詞であり、特典クレジット獲得には不適です。',
                explainMarks: [
                  ['unwanted expense', 'trap'],
                ],
                jaExplainMarks: [
                  ['「被る・負う」', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'qualify',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "qualify for [a credit]" is the exact promotional collocation meaning meet the criteria to receive a discount.',
                jaExplain: '正解: qualify for〜（〜の受給資格を得る）というプロモーション広告の定番表現です。',
                explainMarks: [
                  ['"qualify for [a credit]"', 'answer'],
                ],
                jaExplainMarks: [
                  ['qualify for', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'compensate',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（補償する）',
                explain: 'Wrong: "compensate for" means make up for a loss or damage, not earn a promotional credit.',
                jaExplain: '誤り: compensate for は損失や不備を「埋め合わせる」意味であり、割引特典には合いません。',
                explainMarks: [
                  ['make up for a loss', 'trap'],
                ],
                jaExplainMarks: [
                  ['「埋め合わせる」', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'waive',
                trapTag: 'Transitive Agent Trap',
                jaTrapTag: '他動詞・行為主逆転',
                explain: 'Wrong: The provider waives a fee; customers do not "waive for a credit".',
                jaExplain: '誤り: 費用を免除する(waive)のは提供会社側であり、自動詞的に waive for とも言えません。',
                explainMarks: [
                  ['provider waives a fee', 'trap'],
                ],
                jaExplainMarks: [
                  ['提供会社側', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set5-b138',
            number: 138,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Main-Clause Future Active After Time Clause',
            jaSkillTag: 'Once 節(現在形)に対応する主節の未来形・能動態',
            errorTag: 'Voice & Time-Clause Tense Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Subordinate clause "Once permitting drawings are approved" sets a future milestone; main clause subject "our licensed electrical crews" acts on direct object "the entire rooftop array" -> active future "will install".',
            jaCohesionNote: 'Once 節が今後の承認完了を条件として示しており、主節の主語「電気工事チーム」が目的語 the entire rooftop array を「設置する」ため能動の未来形 will install が正解です。',
            cohesionNoteMarks: [
              ['"Once permitting drawings are approved"', 'cue'],
              ['"our licensed electrical crews"', 'cue'],
              ['"will install"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['Once 節', 'cue'],
              ['目的語 the entire rooftop array', 'cue'],
              ['will install', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'installed',
                trapTag: 'Past Tense Mismatch',
                jaTrapTag: '過去時制の罠',
                explain: 'Wrong: Past tense contradicts the conditional future timeline after "Once permitting drawings are approved".',
                jaExplain: '誤り: これから許可図面が承認された後の工程を述べており、過去形 installed は不整合です。',
                explainMarks: [
                  ['conditional future timeline', 'cue'],
                ],
                jaExplainMarks: [
                  ['過去形 installed', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'will be installed',
                trapTag: 'Passive Voice Trap',
                jaTrapTag: '受動態の誤用',
                explain: 'Wrong: Subject "crews" is the active installer, and direct object "the entire rooftop array" follows the blank.',
                jaExplain: '誤り: 主語が工事チームで直後に目的語があるため、受動態 will be installed は不可です。',
                explainMarks: [
                  ['Subject "crews"', 'cue'],
                  ['active installer', 'trap'],
                ],
                jaExplainMarks: [
                  ['受動態 will be installed', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'had installed',
                trapTag: 'Past Perfect Mismatch',
                jaTrapTag: '過去完了の誤用',
                explain: 'Wrong: Past perfect refers to an earlier past event, clashing with an upcoming commercial installation.',
                jaExplain: '誤り: 過去完了は広告で案内する将来の設置作業に合いません。',
                explainMarks: [
                  ['earlier past event', 'trap'],
                ],
                jaExplainMarks: [
                  ['過去完了', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'will install',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Future active "will install" matches the future promise after "Once... are approved" and takes "the entire rooftop array".',
                jaExplain: '正解: 承認後に行う作業を能動の未来形 will install で正確に表しています。',
                explainMarks: [
                  ['Future active "will install"', 'answer'],
                ],
                jaExplainMarks: [
                  ['未来形 will install', 'answer'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SET 6 (Wave 2, 730-900): Webpage/FAQ + Notice (middle #133, closing #138)
  // =========================================================================
  {
    id: 'prac-p6-set6',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '730-900',
    targetSeconds: 240,
    title: 'Software Support FAQs & Transit Advisories',
    jaTitle: 'オンラインFAQと公共交通の運休案内',
    summary: 'Complete a cloud accounting FAQ web page and a municipal ferry maintenance notice (8 blanks total), focusing on discourse transitions, "the former / the latter" reference, and insertion.',
    jaSummary: 'クラウド会計ソフトのFAQページと市営フェリー桟橋改修のお知らせ（全8問）。接続表現・the former/the latter 照応・文挿入を演習します。',
    remedialLessonId: 'r6-bidirectional-insertion',
    groups: [
      {
        id: 'prac-p6-set6-g1',
        range: [131, 134],
        doc: {
          genre: 'webpage-faq',
          tabLabel: 'Web page',
          title: 'Bluejay Cloud Accounting - Automated Invoice Import FAQ',
          url: 'https://help.bluejaybooks.com/invoice-import-faq',
          meta: [
            ['Portal', 'Bluejay Cloud Accounting Help Center'],
            ['Topic', 'Automated PDF & CSV Invoice Matching'],
            ['Support', 'help@bluejaybooks.com'],
          ],
          paragraphs: [
            [
              'Q: How does the automated invoice reader process incoming vendor PDF files?',
              ' When you forward a supplier bill to your dedicated Bluejay inbox, our optical engine ',
              { blank: 131 },
              ' extracts the vendor name, invoice number, line-item totals, and tax amounts within thirty seconds.',
            ],
            [
              'Q: What happens if a scanned PDF contains handwritten notes or blurred figures?',
              ' Whenever confidence on any total drops below ninety-eight percent, the draft enters your Review Queue rather than posting straight to your ledger. ',
              { blank: 132 },
              ', unverified entries can never distort your monthly tax summary.',
            ],
            [
              {
                cohesion: true,
                text: 'Q: Can multiple branch bookkeepers approve incoming bills from different locations?',
              },
              ' Yes, administrators can assign custom approval thresholds under Team Permissions. ',
              { blank: 133 },
              ' ',
              {
                cohesion: true,
                text: 'That dual-signoff rule helps prevent duplicate payments across regional offices.',
              },
            ],
            [
              'Q: How long are original PDF attachments stored after a bill is marked paid?',
              ' Bluejay archives encrypted copies of every uploaded receipt and vendor invoice for seven full years. Accountants can download ',
              { blank: 134 },
              ' in bulk as a single compressed folder before year-end audits.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set6-b131',
            number: 131,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Adverb Modifying Active Verb',
            jaSkillTag: '主語と本動詞 extracts の間の副詞修飾',
            errorTag: 'Subject-Verb Adverb Word Form Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Subject "our optical engine" + finite verb "extracts" already form the core clause; an adverb ("automatically") is needed to modify "extracts".',
            jaCohesionNote: '主語 our optical engine と動詞 extracts の間に入り動作の様子を修飾できるのは副詞 automatically のみです。',
            cohesionNoteMarks: [
              ['"our optical engine" + finite verb "extracts"', 'cue'],
              ['"automatically"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['動詞 extracts', 'cue'],
              ['副詞 automatically', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'automatic',
                trapTag: 'Adjective Form Trap',
                jaTrapTag: '形容詞の誤用',
                explain: 'Wrong: Adjective "automatic" cannot modify the finite action verb "extracts".',
                jaExplain: '誤り: 形容詞 automatic は本動詞 extracts を修飾できません。',
                explainMarks: [
                  ['Adjective "automatic"', 'trap'],
                ],
                jaExplainMarks: [
                  ['形容詞 automatic', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'automatically',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Manner adverb "automatically" fits cleanly between subject and verb ("our optical engine automatically extracts").',
                jaExplain: '正解: 動詞 extracts を修飾して「自動的に抽出する」を表す副詞 automatically です。',
                explainMarks: [
                  ['Manner adverb "automatically"', 'answer'],
                ],
                jaExplainMarks: [
                  ['副詞 automatically', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'automate',
                trapTag: 'Double-Verb Trap',
                jaTrapTag: '動詞衝突の罠',
                explain: 'Wrong: Verb "automate" cannot stand immediately before another finite verb "extracts".',
                jaExplain: '誤り: 動詞 automate を本動詞 extracts の直前に並べることはできません。',
                explainMarks: [
                  ['before another finite verb', 'trap'],
                ],
                jaExplainMarks: [
                  ['動詞 automate', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'automation',
                trapTag: 'Noun Form Trap',
                jaTrapTag: '名詞の誤用',
                explain: 'Wrong: Noun "automation" creates an ungrammatical double subject before "extracts".',
                jaExplain: '誤り: 名詞 automation を置くと主語が重複し文が成り立ちません。',
                explainMarks: [
                  ['double subject', 'trap'],
                ],
                jaExplainMarks: [
                  ['名詞 automation', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set6-b132',
            number: 132,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Causal Consequence Transition',
            jaSkillTag: '前文の仕組みによる「結果」を表す接続副詞',
            errorTag: 'Discourse Connector Logic Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Low-confidence drafts go to the Review Queue instead of posting directly; as a result, unverified entries never distort tax summaries -> "Consequently".',
            jaCohesionNote: '信頼度の低い下書きが元帳へ直接記帳されず確認キューに入る仕組みの「その結果(Consequently)」として、未検証データが月次集計を歪めないという因果関係です。',
            cohesionNoteMarks: [
              ['as a result', 'cue'],
              ['"Consequently"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['確認キューに入る仕組み', 'cue'],
              ['Consequently', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Otherwise',
                trapTag: 'Conditional Warning Trap',
                jaTrapTag: '「さもなければ」の誤用',
                explain: 'Wrong: "Otherwise" expresses a negative consequence if a rule is ignored, not the positive outcome of using the Review Queue.',
                jaExplain: '誤り: Otherwise は「さもなければ」であり、確認キュー機能による前向きな結果には合いません。',
                explainMarks: [
                  ['negative consequence', 'trap'],
                ],
                jaExplainMarks: [
                  ['さもなければ', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Even so',
                trapTag: 'Contrast Logic Trap',
                jaTrapTag: '逆接の誤用',
                explain: 'Wrong: Concessive "Even so" implies a surprising contradiction rather than a protective result.',
                jaExplain: '誤り: 「それでもなお」という逆接では、前文の確認キューと次文の保護効果が噛み合いません。',
                explainMarks: [
                  ['surprising contradiction', 'trap'],
                ],
                jaExplainMarks: [
                  ['逆接', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'For instance',
                trapTag: 'Exemplification Trap',
                jaTrapTag: '例示の誤用',
                explain: 'Wrong: "unverified entries can never distort your monthly tax summary" states an outcome, not an example of a blurred PDF.',
                jaExplain: '誤り: 月次集計が歪まないという効果は前文の具体例ではなく結果です。',
                explainMarks: [
                  ['states an outcome', 'cue'],
                ],
                jaExplainMarks: [
                  ['具体例ではなく結果', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'Consequently',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Resultative adverb "Consequently" links the Review Queue safeguard directly to protecting monthly tax summaries.',
                jaExplain: '正解: 確認キューへ振り分ける仕様とその保護結果を因果で結ぶ接続副詞 Consequently です。',
                explainMarks: [
                  ['Resultative adverb "Consequently"', 'answer'],
                ],
                jaExplainMarks: [
                  ['接続副詞 Consequently', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set6-b133',
            number: 133,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Sentence Insertion',
            jaSkillTag: '前後アンカーで解く一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Backward Anchor = "custom approval thresholds". Forward Bridge = "That dual-signoff rule" requires introducing two-person approval above a dollar threshold.',
            jaCohesionNote: '直前文の custom approval thresholds を受け、直後文の "That dual-signoff rule"（その二重承認ルール）の正体を具体的に導入する A のみが一致します。',
            cohesionNoteMarks: [
              ['"custom approval thresholds"', 'cue'],
              ['"That dual-signoff rule"', 'cue'],
              ['two-person approval', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['custom approval thresholds', 'cue'],
              ['That dual-signoff rule', 'cue'],
              ['A', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'For example, invoices above $2,500 can require sign-off from both a branch supervisor and a regional controller.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Illustrates "custom approval thresholds" and introduces the exact two-person approval referenced by "That dual-signoff rule".',
                jaExplain: '正解: 承認上限設定の具体例を挙げつつ2名承認を示し、直後の That dual-signoff rule に完璧に繋ぎます。',
                explainMarks: [
                  ['"custom approval thresholds"', 'cue'],
                  ['"That dual-signoff rule"', 'cue'],
                ],
                jaExplainMarks: [
                  ['2名承認', 'answer'],
                  ['That dual-signoff rule', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Annual software subscription renewals are automatically billed to the primary corporate credit card on file.',
                trapTag: 'Off-Topic Billing Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Subscription billing never explains "That dual-signoff rule".',
                jaExplain: '誤り: 利用料請求の話題では直後文の「その二重承認ルール」に繋がりません。',
                explainMarks: [
                  ['"That dual-signoff rule"', 'cue'],
                ],
                jaExplainMarks: [
                  ['「その二重承認ルール」', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'New payroll tax tables are published every January by regional revenue authorities across North America.',
                trapTag: 'Off-Topic Tax Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Payroll tax tables break both the multi-branch approval context and "That dual-signoff rule".',
                jaExplain: '誤り: 給与税率表の話は複数拠点の承認設定とも二重承認ルールとも無関係です。',
                explainMarks: [
                  ['break both', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'However, paper checks mailed through postal couriers often take up to seven business days to arrive.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Postal check delivery delays do not introduce any two-person signoff rule.',
                jaExplain: '誤り: 郵送小切手の遅延話では、直後文の That dual-signoff rule の先行詞がありません。',
                explainMarks: [
                  ['do not introduce', 'trap'],
                ],
                jaExplainMarks: [
                  ['先行詞がありません', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set6-b134',
            number: 134,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Plural Object Pronoun Reference',
            jaSkillTag: '前文の複数名詞 encrypted copies を受ける代名詞',
            errorTag: 'Pronoun Number & Scope Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Sentence 1 states "archives encrypted copies of every uploaded receipt and vendor invoice" -> plural object pronoun "them" matches "encrypted copies" downloaded "in bulk".',
            jaCohesionNote: '直前文の目的語 encrypted copies（暗号化コピー群）を受け、in bulk（一括で）ダウンロードする対象となる複数代名詞 them が正解です。',
            cohesionNoteMarks: [
              ['archives encrypted copies', 'cue'],
              ['"them"', 'answer'],
              ['"in bulk"', 'cue'],
            ],
            jaCohesionNoteMarks: [
              ['encrypted copies', 'cue'],
              ['in bulk', 'cue'],
              ['複数代名詞 them', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'it',
                trapTag: 'Singular Pronoun Trap',
                jaTrapTag: '単数代名詞の罠',
                explain: 'Wrong: Singular "it" clashes with both plural "encrypted copies" and the adverbial phrase "in bulk".',
                jaExplain: '誤り: 単数の it は前文の複数形 encrypted copies とも「一括で(in bulk)」とも矛盾します。',
                explainMarks: [
                  ['Singular "it"', 'trap'],
                  ['"encrypted copies"', 'cue'],
                ],
                jaExplainMarks: [
                  ['単数の it', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'one',
                trapTag: 'Singular Indefinite Trap',
                jaTrapTag: '単数不定代名詞の罠',
                explain: 'Wrong: "download one in bulk" is contradictory because "one" denotes a single file.',
                jaExplain: '誤り: 単数を指す one を「一括で(in bulk)」ダウンロードするとは言えません。',
                explainMarks: [
                  ['denotes a single file', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数を指す one', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'them',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Plural pronoun "them" refers directly to "encrypted copies" and pairs naturally with "in bulk".',
                jaExplain: '正解: 複数代名詞 them が前文の encrypted copies を的確に受け、in bulk とも一致します。',
                explainMarks: [
                  ['Plural pronoun "them"', 'answer'],
                  ['"encrypted copies"', 'cue'],
                ],
                jaExplainMarks: [
                  ['複数代名詞 them', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'that',
                trapTag: 'Singular Demonstrative Trap',
                jaTrapTag: '単数指示代名詞の罠',
                explain: 'Wrong: Singular "that" cannot refer to multiple archived "encrypted copies" downloaded in bulk.',
                jaExplain: '誤り: 単数の that は複数の保存書類を一括取得する文脈に合いません。',
                explainMarks: [
                  ['Singular "that"', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数の that', 'trap'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set6-g2',
        range: [135, 138],
        doc: {
          genre: 'notice',
          tabLabel: 'Notice',
          title: 'Harbor Pier 2 Timber Decking Replacement & Temporary Shuttle Route',
          meta: [
            ['Issued By', 'Sunnyside Municipal Ferry Authority'],
            ['Effective Dates', 'January 12 through January 23'],
            ['Rider Inquiries', 'riders@sunnysideferry.org'],
          ],
          paragraphs: [
            [
              'To maintain safe passenger boarding ahead of spring commuter peaks, Sunnyside Municipal Ferry Authority ',
              { blank: 135 },
              ' structural timber pilings along Pier 2 from Monday, January 12 through Friday, January 23. During this twelve-day construction window, Pier 2 will be closed to all morning and evening vessel traffic.',
            ],
            [
              'Commuters may choose between two alternate transit routes: the Express Pier 4 catamaran or the Waterfront Loop electric shuttle bus. Boarding ',
              { blank: 136 },
              ' still requires a regular ferry pass, as municipal shuttle drivers will scan standard commuter smartcards at the curb.',
            ],
            [
              'Please allow an extra fifteen minutes when planning morning connections at Central Station, since winter road maintenance could slightly delay surface buses. Updated departure boards at every terminal will ',
              { blank: 137 },
              ' live arrival estimates for both alternate services.',
            ],
            [
              'Normal Pier 2 ferry departures are scheduled to resume at 5:30 A.M. on Saturday, January 24. ',
              { blank: 138 },
              '',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set6-b135',
            number: 135,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Scheduled Future Active Construction',
            jaSkillTag: '工事予告通知に一致する未来能動態',
            errorTag: 'Voice & Tense Mismatch',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Sentence 2 confirms "During this twelve-day construction window, Pier 2 will be closed", and the direct object "structural timber pilings" follows -> future active "will replace".',
            jaCohesionNote: '次文の will be closed から今後の工事予定と分かり、直後に目的語 structural timber pilings があるため能動の未来形 will replace が正解です。',
            cohesionNoteMarks: [
              ['"During this twelve-day construction window, Pier 2 will be closed"', 'cue'],
              ['"structural timber pilings"', 'cue'],
              ['"will replace"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['will be closed', 'cue'],
              ['目的語 structural timber pilings', 'cue'],
              ['will replace', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'replaced',
                trapTag: 'Past Tense Mismatch',
                jaTrapTag: '過去時制の罠',
                explain: 'Wrong: Past tense contradicts the future closure announced in Sentence 2 ("will be closed").',
                jaExplain: '誤り: 次文の will be closed（閉鎖予定）と過去形 replaced は時制が矛盾します。',
                explainMarks: [
                  ['"will be closed"', 'cue'],
                ],
                jaExplainMarks: [
                  ['will be closed', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'will be replaced',
                trapTag: 'Passive Voice Trap',
                jaTrapTag: '受動態の誤用',
                explain: 'Wrong: Passive voice cannot take the direct object "structural timber pilings" immediately after the blank.',
                jaExplain: '誤り: 直後に目的語 structural timber pilings があるため受動態は文法的に不可です。',
                explainMarks: [
                  ['cannot take the direct object', 'trap'],
                ],
                jaExplainMarks: [
                  ['目的語', 'cue'],
                  ['受動態は文法的に不可', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'has replaced',
                trapTag: 'Present Perfect Mismatch',
                jaTrapTag: '現在完了の誤用',
                explain: 'Wrong: Present perfect implies the pilings are already finished, clashing with the upcoming January 12-23 window.',
                jaExplain: '誤り: すでに交換済みという意味になり、今後の1月12日〜23日の工事予告と矛盾します。',
                explainMarks: [
                  ['upcoming January 12-23 window', 'cue'],
                ],
                jaExplainMarks: [
                  ['今後の1月12日〜23日の工事予告', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'will replace',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Future active "will replace" matches the upcoming maintenance notice and governs "structural timber pilings".',
                jaExplain: '正解: 今後の改修工事を表す能動の未来形 will replace です。',
                explainMarks: [
                  ['Future active "will replace"', 'answer'],
                ],
                jaExplainMarks: [
                  ['未来形 will replace', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set6-b136',
            number: 136,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Contrastive Pair Reference (the latter vs. the former)',
            jaSkillTag: '2択の後半を指す照応表現 (the latter)',
            errorTag: 'Former vs. Latter Reference Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Sentence 1 lists two options: (1) Express Pier 4 catamaran, and (2) Waterfront Loop electric shuttle bus. Sentence 2 mentions "municipal shuttle drivers will scan standard commuter smartcards at the curb" -> refers specifically to the second option, "the latter".',
            jaCohesionNote: '直前文で提示した2択（①Pier 4 高速船、②Waterfront Loop シャトルバス）のうち、後半の理由節で shuttle drivers / at the curb と説明されている2番目を指す "the latter" が正解です。',
            cohesionNoteMarks: [
              ['(1) Express Pier 4 catamaran, and (2) Waterfront Loop electric shuttle bus', 'cue'],
              ['"municipal shuttle drivers', 'cue'],
              ['"the latter"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['①Pier 4 高速船、②Waterfront Loop シャトルバス', 'cue'],
              ['shuttle drivers', 'cue'],
              ['the latter', 'answer'],
            ],
            l1Trap: 'Notice why "both" fails here: "municipal shuttle drivers" only explains boarding the shuttle bus ("the latter"), NOT the Pier 4 catamaran, and singular verb "requires" follows "Boarding ___".',
            jaL1Trap: '理由節がシャトルバス運転手のスマートカード読み取りに言及しているため、前者(the former)ではなく後者(the latter)が論理的に確定します。',
            l1TrapMarks: [
              ['"municipal shuttle drivers"', 'cue'],
              ['("the latter")', 'answer'],
            ],
            jaL1TrapMarks: [
              ['前者(the former)', 'trap'],
              ['後者(the latter)', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'the former',
                trapTag: 'Former / Latter Swap Trap',
                jaTrapTag: '前者・後者取り違え罠',
                explain: 'Wrong: "the former" refers to the Express Pier 4 catamaran, whereas the rest of the sentence describes municipal shuttle bus drivers at the curb.',
                jaExplain: '誤り: the former は1つ目の高速船を指すため、後続の「シャトル運転手が歩道でカードを読み取る」と矛盾します。',
                explainMarks: [
                  ['Express Pier 4 catamaran', 'trap'],
                  ['shuttle bus drivers', 'cue'],
                ],
                jaExplainMarks: [
                  ['1つ目の高速船', 'trap'],
                  ['シャトル運転手', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'another',
                trapTag: 'New Item Trap',
                jaTrapTag: '別の選択肢導入の罠',
                explain: 'Wrong: "Boarding another" implies a third unlisted route rather than one of the two named routes.',
                jaExplain: '誤り: another では明記された2ルートのうちの後者ではなく「別の乗り物」という意味になってしまいます。',
                explainMarks: [
                  ['third unlisted route', 'trap'],
                ],
                jaExplainMarks: [
                  ['別の乗り物', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'the latter',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "the latter" points back precisely to the second named option (Waterfront Loop electric shuttle bus), confirmed by "shuttle drivers".',
                jaExplain: '正解: 2つ目の選択肢（シャトルバス）を正確に指し、後半の shuttle drivers と完全に噛み合う the latter です。',
                explainMarks: [
                  ['"the latter"', 'answer'],
                  ['"shuttle drivers"', 'cue'],
                ],
                jaExplainMarks: [
                  ['2つ目の選択肢', 'cue'],
                  ['the latter', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'neither',
                trapTag: 'Polarity Contradiction Trap',
                jaTrapTag: '否定極性の矛盾',
                explain: 'Wrong: "Boarding neither" contradicts the explanation that shuttle drivers scan standard smartcards.',
                jaExplain: '誤り: 「どちらに乗るにも不要」ではなく「通常のパスが必要」と続くため矛盾します。',
                explainMarks: [
                  ['contradicts', 'trap'],
                ],
                jaExplainMarks: [
                  ['矛盾', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set6-b137',
            number: 137,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Transit Display Verb Selection',
            jaSkillTag: '案内表示板の「表示する」動詞選択',
            errorTag: 'Role-Logic Verb Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'A',
            cohesionNote: 'Subject "Updated departure boards" + direct object "live arrival estimates" -> "display" (= show on an electronic sign).',
            jaCohesionNote: '主語が「電光掲示板(Updated departure boards)」、目的語が「到着予定時刻(live arrival estimates)」なので、表示する意味の display が正解です。',
            cohesionNoteMarks: [
              ['"Updated departure boards"', 'cue'],
              ['"live arrival estimates"', 'cue'],
              ['"display"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['電光掲示板', 'cue'],
              ['到着予定時刻', 'cue'],
              ['display', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'display',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Departure boards "display" live arrival estimates for riders.',
                jaExplain: '正解: 案内板がリアルタイムの到着予測を「表示する(display)」という自然な表現です。',
                explainMarks: [
                  ['"display"', 'answer'],
                ],
                jaExplainMarks: [
                  ['表示する(display)', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'suspend',
                trapTag: 'Opposite Context Trap',
                jaTrapTag: '文脈不整合（停止する）',
                explain: 'Wrong: Departure boards show schedules rather than suspending arrival estimates.',
                jaExplain: '誤り: 案内板が到着予測を「停止する」では利用客への案内として意味が通りません。',
                explainMarks: [
                  ['suspending arrival estimates', 'trap'],
                ],
                jaExplainMarks: [
                  ['「停止する」', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'board',
                trapTag: 'Echo / Role Trap',
                jaTrapTag: '語形反復・主語不一致',
                explain: 'Wrong: Echoes "boards", but passengers board vehicles; departure boards do not board estimates.',
                jaExplain: '誤り: boards に引きずる語形エコーですが、乗船する(board)のは乗客であり案内板ではありません。',
                explainMarks: [
                  ['Echoes "boards"', 'trap'],
                ],
                jaExplainMarks: [
                  ['語形エコー', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'enforce',
                trapTag: 'Object Collocation Trap',
                jaTrapTag: '目的語不適合',
                explain: 'Wrong: Authorities enforce rules or penalties, not live arrival estimates on a screen.',
                jaExplain: '誤り: enforce は規則などを「施行・強制する」動詞であり、到着予測時刻には使えません。',
                explainMarks: [
                  ['enforce rules', 'trap'],
                ],
                jaExplainMarks: [
                  ['「施行・強制する」', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set6-b138',
            number: 138,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Closing-Paragraph Insertion',
            jaSkillTag: '運行再開予定に続けて結びをまとめる文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Sentence 1 announces normal Pier 2 service resumes on January 24. Closing Option B adds a polite contingency note (weather updates via mobile alerts) fitting the end of a transit advisory.',
            jaCohesionNote: '直前文の「1月24日朝5:30に通常運航再開予定」を受け、冬の工事につき天候次第の最新案内確認先を案内して通知を締めくくる B が最も自然です。',
            cohesionNoteMarks: [
              ['resumes on January 24', 'cue'],
              ['Option B', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['通常運航再開予定', 'cue'],
              ['最新案内確認先', 'answer'],
              ['B', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Commuters are reminded that Pier 2 will remain permanently closed to all passenger vessels after February.',
                trapTag: 'Passage Contradiction Trap',
                jaTrapTag: '本文内容との矛盾',
                explain: 'Wrong: Claims Pier 2 will close permanently, contradicting "Normal Pier 2 ferry departures are scheduled to resume".',
                jaExplain: '誤り: 直前文の「1月24日に通常運航再開予定」と真っ向から矛盾します。',
                explainMarks: [
                  ['contradicting "Normal Pier 2 ferry departures are scheduled to resume"', 'trap'],
                ],
                jaExplainMarks: [
                  ['通常運航再開予定', 'cue'],
                  ['矛盾', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Should winter weather delay timber installation, updates will appear on our mobile alerts page.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Naturally follows the scheduled January 24 reopening with a clear rider contingency notice.',
                jaExplain: '正解: 1月24日の再開予定を受けつつ、冬季天候による遅延時の最新情報確認先を示して通知を美しく締めます。',
                explainMarks: [
                  ['January 24 reopening', 'cue'],
                  ['rider contingency notice', 'answer'],
                ],
                jaExplainMarks: [
                  ['1月24日の再開予定', 'cue'],
                  ['最新情報確認先', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'Local seafood vendors recently opened a seasonal weekend market outside the Central Station ticket hall.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: A weekend food market is unrelated to closing a transit maintenance advisory.',
                jaExplain: '誤り: 週末市場の話題は運休・改修案内の結びとして無関係です。',
                explainMarks: [
                  ['unrelated', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Timber pilings removed from older piers are typically sold as reclaimed flooring for residential lofts.',
                trapTag: 'Irrelevant Detail Trap',
                jaTrapTag: '脱線詳細の罠',
                explain: 'Wrong: Trivia about reclaimed wood resale does not belong at the close of a passenger ferry schedule notice.',
                jaExplain: '誤り: 古材の再利用という雑学は乗客向け運航案内の結びとして不適です。',
                explainMarks: [
                  ['Trivia', 'trap'],
                ],
                jaExplainMarks: [
                  ['不適', 'trap'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // WAVE 3 (Sets 7-9): Blind Mix + 900+ Subtle Discourse & Reference Bridges
  // =========================================================================
  {
    id: 'prac-p6-set7',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '730-900',
    targetSeconds: 240,
    title: 'Client Correspondence & Construction Features',
    jaTitle: '取引先への公式書簡と建築技術記事',
    summary: 'Complete a formal freight-delay apology letter and a mass-timber architecture article (8 blanks total) featuring opening and middle insertions, past perfect passive, and summary-noun cohesion.',
    jaSummary: '納期遅延のお詫び状と木造高層建築の技術記事（全8問）。冒頭・中盤の文挿入、過去完了受動態、要約名詞の照応など上級レベルの結束性を問います。',
    remedialLessonId: 'r6-bidirectional-insertion',
    groups: [
      {
        id: 'prac-p6-set7-g1',
        range: [131, 134],
        doc: {
          genre: 'letter',
          tabLabel: 'Letter',
          title: 'Order #BA-6140 Expedited Acoustic Panel Delivery',
          meta: [
            ['Date', 'May 9'],
            ['To', 'Mr. Raymond Navarro, Project Director, Harbor Civic Theater'],
            ['From', 'Claire Thibodeau, Logistics Director, Brampton Acoustic Panels'],
            ['Contact', 'dispatch@bramptonacoustics.com'],
          ],
          paragraphs: [
            ['Dear Mr. Navarro,'],
            [
              'Thank you for choosing Brampton Acoustic Panels for the restoration of the Harbor Civic Theater auditorium. ',
              { blank: 131 },
              ' Unfortunately, a regional rail strike prevented that carrier from crossing the state border on schedule.',
            ],
            [
              'Because the custom cedar baffles ',
              { blank: 132 },
              ' inside a sealed rail container prior to the labor stoppage, retrieving and reloading them onto highway trucks required twenty-four additional hours. ',
              { blank: 133 },
              ', we have arranged a dedicated air-ride freight van at our own expense so all forty-eight panels arrive at your loading dock by 7:30 A.M. on Tuesday.',
            ],
            [
              'To compensate for this unexpected disruption to your rigging calendar, Brampton Acoustic Panels has ',
              { blank: 134 },
              ' the standard $650 express-delivery surcharge on Invoice #BA-6140. Please reach me directly if your site supervisor needs updated tracking coordinates.',
            ],
            ['Sincerely, Claire Thibodeau'],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set7-b131',
            number: 131,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Opening-Paragraph Bidirectional Insertion',
            jaSkillTag: '冒頭段落の「that carrier」を導入する文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Sentence 3 opens with "Unfortunately, a regional rail strike prevented that carrier from crossing the state border". Only Option A introduces both the original shipment departure and the rail carrier antecedent for "that carrier".',
            jaCohesionNote: '直後文に "prevented that carrier" と鉄道ストの話が出るため、直前に「当初の鉄道便出荷(a rail freight carrier)」を導入する A のみが前後を完璧に結びます。',
            cohesionNoteMarks: [
              ['prevented that carrier', 'cue'],
              ['the rail carrier antecedent', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['prevented that carrier', 'cue'],
              ['鉄道便出荷', 'answer'],
              ['A', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Your forty-eight custom cedar panels departed our plant on Monday via an insured rail freight carrier.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Supplies the exact antecedent ("an insured rail freight carrier") for "that carrier" and sets up the rail strike disruption.',
                jaExplain: '正解: an insured rail freight carrier が直後文の that carrier に直結し、鉄道ストによる遅延理由を自然に導入します。',
                explainMarks: [
                  ['"an insured rail freight carrier"', 'answer'],
                  ['"that carrier"', 'cue'],
                ],
                jaExplainMarks: [
                  ['rail freight carrier', 'answer'],
                  ['that carrier', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Our engineering studio has also won three national architectural acoustics awards over the past five years.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Company awards fail to introduce "that carrier" in the next sentence.',
                jaExplain: '誤り: 受賞歴の話題では直後文の「その運送業者(that carrier)」の先行詞がありません。',
                explainMarks: [
                  ['"that carrier"', 'cue'],
                ],
                jaExplainMarks: [
                  ['that carrier', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'Please sign and return the enclosed warranty registration card after your theater staff uncrates the panels.',
                trapTag: 'Premature Instruction Trap',
                jaTrapTag: '順序矛盾（納品後手順）',
                explain: 'Wrong: Discusses post-delivery unpacking before explaining that the shipment has not yet arrived due to "that carrier".',
                jaExplain: '誤り: 未着トラブルの冒頭で開梱後の保証書返送を述べており、that carrier にも繋がりません。',
                explainMarks: [
                  ['"that carrier"', 'cue'],
                ],
                jaExplainMarks: [
                  ['that carrier', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'Theater acoustics depend heavily on ceiling height, stage timber density, and upholstered seating upholstery.',
                trapTag: 'Off-Topic Generalization Trap',
                jaTrapTag: '一般論脱線の罠',
                explain: 'Wrong: General textbook advice breaks the apology letter flow and provides no antecedent for "that carrier".',
                jaExplain: '誤り: 音響設計の一般論はお詫び状の流れを断ち切り、that carrier の受け皿もありません。',
                explainMarks: [
                  ['no antecedent for "that carrier"', 'trap'],
                ],
                jaExplainMarks: [
                  ['that carrier', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set7-b132',
            number: 132,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Past Perfect Passive Timeline',
            jaSkillTag: '過去の一時点より前の完了を表す過去完了受動態',
            errorTag: 'Past Perfect Passive Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: '"prior to the labor stoppage" places the loading BEFORE the past verb "required twenty-four additional hours", and "custom cedar baffles" were loaded by workers -> past perfect passive "had already been loaded".',
            jaCohesionNote: '主節の過去動詞 required よりさらに前の時点(prior to the labor stoppage)に、主語「パネル」がコンテナへ「すでに積み込まれていた」受動関係なので過去完了受動態 had already been loaded が正解です。',
            cohesionNoteMarks: [
              ['"prior to the labor stoppage"', 'cue'],
              ['"required twenty-four additional hours"', 'cue'],
              ['"had already been loaded"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['required', 'cue'],
              ['prior to the labor stoppage', 'cue'],
              ['過去完了受動態 had already been loaded', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'had already loaded',
                trapTag: 'Active Voice Trap',
                jaTrapTag: '能動態の誤用',
                explain: 'Wrong: Acoustic cedar baffles cannot load themselves inside a rail container; passive voice is required.',
                jaExplain: '誤り: 木製の音響パネルが自らコンテナに積み込むことはできず、受動態が必須です。',
                explainMarks: [
                  ['passive voice is required', 'cue'],
                ],
                jaExplainMarks: [
                  ['受動態が必須', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'have already been loaded',
                trapTag: 'Present Perfect Sequence Trap',
                jaTrapTag: '過去文脈での現在完了誤用',
                explain: 'Wrong: Present perfect clashes with the completed past narrative ("prior to the labor stoppage... required").',
                jaExplain: '誤り: 過去のスト発生前と過去動詞 required を語る文脈で現在完了は使えません。',
                explainMarks: [
                  ['completed past narrative', 'cue'],
                ],
                jaExplainMarks: [
                  ['過去動詞 required', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'had already been loaded',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Past perfect passive accurately places the container loading prior to the past rail stoppage.',
                jaExplain: '正解: スト発生より前にすでに積み込まれていた事実を過去完了受動態で正確に表しています。',
                explainMarks: [
                  ['Past perfect passive', 'answer'],
                ],
                jaExplainMarks: [
                  ['過去完了受動態', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'will be loading',
                trapTag: 'Future Progressive Mismatch',
                jaTrapTag: '未来進行形の誤用',
                explain: 'Wrong: Future active progressive conflicts with both the past time marker and inanimate subject.',
                jaExplain: '誤り: 過去の出来事にも受動の主語にも合わない未来進行形です。',
                explainMarks: [
                  ['past time marker', 'cue'],
                ],
                jaExplainMarks: [
                  ['過去の出来事', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set7-b133',
            number: 133,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Remedial Action After Problem (Nevertheless / Therefore)',
            jaSkillTag: '遅延トラブルに対する対応策を導く接続副詞',
            errorTag: 'Discourse Connector Logic Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Sentence 1 explains why retrieving and reloading the container added a twenty-four-hour delay; Sentence 2 introduces the company\'s proactive remedy ("arranged a dedicated air-ride freight van") -> causal transition "Therefore".',
            jaCohesionNote: '直前文の「積み替えに24時間余計にかかった」という遅延事情を受け、「そのため(Therefore)」火曜朝までに届くよう専用の大型トラックを手配したという因果・対策の流れが成立します。',
            cohesionNoteMarks: [
              ['proactive remedy', 'cue'],
              ['"Therefore"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['遅延事情', 'cue'],
              ['Therefore', 'answer'],
              ['専用の大型トラックを手配', 'cue'],
            ],
            options: [
              {
                key: 'A',
                text: 'Similarly',
                trapTag: 'Comparison Logic Trap',
                jaTrapTag: '類似比較の誤用',
                explain: 'Wrong: "Similarly" compares two parallel situations, not a problem and a corrective freight arrangement.',
                jaExplain: '誤り: Similarly（同様に）では遅延原因と代替輸送の手配という因果関係になりません。',
                explainMarks: [
                  ['two parallel situations', 'trap'],
                ],
                jaExplainMarks: [
                  ['因果関係になりません', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Therefore',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Causal transition "Therefore" links the 24-hour rail retrieval delay directly to booking a dedicated freight van.',
                jaExplain: '正解: 鉄道回収に24時間要したため「したがって」専用トラックを手配したと因果で結ぶ Therefore です。',
                explainMarks: [
                  ['Causal transition "Therefore"', 'answer'],
                ],
                jaExplainMarks: [
                  ['Therefore', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'Meanwhile',
                trapTag: 'Simultaneity Trap',
                jaTrapTag: '同時進行の誤用',
                explain: 'Wrong: Arranging the highway van happened as a result of retrieving the cargo, not simultaneously by another party.',
                jaExplain: '誤り: 専用便手配は回収遅延を受けた対応措置であり、別事象の同時進行ではありません。',
                explainMarks: [
                  ['not simultaneously', 'trap'],
                ],
                jaExplainMarks: [
                  ['同時進行ではありません', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'For example',
                trapTag: 'Exemplification Trap',
                jaTrapTag: '例示の誤用',
                explain: 'Wrong: Booking an air-ride freight van is a corrective response, not an illustration of a 24-hour delay.',
                jaExplain: '誤り: 専用バン手配は遅延の具体例ではなく解決策であり、For example は不適です。',
                explainMarks: [
                  ['corrective response', 'cue'],
                ],
                jaExplainMarks: [
                  ['具体例ではなく解決策', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set7-b134',
            number: 134,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Fee-Cancellation Verb (waived)',
            jaSkillTag: '追加料金を「免除した」を表す他動詞 waived',
            errorTag: 'Billing Action Verb Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'To compensate for the delay, the vendor canceled "the standard $650 express-delivery surcharge" -> "waived" (= voluntarily removed a fee).',
            jaCohesionNote: '遅延のお詫びとして請求書から「標準の650ドル急行配送料を免除した」を表すビジネス他動詞 waived が正解です。',
            cohesionNoteMarks: [
              ['"the standard $650 express-delivery surcharge"', 'cue'],
              ['"waived"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['650ドル急行配送料', 'cue'],
              ['waived', 'answer'],
            ],
            l1Trap: 'Learners sometimes confuse "reimburse" (pay back money already spent) with "waive" (remove a fee before payment on an invoice) or "inflate" / "impose".',
            jaL1Trap: '請求書上の手数料を「免除・取り消しにする」ときは reimburse（立て替え払い戻し）ではなく waive を使います。',
            l1TrapMarks: [
              ['"reimburse"', 'trap'],
              ['"waive"', 'answer'],
            ],
            jaL1TrapMarks: [
              ['reimburse', 'trap'],
              ['waive', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'imposed',
                trapTag: 'Opposite Meaning Trap',
                jaTrapTag: '逆意味（課す）',
                explain: 'Wrong: "imposed" means charged a fee, contradicting "To compensate for this unexpected disruption".',
                jaExplain: '誤り: imposed（課した）では補償どころか追加請求したことになり文脈と正反対です。',
                explainMarks: [
                  ['charged a fee', 'trap'],
                  ['contradicting "To compensate for this unexpected disruption"', 'cue'],
                ],
                jaExplainMarks: [
                  ['文脈と正反対', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'reimbursed',
                trapTag: 'Object Collocation Trap',
                jaTrapTag: '語法混同（人/支出を払い戻す）',
                explain: 'Wrong: You reimburse a person or paid out-of-pocket expenses, whereas you waive an invoice surcharge.',
                jaExplain: '誤り: reimburse は立替済みの実費や相手を払い戻す動詞で、未請求の追加料金免除には不適です。',
                explainMarks: [
                  ['waive an invoice surcharge', 'answer'],
                ],
                jaExplainMarks: [
                  ['追加料金免除には不適', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'accumulated',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（蓄積した）',
                explain: 'Wrong: "accumulated" means built up over time and makes no sense in an apology discount.',
                jaExplain: '誤り: accumulated（蓄積した）は料金免除の補償文脈に合いません。',
                explainMarks: [
                  ['built up over time', 'trap'],
                ],
                jaExplainMarks: [
                  ['蓄積した', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'waived',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "waived the standard $650 express-delivery surcharge" accurately expresses dropping the fee in compensation.',
                jaExplain: '正解: waived the ... surcharge（追加料金を免除した）という正確なビジネス表現です。',
                explainMarks: [
                  ['"waived the standard $650 express-delivery surcharge"', 'answer'],
                ],
                jaExplainMarks: [
                  ['waived', 'answer'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set7-g2',
        range: [135, 138],
        doc: {
          genre: 'article',
          tabLabel: 'Article',
          title: 'Mass-Timber Engineering Gains Ground in Mid-Rise Commercial Towers',
          meta: [
            ['Publication', 'North American Architecture Digest'],
            ['Section', 'Structural Materials Feature'],
            ['Author', 'Dr. Nadia Al-Mansoor'],
          ],
          paragraphs: [
            [
              'Across urban business districts, commercial developers are increasingly replacing poured-concrete frames with cross-laminated timber beams in eight-to-twelve-story office buildings. Pre-cut timber components arrive on site ready for crane assembly, offering ',
              { blank: 135 },
              ' reductions in heavy truck deliveries and street-closure duration.',
            ],
            [
              {
                cohesion: true,
                text: 'Early municipal building codes restricted exposed wooden structural columns due to outdated fire-spread assumptions.',
              },
              ' ',
              { blank: 136 },
              ' ',
              {
                cohesion: true,
                text: 'Updated international codes now permit taller mass-timber structures once thick charring-resistant layers are verified in certified furnace trials.',
              },
            ],
            [
              'On a tight downtown lot in Minneapolis, Meridian Timber Construction recently erected an eleven-story medical office frame with a crew of only nine carpenters. By automating factory milling before delivery, ',
              { blank: 137 },
              ' cut on-site structural erection time by nearly five weeks compared with conventional steel framing.',
            ],
            [
              'As urban planners prioritize lower embodied-carbon targets for municipal permits, structural engineers predict that hybrid wood-and-steel office towers ',
              { blank: 138 },
              ' a standard commercial option within five years.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set7-b135',
            number: 135,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Quantitative Benefit Adjective',
            jaSkillTag: '大幅な削減を表すコロケーション形容詞 substantial',
            errorTag: 'Lexical Precision Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: '"offering ___ reductions in heavy truck deliveries" requires a positive magnitude adjective; "substantial reductions" (= large, meaningful reductions) is the standard architectural/industry collocation.',
            jaCohesionNote: 'トラック搬入回数と道路閉鎖期間の「大幅な削減」を表す定番形容詞 substantial が正解です。',
            cohesionNoteMarks: [
              ['"offering ___ reductions in heavy truck deliveries"', 'cue'],
              ['"substantial reductions"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['大幅な削減', 'cue'],
              ['substantial', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'reluctant',
                trapTag: 'Human-Emotion Adjective Trap',
                jaTrapTag: '主語限定形容詞の誤用',
                explain: 'Wrong: "reluctant" describes unwilling people, not cost or delivery reductions.',
                jaExplain: '誤り: reluctant（気が進まない）は人の心情に使う形容詞であり、削減効果には使えません。',
                explainMarks: [
                  ['unwilling people', 'trap'],
                ],
                jaExplainMarks: [
                  ['人の心情', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'obsolete',
                trapTag: 'Polarity Trap',
                jaTrapTag: '意味逆転（時代遅れの）',
                explain: 'Wrong: "obsolete" means outdated, contradicting the advantages of pre-cut timber assembly.',
                jaExplain: '誤り: obsolete（時代遅れの）は、木造集成材の利点を紹介する記事趣旨と矛盾します。',
                explainMarks: [
                  ['outdated', 'trap'],
                ],
                jaExplainMarks: [
                  ['時代遅れの', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'substantial',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "substantial reductions" is an exact, natural collocation meaning significant decreases.',
                jaExplain: '正解: substantial reductions（大幅な削減）というビジネス・技術記事の定番表現です。',
                explainMarks: [
                  ['"substantial reductions"', 'answer'],
                ],
                jaExplainMarks: [
                  ['substantial reductions', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'vacant',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（空室の）',
                explain: 'Wrong: "vacant" means empty or unoccupied, not large in degree.',
                jaExplain: '誤り: vacant（空いている・空室の）は削減の大きさを表す形容詞ではありません。',
                explainMarks: [
                  ['empty or unoccupied', 'trap'],
                ],
                jaExplainMarks: [
                  ['空いている', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set7-b136',
            number: 136,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Bidirectional Contrastive Insertion',
            jaSkillTag: '旧規制から新規制許可への転換点を作る文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Sentence 1 notes early building codes restricted timber due to outdated fire-spread assumptions; Sentence 3 states updated codes now permit taller mass-timber structures after furnace trials. The inserted sentence supplies the turning point (fire-resistance testing proved heavy beams char slowly).',
            jaCohesionNote: '第1文「旧規定が古い火災想定で木造を制限していた」と第3文「改定規定が炉試験の検証後に高層木造を許可している」の間の因果の転換点（耐火実験での実証）を補う B のみが両文を繋ぎます。',
            cohesionNoteMarks: [
              ['outdated fire-spread assumptions', 'cue'],
              ['updated codes now permit', 'cue'],
              ['turning point', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['古い火災想定', 'cue'],
              ['改定規定', 'cue'],
              ['耐火実験での実証', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Concrete foundations still require deep steel pilings when constructed along coastal riverbanks.',
                trapTag: 'Off-Topic Detail Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Concrete foundation pilings ignore the fire-safety testing bridge between old and updated timber codes.',
                jaExplain: '誤り: コンクリート基礎の話は、木造の防火想定から基準改定への橋渡しになりません。',
                explainMarks: [
                  ['fire-safety testing bridge', 'cue'],
                ],
                jaExplainMarks: [
                  ['基準改定への橋渡し', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'However, full-scale fire testing later showed that thick laminated beams char slowly without losing strength.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Pivots with "However" from outdated fire assumptions to the empirical fire-testing evidence behind updated codes.',
                jaExplain: '正解: However で旧想定を覆し、厚い集成材の炭化耐火実証を示すことで直後の建築基準改定へ自然に繋ぎます。',
                explainMarks: [
                  ['Pivots with "However"', 'answer'],
                  ['updated codes', 'cue'],
                ],
                jaExplainMarks: [
                  ['However', 'answer'],
                  ['建築基準改定', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'Several downtown office towers in Minneapolis have also installed rooftop rainwater cisterns for landscaping.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Rooftop rainwater cisterns break the fire-code evolution sequence.',
                jaExplain: '誤り: 雨水タンクの話題は、火災規定の制限から基準改定への流れを断ち切ります。',
                explainMarks: [
                  ['fire-code evolution', 'cue'],
                ],
                jaExplainMarks: [
                  ['火災規定', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'Architectural historians often admire ornate nineteenth-century timber warehouses preserved near the port.',
                trapTag: 'Irrelevant Digression Trap',
                jaTrapTag: '歴史雑学への脱線',
                explain: 'Wrong: Nineteenth-century preservation does not bridge outdated fire assumptions to modern furnace-verified codes.',
                jaExplain: '誤り: 19世紀の保存倉庫の話は現代の耐火基準改定の原因になっていません。',
                explainMarks: [
                  ['does not bridge', 'trap'],
                ],
                jaExplainMarks: [
                  ['耐火基準改定', 'cue'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set7-b137',
            number: 137,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Corporate Subject Pronoun / Summary Noun',
            jaSkillTag: '前文の会社主語 Meridian Timber Construction を受ける照応',
            errorTag: 'Subject Reference & Number Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Sentence 1 introduces the singular company "Meridian Timber Construction" as the main subject ("erected an eleven-story... frame"); Sentence 2 refers back cleanly to that builder via the summary noun "the firm".',
            jaCohesionNote: '直前文の主語である建設会社 Meridian Timber Construction を言い換えて受ける要約名詞 the firm が正解です（前文の carpenters や他名詞との取り違えを防ぎます）。',
            cohesionNoteMarks: [
              ['"Meridian Timber Construction"', 'cue'],
              ['"the firm"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['Meridian Timber Construction', 'cue'],
              ['the firm', 'answer'],
            ],
            l1Trap: '900+ Part 6 often uses a category/summary noun ("the firm", "the agency", "the device") instead of a simple pronoun ("it") to avoid ambiguity with nearby nouns like "frame" or "lot".',
            jaL1Trap: '900+レベルでは、直前の lot や frame と曖昧にならないよう it の代わりに要約名詞(the firm / the builder 等)で前文の主語を受ける照応が頻出します。',
            l1TrapMarks: [
              ['category/summary noun', 'answer'],
            ],
            jaL1TrapMarks: [
              ['要約名詞(the firm', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'these permits',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: No building permits are mentioned in Paragraph 3, and permits cannot cut construction time by automating milling.',
                jaExplain: '誤り: 第3段落に許可証(permits)は登場しておらず、工場加工を自動化する主体にもなれません。',
                explainMarks: [
                  ['No building permits', 'trap'],
                ],
                jaExplainMarks: [
                  ['許可証(permits)は登場しておらず', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'that steel',
                trapTag: 'Wrong Antecedent Trap',
                jaTrapTag: '誤った先行詞参照',
                explain: 'Wrong: The Minneapolis tower used cross-laminated timber, not steel, and "steel framing" appears only at the end for comparison.',
                jaExplain: '誤り: 建てたのは木造ビルであり、steel は文末の比較対象にすぎません。',
                explainMarks: [
                  ['at the end for comparison', 'trap'],
                ],
                jaExplainMarks: [
                  ['文末の比較対象', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'such codes',
                trapTag: 'Scope & Meaning Trap',
                jaTrapTag: '遠隔・意味不整合の罠',
                explain: 'Wrong: Building codes appeared in Paragraph 2 and do not automate factory milling.',
                jaExplain: '誤り: 建築基準(codes)は前段落の話題であり、工場加工を自動化して工期短縮する主体ではありません。',
                explainMarks: [
                  ['do not automate factory milling', 'trap'],
                ],
                jaExplainMarks: [
                  ['主体ではありません', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'the firm',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Summary noun "the firm" refers unambiguously back to Meridian Timber Construction from the preceding sentence.',
                jaExplain: '正解: 直前文の Meridian Timber Construction を要約名詞 the firm で明確に受けています。',
                explainMarks: [
                  ['Summary noun "the firm"', 'answer'],
                  ['Meridian Timber Construction', 'cue'],
                ],
                jaExplainMarks: [
                  ['Meridian Timber Construction', 'cue'],
                  ['要約名詞 the firm', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set7-b138',
            number: 138,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Future Horizon Prediction Tense',
            jaSkillTag: 'within five years に呼応する予測の未来形',
            errorTag: 'Prediction Timeline Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'A',
            cohesionNote: 'Verb "predict that" combined with future time horizon "within five years" requires future tense "will become".',
            jaCohesionNote: 'predict that 節と未来の時期表現 within five years（5年以内に）の組み合わせにより、未来形 will become が確定します。',
            cohesionNoteMarks: [
              ['"predict that"', 'cue'],
              ['"within five years"', 'cue'],
              ['"will become"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['predict that', 'cue'],
              ['within five years', 'cue'],
              ['未来形 will become', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'will become',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Future prediction "will become" aligns cleanly with "predict that" and "within five years".',
                jaExplain: '正解: 5年以内の予測を表す predict that 節に一致する未来形 will become です。',
                explainMarks: [
                  ['Future prediction "will become"', 'answer'],
                ],
                jaExplainMarks: [
                  ['未来形 will become', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'became',
                trapTag: 'Past Tense Mismatch',
                jaTrapTag: '過去時制の罠',
                explain: 'Wrong: Past tense contradicts a five-year forward prediction.',
                jaExplain: '誤り: 「5年以内に標準選択肢になると予測する」という未来内容に過去形は矛盾します。',
                explainMarks: [
                  ['forward prediction', 'cue'],
                ],
                jaExplainMarks: [
                  ['未来内容に過去形は矛盾', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'had become',
                trapTag: 'Past Perfect Mismatch',
                jaTrapTag: '過去完了の誤用',
                explain: 'Wrong: Past perfect cannot express a five-year future forecast after "predict".',
                jaExplain: '誤り: 過去完了は現在視点からの将来予測には使えません。',
                explainMarks: [
                  ['Past perfect', 'trap'],
                ],
                jaExplainMarks: [
                  ['過去完了', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'becoming',
                trapTag: 'Missing Finite Verb',
                jaTrapTag: '述語動詞欠落',
                explain: 'Wrong: Standalone participle "becoming" leaves the "that"-clause without a finite verb.',
                jaExplain: '誤り: 分詞 becoming だけでは that節の述語動詞が欠落します。',
                explainMarks: [
                  ['without a finite verb', 'trap'],
                ],
                jaExplainMarks: [
                  ['述語動詞が欠落', 'trap'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SET 8 (Wave 3, 800-990): Newsletter + Instructions (closing #134, middle #137)
  // =========================================================================
  {
    id: 'prac-p6-set8',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '800-990',
    targetSeconds: 240,
    title: 'Regional Chamber Bulletins & Warehouse Manuals',
    jaTitle: '商工会議所ニュースレターと倉庫安全手順書',
    summary: 'Complete a regional business newsletter and an automated cold-storage lockout guide (8 blanks total), testing comparative timeline tense, "Prior to", and safety-manual insertions.',
    jaSummary: '地域経済ニュースレターと自動冷凍倉庫の安全手順書（全8問）。時間表現に呼応する完了時制・前置詞句 Prior to・指示語の照応を演習します。',
    remedialLessonId: 'r6-bidirectional-insertion',
    groups: [
      {
        id: 'prac-p6-set8-g1',
        range: [131, 134],
        doc: {
          genre: 'press-release-newsletter',
          tabLabel: 'Newsletter',
          title: 'Riverbend Chamber Quarterly: Port Logistics & Workforce Outlook',
          meta: [
            ['Publisher', 'Riverbend Chamber of Commerce'],
            ['Issue', 'Q3 Economic Bulletin'],
            ['Editor', 'Elena Petrovic <editor@riverbendchamber.org>'],
          ],
          paragraphs: [
            [
              'Container throughput at the Riverbend Port District climbed 14 percent during the second quarter as regional food processors expanded refrigerated export shipments to East Asia. Over the same three-month period, local manufacturing payrolls ',
              { blank: 131 },
              ' by roughly 420 full-time positions, marking the strongest spring hiring gain in six years.',
            ],
            [
              'Downtown retail occupancy remained steady at ninety-one percent despite elevated commercial lease rates along Oak Avenue. ',
              { blank: 132 },
              ', commercial vacancy rates in outlying suburban industrial parks fell below three percent for the first time since 2018.',
            ],
            [
              'To help small suppliers qualify for regional defense and transit contracts, the Chamber will launch a five-week procurement readiness clinic in October. Participants will receive ',
              { blank: 133 },
              ' feedback on compliance auditing, bonding insurance, and electronic bid formatting.',
            ],
            [
              'Member registration for the October clinic opens next Monday at 9:00 A.M. on the Chamber portal. ',
              { blank: 134 },
              '',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set8-b131',
            number: 131,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Finished Quarter Past Tense Parallelism',
            jaSkillTag: '前文の過去形 climbed と並列する確定過去時制',
            errorTag: 'Present Perfect vs. Past Simple Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Sentence 1 uses past simple "climbed ... during the second quarter"; Sentence 2 refers to "Over the same three-month period" (that finished Q2 window) -> past simple "grew".',
            jaCohesionNote: '第1文が「第2四半期中に上昇した(climbed)」と完了した過去期間を述べており、第2文の Over the same three-month period もその同じ第2四半期を指すため過去形 grew が正解です。',
            cohesionNoteMarks: [
              ['"climbed ... during the second quarter"', 'cue'],
              ['"Over the same three-month period"', 'cue'],
              ['"grew"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['climbed', 'cue'],
              ['Over the same three-month period', 'cue'],
              ['過去形 grew', 'answer'],
            ],
            l1Trap: 'Notice "Over the same three-month period" echoes "Over the past..." visually, but "same" ties it back to the finished second quarter, NOT up to today.',
            jaL1Trap: 'Over the... を見て現在完了 have grown を選びたくなる高度な900+罠です。the same three-month period は直前文の「すでに終わった第2四半期」を指すため過去形 grew が必須です。',
            l1TrapMarks: [
              ['"same" ties it back to the finished second quarter', 'cue'],
            ],
            jaL1TrapMarks: [
              ['have grown', 'trap'],
              ['すでに終わった第2四半期', 'cue'],
              ['過去形 grew', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'grow',
                trapTag: 'Present Tense Mismatch',
                jaTrapTag: '現在時制の誤用',
                explain: 'Wrong: Present simple describes general habits rather than the completed second-quarter employment gain.',
                jaExplain: '誤り: 現在形 grow は完了した第2四半期の実績数値には合いません。',
                explainMarks: [
                  ['completed second-quarter', 'cue'],
                ],
                jaExplainMarks: [
                  ['第2四半期の実績', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'will grow',
                trapTag: 'Future Tense Mismatch',
                jaTrapTag: '未来時制の誤用',
                explain: 'Wrong: Future tense clashes with "Over the same three-month period" referring to Q2\'s past gain ("climbed").',
                jaExplain: '誤り: 同じ第2四半期の確定実績(420名増)を述べる文で未来形は矛盾します。',
                explainMarks: [
                  ['"Over the same three-month period"', 'cue'],
                ],
                jaExplainMarks: [
                  ['確定実績', 'cue'],
                ],
              },
              {
                key: 'C',
                text: 'have grown',
                trapTag: 'Finished-Period Perfect Trap',
                jaTrapTag: '過去期間への現在完了罠',
                explain: 'Wrong: "Over the same three-month period" refers to the closed second quarter (anchored by "climbed"), requiring simple past.',
                jaExplain: '誤り: 第2四半期という閉じた過去の期間(climbed と同時期)には現在完了ではなく過去形を使います。',
                explainMarks: [
                  ['closed second quarter', 'cue'],
                ],
                jaExplainMarks: [
                  ['閉じた過去の期間', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'grew',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Past simple "grew" parallels "climbed" across the same completed second-quarter reporting window.',
                jaExplain: '正解: 前文の climbed と同じ第2四半期の実績を表す過去形 grew です。',
                explainMarks: [
                  ['Past simple "grew"', 'answer'],
                  ['parallels "climbed"', 'cue'],
                ],
                jaExplainMarks: [
                  ['過去形 grew', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set8-b132',
            number: 132,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Additive / Parallel Trend Transition',
            jaSkillTag: '市内と郊外の好調指標を並べる接続副詞',
            errorTag: 'Contrast vs. Addition Connector Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Sentence 1 reports solid 91% downtown retail occupancy; Sentence 2 reports another concurrent commercial real-estate indicator in suburban industrial parks -> parallel transition "Meanwhile".',
            jaCohesionNote: '前文の「中心部の堅調な入居率91%」に並べ、同四半期における郊外工業団地の空室率低下という「並行して起きた別の好調動向」を述べるため、同時・並行対比を表す Meanwhile が最適です。',
            cohesionNoteMarks: [
              ['concurrent commercial real-estate indicator', 'cue'],
              ['"Meanwhile"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['並行して起きた', 'cue'],
              ['Meanwhile', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'As a result',
                trapTag: 'False-Causation Trap',
                jaTrapTag: '因果捏造の罠',
                explain: 'Wrong: Downtown retail occupancy did not cause suburban industrial park vacancy to fall.',
                jaExplain: '誤り: 中心部店舗の入居率維持が郊外工業団地の空室率低下の「原因」ではないため不適です。',
                explainMarks: [
                  ['did not cause', 'trap'],
                ],
                jaExplainMarks: [
                  ['「原因」ではない', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Meanwhile',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Shifts smoothly in parallel from downtown retail performance to concurrent suburban industrial real-estate figures.',
                jaExplain: '正解: 中心部商業地の動向から、同時期の郊外工業団地の好調な数値へ並走して視点を移す Meanwhile です。',
                explainMarks: [
                  ['concurrent suburban industrial real-estate figures', 'answer'],
                ],
                jaExplainMarks: [
                  ['Meanwhile', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'Otherwise',
                trapTag: 'Conditional Warning Trap',
                jaTrapTag: '「さもなければ」の誤用',
                explain: 'Wrong: "Otherwise" warns of an alternative negative outcome, which does not connect two quarterly statistics.',
                jaExplain: '誤り: Otherwise は警告の条件帰結であり、2つの四半期統計を並べる接続には合いません。',
                explainMarks: [
                  ['alternative negative outcome', 'trap'],
                ],
                jaExplainMarks: [
                  ['警告の条件帰結', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Consequently',
                trapTag: 'False-Causation Trap',
                jaTrapTag: '因果捏造の罠',
                explain: 'Wrong: Signals cause-and-effect between two independent commercial real-estate submarkets.',
                jaExplain: '誤り: 独立した2つの商業不動産統計の間に因果関係を作るのは不自然です。',
                explainMarks: [
                  ['cause-and-effect', 'trap'],
                ],
                jaExplainMarks: [
                  ['因果関係', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set8-b133',
            number: 133,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Adjective Modifying Uncountable Noun',
            jaSkillTag: '不可算名詞 feedback を修飾する形容詞選択',
            errorTag: 'Word-Family Modifier Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: 'Slot precedes the uncountable noun "feedback" after transitive verb "receive" -> requires an adjective ("personalized").',
            jaCohesionNote: '動詞 receive と不可算名詞 feedback の間に入り、名詞を修飾できる形容詞 personalized が正解です。',
            cohesionNoteMarks: [
              ['uncountable noun "feedback"', 'cue'],
              ['adjective ("personalized")', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['不可算名詞 feedback', 'cue'],
              ['形容詞 personalized', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'personalize',
                trapTag: 'Verb Form Trap',
                jaTrapTag: '動詞の誤用',
                explain: 'Wrong: Base verb "personalize" cannot modify the noun "feedback" after "will receive".',
                jaExplain: '誤り: 動詞原形 personalize は名詞 feedback の直前に置けません。',
                explainMarks: [
                  ['Base verb "personalize"', 'trap'],
                ],
                jaExplainMarks: [
                  ['動詞原形 personalize', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'personalization',
                trapTag: 'Noun Collision Trap',
                jaTrapTag: '名詞重複の罠',
                explain: 'Wrong: Abstract noun "personalization" does not form a natural modifier before "feedback".',
                jaExplain: '誤り: 抽象名詞 personalization を置くと名詞重複で不自然な句になります。',
                explainMarks: [
                  ['Abstract noun', 'trap'],
                ],
                jaExplainMarks: [
                  ['抽象名詞', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'personalized',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Participial adjective "personalized" accurately describes tailored feedback for each participating supplier.',
                jaExplain: '正解: 参加企業の状況に合わせた「個別化されたフィードバック(personalized feedback)」を表す形容詞です。',
                explainMarks: [
                  ['Participial adjective "personalized"', 'answer'],
                ],
                jaExplainMarks: [
                  ['personalized feedback', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'personally',
                trapTag: 'Adverb-Before-Noun Trap',
                jaTrapTag: '副詞による名詞修飾の誤り',
                explain: 'Wrong: Adverb "personally" cannot directly modify the noun "feedback".',
                jaExplain: '誤り: 副詞 personally は名詞 feedback を修飾できません。',
                explainMarks: [
                  ['Adverb "personally"', 'trap'],
                ],
                jaExplainMarks: [
                  ['副詞 personally', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set8-b134',
            number: 134,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Closing-Paragraph Newsletter Insertion',
            jaSkillTag: '申込開始案内に続けて締切・定員を補足する文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Sentence 1 announces registration for the October clinic opens next Monday at 9:00 A.M. on the Chamber portal. Closing Option A completes the notice naturally with seat capacity and registration priority.',
            jaCohesionNote: '前文の「来週月曜朝9時に10月講座の登録開始」を受け、定員制・先着順の注意事項を添えてニュースレターを締めくくる A が最も適切です。',
            cohesionNoteMarks: [
              ['opens next Monday at 9:00 A.M.', 'cue'],
              ['Option A', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['10月講座の登録開始', 'cue'],
              ['定員制・先着順', 'answer'],
              ['A', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Because seating is capped at thirty companies, applicants are encouraged to reserve a spot promptly.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Gives a clear practical reason to register promptly when the portal opens next Monday.',
                jaExplain: '正解: 月曜9時の登録開始に合わせ、30社限定のため早めの予約を促す自然な結びの一文です。',
                explainMarks: [
                  ['practical reason to register promptly', 'answer'],
                ],
                jaExplainMarks: [
                  ['早めの予約を促す', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'By contrast, second-quarter port container volume dropped sharply compared with the previous spring.',
                trapTag: 'Passage Contradiction Trap',
                jaTrapTag: '本文内容との矛盾',
                explain: 'Wrong: Claims port volume dropped sharply, directly contradicting Paragraph 1 ("climbed 14 percent").',
                jaExplain: '誤り: 第1段落の「14%増加(climbed 14 percent)」と真っ向から矛盾する誤情報です。',
                explainMarks: [
                  ['contradicting Paragraph 1', 'trap'],
                ],
                jaExplainMarks: [
                  ['矛盾', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'All municipal parking meters along Oak Avenue accept contactless credit cards and mobile wallets.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Street parking meter payment methods do not follow a registration-opening announcement.',
                jaExplain: '誤り: 路上パーキングメーターの決済方法は講座申込開始の結びとして完全に無関係です。',
                explainMarks: [
                  ['do not follow', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Several downtown restaurants recently introduced seasonal lunch menus featuring local harvest produce.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Local restaurant menus break the focus on the October procurement clinic registration.',
                jaExplain: '誤り: 飲食店のランチメニューの話題は10月調達クリニックの募集案内と繋がりません。',
                explainMarks: [
                  ['break the focus', 'trap'],
                ],
                jaExplainMarks: [
                  ['繋がりません', 'trap'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set8-g2',
        range: [135, 138],
        doc: {
          genre: 'instructions',
          tabLabel: 'Instructions',
          title: 'Standard Operating Procedure: Automated Pallet Crane Lockout',
          meta: [
            ['Facility', 'Cascade Cold-Storage Facilities'],
            ['Document', 'Safety Protocol #CS-88'],
            ['Safety Desk', 'safety@cascadecold.com'],
          ],
          paragraphs: [
            [
              'Maintenance technicians must follow strict lockout-tagout controls before entering any automated pallet-retrieval aisle inside Vaults 1 through 4. Always ',
              { blank: 135 },
              ' that the aisle selector dial on the master control cabinet is turned to Manual Isolation before removing a safety gate padlock.',
            ],
            [
              {
                cohesion: true,
                text: '',
              },
              { blank: 136 },
              ' stepping past the perimeter light curtain, each technician must attach a personal brass padlock and dated identification tag to the main power breaker.',
              ' ',
              { blank: 137 },
              ' ',
              {
                cohesion: true,
                text: 'Only after every worker has removed that personal tag at the end of the shift may the supervisor restore automated crane power.',
              },
            ],
            [
              'Never bypass an optical sensor or lend a breaker key to a coworker during joint repairs. Violating ',
              { blank: 138 },
              ' safeguards can trigger an immediate crane fault shutdown and mandatory safety retraining.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set8-b135',
            number: 135,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Safety-Procedure Verification Verb',
            jaSkillTag: '安全手順における「確認する」動詞 verify',
            errorTag: 'Clause Verb Selection Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'B',
            cohesionNote: 'Imperative verb + "that the aisle selector dial... is turned to Manual Isolation" -> "verify" (= check and confirm accuracy).',
            jaCohesionNote: '「切替ダイヤルが手動分離になっていることを必ず確認せよ」という意味で、that節を直接取れる動詞 verify が正解です。',
            cohesionNoteMarks: [
              ['"that the aisle selector dial... is turned to Manual Isolation"', 'cue'],
              ['"verify"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['that節', 'cue'],
              ['verify', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'comply',
                trapTag: 'Intransitive Preposition Trap',
                jaTrapTag: '自動詞（with必須）の罠',
                explain: 'Wrong: "comply" is intransitive ("comply with rules") and cannot take a "that"-clause.',
                jaExplain: '誤り: comply は自動詞（comply with〜）であり、後ろに that節を直接置けません。',
                explainMarks: [
                  ['intransitive', 'trap'],
                  ['cannot take a "that"-clause', 'cue'],
                ],
                jaExplainMarks: [
                  ['自動詞', 'trap'],
                  ['that節', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'verify',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Transitive verb "verify" takes the "that"-clause cleanly to instruct technicians to double-check the switch state.',
                jaExplain: '正解: 制御盤のスイッチ位置が安全状態にあることを「確認する(verify that...)」という正確な表現です。',
                explainMarks: [
                  ['Transitive verb "verify"', 'answer'],
                ],
                jaExplainMarks: [
                  ['verify that...', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'disregard',
                trapTag: 'Opposite Meaning Trap',
                jaTrapTag: '逆意味（無視する）',
                explain: 'Wrong: "disregard" means ignore, the exact opposite of mandatory safety checks.',
                jaExplain: '誤り: disregard（無視する）では安全確認手順と正反対の意味になります。',
                explainMarks: [
                  ['exact opposite', 'trap'],
                ],
                jaExplainMarks: [
                  ['正反対', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'occupy',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（占める）',
                explain: 'Wrong: "occupy" takes physical places or time, never a "that"-clause.',
                jaExplain: '誤り: occupy は場所や時間を占める動詞であり、that節を目的語に取れません。',
                explainMarks: [
                  ['never a "that"-clause', 'trap'],
                ],
                jaExplainMarks: [
                  ['that節', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set8-b136',
            number: 136,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Sequential Preposition Before Gerund',
            jaSkillTag: '作業の前後順を示す前置詞句 Prior to (-ing)',
            errorTag: 'Preposition Logic & Sequence Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'D',
            cohesionNote: 'Lockout padlock must be attached BEFORE crossing the light curtain into the crane aisle -> sequential preposition "Prior to" (+ gerund "stepping").',
            jaCohesionNote: '安全領域に入る「前に」必ず個人の南京錠とタグを取り付けるという安全上の前後手順なので、Prior to（〜の前に）が正解です。',
            cohesionNoteMarks: [
              ['BEFORE crossing the light curtain', 'cue'],
              ['"Prior to"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['入る「前に」', 'cue'],
              ['Prior to', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Regardless of',
                trapTag: 'Concessive Logic Trap',
                jaTrapTag: '「〜に関わらず」の誤用',
                explain: 'Wrong: "Regardless of stepping past" makes no sense for a mandatory pre-entry safety step.',
                jaExplain: '誤り: 「進入することに関わらず」では入室前必須ロックアウトの意味になりません。',
                explainMarks: [
                  ['pre-entry safety step', 'cue'],
                ],
                jaExplainMarks: [
                  ['入室前必須', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Instead of',
                trapTag: 'Replacement Trap',
                jaTrapTag: '代替表現の誤用',
                explain: 'Wrong: Technicians ARE entering the aisle to perform maintenance; attaching the lock happens before entering, not instead of entering.',
                jaExplain: '誤り: 技術者は点検のために中に入るので、「入る代わりに」では手順が矛盾します。',
                explainMarks: [
                  ['not instead of entering', 'trap'],
                ],
                jaExplainMarks: [
                  ['手順が矛盾', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'Due to',
                trapTag: 'Causal Preposition Trap',
                jaTrapTag: '理由表現の誤用',
                explain: 'Wrong: "Due to stepping past" states a past cause rather than the required sequence before entry.',
                jaExplain: '誤り: Due to は原因「〜のために」であり、動作の前段階を示す手順指示には合いません。',
                explainMarks: [
                  ['past cause', 'trap'],
                ],
                jaExplainMarks: [
                  ['原因「〜のために」', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Prior to',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Prepositional phrase "Prior to" (= before) governs gerund "stepping" to enforce attaching the lock before entering.',
                jaExplain: '正解: Prior to + 動名詞 stepping で「〜に立ち入る前に」という安全上の順序を明確に示します。',
                explainMarks: [
                  ['"Prior to"', 'answer'],
                  ['gerund "stepping"', 'cue'],
                ],
                jaExplainMarks: [
                  ['Prior to + 動名詞', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set8-b137',
            number: 137,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Middle-Paragraph Bidirectional Insertion',
            jaSkillTag: '共同作業時の複数ロック手順を繋ぐ一文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Sentence 1 mentions each technician attaching a personal padlock and tag; Sentence 3 requires that "every worker has removed that personal tag at the end of the shift". The inserted sentence introduces multi-technician crews each placing their own lock on the multi-hasp bracket.',
            jaCohesionNote: '直前文の「各技術者が南京錠とタグを取り付ける」を受け、直後文の「全作業員がその個人タグを外した後でなければ(every worker... that personal tag)」に複数名作業時のルールで繋ぐ A のみが一致します。',
            cohesionNoteMarks: [
              ['attaching a personal padlock and tag', 'cue'],
              ['"every worker has removed that personal tag at the end of the shift"', 'cue'],
              ['multi-technician crews', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['各技術者が南京錠とタグ', 'cue'],
              ['全作業員がその個人タグ', 'cue'],
              ['A', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'When mechanics enter the same vault together, each person must add a separate lock.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Bridges individual lock attachment backward and explains why "every worker" must remove a personal tag before power returns.',
                jaExplain: '正解: 複数名入室時は各自が個別に施錠するルールを示し、直後の「全作業員がタグを外すまで復電不可」と緊密に接続します。',
                explainMarks: [
                  ['individual lock attachment', 'answer'],
                  ['"every worker"', 'cue'],
                ],
                jaExplainMarks: [
                  ['各自が個別に施錠', 'answer'],
                  ['全作業員', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Cold-storage shipping pallets are weighed automatically at the outbound loading scale before dispatch.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Outbound pallet weighing interrupts the lockout-tagout sequence and ignores multi-worker tags.',
                jaExplain: '誤り: 出荷計量の話題は安全ロックアウトの手順から逸脱しています。',
                explainMarks: [
                  ['interrupts the lockout-tagout sequence', 'trap'],
                ],
                jaExplainMarks: [
                  ['手順から逸脱', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'Insulated freezer jackets and thermal gloves are stored in lockers beside the employee break room.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Gear locker locations do not connect individual padlocks to "every worker" removing tags at shift end.',
                jaExplain: '誤り: 防寒着ロッカーの場所は、電源遮断タグの解除ルールとは繋がりません。',
                explainMarks: [
                  ['do not connect', 'trap'],
                ],
                jaExplainMarks: [
                  ['繋がりません', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'Electricity rates in the Cascade industrial park are discounted during overnight winter hours.',
                trapTag: 'Off-Topic Cost Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Overnight utility tariffs are completely unrelated to crane power-restoration safety rules.',
                jaExplain: '誤り: 夜間電気料金割引の話題はクレーン安全手順と無関係です。',
                explainMarks: [
                  ['completely unrelated', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set8-b138',
            number: 138,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Anaphoric Summary Noun Phrase',
            jaSkillTag: '直前までの安全手順全体を受ける指示語 these',
            errorTag: 'Number & Scope Reference Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Preceding sentences outline multiple safety controls (lockout dial, personal padlock, never bypassing sensors or lending keys) -> plural demonstrative "these" before plural "safeguards".',
            jaCohesionNote: '前文までに挙げられた複数の安全対策（手動分離・施錠・センサー迂回禁止等）をまとめ、複数名詞 safeguards を修飾する指示限定詞 these が正解です。',
            cohesionNoteMarks: [
              ['multiple safety controls', 'cue'],
              ['"these" before plural "safeguards"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['複数の安全対策', 'cue'],
              ['複数名詞 safeguards', 'cue'],
              ['these', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'that',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（単数用）',
                explain: 'Wrong: Singular "that" cannot modify the plural noun "safeguards".',
                jaExplain: '誤り: 単数用の that は複数名詞 safeguards を修飾できません。',
                explainMarks: [
                  ['Singular "that"', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数用の that', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'another',
                trapTag: 'Number & Meaning Trap',
                jaTrapTag: '単複・意味不整合',
                explain: 'Wrong: "another" takes a singular noun and refers to a new item rather than the safeguards just explained.',
                jaExplain: '誤り: another は単数名詞専用であり、直前に述べた対策を指す指示語にもなりません。',
                explainMarks: [
                  ['takes a singular noun', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数名詞専用', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'these',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Plural demonstrative "these" refers cleanly back to the safety rules described in the SOP.',
                jaExplain: '正解: 複数指示詞 these により、これまで列挙した安全規定を指す these safeguards を完成させます。',
                explainMarks: [
                  ['Plural demonstrative "these"', 'answer'],
                ],
                jaExplainMarks: [
                  ['複数指示詞 these', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'either',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（単数用）',
                explain: 'Wrong: "either" requires a singular countable noun ("either safeguard"), not plural "safeguards".',
                jaExplain: '誤り: either は単数名詞と組むため複数形 safeguards の前には置けません。',
                explainMarks: [
                  ['singular countable noun', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数名詞と組む', 'trap'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // SET 9 (Wave 3, 800-990): Advertisement + Webpage/FAQ (closing #134, opening #135)
  // =========================================================================
  {
    id: 'prac-p6-set9',
    section: 'reading',
    part: 6,
    kind: 'part6',
    difficulty: '800-990',
    targetSeconds: 240,
    title: 'Workspace Catalogs & Virtual Summit Guides',
    jaTitle: '法人オフィス家具広告とオンライン学会FAQ',
    summary: 'Complete a commercial ergonomic seating promotion and a virtual conference speaker FAQ (8 blanks total), integrating "one / those" anaphors, conditional discourse connectors, and opening/closing insertions.',
    jaSummary: '法人向けエルゴノミクスチェア広告とオンライン学会登壇者FAQ（全8問）。代名詞照応・条件を表す接続詞 Provided that・冒頭と結末の文挿入を演習します。',
    remedialLessonId: 'r6-bidirectional-insertion',
    groups: [
      {
        id: 'prac-p6-set9-g1',
        range: [131, 134],
        doc: {
          genre: 'advertisement',
          tabLabel: 'Advertisement',
          title: 'Equip Every Workstation with Ironclad Ergonomic Seating',
          meta: [
            ['Company', 'Ironclad Ergonomic Seating'],
            ['Offer Code', 'WORKPLACE25'],
            ['Sales Desk', 'sales@ironcladseating.com'],
          ],
          paragraphs: [
            [
              'Outfitting an expanding open-plan office requires chairs that support eight-hour shifts without costly maintenance replacements. Ironclad Ergonomic Seating designs breathable mesh task chairs tested to outlast conventional foam ',
              { blank: 131 },
              ' by more than five years.',
            ],
            [
              'Each Meridian-Pro chair features synchronized lumbar tension, four-way armrests, and casters engineered to glide ',
              { blank: 132 },
              ' over both low-pile carpet and hardwood flooring.',
            ],
            [
              'Corporate facilities teams ordering twenty-five or more units before October 31 receive ',
              { blank: 133 },
              ' white-glove assembly and old-chair haul-away at no additional charge. Every commercial order is also backed by our twelve-year structural frame warranty.',
            ],
            [
              'Visit our online catalog to request fabric swatches or schedule an on-site showroom trial for your staff. ',
              { blank: 134 },
              '',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set9-b131',
            number: 131,
            patternId: 'p6.anaphoric-reference',
            isInsertion: false,
            skillTag: 'Anaphoric Noun Substitution (ones)',
            jaSkillTag: '前出の複数名詞 task chairs を受ける代名詞 ones',
            errorTag: 'One vs. Ones / That / Those Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'A',
            cohesionNote: 'Replaces the plural countable noun "task chairs" after the adjective/noun modifier "conventional foam" -> plural prop-pronoun "ones".',
            jaCohesionNote: '直前の複数名詞 task chairs の繰り返しを避け、形容詞・名詞修飾語(conventional foam)の後ろで複数名詞を受ける代名詞 ones が正解です。',
            cohesionNoteMarks: [
              ['plural countable noun "task chairs"', 'cue'],
              ['"conventional foam"', 'cue'],
              ['"ones"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['複数名詞 task chairs', 'cue'],
              ['代名詞 ones', 'answer'],
            ],
            l1Trap: 'Notice why "those" fails after an adjective: English says "conventional foam ones" (with a pre-modifier), whereas "those" replaces a noun followed by a post-modifier like "those made of foam".',
            jaL1Trap: '「従来品のもの」＝ those と反射で選びがちですが、前に修飾語(conventional foam)が付くときは those ではなく ones（または one）を使うのが英語の厳密な語法です。',
            l1TrapMarks: [
              ['"those" fails after an adjective', 'trap'],
              ['"conventional foam ones"', 'answer'],
            ],
            jaL1TrapMarks: [
              ['those', 'trap'],
              ['修飾語(conventional foam)', 'cue'],
              ['ones', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'ones',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Plural "ones" substitutes cleanly for "task chairs" after the pre-modifier "conventional foam".',
                jaExplain: '正解: 修飾語 conventional foam の後ろで複数名詞 task chairs を置き換える代名詞 ones です。',
                explainMarks: [
                  ['Plural "ones"', 'answer'],
                  ['"task chairs"', 'cue'],
                ],
                jaExplainMarks: [
                  ['代名詞 ones', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'one',
                trapTag: 'Number Agreement Trap',
                jaTrapTag: '単複不一致（単数用）',
                explain: 'Wrong: Singular "one" cannot substitute for plural "mesh task chairs" without a determiner ("a conventional foam one").',
                jaExplain: '誤り: 複数名詞 chairs の言い換えに無冠詞の単数 one は置けません。',
                explainMarks: [
                  ['Singular "one"', 'trap'],
                ],
                jaExplainMarks: [
                  ['単数 one', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'those',
                trapTag: 'Pre-Modifier Syntax Trap',
                jaTrapTag: '修飾語直後の those 罠',
                explain: 'Wrong: Demonstrative "those" cannot follow an attributive modifier ("conventional foam those" is ungrammatical).',
                jaExplain: '誤り: 形容詞・名詞修飾語の後ろに those を続ける表現(foam those)は文法的に不可です。',
                explainMarks: [
                  ['"conventional foam those" is ungrammatical', 'trap'],
                ],
                jaExplainMarks: [
                  ['文法的に不可', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'it',
                trapTag: 'Pronoun Syntax & Number Trap',
                jaTrapTag: '単複・修飾不可の罠',
                explain: 'Wrong: Personal pronoun "it" is singular and cannot take pre-modifiers like "conventional foam".',
                jaExplain: '誤り: 代名詞 it は単数かつ形容詞などの修飾語を前に置けません。',
                explainMarks: [
                  ['cannot take pre-modifiers', 'trap'],
                ],
                jaExplainMarks: [
                  ['修飾語を前に置けません', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set9-b132',
            number: 132,
            patternId: 'p6.word-form-grammar',
            isInsertion: false,
            skillTag: 'Verb-Modifying Manner Adverb',
            jaSkillTag: '自動詞 glide を修飾する様態副詞',
            errorTag: 'Adjective vs. Adverb Word Form Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Intransitive infinitive "to glide" needs a manner adverb before the prepositional phrase "over both low-pile carpet and hardwood flooring" -> "smoothly".',
            jaCohesionNote: '不定詞動詞 to glide（滑らかに動く）の動作を後ろから修飾できるのは副詞 smoothly のみです。',
            cohesionNoteMarks: [
              ['infinitive "to glide"', 'cue'],
              ['"smoothly"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['動詞 to glide', 'cue'],
              ['副詞 smoothly', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'smooth',
                trapTag: 'Adjective Form Trap',
                jaTrapTag: '形容詞の誤用',
                explain: 'Wrong: Adjective "smooth" cannot modify the action verb "glide".',
                jaExplain: '誤り: 形容詞 smooth は動作動詞 glide を修飾できません。',
                explainMarks: [
                  ['Adjective "smooth"', 'trap'],
                ],
                jaExplainMarks: [
                  ['形容詞 smooth', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'smoothness',
                trapTag: 'Noun Form Trap',
                jaTrapTag: '名詞の誤用',
                explain: 'Wrong: Noun "smoothness" cannot follow intransitive "to glide" without a preposition.',
                jaExplain: '誤り: 名詞 smoothness は自動詞 glide の後ろにそのまま置けません。',
                explainMarks: [
                  ['Noun "smoothness"', 'trap'],
                ],
                jaExplainMarks: [
                  ['名詞 smoothness', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'smoothed',
                trapTag: 'Verb / Participle Trap',
                jaTrapTag: '過去分詞の誤用',
                explain: 'Wrong: Past participle "smoothed" does not modify "to glide".',
                jaExplain: '誤り: 過去分詞 smoothed は動作修飾の副詞位置に入れません。',
                explainMarks: [
                  ['Past participle "smoothed"', 'trap'],
                ],
                jaExplainMarks: [
                  ['過去分詞 smoothed', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'smoothly',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Adverb "smoothly" modifies "glide" to describe effortless caster movement.',
                jaExplain: '正解: 「カーペットでもフローリングでも滑らかに動く(glide smoothly)」を表す副詞です。',
                explainMarks: [
                  ['Adverb "smoothly"', 'answer'],
                ],
                jaExplainMarks: [
                  ['glide smoothly', 'answer'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set9-b133',
            number: 133,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Promotional Free-Service Adjective',
            jaSkillTag: '無料特典サービスを表す形容詞 complimentary',
            errorTag: 'Context-Redundancy & Meaning Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'C',
            cohesionNote: 'Sentence ends with "at no additional charge" -> "complimentary" (= included free as a promotional perk) reinforces the bulk-order benefit.',
            jaCohesionNote: '文末の at no additional charge（追加料金なしで）と呼応し、大量注文特典として「無料の」設営・引き取りサービスを表す形容詞 complimentary が正解です。',
            cohesionNoteMarks: [
              ['"at no additional charge"', 'cue'],
              ['"complimentary"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['at no additional charge', 'cue'],
              ['complimentary', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'mandatory',
                trapTag: 'Polarity Trap',
                jaTrapTag: '意味不整合（義務的な）',
                explain: 'Wrong: "mandatory" frames assembly and haul-away as an obligation rather than a free promotional perk.',
                jaExplain: '誤り: mandatory（必須の・義務的な）では、大量注文の無料特典という訴求に合いません。',
                explainMarks: [
                  ['obligation', 'trap'],
                ],
                jaExplainMarks: [
                  ['義務的な', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'tentative',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（仮の）',
                explain: 'Wrong: "tentative" means unconfirmed and undermines a guaranteed bulk-order offer.',
                jaExplain: '誤り: tentative（暫定的な）では保証された法人特典の説明になりません。',
                explainMarks: [
                  ['unconfirmed', 'trap'],
                ],
                jaExplainMarks: [
                  ['暫定的な', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'complimentary',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "complimentary" (= provided free of charge) pairs naturally with "at no additional charge" in promotional copy.',
                jaExplain: '正解: 無料特典を表す定番ビジネス形容詞 complimentary です。',
                explainMarks: [
                  ['"complimentary"', 'answer'],
                  ['"at no additional charge"', 'cue'],
                ],
                jaExplainMarks: [
                  ['complimentary', 'answer'],
                ],
              },
              {
                key: 'D',
                text: 'confidential',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（機密の）',
                explain: 'Wrong: "confidential" means secret and makes no sense modifying chair assembly and haul-away.',
                jaExplain: '誤り: confidential（機密の）は椅子の組み立てや回収作業を修飾しません。',
                explainMarks: [
                  ['secret', 'trap'],
                ],
                jaExplainMarks: [
                  ['機密の', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set9-b134',
            number: 134,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Closing-Paragraph Promotional Insertion',
            jaSkillTag: '広告末尾のショールーム体験案内に繋ぐ文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Sentence 1 invites readers to request fabric swatches or schedule an on-site showroom trial. The closing option ties the trial directly to Offer Code WORKPLACE25 from the header before the October 31 deadline.',
            jaCohesionNote: '前文の「生地見本請求・ショールーム試座予約」と冒頭ヘッダーの特典コード WORKPLACE25 を結び、10月31日までの見積相談で広告を締めくくる B が最適です。',
            cohesionNoteMarks: [
              ['schedule an on-site showroom trial', 'cue'],
              ['Offer Code WORKPLACE25', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['ショールーム試座予約', 'cue'],
              ['WORKPLACE25', 'cue'],
              ['B', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Our structural frame warranty excludes all commercial orders placed before November 1.',
                trapTag: 'Passage Contradiction Trap',
                jaTrapTag: '本文内容との矛盾',
                explain: 'Wrong: Contradicts Paragraph 3, which promises that every commercial order carries a twelve-year warranty.',
                jaExplain: '誤り: 第3段落の「すべての法人注文に12年保証が付帯する」と矛盾します。',
                explainMarks: [
                  ['Contradicts Paragraph 3', 'trap'],
                ],
                jaExplainMarks: [
                  ['矛盾', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'Mention code WORKPLACE25 when booking your consultation to lock in free delivery and assembly.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Links the showroom booking directly back to the header offer code and the Paragraph 3 bulk-delivery perk.',
                jaExplain: '正解: 相談予約時にコード WORKPLACE25 を伝えることで無料配送・組立特典が適用されるという広告の完璧な締めくくりです。',
                explainMarks: [
                  ['header offer code', 'answer'],
                  ['bulk-delivery perk', 'cue'],
                ],
                jaExplainMarks: [
                  ['WORKPLACE25', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'Residential dining tables crafted from solid oak require quarterly polishing with mineral oil.',
                trapTag: 'Off-Topic Thread Trap',
                jaTrapTag: '話題逸脱の罠',
                explain: 'Wrong: Care tips for home oak dining tables are unrelated to an office-seating advertisement.',
                jaExplain: '誤り: 家庭用ダイニングテーブルの手入れ方法はオフィスチェア広告の結びとして無関係です。',
                explainMarks: [
                  ['unrelated', 'trap'],
                ],
                jaExplainMarks: [
                  ['無関係', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'However, all Ironclad showrooms closed permanently to business visitors earlier this summer.',
                trapTag: 'Immediate Self-Contradiction',
                jaTrapTag: '直前文との矛盾',
                explain: 'Wrong: Directly contradicts Sentence 1 inviting staff to schedule an on-site showroom trial.',
                jaExplain: '誤り: 直前文の「現地ショールーム試座の予約」を即座に否定してしまい矛盾します。',
                explainMarks: [
                  ['Directly contradicts Sentence 1', 'trap'],
                ],
                jaExplainMarks: [
                  ['矛盾', 'trap'],
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'prac-p6-set9-g2',
        range: [135, 138],
        doc: {
          genre: 'webpage-faq',
          tabLabel: 'Web page',
          title: 'SummitLink Virtual Conferences - Presenter Onboarding & Captioning FAQ',
          url: 'https://www.summitlinkconf.org/presenter-faq',
          meta: [
            ['Platform', 'SummitLink Virtual Conferences'],
            ['Audience', 'Keynote & Panel Presenters'],
            ['Help Desk', 'speakers@summitlinkconf.org'],
          ],
          paragraphs: [
            [
              'Q: What technical steps must guest speakers complete before their live virtual broadcast?',
              ' ',
              { blank: 135 },
              ' During that ten-minute check, an audio engineer will test your microphone clarity and verify dual-screen slide transitions.',
            ],
            [
              'Q: How are live multilingual captions and post-event video recordings handled?',
              ' Real-time captions appear automatically in English, Japanese, and Spanish throughout each live broadcast. Once a session concludes, an edited high-definition replay ',
              { blank: 136 },
              ' to the conference archive within forty-eight hours for registered attendees.',
            ],
            [
              'Q: May presenters share supplementary spreadsheets or PDF handouts with audience members?',
              ' Yes, presenters may post downloadable reference packets inside the session chat panel, ',
              { blank: 137 },
              ' all embedded client data has been anonymized prior to upload.',
            ],
            [
              'Q: What should a speaker do if local Internet bandwidth drops mid-presentation?',
              ' Keep a telephone nearby so our backstage producer can seamlessly ',
              { blank: 138 },
              ' your audio feed onto a toll-free dial-in line while advancing your uploaded backup slides.',
            ],
          ],
        },
        blanks: [
          {
            id: 'prac-p6-set9-b135',
            number: 135,
            patternId: 'p6.sentence-insertion',
            isInsertion: true,
            skillTag: 'Opening-Paragraph FAQ Insertion',
            jaSkillTag: 'FAQ冒頭で直後の「During that ten-minute check」を導入する文挿入',
            errorTag: 'Part 6 Bidirectional Sentence Insertion',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'C',
            cohesionNote: 'Sentence 1 asks what steps speakers must complete before broadcasting; Sentence 3 opens with "During that ten-minute check, an audio engineer will test...". Only Option C introduces a mandatory ten-minute technical check.',
            jaCohesionNote: '質問文の「本番前の必須手順は何か」に答えつつ、直後文の "During that ten-minute check" の先行詞となる「10分間の事前接続チェック」を導入しているのは C のみです。',
            cohesionNoteMarks: [
              ['what steps speakers must complete', 'cue'],
              ['"During that ten-minute check, an audio engineer will test..."', 'cue'],
              ['mandatory ten-minute technical check', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['During that ten-minute check', 'cue'],
              ['10分間の事前接続チェック', 'answer'],
              ['C', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'Keynote honorarium checks are mailed by our accounting office within thirty days after the summit.',
                trapTag: 'Missing Antecedent Trap',
                jaTrapTag: '指示対象欠落の罠',
                explain: 'Wrong: Speaker honorarium checks neither answer the pre-broadcast technical question nor introduce "that ten-minute check".',
                jaExplain: '誤り: 謝礼小切手の送付時期は本番前の技術手順の答えにならず、that ten-minute check の先行詞もありません。',
                explainMarks: [
                  ['"that ten-minute check"', 'cue'],
                ],
                jaExplainMarks: [
                  ['that ten-minute check', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'Registered audience members may submit written questions to moderators using the mobile event app.',
                trapTag: 'Wrong Audience & Antecedent Trap',
                jaTrapTag: '主語ずれ・指示対象欠落',
                explain: 'Wrong: Describes audience Q&A features rather than speaker technical steps or "that ten-minute check".',
                jaExplain: '誤り: 視聴者の質問投稿手順であり、登壇者の事前確認でも「10分間チェック」でもありません。',
                explainMarks: [
                  ['audience Q&A features', 'trap'],
                ],
                jaExplainMarks: [
                  ['視聴者の質問投稿', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'All presenters must log into the greenroom portal at least thirty minutes early for a brief ten-minute equipment check.',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Answers the FAQ directly and supplies the exact antecedent ("a brief ten-minute equipment check") for "During that ten-minute check".',
                jaExplain: '正解: 開始30分前の入室と10分間の機材チェックを指示し、直後文の During that ten-minute check と完璧に接続します。',
                explainMarks: [
                  ['"a brief ten-minute equipment check"', 'answer'],
                  ['"During that ten-minute check"', 'cue'],
                ],
                jaExplainMarks: [
                  ['10分間の機材チェック', 'answer'],
                  ['During that ten-minute check', 'cue'],
                ],
              },
              {
                key: 'D',
                text: 'However, pre-recorded panel discussions do not require live audience polling or interactive breakout rooms.',
                trapTag: 'Off-Topic & Contradiction Trap',
                jaTrapTag: '話題逸脱・指示語欠落',
                explain: 'Wrong: Ignores live speaker prep and leaves "During that ten-minute check" without an antecedent.',
                jaExplain: '誤り: 録画セッションの話に逸れており、直後の「その10分間チェック」の根拠がなくなります。',
                explainMarks: [
                  ['without an antecedent', 'trap'],
                ],
                jaExplainMarks: [
                  ['根拠がなくなります', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set9-b136',
            number: 136,
            patternId: 'p6.cross-sentence-tense',
            isInsertion: false,
            skillTag: 'Time-Clause Future Passive',
            jaSkillTag: 'Once 節に続く主節の未来受動態',
            errorTag: 'Active vs. Passive Future Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'A',
            cohesionNote: 'Subject "an edited high-definition replay" cannot upload itself, and "Once a session concludes" sets a future schedule -> future passive "will be uploaded".',
            jaCohesionNote: '主語が「編集済み高画質リプレイ動画」であり自らアップロードするのではなく「アップロードされる側」かつ、Once 節以降の将来の自動処理なので未来受動態 will be uploaded が正解です。',
            cohesionNoteMarks: [
              ['"an edited high-definition replay"', 'cue'],
              ['"will be uploaded"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['編集済み高画質リプレイ動画', 'cue'],
              ['will be uploaded', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'will be uploaded',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Future passive matches the inanimate subject "replay" and the post-session workflow.',
                jaExplain: '正解: 動画データがセッション終了後48時間以内に「アップロードされる」を表す未来受動態です。',
                explainMarks: [
                  ['Future passive', 'answer'],
                ],
                jaExplainMarks: [
                  ['未来受動態', 'answer'],
                ],
              },
              {
                key: 'B',
                text: 'will upload',
                trapTag: 'Active Voice Trap',
                jaTrapTag: '能動態の誤用',
                explain: 'Wrong: Active "will upload" has no direct object and wrongly makes the video replay an active uploader.',
                jaExplain: '誤り: 能動態では後ろに目的語がなく、動画自体が何かをアップロードする不自然な文になります。',
                explainMarks: [
                  ['Active "will upload"', 'trap'],
                ],
                jaExplainMarks: [
                  ['能動態', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'had uploaded',
                trapTag: 'Past Perfect Active Trap',
                jaTrapTag: '過去完了能動の罠',
                explain: 'Wrong: Clashes with both the passive subject and the general FAQ schedule.',
                jaExplain: '誤り: 過去完了かつ能動態であり、FAQの通常運用説明と完全に不整合です。',
                explainMarks: [
                  ['passive subject', 'cue'],
                ],
                jaExplainMarks: [
                  ['完全に不整合', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'uploading',
                trapTag: 'Missing Finite Verb',
                jaTrapTag: '述語動詞欠落',
                explain: 'Wrong: Bare "-ing" participle leaves the main clause without a finite verb.',
                jaExplain: '誤り: 分詞単独では主節の述語動詞が欠落してしまいます。',
                explainMarks: [
                  ['without a finite verb', 'trap'],
                ],
                jaExplainMarks: [
                  ['述語動詞が欠落', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set9-b137',
            number: 137,
            patternId: 'p6.discourse-cohesion',
            isInsertion: false,
            skillTag: 'Conditional Restriction Conjunction',
            jaSkillTag: '共有許可の必須条件を導く接続詞表現 Provided that',
            errorTag: 'Condition vs. Contrast Conjunction Trap',
            remedialLessonId: 'r6-bidirectional-insertion',
            correctKey: 'B',
            cohesionNote: 'Presenters may share handouts ONLY on the condition that embedded client data has been anonymized -> conditional conjunction "provided that" (= on condition that).',
            jaCohesionNote: '資料共有が認められる「条件（顧客データが事前に匿名化されていること条件に）」を表す群接続詞 provided that が正解です。',
            cohesionNoteMarks: [
              ['on the condition that', 'cue'],
              ['"provided that"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['条件', 'cue'],
              ['provided that', 'answer'],
            ],
            l1Trap: 'Notice "provided that" looks like the past participle of "provide", so learners often misread it; in Part 5/6 it functions as a conditional conjunction meaning "if / on condition that".',
            jaL1Trap: 'provided that は動詞 provide の過去形ではなく「〜という条件で(if)」を表す900+必須の接続詞表現です。whereas や even though と混同しないよう注意しましょう。',
            l1TrapMarks: [
              ['functions as a conditional conjunction', 'answer'],
            ],
            jaL1TrapMarks: [
              ['provided that', 'answer'],
              ['〜という条件で(if)', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'even though',
                trapTag: 'Concessive Polarity Trap',
                jaTrapTag: '譲歩逆接の罠',
                explain: 'Wrong: "even though" means sharing is allowed despite client data being anonymized, distorting the privacy rule.',
                jaExplain: '誤り: 「匿名化されているにもかかわらず共有できる」では意味のつながりが不自然です。',
                explainMarks: [
                  ['distorting the privacy rule', 'trap'],
                ],
                jaExplainMarks: [
                  ['意味のつながりが不自然', 'trap'],
                ],
              },
              {
                key: 'B',
                text: 'provided that',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: Conditional subordinator "provided that" specifies the privacy condition required to post reference packets.',
                jaExplain: '正解: 資料公開の条件（顧客データの匿名化済み）を明確に課す接続詞句 provided that です。',
                explainMarks: [
                  ['Conditional subordinator "provided that"', 'answer'],
                ],
                jaExplainMarks: [
                  ['provided that', 'answer'],
                ],
              },
              {
                key: 'C',
                text: 'regardless of',
                trapTag: 'Preposition + Clause Trap',
                jaTrapTag: '前置詞句＋節の罠',
                explain: 'Wrong: Prepositional phrase "regardless of" cannot govern the full clause "all embedded client data has been anonymized".',
                jaExplain: '誤り: 前置詞句 regardless of の後ろに S+V の節は置けません。',
                explainMarks: [
                  ['cannot govern the full clause', 'trap'],
                ],
                jaExplainMarks: [
                  ['前置詞句', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'whereas',
                trapTag: 'Contrast Logic Trap',
                jaTrapTag: '対比接続詞の誤用',
                explain: 'Wrong: Contrastive "whereas" does not express a prerequisite condition for sharing files.',
                jaExplain: '誤り: 対比の whereas では資料共有の前提条件になりません。',
                explainMarks: [
                  ['Contrastive "whereas"', 'trap'],
                ],
                jaExplainMarks: [
                  ['対比の whereas', 'trap'],
                ],
              },
            ],
          },
          {
            id: 'prac-p6-set9-b138',
            number: 138,
            patternId: 'p6.context-vocabulary',
            isInsertion: false,
            skillTag: 'Technical Audio-Failover Verb',
            jaSkillTag: '音声回線を別回線へ「切り替える」動詞 switch',
            errorTag: 'Technical Collocation Trap',
            remedialLessonId: 'r6-tense-lexical-flow',
            correctKey: 'D',
            cohesionNote: 'Backstage producer moves "your audio feed onto a toll-free dial-in line" when Internet bandwidth drops -> "switch" (= shift/route from one channel to another).',
            jaCohesionNote: '回線低下時に音声入力(audio feed)を電話のダイヤルイン回線へ「切り替える」を表す動詞 switch が正解です。',
            cohesionNoteMarks: [
              ['"your audio feed onto a toll-free dial-in line"', 'cue'],
              ['"switch"', 'answer'],
            ],
            jaCohesionNoteMarks: [
              ['電話のダイヤルイン回線へ', 'cue'],
              ['switch', 'answer'],
            ],
            options: [
              {
                key: 'A',
                text: 'cancel',
                trapTag: 'Polarity Contradiction Trap',
                jaTrapTag: '逆意味（中止する）',
                explain: 'Wrong: Switching to a dial-in line keeps the presentation running rather than canceling the audio.',
                jaExplain: '誤り: バックアップ通話で発表を継続する文脈であり、音声を中止(cancel)するのではありません。',
                explainMarks: [
                  ['keeps the presentation running', 'cue'],
                ],
                jaExplainMarks: [
                  ['発表を継続する文脈', 'cue'],
                ],
              },
              {
                key: 'B',
                text: 'postpone',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（延期する）',
                explain: 'Wrong: "postpone" delays a scheduled event and cannot pair with "onto a toll-free dial-in line".',
                jaExplain: '誤り: postpone は予定を延期する意味であり、onto〜 の回線移動には使えません。',
                explainMarks: [
                  ['delays a scheduled event', 'trap'],
                ],
                jaExplainMarks: [
                  ['予定を延期する', 'trap'],
                ],
              },
              {
                key: 'C',
                text: 'withhold',
                trapTag: 'Semantic Mismatch',
                jaTrapTag: '意味不整合（差し控える）',
                explain: 'Wrong: "withhold" means hold back information or payment, contradicting keeping the speaker live via phone.',
                jaExplain: '誤り: withhold（差し控える）では電話回線で音声を流し続ける対処法と合いません。',
                explainMarks: [
                  ['hold back', 'trap'],
                ],
                jaExplainMarks: [
                  ['差し控える', 'trap'],
                ],
              },
              {
                key: 'D',
                text: 'switch',
                trapTag: 'Key',
                jaTrapTag: '正解',
                explain: 'Correct: "switch your audio feed onto a toll-free dial-in line" naturally describes failing over to phone audio.',
                jaExplain: '正解: switch A onto B で「音声を電話回線へ切り替える」という自然な運用表現になります。',
                explainMarks: [
                  ['"switch your audio feed onto a toll-free dial-in line"', 'answer'],
                ],
                jaExplainMarks: [
                  ['switch', 'answer'],
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]
