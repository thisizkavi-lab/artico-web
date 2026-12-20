import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {vocabularyIsTextFirstArt} from './vocabularyReviewedMedia.js'

test('Feelings restores both previously suppressed words with original clip identity and unified animated SVG art',()=>{
 const lesson=fs.readFileSync(new URL('./vocab-svg/lessons/lesson19.jsx',import.meta.url),'utf8')
 const audio=JSON.parse(fs.readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-19.json',import.meta.url),'utf8')).clips
 for(const term of ['depressed','moods','angry','mad','furious','sad','scared','frightened','terrified','shocked','surprised','amazed','tired','exhausted','feelings']){
   assert.equal(vocabularyIsTextFirstArt(term,19),false)
   assert.ok(new RegExp(`['"]?${term}['"]?:\\s*\\(`).test(lesson), term)
   assert.ok(audio[term]?.[1]?.endsWith('.mp3'), term)
 }
 assert.doesNotMatch(lesson,/Feelings19Context/)
})
