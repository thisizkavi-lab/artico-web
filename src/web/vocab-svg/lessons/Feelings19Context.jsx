import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#414b47',skin='#c59272',hair='#5b4b4d',blue='#628178',tone='#e9dfcf',floor='#d2bfa2'
const stroke={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
function Ground({dark=false}){
 return <>
  <rect width="304" height="192" fill={dark?'#56676b':tone}/>
  <path d="M0 143h304v49H0Z" fill={dark?'#6b746a':floor}/>
  <path d="M0 143h304m-304 30h304" fill="none" stroke={dark?'#535e56':'#bcaa8d'} strokeWidth="1.4"/>
 </>
}
function Portrait({x=109,y=67,look='low',torso='rest',flip=false,scale=1,lean=0,bust=false,seated=false}){
 const eyes={low:'M-13 0l7 2m15 0h5m-18 14q7-5 13 0',alone:'M-13-1h6m12 0h6m-16 16q7-4 13 0',
  mad:'M-13-5l7 4m15 0 6-4m-14 21h11',angry:'M-16-6l11 6m14 0 10-7m-20 23 13-2',
  furious:'M-16-8l11 7m15 0 11-8m-22 29q6-13 15-5v5Z',
  tense:'M-14-7  -6-9m13 1 8 2m-24 9h2m16-1h2m-14 12q7-4 12 1',
  worried:'M-15-5l9-4m13 0 8 4m-28 7h3m18 0h3m-14 12q7-6 14 1',
  afraid:'M-15-8l9-2m13 0 8 3m-28 8h4m16 0h4m-13 17q5-10 10 0Z',
  happy:'M-14 0q4-4 8 0m13 0q4-4 8 0m-20 13q9 8 18-2',
  astonished:'M-15-9q4-3 9-2m12 0q5-1 10 3m-29 11h4m16-1h4m-15 15q2-5 7-4 4 4 0 7Z',
  amazed:'M-15-8  -6-10m12-1 10 3m-29 11h4m16-1h4m-15 12q7 9 16 0',
  shocked:'M-16-10l9-2m12 1 12 2m-29 13h3m13 0h3m-11 14q0-10 6-9 7 1 5 10Z',
  tired:'M-16 2q5 3 9 1m12 1q6 1 10-1m-20 15q7-3 12-1',
  bored:'M-14 1h7m14 0h6m-16 17h13',
 }[look]
 const arms={rest:[[-18,44,-26,67],[23,49,30,66]],open:[[-25,50,-44,43],[27,47,47,36]],fold:[[-19,46,9,47],[24,57,-9,57]],
  brace:[[-23,41,-14,19],[25,42,20,26]],point:[[-19,48,-26,70],[38,37,56,31]],
  clenched:[[-28,52,-35,48],[26,50,35,44]],hold:[[-18,44,-8,61],[27,47,18,60]],
  head:[[-19,47,-26,49],[17,44,14,20]],floor:[[-15,43,-19,54],[25,44,30,58]]
 }[torso]
 return <g transform={`translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})`} {...stroke}>
  {!bust&&<g>
   {seated?<>
     <path d="M-12 71h38l6 16 15 6-9 13-30-12-4 15H-10Z" fill="#687771"/>
     <path d="M7 105l7 8h-27l2-8Zm34-6 13 7-3 6-16-4Z" fill="#4e625a"/>
   </>:<>
     <ellipse cx="6" cy="113" rx="37" ry="4.5" fill="#675e5036" stroke="none"/>
     <path d="M-14 71h37l-2 42H8L4 88-4 113h-14Z" fill="#687771"/>
     <path d="M-17 108h13l4 6h-23Zm25 0h12l9 6H7Z" fill="#4e625a" strokeWidth="1.35"/>
   </>}
  </g>}
  <g transform={`rotate(${lean} 0 72)`}>
   <path d="M-25 81q8-49 17-53h20q17 5 28 53Z" fill={blue}/>
   <path d="M-7 17h15v13q-2 7-9 5l-5-4Z" fill={skin}/>
   <ellipse cx="-19" cy="2" rx="6" ry="8" fill={skin}/>
   <path d="M-17-15q5-14 19-13 19 1 22 17l-1 17Q19 26 5 25-11 24-17 9Z" fill={skin}/>
   <path d="M-19-1q-7-16 1-25 15-19 32-7 8 6 10 17-14 3-25-9-6 8-15 15l-1 9Z" fill={hair}/>
   <path d={eyes} fill="none" strokeWidth="1.75"/>
   {arms.map(([ex,ey,hx,hy],i)=>{
     const a=`M${i?22:-14} 37Q${ex} ${ey} ${hx} ${hy}`
     return <g key={i}><path d={a} stroke={ink} strokeWidth="13" fill="none"/><path d={a} stroke={skin} strokeWidth="10" fill="none"/><ellipse cx={hx} cy={hy} rx="6.5" ry="5" fill={skin} stroke="#956b56" strokeWidth="1"/></g>
   })}
  </g>
 </g>
}
function Speech({x,y,w,text}){
 return <g transform={`translate(${x} ${y})`}>
   <path d={`M7 0h${w-14}q7 0 7 7v16q0 7-7 7H18l-8 9v-9H7q-7 0-7-7V7q0-7 7-7Z`} fill="#f4ecda" stroke="#8e816d" strokeWidth="1.35"/>
   <text x={w/2} y="19" textAnchor="middle" fill="#424d48" fontSize="12" fontWeight="600" fontFamily="system-ui">{text}</text>
 </g>
}
function Desk({x=81,y=129,w=181}){
 return <g {...stroke}>
  <path d={`M${x+12} ${y+8}l-6 41m${w-27} 0-7-42`} fill="none" stroke="#796f61" strokeWidth="4"/>
  <rect x={x} y={y} width={w} height="11" rx="2.9" fill="#ad9675"/>
 </g>
}
function Phone({x,y,light=false}){
 return <g transform={`translate(${x} ${y}) rotate(8)`} {...stroke}>
  <rect x="-12" y="-21" width="24" height="40" rx="4" fill="#505c59" strokeWidth="1.4"/>
  <rect x="-9" y="-17" width="18" height="29" rx="1.2" fill={light?'#eee5c9':'#afc0ad'} stroke="none"/>
  <path d="M-6-9h11m-12 5h9m-9 5h13" stroke="#818e7c" strokeWidth="1.3"/>
  <path d="M-2 15h4" stroke="#c5c5a8" strokeWidth="1.3"/>
 </g>
}
function Calendar({x,y}){
 return <g transform={`translate(${x} ${y})`} {...stroke}>
  <rect width="63" height="54" rx="5" fill="#e3d4b8" stroke="#a3947e" strokeWidth="1.5"/>
  <path d="M3 6h57v11H3Z" fill="#7f9586" stroke="none"/>
  {[0,1,2].map(i=><path key={i} d={`M11 ${25+i*10}h5m13 0h5m13 0h5`} stroke="#aaa18e" strokeWidth="3"/>)}
 </g>
}
function Boards({kind}){
 const moods=kind==='moods'
 const val=moods?['low','happy','bored']:['happy','astonished','low']
 return <>
   <rect x="13" y="23" width="278" height="146" rx="8" fill="#e4d7be"/>
   {val.map((look,i)=><g key={i} transform={`translate(${21+i*89} 33)`}>
    <rect width="84" height="124" rx="5" fill={['#dbd4c4','#eae0c1','#d1c7b6'][i]}/>
    {moods?<g fill="none" stroke="#879185" strokeWidth="1.4">
      <circle cx="62" cy="20" r="11"/><path d={i===0?'M62 14v6l4 3':i===1?'M62 14v6h-5':'M62 13v7l-5 3'}/>
     </g>:<Phone x={65} y={35} light={i===0}/>}
    <Portrait x={35} y={58} look={look} torso={i===1?'open':'rest'} scale=".67" bust/>
   </g>)}
   <path d="M43 174h213" stroke="#b1a18a" strokeWidth="1.7" strokeLinecap="round"/>
 </>
}
function Anger({kind}){
 const high=kind==='furious',mad=kind==='mad'
 return <>
  <Ground/>
  <Desk x={104} y={123} w={174}/>
  <path d="M138 115l50 5 8 15-61-5Z" fill="#e8dec2" stroke="#958974" strokeWidth="1.5"/>
  <path d="M155 119q29-12 42-4 10 6-6 10-19 5-47 1Z" fill="#76929a" opacity=".67"/>
  <path d="M207 119l15-5 6 12-14 8Z" fill="#c78e75" stroke="#826957" strokeWidth="1.7"/>
  <path d="M180 127l17 3m-44-3 11-5" fill="none" stroke="#65818a" strokeWidth="2"/>
  <Portrait x={80} y={68} look={kind} torso={high?'clenched':mad?'fold':'point'}/>
  <Speech x={119} y={24} w={high?117:102} text={high?'I asked twice!':mad?'Seriously?':'I’m not okay.'}/>
 </>
}
function Low({kind}){
 const down=kind==='depressed',lonely=kind==='lonely',disappointed=kind==='disappointed'
 return <>
  <Ground/>
  {lonely?<>
   <path d="M183 107h89v14h-89Zm10 13v21m70-21v21" fill="#ad9474" {...stroke}/>
   <path d="M182 102v20m61-20v20" fill="none" stroke="#8c7e6a" strokeWidth="1.4"/>
   <Desk x={117} y={129} w={164}/>
   <path d="M152 126h25v-15h-19l-6 15Zm49 0h24v-15h-19l-5 15Z" fill="#b6856c" stroke="#92735e" strokeWidth="1.5"/>
   <Portrait x={94} y={79} look="alone" torso="hold" lean={4} seated/>
  </>:down?<>
   <Calendar x={207} y={29}/>
   <path d="M40 137v-42h86v42" fill="#a9967a" stroke="#7e7766" strokeWidth="2"/>
   <Desk x={97} y={125} w={160}/>
   <path d="M158 106h24v19h-24Z" fill="#b48b76" stroke="#897464" strokeWidth="1.5"/>
   <path d="M223 121h25m-23-7h18" fill="none" stroke="#b7a78d" strokeWidth="1.6"/>
   <Portrait x={100} y={81} look="low" torso="floor" lean={11} seated/>
   <Speech x={123} y={36} w={88} text="Still low."/>
  </>:<>
   <Portrait x={94} y={72} look="low" torso="hold" lean={disappointed?7:3}/>
   {disappointed?<g>
    <rect x="183" y="61" width="81" height="64" rx="4" fill="#efe2c6" stroke="#a0937b" strokeWidth="2"/>
    <path d="M195 77h53m-53 8h45m-45 8h22" fill="none" stroke="#8f9a82" strokeWidth="2"/>
    <path d="m223 100 9 11 10-11m-10 11v-17" stroke="#a77767" fill="none" strokeWidth="2"/>
    <Speech x={121} y={26} w={103} text="I didn’t get in."/>
   </g>:<Phone x={125} y={134}/>}
  </>}
 </>
}
function Fear({kind}){
 const high=kind==='terrified'
 return <>
  <Ground dark/>
  <rect x="175" y="25" width="101" height="78" rx="2" fill="#4c6168" stroke="#aea98b" strokeWidth="5"/>
  <path d="M224 27V102m-48-38h101" stroke="#8b9c92" strokeWidth="2"/>
  <path d="M254 41 236 60l11-2-14 17 17-19-10 1Z" fill="#ddd7a6"/>
  <path d="M202 34l-12 22m76-13-10 18m-58 5-14 25m77-22-11 22" stroke="#789394" strokeWidth="2" fill="none"/>
  <path d="M15 115h106q10 0 10 11v31H15Z" fill="#a1917c" stroke="#5b5f55" strokeWidth="2"/>
  <Portrait x={high?80:115} y={high?92:73} look="afraid" torso="brace" lean={high?12:3} scale={high?".9":1} seated={high}/>
  {high&&<path d="M22 129q24-15 48 3l9 26H13Z" fill="#8d806d" stroke="#5b5f55" strokeWidth="2"/>}
 </>
}
function News({kind}){
 const amazement=kind==='amazed',harm=kind==='shocked'
 return <>
  <Ground/>
  {amazement?<>
   <path d="M173 130Q248 77 244 37" stroke="#a3997f" fill="none" strokeWidth="1.6"/>
   <ellipse cx="205" cy="88" rx="51" ry="40" fill="#ced2be"/>
   <path d="M242 57q19 1 16 18-3 19-34 31l-34 8q-23 7-37-4-11-8-20-7l-4-10 17 2 13-10q3 13 22 13 29-2 36-17 2-12 25-24Z" fill="#7d9892" stroke="#526c66" strokeWidth="1.6"/>
   <path d="M208 98q-7 10-12 15 15 0 21-11" fill="#789488" stroke="#526c66" strokeWidth="1.2"/>
   <circle cx="247" cy="73" r="2.2" fill={ink}/>
   <Portrait x={73} y={76} look="amazed" torso="open" scale=".95"/>
  </>:harm?<>
   <Desk x={134} y={130} w={130}/>
   <path d="M171 113q0-18 15-19l9 14-6 12Zm22-19 16 3 4 19-18 2 3-9Zm-4 32 9 2 8-5m-18 1-7 3" fill="#ad826b" stroke="#7e6d60" strokeWidth="2"/>
   <path d="M153 105h72l15 12-5 12h-77Z" fill="none" stroke="#a4937a" strokeWidth="2"/>
   <Portrait x={103} y={75} look="shocked" torso="brace" scale=".95"/>
  </>:<>
   <Portrait x={100} y={78} look="astonished" torso="hold" scale=".94"/>
   <Phone x={135} y={135} light/>
   <Speech x={154} y={45} w={101} text="You’re here!"/>
   <path d="M222 95h48v46h-48Z" fill="none" stroke="#a39a84" strokeWidth="2"/>
   <path d="M245 103v30m-19-16h41" stroke="#a39a84" strokeWidth="1.8"/>
  </>}
 </>
}
function Energy({kind}){
 const done=kind==='exhausted'
 return <>
  <Ground/>
  <Desk x={112} y={128} w={156}/>
  <path d="M192 127h54v-8h-54Zm4-9h49v-7h-49Zm-8-8h53v-8h-53Zm4-9h47v-8h-47Z" fill="#b49172" stroke="#7b7362" strokeWidth="1.6"/>
  <path d="M197 96h36m-37 10h40m-35 7h40m-41 11h44" fill="none" stroke="#e0ceb1"/>
  <Portrait x={116} y={done?102:77} look="tired" torso={done?'floor':'hold'} lean={done?29:6} scale={done?".83":1} seated={done}/>
  {done?<path d="M83 137h-26v16h25Z" fill="#a4977a" stroke="#767061" strokeWidth="1.5"/>:
    <path d="M124 119h27v12h-27Z" fill="#af8970" stroke="#826f60" strokeWidth="1.5"/>}
 </>
}
export default function Feelings19Context({kind}){
 const View=['moods','feelings'].includes(kind)?Boards:['angry','mad','furious'].includes(kind)?Anger:
  ['depressed','lonely','sad','disappointed'].includes(kind)?Low:
  ['scared','frightened','terrified'].includes(kind)?Fear:
  ['shocked','surprised','amazed'].includes(kind)?News:Energy
 return <VocabSvgCanvas bg={tone}><g data-feelings19-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
