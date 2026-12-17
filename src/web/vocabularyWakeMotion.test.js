import test from 'node:test'
import assert from 'node:assert/strict'
import { alarmPose,wakingPose,risingPose } from './vocab-svg/routine04/wakeScenes.js'

test('the alarm is silent before 7:00 and the hammer arrives at both checked sides after the trigger',()=>{
  const poses=Array.from({length:200},(_,i)=>alarmPose(i/50))
  assert.ok(poses.slice(0,59).every(p=>Math.abs(p.tilt)<1e-7&&p.sound===0))
  assert.equal(alarmPose(1.18).hour,210)
  assert.equal(alarmPose(1.18).minute,0)
  assert.ok(Math.min(...poses.map(p=>p.tilt))<-.56)
  assert.ok(Math.max(...poses.map(p=>p.tilt))>.56)
})
test('waking opens the eyes with the head anchored to the pillow',()=>{
  assert.equal(wakingPose(.30).open,0)
  assert.equal(wakingPose(1.20).open,1)
  assert.ok(wakingPose(1.93).open<.2)
  assert.deepEqual(wakingPose(.30).head,wakingPose(1.20).head)
})
test('rising plants both feet and keeps fixed-length linked legs while the hips rise',()=>{
  const base=risingPose(.64).feet
  for(let i=64;i<353;i++){
    const p=risingPose(i/100)
    assert.deepEqual(p.feet,base)
    for(let j=0;j<2;j++){
      const length=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
      assert.ok(Math.abs(length(p.hips[j],p.knees[j])-62)<1e-5)
      assert.ok(Math.abs(length(p.knees[j],p.feet[j])-66)<1e-5)
    }
  }
  assert.ok(risingPose(2.18).hip[1]<risingPose(.7).hip[1]-25)
  assert.deepEqual(risingPose(1.33).palm,[285,234])
})
