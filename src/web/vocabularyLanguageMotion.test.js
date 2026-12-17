import test from 'node:test'
import assert from 'node:assert/strict'
import {language25Repeat,repeatedMouthPose} from './vocab-svg/lessons/language25Motion.js'
test('the second utterance reuses the exact same lip shapes and wording, with a true pause',()=>{
 const compare=(a,b)=>['width','spread','jaw'].forEach(k=>assert.ok(Math.abs(a[k]-b[k])<1e-10,k))
 const starts=[.51,2.30]
 for(let n=.003;n<1.18;n+=.015){
  const first=repeatedMouthPose(starts[0]+n),second=repeatedMouthPose(starts[1]+n)
  assert.equal(first.utterance,1);assert.equal(second.utterance,2)
  assert.equal(first.word,second.word);compare(first,second)
 }
 const stop=repeatedMouthPose(1.96), done=repeatedMouthPose(3.73)
 assert.equal(stop.utterance,0);assert.equal(stop.pause,true);assert.equal(stop.spoken,1)
 assert.equal(stop.jaw,0);assert.equal(done.pause,false);assert.equal(done.spoken,2)
})
test('every visible frame can be painted and the static poster has both identical phrases',()=>{
 const noop=()=>{}, c={fillText:noop}, p={fill:noop,line:noop,box:noop,oval:noop,grad:()=>null,c,
 group:(_a,_b,_c,paint)=>paint(),fade:(_a,paint)=>paint()}
 for(let i=0;i<language25Repeat.duration;i+=.086)assert.doesNotThrow(()=>language25Repeat.draw(p,i))
 const final=repeatedMouthPose(language25Repeat.poster)
 assert.equal(final.word,'One more.')
 assert.equal(final.spoken,2)
})
