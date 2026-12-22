import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { foundationReading } from '../src/course/foundations-en.js'
import studyMessages from '../src/course/locales/foundationStudy.js'
import { parseRoute, emptyLearning } from '../src/web/learning.js'
import { LANGUAGE_KEY } from '../src/web/locale.js'
import { allIpaSounds } from '../src/web/ipaSounds.js'
import { ORIENTATION_RESPONSE_KEY } from '../src/web/orientationProfile.js'
import { DEFAULT_PLAN, PLAN_RESPONSE_KEY, serializeStudyPlan } from '../src/web/studyPlan.js'
import planningMessages from '../src/web/locales/foundationPlanning.js'
import practiceMessages from '../src/web/locales/foundationPractice.js'
import twisterMessages from '../src/web/locales/foundationTwisters.js'
import navigationMessages from '../src/web/locales/supportNavigation.js'

const scripts = { zh: /\p{Script=Han}/u, ko: /\p{Script=Hangul}/u, ne: /\p{Script=Devanagari}/u }
const articleIds = ['orientation', 'how-it-works', 'letters', 'write', 'sounds']

test('each foundation article has translated headings, explanations, and example notes', () => {
  for (const [language, script] of Object.entries(scripts)) {
    const messages = { ...navigationMessages[language], ...studyMessages[language] }
    for (const id of articleIds) {
      const { title, subtitle, sections } = foundationReading[id]
      const keys = [title, subtitle, ...sections.flatMap(section => [
        section.title,
        ...section.paragraphs,
        ...(section.items ?? []),
        ...(section.examples ?? []).map(([, explanation]) => explanation),
      ])]
      for (const key of keys) assert.match(messages[key] ?? '', script, `${language}, ${id}: ${key}`)
    }
    const referenceSounds = allIpaSounds.filter(({ ipa }) => !['ɝ', 'ɚ'].includes(ipa))
    for (const { clue } of referenceSounds) {
      assert.match(practiceMessages[language][clue] ?? '', script, `${language}: ${clue}`)
    }
  }
})

test('saved support languages render in Orientation and Level Zero Study and Practice', { timeout: 60_000 }, async () => {
  const previousWindow = globalThis.window
  let language = 'zh'
  globalThis.window = {
    location: { origin: 'http://localhost' },
    localStorage: { getItem: key => key === LANGUAGE_KEY ? language : null },
  }
  let vite
  try {
    vite = await createServer({ appType: 'custom', server: { middlewareMode: true }, logLevel: 'error' })
    const { default: Foundation } = await vite.ssrLoadModule('/src/web/Foundation.jsx')
    const { LanguageProvider } = await vite.ssrLoadModule('/src/web/Language.jsx')
    const { twisterCards } = await vite.ssrLoadModule('/src/web/twisterCollection.js')
    const { TongueTwisterStudy, TongueTwisterPractice } = await vite.ssrLoadModule('/src/web/TongueTwisters.jsx')
    const { default: AlphabetRecognition } = await vite.ssrLoadModule('/src/web/AlphabetRecognition.jsx')
    const { default: HandwritingWorksheets } = await vite.ssrLoadModule('/src/web/HandwritingWorksheets.jsx')
    const { default: IpaReference } = await vite.ssrLoadModule('/src/web/IpaReference.jsx')
    const { default: OrientationPractice } = await vite.ssrLoadModule('/src/web/OrientationPractice.jsx')
    const { default: StudyPlan } = await vite.ssrLoadModule('/src/web/StudyPlan.jsx')

    const renderWithLang = (element) => renderToStaticMarkup(createElement(LanguageProvider, null, element))
    const render = (id, mode, learning = emptyLearning) => renderWithLang(
      createElement(Foundation, { route: parseRoute(`#/foundation/${id}/${mode}`), learning }),
    )
    const lazyPracticeViews = {
      orientation: (learning) => createElement(OrientationPractice, { learning, update: () => {} }),
      'how-it-works': (learning) => createElement(StudyPlan, { learning, update: () => {} }),
      letters: () => createElement(AlphabetRecognition),
      write: () => createElement(HandwritingWorksheets),
      sounds: () => createElement(IpaReference, { mode: 'practice' }),
      'tongue-intro': () => createElement(TongueTwisterPractice),
    }
    const practicePrompts = {
      orientation: 'Where do you want to speak English?',
      'how-it-works': 'Make a plan you can actually keep.',
      letters: 'ALPHABET · RECOGNITION',
      write: 'Choose a worksheet, print it, and practise on paper.',
      sounds: 'Listen. Say. Compare.',
      'tongue-intro': 'Practice the words and short phrases',
    }
    const saved = { ...emptyLearning, responses: {
      [ORIENTATION_RESPONSE_KEY]: JSON.stringify({ v: 1, context: ['friends', 'travel'], goal: 'connect', voice: 'warm', friction: 'words' }),
      [PLAN_RESPONSE_KEY]: serializeStudyPlan(DEFAULT_PLAN),
    } }

    const unifiedOrientationTitles = { zh: '开始之前', ko: '시작하기 전에', ne: 'सुरु गर्नुअघि' }

    for (const [locale, script] of Object.entries(scripts)) {
      language = locale
      const messages = {
        ...navigationMessages[locale], ...studyMessages[locale], ...twisterMessages[locale],
        ...practiceMessages[locale], ...planningMessages[locale],
      }
      for (const [id, prompt] of Object.entries(practicePrompts)) {
        const isUnifiedOrientation = id === 'orientation' || id === 'how-it-works'
        const section = id === 'tongue-intro' ? 'Why tongue twisters?' : foundationReading[id].sections[0].title
        const studyDesc = `${locale}, ${id}, study`
        const studyHtml = id === 'tongue-intro'
          ? `${render(id, 'study')}${renderWithLang(createElement(TongueTwisterStudy))}`
          : render(id, 'study')
        assert.ok(studyHtml.includes(`lang="${locale}"`), studyDesc)
        if (isUnifiedOrientation) {
          assert.match(unifiedOrientationTitles[locale], script, studyDesc)
          assert.ok(studyHtml.includes(unifiedOrientationTitles[locale]), `${studyDesc}: missing unified Orientation heading`)
          assert.ok(studyHtml.includes('og-world-svg'), `${studyDesc}: missing world accent map`)
          assert.ok(studyHtml.includes('og-friction-stage'), `${studyDesc}: missing interactive friction visual`)
        } else {
          assert.match(messages[section] ?? '', script, `${studyDesc}: ${section}`)
          assert.ok(studyHtml.includes(messages[section]), `${studyDesc}: missing ${section}`)
        }

        const practiceDesc = `${locale}, ${id}, practice`
        assert.match(messages[prompt] ?? '', script, `${practiceDesc}: ${prompt}`)
        const practiceHtml = renderWithLang(lazyPracticeViews[id](emptyLearning))
        assert.ok(practiceHtml.includes(messages[prompt]), `${practiceDesc}: missing ${prompt}`)
      }
      for (const { whyEn } of twisterCards) assert.match(twisterMessages[locale][whyEn] ?? '', script, `${locale}: ${whyEn}`)
      assert.ok(renderWithLang(createElement(TongueTwisterStudy)).includes('I scream, you scream, we all scream for ice cream.'))
      const orientation = renderWithLang(createElement(OrientationPractice, { learning: saved, update: () => {} }))
      assert.ok(orientation.includes('Hey, how have you been?'))
      for (const key of ['conversations with people', 'while travelling', 'connect with people naturally']) {
        assert.ok(orientation.includes(messages[key]), `${locale}: saved Orientation response ${key}`)
      }
      assert.ok(renderWithLang(createElement(StudyPlan, { learning: saved, update: () => {} })).includes(messages['Your plan is saved']))
    }
  } finally {
    await vite?.close()
    if (previousWindow === undefined) delete globalThis.window
    else globalThis.window = previousWindow
  }
})
