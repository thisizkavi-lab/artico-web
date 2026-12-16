import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Fruit29Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson29.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-29.json',root),'utf8'))
const names=[...source.match(/fruit29IllustratedTerms=Object\.freeze\(\[(.+)\]\)/)[1].matchAll(/'([^']+)'/g)].map(v=>v[1])

test('13 distinct fruit and dried-food illustration keys keep their individually indexed recordings',async()=>{
 assert.equal(names.length,13)
 assert.equal(names.length,new Set(names).size)
 assert.match(registry,/Object\.fromEntries\(fruit29IllustratedTerms\.map\(kind/)
 for(const term of names){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Currant retains both senses and same golden grape art does not make names artificially exclusive',()=>{
 assert.match(source,/t="Fresh berry"/)
 assert.match(source,/t="Small dried grape"/)
 assert.match(source,/amber=kind!=='raisin',tone=amber\?'gold':'dark'/)
 assert.match(source,/These names can overlap/)
 assert.match(source,/fuzzy\?'Fuzzy skin':'Smooth skin'/)
})
