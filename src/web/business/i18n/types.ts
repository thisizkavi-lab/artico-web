// Locale pack schema for Business English (en, ja, ne, zh, ko).
// Zero em dashes anywhere in translations.

export type BusinessLang = 'en' | 'ja' | 'ne' | 'zh' | 'ko'

export interface BusinessPartLocale {
  title: string
  subtitle: string
}

export interface BusinessFormulaLocale {
  situation: string
  mouthCue: string
}

export interface BusinessLessonLocale {
  title: string
  snippet: string
  ideaHeading: string
  ideaExplain: string
  note: string
  demoHeading: string
  formulas: Record<string, BusinessFormulaLocale>
}

export interface BusinessLexiconLocale {
  meaning: string
  boundary: string
}

export interface BusinessLocalePack {
  parts: Record<string, BusinessPartLocale>
  lessons: Record<string, BusinessLessonLocale>
  lingo: Record<string, string>
  lexicon: Record<string, BusinessLexiconLocale>
  traps: Record<string, string>
}
