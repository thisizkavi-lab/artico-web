export const TOEIC_STORAGE_KEY = 'artico.toeic.workbook.v1'

export function emptyToeicState() {
  return {
    version: 1,
    completedLessons: [],
    practiceHistory: {},
    errorTags: {},
    mockAttempts: [],
    activeMock: null,
  }
}

export function sanitiseToeicState(raw) {
  const base = emptyToeicState()
  if (!raw || typeof raw !== 'object') return base
  if (Array.isArray(raw.completedLessons)) {
    base.completedLessons = Array.from(new Set(raw.completedLessons.filter((id) => typeof id === 'string' && id.length <= 64)))
  }
  if (raw.practiceHistory && typeof raw.practiceHistory === 'object' && !Array.isArray(raw.practiceHistory)) {
    for (const [taskId, entry] of Object.entries(raw.practiceHistory)) {
      if (typeof taskId !== 'string' || !entry || typeof entry !== 'object') continue
      base.practiceHistory[taskId] = {
        bestCorrect: Number(entry.bestCorrect) || 0,
        total: Number(entry.total) || 0,
        lastCorrect: Number(entry.lastCorrect) || 0,
        lastSeconds: Number(entry.lastSeconds) || 0,
        lastMode: entry.lastMode === 'timed' ? 'timed' : 'untimed',
        attempts: Number(entry.attempts) || 1,
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : '',
      }
    }
  }
  if (raw.errorTags && typeof raw.errorTags === 'object' && !Array.isArray(raw.errorTags)) {
    for (const [tag, count] of Object.entries(raw.errorTags)) {
      if (typeof tag === 'string' && Number.isFinite(Number(count)) && Number(count) > 0) {
        base.errorTags[tag] = Math.round(Number(count))
      }
    }
  }
  if (Array.isArray(raw.mockAttempts)) {
    base.mockAttempts = raw.mockAttempts
      .filter((item) => item && typeof item === 'object' && typeof item.id === 'string')
      .slice(0, 20)
  }
  if (raw.activeMock && typeof raw.activeMock === 'object' && typeof raw.activeMock.formId === 'string') {
    base.activeMock = raw.activeMock
  }
  return base
}

export function loadToeicState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return emptyToeicState()
    const raw = window.localStorage.getItem(TOEIC_STORAGE_KEY)
    if (!raw) return emptyToeicState()
    return sanitiseToeicState(JSON.parse(raw))
  } catch {
    return emptyToeicState()
  }
}

export function saveToeicState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false
    window.localStorage.setItem(TOEIC_STORAGE_KEY, JSON.stringify(sanitiseToeicState(state)))
    return true
  } catch {
    return false
  }
}

export function toggleLessonComplete(state, lessonId) {
  const exists = state.completedLessons.includes(lessonId)
  return {
    ...state,
    completedLessons: exists
      ? state.completedLessons.filter((id) => id !== lessonId)
      : [...state.completedLessons, lessonId],
  }
}

export function recordPracticeResult(state, { taskId, correct, total, seconds, mode, missedTags = [] }) {
  const prev = state.practiceHistory[taskId]
  const nextErrors = { ...state.errorTags }
  for (const tag of missedTags) {
    if (!tag) continue
    nextErrors[tag] = (nextErrors[tag] || 0) + 1
  }
  return {
    ...state,
    practiceHistory: {
      ...state.practiceHistory,
      [taskId]: {
        bestCorrect: Math.max(prev?.bestCorrect ?? 0, correct),
        total,
        lastCorrect: correct,
        lastSeconds: seconds,
        lastMode: mode === 'timed' ? 'timed' : 'untimed',
        attempts: (prev?.attempts ?? 0) + 1,
        updatedAt: new Date().toISOString(),
      },
    },
    errorTags: nextErrors,
  }
}

export function saveMockCompletion(state, report) {
  const filtered = state.mockAttempts.filter((item) => item.id !== report.id)
  return {
    ...state,
    activeMock: null,
    mockAttempts: [report, ...filtered].slice(0, 20),
  }
}

/**
 * Estimated scaled score band helper.
 * Official TOEIC scores are equated across test forms;
 * raw counts map to an estimated range alongside exact raw accuracy.
 */
export function indicativeSectionBand(correct, total, section = 'listening') {
  if (!total || total <= 0) return { low: 5, high: 5, cefr: 'Below A1' }
  const pct = Math.max(0, Math.min(1, correct / total))
  // Listening forms typically have slightly more generous top-end equating curves than Reading
  // in published official ETS/IIBC conversion tables (e.g. 94-96/100 L can equate to 495,
  // whereas Reading 495 typically requires 97-100/100).
  const curve = section === 'listening'
    ? [
        [0.00, 5, 15],
        [0.20, 45, 75],
        [0.35, 110, 150],
        [0.50, 195, 240],
        [0.60, 265, 310],
        [0.70, 325, 370],
        [0.80, 390, 430],
        [0.88, 435, 470],
        [0.94, 470, 495],
        [1.00, 490, 495],
      ]
    : [
        [0.00, 5, 15],
        [0.20, 35, 65],
        [0.35, 95, 135],
        [0.50, 175, 220],
        [0.60, 240, 285],
        [0.70, 305, 345],
        [0.80, 365, 405],
        [0.88, 415, 450],
        [0.95, 455, 485],
        [1.00, 485, 495],
      ]

  let low = 5
  let high = 15
  for (let i = 0; i < curve.length - 1; i += 1) {
    const [p0, l0, h0] = curve[i]
    const [p1, l1, h1] = curve[i + 1]
    if (pct >= p0 && pct <= p1) {
      const t = p1 === p0 ? 0 : (pct - p0) / (p1 - p0)
      low = Math.round((l0 + (l1 - l0) * t) / 5) * 5
      high = Math.round((h0 + (h1 - h0) * t) / 5) * 5
      break
    }
  }
  low = Math.max(5, Math.min(495, low))
  high = Math.max(low, Math.min(495, high))
  const mid = (low + high) / 2
  const cefr = section === 'listening'
    ? mid >= 490 ? 'C1' : mid >= 400 ? 'B2' : mid >= 275 ? 'B1' : mid >= 110 ? 'A2' : mid >= 60 ? 'A1' : 'Below A1'
    : mid >= 455 ? 'C1' : mid >= 385 ? 'B2' : mid >= 275 ? 'B1' : mid >= 115 ? 'A2' : mid >= 60 ? 'A1' : 'Below A1'
  return { low, high, cefr }
}

export function iibcLevelForScore(midScore) {
  if (midScore >= 860) return { level: 'A', label: 'Level A (860-990)', jaLabel: 'レベルA (860-990)' }
  if (midScore >= 730) return { level: 'B', label: 'Level B (730-855)', jaLabel: 'レベルB (730-855)' }
  if (midScore >= 470) return { level: 'C', label: 'Level C (470-725)', jaLabel: 'レベルC (470-725)' }
  if (midScore >= 220) return { level: 'D', label: 'Level D (220-465)', jaLabel: 'レベルD (220-465)' }
  return { level: 'E', label: 'Level E (10-215)', jaLabel: 'レベルE (10-215)' }
}

export function formatMmSs(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds) || 0))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}
