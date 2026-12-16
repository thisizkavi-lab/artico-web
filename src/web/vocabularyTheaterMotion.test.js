import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {theater65Motion,encoreTiming65,encorePose65,riseDelay65,risePose65} from './vocab-svg/lessons/theater65Motion.js'
const source=readFileSync(new URL('./vocab-svg/lessons/Theater65Context.jsx',import.meta.url),'utf8')
test('encore bows, is actually offstage, returns and then starts an additional piece',()=>{
 assert.deepEqual(Object.keys(theater65Motion),['encore','standing ovation'])
 assert.equal(encorePose65(0).bow,0)
 assert.ok(encorePose65(.91).bow>.82);assert.equal(encorePose65(.91).x,304)
 assert.equal(encorePose65(1.5).walking,true)
 assert.equal(encorePose65(2.4).offstage,true);assert.equal(encorePose65(2.4).x,540)
 assert.equal(encorePose65(2.4).extra,false);assert.equal(encorePose65(3.4).walking,true)
 assert.equal(encorePose65(4.01).x,304);assert.equal(encorePose65(4.01).extra,false)
 assert.equal(encorePose65(encoreTiming65.extra).extra,true)
})
test('the audience visibly rises at varied times and keeps all feet fixed through clapping rhythm',()=>{
 assert.equal(riseDelay65.length,5)
 assert.ok(new Set(riseDelay65).size>=4)
 for(let i=0;i<5;i++){
  const before=risePose65(.56,i),middle=risePose65(riseDelay65[i]+.33,i),after=risePose65(3.12,i)
  assert.equal(before.rise,0)
  assert.ok(middle.rise>0&&middle.rise<1)
  assert.equal(after.rise,1)
  assert.equal(before.feetY,after.feetY)
  assert.equal(before.headY-after.headY,48)
  for(const time of [.46,1.35,2.05,3.5])assert.ok(risePose65(time,i).gap!==risePose65(time+.15,i).gap)
 }
})
test('distinct contextual cues share real venue and script geometry',()=>{
 for(const evidence of ['musicians-below','main-floor-audience','first-raised-tier','upper-balcony','written-for-actors','words-under-the-picture','back-and-forth-speech','actors-not-viewers','viewers-not-actors'])assert.ok(source.includes(evidence),evidence)
})
