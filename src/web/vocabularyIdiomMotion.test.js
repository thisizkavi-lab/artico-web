import test from 'node:test'
import assert from 'node:assert/strict'
import { deadlinePose, skipPose, idiomMotionScenes } from './vocab-svg/lessons/idiomMotionScenes.js'

test('the puzzle seats in its exact original edges less than half a second before zero',()=>{
 assert.ok(deadlinePose(2.5).x>358)
 assert.equal(deadlinePose(2.5).completion,false)
 const done=deadlinePose(2.71)
 assert.deepEqual([done.x-5,done.y+4,done.tilt],[353,217,0])
 assert.ok(done.completion&&done.time>0&&done.time<.5)
 assert.equal(deadlinePose(3.05).time,0)
})
test('two grounded failed passes precede successive correctly timed rope clearances',()=>{
 assert.equal(skipPose(.60).stage,'first snag')
 assert.equal(skipPose(.60).lift,0)
 assert.equal(skipPose(1.54).stage,'second snag')
 assert.equal(skipPose(1.54).lift,0)
 for(let i=0;i<3;i++){
  const lifted=skipPose(1.91+(.5+i)*.74)
  assert.equal(lifted.stage,'rhythm')
  assert.ok(lifted.lift>38&&lifted.center>332)
 }
 assert.equal(skipPose(1.91+.74).lift,0)
 assert.ok(Math.abs(skipPose(.9899).center-skipPose(.9901).center)<.2)
 assert.ok(Math.abs(skipPose(1.9099).center-skipPose(1.9101).center)<.2)
})

test('every scene actually draws its setup, contact, result and reset',()=>{
 const ctx={save(){},restore(){},fillText(){}}
 const gfx={c:ctx,grad:()=>{},box(){},line(){},fill(){},oval(){},
  group:(_x,_y,_r,paint)=>paint(),fade:(_a,paint)=>paint()}
 for(const scene of Object.values(idiomMotionScenes))
  for(let time=0;time<scene.duration;time+=.17)assert.doesNotThrow(()=>scene.draw(gfx,time))
})
