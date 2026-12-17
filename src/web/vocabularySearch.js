import topics from './vocabularyTopics.json'
import organized from './vocabularyOrganized.json'
import catalog from './vocabularyCatalog.json'
import { countries, placePhrases, placeWords } from './vocabularyLesson01'
import { numberGroups } from './vocabularyLesson02'
import { vocabularyJapanese } from './vocabularySupport'
import { vocabularyStudyGloss } from './vocabularyStudyLocale'
import { vocabularyStudyPlan } from './vocabularyStudyInventory'
import { vocabularyFirstOccurrence } from './vocabularyDedup'
import { vocabularyReviewAudioTopic } from './vocabularyStudyMode'
import { vocabularyReviewedAudio } from './vocabularyReviewedMedia'

export { vocabularyStudyGloss }

export function vocabularySearchAudio(entry) {
  const topic = entry?.lesson
  const term = entry?.term
  if (!topic || !term) return { key: term || '', fallbackTopic: undefined }
  const original = vocabularyReviewedAudio(term, topic)
  const prior = topic === 38 && term === 'PIN' ? undefined : vocabularyFirstOccurrence(term, topic)?.chapter
  const fallback =
    (original?.topic !== topic && original?.topic) ||
    vocabularyReviewAudioTopic(topic, term) ||
    (prior < topic ? prior : undefined)
  return {
    key: original?.key || term,
    fallbackTopic: fallback,
  }
}

const topicByLesson = new Map(topics.map((t) => [t.sourceLesson, t]))

let cachedIndex = null
const cachedGlosses = new Map()

function normalize(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[’‘`]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
}

export function buildVocabularySearchIndex() {
  if (cachedIndex) return cachedIndex

  const entries = []
  const seen = new Set()

  const add = ({ term, ja = '', note = '', group = '', lesson, cue = '', canonical = '' }) => {
    if (typeof term !== 'string') return
    const cleanTerm = String(term || '').trim()
    if (!cleanTerm || !lesson) return
    const normTerm = normalize(cleanTerm)
    const key = `${lesson}:${normTerm}`
    if (seen.has(key)) return
    seen.add(key)

    const meta = topicByLesson.get(lesson)
    const cleanJa = String(ja || '').trim() || vocabularyJapanese(cleanTerm, lesson) || ''
    const rawNote = String(note || '').trim()
    const cleanNote = /source[- ]extraction/i.test(rawNote) ? '' : rawNote
    const cleanGroup = String(group || '').trim()
    const cleanCue = String(cue || '').trim()

    entries.push({
      id: key,
      lesson,
      lessonTopic: meta?.topic || '',
      lessonJa: meta?.ja || '',
      term: cleanTerm,
      canonical: canonical || undefined,
      ja: cleanJa,
      note: cleanNote,
      group: cleanGroup,
      cue: cleanCue,
      _term: normTerm,
      _termParts: normTerm.split(/[\/(),\s-]+/).filter(Boolean),
      _ja: normalize(cleanJa),
      _note: normalize(cleanNote),
      _group: normalize(cleanGroup),
      _cue: normalize(cleanCue),
    })
  }

  // Lesson 1: Countries and nationalities
  for (const row of countries) {
    add({
      term: row.country,
      ja: row.ja,
      note: row.nationality,
      group: 'Countries',
      lesson: 1,
    })
    add({
      term: row.nationality,
      ja: row.nationalityJa,
      note: row.country,
      group: 'Nationalities',
      lesson: 1,
    })
  }
  for (const item of placeWords) {
    add({ term: item.en, ja: item.ja, group: 'Places and origins', lesson: 1 })
  }
  for (const item of placePhrases) {
    add({ term: item.en, ja: item.ja, group: 'Asking where someone is from', lesson: 1 })
  }

  // Lesson 2: Numbers
  for (const group of numberGroups) {
    for (const item of group.items) {
      add({
        term: item.term,
        ja: item.ja,
        cue: item.cue,
        note: item.cue ? `${item.cue} · ${group.en}` : group.en,
        group: group.en,
        lesson: 2,
      })
    }
  }

  // Lessons 3 to 78: Organized lessons (preferred with definitions & section titles)
  for (const lesson of organized.lessons || []) {
    for (const group of lesson.groups || []) {
      for (const raw of group.items || []) {
        const term = Array.isArray(raw) ? raw[0] : raw
        const note = Array.isArray(raw) ? raw[1] || '' : ''
        add({
          term,
          note,
          group: group.title || '',
          lesson: lesson.sourceLesson,
        })
      }
    }
  }
  // The body atlas adds these real, recorded distinctions to its word bank
  // without replacing the original organized source.
  for (const term of ['eyelid','pupil','iris']) add({ term, lesson: 14, group: 'The head and face' })

  // Backfill any remaining terms from vocabularyCatalog so all 4,200+ items are searchable
  for (const topic of catalog.topics || []) {
    const allTerms = [...(topic.core || []), ...(topic.extra || [])]
    for (const term of allTerms) {
      add({ term, lesson: topic.sourceLesson })
    }
    for (const variant of topic.variants || []) {
      if (typeof variant === 'string') {
        add({ term: variant, lesson: topic.sourceLesson })
      } else if (variant?.from) {
        add({ term: variant.from, canonical: variant.to, note: variant.note, lesson: topic.sourceLesson })
      }
    }
  }

  cachedIndex = entries
  return cachedIndex
}

function scoreEntry(entry, q, tokens, j) {
  let score = 0
  const t = entry._term
  const c = entry._cue

  if (t === q || (j && j === q) || (c && c === q)) {
    return 1000
  }
  if (j && j.startsWith(q) && !/[\p{L}\p{M}\p{N}]/u.test(Array.from(j.slice(q.length))[0] || '')) {
    score = 820
  } else if (t.startsWith(q) || (j && j.startsWith(q)) || (c && c.startsWith(q))) {
    score = 800
  } else if (entry._termParts.some((part) => part === q)) {
    score = 720
  } else if (entry._termParts.some((part) => part.startsWith(q))) {
    score = 640
  } else if (t.includes(q)) {
    score = 520
  } else if (j && j.includes(q)) {
    score = 500
  } else if (c && c.includes(q)) {
    score = 460
  } else if (entry._note && entry._note.includes(q)) {
    score = 260
  } else if (entry._group && entry._group.includes(q)) {
    score = 180
  } else if (tokens.length > 1) {
    const haystack = `${t} ${j} ${entry._note} ${entry._group} ${c}`
    if (tokens.every((tok) => haystack.includes(tok))) {
      score = 320
    }
  }

  if (!score) return 0
  // Prefer cleaner shorter terms and items with definitions/Japanese on ties
  score -= Math.min(40, t.length * 0.4)
  if (entry.note) score += 12
  if (j) score += 8
  return score
}

export function vocabularySearchGloss(entry, activeLanguage) {
  const lang = activeLanguage === 'en' ? 'ja' : activeLanguage
  const ja = lang === 'ja' ? vocabularyStudyPlan(entry.lesson)?.jaGloss : null
  const exact = vocabularyStudyGloss(entry.term, entry.lesson, lang, ja?.[entry.term])
  if (exact) return exact
  if (entry.canonical) {
    const canonical = vocabularyStudyGloss(entry.canonical, entry.lesson, lang, ja?.[entry.canonical])
    if (canonical) return canonical
  }
  return lang === 'ja' ? entry.ja || null : null
}

export function searchVocabularyWords(query, { limit = 60, lang = 'en' } = {}) {
  const q = normalize(query)
  if (!q) return { items: [], total: 0 }

  const tokens = q.split(' ').filter(Boolean)
  const index = buildVocabularySearchIndex()
  const ranked = []
  const selectedGloss = ['en', 'ja', 'ne', 'zh', 'ko'].includes(lang)
  if (selectedGloss && !cachedGlosses.has(lang)) {
    cachedGlosses.set(lang,index.map(entry => normalize(vocabularySearchGloss(entry,lang))))
  }
  const glosses = selectedGloss && cachedGlosses.get(lang)

  for (let i=0;i<index.length;i++) {
    const entry = index[i]
    const s = scoreEntry(entry, q, tokens, glosses ? glosses[i] : entry._ja)
    if (s > 0) ranked.push({ entry, score: s })
  }

  ranked.sort((a, b) => b.score - a.score || a.entry.lesson - b.entry.lesson || a.entry.term.localeCompare(b.entry.term))

  return {
    total: ranked.length,
    items: ranked.slice(0, limit).map((r) => r.entry),
  }
}

export function filterVocabularyTopics(query, topicList = topics) {
  const q = normalize(query)
  if (!q) return topicList
  const tokens = q.split(' ').filter(Boolean)
  const numeric = /^\d+$/.test(q) ? Number(q) : null

  return topicList.filter((topic) => {
    if (numeric !== null && topic.sourceLesson === numeric) return true
    const en = normalize(topic.topic)
    const ja = normalize(topic.ja)
    const pad = String(topic.sourceLesson).padStart(2, '0')
    if (en.includes(q) || ja.includes(q) || pad === q) return true
    if (tokens.length > 1) {
      const both = `${en} ${ja}`
      return tokens.every((tok) => both.includes(tok))
    }
    return false
  })
}
