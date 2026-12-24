// Local progress & Saved Review state for TOEIC Business Lexicon.

const STORAGE_KEY = 'artico.toeic.lexicon.v1'

export interface LexiconProgressState {
  savedTerms: Record<string, { term: string; pos: string; meaning: string; meaningJa?: string; commonUse: string; watchFor: string; watchForJa?: string; chapterId: string; spokenText?: string }>
  completedChapters: string[]
  checkedByChapter: Record<string, string[]>
}

const DEFAULT_STATE: LexiconProgressState = {
  savedTerms: {},
  completedChapters: [],
  checkedByChapter: {},
}

export function loadLexiconState(): LexiconProgressState {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return {
      savedTerms: parsed?.savedTerms && typeof parsed.savedTerms === 'object' ? parsed.savedTerms : {},
      completedChapters: Array.isArray(parsed?.completedChapters) ? parsed.completedChapters : [],
      checkedByChapter: parsed?.checkedByChapter && typeof parsed.checkedByChapter === 'object' ? parsed.checkedByChapter : {},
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
