import { useState } from 'react'
import {
  BilingualProse,
  ChapterShell,
  EnglishLine,
  Section,
  SpeakButton,
  useOhLang,
} from '../components'
import { FaceBalanceSvg, SocialDialsSvg } from '../illustrations'
import { CH04_DATA, CH05_DATA, CH06_DATA } from '../data/chaptersCore'

/* ==========================================================================
   Chapter 04: Register & social calibration
   ========================================================================== */
export function Chapter04Register({ chapter }) {
  const { ja } = useOhLang()
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [levelIdx, setLevelIdx] = useState(2)
  const scenario = CH04_DATA.scenarios[scenarioIdx]
  const current = scenario.levels[levelIdx]

  const sections = [
    { id: 'register-dial', title: 'Watch one message shift across five registers', jaTitle: '同じ用件が5段階の丁寧さに変わる様子' },
    { id: 'three-dials', title: 'The three dials behind every choice', jaTitle: '距離感を決める3つの軸' },
    { id: 'word-pairs', title: 'Formal vs. everyday vocabulary pairs', jaTitle: '堅い語彙と日常語彙の対応' },
    { id: 'misfires', title: 'When calibration misses the room', jaTitle: '距離感がずれるとどう聞こえるか' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="register-dial"
        kicker={ja ? '5段階の距離感スライダー' : 'Register comparison'}
        title="One intention, five social worlds"
        jaTitle="同じ目的でも、相手によって英語はまったく姿を変える"
      >
        <BilingualProse
          en="Pick an everyday intention below, then step from Very Formal down to Very Informal. Notice how vocabulary, contractions, sentence length, and directness all move together."
          ja="下の場面を選び、Very FormalからVery Informalまで切り替えてみてください。語彙・短縮形・直接表現が連動して変化するのが見えます。"
        />

        <div className="oh-shifter">
          <div className="oh-intent-tabs" role="group" aria-label="Choose an intention">
            {CH04_DATA.scenarios.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                className="oh-intent-btn"
                aria-pressed={scenarioIdx === idx}
                onClick={() => setScenarioIdx(idx)}
              >
                {ja ? sc.jaLabel : sc.label}
              </button>
            ))}
          </div>

          <div className="oh-register-rail" role="group" aria-label="Select formality level">
            {scenario.levels.map((lvl, idx) => (
              <button
                key={lvl.name}
                type="button"
                className="oh-register-stop"
                aria-pressed={levelIdx === idx}
                onClick={() => setLevelIdx(idx)}
              >
                {lvl.name}
              </button>
            ))}
          </div>

          <div className="oh-register-stage">
            <span className="oh-register-who">
              {current.name} · {ja ? current.jaWho : current.who}
            </span>
            <EnglishLine text={current.line} ja={current.ja} />
            <div className="oh-register-shifts">
              {current.shifts.map((shift) => (
                <span key={shift}>• {shift}</span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="three-dials"
        kicker={ja ? '3つの判断軸' : 'Social calibration'}
        title="Power, distance, and solidarity"
        jaTitle="力関係・親しさ・仲間意識のバランス"
      >
        <BilingualProse
          en="Formality is never just 'polite vs. rude.' Speakers constantly read three dials together: Power (status difference), Distance (how well you know each other), and Solidarity (shared team, background, or warmth). High solidarity lets two colleagues talk casually even inside a formal office."
          ja="丁寧さは単なる「礼儀正しい／失礼」ではありません。話者は常に「力関係」「心理的距離」「仲間意識」の3つを合わせて言葉を選んでいます。"
        />
        <figure className="oh-figure">
          <SocialDialsSvg />
          <figcaption>
            {ja
              ? '3つの軸は独立していません。上司でも長い付き合いで仲間意識が高ければ、ニュートラル〜カジュアル寄りになります。'
              : 'No single dial acts alone. A manager you have worked alongside for years invites a much warmer register than a manager you just met.'}
          </figcaption>
        </figure>
      </Section>

      <Section
        id="word-pairs"
        kicker={ja ? '語彙の二重構造' : 'Word choice'}
        title="Latinate formal words vs. everyday Anglo-Saxon words"
        jaTitle="ラテン系（堅い）とアングロサクソン系（日常）の対比"
      >
        <BilingualProse
          en="English has a built-in double vocabulary from history: longer French/Latin words feel formal and institutional, while short Germanic verbs and phrasal verbs feel warm and everyday."
          ja="歴史的に英語には二重の語彙があり、長いラテン・フランス系の語は公式な印象、短い本来の動詞や句動詞は身近な印象を与えます。"
        />
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Formal / Written</th>
                <th>Everyday / Spoken</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              {CH04_DATA.wordPairs.map(([formal, casual, meaning]) => (
                <tr key={formal}>
                  <td lang="en">{formal}</td>
                  <td lang="en" style={{ color: '#285bcc', fontWeight: 650 }}>{casual}</td>
                  <td>{meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="misfires"
        kicker={ja ? 'すれ違いの例' : 'Common misfires'}
        title="What happens when register misses the room"
        jaTitle="場違いなレジスターが与える印象"
      >
        <div className="oh-quad-grid">
          {CH04_DATA.misfires.map((m) => (
            <div className="oh-quad-cell" key={m.label}>
              <span className="oh-quad-tag">{ja ? m.jaLabel : m.label}</span>
              <p className="oh-dict-meaning" lang="en" style={{ marginBottom: 8 }}>“{m.line}”</p>
              <p className="oh-dict-note">{ja ? m.jaEffect : m.effect}</p>
            </div>
          ))}
        </div>
        <p className="oh-quiet-note">
          <strong>Calibration rule of thumb:</strong> Mirror the other person. If a senior colleague signs off with first names and contractions, you can safely relax one notch; if they stay formal, stay formal too.
        </p>
      </Section>
    </ChapterShell>
  )
}

/* ==========================================================================
   Chapter 05: Meaning beyond words (Pragmatics)
   ========================================================================== */
export function Chapter05Pragmatics({ chapter }) {
  const { ja } = useOhLang()
  const sections = [
    { id: 'overheard', title: 'Five overheard scenes, X-rayed', jaTitle: '日常会話の「文字通り」と「本音」を透視する' },
    { id: 'face', title: 'Why speakers go indirect: protecting face', jaTitle: 'なぜ遠回しに言うのか（フェイスを守る配慮）' },
    { id: 'patterns', title: 'Everyday American pragmatic patterns', jaTitle: 'アメリカ英語でよく出会う暗示パターン' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="overheard"
        kicker={ja ? '日常会話の実例' : 'Overheard exchanges'}
        title="Five ordinary sentences that rarely mean only their words"
        jaTitle="言葉通りに受け取るとすれ違う5つの場面"
      >
        <BilingualProse
          en="Read these five everyday American remarks. Notice how speakers rely on context and shared goodwill so listeners fill in the real message automatically."
          ja="まずは5つの日常フレーズを見てみましょう。アメリカ英語でも、依頼・断り・不満は驚くほど遠回しに伝えられます。"
        />

        <div className="oh-xray-list">
          {CH05_DATA.scenes.map((scene) => (
            <article className="oh-xray-scene" key={scene.line}>
              <span className="oh-xray-setting">
                {ja ? scene.jaSetting : scene.setting} · {scene.concept}
              </span>
              <EnglishLine text={scene.line} ja={scene.jaLine} />
              <div className="oh-xray-split">
                <div className="oh-xray-col">
                  <small>{ja ? '文字通りの意味' : 'Literal words'}</small>
                  <p>{scene.literal}</p>
                </div>
                <div className="oh-xray-col is-implied">
                  <small>{ja ? '実際の意味' : 'What it usually means'}</small>
                  <p>{scene.implied}</p>
                  {ja && <span className="oh-ja-gloss">{scene.jaImplied}</span>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="face"
        kicker={ja ? '配慮の仕組み' : 'Politeness & face'}
        title="Two kinds of social comfort speakers protect"
        jaTitle="会話の裏にある2つの配慮（ポジティブ・フェイスとネガティブ・フェイス）"
      >
        <BilingualProse
          en="Linguists call this territory pragmatics: how people perform actions (requesting, refusing, complaining, softening) through words. Almost every indirect move protects 'face', the public self-respect both people want to keep."
          ja="言語学では、文脈から本当の意味を読み取る仕組みを語用論（プラグマティクス）と呼びます。遠回しな言い方の多くは、お互いの面子（フェイス）を守るための工夫です。"
        />
        <figure className="oh-figure">
          <FaceBalanceSvg />
        </figure>
      </Section>

      <Section
        id="patterns"
        kicker={ja ? '代表的な型' : 'Common patterns'}
        title="Six pragmatic patterns to spot in American English"
        jaTitle="アメリカ英語の代表的な6パターン"
      >
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Pattern</th>
                <th>Example</th>
                <th>What it is doing</th>
              </tr>
            </thead>
            <tbody>
              {CH05_DATA.patterns.map(([name, ex, desc]) => (
                <tr key={name}>
                  <td>{name}</td>
                  <td lang="en">
                    <span className="oh-en-line">
                      <span>“{ex}”</span>
                      <SpeakButton text={ex} />
                    </span>
                  </td>
                  <td>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="oh-quiet-note">
          <strong>American directness paradox:</strong> American English is often more direct than Japanese on opinions or facts, yet surprisingly indirect on social invitations ("Let\'s hang out sometime!") and soft refusals ("I\'ll think about it").
        </p>
      </Section>
    </ChapterShell>
  )
}

/* ==========================================================================
   Chapter 06: The grammar of conversation (Annotated Spoken Transcript)
   ========================================================================== */
export function Chapter06SpokenGrammar({ chapter }) {
  const { ja } = useOhLang()
  const [selectedNote, setSelectedNote] = useState(
    'Tap any highlighted phrase in the spoken dialogue to see what that spoken-grammar feature is doing.',
  )

  const sections = [
    { id: 'live-transcript', title: 'Written English vs. real spoken English', jaTitle: '書き言葉と実際の話し言葉を見比べる' },
    { id: 'discourse-markers', title: 'Discourse markers: traffic signs of speech', jaTitle: '会話の標識（ディスコースマーカー）' },
    { id: 'spoken-patterns', title: 'Fragments, ellipsis, and self-repair', jaTitle: '省略・言い直し・後置きの文法' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="live-transcript"
        kicker={ja ? '会話ログ比較' : 'Annotated transcript'}
        title="The exact same story, written vs. spoken out loud"
        jaTitle="まったく同じ内容でも、話し言葉には独自の文法がある"
        wide
      >
        <BilingualProse
          en="Real speech is built in real time while your brain is still deciding the next clause. Compare a neat textbook paragraph with how two friends actually say it, and tap any highlighted piece to inspect its job."
          ja="実際の会話は話しながらリアルタイムで組み立てられます。教科書の文章と実際のやり取りを比べ、色付きの箇所を押して役割を見てみましょう。"
        />

        <div className="oh-transcript-compare">
          <div className="oh-transcript-box">
            <span className="oh-transcript-label">
              {ja ? '書き言葉 · Written paragraph' : 'Written paragraph'}
            </span>
            <p className="oh-prose" lang="en" style={{ fontSize: 15.5, marginBottom: 0 }}>
              {CH06_DATA.writtenVersion}
            </p>
          </div>

          <div className="oh-transcript-box is-spoken">
            <span className="oh-transcript-label">
              {ja ? '実際の話し言葉（ハイライトをタップ）' : 'Live spoken exchange (tap any highlight)'}
            </span>
            {CH06_DATA.spokenTurns.map((turn, tIdx) => (
              <p className="oh-spoken-line" key={tIdx} lang="en">
                <span className="oh-spoken-speaker">{turn.speaker}</span>
                {turn.segments.map((seg, sIdx) =>
                  seg.type ? (
                    <button
                      key={sIdx}
                      type="button"
                      className={`oh-ann is-${seg.type}${selectedNote === seg.note ? ' is-selected' : ''}`}
                      onClick={() => setSelectedNote(seg.note)}
                    >
                      {seg.text}
                    </button>
                  ) : (
                    <span key={sIdx}>{seg.text}</span>
                  ),
                )}
              </p>
            ))}
            <div className="oh-ann-detail" role="status">
              <strong>Why speakers do this:</strong> {selectedNote}
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="discourse-markers"
        kicker={ja ? '会話の進行サイン' : 'Discourse markers'}
        title="Small words that steer the whole conversation"
        jaTitle="話題の転換・ためらい・修正を知らせる合図"
      >
        <BilingualProse
          en="Words like 'so,' 'well,' 'actually,' and 'anyway' rarely add dictionary facts, yet listeners rely on them constantly to predict whether you are opening a topic, hesitating, correcting gently, or wrapping up."
          ja="So, Well, Actually, Anywayといった小さな語は、次に何が来るかを聞き手に予告する標識の役割を果たしています。"
        />
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Marker</th>
                <th>What it signals</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              {CH06_DATA.markersTable.map(([marker, fn, ex]) => (
                <tr key={marker}>
                  <td lang="en">{marker}</td>
                  <td>{fn}</td>
                  <td lang="en">
                    <span className="oh-en-line">
                      <span>“{ex}”</span>
                      <SpeakButton text={ex} />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="spoken-patterns"
        kicker={ja ? '自然な省略と修正' : 'Spoken syntax'}
        title="Five spoken-grammar patterns textbooks skip"
        jaTitle="誤りではなく自然な話し言葉の5パターン"
      >
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Natural spoken example</th>
                <th>Why speakers do it</th>
              </tr>
            </thead>
            <tbody>
              {CH06_DATA.grammarPatterns.map(([feat, ex, why]) => (
                <tr key={feat}>
                  <td>{feat}</td>
                  <td lang="en" style={{ fontWeight: 650, color: '#0f1f38' }}>“{ex}”</td>
                  <td>{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="oh-quiet-note">
          <strong>Listening tip (Backchannels):</strong> In American English, quiet signals like <em>"uh-huh," "mm-hmm," "yeah,"</em> and <em>"right"</em> mean "keep going, I am following you," not "I want to interrupt." Complete silence can make a speaker worry you stopped listening.
        </p>
      </Section>
    </ChapterShell>
  )
}
