import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Jobs34Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson34.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-34.json',root),'utf8'))
const names=[...source.match(/jobs34IllustratedTerms=Object\.freeze\(\[(.+)\]\)/)[1].matchAll(/'([^']+)'/g)].map(v=>v[1])

test('28 occupational comparisons preserve their individually named illustration and audio keys',async()=>{
 assert.equal(names.length,28)
 assert.equal(names.length,new Set(names).size)
 assert.match(registry,/Object\.fromEntries\(jobs34IllustratedTerms\.map\(kind/)
 for(const term of names){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('The business roles, model rota, and pay examples compare equal contexts rather than stereotypes',()=>{
 assert.match(source,/She leads the project/)
 assert.match(source,/He leads the project/)
 assert.equal((source.match(/title="Harbor Café"/g)||[]).length,2)
 assert.match(source,/title="One example week"/)
 assert.match(source,/Pay per hour/)
 assert.match(source,/Set monthly pay/)
 assert.match(source,/\['Rate','\$20 \/ hour'\],\['Hours worked','5'\],\['Pay example','\$100'\]/)
})
