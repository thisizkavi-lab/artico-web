import test from 'node:test'
import assert from 'node:assert/strict'
import {growUpPose,bumpIntoPose,contactsPose,relationships21Motion} from './vocab-svg/lessons/relationships21Motion.js'

test('the same planted figure grows to four higher dated marks in the same frame',()=>{
 const times=[.4,1.5,2.72,4.2]
 const stages=times.map(growUpPose)
 assert.deepEqual(stages.map(o=>o.marks.length),[1,2,3,4])
 assert.ok(stages.every((x,i)=>i===0||x.size>stages[i-1].size))
 assert.ok(stages.every(x=>x.x===280&&x.sole===327&&x.marks.at(-1)[0]===x.sole-x.size))
})
test('each friend takes its own path, stops without colliding and raises a greeting after recognition',()=>{
 const before=bumpIntoPose(.38),mid=bumpIntoPose(1.43),stopped=bumpIntoPose(2.2),hello=bumpIntoPose(3.2)
 assert.ok(before.a[0]<mid.a[0]&&mid.a[0]<stopped.a[0]&&before.b[0]>mid.b[0]&&mid.b[0]>stopped.b[0])
 assert.ok(before.b[1]<mid.b[1]&&mid.b[1]<stopped.b[1])
 assert.ok(stopped.b[0]-stopped.a[0]>62)
 assert.deepEqual(stopped.a,hello.a);assert.deepEqual(stopped.b,hello.b)
 assert.equal(stopped.open,0);assert.equal(hello.open,1)
})
test('the same thread keeps receiving messages or goes quiet as months pass',()=>{
 const keep=(n)=>contactsPose('keep in touch',n)
 const drift=(n)=>contactsPose('drift apart',n)
 assert.deepEqual(keep(1.2).shown.map(x=>x[1]),drift(1.2).shown.map(x=>x[1]))
 assert.deepEqual(keep(5.2).shown.map(x=>x[1]),['L','R','L','R','L','R','L','R'])
 assert.deepEqual(drift(5.2).shown.map(x=>x[1]),['L','R','L','R','L'])
 assert.equal(keep(5.2).tag,drift(5.2).tag)
 assert.ok(!keep(5.2).quiet&&drift(5.2).quiet)
})
test('the four motion art functions paint cleanly across actual timelines',()=>{
 const noop=()=>{}, c={fillText:noop},p={fill:noop,line:noop,box:noop,oval:noop,grad:()=>null,c,
 group:(_a,_b,_c,render)=>render(),fade:(_a,render)=>render()}
 for(const scene of Object.values(relationships21Motion)){
   for(let t=0;t<scene.duration;t+=.079)assert.doesNotThrow(()=>scene.draw(p,t),scene.id)
 }
})
