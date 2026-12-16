import { lazy, useEffect, useRef, useState } from 'react'
import { useLanguage } from './Language'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import { vocabularyReviewAudioTopic } from './vocabularyStudyMode'
import { vocabularyStudyActionGloss } from './vocabularyStudyGrouping'
import VocabularyActionArtwork from './VocabularyActionArtwork'
import './vocabulary-action-example.css'

const Shopping73TryOnCanvas=lazy(()=>import('./vocab-svg/lessons/Shopping73TryOnCanvas'))
const locales=['en','ja','ne','zh','ko']
const show=['Show the action','動きを見る','काम देखाउनुहोस्','查看动作','동작 보기']
const replay=['Show again','もう一度見る','फेरि देखाउनुहोस्','再看一次','다시 보기']
function useExampleAction(active, slow=false) {
  const artRef=useRef(null), visible=useRef(true)
  const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    document.querySelector('.aw-app[data-motion=reduced]')
  useEffect(()=>{
    if(!slow||!('IntersectionObserver' in window)||!artRef.current)return
    const observer=new IntersectionObserver(([e])=>{visible.current=e.isIntersecting},{threshold:.04})
    observer.observe(artRef.current);return ()=>observer.disconnect()
  },[slow])
  const {activeLanguage:lang}=useLanguage()
  const index=Math.max(0,locales.indexOf(lang))
  const [playing,setPlaying]=useState(false)
  const [progress,setProgress]=useState(0)
  useEffect(()=>{setPlaying(false);setProgress(0)},[active])
  useEffect(()=>{
    if(!playing) return
    let frame, last, elapsed=0
    function next(now) {
      if(slow&&reduced()){setPlaying(false);return}
      const delta=last===undefined?0:(now-last)/1000
      if(!slow||visible.current&&!document.hidden)elapsed+=slow?Math.min(.055,delta):delta
      last=now
      const value=Math.min(1,elapsed/(slow?5.4:1.18))
      setProgress(value)
      if(value<1) frame=requestAnimationFrame(next)
      else setPlaying(false)
    }
    frame=requestAnimationFrame(next)
    return ()=>cancelAnimationFrame(frame)
  },[playing,slow])
  function play(){
    if(reduced()){setPlaying(false);setProgress(value=>value===1?0:1);return}
    setProgress(0);setPlaying(true)
  }
  return {lang,index,playing,after:progress===1,play,progress,artRef}
}

export function VocabularyActionCardArt({term,topic}) {
  const fitting=topic===73&&term==='try on'
  const {index,playing,after,play,progress,artRef}=useExampleAction(term,fitting)
  return <>
    <span ref={artRef} className="vlt-visual vlt-action-visual" data-action-term={term} data-action-state={playing?'moving':after?'after':'ready'}>
      {fitting?<Shopping73TryOnCanvas progress={progress}/>:<VocabularyActionArtwork term={term} playing={playing} progress={progress}/>}
    </span>
    {term!=='fit' && <button className="vlt-action-button" type="button"
      aria-label={(after?replay[index]:show[index])+': '+term} disabled={playing}
      onClick={play} title={after?replay[index]:show[index]}>
      <svg aria-hidden="true" viewBox="0 0 20 20">{after
        ? <path d="M5 7a6 6 0 1 1-1 6M4 3v5h5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        : <path fill="currentColor" d="m7 4 9 6-9 6z"/>}</svg>
    </button>}
  </>
}

export default function VocabularyActionExample({active,options,onSelect,topic}) {
  const {lang,index,playing,after,play,progress}=useExampleAction(active)
  return <figure className="vae" data-active-term={active} data-state={playing?'moving':after?'after':'ready'}>
    <div className="vae-frame"><VocabularyActionArtwork term={active} playing={playing} progress={progress}/></div>
    <figcaption>
      {(options.length>1?options:[active]).map(term=><div key={term} className="vae-caption" data-selected={term===active||undefined}>
        <div>
          {options.length>1
            ? <button type="button" className="vae-term" lang="en" aria-pressed={term===active} onClick={()=>onSelect(term)}>{term}</button>
            : <strong className="vae-term" lang="en">{term}</strong>}
          <p lang={lang}>{vocabularyStudyActionGloss(term,lang)}</p>
        </div>
        <RecordedVocabularyButton text={term} topic={topic} fallbackTopic={vocabularyReviewAudioTopic(topic,term)} japanese={lang==='ja'} className="vae-audio"/>
      </div>)}
      {active!=='fit'&&<button type="button" className="vae-action" disabled={playing} onClick={play}>{after?replay[index]:show[index]}</button>}
    </figcaption>
  </figure>
}
