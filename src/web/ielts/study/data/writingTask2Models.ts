import type { Task2EssayModel, Task2EssayType } from '../types'
import { TASK2_ESSAYS_PART_A } from './writingTask2PartA'
import { TASK2_ESSAYS_PART_B } from './writingTask2PartB'

export interface Task2TypeBlueprint {
  id: Task2EssayType
  label: string
  promptSignals: string
  introMove: string
  body1Move: string
  body2Move: string
  conclusionMove: string
}

export const TASK2_ESSAY_MODELS: Task2EssayModel[] = [
  ...TASK2_ESSAYS_PART_A,
  ...TASK2_ESSAYS_PART_B,
]

export const TASK2_TYPE_BLUEPRINTS: Task2TypeBlueprint[] = [
  {
    id: 'opinion',
    label: 'Opinion (Agree / Disagree)',
    promptSignals: 'To what extent do you agree or disagree? / Do you agree or disagree?',
    introMove:
      'Paraphrase the statement, then give a clear, direct position (fully agree, fully disagree, or a clearly defined partial stance).',
    body1Move:
      'Present your strongest reason, explain how it works, and ground it with a concrete real-world or everyday example.',
    body2Move:
      'Develop a second distinct reason (or acknowledge and rebut the main counterargument if taking a qualified stance).',
    conclusionMove:
      'Restate your thesis and core reasons in fresh wording without introducing any new arguments.',
  },
  {
    id: 'discussion',
    label: 'Discussion (Both Views + Opinion)',
    promptSignals: 'Discuss both these views and give your own opinion.',
    introMove:
      'Paraphrase both views neutrally, then declare your own opinion immediately so your position is clear from paragraph one.',
    body1Move:
      'Explain the view you find weaker fairly in third-person framing ("Supporters argue...") before noting its key limitation.',
    body2Move:
      'Develop the view you agree with in full depth, showing clearly why its logic and evidence are stronger.',
    conclusionMove:
      'Acknowledge the opposing viewpoint briefly, then reaffirm your own verdict decisively.',
  },
  {
    id: 'adv-disadv',
    label: 'Advantages & Disadvantages (Outweigh)',
    promptSignals: 'Do the advantages outweigh the disadvantages? / Is this a positive or negative trend?',
    introMove:
      'Paraphrase the trend, then state an explicit qualitative judgement about which side carries greater weight (and any key condition).',
    body1Move:
      'Present the weaker side fairly first, then add a closing qualification showing why its gains or harms are limited.',
    body2Move:
      'Develop the stronger, outweighing side with full explanation and concrete examples to justify your verdict.',
    conclusionMove:
      'Summarise both sides concisely and restate which side outweighs the other with no new ideas.',
  },
  {
    id: 'problem-solution',
    label: 'Problem & Solution',
    promptSignals: 'What problems/causes does this create, and what practical measures can address it?',
    introMove:
      'Paraphrase the issue, then preview both the main problems (or causes) and the practical solutions in one clear thesis sentence.',
    body1Move:
      'Develop 2 linked problems or root causes; explain how each unfolds and illustrate with concrete consequences.',
    body2Move:
      'Match solutions directly to Body 1 using Actor + Action + Mechanism (who acts, what they do, and why it works).',
    conclusionMove:
      'Recap the core problems or causes and the practical measures in fresh wording, avoiding vague slogans.',
  },
  {
    id: 'two-part',
    label: 'Two-Part Direct Question',
    promptSignals: 'Two distinct questions in one prompt (e.g. Why is this happening? + Positive/negative or What impact?).',
    introMove:
      'Paraphrase the topic, then answer BOTH questions concisely in your thesis sentence so neither task is left hanging.',
    body1Move:
      'Dedicate the entire paragraph to Question 1 with 1 or 2 fully developed reasons, explanations, and grounded examples.',
    body2Move:
      'Dedicate the entire paragraph to Question 2 with an explicit judgement or impact analysis, including any realistic nuance.',
    conclusionMove:
      'Restate your direct answers to both questions cleanly in two crisp sentences with zero new arguments.',
  },
]
