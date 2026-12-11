/**
 * Unified Persistent Storage for Artico IELTS v2.
 *
 * Persists:
 * - Global Academic / General Training track selection
 * - Personal Target & Study Plan
 * - Completed Study lessons
 * - Practice Drill attempts (active & completed, resumable, with highlights & notes)
 * - Guided Test attempts (checkpoints & trap autopsies)
 * - Full CD-IELTS Mock Simulator attempts & post-exam diagnostic reports
 *   (survives page reload AND clicking remedial Study links!)
 */

export const IELTS_V2_STORAGE_KEY = 'artico.ielts.course.v2'

export function emptyIeltsStore() {
  return {
    version: 2,
    track: 'academic',
    plan: {
      targetBand: '7.5',
      examDate: '',
      weeklyHours: '8',
      focusSkill: 'writing',
      note: '',
    },
    completedLessons: {},
    practiceAttempts: [],
    guidedAttempts: {},
    mockAttempts: [],
  }
}

function safeStr(val, max = 40000) {
  return typeof val === 'string' ? val.slice(0, max) : ''
}

function safeStrMap(obj, maxVal = 40000) {
  if (!obj || typeof obj !== 'object') return {}
  return Object.fromEntries(
    Object.entries(obj)
      .filter(([k, v]) => /^[a-zA-Z0-9_-]{1,120}$/.test(k) && typeof v === 'string')
      .map(([k, v]) => [k, v.slice(0, maxVal)])
  )
}

function safeHighlights(list) {
  if (!Array.isArray(list)) return []
  return list
    .filter((h) => h && typeof h.id === 'string' && typeof h.passageId === 'string' && typeof h.text === 'string')
    .slice(0, 120)
    .map((h) => ({
      id: safeStr(h.id, 60),
      passageId: safeStr(h.passageId, 80),
      paragraphId: safeStr(h.paragraphId, 40),
      text: safeStr(h.text, 400),
      note: safeStr(h.note, 600),
    }))
}

export function sanitiseIeltsV2(raw) {
  if (!raw || raw.version !== 2) return emptyIeltsStore()
  const base = emptyIeltsStore()
  return {
    version: 2,
    track: raw.track === 'gt' ? 'gt' : 'academic',
    plan: {
      targetBand: safeStr(raw.plan?.targetBand || base.plan.targetBand, 10),
      examDate: safeStr(raw.plan?.examDate || '', 30),
      weeklyHours: safeStr(raw.plan?.weeklyHours || base.plan.weeklyHours, 10),
      focusSkill: ['listening', 'reading', 'writing', 'speaking'].includes(raw.plan?.focusSkill)
        ? raw.plan.focusSkill
        : 'writing',
      note: safeStr(raw.plan?.note || '', 4000),
    },
    completedLessons: Object.fromEntries(
      Object.entries(raw.completedLessons && typeof raw.completedLessons === 'object' ? raw.completedLessons : {})
        .filter(([k, v]) => /^[a-zA-Z0-9_-]{1,80}$/.test(k) && Number.isFinite(v))
    ),
    practiceAttempts: (Array.isArray(raw.practiceAttempts) ? raw.practiceAttempts : [])
      .filter((a) => a && typeof a.id === 'string' && typeof a.taskId === 'string' && Number.isFinite(a.startedAt))
      .slice(-60)
      .map((a) => ({
        id: safeStr(a.id, 80),
        taskId: safeStr(a.taskId, 80),
        skill: safeStr(a.skill, 20),
        title: safeStr(a.title, 160),
        track: a.track === 'gt' ? 'gt' : a.track === 'academic' ? 'academic' : 'shared',
        timed: Boolean(a.timed),
        status: a.status === 'completed' ? 'completed' : 'active',
        startedAt: a.startedAt,
        completedAt: Number.isFinite(a.completedAt) ? a.completedAt : null,
        durationSec: Number.isFinite(a.durationSec) ? Math.max(0, a.durationSec) : 0,
        deadline: Number.isFinite(a.deadline) ? a.deadline : null,
        pausedAt: Number.isFinite(a.pausedAt) ? a.pausedAt : null,
        pausedTotal: Number.isFinite(a.pausedTotal) ? Math.max(0, a.pausedTotal) : 0,
        answers: safeStrMap(a.answers),
        flags: Array.isArray(a.flags) ? a.flags.filter((f) => typeof f === 'string').slice(0, 60) : [],
        highlights: safeHighlights(a.highlights),
        reflection: safeStr(a.reflection, 4000),
        scoreSummary: a.scoreSummary && typeof a.scoreSummary === 'object' ? a.scoreSummary : null,
      })),
    guidedAttempts: Object.fromEntries(
      Object.entries(raw.guidedAttempts && typeof raw.guidedAttempts === 'object' ? raw.guidedAttempts : {})
        .filter(([k, v]) => /^[a-zA-Z0-9_-]{1,80}$/.test(k) && v && typeof v === 'object')
        .map(([k, v]) => [
          k,
          {
            answers: safeStrMap(v.answers),
            checked: Object.fromEntries(
              Object.entries(v.checked && typeof v.checked === 'object' ? v.checked : {})
                .filter(([ck, cv]) => typeof ck === 'string' && cv === true)
            ),
            updatedAt: Number.isFinite(v.updatedAt) ? v.updatedAt : Date.now(),
          },
        ])
    ),
    mockAttempts: (Array.isArray(raw.mockAttempts) ? raw.mockAttempts : [])
      .filter((m) => m && typeof m.id === 'string' && typeof m.formId === 'string' && Number.isFinite(m.startedAt))
      .slice(-24)
      .map((m) => ({
        id: safeStr(m.id, 80),
        formId: safeStr(m.formId, 60),
        formTitle: safeStr(m.formTitle, 140),
        track: m.track === 'gt' ? 'gt' : 'academic',
        sitting: safeStr(m.sitting, 30), // 'full' | 'listening' | 'reading' | 'writing' | 'speaking'
        status: m.status === 'completed' ? 'completed' : 'active',
        stage: safeStr(m.stage, 30), // 'listening' | 'reading' | 'writing' | 'speaking' | 'report'
        startedAt: m.startedAt,
        completedAt: Number.isFinite(m.completedAt) ? m.completedAt : null,
        stageDeadline: Number.isFinite(m.stageDeadline) ? m.stageDeadline : null,
        listeningAnswers: safeStrMap(m.listeningAnswers, 200),
        readingAnswers: safeStrMap(m.readingAnswers, 200),
        writingAnswers: safeStrMap(m.writingAnswers, 25000),
        speakingNotes: safeStrMap(m.speakingNotes, 4000),
        speakingAudit: m.speakingAudit && typeof m.speakingAudit === 'object' ? m.speakingAudit : {},
        flags: Array.isArray(m.flags) ? m.flags.filter((f) => typeof f === 'string').slice(0, 100) : [],
        highlights: safeHighlights(m.highlights),
        listeningPlayedParts: Array.isArray(m.listeningPlayedParts)
          ? m.listeningPlayedParts.filter((p) => typeof p === 'string').slice(0, 10)
          : [],
        report: m.report && typeof m.report === 'object' ? m.report : null,
      })),
  }
}

export function loadIeltsV2(storage) {
  try {
    const raw = storage?.getItem?.(IELTS_V2_STORAGE_KEY)
    if (!raw) return emptyIeltsStore()
    return sanitiseIeltsV2(JSON.parse(raw))
  } catch {
    return emptyIeltsStore()
  }
}

export function saveIeltsV2(storage, state) {
  try {
    storage?.setItem?.(IELTS_V2_STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function makeId(prefix = 'run') {
  const rand = Math.random().toString(36).slice(2, 8)
  return `${prefix}-${Date.now().toString(36)}-${rand}`
}

export function computeClockSeconds(attempt, now = Date.now()) {
  const current = attempt.status === 'completed'
    ? (attempt.completedAt ?? now)
    : (attempt.pausedAt ?? now)
  if (attempt.deadline !== null) {
    return Math.max(0, Math.ceil((attempt.deadline - current) / 1000))
  }
  return Math.max(0, Math.floor((current - attempt.startedAt - (attempt.pausedTotal || 0)) / 1000))
}
