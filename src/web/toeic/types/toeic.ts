// Strictly typed domain model for Artico TOEIC parts, study cards, Focus Mode,
// annotations, and quiet warm study notes.

export type ToeicSectionId = 'listening' | 'reading'

export type ToeicAnnotationKind = 'cue' | 'trap' | 'answer'

export type ToeicMark = readonly [phrase: string, kind: ToeicAnnotationKind]

export interface BilingualText {
  readonly en: string
  readonly ja: string
}

export interface ToeicStudyNote {
  readonly label?: BilingualText
  readonly text: BilingualText
  readonly marksEn?: readonly ToeicMark[]
  readonly marksJa?: readonly ToeicMark[]
}

export type ToeicVisualFigureId =
  | 'listening-timeline'
  | 'photo-classify'
  | 'part2-echo-vs-meaning'
  | 'part3-preread-loop'
  | 'part4-three-beats'
  | 'reading-clock-75'
  | 'part5-scan-fork'
  | 'part5-verb-check'
  | 'part6-bridge'
  | 'part7-paraphrase'
  | 'part7-cross-doc'

export interface ToeicKeyPoint {
  readonly index: string
  readonly title: BilingualText
  readonly body: BilingualText
  readonly marksEn?: readonly ToeicMark[]
  readonly marksJa?: readonly ToeicMark[]
}

export interface FormatFigureCard {
  readonly kind: 'format-figure'
  readonly id: string
  readonly kicker: BilingualText
  readonly title: BilingualText
  readonly lead: BilingualText
  readonly figure: ToeicVisualFigureId
  readonly points: readonly ToeicKeyPoint[]
  readonly note?: ToeicStudyNote
}

export interface AccentClipProfile {
  readonly id: string
  readonly code: 'US' | 'UK' | 'CA' | 'AU'
  readonly name: BilingualText
  readonly src: string
  readonly duration: number
  readonly timings: readonly (readonly [number, number])[]
  readonly note: BilingualText
  readonly noteMarksEn?: readonly ToeicMark[]
  readonly noteMarksJa?: readonly ToeicMark[]
}

export interface AccentStudioCard {
  readonly kind: 'accent-studio'
  readonly id: string
  readonly kicker: BilingualText
  readonly title: BilingualText
  readonly lead: BilingualText
  readonly sentences: readonly {
    readonly text: string
    readonly marks: readonly ToeicMark[]
  }[]
  readonly profiles: readonly AccentClipProfile[]
  readonly note?: ToeicStudyNote
}

export interface TrapCompareRow {
  readonly trapLabel: BilingualText
  readonly trapExample: string
  readonly trapMarks?: readonly ToeicMark[]
  readonly trapWhy: BilingualText
  readonly fixLabel: BilingualText
  readonly fixExample: string
  readonly fixMarks?: readonly ToeicMark[]
  readonly fixWhy: BilingualText
}

export interface TrapCompareCard {
  readonly kind: 'trap-compare'
  readonly id: string
  readonly kicker: BilingualText
  readonly title: BilingualText
  readonly lead: BilingualText
  readonly rows: readonly TrapCompareRow[]
  readonly note?: ToeicStudyNote
}

export interface WorkedAudioLine {
  readonly key: string
  readonly speaker?: string
  readonly beat?: string
  readonly start: number
  readonly end: number
  readonly text: string
  readonly marks?: readonly ToeicMark[]
  readonly isQuestion?: boolean
  readonly correct?: boolean
}

export interface WorkedAudioQuestion {
  readonly num: number
  readonly tag?: BilingualText
  readonly prompt: string
  readonly answer: string
  readonly reason: BilingualText
  readonly marksEn?: readonly ToeicMark[]
  readonly marksJa?: readonly ToeicMark[]
}

export interface WorkedAudioCard {
  readonly kind: 'worked-audio'
  readonly id: string
  readonly kicker: BilingualText
  readonly title: BilingualText
  readonly lead?: BilingualText
  readonly accentBadge: string
  readonly audioSrc: string
  readonly duration: number
  readonly image?: {
    readonly src: string
    readonly alt: string
  }
  readonly graphic?: {
    readonly title: string
    readonly headers: readonly string[]
    readonly rows: readonly (readonly string[])[]
  }
  readonly lines: readonly WorkedAudioLine[]
  readonly questions?: readonly WorkedAudioQuestion[]
  readonly answerKey?: string
  readonly answerText?: string
  readonly reason?: BilingualText
  readonly reasonMarksEn?: readonly ToeicMark[]
  readonly reasonMarksJa?: readonly ToeicMark[]
  readonly note?: ToeicStudyNote
}

export interface ReadingChunk {
  readonly role: 'subject' | 'modifier' | 'verb' | 'blank' | 'object'
  readonly label: BilingualText
  readonly text: string
}

export interface WorkedReadingOption {
  readonly key: 'A' | 'B' | 'C' | 'D'
  readonly text: string
  readonly correct?: boolean
  readonly trapTag?: BilingualText
  readonly explain?: BilingualText
}

export interface WorkedReadingCard {
  readonly kind: 'worked-reading'
  readonly id: string
  readonly kicker: BilingualText
  readonly title: BilingualText
  readonly lead?: BilingualText
  readonly speedBadge?: BilingualText
  readonly layout: 'part5' | 'part6' | 'part7-chat' | 'part7-placement' | 'part7-double'
  readonly sentence?: string
  readonly sentenceMarks?: readonly ToeicMark[]
  readonly chunks?: readonly ReadingChunk[]
  readonly doc?: {
    readonly tag: string
    readonly title: string
    readonly beforeBlank?: string
    readonly beforeMarks?: readonly ToeicMark[]
    readonly blankNum?: number
    readonly afterBlank?: string
    readonly afterMarks?: readonly ToeicMark[]
    readonly placementSentence?: string
    readonly placementParagraph?: readonly {
      readonly text?: string
      readonly marks?: readonly ToeicMark[]
      readonly slot?: number
      readonly correctSlot?: boolean
    }[]
  }
  readonly chat?: readonly {
    readonly who: string
    readonly time: string
    readonly text: string
    readonly marks?: readonly ToeicMark[]
    readonly highlight?: boolean
  }[]
  readonly doubleDocs?: {
    readonly tableTitle: string
    readonly tableHeaders: readonly string[]
    readonly tableRows: readonly (readonly string[])[]
    readonly emailTag: string
    readonly emailTitle: string
    readonly emailBody: string
    readonly emailMarks?: readonly ToeicMark[]
  }
  readonly questionStem?: string
  readonly options?: readonly WorkedReadingOption[]
  readonly answerKey: string
  readonly answerText: string
  readonly reason: BilingualText
  readonly reasonMarksEn?: readonly ToeicMark[]
  readonly reasonMarksJa?: readonly ToeicMark[]
  readonly note?: ToeicStudyNote
}

export interface QuickCheckCard {
  readonly kind: 'quick-check'
  readonly id: string
  readonly kicker: BilingualText
  readonly title: BilingualText
  readonly prompt: string
  readonly promptMarks?: readonly ToeicMark[]
  readonly context?: BilingualText
  readonly options: readonly {
    readonly key: 'A' | 'B' | 'C' | 'D'
    readonly text: string
    readonly correct?: boolean
    readonly feedback: BilingualText
  }[]
  readonly takeaway: BilingualText
  readonly note?: ToeicStudyNote
}

export interface PracticeHandoffCard {
  readonly kind: 'handoff'
  readonly id: string
  readonly kicker: BilingualText
  readonly title: BilingualText
  readonly body: BilingualText
  readonly practicePart?: number
  readonly nextPart?: number
  readonly nextPartTitle?: BilingualText
}

export type ToeicStudyCard =
  | FormatFigureCard
  | AccentStudioCard
  | TrapCompareCard
  | WorkedAudioCard
  | WorkedReadingCard
  | QuickCheckCard
  | PracticeHandoffCard

export interface ToeicPartModule {
  readonly id: string
  readonly section: ToeicSectionId
  readonly part: number // 0 = About Listening / About Reading, 1-4 = listening parts, 5-7 = reading parts
  readonly partTag: BilingualText // e.g. "Part 1" or "About"
  readonly title: BilingualText // e.g. "Photographs" or "About Listening"
  readonly cards: readonly ToeicStudyCard[]
}

// ============================================================================
// Navigation, Catalog, Exam, Practice, Audio Timings & Persistent State Types
// ============================================================================

export type ToeicLanguage = 'en' | 'ja'

export type ToeicAreaId = 'home' | 'overview' | 'listening' | 'reading' | 'mocks'

export type ToeicChoiceKey = 'A' | 'B' | 'C' | 'D'

export interface ToeicSectionMeta {
  readonly id: ToeicAreaId
  readonly title: string
  readonly jaTitle: string
  readonly shortTitle: string
  readonly summary?: string
  readonly jaSummary?: string
}

export interface ToeicPartMeta {
  readonly number: number
  readonly section: ToeicSectionId
  readonly name: string
  readonly jaName: string
  readonly count: number
  readonly range: string
  readonly options: number
  readonly audioOnly: boolean
  readonly summary: string
  readonly jaSummary: string
}

export interface ToeicCourseRoute {
  readonly path?: string
  readonly page?: string
  readonly exam?: string
  readonly area?: ToeicAreaId | string
  readonly mode?: 'study' | 'practice' | string
  readonly part?: number | null
  readonly lesson?: string | null
  readonly task?: string | null
  readonly form?: string | null
}

export interface PracticeClauseChunk {
  readonly role: 'subject' | 'verb' | 'object' | 'modifier' | 'blank' | string
  readonly label: string
  readonly jaLabel?: string
  readonly text: string
}

export interface ToeicOption {
  readonly key: ToeicChoiceKey | string
  readonly text: string
  readonly explain?: string
  readonly jaExplain?: string
  readonly explainMarks?: readonly ToeicMark[]
  readonly jaExplainMarks?: readonly ToeicMark[]
  readonly trapTag?: string
  readonly jaTrapTag?: string
  readonly aspectTag?: string
  readonly jaAspectTag?: string
}

export interface ToeicPhoto {
  readonly src: string
  readonly alt: string
  readonly credit?: string
  readonly sceneType?: string
  readonly jaSceneType?: string
  readonly focusChecklist?: readonly string[]
  readonly jaFocusChecklist?: readonly string[]
}

export interface ToeicTurn {
  readonly speaker: string
  readonly accent?: string
  readonly text: string
  readonly start?: number | null
  readonly end?: number | null
}

export interface ToeicGraphicBase {
  readonly title: string
  readonly subtitle?: string
  readonly footnote?: string
  readonly bridgeNote?: string
  readonly jaBridgeNote?: string
}

export interface ToeicGraphicTable extends ToeicGraphicBase {
  readonly type: 'table'
  readonly headers: readonly string[]
  readonly rows: readonly (readonly (string | number)[])[]
  readonly highlightRow?: number
}

export interface ToeicGraphicBarChart extends ToeicGraphicBase {
  readonly type: 'barchart'
  readonly maxValue?: number
  readonly unit?: string
  readonly bars: readonly { readonly label: string; readonly value: number }[]
  readonly highlightBar?: number
}

export interface ToeicGraphicFloorplan extends ToeicGraphicBase {
  readonly type: 'floorplan'
  readonly columns?: number
  readonly cells: readonly { readonly code: string; readonly label: string }[]
  readonly highlightCell?: number
}

export interface ToeicGraphicCoupon extends ToeicGraphicBase {
  readonly type: 'coupon'
  readonly lines: readonly string[]
  readonly highlightLine?: number
}

export type ToeicGraphic =
  | ToeicGraphicTable
  | ToeicGraphicBarChart
  | ToeicGraphicFloorplan
  | ToeicGraphicCoupon

export type ToeicDocParagraphSegment =
  | string
  | {
      readonly blank?: number
      readonly text?: string
      readonly cohesion?: boolean
    }

export interface ToeicDocumentTable {
  readonly headers?: readonly string[]
  readonly rows: readonly (readonly (string | number)[])[]
}

export interface ToeicChatMessage {
  readonly sender: string
  readonly time: string
  readonly text: string
}

export interface ToeicDocument {
  readonly id?: string
  readonly genre?: string
  readonly tabLabel?: string
  readonly title?: string
  readonly subtitle?: string
  readonly url?: string
  readonly meta?: readonly (readonly [string, string])[]
  readonly paragraphs?: readonly (string | readonly ToeicDocParagraphSegment[])[]
  readonly table?: ToeicDocumentTable
  readonly bullets?: readonly string[]
  readonly footerNote?: string
  readonly messages?: readonly ToeicChatMessage[]
}

export interface ToeicRightsMeta {
  readonly rightsState?: string
  readonly rightsRecord?: string
}

export interface ToeicQuestion {
  readonly id?: string
  readonly itemId?: string
  readonly number?: number
  readonly part?: number
  readonly section?: ToeicSectionId
  readonly patternId?: string
  readonly family?: string
  readonly skill?: string
  readonly skillTag?: string
  readonly jaSkillTag?: string
  readonly errorTag?: string
  readonly remedialLessonId?: string | null
  readonly prompt?: string
  readonly promptText?: string
  readonly sentence?: string
  readonly audioSrc?: string
  readonly accents?: readonly string[]
  readonly voiceKey?: string
  readonly photo?: ToeicPhoto
  readonly correctKey: string
  readonly options: readonly ToeicOption[]
  readonly chunks?: readonly PracticeClauseChunk[]
  readonly l1Trap?: string
  readonly jaL1Trap?: string
  readonly l1TrapMarks?: readonly ToeicMark[]
  readonly jaL1TrapMarks?: readonly ToeicMark[]
  readonly evidence?: string | readonly string[]
  readonly evidenceTurn?: number
  readonly isInsertion?: boolean
  readonly cohesionNote?: string
  readonly jaCohesionNote?: string
  readonly cohesionNoteMarks?: readonly ToeicMark[]
  readonly jaCohesionNoteMarks?: readonly ToeicMark[]
  readonly promptCategory?: string
  readonly jaPromptCategory?: string
  readonly indirectPattern?: string
  readonly jaIndirectPattern?: string
  readonly rights?: ToeicRightsMeta
}

export type ToeicPart6Blank = ToeicQuestion

export type ToeicPracticeKind = 'part1' | 'part2' | 'part34' | 'part5' | 'part6' | 'part7'

export interface ToeicPracticeGroup {
  readonly id?: string
  readonly range?: readonly [number, number]
  readonly audioSrc?: string
  readonly accents?: readonly string[]
  readonly graphic?: ToeicGraphic
  readonly turns?: readonly ToeicTurn[]
  readonly questions?: readonly ToeicQuestion[]
  readonly doc?: ToeicDocument
  readonly blanks?: readonly ToeicPart6Blank[]
  readonly docs?: readonly ToeicDocument[]
}

export interface ToeicPracticeTask {
  readonly id: string
  readonly section: ToeicSectionId
  readonly part: number
  readonly kind: ToeicPracticeKind
  readonly tier?: string
  readonly difficulty?: string
  readonly targetSeconds?: number
  readonly title: string
  readonly jaTitle?: string
  readonly summary?: string
  readonly jaSummary?: string
  readonly directions?: string
  readonly remedialLessonId?: string | null
  readonly items?: readonly ToeicQuestion[]
  readonly audioSrc?: string
  readonly accents?: readonly string[]
  readonly graphic?: ToeicGraphic
  readonly turns?: readonly ToeicTurn[]
  readonly questions?: readonly ToeicQuestion[]
  readonly doc?: ToeicDocument
  readonly blanks?: readonly ToeicPart6Blank[]
  readonly docs?: readonly ToeicDocument[]
  readonly groups?: readonly ToeicPracticeGroup[]
}

export interface PracticeCatalogItem {
  readonly id: string
  readonly section: ToeicSectionId
  readonly part: number
  readonly kind: ToeicPracticeKind
  readonly tier?: string
  readonly title: string
  readonly jaTitle?: string
  readonly summary?: string
  readonly jaSummary?: string
  readonly targetSeconds?: number
  readonly itemCount?: number
  readonly remedialLessonId?: string | null
}

export interface ToeicMockSetPart34 {
  readonly id: string
  readonly range: readonly [number, number]
  readonly audioSrc: string
  readonly accents?: readonly string[]
  readonly graphic?: ToeicGraphic
  readonly turns?: readonly ToeicTurn[]
  readonly questions: readonly ToeicQuestion[]
}

export interface ToeicMockSetPart6 {
  readonly id: string
  readonly range: readonly [number, number]
  readonly doc: ToeicDocument
  readonly blanks: readonly ToeicPart6Blank[]
}

export interface ToeicMockSetPart7 {
  readonly id: string
  readonly range: readonly [number, number]
  readonly docs: readonly ToeicDocument[]
  readonly questions: readonly ToeicQuestion[]
}

export interface ToeicMockListening {
  readonly part1?: readonly ToeicQuestion[]
  readonly part2?: readonly ToeicQuestion[]
  readonly part3?: readonly ToeicMockSetPart34[]
  readonly part4?: readonly ToeicMockSetPart34[]
}

export interface ToeicMockReading {
  readonly part5?: readonly ToeicQuestion[]
  readonly part6?: readonly ToeicMockSetPart6[]
  readonly part7?: readonly ToeicMockSetPart7[]
}

export interface ToeicMockForm {
  readonly id: string
  readonly code?: string
  readonly title: string
  readonly jaTitle?: string
  readonly subtitle?: string
  readonly jaSubtitle?: string
  readonly directions?: Readonly<Record<string, string>>
  readonly listening?: ToeicMockListening
  readonly reading?: ToeicMockReading
}

export type ToeicMockMode = 'full' | 'listening' | 'reading' | 'diagnostic'

export interface MockCatalogItem {
  readonly id: string
  readonly formId: string
  readonly parentFormId: string
  readonly mode: ToeicMockMode
  readonly tier?: string
  readonly badge: string
  readonly jaBadge: string
  readonly title: string
  readonly jaTitle: string
  readonly summary?: string
  readonly jaSummary?: string
}

export interface MockLauncherPayload {
  readonly id: string
  readonly formId?: string
  readonly parentFormId?: string
  readonly mode: ToeicMockMode
  readonly badge: string
  readonly jaBadge: string
  readonly tone?: string
  readonly title: string
  readonly jaTitle: string
  readonly summary?: string
  readonly jaSummary?: string
  readonly form: ToeicMockForm
}

export interface AudioTimingSegment {
  readonly index?: number
  readonly speaker?: string
  readonly accent?: string
  readonly start: number
  readonly end: number
}

export interface AudioTimingRecord {
  readonly out: string
  readonly duration: number
  readonly timings: readonly AudioTimingSegment[]
}

export interface MistakeSnapshotOption {
  readonly key: string
  readonly text: string
  readonly trapTag?: string
  readonly jaTrapTag?: string
  readonly explain?: string
  readonly jaExplain?: string
  readonly explainMarks?: readonly ToeicMark[]
  readonly jaExplainMarks?: readonly ToeicMark[]
}

export interface ReviewSnapshot {
  readonly kind?: string
  readonly part?: number
  readonly prompt?: string
  readonly sentence?: string
  readonly promptText?: string
  readonly audioSrc?: string
  readonly photoSrc?: string
  readonly photoAlt?: string
  readonly chunks?: readonly PracticeClauseChunk[]
  readonly l1Trap?: string
  readonly jaL1Trap?: string
  readonly l1TrapMarks?: readonly ToeicMark[]
  readonly jaL1TrapMarks?: readonly ToeicMark[]
  readonly skillTag?: string
  readonly jaSkillTag?: string
  readonly options: readonly MistakeSnapshotOption[]
}

export interface PracticeHistoryRecord {
  readonly attempts: number
  readonly bestCorrect: number
  readonly lastCorrect: number
  readonly total: number
  readonly bestSeconds: number | null
  readonly lastMode: 'timed' | 'untimed'
  readonly lastAt: string | null
}

export interface PartStat {
  readonly part: number
  readonly correct: number
  readonly total: number
  readonly answered?: number
}

export interface DiagnosticState {
  readonly completed: boolean
  readonly skipped: boolean
  readonly completedAt: string | null
  readonly rawL: number
  readonly totalL: number
  readonly rawR: number
  readonly totalR: number
  readonly partStats: Readonly<Record<string, PartStat>>
  readonly recommendedPart: number | null
  readonly recommendedLessonId: string | null
}

export interface MistakeRecord {
  readonly itemId: string
  readonly sourceKind: string
  readonly sourceId: string
  readonly part: number
  readonly section: ToeicSectionId
  readonly skill: string
  readonly promptPreview: string
  readonly userChoice: string
  readonly correctKey: string
  readonly remedialLessonId: string | null
  readonly snapshot: ReviewSnapshot | null
  readonly missedCount: number
  readonly consecutiveCorrect: number
  readonly intervalDays: number
  readonly nextDueAt: string
  readonly lastSeenAt: string
  readonly sessionsCorrect: readonly string[]
  readonly retired: boolean
}

export interface SkillHistoryEntry {
  readonly ok: boolean
  readonly sessionId: string
  readonly at: string
}

export interface SkillHistoryRecord {
  readonly recent: readonly SkillHistoryEntry[]
}

export interface ExposedFormRecord {
  readonly exposedAt: string
  readonly via: string
}

export interface MockInterruption {
  readonly at: string
  readonly reason: string
  readonly stepIdx: number
}

export interface MockAttemptReport {
  readonly id: string
  readonly formId: string
  readonly parentFormId: string
  readonly formTitle: string
  readonly jaFormTitle: string
  readonly mode: ToeicMockMode
  readonly completedAt: string
  readonly rawL: number
  readonly totalL: number
  readonly rawR: number
  readonly totalR: number
  readonly omissionsL: number
  readonly omissionsR: number
  readonly partStats: Readonly<Record<string, PartStat>>
  readonly listeningElapsed: number
  readonly readingUsed: number
  readonly readingPartSeconds: Readonly<Record<string, number>>
  readonly attemptType?: string
  readonly interruptions: readonly MockInterruption[]
  readonly topRemedials?: readonly string[]
  readonly recommendedPart?: number
}

export interface ActiveMockCheckpoint {
  readonly id: string
  readonly formId: string
  readonly launcherId: string
  readonly mode: ToeicMockMode
  readonly stage: string
  readonly stepIdx: number
  readonly answers: Readonly<Record<number, string>>
  readonly listeningElapsed: number
  readonly readingDeadlineMs: number | null
  readonly readingPartSeconds: Readonly<Record<string, number>>
  readonly interruptions: readonly MockInterruption[]
  readonly updatedAt?: string
}

export interface LastVisitedRecord {
  readonly area: string
  readonly part: number | null
  readonly mode: 'study' | 'practice'
  readonly lessonId: string | null
  readonly taskId: string | null
  readonly at: string | null
}

export interface ToeicState {
  readonly version: number
  readonly completedLessons: readonly string[]
  readonly bookmarks: readonly string[]
  readonly practiceHistory: Readonly<Record<string, PracticeHistoryRecord>>
  readonly diagnostic: DiagnosticState
  readonly mistakes: Readonly<Record<string, MistakeRecord>>
  readonly skillHistory: Readonly<Record<string, SkillHistoryRecord>>
  readonly exposedForms: Readonly<Record<string, ExposedFormRecord>>
  readonly mockAttempts: readonly MockAttemptReport[]
  readonly activeMock: ActiveMockCheckpoint | null
  readonly lastVisited: LastVisitedRecord | null
}

export interface ItemOutcome {
  readonly itemId?: string
  readonly sourceKind?: string
  readonly sourceId?: string
  readonly part?: number
  readonly section?: ToeicSectionId
  readonly skill?: string
  readonly promptPreview?: string
  readonly userChoice?: string
  readonly correctKey?: string
  readonly remedialLessonId?: string | null
  readonly snapshot?: ReviewSnapshot | null
  readonly ok: boolean
}

export interface PracticeRecordPayload {
  readonly taskId: string
  readonly correct: number
  readonly total: number
  readonly seconds: number
  readonly mode: 'timed' | 'untimed'
  readonly outcomes: readonly ItemOutcome[]
}

