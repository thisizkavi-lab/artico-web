import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {travel44Motion,travel44Pose,knee44,legLength44} from './vocab-svg/lessons/travel44Motion.js'
const source=await readFile(new URL('./vocab-svg/lessons/Travel44Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson44.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-44.json',root),'utf8'))
const terms=[...source.match(/^export const travel44StaticTerms=Object.freeze\(\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
const travel=['busOn','busOff','taxiIn','taxiOut','trainCatch','trainMiss']
test('Original speech stays paired with five transport contrasts and six exact travel animations',async()=>{
 assert.equal(terms.length,5)
 assert.equal(Object.keys(travel44Motion).length,6)
 assert.match(registry,/RoutineCanvas scene=\{scene\} still=\{still\}/)
 for(const term of [...terms,...Object.keys(travel44Motion)]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('All six actual poses use constant limb lengths for each planted/swinging foot',()=>{
 const dist=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
 for(const kind of travel)for(let i=0;i<600;i++){
  const f=travel44Pose(kind,i/100)
  for(let j=0;j<2;j++){
   const p=f.feet[j].point,r=[f.hip[0]+(j?4:-4),f.hip[1]+(j?2:-2)],a=[p[0],p[1]-8],k=knee44(r,a,f.face)
   assert.ok(Math.abs(dist(r,k)-legLength44.thigh)<1e-5&&Math.abs(dist(k,a)-legLength44.shin)<1e-5,[kind,i,j,r,k,a])
  }
 }
})
test('Bus feet rise from 326 to the 265 platform or return to ground through stable steps, taxi feet also finish in opposite physical places',()=>{
 for(const [kind,start,end,xs] of [['busOn',326,265,[422,442]],['busOff',265,326,[276,257]],['taxiIn',326,294,[416,437]],['taxiOut',294,326,[262,246]]]){
  const a=travel44Pose(kind,.1),b=travel44Pose(kind,4.0)
  assert.deepEqual(a.feet.map(j=>j.point[1]),[start,start])
  assert.deepEqual(b.feet.map(j=>j.point),xs.map(x=>[x,end]))
  assert.ok(b.feet.every(j=>j.planted))
 }
 assert.deepEqual(travel44Pose('busOn',2.2).feet[0].point,[357,304])
 assert.deepEqual(travel44Pose('busOff',1.02).feet[0].point,[390,284])
})
test('One passenger boards before doors close; the late passenger never boards and the same train travels away',()=>{
 const c=travel44Pose('trainCatch',2.9),m=travel44Pose('trainMiss',1.8)
 assert.ok(c.inside&&c.closure===0)
 assert.ok(!m.inside&&m.closure===1&&m.hip[0]<250)
 assert.ok(travel44Pose('trainMiss',3.8).shift>0)
 const end=travel44Pose('trainMiss',4.5)
 assert.deepEqual(end.feet.map(e=>e.point[1]),[326,326])
 assert.ok(!end.inside)
})
test('All six canvas renderers execute the actual drawing functions throughout their timelines',()=>{
 const f=()=>{}, c={}
 const p={c,box:f,grad:()=> '#fff',fill:f,line:f,oval:f,group:(_x,_y,_a,draw)=>draw(),fade:(_a,draw)=>draw()}
 c.fillText=f
 for(const scene of Object.values(travel44Motion))for(let i=0;i<32;i++){
  assert.doesNotThrow(()=>scene.draw(p,i*scene.duration/32),`draw ${scene.id} frame ${i}`)
 }
})
