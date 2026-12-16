import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { vocabularyStudyObject, vocabularyStudyObjectCovers, vocabularyStudyNote, vocabularyStudyAction, vocabularyStudyActionGloss } from './vocabularyStudyGrouping.js'

const source=JSON.parse(readFileSync(new URL('./vocabularyOrganized.json',import.meta.url),'utf8'))
test('Only reference tables and actual shared objects replace individual cards',()=>{
  const expected={
    '3/1':['week',9], '3/2':['months',12], '3/4':['time-spans',11], '7/0':['business-card',14],
    '7/2':['email',15], '46/2':['street-map',3]
  }
  for(const {sourceLesson:topic,groups} of source.lessons) for(const [i,group] of groups.entries()) {
    const count=group.items.filter(([term])=>vocabularyStudyObjectCovers(topic,i,term)).length
    assert.deepEqual([vocabularyStudyObject(topic,i),count],expected[topic+'/'+i]||[null,0],topic+'/'+i)
  }
})
test('Action Sense copy explains trying an item versus whether it fits, in the selected locale',()=>{
  assert.ok(vocabularyStudyAction(73,'try on'))
  assert.ok(vocabularyStudyAction(15,'fit'))
  assert.ok(vocabularyStudyAction(4,'feed the dog'))
  assert.ok(!vocabularyStudyAction(3,'fit'))
  for(const lang of ['en','ja','ne','zh','ko']) {
    assert.ok(vocabularyStudyActionGloss('try on',lang))
    assert.ok(vocabularyStudyActionGloss('fit',lang))
    assert.notEqual(vocabularyStudyActionGloss('fit',lang),vocabularyStudyActionGloss('try on',lang))
  }
  assert.equal(vocabularyStudyActionGloss('fit','xx'),null)
})
test('Study excludes corpus ingestion annotations and retains meaningful variants',()=>{
  assert.equal(vocabularyStudyNote('Source-extraction note: audio already linked'),null)
  assert.equal(vocabularyStudyNote('source index fragment: off, percent'),null)
  assert.equal(vocabularyStudyNote('Also: aubergines.'),'Also: aubergines.')
  assert.equal(vocabularyStudyNote('source form: cooker.'),'Also: cooker.')
})
