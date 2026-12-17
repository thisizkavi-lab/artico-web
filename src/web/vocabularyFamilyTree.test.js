import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { familyConnections, familyCouples, familyFieldNotes, familyHouseholds, familyMembers, familyTerms } from './vocabularyFamilyTree.js'

const data = path => JSON.parse(readFileSync(new URL(path,import.meta.url)))
const chapter = data('./vocabularyOrganized.json').lessons.find(lesson=>lesson.sourceLesson===20)
const owned = data('../../public/audio/artico-course/v1/index/vocab-20.json').clips
const expected = chapter.groups.flatMap(group=>group.items.map(([term])=>term))

test('the editorial family glossary retains the 41 authored terms and all term audio assets',()=>{
  assert.equal(expected.length,41)
  assert.deepEqual(Object.values(familyTerms).map(line=>line[0]),expected)
  for(const [key,[audio,term,...translations]] of Object.entries(familyTerms)) {
    assert.ok(term && translations.length===4 && translations.every(Boolean),key)
    const result=owned[audio]
    assert.ok(result,audio)
    assert.ok(readFileSync(new URL('../../public/audio/artico-course/v1/'+result[1],import.meta.url)).length>1000,audio)
  }
  assert.equal(familyTerms.stepbrother[2],'親の再婚相手の息子')
  assert.equal(familyTerms.stepsister[2],'親の再婚相手の娘')
})

test('the family tree has clear relationship scope, no cycles or ambiguous parents',()=>{
  const people=new Map(familyMembers.map(person=>[person.id,person]))
  assert.equal(people.size,17)
  assert.deepEqual(familyConnections('mira'), { parents:['ken','hana'],children:['mika','lou'],partner:'ari' })
  assert.deepEqual(familyConnections('eli').parents,['ravi','tess'])
  assert.deepEqual(familyConnections('sam').parents,['zara'])
  assert.deepEqual(familyConnections('sora').parents,['rosa','omar'])
  assert.deepEqual(familyConnections('rosa').parents,['noor'])
  assert.ok(familyHouseholds[1].track>familyHouseholds[2].track)
  for(const group of familyHouseholds) {
    assert.ok(group.parents.length && group.children.length)
    for(const child of group.children) {
      assert.equal(familyHouseholds.filter(other=>other.children.includes(child)).length,1)
      assert.ok(group.parents.every(parent=>people.get(parent).row===people.get(child).row-1))
    }
  }
  for(const [a,b] of familyCouples) assert.equal(people.get(a).row,people.get(b).row)
  for(const where of [...familyMembers,...familyFieldNotes]){
    assert.ok(where.example && where.terms.every(term=>familyTerms[term]),where.id)
  }
  assert.equal(people.get('zoe').term,'niece')
  assert.equal(people.get('lou').term,'son')
  assert.equal(people.get('ari').term,'partner')
})

test('all 41 source terms and the three British/US stepmother forms are reachable in the Study graph or its context notes',()=>{
 const covered=new Set([...familyMembers,...familyFieldNotes].flatMap(row=>row.terms))
 assert.deepEqual(new Set(Object.keys(familyTerms)),covered)
 const byMarriage=familyFieldNotes.find(n=>n.id==='inLaw')
 assert.ok(byMarriage?.terms.includes('brotherInLaw')&&byMarriage.terms.includes('sisterInLaw'))
 assert.ok(byMarriage?.example.includes('To Ari')&&byMarriage.example.includes('To Mira'))
 assert.deepEqual(familyTerms.stepmother[1].split(' / ').sort(),['stepmom','stepmother','stepmum'].sort())
})
