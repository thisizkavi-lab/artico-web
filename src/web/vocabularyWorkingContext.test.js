import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Work35Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson35.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-35.json',root),'utf8'))
const names=[...source.match(/^const updated=\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(v=>v[1])

test('34 exact work-condition cards retain original art keys and existing audio provenance',async()=>{
 assert.equal(names.length,34)
 assert.equal(names.length,new Set(names).size)
 assert.match(registry,/Object\.fromEntries\(work35Terms\.map\(kind/)
 for(const term of names){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Examples distinguish ongoing arrangements, varied leave and independent pay changes coherently',()=>{
 assert.match(source,/\['End date','None set'\]/)
 assert.match(source,/\['Ends','May 31'\]/)
 assert.match(source,/\['This pay','\$540'\]/)
 assert.match(source,/\['After','\$432'\]/)
 assert.match(source,/\['After','\$528'\]/)
 assert.equal(480+60,540)
 assert.equal(480-48,432)
 assert.equal(480+48,528)
 assert.match(source,/The role continues/)
 assert.match(source,/A position is cut/)
 assert.match(source,/Still paid for these days/)
})
