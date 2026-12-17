import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {lodging47Motion,arrival47Pose,landing47Pose} from './vocab-svg/lessons/lodging47Motion.js'
const source=await readFile(new URL('./vocab-svg/lessons/Lodging47Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson47.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-47.json',root),'utf8'))
const terms=[...source.match(/^export const lodging47Terms=Object.freeze\(\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
test('18 lodging contrasts and three timed travel scenes keep natural recorded words from their exact source',async()=>{
 assert.equal(terms.length,18)
 assert.equal(Object.keys(lodging47Motion).length,3)
 assert.match(registry,/RoutineCanvas scene=\{scene\} still=\{still\}/)
 for(const term of [...terms,...Object.keys(lodging47Motion)]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Key handoffs really run in opposite directions and converge at the same person-to-person physical point',()=>{
 const arrive=t=>arrival47Pose('check in',t),leave=t=>arrival47Pose('check out',t)
 assert.equal(arrive(1.32).guestOwns,false);assert.equal(arrive(2.85).guestOwns,true)
 assert.equal(leave(1.32).guestOwns,true);assert.equal(leave(2.85).guestOwns,false)
 for(const s of [arrive,leave]){
  const exact=s(2.14);assert.deepEqual(exact.guest,exact.clerk)
  assert.deepEqual(exact.card,exact.guest)
  for(let i=0;i<482;i++)assert.deepEqual(s(i/100).card,s(i/100).guestOwns?s(i/100).guest:s(i/100).clerk)
 }
})
test('The actual main wheels contact level runway before the nose, and forward motion does not stop at touchdown',()=>{
 const air=landing47Pose(2.0),touch=landing47Pose(2.34),end=landing47Pose(3.4)
 assert.ok(air.mainBottom<304&&air.noseBottom<304)
 assert.equal(touch.mainBottom,304);assert.ok(touch.noseBottom<304)
 assert.equal(end.noseBottom,304);assert.equal(end.mainBottom,304);assert.ok(end.dRoll>40)
 const before=(touch.x-landing47Pose(2.33).x)/.01,after=(landing47Pose(2.35).x-touch.x)/.01
 assert.ok(before>59&&after>59&&Math.abs(before-after)<1,[before,after])
})
test('Canvas paint executes the actual room and landing renderers throughout all active frames',()=>{
 const f=()=>{},c={fillText:f},p={c,box:f,grad:()=> '#fff',fill:f,line:f,oval:f,group:(_x,_y,_a,draw)=>draw()}
 for(const scene of Object.values(lodging47Motion))for(let i=0;i<34;i++)assert.doesNotThrow(()=>scene.draw(p,i*scene.duration/34),scene.id)
})
