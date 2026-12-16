import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {pottery58Pose,knit58Pose,sewing58Pose,free58Motion} from './vocab-svg/lessons/free58Motion.js'
const staticSource=readFileSync(new URL('./vocab-svg/lessons/Free58Context.jsx',import.meta.url),'utf8')
const svg=readFileSync(new URL('./vocab-svg/lessons/lesson58.jsx',import.meta.url),'utf8')
test('pottery starts unopened, wheel rotates under an unchanged base and the opposing hands move with the wall',()=>{
 const a=pottery58Pose(.25),b=pottery58Pose(1.48),c=pottery58Pose(3.69),d=pottery58Pose(4.7)
 assert.equal(a.open,0);assert.ok(b.open>.9)
 assert.deepEqual(c.wheel,a.wheel);assert.equal(c.base,a.base)
 assert.ok(c.top<a.top-96&&c.spin>a.spin);assert.equal(d.release,1)
 assert.ok(c.inside[0]<c.wheel[0]+c.rim && c.outside[0]>c.wheel[0]+c.rim)
})
test('each knit cycle inserts, wraps, draws through and then transfers exactly one stitch',()=>{
 for(const [i,start] of [.38,1.87,3.36].entries()){
  const before=knit58Pose(start+.12),inside=knit58Pose(start+.47),wrapped=knit58Pose(start+.71),drawn=knit58Pose(start+.98),end=knit58Pose(start+1.25)
  assert.ok(inside.insert>before.insert&&inside.wrap<.05)
  assert.ok(wrapped.wrap>.9&&wrapped.pull===0)
  assert.ok(drawn.pull>.8&&drawn.slip<.7)
  assert.equal(before.finished,i);assert.equal(end.finished,i+1)
  assert.deepEqual(drawn.center,before.center)
 }
})
test('the needle enters, travels below the exact fabric plane and rises; thread slack decreases',()=>{
 for(const [i,start] of [.43,1.77,3.11].entries()){
  const a=sewing58Pose(start+.04),b=sewing58Pose(start+.40),c=sewing58Pose(start+.74),d=sewing58Pose(start+1.17)
  assert.ok(a.tip[1]<a.entry[1]&&b.tip[1]>b.entry[1])
  assert.ok(b.tip[0]<b.exit[0]&&c.tip[0]>=c.exit[0]-2)
  assert.ok([a,b,c,d].every(p=>p.eye[1]<p.entry[1]-12))
  assert.ok(d.tip[1]<d.exit[1]&&d.slack<b.slack)
  assert.ok(d.finished>=i)
  assert.ok(Math.abs(Math.hypot(d.tip[0]-d.eye[0],d.tip[1]-d.eye[1])-53)<.001)
 }
})
test('all three authored actions use the visibility and reduced-motion renderer',()=>{
 assert.deepEqual(Object.keys(free58Motion),['do pottery','knit','sew'])
 assert.match(svg,/<RoutineCanvas scene={scene} still={still}/)
})

test('the loose stem crosses the arranger’s actual hand before it joins the vase',()=>{
 assert.match(staticSource,/data-free58-part="stem-held-by-hand"[\s\S]*M132 54 145 71[\s\S]*cx="145" cy="71"/)
})
