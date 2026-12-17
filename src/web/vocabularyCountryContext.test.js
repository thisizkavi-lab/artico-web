import assert from 'node:assert/strict'
import test from 'node:test'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { countries,placePhrases,placeWords } from './vocabularyLesson01.js'
import { placesContext } from './vocabularyCountryContext.js'

test('eight native place entries keep their exact authored text/recording with contextual examples and hidden-answer hints',()=>{
  const terms=[...placeWords,...placePhrases]
  assert.deepEqual(Object.keys(placesContext),terms.map(x=>x.en))
  const index=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-01.json',import.meta.url))).clips
  for (const {en,ja} of terms) {
    const example=placesContext[en]
    assert.ok(example.example&&example.hint&&ja,en)
    assert.ok(index[en]?.[1]?.endsWith('.mp3'),en)
  }
})

test('only the 34 exact course flag codes use the native pack, with recorded source integrity and real aspect ranges',()=>{
  const folder=new URL('../../public/assets/vocabulary/course-flags-native/',import.meta.url)
  const rows=readFileSync(new URL('provenance.tsv',folder),'utf8').trim().split('\n').slice(1).map(line=>line.split('\t'))
  assert.deepEqual(rows.map(x=>x[0]),countries.map(x=>x.code).sort())
  const ratios=new Map(rows.map(([id,ratio,source,digest])=>{
    assert.equal(source,`https://flagcdn.com/${id}.svg`)
    assert.equal(createHash('sha256').update(readFileSync(new URL(id+'.svg',folder))).digest('hex'),digest)
    return [id,Number(ratio)]
  }))
  assert.equal(ratios.get('ar'),1.6)
  assert.equal(ratios.get('ca'),2)
  assert.equal(ratios.get('gb'),2)
  assert.equal(ratios.get('us'),1.9)
  assert.ok(ratios.get('np')<1)
})
