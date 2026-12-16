import { useEffect, useId, useState } from 'react'
import { useLanguage } from './Language'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import './vocabulary-chore-scene.css'

const terms=['sweep the floor','mop the floor','wipe down']
const languages=['en','ja','ne','zh','ko']
const ui={
  title:['Three ways to clean','3つの掃除のしかた','सफा गर्ने तीन तरिका','三种清洁动作','세 가지 청소 동작'],
  play:['Play movement','動きを再生','चाल देखाउनुहोस्','播放动作','동작 재생'],
  next:['Next pose','次の姿勢','अर्को मुद्रा','下一个动作阶段','다음 자세'],
  stance:['Ready','準備','तयार','准备','준비'],
  moving:['In motion','動作中','चालमा','动作中','동작 중'],
  outcome:['After','動作の後','सकेपछि','完成后','동작 후'],
  sweep:['Move dry crumbs into one pile with a broom.','ほうきで乾いたごみを一か所に集めます。','कुचोले सुकेका टुक्रा एक ठाउँमा जम्मा गर्नुहोस्।','用扫帚把干碎屑扫到一堆。','빗자루로 마른 부스러기를 한곳으로 모아요.'],
  mop:['Push a damp mop over the hard floor.','湿らせたモップでかたい床を拭きます。','ओसिलो पोछाले कडा भुइँ पुछ्नुहोस्।','用湿拖把清洁硬质地板。','물기 있는 대걸레로 단단한 바닥을 닦아요.'],
  wipe:['Move a cloth across the countertop.','布でカウンターの表面を拭きます。','कपडाले काउन्टरको सतह पुछ्नुहोस्।','用布擦拭台面。','천으로 조리대 표면을 닦아요.'],
}
const kinds=['sweep','mop','wipe']

function ChoreArt({ task, frame, play, uid }) {
  const wiping=task==='wipe'
  const damp=task==='mop'
  return <svg viewBox="0 0 340 188" aria-hidden="true">
    <defs>
      <path id={uid+'-top'} d="M91 89Q93 65 109 59L125 63Q138 72 139 95L126 117 91 114Z"/>
      <clipPath id={uid+'-shirt'}><use href={'#'+uid+'-top'} /></clipPath>
    </defs>
    <rect x="1" y="1" width="338" height="186" rx="10" fill="#faf8f3"/>
    <path d="M2 124H338V177Q338 187 326 187H13Q2 187 2 177Z" fill="#eae3d5"/>
    <path d="M2 124H338M2 151H338M2 173H338M49 125l-43 62m121-62-15 62m126-62 18 62m35-62 37 62"
      fill="none" stroke="#cfbeaa" strokeWidth="1"/>
    <path d="M34 40h27m-24 4h17m214 32h31m-30 4h13" stroke="#ddd4c3" strokeLinecap="round" strokeWidth="1.4"/>
    <ellipse cx="118" cy="170" rx="49" ry="7" fill="#d8c8b3"/>

    {wiping && <g fill="none" stroke="#1e2a3b" strokeWidth="2" strokeLinejoin="round">
      <path d="M178 110h119v50H178Z" fill="#ddd4c3"/>
      <path d="M183 118h108v35H183Z" fill="#efe6d8" stroke="#bba58e"/>
      <path d="M174 103h126v11H174z" fill="#a8bdc8"/>
      <path d="M175 105h125" stroke="#f3f7f8"/>
      <path d="M191 128h92" stroke="#c5ae94"/>
    </g>}

    <g stroke="#1e2a3b" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M103 110Q116 110 124 119L113 143 108 165 96 165 97 143 99 126Z" fill="#687886"/>
      <path d="M117 108Q128 111 131 121L135 144 146 162 133 168 121 151 115 127Z" fill="#8497a3"/>
      <path d="M96 164q7 2 12-1l11 4q5 2 2 6H94q-3-5 2-9ZM132 165q5-6 13-5l11 5q4 3 0 6h-23q-3-1-1-6Z" fill="#293b43"/>
      <path d="M110 54l-2 14q8 9 17 1l-1-15" fill="#b6784b"/>
      <path d="M102 58q-11-5-12-18-3-15 8-23 15-11 30-1 10 5 12 17l-2 9 4 5q1 3-4 5-3 15-14 17-12 3-22-11Z" fill="#d89a6c"/>
      <path d="M94 25q3-14 22-14 20 1 23 19-12-2-24-8-3 12-12 17-2 2-4 0-2-3-4-1l-3 10-4-8q-1-10 6-15Z" fill="#293b43"/>
      <path d="M132 39l1 1m-5 13q3 3 7 1" fill="none" strokeWidth="1.5"/>
      <g clipPath={'url(#'+uid+'-shirt)'}>
        <rect x="85" y="55" width="60" height="66" fill="#598b89" stroke="none"/>
        <path d="M123 60q-1 24-17 52l37 5V66Z" fill="#3d696f" stroke="none"/>
        <path d="M92 66q6-4 14-5 0 24-13 42Z" fill="#80a8a3" stroke="none"/>
      </g>
      <use href={'#'+uid+'-top'} fill="none"/>
    </g>

    {wiping ? <g className="vch-person-action vch-reach" data-frame={frame} data-playing={play||undefined}>
      <path d="M119 75q7-6 15 0l14 12 38 9q5 1 5 6 0 5-6 5l-45-7q-4-1-7-4l-16-11q-6-4 2-10Z"
        fill="#d89a6c" stroke="#1e2a3b" strokeWidth="2.2"/>
      <path d="M176 101q8-4 15 0l9 5q2 4-3 5h-26q-4-1-2-4Z" fill="#78a9b7" stroke="#1e2a3b" strokeWidth="1.8"/>
      <path d="m177 105 16 2" stroke="#e4f0ec" strokeWidth="1.5" strokeLinecap="round"/>
    </g> : <g className="vch-person-action vch-handle" data-frame={frame} data-playing={play||undefined} data-task={task}>
      <path d="M124 80q4-8 13-6l19 17 13 6q7 5 3 10-2 4-7 1l-18-8-21-11q-7-5-2-9Z"
        fill="#d89a6c" stroke="#1e2a3b" strokeWidth="2.2" strokeLinejoin="round"/>
      <path d="M146 68l67 86" stroke="#1e2a3b" strokeWidth="7.8" strokeLinecap="round"/>
      <path d="M146 68l67 86" stroke={damp?'#7b9fac':'#c48e5b'} strokeWidth="4.3" strokeLinecap="round"/>
      <path d="M133 91q8-5 14-2l16 8q5 2 3 7-2 4-8 2l-14-5-9 3q-6 1-7-3-1-6 5-10Z"
        fill="#d89a6c" stroke="#1e2a3b" strokeWidth="2.1" strokeLinejoin="round"/>
      {damp ? <>
        <path d="M211 151q7-4 10 1l6 6q-9 7-35 3l5-6Z" fill="#6f9ea8" stroke="#1e2a3b" strokeWidth="2.1"/>
        <path d="M193 159q15 5 34-2" fill="none" stroke="#c5dcd9" strokeWidth="2.5"/>
      </> : <>
        <path d="M211 149q5-3 8 2 6 8 18 11l-4 7q-17-1-28-10Z" fill="#c59d56" stroke="#1e2a3b" strokeWidth="2.1" strokeLinejoin="round"/>
        <path d="m211 153 18 12m-15-13 20 12m-26-10 15 11" fill="none" stroke="#eed295" strokeWidth="1.4" strokeLinecap="round"/>
      </>}
    </g>}

    {task==='sweep' && <g className="vch-mess" data-frame={frame} data-playing={play||undefined}>
      <path d="m224 163 4-3 3 4Zm17 3 6-3 1 5Zm14-7 3-2 4 4Zm12 11 5-3 3 3Z" fill="#986441"/>
      <circle cx="281" cy="161" r="2.1" fill="#986441"/>
    </g>}
    {task==='mop' && <g className="vch-splash" data-frame={frame} data-playing={play||undefined}>
      <path d="M220 162q11-12 28-11 12 1 22 8 5 4-4 5h-36q-16 1-10-2Z" fill="#98bbc7" opacity=".5"/>
      <path d="M242 159h17m-30 3h12" stroke="#e7f3f4" strokeWidth="1.5" strokeLinecap="round"/>
    </g>}
    {wiping && <g className="vch-spots" data-frame={frame} data-playing={play||undefined} fill="#7b654c">
      <circle cx="225" cy="107" r="2"/><circle cx="235" cy="107" r="1.4"/><circle cx="250" cy="109" r="1.8"/>
    </g>}
  </svg>
}

export default function VocabularyChoreScene() {
  const lang=useLanguage().activeLanguage
  const i=Math.max(0,languages.indexOf(lang))
  const t=key=>ui[key][i]
  const id=useId().replace(/:/g,'')
  const [task,setTask]=useState(0)
  const [frame,setFrame]=useState(0)
  const [play,setPlay]=useState(false)
  useEffect(()=>{
    if(!play) return
    const timeout=setTimeout(()=>{setFrame(2);setPlay(false)},1570)
    return ()=>clearTimeout(timeout)
  },[play])
  function setChore(value) {
    setTask(value);setFrame(0);setPlay(false)
  }
  function move() {
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.querySelector('.aw-app[data-motion=reduced]')
    if(reduced){setPlay(false);setFrame(value=>(value+1)%3);return}
    setPlay(true);setFrame(0)
  }
  return <section className="vch" aria-labelledby={id+'-title'} data-task={kinds[task]} data-frame={frame}>
    <h3 id={id+'-title'}>{t('title')}</h3>
    <div className="vch-tabs" role="group" aria-label={t('title')}>
      {terms.map((term,index)=><button key={term} aria-pressed={index===task} lang="en" type="button" onClick={()=>setChore(index)}>{term}</button>)}
    </div>
    <div className="vch-stage">
      <ChoreArt key={kinds[task]} task={kinds[task]} frame={frame} play={play} uid={id} />
    </div>
    <div className="vch-controls">
      <div><p>{t(kinds[task])}</p><span role="status">{t(play || frame===1 ? 'moving' : frame===2 ? 'outcome' : 'stance')}</span></div>
      <button type="button" className="vch-move" onClick={move} disabled={play}>{t('play')}</button>
      <button type="button" className="vch-next" onClick={()=>{setFrame(v=>(v+1)%3);setPlay(false)}}>{t('next')}</button>
      <RecordedVocabularyButton key={task} text={terms[task]} topic={11} japanese={lang==='ja'} />
    </div>
  </section>
}

export function VocabularyChoreArtwork({ term }) {
  const uid=useId().replace(/:/g,'')
  const task=kinds[terms.indexOf(term)]
  return task ? <span className="vch-card-art"><ChoreArt task={task} frame={1} play={false} uid={uid} /></span> : null
}
