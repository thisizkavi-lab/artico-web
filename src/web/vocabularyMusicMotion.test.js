import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {music64Motion,musicPulse64,musicClaps64,musicCue64,musicTime64,conductPose64} from './vocab-svg/lessons/music64Motion.js'
const source=readFileSync(new URL('./vocab-svg/lessons/Music64Context.jsx',import.meta.url),'utf8')
test('the heel stays anchored and the sole taps four even beats',()=>{
 assert.deepEqual(Object.keys(music64Motion),['beat','rhythm','conduct'])
 assert.equal(musicPulse64.length,4)
 for(const [i,t] of musicPulse64.entries()){
  assert.equal(musicTime64(t).feetDone,i+1)
  assert.equal(musicTime64(t).pulseOn,true)
  assert.deepEqual(musicTime64(t).heel,[252,227])
  assert.equal(musicTime64(t).sole[1],227)
  assert.ok(musicTime64(t-.24).sole[1]<227)
  if(i)assert.ok(Math.abs(t-musicPulse64[i-1]-.82)<1e-12)
 }
})
test('the two hands touch at short and long clap intervals above the separate even reference',()=>{
 assert.deepEqual(musicClaps64.map((t,i)=>i?+(t-musicClaps64[i-1]).toFixed(2):0),[0,.41,1.23,.41,1.23])
 for(const t of musicClaps64){
  const closed=musicTime64(t,'rhythm'),open=musicTime64(t-.13,'rhythm')
  assert.ok(Math.abs(closed.handRight-closed.handLeft-33.2)<1e-11)
  assert.equal(closed.clapOn,true)
  assert.equal(closed.elbowSpread,83)
  assert.equal(open.elbowSpread,113)
  assert.equal(open.clapOn,false)
  assert.ok(open.handRight-open.handLeft>160)
 }
 assert.equal(musicTime64(1.06,'rhythm').pulseOn,false)
 assert.equal(musicTime64(1.47,'rhythm').clapOn,false)
})
test('the baton clearly drops before the ensemble moves from rest',()=>{
 const raised=conductPose64(1.13),before=conductPose64(musicCue64-.01),on=conductPose64(musicCue64),after=conductPose64(musicCue64+.20)
 assert.equal(raised.bow,0)
 assert.equal(before.cue,false);assert.equal(before.bow,0)
 assert.equal(on.cue,true);assert.equal(on.bow,0)
 assert.ok(on.baton[1]>raised.baton[1]+67)
 assert.ok(after.bow>15)
})
test('art differentiates shoulder and endpin, author and conductor, and genres as examples',()=>{
 for(const cue of ['endpin-supported','held-at-shoulder','leader-faces-players','writing-the-score','pitch-not-timing','One musical example']) {
  assert.ok(source.includes(cue),cue)
 }
})
