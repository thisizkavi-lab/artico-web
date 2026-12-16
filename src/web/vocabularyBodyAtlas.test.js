import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { availableBodyTerms, bodyAreas, bodyCloseUps, bodyTerms, atlasCopy } from './vocabularyBodyAtlas.js'

const lesson=JSON.parse(readFileSync(new URL('./vocabularyOrganized.json',import.meta.url))).lessons.find(row=>row.sourceLesson===14)
const clips=JSON.parse(readFileSync(new URL('../../public/audio/artico-course/v1/index/vocab-14.json',import.meta.url))).clips

test('all 36 noun entries including the previously supplied eye terms map once', () => {
  const groups=lesson.groups.map((group,i) => i!==0 ? group : {
    ...group,items:group.items.filter(([term])=>term!=='body, parts of').flatMap(row=>row[0]==='eyelashes'
      ? [row,['eyelid'],['pupil'],['iris']] : [row]),
  })
  const {mapped,extra}=availableBodyTerms(groups)
  assert.equal(mapped.length,36)
  assert.deepEqual(extra,[])
  assert.equal(new Set(mapped.map(row=>row.id)).size,36)
  assert.equal(new Set(mapped.map(row=>row.word)).size,36)
  assert.equal(groups.slice(3).flatMap(group=>group.items).length,28)
})

test('every mapped noun and the 28 unchanged motion terms has an original clip', () => {
  for(const word of [...bodyTerms.map(row=>row.word),...lesson.groups.slice(3).flatMap(group=>group.items.map(([word])=>word))]){
    assert.ok(clips[word],word)
    assert.ok(existsSync(new URL('../../public/audio/artico-course/v1/'+clips[word][1],import.meta.url)),word)
  }
})

test('coordinates are inside each authored plate and anatomically ordered', () => {
  for(const term of bodyTerms){
    assert.ok(term.x>0&&term.x<620&&term.y>0&&term.y<760,term.id)
    if(term.close){
      const [plate,x,y]=term.close
      assert.ok(bodyCloseUps.some(item=>item.id===plate)||plate==='hand')
      assert.ok(x>0&&x<620&&y>0&&y<760,term.id)
    }
  }
  for(const area of [...bodyAreas,...bodyCloseUps]) assert.ok(area.markers.every(id=>bodyTerms.some(term=>term.id===id)),area.id)
  const y = id => bodyTerms.find(item=>item.id===id).y
  for(const ids of [
    ['forehead','eyes','nose','mouth','chin','neck','chest','stomach','waist','hip'],
    ['shoulder','arm','elbow','wrist','hand','finger'], ['hip','thigh','knee','shin','ankle','foot','toe'],
  ]) assert.ok(ids.every((id,i)=>i===0||y(ids[i-1])<y(id)),ids.join(' < '))
})

test('future noun entries keep their individual fallback and UI copy exists in five locales', () => {
  const fields=Object.keys(atlasCopy('en'))
  assert.deepEqual(availableBodyTerms([{items:[['head'],['future source word','note']]}]).extra,[['future source word','note']])
  for(const locale of ['en','ja','ko','ne','zh']) for(const key of fields) assert.ok(atlasCopy(locale)[key])
})
