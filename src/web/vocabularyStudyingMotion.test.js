import test from 'node:test'
import assert from 'node:assert/strict'
import {studying24Motion,submissionPose} from './vocab-svg/lessons/studying24Motion.js'

test('the same deadline is crossed before or after the actual submission lands',()=>{
 const early=submissionPose('meet a deadline',1.76),lateStart=submissionPose('miss a deadline',2.08),late=submissionPose('miss a deadline',2.74)
 assert.equal(early.cutoff,late.cutoff)
 assert.equal(early.stamped,'11:59');assert.equal(early.status,'on-time')
 assert.equal(late.stamped,'12:01');assert.equal(late.status,'late')
 assert.equal(lateStart.clock,'12:00');assert.equal(lateStart.submitted,false)
 assert.deepEqual(early.position,late.position)
 assert.equal(submissionPose('meet a deadline',2.07).clock,'11:59')
 assert.equal(submissionPose('meet a deadline',3.02).stamped,'11:59')
})
test('the same paper is carried by a reachable hand until it settles in the same tray',()=>{
 for(const key of ['meet a deadline','miss a deadline']){
  for(let t=0;t<4.4;t+=.023){
   const p=submissionPose(key,t)
   assert.ok(Math.hypot(p.hand[0]-194,p.hand[1]-222)<=119,key+' '+t)
   if(p.approach>0&&p.approach<1)assert.ok(Math.hypot(p.hand[0]-p.position[0],p.hand[1]-p.position[1])<27)
  }
 }
})
test('the fixed deadline poster and both recordings of motion use valid paint timelines',()=>{
 const noop=()=>{}, c={fillText:noop},p={fill:noop,line:noop,box:noop,oval:noop,grad:()=>null,c,
 group:(_a,_b,_c,paint)=>paint(),fade:(_a,paint)=>paint()}
 assert.equal(submissionPose('deadline',1.4).clock,'12:00')
 for(const a of Object.values(studying24Motion))
  for(let t=0;t<a.duration;t+=.079)assert.doesNotThrow(()=>a.draw(p,t),a.id)
})
