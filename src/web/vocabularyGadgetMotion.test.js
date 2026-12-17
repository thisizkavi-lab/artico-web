import assert from 'node:assert/strict'
import test from 'node:test'
import {gadget76Motion,transfer76,plug76} from './vocab-svg/lessons/gadget76Motion.js'
test('the same file movement distinguishes the three directions while its original remains',()=>{
 assert.deepEqual(Object.keys(gadget76Motion),['back up','download','plug in','upload'])
 for (const term of ['back up','download','upload']){
  const start=transfer76(term,0),mid=transfer76(term,1.82),end=transfer76(term,3.2)
  assert.equal(start.x0,end.x0);assert.equal(start.x1,end.x1)
  assert.equal(start.arrived,false);assert.equal(mid.visible,true);assert.equal(end.arrived,true)
  assert.equal(mid.x,mid.x0+(mid.x1-mid.x0)*mid.progress)
  assert.ok(Math.abs(end.x-start.x)>300)
 }
 assert.equal(transfer76('download',2).x1,transfer76('upload',2).x0)
 assert.equal(transfer76('back up',2).backup,true)
})
test('the plug physically reaches its fixed matching port before the visual light',()=>{
 const a=plug76(.2),b=plug76(1.8),c=plug76(3)
 assert.ok(a.tip<b.tip&&b.tip<c.tip)
 assert.equal(c.tip,343)
 assert.equal(a.y,c.y)
 assert.equal(b.lit,false);assert.equal(c.lit,true)
})
