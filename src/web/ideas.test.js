import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import {
  IDEAS_BASE,
  IDEAS_PARTS,
  IDEAS_LESSONS,
  ideasLesson,
  ideasTask,
  ideasPath,
  ideasSectionPath,
} from './ideas/curriculum/index.js'
import { ideasLessons as compatLessons } from './ideasContent.js'
import {
  IDEAS_VIDEO_REGISTRY,
  getIdeasVideo,
  buildYouTubeEmbedUrl,
  buildYouTubeWatchUrl,
  formatTimestamp,
} from './ideas/videoRegistry.js'
import {
  CLEAR_THOUGHT_FUNCTIONS,
  CONCEPTUAL_DISTINCTIONS,
  INCUBATOR_STAGES,
  IDEA_STARTER_SEEDS,
  SPOKEN_SCAFFOLDS,
  GALEF_BIAS_TESTS,
  DISAGREEMENT_LAYERS,
  LANGUAGE_FRICTION_DRILLS,
  getClearThoughtFunction,
  getConceptualDistinction,
} from './ideas/languageData.js'
import {
  IDEAS_STORE_KEY,
  emptyIdeasWorkbook,
  readIdeasWorkbook,
  createIdeaEntry,
  formatIdeaAsMarkdown,
  formatIdeaAsPlainText,
} from './ideas/ideasStorage.js'
import {
  analyzeExpressionSurface,
  computeWordDiff,
  countWords,
} from './ideas/clarityDiagnostics.js'
import { parseRoute, visit, emptyLearning } from './learning.js'

test('Ideas & Expression has 10 parts, 30 progressive lessons, and rich domain-adapted content', () => {
  assert.equal(IDEAS_BASE, '/application/ideas')
  assert.equal(IDEAS_PARTS.length, 10)
  assert.equal(IDEAS_LESSONS.length, 30)
  assert.equal(compatLessons.length, 30)

  const expectedIds = Array.from({ length: 30 }, (_, i) => String(i + 1).padStart(2, '0'))
  assert.deepEqual(IDEAS_LESSONS.map((lesson) => lesson.id), expectedIds)

  const tasks = IDEAS_LESSONS.flatMap((lesson) => lesson.tasks)
  assert.ok(tasks.length >= 60, 'at least 60 deliberate practice tasks across 30 lessons')
  assert.equal(new Set(tasks.map((task) => task.id)).size, tasks.length, 'all task IDs unique')

  for (const lesson of IDEAS_LESSONS) {
    assert.ok(lesson.title && lesson.titleJa && lesson.goal && lesson.intro, `lesson ${lesson.id} metadata`)
    assert.ok(lesson.principles.length >= 3, `lesson ${lesson.id} principles`)
    assert.ok(lesson.beforeAfter?.steps?.length >= 3, `lesson ${lesson.id} beforeAfter steps`)
    assert.ok(lesson.beforeAfter?.strong && lesson.beforeAfter?.soundnessCheck, `lesson ${lesson.id} beforeAfter soundness`)
    assert.ok(lesson.lab?.kind && lesson.lab?.title && lesson.lab?.data, `lesson ${lesson.id} interactive lab`)
    assert.ok(lesson.frames.length >= 3, `lesson ${lesson.id} frames`)
    assert.ok(lesson.videoIds.length >= 1, `lesson ${lesson.id} linked verified video`)
    for (const vid of lesson.videoIds) {
      assert.ok(getIdeasVideo(vid), `lesson ${lesson.id} references unknown video ${vid}`)
    }
    for (const fnId of lesson.languageFunctionIds || []) {
      assert.ok(getClearThoughtFunction(fnId), `lesson ${lesson.id} references unknown language fn ${fnId}`)
    }
    for (const distId of lesson.distinctionIds || []) {
      assert.ok(getConceptualDistinction(distId), `lesson ${lesson.id} references unknown distinction ${distId}`)
    }
    for (const task of lesson.tasks) {
      assert.ok(task.id.startsWith(lesson.id + '-'), `task ${task.id} prefix`)
      assert.ok(task.prompt.length > 40, `task ${task.id} prompt depth`)
      assert.ok(task.checks.length >= 3, `task ${task.id} self-audit checks`)
      assert.ok(['speak', 'write'].includes(task.kind), `task ${task.id} kind`)
      if (task.kind === 'speak') assert.ok(task.seconds >= 30, `task ${task.id} speaking duration`)
      assert.ok(task.workedApproaches?.length >= 2, `task ${task.id} multiple valid worked approaches`)
    }
  }

  // Legacy Lesson 08 compatibility (08-a, 08-b, 08-c)
  assert.equal(ideasLesson('08').tasks.length, 3)
  assert.equal(ideasTask('08-c')?.kind, 'speak')
})

test('Live-verified Thinkers & Podcasts registry has 36 unique segments with 8-point soundness audits', () => {
  assert.equal(IDEAS_VIDEO_REGISTRY.length, 36)
  const videoIds = new Set(IDEAS_VIDEO_REGISTRY.map((v) => v.videoId))
  assert.equal(videoIds.size, 36, 'all 36 YouTube video IDs are distinct')

  for (const video of IDEAS_VIDEO_REGISTRY) {
    assert.match(video.id, /^iv-(?:0[1-9]|[12]\d|3[0-6])$/)
    assert.match(video.videoId, /^[A-Za-z0-9_-]{11}$/)
    assert.ok(video.startSec >= 0 && video.endSec > video.startSec, `valid window on ${video.id}`)
    assert.ok(video.endSec - video.startSec <= 450, `focused segment window on ${video.id}`)
    assert.ok(video.whatSpeakerCommunicates && video.intellectualMove && video.whyExpressionWorks)
    assert.ok(video.thoughtOrganization.length >= 2 && video.keyLanguageAndStructures.length >= 2)
    assert.ok(video.lessEffectiveAlternative && video.criticalSoundnessEvaluation && video.transferExercise)
    const embed = buildYouTubeEmbedUrl(video.videoId, video.startSec, video.endSec)
    assert.ok(embed.startsWith('https://www.youtube-nocookie.com/embed/'))
    assert.ok(embed.includes(`start=${video.startSec}`) && embed.includes(`end=${video.endSec}`))
    const watch = buildYouTubeWatchUrl(video.videoId, video.startSec)
    assert.ok(watch.startsWith('https://www.youtube.com/watch?v='))
  }
  assert.equal(formatTimestamp(65), '01:05')
  assert.equal(formatTimestamp(3661), '1:01:01')
})

test('Language of Clear Thought, Conceptual Distinctions, and Ideas Lab datasets are complete', () => {
  assert.equal(CLEAR_THOUGHT_FUNCTIONS.length, 12)
  for (const fn of CLEAR_THOUGHT_FUNCTIONS) {
    assert.ok(fn.title && fn.titleJa && fn.cognitiveJob)
    assert.ok(fn.registers.conversational.length >= 2)
    assert.ok(fn.registers.analytical.length >= 2)
    assert.ok(fn.registers.crisp.length >= 2)
    assert.ok(fn.misuseTrap?.name && fn.misuseTrap?.whyItFails && fn.misuseTrap?.naturalFix)
  }
  assert.equal(CONCEPTUAL_DISTINCTIONS.length, 16)
  assert.equal(INCUBATOR_STAGES.length, 10)
  assert.equal(IDEA_STARTER_SEEDS.length, 8)
  assert.equal(SPOKEN_SCAFFOLDS.length, 5)
  assert.equal(GALEF_BIAS_TESTS.length, 5)
  assert.equal(DISAGREEMENT_LAYERS.length, 4)
  assert.equal(LANGUAGE_FRICTION_DRILLS.length, 8)
})

test('Workbook storage preserves legacy artico.ideas.workbook.v1 data and migrates mainIdea smoothly', () => {
  assert.equal(IDEAS_STORE_KEY, 'artico.ideas.workbook.v1')
  const legacy = {
    version: 1,
    mainIdea: 'Why do status meetings grow when output slows down?',
    drafts: { '01-a': 'First draft text', '08-c': 'Spoken outline' },
    revisions: { '01-a': 'Revised text' },
    reflections: { '01-a': 'Reflection text' },
    completed: { '01-a': true, '08-c': true, '30-a': true },
    checks: { '01-a-0': true, '08-c-2': true },
  }
  const restored = readIdeasWorkbook(legacy)
  assert.equal(restored.mainIdea, legacy.mainIdea)
  assert.equal(restored.drafts['01-a'], 'First draft text')
  assert.equal(restored.completed['08-c'], true)
  assert.equal(restored.completed['30-a'], true)
  assert.equal(restored.checks['08-c-2'], true)
  assert.equal(restored.ideas.length, 1, 'legacy mainIdea migrated into Ideas Lab thread')
  assert.equal(restored.ideas[0].id, 'legacy-main-idea')
  assert.equal(restored.ideas[0].stages.initial_thought.content, legacy.mainIdea)

  const entry = createIdeaEntry({ title: 'Friction as a feature', seedId: 'seed-04', initialThought: 'Seamless apps skip reflection.' })
  const md = formatIdeaAsMarkdown(entry, INCUBATOR_STAGES)
  const txt = formatIdeaAsPlainText(entry, INCUBATOR_STAGES)
  assert.ok(md.includes('# Friction as a feature') && md.includes('Seamless apps skip reflection.'))
  assert.ok(txt.includes('Friction as a feature'))
  assert.equal(emptyIdeasWorkbook().version, 1)
})

test('Deterministic surface clarity diagnostics and word diff stay honest and fast', () => {
  const draft = "In today's modern society, um, basically everyone always utilizes holistic synergy for various things."
  const diag = analyzeExpressionSurface(draft)
  assert.equal(diag.isHeuristic, true)
  assert.ok(diag.wordCount > 10)
  assert.ok(diag.fillerCount >= 2)
  assert.ok(diag.throatClearingMatches.length >= 1)
  assert.ok(diag.vaguePlaceholders.length >= 2)
  assert.ok(diag.absolutistFlags.length >= 2)

  const refined = 'When teams clarify ownership, handoffs stop stalling because each decision has one clear owner.'
  const diff = computeWordDiff(draft, refined)
  assert.equal(diff.beforeWords, countWords(draft))
  assert.equal(diff.afterWords, countWords(refined))
  assert.ok(diff.removedCount > 0 && diff.addedCount > 0)
  assert.ok(diff.tokens.some((tok) => tok.type === 'del') && diff.tokens.some((tok) => tok.type === 'add'))
})

test('Ideas routes preserve legacy Study/Practice URLs, deep-linked tasks, and new studios', () => {
  const study = parseRoute('#' + ideasPath('01', 'study'))
  assert.equal(study.page, 'application')
  assert.equal(study.id, 'ideas')
  assert.equal(study.lesson, '01')
  assert.equal(study.mode, 'study')

  const practice = parseRoute('#' + ideasPath('08', 'practice', '08-c'))
  assert.equal(practice.mode, 'practice')
  assert.equal(practice.task, '08-c')
  assert.equal(practice.path, '/application/ideas/08/practice?task=08-c')

  const bad = parseRoute('#/application/ideas/08/practice?task=01-a')
  assert.equal(bad.task, undefined)

  const home = parseRoute('#/application/ideas')
  assert.equal(home.id, 'ideas')
  assert.equal(home.lesson, undefined)

  const legacyHome = parseRoute('#/application/ideas/home/study')
  assert.equal(legacyHome.id, 'ideas')
  assert.equal(legacyHome.lesson, 'home')

  const lesson30 = parseRoute('#' + ideasPath('30', 'practice', '30-a'))
  assert.equal(lesson30.lesson, '30')
  assert.equal(lesson30.task, '30-a')

  const lab = parseRoute('#' + ideasSectionPath('lab') + '?seed=seed-04&stage=reasoning_check')
  assert.equal(lab.section, 'lab')
  assert.equal(lab.seed, 'seed-04')
  assert.equal(lab.stage, 'reasoning_check')

  const speak = parseRoute('#/application/ideas/speak?seed=seed-01')
  assert.equal(speak.section, 'speak')
  assert.equal(speak.seed, 'seed-01')

  const lang = parseRoute('#/application/ideas/language?tab=distinctions&dist=dist-08')
  assert.equal(lang.section, 'language')
  assert.equal(lang.tab, 'distinctions')
  assert.equal(lang.dist, 'dist-08')

  const thinkers = parseRoute('#/application/ideas/thinkers?video=iv-16&part=part-5')
  assert.equal(thinkers.section, 'thinkers')
  assert.equal(thinkers.video, 'iv-16')
  assert.equal(thinkers.part, 'part-5')
})

test('Ideas Study/Practice pages remain valid resume locations', () => {
  const lesson = ideasPath('02', 'study')
  const practice = ideasPath('02', 'practice', '02-b')
  const afterStudy = visit(emptyLearning, lesson)
  assert.equal(afterStudy.last, lesson)
  const afterPractice = visit(afterStudy, practice)
  assert.equal(afterPractice.last, practice)
  assert.equal(afterPractice.lastPractice, practice)
})

test('All Ideas & Expression source files contain zero em dashes', () => {
  const root = new URL('./ideas', import.meta.url).pathname
  const files = [new URL('./IdeasCourse.jsx', import.meta.url).pathname]
  const walk = (dir) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry)
      if (statSync(full).isDirectory()) walk(full)
      else if (/\.(?:js|jsx|css)$/.test(entry)) files.push(full)
    }
  }
  walk(root)
  for (const file of files) {
    const content = readFileSync(file, 'utf8')
    assert.equal(content.includes('\u2014'), false, `Unexpected em dash in ${file}`)
  }
})
