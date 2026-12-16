import React from 'react'
import { GroundShadow,VocabSvgCanvas } from './VocabVectorPrimitives'
const ink='#4e5263',blue='#79a1a6',light='#b6cec5',dark='#537f85',accent='#ae775c',bg='#e9ebe0'
const stroke={stroke:ink,strokeWidth:2.3,strokeLinecap:'round',strokeLinejoin:'round'}
const accentLine={fill:'none',stroke:accent,strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round'}
const guide={stroke:'#9ca99e',strokeWidth:1.5,strokeDasharray:'4 4',fill:'none'}
const path=(...parts)=>parts.join(' ')
function Measure({x,y,X,Y}){
 const angle=Math.atan2(Y-y,X-x),dx=Math.cos(angle),dy=Math.sin(angle)
 const arrow=(x,y,s)=>path('M',x+dx*s*6-dy*4,y+dy*s*6+dx*4,'L',x,y,'L',x+dx*s*6+dy*4,y+dy*s*6-dx*4)
 return <g {...accentLine} data-measure-span={Math.round(Math.hypot(X-x,Y-y))}>
  <path d={path('M',x,y,'L',X,Y)}/><path d={arrow(x,y,1)+arrow(X,Y,-1)}/>
  <path d={path('M',x+dy*8,y-dx*8,'L',x-dy*8,y+dx*8,'M',X+dy*8,Y-dx*8,'L',X-dy*8,Y+dx*8)}/>
 </g>
}
const Pointer=({x,y})=><path d={path('M',x,y-15,'v11m-5-5 5 5 5-5')} {...accentLine}/>
function Crate({x,y,size,muted}){
 const d=size*.26,ox=x+size,up=y-size
 return <g data-crate-size={size} data-reference={muted||undefined}>
  <path d={path('M',x,up,'l',d,-d,'h',size,'l',-d,d,'Z')} fill={muted?'#c7d3c7':light} {...stroke}/>
  <path d={path('M',ox,up,'l',d,-d,'v',size,'l',-d,d,'Z')} fill={muted?'#acbab0':dark} {...stroke}/>
  <rect x={x} y={up} width={size} height={size} fill={muted?'#d7ddd0':blue} {...stroke}/>
  <path d={path('M',x+size*.19,up+size*.23,'l',size*.62,size*.49,'M',x+size*.81,up+size*.23,'l',-size*.62,size*.49)}
    fill="none" stroke={muted?'#a9b8ae':'#b3ccc2'} strokeWidth={Math.max(1.7,size*.04)}/>
 </g>
}
function CrateScale({small}){
 const focus=small?40:86,x=215-focus/2
 return <VocabSvgCanvas bg={bg}><path d="M25 143H284" stroke="#a9b4a9" strokeWidth="2"/>
  <Crate x={62} y={143} size={61} muted/><Crate x={x} y={143} size={focus}/>
  <Pointer x={x+focus*.6} y={143-focus-focus*.26-3}/>
 </VocabSvgCanvas>
}
function LittleOne(){
 const Duck=({x,y,s,focus})=><g transform={path('translate(',x,y,') scale(',s,')')}>
   <path d="M-16 0h9m19 0h10m-6-20-2 20M-9-19l-1 19" fill="none" stroke="#9d785d" strokeWidth="3" strokeLinecap="round"/>
   <path d="M-43-33q13-5 28-4 5-7 10-13-2-10 5-19 7-8 15-6 15 2 17 17l14 5-12 8-10-1Q31-20 6-17q-33 0-49-16Z"
    fill={focus?'#dca760':'#c9ba8b'} {...stroke}/>
   <path d="M-31-32Q-12-46 10-32Q-9-18-26-24" fill="none" stroke="#ad885b" strokeWidth="2.5"/>
   <circle cx="21" cy="-61" r="2.5" fill={ink}/>
  </g>
 return <VocabSvgCanvas bg={bg}><path d="M24 141H280" stroke="#a9b5a5" strokeWidth="2"/>
  <Duck x={92} y={141} s={1.2}/><Duck x={201} y={141} s={.66} focus/><Pointer x={203} y={85}/>
 </VocabSvgCanvas>
}
function Pool({shallow}){
 const water=66,bottom=shallow?104:157
 return <VocabSvgCanvas bg={bg}>
  <path d={path('M12 57H67L77',bottom,'H229L239 57H292V178H12Z')} fill="#c9ae83" {...stroke}/>
  <path d={path('M68',water,'H238L229',bottom,'H77Z')} fill="#89b2a9" stroke="#5e8985" strokeWidth="2"/>
  <path d="M69 66Q83 62 97 66T125 66 153 66 181 66 209 66 237 66" fill="none" stroke="#f3edd5" strokeWidth="2"/>
  <path d={path('M81',bottom-11,'h145')} fill="none" stroke="#6f9d93" strokeWidth="2" strokeDasharray="3 6"/>
  <path d={path('M91',bottom,'H265M91',water,'H265')} {...guide}/>
  <Measure x={259} y={water} X={259} Y={bottom}/>
 </VocabSvgCanvas>
}
function Shelf({low}){
 const y=low?129:61
 return <VocabSvgCanvas bg={bg}>
  <path d="M26 157H282M59 33V157" fill="none" stroke="#acb6a9" strokeWidth="2.3"/>
  <path d="M65 43H206M65 111H206" {...guide}/>
  <path d={path('M59',y,'H214L209',y+9,'H59Z')} fill="#b59876" {...stroke}/>
  <circle cx="146" cy={y-12} r="12" fill={blue} {...stroke}/>
  <path d={path('M218',y,'H264')} {...guide}/><Measure x={251} y={y} X={251} Y={157}/>
 </VocabSvgCanvas>
}
function Pencil({short}){
 const start=44,tip=start+(short?77:215)
 return <VocabSvgCanvas bg={bg}>
  <path d={path('M',start,55,'V139M',tip,55,'V139')} {...guide}/>
  <path d={path('M',start,83,'H',tip-20,'L',tip,94,'L',tip-20,105,'H',start,'Z')} fill="#d6a575" {...stroke}/>
  <path d={path('M',start+17,90,'H',tip-21,'M',start+17,100,'H',tip-21)} stroke="#f2d4a8" strokeWidth="2"/>
  <path d={path('M',tip-20,83,'L',tip,94,'L',tip-20,105,'Z')} fill="#e5cb9b" {...stroke}/>
  <path d={path('M',tip-6,91,'L',tip,94,'L',tip-6,97,'Z')} fill={ink}/>
  <path d={path('M',start,83,'h16v22h-16Z')} fill="#bb8279" {...stroke}/>
  <Measure x={start} y={128} X={tip} Y={128}/>
 </VocabSvgCanvas>
}
function Passage(){
 return <VocabSvgCanvas bg={bg}>
  <path d="M37 43H126V157H37ZM178 43H267V157H178Z" fill="#9baea2" {...stroke}/>
  <path d="M37 70h89m-89 29h89m-89 29h89m52-58h89m-89 29h89m-89 29h89" stroke="#6f908d" strokeWidth="1.6"/>
  <path d="M126 109v43m52-43v43M59 43V157m186-114v114" {...guide}/>
  <Measure x={126} y={120} X={178} Y={120}/>
  <path d="M152 49v48" stroke="#bbaa87" strokeWidth="1.7" strokeDasharray="4 5"/>
 </VocabSvgCanvas>
}
function BookWidth({thin}){
 const base=139,f=thin?8:41,front=base-f,top=front-29,back=base-29
 return <VocabSvgCanvas bg={bg}>
  <GroundShadow cx={144} cy={141} rx={86} ry={4}/>
  <path d={path('M94',front,'H211L242',top,'V',back,'L211',base,'H94Z')} fill="#e7d5ad" {...stroke}/>
  <path d={path('M94',front,'H211V',base,'H94Z')} fill={blue} {...stroke}/>
  <path d={path('M94',front,'L126',top,'H242L211',front,'Z')} fill={light} {...stroke}/>
  <path d={path('M99',front+3,'v',f-5,'m6',5-f,'v',f-5)} fill="none" stroke={dark} strokeWidth="1.2"/>
  {f>12&&[8,17,27,35].map(y=><path key={y} d={path('M211',front+y,'L242',top+y)} fill="none" stroke="#ab9271" strokeWidth="1.45"/>)}
  <path d={path('M243',top,'h23m-23',f,'h23')} {...guide}/>
  {!thin?<Measure x={261} y={top} X={261} Y={back}/>:<path data-measure-span={8}
   d={path('M261',top-12,'v10m0 12v10m-5-21h10m-10 10h10')} {...accentLine}/>}
 </VocabSvgCanvas>
}

function Scale({heavy}){
 const tilt=heavy?14:-14
 return <VocabSvgCanvas bg={bg}>
  <path d="M27 156H278" stroke="#a2afa2" strokeWidth="2"/>
  <path d="M129 156l22-43 23 43z" fill="#afb8aa" {...stroke}/>
  <g transform={path('rotate(',tilt,'151 116)')} data-beam-degrees={tilt}>
   <path d="M61 112H242V120H61Z" fill="#b89775" {...stroke}/>
   <path d="M61 114H239" stroke="#ecd2a0" strokeWidth="1.8"/>
   <rect x="75" y="77" width="35" height="35" rx="4" fill="#bebdb0" {...stroke}/>
   <rect x="194" y="77" width="35" height="35" rx="4" fill={blue} {...stroke}/>
   <path d="M82 84h20m99 0h20" stroke="#dedacf" strokeWidth="1.5"/>
  </g>
  <circle cx="151" cy="116" r="4" fill="#dfcca6" {...stroke}/><Pointer x={208} y={heavy?88:58}/>
 </VocabSvgCanvas>
}
function Road({near}){
 const person=near?191:53
 return <VocabSvgCanvas bg={bg}>
  <path d="M8 132H296V154H8Z" fill="#c6b99c"/><path d="M8 143H296" stroke="#e3d7b7" strokeWidth="2" strokeDasharray="5 8"/>
  <path d="M233 125V89H278V125Z" fill="#e5cc9e" {...stroke}/>
  <path d="M228 92l28-27 27 27Z" fill="#bb8570" {...stroke}/><path d="M252 106h9v19h-9z" fill="#89a9a0" {...stroke}/>
  <circle cx={person} cy="96" r="7.5" fill={accent} {...stroke}/>
  <path d={path('M',person,103,'V124m-8-14h16m-8 14-7 8m7-8 8 8')} fill="none" {...stroke}/>
  <path d={path('M',person,139,'V170M256 139V170')} {...guide}/><Measure x={person} y={168} X={256} Y={168}/>
 </VocabSvgCanvas>
}
export const factsDimensionArt={
 big:()=> <CrateScale/>,little:LittleOne,small:()=> <CrateScale small/>,
 deep:()=> <Pool/>,shallow:()=> <Pool shallow/>,
 high:()=> <Shelf/>,low:()=> <Shelf low/>,
 long:()=> <Pencil/>,short:()=> <Pencil short/>,narrow:Passage,
 thick:()=> <BookWidth/>,thin:()=> <BookWidth thin/>,
 heavy:()=> <Scale heavy/>,light:()=> <Scale/>,
 far:()=> <Road/>,near:()=> <Road near/>,
}

function PlateSurface({dirty}){
 return <VocabSvgCanvas bg={bg}>
  <GroundShadow cx={154} cy={152} rx={77} ry={10}/>
  <circle cx="152" cy="91" r="62" fill="#f7eedb" {...stroke}/>
  <circle cx="152" cy="91" r="49" fill="#e8e9d9" stroke="#a4b3a4" strokeWidth="2"/>
  <circle cx="152" cy="91" r="43" fill="#f2eedf" stroke="#c5d1c3" strokeWidth="1.4"/>
  {dirty?<g fill="#b77f5b" data-plate-stains="">
   <path d="M115 99q-4-12 11-16 12-3 17-13 10-17 23-4l8 11q14 3 16 17 1 12-17 20-15 7-26 0-17-5-32-15Z"/>
   <circle cx="127" cy="113" r="5"/><circle cx="184" cy="112" r="3.5"/>
   <path d="M113 63q11 1 15-8m42 69 13 4" fill="none" stroke="#af7657" strokeWidth="2.4" strokeLinecap="round"/>
  </g>:<path d="M118 74q7-12 19-14m34 67 13-8" fill="none" stroke="#fff8e9" strokeWidth="4" strokeLinecap="round"/>}
 </VocabSvgCanvas>
}
function ThermometerPair({hot}){
 const min=52,max=126,amount=hot?62:6,temperature=max-(amount/70)*(max-min),tone=hot?'#c37d64':'#6a99a9'
 return <VocabSvgCanvas bg={bg}>
  <path d="M39 151H270" fill="none" stroke="#acb5a8" strokeWidth="2"/>
  <path d="M193 90h50v48q-2 13-25 13t-25-13z" fill="#c5b494" {...stroke}/>
  <ellipse cx="218" cy="91" rx="25" ry="8" fill="#b5c3b0" {...stroke}/>
  <path d="M241 102q24-7 23 12-2 15-21 16" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round"/>
  {hot?<path d="M208 76q-8-8 0-15t0-14m11 29q-8-7 0-13t0-14m11 29q-8-8 0-15t0-14" fill="none" stroke="#aa9681" strokeWidth="2.2" strokeLinecap="round"/>:
   <path d="M202 115q-5 8 0 11 5-2 0-11m23 15q-4 5 0 8 5-2 0-8" fill="#8cb5bd"/>}
  <rect x="78" y="37" width="33" height="103" rx="16" fill="#f5ead9" {...stroke}/>
  <rect x="88" y="49" width="12" height="77" rx="6" fill="#d5d9cf"/>
  <path d={path('M94',temperature,'V131')} fill="none" stroke={tone} strokeWidth="10" strokeLinecap="round" data-temperature={amount}/>
  <circle cx="94" cy="132" r="16" fill={tone} {...stroke}/>
  {Array.from({length:8},(_,i)=><path key={i} d={path('M111',max-(max-min)*i/7,'h',i%2?8:13)} fill="none" stroke="#929b8b" strokeWidth="1.6"/>)}
  <text x="135" y="94" fontSize="18" fontWeight="650" fill={ink} textAnchor="middle">{amount}°C</text>
 </VocabSvgCanvas>
}
function Wrist({tight}){
 const base=109,sag=tight?111:138
 return <VocabSvgCanvas bg={bg}>
  <path d="M22 73Q83 67 125 77Q155 76 184 79L208 70Q222 63 230 71Q230 75 220 82L248 80Q261 80 259 88L251 92l8 4q5 7-6 9l-12 2q11 4 5 10l-22 3q-15 5-34-4l-16-8Q99 120 22 120Z"
   fill="#d8aa90" {...stroke}/>
  <path d="M23 73L91 73L94 118L22 120Z" fill="#799990" {...stroke}/>
  <path d="M91 76L95 116M207 89q2 9-5 17m32-14 17 0m-15 12 11-1" fill="none" stroke="#936f65" strokeWidth="1.7" strokeLinecap="round"/>
  <path d={path('M143 74Q133',sag-2,'145',sag, 'Q160',sag+3,'163 75L153 74Q153',sag-6,'146',sag-7,'Q142',sag-7,'153 76Z')} fill="#9d745c" {...stroke}/>
  <path d="M143 79l3-13h16l4 11-5 13h-16Z" fill="#adaba0" {...stroke}/>
  <path d="M147 77l4-7 11 3-3 12h-10Z" fill="#dfd0af" stroke={ink} strokeWidth="1.45"/>
  <path d="M155 73v6l4 2" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round"/>
  {!tight?<><path d={path('M167',base,'H206m-52',sag,'h52')} {...guide}/><Measure x={196} y={base} X={196} Y={sag}/></>
    :<path d="M186 135q-6-13-13-17m3 10-3-10 10 1" {...accentLine}/>}
 </VocabSvgCanvas>
}

function Speaker({loud}){
 const amps=[16,28,42,56,74],level=loud?5:1
 return <VocabSvgCanvas bg={bg}>
  <path d="M30 148H273" stroke="#a9b3a9" strokeWidth="2"/>
  <rect x="42" y="47" width="59" height="87" rx="7" fill="#7b9b97" {...stroke}/>
  <circle cx="71" cy="73" r="11" fill="#c5c4b0" {...stroke}/>
  <circle cx="71" cy="73" r="3" fill="#7b9b97"/>
  <circle cx="71" cy="107" r="17" fill="#a5b6a9" {...stroke}/>
  <circle cx="71" cy="107" r="7" fill="#769591"/>
  {Array.from({length:loud?3:1},(_,i)=><path key={i} d={path('M',113+i*15,77-i*10,'q',12+i*6,14+i*10,0,28+i*20)}
    {...accentLine} data-volume-wave=""/>)}
  {amps.map((value,i)=><rect key={i} x={176+i*16} y={133-value} width="10" height={value} rx="2"
    fill={i<level?'#b47d62':'#cdd3c5'} stroke={i<level?accent:'#a7b4a4'} strokeWidth="1.4" data-active-volume={i<level||undefined}/>)}
 </VocabSvgCanvas>
}
export const factsPropertyArt={
 clean:()=> <PlateSurface/>,dirty:()=> <PlateSurface dirty/>,
 'cold (temperature)':()=> <ThermometerPair/>,hot:()=> <ThermometerPair hot/>,
 loose:()=> <Wrist/>,tight:()=> <Wrist tight/>,
 loud:()=> <Speaker loud/>,quiet:()=> <Speaker/>,
}
