import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import first from './vocabularyStudyUnits01to20.js'
import middle from './vocabularyStudyUnits21to49.js'
import last from './vocabularyStudyUnits50to78.js'
import { vocabularyArtworkKey,vocabularyHasContextualIdiomArt,vocabularyReviewedAudio } from './vocabularyReviewedMedia.js'

const json = path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'))
const authored=json('./vocabularyOrganized.json')
const lookup=new Map(authored.lessons.map(lesson=>[lesson.sourceLesson,lesson]))
const plans={...first,...middle,...last}
const patterns=new Set(['scene','compare','route','workflow','taxonomy','scale','language','reference','palette'])

test('all 78 Vocabulary topics have an authored teaching decision and reviewed scope',()=>{
  assert.equal(Object.keys(first).length,20)
  assert.equal(Object.keys(middle).length,29)
  assert.equal(Object.keys(last).length,29)
  assert.deepEqual(Object.keys(plans).map(Number),Array.from({length:78},(_,i)=>i+1))
  for(const [key,plan] of Object.entries(plans)) {
    assert.ok(patterns.has(plan.pattern),key+' '+plan.pattern)
    assert.ok(plan.takeaway.length>=24,key+' takeaway missing')
    assert.ok(plan.audit.artwork && plan.audit.language,key+' no audit note')
    const topic=Number(key)
    if([1,2,7,9,14,20].includes(topic)) {
      assert.equal(plan.dedicated,true,key)
      continue
    }
    assert.equal(plan.groups.length,lookup.get(topic).groups.length,'group coverage '+key)
    assert.deepEqual(plan.groups.map(group=>group.index),lookup.get(topic).groups.map((_,i)=>i))
    for(const [i,planned] of plan.groups.entries()) {
      const authored=lookup.get(topic).groups[i]
      const terms=new Set(authored.items.map(([term])=>term))
      assert.ok(planned.context.length>=30,key+' '+i+' missing context')
      assert.ok(planned.focus.length>=1,key+' '+i+' lacking focus')
      if(planned.pattern) assert.ok(patterns.has(planned.pattern), key+' '+i+' bad group pattern')
      for(const term of planned.focus) assert.ok(terms.has(term),key+' '+i+' focus: '+term)
      for(const term of planned.visual || []) assert.ok(planned.focus.includes(term),key+' '+i+' picture without context: '+term)
    }
  }
})

test('the 27 restored playbacks are actual original media; no invented alias files',()=>{
  let corrected=0
  for(const {sourceLesson,groups} of authored.lessons) {
    for(const group of groups) for(const [term] of group.items) {
      const media=vocabularyReviewedAudio(term,sourceLesson)
      if(!media) continue
      corrected++
      const root='../../public/audio/artico-course/v1/'
      const index=json(root+'index/vocab-'+String(media.topic).padStart(2,'0')+'.json')
      const clip=index.clips[media.key]
      assert.ok(clip,sourceLesson+' '+term+' missing corrected exact key')
      assert.ok(readFileSync(new URL(root+clip[1],import.meta.url)).length>1000,sourceLesson+' '+term)
    }
  }
  assert.equal(corrected,27)
  assert.equal(vocabularyArtworkKey('have breakfast',4),'eat breakfast / have breakfast')
  assert.equal(vocabularyHasContextualIdiomArt('be on the fence',8),true)
  assert.equal(vocabularyHasContextualIdiomArt('let the cat out of the bag',8),true)
  assert.equal(vocabularyHasContextualIdiomArt('lend a hand',8),false)
})
