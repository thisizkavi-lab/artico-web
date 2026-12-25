import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { GRADUATION_LIBRARY, readingAssetUrl } from './readingCourseData'
import { playPageTurnSfx } from './readingSpeech'
import { ReadingIcon } from './ReadingIcons'

/* Curated Penguin/Faber-inspired literary cloth bindings for back-cover jackets & fallback covers */
const CLOTH_BINDINGS = [
  { id: 'pine', bg: '#274238', bg2: '#1d322a', ink: '#f5efe1', foil: '#e7ca88', accent: '#3d6354' },
  { id: 'navy', bg: '#22344d', bg2: '#182538', ink: '#f2f4f7', foil: '#dfbe7e', accent: '#365073' },
  { id: 'terracotta', bg: '#8a4635', bg2: '#6e3527', ink: '#fbf4ea', foil: '#f3d79e', accent: '#a85a46' },
  { id: 'linen', bg: '#e9e0cd', bg2: '#dcd0b8', ink: '#252f2b', foil: '#7d5f33', accent: '#d2c3a7', isLight: true },
  { id: 'slate', bg: '#3e4f5c', bg2: '#2e3c47', ink: '#f4f6f7', foil: '#e5c98e', accent: '#536878' },
  { id: 'plum', bg: '#4e3142', bg2: '#3a2331', ink: '#f7eff3', foil: '#e8c78a', accent: '#6b455c' },
  { id: 'ochre', bg: '#a67b38', bg2: '#876229', ink: '#fdf8ee', foil: '#fae6b8', accent: '#bf9147' },
  { id: 'sage', bg: '#4e695c', bg2: '#3c5247', ink: '#f5f7f3', foil: '#ead29c', accent: '#658575' },
  { id: 'espresso', bg: '#3f3028', bg2: '#2d211b', ink: '#f6eee6', foil: '#e3c07d', accent: '#59453a' },
  { id: 'parchment', bg: '#efe8da', bg2: '#e1d7c4', ink: '#2a2722', foil: '#8c4b39', accent: '#d6c9b2', isLight: true },
  { id: 'petrol', bg: '#254a56', bg2: '#1b3741', ink: '#f1f7f8', foil: '#e4c98c', accent: '#356575' },
  { id: 'burgundy', bg: '#632b32', bg2: '#4a1e24', ink: '#faf1f2', foil: '#ebd094', accent: '#7f3a43' },
]

function getBookDesign(shelfIdx = 0, itemIdx = 0) {
  const binding = CLOTH_BINDINGS[(shelfIdx * 3 + itemIdx) % CLOTH_BINDINGS.length]
  const emblem = (shelfIdx + itemIdx) % 6
  return { binding, emblem }
}

function CoverFoilEmblem({ kind, color }) {
  return (
    <svg className="rc-vbook-emblem" viewBox="0 0 80 48" fill="none" stroke={color} strokeWidth="1.25" aria-hidden="true">
      {kind === 0 && (
        <>
          <circle cx="40" cy="24" r="14" opacity="0.85" />
          <circle cx="40" cy="24" r="7" opacity="0.55" />
          <path d="M16 24h8M56 24h8" opacity="0.6" />
        </>
      )}
      {kind === 1 && (
        <>
          <path d="M40 8l14 16-14 16-14-16Z" opacity="0.85" />
          <path d="M40 14l8 10-8 10-8-10Z" opacity="0.5" />
        </>
      )}
      {kind === 2 && (
        <>
          <path d="M22 30c8-14 28-14 36 0" opacity="0.85" />
          <path d="M28 34c6-8 18-8 24 0" opacity="0.55" />
          <circle cx="40" cy="14" r="3" fill={color} stroke="none" opacity="0.75" />
        </>
      )}
      {kind === 3 && (
        <>
          <path d="M40 9v30M25 24h30" opacity="0.55" />
          <path d="M40 12l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" opacity="0.88" />
        </>
      )}
      {kind === 4 && (
        <>
          <rect x="27" y="12" width="26" height="24" rx="12" opacity="0.8" />
          <path d="M40 12v24" opacity="0.55" />
          <circle cx="40" cy="24" r="3.5" opacity="0.85" />
        </>
      )}
      {kind === 5 && (
        <>
          <path d="M20 26q10-12 20 0t20 0" opacity="0.85" />
          <path d="M24 32q8-9 16 0t16 0" opacity="0.55" />
          <circle cx="40" cy="14" r="2.5" fill={color} stroke="none" opacity="0.75" />
        </>
      )}
    </svg>
  )
}

export default function ReadingGraduationLibrary({ savedIds = [], onToggleSave, onOpenHome, sfxOn = true }) {
  const shelves = GRADUATION_LIBRARY.shelves || []
  const books = GRADUATION_LIBRARY.books || []

  const [query, setQuery] = useState('')
  const [onlySaved, setOnlySaved] = useState(false)
  const [failedCovers, setFailedCovers] = useState(() => new Set())

  // Virtual shelf inspection state:
  // phase: 'idle' | 'pulling' | 'held' | 'returning'
  const [activeBookId, setActiveBookId] = useState(null)
  const [phase, setPhase] = useState('idle')
  const [flipped, setFlipped] = useState(false)
  const [returningFromId, setReturningFromId] = useState(null)
  const timerRef = useRef(null)

  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  useEffect(() => () => clearTimer(), [])

  const bookDesignMap = useMemo(() => {
    const map = new Map()
    const shelfOrder = new Map(shelves.map((s, idx) => [s.id, idx]))
    const perShelfCount = new Map()
    books.forEach((b) => {
      const sIdx = shelfOrder.get(b.shelfId) ?? 0
      const iIdx = perShelfCount.get(b.shelfId) ?? 0
      perShelfCount.set(b.shelfId, iIdx + 1)
      map.set(b.id, getBookDesign(sIdx, iIdx))
    })
    return map
  }, [books, shelves])

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase()
    return books.filter((b) => {
      if (onlySaved && !savedIds.includes(b.id)) return false
      if (!q) return true
      const hay = [b.title, b.author, b.shelf, b.comfortLevel, b.readingModeFit, b.whyReadIt, b.firstPageVibe]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [books, query, onlySaved, savedIds])

  const visibleShelves = useMemo(() => {
    const byShelf = new Map()
    for (const b of filteredBooks) {
      if (!byShelf.has(b.shelfId)) byShelf.set(b.shelfId, [])
      byShelf.get(b.shelfId).push(b)
    }
    return shelves
      .filter((s) => byShelf.has(s.id))
      .map((s) => ({ ...s, items: byShelf.get(s.id) }))
  }, [shelves, filteredBooks])

  const activeBook = useMemo(
    () => books.find((b) => b.id === activeBookId) || null,
    [books, activeBookId],
  )
  const activeNavIdx = useMemo(
    () => (activeBookId ? filteredBooks.findIndex((b) => b.id === activeBookId) : -1),
    [filteredBooks, activeBookId],
  )

  const coverUrlFor = (book) => {
    if (!book?.cover || failedCovers.has(book.id)) return null
    return readingAssetUrl(book.cover)
  }

  const markCoverFailed = (bookId) => {
    setFailedCovers((prev) => {
      if (prev.has(bookId)) return prev
      const next = new Set(prev)
      next.add(bookId)
      return next
    })
  }

  const pullBookFromShelf = useCallback(
    (targetId) => {
      if (!targetId) return
      clearTimer()

      if (activeBookId && activeBookId !== targetId && phase !== 'idle') {
        setFlipped(false)
        setReturningFromId(activeBookId)
        setPhase('returning')
        if (sfxOn) playPageTurnSfx('prev')

        timerRef.current = setTimeout(() => {
          setReturningFromId(null)
          setActiveBookId(targetId)
          setPhase('pulling')
          if (sfxOn) playPageTurnSfx('next')

          timerRef.current = setTimeout(() => {
            setPhase('held')
          }, 50)
        }, 270)
        return
      }

      if (activeBookId === targetId && phase !== 'idle') {
        setFlipped(false)
        setReturningFromId(targetId)
        setPhase('returning')
        if (sfxOn) playPageTurnSfx('prev')
        timerRef.current = setTimeout(() => {
          setReturningFromId(null)
          setActiveBookId(null)
          setPhase('idle')
        }, 280)
        return
      }

      setFlipped(false)
      setActiveBookId(targetId)
      setPhase('pulling')
      if (sfxOn) playPageTurnSfx('next')
      timerRef.current = setTimeout(() => {
        setPhase('held')
      }, 45)
    },
    [activeBookId, phase, sfxOn],
  )

  const returnToShelf = useCallback(() => {
    if (!activeBookId || phase === 'idle' || phase === 'returning') return
    clearTimer()
    setFlipped(false)
    setReturningFromId(activeBookId)
    setPhase('returning')
    if (sfxOn) playPageTurnSfx('prev')
    timerRef.current = setTimeout(() => {
      setReturningFromId(null)
      setActiveBookId(null)
      setPhase('idle')
    }, 280)
  }, [activeBookId, phase, sfxOn])

  const stepBook = useCallback(
    (delta) => {
      if (activeNavIdx === -1 || filteredBooks.length <= 1) return
      const nextIdx = (activeNavIdx + delta + filteredBooks.length) % filteredBooks.length
      pullBookFromShelf(filteredBooks[nextIdx].id)
    },
    [activeNavIdx, filteredBooks, pullBookFromShelf],
  )

  const toggleFlip = useCallback(() => {
    if (phase !== 'held') return
    setFlipped((f) => !f)
    if (sfxOn) playPageTurnSfx(flipped ? 'prev' : 'next')
  }, [phase, flipped, sfxOn])

  useEffect(() => {
    if (!activeBookId || phase === 'idle') return undefined
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return
      if (e.key === 'Escape') {
        e.preventDefault()
        returnToShelf()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        stepBook(1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        stepBook(-1)
      } else if (e.key === ' ' || e.key.toLowerCase() === 'f') {
        e.preventDefault()
        toggleFlip()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeBookId, phase, returnToShelf, stepBook, toggleFlip])

  const activeDesign = activeBook ? bookDesignMap.get(activeBook.id) || getBookDesign(0, 0) : null
  const activeSaved = activeBook ? savedIds.includes(activeBook.id) : false
  const activeCoverUrl = activeBook ? coverUrlFor(activeBook) : null

  return (
    <div className="rc-grad-page rc-anim-enter">
      <div className="rc-shelf-top">
        <div className="rc-shelf-top-left">
          <button type="button" className="rc-back-btn" onClick={onOpenHome}>
            <ReadingIcon name="back" size={15} />
            <span>Reading</span>
          </button>
        </div>

        <div className="rc-shelf-top-right">
          <label className="rc-search-box is-compact" aria-label="Search Graduation Library">
            <ReadingIcon name="search" size={14} className="rc-search-ico" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search books..."
              aria-label="Search Graduation Library"
            />
            {query && (
              <button type="button" className="rc-search-clear" aria-label="Clear search" onClick={() => setQuery('')}>
                <ReadingIcon name="close" size={12} />
              </button>
            )}
          </label>
          <button
            type="button"
            className={`rc-nav-pill is-subtle ${onlySaved ? 'is-active-pill' : ''}`}
            onClick={() => setOnlySaved((v) => !v)}
          >
            <ReadingIcon name="bookmark" size={14} />
            <span>My List</span>
            {savedIds.length > 0 && <span className="rc-nav-count">{savedIds.length}</span>}
          </button>
        </div>
      </div>

      <header className="rc-grad-hero">
        <h1 className="rc-serif rc-grad-title">{GRADUATION_LIBRARY.title || 'Lifelong Graduation Reading Library'}</h1>
        <p className="rc-grad-sub">
          Pick any book off the shelf to inspect its front and back cover, then tuck it back as you browse the next one.
        </p>
      </header>

      {/* VIRTUAL WOODEN BOOKSHELVES (Original Book Covers Standing Face-Out) */}
      {visibleShelves.length === 0 ? (
        <div className="rc-card rc-review-empty" style={{ marginTop: 18 }}>
          <p>
            {onlySaved
              ? 'No books saved to your reading list yet. Pick any book off the shelf and save it to place a bookmark ribbon on it.'
              : 'No books match that search.'}
          </p>
          <button
            type="button"
            className="rc-btn-outline"
            onClick={() => {
              setQuery('')
              setOnlySaved(false)
            }}
          >
            Show all 48 books
          </button>
        </div>
      ) : (
        <div className="rc-vcase" aria-label="Virtual bookshelves">
          {visibleShelves.map((shelf) => (
            <section key={shelf.id} className="rc-vshelf-section" aria-label={shelf.title}>
              <div className="rc-vshelf-meta">
                <h2 className="rc-serif rc-vshelf-title">{shelf.title}</h2>
                <span className="rc-vshelf-sub">{shelf.subtitle}</span>
              </div>

              <div className="rc-vshelf-bay is-covers">
                <div className="rc-vshelf-covers" role="list">
                  {shelf.items.map((book) => {
                    const { binding, emblem } = bookDesignMap.get(book.id) || getBookDesign(0, 0)
                    const coverUrl = coverUrlFor(book)
                    const isPulled = activeBookId === book.id && phase !== 'idle'
                    const isReturning = returningFromId === book.id && phase === 'returning'
                    const isSaved = savedIds.includes(book.id)

                    return (
                      <div
                        key={book.id}
                        role="listitem"
                        className={`rc-vcover-slot ${isPulled ? 'is-pulled' : ''} ${isReturning ? 'is-returning' : ''}`}
                      >
                        <span className="rc-vcover-gap" aria-hidden="true" />

                        <button
                          type="button"
                          className={`rc-vcover-book ${binding.isLight ? 'is-light' : ''} ${isPulled ? 'is-pulled' : ''} ${coverUrl ? 'has-art' : ''}`}
                          style={{
                            '--bk-c1': binding.bg,
                            '--bk-c2': binding.bg2,
                            '--bk-ink': binding.ink,
                            '--bk-foil': binding.foil,
                          }}
                          aria-label={`Pick ${book.title} by ${book.author}`}
                          aria-pressed={isPulled}
                          title={`${book.title} by ${book.author}`}
                          onClick={() => pullBookFromShelf(book.id)}
                        >
                          <span className="rc-vcover-spine-edge" aria-hidden="true" />
                          <span className="rc-vcover-pages-edge" aria-hidden="true" />
                          {isSaved && <span className="rc-vspine-ribbon" aria-label="Saved in My List" />}

                          {coverUrl ? (
                            <img
                              src={coverUrl}
                              alt={`${book.title} by ${book.author}`}
                              loading="lazy"
                              className="rc-vcover-img"
                              onError={() => markCoverFailed(book.id)}
                            />
                          ) : (
                            <div className="rc-vcover-fallback">
                              <CoverFoilEmblem kind={emblem} color={binding.foil} />
                              <span className="rc-serif rc-vcover-fb-title">{book.title}</span>
                              <span className="rc-vcover-fb-author">{book.author}</span>
                            </div>
                          )}
                        </button>
                      </div>
                    )
                  })}
                </div>
                <div className="rc-vshelf-plank" aria-hidden="true" />
                <div className="rc-vshelf-shadow" aria-hidden="true" />
              </div>
            </section>
          ))}
        </div>
      )}

      {/* PULLED-OFF-THE-SHELF 3D BOOK INSPECTION STAGE (Portaled to document.body) */}
      {activeBook &&
        activeDesign &&
        phase !== 'idle' &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className={`rc-vbook-overlay is-${phase}`}
            role="dialog"
            aria-modal="true"
            aria-label={`Inspecting ${activeBook.title}`}
            onClick={returnToShelf}
          >
            <div className="rc-vbook-stage" onClick={(e) => e.stopPropagation()}>
              <div className="rc-vbook-topbar">
                <span className="rc-vbook-shelf-tag">
                  {activeBook.shelf}
                  {activeNavIdx >= 0 ? ` · ${activeNavIdx + 1} of ${filteredBooks.length}` : ''}
                </span>
                <button type="button" className="rc-vbook-return-btn" onClick={returnToShelf}>
                  <span>Return to shelf</span>
                  <ReadingIcon name="close" size={14} />
                </button>
              </div>

              <div className="rc-vbook-center">
                <button
                  type="button"
                  className="rc-vbook-nav-arrow is-prev"
                  disabled={filteredBooks.length <= 1 || phase === 'returning'}
                  aria-label="Return this book and pull previous book"
                  title="Put back & pick previous book (Left Arrow)"
                  onClick={() => stepBook(-1)}
                >
                  <ReadingIcon name="back" size={18} />
                </button>

                <div
                  className={`rc-vbook-scene is-${phase}`}
                  style={{
                    '--bk-c1': activeDesign.binding.bg,
                    '--bk-c2': activeDesign.binding.bg2,
                    '--bk-ink': activeDesign.binding.ink,
                    '--bk-foil': activeDesign.binding.foil,
                    '--bk-acc': activeDesign.binding.accent,
                  }}
                >
                  <div
                    className={`rc-vbook-card3d ${flipped ? 'is-flipped' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={
                      flipped
                        ? 'Showing back cover. Click to flip to front cover.'
                        : 'Showing front cover. Click to flip to back cover.'
                    }
                    onClick={toggleFlip}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault()
                        toggleFlip()
                      }
                    }}
                  >
                    {/* FRONT HARDCOVER (Original Cover Art) */}
                    <div
                      className={`rc-vbook-face is-front ${activeCoverUrl ? 'has-real-cover' : ''} ${activeDesign.binding.isLight ? 'is-light' : ''}`}
                    >
                      {activeCoverUrl ? (
                        <>
                          <img
                            src={activeCoverUrl}
                            alt={`${activeBook.title} by ${activeBook.author}`}
                            className="rc-vbook-real-cover-img"
                            onError={() => markCoverFailed(activeBook.id)}
                          />
                          <span className="rc-vbook-crease is-left" aria-hidden="true" />
                          <span className="rc-vbook-page-edge is-right" aria-hidden="true" />
                          {activeSaved && <span className="rc-vbook-silk-ribbon" aria-hidden="true" />}
                          <span className="rc-vbook-real-hint">Click to flip to back ↻</span>
                        </>
                      ) : (
                        <>
                          <span className="rc-vbook-crease is-left" aria-hidden="true" />
                          <span className="rc-vbook-page-edge is-right" aria-hidden="true" />
                          {activeSaved && <span className="rc-vbook-silk-ribbon" aria-hidden="true" />}
                          <div className="rc-vbook-cover-border">
                            <div className="rc-vbook-cover-meta">{activeBook.comfortLevel}</div>
                            <div className="rc-vbook-cover-main">
                              <CoverFoilEmblem kind={activeDesign.emblem} color={activeDesign.binding.foil} />
                              <h2 className="rc-serif rc-vbook-cover-title">{activeBook.title}</h2>
                              <div className="rc-vbook-cover-rule" aria-hidden="true" />
                              <div className="rc-vbook-cover-author">{activeBook.author}</div>
                            </div>
                            <div className="rc-vbook-cover-hint">Click book to see back cover ↻</div>
                          </div>
                        </>
                      )}
                    </div>

                    {/* BACK HARDCOVER (Real Jacket Blurb & First-Page Feel) */}
                    <div className={`rc-vbook-face is-back ${activeDesign.binding.isLight ? 'is-light' : ''}`}>
                      <span className="rc-vbook-crease is-right" aria-hidden="true" />
                      <span className="rc-vbook-page-edge is-left" aria-hidden="true" />

                      <div className="rc-vbook-back-inner">
                        <div className="rc-vbook-back-head">
                          <span className="rc-vbook-back-pill">{activeBook.comfortLevel}</span>
                          {activeBook.readingModeFit && (
                            <span className="rc-vbook-back-pill">{activeBook.readingModeFit}</span>
                          )}
                        </div>

                        <h3 className="rc-serif rc-vbook-back-title">{activeBook.title}</h3>
                        <p className="rc-serif rc-vbook-back-blurb">{activeBook.whyReadIt}</p>

                        {activeBook.firstPageVibe && (
                          <div className="rc-vbook-back-vibe">
                            <span className="rc-vbook-back-vibe-label">First-page feel</span>
                            <p>{activeBook.firstPageVibe}</p>
                          </div>
                        )}

                        <div className="rc-vbook-back-foot">
                          <span>{activeBook.author}</span>
                          <span className="rc-vbook-cover-hint">Click to turn front ↻</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="rc-vbook-nav-arrow is-next"
                  disabled={filteredBooks.length <= 1 || phase === 'returning'}
                  aria-label="Return this book and pull next book"
                  title="Put back & pick next book (Right Arrow)"
                  onClick={() => stepBook(1)}
                >
                  <ReadingIcon name="chevron" size={18} />
                </button>
              </div>

              <div className="rc-vbook-actions">
                <button type="button" className="rc-vbook-act-btn" onClick={toggleFlip}>
                  <span>{flipped ? 'Turn to Front Cover ↻' : 'Flip to Back Cover ↻'}</span>
                </button>
                <button
                  type="button"
                  className={`rc-vbook-act-btn ${activeSaved ? 'is-saved' : ''}`}
                  aria-pressed={activeSaved}
                  onClick={() => onToggleSave(activeBook.id)}
                >
                  <ReadingIcon name="bookmark" size={14} />
                  <span>{activeSaved ? 'Saved on My List' : 'Save to My List'}</span>
                </button>
                <button
                  type="button"
                  className="rc-vbook-act-btn is-primary"
                  disabled={filteredBooks.length <= 1 || phase === 'returning'}
                  onClick={() => stepBook(1)}
                >
                  <span>Return &amp; Next Book →</span>
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}
