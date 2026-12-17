import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import {offside61Pose,goal61Pose,throw61Pose,soccer61Motion} from './vocab-svg/lessons/soccer61Motion.js'
const lesson=readFileSync(new URL('./vocab-svg/lessons/lesson61.jsx',import.meta.url),'utf8')
const cards=readFileSync(new URL('./vocab-svg/lessons/Soccer61Context.jsx',import.meta.url),'utf8')
test('exact lesson keys use the context and three timed scenes without changing the corpus',()=>{
 assert.deepEqual(Object.keys(soccer61Motion),['offside','score a goal','throw-in'])
 assert.match(lesson,/for \(const term of soccer61Terms\) LESSON_VECTORS\[term\]=/)
 assert.match(lesson,/<RoutineCanvas scene={scene} still={still}/)
})
test('offside is measured at the teammate’s pass, not the receiver’s later involvement',()=>{
 const ready=offside61Pose(.8),first=offside61Pose(1.3),last=offside61Pose(2.08),travels=offside61Pose(3.08),done=offside61Pose(3.59)
 assert.ok(!ready.frozen&&first.frozen&&last.frozen&&!travels.frozen)
 assert.deepEqual(first.receiver,last.receiver);assert.deepEqual(first.ball,last.ball)
 assert.ok(first.receiver[0]>Math.max(first.half,first.second,first.ballAtPass[0]))
 assert.ok(first.keeper[0]>first.second&&first.opponents[1][0]<first.second)
 assert.ok(!first.active&&!travels.active&&done.active&&done.judgeAtPass)
 assert.ok(Math.hypot(done.receiver[0]-done.ball[0],done.receiver[1]-done.ball[1])<17)
})
test('full goal-line crossing precedes contact with the back net and its damped displacement',()=>{
 const a=goal61Pose(2.25),b=goal61Pose(2.39),c=goal61Pose(3.08),d=goal61Pose(3.48),e=goal61Pose(4.28)
 assert.ok(a.ball[0]>a.plane&&a.ball[0]-a.radius<a.plane&&!a.crossed&&b.crossed)
 assert.equal(b.net,0);assert.ok(!b.impact&&c.impact&&d.net>10)
 assert.equal(c.ball[0]+c.radius,c.backNet)
 assert.equal(e.net,0);assert.ok(e.crossed)
})
test('both planted feet remain behind the line; release is continuous from the two hands',()=>{
 const a=throw61Pose(.83),b=throw61Pose(1.59),c=throw61Pose(1.88),d=throw61Pose(1.881),e=throw61Pose(2.7)
 assert.deepEqual(a.feet,e.feet);assert.ok(c.feet.every(p=>p[0]+23<c.touchline&&p[1]===319))
 assert.ok(a.ball[0]<a.hip[0]&&b.ball[1]<a.ball[1]-20)
 assert.ok(c.hands[0][0]<c.ball[0]&&c.hands[1][0]>c.ball[0]&&c.held&&!d.held)
 assert.ok(Math.hypot(d.ball[0]-c.ball[0],d.ball[1]-c.ball[1])<1)
 const crossing=throw61Pose(2.06)
 assert.ok(crossing.entered&&crossing.ball[0]<crossing.touchline)
 assert.ok(e.entered&&e.ball[0]-15>e.touchline)
})
test('related terms share a field, goal frame, and distinguishing part markers',()=>{
 for(const part of ['same-pitch','same-goal','crossbar','upright','whole-opening','mesh','timing-figure','highlighted-position'])assert.ok(cards.includes(`data-soccer61-part="${part}"`),part)
 assert.match(cards,/injury stoppage is one reason for added time/)
})
