import { useEffect, useMemo, useRef, useState } from 'react'
import { getUnitAudioAsset } from './readingCourseData'
import {
  applyUserHighlightsHtml,
  playMessagePopSfx,
  playPageTurnSfx,
  speakReadingText,
  stopReadingSpeech,
  styleVocabHtml,
  wrapSpeakableHtml,
} from './readingSpeech'
import { BookStoryVignette } from './ReadingArtwork'
import { ReadingIcon } from './ReadingIcons'

function ReadActionFooter({ unit, widthClass = '', onBackToLevel, onStartQuiz }) {
  return (
    <div className={`rc-read-footer ${widthClass}`}>
      <div className="rc-read-footer-bar">
        <button type="button" className="rc-link-muted" onClick={onBackToLevel}>
          ← {unit.levelTitle}
        </button>
        <button type="button" className="rc-btn-primary" onClick={onStartQuiz}>
          Check Understanding →
        </button>
      </div>
    </div>
  )
}

function handleVocabDelegate(e, onOpenWord) {
  if (e.detail >= 2) return
  const tok = e.target?.closest?.('.vocab-token')
  if (!tok) return
  const key = tok.getAttribute('data-vocab')
  if (key && onOpenWord) {
    e.stopPropagation()
    onOpenWord(tok, key)
  }
}

function formatRichHtml(rawHtml, state, unitHighlights, searchQuery = '') {
  return wrapSpeakableHtml(
    applyUserHighlightsHtml(styleVocabHtml(rawHtml, state.support), unitHighlights, searchQuery),
  )
}

/* --------------------------------------------------------------------------
   1. ELEMENTARY PHYSICAL HARDCOVER STORYBOOK (All 112 Books across 1A-1..1C)
      Supports Double-Page Physical Book (Front Cover -> Spreads -> Back Cover),
      Single Page, Continuous Scroll, and Reflowable modes via Reading Studio.
   -------------------------------------------------------------------------- */
const BOOK_COVER_PALETTES = {
  rain: {
    bg: '#e7f0f6',
    bgDeep: '#d7e5f0',
    border: '#bfd1df',
    boardA: '#dce7f0',
    boardB: '#cbdbe8',
    spineA: '#2f4961',
    spineB: '#3e5d79',
    spineDark: '#203548',
    ink: '#1d3245',
  },
  sun: {
    bg: '#fbf2da',
    bgDeep: '#f2e3bc',
    border: '#decca0',
    boardA: '#f4e7c6',
    boardB: '#e8d7ae',
    spineA: '#7a5926',
    spineB: '#936d33',
    spineDark: '#5b4018',
    ink: '#382a14',
  },
  sage: {
    bg: '#e6efe5',
    bgDeep: '#d6e5d5',
    border: '#bdcfb9',
    boardA: '#dce8db',
    boardB: '#cadac9',
    spineA: '#2b473b',
    spineB: '#395c4d',
    spineDark: '#1c3229',
    ink: '#1d3128',
  },
  bakery: {
    bg: '#f8ece0',
    bgDeep: '#eedbc9',
    border: '#dbc3ad',
    boardA: '#f2e1d1',
    boardB: '#e6d0bc',
    spineA: '#6f432f',
    spineB: '#87553e',
    spineDark: '#523020',
    ink: '#3b2419',
  },
  berry: {
    bg: '#f6e7e5',
    bgDeep: '#ebd5d2',
    border: '#d9bbb7',
    boardA: '#efdcda',
    boardB: '#e3cac7',
    spineA: '#733538',
    spineB: '#8c4548',
    spineDark: '#542326',
    ink: '#3d1e20',
  },
  linen: {
    bg: '#f5efe2',
    bgDeep: '#e9dfcb',
    border: '#d5c8ae',
    boardA: '#ede4d2',
    boardB: '#e0d5be',
    spineA: '#2d4038',
    spineB: '#3c5349',
    spineDark: '#1e2c26',
    ink: '#21302a',
  },
  dusk: {
    bg: '#e9eaf5',
    bgDeep: '#d9dcf0',
    border: '#c1c6e0',
    boardA: '#dfe1f0',
    boardB: '#cfd2e6',
    spineA: '#31385e',
    spineB: '#414a78',
    spineDark: '#212645',
    ink: '#222742',
  },
}

function getBookStyleVars(palette) {
  const p = BOOK_COVER_PALETTES[palette] || BOOK_COVER_PALETTES.linen
  return {
    '--bk-bg': p.bg,
    '--bk-bg-deep': p.bgDeep,
    '--bk-border': p.border,
    '--bk-board-a': p.boardA,
    '--bk-board-b': p.boardB,
    '--bk-spine-a': p.spineA,
    '--bk-spine-b': p.spineB,
    '--bk-spine-dark': p.spineDark,
    '--bk-ink': p.ink,
  }
}

function BookFrontCover({ unit, coverImg, interactive = true, onOpen }) {
  return (
    <div
      className={`rc-book-cover is-front ${interactive ? 'is-interactive' : ''}`}
      onClick={
        interactive
          ? (e) => {
              if (e.target?.closest?.('[data-no-turn="1"]')) return
              onOpen?.()
            }
          : undefined
      }
    >
      <span className="rc-book-cover-spine-groove is-left" aria-hidden="true" />
      <span className="rc-book-cover-foreedge is-right" aria-hidden="true" />
      <div className="rc-book-cover-frame is-front">
        <div className="rc-book-cover-title-block">
          <h1 className="rc-serif rc-book-cover-title">{unit.title}</h1>
        </div>

        <div className="rc-book-cover-plate-wrap">
          <div className="rc-book-cover-plate">
            {coverImg ? (
              <img src={coverImg} alt={unit.title} draggable={false} />
            ) : (
              <BookStoryVignette seed={unit.id} palette={unit.palette} spreadIndex={0} compact />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function BookBackCover({ interactive = true, onReopenLast }) {
  return (
    <div
      className={`rc-book-cover is-back ${interactive ? 'is-interactive' : ''}`}
      onClick={
        interactive
          ? (e) => {
              if (e.target?.closest?.('[data-no-turn="1"]')) return
              onReopenLast?.()
            }
          : undefined
      }
      title={interactive ? 'Click or drag right to reopen last page' : undefined}
    >
      <span className="rc-book-cover-spine-groove is-right" aria-hidden="true" />
      <span className="rc-book-cover-foreedge is-left" aria-hidden="true" />
    </div>
  )
}

function BookLeftPaper({ unit, page, pageIdx, folioNum, canTurnPrev, onCornerPrev }) {
  return (
    <div className="rc-book-page-inner is-left">
      <div className="rc-book-running-head">
        <span>{unit.title}</span>
      </div>
      <div className="rc-book-plate-wrap">
        <div className="rc-book-plate">
          {page.img ? (
            <img src={page.img} alt={page.artDirection || unit.title} draggable={false} />
          ) : (
            <BookStoryVignette
              seed={unit.id}
              palette={unit.palette}
              spreadIndex={pageIdx + 1}
              compact
            />
          )}
        </div>
      </div>
      <div className="rc-book-folio-row is-left">
        <span className="rc-book-folio">{folioNum}</span>
      </div>
      {canTurnPrev && onCornerPrev && (
        <button
          type="button"
          className="rc-book-corner is-left"
          aria-label="Turn to previous page"
          title="Previous page"
          onClick={(e) => {
            e.stopPropagation()
            onCornerPrev()
          }}
        >
          <span className="rc-book-corner-curl" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

function BookRightPaper({
  page,
  state,
  unitHighlights = [],
  searchQuery = '',
  folioNum,
  textRef = null,
  interactive = true,
  canTurnNext = false,
  nextLabel = 'Turn to next page',
  onCornerNext = null,
}) {
  const isLongProse = (page.plain || '').length > 140
  const html = formatRichHtml(page.html, state, unitHighlights, searchQuery)

  return (
    <div className={`rc-book-page-inner is-right ${isLongProse ? 'is-multi' : ''}`}>
      <div className="rc-book-running-head is-right" aria-hidden="true" />

      <div className={`rc-book-prose-stage ${isLongProse ? '' : 'is-centered'}`}>
        {isLongProse ? (
          <div ref={textRef} className="rc-serif rc-book-multi rc-prose">
            <p dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        ) : (
          <div ref={textRef} className="rc-book-single-wrap">
            <p className="rc-serif rc-book-sentence" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
        )}
      </div>

      <div className="rc-book-folio-row is-right">
        <span className="rc-book-folio">{folioNum}</span>
      </div>

      {interactive && canTurnNext && onCornerNext && (
        <button
          type="button"
          className="rc-book-corner is-right"
          aria-label={nextLabel}
          title={nextLabel}
          onClick={(e) => {
            e.stopPropagation()
            onCornerNext()
          }}
        >
          <span className="rc-book-corner-curl" aria-hidden="true" />
        </button>
      )}
    </div>
  )
}

function PictureBookSpread({
  unit,
  pageIndex,
  state,
  searchQuery = '',
  onPageChange,
  onBookBarState,
  bookAudioActionRef,
  onClearSelection,
  onBackToLevel,
  onStartQuiz,
  onOpenWord,
}) {
  const pages = unit.spreads || []
  const layout = state.readLayout || 'double'
  const textRef = useRef(null)
  const spreadRef = useRef(null)
  const flipTimerRef = useRef(null)
  const rafRef = useRef(null)
  const dragRef = useRef(null)
  const justDraggedRef = useRef(false)

  const totalSpreads = pages.length
  const maxView = totalSpreads + 1

  const [viewIdx, setViewIdx] = useState(() => {
    const saved = Math.max(0, Math.min(totalSpreads - 1, pageIndex || 0))
    return saved > 0 ? saved + 1 : 0
  })
  const [speaking, setSpeaking] = useState(false)
  const [flip, setFlip] = useState(null)

  const unitHighlights = state.highlights?.[unit.id] || []
  const isFrontCover = viewIdx === 0
  const isBackCover = viewIdx === maxView
  const activeSpreadIdx = !isFrontCover && !isBackCover ? viewIdx - 1 : -1
  const activePage = activeSpreadIdx >= 0 ? pages[activeSpreadIdx] : null

  const fullStoryPlain = useMemo(() => pages.map((p) => p.plain).join(' '), [pages])
  const spokenText =
    layout === 'scroll' || layout === 'reflow'
      ? fullStoryPlain
      : isFrontCover
        ? unit.title
        : activePage?.plain || ''

  const clearFlipTimers = () => {
    if (flipTimerRef.current) {
      clearTimeout(flipTimerRef.current)
      flipTimerRef.current = null
    }
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }

  useEffect(() => {
    const saved = Math.max(0, Math.min(pages.length - 1, pageIndex || 0))
    setViewIdx(saved > 0 ? saved + 1 : 0)
    setSpeaking(false)
    setFlip(null)
    clearFlipTimers()
  }, [unit.id])

  // Keep viewIdx aligned when Reading Studio Navigation jumps pageIndex directly
  useEffect(() => {
    if (layout === 'scroll' || layout === 'reflow') return
    if (typeof pageIndex === 'number' && pageIndex >= 0 && pageIndex < totalSpreads) {
      const targetView = pageIndex + 1
      if (viewIdx !== 0 && viewIdx !== maxView && targetView !== viewIdx) {
        setViewIdx(targetView)
      }
    }
  }, [pageIndex])

  useEffect(
    () => () => {
      clearFlipTimers()
      if (bookAudioActionRef) bookAudioActionRef.current = null
      onBookBarState?.(null)
    },
    [],
  )

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const isCompactBook = () => typeof window !== 'undefined' && window.innerWidth <= 780

  const commitView = (nextView) => {
    setViewIdx(nextView)
    if (nextView >= 1 && nextView <= totalSpreads) {
      onPageChange(nextView - 1)
    } else if (nextView === 0) {
      onPageChange(0)
    } else {
      onPageChange(totalSpreads - 1)
    }
  }

  const finishTurn = (dir, fromView, toView, startProgress = 0, durationMs = 540) => {
    clearFlipTimers()
    stopReadingSpeech()
    setSpeaking(false)
    onClearSelection?.()
    if (state.sfxOn !== false) playPageTurnSfx(dir)

    if (prefersReducedMotion() || isCompactBook() || layout !== 'double') {
      setFlip(null)
      commitView(toView)
      return
    }

    setFlip({ dir, fromView, toView, progress: startProgress, animate: false })
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = requestAnimationFrame(() => {
        setFlip({ dir, fromView, toView, progress: 1, animate: true, durationMs })
        flipTimerRef.current = setTimeout(() => {
          commitView(toView)
          setFlip(null)
        }, durationMs + 24)
      })
    })
  }

  const cancelTurn = (dir, fromView, toView, currentProgress) => {
    clearFlipTimers()
    const dur = Math.max(180, Math.round(currentProgress * 320))
    setFlip({ dir, fromView, toView, progress: 0, animate: true, durationMs: dur })
    flipTimerRef.current = setTimeout(() => {
      setFlip(null)
    }, dur + 24)
  }

  const turnNext = () => {
    if (flip) return
    if (viewIdx < maxView) {
      finishTurn('next', viewIdx, viewIdx + 1, 0, 560)
    } else {
      stopReadingSpeech()
      setSpeaking(false)
      onStartQuiz()
    }
  }

  const turnPrev = () => {
    if (flip || viewIdx <= 0) return
    finishTurn('prev', viewIdx, viewIdx - 1, 0, 560)
  }

  const handleListen = (rateOverride = null) => {
    if (!spokenText) return
    if (speaking && rateOverride === null) {
      stopReadingSpeech()
      setSpeaking(false)
      return
    }
    const rate = rateOverride ?? state.speed ?? 1
    const spreadNum = activePage ? activePage.spread : null
    const audioUrl =
      layout === 'scroll' || layout === 'reflow'
        ? getUnitAudioAsset(unit.id, null)
        : isFrontCover
          ? null
          : getUnitAudioAsset(unit.id, spreadNum)

    setSpeaking(true)
    const started = speakReadingText(spokenText, {
      audioUrl,
      container: isFrontCover ? null : textRef.current,
      rate,
      wordHighlight: !isFrontCover && state.wordHighlight,
      onDone: () => setSpeaking(false),
    })
    if (!started) setSpeaking(false)
  }

  if (bookAudioActionRef) {
    bookAudioActionRef.current = handleListen
  }

  useEffect(() => {
    if (!onBookBarState) return
    const label =
      layout === 'scroll' || layout === 'reflow'
        ? `${totalSpreads} spreads`
        : isFrontCover
          ? 'Front cover'
          : isBackCover
            ? 'Back cover'
            : `Spread ${viewIdx} of ${totalSpreads}`
    const pct =
      layout === 'scroll' || layout === 'reflow'
        ? 50
        : isFrontCover
          ? 10
          : isBackCover
            ? 100
            : Math.round(((viewIdx + 0.35) / (totalSpreads + 1.2)) * 100)
    onBookBarState({
      label,
      pct,
      speaking,
      canListen: (layout === 'scroll' || layout === 'reflow' || !isBackCover) && Boolean(spokenText),
      jumpToView: (targetSpreadIdx) => {
        if (targetSpreadIdx < 0) commitView(0)
        else if (targetSpreadIdx >= totalSpreads) commitView(maxView)
        else commitView(targetSpreadIdx + 1)
      },
    })
  }, [viewIdx, totalSpreads, speaking, isFrontCover, isBackCover, spokenText, layout, onBookBarState])

  useEffect(() => {
    if (layout === 'scroll' || layout === 'reflow') return undefined
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        turnNext()
      } else if (e.key === 'ArrowLeft' && viewIdx > 0) {
        e.preventDefault()
        turnPrev()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  /* --- CONTINUOUS SCROLL / REFLOWABLE LAYOUT FOR ELEMENTARY BOOKS --- */
  if (layout === 'scroll' || layout === 'reflow') {
    return (
      <div className="rc-prose-stage rc-anim-enter" onClick={(e) => handleVocabDelegate(e, onOpenWord)}>
        <article className={`rc-paper-sheet ${layout === 'reflow' ? 'is-reflow' : ''}`}>
          <header className="rc-paper-sheet-head">
            <div className="rc-paper-sheet-kicker">
              {unit.moduleTitle}
              {unit.pureFlow ? ' · Pure Flow' : ''}
            </div>
            <h1 className="rc-serif rc-paper-sheet-title">{unit.title}</h1>
          </header>

          <div ref={textRef} className="rc-prose rc-serif rc-scroll-book-body">
            {pages.map((p, idx) => (
              <section key={p.spread || idx} id={`rc-loc-${idx}`} className="rc-scroll-spread-block">
                {layout === 'scroll' && (
                  <div className="rc-scroll-spread-art">
                    {p.img ? (
                      <img src={p.img} alt={p.artDirection || unit.title} />
                    ) : (
                      <BookStoryVignette seed={unit.id} palette={unit.palette} spreadIndex={idx + 1} compact />
                    )}
                  </div>
                )}
                <p
                  dangerouslySetInnerHTML={{
                    __html: formatRichHtml(p.html, state, unitHighlights, searchQuery),
                  }}
                />
              </section>
            ))}
          </div>
        </article>
        <ReadActionFooter unit={unit} onBackToLevel={onBackToLevel} onStartQuiz={onStartQuiz} />
      </div>
    )
  }

  /* --- SINGLE PAGE LAYOUT FOR ELEMENTARY BOOKS --- */
  if (layout === 'single') {
    const safeIdx = Math.max(0, Math.min(totalSpreads - 1, activeSpreadIdx >= 0 ? activeSpreadIdx : 0))
    const cur = pages[safeIdx]
    return (
      <div className="rc-single-book-stage rc-anim-enter" onClick={(e) => handleVocabDelegate(e, onOpenWord)}>
        <article className="rc-single-book-card" style={getBookStyleVars(unit.palette)}>
          <div className="rc-single-book-media">
            {cur.img ? (
              <img src={cur.img} alt={cur.artDirection || unit.title} />
            ) : (
              <BookStoryVignette seed={unit.id} palette={unit.palette} spreadIndex={safeIdx + 1} compact />
            )}
          </div>
          <div ref={textRef} className="rc-single-book-text rc-serif rc-prose">
            <p
              dangerouslySetInnerHTML={{
                __html: formatRichHtml(cur.html, state, unitHighlights, searchQuery),
              }}
            />
          </div>
          <footer className="rc-single-book-foot">
            <button
              type="button"
              className="rc-btn-ghost"
              disabled={safeIdx === 0}
              onClick={() => {
                if (state.sfxOn !== false) playPageTurnSfx('prev')
                commitView(safeIdx)
              }}
            >
              ← Previous
            </button>
            <span className="rc-counter-muted">
              Page {safeIdx + 1} of {totalSpreads}
            </span>
            <button
              type="button"
              className="rc-btn-primary"
              onClick={() => {
                if (safeIdx < totalSpreads - 1) {
                  if (state.sfxOn !== false) playPageTurnSfx('next')
                  commitView(safeIdx + 2)
                } else {
                  onStartQuiz()
                }
              }}
            >
              {safeIdx < totalSpreads - 1 ? 'Next page →' : 'Check Understanding →'}
            </button>
          </footer>
        </article>
      </div>
    )
  }

  /* --- DEFAULT DOUBLE-PAGE PHYSICAL HARDCOVER BOOK --- */
  const handlePointerDown = (e) => {
    if (flip) return
    if (e.button !== undefined && e.button !== 0) return
    if (e.target?.closest?.('button, a, input, .vocab-token, .rc-book-sentence, .rc-book-multi, [data-no-turn="1"]')) return
    const rect = spreadRef.current?.getBoundingClientRect()
    if (!rect || rect.width < 120) return
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: Date.now(),
      width: rect.width,
      active: false,
      dir: null,
      progress: 0,
    }
  }

  const handleSpreadDoubleClick = (e) => {
    if (flip) return
    if (
      e.target?.closest?.(
        '.rc-book-sentence, .rc-book-multi, .rc-book-single-wrap, .rc-prose, button, a, input, [data-no-turn="1"]',
      )
    ) {
      return
    }
    e.preventDefault()
    try {
      window.getSelection?.()?.removeAllRanges?.()
    } catch {
      // Ignore selection clear errors
    }
    if (isFrontCover) {
      turnNext()
      return
    }
    if (isBackCover) {
      turnPrev()
      return
    }
    const rect = spreadRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) {
      turnNext()
      return
    }
    const relX = (e.clientX - rect.left) / rect.width
    if (relX < 0.44) turnPrev()
    else turnNext()
  }

  const handlePointerMove = (e) => {
    const d = dragRef.current
    if (!d || d.pointerId !== e.pointerId) return
    const dx = e.clientX - d.startX
    const dy = e.clientY - d.startY
    if (!d.active) {
      if (Math.abs(dy) > 18 && Math.abs(dy) > Math.abs(dx)) {
        dragRef.current = null
        return
      }
      if (Math.abs(dx) < 12) return
      const dir = dx < 0 ? 'next' : 'prev'
      if (dir === 'next' && viewIdx >= maxView) {
        dragRef.current = null
        return
      }
      if (dir === 'prev' && viewIdx <= 0) {
        dragRef.current = null
        return
      }
      d.active = true
      d.dir = dir
      stopReadingSpeech()
      setSpeaking(false)
      try {
        spreadRef.current?.setPointerCapture?.(e.pointerId)
      } catch {
        // Ignore
      }
    }

    const span = Math.max(180, d.width * 0.52)
    const raw = d.dir === 'next' ? -dx / span : dx / span
    const progress = Math.max(0.02, Math.min(0.98, raw))
    d.progress = progress
    const toView = d.dir === 'next' ? viewIdx + 1 : viewIdx - 1
    setFlip({ dir: d.dir, fromView: viewIdx, toView, progress, animate: false })
  }

  const handlePointerEnd = (e) => {
    const d = dragRef.current
    if (!d || d.pointerId !== e.pointerId) return
    dragRef.current = null
    try {
      spreadRef.current?.releasePointerCapture?.(e.pointerId)
    } catch {
      // Ignore
    }
    if (!d.active) return

    justDraggedRef.current = true
    setTimeout(() => {
      justDraggedRef.current = false
    }, 60)

    const elapsed = Math.max(1, Date.now() - d.startTime)
    const velocity = Math.abs(e.clientX - d.startX) / elapsed
    const toView = d.dir === 'next' ? viewIdx + 1 : viewIdx - 1
    if (d.progress >= 0.2 || velocity >= 0.36) {
      const remDur = Math.max(220, Math.round((1 - d.progress) * 480))
      finishTurn(d.dir, viewIdx, toView, d.progress, remDur)
    } else {
      cancelTurn(d.dir, viewIdx, toView, d.progress)
    }
  }

  const leftOf = (v) => {
    if (v <= 0) return { kind: 'none' }
    if (v >= maxView) return { kind: 'backCover' }
    return { kind: 'leftPage', pageIdx: v - 1 }
  }
  const rightOf = (v) => {
    if (v <= 0) return { kind: 'frontCover' }
    if (v >= maxView) return { kind: 'none' }
    return { kind: 'rightPage', pageIdx: v - 1 }
  }
  const shiftOf = (v) => (v <= 0 ? -25 : 0)
  const showFinishPanel = isBackCover && !flip

  const baseLeft = flip ? (flip.dir === 'prev' ? leftOf(flip.toView) : leftOf(flip.fromView)) : leftOf(viewIdx)
  const baseRight = flip ? (flip.dir === 'next' ? rightOf(flip.toView) : rightOf(flip.fromView)) : rightOf(viewIdx)
  const leafFront = flip ? (flip.dir === 'next' ? rightOf(flip.fromView) : rightOf(flip.toView)) : null
  const leafBack = flip ? (flip.dir === 'next' ? leftOf(flip.toView) : leftOf(flip.fromView)) : null

  const assemblyShift = flip
    ? shiftOf(flip.fromView) + (shiftOf(flip.toView) - shiftOf(flip.fromView)) * flip.progress
    : shiftOf(viewIdx)

  const leafAngle = flip ? (flip.dir === 'next' ? -flip.progress * 180 : -(1 - flip.progress) * 180) : 0
  const turnIntensity = flip ? Math.sin(flip.progress * Math.PI) : 0

  const isCoverLeaf = Boolean(
    flip &&
      (leafFront?.kind === 'frontCover' ||
        leafBack?.kind === 'backCover' ||
        baseLeft.kind === 'none' ||
        baseRight.kind === 'none'),
  )
  const showCenterGutter = baseLeft.kind === 'leftPage' && baseRight.kind === 'rightPage'

  const renderSlotContent = (slot, { interactive, isOnLeaf = false } = {}) => {
    if (!slot || slot.kind === 'none') return null
    if (slot.kind === 'frontCover') {
      return (
        <BookFrontCover
          unit={unit}
          coverImg={unit.thumb || pages[0]?.img || null}
          interactive={interactive}
          onOpen={() => {
            if (justDraggedRef.current) return
            turnNext()
          }}
        />
      )
    }
    if (slot.kind === 'backCover') {
      return (
        <BookBackCover
          interactive={interactive}
          onReopenLast={() => {
            if (justDraggedRef.current) return
            turnPrev()
          }}
        />
      )
    }
    if (slot.kind === 'leftPage') {
      const p = pages[slot.pageIdx]
      const paper = (
        <div className="rc-book-paper is-left">
          <BookLeftPaper
            unit={unit}
            page={p}
            pageIdx={slot.pageIdx}
            folioNum={slot.pageIdx * 2 + 1}
            canTurnPrev={interactive && viewIdx > 0}
            onCornerPrev={turnPrev}
          />
        </div>
      )
      return isOnLeaf && isCoverLeaf ? <div className="rc-book-board-half is-left">{paper}</div> : paper
    }
    if (slot.kind === 'rightPage') {
      const p = pages[slot.pageIdx]
      const isLastSpread = slot.pageIdx === totalSpreads - 1
      const paper = (
        <div className="rc-book-paper is-right">
          <BookRightPaper
            page={p}
            state={state}
            unitHighlights={unitHighlights}
            searchQuery={searchQuery}
            folioNum={slot.pageIdx * 2 + 2}
            textRef={interactive && !isOnLeaf ? textRef : null}
            interactive={interactive}
            canTurnNext={interactive}
            nextLabel={isLastSpread ? 'Close book to back cover' : 'Turn to next page'}
            onCornerNext={turnNext}
          />
        </div>
      )
      return isOnLeaf && isCoverLeaf ? <div className="rc-book-board-half is-right">{paper}</div> : paper
    }
    return null
  }

  const prevBtnLabel = isBackCover ? '← Last page' : viewIdx === 1 ? '← Front cover' : '← Previous'
  const nextBtnLabel = isFrontCover
    ? 'Open book →'
    : viewIdx === totalSpreads
      ? 'Close book →'
      : isBackCover
        ? 'Check Understanding →'
        : 'Next page →'

  const statusHint = isFrontCover
    ? 'Click or drag cover to open'
    : isBackCover
      ? 'Back cover'
      : `Spread ${viewIdx} of ${totalSpreads}`

  const spreadAriaLabel = isFrontCover
    ? `${unit.title}, front cover`
    : isBackCover
      ? `${unit.title}, back cover`
      : `${unit.title}, spread ${viewIdx} of ${totalSpreads}`

  const bookThemeVars = getBookStyleVars(unit.palette)

  return (
    <div className="rc-book-stage rc-anim-enter" onClick={(e) => handleVocabDelegate(e, onOpenWord)}>
      <div className="rc-book-viewport">
        <div
          className={`rc-book-assembly ${flip ? 'is-turning' : ''} ${flip?.animate ? 'is-animating' : ''} ${isFrontCover ? 'is-front-closed' : ''} ${isBackCover ? 'is-back-closed' : ''}`}
          style={{
            ...bookThemeVars,
            transform: `translateX(${assemblyShift.toFixed(2)}%)`,
            transitionDuration: flip?.animate ? `${flip.durationMs || 560}ms` : '0ms',
          }}
        >
          <article
            ref={spreadRef}
            className="rc-book-spread"
            aria-label={spreadAriaLabel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onDoubleClick={handleSpreadDoubleClick}
          >
            <div
              className={`rc-book-slot is-left ${baseLeft.kind === 'none' ? 'is-empty' : ''} ${baseLeft.kind === 'leftPage' ? 'rc-book-board-half is-left' : ''} ${baseLeft.kind === 'backCover' ? 'is-cover-slot' : ''}`}
            >
              {baseLeft.kind === 'leftPage' && <span className="rc-book-edge-stack is-left" aria-hidden="true" />}
              {renderSlotContent(baseLeft, { interactive: !flip })}
              {flip && baseLeft.kind !== 'none' && (
                <div
                  className="rc-book-cast-shadow is-left"
                  style={{ opacity: Number((turnIntensity * (flip.dir === 'next' ? 0.36 : 0.24)).toFixed(3)) }}
                  aria-hidden="true"
                />
              )}
            </div>

            {showCenterGutter && <div className="rc-book-gutter" aria-hidden="true" />}

            <div
              className={`rc-book-slot is-right ${baseRight.kind === 'none' && !showFinishPanel ? 'is-empty' : ''} ${baseRight.kind === 'rightPage' ? 'rc-book-board-half is-right' : ''} ${baseRight.kind === 'frontCover' ? 'is-cover-slot' : ''} ${showFinishPanel ? 'is-finish-slot' : ''}`}
            >
              {baseRight.kind === 'rightPage' && <span className="rc-book-edge-stack is-right" aria-hidden="true" />}
              {renderSlotContent(baseRight, { interactive: !flip })}
              {showFinishPanel && (
                <aside className="rc-book-finish-panel rc-anim-enter" data-no-turn="1" aria-label="Finished reading">
                  <span className="rc-book-finish-kicker">Finished</span>
                  <h2 className="rc-serif rc-book-finish-title">{unit.title}</h2>
                  <div className="rc-book-finish-actions">
                    <button
                      type="button"
                      className="rc-btn-primary rc-book-finish-cta"
                      onClick={() => {
                        stopReadingSpeech()
                        setSpeaking(false)
                        onStartQuiz()
                      }}
                    >
                      Check Understanding →
                    </button>
                    <button
                      type="button"
                      className="rc-book-finish-link"
                      onClick={() => {
                        if (!flip) finishTurn('prev', viewIdx, 0, 0, 600)
                      }}
                    >
                      Read again
                    </button>
                  </div>
                </aside>
              )}
              {flip && baseRight.kind !== 'none' && (
                <div
                  className="rc-book-cast-shadow is-right"
                  style={{ opacity: Number((turnIntensity * (flip.dir === 'next' ? 0.24 : 0.36)).toFixed(3)) }}
                  aria-hidden="true"
                />
              )}
            </div>

            {flip && (
              <div
                className={`rc-book-leaf ${isCoverLeaf ? 'is-cover-leaf' : 'is-inner-leaf'} ${flip.animate ? 'is-animating' : ''}`}
                style={{
                  transform: `translateZ(1px) rotateY(${leafAngle.toFixed(2)}deg)`,
                  transitionDuration: flip.animate ? `${flip.durationMs || 560}ms` : '0ms',
                }}
                aria-hidden="true"
              >
                <div className={`rc-book-leaf-face is-front ${leafFront?.kind === 'frontCover' ? 'is-cover-face' : ''}`}>
                  {renderSlotContent(leafFront, { interactive: false, isOnLeaf: true })}
                  <div
                    className="rc-book-leaf-shade is-front"
                    style={{ opacity: Number((turnIntensity * 0.42).toFixed(3)) }}
                  />
                </div>
                <div className={`rc-book-leaf-face is-back ${leafBack?.kind === 'backCover' ? 'is-cover-face' : ''}`}>
                  {renderSlotContent(leafBack, { interactive: false, isOnLeaf: true })}
                  <div
                    className="rc-book-leaf-shade is-back"
                    style={{ opacity: Number((turnIntensity * 0.42).toFixed(3)) }}
                  />
                </div>
              </div>
            )}
          </article>
        </div>
      </div>

      <div className="rc-book-controls" data-no-turn="1">
        <button type="button" className="rc-btn-ghost" disabled={isFrontCover || Boolean(flip)} onClick={turnPrev}>
          {prevBtnLabel}
        </button>

        <div className="rc-book-dots" aria-label={statusHint}>
          {Array.from({ length: maxView + 1 }, (_, idx) => {
            const isCoverDot = idx === 0 || idx === maxView
            const dotLabel = idx === 0 ? 'Front cover' : idx === maxView ? 'Back cover' : `Spread ${idx}`
            return (
              <button
                key={idx}
                type="button"
                className={`rc-book-dot ${isCoverDot ? 'is-cover-dot' : ''} ${idx === viewIdx ? 'is-active' : ''}`}
                aria-label={`Go to ${dotLabel}`}
                title={dotLabel}
                aria-current={idx === viewIdx ? 'page' : undefined}
                onClick={() => {
                  if (flip || idx === viewIdx) return
                  finishTurn(idx > viewIdx ? 'next' : 'prev', viewIdx, idx, 0, 560)
                }}
              />
            )
          })}
          <span className="rc-book-turn-hint">{statusHint}</span>
        </div>

        {isBackCover ? (
          <span className="rc-book-controls-spacer" aria-hidden="true" />
        ) : (
          <button type="button" className="rc-btn-primary" disabled={Boolean(flip)} onClick={turnNext}>
            {nextBtnLabel}
          </button>
        )}
      </div>
    </div>
  )
}

/* --------------------------------------------------------------------------
   2. INTERMEDIATE PART 1: AUTHENTIC REAL-WORLD CIVIC & DIGITAL FORMATS (22 Units)
   -------------------------------------------------------------------------- */
function getP1ContainerKind(format) {
  const f = String(format || '').toLowerCase()
  if (f === 'group-chat') return 'chat'
  if (f === 'forum-thread' || f === 'commuter-thread') return 'forum'
  if (f === 'email-spiral') return 'email'
  if (f === 'review-war' || f === 'weird-reviews-memes') return 'reviews'
  if (f === 'receipt-breakdown' || f === 'scam-breakdown' || f === 'claim-battle') return 'receipt'
  if (f === 'official-letter-decoded' || f === 'court-appeal' || f === 'lease-battle') return 'official'
  if (f === 'memo-vs-slack' || f === 'union-flyer-vs-email' || f === 'clickbait-vs-study') return 'contrast'
  if (f === 'town-hall-transcript' || f === 'customs-interview') return 'transcript'
  return 'editorial'
}

/* --- Reddit-Style Nested Thread Helpers & Persona Avatars --- */
const REDDIT_PERSONAS = {
  Derek_402: { bg: '#2f5270', kind: 'cap' },
  CarolFromCorner: { bg: '#2f6a52', kind: 'glasses' },
  NightShift_Nora: { bg: '#25707a', kind: 'nurse' },
  MikeThePlumber: { bg: '#48587a', kind: 'wrench' },
  PopcornWatcher99: { bg: '#b0711d', kind: 'popcorn' },
  Brenda_CivicWatch: { bg: '#6e476e', kind: 'book' },
  PostalPaul_14: { bg: '#a44a38', kind: 'mail' },
  SirClucks_402: { bg: '#c0591c', kind: 'rooster' },
  Samira: { bg: '#b85c2b', kind: 'citrus' },
  Marco: { bg: '#8a5a36', kind: 'bread' },
  TapWaterChampion: { bg: '#376a8c', kind: 'drop' },
  Toby: { bg: '#495a73', kind: 'truck' },
  Arthur: { bg: '#5a526e', kind: 'wrench' },
  Nadia: { bg: '#346d4c', kind: 'leaf' },
  '@Car4_Nadia': { bg: '#365878', kind: 'train' },
  '@BikeKen': { bg: '#2d6e5a', kind: 'bike' },
  '@ArchitectTessa': { bg: '#6c4d73', kind: 'compass' },
  '@PolicySam': { bg: '#526278', kind: 'chart' },
  'Train PA System': { bg: '#4b5563', kind: 'speaker' },
  CoffeeInCar3: { bg: '#6e4b3a', kind: 'coffee' },
}

const FALLBACK_AVATAR_COLORS = ['#355c7d', '#2f6d58', '#8c5a3c', '#6b4c70', '#3d6b7c', '#9a5b2c']

function hashSpeaker(name) {
  let h = 0
  const s = String(name || '')
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

function formatRedditHandle(speaker) {
  const clean = String(speaker || 'neighbor').trim().replace(/^@/, '')
  if (!clean) return 'u/neighbor'
  return `u/${clean.replace(/\s+/g, '_')}`
}

function RedditPersonaAvatar({ speaker, size = 28 }) {
  const preset = REDDIT_PERSONAS[speaker]
  const bg = preset?.bg || FALLBACK_AVATAR_COLORS[hashSpeaker(speaker) % FALLBACK_AVATAR_COLORS.length]
  const kind = preset?.kind || 'initials'
  const initials = String(speaker || '?')
    .replace(/^@/, '')
    .replace(/[^A-Za-z0-9 ]/g, ' ')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('') || 'U'

  const glyph = () => {
    const p = {
      width: Math.round(size * 0.58),
      height: Math.round(size * 0.58),
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 2,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    }
    if (kind === 'rooster') {
      return (
        <svg {...p}>
          <path d="M9 5c0-1.5 1.5-2 2.5-1 .6-1.3 2.5-1.3 3 0 1-.8 2.5 0 2 1.5" />
          <path d="M8 10c0-3 2.2-5 5-5s5 2 5 5c0 2.5-1.2 4.5-3 5.5V19H9v-3.5C8.3 14.3 8 12.2 8 10Z" />
          <path d="M18 10l3 1.2-3 1.3" />
          <circle cx="14.5" cy="9.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      )
    }
    if (kind === 'nurse') {
      return (
        <svg {...p}>
          <path d="M12 6v12M6 12h12" strokeWidth="2.6" />
        </svg>
      )
    }
    if (kind === 'popcorn') {
      return (
        <svg {...p}>
          <path d="M6 10h12l-1.5 10h-9L6 10Z" />
          <path d="M7.5 10a2.5 2.5 0 0 1 2.2-3.5 2.6 2.6 0 0 1 4.6 0A2.5 2.5 0 0 1 16.5 10" />
          <path d="M10 10l.5 10M14 10l-.5 10" />
        </svg>
      )
    }
    if (kind === 'mail') {
      return (
        <svg {...p}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      )
    }
    if (kind === 'wrench') {
      return (
        <svg {...p}>
          <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-4.8 4.8a1.5 1.5 0 0 0 2.1 2.1l4.8-4.8a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.3-2.3Z" />
        </svg>
      )
    }
    if (kind === 'glasses') {
      return (
        <svg {...p}>
          <circle cx="7.5" cy="12" r="3.2" />
          <circle cx="16.5" cy="12" r="3.2" />
          <path d="M10.7 12h2.6" />
        </svg>
      )
    }
    if (kind === 'book') {
      return (
        <svg {...p}>
          <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v16H6.5A2.5 2.5 0 0 1 4 17.5v-11Z" />
          <path d="M20 6.5A2.5 2.5 0 0 0 17.5 4H12v16h5.5a2.5 2.5 0 0 0 2.5-2.5v-11Z" />
        </svg>
      )
    }
    if (kind === 'cap') {
      return (
        <svg {...p}>
          <path d="M4 13a8 8 0 0 1 16 0H4Z" />
          <path d="M3 13h18l1.5 2H4.5" />
          <circle cx="12" cy="17.5" r="2.5" />
        </svg>
      )
    }
    if (kind === 'drop') {
      return (
        <svg {...p}>
          <path d="M12 3.5C8.5 8.5 6.5 11.4 6.5 14.3a5.5 5.5 0 1 0 11 0c0-2.9-2-5.8-5.5-10.8Z" />
        </svg>
      )
    }
    if (kind === 'coffee') {
      return (
        <svg {...p}>
          <path d="M5 9h10v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z" />
          <path d="M15 10h2a2.2 2.2 0 1 1 0 4.4h-2" />
          <path d="M8 5.5v1.5M12 5.5v1.5" />
        </svg>
      )
    }
    if (kind === 'speaker') {
      return (
        <svg {...p}>
          <path d="M4 10h4l6-4v12l-6-4H4v-4Z" />
          <path d="M17.5 9.5a4 4 0 0 1 0 5" />
        </svg>
      )
    }
    if (kind === 'bike') {
      return (
        <svg {...p}>
          <circle cx="6.5" cy="16.5" r="3" />
          <circle cx="17.5" cy="16.5" r="3" />
          <path d="M6.5 16.5L11 9h4l2.5 7.5M11 9l2 7.5" />
        </svg>
      )
    }
    if (kind === 'train') {
      return (
        <svg {...p}>
          <rect x="6" y="4" width="12" height="13" rx="3" />
          <path d="M6 11h12M9 17l-1.5 3M15 17l1.5 3" />
          <circle cx="9.5" cy="14" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="14" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      )
    }
    if (kind === 'compass') {
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8" />
          <polygon points="15 9 13 13 9 15 11 11 15 9" fill="currentColor" stroke="none" />
        </svg>
      )
    }
    if (kind === 'chart') {
      return (
        <svg {...p}>
          <path d="M6 18v-5M12 18V8M18 18v-8" strokeWidth="2.4" />
        </svg>
      )
    }
    if (kind === 'citrus') {
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="7.5" />
          <path d="M12 4.5v15M4.5 12h15M6.7 6.7l10.6 10.6" />
        </svg>
      )
    }
    if (kind === 'bread') {
      return (
        <svg {...p}>
          <path d="M5 12c0-3.8 3.1-6.5 7-6.5s7 2.7 7 6.5v4.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V12Z" />
          <path d="M9 8.5l1.5 2.5M13.5 8.5L15 11" />
        </svg>
      )
    }
    if (kind === 'truck') {
      return (
        <svg {...p}>
          <path d="M3 8h11v8H3V8Z" />
          <path d="M14 11h4l3 3v2h-7v-5Z" />
          <circle cx="7.5" cy="17.5" r="1.5" />
          <circle cx="17.5" cy="17.5" r="1.5" />
        </svg>
      )
    }
    if (kind === 'leaf') {
      return (
        <svg {...p}>
          <path d="M19 5c-7 0-12 4-13 12 8-1 13-6 13-12Z" />
          <path d="M6 17l5-5" />
        </svg>
      )
    }
    return <span className="rc-rd-avatar-initials">{initials}</span>
  }

  return (
    <span
      className="rc-rd-avatar"
      style={{ background: bg, width: size, height: size }}
      aria-hidden="true"
    >
      {glyph()}
    </span>
  )
}

function buildRedditTree(commentBlocks) {
  const roots = []
  const stack = []
  commentBlocks.forEach((b) => {
    const d = Math.max(0, Number(b.depth || 0))
    const node = { block: b, children: [] }
    while (stack.length > 0 && stack[stack.length - 1].depth >= d) {
      stack.pop()
    }
    if (stack.length === 0) {
      roots.push(node)
    } else {
      stack[stack.length - 1].node.children.push(node)
    }
    stack.push({ depth: d, node })
  })
  return roots
}

function countRedditSubtree(node) {
  return 1 + node.children.reduce((acc, ch) => acc + countRedditSubtree(ch), 0)
}

function RedditVoteControl({ baseVotes, voteDir, onVote, compact = false }) {
  const score = (typeof baseVotes === 'number' ? baseVotes : 12) + voteDir
  return (
    <div className={`rc-rd-vote ${compact ? 'is-compact' : ''} ${voteDir === 1 ? 'is-up' : voteDir === -1 ? 'is-down' : ''}`}>
      <button
        type="button"
        className={`rc-rd-vote-btn is-up ${voteDir === 1 ? 'is-active' : ''}`}
        aria-label="Upvote"
        aria-pressed={voteDir === 1}
        onClick={() => onVote(voteDir === 1 ? 0 : 1)}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4l-8 9h5v7h6v-7h5l-8-9Z" fill={voteDir === 1 ? 'currentColor' : 'none'} />
        </svg>
      </button>
      <span className={`rc-rd-vote-score ${score < 0 ? 'is-neg' : ''}`}>{score}</span>
      <button
        type="button"
        className={`rc-rd-vote-btn is-down ${voteDir === -1 ? 'is-active' : ''}`}
        aria-label="Downvote"
        aria-pressed={voteDir === -1}
        onClick={() => onVote(voteDir === -1 ? 0 : -1)}
      >
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20l8-9h-5V4H9v7H4l8 9Z" fill={voteDir === -1 ? 'currentColor' : 'none'} />
        </svg>
      </button>
    </div>
  )
}

function RedditCommentNode({
  node,
  depth = 0,
  votesMap,
  collapsedMap,
  onVote,
  onToggleCollapse,
  state,
  unitHighlights,
  searchQuery,
}) {
  const b = node.block
  const isCollapsed = Boolean(collapsedMap[b.index])
  const voteDir = votesMap[b.index] || 0
  const hiddenCount = countRedditSubtree(node)
  const childReplies = hiddenCount - 1
  const handle = formatRedditHandle(b.speaker)

  if (isCollapsed) {
    return (
      <div id={`rc-loc-${b.index}`} className={`rc-rd-node is-collapsed is-depth-${Math.min(depth, 3)}`}>
        <button
          type="button"
          className="rc-rd-collapsed-bar"
          onClick={() => onToggleCollapse(b.index)}
        >
          <span className="rc-rd-plus" aria-hidden="true">+</span>
          <RedditPersonaAvatar speaker={b.speaker} size={20} />
          <strong className="rc-rd-author">{handle}</strong>
          {b.isOp && <span className="rc-rd-op-tag">OP</span>}
          {b.flair && <span className="rc-rd-user-flair">{b.flair}</span>}
          {b.timestamp && <time className="rc-rd-time">{b.timestamp}</time>}
          <span className="rc-rd-hidden-meta">
            ({hiddenCount} {hiddenCount === 1 ? 'comment' : 'comments'} hidden)
          </span>
        </button>
      </div>
    )
  }

  return (
    <div id={`rc-loc-${b.index}`} className={`rc-rd-node is-depth-${Math.min(depth, 3)}`}>
      <div className="rc-rd-comment-head">
        <RedditPersonaAvatar speaker={b.speaker} size={28} />
        <div className="rc-rd-author-line">
          <strong className="rc-rd-author" title={b.role || b.speaker}>
            {handle}
          </strong>
          {b.isOp && <span className="rc-rd-op-tag">OP</span>}
          {b.flair && (
            <span className="rc-rd-user-flair" title={b.role || b.flair}>
              {b.flair}
            </span>
          )}
          {b.timestamp && (
            <>
              <span className="rc-rd-dot" aria-hidden="true">·</span>
              <time className="rc-rd-time">{b.timestamp}</time>
            </>
          )}
        </div>
      </div>

      <div className="rc-rd-branch-grid">
        <button
          type="button"
          className="rc-rd-rail-btn"
          aria-label={`Collapse thread by ${handle}`}
          title="Collapse thread"
          onClick={() => onToggleCollapse(b.index)}
        >
          <span className="rc-rd-rail-line" aria-hidden="true" />
        </button>

        <div className="rc-rd-branch-main">
          <div className="rc-rd-body-wrap">
            <div className="rc-prose">
              <p
                className="rc-rd-body"
                dangerouslySetInnerHTML={{
                  __html: formatRichHtml(b.html, state, unitHighlights, searchQuery),
                }}
              />
            </div>
          </div>

          <div className="rc-rd-comment-foot">
            <RedditVoteControl
              baseVotes={b.votes}
              voteDir={voteDir}
              onVote={(dir) => onVote(b.index, dir)}
              compact
            />
            <button
              type="button"
              className="rc-rd-foot-btn"
              onClick={() => onToggleCollapse(b.index)}
            >
              {childReplies > 0 ? `Hide ${childReplies} ${childReplies === 1 ? 'reply' : 'replies'}` : 'Collapse'}
            </button>
          </div>

          {node.children.length > 0 && (
            <div className="rc-rd-children">
              {node.children.map((child) => (
                <RedditCommentNode
                  key={child.block.index}
                  node={child}
                  depth={depth + 1}
                  votesMap={votesMap}
                  collapsedMap={collapsedMap}
                  onVote={onVote}
                  onToggleCollapse={onToggleCollapse}
                  state={state}
                  unitHighlights={unitHighlights}
                  searchQuery={searchQuery}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function RedditForumView({
  unit,
  state,
  searchQuery,
  unitHighlights,
  speaking,
  onListen,
  containerRef,
}) {
  const [votesMap, setVotesMap] = useState({})
  const [collapsedMap, setCollapsedMap] = useState({})

  useEffect(() => {
    setVotesMap({})
    setCollapsedMap({})
  }, [unit.id])

  const opBlock = unit.blocks?.[0] || null
  const commentBlocks = useMemo(() => (unit.blocks || []).slice(1), [unit.blocks])
  const commentTree = useMemo(() => buildRedditTree(commentBlocks), [commentBlocks])
  const collapsedCount = Object.values(collapsedMap).filter(Boolean).length
  const subredditName = unit.subreddit || 'r/NeighborhoodBoard'

  const handleVote = (idx, dir) => {
    setVotesMap((prev) => ({ ...prev, [idx]: dir }))
  }

  const handleToggleCollapse = (idx) => {
    setCollapsedMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  const handleExpandAll = () => setCollapsedMap({})

  return (
    <article ref={containerRef} className="rc-native-shell is-reddit" aria-label={`${subredditName}: ${unit.title}`}>
      {opBlock && (
        <section id={`rc-loc-${opBlock.index}`} className="rc-rd-op">
          <div className="rc-rd-op-top">
            <div className="rc-rd-sub-row">
              <span className="rc-rd-sub-icon" aria-hidden="true">r/</span>
              <div className="rc-rd-sub-meta">
                <div className="rc-rd-sub-line">
                  <strong className="rc-rd-sub-name">{subredditName}</strong>
                  {opBlock.timestamp && (
                    <>
                      <span className="rc-rd-dot" aria-hidden="true">·</span>
                      <time className="rc-rd-time">{opBlock.timestamp}</time>
                    </>
                  )}
                </div>
                <div className="rc-rd-posted-by">
                  <span>Posted by {formatRedditHandle(opBlock.speaker)}</span>
                  {opBlock.flair && <span className="rc-rd-user-flair">{opBlock.flair}</span>}
                </div>
              </div>
            </div>

            <button
              type="button"
              className={`rc-pill-soft-blue ${speaking ? 'is-speaking' : ''}`}
              onClick={() => onListen(null)}
            >
              <ReadingIcon name={speaking ? 'stop' : 'speaker'} size={13} />
              <span>{speaking ? 'Stop audio' : 'Listen'}</span>
            </button>
          </div>

          <div className="rc-rd-title-row">
            <h1 className="rc-serif rc-rd-title">{unit.title}</h1>
            {unit.postFlair && <span className="rc-rd-post-flair">{unit.postFlair}</span>}
          </div>

          <div className="rc-rd-body-wrap is-op">
            <div className="rc-prose">
              <p
                className="rc-rd-body"
                dangerouslySetInnerHTML={{
                  __html: formatRichHtml(opBlock.html, state, unitHighlights, searchQuery),
                }}
              />
            </div>
          </div>

          <div className="rc-rd-op-actions">
            <RedditVoteControl
              baseVotes={opBlock.votes}
              voteDir={votesMap[opBlock.index] || 0}
              onVote={(dir) => handleVote(opBlock.index, dir)}
            />
            <span className="rc-rd-stat-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12a8.5 8.5 0 0 1-12.5 7.5L3 21l1.6-4.8A8.5 8.5 0 1 1 21 12Z" />
              </svg>
              <span>{commentBlocks.length} Comments</span>
            </span>
          </div>
        </section>
      )}

      <div className="rc-rd-sort-bar">
        <span className="rc-rd-sort-label">Sorted by: <strong>Best</strong></span>
        {collapsedCount > 0 && (
          <button type="button" className="rc-rd-expand-btn" onClick={handleExpandAll}>
            Expand all threads ({collapsedCount})
          </button>
        )}
      </div>

      <div className="rc-rd-thread" aria-label="Nested comments">
        {commentTree.map((rootNode) => (
          <RedditCommentNode
            key={rootNode.block.index}
            node={rootNode}
            depth={0}
            votesMap={votesMap}
            collapsedMap={collapsedMap}
            onVote={handleVote}
            onToggleCollapse={handleToggleCollapse}
            state={state}
            unitHighlights={unitHighlights}
            searchQuery={searchQuery}
          />
        ))}
      </div>
    </article>
  )
}

function InterPart1NativeView({
  unit,
  state,
  searchQuery = '',
  bookAudioActionRef,
  onBookBarState,
  onBackToLevel,
  onStartQuiz,
  onOpenWord,
}) {
  const containerRef = useRef(null)
  const [speaking, setSpeaking] = useState(false)
  const [revealedCount, setRevealedCount] = useState(unit.blocks.length)
  const kind = getP1ContainerKind(unit.format)
  const unitHighlights = state.highlights?.[unit.id] || []

  useEffect(() => {
    setSpeaking(false)
    setRevealedCount(kind === 'chat' ? Math.min(2, unit.blocks.length) : unit.blocks.length)
  }, [unit.id, kind])

  const fullPlain = useMemo(
    () => (unit.blocks || []).map((b) => `${b.speaker ? `${b.speaker}: ` : ''}${b.plain}`).join(' '),
    [unit.blocks],
  )

  const handleListen = (rateOverride = null) => {
    if (speaking && rateOverride === null) {
      stopReadingSpeech()
      setSpeaking(false)
      return
    }
    const rate = rateOverride ?? state.speed ?? 1
    setSpeaking(true)
    const started = speakReadingText(fullPlain, {
      audioUrl: getUnitAudioAsset(unit.id),
      container: containerRef.current,
      rate,
      wordHighlight: state.wordHighlight,
      onDone: () => setSpeaking(false),
    })
    if (!started) setSpeaking(false)
  }

  if (bookAudioActionRef) bookAudioActionRef.current = handleListen

  useEffect(() => {
    onBookBarState?.({
      label: unit.formatLabel || 'Real-World Format',
      pct: 55,
      speaking,
      canListen: Boolean(fullPlain),
    })
    return () => onBookBarState?.(null)
  }, [unit.id, unit.formatLabel, speaking, fullPlain, onBookBarState])

  // Determine alternating chat alignment by speaker
  const firstSpeaker = unit.blocks?.[0]?.speaker || ''

  return (
    <div className="rc-prose-stage rc-anim-enter" onClick={(e) => handleVocabDelegate(e, onOpenWord)}>
      <div className="rc-context-banner">
        <span className="rc-context-pill">{unit.formatLabel}</span>
        {unit.cluster && <span className="rc-context-cluster">{unit.cluster}</span>}
        <p>{unit.contextCard}</p>
      </div>

      {kind === 'forum' ? (
        <RedditForumView
          unit={unit}
          state={state}
          searchQuery={searchQuery}
          unitHighlights={unitHighlights}
          speaking={speaking}
          onListen={handleListen}
          containerRef={containerRef}
        />
      ) : (
        <article ref={containerRef} className={`rc-native-shell is-${kind}`}>
          <header className={`rc-native-head is-${kind}`}>
            <div className="rc-native-head-top">
              <span className="rc-native-badge">{unit.formatLabel}</span>
              <button
                type="button"
                className={`rc-pill-soft-blue ${speaking ? 'is-speaking' : ''}`}
                onClick={() => handleListen(null)}
              >
                <ReadingIcon name={speaking ? 'stop' : 'speaker'} size={13} />
                <span>{speaking ? 'Stop audio' : 'Listen'}</span>
              </button>
            </div>
            <h1 className="rc-serif rc-native-title">{unit.title}</h1>
          </header>

          <div className={`rc-native-body is-${kind}`}>
            {kind === 'chat' ? (
              <div className="rc-chat-stream">
                {unit.blocks.slice(0, revealedCount).map((b, i) => {
                  const isSelf = b.speaker === firstSpeaker && i > 0 ? false : i % 2 === 1
                  return (
                    <div key={i} id={`rc-loc-${i}`} className={`rc-chat-row ${isSelf ? 'is-right' : 'is-left'}`}>
                      <div className="rc-chat-meta">
                        <strong>{b.speaker}</strong>
                        {b.role && <span>{b.role}</span>}
                        {b.timestamp && <time>{b.timestamp}</time>}
                      </div>
                      <div
                        className={`rc-msg-bubble ${isSelf ? 'is-self' : 'is-other'}`}
                        dangerouslySetInnerHTML={{
                          __html: formatRichHtml(b.html, state, unitHighlights, searchQuery),
                        }}
                      />
                    </div>
                  )
                })}
                {revealedCount < unit.blocks.length && (
                  <div className="rc-chat-reveal-bar">
                    <button
                      type="button"
                      className="rc-btn-outline"
                      onClick={() => {
                        if (state.sfxOn !== false) playMessagePopSfx(revealedCount % 2 === 1)
                        setRevealedCount((c) => Math.min(unit.blocks.length, c + 1))
                      }}
                    >
                      Next message ({revealedCount}/{unit.blocks.length}) →
                    </button>
                    <button
                      type="button"
                      className="rc-link-muted"
                      onClick={() => setRevealedCount(unit.blocks.length)}
                    >
                      Show all
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className={`rc-blocks-stack is-${kind}`}>
                {unit.blocks.map((b, i) => {
                  const labelLower = String(b.label || '').toLowerCase()
                  const isDecoded =
                    labelLower.includes('plain') ||
                    labelLower.includes('decode') ||
                    labelLower.includes('reality') ||
                    labelLower.includes('slack') ||
                    labelLower.includes('study') ||
                    labelLower.includes('verdict')
                  return (
                    <section
                      key={i}
                      id={`rc-loc-${i}`}
                      className={`rc-native-block is-${kind} ${isDecoded ? 'is-decoded' : ''}`}
                    >
                      <div className="rc-native-block-head">
                        <div className="rc-native-speaker-wrap">
                          {kind === 'reviews' && i % 2 === 0 && <span className="rc-review-stars">★☆☆☆☆</span>}
                          <strong className="rc-native-speaker">{b.speaker}</strong>
                          {b.role && <span className="rc-native-role">{b.role}</span>}
                        </div>
                        <div className="rc-native-block-right">
                          {b.label && <span className={`rc-native-label ${isDecoded ? 'is-decoded' : ''}`}>{b.label}</span>}
                          {b.timestamp && <time className="rc-native-time">{b.timestamp}</time>}
                        </div>
                      </div>
                      <div className="rc-prose">
                        <p
                          className="rc-native-block-text"
                          dangerouslySetInnerHTML={{
                            __html: formatRichHtml(b.html, state, unitHighlights, searchQuery),
                          }}
                        />
                      </div>
                    </section>
                  )
                })}
              </div>
            )}
          </div>
        </article>
      )}

      <ReadActionFooter unit={unit} onBackToLevel={onBackToLevel} onStartQuiz={onStartQuiz} />
    </div>
  )
}

/* --------------------------------------------------------------------------
   3. INTERMEDIATE PART 2 & PART 3: HUMAN VOICES, TRUE STORIES & PARABLES (42 Units)
   -------------------------------------------------------------------------- */
function InterProseView({
  unit,
  state,
  searchQuery = '',
  bookAudioActionRef,
  onBookBarState,
  onBackToLevel,
  onStartQuiz,
  onOpenWord,
}) {
  const proseRef = useRef(null)
  const [speaking, setSpeaking] = useState(false)
  const unitHighlights = state.highlights?.[unit.id] || []

  useEffect(() => setSpeaking(false), [unit.id])

  const fullPlain = useMemo(() => (unit.paragraphs || []).map((p) => p.plain).join(' '), [unit.paragraphs])

  const handleListen = (rateOverride = null) => {
    if (speaking && rateOverride === null) {
      stopReadingSpeech()
      setSpeaking(false)
      return
    }
    const rate = rateOverride ?? state.speed ?? 1
    setSpeaking(true)
    const started = speakReadingText(fullPlain, {
      audioUrl: getUnitAudioAsset(unit.id),
      container: proseRef.current,
      rate,
      wordHighlight: state.wordHighlight,
      onDone: () => setSpeaking(false),
    })
    if (!started) setSpeaking(false)
  }

  if (bookAudioActionRef) bookAudioActionRef.current = handleListen

  useEffect(() => {
    onBookBarState?.({
      label: unit.pureFlow ? 'Pure Flow' : unit.formatLabel || unit.section || 'Reading',
      pct: 55,
      speaking,
      canListen: Boolean(fullPlain),
    })
    return () => onBookBarState?.(null)
  }, [unit.id, unit.pureFlow, unit.formatLabel, unit.section, speaking, fullPlain, onBookBarState])

  const f = String(unit.format || '').toLowerCase()
  const paperVariant = f.includes('letter')
    ? 'is-letter'
    : f.includes('diary') || f.includes('notebook')
      ? 'is-diary'
      : f.includes('confession')
        ? 'is-confession'
        : 'is-editorial'

  return (
    <div className="rc-prose-stage rc-anim-enter" onClick={(e) => handleVocabDelegate(e, onOpenWord)}>
      {unit.contextCard && (
        <div className="rc-context-banner">
          <span className="rc-context-pill">{unit.pureFlow ? 'Pure Flow' : unit.formatLabel || unit.section}</span>
          <p>{unit.contextCard}</p>
        </div>
      )}

      <article className={`rc-paper-sheet ${paperVariant}`}>
        <header className="rc-paper-sheet-head">
          <div className="rc-paper-sheet-head-row">
            <span className="rc-paper-sheet-kicker">
              {unit.section || unit.formatLabel}
              {unit.pureFlow ? ' · Pure Flow Bonus' : ''}
            </span>
            <button
              type="button"
              className={`rc-pill-soft-blue ${speaking ? 'is-speaking' : ''}`}
              onClick={() => handleListen(null)}
            >
              <ReadingIcon name={speaking ? 'stop' : 'speaker'} size={13} />
              <span>{speaking ? 'Stop' : 'Listen'}</span>
            </button>
          </div>
          <h1 className="rc-serif rc-paper-sheet-title">{unit.title}</h1>
        </header>

        <div ref={proseRef} className="rc-prose rc-serif rc-paper-sheet-body">
          {(unit.paragraphs || []).map((p, idx) => (
            <div key={idx} id={`rc-loc-${idx}`} className="rc-para-wrap">
              {p.heading && <h2 className="rc-serif rc-para-subhead">{p.heading}</h2>}
              <p
                dangerouslySetInnerHTML={{
                  __html: formatRichHtml(p.html, state, unitHighlights, searchQuery),
                }}
              />
            </div>
          ))}
        </div>
      </article>

      <ReadActionFooter unit={unit} onBackToLevel={onBackToLevel} onStartQuiz={onStartQuiz} />
    </div>
  )
}

/* --------------------------------------------------------------------------
   4. ADVANCED MONOGRAPH: UNABRIDGED CRAFT + INTERACTIVE MARGIN CRAFT NOTES (24 Units)
   -------------------------------------------------------------------------- */
function escapeHtmlAdv(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function injectCraftQuotes(plain, craftNotes = [], activeNoteIdx = null) {
  let html = escapeHtmlAdv(plain)
  craftNotes.forEach((note, idx) => {
    const q = String(note?.quote || '').trim()
    if (!q || q.length < 8) return
    const escQ = escapeHtmlAdv(q)
    const pos = html.indexOf(escQ)
    if (pos === -1) return
    const isAct = activeNoteIdx === idx
    const wrapped = `<span class="rc-craft-anchor ${isAct ? 'is-active' : ''}" data-craft-idx="${idx}">${escQ}<sup class="rc-craft-num">${idx + 1}</sup></span>`
    html = html.slice(0, pos) + wrapped + html.slice(pos + escQ.length)
  })
  return html
}

function AdvancedMonographView({
  unit,
  state,
  searchQuery = '',
  bookAudioActionRef,
  onBookBarState,
  onToggleCraftNotes,
  onBackToLevel,
  onStartQuiz,
}) {
  const proseRef = useRef(null)
  const [speaking, setSpeaking] = useState(false)
  const [activeNoteIdx, setActiveNoteIdx] = useState(0)
  const showNotes = state.showCraftNotes !== false
  const unitHighlights = state.highlights?.[unit.id] || []
  const craftNotes = unit.craftNotes || []

  useEffect(() => {
    setSpeaking(false)
    setActiveNoteIdx(0)
  }, [unit.id])

  const fullPlain = useMemo(() => (unit.paragraphs || []).map((p) => p.plain).join(' '), [unit.paragraphs])

  const handleListen = (rateOverride = null) => {
    if (speaking && rateOverride === null) {
      stopReadingSpeech()
      setSpeaking(false)
      return
    }
    const rate = rateOverride ?? state.speed ?? 1
    setSpeaking(true)
    const started = speakReadingText(fullPlain, {
      audioUrl: getUnitAudioAsset(unit.id),
      container: proseRef.current,
      rate,
      wordHighlight: state.wordHighlight,
      onDone: () => setSpeaking(false),
    })
    if (!started) setSpeaking(false)
  }

  if (bookAudioActionRef) bookAudioActionRef.current = handleListen

  useEffect(() => {
    onBookBarState?.({
      label: unit.readingMode || 'Close Reading',
      pct: 55,
      speaking,
      canListen: Boolean(fullPlain),
    })
    return () => onBookBarState?.(null)
  }, [unit.id, unit.readingMode, speaking, fullPlain, onBookBarState])

  const handleAnchorClick = (e) => {
    const anchor = e.target?.closest?.('.rc-craft-anchor')
    if (!anchor) return
    const idx = Number(anchor.getAttribute('data-craft-idx'))
    if (Number.isFinite(idx)) setActiveNoteIdx(idx)
  }

  return (
    <div className="rc-adv-stage rc-anim-enter">
      <div className={`rc-adv-layout ${showNotes && craftNotes.length > 0 ? 'has-margin-notes' : ''}`}>
        <article className="rc-paper-sheet is-monograph">
          <header className="rc-adv-head">
            <div className="rc-adv-head-top">
              <span className="rc-mode-badge">{unit.readingMode}</span>
              <div className="rc-adv-head-actions">
                {craftNotes.length > 0 && (
                  <button
                    type="button"
                    className={`rc-pill-soft-gray ${showNotes ? 'is-on' : ''}`}
                    onClick={onToggleCraftNotes}
                  >
                    <ReadingIcon name="lens" size={13} />
                    <span>{showNotes ? 'Hide craft notes' : `Craft notes (${craftNotes.length})`}</span>
                  </button>
                )}
                <button
                  type="button"
                  className={`rc-pill-soft-blue ${speaking ? 'is-speaking' : ''}`}
                  onClick={() => handleListen(null)}
                >
                  <ReadingIcon name={speaking ? 'stop' : 'speaker'} size={13} />
                  <span>{speaking ? 'Stop' : 'Listen'}</span>
                </button>
              </div>
            </div>

            <h1 className="rc-serif rc-adv-title">{unit.title}</h1>
            {unit.authorCredit && <div className="rc-adv-author">{unit.authorCredit}</div>}

            {unit.contextCard && <p className="rc-adv-context">{unit.contextCard}</p>}
            {unit.beforeReadingTip && (
              <div className="rc-adv-tip">
                <strong>Before reading:</strong> {unit.beforeReadingTip}
              </div>
            )}
          </header>

          <div ref={proseRef} className="rc-prose rc-serif rc-adv-prose" onClick={handleAnchorClick}>
            {(unit.paragraphs || []).map((p, idx) => {
              const baseHtml = showNotes
                ? injectCraftQuotes(p.plain, craftNotes, activeNoteIdx)
                : escapeHtmlAdv(p.plain)
              const rich = wrapSpeakableHtml(applyUserHighlightsHtml(baseHtml, unitHighlights, searchQuery))
              return (
                <div key={idx} id={`rc-loc-${idx}`} className="rc-para-wrap">
                  {p.heading && <h2 className="rc-serif rc-para-subhead">{p.heading}</h2>}
                  <p dangerouslySetInnerHTML={{ __html: rich }} />
                </div>
              )
            })}
          </div>
        </article>

        {showNotes && craftNotes.length > 0 && (
          <aside className="rc-craft-rail" aria-label="Close-reading craft notes">
            <div className="rc-craft-rail-head">
              <span>Craft Notes</span>
              <span className="rc-craft-rail-sub">Tap a numbered phrase</span>
            </div>
            <div className="rc-craft-list">
              {craftNotes.map((note, idx) => {
                const isAct = activeNoteIdx === idx
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`rc-craft-card ${isAct ? 'is-active' : ''}`}
                    onClick={() => setActiveNoteIdx(idx)}
                  >
                    <div className="rc-craft-card-top">
                      <span className="rc-craft-index">{idx + 1}</span>
                      <strong>{note.label}</strong>
                    </div>
                    {note.quote && <blockquote className="rc-craft-quote">&ldquo;{note.quote}&rdquo;</blockquote>}
                    <p className="rc-craft-insight">{note.insight}</p>
                  </button>
                )
              })}
            </div>
          </aside>
        )}
      </div>

      <ReadActionFooter unit={unit} widthClass="is-adv" onBackToLevel={onBackToLevel} onStartQuiz={onStartQuiz} />
    </div>
  )
}

/* --------------------------------------------------------------------------
   MASTER UNIT VIEW DISPATCHER
   -------------------------------------------------------------------------- */
export default function ReadingUnitView({
  unit,
  pageIndex,
  state,
  searchQuery = '',
  onPageChange,
  onBookBarState,
  bookAudioActionRef,
  onClearSelection,
  onToggleCraftNotes,
  onBackToLevel,
  onStartQuiz,
  onOpenWord,
}) {
  if (!unit) return null

  if (unit.kind === 'storybook') {
    return (
      <PictureBookSpread
        unit={unit}
        pageIndex={pageIndex}
        state={state}
        searchQuery={searchQuery}
        onPageChange={onPageChange}
        onBookBarState={onBookBarState}
        bookAudioActionRef={bookAudioActionRef}
        onClearSelection={onClearSelection}
        onBackToLevel={onBackToLevel}
        onStartQuiz={onStartQuiz}
        onOpenWord={onOpenWord}
      />
    )
  }

  if (unit.kind === 'inter-p1') {
    return (
      <InterPart1NativeView
        unit={unit}
        state={state}
        searchQuery={searchQuery}
        bookAudioActionRef={bookAudioActionRef}
        onBookBarState={onBookBarState}
        onBackToLevel={onBackToLevel}
        onStartQuiz={onStartQuiz}
        onOpenWord={onOpenWord}
      />
    )
  }

  if (unit.kind === 'inter-p2' || unit.kind === 'inter-p3') {
    return (
      <InterProseView
        unit={unit}
        state={state}
        searchQuery={searchQuery}
        bookAudioActionRef={bookAudioActionRef}
        onBookBarState={onBookBarState}
        onBackToLevel={onBackToLevel}
        onStartQuiz={onStartQuiz}
        onOpenWord={onOpenWord}
      />
    )
  }

  if (unit.kind === 'advanced') {
    return (
      <AdvancedMonographView
        unit={unit}
        state={state}
        searchQuery={searchQuery}
        bookAudioActionRef={bookAudioActionRef}
        onBookBarState={onBookBarState}
        onToggleCraftNotes={onToggleCraftNotes}
        onBackToLevel={onBackToLevel}
        onStartQuiz={onStartQuiz}
      />
    )
  }

  return null
}
