import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const files=(p)=>fs.readFileSync(new URL(p,import.meta.url),'utf8')
test('nursery visual changes use exact original word keys and recordings',()=>{
 const source=files('./vocab-svg/lessons/lesson22.jsx')
 const audio=JSON.parse(files('../../public/audio/artico-course/v1/index/vocab-22.json')).clips
 for(const word of ['bodysuit','onesie','babygro','romper suit','bottle','baby bottle','changing mat','changing table','mobile','soft toy','stuffed animal']){
   assert.ok(source.includes("'"+word+"'"))
   assert.ok(audio[word]?.[1]?.endsWith('.mp3'),word)
 }
 assert.match(source,/LESSON_VECTORS\[kind\]=\(\)=> <BabyToys22Context/)
})
test('baby clothing aliases and changing surfaces share the correct object rather than arbitrary duplicate art',()=>{
 const source=files('./vocab-svg/lessons/BabyToys22Context.jsx')
 assert.match(source,/const body=kind==='onesie'\|\|kind==='bodysuit'/)
 assert.match(source,/const table=kind==='changing table'/)
 assert.match(source,/<Mat x=\{143\} y=\{table\?74:117\}/)
 assert.match(source,/nipple=\{kind==='baby bottle'\}/)
})
