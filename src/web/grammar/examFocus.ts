// Curated high-impact exam subsets out of Artico Essential Grammar's 175 chapters.
// Skips A1/A2 basics (001-075) so IELTS and TOEIC learners can toggle directly onto
// the exact chapters that move exam scores fastest, or toggle off for all 175 chapters.

import { GRAMMAR_CHAPTERS } from './curriculum.ts'
import type { GrammarChapterMeta } from './types.ts'

export type GrammarExamFocus = 'ielts' | 'toeic'

// 32 curated IELTS focus chapters: Task 1 data/comparisons/passives/projections,
// Task 2 complex clauses/hedging/inversion/cohesion, and Reading/Writing accuracy.
export const IELTS_GRAMMAR_IDS = [
  '076', // Fractions, decimals, and percentages (Task 1 & Listening)
  '082', // Big vs. small gaps in comparisons (Task 1)
  '091', // General vs. specific the (Writing accuracy)
  '106', // Present passive for processes (Task 1)
  '109', // Unlikely "what ifs" (Task 2 & Speaking)
  '110', // because / because of, although / despite (Task 1 & 2)
  '112', // Defining who / that (Task 2)
  '113', // Bonus details between commas: who / which (Task 2)
  '116', // Past passive (Task 1 past maps)
  '128', // Leading with It is ... that / To... (Task 2)
  '131', // Measured forecasts: be likely / unlikely to (Task 1 & 2)
  '132', // Formal linkers: however, therefore, consequently (Task 2)
  '134', // as ... as, half as, nowhere near as (Task 1)
  '135', // Linked changes: The more ..., the better (Task 2)
  '136', // Ballpark figures: roughly, just under, well over (Task 1)
  '137', // Passive across time: is being / has been / will be (Task 1 maps)
  '138', // Precautions and conditions: in case, as long as, provided that (Task 2)
  '145', // Formal goals: in order (not) to, so that (Task 2)
  '146', // Past hypotheticals & Had we known... (Task 2)
  '149', // few / a few, little / a little, fewer / less (Reading & Task 1)
  '151', // Mixed past choice -> present result (Task 2)
  '153', // Impersonal reporting: It is said / known to be (Task 2 & Reading)
  '154', // Policy passives: must be approved, should have been (Task 2)
  '155', // Softening claims: seems to, tends to, arguably (Task 2 hedging)
  '156', // Front-loaded emphasis: Never have I..., Not only... (Band 8 range)
  '158', // Trimming who / which + whole-clause ", which" comments (Band 8)
  '159', // where, when, whereby, whose, both of which (Task 1 & 2)
  '160', // Trimmed -ing / -ed descriptions right after a noun (Task 1 & 2)
  '164', // Uncountable academic nouns: advice, progress, information (Accuracy)
  '166', // Future deadlines: By 2030, ... will have done (Task 1 forecasts)
  '169', // Swapping repeats: that of / those of, one / ones (Task 1 & 2)
  '173', // Tricky subject-verb matching: of-phrases, a vs. the number of (Accuracy)
] as const

// 32 curated TOEIC focus chapters: Part 5/6 word forms, prepositions vs. conjunctions,
// time anchors, passives/Part 1 photo states, pronouns, and workplace notices.
export const TOEIC_GRAMMAR_IDS = [
  '077', // Deadlines & time stretches: by / until, during / while, for (Part 5 & 7)
  '082', // Big vs. small comparison gaps: slightly / much / far (Part 5)
  '084', // Feelings vs. causes: -ed vs. -ing (Part 5)
  '086', // Prefixes & suffixes: un-, dis-, im-, re-, mis-, -ful, -less (Part 5)
  '087', // Word endings: noun vs. describing word vs. -ly (Part 5 #1 pattern)
  '089', // Duration up to now: have been -ing, for / since (Part 5)
  '092', // Two choices: both, either, neither (Part 5)
  '093', // another, other, the other, others (Part 5)
  '094', // myself to themselves (Part 5 pronoun slot)
  '097', // Verbs followed by -ing vs. to (Part 5)
  '100', // Workplace rules: must / have to, must not, don't have to (Part 7)
  '106', // Present passive: is / are + third form (Part 1 & 5)
  '107', // Real future conditions: If / Unless + present, will (Part 5)
  '108', // Time clauses: when / as soon as + present for future (Part 5)
  '110', // because vs. because of, although vs. despite (Part 5 #2 pattern)
  '112', // Pinpointing who / that (Part 5)
  '116', // Past passive: was / were + third form (Part 5 & 7)
  '123', // Requests & reminders: asked / reminded / warned + person + to (Part 3 & 5)
  '125', // Polite indirect questions: Could you tell me..., if / whether (Part 2 & 7)
  '132', // Formal connectors: however, therefore, consequently, in addition (Part 6)
  '137', // Passive across time: is being repaired, has been done, will be opened (Part 1 & 5)
  '138', // in case vs. if, as long as, provided that (Part 5)
  '139', // -ing after before / without / instead of / look forward to (Part 5)
  '140', // make / let + plain vs. ask / allow + person + to (Part 5)
  '146', // Past ifs & formal Had we known... (Part 5)
  '148', // Fixed word + small-word pairs: responsible for, increase in (Part 5)
  '149', // few / a few, little / a little, fewer / less (Part 5 & 7)
  '154', // Policy passives: must be approved, should have been told (Part 5 & 7)
  '159', // where, when, whereby, whose, both of which (Part 5)
  '160', // Trimmed -ing / -ed clauses: Tickets bought online... (Part 5)
  '166', // Future deadlines: By Friday, we will have sent... (Part 5)
  '173', // Tricky subject-verb matching: of-phrases, a vs. the number of (Part 5)
] as const

const IELTS_SET = new Set<string>(IELTS_GRAMMAR_IDS)
const TOEIC_SET = new Set<string>(TOEIC_GRAMMAR_IDS)

export function getExamFocusSet(focus: GrammarExamFocus): ReadonlySet<string> {
  return focus === 'ielts' ? IELTS_SET : TOEIC_SET
}

export function getExamFocusChapters(focus: GrammarExamFocus): GrammarChapterMeta[] {
  const set = getExamFocusSet(focus)
  return GRAMMAR_CHAPTERS.filter((ch) => set.has(ch.id))
}
