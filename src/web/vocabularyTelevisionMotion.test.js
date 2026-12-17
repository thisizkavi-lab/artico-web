import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {television66Motion,televisionPose66,remoteLatency66,volumePress66} from './vocab-svg/lessons/television66Motion.js'
const art=readFileSync(new URL('./vocab-svg/lessons/Television66Context.jsx',import.meta.url),'utf8')
test('the same remote power button switches opposite starting screen states',()=>{
 assert.deepEqual(Object.keys(television66Motion),['change channel','turn off','turn on','turn up the volume'])
 const states=(k,t)=>televisionPose66(t,k)
 assert.deepEqual(states('turn off',1.02).thumb,states('turn off',1.02).center)
 assert.deepEqual(states('turn on',1.02).center,states('turn off',1.02).center)
 assert.equal(states('turn off',1.02).screenOn,true)
 assert.equal(states('turn off',1.25).screenOn,false)
 assert.equal(states('turn on',1.02).screenOn,false)
 assert.equal(states('turn on',1.25).screenOn,true)
})
test('changing channel replaces program without turning off or adjusting volume',()=>{
 const a=televisionPose66(1.02,'change channel'),b=televisionPose66(1.30,'change channel')
 assert.equal(a.channel,1);assert.equal(b.channel,2)
 assert.ok(a.screenOn&&b.screenOn);assert.equal(a.level,b.level);assert.equal(a.key,'channel')
})
test('each press adds exactly one volume bar after thumb contact and leaves the program unchanged',()=>{
 for(const [i,t] of volumePress66.entries()){
  const at=televisionPose66(t,'turn up the volume'),post=televisionPose66(t+remoteLatency66+.008,'turn up the volume')
  assert.deepEqual(at.thumb,at.center)
  assert.equal(at.level,2+i);assert.equal(post.level,3+i)
  assert.equal(post.channel,1);assert.ok(post.screenOn&&at.active)
 }
})
test('semantic examples visibly distinguish broadcast schedule, saved broadcast and choose-on-demand',()=>{
 for(const text of ['Aired yesterday','Choose a program from the catalog','Save the program','whole-series','season-inside-series','one-episode','A deeper look'])assert.ok(art.includes(text),text)
})
