import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#47554d', paper='#ece1cd', pale='#c6d0bc', green='#6e8b7f', skin='#c09476', wood='#a48e72'
const line={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
function Floor({window=true}){
 return <>
  <rect width="304" height="192" fill={paper}/>
  <path d="M0 142h304v50H0Z" fill="#d3bf9e"/>
  <path d="M0 142h304m-304 25h304" fill="none" stroke="#b9a482" strokeWidth="1.5"/>
  {window&&<g>
    <rect x="24" y="26" width="74" height="60" rx="5" fill="#adb9a6" stroke="#a4967a" strokeWidth="1.6"/>
    <path d="M60 29v55m-34-26h70" fill="none" stroke="#e8dfc2" strokeWidth="2"/>
  </g>}
 </>
}
function Person({x,y,flip=false,i=0,size=1,pose='rest'}){
 const shade=i===1?'#a77961':i===2?'#d0a583':skin, coat=i===1?'#718794':i===2?'#a38371':green
 return <g transform={`translate(${x} ${y}) scale(${flip?-size:size} ${size})`} {...line}>
  <path d="M-12 34h26l4 32H6L2 50-4 66h-14Z" fill="#687773"/>
  <path d="M-17 62h12l4 6h-21Zm23 0h12l5 6H5Z" fill="#4d625a" strokeWidth="1.3"/>
  <path d="M-7-7H8l19 16-9 33h-36l-7-33Z" fill={coat}/>
  <path d="M-8-21h17V-5q-7 5-14 0Z" fill={shade}/>
  <ellipse cx="1" cy="-31" rx="17.5" ry="22" fill={shade}/>
  <path d="M-16-23q-9-12-1-25 9-12 26-7 10 5 12 18-8-1-18-9-8 14-16 19Z" fill={i===2?'#6f5350':'#554949'}/>
  <path d="M11-35h3m-3 14q3 2 7 0" fill="none" strokeWidth="1.4"/>
  {pose==='rest'?<path d="M14 9q9 14 6 23" fill="none" stroke={shade} strokeWidth="6.4"/>:
   <path d={pose==='whisper'?'M14 12q16-6 16-26l-8-3':pose==='point'?'M15 12Q35 14 46 3':'M15 13q14 8 25 2'} fill="none" stroke={shade} strokeWidth="6.7"/>}
 </g>
}
function Words({x,y,w,text,dotted=false,thought=false}){
 return <g transform={`translate(${x} ${y})`}>
  <rect width={w} height="31" rx="7" fill={dotted?'#ead8b8':'#f3ead4'} stroke="#928d77" strokeWidth="1.45" strokeDasharray={dotted?'3 3':undefined}/>
  {thought?<g fill="#bca887"><circle cx="21" cy="35" r="2"/><circle cx="14" cy="41" r="2.5"/></g>:<path d="M16 30l4 7 8-7" fill="#f3ead4" stroke="#928d77" strokeWidth="1.25"/>}
  <text x={w/2} y="19" textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontSize={text.length>19?10.6:12} fontWeight="650">{text}</text>
 </g>
}
function CardText({x,y,txt,width=126,weight=600,fill=ink}){
 const value=txt.length>22?11:12
 return <text x={x+width/2} y={y} fill={fill} fontFamily="system-ui,sans-serif" fontSize={value} fontWeight={weight} textAnchor="middle">{txt}</text>
}
function Belief({kind}){
 const single=kind==='believe in something', firm=kind==='unshakable belief',set=kind==='set of beliefs'
 return <>
  <Floor/>
  {set?<>
   <rect x="76" y="32" width="152" height="121" rx="7" fill="#f2e5c8" stroke="#a59d82" strokeWidth="1.8"/>
   {['Be fair.','Keep learning.','Help others.'].map((txt,i)=><g key={txt}>
    <rect x="88" y={46+i*30} width="128" height="23" rx="4" fill={i===1?pale:'#e4d6b6'}/>
    <CardText x={88} y={62+i*30} txt={txt} width={128}/>
   </g>)}
  </>:firm?<>
   <Person x={79} y={111} pose="speak"/><Person x={230} y={108} flip i={1}/>
   <Words x={92} y={24} w={141} text="I still stand by it."/>
   <Words x={171} y={60} w={104} text="Even now?" dotted/>
  </>:single?<>
   <Person x={83} y={109} pose="speak"/><Person x={215} y={119} i={2} flip size=".82"/>
   <Words x={112} y={44} w={155} text="Everyone can improve." thought/>
  </>:<>
   <Person x={137} y={111} pose="rest"/>
   <Words x={34} y={26} w={105} text="Be fair." thought/>
   <Words x={151} y={33} w={125} text="Keep learning." thought/>
  </>}
 </>
}
function Plant({x=141,y=126,ruler=false}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <path d="M-23 0h46l-6 37h-34Z" fill="#a37f65"/>
  <path d="M0-2v-61m0 30q-20-2-24-15 20 1 24 15Zm0-17q24-10 27-23-20-3-27 23Z" fill="#829c78"/>
  <path d="M-6 -1H8" fill="none" stroke="#635c4d"/>
  {ruler&&<>
   <path d="M36-78h27V0H36Z" fill="#d6bd90"/>
   {Array.from({length:13},(_,i)=><path key={i} d={`M39 ${-i*73/12}h${i%6?7:15}`} fill="none" stroke="#8d8066" strokeWidth={i%6?1.1:1.6}/>)}
   {[0,6,12].map(i=><text key={i} x="59" y={3-i*73/12} textAnchor="end" fontFamily="system-ui,sans-serif" fontSize="8" fill={ink}>{i}</text>)}
   <path d="M26-73h10" fill="none" stroke="#768f7d" strokeWidth="1.65" strokeDasharray="2 2"/>
  </>}
 </g>
}
function Claims({kind}){
 const exact=kind==='fact', evidence=kind==='evidence'
 return <>
  <Floor/>
  <Plant x={evidence?134:234} y={121} ruler={exact||evidence}/>
  {evidence?<>
    <path d="M78 150l11 12 29-36m-7-8 13 11" fill="none" stroke="#8b7963" strokeWidth="3" strokeLinecap="round"/>
    <rect x="198" y="47" width="60" height="81" rx="6" fill="#eee4c8" stroke="#a39a81" strokeWidth="1.6"/>
    <path d="M207 69h36m-36 9h29m-29 10h36" fill="none" stroke="#9a9f8a" strokeWidth="1.9"/>
   </>:<>
    <Person x={86} y={112} pose="point"/>
    <Words x={116} y={30} w={164} text={exact?'It’s 12 cm tall.':kind==='opinion'?'This is my favorite.':'It needed more light.'}/>
   </>}
 </>
}
function Hint(){
 return <>
  <Floor/>
  <path d="M23 25 77 36v48L23 85Z" fill="#c6cbb2" stroke="#829583" strokeWidth="1.7"/>
  <path d="M38 43q24 4 41 2m-48 17q29 3 58 0" fill="none" stroke="#839c91" strokeWidth="1.5"/>
  <Person x={93} y={114} pose="point"/>
  <Person x={229} y={112} i={1} flip pose="rest"/>
  <Words x={108} y={27} w={112} text="It’s chilly in here."/>
 </>
}
function Signs({kind}){
 const good=kind==='good omen'
 return <>
  <Floor window={false}/>
  <path d="M169 122q42-55 107 5v16H162Z" fill="#bcb99c"/>
  {good?<g><path d="M168 111q49-79 101 0" fill="none" stroke="#b49178" strokeWidth="6"/><path d="M171 112q45-69 94 0" fill="none" stroke="#a7af8a" strokeWidth="3"/></g>:
    <path d="M182 72q26-13 36 0 9-6 24 8-18-4-27 3-9-8-33-11Z" fill="#686d67" stroke="#59615b" strokeWidth="1.5"/>}
  <Person x={82} y={112} pose="point"/>
  <Words x={103} y={32} w={142} text={good?'A good sign?':'A bad sign?'} thought/>
 </>
}
function Gaining({kind}){
 const first=kind==='beginner’s luck'||kind==="beginner's luck"
 return <>
  <Floor/>
  <Person x={75} y={111} pose="point"/>
  <g {...line}>
   <path d="M137 130h125v17H137Z" fill={wood}/>
   <path d="M160 125l-9-43 84 2-10 43Z" fill="#d1b591"/>
   <path d="M149 82l51-9 35 11-55 8Z" fill="#a99272"/>
   <path d="M192 59l25-13 14 19-24 13Z" fill="#eaddb9"/>
   <path d="M204 60l6 3 4-9" fill="none" stroke={green} strokeWidth="2"/>
  </g>
  <Words x={126} y={20} w={118} text={first?'My first try.':'I picked at random.'}/>
 </>
}
function Social({kind}){
 const start=kind==='start a rumor', story=kind==='rumor',report=kind==='tattletale'
 const white=kind==='tell a white lie',ordinary=kind==='lie'
 return <>
  <Floor/>
  {report?<>
    <Person x={58} y={113} i={2} pose="point"/>
    <Person x={160} y={111} i={1} flip/>
    <Person x={246} y={111} i={0} flip/>
    <Words x={47} y={27} w={180} text="She took the last cookie!"/>
   </>:<>
    <Person x={89} y={111} pose={white||ordinary?'speak':'whisper'}/>
    <Person x={224} y={113} i={1} flip pose="rest"/>
    <Words x={105} y={29} w={166} text={white?'It’s lovely.':ordinary?'I didn’t break it.':start?'A café may open.':story?'I heard a café may open.':'Have you heard?'} dotted={start||story}/>
    {(white||ordinary)&&<g {...line}>
     <path d="M132 143h72v8h-72Z" fill={wood}/>
     {white?<path d="M153 128q11-12 23 0l-3 12h-18Z" fill="#b58d73"/>:<path d="M153 127l8 9-10 4Zm23-1 9 5-5 10Z" fill="#aa8068"/>}
    </g>}
   </>}
 </>
}
function Clue(){
 return <>
  <Floor/>
  <rect x="218" y="40" width="49" height="103" fill="#b99d7b" stroke="#a68e71" strokeWidth="2"/>
  <path d="M220 47l-21 83 21 13" fill="#d0be9a" stroke="#8d806b" strokeWidth="1.5"/>
  {[[182,150,-22],[153,158,-13],[131,171,-30]].map(([x,y,a],i)=><g key={x} transform={`translate(${x} ${y}) rotate(${a})`} fill="#907860">
     <ellipse rx="7" ry="11"/><ellipse cx="0" cy="10" rx="5.6" ry="5.5"/>
   </g>)}
  <Person x={71} y={110} pose="point"/>
 </>
}
export default function Beliefs26Context({kind}){
 const View=kind.startsWith('belief /')||['believe in something','unshakable belief','set of beliefs'].includes(kind)?Belief:
  ['evidence','fact','opinion','reason'].includes(kind)?Claims:
  kind==='drop a hint'?Hint:
  ['good omen','bad omen'].includes(kind)?Signs:
  ['beginner’s luck',"beginner's luck",'pure luck','stroke of luck'].includes(kind)?Gaining:
  kind==='telltale'?Clue:Social
 return <VocabSvgCanvas bg={paper}><g data-beliefs26-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
