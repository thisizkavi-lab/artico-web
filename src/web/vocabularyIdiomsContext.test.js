import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {idioms41Motion,restart41Pose,goalpost41Pose} from './vocab-svg/lessons/idioms41Motion.js'
const source=await readFile(new URL('./vocab-svg/lessons/Idioms41Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson41.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-41.json',root),'utf8'))
const words=[...source.matchAll(/^ '([^']+)':\{(?:title|top):/gm)].map(m=>m[1])
test('19 business idiom meanings and both motions use the preserved exact vocabulary audio keys',async()=>{
 assert.equal(new Set(words).size,19)
 assert.match(registry,/Object\.entries\(idioms41Motion\)\.map/)
 assert.match(registry,/RoutineCanvas scene=\{scene\} still=\{still\}/)
 for(const term of [...words,...Object.keys(idioms41Motion)]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('The test piece cannot fit and the visible team goes back to its previous first step',()=>{
 const start=restart41Pose(.3),trial=restart41Pose(1.7),back=restart41Pose(idioms41Motion['back to square one'].poster)
 assert.deepEqual([start.step,trial.step,back.step],[1,2,1])
 assert.ok(trial.hit&&trial.sample>trial.opening)
 assert.ok(!back.hit&&back.fallback&&back.move===0)
})
test('The original target is physically moved before the final original unit is complete',()=>{
 const start=goalpost41Pose(.97),slide=goalpost41Pose(1.97),newTarget=goalpost41Pose(2.4),complete=goalpost41Pose(3.5)
 assert.deepEqual([start.target,slide.target,newTarget.target,complete.target],[5,5,8,8])
 assert.deepEqual([start.packed,slide.packed,newTarget.packed,complete.packed],[4,4,4,5])
 assert.ok(slide.marker>5&&slide.marker<8&&slide.grabbed)
 assert.ok(complete.packed===complete.original&&complete.packed<complete.revised)
})
