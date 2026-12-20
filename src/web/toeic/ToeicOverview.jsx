import { useState } from 'react'
import ToeicIcon from './components/ToeicIcons'
import { ToeicAnnotatedText, ToeicAnnotationsBar } from './components/ToeicAnnotatedText'
import { TOEIC_PARTS, toeicHash } from './toeicNavigation'

const BENCHMARKS = [
  {
    score: '600',
    enLabel: 'Entry workplace',
    jaLabel: '就職・実務の目安',
    enDesc: 'Handles routine emails, schedules, and familiar workplace announcements.',
    jaDesc: '定型メールやスケジュール調整、身近な職場案内を理解できる水準。',
  },
  {
    score: '730',
    enLabel: 'Global operations',
    jaLabel: '国際業務・海外赴任',
    enDesc: 'Follows multi-speaker meetings and cross-references workplace documents.',
    jaDesc: '複数話者の会議や複数文書の照合に対応でき、海外部門の基準になりやすい帯域。',
  },
  {
    score: '800+',
    enLabel: 'Professional fluency',
    jaLabel: '高い実務運用力',
    enDesc: 'Catches indirect replies, nuances of tone, and complex business articles under time pressure.',
    jaDesc: '間接的な応答やニュアンス、複雑なビジネス記事を制限時間内に処理できる水準。',
  },
  {
    score: '900+',
    enLabel: 'Executive precision',
    jaLabel: '上級・専門職レベル',
    enDesc: 'Near-effortless accuracy across accents, subtle grammar, and dense triple-passage details.',
    jaDesc: '4地域アクセントや細部の文法・トリプル文書を高精度に処理できる最上位層。',
  },
]

const EXAM_RULES = [
  {
    enTitle: '2 hours straight, zero breaks',
    jaTitle: '約2時間ぶっ通し・途中休憩なし',
    enBody: 'Listening (~45 min) flows straight into Reading (75 min). You cannot leave your seat between sections.',
    jaBody: 'リスニング(約45分)の直後にリーディング(75分)が始まります。セクション間の休憩はありません。',
    kind: 'cue',
  },
  {
    enTitle: 'No writing in the test booklet',
    jaTitle: '問題用紙への書き込み厳禁',
    enBody: 'In Japan’s public test, you may not underline, circle, or take notes on the pages. Mark only the separate answer sheet.',
    jaBody: '日本の公開テストでは下線・丸付け・メモなど問題用紙への書き込みが禁止されています。記入はマークシートのみです。',
    kind: 'trap',
  },
  {
    enTitle: 'No penalty for wrong answers',
    jaTitle: '誤答の減点なし（空欄にしない）',
    enBody: 'Blank bubbles earn zero, and wrong guesses never subtract points. Fill every remaining bubble before time is called.',
    jaBody: '間違えても減点されません。時間が迫ったら未解答のマーク欄をすべて塗りつぶしましょう。',
    kind: 'answer',
  },
  {
    enTitle: 'Desk essentials in Japan (IIBC)',
    jaTitle: '日本の試験室で机に出せるもの',
    enBody: 'HB or mechanical pencil, eraser, plain non-smart wristwatch, exam voucher, and photo ID. Phones must be powered completely off.',
    jaBody: 'HB鉛筆またはシャープペンシル、消しゴム、通信機能のない腕時計、受験票、本人確認書類。スマホは電源を完全に切ります。',
    kind: 'cue',
  },
]

const BRIEF_PART_NOTE = {
  1: { en: '6 photos · 4 spoken choices (A-D), nothing printed', ja: '写真6枚 · 音声のみ4択 (A-D)' },
  2: { en: '25 audio-only Q&As · 3 choices (A-C)', ja: '音声のみ応答25問 · 3択 (A-C)' },
  3: { en: '13 workplace conversations × 3 Qs · graphics & intent', ja: '職場会話13セット×3問 · 図表・意図問題あり' },
  4: { en: '10 single-speaker talks × 3 Qs · announcements & voicemails', ja: '1人の説明文10セット×3問 · 案内・留守電など' },
  5: { en: '30 single-sentence blanks · grammar & workplace vocabulary', ja: '短文穴埋め30問 · 文法・ビジネス語彙' },
  6: { en: '4 short workplace texts × 4 blanks · 1 sentence insertion each', ja: '長文穴埋め4文書×4空所 · 各1問の文挿入あり' },
  7: { en: '10 single texts (29 Qs) + 5 double/triple sets (25 Qs)', ja: 'シングル10文書(29問)＋複数文書5セット(25問)' },
}

export default function ToeicOverview({ language = 'en' }) {
  const ja = language === 'ja'
  const [showMarks, setShowMarks] = useState(true)

  const listeningParts = TOEIC_PARTS.filter((p) => p.section === 'listening')
  const readingParts = TOEIC_PARTS.filter((p) => p.section === 'reading')

  return (
    <div className="tc-guide-page tc-overview-page">
      <a href={toeicHash('home')} className="back">
        <ToeicIcon name="chevron-left" />
        <span>TOEIC</span>
      </a>

      <header className="tc-guide-hero">
        <div className="tc-guide-hero-top">
          <h1>{ja ? 'TOEIC のすべて' : 'Everything about TOEIC'}</h1>
          <ToeicAnnotationsBar
            showMarks={showMarks}
            onToggle={() => setShowMarks((v) => !v)}
            language={language}
            labels={[
              { kind: 'trap', label: ja ? '注意点' : 'Watch out' },
              { kind: 'cue', label: ja ? '重要ポイント' : 'Key fact' },
              { kind: 'answer', label: ja ? '実戦のコツ' : 'Takeaway' },
            ]}
          />
        </div>
        <p className="tc-guide-lead">
          {ja
            ? 'TOEICがどこから生まれ、日本でなぜ重要視されているのか。スコアの仕組み、試験当日のルール、全200問の全体像までをゼロから整理します。'
            : 'Everything you need before opening your first practice question: where TOEIC came from, how it works in Japan, how scores are calculated, and how the 200 questions fit together.'}
        </p>
      </header>

      {/* 01 · BEFORE JAPAN: WHAT TOEIC IS & ITS ORIGINS */}
      <section className="tc-guide-section" aria-labelledby="tc-ov-origins">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">01</span>
          <h2 id="tc-ov-origins">{ja ? 'TOEIC とは何か（誕生から世界へ）' : 'What TOEIC is and where it began'}</h2>
        </div>

        <div className="tc-guide-prose-card">
          <p>
            <ToeicAnnotatedText
              active={showMarks}
              text={
                ja
                  ? 'TOEIC（Test of English for International Communication）は、米国プリンストンの非営利教育機関 ETS（TOEFL の開発元）が開発した、日常と職場の実用英語力を測る世界共通テストです。大学講義や学術エッセイを問う試験とは異なり、メール・会議・出張・案内放送など「仕事の現場で使える英語」だけを出題します。'
                  : 'TOEIC (Test of English for International Communication) is developed by ETS in Princeton, USA, the same nonprofit behind TOEFL. Unlike academic tests focused on university essays or lectures, TOEIC measures everyday workplace English: emails, meetings, travel, customer calls, and announcements.'
              }
              marks={
                ja
                  ? [
                      ['ETS', 'cue'],
                      ['日常と職場の実用英語力', 'answer'],
                      ['大学講義や学術エッセイ', 'trap'],
                    ]
                  : [
                      ['ETS in Princeton, USA', 'cue'],
                      ['university essays or lectures', 'trap'],
                      ['everyday workplace English', 'answer'],
                    ]
              }
            />
          </p>
          <p>
            <ToeicAnnotatedText
              active={showMarks}
              text={
                ja
                  ? '意外に知られていませんが、TOEIC はもともと日本の要請から生まれました。1970年代後半、日本企業の国際化が急加速する中で、北岡靖男氏と当時の通商産業省（現・経済産業省）が「実務英語を客観的に測るものさし」を ETS に開発依頼。1979年12月2日、日本の5都市（札幌・東京・名古屋・大阪・福岡）で約2,700名が受験した第1回公開テストから歴史が始まり、現在では世界160カ国以上で年間約700万人が受験しています。'
                  : 'Surprisingly, TOEIC began because of Japan. In the late 1970s, as Japanese companies expanded globally, Yasuo Kitaoka and Japan’s Ministry of International Trade and Industry (MITI, now METI) asked ETS to build an objective yardstick for real workplace communication. The very first public test ran on December 2, 1979 across five Japanese cities with roughly 2,700 examinees. Today it is taken in 160+ countries, with around 7 million tests administered each year.'
              }
              marks={
                ja
                  ? [
                      ['1979年12月2日', 'cue'],
                      ['世界160カ国以上', 'answer'],
                    ]
                  : [
                      ['December 2, 1979', 'cue'],
                      ['160+ countries', 'answer'],
                    ]
              }
            />
          </p>

          <div className="tc-ov-family" aria-label={ja ? 'TOEIC プログラムの種類' : 'The TOEIC test family'}>
            <div className="tc-ov-family-item is-primary">
              <span className="tc-ov-tag">{ja ? '本コースの対象' : 'This course'}</span>
              <strong>TOEIC Listening &amp; Reading (L&amp;R)</strong>
              <p>
                {ja
                  ? '2時間・200問・10〜990点。日本で単に「TOEIC」と言えばほぼこのテストを指します。'
                  : '2 hours · 200 questions · 10-990 score. When employers or universities say “TOEIC”, they almost always mean L&R.'}
              </p>
            </div>
            <div className="tc-ov-family-item">
              <span className="tc-ov-tag">{ja ? '別テスト' : 'Separate test'}</span>
              <strong>TOEIC Speaking &amp; Writing (S&amp;W)</strong>
              <p>
                {ja
                  ? 'PC受験で話す・書く力を測る別試験（0〜400点）。L&R とは独立して申し込みます。'
                  : 'Computer-based speaking and writing exam (0-400), registered and scored separately from L&R.'}
              </p>
            </div>
            <div className="tc-ov-family-item">
              <span className="tc-ov-tag">{ja ? '初級向け' : 'Beginner tier'}</span>
              <strong>TOEIC Bridge</strong>
              <p>
                {ja
                  ? '英語初級者向けの易しい基礎版。就活や昇進では通常 L&R スコアが求められます。'
                  : 'An entry-level bridge test for early learners; hiring and promotion normally request the main L&R test.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · TOEIC IN JAPAN (IIBC, PUBLIC VS IP, BENCHMARKS) */}
      <section className="tc-guide-section" aria-labelledby="tc-ov-japan">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">02</span>
          <h2 id="tc-ov-japan">{ja ? '日本の TOEIC（IIBC・公開テストと IP テスト）' : 'TOEIC in Japan: IIBC, Public vs. IP tests'}</h2>
        </div>

        <p className="tc-guide-section-lead">
          {ja
            ? '日本では国際ビジネスコミュニケーション協会（IIBC）が運営を担い、就職活動・昇進・海外赴任・大学単位認定の定番基準になっています。受験方法には2つの種類があります。'
            : 'In Japan, TOEIC is administered exclusively by IIBC (Institute for International Business Communication). It plays a central role in corporate hiring, promotions, overseas postings, and university credit. There are two ways to take it:'}
        </p>

        <div className="tc-ov-compare">
          <article className="tc-ov-card">
            <div className="tc-ov-card-head">
              <span className="tc-guide-pill">{ja ? '個人で受験' : 'Open to anyone'}</span>
              <h3>{ja ? '公開テスト（SP）' : 'Public Test (SP)'}</h3>
            </div>
            <ul>
              <li>
                <ToeicAnnotatedText
                  active={showMarks}
                  text={
                    ja
                      ? '指定の日曜日に全国会場で実施（午前 10:20-12:20 / 午後 15:00-17:00）。'
                      : 'Held on scheduled Sundays nationwide in AM (10:20-12:20) and PM (15:00-17:00) sittings.'
                  }
                  marks={ja ? [['午前 10:20-12:20 / 午後 15:00-17:00', 'cue']] : [['AM (10:20-12:20) and PM (15:00-17:00)', 'cue']]}
                />
              </li>
              <li>
                {ja
                  ? '紙の問題冊子＋マークシート形式（全200問・2時間）。'
                  : 'Paper question booklet plus optical answer sheet (200 questions, 2 hours).'}
              </li>
              <li>
                <ToeicAnnotatedText
                  active={showMarks}
                  text={
                    ja
                      ? 'デジタル公式認定証（希望者は紙も発行可）が届き、就活・転職・大学院出願などほぼ全ての提出先で有効です。'
                      : 'Issues an Official Score Certificate (digital, with optional paper copy), accepted by employers, grad schools, and visa filings.'
                  }
                  marks={ja ? [['公式認定証', 'answer']] : [['Official Score Certificate', 'answer']]}
                />
              </li>
            </ul>
          </article>

          <article className="tc-ov-card">
            <div className="tc-ov-card-head">
              <span className="tc-guide-pill is-subtle">{ja ? '学校・企業で受験' : 'School or employer'}</span>
              <h3>{ja ? 'IP テスト（団体特別受験）' : 'IP Test (Institutional)'}</h3>
            </div>
            <ul>
              <li>
                {ja
                  ? '大学や企業が学内・社内で実施する団体試験。受験料が公開テストより抑えられています。'
                  : 'Run internally by universities and companies, usually at a lower fee than the Public Test.'}
              </li>
              <li>
                <ToeicAnnotatedText
                  active={showMarks}
                  text={
                    ja
                      ? '紙2時間版に加え、PCで約1時間で終わるオンライン版（CAT適応型）もあります。'
                      : 'Available as a 2-hour paper test or a 1-hour online adaptive test (CAT) on a computer.'
                  }
                  marks={ja ? [['1時間で終わるオンライン版', 'cue']] : [['1-hour online adaptive test (CAT)', 'cue']]}
                />
              </li>
              <li>
                <ToeicAnnotatedText
                  active={showMarks}
                  text={
                    ja
                      ? '同じ10〜990点スケールですが、公式認定証は発行されないため外部提出では公開テストを指定されることがあります。'
                      : 'Uses the exact same 10-990 score scale, but does not issue an Official Score Certificate, so external applications sometimes require a Public Test score.'
                  }
                  marks={ja ? [['公式認定証は発行されない', 'trap']] : [['does not issue an Official Score Certificate', 'trap']]}
                />
              </li>
            </ul>
          </article>
        </div>

        <div className="tc-ov-benchmarks" aria-label={ja ? '日本のスコア目安' : 'Common score benchmarks in Japan'}>
          {BENCHMARKS.map((b) => (
            <div key={b.score} className="tc-ov-bench">
              <span className="tc-ov-bench-score">{b.score}</span>
              <strong>{ja ? b.jaLabel : b.enLabel}</strong>
              <p>{ja ? b.jaDesc : b.enDesc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · SCORING & EXAM-DAY REALITY */}
      <section className="tc-guide-section" aria-labelledby="tc-ov-scoring">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">03</span>
          <h2 id="tc-ov-scoring">{ja ? 'スコアの仕組みと試験当日のルール' : 'How scoring and exam day work'}</h2>
        </div>

        <div className="tc-guide-prose-card">
          <p>
            <ToeicAnnotatedText
              active={showMarks}
              text={
                ja
                  ? 'スコアは Listening（5〜495点）と Reading（5〜495点）の合計 10〜990点（5点刻み）で、合否はありません。単純な正答率ではなく、試験回ごとの難易度差を ETS が統計処理（Equating）で補正して算出します。Artico の模擬試験では根拠のない予想スコアを出さず、正確な素点とパート別正答率を表示します。'
                  : 'Scores run from 10 to 990 in 5-point steps (Listening 5-495 plus Reading 5-495), with no pass or fail. Scores are equated statistically by ETS rather than raw percentages, so a 750 in May represents the same ability as a 750 in November. Official scores never expire, though many employers ask for a result from within the past two years.'
              }
              marks={
                ja
                  ? [
                      ['10〜990点（5点刻み）', 'cue'],
                      ['合否はありません', 'answer'],
                      ['単純な正答率ではなく', 'trap'],
                    ]
                  : [
                      ['10 to 990 in 5-point steps', 'cue'],
                      ['no pass or fail', 'answer'],
                      ['rather than raw percentages', 'trap'],
                    ]
              }
            />
          </p>

          <div className="tc-ov-rules-grid">
            {EXAM_RULES.map((rule) => (
              <div key={rule.enTitle} className="tc-ov-rule">
                <span className={`tc-ov-rule-dot tc-ink-${rule.kind}`} aria-hidden="true" />
                <div>
                  <strong>{ja ? rule.jaTitle : rule.enTitle}</strong>
                  <p>{ja ? rule.jaBody : rule.enBody}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · BRIEF STRUCTURE OF LISTENING & READING -> DEEP GUIDES */}
      <section className="tc-guide-section" aria-labelledby="tc-ov-structure">
        <div className="tc-guide-sec-head">
          <span className="tc-guide-step">04</span>
          <h2 id="tc-ov-structure">{ja ? '全200問の構成（リスニングとリーディング）' : 'Inside the 200 questions'}</h2>
        </div>

        <div className="tc-ov-timeline" aria-label={ja ? '2時間の時間配分' : '2-hour exam split'}>
          <div className="tc-ov-bar-seg is-listening" style={{ flex: 45 }}>
            <span>Listening</span>
            <b>{ja ? '約45分 · 100問' : '~45 min · 100 Qs'}</b>
          </div>
          <div className="tc-ov-bar-seg is-reading" style={{ flex: 75 }}>
            <span>Reading</span>
            <b>{ja ? '75分 · 100問' : '75 min · 100 Qs'}</b>
          </div>
        </div>

        <div className="tc-ov-sections-grid">
          <article className="tc-ov-section-card">
            <div className="tc-ov-section-top">
              <span className="tc-ov-section-badge is-listening">
                <ToeicIcon name="headphones" />
                {ja ? 'リスニング · Parts 1-4' : 'Listening · Parts 1-4'}
              </span>
              <span className="tc-ov-section-meta">{ja ? '約45分 · 100問 · 1回再生' : '~45 min · 100 Qs · Plays once'}</span>
            </div>
            <p className="tc-ov-section-summary">
              {ja
                ? '米国・英国・カナダ・オーストラリアの4アクセントで音声は1回のみ再生されます。写真描写から職場の会話・説明文まで4パート構成です。'
                : 'Played once only across US, UK, Canadian, and Australian speakers. Moves from single photographs and audio-only Q&As to workplace conversations and talks.'}
            </p>
            <ul className="tc-ov-mini-parts">
              {listeningParts.map((p) => (
                <li key={p.number}>
                  <span className="tc-ov-pnum">0{p.number}</span>
                  <div>
                    <b>{ja ? p.jaName : p.name}</b>
                    <span>{ja ? BRIEF_PART_NOTE[p.number].ja : BRIEF_PART_NOTE[p.number].en}</span>
                  </div>
                  <span className="tc-ov-prange">{p.range}</span>
                </li>
              ))}
            </ul>
            <a className="tc-ov-go-link" href={toeicHash('listening', { mode: 'study' })}>
              <span>{ja ? 'リスニング完全ガイドへ' : 'Open the Listening guide'}</span>
              <ToeicIcon name="arrow-right" />
            </a>
          </article>

          <article className="tc-ov-section-card">
            <div className="tc-ov-section-top">
              <span className="tc-ov-section-badge is-reading">
                <ToeicIcon name="book-open" />
                {ja ? 'リーディング · Parts 5-7' : 'Reading · Parts 5-7'}
              </span>
              <span className="tc-ov-section-meta">{ja ? '75分 · 100問 · 自己配分' : '75 min · 100 Qs · Self-paced'}</span>
            </div>
            <p className="tc-ov-section-summary">
              {ja
                ? '75分の連続タイマーを自分で管理します。Part 5・6 を約20分で抜けて、過半数（54問）を占める Part 7 に約55分を残すのが鉄則です。'
                : 'You manage one continuous 75-minute clock. Clear Parts 5 and 6 in roughly 20 minutes so you keep ~55 minutes for Part 7, which holds over half the questions.'}
            </p>
            <ul className="tc-ov-mini-parts">
              {readingParts.map((p) => (
                <li key={p.number}>
                  <span className="tc-ov-pnum">0{p.number}</span>
                  <div>
                    <b>{ja ? p.jaName : p.name}</b>
                    <span>{ja ? BRIEF_PART_NOTE[p.number].ja : BRIEF_PART_NOTE[p.number].en}</span>
                  </div>
                  <span className="tc-ov-prange">{p.range}</span>
                </li>
              ))}
            </ul>
            <a className="tc-ov-go-link" href={toeicHash('reading', { mode: 'study' })}>
              <span>{ja ? 'リーディング完全ガイドへ' : 'Open the Reading guide'}</span>
              <ToeicIcon name="arrow-right" />
            </a>
          </article>
        </div>
      </section>

      <details className="fold tc-ov-sources">
        <summary>
          <span>{ja ? '出典・クレジット・最新規約の確認' : 'Sources, credits & current rules'}</span>
          <ToeicIcon name="chevron-down" />
        </summary>
        <div className="credits">
          <p>
            {ja
              ? '本人確認書類・デジタル公式認定証・受験規約などの最新情報は、受験前に必ず IIBC 公式サイトをご確認ください。'
              : 'Always verify current ID, digital certificate, and sitting rules on iibc-global.org before exam day.'}
          </p>
          <p>
            Question formats follow the{' '}
            <a href="https://www.iibc-global.org/english/toeic/test/lr/about/format.html" target="_blank" rel="noopener noreferrer">
              IIBC test format guide
            </a>{' '}
            and{' '}
            <a href="https://www.ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf" target="_blank" rel="noopener noreferrer">
              ETS sample test
            </a>
            . All directions, passages, recordings, and questions in Artico are original and contain no official ETS test items. Icons by{' '}
            <a href="https://lucide.dev/license" target="_blank" rel="noopener noreferrer">
              Lucide
            </a>
            .
          </p>
        </div>
      </details>
    </div>
  )
}
