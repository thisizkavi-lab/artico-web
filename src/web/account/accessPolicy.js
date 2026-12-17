// Single source of truth for free vs. server-gated Artico access on Vercel.
// When protected mode is off (GitHub Pages / iOS native), all routes stay open.

const FREE_AUDIO_GROUPS = new Set([
  'lesson-001',
  'vocab-01',
  'vocab-02',
  'vocab-03',
  'vocab-04',
])

export function isProtectedMode() {
  if (import.meta.env?.VITE_ARTICO_ACCOUNTS === '1') return true
  if (typeof document !== 'undefined' && document.documentElement?.dataset?.articoAccounts === 'enabled') {
    return true
  }
  return false
}

export function isPublicAudioGroup(group) {
  return FREE_AUDIO_GROUPS.has(String(group || ''))
}

export function isFreeSocialChapter(lessonNumber) {
  return Number(lessonNumber) === 1
}

export function isFreeVocabularyTopic(topicNumber) {
  const n = Number(topicNumber)
  return Number.isInteger(n) && n >= 1 && n <= 4
}

export function isFreeInkBlock(blockId) {
  return /^l1-/.test(String(blockId || ''))
}

/**
 * Returns null if the route is publicly browsable (outline or explicitly free lesson),
 * 'social-fluency' if it requires Social Fluency entitlement,
 * or 'application' if it requires separate Application Layer entitlement.
 */
export function requiredCourseForRoute(route) {
  if (!route) return null
  if (['home', 'courses', 'progress', 'saved', 'practice', 'account', 'foundation', 'invite'].includes(route.page)) {
    return null
  }
  if (route.page === 'lesson') {
    return isFreeSocialChapter(route.lessonNumber ?? Number(route.id)) ? null : 'social-fluency'
  }
  if (route.page === 'vocabulary') {
    if (!route.topic) return null // Vocabulary directory outline is public
    return isFreeVocabularyTopic(route.topic) ? null : 'social-fluency'
  }
  if (route.page === 'other-half') {
    const ch = route.chapter || ''
    if (!ch || ch === 'introduction' || ch === '01' || ch === '1') return null
    return 'application'
  }
  if (route.page === 'application') {
    // Directories / outlines stay open for guest exploration; ProtectedApplicationCourse
    // renders outlines + free lesson 1 and gates locked lessons in-place.
    return null
  }
  return null
}

/**
 * Checks whether a specific Application Layer sub-route is an outline,
 * the free Lesson 1 preview, or a locked lesson requiring 'application'.
 */
export function classifyApplicationRoute(route, outlines) {
  const courseId = route.id === 'tests' ? (route.exam || 'tests') : route.id
  if (courseId === 'tests' && !route.exam) return { kind: 'directory' }
  const outline = outlines?.[courseId]
  if (!outline) return { kind: 'directory' }

  const p = String(route.path || '')

  if (courseId === 'reading') {
    if (p === '/application/reading' || p === '/application/reading/saved' || /^\/application\/reading\/(?:elementary|intermediate|advanced)$/.test(p)) {
      return { kind: 'outline', outline }
    }
    const m = /^\/application\/reading\/(elementary|intermediate|advanced)\/([a-z0-9-]+)/.exec(p)
    if (m && m[1] === 'elementary' && m[2] === outline.freeLessonId) {
      return { kind: 'free', outline }
    }
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, m?.[2]) || 'Reading lesson' }
  }

  if (courseId === 'ielts') {
    if (p === '/application/tests/ielts' || p.startsWith('/application/tests/ielts/home')) {
      return { kind: 'outline', outline }
    }
    if (p.startsWith('/application/tests/ielts/overview') && (!p.includes('part=') || p.includes('part=1'))) {
      return { kind: 'free', outline }
    }
    const q = new URLSearchParams(p.split('?')[1] || '')
    const unit = q.get('unit') || q.get('part')
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, unit) || formatSlugTitle(p.split('/')[4] || 'IELTS lesson') }
  }

  if (courseId === 'toeic') {
    if (p === '/application/tests/toeic' || p === '/application/tests/toeic/overview') {
      return { kind: 'outline', outline }
    }
    if (p.includes(outline.freeLessonId)) {
      return { kind: 'free', outline }
    }
    const seg = p.split('?')[0].split('/').pop()
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, seg) || 'TOEIC lesson' }
  }

  if (courseId === 'interviews') {
    if (p === '/application/interviews') return { kind: 'outline', outline }
    if (p.includes(outline.freeLessonId)) return { kind: 'free', outline }
    const seg = p.split('?')[0].split('/').pop()
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, seg) || 'Jobs & Interviews lesson' }
  }

  if (courseId === 'presentations') {
    if (p === '/application/presentations') return { kind: 'outline', outline }
    if (/^\/application\/presentations\/0?1(?:\/|$)/.test(p)) return { kind: 'free', outline }
    const seg = p.split('/')[3]
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, seg) || 'Presentation lesson' }
  }

  if (courseId === 'academic') {
    if (p === '/application/academic') return { kind: 'outline', outline }
    if (/^\/application\/academic\/lesson\/0?1(?:\/|$)/.test(p)) return { kind: 'free', outline }
    const seg = p.split('/')[4] || p.split('/')[3]
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, seg) || 'Academic Writing lesson' }
  }

  if (courseId === 'writing') {
    if (p === '/application/writing') return { kind: 'outline', outline }
    if (/^\/application\/writing\/expression\/0?1(?:\/|$)/.test(p)) return { kind: 'free', outline }
    const seg = p.split('/')[4] || p.split('/')[3]
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, seg) || 'Writing Studio lesson' }
  }

  if (courseId === 'ideas') {
    if (p === '/application/ideas' || p === '/application/ideas/home/study') return { kind: 'outline', outline }
    if (/^\/application\/ideas\/(?:lesson\/)?0?1(?:\/|$)/.test(p)) return { kind: 'free', outline }
    const seg = p.split('/')[4] || p.split('/')[3]
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, seg) || 'Ideas & Expression lesson' }
  }

  if (courseId === 'other-half') {
    if (p === '/application/other-half' || p === '/other-half') return { kind: 'outline', outline }
    if (p.includes('/introduction')) return { kind: 'free', outline }
    const seg = p.split('/').filter(Boolean).pop()
    return { kind: 'locked', outline, lessonTitle: findItemTitle(outline, seg) || 'The Other Half of English' }
  }

  return { kind: 'outline', outline }
}

function findItemTitle(outline, id) {
  if (!id || !outline?.sections) return ''
  for (const sec of outline.sections) {
    for (const item of sec.items || []) {
      if (item.id === id || item.number === id) return item.title
    }
  }
  return ''
}

function formatSlugTitle(slug) {
  return String(slug || '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}
