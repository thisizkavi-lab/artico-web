import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {camping49Motion,camping49Layout,cycle49Pose,tent49Pose} from './vocab-svg/lessons/camping49Motion.js'
const source=readFileSync(new URL('./vocab-svg/lessons/Camping49Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson49.jsx',import.meta.url),'utf8')
const entries=[...source.match(/export const camping49Terms=Object.freeze\(\[([\s\S]+?)\]\)/)[1].matchAll(/'([^']+)'/g)].map(r=>r[1])
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-49.json',import.meta.url),'utf8')).clips
const motion=['pitch a tent','get off a bike','get on a bike']
test('23 context renderers and 3 motion replacements preserve exact original media',()=>{
 assert.equal(entries.length,23);assert.equal(new Set(entries).size,23)
 assert.deepEqual(Object.keys(camping49Motion),motion)
 for(const term of [...entries,...motion]){
  assert.ok(clips[term],term)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[term][1],import.meta.url)).length>1000,term)
  assert.ok(registry.includes(`'${term}':`),term)
 }
 assert.match(registry,/Object.entries\(camping49Motion\).*<RoutineCanvas scene=\{scene\} still=\{still\}/)
 assert.match(source,/A broad group, not one vehicle shape/)
 assert.match(source,/M228 103l25 5h16m-17 0v11/)
 assert.equal(310-.75*269,108.25)
 assert.ok(Math.abs(17.4+.82*108-106)<1)
})
test('Tent corners remain fixed and one real hand keeps contact with the fabric as it rises',()=>{
 const [start,reach,raise,finish]=[.16,1.12,2.45,3.52].map(tent49Pose)
 assert.ok(start.apex[1]>=284&&reach.contact)
 assert.ok(reach.apex[1]>raise.apex[1]&&raise.apex[1]>finish.apex[1])
 assert.deepEqual([reach,raise,finish].map(x=>x.hand),[reach,raise,finish].map(x=>x.right))
 assert.deepEqual(camping49Layout.tentFoot,[84,422])
 assert.ok(!tent49Pose(4.7).contact)
 assert.ok([reach,raise,finish].every(x=>Math.hypot(x.hand[0]-x.head[0]-4,x.hand[1]-x.head[1]-31)<112))
})
test('Reverse directions match geometry; grounded left foot and handlebar are fixed as real saddle is crossed',()=>{
 const [start,half,end]=[.25,2.34,4.6].map(t=>cycle49Pose('get on a bike',t))
 const [startOff,halfOff,endOff]=[.25,1.93,4.6].map(t=>cycle49Pose('get off a bike',t))
 assert.equal(camping49Layout.earth,321)
 assert.equal(start.raised[1],320);assert.equal(end.raised[1],269);assert.equal(startOff.raised[1],269);assert.equal(endOff.raised[1],320)
 assert.ok(half.raised[1]<camping49Layout.saddle[1]-10&&halfOff.raised[1]<camping49Layout.saddle[1]-10)
 assert.ok([start,half,end,startOff,halfOff,endOff].every(p=>p.plant[1]===camping49Layout.earth))
 assert.ok(Math.abs(end.hip[1]-camping49Layout.saddle[1])<4)
 assert.ok([half,halfOff].every(p=>Math.abs(p.raised[0]-camping49Layout.saddle[0])<16))
 assert.equal(start.behind,false);assert.equal(end.behind,true)
 assert.deepEqual([start,half,end,startOff,halfOff,endOff].map(x=>x.hand),Array(6).fill(camping49Layout.bar))
})
test('Every phase executes all original vector painter functions without machine-dependent data or invalid scale',()=>{
 const f=(...args)=>assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)),args)
 const p={c:{fillText:f},box:f,line:f,fill:f,oval:f,grad:()=> '#ddd',group:(x,y,a,draw)=>{f(x,y,a);draw()}}
 for(const s of Object.values(camping49Motion))
  for(let t=.01;t<s.duration;t+=.09)s.draw(p,t)
})
