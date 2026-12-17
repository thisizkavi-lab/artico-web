import {useId} from 'react'
import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#374945', stone='#ded6c5', gold='#bd9362', jade='#597c71', sienna='#b57964'
const shared={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
const hair='#4b454d', skin='#bd886c',light='#dca789',shade='#a9705c'
const EYE='M123 82q15-13 29-7 7 2 13 6-12 9-24 9-10 0-18-8Z'
function Clasp({x,y}) {
 return <g transform={`translate(${x} ${y}) rotate(-30)`} {...shared}>
  <path d="M-16 0h26q7 0 7 6v4h-7V5h-26Q-25 5-25-1t8-6l31-1" fill="none" stroke="#4b5247" strokeWidth="2.7"/>
  <path d="M-21-2q-1 6 5 6H9" fill="none" stroke="#e5c89f" strokeWidth="1.1"/>
  <circle cx="-19" cy="-1" r="1.9" fill={ink} stroke="none"/>
 </g>
}
function SewnContext({kind}){
 const uid='accessory-lapel-'+useId().replace(/[^A-Za-z0-9]/g,'')
 return <VocabSvgCanvas bg="#efeadf">
   <defs><linearGradient id={uid} x2="1" y2="1"><stop stopColor="#607d73"/><stop offset="1" stopColor="#466157"/></linearGradient></defs>
   <ellipse data-accessory-art={kind} cx="132" cy="166" rx="93" ry="9" fill={stone}/>
   <g {...shared}>
    <path d="M51 60 105 27h44l51 32 32 99H27Z" fill={`url(#${uid})`}/>
    <path d="M105 27l-7 24 25 59 34-78-8-5Z" fill="#e1c5a1"/>
    <path d="M103 32 71 57l26 11-15 17 45 68 8-44ZM151 31l39 24-22 14 11 13-48 72-10-44Z" fill="#739480"/>
    <path d="M153 129h44l-3 20h-44" stroke="#425e50" fill="none"/>
    <path d="M35 147l17-51m151 2 17 43" stroke="#7a9987" fill="none"/>
   </g>
   {kind==='brooch'&&<>
    <g transform="translate(162 91) rotate(18)" {...shared}>
     <path d="M0 17V-18" fill="none" stroke={gold} strokeWidth="2.7"/>
     <path d="M0 7q-13-16-19-13 1 14 19 13Zm0-2q8-18 17-16 0 14-17 16Zm0-10q-9-14-3-24 10 7 3 24Z" fill={gold} stroke="#63523f" strokeWidth="1.5"/>
    </g>
    <path d="M182 83h43" stroke="#9c9076" strokeDasharray="3 3"/>
    <circle cx="253" cy="83" r="28" fill="#f8f2e6" stroke="#baad94" strokeWidth="2"/>
    <Clasp x={253} y={84}/>
   </>}
   {kind==='badge'&&<g transform="translate(157 102)" {...shared}>
    <rect x="-25" y="-16" width="51" height="30" rx="4" fill="#e8dcc0"/>
    <path d="M-23 4h47v8h-47Z" fill="#648376" stroke="none"/>
    <circle cx="-14" cy="-3" r="4" fill={sienna} stroke="none"/>
    <path d="M-5-7h21m-21 5h15" stroke="#637b6c" strokeWidth="1.45"/>
    <rect x="-25" y="-16" width="51" height="30" rx="4" fill="none"/>
   </g>}
   {kind==='pin'&&<>
    <g transform="translate(164 78)" {...shared}>
     <path d="M0 6v20m-3-4h6" fill="none" stroke={gold} strokeWidth="2.8"/>
     <path d="M-1-10 8-3 6 7 0 13-9 8-11-1Z" fill={sienna} stroke="#693e39" strokeWidth="1.3"/>
    </g>
    <path d="M177 88h51" stroke="#9c9076" strokeDasharray="3 3"/>
    <circle cx="253" cy="87" r="28" fill="#f8f2e6" stroke="#baad94" strokeWidth="2"/>
    <g transform="translate(253 88) rotate(-24)" {...shared}>
      <path d="M-15-9 -7-5v10l-8 5-8-6v-8Z" fill={sienna} stroke="#73544a" strokeWidth="1.5"/>
      <path d="M-7 0H9l3 1" fill="none" stroke="#6b685e" strokeWidth="2.8"/>
      <path d="M13-6q7-6 10-2l-2 8 2 7q-4 5-10-1l-3-6Z" fill="#c8a876" stroke="#786b52" strokeWidth="1.5"/>
      <path d="M13 0h7" fill="none" stroke="#786b52" strokeWidth="1.2"/>
    </g>
   </>}
 </VocabSvgCanvas>
}
function Face({kind}){
 const uid='accessory-face-'+useId().replace(/[^A-Za-z0-9]/g,'')
 const gradient=(s)=>uid+s
 return <VocabSvgCanvas bg="#efe8dc">
  <defs>
   <radialGradient id={gradient('rose')}><stop stopColor="#ac5d58" stopOpacity=".95"/><stop offset="1" stopColor="#bd7d71" stopOpacity="0"/></radialGradient>
   <linearGradient id={gradient('lid')} x1="0" x2="0" y1="1" y2="0"><stop stopColor="#9a6a68"/><stop offset="1" stopColor="#a87879" stopOpacity=".10"/></linearGradient>
   <linearGradient id={gradient('base')} x1="1" x2="0" y1="1" y2="0"><stop stopColor="#d19d79"/><stop offset="1" stopColor="#d19d79" stopOpacity="0"/></linearGradient>
   <clipPath id={gradient('eye')}><path d={EYE}/></clipPath>
  </defs>
  <ellipse data-accessory-art={kind} cx="148" cy="175" rx="83" ry="8" fill="#dacfbc"/>
  <g {...shared}>
   <path d="M73 121Q62 43 95 20q38-21 74-3 38 21 32 97l-21 40H76Z" fill={hair}/>
   <path d="M111 126l48 4 3 29 30 12h-106l23-15Z" fill={shade}/>
   <path d="M103 145q10 12 31 15 28 0 48-28 9-15 9-39l-3-39q-24 3-57-24-25 32-43 35l1 35q0 34 14 45Z" fill={skin}/>
   <path d="M91 89q-13-10-14 6 1 15 13 14" fill={light}/>
   <path d="M177 87q1 19-1 23l-11 4m-12 16q9 6 23-2m-18 6q7 3 13-2" fill="none" stroke="#75564f" strokeWidth="2"/>
   <path d="M119 66q12-11 31-5l11 5" fill="none" stroke={hair} strokeWidth="3.5"/>
   {kind==='eyeshadow'&&<path d="M121 81q10-19 22-20 16-1 24 18-12-9-24-8-11-2-22 10Z" fill={`url(#${gradient('lid')})`} stroke="none"/>}
   <path d={EYE} fill="#f5e9d0" stroke="#634d4a" strokeWidth="1.7"/>
   <g clipPath={`url(#${gradient('eye')})`}>
    <circle cx="148" cy="82" r="7.1" fill="#6d7262" stroke="none"/><circle cx="149" cy="82" r="3.8" fill={hair} stroke="none"/>
    <circle cx="150" cy="79.4" r="1.5" fill="#fff6df" stroke="none"/>
   </g>
   {kind==='blush'&&<ellipse cx="119" cy="109" rx="26" ry="13" transform="rotate(17 119 109)" fill={`url(#${gradient('rose')})`} stroke="none"/>}
   {kind==='foundation'&&<path d="M114 100q16-8 46 7l9 13q-16 18-38 18-23-4-29-17-2-16 12-21Z" fill={`url(#${gradient('base')})`} stroke="none"/>}
   {kind==='eyeliner'&&<path d="M119 78l5 2q14-12 28-7 8 1 13 8-12-6-23-5-10 0-18 6Z" fill={hair} stroke="none"/>}
   {kind==='mascara'&&<path d="M121 81 116 72m10 5-4-9m10 5-2-9m8 7v-9m6 9 2-8" fill="none" stroke={hair} strokeWidth="2.4"/>}
  </g>
  <HandTool kind={kind}/><Product kind={kind}/>
 </VocabSvgCanvas>
}
function HandTool({kind}){
 // Left-hand tools terminate exactly at the intended application region. The
 // other items stay flat on the vanity, not confused for active tools.
 const handles={
  eyeliner:{start:[37,43],end:[123,78],width:8,tone:'#4b4d55',tip:6},
  eyeshadow:{start:[35,43],end:[129,70],width:11,tone:'#7c6762',tip:9},
  mascara:{start:[31,51],end:[117,71],width:8,tone:'#484950',tip:18},
  blush:{start:[31,137],end:[106,109],width:12,tone:'#9d775e',tip:16},
  foundation:{start:[33,140],end:[108,119],width:13,tone:'#a8876b',tip:13},
 }
 const {start,end,width,tone,tip}=handles[kind]
 const dx=end[0]-start[0],dy=end[1]-start[1],len=Math.hypot(dx,dy)
 const ux=dx/len,uy=dy/len
 const g=[start[0]+13*ux,start[1]+13*uy]
 const base=[end[0]-tip*ux,end[1]-tip*uy]
 return <g {...shared}>
  <path d={`M-3 ${start[1]+36}L${g[0]-10} ${g[1]-9}q8-9 17-1l10 11q7 11-10 13L0 ${start[1]+62}Z`} fill={skin}/>
  <path d={`M${start}L${base}`} stroke={ink} strokeWidth={width+1.6}/>
  <path d={`M${start}L${base}`} stroke={tone} strokeWidth={width-2}/>
  {kind==='mascara'
   ? <g transform={`translate(${end}) rotate(${Math.atan2(uy,ux)*180/Math.PI})`} stroke={hair}>
      <path d="M-20 0H0" strokeWidth="2"/>
      {[-15,-12,-9,-6,-3].map(x=><path key={x} d={`M${x} -4v8`} strokeWidth="1.4"/>)}
    </g>
   : <path d={`M${base[0]-uy*width*.38} ${base[1]+ux*width*.38}Q${end[0]-uy*width*.39} ${end[1]+ux*width*.39} ${end}Q${end[0]+uy*width*.45} ${end[1]-ux*width*.45} ${base[0]+uy*width*.38} ${base[1]-ux*width*.38}Z`} fill={kind==='eyeliner'?hair:kind==='blush'?sienna:'#a77d79'} strokeWidth="1.2"/>}
  <path d={`M${g[0]-8} ${g[1]+8}q4-7 11-5l6 2`} stroke={shade} fill="none" strokeWidth="2"/>
 </g>
}
function Product({kind}) {
 return <g transform="translate(246 113)" {...shared}>
  <ellipse cx="0" cy="48" rx="30" ry="5" fill="#d2c4ad" stroke="none"/>
  {kind==='eyeliner'&&<>
   <path d="M-8 43l-4-4V-16l8-11 7 11v59Z" fill="#544d57"/>
   <path d="M-12-16h15L-4-27Z" fill="#a77766"/><path d="M-7-23l3-4 3 5" fill={hair} stroke="none"/>
   <rect x="11" y="14" width="9" height="29" rx="2.5" fill="#a38367"/>
  </>}
  {kind==='mascara'&&<>
   <rect x="-19" y="0" width="16" height="45" rx="6" fill="#6b6668"/>
   <rect x="-15" y="-5" width="8" height="8" rx="2" fill="#6b6668"/>
   <rect x="7" y="17" width="13" height="25" rx="4" fill="#b99577"/>
   <path d="M13 16V-14m-3-7h6m-6 3h6m-6 3h6m-6 3h6m-6 3h6" fill="none" stroke={hair} strokeWidth="1.7"/>
  </>}
  {kind==='foundation'&&<>
   <rect x="-12" y="-2" width="24" height="44" rx="5" fill="#b98769"/>
   <path d="M-7-4v-12H7v5h9v3H4v6Z" fill="#6c6c63"/>
   <path d="M-6 17h12m-12 5h12" stroke="#ead4b3" strokeWidth="1.3"/>
   <circle cx="-23" cy="45" r="3.7" fill="#b98264" stroke="none"/>
   <circle cx="-12" cy="48" r="3.7" fill="#895c46" stroke="none"/>
   <circle cx="2" cy="48" r="3.7" fill="#e4b693" stroke="none"/>
  </>}
  {['blush','eyeshadow'].includes(kind)&&<>
    <rect x="-25" y="5" width="49" height="37" rx="7" fill="#626d65"/>
    <rect x="-21" y="9" width="40" height="26" rx="4" fill="#ebe1cd"/>
    {kind==='blush'
     ?<ellipse cx="-1" cy="22" rx="14" ry="9" fill="#bd8175" stroke="#a06b68"/>
     :[[-15,'#c4a07c'],[-1,'#9a777a'],[13,'#7a6d75']].map(([x,c])=><circle key={x} cx={x} cy="22" r="5" fill={c} stroke="none"/>)}
  </>}
 </g>
}
export default function Accessories16Context({kind}){
 if(['badge','brooch','pin'].includes(kind))return <SewnContext kind={kind}/>
 return <Face kind={kind}/>
}
