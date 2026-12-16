import { sharingScenes } from './vocabularySharingScenes.js'

// Aggregate only the words that can actually be pointed out in one object or
// used in the same mapped action. Everything else keeps its own Study card.
const weekdays = new Set(['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday','weekday','weekend'])
const months = new Set(['January','February','March','April','May','June','July','August','September','October','November','December'])
const units = new Set(['second','minute','hour','day','week','two weeks / a fortnight','month','year','decade','century','millennium / millennia'])
const places = new Set(['stop at','take the first left','take the second right'])
const fieldTerms = ids => new Set(ids.flatMap(id=>sharingScenes[id].flatMap(slot=>slot.terms)))
const studyObjects = {
  3: {1:['week',weekdays],2:['months',months],4:['time-spans',units]},
  7: {0:['business-card',fieldTerms(['card','access'])],2:['email',fieldTerms(['email'])]},
  46: {2:['street-map',places]},
}
export const vocabularyStudyObject = (topic,index) => studyObjects[topic]?.[index]?.[0] ?? null
export const vocabularyStudyObjectCovers = (topic,index,term) => studyObjects[topic]?.[index]?.[1].has(term) ?? false
export function vocabularyStudyAction(topic,term) {
  if (topic===4) return term==='feed the cat'||term==='feed the dog'
  if (topic===11) return term==='feed the pets'
  if (topic===15) return term==='fit'
  return topic===73&&(term==='try on'||term==='fit')
}

const descriptions={
  'try on':['Put the jacket on to see what it is like.','着てみる。まだ買うと決めていません。','लगाएर हेर्नु। किन्नैपर्छ भन्ने होइन।','把衣服穿上试一试，还没决定买不买。','사기 전에 옷을 입어 봐요.'],
  fit:['It is the right size.','サイズが合っています。','ठीक नापको छ।','尺寸合适。','크기가 잘 맞아요.'],
  'feed the cat':['Give the cat something to eat.','猫に食べ物をあげる。','बिरालोलाई खान दिनु।','给猫喂食。','고양이에게 먹이를 줘요.'],
  'feed the dog':['Give the dog something to eat.','犬に食べ物をあげる。','कुकुरलाई खान दिनु।','给狗喂食。','개에게 먹이를 줘요.'],
  'feed the pets':['Give the pets something to eat.','ペットに食べ物をあげる。','घरपालुवा जनावरलाई खान दिनु।','给宠物喂食。','반려동물에게 먹이를 줘요.'],
}
const languages=['en','ja','ne','zh','ko']
export const vocabularyStudyActionGloss=(term,lang)=>descriptions[term]?.[languages.indexOf(lang)] ?? null

// Preserve learner-useful variants, not import comments from the corpus.
export const vocabularyStudyNote = note => !note || /^source(?:[ -]extraction| index)/i.test(note)
  ? null : note.replace(/^source form:/i,'Also:')
