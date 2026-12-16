import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#455853',bg='#e9e5d4',paper='#f5efdc',sage='#98b29f',mist='#d4ded0',teal='#77989b',wood='#c6a98b',rust='#af7965',soft='#ded4bb'
const pen={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const applications={
 application:{head:'Maya → Gallery',a:'Form',b:'Letter',tail:'Documents sent as one request.',pic:'submitted'},
 'application form':{head:'Blank questions to answer',a:'Name',b:'Available days',tail:'The fields to fill in.',pic:'blank'},
 'apply for a job':{head:'Gallery assistant opening',a:'Maya selects Send',b:'Gallery receives it',tail:'The person asks to be considered.',pic:'send'},
 'fill out a form':{head:'Maya writes her details',a:'Name: Maya',b:'Available: Tuesday',tail:'Information goes into the fields.',pic:'write'},
 'job ad':{head:'Gallery seeks an assistant',a:'Weekend shifts',b:'Apply by Thursday',tail:'A printed notice for the opening.',pic:'print'},
 'job posting':{head:'Gallery seeks an assistant',a:'Weekend shifts',b:'Apply by Thursday',tail:'The same opening listed online.',pic:'web'},
 'recruitment agency':{head:'Between workers and employers',a:'Maya',b:'Gallery',tail:'A company helps the two sides meet.',pic:'broker'},
 volunteer:{head:'Maya helps at the gallery.',a:'Community event',b:'Donates her time',tail:'She chooses to help without pay.',pic:'volunteer'},
}
const documents={
 'background check':{head:'Past employment',a:'Worked at the museum',b:'Information verified',tail:'Check relevant past records.',pic:'verify'},
 'career summary':{head:'Maya · Work at a glance',a:'2 years at the museum',b:'Gallery events + visitors',tail:'A brief overview of her work.',pic:'summary'},
 'cover letter':{head:'To the gallery team',a:'I’m writing about your opening.',b:'I’ve hosted museum visitors.',tail:'A letter for a specific employer.',pic:'letter'},
 experience:{head:'Work Maya has already done',a:'Museum · guided tours',b:'Gallery · set up exhibits',tail:'Real work in two settings.',pic:'history'},
 'in-depth knowledge':{head:'Maya knows gallery lighting',a:'Explains light placement',b:'Adjusts for different displays',tail:'She understands more than the basics.',pic:'knows'},
 'key skills':{head:'What matters for this opening',a:'Help visitors',b:'Set up displays',tail:'The most relevant abilities.',pic:'priority'},
 'personal statement':{head:'Why I want to do this work',a:'I want to make art welcoming.',b:'I’ve helped first-time visitors.',tail:'Her goals, with an example.',pic:'statement'},
 portfolio:{head:'Examples of Maya’s work',a:'Event poster',b:'Exhibit plans',tail:'Actual work samples shown together.',pic:'samples'},
 'professional achievements':{head:'Three exhibits opened on time',a:'Exhibits: 3',b:'All opened on schedule',tail:'A concrete work result.',pic:'results'},
 'proficient in':{head:'Can do the work well',a:'Adjusts lights alone',b:'Gets the right coverage',tail:'She can use the skill effectively.',pic:'ability'},
 'proven track record':{head:'Repeated good results',a:'Spring · on time',b:'Summer · on time',tail:'Evidence from more than one event.',pic:'repeated'},
 'reference / references (employer)':{head:'A former supervisor',a:'Past manager: Jo',b:'Confirms Maya’s reliability',tail:'Someone who can speak about her work.',pic:'witness'},
 'trained in':{head:'Completed lighting training',a:'Lighting workshop',b:'Practiced with a trainer',tail:'She received instruction.',pic:'training'},
 'salary expectations':{head:'The interview asks about pay',a:'What are you looking for?',b:'About $3,000 per month.',tail:'An example, not a pay offer.',pic:'pay'},
}
const doing={
 collaborate:{head:'Maya and Jo hang one display',carry:'shared',tail:'They work on the same task together.'},
 coordinate:{head:'Maya lines up two teams',carry:'time',tail:'People and times need to fit.'},
 negotiate:{head:'Both sides discuss the amount',carry:'offer',tail:'They seek a figure they can agree on.'},
 organize:{head:'Maya sorts exhibit supplies',carry:'sort',tail:'Related materials are grouped.'},
 'responsible for':{head:'Opening the gallery is Maya’s job',carry:'owner',tail:'She is the person who must do it.'},
 'service-oriented':{head:'A visitor needs directions',carry:'visitor',tail:'Maya notices and offers help.'},
 supervise:{head:'Maya checks the team’s work',carry:'guide',tail:'She directs their work and checks it.'},
}
export const jobSearch42Terms=Object.freeze([...Object.keys(applications),...Object.keys(documents),...Object.keys(doing)])

function Type({x=152,y,t,size=12,align='middle',weight=660}){
 return <text x={x} y={y} textAnchor={align} fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>
}
function User({x,y,n=0,s=.9,left=false,reach=true}){
 const tone=['#c59b7e','#a67963','#cda88a'][n],shirt=[sage,teal,rust][n]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s} ${s})`} {...pen}>
  <path d="M-24 36q5-23 15-28 12-6 23 4 8 7 12 24Z" fill={shirt}/>
  <path d="M-5-9h11V8H-5Z" fill={tone}/><ellipse cy="-21" rx="15" ry="18.5" fill={tone}/>
  <path d="M-13-14q-10-20 8-25 15-4 21 8-9 8-16 1-6 9-13 16Z" fill="#655648"/>
  <path d="M8-20h1m-5 11q4 2 6-1" fill="none" strokeWidth="1.1"/>
  {reach&&<path d="M13 18q7 13 28 9" fill="none" stroke={tone} strokeWidth="6.7"/>}
 </g>
}
function Arrow({x,y,w=38,back=false}){
 return <path d={back?`M${x+w} ${y}h-${w}m7-5-7 5 7 5`:`M${x} ${y}h${w}m-7-5 7 5-7 5`} stroke={rust} fill="none" strokeWidth="2.45" strokeLinecap="round" strokeLinejoin="round"/>
}
function Tag({x=152,y,t,w=113,active=false}){
 return <g><rect x={x-w/2} y={y-12} width={w} height="24" rx="5" fill={active?sage:paper} {...pen}/><Type x={x} y={y+4} t={t} size={t.length>22?9.8:11}/></g>
}
function Desk({x=21,y=147,w=262}){
 return <g {...pen}><rect x={x} y={y} width={w} height="9" rx="2" fill={wood}/><path d={`M${x+8} ${y+9}v13m${w-16}-13v13`} fill="none"/></g>
}
function Card({x=0,y=0,s=1,mode='memo'}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen}>
  <rect x="-33" y="-38" width="66" height="76" rx="5" fill={paper}/>
  {mode==='web'?<><path d="M-33-26h66" fill="none" stroke={teal}/><circle cx="-26" cy="-32" r="1.7" fill={rust}/><circle cx="-19" cy="-32" r="1.7" fill={wood}/></>:null}
  {mode==='art'?<><rect x="-25" y="-25" width="50" height="46" rx="3" fill={mist}/><path d="M-20 11-7-16 4 4 10-5 21 11Z" fill={sage}/><circle cx="12" cy="-13" r="6" fill={wood}/></>:
   <path d="M-21-15h42m-42 10h42m-42 10h31m-31 10h41m-41 10h26" fill="none" stroke={teal} strokeWidth="1.65"/>}
  {mode==='done'&&<path d="M9 23l6 5 13-15" fill="none" stroke={rust} strokeWidth="2.5"/>}
 </g>
}
function Notes({x=154,y=96,a,b,staff=false,blank=false}){
 return <g transform={`translate(${x} ${y})`} {...pen}>
  <rect x="-97" y="-32" width="194" height="67" rx="6" fill={paper}/>
  <path d="M-96 0H96" stroke={teal} strokeWidth="1.3"/>
  <Type x={-79} y={-8} size={a.length>28?10.2:11.5} t={a} align="start"/><Type x={-79} y={21} size={b.length>28?10.2:11.5} t={b} align="start"/>
  {blank&&<path d="M3-7h69M20 21h52" stroke={teal} strokeWidth="1.3"/>}
  {staff&&<path d="M66 20l7 5 12-15" fill="none" stroke={rust} strokeWidth="2.4"/>}
 </g>
}
function Application({d}){
 const {head,a,b,tail,pic}=d
 return <g data-job42-flow={pic}>
  <Type y={35} t={head} size={head.length>32?12:15}/>
  {pic==='broker'?<>
   <User x={54} y={109} s={.76}/><User x={152} y={107} n={1} s={.81}/><User x={251} y={107} n={2} s={.8} left/>
   <Arrow x={87} y={104} w={28}/><Arrow x={186} y={104} w={28}/><Tag x={152} y={139} t="Recruiter" w={81} active/>
  </>:pic==='send'||pic==='volunteer'?<>
   <User x={63} y={112} s={.9}/><User x={240} y={108} n={1} s={.88} left/>
   {pic==='send'?<g {...pen}><path d="M119 80h68v44h-68Zm0 0 34 26 34-26" fill={wood}/><Arrow x={188} y={103} w={24}/></g>:<Card x={151} y={107} s={.67} mode="art"/>}
   <Type y={140} size={10.8} t={b}/>
  </>:pic==='submitted'?<>
   <Card x={81} y={102} s={.81} mode="done"/><Card x={127} y={105} s={.73}/>
   <Arrow x={156} y={104} w={42}/>
   <path d="M213 84h51v34h-51Zm0 0 25 20 26-20" fill={wood} {...pen}/>
   <Type x={104} y={145} size={10.9} t={`${a} + ${b}`}/>
  </>:pic==='write'?<>
   <Notes a={a} b={b} x={169} y={98}/>
   <User x={69} y={105} s={.73}/><path d="M99 122h15m-4 4 11-8" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round"/>
  </>:<>
   <Notes a={a} b={b} blank={pic==='blank'}/>
   {pic==='web'?<g><rect x="53" y="54" width="197" height="11" rx="4" fill={teal}/><circle cx="62" cy="59.5" r="2" fill={paper}/><circle cx="71" cy="59.5" r="2" fill={wood}/></g>:pic==='print'?<><path d="M68 68h156m-156 54h165" stroke={soft} strokeWidth="2"/><circle cx="233" cy="62" r="5" fill={rust} {...pen}/><path d="M232 65l-5 7" stroke={ink} strokeWidth="1.4"/></>:null}
  </>}
  <Desk/><Type y={176} t={tail} size={tail.length>34?11:12}/>
 </g>
}
function Lamp({x,y,s=.85}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...pen}>
  <path d="M-23 14h46v16h-46Z" fill={wood}/><path d="M-13 14l7-7 11 1 6 6" fill={mist}/>
  <path d="M-23-26h42L9-9h-20Z" fill={teal}/>
  <path d="M-10-6l-9 19m24-19 13 18" stroke={rust} strokeWidth="1.5"/>
 </g>
}
function Documents({d}){
 const {head,a,b,tail,pic}=d
 return <g data-job42-document={pic}>
  <Type y={35} t={head} size={head.length>33?11.8:14.8}/>
  {pic==='samples'?<>
   <Card x={72} y={98} mode="art" s={.8}/><Card x={153} y={99} mode="web" s={.83}/><Card x={234} y={102} mode="art" s={.82}/>
   <Type x={72} y={141} t={a} size={10.5}/><Type x={215} y={141} t={b} size={10.5}/>
  </>:pic==='knows'||pic==='ability'||pic==='training'?<>
   <User x={65} y={112} n={0} s={.94}/>
   <Lamp x={152} y={104}/>
   {pic==='training'?<User x={236} y={111} n={1} s={.86} left/>:pic==='ability'?<path d="M217 102l8 8 15-17" stroke={teal} fill="none" strokeWidth="3.2"/>:<g {...pen}><path d="M212 87h42v28h-42Z" fill={paper}/><path d="M219 108l6-11 8 8 6-6 8 9" fill="none"/></g>}
   <Type y={139} t={a} size={11}/>
  </>:pic==='witness'||pic==='pay'?<>
   <User x={63} y={110} n={0} s={.78}/><User x={245} y={110} n={1} s={.78} left/>
   <Tag x={153} y={81} w={145} t={a}/>
   <Tag x={153} y={111} w={153} t={b} active/>
  </>:pic==='history'||pic==='repeated'||pic==='results'?<>
   <Card x={77} y={94} mode={pic==='history'?'art':'done'} s={.69}/><Card x={227} y={94} mode="done" s={.69}/><Arrow x={114} y={97} w={76}/>
   <Type x={77} y={140} size={10.1} t={a}/><Type x={227} y={140} size={10.1} t={b}/>
  </>:<>
   <Notes a={a} b={b} staff={pic==='verify'||pic==='priority'}/>
   {pic==='letter'?<path d="M222 47h24v13h-24Zm0 0 12 8 12-8" fill={wood} {...pen}/>:pic==='statement'?<path d="M231 45h14v8l-6 6 2-6h-10Z" fill={sage} {...pen}/>:null}
  </>}
  <Desk/><Type y={176} t={tail} size={tail.length>35?11:12}/>
 </g>
}
function PracticeAct({d}){
 const {head,tail,carry}=d
 return <g data-job42-skill={carry}>
  <Type y={35} t={head} size={head.length>32?12:15}/>
  <User x={61} y={112} s={.91}/>
  {carry!=='sort'&&carry!=='owner'&&<User x={244} y={112} n={1} s={.90} left/>}
  {carry==='shared'?<>
   <rect x="107" y="85" width="91" height="45" rx="4" fill={wood} {...pen}/>
   <rect x="112" y="91" width="82" height="34" fill={paper} {...pen}/>
   <path d="M121 117l20-19 20 16 11-8 13 11" fill={sage} {...pen}/>
  </>:carry==='time'?<>
   <Tag x={153} y={80} t="Install crew: 10:00" w={131}/><Tag x={153} y={114} t="Open doors: 11:00" w={131} active/>
  </>:carry==='offer'?<>
   <Tag x={154} y={76} t="$3,000   |   $3,300" w={139}/><Arrow x={132} y={100} w={43}/><Tag x={154} y={127} t="Agreed: $3,200" w={133} active/>
  </>:carry==='sort'?<>
   <Tag x={118} y={123} t="Labels" w={67}/><Tag x={193} y={123} t="Prints" w={69}/><Tag x={259} y={123} t="Tools" w={58}/>
   {[118,193,259].map(x=><Card key={x} x={x} y={82} s={.48} mode={x===193?'art':'memo'}/>)}
  </>:carry==='owner'?<>
   <path d="M215 80h41v58h-41Zm10 36h6" fill={wood} {...pen}/><Tag x={143} y={98} t="Maya opens at 9" w={119} active/>
   <Arrow x={181} y={121} w={25}/></>:
   carry==='visitor'?<>
    <path d="M119 80h66l10 17-12 35h-69l12-24Z" fill={paper} {...pen}/><path d="M129 114h23V94h24m-7-7 7 7-7 7" fill="none" stroke={rust} strokeWidth="2.2" strokeLinecap="round"/>
   </>:<>
    <Card x={109} y={101} s={.62} mode="done"/><User x={190} y={115} n={2} s={.74}/><path d="M172 135h65v12h-65Z" fill={wood} {...pen}/><path d="M182 131h42" stroke={teal} strokeWidth="2.2"/>
   </>}
  <Desk/><Type y={176} t={tail} size={tail.length>35?11:12}/>
 </g>
}
export function JobSearch42Art({kind}){
 return <VocabSvgCanvas bg={bg}><g data-job42-art={kind}>
  <path d="M0 151h304v41H0Z" fill={mist}/>
  {applications[kind]?<Application d={applications[kind]}/>:documents[kind]?<Documents d={documents[kind]}/>:<PracticeAct d={doing[kind]}/>}
 </g></VocabSvgCanvas>
}
