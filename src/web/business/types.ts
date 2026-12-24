// Type definitions for Artico Business English (standalone on-the-job course).
// Zero em dashes anywhere in copy or metadata.

export type BusinessPartId = 1 | 2 | 3 | 4 | 5 | 6

export interface BusinessPartMeta {
  id: BusinessPartId
  badge: string
  title: string
  subtitle: string
  rangeStart: number
  rangeEnd: number
  accent: 'blue' | 'mint' | 'amber' | 'rose' | 'plum' | 'slate'
}

export interface BusinessLessonMeta {
  id: string
  number: number
  partId: BusinessPartId
  title: string
  snippet: string
  scenarioPreview: string
  levers: string[]
  searchKeywords: string
  playable?: boolean
}

export interface InlineRun {
  text: string
  tone?: 'a' | 'b' | 'warn' | 'muted'
  underline?: boolean
}

export interface HeroAnnotatedPart {
  text: string
  tone?: 'a' | 'b'
  arrow?: string
  pos?: 'top' | 'bottom'
  align?: 'left' | 'center' | 'right'
}

export interface HeroAnnotatedLine {
  parts: HeroAnnotatedPart[]
  cueId?: string
}

export interface SlackMessage {
  sender: string
  initials: string
  avatarTone: 'blue' | 'teal' | 'amber' | 'plum' | 'rose'
  time: string
  text: string
  runs?: InlineRun[]
  reactions?: string[]
  highlight?: 'issue' | 'good'
  cueId?: string
}

export interface EmailMessage {
  from: string
  to: string
  subject: string
  time: string
  attachment?: string
  lines: InlineRun[][]
  cueId?: string
}

export interface CallParticipant {
  speaker: 'A' | 'B' | 'C'
  name: string
  initials: string
  city: string
  accent: string
  tone: 'plum' | 'teal' | 'amber'
}

export interface DialogueTurn {
  id: string
  speaker: 'A' | 'B' | 'C'
  name: string
  role: string
  accent: string
  text: string
  subtext?: string
  safeReply?: string
  pauseAfter?: string
  cueId?: string
}

export interface ChannelShiftVariant {
  id: 'peer' | 'manager' | 'client'
  label: string
  appKind: 'slack' | 'email'
  channel?: string
  slackMessages?: SlackMessage[]
  email?: EmailMessage
  takeaway: string
}

export interface FormulaSlot {
  id: string
  label: string
  options: string[]
}

export type FormulaSegment =
  | { kind: 'fixed'; text: string; stress?: boolean }
  | { kind: 'slot'; slotId: string }

export interface SpokenFormula {
  id: string
  situation: string
  segments: FormulaSegment[]
  slots: FormulaSlot[]
  mouthCue: string
  cueId?: string
}

export interface LessonWorkspaceDemo {
  heading: string
  kind: 'slack-compare' | 'email-compare' | 'channel-morph' | 'call-xray' | 'call-contrast'
  setting?: 'room' | 'call' | 'desk' | 'client'
  // For team chat compare
  weakChannel?: string
  weakMessages?: SlackMessage[]
  strongChannel?: string
  strongMessages?: SlackMessage[]
  weakNote?: string
  strongNote?: string
  // For email-compare
  weakEmail?: EmailMessage
  strongEmail?: EmailMessage
  // For channel-morph
  variants?: ChannelShiftVariant[]
  // For spoken live conversation (call-xray & call-contrast)
  callTitle?: string
  participants?: CallParticipant[]
  groupCueId?: string
  turns?: DialogueTurn[]
  weakLabel?: string
  strongLabel?: string
  weakTurns?: DialogueTurn[]
  strongTurns?: DialogueTurn[]
  weakTakeaway?: string
  strongTakeaway?: string
}

export interface UsefulPhrase {
  id: string
  runs: InlineRun[]
  intent: string
  cueId?: string
}

export interface QuickContrastRow {
  insteadOf: string
  say: string
}

export interface JudgmentOption {
  id: string
  text: string
  correct: boolean
  feedback: string
}

export interface JudgmentQuestion {
  id: string
  kind: 'choice' | 'rewrite'
  context: string
  question: string
  options?: JudgmentOption[]
  sampleAnswer?: string
  checkKeywords?: string[]
  hint?: string
}

export interface BusinessLessonData {
  id: string
  partId: BusinessPartId
  title: string
  illustration: {
    src: string
    alt: string
    tone: 'a' | 'b'
  }
  ideaHeading: string
  ideaExplain: string
  heroes: HeroAnnotatedLine[]
  formulas?: SpokenFormula[]
  note: InlineRun[]
  workspaceDemo: LessonWorkspaceDemo
  phrases: UsefulPhrase[]
  contrasts: QuickContrastRow[]
  recapPoints: InlineRun[][]
  practice: JudgmentQuestion[]
}

export type LingoCategory =
  | 'deferral'
  | 'pushback'
  | 'meetings'
  | 'execution'
  | 'slack'
  | 'tension'

export interface LingoEntry {
  id: string
  phrase: string
  category: LingoCategory
  mode: 'decode' | 'chat-ok'
  subtext: string
  plainAlternative: string
  example: string
  caution: string
  cueId?: string
}

export type LexiconDepartment =
  | 'core'
  | 'finance'
  | 'sales'
  | 'operations'
  | 'product'
  | 'people'
  | 'contracts'

export interface LexiconEntry {
  id: string
  term: string
  department: LexiconDepartment
  mode: 'core' | 'specialist' | 'decode'
  meaning: string
  boundary: string
  example: string
  cueId?: string
}

export interface AmbiguityTrap {
  id: string
  term: string
  senses: {
    context: string
    meaning: string
    example: string
  }[]
  rule: string
}

export interface BusinessRoute {
  path: string
  page: string
  id: 'business'
  section?: 'home' | 'lesson' | 'lexicon' | 'lingo'
  lesson?: string
  mode?: 'study' | 'practice'
  tab?: 'lexicon' | 'traps'
}
