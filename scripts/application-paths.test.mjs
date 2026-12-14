import assert from 'node:assert/strict'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { parseRoute } from '../src/web/learning.js'

const courses = [
  ['interviews', 'JobsCourse', 18], ['presentations', 'PresentationCourse', 20],
  ['academic', 'AcademicCourse', 32], ['ideas', 'IdeasCourse', 30],
  ['reading', 'ReadingCourse', 0], ['writing', 'WritingStudio', 0],
]

async function renderer(t) {
  const old = globalThis.window
  const values = new Map()
  globalThis.window = { localStorage: {
    getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value),
  } }
  t.after(() => {
    if (old === undefined) delete globalThis.window
    else globalThis.window = old
  })
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  t.after(() => vite.close())
  const load = file => vite.ssrLoadModule('/src/web/' + file + '.jsx')
  const { LanguageProvider } = await load('Language')
  const { findCourseLessons } = await load('ApplicationCourseHeader')
  return {
    findCourseLessons,
    render: async (file, path, language) => {
      values.set('artico.explanation-language.v1', language)
      const { default: Screen } = await load(file)
      return renderToStaticMarkup(createElement(LanguageProvider, null,
        createElement(Screen, { route: parseRoute('#/application/' + path), learning: { responses: {} }, update() {} })))
    },
  }
}

test('Application homes have a next action, original artwork, and direct lesson routes', async t => {
  const { render } = await renderer(t)
  for (const [id, file, count] of courses) {
    for (const lang of ['en', 'ja']) {
      const html = await render(file, id, lang)
      const where = id + ' in ' + lang
      assert.ok(html.includes('data-track="' + id + '"'), where)
      assert.ok(html.includes('<svg class="track-art"'), where)
      assert.ok(html.includes('class="ac-primary" href="#/application/' + id + '/'), where)
      if (!count) {
        assert.ok(html.includes('class="ac-links is-grid"'), where)
        continue
      }
      assert.equal(html.match(/role="tab"/g)?.length, 2, where)
      assert.equal(html.match(/role="tabpanel"/g)?.length, 2, where)
      assert.equal(html.match(/type="search"/g)?.length, 1, where)
      assert.ok(html.includes('<details open="">'), where + ' opens the next lesson group')
      const links = [...html.matchAll(/class="ac-(lesson|practice)-link" href="([^"]+)"/g)]
      assert.equal(links.length, count * 2, where)
      const lessonIds = new Set()
      for (let i = 0; i < links.length; i += 2) {
        const study = parseRoute(links[i][2].replaceAll('&amp;', '&'))
        const practice = parseRoute(links[i + 1][2].replaceAll('&amp;', '&'))
        assert.equal(study.id, id)
        assert.equal(practice.id, id)
        assert.equal(study.mode, 'study')
        assert.equal(practice.mode, 'practice')
        assert.ok(study.lesson)
        assert.equal(study.lesson, practice.lesson)
        lessonIds.add(study.lesson)
      }
      assert.equal(lessonIds.size, count)
    }
  }
})

test('Lesson search accepts unpadded and full-width numbers, topics and lesson descriptions', async t => {
  const { findCourseLessons } = await renderer(t)
  const groups = [{ title: 'Interviews', items: [
    { number: '01', title: 'Preparing', description: 'Tell a story' },
    { number: '10', title: 'Questions', description: '質問する' },
  ] }]
  const numbers = query => findCourseLessons(groups, query).flatMap(g => g.items.map(i => i.number))
  for (const query of ['1', '０１', ' story ', 'PREPARING']) assert.deepEqual(numbers(query), ['01'])
  assert.deepEqual(numbers('質問'), ['10'])
  assert.deepEqual(numbers('Interviews'), ['01', '10'])
  assert.deepEqual(numbers('100'), [])
  assert.deepEqual(numbers(''), ['01', '10'])
})
