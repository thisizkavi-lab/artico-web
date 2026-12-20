// Lazy per-lesson spoken-language usage loader for Vocabulary flip-card backs.
// Vite code-splits ./vocab-usage/lesson*.js into small per-lesson chunks so
// opening one vocabulary lesson never downloads thousands of sentences at once.

const modules = import.meta.glob('./vocab-usage/lesson*.js')
const loadedCache = new Map()
const inflightCache = new Map()

function moduleKeyForLesson(topic) {
  const pad = String(Number(topic)).padStart(2, '0')
  return `./vocab-usage/lesson${pad}.js`
}

export function hasLessonSpokenUsage(topic) {
  return Boolean(modules[moduleKeyForLesson(topic)])
}

export function getCachedLessonSpokenUsage(topic) {
  return loadedCache.get(Number(topic)) ?? null
}

export function loadLessonSpokenUsage(topic) {
  const num = Number(topic)
  if (loadedCache.has(num)) return Promise.resolve(loadedCache.get(num))
  if (inflightCache.has(num)) return inflightCache.get(num)
  const loader = modules[moduleKeyForLesson(num)]
  if (!loader) return Promise.resolve(null)
  const promise = loader()
    .then((mod) => {
      const table = mod?.default || mod || null
      if (table) loadedCache.set(num, table)
      inflightCache.delete(num)
      return table
    })
    .catch((err) => {
      inflightCache.delete(num)
      console.error(`Failed to load vocabulary spoken usage for lesson ${num}:`, err)
      return null
    })
  inflightCache.set(num, promise)
  return promise
}

export function resolveSpokenUsageEntry(table, term) {
  if (!table || !term) return null
  if (table[term]) return { key: term, entry: table[term] }
  const parts = String(term).split(/\s*\/\s*/).map((s) => s.trim()).filter(Boolean)
  for (const part of parts) {
    if (table[part]) return { key: part, entry: table[part] }
  }
  return null
}

export function vocabularySpokenUsage(topic, term) {
  const table = loadedCache.get(Number(topic))
  return resolveSpokenUsageEntry(table, term)?.entry ?? null
}

export function usageAudioKey(term) {
  return `usage::${term}`
}
