import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#46554c',paper='#efe5d2',tint='#d5c4a3',green='#7b9482',pale='#c8d3bd',clay='#aa856b'
const s={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
function Label({x,y,children,size=13,weight=650,center=false}){
 return <text x={x} y={y} fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight} textAnchor={center?'middle':'start'}>{children}</text>
}
function Room(){
 return <>
  <rect width="304" height="192" fill={paper}/>
  <path d="M0 144h304v48H0Z" fill={tint}/>
  <path d="M0 144h304m-304 24h304" fill="none" stroke="#baa883" strokeWidth="1.65"/>
 </>
}
function LittleBook({x,y,paused=false}){
 return <g transform={`translate(${x} ${y})`} {...s}>
  <path d="M-19-12q10-6 19 0 11-6 20-1V10q-13 0-20 5-8-5-19-5Z" fill={paused?'#d7c2a1':'#dce1ca'} strokeWidth="1.55"/>
  <path d="M0-12v24m-14-15 9 2m12-1 9-2" fill="none" stroke="#9c9b85" strokeWidth="1.2"/>
 </g>
}
function NewStudent(){
 return <>
  <Room/>
  <path d="M53 146V35h83v111M61 146V42h67v104" fill="none" stroke="#b0a187" strokeWidth="2"/>
  <rect x="156" y="35" width="102" height="47" rx="6" fill="#c7ccb5" stroke="#8a9987" strokeWidth="1.6"/>
  <Label x={207} y={64} center size={19}>Year 1</Label>
  <g {...s}>
   <path d="M124 111h33l11 57h-14l-8-33-6 33h-15Z" fill="#697685"/>
   <path d="M124 163h14v8h-19Zm29 0h14l8 8h-21Z" fill="#566460"/>
   <path d="M122 78h26l21 16-9 31h-41l-4-23Z" fill={green}/>
   <rect x="107" y="87" width="15" height="32" rx="5" fill={clay}/>
   <path d="M117 95q3-9 10-10" fill="none" stroke="#c3ba9d" strokeWidth="2.5"/>
   <circle cx="136" cy="61" r="19" fill="#c5987c"/>
   <path d="M118 63q-10-21 7-30 15-6 25 6 4 5 5 11-10 3-19-8-5 15-18 21Z" fill="#594b4d"/>
   <path d="M142 62h3m-2 10q4 1 8-2" fill="none" strokeWidth="1.5"/>
   <path d="M147 85q16 7 25 17l6-8" fill="none" stroke="#9b745e" strokeWidth="6.4"/>
   <path d="M176 89l17-7 11 19-17 7Z" fill="#ddd0aa" strokeWidth="1.5"/>
  </g>
 </>
}
function TimeBlocks({kind}){
 const off=kind.startsWith('take a year')
 const sem=kind==='semester'
 const labels=off?['Study','One year','Return']:sem?['Sep – Dec','Jan – May']:['Sep','Oct','Nov','Dec']
 return <>
  <Room/>
  <rect x="22" y="42" width="260" height="101" rx="9" fill="#efdfbd" stroke="#a49779" strokeWidth="1.9"/>
  <path d="M23 52q0-9 8-9h242q8 0 8 9v22H23Z" fill="#d0c3a2"/>
  <Label x={152} y={65} center size={14}>{off?'Study plan':sem?'Example school year':'One study period'}</Label>
  {labels.map((word,i)=>{
    const w=240/labels.length-7,x=32+i*(240/labels.length)
    return <g key={word}>
     <rect x={x} y="83" width={w} height="47" rx="4.4" fill={off&&i===1?'#dcc3a2':i===0||!sem?pale:'#dfd4b4'} stroke={i===0||!sem?green:'#b0a284'} strokeWidth="1.4"/>
     <Label x={x+w/2} y={104} center size={12}>{word}</Label>
     {off&&i===1?<path d={`M${x+w/2-4} 109v12m8-12v12`} fill="none" stroke="#a58167" strokeWidth="2.5" strokeLinecap="round"/>:
      <path d={`M${x+14} 116h${Math.max(15,w-28)}`} fill="none" stroke="#9aa58d" strokeWidth="1.7" strokeLinecap="round"/>}
    </g>
  })}
 </>
}
function Result(){
 return <>
  <Room/>
  <rect x="92" y="24" width="122" height="142" rx="7" fill="#eee6d3" stroke="#8c9988" strokeWidth="1.8"/>
  <Label x={106} y={47} size={15}>Assessment</Label>
  {[66,79,92].map(y=><path key={y} d={`M107 ${y}h87`} stroke="#a3a790" strokeWidth="2.1" strokeLinecap="round"/>)}
  <rect x="112" y="111" width="78" height="38" rx="6" fill="#c2d0ba" stroke="#9ba889" strokeWidth="1.3"/>
  <Label x={151} y={137} center size={21} weight={760}>96/100</Label>
  <path d="M199 127l5 5 10-13" stroke="#5c7c69" fill="none" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
 </>
}
function Rehearse(){
 return <>
  <Room/>
  {[66,151,235].map((x,i)=><g key={x}>
   <rect x={x-34} y="54" width="68" height="76" rx="6" fill={i===2?pale:'#e9dbc0'} stroke="#9e997f" strokeWidth="1.65"/>
   <LittleBook x={x} y={86}/>
   <path d={`M${x-16} 111h32m-32 7h24`} stroke="#929d85" fill="none" strokeWidth="1.55"/>
   {i<2&&<path d={`M${x+35} 92h15m-5-4 5 4-5 4`} stroke={green} fill="none" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>}
  </g>)}
 </>
}
export default function Studying24Context({kind}){
 const View=['fresher','freshman'].includes(kind)?NewStudent:
  ['semester','term','take a year off','take a year out'].includes(kind)?TimeBlocks:
   kind==='pass with flying colors'?Result:Rehearse
 return <VocabSvgCanvas bg={paper}><g data-studying24-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
