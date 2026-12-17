import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#465b53',mint='#dce2cb',sage='#99aa8c',leaf='#748d77',cream='#f2e8cc',clay='#ac765d',sand='#c6a780',blue='#779da0',deep='#527982',rock='#8d9681',snow='#ebeddb'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const landforms=['canyon','cliff','hill','mountain','mountain range','peak','plain (landscape)','plateau','valley','volcano']
const spaces=['desert','farmland','field (land)','geographical features','grassland','meadow','rain forest / rainforest']
const water=['geyser','lake','pond','rapids','river','stream','waterfall']
const coastal=['coast','glacier','high tide','iceberg','island','low tide']
export const geography52Terms=Object.freeze([...landforms,...spaces,...water,...coastal])
export const coast52Pier=Object.freeze({deckY:74,postY:129,highY:89,lowY:127})
function Word({x=152,y,children,size=11.8,weight=650}){
 return <text x={x} y={y} fontFamily="system-ui,sans-serif" textAnchor="middle" fill={ink} fontSize={size} fontWeight={weight}>{children}</text>
}
function Caption({children}){return <Word y={175}>{children}</Word>}
function Tree({x,y,s=1,fill=leaf}){
 return <path transform={`translate(${x} ${y}) scale(${s})`} d="M-13 0-9-11h-3l10-18 1-4 12 22H8L13 0H3v7h-6V0Z" fill={fill}/>
}
function Mountains({kind}){
 const scene='M15 140 35 122Q66 85 88 107l35 23 38-68 21 24 22-42 47 65 34 32Z'
 return <>
  <path d={scene} fill={sage} {...line}/>
  <path d="M146 89l15-27 17 20-16-6-8 13Zm42-16 16-29 23 32-15-3-8-12-6 11Z" fill={snow}/>
  <path d="M126 134l35-72 22 25m-18 54 39-97 36 56" fill="none" stroke={leaf} strokeWidth="1.3"/>
  <path d="M15 142h270" stroke={leaf} strokeWidth="2.5" />
  {[36,65,112,187,237,266].map((x,i)=><Tree key={x} x={x} y={135} s={i%2?.4:.55}/>)}
  {kind==='peak'?<g {...line}><circle cx="204" cy="44" r="5.5" fill={clay}/><path d="M240 25l-30 17m9-1-9 1 4-8" stroke={clay} strokeWidth="2.5" fill="none"/></g>:
   <path d={kind==='hill'?'M35 99V91h80v8':kind==='mountain'?'M178 36v-8h75v8':'M138 36v-8h126v8'} fill="none" stroke={clay} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>}
  <Caption>{{hill:'A gentler rise in the land',mountain:'One large rise',peak:'The highest point', 'mountain range':'A chain of connected mountains'}[kind]}</Caption>
 </>
}
function Cuts({kind}){
 const canyon=kind==='canyon',cliff=kind==='cliff'
 return <>
  <path d="M29 142h246" stroke={sage} strokeWidth="2.2"/>
  {cliff?<>
   <path d="M31 70q52-6 112-4l15 19-12 15 14 15-13 27H31Z" fill={rock} {...line}/>
   <path d="M31 66q58-12 110-3l13 12H31Z" fill={sage} {...line}/>
   <path d="M35 87h116m-116 20h106m-106 17h115" stroke="#a3ab94" strokeWidth="1.7"/>
   <path d="M175 73v65m-5-7 5 7 5-7" stroke={clay} strokeWidth="2.3" fill="none" strokeLinecap="round"/>
  </>:<>
   <path d={canyon?'M23 60h56l16 33 14 13 21 34h46l15-34 22-9 16-37h52v84H23Z':'M23 98l35-40 51 43 25 31h39l28-25 45-56 35 47v46H23Z'}
     fill={canyon?sand:sage} {...line}/>
   {canyon?<path d="M28 80h58m-58 16h69m-69 16h85m-85 15h91m103-47h52m-68 16h68m-80 16h80m-85 15h85" fill="none" stroke={clay} strokeWidth="1.62"/>:
    <path d="M61 64q42 62 66 66m121-73q-38 64-67 74" stroke={leaf} strokeWidth="1.6" fill="none"/>}
   <path d="M137 140q10-8 26-2l6 6h-34Z" fill={blue} stroke={deep} strokeWidth="1.5"/>
   <path d={canyon?'M101 61v-9h101v9':'M100 110v-8h107v8'} fill="none" stroke={clay} strokeWidth="2.4" strokeLinecap="round"/>
  </>}
  <Caption>{cliff?'A very steep exposed rock face':canyon?'A deep valley with steep sides':'Lower land between hills or mountains'}</Caption>
 </>
}
function Flat({kind}){
 const raised=kind==='plateau'
 return <>
  {raised?<>
   <path d="M26 138h30l30-52 147-3 29 55h21" fill={sand} {...line}/>
   <path d="M85 86l35-21 111-3 35 20-31 9-117 0Z" fill={sage} {...line}/>
   <path d="m88 95-13 29m49-29-9 42m97-42 12 38m14-41 19 45" fill="none" stroke={clay} strokeWidth="1.5"/>
   <path d="M65 82V68h47m-47 46v-28m-5 6 5-6 5 6" stroke={clay} strokeWidth="1.8" fill="none"/>
  </>:<>
   <path d="M21 97h262v45H21Z" fill={sage} {...line}/>
   <path d="M157 98 48 140m109-42 87 42m-88-43v41m-98-24h186m-206 12h222" fill="none" stroke="#bcc5a3" strokeWidth="2"/>
   <path d="M69 90v-9h168v9" fill="none" stroke={clay} strokeWidth="2.4" strokeLinecap="round"/>
  </>}
  <Caption>{raised?'Broad, flat land raised above its surroundings':'Broad, relatively level land'}</Caption>
 </>
}
function Volcano(){
 return <>
  <path d="M27 141 102 97 136 52h17l12 13 13-12h18l34 47 45 41Z" fill={rock} {...line}/>
  <path d="M118 141q34-32 43-71l5-8 5 2q-3 36 46 77Z" fill="#c3a690" {...line}/>
  <path d="M164 134q8-24 2-42-3-7-1-29" stroke={clay} strokeWidth="5.1" fill="none" strokeLinecap="round"/>
  <path d="M159 51q-12-13 1-18 7-5 2-13 25 0 22 14 3 10-14 16Z" fill="#aeb5a1" opacity=".84"/>
  <path d="M177 91q18 14 34 38" fill="none" stroke={clay} strokeWidth="3" strokeLinecap="round"/>
  <Caption>An opening in the crust that can erupt</Caption>
 </>
}
function Habitat({kind}){
 const dry=kind==='desert',rain=kind==='rain forest / rainforest',farm=kind==='farmland',plot=kind==='field (land)',meadow=kind==='meadow',wide=kind==='grassland'
 if(dry)return <>
  <circle cx="232" cy="64" r="22" fill="#d5b877"/>
  <path d="M0 107q100-53 153-4 91-21 151-4v49H0Z" fill={sand}/>
  <path d="M0 117q67-23 110-8 62 1 113-10 54-14 81-4v53H0Z" fill="#d1b392" />
  <path d="M49 132l13-26 26-5 12 31Zm156 2 18-17 42 14Z" fill={rock} {...line}/>
  <path d="M134 141l15-12 11 3m-11-3 4-14m-25 7-10-4" fill="none" stroke={clay} strokeWidth="1.65"/>
  <Caption>A dry region with very little precipitation</Caption>
 </>
 if(rain)return <>
  <path d="M0 131q146-18 304 0v18H0Z" fill={sage}/>
  {[26,79,164,236,283].map((x,i)=><g key={x} transform={`translate(${x} 0)`} {...line}>
   <path d={`M-2 135 5 ${66-i%2*13}`} stroke={rock} strokeWidth={5+i%2}/>
   <path d={`M-34 ${65-i%2*18}q20-34 35-29 38-15 58 26-47-9-93 3Z`} fill={i%2?leaf:sage}/>
  </g>)}
  {[40,65,108,138,175,223,256].map((x,i)=><path key={x} d={`M${x} ${67+i%3*14}l-6 22`} stroke={blue} strokeWidth="1.9" strokeLinecap="round"/>)}
  <path d="M125 142q30-28 57-32-4 26-45 34m-11-2q2-28-28-33-18-13-34-10 12 33 62 43" fill={leaf}/>
  <Caption>Dense forest in a region with abundant rain</Caption>
 </>
 return <>
  <path d="M0 68q50-24 93-7 43-38 83-4 60-25 128 5v87H0Z" fill={sage}/>
  {farm?<><path d="M37 148l52-61 36 5-30 57m37 0 12-61 40 2 12 59m29 0-22-60 29-5 50 64" fill={sand} stroke={leaf} strokeWidth="2.8"/>
   <path d="M49 137l39-41m-22 50 38-47m39 48 13-49m12 49 4-47m62 24 39 24" fill="none" stroke={cream} strokeWidth="2.7"/>
   <path d="M217 78V56l14-13 17 13v22Z" fill={clay} {...line}/><path d="M227 78V63h13v15" fill={milkLike}/></>:
  plot?<><path d="M47 138l45-42h122l44 42Z" fill="#afbb97" {...line}/>
   {[51,88,128,169,210,249].map((x,i)=><path key={x} d={`M${x} 141v-11`} stroke={rock} strokeWidth="2.3"/>)}<path d="M47 133h211" stroke={rock} strokeWidth="2.3"/></>:
  <>
   {[35,53,81,104,134,171,192,221,247,272].map((x,i)=>{
    const y=(wide?94:105)+(i*9)%40
    return <g key={x}><path d={`M${x} ${y}q-3-10-8-12m8 12 2-15m-2 15 8-11`} fill="none" stroke={leaf} strokeWidth="2.1" strokeLinecap="round"/>
     {meadow&&<circle cx={x+2} cy={y-15} r="3" fill={i%2?cream:clay}/>}</g>
   })}
   {wide&&<path d="M34 83v-8h237v8" fill="none" stroke={clay} strokeWidth="2.2" strokeLinecap="round"/>}
  </>}
  <Caption>{farm?'Land used for growing crops or raising animals':plot?'A defined area of open land':wide?'An extensive landscape dominated by grasses':'An open grassy patch, often with wildflowers'}</Caption>
 </>
}
const milkLike='#efead3'
function Feature(){
 return <>
  <path d="M25 136l54-54 48 24 44-65 50 68 46-14 15 41Z" fill={sage} {...line}/>
  <path d="M146 78l25-37 23 29-16-2-7-12-13 19Z" fill={snow}/>
  <path d="M109 118q50-26 61 2t110 11v9H104Z" fill={blue} stroke={deep} strokeWidth="1.65"/>
  {[63,126,224].map((x,i)=><Tree key={x} x={x} y={117+i*4} s={.69}/>)}
  <path d="M42 66v16m130-59v13m64 52v19" stroke={clay} strokeWidth="2" strokeDasharray="3 3"/>
  <Word x={42} y={61} size={10}>Slope</Word><Word x={172} y={19} size={10}>Summit</Word><Word x={231} y={83} size={10}>Waterway</Word>
  <Caption>Natural shapes and parts of the land</Caption>
 </>
}
function Water({kind}){
 const geyser=kind==='geyser',fall=kind==='waterfall',rough=kind==='rapids',pool=kind==='lake'||kind==='pond',big=kind==='lake',wide=kind==='river'
 return <>
  <path d="M0 95q38-31 94-9 92-33 210 5v59H0Z" fill={sage}/>
  {geyser?<>
   <path d="M55 138q27-24 91-27 64-1 107 23l-29 9H79Z" fill={sand} {...line}/>
   <path d="M128 132q15-17 8-50-23-16-4-38 12-11 19 6 8-12 19-4 18 15-1 34-7 27 4 51Z" fill={blue} stroke={deep} strokeWidth="2"/>
   <path d="M147 126q9-31 0-61m-26-12-10 21m67-21 9 17" stroke={milkLike} fill="none" strokeWidth="3" strokeLinecap="round"/>
   <path d="M120 34q-9-11 3-19m49 18q12-15 2-23" stroke={blue} strokeWidth="1.8" opacity=".83" fill="none"/>
  </>:fall?<>
   <path d="M30 91h232l-28 53h-172Z" fill={rock} {...line}/>
   <path d="M133 91h46l19 54H97l36-39Z" fill={blue} stroke={deep} strokeWidth="2"/>
   <path d="M142 95v25m12-25-1 29m14-29 4 32m-65 12q29-16 84-1" stroke={milkLike} fill="none" strokeWidth="2.5" strokeLinecap="round"/>
  </>:pool?<>
   <ellipse cx="152" cy="113" rx={big?114:51} ry={big?31:20} fill={blue} stroke={deep} strokeWidth="2.3"/>
   <path d={big?'M66 114q71-12 151-10':'M119 112q35 6 66-3'} stroke={milkLike} fill="none" strokeWidth="2.2" strokeLinecap="round"/>
   {[38,73,230,265].map((x,i)=><Tree key={x} x={x} y={i%2?95:112} s={.62}/>)}
  </>:rough?<>
   <path d="M0 82q144-11 304 22v45Q167 104 0 127Z" fill={blue} stroke={deep} strokeWidth="2"/>
   {[59,111,169,226,275].map((x,i)=><g key={x} transform={`translate(${x} ${100+i*6})`}>
    <path d="M-12 4q4-10 17-9l12 6-14 6Z" fill={rock} {...line}/>
    <path d="M-23-3q10 2 25 11 13 7 28-1" stroke={milkLike} fill="none" strokeWidth="2.4"/>
   </g>)}
  </>:<>
   <path d={wide?'M111 89q31-12 65-17 47-2 62 18-58 4-81 20-12 12 81 39H96q-24-22-19-40 11-13 34-20Z':'M124 89q31-12 63-14 28-2 41 11-62 4-83 22-9 11 43 41h-55q-43-21-38-34 3-13 29-26Z'} fill={blue} stroke={deep} strokeWidth="2"/>
   <path d={wide?'M202 87q-30 1-53 13-21 12-9 22l46 16':'M184 85q-31 4-52 15-14 9-11 20l19 18'} stroke={milkLike} strokeWidth="2" fill="none" strokeLinecap="round"/>
   {[48,73,245,268].map((x,i)=><Tree key={x} x={x} y={i%2?126:111} s={.67}/>)}
  </>}
  <Caption>{{geyser:'A natural spring that erupts periodically',lake:'A larger area of water enclosed by land',pond:'A smaller area of standing water',rapids:'Fast, rough stretches of flowing water',river:'A significant natural flow of water',stream:'A smaller natural flow of water',waterfall:'Water dropping over a steep edge'}[kind]}</Caption>
 </>
}
function Coast({kind}){
 if(kind==='high tide'||kind==='low tide'){
  const {deckY,postY,highY,lowY}=coast52Pier,y=kind==='high tide'?highY:lowY
  return <>
   <rect y="36" width="304" height="111" fill="#d6dcca"/><circle cx="245" cy="51" r="15" fill={sand}/>
   <path d="M0 89h30v58H0ZM31 133q86-20 155-12 73 16 117 5v21H31Z" fill={sand} {...line}/>
   <path d="M30 136h273v11H30Z" fill={sand}/>
   <path d={`M31 ${y}h273v${147-y}H31Z`} fill={blue} fillOpacity=".88"/>
   <path d={`M33 ${y}h269`} stroke={deep} strokeWidth="2.2"/>
   <path d={`M31 ${deckY}h151v8H31Zm23 9v${postY-83}m101-${postY-83}v${postY-83}`} fill={sand} stroke={ink} strokeWidth="2.45" strokeLinecap="round" strokeLinejoin="round"/>
   <path d={`M190 ${highY}h99m-99 ${lowY-highY}h99`} stroke={milkLike} strokeWidth="1.5" strokeDasharray="4 4"/>
   <circle cx="198" cy={y} r="5" fill={clay}/>
   <Caption>{kind==='high tide'?'Same pier: the water line is higher':'Same pier: the water line is lower'}</Caption>
  </>
 }
 if(kind==='glacier'||kind==='iceberg')return <>
  <path d="M0 61h304v88H0Z" fill={blue}/>
  {kind==='glacier'?<>
   <path d="M0 142V93l55-31 40-30 45 54 25-20 27 27 37-44 75 61v32Z" fill={rock} {...line}/>
   <path d="M82 58l13-26 43 37-15 6-15-14-13-4-9 8Z" fill={snow}/>
   <path d="M106 59q31 15 43 41 24 19 77 29l-17 14q-56-5-88-25-20-14-34-54Z" fill="#c1d5c8" {...line}/>
   <path d="M115 87q17 13 27 25 32 20 60 21m-34-31 10 12" stroke={blue} fill="none" strokeWidth="2"/>
  </>:<>
   <path d="M75 69l25-19 38-8 29 12 27 14 29 5-28 46-71 22-40-27-23-31Z" fill="#a6c3bf" stroke={deep} strokeWidth="2"/>
   <path d="M75 69l25-19 38-8 29 12 27 14 29 5Z" fill={snow} stroke={deep} strokeWidth="2"/>
   <path d="M61 73h163l-29 46-71 22-40-27-23-31Z" fill={blue} fillOpacity=".48"/>
   <path d="M0 73h304" stroke={milkLike} strokeWidth="2.4"/>
  </>}
  <Caption>{kind==='glacier'?'A large mass of ice that moves over land':'Floating ice, mostly below the surface'}</Caption>
 </>
 return <>
  <path d="M0 18h304v131H0Z" fill={blue}/>
  {kind==='island'?<>
   <path d="M55 103q15-27 43-34 35-34 77-15l39 18 19 3 24 22-39 29-73 12-52-9-39-19Z" fill={sand} stroke={milkLike} strokeWidth="3"/>
   <path d="M80 105q20-20 45-28l30-15 46 24 32 13-43 16-45 10-33-7Z" fill={sage}/>
  </>:<>
   <path d="M0 18h128q-19 33 12 58 45 25 18 73H0Z" fill={sage} stroke={milkLike} strokeWidth="4.5"/>
   <path d="M131 48q-16 14 12 31 45 25 18 58" fill="none" stroke={clay} strokeWidth="2.5" strokeDasharray="5 4"/>
  </>}
  <Caption>{kind==='island'?'Land surrounded by water on all sides':'The land alongside the sea'}</Caption>
 </>
}
export function Geography52Art({kind}){
 return <VocabSvgCanvas bg={mint}><g data-geography52-art={kind}>
  <rect y="151" width="304" height="41" fill="#d2dac4"/>
  {['hill','mountain','mountain range','peak'].includes(kind)?<Mountains kind={kind}/>:['canyon','valley','cliff'].includes(kind)?<Cuts kind={kind}/>:
   ['plain (landscape)','plateau'].includes(kind)?<Flat kind={kind}/>:kind==='volcano'?<Volcano/>:kind==='geographical features'?<Feature/>:
   spaces.includes(kind)?<Habitat kind={kind}/>:water.includes(kind)?<Water kind={kind}/>:<Coast kind={kind}/>}
 </g></VocabSvgCanvas>
}
