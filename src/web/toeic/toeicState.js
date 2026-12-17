// Isolated localStorage state, spaced-review schedule, mistake notebook,
// provisional skill consistency tracker, parent-form exposure ledger,
// and resilient mock-exam recovery for Artico TOEIC L&R.
// Retires unvalidated scaled-score predictions in favor of honest raw counts.

import { getActiveToeicAccountId } from './entitlement.js'

export const TOEIC_STORAGE_KEY = 'artico.toeic.workbook.v1'
export const SPACED_INTERVAL_DAYS = [1, 3, 7, 14]
const DAY_MS = 24 * 60 * 60 * 1000

export function storageKeyForAccount(accountId = getActiveToeicAccountId()) {
  if (!accountId || accountId === 'entitled') return TOEIC_STORAGE_KEY
  return `${TOEIC_STORAGE_KEY}:${accountId}`
}

export function emptyToeicState() {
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

export function sanitiseToeicState(raw) {
  const base = emptyToeicState()
  if (!raw || typeof raw !== 'object') return base

  const completedLessons = Array.isArray(raw.completedLessons)
    ? Array.from(new Set(raw.completedLessons.filter((id) => typeof id === 'string' && id.length <= 64)))
    : []

  const bookmarks = Array.isArray(raw.bookmarks)
    ? Array.from(new Set(raw.bookmarks.filter((id) => typeof id === 'string' && id.length <= 64)))
    : []

  const practiceHistory = {}
  if (raw.practiceHistory && typeof raw.practiceHistory === 'object') {
    for (const [taskId, rec] of Object.entries(raw.practiceHistory)) {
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

  const diagnostic = { ...base.diagnostic }
  if (raw.diagnostic && typeof raw.diagnostic === 'object') {
    diagnostic.completed = Boolean(raw.diagnostic.completed)
    diagnostic.skipped = Boolean(raw.diagnostic.skipped)
    diagnostic.completedAt = typeof raw.diagnostic.completedAt === 'string' ? raw.diagnostic.completedAt : null
    diagnostic.rawL = Math.max(0, Number(raw.diagnostic.rawL) || 0)
    diagnostic.totalL = Math.max(0, Number(raw.diagnostic.totalL) || 0)
    diagnostic.rawR = Math.max(0, Number(raw.diagnostic.rawR) || 0)
    diagnostic.totalR = Math.max(0, Number(raw.diagnostic.totalR) || 0)
    diagnostic.partStats = raw.diagnostic.partStats && typeof raw.diagnostic.partStats === 'object' ? raw.diagnostic.partStats : {}
    diagnostic.recommendedPart = Number.isInteger(raw.diagnostic.recommendedPart) ? raw.diagnostic.recommendedPart : null
    diagnostic.recommendedLessonId = typeof raw.diagnostic.recommendedLessonId === 'string' ? raw.diagnostic.recommendedLessonId : null
  }

  const mistakes = {}
  if (raw.mistakes && typeof raw.mistakes === 'object') {
    for (const [itemId, rec] of Object.entries(raw.mistakes)) {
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

  const skillHistory = {}
  if (raw.skillHistory && typeof raw.skillHistory === 'object') {
    for (const [skillKey, rec] of Object.entries(raw.skillHistory)) {
      if (typeof skillKey !== 'string' || !rec || !Array.isArray(rec.recent)) continue
      skillHistory[skillKey] = {
        recent: rec.recent
          .filter((entry) => entry && typeof entry === 'object')
          .slice(-20)
          .map((entry) => ({
            ok: Boolean(entry.ok),
            sessionId: typeof entry.sessionId === 'string' ? entry.sessionId : 'session',
            at: typeof entry.at === 'string' ? entry.at : new Date().toISOString(),
          })),
      }
    }
  }

  const exposedForms = {}
  if (raw.exposedForms && typeof raw.exposedForms === 'object') {
    for (const [formId, rec] of Object.entries(raw.exposedForms)) {
      if (typeof formId !== 'string' || !rec || typeof rec !== 'object') continue
      exposedForms[formId] = {
        exposedAt: typeof rec.exposedAt === 'string' ? rec.exposedAt : new Date().toISOString(),
        via: typeof rec.via === 'string' ? rec.via : 'full',
      }
    }
  }

  // Safely migrate v1 mockAttempts without losing prior raw scores, stripping legacy scaled bands.
  const mockAttempts = Array.isArray(raw.mockAttempts)
    ? raw.mockAttempts
        .filter((item) => item && typeof item === 'object' && typeof item.formId === 'string')
        .slice(0, 200)
        .map((item) => ({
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

  let activeMock = null
  if (raw.activeMock && typeof raw.activeMock === 'object' && typeof raw.activeMock.formId === 'string') {
    activeMock = {
      id: typeof raw.activeMock.id === 'string' ? raw.activeMock.id : `active-${raw.activeMock.formId}`,
      formId: raw.activeMock.formId,
      launcherId: typeof raw.activeMock.launcherId === 'string' ? raw.activeMock.launcherId : raw.activeMock.formId,
      mode: raw.activeMock.mode === 'listening' || raw.activeMock.mode === 'reading' ? raw.activeMock.mode : 'full',
      stage: typeof raw.activeMock.stage === 'string' ? raw.activeMock.stage : 'listening',
      stepIdx: Math.max(0, Number(raw.activeMock.stepIdx) || 0),
      answers: raw.activeMock.answers && typeof raw.activeMock.answers === 'object' ? raw.activeMock.answers : {},
      listeningElapsed: Math.max(0, Number(raw.activeMock.listeningElapsed) || 0),
      readingDeadlineMs: typeof raw.activeMock.readingDeadlineMs === 'number' ? raw.activeMock.readingDeadlineMs : null,
      readingPartSeconds: raw.activeMock.readingPartSeconds && typeof raw.activeMock.readingPartSeconds === 'object'
        ? raw.activeMock.readingPartSeconds
        : { 5: 0, 6: 0, 7: 0 },
      interruptions: Array.isArray(raw.activeMock.interruptions) ? raw.activeMock.interruptions : [],
      updatedAt: typeof raw.activeMock.updatedAt === 'string' ? raw.activeMock.updatedAt : new Date().toISOString(),
    }
  }

  const lastVisited = raw.lastVisited && typeof raw.lastVisited === 'object'
    ? {
        area: typeof raw.lastVisited.area === 'string' ? raw.lastVisited.area : 'home',
        part: Number.isInteger(raw.lastVisited.part) ? raw.lastVisited.part : null,
        mode: raw.lastVisited.mode === 'practice' ? 'practice' : 'study',
        lessonId: typeof raw.lastVisited.lessonId === 'string' ? raw.lastVisited.lessonId : null,
        taskId: typeof raw.lastVisited.taskId === 'string' ? raw.lastVisited.taskId : null,
        at: typeof raw.lastVisited.at === 'string' ? raw.lastVisited.at : null,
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

export function loadToeicState(accountId = getActiveToeicAccountId()) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return emptyToeicState()
    const key = storageKeyForAccount(accountId)
    const text = window.localStorage.getItem(key)
    if (!text) return emptyToeicState()
    return sanitiseToeicState(JSON.parse(text))
  } catch {
    return emptyToeicState()
  }
}

export function saveToeicState(state, accountId = getActiveToeicAccountId()) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return
    const key = storageKeyForAccount(accountId)
    window.localStorage.setItem(key, JSON.stringify(sanitiseToeicState(state)))
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function toggleLessonComplete(state, lessonId) {
  const exists = state.completedLessons.includes(lessonId)
  const next = exists
    ? state.completedLessons.filter((id) => id !== lessonId)
    : [...state.completedLessons, lessonId]
  return { ...state, completedLessons: next }
}

export function toggleBookmark(state, id) {
  const exists = state.bookmarks.includes(id)
  const next = exists ? state.bookmarks.filter((item) => item !== id) : [...state.bookmarks, id]
  return { ...state, bookmarks: next }
}

export function recordLastVisited(state, visit) {
  return {
    ...state,
    lastVisited: {
      area: visit.area || 'home',
      part: Number.isInteger(visit.part) ? visit.part : null,
      mode: visit.mode === 'practice' ? 'practice' : 'study',
      lessonId: visit.lessonId || null,
      taskId: visit.taskId || null,
      at: new Date().toISOString(),
    },
  }
}

export function recordItemOutcomes(state, outcomes = [], nowMs = Date.now()) {
  if (!Array.isArray(outcomes) || outcomes.length === 0) return state
  const nowIso = new Date(nowMs).toISOString()
  const sessionDay = nowIso.slice(0, 10)
  const sessionId = `${sessionDay}-${Math.floor(nowMs / (30 * 60 * 1000))}`
  const mistakes = { ...state.mistakes }
  const skillHistory = { ...state.skillHistory }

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

export function getDueMistakes(state, nowMs = Date.now()) {
  return Object.values(state.mistakes || {})
    .filter((item) => !item.retired && Date.parse(item.nextDueAt || 0) <= nowMs)
    .sort((a, b) => Date.parse(a.nextDueAt) - Date.parse(b.nextDueAt))
}

export function getAllActiveMistakes(state) {
  return Object.values(state.mistakes || {})
    .filter((item) => !item.retired)
    .sort((a, b) => Date.parse(a.nextDueAt) - Date.parse(b.nextDueAt))
}

// Provisional consistency indicator: >= 8/10 across at least 2 separate sessions.
// Strictly an internal practice consistency signal, never an official score claim.
export function getSkillConsistency(state, skillKey) {
  const recent = (state.skillHistory?.[skillKey]?.recent || []).slice(-10)
  const total = recent.length
  const correct = recent.filter((r) => r.ok).length
  const sessions = new Set(recent.map((r) => r.sessionId)).size
  const consistent = total >= 10 && correct >= 8 && sessions >= 2
  return { correct, total, sessions, consistent }
}

export function recordPracticeResult(state, { taskId, correct, total, seconds, mode, outcomes = [] }, nowMs = Date.now()) {
  const prev = state.practiceHistory[taskId]
  const bestCorrect = prev ? Math.max(prev.bestCorrect, correct) : correct
  const bestSeconds =
    prev?.bestSeconds != null && seconds != null
      ? Math.min(prev.bestSeconds, seconds)
      : seconds ?? prev?.bestSeconds ?? null

  const withHistory = {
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

export function saveDiagnosticResult(state, payload, nowMs = Date.now()) {
  const withDiag = {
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

export function skipDiagnostic(state) {
  return {
    ...state,
    diagnostic: {
      ...state.diagnostic,
      skipped: true,
    },
  }
}

export function markFormExposed(state, parentFormId, via = 'full', nowMs = Date.now()) {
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

export function saveActiveMockCheckpoint(state, checkpoint) {
  const parentFormId = checkpoint?.formId ? checkpoint.formId.replace(/-(listening|reading)$/, '') : null
  const next = parentFormId ? markFormExposed(state, parentFormId, checkpoint.mode || 'full') : state
  return {
    ...next,
    activeMock: checkpoint ? { ...checkpoint, updatedAt: new Date().toISOString() } : null,
  }
}

export function clearActiveMockCheckpoint(state) {
  return { ...state, activeMock: null }
}

export function saveMockCompletion(state, report, outcomes = [], nowMs = Date.now()) {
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

  const entry = {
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

export function formatMmSs(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
