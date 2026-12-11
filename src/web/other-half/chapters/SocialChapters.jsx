import { useMemo, useState } from 'react'
import {
  BilingualProse,
  ChapterShell,
  EnglishLine,
  Section,
  SpeakButton,
  useOhLang,
} from '../components'
import { HumorComicSvg } from '../illustrations'
import { CH07_DATA, CH08_DATA } from '../data/chaptersCore'
import { CH09_DATA } from '../data/chaptersCulture'

function formatSentenceTag(tag) {
  if (!tag) return ''
  return tag.charAt(0).toUpperCase() + tag.slice(1).toLowerCase()
}

/* ==========================================================================
   Chapter 07: Humor, sarcasm & playfulness
   ========================================================================== */
export function Chapter07Humor({ chapter }) {
  const { ja } = useOhLang()
  const sections = [
    { id: 'comic-guide', title: 'Three non-literal moments, illustrated', jaTitle: 'イラストで見る3つの非文字通り表現' },
    { id: 'shapes', title: 'More shapes of playful English', jaTitle: '誇張・控えめ表現・冗談のバリエーション' },
    { id: 'reading-cues', title: 'Five cues that say "do not take this literally"', jaTitle: '文字通りに受け取らないための5つのサイン' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="comic-guide"
        kicker={ja ? '場面で見るギャップ' : 'Visual contrasts'}
        title="When the literal sentence is the exact opposite of the point"
        jaTitle="言葉と状況のギャップから笑いが生まれる"
        wide
      >
        <BilingualProse
          en="American conversation uses humor constantly, even in offices, to soften tension and signal trust. The hardest part for learners is deadpan delivery: saying an absurd or opposite remark with a completely straight face."
          ja="アメリカ英語では、職場でも緊張をほぐすために軽い冗談や自虐がよく使われます。とくに真顔で反対のことを言う「デッドパン（真顔の皮肉）」は見抜くコツが要ります。"
        />

        {CH07_DATA.comics.map((comic) => (
          <article className="oh-comic-strip" key={comic.id}>
            <div className="oh-comic-head">
              <div>
                <h3>{comic.title}</h3>
                {ja && <span className="oh-ja-gloss">{comic.jaTitle}</span>}
              </div>
              <span>{formatSentenceTag(comic.tag)}</span>
            </div>

            <HumorComicSvg id={comic.id} />

            <div style={{ marginTop: 14 }}>
              <EnglishLine text={comic.line} />
            </div>

            <div className="oh-comic-decode">
              <div className="oh-xray-col">
                <small>{ja ? '文字通りの意味' : 'Literal words'}</small>
                <p>{comic.literal}</p>
              </div>
              <div className="oh-xray-col is-implied">
                <small>{ja ? '実際のニュアンス' : 'Real meaning'}</small>
                <p>{comic.actual}</p>
                {ja && <span className="oh-ja-gloss">{comic.jaActual}</span>}
              </div>
            </div>

            <p className="oh-quiet-note" style={{ marginTop: 12 }}>
              <strong>How to spot the cue:</strong> {comic.cues}
            </p>
          </article>
        ))}
      </Section>

      <Section
        id="shapes"
        kicker={ja ? '遊び心のバリエーション' : 'Playful forms'}
        title="Four more everyday humor patterns"
        jaTitle="日常会話で出会う4つの遊び心"
      >
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Form</th>
                <th>Real line</th>
                <th>How it works</th>
              </tr>
            </thead>
            <tbody>
              {CH07_DATA.shapes.map(([form, line, note]) => (
                <tr key={form}>
                  <td>{form}</td>
                  <td lang="en">
                    <span className="oh-en-line">
                      <span>{line}</span>
                      <SpeakButton text={line.replace(/^\([^)]+\)\s*/, '')} />
                    </span>
                  </td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="reading-cues"
        kicker={ja ? '見分け方の目安' : 'Reading the cues'}
        title="Five cues before taking a remark at face value"
        jaTitle="真に受ける前に確認する5つのサイン"
      >
        <BilingualProse
          en="1. Context clash: praising a spilled drink cannot be literal. 2. Pitch: sarcasm often sounds unusually flat or exaggerated. 3. Face: a tiny eyebrow lift, side-glance, or held grin. 4. Relationship: close peers tease far more freely than strangers. 5. Safe entry: if you want to play back, self-deprecation and light exaggeration are always safer than sarcasm."
          ja="①状況との矛盾、②極端に平坦または大げさな抑揚、③眉の動きや目線のサイン、④相手との親しさ、の4つを合わせて判断します。自分から冗談を言うなら、最初は皮肉より自虐や軽い誇張のほうが安全です。"
        />
      </Section>
    </ChapterShell>
  )
}

/* ==========================================================================
   Chapter 08: Taboo language & swearing
   ========================================================================== */
export function Chapter08Taboo({ chapter }) {
  const { ja } = useOhLang()
  const sections = [
    { id: 'four-jobs', title: 'Four totally different jobs for swearing', jaTitle: '同じ強い言葉が果たす4つの役割' },
    { id: 'intensity', title: 'The intensity thermometer', jaTitle: '強さと危険度のグラデーション' },
    { id: 'minced', title: 'Polite substitutes ("minced oaths")', jaTitle: '職場や家族の前で使われるマイルドな言い換え' },
  ]

  return (
    <ChapterShell
      chapter={chapter}
      sections={sections}
      recognitionOnly
      advisory={{
        title: 'Context and direction decide the force.',
        jaTitle: '単語そのものより、場面と「誰に向いているか」で重さが変わる',
        body: 'In American English, swearing is not a single category. A swear word used in amazement at great food carries completely different social weight from the exact same word aimed at a coworker.',
        jaBody: 'アメリカ英語では、美味しい料理に感動したときの強調と、人に向けてぶつける罵倒とでは、同じ語でも社会的な意味がまったく異なります。',
      }}
    >
      <Section
        id="four-jobs"
        kicker={ja ? '働きと向きを見分ける' : 'Function & direction'}
        title="Why listeners separate emphasis from aggression"
        jaTitle="感情の爆発・強調・親近感・攻撃を見分ける"
      >
        <BilingualProse
          en="Taboo status is social, not grammatical. Before reacting to a strong word, check its job and direction: is it aimed at a situation, shared warmly between friends, or aimed directly at a person?"
          ja="強い言葉を聞いたときは、まず「出来事への反応か」「仲間内の親近感か」「特定の人物への攻撃か」を見分けます。"
        />

        <div className="oh-quad-grid">
          {CH08_DATA.fourJobs.map((item) => (
            <article className={`oh-quad-cell${item.danger ? ' is-danger' : ''}`} key={item.job}>
              <span className="oh-quad-tag">{ja ? item.jaJob : item.job}</span>
              <div style={{ marginBottom: 8 }}>
                <EnglishLine text={item.line} />
              </div>
              <p className="oh-dict-note">{item.risk}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="intensity"
        kicker={ja ? '4段階の重さ' : 'Intensity scale'}
        title="Not all taboo words carry equal weight"
        jaTitle="4段階の強度スケール"
        wide
      >
        <div className="oh-thermo">
          {CH08_DATA.intensity.map((step) => (
            <div className={`oh-thermo-step lvl-${step.level}`} key={step.label}>
              <small>Level 0{step.level} · {step.label}</small>
              <strong lang="en">{step.words}</strong>
              <p>{step.note}</p>
            </div>
          ))}
        </div>
        <p className="oh-quiet-note">
          <strong>Four calibration variables:</strong> Setting (office vs. private), Relationship (boss vs. best friend), Audience (children or clients nearby), and Direction (non-directed exclamation vs. aimed at someone).
        </p>
      </Section>

      <Section
        id="minced"
        kicker={ja ? '日常のマイルド表現' : 'Everyday softeners'}
        title="Minced oaths: how Americans swear politely"
        jaTitle="角を取って同じ感情を表す言い換え表現"
      >
        <BilingualProse
          en="Because full profanity is restricted in offices, classrooms, and family dinners, Americans constantly reach for softened 'minced oaths' that carry the rhythm of a swear word without breaking the room."
          ja="職場や教室、子どもの前では、強い語をそのまま言わずに音の似たマイルドな言い換え（minced oaths）を使うのが非常に一般的です。"
        />
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Polite substitute</th>
                <th>Replaces</th>
                <th>Where you hear it</th>
              </tr>
            </thead>
            <tbody>
              {CH08_DATA.mincedOaths.map(([sub, replaces, where]) => (
                <tr key={sub}>
                  <td lang="en">
                    <span className="oh-en-line">
                      <span>{sub}</span>
                      <SpeakButton text={sub.split('/')[0].trim()} />
                    </span>
                  </td>
                  <td>{replaces}</td>
                  <td>{where}</td>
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
   Chapter 09: Cultural references & shared knowledge
   ========================================================================== */
export function Chapter09CulturalRefs({ chapter }) {
  const { ja } = useOhLang()
  const [cat, setCat] = useState('all')

  const visible = useMemo(
    () => (cat === 'all' ? CH09_DATA.references : CH09_DATA.references.filter((r) => r.category === cat)),
    [cat],
  )

  const sections = [
    { id: 'cultural-hook', title: 'Why fluent grammar still hits a wall', jaTitle: '単語が全部わかっても意味がつかめない瞬間' },
    { id: 'ref-deck', title: 'Real American shorthand decoded', jaTitle: '日常会話に飛び交う定番の文化的引用' },
    { id: 'asking-gracefully', title: 'How to handle a missed reference', jaTitle: '知らない引用に出会ったときの自然な聞き方' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <div className="oh-hook" id="cultural-hook" tabIndex={-1}>
        <span className="oh-hook-kicker">
          {ja ? '単語は全部知っているのに' : 'Shared cultural background'}
        </span>
        <EnglishLine
          text="Applying at midnight was a total Hail Mary, and honestly the company felt a little Big Brother anyway."
          ja="すべての単語を辞書で引けても、アメフトの「Hail Mary」や小説『1984』の「Big Brother」を知らないと真意が見えない。"
        />
        <p className="oh-prose" style={{ marginTop: 14, marginBottom: 0 }}>
          A cultural reference compresses an entire story, movie, game rule, or historical event into two words. Speakers assume you share the mental shortcut and move right on.
        </p>
      </div>

      <Section
        id="ref-deck"
        kicker={ja ? '定番リファレンス' : 'Common shorthand'}
        title="Thirteen references Americans drop without explaining"
        jaTitle="説明なしで会話に出てくる13の定番リファレンス"
      >
        <div className="oh-filter-tabs" role="group" aria-label="Filter cultural domain" style={{ marginBottom: 16 }}>
          {CH09_DATA.categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className="oh-filter-tab"
              aria-pressed={cat === item.id}
              onClick={() => setCat(item.id)}
            >
              {ja ? item.ja : item.label}
            </button>
          ))}
        </div>

        <div className="oh-ref-list">
          {visible.map((ref) => (
            <article className="oh-ref-entry" key={ref.phrase}>
              <div className="oh-ref-top">
                <div className="oh-en-line">
                  <strong className="oh-ref-phrase" lang="en">{ref.phrase}</strong>
                  <SpeakButton text={ref.phrase} />
                </div>
                <span className="oh-ref-source">{ref.source}</span>
              </div>
              <p className="oh-ref-example" lang="en">“{ref.example}”</p>
              <p className="oh-ref-bg">{ref.background}</p>
              {ja && <span className="oh-ja-gloss">{ref.ja}</span>}
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="asking-gracefully"
        kicker={ja ? '自然な聞き返し方' : 'Asking naturally'}
        title="Even native speakers miss references every day"
        jaTitle="ネイティブ同士でも世代や趣味で知らない引用は普通にある"
      >
        <BilingualProse
          en="A 22-year-old misses 1980s sitcom lines; a 55-year-old misses TikTok lore. Asking briefly never makes you sound weak, and people usually enjoy explaining the backstory."
          ja="20代は80年代ドラマを知らず、50代は最新のネットミームを知りません。知らない引用に出会ったら、気後れせずさらっと聞いてしまって大丈夫です。"
        />
        <EnglishLine
          text="Wait, I have heard that phrase before, what is it originally from?"
          ja="あ、その表現聞いたことあるんだけど、もともとは何の由来なの？"
        />
      </Section>
    </ChapterShell>
  )
}
