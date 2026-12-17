import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {prowl55Pose,swing55Pose,branch55Grip,wild55Motion} from './vocab-svg/lessons/wild55Motion.js'
const source=readFileSync(new URL('./vocab-svg/lessons/Wild55Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson55.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-55.json',import.meta.url),'utf8')).clips
const terms=['hooves','cats','elephant','habitat','other'].flatMap(g=>[...source.match(new RegExp(`const ${g}=([^\\n]+)`))[1].matchAll(/'([^']+)'/g)].map(m=>m[1]))
test('18 wildlife distinctions and the two genuine motions preserve each original learner key and clip',()=>{
 assert.equal(terms.length,18);assert.equal(new Set(terms).size,18)
 assert.deepEqual(Object.keys(wild55Motion),['prowl','swing'])
 for(const term of [...terms,...Object.keys(wild55Motion)]){
  assert.ok(registry.includes(`'${term}':`)||registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[term][1],import.meta.url)).length>1000,term)
 }
 assert.match(source,/Rosettes usually have no central dot/)
 assert.match(source,/Coat rings often have central spots/)
 assert.match(source,/Asian water buffalo: one example/)
})
test('Prowling starts low, lifts independent paws, pauses fully planted, and continues without sliding',()=>{
 const [ready,step,pause1,pause2,more,end]=[.36,.9,2.25,2.93,3.54,4.82].map(prowl55Pose)
 assert.ok(ready.foot.every(f=>f.planted))
 assert.equal(step.foot.filter(f=>!f.planted).length,1)
 assert.ok(pause1.pause&&pause2.pause)
 assert.deepEqual(pause1.foot.map(f=>f.p),pause2.foot.map(f=>f.p))
 assert.equal(pause1.x,pause2.x)
 assert.ok(pause1.foot.every(f=>f.planted))
 assert.ok(more.foot.some(f=>!f.planted))
 assert.ok(end.foot.every(f=>f.planted)&&end.x>pause2.x)
})
test('A stable branch grip constrains opposite swings to the same arc; toes never touch the ground',()=>{
 const poses=[.03,.49,.91,1.31,1.75,2.61,3.45].map(swing55Pose)
 assert.ok(poses.every(p=>p.gx===branch55Grip[0]&&p.gy===branch55Grip[1]))
 assert.ok(poses.every(p=>Math.abs(Math.hypot(p.hips[0]-p.gx,p.hips[1]-p.gy)-174)<1e-6))
 assert.ok(poses.some(p=>p.hips[0]<222)&&poses.some(p=>p.hips[0]>397))
 assert.ok(poses.every(p=>p.leftLeg[1]<315&&p.rightLeg[1]<315))
})
test('Motion paths render every drawing operation without invalid numeric geometry',()=>{
 const f=(...a)=>assert.ok(a.every(v=>typeof v!=='number'||Number.isFinite(v)),a)
 const p={c:{fillText:f},box:f,line:f,fill:f,oval:f,grad:()=> '#ddd',group:(x,y,a,cb)=>{f(x,y,a);cb()}}
 for(const s of Object.values(wild55Motion))
  for(let t=0;t<s.duration;t+=.066)s.draw(p,t)
})
