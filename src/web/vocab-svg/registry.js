// Dynamic per-lesson SVG module loaders (Lessons 03 through 78).
// Vite splits import.meta.glob('./lessons/lesson*.jsx') into tiny per-lesson chunks
// so opening one vocabulary topic only loads that topic's SVG vectors!

const modules = import.meta.glob('./lessons/lesson*.jsx')
const loadedCache = new Map()
const inflightCache = new Map()

export function normalizeVocabTerm(term) {
  return String(term || '')
    .normalize('NFKC')
    .toLocaleLowerCase('en')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '')
    .trim()
}

function moduleKeyForLesson(lesson) {
  const pad = String(lesson).padStart(2, '0')
  return `./lessons/lesson${pad}.jsx`
}

export function hasLessonVectorModule(lesson) {
  return Boolean(modules[moduleKeyForLesson(lesson)])
}

export function getCachedLessonRenderer(lesson, term) {
  const mod = loadedCache.get(Number(lesson))
  if (!mod) return undefined
  return resolveRendererFromModule(mod, term)
}

export function resolveRendererFromModule(mod, term) {
  if (!mod) return null
  const map = mod.LESSON_VECTORS || mod.default
  if (!map) return null
  if (typeof map === 'function') return map
  const raw = String(term || '').trim()
  if (map[raw]) return map[raw]
  const norm = normalizeVocabTerm(raw)
  if (map[norm]) return map[norm]
  for (const [k, fn] of Object.entries(map)) {
    if (normalizeVocabTerm(k) === norm) return fn
  }
  const termParts = norm.split(/\s*\/\s*/).filter(Boolean)
  for (const [k, fn] of Object.entries(map)) {
    const keyParts = normalizeVocabTerm(k).split(/\s*\/\s*/).filter(Boolean)
    if (keyParts.length > 1 && keyParts.includes(norm)) return fn
    if (termParts.length > 1 && termParts.some((part) => keyParts.includes(part))) return fn
  }
  return null
}

export function loadLessonVectorModule(lesson) {
  const num = Number(lesson)
  if (loadedCache.has(num)) {
    return Promise.resolve(loadedCache.get(num))
  }
  if (inflightCache.has(num)) {
    return inflightCache.get(num)
  }
  const loader = modules[moduleKeyForLesson(num)]
  if (!loader) {
    return Promise.resolve(null)
  }
  const p = loader()
    .then((mod) => {
      loadedCache.set(num, mod)
      inflightCache.delete(num)
      return mod
    })
    .catch((err) => {
      inflightCache.delete(num)
      console.error(`Failed to load vocabulary SVG module for lesson ${num}:`, err)
      return null
    })
  inflightCache.set(num, p)
  return p
}
