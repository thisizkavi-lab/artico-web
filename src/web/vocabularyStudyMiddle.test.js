import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import middle from './vocabularyStudyUnits21to49.js'
import { lineFor, origin, routeStops } from './vocabularyNeighborhoodRoute.js'

const json = file => JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'))
const byTopic = new Map(json('./vocabularyOrganized.json').lessons.map(l=>[l.sourceLesson,l]))
const expected = Array.from({length:29},(_,i)=>i+21)
const canonical = n => byTopic.get(n).groups.flatMap(g=>g.items.map(([term])=>term))

test('all 29 editorial chapters adapt to every canonical section without invented focus keys',()=>{
  assert.deepEqual(Object.keys(middle).map(Number),expected)
  assert.equal(new Set(Object.values(middle).map(plan=>plan.takeaway)).size, 29)
  assert.ok(new Set(Object.values(middle).map(plan=>plan.pattern)).size >= 6)
  let wordCount=0, sectionCount=0, focusCount=0, visualCount=0
  for(const n of expected){
    const plan=middle[n], lesson=byTopic.get(n)
    assert.ok(plan.takeaway.length>34 && plan.audit.artwork.length>48 && plan.audit.language.length>48)
    assert.equal(plan.groups.length,lesson.groups.length,'chapter '+n)
    wordCount += canonical(n).length
    sectionCount += plan.groups.length
    for(const [index,s] of plan.groups.entries()){
      assert.equal(s.index,index)
      assert.ok(s.context.length > 32 && s.label.length > 5)
      const terms=lesson.groups[index].items.map(([term])=>term)
      assert.ok(s.focus.length >= 1 && s.focus.length <= Math.min(5,terms.length))
      assert.equal(new Set(s.focus).size,s.focus.length)
      assert.equal(new Set(s.visual).size,s.visual.length)
      for(const key of s.focus) assert.ok(terms.includes(key),'chapter '+n+', section '+index+': '+key)
      for(const key of s.visual) assert.ok(s.focus.includes(key),'chapter '+n+', section '+index+': '+key)
      focusCount += s.focus.length
      visualCount += s.visual.length
    }
  }
  assert.equal(wordCount,1408)
  assert.equal(sectionCount,134)
  assert.ok(focusCount > 570 && visualCount > 200)
})

test('illustration choices preserve high-stakes and metaphor distinctions',()=>{
  const visuals=n=>middle[n].groups.flatMap(g=>g.visual)
  assert.ok(!visuals(21).includes('drift apart'))
  assert.ok(!visuals(25).includes('native speaker'))
  assert.ok(!visuals(27).includes('guilty'))
  assert.ok(!visuals(38).includes('credit card') && !visuals(38).includes('debit card'))
  assert.ok(visuals(47).includes('direct flight'))
  const flyer=readFileSync(new URL('./vocab-svg/lessons/lesson47.jsx',import.meta.url),'utf8').split("  'direct flight':")[1].split("  'flight':")[0]
  assert.match(flyer,/>may stop</)
  assert.match(flyer,/>no stops</)
  assert.doesNotMatch(flyer,/0 stops green badge/)
  assert.ok(!visuals(48).includes('culture shock'))
  assert.deepEqual(middle[33].groups[2].visual,['slice','stir'])
})

test('the same north-facing walker takes genuinely different turns and resolves every exact original clip',()=>{
  const idx=json('../../public/audio/artico-course/v1/index/vocab-46.json').clips
  for(const r of Object.values(routeStops)){
    assert.deepEqual(r.points[0],origin)
    assert.ok(r.points[1][1]<origin[1] && r.points[1][0]===origin[0])
    assert.ok(byTopic.get(46).groups[2].items.map(([word])=>word).includes(r.term))
    assert.ok(idx[r.term],'missing pronunciation key: '+r.term)
    assert.ok(existsSync(new URL('../../public/audio/artico-course/v1/'+idx[r.term][1],import.meta.url)))
  }
  assert.equal(lineFor(routeStops.firstLeft.points),'M306 309 L306 251 L166 251')
  assert.equal(lineFor(routeStops.secondRight.points),'M306 309 L306 251 L306 160 L466 160')
  assert.equal(lineFor(routeStops.busStop.points),'M306 309 L306 251 L306 160 L306 65')
})
