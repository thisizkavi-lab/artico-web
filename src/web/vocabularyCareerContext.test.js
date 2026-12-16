import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const source=await readFile(new URL('./vocab-svg/lessons/Career39Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson39.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-39.json',root),'utf8'))
const terms=[...source.matchAll(/^ (?:'([^']+)'|([\w ]+)):\{labels:/gm)].map(m=>m[1]||m[2])
test('26 exact career and work examples use new contextual art with indexed source audio untouched',async()=>{
 assert.equal(new Set(terms).size,26)
 assert.match(registry,/Object\.fromEntries\(career39Terms\.map/)
 for(const term of terms){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Career pictures use workplace roles, shared meanings, and literal workplace actions rather than rebuses',()=>{
 assert.match(source,/Same person · more responsibility/)
 assert.match(source,/The business removes one job/)
 assert.match(source,/I’ve decided to leave/)
 assert.match(source,/^ 'take on someone':\{(.+)\},[\s\S]*^ 'take someone on':\{\1\}/m)
 assert.match(source,/^ 'up to your ears':\{(.+)\},[\s\S]*^ 'up to your eyeballs':\{\1\}/m)
 assert.match(source,/Replace the shop sign/)
 assert.match(source,/Attach the sign/)
})
