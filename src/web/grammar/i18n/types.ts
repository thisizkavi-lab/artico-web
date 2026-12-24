// Shared TypeScript types for Artico Essential Grammar 5-language localization.

export type GrammarLang = 'en' | 'ja' | 'ne' | 'zh' | 'ko'

export type GrammarSupportLang = Exclude<GrammarLang, 'en'>

export interface GrammarSectionLocale {
  title: string
  subtitle: string
}

export interface GrammarChapterCatalogLocale {
  title: string
  subtitle: string
  searchKeywords?: string
}

export interface GrammarCatalogLocale {
  lang: GrammarSupportLang
  sections: Record<string, GrammarSectionLocale>
  chapters: Record<string, GrammarChapterCatalogLocale>
}

export interface GrammarPointLocale {
  title: string
  explain: string
  heroGlosses: string[]
  heroArrows: string[][]
  buildCaption: string | null
  buildHeaders: string[]
  memo: string | null
  moreGlosses: string[]
  dialogueGlosses: string[]
}

export interface GrammarWorksheetSectionLocale {
  heading: string
  instruction: string
}

export interface GrammarYourTurnLocale {
  cue: string
  placeholder: string
  hint: string
  success: string | null
}

export interface GrammarChapterLocale {
  title: string
  subtitle: string
  searchKeywords?: string
  colorKey: {
    aLabel: string
    bLabel: string
  }
  points: GrammarPointLocale[]
  recap: string[]
  worksheetSections: GrammarWorksheetSectionLocale[]
  yourTurn: GrammarYourTurnLocale
}

export type GrammarSectionLocaleMap = Record<string, GrammarChapterLocale>
