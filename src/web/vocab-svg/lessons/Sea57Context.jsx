import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#294d54',water='#dcebe6',bottom='#bdd5ca',mid='#809e9f',deep='#587b85',
 light='#d7dfd4',cream='#f1e7cf',sand='#a2907a',warm='#ab6b56',peach='#d79a7d'
const line={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
const whales=['blue whale','humpback whale','sperm whale','dolphin','porpoise']
const shore=['sea lion','seal']
const anatomy=['fin','gill','scale (fish)']
const reef=['anemone','coral','reef','ray']
export const sea57Terms=Object.freeze([...whales,...shore,...anatomy,...reef])
const captions={
 'blue whale':'Long blue-gray body; small fin far back','humpback whale':'Long flippers and bumps along the head',
 'sperm whale':'Block-shaped head and narrow lower jaw','dolphin':'Bottle-shaped snout and curved fin',
 'porpoise':'Blunt face and triangular fin here','sea lion':'Visible little ear flap and long front flipper',
 'seal':'No outer ear flap; short front flipper','fin':'A flat blade helps the fish steer or balance',
 'gill':'Covered structures take oxygen from water','scale (fish)':'Overlapping plates help protect the skin',
 'ray':'A flat body and wide, winglike fins','anemone':'One attached animal with soft tentacles',
 'coral':'Tiny animals in a living colony','reef':'A shallow ridge; this one is made by colonies',
}
const tail='M33 98Q22 82 9 79q5 13 14 21-10 8-14 20 15-2 24-14l21-3v-5Z'
const tints=['#8eaeac','#a1b8b3','#b5c8c0']
function SeaBed({shoreline=false,shelf=false}){
 return <>
  {shoreline?<><path d="M0 86 53 79 103 80 155 92 218 85 304 90v66H0Z" fill="#b2cec8"/><path d="M0 137 58 112 123 119 186 112 248 124 304 144v11H0Z" fill="#c7ba9e"/><path d="m19 139 48-18 45 13 42-4m31 14 38-12 43 9" fill="none" stroke="#a3977e" strokeWidth="1.4"/></>:<>
   <path d="M0 24Q89 32 161 23T304 26v27Q234 43 182 51 94 57 0 48Z" fill="#ecf3ec"/>
   <path d="M0 38q95 8 162 0t142 1M31 65q31 3 67 0m136-7 45 2M12 114q26 3 46-1m176 22 56-3" fill="none" stroke="#a4c0b7" strokeWidth="1.5" opacity=".8"/>
   {shelf&&<path d="M0 141Q95 134 167 141t137-4v18H0Z" fill={bottom}/>}
  </>}
 </>
}
function MarineMammal({kind}){
 const blue=kind==='blue whale',hump=kind==='humpback whale',sperm=kind==='sperm whale',dolphin=kind==='dolphin'
 const main=blue?'M35 99q34-25 103-34 51-8 95 4 28 7 42 23 8 8-1 15-22 15-79 19-65 3-105-9-30-9-55-11Z':
 hump?'M35 99q20-13 48-19 17-3 31-14 18-15 52-14 30 1 62 19 17 9 29 13 20 9 18 18-13 16-58 23-60 8-113-8-30-10-69-11Z':
 sperm?'M35 99Q67 73 118 69 171 38 259 48 283 50 283 75v22q-2 14-22 15l-30 2-19 10h-29l39-19q-69 35-154 9L35 107Z':
 dolphin?'M35 99Q77 64 135 66q28-11 51-9 23 0 49 11 17 12 20 22l26 6-1 5-35 2q-8 14-29 18-62 12-120-4-36-11-61-11Z':
 'M35 99Q84 61 145 64q47-12 82 1 38 15 40 27 0 17-27 25-90 24-146 1-31-9-59-11Z'
 const dorsal=blue?'M81 82 76 73q11-3 20 6Z':hump?'M96 76q4-13 11-18l14 13Z':sperm?'M102 73q9-15 23-9l10 4Z':dolphin?'M129 69q-10-25-34-26 25-16 52 22Z':'M124 67l19-25 13 23Z'
 const pectoral=blue?'M201 104q-11 19-42 35l23-33Z':hump?'M203 103q-27 31-79 46-21 6-38 2 16-12 32-19 18-11 59-28Z':sperm?'M174 110q-7 12-29 16l-16-3 19-10Z':dolphin?'M227 108q-12 22-44 33l13-29Z':'M213 110q-5 15-26 22l-5-19Z'
 const eye=hump?[240,90]:sperm?[225,94]:blue?[251,93]:dolphin?[236,89]:[242,90]
 return <>
  <SeaBed/>
  <g {...line} transform={blue?'translate(1 -1)':hump?'translate(7 5) scale(.94)':sperm?'translate(16 3) scale(.91)':'translate(6 4) scale(.94)'}>
   <path d={tail} fill={deep}/>
   <path d={dorsal} fill={sperm?'#627579':deep} data-sea57-part="dorsal"/>
   <path d={main} fill={sperm?'#849696':hump?'#668184':blue?'#7da0a6':'#85a5a3'} data-sea57-part="body"/>
   {!sperm&&<path d={blue?'M91 115q79 17 137 5 33-9 45-17-26 20-80 22-59 3-102-10Z':hump?'M88 110q88 26 176-4-25 22-77 20-59 1-99-16Z':dolphin?'M85 111q79 24 150 3l13-10-6 13q-75 20-157-6Z':'M91 113q80 25 163-11-6 16-47 22-71 10-116-11Z'} fill={light} stroke="none"/>}
   {(blue||hump)&&<path d={blue?'M231 111q-21 8-56 10m61-6q-33 12-75 9':'M238 105q-18 10-49 15m38-10q-21 9-35 12'} fill="none" stroke="#708e90" strokeWidth="1.2"/>}
   <path d={pectoral} fill={hump?'#c9d5c9':deep} data-sea57-part="flipper"/>
   {hump&&<path d="M230 73q2-5 5-2m8 6q3-4 6 0m7 5q3-3 6 0m8 7q4-2 7 1" fill="none" stroke={ink} strokeWidth="1.9"/>}
   {blue&&<path d="M72 91l18-9 13 4 16-5 10 5-7 5-14-3-17 8-11-2m48-15 20-2 16 3 11-3 8 5-18 6-20-4m35 11 14 1 9-6 11 4-13 6-13-2" fill="#a9c1bc" stroke="none" opacity=".72"/>}
   <path d={sperm?'M222 105q35 2 55-7':hump?'M250 103q14-2 22-5':dolphin?'M246 101l29-3':blue?'M254 105l17-7':'M249 105q10-3 15-8'} fill="none"/>
   <circle cx={eye[0]} cy={eye[1]} r="2.8" fill={ink} stroke="none"/>
  </g>
 </>
}
function BeachMammal({kind,uid}){
 const lion=kind==='sea lion'
 return <>
  <SeaBed shoreline/>
  <g {...line} data-sea57-part="body">
   <path d={lion?'M54 116q53-8 88-35 13-9 23-33 6-17 29-16 19-2 27 9 10 10-1 18-8 6-21 5 1 27 3 35-6 26-33 33-39 2-68 0l-30 4-21-6Z':'M54 116q12-30 42-41 38-12 91 8l12-12q5-17 26-23 17 0 29 12 11 10 6 21-6 11-17 14l-14 1q-17 25-56 31H103l-36 6-17-7Z'} fill={lion?'#a89278':'#9eaca8'}/>
   <path d={lion?'M92 107q-20-1-46 8l-15 16 5 6 34-11 30-6Z':'M86 109q-12-10-24-11l-17 2 8 10-20 7q-7 5-2 10l44-2 15-9Z'} fill={lion?'#917861':'#879d9a'}/>
   <path d={lion?'M174 86q-1 17-14 51l4 6 27-5q14-15 12-36':'M178 97q-16 7-26 22-4 9 2 13 10 4 28-8l15-11'} fill={lion?'#806e5b':'#748f8f'} data-sea57-part="flipper"/>
   <path d={lion?'M207 59q12 1 17 4m-16-8q14-3 19-2':'M247 80q18 0 26 6m-24-10 21 1'} stroke="#657a72" strokeWidth="1.2" fill="none"/>
   {lion?<path d="M182 52q-11-7-12 2 0 6 9 8Z" fill={peach} data-sea57-part="ear-flap"/>:<g fill="#748b89" stroke="none"><circle cx="92" cy="99" r="3"/><circle cx="119" cy="89" r="3.4"/><circle cx="143" cy="96" r="2.9"/><circle cx="161" cy="106" r="3.2"/><circle cx="130" cy="116" r="3.5"/><circle cx="104" cy="115" r="2.9"/></g>}
   <circle cx={lion?199:243} cy={lion?44:67} r="2.8" fill={ink} stroke="none"/>
  </g>
  <path d={lion?'M173 55l-15-12h-28':'M219 77l-17-20h-30'} fill="none" stroke={ink} strokeWidth="1.2" opacity=".8" data-sea57-part="ear-leader"/>
  {!lion&&<circle cx="219" cy="77" r="2.6" fill={ink}/>}
 </>
}
const roundedScale='M-12-10q17-8 24 1v13q-12 11-24 0Z'
function FishAnatomy({kind,uid}){
 const fin=kind==='fin',gill=kind==='gill',color=fin?'#527a76':warm
 return <>
  <SeaBed/>
  <g transform="translate(11 17) scale(.8)" {...line}>
   <path d="M67 103 29 76q-6 21 9 33-15 12-9 35l38-23Z" fill={mid}/>
   <path d="M117 84q8-19 34-35l19 33Z" fill={fin?'#6d9c92':'#b0c6bd'} data-sea57-part="dorsal"/>
   <path d="M59 112q29-28 81-34 51-7 92 14 12 6 17 16-13 21-42 28-51 13-111-5Z" fill="#a7bfba"/>
   <path d="M77 118q27 19 78 22 38 3 68-11-61 6-120-6Z" stroke="none" fill="#d5ded0"/>
   <path d="M162 111q-15 3-22 22l27-10Z" fill={fin?'#6d9c92':'#a1bcb0'}/>
   <path d="M203 88q-18 24-2 42" fill="none" data-sea57-part="gill-cover"/>
   <circle cx="228" cy="103" r="3.6" fill={ink} stroke="none"/>
   <path d="m236 111 11 1" fill="none"/>
   {fin?<circle cx="140" cy="68" r="5" stroke="none" fill={color}/>:gill?
    <path d="M198 102q-4 10 0 17" fill="none" stroke={color} strokeWidth="4" data-sea57-part="gill-marker"/>:
    <rect x="120" y="96" width="19" height="15" rx="2" fill="none" stroke={color} strokeWidth="2.5" data-sea57-part="scale-marker"/>}
  </g>
  <path d={fin?'M123 70l91 7':gill?'M170 105l42-21':'M122 100l91-21'} fill="none" stroke={color} strokeWidth="1.55" strokeDasharray="4 3"/>
  <circle cx="255" cy="78" r="37" fill="#f1f2e7" stroke={ink} strokeWidth="1.7" data-sea57-part="inset"/>
  <defs><clipPath id={`${uid}-fish-detail`}><circle cx="255" cy="78" r="34.5"/></clipPath></defs>
  <g clipPath={`url(#${uid}-fish-detail)`}>
   {fin?<g {...line}><path d="M218 100q37 10 78-2l3 19h-82Z" fill={mid}/><path d="M227 102q11-29 34-52l22 47q-23 8-56 5Z" fill="#80aaa0" data-sea57-part="isolated-fin"/><path d="m237 100 22-45m-9 47 13-36m0 32 4-22" stroke="#507c74" fill="none" strokeWidth="1.25"/></g>:
    gill?<g transform="translate(232 78)" data-sea57-part="gill-filaments">
     {[0,9,18,27].map((x)=><g key={x} transform={`translate(${x} 0)`}><path d="M0-21q14 22 0 43" fill="none" stroke={warm} strokeWidth="3.85"/>
      <path d="M0-17l7-3m-3 10 8-2m-6 10h8m-8 8 7 2m-9 6 7 3m-10 3 7 2" fill="none" stroke="#ad7867" strokeWidth="1.4"/></g>)}
    </g>:
    <g {...line} data-sea57-part="scale-plates">{[0,1,2,3,4].flatMap((y)=>[0,1,2,3].map((x)=><path key={y*4+x} d={roundedScale} transform={`translate(${224+21*x+(y%2)*10},${43+17*y})`} fill={((y===2&&x===1)?'#c98d72':tints[(x+y)%3])}/>))}</g>}
  </g>
 </>
}
const coralTwig='M0 37Q2 14-3-5m3 28q12-9 14-23m-15 10q-11-8-15-19m15 26q-13-3-20-12m30 12q17-5 22-15m-10 7q8-10 6-16'
function CoralCluster({offset=0,x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
  <path d={coralTwig} stroke={offset?'#9d755a':warm} fill="none" strokeWidth="8"/>
  {[[-3,-5],[14,0],[-16,-9],[-19,5],[31,2],[27,-5]].map(([X,Y],i)=><g key={i} transform={`translate(${X} ${Y})`}><circle r="3.2" fill="#dfb19a"/><circle r="1.3" fill="#76513e"/></g>)}
 </g>
}
function ReefExample({kind,uid}){
 return <>
  <SeaBed shelf/>
  {kind==='ray'?<g {...line} data-sea57-part="ray-disc">
   <path d="M114 112q-33 10-72 28-13 7-24 4 25-5 45-19l44-20Z" fill="#8eacaa"/>
   <path d="M91 110q9-19 31-30l63-43q19 42 39 50 19 7 48 7-31 30-67 30-50 9-114-14Z" fill="#6c9295"/>
   <path d="M92 111q55-1 80-33l12-39q7 32 18 43-29 38-96 40Z" fill="#87a8a9"/>
   {[[151,104],[164,89],[174,73],[180,97],[193,105],[216,108],[243,103]].map(([x,y])=><circle key={x} cx={x} cy={y} r="2.8" fill={light} stroke="none"/>)}
   <path d="M253 94h9m-25 9 5 2" fill="none" stroke={ink}/>
  </g>:kind==='anemone'?
   <g {...line} data-sea57-part="holdfast">
    <path d="M20 142q36-26 63-18 24-10 50-1 67-19 112 4l42 15v13H20Z" fill="#a99e88"/>
    <path d="M120 132q1-10 5-23l-2-23q29 9 67-1-5 15-3 22l7 26q-41 11-74-1Z" fill="#a9917a"/>
    <ellipse cx="157" cy="85" rx="35" ry="11" fill={sand}/>
    <g fill="none" stroke="#9a685c" strokeWidth="5.7" strokeLinecap="round" data-sea57-part="tentacles">
     <path d="M126 85q-19-9-16-29 1-11-12-14m34 39q-5-18-10-24-8-8-2-19m20 44q6-18-2-31-4-7 0-13m10 43q11-10 7-24-3-16 5-23m-2 46q10-9 13-27 1-9 9-15m-13 42q14-7 17-23 4-11 15-13m-23 39q18-4 19-17 1-9 15-11"/>
    </g>
    <path d="M151 122q12 5 25-1" fill="none" stroke="#937867"/>
   </g>:kind==='coral'?
   <>
    <path d="M22 147q55-24 132-12l56 12v8H22Z" fill={sand}/>
    <CoralCluster x={117} y={95} s={1.67}/><CoralCluster x={147} y={117} s={.75} offset={1}/>
    <path d="M139 80l74-13" fill="none" stroke={warm} strokeDasharray="4 3"/>
    <circle cx="248" cy="68" r="36" fill="#edf0e2" stroke={ink} strokeWidth="1.6"/>
    <g data-sea57-part="polyp" transform="translate(248 68)">
     {[0,60,120,180,240,300].map(a=><path key={a} d="M-3-7q-7-10-3-16 3-3 5 1l4 15Z" transform={`rotate(${a})`} fill={peach} stroke={warm} strokeWidth="1.2"/>)}
     <circle r="11" fill="#d5a184" stroke={warm}/><circle r="3.8" fill="#856553"/>
    </g>
   </>:<>
    <path d="M0 105q41-16 86-17l45-7 46-6q38-5 47 22 13 31 58 50l22 8H0Z" fill="#879d91" {...line} data-sea57-part="ridge"/>
    <path d="M0 121q89-12 148-17 51-10 75 13 25 27 58 38h-31q-20-4-40-23-25-14-73-10L0 139Z" fill="#aeb9a2" opacity=".85"/>
    <path d="M0 107q67-19 157-23l27-6q23 4 37 16" fill="none" stroke="#6a8e78" strokeWidth="4"/>
    <CoralCluster x={66} y={77} s={.52}/><CoralCluster x={121} y={68} s={.49} offset={1}/><CoralCluster x={179} y={61} s={.52}/>
    <path d="M46 45q72-5 136-9 24-1 45 7m-181-5v14m180-16v15m-71-9v23" fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round"/>
   </>}
 </>
}
export function Sea57Context({term,uid}){
 const art=whales.includes(term)?<MarineMammal kind={term}/>:shore.includes(term)?<BeachMammal kind={term}/>:anatomy.includes(term)?<FishAnatomy kind={term} uid={uid}/>:<ReefExample kind={term} uid={uid}/>
 return <VocabSvgCanvas bg={water}><g data-sea57-art={term}>
  {art}
  <path d="M0 157h304v35H0Z" fill="#edf0e5"/>
  <text x="152" y="178" textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontWeight="650" fontSize="11.7">{captions[term]}</text>
 </g></VocabSvgCanvas>
}
