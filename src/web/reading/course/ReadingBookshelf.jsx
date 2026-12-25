import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ALL_UNITS,
  CHECKPOINTS,
  GRADUATION_LIBRARY,
  LEVELS,
  OVERVIEW_CHAPTERS,
  READING_ASSETS,
  UNIT_BY_ID,
  computeReadingProgress,
  estimateMinutes,
  getAdvancedEditionMeta,
  getShortFormatTag,
  getShortModuleLabel,
  getUnitArtifactKind,
  isCheckpointUnlocked,
} from './readingCourseData'
import { ReadingIcon } from './ReadingIcons'
import { BookStoryVignette, ReadingCompanionIcon, ReadingLevelArtwork } from './ReadingArtwork'
import Glyph from '../../Glyph'
import ApplicationArtwork from '../../ApplicationArtwork'

const CLOTH_THEMES = [
  'is-pine',
  'is-linen',
  'is-slate',
  'is-walnut',
  'is-parchment',
  'is-petrol',
]

function getSearchMatches(query, levelFilter = null) {
  const q = String(query || '').trim().toLowerCase()
  if (!q) return []
  const pool = levelFilter ? ALL_UNITS.filter((u) => u.levelId === levelFilter) : ALL_UNITS
  return pool
    .filter((u) => {
      const adv = u.levelId === 'advanced' ? getAdvancedEditionMeta(u) : null
      const hay = [
        u.title,
        u.formatLabel,
        u.format,
        u.moduleTitle,
        u.levelTitle,
        u.cluster,
        u.section,
        u.readingMode,
        adv?.author,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
    .slice(0, 24)
}

function LevelCardVisual({ levelId }) {
  return (
    <div className={`rc-mini rc-mini-${levelId}`} aria-hidden="true">
      <ReadingLevelArtwork levelId={levelId} />
    </div>
  )
}

function SearchResultsPanel({ matches, completedUnits, onOpenUnit, onClear }) {
  return (
    <section className="rc-search-panel rc-anim-enter" aria-label="Search results">
      <div className="rc-search-panel-head">
        <span>
          {matches.length} {matches.length === 1 ? 'reading' : 'readings'} found
        </span>
        <button type="button" className="rc-link-muted" onClick={onClear}>
          Clear search
        </button>
      </div>
      {matches.length === 0 ? (
        <div className="rc-search-empty">
          No readings match that query. Try a title, author, format, or topic like &ldquo;rooster&rdquo;, &ldquo;letter&rdquo;, &ldquo;Proust&rdquo;, or &ldquo;Pure Flow&rdquo;.
        </div>
      ) : (
        <div className="rc-search-grid">
          {matches.map((u) => {
            const done = completedUnits.includes(u.id)
            return (
              <button
                key={u.id}
                type="button"
                className="rc-search-item"
                onClick={() => onOpenUnit(u.id)}
              >
                <div className="rc-search-item-main">
                  <span className={`rc-search-level-dot is-${u.levelId}`} aria-hidden="true" />
                  <div style={{ minWidth: 0 }}>
                    <div className="rc-search-item-title">{u.title}</div>
                    <div className="rc-search-item-meta">
                      {u.levelTitle} &middot; {getShortFormatTag(u)}
                    </div>
                  </div>
                </div>
                {done ? (
                  <span className="rc-badge-done">Done</span>
                ) : (
                  <ReadingIcon name="chevron" size={14} className="rc-row-arrow" />
                )}
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}

export function ReadingHomeView({
  state,
  onOpenOverview,
  onOpenLibrary,
  onOpenLevel,
  onOpenUnit,
  onOpenReview,
}) {
  const [query, setQuery] = useState('')
  const trimmedQuery = query.trim()

  const searchMatches = useMemo(() => getSearchMatches(trimmedQuery), [trimmedQuery])
  const progress = useMemo(() => computeReadingProgress(state.completedUnits), [state.completedUnits])

  // Determine the "Resume / Continue" reading once learner has started or completed anything
  const deskUnit = useMemo(() => {
    const hasHistory =
      Boolean(state.lastUnitId && UNIT_BY_ID[state.lastUnitId]) ||
      state.completedUnits.length > 0 ||
      Object.values(state.unitPages || {}).some((p) => p > 0)
    if (!hasHistory) return null

    if (state.lastUnitId && UNIT_BY_ID[state.lastUnitId]) {
      const last = UNIT_BY_ID[state.lastUnitId]
      if (!state.completedUnits.includes(last.id)) {
        return { unit: last, mode: 'resume' }
      }
      const idx = ALL_UNITS.findIndex((u) => u.id === last.id)
      const next = ALL_UNITS.slice(idx + 1).find((u) => !state.completedUnits.includes(u.id))
      if (next) return { unit: next, mode: 'next' }
      return { unit: last, mode: 'revisit' }
    }

    const firstUnread = ALL_UNITS.find((u) => !state.completedUnits.includes(u.id))
    return firstUnread ? { unit: firstUnread, mode: 'next' } : null
  }, [state.lastUnitId, state.completedUnits, state.unitPages])

  const deskSavedPage = deskUnit ? state.unitPages?.[deskUnit.unit.id] || 0 : 0
  const fallbackFirstUnit = ALL_UNITS[0] || null
  const heroActionUnit = deskUnit?.unit || fallbackFirstUnit

  return (
    <div className="rc-home rc-anim-enter">
      <div className="rc-home-toolbar">
        <label className="rc-search-box" aria-label="Find a reading">
          <ReadingIcon name="search" size={14} className="rc-search-ico" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a reading across 200 titles..."
            aria-label="Find a reading"
          />
          {trimmedQuery && (
            <button
              type="button"
              className="rc-search-clear"
              aria-label="Clear search"
              onClick={() => setQuery('')}
            >
              <ReadingIcon name="close" size={12} />
            </button>
          )}
        </label>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {progress.wordsRead > 0 && (
            <span className="rc-word-progress-pill" title="Estimated everyday English coverage from your completed readings">
              {progress.wordsRead.toLocaleString()} words read &middot; ~{progress.everydayCoveragePct}% everyday English
            </span>
          )}
          <a
            href="#/application/reading/saved/study"
            className="rc-nav-pill"
            style={{ textDecoration: 'none' }}
            onClick={(e) => {
              e.preventDefault()
              onOpenReview()
            }}
          >
            <ReadingIcon name="bookmark" size={14} />
            <span>Review</span>
            {state.savedWords.length > 0 && <span className="rc-nav-count">{state.savedWords.length}</span>}
          </a>
        </div>
      </div>

      {trimmedQuery ? (
        <SearchResultsPanel
          matches={searchMatches}
          completedUnits={state.completedUnits}
          onOpenUnit={onOpenUnit}
          onClear={() => setQuery('')}
        />
      ) : (
        <>
          <section className="rc-hero" aria-label="Reading & Understanding">
            <div className="rc-hero-copy">
              <h1 className="rc-hero-title">Reading &amp; Understanding</h1>
              <p className="rc-hero-sub">
                Build a lifelong reading habit from your very first 3-sentence picture book to unabridged world literature, without translating word by word.
              </p>
            </div>

            <div className="rc-hero-art" aria-hidden="true">
              <ApplicationArtwork name="reading" />
            </div>
          </section>

          {heroActionUnit && (
            <button
              type="button"
              className="rc-resume-dock"
              onClick={() => onOpenUnit(heroActionUnit.id)}
              aria-label={`${deskUnit ? 'Continue' : 'Start'} ${heroActionUnit.title}`}
            >
              <span className="rc-resume-left">
                <span className="rc-resume-pill">
                  <ReadingIcon name="bookmark" size={12} />
                  <span>{deskUnit ? 'Resume' : 'Start here'}</span>
                </span>
                <span className="rc-resume-title">{heroActionUnit.title}</span>
                <span className="rc-resume-meta">
                  {heroActionUnit.levelTitle}
                  {deskUnit?.mode === 'resume' && deskSavedPage > 0 && heroActionUnit.totalPages > 1
                    ? ` · p. ${deskSavedPage + 1}/${heroActionUnit.totalPages}`
                    : ''}
                </span>
              </span>
              <span className="rc-resume-cta">
                <span>{deskUnit ? 'Continue' : 'Start'}</span>
                <Glyph name="arrow" size={15} />
              </span>
            </button>
          )}

          <a
            href="#/application/reading/overview/1"
            className="rc-level-card rc-overview-banner"
            style={{ textDecoration: 'none' }}
            onClick={(e) => {
              e.preventDefault()
              onOpenOverview(0)
            }}
          >
            <div className="rc-overview-banner-left">
              <span className="rc-overview-badge">
                <ReadingCompanionIcon kind="guide" />
              </span>
              <div className="rc-overview-copy">
                <div className="rc-overview-banner-title">Everything About Reading</div>
                <div className="rc-overview-banner-cue">
                  {OVERVIEW_CHAPTERS.length} short chapters &middot; How your brain reads, the 6 reading modes &amp; how you graduate
                </div>
              </div>
            </div>
            <span className="rc-card-arrow" aria-hidden="true">
              <Glyph name="arrow" size={20} />
            </span>
          </a>

          <div className="rc-level-grid" aria-label="Reading levels">
            {LEVELS.map((lvl) => {
              const total = lvl.modules.reduce((acc, m) => acc + m.units.length, 0)
              const done = lvl.modules.reduce(
                (acc, m) => acc + m.units.filter((u) => state.completedUnits.includes(u.id)).length,
                0,
              )

              return (
                <a
                  key={lvl.id}
                  href={`#/application/reading/${lvl.id}`}
                  className="rc-level-card rc-stage-card"
                  data-level={lvl.id}
                  style={{ textDecoration: 'none' }}
                  onClick={(e) => {
                    e.preventDefault()
                    onOpenLevel(lvl.id)
                  }}
                >
                  <LevelCardVisual levelId={lvl.id} />
                  <div className="rc-stage-card-foot">
                    <div className="rc-stage-card-copy">
                      <h2 className="rc-stage-card-title">{lvl.title}</h2>
                      <div className="rc-stage-card-cue">
                        {lvl.scopeLabel}
                        <span className="rc-stage-card-sep" aria-hidden="true"> &middot; </span>
                        <span className="rc-stage-card-count">{done}/{total}</span>
                      </div>
                    </div>
                    <span className="rc-card-arrow" aria-hidden="true">
                      <Glyph name="arrow" size={20} />
                    </span>
                  </div>
                </a>
              )
            })}
          </div>

          <a
            href="#/application/reading/library"
            className="rc-level-card rc-overview-banner rc-library-banner"
            style={{ textDecoration: 'none' }}
            onClick={(e) => {
              e.preventDefault()
              onOpenLibrary()
            }}
          >
            <div className="rc-overview-banner-left">
              <span className="rc-overview-badge">
                <ReadingCompanionIcon kind="library" />
              </span>
              <div className="rc-overview-copy">
                <div className="rc-overview-banner-title">Graduation Reading Library</div>
                <div className="rc-overview-banner-cue">
                  {GRADUATION_LIBRARY.books?.length || 48} curated real English books across 6 lifelong shelves
                  {state.graduationSaved?.length ? ` · ${state.graduationSaved.length} saved` : ''}
                </div>
              </div>
            </div>
            <span className="rc-card-arrow" aria-hidden="true">
              <Glyph name="arrow" size={20} />
            </span>
          </a>
        </>
      )}
    </div>
  )
}

/* --------------------------------------------------------------------------
   ELEMENTARY BOOK COVER CARD (Illustrated Storybook Shelf, Grey-to-Color Progression)
   Zero country labels, zero preachy moral labels, subtle Pure Flow tag.
   -------------------------------------------------------------------------- */
function ElementaryBookCard({ unit, index, done, savedPage, isNext, onOpen }) {
  const inProgress = !done && savedPage > 0 && unit.totalPages > 1
  const isUpcoming = !done && !inProgress && !isNext
  const metaText = unit.pureFlow
    ? `Pure Flow · ${unit.totalPages} spreads · ~${estimateMinutes(unit)}`
    : `${unit.totalPages} spreads · ~${estimateMinutes(unit)}`

  return (
    <button
      type="button"
      className={`rc-book-card is-pal-${unit.palette || 'linen'} ${done ? 'is-done' : ''} ${inProgress ? 'is-progress' : ''} ${isNext ? 'is-next' : ''} ${isUpcoming ? 'is-upcoming' : ''} ${unit.pureFlow ? 'is-pure-flow' : ''}`}
      style={{ '--stagger': `${Math.min(index, 7) * 12}ms` }}
      onClick={() => onOpen(unit.id)}
    >
      <span className="rc-book-spine-groove" aria-hidden="true" />
      <div className="rc-book-cover-media">
        {unit.thumb ? (
          <img src={unit.thumb} alt="" loading="lazy" className="rc-art-zoom" />
        ) : (
          <div className="rc-book-cover-vignette-wrap">
            <BookStoryVignette seed={unit.id} palette={unit.palette} compact />
          </div>
        )}
        {unit.pureFlow && !done && (
          <span className="rc-cover-flow-pill">Pure Flow</span>
        )}
        {done && (
          <span className="rc-cover-status is-done" aria-label="Completed">
            <ReadingIcon name="check" size={12} />
          </span>
        )}
        {inProgress && (
          <span className="rc-cover-status is-progress">
            p. {savedPage + 1}/{unit.totalPages}
          </span>
        )}
        {!done && !inProgress && isNext && (
          <span className="rc-cover-status is-next">Next</span>
        )}
      </div>
      <div className="rc-book-cover-body">
        <div className="rc-serif rc-book-cover-title">{unit.title}</div>
        <div className="rc-book-cover-meta">{metaText}</div>
      </div>
    </button>
  )
}

/* --------------------------------------------------------------------------
   INTERMEDIATE ARTIFACT PREVIEW (Real-World Civic, Human Voices & Stories)
   -------------------------------------------------------------------------- */
function ArtifactPreviewStage({ unit, kind }) {
  if (kind === 'chat') {
    return (
      <div className="rc-art-stage is-chat" aria-hidden="true">
        <div className="rc-art-chat-bar">
          <span className="rc-art-chat-dot" />
          <span className="rc-art-chat-name" />
        </div>
        <div className="rc-art-bub is-them" />
        <div className="rc-art-bub is-me" />
      </div>
    )
  }

  if (kind === 'mail') {
    return (
      <div className="rc-art-stage is-mail" aria-hidden="true">
        <div className="rc-art-sheet">
          <div className="rc-art-mail-head">
            <span className="rc-art-mail-pill" />
            <span className="rc-art-line is-mid" />
          </div>
          <div className="rc-art-line" />
          <div className="rc-art-line is-short" />
        </div>
      </div>
    )
  }

  if (kind === 'reviews') {
    return (
      <div className="rc-art-stage is-reviews" aria-hidden="true">
        <div className="rc-art-sheet">
          <div className="rc-art-stars">★★★★☆</div>
          <div className="rc-art-line" />
          <div className="rc-art-line is-short" />
        </div>
      </div>
    )
  }

  if (kind === 'forum') {
    return (
      <div className="rc-art-stage is-forum" aria-hidden="true">
        <div className="rc-art-forum-row">
          <span className="rc-art-vote">▲</span>
          <div className="rc-art-forum-lines">
            <span className="rc-art-line" />
            <span className="rc-art-line is-short" />
          </div>
        </div>
        <div className="rc-art-forum-reply">
          <span className="rc-art-line is-mid" />
        </div>
      </div>
    )
  }

  if (kind === 'notice') {
    return (
      <div className="rc-art-stage is-notice" aria-hidden="true">
        <div className="rc-art-sheet">
          <div className="rc-art-notice-top">
            <span className="rc-art-notice-badge" />
            <span className="rc-art-line is-mid" />
          </div>
          <div className="rc-art-notice-pills">
            <span />
            <span />
          </div>
          <div className="rc-art-line is-short" />
        </div>
      </div>
    )
  }

  if (kind === 'diary') {
    return (
      <div className="rc-art-stage is-diary" aria-hidden="true">
        <div className="rc-art-sheet is-ruled">
          <div className="rc-art-line is-mid" />
          <div className="rc-art-line" />
          <div className="rc-art-line is-short" />
        </div>
      </div>
    )
  }

  return (
    <div className="rc-art-stage is-margin" aria-hidden="true">
      <div className="rc-art-margin-cols">
        <div className="rc-art-margin-main">
          <span className="rc-art-line" />
          <span className="rc-art-line" />
          <span className="rc-art-line is-short" />
        </div>
        <div className="rc-art-margin-note" />
      </div>
    </div>
  )
}

function IntermediateArtifactCard({ unit, index, done, savedPage, isNext, onOpen }) {
  const kind = getUnitArtifactKind(unit)
  const formatTag = getShortFormatTag(unit)
  const inProgress = !done && savedPage > 0 && unit.totalPages > 1
  const isUpcoming = !done && !inProgress && !isNext

  return (
    <button
      type="button"
      className={`rc-artifact-card ${done ? 'is-done' : ''} ${inProgress ? 'is-progress' : ''} ${isNext ? 'is-next' : ''} ${isUpcoming ? 'is-upcoming' : ''} ${unit.pureFlow ? 'is-pure-flow' : ''}`}
      style={{ '--stagger': `${Math.min(index, 7) * 12}ms` }}
      onClick={() => onOpen(unit.id)}
    >
      <div className="rc-artifact-preview-wrap">
        <ArtifactPreviewStage unit={unit} kind={kind} />
        {unit.pureFlow && !done && <span className="rc-cover-flow-pill">Pure Flow</span>}
        {done && (
          <span className="rc-cover-status is-done" aria-label="Completed">
            <ReadingIcon name="check" size={12} />
          </span>
        )}
        {!done && isNext && <span className="rc-cover-status is-next">Next</span>}
      </div>
      <div className="rc-artifact-body">
        <div className="rc-artifact-title">{unit.title}</div>
        <div className="rc-artifact-meta">
          <span>{formatTag}</span>
          <span>~{estimateMinutes(unit)}</span>
        </div>
      </div>
    </button>
  )
}

/* --------------------------------------------------------------------------
   ADVANCED CLOTHBOUND MONOGRAPH CARD
   -------------------------------------------------------------------------- */
function AdvancedMonographCard({ unit, index, editionNum, done, savedPage, isNext, onOpen }) {
  const meta = getAdvancedEditionMeta(unit)
  const theme = CLOTH_THEMES[(editionNum - 1) % CLOTH_THEMES.length]
  const inProgress = !done && savedPage > 0 && unit.totalPages > 1
  const isUpcoming = !done && !inProgress && !isNext
  const isLightCloth = isUpcoming || theme === 'is-linen' || theme === 'is-parchment'

  return (
    <button
      type="button"
      className={`rc-monograph-card ${theme} ${done ? 'is-done' : ''} ${inProgress ? 'is-progress' : ''} ${isNext ? 'is-next' : ''} ${isUpcoming ? 'is-upcoming' : ''}`}
      style={{ '--stagger': `${Math.min(index, 7) * 12}ms` }}
      onClick={() => onOpen(unit.id)}
    >
      <span className={`rc-book-spine-groove ${isLightCloth ? '' : 'is-dark'}`} aria-hidden="true" />
      <div className="rc-monograph-inner">
        <div className="rc-monograph-top">
          <span className="rc-monograph-num">{String(editionNum).padStart(2, '0')}</span>
          {done ? (
            <span className="rc-monograph-done" aria-label="Completed">
              <ReadingIcon name="check" size={11} />
            </span>
          ) : isNext ? (
            <span className="rc-monograph-next-dot" aria-label="Up next" />
          ) : null}
        </div>
        <div className="rc-monograph-center">
          <div className="rc-serif rc-monograph-title">{unit.title}</div>
        </div>
        <div className="rc-monograph-foot">
          <div className="rc-monograph-author">{meta.author}</div>
          {meta.year && <div className="rc-monograph-year">{meta.year}</div>}
        </div>
      </div>
    </button>
  )
}

/* --------------------------------------------------------------------------
   INTEGRATED CHECKPOINT & GRADUATION FOLIO CARD
   -------------------------------------------------------------------------- */
function CheckpointFolio({ cpId, isGraduation = false, completedUnits, passedCheckpoints, onOpenCheckpoint, onLockedClick }) {
  const cp = CHECKPOINTS[cpId]
  if (!cp) return null
  const unlocked = isCheckpointUnlocked(cp, completedUnits)
  const passed = passedCheckpoints.includes(cp.id)
  const doneReq = cp.requires.filter((uid) => completedUnits.includes(uid)).length
  const totalReq = cp.requires.length
  const remaining = Math.max(0, totalReq - doneReq)
  const pct = totalReq ? Math.round((doneReq / totalReq) * 100) : 0
  const stateCls = passed ? 'is-passed' : unlocked ? 'is-ready' : 'is-locked'

  return (
    <section
      className={`rc-folio ${isGraduation ? 'is-graduation' : ''} ${stateCls}`}
      aria-label={cp.title}
    >
      <div className="rc-folio-left">
        <span className={`rc-folio-seal ${stateCls}`}>
          {passed ? (
            <ReadingIcon name="check" size={17} />
          ) : unlocked ? (
            <ReadingIcon name={isGraduation ? 'flag' : 'star'} size={17} />
          ) : (
            <ReadingIcon name="lock" size={15} />
          )}
        </span>
        <div style={{ minWidth: 0 }}>
          <div className="rc-folio-kicker">
            {isGraduation ? 'Level Graduation Test' : 'Band Checkpoint'} &middot; No hints
          </div>
          <div className="rc-serif rc-folio-title">{cp.title}</div>
          <div className="rc-folio-sub">
            {passed
              ? 'Passed · Ready for the next band'
              : unlocked
                ? 'All readings complete · Ready whenever you are'
                : `${doneReq} of ${totalReq} readings done · ${remaining} left to unlock`}
          </div>
          {!passed && !unlocked && (
            <div className="rc-folio-bar">
              <div className="rc-folio-bar-fill" style={{ width: `${pct}%` }} />
            </div>
          )}
        </div>
      </div>

      <div className="rc-folio-right">
        <button
          type="button"
          className={passed ? 'rc-btn-outline' : unlocked ? 'rc-btn-blue' : 'rc-btn-ghost'}
          onClick={() => {
            if (!unlocked) {
              onLockedClick(isGraduation)
              return
            }
            onOpenCheckpoint(cp.id)
          }}
        >
          {passed ? 'Retake' : unlocked ? (isGraduation ? 'Start Graduation →' : 'Start Checkpoint →') : `${remaining} left`}
        </button>
      </div>
    </section>
  )
}

/* --------------------------------------------------------------------------
   ONE-TIME MINIMAL INTERMEDIATE WELCOME MODAL (Shown Once, Persisted Forever)
   -------------------------------------------------------------------------- */
function IntermediateIntroModal({ onMarkDone }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onMarkDone()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onMarkDone])

  const modal = (
    <div
      className="rc-intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rc-inter-intro-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onMarkDone()
      }}
    >
      <div className="rc-intro-card">
        <div className="rc-intro-emblem" aria-hidden="true">
          <svg width="34" height="34" viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 10.5C6 9.1 7.1 8 8.5 8H16c1.1 0 2 .9 2 2v17.5c0-1.1-.9-2-2-2H8.5C7.1 25.5 6 24.4 6 23V10.5Z" />
            <path d="M30 10.5C30 9.1 28.9 8 27.5 8H20c-1.1 0-2 .9-2 2v17.5c0-1.1.9-2 2-2h7.5c1.4 0 2.5-1.1 2.5-2.5V10.5Z" />
            <path d="M10.5 13h4M10.5 17h4M21.5 13h4M21.5 17h3" opacity="0.55" />
          </svg>
        </div>

        <h2 id="rc-inter-intro-title" className="rc-serif rc-intro-title">
          Reading is not only books.
        </h2>

        <p className="rc-intro-copy">
          Here you read the everyday English people actually live in: neighborhood threads, civic notices, contracts, letters, essays, and unforgettable stories.
        </p>

        <ul className="rc-intro-list" aria-label="Inside Intermediate">
          <li>
            <span className="rc-intro-part">Part 1</span>
            <span className="rc-intro-desc">Real-life &amp; civic formats</span>
          </li>
          <li>
            <span className="rc-intro-part">Part 2</span>
            <span className="rc-intro-desc">Letters, essays &amp; human voices</span>
          </li>
          <li>
            <span className="rc-intro-part">Part 3</span>
            <span className="rc-intro-desc">True stories, fiction &amp; parables</span>
          </li>
        </ul>

        <div className="rc-intro-foot">
          <button type="button" className="rc-intro-done-btn" onClick={onMarkDone}>
            <ReadingIcon name="check" size={14} />
            <span>Mark as done</span>
          </button>
          <span className="rc-intro-note">Shown once</span>
        </div>
      </div>
    </div>
  )

  return typeof document !== 'undefined' ? createPortal(modal, document.body) : modal
}

/* --------------------------------------------------------------------------
   MAIN LEVEL BOOKSHELF VIEW (Clean Anchored Band Picker, No Redundant Top Level Switcher)
   -------------------------------------------------------------------------- */
export function ReadingShelfView({
  activeLevel,
  selectedModuleId,
  onSelectModule,
  state,
  onDismissIntermediateIntro,
  onOpenHome,
  onOpenLibrary,
  onOpenUnit,
  onOpenCheckpoint,
  onOpenReview,
  onLockedCheckpoint,
}) {
  const [query, setQuery] = useState('')
  const trimmedQuery = query.trim()
  const isAdvanced = activeLevel.id === 'advanced'

  const allLvlUnits = useMemo(
    () => activeLevel.modules.flatMap((m) => m.units),
    [activeLevel],
  )
  const doneCount = useMemo(
    () => allLvlUnits.filter((u) => state.completedUnits.includes(u.id)).length,
    [allLvlUnits, state.completedUnits],
  )
  const nextUnit = useMemo(
    () => allLvlUnits.find((u) => !state.completedUnits.includes(u.id)) || allLvlUnits[0],
    [allLvlUnits, state.completedUnits],
  )

  const activeModule =
    activeLevel.modules.find((m) => m.id === selectedModuleId) || activeLevel.modules[0]

  const searchMatches = useMemo(
    () => getSearchMatches(trimmedQuery, activeLevel.id),
    [trimmedQuery, activeLevel.id],
  )

  // Compute global 1-based edition number within Advanced level for clothbound monographs
  const editionOffset = useMemo(() => {
    let offset = 0
    for (const m of activeLevel.modules) {
      if (m.id === activeModule.id) break
      offset += m.units.length
    }
    return offset
  }, [activeLevel.modules, activeModule.id])

  const modDoneCount = activeModule.units.filter((u) => state.completedUnits.includes(u.id)).length

  return (
    <div className={`rc-shelf-page is-${activeLevel.id} rc-anim-enter`}>
      <div className="rc-shelf-top">
        <div className="rc-shelf-top-left">
          <button type="button" className="rc-back-btn" onClick={onOpenHome}>
            <ReadingIcon name="back" size={15} />
            <span>Reading</span>
          </button>
        </div>

        <div className="rc-shelf-top-right">
          <label className="rc-search-box is-compact" aria-label={`Search ${activeLevel.title}`}>
            <ReadingIcon name="search" size={14} className="rc-search-ico" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${activeLevel.title.toLowerCase()}...`}
              aria-label={`Search ${activeLevel.title}`}
            />
            {trimmedQuery && (
              <button
                type="button"
                className="rc-search-clear"
                aria-label="Clear search"
                onClick={() => setQuery('')}
              >
                <ReadingIcon name="close" size={12} />
              </button>
            )}
          </label>

          <span className="rc-done-counter">
            {doneCount} / {allLvlUnits.length}
          </span>

          {!isAdvanced && (
            <button type="button" className="rc-nav-pill is-subtle" onClick={onOpenReview}>
              <ReadingIcon name="bookmark" size={14} />
              <span>Review</span>
              {state.savedWords.length > 0 && <span className="rc-nav-count">{state.savedWords.length}</span>}
            </button>
          )}
        </div>
      </div>

      {trimmedQuery ? (
        <SearchResultsPanel
          matches={searchMatches}
          completedUnits={state.completedUnits}
          onOpenUnit={onOpenUnit}
          onClear={() => setQuery('')}
        />
      ) : (
        <>
          <div className="rc-band-bar">
            <div className="rc-band-pills" role="tablist" aria-label={`${activeLevel.title} sections`}>
              {activeLevel.modules.map((mod) => {
                const mDone = mod.units.filter((u) => state.completedUnits.includes(u.id)).length
                const isSelected = mod.id === activeModule.id
                const isAllDone = mDone === mod.units.length && mod.units.length > 0
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`rc-band-pill ${isSelected ? 'is-active' : ''} ${isAllDone ? 'is-complete' : ''}`}
                    onClick={() => onSelectModule(mod.id)}
                  >
                    <span>{getShortModuleLabel(mod)}</span>
                    <span className="rc-band-pill-count">
                      {isAllDone ? <ReadingIcon name="check" size={11} /> : `${mDone}/${mod.units.length}`}
                    </span>
                  </button>
                )
              })}
            </div>

            {nextUnit && (
              <button
                type="button"
                className="rc-next-chip"
                onClick={() => onOpenUnit(nextUnit.id)}
                title={`Continue: ${nextUnit.title}`}
              >
                <span className="rc-next-chip-label">{doneCount === 0 ? 'Start' : 'Up next'}</span>
                <span className="rc-next-chip-title">{nextUnit.title}</span>
                <ReadingIcon name="chevron" size={13} />
              </button>
            )}
          </div>

          <div className="rc-band-heading">
            <div>
              <h1 className="rc-serif rc-band-title">{activeModule.title}</h1>
              {activeModule.subtitle && <p className="rc-band-sub">{activeModule.subtitle}</p>}
            </div>
            <span className="rc-band-progress-note">
              {modDoneCount} of {activeModule.units.length} done
            </span>
          </div>

          {activeLevel.id === 'intermediate' && !state.seenIntermediateIntro && onDismissIntermediateIntro && (
            <IntermediateIntroModal onMarkDone={onDismissIntermediateIntro} />
          )}

          {/* Tactile 4-Up Bookshelf Grid */}
          <div
            key={`${activeLevel.id}-${activeModule.id}`}
            className={`rc-shelf-grid is-${activeLevel.id}`}
            role="tabpanel"
            aria-label={activeModule.title}
          >
            {activeModule.units.map((u, idx) => {
              const done = state.completedUnits.includes(u.id)
              const savedPage = state.unitPages?.[u.id] || 0
              const isNext = nextUnit && u.id === nextUnit.id && !done

              if (activeLevel.id === 'elementary') {
                return (
                  <ElementaryBookCard
                    key={u.id}
                    unit={u}
                    index={idx}
                    done={done}
                    savedPage={savedPage}
                    isNext={isNext}
                    onOpen={onOpenUnit}
                  />
                )
              }

              if (activeLevel.id === 'intermediate') {
                return (
                  <IntermediateArtifactCard
                    key={u.id}
                    unit={u}
                    index={idx}
                    done={done}
                    savedPage={savedPage}
                    isNext={isNext}
                    onOpen={onOpenUnit}
                  />
                )
              }

              return (
                <AdvancedMonographCard
                  key={u.id}
                  unit={u}
                  index={idx}
                  editionNum={editionOffset + idx + 1}
                  done={done}
                  savedPage={savedPage}
                  isNext={isNext}
                  onOpen={onOpenUnit}
                />
              )
            })}
          </div>

          <div className="rc-shelf-ledge" aria-hidden="true" />

          {isAdvanced && onOpenLibrary && (
            <section className="rc-folio is-ready rc-grad-shelf-cta" aria-label="Graduation Reading Library">
              <div className="rc-folio-left">
                <span className="rc-folio-seal is-ready">
                  <ReadingIcon name="book" size={17} />
                </span>
                <div>
                  <div className="rc-folio-kicker">Lifelong Reading · 48 Curated Books</div>
                  <div className="rc-serif rc-folio-title">Graduation Reading Library</div>
                  <div className="rc-folio-sub">
                    Ready for full-length books? Browse 48 real English classics, page-turners, essays, and memoirs matched to your reading modes.
                  </div>
                </div>
              </div>
              <div className="rc-folio-right">
                <button type="button" className="rc-btn-primary" onClick={onOpenLibrary}>
                  Open 48-Book Library →
                </button>
              </div>
            </section>
          )}

          {activeModule.afterCheckpoint && (
            <CheckpointFolio
              cpId={activeModule.afterCheckpoint}
              completedUnits={state.completedUnits}
              passedCheckpoints={state.passedCheckpoints}
              onOpenCheckpoint={onOpenCheckpoint}
              onLockedClick={onLockedCheckpoint}
            />
          )}

          {!activeModule.afterCheckpoint && activeLevel.checkpointId && (
            <CheckpointFolio
              cpId={activeLevel.checkpointId}
              isGraduation
              completedUnits={state.completedUnits}
              passedCheckpoints={state.passedCheckpoints}
              onOpenCheckpoint={onOpenCheckpoint}
              onLockedClick={onLockedCheckpoint}
            />
          )}
        </>
      )}
    </div>
  )
}
