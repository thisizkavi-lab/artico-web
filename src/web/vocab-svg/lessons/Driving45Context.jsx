import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#475b54',cream='#f4ecda',wall='#e5e4d0',teal='#7c9996',rust='#ae765d',tan='#c4a785',sage='#a1b49b',floor='#d5dbc5'
const line={stroke:ink,strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'}
export const driving45Terms=Object.freeze(['hood (car)','trunk (car)','check the oil','check the tires','oil change','service the car','parking ticket'])
function Type({x=152,y,t,size=13,align='middle'}){
 return <text x={x} y={y} fill={ink} textAnchor={align} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight="660">{t}</text>
}
function Wheel({x,y,r=16}){
 return <g {...line}><circle cx={x} cy={y} r={r} fill={ink}/><circle cx={x} cy={y} r={r*.51} fill={cream}/><circle cx={x} cy={y} r={r*.18} fill={teal}/></g>
}
function Sedan({part}){
 return <g data-driving45-panel={part} {...line}>
  <path d="M44 111q3-16 20-20l29-8 29-37h65l37 43 28 8 12 19v18H44Z" fill={teal}/>
  <path d="M103 82l25-31h54l29 31Z" fill={cream}/><path d="M159 51v31m-82 20h32m91 0h20" fill="none"/>
  <path d="M248 107h13v7h-13Z" fill={cream}/><path d="M44 108h11v8H44Z" fill={rust}/>
  <Wheel x={78} y={132}/><Wheel x={232} y={132}/>
  {part==='front'?<><path d="M222 88l25-45 9 3-14 47Z" fill={tan}/><path d="M219 95h21v17h-21Z" fill={sage}/><path d="M222 102h15m-15 6h13" fill="none"/></>:
  <><path d="M54 92 46 51l8-2 22 40Z" fill={tan}/><path d="M59 98h21v20H59Z" fill={sage}/><path d="M63 97v-6h12v6" fill="none"/></>}
  <Type y={172} t={part==='front'?'Front · covers the engine':'Back · holds luggage'}/>
 </g>
}
function Tech({x,y,left=false,s=1,reachX=48,reachY=27}){
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s} ${s})`} {...line}>
  <path d="M-25 38q3-30 22-33 17-5 28 14l7 19Z" fill={teal}/><ellipse cy="-16" rx="15" ry="17" fill={tan}/>
  <path d="M-14-12q-11-15 2-23 15-5 26 10-9 4-17-3-5 9-11 16Z" fill={ink}/>
  <path d={`M13 18Q29 28 ${reachX} ${reachY}`} fill="none" stroke={tan} strokeWidth="7" strokeLinecap="round"/>
 </g>
}
function Garage({kind}){
 return <g data-driving45-service={kind}>
  <path d="M0 141h304v16H0Z" fill={tan}/>
  <Tech x={76} y={102} s={1.02} reachX={kind==='change'?72:48} reachY={kind==='oil'?-10:27}/>
  {kind==='oil'?<>
   <path d="M135 126h94v21h-94Z" fill={teal} {...line}/><path d="M137 123l31-13h45l16 13" fill={sage} {...line}/>
   <path d="M126 92l74 24" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round"/><circle cx="124" cy="92" r="6" fill={cream} {...line}/>
   <path d="M185 110l14 5" stroke={rust} strokeWidth="3.1"/>
  </>:kind==='tires'?<>
   <Wheel x={215} y={113} r={36}/><path d="M121 129q33 32 75-8l-5-5" fill="none" stroke={ink} strokeWidth="2.8"/>
   <circle cx="125" cy="112" r="19" fill={cream} {...line}/><path d="M125 112l7-9m-19 9 2-5m24 5-2-5" fill="none" {...line}/>
  </>:kind==='change'?<>
   <path d="M129 99h98v16h-98Z" fill={teal} {...line}/><path d="M175 114v18" stroke={rust} strokeWidth="3"/><path d="M149 134h60l-8 14h-43Z" fill={ink}/>
   <path d="M224 105h30v42h-30Zm7-8h15v8" fill={sage} {...line}/>
  </>:<>
   {[147,190,233].map((x,i)=><g key={x} {...line}><rect x={x-17} y="81" width="34" height="57" rx="4" fill={cream}/><path d={`M${x-10} 96h20m-20 10h20m-17 16 5 5 12-13`} stroke={teal} fill="none"/></g>)}
  </>}
  <Type y={174} t={{oil:'Look at the oil level',tires:'Measure the tire pressure',change:'Old oil out · new oil in',service:'Several maintenance checks'}[kind]}/>
 </g>
}
function Notice(){
 return <g data-driving45-notice="" {...line}>
  <path d="M41 63h222l-23 81H64Z" fill={teal}/><path d="M75 129h158m-36-8-59 12" fill="none" stroke={ink} strokeWidth="4"/>
  <g transform="rotate(-12 151 106)"><rect x="117" y="68" width="68" height="73" rx="4" fill={cream}/>
   <path d="M118 82h66" stroke={rust} strokeWidth="4"/><Type x={151} y={101} t="Notice" size={12}/><path d="M129 110h45m-45 9h38m-38 9h35" fill="none" stroke={teal} strokeWidth="1.4"/></g>
  <Type y={169} t="Issued for a parking violation" size={12}/>
 </g>
}
const kindByTerm={'check the oil':'oil','check the tires':'tires','oil change':'change','service the car':'service'}
export function Driving45Art({kind}){
 return <VocabSvgCanvas bg={wall}>
  <g data-driving45-art={kind}><rect y="151" width="304" height="41" fill={floor}/>
  {kind==='hood (car)'||kind==='trunk (car)'?<Sedan part={kind==='hood (car)'?'front':'back'}/>:kind==='parking ticket'?<Notice/>:<Garage kind={kindByTerm[kind]}/>}
  </g>
 </VocabSvgCanvas>
}
