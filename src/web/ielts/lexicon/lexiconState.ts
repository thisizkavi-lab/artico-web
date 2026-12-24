// Local progress & Saved Review state for Artico IELTS Specialized Lexicon.

const STORAGE_KEY = 'artico.ielts.lexicon.v2'

export interface SavedLexiconTerm {
  term: string
  pos: string
  meaning: string
  localizedMeaning?: string
  commonUse: string
  watchFor: string
  localizedWatchFor?: string
  chapterId: string
  cueId?: string
  spokenText?: string
}

export interface LexiconProgressState {
  savedTerms: Record<string, SavedLexiconTerm>
  completedChapters: string[]
  checkedByChapter: Record<string, string[]>
  trackFilter: 'all' | 'academic' | 'gt'
}

const DEFAULT_STATE: LexiconProgressState = {
  savedTerms: {},
  completedChapters: [],
  checkedByChapter: {},
  trackFilter: 'all',
}

export function loadLexiconState(): LexiconProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    const tf = parsed?.trackFilter
    return {
      savedTerms: parsed?.savedTerms && typeof parsed.savedTerms === 'object' ? parsed.savedTerms : {},
      completedChapters: Array.isArray(parsed?.completedChapters) ? parsed.completedChapters : [],
      checkedByChapter: parsed?.checkedByChapter && typeof parsed.checkedByChapter === 'object' ? parsed.checkedByChapter : {},
      trackFilter: tf === 'academic' || tf === 'gt' ? tf : 'all',
    }
  } catch {
    return DEFAULT_STATE
  }
}

export function saveLexiconState(next: LexiconProgressState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage quota issues cleanly
  }
}
