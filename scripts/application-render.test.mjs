import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { parseRoute } from '../src/web/learning.js'

// Compilation and data tests alone cannot detect a React render exception
// hidden behind the app's error boundary. Render real IELTS screens as a smoke test.
test('English Tests, IELTS directory, and individual skill pages render', { timeout: 45000 }, async () => {
  const originalWindow = globalThis.window
  const memory = new Map()
  memory.set('artico.explanation-language.v1', 'en')
  globalThis.window = { localStorage: {
    getItem: key => memory.get(key) ?? null,
    setItem: (key,value) => memory.set(key,value),
  } }
  let vite
  try {
    vite = await createServer({ appType:'custom', server: { middlewareMode: true }, logLevel:'error' })
    const { default: IeltsCourse } = await vite.ssrLoadModule('/src/web/IeltsCourse.jsx')
    const { default: LegacyIeltsRoutes } = await vite.ssrLoadModule('/src/web/ielts/LegacyIeltsRoutes.jsx')
    const { emptyIeltsStore } = await vite.ssrLoadModule('/src/web/ielts/ieltsStorage.js')
    const { default: ToeicCourse } = await vite.ssrLoadModule('/src/web/ToeicCourse.jsx')
    const { LanguageProvider } = await vite.ssrLoadModule('/src/web/Language.jsx')
    for (const [hash, text] of [
      ['#/application/tests','English Tests'],
      ['#/application/tests/ielts/home/study','IELTS Academic'],
      ['#/application/tests/ielts/home/practice','IELTS'],
      ['#/application/tests/ielts/mock/practice','Mock tests'],
      ['#/application/tests/ielts/guided/study','Guided test'],
      ['#/application/tests/ielts/simulation/practice','Simulated test'],
      ['#/application/tests/ielts/overview/study','What is IELTS?'],
      ['#/application/tests/ielts/listening/study','Listening'],
      ['#/application/tests/ielts/listening/practice','Listening Practice'],
      ['#/application/tests/ielts/listening/practice?part=1','An everyday conversation'],
      ['#/application/tests/ielts/reading/study','Reading'],
      ['#/application/tests/ielts/writing/study','Writing'],
      ['#/application/tests/ielts/speaking/study','Speaking'],
      ['#/application/tests/ielts/speaking/practice','Speaking Practice'],
    ]) {
      const route = parseRoute(hash)
      assert.equal(route.page,'application',hash)
      const markup = renderToStaticMarkup(createElement(LanguageProvider, null, createElement(IeltsCourse,{route})))
      assert.ok(markup.length > 300, hash + ': empty HTML')
      assert.ok(markup.includes(text), hash + ': missing heading')
      if (hash === '#/application/tests') assert.ok(markup.includes('TOEIC Listening'), 'TOEIC should appear below IELTS')
      assert.ok(!markup.includes('This page could not be loaded'),hash)
    }
    const noopHandlers = {
      handleMarkDone: () => {},
      handleSavePlan: () => {},
      handleStartPractice: () => {},
      handleUpdatePractice: () => {},
      handleFinishPractice: () => {},
      handleSaveGuided: () => {},
      handleStartMock: () => {},
      handleUpdateMock: () => {},
      handleCompleteMock: () => {},
      handleDeleteAttempt: () => {},
    }
    const legacyStore = emptyIeltsStore()
    for (const [hash, text] of [
      ['#/application/tests/ielts/guided/study?set=gt-ac-01','Redcliff Pottery Studio'],
      ['#/application/tests/ielts/overview/study?unit=ov-03','Projected Official Overall Band'],
      ['#/application/tests/ielts/overview/study?unit=ov-05','Interactive CD-IELTS Sandbox'],
      ['#/application/tests/ielts/listening/study?unit=l-04','Map / Plan / Diagram Labelling'],
      ['#/application/tests/ielts/reading/study?unit=r-05','Umbrella Scope Test'],
      ['#/application/tests/ielts/reading/study?track=gt&unit=r-09-gt','General Training Precision'],
      ['#/application/tests/ielts/reading/practice?task=rp-ac-1','Recommended time'],
      ['#/application/tests/ielts/writing/study?unit=w-01-ac','Task 1 Academic Architecture'],
      ['#/application/tests/ielts/writing/study?track=gt&unit=w-01-gt','GT Letter Blueprint'],
      ['#/application/tests/ielts/writing/practice?task=wp-ac-t1-line','Recommended time'],
      ['#/application/tests/ielts/speaking/study?unit=s-04','Sustaining 2 Full Minutes'],
      ['#/application/tests/ielts/language/study','Language'],
      ['#/application/tests/ielts/attempts/practice','My Attempts'],
    ]) {
      const route = parseRoute(hash)
      assert.equal(route.page,'application',hash)
      const markup = renderToStaticMarkup(createElement(LegacyIeltsRoutes, {
        area: route.area,
        route,
        track: route.track || 'academic',
        store: legacyStore,
        handlers: noopHandlers,
      }))
      assert.ok(markup.length > 300, hash + ': empty legacy HTML')
      assert.ok(markup.includes(text), hash + ': missing legacy heading')
      assert.ok(!markup.includes('This page could not be loaded'),hash)
    }
    for (const [area, expected] of [
      ['home', 'TOEIC'],
      ['overview', 'Everything about TOEIC'],
      ['listening', 'Listening'],
      ['reading', 'Reading'],
      ['mocks', 'Mock tests'],
    ]) {
      const route = parseRoute('#/application/tests/toeic/' + area)
      const markup = renderToStaticMarkup(createElement(LanguageProvider, null, createElement(ToeicCourse, { route })))
      assert.ok(markup.includes(expected), area + ': TOEIC skeleton missing')
      if (area !== 'home') assert.ok(markup.includes('English Tests'), area + ': breadcrumb missing')
      if (area === 'home') {
        assert.ok(markup.includes('Everything about TOEIC'))
        assert.ok(markup.includes('href="#/application/tests/toeic/listening"'))
        assert.ok(markup.includes('href="#/application/tests/toeic/reading"'))
        assert.match(markup, /href="#\/application\/tests\/toeic\/mocks"/)
      }
      if (area === 'listening') {
        assert.ok(markup.includes('About Listening'))
        assert.ok(markup.includes('Photographs'))
        assert.doesNotMatch(markup, /<nav[^>]+aria-label="Lesson mode"/)
      }
      if (area === 'reading') {
        assert.ok(markup.includes('About Reading'))
        assert.ok(markup.includes('Incomplete Sentences'))
        assert.doesNotMatch(markup, /<nav[^>]+aria-label="Lesson mode"/)
      }
    }
    for (const partHash of [
      '#/application/tests/toeic/listening?part=1',
      '#/application/tests/toeic/reading?part=5',
    ]) {
      const partRoute = parseRoute(partHash)
      const partMarkup = renderToStaticMarkup(createElement(LanguageProvider, null, createElement(ToeicCourse, { route: partRoute })))
      assert.match(partMarkup, /<nav[^>]+aria-label="Lesson mode"/, partHash + ': Study/Practice toggle inside Part')
    }
  } finally {
    await vite?.close()
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
  }
})


test('presentation course screens render across the full 20-lesson curriculum', { timeout: 45000 }, async () => {
  const originalWindow=globalThis.window
  const storage=new Map()
  storage.set('artico.explanation-language.v1', 'en')
  globalThis.window={localStorage:{getItem:key=>storage.get(key)??null,setItem:(key,val)=>storage.set(key,val)}}
  let vite
  try {
    vite=await createServer({appType:'custom',server:{middlewareMode:true},logLevel:'error'})
    const {default:PresentationCourse}=await vite.ssrLoadModule('/src/web/PresentationCourse.jsx')
    const {LanguageProvider}=await vite.ssrLoadModule('/src/web/Language.jsx')
    const {emptyLearning}=await vite.ssrLoadModule('/src/web/learning.js')
    for(const [hash,expected] of [
      ['#/application/presentations','Presentations &amp; Public Speaking'],
      ['#/application/presentations/guide','What do you want to get better at?'],
      ['#/application/presentations/registry','Verified'],
      ['#/application/presentations/01/study','How Audiences Actually Process Live Talks'],
      ['#/application/presentations/03/practice','Half-Life Your Message'],
      ['#/application/presentations/07/study','Assertion-Evidence'],
      ['#/application/presentations/08/study','Okabe-Ito'],
      ['#/application/presentations/09/study','Progressive'],
      ['#/application/presentations/10/study','Cleveland'],
      ['#/application/presentations/12/study','5-Step Visual-First Equation'],
      ['#/application/presentations/15/study','Interactive Contrastive Nuclear Stress'],
      ['#/application/presentations/18/study','6-Scenario Pressure'],
      ['#/application/presentations/20/study','8-Dimension Presentation Evaluation Rubric'],
      ['#/application/presentations/cases','Case Studies'],
      ['#/application/presentations/blueprint','Your presentation blueprint'],
    ]){
      const route=parseRoute(hash)
      const html=renderToStaticMarkup(createElement(LanguageProvider,null,createElement(PresentationCourse,{route,learning:emptyLearning,update:()=>{}})))
      assert.ok(html.length>1200,hash+' has little content')
      assert.ok(html.includes(expected),hash+' missing heading '+expected)
      assert.ok(!html.includes('could not be loaded'),hash)
      if(hash==='#/application/presentations/blueprint') {
        assert.ok(html.includes('Acknowledgements, funding, collaborators and image/source credits'),'acknowledgements field missing')
        assert.ok(html.includes('Feedback received'),'review field missing')
        assert.ok(html.includes('Revision to make and retest'),'revision field missing')
      }
      if(hash==='#/application/presentations/guide') {
        assert.ok(html.includes('My goal for this course'),'course-level learning goal missing')
        assert.ok(html.includes('Verified Video Registry'),'verified video registry missing')
      }
    }
  } finally {
    await vite?.close()
    if(originalWindow===undefined)delete globalThis.window
    else globalThis.window=originalWindow
  }
})


test('The Other Half of English guide, foundations, 13 study and practice chapters, and reference archive render', { timeout: 45000 }, async () => {
  const originalWindow = globalThis.window
  const storage = new Map([['artico.explanation-language.v1', 'en']])
  globalThis.window = { localStorage: { getItem: (key) => storage.get(key) ?? null, setItem: (key, val) => storage.set(key, val) } }
  let vite
  try {
    vite = await createServer({ appType:'custom', server:{ middlewareMode:true }, logLevel:'error' })
    const { default:OtherHalfCourse } = await vite.ssrLoadModule('/src/web/OtherHalfCourse.jsx')
    const { LanguageProvider } = await vite.ssrLoadModule('/src/web/Language.jsx')
    const renderOh = (hash) => renderToStaticMarkup(createElement(LanguageProvider, null, createElement(OtherHalfCourse, { route: parseRoute(hash) })))
    for (const [hash, expected] of [
      ['#/other-half', 'other-half-guide.html'],
      ['#/other-half?view=unspoken', 'What they say. What they mean.'],
      ['#/other-half?view=habits', 'Read the moment first'],
      ['#/principles', 'Close clearly and kindly'],
      ['#/other-half?view=worlds', 'other-half-guide.html'],
      ['#/other-half?view=opening', 'Choose what to learn'],
      ['#/other-half/learn/01', 'other-half-guide.html'],
      ['#/other-half/learn/02?step=predict', 'other-half-guide.html'],
      ['#/other-half/learn/06?step=transfer', 'other-half-guide.html'],
      ['#/other-half/01', 'Where slang comes from'],
      ['#/other-half/02', 'Everyday slang'],
      ['#/other-half/03', 'Adult language'],
      ['#/other-half/04', 'How formal should I be?'],
      ['#/other-half/05', 'Hidden meanings'],
      ['#/other-half/06', 'How speech flows'],
      ['#/other-half/07', 'Humor &amp; sarcasm'],
      ['#/other-half/08', 'Swearing'],
      ['#/other-half/09', 'Cultural references'],
      ['#/other-half/10', 'Regional English'],
      ['#/other-half/11', 'Insider language'],
      ['#/other-half/12', 'How English changes'],
      ['#/other-half/13', 'Voice &amp; body language'],
      ['#/other-half?view=slang', 'Everyday slang dictionary'],
      ['#/other-half?view=adult', 'Adult-language reference'],
      ['#/other-half?view=reference', 'The full source archive'],
      ['#/other-half?view=ref-01', 'Complete map of slangs'],
      ['#/other-half?view=ref-02', 'Exhaustive slang list'],
      ['#/other-half?view=ref-03', '18+ / explicit slang list'],
      ['#/other-half?view=ref-04', 'Register and social calibration'],
      ['#/other-half?view=ref-05', 'Pragmatics: meaning beyond words'],
      ['#/other-half?view=ref-06', 'Discourse markers, fillers, and spoken grammar'],
      ['#/other-half?view=ref-07', 'Humor, sarcasm, and playfulness'],
      ['#/other-half?view=ref-08', 'Taboo language and swearing'],
      ['#/other-half?view=ref-09', 'Cultural references and shared knowledge'],
      ['#/other-half?view=ref-11', 'Language of specific domains and subcultures'],
      ['#/other-half?view=ref-12', 'How language changes in real time'],
      ['#/other-half?view=ref-13', 'Nonverbal and paralinguistic signals'],
    ]) {
      const route = parseRoute(hash)
      assert.equal(route.page, 'other-half', hash)
      const markup = renderOh(hash)
      assert.ok(markup.length > 120, hash + ': empty course screen')
      assert.ok(markup.includes(expected), hash + ': missing heading ' + expected)
      assert.ok(!markup.includes('This page could not be loaded'), hash)
      assert.ok(!markup.includes('Source gap'), hash + ': chapter 10 gap should be fully replaced')
      assert.ok(!markup.includes('href="##/'), hash + ': malformed double-hash link')
    }
    const overview = renderOh('#/other-half')
    const habits = renderOh('#/other-half?view=habits')
    const introduction = renderOh('#/other-half/introduction')
    assert.ok(introduction.includes('Recognition, not imitation.'), 'course introduction remains accessible')
    const archivedOpening = renderOh('#/other-half?view=opening')
    assert.match(archivedOpening, /class="ohb-tone-demo" data-scene="good-news"/)
    assert.match(overview, /<iframe class="oh-guide-frame" src="[^"]*other-half-guide\.html" title="The Other Half of English"/)
    assert.doesNotMatch(overview, /ohp-|ohb-tone-demo|<details|<form|<button|Learning path|Vocabulary|Continue learning|Reference library/)
    assert.doesNotMatch(overview, /other-half-sources|Grice-1975\.pdf|Grounding in Communication|<footer/)
    const notes = readFileSync(new URL('../src/web/other-half/essay-editorial-notes.md', import.meta.url), 'utf8')
    assert.ok(notes.includes('Grice-1975.pdf') && notes.includes('Grounding in Communication'), 'provenance is retained outside the reader-facing article')
    assert.equal(renderOh('#/other-half?view=worlds'), overview, 'old map links fall back to the same reading')
    assert.equal(renderOh('#/other-half/learn/04?step=transfer'), overview, 'replaced guided-path links keep a readable destination without controls')
    assert.doesNotMatch(introduction, /class="ohb-tone-demo"/, 'the history and rationale still have their bookmarked page')
    assert.equal((habits.match(/class="oh-habit-card"/g) || []).length, 8, 'all eight original conversation principles still render')
    const slangDict = renderOh('#/other-half?view=slang')
    assert.ok(slangDict.includes('182 listed entries'), 'slang dictionary lists all 182 source entries')
    assert.ok(slangDict.includes('type="search"'), 'slang dictionary exposes search filter')
    const adultRef = renderOh('#/other-half?view=adult')
    assert.ok(adultRef.includes('107 listed entries'), 'adult-language reference lists all 107 source entries')
    assert.ok(adultRef.includes('type="search"'), 'adult-language reference exposes search filter')

    const { OTHER_HALF_PRACTICE } = await vite.ssrLoadModule('/src/web/other-half/data/otherHalfScenesAndPractice.js')
    const { guideSteps, guideLabel, topics, topicHint } = await vite.ssrLoadModule('/src/web/other-half/guide.js')
    assert.equal(new Set(guideSteps.map(step => step.id)).size, 15, 'two introductory activities plus all thirteen topics')
    assert.equal(guideSteps.length, 15)
    const ids = new Set()
    for (const item of topics) {
      const study = renderOh(item.href)
      const practice = renderOh(item.href + '/practice')
      assert.match(study, /class="ohb-chapter-index"/, item.id + ': accessible study landmarks')
      assert.doesNotMatch(practice, /class="ohb-chapter-index"/, item.id + ': practice stays focused on the questions')
      assert.ok(study.includes('href="' + item.href + '/practice"'), 'practice link for ' + item.id)
      assert.ok(practice.includes('href="' + item.href + '"'), 'study link for ' + item.id)
      assert.match(practice, /class="ohb-practice"/)
      assert.match(practice, /1 \/ 4/)
      assert.doesNotMatch(practice, /class="ohb-explanation"/, 'try the question before seeing feedback')
      const qs = OTHER_HALF_PRACTICE[item.num].questions
      assert.equal(qs.length, 4)
      for (const q of qs) {
        assert.equal(new Set(q.options).size, q.options.length)
        assert.ok(q.options[q.correctIndex] && q.prompt.en && q.explanation.en && q.explanation.ja, q.id)
        ids.add(q.id)
      }
    }
    assert.equal(ids.size, 52, 'every scenario has its own answer state')
    for (const lang of ['en','ja','ne','zh','ko']) {
      storage.set('artico.explanation-language.v1', lang)
      const essay = renderOh('#/other-half')
      assert.match(essay, /other-half-guide\.html/, lang + ' renders interactive guide')
      assert.doesNotMatch(essay, /<footer|oh-essay-sources/, lang + ' closes cleanly without interface chrome')
      assert.ok(renderOh('#/other-half?view=opening').includes(guideLabel(lang, 'question')), lang + ' archived opening prompt')
      assert.ok(renderOh('#/other-half/04/practice').includes(guideLabel(lang, 'situations')), lang + ' historic practice navigation')
    }
    storage.set('artico.explanation-language.v1', 'en')
    const oldBook = JSON.stringify({ last: 'ch-04', mode: 'practice' })
    const oldPath = JSON.stringify({ last: { id: '02', stage: 'transfer' }, marks: {}, finished: ['01'] })
    storage.set('artico.other-half.prefs.v2', oldBook)
    storage.set('artico.other-half.path.v1', oldPath)
    assert.equal(renderOh('#/other-half'), overview, 'existing progress never adds controls to the essay')
    assert.equal(storage.get('artico.other-half.prefs.v2'), oldBook)
    assert.equal(storage.get('artico.other-half.path.v1'), oldPath)
    // Verify inline expanded detail drawers & Words in this conversation when opened via saved prefs
    storage.set('artico.other-half.prefs.v2', JSON.stringify({
      visited: [],
      wordsOpen: true,
      openDetails: { 2: true, 3: true, 10: true, 13: true },
    }))
    const ch02Expanded = renderOh('#/other-half/02')
    assert.ok(ch02Expanded.includes('All everyday slang') && ch02Expanded.includes('182 listed entries'), 'Chapter 2 opens searchable 182-entry slang lookup inline')
    const ch03Expanded = renderOh('#/other-half/03')
    assert.ok(ch03Expanded.includes('Adult-language dictionary') && ch03Expanded.includes('107 listed entries'), 'Chapter 3 opens searchable 107-entry adult lookup inline')
    const ch10 = renderOh('#/other-half/10')
    assert.ok(ch10.includes('ohb-us-schematic') && ch10.includes('AAVE has its own grammar'), 'Chapter 10 renders schematic US regions and inline AAVE grammar')
    const ch12 = renderOh('#/other-half/12')
    assert.ok(ch12.includes('brain rot') && ch12.includes('rage bait'), 'Chapter 12 includes verified 2024-2025 language change examples')
    const ch13 = renderOh('#/other-half/13')
    assert.ok(ch13.includes('ohb-stress-word') && ch13.includes('ohb-pitch-2x2'), 'Chapter 13 renders sentence stress highlights and pitch contours')
  } finally {
    await vite?.close()
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
  }
})

test('Application directories preserve course access with minimal navigation', { timeout:45000 }, async () => {
  const originalWindow = globalThis.window
  const storage = new Map([['artico.explanation-language.v1', 'en']])
  globalThis.window = { localStorage:{ getItem:key => storage.get(key) ?? null, setItem:(key,value) => storage.set(key,value) } }
  let vite
  try {
    vite = await createServer({ appType:'custom', server:{ middlewareMode:true }, logLevel:'error' })
    const { LanguageProvider } = await vite.ssrLoadModule('/src/web/Language.jsx')
    const render = async (file, hash) => {
      const { default:Component } = await vite.ssrLoadModule('/src/web/' + file + '.jsx')
      return renderToStaticMarkup(createElement(LanguageProvider, null, createElement(Component, { route:parseRoute(hash), learning:{ responses:{} }, update:() => {} })))
    }
    for (const mode of ['study', 'practice']) {
      const html = await render('IeltsCourse', '#/application/tests/ielts/home/' + mode)
      assert.equal((html.match(/class="ie2-hub-card/g) || []).length, 8, 'IELTS has the six core hub cards plus Grammar and Vocabulary')
      for (const area of ['listening','reading','writing','speaking']) assert.ok(html.includes('/' + area + '/' + mode), area + ' retains the requested mode')
      assert.ok(html.includes('/mock/practice'), 'Mock Tests remain accessible from Study and Practice')
      assert.ok(html.includes('/overview/study'), 'Everything about IELTS remains accessible from Hub')
    }
    const other = await render('OtherHalfCourse', '#/other-half')
    assert.match(other, /class="oh-guide-frame"/)
    assert.doesNotMatch(other, /oh-cover|ohp-outline|href="#\/lesson\/146\/study"/, 'guide has no cover, course path, or second vocabulary entry')
    assert.doesNotMatch(other, /id="other-half-sources"|class="oh-essay-sources"/, 'the guide ends cleanly')
    const chapter = await render('OtherHalfCourse', '#/other-half/01')
    assert.ok(chapter.includes('Words travel') && chapter.includes('ohb-pattern-box'), 'chapter renders pattern visual breakdown')
    assert.ok(chapter.includes('ohb-reader-nav'), 'reader groups lesson controls in one toolbar')
    assert.ok(chapter.includes('href="#/other-half?view=worlds"'), 'reader links back to topics')
    assert.doesNotMatch(chapter, /ohb-rail|oh-sidebar/, 'reader keeps the existing Artico navigation without a second sidebar')
    assert.ok(!chapter.includes('oh-mobile-nav'), 'reader has no duplicate legacy mobile chapter list')
    const presentations = await render('PresentationCourse', '#/application/presentations')
    for (let number = 1; number <= 20; number++) assert.ok(presentations.includes('/presentations/' + String(number).padStart(2,'0') + '/study'), 'presentation lesson ' + number)
    for (const page of ['guide','cases','blueprint']) assert.ok(presentations.includes('/presentations/' + page), page + ' remains accessible')
    assert.ok(!presentations.includes('ps-cover'), 'presentation home uses redesigned layout')
    const habits = await render('OtherHalfCourse', '#/principles')
    assert.equal((habits.match(/class="oh-habit-card"/g) || []).length, 8, 'all eight illustrated principles render cleanly inside The Other Half of English')
    assert.ok(habits.includes('href="#/lesson/146/study"'), 'links to Lesson 146 Vocabulary')
    const jobsHome = await render('JobsCourse', '#/application/interviews')
    assert.ok(jobsHome.includes('Interviews') && jobsHome.includes('Resume &amp; CV Studio'), 'Jobs home exposes redesigned career workspaces')
    assert.ok(jobsHome.includes('/application/interviews/curriculum') && jobsHome.includes('/application/interviews/mock'), 'Jobs home links to curriculum and mock simulator')
    const jobsCurriculum = await render('JobsCourse', '#/application/interviews/curriculum')
    assert.ok(jobsCurriculum.includes('All 6 Stages (18)') && jobsCurriculum.includes('01-how-hiring-works'), 'Jobs curriculum lists all 6 stages and 18 lessons')
    const jobsLesson = await render('JobsCourse', '#/application/interviews/curriculum?lesson=05-writing-honest-bullets&mode=study')
    assert.ok(jobsLesson.includes('6 Verifiable Impact Anchors'), 'Jobs Study Mode interactive lesson renders')
    const jobsResume = await render('JobsCourse', '#/application/interviews/resume')
    assert.ok(jobsResume.includes('Plain-Text Parsing') && jobsResume.includes('Export Free PDF') && jobsResume.includes('Download LaTeX (.tex)'), 'Resume & CV Studio renders with parsing preview, LaTeX, and free PDF export')
    const jobsCover = await render('JobsCourse', '#/application/interviews/cover-letter')
    assert.ok(jobsCover.includes('Cover Letter') && jobsCover.includes('Export Free PDF'), 'Cover Letter Studio renders cleanly')
    const jobsStories = await render('JobsCourse', '#/application/interviews/stories')
    assert.ok(jobsStories.includes('Story Bank') && jobsStories.includes('Career Kit'), 'Story Bank & Career Kit renders cleanly')
    const jobsMock = await render('JobsCourse', '#/application/interviews/mock')
    assert.ok(jobsMock.includes('Mock Interview') && jobsMock.includes('Recruiter Screen'), 'Mock Interview Simulator renders cleanly')
    const academicHome = await render('AcademicCourse', '#/application/academic')
    assert.ok(academicHome.includes('Academic &amp; Research Writing') && academicHome.includes('Academic Language Studio'), 'Academic home exposes redesigned writing laboratory studios')
    assert.ok(academicHome.includes('/application/academic/workshops') && academicHome.includes('/application/academic/sources'), 'Academic home links to workshops and source registry')
    for (let number = 1; number <= 32; number++) {
      assert.ok(academicHome.includes('/application/academic/lesson/' + String(number).padStart(2, '0') + '/study'), 'Academic lesson ' + number + ' reachable')
    }
    assert.ok(!academicHome.includes('jc-hero'), 'no legacy hero on AcademicCourse')
    for (const [hash, expected] of [
      ['#/application/academic/lesson/01/study', 'The Scholarly Contract'],
      ['#/application/academic/lesson/05/study', 'High-Stakes Academic Grammar'],
      ['#/application/academic/lesson/07/study', 'Topic Position'],
      ['#/application/academic/lesson/12/study', 'Paraphrasing'],
      ['#/application/academic/lesson/18/study', 'CARS'],
      ['#/application/academic/lesson/21/study', 'Full Authentic Research Manuscript'],
      ['#/application/academic/lesson/22/study', 'Quantitative'],
      ['#/application/academic/lesson/25/study', 'STEM'],
      ['#/application/academic/lesson/28/study', 'Peer Review'],
      ['#/application/academic/lesson/29/study', 'Responsible AI'],
      ['#/application/academic/lesson/31/practice', 'Revision'],
      ['#/application/academic/language', 'Reporting Verb'],
      ['#/application/academic/workshops', 'Simulated'],
      ['#/application/academic/sources', 'CC BY 4.0'],
    ]) {
      const html = await render('AcademicCourse', hash)
      assert.ok(html.length > 1000, hash + ' has little rendered content')
      assert.ok(html.includes(expected), hash + ' missing expected text: ' + expected)
      assert.ok(!html.includes('This page could not be loaded'), hash)
    }
    const ideas = await render('IdeasCourse', '#/application/ideas')
    assert.ok(ideas.includes('Ideas &amp; Expression'), 'Ideas hub heading renders')
    assert.ok(ideas.includes('/application/ideas/lab') && ideas.includes('/application/ideas/speak') && ideas.includes('/application/ideas/language') && ideas.includes('/application/ideas/thinkers'), 'Ideas hub links all four studio views')
    for (let number = 1; number <= 30; number++) {
      assert.ok(ideas.includes('/application/ideas/' + String(number).padStart(2, '0') + '/study'), 'Ideas lesson ' + number + ' reachable')
    }
    for (const [hash, expected] of [
      ['#/application/ideas/01/study', 'Epistemological'],
      ['#/application/ideas/08/practice?task=08-c', 'Thought Experiments'],
      ['#/application/ideas/14/study', 'Compression'],
      ['#/application/ideas/18/study', 'Analogy'],
      ['#/application/ideas/22/study', 'Rapoport'],
      ['#/application/ideas/30/study', 'Deliberate Practice'],
      ['#/application/ideas/lab', 'Ideas Laboratory'],
      ['#/application/ideas/speak', 'Spontaneous Spoken'],
      ['#/application/ideas/language', 'Language of Clear Thought'],
      ['#/application/ideas/thinkers', 'Thinkers'],
    ]) {
      const html = await render('IdeasCourse', hash)
      assert.ok(html.length > 900, hash + ' has little rendered content')
      assert.ok(html.includes(expected), hash + ' missing expected text: ' + expected)
      assert.ok(!html.includes('This page could not be loaded'), hash)
    }
    const reading = await render('ReadingCourse', '#/application/reading')
    assert.ok(reading.includes('/reading/saved/study'), 'saved vocabulary has its own destination')
    assert.ok(reading.includes('/reading/elementary') && reading.includes('/reading/intermediate') && reading.includes('/reading/advanced'), 'Reading home exposes all three reading stages')
    const elemBook = await render('ReadingCourse', '#/application/reading/elementary/lion-and-mouse')
    assert.ok(elemBook.includes('The Lion and the Mouse') && elemBook.includes('rd2-storybook-stage'), 'Elementary picture book renders')
    const interMeme = await render('ReadingCourse', '#/application/reading/intermediate/meme-formats')
    assert.ok(interMeme.includes('rd2-meme-stage') && interMeme.includes('two-buttons.png'), 'Intermediate meme gallery renders')
    const advLit = await render('ReadingCourse', '#/application/reading/advanced/story-of-an-hour')
    assert.ok(advLit.includes('The Story of an Hour') && advLit.includes('rd2-literary-sheet'), 'Advanced literary reader renders')
    const advSci = await render('ReadingCourse', '#/application/reading/advanced/scientific-paper-imrad')
    assert.ok(advSci.includes('ABSTRACT') && advSci.includes('METHODS'), 'Advanced IMRaD scientific paper renders')
    const writing = await render('WritingStudio', '#/application/writing')
    assert.ok(writing.includes('Writing Lab') && writing.includes('The Art of Expression') && writing.includes('Creative Writing') && writing.includes('My Writing'), 'Writing home exposes all four interconnected spaces')
    assert.ok(!writing.includes('<textarea'), 'writing home is a calm studio directory rather than an open editor')
    for (const [hash, expected] of [
      ['#/application/writing/lab?cat=t03&prompt=c03-001', 'Writing Lab'],
      ['#/application/writing/expression', 'The Art of Expression'],
      ['#/application/writing/expression/04/study', 'Emotional Granularity'],
      ['#/application/writing/expression/14/practice', 'Voice'],
      ['#/application/writing/creative', 'Creative Writing'],
      ['#/application/writing/creative/07/study', 'Kish'],
      ['#/application/writing/creative/08/study', 'Psychic Distance'],
      ['#/application/writing/creative/20/study', 'Publishing'],
      ['#/application/writing/workshops?project=short-story&stage=1', 'Short Story'],
      ['#/application/writing/workshops?project=novel&stage=2', 'Novel'],
      ['#/application/writing/portfolio', 'My Writing'],
    ]) {
      const html = await render('WritingStudio', hash)
      assert.ok(html.length > 900, hash + ' has little rendered content')
      assert.ok(html.includes(expected), hash + ' missing expected heading/copy: ' + expected)
      assert.ok(!html.includes('This page could not be loaded'), hash)
    }
    const { Courses } = await vite.ssrLoadModule('/src/web/Library.jsx')
    const { default: ApplicationDirectory } = await vite.ssrLoadModule('/src/web/ApplicationDirectory.jsx')
    const { applicationTracks } = await vite.ssrLoadModule('/src/web/applicationTracks.js')
    const entry = parseRoute('#/application')
    assert.deepEqual(entry, { path:'/courses?application', page:'courses' }, 'the old Application entry opens Learn')
    const learn = renderToStaticMarkup(createElement(LanguageProvider, null,
      createElement(Courses, { route:entry, learning:{ last:null } })))
    assert.match(learn, /<h1 lang="en">Application<\/h1>/)
    assert.doesNotMatch(learn, /href="#\/courses\?(?:foundation|social|application)"|href="#\/lesson\/|href="#\/foundation\//)
    const groups = [...learn.matchAll(/<section\b[^>]*>[\s\S]*?<\/section>/g)].map(match => match[0])
    assert.equal(groups.length, 2)
    assert.match(groups[0], /Work &amp; study/)
    assert.match(groups[1], /Reading &amp; expression/)
    const locked = renderToStaticMarkup(createElement(LanguageProvider, null,
      createElement(ApplicationDirectory, { locked:true })))
    assert.match(locked, /Coming soon/)
    assert.match(locked, /href="#\/application\/tests"/)
    assert.doesNotMatch(locked, /href="#\/application\/(?:interviews|presentations|academic|business|writing|reading|ideas)"/)
    assert.match(learn, /Coming soon/)
    assert.match(learn, /href="#\/application\/tests"/)
    assert.doesNotMatch(learn, /href="#\/application\/(?:interviews|presentations|academic|business|writing|reading|ideas)"/)
    for (const track of applicationTracks) {
      const href = 'href="#/application/' + track.id + '"'
      const label = track.en.replaceAll('&','&amp;')
      if (track.id === 'tests') {
        assert.equal(learn.split(href).length, 2, track.id + ' has a single clickable entry')
        assert.ok(groups[0].includes(href), track.id + ' is clickable in its group')
      } else {
        assert.equal(learn.includes(href), false, track.id + ' stays in Coming soon')
        assert.ok(groups[track.group === 'work' ? 0 : 1].includes(`data-course="${track.id}"`), track.id + ' is in its group')
      }
      assert.ok(learn.includes(label), track.id + ' shows its topic')
      assert.ok(!learn.includes(track.enSummary.replaceAll('&','&amp;')), track.id + ' omits its description')
      assert.ok(locked.includes(label), track.id + ' is visible in the preview')
    }
    const { default: Application } = await vite.ssrLoadModule('/src/web/Application.jsx')
    for (const id of ['business', 'interviews', 'academic', 'presentations', 'reading', 'writing', 'ideas']) {
      const comingSoonHtml = renderToStaticMarkup(createElement(LanguageProvider, null,
        createElement(Application, { route: parseRoute('#/application/' + id), learning: { responses: {} }, update: () => {} })))
      assert.match(comingSoonHtml, /Coming soon/, id + ' direct route renders Coming soon on public host')
      assert.match(comingSoonHtml, /href="#\/application\/tests"/, id + ' points to English Tests')
    }
    // On a local dev machine (127.0.0.1 / localhost), all Application tracks stay unlocked for active development.
    globalThis.window.location = { hostname: '127.0.0.1' }
    try {
      const localLearn = renderToStaticMarkup(createElement(LanguageProvider, null,
        createElement(Courses, { route: entry, learning: { last: null } })))
      assert.doesNotMatch(localLearn, /Coming soon/, 'local dev host unlocks all Application cards')
      for (const track of applicationTracks) {
        assert.ok(localLearn.includes('href="#/application/' + track.id + '"'), 'local dev host links ' + track.id)
      }
      for (const id of ['business', 'interviews', 'academic', 'presentations', 'reading', 'writing', 'ideas']) {
        const localCourseHtml = renderToStaticMarkup(createElement(LanguageProvider, null,
          createElement(Application, { route: parseRoute('#/application/' + id), learning: { responses: {} }, update: () => {} })))
        assert.doesNotMatch(localCourseHtml, /Coming soon/, 'local dev host opens ' + id + ' directly')
      }
    } finally {
      delete globalThis.window.location
    }
    const overview = renderToStaticMarkup(createElement(LanguageProvider, null,
      createElement(Courses, { route:parseRoute('#/courses'), learning:{ last:null } })))
    assert.equal(overview.split('href="#/courses?application"').length, 2)
    for (const [lang, supportPrompt] of [['ja','英語で何をしてみたいですか？'], ['zh','你想用英语做什么？'], ['ko','영어로 무엇을 해 보고 싶나요?'], ['ne','तपाईं अंग्रेजीमा के गर्न चाहनुहुन्छ?']]) {
      storage.set('artico.explanation-language.v1', lang)
      const localized = renderToStaticMarkup(createElement(LanguageProvider, null, createElement(ApplicationDirectory)))
      assert.ok(localized.includes('<h1 lang="en">Application</h1>'), lang + ' directory keeps English primary heading')
      assert.ok(localized.includes('lang="' + lang + '"'), lang + ' directory renders localized support layer')
      assert.ok(localized.includes(supportPrompt), lang + ' directory localized subtitle')
      assert.ok(localized.includes('href="#/application/tests"'), lang + ' destination for tests')
      for (const track of applicationTracks) {
        assert.ok(!localized.includes(track.enSummary), lang + ' description for ' + track.id)
        if (track.id !== 'tests') {
          assert.ok(!localized.includes('href="#/application/' + track.id + '"'), lang + ' keeps ' + track.id + ' in Coming soon')
        }
      }
    }
  } finally {
    await vite?.close()
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
  }
})

test('breadcrumbs link to real parents across course and lesson routes', { timeout:45000 }, async () => {
  let vite
  try {
    vite = await createServer({ appType:'custom', server:{ middlewareMode:true }, logLevel:'error' })
    const { breadcrumbItems, savedApplicationCourse } = await vite.ssrLoadModule('/src/web/breadcrumbPaths.js')
    assert.deepEqual(savedApplicationCourse('/application/academic/lesson/18/practice'), {
      title:'Academic & Research Writing', detail:'Lesson 18 · Practice', href:'#/application/academic/lesson/18/practice',
    })
    assert.equal(savedApplicationCourse('/lesson/18/practice'), null)
    for (const [hash, parents] of [
      ['#/courses?application', ['#/courses']],
      ['#/other-half/01', ['#/courses', '#/courses?social', '#/other-half']],
      ['#/application/tests/ielts/listening/study', ['#/courses', '#/courses?application', '#/application/tests', '#/application/tests/ielts/home/study']],
      ['#/application/presentations/guide', ['#/courses', '#/courses?application', '#/application/presentations']],
      ['#/application/academic/lesson/18/study', ['#/courses', '#/courses?application', '#/application/academic', '#/application/academic/lesson/18/study']],
      ['#/application/academic/workshops', ['#/courses', '#/courses?application', '#/application/academic']],
      ['#/application/writing/expression/04/study', ['#/courses', '#/courses?application', '#/application/writing', '#/application/writing/expression', '#/application/writing/expression/04/study']],
      ['#/application/writing/workshops', ['#/courses', '#/courses?application', '#/application/writing']],
      ['#/application/ideas/14/study', ['#/courses', '#/courses?application', '#/application/ideas', '#/application/ideas/14/study']],
      ['#/application/ideas/lab', ['#/courses', '#/courses?application', '#/application/ideas']],
      ['#/application/ideas/thinkers', ['#/courses', '#/courses?application', '#/application/ideas']],
      ['#/lesson/06/study', ['#/courses', '#/courses?social']],
      ['#/principles', ['#/courses', '#/courses?social']],
      ['#/foundation/letters/study', ['#/courses', '#/courses?foundation']],
      ['#/saved', ['#/home']],
      ['#/progress', ['#/home']],
      ['#/progress?review', ['#/home']],
      ['#/foundation/orientation/study', ['#/home']],
      ['#/account', []],
      ['#/courses?social', ['#/courses']],
      ['#/courses?foundation', ['#/courses']],
      ['#/courses?application', ['#/courses']],
    ]) {
      const items = breadcrumbItems(parseRoute(hash))
      assert.deepEqual(items.slice(0,-1).map(item => item.href), parents, hash)
      assert.equal(items.at(-1).href, undefined, 'current location is not a redundant link')
      for (const parent of parents) {
        if (parent === '#/home') assert.equal(parseRoute(parent).path, '/home')
        else assert.notEqual(parseRoute(parent).page, 'home', 'parent must not fall back to Home')
      }
    }
    const ja = breadcrumbItems(parseRoute('#/other-half/01'), { language:'ja' })
    assert.equal(ja[1].label, '日常のやりとり')
    assert.equal(ja[2].href, '#/other-half')
  } finally { await vite?.close() }
})
