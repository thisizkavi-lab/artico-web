import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'

const source=await readFile(new URL('./vocab-svg/lessons/Law27Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson27.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-27.json',root),'utf8'))
const names=[...source.match(/^const sourceKeys=\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(v=>v[1])

test('Lesson 27 contextual stills replace 26 exact artwork entries and leave their original recordings intact',async()=>{
 assert.equal(names.length,26)
 assert.equal(new Set(names).size,26)
 assert.match(registry,/Object\.fromEntries\(law27IllustratedTerms\.map\(kind/)
 for(const term of names){
  assert.ok(registry.includes(`'${term}':`),term)
  assert.ok(clips[term],term)
  const data=await readFile(new URL(clips[term][1],root))
  assert.ok(data.length>1000,term)
 }
})
test('The same neutral character appears in both verdict states; the emergency artwork is a geographic example',()=>{
 assert.match(source,/const process=kind\.startsWith\('find somebody'\), neg=kind\.endsWith\('not guilty'\)/)
 assert.match(source,/Person x=\{73\} y=\{114\} index=\{1\}/)
 assert.match(source,/neg\?\['Charge not proved'\]:\['Charge proved'\]/)
 assert.match(source,/U\.S\. emergency/)
 assert.doesNotMatch(source,/tel:|mailto:|fetch\(/i)
})
