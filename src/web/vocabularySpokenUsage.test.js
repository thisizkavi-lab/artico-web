import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { pathToFileURL } from 'node:url'

const organized = JSON.parse(readFileSync(new URL('./vocabularyOrganized.json', import.meta.url), 'utf8'))
const audioBase = new URL('../../public/audio/artico-course/v1/', import.meta.url)

const SCRIPT_RE = {
  ja: /[\u3040-\u30ff\u4e00-\u9fff]/,
  zh: /[\u4e00-\u9fff]/,
  ko: /[\uac00-\ud7af]/,
  ne: /[\u0900-\u097f]/,
}

const SKIP_HEADINGS = new Set(['5:colors', '14:body, parts of'])

test('All 76 Vocabulary lessons (L03-L78) have complete, clean flip-back spoken usage modules', async () => {
  let totalChecked = 0
  for (const lesson of organized.lessons) {
    const n = lesson.sourceLesson
    const pad = String(n).padStart(2, '0')
    const modUrl = new URL(`./vocab-usage/lesson${pad}.js`, import.meta.url)
    assert.ok(existsSync(modUrl), `Missing vocab-usage/lesson${pad}.js`)
    const mod = await import(pathToFileURL(modUrl.pathname).href)
    const table = mod.default || mod
    const expectedTerms = [...new Set(
      lesson.groups.flatMap((g) => g.items.map((x) => x[0])).filter((t) => !SKIP_HEADINGS.has(`${n}:${t}`)),
    )]

    for (const term of expectedTerms) {
      const entry = table[term]
      assert.ok(entry, `L${pad} missing usage entry for "${term}"`)
      assert.equal(typeof entry.spoken, 'string', `L${pad}:${term} spoken must be string`)
      assert.equal(typeof entry.highlight, 'string', `L${pad}:${term} highlight must be string`)
      assert.ok(
        entry.spoken.toLowerCase().includes(entry.highlight.toLowerCase()),
        `L${pad}:${term} highlight "${entry.highlight}" not found in "${entry.spoken}"`,
      )
      for (const field of ['spoken', 'highlight', 'cue', 'ja', 'zh', 'ko', 'ne']) {
        const val = entry[field]
        assert.ok(typeof val === 'string' && val.trim().length > 0, `L${pad}:${term} missing ${field}`)
        assert.ok(!/[\u2013\u2014]/.test(val), `L${pad}:${term}.${field} contains banned em/en dash`)
      }
      for (const [lang, re] of Object.entries(SCRIPT_RE)) {
        assert.ok(re.test(entry[lang]), `L${pad}:${term}.${lang} missing expected script characters`)
      }
      totalChecked++
    }
  }
  assert.equal(totalChecked, 3950, 'Expected all 3,950 visible vocabulary terms covered')
})

test('All 76 Vocabulary lessons (L03-L78) have dual-voice studio MP3 clips for every flip-back sentence', async () => {
  let totalClips = 0
  for (const lesson of organized.lessons) {
    const n = lesson.sourceLesson
    const pad = String(n).padStart(2, '0')
    const modUrl = new URL(`./vocab-usage/lesson${pad}.js`, import.meta.url)
    const mod = await import(pathToFileURL(modUrl.pathname).href)
    const table = mod.default || mod
    const idx = JSON.parse(readFileSync(new URL(`index/vocab-${pad}.json`, audioBase), 'utf8'))
    const clips = idx.clips || {}

    for (const [term, entry] of Object.entries(table)) {
      const baseKey = `usage::${term}`
      const base = clips[baseKey]
      const fem = clips[`${baseKey}__female`]
      const mal = clips[`${baseKey}__male`]
      assert.ok(base && fem && mal, `vocab-${pad} missing dual-voice usage clips for "${term}"`)
      assert.equal(base[0], entry.spoken, `vocab-${pad}:${term} base transcript mismatch`)
      assert.equal(fem[0], entry.spoken, `vocab-${pad}:${term} female transcript mismatch`)
      assert.equal(mal[0], entry.spoken, `vocab-${pad}:${term} male transcript mismatch`)
      assert.ok(statSync(new URL(fem[1], audioBase)).size > 1500, `vocab-${pad}:${term} female MP3 too small`)
      assert.ok(statSync(new URL(mal[1], audioBase)).size > 1500, `vocab-${pad}:${term} male MP3 too small`)
      totalClips += 2
    }
  }
  assert.ok(totalClips >= 7900, `Expected >= 7,900 dual-voice sentence clips, got ${totalClips}`)
})

test('All 76 Vocabulary SVG lesson modules stay unified without legacy muddy Context or RoutineCanvas overrides', () => {
  for (let n = 3; n <= 78; n++) {
    const pad = String(n).padStart(2, '0')
    const src = readFileSync(new URL(`./vocab-svg/lessons/lesson${pad}.jsx`, import.meta.url), 'utf8')
    assert.ok(!src.includes('RoutineCanvas'), `lesson${pad}.jsx must not import RoutineCanvas`)
    assert.ok(!/Context\s+from\s+['"]\.\/[A-Za-z0-9]+Context/.test(src), `lesson${pad}.jsx must not import legacy *Context override`)
  }
})
