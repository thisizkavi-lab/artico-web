import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#3d4c47', skin='#bb8d71', blue='#698185', green='#668477'
const stroke={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
function Figure({x,y,height,width=1,main=false,color=blue}){
 const ty=height/114,tx=width*(.92+.08*ty)
 return <g transform={`translate(${x} ${y})`} {...stroke}>
  <g transform={`scale(${tx} ${ty})`}>
   <path d="M-11-52h22l4 48H4L0-35-4-4h-12Z" fill={main?'#5e7079':'#9d9a88'}/>
   <path d="M-16-8h11l3 7h-17Zm21 0h10l4 7H2Z" fill="#54605c" strokeWidth="1.5"/>
   <path d="M-9-91h18l11 17-5 20H-15l-5-20Z" fill={main?color:'#b3b5a3'}/>
   <path d="M-16-78l-6 24m38-24 6 24" stroke={main?skin:'#b4a488'} strokeWidth="6.4" fill="none"/>
  </g>
  <g transform={`translate(0 ${11-height})`}>
   <circle cx="0" cy="0" r="10" fill={main?skin:'#b1a38a'}/>
   <path d="M-10 0q1-11 10-11 8 1 10 9-7 1-12-4-3 4-8 6Z" fill={main?'#55494c':'#7d796c'}/>
  </g>
 </g>
}
function Measure({type}){
 return <VocabSvgCanvas bg="#ede6d8">
   <path d="M21 154h259" stroke="#a69a81" strokeWidth="2"/>
   {type==='slim'?<>
    <Figure x={111} y={154} height={119} width={1.29}/>
    <Figure x={195} y={154} height={119} width={.88} main color={green}/>
    <path d="M165 163h62" stroke={green} strokeWidth="2.5" strokeLinecap="round"/>
   </>:<>
    <path d="M262 35v119m0-17h-8m8-20h-8m8-20h-8m8-20h-8m8-20h-8" fill="none" stroke="#a39887" strokeWidth="1.35"/>
    <path d="M22 63h240" fill="none" stroke="#789488" strokeWidth="1.2" strokeDasharray="3 3"/>
    <Figure x={50} y={154} height={74}/>
    <Figure x={96} y={154} height={84}/>
    <Figure x={141} y={154} height={91} main color={green}/>
    <Figure x={189} y={154} height={104}/>
    <Figure x={236} y={154} height={113}/>
    <path d="M124 162h34" stroke={green} strokeWidth="2.5" strokeLinecap="round"/>
   </>}
 </VocabSvgCanvas>
}
function Face({age,pale}){
 const old=age==='old'
 const mid=age==='middle-aged'
 const color=pale?'#e2c9b5':'#bd8f74'
 return <VocabSvgCanvas bg="#ede6d8">
   <ellipse cx="151" cy="170" rx="81" ry="8" fill="#d7cbb4"/>
   <g {...stroke}>
    <path d="M82 165q2-26 41-39h55q38 10 44 39Z" fill={green}/>
    <path d="M138 110v23q11 15 27 0v-23Z" fill={color}/>
    <ellipse cx="116" cy="88" rx="8" ry="11" fill={color}/>
    <ellipse cx="185" cy="88" rx="8" ry="11" fill={color}/>
    <path d="M117 74q0-43 34-43 36 0 37 43l-4 27q-12 26-32 25-21 0-33-23Z" fill={color}/>
    <path d="M118 79q-11-18 0-36 12-19 35-17 26 4 34 24 5 15-2 29l-4-19q-24 10-43-11-12 20-15 30Z" fill={old?'#a3a098':mid?'#706664':'#65545a'}/>
    {mid&&<path d="M120 68l-3-11m5 3-2-10m60-2 3 12m0-5 1 8" stroke="#c1b5a7" strokeWidth="2.7" fill="none"/>}
    {old&&<path d="M122 58q7-18 24-18m-19 10q6-8 16-10m15 1q12 8 21 15" stroke="#d5cdbd" strokeWidth="2.7" fill="none"/>}
    <path d="M129 75q7-4 13-1m19 0q7-4 13 0m-36 8h-2m33 0h-2m-15 1-3 13 5 1m-10 10q9 5 16-2" fill="none" strokeWidth="1.5"/>
    {old&&<path d="M141 63q6-2 14-1m-16 5h16m-29 17-5 2m5 1-4 3m53-7 5 1m-5 2 4 3m-18 19q2-6 3-6m-25 8q-2-6-4-7" fill="none" stroke="#876957" strokeWidth="1.25"/>}
    {mid&&<path d="M126 86l-4 3m51-2 6 2m-18 18 3-5" stroke="#946d57" fill="none" strokeWidth="1.1"/>}
   </g>
   {pale&&<g fill="none" strokeWidth="1.5" strokeLinecap="round">
    <path d="M175 108h41" stroke="#938674" strokeDasharray="3 3"/>
    <circle cx="240" cy="109" r="21" stroke="#a09280" fill="#f5eddf"/>
    <circle cx="240" cy="109" r="14" stroke="#a2937f" fill={color}/>
   </g>}
 </VocabSvgCanvas>
}
export default function Appearance17Context({kind}){
 return ['average height','medium height','slim'].includes(kind)
  ? <Measure type={kind}/>
  : <Face age={kind} pale={kind==='pale skin'}/>
}
