// Shared TypeScript interfaces for Artico IELTS Specialized Lexicon (24 chapters, 6 domains, 5 languages).

export type SemanticTone = 'a' | 'b'
export type AccentCode = 'UK' | 'AU' | 'CA' | 'US' | 'IE' | 'NZ'
export type IeltsTrack = 'shared' | 'academic' | 'gt'
export type IeltsSkill = 'listening' | 'reading' | 'writing' | 'speaking' | 'topic' | 'precision'
export type LexiconLocaleCode = 'ja' | 'ne' | 'zh' | 'ko'

export interface AnnotatedPart {
  text: string
  tone?: SemanticTone
  arrow?: string
  align?: 'left' | 'center' | 'right'
  pos?: 'top' | 'bottom'
}

export interface HeroSentence {
  audioId: string
  accent: AccentCode
  parts: AnnotatedPart[]
}

export interface DecisionChoice {
  id: string
  label: string
  isCorrect: boolean
  feedback: string
}

export interface PipelineStep {
  label: string
  sub: string
  tone: 'a' | 'mid' | 'b'
}

export interface TimelineRow {
  label: string
  sub: string
  tone: SemanticTone
  marker: string
  splitPct: number
  okSide: 'left' | 'right'
  okLabel: string
  blockedLabel: string
}

export interface MultiSenseRow {
  word: string
  senseA: string
  senseB: string
}

export interface ChartVisualBar {
  label: string
  value: number
  display: string
  tone: SemanticTone
  note?: string
}

export interface EvidenceVisualRow {
  source: string
  claim: string
  verdict: 'TRUE' | 'FALSE' | 'NOT GIVEN' | 'FINAL' | 'TRAP'
  tone: SemanticTone
  why: string
}

export type LexiconVisual =
  | { kind: 'pipeline'; steps: PipelineStep[] }
  | { kind: 'timeline'; rows: TimelineRow[] }
  | { kind: 'table'; caption: string; headers: [string, string, string]; rows: MultiSenseRow[] }
  | { kind: 'chart'; caption: string; unit?: string; bars: ChartVisualBar[]; takeaway: string }
  | { kind: 'evidence'; caption: string; rows: EvidenceVisualRow[] }

export interface DialogueLine {
  speaker: 'A' | 'B'
  audioId: string
  accent: AccentCode
  parts: AnnotatedPart[]
}

export interface NoticeSnippet {
  from: string
  subject: string
  parts: AnnotatedPart[]
}

export interface LexiconCard {
  id: string
  number: number
  patternTag: string
  termA: { text: string; pos?: string; audioId: string }
  termB: { text: string; pos?: string; audioId: string }
  decision: {
    audioId: string
    accent: AccentCode
    line: string
    question: string
    choices: [DecisionChoice, DecisionChoice]
  }
  explain: string
  heroes: [HeroSentence, HeroSentence]
  visual: LexiconVisual
  note: {
    parts: Array<{ text: string; underline?: boolean; tone?: SemanticTone }>
  }
  dialogue?: DialogueLine[]
  notice?: NoticeSnippet
}

export interface SceneToken {
  text: string
  entryId?: string
}

export interface SceneLexiconEntry {
  id: string
  term: string
  pos: string
  meaning: string
  commonUse: string
  watchFor: string
  spokenText: string
}

export interface ExamMicroScene {
  label: string
  from: string
  date: string
  subject: string
  paragraphs: SceneToken[][]
  entries: Record<string, SceneLexiconEntry>
}

export interface SlashTrapItem {
  id: string
  before: string
  options: [string, string]
  correct: string
  after: string
  why: string
}

export interface ListenTrapItem {
  id: string
  audioId: string
  accent: AccentCode
  question: string
  options: [string, string]
  correct: string
  transcript: AnnotatedPart[]
  why: string
}

export interface ConfusableCheckItem {
  id: string
  promptBefore: string
  options: [string, string]
  correct: string
  promptAfter: string
  contrastNote: string
}

export interface LexiconChapter {
  id: string
  domainId: string
  track: IeltsTrack
  title: string
  subtitle: string
  cards: LexiconCard[]
  scene: ExamMicroScene
  worksheet: {
    slashTraps: SlashTrapItem[]
    listenTraps: ListenTrapItem[]
    confusableCheck: ConfusableCheckItem
  }
  recap: Array<{ lead: string; summary: string }>
}

export interface LexiconCardLocale {
  id: string
  patternTag: string
  question: string
  choices: Array<{ id: string; label: string; feedback: string }>
  explain: string
  heroGlosses: [string, string]
  heroArrows: [string[], string[]]
  visual: {
    kind: string
    steps?: Array<{ label: string; sub: string }>
    rows?: Array<{
      sub?: string
      okLabel?: string
      blockedLabel?: string
      senseA?: string
      senseB?: string
      why?: string
    }>
    caption?: string
    headers?: [string, string, string]
    takeaway?: string
    bars?: Array<{ note?: string }>
  }
  note: string
  dialogueGlosses?: string[]
  noticeGloss?: string | null
}

export interface LexiconChapterLocale {
  cards: LexiconCardLocale[]
  scene: {
    label?: string
    subject: string
    paragraphGlosses: string[]
    entries: Record<string, { meaning: string; watchFor: string }>
  }
  worksheet: {
    slashWhys: string[]
    listenTraps: Array<{
      id: string
      question: string
      options: [string, string]
      transcriptGloss: string
      why: string
    }>
    confusableNote: string
  }
  recap: string[]
}

export interface LocalizedStrings {
  ja: string
  ne: string
  zh: string
  ko: string
}

export interface LexiconDomainMeta {
  id: string
  slug: string
  title: string
  titles: LocalizedStrings
  subtitle: string
  chapterIds: string[]
}

export interface LexiconChapterMeta {
  id: string
  domainId: string
  track: IeltsTrack
  title: string
  titles: LocalizedStrings
  subtitle: string
  wordsPreview: string
  entryCount: number
  coreCount: number
}

export interface LexiconCatalog {
  totalEntries: number
  tierCounts: Record<'1' | '2' | '3', number>
  domains: LexiconDomainMeta[]
  chapters: LexiconChapterMeta[]
}

export interface LexiconEntry {
  id: string
  term: string
  pos: string
  meaning: string
  commonUse: string
  example: string
  watchFor: string
  tier: 1 | 2 | 3
  chapterId: string
  domainId: string
  skill: IeltsSkill
  track: IeltsTrack
}

// Compact lazy-loaded gloss map per locale: { [entryId]: [localizedMeaning, localizedWatchFor] }
export type EntriesGlossMap = Record<string, [string, string]>

export interface ChapterAudioTrack {
  src: string
  cues: Record<string, [number, number]>
}

export type LexiconCuesManifest = Record<string, ChapterAudioTrack>
