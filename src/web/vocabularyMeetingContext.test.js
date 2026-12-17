import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {meeting40Motion,interrupt40Pose,timer40Pose} from './vocab-svg/lessons/meeting40Motion.js'
const source=await readFile(new URL('./vocab-svg/lessons/Meeting40Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson40.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-40.json',root),'utf8'))
const docs=[...source.matchAll(/^ (?:'([^']+)'|([\w ]+)):\{heading:/gm)].map(m=>m[1]||m[2])
const contrasts=[...source.match(/^const scenes=\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
test('14 contextual meeting scenes and two timed studies retain exact source art keys and indexed pronunciations',async()=>{
 assert.equal(new Set([...docs,...contrasts]).size,14)
 assert.match(registry,/Object\.entries\(meeting40Motion\)\.map/)
 assert.match(registry,/RoutineCanvas scene=\{scene\} still=\{still\}/)
 for(const term of [...docs,...contrasts,...Object.keys(meeting40Motion)]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('The actual drawn motion begins the second speech before the first stops',()=>{
 const first=interrupt40Pose(1.0),overlap=interrupt40Pose(1.67),cut=interrupt40Pose(2.1),held=interrupt40Pose(meeting40Motion.interrupt.poster)
 assert.ok(first.a&&!first.b)
 assert.ok(overlap.a&&overlap.b&&overlap.aMouth>0&&overlap.bMouth>0)
 assert.ok(!cut.a&&cut.b&&cut.cut&&cut.aMouth===0)
 assert.ok(held.cut&&held.taking&&!held.a&&!held.b)
})
test('The timer stops at zero with three slides still unexplored and speaking stopped',()=>{
 const moving=timer40Pose(1.71),late=timer40Pose(3.31),ended=timer40Pose(meeting40Motion['run out of time'].poster)
 assert.deepEqual([moving.rest,late.rest,ended.rest],[2,1,0])
 assert.deepEqual([ended.current,ended.total,ended.remaining],[2,5,3])
 assert.ok(late.speaking&&!ended.speaking&&ended.mouth===0)
 assert.equal(Math.max(0,timer40Pose(5.1).rest),0)
})
