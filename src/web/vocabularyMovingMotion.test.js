import test from 'node:test'
import assert from 'node:assert/strict'
import { thresholdMovePose, cartonBooksPose, moving13Motions } from './vocab-svg/lessons/moving13Motions.js'

test('the same threshhold is crossed in opposite directions; move in ends with two arrivals, out with no interior cartons',()=>{
 const start=thresholdMovePose('move in',.3),one=thresholdMovePose('move in',3.15),after=thresholdMovePose('move in',7.52)
 assert.ok(start.items.every(b=>b.q[0]<start.threshold&&!b.delivered))
 assert.equal(one.items.filter(b=>b.delivered).length,1)
 assert.ok(after.items.every(b=>b.q[0]>after.threshold&&b.delivered))
 const firstOut=thresholdMovePose('move out',.3),lastOut=thresholdMovePose('move out',3.6)
 assert.equal(firstOut.threshold,start.threshold)
 assert.equal(firstOut.items.length,1)
 assert.ok(firstOut.items[0].q[0]>firstOut.threshold)
 assert.ok(lastOut.items[0].q[0]<lastOut.threshold&&lastOut.items.every(b=>b.delivered))
 for(const [label,cross] of [['move in',2.08],['move out',1.98]]){
   const m=thresholdMovePose(label,cross)
   assert.ok(m.box&&Math.abs(m.threshold-m.box[0])<62)
   assert.equal(m.facing,label==='move in'?1:-1)
 }
})

test('pack and unpack use the same books, shelf positions and carton with reverse closure order',()=>{
 const load0=cartonBooksPose('pack',.3),load1=cartonBooksPose('pack',3.82)
 const unload0=cartonBooksPose('unpack',.28),unload1=cartonBooksPose('unpack',3.25)
 assert.equal(load0.closed,0);assert.equal(load1.closed,1)
 assert.equal(unload0.closed,1);assert.equal(unload1.closed,0)
 assert.equal(cartonBooksPose('pack',2.81).closed,0)
 assert.equal(cartonBooksPose('unpack',1.16).closed,0)
 assert.deepEqual(load0.items.map(i=>i.q),unload1.items.map(i=>i.q))
 assert.deepEqual(load1.items.map(i=>i.q),unload0.items.map(i=>i.q))
})

test('all four full timelines draw without missing geometry or functions',()=>{
 const noop=()=>{}, pen={box:noop,line:noop,fill:noop,oval:noop,grad:()=>null,
   group:(_x,_y,_r,draw)=>draw(),mask:(_path,draw)=>draw(),fade:(_v,draw)=>draw()}
 for(const m of Object.values(moving13Motions)){
  assert.doesNotThrow(()=>m.draw(pen,m.poster))
  for(let t=0;t<m.duration;t+=.14) assert.doesNotThrow(()=>m.draw(pen,t),m.id+' @ '+t)
 }
})
