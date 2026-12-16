import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
const source=readFileSync(new URL('./vocab-svg/lessons/Equipment62Context.jsx',import.meta.url),'utf8')
const lesson=readFileSync(new URL('./vocab-svg/lessons/lesson62.jsx',import.meta.url),'utf8')
test('20 exact original equipment and venue cues override only named visual keys',()=>{
 assert.match(lesson,/for \(const term of equipment62Terms\) LESSON_VECTORS\[term\]=/)
 for(const t of ['baseball bat','bat','bowling pins','hockey stick','armband','float','lifejacket','harness','pads','ice skates','roller skates','oars','paddle','court','tennis court','rink','ice rink','running track','track','sports'])assert.ok(source.includes(`'${t}'`),t)
})
test('wearable cues are attached to a person; skate bottoms and venue silhouettes form real comparisons',()=>{
 for(const feature of ['arm-float','foam-board','worn-vest','support-contact','joint-padding','blade','wheels','locked-oars','free-shaft','matched-court','matched-rink','matched-track'])
  assert.ok(source.includes(`data-eq62-part="${feature}"`),feature)
 assert.match(source,/\[3,2,1,0\]\.flatMap/)
})
