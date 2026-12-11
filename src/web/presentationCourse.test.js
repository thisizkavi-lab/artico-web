import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { parseRoute, sanitizeLearning } from './learning.js'
import {
  PRESENTATION_MODULES,
  PRESENTATION_LESSONS,
  getPresentationLesson,
  getModuleLessons,
} from './presentations/curriculum/index.js'
import {
  PRESENTATION_VIDEO_REGISTRY,
  PRESENTATION_SCHOLARLY_SOURCES,
  getVideoSegment,
  buildYouTubeEmbedUrl,
  buildYouTubeWatchUrl,
} from './presentations/videoRegistry.js'

const dir = dirname(fileURLToPath(import.meta.url))

test('Redesigned Presentations curriculum has 6 modules and 20 deeply structured lessons', () => {
  assert.equal(PRESENTATION_MODULES.length, 6)
  assert.equal(PRESENTATION_LESSONS.length, 20)
  assert.equal(new Set(PRESENTATION_LESSONS.map((l) => l.id)).size, 20)

  const flattened = PRESENTATION_MODULES.flatMap((m) => getModuleLessons(m.id).map((l) => l.id))
  assert.deepEqual(flattened, PRESENTATION_LESSONS.map((l) => l.id))

  for (const lesson of PRESENTATION_LESSONS) {
    assert.ok(lesson.title.trim(), `title missing on ${lesson.id}`)
    assert.ok(lesson.jaTitle.trim(), `jaTitle missing on ${lesson.id}`)
    assert.ok(lesson.study?.corePrinciple?.headline?.trim(), `corePrinciple missing on ${lesson.id}`)
    assert.ok(lesson.study?.conceptualPillars?.length >= 3, `pillars missing on ${lesson.id}`)
    assert.ok(lesson.study?.ruleAndExceptions?.exceptions?.length >= 1, `exceptions missing on ${lesson.id}`)
    assert.ok(lesson.study?.englishIntegration?.contrasts?.length >= 1, `englishIntegration missing on ${lesson.id}`)
    assert.ok(lesson.practice?.decision?.options?.length === 3, `decision options missing on ${lesson.id}`)
    assert.ok(
      lesson.practice.decision.answerIndex >= 0 && lesson.practice.decision.answerIndex < 3,
      `valid answerIndex on ${lesson.id}`,
    )
    assert.ok(lesson.practice?.workshopPrompt?.trim(), `workshopPrompt missing on ${lesson.id}`)
    assert.ok(lesson.videoSegmentIds?.length >= 1, `videoSegmentIds missing on ${lesson.id}`)
    for (const vidId of lesson.videoSegmentIds) {
      assert.ok(getVideoSegment(vidId), `verified video segment ${vidId} exists for lesson ${lesson.id}`)
    }
    assert.ok(getPresentationLesson(lesson.id))
  }
})

test('Verified YouTube video registry enforces valid IDs, bounds, embed flags, and roles', () => {
  assert.ok(PRESENTATION_VIDEO_REGISTRY.length >= 25)
  assert.ok(PRESENTATION_SCHOLARLY_SOURCES.length >= 10)
  const roles = new Set()
  for (const seg of PRESENTATION_VIDEO_REGISTRY) {
    assert.match(seg.videoId, /^[a-zA-Z0-9_-]{11}$/, `valid YouTube ID on ${seg.id}`)
    assert.equal(seg.playableInEmbed, true, `playableInEmbed true on ${seg.id}`)
    assert.ok(['principle', 'demonstration', 'contrast'].includes(seg.role), `valid role on ${seg.id}`)
    roles.add(seg.role)
    assert.ok(seg.startSec >= 0 && seg.endSec > seg.startSec, `valid timestamp window on ${seg.id}`)
    assert.ok(seg.endSec <= seg.videoLengthSec, `endSec within videoLengthSec on ${seg.id}`)
    if (Number.isFinite(seg.companionStartSec)) {
      assert.ok(seg.companionEndSec > seg.companionStartSec && seg.companionEndSec <= seg.videoLengthSec)
    }
    assert.ok(seg.beforeWatching.trim() && seg.afterWatching.trim() && seg.verifiedExcerpt.trim())
    assert.ok(buildYouTubeEmbedUrl(seg).includes(`youtube-nocookie.com/embed/${seg.videoId}`))
    assert.ok(buildYouTubeWatchUrl(seg).includes(`watch?v=${seg.videoId}`))
  }
  assert.equal(roles.size, 3, 'registry covers principle, demonstration, and contrast roles')
})

test('Presentation routes preserve all 20 lessons (study & practice), cases, blueprint, guide, and registry', () => {
  for (const lesson of PRESENTATION_LESSONS) {
    for (const mode of ['study', 'practice']) {
      const path = `/application/presentations/${lesson.id}/${mode}`
      assert.deepEqual(parseRoute('#' + path), { path, page: 'application', id: 'presentations', lesson: lesson.id, mode })
    }
  }
  for (const view of ['blueprint', 'cases', 'guide', 'registry']) {
    const path = `/application/presentations/${view}`
    assert.deepEqual(parseRoute('#' + path), { path, page: 'application', id: 'presentations', lesson: view })
  }
  assert.equal(parseRoute('#/application/presentations/99/study').page, 'courses')
  assert.equal(parseRoute('#/application/presentations/99/study').id, undefined)
})

test('Legacy blueprint drafts, rubric scores, Half-Life rounds, and lesson 20 notes survive sanitization', () => {
  const responses = {
    'application-presentations-context': 'science',
    'application-presentations-course-goal': 'Speak more clearly in research group meetings.',
    'application-presentations-blueprint-science-message': 'The takeaway is clear.',
    'application-presentations-blueprint-science-type': 'Research talk (legacy draft)',
    'application-presentations-blueprint-custom-audienceNeeds': 'My lab group needs a method-level explanation.',
    'application-presentations-blueprint-science-acknowledgements': 'Lab colleagues and funding sources.',
    'application-presentations-blueprint-science-review': 'The listener understood the main claim.',
    'application-presentations-blueprint-science-revision': 'Clarify the figure axes and retest.',
    'application-presentations-rubric-science-1': '3',
    'application-presentations-rubric-science-8': '4',
    'application-presentations-half-life-brainstorm': 'Unfiltered ideas before the timer.',
    'application-presentations-half-life-60': 'The one-minute version.',
    'application-presentations-half-life-8': 'The short version.',
    'application-presentations-note-20': 'Capstone reflection.',
    'application-presentations-done-20': 'yes',
    'application-presentations-blueprint-science-injected-field': 'should be filtered',
  }
  const state = sanitizeLearning({ version: 1, responses, last: '/application/presentations/20/study' })
  assert.equal(state.last, '/application/presentations/20/study')
  for (const [key, value] of Object.entries(responses)) {
    if (key.endsWith('injected-field')) assert.equal(state.responses[key], undefined)
    else assert.equal(state.responses[key], value)
  }
})

test('Zero em dashes exist across all redesigned Presentations source files', () => {
  const files = [
    'PresentationCourse.jsx',
    'presentations/presentations.css',
    'presentations/videoRegistry.js',
    'presentations/YouTubeSegmentPlayer.jsx',
    'presentations/VisualSlideStudio.jsx',
    'presentations/PresentationLessonStudio.jsx',
    'presentations/PresentationCases.jsx',
    'presentations/PresentationRegistry.jsx',
    'presentations/PresentationWorkshop.jsx',
    'presentations/curriculum/index.js',
    'presentations/curriculum/modules1to3.js',
    'presentations/curriculum/modules4to6.js',
  ]
  for (const rel of files) {
    const content = readFileSync(join(dir, rel), 'utf8')
    assert.equal(content.includes('\u2014'), false, `Found em dash in ${rel}`)
  }
})
