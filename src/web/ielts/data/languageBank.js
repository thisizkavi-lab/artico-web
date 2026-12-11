/**
 * Searchable Language & Criteria Reference Bank for Artico IELTS v2.
 *
 * Cleanly resurfaces our curated precision concept distinctions, collocation
 * patterns, and grammar repairs from wordBanks.js (previously 100% unreachable),
 * paired with Task 1 visual language, Speaking discourse frames, and official
 * Band Descriptor summaries.
 */
import {
  commonConcepts50,
  vocabPatterns59,
  grammarRepairs19,
  registerExpressions10,
} from '../../ielts-study/wordBanks.js'

export const PRECISION_CONCEPTS = commonConcepts50.map((item) => ({
  id: `concept-${item.no}`,
  headword: item.concept,
  detail: item.notes.replace(/\*\*/g, ''),
  category: 'Precision Distinctions',
}))

export const COLLOCATION_PATTERNS = vocabPatterns59.map((item, idx) => ({
  id: `pattern-${idx + 1}`,
  headword: item.pattern || item.expression || item.phrase || `Pattern ${idx + 1}`,
  detail: [
    item.meaning || item.use || item.function || item.notes || '',
    item.example ? `Example: ${item.example}` : '',
    item.watchOut || item.caution ? `Watch out: ${item.watchOut || item.caution}` : '',
  ]
    .filter(Boolean)
    .join(' ')
    .replace(/\*\*/g, ''),
  category: 'Collocations & Patterns',
}))

export const GRAMMAR_REPAIRS = grammarRepairs19.map((item, idx) => ({
  id: `grammar-${idx + 1}`,
  headword: item.pattern || item.issue || item.error || item.topic || `Repair ${idx + 1}`,
  detail: [
    item.weak || item.before ? `Weak: ${item.weak || item.before}` : '',
    item.repaired || item.after || item.fixed ? `Clear: ${item.repaired || item.after || item.fixed}` : '',
    item.rule || item.notes || item.why || '',
  ]
    .filter(Boolean)
    .join(' | ')
    .replace(/\*\*/g, ''),
  category: 'Grammar Repairs',
}))

export const REGISTER_GUIDE = registerExpressions10.map((item, idx) => ({
  id: `register-${idx + 1}`,
  headword: item.informal || item.spoken || item.concept || `Register ${idx + 1}`,
  detail: [
    item.formal || item.academic ? `Academic/Formal: ${item.formal || item.academic}` : '',
    item.notes || item.context || '',
  ]
    .filter(Boolean)
    .join(' | ')
    .replace(/\*\*/g, ''),
  category: 'Register & Tone',
}))

export const TASK1_VISUAL_FRAMES = [
  {
    id: 't1-trend-up',
    headword: 'Upward Trends (Dynamic Charts)',
    detail: 'rose steadily from X to Y | climbed sharply after 2015 | peaked at X% in 2021 | experienced a fourfold increase | overtook Category B in 2018. Avoid informal hype verbs like "skyrocketed".',
    category: 'Task 1 Visual Language',
  },
  {
    id: 't1-trend-down',
    headword: 'Downward & Stable Trends',
    detail: 'declined gradually over the period | dropped sharply by nearly a third | levelled off at around 40% | fluctuated modestly between 12% and 18% | remained virtually unchanged.',
    category: 'Task 1 Visual Language',
  },
  {
    id: 't1-proportions',
    headword: 'Proportions, Multipliers & Comparisons',
    detail: 'accounted for just over a quarter (27%) | represented the largest single share | was nearly twice as high as | stood at roughly half the figure for | by contrast, Category D made up a marginal 4%.',
    category: 'Task 1 Visual Language',
  },
  {
    id: 't1-process',
    headword: 'Process & Cycle Sequencing (Passive Voice)',
    detail: 'In the initial stage, raw material is sorted and washed | Once dried, the mixture passes into a kiln where it is heated to 900 C | Subsequently, the cooled sheets are cut to size before being packaged.',
    category: 'Task 1 Visual Language',
  },
  {
    id: 't1-maps',
    headword: 'Map Transformations & Spatial Positions',
    detail: 'was demolished to make way for | was converted into a pedestrian plaza | expanded eastward along the riverfront | directly north of the main entrance | adjacent to the former warehouse | remained intact.',
    category: 'Task 1 Visual Language',
  },
  {
    id: 't1-projections',
    headword: 'Future Projections on Charts/Maps',
    detail: 'is projected to reach 62% by 2035 | is forecast to decline steadily | under the proposed redevelopment, the car park will be replaced by green space. Never state future estimates as confirmed facts.',
    category: 'Task 1 Visual Language',
  },
]

export const SPEAKING_DISCOURSE_FRAMES = [
  {
    id: 'sp-think',
    headword: 'Natural Content-Thinking Frames (Not Memorised Fillers)',
    detail: 'That is a good question; I have not actually thought about it from that angle before... | Off the top of my head, the main factor is probably... | It depends slightly on the situation, because...',
    category: 'Speaking Discourse',
  },
  {
    id: 'sp-extend',
    headword: 'Part 1 Crisp Extension (Reason + Contrast)',
    detail: 'I tend to prefer X, mainly because... | Having said that, on weekends I usually switch to... | A good example of that was last month when...',
    category: 'Speaking Discourse',
  },
  {
    id: 'sp-part2-arc',
    headword: 'Part 2 Timeline Transitions',
    detail: 'This happened back when I was... | What made it stand out right away was... | Looking back on it now, the reason it stayed with me is...',
    category: 'Speaking Discourse',
  },
  {
    id: 'sp-part3-society',
    headword: 'Part 3 Societal Framing (Breaking the Personal Anecdote Trap)',
    detail: 'Across older generations, people tended to..., whereas younger workers often... | From a broader economic perspective, the trade-off is... | One unintended side effect of this shift is that...',
    category: 'Speaking Discourse',
  },
  {
    id: 'sp-paraphrase',
    headword: 'Graceful Self-Repair When a Word Slips',
    detail: 'I cannot recall the exact technical name, but it is the piece of equipment that... | Or to put it more simply, it helps residents... Keep moving instead of freezing in silence.',
    category: 'Speaking Discourse',
  },
]

export const LANGUAGE_BANK_TABS = [
  { id: 'concepts', label: 'Precision Distinctions', items: PRECISION_CONCEPTS },
  { id: 'collocations', label: 'Collocations & Patterns', items: COLLOCATION_PATTERNS },
  { id: 'task1', label: 'Task 1 Visual Language', items: TASK1_VISUAL_FRAMES },
  { id: 'speaking', label: 'Speaking Discourse', items: SPEAKING_DISCOURSE_FRAMES },
  { id: 'grammar', label: 'Grammar Repairs', items: GRAMMAR_REPAIRS },
  { id: 'register', label: 'Register & Tone', items: REGISTER_GUIDE },
]
