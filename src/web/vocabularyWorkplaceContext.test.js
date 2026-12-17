import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
const source=await readFile(new URL('./vocab-svg/lessons/Workplace43Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson43.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-43.json',root),'utf8'))
const terms=[...source.matchAll(/^ (?:'([^']+)'|([\w -]+)):\{heading:/gm)].map(m=>m[1]||m[2])
test('35 contextual skill visuals preserve original registered headwords and indexed pronunciations',async()=>{
 assert.equal(new Set(terms).size,35)
 assert.match(registry,/Object\.fromEntries\(workplace43Terms\.map/)
 for(const term of terms){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Work outcomes distinguish mode, accuracy, independent abilities, supportive teamwork and measurable detail',()=>{
 assert.match(source,/Measured: 32 cm','Written: 32 cm/)
 assert.match(source,/Same four orders completed/)
 assert.match(source,/20 minutes','?after:'12 minutes/)
 assert.match(source,/Mon 30','Tue 40','Wed 60/)
 assert.match(source,/t=\{\[4,3,12\]\[i\]\}/)
 assert.match(source,/Written: 73','?after:'Label: 37/)
 assert.match(source,/She can do the task on her own/)
 assert.match(source,/They work together on one task/)
})
