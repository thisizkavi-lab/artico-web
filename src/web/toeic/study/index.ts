import { FLAGSHIP_LISTENING_STUDY } from './flagshipListeningStudy.ts'
import { EXPANDED_LISTENING_STUDY } from './expandedListeningStudy.ts'
import { FLAGSHIP_READING_STUDY } from './flagshipReadingStudy.ts'
import { EXPANDED_READING_STUDY } from './expandedReadingStudy.ts'

export type ToeicSection = 'listening' | 'reading'
export type ToeicAccent = 'US' | 'UK' | 'CA' | 'AU'
export type ToeicAnnotationKind = 'cue' | 'trap' | 'answer'
export type ToeicMark = readonly [phrase: string, kind: ToeicAnnotationKind]
export type ToeicOptionKey = 'A' | 'B' | 'C' | 'D'
export type ToeicStudyLabType = 'part1' | 'part2' | 'part34' | 'part5' | 'part6' | 'part7'
export type ToeicClauseRole = 'subject' | 'verb' | 'object' | 'modifier' | 'blank' | 'connector'
export type ToeicGraphicType = 'table' | 'barchart' | 'floorplan' | 'coupon'

export interface ToeicStudyPrinciple {
  title: string
  jaTitle: string
  body: string
  jaBody: string
}

export interface ToeicStudyOption {
  key: ToeicOptionKey
  text: string
  trapTag?: string
  aspectTag?: string
  jaAspectTag?: string
  tag?: string
  explain: string
  jaExplain: string
  explainMarks?: readonly ToeicMark[]
  jaExplainMarks?: readonly ToeicMark[]
}

export interface ToeicPhotoSpec {
  src: string
  alt: string
  sceneType?: string
  jaSceneType?: string
  credit?: string
  focusChecklist?: string[]
  jaFocusChecklist?: string[]
}

export interface ToeicClauseChunk {
  role: ToeicClauseRole
  label: string
  jaLabel: string
  text: string
}

export interface ToeicStudyItem {
  id: string
  questionNumber?: number
  number?: number
  audioSrc?: string
  accents?: ToeicAccent[]
  promptText?: string
  promptCategory?: string
  jaPromptCategory?: string
  indirectPattern?: string
  jaIndirectPattern?: string
  correctKey: ToeicOptionKey
  options: ToeicStudyOption[]
  photo?: ToeicPhotoSpec
  sentence?: string
  skillTag?: string
  jaSkillTag?: string
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  chunks?: ToeicClauseChunk[]
}

export interface ToeicAudioTurn {
  speaker: string
  accent: ToeicAccent
  text: string
  start?: number
  end?: number
  note?: string
  jaNote?: string
  connectedSpeech?: string
  voiceKey?: string
}

export interface ToeicGraphicCell {
  code: string
  label: string
  corridor?: string
}

export interface ToeicGraphicBar {
  label: string
  value: number
}

export interface ToeicGraphicSpec {
  type: ToeicGraphicType
  badge?: string
  title: string
  subtitle?: string
  headers?: string[]
  rows?: string[][]
  highlightRow?: number
  bridgeNote?: string
  jaBridgeNote?: string
  unit?: string
  maxValue?: number
  bars?: ToeicGraphicBar[]
  highlightBar?: number
  columns?: number
  cells?: ToeicGraphicCell[]
  highlightCell?: string
  lines?: string[]
  highlightLine?: number
  footnote?: string
}

export interface ToeicQuestionOption {
  key: ToeicOptionKey
  text: string
  explain: string
  jaExplain: string
  trapTag?: string
  aspectTag?: string
  jaAspectTag?: string
  tag?: string
  explainMarks?: readonly ToeicMark[]
  jaExplainMarks?: readonly ToeicMark[]
}

export interface ToeicStudyQuestion {
  number: number
  prompt: string
  correctKey: ToeicOptionKey
  options: ToeicQuestionOption[]
  isGraphic?: boolean
  isIntention?: boolean
  docIndex?: number
  evidence?: string
}

export type ToeicPart6ParagraphSegment =
  | string
  | { blank: number }
  | { cohesion: boolean; text: string }

export interface ToeicPart6Doc {
  docType: string
  title: string
  meta?: string
  paragraphs: ToeicPart6ParagraphSegment[][]
}

export interface ToeicPart6Blank {
  number: number
  isInsertion?: boolean
  correctKey: ToeicOptionKey
  cohesionNote?: string
  jaCohesionNote?: string
  options: ToeicQuestionOption[]
}

export interface ToeicPart7Message {
  sender: string
  time: string
  text: string
  alt?: boolean
}

export interface ToeicPart7Doc {
  id: string
  tabLabel: string
  genre: string
  badge?: string
  title: string
  subtitle?: string
  meta?: string
  paragraphs?: string[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
  messages?: ToeicPart7Message[]
  footerNote?: string
}

export interface ToeicStudyLesson {
  id: string
  part: number
  partLabel: string
  jaPartLabel: string
  level: string
  minutes: number
  title: string
  jaTitle: string
  summary: string
  jaSummary: string
  officialNote: string
  jaOfficialNote: string
  l1Trap: string
  jaL1Trap: string
  principles: ToeicStudyPrinciple[]
  labType: ToeicStudyLabType
  items?: ToeicStudyItem[]
  audioSrc?: string
  accents?: ToeicAccent[]
  turns?: ToeicAudioTurn[]
  questions?: ToeicStudyQuestion[]
  graphic?: ToeicGraphicSpec
  doc?: ToeicPart6Doc
  blanks?: ToeicPart6Blank[]
  docs?: ToeicPart7Doc[]
  practiceTaskId: string
}

const LISTENING_ORDER: readonly string[] = [
  'l0-connected-speech',
  'l1-photo-aspect',
  'l1-spatial-hypernyms',
  'l2-prompt-openers',
  'l2-indirect-responses',
  'l2-statements-echo',
  'l3-lookahead-speakers',
  'l3-intention-graphics',
  'l3-paraphrase-traps',
  'l4-monologue-zones',
  'l4-graphic-intention',
  'l4-stamina-accents',
]

const READING_ORDER: readonly string[] = [
  'r0-chunk-reading',
  'r0-polysemy-collocations',
  'r5-clause-skeleton',
  'r5-verbs-participles',
  'r5-prep-conj-matrix',
  'r5-transitivity-nouns',
  'r6-bidirectional-insertion',
  'r6-tense-lexical-flow',
  'r7-genre-scanning',
  'r7-paraphrase-not-inference',
  'r7-chat-and-insertion',
  'r7-double-triple-synthesis',
  'r7-75min-pacing',
]

function orderByIds(
  items: readonly ToeicStudyLesson[],
  order: readonly string[],
): ToeicStudyLesson[] {
  const map = new Map<string, ToeicStudyLesson>(items.map((item) => [item.id, item]))
  const ordered: ToeicStudyLesson[] = []
  for (const id of order) {
    const found = map.get(id)
    if (found) {
      ordered.push(found)
      map.delete(id)
    }
  }
  for (const leftover of map.values()) ordered.push(leftover)
  return ordered
}

export const LISTENING_STUDY_LESSONS: ToeicStudyLesson[] = orderByIds(
  [...FLAGSHIP_LISTENING_STUDY, ...EXPANDED_LISTENING_STUDY],
  LISTENING_ORDER,
)

export const READING_STUDY_LESSONS: ToeicStudyLesson[] = orderByIds(
  [...FLAGSHIP_READING_STUDY, ...EXPANDED_READING_STUDY],
  READING_ORDER,
)

export const ALL_TOEIC_STUDY_LESSONS: ToeicStudyLesson[] = [
  ...LISTENING_STUDY_LESSONS,
  ...READING_STUDY_LESSONS,
]

export function getStudyLessons(
  section: ToeicSection,
  partFilter: number | string | null = null,
): ToeicStudyLesson[] {
  const list = section === 'listening' ? LISTENING_STUDY_LESSONS : READING_STUDY_LESSONS
  if (partFilter === null || partFilter === undefined) return list
  return list.filter((lesson) => lesson.part === Number(partFilter))
}

export function getStudyLessonById(id: string): ToeicStudyLesson | null {
  return ALL_TOEIC_STUDY_LESSONS.find((lesson) => lesson.id === id) ?? null
}
