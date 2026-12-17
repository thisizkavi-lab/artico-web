import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { countryPracticeGroups } from './vocabularyCountryPractice.js'
import { numberGroups } from './vocabularyLesson02.js'
import { numberGroupExplanation } from './vocabularyNumberSupport.js'

const project=url=>new URL('../../'+url,import.meta.url)
const index=id=>JSON.parse(readFileSync(project('public/audio/artico-course/v1/index/vocab-'+id+'.json'),'utf8')).clips
const asset=clip=>project('public/audio/artico-course/v1/'+clip[1])
test('the same flag never asks two ambiguous questions or moves the original audio keys',()=>{
  const [names, nationalities, origins, conversation]=countryPracticeGroups()
  assert.deepEqual([names.items.length,nationalities.items.length,origins.items.length,conversation.items.length],[34,34,6,2])
  const clips=index('01')
  for(const [i, country] of names.items.entries()){
    const nationality=nationalities.items[i]
    assert.equal(country.flag,nationality.flag)
    assert.equal(country.countryRole,'country')
    assert.equal(country.countryPrompt,undefined)
    assert.equal(nationality.countryRole,'nationality')
    assert.equal(nationality.countryPrompt,country.term.split(' / ')[0])
    assert.notEqual(nationality.countryPrompt,nationality.term)
    assert.equal(nationality.audioKey,country.audioKey+'. '+nationality.term)
  }
  for(const item of [...names.items,...nationalities.items,...origins.items,...conversation.items]){
    assert.ok(clips[item.audioKey],item.audioKey)
    assert.ok(existsSync(asset(clips[item.audioKey])),item.audioKey)
  }
})
test('Numbers preserves 110 targets and existing clips while rooting cues in realistic quantities',()=>{
  const terms=numberGroups.flatMap(group=>group.items)
  assert.equal(terms.length,110)
  for(const [term,cue] of [['numbers / a number','7'],['amount','12 liters'],['price','$12']]){
    assert.equal(terms.find(item=>item.term===term)?.cue,cue)
  }
  const clips=index('02')
  for(const item of terms){
    assert.ok(clips[item.term],item.term)
    assert.ok(existsSync(asset(clips[item.term])),item.term)
  }
})
test('all authored Numbers intros, usage notes and examples have selected-language prose',()=>{
  let checked=0
  for(const group of numberGroups) for(const part of ['intro','note','example']){
    if(!group[part]) continue
    checked++
    for(const lang of ['en','ja','ne','zh','ko']){
      const result=numberGroupExplanation(group,part,lang)
      assert.equal(result.lang,lang,group.id+'/'+part)
      assert.ok(result.text.length>10,group.id+'/'+part)
      const script={ja:/[ぁ-ゖァ-ヿ]/u,ne:/\p{Script=Devanagari}/u,zh:/\p{Script=Han}/u,ko:/\p{Script=Hangul}/u}[lang]
      if(script) assert.match(result.text,script,group.id+'/'+part+'/'+lang)
    }
  }
  assert.equal(checked,16)
})
