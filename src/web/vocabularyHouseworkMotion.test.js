import test from 'node:test'
import assert from 'node:assert/strict'
import { clearPose,creaseX,ironPose } from './vocab-svg/routine04/houseworkScenes.js'

test('the two plates leave separately and the empty table remains visible',()=>{
  assert.equal(clearPose(.7).filter(item=>item.out).length,0)
  const first=clearPose(1.45)
  assert.equal(first[0].gripped,true)
  assert.ok(first[0].y<192)
  assert.equal(first[1].x,333)
  const next=clearPose(2.9)
  assert.equal(next[0].out,true)
  assert.equal(next[1].gripped,true)
  const done=clearPose(3.9)
  assert.equal(done.filter(item=>item.out).length,2)
  assert.ok(done.every(item=>item.x===220))
})
test('fabric stays wrinkled ahead of the exact soleplate edge; behind stays pressed',()=>{
  for(const t of [.2,1.2,1.85,2.4,3.6]){
    const {tip,smooth,grip,shoulder}=ironPose(t)
    assert.equal(tip-grip[0],49)
    assert.ok(Math.hypot(grip[0]-shoulder[0],grip[1]-shoulder[1])<65)
    for(let i=0;i<creaseX.length;i++){
      if(creaseX[i]<tip-4)assert.equal(smooth[i],0)
      if(creaseX[i]>tip+8)assert.equal(smooth[i],1)
    }
  }
  assert.ok(ironPose(.2).smooth.every(value=>value===1))
  assert.ok(ironPose(3.6).smooth.every(value=>value===0))
})
