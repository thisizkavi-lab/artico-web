import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('./vocab-svg/lessons/Environment53Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson53.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-53.json',import.meta.url),'utf8')).clips
const terms=['climate','supply','responses','populations'].flatMap(g=>[...source.match(new RegExp(`const ${g}=([^\\n]+)`))[1].matchAll(/'([^']+)'/g)].map(m=>m[1]))
test('20 context art variants preserve their exact vocabulary keys and untouched original pronunciation clips',()=>{
 assert.equal(terms.length,20);assert.equal(new Set(terms).size,20)
 for(const word of terms){
  assert.ok(registry.includes(`'${word}':`)||registry.includes(`  ${word}:`),word)
  assert.ok(clips[word],word)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[word][1],import.meta.url)).length>1000,word)
 }
})
test('Environmental comparisons keep processes, example roles and scientific categories distinct',()=>{
 assert.match(source,/Gas, not visible smoke/)
 assert.match(source,/absorb and re-emit heat/)
 assert.match(source,/Earth’s average surface temperature/)
 assert.match(source,/Other ways to supply energy instead/)
 assert.match(source,/Examples with lower environmental impact/)
 assert.match(source,/Energy sources that nature replenishes/)
 assert.match(source,/Still alive but at serious risk/)
 assert.match(source,/None alive anywhere/)
 assert.match(source,/Illustrative species/)
})
