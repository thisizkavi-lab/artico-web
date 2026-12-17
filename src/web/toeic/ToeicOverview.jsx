import ToeicIcon from './components/ToeicIcons'
import { TOEIC_PARTS, toeicHash } from './toeicNavigation'

const GUIDE_ROWS = {
  1: { range: '1-6', en: 'Choose the description that matches each photograph. All four choices are spoken.', ja: '写真に合う説明を、放送される4つの選択肢から選びます。' },
  2: { range: '7-31', en: 'Hear a question or statement and three possible replies. The question and replies are audio only.', ja: '質問や発言と3つの応答を聞きます。問題文と選択肢は印刷されません。' },
  3: { range: '32-70', en: 'Answer three printed questions per conversation. Some sets also use a graphic.', ja: '会話ごとに3問に答えます。図と照らし合わせる問題もあります。' },
  4: { range: '71-100', en: 'Answer three printed questions per talk. Some sets also use a graphic.', ja: '説明ごとに3問に答えます。図と照らし合わせる問題もあります。' },
  5: { range: '101-130', en: 'Complete each sentence with one of four choices.', ja: '4つの選択肢から文を完成させるものを選びます。' },
  6: { range: '131-146', en: 'Fill four gaps in each text with a word, phrase, or sentence.', ja: '各文書にある4つの空欄に単語、語句、文を入れます。' },
  7: { range: '147-200', en: 'Read single texts, pairs, and groups of three. There are 29 questions on single texts and 25 on multiple texts.', ja: '1つの文書について29問、2つまたは3つの文書について25問に答えます。' },
}

export default function ToeicOverview({ language = 'en' }) {
  const ja = language === 'ja'

  const renderRow = (partMeta) => {
    const info = GUIDE_ROWS[partMeta.number]
    return (
      <a
        key={partMeta.number}
        href={toeicHash(partMeta.section, { mode: 'study', part: partMeta.number })}
        className="guideLine"
      >
        <span>{String(partMeta.number).padStart(2, '0')}</span>
        <b>{ja ? partMeta.jaName : partMeta.name}</b>
        <span>{ja ? info.ja : info.en}</span>
        <span>{info.range}</span>
        <ToeicIcon name="chevron-right" />
      </a>
    )
  }

  return (
    <div>
      <a href={toeicHash('home')} className="back">
        <ToeicIcon name="chevron-left" />
        <span>TOEIC</span>
      </a>

      <div className="split late">
        <h1>Everything about TOEIC</h1>
        <a href={toeicHash('mocks')} className="bare">
          <ToeicIcon name="clock-3" />
          <span>{ja ? '模擬試験' : 'Mock tests'}</span>
        </a>
      </div>

      <p className="late">
        {ja
          ? '日本の公開テストは全200問です。問題用紙とは別の解答用紙にマークします。問題用紙への書き込みは禁止されています。'
          : 'The public paper TOEIC® Listening & Reading test in Japan has 200 questions across seven parts. You mark answers on a separate answer sheet and may not write in the booklet.'}
      </p>

      <div className="guideBlock">
        <h2>
          <ToeicIcon name="headphones" />
          Listening
        </h2>
        <p>
          {ja
            ? '100問 · 約45分 · 音声は1回のみ · 米・英・加・豪(NZ含む)の4地域アクセント'
            : '100 questions · About 45 minutes · Each recording plays once · US, UK, CA & AU/NZ accents'}
        </p>
      </div>
      {TOEIC_PARTS.filter((p) => p.section === 'listening').map(renderRow)}

      <div className="guideBlock">
        <h2>
          <ToeicIcon name="book-open" />
          Reading
        </h2>
        <p>
          {ja
            ? '100問 · 75分 · 自分で時間を配分します（Part 5-6を15-20分で通過しPart 7に55分以上残すのが目安）'
            : '100 questions · 75 minutes · You manage the time across Parts 5, 6, and 7'}
        </p>
      </div>
      {TOEIC_PARTS.filter((p) => p.section === 'reading').map(renderRow)}

      <div className="callout late">
        <h3>{ja ? 'このコースの使い方とスコア表示について' : 'How to use this course & scoring'}</h3>
        <p>
          {ja
            ? 'Study で音声の根拠や文書のつながりを確認し、Practice で新しい問題集に本番形式の解答用紙で取り組みます。模擬試験では1回再生リスニングと75分タイマーで全200問を通して受験できます。'
            : 'In Study, replay the exact clue line or verify linked document evidence. In Practice, work through unseen booklet sets with the answer sheet. In Mock tests, take the 30-question diagnostic or full 200-question timed simulations.'}
        </p>
        <p>
          {ja
            ? '公式スコアは10-990点（5点刻み、IIBC最上位帯は Listening 495-375 / Reading 495-425）で、ETSが試験回ごとの統計処理 (Equating) で算出します。Articoでは非公式な予測スコアを出さず、正確な素点（正答数・無回答数・パート別正答率）のみを表示します。'
            : 'Official scores run 10 to 990 in 5-point steps (IIBC top bands: Listening 495-375, Reading 495-425) and are equated per form only by ETS. Artico reports exact raw counts, omissions, and part accuracy rather than fabricated score predictions.'}
        </p>
      </div>

      <details className="fold">
        <summary>
          <span>{ja ? '日本の公開テスト当日ルール・出典・クレジット' : 'Japan test-day rules, sources & credits'}</span>
          <ToeicIcon name="chevron-down" />
        </summary>
        <div className="credits">
          <p>
            {ja
              ? '日本の公開テスト (IIBC) は午前回 (10:20-12:20) / 午後回 (15:00-17:00) の2時間連続実施（途中休憩なし）で、HB鉛筆またはシャープペンシル・消しゴム・通信機能のない腕時計が使用できます。本人確認書類や最新規約は受験前に必ず IIBC 公式サイトをご確認ください。'
              : 'Japan public sittings (IIBC) run continuously for ~2 hours (AM 10:20-12:20 / PM 15:00-17:00) with no scheduled breaks. An HB or mechanical pencil, eraser, and plain non-smart wristwatch are permitted. Always confirm current ID rules on iibc-global.org.'}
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
            . All directions, passages, recordings, and questions in Artico are original and contain no official ETS test items.
          </p>
          <p>
            Part 1 practice and Form 02 photographs are licensed Wikimedia Commons works (CC0, Public Domain, CC BY, and CC BY-SA) with photographer attribution shown below each photo. Icons by{' '}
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
