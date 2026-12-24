/**
 * Unified Categorized IELTS Practice & Simulated Exam Bank.
 * Adapts ALL existing Artico IELTS v2 practice sets (8 Listening, 12 Reading,
 * 24 Writing, 20 Speaking) and 4 full 40L/40R/2W/3S Mock Forms natively into
 * the pure-white reference data contract so every set renders inside the exact
 * clean new UI with zero legacy jumps and zero "Additional..." clutter.
 */
import { resolveIeltsAudioUrl } from '../../ieltsAudio.js'
import { AUDIO_TIMINGS_V2 } from '../../data/audioTimingsV2.js'
import { LISTENING_PRACTICE_TASKS } from '../../data/listeningPracticeBank.js'
import { READING_PRACTICE_TASKS } from '../../data/readingPracticeBank.js'
import { WRITING_PRACTICE_TASKS } from '../../data/writingPracticeBank.js'
import { SPEAKING_PRACTICE_TASKS } from '../../data/speakingPracticeBank.js'
import { MOCK_EXAM_FORMS } from '../../data/mockFormsData.js'
import {
  REF_ACADEMIC_READING_PAPERS,
  REF_GT_READING_PAPERS,
  REF_LISTENING_PAPERS,
  normaliseRefAnswer,
} from './refPapersData.js'
import { REF_WRITING_DATA } from './refWritingData.js'
import { REF_SPEAKING_PARTS } from './refSpeakingData.js'
import { getRefAudioTrack, REF_TRANSCRIPT_LINES } from '../refAudioManifest.js'
import { getSim25CatalogEntries, loadSim25Form } from './simTests/manifest.js'

const KIND_LABELS = {
  gap: 'Form & note completion',
  table: 'Table completion',
  map: 'Map labelling',
  mcq: 'Multiple choice',
  multi: 'Multiple selection',
  matching: 'Matching',
  flowchart: 'Flowchart completion',
  tfng: 'True / False / Not Given',
  ynng: 'Yes / No / Not Given',
  headings: 'Matching headings',
  'matching-info': 'Matching information',
  'matching-features': 'Matching features',
  'sentence-endings': 'Sentence endings',
  wordbank: 'Summary completion',
  short: 'Short-answer questions',
  diagram: 'Diagram labelling',
}

function syntheticPeaks(lines, duration, count = 280) {
  const peaks = []
  let seed = Math.max(17, Math.round(duration * 13))
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
  for (let i = 0; i < count; i++) {
    const sec = (i / count) * duration
    const active = lines.some((l) => sec >= l.start && sec <= l.end)
    peaks.push(active ? Number((0.18 + rand() * 0.72).toFixed(3)) : Number((rand() * 0.06).toFixed(3)))
  }
  return peaks
}

export function buildV2AudioTrack(audioPath, transcript, id, timingsMap = AUDIO_TIMINGS_V2) {
  const meta = timingsMap?.[audioPath] || AUDIO_TIMINGS_V2[audioPath]
  const src = resolveIeltsAudioUrl(audioPath)
  const duration = meta?.duration || Math.max(30, (transcript?.length || 1) * 8)
  const lines = (transcript || []).map((entry, idx) => {
    const t = meta?.lines?.[entry.id]
    if (t) return { start: t.start, end: t.end }
    const slice = duration / Math.max(1, transcript.length)
    return { start: Number((idx * slice).toFixed(2)), end: Number(((idx + 0.92) * slice).toFixed(2)) }
  })
  const script = (transcript || []).map((entry) => [entry.speaker || 'Speaker', entry.text || ''])
  return {
    id: id || audioPath,
    src,
    duration,
    lines,
    peaks: syntheticPeaks(lines, duration),
    script,
  }
}

function normaliseKeyString(q) {
  if (q.kind === 'multi') return String(q.answer || '')
  const variants = new Set()
  if (q.answer) variants.add(String(q.answer).trim())
  if (Array.isArray(q.acceptedAnswers)) {
    q.acceptedAnswers.forEach((a) => {
      if (a) variants.add(String(a).trim())
    })
  }
  // If options use "A. Text" format and answer is "A", accept both "A" and full option label
  if (Array.isArray(q.options) && q.answer) {
    const match = q.options.find(
      (opt) => opt.trim().toUpperCase().startsWith(String(q.answer).trim().toUpperCase() + '.') || opt.trim().toUpperCase() === String(q.answer).trim().toUpperCase()
    )
    if (match) variants.add(match)
  }
  return Array.from(variants).join('|')
}

function formatChoiceDisplay(q) {
  if (!Array.isArray(q.options) || q.kind === 'multi') return q.options || undefined
  return q.options
}

function normalizeBankEntries(rawBank) {
  if (!Array.isArray(rawBank) || !rawBank.length) return null
  return rawBank.map((item, idx) => {
    if (typeof item === 'string') {
      return { letter: String.fromCharCode(65 + idx), text: item }
    }
    return {
      letter: String(item.letter || item.id || String.fromCharCode(65 + idx)),
      text: String(item.text || item.word || item.label || ''),
    }
  })
}

function groupV2Questions(questions, transcriptOrPassage, isListening, sourceContainer = null) {
  const indexById = new Map()
  ;(transcriptOrPassage || []).forEach((item, idx) => {
    indexById.set(item.id, idx)
  })

  const headingBank = normalizeBankEntries(sourceContainer?.headingBank)
  const featureBank = normalizeBankEntries(sourceContainer?.featureBank)
  const wordBank = normalizeBankEntries(sourceContainer?.wordBank)
  const endingsBank = normalizeBankEntries(sourceContainer?.endingsBank)

  const groups = []
  let current = null

  for (const q of questions || []) {
    const groupKind =
      q.kind === 'gap' || q.kind === 'table' || q.kind === 'short' || q.kind === 'diagram'
        ? 'completion'
        : q.kind
    const direction =
      q.kind === 'diagram'
        ? 'Label the diagram below. Check the word limit shown for each answer.'
        : q.kind === 'table'
          ? 'Complete the table below. Check the word limit shown for each answer.'
          : q.kind === 'short'
            ? 'Answer the questions below. Check the word limit shown for each answer.'
            : groupKind === 'completion'
              ? 'Complete the notes below. Check the word limit shown for each answer.'
              : q.kind === 'tfng'
                ? 'Do the following statements agree with the information in the text? Choose Not Given if the information is missing.'
                : q.kind === 'ynng'
                  ? "Do the following statements agree with the writer's views? Choose Not Given if the writer gives no opinion."
                  : q.kind === 'multi'
                    ? `Choose ${q.selectCount || 2} letters.`
                    : q.kind === 'headings'
                      ? 'Choose the correct heading for each paragraph from the list of headings below.'
                      : q.kind === 'matching' || q.kind === 'matching-info' || q.kind === 'matching-features' || q.kind === 'sentence-endings'
                        ? 'Match each item with the correct option.'
                        : q.kind === 'map'
                          ? 'Label the map using the letters shown.'
                          : q.kind === 'wordbank'
                            ? 'Complete the summary using the list of words below.'
                            : q.kind === 'flowchart'
                              ? 'Complete the flow chart below. Check the word limit shown for each answer.'
                              : 'Choose the correct answer.'

    if (!current || current.groupKind !== groupKind || current.direction !== direction) {
      current = { kind: q.kind, groupKind, direction, questions: [] }
      if (q.kind === 'headings') {
        current.headings = true
        if (headingBank) {
          current.optionBank = headingBank
          current.optionBankTitle = 'List of Headings'
          current.optionBankKind = 'headings'
        }
      } else if (q.kind === 'matching-features' && featureBank) {
        current.optionBank = featureBank
        current.optionBankTitle = 'List of Options'
        current.optionBankKind = 'matching-features'
      } else if (q.kind === 'wordbank' && wordBank) {
        current.optionBank = wordBank
        current.optionBankTitle = 'Word Bank'
        current.optionBankKind = 'wordbank'
        current.wordBank = wordBank.map((w) => w.text)
      } else if (q.kind === 'sentence-endings' && endingsBank) {
        current.optionBank = endingsBank
        current.optionBankTitle = 'List of Endings'
        current.optionBankKind = 'sentence-endings'
      }
      groups.push(current)
    }

    let proof = null
    if (isListening) {
      const lineIdx = indexById.has(q.paragraph) ? indexById.get(q.paragraph) : 0
      proof = [lineIdx, lineIdx]
    } else {
      proof = q.evidenceQuote || null
    }

    const basePrompt = String(q.prompt || '').replace(/_{4,}/g, '_____')
    const promptText =
      (groupKind === 'completion' || q.kind === 'flowchart') && q.limitHint && !basePrompt.toUpperCase().includes(q.limitHint.toUpperCase())
        ? `${basePrompt} (${q.limitHint.toLowerCase()})`
        : basePrompt
    const key = normaliseKeyString(q)
    current.questions.push({
      n: q.num,
      id: q.id,
      kind: q.kind,
      selectCount: q.selectCount,
      text: promptText,
      key,
      options: formatChoiceDisplay(q),
      multiOptions: q.kind === 'multi' ? q.options : undefined,
      proof,
      paragraphId: q.paragraph,
      reason: q.why || q.paraphraseBridge || '',
      paraphraseBridge: q.paraphraseBridge || '',
      trapType: q.trapType || '',
      remedialUnit: q.remedialUnit || '',
      distractorQuote: q.distractorQuote || '',
      maxWords: q.maxWords || null,
      limitHint: q.limitHint || '',
    })
  }

  return groups
}

export function isUnifiedAnswerCorrect(q, value) {
  if (q.kind === 'multi') {
    const parseSet = (str) =>
      String(str || '')
        .toUpperCase()
        .split(/[\s,]+/)
        .map((s) => s.replace(/[^A-Z]/g, ''))
        .filter(Boolean)
        .sort()
        .join(',')
    const expected = parseSet(q.key)
    const given = parseSet(value)
    return Boolean(expected) && expected === given
  }
  const givenNorm = normaliseRefAnswer(value)
  if (!givenNorm) return false
  return String(q.key)
    .split('|')
    .some((accepted) => {
      const accNorm = normaliseRefAnswer(accepted)
      if (givenNorm === accNorm) return true
      // Match leading letter if option is "B. The studio" and key is "B"
      const givenLetter = givenNorm.match(/^([a-z])\./)?.[1]
      const accLetter = accNorm.match(/^([a-z])\./)?.[1]
      if (givenLetter && givenLetter === accNorm) return true
      if (accLetter && givenNorm === accLetter) return true
      return false
    })
}

export function adaptV2ListeningTask(task, setIndex, partNumber) {
  const audioTrack = buildV2AudioTrack(task.audio, task.transcript, task.id)
  const groups = groupV2Questions(task.questions, task.transcript, true, task)
  const items = groups.flatMap((g) => g.questions)
  const rawKinds = [...new Set((task.questions || []).map((q) => q.kind).filter(Boolean))]
  const kinds = [...new Set(rawKinds.map((k) => KIND_LABELS[k] || k))]
  return {
    id: task.id,
    setNumber: setIndex,
    part: partNumber,
    category: kinds[0] || 'Listening',
    formats: kinds.join(' & '),
    allKinds: rawKinds,
    title: task.title,
    start: items[0]?.n || 1,
    audio: audioTrack,
    visual: task.visual || null,
    groups,
    items,
  }
}

export function adaptV2ReadingTask(task, setIndex, partNumber) {
  const paragraphs = (task.passage || []).map((p) => p.text)
  const groups = groupV2Questions(task.questions, task.passage, false, task)
  const items = groups.flatMap((g) => g.questions)
  const rawKinds = [...new Set((task.questions || []).map((q) => q.kind).filter(Boolean))]
  const kinds = [...new Set(rawKinds.map((k) => KIND_LABELS[k] || k))]
  return {
    id: task.id,
    setNumber: setIndex,
    part: partNumber,
    category: kinds[0] || 'Reading',
    formats: kinds.join(' & '),
    allKinds: rawKinds,
    title: task.title,
    start: items[0]?.n || 1,
    paragraphs,
    visual: task.visual || null,
    groups,
    items,
  }
}

function parsePartNum(partField) {
  if (typeof partField === 'number') return partField
  const m = String(partField || '').match(/(\d)/)
  return m ? Number(m[1]) : 1
}

const REF_L_CATEGORIES = [
  ['Form completion', 'Form completion & multiple choice'],
  ['Map labelling', 'Notes, map labelling & short answers'],
  ['Multiple choice', 'Multiple choice & matching'],
  ['Note completion', 'Note completion'],
]

export function getUnifiedListeningSets(part) {
  const refPaper = REF_LISTENING_PAPERS[part - 1]
  const [refCat, refFmt] = REF_L_CATEGORIES[part - 1] || ['Listening', 'Listening']
  const list = []
  if (refPaper) {
    list.push({
      ...refPaper,
      id: `ref-l-p${part}`,
      setNumber: 1,
      part,
      category: refCat,
      formats: refFmt,
      isRefCore: true,
    })
  }
  const extras = LISTENING_PRACTICE_TASKS.filter((t) => parsePartNum(t.part) === part)
  extras.forEach((task, idx) => {
    list.push(adaptV2ListeningTask(task, idx + 2, part))
  })
  return list
}

const REF_R_CATEGORIES = {
  academic: [
    ['True / False / Not Given', 'Identifying information & note completion'],
    ['Matching headings', 'Matching headings & sentence completion'],
    ['Yes / No / Not Given', "Writer's views, multiple choice & short answers"],
  ],
  gt: [
    ['True / False / Not Given', 'Matching & identifying information'],
    ['Note completion', 'Workplace instructions & note completion'],
    ['Yes / No / Not Given', "Writer's views, multiple choice & short answers"],
  ],
}

export function getUnifiedReadingSets(part, isGt = false) {
  const refBank = isGt ? REF_GT_READING_PAPERS : REF_ACADEMIC_READING_PAPERS
  const refPaper = refBank[part - 1]
  const [refCat, refFmt] = (isGt ? REF_R_CATEGORIES.gt : REF_R_CATEGORIES.academic)[part - 1] || ['Reading', 'Reading']
  const list = []
  if (refPaper) {
    list.push({
      ...refPaper,
      id: `ref-r-${isGt ? 'gt' : 'ac'}-p${part}`,
      setNumber: 1,
      part,
      category: refCat,
      formats: refFmt,
      isRefCore: true,
    })
  }
  const trackKey = isGt ? 'gt' : 'academic'
  const extras = READING_PRACTICE_TASKS.filter((t) => t.track === trackKey && t.part === part)
  extras.forEach((task, idx) => {
    list.push(adaptV2ReadingTask(task, idx + 2, part))
  })
  return list
}

const GENERIC_T1_CHECKS = [
  'Did you open with a clear overview without raw numbers?',
  'Did you group and compare the main highs, lows, and shifts directly?',
  'Did you use accurate figures, time periods, and units throughout?',
]

function modelToText(band8Model) {
  if (!band8Model) return ''
  if (typeof band8Model === 'string') return band8Model
  if (Array.isArray(band8Model.paragraphs)) {
    return band8Model.paragraphs.map((p) => (typeof p === 'string' ? p : p.text || '')).join('\n\n')
  }
  return ''
}

function normalizeChecks(task, fallback) {
  if (Array.isArray(task?.selfAudit) && task.selfAudit.length) {
    return task.selfAudit.map((a) => (typeof a === 'string' ? a : `${a.criterion}: ${a.check}`))
  }
  if (Array.isArray(task?.selfChecks) && task.selfChecks.length) return task.selfChecks
  return fallback
}

function modelParagraphs(band8Model) {
  if (!band8Model || !Array.isArray(band8Model.paragraphs)) return null
  return band8Model.paragraphs.map((p, idx) =>
    typeof p === 'string'
      ? { label: `Paragraph ${idx + 1}`, text: p, examinerNote: '' }
      : { label: p.label || `Paragraph ${idx + 1}`, text: p.text || '', examinerNote: p.examinerNote || '' }
  )
}

export function getUnifiedWritingSets(part, isGt = false) {
  const { BM } = REF_WRITING_DATA
  const list = []

  if (part === 1 && !isGt) {
    list.push({
      id: 'ref-w-ac-report',
      category: 'Line Graph',
      title: 'Visits to two local museums',
      prompt: BM.report.prompt,
      minWords: 150,
      minutes: 20,
      refChart: 'report',
      checks: BM.report.checks,
      excerpt: BM.report.excerpt,
    })
    list.push({
      id: 'ref-w-ac-comparison',
      category: 'Bar Chart',
      title: 'Why residents use their library',
      prompt: BM.comparison.prompt,
      minWords: 150,
      minutes: 20,
      refChart: 'comparison',
      checks: BM.comparison.checks,
      excerpt: BM.comparison.excerpt,
    })
    WRITING_PRACTICE_TASKS.filter((t) => t.track === 'academic' && t.part === 1).forEach((t) => {
      const cat = t.archetype?.includes('Bar')
        ? 'Bar Chart'
        : t.archetype?.includes('Pie')
          ? 'Pie Chart'
          : t.archetype?.includes('Table')
            ? 'Data Table'
            : t.archetype?.includes('Process')
              ? 'Process Diagram'
              : t.archetype?.includes('Map')
                ? 'Map Comparison'
                : t.archetype?.includes('Line')
                  ? 'Line Graph'
                  : 'Mixed Visual'
      list.push({
        id: t.id,
        category: cat,
        title: t.title,
        prompt: t.prompt,
        minWords: t.minWords || 150,
        minutes: t.minutes || 20,
        visual: t.visual,
        checks: normalizeChecks(t, GENERIC_T1_CHECKS),
        planningChecklist: t.planningChecklist || null,
        band6Pitfall: t.band6Pitfall || null,
        band8Paragraphs: modelParagraphs(t.band8Model),
        excerpt: modelToText(t.band8Model),
        remedialUnit: t.remedialUnit || null,
      })
    })
    return list
  }

  if (part === 1 && isGt) {
    list.push({
      id: 'ref-w-gt-letter',
      category: 'Formal Letter',
      title: 'Write to lost property',
      prompt: BM.letter.prompt,
      tasks: BM.letter.tasks,
      minWords: 150,
      minutes: 20,
      register: 'Formal (Unknown Recipient)',
      salutation: 'Dear Sir or Madam,',
      signOff: 'Yours faithfully,',
      checks: BM.letter.checks,
      excerpt: BM.letter.excerpt,
    })
    WRITING_PRACTICE_TASKS.filter((t) => t.track === 'gt' && t.part === 1).forEach((t) => {
      list.push({
        id: t.id,
        category: t.archetype || 'Letter',
        title: t.title,
        prompt: t.prompt,
        tasks: t.bullets || null,
        minWords: t.minWords || 150,
        minutes: t.minutes || 20,
        register: t.register || null,
        salutation: t.salutation || null,
        signOff: t.signOff || null,
        checks: normalizeChecks(t, BM.letter.checks),
        planningChecklist: t.planningChecklist || null,
        band6Pitfall: t.band6Pitfall || null,
        band8Paragraphs: modelParagraphs(t.band8Model),
        excerpt: modelToText(t.band8Model),
        remedialUnit: t.remedialUnit || null,
      })
    })
    return list
  }

  // Task 2 Essays (shared)
  list.push({
    id: 'ref-w-essay',
    category: 'Discuss Both Views',
    title: 'Broad education vs specialist study',
    prompt: BM.essay.prompt,
    minWords: 250,
    minutes: 40,
    checks: BM.essay.checks,
    excerpt: BM.essay.excerpt,
  })
  WRITING_PRACTICE_TASKS.filter((t) => t.part === 2).forEach((t) => {
    list.push({
      id: t.id,
      category: t.archetype || 'Essay',
      title: t.title,
      prompt: t.prompt,
      minWords: t.minWords || 250,
      minutes: t.minutes || 40,
      checks: normalizeChecks(t, BM.essay.checks),
      planningChecklist: t.planningChecklist || null,
      band6Pitfall: t.band6Pitfall || null,
      band8Paragraphs: modelParagraphs(t.band8Model),
      excerpt: modelToText(t.band8Model),
      remedialUnit: t.remedialUnit || null,
    })
  })
  return list
}

const SPEAKING_CATEGORIES = {
  1: ['Neighbourhood', 'Work & Study', 'Hometown', 'Weather & Outdoors', 'Food & Cooking', 'Transport', 'Learning'],
  2: ['Places', 'Skills', 'Public Places', 'Travel & Plans', 'Conversations', 'Local Business', 'Tools & Objects', 'Events', 'Routines'],
  3: ['Future of Learning', 'Lifelong Learning', 'Urban Design', 'Travel & Environment', 'Media & Debate', 'Local Commerce', 'Work & Leisure'],
}

function buildSpeakingExaminerTrack(audioPath, lineKeys, id, timingsMap = AUDIO_TIMINGS_V2) {
  if (!audioPath) return null
  const meta = timingsMap?.[audioPath] || AUDIO_TIMINGS_V2[audioPath]
  const src = resolveIeltsAudioUrl(audioPath)
  const duration = meta?.duration || Math.max(14, (lineKeys?.length || 1) * 7)
  const lines = (lineKeys || []).map((key, idx) => {
    const t = meta?.lines?.[key]
    if (t) return { start: t.start, end: t.end }
    const slice = duration / Math.max(1, lineKeys.length)
    return { start: Number((idx * slice).toFixed(2)), end: Number(((idx + 0.92) * slice).toFixed(2)) }
  })
  return {
    id: id || audioPath,
    src,
    duration,
    lines,
    peaks: syntheticPeaks(lines, duration, 120),
  }
}

export function getUnifiedSpeakingSets(part) {
  const refInfo = REF_SPEAKING_PARTS[part]
  const refAudioId = `q${part}`
  const refTrack = getRefAudioTrack(refAudioId)
  const refPrompt = REF_TRANSCRIPT_LINES[refAudioId]?.[0]?.[1] || ''
  const cats = SPEAKING_CATEGORIES[part] || []

  const list = [
    {
      id: `ref-sp-p${part}`,
      part,
      category: cats[0] || `Part ${part}`,
      title: refInfo.practice,
      tip: refInfo.tip,
      prompt: refPrompt,
      bullets: part === 2 ? refInfo.practiceCue : null,
      questions: part !== 2 ? [refPrompt, refInfo.follow] : null,
      questionDetails: null,
      review: refInfo.review,
      follow: refInfo.follow,
      roundingOff: part === 2 && refInfo.follow ? [refInfo.follow] : null,
      audioId: refAudioId,
      audioTrack: refTrack,
      modelText: null,
    },
  ]

  SPEAKING_PRACTICE_TASKS.filter((t) => t.part === part).forEach((task, idx) => {
    const qList = Array.isArray(task.questions)
      ? task.questions
      : Array.isArray(task.turns)
        ? task.turns.map((tr, i) => ({
            id: tr.id || `${task.id}-q${i + 1}`,
            prompt: tr.question || tr.prompt || '',
            band6Pitfall: tr.band6Pitfall || '',
            band8Model: tr.band8Model || '',
            examinerNote: tr.examinerNote || '',
          }))
        : []

    const lineKeys =
      part === 2
        ? ['p2-prompt']
        : qList.map((q, i) => q.id || `${task.id}-q${i + 1}`)
    const exTrack = task.examinerAudio
      ? buildSpeakingExaminerTrack(task.examinerAudio, lineKeys, `${task.id}-ex`, AUDIO_TIMINGS_V2)
      : refTrack

    const roundingOff = Array.isArray(task.cueCard?.roundingOff)
      ? task.cueCard.roundingOff
      : task.cueCard?.roundingOff
        ? [task.cueCard.roundingOff]
        : []

    const cuePrompt = task.cueCard?.topic || task.cueCard?.prompt || task.title

    list.push({
      id: task.id,
      part,
      category: cats[idx + 1] || task.topic || `Set ${idx + 2}`,
      title: task.title,
      accentLabel: task.accentLabel || '',
      tip:
        part === 2
          ? 'You have one minute to make notes. Then speak for one to two minutes.'
          : part === 1
            ? 'Answer naturally in 2 to 4 sentences with one concrete personal detail.'
            : 'Take a clear position, explain why, and consider a concrete example or limitation.',
      prompt: part === 2 ? cuePrompt : qList[0]?.prompt || task.title,
      bullets: part === 2 ? task.cueCard?.bullets || [] : null,
      questions: part !== 2 ? qList.map((q) => q.prompt) : null,
      questionDetails: part !== 2 ? qList : null,
      prepNotesExample: task.cueCard?.prepNotesExample || task.prepNotesExample || null,
      band6Contrast: task.cueCard?.band6Contrast || task.band6Contrast || null,
      roundingOff,
      roundingOffModels: task.cueCard?.roundingOffModels || null,
      review:
        part === 2
          ? 'Did you cover every bullet on the cue card and keep speaking smoothly past 1:30?'
          : 'Did you extend each answer with a concrete detail rather than a one-line reply?',
      follow:
        part === 2
          ? roundingOff[0] || refInfo.follow
          : qList[qList.length - 1]?.prompt || refInfo.follow,
      audioId: task.examinerAudio ? null : refAudioId,
      audioTrack: exTrack,
      modelText:
        part === 2
          ? task.cueCard?.modelTranscript || null
          : qList.map((q) => `${q.prompt}\n${q.band8Model || ''}`).join('\n\n'),
      modelAudioUrl: task.modelAudio ? resolveIeltsAudioUrl(task.modelAudio) : null,
    })
  })

  return list
}

export function adaptSimFormToMockSpec(form, number, timingsMap = AUDIO_TIMINGS_V2) {
  const listeningPapers = form.listening.parts.map((part, pIdx) => {
    const audioTrack = buildV2AudioTrack(
      part.audio,
      part.transcript,
      `${form.id}-l-${pIdx + 1}`,
      timingsMap
    )
    const groups = groupV2Questions(part.questions, part.transcript, true, part)
    const items = groups.flatMap((g) => g.questions)
    return {
      id: `${form.id}-l-${pIdx + 1}`,
      title: part.title,
      start: items[0]?.n || pIdx * 10 + 1,
      audio: audioTrack,
      visual: part.visual || null,
      groups,
      items,
    }
  })
  const readingPapers = form.reading.passages.map((pass, pIdx) => {
    const paragraphs = (pass.paragraphs || []).map((p) => p.text)
    const groups = groupV2Questions(pass.questions, pass.paragraphs, false, pass)
    const items = groups.flatMap((g) => g.questions)
    return {
      id: `${form.id}-r-${pIdx + 1}`,
      title: pass.title,
      start: items[0]?.n || 1,
      paragraphs,
      visual: pass.visual || null,
      groups,
      items,
    }
  })

  const sp = form.speaking || null
  const speakingAudioTracks = sp
    ? {
        part1: sp.part1?.audio
          ? buildSpeakingExaminerTrack(
              sp.part1.audio,
              (sp.part1.questions || []).map((_, i) => `p1-${i}`),
              `${form.id}-sp1`,
              timingsMap
            )
          : null,
        part2: sp.part2?.audio
          ? buildSpeakingExaminerTrack(sp.part2.audio, ['p2-prompt'], `${form.id}-sp2`, timingsMap)
          : null,
        part3: sp.part3?.audio
          ? buildSpeakingExaminerTrack(
              sp.part3.audio,
              (sp.part3.questions || []).map((_, i) => `p3-${i}`),
              `${form.id}-sp3`,
              timingsMap
            )
          : null,
      }
    : null

  return {
    id: form.id,
    number,
    title: `Simulated test · ${number}`,
    subtitle:
      form.subtitle || 'Complete unseen timed exam across Listening, Reading, Writing, and Speaking.',
    durationLabel: 'About 2 h 42 min',
    source: number <= 3 ? 'v2' : 'sim25',
    reviewSeconds: form.listening?.reviewSeconds || 120,
    listeningPapers,
    readingPapers,
    writingTasks: form.writing.tasks,
    speakingData: sp ? { ...sp, audioTracks: speakingAudioTracks } : null,
  }
}

export function getUnifiedMockTests(isGt = false) {
  const trackKey = isGt ? 'gt' : 'academic'
  const tests = [
    {
      id: 'sim-1',
      number: 1,
      title: 'Simulated test · 1',
      subtitle: 'Take a complete timed paper with a single listening pass and a spoken interview.',
      durationLabel: 'About 2 h 42 min',
      source: 'reference',
      listeningPapers: REF_LISTENING_PAPERS,
      readingPapers: isGt ? REF_GT_READING_PAPERS : REF_ACADEMIC_READING_PAPERS,
      writingTasks: null,
      speakingMode: 'reference',
    },
  ]

  const v2Forms = MOCK_EXAM_FORMS.filter((f) => f.track === trackKey)
  v2Forms.forEach((form, idx) => {
    tests.push(adaptSimFormToMockSpec(form, idx + 2, AUDIO_TIMINGS_V2))
  })

  getSim25CatalogEntries(isGt).forEach((entry) => {
    tests.push(entry)
  })

  return tests
}

export async function resolveUnifiedMockTest(setId, isGt = false) {
  const syncTests = getUnifiedMockTests(isGt)
  const hit = syncTests.find((t) => t.id === setId) || syncTests[0]
  if (!hit.isLazy) return hit
  const loaded = await loadSim25Form(hit.id, isGt)
  if (!loaded) return syncTests[0]
  return adaptSimFormToMockSpec(loaded.form, loaded.number, loaded.timings)
}
