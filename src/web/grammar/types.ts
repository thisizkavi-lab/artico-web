// Shared TypeScript interfaces for Artico Essential Grammar (175 chapters, 12 plain sections).
// Internal `stage` (1 to 4) guides curriculum progression and is never displayed as "Level 1..4" to learners.

export type SemanticTone = 'a' | 'b'

export interface AnnotatedPart {
  text: string
  tone?: SemanticTone
  /** Short 2 to 4 word callout label attached via curved micro-arrow */
  arrow?: string
  /** Arrow direction hint; prefer 'right' near start of line so mobile cards never overhang */
  align?: 'left' | 'center' | 'right'
  /** Optional top placement when an adjacent bottom arrow sits nearby */
  pos?: 'top' | 'bottom'
}

export interface HeroLine {
  parts: AnnotatedPart[]
}

export interface BuildTable {
  caption?: string
  headers: { label: string; tone?: SemanticTone }[]
  rows: { text: string; tone?: SemanticTone }[][]
}

export interface MoreExampleItem {
  parts: AnnotatedPart[]
}

export interface MiniDialogueLine {
  speaker: 'A' | 'B'
  parts: AnnotatedPart[]
}

export interface GrammarPoint {
  number: 1 | 2 | 3
  title: string
  /** Stupidly simple 1-sentence plain explanation (never louder than the hero English line) */
  explain: string
  heroes: HeroLine[]
  image?: {
    src: string
    alt: string
    tone: SemanticTone
  }
  build?: BuildTable
  moreExamples?: MoreExampleItem[]
  dialogue: MiniDialogueLine[]
  memo?: {
    label: string
    text: string
  }
}

export interface InlineSlashItem {
  id: string
  speakerA?: string
  before: string
  options: [string, string] | [string, string, string]
  correct: string
  after: string
}

export interface ArrowTransformItem {
  id: string
  before?: string
  cue: string
  accepted: string[]
  displayAnswer: string
  after?: string
}

export interface WorksheetSection {
  pointNumber: 1 | 2 | 3
  heading: string
  instruction: string
  kind: 'slash' | 'transform'
  example:
    | {
        kind: 'slash'
        speakerA?: string
        before: string
        options: string[]
        circled: string
        after: string
      }
    | {
        kind: 'transform'
        speakerA?: string
        before?: string
        cue: string
        answer: string
        after?: string
      }
  slashItems?: InlineSlashItem[]
  transformItems?: ArrowTransformItem[]
}

export interface YourTurnCheckRule {
  /** Each inner array is an OR-group of regex strings; every outer group must match */
  groups: string[][]
  /** Minimum word count for a complete natural sentence (default 4) */
  minWords?: number
  /** Gentle plain-English tip when one of the target patterns is missing */
  hint: string
  /** Warm confirmation message when the draft uses the chapter's pattern */
  success?: string
}

export interface YourTurnPrompt {
  id: string
  cue: string
  example: string
  placeholder: string
  checkRule: YourTurnCheckRule
}

export interface GrammarSectionMeta {
  id: number
  slug: string
  title: string
  subtitle: string
  rangeStart: number
  rangeEnd: number
}

export interface GrammarChapterMeta {
  /** Zero-padded 3-digit chapter ID ('001' to '175') */
  id: string
  number: number
  sectionId: number
  /** Strictly internal progression stage (1 to 4); never rendered as "Level X" in UI */
  stage: 1 | 2 | 3 | 4
  title: string
  subtitle: string
  patternPreview: string
  coverLeft: string
  coverRight: string
  /** Extra plain keywords to power instant Hub search */
  searchTerms?: string
}

export interface GrammarChapter extends GrammarChapterMeta {
  colorKey: {
    aLabel: string
    bLabel: string
  }
  points: GrammarPoint[]
  /** 2 to 3 ultra-simple plain-English takeaways shown on the chapter recap card */
  recap: string[]
  worksheetSections: WorksheetSection[]
  yourTurn: YourTurnPrompt
}
