import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {gallop54Pose,hop54Pose,molt54Pose,scratch54Pose,sniff54Pose,animals54Motion} from './vocab-svg/lessons/animals54Motion.js'

const arts=readFileSync(new URL('./vocab-svg/lessons/Animals54Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson54.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-54.json',import.meta.url),'utf8')).clips
const terms=['mammals','equipment','bodyparts','care'].flatMap(g=>[...arts.match(new RegExp(`const ${g}=([^\\n]+)`))[1].matchAll(/'([^']+)'/g)].map(m=>m[1]))
test('25 original pet and livestock context boards and the 5 actual animations retain all exact speech keys',()=>{
 assert.equal(terms.length,25); assert.equal(new Set(terms).size,25)
 assert.deepEqual(Object.keys(animals54Motion),['gallop','hop','molt','scratch','sniff'])
 for(const term of [...terms,...Object.keys(animals54Motion)]){
  assert.ok(registry.includes(`'${term}':`)||registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[term][1],import.meta.url)).length>1000,term)
 }
})
test('Gallop uses uneven four-beat ordering, true planted world hooves and a moment with all four suspended',()=>{
 const frames=Array.from({length:180},(_,i)=>gallop54Pose(i*.005))
 const names=[...new Set(frames.flatMap(f=>f.legs.filter(l=>l.grounded).map(l=>l.id)))]
 assert.deepEqual(names,['far hind','near hind','far fore','near fore'])
 for(const name of names){
  const points=frames.flatMap(f=>f.legs.filter(l=>l.id===name&&l.grounded))
  assert.ok(points.length>18)
  assert.ok(points.every(p=>Math.abs(p.worldHoof[0]-points[0].worldHoof[0])<1e-6&&p.hoof[1]===318))
 }
 const airborne=gallop54Pose(.74)
 assert.ok(airborne.air);assert.ok(airborne.legs.every(l=>l.hoof[1]<302))
 assert.ok(frames.every(f=>f.legs.every(l=>l.hoof[1]<=318)))
})
test('The same bird makes two clear one-foot springs and its other foot never lands',()=>{
 const states=[.59,1.16,1.81,2.58,3.2].map(hop54Pose)
 assert.deepEqual(states.map(f=>f.grounded),[true,false,true,false,true])
 assert.ok(states[1].raise>55&&states[3].raise>55)
 assert.ok(states.every(f=>f.tucked[1]<f.sole[1]-30))
 assert.ok(states[4].x-states[0].x===196&&states[4].launches===2)
})
test('Molt is a shown time sequence: the feather detaches from its actual spot before visible replacement',()=>{
 const [old,start,middle,newer]=[.72,1.05,1.72,4.57].map(molt54Pose)
 assert.equal(old.oldPresent,true);assert.equal(start.falling,true)
 assert.deepEqual(start.old,[270,233]);assert.ok(middle.old[1]>start.old[1])
 assert.equal(newer.oldPresent,false);assert.equal(newer.growth,1);assert.deepEqual(newer.old,[230,316])
})
test('Scratch keeps a fixed ear and two planted forefeet; sniff shows separate short intake cycles near the ground',()=>{
 const states=[.5,1.19,1.37,1.54,3.2,4.65].map(scratch54Pose)
 assert.ok(states.every(f=>f.ear[0]===348&&f.ear[1]===174&&f.front[1]===318&&f.far[1]===318))
 assert.ok(states.slice(1,5).every(f=>f.contact&&Math.hypot(f.toe[0]-348,f.toe[1]-174)<20))
 assert.ok(new Set(states.slice(1,5).map(f=>f.toe[1])).size>2)
 assert.ok(!states[0].contact&&!states.at(-1).contact)
 assert.ok(sniff54Pose(.42).nose[1]<220)
 assert.ok([1.56,2.17,2.85,3.53,4.04].every(t=>sniff54Pose(t).inhale>.86&&sniff54Pose(t).close))
 assert.ok([1.85,2.45,3.18,3.75].every(t=>sniff54Pose(t).inhale<.01))
})
test('All five canvas painter routines can execute their entire animation paths safely',()=>{
 const f=(...args)=>assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)),args)
 const probe={c:{fillText:f},box:f,line:f,fill:f,oval:f,grad:()=> '#ddd',
  group:(x,y,a,cb)=>{f(x,y,a);cb()},fade:(a,cb)=>{f(a);cb()}}
 for(const scene of Object.values(animals54Motion))
  for(let t=0;t<scene.duration;t+=.068)scene.draw(probe,t)
})
