// Shared TypeScript interfaces for Artico TOEIC Business Lexicon (24 chapters, 2,132 entries).

export type SemanticTone = 'a' | 'b'
export type AccentCode = 'US' | 'UK' | 'CA' | 'AU'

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

export type LexiconVisual =
  | { kind: 'diptych'; src: string; alt: string; labelA: string; labelB: string }
  | { kind: 'pipeline'; steps: PipelineStep[] }
  | { kind: 'timeline'; rows: TimelineRow[] }
  | { kind: 'table'; caption: string; headers: [string, string, string]; rows: MultiSenseRow[] }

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
    showRightHalfVisual?: boolean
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

export interface WorkplaceScene {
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
  title: string
  subtitle: string
  cards: LexiconCard[]
  scene: WorkplaceScene
  worksheet: {
    slashTraps: SlashTrapItem[]
    listenTraps: ListenTrapItem[]
    confusableCheck: ConfusableCheckItem
  }
  recap: Array<{ lead: string; summary: string }>
}

export interface LexiconCardJa {
  id: string
  patternTag: string
  question: string
  choices: Array<{ id: string; label: string; feedback: string }>
  explain: string
  heroGlosses: [string, string]
  heroArrows: [string[], string[]]
  visual: {
    kind: string
    labelA?: string
    labelB?: string
    steps?: Array<{ label: string; sub: string }>
    rows?: Array<{ sub?: string; okLabel?: string; blockedLabel?: string; senseA?: string; senseB?: string }>
    caption?: string
    headers?: [string, string, string]
  }
  note: string
  dialogueGlosses?: string[]
  noticeGloss?: string | null
}

export interface LexiconChapterJa {
  cards: LexiconCardJa[]
  scene: {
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

export interface LexiconDomainMeta {
  id: string
  slug: string
  title: string
  titleJa: string
  subtitle: string
  subtitleJa: string
  chapterIds: string[]
}

export interface LexiconChapterMeta {
  id: string
  domainId: string
  title: string
  titleJa: string
  subtitle: string
  subtitleJa: string
  wordsPreview?: string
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
  meaningJa: string
  commonUse: string
  example: string
  watchFor: string
  watchForJa: string
  tier: 1 | 2 | 3
  chapterId: string
}

export interface ChapterAudioTrack {
  src: string
  cues: Record<string, [number, number]>
}

export type LexiconCuesManifest = Record<string, ChapterAudioTrack>
