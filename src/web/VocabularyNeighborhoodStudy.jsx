import { useEffect, useId, useRef, useState } from 'react'
import { useLanguage } from './Language'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import { lineFor, origin, routeStops } from './vocabularyNeighborhoodRoute'
import './vocabulary-neighborhood-study.css'

const labels = {
  en:['A walk through the neighborhood','Choose an instruction. Watch where the walker goes.','North is up. The walker starts facing north.','Route instructions'],
  ja:['地図で道をたどる','指示を選んで、歩く人がどこに行くか見てみましょう。','上が北です。歩く人は北を向いて出発します。','道順を選ぶ'],
  ko:['동네 지도 따라가기','안내를 골라 보행자가 어디로 가는지 보세요.','위가 북쪽입니다. 보행자는 북쪽을 보고 출발합니다.','길 안내'],
  ne:['टोलको नक्सा पछ्याउनुहोस्','निर्देशन छानेर हिँड्ने मान्छे कहाँ जान्छ हेर्नुहोस्।','माथि उत्तर हो। मान्छे उत्तर फर्केर हिँड्न थाल्छ।','बाटोको निर्देशन'],
  zh:['沿着街区地图走','选择一条指路指令，看看行人走向哪里。','上方是北。行人从起点面向北方出发。','路线指令'],
}

function StreetName({x,y,children,extra}) {
  return <text x={x} y={y} textAnchor="middle" className={'vnd-street-name'+(extra?' vnd-small':'')}>{children}</text>
}
function MapPark() {
  return <g transform="translate(52 179)">
    <rect width="171" height="55" rx="8" className="vnd-park"/>
    <path d="M14 43 Q53 37 87 19T148 12" className="vnd-park-path" fill="none" strokeWidth="5" strokeLinecap="round"/>
    <g className="vnd-trees">
      <circle cx="28" cy="19" r="10"/><circle cx="44" cy="24" r="8"/><circle cx="126" cy="30" r="10"/><circle cx="149" cy="34" r="7"/>
    </g>
    <StreetName x={96} y={45}>Park</StreetName>
  </g>
}
function MapLibrary(){
  return <g transform="translate(466 83)">
    <rect width="102" height="59" rx="8" className="vnd-library"/>
    <path d="M31 26l20-11 20 11H31Zm3 5h34m-30 0v9m9-9v9m9-9v9m9-9v9m-31 0h34" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <StreetName x={51} y={52}>Library</StreetName>
  </g>
}
function BusStop(){
  return <g transform="translate(337 18)">
    <path d="M0 29V7m0 0h14v-7H0Z" fill="none" stroke="currentColor" strokeWidth="2.1"/>
    <rect x="20" y="11" width="77" height="21" rx="4" className="vnd-library"/>
    <StreetName x={58} y={26}>Bus stop</StreetName>
  </g>
}
function Traveler({route, moving, finish, facing, id, onReduced}){
  const group=useRef(null), animation=useRef(null)
  const [stepping,setStepping]=useState(moving)
  useEffect(()=>{
    if(!moving)return
    const node=animation.current, svg=group.current?.ownerSVGElement
    const app=svg?.closest('.aw-app')
    const pref=window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPref=()=>{if(pref.matches||app?.dataset.motion==='reduced')onReduced()}
    if(!node||!svg||!node.beginElement){onReduced();return}
    if(pref.matches||app?.dataset.motion==='reduced'){onReduced();return}
    const end=()=>setStepping(false)
    const observe='IntersectionObserver' in window?
       new IntersectionObserver(([entry])=>{
         if(entry.isIntersecting&&!document.hidden)svg.unpauseAnimations?.()
         else svg.pauseAnimations?.()
       },{threshold:.04}):null
    const control=()=>{
      if(document.hidden)svg.pauseAnimations?.()
      else if(!observe||group.current?.getBoundingClientRect().bottom>0&&group.current.getBoundingClientRect().top<innerHeight)svg.unpauseAnimations?.()
    }
    const mo=app&&'MutationObserver' in window ? new MutationObserver(onPref) : null
    node.addEventListener('endEvent',end)
    pref.addEventListener?.('change',onPref)
    mo?.observe(app,{attributes:true,attributeFilter:['data-motion']})
    document.addEventListener('visibilitychange',control)
    observe?.observe(svg)
    node.beginElement()
    group.current?.querySelectorAll('[data-neighborhood-step]').forEach(el=>el.beginElement?.())
    return ()=>{
      node.removeEventListener('endEvent',end)
      pref.removeEventListener?.('change',onPref)
      document.removeEventListener('visibilitychange',control)
      observe?.disconnect();mo?.disconnect();svg.unpauseAnimations?.()
    }
    // The route identity keys Traveler; the callback only freezes that specific run.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[moving,id])
  return <g ref={group} className="vnd-person" data-neighborhood-walker data-motion-active={stepping&&moving?'true':'false'}>
    {moving&&<animateMotion ref={animation} key={id} begin="indefinite" dur="2.7s" fill="freeze" path={route} rotate="auto"/>}
    <g transform={moving?undefined:`translate(${finish.join(' ')}) rotate(${facing})`}>
      <ellipse cx="1" cy="2" rx="14" ry="10" className="vnd-person-shadow"/>
      <circle r="14" className="vnd-traveler-bg"/>
      <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
        <path d="M-7-3h-5">{moving&&<animate data-neighborhood-step="" attributeName="d" values="M-7-3h-5;M-6-3h1;M-7-3h-5" dur=".45s" begin="indefinite" repeatCount="6"/>}</path>
        <path d="M-7 3h-5">{moving&&<animate data-neighborhood-step="" attributeName="d" values="M-6 3h1;M-7 3h-5;M-6 3h1" dur=".45s" begin="indefinite" repeatCount="6"/>}</path>
      </g>
      <ellipse cx="-2" cy="0" rx="7" ry="5.6" fill="currentColor"/>
      <circle cx="7" cy="0" r="4.4" fill="currentColor"/>
      <path d="M8-2l3 2-3 2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
    </g>
  </g>
}

export default function VocabularyNeighborhoodStudy({ japanese = false }){
  const {activeLanguage}=useLanguage()
  const lang=labels[activeLanguage]||labels.en
  const uid=useId().replace(/[^A-Za-z0-9]/g,'')
  const [state,set]=useState({key:'firstLeft',count:0,moving:false})
  const picked=routeStops[state.key], line=lineFor(picked.points)
  const [endX,endY]=picked.points.at(-1), [prevX,prevY]=picked.points.at(-2)
  const endFacing=180*Math.atan2(endY-prevY,endX-prevX)/Math.PI
  function settle(id){set(old=>old.count===id?{...old,moving:false}:old)}
  function choose(key,event){
    const reduced=Boolean(event.currentTarget.closest('[data-motion=reduced]')) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    set(old=>({key,count:old.count+1,moving:!reduced}))
  }
  return <section className="vnd-neighborhood" aria-labelledby={uid+'-heading'} data-neighborhood-route={state.key}>
    <header><h4 id={uid+'-heading'}>{lang[0]}</h4><p>{lang[1]}</p></header>
    <div className="vnd-layout">
      <svg role="img" aria-labelledby={uid+'-title'} viewBox="0 0 600 332" className="vnd-map">
        <title id={uid+'-title'}>{lang[0]+'. '+lang[2]}</title>
        <rect width="600" height="332" className="vnd-field"/>
        <g aria-hidden="true">
          <path d="M24 65H576M24 160H576M24 251H576M125 65V273M306 39V309M466 61V278"
            className="vnd-road-edge" fill="none" strokeWidth="28" strokeLinecap="round"/>
          <path d="M24 65H576M24 160H576M24 251H576M125 65V273M306 39V309M466 61V278"
            className="vnd-road" fill="none" strokeWidth="24" strokeLinecap="round"/>
          <path d="M24 65H576M24 160H576M24 251H576M125 65V273M306 39V309M466 61V278"
            className="vnd-divider" fill="none" strokeWidth="1" strokeDasharray="5 5"/>
        </g>
        <MapPark/><MapLibrary/><BusStop/>
        <StreetName x={200} y={87} extra>Oak Avenue</StreetName>
        <StreetName x={554} y={181} extra>Willow Lane</StreetName>
        <StreetName x={419} y={273} extra>Cedar Lane</StreetName>
        <g className="vnd-compass" transform="translate(39 110)">
          <path d="M0 20V1m-5 5 5-5 5 5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          <StreetName x={0} y={-8}>N</StreetName>
        </g>
        <path d={line} className="vnd-way-edge" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <path d={line} className="vnd-way" data-neighborhood-trail strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx={endX} cy={endY} r="7" className="vnd-arrival"/>
        <circle cx={origin[0]} cy={origin[1]} r="4" className="vnd-start"/>
        <StreetName x={260} y={314}>Start</StreetName>
        <Traveler key={state.count} id={state.count} route={line} moving={state.moving} finish={state.count ? [endX,endY] : origin} facing={state.count?endFacing:-90} onReduced={()=>settle(state.count)}/>
      </svg>
      <div className="vnd-side">
        <div className="vnd-choices" role="group" aria-label={lang[3]}>
          {Object.entries(routeStops).map(([key,it])=><button type="button" key={key} lang="en"
            aria-pressed={key===state.key} data-route-choice={key} onClick={event=>choose(key,event)}>{it.term}</button>)}
        </div>
        <div className="vnd-detail">
          <p aria-live="polite" lang={japanese?'ja':'en'}>{japanese ? picked.ja : picked.en}</p>
          <RecordedVocabularyButton text={picked.term} topic={46} japanese={japanese}/>
        </div>
        <p className="vnd-hint">{lang[2]}</p>
      </div>
    </div>
  </section>
}
