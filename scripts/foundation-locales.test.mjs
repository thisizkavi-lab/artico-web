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

test('saved support languages render in Orientation and Level Zero Study and Practice', { timeout: 30_000 }, async () => {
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

    const render = (id, mode, learning = emptyLearning) => renderToStaticMarkup(createElement(
      LanguageProvider, null, createElement(Foundation, { route: parseRoute(`#/foundation/${id}/${mode}`), learning }),
    ))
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

    for (const [locale, script] of Object.entries(scripts)) {
      language = locale
      const messages = {
        ...navigationMessages[locale], ...studyMessages[locale], ...twisterMessages[locale],
        ...practiceMessages[locale], ...planningMessages[locale],
      }
      for (const [id, prompt] of Object.entries(practicePrompts)) {
        const section = id === 'tongue-intro' ? 'Why tongue twisters?' : foundationReading[id].sections[0].title
        for (const [mode, key] of [['study', section], ['practice', prompt]]) {
          const description = `${locale}, ${id}, ${mode}`
          assert.match(messages[key] ?? '', script, `${description}: ${key}`)
          const html = render(id, mode)
          assert.ok(html.includes(`lang="${locale}"`), description)
          assert.ok(html.includes(messages[key]), `${description}: missing ${key}`)
        }
      }
      for (const { whyEn } of twisterCards) assert.match(twisterMessages[locale][whyEn] ?? '', script, `${locale}: ${whyEn}`)
      assert.ok(render('tongue-intro', 'study').includes('I scream, you scream, we all scream for ice cream.'))
      const orientation = render('orientation', 'practice', saved)
      assert.ok(orientation.includes('Hey, how have you been?'))
      for (const key of ['conversations with people', 'while travelling', 'connect with people naturally']) {
        assert.ok(orientation.includes(messages[key]), `${locale}: saved Orientation response ${key}`)
      }
      assert.ok(render('how-it-works', 'practice', saved).includes(messages['Your plan is saved']))
    }
  } finally {
    await vite?.close()
    if (previousWindow === undefined) delete globalThis.window
    else globalThis.window = previousWindow
  }
})
