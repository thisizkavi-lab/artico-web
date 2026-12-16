import test from 'node:test'
import assert from 'node:assert/strict'
import {beltClothesPose,buttonClothesPose,dressingClothesPose,clothes15Motion} from './vocab-svg/lessons/clothes15Motion.js'

test('jacket plackets overlap, the button crosses its hole, and the same garment reverses',()=>{
 const open=buttonClothesPose('do up',.44),pass=buttonClothesPose('do up',1.85),closed=buttonClothesPose('do up',3.12)
 assert.ok(open.overlap<0 && open.hole[0]-open.button[0]>82)
 assert.ok(pass.overlap>0 && Math.abs(pass.hole[0]-pass.button[0])<7)
 assert.ok(pass.through>0 && pass.through<1)
 assert.equal(closed.through,1)
 assert.ok(Math.abs(closed.hole[0]-closed.button[0])<=1)
 assert.deepEqual(closed,buttonClothesPose('undo',.56))
 const inverse=buttonClothesPose('undo',3.24)
 assert.deepEqual(open.button,inverse.button);assert.deepEqual(open.hole,inverse.hole)
 assert.ok(Math.abs(open.grip-inverse.grip)<1e-12)
})
test('the paired fasten and unfasten scenes share exact prong and receiver alignment',()=>{
 const apart=beltClothesPose('fasten',.5),together=beltClothesPose('fasten',3.22)
 const pressure=beltClothesPose('unfasten',.96),separate=beltClothesPose('unfasten',3.25)
 assert.equal(together.latch,1);assert.equal(apart.latch,0)
 assert.ok(together.right-together.left<18 && apart.right-apart.left>115)
 assert.equal(pressure.release,1);assert.equal(pressure.latch,1)
 assert.equal(separate.latch,0);assert.equal(separate.release,0)
 assert.deepEqual([apart.left,apart.right],[separate.left,separate.right])
})
test('two arms enter their own sleeves before the shoulders settle, and then reverse',()=>{
 const holding=dressingClothesPose('put on (clothes)',.4)
 const one=dressingClothesPose('put on (clothes)',2.38)
 const wearing=dressingClothesPose('put on (clothes)',3.88)
 const away=dressingClothesPose('take off',4.02)
 assert.ok(holding.x>390 && Math.abs(holding.sleeves[1].cuff[0]-holding.sleeves[0].cuff[0])>145)
 assert.equal(one.sleeves[0].fit,1);assert.ok(one.sleeves[1].fit<.25)
 assert.equal(wearing.settle,1);assert.deepEqual(wearing.sleeves.map(s=>s.fit),[1,1])
 for(const s of wearing.sleeves) assert.ok(Math.hypot(s.cuff[0]-s.wrist[0],s.cuff[1]-s.wrist[1])<15)
 assert.deepEqual(away.sleeves.map(s=>s.fit),[0,0]);assert.equal(away.x,holding.x)
})
test('all six physical actions draw at every sampled frame and have distinct motion IDs',()=>{
 const noop=()=>{},p={fill:noop,line:noop,box:noop,oval:noop,grad:()=>null,
 group:(_x,_y,_r,draw)=>draw(),mask:(_d,draw)=>draw(),fade:(_n,draw)=>draw()}
 const actions=Object.values(clothes15Motion)
 assert.equal(actions.length,6);assert.equal(new Set(actions.map(s=>s.id)).size,6)
 for(const m of actions){
  assert.doesNotThrow(()=>m.draw(p,m.poster))
  for(let t=0;t<m.duration;t+=.089) assert.doesNotThrow(()=>m.draw(p,t),m.id+' @ '+t)
 }
})
