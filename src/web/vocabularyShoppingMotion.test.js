import test from 'node:test'
import assert from 'node:assert/strict'
import {transaction73,fit73,shopping73Motion} from './vocab-svg/lessons/shopping73Motion.js'
test('the returned item arrives and stays in shop whether an exchange or refund follows',()=>{
 assert.deepEqual(Object.keys(shopping73Motion),['exchange','try on','return','refund'])
 for (const type of ['exchange','return','refund']){
  const before=transaction73(type,0),mid=transaction73(type,1.34),after=transaction73(type,2.36)
  assert.ok(before.item.x<mid.item.x&&mid.item.x<after.item.x)
  assert.ok(after.item.x>420&&after.item.y>=210);assert.deepEqual(after.item,transaction73(type,4.28).item)
 }
 const mid=transaction73('exchange',2.38),after=transaction73('exchange',3.79)
 assert.ok(mid.replacement.x>380&&after.replacement.x<205)
 assert.equal(after.money,false)
 assert.ok(transaction73('refund',4.27).repayment.x<205)
 assert.equal(transaction73('return',4.27).two,false);assert.equal(transaction73('return',4.27).money,false)
})
test('the jacket moves from the hand to the body before the mirror check',()=>{
 const before=fit73(.4),placing=fit73(1.62),wearing=fit73(3.4)
 assert.ok(before.x>placing.x&&before.y>placing.y)
 assert.equal(before.wear,0);assert.equal(wearing.wear,1)
 assert.ok(placing.check<.01&&wearing.check>.88)
 assert.ok(wearing.lo[0]<wearing.x&&wearing.hi[0]>wearing.x)
})
