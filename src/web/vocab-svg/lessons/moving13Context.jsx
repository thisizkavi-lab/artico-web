import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'
const background='#f2efe4', floor='#cdb398', frame='#455657', soft='#677b70'
const green='#7d9a8e', bright='#d8d8bf', blue='#adbdba', paper='#faf4df', brown='#b98b70', hair='#5a4b54', skin='#d3a084'
const line={stroke:frame,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
const thin={stroke:soft,strokeWidth:1.25,strokeLinecap:'round',strokeLinejoin:'round'}
function Mat({type,children}){return <VocabSvgCanvas bg={background}><g data-moving-context={type}>{children}</g></VocabSvgCanvas>}
function Person({x,y,coat=green,flip=false,reach,seat=false}){
 return <g transform={`translate(${x} ${y}) scale(${flip?-1:1} 1)`} {...line}>
  <path d={seat?'M-15 58l18 9 14 16m-18-22 24 2-4 17':'M-5 40l-13 32v22m24-52 12 29v22'} fill="none" stroke="#66616b" strokeWidth="9"/>
  <path d={seat?'M10 79q8-4 14 2l3 4H8Z':'M-24 91q8-5 15 1l4 5h-20Zm35 0q10-3 17 2l2 4H11Z'} fill={brown} strokeWidth="1.3"/>
  <path d="M-16 48q-5-25 2-40 10-15 26-7 15 11 12 42-20 10-40 5Z" fill={coat}/>
  <ellipse cx="1" cy="-11" rx="14" ry="17" fill={skin}/>
  <path d="M-12-14q-7-12 4-16 15-6 23 7-8-2-14-4-5 10-13 13Z" fill={hair}/>
  <path d="M6-11h2m2 6-3 1" fill="none" strokeWidth="1.2"/>
  {reach&&<><path d={`M14 12q13 13 ${reach[0]} ${reach[1]}`} fill="none" stroke={coat} strokeWidth="8"/><ellipse cx={reach[0]} cy={reach[1]} rx="5" ry="3.7" fill={skin} strokeWidth="1.3"/></>}
 </g>
}
function Window({x=91,y=44,w=58,h=56}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <rect width={w} height={h} rx="2" fill={blue}/><path d={`M${w/2} 0v${h}M0 ${h/2}h${w}`} {...thin}/>
  <path d={`M3 ${h-3}l${w-6} -${Math.floor(h*.58)}`} stroke="#e6e5cb" strokeWidth="1.2"/>
 </g>
}
function FrontRoom({furnished}){
 return <Mat type={furnished?'furnished':'unfurnished'}>
  <path d="M24 34h256v107H24Z" fill="#e1d9bf" {...thin}/>
  <path d="M24 141h256l24 51H0Z" fill={floor}/>
  <path d="M24 139h256v6H24Z" fill="#e8dfc8" {...thin}/>
  <path d="M38 161h228m-240 16h253m-178-32-19 47m100-47 20 47" {...thin} opacity=".52"/>
  <Window x={88} y={46} w={50} h={52}/>
  <path d="M210 36v21l-10 13h23l-10-13V36" fill="#ad906f" {...thin}/>
  {furnished&&<>
    <path d="M88 154h103l24 22H74Z" fill="#ad8e7d" {...thin}/>
    <path d="M158 126v-24q0-12 10-12h56q14 0 14 13v24Z" fill={green} {...line}/>
    <path d="M152 117q0-8 8-8l9 2v8h55v-9l9-1q10 0 10 8v21h-91Z" fill="#8eab9d" {...line}/>
    <path d="M162 137v7m73-7v7" {...line}/>
    <rect x="104" y="126" width="34" height="7" rx="3" fill={brown} {...line}/>
    <path d="M109 133l-2 18m26-18 3 17" {...line}/>
    <path d="M60 136V90m-14-3 4-14h20l5 14Z" fill="#cfad7e" {...line}/>
  </>}
 </Mat>
}
function Card({x,y,angle=0,marked=false}){
 return <g transform={`translate(${x} ${y}) rotate(${angle})`} {...line}>
  <rect width="66" height="80" rx="4" fill={paper}/>
  <path d="M11 17H48m-37 11h44M11 36h44M11 44h32m-32 12h44" {...thin} fill="none"/>
  {marked&&<path d="M12 66q7-11 11-3t12 1q10-6 17 2" stroke={green} fill="none" strokeWidth="2"/>}
 </g>
}
function Key({x,y}){
 return <path d={`M${x} ${y}a5 5 0 1 1 9 3l9 11-3 3-4-4-3 2-3-4 2-2-4-4a5 5 0 0 1-3-5z`} fill="#c2a77a" {...line}/>
}
function Rooms({type}){
 const show=type==='view a house'
 const guest=type==='roomer'||type==='lodger'
 return <Mat type={type}>
  <path d="M26 44h251v105H26Z" fill="#ded6be" {...line}/>
  <path d="M26 149h250l28 43H0Z" fill={floor}/>
  <Window x={45} y={60} w={40} h={35}/>
  {show? <>
   <path d="M129 145v-74h51v74Z" fill="#a7b5a8" {...line}/>
   <path d="M129 71l-18 11v63h18Z" fill={brown} {...line}/>
   <Person x={93} y={62} reach={[19,38]} coat={green}/>
   <Person x={213} y={62} coat="#9b8e81" flip reach={[29,31]}/>
   <path d="M176 140h41m-41-9h16" {...thin}/>
  </>:guest? <>
   <path d="M150 44v105" stroke="#a49378" strokeWidth="3"/>
   <path d="M187 129v-36h42v36Z" fill={brown} {...line}/><path d="M198 104h49q9 0 10 11v16h-60Z" fill={blue} {...line}/>
   <Person x={121} y={61} reach={[23,40]} coat={green}/>
   <Person x={168} y={61} flip reach={[22,38]} coat={brown}/>
   <rect x="172" y="129" width="24" height="21" rx="3" fill={green} {...line}/><path d="M178 129v-5h12v5" {...thin} fill="none"/>
   <circle cx="145" cy="98" r="5.1" fill="#d7c08a" {...thin}/>
  </>: <>
   <path d="M175 145v-69h50v69Z" fill="#86a197" {...line}/>
   <path d="M185 145V80h36v65Z" fill="#adbeac" {...thin}/>
   <circle cx="213" cy="117" r="2" fill="#947759"/>
   <Person x={105} y={61} reach={[43,40]} coat={type==='landlord'?green:brown}/>
   <Person x={180} y={61} flip reach={[29,42]} coat={type==='landlord'?brown:green}/>
   {type==='landlord'? <><Key x={150} y={95}/><path d="M94 121l13-5 11 15-14 4Z" fill={paper} {...line}/></>
    : <><Key x={149} y={98}/><rect x="208" y="130" width="30" height="20" rx="2" fill={brown} {...line}/><path d="M212 132h22m-14-4v22" {...thin}/></>}
  </>}
 </Mat>
}
function RentalPaper({type}){
 const notice=type==='give notice',reference=type==='reference (landlord)',tenancy=type==='tenancy agreement'
 return <Mat type={type}>
   <path d="M0 133h304v59H0Z" fill={floor}/><path d="M0 133h304" {...thin} opacity=".54"/>
   {notice&& <>
    <Card x={64} y={57} angle={-9} marked/>
    <path d="M104 115l40-21 24 41-46 23Z" fill={blue} {...line}/>
    <path d="m105 115 31 5 8-25" {...thin} fill="none"/>
    <rect x="176" y="41" width="69" height="66" rx="4" fill={paper} {...line}/>
    <rect x="176" y="42" width="69" height="12" rx="4" fill={green}/>
    <path d="M187 67h44m-44 11h44m-44 11h44m-31-21v25m13-25v25" {...thin} fill="none"/>
    <circle cx="218" cy="88" r="7" fill="none" stroke={brown} strokeWidth="2.5"/>
    <path d="M166 119q16-23 40-26m-10-2 10 2-5 8" fill="none" stroke={soft} strokeWidth="2.4" strokeLinecap="round"/>
   </>}
   {reference&& <>
    <Person x={59} y={56} reach={[30,43]} coat={green}/>
    <Person x={233} y={56} reach={[31,43]} flip coat={brown}/>
    <Card x={115} y={51} angle={-7} marked/>
    <path d="m54 75 28-13 24 13v17H54Z" fill={blue} {...thin}/><path d="M82 73v18" {...thin}/>
    <path d="M103 101h11m62 0h22" stroke={soft} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 3"/>
   </>}
   {tenancy&& <>
    <Person x={82} y={52} reach={[40,58]} coat={green}/>
    <Person x={217} y={52} reach={[37,58]} flip coat={brown}/>
    <Card x={119} y={69} marked/>
    <path d="M130 134q4-3 6 0 3 2 8-2m7 4q4-7 12-3l7 2" stroke={brown} fill="none" strokeWidth="1.5"/>
    <path d="M126 123l7 5m39-6-6 5" {...thin}/>
   </>}
   {!notice&&!reference&&!tenancy&& <>
    <Card x={169} y={51} angle={7} marked/>
    <path d="M59 105 134 96l14 40-75 12Z" fill={blue} {...line}/>
    <path d="m60 104 44 16 31-23" fill="none" {...thin}/>
    <circle cx="102" cy="85" r="10" fill="#d9bf86" {...line}/>
    <circle cx="119" cy="77" r="9" fill="#d0b781" {...line}/>
    <path d="M103 81v9m16-16v6" {...thin}/>
    <Key x={147} y={133}/>
   </>}
 </Mat>
}
export function MovingContext({type}){
 return ['furnished','unfurnished'].includes(type)?<FrontRoom furnished={type==='furnished'}/>
  :['landlord','tenant','lodger','roomer','view a house'].includes(type)?<Rooms type={type}/>
  :<RentalPaper type={type}/>
}
