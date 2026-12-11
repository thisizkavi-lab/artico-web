import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../../Language.jsx'
import {
  WRITING_DRAFT_LIMIT,
  deleteSnapshot,
  downloadTextFile,
  escapeHtml,
  printHtmlDocument,
  readProjectTitle,
  readSnapshots,
  readVoiceChecklist,
  readWorksheetNotes,
  readWritingDraft,
  saveProjectTitle,
  saveSnapshot,
  saveVoiceChecklist,
  saveWorksheetNotes,
  saveWritingDraft,
  saveWritingMeta,
  writingWordCount,
} from '../../writingDrafts.js'
import { computeWordDiff, summarizeDiff } from '../textDiff.js'
import {
  EXPRESSIVE_DIAGNOSTIC_NOTE,
  EXPRESSIVE_DIAGNOSTIC_NOTE_JA,
  analyzeExpressiveDraft,
} from '../expressiveDiagnostics.js'
import {
  CREATIVE_WORKSHOPS,
  getCreativeWorkshop,
  getWorkshopStageDraftId,
} from './workshopsData.js'

const FONT_OPTIONS = [
  { id: 'book', label: 'Literata', className: 'wr2-font-book' },
  { id: 'literary', label: 'Newsreader', className: '' },
  { id: 'sans', label: 'Sans', className: 'wr2-font-sans' },
]

const PROJECT_TABS = [
  { slug: 'short-story', en: 'Short Story', ja: '短編小説' },
  { slug: 'novel', en: 'Novel', ja: '長編小説' },
  { slug: 'memoir-cnf', en: 'Memoir', ja: 'メモワール' },
]

const DRAWER_TABS = [
  { id: 'worksheet', en: 'Worksheet', ja: '思考シート' },
  { id: 'guide', en: 'Guide', ja: '参考・確認' },
  { id: 'craft', en: 'Craft', ja: '点検' },
  { id: 'snapshots', en: 'Snapshots', ja: '履歴' },
  { id: 'export', en: 'Export', ja: '書き出し' },
]

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

function normalizeStep(value, maxSteps) {
  const limit = Math.max(1, Number(maxSteps) || 1)
  if (typeof value === 'number' && Number.isInteger(value)) {
    return Math.min(limit, Math.max(1, value))
  }
  if (typeof value === 'string') {
    const cleaned = value.trim().replace(/^[sS]/, '')
    if (/^\d+$/.test(cleaned)) {
      const parsed = Number.parseInt(cleaned, 10)
      if (Number.isInteger(parsed)) return Math.min(limit, Math.max(1, parsed))
    }
  }
  return 1
}

function readHashWorkshopParams() {
  if (typeof window === 'undefined') return { project: '', stage: null }
  try {
    const hash = window.location.hash || ''
    const qIdx = hash.indexOf('?')
    const raw = qIdx >= 0 ? hash.slice(qIdx + 1) : (window.location.search || '').replace(/^\?/, '')
    if (!raw) return { project: '', stage: null }
    const params = new URLSearchParams(raw)
    return {
      project: (params.get('project') || '').trim().toLowerCase(),
      stage: params.get('stage'),
    }
  } catch {
    return { project: '', stage: null }
  }
}

function formatReadingMinutes(words, isJa) {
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

function slugifyFilename(title, fallbackSlug) {
  const base = String(title || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
  return base || fallbackSlug || 'creative-manuscript'
}

function buildDateStamp() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function collectWorkshopEntries(storage, workshop) {
  return workshop.stages.map((stage) => {
    const draftId = getWorkshopStageDraftId(workshop.slug, stage.id)
    const text = readWritingDraft(storage, draftId)
    const notes = readWorksheetNotes(storage, draftId)
    const checklist = readVoiceChecklist(storage, draftId)
    const words = writingWordCount(text)
    const checkedCount = stage.checklist.reduce((acc, _, idx) => {
      return acc + (checklist[`chk-${idx + 1}`]?.state === 'solid' ? 1 : 0)
    }, 0)
    return {
      stage,
      draftId,
      text,
      notes,
      words,
      hasDraft: words > 0,
      checkedCount,
      allChecked: stage.checklist.length > 0 && checkedCount === stage.checklist.length,
    }
  })
}

function buildCompiledMarkdown(workshop, projectTitle, entries, includeNotes) {
  const totalWords = entries.reduce((sum, item) => sum + item.words, 0)
  const draftedEntries = entries.filter((item) => item.hasDraft)
  const lines = [
    `# ${projectTitle}`,
    '',
    `- **Workshop:** ${workshop.title}`,
    `- **Compiled:** ${buildDateStamp()}`,
    `- **Drafted Stages:** ${draftedEntries.length} / ${workshop.stages.length}`,
    `- **Total Word Count:** ${totalWords} words (~${Math.max(1, Math.round(totalWords / 238))} min read)`,
    '',
    '---',
    '',
  ]

  for (const entry of draftedEntries) {
    lines.push(`## Stage ${entry.stage.step}: ${entry.stage.title}`)
    lines.push('')
    lines.push(entry.text.trim())
    lines.push('')
  }

  if (includeNotes) {
    const stagesWithNotes = entries.filter((entry) =>
      entry.stage.worksheetSteps.some((step) => (entry.notes?.[step.id] || '').trim()),
    )
    if (stagesWithNotes.length > 0) {
      lines.push('---')
      lines.push('')
      lines.push('## Appendix: Stage Planning Notes')
      lines.push('')
      for (const entry of stagesWithNotes) {
        lines.push(`### Stage ${entry.stage.step}: ${entry.stage.title}`)
        lines.push('')
        for (const ws of entry.stage.worksheetSteps) {
          const val = (entry.notes?.[ws.id] || '').trim()
          if (val) {
            lines.push(`- **${ws.label}:** ${val}`)
          }
        }
        lines.push('')
      }
    }
  }

  return lines.join('\n').trim() + '\n'
}

function buildCompiledPlainText(workshop, projectTitle, entries, includeNotes) {
  const totalWords = entries.reduce((sum, item) => sum + item.words, 0)
  const draftedEntries = entries.filter((item) => item.hasDraft)
  const rule = '='.repeat(Math.min(64, Math.max(24, projectTitle.length)))
  const lines = [
    projectTitle,
    rule,
    `Workshop: ${workshop.title}`,
    `Compiled: ${buildDateStamp()}`,
    `Drafted Stages: ${draftedEntries.length} of ${workshop.stages.length} | Total Words: ${totalWords}`,
    '',
  ]

  for (const entry of draftedEntries) {
    lines.push(`STAGE ${entry.stage.step}: ${entry.stage.title.toUpperCase()}`)
    lines.push('-'.repeat(40))
    lines.push(entry.text.trim())
    lines.push('')
  }

  if (includeNotes) {
    const stagesWithNotes = entries.filter((entry) =>
      entry.stage.worksheetSteps.some((step) => (entry.notes?.[step.id] || '').trim()),
    )
    if (stagesWithNotes.length > 0) {
      lines.push('APPENDIX: STAGE PLANNING NOTES')
      lines.push('-'.repeat(40))
      for (const entry of stagesWithNotes) {
        lines.push(`[Stage ${entry.stage.step}: ${entry.stage.title}]`)
        for (const ws of entry.stage.worksheetSteps) {
          const val = (entry.notes?.[ws.id] || '').trim()
          if (val) lines.push(`  * ${ws.label}: ${val}`)
        }
        lines.push('')
      }
    }
  }

  return lines.join('\n').trim() + '\n'
}

function buildCompiledPrintBodyHtml(workshop, projectTitle, entries, includeNotes) {
  const totalWords = entries.reduce((sum, item) => sum + item.words, 0)
  const draftedEntries = entries.filter((item) => item.hasDraft)

  const stageSections = draftedEntries
    .map((entry) => {
      const paragraphs = entry.text
        .trim()
        .replace(/\r\n/g, '\n')
        .split(/\n{2,}/)
        .map((para) => `<p>${escapeHtml(para).replace(/\n/g, '<br />')}</p>`)
        .join('')
      return `
        <section>
          <h2>Stage ${entry.stage.step}: ${escapeHtml(entry.stage.title)}</h2>
          ${paragraphs}
        </section>
      `
    })
    .join('')

  let appendixHtml = ''
  if (includeNotes) {
    const stagesWithNotes = entries.filter((entry) =>
      entry.stage.worksheetSteps.some((step) => (entry.notes?.[step.id] || '').trim()),
    )
    if (stagesWithNotes.length > 0) {
      const notesItems = stagesWithNotes
        .map((entry) => {
          const bullets = entry.stage.worksheetSteps
            .map((ws) => {
              const val = (entry.notes?.[ws.id] || '').trim()
              if (!val) return ''
              return `<p><strong>${escapeHtml(ws.label)}:</strong> ${escapeHtml(val).replace(/\n/g, '<br />')}</p>`
            })
            .filter(Boolean)
            .join('')
          return `
            <section>
              <h3>Stage ${entry.stage.step}: ${escapeHtml(entry.stage.title)}</h3>
              ${bullets}
            </section>
          `
        })
        .join('')
      appendixHtml = `<hr /><section><h2>Appendix: Stage Planning Notes</h2>${notesItems}</section>`
    }
  }

  return `
    <article>
      <h1>${escapeHtml(projectTitle)}</h1>
      <div class="print-meta">
        ${escapeHtml(workshop.title)} &middot; Compiled ${escapeHtml(buildDateStamp())} &middot;
        ${draftedEntries.length} / ${workshop.stages.length} stages &middot; ${totalWords} words
      </div>
      ${stageSections}
      ${appendixHtml}
    </article>
  `
}

export function CreativeWorkshopsStudio({
  initialProject,
  initialStage,
  onSelectProject,
}) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const projectTitleId = useId()
  const worksheetBaseId = useId()
  const draftEditorId = useId()
  const snapshotLabelId = useId()
  const checklistBaseId = useId()
  const exportNotesId = useId()

  const [selectedSlug, setSelectedSlug] = useState(() => {
    const fromProp = getCreativeWorkshop(initialProject)
    if (fromProp) return fromProp.slug
    const fromHash = readHashWorkshopParams()
    const matched = getCreativeWorkshop(fromHash.project)
    return matched ? matched.slug : CREATIVE_WORKSHOPS[0].slug
  })

  const activeWorkshop = useMemo(
    () => getCreativeWorkshop(selectedSlug) || CREATIVE_WORKSHOPS[0],
    [selectedSlug],
  )

  const [selectedStep, setSelectedStep] = useState(() => {
    const fromProp = getCreativeWorkshop(initialProject)
    const fromHash = readHashWorkshopParams()
    const ws = fromProp || getCreativeWorkshop(fromHash.project) || CREATIVE_WORKSHOPS[0]
    return normalizeStep(initialStage ?? fromHash.stage ?? 1, ws.stages.length)
  })

  const activeWorkshopRef = useRef(activeWorkshop)
  activeWorkshopRef.current = activeWorkshop

  useEffect(() => {
    if (initialProject) {
      const matched = getCreativeWorkshop(initialProject)
      if (matched) {
        setSelectedSlug((prev) => (prev === matched.slug ? prev : matched.slug))
        const nextStep = normalizeStep(initialStage ?? 1, matched.stages.length)
        setSelectedStep((prev) => (prev === nextStep ? prev : nextStep))
        return
      }
    }
    if (initialStage !== undefined && initialStage !== null) {
      const maxSteps = activeWorkshopRef.current?.stages?.length || CREATIVE_WORKSHOPS[0].stages.length
      const nextStep = normalizeStep(initialStage, maxSteps)
      setSelectedStep((prev) => (prev === nextStep ? prev : nextStep))
    }
  }, [initialProject, initialStage])

  const activeStage = useMemo(() => {
    return (
      activeWorkshop.stages.find((st) => st.step === selectedStep) ||
      activeWorkshop.stages[0]
    )
  }, [activeWorkshop, selectedStep])

  const stageDraftId = useMemo(
    () => getWorkshopStageDraftId(activeWorkshop.slug, activeStage.id),
    [activeWorkshop.slug, activeStage.id],
  )

  const [projectTitle, setProjectTitle] = useState('')
  const [draftText, setDraftText] = useState('')
  const [worksheetNotes, setWorksheetNotes] = useState({})
  const [checklistState, setChecklistState] = useState({})
  const [snapshots, setSnapshots] = useState([])
  const [storageVersion, setStorageVersion] = useState(0)
  const [storageWarning, setStorageWarning] = useState(false)

  const [fontChoice, setFontChoice] = useState('book')
  const [activeDrawerTab, setActiveDrawerTab] = useState(null)
  const [isMobileViewport, setIsMobileViewport] = useState(false)
  const [snapshotLabel, setSnapshotLabel] = useState('')
  const [comparingSnapshotId, setComparingSnapshotId] = useState('')
  const [confirmDeleteSnapId, setConfirmDeleteSnapId] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)
  const [includeNotesInExport, setIncludeNotesInExport] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined
    const mq = window.matchMedia('(max-width: 960px)')
    const sync = () => setIsMobileViewport(mq.matches)
    sync()
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', sync)
      return () => mq.removeEventListener('change', sync)
    }
    if (typeof mq.addListener === 'function') {
      mq.addListener(sync)
      return () => mq.removeListener(sync)
    }
    return undefined
  }, [])

  useEffect(() => {
    if (!activeDrawerTab || typeof window === 'undefined') return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveDrawerTab(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [activeDrawerTab])

  useEffect(() => {
    const storage = getSafeStorage()
    setProjectTitle(readProjectTitle(storage, activeWorkshop.slug))
  }, [activeWorkshop.slug])

  useEffect(() => {
    const storage = getSafeStorage()
    setDraftText(readWritingDraft(storage, stageDraftId))
    setWorksheetNotes(readWorksheetNotes(storage, stageDraftId))
    setChecklistState(readVoiceChecklist(storage, stageDraftId))
    setSnapshots(readSnapshots(storage, stageDraftId))
    setComparingSnapshotId('')
    setConfirmDeleteSnapId('')
    setSnapshotLabel('')
    setConfirmClear(false)
    setStorageWarning(false)
    setStatusMessage('')
  }, [stageDraftId])

  const announceStatus = useCallback((msg) => {
    setStatusMessage(msg)
  }, [])

  const workshopStatsMap = useMemo(() => {
    const storage = getSafeStorage()
    const map = {}
    for (const ws of CREATIVE_WORKSHOPS) {
      const entries = collectWorkshopEntries(storage, ws)
      const draftedCount = entries.filter((e) => e.hasDraft).length
      const totalWords = entries.reduce((sum, e) => sum + e.words, 0)
      map[ws.slug] = {
        entries,
        draftedCount,
        totalWords,
      }
    }
    return map
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageVersion, activeWorkshop.slug])

  const activeStats = workshopStatsMap[activeWorkshop.slug] || {
    entries: [],
    draftedCount: 0,
    totalWords: 0,
  }

  const displayProjectTitle =
    projectTitle.trim() || activeWorkshop.defaultProjectTitle

  const handleSelectProject = useCallback(
    (slug) => {
      const target = getCreativeWorkshop(slug)
      if (!target) return
      setStatusMessage('')
      setConfirmDeleteSnapId('')
      setSelectedSlug(target.slug)
      setSelectedStep(1)
      onSelectProject?.(target.slug, 1)
    },
    [onSelectProject],
  )

  const handleSelectStage = useCallback(
    (step) => {
      const clamped = normalizeStep(step, activeWorkshop.stages.length)
      setStatusMessage('')
      setConfirmDeleteSnapId('')
      setSelectedStep(clamped)
      onSelectProject?.(activeWorkshop.slug, clamped)
    },
    [activeWorkshop.slug, activeWorkshop.stages.length, onSelectProject],
  )

  const handleProjectTitleChange = useCallback(
    (value) => {
      const clipped = value.slice(0, 160)
      setProjectTitle(clipped)
      const storage = getSafeStorage()
      saveProjectTitle(storage, activeWorkshop.slug, clipped)
      setStorageVersion((v) => v + 1)
    },
    [activeWorkshop.slug],
  )

  const handleDraftChange = useCallback(
    (value) => {
      const clipped = value.slice(0, WRITING_DRAFT_LIMIT)
      setDraftText(clipped)
      setConfirmClear(false)
      const storage = getSafeStorage()
      const ok = saveWritingDraft(storage, stageDraftId, clipped)
      setStorageWarning(!ok && clipped.trim().length > 0)
      if (ok && clipped.trim()) {
        saveWritingMeta(storage, {
          lastId: stageDraftId,
          lastStream: 'workshop',
          lastTitle: `${displayProjectTitle} - Stage ${activeStage.step}: ${activeStage.title}`,
        })
      }
      setStorageVersion((v) => v + 1)
    },
    [stageDraftId, displayProjectTitle, activeStage.step, activeStage.title],
  )

  const handleWorksheetFieldChange = useCallback(
    (stepKey, value) => {
      setWorksheetNotes((prev) => {
        const next = { ...prev, [stepKey]: value.slice(0, 4000) }
        saveWorksheetNotes(getSafeStorage(), stageDraftId, next)
        return next
      })
      setStorageVersion((v) => v + 1)
    },
    [stageDraftId],
  )

  const handleTogglePinNotes = useCallback(() => {
    setWorksheetNotes((prev) => {
      const next = { ...prev, pinned: !prev.pinned }
      saveWorksheetNotes(getSafeStorage(), stageDraftId, next)
      return next
    })
  }, [stageDraftId])

  const handleToggleChecklistItem = useCallback(
    (idx) => {
      const key = `chk-${idx + 1}`
      setChecklistState((prev) => {
        const current = prev[key]?.state === 'solid'
        const next = {
          ...prev,
          [key]: { state: current ? 'unchecked' : 'solid', note: '' },
        }
        saveVoiceChecklist(getSafeStorage(), stageDraftId, next)
        return next
      })
      setStorageVersion((v) => v + 1)
    },
    [stageDraftId],
  )

  const handleSaveSnapshot = useCallback(
    (explicitLabel) => {
      if (!draftText.trim()) return
      const storage = getSafeStorage()
      const fallbackLabel = isJa
        ? `ステージ${activeStage.step} 改訂 ${snapshots.length + 1}`
        : `Stage ${activeStage.step} revision ${snapshots.length + 1}`
      const labelToUse =
        typeof explicitLabel === 'string' && explicitLabel.trim()
          ? explicitLabel.trim()
          : snapshotLabel.trim() || fallbackLabel
      const saved = saveSnapshot(storage, stageDraftId, draftText, labelToUse)
      if (saved) {
        setSnapshots(readSnapshots(storage, stageDraftId))
        setSnapshotLabel('')
        announceStatus(
          isJa ? `「${saved.label}」を保存しました` : `Saved "${saved.label}".`,
        )
      } else {
        setStorageWarning(true)
      }
    },
    [draftText, isJa, activeStage.step, snapshots.length, stageDraftId, snapshotLabel, announceStatus],
  )

  const handleRestoreSnapshot = useCallback(
    (snap) => {
      if (!snap || typeof snap.text !== 'string') return
      const storage = getSafeStorage()
      if (draftText.trim() && draftText.trim() !== snap.text.trim()) {
        saveSnapshot(
          storage,
          stageDraftId,
          draftText,
          `Auto-saved before restoring "${snap.label.slice(0, 48)}"`,
        )
      }
      setDraftText(snap.text)
      saveWritingDraft(storage, stageDraftId, snap.text)
      setSnapshots(readSnapshots(storage, stageDraftId))
      setComparingSnapshotId('')
      setStorageVersion((v) => v + 1)
      announceStatus(
        isJa ? `「${snap.label}」を復元しました` : `Restored "${snap.label}".`,
      )
    },
    [draftText, stageDraftId, isJa, announceStatus],
  )

  const handleDeleteSnapshot = useCallback(
    (snapshotId) => {
      if (confirmDeleteSnapId !== snapshotId) {
        setConfirmDeleteSnapId(snapshotId)
        return
      }
      const storage = getSafeStorage()
      if (deleteSnapshot(storage, stageDraftId, snapshotId)) {
        setSnapshots(readSnapshots(storage, stageDraftId))
        if (comparingSnapshotId === snapshotId) setComparingSnapshotId('')
        setConfirmDeleteSnapId('')
      }
    },
    [confirmDeleteSnapId, stageDraftId, comparingSnapshotId],
  )

  const handleCopyStage = useCallback(async () => {
    if (!draftText.trim()) return
    try {
      await navigator.clipboard.writeText(draftText)
      announceStatus(isJa ? 'コピーしました' : 'Copied.')
    } catch {
      announceStatus(isJa ? 'コピーできませんでした' : 'Clipboard unavailable.')
    }
  }, [draftText, isJa, announceStatus])

  const handleClearStage = useCallback(() => {
    if (!draftText) return
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    const storage = getSafeStorage()
    if (draftText.trim()) {
      saveSnapshot(
        storage,
        stageDraftId,
        draftText,
        `Auto-saved before clearing Stage ${activeStage.step}`,
      )
      setSnapshots(readSnapshots(storage, stageDraftId))
    }
    setDraftText('')
    saveWritingDraft(storage, stageDraftId, '')
    setConfirmClear(false)
    setStorageVersion((v) => v + 1)
    announceStatus(isJa ? 'クリアしました（直前の内容は履歴に保存）' : 'Cleared stage (safety snapshot saved).')
  }, [draftText, confirmClear, stageDraftId, activeStage.step, isJa, announceStatus])

  const handleDownloadMarkdown = useCallback(() => {
    if (activeStats.draftedCount === 0) return
    const md = buildCompiledMarkdown(
      activeWorkshop,
      displayProjectTitle,
      activeStats.entries,
      includeNotesInExport,
    )
    const filename = `${slugifyFilename(displayProjectTitle, activeWorkshop.slug)}-${buildDateStamp()}.md`
    const ok = downloadTextFile(filename, md, 'text/markdown;charset=utf-8')
    announceStatus(ok ? (isJa ? '.mdを書き出しました' : 'Exported .md manuscript.') : 'Export unavailable.')
  }, [activeStats, activeWorkshop, displayProjectTitle, includeNotesInExport, isJa, announceStatus])

  const handleDownloadPlainText = useCallback(() => {
    if (activeStats.draftedCount === 0) return
    const txt = buildCompiledPlainText(
      activeWorkshop,
      displayProjectTitle,
      activeStats.entries,
      includeNotesInExport,
    )
    const filename = `${slugifyFilename(displayProjectTitle, activeWorkshop.slug)}-${buildDateStamp()}.txt`
    const ok = downloadTextFile(filename, txt, 'text/plain;charset=utf-8')
    announceStatus(ok ? (isJa ? '.txtを書き出しました' : 'Exported .txt manuscript.') : 'Export unavailable.')
  }, [activeStats, activeWorkshop, displayProjectTitle, includeNotesInExport, isJa, announceStatus])

  const handlePrintPdf = useCallback(() => {
    if (activeStats.draftedCount === 0) return
    const bodyHtml = buildCompiledPrintBodyHtml(
      activeWorkshop,
      displayProjectTitle,
      activeStats.entries,
      includeNotesInExport,
    )
    printHtmlDocument(displayProjectTitle, bodyHtml)
  }, [activeStats, activeWorkshop, displayProjectTitle, includeNotesInExport])

  const handleCopyCompiled = useCallback(async () => {
    if (activeStats.draftedCount === 0) return
    const txt = buildCompiledPlainText(
      activeWorkshop,
      displayProjectTitle,
      activeStats.entries,
      includeNotesInExport,
    )
    try {
      await navigator.clipboard.writeText(txt)
      announceStatus(isJa ? '結合原稿をコピーしました' : 'Copied compiled manuscript.')
    } catch {
      announceStatus(isJa ? 'コピーできませんでした' : 'Clipboard unavailable.')
    }
  }, [activeStats, activeWorkshop, displayProjectTitle, includeNotesInExport, isJa, announceStatus])

  const currentWordCount = useMemo(() => writingWordCount(draftText), [draftText])
  const filledWorksheetItems = useMemo(
    () =>
      activeStage.worksheetSteps
        .map((ws) => ({ ...ws, value: (worksheetNotes[ws.id] || '').trim() }))
        .filter((item) => item.value.length > 0),
    [activeStage.worksheetSteps, worksheetNotes],
  )
  const notesPinned = Boolean(worksheetNotes.pinned) && filledWorksheetItems.length > 0

  const diagnostics = useMemo(() => {
    if (activeDrawerTab !== 'craft') return null
    return analyzeExpressiveDraft(draftText, { archetype: activeWorkshop.archetype })
  }, [activeDrawerTab, draftText, activeWorkshop.archetype])

  const activeComparedSnapshot = useMemo(
    () => snapshots.find((s) => s.id === comparingSnapshotId) || null,
    [snapshots, comparingSnapshotId],
  )

  const diffResult = useMemo(() => {
    if (!activeComparedSnapshot) return null
    const tokens = computeWordDiff(activeComparedSnapshot.text, draftText)
    return {
      tokens,
      summary: summarizeDiff(tokens),
    }
  }, [activeComparedSnapshot, draftText])

  const fontClass =
    FONT_OPTIONS.find((opt) => opt.id === fontChoice)?.className || ''

  const checkedCount = activeStage.checklist.reduce(
    (sum, _, idx) => sum + (checklistState[`chk-${idx + 1}`]?.state === 'solid' ? 1 : 0),
    0,
  )

  const maxSentenceWords = useMemo(() => {
    if (!diagnostics || !diagnostics.sentenceLengths.length) return 30
    return Math.max(24, ...diagnostics.sentenceLengths)
  }, [diagnostics])

  const toggleDrawer = () => {
    setActiveDrawerTab((prev) => (prev ? null : 'worksheet'))
  }

  return (
    <div className="wr2-page wr2-wide wr2-stack">
      {/* Compact Project & Stage Bar (Replaces 6-Band Header Tower) */}
      <header className="wr2-workshop-bar">
        <div className="wr2-workshop-bar-top">
          <div className="wr2-workshop-bar-left">
            <h1 className="wr2-sr-only">
              {isJa ? activeWorkshop.jaTitle : activeWorkshop.title}
            </h1>
            <div
              className="wr2-segmented"
              role="tablist"
              aria-label={isJa ? 'プロジェクト選択' : 'Select project'}
            >
              {PROJECT_TABS.map((tab) => {
                const isSelected = tab.slug === activeWorkshop.slug
                return (
                  <button
                    key={tab.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={isSelected ? 'is-active' : ''}
                    onClick={() => handleSelectProject(tab.slug)}
                  >
                    {isJa ? tab.ja : tab.en}
                  </button>
                )
              })}
            </div>

            <label htmlFor={projectTitleId} className="wr2-sr-only">
              {isJa ? '作品タイトル' : 'Project title'}
            </label>
            <input
              id={projectTitleId}
              type="text"
              className="wr2-workshop-title-input"
              maxLength={160}
              value={projectTitle}
              onChange={(e) => handleProjectTitleChange(e.target.value)}
              placeholder={activeWorkshop.defaultProjectTitle}
            />
          </div>

          <div className="wr2-workshop-bar-right">
            <span className="wr2-small wr2-mono">
              {activeStats.draftedCount}/{activeWorkshop.stages.length}{' '}
              {isJa ? '段階' : 'stages'} · {activeStats.totalWords.toLocaleString()}w
            </span>

            <div className="wr2-segmented" role="group" aria-label={isJa ? '書体' : 'Typeface'}>
              {FONT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={fontChoice === opt.id ? 'is-active' : ''}
                  aria-pressed={fontChoice === opt.id}
                  onClick={() => setFontChoice(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`wr2-btn wr2-btn-sm${activeDrawerTab ? ' wr2-btn-primary' : ''}`}
              aria-expanded={Boolean(activeDrawerTab)}
              onClick={toggleDrawer}
            >
              {isJa ? '支援ドロワー' : 'Support Drawer'}
            </button>
          </div>
        </div>

        <nav
          className="wr2-stage-stepper"
          aria-label={isJa ? 'ステージ進行' : 'Workshop stages'}
        >
          {activeWorkshop.stages.map((st, idx) => {
            const entry = activeStats.entries[idx]
            const isCurrent = st.step === activeStage.step
            const hasDraft = Boolean(entry?.hasDraft)
            const allDone = Boolean(entry?.allChecked)
            return (
              <button
                key={st.id}
                type="button"
                className={`wr2-stage-pill${isCurrent ? ' is-active' : ''}`}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => handleSelectStage(st.step)}
              >
                <span className="wr2-mono" aria-hidden="true">
                  {allDone ? '✓' : `${st.step}.`}
                </span>
                <span className="wr2-stage-pill-label">
                  {isJa ? st.jaTitle : st.title}
                </span>
                {hasDraft && (
                  <span
                    className="wr2-stage-dot"
                    title={isJa ? '下書きあり' : 'Draft saved'}
                  />
                )}
              </button>
            )
          })}
        </nav>
      </header>

      {/* Main Centered 68ch Writing Sheet + Optional Single Right Support Drawer */}
      <div
        className={
          activeDrawerTab
            ? 'wr2-lab-grid browser-collapsed has-rail'
            : 'wr2-lab-grid browser-collapsed'
        }
      >
        <div className="wr2-editor-stage">
          <section
            className="wr2-writing-sheet"
            aria-label={isJa ? 'ステージ執筆シート' : 'Stage writing sheet'}
          >
            <div className="wr2-sheet-body">
              <div className="wr2-sheet-meta">
                <span>
                  {isJa ? activeWorkshop.jaTitle : activeWorkshop.title} ·{' '}
                  {isJa
                    ? `ステージ ${activeStage.step} / ${activeWorkshop.stages.length}`
                    : `Stage ${activeStage.step} of ${activeWorkshop.stages.length}`}
                </span>
                <span className="wr2-mono">
                  {checkedCount}/{activeStage.checklist.length} {isJa ? '確認' : 'checked'}
                </span>
              </div>

              <h2 className="wr2-prompt-heading">{activeStage.title}</h2>
              {isJa && activeStage.jaTitle && (
                <p className="wr2-jp" lang="ja">
                  {activeStage.jaTitle}
                </p>
              )}

              <p className="wr2-prompt-intro">
                {isJa && activeStage.jaGoal ? activeStage.jaGoal : activeStage.goal}
              </p>

              <details className="wr2-disclosure">
                <summary>{isJa ? 'クラフト指針を開く' : 'Stage craft guidance'}</summary>
                <div className="wr2-disclosure-body">
                  <p className="wr2-small">{activeStage.guidance}</p>
                  {isJa && activeStage.jaGuidance && (
                    <p className="wr2-jp" lang="ja">{activeStage.jaGuidance}</p>
                  )}
                </div>
              </details>

              {notesPinned && (
                <aside
                  className="wr2-whisper-strip"
                  aria-label={isJa ? 'ピン留め中のメモ' : 'Pinned stage notes'}
                >
                  <div className="wr2-whisper-header">
                    <span className="wr2-whisper-title">
                      {isJa ? 'ピン留めした思考メモ' : 'Pinned stage notes'}
                    </span>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                      onClick={handleTogglePinNotes}
                    >
                      {isJa ? 'ピン解除' : 'Unpin'}
                    </button>
                  </div>
                  <div className="wr2-whisper-notes">
                    {filledWorksheetItems.map((item) => (
                      <div key={item.id}>
                        <strong>{isJa && item.jaLabel ? item.jaLabel : item.label}:</strong>{' '}
                        {item.value}
                      </div>
                    ))}
                  </div>
                </aside>
              )}

              <div className="wr2-canvas-wrap">
                <label htmlFor={draftEditorId} className="wr2-sr-only">
                  {isJa ? `ステージ ${activeStage.step} の草稿` : `Stage ${activeStage.step} draft`}
                </label>
                <textarea
                  id={draftEditorId}
                  lang="en"
                  rows={15}
                  maxLength={WRITING_DRAFT_LIMIT}
                  className={`wr2-canvas-textarea${fontClass ? ` ${fontClass}` : ''}`}
                  value={draftText}
                  onChange={(e) => handleDraftChange(e.target.value)}
                  placeholder={
                    isJa
                      ? '英語で草稿を書き始めましょう...'
                      : 'Write your stage draft in English...'
                  }
                />
              </div>

              {storageWarning && (
                <div role="alert" className="wr2-inline-confirm">
                  <span>
                    {isJa
                      ? 'ブラウザ保存上限に達しました。コピーまたは書き出しを行ってください。'
                      : 'Browser storage limit reached. Copy or export your manuscript now.'}
                  </span>
                </div>
              )}

              <div className="wr2-sheet-footer">
                <div className="wr2-draft-status" role="status" aria-live="polite">
                  <span>
                    <strong>{currentWordCount.toLocaleString()}</strong>{' '}
                    {isJa ? '語' : currentWordCount === 1 ? 'word' : 'words'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{formatReadingMinutes(currentWordCount, isJa)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isJa ? '自動保存' : 'Saved locally'}</span>
                  {statusMessage && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="wr2-status-notice">{statusMessage}</span>
                    </>
                  )}
                </div>

                <div className="wr2-btn-group">
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs"
                    disabled={!draftText.trim()}
                    onClick={() => handleSaveSnapshot()}
                  >
                    {isJa ? '履歴保存' : 'Save Snapshot'}
                  </button>
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs"
                    disabled={!draftText.trim()}
                    onClick={handleCopyStage}
                  >
                    {isJa ? 'コピー' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    className="wr2-btn wr2-btn-xs"
                    onClick={() => setActiveDrawerTab('export')}
                  >
                    {isJa ? '原稿書き出し' : 'Compile & Export'}
                  </button>
                  {confirmClear ? (
                    <>
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-xs wr2-btn-danger"
                        onClick={handleClearStage}
                      >
                        {isJa ? 'クリア確定' : 'Confirm'}
                      </button>
                      <button
                        type="button"
                        className="wr2-btn wr2-btn-xs"
                        onClick={() => setConfirmClear(false)}
                      >
                        {isJa ? '戻る' : 'Cancel'}
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                      disabled={!draftText}
                      onClick={handleClearStage}
                    >
                      {isJa ? 'クリア' : 'Clear'}
                    </button>
                  )}
                </div>
              </div>

              <div className="wr2-sheet-subfooter">
                <button
                  type="button"
                  className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                  disabled={activeStage.step <= 1}
                  onClick={() => handleSelectStage(activeStage.step - 1)}
                >
                  ← {isJa ? '前のステージ' : 'Previous stage'}
                </button>
                <button
                  type="button"
                  className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                  disabled={activeStage.step >= activeWorkshop.stages.length}
                  onClick={() => handleSelectStage(activeStage.step + 1)}
                >
                  {isJa ? '次のステージ' : 'Next stage'} →
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Mobile Backdrop */}
        {activeDrawerTab && (
          <div
            className="wr2-drawer-backdrop"
            aria-hidden="true"
            onClick={() => setActiveDrawerTab(null)}
          />
        )}

        {/* Single Right-Hand Support Drawer */}
        {activeDrawerTab && (
          <aside
            className="wr2-support-rail"
            role={isMobileViewport ? 'dialog' : undefined}
            aria-modal={isMobileViewport ? 'true' : undefined}
            aria-label={isJa ? 'ワークショップ支援ドロワー' : 'Workshop support drawer'}
          >
            <div className="wr2-rail-header">
              <div className="wr2-rail-tabs" role="tablist">
                {DRAWER_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeDrawerTab === tab.id}
                    className={`wr2-rail-tab${activeDrawerTab === tab.id ? ' is-active' : ''}`}
                    onClick={() => setActiveDrawerTab(tab.id)}
                  >
                    {isJa ? tab.ja : tab.en}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                aria-label={isJa ? '閉じる' : 'Close'}
                onClick={() => setActiveDrawerTab(null)}
              >
                ×
              </button>
            </div>

            <div className="wr2-rail-body">
              {/* TAB 1: WORKSHEET */}
              {activeDrawerTab === 'worksheet' && (
                <div className="wr2-rail-section">
                  <div className="wr2-snapshot-head">
                    <span className="wr2-kicker">
                      {isJa ? 'ステージ別プランニング' : 'Stage planning notes'}
                    </span>
                    <button
                      type="button"
                      className={`wr2-btn wr2-btn-xs${worksheetNotes.pinned ? ' wr2-btn-primary' : ''}`}
                      aria-pressed={Boolean(worksheetNotes.pinned)}
                      disabled={filledWorksheetItems.length === 0}
                      onClick={handleTogglePinNotes}
                    >
                      {worksheetNotes.pinned
                        ? isJa ? 'ピン留め中' : 'Pinned'
                        : isJa ? '下書き上にピン留め' : 'Pin above draft'}
                    </button>
                  </div>

                  <div>
                    {activeStage.worksheetSteps.map((ws) => {
                      const fieldId = `${worksheetBaseId}-${ws.id}`
                      return (
                        <div key={ws.id} className="wr2-worksheet-step">
                          <label htmlFor={fieldId}>
                            {ws.label}
                            {isJa && ws.jaLabel ? ` (${ws.jaLabel})` : ''}
                          </label>
                          <p className="wr2-small">{ws.prompt}</p>
                          <textarea
                            id={fieldId}
                            rows={2}
                            className="wr2-worksheet-textarea"
                            value={worksheetNotes[ws.id] || ''}
                            onChange={(e) => handleWorksheetFieldChange(ws.id, e.target.value)}
                            placeholder={ws.placeholder}
                          />
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: GUIDE (Example + Self-Checklist + Related Lessons) */}
              {activeDrawerTab === 'guide' && (
                <>
                  <div className="wr2-rail-section">
                    <span className="wr2-kicker">
                      {isJa ? '参考モデル' : 'Illustrative craft example'}
                    </span>
                    <strong className="wr2-lex-term">{activeStage.craftExample.title}</strong>
                    <blockquote className="wr2-prose-quote" lang="en">
                      {activeStage.craftExample.excerpt}
                    </blockquote>
                    <p className="wr2-small">
                      <strong>{isJa ? '要点: ' : 'Takeaway: '}</strong>
                      {activeStage.craftExample.takeaway}
                    </p>
                  </div>

                  <div className="wr2-rail-section">
                    <span className="wr2-kicker">
                      {isJa ? 'ステージ自己チェックリスト' : 'Stage self-check'} ({checkedCount}/{activeStage.checklist.length})
                    </span>
                    <div>
                      {activeStage.checklist.map((criterion, idx) => {
                        const inputId = `${checklistBaseId}-${idx}`
                        const isChecked = checklistState[`chk-${idx + 1}`]?.state === 'solid'
                        const jaText = activeStage.jaChecklist?.[idx]
                        return (
                          <label key={idx} htmlFor={inputId} className="wr2-checklist-check">
                            <input
                              id={inputId}
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleToggleChecklistItem(idx)}
                            />
                            <span>
                              {criterion}
                              {isJa && jaText ? <span className="wr2-jp" lang="ja"> ({jaText})</span> : null}
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>

                  {Array.isArray(activeStage.linkedLessons) && activeStage.linkedLessons.length > 0 && (
                    <div className="wr2-rail-section">
                      <span className="wr2-kicker">
                        {isJa ? '関連クラフトレッスン' : 'Related craft lessons'}
                      </span>
                      <div className="wr2-lex-list">
                        {activeStage.linkedLessons.map((lesson) => {
                          const href = `#/application/writing/${lesson.track}/${lesson.id}/study`
                          return (
                            <a
                              key={`${lesson.track}-${lesson.id}`}
                              href={href}
                              className="wr2-linked-row"
                            >
                              <span className="wr2-topic-copy">
                                <strong className="wr2-topic-title">
                                  {isJa && lesson.jaTitle ? lesson.jaTitle : lesson.title}
                                </strong>
                              </span>
                              <span className="wr2-topic-arrow" aria-hidden="true">→</span>
                            </a>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* TAB 3: CRAFT CHECK */}
              {activeDrawerTab === 'craft' && diagnostics && (
                <>
                  <div className="wr2-rail-section">
                    <p className="wr2-small">
                      {isJa ? EXPRESSIVE_DIAGNOSTIC_NOTE_JA : EXPRESSIVE_DIAGNOSTIC_NOTE}
                    </p>
                    <div className="wr2-metrics-line">
                      <span><strong>{diagnostics.words}</strong> {isJa ? '語' : 'words'}</span>
                      <span aria-hidden="true">·</span>
                      <span><strong>{diagnostics.sentences}</strong> {isJa ? '文' : 'sentences'}</span>
                      <span aria-hidden="true">·</span>
                      <span><strong>{diagnostics.avgSentenceLength}w</strong> {isJa ? '平均' : 'avg'}</span>
                      <span aria-hidden="true">·</span>
                      <span><strong>{diagnostics.sensoryAnchors.activeChannels.length}/5</strong> {isJa ? '五感' : 'sensory'}</span>
                    </div>
                  </div>

                  {diagnostics.sentenceLengths.length > 0 && (
                    <div className="wr2-rail-section">
                      <div className="wr2-rhythm-strip">
                        {diagnostics.sentenceLengths.slice(0, 16).map((len, i) => {
                          const pct = Math.max(8, Math.min(100, Math.round((len / maxSentenceWords) * 100)))
                          const tone = len >= 35 ? ' is-long' : len <= 8 ? ' is-short' : ''
                          return (
                            <div key={i} className="wr2-rhythm-row">
                              <span className="wr2-mono">S{i + 1}</span>
                              <div className="wr2-rhythm-track" aria-hidden="true">
                                <div className={`wr2-rhythm-bar${tone}`} style={{ width: `${pct}%` }} />
                              </div>
                              <span className="wr2-mono">{len}w</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )}

                  <div className="wr2-rail-section">
                    {diagnostics.observations.map((obs, idx) => (
                      <div key={idx} className="wr2-obs-row">
                        <strong>{isJa ? obs.jaTitle || obs.title : obs.title}</strong>
                        <span>{isJa ? obs.jaDetail || obs.detail : obs.detail}</span>
                      </div>
                    ))}
                  </div>

                  {(diagnostics.inflationHits.length > 0 ||
                    diagnostics.clicheHits.length > 0 ||
                    diagnostics.echoHits.length > 0) && (
                    <div className="wr2-rail-section">
                      {diagnostics.inflationHits.length > 0 && (
                        <p className="wr2-small">
                          <strong>{isJa ? '硬めの語彙: ' : 'Stiff wording: '}</strong>
                          {diagnostics.inflationHits
                            .slice(0, 6)
                            .map((h) => `${h.word} → ${h.suggestion}`)
                            .join('; ')}
                        </p>
                      )}
                      {diagnostics.clicheHits.length > 0 && (
                        <p className="wr2-small">
                          <strong>{isJa ? '定型句: ' : 'Stock phrases: '}</strong>
                          {diagnostics.clicheHits.map((h) => `"${h.phrase}"`).join(', ')}
                        </p>
                      )}
                      {diagnostics.echoHits.length > 0 && (
                        <p className="wr2-small">
                          <strong>{isJa ? '語の反復: ' : 'Word echoes: '}</strong>
                          {diagnostics.echoHits
                            .slice(0, 5)
                            .map((h) => `"${h.word}" (${h.windowCount}x)`)
                            .join(', ')}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}

              {/* TAB 4: SNAPSHOTS & DIFF */}
              {activeDrawerTab === 'snapshots' && (
                <>
                  <div className="wr2-rail-section">
                    <label htmlFor={snapshotLabelId} className="wr2-field-label">
                      {isJa ? 'リビジョン保存' : 'Save revision snapshot'}
                    </label>
                    <input
                      id={snapshotLabelId}
                      type="text"
                      className="wr2-input"
                      maxLength={120}
                      value={snapshotLabel}
                      onChange={(e) => setSnapshotLabel(e.target.value)}
                      placeholder={isJa ? '例: 初稿、推敲後...' : 'e.g., First draft, Cut opening...'}
                    />
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-sm wr2-btn-primary"
                      disabled={!draftText.trim()}
                      onClick={() => handleSaveSnapshot(snapshotLabel)}
                    >
                      {isJa ? '保存する' : 'Save Snapshot'}
                    </button>
                  </div>

                  {activeComparedSnapshot && diffResult && (
                    <div className="wr2-rail-section">
                      <div className="wr2-snapshot-head">
                        <strong className="wr2-lex-term">
                          {isJa
                            ? `差分: 「${activeComparedSnapshot.label}」 → 現在`
                            : `Diff: "${activeComparedSnapshot.label}" → Current`}
                        </strong>
                        <button
                          type="button"
                          className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                          onClick={() => setComparingSnapshotId('')}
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

                  <div className="wr2-rail-section">
                    {snapshots.length === 0 ? (
                      <p className="wr2-small">
                        {isJa
                          ? 'このステージの履歴はまだありません。'
                          : 'No snapshots saved for this stage yet.'}
                      </p>
                    ) : (
                      <div>
                        {snapshots.map((snap) => {
                          const isComparing = comparingSnapshotId === snap.id
                          return (
                            <div key={snap.id} className="wr2-snapshot-item">
                              <div className="wr2-snapshot-head">
                                <strong className="wr2-lex-term">{snap.label}</strong>
                                <span className="wr2-mono wr2-muted">
                                  {snap.words}w
                                  {snap.savedAt ? ` · ${formatTimestamp(snap.savedAt, isJa)}` : ''}
                                </span>
                              </div>
                              <div className="wr2-btn-group">
                                <button
                                  type="button"
                                  className={`wr2-btn wr2-btn-xs${isComparing ? ' wr2-btn-primary' : ''}`}
                                  onClick={() =>
                                    setComparingSnapshotId((prev) =>
                                      prev === snap.id ? '' : snap.id,
                                    )
                                  }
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
                                {confirmDeleteSnapId === snap.id ? (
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
                                      onClick={() => setConfirmDeleteSnapId('')}
                                    >
                                      {isJa ? '戻る' : 'Cancel'}
                                    </button>
                                  </>
                                ) : (
                                  <button
                                    type="button"
                                    className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                                    onClick={() => handleDeleteSnapshot(snap.id)}
                                  >
                                    {isJa ? '削除' : 'Delete'}
                                  </button>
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

              {/* TAB 5: COMPILED MANUSCRIPT EXPORT */}
              {activeDrawerTab === 'export' && (
                <div className="wr2-rail-section">
                  <span className="wr2-kicker">
                    {isJa ? '結合原稿の書き出し' : 'Compiled manuscript export'}
                  </span>
                  <p className="wr2-small">
                    {isJa
                      ? `「${displayProjectTitle}」の執筆済み ${activeStats.draftedCount}/${activeWorkshop.stages.length} 段階（${activeStats.totalWords.toLocaleString()}語）を1本の原稿に結合します。`
                      : `Combines "${displayProjectTitle}" across ${activeStats.draftedCount} drafted stages (${activeStats.totalWords.toLocaleString()} words) into one manuscript.`}
                  </p>

                  <label htmlFor={exportNotesId} className="wr2-checklist-check">
                    <input
                      id={exportNotesId}
                      type="checkbox"
                      checked={includeNotesInExport}
                      onChange={(e) => setIncludeNotesInExport(e.target.checked)}
                    />
                    <span>
                      {isJa
                        ? 'ステージ別ワークシートのメモを付録として含める'
                        : 'Include stage worksheet notes as an appendix'}
                    </span>
                  </label>

                  <div className="wr2-rail-section">
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-primary wr2-btn-sm"
                      disabled={activeStats.draftedCount === 0}
                      onClick={handleDownloadMarkdown}
                    >
                      {isJa ? '結合原稿をダウンロード (.md)' : 'Download Markdown (.md)'}
                    </button>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-sm"
                      disabled={activeStats.draftedCount === 0}
                      onClick={handleDownloadPlainText}
                    >
                      {isJa ? 'プレーンテキスト (.txt)' : 'Download Plain Text (.txt)'}
                    </button>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-sm"
                      disabled={activeStats.draftedCount === 0}
                      onClick={handlePrintPdf}
                    >
                      {isJa ? '印刷 / PDF保存' : 'Print / Save PDF'}
                    </button>
                    <button
                      type="button"
                      className="wr2-btn wr2-btn-sm wr2-btn-ghost"
                      disabled={activeStats.draftedCount === 0}
                      onClick={handleCopyCompiled}
                    >
                      {isJa ? '結合原稿をコピー' : 'Copy compiled text'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Mobile Support Bar */}
      <div className="wr2-mobile-rail-bar" role="region" aria-label={isJa ? 'モバイル支援バー' : 'Workshop tools'}>
        {DRAWER_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeDrawerTab === tab.id ? 'is-active' : ''}
            aria-pressed={activeDrawerTab === tab.id}
            onClick={() => setActiveDrawerTab((prev) => (prev === tab.id ? null : tab.id))}
          >
            {isJa ? tab.ja : tab.en}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CreativeWorkshopsStudio
