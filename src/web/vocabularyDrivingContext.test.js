import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {driving45Motion,beats45,speed45Pose,overtake45Pose,passenger45Pose,breakdown45Pose} from './vocab-svg/lessons/driving45Motion.js'
const source=await readFile(new URL('./vocab-svg/lessons/Driving45Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson45.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-45.json',root),'utf8'))
const terms=[...source.match(/^export const driving45Terms=Object.freeze\(\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
test('Driving controls, parts, and exact timed vehicle terms keep their established recordings',async()=>{
 assert.equal(terms.length,7)
 assert.equal(Object.keys(driving45Motion).length,6)
 assert.match(registry,/RoutineCanvas scene=\{scene\} still=\{still\}/)
 for(const term of [...terms,...Object.keys(driving45Motion)]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Opposite speeds actually increase or decrease their physical distance between equal time beats',()=>{
 const delta=a=>a.slice(1).map((x,i)=>x-a[i])
 assert.ok(delta(delta(beats45)).every(n=>Math.abs(n)<1e-9))
 for(const k of ['slow down','speed up']){
  const x=beats45.map(t=>speed45Pose(k,t).x)
  assert.deepEqual([x[0],x.at(-1)],[76,510])
  assert.ok(delta(delta(x)).every(n=>k==='slow down'?n<0:n>0))
 }
})
test('The passing car starts behind and ends ahead, with no lane collision',()=>{
 const initial=overtake45Pose(0),final=overtake45Pose(4.16)
 assert.ok(initial.passing.x<initial.slower.x&&final.passing.x>final.slower.x&&final.ahead)
 for(let i=0;i<447;i++){
  const {passing:p,slower:s}=overtake45Pose(i/100)
  assert.ok(Math.abs(p.x-s.x)>95||Math.abs(p.y-s.y)>40)
 }
})
test('Pickup and drop-off move the same one person while stopped, and the engine failure settles to an unplanned stop',()=>{
 const pick=t=>passenger45Pose('pick someone up',t),drop=t=>passenger45Pose('drop someone off',t)
 assert.equal(pick(1.5).carX,pick(3.25).carX)
 assert.equal(drop(1.5).carX,drop(3.25).carX)
 assert.deepEqual([pick(.7).driveHeads,pick(3.3).driveHeads,pick(4.1).driveHeads],[1,2,2])
 assert.deepEqual([drop(.7).driveHeads,drop(3.3).driveHeads,drop(4.1).driveHeads],[2,1,1])
 assert.ok(pick(2.25).x<pick(3.2).x&&drop(2.25).x>drop(3.2).x)
 for(const pose of [pick,drop])for(let i=154;i<292;i++){
  const f=pose(i/100);for(const [j,[x,y]] of f.feet.entries()){
   assert.ok(Math.hypot(x-f.hip[0]-(j?4:-4),y-6-f.hip[1])<53,[i,x,y,f.hip])
  }
 }
 assert.ok(breakdown45Pose(2).warn&&!breakdown45Pose(2).stopped)
 assert.equal(breakdown45Pose(3.1).x,breakdown45Pose(4.1).x)
})
test('Canvas paint executes cleanly across all six animation timelines',()=>{
 const f=()=>{},c={fillText:f}
 const p={c,box:f,grad:()=> '#fff',fill:f,line:f,oval:f,group:(_x,_y,_a,draw)=>draw(),fade:(_a,draw)=>draw()}
 for(const scene of Object.values(driving45Motion))for(let i=0;i<34;i++)assert.doesNotThrow(()=>scene.draw(p,i*scene.duration/34),scene.id)
})
