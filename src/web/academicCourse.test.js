import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {
  ACADEMIC_PARTS,
  ACADEMIC_LESSONS,
  LEGACY_TO_CURRENT_LESSON_ID,
  getAcademicLesson,
  getAcademicPart,
  getPartLessons,
  resolveLegacyLessonId,
} from './academic/curriculum/index.js'
import {
  ACADEMIC_VERIFIED_PAPERS,
  ACADEMIC_VIDEO_REGISTRY,
  ACADEMIC_PUBLISHING_STANDARDS,
  ACADEMIC_SCHOLARLY_BIBLIOGRAPHY,
  getVerifiedPaper,
  getAcademicVideo,
} from './academic/sourceRegistry.js'
import {
  ACADEMIC_LANGUAGE_FUNCTIONS,
  REPORTING_VERB_SPECTRUM,
  ACADEMIC_COLLOCATIONS,
  ACADEMIC_CONFUSABLE_PAIRS,
  getLanguageFunction,
} from './academic/languageData.js'
import {
  WORKSHOPS,
  MANUSCRIPT_WORKSHOPS,
  GENRE_WORKSHOPS,
  getWorkshopDraftId,
} from './academic/workshopsData.js'
import { analyzeAcademicDraft } from './academic/writingDiagnostics.js'
import {
  readAcademicDraft,
  saveAcademicDraft,
  ACADEMIC_DRAFT_LIMIT,
} from './academicDrafts.js'
import { parseRoute, sanitizeLearning } from './learning.js'

test('academic course has 10 ordered parts and 32 complete scholarly lessons', () => {
  assert.equal(ACADEMIC_PARTS.length, 10)
  assert.equal(ACADEMIC_LESSONS.length, 32)
  assert.equal(new Set(ACADEMIC_LESSONS.map((l) => l.id)).size, 32)
  assert.deepEqual(
    ACADEMIC_PARTS.map((p) => p.id),
    ['part-01', 'part-02', 'part-03', 'part-04', 'part-05', 'part-06', 'part-07', 'part-08', 'part-09', 'part-10'],
  )

  for (const part of ACADEMIC_PARTS) {
    assert.ok(getPartLessons(part.id).length >= 2, `${part.id} should have at least 2 lessons`)
  }

  for (const lesson of ACADEMIC_LESSONS) {
    assert.match(lesson.id, /^(?:0[1-9]|[12]\d|3[0-2])$/)
    assert.ok(getAcademicPart(lesson.partId), `${lesson.id} invalid partId`)
    assert.ok(lesson.title.length > 8 && lesson.jaTitle.length > 2, `${lesson.id} missing titles`)
    assert.ok(lesson.guidingQuestion.length > 12, `${lesson.id} missing guidingQuestion`)
    assert.ok(lesson.jaSummary.length > 15, `${lesson.id} missing Japanese summary`)

    for (const pillar of ['what', 'why', 'how', 'whenNot']) {
      assert.ok(lesson.pillars?.[pillar]?.length > 20, `${lesson.id} missing pillar ${pillar}`)
    }
    assert.ok(Array.isArray(lesson.sections) && lesson.sections.length >= 2, `${lesson.id} missing sections`)
    for (const sec of lesson.sections) {
      assert.ok(sec.heading?.length > 4 && sec.keyTakeaway?.length > 15, `${lesson.id} section incomplete`)
    }

    for (const pid of lesson.paperIds || []) {
      assert.ok(getVerifiedPaper(pid), `${lesson.id} references unknown paperId ${pid}`)
    }
    for (const vid of lesson.videoIds || []) {
      assert.ok(getAcademicVideo(vid), `${lesson.id} references unknown videoId ${vid}`)
    }
    for (const fid of lesson.languageFunctionIds || []) {
      assert.ok(getLanguageFunction(fid), `${lesson.id} references unknown languageFunctionId ${fid}`)
    }

    const diag = lesson.practice?.diagnostic
    assert.ok(diag && ['choice', 'order', 'spot-flaw'].includes(diag.kind), `${lesson.id} invalid diagnostic`)
    if (diag.kind === 'order') {
      assert.ok(diag.items.length >= 3)
      assert.deepEqual([...diag.correctOrder].sort((a, b) => a - b), diag.items.map((_, i) => i))
    } else {
      assert.ok(diag.options.length >= 3)
      assert.ok(diag.correctIndex >= 0 && diag.correctIndex < diag.options.length)
    }

    const task = lesson.practice?.writingTask
    assert.ok(task?.prompt?.length > 20, `${lesson.id} missing writing prompt`)
    assert.ok(task?.jaPrompt?.length > 10, `${lesson.id} missing JA writing prompt`)
    assert.ok(Array.isArray(task?.criteria) && task.criteria.length >= 3, `${lesson.id} missing criteria`)
    assert.ok(Array.isArray(task?.workedSolutions) && task.workedSolutions.length >= 2, `${lesson.id} needs >=2 worked solutions`)
    for (const sol of task.workedSolutions) {
      assert.ok(sol.label?.length > 4 && sol.text?.length > 30 && sol.whyItWorks?.length > 20, `${lesson.id} incomplete worked solution`)
    }
  }

  // Legacy 33-lesson IDs resolve cleanly to redesigned lesson IDs
  assert.equal(Object.keys(LEGACY_TO_CURRENT_LESSON_ID).length, 33)
  assert.equal(resolveLegacyLessonId('01.01'), '01')
  assert.equal(resolveLegacyLessonId('05.08'), '21')
  assert.equal(resolveLegacyLessonId('06.04'), '28')
  assert.equal(getAcademicLesson('05.03')?.id, '19')
})

test('verified source registry, language matrix, workshops, and diagnostics are complete', () => {
  assert.equal(ACADEMIC_VERIFIED_PAPERS.length, 18)
  for (const paper of ACADEMIC_VERIFIED_PAPERS) {
    assert.ok(paper.doi && paper.url && paper.license.includes('CC BY'), `${paper.id} missing DOI/URL/license`)
    assert.ok(paper.excerpts.length >= 1, `${paper.id} missing verified excerpt`)
  }

  assert.equal(ACADEMIC_VIDEO_REGISTRY.length, 12)
  for (const vid of ACADEMIC_VIDEO_REGISTRY) {
    assert.match(vid.videoId, /^[A-Za-z0-9_-]{11}$/)
    assert.ok(vid.endSec > vid.startSec, `${vid.id} invalid timestamp range`)
    assert.ok(vid.beforeWatching.length > 20 && vid.afterWatching.length > 20)
  }

  assert.equal(ACADEMIC_PUBLISHING_STANDARDS.reportingGuidelines.length, 6)
  assert.equal(ACADEMIC_PUBLISHING_STANDARDS.aiPolicies.length, 7)
  assert.ok(ACADEMIC_SCHOLARLY_BIBLIOGRAPHY.length >= 20)

  assert.equal(ACADEMIC_LANGUAGE_FUNCTIONS.length, 14)
  for (const fn of ACADEMIC_LANGUAGE_FUNCTIONS) {
    assert.ok(fn.frames.length >= 6, `${fn.id} needs >=6 frames`)
    assert.ok(fn.traps.length >= 2, `${fn.id} needs >=2 anti-formulaic traps`)
  }
  assert.equal(REPORTING_VERB_SPECTRUM.bands.length, 5)
  assert.equal(REPORTING_VERB_SPECTRUM.stanceShiftDemo.variants.length, 7)
  assert.ok(ACADEMIC_COLLOCATIONS.length >= 16)
  assert.ok(ACADEMIC_CONFUSABLE_PAIRS.length >= 12)

  assert.equal(WORKSHOPS.length, 6)
  assert.equal(MANUSCRIPT_WORKSHOPS.length, 3)
  assert.equal(GENRE_WORKSHOPS.length, 3)
  for (const ws of MANUSCRIPT_WORKSHOPS) {
    assert.equal(ws.stages.length, 8, `${ws.slug} must have 8 stages`)
    assert.ok(ws.chartData, `${ws.slug} missing chartData`)
    assert.ok(ws.reviewerComments?.length >= 3, `${ws.slug} missing peer review critiques`)
  }
  for (const ws of GENRE_WORKSHOPS) {
    assert.equal(ws.stages.length, 4, `${ws.slug} must have 4 stages`)
  }

  const diag = analyzeAcademicDraft(
    'In order to delve into this intricate tapestry, our study proves that an analysis was conducted by Smith et al. (2022). However, these data suggest caution.',
  )
  assert.ok(diag.words > 20)
  assert.equal(diag.sentences, 2)
  assert.ok(diag.clutterHits.length >= 1)
  assert.ok(diag.aiExcessHits.length >= 2)
  assert.ok(diag.absoluteHits.length >= 1)
  assert.ok(diag.passiveHits.length >= 1)
  assert.ok(diag.hedgeHits.length >= 1)
})

test('long drafts remain separate, persistent, and validated across legacy, new, and workshop IDs', () => {
  const saved = new Map()
  const storage = {
    getItem: (key) => (saved.has(key) ? saved.get(key) : null),
    setItem: (key, value) => saved.set(key, value),
    removeItem: (key) => saved.delete(key),
  }
  const wsId = getWorkshopDraftId('circadian-rct', 's1')
  assert.equal(saveAcademicDraft(storage, '01.01', 'legacy draft'), true)
  assert.equal(saveAcademicDraft(storage, '07', 'lesson 07 draft'), true)
  assert.equal(saveAcademicDraft(storage, wsId, 'workshop draft'), true)
  assert.equal(readAcademicDraft(storage, '01.01'), 'legacy draft')
  assert.equal(readAcademicDraft(storage, '07'), 'lesson 07 draft')
  assert.equal(readAcademicDraft(storage, wsId), 'workshop draft')
  assert.equal(saveAcademicDraft(storage, '01.01', ''), true)
  assert.equal(readAcademicDraft(storage, '01.01'), '')
  assert.equal(readAcademicDraft(storage, 'missing'), '')
  assert.equal(saveAcademicDraft(storage, '01', 'x'.repeat(ACADEMIC_DRAFT_LIMIT + 1)), false)
  assert.equal(saveAcademicDraft({ setItem() { throw Error('quota') } }, '01', 'a'), false)
})

test('learning state and routing support new academic paths while preserving legacy keys', () => {
  assert.deepEqual(parseRoute('#/application/academic'), {
    path: '/application/academic',
    page: 'application',
    id: 'academic',
    section: 'home',
  })
  assert.deepEqual(parseRoute('#/application/academic/lesson/18/study'), {
    path: '/application/academic/lesson/18/study',
    page: 'application',
    id: 'academic',
    section: 'lesson',
    lesson: '18',
    mode: 'study',
  })
  assert.deepEqual(parseRoute('#/application/academic/language?fn=fn-03&tab=functions'), {
    path: '/application/academic/language?fn=fn-03&tab=functions',
    page: 'application',
    id: 'academic',
    section: 'language',
    fn: 'fn-03',
    tab: 'functions',
  })
  assert.deepEqual(parseRoute('#/application/academic/workshops?case=circadian-rct&stage=s8'), {
    path: '/application/academic/workshops?case=circadian-rct&stage=s8',
    page: 'application',
    id: 'academic',
    section: 'workshops',
    case: 'circadian-rct',
    stage: 's8',
  })
  assert.deepEqual(parseRoute('#/application/academic/sources?tab=papers'), {
    path: '/application/academic/sources?tab=papers',
    page: 'application',
    id: 'academic',
    section: 'sources',
    tab: 'papers',
  })

  const s = sanitizeLearning({
    version: 1,
    responses: {
      'application-academic-location': '05.03',
      'application-academic-goal': 'Publish my first immunology paper',
      'application-academic-done-05.03': '1',
      'application-academic-done-29': '1',
      'application-academic-workshop-circadian-rct-s1': '1',
      'application-academic-done-09.99': '1',
      'application-academic-done-99': '1',
      'application-academic-done-05.03-extraneous': '1',
      'application-academic-0': 'legacy',
    },
  })
  assert.equal(s.responses['application-academic-location'], '05.03')
  assert.equal(s.responses['application-academic-goal'], 'Publish my first immunology paper')
  assert.equal(s.responses['application-academic-done-05.03'], '1')
  assert.equal(s.responses['application-academic-done-29'], '1')
  assert.equal(s.responses['application-academic-workshop-circadian-rct-s1'], '1')
  assert.equal(s.responses['application-academic-0'], 'legacy')
  assert.equal(s.responses['application-academic-done-09.99'], undefined)
  assert.equal(s.responses['application-academic-done-99'], undefined)
  assert.equal(s.responses['application-academic-done-05.03-extraneous'], undefined)
})

test('academic course source files contain zero em dashes', () => {
  const root = path.resolve(import.meta.dirname)
  const files = [
    path.join(root, 'AcademicCourse.jsx'),
    path.join(root, 'academicDrafts.js'),
    ...fs.readdirSync(path.join(root, 'academic'))
      .filter((name) => /\.(?:js|jsx|css)$/.test(name))
      .map((name) => path.join(root, 'academic', name)),
    ...fs.readdirSync(path.join(root, 'academic', 'curriculum'))
      .filter((name) => /\.js$/.test(name))
      .map((name) => path.join(root, 'academic', 'curriculum', name)),
  ]
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    assert.equal(content.includes('\u2014'), false, `Em dash found in ${path.basename(file)}`)
  }
})
