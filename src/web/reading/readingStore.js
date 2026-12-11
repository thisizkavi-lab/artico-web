/**
 * Reading & Understanding local state store.
 * Preserves saved words cleanly in `artico.reading.v1` for compatibility with
 * existing bookmarks/tests while tracking exact per-book page positions,
 * completed readings, reflection notes, and reader preferences.
 */

export const READING_STORAGE_KEY = 'artico.reading.v1'

export function createBlankReadingState() {
  return {
    version: 1,
    read: {},
    done: {},
    answers: {},
    saved: {},
    positions: {}, // { [id]: { page: number, updatedAt: number } }
    notes: {},     // { [id]: string }
    prefs: {
      highlightGlossed: true,
      speed: 1.0,
      fontScale: 1,
    },
    last: null,    // { stage: 'elementary'|'intermediate'|'advanced', id: string, title: string, page?: number, totalPages?: number } | string
  }
}

export function loadReadingState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return createBlankReadingState()
  }
  try {
    const raw = window.localStorage.getItem(READING_STORAGE_KEY)
    if (!raw) return createBlankReadingState()
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return createBlankReadingState()
    const base = createBlankReadingState()
    return {
      ...base,
      ...parsed,
      read: parsed.read && typeof parsed.read === 'object' ? parsed.read : {},
      done: parsed.done && typeof parsed.done === 'object' ? parsed.done : {},
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      saved: parsed.saved && typeof parsed.saved === 'object' ? parsed.saved : {},
      positions: parsed.positions && typeof parsed.positions === 'object' ? parsed.positions : {},
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      prefs: {
        ...base.prefs,
        ...(parsed.prefs && typeof parsed.prefs === 'object' ? parsed.prefs : {}),
      },
    }
  } catch {
    return createBlankReadingState()
  }
}

export function saveReadingState(next) {
  if (typeof window === 'undefined' || !window.localStorage) return true
  try {
    window.localStorage.setItem(READING_STORAGE_KEY, JSON.stringify(next))
    return true
  } catch {
    return false
  }
}
