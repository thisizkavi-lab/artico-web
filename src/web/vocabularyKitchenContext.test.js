import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {kitchen33Pose,kitchen33Bubbles,kitchen33Motion} from './vocab-svg/lessons/kitchen33Motion.js'

const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-33.json',root),'utf8'))
const restaurant=await readFile(new URL('./vocab-svg/lessons/Restaurant33Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson33.jsx',import.meta.url),'utf8')

test('Grating, mashing and rolling apply repeatable physical strokes with persistent results',()=>{
 assert.deepEqual([.45,1.34,2.11,2.89].map(t=>kitchen33Pose('grate',t).after),[0,1,2,3])
 assert.deepEqual([.45,1.18,2.70,3.59].map(t=>kitchen33Pose('mash',t).progress),[0,.25,.75,1])
 const peak=kitchen33Pose('grate',1.26),rest=kitchen33Pose('grate',1.56)
 assert.ok(peak.fragment[1]-rest.fragment[1]>60)
 assert.equal(peak.left.join(','),rest.left.join(','))
 assert.ok(kitchen33Pose('mash',1.13).right[1]-kitchen33Pose('mash',1.5).right[1]>50)
 const depths=Array.from({length:30},(_,i)=>kitchen33Pose('roll',i*.12))
 assert.ok(Math.max(...depths.map(x=>x.zoom))-Math.min(...depths.map(x=>x.zoom))>54)
 assert.ok(depths.at(-1).progress>depths[2].progress+.8)
 assert.ok(depths.every(r=>r.right[1]===r.left[1]))
})
test('Mix and peel preserve progress and the same pot has fewer, smaller edge bubbles at a simmer',()=>{
 const stage=[.5,1.2,2.2,3.8]
 const mix=stage.map(t=>kitchen33Pose('mix',t).progress),peel=stage.map(t=>kitchen33Pose('peel',t).shownBand)
 assert.ok(mix.every((v,i)=>!i||v>mix[i-1]))
 assert.ok(peel.every((v,i)=>!i||v>peel[i-1]))
 const stir=kitchen33Pose('stir',1.5)
 assert.notDeepEqual(stir.spoon,stir.lag)
 assert.ok(Math.abs(stir.spoon[0]-stir.bowl[0])<=57)
 const hard=stage.flatMap(t=>kitchen33Bubbles('boil',t)), soft=stage.flatMap(t=>kitchen33Bubbles('simmer',t))
 assert.ok(hard.length>soft.length*5&&soft.length>0)
 assert.ok(hard.some(b=>b.r>7)&&soft.every(b=>b.r<5.5))
 assert.ok(hard.some(b=>Math.hypot(b.x,(b.y-10)/.23)<65))
 assert.ok(soft.every(b=>Math.hypot(b.x,(b.y-10)/.23)>=66))
 assert.deepEqual(kitchen33Pose('boil',.43).bowl,kitchen33Pose('simmer',2.13).bowl)
})
test('Art registry retains slice and still flags, and every changed term points at a real original recording',async()=>{
 assert.equal(Object.keys(kitchen33Motion).length,8)
 const keys=[...restaurant.match(/restaurant33Terms=Object\.freeze\(\[(.+)\]\)/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
 assert.equal(keys.length,19)
 const changed=[...Object.keys(kitchen33Motion),...keys]
 assert.equal(new Set(changed).size,27)
 assert.match(registry,/action="slice"/)
 assert.match(registry,/_term, still\) => <RoutineCanvas scene=\{scene\} still=\{still\}/)
 for(const term of changed){
  assert.ok(clips[term],term)
  const bytes=await readFile(new URL(clips[term][1],root))
  assert.ok(bytes.length>1000,term)
 }
})
test('Restaurant examples distinguish separate payments from equal split without changing identical totals',()=>{
 assert.match(restaurant,/\['Soup','\$17'\]/)
 assert.match(restaurant,/\['Tofu','\$23'\]/)
 assert.equal(17+23,20+20)
 assert.equal((restaurant.match(/\['Half of \$40','\$20'\]/g)||[]).length,2)
 assert.match(restaurant,/Payment recorded/)
 assert.match(restaurant,/Amount due/)
})
