import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { countryPracticeGroups } from './vocabularyCountryPractice.js'

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url)))
const normal = term => term.toLowerCase().trim().replace(/^the /, '')

test('country practice keeps all authored countries, demonyms, place terms and source-catalog variants', () => {
  const groups = countryPracticeGroups()
  assert.deepEqual(groups.map(group=>group.items.length), [34,34,6,2])
  assert.equal(new Set(groups.map(group=>group.id)).size, 4)
  const answers = groups.flatMap(group=>group.items)
  assert.equal(new Set(answers.map(item=>normal(item.term))).size, 76)
  const aliases = new Set(answers.flatMap(item =>
    [item.term, ...item.term.split(/\s*\/\s*/)].map(normal)))
  const catalog = json('./vocabularyCatalog.json').topics[0]
  const original = [...catalog.core, ...catalog.extra, ...catalog.variants]
  assert.equal(original.length, 66)
  for (const term of original) assert.ok(aliases.has(normal(term)), term)
  for (const item of answers) assert.ok(item.ja && item.audioKey, item.term)
  assert.equal(groups[0].items.find(item=>item.flag==='np').term, 'Nepal')
  assert.equal(groups[1].items.find(item=>item.flag==='np').term, 'Nepali')
})

test('all 76 practice items play real original clips; demonym clips preserve the paired introduction', () => {
  const groups = countryPracticeGroups()
  const { clips } = json('../../public/audio/artico-course/v1/index/vocab-01.json')
  for (const item of groups.flatMap(group=>group.items)) {
    assert.ok(Object.hasOwn(clips,item.audioKey), item.audioKey)
    const file = new URL('../../public/audio/artico-course/v1/' + clips[item.audioKey][1], import.meta.url)
    assert.ok(readFileSync(file).length > 1000, item.audioKey)
  }
  for (const item of groups[1].items) {
    assert.equal(item.audioPaired, true)
    assert.equal(item.audioKey, item.note + '. ' + item.term)
  }
})
