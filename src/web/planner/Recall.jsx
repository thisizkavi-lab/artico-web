import { useEffect, useState } from 'react'
import { fetchLesson } from '../social-fluency/lib/data'
import { setPhraseRating } from '../social-fluency/lib/store'
import { recordRecall, lessonOf, pad } from './schedule'
import { lessonTitle, LinkBack, prettyDate } from './shared'
import Glyph from '../Glyph'

export default function Recall({ ids, lesson, today, lang, w, finish, t }) {
  const [queue,setQueue] = useState(ids)
  const [index,setIndex] = useState(0)
  const [loading,setLoading] = useState(true)
  const [attempt,setAttempt] = useState(0)
  const [phrase,setPhrase] = useState(null)
  const [shown,setShown] = useState(false)
  const [nextReview,setNext] = useState(null)
  const [failed,setFailed] = useState(false)
  const [persisted,setPersisted] = useState(true)
  const id = queue[index]
  const chapter = id ? lessonOf(id) : lesson
  useEffect(()=>{
    if (index && !id) return
    let live = true
    setLoading(true)
    setFailed(false)
    fetchLesson(chapter).then(data=>{
      if (!live) return
      if (!id) {
        const choices = data.practicePhrases.filter(p=>p.coupledReply?.en).slice(0,3)
        if (!choices.length) throw new Error('No matching prompts')
        setQueue(choices.map(p=>p.id))
        setPhrase(choices[0])
      } else {
        const item = data.practicePhrases.find(p=>p.id === id)
        if (!item) throw new Error('Unknown phrase')
        setPhrase(item)
      }
    }).catch(()=>{if(live)setFailed(true)}).finally(()=>{if(live)setLoading(false)})
    return ()=>{live=false}
  },[id,index,chapter,attempt])
  function rate(value) {
    setPhraseRating(id,value)
    const updated = recordRecall(id,value,today)
    if (!updated) setPersisted(false)
    else setNext(old=>old && old < updated[id].due ? old : updated[id].due)
    setShown(false)
    setPhrase(null)
    setIndex(index+1)
  }
  const pair = phrase?.coupledReply?.en
  const prompt = pair ? phrase.en : phrase?.vocabMeaningEn || phrase?.meaning?.[lang] || phrase?.contextCue?.[lang] || phrase?.contextCue?.en
  return <section className="pl-recall">
    <LinkBack w={w} action={finish}/>
    <article className="pl-box">
      {index && !id ? <>
        <h2>{w.later}</h2>
        {nextReview && <p>{prettyDate(nextReview,lang)}</p>}
        <button className="pl-primary" onClick={finish}>{w.plan}<Glyph name="arrow"/></button>
      </> : <>
        <div className="pl-meta">{lessonTitle(chapter,lang)} {queue.length>0 && <span>{index+1} / {queue.length}</span>}</div>
        {loading ? <p role="status">{t('Loading your lesson…')}</p> : failed ? <>
          <p role="alert">{w.offline}</p>
          <button className="pl-secondary" onClick={()=>setAttempt(attempt+1)}>{w.tryAgain}</button>
          <a className="pl-link" href={'#/lesson/'+pad(chapter)+'/study'}>{w.learn}</a>
        </> : phrase && <>
          <h2>{w.recall}</h2>
          <p>{w.compare}</p>
          <blockquote lang={pair || phrase.vocabMeaningEn ? 'en' : lang}>{prompt}</blockquote>
          {shown ? <>
            <p className="pl-answer" lang="en" aria-live="polite">{pair || phrase.en}</p>
            <div className="pl-ratings">{['needs-work','practicing','comfortable'].map((v,i)=>
              <button key={v} className="pl-secondary" onClick={()=>rate(v)}>{w.ratings[i]}</button>)}</div>
          </> : <button className="pl-primary" onClick={()=>setShown(true)}>{w.reveal}</button>}
        </>}
      </>}
      {!persisted && <p role="alert">{t('Settings are saved for this visit only.')}</p>}
    </article>
  </section>
}
