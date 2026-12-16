import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import * as s from './vocab-svg/lessons/actions59Geometry.js'
import {actions59Motion} from './vocab-svg/lessons/actions59Motion.js'

test('all eighteen exact course actions use the shared reduced-motion and visibility-aware Canvas',()=>{
 const expected=['climb','crawl','fall (action)','jump','run','sit down','stand up','blow','catch','hit','kick','lift','open','close','pull','push','shake','throw']
 assert.deepEqual(Object.keys(actions59Motion),expected)
 assert.equal(new Set(Object.values(actions59Motion).map(a=>a.id)).size,18)
 assert.match(readFileSync(new URL('./vocab-svg/lessons/lesson59.jsx',import.meta.url),'utf8'),/<RoutineCanvas scene={scene} still={still}/)
})
test('leg/arm joints use two fixed lengths when reachable',()=>{
 for(const bend of [-1,1]){
  const j=s.joint59([30,50],[93,65],53,57,bend)
  assert.ok(Math.abs(Math.hypot(j[0]-30,j[1]-50)-53)<.001)
  assert.ok(Math.abs(Math.hypot(j[0]-93,j[1]-65)-57)<.001)
 }
})
test('climber moves opposite grips between known stationary rungs and gains height',()=>{
 const a=s.climb59Pose(.25),b=s.climb59Pose(.82),c=s.climb59Pose(1.37),d=s.climb59Pose(4.86)
 assert.deepEqual(a.hands[1],b.hands[1]);assert.ok(b.hands[0][0]<a.hands[0][0])
 assert.ok(c.rungs.includes(c.hands[0][1])&&c.hands[0][1]<a.hands[0][1])
 assert.ok(d.hip[1]<a.hip[1]-75&&d.feet[0][1]<a.feet[0][1]-70)
})
test('a grounded crawl moves two opposite limbs, a run has a genuine airborne phase',()=>{
 let both=0,planted=0
 for(let t=.1;t<4.75;t+=.01){
  const c=s.crawl59Pose(t),r=s.run59Pose(t)
  assert.equal(c.hip[1],252)
  assert.ok(Math.abs(c.hands[0][1]+4-c.knees[1][1]-6)<.01)
  assert.ok(Math.abs(c.hands[1][1]+10-c.knees[0][1]-11)<.01)
  if(r.feet.every(x=>x[1]<s.floor59-.5))both++
  else planted++
 }
 assert.ok(both>10&&planted>100)
})
test('jump pushes from stationary feet after loading and returns to them; fall lowers without rising from balance',()=>{
 const rest=s.jump59Pose(.24),load=s.jump59Pose(.94),air=s.jump59Pose(1.93),land=s.jump59Pose(2.85)
 assert.deepEqual(rest.feet,load.feet);assert.ok(load.sink>20&&air.feet.every(x=>x[1]<rest.feet[0][1]-95))
 assert.ok(land.sink>20&&land.feet.every(x=>x[1]===s.floor59))
 const cam=s.jumpCamera59
 for(let t=0;t<=4.57;t+=.015){const pose=s.jump59Pose(t);const highest=Math.min(pose.hip[1]-138,...pose.hands.map(y=>y[1]-9));assert.ok(cam.ty+cam.scale*highest>15)}
 assert.ok(Math.abs(cam.ty+s.floor59*cam.scale-s.floor59)<.01)
 const poses=[.2,.8,1.2,1.7,2.3,3.6].map(t=>s.fall59Pose(t))
 assert.ok(poses.every((p,i)=>i===0||p.hip[1]>=poses[i-1].hip[1]))
 assert.ok(poses.at(-1).lean>1.42&&poses[0].feet[0][1]===s.floor59)
})
test('sit and stand are exact opposite progress on one chair above two anchored feet',()=>{
 const a=s.chair59Pose(.2),b=s.chair59Pose(4.1),c=s.chair59Pose(.2,true),d=s.chair59Pose(4.1,true)
 assert.deepEqual(a.hip,d.hip);assert.deepEqual(b.hip,c.hip)
 assert.deepEqual(a.feet,b.feet);assert.deepEqual(a.feet,c.feet);assert.deepEqual(a.seat,b.seat)
 assert.ok(b.hip[0]<a.hip[0]&&b.hip[1]>a.hip[1]+40)
})
test('volleyball changes direction once, kick waits for the planted-foot contact and a catch holds the ball',()=>{
 const f=(t,k)=>s.ball59Pose(t,k),pre=f(1.4,'hit'),hit=f(1.45,'hit'),after=f(1.6,'hit')
 assert.ok(pre.ball[0]>hit.ball[0]&&after.ball[0]>hit.ball[0])
 const k=f(1.73,'kick')
 assert.equal(k.feet[0][1],s.floor59);assert.equal(k.striking[0]+22,k.ball[0]-k.r)
 assert.equal(f(.51,'kick').ball[0],k.ball[0]);assert.ok(f(2.45,'kick').ball[0]>k.ball[0]+20)
 assert.ok(!f(1.6,'catch').held&&f(2.19,'catch').held)
 assert.deepEqual(f(2.5,'catch').ball,f(4.0,'catch').ball)
})
test('throw has no snap at release; independent motion follows the exact hand contact',()=>{
 const f=(t)=>s.ball59Pose(t,'throw')
 const a=f(1.909),b=f(1.91),c=f(2.9)
 assert.ok(a.held&&!c.held)
 assert.ok(Math.hypot(a.ball[0]-b.ball[0],a.ball[1]-b.ball[1])<.05)
 assert.ok(c.ball[0]>b.ball[0]+65)
})
test('lift and door carry hands with a real prop attachment; same hinge never slides',()=>{
 const a=s.lift59Pose(.3),b=s.lift59Pose(1.25),c=s.lift59Pose(3.29)
 assert.equal(a.box[1],b.box[1]);assert.ok(c.box[1]<b.box[1]-80)
 assert.deepEqual(b.handles,b.hands);assert.deepEqual(c.handles,c.hands)
 const open=s.door59Pose(3.6),close=s.door59Pose(3.6,true),before=s.door59Pose(.3)
 assert.deepEqual(open.hinge,close.hinge);assert.ok(open.gap>60&&before.gap===0&&close.gap===0)
 assert.deepEqual(open.handle,open.hands[0]);assert.deepEqual(close.handle,close.hands[0])
 assert.deepEqual(open.feet,before.feet)
})
test('cart signs follow grip position; wind and jar move only with the given event',()=>{
 const a=s.cart59Pose(.2),b=s.cart59Pose(4.1),c=s.cart59Pose(.2,true),d=s.cart59Pose(4.1,true)
 assert.ok(b.x>a.x&&d.x<c.x&&b.rotation>0&&d.rotation<0)
 assert.deepEqual(a.feet,b.feet);assert.deepEqual(b.handle,b.hands[0]);assert.deepEqual(d.handle,d.hands[0])
 assert.equal(s.wind59Pose(.4).rotation,0);assert.ok(s.wind59Pose(1.4).rotation>0)
 assert.equal(s.shake59Pose(.2).amount,0);assert.ok(Math.abs(s.shake59Pose(2.17).fillerLag)>.3)
})
test('every storyboard draws all stages on the safe Canvas API with finite numeric geometry',()=>{
 let calls=0
 const p={c:{fillText(){calls++}},fade(k,fn){assert.ok(Number.isFinite(k));fn()},group(x,y,a,fn){assert.ok([x,y,a].every(Number.isFinite));fn()},mask(d,f){assert.equal(typeof d,'string');f()}}
 for(const name of ['line','fill','oval','box','grad'])p[name]=(...args)=>{calls++;assert.ok(args.every(v=>typeof v!=='number'||Number.isFinite(v)),[name,args]);if(name==='grad')return '#fff'}
 for(const [name,scene] of Object.entries(actions59Motion)){
  const checked=calls
  for(const t of [0,.45,.9,1.44,1.8,2.76,3.61,scene.poster,scene.duration-.03])scene.draw(p,t)
  assert.ok(calls-checked>100,name)
 }
})
