import assert from 'node:assert/strict'
import test from 'node:test'
import {science78Motion,dissolve78,evaporation78,freeze78,melt78,sink78,magnet78} from './vocab-svg/lessons/science78Motion.js'
test('dissolving and evaporation are distinct observable waterline cases',()=>{
 assert.equal(Object.keys(science78Motion).length,7)
 const a=dissolve78(.5),b=dissolve78(4.6)
 assert.equal(a.L,b.L);assert.equal(a.display,1);assert.equal(b.display,0)
 const c=evaporation78(.5),d=evaporation78(4.7)
 assert.equal(c.reference,d.reference);assert.equal(c.reference,c.L)
 assert.ok(d.L-c.L>60)
})
test('solid freeze, melt and sinking reach different physical outcomes',()=>{
 const before=freeze78(.5),after=freeze78(4.65)
 assert.ok(before.freeze<.1&&after.freeze===1);assert.equal(before.lift,0);assert.equal(after.held,true)
 const early=melt78(.6),late=melt78(4.45)
 assert.ok(early.size>late.size&&early.puddle<late.puddle);assert.equal(early.base,late.base)
 const begin=sink78(.4),end=sink78(3.3)
 assert.ok(begin.y<begin.L);assert.ok(end.y>end.L+90&&end.bottom&&end.under)
})
test('fixed rail magnets contrast approach with reversal followed by separation',()=>{
 const early=magnet78(false,.41),late=magnet78(false,3.55)
 assert.ok(early.gap>late.gap+140);assert.equal(early.opposite,true);assert.equal(late.opposite,true)
 const start=magnet78(true,.37),reversed=magnet78(true,1.93),end=magnet78(true,4.3)
 assert.equal(start.opposite,true);assert.equal(reversed.opposite,false);assert.equal(reversed.gap,start.gap)
 assert.ok(end.gap>start.gap+160)
 assert.equal(end.right-end.left-end.w,end.gap)
})
