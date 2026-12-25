import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  CHECKPOINTS,
  LEVELS,
  LEVEL_BY_ID,
  OVERVIEW_CHAPTERS,
  UNIT_BY_ID,
  getLocalizedOverview,
  getShortModuleLabel,
  isCheckpointUnlocked,
  loadMultilingualGlossPack,
  lookupGlossEntry,
  resolveGlossLocale,
} from './readingCourseData'
import { useReadingCourseStore } from './readingCourseStore'
import { speakReadingText, stopReadingSpeech } from './readingSpeech'
import { ReadingIcon } from './ReadingIcons'
import { ReadingHomeView, ReadingShelfView } from './ReadingBookshelf'
import ReadingOverview from './ReadingOverview'
import ReadingGraduationLibrary from './ReadingGraduationLibrary'
import ReadingUnitView from './ReadingUnitViews'
import ReadingStudioWidget from './ReadingStudioWidget'
import ReadingSketchCanvas from './ReadingSketchCanvas'
import { CheckpointView, ReviewWordsView, UnitDoneView, UnitQuizView } from './ReadingAssessments'
import { useLanguage } from '../../Language'
import './reading-course.css'

function getScroller() {
  if (typeof document === 'undefined') return null
  return document.getElementById('aw-content')
}

function readScrollTop() {
  const scroller = getScroller()
  if (scroller) return scroller.scrollTop
  if (typeof window !== 'undefined') return window.scrollY
  return 0
}

function writeScrollTop(top = 0) {
  const scroller = getScroller()
  if (scroller) scroller.scrollTo({ top, behavior: 'instant' })
  else if (typeof window !== 'undefined') window.scrollTo({ top, behavior: 'instant' })
}

function navigateHash(path, { preserveScroll = false } = {}) {
  if (typeof window === 'undefined') return
  window.location.hash = '#' + path
  if (!preserveScroll) writeScrollTop(0)
}

function defaultModuleForLevel(lvl, completedUnits) {
  if (!lvl?.modules?.length) return null
  const allUnits = lvl.modules.flatMap((m) => m.units)
  const next = allUnits.find((u) => !completedUnits.includes(u.id)) || allUnits[0]
  return lvl.modules.find((m) => m.units.some((u) => u.id === next.id))?.id || lvl.modules[0].id
}

export default function ReadingCourseShell({ route }) {
  const { activeLanguage, supportLanguage } = useLanguage()
  const { state, update } = useReadingCourseStore()
  const [overviewLangOverride, setOverviewLangOverride] = useState(null)

  useEffect(() => {
    setOverviewLangOverride(null)
  }, [activeLanguage])

  const [unitStage, setUnitStage] = useState('read') // 'read' | 'quiz' | 'done'
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [studioOpen, setStudioOpen] = useState(false)
  const [focusMode, setFocusMode] = useState(false)
  const [popover, setPopover] = useState(null) // { key, top, left }
  const [selToolbar, setSelToolbar] = useState(null) // { text, key, vocabKey, top, left, anchorRect }
  const [focusWhisper, setFocusWhisper] = useState(false)
  const [toast, setToast] = useState('')
  const [scrollPct, setScrollPct] = useState(0)
  const [bookBar, setBookBar] = useState(null) // { label, pct, speaking, canListen, jumpToView? }
  const [searchQuery, setSearchQuery] = useState('')
  const [glossPackVersion, setGlossPackVersion] = useState(0)

  // Sketching / Handwriting controls
  const [sketchActive, setSketchActive] = useState(false)
  const [sketchTool, setSketchTool] = useState('pen')
  const [sketchColor, setSketchColor] = useState('#1d3245')
  const [sketchWidth, setSketchWidth] = useState(2.6)

  const [selectedModules, setSelectedModules] = useState(() => ({
    elementary: defaultModuleForLevel(LEVEL_BY_ID.elementary, state.completedUnits),
    intermediate: defaultModuleForLevel(LEVEL_BY_ID.intermediate, state.completedUnits),
    advanced: defaultModuleForLevel(LEVEL_BY_ID.advanced, state.completedUnits),
  }))

  const toastTimerRef = useRef(null)
  const whisperTimerRef = useRef(null)
  const vocabClickTimerRef = useRef(null)
  const justOpenedSelRef = useRef(false)
  const scrollMemoryRef = useRef(new Map())
  const pendingRestoreRef = useRef(null)
  const focusContainerRef = useRef(null)
  const readerSurfaceRef = useRef(null)
  const bookAudioActionRef = useRef(null)

  const resolvedLocale = resolveGlossLocale(state.glossLocale, supportLanguage || activeLanguage || 'en')
  const overviewLocale =
    overviewLangOverride ||
    (state.glossLocale && state.glossLocale !== 'auto'
      ? state.glossLocale
      : activeLanguage || 'en')

  // Warm the 1,444-term 5-locale gloss pack cleanly in the background
  useEffect(() => {
    let alive = true
    loadMultilingualGlossPack().then(() => {
      if (alive) setGlossPackVersion((v) => v + 1)
    })
    return () => {
      alive = false
    }
  }, [])

  const stage = route?.stage || (route?.collection === 'saved' ? 'saved' : 'home')
  const unitId = route?.text && UNIT_BY_ID[route.text] ? route.text : null
  const activeUnit = unitId ? UNIT_BY_ID[unitId] : null
  const isLevelShelf = ['elementary', 'intermediate', 'advanced'].includes(stage) && !activeUnit
  const activeLevelId =
    activeUnit?.levelId || (['elementary', 'intermediate', 'advanced'].includes(stage) ? stage : 'elementary')
  const activeLevel = LEVEL_BY_ID[activeLevelId] || LEVELS[0]
  const activeModuleId = selectedModules[activeLevel.id] || activeLevel.modules[0]?.id
  const overviewChapterIdx =
    stage === 'overview' ? Math.max(0, Math.min(OVERVIEW_CHAPTERS.length - 1, (route?.chapter || 1) - 1)) : 0
  const activeCheckpoint = stage === 'checkpoint' ? CHECKPOINTS[route?.checkpointId] || null : null
  const curPage = activeUnit ? state.unitPages[activeUnit.id] || 0 : 0
  const sketchKey = activeUnit ? `${activeUnit.id}:${activeUnit.kind === 'storybook' ? curPage : 0}` : null
  const currentStrokes = sketchKey ? state.sketches?.[sketchKey] || [] : []

  const showToast = (msg) => {
    setToast(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(''), 2300)
  }

  // Sync route changes cleanly and record recent reading history
  useEffect(() => {
    stopReadingSpeech()
    setUnitStage('read')
    setPopover(null)
    setSelToolbar(null)
    if (vocabClickTimerRef.current) {
      clearTimeout(vocabClickTimerRef.current)
      vocabClickTimerRef.current = null
    }
    setStudioOpen(false)
    setDrawerOpen(false)
    setFocusMode(false)
    setFocusWhisper(false)
    setSketchActive(false)
    setSearchQuery('')
    setBookBar(null)
    bookAudioActionRef.current = null

    if (activeUnit) {
      update((prev) => {
        const filteredHist = (prev.readingHistory || []).filter((h) => h.unitId !== activeUnit.id)
        return {
          ...prev,
          lastUnitId: activeUnit.id,
          readingHistory: [{ unitId: activeUnit.id, visitedAt: Date.now() }, ...filteredHist].slice(0, 20),
        }
      })
      setSelectedModules((prev) =>
        prev[activeUnit.levelId] === activeUnit.moduleId
          ? prev
          : { ...prev, [activeUnit.levelId]: activeUnit.moduleId },
      )
    }
  }, [route?.path])

  // Spatial back-to-shelf scroll restoration
  useLayoutEffect(() => {
    if (!isLevelShelf) return
    const key = `${activeLevel.id}:${activeModuleId}`
    if (pendingRestoreRef.current === key) {
      pendingRestoreRef.current = null
      const savedY = scrollMemoryRef.current.get(key)
      if (typeof savedY === 'number' && savedY > 0) {
        writeScrollTop(savedY)
      }
    }
  }, [isLevelShelf, activeLevel.id, activeModuleId])

  // Focus Mode sanctuary lock
  useEffect(() => {
    if (!focusMode) {
      document.body.classList.remove('rc-focus-blur-active')
      setFocusWhisper(false)
      return undefined
    }
    const scroller = getScroller()
    const prevScrollerOverflow = scroller ? scroller.style.overflow : ''
    const prevBodyOverflow = document.body.style.overflow
    if (scroller) scroller.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.body.classList.add('rc-focus-blur-active')
    if (focusContainerRef.current) focusContainerRef.current.scrollTop = 0

    setFocusWhisper(true)
    if (whisperTimerRef.current) clearTimeout(whisperTimerRef.current)
    whisperTimerRef.current = setTimeout(() => setFocusWhisper(false), 4200)

    return () => {
      if (scroller) scroller.style.overflow = prevScrollerOverflow
      document.body.style.overflow = prevBodyOverflow
      document.body.classList.remove('rc-focus-blur-active')
      if (whisperTimerRef.current) clearTimeout(whisperTimerRef.current)
    }
  }, [focusMode])

  // Reading progress hairline listener
  useEffect(() => {
    const onScroll = () => {
      if (focusMode && focusContainerRef.current) {
        const el = focusContainerRef.current
        const max = el.scrollHeight - el.clientHeight
        setScrollPct(max > 40 ? Math.min(100, Math.max(0, (el.scrollTop / max) * 100)) : 0)
        return
      }
      const scroller = getScroller()
      const scrollTop = scroller ? scroller.scrollTop : window.scrollY
      const maxScroll = scroller
        ? scroller.scrollHeight - scroller.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(maxScroll > 40 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0)
    }
    const target = focusMode ? focusContainerRef.current : getScroller()
    if (target) target.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      if (target) target.removeEventListener('scroll', onScroll)
      window.removeEventListener('scroll', onScroll)
    }
  }, [route?.path, unitStage, focusMode])

  useEffect(() => {
    const onDocClick = () => {
      setPopover(null)
      if (!justOpenedSelRef.current) setSelToolbar(null)
    }
    const onKey = (e) => {
      if (e.key === 'Escape') {
        if (selToolbar) setSelToolbar(null)
        else if (popover) setPopover(null)
        else if (studioOpen) setStudioOpen(false)
        else if (drawerOpen) setDrawerOpen(false)
        else if (sketchActive) setSketchActive(false)
        else if (focusMode) setFocusMode(false)
      }
    }
    document.addEventListener('click', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('click', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [selToolbar, popover, studioOpen, drawerOpen, sketchActive, focusMode])

  const openHome = () => navigateHash('/application/reading')
  const openOverview = (idx = 0) => navigateHash(`/application/reading/overview/${idx + 1}`)
  const openLibrary = () => navigateHash('/application/reading/library')

  const openLevel = (lvlId, { restoreScroll = false } = {}) => {
    if (isLevelShelf) {
      scrollMemoryRef.current.set(`${activeLevel.id}:${activeModuleId}`, readScrollTop())
    }
    const targetMod = selectedModules[lvlId] || LEVEL_BY_ID[lvlId]?.modules?.[0]?.id
    if (restoreScroll && targetMod) {
      pendingRestoreRef.current = `${lvlId}:${targetMod}`
      navigateHash(`/application/reading/${lvlId}`, { preserveScroll: true })
    } else {
      navigateHash(`/application/reading/${lvlId}`)
    }
  }

  const openUnit = (uid, forceStart = false) => {
    const u = UNIT_BY_ID[uid]
    if (!u) return
    if (isLevelShelf) {
      scrollMemoryRef.current.set(`${activeLevel.id}:${activeModuleId}`, readScrollTop())
    }
    setSelectedModules((prev) => ({ ...prev, [u.levelId]: u.moduleId }))
    if (forceStart) {
      update((prev) => ({ ...prev, unitPages: { ...prev.unitPages, [uid]: 0 } }))
    }
    navigateHash(`/application/reading/${u.levelId}/${u.id}`)
  }

  const openCheckpoint = (cpId) => {
    if (isLevelShelf) {
      scrollMemoryRef.current.set(`${activeLevel.id}:${activeModuleId}`, readScrollTop())
    }
    navigateHash(`/application/reading/checkpoint/${cpId}`)
  }

  const openReview = () => navigateHash('/application/reading/saved/study')

  const handleSelectModule = (modId) => {
    scrollMemoryRef.current.set(`${activeLevel.id}:${activeModuleId}`, readScrollTop())
    setSelectedModules((prev) => ({ ...prev, [activeLevel.id]: modId }))
  }

  const toggleSaveWord = (key) => {
    const clean = String(key || '').trim()
    if (!clean) return
    const norm = clean.toLowerCase()
    const already = state.savedWords.includes(norm)
    update((prev) => ({
      ...prev,
      savedWords: already ? prev.savedWords.filter((k) => k !== norm) : [...prev.savedWords, norm],
    }))
    showToast(already ? 'Removed from Review' : 'Bookmarked to Review')
  }

  const toggleGraduationBook = (bookId) => {
    const already = (state.graduationSaved || []).includes(bookId)
    update((prev) => ({
      ...prev,
      graduationSaved: already
        ? (prev.graduationSaved || []).filter((id) => id !== bookId)
        : [...(prev.graduationSaved || []), bookId],
    }))
    showToast(already ? 'Removed from My Reading List' : 'Saved to My Reading List')
  }

  const toggleHighlightWord = (word, color = 'amber', style = 'highlight') => {
    if (!activeUnit) return
    const clean = String(word || '').trim()
    if (!clean) return
    const norm = clean.toLowerCase()
    const currentList = state.highlights?.[activeUnit.id] || []
    const existing = currentList.find((h) => h.word.toLowerCase() === norm)
    let nextList
    let toastMsg
    if (existing && existing.color === color && (existing.style || 'highlight') === style) {
      nextList = currentList.filter((h) => h.word.toLowerCase() !== norm)
      toastMsg = 'Annotation removed'
    } else if (existing) {
      nextList = currentList.map((h) => (h.word.toLowerCase() === norm ? { ...h, color, style } : h))
      toastMsg = 'Annotation updated'
    } else {
      nextList = [...currentList, { word: clean, color, style }]
      toastMsg = style === 'underline' ? 'Underlined' : style === 'strike' ? 'Strikethrough added' : 'Highlighted'
    }
    update((prev) => ({
      ...prev,
      highlights: {
        ...(prev.highlights || {}),
        [activeUnit.id]: nextList,
      },
    }))
    showToast(toastMsg)
  }

  const removeHighlightWord = (word) => {
    if (!activeUnit) return
    const norm = String(word || '').toLowerCase()
    update((prev) => ({
      ...prev,
      highlights: {
        ...(prev.highlights || {}),
        [activeUnit.id]: (prev.highlights?.[activeUnit.id] || []).filter((h) => h.word.toLowerCase() !== norm),
      },
    }))
    showToast('Annotation removed')
  }

  const addNamedBookmark = (name, locationIndex, locationLabel) => {
    if (!activeUnit) return
    const bm = {
      id: `bm-${Date.now()}`,
      unitId: activeUnit.id,
      unitTitle: activeUnit.title,
      locationIndex,
      locationLabel,
      name,
      createdAt: Date.now(),
    }
    update((prev) => ({ ...prev, bookmarks: [bm, ...(prev.bookmarks || [])] }))
    showToast('Bookmark saved')
  }

  const removeNamedBookmark = (bmId) => {
    update((prev) => ({ ...prev, bookmarks: (prev.bookmarks || []).filter((b) => b.id !== bmId) }))
    showToast('Bookmark removed')
  }

  const toggleCollectionTag = (uid, tagId) => {
    const existing = state.collections?.[uid] || []
    const has = existing.includes(tagId)
    const next = has ? existing.filter((t) => t !== tagId) : [...existing, tagId]
    update((prev) => ({
      ...prev,
      collections: { ...(prev.collections || {}), [uid]: next },
    }))
    showToast(has ? 'Tag removed' : 'Added to collection')
  }

  const jumpToLocation = (idx) => {
    if (!activeUnit) return
    if (activeUnit.kind === 'storybook' && state.readLayout !== 'scroll' && state.readLayout !== 'reflow') {
      bookBar?.jumpToView?.(idx)
      update((prev) => ({ ...prev, unitPages: { ...prev.unitPages, [activeUnit.id]: idx } }))
      return
    }
    const target = document.getElementById(`rc-loc-${idx}`)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const handleExportNotes = (format = 'md') => {
    if (!activeUnit) return
    const hl = state.highlights?.[activeUnit.id] || []
    const bms = (state.bookmarks || []).filter((b) => b.unitId === activeUnit.id)
    const tags = state.collections?.[activeUnit.id] || []
    let content = ''
    let mime = 'text/markdown;charset=utf-8'
    let ext = 'md'

    if (format === 'json') {
      mime = 'application/json;charset=utf-8'
      ext = 'json'
      content = JSON.stringify(
        {
          unitId: activeUnit.id,
          title: activeUnit.title,
          level: activeUnit.levelTitle,
          exportedAt: new Date().toISOString(),
          collections: tags,
          highlights: hl,
          bookmarks: bms,
          savedWords: state.savedWords,
        },
        null,
        2,
      )
    } else {
      const lines = [
        `# ${activeUnit.title}`,
        `Level: ${activeUnit.levelTitle} | Module: ${activeUnit.moduleTitle}`,
        tags.length ? `Tags: ${tags.join(', ')}` : '',
        '',
        '## Highlights & Marks',
        ...(hl.length ? hl.map((h) => `- **${h.word}** (${h.style || 'highlight'}, ${h.color || 'amber'})`) : ['- None yet']),
        '',
        '## Bookmarks',
        ...(bms.length ? bms.map((b) => `- **${b.name}** (${b.locationLabel})`) : ['- None yet']),
        '',
        '## Saved Vocabulary',
        ...(state.savedWords.length ? state.savedWords.map((w) => `- ${w}`) : ['- None yet']),
      ].filter((x) => x !== null)
      content = lines.join('\n')
    }

    try {
      const blob = new Blob([content], { type: mime })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${activeUnit.id}-reading-notes.${ext}`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      showToast(`Exported ${ext.toUpperCase()} notes`)
    } catch {
      showToast('Could not export file in this browser')
    }
  }

  const openSelectionToolbar = (e, { requireDoubleClick = false } = {}) => {
    if (!activeUnit || unitStage !== 'read' || sketchActive) return
    if (e.target?.closest?.('button, a, input, .rc-sel-toolbar, .rc-popover, .rc-studio-dock')) return
    const readableRoot = e.target?.closest?.(
      '.rc-book-prose-stage, .rc-prose, .rc-book-sentence, .rc-book-multi, .rc-msg-bubble, .rc-native-block-text, .rc-adv-prose',
    )
    if (!readableRoot) return

    const sel = typeof window !== 'undefined' ? window.getSelection?.() : null
    let rawText = sel ? sel.toString().trim() : ''
    let rect = null
    if (sel && sel.rangeCount > 0 && rawText) {
      const r = sel.getRangeAt(0).getBoundingClientRect()
      if (r && (r.width > 0 || r.height > 0)) rect = r
    }

    if (!rawText && requireDoubleClick) {
      const wordEl = e.target?.closest?.('.rc-speak-word, .vocab-token')
      if (wordEl) {
        rawText = (wordEl.textContent || '').trim()
        rect = wordEl.getBoundingClientRect()
      }
    }

    const cleaned = rawText
      .replace(/\s+/g, ' ')
      .replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g, '')
      .trim()
    if (!cleaned || cleaned.length > 90) return
    if (!requireDoubleClick && cleaned.length < 2) return

    const vocabTok = e.target?.closest?.('.vocab-token')
    const candidateKey = vocabTok?.getAttribute?.('data-vocab')?.toLowerCase()?.trim() || cleaned.toLowerCase()
    const resolvedEntry = lookupGlossEntry(candidateKey, activeUnit, resolvedLocale)
    const anchorRect = rect || e.target.getBoundingClientRect()
    const singleWrap = e.target?.closest?.('.rc-book-single-wrap')
    const verticalRefTop = singleWrap ? singleWrap.getBoundingClientRect().top : anchorRect.top
    const barW = resolvedEntry ? 410 : 340
    const left = Math.max(14, Math.min(window.innerWidth - barW - 14, anchorRect.left + anchorRect.width / 2 - barW / 2))
    let top = verticalRefTop - 54
    if (top < 14) top = anchorRect.bottom + 12

    if (vocabClickTimerRef.current) {
      clearTimeout(vocabClickTimerRef.current)
      vocabClickTimerRef.current = null
    }
    setPopover(null)
    setFocusWhisper(false)
    justOpenedSelRef.current = true
    setTimeout(() => {
      justOpenedSelRef.current = false
    }, 120)
    setSelToolbar({
      text: cleaned,
      key: cleaned.toLowerCase(),
      vocabKey: resolvedEntry ? resolvedEntry.key : null,
      anchorRect: {
        left: anchorRect.left,
        top: anchorRect.top,
        bottom: anchorRect.bottom,
        width: anchorRect.width,
      },
      top,
      left,
    })
  }

  const openWordPopover = (targetEl, rawKey) => {
    const key = String(rawKey || '').toLowerCase().trim()
    const entry = lookupGlossEntry(key, activeUnit, resolvedLocale)
    if (!entry) return
    const rect = targetEl.getBoundingClientRect()
    const popW = 304
    let left = rect.left + rect.width / 2 - popW / 2
    left = Math.max(14, Math.min(window.innerWidth - popW - 14, left))
    let top = rect.bottom + 10
    if (top + 220 > window.innerHeight) {
      top = Math.max(70, rect.top - 220)
    }
    if (vocabClickTimerRef.current) clearTimeout(vocabClickTimerRef.current)
    vocabClickTimerRef.current = setTimeout(() => {
      vocabClickTimerRef.current = null
      setPopover({ key, top, left })
    }, 210)
  }

  // Compute sticky sub-bar progress & label
  let topBarPct = 0
  let centerLabel = ''
  if (stage === 'overview') {
    topBarPct = ((overviewChapterIdx + 1) / Math.max(1, OVERVIEW_CHAPTERS.length)) * 100
  } else if (activeUnit) {
    if (unitStage === 'read') {
      if (bookBar) {
        centerLabel = bookBar.label
        topBarPct = bookBar.pct
      } else if (activeUnit.totalPages > 1) {
        centerLabel = `${curPage + 1} of ${activeUnit.totalPages}`
        topBarPct = ((curPage + 1) / (activeUnit.totalPages + 1)) * 100
      } else {
        centerLabel = 'Reading'
        topBarPct = Math.max(15, scrollPct)
      }
    } else if (unitStage === 'quiz') {
      centerLabel = 'Check Understanding'
      topBarPct = 90
    } else {
      centerLabel = 'Completed'
      topBarPct = 100
    }
  }

  const showTopbar = stage !== 'home' && !isLevelShelf && stage !== 'library'
  const canUseFocus = Boolean(activeUnit && unitStage === 'read')
  const activePopoverEntry = popover ? lookupGlossEntry(popover.key, activeUnit, resolvedLocale) : null

  return (
    <div
      ref={focusContainerRef}
      className={`rc-root ${focusMode && canUseFocus ? 'is-focus-mode' : ''}`}
      data-theme={activeUnit && unitStage === 'read' ? state.theme : 'paper'}
      data-read-size={state.readSize}
      data-read-font={state.readFont}
      data-read-weight={state.readWeight}
      data-line-height={state.lineHeight}
      data-para-spacing={state.paraSpacing}
      data-read-margins={state.readMargins}
      data-read-layout={state.readLayout}
      data-focus-guide={state.focusGuide ? 'on' : 'off'}
      data-gloss-ver={glossPackVersion}
    >
      {showTopbar && !(focusMode && canUseFocus) && (
        <header className="rc-topbar">
          {stage === 'overview' && (() => {
            const ovMeta = getLocalizedOverview(overviewChapterIdx, overviewLocale)
            return (
              <>
                <div className="rc-topbar-inner">
                  <div className="rc-topbar-left">
                    <button type="button" className="rc-back-btn" onClick={openHome}>
                      <ReadingIcon name="back" size={15} />
                      <span>{ovMeta.ui.backLabel}</span>
                    </button>
                    <span className="rc-crumb-sep">/</span>
                    <span className="rc-crumb-title">{ovMeta.ui.pageTitle}</span>
                  </div>
                  <span className="rc-counter-muted">
                    {overviewChapterIdx + 1}
                    {ovMeta.ui.ofLabel}
                    {OVERVIEW_CHAPTERS.length}
                  </span>
                </div>
                <div className="rc-top-progress">
                  <div className="rc-top-progress-fill" style={{ width: `${topBarPct.toFixed(1)}%` }} />
                </div>
              </>
            )
          })()}

          {stage === 'checkpoint' && activeCheckpoint && (
            <div className="rc-topbar-inner is-narrow">
              <button
                type="button"
                className="rc-back-btn"
                onClick={() => openLevel(activeCheckpoint.levelId, { restoreScroll: true })}
              >
                <ReadingIcon name="back" size={15} />
                <span>Shelf</span>
              </button>
              <span className="rc-crumb-title">{activeCheckpoint.title}</span>
              <span className="rc-counter-muted">No hints</span>
            </div>
          )}

          {stage === 'saved' && (
            <div className="rc-topbar-inner is-narrow">
              <button type="button" className="rc-back-btn" onClick={openHome}>
                <ReadingIcon name="back" size={15} />
                <span>Reading</span>
              </button>
              <span className="rc-crumb-muted" style={{ fontSize: 12.5, fontWeight: 500 }}>
                Review
              </span>
              <span style={{ width: 52 }} />
            </div>
          )}

          {activeUnit && (
            <>
              <div className="rc-topbar-inner">
                <div className="rc-topbar-left">
                  <button
                    type="button"
                    className="rc-shelf-drawer-btn"
                    title="Open shelf"
                    aria-label="Open shelf"
                    onClick={() => setDrawerOpen(true)}
                  >
                    <ReadingIcon name="menu" size={15} />
                    <span>Shelf</span>
                  </button>
                  <button
                    type="button"
                    className="rc-back-btn"
                    onClick={() => openLevel(activeUnit.levelId, { restoreScroll: true })}
                  >
                    {activeUnit.levelTitle}
                  </button>
                  <span className="rc-crumb-sep">/</span>
                  <span className="rc-crumb-title">{activeUnit.title}</span>
                </div>

                <span className="rc-stage-pill">{centerLabel}</span>

                <div className="rc-topbar-right">
                  {canUseFocus && bookBar && (
                    <div className="rc-topbar-audio" role="group" aria-label="Story audio controls">
                      <button
                        type="button"
                        className={`rc-topbar-listen-btn ${bookBar.speaking ? 'is-speaking' : ''}`}
                        disabled={!bookBar.canListen}
                        title={bookBar.speaking ? 'Stop listening' : 'Listen'}
                        onClick={() => bookAudioActionRef.current?.(null)}
                      >
                        <ReadingIcon name={bookBar.speaking ? 'stop' : 'speaker'} size={13} />
                        <span>{bookBar.speaking ? 'Stop' : 'Listen'}</span>
                      </button>
                      <div className="rc-pace-switch is-topbar" role="group" aria-label="Audio pace">
                        {[
                          { k: 0.85, l: '0.85x' },
                          { k: 1, l: '1.0x' },
                        ].map((opt) => (
                          <button
                            key={opt.k}
                            type="button"
                            className={`rc-pace-btn ${state.speed === opt.k ? 'is-active' : ''}`}
                            disabled={!bookBar.canListen}
                            onClick={() => {
                              update({ speed: opt.k })
                              bookAudioActionRef.current?.(opt.k)
                            }}
                          >
                            {opt.l}
                          </button>
                        ))}
                      </div>
                      <span className="rc-topbar-divider" aria-hidden="true" />
                    </div>
                  )}
                  {canUseFocus && (
                    <button
                      type="button"
                      className={`rc-nav-pill is-subtle ${focusMode ? 'is-focus-active' : ''}`}
                      title={focusMode ? 'Exit focus mode (Esc)' : 'Focus mode'}
                      aria-pressed={focusMode}
                      onClick={() => {
                        setPopover(null)
                        setStudioOpen(false)
                        setFocusMode((prev) => !prev)
                      }}
                    >
                      <ReadingIcon name={focusMode ? 'exit-focus' : 'focus'} size={14} />
                      <span className="rc-hide-xs">{focusMode ? 'Exit Focus' : 'Focus'}</span>
                    </button>
                  )}
                  {!focusMode && (
                    <button type="button" className="rc-nav-pill is-subtle" title="Review saved words" onClick={openReview}>
                      <ReadingIcon name="bookmark" size={14} />
                      {state.savedWords.length > 0 && <span className="rc-nav-count">{state.savedWords.length}</span>}
                    </button>
                  )}
                </div>
              </div>
              <div className="rc-top-progress">
                <div className="rc-top-progress-fill" style={{ width: `${topBarPct.toFixed(1)}%` }} />
              </div>
            </>
          )}
        </header>
      )}

      {stage === 'home' && (
        <ReadingHomeView
          state={state}
          onOpenOverview={openOverview}
          onOpenLibrary={openLibrary}
          onOpenLevel={(lvlId) => openLevel(lvlId)}
          onOpenUnit={(uid) => openUnit(uid)}
          onOpenReview={openReview}
        />
      )}

      {stage === 'overview' && (
        <ReadingOverview
          chapterIndex={overviewChapterIdx}
          locale={overviewLocale}
          onChangeLocale={(code) => {
            setOverviewLangOverride(code)
            update({ glossLocale: code })
          }}
          onSelectChapter={(idx) => openOverview(idx)}
          onEnterElementary={() => openLevel('elementary')}
          onOpenLibrary={openLibrary}
        />
      )}

      {stage === 'library' && (
        <ReadingGraduationLibrary
          savedIds={state.graduationSaved || []}
          sfxOn={state.sfxOn !== false}
          onToggleSave={toggleGraduationBook}
          onOpenHome={openHome}
        />
      )}

      {isLevelShelf && (
        <ReadingShelfView
          activeLevel={activeLevel}
          selectedModuleId={activeModuleId}
          onSelectModule={handleSelectModule}
          state={state}
          onDismissIntermediateIntro={() => update({ seenIntermediateIntro: true })}
          onOpenHome={openHome}
          onOpenLibrary={openLibrary}
          onOpenUnit={(uid) => openUnit(uid)}
          onOpenCheckpoint={openCheckpoint}
          onOpenReview={openReview}
          onLockedCheckpoint={(isGrad) =>
            showToast(
              isGrad
                ? 'Complete the readings in this level to unlock the graduation test'
                : 'Complete the readings in this band to unlock the checkpoint',
            )
          }
        />
      )}

      {activeUnit && unitStage === 'read' && (
        <div
          ref={readerSurfaceRef}
          className={`rc-reader-surface ${focusMode ? 'rc-focus-stage' : ''} ${sketchActive ? 'is-sketching' : ''}`}
          onDoubleClick={(e) => openSelectionToolbar(e, { requireDoubleClick: true })}
          onMouseUp={(e) => {
            if (e.detail >= 2) return
            const selText = window.getSelection?.()?.toString?.()?.trim?.() || ''
            if (selText.length >= 2) {
              openSelectionToolbar(e, { requireDoubleClick: false })
            }
          }}
        >
          {focusMode && canUseFocus && (
            <>
              <div className="rc-focus-top-zone">
                <div className="rc-focus-dock" onClick={(e) => e.stopPropagation()}>
                  {bookBar && (
                    <div className="rc-topbar-audio" role="group" aria-label="Story audio controls">
                      <button
                        type="button"
                        className={`rc-topbar-listen-btn ${bookBar.speaking ? 'is-speaking' : ''}`}
                        disabled={!bookBar.canListen}
                        onClick={() => bookAudioActionRef.current?.(null)}
                      >
                        <ReadingIcon name={bookBar.speaking ? 'stop' : 'speaker'} size={13} />
                        <span>{bookBar.speaking ? 'Stop' : 'Listen'}</span>
                      </button>
                      <span className="rc-topbar-divider" aria-hidden="true" />
                    </div>
                  )}
                  <button
                    type="button"
                    className="rc-nav-pill is-subtle"
                    onClick={() => {
                      setSelToolbar(null)
                      setFocusMode(false)
                    }}
                  >
                    <ReadingIcon name="exit-focus" size={14} />
                    <span>Exit Focus</span>
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="rc-focus-corner-exit"
                aria-label="Exit focus mode"
                onClick={(e) => {
                  e.stopPropagation()
                  setSelToolbar(null)
                  setFocusMode(false)
                }}
              >
                <ReadingIcon name="exit-focus" size={13} />
                <span>Exit</span>
                <kbd className="rc-focus-kbd">Esc</kbd>
              </button>

              {focusWhisper && (
                <div className="rc-focus-whisper rc-anim-pop" aria-live="polite">
                  {activeUnit.kind === 'storybook'
                    ? 'Double-click or drag page to turn · Double-click text to highlight or look up · Esc to exit'
                    : 'Double-click text to highlight, bookmark, or translate · Esc to exit'}
                </div>
              )}
            </>
          )}

          {sketchActive && (
            <div className="rc-sketch-pill rc-anim-pop" onClick={(e) => e.stopPropagation()}>
              <span>Handwriting mode active</span>
              <button type="button" className="rc-link-muted" onClick={() => setSketchActive(false)}>
                Done sketching
              </button>
            </div>
          )}

          <div className="rc-sketch-stage-wrap">
            <ReadingUnitView
              unit={activeUnit}
              pageIndex={curPage}
              state={state}
              searchQuery={searchQuery}
              onPageChange={(nextPage) =>
                update((prev) => ({ ...prev, unitPages: { ...prev.unitPages, [activeUnit.id]: nextPage } }))
              }
              onBookBarState={setBookBar}
              bookAudioActionRef={bookAudioActionRef}
              onClearSelection={() => {
                setSelToolbar(null)
                setFocusWhisper(false)
              }}
              onToggleCraftNotes={() => update((prev) => ({ ...prev, showCraftNotes: prev.showCraftNotes === false }))}
              onBackToLevel={() => {
                setFocusMode(false)
                openLevel(activeUnit.levelId, { restoreScroll: true })
              }}
              onStartQuiz={() => {
                stopReadingSpeech()
                setPopover(null)
                setSelToolbar(null)
                setFocusMode(false)
                setSketchActive(false)
                setUnitStage('quiz')
                writeScrollTop(0)
              }}
              onOpenWord={openWordPopover}
            />

            <ReadingSketchCanvas
              active={sketchActive}
              strokes={currentStrokes}
              tool={sketchTool}
              color={sketchColor}
              width={sketchWidth}
              onChangeStrokes={(nextStrokes) => {
                if (!sketchKey) return
                update((prev) => ({
                  ...prev,
                  sketches: { ...(prev.sketches || {}), [sketchKey]: nextStrokes },
                }))
              }}
            />
          </div>

          {/* Single Quiet Floating Middle-Right 13-Feature Reading Studio Widget */}
          <ReadingStudioWidget
            unit={activeUnit}
            state={state}
            resolvedLocale={resolvedLocale}
            curPage={curPage}
            bookBar={bookBar}
            searchQuery={searchQuery}
            onSearchQueryChange={setSearchQuery}
            sketchActive={sketchActive}
            sketchTool={sketchTool}
            sketchColor={sketchColor}
            sketchWidth={sketchWidth}
            sketchCount={currentStrokes.length}
            onToggleSketchActive={() => setSketchActive((v) => !v)}
            onChangeSketchTool={setSketchTool}
            onChangeSketchColor={setSketchColor}
            onChangeSketchWidth={setSketchWidth}
            onUndoSketch={() => {
              if (!sketchKey || !currentStrokes.length) return
              update((prev) => ({
                ...prev,
                sketches: { ...(prev.sketches || {}), [sketchKey]: currentStrokes.slice(0, -1) },
              }))
            }}
            onClearSketch={() => {
              if (!sketchKey) return
              update((prev) => ({
                ...prev,
                sketches: { ...(prev.sketches || {}), [sketchKey]: [] },
              }))
              showToast('Page sketches cleared')
            }}
            onUpdateState={(patch) => update(patch)}
            onJumpLocation={jumpToLocation}
            onPlayAudio={(rateOverride) => bookAudioActionRef.current?.(rateOverride)}
            onRemoveHighlight={removeHighlightWord}
            onAddBookmark={addNamedBookmark}
            onRemoveBookmark={removeNamedBookmark}
            onToggleCollection={toggleCollectionTag}
            onOpenUnit={(uid) => {
              setStudioOpen(false)
              openUnit(uid)
            }}
            onToggleSaveWord={toggleSaveWord}
            onExportNotes={handleExportNotes}
            open={studioOpen}
            onOpenChange={setStudioOpen}
          />
        </div>
      )}

      {activeUnit && unitStage === 'quiz' && (
        <UnitQuizView
          unit={activeUnit}
          onBackToStory={() => setUnitStage('read')}
          onComplete={() => {
            update((prev) => ({
              ...prev,
              completedUnits: prev.completedUnits.includes(activeUnit.id)
                ? prev.completedUnits
                : [...prev.completedUnits, activeUnit.id],
              unitPages: { ...prev.unitPages, [activeUnit.id]: 0 },
            }))
            setUnitStage('done')
            writeScrollTop(0)
          }}
        />
      )}

      {activeUnit && unitStage === 'done' && (
        <UnitDoneView
          unit={activeUnit}
          completedUnits={state.completedUnits}
          passedCheckpoints={state.passedCheckpoints}
          onOpenLevel={(lvlId) => openLevel(lvlId, { restoreScroll: true })}
          onOpenUnit={openUnit}
          onOpenCheckpoint={openCheckpoint}
        />
      )}

      {stage === 'checkpoint' && (
        <CheckpointView
          checkpoint={activeCheckpoint}
          onPass={(cpId) =>
            update((prev) => ({
              ...prev,
              passedCheckpoints: prev.passedCheckpoints.includes(cpId)
                ? prev.passedCheckpoints
                : [...prev.passedCheckpoints, cpId],
            }))
          }
          onOpenLevel={(lvlId) => openLevel(lvlId, { restoreScroll: true })}
        />
      )}

      {stage === 'saved' && (
        <ReviewWordsView
          savedWords={state.savedWords}
          glossLocale={resolvedLocale}
          onListen={(word) => speakReadingText(word, { rate: state.speed, wordHighlight: false })}
          onRemove={toggleSaveWord}
          onOpenHome={openHome}
        />
      )}

      {/* Slide-Over Shelf Drawer */}
      {drawerOpen && activeUnit && (
        <div className="rc-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside className="rc-drawer rc-anim-drawer" onClick={(e) => e.stopPropagation()} aria-label="Course shelf">
            <div className="rc-drawer-head">
              <div>
                <div className="rc-drawer-head-title">{activeLevel.title} Shelf</div>
                <div className="rc-drawer-head-sub">
                  {activeLevel.modules.flatMap((m) => m.units).filter((u) => state.completedUnits.includes(u.id)).length}{' '}
                  of {activeLevel.modules.flatMap((m) => m.units).length} done
                </div>
              </div>
              <button type="button" className="rc-icon-btn" aria-label="Close shelf" onClick={() => setDrawerOpen(false)}>
                <ReadingIcon name="close" size={16} />
              </button>
            </div>

            <div className="rc-drawer-body">
              {activeLevel.modules.map((mod) => {
                const modDone = mod.units.filter((u) => state.completedUnits.includes(u.id)).length
                const cp = mod.afterCheckpoint ? CHECKPOINTS[mod.afterCheckpoint] : null
                const cpUnlocked = cp ? isCheckpointUnlocked(cp, state.completedUnits) : false
                const cpPassed = cp ? state.passedCheckpoints.includes(cp.id) : false

                return (
                  <div key={mod.id} className="rc-drawer-mod">
                    <div className="rc-drawer-mod-row">
                      <span className="rc-drawer-mod-label">{getShortModuleLabel(mod)}</span>
                      <span className="rc-drawer-mod-count">
                        {modDone}/{mod.units.length}
                      </span>
                    </div>

                    {mod.units.map((u) => {
                      const done = state.completedUnits.includes(u.id)
                      const current = u.id === activeUnit.id
                      return (
                        <button
                          key={u.id}
                          type="button"
                          className={`rc-drawer-unit-btn ${current ? 'is-current' : ''}`}
                          onClick={() => {
                            setDrawerOpen(false)
                            openUnit(u.id)
                          }}
                        >
                          <span className="rc-drawer-unit-name">{u.title}</span>
                          {done && (
                            <span className="rc-drawer-check" aria-label="Done">
                              <ReadingIcon name="check" size={13} />
                            </span>
                          )}
                        </button>
                      )
                    })}

                    {cp && (
                      <button
                        type="button"
                        className={`rc-drawer-cp-btn ${cpPassed ? 'is-passed' : cpUnlocked ? 'is-ready' : 'is-locked'}`}
                        onClick={() => {
                          if (!cpUnlocked) {
                            showToast('Complete the readings above to unlock this checkpoint')
                            return
                          }
                          setDrawerOpen(false)
                          openCheckpoint(cp.id)
                        }}
                      >
                        <ReadingIcon name={cpPassed ? 'check' : cpUnlocked ? 'star' : 'lock'} size={13} />
                        <span>{cp.title}</span>
                      </button>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="rc-drawer-foot">
              <div className="rc-drawer-levels">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    type="button"
                    className={`rc-drawer-lvl-btn ${lvl.id === activeLevel.id ? 'is-active' : ''}`}
                    onClick={() => {
                      setDrawerOpen(false)
                      setFocusMode(false)
                      openLevel(lvl.id)
                    }}
                  >
                    {lvl.title}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="rc-btn-outline"
                style={{ width: '100%' }}
                onClick={() => {
                  setDrawerOpen(false)
                  setFocusMode(false)
                  openHome()
                }}
              >
                ← Reading Room
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Floating Double-Click / Selection Action Pill (4 Colors + Underline + Strike + Bookmark + Listen + Meaning) */}
      {selToolbar &&
        activeUnit &&
        (() => {
          const activeHl = (state.highlights?.[activeUnit.id] || []).find(
            (h) => h.word.toLowerCase() === selToolbar.key,
          )
          const saveKey = selToolbar.vocabKey || selToolbar.key
          const isSaved = state.savedWords.includes(saveKey)
          return (
            <div
              className="rc-sel-toolbar rc-anim-pop"
              role="toolbar"
              aria-label={`Actions for ${selToolbar.text}`}
              style={{ top: selToolbar.top, left: selToolbar.left }}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.preventDefault()}
            >
              <div className="rc-sel-swatches" role="group" aria-label="Highlight color">
                {[
                  { id: 'amber', label: 'Yellow' },
                  { id: 'sage', label: 'Sage' },
                  { id: 'sky', label: 'Sky' },
                  { id: 'rose', label: 'Rose' },
                ].map((sw) => {
                  const isActive = activeHl?.color === sw.id && (activeHl?.style || 'highlight') === 'highlight'
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      className={`rc-sel-swatch is-${sw.id} ${isActive ? 'is-active' : ''}`}
                      title={isActive ? 'Remove highlight' : `Highlight ${sw.label}`}
                      aria-label={sw.label}
                      onClick={() => {
                        toggleHighlightWord(selToolbar.text, sw.id, 'highlight')
                        setSelToolbar(null)
                      }}
                    />
                  )
                })}
              </div>

              <button
                type="button"
                className={`rc-sel-style-btn ${activeHl?.style === 'underline' ? 'is-active' : ''}`}
                title="Underline"
                onClick={() => {
                  toggleHighlightWord(selToolbar.text, 'sky', 'underline')
                  setSelToolbar(null)
                }}
              >
                <u>U</u>
              </button>
              <button
                type="button"
                className={`rc-sel-style-btn ${activeHl?.style === 'strike' ? 'is-active' : ''}`}
                title="Strikethrough"
                onClick={() => {
                  toggleHighlightWord(selToolbar.text, 'rose', 'strike')
                  setSelToolbar(null)
                }}
              >
                <s>S</s>
              </button>

              <span className="rc-sel-sep" aria-hidden="true" />

              <button
                type="button"
                className={`rc-sel-action ${isSaved ? 'is-active' : ''}`}
                onClick={() => {
                  toggleSaveWord(saveKey)
                  setSelToolbar(null)
                }}
              >
                <ReadingIcon name="bookmark" size={13} />
                <span>{isSaved ? 'Saved' : 'Save'}</span>
              </button>

              <button
                type="button"
                className="rc-sel-action"
                onClick={() => speakReadingText(selToolbar.text, { rate: state.speed, wordHighlight: false })}
              >
                <ReadingIcon name="speaker" size={13} />
                <span>Listen</span>
              </button>

              {selToolbar.vocabKey && (
                <button
                  type="button"
                  className="rc-sel-action"
                  onClick={() => {
                    const r = selToolbar.anchorRect
                    const popW = 304
                    const left = Math.max(14, Math.min(window.innerWidth - popW - 14, r.left + r.width / 2 - popW / 2))
                    let top = r.bottom + 10
                    if (top + 220 > window.innerHeight) top = Math.max(70, r.top - 220)
                    setPopover({ key: selToolbar.vocabKey, top, left })
                    setSelToolbar(null)
                  }}
                >
                  <span>Meaning</span>
                </button>
              )}
            </div>
          )
        })()}

      {/* Anchored 5-Locale Context-Aware Dictionary Popover */}
      {popover && activePopoverEntry && (
        <div
          className="rc-popover rc-anim-pop"
          style={{ top: popover.top, left: popover.left }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="rc-word-pop-top">
            <div>
              <strong style={{ fontSize: 15.5, color: 'var(--rc-ink-en)' }}>{activePopoverEntry.word}</strong>
              <span style={{ fontSize: 11.5, color: 'var(--rc-muted)', marginLeft: 7 }}>{activePopoverEntry.pos}</span>
              {activePopoverEntry.localized && (
                <div className="rc-word-pop-localized">{activePopoverEntry.localized}</div>
              )}
            </div>
            <button type="button" className="rc-icon-btn" aria-label="Close" onClick={() => setPopover(null)}>
              <ReadingIcon name="close" size={14} />
            </button>
          </div>
          <p className="rc-word-pop-en">{activePopoverEntry.en}</p>
          <div className="rc-word-pop-foot">
            <button
              type="button"
              className="rc-pill-soft-blue"
              onClick={() => speakReadingText(activePopoverEntry.word, { rate: state.speed, wordHighlight: false })}
            >
              <ReadingIcon name="speaker" size={13} />
              <span>Listen</span>
            </button>
            <button
              type="button"
              className="rc-pill-soft-gray"
              onClick={() => toggleSaveWord(activePopoverEntry.key)}
            >
              <ReadingIcon name="bookmark" size={13} />
              <span>{state.savedWords.includes(activePopoverEntry.key) ? 'Saved ✓' : 'Save'}</span>
            </button>
          </div>
        </div>
      )}

      {toast && (
        <div className="rc-toast rc-anim-pop" role="status">
          {toast}
        </div>
      )}
    </div>
  )
}
