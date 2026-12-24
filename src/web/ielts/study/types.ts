// Shared TypeScript schemas for the rebuilt Artico IELTS Study v3 experience.

export type CriterionTag = 'ta' | 'tr' | 'cc' | 'lr' | 'gra' | 'fc' | 'pr' | 'cue' | 'trap' | 'ans'

export interface TextAnnotation {
  phrase: string
  tag: CriterionTag
  note: string
}

export interface AnnotatedParagraph {
  role: string
  text: string
  annotations: TextAnnotation[]
}

export interface MethodStep {
  step: string
  timing?: string
  title: string
  detail: string
}

export interface SkillMethodPlaybook {
  skill: 'listening' | 'reading' | 'writing-ac' | 'writing-gt' | 'speaking'
  headline: string
  lead: string
  timeBudget: Array<{ label: string; minutes: string; share: number }>
  steps: MethodStep[]
  avoid: string[]
}

export interface PartPlaybook {
  skill: 'listening' | 'reading' | 'reading-gt' | 'writing-ac' | 'writing-gt' | 'speaking'
  part: number
  timing: string
  goal: string
  steps: MethodStep[]
}

export interface ListeningWalkthroughItem {
  number: number
  format: string
  prompt: string
  answer: string
  accepted?: string[]
  distractor: string
  why: string
  cuePhrase: string
}

export interface ListeningWalkthrough {
  id: string
  part: 1 | 2 | 3 | 4
  title: string
  context: string
  accent: string
  audioId: string
  preReadHint: string
  transcript: Array<{
    speaker: string
    text: string
    annotations?: TextAnnotation[]
  }>
  items: ListeningWalkthroughItem[]
}

export interface ReadingWalkthroughItem {
  number: number
  format: string
  prompt: string
  options?: string[]
  answer: string
  paragraphLabel: string
  evidenceQuote: string
  why: string
  trapNote: string
}

export interface ReadingWalkthrough {
  id: string
  track: 'academic' | 'gt'
  part: 1 | 2 | 3
  title: string
  formatFocus: string
  methodSteps: string[]
  paragraphs: Array<{
    label: string
    text: string
    annotations?: TextAnnotation[]
  }>
  items: ReadingWalkthroughItem[]
}

export interface LexiconHighlight {
  phrase: string
  note: string
}

export type Task1VisualType = 'line' | 'bar' | 'pie' | 'table' | 'process' | 'map' | 'mixed'

export interface Task1AcademicModel {
  id: string
  visualType: Task1VisualType
  typeLabel: string
  title: string
  prompt: string
  visual: Record<string, unknown>
  plan: {
    visualJob: string
    overviewPoints: [string, string]
    body1Grouping: string
    body2Grouping: string
    tenseAndUnits: string
  }
  paragraphs: AnnotatedParagraph[]
  lexicon: LexiconHighlight[]
  avoidTrap: string
}

export type GtRegister = 'formal' | 'semi-formal' | 'informal'

export interface Task1GtLetterModel {
  id: string
  register: GtRegister
  registerLabel: string
  purpose: string
  title: string
  scenario: string
  bullets: [string, string, string]
  plan: {
    salutation: string
    signOff: string
    toneRule: string
    bulletMap: [string, string, string]
  }
  paragraphs: AnnotatedParagraph[]
  lexicon: LexiconHighlight[]
  avoidTrap: string
}

export type Task2EssayType =
  | 'opinion'
  | 'discussion'
  | 'adv-disadv'
  | 'problem-solution'
  | 'two-part'

export interface Task2EssayModel {
  id: string
  essayType: Task2EssayType
  typeLabel: string
  theme: string
  title: string
  prompt: string
  analysis: {
    broadTopic: string
    microTopic: string
    instruction: string
    trapIfMisread: string
  }
  plan: {
    position: string
    body1Idea: string
    body1Example: string
    body2Idea: string
    body2Example: string
  }
  paragraphs: AnnotatedParagraph[]
  lexicon: LexiconHighlight[]
}

export interface SpeakingAnnotatedAnswer {
  text: string
  annotations: TextAnnotation[]
  phrases: LexiconHighlight[]
  audioId?: string
}

export interface SpeakingPart1Question {
  id: string
  question: string
  strategyHint: string
  model: SpeakingAnnotatedAnswer
}

export interface SpeakingPart1Topic {
  id: string
  topic: string
  questions: SpeakingPart1Question[]
}

export interface SpeakingPart2Card {
  id: string
  archetype: string
  title: string
  prompt: string
  bullets: string[]
  roundingOff: string
  oneMinNotes: {
    coreChoice: string
    pastAnchor: string
    presentDetail: string
    futureReflection: string
    triggerWords: string[]
  }
  model: SpeakingAnnotatedAnswer
}

export interface SpeakingPart3Question {
  id: string
  question: string
  thinkingMove: string
  model: SpeakingAnnotatedAnswer
}

export interface SpeakingPart3Set {
  id: string
  theme: string
  questions: SpeakingPart3Question[]
}
