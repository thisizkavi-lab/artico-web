import { useState } from 'react'
import {
  BilingualProse,
  ChapterShell,
  EnglishLine,
  Section,
  SpeakButton,
  useOhLang,
} from '../components'
import {
  DiffusionCurveSvg,
  PitchContourSvg,
  ProxemicsSvg,
  UsDialectMapSvg,
} from '../illustrations'
import { CH10_DATA, CH11_DATA, CH12_DATA, CH13_DATA } from '../data/chaptersCulture'

/* ==========================================================================
   Chapter 10: Regional & social variation
   ========================================================================== */
export function Chapter10Variation({ chapter }) {
  const { ja } = useOhLang()
  const [regionId, setRegionId] = useState('south')
  const region = CH10_DATA.regions.find((r) => r.id === regionId) ?? CH10_DATA.regions[0]

  const sections = [
    { id: 'soda-pop-coke', title: 'One drink, three names across America', jaTitle: '同じ炭酸飲料でも地域で呼び名が変わる' },
    { id: 'dialect-map', title: 'Interactive US dialect map', jaTitle: 'クリックして見るアメリカ6地域の英語マップ' },
    { id: 'aave-social', title: 'Community varieties & AAVE grammar', jaTitle: 'コミュニティの英語とAAVEの精密な文法' },
    { id: 'us-uk', title: 'US vs. UK everyday traps', jaTitle: 'アメリカ英語とイギリス英語の意外な違い' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <div className="oh-hook" id="soda-pop-coke" tabIndex={-1}>
        <span className="oh-hook-kicker">
          {ja ? 'まずは一杯の飲み物から' : 'Regional vocabulary'}
        </span>
        <p className="oh-prose" style={{ marginBottom: 14 }}>
          Walk into a diner in Boston, Chicago, and Atlanta and ask for a fizzy soft drink. The exact same glass has three different everyday names depending on where you grew up:
        </p>
        <div className="oh-table-wrap" style={{ margin: '10px 0 0' }}>
          <table className="oh-table">
            <thead>
              <tr>
                <th>Word</th>
                <th>Where you hear it</th>
              </tr>
            </thead>
            <tbody>
              {CH10_DATA.sodaHook.map((row) => (
                <tr key={row.word}>
                  <td lang="en">{row.word}</td>
                  <td>
                    {row.region}
                    {ja && <span className="oh-ja-gloss">{row.ja}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Section
        id="dialect-map"
        kicker={ja ? '6地域の英語マップ' : 'Dialect map'}
        title="Explore six major American English varieties"
        jaTitle="地図またはボタンを選んで地域ごとの音と言葉を見る"
        wide
      >
        <BilingualProse
          en="Tap any region directly on the map (including General American) or select a tab below to inspect its signature sounds, everyday local words, and a real spoken sentence."
          ja="地図上の地域（ゼネラル・アメリカンを含む全6区分）または下のタブを選ぶと、特徴的な発音・地域語・例文が確認できます。"
        />

        <div className="oh-map-stage">
          <UsDialectMapSvg activeId={regionId} onSelect={setRegionId} />

          <div className="oh-filter-tabs" role="group" aria-label="Select US dialect region" style={{ marginTop: 16 }}>
            {CH10_DATA.regions.map((r) => (
              <button
                key={r.id}
                type="button"
                className="oh-filter-tab"
                aria-pressed={regionId === r.id}
                onClick={() => setRegionId(r.id)}
              >
                {r.name}
              </button>
            ))}
          </div>

          <div className="oh-map-detail">
            <div>
              <h3>{region.name}</h3>
              {ja && <span className="oh-ja-gloss" style={{ marginBottom: 8 }}>{region.jaName}</span>}
              <p className="oh-dict-note" style={{ marginBottom: 10 }}>
                <strong>Area:</strong> {region.states}
              </p>
              <p className="oh-prose" style={{ fontSize: 14.5, marginBottom: 6 }}>
                <strong>Sound cues:</strong> {region.sounds}
              </p>
              {ja && <p className="oh-prose-ja" style={{ marginTop: 0 }}>{region.jaSounds}</p>}
              {region.note && <p className="oh-quiet-note">{region.note}</p>}
            </div>

            <div>
              <span className="oh-sec-kicker" style={{ marginBottom: 8 }}>
                {ja ? '代表的な地域表現' : 'Signature local expressions'}
              </span>
              <div className="oh-map-words">
                {region.words.map((w) => (
                  <span className="oh-map-word" key={w} lang="en">{w}</span>
                ))}
              </div>
              <div style={{ marginTop: 16 }}>
                <EnglishLine text={region.example} ja={region.jaExample} />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section
        id="aave-social"
        kicker={ja ? 'コミュニティの文法体系' : 'Community varieties'}
        title="AAVE is a rule-governed grammar, never 'broken English'"
        jaTitle="AAVE（アフリカ系アメリカ人英語）の精密な文法ルール"
      >
        <BilingualProse
          en="Variation is not only geographic. Communities, generations, and bilingual neighborhoods (such as Chicano English and Spanglish across the Southwest, New York, and Florida) shape modern American English deeply. African American Vernacular English (AAVE) in particular has grammatical distinctions that are even more precise than textbook English."
          ja="英語の多様性は地域だけではありません。世代差やバイリンガル地域、そしてAAVE（アフリカ系アメリカ人英語）には、教科書英語以上に精密な時制やアスペクトの規則があります。"
        />

        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>AAVE feature</th>
                <th>Example</th>
                <th>Exact grammatical meaning</th>
              </tr>
            </thead>
            <tbody>
              {CH10_DATA.aaveFeatures.map((f) => (
                <tr key={f.pattern}>
                  <td>{f.pattern}</td>
                  <td lang="en" style={{ fontWeight: 650, color: '#0f1f38' }}>“{f.example}”</td>
                  <td>
                    {f.meaning}
                    <div className="oh-dict-note" style={{ marginTop: 4 }}>{f.contrast}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="oh-quiet-note">
          <strong>Generational texting shift:</strong> To older speakers, ending a short text with a period (<em>"Okay."</em>) is just polite punctuation. To many younger American speakers, that period can feel slightly cold or annoyed compared to <em>"Okay!"</em> or <em>"Okay"</em>.
        </p>
      </Section>

      <Section
        id="us-uk"
        kicker={ja ? '米英のすれ違い' : 'US vs. UK contrast'}
        title="Quick recognition: American vs. British traps"
        jaTitle="米英で意味が食い違う身近な表現"
      >
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>US English</th>
                <th>UK English</th>
                <th>Why it matters</th>
              </tr>
            </thead>
            <tbody>
              {CH10_DATA.usUkTable.map(([us, uk, why]) => (
                <tr key={us}>
                  <td lang="en">{us}</td>
                  <td lang="en">{uk}</td>
                  <td>{why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </ChapterShell>
  )
}

/* ==========================================================================
   Chapter 11: Language of domains & subcultures (Interactive Domain Decoder)
   ========================================================================== */
export function Chapter11Domains({ chapter }) {
  const { ja } = useOhLang()
  const [domainId, setDomainId] = useState('tech')
  const domain = CH11_DATA.domains.find((d) => d.id === domainId) ?? CH11_DATA.domains[0]

  const sections = [
    { id: 'decoder', title: 'Decode five insider worlds', jaTitle: '5つの専門領域の言葉を平易な英語に翻訳する' },
    { id: 'entering', title: 'How newcomers learn any new domain', jaTitle: '新しい職場や趣味の言葉に慣れるコツ' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="decoder"
        kicker={ja ? '現場の英語デコーダー' : 'Domain decoder'}
        title="Inside language, translated into plain English"
        jaTitle="分野ごとの「中の人の英語」と暗黙のルール"
        wide
      >
        <BilingualProse
          en="General English gets you through the front door, but every workplace, clinic, kitchen, game, and campus builds its own shorthand for speed and belonging. Switch domains below to see an insider sentence decoded alongside its key terms."
          ja="一般英語だけでは、職場・病院・飲食店・ゲーム・大学それぞれの専門的な言い回しに戸惑うことがあります。下のタブを切り替えて見てみましょう。"
        />

        <div className="oh-filter-tabs" role="group" aria-label="Choose a domain" style={{ marginBottom: 8 }}>
          {CH11_DATA.domains.map((d) => (
            <button
              key={d.id}
              type="button"
              className="oh-filter-tab"
              aria-pressed={domainId === d.id}
              onClick={() => setDomainId(d.id)}
            >
              {ja ? d.jaLabel : d.label}
            </button>
          ))}
        </div>

        <div className="oh-xray-scene">
          <span className="oh-xray-setting">
            {ja ? `場面: ${domain.jaLabel}` : `Overheard in ${domain.label}`}
          </span>
          <EnglishLine text={domain.jargonExample} />
          <div className="oh-xray-split">
            <div className="oh-xray-col is-implied">
              <small>{ja ? '平易な英語に直すと' : 'In plain English'}</small>
              <p>{domain.plainEnglish}</p>
            </div>
            <div className="oh-xray-col">
              <small>{ja ? 'その場の暗黙ルール' : 'Unwritten interaction norm'}</small>
              <p>{domain.norm}</p>
              {ja && <span className="oh-ja-gloss">{domain.jaNorm}</span>}
            </div>
          </div>
        </div>

        <div className="oh-table-wrap" style={{ marginTop: 18 }}>
          <table className="oh-table">
            <thead>
              <tr>
                <th>Term</th>
                <th>Plain meaning</th>
                <th>In context</th>
              </tr>
            </thead>
            <tbody>
              {domain.terms.map(([term, meaning, ctx]) => (
                <tr key={term}>
                  <td lang="en">{term}</td>
                  <td>{meaning}</td>
                  <td lang="en">{ctx}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="entering"
        kicker={ja ? '新しい場への入り方' : 'Newcomer strategy'}
        title="Separate vocabulary from unwritten norms"
        jaTitle="単語だけでなく、その場特有のやりとりを観察する"
      >
        <BilingualProse
          en="When you join a new team or hobby, do not wait until you memorize every acronym. Focus on recognizing the ten highest-frequency terms first, ask openly when an unfamiliar acronym blocks action, and watch how insiders give feedback or disagree."
          ja="新しいコミュニティに入ったとき、専門語をすべて覚えてから参加する必要はありません。まずは頻出の10語を聞き取れるようにし、同時に「どう質問し、どう反対意見を言うか」という暗黙の型を観察しましょう。"
        />
      </Section>
    </ChapterShell>
  )
}

/* ==========================================================================
   Chapter 12: How language changes (Semantic Shift Timeline & Diffusion)
   ========================================================================== */
export function Chapter12LanguageChange({ chapter }) {
  const { ja } = useOhLang()
  const sections = [
    { id: 'shifts', title: 'Words that flipped meaning in front of us', jaTitle: '意味が劇的に変わった言葉のタイムライン' },
    { id: 'diffusion', title: 'How a new word takes over a network', jaTitle: '新語が社会に広がるS字カーブ' },
    { id: 'mechanisms', title: 'Four ways English shifts every year', jaTitle: '英語が変化する4つの仕組み' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="shifts"
        kicker={ja ? '意味の変遷' : 'Semantic shift'}
        title="Living words never sit still"
        jaTitle="昔の意味と今の意味：言葉は常に動いている"
      >
        <BilingualProse
          en="Textbooks freeze one snapshot of English, usually ten to twenty years behind real conversation. Watching real words flip or stretch their meaning shows that change is normal biology, not 'the ruin of English.'"
          ja="教科書は過去の断面を切り取ったものです。歴史的な変化から2024〜2025年の最新語まで並べてみると、変化こそが言語の本来の姿だと分かります。"
        />

        <div className="oh-shift-list">
          {CH12_DATA.shifts.map((s) => (
            <article className="oh-shift-row" key={s.word}>
              <div className="oh-en-line">
                <strong className="oh-shift-word" lang="en">{s.word}</strong>
                <SpeakButton text={s.word} />
              </div>
              <div className="oh-shift-stage">
                <small>{s.beforeEra}</small>
                <p>{s.before}</p>
              </div>
              <div className="oh-shift-arrow" aria-hidden="true">→</div>
              <div className="oh-shift-stage is-now">
                <small>{s.nowEra}</small>
                <p>{s.now}</p>
                {ja && <span className="oh-ja-gloss">{s.ja}</span>}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="diffusion"
        kicker={ja ? 'ネットワーク拡散' : 'Network spread'}
        title="How innovations stabilize or vanish"
        jaTitle="イノベーションから定着・衰退まで"
      >
        <figure className="oh-figure">
          <DiffusionCurveSvg />
          <figcaption>
            {ja
              ? 'ほとんどの造語は小さな集団で消えますが、便利な隙間を埋めた語（podcast, selfie, ghost）は臨界点を超えて定着します。'
              : 'Most coinages die quietly inside one small group. Words that name a real new experience cross the tipping point and settle into the dictionary.'}
          </figcaption>
        </figure>
      </Section>

      <Section
        id="mechanisms"
        kicker={ja ? '4種類の変化' : 'Mechanisms of change'}
        title="What to watch as English evolves"
        jaTitle="日常で観察できる4種類の変化"
      >
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Type of change</th>
                <th>Real examples</th>
                <th>What is happening</th>
              </tr>
            </thead>
            <tbody>
              {CH12_DATA.mechanisms.map(([kind, ex, desc]) => (
                <tr key={kind}>
                  <td>{kind}</td>
                  <td lang="en" style={{ color: '#285bcc', fontWeight: 650 }}>{ex}</td>
                  <td>{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </ChapterShell>
  )
}

/* ==========================================================================
   Chapter 13: Voice, gesture & silence (Stress Shifter, Pitch Lab, Proxemics)
   ========================================================================== */
export function Chapter13Nonverbal({ chapter }) {
  const { ja } = useOhLang()
  const [stressIdx, setStressIdx] = useState(4)
  const activeStress = CH13_DATA.stressSentence[stressIdx]

  const sections = [
    { id: 'stress-lab', title: 'One sentence, seven different meanings', jaTitle: '強勢の位置だけで7通りに変わる意味' },
    { id: 'pitch-lab', title: 'Hear how pitch rewrites two words', jaTitle: '声の抑揚カーブで変わるニュアンス' },
    { id: 'space-body', title: 'Personal space, eye contact & silence', jaTitle: 'パーソナルスペース・視線・沈黙の感覚' },
    { id: 'clash', title: 'When words and signals disagree', jaTitle: '言葉と声・表情が矛盾したとき' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="stress-lab"
        kicker={ja ? '文強勢スポットライト' : 'Sentence stress'}
        title="Tap any word to move the stress and flip the meaning"
        jaTitle="どの単語を強く読むか押してみてください"
      >
        <BilingualProse
          en="In English, sentence stress is a spotlight. Keep the exact same seven words, shift vocal emphasis to a different word, and the hidden meaning transforms completely."
          ja="英語では、強く発音する単語（ストレス）を変えるだけで、同じ7語の文が7通りのまったく違う意味になります。"
        />

        <div className="oh-stress-lab">
          <div className="oh-stress-sentence" role="group" aria-label="Choose stressed word">
            {CH13_DATA.stressSentence.map((item, idx) => (
              <button
                key={item.word}
                type="button"
                className="oh-stress-word"
                aria-pressed={stressIdx === idx}
                onClick={() => setStressIdx(idx)}
              >
                {item.word}
              </button>
            ))}
            <SpeakButton text="I didn't say he stole the money." label="Hear full sentence" />
          </div>
          <div className="oh-stress-meaning" role="status">
            <strong>Stressing “{activeStress.word}”:</strong> {activeStress.meaning}
            {ja && <span className="oh-ja-gloss">{activeStress.ja}</span>}
          </div>
        </div>
      </Section>

      <Section
        id="pitch-lab"
        kicker={ja ? 'イントネーション曲線' : 'Pitch contours'}
        title="Pitch and speed can invert a simple 'Sure' or 'Really'"
        jaTitle="「Sure」「Really」の抑揚と速度の違い"
      >
        <div className="oh-pitch-grid">
          {CH13_DATA.pitchCards.map((card) => (
            <article className="oh-pitch-card" key={`${card.phrase}-${card.contour}`}>
              <div className="oh-en-line">
                <strong className="oh-en-quote" lang="en">“{card.phrase}”</strong>
                <SpeakButton text={card.phrase} rate={card.rate} />
              </div>
              <PitchContourSvg contour={card.contour} />
              <p className="oh-dict-meaning" style={{ fontSize: 13.5, marginBottom: 4 }}>
                {ja ? card.jaLabel : card.label}
              </p>
              <p className="oh-dict-note">{card.meaning}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="space-body"
        kicker={ja ? '空間・視線・間' : 'Space & visible cues'}
        title="American personal space, eye contact, and the silence clock"
        jaTitle="アメリカの距離感・アイコンタクト・沈黙"
      >
        <figure className="oh-figure">
          <ProxemicsSvg />
          <figcaption>
            {ja
              ? 'アメリカでは初対面や職場での会話で、腕1本分以上のゆったりした距離を保つのが一般的です。'
              : "In American public and office life, comfortable conversation usually starts around arm's length (1.5 to 4 feet) and widens with strangers."}
          </figcaption>
        </figure>

        <BilingualProse
          en="Three everyday American visible cues to notice: (1) Moderate eye contact (roughly half the time) signals attention and honesty, whereas avoiding eyes entirely can be misread as discomfort. (2) Nodding usually means 'I am following you,' not necessarily 'I agree.' (3) Silence longer than two or three seconds after a question often feels tense in American conversation, so speakers rush to fill it or read it as unspoken hesitation."
          ja="アメリカの日常会話で目立つ3つのサイン：①適度なアイコンタクトは誠実さや関心の印、②うなずきは必ずしも同意ではなく「聞いているよ」の合図、③質問後の2〜3秒以上の沈黙は「迷い・反対」と受け取られやすく、沈黙を埋める傾向があります。"
        />
      </Section>

      <Section
        id="clash"
        kicker={ja ? 'サインの食い違い' : 'Channel mismatch'}
        title="When words say one thing and body language says another"
        jaTitle="言葉と非言語サインが食い違ったとき、聞き手は後者を信じる"
      >
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Spoken words</th>
                <th>Vocal / visible cue</th>
                <th>How listeners read it</th>
              </tr>
            </thead>
            <tbody>
              {CH13_DATA.mismatchTable.map(([words, cue, read]) => (
                <tr key={words}>
                  <td lang="en">{words}</td>
                  <td>{cue}</td>
                  <td>{read}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
    </ChapterShell>
  )
}
