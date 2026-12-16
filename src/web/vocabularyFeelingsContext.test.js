import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {vocabularyIsTextFirstArt} from './vocabularyReviewedMedia.js'

test('Feelings restores both previously suppressed words with original clip identity',()=>{
 const lesson=fs.readFileSync(new URL('./vocab-svg/lessons/lesson19.jsx',import.meta.url),'utf8')
 const audio=JSON.parse(fs.readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-19.json',import.meta.url),'utf8')).clips
 for(const term of ['depressed','moods']){
   assert.equal(vocabularyIsTextFirstArt(term,19),false)
   assert.ok(lesson.includes("'"+term+"'"))
   assert.ok(audio[term]?.[1]?.endsWith('.mp3'))
 }
 assert.match(lesson,/LESSON_VECTORS\[kind\]=\(\)=> <Feelings19Context/)
})
test('matched scenes preserve cause and context across nearby emotion words',()=>{
 const context=fs.readFileSync(new URL('./vocab-svg/lessons/Feelings19Context.jsx',import.meta.url),'utf8')
 assert.match(context,/\['scared','frightened','terrified'\]/)
 assert.match(context,/\['depressed','lonely','sad','disappointed'\]/)
 assert.match(context,/moods\?\['low','happy','bored'\]/)
 assert.match(context,/const high=kind==='terrified'/)
 assert.match(context,/const done=kind==='exhausted'/)
})
