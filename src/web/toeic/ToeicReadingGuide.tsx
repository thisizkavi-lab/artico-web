import { useState } from 'react'
import { toeicHash } from './toeicNavigation'
import ToeicIcon from './components/ToeicIcons'
import { ToeicAnnotatedText, ToeicAnnotationsBar } from './components/ToeicAnnotatedText'
import type { ToeicLanguage, ToeicMark } from './types/toeic'

interface P5Example {
  readonly id: string
  readonly tab: string
  readonly jaTab: string
  readonly speed: string
  readonly sentence: string
  readonly marks: readonly ToeicMark[]
  readonly options: readonly { readonly key: string; readonly text: string; readonly correct?: boolean }[]
  readonly answerKey: string
  readonly answerText: string
  readonly reason: string
  readonly reasonMarks: readonly ToeicMark[]
  readonly jaReason: string
  readonly jaReasonMarks: readonly ToeicMark[]
}

const P5_EXAMPLES: readonly P5Example[] = [
  {
    id: 'p5-skeleton',
    tab: '1 · Clause skeleton',
    jaTab: '1 · 主語と動詞の一致',
    speed: 'Solve in ~12s',
    sentence:
      'The safety revisions proposed by the regional auditing committee last month _____ effect across all plants next Monday.',
    marks: [
      ['The safety revisions', 'cue'],
      ['committee', 'trap'],
      ['last month', 'trap'],
      ['next Monday', 'cue'],
    ],
    options: [
      { key: 'A', text: 'taking' },
      { key: 'B', text: 'takes' },
      { key: 'C', text: 'take', correct: true },
      { key: 'D', text: 'took' },
    ],
    answerKey: 'C',
    answerText: 'take',
    reason: 'Looking only two words before the blank tricks you into takes (committee) or took (last month). The true subject is plural safety revisions, and next Monday locks in simple present take.',
    reasonMarks: [
      ['takes', 'trap'],
      ['committee', 'trap'],
      ['took', 'trap'],
      ['last month', 'trap'],
      ['safety revisions', 'cue'],
      ['next Monday', 'cue'],
      ['take', 'answer'],
    ],
    jaReason: '空所直前の committee や last month だけを見ると takes・took に騙されます。本物の主語は複数 safety revisions、施行日は文末の next Monday なので take が正解です。',
    jaReasonMarks: [
      ['committee', 'trap'],
      ['last month', 'trap'],
      ['takes・took', 'trap'],
      ['safety revisions', 'cue'],
      ['next Monday', 'cue'],
      ['take', 'answer'],
    ],
  },
  {
    id: 'p5-prep-conj',
    tab: '2 · Preposition vs. conjunction',
    jaTab: '2 · 前置詞 vs 接続詞',
    speed: 'Solve in ~8s',
    sentence:
      '_____ the heavy snowfall earlier this morning, all commuter trains departed on schedule.',
    marks: [
      ['the heavy snowfall earlier this morning', 'cue'],
      ['departed on schedule', 'answer'],
    ],
    options: [
      { key: 'A', text: 'Although' },
      { key: 'B', text: 'Despite', correct: true },
      { key: 'C', text: 'Because' },
      { key: 'D', text: 'Unless' },
    ],
    answerKey: 'B',
    answerText: 'Despite',
    reason: 'Check whether a verb follows the blank. The heavy snowfall earlier this morning is a noun phrase with no verb, eliminating Although, Because, and Unless immediately so Despite wins.',
    reasonMarks: [
      ['The heavy snowfall earlier this morning', 'cue'],
      ['Although', 'trap'],
      ['Because', 'trap'],
      ['Unless', 'trap'],
      ['Despite', 'answer'],
    ],
    jaReason: '空所の後ろに動詞があるかで即決。the heavy snowfall earlier this morning は名詞句（動詞なし）なので接続詞の Although・Because・Unless は除外され、前置詞 Despite が確定します。',
    jaReasonMarks: [
      ['the heavy snowfall earlier this morning', 'cue'],
      ['Although・Because・Unless', 'trap'],
      ['Despite', 'answer'],
    ],
  },
  {
    id: 'p5-collocation',
    tab: '3 · Business collocation',
    jaTab: '3 · ビジネス固定表現',
    speed: 'Solve in ~15s',
    sentence:
      'Customers who purchase a yearly pass are _____ for complimentary entry to all weekend workshops.',
    marks: [
      ['are', 'cue'],
      ['for', 'cue'],
      ['complimentary entry', 'answer'],
    ],
    options: [
      { key: 'A', text: 'eligible', correct: true },
      { key: 'B', text: 'capable' },
      { key: 'C', text: 'reliable' },
      { key: 'D', text: 'available' },
    ],
    answerKey: 'A',
    answerText: 'eligible',
    reason: 'Check the preposition right after the blank: eligible pairs naturally with for (eligible for complimentary entry), whereas capable requires of and available takes to.',
    reasonMarks: [
      ['eligible', 'answer'],
      ['for', 'cue'],
      ['capable', 'trap'],
      ['available', 'trap'],
    ],
    jaReason: '直後の前置詞 for が決め手。eligible for（〜の資格がある）が形と意味の両方で合致し、capable（of）や available（to）は語法が合いません。',
    jaReasonMarks: [
      ['for', 'cue'],
      ['eligible for', 'answer'],
      ['capable', 'trap'],
      ['available', 'trap'],
    ],
  },
]

const P6_CHOICES_132: readonly { readonly key: string; readonly text: string; readonly correct?: boolean }[] = [
  { key: 'A', text: 'The parking garage was originally built twenty years ago.' },
  { key: 'B', text: 'Temporary permits for the East Lot will be issued to affected drivers.', correct: true },
  { key: 'C', text: 'Please remember to lock your bicycle in the basement rack.' },
  { key: 'D', text: 'Resurfacing costs will be shared with neighboring offices.' },
]

const P7_CHAT: readonly {
  readonly who: string
  readonly time: string
  readonly text: string
  readonly marks?: readonly ToeicMark[]
  readonly highlightRow?: boolean
}[] = [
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
    highlightRow: true,
  },
]

const P7_DOUBLE_RATES: readonly (readonly [string, string])[] = [
  ['Early Bird (by May 10)', '$180'],
  ['Standard (May 11-25)', '$240'],
  ['On-site (May 26+)', '$290'],
]

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function ToeicReadingGuide({ language = 'en' }: { readonly language?: ToeicLanguage | string }) {
  const ja = language === 'ja'
  const [showMarks, setShowMarks] = useState(true)
  const [p5Idx, setP5Idx] = useState(0)
  const [p7Idx, setP7Idx] = useState(0)

  const activeP5 = P5_EXAMPLES[p5Idx]

  return (
    <div className="tc-guide-flow tc-linear-track">
      <div className="tc-guide-toolbar">
        <nav className="tc-guide-jumps" aria-label={ja ? 'セクション移動' : 'Jump to section'}>
          {[
            ['tc-r-budget', ja ? '75分の時間配分' : '75-Min Budget'],
            ['tc-r-p5', 'Part 5'],
            ['tc-r-p6', 'Part 6'],
            ['tc-r-p7', 'Part 7'],
          ].map(([id, label]) => (
            <button key={id} type="button" onClick={() => scrollToSection(id)}>
              {label}
            </button>
          ))}
        </nav>
        <ToeicAnnotationsBar
          showMarks={showMarks}
          onToggle={() => setShowMarks((v) => !v)}
          language={language}
        />
      </div>

      {/* STEP 00: 75-MINUTE TIME BUDGET */}
      <section id="tc-r-budget" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">00</span>
          <div>
            <h2>{ja ? 'リーディングは「75分の時間配分」がすべて' : 'How Reading works & the 75-minute clock'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? '75分 · 3パート · 100問 · 時間配分はすべて自己管理' : '75 minutes · 3 parts · 100 questions · One continuous self-paced clock'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? 'リスニング終了と同時に75分間が始まります。途中で合図は出ないため、過半数（54問）を占める Part 7 に約55分を残すペース配分が鉄則です。'
            : 'Reading starts the moment Listening ends, with no voice telling you when to move on. Protect roughly 55 minutes for Part 7, which holds more than half the questions:'}
        </p>

        <div className="tc-reading-budget" aria-label={ja ? '75分の目安配分' : '75-minute recommended pacing'}>
          <div className="tc-budget-seg is-p5" style={{ flex: 10 }}>
            <span>Part 5</span>
            <b>~10 min</b>
            <small>30 Qs · ~20s</small>
          </div>
          <div className="tc-budget-seg is-p6" style={{ flex: 10 }}>
            <span>Part 6</span>
            <b>~10 min</b>
            <small>16 Qs · 4 texts</small>
          </div>
          <div className="tc-budget-seg is-p7" style={{ flex: 55 }}>
            <span>Part 7</span>
            <b>~55 min</b>
            <small>54 Qs · ~1 min each</small>
          </div>
        </div>

        <ol className="tc-linear-rows is-compact">
          <li>
            <span>01</span>
            <div>
              <strong>{ja ? '全文をきれいに日本語訳しない' : 'Read left to right, never word-for-word translation'}</strong>
              <p>{ja ? '主語・動詞・目的語を英語の語順のまま追い、設問に必要な根拠だけを取り出します。' : 'Scan in chunks and lock straight onto the clue each question asks for.'}</p>
            </div>
          </li>
          <li>
            <span>02</span>
            <div>
              <strong>{ja ? '問題用紙には書かず、行の端に鉛筆を添える' : 'No marking in the booklet'}</strong>
              <p>{ja ? '下線は引けないため、行の横に鉛筆の先を添えて複数文書を照合します。' : 'Rest your pencil tip beside the margin line when cross-checking two documents.'}</p>
            </div>
          </li>
          <li>
            <span>03</span>
            <div>
              <strong>{ja ? '残り1分で未解答をすべて塗りつぶす' : 'Never leave a bubble blank'}</strong>
              <p>{ja ? '誤答の減点はありません。終了直前に残りのマーク欄をすべて埋めます。' : 'Wrong answers carry zero penalty, so fill every remaining bubble before time is called.'}</p>
            </div>
          </li>
        </ol>
      </section>

      {/* PART 5: INCOMPLETE SENTENCES */}
      <section id="tc-r-p5" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">Part 5</span>
          <div>
            <h2>{ja ? '短文穴埋め問題 · Incomplete Sentences' : 'Incomplete Sentences'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? 'Q101-130（30問）· 1問20秒目安 · 選択肢を先に見てタイプを判別' : 'Q101-130 (30 questions) · ~20 sec each · Scan choices (A-D) BEFORE reading'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? '文を読む前にまず選択肢を1秒見ます。同じ語幹の変形なら文法・品詞問題（5〜10秒で即答）、4つとも違う単語なら語彙・前置詞・接続詞問題です。'
            : 'Glance at choices (A-D) first: same root word means a 5-second grammar solve; four different words means vocabulary, preposition, or connector.'}
        </p>

        <article className="tc-stage-card">
          <div className="tc-stage-tabs" role="tablist" aria-label="Part 5 examples">
            {P5_EXAMPLES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                role="tab"
                aria-selected={idx === p5Idx}
                onClick={() => setP5Idx(idx)}
              >
                {ja ? ex.jaTab : ex.tab}
              </button>
            ))}
          </div>

          <div className="tc-stage-meta-row">
            <span className="tc-demo-accent-note">{activeP5.speed}</span>
          </div>

          <p className="tc-p5-sentence">
            <ToeicAnnotatedText text={activeP5.sentence} marks={activeP5.marks} active={showMarks} />
          </p>

          <div className="tc-p5-choices-grid">
            {activeP5.options.map((opt) => (
              <div key={opt.key} className={`tc-p5-choice${opt.correct ? ' is-correct' : ''}`}>
                <span className="tc-choice-key">{opt.key}</span>
                <span>{opt.text}</span>
              </div>
            ))}
          </div>

          <div className="tc-stage-explain">
            <div className="tc-stage-answer-head">
              <span className="tc-answer-badge">{ja ? '正解' : 'Answer'} ({activeP5.answerKey})</span>
              <strong>{activeP5.answerText}</strong>
            </div>
            <p>
              <ToeicAnnotatedText
                text={ja ? activeP5.jaReason : activeP5.reason}
                marks={ja ? activeP5.jaReasonMarks : activeP5.reasonMarks}
                active={showMarks}
              />
            </p>
          </div>
        </article>
      </section>

      {/* PART 6: TEXT COMPLETION */}
      <section id="tc-r-p6" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">Part 6</span>
          <div>
            <h2>{ja ? '長文穴埋め問題 · Text Completion' : 'Text Completion'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? 'Q131-146（4文書 × 各4空所 = 16問）· 各文書に1文挿入が必ず1問' : 'Q131-146 (4 texts × 4 blanks = 16 Qs) · Always 1 full-sentence insertion per text'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? '短いビジネス文書に4つの空欄があります（語句3問＋1文まるごと挿入1問）。空欄の直前だけでなく「直後の文」に含まれる代名詞（Those passes など）が正解を一発で決めます。'
            : 'Each short workplace text has 3 word/phrase blanks plus 1 full-sentence insertion blank. Always read the sentence right AFTER the blank for pronouns like “Those passes” or “This update”.'}
        </p>

        <article className="tc-stage-card">
          <div className="tc-exam-doc">
            <div className="tc-exam-doc-head">
              <span>INTERNAL NOTICE · Q132</span>
              <strong>West Parking Garage Resurfacing</strong>
            </div>
            <p>
              <ToeicAnnotatedText
                active={showMarks}
                text="To keep our staff parking areas safe, Level 2 of the West Garage will be closed from Monday through Wednesday next week while crews repaint the lanes. "
                marks={[['Level 2 of the West Garage will be closed', 'cue']]}
              />
              <span className="tc-doc-blank">[132]</span>{' '}
              <ToeicAnnotatedText
                active={showMarks}
                text="Those passes can be picked up at the security desk starting Friday at 9:00 A.M."
                marks={[['Those passes', 'cue']]}
              />
            </p>
          </div>

          <ol className="tc-spoken-choices">
            {P6_CHOICES_132.map((c) => (
              <li key={c.key} className={c.correct ? 'is-correct' : ''}>
                <span className="tc-choice-key">{c.key}</span>
                <span>
                  <ToeicAnnotatedText
                    active={showMarks}
                    text={c.text}
                    marks={c.correct ? [['Temporary permits', 'answer'], ['affected drivers', 'cue']] : []}
                  />
                </span>
              </li>
            ))}
          </ol>

          <div className="tc-stage-explain">
            <div className="tc-stage-answer-head">
              <span className="tc-answer-badge">{ja ? '正解' : 'Answer'} (B)</span>
              <strong>Temporary permits for the East Lot will be issued to affected drivers.</strong>
            </div>
            <p>
              <ToeicAnnotatedText
                active={showMarks}
                text={
                  ja
                    ? '直後の文が Those passes（それらの通行証）で始まっています。空欄内で初めて Temporary permits を登場させ、Level 2 閉鎖ともつながる (B) だけが正解。関係ない昔話の (A) や自転車の (C) は除外です。'
                    : 'The line right after [132] starts with Those passes. Only (B) introduces Temporary permits while linking directly to the Level 2 closure, ruling out generic background choices like (A) and (D).'
                }
                marks={
                  ja
                    ? [
                        ['Those passes', 'cue'],
                        ['Temporary permits', 'answer'],
                        ['(A)', 'trap'],
                        ['(C)', 'trap'],
                      ]
                    : [
                        ['Those passes', 'cue'],
                        ['Temporary permits', 'answer'],
                        ['Level 2 closure', 'cue'],
                        ['(A)', 'trap'],
                        ['(D)', 'trap'],
                      ]
                }
              />
            </p>
          </div>
        </article>
      </section>

      {/* PART 7: READING COMPREHENSION */}
      <section id="tc-r-p7" className="tc-guide-section">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">Part 7</span>
          <div>
            <h2>{ja ? '読解問題 · Reading Comprehension' : 'Reading Comprehension'}</h2>
            <p className="tc-guide-part-meta">
              {ja ? 'Q147-200（54問）· シングル10題(29問) ＋ ダブル2組(10問) ＋ トリプル3組(15問)' : 'Q147-200 (54 questions) · 10 single (29 Qs) + 2 double (10 Qs) + 3 triple (15 Qs)'}
            </p>
          </div>
        </div>

        <p className="tc-linear-lead">
          {ja
            ? 'リーディングの過半数を占める読解パートです。ほぼすべての正答は本文の「言い換え」で書かれます。下の3タブで、差がつく3つの出題パターンを確認しましょう。'
            : 'More than half of Reading lives here, and almost every correct answer paraphrases the text rather than repeating words verbatim. Switch through the three signature Part 7 formats below:'}
        </p>

        <article className="tc-stage-card">
          <div className="tc-stage-tabs" role="tablist" aria-label="Part 7 formats">
            {[
              ja ? '1 · チャットの意図' : '1 · Text-chain intent',
              ja ? '2 · 文の位置 [1]-[4]' : '2 · Sentence placement',
              ja ? '3 · 複数文書の照合' : '3 · Double passage link',
            ].map((label, idx) => (
              <button
                key={label}
                type="button"
                role="tab"
                aria-selected={idx === p7Idx}
                onClick={() => setP7Idx(idx)}
              >
                {label}
              </button>
            ))}
          </div>

          {p7Idx === 0 && (
            <>
              <div className="tc-exam-chat">
                {P7_CHAT.map((m) => (
                  <div key={m.time} className={`tc-chat-row${m.highlightRow ? ' is-quoted' : ''}`}>
                    <div className="tc-chat-meta">
                      <b>{m.who}</b>
                      <span>{m.time}</span>
                    </div>
                    <p>
                      <ToeicAnnotatedText text={m.text} marks={m.marks} active={showMarks} />
                    </p>
                  </div>
                ))}
              </div>
              <p className="tc-p7-q-stem">
                <strong>Q153.</strong> At 10:15 A.M., what does Mr. Sato most likely mean when he writes, “I’m already by the print shop”?
              </p>
              <div className="tc-stage-explain">
                <div className="tc-stage-answer-head">
                  <span className="tc-answer-badge">{ja ? '正解' : 'Answer'}</span>
                  <strong>He can pick up the printed menus now.</strong>
                </div>
                <p>
                  <ToeicAnnotatedText
                    active={showMarks}
                    text={
                      ja
                        ? '引用行だけを見ず直前のメッセージを確認。David の grab the extra printed menus という依頼に対する即答なので、自分が引き受ける合図です。'
                        : 'Never read a quoted chat line alone. Look one message up: David asked who can grab the extra printed menus, so I’m already by the print shop means Kenji is volunteering.'
                    }
                    marks={
                      ja
                        ? [['grab the extra printed menus', 'cue'], ['自分が引き受ける合図', 'answer']]
                        : [['grab the extra printed menus', 'cue'], ['I’m already by the print shop', 'answer']]
                    }
                  />
                </p>
              </div>
            </>
          )}

          {p7Idx === 1 && (
            <>
              <div className="tc-exam-doc">
                <p>
                  <span className="tc-slot-tag">[1]</span> The riverside coworking lounge opens daily at 7:00 A.M.{' '}
                  <span className="tc-slot-tag">[2]</span>{' '}
                  <ToeicAnnotatedText
                    active={showMarks}
                    text="All monthly pass holders may enter directly through the side doors using their mobile key."
                    marks={[['All monthly pass holders may enter directly', 'cue']]}
                  />{' '}
                  <span className={`tc-slot-tag${showMarks ? ' is-hit' : ''}`}>[3]</span> Refreshments are available on the second floor throughout the afternoon.{' '}
                  <span className="tc-slot-tag">[4]</span>
                </p>
              </div>
              <p className="tc-p7-q-stem">
                <strong>Insert sentence:</strong>{' '}
                <ToeicAnnotatedText
                  active={showMarks}
                  text="“However, guests without a member card must register at the front desk first.”"
                  marks={[['However', 'cue'], ['guests without a member card', 'answer']]}
                />
              </p>
              <div className="tc-stage-explain">
                <div className="tc-stage-answer-head">
                  <span className="tc-answer-badge">{ja ? '正解' : 'Answer'}</span>
                  <strong>Position [3]</strong>
                </div>
                <p>
                  <ToeicAnnotatedText
                    active={showMarks}
                    text={
                      ja
                        ? 'However と guests without a member card が対比の目印。会員の直接入場（pass holders may enter directly）を述べた直後の [3] だけが論理的につながります。'
                        : 'However plus guests without a member card directly contrasts All monthly pass holders may enter directly, locking the sentence cleanly into [3].'
                    }
                    marks={
                      ja
                        ? [['However', 'cue'], ['guests without a member card', 'answer'], ['[3]', 'answer']]
                        : [['However', 'cue'], ['guests without a member card', 'answer'], ['All monthly pass holders may enter directly', 'cue'], ['[3]', 'answer']]
                    }
                  />
                </p>
              </div>
            </>
          )}

          {p7Idx === 2 && (
            <>
              <div className="tc-double-grid">
                <div className="tc-exam-doc">
                  <div className="tc-exam-doc-head">
                    <span>DOCUMENT 1 · PASS RATES</span>
                    <strong>Tokyo Design Summit</strong>
                  </div>
                  <table className="tc-mini-rate-table">
                    <tbody>
                      {P7_DOUBLE_RATES.map(([tier, price]) => (
                        <tr key={tier} className={tier.startsWith('Standard') && showMarks ? 'is-hit' : ''}>
                          <td>{tier}</td>
                          <td><b>{price}</b></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="tc-exam-doc">
                  <div className="tc-exam-doc-head">
                    <span>DOCUMENT 2 · EMAIL</span>
                    <strong>Registration Confirmed</strong>
                  </div>
                  <p>
                    <ToeicAnnotatedText
                      active={showMarks}
                      text="Thank you for registering on May 14. Because you added the afternoon UX workshop ($40), please collect your invoice at Desk B."
                      marks={[
                        ['May 14', 'cue'],
                        ['UX workshop ($40)', 'answer'],
                      ]}
                    />
                  </p>
                </div>
              </div>
              <p className="tc-p7-q-stem">
                <strong>Q182.</strong> How much will the recipient pay in total? &nbsp;
                <span className="tc-inline-choices">
                  (A) $180 &nbsp; (B) $240 &nbsp; <b>(C) $280</b> &nbsp; (D) $330
                </span>
              </p>
              <div className="tc-stage-explain">
                <div className="tc-stage-answer-head">
                  <span className="tc-answer-badge">{ja ? '正解' : 'Answer'} (C)</span>
                  <strong>$280</strong>
                </div>
                <p>
                  <ToeicAnnotatedText
                    active={showMarks}
                    text={
                      ja
                        ? '文書2の日付 May 14 を文書1の表に当てると Standard ($240)。そこに文書2の UX workshop ($40) を足して $280。$240 だけで止まるのが定番の罠です。'
                        : 'Link both documents: May 14 (Doc 2) maps to Standard $240 (Doc 1), then add UX workshop ($40) from Doc 2 to reach $280. Stopping at $240 or Early Bird $180 is the classic trap.'
                    }
                    marks={
                      ja
                        ? [['May 14', 'cue'], ['UX workshop ($40)', 'cue'], ['$280', 'answer'], ['$240 だけ', 'trap']]
                        : [['May 14', 'cue'], ['Standard $240', 'cue'], ['UX workshop ($40)', 'cue'], ['$280', 'answer'], ['$240', 'trap'], ['$180', 'trap']]
                    }
                  />
                </p>
              </div>
            </>
          )}
        </article>
      </section>

      {/* READY FOR PRACTICE BRIDGE */}
      <footer className="tc-guide-bridge">
        <div>
          <h3>{ja ? 'リーディング3パートの解き方を押さえました' : 'You have covered all three Reading parts'}</h3>
          <p>
            {ja
              ? '次は Practice に切り替えて、制限時間を意識しながら未見セットに挑戦しましょう。各パートの集中レッスンも開けます。'
              : 'Switch to Practice to train your pace on unseen workplace passages, or open focused drills for any single part.'}
          </p>
        </div>
        <div className="tc-guide-bridge-actions">
          <a className="action" href={toeicHash('reading', { mode: 'practice' })}>
            <span>{ja ? 'Practice に進む' : 'Go to Practice'}</span>
            <ToeicIcon name="arrow-right" />
          </a>
          <div className="tc-guide-deep-links">
            {[5, 6, 7].map((n) => (
              <a key={n} href={toeicHash('reading', { mode: 'study', part: n })}>
                Part {n}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}
