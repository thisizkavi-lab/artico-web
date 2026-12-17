// Editorial terms are keyed to one real lesson and the exact English learner
// label. Never borrow a same-spelled term from a different lesson.
const modules = import.meta.glob('./vocabularyEditorial/lesson[0-9][0-9].json', { eager: true, import: 'default' })
const topics = Object.fromEntries(Object.entries(modules).map(([file, values]) => [
  Number(file.match(/lesson(\d+)\.json$/)[1]), values,
]))
const supports = new Set(['ja', 'ne', 'zh', 'ko'])

export function vocabularyEditorialGloss(term, topic, lang) {
  if (!supports.has(lang)) return null
  const terms = topics[topic]
  if (!terms || !Object.hasOwn(terms, term)) return null
  const data = terms[term]
  return Object.hasOwn(data, lang) ? data[lang] : null
}

export function vocabularyEditorialNote(term, topic, lang) {
  if (!supports.has(lang)) return null
  const terms = topics[topic]
  if (!terms || !Object.hasOwn(terms, term)) return null
  const notes = terms[term]?._n
  return notes && Object.hasOwn(notes, lang) ? notes[lang] : null
}
