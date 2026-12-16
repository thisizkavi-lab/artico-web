import assert from 'node:assert/strict'
import { test } from 'node:test'
import { emptyLearning, loadLearning, sanitizeLearning, STORAGE_KEY, toggleSaved } from './learning.js'
import { vocabularyBookmarkId } from './vocabularyStudyMode.js'

const migrationKey = 'artico.web.chapter34-inserted.v1'
const phraseId = 'ch02-line12'
const phrase = { id: phraseId, en: 'That sounds good.', ja: '', chapter: '02' }
function word(index) {
  const topic = index % 78 + 1
  const id = vocabularyBookmarkId(topic, 'authored-row-' + index)
  return { id, en: 'Word ' + index, ja: '', chapter: String(topic).padStart(2,'0') }
}

test('a full-size Vocabulary library reloads without dropping recent or Social bookmarks', () => {
  const words = Array.from({length:4210}, (_,index)=>word(index))
  const items = [phrase,...words]
  const ids = items.map(item=>item.id)
  const last = word(4210)
  const input = {
    ...emptyLearning,
    saved: toggleSaved([...ids, ...ids.slice(0,8), 52, null], last.id),
    savedDetails: {...Object.fromEntries(items.map(item=>[item.id,item])), [last.id]: last},
  }
  const persisted = new Map([[STORAGE_KEY,JSON.stringify(input)],[migrationKey,'1']])
  const restored=loadLearning({getItem:key=>persisted.get(key)??null})
  assert.deepEqual(restored.saved,[...ids,last.id])
  assert.deepEqual(restored.savedDetails[last.id],last)
  assert.deepEqual(restored.savedDetails[phraseId],phrase)
  assert.equal(Object.keys(restored.savedDetails).length,4212)
  assert.ok(toggleSaved(restored.saved,last.id).includes(phraseId))
  assert.ok(!toggleSaved(restored.saved,last.id).includes(last.id))
  const tampered = sanitizeLearning({...input,savedDetails:{[last.id]:{...last,chapter:'99'},[phraseId]:phrase}})
  assert.deepEqual(tampered.savedDetails,{[phraseId]:phrase})
})

test('a storage quota error during legacy migration never discards readable bookmarks', () => {
  const item = word(201)
  const stored = new Map([[STORAGE_KEY,JSON.stringify({...emptyLearning,
    saved:[phraseId,item.id], savedDetails:{[phraseId]:phrase,[item.id]:item},
  })]])
  const restored=loadLearning({
    getItem:key=>stored.get(key)??null,
    setItem:()=>{const error=new Error('quota');error.name='QuotaExceededError';throw error},
  })
  assert.deepEqual(restored.saved,[phraseId,item.id])
  assert.deepEqual(restored.savedDetails,{[phraseId]:phrase,[item.id]:item})
  assert.ok(!stored.has(migrationKey),'retry the migration if storage becomes writable again')
})
