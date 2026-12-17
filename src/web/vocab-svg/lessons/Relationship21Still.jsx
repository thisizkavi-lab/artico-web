import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#48534d', green='#6e8980', blue='#6c8290', clay='#b78e75', skin='#c18f71', hair='#524649'
const s={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
function Figure({x,y,h=1,mirror=false,tone=green,action='talk',kind=0}){
 const tint=kind===1?'#9e7059':kind===2?'#d3a587':skin
 const wrist=action==='talk'?[31,7]:action==='block'?[33,0]:action==='point'?[38,17]:action==='book'?[20,30]:[18,29]
 return <g transform={`translate(${x} ${y}) scale(${mirror?-h:h} ${h})`} {...s}>
   <ellipse cx="2" cy="69" rx="29" ry="5" fill="#857a603a" stroke="none"/>
   <path d="M-12 28h28l3 39H6L2 44-4 67h-16Z" fill="#657474"/>
   <path d="M-20 63h15l4 7h-22ZM6 63h13l7 7H6Z" fill="#4c5f58" strokeWidth="1.4"/>
   <path d="M-8-7h14l20 15-7 29h-37l-7-29Z" fill={tone}/>
   <path d="M-18 10q-3 16-1 23" fill="none" stroke={tint} strokeWidth="7.5"/>
   <path d={`M17 5Q29 17 ${wrist}`} fill="none" strokeWidth="10"/>
   <path d={`M17 5Q29 17 ${wrist}`} fill="none" stroke={tint} strokeWidth="7"/>
   <circle cx={wrist[0]} cy={wrist[1]} r="4.2" fill={tint} strokeWidth="1.05"/>
   <path d="M-6-24h13v19q-6 6-13 0Z" fill={tint}/>
   <ellipse cx="0" cy="-26" rx="17" ry="23" fill={tint}/>
   <path d="M-18-21q-5-10 0-20 9-15 26-6 10 3 12 17-13 3-23-8-6 14-12 16Z" fill={kind===2?'#705750':hair}/>
   <path d={action==='rest'||action==='block'?'M7-30h3m-2 15h7':'M7-30h3m-3 14q4 3 9-1'} fill="none" strokeWidth="1.4"/>
 </g>
}
function Place({meeting=false}){
 return <>
  <rect width="304" height="192" fill={meeting?'#e7decb':'#e9dec9'}/>
  <path d="M0 138h304v54H0Z" fill="#c9b693"/>
  <path d="M0 139h304M0 165h304" stroke="#ab987b" fill="none" strokeWidth="1.75"/>
  <rect x={meeting?25:212} y="29" width="64" height="51" rx="4" fill="#b8b69d" stroke="#a09378" strokeWidth="1.65"/>
  <path d={meeting?'M29 52h55m-29-20v43':'M217 54h54m-27-21v45'} stroke="#e2dbc6" strokeWidth="2" fill="none"/>
 </>
}
function Speak({x,y,w,text}){
 return <g transform={`translate(${x} ${y})`}>
   <path d={`M8 0h${w-16}q8 0 8 8v16q0 6-8 6H29l-7 8-3-8H8q-8 0-8-6V8q0-8 8-8Z`} fill="#f3e8d1" stroke="#9a8f78" strokeWidth="1.4"/>
   <text x={w/2} y="19" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="11.4" fontWeight="640" fill="#44514b">{text}</text>
 </g>
}
function Table({x,y,w}){
 return <g {...s}><path d={`M${x+11} ${y+7}v31m${w-23} 0v-31`} stroke="#8a785f" strokeWidth="3.5" fill="none"/>
  <rect x={x} y={y} width={w} height="8" rx="3" fill="#a58b6f" stroke="#7b715e"/></g>
}
function Book({x,y,closed=false}){
 return <g transform={`translate(${x} ${y})`} {...s}>
  {closed?<rect x="-16" y="-10" width="32" height="21" rx="3" fill="#d6be95"/>:
   <path d="M-24-9q12-5 24 2 12-6 24-1V8q-12-3-24 2-12-5-24-2Z" fill="#e8d8b7" strokeWidth="1.5"/>}
  <path d="M0-7V9m-18-14 12 3m12 1 12-2" stroke="#96876f" strokeWidth="1.3" fill="none"/>
 </g>
}
function Care({kind}){
 const reading=kind.startsWith('bring someone')
 return <>
   <Place meeting={reading}/>
   <Figure x={reading?87:90} y={103} kind={1} tone={blue} action="book"/>
   <Figure x={211} y={reading?126:110} h={reading?.62:.82} mirror kind={2} tone={clay} action={reading?'book':'point'}/>
   <Table x={83} y={135} w={135}/>
   <Book x={152} y={128}/>
   {reading?<Speak x={103} y={34} w={89} text="One more page?"/>:<Speak x={171} y={49} w={101} text="Show me again."/>}
 </>
}
function AOne({kind}){
 const split=kind.startsWith('break up')
 const argument=kind==='fall out with someone'
 const support=kind==='stick up for someone'
 const boundary=kind==='put your foot down'
 const agree=kind==='see eye to eye with someone'
 const cue=split?'I want to end this.':argument?'That wasn’t fair.':support?'Let them finish.':
  boundary?'No, not tonight.':agree?'I agree.':kind==='click with someone'?'You too?':'I’m lucky to know you.'
 return <>
   <Place meeting={support||agree||kind==='click with someone'}/>
   <Figure x={support?145:89} y={105} kind={0} tone={green} action={support||boundary?'block':argument?'point':'talk'}/>
   <Figure x={support?241:214} y={108} mirror={!argument} kind={2} tone={blue} action={argument?'rest':agree?'talk':'rest'}/>
   {support&&<Figure x={69} y={109} kind={1} tone={clay} action="rest" h=".8"/>}
   {(split||argument||agree||kind==='click with someone')&&<Table x={133} y={139} w={41}/>}
   {agree&&<g fill="#a6ad91" stroke={ink} strokeWidth="1.2">
     <path d="M125 125h14v12h-14zm36 0h14v12h-14z"/>
     <path d="m127 129 3 3 6-5m27 2 3 3 6-5" fill="none" stroke="#486f5f"/>
   </g>}
   <Speak x={support?129:110} y={30} w={128} text={cue}/>
 </>
}
export default function Relationship21Still({kind}){
 const View=kind.startsWith('bring someone')||kind==='look up to someone'?Care:AOne
 return <VocabSvgCanvas bg="#ebe0cd"><g data-relationship21-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
