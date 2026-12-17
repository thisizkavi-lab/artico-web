import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const panel='#e9e1d2', paper='#f4eddf', ink='#46534e', rule='#788a7e',accent='#5f8277'
const skins=['#bc886b','#d2a487','#996d56','#a6755e']
const tops=['#6e8980','#84778a','#98755e','#6e8290']
function Face({x,y,i=0,size=1}){
 const skin=skins[i%4],top=tops[i%4]
 const hairs=[
  'M-11-6q-4-7 2-13 8-7 15-1 6 4 6 9-10 4-16-3-2 5-7 8Z',
  'M-12 0v-10q4-15 15-13 14 2 12 18l-3 6-2-13q-9 3-15-3-1 5-7 8Z',
  'M-13-5q-3-8 4-13 5-5 12-3 6 0 10 7l-1 7q-7 0-11-7-6 7-14 9Z',
  'M-12 4q-4-13 0-20 5-7 15-6 11 1 12 15l-3 13h-4l2-12q-2-6-7-8-6 8-12 8v11Z',
 ]
 return <g transform={`translate(${x} ${y}) scale(${size})`} stroke={ink} strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
   <path d="M-20 22q2-13 12-13H8q11 0 13 13Z" fill={top}/>
   <path d="M-4 3h8v9q-5 4-8 0Z" fill={skin}/>
   <ellipse cx="0" cy="-7" rx="12" ry="14" fill={skin}/>
   <path d={hairs[i%4]} fill="#524b50"/>
   <path d="M-5-6h1m7 0h1m-7 7q4 3 7 0" fill="none" strokeWidth=".85"/>
 </g>
}
function VisualHeading({x,y,text,active=false}){
 return <text x={x} y={y} textAnchor="middle" fill={active?accent:ink} fontFamily="system-ui,sans-serif" fontSize="15" fontWeight={active?'750':'620'}>{text}</text>
}
function Node({x,y,i,text,active=false}){
 return <g>
   <rect x={x-36} y={y-31} width="72" height={text?75:59} rx="9" fill={active?'#cad7c7':paper} stroke={active?accent:'#a9a596'} strokeWidth={active?'2.5':'1.4'}/>
   <Face x={x} y={y-2} i={i} size=".8"/>
   {text&&<VisualHeading x={x} y={y+33} text={text} active={active}/>}
 </g>
}
function FamilyPath({d,hatched=false,active=false}){
 return <path d={d} fill="none" stroke={active?accent:rule} strokeWidth={active?3.2:2.1} strokeDasharray={hatched?'3 4':undefined} strokeLinecap="round" strokeLinejoin="round"/>
}
function PairMark({x,y,wedded=false}){
 if(wedded) return <g transform={`translate(${x} ${y})`} fill="none" stroke="#897451" strokeWidth="2.1"><circle cx="-5" r="8"/><circle cx="5" r="8"/></g>
 return <path d={`M${x} ${y+6}q-11-7-7-12 4-4 7 2 4-6 8-2 3 6-8 12z`} fill="#a97968" stroke="#976859" strokeWidth="1.2"/>
}

function InLaw({pick='brother-in-law',compact=false}){
 const brother=pick==='brother-in-law'
 const nodes=brother?['Ari','Mira','Ravi']:['Mira','Ravi','Tess']
 return <>
   <FamilyPath d="M65 110h174"/>
   <FamilyPath d={brother?'M65 110h87':'M152 110h87'} hatched active/>
   <Node x={59} y={104} i={brother?1:0} text={nodes[0]}/>
   <Node x={152} y={104} i={brother?0:2} text={nodes[1]}/>
   <Node x={245} y={104} i={brother?2:3} text={nodes[2]} active/>
   <PairMark x={brother?105:199} y={109} wedded/>
   <path d={compact?'M66 65q86-58 177 0':'M65 65Q152 22 242 65'} fill="none" stroke={accent} strokeWidth="2.4" strokeDasharray="4 4"/>
   <circle cx="244" cy="66" r="4.1" fill={accent}/>
 </>
}
function Multiples({n=2}){
 const places=n===2?[106,198]:[63,152,241]
 return <>
   <rect x="132" y="26" width="40" height="31" rx="5" fill="#b29b76"/>
   <path d="M136 36h32v17h-32ZM141 24v9m22-9v9" fill="#e3d3b5" stroke="#8d7f62" strokeWidth="1.45"/>
   <path d="M143 43h3m4 0h3m5 0h3m-18 4h3m4 0h3m5 0h3" stroke="#9a8e76" strokeWidth="1.15"/>
   <FamilyPath d={`M152 58v20M${places[0]} 94V78H${places.at(-1)}v16`} active/>
   {n===3&&<FamilyPath d="M152 78v16" active/>}
   {places.map((x,i)=><Node key={x} x={x} y={125} i={i} active/>)}
   <text x="152" y="176" textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontSize="15" fontWeight="740">×{n}</text>
 </>
}
function Partners({kind}){
 const married=kind==='spouse'
 return <>
   <path d="M35 141q52-78 112-51 49-28 117 53l-7 28H43Z" fill="#e1d2b9"/>
   <FamilyPath d="M96 108h110" active/>
   <Node x={97} y={103} i={0}/>
   <Node x={207} y={103} i={1}/>
   <PairMark x={152} y={107} wedded={married}/>
   {married&&<path d="M132 31h40v33h-40Zm8 8h25m-25 6h22m-22 5h14" fill="#dfc7a4" stroke="#8f7a63" strokeWidth="1.55" strokeLinejoin="round"/>}
 </>
}
function Descriptors({kind}){
 const female=kind==='female',term=female?'F':'M'
 return <>
   <rect x="44" y="31" width="104" height="136" rx="9" fill="#dfd8c5" stroke="#a29a86" strokeWidth="1.5"/>
   <Face x={97} y={102} i={0} size="1.45"/>
   <rect x="166" y="34" width="103" height="132" rx="7" fill={paper} stroke="#a6a08e" strokeWidth="1.5"/>
   <path d="M177 55h68m-68 12h43m-43 14h63" stroke="#9a9c88" strokeWidth="2.4" strokeLinecap="round"/>
   <rect x="178" y="96" width="76" height="41" rx="5" fill="#d7e0ce" stroke="#83998a" strokeWidth="1.7"/>
   <text x="215" y="124" textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="740" fontSize="25" fill={ink}>{term}</text>
 </>
}
export default function Family20Context({kind}){
 return <VocabSvgCanvas bg={panel}><g data-family20-art={kind}>
  {['brother-in-law','sister-in-law'].includes(kind)?<InLaw pick={kind}/>
    :kind==='twins'||kind==='triplets'?<Multiples n={kind==='twins'?2:3}/>
    :['male','female'].includes(kind)?<Descriptors kind={kind}/>
    :<Partners kind={kind}/>}
 </g></VocabSvgCanvas>
}
export function Family20Inset({kind}){
 if(!['perspective','age','inLaw','partner'].includes(kind))return null
 if(kind==='inLaw') return <svg className="vft-inset" viewBox="0 22 304 135" aria-hidden="true"><InLaw compact/></svg>
 if(kind==='perspective') return <svg className="vft-inset" viewBox="0 5 304 168" aria-hidden="true">
   <FamilyPath d="M53 70h147m-12 0V43h44m-44 27v54h44" active/>
   <Node x={53} y={70} i={2} text="Ken" active/>
   <Node x={141} y={70} i={0} text="Mira"/>
   <Node x={241} y={43} i={3} text="Mika"/>
   <Node x={241} y={124} i={1} text="Lou"/>
 </svg>
 if(kind==='age')return <svg className="vft-inset" viewBox="0 19 304 157" aria-hidden="true"><Multiples/></svg>
 return <svg className="vft-inset" viewBox="0 39 304 128" aria-hidden="true"><Partners kind="partner"/></svg>
}
