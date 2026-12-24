// Lightweight localStorage persistence for Artico Essential Grammar (all 175 chapters).
// Auto-migrates saved progress from the earlier pilot storage key cleanly.

export const GRAMMAR_STORAGE_KEY = 'artico.grammar.v1'
const LEGACY_PILOT_KEY = 'artico.grammar.pilot.v2'

export const LEGACY_CHAPTER_MAP: Record<string, string> = {
  '1-04': '005',
  '2-03': '042',
  '2-25': '071',
  '4-37': '172',
}

export interface GrammarCourseState {
  completedLessons: string[]
  slashPicks: Record<string, string>
  transformInputs: Record<string, string>
  ownDrafts: Record<string, string>
  examFocus: 'ielts' | 'toeic' | null
}

export function emptyGrammarState(): GrammarCourseState {
  return {
    completedLessons: [],
    slashPicks: {},
    transformInputs: {},
    ownDrafts: {},
    examFocus: null,
  }
}

function normalizeChapterId(id: string): string {
  return LEGACY_CHAPTER_MAP[id] ?? id
}

export function sanitizeGrammarState(raw: unknown): GrammarCourseState {
  const base = emptyGrammarState()
  if (!raw || typeof raw !== 'object') return base
  const obj = raw as Record<string, unknown>
  if (Array.isArray(obj.completedLessons)) {
    base.completedLessons = Array.from(
      new Set(
        obj.completedLessons
          .filter((v): v is string => typeof v === 'string' && v.length <= 24)
          .map(normalizeChapterId),
      ),
    )
  }
  const copyMap = (src: unknown, maxLen: number): Record<string, string> => {
    const out: Record<string, string> = {}
    if (!src || typeof src !== 'object') return out
    for (const [k, v] of Object.entries(src as Record<string, unknown>)) {
      if (typeof k === 'string' && k.length <= 48 && typeof v === 'string') {
        out[k] = v.slice(0, maxLen)
      }
    }
    return out
  }
  base.slashPicks = copyMap(obj.slashPicks, 80)
  base.transformInputs = copyMap(obj.transformInputs, 160)
  base.ownDrafts = copyMap(obj.ownDrafts, 400)
  base.examFocus = obj.examFocus === 'ielts' || obj.examFocus === 'toeic' ? obj.examFocus : null
  return base
}

export function loadGrammarState(): GrammarCourseState {
  if (typeof window === 'undefined') return emptyGrammarState()
  try {
    const raw = window.localStorage.getItem(GRAMMAR_STORAGE_KEY)
    if (raw) return sanitizeGrammarState(JSON.parse(raw))
    const legacy = window.localStorage.getItem(LEGACY_PILOT_KEY)
    if (legacy) {
      const migrated = sanitizeGrammarState(JSON.parse(legacy))
      window.localStorage.setItem(GRAMMAR_STORAGE_KEY, JSON.stringify(migrated))
      return migrated
    }
    return emptyGrammarState()
  } catch {
    return emptyGrammarState()
  }
}

export function saveGrammarState(state: GrammarCourseState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(GRAMMAR_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage blocks
  }
}
