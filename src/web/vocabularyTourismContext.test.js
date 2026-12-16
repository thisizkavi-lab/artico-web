import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {tourism48Motion,stopOff48Pose,seeOff48Pose} from './vocab-svg/lessons/tourism48Motion.js'

const source=new URL('./vocab-svg/lessons/Tourism48Context.jsx',import.meta.url)
const keySource=readFileSync(source,'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson48.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-48.json',import.meta.url),'utf8')).clips
const details=keySource.match(/export const tourism48Terms=Object.freeze\(\[([\s\S]+?)\]\)/)[1]
const expected=[...details.matchAll(/'([^']+)'/g)].map(r=>r[1])
const motions=['stop off','see somebody off / see off somebody']
test('13 precise tourism stills plus two purposeful motion keys retain exact source renderers and original media',()=>{
 assert.equal(expected.length,13);assert.equal(new Set(expected).size,13)
 assert.deepEqual(Object.keys(tourism48Motion),motions)
 for(const word of [...expected,...motions]){
  assert.ok(clips[word],word)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[word][1],import.meta.url)).length>1000,word)
  assert.ok(registry.includes(`'${word}':`),word)
 }
 assert.match(registry,/Object.entries\(tourism48Motion\).*<RoutineCanvas scene=\{scene\} still=\{still\}/)
 assert.match(keySource,/A to B, not the whole trip/)
 assert.match(keySource,/One very rare chance in a person’s life/)
 assert.match(keySource,/this pool’s busy summer season/)
})
test('A genuine intermediate stop keeps the same car and route; traveler exits, collects, returns, and continues',()=>{
 const [out,breakAt,returning,end]=[1.1,2.5,3.55,5.48].map(stopOff48Pose)
 assert.equal(out.inCar,true)
 assert.ok(stopOff48Pose(1.49).actorScale<.63&&stopOff48Pose(1.49).actorAlpha<.45)
 assert.ok(stopOff48Pose(4.16).actorScale<.63&&stopOff48Pose(4.16).actorAlpha<.25)
 assert.equal(breakAt.inCar,false);assert.equal(breakAt.carX,returning.carX)
 assert.ok(breakAt.x>breakAt.doorX+145)
 assert.ok(returning.x<breakAt.x);assert.equal(returning.bag,true);assert.equal(end.bag,true)
 assert.equal(end.inCar,true);assert.ok(out.routeX<breakAt.routeX&&breakAt.routeX<end.routeX)
 assert.ok(end.carX>breakAt.carX+330)
 assert.ok(Math.abs(stopOff48Pose(4.2).x-stopOff48Pose(4.2).doorX)<5)
})
test('Farewell separates a planted platform waver from the travelling companion through the whole train exit',()=>{
 const poses=[.27,.98,1.41,2.75,3.83,4.88].map(seeOff48Pose)
 assert.deepEqual(poses.map(x=>[x.fx,x.fy]),poses.map(()=>[153,320]))
 const arm0=poses[0].waverWrist, arm1=poses[1].waverWrist, arm2=poses[2].waverWrist
 assert.ok(arm0[1]>arm1[1]+45);assert.notDeepEqual(arm1,arm2);assert.ok(poses.at(-1).waverWrist[1]>280)
 assert.ok(poses.every(x=>Math.abs(x.windowX-x.trainX-100)<1e-8))
 assert.ok(poses[2].windowX<poses[3].windowX&&poses[3].windowX<poses[4].windowX)
 assert.ok(poses.at(-1).trainX-226>500)
})
test('Every phase executes all painter calls and supplies real visible captions with no invalid geometry',()=>{
 const okay=(...args)=>{assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)),args)}
 const probe={c:{fillText:okay},box:okay,line:okay,fill:okay,oval:okay,grad:()=> '#fff',
  group:(x,y,a,draw)=>{okay(x,y,a);draw()},mask:(_d,draw)=>draw(),fade:(a,draw)=>{okay(a);draw()}}
 for(const scene of Object.values(tourism48Motion))
  for(let t=0;t<=scene.duration;t+=.09){assert.ok(scene.poster<scene.duration);scene.draw(probe,t)}
})
