// Local persistence for Artico Business English progress and practice responses.

export interface BusinessCourseState {
  completedLessons: string[]
  choicePicks: Record<string, string>
  rewriteDrafts: Record<string, string>
}

const STORAGE_KEY = 'artico.business.state.v1'
const PART_SESSION_KEY = 'artico.business.part.v1'
const SEARCH_SESSION_KEY = 'artico.business.search.v1'

export const EMPTY_BUSINESS_STATE: BusinessCourseState = {
  completedLessons: [],
  choicePicks: {},
  rewriteDrafts: {},
}

export function loadBusinessState(): BusinessCourseState {
  if (typeof window === 'undefined') return { ...EMPTY_BUSINESS_STATE }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return { ...EMPTY_BUSINESS_STATE }
    const parsed = JSON.parse(raw) as Partial<BusinessCourseState>
    return {
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((v): v is string => typeof v === 'string')
        : [],
      choicePicks: parsed.choicePicks && typeof parsed.choicePicks === 'object' ? parsed.choicePicks : {},
      rewriteDrafts: parsed.rewriteDrafts && typeof parsed.rewriteDrafts === 'object' ? parsed.rewriteDrafts : {},
    }
  } catch {
    return { ...EMPTY_BUSINESS_STATE }
  }
}

export function saveBusinessState(state: BusinessCourseState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // ignore storage quota failures
  }
}

export function readBusinessSessionPart(): number {
  if (typeof window === 'undefined') return 1
  try {
    const val = Number(window.sessionStorage.getItem(PART_SESSION_KEY))
    return Number.isInteger(val) && val >= 1 && val <= 6 ? val : 1
  } catch {
    return 1
  }
}

export function writeBusinessSessionPart(partId: number): void {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(PART_SESSION_KEY, String(partId))
  } catch {
    // ignore
  }
}

export function readBusinessSessionSearch(): string {
  if (typeof window === 'undefined') return ''
  try {
    return window.sessionStorage.getItem(SEARCH_SESSION_KEY) ?? ''
  } catch {
    return ''
  }
}

export function writeBusinessSessionSearch(query: string): void {
  if (typeof window === 'undefined') return
  try {
    if (query) window.sessionStorage.setItem(SEARCH_SESSION_KEY, query)
    else window.sessionStorage.removeItem(SEARCH_SESSION_KEY)
  } catch {
    // ignore
  }
}
