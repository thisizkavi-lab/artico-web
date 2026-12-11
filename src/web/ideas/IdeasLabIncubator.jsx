import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { analyzeExpressionSurface } from './clarityDiagnostics'
import {
  createIdeaEntry,
  downloadTextFile,
  formatIdeaAsMarkdown,
  formatIdeaAsPlainText,
} from './ideasStorage'
import {
  DISAGREEMENT_LAYERS,
  GALEF_BIAS_TESTS,
  IDEA_STARTER_SEEDS,
  INCUBATOR_STAGES,
  INCUBATOR_WORKED_EXAMPLE,
} from './languageData'

const STAGE_MAP = Object.fromEntries(INCUBATOR_STAGES.map((stage) => [stage.id, stage]))
const SEED_MAP = Object.fromEntries(IDEA_STARTER_SEEDS.map((seed) => [seed.id, seed]))
const GALEF_MAP = Object.fromEntries(GALEF_BIAS_TESTS.map((test) => [test.id, test]))
const LAYER_MAP = Object.fromEntries(DISAGREEMENT_LAYERS.map((layer) => [layer.id, layer]))

const CONFIDENCE_ANCHORS = [
  { pct: 20, en: '20% Low hunch', ja: '20% 弱い仮説' },
  { pct: 40, en: '40% Uncertain', ja: '40% 不確実' },
  { pct: 60, en: '60% Working lean', ja: '60% 暫定的な見立て' },
  { pct: 75, en: '75% Solid view', ja: '75% 根拠ある見解' },
  { pct: 90, en: '90% High confidence', ja: '90% 高い確信' },
]

function getCurrentHashBase() {
  if (typeof window === 'undefined' || !window.location) return ''
  const rawHash = window.location.hash || ''
  const qIndex = rawHash.indexOf('?')
  return qIndex === -1 ? rawHash : rawHash.slice(0, qIndex)
}

function parseHashQuery() {
  if (typeof window === 'undefined' || !window.location) return new URLSearchParams()
  const hash = window.location.hash || ''
  const qIndex = hash.indexOf('?')
  if (qIndex < 0) return new URLSearchParams()
  return new URLSearchParams(hash.slice(qIndex + 1))
}

function replaceHashQuery(updates, expectedBaseHash) {
  if (typeof window === 'undefined' || !window.location || !window.history?.replaceState) return
  const hash = window.location.hash || '#/application/ideas/lab'
  const qIndex = hash.indexOf('?')
  const basePath = qIndex >= 0 ? hash.slice(0, qIndex) : hash
  if (expectedBaseHash && basePath !== expectedBaseHash) return
  const params = new URLSearchParams(qIndex >= 0 ? hash.slice(qIndex + 1) : '')

  Object.entries(updates).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') {
      params.delete(key)
    } else {
      params.set(key, String(value))
    }
  })

  const queryStr = params.toString()
  const nextHash = queryStr ? `${basePath}?${queryStr}` : basePath
  const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`
  try {
    window.history.replaceState(window.history.state, '', nextUrl)
  } catch {
    // Ignore history API restrictions in sandboxed environments.
  }
}

function resolveStageIdFromParam(rawStage) {
  if (!rawStage) return null
  if (STAGE_MAP[rawStage]) return rawStage
  const asNum = Number(rawStage)
  if (Number.isInteger(asNum) && asNum >= 1 && asNum <= INCUBATOR_STAGES.length) {
    return INCUBATOR_STAGES[asNum - 1].id
  }
  return null
}

function getStageCoverage(stageRecord) {
  if (!stageRecord || typeof stageRecord !== 'object') return 'optional'
  if (stageRecord.status === 'skipped') return 'skipped'
  if (typeof stageRecord.content === 'string' && stageRecord.content.trim().length > 0) {
    return 'explored'
  }
  return 'optional'
}

function countIdeaCoverage(idea) {
  let explored = 0
  let skipped = 0
  const stagesObj = idea?.stages && typeof idea.stages === 'object' ? idea.stages : {}
  for (const stage of INCUBATOR_STAGES) {
    const state = getStageCoverage(stagesObj[stage.id])
    if (state === 'explored') explored += 1
    else if (state === 'skipped') skipped += 1
  }
  return { explored, skipped }
}

function slugifyFilename(title) {
  const clean = (typeof title === 'string' ? title : '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
  return clean || 'artico-idea'
}

function extractConfidenceState(reasoningMeta) {
  const meta = reasoningMeta && typeof reasoningMeta === 'object' ? reasoningMeta : {}
  const rawNote = typeof meta.confidenceNote === 'string' ? meta.confidenceNote : ''
  const trimmedNote = rawNote.trim()
  let pct = null
  if (
    typeof meta.confidencePct === 'number' &&
    Number.isFinite(meta.confidencePct) &&
    meta.confidencePct >= 0 &&
    meta.confidencePct <= 100
  ) {
    pct = Math.round(meta.confidencePct)
  } else if (trimmedNote) {
    const match = trimmedNote.match(/^Calibrated confidence:\s*(\d{1,3})%/i)
    if (match) {
      const parsed = Number(match[1])
      if (Number.isFinite(parsed) && parsed >= 0 && parsed <= 100) {
        pct = parsed
      }
    }
  }
  const rationale = rawNote.replace(/^\s*Calibrated confidence:\s*\d{1,3}%(?:\s*-\s*|\s+)?/i, '')
  return { pct, rationale }
}

function composeConfidenceNote(pct, rationale) {
  const rawRationale = typeof rationale === 'string' ? rationale.slice(0, 500) : ''
  const hasRationale = rawRationale.trim().length > 0
  if (typeof pct === 'number' && Number.isFinite(pct)) {
    const clamped = Math.max(0, Math.min(100, Math.round(pct)))
    return hasRationale
      ? `Calibrated confidence: ${clamped}% - ${rawRationale}`
      : `Calibrated confidence: ${clamped}%`
  }
  return hasRationale ? rawRationale : ''
}

function formatDateShort(iso) {
  if (typeof iso !== 'string' || iso.length < 10) return ''
  return iso.slice(0, 10)
}

export default function IdeasLabIncubator({ store }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const tx = useCallback((en, ja) => (isJa ? ja : en), [isJa])

  const ideas = store?.state?.ideas || []
  const storeActiveId = store?.state?.activeIdeaId || null
  const saveStatus = store?.status || 'saved'

  const [activeStageId, setActiveStageId] = useState(() => {
    const params = parseHashQuery()
    return resolveStageIdFromParam(params.get('stage')) || INCUBATOR_STAGES[0].id
  })
  const [offeredSeedId, setOfferedSeedId] = useState(() => {
    const params = parseHashQuery()
    const seedParam = params.get('seed')
    return seedParam && SEED_MAP[seedParam] ? seedParam : null
  })
  const [showSeeds, setShowSeeds] = useState(() => ideas.length === 0)
  const [viewMode, setViewMode] = useState('workspace')
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [exportNotice, setExportNotice] = useState('')

  const mountBaseHashRef = useRef(getCurrentHashBase())
  const textareaRef = useRef(null)
  const didInitMountRef = useRef(false)
  const ideasRef = useRef(ideas)
  const storeRef = useRef(store)
  const storeActiveIdRef = useRef(storeActiveId)

  ideasRef.current = ideas
  storeRef.current = store
  storeActiveIdRef.current = storeActiveId

  const activeIdea = useMemo(() => {
    if (!ideas.length) return null
    if (storeActiveId) {
      const found = ideas.find((item) => item.id === storeActiveId)
      if (found) return found
    }
    return ideas[0]
  }, [ideas, storeActiveId])

  const activeStage = STAGE_MAP[activeStageId] || INCUBATOR_STAGES[0]
  const activeStageIndex = INCUBATOR_STAGES.findIndex((item) => item.id === activeStage.id)
  const prevStage = activeStageIndex > 0 ? INCUBATOR_STAGES[activeStageIndex - 1] : null
  const nextStage =
    activeStageIndex >= 0 && activeStageIndex < INCUBATOR_STAGES.length - 1
      ? INCUBATOR_STAGES[activeStageIndex + 1]
      : null

  const offeredSeed = offeredSeedId ? SEED_MAP[offeredSeedId] || null : null
  const linkedSeed = activeIdea?.seedId ? SEED_MAP[activeIdea.seedId] || null : null

  const existingIdeaForOfferedSeed = useMemo(() => {
    if (!offeredSeedId) return null
    return ideas.find((item) => item.seedId === offeredSeedId) || null
  }, [ideas, offeredSeedId])

  useEffect(() => {
    if (didInitMountRef.current) return
    didInitMountRef.current = true
    const params = parseHashQuery()
    const paramIdea = params.get('idea')
    const paramStage = resolveStageIdFromParam(params.get('stage'))
    const paramSeed = params.get('seed')

    if (paramStage) {
      setActiveStageId(paramStage)
    }

    if (paramIdea && ideas.some((item) => item.id === paramIdea) && paramIdea !== storeActiveId) {
      store?.change((prev) => ({
        ...prev,
        activeIdeaId: paramIdea,
      }))
    }

    if (paramSeed && SEED_MAP[paramSeed]) {
      setOfferedSeedId(paramSeed)
    }
  }, [ideas, store, storeActiveId])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const handleHashChange = () => {
      if (mountBaseHashRef.current && getCurrentHashBase() !== mountBaseHashRef.current) {
        return
      }
      const params = parseHashQuery()
      const paramIdea = params.get('idea')
      const paramStage = resolveStageIdFromParam(params.get('stage'))
      const paramSeed = params.get('seed')

      setActiveStageId(paramStage || INCUBATOR_STAGES[0].id)
      setOfferedSeedId(paramSeed && SEED_MAP[paramSeed] ? paramSeed : null)
      setViewMode('workspace')

      if (
        paramIdea &&
        ideasRef.current.some((item) => item.id === paramIdea) &&
        paramIdea !== storeActiveIdRef.current
      ) {
        storeRef.current?.change((prev) => ({
          ...prev,
          activeIdeaId: paramIdea,
        }))
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    setConfirmDelete(false)
    setExportNotice('')
  }, [activeIdea?.id])

  useEffect(() => {
    if (ideas.length === 0) {
      setShowSeeds(true)
      setViewMode('workspace')
    }
  }, [ideas.length])

  const updateActiveIdea = useCallback(
    (updater, extraRootFields) => {
      if (!activeIdea || !store?.change) return
      const targetId = activeIdea.id
      const now = new Date().toISOString()
      store.change((prev) => {
        const prevIdeas = Array.isArray(prev.ideas) ? prev.ideas : []
        const nextIdeas = prevIdeas.map((entry) => {
          if (entry.id !== targetId) return entry
          const updated = updater(entry, now)
          return { ...updated, updatedAt: now }
        })
        const extra =
          typeof extraRootFields === 'function' ? extraRootFields(prev) : extraRootFields || {}
        return {
          ...prev,
          ...extra,
          ideas: nextIdeas,
          activeIdeaId: targetId,
        }
      })
    },
    [activeIdea, store],
  )

  const handleSelectIdea = useCallback(
    (ideaId) => {
      if (!ideaId || !store?.change) return
      store.change((prev) => ({
        ...prev,
        activeIdeaId: ideaId,
      }))
      setConfirmDelete(false)
      replaceHashQuery(
        { idea: ideaId, stage: activeStageId, seed: null },
        mountBaseHashRef.current,
      )
    },
    [activeStageId, store],
  )

  const handleSelectStage = useCallback(
    (stageId) => {
      if (!STAGE_MAP[stageId]) return
      setActiveStageId(stageId)
      setViewMode('workspace')
      replaceHashQuery(
        {
          idea: activeIdea?.id || null,
          stage: stageId,
        },
        mountBaseHashRef.current,
      )
    },
    [activeIdea?.id],
  )

  const handleCreateBlankIdea = useCallback(() => {
    if (!store?.change) return
    const entry = createIdeaEntry({
      title: isJa ? '無題のアイデア' : 'Untitled idea',
      seedId: null,
      initialThought: '',
    })
    store.change((prev) => ({
      ...prev,
      ideas: [entry, ...(Array.isArray(prev.ideas) ? prev.ideas : [])],
      activeIdeaId: entry.id,
    }))
    setActiveStageId(INCUBATOR_STAGES[0].id)
    setShowSeeds(false)
    setOfferedSeedId(null)
    setViewMode('workspace')
    setConfirmDelete(false)
    replaceHashQuery(
      { idea: entry.id, stage: INCUBATOR_STAGES[0].id, seed: null },
      mountBaseHashRef.current,
    )
    window.setTimeout(() => textareaRef.current?.focus(), 40)
  }, [isJa, store])

  const handleDevelopSeed = useCallback(
    (seed, targetStageId = INCUBATOR_STAGES[0].id) => {
      if (!seed || !store?.change) return
      const resolvedStage = STAGE_MAP[targetStageId] ? targetStageId : INCUBATOR_STAGES[0].id
      const entry = createIdeaEntry({
        title: seed.title,
        seedId: seed.id,
        initialThought: '',
      })
      store.change((prev) => ({
        ...prev,
        ideas: [entry, ...(Array.isArray(prev.ideas) ? prev.ideas : [])],
        activeIdeaId: entry.id,
      }))
      setActiveStageId(resolvedStage)
      setShowSeeds(false)
      setOfferedSeedId(null)
      setViewMode('workspace')
      setConfirmDelete(false)
      replaceHashQuery(
        { idea: entry.id, stage: resolvedStage, seed: null },
        mountBaseHashRef.current,
      )
      window.setTimeout(() => textareaRef.current?.focus(), 40)
    },
    [store],
  )

  const handleTitleChange = useCallback(
    (event) => {
      const nextTitle = event.target.value.slice(0, 160)
      updateActiveIdea((entry) => ({
        ...entry,
        title: nextTitle,
      }))
    },
    [updateActiveIdea],
  )

  const handleStageTextChange = useCallback(
    (event) => {
      const nextContent = event.target.value.slice(0, 12000)
      const stageId = activeStage.id
      const shouldSyncLegacyMain =
        activeIdea?.id === 'legacy-main-idea' && stageId === 'initial_thought'

      updateActiveIdea(
        (entry, now) => {
          const prevRecord = entry.stages?.[stageId]
          const nextStatus = nextContent.trim()
            ? 'explored'
            : prevRecord?.status === 'skipped'
              ? 'skipped'
              : 'empty'
          return {
            ...entry,
            stages: {
              ...(entry.stages || {}),
              [stageId]: {
                ...(prevRecord || {}),
                content: nextContent,
                status: nextStatus,
                updatedAt: now,
              },
            },
          }
        },
        shouldSyncLegacyMain ? { mainIdea: nextContent.slice(0, 3000) } : undefined,
      )
    },
    [activeIdea?.id, activeStage.id, updateActiveIdea],
  )

  const handleToggleSkipped = useCallback(() => {
    const stageId = activeStage.id
    updateActiveIdea((entry, now) => {
      const prevRecord = entry.stages?.[stageId] || { content: '' }
      const isCurrentlySkipped = prevRecord.status === 'skipped'
      const hasText = Boolean(prevRecord.content && prevRecord.content.trim())
      const nextStatus = isCurrentlySkipped ? (hasText ? 'explored' : 'empty') : 'skipped'
      return {
        ...entry,
        stages: {
          ...(entry.stages || {}),
          [stageId]: {
            ...prevRecord,
            content: prevRecord.content || '',
            status: nextStatus,
            updatedAt: now,
          },
        },
      }
    })
  }, [activeStage.id, updateActiveIdea])

  const handleConfirmDelete = useCallback(() => {
    if (!activeIdea || !store?.change) return
    const deletingId = activeIdea.id
    const remaining = ideas.filter((item) => item.id !== deletingId)
    const nextActiveId = remaining.length > 0 ? remaining[0].id : null
    store.change((prev) => ({
      ...prev,
      ideas: (Array.isArray(prev.ideas) ? prev.ideas : []).filter((item) => item.id !== deletingId),
      activeIdeaId: nextActiveId,
    }))
    setConfirmDelete(false)
    replaceHashQuery(
      { idea: nextActiveId, stage: nextActiveId ? activeStageId : null },
      mountBaseHashRef.current,
    )
  }, [activeIdea, activeStageId, ideas, store])

  const handleToggleGalefTest = useCallback(
    (testId) => {
      updateActiveIdea((entry) => {
        const meta = entry.reasoningMeta || {}
        const current = Array.isArray(meta.galefTestsRun) ? meta.galefTestsRun : []
        const exists = current.includes(testId)
        const nextList = exists ? current.filter((id) => id !== testId) : [...current, testId]
        return {
          ...entry,
          reasoningMeta: {
            ...meta,
            galefTestsRun: nextList,
          },
        }
      })
    },
    [updateActiveIdea],
  )

  const handleInsertGalefPrompt = useCallback(
    (test) => {
      if (!test) return
      const stageId = 'hidden_assumptions'
      updateActiveIdea((entry, now) => {
        const prevRecord = entry.stages?.[stageId] || { content: '' }
        const existing = (prevRecord.content || '').trimEnd()
        const prefix = existing ? `${existing}\n\n` : ''
        const snippet = `${test.name}: ${test.prompt}\nMy check: `
        const combined = `${prefix}${snippet}`.slice(0, 12000)
        return {
          ...entry,
          stages: {
            ...(entry.stages || {}),
            [stageId]: {
              ...prevRecord,
              content: combined,
              status: 'explored',
              updatedAt: now,
            },
          },
        }
      })
      window.setTimeout(() => textareaRef.current?.focus(), 20)
    },
    [updateActiveIdea],
  )

  const handleToggleDisagreementLayer = useCallback(
    (layerId) => {
      updateActiveIdea((entry) => {
        const meta = entry.reasoningMeta || {}
        const current = Array.isArray(meta.disagreementLayers) ? meta.disagreementLayers : []
        const exists = current.includes(layerId)
        const nextList = exists ? current.filter((id) => id !== layerId) : [...current, layerId]
        return {
          ...entry,
          reasoningMeta: {
            ...meta,
            disagreementLayers: nextList,
          },
        }
      })
    },
    [updateActiveIdea],
  )

  const handleConfidenceChange = useCallback(
    (nextPct, nextRationaleOverride) => {
      updateActiveIdea((entry) => {
        const meta = entry.reasoningMeta || {}
        const parsed = extractConfidenceState(meta)
        const rationale =
          nextRationaleOverride !== undefined ? nextRationaleOverride : parsed.rationale
        const clampedPct =
          nextPct === null ? null : Math.max(0, Math.min(100, Math.round(Number(nextPct))))
        const nextMeta = { ...meta }
        if (clampedPct === null) {
          delete nextMeta.confidencePct
        } else {
          nextMeta.confidencePct = clampedPct
        }
        const composedNote = composeConfidenceNote(clampedPct, rationale)
        if (composedNote) {
          nextMeta.confidenceNote = composedNote
        } else {
          delete nextMeta.confidenceNote
        }
        return {
          ...entry,
          reasoningMeta: nextMeta,
        }
      })
    },
    [updateActiveIdea],
  )

  const exportStagesMeta = useMemo(
    () =>
      INCUBATOR_STAGES.map((stage) => ({
        id: stage.id,
        title: stage.name,
      })),
    [],
  )

  const handleExportMarkdown = useCallback(() => {
    if (!activeIdea) return
    const md = formatIdeaAsMarkdown(activeIdea, exportStagesMeta)
    const ok = downloadTextFile(
      `${slugifyFilename(activeIdea.title)}.md`,
      md,
      'text/markdown;charset=utf-8',
    )
    setExportNotice(
      ok
        ? tx('Saved .md file.', '.md ファイルを保存しました。')
        : tx('Download unavailable.', '保存できませんでした。'),
    )
  }, [activeIdea, exportStagesMeta, tx])

  const handleExportPlainText = useCallback(() => {
    if (!activeIdea) return
    const txt = formatIdeaAsPlainText(activeIdea, exportStagesMeta)
    const ok = downloadTextFile(
      `${slugifyFilename(activeIdea.title)}.txt`,
      txt,
      'text/plain;charset=utf-8',
    )
    setExportNotice(
      ok
        ? tx('Saved .txt file.', '.txt ファイルを保存しました。')
        : tx('Download unavailable.', '保存できませんでした。'),
    )
  }, [activeIdea, exportStagesMeta, tx])

  const handlePrint = useCallback(() => {
    if (typeof window === 'undefined' || typeof window.print !== 'function') return
    if (viewMode !== 'dossier') {
      setViewMode('dossier')
      window.setTimeout(() => window.print(), 60)
    } else {
      window.print()
    }
  }, [viewMode])

  const currentStageRecord = activeIdea?.stages?.[activeStage.id] || null
  const currentStageText = currentStageRecord?.content || ''
  const currentStageCoverage = getStageCoverage(currentStageRecord)

  const surfaceDiagnostics = useMemo(
    () => analyzeExpressionSurface(currentStageText),
    [currentStageText],
  )
  const visibleObservations = surfaceDiagnostics.observations.slice(0, 3)
  const scopingSignalTotal = surfaceDiagnostics.scopingSignals.reduce(
    (sum, item) => sum + item.count,
    0,
  )

  const activeCoverageCounts = useMemo(
    () => (activeIdea ? countIdeaCoverage(activeIdea) : { explored: 0, skipped: 0 }),
    [activeIdea],
  )

  const galefTestsRun = activeIdea?.reasoningMeta?.galefTestsRun || []
  const disagreementLayers = activeIdea?.reasoningMeta?.disagreementLayers || []
  const confidenceState = useMemo(
    () => extractConfidenceState(activeIdea?.reasoningMeta),
    [activeIdea?.reasoningMeta],
  )
  const linkedSpokenCount = Array.isArray(activeIdea?.linkedSpokenSessionIds)
    ? activeIdea.linkedSpokenSessionIds.length
    : 0

  const otherExploredStages = useMemo(() => {
    if (!activeIdea?.stages) return []
    return INCUBATOR_STAGES.filter((stage) => {
      if (stage.id === activeStage.id) return false
      const rec = activeIdea.stages[stage.id]
      return Boolean(rec && typeof rec.content === 'string' && rec.content.trim().length > 0)
    })
  }, [activeIdea?.stages, activeStage.id])

  const dossierStages = useMemo(() => {
    if (!activeIdea?.stages) return []
    return INCUBATOR_STAGES.map((stage) => ({
      stage,
      record: activeIdea.stages[stage.id] || null,
      coverage: getStageCoverage(activeIdea.stages[stage.id]),
    })).filter((item) => item.coverage === 'explored')
  }, [activeIdea?.stages])

  return (
    <section className="id2-stack" aria-label={tx('Ideas Laboratory', 'アイデア・ラボ')}>
      {/* Single Compact Studio Bar */}
      <header className="id2-lab-studiobar">
        <div className="id2-lab-studiobar-top">
          <div className="id2-lab-brand">
            <h1>{tx('Ideas Laboratory', 'アイデア・ラボ (Ideas Laboratory)')}</h1>
            <span className="id2-muted">
              {tx(
                'Develop an idea across 10 optional stages; start or skip anywhere.',
                '全10ステージはすべて任意。どこからでも書き始められます。',
              )}
            </span>
          </div>

          <div className="id2-btn-row">
            <button
              type="button"
              className="id2-btn id2-btn-primary id2-btn-sm"
              onClick={handleCreateBlankIdea}
            >
              {tx('+ New', '+ 新規作成')}
            </button>

            <button
              type="button"
              className={`id2-btn id2-btn-sm${showSeeds ? ' id2-btn-secondary' : ''}`}
              aria-expanded={showSeeds}
              onClick={() => setShowSeeds((prev) => !prev)}
            >
              {tx('Starter Seeds (8)', '出発シード (8)')}
            </button>

            {activeIdea && (
              <>
                <div
                  className="id2-mode-switch"
                  role="group"
                  aria-label={tx('View mode', '表示モード')}
                >
                  <button
                    type="button"
                    className={viewMode === 'workspace' ? 'is-active' : ''}
                    aria-pressed={viewMode === 'workspace'}
                    onClick={() => setViewMode('workspace')}
                  >
                    {tx('Workspace', '編集')}
                  </button>
                  <button
                    type="button"
                    className={viewMode === 'dossier' ? 'is-active' : ''}
                    aria-pressed={viewMode === 'dossier'}
                    onClick={() => setViewMode('dossier')}
                  >
                    {tx('Dossier', 'ドシエ')}
                  </button>
                </div>

                <button
                  type="button"
                  className="id2-btn id2-btn-ghost id2-btn-sm"
                  onClick={handleExportMarkdown}
                  title={tx('Download Markdown (.md)', 'Markdown (.md) 保存')}
                >
                  .md
                </button>
                <button
                  type="button"
                  className="id2-btn id2-btn-ghost id2-btn-sm"
                  onClick={handleExportPlainText}
                  title={tx('Download Text (.txt)', 'テキスト (.txt) 保存')}
                >
                  .txt
                </button>
                <button
                  type="button"
                  className="id2-btn id2-btn-ghost id2-btn-sm"
                  onClick={handlePrint}
                >
                  {tx('Print', '印刷')}
                </button>
              </>
            )}
          </div>
        </div>

        {activeIdea && (
          <div className="id2-lab-controls-row">
            <div>
              <label className="id2-sr-only" htmlFor="id2-idea-switcher">
                {tx('Switch saved idea', '保存済みのアイデアを切り替え')}
              </label>
              <select
                id="id2-idea-switcher"
                className="id2-select"
                value={activeIdea.id}
                onChange={(event) => handleSelectIdea(event.target.value)}
              >
                {ideas.map((item) => {
                  const counts = countIdeaCoverage(item)
                  const suffix =
                    counts.explored > 0
                      ? ` (${counts.explored}/${INCUBATOR_STAGES.length})`
                      : ''
                  return (
                    <option key={item.id} value={item.id}>
                      {(item.title || 'Untitled idea') + suffix}
                    </option>
                  )
                })}
              </select>
            </div>

            <div>
              <label className="id2-sr-only" htmlFor="id2-idea-title-input">
                {tx('Idea title', 'アイデアのタイトル')}
              </label>
              <input
                id="id2-idea-title-input"
                type="text"
                className="id2-input"
                value={activeIdea.title || ''}
                maxLength={160}
                placeholder={tx('Working title for this idea...', '作業用のタイトル...')}
                onChange={handleTitleChange}
              />
            </div>

            <div className="id2-btn-row">
              <span className="id2-muted id2-mono">
                {activeCoverageCounts.explored}/{INCUBATOR_STAGES.length}
              </span>
              {linkedSpokenCount > 0 && (
                <a
                  href={`#/application/ideas/speak?idea=${activeIdea.id}`}
                  className="id2-tag is-accent"
                >
                  {tx(`${linkedSpokenCount} takes`, `発話 ${linkedSpokenCount}`)}
                </a>
              )}
              <a
                href={`#/application/ideas/speak?idea=${activeIdea.id}`}
                className="id2-btn id2-btn-secondary id2-btn-sm"
              >
                {tx('Speak →', '声に出す →')}
              </a>
              {!confirmDelete && (
                <button
                  type="button"
                  className="id2-btn id2-btn-ghost id2-btn-sm"
                  onClick={() => setConfirmDelete(true)}
                >
                  {tx('Delete', '削除')}
                </button>
              )}
            </div>
          </div>
        )}

        {exportNotice && (
          <p className="id2-muted" role="status">
            {exportNotice}
          </p>
        )}

        {confirmDelete && activeIdea && (
          <div className="id2-inline-confirm" role="alert">
            <span>
              {tx(
                `Delete "${activeIdea.title || 'Untitled idea'}" and its stage notes?`,
                `「${activeIdea.title || '無題のアイデア'}」を削除しますか？`,
              )}
            </span>
            <div className="id2-btn-row">
              <button
                type="button"
                className="id2-btn id2-btn-danger id2-btn-sm"
                onClick={handleConfirmDelete}
              >
                {tx('Confirm delete', '削除する')}
              </button>
              <button
                type="button"
                className="id2-btn id2-btn-sm"
                onClick={() => setConfirmDelete(false)}
              >
                {tx('Cancel', 'キャンセル')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Deep-linked Starter Seed Offer (?seed=...) */}
      {offeredSeed && (
        <aside className="id2-card id2-stack-sm" aria-label={tx('Selected starter seed', '選択された出発シード')}>
          <div className="id2-meta-line">
            <span className="id2-kicker">
              {isJa ? offeredSeed.domainLabelJa : offeredSeed.domainLabel}
            </span>
          </div>
          <h2 className="id2-subhead" lang="en">
            {offeredSeed.title}
          </h2>
          <p className="id2-prose-text" lang="en">
            {offeredSeed.hook}
          </p>
          <div className="id2-seed-meta">
            <div>
              <strong>{tx('Tension:', '緊張関係:')}</strong>{' '}
              <span lang="en">{offeredSeed.tension}</span>
            </div>
            <div>
              <strong>{tx('Hidden assumption:', '隠れた前提:')}</strong>{' '}
              <span lang="en">{offeredSeed.hiddenAssumptionHint}</span>
            </div>
          </div>
          <div className="id2-btn-row">
            <button
              type="button"
              className="id2-btn id2-btn-primary id2-btn-sm"
              onClick={() => handleDevelopSeed(offeredSeed, activeStageId)}
            >
              {tx('Develop in Lab', 'ラボで展開する')}
            </button>
            {existingIdeaForOfferedSeed && (
              <button
                type="button"
                className="id2-btn id2-btn-sm"
                onClick={() => {
                  handleSelectIdea(existingIdeaForOfferedSeed.id)
                  setOfferedSeedId(null)
                }}
              >
                {tx('Open Existing Thread', '既存のメモを開く')}
              </button>
            )}
            <a
              href={`#/application/ideas/speak?seed=${offeredSeed.id}`}
              className="id2-btn id2-btn-secondary id2-btn-sm"
            >
              {tx('Speak Now →', '声に出す →')}
            </a>
            <button
              type="button"
              className="id2-btn id2-btn-ghost id2-btn-sm"
              onClick={() => {
                setOfferedSeedId(null)
                replaceHashQuery({ seed: null }, mountBaseHashRef.current)
              }}
            >
              {tx('Dismiss', '閉じる')}
            </button>
          </div>
        </aside>
      )}

      {/* Collapsible 8 Starter Seeds Drawer */}
      {showSeeds && (
        <section className="id2-card id2-stack-sm" aria-label={tx('Starter Seeds', '8つの出発シード')}>
          <div className="id2-row-between">
            <div>
              <span className="id2-kicker">
                {tx('Cross-Domain Starter Seeds', '異分野の出発シード')}
              </span>
              <h2 className="id2-subhead">
                {tx('Eight Ready-to-Explore Questions', '思考を始める8つの問い')}
              </h2>
            </div>
            {ideas.length > 0 && (
              <button
                type="button"
                className="id2-btn id2-btn-ghost id2-btn-sm"
                onClick={() => setShowSeeds(false)}
              >
                {tx('Close', '閉じる')}
              </button>
            )}
          </div>

          <div className="id2-seed-grid">
            {IDEA_STARTER_SEEDS.map((seed) => (
              <article key={seed.id} className="id2-seed-card">
                <div className="id2-stack-xs">
                  <span className="id2-kicker">
                    {isJa ? seed.domainLabelJa : seed.domainLabel}
                  </span>
                  <h4 lang="en">{seed.title}</h4>
                  <p lang="en">{seed.hook}</p>
                  <div className="id2-seed-meta">
                    <div>
                      <strong>{tx('Tension:', '緊張関係:')}</strong>{' '}
                      <span lang="en">{seed.tension}</span>
                    </div>
                    <div>
                      <strong>{tx('Counterexample:', '反例の視点:')}</strong>{' '}
                      <span lang="en">{seed.counterexampleAngle}</span>
                    </div>
                  </div>
                </div>

                <div className="id2-btn-row">
                  <button
                    type="button"
                    className="id2-btn id2-btn-primary id2-btn-sm"
                    onClick={() => handleDevelopSeed(seed)}
                  >
                    {tx('Develop Idea', '展開する')}
                  </button>
                  <a
                    href={`#/application/ideas/speak?seed=${seed.id}`}
                    className="id2-btn id2-btn-secondary id2-btn-sm"
                  >
                    {tx('Speak Aloud →', '声に出す →')}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Empty State when 0 saved ideas */}
      {!activeIdea && (
        <div className="id2-empty-state">
          <h3>{tx('Start a new idea or pick a seed above', '白紙から始めるか、上のシードを選んでください')}</h3>
          <p>
            {tx(
              'Open a blank thread whenever you have an observation, puzzle, or claim to test.',
              '日常の違和感や検証したい仮説があれば、白紙のスレッドからすぐに書き始められます。',
            )}
          </p>
          <div className="id2-empty-actions">
            <button type="button" className="id2-btn id2-btn-primary" onClick={handleCreateBlankIdea}>
              {tx('+ Start Blank Idea', '+ 白紙のアイデアを始める')}
            </button>
            <a href="#/application/ideas/speak" className="id2-btn id2-btn-secondary">
              {tx('Spoken Studio →', '即興発話スタジオ →')}
            </a>
          </div>
        </div>
      )}

      {/* MODE 1: 10-Stage Workspace (Active Stage Title + Prompt + Textarea Immediately at Top) */}
      {activeIdea && viewMode === 'workspace' && (
        <div className="id2-lab-layout">
          {/* Left Rail */}
          <nav
            className="id2-stage-rail"
            aria-label={tx('10 optional development stages', '10の任意ステージ')}
          >
            {INCUBATOR_STAGES.map((stage) => {
              const rec = activeIdea.stages?.[stage.id]
              const coverage = getStageCoverage(rec)
              const isActive = stage.id === activeStage.id

              return (
                <button
                  key={stage.id}
                  type="button"
                  className={`id2-stage-btn${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => handleSelectStage(stage.id)}
                >
                  <span className="id2-stage-btn-label">
                    <span className="id2-stage-btn-num">
                      {String(stage.num).padStart(2, '0')}
                    </span>
                    <span className="id2-stage-btn-name">
                      {isJa ? stage.nameJa : stage.name}
                    </span>
                  </span>
                  <span
                    className={`id2-stage-dot${
                      coverage === 'explored'
                        ? ' is-explored'
                        : coverage === 'skipped'
                          ? ' is-skipped'
                          : ''
                    }`}
                    title={
                      coverage === 'explored'
                        ? tx('Drafted', '記述あり')
                        : coverage === 'skipped'
                          ? tx('Skipped', 'スキップ')
                          : tx('Optional', '任意')
                    }
                  />
                </button>
              )
            })}
          </nav>

          {/* Right Pane: Stage Title, Prompt, and Textarea Immediately at Top */}
          <article className="id2-stage-pane">
            <div className="id2-stack-xs">
              <div className="id2-row-between">
                <div className="id2-meta-line">
                  <span className="id2-kicker">
                    {tx(
                      `Stage ${String(activeStage.num).padStart(2, '0')} of ${INCUBATOR_STAGES.length}`,
                      `ステージ ${String(activeStage.num).padStart(2, '0')} / ${INCUBATOR_STAGES.length}`,
                    )}
                  </span>
                  <span className="id2-meta-dot" aria-hidden="true">·</span>
                  <span>
                    {currentStageCoverage === 'explored'
                      ? tx('Drafted', '記述あり')
                      : currentStageCoverage === 'skipped'
                        ? tx('Skipped', 'スキップ済み')
                        : tx('Optional', '任意')}
                  </span>
                </div>

                <div className="id2-btn-row">
                  <button
                    type="button"
                    className="id2-btn id2-btn-ghost id2-btn-xs"
                    onClick={handleToggleSkipped}
                  >
                    {currentStageCoverage === 'skipped'
                      ? tx('Unskip', 'スキップ解除')
                      : tx('Skip stage', 'スキップ')}
                  </button>
                  {prevStage && (
                    <button
                      type="button"
                      className="id2-btn id2-btn-xs"
                      onClick={() => handleSelectStage(prevStage.id)}
                    >
                      {tx(`← ${String(prevStage.num).padStart(2, '0')}`, `← ${String(prevStage.num).padStart(2, '0')}`)}
                    </button>
                  )}
                  {nextStage ? (
                    <button
                      type="button"
                      className="id2-btn id2-btn-primary id2-btn-xs"
                      onClick={() => handleSelectStage(nextStage.id)}
                    >
                      {tx(`Stage ${String(nextStage.num).padStart(2, '0')} →`, `次 ${String(nextStage.num).padStart(2, '0')} →`)}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="id2-btn id2-btn-primary id2-btn-xs"
                      onClick={() => setViewMode('dossier')}
                    >
                      {tx('Dossier →', 'ドシエ →')}
                    </button>
                  )}
                </div>
              </div>

              <h2 className="id2-stage-title">
                {isJa ? `${activeStage.nameJa} (${activeStage.name})` : activeStage.name}
              </h2>

              <p className="id2-stage-prompt">
                {isJa ? activeStage.promptJa : <span lang="en">{activeStage.prompt}</span>}
              </p>
            </div>

            {/* Immediate Auto-Saving Editor */}
            <div className="id2-field">
              <label className="id2-sr-only" htmlFor="id2-stage-editor">
                {tx(
                  `Notes for Stage ${activeStage.num}: ${activeStage.name}`,
                  `ステージ${activeStage.num}のメモ`,
                )}
              </label>
              <textarea
                id="id2-stage-editor"
                ref={textareaRef}
                className="id2-textarea id2-textarea-tall"
                rows={6}
                maxLength={12000}
                lang="en"
                placeholder={activeStage.placeholder}
                value={currentStageText}
                onChange={handleStageTextChange}
              />
            </div>

            {/* Compact Single-Line Metrics Bar */}
            <div className="id2-diagnostics-bar" aria-label={tx('Stage metrics', 'ステージ指標')}>
              <div className="id2-row-between">
                <div className="id2-diag-metrics">
                  <span>
                    {tx('Words:', '語数:')} <strong>{surfaceDiagnostics.wordCount}</strong>
                  </span>
                  <span>
                    {tx('Sentences:', '文数:')} <strong>{surfaceDiagnostics.sentenceCount}</strong>
                  </span>
                  {surfaceDiagnostics.sentenceCount > 0 && (
                    <span>
                      {tx('Avg / sentence:', '平均語数/文:')}{' '}
                      <strong>{surfaceDiagnostics.avgSentenceWords}</strong>
                    </span>
                  )}
                  <span>
                    {tx('Scoping markers:', '条件・範囲表現:')}{' '}
                    <strong>{scopingSignalTotal}</strong>
                  </span>
                </div>
                <span className="id2-muted">{tx('Saved locally', '自動保存済み')}</span>
              </div>

              {visibleObservations.length > 0 && (
                <div className="id2-diag-observations">
                  {visibleObservations.map((obs) => (
                    <div key={obs.title} className="id2-diag-obs" lang="en">
                      <strong>{obs.title}:</strong> {obs.detail}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Stage 3 Special Tool: Galef's 5 Bias Tests */}
            {activeStage.id === 'hidden_assumptions' && (
              <section
                className="id2-hairline-section id2-stack-sm"
                aria-label={tx("Julia Galef's 5 Bias Tests", '5つのバイアス検証テスト')}
              >
                <div>
                  <span className="id2-kicker">
                    {tx('Counterfactual Audit', '反実仮想チェック')}
                  </span>
                  <h3 className="id2-subhead">
                    {tx("Galef's 5 Bias Tests", 'ガレフの5つのバイアス検証テスト')}
                  </h3>
                </div>

                <div className="id2-check-list">
                  {GALEF_BIAS_TESTS.map((test) => {
                    const checked = galefTestsRun.includes(test.id)
                    return (
                      <div
                        key={test.id}
                        className={`id2-galef-row${checked ? ' is-checked' : ''}`}
                      >
                        <label className="id2-galef-label">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => handleToggleGalefTest(test.id)}
                          />
                          <span className="id2-min-zero">
                            <strong>
                              {isJa ? `${test.nameJa} (${test.name})` : test.name}
                            </strong>
                            <span className="id2-prose-text" lang="en">
                              {' - '}
                              {test.prompt}
                            </span>
                          </span>
                        </label>

                        <div className="id2-galef-detail">
                          <div>
                            <strong>{tx('Exposes:', '見抜くバイアス:')}</strong>{' '}
                            <span lang="en">{test.exposes}</span>
                          </div>
                          <div className="id2-btn-row">
                            <button
                              type="button"
                              className="id2-btn id2-btn-ghost id2-btn-xs"
                              onClick={() => handleInsertGalefPrompt(test)}
                            >
                              {tx('+ Insert prompt into notes', '+ メモに挿入')}
                            </button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </section>
            )}

            {/* Stage 7 Special Tool: Disagreement Layers & Calibrated Confidence */}
            {activeStage.id === 'reasoning_check' && (
              <section
                className="id2-hairline-section id2-stack-sm"
                aria-label={tx('Disagreement layers and confidence calibration', '対立の層と確信度の較正')}
              >
                <div>
                  <span className="id2-kicker">
                    {tx('Reasoning Audit', '推論構造と確信度')}
                  </span>
                  <h3 className="id2-subhead">
                    {tx(
                      'Disagreement Layers & Calibrated Confidence',
                      '意見対立の4層と確信度キャリブレーション',
                    )}
                  </h3>
                </div>

                <div
                  className="id2-chip-row"
                  role="group"
                  aria-label={tx('Disagreement layer tags', '対立の層タグ')}
                >
                  {DISAGREEMENT_LAYERS.map((layer) => {
                    const selected = disagreementLayers.includes(layer.id)
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        className={`id2-chip${selected ? ' is-selected' : ''}`}
                        aria-pressed={selected}
                        onClick={() => handleToggleDisagreementLayer(layer.id)}
                      >
                        {isJa ? layer.nameJa : layer.name}
                      </button>
                    )
                  })}
                </div>

                <div className="id2-quadrant-grid">
                  {DISAGREEMENT_LAYERS.map((layer) => {
                    const selected = disagreementLayers.includes(layer.id)
                    return (
                      <div
                        key={layer.id}
                        className={`id2-quadrant-cell${selected ? ' is-sound' : ''}`}
                      >
                        <strong>
                          {isJa ? `${layer.nameJa} (${layer.name})` : layer.name}
                        </strong>
                        <p className="id2-prose-text" lang="en">
                          {layer.coreQuestion}
                        </p>
                        <p className="id2-muted">
                          <strong>{tx('Resolves via:', '解消の糸口:')}</strong>{' '}
                          <span lang="en">{layer.howItResolves}</span>
                        </p>
                      </div>
                    )
                  })}
                </div>

                <div className="id2-hairline-section id2-stack-sm">
                  <div className="id2-row-between">
                    <label className="id2-label" htmlFor="id2-confidence-slider">
                      {tx('Calibrated Confidence (0 - 100%)', '較正された確信度 (0 - 100%)')}
                    </label>
                    <div className="id2-badge-row">
                      <span className="id2-tag is-accent id2-mono">
                        {confidenceState.pct !== null
                          ? `${confidenceState.pct}%`
                          : tx('Unset', '未設定')}
                      </span>
                      {confidenceState.pct !== null && (
                        <button
                          type="button"
                          className="id2-btn id2-btn-ghost id2-btn-xs"
                          onClick={() => handleConfidenceChange(null)}
                        >
                          {tx('Clear', '解除')}
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    id="id2-confidence-slider"
                    type="range"
                    className="id2-range"
                    min={0}
                    max={100}
                    step={5}
                    value={confidenceState.pct !== null ? confidenceState.pct : 50}
                    aria-valuetext={
                      confidenceState.pct !== null
                        ? `${confidenceState.pct}%`
                        : tx('Unset', '未設定')
                    }
                    onChange={(event) => handleConfidenceChange(Number(event.target.value))}
                  />

                  <div className="id2-chip-row">
                    {CONFIDENCE_ANCHORS.map((anchor) => {
                      const active = confidenceState.pct === anchor.pct
                      return (
                        <button
                          key={anchor.pct}
                          type="button"
                          className={`id2-chip${active ? ' is-selected' : ''}`}
                          onClick={() => handleConfidenceChange(anchor.pct)}
                        >
                          {isJa ? anchor.ja : anchor.en}
                        </button>
                      )
                    })}
                  </div>

                  <div className="id2-field">
                    <label className="id2-label" htmlFor="id2-confidence-falsifier">
                      {tx(
                        'What evidence would shift this confidence?',
                        'どんな根拠があればこの確信度を修正しますか？',
                      )}
                    </label>
                    <input
                      id="id2-confidence-falsifier"
                      type="text"
                      className="id2-input"
                      maxLength={420}
                      value={confidenceState.rationale}
                      placeholder={tx(
                        'e.g., Would drop below 40% if a controlled comparison shows...',
                        '例: 比較検証で逆の結果が出れば40%以下に引き下げる...',
                      )}
                      onChange={(event) =>
                        handleConfidenceChange(confidenceState.pct, event.target.value)
                      }
                    />
                  </div>
                </div>
              </section>
            )}

            {/* Collapsible Reference Drawers Below the Editor */}
            <div>
              <details className="id2-drawer">
                <summary>
                  {tx('Self-check & cognitive move', '点検の目安と思考の働き')}
                </summary>
                <div className="id2-drawer-body">
                  <div>
                    <strong>{tx('Cognitive move:', '思考の働き:')}</strong>{' '}
                    <span lang="en">{activeStage.cognitiveFunction}</span>
                  </div>
                  <div>
                    <strong>{tx('Self-check:', '自己点検:')}</strong>{' '}
                    <span lang="en">{activeStage.microCheck}</span>
                  </div>
                </div>
              </details>

              <details key={`worked-${activeStage.id}`} className="id2-drawer">
                <summary>
                  {tx(
                    `Worked example: ${INCUBATOR_WORKED_EXAMPLE.title}`,
                    `実例: ${INCUBATOR_WORKED_EXAMPLE.titleJa}`,
                  )}
                </summary>
                <div className="id2-drawer-body">
                  <p className="id2-prose-text" lang="en">
                    {activeStage.workedExample}
                  </p>
                </div>
              </details>

              {linkedSeed && (
                <details className="id2-drawer">
                  <summary>
                    {tx(
                      `Seed context: ${linkedSeed.domainLabel}`,
                      `出発シード: ${linkedSeed.domainLabelJa}`,
                    )}
                  </summary>
                  <div className="id2-drawer-body">
                    <div>
                      <strong>{tx('Hook:', '問いかけ:')}</strong>{' '}
                      <span lang="en">{linkedSeed.hook}</span>
                    </div>
                    <div>
                      <strong>{tx('Tension:', '緊張関係:')}</strong>{' '}
                      <span lang="en">{linkedSeed.tension}</span>
                    </div>
                    <div>
                      <strong>{tx('Assumption hint:', '前提ヒント:')}</strong>{' '}
                      <span lang="en">{linkedSeed.hiddenAssumptionHint}</span>
                    </div>
                    <div>
                      <strong>{tx('Counterexample angle:', '反例の切り口:')}</strong>{' '}
                      <span lang="en">{linkedSeed.counterexampleAngle}</span>
                    </div>
                  </div>
                </details>
              )}

              {otherExploredStages.length > 0 && (
                <details className="id2-drawer">
                  <summary>
                    {tx(
                      `Earlier & other drafted stages (${otherExploredStages.length})`,
                      `記述済みの他ステージを参照 (${otherExploredStages.length})`,
                    )}
                  </summary>
                  <div className="id2-drawer-body">
                    {otherExploredStages.map((stage) => (
                      <div key={stage.id} className="id2-panel id2-stack-xs">
                        <div className="id2-row-between">
                          <strong>
                            {String(stage.num).padStart(2, '0')}.{' '}
                            {isJa ? stage.nameJa : stage.name}
                          </strong>
                          <button
                            type="button"
                            className="id2-btn id2-btn-ghost id2-btn-xs"
                            onClick={() => handleSelectStage(stage.id)}
                          >
                            {tx('Open →', '開く →')}
                          </button>
                        </div>
                        <p className="id2-prose-pre" lang="en">
                          {activeIdea.stages[stage.id]?.content}
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </article>
        </div>
      )}

      {/* MODE 2: Printable Dossier Preview */}
      {activeIdea && viewMode === 'dossier' && (
        <article
          className="id2-dossier-sheet"
          aria-label={tx('Full idea dossier preview', 'アイデア全体ドシエ')}
        >
          <div className="id2-row-start">
            <div className="id2-min-zero">
              <span className="id2-kicker">
                {tx('Ideas Laboratory Dossier', 'アイデア・ラボ ドシエ')}
              </span>
              <h2 className="id2-dossier-title">
                {activeIdea.title || tx('Untitled idea', '無題のアイデア')}
              </h2>
              <p className="id2-muted">
                {activeIdea.createdAt && (
                  <span>
                    {tx('Created:', '作成:')} {formatDateShort(activeIdea.createdAt)}
                  </span>
                )}
                {activeIdea.updatedAt && (
                  <span>
                    {' · '}
                    {tx('Updated:', '更新:')} {formatDateShort(activeIdea.updatedAt)}
                  </span>
                )}
                {linkedSeed && (
                  <span>
                    {' · '}
                    {tx('Seed:', 'シード:')}{' '}
                    {isJa ? linkedSeed.domainLabelJa : linkedSeed.domainLabel}
                  </span>
                )}
              </p>
            </div>

            <div className="id2-btn-row">
              <button
                type="button"
                className="id2-btn id2-btn-sm"
                onClick={() => setViewMode('workspace')}
              >
                {tx('← Workspace', '← 編集に戻る')}
              </button>
              <a
                href={`#/application/ideas/speak?idea=${activeIdea.id}`}
                className="id2-btn id2-btn-secondary id2-btn-sm"
              >
                {tx('Speak Aloud →', '声に出す →')}
              </a>
            </div>
          </div>

          <hr className="id2-divider" />

          {dossierStages.length === 0 ? (
            <div className="id2-empty-state">
              <h3>{tx('No stages drafted yet', 'まだ記述されたステージがありません')}</h3>
              <p>
                {tx(
                  'Write notes in any stage of the workspace; drafted stages compile here cleanly.',
                  '任意のステージにメモを書くと、記述のあるステージだけがこのドシエにまとまります。',
                )}
              </p>
              <button
                type="button"
                className="id2-btn id2-btn-primary id2-btn-sm"
                onClick={() => setViewMode('workspace')}
              >
                {tx('Open Workspace', '編集画面を開く')}
              </button>
            </div>
          ) : (
            <div>
              {dossierStages.map(({ stage, record }) => (
                <section key={stage.id} className="id2-dossier-entry">
                  <div className="id2-row-between">
                    <h3>
                      <span className="id2-mono">
                        {String(stage.num).padStart(2, '0')}.{' '}
                      </span>
                      {isJa ? `${stage.nameJa} (${stage.name})` : stage.name}
                    </h3>
                    <button
                      type="button"
                      className="id2-btn id2-btn-ghost id2-btn-xs"
                      onClick={() => handleSelectStage(stage.id)}
                    >
                      {tx('Edit', '編集')}
                    </button>
                  </div>
                  <p className="id2-dossier-prose" lang="en">
                    {record.content}
                  </p>
                </section>
              ))}
            </div>
          )}

          {(galefTestsRun.length > 0 ||
            disagreementLayers.length > 0 ||
            confidenceState.pct !== null ||
            confidenceState.rationale.trim() ||
            linkedSpokenCount > 0) && (
            <section className="id2-hairline-section id2-stack-xs">
              <span className="id2-kicker">
                {tx('Reasoning & Calibration Summary', '推論・確信度チェック記録')}
              </span>
              {disagreementLayers.length > 0 && (
                <p className="id2-prose-text">
                  <strong>{tx('Disagreement layers:', '対立の層:')}</strong>{' '}
                  {disagreementLayers
                    .map((id) => {
                      const layer = LAYER_MAP[id]
                      if (!layer) return id
                      return isJa ? layer.nameJa : layer.name
                    })
                    .join(', ')}
                </p>
              )}
              {galefTestsRun.length > 0 && (
                <p className="id2-prose-text">
                  <strong>{tx('Counterfactual tests run:', '実行したバイアス検証:')}</strong>{' '}
                  {galefTestsRun
                    .map((id) => {
                      const test = GALEF_MAP[id]
                      if (!test) return id
                      return isJa ? test.nameJa : test.name
                    })
                    .join(', ')}
                </p>
              )}
              {(confidenceState.pct !== null || confidenceState.rationale.trim()) && (
                <p className="id2-prose-text">
                  <strong>{tx('Calibrated confidence:', '較正された確信度:')}</strong>{' '}
                  {confidenceState.pct !== null ? `${confidenceState.pct}%` : ''}
                  {confidenceState.pct !== null && confidenceState.rationale.trim() ? ' - ' : ''}
                  {confidenceState.rationale.trim()}
                </p>
              )}
              {linkedSpokenCount > 0 && (
                <p className="id2-prose-text">
                  <strong>{tx('Linked spoken sessions:', '紐づく発話セッション:')}</strong>{' '}
                  {linkedSpokenCount}
                </p>
              )}
            </section>
          )}
        </article>
      )}

      <p
        className={`id2-save-status${saveStatus === 'unavailable' ? ' is-warning' : ''}`}
        role="status"
      >
        {saveStatus === 'unavailable'
          ? tx(
              'Local browser storage is unavailable. Export your dossier (.md or .txt) before leaving this page.',
              'ローカル保存が利用できません。ページを離れる前に .md または .txt で保存してください。',
            )
          : tx(
              'Ideas save locally in this browser and stay on your device.',
              'アイデアはお使いのブラウザ内に自動保存されます。',
            )}
      </p>
    </section>
  )
}
