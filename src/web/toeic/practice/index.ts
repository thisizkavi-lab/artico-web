import { PART1_PRACTICE_TASKS } from './part1.ts'
import { PART2_PRACTICE_TASKS } from './part2.ts'
import { PART3_PRACTICE_TASKS } from './part3.ts'
import { PART4_PRACTICE_TASKS } from './part4.ts'
import { PART5_PRACTICE_TASKS } from './part5.ts'
import { PART6_PRACTICE_TASKS } from './part6.ts'
import { PART7_PRACTICE_TASKS } from './part7.ts'

export type ToeicSection = 'listening' | 'reading'
export type ToeicAccent = 'US' | 'UK' | 'CA' | 'AU'
export type ToeicAnnotationKind = 'cue' | 'trap' | 'answer'
export type ToeicMark = readonly [phrase: string, kind: ToeicAnnotationKind]
export type ToeicOptionKey = 'A' | 'B' | 'C' | 'D'
export type ToeicPracticeKind = 'part1' | 'part2' | 'part34' | 'part5' | 'part6' | 'part7'
export type ToeicClauseRole = 'subject' | 'verb' | 'object' | 'modifier' | 'blank' | 'connector'
export type ToeicGraphicType = 'table' | 'barchart' | 'floorplan' | 'coupon'

export interface ToeicPracticeOption {
  key: ToeicOptionKey | string
  text: string
  explain?: string
  jaExplain?: string
  aspectTag?: string
  jaAspectTag?: string
  trapTag?: string
  jaTrapTag?: string
  tag?: string
  explainMarks?: readonly ToeicMark[]
  jaExplainMarks?: readonly ToeicMark[]
}

export interface ToeicPracticePhotoSpec {
  src: string
  alt: string
  sceneType?: string
  jaSceneType?: string
  credit?: string
  focusChecklist?: readonly string[]
  jaFocusChecklist?: readonly string[]
}

export interface ToeicPracticeRights {
  rightsState?: string
  rightsRecord?: string
}

export interface ToeicClauseChunk {
  role: ToeicClauseRole | string
  label: string
  jaLabel?: string
  text: string
}

export interface ToeicPracticeItem {
  id?: string
  itemId?: string
  number?: number
  part?: number
  section?: ToeicSection
  family?: string
  patternId?: string
  distractorEngine?: string
  skillTag?: string
  jaSkillTag?: string
  skill?: string
  errorTag?: string
  remedialLessonId?: string | null
  photo?: ToeicPracticePhotoSpec
  audioSrc?: string
  accents?: readonly (ToeicAccent | string)[]
  voiceKey?: string
  promptAccent?: ToeicAccent
  promptVoiceKey?: string
  replyVoiceKey?: string
  promptText?: string
  promptCategory?: string
  jaPromptCategory?: string
  indirectPattern?: string
  jaIndirectPattern?: string
  sentence?: string
  l1Trap?: string
  jaL1Trap?: string
  l1TrapId?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  chunks?: readonly ToeicClauseChunk[]
  evidence?: string | readonly string[]
  rights?: ToeicPracticeRights
  correctKey: ToeicOptionKey | string
  options: readonly ToeicPracticeOption[]
}

export interface ToeicAudioTurn {
  speaker: string
  accent?: ToeicAccent | string
  text: string
  ja?: string
  start?: number | null
  end?: number | null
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
  headers?: readonly string[]
  rows?: readonly (readonly (string | number)[])[]
  highlightRow?: number
  bridgeNote?: string
  jaBridgeNote?: string
  unit?: string
  maxValue?: number
  bars?: readonly ToeicGraphicBar[]
  highlightBar?: number
  columns?: number
  cells?: readonly ToeicGraphicCell[]
  highlightCell?: number | string
  lines?: readonly string[]
  highlightLine?: number
  footnote?: string
}

export interface ToeicPracticeQuestion {
  id?: string
  itemId?: string
  number?: number
  family?: string
  patternId?: string
  evidenceTurn?: number
  skill?: string
  skillTag?: string
  jaSkillTag?: string
  errorTag?: string
  remedialLessonId?: string | null
  prompt?: string
  correctKey: ToeicOptionKey | string
  options: readonly ToeicPracticeOption[]
  isGraphic?: boolean
  isIntention?: boolean
  docIndex?: number
  evidence?: string | readonly string[]
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
}

export type ToeicPart6ParagraphSegment =
  | string
  | { readonly blank?: number; readonly cohesion?: boolean; readonly text?: string }

export interface ToeicPart6Doc {
  id?: string
  docType?: string
  genre?: string
  tabLabel?: string
  title?: string
  meta?: string | readonly (readonly [string, string])[]
  paragraphs?: readonly (string | readonly ToeicPart6ParagraphSegment[])[]
}

export interface ToeicPart6Blank {
  id?: string
  itemId?: string
  number?: number
  family?: string
  patternId?: string
  isInsertion?: boolean
  skill?: string
  skillTag?: string
  jaSkillTag?: string
  errorTag?: string
  remedialLessonId?: string | null
  correctKey: ToeicOptionKey | string
  cohesionNote?: string
  jaCohesionNote?: string
  cohesionNoteMarks?: readonly ToeicMark[]
  jaCohesionNoteMarks?: readonly ToeicMark[]
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  evidence?: string | readonly string[]
  options: readonly ToeicPracticeOption[]
}

export interface ToeicPart7Message {
  sender: string
  time: string
  text: string
  alt?: boolean
}

export interface ToeicPart7Doc {
  id?: string
  tabLabel?: string
  genre?: string
  badge?: string
  title?: string
  subtitle?: string
  url?: string
  meta?: readonly (readonly [string, string])[]
  paragraphs?: readonly (string | readonly ToeicPart6ParagraphSegment[])[]
  bullets?: readonly string[]
  table?: {
    headers?: readonly string[]
    rows: readonly (readonly (string | number)[])[]
  }
  messages?: readonly ToeicPart7Message[]
  footerNote?: string
}

export interface ToeicPracticeGroup {
  id?: string
  range?: readonly [number, number] | number[]
  genre?: string
  domain?: string
  threeSpeakers?: boolean
  graphicSubtype?: string
  audioSrc?: string
  accents?: readonly (ToeicAccent | string)[]
  graphic?: ToeicGraphicSpec
  turns?: readonly ToeicAudioTurn[]
  questions?: readonly ToeicPracticeQuestion[]
  doc?: ToeicPart6Doc
  blanks?: readonly ToeicPart6Blank[]
  docs?: readonly ToeicPart7Doc[]
}

export interface ToeicPracticeTask {
  id: string
  section: ToeicSection
  part: number
  difficulty?: string
  targetSeconds?: number
  title: string
  jaTitle?: string
  summary?: string
  jaSummary?: string
  directions?: string
  remedialLessonId?: string | null
  kind: ToeicPracticeKind
  tier?: string
  family?: string
  range?: string | readonly [number, number]
  spoken_questions?: boolean
  leadIn?: string
  setType?: string
  threeSpeakers?: boolean
  genre?: string
  items?: readonly ToeicPracticeItem[]
  audioSrc?: string
  accents?: readonly (ToeicAccent | string)[]
  turns?: readonly ToeicAudioTurn[]
  questions?: readonly ToeicPracticeQuestion[]
  graphic?: ToeicGraphicSpec
  doc?: ToeicPart6Doc
  blanks?: readonly ToeicPart6Blank[]
  docs?: readonly ToeicPart7Doc[]
  groups?: readonly ToeicPracticeGroup[]
}

export const ALL_TOEIC_PRACTICE_TASKS: ToeicPracticeTask[] = [
  ...PART1_PRACTICE_TASKS,
  ...PART2_PRACTICE_TASKS,
  ...PART3_PRACTICE_TASKS,
  ...PART4_PRACTICE_TASKS,
  ...PART5_PRACTICE_TASKS,
  ...PART6_PRACTICE_TASKS,
  ...PART7_PRACTICE_TASKS,
]

export function getPracticeTasks(
  section?: ToeicSection | null,
  partFilter: number | string | null = null,
  difficultyFilter: string | null = null,
): ToeicPracticeTask[] {
  return ALL_TOEIC_PRACTICE_TASKS.filter((task) => {
    if (section && task.section !== section) return false
    if (partFilter !== null && partFilter !== undefined && task.part !== Number(partFilter)) return false
    if (difficultyFilter && task.difficulty !== difficultyFilter) return false
    return true
  })
}

export function getPracticeTaskById(taskId: string): ToeicPracticeTask | null {
  return ALL_TOEIC_PRACTICE_TASKS.find((task) => task.id === taskId) ?? null
}
