import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#414c4b', paper='#eee6d7', sky='#e9e1d2', blue='#617b83',green='#688676',orange='#b08066'
const colors=[['#b57d5e','#504648',green],['#d2a385','#63554f',blue],['#986954','#594949','#a37363'],['#cb9e77','#775849','#727d86']]
const stroke={stroke:ink,strokeWidth:2,strokeLinejoin:'round',strokeLinecap:'round'}
const dark='#72695c',tile='#d7c5aa'

function Setting({place}){
 return <>
  <rect width="304" height="153" fill={sky}/>
  <path d="M0 151h304v41H0Z" fill={tile}/>
  <path d="M0 151h304M0 176h304" stroke="#b29f84" strokeWidth="1.5"/>
  {place==='room'&&<g {...stroke}>
   <rect x="20" y="29" width="61" height="48" rx="4" fill="#afad91" stroke="#9c9179"/>
   <path d="M26 35h49v35H26Z" fill="#c7cec0" stroke="none"/>
   <path d="M51 35v34m-25-16h49" stroke="#eee7d6"/>
   <path d="M217 83h58v4h-58Z" fill="#9e8b71" stroke="none"/>
   <path d="M244 82q0-22 12-14-4 2-8 13h26" fill="none" stroke="#6f8b71" strokeWidth="2.5"/>
  </g>}
  {place==='hall'&&<g fill="none" stroke="#b8aa8f" strokeWidth="2">
   <path d="M18 150V31h65v119M25 150V38h50v112"/>
   <path d="M223 27h54v53h-54zM231 55h38"/>
   <path d="M237 47h8m7 0h11m-26 16h27"/>
  </g>}
  {place==='stage'&&<>
   <path d="M0 0h52v115H0Zm252 0h52v115h-52Z" fill="#aa8b78"/>
   <path d="M11 0v110m12-110v111m11-111v113m231-113v113m13-113v113m12-113v111" stroke="#967666" strokeWidth="3"/>
   <ellipse cx="153" cy="86" rx="74" ry="63" fill="#ede5cb"/>
   <path d="M49 139h206v13H49Z" fill="#928371"/>
  </>}
 </>
}
function Person({x,y,i=0,face='right',pose='rest',look='neutral',small=1,front=false}){
 const [skin,hair,top]=colors[i%colors.length]
 const d=face==='left'?-1:1
 const poses={
  rest:[[-11,28,-15,39],[21,27,24,39]],
  open:[[-14,24,-25,18],[24,19,32,12]],
  speak:[[-11,28,-15,40],[25,22,35,6]],
  reach:[[-14,25,-15,42],[27,25,39,24]],
  point:[[-10,25,-13,40],[29,13,45,9]],
  fold:[[-6,26,12,26],[15,34,-7,34]],
  hide:[[-16,30,-24,39],[20,28,10,31]],
  steady:[[-10,22,-13,33],[16,22,18,33]],
  elbows:[[-15,32,-11,36],[22,30,19,36]],
  wait:[[-14,31,-13,41],[19,32,15,40]],
  insist:[[-13,28,-15,40],[28,7,40,-2]],
 }
 return <g transform={`translate(${x} ${y}) scale(${small*d} ${small})`}>
  <ellipse cx="0" cy="78" rx="31" ry="5.6" fill="#796c5739"/>
  <path d="M-13 40h27l2 36H6L0 55-5 76h-12Z" fill="#64706e" {...stroke}/>
  <path d="M-17 72h12l2 6h-17Zm22 0h11l5 6H5Z" fill="#4a5754" stroke={ink} strokeWidth="1"/>
  <path d="M-8 0q8 3 16 0l16 9-6 36h-36l-3-36Z" fill={top} {...stroke}/>
  <path d="M-12 3q10 8 19 4" fill="none" stroke="#bac1ab" strokeWidth="1.5"/>
  {poses[pose].map(([ex,ey,hx,hy],j)=>{
   const a=`M${j?17:-15} 12Q${ex} ${ey} ${hx} ${hy}`
   return <g key={j}><path d={a} fill="none" stroke={ink} strokeWidth="10" strokeLinecap="round"/><path d={a} fill="none" stroke={skin} strokeWidth="7.2" strokeLinecap="round"/>
    <circle cx={hx} cy={hy} r="4.1" fill={skin} stroke="#8a6654" strokeWidth="1.1"/></g>
  })}
  <path d="M-7-12h14v16q-6 6-14 0Z" fill={skin} {...stroke}/>
  <path d="M-16-26q6-15 20-13 10-1 16 10l-1 9 4 4-4 3-4 10q-10 8-24 1-8-5-8-15Z" fill={skin} {...stroke}/>
  <path d="M-17-22q-7-11 2-18 11-11 24-4 12 4 13 14-10 3-20-7-2 8-12 10l-3 8Z" fill={hair} {...stroke}/>
  <path d={look==='worried'?'M7-25l6 2m-8 3h2m0 8q6-5 10 0':look==='stern'?'M7-24l8-1m-9 6h2m1 8h7':'M8-23h2m0 12q4 3 7-1'} fill="none" stroke={ink} strokeWidth="1.55" strokeLinecap="round"/>
  {front&&<path d="M-6-23h2" fill="none" stroke={ink} strokeWidth="1.5" strokeLinecap="round"/>}
 </g>
}
function Bubble({x,y,w=66,text=null,mark='lines',flip=false}){
 return <g transform={`translate(${x} ${y})`}>
   <path d={`M8 0h${w-16}q8 0 8 8v16q0 8-8 8H${flip?17:23}l-8 7v-7H8Q0 32 0 24V8Q0 0 8 0Z`} fill="#faf1df" stroke="#827d6c" strokeWidth="1.4"/>
   {text?<text x={w/2} y="19" textAnchor="middle" fontFamily="system-ui" fontSize="12" fontWeight="600" fill="#4c5350">{text}</text>:
    mark==='question'?<path d={`M${w/2-6} 10q2-5 8-4 8 2 4 7l-6 3v4m0 4v1`} stroke={ink} strokeWidth="2.2" fill="none" strokeLinecap="round"/>:
    mark==='interruption'?<path d={`M11 14h9l2-4 7 10 6-10 6 7h${w-50}`} fill="none" stroke="#a47765" strokeWidth="2"/>:
    <path d={`M12 12h${w-23}M12 19h${Math.min(26,w-24)}`} stroke="#7b9687" strokeWidth="2" strokeLinecap="round"/>}
 </g>
}
function SquareAgenda({x,y,closed=false}){
 return <g transform={`translate(${x} ${y}) rotate(-18)`} {...stroke}>
  <rect x="-12" y="-14" width="24" height="29" rx="2.7" fill={closed?'#715d66':'#ddc69e'} strokeWidth="1.6"/>
  <path d={closed?'M-7 11v-20m3 15H7':'M-6-6h12M-6 0h12m-12 6H2'} fill="none" stroke="#a99177" strokeWidth="1.2"/>
 </g>
}
function LeaseChair({x,y}){
 return <g transform={`translate(${x} ${y})`} {...stroke}>
  <path d="M0-1h24v-23h15V4H0Z" fill="#b09577"/>
  <path d="M3 2v20m33-20v20" fill="none" strokeWidth="2.7"/>
 </g>
}
function Welcome({kind}){
 const open=kind==='approachable'
 const hidden=kind==='secretive'
 const outgoing=kind==='outgoing'
 const talk=kind==='talkative'
 return <>
  <Setting place="hall"/>
  {hidden?<>
   <Person x={230} y={100} i={2} face="left" pose="rest"/>
   <Person x={80} y={100} i={1} pose="speak"/>
   <SquareAgenda x={148} y={134} closed/>
   <Person x={174} y={100} i={0} pose="hide" look="stern"/>
   <Bubble x={75} y={34} w={57} mark="question"/>
   <path d="M156 130l-9 11 13 7" fill="none" stroke="#a38272" strokeWidth="1.5"/>
   </>:outgoing?<>
   <Person x={242} y={100} i={2} pose="open" face="left"/>
   <Person x={58} y={100} i={1} pose="speak"/>
   <Person x={148} y={94} i={0} pose="open"/>
   <Bubble x={110} y={34} w={84} text="Hi, everyone!"/>
   </>:talk?<>
   <Person x={215} y={100} i={2} face="left"/>
   <Person x={92} y={100} i={0} pose="open"/>
   <Bubble x={38} y={24} w={53}/><Bubble x={95} y={11} w={56}/><Bubble x={155} y={21} w={58}/>
   </>:<>
   <LeaseChair x={161} y={129}/>
   <Person x={83} y={99} i={1} pose={open?'speak':'rest'} look={open?'neutral':'worried'}/>
   <Person x={207} y={92} i={0} face={open?'left':'right'} pose={open?'open':'fold'} look={open?'neutral':'stern'}/>
   {open?<Bubble x={182} y={26} w={87} text="Need a hand?"/>:<Bubble x={55} y={35} w={60} mark="question"/>}
  </>}
 </>
}
function Mug({x,y,breaks}){
 return <g transform={`translate(${x} ${y})`} {...stroke}>
  {breaks?<path d="M-13 4 -6-5 0 2-3 10h-10Zm20-8 7 3-2 8-5-3Zm-2 15 5 1 4-3 3 4" fill="#b68269" strokeWidth="1.3"/>:
    <path d="M-10-13H9v15q-1 10-11 10-8 0-8-9ZM9-11q16-2 12 8-3 4-12 4" fill="#c89880" strokeWidth="1.4"/>}
 </g>
}
function Truth({kind}){
 const honest=kind==='honest'
 return <>
  <Setting place="room"/>
  <g>
   <rect x="23" y="41" width="76" height="95" rx="6" fill="#e7d8bd" stroke="#a89880" strokeWidth="1.9"/>
   <Person x={52} y={80} i={0} small={.64} pose="reach"/>
   <Mug x={80} y={102}/>
   <path d="M79 103v15" stroke="#a27966" strokeDasharray="3 3"/>
  </g>
  <Person x={148} y={102} i={0} pose={honest?'speak':'hide'} look={honest?'worried':'stern'}/>
  <Person x={243} y={100} i={1} face="left" pose="steady"/>
  <Mug x={193} y={178} breaks/>
  <Bubble x={111} y={36} w={honest?101:84} text={honest?'I broke it.':'Not me.'}/>
 </>
}
function Papers({x,y}){
 return <g transform={`translate(${x} ${y})`} {...stroke}>
  <path d="M-14-11h24v19h-24Z" transform="rotate(-20)" fill="#e0ccb0" strokeWidth="1"/>
  <path d="M-10-11h25v23h-25Z" transform="rotate(8)" fill="#f1e9d5" strokeWidth="1"/>
  <path d="M-5-6H9m-14 6h11m-11 6h9" stroke="#879886" strokeWidth="1.15"/>
 </g>
}
function Exchange({kind}){
 const flags={confident:['speak','open','Got an idea.','lines'],arrogant:['point','fold','Only mine counts.','lines'],
   polite:['open','reach','After you.','lines'],rude:['insist','rest','Move!','interruption'],
   sensitive:['open','rest','Are you okay?','lines'],insensitive:['point','rest','Get over it.','interruption'],
   mature:['open','speak','Let’s sort it out.','lines'],immature:['fold','rest','I’m done!','interruption'],
   reasonable:['open','speak','Let’s split it.','lines'],unreasonable:['point','rest','I want all of it.','interruption']}
 const [left,right,lines,mark]=flags[kind]
 const hard=['arrogant','immature','unreasonable','rude','insensitive'].includes(kind)
 const emotional=['sensitive','insensitive'].includes(kind)
 return <>
  <Setting place={kind==='polite'||kind==='rude'?'hall':'room'}/>
  {(!['polite','rude'].includes(kind)&&!emotional)&&<Papers x={155} y={158}/>}
  <Person x={98} y={98} i={0} pose={left} look={hard?'stern':'neutral'}/>
  <Person x={203} y={103} i={1} face="left" pose={right} look={hard||emotional?'worried':'neutral'}/>
  <Bubble x={73} y={25} w={kind==='arrogant'?122:110} text={lines} mark={mark}/>
  {(hard||emotional)&&<path d="M195 52l6 8m-17-4 7 7" stroke="#aa8975" strokeWidth="2" strokeLinecap="round"/>}
 </>
}
function Queue({kind}){
 const waiting=kind.startsWith('patient')
 return <>
  <Setting place="hall"/>
  <rect x="211" y="76" width="81" height="34" rx="5" fill="#a3a789" stroke="#8c866f" strokeWidth="1.7"/>
  <path d="M217 80h69v25h-69Z" fill="#dce0c8"/>
  <path d="M202 118h102v14H202Z" fill="#9b8b72"/>
  <Person x={181} y={103} i={2} pose="rest" small=".76"/>
  <Person x={122} y={105} i={1} pose="rest" small=".84"/>
  <Person x={57} y={103} i={0} pose={waiting?'wait':'insist'} look={waiting?'neutral':'stern'}/>
  <g transform="translate(102 45)" {...stroke}><circle r="16" fill="#f6efda"/><path d="M0-10V0l5 4" fill="none" strokeWidth="1.7"/></g>
  {waiting?<SquareAgenda x={73} y={143}/>:<Bubble x={30} y={28} w={63} text="Still?!"/>}
 </>
}
function Lectern({kind}){
 const brave=kind==='brave'
 return <>
  <Setting place="stage"/>
  <Person x={148} y={70} i={0} pose={brave?'speak':'elbows'} look="worried" front small=".91"/>
  <path d="M113 105h75l-8 12v34h-54v-34Z" fill="#a68c6e" {...stroke}/>
  <path d="M117 107h68" stroke="#d8c7a5" strokeWidth="2"/>
  <path d="M126 97l19-9 10 8-20 8Z" fill="#e4dbc4" stroke="#8c8776" strokeWidth="1.3"/>
  {brave?<Bubble x={179} y={36} w={88} text="I’ll go first."/>:
   <path d="M123 91l-9-8m7 12-9 1m7 3-7 5" stroke="#a38572" strokeWidth="1.7" strokeLinecap="round"/>}
  <g fill="#676866" stroke={ink} strokeWidth="1.5">
   {[56,100,211,257].map((x,i)=><path key={x} d={`M${x-19} 192q2-20 12-23-7-7-1-14 7-8 16-4 8 4 4 12l-4 6q11 3 14 23Z`} transform={`translate(0 ${i%2?3:0})`}/>)}
  </g>
 </>
}
export default function Personality18Context({kind}){
 const View=['approachable','unapproachable','secretive','outgoing','talkative'].includes(kind)?Welcome
  : ['honest','dishonest'].includes(kind)?Truth
  : ['patient','patient / patient (personality trait) (adjective)','impatient'].includes(kind)?Queue
  : ['brave','nervous'].includes(kind)?Lectern:Exchange
 return <VocabSvgCanvas bg={paper}><g data-personality-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
