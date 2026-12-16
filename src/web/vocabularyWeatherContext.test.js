import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {thunder51Pose,thunder51Scene} from './vocab-svg/lessons/weather51Thunder.js'
const source=readFileSync(new URL('./vocab-svg/lessons/Weather51Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson51.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-51.json',import.meta.url),'utf8')).clips
const groups=['hotSurface','scales','weathers','skyKinds','rains']
const covered=groups.flatMap(g=>[...source.match(new RegExp(`const ${g}=([^\\n]+)`))[1].matchAll(/'([^']+)'/g)].map(m=>m[1]))
covered.push('lightning','thundery','thunder')
test('35 weather contrasts and the single new motion keep compatible source and original media',()=>{
 assert.equal(covered.length,36);assert.equal(new Set(covered).size,36)
 for(const term of covered){
  assert.ok(registry.includes(`'${term}':`)||registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[term][1],import.meta.url)).length>1000,term)
 }
 assert.match(registry,/thunder: \(_uid,_term,still\)=> <RoutineCanvas scene=\{thunder51Scene\} still=\{still\}/)
})
test('Temperature examples and measured weather quantities use consistent relationships without literalizing boiling weather',()=>{
 assert.match(source,/boiling:\[40,'Very hot outside','open'\]/)
 assert.match(source,/boil\?100:0,f=boil\?212:32/)
 assert.match(source,/Usually warm/)
 assert.match(source,/A prediction, not something observed yet/)
 assert.match(source,/Several days|several days/)
 assert.match(source,/An example, not a universal cutoff/)
})
test('Only one restrained flash precedes a distinct delayed vibration, after which the window returns to rest',()=>{
 const [before,light,gap,notice,quiet]=[.35,.84,1.6,2.75,4.1].map(thunder51Pose)
 assert.equal(before.bolt,false);assert.equal(light.bolt,true);assert.equal(light.rumble,false);assert.equal(light.vibration,0)
 assert.equal(gap.bolt,false);assert.equal(gap.rumble,false);assert.equal(gap.vibration,0)
 assert.equal(notice.bolt,false);assert.equal(notice.rumble,true);assert.ok(Math.abs(notice.vibration)>.1);assert.ok(notice.notice>.9)
 assert.equal(quiet.vibration,0);assert.ok(thunder51Pose(thunder51Scene.poster).rumble)
 const interval=Array.from({length:100},(_,i)=>thunder51Pose(i*.05)).filter(s=>s.bolt)
 assert.ok(interval.length>=5&&interval.length<=7)
})
test('Full storyboard renders each effective paint operation for every stage with sane numeric inputs',()=>{
 const okay=(...args)=>assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)),args)
 const p={c:{fillText:okay},box:okay,line:okay,fill:okay,oval:okay,grad:()=> '#ddd',group:(x,y,a,cb)=>{okay(x,y,a);cb()},mask:(_,cb)=>cb(),fade:(alpha,cb)=>{okay(alpha);cb()}}
 for(let t=0;t<thunder51Scene.duration;t+=.067)thunder51Scene.draw(p,t)
})
