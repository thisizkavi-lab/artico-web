import { MOCK01_LISTENING } from './mockForm01Listening.ts'
import { MOCK01_READING } from './mockForm01Reading.ts'

export type ToeicAccent = 'US' | 'UK' | 'CA' | 'AU'
export type ToeicAnnotationKind = 'cue' | 'trap' | 'answer'
export type ToeicMark = readonly [phrase: string, kind: ToeicAnnotationKind]
export type ToeicOptionKey = 'A' | 'B' | 'C' | 'D'
export type ToeicClauseRole = 'subject' | 'verb' | 'object' | 'modifier' | 'blank' | 'connector'
export type ToeicGraphicType = 'table' | 'barchart' | 'floorplan' | 'coupon'

export interface ToeicMockOption {
  key: ToeicOptionKey
  text: string
  explain: string
  jaExplain: string
  aspectTag?: string
  jaAspectTag?: string
  trapTag?: string
  jaTrapTag?: string
  tag?: string
  explainMarks?: readonly ToeicMark[]
  jaExplainMarks?: readonly ToeicMark[]
}

export interface ToeicMockPhotoSpec {
  src: string
  alt: string
  sceneType?: string
  jaSceneType?: string
  credit?: string
  focusChecklist?: string[]
  jaFocusChecklist?: string[]
}

export interface ToeicMockRights {
  rightsState: string
  rightsRecord: string
}

export interface ToeicMockClauseChunk {
  role: ToeicClauseRole
  label: string
  jaLabel: string
  text: string
}

export interface ToeicMockPart1Item {
  id?: string
  number: number
  part: 1
  family?: string
  patternId?: string
  distractorEngine?: string
  l1TrapId?: string
  audioSrc: string
  accents: ToeicAccent[]
  voiceKey?: string
  photo: ToeicMockPhotoSpec
  correctKey: ToeicOptionKey
  options: ToeicMockOption[]
  skill?: string
  skillTag?: string
  jaSkillTag?: string
  errorTag?: string
  evidence?: string
  rights?: ToeicMockRights
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  remedialLessonId: string
}

export interface ToeicMockPart2Item {
  id?: string
  number: number
  part: 2
  family?: string
  patternId?: string
  distractorEngine?: string
  l1TrapId?: string
  audioSrc: string
  accents: ToeicAccent[]
  promptAccent?: ToeicAccent
  promptVoiceKey?: string
  replyVoiceKey?: string
  promptText: string
  promptCategory: string
  jaPromptCategory: string
  indirectPattern?: string
  jaIndirectPattern?: string
  correctKey: ToeicOptionKey
  options: ToeicMockOption[]
  skill?: string
  skillTag?: string
  jaSkillTag?: string
  errorTag?: string
  evidence?: string
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  remedialLessonId: string
}

export interface ToeicMockTurn {
  speaker: string
  accent: ToeicAccent
  text: string
  voiceKey?: string
  note?: string
  jaNote?: string
}

export interface ToeicMockGraphicCell {
  code: string
  label: string
  corridor?: string
}

export interface ToeicMockGraphicBar {
  label: string
  value: number
}

export interface ToeicMockGraphicSpec {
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
  bars?: ToeicMockGraphicBar[]
  highlightBar?: number
  columns?: number
  cells?: ToeicMockGraphicCell[]
  highlightCell?: string
  lines?: string[]
  highlightLine?: number
  footnote?: string
}

export interface ToeicMockQuestion {
  id?: string
  number: number
  family?: string
  patternId?: string
  distractorEngine?: string
  l1TrapId?: string
  evidenceTurn?: number
  prompt: string
  correctKey: ToeicOptionKey
  isGraphic?: boolean
  isIntention?: boolean
  docIndex?: number
  evidence?: string | readonly string[]
  options: ToeicMockOption[]
  skill?: string
  skillTag?: string
  jaSkillTag?: string
  errorTag?: string
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  remedialLessonId?: string
}

export interface ToeicMockPart3Item {
  id: string
  part: 3
  family?: string
  range: string | readonly [number, number]
  audioSrc: string
  accents: ToeicAccent[]
  spoken_questions?: boolean
  leadIn?: string
  threeSpeakers?: boolean
  turns: ToeicMockTurn[]
  graphic?: ToeicMockGraphicSpec | null
  questions: ToeicMockQuestion[]
  remedialLessonId?: string
}

export interface ToeicMockPart4Item {
  id: string
  part: 4
  family?: string
  range: string | readonly [number, number]
  audioSrc: string
  accents: ToeicAccent[]
  spoken_questions?: boolean
  leadIn?: string
  genre?: string
  turns: ToeicMockTurn[]
  graphic?: ToeicMockGraphicSpec | null
  questions: ToeicMockQuestion[]
  remedialLessonId?: string
}

export interface ToeicMockPart5Item {
  id?: string
  number: number
  part: 5
  family?: string
  patternId?: string
  distractorEngine?: string
  l1TrapId?: string
  sentence: string
  correctKey: ToeicOptionKey
  skill?: string
  skillTag?: string
  jaSkillTag?: string
  errorTag?: string
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  evidence?: string
  chunks?: ToeicMockClauseChunk[]
  remedialLessonId: string
  options: ToeicMockOption[]
}

export type ToeicMockPart6Segment =
  | string
  | { blank: number }
  | { cohesion: boolean; text: string }

export interface ToeicMockPart6Doc {
  docType: string
  badge?: string
  title: string
  subtitle?: string
  meta?: string | readonly (readonly [string, string])[]
  paragraphs: ToeicMockPart6Segment[][]
}

export interface ToeicMockPart6Blank {
  id?: string
  number: number
  family?: string
  patternId?: string
  distractorEngine?: string
  l1TrapId?: string
  isInsertion?: boolean
  correctKey: ToeicOptionKey
  cohesionNote?: string
  jaCohesionNote?: string
  cohesionNoteMarks?: readonly ToeicMark[]
  jaCohesionNoteMarks?: readonly ToeicMark[]
  skill?: string
  skillTag?: string
  jaSkillTag?: string
  errorTag?: string
  l1Trap?: string
  jaL1Trap?: string
  l1TrapMarks?: readonly ToeicMark[]
  jaL1TrapMarks?: readonly ToeicMark[]
  evidence?: string
  remedialLessonId?: string
  options: ToeicMockOption[]
}

export interface ToeicMockPart6Item {
  id: string
  part: 6
  family?: string
  range: string | readonly [number, number]
  doc: ToeicMockPart6Doc
  blanks: ToeicMockPart6Blank[]
  remedialLessonId?: string
}

export interface ToeicMockPart7Message {
  sender: string
  time: string
  text: string
  alt?: boolean
}

export interface ToeicMockPart7Doc {
  id: string
  tabLabel: string
  genre: string
  badge?: string
  title: string
  subtitle?: string
  meta?: string | readonly (readonly [string, string])[]
  paragraphs?: string[]
  bullets?: string[]
  table?: {
    headers: string[]
    rows: string[][]
  }
  messages?: ToeicMockPart7Message[]
  footerNote?: string
}

export interface ToeicMockPart7Item {
  id: string
  part: 7
  family?: string
  setType: string
  range: string | readonly [number, number]
  docs: ToeicMockPart7Doc[]
  questions: ToeicMockQuestion[]
  remedialLessonId?: string
}

export interface ToeicMockListeningSection {
  part1: ToeicMockPart1Item[]
  part2: ToeicMockPart2Item[]
  part3: ToeicMockPart3Item[]
  part4: ToeicMockPart4Item[]
}

export interface ToeicMockReadingSection {
  part5: ToeicMockPart5Item[]
  part6: ToeicMockPart6Item[]
  part7: ToeicMockPart7Item[]
}

export interface ToeicMockForm {
  id: string
  code: string
  title: string
  jaTitle: string
  subtitle?: string
  jaSubtitle?: string
  listening: ToeicMockListeningSection
  reading: ToeicMockReadingSection
}

export interface ToeicMockLauncher {
  id: string
  mode: 'full' | 'listening' | 'reading'
  badge: string
  jaBadge: string
  tone: 'primary' | 'secondary'
  title: string
  jaTitle: string
  summary: string
  jaSummary: string
  form: ToeicMockForm
}

export const MOCK_FORM_01: ToeicMockForm = {
  id: 'mock-form-01',
  code: 'Form 01',
  title: 'Full-Length TOEIC L&R Mock Exam (Form 01)',
  jaTitle: 'TOEIC L&R 200問フル模擬試験 (Form 01)',
  subtitle: '200 questions matching official test proportions: 100 Listening (P1: 6, P2: 25 A-C, P3: 39, P4: 30) and 100 Reading (P5: 30, P6: 16, P7: 54) under Japan public test rules.',
  jaSubtitle: '日本の公開テストと同じ200問構成（L 100問: P1:6 / P2:25 A-C / P3:39 / P4:30 ＋ R 100問: P5:30 / P6:16 / P7:54）。1回再生・書き込み禁止・マークシート形式。',
  listening: MOCK01_LISTENING,
  reading: MOCK01_READING,
}

export const TOEIC_MOCK_LAUNCHERS: ToeicMockLauncher[] = [
  {
    id: 'mock-form-01',
    mode: 'full',
    badge: '200 questions · ~120 min',
    jaBadge: '全200問 · 約120分',
    tone: 'primary',
    title: 'Full-Length 200-Question Mock Exam (Form 01)',
    jaTitle: 'フル模擬試験 全200問 (Form 01)',
    summary: 'Complete 100-question single-play Listening (~45 min) followed directly by 100-question timed Reading (75 min), with part-by-part accuracy and full answer explanations.',
    jaSummary: 'リスニング100問(約45分・1回再生)に続けてリーディング100問(75分・書き込み禁止)を通しで受験。パート別正答率・時間配分・全問解説を確認できます。',
    form: MOCK_FORM_01,
  },
  {
    id: 'mock-form-01-listening',
    mode: 'listening',
    badge: '100 questions · ~45 min',
    jaBadge: '100問 · 約45分',
    tone: 'secondary',
    title: 'Listening Section Mock (Parts 1-4)',
    jaTitle: 'リスニング模試 100問 (Parts 1-4)',
    summary: 'Full 100-question Listening section across US, UK, Canadian, and Australian speakers, including 3-speaker conversations, graphics, and intention items.',
    jaSummary: 'Part 1(6問)・Part 2(25問 A-C)・Part 3(39問)・Part 4(30問)の計100問を4か国発音・1回再生で通して練習します。',
    form: MOCK_FORM_01,
  },
  {
    id: 'mock-form-01-reading',
    mode: 'reading',
    badge: '100 questions · 75 min',
    jaBadge: '100問 · 75分',
    tone: 'secondary',
    title: 'Reading Section Mock (Parts 5-7)',
    jaTitle: 'リーディング模試 100問 (Parts 5-7)',
    summary: 'Full 100-question, 75-minute Reading section (30 Part 5 + 16 Part 6 + 54 Part 7 across Single, Double, and Triple passages) with per-part pacing breakdown.',
    jaSummary: 'Part 5(30問)・Part 6(16問)・Part 7(54問: シングル・ダブル・トリプル)を75分タイマーで解き、パート別の所要時間を記録します。',
    form: MOCK_FORM_01,
  },
]

export function getMockLauncherById(formId: string): ToeicMockLauncher | null {
  return TOEIC_MOCK_LAUNCHERS.find((item) => item.id === formId) ?? null
}
