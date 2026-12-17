import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {directions46Motion,directions46Pose,directions46Routes} from './vocab-svg/lessons/directions46Motion.js'
import {routeStops} from './vocabularyNeighborhoodRoute.js'
const source=await readFile(new URL('./vocab-svg/lessons/Directions46Context.jsx',import.meta.url),'utf8')
const registry=await readFile(new URL('./vocab-svg/lessons/lesson46.jsx',import.meta.url),'utf8')
const root=new URL('../../public/audio/artico-course/v1/',import.meta.url)
const {clips}=JSON.parse(await readFile(new URL('index/vocab-46.json',root),'utf8'))
const terms=[...source.match(/^export const directions46Terms=Object.freeze\(\[(.+)\]/m)[1].matchAll(/'([^']+)'/g)].map(m=>m[1])
test('13 literal route-scale changes and all three timed directions keep exact source audio',async()=>{
 assert.equal(terms.length,13);assert.equal(Object.keys(directions46Motion).length,3)
 assert.match(registry,/RoutineCanvas scene=\{scene\} still=\{still\}/)
 for(const term of [...terms,...Object.keys(directions46Motion)]){
  assert.ok(registry.includes(`'${term}':`) || registry.includes(`  ${term}:`),term)
  assert.ok((await readFile(new URL(clips[term][1],root))).length>1000,term)
 }
})
test('Only the first-left takes the first crossing; second-right and going past clearly continue on the original street',()=>{
 assert.equal(directions46Routes['take the first left'],routeStops.firstLeft)
 assert.equal(directions46Routes['take the second right'],routeStops.secondRight)
 for(const term of Object.keys(directions46Routes)){
  const d=directions46Pose(term,0),e=directions46Pose(term,3.7)
  assert.deepEqual([d.x,d.y],[306,309])
  assert.equal(d.heading,-Math.PI/2)
  assert.ok(e.stopped&&e.distance===e.total)
 }
 const f=directions46Pose('take the first left',3.7),r=directions46Pose('take the second right',3.7),p=directions46Pose('go past',3.7)
 assert.ok(f.x<306&&f.y===251)
 assert.ok(r.x>306&&r.y===160)
 assert.ok(p.x===306&&p.y<160)
 assert.match(source,/1000\/1609/)
 assert.match(source,/ratio:\[0,\.25,\.5,\.75,1\]/)
})
test('The three walking canvases execute their drawing functions before we accept the actual browser footage',()=>{
 const f=()=>{},p={c:{fillText:f},box:f,grad:()=> '#fff',fill:f,line:f,oval:f,group:(_x,_y,_a,draw)=>draw()}
 for(const scene of Object.values(directions46Motion))for(let i=0;i<35;i++)assert.doesNotThrow(()=>scene.draw(p,i*scene.duration/35))
})
