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
  if (['home', 'courses', 'progress', 'self-assessment', 'saved', 'practice', 'account', 'foundation', 'invite', 'privacy', 'terms'].includes(route.page)) {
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
    // Base #/other-half essay (and legacy pathLesson scroll anchors) + introduction are free;
    // chapters 01-13 and reference sections require Application Layer access.
    if (!route.chapter && !route.section) return null
    if (route.chapter === 'introduction') return null
    return 'application'
  }
  if (route.page === 'application') {
    // Directories / outlines / free Lesson 1 stay open; Application.jsx gates locked
    // sub-routes in-place while preserving exact URLs.
    return null
  }
  return null
}

// Canonical free entry URL and course outline URL for each Application Layer course
export const APPLICATION_COURSE_LINKS = {
  ielts: {
    outlineHref: '#/application/tests/ielts/home/study',
    freeHref: '#/application/tests/ielts/overview/study?part=1',
  },
  toeic: {
    outlineHref: '#/application/tests/toeic/home',
    freeHref: '#/application/tests/toeic/listening?mode=study&part=1',
  },
  reading: {
    outlineHref: '#/application/reading',
    freeHref: '#/application/reading/elementary/lion-and-mouse',
  },
  interviews: {
    outlineHref: '#/application/interviews',
    freeHref: '#/application/interviews?panel=about',
  },
  presentations: {
    outlineHref: '#/application/presentations',
    freeHref: '#/application/presentations/01/study',
  },
  academic: {
    outlineHref: '#/application/academic',
    freeHref: '#/application/academic/lesson/01/study',
  },
  writing: {
    outlineHref: '#/application/writing',
    freeHref: '#/application/writing/expression/01/study',
  },
  ideas: {
    outlineHref: '#/application/ideas',
    freeHref: '#/application/ideas/01/study',
  },
  'other-half': {
    outlineHref: '#/other-half',
    freeHref: '#/other-half',
  },
}

/**
 * Checks whether a specific Application Layer sub-route is an outline/hub,
 * the free Lesson 1 / Overview preview, or a locked lesson requiring 'application'.
 */
export function classifyApplicationRoute(route, outlines) {
  const courseId = route.id === 'tests' ? (route.exam || 'tests') : route.id
  if (courseId === 'tests' && !route.exam) return { kind: 'directory' }
  const outline = outlines?.[courseId]
  if (!outline) return { kind: 'directory' }

  const p = String(route.path || '')
  const [basePath, qs = ''] = p.split('?')
  const q = new URLSearchParams(qs)
  const links = APPLICATION_COURSE_LINKS[courseId] || {
    outlineHref: `#/application/${courseId}`,
    freeHref: outline.freeRoute,
  }

  // --- Reading ---
  if (courseId === 'reading') {
    const stage = route.stage || null
    const text = route.text || q.get('text') || null
    if (!text) {
      return { kind: 'outline', outline, ...links }
    }
    if ((stage === 'elementary' || basePath.startsWith('/application/reading/elementary/')) && text === 'lion-and-mouse') {
      return { kind: 'free', outline, ...links }
    }
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle: findItemTitle(outline, text) || formatSlugTitle(text) || 'Reading lesson',
    }
  }

  // --- IELTS ---
  if (courseId === 'ielts') {
    const area = route.area || basePath.split('/')[4] || 'home'
    const part = route.part ?? (q.get('part') ? Number(q.get('part')) : null)
    const unit = route.unit || q.get('unit') || null
    const lesson = route.lesson || q.get('lesson') || null
    const task = route.task || q.get('task') || null
    const attempt = route.attempt || q.get('attempt') || null
    const form = route.form || q.get('form') || null

    if (area === 'home') {
      return { kind: 'outline', outline, ...links }
    }
    if (area === 'overview' && !unit && !lesson) {
      // All 4 chapters of "Everything about IELTS" + Band Score Calculator are open
      return { kind: 'free', outline, ...links }
    }
    if (['listening', 'reading', 'writing', 'speaking'].includes(area)) {
      if (!part && !unit && !lesson && !task && !attempt) {
        // Real IELTS Skill Entrance (outline of Parts 1-4 & orientation) stays open
        return { kind: 'outline', outline, ...links }
      }
      const modeLabel = route.view === 'practice' || basePath.endsWith('/practice') || task ? 'Practice' : 'Study'
      const title = part
        ? `IELTS ${formatSlugTitle(area)} · Part ${part} ${modeLabel}`
        : findItemTitle(outline, unit || lesson || task) || `IELTS ${formatSlugTitle(area)} ${modeLabel}`
      return { kind: 'locked', outline, ...links, lessonTitle: title }
    }
    if (area === 'mock' || area === 'mocks') {
      if (!form && !attempt) {
        // Real IELTS Mock Tests Hub (Guided + 25 Simulated Tests catalog) stays open
        return { kind: 'outline', outline, ...links }
      }
      return { kind: 'locked', outline, ...links, lessonTitle: formatSlugTitle(form || 'Mock test') }
    }
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle:
        area === 'guided'
          ? 'IELTS Guided Test'
          : area === 'simulation'
            ? 'IELTS Simulated Test'
            : area === 'language'
              ? 'IELTS Language Bank'
              : area === 'attempts'
                ? 'My IELTS Attempts'
                : `IELTS ${formatSlugTitle(area)}`,
    }
  }

  // --- TOEIC ---
  if (courseId === 'toeic') {
    const area = route.area || basePath.split('/')[4] || 'home'
    const mode = route.mode || q.get('mode') || null
    const part = route.part ?? (q.get('part') !== null ? Number(q.get('part')) : null)
    const lesson = route.lesson || q.get('lesson') || null
    const task = route.task || q.get('task') || null
    const form = route.form || q.get('form') || null

    if (area === 'home') {
      if (task === 'review') {
        return { kind: 'locked', outline, ...links, lessonTitle: 'TOEIC Mistake Review' }
      }
      return { kind: 'outline', outline, ...links }
    }
    if (area === 'overview') {
      return { kind: 'free', outline, ...links }
    }
    if (area === 'mocks') {
      if (!form) return { kind: 'outline', outline, ...links }
      return { kind: 'locked', outline, ...links, lessonTitle: `TOEIC ${formatSlugTitle(form)}` }
    }
    if (area === 'listening' || area === 'reading') {
      const isPractice = mode === 'practice' || Boolean(task)
      if (!isPractice && part === null && !lesson) {
        return { kind: 'outline', outline, ...links }
      }
      if (isPractice && part === null && !task) {
        return { kind: 'outline', outline, ...links }
      }
      // Free preview: About Listening / About Reading (part=0) + Part 1 Study
      if (
        !isPractice &&
        (part === 0 ||
          (area === 'listening' && (lesson === 'l1-photo-aspect' || (!lesson && part === 1))))
      ) {
        return { kind: 'free', outline, ...links }
      }
      const label = part !== null
        ? `TOEIC ${formatSlugTitle(area)} · Part ${part}${isPractice ? ' Practice' : ' Study'}`
        : findItemTitle(outline, lesson || task) || `TOEIC ${formatSlugTitle(area)}`
      return { kind: 'locked', outline, ...links, lessonTitle: label }
    }
    return { kind: 'locked', outline, ...links, lessonTitle: 'TOEIC lesson' }
  }

  // --- Interviews ---
  if (courseId === 'interviews') {
    const section = route.section || basePath.split('/')[3] || 'home'
    const panel = route.panel || q.get('panel') || ''
    const lesson = route.lesson || q.get('lesson') || null
    if (section === 'home') {
      if (!panel) return { kind: 'outline', outline, ...links }
      if (panel === 'about') return { kind: 'free', outline, ...links }
      const panelTitles = {
        jobs: 'Job Interviews',
        academia: 'Admissions & Scholarships',
      }
      return {
        kind: 'locked',
        outline,
        ...links,
        lessonTitle: panelTitles[panel] || formatSlugTitle(panel) || 'Interviews course',
      }
    }
    const sectionTitles = {
      space: 'My Space',
      practice: 'Answer Builder',
      studio: 'Rehearsal Studio',
      questions: 'Interview Questions',
    }
    const slug = lesson || panel || section
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle: sectionTitles[section] || findItemTitle(outline, slug) || formatSlugTitle(slug) || 'Interviews lesson',
    }
  }

  // --- Presentations ---
  if (courseId === 'presentations') {
    const lesson = route.lesson || basePath.split('/')[3] || null
    if (!lesson) return { kind: 'outline', outline, ...links }
    if (/^0?1$/.test(lesson)) return { kind: 'free', outline, ...links }
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle: findItemTitle(outline, lesson) || formatSlugTitle(lesson) || 'Presentation lesson',
    }
  }

  // --- Academic & Research Writing ---
  if (courseId === 'academic') {
    const section = route.section || basePath.split('/')[3] || 'home'
    const lesson = route.lesson || basePath.split('/')[4] || null
    if (section === 'home') return { kind: 'outline', outline, ...links }
    if (section === 'lesson' && /^0?1$/.test(String(lesson || ''))) {
      return { kind: 'free', outline, ...links }
    }
    const slug = section === 'lesson' ? lesson : section
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle: findItemTitle(outline, slug) || formatSlugTitle(slug) || 'Academic Writing lesson',
    }
  }

  // --- Writing Studio ---
  if (courseId === 'writing') {
    const section = route.section || basePath.split('/')[3] || 'home'
    const lesson = route.lesson || basePath.split('/')[4] || null
    if (section === 'home') return { kind: 'outline', outline, ...links }
    if (section === 'expression' && !lesson) return { kind: 'outline', outline, ...links }
    if (section === 'expression' && /^0?1$/.test(String(lesson || ''))) {
      return { kind: 'free', outline, ...links }
    }
    const slug = lesson || section
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle: findItemTitle(outline, slug) || formatSlugTitle(slug) || 'Writing Studio lesson',
    }
  }

  // --- Ideas & Expression ---
  if (courseId === 'ideas') {
    const section = route.section || null
    const lesson = route.lesson || basePath.split('/')[3] || null
    if (!section && (!lesson || lesson === 'home')) return { kind: 'outline', outline, ...links }
    if (!section && /^0?1$/.test(String(lesson || ''))) return { kind: 'free', outline, ...links }
    const slug = section || lesson
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle: findItemTitle(outline, slug) || formatSlugTitle(slug) || 'Ideas & Expression lesson',
    }
  }

  // --- The Other Half of English ---
  if (courseId === 'other-half') {
    if (!route.chapter && !route.section) return { kind: 'free', outline, ...links }
    if (route.chapter === 'introduction') return { kind: 'free', outline, ...links }
    const slug = route.chapter || route.section || basePath.split('/').filter(Boolean).pop()
    return {
      kind: 'locked',
      outline,
      ...links,
      lessonTitle: findItemTitle(outline, slug) || formatSlugTitle(slug) || 'The Other Half of English',
    }
  }

  return { kind: 'outline', outline, ...links }
}

/**
 * Returns gating metadata when an Application route requires entitlement,
 * or null if the route is a public hub, outline, or free Lesson 1 sample.
 */
export function getApplicationGate(route, outlines) {
  const classified = classifyApplicationRoute(route, outlines)
  if (classified.kind === 'locked' && classified.outline) {
    return classified
  }
  return null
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
