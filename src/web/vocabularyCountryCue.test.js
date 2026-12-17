import assert from 'node:assert/strict'
import test from 'node:test'
import { countryFlagClue,countryRegions,inCountryRegion } from './vocabularyCountryCue.js'
import { countryPracticeGroups } from './vocabularyCountryPractice.js'
import { countries } from './vocabularyLesson01.js'

test('country flags have useful non-answer descriptions, keeping original IDs and audio',()=>{
  const groups=countryPracticeGroups()
  assert.equal(countries.length,34)
  assert.equal(groups.flatMap(g=>g.items).length,76)
  for(const item of countries) {
    const clue=countryFlagClue(item.code)
    assert.ok(clue.length>20,item.country)
    assert.ok(!clue.toLowerCase().includes(item.country.toLowerCase()),item.country)
    assert.equal(groups[0].items.find(w=>w.flag===item.code).audioKey,item.country)
    assert.equal(groups[1].items.find(w=>w.flag===item.code).audioKey,item.country+'. '+item.nationality)
  }
  assert.equal(countryFlagClue('no-such-flag'),'')
})

test('regions preserve both transcontinental entries and do not hide any rows by default',()=>{
  const all=countryPracticeGroups().flatMap(g=>g.items)
  assert.equal(all.filter(w=>inCountryRegion(w,'all')).length,76)
  for(const region of ['europe','asia']) {
    const terms=all.filter(w=>inCountryRegion(w,region)).map(w=>w.term)
    for (const w of ['Russia','Russian','Turkey','Turkish']) assert.ok(terms.includes(w),w)
    assert.ok(!terms.includes('Argentina'))
  }
  for (const lang of ['en','ja','ne','zh','ko']) {
    assert.deepEqual(countryRegions(lang).options.map(x=>x.id),['all','americas','europe','africa','asia','oceania'])
    assert.ok(countryRegions(lang).control[0])
  }
})
