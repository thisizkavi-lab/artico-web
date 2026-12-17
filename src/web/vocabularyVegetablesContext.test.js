import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Vegetables30Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson30.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-30.json',root),'utf8'))
const names=[...source.match(/vegetables30IllustratedTerms=Object\.freeze\(\[(.+)\]\)/)[1].matchAll(/'([^']+)'/g)].map(v=>v[1])

test('10 close vegetable contrasts use established art keys and independently indexed original audio',async()=>{
 assert.equal(names.length,10)
 assert.equal(names.length,new Set(names).size)
 assert.match(registry,/Object\.fromEntries\(vegetables30IllustratedTerms\.map\(kind/)
 for(const term of names){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Crosscut and leaf drawings cue physical differences rather than rigid color names',()=>{
 assert.match(source,/data-vegetables30-head=\{dense\?'dense':'branched'\}/)
 assert.match(source,/data-vegetables30-stem="ribbed"/)
 assert.match(source,/data-vegetables30-stem="slender"/)
 assert.match(source,/data-vegetables30-cavity="visible"/)
 assert.match(source,/A loose-leaf example/)
})
