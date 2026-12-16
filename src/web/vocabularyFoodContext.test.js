import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Food28Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson28.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-28.json',root),'utf8'))
const names=[...source.match(/food28IllustratedTerms=Object\.freeze\(\[(.+)\]\)/)[1].matchAll(/'([^']+)'/g)].map(v=>v[1])

test('13 recognizable food contexts map to exact existing renderer and recording keys',async()=>{
 assert.equal(names.length,13)
 assert.equal(names.length,new Set(names).size)
 assert.match(registry,/Object\.fromEntries\(food28IllustratedTerms\.map\(kind/)
 for(const term of names){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Anatomical highlights use one matched roast and common seafood names deliberately overlap',()=>{
 assert.match(source,/which=\{kind\}/)
 assert.match(source,/data-cut="breast"/)
 assert.match(source,/data-cut="leg"/)
 assert.match(source,/prawn\|\|shrimp/)
 assert.match(source,/data-food28-cue="same-crustacean"/)
 assert.match(source,/Names overlap across regions/)
})
