import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import {high60Pose,long60Pose,longCamera60,dive60Pose,bungee60Pose,score60Pose,sports60Motion} from './vocab-svg/lessons/sports60Motion.js'
const lesson=readFileSync(new URL('./vocab-svg/lessons/lesson60.jsx',import.meta.url),'utf8')
const art=readFileSync(new URL('./vocab-svg/lessons/Sports60Context.jsx',import.meta.url),'utf8')
test('the five original shortlisted sports verbs use the controlled Canvas path',()=>{
 assert.deepEqual(Object.keys(sports60Motion),['high jump','long jump','diving','bungee jumping','score'])
 assert.match(lesson,/<RoutineCanvas scene={scene} still={still}/)
})
test('high jump clears the same fixed bar; long jump travels from the planted board to sand',()=>{
 const high=high60Pose(2.05),end=high60Pose(3.9),start=high60Pose(.4)
 assert.equal(start.bar,high.bar);assert.equal(high.bar,end.bar)
 assert.ok(Math.abs(high.center[0]-high.barX)<12)
 assert.ok(high.head[1]+15<high.bar&&high.feet[1]+15<high.bar)
 assert.ok(end.center[0]>high.barX+65&&end.center[1]>260)
 const before=long60Pose(1.34),air=long60Pose(2.34),after=long60Pose(3.45)
 assert.equal(before.feet[1][1],319)
 assert.ok(Math.abs(before.feet[1][0]*longCamera60.s+longCamera60.tx-before.boardX)<4)
 assert.ok(air.air>0&&air.air<1&&air.feet.every(x=>x[1]<233))
 assert.ok(after.hip[0]>before.boardX+200&&after.feet.every(x=>x[1]===319))
 for(let t=.1;t<4.88;t+=.018){const q=long60Pose(t),top=Math.min(q.hip[1]-137,...q.hands.map(y=>y[1]-9));assert.ok(longCamera60.ty+longCamera60.s*top>12)}
})
test('diver begins on the board and the hands cross the water first',()=>{
 const initial=dive60Pose(.1)
 assert.equal(Math.round(initial.feet[1]),210)
 let first
 for(let t=.1;t<4.5;t+=.005){const a=dive60Pose(t);if(a.wet){first=a;break}}
 assert.ok(first&&first.hands[1]>=first.water&&first.head[1]<first.water-18)
 assert.ok(dive60Pose(3.33).head[1]>=first.water)
})
test('bungee anchor does not drift; cord elongates then rebounds',()=>{
 const a=bungee60Pose(.81),b=bungee60Pose(2.52),c=bungee60Pose(3.55)
 assert.deepEqual(a.anchor,b.anchor);assert.deepEqual(b.anchor,c.anchor)
 assert.ok(a.center[1]<b.center[1]&&b.center[1]>c.center[1]+60)
 assert.ok(a.dist+50<b.dist&&c.dist<b.dist)
})
test('the entire ball crosses one fixed goal line before exactly one score increment',()=>{
 const a=score60Pose(2.95),b=score60Pose(3.08),c=score60Pose(3.18),d=score60Pose(4.2)
 assert.equal(a.score,1);assert.equal(b.score,1);assert.equal(c.score,2);assert.equal(d.score,2)
 assert.ok(b.ball[0]>b.scoreLine&&b.ball[0]-b.ballRadius<b.scoreLine)
 assert.ok(c.ball[0]-c.ballRadius>=c.scoreLine)
})
test('related sport illustrations keep physical discriminators in the rendered component',()=>{
 for(const part of ['shuttle','field-ball','puck','single-blade','double-blade','oarlocks','air-tank','air-tube','rigid-wing','flexible-canopy'])
  assert.ok(art.includes(`'${part}'`)||art.includes(`"${part}"`),part)
})
