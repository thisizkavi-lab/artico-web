import { FLAGSHIP_LISTENING_STUDY } from './flagshipListeningStudy.js'
import { EXPANDED_LISTENING_STUDY } from './expandedListeningStudy.js'
import { FLAGSHIP_READING_STUDY } from './flagshipReadingStudy.js'
import { EXPANDED_READING_STUDY } from './expandedReadingStudy.js'

const LISTENING_ORDER = [
  'l0-connected-speech',
  'l1-photo-aspect',
  'l1-spatial-hypernyms',
  'l2-prompt-openers',
  'l2-indirect-responses',
  'l2-statements-echo',
  'l3-lookahead-speakers',
  'l3-intention-graphics',
  'l3-paraphrase-traps',
  'l4-monologue-zones',
  'l4-graphic-intention',
  'l4-stamina-accents',
]

const READING_ORDER = [
  'r0-chunk-reading',
  'r0-polysemy-collocations',
  'r5-clause-skeleton',
  'r5-verbs-participles',
  'r5-prep-conj-matrix',
  'r5-transitivity-nouns',
  'r6-bidirectional-insertion',
  'r6-tense-lexical-flow',
  'r7-genre-scanning',
  'r7-paraphrase-not-inference',
  'r7-chat-and-insertion',
  'r7-double-triple-synthesis',
  'r7-75min-pacing',
]

function orderByIds(items, order) {
  const map = new Map(items.map((item) => [item.id, item]))
  const ordered = []
  for (const id of order) {
    if (map.has(id)) {
      ordered.push(map.get(id))
      map.delete(id)
    }
  }
  for (const leftover of map.values()) ordered.push(leftover)
  return ordered
}

export const LISTENING_STUDY_LESSONS = orderByIds(
  [...FLAGSHIP_LISTENING_STUDY, ...EXPANDED_LISTENING_STUDY],
  LISTENING_ORDER,
)

export const READING_STUDY_LESSONS = orderByIds(
  [...FLAGSHIP_READING_STUDY, ...EXPANDED_READING_STUDY],
  READING_ORDER,
)

export const ALL_TOEIC_STUDY_LESSONS = [
  ...LISTENING_STUDY_LESSONS,
  ...READING_STUDY_LESSONS,
]

export function getStudyLessons(section, partFilter = null) {
  const list = section === 'listening' ? LISTENING_STUDY_LESSONS : READING_STUDY_LESSONS
  if (partFilter === null || partFilter === undefined) return list
  return list.filter((lesson) => lesson.part === Number(partFilter))
}

export function getStudyLessonById(id) {
  return ALL_TOEIC_STUDY_LESSONS.find((lesson) => lesson.id === id) ?? null
}
