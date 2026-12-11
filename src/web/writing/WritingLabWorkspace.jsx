import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language.jsx'
import {
  WRITING_DRAFT_LIMIT,
  deleteSnapshot,
  downloadTextFile,
  escapeHtml,
  listWritingDraftIds,
  printHtmlDocument,
  readSnapshots,
  readVoiceChecklist,
  readWorksheetNotes,
  readWritingDraft,
  readWritingStyle,
  saveSnapshot,
  saveVoiceChecklist,
  saveWorksheetNotes,
  saveWritingDraft,
  saveWritingMeta,
  saveWritingStyle,
  writingWordCount,
} from '../writingDrafts.js'
import {
  ALL_PROMPT_IDS,
  WRITING_CATEGORIES,
  WRITING_PROMPT_INDEX,
  getCategoryById,
  getPromptMeta,
  getStyleById,
  getSubcategoryById,
} from './prompts/taxonomy.js'
import { loadPromptDetail } from './prompts/loader.js'
import {
  EXPRESSIVE_DIAGNOSTIC_NOTE,
  EXPRESSIVE_DIAGNOSTIC_NOTE_JA,
  VOICE_REFLECTION_DIMENSIONS,
  analyzeExpressiveDraft,
} from './expressiveDiagnostics.js'
import { computeWordDiff, summarizeDiff } from './textDiff.js'

const FONT_OPTIONS = [
  { id: 'literata', label: 'Literata', className: 'wr2-font-book' },
  { id: 'newsreader', label: 'Newsreader', className: '' },
  { id: 'sans', label: 'Sans', className: 'wr2-font-sans' },
]

const RAIL_TABS = [
  { id: 'lexicon', en: 'Lexicon', ja: '語彙' },
  { id: 'samples', en: 'Samples', ja: '作例' },
  { id: 'worksheet', en: 'Worksheet', ja: '思考シート' },
  { id: 'craft', en: 'Craft', ja: '点検' },
  { id: 'snapshots', en: 'Snapshots', ja: '履歴' },
]

const SENSORY_CHANNEL_LABELS = [
  { key: 'sight', en: 'Sight', ja: '視覚' },
  { key: 'sound', en: 'Sound', ja: '聴覚' },
  { key: 'touch', en: 'Touch', ja: '触覚' },
  { key: 'smellTaste', en: 'Smell & Taste', ja: '嗅覚・味覚' },
  { key: 'bodyAction', en: 'Body & Gesture', ja: '身体・しぐさ' },
]

const FALLBACK_WORKSHEET_STEPS = [
  {
    id: 'w1',
    label: 'Opening angle',
    jaLabel: '最初の切り口',
    prompt: 'What specific memory, tension, or example came to mind when you read this prompt?',
  },
  {
    id: 'w2',
    label: 'Concrete anchor',
    jaLabel: '具体的な手がかり',
    prompt: 'Name one place, scene, conversation, or sensory detail that grounds your draft.',
  },
  {
    id: 'w3',
    label: 'Complication or turn',
    jaLabel: '視点の深まり',
    prompt: 'Where does your perspective move past a quick first impression?',
  },
  {
    id: 'w4',
    label: 'Closing line',
    jaLabel: '結びの余韻',
    prompt: 'What question, image, or realization should linger at the end?',
  },
]

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

function formatReadingTime(words, isJa) {
  if (!words || words <= 0) return isJa ? '0分' : '0 min'
  const secs = Math.ceil((words / 238) * 60)
  if (secs < 60) return isJa ? '1分未満' : '< 1 min'
  const mins = Math.max(1, Math.round(words / 238))
  return isJa ? `約${mins}分` : `~${mins} min`
}

function formatAloudTime(sec, isJa) {
  const safe = Math.max(0, Math.round(Number(sec) || 0))
  if (safe <= 0) return isJa ? '0秒' : '0s'
  if (safe < 60) return isJa ? `${safe}秒` : `${safe}s`
  const mins = Math.floor(safe / 60)
  const rem = safe % 60
  if (rem === 0) return isJa ? `約${mins}分` : `~${mins}m`
  return isJa ? `${mins}分${rem}秒` : `${mins}m ${rem}s`
}

function formatTimestamp(isoString, isJa) {
  if (!isoString) return ''
  try {
    const date = new Date(isoString)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleString(isJa ? 'ja-JP' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

function buildDateStamp() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function slugifyFilename(title, fallbackId) {
  const base = String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  return base || fallbackId || 'writing-draft'
}

function resolveInitialSelection(initialCat, initialPromptId) {
  const validPrompt = initialPromptId ? getPromptMeta(initialPromptId) : null
  if (validPrompt) {
    const cat =
      initialCat === 'all' || initialCat === 'drafts' || getCategoryById(initialCat)
        ? initialCat
        : validPrompt.category
    return { cat, promptId: validPrompt.id }
  }
  if (initialCat === 'all' || initialCat === 'drafts') {
    return { cat: initialCat, promptId: WRITING_PROMPT_INDEX[0].id }
  }
  if (initialCat && getCategoryById(initialCat)) {
    const firstInCat = WRITING_PROMPT_INDEX.find((item) => item.category === initialCat)
    return { cat: initialCat, promptId: firstInCat ? firstInCat.id : WRITING_PROMPT_INDEX[0].id }
  }
  return { cat: 't01', promptId: WRITING_PROMPT_INDEX[0].id }
}

export function WritingLabWorkspace({ initialCat, initialPromptId, onSelectPrompt }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const catSelectId = useId()
  const searchInputId = useId()
  const mobilePromptSelectId = useId()
  const editorTextareaId = useId()
  const lexSearchId = useId()
  const snapLabelId = useId()

  const initialSel = useMemo(
    () => resolveInitialSelection(initialCat, initialPromptId),
    [initialCat, initialPromptId],
  )

  const [categoryFilter, setCategoryFilter] = useState(initialSel.cat)
  const [subcategoryFilter, setSubcategoryFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedPromptId, setSelectedPromptId] = useState(initialSel.promptId)
  const [browserOpen, setBrowserOpen] = useState(true)
  const [focusMode, setFocusMode] = useState(false)
  const [fontId, setFontId] = useState('literata')
  const [activeRailTab, setActiveRailTab] = useState(null)

  const [draftIds, setDraftIds] = useState(() =>
    listWritingDraftIds(getSafeStorage(), ALL_PROMPT_IDS),
  )
  const [sessionDraftPinId, setSessionDraftPinId] = useState(null)
  const [isMobileViewport, setIsMobileViewport] = useState(false)
  const prevInitialCatRef = useRef(initialCat)

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(max-width: 960px)')
    const syncViewport = () => setIsMobileViewport(mq.matches)
    syncViewport()
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncViewport)
      return () => mq.removeEventListener('change', syncViewport)
    }
    if (typeof mq.addListener === 'function') {
      mq.addListener(syncViewport)
      return () => mq.removeListener(syncViewport)
    }
    return undefined
  }, [])

  useEffect(() => {
    const resolved = resolveInitialSelection(initialCat, initialPromptId)
    const prevCat = prevInitialCatRef.current
    const catChanged = prevCat !== initialCat
    prevInitialCatRef.current = initialCat

    if (catChanged && initialCat !== undefined) {
      const prevResolvedCat = resolveInitialSelection(prevCat, undefined).cat
      setCategoryFilter(resolved.cat)
      setSessionDraftPinId(null)
      if (prevResolvedCat !== resolved.cat) {
        setSubcategoryFilter('all')
      }
    }
    if (initialPromptId && getPromptMeta(initialPromptId)) {
      setSelectedPromptId(initialPromptId)
    } else if (catChanged && initialCat && getCategoryById(initialCat)) {
      const firstInCat = WRITING_PROMPT_INDEX.find((p) => p.category === initialCat)
      if (firstInCat) setSelectedPromptId(firstInCat.id)
    }
  }, [initialCat, initialPromptId])

  useEffect(() => {
    if ((!focusMode && !activeRailTab) || typeof window === 'undefined') return undefined
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (focusMode) {
        setFocusMode(false)
      } else if (activeRailTab) {
        setActiveRailTab(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [focusMode, activeRailTab])

  const categoryCounts = useMemo(() => {
    const counts = {}
    for (const p of WRITING_PROMPT_INDEX) {
      counts[p.category] = (counts[p.category] || 0) + 1
    }
    return counts
  }, [])

  const activeCategoryObj = useMemo(
    () => (categoryFilter && categoryFilter.startsWith('t') ? getCategoryById(categoryFilter) : null),
    [categoryFilter],
  )

  const visiblePrompts = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase()
    return WRITING_PROMPT_INDEX.filter((item) => {
      if (
        categoryFilter === 'drafts' &&
        !draftIds.has(item.id) &&
        item.id !== sessionDraftPinId
      ) {
        return false
      }
      if (categoryFilter !== 'all' && categoryFilter !== 'drafts' && item.category !== categoryFilter) {
        return false
      }
      if (activeCategoryObj && subcategoryFilter !== 'all' && item.subcategory !== subcategoryFilter) {
        return false
      }
      if (!q) return true
      const cat = getCategoryById(item.category)
      const sub = getSubcategoryById(item.subcategory)
      return [
        item.title,
        item.jaTitle || '',
        item.prompt,
        cat?.title || '',
        cat?.jaTitle || '',
        sub?.title || '',
        sub?.jaTitle || '',
      ].some((field) => field.toLocaleLowerCase().includes(q))
    })
  }, [categoryFilter, subcategoryFilter, activeCategoryObj, searchQuery, draftIds, sessionDraftPinId])

  const globalSearchMatches = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase()
    if (!q || categoryFilter === 'all') return 0
    return WRITING_PROMPT_INDEX.filter((item) => {
      const cat = getCategoryById(item.category)
      const sub = getSubcategoryById(item.subcategory)
      return [
        item.title,
        item.jaTitle || '',
        item.prompt,
        cat?.title || '',
        sub?.title || '',
      ].some((field) => field.toLocaleLowerCase().includes(q))
    }).length
  }, [searchQuery, categoryFilter])

  const selectedPrompt = useMemo(() => {
    const fromVisible = visiblePrompts.find((p) => p.id === selectedPromptId)
    if (fromVisible) return fromVisible
    if (visiblePrompts.length > 0) return visiblePrompts[0]
    return getPromptMeta(selectedPromptId) || WRITING_PROMPT_INDEX[0]
  }, [visiblePrompts, selectedPromptId])

  const selectedPosition = useMemo(() => {
    const idx = visiblePrompts.findIndex((p) => p.id === selectedPrompt.id)
    return idx >= 0 ? idx : 0
  }, [visiblePrompts, selectedPrompt.id])

  const selectedCategory = getCategoryById(selectedPrompt.category)
  const selectedSubcategory = getSubcategoryById(selectedPrompt.subcategory)

  const [detailState, setDetailState] = useState({
    id: '',
    loading: false,
    detail: null,
    error: false,
  })

  useEffect(() => {
    let cancelled = false
    const promptId = selectedPrompt.id
    setDetailState((prev) => ({
      id: promptId,
      loading: true,
      detail: prev.id === promptId ? prev.detail : null,
      error: false,
    }))

    loadPromptDetail(promptId)
      .then((loaded) => {
        if (cancelled) return
        setDetailState({
          id: promptId,
          loading: false,
          detail: loaded,
          error: false,
        })
      })
      .catch(() => {
        if (cancelled) return
        setDetailState({
          id: promptId,
          loading: false,
          detail: { ...selectedPrompt },
          error: true,
        })
      })

    return () => {
      cancelled = true
    }
  }, [selectedPrompt])

  const detail = detailState.id === selectedPrompt.id ? detailState.detail : null

  const [draft, setDraft] = useState(() => readWritingDraft(getSafeStorage(), selectedPrompt.id))
  const [savedOk, setSavedOk] = useState(true)
  const [selectedStyle, setSelectedStyle] = useState(() =>
    readWritingStyle(getSafeStorage(), selectedPrompt.id),
  )
  const [worksheetNotes, setWorksheetNotes] = useState(() =>
    readWorksheetNotes(getSafeStorage(), selectedPrompt.id),
  )
  const [pinWorksheetNotes, setPinWorksheetNotes] = useState(false)
  const [pinnedTerms, setPinnedTerms] = useState([])
  const [voiceChecklist, setVoiceChecklist] = useState(() =>
    readVoiceChecklist(getSafeStorage(), selectedPrompt.id),
  )
  const [snapshots, setSnapshots] = useState(() =>
    readSnapshots(getSafeStorage(), selectedPrompt.id),
  )

  const [lexSearch, setLexSearch] = useState('')
  const [lexDepthFilter, setLexDepthFilter] = useState('all')
  const [samplesRevealed, setSamplesRevealed] = useState(false)
  const [activeSampleIdx, setActiveSampleIdx] = useState(0)
  const [snapshotLabel, setSnapshotLabel] = useState('')
  const [compareSnapId, setCompareSnapId] = useState(null)
  const [confirmDeleteSnapId, setConfirmDeleteSnapId] = useState(null)
  const [confirmClearNotes, setConfirmClearNotes] = useState(false)
  const [statusNotice, setStatusNotice] = useState('')

  const sheetRef = useRef(null)

  useEffect(() => {
    const store = getSafeStorage()
    const id = selectedPrompt.id
    setDraft(readWritingDraft(store, id))
    setSavedOk(true)
    setSelectedStyle(readWritingStyle(store, id))
    setWorksheetNotes(readWorksheetNotes(store, id))
    setVoiceChecklist(readVoiceChecklist(store, id))
    setSnapshots(readSnapshots(store, id))
    setPinnedTerms([])
    setPinWorksheetNotes(false)
    setLexSearch('')
    setLexDepthFilter('all')
    setSamplesRevealed(false)
    setActiveSampleIdx(0)
    setSnapshotLabel('')
    setCompareSnapId(null)
    setConfirmDeleteSnapId(null)
    setConfirmClearNotes(false)
    setStatusNotice('')
  }, [selectedPrompt.id])

  const flashNotice = useCallback((message) => {
    setStatusNotice(message)
  }, [])

  const selectPrompt = useCallback(
    (promptObj, nextCatOverride) => {
      if (!promptObj) return
      const nextCat = nextCatOverride ?? categoryFilter
      setSessionDraftPinId(null)
      setSelectedPromptId(promptObj.id)
      onSelectPrompt?.(nextCat, promptObj.id)
      if (typeof window !== 'undefined' && window.matchMedia?.('(max-width: 960px)').matches) {
        window.requestAnimationFrame(() => {
          sheetRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
        })
      }
    },
    [categoryFilter, onSelectPrompt],
  )

  const handleCategoryChange = (nextCat) => {
    setCategoryFilter(nextCat)
    setSubcategoryFilter('all')
    setSessionDraftPinId(null)
    if (nextCat !== 'all' && nextCat !== 'drafts') {
      const firstInCat = WRITING_PROMPT_INDEX.find((p) => p.category === nextCat)
      if (firstInCat) {
        setSelectedPromptId(firstInCat.id)
        onSelectPrompt?.(nextCat, firstInCat.id)
        return
      }
    }
    if (nextCat === 'drafts') {
      const firstDraft = WRITING_PROMPT_INDEX.find((p) => draftIds.has(p.id))
      if (firstDraft && !draftIds.has(selectedPrompt.id)) {
        setSelectedPromptId(firstDraft.id)
        onSelectPrompt?.(nextCat, firstDraft.id)
        return
      }
    }
    onSelectPrompt?.(nextCat, selectedPrompt.id)
  }

  const handleDraftChange = (nextText) => {
    const clipped = nextText.slice(0, WRITING_DRAFT_LIMIT)
    setDraft(clipped)
    if (categoryFilter === 'drafts') {
      setSessionDraftPinId(selectedPrompt.id)
    }
    const store = getSafeStorage()
    const ok = saveWritingDraft(store, selectedPrompt.id, clipped)
    setSavedOk(ok)
    const hasContent = Boolean(clipped.trim())
    if (ok && hasContent) {
      saveWritingMeta(store, {
        lastId: selectedPrompt.id,
        lastStream: 'prompt',
        lastTitle: selectedPrompt.title,
      })
    }
    setDraftIds((prev) => {
      if (prev.has(selectedPrompt.id) === (hasContent && ok)) return prev
      const next = new Set(prev)
      if (hasContent && ok) next.add(selectedPrompt.id)
      else next.delete(selectedPrompt.id)
      return next
    })
    setStatusNotice('')
  }

  const handleStyleToggle = (styleId) => {
    const next = selectedStyle === styleId ? '' : styleId
    setSelectedStyle(next)
    saveWritingStyle(getSafeStorage(), selectedPrompt.id, next)
  }

  const handleWorksheetChange = (stepId, value) => {
    const next = { ...worksheetNotes, [stepId]: value }
    setWorksheetNotes(next)
    saveWorksheetNotes(getSafeStorage(), selectedPrompt.id, next)
  }

  const handleClearWorksheet = () => {
    setWorksheetNotes({})
    saveWorksheetNotes(getSafeStorage(), selectedPrompt.id, {})
    setPinWorksheetNotes(false)
    setConfirmClearNotes(false)
  }

  const togglePinnedTerm = (item) => {
    setPinnedTerms((prev) => {
      const exists = prev.some((entry) => entry.term === item.term)
      if (exists) return prev.filter((entry) => entry.term !== item.term)
      return [...prev, { term: item.term, meaning: item.meaning || '' }]
    })
  }

  const handleChecklistState = (dimId, nextState) => {
    const current = voiceChecklist[dimId] || { state: 'unchecked', note: '' }
    const resolvedState = current.state === nextState ? 'unchecked' : nextState
    const next = {
      ...voiceChecklist,
      [dimId]: { ...current, state: resolvedState },
    }
    setVoiceChecklist(next)
    saveVoiceChecklist(getSafeStorage(), selectedPrompt.id, next)
  }

  const handleChecklistNote = (dimId, note) => {
    const current = voiceChecklist[dimId] || { state: 'unchecked', note: '' }
    const next = {
      ...voiceChecklist,
      [dimId]: { ...current, note },
    }
    setVoiceChecklist(next)
    saveVoiceChecklist(getSafeStorage(), selectedPrompt.id, next)
  }

  const handleSaveSnapshot = (explicitLabel) => {
    if (!draft.trim()) {
      flashNotice(isJa ? '下書きが空のため保存できません' : 'Write a few words before saving a snapshot.')
      return
    }
    const labelToUse = typeof explicitLabel === 'string' ? explicitLabel : snapshotLabel
    const saved = saveSnapshot(getSafeStorage(), selectedPrompt.id, draft, labelToUse)
    if (saved) {
      setSnapshots(readSnapshots(getSafeStorage(), selectedPrompt.id))
      setSnapshotLabel('')
      flashNotice(isJa ? `「${saved.label}」を保存しました` : `Saved "${saved.label}".`)
    }
  }

  const handleRestoreSnapshot = (snap) => {
    const store = getSafeStorage()
    if (draft.trim() && draft.trim() !== snap.text.trim()) {
      saveSnapshot(
        store,
        selectedPrompt.id,
        draft,
        isJa ? '復元前の自動保存' : 'Auto-saved before restore',
      )
    }
    handleDraftChange(snap.text)
    setSnapshots(readSnapshots(store, selectedPrompt.id))
    setCompareSnapId(null)
    flashNotice(
      isJa
        ? `「${snap.label}」を復元しました`
        : `Restored "${snap.label}".`,
    )
  }

  const handleDeleteSnapshot = (snapId) => {
    deleteSnapshot(getSafeStorage(), selectedPrompt.id, snapId)
    setSnapshots(readSnapshots(getSafeStorage(), selectedPrompt.id))
    if (compareSnapId === snapId) setCompareSnapId(null)
    setConfirmDeleteSnapId(null)
  }

  const handleCopyDraft = async () => {
    if (!draft.trim()) return
    try {
      if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable')
      }
      await navigator.clipboard.writeText(draft)
      flashNotice(isJa ? 'コピーしました' : 'Copied.')
    } catch {
      flashNotice(isJa ? 'コピーできませんでした' : 'Clipboard unavailable.')
    }
  }

  const handleExportMarkdown = () => {
    if (!draft.trim()) return
    const lines = [
      `# ${selectedPrompt.title}`,
      '',
      `> ${selectedPrompt.prompt}`,
      '',
      `- **Category:** ${selectedCategory?.title || selectedPrompt.category}`,
      selectedSubcategory ? `- **Subcategory:** ${selectedSubcategory.title}` : '',
      selectedStyle ? `- **Style:** ${selectedStyle}` : '',
      `- **Words:** ${writingWordCount(draft)}`,
      `- **Exported:** ${buildDateStamp()}`,
      '',
      draft.trim(),
      '',
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    const ok = downloadTextFile(
      `${slugifyFilename(selectedPrompt.title, selectedPrompt.id)}-${buildDateStamp()}.md`,
      lines.join('\n'),
      'text/markdown;charset=utf-8',
    )
    flashNotice(
      ok
        ? isJa
          ? '.mdを書き出しました'
          : 'Exported .md.'
        : isJa
          ? '書き出しできません'
          : 'Export unavailable.',
    )
  }

  const handlePrintPdf = () => {
    if (!draft.trim()) return
    const paragraphs = draft
      .trim()
      .replace(/\r\n/g, '\n')
      .split(/\n{2,}/)
      .map((para) => `<p>${escapeHtml(para).replace(/\n/g, '<br />')}</p>`)
      .join('')
    const bodyHtml = `
      <article>
        <h1>${escapeHtml(selectedPrompt.title)}</h1>
        <div class="print-meta">
          ${escapeHtml(selectedCategory?.title || '')}
          ${selectedSubcategory ? ` &middot; ${escapeHtml(selectedSubcategory.title)}` : ''}
          ${selectedStyle ? ` &middot; Style: ${escapeHtml(selectedStyle)}` : ''}
          &middot; ${writingWordCount(draft)} words &middot; ${escapeHtml(buildDateStamp())}
        </div>
        <blockquote>${escapeHtml(selectedPrompt.prompt)}</blockquote>
        ${paragraphs}
      </article>
    `
    printHtmlDocument(selectedPrompt.title, bodyHtml)
  }

  const wordCount = writingWordCount(draft)
  const activeFont = FONT_OPTIONS.find((f) => f.id === fontId) || FONT_OPTIONS[0]

  const prevPrompt = selectedPosition > 0 ? visiblePrompts[selectedPosition - 1] : null
  const nextPrompt =
    selectedPosition >= 0 && selectedPosition < visiblePrompts.length - 1
      ? visiblePrompts[selectedPosition + 1]
      : null

  const availableStyles = useMemo(() => {
    const raw = Array.isArray(detail?.styles) && detail.styles.length > 0 ? detail.styles : selectedPrompt.styles
    return Array.isArray(raw) ? raw : []
  }, [detail, selectedPrompt.styles])

  const activeStyleMeta = selectedStyle ? getStyleById(selectedStyle) : null

  const worksheetSteps = useMemo(() => {
    if (Array.isArray(detail?.worksheet?.steps) && detail.worksheet.steps.length > 0) {
      return detail.worksheet.steps
    }
    return FALLBACK_WORKSHEET_STEPS
  }, [detail])

  const filledWorksheetEntries = useMemo(
    () =>
      worksheetSteps
        .map((step) => ({
          id: step.id,
          label: isJa && step.jaLabel ? step.jaLabel : step.label,
          text: (worksheetNotes[step.id] || '').trim(),
        }))
        .filter((entry) => entry.text.length > 0),
    [worksheetSteps, worksheetNotes, isJa],
  )

  const filteredLexiconGroups = useMemo(() => {
    const groups = detail?.lexicon?.groups || []
    const q = lexSearch.trim().toLocaleLowerCase()
    return groups
      .map((group) => {
        const items = (group.items || []).filter((item) => {
          if (lexDepthFilter !== 'all' && item.depth !== lexDepthFilter) return false
          if (!q) return true
          return [item.term, item.pos, item.meaning, item.example]
            .filter(Boolean)
            .some((v) => String(v).toLocaleLowerCase().includes(q))
        })
        return { ...group, items }
      })
      .filter((group) => group.items.length > 0)
  }, [detail, lexSearch, lexDepthFilter])

  const samples = Array.isArray(detail?.samples) ? detail.samples : []
  const activeSample = samples[activeSampleIdx] || samples[0] || null

  const craftAnalysis = useMemo(() => {
    if (activeRailTab !== 'craft') return null
    return analyzeExpressiveDraft(draft, {
      promptText: selectedPrompt.prompt,
      archetype: selectedPrompt.archetype,
    })
  }, [activeRailTab, draft, selectedPrompt.prompt, selectedPrompt.archetype])

  const comparedSnapshot = useMemo(
    () => snapshots.find((s) => s.id === compareSnapId) || null,
    [snapshots, compareSnapId],
  )

  const diffResult = useMemo(() => {
    if (!comparedSnapshot) return null
    const tokens = computeWordDiff(comparedSnapshot.text, draft)
    return { tokens, summary: summarizeDiff(tokens) }
  }, [comparedSnapshot, draft])

  const toggleSupportDrawer = () => {
    setActiveRailTab((prev) => (prev ? null : 'lexicon'))
  }

  const toggleRailTab = (tabId) => {
    setActiveRailTab((prev) => (prev === tabId ? null : tabId))
  }

  const labGridClass = [
    'wr2-lab-grid',
    !browserOpen ? 'browser-collapsed' : '',
    activeRailTab && !focusMode ? 'has-rail' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={`wr2-page wr2-wide wr2-stack${focusMode ? ' wr2-focus-mode' : ''}`}>
      {/* Single Compact Studio Bar (Writing Sheet Opens Immediately Below) */}
      <header
        className={`wr2-studio-bar wr2-hide-in-focus${activeRailTab && !focusMode ? ' has-rail' : ''}`}
      >
        <div className="wr2-studio-bar-left">
          <h1 className="wr2-studio-title">{isJa ? 'ライティング・ラボ' : 'Writing Lab'}</h1>
          <button
            type="button"
            className={`wr2-btn wr2-btn-sm${browserOpen ? ' wr2-btn-primary' : ''}`}
            aria-expanded={browserOpen}
            onClick={() => setBrowserOpen((prev) => !prev)}
          >
            {isJa
              ? `テーマ (${WRITING_PROMPT_INDEX.length})`
              : `Prompts (${WRITING_PROMPT_INDEX.length})`}
          </button>

          {visiblePrompts.length > 1 && (!browserOpen || (activeRailTab && !focusMode)) && (
            <div
              className={`wr2-compact-prompt-bar${!browserOpen ? ' is-browser-collapsed' : ' is-rail-fallback'}`}
            >
              <label htmlFor={mobilePromptSelectId} className="wr2-sr-only">
                {isJa ? 'テーマを選ぶ' : 'Select prompt'}
              </label>
              <select
                id={mobilePromptSelectId}
                className="wr2-select"
                value={selectedPrompt.id}
                onChange={(e) => {
                  const target = visiblePrompts.find((p) => p.id === e.target.value)
                  if (target) selectPrompt(target)
                }}
              >
                {visiblePrompts.map((p, idx) => (
                  <option key={p.id} value={p.id}>
                    {String(idx + 1).padStart(2, '0')}. {p.title}
                    {draftIds.has(p.id) ? ' *' : ''}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="wr2-studio-bar-right">
          <div className="wr2-segmented" role="group" aria-label={isJa ? '書体' : 'Typeface'}>
            {FONT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={fontId === opt.id ? 'is-active' : ''}
                aria-pressed={fontId === opt.id}
                onClick={() => setFontId(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="wr2-btn wr2-btn-sm"
            onClick={() => {
              setFocusMode(true)
              setActiveRailTab(null)
            }}
          >
            {isJa ? '集中モード' : 'Focus Mode'}
          </button>

          <button
            type="button"
            className={`wr2-btn wr2-btn-sm${activeRailTab ? ' wr2-btn-primary' : ''}`}
            aria-expanded={Boolean(activeRailTab)}
            onClick={toggleSupportDrawer}
          >
            {isJa ? '支援ツール' : 'Support Tools'}
          </button>
        </div>
      </header>

      {/* Quiet Focus Mode Exit Bar */}
      {focusMode && (
        <div className="wr2-focus-bar" role="region" aria-label={isJa ? '集中モード操作' : 'Focus mode controls'}>
          <span>
            {selectedPrompt.title} · <strong className="wr2-mono">{wordCount}</strong>{' '}
            {isJa ? '語' : wordCount === 1 ? 'word' : 'words'}
          </span>
          <div className="wr2-btn-group">
            <div className="wr2-segmented" role="group" aria-label={isJa ? '書体切替' : 'Typeface'}>
              {FONT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={fontId === opt.id ? 'is-active' : ''}
                  aria-pressed={fontId === opt.id}
                  onClick={() => setFontId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="wr2-btn wr2-btn-sm"
              onClick={() => setFocusMode(false)}
            >
              {isJa ? '集中モードを終了 (Esc)' : 'Exit Focus Mode (Esc)'}
            </button>
          </div>
        </div>
      )}

      {/* Main Editorial Workspace */}
      <div className={labGridClass}>
        {/* Left Column: Category & Prompt Browser */}
        {browserOpen && !focusMode && (
          <aside className="wr2-prompt-rail" aria-label={isJa ? 'テーマ一覧' : 'Prompt browser'}>
            <div className="wr2-prompt-rail-controls">
              <div>
                <label htmlFor={catSelectId} className="wr2-field-label">
                  {isJa ? 'カテゴリー' : 'Topic'}
                </label>
                <select
                  id={catSelectId}
                  className="wr2-select"
                  value={categoryFilter}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                >
                  <option value="all">
                    {isJa
                      ? `全13カテゴリー (${WRITING_PROMPT_INDEX.length})`
                      : `All 13 Topics (${WRITING_PROMPT_INDEX.length})`}
                  </option>
                  <option value="drafts">
                    {isJa ? `下書き済み (${draftIds.size})` : `My Drafts (${draftIds.size})`}
                  </option>
                  {WRITING_CATEGORIES.map((cat, idx) => (
                    <option key={cat.id} value={cat.id}>
                      {String(idx + 1).padStart(2, '0')}. {isJa ? cat.jaTitle : cat.title} (
                      {categoryCounts[cat.id] || 0})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={searchInputId} className="wr2-field-label">
                  {isJa ? '検索' : 'Search'}
                </label>
                <input
                  id={searchInputId}
                  type="search"
                  className="wr2-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={isJa ? '259テーマから検索...' : 'Search 259 prompts...'}
                />
              </div>

              {activeCategoryObj && activeCategoryObj.subcategories.length > 0 && (
                <div className="wr2-subcat-pills" role="group" aria-label={isJa ? 'サブカテゴリー' : 'Subtopics'}>
                  <button
                    type="button"
                    className={`wr2-subcat-pill${subcategoryFilter === 'all' ? ' is-active' : ''}`}
                    aria-pressed={subcategoryFilter === 'all'}
                    onClick={() => setSubcategoryFilter('all')}
                  >
                    {isJa ? 'すべて' : 'All'}
                  </button>
                  {activeCategoryObj.subcategories.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      className={`wr2-subcat-pill${subcategoryFilter === sub.id ? ' is-active' : ''}`}
                      aria-pressed={subcategoryFilter === sub.id}
                      onClick={() => setSubcategoryFilter(sub.id)}
                    >
                      {isJa ? sub.jaTitle : sub.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="wr2-prompt-list" role="region" aria-label={isJa ? 'テーマ一覧' : 'Matching prompts'}>
              {visiblePrompts.length === 0 ? (
                <div className="wr2-prompt-empty">
                  <p className="wr2-small">
                    {categoryFilter === 'drafts' && !searchQuery.trim()
                      ? isJa
                        ? 'まだ下書き済みのテーマはありません。紙面で書き始めると自動で保存されます。'
                        : 'No drafted prompts yet. Start writing on the sheet to save automatically.'
                      : isJa
                        ? '一致するテーマが見つかりませんでした。'
                        : 'No prompts match this filter.'}
                  </p>
                  {globalSearchMatches > 0 && (
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-sm wr2-btn-primary"
                      onClick={() => {
                        setCategoryFilter('all')
                        setSubcategoryFilter('all')
                      }}
                    >
                      {isJa
                        ? `全259テーマから検索 (${globalSearchMatches}件)`
                        : `Search all 259 prompts (${globalSearchMatches})`}
                    </button>
                  )}
                  {(searchQuery || subcategoryFilter !== 'all' || categoryFilter === 'drafts') && (
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs"
                      onClick={() => {
                        setSearchQuery('')
                        setSubcategoryFilter('all')
                        setSessionDraftPinId(null)
                        if (categoryFilter === 'drafts') setCategoryFilter('all')
                      }}
                    >
                      {isJa ? '絞り込みを解除' : 'Clear filter'}
                    </button>
                  )}
                </div>
              ) : (
                visiblePrompts.map((item, idx) => {
                  const isSelected = item.id === selectedPrompt.id
                  const hasDraft = draftIds.has(item.id)
                  const sub = getSubcategoryById(item.subcategory)
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`wr2-prompt-item${isSelected ? ' is-selected' : ''}`}
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => selectPrompt(item)}
                    >
                      <span className="wr2-prompt-num">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="wr2-prompt-item-body">
                        <span className="wr2-prompt-item-title" lang="en">
                          {item.title}
                        </span>
                        {isJa && item.jaTitle && (
                          <span className="wr2-prompt-item-sub" lang="ja">
                            {item.jaTitle}
                          </span>
                        )}
                        <span className="wr2-prompt-item-sub">
                          {isJa ? sub?.jaTitle || sub?.title : sub?.title}
                        </span>
                      </span>
                      {hasDraft && (
                        <span
                          className="wr2-draft-dot"
                          title={isJa ? '下書き保存済み' : 'Draft saved'}
                        >
                          <span className="wr2-sr-only">
                            {isJa ? '下書きあり' : 'Has saved draft'}
                          </span>
                        </span>
                      )}
                    </button>
                  )
                })
              )}
            </div>
          </aside>
        )}

        {/* Center Stage: Serene Centered 68ch Writing Sheet */}
        <div className="wr2-editor-stage" ref={sheetRef}>
          <section
            className="wr2-writing-sheet"
            aria-label={isJa ? 'ライティング・シート' : 'Writing sheet'}
          >
            <div className="wr2-sheet-body">
              <div className="wr2-sheet-meta">
                <span>
                  {isJa ? selectedCategory?.jaTitle : selectedCategory?.title}
                  {selectedSubcategory
                    ? ` · ${isJa ? selectedSubcategory.jaTitle : selectedSubcategory.title}`
                    : ''}
                </span>
                <span className="wr2-mono">
                  {String(selectedPosition + 1).padStart(2, '0')} / {Math.max(1, visiblePrompts.length)}
                </span>
              </div>

              <h2 className="wr2-prompt-heading" lang="en">
                {selectedPrompt.prompt}
              </h2>

              {detail?.intro ? (
                <p className="wr2-prompt-intro" lang="en">
                  {detail.intro}
                </p>
              ) : detailState.loading ? (
                <p className="wr2-prompt-intro">
                  {isJa ? 'ヒントを読み込んでいます...' : 'Loading prompt notes...'}
                </p>
              ) : null}

              {isJa && detail?.jaIntro && (
                <p className="wr2-jp" lang="ja">
                  {detail.jaIntro}
                </p>
              )}

              {/* Compact Disclosure for Optional Writing Style */}
              {!focusMode && availableStyles.length > 0 && (
                <details className="wr2-disclosure">
                  <summary>
                    {activeStyleMeta
                      ? isJa
                        ? `文体: ${activeStyleMeta.jaLabel || activeStyleMeta.label}`
                        : `Style: ${activeStyleMeta.label}`
                      : isJa
                        ? '文体を選ぶ（任意）'
                        : 'Writing style (optional)'}
                  </summary>
                  <div className="wr2-disclosure-body">
                    <div
                      className="wr2-chip-row"
                      role="group"
                      aria-label={isJa ? '任意の文体スタイル' : 'Optional writing style'}
                    >
                      {availableStyles.map((styleId) => {
                        const styleMeta = getStyleById(styleId)
                        const active = selectedStyle === styleId
                        return (
                          <button
                            key={styleId}
                            type="button"
                            className={`wr2-style-chip${active ? ' is-active' : ''}`}
                            aria-pressed={active}
                            onClick={() => handleStyleToggle(styleId)}
                          >
                            {isJa && styleMeta?.jaLabel ? styleMeta.jaLabel : styleMeta?.label || styleId}
                          </button>
                        )
                      })}
                    </div>
                    {activeStyleMeta && (
                      <p className="wr2-small">
                        {isJa ? activeStyleMeta.jaHint : activeStyleMeta.hint}
                      </p>
                    )}
                  </div>
                </details>
              )}

              {/* Optional Pinned Vocabulary */}
              {pinnedTerms.length > 0 && (
                <div className="wr2-whisper-strip" role="region" aria-label={isJa ? '手元の語彙メモ' : 'Pinned vocabulary'}>
                  <div className="wr2-whisper-header">
                    <span className="wr2-whisper-title">
                      {isJa ? '手元に留めた表現' : 'Pinned expressions'}
                    </span>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                      onClick={() => setPinnedTerms([])}
                    >
                      {isJa ? 'クリア' : 'Clear'}
                    </button>
                  </div>
                  <div className="wr2-whisper-pills">
                    {pinnedTerms.map((entry) => (
                      <span key={entry.term} className="wr2-whisper-pill" title={entry.meaning}>
                        <span lang="en">{entry.term}</span>
                        <button
                          type="button"
                          className="wr2-whisper-remove"
                          aria-label={isJa ? `${entry.term} を外す` : `Remove ${entry.term}`}
                          onClick={() => togglePinnedTerm(entry)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Optional Pinned Worksheet Notes */}
              {pinWorksheetNotes && filledWorksheetEntries.length > 0 && (
                <div className="wr2-whisper-strip" role="region" aria-label={isJa ? 'ピン留めした思考メモ' : 'Pinned worksheet notes'}>
                  <div className="wr2-whisper-header">
                    <span className="wr2-whisper-title">
                      {isJa ? 'ピン留めした思考メモ' : 'Pinned notes'}
                    </span>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                      onClick={() => setPinWorksheetNotes(false)}
                    >
                      {isJa ? 'ピン解除' : 'Unpin'}
                    </button>
                  </div>
                  <div className="wr2-whisper-notes">
                    {filledWorksheetEntries.map((entry) => (
                      <div key={entry.id}>
                        <strong>{entry.label}:</strong> {entry.text}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Seamless Borderless Prose Textarea */}
              <div className="wr2-canvas-wrap">
                <label htmlFor={editorTextareaId} className="wr2-sr-only">
                  {isJa ? '英文下書き' : 'English writing draft'}
                </label>
                <textarea
                  id={editorTextareaId}
                  lang="en"
                  className={`wr2-canvas-textarea ${activeFont.className}`.trim()}
                  value={draft}
                  onChange={(e) => handleDraftChange(e.target.value)}
                  maxLength={WRITING_DRAFT_LIMIT}
                  rows={14}
                  placeholder={
                    isJa
                      ? '英語で自由に書き始めましょう...'
                      : 'Start writing in English...'
                  }
                />
              </div>

              {/* Quiet Sheet Footer */}
              <div className="wr2-sheet-footer">
                <div className="wr2-draft-status" role="status" aria-live="polite">
                  <span>
                    <strong>{wordCount}</strong> {isJa ? '語' : wordCount === 1 ? 'word' : 'words'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{formatReadingTime(wordCount, isJa)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {!savedOk
                      ? isJa
                        ? '端末保存不可: コピーしてください'
                        : 'Save unavailable: copy draft'
                      : draft.trim()
                        ? isJa
                          ? '自動保存済み'
                          : 'Saved locally'
                        : isJa
                          ? '自動保存'
                          : 'Autosaves'}
                  </span>
                  {statusNotice && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="wr2-status-notice">{statusNotice}</span>
                    </>
                  )}
                </div>

                <div className="wr2-btn-group">
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs"
                    disabled={!draft.trim()}
                    onClick={() => handleSaveSnapshot()}
                  >
                    {isJa ? '履歴保存' : 'Save Snapshot'}
                  </button>
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs"
                    disabled={!draft.trim()}
                    onClick={handleCopyDraft}
                  >
                    {isJa ? 'コピー' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs"
                    disabled={!draft.trim()}
                    onClick={handleExportMarkdown}
                  >
                    .md
                  </button>
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs"
                    disabled={!draft.trim()}
                    onClick={handlePrintPdf}
                  >
                    {isJa ? '印刷 / PDF' : 'Print / PDF'}
                  </button>
                </div>
              </div>

              {!focusMode && (
                <div className="wr2-sheet-subfooter">
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                    disabled={!prevPrompt}
                    onClick={() => prevPrompt && selectPrompt(prevPrompt)}
                  >
                    ← {isJa ? '前のテーマ' : 'Previous prompt'}
                  </button>
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                    disabled={!nextPrompt}
                    onClick={() => nextPrompt && selectPrompt(nextPrompt)}
                  >
                    {isJa ? '次のテーマ' : 'Next prompt'} →
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Mobile Overlay Backdrop */}
        {activeRailTab && !focusMode && (
          <div
            className="wr2-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setActiveRailTab(null)}
          />
        )}

        {/* Single Right-Hand Support Rail */}
        {activeRailTab && !focusMode && (
          <aside
            className="wr2-support-rail"
            role={isMobileViewport ? 'dialog' : undefined}
            aria-modal={isMobileViewport ? 'true' : undefined}
            aria-label={isJa ? 'ライティング支援ツール' : 'Support tools'}
          >
            <div className="wr2-rail-header">
              <div className="wr2-rail-tabs" role="tablist" aria-label={isJa ? '支援タブ' : 'Support tabs'}>
                {RAIL_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeRailTab === tab.id}
                    className={`wr2-rail-tab${activeRailTab === tab.id ? ' is-active' : ''}`}
                    onClick={() => setActiveRailTab(tab.id)}
                  >
                    {isJa ? tab.ja : tab.en}
                    {tab.id === 'snapshots' && snapshots.length > 0 ? ` (${snapshots.length})` : ''}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                aria-label={isJa ? 'パネルを閉じる' : 'Close panel'}
                onClick={() => setActiveRailTab(null)}
              >
                ×
              </button>
            </div>

            <div className="wr2-rail-body">
              {/* TAB 1: CONTEXTUAL LEXICON (Flattened Hairline Rows) */}
              {activeRailTab === 'lexicon' && (
                <>
                  {detailState.loading ? (
                    <p className="wr2-loading-note">
                      {isJa ? '語彙を読み込んでいます...' : 'Loading lexicon...'}
                    </p>
                  ) : !detail?.lexicon?.groups?.length ? (
                    <p className="wr2-loading-note">
                      {isJa
                        ? 'このテーマの語彙データを準備中です。'
                        : 'Lexicon entries are unavailable for this prompt.'}
                    </p>
                  ) : (
                    <>
                      <div className="wr2-rail-section">
                        <label htmlFor={lexSearchId} className="wr2-sr-only">
                          {isJa ? '語彙を検索' : 'Filter lexicon'}
                        </label>
                        <input
                          id={lexSearchId}
                          type="search"
                          className="wr2-input"
                          value={lexSearch}
                          onChange={(e) => setLexSearch(e.target.value)}
                          placeholder={isJa ? '語彙を検索...' : 'Filter vocabulary...'}
                        />
                        <div className="wr2-segmented" role="group" aria-label={isJa ? '語彙の範囲' : 'Vocabulary filter'}>
                          {[
                            { id: 'all', en: 'All', ja: 'すべて' },
                            { id: 'core', en: 'Core', ja: '基本' },
                            { id: 'nuanced', en: 'Nuanced', ja: '繊細' },
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              className={lexDepthFilter === opt.id ? 'is-active' : ''}
                              aria-pressed={lexDepthFilter === opt.id}
                              onClick={() => setLexDepthFilter(opt.id)}
                            >
                              {isJa ? opt.ja : opt.en}
                            </button>
                          ))}
                        </div>
                      </div>

                      {filteredLexiconGroups.length === 0 ? (
                        <p className="wr2-small">
                          {isJa ? '一致する語彙がありません。' : 'No matching entries.'}
                        </p>
                      ) : (
                        filteredLexiconGroups.map((group) => (
                          <div key={group.theme} className="wr2-lex-group">
                            <h3 className="wr2-lex-group-title" lang="en">
                              {group.theme}
                            </h3>
                            {isJa && group.jaTheme && (
                              <p className="wr2-small" lang="ja">
                                {group.jaTheme}
                              </p>
                            )}
                            <div className="wr2-lex-list">
                              {group.items.map((item) => {
                                const isPinned = pinnedTerms.some((p) => p.term === item.term)
                                return (
                                  <div key={item.term} className="wr2-lex-item">
                                    <div className="wr2-lex-term-row">
                                      <span className="wr2-lex-term-wrap">
                                        <span className="wr2-lex-term" lang="en">
                                          {item.term}
                                        </span>
                                        {item.pos && <span className="wr2-lex-pos">{item.pos}</span>}
                                      </span>
                                      <button
                                        type="button"
                                        className={`wr2-btn wr2-btn-xs ${isPinned ? 'wr2-btn-primary' : 'wr2-btn-ghost'}`}
                                        aria-pressed={isPinned}
                                        onClick={() => togglePinnedTerm(item)}
                                      >
                                        {isPinned
                                          ? isJa
                                            ? '留め中'
                                            : 'Pinned'
                                          : isJa
                                            ? '+ 留める'
                                            : '+ Pin'}
                                      </button>
                                    </div>
                                    <p className="wr2-lex-meaning" lang="en">
                                      {item.meaning}
                                    </p>
                                    {item.example && (
                                      <p className="wr2-lex-example" lang="en">
                                        &ldquo;{item.example}&rdquo;
                                      </p>
                                    )}
                                  </div>
                                )
                              })}
                            </div>
                          </div>
                        ))
                      )}

                      {Array.isArray(detail.lexicon.patterns) && detail.lexicon.patterns.length > 0 && (
                        <div className="wr2-lex-group">
                          <h3 className="wr2-lex-group-title">
                            {isJa ? '文の組み立て' : 'Sentence patterns'}
                          </h3>
                          <div className="wr2-lex-list">
                            {detail.lexicon.patterns.map((pat, idx) => (
                              <div key={idx} className="wr2-lex-item">
                                <div className="wr2-lex-term" lang="en">
                                  {pat.frame}
                                </div>
                                <p className="wr2-lex-meaning" lang="en">
                                  {pat.note}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {Array.isArray(detail.lexicon.distinctions) &&
                        detail.lexicon.distinctions.length > 0 && (
                          <div className="wr2-lex-group">
                            <h3 className="wr2-lex-group-title">
                              {isJa ? 'ニュアンスの違い' : 'Subtle distinctions'}
                            </h3>
                            <div className="wr2-lex-list">
                              {detail.lexicon.distinctions.map((dist, idx) => (
                                <div key={idx} className="wr2-distinction-row">
                                  <span className="wr2-distinction-pair" lang="en">
                                    {dist.pair}
                                  </span>
                                  <p className="wr2-lex-meaning" lang="en">
                                    {dist.difference}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                    </>
                  )}
                </>
              )}

              {/* TAB 2: MULTI-DEPTH SAMPLES */}
              {activeRailTab === 'samples' && (
                <>
                  {detail?.correspondenceGuide && (
                    <div className="wr2-rail-section">
                      <span className="wr2-kicker">
                        {isJa ? '構成とトーンの目安' : 'Structure & tone'}
                      </span>
                      {detail.correspondenceGuide.toneTarget && (
                        <p className="wr2-small" lang="en">
                          <strong>{isJa ? 'トーン: ' : 'Tone: '}</strong>
                          {detail.correspondenceGuide.toneTarget}
                        </p>
                      )}
                      {Array.isArray(detail.correspondenceGuide.moves) &&
                        detail.correspondenceGuide.moves.length > 0 && (
                          <div className="wr2-lex-list">
                            {detail.correspondenceGuide.moves.map((move, idx) => (
                              <div key={idx} className="wr2-lex-item" lang="en">
                                <span className="wr2-mono">{idx + 1}. </span>
                                {String(move).replace(/^\d+\.\s*/, '')}
                              </div>
                            ))}
                          </div>
                        )}
                      {Array.isArray(detail.correspondenceGuide.reusableFrames) &&
                        detail.correspondenceGuide.reusableFrames.length > 0 && (
                          <div className="wr2-lex-list">
                            {detail.correspondenceGuide.reusableFrames.map((frame, idx) => (
                              <p key={idx} className="wr2-lex-example" lang="en">
                                &ldquo;{frame}&rdquo;
                              </p>
                            ))}
                          </div>
                        )}
                    </div>
                  )}

                  {detailState.loading ? (
                    <p className="wr2-loading-note">
                      {isJa ? '作例を読み込んでいます...' : 'Loading sample responses...'}
                    </p>
                  ) : samples.length === 0 ? (
                    <p className="wr2-loading-note">
                      {isJa ? 'このテーマの作例は準備中です。' : 'No sample responses available.'}
                    </p>
                  ) : !samplesRevealed ? (
                    <div className="wr2-rail-section">
                      <p className="wr2-small">
                        {isJa
                          ? '最初の一文を書き出してから開くと、自分の切り口と比較しやすくなります。'
                          : 'Try writing an opening line of your own first, or open three sample responses at different depths.'}
                      </p>
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-sm wr2-btn-primary"
                        onClick={() => setSamplesRevealed(true)}
                      >
                        {isJa ? `作例を見る (${samples.length}編)` : `Show ${samples.length} sample responses`}
                      </button>
                    </div>
                  ) : (
                    <div className="wr2-rail-section">
                      <div className="wr2-snapshot-head">
                        <div className="wr2-segmented" role="tablist" aria-label={isJa ? '作例の選択' : 'Choose sample'}>
                          {samples.map((samp, idx) => (
                            <button
                              key={`${samp.depth}-${idx}`}
                              type="button"
                              role="tab"
                              aria-selected={activeSampleIdx === idx}
                              className={activeSampleIdx === idx ? 'is-active' : ''}
                              onClick={() => setActiveSampleIdx(idx)}
                            >
                              {samp.depth}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                          onClick={() => setSamplesRevealed(false)}
                        >
                          {isJa ? '隠す' : 'Hide'}
                        </button>
                      </div>

                      {activeSample && (
                        <div>
                          <h3 className="wr2-lex-group-title" lang="en">
                            {activeSample.title}
                          </h3>
                          {activeSample.angle && (
                            <p className="wr2-small" lang="en">
                              {activeSample.angle}
                            </p>
                          )}
                          <div className="wr2-sample-prose" lang="en">
                            {String(activeSample.text || '')
                              .replace(/\r\n/g, '\n')
                              .split(/\n{2,}/)
                              .map((para, i) => (
                                <p key={i}>{para}</p>
                              ))}
                            {activeSample.craftNote && (
                              <div className="wr2-sample-craft">
                                <strong>{isJa ? 'ポイント: ' : 'Craft note: '}</strong>
                                {activeSample.craftNote}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* TAB 3: PROMPT-SPECIFIC WORKSHEET */}
              {activeRailTab === 'worksheet' && (
                <div className="wr2-rail-section">
                  <div className="wr2-snapshot-head">
                    <span className="wr2-kicker">
                      {isJa && detail?.worksheet?.jaArchetype
                        ? detail.worksheet.jaArchetype
                        : detail?.worksheet?.archetype || selectedPrompt.archetype}
                    </span>
                    <button
                      type="button"
                      className={`wr2-btn wr2-btn-xs${pinWorksheetNotes ? ' wr2-btn-primary' : ''}`}
                      aria-pressed={pinWorksheetNotes}
                      disabled={filledWorksheetEntries.length === 0}
                      onClick={() => setPinWorksheetNotes((prev) => !prev)}
                    >
                      {pinWorksheetNotes
                        ? isJa
                          ? 'ピン留め中'
                          : 'Pinned'
                        : isJa
                          ? '下書き上にピン留め'
                          : 'Pin above draft'}
                    </button>
                  </div>

                  <div>
                    {worksheetSteps.map((step, idx) => {
                      const stepInputId = `${editorTextareaId}-ws-${step.id}`
                      return (
                        <div key={step.id} className="wr2-worksheet-step">
                          <label htmlFor={stepInputId}>
                            <span className="wr2-mono">{idx + 1}. </span>
                            {isJa && step.jaLabel ? step.jaLabel : step.label}
                          </label>
                          <p className="wr2-small" lang="en">
                            {step.prompt}
                          </p>
                          <textarea
                            id={stepInputId}
                            className="wr2-worksheet-textarea"
                            value={worksheetNotes[step.id] || ''}
                            onChange={(e) => handleWorksheetChange(step.id, e.target.value)}
                            placeholder={isJa ? '短いメモ...' : 'Quick notes...'}
                          />
                        </div>
                      )
                    })}
                  </div>

                  {filledWorksheetEntries.length > 0 && (
                    <div>
                      {!confirmClearNotes ? (
                        <button
                          type="button"
                          className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                          onClick={() => setConfirmClearNotes(true)}
                        >
                          {isJa ? 'メモを消去' : 'Clear notes'}
                        </button>
                      ) : (
                        <div className="wr2-inline-confirm">
                          <span>{isJa ? 'メモをすべて消去しますか？' : 'Clear all notes?'}</span>
                          <div className="wr2-btn-group">
                            <button
                              type="button"
                              className="wr2-btn wr2-btn-xs wr2-btn-danger"
                              onClick={handleClearWorksheet}
                            >
                              {isJa ? '消去' : 'Clear'}
                            </button>
                            <button
                              type="button"
                              className="wr2-btn wr2-btn-xs"
                              onClick={() => setConfirmClearNotes(false)}
                            >
                              {isJa ? '戻る' : 'Cancel'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: CRAFT CHECK */}
              {activeRailTab === 'craft' && craftAnalysis && (
                <>
                  <div className="wr2-rail-section">
                    <p className="wr2-small">
                      {isJa ? EXPRESSIVE_DIAGNOSTIC_NOTE_JA : EXPRESSIVE_DIAGNOSTIC_NOTE}
                    </p>
                    <div className="wr2-metrics-line">
                      <span>
                        <strong>{craftAnalysis.words}</strong> {isJa ? '語' : 'words'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        <strong>{craftAnalysis.sentences}</strong> {isJa ? '文' : 'sentences'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        <strong>{craftAnalysis.avgSentenceLength}w</strong> {isJa ? '平均' : 'avg'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatAloudTime(craftAnalysis.readingTimeAloudSec, isJa)}</span>
                    </div>
                  </div>

                  <div className="wr2-rail-section">
                    {craftAnalysis.observations.map((obs, idx) => (
                      <div key={idx} className="wr2-obs-row">
                        <strong>{isJa ? obs.jaTitle : obs.title}</strong>
                        <span>{isJa ? obs.jaDetail : obs.detail}</span>
                      </div>
                    ))}
                  </div>

                  {craftAnalysis.sentenceLengths.length > 0 && (
                    <div className="wr2-rail-section">
                      <span className="wr2-field-label">
                        {isJa ? '文の長さリズム' : 'Sentence-length rhythm'}
                      </span>
                      <div className="wr2-rhythm-strip">
                        {craftAnalysis.sentenceLengths.slice(0, 24).map((len, idx) => {
                          const pct = Math.min(100, Math.max(8, Math.round((len / 36) * 100)))
                          const barClass = len <= 8 ? 'is-short' : len >= 28 ? 'is-long' : ''
                          return (
                            <div key={idx} className="wr2-rhythm-row">
                              <span className="wr2-mono">S{idx + 1}</span>
                              <div className="wr2-rhythm-track" aria-hidden="true">
                                <div className={`wr2-rhythm-bar ${barClass}`.trim()} style={{ width: `${pct}%` }} />
                              </div>
                              <span className="wr2-mono">{len}w</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  {craftAnalysis.words > 0 && (
                    <div className="wr2-rail-section">
                      {craftAnalysis.clicheHits.length > 0 && (
                        <div className="wr2-lex-group">
                          <h3 className="wr2-lex-group-title">
                            {isJa ? '定型表現' : 'Stock phrases'}
                          </h3>
                          <div className="wr2-lex-list">
                            {craftAnalysis.clicheHits.map((hit) => (
                              <div key={hit.phrase} className="wr2-lex-item">
                                <strong className="wr2-lex-term">
                                  &ldquo;{hit.phrase}&rdquo; ({hit.count}x)
                                </strong>
                                <p className="wr2-lex-meaning">{hit.note}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {craftAnalysis.inflationHits.length > 0 && (
                        <div className="wr2-lex-group">
                          <h3 className="wr2-lex-group-title">
                            {isJa ? '硬めの語彙' : 'Stiff wording'}
                          </h3>
                          <div className="wr2-lex-list">
                            {craftAnalysis.inflationHits.map((hit) => (
                              <div key={hit.word} className="wr2-lex-item">
                                <strong className="wr2-lex-term">
                                  {hit.word} ({hit.count}x)
                                </strong>
                                <p className="wr2-lex-meaning">
                                  {isJa ? '平易な候補: ' : 'Plainer options: '}
                                  {hit.suggestion}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {craftAnalysis.echoHits.length > 0 && (
                        <div className="wr2-lex-group">
                          <h3 className="wr2-lex-group-title">
                            {isJa ? '近接する語の反復' : 'Close word echoes'}
                          </h3>
                          <div className="wr2-chip-row">
                            {craftAnalysis.echoHits.map((hit) => (
                              <span key={hit.stem} className="wr2-tag wr2-tag-blue" title={hit.note}>
                                {hit.word} ({hit.windowCount}x)
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="wr2-lex-group">
                        <h3 className="wr2-lex-group-title">
                          {isJa ? '五感・身体の手がかり' : 'Sensory detail'}
                        </h3>
                        <div className="wr2-chip-row">
                          {SENSORY_CHANNEL_LABELS.map((ch) => {
                            const count = craftAnalysis.sensoryAnchors[ch.key] || 0
                            const matched = craftAnalysis.sensoryAnchors.matches[ch.key] || []
                            return (
                              <span
                                key={ch.key}
                                className={`wr2-tag${count > 0 ? ' wr2-tag-blue' : ''}`}
                                title={matched.length > 0 ? matched.join(', ') : undefined}
                              >
                                {isJa ? ch.ja : ch.en}: {count}
                              </span>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="wr2-rail-section">
                    <h3 className="wr2-lex-group-title">
                      {isJa ? '6つの推敲チェックリスト' : 'Voice reflection'}
                    </h3>
                    <div>
                      {VOICE_REFLECTION_DIMENSIONS.map((dim) => {
                        const entry = voiceChecklist[dim.id] || { state: 'unchecked', note: '' }
                        return (
                          <div key={dim.id} className="wr2-checklist-item">
                            <strong className="wr2-lex-term">
                              {isJa ? dim.jaTitle : dim.title}
                            </strong>
                            <p className="wr2-small">
                              {isJa ? dim.jaQuestion : dim.question}
                            </p>
                            <div
                              className="wr2-checklist-states"
                              role="group"
                              aria-label={isJa ? dim.jaTitle : dim.title}
                            >
                              <button
                                type="button"
                                className={`wr2-state-btn${entry.state === 'solid' ? ' is-solid' : ''}`}
                                aria-pressed={entry.state === 'solid'}
                                onClick={() => handleChecklistState(dim.id, 'solid')}
                              >
                                {isJa ? '確認済み' : 'Solid'}
                              </button>
                              <button
                                type="button"
                                className={`wr2-state-btn${entry.state === 'revisit' ? ' is-revisit' : ''}`}
                                aria-pressed={entry.state === 'revisit'}
                                onClick={() => handleChecklistState(dim.id, 'revisit')}
                              >
                                {isJa ? '見直す' : 'Revisit'}
                              </button>
                            </div>
                            <input
                              type="text"
                              className="wr2-input"
                              value={entry.note}
                              onChange={(e) => handleChecklistNote(dim.id, e.target.value)}
                              aria-label={isJa ? `${dim.jaTitle}のメモ` : `${dim.title} note`}
                              placeholder={isJa ? '推敲メモ...' : 'Revision note...'}
                            />
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </>
              )}

              {/* TAB 5: SNAPSHOTS & DIFF */}
              {activeRailTab === 'snapshots' && (
                <>
                  <div className="wr2-rail-section">
                    <label htmlFor={snapLabelId} className="wr2-field-label">
                      {isJa ? 'スナップショット保存' : 'Save revision snapshot'}
                    </label>
                    <input
                      id={snapLabelId}
                      type="text"
                      className="wr2-input"
                      value={snapshotLabel}
                      onChange={(e) => setSnapshotLabel(e.target.value)}
                      placeholder={isJa ? '例: 初稿、推敲後...' : 'e.g., First draft, Tightened ending...'}
                    />
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-sm wr2-btn-primary"
                      disabled={!draft.trim()}
                      onClick={() => handleSaveSnapshot(snapshotLabel)}
                    >
                      {isJa ? '保存する' : 'Save Snapshot'}
                    </button>
                  </div>

                  {comparedSnapshot && diffResult && (
                    <div className="wr2-rail-section">
                      <div className="wr2-snapshot-head">
                        <strong className="wr2-lex-term">
                          {isJa
                            ? `差分: 「${comparedSnapshot.label}」 → 現在`
                            : `Diff: "${comparedSnapshot.label}" → Current`}
                        </strong>
                        <button
                          type="button"
                          className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                          onClick={() => setCompareSnapId(null)}
                        >
                          {isJa ? '閉じる' : 'Close'}
                        </button>
                      </div>
                      <div className="wr2-metrics-line">
                        <span>+{diffResult.summary.addedWords} {isJa ? '追加' : 'added'}</span>
                        <span>-{diffResult.summary.removedWords} {isJa ? '削除' : 'cut'}</span>
                        <span>{diffResult.summary.unchangedWords} {isJa ? '維持' : 'kept'}</span>
                      </div>
                      <div className="wr2-diff-view" lang="en">
                        {diffResult.tokens.map((tok, idx) => {
                          if (tok.type === 'add') {
                            return (
                              <ins key={idx} className="wr2-diff-add">
                                {tok.text}
                              </ins>
                            )
                          }
                          if (tok.type === 'del') {
                            return (
                              <del key={idx} className="wr2-diff-del">
                                {tok.text}
                              </del>
                            )
                          }
                          return <span key={idx}>{tok.text}</span>
                        })}
                      </div>
                    </div>
                  )}

                  <div className="wr2-rail-section">
                    {snapshots.length === 0 ? (
                      <p className="wr2-small">
                        {isJa
                          ? 'まだ履歴はありません。書き直す前に保存しておくと差分比較や復元ができます。'
                          : 'No snapshots saved yet. Save a version before revising to compare diffs or restore.'}
                      </p>
                    ) : (
                      <div>
                        {snapshots.map((snap) => {
                          const isComparing = compareSnapId === snap.id
                          const isConfirmingDel = confirmDeleteSnapId === snap.id
                          return (
                            <div key={snap.id} className="wr2-snapshot-item">
                              <div className="wr2-snapshot-head">
                                <strong className="wr2-lex-term">{snap.label}</strong>
                                <span className="wr2-mono wr2-muted">
                                  {snap.words}w · {formatTimestamp(snap.savedAt, isJa)}
                                </span>
                              </div>
                              <div className="wr2-btn-group">
                                <button
                                  type="button"
                                  className={`wr2-btn wr2-btn-xs${isComparing ? ' wr2-btn-primary' : ''}`}
                                  onClick={() => setCompareSnapId(isComparing ? null : snap.id)}
                                >
                                  {isComparing
                                    ? isJa
                                      ? '差分を隠す'
                                      : 'Hide diff'
                                    : isJa
                                      ? '現在と比較'
                                      : 'Compare'}
                                </button>
                                <button
                                  type="button"
                                  className="wr2-btn wr2-btn-xs"
                                  onClick={() => handleRestoreSnapshot(snap)}
                                >
                                  {isJa ? '復元' : 'Restore'}
                                </button>
                                {!isConfirmingDel ? (
                                  <button
                                    type="button"
                                    className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                                    onClick={() => setConfirmDeleteSnapId(snap.id)}
                                  >
                                    {isJa ? '削除' : 'Delete'}
                                  </button>
                                ) : (
                                  <>
                                    <button
                                      type="button"
                                      className="wr2-btn wr2-btn-xs wr2-btn-danger"
                                      onClick={() => handleDeleteSnapshot(snap.id)}
                                    >
                                      {isJa ? '確定' : 'Confirm'}
                                    </button>
                                    <button
                                      type="button"
                                      className="wr2-btn wr2-btn-xs"
                                      onClick={() => setConfirmDeleteSnapId(null)}
                                    >
                                      {isJa ? '戻る' : 'Cancel'}
                                    </button>
                                  </>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Mobile Sticky Bottom Support Bar */}
      {!focusMode && (
        <div className="wr2-mobile-rail-bar" role="region" aria-label={isJa ? 'モバイル支援バー' : 'Support tools'}>
          {RAIL_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={activeRailTab === tab.id ? 'is-active' : ''}
              aria-pressed={activeRailTab === tab.id}
              onClick={() => toggleRailTab(tab.id)}
            >
              {isJa ? tab.ja : tab.en}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default WritingLabWorkspace
