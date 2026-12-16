import test from 'node:test'
import assert from 'node:assert/strict'
import { chores11Motions, surfacePose, dishPose, settingPose, beddingPose, foldPose } from './vocab-svg/lessons/chores11Motion.js'
const sum=values=>values.reduce((a,b)=>a+b,0)

test('each of the exact eight recommended chores uses a distinct purposeful scene',()=>{
 const keys=['polish','scrub the floor','wipe down','load the dishwasher','set the table','unload the dishwasher','change the sheets','fold clothes']
 assert.deepEqual(Object.keys(chores11Motions),keys)
 assert.equal(new Set(Object.values(chores11Motions).map(s=>s.id)).size,8)
 for(const film of Object.values(chores11Motions)){
   assert.ok(film.poster>1&&film.poster<film.duration-1)
   assert.equal(typeof film.draw,'function')
 }
})

test('surface scenes separate a short repeated scrub, metal reflection, and one full wiping pass',()=>{
 const wipe0=surfacePose('wipe down',.4),wipe1=surfacePose('wipe down',1.92),wipe2=surfacePose('wipe down',3.39)
 assert.ok(wipe0.q[0]<wipe1.q[0]&&wipe1.q[0]<wipe2.q[0])
 assert.equal(sum(wipe0.remaining),9)
 assert.ok(sum(wipe1.remaining)>0&&sum(wipe1.remaining)<9)
 assert.equal(sum(wipe2.remaining),0)
 const reversal=[.73,1.26,1.78,2.30,2.82,3.34].map(t=>surfacePose('scrub the floor',t))
 for(let i=1;i<reversal.length;i++)assert.ok(i%2 ? reversal[i].q[0]>reversal[i-1].q[0] : reversal[i].q[0]<reversal[i-1].q[0])
 assert.ok(reversal.every(a=>a.q[1]===328))
 assert.equal(reversal[0].stain,1);assert.equal(reversal.at(-1).stain,0)
 assert.equal(surfacePose('polish',.45).polished,0)
 assert.ok(surfacePose('polish',2.5).angle>3*Math.PI)
 assert.equal(surfacePose('polish',3.45).polished,1)
})

test('plates are guided from counter to rack or rack to cupboard, never both ways at once',()=>{
 const l=dishPose('load the dishwasher',.3),u=dishPose('unload the dishwasher',.3)
 assert.deepEqual(l.map(p=>p.to),u.map(p=>p.from))
 assert.ok(l.every(p=>p.dirty&&p.from[1]<p.to[1]))
 assert.ok(u.every(p=>!p.dirty&&p.from[1]>p.to[1]))
 for(const k of ['load the dishwasher','unload the dishwasher']){
  assert.equal(dishPose(k,1.3).filter(p=>p.held).length,1)
  assert.equal(dishPose(k,2.6).filter(p=>p.held).length,1)
  assert.ok(dishPose(k,3.4).every(p=>p.done&&String(p.q)===String(p.to)))
 }
})

test('the place settings, replaced linen and folded shirt visibly acquire in the right order',()=>{
 assert.equal(settingPose(.2).filter(v=>v.done).length,0)
 assert.equal(settingPose(2.14).filter(v=>v.done).length,3)
 assert.equal(settingPose(3.94).filter(v=>v.done).length,6)
 assert.equal(beddingPose(1.8).old,1)
 assert.equal(beddingPose(1.8).fresh,0)
 assert.equal(beddingPose(3.41).fresh,1)
 assert.equal(beddingPose(4.07).tucks,1)
 assert.equal(foldPose(1.55).left,1)
 assert.equal(foldPose(1.55).right,0)
 assert.equal(foldPose(2.57).right,1)
 assert.equal(foldPose(2.57).half,0)
 assert.equal(foldPose(3.55).half,1)
 assert.ok(foldPose(3.55).stretchHalf<0)
})
