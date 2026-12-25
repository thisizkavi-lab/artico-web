import band1a1 from './curriculum/band-1a1.json'
import band1a2 from './curriculum/band-1a2.json'
import band1b from './curriculum/band-1b.json'
import band1c from './curriculum/band-1c.json'
import bandInterP1 from './curriculum/band-inter-p1.json'
import bandInterP2 from './curriculum/band-inter-p2.json'
import bandInterP3 from './curriculum/band-inter-p3.json'
import bandAdv from './curriculum/band-adv.json'
import overviewData from './curriculum/overview-chapters.json'
import overviewI18nData from './curriculum/overview-chapters-i18n.json'
import graduationData from './curriculum/graduation-library.json'
import artManifest from './readingArtManifest.json'
import audioManifest from './readingAudioManifest.json'

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/'

export function readingAssetUrl(rel) {
  if (!rel) return ''
  if (/^(?:https?:|data:|blob:)/.test(rel)) return rel
  return `${BASE_URL}${String(rel).replace(/^\/+/, '')}`
}

export const READING_ASSETS = {
  meme1: readingAssetUrl('assets/reading/memes/expectation-reality.png'),
  storyCover: readingAssetUrl('assets/reading/handoff/story_cover.png'),
}

export const ART_MANIFEST = artManifest || { covers: {}, spreads: {} }
export const AUDIO_MANIFEST = audioManifest || { units: {} }

export function getBookCoverAsset(unitId) {
  const rel = ART_MANIFEST?.covers?.[unitId]
  return rel ? readingAssetUrl(rel) : null
}

export function getBookSpreadAsset(unitId, spreadNum) {
  const rel = ART_MANIFEST?.spreads?.[unitId]?.[String(spreadNum)]
  return rel ? readingAssetUrl(rel) : null
}

export function getUnitAudioAsset(unitId, spreadNum = null) {
  const entry = AUDIO_MANIFEST?.units?.[unitId]
  if (!entry) return null
  if (spreadNum != null && entry.spreads && entry.spreads[String(spreadNum)]) {
    return readingAssetUrl(entry.spreads[String(spreadNum)])
  }
  if (typeof entry === 'string') return readingAssetUrl(entry)
  if (entry.full) return readingAssetUrl(entry.full)
  return null
}

/* --------------------------------------------------------------------------
   MULTILINGUAL GLOSS PACK (1,444 terms across EN / JA / KO / ZH / NE)
   Lazy-loaded into a split Vite chunk so first paint stays instant while
   every dictionary/translation lookup resolves immediately once warmed.
   -------------------------------------------------------------------------- */
let glossPackCache = null
let glossPackPromise = null

export function loadMultilingualGlossPack() {
  if (glossPackCache) return Promise.resolve(glossPackCache)
  if (!glossPackPromise) {
    glossPackPromise = import('./curriculum/multilingual-gloss-pack.json')
      .then((mod) => {
        const data = mod?.default || mod
        glossPackCache = data?.terms || {}
        return glossPackCache
      })
      .catch(() => {
        glossPackCache = {}
        return glossPackCache
      })
  }
  return glossPackPromise
}

export function getCachedGlossPack() {
  return glossPackCache || {}
}

export const SUPPORTED_GLOSS_LOCALES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'ja', label: '日本語', short: 'JA' },
  { code: 'ko', label: '한국어', short: 'KO' },
  { code: 'zh', label: '中文', short: 'ZH' },
  { code: 'ne', label: 'नेपाली', short: 'NE' },
]

export function resolveGlossLocale(preference = 'auto', appLang = 'en') {
  if (preference && preference !== 'auto' && ['en', 'ja', 'ko', 'zh', 'ne'].includes(preference)) {
    return preference
  }
  const norm = String(appLang || 'en').toLowerCase().slice(0, 2)
  if (['ja', 'ko', 'zh', 'ne'].includes(norm)) return norm
  return 'en'
}

/* --------------------------------------------------------------------------
   TEXT & INLINE GLOSS ANNOTATION HELPERS
   -------------------------------------------------------------------------- */
function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeRegExp(str) {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function countWords(text) {
  const m = String(text || '').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g)
  return m ? m.length : 0
}

/**
 * Safely wraps the first occurrence of each glossed term/phrase in a block of
 * plain English prose into clickable `<span class="vocab-token">` spans.
 */
export function annotateHtmlWithGloss(plainText, glossObj = null) {
  const safe = escapeHtml(plainText)
  if (!glossObj || typeof glossObj !== 'object') return safe
  const keys = Object.keys(glossObj)
    .map((k) => k.trim())
    .filter((k) => k.length >= 2)
    .sort((a, b) => b.length - a.length)
  if (!keys.length) return safe

  const parts = [safe]
  for (const rawKey of keys) {
    const keyLower = rawKey.toLowerCase()
    const re = new RegExp(`(?<![A-Za-z0-9'])(${escapeRegExp(escapeHtml(rawKey))})(?![A-Za-z0-9'])`, 'i')
    let matched = false
    for (let i = 0; i < parts.length; i++) {
      const seg = parts[i]
      if (seg.startsWith('<span class="vocab-token"')) continue
      const m = re.exec(seg)
      if (m) {
        const before = seg.slice(0, m.index)
        const hit = m[1]
        const after = seg.slice(m.index + m[0].length)
        const tokenSpan = `<span class="vocab-token" data-vocab="${escapeHtml(keyLower)}">${hit}</span>`
        const replacement = []
        if (before) replacement.push(before)
        replacement.push(tokenSpan)
        if (after) replacement.push(after)
        parts.splice(i, 1, ...replacement)
        matched = true
        break
      }
    }
    if (matched) continue
  }
  return parts.join('')
}

function normalizePalette(raw) {
  const p = String(raw || '').toLowerCase().trim()
  const map = {
    rain: 'rain',
    sky: 'rain',
    blue: 'rain',
    sea: 'rain',
    water: 'rain',
    river: 'rain',
    sun: 'sun',
    gold: 'sun',
    amber: 'sun',
    honey: 'sun',
    warm: 'sun',
    morning: 'sun',
    sage: 'sage',
    forest: 'sage',
    green: 'sage',
    garden: 'sage',
    meadow: 'sage',
    leaf: 'sage',
    bakery: 'bakery',
    clay: 'bakery',
    earth: 'bakery',
    terracotta: 'bakery',
    ochre: 'bakery',
    wood: 'bakery',
    berry: 'berry',
    rose: 'berry',
    coral: 'berry',
    red: 'berry',
    plum: 'berry',
    dusk: 'dusk',
    night: 'dusk',
    indigo: 'dusk',
    twilight: 'dusk',
    midnight: 'dusk',
    star: 'dusk',
    linen: 'linen',
    stone: 'linen',
    cream: 'linen',
    sand: 'linen',
    mist: 'linen',
  }
  if (map[p]) return map[p]
  for (const [k, v] of Object.entries(map)) {
    if (p.includes(k)) return v
  }
  return 'linen'
}

/* --------------------------------------------------------------------------
   UNIT NORMALIZATION ACROSS ALL 8 LOCKED CURRICULUM BANDS (200 UNITS)
   -------------------------------------------------------------------------- */
function normalizeElementaryBook(book, levelId, moduleId, moduleTitle, bandLabel) {
  const spreads = (book.spreads || []).map((sp, i) => {
    const plain = String(sp.text || '').trim()
    const num = sp.spread || i + 1
    return {
      spread: num,
      plain,
      html: annotateHtmlWithGloss(plain, book.gloss),
      artDirection: sp.artDirection || '',
      img: getBookSpreadAsset(book.id, num),
    }
  })
  const wordCount = spreads.reduce((acc, s) => acc + countWords(s.plain), 0)
  return {
    id: book.id,
    levelId,
    levelTitle: 'Elementary',
    moduleId,
    moduleTitle,
    bandLabel,
    band: book.band,
    title: book.title,
    world: book.world || '',
    mode: book.mode || '',
    palette: normalizePalette(book.palette),
    pureFlow: Boolean(book.pureFlow),
    format: book.pureFlow ? 'Pure Flow Book' : `${spreads.length}-spread book`,
    totalPages: spreads.length,
    wordCount,
    thumb: getBookCoverAsset(book.id),
    spreads,
    check: book.check || null,
    gloss: book.gloss || {},
    kind: 'storybook',
  }
}

function normalizeInterP1Unit(u, moduleId, moduleTitle) {
  const blocks = (u.blocks || []).map((b, i) => ({
    index: i,
    speaker: b.speaker || '',
    role: b.role || '',
    timestamp: b.timestamp || '',
    label: b.label || '',
    depth: typeof b.depth === 'number' ? b.depth : 0,
    votes: typeof b.votes === 'number' ? b.votes : null,
    flair: b.flair || '',
    isOp: Boolean(b.isOp),
    plain: String(b.text || '').trim(),
    html: annotateHtmlWithGloss(b.text || '', u.gloss),
  }))
  const wordCount = blocks.reduce((acc, b) => acc + countWords(b.plain), 0)
  return {
    id: u.id,
    levelId: 'intermediate',
    levelTitle: 'Intermediate',
    moduleId,
    moduleTitle,
    band: u.band,
    cluster: u.cluster || '',
    title: u.title,
    format: u.format || 'forum-thread',
    formatLabel: u.formatLabel || 'Real-World Text',
    subreddit: u.subreddit || '',
    postFlair: u.postFlair || '',
    contextCard: u.contextCard || '',
    pureFlow: Boolean(u.pureFlow),
    totalPages: 1,
    wordCount,
    blocks,
    check: u.check || null,
    gloss: u.gloss || {},
    kind: 'inter-p1',
  }
}

function normalizeInterProseUnit(u, moduleId, moduleTitle, kind) {
  const paragraphs = (u.paragraphs || []).map((p, i) => {
    const plain = typeof p === 'string' ? p.trim() : String(p?.text || '').trim()
    return {
      index: i,
      heading: typeof p === 'object' ? p.heading || '' : '',
      plain,
      html: annotateHtmlWithGloss(plain, u.gloss),
    }
  })
  const wordCount = paragraphs.reduce((acc, p) => acc + countWords(p.plain), 0)
  return {
    id: u.id,
    levelId: 'intermediate',
    levelTitle: 'Intermediate',
    moduleId,
    moduleTitle,
    band: u.band,
    section: u.section || '',
    title: u.title,
    format: u.format || 'essay',
    formatLabel: u.formatLabel || u.section || 'Reading',
    voiceStyle: u.voiceStyle || '',
    contextCard: u.contextCard || '',
    pureFlow: Boolean(u.pureFlow),
    totalPages: 1,
    wordCount,
    paragraphs,
    check: u.check || null,
    gloss: u.gloss || {},
    kind,
  }
}

function normalizeAdvancedUnit(u, moduleId, moduleTitle) {
  const paragraphs = (u.paragraphs || []).map((p, i) => {
    const plain = typeof p === 'string' ? p.trim() : String(p?.text || '').trim()
    return {
      index: i,
      heading: typeof p === 'object' ? p.heading || '' : '',
      plain,
    }
  })
  const wordCount = paragraphs.reduce((acc, p) => acc + countWords(p.plain), 0)
  return {
    id: u.id,
    levelId: 'advanced',
    levelTitle: 'Advanced',
    moduleId,
    moduleTitle,
    band: u.band,
    readingMode: u.readingMode || 'Close Literary Craft',
    title: u.title,
    authorCredit: u.authorCredit || 'Classic World Excerpt',
    voiceStyle: u.voiceStyle || '',
    format: u.readingMode || 'Close Reading',
    formatLabel: u.readingMode || 'Close Reading',
    contextCard: u.contextCard || '',
    beforeReadingTip: u.beforeReadingTip || '',
    pureFlow: Boolean(u.pureFlow),
    totalPages: 1,
    wordCount,
    paragraphs,
    craftNotes: Array.isArray(u.craftNotes) ? u.craftNotes : [],
    check: u.check || null,
    gloss: u.gloss || {},
    kind: 'advanced',
  }
}

/* Group Advanced 24 units cleanly into the 6 Non-Linear Reading Mode shelves */
const ADV_MODE_MODULES = [
  {
    id: 'adv-loop',
    shortLabel: 'Loop-Back',
    title: 'Loop-Back Reading',
    subtitle: 'Notice clues on paragraph one that transform once you reach the ending.',
    modes: ['Loop-Back Reading'],
  },
  {
    id: 'adv-satire',
    shortLabel: 'Absurdism & Satire',
    title: 'Absurdism & Satire',
    subtitle: 'Hear deadpan irony, social parody, and exaggeration played with a straight face.',
    modes: ['Absurdism & Satire'],
  },
  {
    id: 'adv-voice',
    shortLabel: 'Voice & Memory',
    title: 'Voice, Memory & Perspective',
    subtitle: 'Follow shifting inner thought, sensory recall, and unspoken tension.',
    modes: ['Voice, Memory & Perspective'],
  },
  {
    id: 'adv-infer',
    shortLabel: 'Contextual Inference',
    title: 'Contextual Inference',
    subtitle: 'Decode unfamiliar literary and scientific ideas purely through live context.',
    modes: ['Contextual Inference'],
  },
  {
    id: 'adv-rhetoric',
    shortLabel: 'Rhetoric & Argument',
    title: 'Rhetoric & Moral Argument',
    subtitle: 'Track cadence, moral urgency, and counter-argument in classic prose.',
    modes: ['Rhetoric & Moral Argument'],
  },
  {
    id: 'adv-craft',
    shortLabel: 'Craft & Syntopical',
    title: 'Close Literary Craft & Syntopical',
    subtitle: 'Read sentence rhythm, imagery, and two thinkers side by side.',
    modes: ['Close Literary Craft', 'Syntopical Comparison'],
  },
]

const elem1a1Units = (band1a1.books || []).map((b) =>
  normalizeElementaryBook(b, 'elementary', '1a1', '1A-1 · First Spark', 'First 200 words'),
)
const elem1a2Units = (band1a2.books || []).map((b) =>
  normalizeElementaryBook(b, 'elementary', '1a2', '1A-2 · Curious Picture Books', 'Top 500 words'),
)
const elem1bUnits = (band1b.books || []).map((b) =>
  normalizeElementaryBook(b, 'elementary', '1b', '1B · Growing Stories & Wonder', 'Top 1,500 words'),
)
const elem1cUnits = (band1c.books || []).map((b) =>
  normalizeElementaryBook(b, 'elementary', '1c', '1C · Stories of the World', 'Top 3,000 words'),
)

const interP1Units = (bandInterP1.units || []).map((u) =>
  normalizeInterP1Unit(u, 'inter-p1', 'Part 1 · Real Life & Civic Formats'),
)
const interP2Units = (bandInterP2.units || []).map((u) =>
  normalizeInterProseUnit(u, 'inter-p2', 'Part 2 · Real Human Voices', 'inter-p2'),
)
const interP3Units = (bandInterP3.units || []).map((u) =>
  normalizeInterProseUnit(u, 'inter-p3', 'Part 3 · True Stories, Fiction & Parables', 'inter-p3'),
)

const advModules = ADV_MODE_MODULES.map((cfg) => ({
  id: cfg.id,
  shortLabel: cfg.shortLabel,
  title: cfg.title,
  subtitle: cfg.subtitle,
  units: (bandAdv.units || [])
    .filter((u) => cfg.modes.includes(u.readingMode))
    .map((u) => normalizeAdvancedUnit(u, cfg.id, cfg.title)),
}))

export const LEVELS = [
  {
    id: 'elementary',
    title: 'Elementary',
    subtitle: 'From your very first 3-sentence picture book to 3,000-word world stories.',
    scopeLabel: 'Core 1 to 3,000 words',
    checkpointId: 'cp_elem',
    checkpointTitle: 'Elementary Graduation',
    modules: [
      {
        id: '1a1',
        shortLabel: '1A-1 · First Spark',
        title: '1A-1 · First Spark',
        subtitle: band1a1.subtitle || 'Three-spread picture books with instant visual hooks.',
        units: elem1a1Units,
        afterCheckpoint: 'cp_1a1',
      },
      {
        id: '1a2',
        shortLabel: '1A-2 · Picture Books',
        title: '1A-2 · Curious Picture Books',
        subtitle: band1a2.subtitle || 'Five-spread stories plus two Pure Flow bonus books.',
        units: elem1a2Units,
        afterCheckpoint: 'cp_1a2',
      },
      {
        id: '1b',
        shortLabel: '1B · Growing Stories',
        title: '1B · Growing Stories & Wonder',
        subtitle: band1b.subtitle || 'Dialogues, cozy mysteries, curiosity nonfiction, and Pure Flow.',
        units: elem1bUnits,
        afterCheckpoint: 'cp_1b',
      },
      {
        id: '1c',
        shortLabel: '1C · World Stories',
        title: '1C · Stories of the World',
        subtitle: band1c.subtitle || 'Timeless classic fables, wisdom tales, and Pure Flow stories.',
        units: elem1cUnits,
      },
    ],
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    subtitle: 'Real-world civic & digital formats, intimate human voices, and unforgettable short fiction.',
    scopeLabel: 'Real-world, voices & stories',
    checkpointId: 'cp_inter',
    checkpointTitle: 'Intermediate Graduation',
    modules: [
      {
        id: 'inter-p1',
        shortLabel: 'Part 1 · Real Life & Civic',
        title: 'Part 1 · Real Life, Civic Life & Digital Formats',
        subtitle: 'Real-world threads, civic notices, contracts, receipts, and workplace memos.',
        units: interP1Units,
      },
      {
        id: 'inter-p2',
        shortLabel: 'Part 2 · Human Voices',
        title: 'Part 2 · Real Human Voices',
        subtitle: bandInterP2.subtitle || 'Letters, diaries, confessions, and timeless essays.',
        units: interP2Units,
      },
      {
        id: 'inter-p3',
        shortLabel: 'Part 3 · Stories & Parables',
        title: 'Part 3 · Weird True Stories, Fiction & Parables',
        subtitle: bandInterP3.subtitle || 'True mysteries, psychological twists, universal realism, and Pure Flow.',
        units: interP3Units,
      },
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced',
    subtitle: 'Unabridged literary, scientific, and philosophical craft across six non-linear reading modes.',
    scopeLabel: '6 reading modes & craft',
    checkpointId: 'cp_adv',
    checkpointTitle: 'Advanced Graduation',
    modules: advModules,
  },
]

export const ALL_UNITS = LEVELS.flatMap((lvl) => lvl.modules.flatMap((mod) => mod.units))
export const UNIT_BY_ID = Object.fromEntries(ALL_UNITS.map((u) => [u.id, u]))
export const LEVEL_BY_ID = Object.fromEntries(LEVELS.map((l) => [l.id, l]))

export const OVERVIEW_CHAPTERS = overviewData.chapters || []
export const OVERVIEW_I18N = overviewI18nData?.data || {}
export const GRADUATION_LIBRARY = graduationData || { shelves: [], books: [] }

export function getLocalizedOverview(chapterIndex = 0, locale = 'en') {
  const safeIdx = Math.max(0, Math.min(OVERVIEW_CHAPTERS.length - 1, chapterIndex))
  const enCh = OVERVIEW_CHAPTERS[safeIdx]
  const enUi = {
    pageTitle: 'Everything About Reading',
    backLabel: 'Reading',
    previous: '← Previous',
    next: 'Next →',
    startElementary: 'Start Elementary →',
    openLibrary: '48-Book Library',
    keyTakeaway: 'Key takeaway',
    practiceTip: 'Try on your next page',
    ofLabel: ' of ',
    replay: 'Replay',
    pause: 'Pause',
    play: 'Play',
  }
  if (!enCh) return { chapter: null, ui: enUi, locale: 'en' }
  const norm = String(locale || 'en').toLowerCase().slice(0, 2)
  const pack = OVERVIEW_I18N[norm]
  if (!pack || !pack.chapters?.[enCh.id]) {
    return { chapter: enCh, ui: enUi, locale: 'en' }
  }
  return {
    chapter: { ...enCh, ...pack.chapters[enCh.id] },
    ui: { ...enUi, ...(pack.ui || {}) },
    locale: norm,
  }
}

/* Build synchronous base VOCAB map from all 200 units' curated gloss objects */
export const VOCAB = {}
for (const u of ALL_UNITS) {
  for (const [term, def] of Object.entries(u.gloss || {})) {
    const key = term.trim().toLowerCase()
    if (!key) continue
    if (!VOCAB[key]) {
      VOCAB[key] = {
        word: term.trim(),
        en: String(def || '').trim(),
        pos: term.includes(' ') ? 'phrase' : 'word',
      }
    }
  }
}

/**
 * Resolves a term against both the unit-specific gloss and the 5-locale
 * multilingual-gloss-pack (en, ja, ko, zh, ne).
 */
export function lookupGlossEntry(rawKey, unit = null, preferredLocale = 'en') {
  const key = String(rawKey || '').trim().toLowerCase()
  if (!key) return null
  const pack = getCachedGlossPack()
  const packEntry = pack[key] || null
  let unitDef = null
  let displayWord = rawKey
  if (unit?.gloss) {
    for (const [k, v] of Object.entries(unit.gloss)) {
      if (k.trim().toLowerCase() === key) {
        displayWord = k.trim()
        unitDef = String(v || '').trim()
        break
      }
    }
  }
  const baseEntry = VOCAB[key]
  if (!packEntry && !unitDef && !baseEntry) return null
  const en = unitDef || packEntry?.en || baseEntry?.en || ''
  const localized =
    preferredLocale && preferredLocale !== 'en' && packEntry?.[preferredLocale]
      ? packEntry[preferredLocale]
      : null
  return {
    key,
    word: baseEntry?.word || displayWord,
    pos: key.includes(' ') ? 'phrase' : 'word',
    en,
    localized,
    locale: preferredLocale,
    translations: packEntry || { en },
  }
}

/* Build UNIT_QUIZZES from each unit's verified Act I `check` object */
export const UNIT_QUIZZES = Object.fromEntries(
  ALL_UNITS.map((u) => {
    const c = u.check
    if (!c) return [u.id, []]
    return [
      u.id,
      [
        {
          type: 'mcq',
          prompt: c.question,
          options: c.options || [],
          answer: c.answerIndex ?? 0,
          explain: c.why || '',
        },
      ],
    ]
  }),
)

/* Unseen Band Checkpoints & Graduation Tests */
export const CHECKPOINTS = {
  cp_1a1: {
    id: 'cp_1a1',
    levelId: 'elementary',
    title: 'First Spark Checkpoint',
    requires: elem1a1Units.map((u) => u.id),
    passScore: 2,
    passageTitle: 'The Blue Umbrella on the Bench',
    passage: [
      'Mina sits on a small bench by the red shop. Rain begins to fall from the gray sky, so she opens her blue umbrella and watches the wet street.',
      'A little dog runs up to the bench with mud on his paws. Mina smiles, holds the umbrella over both of them, and shares a warm piece of bread until the rain stops.',
    ],
    questions: [
      {
        type: 'mcq',
        prompt: 'Why does Mina open her blue umbrella?',
        options: [
          'The sun is too bright on the bench.',
          'Rain begins to fall from the sky.',
          'She wants to play a game with the dog.',
        ],
        answer: 1,
        explain: 'Rain begins to fall from the gray sky while Mina is sitting by the red shop.',
      },
      {
        type: 'tf',
        prompt: 'Mina shares both her umbrella and a piece of bread with the little dog.',
        answer: true,
        explain: 'She holds the umbrella over both of them and shares warm bread until the rain stops.',
      },
    ],
  },
  cp_1a2: {
    id: 'cp_1a2',
    levelId: 'elementary',
    title: 'Picture Books Checkpoint',
    requires: elem1a2Units.map((u) => u.id),
    passScore: 2,
    passageTitle: 'The Clock That Stopped at Seven',
    passage: [
      'Grandpa keeps an old round clock above the kitchen sink. Every evening at seven, its tiny brass bell rings twice to say that soup is ready.',
      'One cold Friday, the hands froze at seven and the bell stayed quiet. Leo climbed onto a wooden chair, found a small silver key behind the teacup shelf, and turned the back spring slowly. With a gentle click, the second hand woke up and the kitchen felt warm again.',
    ],
    questions: [
      {
        type: 'mcq',
        prompt: 'How did Leo get the old clock moving again?',
        options: [
          'He replaced the battery from the bakery.',
          'He found the silver key and turned the back spring.',
          'He tapped the brass bell twice with a spoon.',
        ],
        answer: 1,
        explain: 'Leo found the silver key behind the teacup shelf and wound the spring on the back.',
      },
      {
        type: 'mcq',
        prompt: 'What does the clock bell usually signal in the evening?',
        options: [
          'That it is time to feed the dog.',
          'That the mail has arrived.',
          'That soup is ready at seven.',
        ],
        answer: 2,
        explain: 'Every evening at seven, the tiny brass bell rings twice to say that soup is ready.',
      },
    ],
  },
  cp_1b: {
    id: 'cp_1b',
    levelId: 'elementary',
    title: 'Growing Stories Checkpoint',
    requires: elem1bUnits.map((u) => u.id),
    passScore: 2,
    passageTitle: 'The Note Inside the Library Book',
    passage: [
      'When Kenji opened a faded atlas on the third floor of the town library, a folded postcard slipped onto his knee. Across the back, neat blue ink read: "Look for the green harbor lighthouse on page forty-two. My grandfather painted its roof in 1968."',
      'Kenji turned straight to page forty-two and spotted a tiny pencil star beside a curved bay. Even though he had never met the writer, the quiet room suddenly felt shared with someone who had sat at the exact same desk years before.',
    ],
    questions: [
      {
        type: 'mcq',
        prompt: 'What made Kenji feel connected to a stranger in the quiet library?',
        options: [
          'A librarian told him a story about his own family.',
          'A postcard and tiny pencil star left inside the atlas showed someone else had loved the same page.',
          'He recognized his neighbor sitting across the table.',
        ],
        answer: 1,
        explain: 'The folded postcard and the pencil star on page forty-two made the desk feel quietly shared across time.',
      },
      {
        type: 'tf',
        prompt: 'The postcard writer asked Kenji to tear out page forty-two and mail it back.',
        answer: false,
        explain: 'The writer only invited the next reader to look at the green harbor lighthouse on page forty-two.',
      },
    ],
  },
  cp_elem: {
    id: 'cp_elem',
    levelId: 'elementary',
    nextLevelId: 'intermediate',
    title: 'Elementary Graduation Test',
    requires: elem1cUnits.map((u) => u.id),
    passScore: 2,
    passageTitle: 'The Lantern Maker Who Forgot to Sell',
    passage: [
      'In a hillside market town, an old lantern maker spent all autumn building one paper lantern with ribs of split bamboo and painted river birds. Neighbors stopped every morning to ask its price, and every morning she shook her head and said one corner still needed patience.',
      'On the first dark night of winter, the lane outside her door went black after a storm snapped the street wire. Without waiting for a buyer, she hung the finished lantern on her gatepost so returning workers could see the icy steps. By morning, three families asked her to teach them how to make lanterns of their own.',
    ],
    questions: [
      {
        type: 'mcq',
        prompt: 'Why did the lantern maker finally hang her lantern on the gatepost?',
        options: [
          'To advertise a higher price to wealthy travelers.',
          'Because a storm cut the streetlight and workers needed to see the icy steps.',
          'Because she was angry that nobody offered enough money.',
        ],
        answer: 1,
        explain: 'After the storm snapped the street wire, she used the lantern immediately to light the icy steps for returning workers.',
      },
      {
        type: 'mcq',
        prompt: 'What happened as a result of her generosity?',
        options: [
          'Someone stole the lantern before sunrise.',
          'Three families asked to learn her craft the very next morning.',
          'The town banned paper lanterns during winter.',
        ],
        answer: 1,
        explain: 'Seeing how useful and well made the lantern was, three families asked her to teach them how to make their own.',
      },
    ],
  },
  cp_inter: {
    id: 'cp_inter',
    levelId: 'intermediate',
    nextLevelId: 'advanced',
    title: 'Intermediate Graduation Test',
    requires: [...interP2Units.slice(0, 6), ...interP3Units.slice(0, 6)].map((u) => u.id),
    passScore: 2,
    passageTitle: 'Notice of Revised Building Access Hours',
    passage: [
      'Effective Monday, 14 October, the north lobby entrance will close at 20:00 sharp for elevator modernization. Residents returning after 20:00 should use the courtyard side door with their existing key fob; temporary paper passes issued during September will no longer unlock the reader.',
      'Management apologized for the short notice in a follow-up message after tenants pointed out that evening shift workers had not yet received replacement fobs. A staffed desk will therefore remain at the courtyard entrance until 23:30 all week so nobody is locked out.',
    ],
    questions: [
      {
        type: 'mcq',
        prompt: 'What happens if a resident tries to use a September paper pass after 20:00 on Monday?',
        options: [
          'It works at the north lobby until midnight.',
          'It will no longer unlock the courtyard reader, so they will need a key fob or the staffed desk.',
          'It automatically converts into a permanent digital pass.',
        ],
        answer: 1,
        explain: 'Temporary September paper passes stop working on the reader, though a staffed desk stays open until 23:30 all week.',
      },
      {
        type: 'mcq',
        prompt: 'Why did management add a staffed desk until 23:30?',
        options: [
          'Because tenants pointed out that evening shift workers still lacked replacement key fobs.',
          'Because the elevator contractors demanded extra security.',
          'Because the city required every apartment building to stay staffed overnight.',
        ],
        answer: 0,
        explain: 'Tenants flagged that evening shift workers had not yet received replacement fobs, prompting management to staff the door.',
      },
    ],
  },
  cp_adv: {
    id: 'cp_adv',
    levelId: 'advanced',
    title: 'Advanced Reader Graduation',
    requires: advModules.flatMap((m) => m.units).map((u) => u.id),
    passScore: 2,
    passageTitle: 'On Reading Slowly in an Age of Speed',
    passage: [
      'A hurried reader treats a book as a quarry, blasting through paragraphs in search of a single quotable stone to carry away. Yet the finest sentences do not surrender their weight to extraction; they alter the temperature of the room in which you think.',
      'When you pause to notice why a writer withheld an adjective, or why a comic scene suddenly turns hushed on its final clause, you cease to be a mere consumer of summaries. You enter a quiet conversation across centuries, testing another mind against your own.',
    ],
    questions: [
      {
        type: 'mcq',
        prompt: 'What contrast does the author draw with the quarry metaphor?',
        options: [
          'Paper books are heavier to carry than digital summaries.',
          'Extracting isolated quotes misses how fine prose reshapes a reader\'s thinking through craft and rhythm.',
          'Modern readers should avoid highlighting sentences altogether.',
        ],
        answer: 1,
        explain: 'The passage contrasts extractive skimming for quotes with attentive reading that notices craft, tone, and thought.',
      },
      {
        type: 'mcq',
        prompt: 'According to the second paragraph, what turns a reader from a consumer of summaries into a participant in a conversation?',
        options: [
          'Reading at least fifty pages before breakfast every morning.',
          'Noticing small craft decisions like withheld adjectives and tonal shifts.',
          'Memorizing the biography of every author beforehand.',
        ],
        answer: 1,
        explain: 'Pausing to notice deliberate stylistic choices draws the reader into an active dialogue with the writer\'s mind.',
      },
    ],
  },
}

export function isCheckpointUnlocked(cp, completedUnits) {
  if (!cp || !Array.isArray(cp.requires)) return true
  const doneSet = new Set(completedUnits || [])
  return cp.requires.every((uid) => doneSet.has(uid))
}

export function estimateMinutes(unit) {
  const wc = unit?.wordCount || 150
  const mins = Math.max(1, Math.round(wc / 145))
  if (mins <= 1) return '1 min'
  if (mins <= 2) return '1-2 min'
  return `${mins} min`
}

export function getShortModuleLabel(mod) {
  if (!mod) return ''
  return mod.shortLabel || mod.title
}

export function getUnitArtifactKind(unit) {
  if (!unit) return 'book'
  if (unit.levelId === 'elementary') return 'storybook'
  if (unit.levelId === 'advanced') return 'monograph'
  const f = String(unit.format || '').toLowerCase()
  if (f.includes('chat')) return 'chat'
  if (f.includes('email') || f.includes('letter') || f.includes('memo')) return 'mail'
  if (f.includes('forum') || f.includes('thread')) return 'forum'
  if (f.includes('review') || f.includes('meme')) return 'reviews'
  if (f.includes('receipt') || f.includes('scam') || f.includes('claim') || f.includes('court') || f.includes('lease') || f.includes('ballot') || f.includes('official') || f.includes('customs') || f.includes('town-hall')) return 'notice'
  if (f.includes('diary') || f.includes('notebook') || f.includes('confession')) return 'diary'
  return 'margin'
}

export function getShortFormatTag(unit) {
  if (!unit) return ''
  if (unit.pureFlow) return 'Pure Flow'
  if (unit.formatLabel) return unit.formatLabel
  if (unit.mode) return unit.mode
  return String(unit.format || '').split('·')[0].trim()
}

export function getAdvancedEditionMeta(unit) {
  if (!unit) return { author: 'Classic Excerpt', year: '' }
  return {
    author: unit.authorCredit || 'World Literature',
    year: unit.readingMode || '',
  }
}

/* --------------------------------------------------------------------------
   WORD-LADDER PROGRESS & MILESTONE ENGINE
   -------------------------------------------------------------------------- */
export function computeReadingProgress(completedUnits = []) {
  const doneSet = new Set(completedUnits || [])
  let wordsRead = 0
  let completedCount = 0
  const bandCounts = {}

  for (const u of ALL_UNITS) {
    if (doneSet.has(u.id)) {
      completedCount += 1
      wordsRead += u.wordCount || 0
      bandCounts[u.moduleId] = (bandCounts[u.moduleId] || 0) + 1
    }
  }

  // Calibrated core-lemma exposure curve across the 200-unit invisible ladder
  const ratio = ALL_UNITS.length ? completedCount / ALL_UNITS.length : 0
  const estimatedCoreWords = Math.min(
    5500,
    Math.round(
      wordsRead <= 450
        ? Math.min(240, wordsRead * 0.55)
        : wordsRead <= 3100
          ? 240 + ((wordsRead - 450) / 2650) * 320
          : wordsRead <= 14500
            ? 560 + ((wordsRead - 3100) / 11400) * 980
            : wordsRead <= 40500
              ? 1540 + ((wordsRead - 14500) / 26000) * 1500
              : 3040 + Math.min(1, (wordsRead - 40500) / 56000) * 2460,
    ),
  )

  // Nation / NGSL everyday English text coverage curve
  let everydayCoveragePct = 0
  if (estimatedCoreWords >= 5000) everydayCoveragePct = 97
  else if (estimatedCoreWords >= 3000) everydayCoveragePct = Math.round(92 + ((estimatedCoreWords - 3000) / 2000) * 5)
  else if (estimatedCoreWords >= 1500) everydayCoveragePct = Math.round(85 + ((estimatedCoreWords - 1500) / 1500) * 7)
  else if (estimatedCoreWords >= 500) everydayCoveragePct = Math.round(72 + ((estimatedCoreWords - 500) / 1000) * 13)
  else if (estimatedCoreWords > 0) everydayCoveragePct = Math.max(15, Math.round((estimatedCoreWords / 500) * 72))

  // Next motivational target
  const targets = [100, 500, 1500, 3000, 5000, 10000, 25000, 50000, 96000]
  const nextWordTarget = targets.find((t) => wordsRead < t) || 96675

  return {
    completedCount,
    totalUnits: ALL_UNITS.length,
    pct: Math.round(ratio * 100),
    wordsRead,
    estimatedCoreWords,
    everydayCoveragePct,
    nextWordTarget,
    bandCounts,
  }
}

export function getCompletionMilestone(unit, completedUnits = []) {
  const prog = computeReadingProgress(completedUnits)
  if (!unit) return null

  const lvl = LEVEL_BY_ID[unit.levelId]
  const mod = lvl?.modules.find((m) => m.id === unit.moduleId)
  const modDone = mod ? mod.units.every((u) => completedUnits.includes(u.id)) : false

  if (modDone && mod) {
    return {
      kicker: 'Band Complete',
      headline: `You finished ${mod.title}!`,
      detail: `You have read ${prog.wordsRead.toLocaleString()} words so far, covering roughly ${prog.everydayCoveragePct}% of everyday English smoothly.`,
    }
  }
  if (unit.pureFlow) {
    return {
      kicker: 'Pure Flow Unlocked',
      headline: 'Effortless reading speed achieved',
      detail: `You just glided through ${unit.wordCount} words with zero vocabulary friction. Total read: ${prog.wordsRead.toLocaleString()} words.`,
    }
  }
  if (prog.completedCount === 1) {
    return {
      kicker: 'First Reading Complete',
      headline: `You just read your first ${prog.wordsRead} English words!`,
      detail: 'Keep going: finishing your first 10 micro-books locks in the core foundation words of everyday English.',
    }
  }
  if (prog.completedCount === 5) {
    return {
      kicker: 'Momentum Building',
      headline: '5 books finished!',
      detail: `${prog.wordsRead.toLocaleString()} words read. Five more books completes First Spark!`,
    }
  }
  if (prog.everydayCoveragePct >= 92 && prog.completedCount >= 70) {
    return {
      kicker: 'Everyday Fluency Milestone',
      headline: `You can now read ~${prog.everydayCoveragePct}% of everyday English smoothly`,
      detail: `${prog.wordsRead.toLocaleString()} words read across ${prog.completedCount} readings.`,
    }
  }
  return {
    kicker: 'Reading Progress',
    headline: `${prog.wordsRead.toLocaleString()} words read`,
    detail: `~${prog.estimatedCoreWords.toLocaleString()} core words encountered (~${prog.everydayCoveragePct}% of everyday English).`,
  }
}
