import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { parseRoute } from './learning.js'
import { exterior, levels, rooms, houseBoundary, locateHouseTerm, lessonHouseRecordingTopic } from './vocabularyHouseSpots.js'
import { hasVocabularyStudySplit, vocabularyModeHref, vocabularyReviewAudioTopic } from './vocabularyStudyMode.js'

const load = relative => JSON.parse(readFileSync(new URL(relative,import.meta.url)))
const organized = load('./vocabularyOrganized.json')
const clipIndex = topic => load(`../../public/audio/artico-course/v1/index/vocab-${String(topic).padStart(2,'0')}.json`).clips

test('the house covers 51 original locations and keeps the other four words in the complete Practice roster', () => {
  const lesson = organized.lessons.find(entry=>entry.sourceLesson===9)
  const terms = lesson.groups.flatMap(group=>group.items.map(([term])=>term))
  assert.equal(terms.length,55)
  assert.equal(new Set(terms).size,55)
  const mapped = [...Object.keys(exterior), ...Object.keys(levels), ...Object.values(rooms).flatMap(zone=>[zone.room,...Object.keys(zone.points)])]
  assert.equal(mapped.length,51)
  assert.equal(new Set(mapped).size,51)
  assert.ok(mapped.every(term=>terms.includes(term)))
  assert.deepEqual(terms.filter(term=>!locateHouseTerm(term)),['apartment','apartment building / apartment block (UK)','rooms','furniture'])
  for(const [zone,{bounds,points}] of Object.entries(rooms)){
    const [left,top,w,h] = bounds
    for(const [term,point] of Object.entries(points)){
      assert.equal(locateHouseTerm(term)?.zone,zone)
      assert.ok(point.x>left && point.x<left+w && point.y>top && point.y<top+h,term)
      assert.ok(point.tx>left && point.tx<left+w && point.ty>top && point.ty<top+h,term+' visible origin')
    }
  }
  for(const term of terms){
    const topic=lessonHouseRecordingTopic(term)
    const indexed=clipIndex(topic)[term]
    assert.ok(indexed,term)
    assert.ok(existsSync(new URL('../../public/audio/artico-course/v1/'+indexed[1],import.meta.url)),term)
  }
})

test('all 78 topics have Practice deep links; only four have a special contextual Study', () => {
  for (const topic of [1,7,9,14]) {
    const path=vocabularyModeHref(topic,'practice')
    assert.ok(hasVocabularyStudySplit(topic))
    assert.equal(parseRoute(path).topicMode,'practice')
    assert.deepEqual(parseRoute(path).path,path.slice(1))
    assert.equal(parseRoute(vocabularyModeHref(topic,'study')).topicMode,undefined)
  }
  for (let topic=1;topic<=78;topic++){
    const key=String(topic).padStart(2,'0')
    assert.equal(parseRoute(vocabularyModeHref(topic,'practice')).topicMode,'practice',key)
    assert.equal(parseRoute(vocabularyModeHref(topic,'practice','review')).topicPhase,'review',key)
    assert.equal(parseRoute(vocabularyModeHref(topic,'study')).topicMode,undefined,key)
  }
  assert.equal(hasVocabularyStudySplit(2),false)
  assert.equal(hasVocabularyStudySplit(78),false)
  assert.equal(parseRoute('#/lesson/146/study?mode=practice').path,'/lesson/146/study')
  for (const [topic,term] of [[7,'city'],[7,'state'],[7,'ZIP code'],[9,'bed'],[9,'shower']]){
    assert.equal(clipIndex(topic)[term],undefined)
    const previous=vocabularyReviewAudioTopic(topic,term)
    assert.ok(previous>0 && previous<topic)
    assert.ok(clipIndex(previous)[term])
  }
})

test('house pointer leaders terminate on the visible thing, and boundary and fixtures are distinct', () => {
  assert.deepEqual([exterior['balcony (building)'].tx,exterior['balcony (building)'].ty],[550,307])
  assert.deepEqual([exterior.porch.tx,exterior.porch.ty],[350,454])
  assert.deepEqual([exterior.garden.tx,exterior.garden.ty],[146,449])
  const bath = rooms.bathroom.points.bath
  const tub = rooms.bathroom.points.bathtub
  assert.deepEqual([bath.tx,bath.ty],[tub.tx,tub.ty],'both names may refer to the same tub')
  const roomTerms = Object.values(rooms).map(room=>room.room)
  assert.deepEqual(Object.keys(houseBoundary.inside),[...roomTerms,'upstairs','downstairs'])
  assert.ok(roomTerms.every(term=>houseBoundary.inside[term]?.includes('Z')))
  for (const term of ['bath','bathtub','shower','sink (household fixture)','bin','dishwasher']) {
    assert.equal(houseBoundary.inside[term],undefined)
  }
  assert.deepEqual(Object.keys(houseBoundary.outside),['house'])
})
