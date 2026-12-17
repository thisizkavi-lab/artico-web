import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { vocabularyIsTextFirstArt } from './vocabularyReviewedMedia.js'
import { vocabularyOpinionNote } from './vocabularyOpinionSupport.js'

const terms={brilliant:['BrilliantIdea','a brilliant idea'],fantastic:['FantasticConcert','a fantastic concert'],horrible:['HorribleSmell','a horrible smell']}
const data=JSON.parse(readFileSync(new URL('./vocabularyOrganized.json',import.meta.url),'utf8')).lessons.find(lesson=>lesson.sourceLesson===6)
const audio=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-06.json',import.meta.url),'utf8'))
const sceneMap=readFileSync(new URL('./vocab-svg/lessons/lesson06.jsx',import.meta.url),'utf8')

test('three reported blank opinion cards are assigned illustrated everyday senses',()=>{
  for(const [term,[component,phrase]] of Object.entries(terms)){
    assert.equal(vocabularyIsTextFirstArt(term,6),false,term)
    assert.match(sceneMap,new RegExp(`'${term}': \\(\\) => <${component}/>`))
    assert.equal(data.groups.flatMap(g=>g.items).filter(([word])=>word===term).length,1)
    for(const lang of ['en','ja','ne','zh','ko']){
      assert.match(vocabularyOpinionNote(term,lang),new RegExp(phrase,'i'))
    }
  }
  assert.equal(vocabularyOpinionNote('sensible','ja'),null)
})

test('the revised descriptions keep each term’s existing original indexed audio',()=>{
  const serialized=JSON.stringify(audio)
  for(const term of Object.keys(terms))assert.match(serialized,new RegExp(`"${term}"`))
})
