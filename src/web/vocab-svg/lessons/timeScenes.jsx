import React from 'react'
import { DirectionArrow, VocabSvgCanvas } from '../VocabVectorPrimitives'
import './timeScenes.css'

// Both verbs cross exactly the same horizon. Only direction and sky light change.
export function HorizonEvent({uid,setting=false}) {
  const sky=uid+'-sky'
  const change=uid+'-sky-change'
  const mask=uid+'-above-horizon'
  const label=setting?'set':'rise'
  return <VocabSvgCanvas bg="#b5bed7">
    <g className={'vv-time-horizon vv-time-horizon--'+label} data-time-scene={label}>
      <defs>
        <linearGradient id={sky} x2="0" y2="1">
          <stop stopColor={setting?'#5874a6':'#555d88'}/>
          <stop offset="1" stopColor={setting?'#ffc986':'#f2a18c'}/>
        </linearGradient>
        <linearGradient id={change} x2="0" y2="1">
          <stop stopColor={setting?'#30395f':'#8dc1d6'}/>
          <stop offset="1" stopColor={setting?'#bc797c':'#fbe0a8'}/>
        </linearGradient>
        <clipPath id={mask}><rect width="304" height="121"/></clipPath>
      </defs>
      <rect width="304" height="192" fill={`url(#${sky})`}/>
      <rect width="304" height="192" fill={`url(#${change})`} className="vv-time-sky"/>
      <path d="M19 46q19-5 35 1l12 3H20m207-3q16-4 28 2l17 3h-47" fill="#fff4d3" opacity=".53"/>
      <path d="M74 76q8-4 15-1l19 4H73m104-15q17-5 29 1l11 3h-40" fill="#fff5df" opacity=".28"/>
      <g clipPath={`url(#${mask})`}>
        <g className="vv-time-sun" data-time-sun>
          <circle cx="151" cy="112" r="25" fill="#ffcd7d" opacity=".24"/>
          <circle cx="151" cy="112" r="19" fill="#ffda88" stroke="#f5a95f" strokeWidth="1.3"/>
        </g>
      </g>
      <path d="M0 121H304V192H0Z" fill="#566b87"/>
      <path d="M0 121H304" stroke="#edf0d9" strokeOpacity=".54" strokeWidth="1.4"/>
      <path d="M0 141q24-9 44-1t45 0q13 7 21 6m101-11q26-4 42 1t51-1M32 169q24-6 48 0t36 0m82-6q13-7 33 0t49-2" stroke="#b0b8bd" strokeOpacity=".29" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M135 130h33m-39 10h46m-29 12h18" stroke="#e8b780" strokeOpacity=".7" strokeWidth="2.6" strokeLinecap="round" className="vv-time-reflection"/>
      <path d="M0 154l33-10 20 3-17 17-36 12zm304 0-29 5-17 12 46 3z" fill="#303e59"/>
      <g opacity=".86">
        <circle cx="245" cy="77" r="14" fill="#354267" opacity=".61"/>
        <DirectionArrow x1={245} y1={setting?70:84} x2={245} y2={setting?84:70} head={5} width={1.7} color="#fff6dd"/>
      </g>
    </g>
  </VocabSvgCanvas>
}

const ink='#263950'
const line={stroke:ink,strokeWidth:1.4,strokeLinecap:'round',strokeLinejoin:'round'}

function ArrivalPanel({x,index,time}) {
  return <g transform={`translate(${x} 33)`} data-arrival-index={index}>
    <rect x="0" y="0" width="83" height="144" rx="8" fill={index===1?'#ebefe8':'#edf2f3'}/>
    <path d="M8 116h66" stroke="#a9b7b8" strokeWidth="1.4" strokeLinecap="round"/>
    <ellipse cx="31" cy="117" rx="18" ry="3.4" fill="#385571" opacity=".14"/>
    <path d="M50 108V49h22v59m-24 1h27" stroke="#51637a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="52" y="51" width="18" height="57" fill="#b8c7c7"/>
    <path d="M55 65h11v13H55z" fill="#eaf0ea" stroke="#607487" strokeWidth="1.2"/>
    <circle cx="55" cy="87" r="1.9" fill="#e4aa69" stroke={ink} strokeWidth=".8"/>
    <path d="M24 96l-3 17-5 3h8l5-17m8-2 2 16 7 3h-9l-5-17" fill="#43546a" {...line}/>
    <path d="M21 98l1-22q0-8 7-8l4-1q8 2 9 10l1 21z" fill="#527e7e" {...line}/>
    <path d="M25 79l-3 11 7 5" stroke="#29445a" strokeWidth="3" strokeLinecap="round"/>
    <path d="M31 62v8q4 2 7-3v-8" fill="#d7a181" {...line}/>
    <path d="M24 53q1-10 9-11q10-1 11 9l3 3-3 2q0 9-5 9l-8-3-5-4z" fill="#d7a181" {...line}/>
    <path d="M24 55q-4-8 2-13 8-5 16-1l4 7q-7 1-12-1q-2 7-10 8" fill="#473a4a" {...line}/>
    <circle cx="41" cy="53" r="1" fill={ink}/>
    <g className={'vv-time-arrival-arm vv-time-arrival-arm--'+index} data-arrival-arm={index}>
      <path d="M35 75l7 11 11 1" stroke="#315765" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M51 87h3" stroke="#d7a181" strokeWidth="3.6" strokeLinecap="round"/>
    </g>
    {index===1&&<g className="vv-time-bell" data-arrival-bell>
      <path d="M58 36q0-5 5-5t5 5v4l2 2H56l2-2z" fill="#e8b061" {...line}/>
      <circle cx="63" cy="43.5" r="1.3" fill="#80513d"/>
      <path d="M52 33l-3-2m2 8h-4m26-6 3-2m-2 8h4" stroke="#b07851" strokeWidth="1.4" strokeLinecap="round"/>
    </g>}
    <text x="41.5" y="135" textAnchor="middle" fontSize="12.5" fontWeight="720" fill={ink}>{time}</text>
  </g>
}

export function ArrivalComparison() {
  return <VocabSvgCanvas bg="#f3f5f3">
    <g data-time-scene="arrival">
      <path d="M26 20h82m89 0h81" stroke="#ccd5d3" strokeWidth="1.4" strokeLinecap="round"/>
      <circle cx="127" cy="20" r="8.5" fill="#f8f8ef" {...line}/>
      <path d="M127 14.5v5.5h-4" {...line}/>
      <text x="140" y="24" fill={ink} fontSize="11.7" fontWeight="730">9:00</text>
      <ArrivalPanel x={17} index={0} time="8:55"/>
      <ArrivalPanel x={110} index={1} time="9:00"/>
      <ArrivalPanel x={203} index={2} time="9:05"/>
    </g>
  </VocabSvgCanvas>
}

export function MiddayComparison({approximate=false}) {
  return <VocabSvgCanvas bg="#eef4ef">
    <g data-time-precision={approximate?'around-noon':'exact-noon'}>
      <circle cx="152" cy="51" r="22" fill="#f7cc79" stroke="#b77244" strokeWidth="1.4"/>
      <path d="M152 22v-6m0 64v6m29-35h6m-70 0h6m48-20 5-5m-48 48 5-5m38 0 5 5m-48-48 5 5"
        stroke="#bd8659" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M53 119h198M84 114v10m136-10v10" stroke="#9facb1" strokeWidth="2" strokeLinecap="round"/>
      {approximate
        ? <><rect x="109" y="107" width="86" height="24" rx="12" fill="#98bbb9" opacity=".46"/>
          <path d="M134 119h36" stroke="#4d8082" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="2 4"/>
          <circle cx="152" cy="119" r="4" fill="#45757b"/></>
        : <><path d="M152 103v32" stroke="#467d80" strokeWidth="3" strokeLinecap="round"/>
          <circle cx="152" cy="119" r="7" fill="#467d80" stroke="#f4f8f3" strokeWidth="2"/></>}
      <text x="152" y="158" fontSize="19" fontWeight="740" textAnchor="middle" fill={ink}>{approximate?'≈ 12:00':'12:00'}</text>
    </g>
  </VocabSvgCanvas>
}

const durationArt={
  second:{label:'1/60 min',ticks:1},
  minute:{label:'60 s',ticks:60},
  hour:{label:'60 min',ticks:1},
}
export function DurationCue({unit}) {
  const {label,ticks}=durationArt[unit]
  const x=94,y=95
  const end=unit==='hour'?5:ticks
  const point=(radius,i)=>[x+radius*Math.sin(i*Math.PI/30),y-radius*Math.cos(i*Math.PI/30)]
  return <VocabSvgCanvas bg="#ecf2f3">
    <g data-time-unit={unit} data-highlighted-ticks={ticks}>
      <circle cx={x} cy={y} r="56" fill="#fdfdf8" stroke="#91a8ae" strokeWidth="2.2"/>
      {Array.from({length:60},(_,i)=>{
        const a=point(i%5===0?42:45,i),b=point(49,i)
        const exact=unit==='hour'?(i===0||i===end):(i>0&&i<=ticks||ticks===60)
        return <path key={i} d={`M${a.join(' ')}L${b.join(' ')}`}
          stroke={exact?'#377477':'#a4b8b9'} strokeWidth={exact?2.45:i%5===0?1.7:1.05} strokeLinecap="round"/>
      })}
      {unit==='hour'&&<path d={`M${x} ${y}L${point(37,0).join(' ')}A37 37 0 0 1 ${point(37,end).join(' ')}Z`} fill="#c0d8d6"/>}
      <path d={`M${x} ${y}L${point(34,end).join(' ')}`}
        stroke="#355c69" strokeWidth="2.7" strokeLinecap="round"/>
      <circle cx={x} cy={y} r="3.3" fill="#527b83"/>
      <path d="M160 95h14" stroke="#a5b7bb" strokeWidth="1.7" strokeLinecap="round"/>
      <rect x="183" y="72" width="91" height="46" rx="11" fill="#dce9e6" stroke="#a1b8b7" strokeWidth="1.3"/>
      <text x="228.5" y="101" textAnchor="middle" fontSize={unit==='second'?15.5:18} fontWeight="730" fill={ink}>{label}</text>
    </g>
  </VocabSvgCanvas>
}
