import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {vocabularyIsTextFirstArt} from './vocabularyReviewedMedia.js'

test('four previously hidden Personality terms use actual reviewed visual routes, with original clip identities',()=>{
 const lesson=fs.readFileSync(new URL('./vocab-svg/lessons/lesson18.jsx',import.meta.url),'utf8')
 const audio=JSON.parse(fs.readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-18.json',import.meta.url),'utf8')).clips
 for(const term of ['secretive','dishonest','arrogant','brave']){
   assert.equal(vocabularyIsTextFirstArt(term,18),false)
   assert.ok(lesson.includes("'"+term+"'"))
   assert.ok(audio[term]?.[1]?.endsWith('.mp3'))
 }
 assert.match(lesson,/LESSON_VECTORS\[kind\]=\(\)=> <Personality18Context/)
})
test('target concepts are not used as answer text inside the contrasting visual scenes',()=>{
 const context=fs.readFileSync(new URL('./vocab-svg/lessons/Personality18Context.jsx',import.meta.url),'utf8')
 for(const pair of [
  ['I broke it.','Not me.'],['Got an idea.','Only mine counts.'],
  ['After you.','Move!'],['Let’s sort it out.','I’m done!'],
  ['Let’s split it.','I want all of it.'],['Are you okay?','Get over it.']
 ]){
   for(const phrase of pair)assert.ok(context.includes(phrase),phrase)
 }
 assert.ok(context.includes('data-personality-art={kind}'))
 for(const forbidden of ['honest','dishonest','secretive','arrogant','brave']){
   assert.ok(!context.includes('text="'+forbidden+'"'))
 }
})
