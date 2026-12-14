import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language.jsx'
import {
  WRITING_DRAFT_LIMIT,
  createFreewrite,
  deleteFreewrite,
  deleteSnapshot,
  downloadTextFile,
  escapeHtml,
  exportWritingBundle,
  importWritingBundle,
  listFreewrites,
  printHtmlDocument,
  readProjectTitle,
  readSnapshots,
  readWritingDraft,
  renameFreewrite,
  saveSnapshot,
  saveWritingDraft,
  saveWritingMeta,
  writingWordCount,
} from '../writingDrafts.js'
import {
  ALL_PROMPT_IDS,
  WRITING_PROMPT_INDEX,
  getCategoryById,
  getSubcategoryById,
} from './prompts/taxonomy.js'
import { EXPRESSION_LESSONS } from './expression/expressionData.js'
import { CREATIVE_LESSONS } from './creative/creativeData.js'
import { CREATIVE_WORKSHOPS, getWorkshopStageDraftId } from './workshops/workshopsData.js'
import {
  EXPRESSIVE_DIAGNOSTIC_NOTE,
  EXPRESSIVE_DIAGNOSTIC_NOTE_JA,
  analyzeExpressiveDraft,
} from './expressiveDiagnostics.js'
import { computeWordDiff, summarizeDiff } from './textDiff.js'

const FONT_OPTIONS = [
  { id: 'literata', label: 'Literata', className: 'wr2-font-book' },
  { id: 'newsreader', label: 'Newsreader', className: '' },
  { id: 'sans', label: 'Sans', className: 'wr2-font-sans' },
]

const STREAM_TABS = [
  { id: 'all', en: 'All', ja: 'すべて' },
  { id: 'freewrite', en: 'Freewriting', ja: '自由執筆' },
  { id: 'prompt', en: 'Writing Lab', ja: 'ラボ' },
  { id: 'expression', en: 'Expression', ja: '表現' },
  { id: 'creative', en: 'Creative', ja: '創作' },
]

const UNSAVED_FREEWRITE_ID = '__unsaved_freewrite__'

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

function normalizeStream(raw) {
  if (raw === 'workshop') return 'creative'
  if (['all', 'prompt', 'freewrite', 'expression', 'creative'].includes(raw)) return raw
  return 'all'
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
  return base || fallbackId || 'writing-piece'
}

function formatReadingTime(words, isJa) {
  if (!words || words <= 0) return isJa ? '0分' : '0 min'
  const secs = Math.ceil((words / 238) * 60)
  if (secs < 60) return isJa ? '1分未満' : '< 1 min'
  const mins = Math.max(1, Math.round(words / 238))
  return isJa ? `約${mins}分` : `~${mins} min`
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

function makeUnsavedFreewrite() {
  return {
    id: UNSAVED_FREEWRITE_ID,
    isUnsavedFreewrite: true,
    isFreewrite: true,
    stream: 'freewrite',
    metaStream: 'freewrite',
    badgeEn: 'Freewriting',
    badgeJa: '自由執筆',
    title: '',
    jaTitle: '',
    subtitle: '',
    promptContext: '',
    text: '',
    words: 0,
    snapshotCount: 0,
    createdAt: '',
    updatedAt: '',
    studioHref: null,
  }
}

function collectPortfolioPieces(storage) {
  const pieces = []

  const freewrites = listFreewrites(storage)
  for (const fw of freewrites) {
    const text = readWritingDraft(storage, fw.id)
    const snapshots = readSnapshots(storage, fw.id)
    pieces.push({
      id: fw.id,
      stream: 'freewrite',
      metaStream: 'freewrite',
      badgeEn: 'Freewriting',
      badgeJa: '自由執筆',
      title: fw.title,
      jaTitle: '',
      subtitle: '',
      promptContext: '',
      text,
      words: writingWordCount(text),
      snapshotCount: snapshots.length,
      createdAt: fw.createdAt,
      updatedAt: fw.updatedAt,
      studioHref: null,
      isFreewrite: true,
    })
  }

  for (const prompt of WRITING_PROMPT_INDEX) {
    const text = readWritingDraft(storage, prompt.id)
    const snapshots = readSnapshots(storage, prompt.id)
    if (!text.trim() && snapshots.length === 0) continue
    const cat = getCategoryById(prompt.category)
    const sub = getSubcategoryById(prompt.subcategory)
    pieces.push({
      id: prompt.id,
      stream: 'prompt',
      metaStream: 'prompt',
      badgeEn: 'Writing Lab',
      badgeJa: 'ラボ',
      title: prompt.title,
      jaTitle: prompt.jaTitle || '',
      subtitle: `${cat?.title || prompt.category}${sub ? ` · ${sub.title}` : ''}`,
      promptContext: prompt.prompt,
      text,
      words: writingWordCount(text),
      snapshotCount: snapshots.length,
      createdAt: '',
      updatedAt: snapshots[0]?.savedAt || '',
      studioHref: `#/application/writing/lab?cat=${prompt.category}&prompt=${prompt.id}`,
      isFreewrite: false,
    })
  }

  for (const lesson of EXPRESSION_LESSONS) {
    const id = `exp-${lesson.id}`
    const text = readWritingDraft(storage, id)
    const snapshots = readSnapshots(storage, id)
    if (!text.trim() && snapshots.length === 0) continue
    pieces.push({
      id,
      stream: 'expression',
      metaStream: 'expression',
      badgeEn: `Expression ${lesson.id}`,
      badgeJa: `表現 ${lesson.id}`,
      title: `Expression ${lesson.id}: ${lesson.title}`,
      jaTitle: lesson.jaTitle || '',
      subtitle: lesson.subtitle || '',
      promptContext: lesson.exercise?.prompt || '',
      text,
      words: writingWordCount(text),
      snapshotCount: snapshots.length,
      createdAt: '',
      updatedAt: snapshots[0]?.savedAt || '',
      studioHref: `#/application/writing/expression/${lesson.id}/practice`,
      isFreewrite: false,
    })
  }

  for (const lesson of CREATIVE_LESSONS) {
    const id = `crv-${lesson.id}`
    const text = readWritingDraft(storage, id)
    const snapshots = readSnapshots(storage, id)
    if (!text.trim() && snapshots.length === 0) continue
    pieces.push({
      id,
      stream: 'creative',
      metaStream: 'creative',
      badgeEn: `Creative ${lesson.id}`,
      badgeJa: `創作 ${lesson.id}`,
      title: `Creative ${lesson.id}: ${lesson.title}`,
      jaTitle: lesson.jaTitle || '',
      subtitle: lesson.subtitle || '',
      promptContext: lesson.exercise?.prompt || '',
      text,
      words: writingWordCount(text),
      snapshotCount: snapshots.length,
      createdAt: '',
      updatedAt: snapshots[0]?.savedAt || '',
      studioHref: `#/application/writing/creative/${lesson.id}/practice`,
      isFreewrite: false,
    })
  }

  for (const workshop of CREATIVE_WORKSHOPS) {
    const customTitle = readProjectTitle(storage, workshop.slug) || workshop.defaultProjectTitle
    for (const stage of workshop.stages) {
      const id = getWorkshopStageDraftId(workshop.slug, stage.id)
      if (!id) continue
      const text = readWritingDraft(storage, id)
      const snapshots = readSnapshots(storage, id)
      if (!text.trim() && snapshots.length === 0) continue
      pieces.push({
        id,
        stream: 'creative',
        metaStream: 'workshop',
        badgeEn: `${workshop.title.split(':')[0]} · S${stage.step}`,
        badgeJa: `ワークショップ · 第${stage.step}段階`,
        title: `${customTitle} - Stage ${stage.step}: ${stage.title}`,
        jaTitle: stage.jaTitle || '',
        subtitle: workshop.title,
        promptContext: stage.goal || '',
        text,
        words: writingWordCount(text),
        snapshotCount: snapshots.length,
        createdAt: '',
        updatedAt: snapshots[0]?.savedAt || '',
        studioHref: `#/application/writing/workshops?project=${workshop.slug}&stage=${stage.step}`,
        isFreewrite: false,
      })
    }
  }

  return pieces
}

function buildPortfolioAnthologyMarkdown(pieces) {
  const draftedPieces = pieces.filter((p) => p.text.trim())
  const totalWords = draftedPieces.reduce((sum, p) => sum + p.words, 0)
  const lines = [
    '# My artico Writing Anthology',
    '',
    `- **Exported:** ${buildDateStamp()}`,
    `- **Total Pieces:** ${draftedPieces.length}`,
    `- **Total Words:** ${totalWords.toLocaleString()}`,
    '',
    '---',
    '',
  ]

  const sections = [
    { stream: 'freewrite', heading: 'Freewriting' },
    { stream: 'prompt', heading: 'Writing Lab Prompts' },
    { stream: 'expression', heading: 'The Art of Expression' },
    { stream: 'creative', heading: 'Creative Writing & Workshops' },
  ]

  for (const sec of sections) {
    const group = draftedPieces.filter((p) => p.stream === sec.stream)
    if (group.length === 0) continue
    lines.push(`## ${sec.heading}`)
    lines.push('')
    for (const piece of group) {
      lines.push(`### ${piece.title}`)
      lines.push('')
      if (piece.subtitle) lines.push(`*${piece.subtitle} (${piece.words} words)*`)
      else lines.push(`*${piece.words} words*`)
      lines.push('')
      if (piece.promptContext) {
        lines.push(`> ${piece.promptContext}`)
        lines.push('')
      }
      lines.push(piece.text.trim())
      lines.push('')
      lines.push('---')
      lines.push('')
    }
  }

  return lines.join('\n').trim() + '\n'
}

export function MyWritingPortfolio({ initialStream, initialDraftId, onNavigate }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const searchId = useId()
  const renameTitleId = useId()
  const editorId = useId()
  const snapLabelId = useId()
  const importFileId = useId()
  const fileInputRef = useRef(null)
  const editorRef = useRef(null)

  const [streamFilter, setStreamFilter] = useState(() => normalizeStream(initialStream))
  const [searchQuery, setSearchQuery] = useState('')
  const [pieces, setPieces] = useState(() => collectPortfolioPieces(getSafeStorage()))
  const [selectedId, setSelectedId] = useState(
    () => initialDraftId || pieces[0]?.id || UNSAVED_FREEWRITE_ID,
  )
  const [importNonce, setImportNonce] = useState(0)

  const [fontId, setFontId] = useState('literata')
  const [activeTool, setActiveTool] = useState(null)
  const [snapshotLabel, setSnapshotLabel] = useState('')
  const [compareSnapId, setCompareSnapId] = useState(null)
  const [confirmDeletePiece, setConfirmDeletePiece] = useState(false)
  const [confirmDeleteSnapId, setConfirmDeleteSnapId] = useState(null)
  const [statusNotice, setStatusNotice] = useState('')
  const [backupMessage, setBackupMessage] = useState('')

  useEffect(() => {
    if (initialStream) setStreamFilter(normalizeStream(initialStream))
  }, [initialStream])

  useEffect(() => {
    if (initialDraftId) setSelectedId(initialDraftId)
  }, [initialDraftId])

  const refreshPieces = useCallback(() => {
    setPieces(collectPortfolioPieces(getSafeStorage()))
  }, [])

  const streamCounts = useMemo(() => {
    const counts = { all: pieces.length, prompt: 0, freewrite: 0, expression: 0, creative: 0 }
    for (const p of pieces) {
      if (counts[p.stream] !== undefined) counts[p.stream] += 1
    }
    return counts
  }, [pieces])

  const filteredPieces = useMemo(() => {
    const q = searchQuery.trim().toLocaleLowerCase()
    return pieces.filter((piece) => {
      if (streamFilter !== 'all' && piece.stream !== streamFilter) return false
      if (!q) return true
      return [piece.title, piece.jaTitle, piece.subtitle, piece.text, piece.badgeEn]
        .filter(Boolean)
        .some((v) => String(v).toLocaleLowerCase().includes(q))
    })
  }, [pieces, streamFilter, searchQuery])

  const fallbackUnsaved = useMemo(() => makeUnsavedFreewrite(), [])

  const selectedPiece = useMemo(() => {
    if (selectedId === UNSAVED_FREEWRITE_ID) return fallbackUnsaved
    if (filteredPieces.length > 0) {
      return filteredPieces.find((p) => p.id === selectedId) || filteredPieces[0]
    }
    if (streamFilter === 'freewrite' || pieces.length === 0) {
      return fallbackUnsaved
    }
    return null
  }, [filteredPieces, selectedId, streamFilter, pieces.length, fallbackUnsaved])

  const [liveDraft, setLiveDraft] = useState('')
  const [liveTitle, setLiveTitle] = useState('')
  const [snapshots, setSnapshots] = useState([])

  useEffect(() => {
    if (!selectedPiece || selectedPiece.isUnsavedFreewrite) {
      setLiveDraft('')
      setLiveTitle('')
      setSnapshots([])
      setCompareSnapId(null)
      setConfirmDeletePiece(false)
      setConfirmDeleteSnapId(null)
      setSnapshotLabel('')
      return
    }
    const store = getSafeStorage()
    setLiveDraft(readWritingDraft(store, selectedPiece.id))
    setLiveTitle(selectedPiece.title)
    setSnapshots(readSnapshots(store, selectedPiece.id))
    setCompareSnapId(null)
    setConfirmDeletePiece(false)
    setConfirmDeleteSnapId(null)
    setSnapshotLabel('')
    setStatusNotice('')
  }, [selectedPiece?.id, selectedPiece?.isUnsavedFreewrite, importNonce])

  // 1-Click New Freewrite (immediately opens a fresh blank sheet)
  const handleStartNewFreewrite = () => {
    const store = getSafeStorage()
    const created = createFreewrite(store, 'Untitled piece')
    if (!created) {
      setStreamFilter('freewrite')
      setSelectedId(UNSAVED_FREEWRITE_ID)
      return
    }
    saveWritingMeta(store, {
      lastId: created.id,
      lastStream: 'freewrite',
      lastTitle: created.title,
    })
    const updatedList = collectPortfolioPieces(store)
    setPieces(updatedList)
    if (streamFilter !== 'all' && streamFilter !== 'freewrite') {
      setStreamFilter('freewrite')
    }
    setSelectedId(created.id)
    setStatusNotice(isJa ? '新しいページを開きました' : 'New freewriting page ready.')
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        editorRef.current?.focus()
      })
    }
  }

  const handleRenameFreewrite = (nextTitle) => {
    setLiveTitle(nextTitle)
    if (!selectedPiece?.isFreewrite) return
    const trimmed = nextTitle.trim()
    const store = getSafeStorage()

    if (selectedPiece.isUnsavedFreewrite) {
      if (!trimmed) return
      const created = createFreewrite(store, trimmed)
      if (created) {
        saveWritingMeta(store, {
          lastId: created.id,
          lastStream: 'freewrite',
          lastTitle: created.title,
        })
        setPieces(collectPortfolioPieces(store))
        setSelectedId(created.id)
      }
      return
    }

    if (!trimmed) return
    const updated = renameFreewrite(store, selectedPiece.id, trimmed)
    if (updated) {
      saveWritingMeta(store, {
        lastId: selectedPiece.id,
        lastStream: 'freewrite',
        lastTitle: updated.title,
      })
      refreshPieces()
    }
  }

  const handleDraftEdit = (nextText) => {
    if (!selectedPiece) return
    const clipped = nextText.slice(0, WRITING_DRAFT_LIMIT)
    setLiveDraft(clipped)
    const store = getSafeStorage()

    if (selectedPiece.isUnsavedFreewrite) {
      if (!clipped) return
      const initialTitle = liveTitle.trim() || 'Untitled piece'
      const created = createFreewrite(store, initialTitle)
      if (!created) return
      saveWritingDraft(store, created.id, clipped)
      saveWritingMeta(store, {
        lastId: created.id,
        lastStream: 'freewrite',
        lastTitle: created.title,
      })
      setPieces(collectPortfolioPieces(store))
      setSelectedId(created.id)
      return
    }

    const ok = saveWritingDraft(store, selectedPiece.id, clipped)
    let nextUpdatedAt = selectedPiece.updatedAt
    if (ok && selectedPiece.isFreewrite) {
      const titleForRecord =
        (liveTitle || selectedPiece.title || 'Untitled piece').trim() || 'Untitled piece'
      const touched = renameFreewrite(store, selectedPiece.id, titleForRecord)
      if (touched?.updatedAt) {
        nextUpdatedAt = touched.updatedAt
      }
    }
    if (ok && clipped.trim()) {
      saveWritingMeta(store, {
        lastId: selectedPiece.id,
        lastStream: selectedPiece.metaStream,
        lastTitle: liveTitle || selectedPiece.title,
      })
    }
    setPieces((prev) => {
      const mapped = prev.map((item) =>
        item.id === selectedPiece.id
          ? {
              ...item,
              text: clipped,
              words: writingWordCount(clipped),
              updatedAt: nextUpdatedAt,
            }
          : item,
      )
      if (!selectedPiece.isFreewrite) return mapped
      const freewrites = mapped
        .filter((item) => item.isFreewrite)
        .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))
      const others = mapped.filter((item) => !item.isFreewrite)
      return [...freewrites, ...others]
    })
    setStatusNotice('')
  }

  const handleDeleteFreewrite = () => {
    if (!selectedPiece?.isFreewrite || selectedPiece.isUnsavedFreewrite) return
    const store = getSafeStorage()
    deleteFreewrite(store, selectedPiece.id)
    const nextList = collectPortfolioPieces(store)
    setPieces(nextList)
    setSelectedId(nextList[0]?.id || UNSAVED_FREEWRITE_ID)
    setConfirmDeletePiece(false)
    setStatusNotice(isJa ? '削除しました' : 'Deleted entry.')
  }

  const handleSaveSnapshot = () => {
    if (!selectedPiece || selectedPiece.isUnsavedFreewrite || !liveDraft.trim()) return
    const store = getSafeStorage()
    const saved = saveSnapshot(store, selectedPiece.id, liveDraft, snapshotLabel)
    if (saved) {
      const nextSnaps = readSnapshots(store, selectedPiece.id)
      setSnapshots(nextSnaps)
      setSnapshotLabel('')
      refreshPieces()
      setStatusNotice(isJa ? `「${saved.label}」を保存しました` : `Saved "${saved.label}".`)
    }
  }

  const handleRestoreSnapshot = (snap) => {
    if (!selectedPiece || selectedPiece.isUnsavedFreewrite) return
    const store = getSafeStorage()
    if (liveDraft.trim() && liveDraft.trim() !== snap.text.trim()) {
      saveSnapshot(
        store,
        selectedPiece.id,
        liveDraft,
        isJa ? '復元前の自動保存' : 'Auto-saved before restore',
      )
    }
    handleDraftEdit(snap.text)
    setSnapshots(readSnapshots(store, selectedPiece.id))
    refreshPieces()
    setCompareSnapId(null)
    setStatusNotice(isJa ? `「${snap.label}」を復元しました` : `Restored "${snap.label}".`)
  }

  const handleDeleteSnapshot = (snapId) => {
    if (!selectedPiece || selectedPiece.isUnsavedFreewrite) return
    const store = getSafeStorage()
    deleteSnapshot(store, selectedPiece.id, snapId)
    setSnapshots(readSnapshots(store, selectedPiece.id))
    refreshPieces()
    if (compareSnapId === snapId) setCompareSnapId(null)
    setConfirmDeleteSnapId(null)
  }

  const handleCopy = async () => {
    if (!liveDraft.trim()) return
    try {
      if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
        throw new Error('Clipboard unavailable')
      }
      await navigator.clipboard.writeText(liveDraft)
      setStatusNotice(isJa ? 'コピーしました' : 'Copied.')
    } catch {
      setStatusNotice(isJa ? 'コピーできませんでした' : 'Clipboard unavailable.')
    }
  }

  const handleExportMarkdown = () => {
    if (!selectedPiece || !liveDraft.trim()) return
    const title = liveTitle.trim() || selectedPiece.title || 'Untitled piece'
    const lines = [
      `# ${title}`,
      '',
      selectedPiece.subtitle ? `- **Source:** ${selectedPiece.subtitle}` : `- **Stream:** ${selectedPiece.badgeEn}`,
      `- **Words:** ${writingWordCount(liveDraft)}`,
      `- **Exported:** ${buildDateStamp()}`,
      '',
      selectedPiece.promptContext ? `> ${selectedPiece.promptContext}\n` : '',
      liveDraft.trim(),
      '',
    ].filter(Boolean)
    downloadTextFile(
      `${slugifyFilename(title, selectedPiece.id)}-${buildDateStamp()}.md`,
      lines.join('\n'),
      'text/markdown;charset=utf-8',
    )
    setStatusNotice(isJa ? '.mdを保存しました' : 'Exported .md.')
  }

  const handleExportPlainText = () => {
    if (!selectedPiece || !liveDraft.trim()) return
    const title = liveTitle.trim() || selectedPiece.title || 'Untitled piece'
    const content = `${title}\n${'='.repeat(Math.min(60, title.length))}\n\n${liveDraft.trim()}\n`
    downloadTextFile(
      `${slugifyFilename(title, selectedPiece.id)}-${buildDateStamp()}.txt`,
      content,
      'text/plain;charset=utf-8',
    )
    setStatusNotice(isJa ? '.txtを保存しました' : 'Exported .txt.')
  }

  const handlePrintPdf = () => {
    if (!selectedPiece || !liveDraft.trim()) return
    const title = liveTitle.trim() || selectedPiece.title || 'Untitled piece'
    const paragraphs = liveDraft
      .trim()
      .replace(/\r\n/g, '\n')
      .split(/\n{2,}/)
      .map((para) => `<p>${escapeHtml(para).replace(/\n/g, '<br />')}</p>`)
      .join('')
    const bodyHtml = `
      <article>
        <h1>${escapeHtml(title)}</h1>
        <div class="print-meta">
          ${escapeHtml(selectedPiece.subtitle || selectedPiece.badgeEn)} &middot;
          ${writingWordCount(liveDraft)} words &middot; ${escapeHtml(buildDateStamp())}
        </div>
        ${selectedPiece.promptContext ? `<blockquote>${escapeHtml(selectedPiece.promptContext)}</blockquote>` : ''}
        ${paragraphs}
      </article>
    `
    printHtmlDocument(title, bodyHtml)
  }

  const handleExportBackupJson = () => {
    const json = exportWritingBundle(getSafeStorage(), ALL_PROMPT_IDS)
    const ok = downloadTextFile(
      `artico-writing-backup-${buildDateStamp()}.json`,
      json,
      'application/json;charset=utf-8',
    )
    setBackupMessage(
      ok
        ? isJa
          ? 'JSONバックアップを書き出しました。'
          : 'Exported JSON backup.'
        : isJa
          ? '書き出しできませんでした。'
          : 'Export unavailable.',
    )
  }

  const handleImportBackupJson = async (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const raw = await file.text()
      const res = importWritingBundle(getSafeStorage(), raw)
      if (!res.ok) {
        setBackupMessage(res.error || (isJa ? '無効なバックアップ形式です。' : 'Invalid backup file.'))
      } else {
        const nextList = collectPortfolioPieces(getSafeStorage())
        setPieces(nextList)
        setImportNonce((n) => n + 1)
        if (nextList[0]) setSelectedId(nextList[0].id)
        setBackupMessage(
          isJa
            ? `復元完了: 下書き ${res.importedDrafts}件、自由執筆 ${res.importedFreewrites}件、履歴 ${res.importedSnapshots}件。`
            : `Restored ${res.importedDrafts} drafts, ${res.importedFreewrites} freewrites, and ${res.importedSnapshots} snapshots.`,
        )
      }
    } catch {
      setBackupMessage(isJa ? 'ファイルの読み込みに失敗しました。' : 'Could not read file.')
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  const handleExportAnthology = () => {
    const draftedCount = pieces.filter((p) => p.text.trim()).length
    if (draftedCount === 0) return
    const md = buildPortfolioAnthologyMarkdown(pieces)
    downloadTextFile(
      `artico-writing-anthology-${buildDateStamp()}.md`,
      md,
      'text/markdown;charset=utf-8',
    )
    setBackupMessage(
      isJa
        ? `${draftedCount}作品をMarkdown作品集として書き出しました。`
        : `Exported Markdown anthology (${draftedCount} pieces).`,
    )
  }

  const activeFont = FONT_OPTIONS.find((f) => f.id === fontId) || FONT_OPTIONS[0]
  const liveWordCount = writingWordCount(liveDraft)

  const craftAnalysis = useMemo(() => {
    if (activeTool !== 'craft' || !selectedPiece) return null
    return analyzeExpressiveDraft(liveDraft, { promptText: selectedPiece.promptContext || '' })
  }, [activeTool, selectedPiece, liveDraft])

  const comparedSnapshot = useMemo(
    () => snapshots.find((s) => s.id === compareSnapId) || null,
    [snapshots, compareSnapId],
  )

  const diffResult = useMemo(() => {
    if (!comparedSnapshot) return null
    const tokens = computeWordDiff(comparedSnapshot.text, liveDraft)
    return { tokens, summary: summarizeDiff(tokens) }
  }, [comparedSnapshot, liveDraft])

  const handleStudioLinkClick = (href) => (event) => {
    if (typeof onNavigate === 'function' && !event.metaKey && !event.ctrlKey && !event.shiftKey) {
      event.preventDefault()
      onNavigate(href)
    }
  }

  const showSidebar = pieces.length > 0

  return (
    <div className="wr2-page wr2-wide wr2-stack">
      {/* Compact Studio Bar */}
      <header className="wr2-studio-bar">
        <div className="wr2-studio-bar-left">
          <h1 className="wr2-studio-title">{isJa ? '自分の作品集' : 'My Writing'}</h1>

          <div
            className="wr2-segmented"
            role="tablist"
            aria-label={isJa ? 'カテゴリー絞り込み' : 'Filter writing streams'}
          >
            {STREAM_TABS.map((tab) => {
              const active = streamFilter === tab.id
              const count = streamCounts[tab.id] || 0
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={active ? 'is-active' : ''}
                  onClick={() => setStreamFilter(tab.id)}
                >
                  {isJa ? tab.ja : tab.en}
                  {count > 0 ? ` (${count})` : ''}
                </button>
              )
            })}
          </div>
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
            className="wr2-btn wr2-btn-sm wr2-btn-primary"
            onClick={handleStartNewFreewrite}
          >
            + {isJa ? '新規自由執筆' : 'New Freewrite'}
          </button>
        </div>
      </header>

      {/* Main Portfolio Workspace (Ready-to-Write Sheet Immediately When Empty or Freewriting) */}
      <div className={`wr2-portfolio-workspace${showSidebar ? '' : ' is-single'}`}>
        {showSidebar && (
          <aside className="wr2-portfolio-sidebar" aria-label={isJa ? '保存作品一覧' : 'Saved pieces'}>
            <div className="wr2-portfolio-search">
              <label htmlFor={searchId} className="wr2-sr-only">
                {isJa ? '作品を検索' : 'Search writing'}
              </label>
              <input
                id={searchId}
                type="search"
                className="wr2-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isJa ? 'タイトル・本文を検索...' : 'Search titles or prose...'}
              />
            </div>

            <div className="wr2-portfolio-list">
              {filteredPieces.length === 0 ? (
                <div className="wr2-prompt-empty">
                  <p className="wr2-small">
                    {isJa
                      ? 'このカテゴリーの下書きはありません。'
                      : 'No saved pieces in this view yet.'}
                  </p>
                </div>
              ) : (
                filteredPieces.map((piece) => {
                  const isSelected = selectedPiece?.id === piece.id
                  const excerpt = piece.text.trim()
                    ? piece.text.trim().replace(/\s+/g, ' ').slice(0, 120)
                    : isJa
                      ? '（未入力）'
                      : 'Blank page'
                  return (
                    <button
                      key={piece.id}
                      type="button"
                      className={`wr2-portfolio-item${isSelected ? ' is-selected' : ''}`}
                      aria-current={isSelected ? 'true' : undefined}
                      onClick={() => setSelectedId(piece.id)}
                    >
                      <div className="wr2-portfolio-item-top">
                        <span className="wr2-portfolio-item-stream">
                          {isJa ? piece.badgeJa : piece.badgeEn}
                        </span>
                        <span className="wr2-mono">
                          {piece.words}w
                          {piece.snapshotCount > 0 ? ` · ${piece.snapshotCount}v` : ''}
                        </span>
                      </div>
                      <span className="wr2-portfolio-item-title">{piece.title}</span>
                      <span className="wr2-portfolio-item-excerpt">{excerpt}</span>
                    </button>
                  )
                })
              )}
            </div>
          </aside>
        )}

        {/* Right / Center Column: Serene 68ch Writing Sheet */}
        {selectedPiece ? (
          <div className="wr2-editor-stage">
            <section
              className="wr2-writing-sheet"
              aria-label={isJa ? '作品エディタ' : 'Writing sheet'}
            >
              <div className="wr2-sheet-body">
                <div className="wr2-sheet-meta">
                  <span>
                    {isJa ? selectedPiece.badgeJa : selectedPiece.badgeEn}
                    {selectedPiece.updatedAt
                      ? ` · ${formatTimestamp(selectedPiece.updatedAt, isJa)}`
                      : ''}
                  </span>

                  {selectedPiece.studioHref && (
                    <a
                      href={selectedPiece.studioHref}
                      className="wr2-text-link"
                      onClick={handleStudioLinkClick(selectedPiece.studioHref)}
                    >
                      {isJa ? '元のスタジオで開く →' : 'Open in studio →'}
                    </a>
                  )}
                </div>

                {selectedPiece.isFreewrite ? (
                  <div>
                    <label htmlFor={renameTitleId} className="wr2-sr-only">
                      {isJa ? 'タイトル' : 'Title'}
                    </label>
                    <input
                      id={renameTitleId}
                      type="text"
                      className="wr2-title-input"
                      value={liveTitle}
                      maxLength={120}
                      onChange={(e) => handleRenameFreewrite(e.target.value)}
                      placeholder={isJa ? '無題の作品' : 'Untitled piece'}
                    />
                  </div>
                ) : (
                  <div>
                    <h2 className="wr2-prompt-heading">{selectedPiece.title}</h2>
                    {selectedPiece.subtitle && (
                      <p className="wr2-small">{selectedPiece.subtitle}</p>
                    )}
                    {selectedPiece.promptContext && (
                      <p className="wr2-prompt-intro" lang="en">
                        {selectedPiece.promptContext}
                      </p>
                    )}
                  </div>
                )}

                <div className="wr2-canvas-wrap">
                  <label htmlFor={editorId} className="wr2-sr-only">
                    {isJa ? '本文' : 'Draft prose'}
                  </label>
                  <textarea
                    ref={editorRef}
                    id={editorId}
                    lang="en"
                    className={`wr2-canvas-textarea ${activeFont.className}`.trim()}
                    value={liveDraft}
                    onChange={(e) => handleDraftEdit(e.target.value)}
                    maxLength={WRITING_DRAFT_LIMIT}
                    rows={14}
                    placeholder={
                      isJa
                        ? '英語で自由に書き始めましょう...'
                        : 'Start writing in English...'
                    }
                  />
                </div>

                <div className="wr2-sheet-footer">
                  <div className="wr2-draft-status" role="status" aria-live="polite">
                    <span>
                      <strong>{liveWordCount}</strong> {isJa ? '語' : liveWordCount === 1 ? 'word' : 'words'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{formatReadingTime(liveWordCount, isJa)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isJa ? '自動保存' : 'Autosaves locally'}</span>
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
                      className={`wr2-btn wr2-btn-xs${activeTool === 'craft' ? ' wr2-btn-primary' : ''}`}
                      aria-pressed={activeTool === 'craft'}
                      onClick={() => setActiveTool((prev) => (prev === 'craft' ? null : 'craft'))}
                    >
                      {isJa ? '点検' : 'Craft Check'}
                    </button>
                    {!selectedPiece.isUnsavedFreewrite && (
                      <button
                        type="button"
                        className={`wr2-btn wr2-btn-xs${activeTool === 'snapshots' ? ' wr2-btn-primary' : ''}`}
                        aria-pressed={activeTool === 'snapshots'}
                        onClick={() => setActiveTool((prev) => (prev === 'snapshots' ? null : 'snapshots'))}
                      >
                        {isJa ? `履歴 (${snapshots.length})` : `Snapshots (${snapshots.length})`}
                      </button>
                    )}
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs"
                      disabled={!liveDraft.trim()}
                      onClick={handleCopy}
                    >
                      {isJa ? 'コピー' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs"
                      disabled={!liveDraft.trim()}
                      onClick={handleExportMarkdown}
                    >
                      .md
                    </button>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs"
                      disabled={!liveDraft.trim()}
                      onClick={handleExportPlainText}
                    >
                      .txt
                    </button>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs"
                      disabled={!liveDraft.trim()}
                      onClick={handlePrintPdf}
                    >
                      {isJa ? '印刷 / PDF' : 'Print / PDF'}
                    </button>
                    {selectedPiece.isFreewrite && !selectedPiece.isUnsavedFreewrite && !confirmDeletePiece && (
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                        onClick={() => setConfirmDeletePiece(true)}
                      >
                        {isJa ? '削除' : 'Delete'}
                      </button>
                    )}
                  </div>
                </div>

                {selectedPiece.isFreewrite && !selectedPiece.isUnsavedFreewrite && confirmDeletePiece && (
                  <div className="wr2-inline-confirm">
                    <span>
                      {isJa
                        ? `「${liveTitle || selectedPiece.title}」を削除しますか？`
                        : `Delete "${liveTitle || selectedPiece.title}" and its snapshots?`}
                    </span>
                    <div className="wr2-btn-group">
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-xs wr2-btn-danger"
                        onClick={handleDeleteFreewrite}
                      >
                        {isJa ? '削除する' : 'Confirm'}
                      </button>
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-xs"
                        onClick={() => setConfirmDeletePiece(false)}
                      >
                        {isJa ? '戻る' : 'Cancel'}
                      </button>
                    </div>
                  </div>
                )}

                {/* Inline Craft Check Drawer */}
                {activeTool === 'craft' && craftAnalysis && (
                  <div className="wr2-sheet-drawer">
                    <div className="wr2-snapshot-head">
                      <span className="wr2-kicker">{isJa ? 'クラフト点検' : 'Craft Check'}</span>
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                        onClick={() => setActiveTool(null)}
                      >
                        {isJa ? '閉じる' : 'Close'}
                      </button>
                    </div>
                    <p className="wr2-small">
                      {isJa ? EXPRESSIVE_DIAGNOSTIC_NOTE_JA : EXPRESSIVE_DIAGNOSTIC_NOTE}
                    </p>
                    <div className="wr2-metrics-line">
                      <span><strong>{craftAnalysis.words}</strong> {isJa ? '語' : 'words'}</span>
                      <span aria-hidden="true">·</span>
                      <span><strong>{craftAnalysis.sentences}</strong> {isJa ? '文' : 'sentences'}</span>
                      <span aria-hidden="true">·</span>
                      <span><strong>{craftAnalysis.avgSentenceLength}w</strong> {isJa ? '平均' : 'avg'}</span>
                    </div>

                    {craftAnalysis.sentenceLengths.length > 0 && (
                      <div className="wr2-rhythm-strip">
                        {craftAnalysis.sentenceLengths.slice(0, 18).map((len, idx) => {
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
                    )}

                    <div>
                      {craftAnalysis.observations.map((obs, idx) => (
                        <div key={idx} className="wr2-obs-row">
                          <strong>{isJa ? obs.jaTitle : obs.title}</strong>
                          <span>{isJa ? obs.jaDetail : obs.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Inline Snapshots Drawer */}
                {activeTool === 'snapshots' && !selectedPiece.isUnsavedFreewrite && (
                  <div className="wr2-sheet-drawer">
                    <div className="wr2-snapshot-head">
                      <span className="wr2-kicker">
                        {isJa ? 'リビジョン履歴' : 'Revision snapshots'}
                      </span>
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                        onClick={() => setActiveTool(null)}
                      >
                        {isJa ? '閉じる' : 'Close'}
                      </button>
                    </div>

                    <div className="wr2-btn-group">
                      <label htmlFor={snapLabelId} className="wr2-sr-only">
                        {isJa ? 'ラベル' : 'Snapshot label'}
                      </label>
                      <input
                        id={snapLabelId}
                        type="text"
                        className="wr2-input"
                        value={snapshotLabel}
                        onChange={(e) => setSnapshotLabel(e.target.value)}
                        placeholder={isJa ? '例: 初稿、推敲後...' : 'Label (e.g., First draft)...'}
                      />
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-sm wr2-btn-primary"
                        disabled={!liveDraft.trim()}
                        onClick={handleSaveSnapshot}
                      >
                        {isJa ? '保存' : 'Save Snapshot'}
                      </button>
                    </div>

                    {comparedSnapshot && diffResult && (
                      <div className="wr2-rail-section">
                        <strong className="wr2-lex-term">
                          {isJa
                            ? `差分: 「${comparedSnapshot.label}」 → 現在`
                            : `Diff: "${comparedSnapshot.label}" → Current`}
                        </strong>
                        <div className="wr2-metrics-line">
                          <span>+{diffResult.summary.addedWords} {isJa ? '追加' : 'added'}</span>
                          <span>-{diffResult.summary.removedWords} {isJa ? '削除' : 'cut'}</span>
                          <span>{diffResult.summary.unchangedWords} {isJa ? '維持' : 'kept'}</span>
                        </div>
                        <div className="wr2-diff-view" lang="en">
                          {diffResult.tokens.map((tok, i) => {
                            if (tok.type === 'add') {
                              return (
                                <ins key={i} className="wr2-diff-add">
                                  {tok.text}
                                </ins>
                              )
                            }
                            if (tok.type === 'del') {
                              return (
                                <del key={i} className="wr2-diff-del">
                                  {tok.text}
                                </del>
                              )
                            }
                            return <span key={i}>{tok.text}</span>
                          })}
                        </div>
                      </div>
                    )}

                    {snapshots.length === 0 ? (
                      <p className="wr2-small">
                        {isJa ? 'まだスナップショットはありません。' : 'No snapshots saved yet.'}
                      </p>
                    ) : (
                      <div>
                        {snapshots.map((snap) => {
                          const isComparing = compareSnapId === snap.id
                          const isConfirming = confirmDeleteSnapId === snap.id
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
                                    ? isJa ? '差分を隠す' : 'Hide diff'
                                    : isJa ? '比較' : 'Compare'}
                                </button>
                                <button
                                  type="button"
                                  className="wr2-btn wr2-btn-xs"
                                  onClick={() => handleRestoreSnapshot(snap)}
                                >
                                  {isJa ? '復元' : 'Restore'}
                                </button>
                                {!isConfirming ? (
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
                )}
              </div>
            </section>
          </div>
        ) : (
          <div className="wr2-editor-stage">
            <section className="wr2-writing-sheet">
              <div className="wr2-sheet-body">
                <p className="wr2-small">
                  {isJa
                    ? 'このカテゴリーの保存作品はありません。「新規自由執筆」から新しいページを開けます。'
                    : 'No saved pieces in this category yet. Start a new freewrite or open Writing Lab.'}
                </p>
                <div className="wr2-btn-group">
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-sm wr2-btn-primary"
                    onClick={handleStartNewFreewrite}
                  >
                    + {isJa ? '新規自由執筆' : 'New Freewrite'}
                  </button>
                  <a
                    href="#/application/writing/lab"
                    className="wr2-btn wr2-btn-sm"
                    onClick={handleStudioLinkClick('#/application/writing/lab')}
                  >
                    {isJa ? 'ライティング・ラボへ →' : 'Writing Lab →'}
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      {/* Compact Backup, Restore & Anthology Drawer */}
      <details className="wr2-backup-drawer">
        <summary>
          {isJa
            ? 'バックアップ・復元・アンソロジー書き出し'
            : 'Backup, restore & anthology export'}
        </summary>
        <div className="wr2-backup-body">
          <div className="wr2-backup-row">
            <div>
              <strong className="wr2-lex-term">
                {isJa ? 'JSONバックアップ書き出し' : 'Export JSON backup'}
              </strong>
              <p className="wr2-small">
                {isJa
                  ? '下書き・自由執筆・ワークシートメモ・履歴をまとめて保存します。'
                  : 'Download all drafts, freewrites, worksheet notes, and revision snapshots.'}
              </p>
            </div>
            <button type="button" className="wr2-btn wr2-btn-sm" onClick={handleExportBackupJson}>
              {isJa ? '書き出す (.json)' : 'Export (.json)'}
            </button>
          </div>

          <div className="wr2-backup-row">
            <div>
              <strong className="wr2-lex-term">
                {isJa ? 'バックアップから復元' : 'Import JSON backup'}
              </strong>
              <p className="wr2-small">
                {isJa
                  ? '保存済みのJSONファイルを読み込み、現在の端末へ統合します。'
                  : 'Merge an earlier artico Writing JSON backup into this browser.'}
              </p>
            </div>
            <div>
              <label htmlFor={importFileId} className="wr2-sr-only">
                {isJa ? 'JSONファイルを選択' : 'Choose JSON backup file'}
              </label>
              <input
                ref={fileInputRef}
                id={importFileId}
                type="file"
                accept=".json,application/json"
                onChange={handleImportBackupJson}
              />
            </div>
          </div>

          <div className="wr2-backup-row">
            <div>
              <strong className="wr2-lex-term">
                {isJa ? '作品集アンソロジー (.md)' : 'Markdown anthology (.md)'}
              </strong>
              <p className="wr2-small">
                {isJa
                  ? '保存済みの全作品を1本の読みやすいMarkdownファイルとして出力します。'
                  : 'Compile every drafted piece across all spaces into one clean Markdown document.'}
              </p>
            </div>
            <button
              type="button"
              className="wr2-btn wr2-btn-sm wr2-btn-primary"
              disabled={pieces.filter((p) => p.text.trim()).length === 0}
              onClick={handleExportAnthology}
            >
              {isJa ? 'アンソロジー出力 (.md)' : 'Export anthology (.md)'}
            </button>
          </div>

          {backupMessage && (
            <p role="status" aria-live="polite" className="wr2-status-notice">
              {backupMessage}
            </p>
          )}
        </div>
      </details>
    </div>
  )
}

export default MyWritingPortfolio
