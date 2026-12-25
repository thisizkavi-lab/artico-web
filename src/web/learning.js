import { sanitizePracticeSets } from './phrasePractice.js'
import { migrateLegacyLessonPath } from './chapterNumbers.js'
import { parseVocabularyBookmark, vocabularyModeHref, vocabularyPracticeWordToken } from './vocabularyStudyMode.js'

export const STORAGE_KEY = 'artico.web.learning.v1'
export const TONGUE_TWISTERS_DONE_KEY = 'foundation-tongue-twisters-done'
const RENUMBER_MARKER = 'artico.web.chapter34-inserted.v1'
export const emptyLearning = {
  version: 1,
  last: null,
  lastPractice: null,
  positions: {},
  saved: [],
  savedDetails: {},
  responses: {},
  indices: {},
  practiceSets: {},
  mode: 'shadow',
  speed: 1,
  soundSpeed: 0.75,
}
const SOCIAL_LESSON_ID = '(?:0?[1-9]|[1-9]\\d|1[0-3]\\d|14[0-5])'
const validView = new RegExp(
  `^(?:\\/lesson\\/${SOCIAL_LESSON_ID}\\/(?:study|practice|reader|words|phrases)(?:\\/(?:first|friend))?(?:\\?(?:phrase=phrase-(?:friend|coworker)|line=[a-zA-Z0-9_-]{1,80}))?|\\/other-half\\/learn\\/0[1-6](?:\\?step=(?:predict|transfer))?|\\/other-half(?:\\/(?:(?:0[1-9]|1[0-3])(?:\\/(?:study|practice))?|introduction))?(?:\\?view=(?:unspoken|habits|worlds|opening|slang|adult|reference|ref-(?:0[1-9]|1[1-3])))?|\\/foundation\\/(?:orientation|how-it-works|letters|hear|write|sounds|tongue-intro|lr)(?:\\/(?:study|practice|chunks|whole))?|\\/application\\/storytelling\\/(?:0[1-9]|1\\d|2[0-8])\\/(?:study|practice)|\\/application\\/smalltalk\\/(?:0[1-9]|1[0-2])\\/(?:study|practice)|\\/application\\/reading\\/(?:(?:elementary|intermediate|advanced)(?:\\/[a-z0-9-]{1,70})?|overview(?:\\/[1-5])?|checkpoint\\/[a-z0-9_-]{1,50}|saved|(?:home|short|stories|everyday|media|ideas|literature|saved)\\/(?:study|practice)(?:\\?text=[a-z0-9-]{1,70})?)|\\/application\\/ideas\\/(?:home|0[1-8])\\/(?:study|practice)(?:\\?task=0[1-8]-[a-z])?|\\/application\\/presentations\\/(?:0[1-9]|1\\d|20)\\/(?:study|practice)|\\/application\\/presentations\\/(?:blueprint|cases|guide|registry)|\\/application\\/academic(?:\\/lesson\\/(?:0[1-9]|[12]\\d|3[0-2])\\/(?:study|practice)|\\/(?:language|workshops|sources)(?:\\?[a-z0-9=&_-]{1,120})?)?|\\/application\\/writing(?:\\/(?:lab|workshops|portfolio)(?:\\?[a-zA-Z0-9=&_-]{1,140})?|\\/expression(?:\\/(?:0[1-9]|1[0-5])(?:\\/(?:study|practice))?)?|\\/creative(?:\\/(?:0[1-9]|1\\d|20)(?:\\/(?:study|practice))?)?)?|\\/application\\/other-half(?:\\/(?:(?:0[1-9]|1[0-3])(?:\\/(?:study|practice))?|introduction))?)$`,
)
const normalizeLrPath = (path) => typeof path === 'string' && path.startsWith('/foundation/lr/')
  ? (path.endsWith('/study') ? '/foundation/tongue-intro/study' : '/foundation/tongue-intro/practice') : path
const isPractice = (path) =>
  /\/practice(?:[/?]|$)/.test(path) || /\/foundation\/lr\/(?:chunks|whole)/.test(path)

export function sanitizeLearning(input) {
  if (!input || input.version !== 1) return { ...emptyLearning }
  const positions = Object.fromEntries(
    Object.entries(input.positions ?? {}).map(([path, top]) => [normalizeLrPath(path), top]).filter(
      ([path, value]) =>
        validView.test(path) && Number.isFinite(value) && value >= 0 && value < 1000000,
    ),
  )
  const indices = Object.fromEntries(
    Object.entries(input.indices ?? {}).filter(
      ([key, value]) =>
        (['first', 'friend', 'lr'].includes(key) ||
          /^chapter-(?:0?[1-9]|[1-9]\d|1[0-3]\d|14[0-5])$/.test(key)) &&
        Number.isInteger(value) &&
        value >= 0 &&
        value < (/^chapter-/.test(key) ? 500 : 3),
    ),
  )
  // The same library holds both Social phrases and Vocabulary words. The
  // browser quota is the real limit; never drop valid selections on reload.
  const savedKeys = new Set(Array.isArray(input.saved)
    ? input.saved.filter((value) => typeof value === 'string')
    : [])
  const saved = [...savedKeys]
  const savedDetails = Object.fromEntries(
    Object.entries(input.savedDetails ?? {})
      .filter(
        ([key, item]) =>
          savedKeys.has(key) &&
          /^(?:ch\d{2}-(?:line\d+|v\d+|b\d+|p\d+)|[a-zA-Z0-9_-]{1,80})$/.test(key) &&
          item &&
          typeof item.en === 'string' &&
          item.en.length < 5000 &&
          typeof item.ja === 'string' &&
          item.ja.length < 2000 &&
          (key.startsWith('vocab-')
            ? String(item.chapter).padStart(2,'0') === parseVocabularyBookmark(key)?.topic
            : /^(?:0?[1-9]|[1-9]\d|1[0-3]\d|14[0-5])$/.test(String(item.chapter ?? ''))),
      )
      .map(([id, item]) => [id, { id, en: item.en, ja: item.ja, chapter: String(item.chapter) }]),
  )
  const responses = Object.fromEntries(
    Object.entries(input.responses ?? {})
      .filter(
        ([id, value]) =>
          id === TONGUE_TWISTERS_DONE_KEY ? value === '1' :
          /^(?:ch(?:0[1-9]|[1-8]\d|9[0-7])-b\d+-\d+|home-self-assessment|progress-learning-plan|progress-self-check|progress-calendar-schedule|foundation-(?:orientation(?:-profile)?|how-it-works(?:-plan)?|letters|hear|write|sounds|tongue-intro)|application-(?:tests|smalltalk|interviews|presentations|academic|storytelling|humor|writing|reading|ideas)-[0-2]|application-academic-(?:location|goal|done-(?:0[1-6]\.\d{2}|0[1-9]|[12]\d|3[0-2])|workshop-[a-z0-9-]{2,64})|application-storytelling-(?:(?:note|retry|choice|done)-(?:0[1-9]|1\d|2[0-8])|location)|application-smalltalk-(?:note|reflection|done)-(?:0[1-9]|1[0-2])|ch34-note-o[34]|application-jobs-(?:(?:note|done)-[1-8]\.\d{1,2}|location|role)|application-presentations-(?:(?:note|done)-(?:0[1-9]|1\d|20)|rubric-(?:science|lab|defense|business|product|teaching|proposal|toast|custom)-[1-8]|half-life-(?:60|30|15|8|brainstorm)|context|course-goal|blueprint-(?:science|lab|defense|business|product|teaching|proposal|toast|custom)-(?:occasion|audience|audienceNeeds|constraints|goal|message|soWhat|evidence|limits|structure|narrative|vignette|opening|body|ending|title|visuals|dataCheck|language|delivery|rehearsal|feedback|questions|fallback|review|revision|acknowledgements)|blueprint-(?:science|business|product|teaching|proposal|toast|custom)-(?:type|purpose|background|explanation|contingency)))$/.test(
            id,
          ) &&
          typeof value === 'string' &&
          value.length <= (id === 'progress-learning-plan' ? 12000 : 5000),
      )
      .slice(-900),
  )
  return {
    version: 1,
    last: isResumePath(input.last) ? normalizeLrPath(input.last) : null,
    lastPractice:
      typeof input.lastPractice === 'string' &&
      validView.test(input.lastPractice) &&
      isPractice(input.lastPractice)
        ? normalizeLrPath(input.lastPractice)
        : null,
    positions,
    indices,
    practiceSets: sanitizePracticeSets(input.practiceSets),
    saved,
    savedDetails,
    responses,
    mode: ['listen', 'repeat', 'shadow'].includes(input.mode) ? input.mode : 'shadow',
    speed: [0.75, 0.9, 1, 1.1].includes(input.speed) ? input.speed : 1,
    soundSpeed: [0.75, 0.9, 1, 1.1].includes(input.soundSpeed) ? input.soundSpeed : 0.75,
  }
}

export function loadLearning(storage) {
  try {
    const stored = JSON.parse(storage.getItem(STORAGE_KEY))
    if (!stored) {
      // A new learner never needs the legacy chapter-number migration.
      try { storage.setItem?.(RENUMBER_MARKER, '1') } catch {}
      return sanitizeLearning(stored)
    }
    if (storage.getItem(RENUMBER_MARKER) === '1' || typeof storage.setItem !== 'function')
      return sanitizeLearning(stored)
    // Migrate only old public lesson paths. Source phrase IDs and ratings stay stable.
    const migrated = {
      ...stored,
      last: migrateLegacyLessonPath(stored.last),
      lastPractice: migrateLegacyLessonPath(stored.lastPractice),
      positions: Object.fromEntries(
        Object.entries(stored.positions ?? {}).map(([key,value]) => [migrateLegacyLessonPath(key),value]),
      ),
    }
    const cleaned = sanitizeLearning(migrated)
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(cleaned))
      storage.setItem(RENUMBER_MARKER, '1')
    } catch {
      // A blocked migration write must not hide readable saved learning.
      // The still-missing marker lets the browser retry when storage recovers.
    }
    return cleaned
  } catch {
    return { ...emptyLearning }
  }
}

// The public website always starts on Landing, even for returning learners.
// Explicit app and lesson hashes still open their requested pages.
export function shouldShowLanding(hash) {
  const path = hash.replace(/^#/, '').split('?')[0].replace(/\/$/, '')
  return path === '/landing' || path === ''
}

export function parseRoute(hash) {
  let path
  try {
    path = decodeURI(hash.replace(/^#/, '') || '/home')
  } catch {
    return { path: '/home', page: 'home' }
  }
  if (path === 'course' || path === '/course') return { path: '/courses', page: 'courses' }
  if (path === '/courses?orientation') return { path: '/home', page: 'home' }
  const segments = path.split('?')[0].split('/').filter(Boolean)
  const [page, id, view, scene] = segments
  // Legacy L/R links open the unified lesson, preserving the R/L practice focus.
  if (page === 'foundation' && id === 'lr') {
    const targetView = view === 'study' ? 'study' : 'practice'
    return {
      path: `/foundation/tongue-intro/${targetView}`,
      page: 'foundation', id: 'tongue-intro', view: targetView,
      ...(targetView === 'practice' ? { legacyTwister: 'red-lorry' } : {}),
    }
  }
  // Old Hear the Alphabet bookmarks now open the combined Alphabet lesson.
  if (page === 'foundation' && id === 'hear')
    return parseRoute(`#/foundation/letters/${view === 'practice' ? 'practice' : 'study'}`)
  if ((page === 'lesson' && id === '146' && (!view || view === 'study')) || page === 'vocabulary') {
    const requestedTopic = page === 'vocabulary' ? id : scene
    const topic = /^(?:0?[1-9]|[1-6]\d|7[0-8])$/.test(requestedTopic ?? '')
      ? String(Number(requestedTopic)).padStart(2, '0')
      : null
    const query = new URLSearchParams(path.split('?')[1] ?? '')
    const rawFrom = query.get('from')
    const from = rawFrom === 'ielts' || rawFrom === 'toeic' ? rawFrom : null
    const rawTab = query.get('tab')
    const tab = !topic && from && (rawTab === 'core' || rawTab === 'lexicon') ? rawTab : null
    const practiceMode = topic && query.get('mode') === 'practice'
    const topicPhase = practiceMode && query.get('phase') === 'review' ? 'review' : null
    const topicWord = topicPhase ? vocabularyPracticeWordToken(query.get('word')) : null
    const baseTopicPath = topic
      ? vocabularyModeHref(topic, practiceMode ? 'practice' : 'study', topicPhase, topicWord).slice(1)
      : '/lesson/146/study'
    const extra = new URLSearchParams()
    if (from) extra.set('from', from)
    if (tab) extra.set('tab', tab)
    const extraQs = extra.toString()
    const cleanPath = extraQs
      ? `${baseTopicPath}${baseTopicPath.includes('?') ? '&' : '?'}${extraQs}`
      : baseTopicPath
    return {
      path: cleanPath,
      page: 'vocabulary',
      id: '146',
      ...(topic ? { topic } : {}),
      ...(practiceMode ? { topicMode: 'practice' } : {}),
      ...(topicPhase ? { topicPhase } : {}),
      ...(topicWord ? { topicWord } : {}),
      ...(from ? { from } : {}),
      ...(tab ? { tab } : {}),
    }
  }
  if (page === 'principles' || page === 'conversation-principles') {
    return { path: '/other-half?view=habits', page: 'other-half', section: 'habits' }
  }
  if (page === 'other-half') {
    if (id === 'learn' && /^0[1-6]$/.test(view ?? '') && segments.length === 3) {
      const step = new URLSearchParams(path.split('?')[1] ?? '').get('step')
      const pathStage = step === 'predict' || step === 'transfer' ? step : 'example'
      return {
        path: `/other-half/learn/${view}${pathStage === 'example' ? '' : `?step=${pathStage}`}`,
        page: 'other-half', pathLesson: view, pathStage,
      }
    }
    const chapter = /^(?:0[1-9]|1[0-3]|introduction)$/.test(id ?? '') ? id : null
    const mode = chapter && chapter !== 'introduction' && (view === 'study' || view === 'practice') ? view : null
    if (segments.length > (mode ? 3 : chapter ? 2 : 1) || (id && !chapter) || (view && !mode)) {
      return { path: '/courses?social', page: 'courses' }
    }
    const input = new URLSearchParams(path.split('?')[1] ?? '')
    const rawView = input.get('view') ?? ''
    const validView =
      ['unspoken', 'habits', 'worlds', 'opening', 'slang', 'adult', 'reference'].includes(rawView) ||
      /^ref-(?:0[1-9]|1[1-3])$/.test(rawView)
    const section = !chapter && validView ? rawView : null
    const qs = section ? `?view=${section}` : ''
    return {
      path: '/other-half' + (chapter ? '/' + chapter : '') + (mode ? '/' + mode : '') + qs,
      page: 'other-half',
      ...(chapter ? { chapter } : {}),
      ...(mode ? { mode } : {}),
      ...(section ? { section } : {}),
    }
  }
  if (page === 'application') {
    if (id === 'other-half') {
      const chapter = /^(?:0[1-9]|1[0-3]|introduction)$/.test(view ?? '') ? view : null
      const mode = chapter && chapter !== 'introduction' && (scene === 'study' || scene === 'practice') ? scene : null
      if (segments.length > (mode ? 4 : chapter ? 3 : 2) || (view && !chapter) || (scene && !mode)) return { path:'/courses?social', page:'courses' }
      return {
        path: '/other-half' + (chapter ? '/' + chapter : '') + (mode ? '/' + mode : ''),
        page: 'other-half',
        ...(chapter ? { chapter } : {}),
        ...(mode ? { mode } : {}),
      }
    }
    if (id === 'reading') {
      if (view === 'overview') {
        if (segments.length > 4) return { path: '/application/reading/overview', page: 'application', id: 'reading', stage: 'overview' }
        const ch = scene && /^[1-6]$/.test(scene) ? Number(scene) : null
        const clean = `/application/reading/overview${ch ? `/${ch}` : ''}`
        return { path: clean, page: 'application', id: 'reading', stage: 'overview', ...(ch ? { chapter: ch } : {}) }
      }
      if (view === 'library') {
        return { path: '/application/reading/library', page: 'application', id: 'reading', stage: 'library' }
      }
      if (view === 'checkpoint') {
        if (segments.length > 4) return { path: '/application/reading', page: 'application', id: 'reading' }
        const cpId = scene && /^[a-z0-9_-]{1,50}$/.test(scene) ? scene : null
        if (!cpId) return { path: '/application/reading', page: 'application', id: 'reading' }
        return { path: `/application/reading/checkpoint/${cpId}`, page: 'application', id: 'reading', stage: 'checkpoint', checkpointId: cpId }
      }
      if (/^(?:elementary|intermediate|advanced)$/.test(view ?? '')) {
        if (segments.length > 4) return { path: '/application/reading', page: 'application', id: 'reading' }
        const item = scene && /^[a-z0-9-]{1,70}$/.test(scene) ? scene : null
        if (scene && !item) return { path: `/application/reading/${view}`, page: 'application', id: 'reading', stage: view }
        const clean = `/application/reading/${view}${item ? `/${item}` : ''}`
        return { path: clean, page: 'application', id: 'reading', stage: view, ...(item ? { text: item } : {}) }
      }
      if (view === 'saved' && !scene) {
        return { path: '/application/reading/saved/study', page: 'application', id: 'reading', collection: 'saved', view: 'study' }
      }
      if (/^(?:home|short|stories|everyday|media|ideas|literature|saved)$/.test(view ?? '') && ['study', 'practice'].includes(scene)) {
        if (segments.length > 4) return { path: '/application/reading', page: 'application', id: 'reading' }
        const query = new URLSearchParams(path.split('?')[1] ?? '')
        const text = /^[a-z0-9-]{1,70}$/.test(query.get('text') ?? '') ? query.get('text') : null
        const clean = '/application/reading/' + view + '/' + scene + (text ? '?text=' + text : '')
        return { path: clean, page: 'application', id: 'reading', collection: view, view: scene, ...(text ? { text } : {}) }
      }
    }
    if (id === 'tests' && view === 'ielts') {
      const area = /^(?:home|overview|speaking|writing|listening|reading|mock|guided|mocks|simulation|language|attempts)$/.test(scene ?? '') ? scene : 'home'
      const mode = segments[4] === 'practice' ? 'practice' : 'study'
      if (segments.length > 5 || (scene && area !== scene) || (segments[4] && !['study', 'practice'].includes(segments[4])))
        return { path: '/application/tests', page: 'application', id: 'tests' }
      const input = new URLSearchParams(path.split('?')[1] ?? '')
      const query = new URLSearchParams()
      for (const key of ['task', 'attempt', 'unit', 'lesson', 'form', 'set', 'tab']) {
        if (/^[a-zA-Z0-9-]{1,100}$/.test(input.get(key) ?? '')) query.set(key, input.get(key))
      }
      if (/^[1-4]$/.test(input.get('part') ?? '')) query.set('part', input.get('part'))
      if (/^(?:academic|gt)$/.test(input.get('track') ?? '')) query.set('track', input.get('track'))
      return { path: `/application/tests/ielts/${area}/${mode}${query.size ? `?${query}` : ''}`, page: 'application', id: 'tests', exam: 'ielts', area, view: mode,
        ...(query.has('task') ? { task: query.get('task') } : {}),
        ...(query.has('attempt') ? { attempt: query.get('attempt') } : {}),
        ...(query.has('unit') ? { unit: query.get('unit') } : {}),
        ...(query.has('lesson') ? { lesson: query.get('lesson') } : {}),
        ...(query.has('form') ? { form: query.get('form') } : {}),
        ...(query.has('set') ? { set: query.get('set') } : {}),
        ...(query.has('tab') ? { tab: query.get('tab') } : {}),
        ...(query.has('part') ? { part: Number(query.get('part')) } : {}),
        ...(query.has('track') ? { track: query.get('track') } : {}) }
    }
    if (id === 'tests' && view === 'toeic') {
      const area = scene ?? 'home'
      if (segments.length > 4 || !/^(?:home|overview|listening|reading|mocks)$/.test(area))
        return { path: '/application/tests', page: 'application', id: 'tests' }
      const input = new URLSearchParams(path.split('?')[1] ?? '')
      const query = new URLSearchParams()
      const mode = input.get('mode')
      if ((area === 'listening' || area === 'reading') && (mode === 'study' || mode === 'practice')) {
        query.set('mode', mode)
      }
      const part = input.get('part')
      if (
        (area === 'listening' && /^[0-4]$/.test(part ?? '')) ||
        (area === 'reading' && /^(?:0|[5-7])$/.test(part ?? ''))
      ) {
        query.set('part', part)
      }
      for (const key of ['lesson', 'task', 'form']) {
        const value = input.get(key)
        if (/^[a-z0-9-]{1,64}$/.test(value ?? '')) query.set(key, value)
      }
      return {
        path: `/application/tests/toeic/${area}${query.size ? `?${query}` : ''}`,
        page: 'application',
        id: 'tests',
        exam: 'toeic',
        area,
        ...(query.has('mode') ? { mode: query.get('mode') } : {}),
        ...(query.has('part') ? { part: Number(query.get('part')) } : {}),
        ...(query.has('lesson') ? { lesson: query.get('lesson') } : {}),
        ...(query.has('task') ? { task: query.get('task') } : {}),
        ...(query.has('form') ? { form: query.get('form') } : {}),
      }
    }
    if (id === 'ideas') {
      if (!view) {
        return { path: '/application/ideas', page: 'application', id: 'ideas' }
      }
      if (/^(?:home|0[1-9]|[12]\d|30)$/.test(view ?? '') && ['study', 'practice'].includes(scene) && segments.length === 4) {
        const given = new URLSearchParams(path.split('?')[1] ?? '').get('task')
        const task = scene === 'practice' && view !== 'home' && new RegExp('^' + view + '-[a-z]$').test(given ?? '') ? given : null
        return {
          path: '/application/ideas/' + view + '/' + scene + (task ? '?task=' + task : ''),
          page: 'application',
          id: 'ideas',
          lesson: view,
          mode: scene,
          ...(task ? { task } : {}),
        }
      }
      if (['lab', 'speak', 'language', 'thinkers'].includes(view) && segments.length === 3) {
        const input = new URLSearchParams(path.split('?')[1] ?? '')
        const query = new URLSearchParams()
        if (view === 'lab') {
          const seed = input.get('seed')
          if (/^seed-0[1-8]$/.test(seed ?? '')) query.set('seed', seed)
          const stage = input.get('stage')
          if (/^(?:[1-9]|10|[a-z_]{4,32})$/.test(stage ?? '')) query.set('stage', stage)
          const idea = input.get('idea')
          if (/^[a-zA-Z0-9_-]{2,64}$/.test(idea ?? '')) query.set('idea', idea)
        } else if (view === 'speak') {
          const seed = input.get('seed')
          if (/^seed-0[1-8]$/.test(seed ?? '')) query.set('seed', seed)
          const idea = input.get('idea')
          if (/^[a-zA-Z0-9_-]{2,64}$/.test(idea ?? '')) query.set('idea', idea)
        } else if (view === 'language') {
          const tab = input.get('tab')
          if (['functions', 'distinctions', 'simulator'].includes(tab ?? '')) query.set('tab', tab)
          const fn = input.get('fn')
          if (/^fn-(?:0[1-9]|1[0-2])$/.test(fn ?? '')) query.set('fn', fn)
          const dist = input.get('dist')
          if (/^dist-(?:0[1-9]|1[0-6])$/.test(dist ?? '')) query.set('dist', dist)
          const drill = input.get('drill')
          if (/^drill-0[1-8]$/.test(drill ?? '')) query.set('drill', drill)
        } else if (view === 'thinkers') {
          const video = input.get('video')
          if (/^iv-(?:0[1-9]|[12]\d|3[0-6])$/.test(video ?? '')) query.set('video', video)
          const part = input.get('part')
          if (/^part-(?:[1-9]|10)$/.test(part ?? '')) query.set('part', part)
          const verify = input.get('verify')
          if (['all', 'verbatim', 'transcript', 'summary', 'studied'].includes(verify ?? '')) query.set('verify', verify)
          const show = input.get('show')
          if (show && show.length <= 80 && !/[<>]/.test(show)) query.set('show', show)
          const q = input.get('q')
          if (q && q.length <= 80 && !/[<>]/.test(q)) query.set('q', q)
        }
        const qs = query.toString()
        return {
          path: `/application/ideas/${view}${qs ? `?${qs}` : ''}`,
          page: 'application',
          id: 'ideas',
          section: view,
          ...(query.has('seed') ? { seed: query.get('seed') } : {}),
          ...(query.has('stage') ? { stage: query.get('stage') } : {}),
          ...(query.has('idea') ? { idea: query.get('idea') } : {}),
          ...(query.has('tab') ? { tab: query.get('tab') } : {}),
          ...(query.has('fn') ? { fn: query.get('fn') } : {}),
          ...(query.has('dist') ? { dist: query.get('dist') } : {}),
          ...(query.has('drill') ? { drill: query.get('drill') } : {}),
          ...(query.has('video') ? { video: query.get('video') } : {}),
          ...(query.has('part') ? { part: query.get('part') } : {}),
        }
      }
      if (/^(?:0[1-9]|[12]\d|30)$/.test(view ?? '') && segments.length === 3) {
        return { path: '/application/ideas/' + view + '/study', page: 'application', id: 'ideas', lesson: view, mode: 'study' }
      }
      return { path: '/application/ideas', page: 'application', id: 'ideas' }
    }
    if (id === 'presentations' && /^(?:0[1-9]|1\d|20)$/.test(view ?? '') && ['study','practice'].includes(scene) && segments.length === 4)
      return { path:'/application/presentations/' + view + '/' + scene, page:'application', id:'presentations', lesson:view, mode:scene }
    if (id === 'presentations' && ['blueprint','cases','guide','registry'].includes(view) && segments.length === 3)
      return { path:'/application/presentations/' + view, page:'application', id:'presentations', lesson:view }
    if (id === 'humor') return parseRoute('#/lesson/133/study')
    if (id === 'smalltalk') return { path: '/other-half?view=habits', page: 'other-half', section: 'habits' }
    if (id === 'storytelling' && /^(?:0[1-9]|1\d|2[0-8])$/.test(view ?? '') && ['study','practice'].includes(scene))
      return { path: '/application/storytelling/' + view + '/' + scene, page:'application', id:'storytelling', lesson:view, mode:scene }
    if (id === 'interviews') {
      const section = view ?? 'home'
      const input = new URLSearchParams(path.split('?')[1] ?? '')
      if (section === 'home' && segments.length === 2) {
        const panel = input.get('panel')
        if (/^(?:jobs|academia|about)$/.test(panel ?? '')) {
          return {
            path: `/application/interviews?panel=${panel}`,
            page: 'application',
            id: 'interviews',
            section: 'home',
            panel,
          }
        }
      }
      if (segments.length === 3 && ['questions', 'space', 'practice', 'studio'].includes(section)) {
        const rawPanel = input.get('panel')
        const panel =
          (section === 'space' && /^(?:answers|phrases|materials|cv|letter|evidence|rehearse|builder|sop)$/.test(rawPanel ?? '')) ||
          (section === 'practice' && rawPanel === 'builder')
            ? rawPanel
            : null
        const rawFamily = input.get('family')
        const rawPathway = input.get('pathway')
        const pathway = /^(?:research|job|phd|award)$/.test(rawPathway ?? '') ? rawPathway : null
        const validFamily = /^[0-9]$/.test(rawFamily ?? '') || (pathway === 'research' && rawFamily === '5-overlap')
        const family = ['practice', 'studio'].includes(section) && validFamily ? rawFamily : null
        const query = new URLSearchParams()
        if (pathway) query.set('pathway', pathway)
        if (family) query.set('family', family)
        if (panel) query.set('panel', panel)
        return {
          path: `/application/interviews/${section}${query.size ? `?${query}` : ''}`,
          page: 'application',
          id: 'interviews',
          section,
          ...(family ? { family } : {}),
          ...(pathway ? { pathway } : {}),
          ...(panel ? { panel } : {}),
        }
      }
      if (segments.length > 3 || !/^(?:home|curriculum|resume|cover-letter|stories|mock)$/.test(section)) {
        return { path: '/application/interviews', page: 'application', id: 'interviews', section: 'home' }
      }
      const query = new URLSearchParams()
      const mode = input.get('mode')
      if (section === 'curriculum' && (mode === 'study' || mode === 'practice')) {
        query.set('mode', mode)
      }
      const lesson = input.get('lesson')
      if (section === 'curriculum' && /^[a-z0-9-]{2,64}$/.test(lesson ?? '')) {
        query.set('lesson', lesson)
      }
      const qs = query.toString()
      const cleanPath = section === 'home'
        ? '/application/interviews'
        : `/application/interviews/${section}${qs ? `?${qs}` : ''}`
      return {
        path: cleanPath,
        page: 'application',
        id: 'interviews',
        section,
        ...(query.has('mode') ? { mode: query.get('mode') } : {}),
        ...(query.has('lesson') ? { lesson: query.get('lesson') } : {}),
      }
    }
    if (id === 'academic') {
      if (!view) {
        return { path: '/application/academic', page: 'application', id: 'academic', section: 'home' }
      }
      if (view === 'lesson' && scene && /^[a-zA-Z0-9._-]{1,24}$/.test(scene) && segments.length <= 5) {
        const mode = segments[4] === 'practice' ? 'practice' : 'study'
        if (segments[4] && !['study', 'practice'].includes(segments[4])) {
          return { path: '/application/academic', page: 'application', id: 'academic', section: 'home' }
        }
        return {
          path: `/application/academic/lesson/${scene}/${mode}`,
          page: 'application',
          id: 'academic',
          section: 'lesson',
          lesson: scene,
          mode,
        }
      }
      if (['language', 'workshops', 'sources'].includes(view) && segments.length === 3) {
        const input = new URLSearchParams(path.split('?')[1] ?? '')
        const query = new URLSearchParams()
        if (view === 'language') {
          const fn = input.get('fn')
          if (/^fn-(?:0[1-9]|1[0-4])$/.test(fn ?? '')) query.set('fn', fn)
          const tab = input.get('tab')
          if (['functions', 'verbs', 'collocations'].includes(tab ?? '')) query.set('tab', tab)
        } else if (view === 'workshops') {
          const wCase = input.get('case')
          if (/^[a-z0-9-]{2,48}$/.test(wCase ?? '')) query.set('case', wCase)
          const stage = input.get('stage')
          if (/^(?:s[1-8]|[1-8])$/.test(stage ?? '')) query.set('stage', stage)
        } else if (view === 'sources') {
          const tab = input.get('tab')
          if (['papers', 'videos', 'standards'].includes(tab ?? '')) query.set('tab', tab)
        }
        const qs = query.toString()
        return {
          path: `/application/academic/${view}${qs ? `?${qs}` : ''}`,
          page: 'application',
          id: 'academic',
          section: view,
          ...(query.has('fn') ? { fn: query.get('fn') } : {}),
          ...(query.has('tab') ? { tab: query.get('tab') } : {}),
          ...(query.has('case') ? { case: query.get('case') } : {}),
          ...(query.has('stage') ? { stage: query.get('stage') } : {}),
        }
      }
      return { path: '/application/academic', page: 'application', id: 'academic', section: 'home' }
    }
    if (id === 'writing') {
      if (!view) {
        return { path: '/application/writing', page: 'application', id: 'writing', section: 'home' }
      }
      if (view === 'lab' && segments.length === 3) {
        const input = new URLSearchParams(path.split('?')[1] ?? '')
        const query = new URLSearchParams()
        const cat = input.get('cat')
        if (/^(?:all|drafts|t(?:0[1-9]|1[0-3]))$/.test(cat ?? '')) query.set('cat', cat)
        const prompt = input.get('prompt')
        if (/^(?:c(?:0[1-9]|1[0-4])|x(?:0[1-9]|1[0-2]))-\d{3}$/.test(prompt ?? '')) query.set('prompt', prompt)
        const qs = query.toString()
        return {
          path: `/application/writing/lab${qs ? `?${qs}` : ''}`,
          page: 'application',
          id: 'writing',
          section: 'lab',
          ...(query.has('cat') ? { cat: query.get('cat') } : {}),
          ...(query.has('prompt') ? { prompt: query.get('prompt') } : {}),
        }
      }
      if (view === 'expression' && segments.length <= 5) {
        if (!scene) {
          return { path: '/application/writing/expression', page: 'application', id: 'writing', section: 'expression' }
        }
        if (/^(?:0[1-9]|1[0-5])$/.test(scene)) {
          const mode = segments[4] === 'practice' ? 'practice' : 'study'
          if (segments[4] && !['study', 'practice'].includes(segments[4])) {
            return { path: '/application/writing/expression', page: 'application', id: 'writing', section: 'expression' }
          }
          return {
            path: `/application/writing/expression/${scene}/${mode}`,
            page: 'application',
            id: 'writing',
            section: 'expression',
            lesson: scene,
            mode,
          }
        }
        return { path: '/application/writing/expression', page: 'application', id: 'writing', section: 'expression' }
      }
      if (view === 'creative' && segments.length <= 5) {
        if (!scene) {
          return { path: '/application/writing/creative', page: 'application', id: 'writing', section: 'creative' }
        }
        if (/^(?:0[1-9]|1\d|20)$/.test(scene)) {
          const mode = segments[4] === 'practice' ? 'practice' : 'study'
          if (segments[4] && !['study', 'practice'].includes(segments[4])) {
            return { path: '/application/writing/creative', page: 'application', id: 'writing', section: 'creative' }
          }
          return {
            path: `/application/writing/creative/${scene}/${mode}`,
            page: 'application',
            id: 'writing',
            section: 'creative',
            lesson: scene,
            mode,
          }
        }
        return { path: '/application/writing/creative', page: 'application', id: 'writing', section: 'creative' }
      }
      if (view === 'workshops' && segments.length === 3) {
        const input = new URLSearchParams(path.split('?')[1] ?? '')
        const query = new URLSearchParams()
        const project = input.get('project')
        if (['short-story', 'novel', 'memoir-cnf'].includes(project ?? '')) query.set('project', project)
        const stage = input.get('stage')
        if (/^(?:s?[1-9])$/i.test(stage ?? '')) query.set('stage', stage.toLowerCase())
        const qs = query.toString()
        return {
          path: `/application/writing/workshops${qs ? `?${qs}` : ''}`,
          page: 'application',
          id: 'writing',
          section: 'workshops',
          ...(query.has('project') ? { project: query.get('project') } : {}),
          ...(query.has('stage') ? { stage: query.get('stage') } : {}),
        }
      }
      if (view === 'portfolio' && segments.length === 3) {
        const input = new URLSearchParams(path.split('?')[1] ?? '')
        const query = new URLSearchParams()
        const stream = input.get('stream')
        if (['all', 'prompt', 'freewrite', 'expression', 'creative', 'workshop'].includes(stream ?? '')) query.set('stream', stream)
        const draftId = input.get('id')
        if (/^[a-z0-9-]{2,64}$/.test(draftId ?? '')) query.set('id', draftId)
        const qs = query.toString()
        return {
          path: `/application/writing/portfolio${qs ? `?${qs}` : ''}`,
          page: 'application',
          id: 'writing',
          section: 'portfolio',
          ...(query.has('stream') ? { stream: query.get('stream') } : {}),
          ...(query.has('id') ? { draftId: query.get('id') } : {}),
        }
      }
      return { path: '/application/writing', page: 'application', id: 'writing', section: 'home' }
    }
    if (id === 'business') {
      if (!view) {
        return { path: '/application/business', page: 'application', id: 'business', section: 'home' }
      }
      if (view === 'lingo' && segments.length === 3) {
        return { path: '/application/business/lingo', page: 'application', id: 'business', section: 'lingo' }
      }
      if (view === 'lexicon' && segments.length === 3) {
        const rawTab = new URLSearchParams(path.split('?')[1] ?? '').get('tab')
        const tab = rawTab === 'traps' ? 'traps' : 'lexicon'
        return {
          path: tab === 'traps' ? '/application/business/lexicon?tab=traps' : '/application/business/lexicon',
          page: 'application',
          id: 'business',
          section: 'lexicon',
          tab,
        }
      }
      if (/^(?:0?[1-9]|[1-3]\d|4[0-4])$/.test(view) && segments.length <= 4) {
        const lesson = String(Number(view)).padStart(2, '0')
        const mode = scene === 'practice' ? 'practice' : 'study'
        if (scene && !['study', 'practice'].includes(scene)) {
          return { path: '/application/business', page: 'application', id: 'business', section: 'home' }
        }
        return {
          path: `/application/business/${lesson}/${mode}`,
          page: 'application',
          id: 'business',
          section: 'lesson',
          lesson,
          mode,
        }
      }
      return { path: '/application/business', page: 'application', id: 'business', section: 'home' }
    }
    if (!id) return { path:'/courses?application', page:'courses' }
    if (/^(?:tests|presentations|storytelling|reading|ideas)$/.test(id) && !view)
      return { path:'/application/' + id, page:'application', id }
    return { path:'/courses?application', page:'courses' }
  }
  if (page === 'invite' && id && /^[A-Za-z0-9_-]{16,128}$/.test(id)) {
    return { path: `/invite/${id}`, page: 'invite', token: id }
  }
  if (page === 'account') return { path: '/account', page: 'account' }
  if (page === 'home') return { path: '/home', page: 'home' }
  if (page === 'connect') return { path: '/connect', page: 'connect' }
  if (page === 'guide') {
    const rawSection = new URLSearchParams(path.split('?')[1] ?? '').get('section')
    const section = ['overview', 'study', 'scenes', 'practice', 'rehearsal', 'check', 'review'].includes(rawSection ?? '')
      ? rawSection
      : null
    return {
      path: section ? `/guide?section=${section}` : '/guide',
      page: 'guide',
      ...(section ? { section } : {}),
    }
  }
  if (page === 'privacy') return { path: '/privacy', page: 'privacy' }
  if (page === 'terms') return { path: '/terms', page: 'terms' }
  if (page === 'self-assessment') return { path: '/self-assessment', page: 'self-assessment' }
  if (page === 'grammar') {
    const legacy = { '1-04': '005', '2-03': '042', '2-25': '071', '4-37': '172' }
    let lesson = null
    if (id && legacy[id]) {
      lesson = legacy[id]
    } else if (id && /^\d{1,3}$/.test(id) && Number(id) >= 1 && Number(id) <= 175) {
      lesson = String(Number(id)).padStart(3, '0')
    }
    const input = new URLSearchParams(path.split('?')[1] ?? '')
    const mode = lesson && input.get('mode') === 'practice' ? 'practice' : 'study'
    const rawFrom = input.get('from')
    const from = ['social', 'ielts', 'toeic'].includes(rawFrom ?? '') ? rawFrom : null
    const rawTab = input.get('tab')
    const tab = !lesson && (from === 'ielts' || from === 'toeic') && (rawTab === 'essential' || rawTab === 'exam')
      ? rawTab
      : null
    const out = new URLSearchParams()
    if (lesson && mode === 'practice') out.set('mode', 'practice')
    if (from) out.set('from', from)
    if (tab) out.set('tab', tab)
    const qs = out.toString()
    const cleanPath = `${lesson ? `/grammar/${lesson}` : '/grammar'}${qs ? `?${qs}` : ''}`
    return {
      path: cleanPath,
      page: 'grammar',
      ...(lesson ? { lesson, mode } : {}),
      ...(from ? { from } : {}),
      ...(tab ? { tab } : {}),
    }
  }
  if (['courses', 'practice', 'progress', 'saved', 'notes'].includes(page)) return { path, page }
  if (
    page === 'lesson' &&
    /^\d{1,3}$/.test(id ?? '') &&
    Number(id) >= 1 &&
    Number(id) <= 145 &&
    (!view || ['study', 'practice', 'reader', 'words', 'phrases'].includes(view))
  ) {
    const lessonNumber = Number(id)
    const canonicalId = lessonNumber < 10 ? String(lessonNumber).padStart(2, '0') : String(lessonNumber)
    const normalizedView = !view || view === 'reader' ? 'study' : view
    const query = new URLSearchParams(path.split('?')[1] ?? '')
    const phrase = query.get('phrase')
    const line = query.get('line')
    const linePrefix = line?.match(/^ch(\d+)-/i)
    const cleanLine =
      /^[a-zA-Z0-9_-]{1,80}$/.test(line ?? '') &&
      (!linePrefix || Number(linePrefix[1]) === lessonNumber)
        ? line
        : null
    return {
      path,
      page,
      id: canonicalId,
      lessonNumber,
      view: normalizedView,
      scene: scene === 'friend' ? 'friend' : 'first',
      ...(normalizedView === 'practice' && ['phrase-friend', 'phrase-coworker'].includes(phrase)
        ? { phrase }
        : {}),
      ...(cleanLine ? { line: cleanLine } : {}),
    }
  }
  if (
    page === 'foundation' &&
    /^(?:orientation|how-it-works|letters|hear|write|sounds|tongue-intro|lr)$/.test(id)
  ) {
    return {
      path,
      page,
      id,
      view: ['study', 'practice', 'chunks', 'whole'].includes(view) ? view : 'study',
    }
  }
  return { path: '/home', page: 'home' }
}

export const isGuidePath = path => /^\/foundation\/(orientation|how-it-works)(\/|$)/.test(path ?? '')

// Some newer workspaces have their own canonical, validated paths. A directory
// visit must never displace the exercise that a learner wants to continue.
function isResumePath(path) {
  if (typeof path !== 'string') return false
  if (validView.test(path)) return true
  if (path.length > 300 || !/^\/(lesson\/146\/study|application\/(interviews|tests|ideas|reading|writing|academic|presentations)\/)/.test(path)) return false
  const route = parseRoute('#' + path)
  return route.path === path && ((route.page === 'vocabulary' && Boolean(route.topic)) ||
    (route.page === 'application' && !!(route.lesson || route.task || route.text || route.unit || route.set || route.form ||
    (route.section && route.section !== 'home') || (route.area && route.area !== 'home'))))
}

export function visit(learning, path) {
  if (isGuidePath(path) && learning.last && !isGuidePath(learning.last)) return learning
  return isResumePath(path)
    ? { ...learning, last: path, lastPractice: isPractice(path) ? path : learning.lastPractice }
    : learning
}

export function markTongueTwistersDone(learning) {
  if (learning.responses[TONGUE_TWISTERS_DONE_KEY] === '1') return learning
  return { ...learning, responses: { ...learning.responses, [TONGUE_TWISTERS_DONE_KEY]: '1' } }
}

export function shouldResetRouteScrollToTop(route) {
  if (!route) return true
  if (route.page === 'lesson') return !route.line
  if (route.page === 'foundation') return true
  if (route.page === 'vocabulary') return Boolean(route.topic)
  if (route.page === 'courses') return !String(route.path || '').includes('?')
  return true
}

export function toggleSaved(saved, id) {
  return saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id]
}
