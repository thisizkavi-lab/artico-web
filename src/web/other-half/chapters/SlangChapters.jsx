import { useMemo, useState } from 'react'
import {
  BilingualProse,
  ChapterShell,
  EnglishLine,
  Section,
  SpeakButton,
  useOhLang,
} from '../components'
import { SlangLifecycleSvg } from '../illustrations'
import { CH01_DATA } from '../data/chaptersCore'
import {
  ADULT_CATEGORIES,
  ADULT_SLANG,
  EVERYDAY_SLANG,
  FEATURED_SLANG,
  FUCK_ANATOMY,
  SLANG_CATEGORIES,
} from '../data/slangLexicon'

const INITIAL_LEXICON_CAP = 24

/* ==========================================================================
   Chapter 01: The map of slang
   ========================================================================== */
export function Chapter01SlangMap({ chapter }) {
  const { ja } = useOhLang()
  const sections = [
    { id: 'hook-cool', title: 'How one word travels', jaTitle: '一つの言葉が旅する道' },
    { id: 'origins', title: 'Where American slang begins', jaTitle: 'スラングが生まれる場所' },
    { id: 'eras', title: 'A century of slang', jaTitle: '時代ごとのスラング年表' },
    { id: 'safety', title: 'What is safe to recognize vs. use', jaTitle: '理解と使用の目安' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <div className="oh-hook" id="hook-cool" tabIndex={-1}>
        <span className="oh-hook-kicker">
          {ja ? 'まずは一つの言葉から' : 'One word in motion'}
        </span>
        <EnglishLine
          text="That new jazz record is cool."
          ja="1930年代ハーレムのジャズ用語「cool」は、90年かけて世界中の日常英語になった。"
        />
        <p className="oh-prose" style={{ marginTop: 14, marginBottom: 0 }}>
          In the 1930s, <strong>cool</strong> was insider slang among Black jazz musicians in Harlem, meaning calm under pressure and effortlessly stylish. By the 1950s it crossed into mainstream youth culture; today even a grandparent or a CEO says it without thinking. Meanwhile, newer cousins like <strong>on fleek</strong> peaked in two years and faded almost overnight.
        </p>
        {ja && (
          <p className="oh-prose-ja" style={{ marginTop: 8, marginBottom: 0 }}>
            1930年代、黒人ジャズ音楽家の間で「落ち着いて洗練された」という意味で生まれた「cool」は、いまや世代を問わず使われる標準的な言葉になりました。一方で数年で消えていく流行語もあります。
          </p>
        )}
      </div>

      <Section
        id="lifecycle"
        kicker={ja ? '言葉のライフサイクル' : 'Word lifecycle'}
        title="How words climb into the mainstream"
        jaTitle="スラングが広がり、定着するか消えるまで"
      >
        <BilingualProse
          en="Slang does three social jobs: it marks who belongs to a group, adds vivid emotional punch, and brings humor or play into ordinary talk. Almost every slang word follows the same arc from a tight community out to the wider public."
          ja="スラングには「仲間意識の合図」「感情の勢い」「言葉遊び」という3つの役割があり、たいてい小さなコミュニティからメディアを経て広がります。"
        />
        <figure className="oh-figure">
          <SlangLifecycleSvg />
          <figcaption>
            {ja
              ? '少数のグループで生まれた語が主流に届くと、一般語として定着する（cool, chill）か、古びて消える（groovy, on fleek）のどちらかに分かれます。'
              : 'Once a word reaches the mainstream peak, it splits: a rare few settle into ordinary casual English, while most quietly age out.'}
          </figcaption>
        </figure>
      </Section>

      <Section
        id="origins"
        kicker={ja ? '4つの文化的源泉' : 'Cultural origins'}
        title="Where American slang actually begins"
        jaTitle="アメリカ英語のスラングを生む4つの源泉"
      >
        <div className="oh-dict-featured">
          {CH01_DATA.engines.map((engine) => (
            <div className="oh-dict-entry" key={engine.name}>
              <div className="oh-dict-head">
                <strong style={{ fontSize: 16, color: '#0f1f38', lineHeight: 1.4, display: 'block' }}>
                  {engine.name}
                </strong>
                {ja && <span className="oh-ja-gloss">{engine.jaName}</span>}
              </div>
              <div className="oh-dict-def">
                <p className="oh-prose" style={{ marginBottom: 6 }}>{engine.detail}</p>
                {ja && <p className="oh-prose-ja" style={{ marginTop: 0, marginBottom: 0 }}>{engine.jaDetail}</p>}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="eras"
        kicker={ja ? '時代ごとの変遷' : 'Historical timeline'}
        title="A century of American slang"
        jaTitle="1920年代から2020年代までの変遷"
      >
        <div className="oh-era-timeline">
          {CH01_DATA.eras.map((era) => (
            <div className="oh-era-row" key={era.period}>
              <div>
                <span className="oh-era-period">{era.period}</span>
                <span className="oh-era-driver">{ja ? era.jaDriver : era.driver}</span>
              </div>
              <p className="oh-era-words" lang="en">{era.words}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="safety"
        kicker={ja ? '理解と使用のバランス' : 'Practical calibration'}
        title="Recognition vs. production"
        jaTitle="聞き取るべき語と、自分でも使いやすい語"
      >
        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Examples</th>
                <th>Status</th>
                <th>Learner guidance</th>
              </tr>
            </thead>
            <tbody>
              {CH01_DATA.safetyTable.map(([words, status, guide]) => (
                <tr key={words}>
                  <td lang="en">{words}</td>
                  <td>{status}</td>
                  <td>{guide}</td>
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
   Chapter 02: Slang in everyday use (Modern Living Dictionary + Full Lexicon)
   ========================================================================== */
export function Chapter02EverydaySlang({ chapter }) {
  const { ja } = useOhLang()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [showAll, setShowAll] = useState(false)

  const isSearching = query.trim().length > 0

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return EVERYDAY_SLANG.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return `${item.term} ${item.meaning} ${item.notes}`.toLowerCase().includes(q)
    })
  }, [query, category])

  const visibleRows = isSearching || showAll ? filtered : filtered.slice(0, INITIAL_LEXICON_CAP)

  const sections = [
    { id: 'spotlight', title: '12 words you will hear this week', jaTitle: 'まず押さえたい現代の12語' },
    { id: 'full-lexicon', title: 'Searchable slang dictionary', jaTitle: '検索できるスラング辞典' },
  ]

  return (
    <ChapterShell chapter={chapter} sections={sections}>
      <Section
        id="spotlight"
        kicker={ja ? '頻出の12語' : 'Everyday essentials'}
        title="Twelve words you will hear this week"
        jaTitle="今のアメリカ英語で特によく耳にする12語"
      >
        <BilingualProse
          en="Before browsing the full reference list, get comfortable with these twelve high-frequency terms. Read them like a modern pocket dictionary: headword, real sentence, origin, and social feel."
          ja="網羅リストを見る前に、まずは日常会話やSNS・動画で頻繁に出てくる12語を例文と由来つきで押さえましょう。"
        />

        <div className="oh-dict-featured">
          {FEATURED_SLANG.map((entry) => (
            <article className="oh-dict-entry" key={entry.term}>
              <div className="oh-dict-head">
                <div className="oh-dict-word-row">
                  <strong className="oh-dict-word" lang="en">{entry.term}</strong>
                  <span className="oh-dict-pos">{entry.pos}</span>
                  <SpeakButton text={entry.term} label={`Hear ${entry.term}`} />
                </div>
                <span className="oh-dict-origin">{entry.origin}</span>
              </div>
              <div className="oh-dict-def">
                <p className="oh-dict-meaning">{entry.meaning}</p>
                {ja && <span className="oh-ja-gloss" style={{ marginBottom: 6 }}>{entry.ja}</span>}
                <div className="oh-en-line" style={{ marginBottom: 6 }}>
                  <p className="oh-dict-example" lang="en" style={{ margin: 0 }}>“{entry.example}”</p>
                  <SpeakButton text={entry.example} />
                </div>
                <p className="oh-dict-note">{entry.note}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="full-lexicon"
        kicker={ja ? '検索リファレンス' : 'Searchable reference'}
        title={`Complete slang lexicon (${EVERYDAY_SLANG.length} terms)`}
        jaTitle="全スラング検索リファレンス"
      >
        <BilingualProse
          en="Looking up a word you heard in a podcast, sitcom, or comment thread? Filter by category or type any word or meaning below."
          ja="ポッドキャストやドラマ、コメント欄で気になった言葉を検索・カテゴリ絞り込みできます。"
        />

        <div className="oh-lexicon-controls">
          <label className="oh-search-bar" aria-label="Search the reference">
            <span style={{ color: '#64748b', fontSize: 14 }} aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ja ? 'スラング・意味を検索… (例: cap, vibes, ghost)' : 'Search any slang term, meaning, or origin...'}
            />
            <span className="oh-search-count">{filtered.length}</span>
          </label>

          <div className="oh-filter-tabs" role="group" aria-label="Filter slang category">
            {SLANG_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="oh-filter-tab"
                aria-pressed={category === cat.id}
                onClick={() => {
                  setCategory(cat.id)
                  setShowAll(false)
                }}
              >
                {ja ? cat.ja : cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="oh-lexicon-list">
          {visibleRows.length ? (
            visibleRows.map((item, idx) => (
              <div className="oh-lexicon-row oh-glossary-card" key={`${item.term}-${idx}`}>
                <div className="oh-lexicon-term-wrap">
                  <strong className="oh-lexicon-term" lang="en">{item.term}</strong>
                  <SpeakButton text={item.term.split('/')[0].trim()} />
                </div>
                <div>
                  <p className="oh-dict-meaning" style={{ fontSize: 14.5, marginBottom: item.notes ? 3 : 0 }}>
                    {item.meaning}
                  </p>
                  {item.notes && <p className="oh-dict-note" style={{ fontSize: 13 }}>{item.notes}</p>}
                </div>
              </div>
            ))
          ) : (
            <p className="oh-prose" style={{ padding: '20px 0' }}>
              No matching terms. Try a shorter search or switch to All.
            </p>
          )}
        </div>

        {!isSearching && filtered.length > INITIAL_LEXICON_CAP && (
          <div className="oh-show-all-wrap">
            <span className="oh-dict-note">
              {showAll
                ? ja
                  ? `全 ${filtered.length} 語を表示中`
                  : `Showing all ${filtered.length} terms`
                : ja
                  ? `${filtered.length} 語のうち最初の ${INITIAL_LEXICON_CAP} 語を表示中`
                  : `Showing ${INITIAL_LEXICON_CAP} of ${filtered.length} terms`}
            </span>
            <button
              type="button"
              className="oh-show-all-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? ja
                  ? '表示を折りたたむ'
                  : 'Show fewer terms'
                : ja
                  ? `すべての語を表示 (${filtered.length})`
                  : `Show all terms (${filtered.length})`}
            </button>
          </div>
        )}
      </Section>
    </ChapterShell>
  )
}

/* ==========================================================================
   Chapter 03: Adult & explicit slang (Calm, Clinical Uncensored Lexicon)
   ========================================================================== */
export function Chapter03AdultSlang({ chapter }) {
  const { ja } = useOhLang()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [showAll, setShowAll] = useState(false)

  const isSearching = query.trim().length > 0

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ADULT_SLANG.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return `${item.term} ${item.meaning} ${item.uses} ${item.notes}`.toLowerCase().includes(q)
    })
  }, [query, category])

  const visibleRows = isSearching || showAll ? filtered : filtered.slice(0, INITIAL_LEXICON_CAP)

  const sections = [
    { id: 'anatomy', title: 'Why one vulgar word has six meanings', jaTitle: '同じ俗語が6つの役割を持つ理由' },
    { id: 'adult-lexicon', title: 'Uncensored recognition lexicon', jaTitle: '成人向け・露骨な表現リファレンス' },
  ]

  return (
    <ChapterShell
      chapter={chapter}
      sections={sections}
      recognitionOnly
      advisory={{
        title: 'Adult language · recognition first.',
        jaTitle: '成人向け表現 · 理解のためのリファレンス',
        body: 'This topic documents vulgar, sexual, and explicit expressions that appear routinely in American films, stand-up comedy, hip-hop, and dating culture. Understanding them prevents awkward misunderstandings. You never need to produce them.',
        jaBody: '映画・コメディ・音楽・恋愛会話で実際に使われる直接的な表現を、検閲なしで冷静に整理しています。意味と重みを知っておくためのノートであり、使う必要はありません。',
      }}
    >
      <Section
        id="anatomy"
        kicker={ja ? '文脈で変わる働き' : 'Context over literal words'}
        title='How one word ("fuck") does six different jobs'
        jaTitle="一つの強い言葉が文脈でまったく別の意味になる"
      >
        <BilingualProse
          en="Learners often hear an explicit word in a casual movie and assume the speaker is angry or talking about sex. In real American English, the same root shifts dramatically depending on grammar, tone, and whether it is aimed at a person."
          ja="強いスラングを聞くと「怒っている」「性的な意味だ」と思いがちですが、アメリカ英語では文法・トーン・誰に向いているかで意味が大きく変わります。"
        />

        <div className="oh-table-wrap">
          <table className="oh-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Real example</th>
                <th>What it actually signals</th>
              </tr>
            </thead>
            <tbody>
              {FUCK_ANATOMY.map((row) => (
                <tr key={row.role}>
                  <td>
                    {row.role}
                    {ja && <span className="oh-ja-gloss">{row.jaRole}</span>}
                  </td>
                  <td lang="en">
                    <span className="oh-en-line">
                      <span style={{ fontWeight: 600, color: '#0f1f38' }}>“{row.line}”</span>
                      <SpeakButton text={row.line} />
                    </span>
                  </td>
                  <td>{row.meaning}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="adult-lexicon"
        kicker={ja ? '理解用リファレンス' : 'Recognition reference'}
        title={`Adult & explicit reference (${ADULT_SLANG.length} terms)`}
        jaTitle="検索できる成人向けスラング辞典"
      >
        <div className="oh-lexicon-controls">
          <label className="oh-search-bar" aria-label="Search adult reference">
            <span style={{ color: '#64748b', fontSize: 14 }} aria-hidden="true">⌕</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ja ? '語句・意味を検索…' : 'Search the adult and explicit reference...'}
            />
            <span className="oh-search-count">{filtered.length}</span>
          </label>

          <div className="oh-filter-tabs" role="group" aria-label="Filter adult slang category">
            {ADULT_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="oh-filter-tab"
                aria-pressed={category === cat.id}
                onClick={() => {
                  setCategory(cat.id)
                  setShowAll(false)
                }}
              >
                {ja ? cat.ja : cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="oh-lexicon-list">
          {visibleRows.length ? (
            visibleRows.map((item, idx) => (
              <div className="oh-lexicon-row" key={`${item.term}-${idx}`}>
                <div>
                  <strong className="oh-lexicon-term" lang="en">{item.term}</strong>
                  <div style={{ marginTop: 4 }}>
                    <span className={`oh-weight-dot is-${item.weight.level}`}>
                      {item.weight.label}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="oh-dict-meaning" style={{ fontSize: 14.5, marginBottom: 4 }}>
                    {item.meaning}
                  </p>
                  {item.uses && (
                    <p className="oh-dict-note" style={{ color: '#3b4b61', marginBottom: 3 }}>
                      {item.uses}
                    </p>
                  )}
                  {item.notes && <p className="oh-dict-note">{item.notes}</p>}
                </div>
              </div>
            ))
          ) : (
            <p className="oh-prose" style={{ padding: '20px 0' }}>
              No matching entries in this category.
            </p>
          )}
        </div>

        {!isSearching && filtered.length > INITIAL_LEXICON_CAP && (
          <div className="oh-show-all-wrap">
            <span className="oh-dict-note">
              {showAll
                ? ja
                  ? `全 ${filtered.length} 語を表示中`
                  : `Showing all ${filtered.length} terms`
                : ja
                  ? `${filtered.length} 語のうち最初の ${INITIAL_LEXICON_CAP} 語を表示中`
                  : `Showing ${INITIAL_LEXICON_CAP} of ${filtered.length} terms`}
            </span>
            <button
              type="button"
              className="oh-show-all-btn"
              aria-expanded={showAll}
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? ja
                  ? '表示を折りたたむ'
                  : 'Show fewer terms'
                : ja
                  ? `すべての語を表示 (${filtered.length})`
                  : `Show all terms (${filtered.length})`}
            </button>
          </div>
        )}
      </Section>
    </ChapterShell>
  )
}
