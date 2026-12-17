import test from 'node:test'
import assert from 'node:assert/strict'
import { leavingPose, latePose, officePose, shoeAt } from './vocab-svg/routine04/workScenes.js'

const distance = (a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])

test('start and finish oppose the same anchored hinged laptop and stop typing before close',()=>{
  assert.equal(officePose(.3,true).a,0)
  assert.equal(officePose(2,true).a,1)
  const halfway=officePose(1.02,true)
  assert.equal(distance(halfway.tip,halfway.contact),0)
  assert.ok(Math.abs(distance(halfway.tip,halfway.hinge)-112)<1e-8)
  assert.equal(officePose(1.58,false).typing,0)
  assert.ok(officePose(.31,false).a>officePose(2.2,false).a)
  assert.equal(officePose(3.05,false).a,0)
  const down=officePose(2.2,false)
  assert.deepEqual(down.tip,down.contact)
  assert.deepEqual(halfway.hinge,down.hinge)
})

test('bag is attached before travel; exits beyond the visible threshold',()=>{
  const waiting=leavingPose(.4), grips=leavingPose(.78), walking=leavingPose(1.8), out=leavingPose(3.72)
  assert.equal(waiting.attached,false)
  assert.equal(grips.attached,true)
  assert.deepEqual(grips.hand,[275,260])
  assert.equal(grips.travel,0)
  assert.ok(walking.travel>0&&walking.hand[1]<grips.hand[1])
  assert.ok(out.x>570)
})

test('the stance shoe stays in the same world location; swing clears the ground',()=>{
  assert.deepEqual(shoeAt(4,231,0),shoeAt(15,231,0))
  assert.ok(shoeAt(29,231,0)[1]<337)
  assert.equal(shoeAt(40,231,0)[1],337)
  assert.equal(shoeAt(40,231,0)[0],271)
  assert.equal(latePose(.4).minute,0)
  assert.equal(latePose(1.2).travel,0)
  assert.ok(latePose(1.8).minute>10)
  assert.ok(latePose(3.33).look>.9)
})
