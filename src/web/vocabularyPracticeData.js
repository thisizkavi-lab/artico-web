import organized from './vocabularyOrganized.json'
import catalog from './vocabularyCatalog.json'
import { vocabularyJapanese, vocabularyGroupJapanese } from './vocabularySupport'
import { vocabularyFirstOccurrence } from './vocabularyDedup'
import { countryPracticeGroups } from './vocabularyCountryPractice'
import { numberGroups } from './vocabularyLesson02'
import { vocabularyReviewAudioTopic } from './vocabularyStudyMode'
import { vocabularyReviewedAudio } from './vocabularyReviewedMedia'

const lessons = new Map(organized.lessons.map(lesson => [lesson.sourceLesson,lesson]))
const sourceTopics = new Map(catalog.topics.map(lesson => [lesson.sourceLesson,lesson]))
export const practiceFold = value => String(value || '').normalize('NFKD').toLocaleLowerCase('en').replace(/\p{Diacritic}/gu,'')
const variantKeys = value => practiceFold(value).replace(/^the /,'').split(/\s*\/\s*/)
  .map(x=>x.replace(/\s*\([^)]*\)\s*/g,'').trim()).filter(Boolean)

function authoredGroups(topic) {
  const lesson = lessons.get(topic)
  return (lesson?.groups || []).map((group,index)=>{
    let entries = group.items
    // These historical labels are not words; retain the already-taught eye terms.
    if(topic===5 && index===0) entries=entries.filter(([term])=>term!=='colors')
    if(topic===14 && index===0) entries=entries.filter(([term])=>term!=='body, parts of')
      .flatMap(entry=>entry[0]==='eyelashes' ? [entry,['eyelid'],['pupil'],['iris']] : [entry])
    return {
      id:'group-'+index, title:group.title, ja:vocabularyGroupJapanese(topic,index),
      items:entries.map(([term,note])=>({term,note,ja:vocabularyJapanese(term,topic)})),
    }
  })
}

export function vocabularyPracticeGroups(topic) {
  topic=Number(topic)
  const core = topic===1 ? countryPracticeGroups()
    : topic===2 ? numberGroups.map(group=>({id:group.id,title:group.en,ja:group.ja,items:group.items.map(item=>({...item,numericGroup:group.id}))}))
    : authoredGroups(topic)
  // The hand-curated introductory views keep their authored examples. If an
  // original number doesn't have a row there, include it rather than dropping it.
  const firstTopics = topic===2 ? sourceTopics.get(topic) : null
  const seen = new Set(core.flatMap(g=>g.items.flatMap(item=>[practiceFold(item.term),...variantKeys(item.term)])))
  const missing = [...(firstTopics?.core||[]),...(firstTopics?.extra||[])].filter(term=>!seen.has(practiceFold(term))
    && !variantKeys(term).every(key=>seen.has(key)))
  const groups = missing.length ? [...core,{id:'more-numbers',title:'More numbers from the word list',ja:'単語リストのその他の数字',
    items:[...new Set(missing)].map(term=>({term,ja:vocabularyJapanese(term,topic)}))}] : core
  const coreTerms=new Set((sourceTopics.get(topic)?.core || []).flatMap(term=>[practiceFold(term),...variantKeys(term)]))
  return groups.filter(group=>group.items.length).map(group=>{
    const occurrences=new Map()
    const items=group.items.map(item=>{
      const key=practiceFold(item.term)
      const occurrence=occurrences.get(key)||0
      occurrences.set(key,occurrence+1)
      // The finance initialism should never reach the clothing accessory
      // recording for "pin", even if recording lookup later folds case.
      const prior=topic>=3 && !(topic===38 && item.term==='PIN')
        ? vocabularyFirstOccurrence(item.term,topic)?.chapter : null
      const audio=vocabularyReviewedAudio(item.term,topic)
      return {
        ...item,
        id:`${topic}:${group.id}:${key}:${occurrence}`,
        groupId:group.id,
        groupTitle:group.title,
        groupJa:group.ja,
        core:coreTerms.has(key) || variantKeys(item.term).some(term=>coreTerms.has(term)),
        audioKey:item.audioKey||audio?.key||item.term,
        fallbackTopic:(audio && audio.topic!==topic ? audio.topic : undefined) || vocabularyReviewAudioTopic(topic,item.term) || (prior && prior<topic ? prior : undefined),
      }
    })
    return {...group,items}
  })
}

export const vocabularyPracticeStorageKey = topic => 'artico.vocab-practice.v1:'+topic
const allowedRating = new Set(['needs-work','practicing','comfortable'])
export function restoreVocabularyPractice(input,roster) {
  const allowed = new Set(roster.map(item=>item.id))
  const retain = raw=>Array.isArray(raw) ? [...new Set(raw.filter(id=>typeof id==='string' && allowed.has(id)))] : []
  const selected=retain(input?.selected)
  const deck=retain(input?.deck)
  const ratings={}
  for(const [id,value] of Object.entries(input?.ratings||{})) if(allowed.has(id)&&allowedRating.has(value)) ratings[id]=value
  return {
    selected,deck,ratings,
    index:Number.isInteger(input?.index) ? Math.max(0,Math.min(deck.length-1,input.index)):0,
    revealed:typeof input?.revealed==='string' && deck.includes(input.revealed) ? input.revealed : null,
    finished:deck.length>0 && input?.finished===true,
  }
}

