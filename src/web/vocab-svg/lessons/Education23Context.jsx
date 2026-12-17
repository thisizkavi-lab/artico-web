import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#485651', paper='#eee6d5', ivory='#f2ead7', tan='#c1ab88'
const sea='#788e88', pale='#c5ceba', clay='#a77c65', navy='#657987'
const font={fontFamily:'system-ui,sans-serif',fill:ink}
const s={stroke:ink,strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round'}
function Room(){
 return <>
  <path d="M0 0h304v192H0Z" fill={paper}/>
  <path d="M0 145h304v47H0Z" fill="#d5c2a0"/>
  <path d="M0 145h304m-304 28h304" stroke="#bba889" fill="none" strokeWidth="1.4"/>
 </>
}
function Text({x,y,value,size=12,color=ink,weight=650,middle=false}){
 return <text {...font} x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={middle?'middle':'start'}>{value}</text>
}
function Lines({x,y,w,rows=4,step=9,color='#9ca38d'}){
 return <path d={Array.from({length:rows},(_,i)=>`M${x} ${y+i*step}h${w-(i%3)*8}`).join(' ')} stroke={color} strokeWidth="2.1" strokeLinecap="round" fill="none"/>
}
function Page({x,y,w=123,h=145,title,color=ivory,rotation=0,children}){
 return <g transform={`translate(${x} ${y}) rotate(${rotation} ${w/2} ${h/2})`}>
  <rect x="4" y="5" width={w} height={h} rx="7" fill="#81765e2d"/>
  <rect width={w} height={h} rx="6" fill={color} stroke="#8d9484" strokeWidth="1.7"/>
  {title&&<Text x={12} y={23} value={title} size={14} weight={730}/>}
  {children}
 </g>
}
function Person({x,y,scale=1,writing=false,h=1,color=sea,seated=false}){
 const dx=writing?45:27
 return <g transform={`translate(${x} ${y}) scale(${scale})`} {...s}>
   {seated?<g>
    <path d="M-24 23h9v34h35v6h-35l-4 22h-4l5-24h-6Z" fill="#b09a7b" stroke="#8b7b65" strokeWidth="1.7"/>
    <path d="M-12 53h27l26 12-2 17H27l1-13-23-1-2 14H-9Z" fill="#647571"/>
    <path d="M-8 79h12l5 6h-20Zm34 0h13l9 6H25Z" fill="#4d615a" strokeWidth="1.3"/>
   </g>:<>
    <path d="M-13 54h31l1 30H8L1 68-4 84h-12Z" fill="#647571"/>
    <path d="M-15 81h11l3 5h-18ZM8 81h11l6 5H8Z" fill="#4d615a" strokeWidth="1.3"/>
   </>}
   <path d="M-9-3h17l20 13-9 49h-36l-7-41Z" fill={color}/>
   <path d="M-6-11h13v12q-5 6-13 0Z" fill="#bc8c71"/>
   <circle cy="-26" r="18" fill="#c69877"/>
   <path d="M-18-20q-8-13 2-23 13-11 24-5 10 4 12 13-12 4-20-5-6 11-15 15Z" fill="#594e51"/>
   <path d="M6-29h4m-3 13 7-2" strokeWidth="1.5" fill="none"/>
   <path d={`M15 9Q26 25 ${dx} ${18+h*7}`} stroke="#865f52" strokeWidth="10" fill="none"/>
   <path d={`M15 9Q26 25 ${dx} ${18+h*7}`} stroke="#c69877" strokeWidth="7.7" fill="none"/>
   <circle cx={dx} cy={18+h*7} r="4.6" fill="#c69877" strokeWidth="1.3"/>
 </g>
}
function Desk({x,y,w}){
 return <g {...s}>
   <path d={`M${x+8} ${y}v36m${w-16} 0v-36`} stroke="#88775f" strokeWidth="4" fill="none"/>
   <rect x={x} y={y} width={w} height="8" rx="2.6" fill={tan} stroke="#867a62"/>
 </g>
}
function Credential({kind}){
 return <>
  <Room/>
  {kind==='course'?<>
   <Page x={78} y={31} w={151} h={132} title="Ocean ecology">
    {['Unit 1 · shores','Unit 2 · reefs','Unit 3 · open sea'].map((v,i)=><g key={v}>
     <rect x="12" y={40+i*26} width="128" height="19" rx="4" fill={i%2?pale:'#d8d4ba'}/>
     <Text x={20} y={54+i*26} value={v} size={11}/>
    </g>)}
   </Page>
  </>:kind==='major'?<>
   <Page x={68} y={32} w={172} h={129} title="My studies">
    <rect x="12" y="36" width="148" height="29" rx="5" fill={pale} stroke={sea} strokeWidth="1.5"/>
    <Text x={20} y={55} value="Main subject: Biology" size={11} weight={720}/>
    <Lines x={20} y={84} w={114} rows={3}/>
    <circle cx="142" cy="96" r="9" fill="none" stroke={sea} strokeWidth="2"/>
   </Page>
  </>:kind==='degree / degree (qualification) (same sense)'||kind==='degree'?<>
   <Page x={89} y={30} w={126} h={130} title="BSc • Biology">
    <Lines x={14} y={43} w={87} rows={3}/>
    <Lines x={14} y={98} w={58} rows={2} color="#aaa28a"/>
    <circle cx="98" cy="92" r="13" fill="#caa776" stroke="#aa8862" strokeWidth="2"/>
    <path d="M95 102l-7 14 8-3 5 6 2-16" fill={clay}/>
   </Page>
   <g transform="translate(-10 16)">
    <path d="M46 58 94 39l46 19-46 18Z" fill={navy} {...s}/>
    <path d="M65 67v13q15 11 51 0V69" fill={navy} {...s}/>
    <path d="M95 57v30" stroke="#bf9f72" strokeWidth="2" fill="none"/>
   </g>
  </>:kind==='diploma'?<>
   <Page x={51} y={51} w={202} h={99} title="Awarded to" color="#efe0bc">
    <rect x="9" y="8" width="183" height="81" rx="4" fill="none" stroke="#b39973" strokeWidth="1.6"/>
    <Lines x={19} y={39} w={125} rows={3}/>
    <path d="M20 72q8-6 17-1t20 0" fill="none" stroke={ink} strokeWidth="1.3"/>
    <circle cx="152" cy="63" r="12" fill="#caa776" stroke="#aa8862" strokeWidth="2"/>
   </Page>
  </>:<>
   <Person x={82} y={112} scale=".73" writing/>
   <Page x={125} y={45} w={111} h={108} title="Skills verified">
    <Lines x={13} y={42} w={80} rows={4}/>
    <circle cx="83" cy="80" r="11" fill={pale} stroke={sea} strokeWidth="2"/>
    <path d="m78 80 4 4 6-8" fill="none" stroke={sea} strokeWidth="1.8"/>
   </Page>
  </>}
 </>
}
function ScorePage({x,y,value,ok=null,title='Assessment',w=120,h=128,rotation=0}){
 return <Page x={x} y={y} title={title} w={w} h={h} rotation={rotation}>
   <Lines x={13} y={45} w={w-29} rows={4}/>
   <rect x={w-66} y={h-39} width="54" height="27" rx="5" fill={ok==null?'#e1d1b1':ok?pale:'#e1beac'}/>
   <Text x={w-39} y={h-21} value={value} size={13} weight={740} middle color={ok===false?'#785d56':ink}/>
   {ok!==null&&<path d={ok?`M${w-84} ${h-28}l4 4 9-10`:`M${w-84} ${h-32}l9 9m0-9-9 9`}
     stroke={ok?'#607d6e':'#a26a58'} fill="none" strokeWidth="2" strokeLinecap="round"/>}
 </Page>
}
function Results({kind}){
 const resit=kind==='resit',pass=kind.startsWith('pass')
 return <>
   <Room/>
   {resit?<>
    <ScorePage x={28} y={46} w={103} h={103} title="Attempt 1" value="52" ok={false} rotation={-5}/>
    <ScorePage x={170} y={45} w={107} h={105} title="Attempt 2" value="…" rotation={5}/>
    <path d="M135 94h27l-7-5m7 5-7 5" fill="none" stroke={sea} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
   </>:<>
    <ScorePage x={91} y={27} value={kind==='grade'?'B+':pass?'82':'52'} ok={kind==='grade'?null:pass}/>
    <path d="M64 140l-8 14 11-2 22-36-7-4Z" fill={tan} stroke="#8b7d64" strokeWidth="1.6"/>
   </>}
 </>
}
function WorkPaper({kind}){
 const thesis=kind==='thesis',essay=kind==='essay',exercise=kind==='exercise book',textbook=kind==='textbook'
 return <>
  <Room/>
  {thesis?<>
   <Page x={63} y={26} title="Research" w={144} h={141} color="#82948a">
    <rect x="8" y="5" width="130" height="133" rx="4" fill="none" stroke="#abc0ac" strokeWidth="1.5"/>
    <Text x={13} y={43} value="Plant growth study" size={11}/>
    <Lines x={16} y={107} w={89} rows={2} color="#bec6aa"/>
    <path d="M15 87h94V57h-3m-88 19 24-3 19 1 20-11 21-5" stroke="#b6c7b4" strokeWidth="1.8" fill="none"/>
   </Page>
   <path d="M211 45h36v109h-36Zm7 12h22m-22 4h17m-17 5h22m-22 4h15" fill="#e3ceb0" stroke="#a49174" strokeWidth="1.1"/>
  </>:essay?<>
   <Page x={77} y={23} title="An argument" w={149} h={144}>
    <Lines x={17} y={41} w={112} rows={3}/>
    <Lines x={17} y={78} w={112} rows={4}/>
    <Lines x={17} y={123} w={105} rows={2}/>
    <path d="M13 40v20m0 17v29m0 17v11" stroke={clay} strokeWidth="1.8"/>
   </Page>
  </>:<>
   <Page x={72} y={34} w={159} h={123} title={exercise?'Practice book':'Chapter 1'} color={exercise?'#c7d2c0':ivory}>
    {textbook&&<path d="M18 49h56v46H18Zm8 37 14-18 13 7 13-17" stroke={sea} fill="#e1ddc3" strokeWidth="1.6"/>}
    <Lines x={exercise?21:88} y={52} w={exercise?115:57} rows={5} color={exercise?'#7f9687':undefined}/>
    {exercise&&<path d="M15 38v71" stroke={clay} strokeWidth="1.3"/>}
   </Page>
  </>}
 </>
}
function Working({kind}){
 const revising=kind==='review'||kind==='revise',exam=kind==='sit an exam'||kind==='exam',subject=kind==='study a subject'
 return <>
  <Room/>
  {exam&&<g><circle cx="233" cy="52" r="20" fill={ivory} stroke={sea} strokeWidth="2"/><path d="M233 41v12l8 2" fill="none" stroke={ink} strokeWidth="1.5"/></g>}
  {kind==='exam'&&<>
   <Person x={183} y={109} scale=".51" color={clay} seated/><Desk x={197} y={128} w={68}/>
   <Person x={231} y={121} scale=".53" color={navy} seated/><Desk x={236} y={141} w={59}/>
  </>}
  <Person x={89} y={106} writing scale=".96" seated/>
  <Desk x={107} y={143} w={137}/>
  <path d="M109 132l45-10 31 9 25-4 26 12-29 5-23-5-42 5Z" fill={ivory} stroke="#8f927d" strokeWidth="1.65"/>
  <path d="M152 124l31 15" stroke="#a29c84" strokeWidth="1.5"/>
  <Lines x={162} y={132} w={17} rows={2} step={5}/>
  {revising?<path d="M186 133l25-4m-25 7 22-1" stroke={clay} strokeWidth="1.7"/>:subject?<>
    <Page x={156} y={51} w={93} h={60} title="Biology">
      <path d="M46 51q-2-16 13-18 11 8-13 18Zm0-1-10-12" fill={pale} stroke={sea} strokeWidth="1.55"/>
    </Page>
  </>:<path d="M132 127l13-11" stroke={clay} strokeWidth="2.25" strokeLinecap="round"/>}
 </>
}
export default function Education23Context({kind}){
 const View=['course','major','degree','degree / degree (qualification) (same sense)','diploma','qualification'].includes(kind)?Credential:
    ['fail','pass','pass (succeed)','grade','resit'].includes(kind)?Results:
    ['essay','thesis','exercise book','textbook'].includes(kind)?WorkPaper:Working
 return <VocabSvgCanvas bg={paper}><g data-education23-art={kind}><View kind={kind}/></g></VocabSvgCanvas>
}
