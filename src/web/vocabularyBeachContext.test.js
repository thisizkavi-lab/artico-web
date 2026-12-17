import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const source=readFileSync(new URL('./vocab-svg/lessons/Beach50Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson50.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-50.json',import.meta.url),'utf8')).clips
const terms=[...source.match(/export const beach50Terms=Object.freeze\(\[([\s\S]+?)\]\)/)[1].matchAll(/'([^']+)'/g)].map(r=>r[1])
test('15 precise beach illustrations keep each original renderer key and recording',()=>{
 assert.equal(terms.length,15);assert.equal(new Set(terms).size,15)
 for(const word of terms){
  assert.ok(registry.includes(`'${word}':`)||registry.includes(`  ${word}:`),word)
  assert.ok(clips[word],word)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[word][1],import.meta.url)).length>1000,word)
 }
})
test('The ocean/sea distinction, board postures, and wearable versus throwable equipment have intentionally different cues',()=>{
 assert.match(source,/\[1,-1\]\.map\(d=>/);assert.equal([...source.matchAll(/M11[3478] [0-9]{2,3} [0-9]+ [0-9]+ [0-9]+ [0-9]+(?: [0-9]+ [0-9]+)?'/g)].length,4)
 assert.match(source,/A vast connected body of salt water/)
 assert.match(source,/Often smaller and partly bordered by land/)
 assert.match(source,/Lying flat on a shorter board/)
 assert.match(source,/Standing on a longer board/)
 assert.match(source,/A floating ring that can be thrown/)
 assert.match(source,/One wearable kind of flotation device/)
 assert.match(source,/Tube reaches air; mask covers eyes and nose/)
})
