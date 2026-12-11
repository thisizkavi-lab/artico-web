// Deterministic, transparent client-side mechanical writing diagnostics for Artico's
// Academic & Research Writing course.
//
// HONESTY GUARANTEE:
// This module performs purely mechanical surface checks (counts, sentence length,
// known clutter phrases, verb-burial nominalization pairs, Kobak et al. 2025 empirical
// LLM excess-style markers, overclaiming absolutes, heuristic passive voice, and calibrated
// hedges). It NEVER emits fake "AI quality scores", "readability grades", or charisma ratings,
// and cannot evaluate scientific validity, statistical correctness, or originality.

export const DIAGNOSTIC_TRANSPARENCY_NOTE =
  'Mechanical surface check only: counts words, sentence length, common clutter, verb-burial phrases, empirical AI excess vocabulary (Kobak et al., 2025), absolute claims, heuristic passive constructions, and calibrated hedges. It cannot judge scientific validity, data accuracy, or argument logic.'

const CLUTTER_RULES = [
  { label: 'in order to', regex: /\bin order to\b/gi, suggestion: 'to' },
  { label: 'due to the fact that', regex: /\bdue to the fact that\b/gi, suggestion: 'because' },
  { label: 'it is important to note that', regex: /\bit is important to note that\b/gi, suggestion: 'delete opener; place the key claim in the Stress Position' },
  { label: 'it is interesting to note that', regex: /\bit is interesting to note that\b/gi, suggestion: 'delete opener; let the finding carry interest directly' },
  { label: 'a large number of', regex: /\ba large number of\b/gi, suggestion: 'many (or state exact n)' },
  { label: 'for the purpose of', regex: /\bfor the purpose of\b/gi, suggestion: 'to / for' },
  { label: 'in the event that', regex: /\bin the event that\b/gi, suggestion: 'if' },
  { label: 'at this point in time', regex: /\bat this point in time\b/gi, suggestion: 'now / currently' },
  { label: 'each and every', regex: /\beach and every\b/gi, suggestion: 'each / every' },
  { label: 'completely eliminate', regex: /\bcompletely eliminate(?:s|d)?\b/gi, suggestion: 'eliminate' },
  { label: 'basic fundamentals', regex: /\bbasic fundamentals\b/gi, suggestion: 'fundamentals' },
  { label: 'past history', regex: /\bpast history\b/gi, suggestion: 'history' },
  { label: 'prior to', regex: /\bprior to\b/gi, suggestion: 'before' },
  { label: 'subsequent to', regex: /\bsubsequent to\b/gi, suggestion: 'after' },
  { label: 'has the ability to', regex: /\b(?:has|have|had) the ability to\b/gi, suggestion: 'can / could' },
  { label: 'plays a pivotal role in', regex: /\bplay(?:s|ed)? a pivotal role in\b/gi, suggestion: 'specify the exact mechanism (e.g., mediates, regulates, drives)' },
]

// Empirical excess-style vocabulary documented in Kobak, Gonzalez-Marquez, Horvat, & Lause (2025),
// "Delving into LLM-assisted writing in biomedical publications through excess vocabulary",
// Science Advances 11(27): eadt3813 (DOI 10.1126/sciadv.adt3813), alongside Liang et al. (2025).
const AI_EXCESS_WORDS = [
  'delve',
  'delves',
  'delving',
  'tapestry',
  'intricate',
  'meticulous',
  'meticulously',
  'underscores',
  'pivotal',
  'realm',
  'testament',
  'multifaceted',
  'noteworthy',
  'groundbreaking',
  'showcasing',
  'leveraging',
  'fostering',
  'boasts',
  'elucidate',
]

const AI_EXCESS_RULES = AI_EXCESS_WORDS.map((word) => ({
  label: word,
  regex: new RegExp(`\\b${word}\\b`, 'gi'),
  note: 'High-excess LLM style marker (Kobak et al., 2025, Science Advances); verify whether a concrete domain verb or mechanism is clearer.',
}))

const ABSOLUTE_RULES = [
  { label: 'clearly proves', regex: /\bclearly proves?\b/gi, note: 'Empirical data support or corroborate hypotheses; reserve "prove" for formal mathematics.' },
  { label: 'proves', regex: /(?<!\bclearly\s)\bproves\b/gi, note: 'Overclaiming in empirical science; consider "demonstrates" (controlled perturbation) or "supports / indicates".' },
  { label: 'proved', regex: /(?<!\bclearly\s)\bproved\b/gi, note: 'Reserve "proved" for formal deductive proofs; empirical results support, confirm, or fail to falsify.' },
  { label: 'undeniably', regex: /\bundeniably\b/gi, note: 'Rhetorical booster substituting emphasis for evidence; let effect size and CI carry weight.' },
  { label: 'indisputably', regex: /\bindisputably\b/gi, note: 'Absolute booster that invites immediate peer-review skepticism.' },
  { label: 'always', regex: /\balways\b/gi, note: 'Universal quantifier; check whether "consistently", "predominantly", or a stated boundary condition is more accurate.' },
  { label: 'never', regex: /\bnever\b/gi, note: 'Universal negative; verify whether a bounded scope ("not observed within...") is safer.' },
  { label: 'obviously', regex: /\bobviously\b/gi, note: 'Dismissive intensifier that substitutes assertion for an explicit logical warrant.' },
  { label: 'definitely', regex: /\bdefinitely\b/gi, note: 'Informal absolute adverb; calibrate with exact confidence intervals or design scope.' },
  { label: '100%', regex: /(?:^|[^\w])100%(?=$|[^\w])/g, note: 'Verify whether 100% is an exact observed count (e.g., 12/12 samples) rather than rhetorical exaggeration.' },
  { label: 'all researchers agree', regex: /\ball researchers agree\b/gi, note: 'Overstated consensus; specify the converging body of literature with citations.' },
  { label: 'irrefutable', regex: /\birrefutable\b/gi, note: 'Empirical findings remain revisable; prefer "robust", "converging", or "replicated".' },
]

const NOMINALIZATION_RULES = [
  { label: 'made a decision', regex: /\b(?:make|makes|made) a decision\b/gi, suggestion: 'decide / decided' },
  { label: 'conducted an analysis', regex: /\b(?:conduct|conducts|conducted) an analysis\b/gi, suggestion: 'analyze / analyzed' },
  { label: 'performed an evaluation', regex: /\b(?:perform|performs|performed) an evaluation\b/gi, suggestion: 'evaluate / evaluated' },
  { label: 'reached a conclusion', regex: /\b(?:reach|reaches|reached) a conclusion\b/gi, suggestion: 'conclude / concluded' },
  { label: 'gave a demonstration', regex: /\b(?:give|gives|gave) a demonstration\b/gi, suggestion: 'demonstrate / demonstrated' },
  { label: 'achieved a reduction', regex: /\b(?:achieve|achieves|achieved) a reduction\b/gi, suggestion: 'reduce / reduced' },
  { label: 'led to an improvement', regex: /\b(?:lead|leads|led) to an improvement\b/gi, suggestion: 'improve / improved' },
  { label: 'showed an increase', regex: /\b(?:show|shows|showed) an increase\b/gi, suggestion: 'increase / increased' },
  { label: 'provided an explanation', regex: /\b(?:provide|provides|provided) an explanation\b/gi, suggestion: 'explain / explained' },
  { label: 'had an impact on', regex: /\b(?:have|has|had) an impact on\b/gi, suggestion: 'affect / alter / influence' },
  { label: 'caused a disruption', regex: /\b(?:cause|causes|caused) a disruption\b/gi, suggestion: 'disrupt / disrupted' },
]

const HEDGE_RULES = [
  { label: 'suggests', regex: /\bsuggest(?:s|ed)?\b/gi },
  { label: 'indicates', regex: /\bindicate(?:s|d)?\b/gi },
  { label: 'may', regex: /\bmay\b/gi },
  { label: 'might', regex: /\bmight\b/gi },
  { label: 'appears', regex: /\bappear(?:s|ed)?\b/gi },
  { label: 'consistent with', regex: /\bconsistent with\b/gi },
  { label: 'associated with', regex: /\bassociated with\b/gi },
  { label: 'likely', regex: /\blikely\b/gi },
  { label: 'unlikely', regex: /\bunlikely\b/gi },
  { label: 'plausible', regex: /\bplausible\b/gi },
  { label: 'limited by', regex: /\blimited by\b/gi },
  { label: 'remains unclear', regex: /\bremains? unclear\b/gi },
]

const PASSIVE_HEURISTIC_REGEX = /\b(?:is|are|was|were|be|been|being)\s+[a-z]+(?:ed|en|wn|ht|lt)\b/gi

// Academic abbreviations whose trailing periods should not split a sentence.
const ABBREVIATION_PLACEHOLDER_REGEX =
  /\b(et al|e\.g|i\.e|vs|Fig|Figs|Eq|Eqs|Dr|Prof|Ref|Refs|No|Vol|ca|approx|cf)\./gi

export function countWords(str) {
  const trimmed = String(str ?? '').trim()
  if (!trimmed) return 0
  const tokens = trimmed.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*%?/gu)
  return tokens ? tokens.length : 0
}

function splitAcademicSentences(rawText) {
  const normalized = rawText.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []

  // Protect common scholarly abbreviations and decimal points before splitting.
  const protectedText = normalized
    .replace(ABBREVIATION_PLACEHOLDER_REGEX, (m) => m.replace(/\./g, '__DOT__'))
    .replace(/(\d)\.(\d)/g, '$1__DOT__$2')

  const parts = protectedText
    .split(/(?<=[.!?])\s+|\n{2,}/)
    .map((s) => s.replace(/__DOT__/g, '.').trim())
    .filter((s) => countWords(s) > 0)

  return parts
}

function collectRuleHits(text, rules) {
  const hits = []
  for (const rule of rules) {
    const matches = text.match(rule.regex)
    if (matches && matches.length > 0) {
      const entry = {
        match: rule.label,
        count: matches.length,
      }
      if (rule.suggestion) entry.suggestion = rule.suggestion
      if (rule.note) entry.note = rule.note
      hits.push(entry)
    }
  }
  return hits
}

function collectPassiveHits(text) {
  const counts = new Map()
  const matches = text.match(PASSIVE_HEURISTIC_REGEX) || []
  for (const raw of matches) {
    const key = raw.toLowerCase().replace(/\s+/g, ' ')
    counts.set(key, (counts.get(key) || 0) + 1)
  }
  return Array.from(counts.entries()).map(([match, count]) => ({
    match,
    count,
    note: 'Heuristic passive match. Passive voice is often legitimate in Methods or to keep familiar information in Topic Position; revise only if an active actor would clarify responsibility.',
  }))
}

function totalCount(hits) {
  return hits.reduce((sum, item) => sum + item.count, 0)
}

export function analyzeAcademicDraft(text) {
  const input = typeof text === 'string' ? text : ''
  const trimmed = input.trim()

  if (!trimmed) {
    return {
      words: 0,
      sentences: 0,
      avgSentenceLength: 0,
      longSentences: [],
      nominalizationHits: [],
      clutterHits: [],
      aiExcessHits: [],
      absoluteHits: [],
      passiveHits: [],
      hedgeHits: [],
      summaryHints: [
        {
          level: 'info',
          title: 'Ready for draft diagnostics',
          detail: 'Paste or write a paragraph to inspect word count, sentence length, clutter, verb-burial nominalizations, Kobak et al. (2025) excess vocabulary, overclaiming flags, passive heuristics, and hedges.',
        },
      ],
    }
  }

  const words = countWords(trimmed)
  const sentenceList = splitAcademicSentences(trimmed)
  const sentences = sentenceList.length
  const avgSentenceLength = sentences > 0 ? Number((words / sentences).toFixed(1)) : 0

  const longSentences = sentenceList
    .map((sentence, idx) => ({
      index: idx + 1,
      wordCount: countWords(sentence),
      preview: sentence.length > 110 ? `${sentence.slice(0, 107).trim()}...` : sentence,
    }))
    .filter((item) => item.wordCount >= 35)

  const nominalizationHits = collectRuleHits(trimmed, NOMINALIZATION_RULES)
  const clutterHits = collectRuleHits(trimmed, CLUTTER_RULES)
  const aiExcessHits = collectRuleHits(trimmed, AI_EXCESS_RULES)
  const absoluteHits = collectRuleHits(trimmed, ABSOLUTE_RULES)
  const passiveHits = collectPassiveHits(trimmed)
  const hedgeHits = collectRuleHits(trimmed, HEDGE_RULES)

  const summaryHints = []

  if (longSentences.length > 0) {
    summaryHints.push({
      level: 'caution',
      title: `${longSentences.length} sentence${longSentences.length === 1 ? '' : 's'} at 35+ words`,
      detail: 'Long sentences are not automatically wrong if Subject and Verb stay close and clauses branch cleanly (Williams & Bizup), but check whether splitting or tightening improves parsing speed.',
    })
  } else if (sentences >= 2) {
    summaryHints.push({
      level: 'positive',
      title: `Controlled sentence length (avg ${avgSentenceLength} words)`,
      detail: 'No sentences reached the 35-word sprawl threshold; verify variation in rhythm across consecutive sentences.',
    })
  }

  const clutterTotal = totalCount(clutterHits)
  if (clutterTotal > 0) {
    summaryHints.push({
      level: 'caution',
      title: `${clutterTotal} deadweight clutter phrase${clutterTotal === 1 ? '' : 's'} spotted`,
      detail: 'Trimming wordy bridges (e.g., "in order to" -> "to", "due to the fact that" -> "because") frees space for exact evidence and mechanisms (Sainani, Pass 3).',
    })
  }

  const nomTotal = totalCount(nominalizationHits)
  if (nomTotal > 0) {
    summaryHints.push({
      level: 'caution',
      title: `${nomTotal} buried-verb nominalization pattern${nomTotal === 1 ? '' : 's'}`,
      detail: 'Rescuing light-verb + abstract-noun pairs (e.g., "conducted an analysis" -> "analyzed") sharpens agency. Keep nominalizations when they serve as cohesive "This + shell noun" bridges or established technical terms.',
    })
  }

  const aiTotal = totalCount(aiExcessHits)
  if (aiTotal > 0) {
    summaryHints.push({
      level: 'caution',
      title: `${aiTotal} empirical LLM excess-vocabulary marker${aiTotal === 1 ? '' : 's'} (Kobak et al., 2025)`,
      detail: 'Words like "delve", "intricate", "tapestry", "underscores", and "pivotal" spiked sharply in 2024 abstracts (Science Advances, DOI 10.1126/sciadv.adt3813). Replace empty prestige adjectives with concrete mechanisms or quantities.',
    })
  }

  const absTotal = totalCount(absoluteHits)
  if (absTotal > 0) {
    summaryHints.push({
      level: 'caution',
      title: `${absTotal} potential overclaiming marker${absTotal === 1 ? '' : 's'}`,
      detail: 'Audit absolute terms ("proves", "always", "obviously", "irrefutable") against your actual study design and confidence intervals unless stating a formal mathematical theorem.',
    })
  }

  const passiveTotal = totalCount(passiveHits)
  if (passiveTotal > 0) {
    summaryHints.push({
      level: 'info',
      title: `${passiveTotal} heuristic passive match${passiveTotal === 1 ? '' : 'es'} (context-dependent)`,
      detail: 'Passive voice is frequently legitimate in Methods (when specimens or instruments are the focus) or to preserve Topic-Position given-to-new flow. Switch to active "we" where human analytical judgment matters.',
    })
  }

  const hedgeTotal = totalCount(hedgeHits)
  if (hedgeTotal === 0 && words >= 40) {
    summaryHints.push({
      level: 'info',
      title: 'Zero calibrated hedges detected',
      detail: 'Appropriate for Methods, established definitions, or mathematical proofs; if this is an empirical Discussion or interpretive paragraph, check whether epistemic calibration ("suggests", "may", "consistent with") is warranted.',
    })
  } else if (hedgeTotal >= 5 && sentences > 0 && hedgeTotal / sentences > 1.5) {
    summaryHints.push({
      level: 'caution',
      title: `High hedge density (${hedgeTotal} across ${sentences} sentence${sentences === 1 ? '' : 's'})`,
      detail: 'Watch for double-hedge stacking ("may possibly appear to suggest"). Apply the One-Hedge-Per-Clause rule (Hyland, 1998) for crisp epistemic restraint.',
    })
  } else if (hedgeTotal > 0) {
    summaryHints.push({
      level: 'positive',
      title: `${hedgeTotal} calibrated qualifier${hedgeTotal === 1 ? '' : 's'} present`,
      detail: 'Verify each qualifier aligns with your evidence tier (observational association vs. randomized causal intervention).',
    })
  }

  return {
    words,
    sentences,
    avgSentenceLength,
    longSentences,
    nominalizationHits,
    clutterHits,
    aiExcessHits,
    absoluteHits,
    passiveHits,
    hedgeHits,
    summaryHints,
  }
}
