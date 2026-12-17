import test from 'node:test'
import assert from 'node:assert/strict'
import { actionViewport, feedingBowl, feedingPose, fittingPose } from './vocabularyActionGeometry.js'

test('Action artwork fills the same 16:10 frame without distortion',()=>{
  assert.equal(actionViewport[0]/actionViewport[1],1.6)
})
test('Fitting lowers both cuffs together and ends with a smaller neck-to-hem offset',()=>{
  const first=fittingPose(0), middle=fittingPose(.5), fitted=fittingPose(1)
  assert.ok(first.neck>middle.neck&&middle.neck>fitted.neck)
  assert.ok(first.hem>middle.hem && middle.hem>fitted.hem)
  assert.ok([first,middle,fitted].every(p=>p.left===p.right&&p.cuff>p.neck&&p.hem>p.cuff))
})
test('Kibble reaches the actual bowl and the pet lowers its head after pouring',()=>{
  assert.equal(feedingPose(0).grains.length,0)
  assert.ok(feedingPose(.6).grains.length>0)
  const state=feedingPose(1)
  assert.equal(state.grains.length,4)
  assert.ok(state.grains.every(([x,y])=>x>feedingBowl.left && x<feedingBowl.right && y<=feedingBowl.floor))
  assert.ok(state.bend>feedingPose(.2).bend)
})
