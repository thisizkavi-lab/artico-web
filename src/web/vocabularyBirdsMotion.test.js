import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {flap56Pose,glide56Pose,hatch56Pose,peck56Pose,swoop56Pose,birds56Motion} from './vocab-svg/lessons/birds56Motion.js'

const arts=readFileSync(new URL('./vocab-svg/lessons/Birds56Context.jsx',import.meta.url),'utf8')
const registry=readFileSync(new URL('./vocab-svg/lessons/lesson56.jsx',import.meta.url),'utf8')
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-56.json',import.meta.url),'utf8')).clips
const terms=['birds','insects','anatomy'].flatMap(g=>[...arts.match(new RegExp(`const ${g}=([^\\n]+)`))[1].matchAll(/'([^']+)'/g)].map(m=>m[1]))
test('18 original bird and insect context illustrations plus 5 motions retain exact course keys and clips',()=>{
 assert.equal(terms.length,18);assert.equal(new Set(terms).size,18)
 assert.deepEqual(Object.keys(birds56Motion),['flap','glide','hatch','peck','swoop'])
 for(const term of [...terms,...Object.keys(birds56Motion)]){
  assert.ok(registry.includes(`'${term}':`)||registry.includes(`  ${term}:`),term)
  assert.ok(clips[term],term)
  assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+clips[term][1],import.meta.url)).length>1000,term)
 }
 assert.equal((arts.match(/const legs6=\[([^\]]+)\]/)[1].match(/M\d+/g)||[]).length,3)
 assert.equal((arts.match(/const legs8=\[([^\]]+)\]/)[1].match(/M\d+/g)||[]).length,4)
})
test('Flapping is rooted without movement; gliding translates smoothly on entirely fixed wing geometry',()=>{
 const swings=[.52,.73,.82,1.15,1.33,1.65,2.06,2.53,3.13].map(flap56Pose)
 assert.ok(swings.every(s=>s.x===304&&s.y===184&&s.footY===282))
 assert.ok(swings.some(s=>s.angle<-.54)&&swings.some(s=>s.angle>.54))
 const slides=[.74,1.84,2.94,4.04].map(glide56Pose)
 assert.ok(slides.every(s=>s.wings[0]===slides[0].wings[0]&&s.wings[1]===slides[0].wings[1]))
 assert.ok(slides.every((p,i)=>!i||Math.abs(p.x-slides[i-1].x-346/4.34*1.1)<1e-8))
})
test('Hatching opens the same egg after real partial cracks, then reveals a progressively emerging chick',()=>{
 const [closed,cracking,opening,emerging,open]=[.32,1.07,2.1,2.8,4.35].map(hatch56Pose)
 assert.equal(closed.crack,0);assert.ok(cracking.crack>.2&&cracking.crack<.8&&!cracking.open)
 assert.ok(opening.crack>.98&&!opening.open);assert.ok(emerging.open&&emerging.rise>.15)
 assert.ok(open.beakY<emerging.beakY&&open.open)
 assert.deepEqual(open.shell,[216,266])
})
test('Three different pecks place the actual tip on the seed and remove just that seed after contact',()=>{
 for(const [i,t] of [1.315,2.39,3.5].entries()){
  const s=peck56Pose(t);assert.ok(s.contact);assert.equal(s.beak[0],s.seeds[i].x);assert.equal(s.beak[1],s.seeds[i].y)
  assert.deepEqual(s.seeds.map(k=>k.remaining),[0,1,2].map(j=>j>=i))
  const [x,y]=s.head,a=s.headTilt
  assert.ok(Math.hypot(x+40*Math.cos(a)-3*Math.sin(a)-s.beak[0],y+40*Math.sin(a)+3*Math.cos(a)-s.beak[1])<1e-8)
 }
 assert.equal(peck56Pose(4.2).seeds.filter(k=>k.remaining).length,0)
})
test('Swooping falls steeply, curves above the ground and exits without touching it',()=>{
 const early=swoop56Pose(1.37),low=swoop56Pose(2.65),late=swoop56Pose(3.92)
 assert.ok(early.angle>.2&&low.y>230&&late.angle<-.1)
 assert.ok(early.y<low.y&&low.y>late.y)
 const frames=Array.from({length:145},(_,i)=>swoop56Pose(i*.035))
 assert.ok(frames.every(f=>f.clearance>40))
 assert.ok(frames.some(f=>f.bend>.6))
})
test('Five different responsive canvas sequences can each execute all real paint calls',()=>{
 const f=(...args)=>assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)),args)
 const p={c:{fillText:f},box:f,line:f,fill:f,oval:f,grad:()=> '#ddd',group:(x,y,a,cb)=>{f(x,y,a);cb()},mask:(_,cb)=>cb()}
 for(const s of Object.values(birds56Motion))
  for(let t=0;t<s.duration;t+=.067)s.draw(p,t)
})
