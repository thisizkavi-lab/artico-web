import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  GUIDES, LETTERS, CAPITAL_STROKES, SMALL_STROKES, getLetterStrokes, getStartPosition, strokeLabelPosition,
} from './handwritingStrokes.js'

test('handwriting animation has all 52 original letter forms and correct four guide heights', () => {
  assert.equal(LETTERS.length, 26)
  assert.deepEqual(GUIDES, [18, 60, 102, 144])
  for (const letter of LETTERS) {
    for (const form of ['capital', 'small']) {
      const strokes = getLetterStrokes(letter, form)
      assert.ok(Array.isArray(strokes) && strokes.length >= 1, letter + ' ' + form)
      assert.equal(strokes, form === 'small' ? SMALL_STROKES[letter.toLowerCase()] : CAPITAL_STROKES[letter])
      for (const stroke of strokes) {
        assert.match(stroke, /^M\s*\d+\s+\d+/, letter + ' ' + form + ' must specify pen down')
        assert.match(stroke, /[LACQZ]/, letter + ' ' + form + ' has no pen movement')
        assert.doesNotMatch(stroke, /[^MLACQZ0-9\s.\-]/, letter + ' ' + form + ' has unsupported SVG commands')
        const point = getStartPosition(stroke)
        assert.ok(point.every(Number.isFinite))
        assert.ok(point[0] >= 10 && point[0] <= 145 && point[1] >= 12 && point[1] <= 144)
      }
    }
  }
})

test('pen labels stay separate even when strokes begin at the same point', () => {
  for (const [glyph, paths] of Object.entries({...CAPITAL_STROKES, ...SMALL_STROKES})) {
    const starts = paths.map(getStartPosition)
    const labels = starts.map(([x, y], i) => strokeLabelPosition(glyph, i, x, y))
    labels.forEach(([x, y], i) => {
      assert.ok(x > 6 && x < 154 && y >= 0 && y < 162, glyph)
      for (const [u, v] of labels.slice(0, i)) {
        assert.ok(Math.hypot(x-u, y-v) > 12, glyph + ' has overlapping numbers')
      }
      for (const [u, v] of starts) {
        assert.ok(Math.hypot(x-u, y-v) > 9, glyph + ' has a number over a stroke start')
      }
    })
  }
})

test('the crossbar of A and the two arms of each K intersect exactly', () => {
  const points = path => [...path.matchAll(/[ML]([\d.]+) ([\d.]+)/g)].map(m => m.slice(1).map(Number))
  function liesOn([x, y], [x1, y1], [x2, y2]) {
    assert.equal((x-x1)*(y2-y1), (y-y1)*(x2-x1))
    assert.ok(x >= Math.min(x1,x2) && x <= Math.max(x1,x2))
    assert.ok(y >= Math.min(y1,y2) && y <= Math.max(y1,y2))
  }
  const [left, apex, right] = points(CAPITAL_STROKES.A[0])
  const [barLeft, barRight] = points(CAPITAL_STROKES.A[1])
  liesOn(barLeft, left, apex)
  liesOn(barRight, apex, right)
  assert.equal(barLeft[1], barRight[1])
  assert.equal(left[0] + right[0], 2 * apex[0])
  for (const [stem, arm, leg] of [CAPITAL_STROKES.K, SMALL_STROKES.k]) {
    liesOn(points(arm)[1], ...points(stem))
    liesOn(points(leg)[0], ...points(arm))
  }
})

test('lowercase bodies, tall letters, descenders and Q tail align with the rules', () => {
  const [top, middle, baseline, bottom] = GUIDES
  const radius = (baseline - middle) / 2
  const bowl = SMALL_STROKES.a[0]
  assert.ok(bowl.includes(`A${radius} ${radius}`))
  assert.equal(getStartPosition(bowl)[1], middle + radius)
  for (const letter of ['d', 'g', 'q']) assert.equal(SMALL_STROKES[letter][0], bowl)
  assert.equal(SMALL_STROKES.b[1], SMALL_STROKES.p[1])
  assert.equal(getStartPosition(SMALL_STROKES.d[1])[1], top)
  assert.equal(getStartPosition(SMALL_STROKES.a[1])[1], middle)
  assert.ok(SMALL_STROKES.a[1].endsWith(' ' + baseline))
  for (const letter of ['p','q','y']) assert.ok(SMALL_STROKES[letter].join(' ').includes(' ' + bottom))
  for (const path of [SMALL_STROKES.g[1], SMALL_STROKES.j[0]]) {
    const [, start, ry] = path.match(/L\d+ (\d+) A\d+ (\d+)/)
    assert.equal(Number(start) + Number(ry), bottom)
  }
  assert.equal(CAPITAL_STROKES.Q[0], CAPITAL_STROKES.O[0])
  assert.ok(CAPITAL_STROKES.Q[1].endsWith(' 114'))
})

test('writing lesson replaces video with SVG stroke-order animation, not a font-outline reveal', () => {
  const component = readFileSync(new URL('./HandwritingAnimator.jsx', import.meta.url), 'utf8')
  const page = readFileSync(new URL('./Foundation.jsx', import.meta.url), 'utf8')
  const english = readFileSync(new URL('../course/foundations-en.js', import.meta.url), 'utf8')
  const japanese = readFileSync(new URL('../course/locales/ja/02-foundations.md', import.meta.url), 'utf8')
  const cached = JSON.parse(readFileSync(new URL('../course/locales/ja/foundations.json', import.meta.url), 'utf8'))
  assert.match(page, /section\.id === 'write-model' && <HandwritingAnimator \/>/)
  assert.match(component, /getLetterStrokes/)
  assert.match(component, /className="hw-animator-stroke"/)
  assert.match(component, /pathLength=\{1\}/)
  assert.match(component, /aria-pressed=\{form === item.id\}/)
  assert.match(component, /setPlayRun/)
  assert.match(component, /getTotalLength/)
  assert.match(component, /getPointAtLength/)
  assert.match(component, /cancelAnimationFrame/)
  assert.doesNotMatch(english, /DnNqoEXoGdg/)
  assert.doesNotMatch(japanese, /DnNqoEXoGdg/)
  assert.equal(cached.write.sections.find(section => section.id === 'write-model').video, undefined)
  assert.match(page, /if \(id === 'write'\) return <HandwritingWorksheets \/>/)
})
