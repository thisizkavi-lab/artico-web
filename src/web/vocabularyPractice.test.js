import { vocabularyDropdownPosition } from './vocabularyDropdownPosition.js'
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { emptyLearning, parseRoute, sanitizeLearning } from './learning.js'
import { parseVocabularyBookmark, vocabularyBookmarkId, vocabularyModeHref, vocabularyWordToken } from './vocabularyStudyMode.js'

test('all 78 Practice decks preserve authored terms; selected and saved IDs cannot introduce unrelated cards', { timeout: 20000 }, async () => {
  const vite = await createServer({ appType:'custom', server:{middlewareMode:true,hmr:false}, logLevel:'error' })
  try {
    const { vocabularyPracticeGroups,restoreVocabularyPractice,practiceFold } = await vite.ssrLoadModule('/src/web/vocabularyPracticeData.js')
    const { default: organized } = await vite.ssrLoadModule('/src/web/vocabularyOrganized.json')
    let total=0
    for(let n=1;n<=78;n++){
      const groups=vocabularyPracticeGroups(n)
      const rows=groups.flatMap(group=>group.items)
      assert.equal(new Set(rows.map(word=>vocabularyWordToken(word.id))).size,rows.length,'unique bookmark per topic')
      assert.ok(rows.length>0,'Topic '+n)
      assert.equal(new Set(rows.map(item=>item.id)).size,rows.length,'Topic '+n+' unique IDs')
      if (n>=3) {
        const authored=organized.lessons.find(l=>l.sourceLesson===n).groups.flatMap(g=>g.items.map(row=>row[0]))
        const expected=new Set(authored.filter(word=>(n!==5 || word!=='colors')&&(n!==14 || word!=='body, parts of')))
        if(n===14) for(const word of ['eyelid','pupil','iris'])expected.add(word)
        assert.deepEqual(new Set(rows.map(item=>item.term)),expected,'Topic '+n+' authored Practice terms')
      }
      total+=rows.length
    }
    assert.ok(total>3000)
    for(const [topic,count] of [[1,76],[7,49],[9,55],[14,64]]) assert.equal(vocabularyPracticeGroups(topic).flatMap(g=>g.items).length,count)
    const financePIN=vocabularyPracticeGroups(38).flatMap(g=>g.items).find(word=>word.term==='PIN')
    assert.equal(financePIN.audioKey,'PIN')
    assert.equal(financePIN.fallbackTopic,undefined,'Financial PIN must not try an accessory recording')
    const house=vocabularyPracticeGroups(9).flatMap(g=>g.items)
    const subset=[house.find(x=>x.term==='garden').id, house.find(x=>x.term==='stove').id]
    const input={selected:[...subset,'borrowed-id'],deck:[subset[0],...subset,'borrowed-id'],index:90,revealed:subset[1],ratings:{[subset[0]]:'practicing', [subset[1]]:'invented',fake:'comfortable'},finished:false}
    assert.deepEqual(restoreVocabularyPractice(input,house),{selected:subset,deck:subset,index:1,revealed:subset[1],ratings:{[subset[0]]:'practicing'},finished:false})
    assert.deepEqual(restoreVocabularyPractice({deck:['foreign'],finished:true},house),{selected:[],deck:[],ratings:{},index:0,revealed:null,finished:false})
    assert.equal(practiceFold('STOVE'),'stove')
    assert.equal(practiceFold('CAFÉ'),'cafe')
    const practice=readFileSync(new URL('./VocabularyPractice.jsx',import.meta.url),'utf8')
    assert.match(practice,/deck:\s*state\.selected\.slice\(\)/)
    assert.doesNotMatch(practice,/difficultyScore|correctAnswers|useLearnerStore/)
  } finally {
    await vite.close()
  }
})


test('saved vocabulary deep-links directly without reusing a phrase route or allowing malformed records', () => {
  const id=vocabularyBookmarkId(9,'9:group-0:apartment:0')
  const target=parseVocabularyBookmark(id)
  assert.equal(target.topic,'09')
  const route=parseRoute(vocabularyModeHref(9,'practice','review',target.word))
  assert.equal(route.topicWord,target.word)
  assert.equal(route.topicPhase,'review')
  assert.equal(parseRoute(vocabularyModeHref(9,'study',null,target.word)).topicWord,undefined)
  assert.equal(parseRoute('#/lesson/146/study/09?mode=practice&phase=review&word=untrusted').topicWord,undefined)
  const malformed='vocab-00-'+target.word
  const base={...emptyLearning,saved:[id,malformed],
    savedDetails:{[id]:{en:'apartment',ja:'集合住宅の一室',chapter:'09'},
      [malformed]:{en:'Apartment',ja:'',chapter:'09'}}}
  assert.deepEqual(sanitizeLearning(base).savedDetails,{[id]:{id,en:'apartment',ja:'集合住宅の一室',chapter:'09'}})
  assert.deepEqual(sanitizeLearning({...base,savedDetails:{[id]:{...base.savedDetails[id],chapter:'44'}}}).savedDetails,{})
})


test('Vocabulary dropdown hugs the trigger and respects app chrome rather than floating detached', () => {
  const openRight = vocabularyDropdownPosition({left:712,right:932,top:288,bottom:332},
    {left:0,right:960,top:60,bottom:740},1000,340)
  assert.deepEqual(openRight,{left:592,top:338,width:340,maxHeight:386,side:'after'})
  const viewport={left:0,right:320,top:52,bottom:500}
  const anchor={left:20,right:300,top:370,bottom:414}
  const openAbove = vocabularyDropdownPosition(anchor,viewport,326,340)
  assert.deepEqual(openAbove,{left:10,top:62,width:300,maxHeight:302,side:'before'})
  const filteredAbove = vocabularyDropdownPosition(anchor,viewport,84,340,openAbove.side)
  assert.deepEqual(filteredAbove,{left:10,top:280,width:300,maxHeight:84,side:'before'})
  const softKeyboard={left:0,right:320,top:52,bottom:236}
  const constrained=vocabularyDropdownPosition(anchor,softKeyboard,326,340)
  assert.ok(constrained.top >= softKeyboard.top && constrained.top+constrained.maxHeight < softKeyboard.bottom)
})
