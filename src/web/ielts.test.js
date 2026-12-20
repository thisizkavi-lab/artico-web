import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { allIeltsTasks, guidedSets, skillInfo, skillTasks, taskById, writingMock, writingMockGt } from './ieltsContent.js'
import { ieltsAreas, ieltsPath } from './ieltsNavigation.js'
import { parseRoute } from './learning.js'
import { IELTS_STORAGE_KEY, applyAttemptChange, clockSeconds, completeAttempt, emptyIelts, exposeTask, formatClock, hasSeenTask, loadIelts, makeAttempt, markQuestions, pauseAttempt, sanitiseIelts, updateAttempt, wordCount } from './ieltsState.js'
import { SIM_FORM_ACADEMIC } from './ielts-sim/simFormAcademic.js'
import { SIM_FORM_GT } from './ielts-sim/simFormGt.js'
import { gradeSimulationSection, indicativeBandRange } from './ielts-sim/simScoring.js'
import { STUDY_UNIT_BY_ID } from './ielts-study/units/index.js'

test('English Tests branches to all six learner-facing IELTS areas in both modes and preserves direct task links', () => {
  assert.equal(ieltsAreas.length, 6)
  assert.deepEqual(ieltsAreas.map((area) => area.id), ['overview', 'listening', 'reading', 'writing', 'speaking', 'mock'])
  assert.equal(parseRoute('#/application/tests').id, 'tests')
  assert.equal(parseRoute('#/application/tests/ielts').area, 'home')
  for (const area of ['home', ...ieltsAreas.map((item) => item.id)]) for (const mode of ['study', 'practice']) {
    const path = ieltsPath(area, mode)
    const route = parseRoute(`#${path}`)
    assert.equal(route.path, path)
    assert.equal(route.exam, 'ielts')
    assert.equal(route.area, area)
    assert.equal(route.view, mode)
  }
  for (const area of ['guided', 'mocks', 'simulation']) {
    const retainedRoute = parseRoute('#' + ieltsPath(area,'practice'))
    assert.equal(retainedRoute.area, area)
  }
  const path = ieltsPath('reading', 'practice', 'r-tool-library', 'run-123')
  assert.equal(parseRoute(`#${path}`).task, 'r-tool-library')
  assert.equal(parseRoute(`#${path}`).attempt, 'run-123')
  for (const input of ['#/application/tests/ielts/bad', '#/application/tests/ielts/home/wrong', '#/application/tests/ielts/home/study/extra']) assert.equal(parseRoute(input).path, '/application/tests')
  assert.equal(parseRoute('#/application/tests/ielts/home/study?attempt=%3Cscript%3E').attempt, undefined)
})
test('TOEIC L&R outline pages resolve independently of existing IELTS routes', () => {
  assert.equal(parseRoute('#/application/tests/toeic').path, '/application/tests/toeic/home')
  for (const area of ['home', 'overview', 'listening', 'reading', 'mocks']) {
    const path = '/application/tests/toeic/' + area
    const route = parseRoute('#' + path)
    assert.equal(route.page, 'application')
    assert.equal(route.id, 'tests')
    assert.equal(route.exam, 'toeic')
    assert.equal(route.area, area)
    assert.equal(route.path, path)
  }
  for (const input of ['#/application/tests/toeic/unknown', '#/application/tests/toeic/reading/practice']) {
    assert.equal(parseRoute(input).path, '/application/tests')
  }
})
test('every skill has actual Study content, a decoded example and reachable multi-format practice workbooks', () => {
  for (const [id, info] of Object.entries(skillInfo)) {
    assert.equal(info.sections.length, 4)
    assert.equal(info.model.segments.length, 3)
    assert.ok(info.goal && info.intro && info.check.length)
    assert.ok(skillTasks(id).length >= 5, `${id} should have expanded multi-format practice tasks`)
  }
  assert.equal(new Set(allIeltsTasks.map((task) => task.id)).size, allIeltsTasks.length)
  allIeltsTasks.forEach((task) => {
    assert.ok(skillInfo[task.skill])
    assert.ok(task.prompt && task.label && task.minutes > 0 && task.objectives.length)
    assert.equal(parseRoute('#' + ieltsPath(task.skill, 'practice', task.id)).task, task.id)
    if (task.audio) {
      assert.ok(existsSync(new URL('../../public/' + task.audio, import.meta.url)), `Missing practice audio: ${task.audio}`)
    }
  })
})
test('six progressive guided sets span all three scaffolding tiers and link valid tasks', () => {
  assert.equal(guidedSets.length, 6)
  assert.deepEqual(guidedSets.map((s) => s.tier), ['full', 'full', 'delayed', 'delayed', 'transfer', 'transfer'])
  guidedSets.forEach((set) => set.taskIds.forEach((id) => assert.ok(taskById[id], `Missing guided task ${id}`)))
  assert.deepEqual(new Set(guidedSets[0].taskIds.map((id) => taskById[id].skill)), new Set(['reading', 'listening', 'writing', 'speaking']))
})
test('practice question keys, variant answers, multi-select sets, evidence paragraphs, and remedial units are valid', () => {
  allIeltsTasks.filter((task) => task.questions).forEach((task) => {
    const paragraphs = new Set((task.passage ?? task.transcript).map((part) => part.id))
    assert.equal(new Set(task.questions.map((question) => question.id)).size, task.questions.length)
    task.questions.forEach((question) => {
      if (question.kind === 'gap') {
        assert.ok(typeof question.answer === 'string' && question.answer.trim().length > 0)
        if (question.maxWords) {
          assert.ok(question.answer.trim().split(/\s+/).length <= question.maxWords, `Gap key exceeds maxWords in ${task.id}/${question.id}`)
        }
      } else if (question.kind === 'multi') {
        const letters = question.answer.split(',')
        assert.equal(letters.length, question.selectCount || 2)
      } else {
        assert.ok((question.options ?? ['TRUE', 'FALSE', 'NOT GIVEN']).includes(question.answer), `Invalid key "${question.answer}" in ${task.id}/${question.id}`)
      }
      assert.ok(paragraphs.has(question.paragraph), `Missing paragraph ${question.paragraph} in ${task.id}/${question.id}`)
      assert.ok(question.why.length > 30, `Short explanation in ${task.id}/${question.id}`)
      if (question.remedialUnit) {
        assert.ok(STUDY_UNIT_BY_ID[question.remedialUnit], `Invalid remedialUnit ${question.remedialUnit} in ${task.id}/${question.id}`)
      }
    })
    const answers = Object.fromEntries(task.questions.map((question) => [question.id, question.answer.toLowerCase() + ' ']))
    assert.ok(markQuestions(task, answers).every((question) => question.correct), `Marking failed on ${task.id}`)
    assert.ok(markQuestions(task, {}).every((question) => !question.correct))
  })
})
test('both full-length CD-IELTS simulation forms have 40 Listening Qs, 40 Reading Qs, valid audio, and valid keys', () => {
  for (const form of [SIM_FORM_ACADEMIC, SIM_FORM_GT]) {
    assert.equal(form.listening.parts.length, 4, `${form.id} must have 4 Listening parts`)
    assert.equal(form.listening.reviewSeconds, 120, `${form.id} must use authentic 2-min CD-IELTS review`)
    const lQs = form.listening.parts.flatMap((p) => {
      assert.ok(existsSync(new URL('../../public/' + p.audio, import.meta.url)), `Missing sim audio: ${p.audio}`)
      assert.equal(p.questions.length, 10, `${form.id} ${p.id} must have 10 questions`)
      const paraIds = new Set(p.transcript.map((t) => t.id))
      for (const q of p.questions) {
        assert.ok(paraIds.has(q.paragraph), `Missing transcript para ${q.paragraph} in ${form.id}/${q.id}`)
        assert.ok(STUDY_UNIT_BY_ID[q.remedialUnit], `Invalid remedialUnit ${q.remedialUnit} in ${form.id}/${q.id}`)
        if (q.options) assert.ok(q.options.includes(q.answer), `Invalid answer in ${form.id}/${q.id}`)
      }
      return p.questions
    })
    assert.equal(lQs.length, 40, `${form.id} must have exactly 40 Listening questions`)
    assert.deepEqual(lQs.map((q) => q.num), Array.from({ length: 40 }, (_, i) => i + 1))

    assert.equal(form.reading.passages.length, 3, `${form.id} must have 3 Reading passages/sections`)
    const rQs = form.reading.passages.flatMap((pass) => {
      const paraIds = new Set(pass.paragraphs.map((p) => p.id))
      for (const q of pass.questions) {
        assert.ok(paraIds.has(q.paragraph), `Missing reading para ${q.paragraph} in ${form.id}/${q.id}`)
        assert.ok(STUDY_UNIT_BY_ID[q.remedialUnit], `Invalid remedialUnit ${q.remedialUnit} in ${form.id}/${q.id}`)
        if (q.options) assert.ok(q.options.includes(q.answer), `Invalid answer in ${form.id}/${q.id}`)
      }
      return pass.questions
    })
    assert.equal(rQs.length, 40, `${form.id} must have exactly 40 Reading questions`)
    assert.deepEqual(rQs.map((q) => q.num), Array.from({ length: 40 }, (_, i) => i + 1))

    // Verify 40/40 perfect grading & indicative band conversion
    const perfectL = Object.fromEntries(lQs.map((q) => [q.id, q.answer]))
    const perfectR = Object.fromEntries(rQs.map((q) => [q.id, q.answer]))
    assert.equal(gradeSimulationSection(lQs, perfectL).correctCount, 40)
    assert.equal(gradeSimulationSection(rQs, perfectR).correctCount, 40)
    assert.equal(indicativeBandRange(40, 'listening').indicative, '9.0')
    assert.equal(indicativeBandRange(34, 'gt-reading').indicative, '7.0')
    assert.equal(form.writing.tasks.length, 2)
    assert.ok(form.speaking.part1.questions.length >= 3 && form.speaking.part2.bullets.length >= 3 && form.speaking.part3.questions.length >= 3)
  }
})
test('seen status includes shared reading paragraphs and component writing tasks', () => {
  const state = exposeTask(emptyIelts(), taskById['r-library-hours'])
  assert.equal(hasSeenTask(state, taskById['r-tool-library']), true)
  assert.equal(hasSeenTask(state, taskById['s-learning']), false)
  const written = exposeTask(state, taskById['w-library-data'])
  assert.equal(hasSeenTask(written, writingMock), true)
  assert.ok(writingMockGt.tasks.length === 2)
})
test('timed deadlines survive refresh and do not restart from the full duration', () => {
  const task = taskById['r-tool-library']
  const attempt = makeAttempt(task, { id: 'run-1' }, 1000)
  const state = { ...emptyIelts(), attempts: [attempt] }
  const storage = { getItem: (key) => { assert.equal(key, IELTS_STORAGE_KEY); return JSON.stringify(state) } }
  const restored = loadIelts(storage).attempts[0]
  assert.equal(clockSeconds(restored, 121000), 600)
  assert.equal(clockSeconds(restored, 10000000), 0)
  assert.equal(restored.deadline, attempt.deadline)
})
test('guided and drill clocks pause correctly, including untimed elapsed clocks', () => {
  const timed = makeAttempt(taskById['r-tool-library'], { id: 'pause' }, 1000)
  const paused = pauseAttempt(timed, 11000)
  assert.equal(clockSeconds(paused, 50000), 710)
  const resumed = pauseAttempt(paused, 61000)
  assert.equal(clockSeconds(resumed, 71000), 700)
  const untimed = makeAttempt(taskById['r-tool-library'], { id: 'untimed', timed: false }, 1000)
  const resumedUntimed = pauseAttempt(pauseAttempt(untimed, 11000), 61000)
  assert.equal(clockSeconds(resumedUntimed, 71000), 20)
})
test('a mock cannot pause and Writing uses one shared sixty-minute clock', () => {
  const attempt = makeAttempt(writingMock, { id: 'mock', mode: 'mock' }, 1000)
  assert.equal(attempt.duration, 3600)
  assert.equal(writingMock.tasks.length, 2)
  assert.equal(pauseAttempt(attempt, 2000), attempt)
  assert.equal(makeAttempt(writingMock, { id: 'mock-untimed', mode: 'mock', timed: false }, 1000).duration, 3600)
  const changed = { ...attempt, answers: { [writingMock.tasks[0].id]: 'First draft', [writingMock.tasks[1].id]: 'Second draft' } }
  assert.equal(clockSeconds(changed, 1201000), 2400)
})
test('a delayed timer cannot accept a new answer after the saved deadline', () => {
  const attempt = makeAttempt(taskById['r-tool-library'], { id: 'deadline' }, 1000)
  const changed = applyAttemptChange(attempt, (run) => ({ ...run, answers: { r1: 'TRUE' } }), attempt.deadline + 1)
  assert.equal(changed.status, 'completed')
  assert.equal(changed.finishReason, 'timeout')
  assert.deepEqual(changed.answers, {})
})
test('finish is idempotent and original answers remain separate from revision and reflection', () => {
  const original = { ...makeAttempt(writingMock, { id: 'finish', mode: 'mock' }, 1000), answers: { 'w-library-data': 'Original' } }
  const finished = completeAttempt(original, 'submitted', 2000)
  assert.equal(completeAttempt(finished, 'timeout', 8000), finished)
  const state = updateAttempt({ ...emptyIelts(), attempts: [finished] }, 'finish', (attempt) => ({ ...attempt, answers: { ...attempt.answers, 'revision-w-library-data': 'Revised' }, reflection: 'Check the units.' }))
  assert.equal(state.attempts[0].answers['w-library-data'], 'Original')
  assert.equal(state.attempts[0].answers['revision-w-library-data'], 'Revised')
  assert.equal(state.attempts[0].finishReason, 'submitted')
})
test('corrupt or unavailable IELTS storage never discards the separate existing course store', () => {
  assert.deepEqual(loadIelts({ getItem() { throw new Error('blocked') } }), emptyIelts())
  assert.deepEqual(loadIelts({ getItem() { return '{bad json' } }), emptyIelts())
  assert.deepEqual(sanitiseIelts({ version: 999 }), emptyIelts())
  assert.deepEqual(sanitiseIelts({ version: 1, attempts: [{ id: 'bad' }], notes: { plan: 20, valid: 'My plan' } }).notes, { valid: 'My plan' })
  assert.notEqual(IELTS_STORAGE_KEY, 'artico.web.learning.v1')
})
test('timers and word counts handle blank responses and over-an-hour durations', () => {
  assert.equal(wordCount(''), 0)
  assert.equal(wordCount('  A clear\nanswer. '), 3)
  assert.equal(formatClock(3600), '60:00')
  assert.equal(formatClock(9), '00:09')
})
test('all released audio is committed locally and UI respects exam integrity constraints', () => {
  const audioTask = taskById['l-workshop']
  assert.ok(existsSync(new URL('../../public/' + audioTask.audio, import.meta.url)))
  assert.ok(existsSync(new URL('../../public/audio/ielts/speaking-example.wav', import.meta.url)))
  const ui = readFileSync(new URL('./IeltsCourse.jsx', import.meta.url), 'utf8')
  assert.match(ui, /IeltsCourseV2/)
  assert.doesNotMatch(ui, /Your IELTS band is|Guaranteed Band 9/)
  const controller = readFileSync(new URL('./ielts/index.jsx', import.meta.url), 'utf8')
  const legacyRoutes = readFileSync(new URL('./ielts/LegacyIeltsRoutes.jsx', import.meta.url), 'utf8')
  assert.match(controller, /LegacyIeltsRoutes/)
  assert.match(legacyRoutes, /CdiMockSimulator/)
  assert.match(controller, /Commit before changing the hash/)
  assert.match(controller, /addEventListener\('storage', receive\)/)
  const sim = readFileSync(new URL('./ielts/components/CdiMockSimulator.jsx', import.meta.url), 'utf8')
  assert.match(sim, /spellCheck=\{false\}/)
  assert.match(sim, /Single-play exam lock active/)
  const practice = readFileSync(new URL('./ielts/components/PracticeRunner.jsx', import.meta.url), 'utf8')
  assert.match(practice, /spellCheck=\{false\}/)
  const app = readFileSync(new URL('./ArticoWeb.jsx', import.meta.url), 'utf8')
  assert.match(app, /key=\{route\.exam === 'ielts' \? 'ielts' : route\.path\}/)
})
