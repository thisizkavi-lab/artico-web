import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#455950',map='#e4e7d2',road='#9ca79b',paper='#f4ecda',green='#9bb098',teal='#78989a',brick='#be9e7c',rust='#a8755f',pale='#d0dbc4'
const pen={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
export const directions46Terms=Object.freeze(['behind','here','in front of','past','there','hard shoulder','shoulder (road)','traffic light','distance','kilometer / kilometre','meter / metre','mile','scales (measure)'])
function Type({x=152,y,t,size=13,align='middle'}){
 return <text x={x} y={y} fill={ink} textAnchor={align} stroke="none" fontSize={size} fontWeight="650" fontFamily="system-ui,sans-serif">{t}</text>
}
function LittleHouse({x,y,s=1,detail=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen}>
  <rect x="-31" y="-13" width="62" height="38" rx="3" fill={brick}/>
  <path d="M-35-13 0-34l35 21Z" fill={teal}/>
  <path d="M-7 25V2H7v23Zm-16-30h10v10h-10Zm34 0h10v10H11Z" fill={paper}/>
  {detail&&<path d="M-12 30h24" stroke={rust} strokeWidth="2.5"/>}
 </g>
}
function FlatWalker({x,y,left=false}){
 return <g transform={`translate(${x} ${y}) scale(${left?-1:1},1)`}>
  <ellipse cy="8" rx="12" ry="5" fill="#a6ac94"/>
  <path d="M-5 8h-3m8 2h3" stroke={ink} strokeWidth="2.7" strokeLinecap="round"/>
  <ellipse cx="-1" cy="1" rx="10" ry="7" fill={teal} stroke={ink} strokeWidth="1.4"/>
  <circle cx="9" cy="-1" r="5" fill={brick} stroke={ink} strokeWidth="1.1"/>
 </g>
}
function Position({kind}){
 const relation=kind==='behind'||kind==='in front of',self=kind==='here'
 return <>
  <path d="M40 119h224v26H40Z" fill={road}/><path d="M41 132h223" stroke={paper} strokeWidth="1.6" strokeDasharray="8 7"/>
  {relation?<><LittleHouse x={152} y={91} s={1.12} detail/>
   <FlatWalker x={152} y={kind==='behind'?44:129}/><path d={kind==='behind'?'M122 44h20':'M118 129h24'} stroke={rust} strokeWidth="3" strokeLinecap="round"/>
   <Type y={174} t={kind==='behind'?'At the back of the building':'At the entrance side'}/>
  </>:kind==='past'?<><LittleHouse x={143} y={87} s={.85}/><FlatWalker x={79} y={132}/><path d="M108 131h108m-8-6 8 6-8 6" fill="none" stroke={rust} strokeWidth="3" strokeLinecap="round"/><circle cx="224" cy="131" r="7" fill={green}/><Type y={174} t="Beyond the building"/></>:
  <><FlatWalker x={75} y={132}/><LittleHouse x={225} y={89} s={.81}/>
   <circle cx={self?75:225} cy="132" r="18" fill="none" stroke={rust} strokeWidth="3"/>
   {!self&&<path d="M102 132h91m-8-6 8 6-8 6" stroke={rust} strokeWidth="3" fill="none" strokeLinecap="round"/>}
   <Type y={174} t={self?'Where you are now':'A different point away from you'}/>
  </>}
 </>
}
function Side({hard}){
 return <>
  <path d="M35 34h145l65 115H21Z" fill={road} {...pen}/>
  <path d="M180 34h27l77 115h-39Z" fill={hard?teal:brick} {...pen}/>
  <path d="M94 38l22 101m62-101 64 110" stroke={paper} strokeWidth="2.2" strokeDasharray="8 6" fill="none"/>
  <path d="M252 81h30m-28-7-8 7 8 7" stroke={rust} fill="none" strokeWidth="2.6" strokeLinecap="round"/>
  <Type y={175} t={hard?'Paved area outside the lane':'Strip at the side of the road'}/>
 </>
}
function Traffic(){
 return <g {...pen}>
  <path d="M108 119h85m-44 17v28" fill="none" strokeWidth="2.8"/>
  <rect x="132" y="28" width="33" height="111" rx="7" fill={ink}/>
  {[[51,'#926b60'],[83,'#a48e66'],[115,'#94bf94']].map(([y,c])=><circle key={y} cx="149" cy={y} r="10.5" fill={c} stroke="#c4c9af" strokeWidth="1.2"/>)}
  <path d="M171 115h73" stroke={teal} strokeWidth="2.3" fill="none"/><Type x={235} y={109} t="Green" size={11}/>
  <Type y={176} t="One light active in this example"/>
 </g>
}
const scales={
 'kilometer / kilometre':{head:'1 km = 1,000 m',title:'Meters',v:[0,500,1000],ratio:[0,.5,1],tag:'One kilometer'},
 'meter / metre':{head:'1 m = 100 cm',title:'Centimeters',v:[0,50,100],ratio:[0,.5,1],tag:'One meter'},
 mile:{head:'1 mi ≈ 1,609 m',title:'Meters',v:[0,1000,1609],ratio:[0,1000/1609,1],tag:'One mile (rounded meters)'},
 'scales (measure)':{head:'The map key converts to distance',title:'Meters on the ground',v:[0,25,50,75,100],ratio:[0,.25,.5,.75,1],tag:'Equal steps on the scale bar'},
}
function Scale({kind}){
 const s=scales[kind]
 return <g data-direction46-scale={kind}>
  <Type y={48} t={s.head} size={s.head.length>28?13:19}/>
  <Type y={75} t={s.title}/>
  {s.ratio.slice(1).map((v,i)=><rect key={v} x={37+s.ratio[i]*230} y="89" width={(v-s.ratio[i])*230} height="16" fill={i%2?paper:teal} {...pen}/>)}
  {s.ratio.map((v,i)=>{
   const x=37+v*230;return <g key={v}><path d={`M${x} 106v8`} stroke={ink} strokeWidth="1.6"/><Type x={x} y={131} t={s.v[i].toLocaleString('en-US')} size={11.4}/></g>
  })}
  <Type y={167} t={s.tag} size={12}/>
 </g>
}
function Dist(){
 return <>
  <LittleHouse x={54} y={103} s={.65}/><LittleHouse x={250} y={101} s={.67}/>
  <path d="M83 132h138m-131-5-7 5 7 5m124-10 7 5-7 5" fill="none" stroke={rust} strokeWidth="2.6" strokeLinecap="round"/>
  <Type y={112} t="200 m" size={18}/><Type y={174} t="How far between two points"/>
 </>
}
export function Directions46Art({kind}){
 return <VocabSvgCanvas bg={map}><g data-direction46-art={kind}>
  <rect y="150" width="304" height="42" fill={pale}/>
  {['behind','here','in front of','past','there'].includes(kind)?<Position kind={kind}/>:
    kind==='hard shoulder'||kind==='shoulder (road)'?<Side hard={kind==='hard shoulder'}/>:
    kind==='traffic light'?<Traffic/>:kind==='distance'?<Dist/>:<Scale kind={kind}/>}
 </g></VocabSvgCanvas>
}
