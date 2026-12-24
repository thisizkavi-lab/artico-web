/**
 * Self-Assessment End-of-Test Feedback for IELTS Writing and Speaking.
 * Matches British Council's clean non-AI feedback model (collapsible Question,
 * Your Response / Recordings, 4-criterion Band 09-05 IELTS Descriptors with
 * interactive self-rating, and contrasted Band Example Answers across
 * Task/Fluency, Coherence, Lexical Resource, Grammar, and Pronunciation),
 * without paid AI upsells or vertical accent bars.
 */
import React, { useMemo, useState } from 'react'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import { RefLineChart } from './RefWritingView.jsx'
import {
  IconCheck,
  IconChevronDown,
  IconRotateCcw,
  IconVolume2,
} from './RefIcons.jsx'

/* ==========================================================================
   Official IELTS Self-Assessment Band Descriptors (Band 9 down to Band 5)
   ========================================================================== */
const WRITING_CRITERIA = [
  { id: 'task', labelT1: 'Task Achievement', labelT2: 'Task Response' },
  { id: 'coherence', labelT1: 'Coherence and Cohesion', labelT2: 'Coherence and Cohesion' },
  { id: 'lexical', labelT1: 'Lexical Resource', labelT2: 'Lexical Resource' },
  { id: 'grammar', labelT1: 'Grammatical Range and Accuracy', labelT2: 'Grammatical Range and Accuracy' },
]

const WRITING_DESCRIPTORS = {
  task: [
    ['09', ['Fully addresses all parts of the task with a clear, fully developed overview or position.', 'Key features or supporting ideas are relevant, well extended, and sharply compared.']],
    ['08', ['Sufficiently covers all requirements of the task with a clear overview or well-supported stance.', 'Presents, highlights, and illustrates key features or arguments with only occasional small omissions.']],
    ['07', ['Covers the requirements of the task with a clear overview (Task 1) or clear position throughout (Task 2).', 'Main trends or supporting ideas are developed, though some points could be extended further.']],
    ['06', ['Addresses the task, though an overview or position may be slightly unclear or unevenly supported.', 'Relevant details are present, but some figures, comparisons, or conclusions may be repetitive or imprecise.']],
    ['05', ['Addresses the task only partially; overview or clear position may be missing or inconsistent.', 'Tends to list details mechanically rather than grouping trends or developing clear arguments.']],
  ],
  taskGtLetter: [
    ['09', ['Fully addresses the purpose of the letter and develops all three bullet points naturally and evenly.', 'Tone and register (formal, semi-formal, or informal) fit the recipient effortlessly from opening to sign-off.']],
    ['08', ['Covers the purpose clearly and extends all three bullet points with specific, realistic details.', 'Maintains appropriate tone throughout with accurate salutation and closing conventions.']],
    ['07', ['States the purpose clearly and covers all three bullet points, though one detail could be developed further.', 'Tone is generally appropriate with only rare minor shifts in formality.']],
    ['06', ['Presents a purpose, yet tone fluctuates (e.g. contractions in a formal letter or mismatched sign-off).', 'Covers all three bullets unevenly or leaves part of a multi-part bullet underdeveloped.']],
    ['05', ['Purpose is unclear or one of the three bullet points is missing or barely mentioned.', 'Register does not match the recipient, and openings or closings feel abrupt or misplaced.']],
  ],
  coherence: [
    ['09', ['Paragraphing and sequencing feel completely effortless and natural to follow.', 'Cohesive devices attract no attention and never feel mechanical or overused.']],
    ['08', ['Sequences information and ideas logically with clear paragraph progression.', 'Manages cohesion and referencing smoothly across paragraphs.']],
    ['07', ['Logically organizes information with a clear central topic in each paragraph.', 'Uses a range of linking devices appropriately, with occasional slight over-use.']],
    ['06', ['Arranges ideas coherently overall, though links between or within sentences can feel mechanical.', 'Uses paragraphing, but topic shifts or referencing may occasionally lapse.']],
    ['05', ['Shows some organization, yet overall progression is uneven or repetitive.', 'Relies heavily on basic linkers or repeats nouns instead of using clear referencing.']],
  ],
  lexical: [
    ['09', ['Uses a wide, natural range of vocabulary with sophisticated, precise word choice.', 'Rare minor slips occur only as momentary lapses.']],
    ['08', ['Uses a wide vocabulary fluently and flexibly to convey exact shades of meaning.', 'Uses less common collocations naturally with only occasional inaccuracies in word choice or spelling.']],
    ['07', ['Uses a sufficient range of vocabulary to allow flexibility, paraphrasing, and precision.', 'Shows awareness of style and collocation, with occasional awkward word choice or spelling slips.']],
    ['06', ['Uses an adequate vocabulary for the task and attempts less common words with mixed accuracy.', 'Some repetition of prompt words or spelling slips occur, though meaning remains clear.']],
    ['05', ['Uses a limited range of vocabulary that is minimally adequate for the task.', 'Noticeable repetition and frequent spelling or word-formation errors may slow the reader.']],
  ],
  grammar: [
    ['09', ['Uses a wide variety of complex structures with full flexibility and natural control.', 'Punctuation and grammar are consistently accurate throughout.']],
    ['08', ['Uses a wide range of structures flexibly; the majority of sentences are error-free.', 'Only very occasional minor grammatical or punctuation slips appear.']],
    ['07', ['Uses a variety of complex structures (clauses, passives, comparisons) effectively.', 'Produces frequent error-free sentences with good control of tenses and punctuation.']],
    ['06', ['Uses a mix of simple and complex sentence forms.', 'Makes some grammatical or punctuation errors, though they rarely obscure meaning.']],
    ['05', ['Uses mostly simple structures; attempts at complex sentences are less accurate.', 'Frequent tense, agreement, article, or punctuation slips can cause minor strain.']],
  ],
}

const SPEAKING_CRITERIA = [
  { id: 'fluency', label: 'Fluency and Coherence' },
  { id: 'lexical', label: 'Lexical Resource' },
  { id: 'grammar', label: 'Grammatical Range and Accuracy' },
  { id: 'pronunciation', label: 'Pronunciation' },
]

const SPEAKING_DESCRIPTORS = {
  fluency: [
    ['09', ['Speaks smoothly with only rare, content-related hesitation rather than searching for language.', 'Develops topics fully and coherently using natural spoken transitions.']],
    ['08', ['Speaks fluently with only occasional repetition or self-correction.', 'Develops ideas clearly and logically across extended turns.']],
    ['07', ['Speaks at length without noticeable effort; occasional hesitation occurs while searching for wording.', 'Uses a range of spoken connectives and discourse markers flexibly.']],
    ['06', ['Willing to speak at length, though may lose coherence occasionally through repetition or self-correction.', 'Uses a mix of connectives, though not always naturally.']],
    ['05', ['Usually maintains flow, but relies on repetition, self-correction, or slow speech to keep going.', 'Overuses basic connectors and hesitates on more abstract questions.']],
  ],
  lexical: [
    ['09', ['Uses vocabulary with full flexibility and precision across everyday and abstract topics.', 'Uses idiomatic expressions naturally and accurately.']],
    ['08', ['Uses a wide vocabulary readily and flexibly to discuss a broad range of topics.', 'Uses less common and idiomatic phrases naturally, with only rare imprecise choices.']],
    ['07', ['Uses vocabulary flexibly to discuss a variety of topics and paraphrases effectively when needed.', 'Attempts less common or idiomatic expressions with good awareness of collocation.']],
    ['06', ['Has a wide enough vocabulary to discuss topics at length and generally paraphrases successfully.', 'Meaning stays clear despite occasional inappropriate word choices.']],
    ['05', ['Manages familiar topics, yet vocabulary is narrow on unfamiliar or abstract follow-ups.', 'Attempts to paraphrase with mixed success.']],
  ],
  grammar: [
    ['09', ['Uses a full range of grammatical structures naturally and accurately.', 'Only rare, unsystematic slips occur, just as in native speech.']],
    ['08', ['Uses a wide range of structures flexibly; most sentences are error-free.', 'Occasional slips do not affect clarity or naturalness.']],
    ['07', ['Uses a mix of simple and complex structures with good flexibility.', 'Frequently produces error-free sentences, though minor tense or preposition slips remain.']],
    ['06', ['Uses a mix of simple and complex structures, with limited flexibility on complex forms.', 'Errors happen more often in complex clauses, though listeners rarely lose meaning.']],
    ['05', ['Produces basic sentence forms with reasonable accuracy.', 'Uses a limited set of complex structures, which often contain errors.']],
  ],
  pronunciation: [
    ['09', ['Uses stress, rhythm, and intonation smoothly to highlight exact shades of meaning.', 'Effortless to understand throughout every part.']],
    ['08', ['Uses a wide range of pronunciation features naturally and sustains clear rhythm.', 'Easy to understand throughout, with minimal accent impact.']],
    ['07', ['Shows effective control of word stress, chunking, and rising/falling intonation.', 'Generally easy to understand, with occasional individual sound slips.']],
    ['06', ['Uses some stress and intonation features, though control is uneven across longer turns.', 'Generally intelligible, though occasional mispronunciations require brief attention.']],
    ['05', ['Shows some clear pronunciation features, yet rhythm or mispronounced words occasionally cause strain.']],
  ],
}

/* ==========================================================================
   Contrasted Band Benchmark Commentary (Self-Assessment Reference)
   ========================================================================== */
const BAND_PAIRS = [
  { id: '5-6', label: '5/6', lower: 5, upper: 6 },
  { id: '6-7', label: '6/7', lower: 6, upper: 7 },
  { id: '7-8', label: '7/8', lower: 7, upper: 8 },
  { id: '8-9', label: '8/9', lower: 8, upper: 9 },
]

function buildWritingBenchmarks(task, taskIdx, isGt = false) {
  const isT1 = taskIdx === 0
  const isGtLetter = isT1 && (isGt || /letter/i.test(task?.category || '') || Boolean(task?.salutation))
  const hasRealModel = Boolean(task?.excerpt && task.excerpt.trim().length > 60)
  const highModel = hasRealModel
    ? task.excerpt.trim()
    : isGtLetter
      ? 'Dear Sir or Madam,\n\nI am writing regarding the evening workshop I attended at your community centre last month, and to share one practical suggestion for future groups.\n\nI enrolled in the six-week Digital Photography Basics course on Tuesday evenings. The hands-on lighting drills and instructor feedback on framing were immediately useful, and I now shoot manually with far more confidence.\n\nOne improvement that would help future participants is providing a brief printed summary of camera settings before each session. Several beginners spent the first twenty minutes copying menu steps rather than practising.\n\nThank you for running such a welcoming programme.\n\nYours faithfully,\nAlex Patel'
      : isT1
        ? 'The chart compares commuter choices in Brookfield between 2000 and 2020. Overall, car usage declined steadily over the twenty-year period, whereas train travel rose sharply and overtook driving by 2016.\n\nIn 2000, cars accounted for 60% of journeys, triple the 20% share travelling by rail. Between 2000 and 2012, driving fell steadily to 40%, while train usage doubled to match it at 40%.\n\nFrom 2012 onwards, the two trends diverged decisively. Rail commuting continued climbing to reach 55% in 2020, whereas car travel dropped to just over a quarter of all trips at 26%.'
        : 'An increasing number of municipalities are converting central streets into pedestrian-only zones. Although restricting private vehicles can inconvenience outer-suburb commuters and delivery drivers, I believe the long-term gains for public health and urban vibrancy clearly outweigh these drawbacks.\n\nThe primary concern raised by critics is reduced accessibility. Older residents and small logistics firms often rely on door-to-door driving, and without reliable alternative transit, banning cars can temporarily dampen weekday footfall for edge-of-centre shops.\n\nNevertheless, evidence from pedestrianised districts shows substantial lasting advantages. Removing traffic cuts local particulate pollution and street noise almost immediately, creating safer streets where families linger longer and local cafes thrive. When cities pair car-free cores with frequent rail or bus connections, overall commercial activity typically rises rather than falls.\n\nIn conclusion, while car restrictions require careful transit planning to avoid disadvantaging less mobile citizens, their environmental and social benefits decisively outweigh the initial adjustment costs.'

  const pitfallText = task?.band6Pitfall?.excerpt?.trim() || ''
  const midModel = pitfallText
    ? pitfallText
    : isGtLetter
      ? 'Dear Sir,\n\nI am writing to tell you about my recent experience. I took a course last month and it was good. The teacher was very nice and I learned many useful things.\n\nHowever, I think you should make the classes better next time because sometimes things were a bit confusing for new people. Don\'t forget to send notes next time.\n\nYours sincerely,\nAlex'
      : isT1
        ? 'The visual shows the main figures across the given categories and time periods. Overall, some numbers increased while other categories went down over the period.\n\nAt the beginning of the period, the largest group was much higher than the smallest group. Later, the figures changed steadily and the gap between the top and bottom categories became smaller.\n\nBy the end of the period, the second category reached its highest point while the first category dropped to its lowest figure.'
        : 'Nowadays many people have different views about this issue. There are both positive effects and negative effects, so it is important to look at both sides before deciding.\n\nOn the one hand, this change can create real challenges for some groups of people, especially when daily routines or costs are affected. Without good support, it may feel inconvenient at first.\n\nOn the other hand, there are clear long-term benefits for society and everyday life. When planned carefully, the improvements help more people than they disadvantage.\n\nIn conclusion, although there are some drawbacks to consider, I believe the overall advantages are stronger than the disadvantages.'

  const notesByCriterion = {
    task: {
      5: isGtLetter
        ? 'Purpose is vague, at least one bullet point is barely addressed, and tone clashes with the recipient.'
        : isT1
          ? 'Reports numbers mechanically one by one without grouping key shifts or stating an unmistakable overall trend.'
          : 'Mentions both sides briefly, yet ideas stay general without a clearly weighed thesis or developed conclusion.',
      6: isGtLetter
        ? (task?.band6Pitfall?.whyBand6 || 'Covers the main topic, yet mixes formal and casual phrasing or leaves one prompt bullet underdeveloped.')
        : isT1
          ? (task?.band6Pitfall?.whyBand6 || 'Includes a brief overview and mostly accurate data, but describes points sequentially instead of grouping contrasts.')
          : (task?.band6Pitfall?.whyBand6 || 'States a clear opinion and relevant reasons, though supporting examples remain broad rather than fully developed.'),
      7: isGtLetter
        ? 'States purpose cleanly and addresses all three bullets with mostly steady tone; adding concrete specifics lifts it to Band 8.'
        : isT1
          ? 'Provides a clear overview and logical data grouping; sharpening proportional comparisons lifts it toward Band 8.'
          : 'Develops both sides logically with a steady position; deepening one counter-argument raises task coverage further.',
      8: isGtLetter
        ? 'Opens with an unmistakable purpose, develops all three bullets with realistic specifics, and holds natural register through the exact sign-off.'
        : isT1
          ? 'Opens with an unmistakable overview without raw figures, then groups the sharpest contrasts with selective data.'
          : 'Establishes a clear thesis early, addresses the counter-argument directly, and backs every claim with concrete reasoning.',
      9: isGtLetter
        ? 'Reads like a genuinely written letter: exact register, natural phrasing, zero forced templates, and every bullet fully resolved.'
        : isT1
          ? 'Effortlessly synthesizes the complete data story: concise overview, selective high-value comparisons, zero mechanical listing.'
          : 'Fully developed, nuanced response where every paragraph builds logically toward a decisive conclusion.',
    },
    coherence: {
      5: 'Relies on repetitive sentence starters and basic linkers ("Also", "On the one hand") across loosely connected points.',
      6: 'Shows clear paragraphing, though transitions between sentences still lean on predictable time or listing signposts.',
      7: 'Logical paragraph progression with clear topic sentences; pronoun and noun referencing reduces repetition cleanly.',
      8: 'Smooth flow from overview or thesis through grouped body paragraphs, using natural referencing instead of formulaic linkers.',
      9: 'Seamless progression across every paragraph; cohesion feels effortless because each sentence extends the last.',
    },
    lexical: {
      5: 'Repeats basic words from the prompt ("went up", "went down", "good", "bad") with minimal paraphrasing.',
      6: 'Uses adequate everyday topic words clearly, though phrasing stays predictable with occasional prompt repetition.',
      7: 'Paraphrases the prompt effectively and uses accurate topic vocabulary with mostly natural collocations.',
      8: 'Uses precise, varied collocations and natural academic phrasing throughout with only rare minor imprecision.',
      9: 'Exact, effortless word choice across the entire response with zero awkward phrasing or unnecessary repetition.',
    },
    grammar: {
      5: 'Relies mainly on short simple and compound sentences; noticeable tense, agreement, or article slips reduce smoothness.',
      6: 'Mixes simple and basic complex clauses clearly, though sentence patterns remain somewhat repetitive.',
      7: 'Confident variety of complex structures (relative clauses, contrast clauses, participles) with mostly error-free sentences.',
      8: 'Flexible control of varied complex structures, passive/active balance, and punctuation with near-total accuracy.',
      9: 'Natural, varied syntax throughout with complete control over clause framing, tenses, and punctuation.',
    },
  }

  return {
    highModel,
    midModel,
    hasRealModel,
    isGtLetter,
    pitfallLabel: task?.band6Pitfall?.label || '',
    pitfallWhy: task?.band6Pitfall?.whyBand6 || '',
    band8Paragraphs: Array.isArray(task?.band8Paragraphs) && task.band8Paragraphs.length ? task.band8Paragraphs : null,
    notesByCriterion,
  }
}

const SPEAKING_BENCHMARKS = {
  1: {
    lower: {
      band: '6.0',
      sample:
        'I live in a quiet neighbourhood near the station. I like it because there are many small shops and it is very convenient for my work. Sometimes it is a little boring at night because everything closes early, so I usually go to the city centre on weekends.',
      notes: [
        ['Fluency & coherence', 'Answers directly with reasonable length, though relies on simple linkers ("because", "so") and stops shortly after one detail.'],
        ['Lexical resource', 'Clear everyday vocabulary ("quiet neighbourhood", "convenient"), yet relies on basic adjectives ("small", "boring").'],
        ['Grammatical range & accuracy', 'Accurate simple and compound sentences, but little variety in tenses or complex clause structures.'],
        ['Pronunciation', 'Generally clear word pronunciation, though flat rhythm makes key contrast words stand out less.'],
      ],
    },
    upper: {
      band: '8.0',
      sample:
        'I have been living in a leafy residential area just ten minutes from the main station for the past three years. What I appreciate most is the balance: weekday mornings feel calm and neighbourly, yet I can still hop on a train and reach the downtown cafés in no time. If there is one minor downside, most local places wind down fairly early, so whenever friends visit we tend to head into the centre.',
      notes: [
        ['Fluency & coherence', 'Natural spoken framing ("What I appreciate most is...", "If there is one minor downside...") extends the answer effortlessly.'],
        ['Lexical resource', 'Natural idiomatic collocations ("leafy residential area", "hop on a train", "wind down") with zero forced textbook words.'],
        ['Grammatical range & accuracy', 'Flexible mix of present perfect continuous, cleft structure, and conditional clause, all accurate.'],
        ['Pronunciation', 'Clear thought-group chunking and stressed contrast words ("calm" vs "downtown", "early" vs "centre").'],
      ],
    },
  },
  2: {
    lower: {
      band: '6.0',
      sample:
        'I would like to talk about Kyoto, which I visited two years ago in autumn. I went there with my friend by train and we stayed for three days. During the trip, we walked around many temples and ate local food like matcha sweets and ramen. The leaves were red and very beautiful, so we took a lot of photos. I want to go back there because three days was too short and I could not see all the gardens.',
      notes: [
        ['Fluency & coherence', 'Covers every bullet point in clear chronological order, though pacing tends to run short of the full 2 minutes.'],
        ['Lexical resource', 'Clear topic vocabulary, yet relies on general descriptions ("very beautiful", "a lot of photos", "local food").'],
        ['Grammatical range & accuracy', 'Consistent past simple verbs with one relative clause, though mostly straightforward sentence patterns.'],
        ['Pronunciation', 'Intelligible throughout; adding pauses between sections would make the story easier to follow.'],
      ],
    },
    upper: {
      band: '8.0',
      sample:
        'A place that has stayed with me ever since I visited is Kanazawa on the west coast of Japan. I went there on a long weekend last November, right as the autumn foliage was peaking. Most of my time was spent wandering through Kenroku-en garden early in the morning before the tour buses arrived, and later exploring the preserved wooden teahouse districts. What made the trip genuinely memorable was the pace of the city: it felt unhurried and deeply rooted in craft rather than rushed for tourists. I would love to return in winter to see the gardens under snow and finally try a pottery workshop I ran out of time for.',
      notes: [
        ['Fluency & coherence', 'Sustains a rich narrative smoothly across all four cue points with natural signposting ("What made the trip genuinely memorable...").'],
        ['Lexical resource', 'Vivid, natural expressions ("stayed with me", "foliage was peaking", "preserved wooden teahouse districts", "ran out of time for").'],
        ['Grammatical range & accuracy', 'Effortlessly shifts across present perfect, past continuous, passive, cleft clauses, and hypothetical "would love to".'],
        ['Pronunciation', 'Expressive stress on evaluative words ("genuinely", "unhurried", "winter") creates natural spoken engagement.'],
      ],
    },
  },
  3: {
    lower: {
      band: '6.0',
      sample:
        'I think people travel more now because flights are cheaper than before and social media shows many famous places. However, sometimes too many tourists go to the same city, which makes hotels expensive and streets crowded for local people. So governments should make rules to protect old towns.',
      notes: [
        ['Fluency & coherence', 'Gives a sensible cause and problem, though ends quickly without exploring a specific example or counter-view.'],
        ['Lexical resource', 'Communicates clearly with basic topic words ("cheaper", "famous places", "crowded", "make rules").'],
        ['Grammatical range & accuracy', 'Accurate mix of simple and basic complex clauses ("because", "which"), limited speculative structures.'],
        ['Pronunciation', 'Clear overall, with predictable stress patterns across clauses.'],
      ],
    },
    upper: {
      band: '8.0',
      sample:
        'I think the shift is driven by two quite different forces. On a practical level, budget carriers and remote work have lowered both the cost and the scheduling barriers that used to limit international trips. At the same time, short-form video has created a kind of visual herd effect where a handful of scenic neighbourhoods suddenly absorb far more visitors than their infrastructure was designed for. That does not mean tourism itself is harmful, of course, because many regional economies depend on it; rather, cities increasingly have to steer visitors towards lesser-known seasons and districts.',
      notes: [
        ['Fluency & coherence', 'Frames an abstract two-part argument smoothly ("On a practical level...", "At the same time...", "That does not mean...").'],
        ['Lexical resource', 'Precise abstract vocabulary ("budget carriers", "scheduling barriers", "visual herd effect", "steer visitors").'],
        ['Grammatical range & accuracy', 'Sophisticated control of concession, passive, comparative, and hedging structures with natural accuracy.'],
        ['Pronunciation', 'Deliberate pausing and intonation contours separate the two causes and the balanced concession cleanly.'],
      ],
    },
  },
}

/* ==========================================================================
   Deterministic Local Writing Diagnostics (Zero AI, Instant Self-Check)
   ========================================================================== */
const STOP_WORDS = new Set([
  'the', 'and', 'that', 'with', 'for', 'from', 'this', 'have', 'were', 'been',
  'they', 'their', 'there', 'which', 'about', 'into', 'more', 'than', 'also',
  'some', 'such', 'when', 'where', 'while', 'will', 'would', 'could', 'should',
  'very', 'many', 'most', 'each', 'other', 'over', 'only', 'both', 'because',
])
const LINKERS = [
  'overall', 'however', 'whereas', 'although', 'nevertheless', 'furthermore',
  'moreover', 'therefore', 'consequently', 'meanwhile', 'in contrast',
  'on the other hand', 'for example', 'for instance', 'in conclusion',
  'while', 'despite', 'in addition', 'as a result',
]

function analyzeDraft(text, minWords, { isT1 = false, isGtLetter = false, category = '' } = {}) {
  const clean = String(text || '').trim()
  const words = clean ? clean.split(/\s+/) : []
  const wordCount = words.length
  const paragraphs = clean ? clean.split(/\n\s*\n/).filter((p) => p.trim()).length : 0
  const sentences = clean
    ? clean.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean)
    : []
  const avgSent = sentences.length ? Math.round(wordCount / sentences.length) : 0

  const freq = {}
  for (const raw of words) {
    const w = raw.toLowerCase().replace(/[^a-z']/g, '')
    if (w.length >= 4 && !STOP_WORDS.has(w)) {
      freq[w] = (freq[w] || 0) + 1
    }
  }
  const repeated = Object.entries(freq)
    .filter(([, count]) => count >= 4)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  const lower = clean.toLowerCase()
  const linkersFound = LINKERS.filter((l) => lower.includes(l))

  const alerts = []
  if (clean && wordCount >= 20) {
    if (isGtLetter) {
      const hasDearSir = /dear\s+sir(\s+or\s+madam|\s*\/\s*madam)?/i.test(clean)
      const hasNamedDear = /dear\s+(mr|mrs|ms|dr|professor)\.?\s+[a-z]+/i.test(clean)
      const hasFaithfully = /yours\s+faithfully/i.test(clean)
      const hasSincerely = /yours\s+sincerely/i.test(clean)
      const hasContractions = /\b(don't|can't|won't|didn't|isn't|aren't|i'm|i've|we're|it's|that's)\b/i.test(clean)
      if (hasDearSir && hasSincerely) {
        alerts.push('Convention mismatch: "Dear Sir or Madam," pairs with "Yours faithfully," (not "Yours sincerely,").')
      }
      if (hasNamedDear && hasFaithfully) {
        alerts.push('Convention mismatch: A named recipient ("Dear Mr/Ms...") pairs with "Yours sincerely," (not "Yours faithfully,").')
      }
      if (/^formal/i.test(category) && hasContractions) {
        alerts.push('Register alert: Contractions detected in a formal letter. Write full forms (do not, I am, cannot) to hold formal tone.')
      }
      if (!/dear\s+/i.test(clean)) {
        alerts.push('Missing salutation: Start your GT letter with an appropriate greeting (e.g. "Dear Sir or Madam," or "Dear Ms...,").')
      }
    } else if (isT1) {
      if (!/\b(overall|in general|in summary|broadly|taken together|at a glance)\b/i.test(lower)) {
        alerts.push('Overview check: No clear overview signal ("Overall, ...") detected. Without a clear overview, Task Achievement caps at Band 5.')
      }
      if (/\b(probably because|maybe because|must be due to|likely because people)\b/i.test(lower)) {
        alerts.push('Speculation warning: Academic Task 1 scores only observed data. Avoid inventing external causes not shown in the visual.')
      }
    } else {
      if (paragraphs < 3) {
        alerts.push('Paragraphing check: Aim for 4 clear paragraphs (Introduction, Body 1, Body 2, Conclusion) to protect Coherence & Cohesion.')
      }
      const mechanical = ['firstly', 'secondly', 'lastly', 'nowadays', 'in a nutshell'].filter((m) => lower.includes(m))
      if (mechanical.length >= 2) {
        alerts.push(`Mechanical linkers (${mechanical.join(', ')}): Vary transitions using referencing ("This shift...", "Such policies...") for Band 7+.`)
      }
    }
  }

  return {
    wordCount,
    meetsMin: wordCount >= minWords,
    paragraphs,
    sentenceCount: sentences.length,
    avgSent,
    repeated,
    linkersFound,
    alerts,
  }
}

function countWords(text) {
  return String(text || '').trim() ? String(text).trim().split(/\s+/).length : 0
}

function AccordionCard({ title, badge, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <section className={`cdi-acc-card${open ? ' is-open' : ''}`}>
      <button
        type="button"
        className="cdi-acc-trigger"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="cdi-acc-title-wrap">
          <strong>{title}</strong>
          {badge && <span className="cdi-acc-badge">{badge}</span>}
        </span>
        <span className={`cdi-acc-chev${open ? ' is-open' : ''}`}>
          <IconChevronDown size={18} />
        </span>
      </button>
      {open && <div className="cdi-acc-body">{children}</div>}
    </section>
  )
}

function roundIeltsBand(values) {
  const nums = values.filter((v) => typeof v === 'number' && v > 0)
  if (!nums.length) return null
  const avg = nums.reduce((a, b) => a + b, 0) / nums.length
  return (Math.round(avg * 2) / 2).toFixed(1)
}

/* ==========================================================================
   Writing Self-Assessment Feedback Component
   ========================================================================== */
export function CdiWritingFeedback({
  tasks,
  drafts,
  isGt = false,
  onRetry,
  backHref,
  backLabel = 'Back',
}) {
  const [activeIdx, setActiveIdx] = useState(0)
  const [descCriterion, setDescCriterion] = useState('task')
  const [exCriterion, setExCriterion] = useState('lexical')
  const [bandPairId, setBandPairId] = useState('7-8')
  const [selfRatings, setSelfRatings] = useState({})
  const [checkedItems, setCheckedItems] = useState({})

  const safeIdx = Math.min(activeIdx, Math.max(0, tasks.length - 1))
  const task = tasks[safeIdx] || {}
  const draft = drafts[safeIdx] || ''
  const minWords = task.minWords || (safeIdx === 0 ? 150 : 250)
  const benchmarks = useMemo(() => buildWritingBenchmarks(task, safeIdx, isGt), [task, safeIdx, isGt])
  const stats = useMemo(
    () =>
      analyzeDraft(draft, minWords, {
        isT1: safeIdx === 0,
        isGtLetter: benchmarks.isGtLetter,
        category: task.category || '',
      }),
    [draft, minWords, safeIdx, benchmarks.isGtLetter, task.category]
  )
  const pair = BAND_PAIRS.find((p) => p.id === bandPairId) || BAND_PAIRS[2]

  const taskRatings = selfRatings[safeIdx] || {}
  const overallSelfBand = roundIeltsBand(Object.values(taskRatings))

  const toggleCheck = (key) =>
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }))

  const setCriterionBand = (critId, bandNum) =>
    setSelfRatings((prev) => ({
      ...prev,
      [safeIdx]: { ...(prev[safeIdx] || {}), [critId]: bandNum },
    }))

  return (
    <div className="cdi-fb-stack">
      {tasks.length > 1 && (
        <div className="cdi-fb-pill-switch" role="tablist" aria-label="Writing tasks">
          {tasks.map((t, idx) => (
            <button
              key={t.id || idx}
              type="button"
              role="tab"
              aria-selected={safeIdx === idx}
              onClick={() => setActiveIdx(idx)}
            >
              Writing Task {idx + 1}
              <small>{countWords(drafts[idx] || '')}w</small>
            </button>
          ))}
        </div>
      )}

      {overallSelfBand && (
        <div className="cdi-self-band-bar">
          <span>Self-assessed estimate (Task {safeIdx + 1})</span>
          <strong>Band {overallSelfBand}</strong>
        </div>
      )}

      <div className="cdi-acc-list">
        {/* 1. Question */}
        <AccordionCard
          title={`Question for Task ${safeIdx + 1}`}
          badge={task.category || (safeIdx === 0 ? (isGt ? 'Letter' : 'Visual Report') : 'Essay')}
        >
          <p className="cdi-fb-prompt-text">{task.prompt}</p>
          {Array.isArray(task.tasks) && task.tasks.length > 0 && (
            <ul className="cdi-fb-bullet-list">
              {task.tasks.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}
          {task.refChart === 'report' && (
            <div className="cdi-fb-visual-wrap">
              <RefLineChart practice step={0} />
            </div>
          )}
          {task.visual && (
            <div className="cdi-fb-visual-wrap">
              <IeltsVisual visual={task.visual} />
            </div>
          )}
        </AccordionCard>

        {/* 2. Your Response & Local Quick Check */}
        <AccordionCard
          title="Your response & quick check"
          badge={`${stats.wordCount} / ${minWords}+ words`}
          defaultOpen
        >
          <div className="cdi-diag-row">
            <span className={`cdi-diag-pill${stats.meetsMin ? ' is-good' : ' is-warn'}`}>
              {stats.wordCount} words {stats.meetsMin ? '(target met)' : `(aim for ${minWords}+)`}
            </span>
            <span className="cdi-diag-pill">{stats.paragraphs} paragraph{stats.paragraphs === 1 ? '' : 's'}</span>
            {stats.sentenceCount > 0 && (
              <span className="cdi-diag-pill">
                {stats.sentenceCount} sentences · avg {stats.avgSent} words
              </span>
            )}
            <span className="cdi-diag-pill">
              {stats.linkersFound.length} cohesion signal{stats.linkersFound.length === 1 ? '' : 's'}
            </span>
          </div>

          {stats.alerts.length > 0 && (
            <div className="cdi-diag-alerts">
              {stats.alerts.map((msg) => (
                <p key={msg} className="cdi-diag-note is-alert">
                  <strong>Diagnostic check:</strong> {msg}
                </p>
              ))}
            </div>
          )}

          {stats.repeated.length > 0 && (
            <p className="cdi-diag-note">
              <strong>Vocabulary repetition check:</strong> Words used 4+ times:{' '}
              {stats.repeated.map(([w, c]) => `"${w}" (${c}x)`).join(', ')}. Consider paraphrasing where natural.
            </p>
          )}

          {stats.linkersFound.length > 0 && (
            <p className="cdi-diag-note">
              <strong>Cohesion phrases detected:</strong> {stats.linkersFound.slice(0, 8).join(', ')}.
            </p>
          )}

          <div className="cdi-response-box">
            {draft.trim() ? (
              draft.split(/\n+/).map((para, idx) => <p key={idx}>{para}</p>)
            ) : (
              <p className="cdi-muted-text">No response entered for this task.</p>
            )}
          </div>

          {Array.isArray(task.checks) && task.checks.length > 0 && (
            <div className="cdi-self-checklist">
              <h4>Self-check before rating</h4>
              {task.checks.map((item, idx) => {
                const key = `${safeIdx}-${idx}`
                const label = Array.isArray(item) ? item[0] : typeof item === 'string' ? item : item?.label || ''
                if (!label) return null
                return (
                  <label key={key} className="cdi-check-row">
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[key])}
                      onChange={() => toggleCheck(key)}
                    />
                    <span>{label}</span>
                  </label>
                )
              })}
            </div>
          )}
        </AccordionCard>

        {/* 3. IELTS Band Descriptors (Clickable Self-Rating) */}
        <AccordionCard
          title="IELTS Band Descriptors (Self-Assessment)"
          badge={overallSelfBand ? `Self-rated ${overallSelfBand}` : 'Tap a band to self-rate'}
        >
          <div className="cdi-crit-tabs" role="tablist" aria-label="Writing criteria">
            {WRITING_CRITERIA.map((c) => {
              const label = safeIdx === 0 ? c.labelT1 : c.labelT2
              const picked = taskRatings[c.id]
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={descCriterion === c.id}
                  onClick={() => setDescCriterion(c.id)}
                >
                  {label}
                  {picked ? <span className="cdi-crit-tag">B{picked}</span> : null}
                </button>
              )
            })}
          </div>

          <p className="cdi-diag-note" style={{ marginBottom: 12 }}>
            Read the descriptors for each criterion and select the band that best matches your response.
          </p>

          <div className="cdi-band-grid">
            {((descCriterion === 'task' && benchmarks.isGtLetter
              ? WRITING_DESCRIPTORS.taskGtLetter
              : WRITING_DESCRIPTORS[descCriterion]) || []
            ).map(([numStr, bullets]) => {
              const num = Number(numStr)
              const active = taskRatings[descCriterion] === num
              return (
                <button
                  key={numStr}
                  type="button"
                  className={`cdi-band-card${active ? ' is-picked' : ''}`}
                  aria-pressed={active}
                  onClick={() => setCriterionBand(descCriterion, num)}
                >
                  <span className="cdi-band-num">{numStr}</span>
                  <ul className="cdi-band-bullets">
                    {bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {active && (
                    <span className="cdi-band-picked-mark" aria-hidden="true">
                      <IconCheck size={14} />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </AccordionCard>

        {/* 4. Contrasted Band Example Answers (Lexical, Grammar, Cohesion, Task) */}
        <AccordionCard
          title="Example Answers & Examiner Notes"
          badge={`Band ${pair.label}`}
          defaultOpen
        >
          <div className="cdi-example-bar">
            <div className="cdi-band-pair-pills" role="group" aria-label="Compare band pair">
              {BAND_PAIRS.map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  aria-pressed={bandPairId === bp.id}
                  onClick={() => setBandPairId(bp.id)}
                >
                  {bp.label}
                </button>
              ))}
            </div>

            <div className="cdi-crit-tabs is-compact" role="tablist" aria-label="Example criteria">
              {WRITING_CRITERIA.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={exCriterion === c.id}
                  onClick={() => setExCriterion(c.id)}
                >
                  {safeIdx === 0 ? c.labelT1 : c.labelT2}
                </button>
              ))}
            </div>
          </div>

          <div className="cdi-example-rows">
            {(pair.lower <= 6 && pair.upper >= 7
              ? [
                  { band: pair.lower, label: `Band ${pair.lower} benchmark`, text: benchmarks.midModel },
                  { band: pair.upper, label: `Band ${pair.upper} model`, text: benchmarks.highModel },
                ]
              : [
                  {
                    band: pair.upper,
                    label: pair.upper >= 8 ? `Band ${pair.lower}-${pair.upper} model` : `Band ${pair.lower}-${pair.upper} benchmark`,
                    text: pair.upper <= 6 ? benchmarks.midModel : benchmarks.highModel,
                    extraBand: pair.lower,
                  },
                ]
            ).map((row) => (
              <div key={row.band} className="cdi-example-row">
                <div className="cdi-example-note">
                  <strong>{row.label}</strong>
                  {row.band <= 6 && benchmarks.pitfallLabel && (
                    <p style={{ margin: '6px 0 4px', fontWeight: 640 }}>{benchmarks.pitfallLabel}</p>
                  )}
                  {row.extraBand && (
                    <p style={{ marginBottom: 8 }}>
                      <strong>Band {row.extraBand}:</strong> {benchmarks.notesByCriterion[exCriterion]?.[row.extraBand]}
                    </p>
                  )}
                  <p>
                    {row.extraBand ? <strong>Band {row.band}: </strong> : null}
                    {benchmarks.notesByCriterion[exCriterion]?.[row.band]}
                  </p>
                </div>
                <div className="cdi-example-essay">
                  {row.band >= 7 && benchmarks.band8Paragraphs ? (
                    benchmarks.band8Paragraphs.map((para, pIdx) => (
                      <div key={pIdx} className="cdi-annotated-para">
                        <p>{para.text}</p>
                        {para.examinerNote && (
                          <span className="cdi-examiner-margin-note">
                            <strong>{para.label}:</strong> {para.examinerNote}
                          </span>
                        )}
                      </div>
                    ))
                  ) : (
                    row.text.split(/\n\n+/).map((para, pIdx) => <p key={pIdx}>{para}</p>)
                  )}
                  <span className="cdi-example-wc">{countWords(row.text)} words</span>
                </div>
              </div>
            ))}
          </div>
        </AccordionCard>
      </div>

      {(onRetry || backHref) && (
        <div className="cdi-fb-footer-actions">
          {onRetry && (
            <button type="button" className="cdi-btn" onClick={onRetry}>
              <IconRotateCcw size={15} /> Try again
            </button>
          )}
          {backHref && (
            <a className="cdi-btn is-primary" href={backHref}>
              {backLabel}
            </a>
          )}
        </div>
      )}
    </div>
  )
}

/* ==========================================================================
   Speaking Self-Assessment Feedback Component
   ========================================================================== */
export function CdiSpeakingFeedback({
  partList = [1, 2, 3],
  savedTurns = [],
  savedNotes = '',
  promptTexts = [],
  cueHeading = '',
  modelText = '',
  modelAudioUrl = null,
  questionDetails = null,
  band6Contrast = null,
  prepNotesExample = null,
  roundingOffModels = null,
  onRetry,
  backHref,
  backLabel = 'Back',
}) {
  const [activePart, setActivePart] = useState(partList[0] || 1)
  const [descCriterion, setDescCriterion] = useState('fluency')
  const [modelBandKey, setModelBandKey] = useState('upper')
  const [selfRatings, setSelfRatings] = useState({})

  const partRatings = selfRatings[activePart] || {}
  const overallSelfBand = roundIeltsBand(Object.values(partRatings))

  const visibleTurns = useMemo(() => {
    if (partList.length === 1) return savedTurns
    return savedTurns.filter((t) => t.part === activePart)
  }, [savedTurns, partList.length, activePart])

  const benchmark = SPEAKING_BENCHMARKS[activePart] || SPEAKING_BENCHMARKS[1]
  const activeBench = benchmark[modelBandKey] || benchmark.upper

  const setCriterionBand = (critId, bandNum) =>
    setSelfRatings((prev) => ({
      ...prev,
      [activePart]: { ...(prev[activePart] || {}), [critId]: bandNum },
    }))

  return (
    <div className="cdi-fb-stack">
      {partList.length > 1 && (
        <div className="cdi-fb-pill-switch" role="tablist" aria-label="Speaking parts">
          {partList.map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={activePart === p}
              onClick={() => setActivePart(p)}
            >
              Speaking Part {p}
            </button>
          ))}
        </div>
      )}

      {overallSelfBand && (
        <div className="cdi-self-band-bar">
          <span>Self-assessed estimate (Part {activePart})</span>
          <strong>Band {overallSelfBand}</strong>
        </div>
      )}

      <div className="cdi-acc-list">
        {/* 1. Questions & Your Recordings */}
        <AccordionCard
          title="Questions & your recordings"
          badge={`${visibleTurns.length} recorded`}
          defaultOpen
        >
          {activePart === 2 && (cueHeading || savedNotes) && (
            <div className="cdi-response-box" style={{ marginBottom: 14 }}>
              {cueHeading && (
                <p style={{ fontWeight: 700, marginBottom: 6 }}>{cueHeading}</p>
              )}
              {savedNotes ? (
                <p style={{ whiteSpace: 'pre-wrap' }}>
                  <strong>Your Part 2 notes:</strong> {savedNotes}
                </p>
              ) : (
                <p className="cdi-muted-text">No preparation notes saved.</p>
              )}
            </div>
          )}

          {visibleTurns.length > 0 ? (
            <div className="cdi-rec-list">
              {visibleTurns.map((t, idx) => {
                const durSec = typeof t.durationSec === 'number' ? t.durationSec : null
                const shortPart2 = t.part === 2 && durSec !== null && durSec < 60
                return (
                  <div key={`${t.turn}-${idx}`} className="cdi-rec-row">
                    <div className="cdi-rec-prompt">
                      <span className="cdi-q-badge">{idx + 1}</span>
                      <span>
                        {t.prompt || promptTexts[t.turn] || `Part ${t.part} response`}
                        {durSec !== null && (
                          <span className={`cdi-diag-pill${shortPart2 ? ' is-warn' : ''}`} style={{ marginLeft: 8 }}>
                            {Math.floor(durSec / 60)}:{String(durSec % 60).padStart(2, '0')}
                            {shortPart2 ? ' (aim for 1:30-2:00)' : ''}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="cdi-rec-player">
                      <IconVolume2 size={15} />
                      <audio controls src={t.url} />
                    </div>
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="cdi-muted-text" style={{ margin: 0 }}>
              No microphone recordings were captured in this session. Enable your microphone during the test to play back each answer here alongside the Band Descriptors.
            </p>
          )}
        </AccordionCard>

        {/* 2. IELTS Speaking Band Descriptors (Clickable Self-Rating) */}
        <AccordionCard
          title="IELTS Band Descriptors (Self-Assessment)"
          badge={overallSelfBand ? `Self-rated ${overallSelfBand}` : 'Tap a band to self-rate'}
          defaultOpen
        >
          <div className="cdi-crit-tabs" role="tablist" aria-label="Speaking criteria">
            {SPEAKING_CRITERIA.map((c) => {
              const picked = partRatings[c.id]
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={descCriterion === c.id}
                  onClick={() => setDescCriterion(c.id)}
                >
                  {c.label}
                  {picked ? <span className="cdi-crit-tag">B{picked}</span> : null}
                </button>
              )
            })}
          </div>

          <p className="cdi-diag-note" style={{ marginBottom: 12 }}>
            Listen back to your recording and select the Band descriptor that best matches your performance on each criterion.
          </p>

          <div className="cdi-band-grid">
            {(SPEAKING_DESCRIPTORS[descCriterion] || []).map(([numStr, bullets]) => {
              const num = Number(numStr)
              const active = partRatings[descCriterion] === num
              return (
                <button
                  key={numStr}
                  type="button"
                  className={`cdi-band-card${active ? ' is-picked' : ''}`}
                  aria-pressed={active}
                  onClick={() => setCriterionBand(descCriterion, num)}
                >
                  <span className="cdi-band-num">{numStr}</span>
                  <ul className="cdi-band-bullets">
                    {bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {active && (
                    <span className="cdi-band-picked-mark" aria-hidden="true">
                      <IconCheck size={14} />
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </AccordionCard>

        {/* 3. Example Answers & 4-Criterion Examiner Notes */}
        <AccordionCard
          title="Example Answers & Examiner Notes"
          badge={`Band ${activeBench.band}`}
          defaultOpen
        >
          <div className="cdi-example-bar">
            <div className="cdi-band-pair-pills" role="group" aria-label="Choose model band">
              <button
                type="button"
                aria-pressed={modelBandKey === 'upper'}
                onClick={() => setModelBandKey('upper')}
              >
                {benchmark.upper.band}
              </button>
              <button
                type="button"
                aria-pressed={modelBandKey === 'lower'}
                onClick={() => setModelBandKey('lower')}
              >
                {benchmark.lower.band}
              </button>
            </div>
            <span className="cdi-muted-text" style={{ fontSize: 13.5 }}>
              Compare how Band {benchmark.upper.band} lifts Fluency, Lexical Resource, Grammar, and Pronunciation over Band {benchmark.lower.band}.
            </span>
          </div>

          {modelAudioUrl && (
            <div className="cdi-rec-player" style={{ marginBottom: 14 }}>
              <IconVolume2 size={15} />
              <span style={{ fontSize: 13.5, fontWeight: 640 }}>Band 8 Spoken Model:</span>
              <audio controls src={modelAudioUrl} />
            </div>
          )}

          {Array.isArray(questionDetails) && questionDetails.length > 0 && partList.length === 1 ? (
            <div className="cdi-speak-q-models">
              {questionDetails.map((item, idx) => (
                <div key={item.id || idx} className="cdi-speak-model-box">
                  <span className="cdi-section-label">Question {idx + 1}</span>
                  <p style={{ fontWeight: 680, marginBottom: 8 }}>{item.prompt}</p>
                  {modelBandKey === 'lower' && item.band6Pitfall ? (
                    <p>{item.band6Pitfall}</p>
                  ) : (
                    <>
                      <p>{item.band8Model}</p>
                      {item.examinerNote && (
                        <span className="cdi-examiner-margin-note">
                          <strong>Examiner note:</strong> {item.examinerNote}
                        </span>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="cdi-speak-model-box">
              <span className="cdi-section-label">Model response · Band {activeBench.band}</span>
              <p>
                {modelBandKey === 'lower' && band6Contrast
                  ? band6Contrast
                  : modelBandKey === 'upper' && modelText
                    ? modelText
                    : activeBench.sample}
              </p>
              {modelBandKey === 'upper' && Array.isArray(prepNotesExample) && prepNotesExample.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <span className="cdi-section-label">1-minute planning keywords</span>
                  <ul className="cdi-fb-bullet-list">
                    {prepNotesExample.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              )}
              {modelBandKey === 'upper' && Array.isArray(roundingOffModels) && roundingOffModels.length > 0 && (
                <div style={{ marginTop: 12 }}>
                  <span className="cdi-section-label">Rounding-off follow-up questions</span>
                  {roundingOffModels.map((rm) => (
                    <div key={rm.question} className="cdi-annotated-para" style={{ marginTop: 8 }}>
                      <p style={{ fontWeight: 640, marginBottom: 2 }}>{rm.question}</p>
                      <p>{rm.band8Reply}</p>
                      {rm.examinerNote && (
                        <span className="cdi-examiner-margin-note">{rm.examinerNote}</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="cdi-speak-notes-grid">
            {activeBench.notes.map(([criterion, explanation]) => (
              <div key={criterion} className="cdi-speak-note-card">
                <strong>{criterion}</strong>
                <p>{explanation}</p>
              </div>
            ))}
          </div>
        </AccordionCard>
      </div>

      {(onRetry || backHref) && (
        <div className="cdi-fb-footer-actions">
          {onRetry && (
            <button type="button" className="cdi-btn" onClick={onRetry}>
              <IconRotateCcw size={15} /> Try again
            </button>
          )}
          {backHref && (
            <a className="cdi-btn is-primary" href={backHref}>
              {backLabel}
            </a>
          )}
        </div>
      )}
    </div>
  )
}
