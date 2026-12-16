import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { timeStudyDuration, timeStudyGloss, timeStudyNote } from './vocabularyTimeSupport.js'

const json = (path) => JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'))
const topic = json('./vocabularyOrganized.json').lessons.find(item => item.sourceLesson === 3)
const entries = topic.groups.flatMap(group => group.items)
const locales = ['en','ja','ne','zh','ko']

test('all 19 authored time notes have concise explanations in five selectable languages', () => {
  assert.equal(entries.length,82)
  assert.equal(topic.groups.length,8)
  assert.equal(new Set(entries.map(([term])=>term)).size,82)
  for(const lang of locales) {
    const populated = entries.filter(([term]) => timeStudyNote(term,lang))
    assert.equal(populated.length,19)
    assert.deepEqual(populated.map(([term])=>term),entries.filter(([,sourceNote])=>sourceNote).map(([term])=>term))
    assert.ok(populated.every(([term])=>timeStudyNote(term,lang).trim().length>=5),lang)
    assert.match(timeStudyNote('a.m.',lang),/10:00/)
    assert.match(timeStudyNote('p.m.',lang),/4:00/)
    assert.ok(timeStudyNote('o’clock',lang),lang)
  }
  assert.match(timeStudyNote('p.m.','en'),/^From noon /)
  assert.match(timeStudyNote('midday','en'),/does not have to be exactly 12:00/)
  assert.match(timeStudyNote('every other day','en'),/skip a day/)
  assert.match(timeStudyNote('weekday','en'),/public holiday/)
  assert.match(timeStudyNote('weekend','en'),/differ by place and schedule/)
  assert.notEqual(timeStudyNote('dawn','en'),timeStudyNote('sunrise','en'))
  assert.notEqual(timeStudyNote('dusk','en'),timeStudyNote('sunset','en'))
  assert.equal(timeStudyNote('on a tight budget','ja'),null)
  assert.equal(timeStudyNote('noon','unavailable'),null)
  assert.equal(timeStudyNote('__proto__','en'),null)
})

test('the duration column matches only its 11 canonical words and retains its original amounts', () => {
  assert.equal(topic.groups[4].items.length,11)
  for(const lang of locales) {
    const populated = entries.filter(([term]) => timeStudyDuration(term,lang))
    assert.deepEqual(populated,topic.groups[4].items)
    assert.ok(populated.every(([term])=>timeStudyDuration(term,lang).trim()))
  }
  const en=Object.fromEntries(topic.groups[4].items.map(([term])=>[term,timeStudyDuration(term,'en')]))
  assert.deepEqual(Object.values(en),['1/60 of a minute','60 seconds','60 minutes','24 hours','7 days','14 days','28–31 days','12 months','10 years','100 years','1,000 years'])
  assert.equal(timeStudyDuration('month','ne'),'२८–३१ दिन')
  assert.equal(timeStudyDuration('week','zh'),'7 天')
  assert.equal(timeStudyDuration('year','ko'),'12개월')
  assert.equal(timeStudyDuration('spring','en'),null)
})

test('gloss overrides correct exact meanings without replacing unrelated languages, terms, or audio', () => {
  assert.equal(timeStudyGloss(' spring ','ja'),'春')
  assert.equal(timeStudyGloss('Saturday','ja'),'土曜日')
  assert.equal(timeStudyGloss('Sunday','ja'),'日曜日')
  assert.equal(timeStudyGloss('dawn','ko'),'동틀 무렵')
  assert.equal(timeStudyGloss("o’clock",'ja'),'〜時（正時）')
  assert.equal(timeStudyGloss('Monday','ne'),null)
  assert.equal(timeStudyGloss('spring','en'),null)
  assert.equal(timeStudyGloss('__proto__','ja'),null)
  const data=json('../../public/audio/artico-course/v1/index/vocab-03.json')
  const audioKeys=new Map(Object.entries(data.clips).map(([term,clip])=>[term.toLowerCase(),clip]))
  for(const [term] of entries) {
    const clip=audioKeys.get(term.toLowerCase())
    assert.ok(clip?.[1] && clip[2]>0,term)
    assert.ok(existsSync(new URL('../../public/audio/artico-course/v1/'+clip[1],import.meta.url)),term)
  }
  const [weekday,weekend] = topic.groups[1].items.slice(-2)
  assert.deepEqual(weekday,['weekday','Monday through Friday'])
  assert.deepEqual(weekend,['weekend','Saturday and Sunday'])
  assert.deepEqual(audioKeys.get('weekday')[0],'weekday')
  assert.deepEqual(audioKeys.get('weekend')[0],'weekend')
})
