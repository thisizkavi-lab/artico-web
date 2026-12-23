// Isolated localStorage state, spaced-review schedule, mistake notebook,
// provisional skill consistency tracker, parent-form exposure ledger,
// and resilient mock-exam recovery for Artico TOEIC L&R.
// Retires unvalidated scaled-score predictions in favor of honest raw counts.

import type {
  ActiveMockCheckpoint,
  DiagnosticState,
  ExposedFormRecord,
  ItemOutcome,
  LastVisitedRecord,
  MistakeRecord,
  MockAttemptReport,
  PartStat,
  PracticeHistoryRecord,
  PracticeRecordPayload,
  ReviewSnapshot,
  SkillHistoryRecord,
  ToeicMockMode,
  ToeicState,
} from './types/toeic.ts'

export const TOEIC_STORAGE_KEY = 'artico.toeic.workbook.v1'
export const SPACED_INTERVAL_DAYS = [1, 3, 7, 14] as const
const DAY_MS = 24 * 60 * 60 * 1000

export interface ToeicDiagnosticInput {
  readonly rawL?: number
  readonly totalL?: number
  readonly rawR?: number
  readonly totalR?: number
  readonly partStats?: Readonly<Record<string, PartStat>>
  readonly recommendedPart?: number | null
  readonly recommendedLessonId?: string | null
  readonly outcomes?: readonly ItemOutcome[]
}

export interface ToeicMockReportInput {
  readonly id?: string
  readonly formId: string
  readonly parentFormId?: string
  readonly formTitle?: string
  readonly jaFormTitle?: string
  readonly mode?: ToeicMockMode | string
  readonly completedAt?: string
  readonly rawL?: number
  readonly totalL?: number
  readonly rawR?: number
  readonly totalR?: number
  readonly omissionsL?: number
  readonly omissionsR?: number
  readonly partStats?: Readonly<Record<string, PartStat>>
  readonly listeningElapsed?: number
  readonly readingUsed?: number
  readonly readingPartSeconds?: Readonly<Record<string, number>>
  readonly attemptType?: string
  readonly interruptions?: readonly { readonly at: string; readonly reason: string; readonly stepIdx: number }[]
  readonly topRemedials?: readonly string[]
  readonly recommendedPart?: number
}

export function emptyToeicState(): ToeicState {
  return {
    version: 2,
    completedLessons: [],
    bookmarks: [],
    practiceHistory: {},
    diagnostic: {
      completed: false,
      skipped: false,
      completedAt: null,
      rawL: 0,
      totalL: 0,
      rawR: 0,
      totalR: 0,
      partStats: {},
      recommendedPart: null,
      recommendedLessonId: null,
    },
    mistakes: {},
    skillHistory: {},
    exposedForms: {},
    mockAttempts: [],
    activeMock: null,
    lastVisited: null,
  }
}

export function sanitiseToeicState(raw: unknown): ToeicState {
  const base = emptyToeicState()
  if (!raw || typeof raw !== 'object') return base
  const obj = raw as Record<string, any>

  const completedLessons: string[] = Array.isArray(obj.completedLessons)
    ? Array.from(new Set(obj.completedLessons.filter((id: unknown): id is string => typeof id === 'string' && id.length <= 64)))
    : []

  const bookmarks: string[] = Array.isArray(obj.bookmarks)
    ? Array.from(new Set(obj.bookmarks.filter((id: unknown): id is string => typeof id === 'string' && id.length <= 64)))
    : []

  const practiceHistory: Record<string, PracticeHistoryRecord> = {}
  if (obj.practiceHistory && typeof obj.practiceHistory === 'object') {
    for (const [taskId, rec] of Object.entries(obj.practiceHistory as Record<string, any>)) {
      if (typeof taskId !== 'string' || !rec || typeof rec !== 'object') continue
      practiceHistory[taskId] = {
        attempts: Math.max(0, Number(rec.attempts) || 0),
        bestCorrect: Math.max(0, Number(rec.bestCorrect) || 0),
        lastCorrect: Math.max(0, Number(rec.lastCorrect) || 0),
        total: Math.max(0, Number(rec.total) || 0),
        bestSeconds: rec.bestSeconds == null ? null : Math.max(0, Number(rec.bestSeconds) || 0),
        lastMode: rec.lastMode === 'timed' ? 'timed' : 'untimed',
        lastAt: typeof rec.lastAt === 'string' ? rec.lastAt : null,
      }
    }
  }

  let diagnostic: DiagnosticState = base.diagnostic
  if (obj.diagnostic && typeof obj.diagnostic === 'object') {
    const diag = obj.diagnostic as Record<string, any>
    diagnostic = {
      completed: Boolean(diag.completed),
      skipped: Boolean(diag.skipped),
      completedAt: typeof diag.completedAt === 'string' ? diag.completedAt : null,
      rawL: Math.max(0, Number(diag.rawL) || 0),
      totalL: Math.max(0, Number(diag.totalL) || 0),
      rawR: Math.max(0, Number(diag.rawR) || 0),
      totalR: Math.max(0, Number(diag.totalR) || 0),
      partStats: diag.partStats && typeof diag.partStats === 'object' ? diag.partStats : {},
      recommendedPart: Number.isInteger(diag.recommendedPart) ? diag.recommendedPart : null,
      recommendedLessonId: typeof diag.recommendedLessonId === 'string' ? diag.recommendedLessonId : null,
    }
  }

  const mistakes: Record<string, MistakeRecord> = {}
  if (obj.mistakes && typeof obj.mistakes === 'object') {
    for (const [itemId, rec] of Object.entries(obj.mistakes as Record<string, any>)) {
      if (typeof itemId !== 'string' || !rec || typeof rec !== 'object') continue
      mistakes[itemId] = {
        itemId,
        sourceKind: typeof rec.sourceKind === 'string' ? rec.sourceKind : 'practice',
        sourceId: typeof rec.sourceId === 'string' ? rec.sourceId : '',
        part: Number(rec.part) || 1,
        section: rec.section === 'reading' ? 'reading' : 'listening',
        skill: typeof rec.skill === 'string' ? rec.skill : '',
        promptPreview: typeof rec.promptPreview === 'string' ? rec.promptPreview.slice(0, 220) : '',
        userChoice: typeof rec.userChoice === 'string' ? rec.userChoice : '',
        correctKey: typeof rec.correctKey === 'string' ? rec.correctKey : '',
        remedialLessonId: typeof rec.remedialLessonId === 'string' ? rec.remedialLessonId : null,
        snapshot: rec.snapshot && typeof rec.snapshot === 'object' ? (rec.snapshot as ReviewSnapshot) : null,
        missedCount: Math.max(1, Number(rec.missedCount) || 1),
        consecutiveCorrect: Math.max(0, Number(rec.consecutiveCorrect) || 0),
        intervalDays: Math.max(1, Number(rec.intervalDays) || 1),
        nextDueAt: typeof rec.nextDueAt === 'string' ? rec.nextDueAt : new Date().toISOString(),
        lastSeenAt: typeof rec.lastSeenAt === 'string' ? rec.lastSeenAt : new Date().toISOString(),
        sessionsCorrect: Array.isArray(rec.sessionsCorrect) ? rec.sessionsCorrect.slice(-10) : [],
        retired: Boolean(rec.retired),
      }
    }
  }

  const skillHistory: Record<string, SkillHistoryRecord> = {}
  if (obj.skillHistory && typeof obj.skillHistory === 'object') {
    for (const [skillKey, rec] of Object.entries(obj.skillHistory as Record<string, any>)) {
      if (typeof skillKey !== 'string' || !rec || !Array.isArray(rec.recent)) continue
      skillHistory[skillKey] = {
        recent: rec.recent
          .filter((entry: unknown): entry is Record<string, any> => Boolean(entry && typeof entry === 'object'))
          .slice(-20)
          .map((entry: Record<string, any>) => ({
            ok: Boolean(entry.ok),
            sessionId: typeof entry.sessionId === 'string' ? entry.sessionId : 'session',
            at: typeof entry.at === 'string' ? entry.at : new Date().toISOString(),
          })),
      }
    }
  }

  const exposedForms: Record<string, ExposedFormRecord> = {}
  if (obj.exposedForms && typeof obj.exposedForms === 'object') {
    for (const [formId, rec] of Object.entries(obj.exposedForms as Record<string, any>)) {
      if (typeof formId !== 'string' || !rec || typeof rec !== 'object') continue
      exposedForms[formId] = {
        exposedAt: typeof rec.exposedAt === 'string' ? rec.exposedAt : new Date().toISOString(),
        via: typeof rec.via === 'string' ? rec.via : 'full',
      }
    }
  }

  // Safely migrate v1 mockAttempts without losing prior raw scores, stripping legacy scaled bands.
  const mockAttempts: MockAttemptReport[] = Array.isArray(obj.mockAttempts)
    ? obj.mockAttempts
        .filter((item: unknown): item is Record<string, any> => Boolean(item && typeof item === 'object' && typeof (item as any).formId === 'string'))
        .slice(0, 200)
        .map((item: Record<string, any>) => ({
          id: typeof item.id === 'string' ? item.id : `${item.formId}-${Date.now()}`,
          formId: item.formId,
          parentFormId: typeof item.parentFormId === 'string' ? item.parentFormId : item.formId.replace(/-(listening|reading)$/, ''),
          formTitle: typeof item.formTitle === 'string' ? item.formTitle : item.formId,
          jaFormTitle: typeof item.jaFormTitle === 'string' ? item.jaFormTitle : item.formTitle || item.formId,
          mode: item.mode === 'listening' || item.mode === 'reading' ? item.mode : 'full',
          completedAt: typeof item.completedAt === 'string' ? item.completedAt : new Date().toISOString(),
          rawL: Math.max(0, Number(item.rawL) || 0),
          totalL: Math.max(0, Number(item.totalL) || 0),
          rawR: Math.max(0, Number(item.rawR) || 0),
          totalR: Math.max(0, Number(item.totalR) || 0),
          omissionsL: Math.max(0, Number(item.omissionsL) || 0),
          omissionsR: Math.max(0, Number(item.omissionsR) || 0),
          partStats: item.partStats && typeof item.partStats === 'object' ? item.partStats : {},
          listeningElapsed: Math.max(0, Number(item.listeningElapsed) || 0),
          readingUsed: Math.max(0, Number(item.readingUsed) || 0),
          readingPartSeconds: item.readingPartSeconds && typeof item.readingPartSeconds === 'object' ? item.readingPartSeconds : { 5: 0, 6: 0, 7: 0 },
          attemptType: typeof item.attemptType === 'string' ? item.attemptType : 'unseen',
          interruptions: Array.isArray(item.interruptions) ? item.interruptions : [],
          topRemedials: Array.isArray(item.topRemedials) ? item.topRemedials : [],
        }))
    : []

  let activeMock: ActiveMockCheckpoint | null = null
  if (obj.activeMock && typeof obj.activeMock === 'object' && typeof obj.activeMock.formId === 'string') {
    const am = obj.activeMock as Record<string, any>
    activeMock = {
      id: typeof am.id === 'string' ? am.id : `active-${am.formId}`,
      formId: am.formId,
      launcherId: typeof am.launcherId === 'string' ? am.launcherId : am.formId,
      mode: am.mode === 'listening' || am.mode === 'reading' ? am.mode : 'full',
      stage: typeof am.stage === 'string' ? am.stage : 'listening',
      stepIdx: Math.max(0, Number(am.stepIdx) || 0),
      answers: am.answers && typeof am.answers === 'object' ? am.answers : {},
      listeningElapsed: Math.max(0, Number(am.listeningElapsed) || 0),
      readingDeadlineMs: typeof am.readingDeadlineMs === 'number' ? am.readingDeadlineMs : null,
      readingPartSeconds: am.readingPartSeconds && typeof am.readingPartSeconds === 'object'
        ? am.readingPartSeconds
        : { 5: 0, 6: 0, 7: 0 },
      interruptions: Array.isArray(am.interruptions) ? am.interruptions : [],
      updatedAt: typeof am.updatedAt === 'string' ? am.updatedAt : new Date().toISOString(),
    }
  }

  const lastVisited: LastVisitedRecord | null = obj.lastVisited && typeof obj.lastVisited === 'object'
    ? {
        area: typeof obj.lastVisited.area === 'string' ? obj.lastVisited.area : 'home',
        part: Number.isInteger(obj.lastVisited.part) ? obj.lastVisited.part : null,
        mode: obj.lastVisited.mode === 'practice' ? 'practice' : 'study',
        lessonId: typeof obj.lastVisited.lessonId === 'string' ? obj.lastVisited.lessonId : null,
        taskId: typeof obj.lastVisited.taskId === 'string' ? obj.lastVisited.taskId : null,
        at: typeof obj.lastVisited.at === 'string' ? obj.lastVisited.at : null,
      }
    : null

  return {
    version: 2,
    completedLessons,
    bookmarks,
    practiceHistory,
    diagnostic,
    mistakes,
    skillHistory,
    exposedForms,
    mockAttempts,
    activeMock,
    lastVisited,
  }
}

export function loadToeicState(): ToeicState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return emptyToeicState()
    const key = TOEIC_STORAGE_KEY
    const text = window.localStorage.getItem(key)
    if (!text) return emptyToeicState()
    return sanitiseToeicState(JSON.parse(text))
  } catch {
    return emptyToeicState()
  }
}

export function saveToeicState(state: ToeicState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    const key = TOEIC_STORAGE_KEY
    window.localStorage.setItem(key, JSON.stringify(sanitiseToeicState(state)))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function toggleLessonComplete(state: ToeicState, lessonId: string): ToeicState {
  const exists = state.completedLessons.includes(lessonId)
  const next = exists
    ? state.completedLessons.filter((id) => id !== lessonId)
    : [...state.completedLessons, lessonId]
  return { ...state, completedLessons: next }
}

export function toggleBookmark(state: ToeicState, id: string): ToeicState {
  const exists = state.bookmarks.includes(id)
  const next = exists ? state.bookmarks.filter((item) => item !== id) : [...state.bookmarks, id]
  return { ...state, bookmarks: next }
}

export function recordLastVisited(
  state: ToeicState,
  visit: { area?: string; part?: number | null; mode?: string; lessonId?: string | null; taskId?: string | null },
): ToeicState {
  return {
    ...state,
    lastVisited: {
      area: visit.area || 'home',
      part: Number.isInteger(visit.part) ? (visit.part as number) : null,
      mode: visit.mode === 'practice' ? 'practice' : 'study',
      lessonId: visit.lessonId || null,
      taskId: visit.taskId || null,
      at: new Date().toISOString(),
    },
  }
}

export function recordItemOutcomes(
  state: ToeicState,
  outcomes: readonly ItemOutcome[] = [],
  nowMs: number = Date.now(),
): ToeicState {
  if (!Array.isArray(outcomes) || outcomes.length === 0) return state
  const nowIso = new Date(nowMs).toISOString()
  const sessionDay = nowIso.slice(0, 10)
  const sessionId = `${sessionDay}-${Math.floor(nowMs / (30 * 60 * 1000))}`
  const mistakes: Record<string, MistakeRecord> = { ...state.mistakes }
  const skillHistory: Record<string, SkillHistoryRecord> = { ...state.skillHistory }

  for (const outcome of outcomes) {
    const skillKey = outcome.skill || `part-${outcome.part || 1}`
    const prevSkill = skillHistory[skillKey]?.recent || []
    skillHistory[skillKey] = {
      recent: [...prevSkill, { ok: Boolean(outcome.ok), sessionId, at: nowIso }].slice(-20),
    }

    const itemId = outcome.itemId
    if (!itemId) continue
    const prevMistake = mistakes[itemId]

    if (!outcome.ok) {
      mistakes[itemId] = {
        itemId,
        sourceKind: outcome.sourceKind || prevMistake?.sourceKind || 'practice',
        sourceId: outcome.sourceId || prevMistake?.sourceId || '',
        part: Number(outcome.part) || prevMistake?.part || 1,
        section: outcome.section === 'reading' || Number(outcome.part) >= 5 ? 'reading' : 'listening',
        skill: skillKey,
        promptPreview: (outcome.promptPreview || prevMistake?.promptPreview || '').slice(0, 220),
        userChoice: outcome.userChoice || '',
        correctKey: outcome.correctKey || prevMistake?.correctKey || '',
        remedialLessonId: outcome.remedialLessonId || prevMistake?.remedialLessonId || null,
        snapshot: outcome.snapshot || prevMistake?.snapshot || null,
        missedCount: (prevMistake?.missedCount || 0) + 1,
        consecutiveCorrect: 0,
        intervalDays: SPACED_INTERVAL_DAYS[0],
        nextDueAt: new Date(nowMs + SPACED_INTERVAL_DAYS[0] * DAY_MS).toISOString(),
        lastSeenAt: nowIso,
        sessionsCorrect: prevMistake?.sessionsCorrect || [],
        retired: false,
      }
    } else if (prevMistake) {
      const nextStreak = prevMistake.consecutiveCorrect + 1
      const intervalIdx = Math.min(SPACED_INTERVAL_DAYS.length - 1, nextStreak)
      const nextDays = SPACED_INTERVAL_DAYS[intervalIdx]
      const sessions = prevMistake.sessionsCorrect.includes(sessionDay)
        ? prevMistake.sessionsCorrect
        : [...prevMistake.sessionsCorrect, sessionDay].slice(-10)
      mistakes[itemId] = {
        ...prevMistake,
        consecutiveCorrect: nextStreak,
        intervalDays: nextDays,
        nextDueAt: new Date(nowMs + nextDays * DAY_MS).toISOString(),
        lastSeenAt: nowIso,
        sessionsCorrect: sessions,
        retired: nextStreak >= SPACED_INTERVAL_DAYS.length && sessions.length >= 2,
      }
    }
  }

  return { ...state, mistakes, skillHistory }
}

export function getDueMistakes(state: ToeicState, nowMs: number = Date.now()): MistakeRecord[] {
  return Object.values(state.mistakes || {})
    .filter((item) => !item.retired && Date.parse(item.nextDueAt || '0') <= nowMs)
    .sort((a, b) => Date.parse(a.nextDueAt) - Date.parse(b.nextDueAt))
}

export function getAllActiveMistakes(state: ToeicState): MistakeRecord[] {
  return Object.values(state.mistakes || {})
    .filter((item) => !item.retired)
    .sort((a, b) => Date.parse(a.nextDueAt) - Date.parse(b.nextDueAt))
}

// Provisional consistency indicator: >= 8/10 across at least 2 separate sessions.
// Strictly an internal practice consistency signal, never an official score claim.
export function getSkillConsistency(
  state: ToeicState,
  skillKey: string,
): { correct: number; total: number; sessions: number; consistent: boolean } {
  const recent = (state.skillHistory?.[skillKey]?.recent || []).slice(-10)
  const total = recent.length
  const correct = recent.filter((r) => r.ok).length
  const sessions = new Set(recent.map((r) => r.sessionId)).size
  const consistent = total >= 10 && correct >= 8 && sessions >= 2
  return { correct, total, sessions, consistent }
}

export function recordPracticeResult(
  state: ToeicState,
  { taskId, correct, total, seconds, mode, outcomes = [] }: Omit<PracticeRecordPayload, 'seconds' | 'mode' | 'outcomes'> & {
    readonly seconds?: number | null
    readonly mode?: string
    readonly outcomes?: readonly ItemOutcome[]
  },
  nowMs: number = Date.now(),
): ToeicState {
  const prev = state.practiceHistory[taskId]
  const bestCorrect = prev ? Math.max(prev.bestCorrect, correct) : correct
  const bestSeconds =
    prev?.bestSeconds != null && seconds != null
      ? Math.min(prev.bestSeconds, seconds)
      : seconds ?? prev?.bestSeconds ?? null

  const withHistory: ToeicState = {
    ...state,
    practiceHistory: {
      ...state.practiceHistory,
      [taskId]: {
        attempts: (prev?.attempts || 0) + 1,
        bestCorrect,
        lastCorrect: correct,
        total,
        bestSeconds,
        lastMode: mode === 'timed' ? 'timed' : 'untimed',
        lastAt: new Date(nowMs).toISOString(),
      },
    },
  }
  return recordItemOutcomes(withHistory, outcomes, nowMs)
}

export function saveDiagnosticResult(
  state: ToeicState,
  payload: ToeicDiagnosticInput,
  nowMs: number = Date.now(),
): ToeicState {
  const withDiag: ToeicState = {
    ...state,
    diagnostic: {
      completed: true,
      skipped: false,
      completedAt: new Date(nowMs).toISOString(),
      rawL: payload.rawL || 0,
      totalL: payload.totalL || 12,
      rawR: payload.rawR || 0,
      totalR: payload.totalR || 18,
      partStats: payload.partStats || {},
      recommendedPart: payload.recommendedPart ?? null,
      recommendedLessonId: payload.recommendedLessonId ?? null,
    },
  }
  return recordItemOutcomes(withDiag, payload.outcomes || [], nowMs)
}

export function skipDiagnostic(state: ToeicState): ToeicState {
  return {
    ...state,
    diagnostic: {
      ...state.diagnostic,
      skipped: true,
    },
  }
}

export function markFormExposed(
  state: ToeicState,
  parentFormId: string,
  via: string = 'full',
  nowMs: number = Date.now(),
): ToeicState {
  if (!parentFormId || state.exposedForms[parentFormId]) return state
  return {
    ...state,
    exposedForms: {
      ...state.exposedForms,
      [parentFormId]: {
        exposedAt: new Date(nowMs).toISOString(),
        via,
      },
    },
  }
}

export function saveActiveMockCheckpoint(
  state: ToeicState,
  checkpoint: Omit<ActiveMockCheckpoint, 'updatedAt'> | null,
): ToeicState {
  const parentFormId = checkpoint?.formId ? checkpoint.formId.replace(/-(listening|reading)$/, '') : null
  const next = parentFormId ? markFormExposed(state, parentFormId, checkpoint?.mode || 'full') : state
  return {
    ...next,
    activeMock: checkpoint ? { ...checkpoint, updatedAt: new Date().toISOString() } : null,
  }
}

export function clearActiveMockCheckpoint(state: ToeicState): ToeicState {
  return { ...state, activeMock: null }
}

export function saveMockCompletion(
  state: ToeicState,
  report: ToeicMockReportInput,
  outcomes: readonly ItemOutcome[] = [],
  nowMs: number = Date.now(),
): ToeicState {
  const parentFormId = report.parentFormId || String(report.formId || '').replace(/-(listening|reading)$/, '')
  const priorSameForm = state.mockAttempts.filter((a) => a.parentFormId === parentFormId || a.formId === report.formId)
  let attemptType = report.attemptType
  if (!attemptType) {
    if (priorSameForm.some((a) => a.mode === report.mode)) attemptType = 'retake'
    else if (state.exposedForms[parentFormId] && report.mode === 'full' && state.exposedForms[parentFormId].via !== 'full') {
      attemptType = 'exposed-parent'
    } else if (priorSameForm.length > 0) {
      attemptType = 'exposed-parent'
    } else {
      attemptType = 'unseen'
    }
  }

  const entry: MockAttemptReport = {
    id: report.id || `${report.formId}-${report.mode || 'full'}-${nowMs}`,
    formId: report.formId,
    parentFormId,
    formTitle: report.formTitle || report.formId,
    jaFormTitle: report.jaFormTitle || report.formTitle || report.formId,
    mode: report.mode === 'listening' || report.mode === 'reading' ? report.mode : 'full',
    completedAt: report.completedAt || new Date(nowMs).toISOString(),
    rawL: Math.max(0, Number(report.rawL) || 0),
    totalL: Math.max(0, Number(report.totalL) || 0),
    rawR: Math.max(0, Number(report.rawR) || 0),
    totalR: Math.max(0, Number(report.totalR) || 0),
    omissionsL: Math.max(0, Number(report.omissionsL) || 0),
    omissionsR: Math.max(0, Number(report.omissionsR) || 0),
    partStats: report.partStats || {},
    listeningElapsed: Math.max(0, Number(report.listeningElapsed) || 0),
    readingUsed: Math.max(0, Number(report.readingUsed) || 0),
    readingPartSeconds: report.readingPartSeconds || { 5: 0, 6: 0, 7: 0 },
    attemptType,
    interruptions: Array.isArray(report.interruptions) ? report.interruptions : [],
    topRemedials: Array.isArray(report.topRemedials) ? report.topRemedials : [],
  }

  let next = markFormExposed(state, parentFormId, entry.mode, nowMs)
  next = {
    ...next,
    activeMock: null,
    mockAttempts: [entry, ...next.mockAttempts].slice(0, 200),
  }
  return recordItemOutcomes(next, outcomes, nowMs)
}

export function formatMmSs(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
