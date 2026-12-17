import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Industries36Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson36.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-36.json',root),'utf8'))
const dept=[...source.matchAll(/^ '([^']+)':\{group:/gm)].map(m=>m[1])
const sector=[...source.match(/^const sectorTerms=\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])

test('All 16 linked example departments and 15 broader industry concepts preserve exact original recordings',async()=>{
 assert.equal(dept.length,16)
 assert.equal(sector.length,15)
 assert.equal(new Set([...dept,...sector]).size,31)
 assert.match(registry,/Object\.fromEntries\(industries36Terms\.map\(kind/)
 for(const term of [...dept,...sector]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Industry scope, planning money, recording transactions, and incoming vs outgoing business roles are separate',()=>{
 assert.match(source,/Plans how company money is used/)
 assert.match(source,/Records what was paid/)
 assert.match(source,/A sector of organizations and services/)
 assert.match(source,/Orders parts from suppliers/)
 assert.match(source,/Takes customer orders/)
 assert.match(source,/Tests a prototype before making it/)
 assert.match(source,/Assembles products in batches/)
 assert.match(source,/<CompanyMap group=\{d\.group\}/)
})
