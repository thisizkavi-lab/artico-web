import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
import {books63Motion,books63Turns,reading63Pose} from './vocab-svg/lessons/books63Motion.js'
const lesson=readFileSync(new URL('./vocab-svg/lessons/lesson63.jsx',import.meta.url),'utf8')
const side=readFileSync(new URL('./vocab-svg/lessons/Books63Context.jsx',import.meta.url),'utf8')
test('aliases use the same animation but retain separately named scenes and original exact lesson keys',()=>{
 const [a,b]=Object.values(books63Motion)
 assert.deepEqual(Object.keys(books63Motion),['flick through','flip through'])
 assert.equal(a.draw,b.draw);assert.notEqual(a.id,b.id)
 assert.match(lesson,/<RoutineCanvas scene={scene} still={still}/)
})
test('every paper leaf starts right, turns over an anchored spine and completes on the left, five times',()=>{
 for(const [i,t] of books63Turns.entries()){
  const a=reading63Pose(t+.04),b=reading63Pose(t+.30),c=reading63Pose(t+.492),d=reading63Pose(t+.54)
  assert.ok(a.outer[0]>500&&c.outer[0]<120)
  assert.deepEqual(a.leftSpine,c.leftSpine)
  assert.deepEqual(b.footSpine,c.footSpine)
  assert.ok(b.outer[1]<a.outer[1]-35)
  assert.equal(a.done,i);assert.equal(d.done,i+1)
  assert.equal(d.left,a.left+2);assert.equal(d.right,a.right+2)
  assert.ok(a.thumb[0]<541&&b.released&&!a.released)
 }
})
test('source isolates the matched book, physical device, proper spine and article scope',()=>{
 for(const p of ['same-open-book','one-article','headline-title','highlighted-spine','outer-cover','physical-device','chapter-break','art-inside-book','same-content'])
  assert.ok(side.includes(`data-book63-part="${p}"`),p)
})
