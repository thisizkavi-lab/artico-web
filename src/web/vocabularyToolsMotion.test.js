import test from 'node:test'
import assert from 'node:assert/strict'
import { bulbExchangePose, drainPose, tools12Motions } from './vocab-svg/lessons/tools12Motions.js'
import { vocabularyIsTextFirstArt } from './vocabularyReviewedMedia.js'

test('lamp is dark while either bulb is handled and illuminates only once the new bulb is seated and switched on',()=>{
 const before=bulbExchangePose(.3),old=bulbExchangePose(.98),fresh=bulbExchangePose(2.36),placed=bulbExchangePose(2.99),on=bulbExchangePose(3.59)
 assert.deepEqual(before.old,[345,107]);assert.deepEqual(before.bulb,[471,218])
 assert.ok(old.oldGrip&&!old.newGrip&&!old.lit)
 assert.ok(fresh.newGrip&&!fresh.oldGrip&&!fresh.lit)
 assert.deepEqual(placed.bulb,[345,107]);assert.ok(placed.installed&&!placed.lit)
 assert.ok(on.installed&&on.lit&&!on.newGrip)
 assert.deepEqual(on.old,[221,218])
})
test('sink aliases show identical physical water, compressed plunger and drain continuity without changing term identity',()=>{
 assert.strictEqual(tools12Motions['unblock the sink'],tools12Motions['unclog the sink'])
 const before=drainPose(.34),press=drainPose(.94),water=drainPose(2.73),clear=drainPose(3.59)
 assert.equal(before.water,78);assert.equal(press.water,78)
 assert.ok(press.contact&&press.pump>.8)
 assert.ok(water.water<78&&water.water>0&&water.swirl&&!water.contact)
 assert.ok(clear.free&&clear.water===0&&!clear.swirl)
 assert.notEqual(press.tool[1],clear.tool[1])
})
test('an illustrated wrench is no longer conflated with an intentional text-only entry',()=>{
 assert.equal(vocabularyIsTextFirstArt('monkey wrench',12),false)
 assert.equal(vocabularyIsTextFirstArt('secretive',18),true)
})

test('both drawing functions cover all active poses before opening browser rendering',()=>{
 const noop=()=>{}
 const pen={box:noop,line:noop,fill:noop,oval:noop,grad:()=>null,
  group:(_x,_y,_r,draw)=>draw(),mask:(_path,draw)=>draw(),fade:(_value,draw)=>draw(),
  c:{beginPath:noop,save:noop,restore:noop,translate:noop,scale:noop,arc:noop,stroke:noop}}
 for(const scene of new Set(Object.values(tools12Motions))){
  scene.draw(pen,scene.poster)
  for(let t=0;t<scene.duration;t+=.12)assert.doesNotThrow(()=>scene.draw(pen,t),scene.id+' @ '+t)
 }
})
