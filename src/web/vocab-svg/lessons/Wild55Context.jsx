import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#445950',field='#e2e7cf',grass='#9db08f',leaf='#829680',blue='#7b9c97',deep='#566b61',cream='#f1ead2',sand='#c2a583',gold='#c3a16d',rust='#9e7159',dark='#6d6557',rock='#959c87'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const hooves=['antelope','bison','buffalo','deer','gazelle','moose']
const cats=['cheetah','jaguar','leopard']
const elephant=['elephant','trunk','tusk']
const habitat=['hunt','habitat','wild']
const other=['mongoose','sloth','whale']
export const wild55Terms=Object.freeze([...hooves,...cats,...elephant,...habitat,...other])
function Word({x=152,y,children,size=11.7}){
 return <text x={x} y={y} textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight="650">{children}</text>
}
function Caption({children}){return <Word y={174}>{children}</Word>}
function Scene({water=false}){
 return <>
  <path d="M0 120q81-26 143-6 84-26 161 2v34H0Z" fill={grass}/>
  <path d={water?'M0 133q110-5 156 3 86-22 148-7v21H0Z':'M0 143h304'} fill={water?blue:'none'} stroke={water?deep:leaf} strokeWidth="1.5"/>
  {water&&<path d="M17 143q49-5 102 3t149-6" fill="none" stroke={cream} strokeWidth="1.5"/>}
 </>
}
function Ungulates({kind}){
 const bison=kind==='bison',buff=kind==='buffalo',large=kind==='moose',oryx=kind==='antelope',gazelle=kind==='gazelle'
 if(bison||buff)return <>
  <Scene water={buff}/>
  <path d={bison?'M40 114q-13-21 10-41 33-20 68-11 40-47 68-23 26 19 29 57l-18 25H62Z':'M40 110q-10-21 11-42 56-26 118-16 26-3 55 15l-7 48-32 9H62Z'} fill={buff?deep:rust} {...line}/>
  <path d="M63 109v30m20-26v26m100-28v28m20-32v33" fill="none" stroke={dark} strokeWidth="11" strokeLinecap="round"/>
  <path d={bison?'M154 80q25-25 54-8l26 28-5 23-29 4-22-18Z':'M163 73q22-17 55-6 28 10 33 35l-11 17-36 2-22-17Z'} fill={dark} {...line}/>
  <path d={bison?'M197 75q-18-12-11-27 6 10 19 17m22 24q15-11 14-26-6 9-17 16':'M196 77Q164 61 154 39q-10-10-20-4 11 2 13 17 14 28 53 34Zm42 6q29-11 43-33 0-12 16-15-21-5-29 17-9 11-34 17Z'} fill={cream} {...line}/>
  <path d="M220 105h26l-3 16h-22Z" fill={rock} {...line}/>
  <circle cx="220" cy="94" r="3.1" fill={ink}/>
  {bison&&<path d="M152 67q19-24 36-22m-33 17q-3 30 15 44m-5-51q1 36 13 50" stroke="#c09272" strokeWidth="2.4" fill="none" strokeLinecap="round"/>}
  <Caption>{bison?'High shoulder hump and a shaggy front':'Asian water buffalo: one example'}</Caption>
 </>
 return <>
  <Scene/>
  <path d={large?'M36 110q-9-31 25-38 63-25 120-13 41 7 32 49-38 22-125 20Z':oryx?'M39 113q-4-26 21-35 63-18 117-1 26 12 16 35-23 19-106 17Z':gazelle?'M45 116q-5-25 25-29 47-20 106-6 29 9 11 31-49 19-107 17Z':'M48 118q-7-22 20-35 77-20 110-1 23 13 16 30-34 18-107 17Z'} fill={large?dark:sand} {...line}/>
  <path d="M77 113 66 140m25-23-3 22m79-22 9 23m11-25 7 26" fill="none" stroke={large?dark:ink} strokeWidth={large?9:5.1} strokeLinecap="round"/>
  <path d={large?'M170 77q25-14 48 3l36 12 14 13-10 17h-34l-25-19-23 7Z':'M153 86q17-35 35-47 17-6 34 7l17 18-8 12-23-4-22 37Z'} fill={large?dark:sand} {...line}/>
  {large?<path d="M212 88q-20-7-22-30-23 4-38-12l-7-27 12 8 8 11 5-15 11 18 6-14 7 22 12 8 6-23 10 12 4-17 8 10 7-14 7 8q-3 26-21 38Z" fill={gold} {...line}/>:
   oryx?<><path d="M194 48 162 14m40 33-25-35" fill="none" stroke={dark} strokeWidth="3.2" strokeLinecap="round"/><path d="M185 55l21-4 17 21-27-9Z" fill={cream}/><path d="M201 50l17 14-9 4-16-13" fill={dark}/></>:
   gazelle?<path d="M192 49q-14-17-10-36m19 32q-12-16-9-35" fill="none" stroke={dark} strokeWidth="3.5" strokeLinecap="round"/>:
   <path d="M192 49q-9-19-21-34m17 21-15-2-6-12m34 24q-6-17 2-35m-4 22 13-5 5-13" fill="none" stroke={dark} strokeWidth="2.85" strokeLinecap="round"/>}
  {gazelle&&<path d="M50 115q58 1 127-15l-15 19-93 8Z" fill={dark}/>}
  <circle cx={large?239:211} cy={large?94:55} r="2.55" fill={ink}/>
  <Caption>{large?'Broad, flat antlers on this example':oryx?'An oryx is one kind':gazelle?'A slim kind of antelope': 'Branching antlers on this example'}</Caption>
 </>
}
const spots=[[83,94,4],[104,91,4],[123,86,4.5],[146,88,4],[164,86,4.6],[186,90,4],[88,108,3.5],[108,108,4],[132,103,4.3],[154,103,3.8],[176,108,4.2],[203,99,3.4],[61,101,3],[123,119,2.8],[151,115,3],[191,114,3]]
function Pattern({jaguar,cheetah,x,y,r=6}){
 if(cheetah)return <circle cx={x} cy={y} r={r*.72} fill={dark}/>
 return <g transform={`translate(${x} ${y}) scale(${r/6})`}>
  <path d="M-5 0q0-5 5-5m2 1q6 1 5 6m-1 2q-2 4-7 3m-3-2q-3-2-2-4" fill="none" stroke={dark} strokeWidth="2.2" strokeLinecap="round"/>
  {jaguar&&<circle r="1.9" fill={dark}/>}
 </g>
}
function Cat({kind}){
 const cheetah=kind==='cheetah',jaguar=kind==='jaguar'
 const p=cheetah?'M58 93q5-20 32-21 49-7 92 4 21-10 38-3 23 8 14 24-8 16-67 18-56-4-83 6-28 0-26-28Z':
 jaguar?'M51 97q6-29 37-35 53-8 101 3 27-12 49 0 25 13 18 34-8 25-88 24-59-2-103 1-18-4-14-27Z':
 'M56 96q1-24 32-32 52-8 100 3 19-11 41-2 24 10 19 28-9 23-81 27-40-5-90 5-14-7-21-29Z'
 const tail=cheetah?'M65 101q-33 2-47-10m13 0-14-5':jaguar?'M62 104q-42 6-46 25 1 7 11 5':'M65 103q-32 0-44 29-8 15-18 10'
 return <>
  <Scene/><path d={tail} fill="none" stroke={gold} strokeWidth={cheetah?7:9} strokeLinecap="round"/>
  <path d={cheetah?'M73 107 65 139m26-26 7 27m91-33 7 32m19-35 10 33':'M74 107 69 138m24-27 5 28m91-31 7 32m25-36 9 34'} fill="none" stroke={gold} strokeWidth={cheetah?7:jaguar?12:10} strokeLinecap="round"/>
  <path d={p} fill={gold} {...line}/>
  <path d={jaguar?'M206 71q13-22 36-23 19-4 29 14l14 10-4 17-20 9-36-4Z':'M207 76q12-25 32-24 18 0 27 15l13 9-8 13-20 6-26-8Z'} fill={gold} {...line}/>
  <circle cx={jaguar?236:233} cy={jaguar?49:53} r={cheetah?6:8} fill={gold} {...line}/>
  <circle cx="259" cy="73" r="2.7" fill={ink}/><path d="M273 82h8m-15 5 7-1" fill="none" {...line}/>
  {cheetah&&<path d="M258 74q1 7 12 10" fill="none" stroke={dark} strokeWidth="3.3"/>}
  {spots.map(([x,y,r])=><Pattern key={x+'-'+y} x={x} y={y-(cheetah?1:3)} r={r} jaguar={jaguar} cheetah={cheetah}/>)}
  <path d="M139 85 103 47" fill="none" stroke={rust} strokeWidth="1.35" strokeDasharray="4 3"/>
  <circle cx="94" cy="36" r="22" fill={cream} {...line}/>
  <Pattern x={94} y={36} r={10} jaguar={jaguar} cheetah={cheetah}/>
  <Caption>{cheetah?'Solid spots and dark tear marks':jaguar?'Coat rings often have central spots':'Rosettes usually have no central dot'}</Caption>
 </>
}
function Elephant({kind}){
 const trunk=kind==='trunk',tusk=kind==='tusk'
 return <>
  <Scene/>
  <path d="M62 117q-15 0-24-19-10-14-18-7" fill="none" stroke={rock} strokeWidth="5.5" strokeLinecap="round"/>
  <path d="M67 103v36m30-34v35m79-37v37m27-38v38" fill="none" stroke={rock} strokeWidth="15" strokeLinecap="round"/>
  <path d="M50 104Q38 74 64 57q45-28 108-14l24 15q32-7 43 22l-15 27-48 9-65 8q-38-1-61-20Z" fill={rock} {...line}/>
  <path d="M163 67q-5-22 12-20 24 7 34 24 6 23-8 36-26-10-38-40Z" fill={leaf} {...line}/>
  <path d="M212 84q9-14 20-15 17 21 14 38-2 23 12 25 13 0 14-17l8 1q2 28-24 26-22-1-28-25l-10-12Z" fill={trunk?blue:rock} {...line}/>
  <path d="M221 95q27 5 46-7-5 19-35 19" fill={tusk?gold:cream} {...line}/>
  <path d="M223 99q15 8 35 0-5 15-29 14" fill={tusk?gold:cream} {...line}/>
  <circle cx="221" cy="80" r="2.6" fill={ink}/>
  {trunk||tusk?<><path d={trunk?'M245 118 266 54':'M253 99 270 55'} stroke={rust} strokeDasharray="4 3" strokeWidth="1.7" fill="none"/>
   <circle cx="269" cy="51" r="5.7" fill={rust}/></>:null}
  <Caption>{trunk?'The long, flexible nose':tusk?'A greatly enlarged front tooth':'One common large, long-nosed mammal'}</Caption>
 </>
}
function Habitat({kind}){
 const hunt=kind==='hunt',wild=kind==='wild'
 return <>
  <Scene water={!wild&&!hunt}/>
  {hunt?<>
   <path d="M23 104q13-18 32-20 38-6 52 9 l16-12 20 6 8 10-9 9-29 2-19 12-18-4-20 18-7 0 9-20-20-3-17 19-8-2 13-20Z" fill={gold} {...line}/>
   <path d="M183 116q8-13 19-12 16-16 23-2l9-4 2 5-10 9-5 11h-16l-16 5Z" fill={sand} {...line}/>
   <path d="M216 104l-2-17 5 0 3 15" fill={sand} {...line}/>
   <path d="M146 123q20-4 28-13" fill="none" stroke={rust} strokeWidth="2.1" strokeDasharray="5 3"/>
  </>:wild?<>
   <path d="M0 115l51-49 34 29 62-64 84 76 36-34 37 34v39H0Z" fill={leaf} {...line}/>
   <path d="M144 38l-18 21 12-3 11 10 11-11Z" fill={cream}/>
   <path d="M54 128q3-17 22-22l40 4q17 0 20-16l10-7 19 5-5 16-19 6-8 14-40 4-22-3-12 6Z" fill={sand} {...line}/><path d="M71 127l-8 15m28-11-2 12m31-12 4 13m11-18 9 16m-92-12-11-7" stroke={ink} strokeWidth="3.2" strokeLinecap="round" fill="none"/>
  </>:<>
   <path d="M24 99h39l29 13-25 33H34Z" fill={sand} {...line}/>
   <path d="M39 129q3-20 20-24 22-7 37 6v17Z" fill={deep} {...line}/>
   <ellipse cx="179" cy="123" rx="65" ry="18" fill={blue}/>
   <path d="M147 121q1-10 12-11l14 4 6 8-7 7h-34Z" fill={grass} {...line}/>
   <circle cx="170" cy="113" r="4.5" fill={gold} {...line}/>
   <path d="M94 84v20m133-21v23m-66-45v43" stroke={rust} strokeDasharray="4 3" strokeWidth="2"/>
   <Word x={74} y={75} size={10.5}>Shelter</Word><Word x={154} y={57} size={10.5}>The animal</Word><Word x={228} y={73} size={10.5}>Water</Word>
  </>}
  <Caption>{hunt?'Seek other animals for food':wild?'Living free rather than kept by people':'The place where a species normally lives'}</Caption>
 </>
}
function Other({kind}){
 return <>
  <Scene water={kind==='whale'}/>
  {kind==='whale'?<>
   <path d="M0 100h304v51H0Z" fill={blue}/>
   <path d="M50 114Q105 87 169 89q42-5 67 8 26 20-16 30-45 10-94 6L49 119Z" fill={deep} {...line}/>
   <path d="M59 118q-30 3-38-21 12-4 31 5 18-11 32-9-7 19-25 25Z" fill={deep} {...line}/>
   <path d="M135 128q13 3 29 17l15-18" fill={deep} {...line}/>
   <path d="M197 92q-15-22-28-30m28 30q-6-29-5-40m5 40q10-29 26-33" fill="none" stroke={cream} strokeWidth="2.6" strokeLinecap="round"/>
   <circle cx="224" cy="107" r="2.7" fill={cream}/>
  </>:kind==='sloth'?<>
   <path d="M12 50q85 11 147 2t132-10" fill="none" stroke={dark} strokeWidth="15" strokeLinecap="round"/>
   <path d="M100 58q3 55 37 56m56-64q-3 43-34 62" fill="none" stroke={sand} strokeWidth="14" strokeLinecap="round"/>
   <path d="M92 57q4-12 12-11m82 11q6-10 11-13" fill="none" stroke={cream} strokeWidth="2.2"/>
   <ellipse cx="148" cy="116" rx="62" ry="24" fill={sand} {...line}/>
   <ellipse cx="199" cy="103" rx="24" ry="21" fill={gold} {...line}/>
   <path d="M183 103q10-12 17 1 8-7 15 2m-21 6 8-1" fill="none" stroke={dark} strokeWidth="2.6" strokeLinecap="round"/>
  </>:<>
   <path d="M77 118q-30 10-57 16" fill="none" stroke={dark} strokeWidth="9" strokeLinecap="round"/>
   <path d="M66 119q0-26 38-33 43-7 68 2l48 18 40 11-15 12-63 1-32-9-35 12Z" fill={rock} {...line}/>
   <path d="M75 115q34-20 80-14" fill="none" stroke={grass} strokeWidth="4.7"/>
   <circle cx="213" cy="108" r="2.5" fill={ink}/>
   <path d="M108 127v13m29-13 2 12m52-12v12m21-12v12" fill="none" stroke={dark} strokeWidth="5" strokeLinecap="round"/>
  </>}
  <Caption>{kind==='whale'?'A marine mammal that comes up to breathe':kind==='sloth'?'A slow-moving animal with long hooked claws':'Long body, low feet and pointed muzzle'}</Caption>
 </>
}
export function Wild55Art({kind}){
 return <VocabSvgCanvas bg={field}><g data-wild55-art={kind}>
  <rect y="151" width="304" height="41" fill="#d0d9c3"/>
  {hooves.includes(kind)?<Ungulates kind={kind}/>:cats.includes(kind)?<Cat kind={kind}/>:elephant.includes(kind)?<Elephant kind={kind}/>:habitat.includes(kind)?<Habitat kind={kind}/>:<Other kind={kind}/>}
 </g></VocabSvgCanvas>
}
