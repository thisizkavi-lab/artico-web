import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#44534d',paper='#eae1ce',tan='#c7b491',green='#6c887d',blue='#718795',clay='#b08a6d'
const line={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
function Surface(){
 return <>
  <rect width="304" height="192" fill={paper}/>
  <path d="M0 143h304v49H0Z" fill="#d7c5a4"/>
  <path d="M0 143h304m-304 21h304" fill="none" stroke="#baab8d" strokeWidth="1.65"/>
  <rect x="21" y="29" width="55" height="48" rx="4" fill="#c0c2ac" stroke="#a1967d" strokeWidth="1.5"/>
  <path d="M48 32v41m-24-21h48" stroke="#eee5ca" strokeWidth="2"/>
 </>
}
function Speaker({x,y,left=false,color=green,i=0,s=.98,act='speak'}){
 const skin=['#bf8e72','#a57761','#d1a082'][i%3]
 const hair=['#55494d','#574a47','#6e524a'][i%3]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s} ${s})`}>
  <g {...line}>
   <path d="M-38 50q5-26 18-36 17-13 39-3 14 9 21 38Z" fill={color}/>
   <path d="M-6-11h14v23q-6 7-15 0Z" fill={skin}/>
   <path d="M-19-35q8-14 20-14 21-2 24 16l-2 13 5 5-7 4q-3 15-18 15-17 0-24-13-4-8 2-26Z" fill={skin}/>
   <path d="M-23-18q-8-11 0-24 10-17 28-13 17 4 21 21-16 2-25-10-8 16-21 20Z" fill={hair}/>
   <path d="M10-31h4m2 12q5 2 8 0" fill="none" strokeWidth="1.35"/>
   {act!=='listen'&&<path d="M21 16q7 14 20 15l9-7" fill="none" stroke={skin} strokeWidth="7"/>}
   {act==='listen'&&<path d="M22 29q-2-17-13-26" fill="none" stroke={skin} strokeWidth="7"/>}
  </g>
 </g>
}
function Bubble({x,y,w=109,text,tint='#f4ead0',side='left',quiet=false}){
 const tail=side==='right'?w-19:17
 return <g transform={`translate(${x} ${y})`}>
   <path d={`M7 0h${w-14}q7 0 7 7v14q0 7-7 7H${tail+8}l-5 6-3-6H7q-7 0-7-7V7q0-7 7-7Z`} fill={tint} stroke="#8d9781" strokeWidth="1.4" strokeDasharray={quiet?'3 2':undefined}/>
   <text x={w/2} y="18.5" textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontSize={text.length>17?10.5:11.6} fontWeight="650">{text}</text>
 </g>
}
function CompareSpeech({kind}){
 const accent=kind==='accent', bilingual=kind==='bilingual', fluentIn=kind==='fluent in (languages)'
 return <>
  <Surface/>
  {accent?<>
    <Speaker x={82} y={115}/><Speaker x={219} y={116} left i={1} color={blue}/>
    <Bubble x={21} y={30} w={123} text="tuh-MAH-toh"/>
    <Bubble x={161} y={33} w={123} text="tuh-MAY-toh" tint="#dce3c9" side="right"/>
    <ellipse cx="152" cy="129" rx="20" ry="15" fill="#b87868" stroke="#7f6051" strokeWidth="2"/>
    <path d="M151 114l-8 8 8-4 10 3-6-7 3-6" fill="#81927b" stroke="#637762" strokeWidth="1.2" strokeLinejoin="round"/>
  </>:bilingual||fluentIn?<>
    <Speaker x={152} y={109} i={2} color={green}/>
    <Bubble x={39} y={35} w={112} text={fluentIn?'Let me explain.':'Good morning.'}/>
    <Bubble x={160} y={50} w={105} text={fluentIn?'説明しますね。':'おはようございます'} tint="#dce3c9" side="right"/>
    {fluentIn&&<path d="M73 80h57m46 14h48" fill="none" stroke="#98ad96" strokeWidth="2.2" strokeLinecap="round"/>}
  </>:<>
    <Speaker x={86} y={116}/><Speaker x={218} y={119} left color={blue} i={1}/>
    <Bubble x={32} y={22} w={108} text="How was it?"/>
    <Bubble x={156} y={28} w={121} text="Busy, but good." tint="#dce3c9" side="right"/>
    <Bubble x={90} y={58} w={111} text="Tell me more."/>
  </>}
 </>
}
function TimeStory({kind}){
 const native=kind==='native speaker',rusty=kind==='rusty'
 const labels=native?['As a child','Years later']:rusty?['Before the break','Back after a break']:['Hears it','Uses it soon after']
 const texts=native?['おはよう！','おはよう！']:rusty?['I’ll be right there.','Uh… the word?']:['Right this way.','Right this way.']
 return <>
  <Surface/>
  {[0,1].map((i)=><g key={i} transform={`translate(${18+i*144},20)`}>
   <rect width="125" height="148" rx="7" fill={i?'#dedbc2':'#e5d9be'} stroke="#ad9e83" strokeWidth="1.45"/>
   <text x="62" y="21" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="710" fontSize="11.5" fill={ink}>{labels[i]}</text>
   <Bubble x={8} y={34} w={109} text={texts[i]} tint={i?'#e5e9cf':'#f1e2c5'} quiet={rusty&&i===1}/>
   <Speaker x={i===0?57:60} y={112} s={native&&i===0?.63:.90} i={kind==='pick something up quickly'&&i===0?1:0}
     act={kind==='pick something up quickly'&&i===0?'listen':'speak'} color={i?green:blue}/>
  </g>)}
 </>
}
function Ear({kind}){
 return <>
  <Surface/>
  <Speaker x={180} y={117} i={1} act="listen"/>
  <g transform="translate(75 111)" {...line}>
   <rect x="-26" y="-38" width="54" height="76" rx="9" fill="#859788"/>
   <path d="M-22-19h46v40h-46Z" stroke="none" fill="#dfe3cd"/>
   <path d="M-13 1h7l3-9 5 17 5-20 4 10h6" stroke="#74917e" fill="none" strokeWidth="1.7"/>
   <circle cy="30" r="3" fill="#636e60"/>
  </g>
  <path d="M108 106q34-22 55-16" fill="none" stroke="#9a9f85" strokeWidth="2.4" strokeDasharray="3 4"/>
  <Bubble x={117} y={29} w={138} text="bonjour" tint="#e2e6ce" quiet={kind==='good ear for languages'}/>
 </>
}
function Dialogue({kind}){
 const bridge=kind==='lingua franca',difficulty=kind==='language barrier',meaning=kind==='mean',accuracy=kind==='speak accurately'
 const understood=kind==='make yourself understood'
 return <>
  <Surface/>
  <Speaker x={82} y={121} color={green} i={0}/>
  <Speaker x={225} y={118} left i={1} act={difficulty||meaning?'listen':'speak'} color={blue}/>
  {bridge?<>
    <Bubble x={11} y={22} w={102} text="Bonjour" quiet/>
    <Bubble x={190} y={20} w={103} text="こんにちは" side="right" quiet/>
    <Bubble x={74} y={56} w={155} text="Let’s use English." tint="#d9e2c5"/>
  </>:difficulty?<>
    <Bubble x={18} y={27} w={111} text="Où est la gare ?"/>
    <Bubble x={167} y={41} w={117} text="I don’t understand." side="right" tint="#e3d0b6"/>
    <path d="M143 93l7 8 6-11 7 9" fill="none" stroke={clay} strokeWidth="2.2"/>
  </>:meaning?<>
    <Bubble x={19} y={31} w={111} text="‘Drowsy’?" side="left"/>
    <Bubble x={170} y={42} w={105} text="Sleepy." side="right" tint="#dee4ca"/>
  </>:accuracy?<>
    <Bubble x={21} y={28} w={118} text="She go there." quiet tint="#e5d0b4"/>
    <Bubble x={162} y={38} w={131} text="She goes there." side="right" tint="#d8e0c5"/>
    <path d="m189 58 27 0" stroke="#748e7c" strokeWidth="1.55"/>
  </>:<>
    <Bubble x={18} y={24} w={109} text={understood?'A ticket, please.':'Could you say it?'} tint="#ede2c5"/>
    <Bubble x={169} y={39} w={114} text={understood?'One ticket. Yes.':'I got it.'} side="right" tint="#dce3c9"/>
    {understood&&<g {...line}>
      <rect x="132" y="102" width="40" height="24" rx="4" fill="#d6c09a"/>
      <path d="M137 109h30m-24 7h15" stroke="#a38e70" fill="none" strokeWidth="1.5"/>
     </g>}
  </>}
 </>
}
export default function Language25Context({kind}){
 const View=['accent','bilingual','fluent','fluent in (languages)'].includes(kind)?CompareSpeech:
  ['native speaker','rusty','pick something up quickly'].includes(kind)?TimeStory:
  ['good ear for languages','have a good ear for languages'].includes(kind)?Ear:Dialogue
 return <VocabSvgCanvas bg={paper}><g data-language25-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
