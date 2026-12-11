import { useState } from 'react'
import { TOEIC_PARTS, toeicHash } from './toeicNavigation'

const PART_SAMPLES = {
  1: {
    focus: 'Visual actions vs. static states',
    jaFocus: '動作中か結果の状態かの見極め',
    trap: 'Japanese ~te iru covers both ongoing action and resulting state. In an empty room with zero people, "Chairs are being arranged" is always wrong; "Chairs have been arranged" is right.',
    jaTrap: '日本語の「〜ている」は動作中と状態の両方を表しますが、人が1人も写っていない写真で "are being arranged" が流れたら即座に除外できます。',
    miniPrompt: 'Photo shows an empty seminar room with 20 chairs lined up in neat rows (no people in the room). Which statement fits?',
    miniOptions: [
      { key: 'A', text: 'Chairs are being arranged in rows.', ok: false, note: 'Wrong: "being arranged" requires a person moving chairs right now.' },
      { key: 'B', text: 'Chairs have been arranged in rows.', ok: true, note: 'Correct: Present perfect passive describes a finished state.' },
    ],
  },
  2: {
    focus: 'Fast replies & indirect answers (3 choices A-C)',
    jaFocus: '即時応答と間接的な返答 (3択 A-C)',
    trap: 'Nearly half of Part 2 answers are indirect replies ("Not decided yet", "Ask Mina", "Let me check"). Options that repeat exact words or similar sounds from the question are usually traps.',
    jaTrap: '近年のPart 2は間接的な返答が多くを占めます。質問で聞こえた単語や似た音をそのまま繰り返す選択肢ほど、ひっかけの可能性が高まります。',
    miniPrompt: 'Spoken question: "Who is leading Friday\'s safety inspection?" (Audio only, 3 choices A-C)',
    miniOptions: [
      { key: 'A', text: 'The schedule has not been finalized yet.', ok: true, note: 'Correct: Natural indirect reply when the leader is still undecided.' },
      { key: 'B', text: 'Yes, I inspected the machine.', ok: false, note: 'Trap: "Who" questions do not take "Yes", and "inspected" echoes "inspection".' },
    ],
  },
  3: {
    focus: '2-3 speaker workplace dialogues, graphics & speaker intent',
    jaFocus: '2-3名の職場会話・図表参照・話者の意図',
    trap: 'Before each audio track starts, preview only the 3 question stems (not all 12 options). Keep your eyes on the table or schedule when a graphic is printed.',
    jaTrap: '音声が始まる前のポーズでは、選択肢12個ではなく「設問文3本」と「図表の見出し」だけを目で先読みします（問題用紙への書き込みは不可）。',
    miniPrompt: 'On Thursday morning: W: "Let\'s order 40 mugs for Saturday\'s expo." M: "The supplier only ships bulk orders on Wednesdays." Why does the man say that?',
    miniOptions: [
      { key: 'A', text: 'To point out that the shipment will not arrive in time.', ok: true, note: 'Correct: Because today is Thursday and bulk shipments go out on Wednesdays, the order will miss Saturday.' },
      { key: 'B', text: 'To recommend ordering a larger quantity.', ok: false, note: 'Wrong: He is flagging a delivery deadline problem, not asking for more mugs.' },
    ],
  },
  4: {
    focus: 'Voicemails, announcements & mid-talk schedule changes',
    jaFocus: '留守電・案内放送・途中の予定変更',
    trap: 'Speakers often state an original room, gate, or time first and change it after "However", "Actually", or "Due to". Wait for the update before choosing.',
    jaTrap: '前半で出た場所や時刻を、後半の "However" や "Due to" の後で変更するパターンが頻出します。最初の数字だけで飛びつかないのが鉄則です。',
    miniPrompt: 'Audio: "The keynote was originally set for Hall A at 10:00, but due to projector repairs, we have moved it to Hall C." Where will it take place?',
    miniOptions: [
      { key: 'A', text: 'Hall A', ok: false, note: 'Trap: Original venue mentioned before the change.' },
      { key: 'B', text: 'Hall C', ok: true, note: 'Correct: Updated venue stated after "but due to projector repairs".' },
    ],
  },
  5: {
    focus: '20-second sentence grammar, word forms & business collocations',
    jaFocus: '1問20秒の品詞・文法・ビジネス語彙',
    trap: 'Looking only at the two words beside the blank misses distant subjects, reduced clauses ("The report submitted yesterday..."), and preposition vs. conjunction pairs.',
    jaTrap: '空所の前後2語だけを見る解き方では、長い修飾語を挟んだ主語と動詞の一致や、前置詞(despite)と接続詞(although)の区別で失点します。',
    miniPrompt: '_______ the heavy snowfall overnight, all regional courier routes departed on schedule.',
    miniOptions: [
      { key: 'A', text: 'Although', ok: false, note: 'Wrong: Conjunction "Although" requires a subject and verb.' },
      { key: 'B', text: 'Despite', ok: true, note: 'Correct: Preposition "Despite" takes the noun phrase "the heavy snowfall overnight".' },
    ],
  },
  6: {
    focus: 'Paragraph flow & full-sentence insertion',
    jaFocus: '文脈のつながりと文挿入問題',
    trap: 'Every Part 6 text includes one full-sentence insertion blank. Read both the sentence before and the sentence right after, watching for pronouns like "Those passes" or "This update".',
    jaTrap: '各文書に1問ある「文挿入問題」は、直前の文だけでなく直後の文にある代名詞（Those passes など）と自然につながるかで判断します。',
    miniPrompt: 'Before blank: "Our west parking garage will close Monday for resurfacing." [Blank] After blank: "Those passes will be honored at the Oak Street lot all week."',
    miniOptions: [
      { key: 'A', text: 'Staff may pick up temporary parking passes at security.', ok: true, note: 'Correct: Introduces "temporary parking passes", which the next sentence refers to as "Those passes".' },
      { key: 'B', text: 'The garage roof was repainted last April.', ok: false, note: 'Wrong: Leaves "Those passes" in the following sentence unexplained.' },
    ],
  },
  7: {
    focus: 'Single, Double & Triple workplace passages',
    jaFocus: 'シングル・ダブル・トリプル文書の読解と照合',
    trap: 'Roughly 80% of Reading words sit in Part 7. Read left to right in natural phrase groups without translating backward, and match paraphrased wording across emails, tables, and notices.',
    jaTrap: 'リーディングの語数の約8割がPart 7に集中しています。返り読みを減らして前から意味を取り、複数文書の番号・日付・条件を照合します。',
    miniPrompt: 'Notice: "Complimentary refreshments will be served in the atrium." Which choice matches the notice?',
    miniOptions: [
      { key: 'A', text: 'Free snacks and beverages will be available.', ok: true, note: 'Correct: "Complimentary" → "Free", and "refreshments" → "snacks and beverages".' },
      { key: 'B', text: 'Guests should thank the catering staff.', ok: false, note: 'Trap: Confuses "complimentary" (free) with "compliment" (praise).' },
    ],
  },
}

const PACING_PLANS = {
  600: {
    label: 'Target 600',
    jaLabel: '目標 600点',
    p5: 13,
    p6: 10,
    p7s: 32,
    p7m: 20,
    wpm: '125-140 WPM',
    strategy: 'Lock in steady accuracy across Parts 5, 6, and Single Passages first. Avoid rushing Part 5 so hard that easy grammar slips; save 1 final minute to mark any remaining ovals since wrong answers carry no penalty.',
    jaStrategy: 'まずPart 5・6とシングル文書で着実に正解を積み上げます。焦って前半を崩さず、終了1分前に未回答のマーク漏れを必ず埋めます（誤答減点なし）。',
  },
  730: {
    label: 'Target 730',
    jaLabel: '目標 730点',
    p5: 11,
    p6: 9,
    p7s: 30,
    p7m: 25,
    wpm: '150-165 WPM',
    strategy: 'Keep Part 5 around 22 seconds per item and finish Parts 5-6 within 20 minutes. Entering Part 7 with 55 minutes left gives you realistic time for Double Passages and most Triple sets.',
    jaStrategy: 'Part 5を1問約22秒、Part 5・6合計を20分で通過してPart 7に55分残します。ダブル文書とトリプル文書の大部分を時間内に解く標準ペースです。',
  },
  860: {
    label: 'Target 860',
    jaLabel: '目標 860点',
    p5: 10,
    p6: 8,
    p7s: 28,
    p7m: 29,
    wpm: '170-185 WPM',
    strategy: 'Clear Parts 5-6 in 18 minutes so 57 minutes remain for Part 7. Read workplace emails and tables straight through without underlining, linking details cleanly across two or three texts.',
    jaStrategy: 'Part 5・6を合計18分で終え、Part 7に57分を確保します。問題用紙に書き込まずに視線で要点を追い、複数文書の条件照合に十分な時間を残します。',
  },
  990: {
    label: 'Target 945-990',
    jaLabel: '目標 945-990点',
    p5: 8,
    p6: 7,
    p7s: 26,
    p7m: 29,
    buffer: 5,
    wpm: '190-215+ WPM',
    strategy: 'Finish Parts 5-6 in 15 minutes and all 54 Part 7 questions in 55 minutes, keeping a 5-minute buffer to verify NOT questions, chat intentions, and cross-document calculations.',
    jaStrategy: 'Part 5・6を15分、Part 7全54問を55分で解き切り、最後の5分を見直しにあててNOT問題や数値・条件の照合ミスを防ぎます。',
  },
}

const SCORE_BANDS = [
  {
    id: '500',
    score: '500-595',
    iibc: 'IIBC Level C (470-725)',
    cefr: 'CEFR A2 to B1 (550+)',
    split: 'Typical Japan split: L 290-330 / R 210-265',
    jaSplit: '日本の典型バランス: L 290-330 / R 210-265',
    meaning: 'Follows clear, direct workplace exchanges and short notices, but fast connected speech and Part 7 time limits still cause missed sets.',
    jaMeaning: '基本的な業務連絡や短い案内は理解できる一方、速い音声変化やPart 7後半の時間不足が課題になりやすい段階です。',
    career: 'Often used for university credit requirements and entry-level domestic administrative screening.',
    jaCareer: '大学の単位認定や国内一般職の応募目安としてよく参照されるスコア帯です。',
  },
  {
    id: '600',
    score: '600-725',
    iibc: 'IIBC Level C (Public Mean ~616)',
    cefr: 'CEFR B1 (L 275+, R 275+)',
    split: 'Japan public test average sits near L 337 / R 279',
    jaSplit: '日本の公開テスト平均付近 (L 337 / R 279 前後)',
    meaning: 'Handles standard Part 5 grammar and Single Passages reliably, while indirect Part 2 replies, graphics, and Triple Passages remain the main hurdle.',
    jaMeaning: '基本文法とシングル文書は安定する一方、Part 2の間接応答やPart 7の複数文書で差がつきやすい帯域です。',
    career: 'Standard resume threshold across corporate recruiting, internal promotions, and overseas-facing teams in Japan.',
    jaCareer: '新卒・中途採用の履歴書記載ラインや、多くの企業での昇格基準として広く使われます。',
  },
  {
    id: '730',
    score: '730-855',
    iibc: 'IIBC Level B (730-855)',
    cefr: 'CEFR B1+ to B2 (785+: L 400+, R 385+)',
    split: 'Roughly top 25% of Japan public test takers',
    jaSplit: '日本の公開テスト上位約25%水準',
    meaning: 'Understands four-accent workplace audio and finishes most or all of Reading. Moving past 800 comes from accurate paraphrase matching and multi-passage verification.',
    jaMeaning: '実務のメールや会議音声を概ね時間内に処理できる水準。800点超へは言い換え表現と複数文書照合の精度が鍵になります。',
    career: 'Common benchmark for international divisions, overseas assignments, and global companies.',
    jaCareer: '海外部門・駐在候補・外資系企業の選考目安として高く評価される水準です。',
  },
  {
    id: '860',
    score: '860-940',
    iibc: 'IIBC Level A (860-990)',
    cefr: 'CEFR B2+ to C1',
    split: 'Roughly top 9% of Japan public test takers',
    jaSplit: '日本の公開テスト上位約9%水準',
    meaning: 'Consistent accuracy across fast US/UK/CA/AU speech, implied meaning, secondary business meanings of common words, and three-document sets.',
    jaMeaning: '4か国発音・間接応答・基本語のビジネス用法・トリプル文書まで安定して処理できる上級レベルです。',
    career: 'Strong credential for global project leads, bilingual specialist roles, and international client work.',
    jaCareer: 'グローバル案件の推進役や英語を日常業務で使う専門職で強い証明になります。',
  },
  {
    id: '990',
    score: '945-990',
    iibc: 'IIBC Level A (990 Max)',
    cefr: 'CEFR C1 (L 490+, R 455+; TOEIC caps at C1)',
    split: 'Minimal margin for careless slips across 200 items',
    jaSplit: '200問・120分を通してケアレスミスを極小化する領域',
    meaning: 'Combines steady listening focus across 100 items with 190+ WPM straight-through reading and a 5-minute check buffer at the end.',
    jaMeaning: '100問のリスニング集中力と、返り読みのない速読で見直し時間まで残せる到達目標です。',
    career: 'Top receptive workplace English benchmark; pair with active speaking and writing practice for daily production.',
    jaCareer: '聞く・読むの実務処理力における最高水準の指標です（話す・書く力は別途実践で補完します）。',
  },
]

export default function ToeicOverview({ language = 'en' }) {
  const ja = language === 'ja'
  const [activePart, setActivePart] = useState(1)
  const [samplePick, setSamplePick] = useState({})
  const [pacingTarget, setPacingTarget] = useState(860)
  const [activeBand, setActiveBand] = useState('730')

  const partInfo = TOEIC_PARTS.find((p) => p.number === activePart) || TOEIC_PARTS[0]
  const sample = PART_SAMPLES[activePart]
  const chosenSample = samplePick[activePart]
  const pacing = PACING_PLANS[pacingTarget]
  const band = SCORE_BANDS.find((b) => b.id === activeBand) || SCORE_BANDS[2]

  return (
    <div>
      <header className="tc-page-head">
        <p className="tc-page-meta">
          {ja
            ? '全200問 · 約120分 (L 約45分 + R 75分) · 10-990点 (5点刻み)'
            : '200 questions · ~120 minutes (L ~45m + R 75m) · Scored 10-990 in 5-point steps'}
        </p>
        <h1>Everything about TOEIC</h1>
        <p className="tc-page-lead">
          {ja
            ? 'TOEIC Listening & Reading は、職場や日常の実務シーンで英語を「聞く・読む」力を測る試験です。全7パートの出題形式、リーディング75分の時間配分、スコア帯と受験方式の違い、日本の公開テスト当日のルールをまとめて確認できます。'
            : 'TOEIC Listening & Reading measures how accurately and quickly you understand workplace and everyday English across 200 multiple-choice questions. Use the four sections below to preview every part, plan your 75-minute Reading pace, compare test formats, and check Japan test-day rules.'}
        </p>
      </header>

      {/* Section 1: Interactive 7-Part Preview */}
      <section className="tc-section-first">
        <div className="tc-section-head">
          <h2 className="tc-section-title">
            {ja ? '1. 全7パートの構成とサンプル問題' : '1. Interactive 7-Part Format & Sample Questions'}
          </h2>
          <span className="tc-section-hint">
            {ja ? 'パートを選んで出題形式と例題を確認' : 'Select a part to inspect the format and try a sample'}
          </span>
        </div>

        <div className="tc-filter-bar">
          <div className="tc-filter-row" role="tablist" aria-label="TOEIC 7 parts">
            {TOEIC_PARTS.map((p) => (
              <button
                key={p.number}
                type="button"
                role="tab"
                aria-selected={activePart === p.number}
                className={`tc-part-tab${activePart === p.number ? ' is-active' : ''}`}
                onClick={() => setActivePart(p.number)}
              >
                Part {p.number} ({p.count})
              </button>
            ))}
          </div>
        </div>

        <div className="tc-surface-panel">
          <div className="tc-panel-split">
            <div className="tc-panel-pane">
              <div className="tc-item-meta">
                <strong>Part {partInfo.number}: {ja ? `${partInfo.jaName} (${partInfo.name})` : partInfo.name}</strong>
                <span>· {partInfo.range} · {partInfo.count} {ja ? '問' : 'questions'} · {partInfo.options} {ja ? '択' : 'choices'}</span>
                {partInfo.audioOnly && (
                  <span>· {ja ? '音声のみ（問題用紙に選択肢の印刷なし）' : 'Audio-only choices'}</span>
                )}
              </div>
              <div className="tc-inline-note">
                <p className="tc-note-copy">
                  {ja ? partInfo.jaSummary : partInfo.summary}
                </p>
              </div>
              <div className="tc-inline-note">
                <span className="tc-note-label">
                  {ja ? 'つまずきやすい点' : 'Common Trap'}
                </span>
                <p className="tc-note-copy">
                  {ja ? sample.jaTrap : sample.trap}
                </p>
              </div>
            </div>

            <div className="tc-panel-pane tc-panel-pane-tinted">
              <span className="tc-note-label">
                {ja ? `Part ${partInfo.number} ミニ例題` : `Part ${partInfo.number} Quick Sample`}
              </span>
              <p className="tc-q-prompt" lang="en">
                {sample.miniPrompt}
              </p>
              <div className="tc-options">
                {sample.miniOptions.map((opt) => {
                  const picked = chosenSample === opt.key
                  const show = Boolean(chosenSample)
                  const cls = `tc-option${show && opt.ok ? ' is-correct' : ''}${show && picked && !opt.ok ? ' is-wrong' : ''}`
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      className={cls}
                      onClick={() => setSamplePick((prev) => ({ ...prev, [activePart]: opt.key }))}
                    >
                      <span className="tc-option-key">{opt.key}</span>
                      <span className="tc-option-body">
                        <span lang="en">{opt.text}</span>
                        {show && <span className="tc-option-explain" lang="en">{opt.note}</span>}
                      </span>
                    </button>
                  )
                })}
              </div>
              <div className="tc-inline-note">
                <a
                  className="tc-btn tc-btn-primary tc-btn-sm"
                  href={toeicHash(partInfo.section, { mode: 'study', part: partInfo.number })}
                >
                  {ja ? `Part ${partInfo.number} のレッスンを見る →` : `Open Part ${partInfo.number} Lessons →`}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: 75-Minute Reading Pacing Calculator */}
      <section className="tc-section">
        <div className="tc-section-head">
          <h2 className="tc-section-title">
            {ja ? '2. リーディング75分 時間配分シミュレーター' : '2. 75-Minute Reading Pacing Calculator'}
          </h2>
          <span className="tc-section-hint">
            {ja ? '目標スコア別の時間配分と読解ペース' : 'Minute-by-minute budget across Parts 5, 6, and 7'}
          </span>
        </div>
        <p className="tc-section-desc">
          {ja
            ? 'リーディング100問は約5,200〜6,000語で構成され、その約8割がPart 7です。Part 5・6をテンポよく通過してPart 7に十分な時間を残すことが、最後まで解き切る一番の近道です。'
            : 'The 100-question Reading section spans roughly 5,200-6,000 words, with 80% of the reading load in Part 7. Keeping Parts 5 and 6 brisk protects the 52-57 minutes needed for Single, Double, and Triple passages.'}
        </p>

        <div className="tc-filter-bar">
          <div className="tc-filter-row" role="tablist" aria-label="Reading pacing target">
            {[600, 730, 860, 990].map((target) => (
              <button
                key={target}
                type="button"
                role="tab"
                aria-selected={pacingTarget === target}
                className={`tc-part-tab${pacingTarget === target ? ' is-active' : ''}`}
                onClick={() => setPacingTarget(target)}
              >
                {ja ? PACING_PLANS[target].jaLabel : PACING_PLANS[target].label}
              </button>
            ))}
          </div>
        </div>

        <div className="tc-surface-panel tc-panel-pad">
          {[
            { label: 'Part 5 (30 Qs)', mins: pacing.p5 },
            { label: 'Part 6 (16 Qs)', mins: pacing.p6 },
            { label: 'Part 7 Single (29 Qs)', mins: pacing.p7s },
            { label: 'Part 7 Double & Triple (25 Qs)', mins: pacing.p7m },
            ...(pacing.buffer ? [{ label: ja ? '見直し時間' : 'Review Buffer', mins: pacing.buffer }] : []),
          ].map((row) => (
            <div key={row.label} className="tc-meter-row">
              <strong>{row.label}</strong>
              <div className="tc-meter-track">
                <div
                  className="tc-meter-fill"
                  style={{ width: `${Math.round((row.mins / 75) * 100)}%` }}
                />
              </div>
              <span className="tc-meter-val">{row.mins} min</span>
            </div>
          ))}

          <div className="tc-inline-note">
            <span className="tc-note-label">
              {ja ? `目安スピード: ${pacing.wpm}` : `Recommended Reading Pace: ${pacing.wpm}`}
            </span>
            <p className="tc-note-copy">{ja ? pacing.jaStrategy : pacing.strategy}</p>
          </div>
        </div>
      </section>

      {/* Section 3: Score Bands & Test Formats (Public vs IP) */}
      <section className="tc-section">
        <div className="tc-section-head">
          <h2 className="tc-section-title">
            {ja ? '3. スコア帯の目安と受験方式（公開テスト・IPテスト）' : '3. Score Bands & Delivery Formats (Public vs. IP)'}
          </h2>
        </div>
        <p className="tc-section-desc">
          {ja
            ? 'TOEICの公式スコア（Listening 5-495点・Reading 5-495点・合計10-990点）は受験回ごとの難易度差を調整して算出されます。誤答による減点はないため、空欄を残さず全問マークします。'
            : 'Official TOEIC scores (Listening 5-495, Reading 5-495, Total 10-990) are scaled across test forms rather than fixed points per item, with zero penalty for guessing.'}
        </p>

        <div className="tc-filter-bar">
          <div className="tc-filter-row" role="tablist" aria-label="Target TOEIC score bands">
            {SCORE_BANDS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeBand === item.id}
                className={`tc-part-tab${activeBand === item.id ? ' is-active' : ''}`}
                onClick={() => setActiveBand(item.id)}
              >
                {item.score}
              </button>
            ))}
          </div>
        </div>

        <div className="tc-surface-panel tc-panel-pad">
          <div className="tc-hairline-cols-2">
            <div>
              <span className="tc-note-label">{band.iibc} · {band.cefr}</span>
              <p className="tc-note-copy">
                <strong>{ja ? band.jaSplit : band.split}.</strong>{' '}
                {ja ? band.jaMeaning : band.meaning}
              </p>
            </div>
            <div className="tc-col-rule">
              <span className="tc-note-label">
                {ja ? '就職・昇格・実務での目安' : 'Workplace & Hiring Benchmark'}
              </span>
              <p className="tc-note-copy">{ja ? band.jaCareer : band.career}</p>
            </div>
          </div>
        </div>

        <div className="tc-table-wrap">
          <table className="tc-table">
            <thead>
              <tr>
                <th>{ja ? '比較項目' : 'Feature'}</th>
                <th>{ja ? '公開テスト (紙)' : 'Public Paper Test (Japan)'}</th>
                <th>{ja ? 'IPテスト (紙・団体)' : 'IP Paper Test'}</th>
                <th>{ja ? 'IPオンライン (適応型)' : 'IP Online (Adaptive)'}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>{ja ? '問題数・時間' : 'Length & Time'}</strong></td>
                <td>200 Qs (~120 min: L ~45m + R 75m)</td>
                <td>200 Qs (~120 min)</td>
                <td>90 Qs (~62 min: L 45 Qs + R 45 Qs)</td>
              </tr>
              <tr>
                <td><strong>{ja ? '出題方式' : 'Format'}</strong></td>
                <td>{ja ? '全受験者共通の200問冊子' : 'Fixed 200-question paper booklet'}</td>
                <td>{ja ? '200問の団体実施冊子' : 'Fixed 200-question institutional booklet'}</td>
                <td>{ja ? 'Unit 1(25問)の正答状況でUnit 2(20問)が変化' : 'Unit 1 (25 Qs) adapts difficulty of Unit 2 (20 Qs)'}</td>
              </tr>
              <tr>
                <td><strong>{ja ? '時間・進行ルール' : 'Navigation'}</strong></td>
                <td>{ja ? 'Lは1回再生・Rは75分間自由移動・書き込み禁止' : 'Single-play L; free movement in 75m R; no booklet marks'}</td>
                <td>{ja ? '公開テストと同じ紙運用' : 'Same paper rules as Public Test'}</td>
                <td>{ja ? 'Unit間の残り時間繰り越し不可・前の問題へ戻り不可' : 'Unused Unit 1 time does not carry over; no back navigation'}</td>
              </tr>
              <tr>
                <td><strong>{ja ? '証明書' : 'Score Report'}</strong></td>
                <td>{ja ? '公式認定証（2025年4月よりデジタル標準）' : 'Official Score Certificate (Digital standard Apr 2025+)'}</td>
                <td>{ja ? '団体スコアレポート（公式認定証なし）' : 'Institutional score report'}</td>
                <td>{ja ? '終了直後にスコア表示（項目別診断なし）' : 'Immediate on-screen score'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 4: Japan Test-Day Rules & No-Writing Discipline */}
      <section className="tc-section">
        <div className="tc-section-head">
          <h2 className="tc-section-title">
            {ja ? '4. 日本の公開テスト当日のルールと書き込み禁止対策' : '4. Japan Test-Day Rules & No-Writing Booklet Discipline'}
          </h2>
        </div>

        <div className="tc-hairline-cols-2">
          <div>
            <span className="tc-note-label">
              {ja ? '問題用紙への書き込み・線引きは一切禁止' : 'Strictly No Writing on the Question Booklet'}
            </span>
            <p className="tc-note-copy">
              {ja
                ? '日本の公開テストでは、問題用紙への下線・丸付け・消去した選択肢への斜線・メモ書きがすべて禁止されています。本コースの「学習」では文構造や根拠箇所を線で可視化しますが、「タイマー演習」と「模擬試験」では本番と同じく書き込みやハイライトを無効化しています。'
                : 'In Japan\'s Public Paper Test, underlining, circling, crossing out choices, or writing notes on the test booklet is prohibited. Study lessons show clean structure underlines after you check answers, while Timed Practice and Mock Tests turn off booklet marking so you build real test-day speed.'}
            </p>
          </div>

          <div className="tc-col-rule">
            <span className="tc-note-label">
              {ja ? '当日の持ち物・運用チェックリスト' : 'Test-Day Checklist (IIBC Japan)'}
            </span>
            <ul className="tc-clean-list">
              <li>{ja ? '午前回 (10:20-12:20) / 午後回 (15:00-17:00) の2部制' : 'AM (10:20-12:20) and PM (15:00-17:00) test sittings'}</li>
              <li>{ja ? 'HB鉛筆またはシャープペンシル・消しゴムのみ使用可（アナログ腕時計推奨）' : 'HB pencil or mechanical pencil, eraser, and plain analog watch only'}</li>
              <li>{ja ? 'リスニング中にリーディングを開くこと、リーディング中にリスニングへ戻ることは厳禁' : 'Never open Reading during Listening or flip back to Listening during Reading'}</li>
              <li>{ja ? '原本の写真付き本人確認書類と最新の受験規約は必ず IIBC 公式サイトで確認' : 'Bring required original photo ID (check current rules at iibc-global.org)'}</li>
            </ul>
          </div>
        </div>

        <div className="tc-footer-bar">
          <div className="tc-action-row">
            <a className="tc-btn tc-btn-primary" href={toeicHash('listening', { mode: 'study' })}>
              {ja ? 'リスニングを始める (Parts 1-4) →' : 'Start Listening (Parts 1-4) →'}
            </a>
            <a className="tc-btn" href={toeicHash('reading', { mode: 'study' })}>
              {ja ? 'リーディングを始める (Parts 5-7) →' : 'Start Reading (Parts 5-7) →'}
            </a>
            <a className="tc-btn" href={toeicHash('mocks')}>
              {ja ? '模擬試験を見る →' : 'Open Mock Tests →'}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
