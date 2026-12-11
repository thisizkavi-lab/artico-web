import { useCallback, useEffect, useRef, useState } from 'react'

export const IDEAS_STORE_KEY = 'artico.ideas.workbook.v1'

const VALID_TASK_ID = /^(?:0[1-9]|[12]\d|30)-[a-z]$/
const VALID_CHECK_ID = /^(?:0[1-9]|[12]\d|30)-[a-z]-[0-9]+$/
const VALID_LESSON_ID = /^(?:0[1-9]|[12]\d|30)$/
const VALID_VIDEO_ID = /^[a-z0-9-]{2,40}$/
const VALID_MAP_KEY = /^[a-z0-9-]{2,80}$/
const VALID_STAGE_KEY = /^[a-z0-9_-]{2,64}$/
const VALID_ENTRY_ID = /^[a-zA-Z0-9_-]{2,80}$/
const VALID_STAGE_STATUSES = new Set(['empty', 'draft', 'explored', 'refined', 'skipped'])
const VALID_CAPTURE_MODES = new Set(['speech', 'manual', 'mixed'])

const DEFAULT_STAGE_LABELS = [
  { id: 'initial_thought', title: 'Initial Thought' },
  { id: 'underlying_question', title: 'Underlying Question' },
  { id: 'hidden_assumptions', title: 'Hidden Assumptions' },
  { id: 'alternative_perspectives', title: 'Alternative Perspectives' },
  { id: 'central_idea', title: 'Central Idea' },
  { id: 'examples_counterexamples', title: 'Examples & Counterexamples' },
  { id: 'reasoning_check', title: 'Reasoning Check' },
  { id: 'clear_formulation', title: 'Clear Formulation' },
  { id: 'alternative_compressions', title: 'Alternative Compressions / Framings' },
  { id: 'final_voice', title: 'Final Voice Expression' },
]

export function emptyIdeasWorkbook() {
  return {
    version: 1,
    mainIdea: '',
    drafts: {},
    revisions: {},
    reflections: {},
    completed: {},
    checks: {},
    ideas: [],
    activeIdeaId: null,
    spokenSessions: [],
    visitedLessons: {},
    watchedVideos: {},
  }
}

function safeIsoDate(value, fallback) {
  if (typeof value === 'string' && value.length >= 10 && value.length <= 40) {
    const parsed = Date.parse(value)
    if (!Number.isNaN(parsed)) return value
  }
  return fallback
}

function cleanStringMap(value, maxLen = 12000) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const entries = Object.entries(value)
    .filter(([key, val]) => VALID_MAP_KEY.test(key) && typeof val === 'string')
    .map(([key, val]) => [key, val.slice(0, maxLen)])
  return Object.fromEntries(entries)
}

function cleanBooleanMap(value, pattern) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}
  const entries = Object.entries(value).filter(
    ([key, val]) => pattern.test(key) && val === true,
  )
  return Object.fromEntries(entries)
}

function cleanStringList(value, maxItems = 40, maxLen = 120) {
  if (!Array.isArray(value)) return []
  const seen = new Set()
  const out = []
  for (const item of value) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim().slice(0, maxLen)
    if (!trimmed || seen.has(trimmed)) continue
    seen.add(trimmed)
    out.push(trimmed)
    if (out.length >= maxItems) break
  }
  return out
}

function normalizeStageRecord(rawStage, fallbackIso) {
  if (typeof rawStage === 'string') {
    const content = rawStage.slice(0, 12000)
    return {
      content,
      status: content.trim() ? 'explored' : 'empty',
      updatedAt: fallbackIso,
    }
  }
  if (!rawStage || typeof rawStage !== 'object' || Array.isArray(rawStage)) {
    return null
  }
  const content = typeof rawStage.content === 'string' ? rawStage.content.slice(0, 12000) : ''
  const rawStatus = typeof rawStage.status === 'string' ? rawStage.status : ''
  const status = VALID_STAGE_STATUSES.has(rawStatus)
    ? rawStatus
    : content.trim()
      ? 'explored'
      : 'empty'
  const record = {
    content,
    status,
    updatedAt: safeIsoDate(rawStage.updatedAt, fallbackIso),
  }
  if (typeof rawStage.notes === 'string' && rawStage.notes.length > 0) {
    record.notes = rawStage.notes.slice(0, 4000)
  }
  return record
}

function normalizeIdeaEntry(raw, index, fallbackIso) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const id =
    typeof raw.id === 'string' && VALID_ENTRY_ID.test(raw.id)
      ? raw.id
      : `idea-${index + 1}`
  const createdAt = safeIsoDate(raw.createdAt, fallbackIso)
  const updatedAt = safeIsoDate(raw.updatedAt, createdAt)

  const stages = {}
  if (raw.stages && typeof raw.stages === 'object' && !Array.isArray(raw.stages)) {
    for (const [stageKey, stageValue] of Object.entries(raw.stages)) {
      if (!VALID_STAGE_KEY.test(stageKey)) continue
      const normalized = normalizeStageRecord(stageValue, updatedAt)
      if (normalized) stages[stageKey] = normalized
    }
  }

  const rawTitle = typeof raw.title === 'string' ? raw.title.trim().slice(0, 160) : ''
  const firstStageSnippet = stages.initial_thought?.content?.trim().slice(0, 72) || ''
  const title = rawTitle || firstStageSnippet || 'Untitled idea'

  const rawMeta =
    raw.reasoningMeta && typeof raw.reasoningMeta === 'object' && !Array.isArray(raw.reasoningMeta)
      ? raw.reasoningMeta
      : {}
  const reasoningMeta = {
    disagreementLayers: cleanStringList(rawMeta.disagreementLayers, 16, 80),
    galefTestsRun: cleanStringList(rawMeta.galefTestsRun, 16, 80),
  }
  if (typeof rawMeta.confidencePct === 'number' && Number.isFinite(rawMeta.confidencePct)) {
    reasoningMeta.confidencePct = Math.max(0, Math.min(100, Math.round(rawMeta.confidencePct)))
  }
  if (typeof rawMeta.confidenceNote === 'string' && rawMeta.confidenceNote.trim()) {
    reasoningMeta.confidenceNote = rawMeta.confidenceNote.slice(0, 600)
  }
  if (typeof rawMeta.audienceDepth === 'string' && rawMeta.audienceDepth.trim()) {
    reasoningMeta.audienceDepth = rawMeta.audienceDepth.slice(0, 64)
  }

  const entry = {
    id,
    title,
    seedId: typeof raw.seedId === 'string' && raw.seedId.trim() ? raw.seedId.trim().slice(0, 64) : null,
    createdAt,
    updatedAt,
    stages,
    reasoningMeta,
    linkedSpokenSessionIds: cleanStringList(raw.linkedSpokenSessionIds, 60, 80),
  }
  if (Array.isArray(raw.tags) && raw.tags.length > 0) {
    entry.tags = cleanStringList(raw.tags, 16, 48)
  }
  return entry
}

function normalizeSpokenSession(raw, index, fallbackIso) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null
  const id =
    typeof raw.id === 'string' && VALID_ENTRY_ID.test(raw.id)
      ? raw.id
      : `spoken-${index + 1}`
  const createdAt = safeIsoDate(raw.createdAt, fallbackIso)
  const updatedAt = safeIsoDate(raw.updatedAt, createdAt)
  const clampSeconds = (num, fallback = 0) => {
    if (typeof num !== 'number' || !Number.isFinite(num) || num < 0) return fallback
    return Math.min(3600, Math.round(num))
  }
  const captureMode = VALID_CAPTURE_MODES.has(raw.captureMode) ? raw.captureMode : 'manual'

  return {
    id,
    createdAt,
    updatedAt,
    prompt: typeof raw.prompt === 'string' ? raw.prompt.slice(0, 600) : '',
    ideaId: typeof raw.ideaId === 'string' && VALID_ENTRY_ID.test(raw.ideaId) ? raw.ideaId : null,
    scaffoldId:
      typeof raw.scaffoldId === 'string' && VALID_STAGE_KEY.test(raw.scaffoldId)
        ? raw.scaffoldId
        : null,
    targetSeconds: clampSeconds(raw.targetSeconds, 90),
    durationSeconds: clampSeconds(raw.durationSeconds, 0),
    take1Transcript:
      typeof raw.take1Transcript === 'string' ? raw.take1Transcript.slice(0, 12000) : '',
    refinedText: typeof raw.refinedText === 'string' ? raw.refinedText.slice(0, 12000) : '',
    take2Transcript:
      typeof raw.take2Transcript === 'string' ? raw.take2Transcript.slice(0, 12000) : '',
    selfReflection:
      typeof raw.selfReflection === 'string' ? raw.selfReflection.slice(0, 4000) : '',
    captureMode,
  }
}

export function readIdeasWorkbook(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw) || raw.version !== 1) {
    return emptyIdeasWorkbook()
  }

  const nowIso = new Date().toISOString()
  const mainIdea = typeof raw.mainIdea === 'string' ? raw.mainIdea.slice(0, 3000) : ''
  const drafts = cleanStringMap(raw.drafts, 12000)
  const revisions = cleanStringMap(raw.revisions, 12000)
  const reflections = cleanStringMap(raw.reflections, 5000)
  const completed = cleanBooleanMap(raw.completed, VALID_TASK_ID)
  const checks = cleanBooleanMap(raw.checks, VALID_CHECK_ID)
  const visitedLessons = cleanBooleanMap(raw.visitedLessons, VALID_LESSON_ID)
  const watchedVideos = cleanBooleanMap(raw.watchedVideos, VALID_VIDEO_ID)

  const seenIdeaIds = new Set()
  const ideas = []
  if (Array.isArray(raw.ideas)) {
    for (let i = 0; i < raw.ideas.length && ideas.length < 100; i += 1) {
      const normalized = normalizeIdeaEntry(raw.ideas[i], i, nowIso)
      if (!normalized || seenIdeaIds.has(normalized.id)) continue
      seenIdeaIds.add(normalized.id)
      ideas.push(normalized)
    }
  }

  let migratedLegacyIdea = false
  if (ideas.length === 0 && mainIdea.trim().length > 0) {
    const trimmed = mainIdea.trim()
    ideas.push({
      id: 'legacy-main-idea',
      title: trimmed.slice(0, 72),
      seedId: null,
      createdAt: nowIso,
      updatedAt: nowIso,
      stages: {
        initial_thought: {
          content: mainIdea,
          status: 'explored',
          updatedAt: nowIso,
        },
      },
      reasoningMeta: {
        disagreementLayers: [],
        galefTestsRun: [],
      },
      linkedSpokenSessionIds: [],
    })
    migratedLegacyIdea = true
  }

  let activeIdeaId = null
  if (typeof raw.activeIdeaId === 'string' && ideas.some((item) => item.id === raw.activeIdeaId)) {
    activeIdeaId = raw.activeIdeaId
  } else if (migratedLegacyIdea) {
    activeIdeaId = 'legacy-main-idea'
  } else if (raw.activeIdeaId !== null && ideas.length > 0) {
    activeIdeaId = ideas[0].id
  }

  const seenSessionIds = new Set()
  const spokenSessions = []
  if (Array.isArray(raw.spokenSessions)) {
    for (let i = 0; i < raw.spokenSessions.length && spokenSessions.length < 100; i += 1) {
      const normalized = normalizeSpokenSession(raw.spokenSessions[i], i, nowIso)
      if (!normalized || seenSessionIds.has(normalized.id)) continue
      seenSessionIds.add(normalized.id)
      spokenSessions.push(normalized)
    }
  }

  return {
    version: 1,
    mainIdea,
    drafts,
    revisions,
    reflections,
    completed,
    checks,
    ideas,
    activeIdeaId,
    spokenSessions,
    visitedLessons,
    watchedVideos,
  }
}

export function loadIdeasWorkbook() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return emptyIdeasWorkbook()
  }
  try {
    const raw = window.localStorage.getItem(IDEAS_STORE_KEY)
    if (!raw) return emptyIdeasWorkbook()
    return readIdeasWorkbook(JSON.parse(raw))
  } catch {
    return emptyIdeasWorkbook()
  }
}

export function saveIdeasWorkbook(state) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { ok: false, error: 'Storage unavailable' }
  }
  try {
    window.localStorage.setItem(IDEAS_STORE_KEY, JSON.stringify(state))
    return { ok: true }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : 'Storage write failed' }
  }
}

export function useIdeasWorkbook() {
  const [state, setState] = useState(loadIdeasWorkbook)
  const [status, setStatus] = useState(() => {
    if (typeof window === 'undefined') return 'saved'
    try {
      const probeKey = `${IDEAS_STORE_KEY}.__probe`
      window.localStorage.setItem(probeKey, '1')
      window.localStorage.removeItem(probeKey)
      return 'saved'
    } catch {
      return 'unavailable'
    }
  })
  const latest = useRef(state)
  latest.current = state

  const change = useCallback((updater) => {
    const nextRaw = typeof updater === 'function' ? updater(latest.current) : updater
    if (!nextRaw || typeof nextRaw !== 'object') return
    const next = { ...nextRaw, version: 1 }
    latest.current = next
    const result = saveIdeasWorkbook(next)
    setStatus(result.ok ? 'saved' : 'unavailable')
    setState(next)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const handleStorage = (event) => {
      if (event.key !== IDEAS_STORE_KEY) return
      try {
        const next = event.newValue ? readIdeasWorkbook(JSON.parse(event.newValue)) : emptyIdeasWorkbook()
        latest.current = next
        setState(next)
      } catch {
        // Keep current in-memory workbook if external payload is malformed.
      }
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  return { state, change, status }
}

function generateId(prefix) {
  const rand = Math.random().toString(36).slice(2, 7)
  return `${prefix}-${Date.now().toString(36)}-${rand}`
}

export function createIdeaEntry({ title = '', seedId = null, initialThought = '' } = {}) {
  const now = new Date().toISOString()
  const cleanThought = typeof initialThought === 'string' ? initialThought.slice(0, 12000) : ''
  const cleanTitle =
    typeof title === 'string' && title.trim()
      ? title.trim().slice(0, 160)
      : cleanThought.trim()
        ? cleanThought.trim().slice(0, 72)
        : 'Untitled idea'

  const stages = {}
  if (cleanThought.trim()) {
    stages.initial_thought = {
      content: cleanThought,
      status: 'explored',
      updatedAt: now,
    }
  }

  return {
    id: generateId('idea'),
    title: cleanTitle,
    seedId: typeof seedId === 'string' && seedId.trim() ? seedId.trim().slice(0, 64) : null,
    createdAt: now,
    updatedAt: now,
    stages,
    reasoningMeta: {
      disagreementLayers: [],
      galefTestsRun: [],
    },
    linkedSpokenSessionIds: [],
  }
}

export function createSpokenSession(fields = {}) {
  const now = new Date().toISOString()
  const clampSeconds = (num, fallback = 0) =>
    typeof num === 'number' && Number.isFinite(num) && num >= 0 ? Math.min(3600, Math.round(num)) : fallback

  return {
    id: generateId('spoken'),
    createdAt: now,
    updatedAt: now,
    prompt: typeof fields.prompt === 'string' ? fields.prompt.slice(0, 600) : '',
    ideaId: typeof fields.ideaId === 'string' && fields.ideaId.trim() ? fields.ideaId.trim().slice(0, 80) : null,
    scaffoldId:
      typeof fields.scaffoldId === 'string' && fields.scaffoldId.trim()
        ? fields.scaffoldId.trim().slice(0, 64)
        : null,
    targetSeconds: clampSeconds(fields.targetSeconds, 90),
    durationSeconds: clampSeconds(fields.durationSeconds, 0),
    take1Transcript:
      typeof fields.take1Transcript === 'string' ? fields.take1Transcript.slice(0, 12000) : '',
    refinedText: typeof fields.refinedText === 'string' ? fields.refinedText.slice(0, 12000) : '',
    take2Transcript:
      typeof fields.take2Transcript === 'string' ? fields.take2Transcript.slice(0, 12000) : '',
    selfReflection:
      typeof fields.selfReflection === 'string' ? fields.selfReflection.slice(0, 4000) : '',
    captureMode: VALID_CAPTURE_MODES.has(fields.captureMode) ? fields.captureMode : 'manual',
  }
}

function resolveStageList(entry, stagesMeta) {
  const stagesObj = entry?.stages && typeof entry.stages === 'object' ? entry.stages : {}
  const baseMeta =
    Array.isArray(stagesMeta) && stagesMeta.length > 0 ? stagesMeta : DEFAULT_STAGE_LABELS
  const ordered = []
  const seen = new Set()

  for (const meta of baseMeta) {
    if (!meta || !meta.id) continue
    seen.add(meta.id)
    const record = stagesObj[meta.id]
    if (record && (record.content?.trim() || record.notes?.trim())) {
      ordered.push({
        id: meta.id,
        title: meta.title || meta.label || meta.id,
        record,
      })
    }
  }

  for (const [key, record] of Object.entries(stagesObj)) {
    if (seen.has(key)) continue
    if (record && (record.content?.trim() || record.notes?.trim())) {
      const fallbackTitle = key
        .split(/[_-]+/)
        .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
        .join(' ')
      ordered.push({ id: key, title: fallbackTitle || key, record })
    }
  }

  return ordered
}

function formatDateReadable(iso) {
  if (!iso || typeof iso !== 'string') return ''
  return iso.slice(0, 10)
}

export function formatIdeaAsMarkdown(entry, stagesMeta = []) {
  if (!entry || typeof entry !== 'object') return ''
  const lines = []
  const title = entry.title?.trim() || 'Untitled idea'
  lines.push(`# ${title}`)
  lines.push('')

  const metaBits = []
  if (entry.createdAt) metaBits.push(`Created: ${formatDateReadable(entry.createdAt)}`)
  if (entry.updatedAt) metaBits.push(`Updated: ${formatDateReadable(entry.updatedAt)}`)
  if (entry.seedId) metaBits.push(`Seed: ${entry.seedId}`)
  if (metaBits.length > 0) {
    lines.push(`*${metaBits.join(' | ')}*`)
    lines.push('')
  }

  const populatedStages = resolveStageList(entry, stagesMeta)
  if (populatedStages.length === 0) {
    lines.push('_No development stages recorded yet._')
    lines.push('')
  } else {
    populatedStages.forEach((item, idx) => {
      const statusSuffix = item.record.status ? ` (${item.record.status})` : ''
      lines.push(`## ${idx + 1}. ${item.title}${statusSuffix}`)
      lines.push('')
      if (item.record.content?.trim()) {
        lines.push(item.record.content.trim())
        lines.push('')
      }
      if (item.record.notes?.trim()) {
        lines.push(`> Margin note: ${item.record.notes.trim()}`)
        lines.push('')
      }
    })
  }

  const meta = entry.reasoningMeta || {}
  const hasLayers = Array.isArray(meta.disagreementLayers) && meta.disagreementLayers.length > 0
  const hasTests = Array.isArray(meta.galefTestsRun) && meta.galefTestsRun.length > 0
  const hasConfidence = typeof meta.confidenceNote === 'string' && meta.confidenceNote.trim().length > 0
  const linkedCount = Array.isArray(entry.linkedSpokenSessionIds)
    ? entry.linkedSpokenSessionIds.length
    : 0

  if (hasLayers || hasTests || hasConfidence || linkedCount > 0) {
    lines.push('---')
    lines.push('')
    lines.push('## Reasoning & Practice Audit')
    lines.push('')
    if (hasLayers) {
      lines.push(`- **Disagreement layers checked:** ${meta.disagreementLayers.join(', ')}`)
    }
    if (hasTests) {
      lines.push(`- **Scout mindset tests run:** ${meta.galefTestsRun.join(', ')}`)
    }
    if (hasConfidence) {
      lines.push(`- **Confidence & scope note:** ${meta.confidenceNote.trim()}`)
    }
    if (linkedCount > 0) {
      lines.push(`- **Linked spoken studio sessions:** ${linkedCount}`)
    }
    lines.push('')
  }

  lines.push('---')
  lines.push('Exported from Artico Ideas & Expression (local device workbook).')
  return lines.join('\n')
}

export function formatIdeaAsPlainText(entry, stagesMeta = []) {
  if (!entry || typeof entry !== 'object') return ''
  const lines = []
  const title = entry.title?.trim() || 'Untitled idea'
  lines.push(title)
  lines.push('='.repeat(Math.min(72, Math.max(12, title.length))))

  const metaBits = []
  if (entry.createdAt) metaBits.push(`Created: ${formatDateReadable(entry.createdAt)}`)
  if (entry.updatedAt) metaBits.push(`Updated: ${formatDateReadable(entry.updatedAt)}`)
  if (entry.seedId) metaBits.push(`Seed: ${entry.seedId}`)
  if (metaBits.length > 0) {
    lines.push(metaBits.join(' | '))
  }
  lines.push('')

  const populatedStages = resolveStageList(entry, stagesMeta)
  if (populatedStages.length === 0) {
    lines.push('No development stages recorded yet.')
    lines.push('')
  } else {
    populatedStages.forEach((item, idx) => {
      const heading = `${idx + 1}. ${item.title}${item.record.status ? ` [${item.record.status}]` : ''}`
      lines.push(heading)
      lines.push('-'.repeat(Math.min(72, heading.length)))
      if (item.record.content?.trim()) {
        lines.push(item.record.content.trim())
      }
      if (item.record.notes?.trim()) {
        lines.push(`Note: ${item.record.notes.trim()}`)
      }
      lines.push('')
    })
  }

  const meta = entry.reasoningMeta || {}
  const hasLayers = Array.isArray(meta.disagreementLayers) && meta.disagreementLayers.length > 0
  const hasTests = Array.isArray(meta.galefTestsRun) && meta.galefTestsRun.length > 0
  const hasConfidence = typeof meta.confidenceNote === 'string' && meta.confidenceNote.trim().length > 0
  const linkedCount = Array.isArray(entry.linkedSpokenSessionIds)
    ? entry.linkedSpokenSessionIds.length
    : 0

  if (hasLayers || hasTests || hasConfidence || linkedCount > 0) {
    lines.push('Reasoning & Practice Audit')
    lines.push('--------------------------')
    if (hasLayers) {
      lines.push(`Disagreement layers checked: ${meta.disagreementLayers.join(', ')}`)
    }
    if (hasTests) {
      lines.push(`Scout mindset tests run: ${meta.galefTestsRun.join(', ')}`)
    }
    if (hasConfidence) {
      lines.push(`Confidence & scope note: ${meta.confidenceNote.trim()}`)
    }
    if (linkedCount > 0) {
      lines.push(`Linked spoken studio sessions: ${linkedCount}`)
    }
    lines.push('')
  }

  lines.push('Exported from Artico Ideas & Expression (local device workbook).')
  return lines.join('\n')
}

export function downloadTextFile(filename, content, mime = 'text/markdown;charset=utf-8') {
  if (typeof document === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
    return false
  }
  const safeName =
    typeof filename === 'string' && filename.trim()
      ? filename.trim().replace(/[\\/:*?"<>|]+/g, '-')
      : 'artico-idea.md'
  const blob = new Blob([typeof content === 'string' ? content : String(content ?? '')], {
    type: mime,
  })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = safeName
  anchor.rel = 'noopener noreferrer'
  anchor.style.display = 'none'
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}
