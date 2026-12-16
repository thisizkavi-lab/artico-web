import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {tablePose,table32Motion,glassLiquid} from './vocab-svg/lessons/table32Motion.js'

const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-32.json',root),'utf8'))
const vec=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])

test('Bite changes the same apple once and nibble makes three persistent incremental changes',()=>{
 assert.deepEqual([.8,1.23,1.26,2.1].map(t=>tablePose('bite',t).count),[0,0,1,1])
 assert.deepEqual([.8,1.28,1.67,2.19].map(t=>tablePose('nibble',t).count),[0,1,2,3])
 assert.equal(tablePose('bite',1.20).reach,1)
 assert.equal(tablePose('nibble',1.91).reach,1)
 assert.ok(tablePose('bite',1.0).object[0]>tablePose('bite',1.2).object[0])
})
test('The jaw keeps moving after food leaves the hand, while a swallow raises the throat once',()=>{
 const early=tablePose('chew',.52),clench=tablePose('chew',1.12),release=tablePose('chew',1.35)
 assert.equal(early.food,'morsel')
 assert.equal(clench.food,null);assert.equal(clench.open,0)
 assert.ok(clench.jaw>release.jaw+.45)
 assert.equal(tablePose('chew',1.2).throat,0)
 assert.equal(tablePose('swallow',.85).throat,0)
 assert.ok(tablePose('swallow',1.24).throat>.95)
 assert.equal(tablePose('swallow',1.24).jaw,0)
 assert.ok(Math.abs(tablePose('swallow',1.56).throat)<1e-10)
 assert.ok(tablePose('swallow',1.89).open>.55)
})
test('Sip uses an almost full glass and gulp removes more in one steep continuous movement',()=>{
 for(const word of ['sip','gulp']){
  for(let t=0;t<=3.6;t+=.016){
   const p=tablePose(word,t), g=glassLiquid(p.object,p.rotation,p.amount)
   assert.ok(Math.abs(g.actual-p.amount)<.00001)
   assert.ok(g.y>=g.glass[0][1]-.001,`${word} ${t}: liquid never floats over lowest rim`)
   if(p.reach===1)assert.ok(vec(g.glass[0],p.mouth)<.000001)
  }
 }
 const sip=[tablePose('sip',1.06),tablePose('sip',1.55)]
 const gulp=[tablePose('gulp',1.06),tablePose('gulp',1.55)]
 assert.ok(Math.abs(sip[0].amount-sip[1].amount)<.075)
 assert.ok(gulp[0].amount-gulp[1].amount>.3)
 assert.ok(Math.abs(gulp[1].rotation)>Math.abs(sip[1].rotation)*2.9)
})
test('Fixed human arm lengths stay reachable in all six motions; original audio identities resolve',async()=>{
 assert.equal(Object.keys(table32Motion).length,6)
 for(const word of Object.keys(table32Motion)){
  for(let t=0;t<=3.6;t+=.016){
   const {elbow,wrist}=tablePose(word,t)
   assert.ok(Math.abs(vec([218,258],elbow)-110)<.00001,`${word} upper arm ${t}`)
   assert.ok(Math.abs(vec(elbow,wrist)-101)<.00001,`${word} forearm ${t}`)
  }
  assert.ok(clips[word])
  const original=await readFile(new URL(clips[word][1],root))
  assert.ok(original.length>1000,word)
 }
})
