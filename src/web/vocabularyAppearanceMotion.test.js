import test from 'node:test'
import assert from 'node:assert/strict'
import {appearance17Motion,growHairPose,tieHairPose} from './vocab-svg/lessons/appearance17Motion.js'

test('growing hair remains attached and passes the fixed shoulder after calendar time advances',()=>{
 const short=growHairPose(.45)
 const flip=growHairPose(1.44)
 const summer=growHairPose(2.98)
 const winter=growHairPose(4.48)
 assert.equal(short.month,0);assert.equal(short.page,'JAN')
 assert.ok(short.end<short.shoulderY && summer.end>summer.shoulderY)
 assert.equal(short.shoulderY,winter.shoulderY)
 assert.ok(flip.turn>0 && flip.turn<1)
 assert.ok(short.end<flip.end && flip.end<summer.end && summer.end<winter.end)
 assert.equal(summer.page,'AUG');assert.equal(winter.page,'DEC')
})
test('hands gather hair before installing an elastic, then move away while the tie stays in',()=>{
 const loose=tieHairPose(.45),collect=tieHairPose(1.78),band=tieHairPose(2.99),after=tieHairPose(3.91)
 assert.equal(loose.secure,0);assert.equal(collect.secure,0)
 assert.ok(loose.spread>collect.spread && collect.spread>band.spread)
 assert.equal(band.gather,1);assert.equal(band.secure,1)
 assert.equal(after.secure,1);assert.equal(after.release,1)
 assert.deepEqual(loose.pivot,after.pivot)
 assert.ok(band.hands.every((x)=>Math.hypot(x[0]-band.pivot[0],x[1]-band.pivot[1])<25))
 assert.ok(after.hands.every((x)=>Math.hypot(x[0]-after.pivot[0],x[1]-after.pivot[1])>100))
})
test('actual two hair scenes can execute all sampled frames',()=>{
 const noop=()=>{}, c={fillText:noop},fake={fill:noop,line:noop,box:noop,oval:noop,grad:()=>null,c,
 group:(_a,_b,_c,render)=>render(),fade:(_a,render)=>render()}
 assert.equal(Object.keys(appearance17Motion).length,2)
 for(const m of Object.values(appearance17Motion)){
  for(let n=0;n<m.duration;n+=.10)assert.doesNotThrow(()=>m.draw(fake,n))
 }
})
