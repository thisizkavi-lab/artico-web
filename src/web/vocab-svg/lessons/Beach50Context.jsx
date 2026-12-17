import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#3d5554',blue='#6f989c',deep='#537f88',foam='#eef0d5',sand='#cbb182',skin='#c89476',coral='#ad6c56',cloth='#77948a',cream='#f3ead0',muted='#97ab91',pale='#dae4d2'
const stroke={stroke:ink,strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round'}
export const beach50Terms=Object.freeze([
 'beach','crab','ocean','sea','sand','waves','bodyboarding','surfing','shade',
 'jet ski','life preserver','life ring','snorkel and mask','flippers','surfboard',
])
function Text({x=152,y,children,size=11.8,weight=650}){
 return <text fill={ink} x={x} y={y} textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{children}</text>
}
function Coast({kind}){
 if(kind==='ocean'||kind==='sea')return <>
  <rect x="19" y="29" width="266" height="115" rx="9" fill={kind==='ocean'?deep:blue} {...stroke}/>
  {kind==='ocean'?<>
   <path d="M20 35h70q-1 20-20 25l-12 27-21 9-17 20Zm264-1h-69l-11 25 25 17 26-4 14 22 15 7Z" fill={muted} stroke={ink} strokeWidth="1.6"/>
   <path d="M126 48q-6 45 2 84m56-87q-5 40 1 89m-93-58h115m-105 29h114" fill="none" stroke="#90b1a9" strokeWidth="1.4"/>
   <path d="M70 85q77-21 155 0" stroke={foam} strokeWidth="2" strokeDasharray="4 5" fill="none"/>
   <rect x="88" y="79" width="133" height="24" rx="6" fill={cream}/><Text y={95}>Water between continents</Text>
  </>:<>
   <path d="M20 29h264v26q-42-8-59 7-33-16-55-1-38-13-56 10-41 22-34 51l-8 22H20Z" fill={muted} stroke={ink} strokeWidth="1.6"/>
   <path d="M284 143H91l25-23q66-17 109-5 21-13 59 0Z" fill={muted} stroke={ink} strokeWidth="1.6"/>
   <path d="M153 94h31m-43 10h42m15-20h27m-9 11h22" fill="none" stroke={foam} strokeWidth="1.8" strokeLinecap="round"/>
  </>}
  <Text y={175}>{kind==='ocean'?'A vast connected body of salt water':'Often smaller and partly bordered by land'}</Text>
 </>
 return <>
  <path d="M0 15h304v134H0Z" fill={blue}/>
  <path d="M0 78q48-5 94 16 46 24 109 10m-203-46q48-5 94 16 46 24 109 10m-93-54q63 25 120 11" fill="none" stroke="#aac4b5" strokeWidth="2.35" strokeLinecap="round"/>
  {kind==='waves'?<>
   <path d="M0 112q92 16 118-49 21-47 72-31-40 7-44 39 4 25 49 17 52-17 109 22v38H0Z" fill={deep} {...stroke}/>
   <path d="M52 121q53-13 72-61 17-33 54-31-45 10-38 45 15 20 48 14" stroke={foam} strokeWidth="4.2" fill="none" strokeLinecap="round"/>
   <path d="M156 66q9-8 16-1m20 8 3 3m18 0 4 3" stroke={foam} strokeWidth="3" fill="none" strokeLinecap="round"/>
  </>:<>
   <path d="M0 93q64 0 116 28 57 21 188 4v24H0Z" fill={sand} stroke={foam} strokeWidth="5"/>
   <path d="M0 112q59 2 115 26 72 19 189-3v14H0Z" fill="#dcc79c"/>
   {kind==='beach'?<>
    <path d="M84 139 64 117m-4 1 4-3 1 6" fill="none" stroke={coral} strokeWidth="2.6" strokeLinecap="round"/>
    <path d="M183 139q44 3 95-4" fill="none" stroke={coral} strokeWidth="2.5"/>
   </>:<>
    <path d="M86 132l84-42" fill="none" stroke={coral} strokeWidth="1.8" strokeDasharray="4 4"/><circle cx="189" cy="67" r="36" fill={cream} {...stroke}/>
    {[[-14,-7,7],[7,-15,6],[18,0,5],[-14,12,4],[5,7,8],[11,18,4]].map(([x,y,r])=><path key={x+y} d={`M${189+x-r} ${67+y}l${r/2} ${-r}h${r}l${r/2} ${r} ${-r} ${r}Z`} fill={sand} {...stroke}/>)}
   </>}
  </>}
  <Text y={175}>{kind==='beach'?'The strip of land at the water’s edge':kind==='sand'?'Tiny loose grains': 'Moving ridges on the surface'}</Text>
 </>
}
function Crab(){
 const segmented=[
  'M118 88 85 75 60 97 51 118','M113 98 79 92 49 116 42 138',
  'M114 108 82 110 56 129 50 145','M117 119 95 125 82 147',
 ]
 return <>
  <path d="M0 69q57-9 120-3 112 10 184-4v87H0Z" fill={sand}/>
  <path d="M0 72q57-9 120-3 112 10 184-4" stroke={foam} strokeWidth="3" fill="none"/>
  <ellipse cx="152" cy="130" rx="78" ry="14" fill="#b39c75"/>
  {[1,-1].map(d=><g key={d} transform={d===-1?'translate(304 0) scale(-1 1)':undefined}>
   {segmented.map((path,i)=><path key={i} data-crab-leg={i+1} d={path} stroke={coral} strokeWidth="5.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>)}
   <path d="M116 82 94 67 84 53" fill="none" stroke={coral} strokeWidth="9" strokeLinecap="round"/>
   <path d="M93 56q-27 6-37-11-8-11 1-25 5 12 15 14-2-5 5-18 21 10 18 30Z" fill={coral} {...stroke}/>
  </g>)}
  <path d="M107 111q-2-35 22-41 22-7 45 0 24 7 24 41-13 18-46 19-34-1-45-19Z" fill={coral} {...stroke}/>
  <path d="M135 78V59m35 18V59" fill="none" stroke={ink} strokeWidth="3"/>
  <circle cx="135" cy="59" r="5" fill={ink}/><circle cx="170" cy="59" r="5" fill={ink}/>
  <path d="M122 97q30-16 59-1m-41 9h22" fill="none" stroke="#c88d70" strokeWidth="2.6"/>
  <Text y={175}>Two claws and four pairs of walking legs</Text>
 </>
}
function Head({x,y,s=1,d=1}){
 return <g transform={`translate(${x} ${y}) scale(${s*d} ${s})`} {...stroke}>
  <ellipse rx="11" ry="13" fill={skin}/><path d="M-9 2q-7-16 6-17 15-2 16 10-5 4-11-2-4 6-11 9Z" fill="#65514a"/>
  <path d="M8 1h.9m-5 5 3-1" fill="none" strokeWidth="1"/>
 </g>
}
function WaveBase(){
 return <>
  <path d="M0 95q79-20 133 3 82 20 171-6v58H0Z" fill={blue}/>
  <path d="M0 100q79-20 133 3 82 20 171-6m-303 27q88-13 130 4 91 15 173-6" fill="none" stroke="#b3c9b7" strokeWidth="2.2"/>
 </>
}
function Board({kind}){
 const body=kind==='bodyboarding'
 if(kind==='surfboard')return <>
  <WaveBase/>
  <path d="M76 118q23-50 138-80 20-4 33 6-15 45-105 78-39 17-66-4Z" fill={cream} {...stroke}/>
  <path d="M86 119Q152 100 238 46" fill="none" stroke={coral} strokeWidth="4.5" strokeLinecap="round"/>
  <path d="M96 122q2 9 27 7l7-14" fill={aqua} {...stroke}/>
  <Text y={174}>Long, pointed board with a fin below</Text>
 </>
 return <>
  <WaveBase/>
  {body?<>
   <path d="M98 113q-2-12 17-13l99-3q18 0 18 14l-3 10-111 5q-18-1-20-13Z" fill={cream} {...stroke}/>
   <path d="M101 116l129-6" stroke={coral} strokeWidth="4.5" fill="none"/>
   <path d="M158 90q-22-1-68 13l-26-12m32 15-33 3" fill="none" stroke={cloth} strokeWidth="11" strokeLinecap="round"/>
   <path d="M79 105l-24-4m17-7-23-4" fill="none" stroke={teal} strokeWidth="5.2" strokeLinecap="round"/>
   <path d="M133 96q26-12 51-14l12 19-65 2Z" fill={coral} {...stroke}/>
   <path d="M175 93l27 10 17 0" stroke={skin} strokeWidth="7" strokeLinecap="round" fill="none"/>
   <Head x={192} y={74}/>
  </>:<>
   <path d="M77 119q46 8 169-14-23 19-100 24-43 4-69-10Z" fill={cream} {...stroke}/>
   <path d="M100 122q98 1 136-11" stroke={coral} strokeWidth="3.2" fill="none"/>
   <path d="M151 75l-25 20-11 21m40-42 25 12-5 32" fill="none" stroke={cloth} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
   <path d="M106 117h16m47 1h17" fill="none" stroke={skin} strokeWidth="5.3" strokeLinecap="round"/>
   <path d="M141 77q1-19 13-26l14 8-10 22Z" fill={coral} {...stroke}/>
   <path d="M150 61l-30-16m42 18 27-17" stroke={skin} strokeWidth="7" fill="none" strokeLinecap="round"/>
   <Head x={161} y={41} s={.95}/>
  </>}
  <Text y={175}>{body?'Lying flat on a shorter board':'Standing on a longer board'}</Text>
 </>
}
const aqua='#769e97',teal='#537f80'
function Shade(){
 return <>
  <rect y="101" width="304" height="48" fill={sand}/>
  <circle cx="51" cy="47" r="18" fill="#dcc488"/>
  <path d="M100 59q44-47 93-12l8 22q-51-9-99 15Z" fill={aqua} {...stroke}/>
  <path d="M103 83q26-17 43-23 25-4 54 9" fill="none" stroke={cream} strokeWidth="1.8"/>
  <path d="M151 62l13 77" stroke={ink} strokeWidth="2.9" />
  <path d="M123 125q68-11 111-1 13 7 3 13-32 12-111 9-14-8-3-21Z" fill="#8eaaa2" stroke={deep} strokeWidth="1.5"/>
  <path d="M61 53 105 70m-40-33 40 21M197 72l34 55m-105-53 36 55" stroke={coral} strokeWidth="1.35" strokeDasharray="4 4" fill="none"/>
  <Text x={177} y={143} size={10.8}>Direct sun is blocked here</Text>
  <Text y={175}>Protected from direct sun</Text>
 </>
}
function Floating({ring}){
 return <>
  <WaveBase/>
  {ring?<>
   <circle cx={154} cy={86} r="41" fill={cream} {...stroke}/><circle cx={154} cy={86} r="22" fill={blue} {...stroke}/>
   <path d="M135 49l10 17m28-17-9 17m21 43-16-12m-50 13 17-13" stroke={coral} strokeWidth="10" fill="none"/>
   <path d="M116 89q-31-12-47 5t-24 11" fill="none" stroke={cream} strokeWidth="3.5" strokeLinecap="round"/>
  </>:<>
   <Head x={155} y={48}/><path d="M122 133q-6-48 16-61 16-8 35 0 18 14 14 61Z" fill={cloth} {...stroke}/>
   <path d="M129 80l16-9 10 25 11-24 16 8 8 55h-69Z" fill={coral} {...stroke}/>
   <path d="M133 83v46m41-46v46m-51-20h64m-66 15h67" fill="none" stroke={cream} strokeWidth="3.9"/>
   <path d="M155 106h10v7h-10Zm-4 14h10v7h-10Z" fill={cream} {...stroke}/>
  </>}
  <Text y={175}>{ring?'A floating ring that can be thrown':'One wearable kind of flotation device'}</Text>
 </>
}
function Mask({fins}){
 return <>
  <rect x="0" y="59" width="304" height="91" fill={blue}/>
  <path d="M0 60q47-4 82 1 88 6 139-1t83 0" stroke={cream} strokeWidth="2.4" fill="none"/>
  <path d="M111 96l-48 19-14-2m51-15-33 8-10-15" stroke={skin} strokeWidth="8.5" strokeLinecap="round" fill="none"/>
  {fins&&<path d="M51 106 21 114 27 128 53 118Zm10-19L37 72 29 82l27 15Z" fill={coral} {...stroke}/>}
  <path d="M104 99q25-21 55-16l16 17-70 10Z" fill={cloth} {...stroke}/>
  <path d="M155 99q25 4 58 6" stroke={skin} strokeWidth="6.5" fill="none" strokeLinecap="round"/>
  <Head x={172} y={88} s={1.12}/>
  <path d="M164 87h22v10h-9l-3-3-5 3h-5Z" fill={aqua} {...stroke}/>
  <path d="M185 102q19 7 15-15V40" fill="none" stroke={coral} strokeWidth="4.4" strokeLinecap="round"/>
  {fins?<path d="M53 100l20-27m-19 41-13 19m-13-9-7 8" fill="none" stroke={foam} strokeWidth="1.6" strokeDasharray="4 3"/>:
   <path d="M182 91 235 81m-36-31 36-19" stroke={cream} strokeWidth="1.75" fill="none" strokeDasharray="4 3"/>}
  <Text y={175}>{fins?'The feet push more water with each kick':'Tube reaches air; mask covers eyes and nose'}</Text>
 </>
}
function Jet(){
 return <>
  <WaveBase/>
  <path d="M89 123q39-4 66-13l71-3-10 17q-46 12-107 11Z" fill={aqua} {...stroke}/>
  <path d="M133 109l21-19h30l32 16" fill={coral} {...stroke}/>
  <path d="M190 93v-17l9-1" stroke={ink} strokeWidth="2.5" fill="none"/>
  <Head x={156} y={52} s={1.02}/>
  <path d="M131 92q2-27 17-27 16-4 24 14l-7 15Z" fill={coral} {...stroke}/>
  <path d="M144 89l29 11-13 14" stroke={cloth} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M155 74q18 7 40 3" stroke={skin} strokeWidth="7" strokeLinecap="round" fill="none"/>
  <path d="M76 121q-17-5-36 3m29-16q-11-6-24-4" stroke={foam} strokeWidth="2.9" strokeLinecap="round" fill="none"/>
  <Text y={175}>A small motor-powered watercraft</Text>
 </>
}
export function Beach50Art({kind}){
 const coast=['beach','ocean','sea','sand','waves'].includes(kind)
 const board=['bodyboarding','surfing','surfboard'].includes(kind)
 return <VocabSvgCanvas bg={pale}><g data-beach50-art={kind}>
  <rect y="151" width="304" height="41" fill="#d3dcc8"/>
  {coast?<Coast kind={kind}/>:kind==='crab'?<Crab/>:board?<Board kind={kind}/>:kind==='shade'?<Shade/>:kind==='jet ski'?<Jet/>:
   ['life preserver','life ring'].includes(kind)?<Floating ring={kind==='life ring'}/>:<Mask fins={kind==='flippers'}/>}
 </g></VocabSvgCanvas>
}
