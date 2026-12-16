import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const read=(p)=>fs.readFileSync(new URL(p,import.meta.url),'utf8')
test('Education contrast visuals use exact original credential and test clip identities',()=>{
 const lesson=read('./vocab-svg/lessons/lesson23.jsx')
 const audio=JSON.parse(read('../../public/audio/artico-course/v1/index/vocab-23.json')).clips
 for(const t of ['course','degree / degree (qualification) (same sense)','diploma','qualification','major','resit','thesis','sit an exam']){
  assert.ok(lesson.includes("'"+t+"'"))
  assert.ok(audio[t]?.[1]?.endsWith('.mp3'),t)
 }
 assert.match(lesson,/LESSON_VECTORS\[kind\]=\(\)=> <Education23Context/)
})
test('Assessment examples share their physical form and no credential directly prints its recall answer',()=>{
 const x=read('./vocab-svg/lessons/Education23Context.jsx')
 assert.match(x,/title="Attempt 1"/);assert.match(x,/title="Attempt 2"/)
 assert.match(x,/title="Awarded to"/);assert.doesNotMatch(x,/title="Diploma"/)
 assert.match(x,/const revising=kind==='review'\|\|kind==='revise'/)
 assert.match(x,/x=\{89\} y=\{106\} writing scale="\.96" seated/)
})
