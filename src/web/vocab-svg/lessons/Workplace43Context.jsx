import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#455b56',paper='#f5edda',wall='#e8e5d4',sage='#a1b59d',teal='#799799',wood='#c3a787',trim='#d7ddc7',rust='#ac735b'
const pen={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
const planning={
 adaptability:{heading:'Weather changed the event',before:'Courtyard',after:'Inside hall',foot:'Ability to adjust to the change.',kind:'adapt'},
 adaptable:{heading:'Maya gets the event ready inside',before:'Before: Outside',after:'After: Inside',foot:'She adapts when plans change.',kind:'adapt-person'},
 ambitious:{heading:'Maya has a bigger work goal',before:'Help at events',after:'Run an exhibit',foot:'She wants to do more.',kind:'aim'},
 creative:{heading:'Need a sign but no new board',before:'Old board',after:'New design',foot:'Turns an ordinary object into an idea.',kind:'innovate'},
 determined:{heading:'First sign failed the test',before:'First try fails',after:'Maya tries again',foot:'She keeps going toward the goal.',kind:'persist'},
 efficient:{heading:'Same four orders completed',before:'20 minutes',after:'12 minutes',foot:'Same work in less time.',kind:'time'},
 'fast learner':{heading:'Maya sees one demonstration',before:'Watch once',after:'Does it herself',foot:'She picks up the steps quickly.',kind:'training'},
 flexible:{heading:'Her shift is moved to Friday',before:'Wed · 2–4',after:'Fri · 2–4',foot:'She can work with the new schedule.',kind:'schedule'},
 innovative:{heading:'New way to check in at the door',before:'Copy every name',after:'Scan the tickets',foot:'A fresh method improves the process.',kind:'new-process'},
 practical:{heading:'The queue needs shade today',before:'A big new roof?',after:'Use the canopy',foot:'This solution works right now.',kind:'solution'},
 'attention to detail':{heading:'Maya catches reversed digits',before:'Written: 73',after:'Label: 37',foot:'Checks the small detail before sending.',kind:'detail'},
 'decision-making':{heading:'Maya needs the signs by Friday',before:'Delivered Monday',after:'Ready Thursday',foot:'She chooses the option that fits.',kind:'decision'},
 'problem-solving':{heading:'The shelf bracket doesn’t fit',before:'Find the mismatch',after:'Adjust the bracket',foot:'She tests a fix and finds what works.',kind:'adjust'},
}
const acting={
 'businesslike attitude':{heading:'Work meeting starts on time',foot:'Maya is calm and focuses on the agenda.',kind:'focused'},
 competitive:{heading:'Two teams enter an event contest',foot:'Maya wants her team to win.',kind:'compete'},
 energetic:{heading:'Maya brings energy to setup',foot:'She moves and helps enthusiastically.',kind:'energy'},
 independent:{heading:'One person finishes a setup',foot:'She can do the task on her own.',kind:'solo'},
 motivated:{heading:'She wants visitors to feel welcome',foot:'That goal gives Maya a reason to prepare.',kind:'motive'},
 professional:{heading:'A problem comes up at work',foot:'Maya stays respectful and helps.',kind:'respect'},
 responsible:{heading:'Maya promised to lock up',foot:'She checks the doors before leaving.',kind:'lock'},
 'customer-focused':{heading:'A visitor can’t find the entrance',foot:'Maya asks and helps with what they need.',kind:'visitor'},
 'interpersonal skills':{heading:'Two colleagues see things differently',foot:'Maya listens and responds respectfully.',kind:'listen'},
 'team player':{heading:'One teammate needs help',foot:'Maya takes part and supports the group.',kind:'support'},
 teamwork:{heading:'The team carries a display',foot:'They work together on one task.',kind:'together'},
 'telephone manner':{heading:'A visitor calls the gallery',foot:'Maya greets them and speaks clearly.',kind:'phone'},
 initiative:{heading:'No one has made the signs yet',foot:'Maya gets started without being asked.',kind:'start'},
 leadership:{heading:'Maya gives the team a plan',foot:'She helps people work toward one goal.',kind:'leadership'},
}
const sheets={
 accurate:{heading:'The label matches the measured size',labels:['Measured: 32 cm','Written: 32 cm'],foot:'The numbers agree exactly.',kind:'measurement'},
 'professional attributes':{heading:'Useful qualities at work',labels:['On time','Careful','Helpful'],foot:'Three examples of work qualities.',kind:'attributes'},
 administration:{heading:'Office records and schedules',labels:['File the requests','Update the bookings'],foot:'Day-to-day office work.',kind:'administration'},
 computing:{heading:'Process the tickets with software',labels:['Tickets in','Totals out'],foot:'Using a computer to process information.',kind:'computing'},
 'data analysis':{heading:'Look at three days of visitors',labels:['Mon 30','Tue 40','Wed 60'],foot:'Wednesday had the most visitors.',kind:'analysis'},
 numeracy:{heading:'Count bags for the order',labels:['4 sets','3 in each','12 bags'],foot:'Uses basic numbers accurately.',kind:'numeracy'},
 organization:{heading:'Everything has a clear place',labels:['Orders','Schedules','Supplies'],foot:'She arranges the work neatly.',kind:'organization'},
 'time management':{heading:'Make time for three jobs',labels:['09:00  Setup','10:00  Check','10:30  Open'],foot:'Chooses times and works within them.',kind:'time-management'},
}
export const workplace43Terms=Object.freeze([...Object.keys(planning),...Object.keys(acting),...Object.keys(sheets)])

function Type({x=152,y,t,size=13,align='middle',weight=630}){
 return <text x={x} y={y} fill={ink} textAnchor={align} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>
}
function Human({x,y,id=0,s=.85,left=false,grip=true,call=false}){
 const tone=['#c2987d','#a67660','#d3ab8e'][id],coat=[sage,teal,rust][id]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s} ${s})`} {...pen}>
  <path d="M-24 36q5-22 15-28 14-7 24 5 8 8 11 23Z" fill={coat}/>
  <path d="M-5-7h10V8H-5Z" fill={tone}/><ellipse cy="-21" rx="15" ry="18.2" fill={tone}/>
  <path d="M-14-14q-9-18 8-24 14-6 22 10-10 3-15-5-6 9-15 19Z" fill="#645646"/>
  <path d="M8-19h1m-5 10q4 3 6-1" fill="none" strokeWidth="1.1"/>
  {grip&&!call&&<path d="M12 18q12 13 28 8" fill="none" stroke={tone} strokeWidth="6.0"/>}
  {call&&<><path d="M12 22q11-4 4-26" fill="none" stroke={tone} strokeWidth="6"/><rect x="14" y="-14" width="5" height="14" rx="2" transform="rotate(-17 15 -8)" fill={teal}/></>}
 </g>
}
function Button({x=152,y,t,w=110,active=false}){
 return <g><rect x={x-w/2} y={y-13} width={w} height="26" rx="5" fill={active?sage:paper} {...pen}/><Type x={x} y={y+4} t={t} size={t.length>20?10:11}/></g>
}
function Move({x,y,w=45,col=rust}){
 return <path d={`M${x} ${y}h${w}m-7-6 7 6-7 6`} stroke={col} fill="none" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"/>
}
function Deck({y=149}){
 return <g {...pen}><rect x="20" y={y} width="264" height="8" rx="2" fill={wood}/><path d={`M30 ${y+8}v10m244-10v10`} fill="none"/></g>
}
function Thing({x,y,s=1,kind}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen}>
  {kind==='clock'?<><circle r="24" fill={paper}/><path d="M0-15v15h12m-31 0h3m16 17v3" fill="none" stroke={teal} strokeWidth="2"/></>:
   kind==='courtyard'?<><path d="M-23 12h46v11h-46Zm5 1v14m35-14v14" fill={wood}/><path d="M-25-12q-1-11 10-11 6-9 16-3 12-3 17 7 9 0 7 10h-50Z" fill={teal}/><path d="M-21-4l-5 10m18-10-5 10m18-10-5 10m18-10-5 10" fill="none" stroke={teal} strokeWidth="1.8"/></>:
   kind==='miss-fit'||kind==='fit'?<><rect x="-36" y="-11" width="72" height="24" rx="3" fill={wood}/><circle cx="-27" cy="1" r="4" fill={paper}/><circle cx="27" cy="1" r="4" fill={kind==='fit'?sage:paper}/>
    <path d={kind==='fit'?'M-29-5H29V7H-29Z':'M-29-5H10V7H-29Z'} fill={teal}/><circle cx="-27" cy="1" r="2.5" fill={paper}/>
    {kind==='fit'?<circle cx="27" cy="1" r="2.5" fill={paper}/>:<path d="M14-18h16m-7-5 7 5-7 5" fill="none" stroke={rust} strokeWidth="2.1"/>}</>:
   kind==='building'?<><path d="M-28 20v-32L0-28l28 16v32Zm0-32h56m-34 32v-19h12v19" fill={wood}/><path d="M-18-5h8v9h-8zm26 0h8v9H8Z" fill={paper}/></>:
   kind==='canopy'?<><path d="M-30-8h60L15-19h-34Z" fill={sage}/><path d="M-24-8v29m48-29v29" fill="none"/></>:
   kind==='sign'?<><rect x="-32" y="-17" width="64" height="35" rx="4" fill={wood}/><rect x="-26" y="-12" width="52" height="24" rx="3" fill={paper}/><path d="M-18 8-9-7 1 5 8-2 18 8Z" fill={sage}/></>:
   kind==='tool'?<><path d="M-24-12h39v9H-7v23h-17Z" fill={teal}/><path d="M-24-12h-5m5 32h-5m2-32v32" fill="none" stroke={rust} strokeWidth="1.7"/></>:
   kind==='key'?<><circle cx="-14" cy="0" r="11" fill={wood}/><circle cx="-15" cy="0" r="4" fill={paper}/><path d="M-4-4h27v9h-7v5h-5V5H-4Z" fill={wood}/></>:
   kind==='computer'?<><rect x="-28" y="-22" width="56" height="37" rx="4" fill={teal}/><rect x="-23" y="-17" width="46" height="26" rx="2" fill={paper}/><path d="M-14-11h28m-28 6h21m-21 6h24" stroke={teal} fill="none" strokeWidth="1.35"/><path d="M-28 15h56l7 7h-70Z" fill={wood}/></>:
   <><rect x="-20" y="-26" width="40" height="52" rx="4" fill={paper}/><path d="M-13-14h25m-25 8h24m-24 8h21m-21 8h24" stroke={teal} fill="none" strokeWidth="1.35"/>
    {kind==='check'&&<path d="M4 13l4 5 9-10" fill="none" stroke={rust} strokeWidth="2.6"/>}</>}
 </g>
}
const devices={
 adapt:['courtyard','building'],'adapt-person':['courtyard','building'],aim:['sign','sign'],innovate:['sheet','sign'],
 persist:['sheet','check'],time:['clock','clock'],training:['sheet','check'],schedule:['clock','clock'],
 'new-process':['sheet','computer'],solution:['building','canopy'],detail:['sheet','check'],decision:['clock','check'],adjust:['miss-fit','fit'],
}
function Timer({x,y,n}){
 const a=Math.PI*n/30,ex=x+21*Math.sin(a),ey=y-21*Math.cos(a)
 return <g {...pen}><circle cx={x} cy={y} r="22" fill={paper}/>
  <path d={`M${x} ${y-21} A21 21 0 0 1 ${ex} ${ey}`} stroke={rust} strokeWidth="5" fill="none"/>
  <path d={`M${x} ${y}L${x+14*Math.sin(a)} ${y-14*Math.cos(a)}`} stroke={teal} strokeWidth="2" fill="none"/>
 </g>
}
function Comparison({d}){
 const {heading,before,after,foot,kind}=d,[l,r]=devices[kind]
 return <g data-work43-compare={kind}>
  <Type y={35} t={heading} size={heading.length>33?12:15}/>
  <Button x={74} y={67} w={109} t={before}/><Button x={228} y={67} w={118} t={after} active/>
  {kind==='time'?<Timer x={75} y={111} n={20}/>:<Thing x={75} y={115} kind={l} s={.82}/>}<Move x={126} y={108} w={52}/>
  {['adapt-person','persist','training','aim'].includes(kind)?<><Human x={202} y={116} s={.76}/><Thing x={245} y={111} kind={r} s={.58}/></>:
   kind==='time'?<Timer x={228} y={111} n={12}/>:<Thing x={228} y={115} kind={r} s={.82}/>}
  {kind==='time'&&<><Type x={75} y={143} size={10.7} t="4 orders"/><Type x={228} y={143} size={10.7} t="4 orders"/></>}
  <Deck/><Type y={176} t={foot} size={foot.length>35?11:12.2}/>
 </g>
}
function Workshop({d}){
 const {heading,foot,kind}=d
 const single=['solo','motive','lock','phone','start','energy'].includes(kind)
 return <g data-work43-person={kind}>
  <Type y={35} t={heading} size={heading.length>34?11.6:15}/>
  <Human x={single?101:68} y={111} s={1.01} call={kind==='phone'}/>
  {!single&&<Human x={235} y={111} id={1} s={.95} left/>}
  {kind==='solo'?<Thing x={200} y={102} kind="sign" s={1}/>:kind==='motive'?<><Thing x={164} y={101} kind="sheet" s={.75}/><Button x={229} y={108} w={86} t="Welcome" active/></>:
   kind==='lock'?<><Thing x={171} y={126} kind="key" s={.80}/><path d="M218 70h43v69h-43Zm9 37h7" fill={wood} {...pen}/></>:
   kind==='phone'?<Button x={209} y={91} w={129} t="Hello, how can I help?" active/>:
   kind==='start'?<Thing x={193} y={104} kind="sign" s={.86}/>:kind==='energy'?<><Thing x={177} y={122} kind="sign" s={.83}/><path d="M105 82l4-8m4 9 9-7m-37 7-5-6" stroke={rust} strokeWidth="2.2" strokeLinecap="round"/></>:
   kind==='visitor'?<><path d="M121 83h64l12 42h-81Z" fill={paper} {...pen}/><path d="M131 115h21V97h26m-6-6 6 6-6 6" stroke={rust} fill="none" strokeWidth="2.1" strokeLinecap="round"/></>:
   kind==='together'||kind==='support'?<><Thing x={151} y={126} kind="sign" s={1.27}/>{kind==='support'&&<Move x={120} y={81} w={49}/>}</>:
   kind==='leadership'?<><Human x={160} y={120} id={2} s={.62} left/><Button x={152} y={78} w={118} t="Everyone’s next step" active/></>:
   kind==='compete'?<><Thing x={130} y={107} kind="sign" s={.71}/><Thing x={178} y={111} kind="sign" s={.65}/><Button x={153} y={68} w={94} t="Two entries"/></>:
   kind==='listen'?<><Button x={151} y={77} w={94} t="I hear you" active/><path d="M123 99l-12 9h24m46-9 13 9h-26" fill="none" stroke={teal} strokeWidth="2"/></>:
   <Thing x={151} y={108} kind={kind==='focused'?'sheet':'check'} s={.91}/>}
  <Deck/><Type y={176} t={foot} size={foot.length>36?11:12}/>
 </g>
}
function Evidence({d}){
 const {heading,labels,foot,kind}=d,math=kind==='numeracy'
 return <g data-work43-evidence={kind}>
  <Type y={35} t={heading} size={heading.length>33?12:15}/>
  {kind==='analysis'?<>
   <path d="M41 129h221m-221 0V66" stroke={ink} fill="none" strokeWidth="1.7"/>
   {[30,40,60].map((n,i)=><g key={n}><rect x={62+71*i} y={129-n} width="38" height={n} rx="4" fill={i===2?sage:teal}/><Type x={81+71*i} y={144} t={labels[i]} size={10.6}/></g>)}
  </>:kind==='time-management'?<>
   {labels.map((t,i)=><g key={t}><rect x={56+17*i} y={60+26*i} width={145-19*i} height="20" rx="4" fill={i===2?sage:paper} {...pen}/>
    <Type x={67+17*i} y={74+26*i} t={t} align="start" size={11.2}/></g>)}<Thing x={244} y={108} s={.8} kind="clock"/>
  </>:kind==='measurement'?<>
   <path d="M42 62h223v29H42Z" fill={wood} {...pen}/><path d="M58 61v-6h192v6" fill="none" stroke={rust} strokeWidth="1.8"/>
   {[0,1,2,3,4,5,6,7,8].map(i=><path key={i} d={`M${58+24*i} 64v${i%2?11:17}`} fill="none" stroke={ink} strokeWidth="1.3"/>)}
   <Type x={58} y={88} size={9.1} t="0"/><Type x={250} y={88} size={9.1} t="32"/>
   <Button x={76} y={121} w={121} t={labels[0]}/><Button x={228} y={121} w={121} t={labels[1]} active/>
   <PathEqual/>
  </>:kind==='computing'?<>
   <Button x={60} y={112} w={79} t={labels[0]}/><Move x={101} y={111} w={25}/><Thing x={151} y={112} kind="computer" s={.78}/><Move x={177} y={111} w={25}/><Button x={246} y={112} w={79} t={labels[1]} active/>
  </>:<>
    {labels.map((t,i)=>{
     const x=labels.length===2?76+152*i:55+97*i
     return <g key={t}>{math?<Type x={x} y={100} t={[4,3,12][i]} size={28}/>:<Thing x={x} y={97} kind={kind==='organization'?'sheet':i===0?'clock':'check'} s={.7}/>}
     <Button x={x} y={132} w={labels.length===2?130:90} t={t} active={i===labels.length-1}/></g>
    })}
    {math&&<><Type x={103} y={100} t="×" size={19}/><Type x={201} y={100} t="=" size={19}/></>}
  </>}
  <Type y={176} t={foot} size={foot.length>35?11:12}/>
 </g>
}
function PathEqual(){
 return <path d="M143 117h18m-18 7h18" stroke={ink} strokeWidth="2.2" strokeLinecap="round"/>
}
export function Workplace43Art({kind}){
 return <VocabSvgCanvas bg={wall}><g data-work43-art={kind}>
  <rect y="151" width="304" height="41" fill={trim}/>
  {planning[kind]?<Comparison d={planning[kind]}/>:acting[kind]?<Workshop d={acting[kind]}/>:<Evidence d={sheets[kind]}/>}
 </g></VocabSvgCanvas>
}
