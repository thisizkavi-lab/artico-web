import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import {
  emptyLearning,
  loadLearning,
  markTongueTwistersDone,
  parseRoute,
  sanitizeLearning,
  shouldShowLanding,
  toggleSaved,
  TONGUE_TWISTERS_DONE_KEY,
  visit,
} from './learning.js'
import {
  LEVEL_ZERO_COMPLETED_ROUTE,
  resolveLevelZeroLearnPrompt,
  socialResumeState,
} from './levelZeroCompletion.js'
import { getFoundationNavigation, getLearningStage, getLessonNavigation, learningStages } from './pathway.js'
import { applicationTracks, applicationResponseKey } from './applicationTracks.js'
import { publicChapterId, sourceChapterId, migrateLegacyLessonPath } from './chapterNumbers.js'
import { landingPageCopy } from './landingCopy.js'
import { LANGUAGE_KEY, SUPPORT_LANGUAGE_KEY, languages } from './locale.js'
import { avatarOptions, effectiveProfileAvatar, learningProfiles, normalizeAvatar, normalizeCustomPhoto, normalizeExternalPhotoUrl, normalizeHandle, resolveAccountPortrait, suggestedLearningRole } from './profileIdentity.js'
import { choices as orientationChoices, roles as orientationRoles } from './orientationProfile.js'
import { chapterLabels, socialChapterTitle, socialUnitTitle, topicLabels, unitLabels } from './social-fluency/navigationLabels.js'

test('the public root opens Landing, and explicit Home and lesson deep links survive reload', () => {
  const returning = visit(emptyLearning, '/lesson/02/practice/friend')
  for (const hash of ['', '#', '#/', '#/?ref=shared']) {
    assert.equal(shouldShowLanding(hash, emptyLearning), true)
    assert.equal(shouldShowLanding(hash, returning), true)
  }
  for (const hash of ['#/home', '#/courses?foundation', '#/lesson/02/practice/friend', '#course']) {
    assert.equal(shouldShowLanding(hash, emptyLearning), false)
    assert.equal(shouldShowLanding(hash, returning), false)
  }
  assert.equal(shouldShowLanding('#/landing', returning), true)
  assert.equal(shouldShowLanding('#/landing/', emptyLearning), true)
  assert.equal(shouldShowLanding('', loadLearning({ getItem: () => '{bad json' })), true)
  const app = readFileSync(new URL('./ArticoApp.jsx', import.meta.url), 'utf8')
  assert.match(app, /useState\(readEntry\)/)
  assert.doesNotMatch(app, /window\.history\.replaceState\(/)
  assert.match(app, /shouldShowLanding\(window\.location\.hash\)/)
})

test('the lesson viewport contains positioned descendants and stops scrolling at its edges', () => {
  const css = readFileSync(new URL('./artico.css', import.meta.url), 'utf8')
  const viewport = css.match(/\.aw-viewport\s*\{([^}]+)\}/)?.[1]
  assert.match(viewport, /position:\s*relative;/)
  assert.match(viewport, /overflow-y:\s*auto;/)
  assert.match(viewport, /overscroll-behavior-y:\s*none;/)
})

test('Landing provides animated stories and direct course links in all five explanation languages', async t => {
  const { load, render, createElement } = await learningRenderer(t)
  const { default: Landing } = await load('Landing')
  const { LanguageProvider } = await load('Language')
  const previous = globalThis.window
  const saved = new Map([['artico.preferences.v1', '{"reduceMotion":true}']])
  globalThis.window = { localStorage: { getItem: key => saved.get(key) ?? null } }
  t.after(() => {
    if (previous === undefined) delete globalThis.window
    else globalThis.window = previous
  })
  const languages = ['en','ja','zh','ko','ne']
  const encode = text => text.replaceAll('&','&amp;').replaceAll("'",'&#x27;').replaceAll('"','&quot;')
  for (const id of languages) {
    const copy = landingPageCopy[id]
    assert.match(copy.pageTitle, /^artico /)
    saved.set(LANGUAGE_KEY, id)
    const html = render(LanguageProvider, null, createElement(Landing))
    assert.ok(html.includes('class="aw-landing" lang="' + id + '"'))
    assert.ok(html.includes('data-motion="reduced"'))
    assert.match(html, /<small>© [0-9]{4} artico<\/small>/)
    assert.equal(copy.stages.length, 3)
    for (const key of Object.keys(landingPageCopy.en)) {
      assert.ok(copy[key], id + ' is missing ' + key)
      if (['pageTitle','feedbackShared','feedbackCopied','feedbackCopyFailed'].includes(key)) continue
      for (const text of [copy[key]].flat(2)) {
        assert.ok(html.includes(encode(text)), id + ' missing visible copy for ' + key)
      }
    }
    for (const lang of languages) {
      assert.ok(html.includes('lang="' + lang + '" aria-pressed="' + (lang === id) + '"'))
    }
    for (const href of ['#/home','#/courses?foundation','#/courses?social','#/courses?application',
      '#/foundation/how-it-works/study']) {
      assert.ok(html.includes('href="' + href + '"'), href)
    }
    assert.equal((html.match(/href="#\/home"/g) ?? []).length, 3)
    assert.match(html, /<dialog aria-labelledby="al-feedback-title"/)
    assert.match(html, /aria-controls="al-languages"/)
    for (const name of ['journey', 'study', 'foundation', 'social', 'application']) {
      assert.ok(html.includes('al-film-' + name + '" data-running="false"'), name)
    }
    assert.doesNotMatch(html, /al-voice|al-booklet|al-sample|al-actions|#\/lesson\/01\/study|#\/foundation\/orientation\/study/)
    assert.doesNotMatch(html, /class="al-motion"/)
  }
})

test('Landing respects motion preferences and stops off-screen animation', () => {
  const landing = readFileSync(new URL('./Landing.jsx', import.meta.url), 'utf8')
  const css = readFileSync(new URL('./landing.css', import.meta.url), 'utf8')
  const film = readFileSync(new URL('./landing/Film.jsx', import.meta.url), 'utf8')
  const visibility = readFileSync(new URL('./useDrawingVisibility.js', import.meta.url), 'utf8')
  assert.match(film, /useDrawingVisibility\(ref\)/)
  assert.match(visibility, /new IntersectionObserver/)
  assert.match(film, /cancelAnimationFrame/)
  assert.match(css, /data-running=false.*animation-play-state: paused/)
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\)/)
  assert.match(css, /\[data-motion=system\][^{]*\{\s*animation:/)
  assert.match(css, /\[data-motion=reduced\][^{]*\{\s*transition: none/)
  assert.match(landing, /prefers-reduced-motion: reduce/)
  assert.match(landing, /navigator\.share/)
  assert.match(landing, /navigator\.clipboard\.writeText/)
})

test('the foundation path preserves the sequence and stops at Tongue Twisters on web', () => {
  const steps = learningStages.flatMap((stage) => stage.lessonIds)
  assert.equal(new Set(steps).size, steps.length)
  assert.equal(getFoundationNavigation('orientation').previous, '/home')
  assert.equal(getFoundationNavigation('how-it-works').next, '/foundation/letters/study')
  assert.equal(getFoundationNavigation('letters').previous, '/foundation/how-it-works/study')
  assert.equal(getFoundationNavigation('tongue-intro').next, null)
  assert.equal(getFoundationNavigation('tongue-intro', { continueToSocial: true }).next, '/lesson/01/study')
  steps.slice(0, -1).forEach((id, index) => {
    const next = getFoundationNavigation(id).next
    assert.equal(parseRoute(`#${next}`).id, steps[index + 1])
    assert.equal(parseRoute(`#${next}`).view, 'study')
  })
  assert.equal(getFoundationNavigation('not-a-lesson'), null)
})
test('new guests start at Orientation and returning guests keep their actual study or practice stage', () => {
  const cases = [
    [null, 'orientation'],
    ['/foundation/how-it-works/study', 'orientation'],
    ['/foundation/letters/study', 'foundation'],
    ['/foundation/lr/chunks', 'foundation'],
    ['/foundation/lr/whole', 'foundation'],
    ['/lesson/02/practice/friend', 'social'],
    ['/lesson/96/study', 'social'],
  ]
  cases.forEach(([path, stage]) => {
    assert.equal((getLearningStage(path) ?? learningStages[0]).id, stage)
  })
  assert.equal(parseRoute(`#${learningStages[0].start}`).id, 'orientation')
})

test('foundation and social retain separate paths and correct links in both modes', () => {
  const routes = [
    ...learningStages.flatMap((stage) => stage.lessonIds).map((id) => `/foundation/${id}/study`),
    ...Array.from({ length: 145 }, (_, i) => `/lesson/${i + 1 < 10 ? String(i + 1).padStart(2, '0') : String(i + 1)}/study`),
  ]
  assert.equal(routes.length, 151)
  assert.equal(new Set(routes).size, routes.length)
  routes.forEach((path, index) => {
    const route = parseRoute(`#${path}`)
    const navigation = getLessonNavigation(route)
    const previous = route.page === 'lesson' && route.id === '01' ? '/courses?social' : routes[index - 1] ?? '/home'
    const next = route.id === 'tongue-intro' ? null : routes[index + 1] ?? '/lesson/146/study'
    assert.equal(navigation.previous, previous, path)
    assert.equal(navigation.next, next, path)
    const practice = parseRoute(`#${navigation.practice}`)
    assert.equal(practice.id, route.id)
    assert.equal(practice.page, route.page)
    assert.notEqual(practice.view, 'study')
    assert.deepEqual(getLessonNavigation(practice), navigation)
    if (navigation.next && index < routes.length - 1) {
      assert.equal(getLessonNavigation(parseRoute(`#${navigation.next}`)).previous, path)
    }
  })
  for (const view of ['reader', 'words', 'phrases']) {
    assert.equal(getLessonNavigation(parseRoute(`#/lesson/02/${view}/friend`)).next, '/lesson/03/study')
  }
  assert.equal(getLessonNavigation({ page: 'lesson', id: '146' }), null)
  assert.equal(getLessonNavigation({ page: 'lesson', id: '0' }), null)
  assert.equal(getLessonNavigation({ page: 'foundation', id: 'unknown' }), null)
  assert.equal(getLessonNavigation({ page: 'home' }), null)
  assert.equal(getLessonNavigation(parseRoute('#/lesson/01/study'), { continueToSocial: true }).previous, '/foundation/tongue-intro/study')
})

test('marking Tongue Twisters done survives reload and conditionally prompts Social Fluency on Learn', () => {
  const learning = visit({
    ...emptyLearning,
    responses: { 'foundation-orientation': 'I want to speak English' },
    saved: ['keep-me'],
  }, '/foundation/tongue-intro/practice')
  const completed = markTongueTwistersDone(learning)
  assert.equal(completed.last, learning.last)
  assert.equal(completed.lastPractice, learning.lastPractice)
  assert.strictEqual(markTongueTwistersDone(completed), completed)
  const restored = loadLearning({ getItem: () => JSON.stringify(completed) })
  assert.deepEqual(restored.responses, { ...learning.responses, [TONGUE_TWISTERS_DONE_KEY]: '1' })

  assert.equal(resolveLevelZeroLearnPrompt({ routePath: '/courses', learning: restored, language: 'en' }), null)
  assert.equal(resolveLevelZeroLearnPrompt({ routePath: LEVEL_ZERO_COMPLETED_ROUTE, learning, language: 'en' }), null)

  const freshPrompt = resolveLevelZeroLearnPrompt({
    routePath: LEVEL_ZERO_COMPLETED_ROUTE,
    learning: restored,
    language: 'en',
  })
  assert.equal(freshPrompt.status, 'not-started')
  assert.equal(freshPrompt.primaryHref, '#/lesson/01/study')

  const midSocial = { ...restored, positions: { '/lesson/14/study': 120 } }
  const resumePrompt = resolveLevelZeroLearnPrompt({
    routePath: LEVEL_ZERO_COMPLETED_ROUTE,
    learning: midSocial,
    socialStore: { lastLesson: 14, visitedLessons: [1, 14], practicedLessons: [1] },
    language: 'en',
  })
  assert.equal(resumePrompt.status, 'in-progress')
  assert.equal(resumePrompt.primaryHref, '#/lesson/14/study')

  const all145 = Array.from({ length: 145 }, (_, i) => i + 1)
  assert.equal(socialResumeState(restored, { practicedLessons: all145 }).status, 'completed')
  const donePrompt = resolveLevelZeroLearnPrompt({
    routePath: LEVEL_ZERO_COMPLETED_ROUTE,
    learning: restored,
    socialStore: { practicedLessons: all145, visitedLessons: all145, lastLesson: 145 },
    language: 'ja',
  })
  assert.equal(donePrompt.status, 'completed')
  assert.equal(donePrompt.primaryHref, '#/courses?application')
})

test('guest progress survives a storage round trip with the selected phrase and reading position', () => {
  const learning = {
    ...emptyLearning,
    last: '/lesson/02/practice/friend',
    lastPractice: '/lesson/02/practice/friend',
    indices: { friend: 1 },
    positions: { '/lesson/96/study': 780 },
    saved: ['friend-1'],
    mode: 'repeat',
    speed: 0.9,
    soundSpeed: 1,
  }
  assert.deepEqual(loadLearning({ getItem: () => JSON.stringify(learning) }), learning)
  assert.equal(visit(learning, '/home').last, learning.last)
  assert.equal(visit(learning, '/foundation/lr/whole').last, '/foundation/lr/whole')
  assert.equal(visit(learning, '/lesson/02/words/first').lastPractice, '/lesson/02/practice/friend')
})
test('unavailable and corrupt storage cannot prevent starting as a guest', () => {
  assert.deepEqual(
    loadLearning({
      getItem: () => {
        throw new Error('disabled')
      },
    }),
    emptyLearning,
  )
  assert.deepEqual(loadLearning({ getItem: () => '{broken' }), emptyLearning)
  const restored = sanitizeLearning({
    version: 1,
    last: '/lesson/999/study',
    indices: { first: 5, lr: 1 },
    positions: { '/lesson/02/study/first': -2, '/lesson/01/study': 120 },
    saved: ['first-1', 'first-1', 42],
    speed: 20,
  })
  assert.equal(restored.last, null)
  assert.deepEqual(restored.indices, { lr: 1 })
  assert.deepEqual(restored.positions, { '/lesson/01/study': 120 })
  assert.deepEqual(restored.saved, ['first-1'])
  assert.equal(restored.speed, 1)
})
test('old course URLs, Foundation links, and all 145 Social Fluency lesson URLs resolve', () => {
  assert.equal(parseRoute('#course').page, 'courses')
  assert.equal(parseRoute('#/courses?foundation').page, 'courses')
  assert.equal(parseRoute('#/lesson/02/reader').view, 'study')
  assert.equal(parseRoute('#/lesson/01/reader').view, 'study')
  assert.equal(parseRoute('#/lesson/02/practice/friend').scene, 'friend')
  assert.equal(
    parseRoute('#/lesson/02/practice/first?phrase=phrase-coworker').phrase,
    'phrase-coworker',
  )
  assert.equal(parseRoute('#/foundation/lr/chunks').view, 'practice')
  assert.deepEqual(parseRoute('#/foundation/hear/study'), parseRoute('#/foundation/letters/study'))
  assert.deepEqual(parseRoute('#/foundation/hear/practice'), parseRoute('#/foundation/letters/practice'))
  assert.equal(parseRoute('#/lesson/146/study').page, 'vocabulary')
  assert.equal(parseRoute('#/lesson/98/study').page, 'lesson')
  assert.equal(parseRoute('#/lesson/02/practice?line=ch02-line3').line, 'ch02-line3')
  assert.equal(parseRoute('#/lesson/45/study?line=l45-vc-1').line, 'l45-vc-1')
  assert.equal(
    visit(emptyLearning, '/lesson/02/practice?line=ch02-v1').lastPractice,
    '/lesson/02/practice?line=ch02-v1',
  )
  assert.equal(parseRoute('#/%invalid').page, 'home')
  for (let number = 1; number <= 145; number++) {
    const id = number < 10 ? String(number).padStart(2, '0') : String(number)
    assert.equal(parseRoute(`#/lesson/${id}/study`).page, 'lesson')
  }
})
test('saving and unsaving phrases is reversible and never duplicates a saved item', () => {
  assert.deepEqual(toggleSaved(['first-0'], 'first-1'), ['first-0', 'first-1'])
  assert.deepEqual(toggleSaved(['first-0', 'first-1'], 'first-0'), ['first-1'])
})
test('new chapter phrase selection and saved text survive reload without accepting arbitrary stored objects', () => {
  const stored = {
    ...emptyLearning,
    indices: { 'chapter-94': 8 },
    responses: { 'ch94-b15-0': 'I’m running ten minutes late.', invalid: 'discard' },
    saved: ['ch94-line13'],
    savedDetails: {
      'ch94-line13': {
        id: 'wrong',
        en: 'Traffic’s barely moving.',
        ja: '車がほとんど進みません。',
        chapter: '94',
        extra: 'discard',
      },
    },
  }
  const restored = sanitizeLearning(stored)
  assert.deepEqual(restored.indices, { 'chapter-94': 8 })
  assert.deepEqual(restored.responses, { 'ch94-b15-0': 'I’m running ten minutes late.' })
  assert.deepEqual(restored.savedDetails['ch94-line13'], {
    id: 'ch94-line13',
    en: 'Traffic’s barely moving.',
    ja: '車がほとんど進みません。',
    chapter: '94',
  })
  assert.deepEqual(sanitizeLearning({ ...stored, saved: [] }).savedDetails, {})
})
test('the web course includes every original chapter, study and practice, without local editorial paths', () => {
  const directory = new URL('../course/chapters/', import.meta.url)
  const catalog = JSON.parse(
    readFileSync(new URL('../course/catalog.json', import.meta.url), 'utf8'),
  )
  assert.equal(catalog.length, 96)
  assert.equal(readdirSync(directory).filter((file) => file.endsWith('.md')).length, 96)
  catalog.forEach((chapter, index) => {
    assert.equal(chapter.id, String(index + 1).padStart(2, '0'))
    const text = readFileSync(new URL(chapter.filename, directory), 'utf8')
    assert.match(text, /^## Study/m, chapter.filename)
    assert.match(text, /^## Practice/m, chapter.filename)
    assert.doesNotMatch(text, /\/Users\//, chapter.filename)
  })
})


test('Home is restored while lesson, Learn and Progress routes keep working', () => {
  for (const hash of ['#/home', '#/home/', '#', '#/'])
    assert.equal(parseRoute(hash).page, 'home')
  assert.equal(parseRoute('#/home').path, '/home')
  assert.equal(parseRoute('#/courses?orientation').page, 'home')
  assert.equal(parseRoute('#/courses?foundation').page, 'courses')
  assert.equal(parseRoute('#/courses?social').page, 'courses')
  assert.equal(parseRoute('#/courses?application').page, 'courses')
  assert.equal(parseRoute('#/progress').page, 'progress')
  const continued = visit(emptyLearning, '/foundation/how-it-works/practice')
  assert.equal(continued.last, '/foundation/how-it-works/practice')
  assert.equal(visit(continued, '/home').last, continued.last)
})

test('Home gives first-time guidance, Learn owns the three courses, and Account is a mobile tab', () => {
  const shell = readFileSync(new URL('./ArticoWeb.jsx', import.meta.url), 'utf8')
  const home = readFileSync(new URL('./Home.jsx', import.meta.url), 'utf8')
  const progress = readFileSync(new URL('./Progress.jsx', import.meta.url), 'utf8')
  const landing = readFileSync(new URL('./Landing.jsx', import.meta.url), 'utf8')
  assert.match(shell, /id: 'home', label: 'Home'/)
  assert.match(shell, /id: 'courses', label: 'Learn'/)
  assert.doesNotMatch(shell, /id: 'progress', label: 'Progress'/)
  assert.match(shell, /id: 'account', label: 'Account'/)
  assert.equal(parseRoute('#/account').page, 'account')
  assert.equal(parseRoute('#/progress?review').path, '/progress?review')
  assert.match(shell, /route.page === 'application'/)
  assert.match(shell, /<Application route=\{route\}/)
  assert.match(shell, /href="#\/home" aria-label=\{t\("Home"\)\}/)
  assert.match(progress, /aw-progress-resume/)
  assert.match(landing, /al-footer-logo artico-wordmark" href="#\/landing"/)
  const courses = readFileSync(new URL('./CourseDirectory.jsx', import.meta.url), 'utf8')
  assert.equal((courses.match(/id:'(?:foundation|social|application)'/g) ?? []).length, 3)
  assert.doesNotMatch(courses, /orientation/)
  assert.match(home, /#\/foundation\/orientation\/study/)
  for(const href of ['#/courses?foundation', '#/courses?social', '#/courses?application'])
    assert.ok(courses.includes("href:'" + href + "'"), href)
  assert.doesNotMatch(home, /Unlock|lock-icon|disabled button/i)
})

test('Learn keeps Foundations and 145-lesson Social Fluency and links to the Application directory', () => {
  const library = readFileSync(new URL('./Library.jsx', import.meta.url), 'utf8')
  const v5Catalog = JSON.parse(readFileSync(new URL('./social-fluency/catalog.json', import.meta.url), 'utf8'))
  assert.equal(v5Catalog.totalLessons, 145)
  assert.equal(v5Catalog.units.length, 5)
  assert.match(library, /learningStages\.find\(stage => stage\.id === 'foundation'\)/)
  assert.doesNotMatch(library, /rl-course-switch|rl-vertical-stage-button/)
  assert.match(library, /href=\{'#\/foundation\/' \+ id \+ '\/study'\}/)
  assert.match(library, /href=\{'#\/lesson\/' \+ lesson\.id \+ '\/study'\}/)
  assert.doesNotMatch(library, /Apex Communicator|Unlock|Coming later/)
})

test('Application tracks use valid routes; Jobs has its own full course', () => {
  const ids = ['tests','business','interviews','academic','presentations','reading','writing','ideas']
  assert.deepEqual(applicationTracks.map(track=>track.id), ids)
  assert.deepEqual(parseRoute('#/application'), { path:'/courses?application', page:'courses' })
  assert.deepEqual(parseRoute('#/application/'), parseRoute('#/courses?application'))
  assert.equal(parseRoute('#/other-half/04').chapter, '04')
  assert.equal(parseRoute('#/other-half/04').page, 'other-half')
  assert.equal(parseRoute('#/application/other-half/04').chapter, '04')
  assert.equal(parseRoute('#/application/other-half/10').page, 'other-half')
  assert.equal(parseRoute('#/application/other-half/14').path, '/courses?social')
  assert.equal(parseRoute('#/application/unknown').path, '/courses?application')
  for(const track of applicationTracks) {
    assert.equal(parseRoute('#/application/'+track.id).id, track.id)
    assert.ok(track.icon && track.en && track.ja && track.enSummary && track.jaSummary)
    assert.equal(track.tasks.length, ['interviews','presentations','academic','business','writing','reading','ideas'].includes(track.id) ? 0 : 2)
    track.tasks.forEach((task,i) => {
      assert.ok(['speaking','reading','writing'].includes(task.kind))
      for(const key of ['en','ja','promptEn','promptJa','example']) assert.ok(task[key])
      assert.equal(task.checkpointsEn.length,3)
      assert.equal(task.checkpointsJa.length,3)
      const responseKey=applicationResponseKey(track.id,i)
      const saved=sanitizeLearning({...emptyLearning,responses:{[responseKey]:'Original practice notes'}})
      assert.equal(saved.responses[responseKey], 'Original practice notes')
    })
  }
  assert.equal(applicationTracks.reduce((count,track)=>count+track.tasks.length,0),2)
  assert.equal(applicationTracks.find(track=>track.id==='presentations').tasks.length,0)
  const app=readFileSync(new URL('./Application.jsx', import.meta.url),'utf8')
  assert.match(app, /route\.id === 'presentations'.*PresentationCourse/)
  const jobs=readFileSync(new URL('./Application.jsx', import.meta.url),'utf8')
  assert.match(jobs, /route\.id === 'interviews'.*InterviewsCourse/)
})

test('Application exercises use learner notes, not fake scores or unlocks',()=>{
  const ui=readFileSync(new URL('./Application.jsx', import.meta.url),'utf8')
  const css=readFileSync(new URL('./application.css', import.meta.url),'utf8')
  assert.match(ui, /applicationResponseKey\(track\.id, selected\)/)
  assert.match(ui, /maxLength=\{1900\}/)
  assert.match(ui, /onChange=\{e=>changes\(e\.target\.value\)\}/)
  assert.match(ui, /aria-pressed=\{selected===i\}/)
  assert.match(css, /\.ap-draft:focus-visible/)
  assert.doesNotMatch(ui, /locked|unlock|CEFR score|AI score/i)
})

test('The Other Half of English integrates Conversation Principles in Social Fluency', () => {
  assert.equal(applicationTracks.some(track=>track.id==='smalltalk'), false)
  assert.equal(applicationTracks.some(track=>track.id==='other-half'), false)
  assert.deepEqual(parseRoute('#/other-half'), { path:'/other-half', page:'other-half' })
  assert.deepEqual(parseRoute('#/principles'), { path:'/other-half?view=habits', page:'other-half', section:'habits' })
  assert.deepEqual(parseRoute('#/application/smalltalk'), { path:'/other-half?view=habits', page:'other-half', section:'habits' })
  assert.deepEqual(parseRoute('#/application/smalltalk/04/study'), { path:'/other-half?view=habits', page:'other-half', section:'habits' })
  const ui=readFileSync(new URL('./ConversationPrinciples.jsx', import.meta.url),'utf8')
  const otherHalf=readFileSync(new URL('./OtherHalfCourse.jsx', import.meta.url),'utf8')
  const learn=readFileSync(new URL('./Library.jsx', import.meta.url),'utf8')
  assert.match(ui, /export const CONVERSATION_PRINCIPLES/)
  assert.match(ui, /export function PrincipleIllustration/)
  assert.match(otherHalf, /CONVERSATION_PRINCIPLES/)
  assert.match(learn, /href="#\/other-half"/)
  const notes={'application-smalltalk-note-01':'An opener for class','application-smalltalk-reflection-01':'Fact: person said goodbye','application-smalltalk-done-01':'1'}
  assert.deepEqual(sanitizeLearning({...emptyLearning,responses:notes}).responses,notes)
  const legacy={ [applicationResponseKey('smalltalk',0)]:'Old notes' }
  assert.deepEqual(sanitizeLearning({...emptyLearning,responses:legacy}).responses,legacy)
})
test('Academic and Ideas remain in Application; Humor is moved to Social Fluency', () => {
  assert.ok(applicationTracks.some(track=>track.id==='academic'))
  assert.equal(applicationTracks.some(track=>track.id==='humor'), false)
  const ideas=applicationTracks.find(track=>track.id==='ideas')
  assert.equal(ideas.tasks.length,0)
  assert.equal(applicationTracks.find(track=>track.id==='reading').tasks.length,0)
  assert.equal(parseRoute('#/application/reading/short/study?text=red-umbrella').id,'reading')
  assert.equal(parseRoute('#/application/ideas/home/study').id,'ideas')
  assert.match(ideas.enSummary,/explaining your thinking aloud/)
  assert.equal(parseRoute('#/application/humor').path,'/lesson/133/study')
  assert.equal(sanitizeLearning({...emptyLearning,responses:{'application-humor-0':'My previous answer'}}).responses['application-humor-0'],'My previous answer')
})

async function learningRenderer(t) {
  const { createServer } = await import('vite')
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  t.after(() => vite.close())
  return {
    load: name => vite.ssrLoadModule('/src/web/' + name + '.jsx'),
    render: (Component, props, child) => renderToStaticMarkup(createElement(Component, props, child)),
    createElement,
  }
}

test('Preferences reflect all five languages and the top toggle remembers the support language', async t => {
  const { load, render, createElement } = await learningRenderer(t)
  const { LanguageProvider, LanguageSelector } = await load('Language')
  const previous = globalThis.window
  const saved = new Map()
  globalThis.window = { localStorage: { getItem: key => saved.get(key) ?? null } }
  t.after(() => {
    if (previous === undefined) delete globalThis.window
    else globalThis.window = previous
  })
  const selector = profile => render(LanguageProvider, null, createElement(LanguageSelector, { profile }))
  for (const active of ['en', 'ja', 'ne', 'zh', 'ko']) {
    const support = active === 'en' ? 'ne' : active
    saved.set(LANGUAGE_KEY, active)
    saved.set(SUPPORT_LANGUAGE_KEY, support)
    const choices = [...selector(true).matchAll(/<label lang="(\w+)"><input type="radio" name="language"([^>]*)>/g)]
    assert.deepEqual(choices.map(([, lang]) => lang).sort(), ['en', 'ja', 'ko', 'ne', 'zh'])
    assert.deepEqual(choices.filter(([, , attrs]) => attrs.includes('checked')).map(([, lang]) => lang), [active])
    const toggle = selector(false)
    assert.match(toggle, /role="group" aria-label="[^"]+"/)
    const buttons = [...toggle.matchAll(/<button\b[^>]*lang="(\w+)"[^>]*aria-pressed="(\w+)"/g)]
    assert.deepEqual(buttons.map(([, lang, pressed]) => [lang, pressed]), [
      ['en', String(active === 'en')], [support, String(active !== 'en')],
    ])
  }
})

test('Account keeps language, voice and appearance together and handles malformed or unavailable storage', async t => {
  const { load, render, createElement } = await learningRenderer(t)
  const { default: ProfileDialog, usePreferences } = await load('ProfileDialog')
  const previous = globalThis.window
  t.after(() => {
    if (previous === undefined) delete globalThis.window
    else globalThis.window = previous
  })
  let settings
  function Account() {
    settings = usePreferences()
    return createElement(ProfileDialog, { preferences: settings, storageAvailable: true, savedCount: 7 })
  }
  const stored = { theme: 'sage', reduceMotion: true, name: '  Test Learner  ', voiceGender: 'male' }
  globalThis.window = { localStorage: { getItem: () => JSON.stringify(stored) } }
  const account = render(Account)
  assert.match(account, /<h2>Test Learner<\/h2>/)
  assert.doesNotMatch(account, /ap-progress-storage|Progress saved in this browser|Storage is unavailable/)
  assert.equal(settings.initials, 'TL')
  assert.equal(settings.avatar, '')
  assert.equal(settings.handle, '')
  assert.equal(settings.theme, 'sage')
  assert.equal(settings.reduceMotion, true)
  assert.equal(settings.voiceGender, 'male')
  assert.doesNotMatch(account, /href="#\/(progress|saved|foundation\/orientation\/study)"/)
  assert.match(account, /href="#\/connect"/)
  assert.match(account, /Discussion with other learners/)
  assert.match(account, /Study voice/)
  assert.match(account, /Explanation language/)
  assert.equal((account.match(/name="voiceGender"/g) ?? []).length, 2)
  assert.equal((account.match(/name="language"/g) ?? []).length, 5)
  assert.equal((account.match(/name="theme"/g) ?? []).length, 6)
  for (const id of ['paper', 'mist', 'sage', 'ink', 'sand', 'lilac']) {
    globalThis.window = { localStorage: { getItem: () => JSON.stringify({ theme:id }) } }
    assert.match(render(Account), new RegExp('data-swatch="' + id + '"><input[^>]* checked=""'))
    assert.equal(settings.theme, id)
  }
  assert.doesNotMatch(account, /study-voice-note|Conversation voices stay the same/)
  globalThis.window = { localStorage: { getItem: () => JSON.stringify({ name: 'x'.repeat(31) + '😀' }) } }
  render(Account)
  assert.equal(settings.name, 'x'.repeat(31))
  assert.match(render(ProfileDialog, { preferences: settings, storageAvailable: false }), /Storage is unavailable/)
  globalThis.window = { localStorage: { getItem: () => JSON.stringify({ name: 'Kavi', avatar: 'maya', handle: '@KAVI_24', learningRole: 'explorer' }) } }
  const withIdentity = render(Account)
  assert.equal(settings.avatar, 'maya')
  assert.equal(settings.handle, 'kavi_24')
  assert.match(withIdentity, /ar-person-avatar-maya/)
  assert.match(withIdentity, /@kavi_24/)
  assert.match(withIdentity, /初めての場所でも話す/)
  for (const getItem of [
    () => '{',
    () => '{"theme":"constructor","name":[],"avatar":"constructor","handle":"@sub.domain","reduceMotion":"false"}',
    () => { throw new Error('Storage is disabled') },
  ]) {
    globalThis.window = { localStorage: { getItem } }
    assert.match(render(Account), /<h2>Guest<\/h2>/)
    assert.equal(settings.theme, 'paper')
    assert.equal(settings.avatar, '')
    assert.equal(settings.handle, '')
    assert.equal(settings.voiceGender, 'female')
    assert.equal(settings.reduceMotion, false)
  }
})

test('profile avatars are preset IDs and local handles are optional and normalizable', () => {
  assert.equal(new Set(avatarOptions.map(([id]) => id)).size, avatarOptions.length)
  assert.equal(normalizeAvatar('alex'), 'alex')
  assert.equal(normalizeAvatar('https://example.com/avatar.png'), '')
  assert.equal(normalizeHandle('  @Kavi_24  '), 'kavi_24')
  assert.equal(normalizeHandle('  '), '')
  assert.equal(normalizeHandle('username123456789012'), 'username123456789012')
  for (const candidate of ['ka', '@', 'kavi 24', 'kavi.example', 'नेपाल', 'a'.repeat(21), ['kavi']]) {
    assert.equal(normalizeHandle(candidate), null)
  }
})

test('conditional account portrait prioritizes custom photo, preset avatar, Google photo, learning role, initials, and icon fallback', () => {
  const google = 'https://lh3.googleusercontent.com/a/test-photo=s96-c'
  const custom = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/'

  // Pure guest -> default icon
  assert.equal(resolveAccountPortrait({}).kind, 'icon')

  // Google sign-in without avatar override -> Google photo
  const fromGoogle = resolveAccountPortrait({ googlePhoto: google, accountName: 'Kavisony' })
  assert.equal(fromGoogle.kind, 'photo')
  assert.equal(fromGoogle.source, 'google')
  assert.equal(fromGoogle.photoUrl, google)

  // Explicit preset avatar overrides Google photo
  const fromPreset = resolveAccountPortrait({ avatar: 'maya', googlePhoto: google, learningRole: 'explorer' })
  assert.equal(fromPreset.kind, 'avatar')
  assert.equal(fromPreset.source, 'preset')
  assert.equal(fromPreset.avatar, 'maya')

  // Custom uploaded photo overrides Google photo when no preset selected
  const fromCustom = resolveAccountPortrait({ customPhoto: custom, googlePhoto: google })
  assert.equal(fromCustom.kind, 'photo')
  assert.equal(fromCustom.source, 'custom')
  assert.equal(fromCustom.photoUrl, custom)

  // Learning role portrait used when no Google photo or override
  const fromRole = resolveAccountPortrait({ learningRole: 'explorer' })
  assert.equal(fromRole.kind, 'avatar')
  assert.equal(fromRole.source, 'role')
  assert.equal(fromRole.avatar, 'alex')

  // Security guards reject unsafe photo URLs and SVG data URIs
  assert.equal(normalizeExternalPhotoUrl('http://insecure.example/a.jpg'), '')
  assert.equal(normalizeExternalPhotoUrl('javascript:alert(1)'), '')
  assert.equal(normalizeCustomPhoto('data:image/svg+xml;base64,PHN2Zz4='), '')
  assert.equal(normalizeCustomPhoto(custom), custom)
})

test('account learning profiles reuse Orientation goals, preserve avatar overrides, and accept an existing Orientation result', () => {
  assert.deepEqual(learningProfiles.map(profile => profile.id), Object.keys(orientationRoles))
  for (const { id, weights } of orientationChoices.goal) {
    const role = suggestedLearningRole(JSON.stringify({ v: 1, goal: id }))
    assert.equal(role, Object.keys(weights)[0])
    assert.ok(avatarOptions.some(([avatar]) => avatar && avatar === effectiveProfileAvatar('', role)))
    assert.equal(effectiveProfileAvatar('dan', role), 'dan')
  }
  const answers = { v: 1, context: ['ideas'], goal: 'exchange', voice: 'curious', friction: 'words', roleOverride: 'storyteller' }
  assert.equal(suggestedLearningRole(JSON.stringify(answers)), 'storyteller')
  assert.equal(suggestedLearningRole('not-json'), '')
  assert.equal(effectiveProfileAvatar('', 'constructor'), '')
})

test('Language choices update the active language and retain a visible keyboard focus', () => {
  const language = readFileSync(new URL('./Language.jsx', import.meta.url), 'utf8')
  const selectorStyle = readFileSync(new URL('./language.css', import.meta.url), 'utf8')
  assert.match(language, /setLanguage\('en'\)/)
  assert.match(language, /setLanguage\(supportOption\.id\)/)
  assert.match(language, /setSupportLanguage\(item\.id\)/)
  assert.match(selectorStyle, /\.aw-language-option\[aria-pressed="true"\]/)
  assert.match(selectorStyle, /\.aw-language-toggle\[data-active-side="support"\] \.aw-language-thumb\s*\{\s*transform:\s*translateX\(100%\)/)
  assert.match(selectorStyle, /\.aw-language-option:focus-visible/)
})

test('Home, Learn and English Tests share theme colors, rounded choices and keyboard focus', () => {
  const shell = readFileSync(new URL('./english-shell.css', import.meta.url), 'utf8')
  const path = readFileSync(new URL('./library-readable.css', import.meta.url), 'utf8')
  const home = readFileSync(new URL('./home.css', import.meta.url), 'utf8')
  const exams = readFileSync(new URL('./exam-directory.css', import.meta.url), 'utf8')
  assert.match(shell, /--path-radius:\s*\d+px/)
  assert.match(shell, /\.aw-language-thumb\s*\{[^}]*background:\s*var\(--brand\)/)
  assert.match(shell, /\[data-motion=reduced\][^{]*\{[^}]*transition-duration:\s*0s/)
  assert.doesNotMatch(path, /\.rl-course-switch|\.rl-vertical-stage-button/)
  assert.match(path, /\.rl-unit-bar/)
  const current = path.match(/\.rl-vertical-lesson\.is-current\s*\{([^}]+)\}/)?.[1]
  assert.match(current, /color:\s*var\(--brand\)/)
  assert.match(current, /background:\s*var\(--surface-strong\)/)
  assert.match(path, /\.rl-unit-trigger:focus-visible/)
  assert.match(home, /\.ah-option:focus-visible\s*\{[^}]*outline:[^;]*var\(--brand\)/)
  assert.match(exams, /\.exam-option[^{]*:focus-visible/)
  for (const css of [home, exams]) {
    assert.match(css, /border-radius:[^;]*var\(--path-radius\)/)
    const columns = css.match(/grid-template-columns:\s*repeat\((\d+),\s*minmax\(0,\s*1fr\)\)/)
    assert.equal(Number(columns?.[1]), css === home ? 3 : 2)
    assert.match(css, /@media\s*\(max-width:[^)]+\)[\s\S]*?grid-template-columns:\s*1fr;/)
  }
})

test('Application tasks, writing prompts and vocabulary retain their selected states', () => {
  const application = readFileSync(new URL('./application.css', import.meta.url), 'utf8')
  const writing = readFileSync(new URL('./writing/writing.css', import.meta.url), 'utf8')
  const vocab = readFileSync(new URL('./vocabulary.css', import.meta.url), 'utf8')
  assert.match(application, /\.ap-exercise-tabs button\.is-selected/)
  assert.match(writing, /\.wr2-prompt-item\.is-selected/)
  assert.match(vocab, /background: #285bcc/)
  for (const source of [application,writing,vocab]) {
    assert.doesNotMatch(source, /#(?:355d46|426d50|588157|83a78d|9cbc9f|aac8ad|dce5dc|edf4eb)\b/i)
  }
})

test('Home keeps the main heading and cards without redundant introductory copy', () => {
  const home = readFileSync(new URL('./Home.jsx', import.meta.url), 'utf8')
  assert.match(home, /Pick your starting point\./)
  assert.doesNotMatch(home, /ARTICO · YOUR STARTING POINT/)
  assert.doesNotMatch(home, /Choose the path that fits you today\./)
  assert.doesNotMatch(home, /今の自分に合うところから始めましょう。/)
  assert.match(home, /className="ah-rows"/)
  assert.doesNotMatch(home, /className="ah-options"/)
})

test('Learn uses the Level Zero name and keeps all foundation routes', () => {
  const home = readFileSync(new URL('./CourseDirectory.jsx', import.meta.url), 'utf8')
  const progress = readFileSync(new URL('./Progress.jsx', import.meta.url), 'utf8')
  const locale = readFileSync(new URL('./locales/ja.js', import.meta.url), 'utf8')
  assert.match(home, /label:'Level Zero'/)
  assert.match(home, /ja:'レベルゼロ'/)
  assert.match(home, /href:'#\/courses\?foundation'/)
  assert.doesNotMatch(home, /label:'Foundations'/)
  assert.equal(learningStages[1].id, 'foundation')
  assert.equal(learningStages[1].title, 'Level Zero')
  assert.equal(learningStages[1].ja, 'レベルゼロ')
  assert.equal(getLearningStage('/foundation/letters/study')?.title, 'Level Zero')
  assert.equal(parseRoute('#/foundation/letters/study').page, 'foundation')
  assert.equal(parseRoute('#/courses?foundation').page, 'courses')
  assert.match(locale, /"Level Zero": "レベルゼロ"/)
  // Progress no longer lists every opened Foundation or chapter.
  assert.match(progress, /<PlanEditor/)
  assert.match(progress, /<Reflection/)
  assert.match(progress, /<Recall/)
  assert.match(progress, /<Week/)
  assert.doesNotMatch(progress, /Chapters you have opened/)
})

test('Home and Learn keep distinct illustrations for the guide, courses and exams', async t => {
  const { load, render } = await learningRenderer(t)
  const { default: Home } = await load('Home')
  const { Courses } = await load('Library')
  const { default: Exams } = await load('EnglishTestsDirectory')
  const { default: ApplicationDirectory } = await load('ApplicationDirectory')
  const home = render(Home)
  const directory = render(Courses, { route: parseRoute('#/courses'), learning: emptyLearning })
  const application = render(Courses, { route: parseRoute('#/courses?application'), learning: emptyLearning })
  const exams = render(Exams)
  const locked = render(ApplicationDirectory, { embedded: true, locked: true })
  const lockedExams = render(Exams, { locked: true })
  assert.equal((locked.match(/class="ag-cover(?:\s|")/g) ?? []).length, applicationTracks.length)
  assert.match(locked, /href="#\/application\/tests"/)
  assert.doesNotMatch(locked, /href="#\/application\/(?!tests")/)
  assert.match(locked, /Coming soon/)
  assert.doesNotMatch(locked, /These courses are available on the web/)
  assert.match(lockedExams, /<h2 lang="en">IELTS<\/h2>/)
  assert.match(lockedExams, /<h2 lang="en">TOEIC Listening &amp; Reading<\/h2>/)
  assert.match(lockedExams, /Coming soon/)
  assert.doesNotMatch(lockedExams, /<a\b/)
  assert.equal((application.match(/class="ag-cover(?:\s|")/g) ?? []).length, applicationTracks.length)
  assert.match(application, /href="#\/application\/tests"/)
  assert.doesNotMatch(application, /href="#\/application\/(?!tests")/)
  assert.match(application, /Coming soon/)
  assert.equal((application.match(/<h3\b/g) ?? []).length, applicationTracks.length)

  // Before hydration every animated picture must already have a complete still.
  for (const [markup, count] of [[home, 1], [directory, 3], [application, applicationTracks.length], [exams, 2]]) {
    assert.equal((markup.match(/data-art-motion="paused"/g) ?? []).length, count)
  }

  // Compare the artwork inside each usable link. Ignore the small arrow glyph.
  function extractSvg(body, label) {
    assert.ok(body.replace(/<[^>]+>/g, '').trim(), label + ' needs a text label')
    const svg = body.match(/<svg\b[^>]*focusable="false"[^>]*>[\s\S]*?<\/svg>/)?.[0]
    assert.ok(svg, label + ' needs a decorative illustration')
    assert.match(svg, /aria-hidden="true"/)
    assert.match(svg, /<path\b/)
    // React gives each globe its own clip ID. Verify its reference before
    // comparing the shape across the two different render trees.
    const clipId = svg.match(/<clipPath id="([^"]+)"/)?.[1]
    if (clipId) {
      assert.ok(svg.includes('clip-path="url(#' + clipId + ')"'))
      return svg.replaceAll(clipId, 'globe-clip')
    }
    return svg
  }

  function illustration(markup, href) {
    const matches = [...markup.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
      .filter(([, url]) => url === href)
    assert.equal(matches.length, 1, href)
    return extractSvg(matches[0][2], href)
  }

  function courseCardIllustration(markup, trackId) {
    const match = markup.match(new RegExp(`data-course="${trackId}"[^>]*>([\\s\\S]*?)<\\/li>`))
    assert.ok(match, 'application card ' + trackId)
    return extractSvg(match[1], trackId)
  }

  const paths = ['#/courses?foundation', '#/courses?social', '#/courses?application']
  assert.doesNotMatch(application, /href="#\/courses\?(?:foundation|social|application)"/)
  const artwork = [
    illustration(home, '#/foundation/orientation/study'),
    ...paths.map(href => illustration(directory, href)),
    ...applicationTracks.map(track =>
      track.id === 'tests'
        ? illustration(application, '#/application/' + track.id)
        : courseCardIllustration(application, track.id)
    ),
    illustration(exams, '#/application/tests/ielts/home/study'),
    illustration(exams, '#/application/tests/toeic/home'),
  ]
  assert.equal(new Set(artwork).size, artwork.length)
  assert.match(directory, /<h2 lang="ja">レベルゼロ<\/h2>/)
  assert.match(directory, /<h2 lang="ja">日常会話<\/h2>/)
  assert.match(exams, /<h2 lang="en">IELTS<\/h2>/)
  assert.match(exams, /<h2 lang="en">TOEIC Listening &amp; Reading<\/h2>/)
})

test('All Social Fluency display names are concise and localized, including zero-padded chapter IDs', () => {
  const scripts = { en: /[a-zA-Z]/, ja: /[ぁ-んァ-ヶ一-龯]/, ne: /[ऀ-ॿ]/, zh: /[一-龯]/, ko: /[가-힣]/ }
  const catalog = JSON.parse(readFileSync(new URL('./social-fluency/catalog.json', import.meta.url)))
  const lessons = catalog.units.flatMap(unit => unit.subunits.flatMap(group => group.lessons))
  assert.equal(lessons.length, 145)
  assert.equal(Object.keys(chapterLabels).length, lessons.length)
  for (const { id: lang } of languages) {
    const unique = new Set()
    for (const lesson of lessons) {
      const id = String(lesson.lessonNumber).padStart(2, '0')
      const label = chapterLabels[lesson.lessonNumber][lang]
      assert.match(label, scripts[lang], lang + ' chapter ' + id)
      assert.equal(socialChapterTitle(id, lang), label)
      assert.notEqual(label, lesson.localizedTitle[lang])
      assert.ok(label.length <= 24 && label === label.trim() && !label.includes('…'), label)
      unique.add(label)
    }
    assert.equal(unique.size, lessons.length, 'Repeated chapter name in ' + lang)
    for (const unit of catalog.units) {
      assert.match(unitLabels[unit.roman][lang], scripts[lang])
      assert.equal(socialUnitTitle(unit.roman, lang), unitLabels[unit.roman][lang])
      for (const group of unit.subunits) {
        assert.match(topicLabels[unit.roman + '.' + group.letter][lang], scripts[lang])
      }
    }
  }
})

test('Social Fluency puts Vocabulary beside search and shows short, numbered chapters without a topic level', async () => {
  const { createServer } = await import('vite')
  const { createElement } = await import('react')
  const { renderToStaticMarkup } = await import('react-dom/server')
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  try {
    const { Courses } = await vite.ssrLoadModule('/src/web/Library.jsx')
    const { socialUnits } = await vite.ssrLoadModule('/src/web/social-fluency/catalog.js')
    const render = (last, path = '/courses?social') =>
      renderToStaticMarkup(createElement(Courses, { learning: { ...emptyLearning, last }, route: { path } }))
    const all = []
    for (const unit of socialUnits) {
      const lessons = unit.subunits.flatMap(group => group.lessons)
      for (const last of [lessons[0], lessons.at(-1)]) {
        const html = render(`/lesson/${last.lessonNumber}/practice`)
        const links = Array.from(html.matchAll(/href="#\/lesson\/(\d+)\/study"/g), match => match[1])
        assert.deepEqual(links, ['146', ...lessons.map(lesson => lesson.id)])
        assert.match(html, /class="rl-social-find".*?type="search".*?href="#\/lesson\/146\/study".*?<\/a><\/div>/)
        const lang = html.match(/<h1 lang="(\w+)">/)[1]
        assert.ok(html.includes('>' + renderToStaticMarkup(unitLabels[unit.roman][lang]) + '</strong>'))
        const displayed = Array.from(html.matchAll(/class="rl-vertical-lesson-title">([^<]+)</g), match => match[1])
        assert.deepEqual(displayed, lessons.map(lesson => renderToStaticMarkup(chapterLabels[lesson.lessonNumber][lang])))
        assert.doesNotMatch(html, /<a class="rl-vertical-lesson[^>]+ title=/)
        assert.match(html, new RegExp(`href="#/lesson/${last.id}/study" aria-current="location"`))
        assert.equal(html.match(/aria-current="location"/g)?.length, 1)
        assert.match(html, /type="search"/)
        assert.match(html, /<h1 lang="\w+">Social Fluency<\/h1>/)
        assert.doesNotMatch(html, /href="#\/courses\?(?:foundation|social|application)"|href="#\/foundation\//)
        assert.doesNotMatch(html, /rl-tree-node|rl-topic-/)
        assert.equal(html.match(/aria-haspopup="listbox"/g)?.length, 1)
        assert.match(html, /aria-expanded="false"/)
        assert.match(html, /href="#\/other-half"/)
      }
      all.push(...lessons.map(lesson => lesson.lessonNumber))
    }
    assert.deepEqual(all, Array.from({ length: 145 }, (_, i) => i + 1))
    const foundation = render('/lesson/06/study', '/courses?foundation')
    assert.equal(foundation.match(/href="#\/foundation\//g)?.length, 4)
    assert.match(foundation, /<h1 lang="\w+">Level Zero<\/h1>/)
    assert.doesNotMatch(foundation, /type="search"|href="#\/lesson\/|href="#\/application\/|href="#\/courses\?/)
    assert.match(render(null, '/courses?social'), /href="#\/lesson\/01\/study"/)
  } finally {
    await vite.close()
  }
})

test('Social Fluency 145-lesson numbering links cleanly into Chapter 146 Vocabulary and preserves local progress', () => {
  const expectedSource = ['33', null, '34', '35', '96']
  const publicIds = ['33','34','35','36','97']
  assert.deepEqual(publicIds.map(sourceChapterId), expectedSource)
  assert.deepEqual(['33','34','35','96'].map(publicChapterId),['33','35','36','97'])
  assert.equal(parseRoute('#/lesson/34/study').page,'lesson')
  assert.equal(parseRoute('#/lesson/98/study').page,'lesson')
  assert.equal(parseRoute('#/lesson/145/study').page,'lesson')
  assert.equal(parseRoute('#/lesson/146/study').page,'vocabulary')
  assert.equal(getLessonNavigation({page:'lesson',id:'34'}).next,'/lesson/35/study')
  assert.equal(getLessonNavigation({page:'lesson',id:'145'}).next,'/lesson/146/study')
  assert.equal(migrateLegacyLessonPath('/lesson/33/study'),'/lesson/33/study')
  assert.equal(migrateLegacyLessonPath('/lesson/34/study'),'/lesson/35/study')
  assert.equal(migrateLegacyLessonPath('/lesson/96/practice'),'/lesson/97/practice')
  assert.equal(migrateLegacyLessonPath('/foundation/letters/study'),'/foundation/letters/study')
  const storage = new Map([['artico.web.learning.v1',JSON.stringify({
    ...emptyLearning,last:'/lesson/36/study',lastPractice:'/lesson/34/practice',
    positions:{'/lesson/35/study':142},responses:{'application-humor-0':'My funny reply'},
    saved:['ch34-line4'],
  })]])
  const store = {
    getItem:key=>storage.get(key)??null,
    setItem:(key,value)=>storage.set(key,value),
  }
  const result = loadLearning(store)
  assert.equal(result.last,'/lesson/37/study')
  assert.equal(result.lastPractice,'/lesson/35/practice')
  assert.equal(result.positions['/lesson/36/study'],142)
  assert.equal(result.responses['application-humor-0'],'My funny reply')
  assert.deepEqual(result.saved,['ch34-line4'])
  assert.equal(storage.get('artico.web.chapter34-inserted.v1'),'1')
  assert.deepEqual(loadLearning(store),result)
  const fresh = new Map()
  const newStorage = {
    getItem:key=>fresh.get(key)??null,
    setItem:(key,value)=>fresh.set(key,value),
  }
  assert.equal(loadLearning(newStorage).last,null)
  assert.equal(fresh.get('artico.web.chapter34-inserted.v1'),'1')
  fresh.set('artico.web.learning.v1',JSON.stringify({...emptyLearning,last:'/lesson/34/study'}))
  assert.equal(loadLearning(newStorage).last,'/lesson/34/study')
})

test('Social Fluency routes through the lazy SocialFluencyLesson experience while keeping Humor out of Application',()=>{
  const application=readFileSync(new URL('./applicationTracks.js',import.meta.url),'utf8')
  const web=readFileSync(new URL('./ArticoWeb.jsx',import.meta.url),'utf8')
  const icons=readFileSync(new URL('./CurriculumIcon.jsx',import.meta.url),'utf8')
  const loaders=readFileSync(new URL('./screenLoaders.js',import.meta.url),'utf8')
  assert.match(loaders,/const loadSocialFluency = \(\) => import\('\.\/social-fluency\/SocialFluencyLesson'\)/)
  assert.match(web,/const SocialFluencyLesson = lazy\(loadSocialFluency\)/)
  assert.match(web,/<SocialFluencyLesson/)
  assert.doesNotMatch(application,/id:'humor'/)
  for(const [start,icon] of [[35,'storefront'],[46,'briefcase'],[57,'house'],[66,'route'],[81,'firstAid'],[89,'newspaper']])
    assert.ok(icons.includes(start + ": '" + icon + "'"),start+' group icon')
})

test('storytelling deep links and saved practice survive reload without accepting invented lessons', () => {
  const lesson = parseRoute('#/application/storytelling/05/practice')
  assert.deepEqual([lesson.page,lesson.id,lesson.lesson,lesson.mode],
    ['application','storytelling','05','practice'])
  assert.equal(parseRoute('#/application/storytelling/16/study').lesson, '16')
  assert.equal(parseRoute('#/application/storytelling/28/practice').lesson, '28')
  assert.equal(parseRoute('#/application/storytelling/29/study').path, '/courses?application')
  assert.equal(parseRoute('#/application/storytelling/05/wrong').path, '/courses?application')
  assert.equal(parseRoute('#/application/storytelling').id, 'storytelling')
  const state = sanitizeLearning({
    ...emptyLearning, last:'/application/storytelling/05/practice',
    lastPractice:'/application/storytelling/05/practice',
    positions:{ '/application/storytelling/05/practice':125 },
    responses:{
      'application-storytelling-note-05':'I found myself in the wrong room.',
      'application-storytelling-retry-05':'I clarified the expectation.',
      'application-storytelling-choice-05':'0',
      'application-storytelling-done-05':'1',
      'application-storytelling-location':'05',
      'application-storytelling-done-20':'1',
    },
  })
  assert.equal(state.last, '/application/storytelling/05/practice')
  assert.equal(state.lastPractice, '/application/storytelling/05/practice')
  assert.equal(state.positions[state.last],125)
  assert.equal(state.responses['application-storytelling-note-05'],'I found myself in the wrong room.')
  assert.equal(state.responses['application-storytelling-done-05'],'1')
  assert.equal(state.responses['application-storytelling-done-20'],'1')
})

test('storytelling has five coherent units and fifteen distinct lessons', async () => {
  const { storytellingLessons, storytellingUnits } = await import('./storytellingContent.js')
  assert.equal(storytellingUnits.length,5)
  assert.equal(storytellingLessons.length,15)
  assert.equal(new Set(storytellingLessons.map(x=>x.id)).size,15)
  for (const [index, lesson] of storytellingLessons.entries()) {
    assert.equal(lesson.id,String(index+1).padStart(2,'0'))
    assert.ok(storytellingUnits.some(unit=>unit.id===lesson.unit))
    assert.equal(lesson.beats.length,3)
    assert.equal(lesson.check.options.length,2)
    assert.ok([0,1].includes(lesson.check.correct))
    for(const property of ['title','jaTitle','story','sceneJa','principle','principleJa','task','taskJa'])
      assert.ok(lesson[property].length > (['story','principle','task'].includes(property) ? 15 : 1),lesson.id+' missing '+property)
  }
})

test('Home preserves the exact learning activity while the learner visits guidance, settings and directories', async t => {
  const { load, render } = await learningRenderer(t)
  const { default: Home } = await load('Home')
  for (const path of ['/lesson/03/practice?line=l3-st-1', '/foundation/letters/study',
    '/application/tests/ielts/listening/study', '/lesson/146/study/03']) {
    const learned = visit(emptyLearning, path)
    for (const other of ['/home', '/foundation/orientation/study', '/foundation/how-it-works/practice',
      '/progress?review', '/saved', '/courses', '/courses?application', '/account']) {
      assert.equal(visit(learned, other).last, path, other)
    }
    const restored = sanitizeLearning(JSON.parse(JSON.stringify(learned)))
    assert.equal(restored.last, path)
    const home = render(Home, { learning: restored })
    assert.ok(home.includes('href="#' + path + '"'), path)
    assert.match(home, /Continue learning/)
    assert.doesNotMatch(home, /Take the tour/)
    assert.match(home, /class="ah-row" href="#\/foundation\/orientation\/study"/)
    assert.match(home, /<strong>Orientation<\/strong><span>How artico works<\/span>/)
  }
  const unreleasedHome = render(Home, { learning: visit(emptyLearning, '/application/presentations/08/practice') })
  assert.doesNotMatch(unreleasedHome, /href="#\/application\/presentations\/08\/practice"/)
  assert.equal(sanitizeLearning({ ...emptyLearning, last: 'https://external.test' }).last, null)
  const fresh = render(Home, { learning: emptyLearning })
  assert.doesNotMatch(fresh, /#\/progress\?review/)
  for (const track of ['foundation', 'social', 'application'])
    assert.ok(fresh.includes('href="#/courses?' + track + '"'))
  assert.match(fresh, /<h2>Orientation<\/h2>/)
  const continuing = render(Home, { learning: visit(emptyLearning, '/foundation/how-it-works/study') })
  assert.match(continuing, /class="ah-row" href="#\/foundation\/how-it-works\/study"/)
  assert.match(continuing, /<strong>Orientation<\/strong><span>Continue the tour<\/span>/)
})

test('Practice and quiz bookmarks restore only the matching activity, not unrelated or corrupt state', async t => {
  const original = globalThis.window
  const storage = new Map()
  globalThis.window = { localStorage: {
    getItem: key => storage.get(key), setItem: (key,value) => storage.set(key,value), removeItem: key => storage.delete(key),
  } }
  t.after(() => { if (original === undefined) delete globalThis.window; else globalThis.window = original })
  const { rememberPractice, rememberQuiz, quizPlace, resumePath } = await import('./social-fluency/lib/resume.js')
  rememberPractice(2, null, 'l2-st-9')
  assert.equal(resumePath('/lesson/02/practice'), '/lesson/02/practice?line=l2-st-9')
  assert.equal(resumePath('/lesson/02/practice?line=l2-st-1'), '/lesson/02/practice?line=l2-st-1')
  assert.equal(resumePath('/lesson/01/practice'), '/lesson/01/practice')
  const questions = ['q1', 'q2'].map(id => ({id,options:['a','b','c']}))
  rememberQuiz(2, questions, 1, {0:2}, false)
  assert.deepEqual(quizPlace(2, questions), {currentIndex:1, answers:{0:2}})
  assert.equal(quizPlace(2, [...questions].reverse()), null)
  assert.equal(quizPlace(1, questions), null)
  rememberQuiz(2, questions, 1, {0:99}, false)
  assert.equal(quizPlace(2, questions), null)
  rememberQuiz(2, questions, 1, {0:1,1:2}, true)
  assert.equal(quizPlace(2, questions), null)
  storage.set('artico.social.resume.v1.practice', '{bad')
  assert.equal(resumePath('/lesson/02/practice'), '/lesson/02/practice')
})

test('Study voice selects only a verified transcript, with fallback and unchanged dialogue cast', async t => {
  const { createServer } = await import('vite')
  const vite = await createServer({ appType:'custom', server:{middlewareMode:true,hmr:false}, logLevel:'error' })
  const previousFetch = globalThis.fetch
  t.after(async () => { globalThis.fetch = previousFetch; await vite.close() })
  const { loadRecordingGroup, recordedClip } = await vite.ssrLoadModule('/src/web/recordedCourseAudio.ts')
  const clip = letter => 'clips/aa/' + letter.repeat(24) + '-' + letter.repeat(12) + '.mp3'
  const original = ['Good, thanks!',clip('a'),1.2]
  const alt = ['Good, thanks!',clip('b'),1.3]
  const invalid = ['Not the same sentence.',clip('c'),1.4]
  globalThis.fetch = async () => ({ ok:true, json:async () => ({ schema:1, complete:true, clips:{
    'l1-st-6': original, 'l1-st-6__male': alt, 'l1-st-6__female':invalid,
    'l1-c1-t2':original, 'l1-c1-t2__male':alt, 'l1-st-8':original,
  }}) })
  const group = 'lesson-001'
  await loadRecordingGroup(group)
  const resolve = (key, gender) => recordedClip(group,key,original[0],gender)
  const selected = resolve('l1-st-6','male')
  assert.ok(selected.url.endsWith(alt[1]))
  assert.ok(selected.fallbackUrl.endsWith(original[1]))
  assert.ok(recordedClip(group,'l1-st-6',undefined,'female').url.endsWith(original[1]))
  assert.ok(recordedClip(group,'l1-st-6',undefined,'male').url.endsWith(alt[1]))
  assert.ok(resolve('l1-st-6','female').url.endsWith(original[1]))
  assert.ok(resolve('l1-st-8','male').url.endsWith(original[1]))
  assert.ok(resolve('l1-c1-t2','male').url.endsWith(original[1]))
  assert.equal(recordedClip(group,'l1-st-6','Different text','male'),null)
})

test('Home recommends actual due reviews, planned lessons, or a distinct practice task', async () => {
  const { activityKey, currentHomePlan, homeStudyAction, previouslyOpened } = await import('./homeOverview.js')
  const { dayKey, initialPlan, shift } = await import('./planner/schedule.js')
  const today = dayKey()
  const plan = { ...initialPlan({}, today), level: 1, target: 'explore', done: { 2: today, 3: today, 4: today },
    slots: Array(7).fill({ time: '18:15', minutes: 20 }) }
  const overview = currentHomePlan(plan, today)
  assert.equal(overview.lesson, 42)
  assert.equal(overview.upcoming.key, today)
  assert.equal(overview.isToday, true)
  assert.equal(currentHomePlan({ ...plan, exceptions: { [today]: null } }, today).upcoming.key, shift(today, 1))
  const describe = path => {
    if (!path || path.includes('/orientation/')) return null
    const route = parseRoute('#' + path)
    return { key: activityKey(route), route, href: '#' + path }
  }
  const featured = describe('/lesson/41/study')
  const samePractice = describe('/lesson/41/practice')
  assert.deepEqual(homeStudyAction({ due: ['l1-phrase'], plan: overview, featured }),
    { kind: 'review', href: '#/progress?review', count: 1 })
  assert.deepEqual(homeStudyAction({ due: [], plan: overview, featured }),
    { kind: 'plan', href: '#/lesson/42/study', lesson: 42 })
  assert.equal(homeStudyAction({ due: [], plan: overview, featured: describe('/lesson/42/study') }).href, '#/lesson/42/practice')
  assert.deepEqual(homeStudyAction({ due: [], featured }), { kind: 'practice', href: samePractice.href, lesson: 41 })
  assert.deepEqual(homeStudyAction({ due: [], featured: samePractice }), { kind: 'vocabulary', href: '#/lesson/146/study' })
  assert.equal(homeStudyAction({ due: [], practicedLesson: 145 }).href, '#/lesson/145/practice')
  assert.equal(homeStudyAction({ due: [] }).href, '#/lesson/01/practice')
  const words = previouslyOpened({ lastPractice: '/lesson/01/practice', positions: {
    '/lesson/01/study': 10, '/lesson/41/practice': 4, '/lesson/42/study': 52,
    '/foundation/orientation/study': 40, '/foundation/letters/study': 35, '/lesson/02/study': 92,
  } }, describe, featured, '#/lesson/42/study')
  assert.deepEqual(words.map(x => x.href), ['#/lesson/01/practice', '#/lesson/02/study', '#/foundation/letters/study'])
})

test('Home puts real daily study first, then localized tools and compact shortcuts without duplicate activity', async (t) => {
  const { load, render, createElement } = await learningRenderer(t)
  const { default: Home } = await load('Home')
  const { LanguageProvider } = await load('Language')
  const { homeCopy } = await import('./homeOverview.js')
  const storage = new Map()
  globalThis.window = { localStorage: { getItem: key => storage.get(key) ?? null } }
  const model = { ...emptyLearning, last: '/lesson/41/study', lastPractice: '/lesson/01/practice',
    positions: { '/lesson/01/study': 115, '/lesson/42/study': 220, '/lesson/41/practice': 1 } }
  const qualify = html => [...html.matchAll(/href="([^"]+)"/g)].map(m => m[1])
  for (const lang of ['en','ja','ne','zh','ko']) {
    storage.set(LANGUAGE_KEY, lang)
    const copy = homeCopy(lang)
    const fresh = render(LanguageProvider, null, createElement(Home))
    const returning = render(LanguageProvider, null, createElement(Home, { learning: model }))
    for (const html of [fresh, returning]) {
      assert.match(html, /id="ah-today-title"/)
      assert.match(html, /data-study-next="practice"/)
      assert.match(html, /class="ah-course-links"/)
      for (const key of ['explore','sayOne','toolkit']) assert.ok(html.includes(copy[key]), lang + ':' + key)
      const links = qualify(html)
      for (const href of ['#/courses?foundation', '#/courses?social', '#/courses?application']) assert.equal(links.filter(link => link === href).length, 1)
      assert.equal(new Set(links).size, links.length, lang + ' has redundant links')
    }
    assert.doesNotMatch(fresh, /id="ah-previous-title"|#\/progress\?review/)
    assert.doesNotMatch(returning, /id="ah-previous-title"|ah-history/)
    assert.ok(returning.includes(socialChapterTitle(41, lang)))
    for (const href of ['#/lesson/41/study','#/lesson/41/practice','#/lesson/146/study','#/progress'])
      assert.ok(qualify(returning).includes(href), lang + ':' + href)
    assert.ok(!qualify(returning).includes('#/lesson/01/study'))
    assert.ok(!qualify(returning).includes('#/lesson/01/practice'))
    assert.ok(!qualify(returning).includes('#/lesson/42/study'))
  }
})

test('Home greetings follow local time at morning, midday, evening and overnight boundaries', async () => {
  const { greetingPeriod, homeGreeting } = await import('./homeGreeting.js')
  assert.deepEqual([0,4,5,11,12,17,18,22,23,-1,NaN].map(greetingPeriod),
    ['neutral','neutral','morning','morning','afternoon','afternoon','evening','evening','neutral','neutral','neutral'])
  const speak = input => Object.values(homeGreeting(input)).join('')
  const names = { en: 'Amara', ja: '玲奈', ne: 'कवी', zh: '小文', ko: '유진' }
  const local = {
    en: ['Good morning, Amara.', 'Good afternoon, Amara.', 'Good evening, Amara.', 'Welcome back, Amara.'],
    ja: ['玲奈さん、おはようございます', '玲奈さん、こんにちは', '玲奈さん、こんばんは', '玲奈さん、おかえりなさい'],
    ne: ['शुभ प्रभात, कवी।', 'नमस्कार, कवी।', 'शुभ साँझ, कवी।', 'फेरि स्वागत छ, कवी।'],
    zh: ['早上好，小文', '下午好，小文', '晚上好，小文', '欢迎回来，小文'],
    ko: ['유진님, 좋은 아침이에요.', '유진님, 안녕하세요.', '유진님, 좋은 저녁이에요.', '유진님, 다시 오신 걸 환영해요.'],
  }
  for (const [lang, name] of Object.entries(names)) {
    for (const [i, period] of ['morning','afternoon','evening','neutral'].entries())
      assert.equal(speak({ lang, name, period, firstVisit:false }), local[lang][i])
    assert.equal(speak({ lang, name, period:'afternoon', firstVisit:true }), local[lang][1])
    assert.equal(speak({ lang, name, period:'morning', afterBreak:true }), local[lang][3])
  }
  assert.equal(speak({ lang:'en', period:'evening', firstVisit:true }), 'Welcome to artico.')
  assert.equal(speak({ lang:'en', name:'Amara', period:'neutral', firstVisit:true }), 'Welcome to artico, Amara.')
  assert.equal(speak({ lang:'en', period:'neutral', firstVisit:false }), 'Welcome back.')
  assert.equal(speak({ lang:'en', period:'morning', firstVisit:false }), 'Good morning.')
  for (const name of ['Guest','  ＧＵＥＳＴ ', 'ゲスト', 'अतिथि', '访客', '게스트'])
    assert.equal(speak({ lang:'en', name, period:'evening' }), 'Good evening.')
  assert.equal(speak({ lang:'ko', name:'유진님', period:'morning' }), local.ko[0])
  assert.equal(speak({ lang:'ja', name:'玲奈さん', period:'morning' }), local.ja[0])
  assert.equal(homeGreeting({ lang:'en', name:'  माया  देउबा🇳🇵  ❤️  ', period:'morning' }).name, 'माया  देउबा🇳🇵  ❤️')
  assert.equal(homeGreeting({ lang:'en', name:'A\u202eB\u0000C', period:'morning' }).name, 'AB C')
  assert.equal(homeGreeting({ lang:'en', name: 'A'.repeat(31) + '🙂', period:'morning' }).name, 'A'.repeat(31))
})

test('Home’s welcome back stays stable on the first day after a break without a time-of-day shuffle', async () => {
  const { homeClock, homeVisit } = await import('./homeGreeting.js')
  const same = { day:'2026-12-16', afterBreak:false }
  assert.equal(homeVisit(same, '2026-12-16'), same)
  assert.deepEqual(homeVisit(null, '2026-12-16'), same)
  assert.deepEqual(homeVisit({ day:'2026-12-17', afterBreak:true }, '2026-12-16'), same)
  assert.deepEqual(homeVisit({ day:'2026-12-13', afterBreak:false }, '2026-12-16'), { ...same, afterBreak:true })
  assert.deepEqual(homeVisit({ day:'2026-12-14', afterBreak:false }, '2026-12-16'), same)
  assert.deepEqual(homeVisit({ day:'invalid', afterBreak:'true' }, '2026-12-16'), same)
  const before = homeClock(new Date(2026,11,16,11,59), { visit:{ ...same, afterBreak:true } })
  assert.equal(homeClock(new Date(2026,11,16,11,59,45), before), before)
  const noon = homeClock(new Date(2026,11,16,12), before)
  assert.equal(noon.period, 'afternoon')
  assert.equal(noon.visit, before.visit)
  const tomorrow = homeClock(new Date(2026,11,17,0), noon)
  assert.equal(tomorrow.period, 'neutral')
  assert.deepEqual(tomorrow.visit, { day:'2026-12-17', afterBreak:false })
})

test('Only the Social Fluency picker exposes localized Parts 1–5 while the Roman curriculum keys stay intact', async () => {
  const { partIds, socialPartAliases, socialPartLabel, socialPartsName } = await import('./social-fluency/navigationLabels.js')
  assert.deepEqual(partIds, ['I','II','III','IV','V'])
  const names = { en:'Part 5', ja:'第5部', ne:'भाग ५', zh:'第5部分', ko:'파트 5' }
  for (const [lang, last] of Object.entries(names)) {
    assert.equal(socialPartLabel('V', lang), last)
    assert.ok(socialPartsName[lang])
    assert.equal(new Set(partIds.map(id => socialPartLabel(id, lang))).size, 5)
    assert.ok(partIds.every(id => socialPartAliases(id).includes(socialPartLabel(id, lang))))
  }
  assert.equal(socialPartLabel('V', 'constructor'), 'Part 5')
  assert.equal(socialPartLabel('VI'), '')
  assert.deepEqual(socialPartAliases('VI'), [])
  const catalog = JSON.parse(readFileSync(new URL('./social-fluency/catalog.json', import.meta.url), 'utf8'))
  assert.deepEqual(catalog.units.map(unit => [unit.roman, unit.lessonStart, unit.lessonEnd]),
    [['I',1,41],['II',42,77],['III',78,103],['IV',104,123],['V',124,145]])
})

test('Opening any lesson, foundation, or vocabulary topic resets scroll to top while legal routes parse cleanly', async () => {
  const { parseRoute, shouldResetRouteScrollToTop } = await import('./learning.js')
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/lesson/01/study')), true)
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/lesson/02/study')), true)
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/lesson/01/study?line=ch01-c1-t2')), false)
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/foundation/letters/study')), true)
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/lesson/146/study/19')), true)
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/lesson/146/study')), false)
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/courses?social')), false)
  assert.equal(shouldResetRouteScrollToTop(parseRoute('#/courses')), true)
  assert.deepEqual(parseRoute('#/privacy'), { path: '/privacy', page: 'privacy' })
  assert.deepEqual(parseRoute('#/terms'), { path: '/terms', page: 'terms' })
})
