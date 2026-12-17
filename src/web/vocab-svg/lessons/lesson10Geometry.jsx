import React, { useId } from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'

const paper='#f5f2ea', backdrop='#ede8dc', ink='#34454d', haze='#a6b2ab'
const steel='#a7b7b6', edge='#536969', teal='#517c77', brass='#b67d56', pale='#ded0b7'
const nose='#b78365', skin='#d4a081', hair='#51433f', water='#5e8fa1', light='#fffdf1'
const line={stroke:ink,strokeWidth:2.3,strokeLinecap:'round',strokeLinejoin:'round'}
const thin={stroke:edge,strokeWidth:1.45,strokeLinecap:'round',strokeLinejoin:'round'}
const no={fill:'none'}
function Board({kind,children,ground=true}) {
  return <VocabSvgCanvas bg={paper}><g data-kitchen-geometry={kind}>
    {ground && <><path d="M0 148H304v44H0Z" fill={backdrop}/><path d="M0 148h304" stroke="#e2dacb" strokeWidth="1.4"/></>}
    {children}
  </g></VocabSvgCanvas>
}
function Shadow({x=152,y=150,rx=84}) {return <ellipse cx={x} cy={y} rx={rx} ry="5" fill="#6e6a56" opacity=".16"/>}

export function KitchenStrainer({kind}) {
  const mask=useId(), mesh=kind==='sieve'
  const bowl=mesh ? 'M67 76H212Q193 126 140 129 88 125 67 76Z':'M67 76H212Q201 139 140 140 76 139 67 76Z'
  return <Board kind={kind}>
    <Shadow x={141}/>
    <path d={mesh?'M209 80l49-19q7-2 9 3l1 3q1 6-6 8l-46 16Z':'M72 79C26 62 30 102 77 94m131-15c46-17 42 23-5 15'} fill={mesh?brass:'none'} stroke={ink} strokeWidth={mesh?2.3:4.8} strokeLinecap="round"/>
    <path d={bowl} fill={mesh?'#e2dbca':teal} {...line}/>
    {mesh
      ? <><defs><clipPath id={mask}><path d={bowl}/></clipPath></defs>
          <g clipPath={`url(#${mask})`} stroke="#60716e" opacity=".78" strokeWidth="1">
            {Array.from({length:19},(_,i)=><path key={i} d={`M${54+i*9} 74l53 62m-45-62-53 62`}/>)}
          </g>
          <path d="M125 149q17-9 37 0h13q-23 5-51 1z" fill="#cfbd9d"/>
          {[[-12,0],[6,2],[17,7],[-2,13]].map(([x,y])=><circle key={x} cx={141+x} cy={132+y} r="1.25" fill="#a48e66"/>)}</>
      : <><path d="M129 137v6h21v-6" {...line} fill={steel}/><g fill={paper}>
          {[[86,89],[108,89],[130,89],[151,89],[173,89],[194,89],[97,103],[119,103],[141,103],[162,103],[183,103],[108,116],[129,116],[152,116],[173,116],[125,126],[148,126]].map(([x,y])=><circle key={x+'-'+y} cx={x} cy={y} r="2.55"/>)}</g>
        <path d="M115 140q-5 7 0 8 4-1 0-8m45 2q-4 6 0 7 4 0 0-7" fill={water}/></>}
    <ellipse cx="140" cy="76" rx="73" ry="16" fill={mesh?'#c7c4b2':'#b8cbc2'} {...line}/>
    {mesh?<><ellipse cx="140" cy="76" rx="66" ry="10" fill="#e6e0cf" stroke={edge} strokeWidth="1.2" strokeDasharray="1.1 1.8"/><path d="M104 78q37-10 74 0-37 7-74 0Z" fill="#d1c1a6"/></>
      :<><path d="m112 75 7-8m17 13 7-11m-2 9 9-8m-2 11 12-5m9 2 6-8" stroke="#668260" strokeLinecap="round" strokeWidth="6"/><path d="M99 81q39 8 82-1" stroke="#59766e" strokeWidth="1.2" fill="none"/></>}
  </Board>
}

export function KitchenTurner({ kind }) {
  const fish=kind==='fish slice'
  return <Board kind={kind}>
    <Shadow x={119} rx={61}/>
    <g transform="rotate(-24 169 111)">
      <path d="M156 103h52v11h-52Z" fill={steel} {...line}/>
      <path d="M195 100h72q10 0 10 8.5t-10 8.5h-72Z" fill={brass} {...line}/>
      <circle cx="267" cy="108.5" r="2.8" fill={paper} stroke={ink} strokeWidth="1.25"/>
      <path d={fish?'M145 92H85l-17 7v23l17 7h60l17-13v-12Z':'M151 95H85q-12 0-12 10v11q0 11 12 11h64q11-1 12-12v-9q-1-9-10-11Z'}
        fill={fish?steel:teal} {...line}/>
      {fish?[84,102,120,138].map(x=><rect key={x} x={x} y="99" width="5.5" height="23" rx="2.7" fill={paper} stroke={edge} strokeWidth="1.15"/>)
        :<path d="M86 102h51" stroke="#b1c2aa" strokeWidth="2" strokeLinecap="round"/>}
    </g>
    {fish ? <><path d="M74 118q21-21 48-18 14 2 30 13l5 4q-23 13-55 15-16 0-28-14Z" fill="#ca8b65" {...line}/><path d="M96 111l3 10m11-13 3 10m10-11 3 9" {...thin} stroke="#f1c3a4"/><path d="M75 119q24 14 70 1" {...thin} stroke="#915c49" fill="none"/></>
      : <><path d="M50 137q36-17 77-4 12 4 30 1-7 11-59 14-30 1-48-11Z" fill="#dbb68f" stroke="#a48468" strokeWidth="1.4"/><path d="M70 138q33-7 79-2" fill="none" stroke="#f3dcb7" strokeWidth="1.5"/></>}
  </Board>
}

export function KitchenBlade({kind}) {
  const chef=kind==='kitchen knife'
  return <Board kind={kind}>
    <Shadow y={143} rx={108}/>
    <path d={chef ? 'M43 124q32-33 63-43l79-27 14 34-49 26q-54 11-107 10Z'
      : 'M80 121q-12 0-8-9 12-17 30-23l83-35 12 25-80 33q-26 11-37 9Z'}
      fill={steel} {...line}/>
    <path d={chef?'M59 122q37-19 72-31l65-23':'M79 119q17-2 28-8l86-36'} stroke={light} fill="none" strokeWidth="2.2"/>
    {!chef && <path d="m95 116 3-2m3 0 3-2m3 0 3-2m3 0 3-2m3 0 3-2m3 0 3-2m3 0 3-2m3 0 3-2" stroke={edge} strokeWidth="1.35" strokeLinecap="round"/>}
    <path d="m179 55 75-27q9-3 13 6l2 6q2 8-6 11l-72 27-7-2Z" fill={chef?brass:steel} {...line}/>
    {chef? <g fill={light}><circle cx="205" cy="58" r="2.3"/><circle cx="224" cy="51" r="2.3"/><circle cx="244" cy="44" r="2.3"/></g>
      :<path d="m196 64 57-21" stroke="#edf2e8" strokeWidth="1.8" strokeLinecap="round"/>}
    {chef?<path d="M190 55l9 19" stroke={light} strokeWidth="1.75"/>:
      <path d="M58 135q-14-20-15-45m11 49q-16-19-17-43" stroke={haze} strokeWidth="1.5" fill="none"/>}
  </Board>
}

function Tooth({x}) {
  return <g transform={`translate(${x} 82)`}>
    <path d="M0 24q1-21 14-24 9-3 15 4 8-6 16-2 11 5 10 22-1 18-8 33-3 6-8 3-3-2-5-12-1-8-6-8-4 0-6 8-2 11-6 13-5 1-8-7Q1 37 0 24Z" {...line} fill={light}/>
    <path d="M11 14q10-5 17 0 7-4 15-2" {...thin} fill="none" opacity=".46"/>
  </g>
}
export function KitchenFloss() {
  return <Board kind="dental floss"><Shadow x={92} rx={29}/>
    <path d="M64 67 58 48q22-13 51-4l7 19Z" fill="#a4bdb2" {...line}/>
    <rect x="61" y="66" width="57" height="77" rx="14" fill={teal} {...line}/>
    <circle cx="89" cy="100" r="14" fill={light} {...thin}/>
    <circle cx="89" cy="100" r="6.5" fill="#adc7bc" {...thin}/>
    <rect x="106" y="62" width="7" height="6" rx="1.5" fill={steel} {...thin}/>
    <path d="M148 112q20-17 41-8l31 8 28-10q13-3 27 8l-3 20H149Z" fill="#c18e83" opacity=".56"/>
    <Tooth x={151}/><Tooth x={209}/>
    <path d="M110 65q36-29 65-9 21 12 27 31 4 13 5 22l3-5q17-26 45-36" fill="none" stroke={water} strokeWidth="2.4" strokeLinecap="round"/>
  </Board>
}

function Brush({x=0,y=0}) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M47 127h47q15 0 24-3l110-25c12-3 17 11 5 14l-109 25q-16 3-30 3H47q-9 0-9-7t9-7Z" fill={teal} {...line}/>
    <path d="M154 130l70-16" stroke="#c0d0c0" strokeWidth="2" strokeLinecap="round"/>
    {[48,56,64,72,80,88,96].map((x,i)=><rect key={x} x={x} y={112-(i===0||i===6?0:2)} width="5.5" height={16+(i===0||i===6?0:2)} rx="2.3" fill={i%2?steel:light} stroke={edge} strokeWidth="1.3"/>)}
  </g>
}
export function KitchenBrush({paste=false}) {
  return <Board kind={paste?'toothpaste':'toothbrush'}>
    <Shadow x={125} y={152} rx={90}/>
    <Brush/>
    {paste && <>
      <path d="M75 91 97 39l89 21-13 38-85-8Z" fill={light} {...line}/>
      <path d="m100 47 78 20-5 14-80-8Z" fill="#a7c1b3"/>
      <path d="M178 62l12 2-10 33-12-2Z" fill={steel} {...thin}/>
      <path d="m77 82-10 12 11 5 9-11Z" fill={steel} {...line}/>
      <path d="M55 108q8-10 18-9l6 1q11 4 11 10H53Z" fill={light} {...thin}/>
      <path d="M61 107q10-6 19-3" stroke={teal} strokeWidth="2" fill="none"/>
      <rect x="191" y="124" width="16" height="13" rx="3" fill={light} {...thin}/>
    </>}
  </Board>
}

function Head({foam}) {
  return <g>
    <path d="M159 106q-11-13-10-30 1-22 22-37t45-5q20 9 22 25l-4 17 9 13-10 6-1 11q-7 12-22 10l-3 25h-43l7-30Z" fill={skin} {...line}/>
    <path d="M148 81q-7-25 15-43t47-10q21 3 28 23-13-5-26 3l-6 10q-6 11-13 10l-11 1-2 20q-4 12-12 15-14-10-20-29Z" fill={hair} {...line}/>
    <path d="M187 79q-8 2-4 12 4 6 10-1m27-9 4-1" stroke={ink} strokeWidth="1.6" strokeLinecap="round" fill="none"/>
    {foam ? <>
      <path d="M151 56q-10-7-6-15 2-7 11-6-1-12 12-14 9-2 16 4 10-9 19-2 9 5 8 11 8 0 10 8 1 10-9 14-8 4-15-1-9 8-19 4-10 7-17 0-7 1-10-3Z" fill={light} stroke={water} strokeWidth="1.4"/>
      <circle cx="139" cy="28" r="4" fill="none" stroke={water} strokeWidth="1.35"/><circle cx="218" cy="19" r="3.5" stroke={water} fill="none" strokeWidth="1.25"/></>:
      <><path d="M166 53q10-12 29-15m-35 29q7-12 19-17m-17 38q1-15 7-24" stroke="#c3a38b" strokeWidth="1.8" fill="none" strokeLinecap="round"/><g transform="rotate(-56 159 82)" stroke="#273839" strokeWidth="1.35" strokeLinecap="round"><path d="M141 77h31v5h-31Z" fill="#9db4a9"/><path d="M145 82v7m5-7v7m5-7v7m5-7v7m5-7v7m5-7v7" stroke="#bbc9bb"/></g></>}
  </g>
}
export function KitchenHair({foam}) {
  return <Board kind={foam?'shampoo':'conditioner'}><Shadow x={88} y={151} rx={30}/><Head foam={foam}/>
    <path d={foam?'M65 79Q66 66 77 63h21q11 3 12 16v62H65Z':'M65 70h46l-5 58H71Z'} fill={foam?teal:'#a2a897'} {...line}/>
    {foam?<><path d="M78 63v-9h19v9m-10-9v-8h20" fill="none" {...line}/><circle cx="89" cy="104" r="11" fill={light}/><circle cx="86" cy="105" r="3" fill="none" stroke={water} strokeWidth="1.2"/><circle cx="94" cy="101" r="2" fill="none" stroke={water} strokeWidth="1.2"/></>:
      <><rect x="73" y="129" width="32" height="11" rx="2.5" fill={hair} {...line}/><path d="M84 104q16-8 15-17-15 4-15 17Z" fill={light} stroke={edge} strokeWidth="1.2"/></>}
  </Board>
}
