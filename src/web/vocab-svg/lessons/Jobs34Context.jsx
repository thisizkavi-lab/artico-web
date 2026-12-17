import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#445048',wall='#eae1ce',paper='#f6ecd3',worktop='#c6ae8e',blue='#789495',green='#819985',sage='#8da080',brick='#b68369',slate='#7f8c82',line={stroke:ink,strokeWidth:1.65,strokeLinejoin:'round',strokeLinecap:'round'}
const people=[
 {skin:'#c39678',hair:'#59504c',wear:green},{skin:'#ad785f',hair:'#514b4a',wear:blue},
 {skin:'#d4ab8b',hair:'#826855',wear:'#a78273'},{skin:'#b8876b',hair:'#62554e',wear:'#8c9b78'}
]
export const jobs34IllustratedTerms=Object.freeze(['doctor','nurse','paramedic','psychologist','surgeon','architect','construction worker','electrician','engineer','designer','fashion designer','cleaner','janitor','stylist','businessman','businesswoman','boss','career','employee','employer','full-time','hourly wage','job / jobs','manager','part-time','salary','shift','work'])
function Type({x=152,y=177,t,size=11.5,align='middle'}){
 return <text x={x} y={y} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight="630" fill={ink} textAnchor={align}>{t}</text>
}
function Ground({cool=false}){
 return <>
  <rect width="304" height="192" fill={cool?'#e2e8dd':wall}/>
  <path d="M0 149h304v43H0Z" fill={cool?'#c7d2c2':worktop}/>
  <path d="M0 149h304m-304 24h304" stroke={cool?'#b9c6b7':'#b8a281'} strokeWidth="1.3" fill="none"/>
 </>
}
function Actor({x,y,i=0,s=1,reverse=false,clean=false,reach='speak',helmet=false}){
 const p=people[i%4]
 return <g transform={`translate(${x} ${y}) scale(${reverse?-s:s} ${s})`} {...line} data-job-actor="">
   <path d="M-24 43q2-24 10-30 15-10 31-2 11 12 17 32Z" fill={clean?'#a2b1a0':p.wear}/>
   <path d="M-7-7h16V7L-7 9Z" fill={p.skin}/>
   <ellipse cx="1" cy="-21" rx="17.5" ry="22" fill={p.skin}/>
   <path d={i===1?'M-17-16q-10-22 4-27 20-11 31 9-4 6-14 1-10 12-21 17Z':i===2?'M-18-16q-8-12 1-22 14-14 30-3 5 4 5 12-9-5-15-8-10 13-21 21Z':'M-18-16q-6-23 9-27 18-9 29 11-7 3-17-5-6 12-21 21Z'} fill={p.hair}/>
   {clean&&<path d="M-7 10L2 28l8-18" fill="#e4d9c2" strokeWidth="1.2"/>}
   {helmet&&<path d="M-19-31q1-14 20-16 16 0 20 16Zm-4 0h46" fill="#cfa46c" strokeWidth="1.5"/>}
   <path d="M10-20h2m-6 11q5 1 9-1" strokeWidth="1.05" fill="none"/>
   {reach&&<path d={reach==='low'?'M19 22q12 7 22 4l14 19':reach==='high'?'M19 23q14-1 20-16l18-12':'M17 23q12 9 29 1'} stroke={p.skin} strokeWidth="7" fill="none"/>}
 </g>
}
function Desk({x,y,w=164,h=17}){
 return <g {...line}><path d={`M${x} ${y}h${w}v${h}h-${w}Z`} fill="#ab9274"/><path d={`M${x+8} ${y+6}h${w-16}`} fill="none" stroke="#d2bb9a" strokeWidth="1.35"/></g>
}
function Panel({x,y,w=117,h=112,title,rows=[],accent=-1}){
 return <g transform={`translate(${x} ${y})`} data-job-panel={title}>
   <rect x="3" y="4" width={w} height={h} rx="6" fill="#776e55" opacity=".12"/>
   <rect width={w} height={h} rx="6" fill={paper} {...line}/>
   <Type x={w/2} y={19} t={title} size={title.length>17?10:12}/>
   <path d={`M8 27h${w-16}`} stroke="#98a58d" strokeWidth="1.65"/>
   {rows.map((r,i)=><g key={i}>
     {i===accent&&<rect x="7" width={w-14} y={33+i*20} height="16" rx="3" fill="#d2d7b8"/>}
     <Type x={12} y={45+i*20} t={r[0]} align="start" size={r[0].length>14?8.9:10.3}/>
     {r[1]&&<Type x={w-10} y={45+i*20} t={r[1]} align="end" size={10.7}/>}
   </g>)}
 </g>
}
function Speech({x,y,w,t}){
 return <g transform={`translate(${x} ${y})`} {...line}>
   <path d={`M0 4q0-4 5-4h${w-10}q5 0 5 5v20H30l-10 9-1-9H6q-6 0-6-5Z`} fill={paper} strokeWidth="1.3"/>
   <Type x={w/2} y={16} t={t} size={t.length>24?9.5:11}/>
 </g>
}
function Healthcare({kind}){
 const doctor=kind==='doctor',nurse=kind==='nurse',paramedic=kind==='paramedic',listen=kind==='psychologist'
 return <>
  <Ground cool/>
  {paramedic?<>
   <g {...line}><path d="M151 91V57h64l15 10 31 19v45H151Z" fill="#d1d6c0"/><path d="M215 63v23h37l-22-14Z" fill={blue}/><path d="M152 102h105" stroke={brick} strokeWidth="5.2"/>
    <g fill={ink}><circle cx="239" cy="129" r="9"/><circle cx="171" cy="129" r="9"/></g></g>
   <Actor x={66} y={110} i={1} reach="high"/><Actor x={121} y={122} i={2} reverse reach={null} s={.72}/>
   <path d="M41 147h124" stroke="#8e947d" strokeWidth="2"/>
   <Type t="Provides care on an emergency call."/>
  </>:listen?<>
    <Actor x={79} y={109} i={2}/><Actor x={227} y={106} i={0} reverse/>
    <Speech x={81} y={31} w={156} t="Tell me how that felt."/>
    <path d="M125 136h64m-56 0v16m48-16v16" fill="none" {...line}/>
    <Type t="Listens and works on mental health."/>
   </>:doctor||nurse?<>
    <path d="M49 45h65v24H49Zm27 0v24" {...line} fill="#ced7c3"/>
    <Actor x={83} y={107} i={doctor?1:0} clean reach="high"/>
    <Actor x={222} y={111} i={3} reverse reach={null}/>
    {doctor?<><path d="M141 106q5-20 19-20 14 1 15 13-13 11-15-1" {...line} fill="none"/>
      <Speech x={111} y={26} w={154} t="I’ll examine your symptoms."/></>:
     <><path d="M121 101h48v24h-48Z" fill={paper} {...line}/><path d="M125 108h11m-11 6h25" stroke={slate} strokeWidth="1.25"/>
      <Speech x={108} y={26} w={168} t="I’ll check how you’re doing."/></>}
    <Type t={doctor?'Examines and diagnoses.':'Monitors and provides care.'}/>
   </>:<>
    <path d="M178 34h88m-42 0V20m-29 15-5 11h66l-7-11Z" fill="#b5c0ad" {...line}/>
    <Actor x={81} y={108} i={3} clean reach="low"/><Actor x={221} y={100} i={1} clean reverse reach="low"/>
    <path d="M128 125h106l10 18H115Z" fill={sage} {...line}/><path d="M143 125q8-13 21-10 36 0 51 10Z" fill="#c4cfb9" {...line}/>
    <Type t="Works on an operation with a team."/>
   </>}
 </>
}
function Workshop({kind}){
 const building=kind==='construction worker',designer=kind==='architect',engineer=kind==='engineer'
 return <>
  <Ground/>
  <Actor x={78} y={116} i={building?2:engineer?0:1} reach={building?'high':'low'} helmet={building}/>
  <Desk x={120} y={143} w={152} h={13}/>
  {designer?<>
    <rect x="123" y="34" width="148" height="102" rx="5" fill="#d0d9c7" {...line}/>
    <path d="M152 114V76l30-22 31 20v40Zm10-21h12v12h-12Zm29 21V91h11v23Zm-50 4h81m-77-55 42-26m43 32v49m-6-47h12m-12 47h12" fill="none" {...line}/>
    <Type t="Draws how a building will fit."/>
   </>:building?<>
    {[0,1,2].map(row=><g key={row}>{[0,1,2,3].map(i=><rect key={i} x={155+i*25+row%2*10} y={129-row*15} width="23" height="13" rx="1" fill={brick} {...line} strokeWidth="1.15"/>)}</g>)}
    <path d="M135 92h31l-13 31m-18-18v-13" fill="none" {...line}/>
    <Type t="Builds the wall."/>
   </>:engineer?<>
    <rect x="147" y="61" width="107" height="59" rx="5" fill="#c1c8ad" {...line}/>
    <path d="M156 107h87m-85-34v37m2-12 19-3 14-8 13 2 27-14" fill="none" {...line}/>
    <path d="M156 139l27-29 25 29m-14 0 22-24 22 24" fill="none" stroke={slate} strokeWidth="2.45"/>
    <Type t="Tests a prototype design."/>
   </>:<>
    <rect x="145" y="39" width="103" height="77" rx="5" fill="#c1cdb7" {...line}/>
    <path d="M164 59h62v23h-62Z" fill={paper} {...line}/>
    <path d="M160 102h71m-65-9h43m-24-2-1 20" fill="none" stroke={slate} strokeWidth="1.7"/>
    <path d="M132 137h36l-7-14h-23Z" fill={blue} {...line}/>
    <Type t="Checks an electrical installation."/>
   </>}
 </>
}
function Design({kind}){
 const fashion=kind==='fashion designer',stylist=kind==='stylist'
 return <>
  <Ground/>
  <Actor x={68} y={113} i={stylist?3:fashion?1:2} reach="high"/>
  <Desk x={118} y={139} w={153} h={16}/>
  {stylist?<>
   <path d="M165 38v91m85-91v91m-91-71h98" fill="none" {...line} strokeWidth="2.4"/>
   <path d="M180 72l6-8q7-9 13 0l6 8 9 9-7 8-7-5v38h-18V84l-3 5-7-8Z" fill={sage} {...line}/>
   <path d="M225 70l11-8 9 8-6 28 4 18h-27l4-18Z" fill={brick} {...line}/>
   <Type t="Selects and combines looks."/>
  </>:<>
   <rect x="137" y="31" width="122" height="100" rx="4" fill={paper} {...line}/>
   {fashion?<path d="M179 54l13-9 12 10 6 20-11 3 12 34h-39l13-35-11-4Zm-10 60h49m-32-47h10" fill={brick} {...line}/>:
    <path d="M150 49h94v66h-94Zm8 17h26v32h-26Zm33 0h45v7h-45Zm0 14h37m-37 9h42m-42 9h33" fill="none" {...line}/>}
   <path d="M144 138h34m10 0h37m10-1h22" stroke={sage} strokeWidth="3" strokeLinecap="round"/>
   <Type t={fashion?'Sketches and plans clothes.':'Plans how a design fits and works.'}/>
  </>}
 </>
}
function KeepClean({kind}){
 const cleaner=kind==='cleaner'
 return <>
  <Ground cool/>
  <Actor x={78} y={109} i={cleaner?0:2} reach={cleaner?'low':'high'}/>
  {cleaner?<>
   <Desk x={106} y={147} w={162}/>
   <path d="M117 139l27-5 10 13-29 5Z" fill={brick} {...line}/>
   <path d="M206 105h54v12h-54Zm9 12v30m36-30v30" fill="#c2d2bd" {...line}/>
   <path d="M159 137h50" stroke="#a7a186" strokeWidth="1.6" strokeDasharray="4 5"/>
   <Type t="Cleans the work surface."/>
  </>:<>
   <path d="M164 139V40h72v99Z" fill="#c8c9ad" {...line}/>
   <path d="M175 51h51v74h-51Zm45 41h7" fill="none" {...line}/>
   <path d="M133 90q5 3 8 0l14 3 1 5-7 1-7-4q-9 6-12 0Z" fill="#ad8e5f" {...line}/>
   <path d="M238 135h28l-7 17h-16Z" fill={blue} {...line}/>
   <Type t="Looks after a school building."/>
  </>}
 </>
}
function Meeting({kind}){
 const boss=kind==='boss',manager=kind==='manager',ref=kind==='businesswoman'||kind==='businessman',employer=kind==='employer'
 const right=!(employer||manager)
 return <>
  <Ground/>
  <Actor x={69} y={109} i={kind==='businesswoman'?2:1} reach={right?'speak':'high'}/>
  <Actor x={236} y={111} i={3} reverse reach={null}/>
  <Desk x={45} y={142} w={215} h={15}/>
  {ref?<><Panel x={102} y={23} w={107} h={75} title="Project plan" rows={[[kind==='businesswoman'?'She leads the project.':'He leads the project.']]} accent={0}/>
    <Type t="Same business role and task."/></>:
   employer?<><Panel x={103} y={22} w={106} h={87} title="Harbor Café" rows={['Hires the staff','Pays the staff'].map(x=>[x])} accent={0}/>
    <Type t="The person or organization that hires."/></>:
   kind==='employee'?<><Panel x={103} y={21} w={106} h={87} title="Harbor Café" rows={['Paid shift','On the café team'].map(x=>[x])} accent={0}/>
    <Type t="A person who works for the café."/></>:
   manager?<><Panel x={104} y={19} w={106} h={96} title="Floor team" rows={['Assign shifts','Plans daily work'].map(x=>[x])} accent={1}/>
    <Type t="Organizes a team and its work."/></>:
   <><Speech x={105} y={32} w={148} t="Would you check this first?"/><Type t={boss?'The person I report to.':'A discussion at work.'}/></>}
 </>
}
function WorkTime({kind}){
 const full=kind==='full-time',part=kind==='part-time',hourly=kind==='hourly wage',salary=kind==='salary'
 const week=full||part
 return <>
  <Ground/>
  {week?<>
   <Panel x={62} y={21} w={180} h={139} title="One example week" rows={[]}/>
   {['M','T','W','T','F'].map((d,i)=><g key={i}>
    <rect x={78+i*31} y={66} width="23" height="57" rx="3" fill="#e3d7bb" stroke="#c4b499" strokeWidth="1.2"/>
    {(full||i%2===0)&&<rect x={80+i*31} y={full?70:95} width="19" height={full?49:24} rx="2" fill={full?sage:blue}/>}
    <Type x={89.5+i*31} y={138} t={d} size={10}/>
   </g>)}
   <Type t={full?'A full workweek for this job.':'Fewer hours than this full workweek.'}/>
  </>:hourly||salary?<>
   <Actor x={72} y={113} i={2}/>
   <Panel x={124} y={26} w={150} h={130} title={hourly?'Pay per hour':'Set monthly pay'} rows={hourly?[['Rate','$20 / hour'],['Hours worked','5'],['Pay example','$100']]:[['Pay example','$3,200'],['Frequency','Monthly'],['This month','$3,200']]} accent={hourly?0:1}/>
   <Type t={hourly?'Hours × rate in this example.':'A fixed amount each pay period.'}/>
  </>:<>
   <Panel x={53} y={25} w={198} h={131} title="Work roster" rows={[]}/>
   <Type x={94} y={72} t="2 p.m."/><Type x={213} y={72} t="10 p.m."/>
   <path d="M91 96h123" stroke={sage} strokeWidth="14" strokeLinecap="round"/>
   <path d="M91 86v22m123-22v22" stroke={ink} strokeWidth="2.1" strokeLinecap="round"/>
   <Type t="A scheduled block of work."/>
  </>}
 </>
}
function Pathway({kind}){
 const career=kind==='career',work=kind==='work'
 return <>
  <Ground/>
  {career?<>
   <path d="M45 117q51-25 98-2 48 18 107-3" fill="none" stroke="#91a393" strokeWidth="3.2"/>
   {[['First role',53,0],['New skills',153,0],['Next role',250,0]].map(([t,x,i])=><g key={x}>
    <Actor x={x} y={100} i={i} s={.66} reach={null}/><Type x={x} y={148} t={t} size={10.8}/>
   </g>)}
   <Type t="One person’s work over years."/>
  </>:work?<>
   <Actor x={93} y={108} i={1} reach="low"/><Desk x={117} y={145} w={161}/>
   <path d="M148 120h62v25h-62Z" fill={sage} {...line}/><path d="M152 126h44m-27 8h35" stroke="#aebd9c" strokeWidth="2"/><path d="M144 136l17-7 8 6-14 8Z" fill={paper} {...line}/>
   <Type t="The activity of doing a task."/>
  </>:<>
   <Actor x={75} y={108} i={0}/>
   <Panel x={127} y={28} w={144} h={113} title="One paid position" rows={ [['Bakery assistant'],['At the bakery'],['Specific duties']] } accent={0}/>
   <Type t="One role someone is hired to do."/>
  </>}
 </>
}
export default function Jobs34Context({kind}){
 const Scene=['doctor','nurse','paramedic','psychologist','surgeon'].includes(kind)?Healthcare:['architect','construction worker','electrician','engineer'].includes(kind)?Workshop:
 ['designer','fashion designer','stylist'].includes(kind)?Design:['cleaner','janitor'].includes(kind)?KeepClean:
 ['businessman','businesswoman','boss','employee','employer','manager'].includes(kind)?Meeting:
 ['full-time','part-time','hourly wage','salary','shift'].includes(kind)?WorkTime:Pathway
 return <VocabSvgCanvas bg={wall}><g data-jobs34-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
