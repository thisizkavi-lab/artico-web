import test from 'node:test'
import assert from 'node:assert/strict'
import {beliefs26Motion,knockWoodPose,rumorsPose} from './vocab-svg/lessons/beliefs26Motion.js'
test('the same knuckles hit the same wooden surface twice with a true rebound',()=>{
 const first=knockWoodPose(1.08), gap=knockWoodPose(1.47), second=knockWoodPose(1.80),quiet=knockWoodPose(2.25)
 assert.ok(first.contact&&second.contact)
 assert.equal(first.woodY,first.knuckleY);assert.equal(second.woodY,second.knuckleY)
 assert.equal(gap.contact,false);assert.ok(gap.woodY-gap.knuckleY>=18)
 assert.equal(first.taps,1);assert.equal(second.taps,2);assert.equal(quiet.taps,2)
})
test('the same unconfirmed phrase goes from first to second person, then branches to two other listeners',()=>{
 const times=[.98,2.46,3.91]
 const moves=times.map(t=>rumorsPose(t))
 assert.deepEqual(moves.map(x=>[x.active.from,x.active.to]),[[0,1],[1,2],[1,3]])
 assert.deepEqual(moves.map(x=>x.phrase),['A café may open.','A café may open.','A café may open.'])
 assert.deepEqual(rumorsPose(4.62).seen,[0,1,2,3])
})
test('both motions can paint all frames with ordinary original vector primitives',()=>{
 const noop=()=>{}, c={fillText:noop},p={fill:noop,line:noop,box:noop,oval:noop,grad:()=>null,c,
 group:(_a,_b,_c,paint)=>paint(),fade:(_a,paint)=>paint()}
 for(const m of Object.values(beliefs26Motion))for(let t=0;t<m.duration;t+=.082)assert.doesNotThrow(()=>m.draw(p,t),m.id)
})
