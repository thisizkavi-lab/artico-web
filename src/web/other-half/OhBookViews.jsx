import { useEffect, useMemo, useRef, useState } from 'react'
import { CONVERSATION_PRINCIPLES } from '../ConversationPrinciples'
import { speak, stopSpeech } from '../social-fluency/lib/speech'
import {
  CH01_DATA,
  CH04_DATA,
  CH05_DATA,
  CH06_DATA,
  CH07_DATA,
  CH08_DATA,
} from './data/chaptersCore'
import {
  CH09_DATA,
  CH10_DATA,
  CH11_DATA,
  CH12_DATA,
  CH13_DATA,
} from './data/chaptersCulture'
import {
  OTHER_HALF_PRACTICE,
  OTHER_HALF_SCENES,
} from './data/otherHalfScenesAndPractice'
import {
  ADULT_SLANG,
  EVERYDAY_SLANG,
  FEATURED_SLANG,
  FUCK_ANATOMY,
} from './data/slangLexicon'
import {
  ADULT_PDF_GROUPS,
  CHAPTER_BOOK_META,
  MOVE_CONNECTED_AWARENESS,
  MOVE_MINI_CHATS,
  OH_SIDEBAR_NAV,
  OPENING_MOMENTS_DATA,
  ORIGINAL_REF_LIST,
  ORIGINAL_REF_SECTIONS,
  SLANG_PDF_CATEGORIES,
  cleanBookText,
} from './ohBookData'
import {
  OhAvatar,
  OhDomainIcon,
  OhPatternDiagram,
  OhRefIcon,
  OhSceneArt,
} from './OhBookVisuals'

const STORAGE_KEY = 'artico.other-half.prefs.v2'

function readPrefs() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { visited: [], wordsOpen: false, openDetails: {} }
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { visited: [], wordsOpen: false, openDetails: {} }
    const parsed = JSON.parse(raw)
    return {
      visited: Array.isArray(parsed?.visited) ? parsed.visited : [],
      wordsOpen: Boolean(parsed?.wordsOpen),
      openDetails: parsed?.openDetails && typeof parsed.openDetails === 'object' ? parsed.openDetails : {},
    }
  } catch {
    return { visited: [], wordsOpen: false, openDetails: {} }
  }
}

function writePrefs(updater) {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    const next = updater(readPrefs())
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // ignore storage quota errors
  }
}

function useOhSpeech() {
  const [speakingKey, setSpeakingKey] = useState(null)
  const queueAbortRef = useRef(0)

  useEffect(() => {
    return () => {
      queueAbortRef.current += 1
      stopSpeech()
    }
  }, [])

  const playOne = (key, text) => {
    queueAbortRef.current += 1
    if (speakingKey === key) {
      stopSpeech()
      setSpeakingKey(null)
      return
    }
    setSpeakingKey(key)
    speak(text, {
      rate: 0.96,
      onEnd: () => setSpeakingKey((cur) => (cur === key ? null : cur)),
    })
  }

  const playSequence = (seqKey, items) => {
    const runId = queueAbortRef.current + 1
    queueAbortRef.current = runId
    if (speakingKey === seqKey || (typeof speakingKey === 'string' && speakingKey.startsWith(`${seqKey}:`))) {
      stopSpeech()
      setSpeakingKey(null)
      return
    }
    if (!items.length) return
    const step = (idx) => {
      if (queueAbortRef.current !== runId) return
      if (idx >= items.length) {
        setSpeakingKey(null)
        return
      }
      setSpeakingKey(`${seqKey}:${idx}`)
      speak(items[idx], {
        rate: 0.96,
        onEnd: () => step(idx + 1),
      })
    }
    step(0)
  }

  return { speakingKey, playOne, playSequence }
}

function SpeakerGlyph({ active = false }) {
  return (
    <svg
      viewBox="0 0 18 18"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 7v4h3l4 3V4L6 7H3z" fill={active ? 'currentColor' : 'none'} />
      <path d="M13 6.5a3.5 3.5 0 0 1 0 5" />
      <path d="M15 4.5a6.2 6.2 0 0 1 0 9" />
    </svg>
  )
}

function OhShell({ activeId, currentLabel, children }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [visited, setVisited] = useState(() => readPrefs().visited)

  useEffect(() => {
    if (!activeId) return
    writePrefs((prev) => {
      if (prev.visited.includes(activeId)) return prev
      const next = { ...prev, visited: [...prev.visited, activeId] }
      setVisited(next.visited)
      return next
    })
  }, [activeId])

  useEffect(() => {
    setMobileOpen(false)
  }, [activeId])

  useEffect(() => {
    if (!mobileOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  const renderLinks = (onSelect) => (
    <ul className="ohb-rail-list">
      {OH_SIDEBAR_NAV.map((item) => {
        const isActive = activeId === item.id
        const isVisited = !isActive && visited.includes(item.id)
        return (
          <li key={item.id}>
            <a
              href={item.href}
              className={`ohb-rail-link${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={onSelect}
            >
              <span className="ohb-rail-marker" aria-hidden="true">
                {item.kind === 'intro' ? item.marker : item.num}
              </span>
              <span className="ohb-rail-label">{item.title}</span>
              {isVisited && <span className="ohb-rail-dot" aria-hidden="true" />}
            </a>
          </li>
        )
      })}
    </ul>
  )

  return (
    <div className="ohb-workspace">
      <aside className="ohb-rail" aria-label="The other half of English topics">
        <a className="ohb-rail-title" href="#/other-half">
          The other half of English
        </a>
        <nav className="ohb-rail-nav" aria-label="Course sections">
          {renderLinks()}
        </nav>
        <div className="ohb-rail-foot">
          <span>General American English</span>
          <a
            className={`ohb-rail-archive${activeId === 'reference' ? ' is-active' : ''}`}
            href="#/other-half?view=reference"
          >
            Full source notes
          </a>
        </div>
      </aside>

      <div className="ohb-canvas">
        <div className="ohb-mobile-bar">
          <button
            type="button"
            className="ohb-mobile-toggle"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span className="ohb-mobile-toggle-title">
              <strong>The other half of English</strong>
              {currentLabel ? <span>{currentLabel}</span> : null}
            </span>
            <span className="ohb-mobile-toggle-action">
              {mobileOpen ? 'Close ▴' : 'Topics ▾'}
            </span>
          </button>
          {mobileOpen && (
            <nav className="ohb-mobile-drawer" aria-label="Topic menu">
              {renderLinks(() => setMobileOpen(false))}
              <div className="ohb-mobile-drawer-foot">
                <span>General American English</span>
                <a href="#/other-half?view=reference" onClick={() => setMobileOpen(false)}>
                  Full source notes
                </a>
              </div>
            </nav>
          )}
        </div>

        <div className="ohb-canvas-inner">{children}</div>
      </div>
    </div>
  )
}

function ChatThread({
  turns,
  compact = false,
  speakingKey = null,
  onSpeakTurn,
  keyPrefix = 'chat',
}) {
  return (
    <div className={`ohb-chat-box${compact ? ' is-compact' : ''}`}>
      {turns.map((turn, idx) => {
        const lineKey = `${keyPrefix}-${idx}`
        const isSpeaking = speakingKey === lineKey || speakingKey === `${keyPrefix}-seq:${idx}`
        const speakText = turn.spokenText || String(turn.line || '').replace(/^[“"]|[”"]$/g, '')
        return (
          <div
            key={idx}
            className={`ohb-chat-row${turn.side === 'right' ? ' is-right' : ''}${isSpeaking ? ' is-speaking' : ''}`}
          >
            <OhAvatar who={turn.avatar || turn.who} size={compact ? 32 : 36} />
            <div className="ohb-bubble">
              <div className="ohb-bubble-head">
                <span className="ohb-bubble-speaker">{turn.who}</span>
                {onSpeakTurn && (
                  <button
                    type="button"
                    className={`ohb-audio-btn${isSpeaking ? ' is-active' : ''}`}
                    onClick={() => onSpeakTurn(lineKey, speakText)}
                    aria-label={isSpeaking ? `Stop audio for ${turn.who}` : `Listen to ${turn.who}`}
                  >
                    <SpeakerGlyph active={isSpeaking} />
                  </button>
                )}
              </div>
              <p>{turn.line}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function InlineSlangLookup({ embedded = false }) {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()

  const grouped = useMemo(() => {
    return SLANG_PDF_CATEGORIES.map((cat) => {
      const items = EVERYDAY_SLANG.filter((e) => {
        if (e.category !== cat.id) return false
        if (!needle) return true
        return (
          e.term.toLowerCase().includes(needle) ||
          (e.meaning || '').toLowerCase().includes(needle) ||
          (e.notes || '').toLowerCase().includes(needle)
        )
      })
      return { ...cat, items }
    }).filter((g) => g.items.length > 0)
  }, [needle])

  return (
    <div className={embedded ? 'ohb-embedded-dict' : ''}>
      {embedded && (
        <div className="ohb-embedded-dict-head">
          <h3>All everyday slang</h3>
          <p className="ohb-muted-sm">
            Optional lookup · {EVERYDAY_SLANG.length} listed entries, including repeated meanings.
          </p>
        </div>
      )}
      <div className="ohb-search-row">
        <input
          type="search"
          className="ohb-search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a word..."
          aria-label="Filter everyday slang dictionary"
        />
        {needle && (
          <button
            type="button"
            className="ohb-search-clear"
            onClick={() => setQuery('')}
          >
            Clear
          </button>
        )}
      </div>

      {grouped.map((group) => (
        <section key={group.id} className="ohb-dict-section">
          <h4>{group.title}</h4>
          <div className="ohb-dict-grid">
            {group.items.map((item, idx) => (
              <div key={`${item.term}-${idx}`} className="ohb-dict-entry">
                <strong>{cleanBookText(item.term)}</strong>
                <span>
                  {cleanBookText(item.meaning)}
                  {item.notes ? ` (${cleanBookText(item.notes)})` : ''}
                </span>
              </div>
            ))}
          </div>
        </section>
      ))}
      {grouped.length === 0 && (
        <p className="ohb-muted-sm">No matching terms found for “{query}”.</p>
      )}
    </div>
  )
}

function InlineAdultLookup({ embedded = false }) {
  const [query, setQuery] = useState('')
  const needle = query.trim().toLowerCase()

  const grouped = useMemo(() => {
    return ADULT_PDF_GROUPS.map((grp) => {
      const items = ADULT_SLANG.filter((e) => {
        if ((e.weight?.level || 'mild') !== grp.level) return false
        if (!needle) return true
        return (
          e.term.toLowerCase().includes(needle) ||
          (e.meaning || '').toLowerCase().includes(needle) ||
          (e.uses || '').toLowerCase().includes(needle) ||
          (e.notes || '').toLowerCase().includes(needle)
        )
      })
      return { ...grp, items }
    }).filter((g) => g.items.length > 0)
  }, [needle])

  return (
    <div className={embedded ? 'ohb-embedded-dict' : ''}>
      {embedded && (
        <div className="ohb-embedded-dict-head">
          <h3>Adult-language dictionary</h3>
          <p className="ohb-muted-sm">
            Optional lookup · {ADULT_SLANG.length} listed entries, including repeated meanings.
          </p>
        </div>
      )}
      <div className="ohb-search-row">
        <input
          type="search"
          className="ohb-search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Find a word..."
          aria-label="Filter adult-language reference"
        />
        {needle && (
          <button
            type="button"
            className="ohb-search-clear"
            onClick={() => setQuery('')}
          >
            Clear
          </button>
        )}
      </div>

      {grouped.map((group) => (
        <section key={group.level} className="ohb-dict-section">
          <h4>{group.title}</h4>
          <div className="ohb-dict-grid">
            {group.items.map((item, idx) => {
              const details = [cleanBookText(item.meaning)]
              if (item.uses) details.push(`Uses: ${cleanBookText(item.uses)}`)
              if (item.notes) details.push(`Note: ${cleanBookText(item.notes)}`)
              return (
                <div key={`${item.term}-${idx}`} className="ohb-dict-entry">
                  <strong>{cleanBookText(item.term)}</strong>
                  <span>{details.filter(Boolean).join(' | ')}</span>
                </div>
              )
            })}
          </div>
        </section>
      ))}
      {grouped.length === 0 && (
        <p className="ohb-muted-sm">No matching terms found for “{query}”.</p>
      )}
    </div>
  )
}

function MoreExpressionsBlock({ phrases, speech, prefix }) {
  if (!phrases?.length) return null
  return (
    <section className="ohb-detail-sec">
      <h3>More expressions</h3>
      <div className="ohb-expr-grid">
        {phrases.map((item) => {
          const key = `${prefix}-expr-${item.id}`
          const active = speech.speakingKey === key
          return (
            <button
              key={item.id}
              type="button"
              className={`ohb-expr-item${active ? ' is-speaking' : ''}`}
              onClick={() => speech.playOne(key, item.en)}
            >
              <span>“{item.en}”</span>
              <SpeakerGlyph active={active} />
            </button>
          )
        })}
      </div>
    </section>
  )
}

/* ==========================================================================
   PAGE 01: Start Here & Choose What to Learn
   ========================================================================== */
export function OhStartHereView({ focusIntro = false }) {
  const [aboutOpen, setAboutOpen] = useState(Boolean(focusIntro))
  const speech = useOhSpeech()
  const lessonItems = OH_SIDEBAR_NAV.filter((item) => item.kind === 'lesson')

  useEffect(() => {
    if (focusIntro) setAboutOpen(true)
  }, [focusIntro])

  return (
    <OhShell activeId="start" currentLabel="Start here">
      <section className="ohb-start-hero" aria-labelledby="ohb-start-h1">
        <div className="ohb-start-hero-copy">
          <span className="ohb-kicker">REAL-WORLD ENGLISH</span>
          <h1 id="ohb-start-h1">
            The other half
            <br />
            of English<span className="ohb-dot">.</span>
          </h1>
          <p className="ohb-start-sub">
            Understand the words. Read the room.
            <br />
            Find your own voice.
          </p>
          <a className="ohb-primary-btn" href="#/other-half?view=unspoken">
            Start learning <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="ohb-start-hero-art">
          <div className="ohb-scene-frame">
            <OhSceneArt scene="start" />
          </div>
          <div className="ohb-hero-bubbles">
            <button
              type="button"
              className={`ohb-hero-bubble is-left${speech.speakingKey === 'hero-1' ? ' is-speaking' : ''}`}
              onClick={() => speech.playOne('hero-1', 'Is it just me, or is it freezing in here?')}
            >
              <span>“Is it just me, or is it freezing in here?”</span>
              <SpeakerGlyph active={speech.speakingKey === 'hero-1'} />
            </button>
            <button
              type="button"
              className={`ohb-hero-bubble is-right${speech.speakingKey === 'hero-2' ? ' is-speaking' : ''}`}
              onClick={() => speech.playOne('hero-2', 'Want me to close the window?')}
            >
              <span>“Want me to close the window?”</span>
              <SpeakerGlyph active={speech.speakingKey === 'hero-2'} />
            </button>
          </div>
        </div>
      </section>

      <hr className="ohb-rule" />

      <section id="course-map" className="ohb-choose-sec" aria-labelledby="ohb-choose-h">
        <h2 id="ohb-choose-h">Choose what to learn</h2>
        <nav className="ohb-topic-grid" aria-label="Choose a topic">
          {lessonItems.map((item) => (
            <a key={item.id} className="ohb-topic-row" href={item.href}>
              <span className="ohb-topic-num">{item.num}</span>
              <span className="ohb-topic-copy">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </span>
              <span className="ohb-topic-chev" aria-hidden="true">›</span>
            </a>
          ))}
        </nav>

        <p className="ohb-start-footnote">
          Understand slang, humor, tone and culture without needing to imitate every expression.
        </p>

        <div id="deeper-reading" className="ohb-start-meta-links">
          <button
            type="button"
            className="ohb-quiet-link-btn"
            aria-expanded={aboutOpen}
            onClick={() => setAboutOpen((v) => !v)}
          >
            About this guide {aboutOpen ? '−' : '+'}
          </button>
          <span aria-hidden="true">·</span>
          <a className="ohb-quiet-link" href="#/other-half/introduction">
            Introduction
          </a>
          <span aria-hidden="true">·</span>
          <a className="ohb-quiet-link" href="#/lesson/146/study">
            Lesson 146 · Vocabulary
          </a>
          <span aria-hidden="true">·</span>
          <a className="ohb-quiet-link" href="#/other-half?view=reference">
            Full source notes
          </a>
        </div>

        {aboutOpen && (
          <div className="ohb-about-panel">
            <h3>Recognition, not imitation.</h3>
            <p>
              Grammar and vocabulary are only one half of English. The other half lives in timing, tone, subtext, culture, and real-world speech.
            </p>
            <p>
              This guide explores General American English as people actually speak it. Its goal is recognition and confidence, never forcing you to copy slang, profanity, or regional quirks that do not fit your own voice.
            </p>
            <ol className="ohb-about-list">
              <li><strong>Notice the cue:</strong> Spot the word, phrase, or vocal shift that caught your ear.</li>
              <li><strong>Read the room:</strong> Check who is speaking, to whom, and how close they are.</li>
              <li><strong>Decode the intent:</strong> See what the expression is doing beyond its dictionary words.</li>
              <li><strong>Choose your voice:</strong> Adopt warm everyday phrases you like and leave high-risk slang for recognition only.</li>
            </ol>
          </div>
        )}
      </section>
    </OhShell>
  )
}

/* ==========================================================================
   PAGE 02: What they say. What they mean.
   ========================================================================== */
export function OhFoundation01View() {
  const speech = useOhSpeech()

  return (
    <OhShell activeId="start" currentLabel="What they say. What they mean.">
      <header className="ohb-lesson-head">
        <span className="ohb-badge-sq" aria-hidden="true">↳</span>
        <div>
          <h1>What they say. What they mean.</h1>
          <p className="ohb-lesson-sub">The words are only part of the message.</p>
        </div>
      </header>

      <div className="ohb-moments-grid">
        {OPENING_MOMENTS_DATA.map((m) => {
          const speakKey = `moment-${m.num}`
          const isSpeaking = speech.speakingKey === speakKey
          const naturalClean = m.natural.replace(/^["“]|["”]$/g, '')
          return (
            <article key={m.num} className="ohb-moment-card">
              <div className="ohb-moment-banner">
                <OhSceneArt scene={m.scene} />
              </div>
              <h2>{m.title}</h2>
              <div className="ohb-compare-pair">
                <div className="ohb-compare-box is-literal">
                  <span className="ohb-compare-label">Textbook literal</span>
                  <p>{m.literal}</p>
                </div>
                <div className="ohb-compare-box is-natural">
                  <div className="ohb-compare-head">
                    <span className="ohb-compare-label">Natural American</span>
                    <button
                      type="button"
                      className={`ohb-audio-btn${isSpeaking ? ' is-active' : ''}`}
                      onClick={() => speech.playOne(speakKey, naturalClean)}
                      aria-label={`Listen to natural American phrase for moment ${m.num}`}
                    >
                      <SpeakerGlyph active={isSpeaking} />
                    </button>
                  </div>
                  <p>{m.natural}</p>
                </div>
              </div>
              <p className="ohb-moment-why">{m.why}</p>
              <p className="ohb-moment-how">{m.how}</p>
            </article>
          )
        })}
      </div>

      <footer className="ohb-bottom-bar">
        <span className="ohb-bottom-note">
          A clue is not proof. If the meaning matters, ask.
        </span>
        <a className="ohb-next-link" href="#/other-half?view=habits">
          Conversations <span aria-hidden="true">→</span>
        </a>
      </footer>
    </OhShell>
  )
}

/* ==========================================================================
   PAGES 03-04: How conversations move
   ========================================================================== */
export function OhFoundation02View() {
  const speech = useOhSpeech()

  return (
    <OhShell activeId="habits" currentLabel="How conversations move">
      <header className="ohb-lesson-head">
        <span className="ohb-badge-sq" aria-hidden="true">↳</span>
        <div>
          <h1>How conversations move</h1>
          <p className="ohb-lesson-sub">Start, listen, share and leave naturally.</p>
        </div>
      </header>

      <div className="ohb-moves-grid">
        {CONVERSATION_PRINCIPLES.map((item) => {
          const miniChat = MOVE_MINI_CHATS[item.number] || []
          const connected = MOVE_CONNECTED_AWARENESS[item.number]
          const moveNum = Number(item.number)
          return (
            <article key={item.id} id={`move-${item.number}`} className="oh-habit-card">
              <h2 className="ohb-move-heading">
                <span className="ohb-move-num">{moveNum}</span>
                <span>{item.title.en}</span>
              </h2>

              {miniChat.length > 0 && (
                <ChatThread
                  compact
                  turns={miniChat.map((t) => ({
                    ...t,
                    who: t.who.charAt(0) + t.who.slice(1).toLowerCase(),
                  }))}
                  speakingKey={speech.speakingKey}
                  onSpeakTurn={speech.playOne}
                  keyPrefix={`move-${item.number}`}
                />
              )}

              <div className="ohb-leftbar-note">
                <strong>Rule:</strong> {item.rule.en}
              </div>

              <p className="ohb-move-body">{item.body.en}</p>

              <div className="ohb-reallife">
                <span className="ohb-reallife-title">In real life:</span>
                {item.examples.map((ex, i) => (
                  <div key={i}>
                    <p className="ohb-reallife-line">
                      {ex.speaker}: “{ex.en}”
                    </p>
                    {ex.note?.en && (
                      <p className="ohb-reallife-note">({ex.note.en})</p>
                    )}
                  </div>
                ))}
              </div>

              <div className="ohb-leftbar-note is-keep">
                <div>
                  <strong>Keep in mind:</strong> {item.tip.en}
                </div>
                {connected && (
                  <div className="ohb-connected-note">
                    <strong>Connected awareness:</strong> {connected}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>

      <footer className="ohb-bottom-bar">
        <a className="ohb-quiet-link" href="#/lesson/146/study">
          ← Lesson 146 · Vocabulary
        </a>
        <a className="ohb-next-link" href="#/other-half/01">
          Start Topic 1 <span aria-hidden="true">→</span>
        </a>
      </footer>
    </OhShell>
  )
}

/* ==========================================================================
   Inline Expanded Detail Content (Pages 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30)
   ========================================================================== */
function ChapterInlineDetail({ ch, meta, phrases, speech, onCollapse, onBackToTop }) {
  const renderBody = () => {
    switch (ch) {
      case 1:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>What to notice</h3>
              <p><strong>One word in motion:</strong> “That new jazz record is cool.”</p>
              <p>
                In the 1930s, “cool” was insider slang among Black jazz musicians in Harlem, meaning calm under pressure and effortlessly stylish. By the 1950s it crossed into mainstream youth culture; today even a grandparent or a CEO says it without thinking. Meanwhile, newer cousins like “on fleek” peaked in two years and faded almost overnight.
              </p>
              <p>
                Slang does three social jobs: it marks who belongs to a group, adds vivid emotional punch, and brings humor or play into ordinary talk. Almost every slang word follows the same arc from a tight community out to the wider public.
              </p>
            </section>

            <section className="ohb-detail-sec">
              <h3>Where slang starts</h3>
              <div className="ohb-line-list">
                {CH01_DATA.engines.map((e) => (
                  <p key={e.name} className="ohb-line-row">
                    <strong>{e.name}:</strong> {e.detail}
                  </p>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Slang through the decades</h3>
              <div className="ohb-decade-list">
                {CH01_DATA.eras.map((era) => (
                  <div key={era.period} className="ohb-decade-row">
                    <strong>{era.period} ({era.driver}):</strong> {era.words}
                  </div>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>What to use, what to recognize</h3>
              <div className="ohb-line-list">
                {CH01_DATA.safetyTable.map(([words, tier, note]) => (
                  <p key={words} className="ohb-line-row">
                    • <strong>{words}</strong> | {tier} | {note}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch01" />
          </>
        )

      case 2:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>12 useful words</h3>
              <div className="ohb-soft-card-grid">
                {FEATURED_SLANG.map((w) => (
                  <article key={w.term} className="ohb-soft-card">
                    <h4>
                      {w.term} ({w.pos}) - Origin: {w.origin}
                    </h4>
                    <p><strong>Meaning:</strong> {w.meaning}</p>
                    <p><strong>Example:</strong> “{w.example}”</p>
                    <p><strong>Note:</strong> {w.note}</p>
                  </article>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch02" />

            <InlineSlangLookup embedded />
          </>
        )

      case 3:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>What to notice</h3>
              <div className="ohb-soft-card">
                <p><strong>Adult language - recognition first.</strong></p>
                <p>
                  This section documents vulgar, sexual, and explicit expressions that appear routinely in American films, stand-up comedy, hip-hop, and dating culture. Understanding them prevents awkward misunderstandings. You never need to produce them.
                </p>
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Six uses of one word</h3>
              <div className="ohb-line-list">
                {FUCK_ANATOMY.map((item) => (
                  <p key={item.role} className="ohb-line-row">
                    <strong>{item.role}:</strong> “{item.line}” → {item.meaning}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch03" />

            <InlineAdultLookup embedded />
          </>
        )

      case 4:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>What to notice</h3>
              <p>
                Formality is never just “polite vs. rude.” Speakers constantly read three dials together: Power (status difference), Distance (how well you know each other), and Solidarity (shared team, background, or warmth).
              </p>
            </section>

            <section className="ohb-detail-sec">
              <h3>Same message, five levels</h3>
              {CH04_DATA.scenarios.map((sc) => (
                <div key={sc.id} className="ohb-scenario-block">
                  <h4>Scenario: {sc.label}</h4>
                  <div className="ohb-level-table">
                    {sc.levels.map((lv) => (
                      <div key={lv.name} className="ohb-level-row">
                        <div className="ohb-level-who">
                          [{lv.name}] ({lv.who})
                        </div>
                        <div className="ohb-level-quote">“{lv.line}”</div>
                        <div className="ohb-level-shifts">
                          <strong>Shifts:</strong> {lv.shifts.join('; ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </section>

            <section className="ohb-detail-sec">
              <h3>Formal and everyday words</h3>
              <div className="ohb-line-list">
                {CH04_DATA.wordPairs.map(([formal, casual, gloss]) => (
                  <p key={formal} className="ohb-line-row">
                    <strong>{formal}</strong> → {casual} ({gloss})
                  </p>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>When Register Misses the Room</h3>
              <div className="ohb-line-list">
                {CH04_DATA.misfires.map((m) => (
                  <p key={m.label} className="ohb-line-row">
                    <strong>{m.label}:</strong> “{m.line}” → {m.effect}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <div>
                <strong>Calibration rule of thumb:</strong> Mirror the other person. If a senior colleague signs off with first names and contractions, you can safely relax one notch; if they stay formal, stay formal too.
              </div>
              <div style={{ marginTop: 6 }}>
                <strong>Key takeaway:</strong> {meta.takeaway}
              </div>
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch04" />
          </>
        )

      case 5:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>Five situations</h3>
              <div className="ohb-soft-card-grid">
                {CH05_DATA.scenes.map((s) => (
                  <article key={s.setting} className="ohb-soft-card">
                    <h4>Setting: {s.setting} ({s.concept})</h4>
                    <p><strong>Spoken:</strong> “{s.line}”</p>
                    <p><strong>Literal:</strong> {s.literal}</p>
                    <p><strong>Implied:</strong> {s.implied}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Six ways to say more with less</h3>
              <div className="ohb-line-list">
                {CH05_DATA.patterns.map(([name, ex, note]) => (
                  <p key={name} className="ohb-line-row">
                    <strong>{name}:</strong> “{ex}” → {note}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <div>
                <strong>American directness paradox:</strong> American English is often more direct than Japanese on opinions or facts, yet surprisingly indirect on social invitations (“Let’s hang out sometime!”) and soft refusals (“I’ll think about it”).
              </div>
              <div style={{ marginTop: 6 }}>
                <strong>Key takeaway:</strong> {meta.takeaway}
              </div>
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch05" />
          </>
        )

      case 6:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>Written English vs. Live Spoken Exchange</h3>
              <div className="ohb-soft-card" style={{ marginBottom: 12 }}>
                <p><strong>Written paragraph:</strong></p>
                <p>“{CH06_DATA.writtenVersion}”</p>
              </div>
              <div className="ohb-soft-card">
                <p><strong>Live spoken exchange:</strong></p>
                {CH06_DATA.spokenTurns.map((turn, tIdx) => (
                  <div key={tIdx} className="ohb-spoken-turn">
                    <p>
                      <strong>{turn.speaker}:</strong> “{turn.segments.map((seg) => seg.text).join('')}”
                    </p>
                    {turn.segments
                      .filter((seg) => seg.note)
                      .map((seg, sIdx) => (
                        <p key={sIdx} className="ohb-spoken-seg">
                          [{seg.text}] {seg.note}
                        </p>
                      ))}
                  </div>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Small words that guide a conversation</h3>
              <div className="ohb-line-list">
                {CH06_DATA.markersTable.map(([marker, fn, ex]) => (
                  <p key={marker} className="ohb-line-row">
                    <strong>{marker}:</strong> {fn} (“{ex}”)
                  </p>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Patterns in real speech</h3>
              <div className="ohb-line-list">
                {CH06_DATA.grammarPatterns.map(([name, ex, note]) => (
                  <p key={name} className="ohb-line-row">
                    <strong>{name}:</strong> “{ex}” → {note}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <div>
                <strong>Listening tip (Backchannels):</strong> In American English, quiet signals like “uh-huh,” “mm-hmm,” “yeah,” and “right” mean “keep going, I am following you,” not “I want to interrupt.”
              </div>
              <div style={{ marginTop: 6 }}>
                <strong>Key takeaway:</strong> {meta.takeaway}
              </div>
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch06" />
          </>
        )

      case 7:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>Three Non-Literal Moments</h3>
              <div className="ohb-soft-card-grid">
                {CH07_DATA.comics.map((c) => (
                  <article key={c.id} className="ohb-soft-card">
                    <h4>{c.title} ({c.tag})</h4>
                    <p><strong>Line:</strong> “{c.line}”</p>
                    <p><strong>Literal:</strong> {c.literal}</p>
                    <p><strong>Actual:</strong> {c.actual}</p>
                    <p><strong>Cues:</strong> {c.cues}</p>
                  </article>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Four More Everyday Humor Patterns</h3>
              <div className="ohb-line-list">
                {CH07_DATA.shapes.map(([name, ex, note]) => (
                  <p key={name} className="ohb-line-row">
                    <strong>{name}:</strong> {ex} → {note}
                  </p>
                ))}
              </div>
              <p className="ohb-cues-lead">Five cues before taking a remark at face value:</p>
              <ol className="ohb-numbered-list">
                <li>Context clash: praising a spilled drink cannot be literal.</li>
                <li>Pitch: sarcasm often sounds unusually flat or exaggerated.</li>
                <li>Face: a tiny eyebrow lift, side-glance, or held grin.</li>
                <li>Relationship: close peers tease far more freely than strangers.</li>
                <li>Safe entry: self-deprecation and light exaggeration are always safer than sarcasm.</li>
              </ol>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch07" />
          </>
        )

      case 8:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>Four Different Jobs for Swearing</h3>
              <div className="ohb-line-list">
                {CH08_DATA.fourJobs.map((j) => (
                  <p key={j.job} className="ohb-line-row">
                    <strong>{j.job}:</strong> “{j.line}” → {j.risk}
                  </p>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>How strong is it?</h3>
              <div className="ohb-line-list">
                {CH08_DATA.intensity.map((lv) => (
                  <p key={lv.level} className="ohb-line-row">
                    <strong>Level {lv.level} ({lv.label}):</strong> {lv.words} - {lv.note}
                  </p>
                ))}
              </div>
              <p className="ohb-cues-lead">
                Four calibration variables: Setting (office vs. private), Relationship (boss vs. best friend), Audience (children or clients nearby), and Direction (non-directed exclamation vs. aimed at someone).
              </p>
            </section>

            <section className="ohb-detail-sec">
              <h3>Milder alternatives</h3>
              <div className="ohb-line-list">
                {CH08_DATA.mincedOaths.map(([phrase, replaces, note]) => (
                  <p key={phrase} className="ohb-line-row">
                    • <strong>{phrase}</strong> (replaces {replaces}) - {note}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch08" />
          </>
        )

      case 9:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>What to notice</h3>
              <p>
                <strong>Example:</strong> “Applying at midnight was a total Hail Mary, and honestly the company felt a little Big Brother anyway.”
              </p>
              <p>
                A cultural reference compresses an entire story, movie, game rule, or historical event into two words.
              </p>
            </section>

            <section className="ohb-detail-sec">
              <h3>13 references worth knowing</h3>
              <div className="ohb-soft-card-grid">
                {CH09_DATA.references.map((ref, idx) => (
                  <article key={ref.phrase} className="ohb-soft-card">
                    <div className="ohb-ref-card-head">
                      <OhRefIcon index={idx} />
                      <h4>{ref.phrase} ({ref.source})</h4>
                    </div>
                    <p><strong>Example:</strong> “{ref.example}”</p>
                    <p><strong>Background:</strong> {ref.background}</p>
                  </article>
                ))}
              </div>
              <p className="ohb-cues-lead">
                <strong>Asking naturally:</strong> “Wait, I have heard that phrase before, what is it originally from?”
              </p>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch09" />
          </>
        )

      case 10:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>Soda, Pop, or Coke</h3>
              <div className="ohb-line-list">
                {CH10_DATA.sodaHook.map((s) => (
                  <p key={s.word} className="ohb-line-row">
                    <strong>{s.word}:</strong> {s.region}
                  </p>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Six broad varieties</h3>
              <div className="ohb-soft-card-grid">
                {CH10_DATA.regions.map((r) => (
                  <article key={r.id} className="ohb-soft-card">
                    <h4>{r.name} ({r.states})</h4>
                    <p><strong>Sounds:</strong> {r.sounds}</p>
                    <p><strong>Words:</strong> {r.words.join(', ')}</p>
                    <p><strong>Sample:</strong> “{r.example}”</p>
                    {r.note && <p><strong>Note:</strong> {r.note}</p>}
                  </article>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>AAVE has its own grammar</h3>
              <div className="ohb-line-list">
                {CH10_DATA.aaveFeatures.map((f) => (
                  <p key={f.pattern} className="ohb-line-row">
                    <strong>{f.pattern}:</strong> “{f.example}” → {f.meaning} ({f.contrast})
                  </p>
                ))}
              </div>
              <p className="ohb-cues-lead">
                Generational texting shift: To older speakers, ending a short text with a period (“Okay.”) is just polite punctuation. To many younger American speakers, that period can feel slightly cold or annoyed compared to “Okay!” or “Okay”.
              </p>
            </section>

            <section className="ohb-detail-sec">
              <h3>US vs. UK Everyday Traps</h3>
              <div className="ohb-line-list">
                {CH10_DATA.usUkTable.map(([us, uk, note]) => (
                  <p key={us} className="ohb-line-row">
                    <strong>US:</strong> {us} | <strong>UK:</strong> {uk} ({note})
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch10" />
          </>
        )

      case 11:
        return (
          <>
            {CH11_DATA.domains.map((dom) => (
              <section key={dom.id} className="ohb-detail-sec">
                <h3>{dom.label}</h3>
                <div className="ohb-soft-card">
                  <div style={{ marginBottom: 10 }}>
                    <OhDomainIcon id={dom.id} />
                  </div>
                  <p><strong>Overheard:</strong> “{dom.jargonExample}”</p>
                  <p><strong>Plain English:</strong> “{dom.plainEnglish}”</p>
                  <p>
                    <strong>{dom.norm.split(':')[0]}:</strong>
                    {dom.norm.slice(dom.norm.indexOf(':') + 1)}
                  </p>
                  <p className="ohb-domain-terms-head"><strong>Key terms:</strong></p>
                  <div className="ohb-line-list">
                    {dom.terms.map(([term, def, ex]) => (
                      <p key={term} className="ohb-line-row">
                        <strong>{term}:</strong> {def} ({ex})
                      </p>
                    ))}
                  </div>
                </div>
              </section>
            ))}

            <div className="ohb-takeaway-bar">
              <div>
                <strong>Newcomer strategy:</strong> Focus on recognizing the ten highest-frequency terms first, ask openly when an unfamiliar acronym blocks action, and watch how insiders give feedback or disagree.
              </div>
              <div style={{ marginTop: 6 }}>
                <strong>Key takeaway:</strong> {meta.takeaway}
              </div>
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch11" />
          </>
        )

      case 12:
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>Before and now</h3>
              <div className="ohb-line-list">
                {CH12_DATA.shifts.map((s) => (
                  <p key={s.word} className="ohb-line-row">
                    <strong>{s.word}:</strong> [{s.beforeEra}] {s.before} → [{s.nowEra}] {s.now}
                  </p>
                ))}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Four ways language changes</h3>
              <div className="ohb-line-list">
                {CH12_DATA.mechanisms.map(([title, examples, detail]) => (
                  <p key={title} className="ohb-line-row">
                    <strong>{title} ({examples}):</strong> {detail}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch12" />
          </>
        )

      case 13:
      default: {
        const sentenceWords = CH13_DATA.stressSentence.map((s) => s.word)
        return (
          <>
            <section className="ohb-detail-sec">
              <h3>Sentence Stress Spotlight: “I didn’t say he stole the money.”</h3>
              <div className="ohb-line-list">
                {CH13_DATA.stressSentence.map((item, idx) => {
                  const key = `stress-${idx}`
                  const active = speech.speakingKey === key
                  const fullLine = sentenceWords.join(' ')
                  return (
                    <div key={item.word} className="ohb-stress-row">
                      <div className="ohb-stress-head">
                        <div className="ohb-stress-line">
                          {sentenceWords.map((w, wIdx) => (
                            <span key={wIdx}>
                              {wIdx === idx ? (
                                <span className="ohb-stress-word">{w.toUpperCase()}</span>
                              ) : (
                                w
                              )}
                              {wIdx < sentenceWords.length - 1 ? ' ' : ''}
                            </span>
                          ))}
                        </div>
                        <button
                          type="button"
                          className={`ohb-audio-btn${active ? ' is-active' : ''}`}
                          onClick={() => speech.playOne(key, fullLine)}
                          aria-label={`Listen stressing ${item.word}`}
                        >
                          <SpeakerGlyph active={active} />
                        </button>
                      </div>
                      <div className="ohb-stress-meaning">
                        <strong>Stressing “{item.word}”:</strong> {item.meaning}
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Listen to the pitch</h3>
              <div className="ohb-line-list">
                {CH13_DATA.pitchCards.map((p, idx) => {
                  const key = `pitch-row-${idx}`
                  const active = speech.speakingKey === key
                  return (
                    <div key={p.phrase} className="ohb-line-row ohb-line-row-flex">
                      <span>
                        <strong>“{p.phrase}” ({p.label}):</strong> {p.meaning}
                      </span>
                      <button
                        type="button"
                        className={`ohb-audio-btn${active ? ' is-active' : ''}`}
                        onClick={() => speech.playOne(key, p.phrase)}
                        aria-label={`Listen to ${p.phrase}`}
                      >
                        <SpeakerGlyph active={active} />
                      </button>
                    </div>
                  )
                })}
              </div>
            </section>

            <section className="ohb-detail-sec">
              <h3>Space, eye contact, nodding and pauses</h3>
              <p>
                In American public and office life, comfortable conversation usually starts around arm’s length (1.5 to 4 feet) and widens with strangers. (1) Moderate eye contact (roughly half the time) signals attention and honesty. (2) Nodding usually means “I am following you,” not necessarily “I agree.” (3) Silence longer than two or three seconds after a question often feels tense in American conversation, so speakers rush to fill it or read it as unspoken hesitation.
              </p>
            </section>

            <section className="ohb-detail-sec">
              <h3>When cues disagree</h3>
              <div className="ohb-line-list">
                {CH13_DATA.mismatchTable.map(([words, cues, actual]) => (
                  <p key={words} className="ohb-line-row">
                    <strong>{words} + {cues}</strong> → {actual}
                  </p>
                ))}
              </div>
            </section>

            <div className="ohb-takeaway-bar">
              <strong>Key takeaway:</strong> {meta.takeaway}
            </div>

            <MoreExpressionsBlock phrases={phrases} speech={speech} prefix="ch13" />
          </>
        )
      }
    }
  }

  return (
    <section className="ohb-inline-detail" aria-label={meta.detailTitle}>
      <div className="ohb-detail-head">
        <div>
          <h2>{meta.detailTitle}</h2>
          <p className="ohb-detail-sub">
            Optional · Open when you want more examples or detail.
          </p>
        </div>
        <button
          type="button"
          className="ohb-collapse-pill"
          onClick={onCollapse}
          aria-expanded="true"
        >
          Expanded <span aria-hidden="true">−</span>
        </button>
      </div>

      {renderBody()}

      <div className="ohb-detail-foot">
        <button type="button" className="ohb-quiet-link-btn" onClick={onBackToTop}>
          ↑ Return to the lesson
        </button>
        <span aria-hidden="true">·</span>
        <a
          className="ohb-quiet-link"
          href={meta.refId ? `#/other-half?view=${meta.refId}` : '#/other-half?view=reference'}
        >
          Open original source notes
        </a>
      </div>
    </section>
  )
}

/* ==========================================================================
   PAGES 05-30: Lessons 1 through 13
   ========================================================================== */
export function OhChapterBookView({ chapterNum }) {
  const ch = Number(chapterNum)
  const meta = CHAPTER_BOOK_META[ch] || CHAPTER_BOOK_META[1]
  const sceneObj = OTHER_HALF_SCENES[ch]?.[0]
  const phrases = OTHER_HALF_PRACTICE[ch]?.phrases || []
  const speech = useOhSpeech()
  const topRef = useRef(null)

  const [wordsOpen, setWordsOpen] = useState(() => readPrefs().wordsOpen)
  const [answerOpen, setAnswerOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(() => Boolean(readPrefs().openDetails?.[ch]))

  useEffect(() => {
    setAnswerOpen(false)
    setDetailOpen(Boolean(readPrefs().openDetails?.[ch]))
  }, [ch])

  const toggleWords = () => {
    setWordsOpen((prev) => {
      const next = !prev
      writePrefs((p) => ({ ...p, wordsOpen: next }))
      return next
    })
  }

  const toggleDetail = () => {
    setDetailOpen((prev) => {
      const next = !prev
      writePrefs((p) => ({
        ...p,
        openDetails: { ...p.openDetails, [ch]: next },
      }))
      return next
    })
  }

  const scrollToLessonTop = () => {
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const seqKey = `ch${ch}-chat-seq`
  const isDialoguePlaying =
    typeof speech.speakingKey === 'string' && speech.speakingKey.startsWith(`${seqKey}:`)

  return (
    <OhShell activeId={`ch-${String(ch).padStart(2, '0')}`} currentLabel={`${ch} · ${meta.title}`}>
      <div ref={topRef} />
      <header className="ohb-lesson-head">
        <span className="ohb-badge-sq">{ch}</span>
        <div>
          <h1>{meta.title}</h1>
          <p className="ohb-lesson-sub">{meta.tagline}</p>
        </div>
      </header>

      {meta.adultBanner && (
        <div className="ohb-adult-banner">
          18+ · Language recognition only. You never need to use these words.
        </div>
      )}

      <hr className="ohb-rule" />

      {sceneObj && (
        <section className="ohb-scene-dialogue" aria-label="Conversation scene">
          <div className="ohb-scene-col">
            <p className="ohb-scene-caption">{sceneObj.setting.en}</p>
            <div className="ohb-scene-frame">
              <OhSceneArt scene={meta.sceneId} />
            </div>
            <button
              type="button"
              className={`ohb-listen-all-btn${isDialoguePlaying ? ' is-active' : ''}`}
              onClick={() =>
                speech.playSequence(
                  seqKey,
                  sceneObj.turns.map((t) => t.spokenText || t.en),
                )
              }
            >
              <SpeakerGlyph active={isDialoguePlaying} />
              <span>{isDialoguePlaying ? 'Stop dialogue' : 'Listen to conversation'}</span>
            </button>
          </div>

          <div className="ohb-dialogue-col">
            <ChatThread
              turns={sceneObj.turns.map((t) => ({
                who: t.who,
                avatar: t.avatar,
                side: t.side,
                line: `“${t.en}”`,
                spokenText: t.spokenText || t.en,
              }))}
              speakingKey={speech.speakingKey}
              onSpeakTurn={speech.playOne}
              keyPrefix={`ch${ch}-chat`}
            />
          </div>
        </section>
      )}

      {meta.wordsInConversation?.length > 0 && (
        <section className="ohb-words-box" aria-label="Words in this conversation">
          <button
            type="button"
            className="ohb-words-head"
            aria-expanded={wordsOpen}
            onClick={toggleWords}
          >
            <strong>Words in this conversation</strong>
            <span className="ohb-words-toggle">
              <span>{wordsOpen ? 'Optional · expanded view' : 'Optional · collapsed'}</span>
              <span className="ohb-words-pm" aria-hidden="true">
                {wordsOpen ? '−' : '+'}
              </span>
            </span>
          </button>

          {wordsOpen && (
            <div className="ohb-words-grid">
              {meta.wordsInConversation.map((w, idx) => {
                const key = `ch${ch}-word-${idx}`
                const active = speech.speakingKey === key
                return (
                  <div key={w.term} className="ohb-word-cell">
                    <div className="ohb-word-term-row">
                      <strong>{w.term}</strong>
                      <button
                        type="button"
                        className={`ohb-audio-btn${active ? ' is-active' : ''}`}
                        onClick={() => speech.playOne(key, w.term)}
                        aria-label={`Pronounce ${w.term}`}
                      >
                        <SpeakerGlyph active={active} />
                      </button>
                    </div>
                    <p>{w.gloss}</p>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      )}

      <hr className="ohb-rule" />

      <section className="ohb-pattern-band" aria-labelledby={`ohb-pat-${ch}`}>
        <div className="ohb-pattern-copy">
          <h2 id={`ohb-pat-${ch}`}>{meta.patternHeading}</h2>
          <p>{meta.patternLead}</p>
        </div>
        <div className="ohb-pattern-visual">
          <OhPatternDiagram
            chapterNum={ch}
            onSpeak={ch === 13 ? (text) => speech.playOne(`pitch-${text}`, text) : undefined}
          />
        </div>
      </section>

      <hr className="ohb-rule" />

      <section className="ohb-try-grid" aria-label="Try it">
        <div className="ohb-try-left">
          <strong className="ohb-try-label">Try it</strong>
          <p>{meta.yourTurn.prompt}</p>
        </div>
        <div className="ohb-try-right">
          <button
            type="button"
            className="ohb-reveal-btn"
            aria-expanded={answerOpen}
            onClick={() => setAnswerOpen((v) => !v)}
          >
            {answerOpen ? 'Hide answer ▴' : 'Reveal answer ▾'}
          </button>
          {answerOpen && <p className="ohb-try-answer">{meta.yourTurn.answer}</p>}
        </div>
      </section>

      <div className="ohb-bottom-bar">
        <button
          type="button"
          className="ohb-detail-trigger"
          aria-expanded={detailOpen}
          onClick={toggleDetail}
        >
          <span>{meta.detailTitle}</span>
          <span className="ohb-detail-pm" aria-hidden="true">
            {detailOpen ? '−' : '+'}
          </span>
        </button>

        <a className="ohb-next-link" href={meta.next.href}>
          {meta.next.label} <span aria-hidden="true">→</span>
        </a>
      </div>

      {detailOpen && (
        <ChapterInlineDetail
          ch={ch}
          meta={meta}
          phrases={phrases}
          speech={speech}
          onCollapse={toggleDetail}
          onBackToTop={scrollToLessonTop}
        />
      )}
    </OhShell>
  )
}

/* ==========================================================================
   Standalone Lookup Routes (kept accessible from direct links & bookmarks)
   ========================================================================== */
export function OhSlangDictionaryView() {
  return (
    <OhShell activeId="ch-02" currentLabel="Everyday slang dictionary">
      <header className="ohb-lesson-head">
        <span className="ohb-badge-sq">2</span>
        <div>
          <h1>Everyday slang dictionary</h1>
          <p className="ohb-lesson-sub">
            {EVERYDAY_SLANG.length} listed entries from the source. Repeated words are kept where they serve different meanings or categories.
          </p>
        </div>
      </header>
      <div style={{ marginBottom: 20 }}>
        <a className="ohb-quiet-link" href="#/other-half/02">
          ← Back to Everyday slang
        </a>
      </div>
      <InlineSlangLookup />
      <footer className="ohb-bottom-bar">
        <a className="ohb-quiet-link" href="#/other-half/02">
          ← Back to Topic 2
        </a>
        <a className="ohb-next-link" href="#/other-half?view=adult">
          Adult-language reference <span aria-hidden="true">→</span>
        </a>
      </footer>
    </OhShell>
  )
}

export function OhAdultReferenceView() {
  return (
    <OhShell activeId="ch-03" currentLabel="Adult-language reference">
      <header className="ohb-lesson-head">
        <span className="ohb-badge-sq">3</span>
        <div>
          <h1>Adult-language reference</h1>
          <p className="ohb-lesson-sub">
            {ADULT_SLANG.length} listed entries from the source. Repeated words are kept where they serve different meanings or categories.
          </p>
        </div>
      </header>
      <div className="ohb-adult-banner">
        18+ · Uncensored adult terms. Educational definitions only; no illustrations of sexual acts.
      </div>
      <div style={{ marginBottom: 20 }}>
        <a className="ohb-quiet-link" href="#/other-half/03">
          ← Back to Adult language
        </a>
      </div>
      <InlineAdultLookup />
      <footer className="ohb-bottom-bar">
        <a className="ohb-quiet-link" href="#/other-half/03">
          ← Back to Topic 3
        </a>
        <a className="ohb-next-link" href="#/other-half?view=reference">
          Full source archive <span aria-hidden="true">→</span>
        </a>
      </footer>
    </OhShell>
  )
}

export function OhSourceArchiveHubView() {
  return (
    <OhShell activeId="reference" currentLabel="Full source archive">
      <header className="ohb-lesson-head">
        <span className="ohb-badge-sq" aria-hidden="true">↳</span>
        <div>
          <h1>The full source archive</h1>
          <p className="ohb-lesson-sub">
            All supplied reference sections. Open a topic when you want the original explanations, practice methods, and terminology.
          </p>
        </div>
      </header>

      <div className="ohb-soft-card" style={{ marginBottom: 26 }}>
        <p>
          <strong>Editorial note:</strong> The source lists an appendix section 10, but its body is missing. The main lesson on regional and social variation is included. Other historical and usage claims are preserved, not independently verified. Treat broad social claims as tendencies, not rules. The source’s insurance explanation also conflates the deductible with the out-of-pocket maximum: these are different, and coverage depends on the plan.
        </p>
      </div>

      <section className="ohb-choose-sec">
        <h2>Reference sections</h2>
        <nav className="ohb-topic-grid" aria-label="Original reference sections">
          {ORIGINAL_REF_LIST.map((item) => (
            <a key={item.id} className="ohb-topic-row" href={`#/other-half?view=${item.id}`}>
              <span className="ohb-topic-num">{Number(item.num)}</span>
              <span className="ohb-topic-copy">
                <strong>{item.title}</strong>
                <span>Original source notes</span>
              </span>
              <span className="ohb-topic-chev" aria-hidden="true">›</span>
            </a>
          ))}
        </nav>
      </section>

      <footer className="ohb-bottom-bar">
        <a className="ohb-quiet-link" href="#/other-half">
          ← Start here
        </a>
        <a className="ohb-next-link" href="#/other-half?view=ref-01">
          Complete map of slangs <span aria-hidden="true">→</span>
        </a>
      </footer>
    </OhShell>
  )
}

export function OhOriginalRefDetailView({ refId }) {
  const idx = ORIGINAL_REF_LIST.findIndex((item) => item.id === refId)
  const meta = ORIGINAL_REF_LIST[idx >= 0 ? idx : 0]
  const doc = ORIGINAL_REF_SECTIONS[meta.id]
  const prevItem = idx > 0 ? ORIGINAL_REF_LIST[idx - 1] : null
  const nextItem = idx >= 0 && idx < ORIGINAL_REF_LIST.length - 1 ? ORIGINAL_REF_LIST[idx + 1] : null

  return (
    <OhShell activeId="reference" currentLabel={meta.title}>
      <header className="ohb-lesson-head">
        <span className="ohb-badge-sq">{Number(meta.num)}</span>
        <div>
          <h1>{meta.title}</h1>
          <p className="ohb-lesson-sub">The supplied reference text, in reading order.</p>
        </div>
      </header>
      <div style={{ marginBottom: 22 }}>
        <a className="ohb-quiet-link" href="#/other-half?view=reference">
          ← All reference sections
        </a>
      </div>

      <article className="ohb-ref-doc">
        {(doc?.blocks || []).map((block, bIdx) => {
          if (block.type === 'h1') {
            return <h2 key={bIdx} className="ohb-ref-h1">{block.text}</h2>
          }
          if (block.type === 'h2') {
            return <h3 key={bIdx} className="ohb-ref-h2">{block.text}</h3>
          }
          if (block.type === 'h3') {
            return <h4 key={bIdx} className="ohb-ref-h3">{block.text}</h4>
          }
          if (block.type === 'kv') {
            return (
              <div key={bIdx} className="ohb-ref-kv">
                <strong>{block.key}</strong>
                {block.detail ? ` - ${block.detail}` : ''}
              </div>
            )
          }
          if (block.type === 'ul') {
            return (
              <ul key={bIdx} className="ohb-ref-list">
                {block.items.map((it, i) => (
                  <li key={i}>
                    {it.lead ? <strong>{it.lead}: </strong> : null}
                    {it.rest}
                  </li>
                ))}
              </ul>
            )
          }
          if (block.type === 'ol') {
            return (
              <ol key={bIdx} className="ohb-ref-list">
                {block.items.map((it, i) => (
                  <li key={i}>
                    {it.lead ? <strong>{it.lead}: </strong> : null}
                    {it.rest}
                  </li>
                ))}
              </ol>
            )
          }
          if (block.type === 'lead') {
            return (
              <p key={bIdx}>
                <strong>{block.lead}</strong>
                {block.rest ? ` ${block.rest}` : ''}
              </p>
            )
          }
          return <p key={bIdx}>{block.text}</p>
        })}
      </article>

      <footer className="ohb-bottom-bar">
        {prevItem ? (
          <a className="ohb-quiet-link" href={`#/other-half?view=${prevItem.id}`}>
            ← {prevItem.title}
          </a>
        ) : (
          <a className="ohb-quiet-link" href="#/other-half?view=reference">
            ← Full source archive
          </a>
        )}
        {nextItem ? (
          <a className="ohb-next-link" href={`#/other-half?view=${nextItem.id}`}>
            {nextItem.title} <span aria-hidden="true">→</span>
          </a>
        ) : (
          <a className="ohb-next-link" href="#/other-half">
            Start here <span aria-hidden="true">↑</span>
          </a>
        )}
      </footer>
    </OhShell>
  )
}
