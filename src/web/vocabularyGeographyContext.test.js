import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('./vocab-svg/lessons/Geography52Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson52.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-52.json',import.meta.url),'utf8')).clips
const groups=['landforms','spaces','water','coastal']
const covered=groups.flatMap(g=>[...source.match(new RegExp(`const ${g}=([^\\n]+)`))[1].matchAll(/'([^']+)'/g)].map(m=>m[1]))
test('30 terrain representations preserve exact course artwork keys and their original recordings',()=>{
 assert.equal(covered.length,30);assert.equal(new Set(covered).size,30)
 for(const term of covered){
  assert.ok(registry.includes(`'${term}':`)||registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[term][1],import.meta.url)).length>1000,term)
 }
})
test('The pier does not move when the water rises or falls; the selected geometry reinforces the main contrast',()=>{
 const dates=source.match(/export const coast52Pier=Object.freeze\(\{deckY:(\d+),postY:(\d+),highY:(\d+),lowY:(\d+)\}\)/).slice(1).map(Number)
 const [deck,bottom,high,low]=dates
 assert.ok(deck<high&&high<low&&low<bottom)
 assert.match(source,/kind==='high tide'\?highY:lowY/)
 assert.match(source,/Broad, flat land raised above its surroundings/)
 assert.match(source,/A chain of connected mountains/)
 assert.match(source,/Floating ice, mostly below the surface/)
})
