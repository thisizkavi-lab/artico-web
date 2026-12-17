import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'

const ink='#2c3946'
const outline={stroke:ink,strokeWidth:2.25,strokeLinecap:'round',strokeLinejoin:'round'}

// Clear scenes from everyday English, not literal pictures of the adjectives.
function Head({x,y,skin='#dcae88',hair='#494048',profile=1,face='smile'}) {
  return <g transform={`translate(${x} ${y}) scale(${profile} 1)`}>
    <path d="M-6 12v10H6l-1-13" fill={skin} {...outline}/>
    <path d="M-14-4q0-15 12-16q14 0 15 14l2 4-4 2v5Q8 15-1 14q-8-1-10-9-6 0-5-5 0-3 3-3" fill={skin} {...outline}/>
    <path d="M-14-4q-4-6 1-13q6-9 17-5q6 1 10 6q-7 1-11-2q-4 11-17 14" fill={hair} {...outline}/>
    <circle cx="7.5" cy="-4.5" r="1.35" fill={ink}/>
    <path d={face==='grimace'?'M4 5q2-4 6-1':'M4 4q3 2 6-1'} stroke={ink} strokeWidth="1.35" strokeLinecap="round"/>
    {face==='grimace'&&<path d="M4-9l5 1" stroke={ink} strokeWidth="1.35" strokeLinecap="round"/>}
  </g>
}

export function BrilliantIdea() {
  return <VocabSvgCanvas bg="#edf2f0">
    <g data-opinion-scene="idea">
      <path d="M28 157H276" stroke="#ccd8d3" strokeWidth="2"/>
      <rect x="83" y="27" width="138" height="81" rx="7" fill="#fcfbf5" {...outline}/>
      <path d="M90 108h122" stroke="#8aafa3" strokeWidth="4" strokeLinecap="round"/>
      {/* The idea solves the actual problem on their drawing: connecting two banks. */}
      <path d="M93 87h32l10 9h31l13-9h30v12H93z" fill="#d5e3dc"/>
      <path d="M131 91q10 4 18 0t18 0" stroke="#83a9b8" strokeWidth="1.4"/>
      <path d="M121 87q31-29 61 0M129 80v9m12-16v18m13-20v20m13-17v17m10-11v9" stroke="#3f7464" strokeWidth="2.25" strokeLinecap="round"/>
      <path d="M143 51a9 9 0 1 1 17 3l-4 5v4h-8v-4q-4-4-5-8z" fill="#f4c16f" {...outline}/>
      <path d="M149 66h6m-15-27-3-4m14 2v-5m11 7 3-4m-29 15h-4m32 0h5" stroke="#a96931" strokeWidth="1.85" strokeLinecap="round"/>
      <path d="M55 156v-28q1-13 16-16l13 1q10 4 11 14v29z" fill="#749c91" {...outline}/>
      <Head x={76} y={96} skin="#c38c65" hair="#433640"/>
      <path d="M88 126l12 9 23-15q4-2 6 2q1 4-4 7l-25 17-11-7" fill="#c38c65" {...outline}/>
      <path d="M211 156v-30q1-11 10-13l16-2q16 5 16 17v28z" fill="#c47f63" {...outline}/>
      <Head x={227} y={96} profile={-1} skin="#efbe9a" hair="#63483c"/>
      <path d="M220 135l-13-8 5-13q2-4-1-5-3-2-5 3l-5 8-4-2q-6 3-2 9l12 13" fill="#efbe9a" {...outline}/>
      <path d="M39 159h225" stroke={ink} strokeWidth="3" strokeLinecap="round"/>
    </g>
  </VocabSvgCanvas>
}

function Audience({x,y,fill,skin,cheer=false}) {
  return <g transform={`translate(${x} ${y})`} {...outline}>
    <path d={cheer?'M-14 38l-5-26-8-20q-1-4 3-5 3-1 4 3l9 19 7 5h9l8-6 7-16q2-4 5-2 3 1 2 4l-7 22-7 24z':'M-21 38V28q1-12 17-15h8q16 3 17 15v10z'} fill={fill}/>
    <circle cy="3" r="13" fill={skin}/>
    <path d="M-13 3q-1-13 11-15q10-1 14 8q-10 5-12-1q-3 6-13 8" fill="#493c42"/>
  </g>
}

export function FantasticConcert() {
  return <VocabSvgCanvas bg="#283b4d">
    <g data-opinion-scene="concert">
      <path d="M52 29h200M73 29V18m158 11V18" stroke="#98adb9" strokeWidth="2"/>
      <path d="M70 38l45 92H65l-3-92z" fill="#c99b79" opacity=".42"/>
      <path d="M234 38l-42 92h49l2-92z" fill="#7ca6af" opacity=".44"/>
      <path d="M147 39l-25 91h61l-24-91z" fill="#e8cfa8" opacity=".34"/>
      <path d="M57 34h18v7H57zm88 0h16v7h-16zm84 0h18v7h-18z" fill="#e3c18d"/>
      <path d="M76 127h152v9H76z" fill="#866b67"/>
      <path d="M87 92h16v35H87zm114 0h16v35h-16z" fill="#172635" stroke="#71828c" strokeWidth="1.7"/>
      <circle cx="95" cy="103" r="4" fill="#566c7b"/><circle cx="209" cy="103" r="4" fill="#566c7b"/>
      <path d="M142 125l4-28h11l6 28m-32-26 7-12 12-3 16 5 8 10" stroke="#dfb37d" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="151" cy="72" r="10" fill="#d09a71" {...outline}/>
      <path d="M143 69q1-9 10-8q6 1 8 7q-8 3-13-1z" fill="#352b33"/>
      <path d="M142 95q-10-1-11 8q-1 8 8 11q13 1 17-8l18-14-4-4-19 12q-4-5-9-5Z" fill="#c28058" {...outline}/>
      <circle cx="141" cy="105" r="3" fill="#704f45"/>
      <path d="M186 65v11m0-11 7-1m-69 11v10m0-10 6-1" stroke="#efcf92" strokeWidth="2" strokeLinecap="round"/>
      <Audience x={109} y={152} fill="#6d938d" skin="#a97359" cheer/>
      <Audience x={204} y={151} fill="#a97874" skin="#d8a17a" cheer/>
      <Audience x={65} y={167} fill="#577686" skin="#c78e6d"/>
      <Audience x={154} y={161} fill="#65778f" skin="#ddb18e"/>
      <Audience x={249} y={166} fill="#617a78" skin="#a9765e"/>
    </g>
  </VocabSvgCanvas>
}

export function HorribleSmell() {
  return <VocabSvgCanvas bg="#f0eee8">
    <g data-opinion-scene="smell">
      <path d="M27 158h249" stroke="#d7d1c3" strokeWidth="2"/>
      <rect x="152" y="33" width="92" height="124" rx="7" fill="#b2c1bd" {...outline}/>
      <rect x="157" y="39" width="81" height="114" rx="4" fill="#e6eeeb" {...outline}/>
      <path d="M163 86h70M163 119h70" stroke="#859e98" strokeWidth="2" strokeLinecap="round"/>
      <path d="M196 59h19l-2 23h-14z" fill="#bb8e6d" {...outline}/>
      <rect x="193" y="57" width="24" height="5" rx="2" fill="#d9b295" {...outline}/>
      <path d="M178 103q11-5 28 2l12 11h-48z" fill="#bc926f" {...outline}/>
      <path d="M178 105q4-5 10-2 4 2 4 5l8 1 6 5h-34z" fill="#8b9c6e"/>
      <path d="M258 44v104l-18 9V34z" fill="#aebbb8" {...outline}/>
      <path d="M253 69v25" stroke="#687e7b" strokeWidth="3" strokeLinecap="round"/>
      <g stroke="#769176" strokeWidth="2" strokeLinecap="round">
        <path d="M169 105q-15-1-16-13-1-7-10-9"/>
        <path d="M175 98q-12-5-9-12 2-6-6-10"/>
        <path d="M164 112q-13 2-16-4-3-5-10-4"/>
      </g>
      <path d="M52 156l6-37q3-9 12-10l19 2q11 4 14 16l4 29z" fill="#a87469" {...outline}/>
      <g transform="rotate(-12 76 92)"><Head x={76} y={93} skin="#af7b60" hair="#40323a" face="grimace"/></g>
      <path d="M91 130l16-16-15-17q-2-3 1-5 3-2 5 1l16 14q5 6-1 13l-15 17" fill="#af7b60" {...outline}/>
      <path d="M108 84l5-5m0 13 6-2" stroke="#956c61" strokeWidth="2" strokeLinecap="round"/>
    </g>
  </VocabSvgCanvas>
}
