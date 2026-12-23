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
