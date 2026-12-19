export const TOTAL_UNITS = 5;
export const TOTAL_SUBUNITS = 35;
export const TOTAL_LESSONS = 145;

export type UnitRoman = 'I' | 'II' | 'III' | 'IV' | 'V';
export type SupportLang = 'en' | 'ja' | 'ne' | 'zh' | 'ko';
export type LocalizedText = Record<SupportLang, string>;
export type LText = string | LocalizedText;
export type SectionAccent = 'blue' | 'teal' | 'purple' | 'warm';
export type PhraseRating = 'needs-work' | 'practicing' | 'comfortable';

export type AvatarKey = 'alex' | 'sam' | 'sara' | 'ben' | 'emma' | 'leo' | 'maya' | 'dan';

export type SpotSceneKey =
  | 'hello-wave'
  | 'reunion-smile'
  | 'self-intro-handshake'
  | 'group-intro-three'
  | 'listening-nod'
  | 'thinking-pause'
  | 'pardon-lean-in'
  | 'favor-empty-chair'
  | 'offer-carry-box'
  | 'choice-coffee-tea'
  | 'opinion-table-chat'
  | 'thank-you-cup'
  | 'compliment-smile'
  | 'excuse-vs-sorry'
  | 'goodbye-doorway-wave'
  | 'personality-trip-plan'
  | 'otc-aisle-consult'
  | 'rx-pickup-window'
  | 'morning-street' | 'afternoon-park' | 'evening-night' | 'group-gathering' | 'reunion-hug'
  | 'cafe-counter' | 'restaurant-table' | 'kitchen-cooking' | 'grocery-checkout'
  | 'office-desk' | 'meeting-board' | 'video-call' | 'phone-call' | 'texting-email'
  | 'transit-train' | 'airport-hotel' | 'directions-map' | 'doctor-clinic' | 'pharmacy-wellness'
  | 'gym-outdoors' | 'home-living' | 'home-repair' | 'bank-post-desk' | 'classroom-campus'
  | 'job-interview' | 'celebration-gift' | 'weather-elements' | 'apology-spill'
  | 'thinking-choice' | 'support-comfort';

export type SceneKey = SpotSceneKey;

export interface SectionZeroIntro {
  title: LText;
  paragraphs: LText[];
  reassurance?: LText;
  scene?: SpotSceneKey;
  sceneFraming?: 'spot' | 'framed';
  seed?: number;
}

export interface PhraseOption {
  id: string;
  en: string;
  spokenText: string;
  context: LText;
  meaning?: LText;
  replySample?: {
    en: string;
    spokenText: string;
    meaning?: LText;
  };
}

export interface PhraseShelfBlock {
  kind: 'phrase-shelf';
  id: string;
  title: LText;
  subtitle?: LText;
  scene?: SpotSceneKey;
  sceneFraming?: 'spot' | 'framed';
  seed?: number;
  options: PhraseOption[];
  note?: LText;
}

export interface CoupledQAPair {
  id: string;
  label?: LText;
  question: {
    en: string;
    spokenText: string;
    who?: string;
    avatar?: AvatarKey;
    meaning?: LText;
  };
  reply: {
    en: string;
    spokenText: string;
    who?: string;
    avatar?: AvatarKey;
    meaning?: LText;
  };
  altReply?: {
    en: string;
    spokenText: string;
    tag?: LText;
    meaning?: LText;
  };
  tip: LText;
}

export interface QAPairsBlock {
  kind: 'qa-pairs';
  id: string;
  title: LText;
  subtitle?: LText;
  scene?: SpotSceneKey;
  sceneFraming?: 'spot' | 'framed';
  seed?: number;
  pairs: CoupledQAPair[];
  note?: LText;
}

export interface GuideComparisonItem {
  id: string;
  badge: LText;
  tone: 'good' | 'caution' | 'neutral';
  en: string;
  spokenText: string;
  replyEn?: string;
  replySpokenText?: string;
  explanation: LText;
}

export interface GuideCalloutBlock {
  kind: 'guide-callout';
  id: string;
  title: LText;
  body: LText;
  scene?: SpotSceneKey;
  sceneFraming?: 'spot' | 'framed';
  seed?: number;
  items?: GuideComparisonItem[];
  note?: LText;
}

export interface FlowChoiceItem {
  id: string;
  en: string;
  spokenText: string;
  cue: LText;
  meaning?: LText;
}

export interface FlowGroup {
  id: string;
  label: LText;
  items: FlowChoiceItem[];
}

export interface InteractiveFlowBlock {
  kind: 'flow-card';
  id: string;
  title: LText;
  promptSide: { heading: LText; groups: FlowGroup[] };
  replySide: {
    heading: LText;
    answerGroups: FlowGroup[];
    followUpLabel?: LText;
    followUps: FlowChoiceItem[];
  };
  builderLabel: LText;
  note?: LText;
}

export interface SituationTablePhrase {
  id: string;
  en: string;
  spokenText: string;
  meaning?: LText;
}

export interface SituationTableRow {
  situation: LText;
  phrases: SituationTablePhrase[];
  tip: LText;
}

export interface SituationTableBlock {
  kind: 'situation-table';
  id: string;
  title: LText;
  columns: [LText, LText, LText];
  rows: SituationTableRow[];
  note?: LText;
}

export interface ClusterPhraseLine {
  id: string;
  en: string;
  spokenText: string;
  tag?: LText;
  meaning?: LText;
}

export interface PhraseExchangeCluster {
  id: string;
  situation: LText;
  promptSpeaker?: 'them' | 'you';
  promptRole?: LText;
  replyRole?: LText;
  prompts: ClusterPhraseLine[];
  replies: ClusterPhraseLine[];
  tip?: LText;
}

export interface PhraseClustersBlock {
  kind: 'phrase-clusters';
  id: string;
  title: LText;
  clusters: PhraseExchangeCluster[];
  inlineVocab?: VocabCardItem[];
  vocabTopicSlug?: string;
  note?: LText;
}

export type NuanceHighlightColor = 'blue' | 'amber' | 'mint';

export interface NuanceBreakdownItem {
  /** Exact substring in the English dialogue line to color-code */
  phrase: string;
  /** Soft pastel highlight color connecting the sentence phrase to this explanation */
  color: NuanceHighlightColor;
  /** Short, natural explanation of meaning and tone (no em-dashes) */
  note: LText;
  /** Transferable everyday English example in a different situation */
  example?: string;
  /** Optional localized translation of the transferable example */
  exampleMeaning?: LText;
}

export interface ConversationTurn {
  id: string;
  who: string;
  avatar?: AvatarKey;
  side: 'left' | 'right';
  speakerIndex: number;
  en: string;
  spokenText: string;
  highlights?: string[];
  meaning?: LText;
  /** Optional warm friend-voice annotation explaining why the speaker phrased this line that way */
  nuance?: LText;
  /** Whole-sentence color-coded phrase breakdown shown in the floating Nuance card */
  nuanceItems?: NuanceBreakdownItem[];
}

export interface EmailMessageItem {
  id: string;
  from: string;
  to?: string;
  subject: string;
  body: string;
  spokenText: string;
  highlights?: string[];
  meaning?: LText;
}

export interface ConversationCardBlock {
  kind: 'conversation';
  id: string;
  mode: 'spoken' | 'email-thread';
  title: LText;
  storyPart?: LText;
  setting?: LText;
  scene?: SpotSceneKey;
  sceneFraming?: 'spot' | 'framed';
  seed?: number;
  turns: ConversationTurn[];
  emails?: EmailMessageItem[];
  reassurance?: LText;
  note?: LText;
}

export interface VocabCardItem {
  id: string;
  en: string;
  spokenText: string;
  meaning: LText;
  example?: string;
  exampleSpokenText?: string;
  exampleUnderline?: string;
}

export interface VocabCardsBlock {
  kind: 'vocab-cards';
  id: string;
  title: LText;
  topicSlug?: string;
  upfrontCount?: number;
  items: VocabCardItem[];
  note?: LText;
}

export interface VocabPrepItem {
  id: string;
  en: string;
  spokenText: string;
  shortGloss?: LText;
  meaning: LText;
  usageNote?: LText;
  example: string;
  exampleSpokenText?: string;
  exampleUnderline?: string;
}

export interface VocabPrepGroup {
  id: string;
  title: LText;
  items: VocabPrepItem[];
}

export interface VocabPrepBlock {
  kind: 'vocab-prep';
  id: string;
  title: LText;
  topicSlug?: string;
  groups: VocabPrepGroup[];
  note?: LText;
}

export type StudyBlock =
  | PhraseShelfBlock
  | QAPairsBlock
  | GuideCalloutBlock
  | InteractiveFlowBlock
  | SituationTableBlock
  | PhraseClustersBlock
  | VocabCardsBlock
  | VocabPrepBlock
  | ConversationCardBlock;

export interface StudySection {
  id: string;
  number: string;
  title: LText;
  shortTitle: LText;
  lead: LText;
  accent: SectionAccent;
  phraseScene?: SpotSceneKey;
  phraseSceneCaption?: LText;
  phraseSeed?: number;
  blocks: StudyBlock[];
}

export interface PracticePhraseItem {
  id: string;
  en: string;
  spokenText: string;
  practiceKind?: 'phrase' | 'vocab';
  vocabWord?: string;
  vocabWordSpoken?: string;
  vocabShortGloss?: LText;
  vocabMeaningEn?: string;
  vocabTopicSlug?: string;
  exampleUnderline?: string;
  coupledReply?: {
    en: string;
    spokenText: string;
  };
  sectionNumber: string;
  sectionLabel: LText;
  contextCue: LText;
  meaning?: LText;
  scene?: SpotSceneKey;
  seed?: number;
  isCoreStarter: boolean;
}

export interface SituationalQuestion {
  id: string;
  prompt: LText;
  options: string[];
  correctIndex: number;
  explanation: LText;
  /** Optional per-option explanations (parallel to options[]) explaining why each choice works or feels off. */
  optionExplanations?: LText[];
}

export interface AdjacentLessonLink {
  lessonNumber: number;
  title: string;
  localizedTitle?: LocalizedText;
}

export interface LessonData {
  lessonNumber: number;
  slug: string;
  title: string;
  localizedTitle?: LocalizedText;
  unitRoman: UnitRoman;
  unitTitle: string;
  localizedUnitTitle?: LocalizedText;
  subunitLetter: string;
  subunitTitle: string;
  localizedSubunitTitle?: LocalizedText;
  goal: LText;
  isGoldStandard?: boolean;
  sectionZero: SectionZeroIntro;
  sections: StudySection[];
  practicePhrases: PracticePhraseItem[];
  situationalQuestions: SituationalQuestion[];
  prevLesson: AdjacentLessonLink | null;
  nextLesson: AdjacentLessonLink | null;
}

export interface ManifestLessonMeta {
  lessonNumber: number;
  title: string;
  localizedTitle?: LocalizedText;
  goal: string;
  localizedGoal?: LocalizedText;
  phraseCount: number;
  isGoldStandard?: boolean;
}

export interface ManifestSubunitMeta {
  letter: string;
  title: string;
  localizedTitle?: LocalizedText;
  canDo: string;
  localizedCanDo?: LocalizedText;
  lessonStart: number;
  lessonEnd: number;
  lessons: ManifestLessonMeta[];
}

export interface ManifestUnitMeta {
  roman: UnitRoman;
  title: string;
  localizedTitle?: LocalizedText;
  summary: string;
  localizedSummary?: LocalizedText;
  lessonStart: number;
  lessonEnd: number;
  subunits: ManifestSubunitMeta[];
}

export interface ManifestData {
  courseTitle: string;
  localizedCourseTitle?: LocalizedText;
  totalUnits: number;
  totalSubunits: number;
  totalLessons: number;
  totalPhrases: number;
  units: ManifestUnitMeta[];
}

export interface SearchEntry {
  lessonNumber: number;
  unitRoman: UnitRoman;
  subunitLetter: string;
  lessonTitle: string;
  localizedTitle?: LocalizedText;
  localizedGoal?: LocalizedText;
  isGoldStandard?: boolean;
  sectionTitles: string[];
  localizedSectionTitles?: LocalizedText[];
  samplePhrases: string[];
}
