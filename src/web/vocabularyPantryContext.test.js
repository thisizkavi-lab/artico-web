import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Pantry31Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson31.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-31.json',root),'utf8'))
const names=[...source.match(/pantry31IllustratedTerms=Object\.freeze\(\[(.+)\]\)/)[1].matchAll(/'([^']+)'/g)].map(v=>v[1])

test('20 culinary contrasts use established artwork entries and exact recording IDs',async()=>{
 assert.equal(names.length,20)
 assert.equal(names.length,new Set(names).size)
 assert.match(registry,/Object\.fromEntries\(pantry31IllustratedTerms\.map\(kind/)
 for(const term of names){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Cereal, frozen desserts and similar herbs are arranged to make sense contrasts visible',()=>{
 assert.match(source,/Grain sense/)
 assert.match(source,/Breakfast sense/)
 assert.match(source,/ice\|\|sorbet/)
 assert.match(source,/data-pantry31-dessert="same-scoops"/)
 assert.match(source,/Flat-leaf example with pointed lobes/)
 assert.match(source,/Leaf sprig with rounded lobes/)
})
