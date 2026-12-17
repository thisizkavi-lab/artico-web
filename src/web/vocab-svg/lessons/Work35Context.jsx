import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#44534b',wall='#e9e1ce',paper='#f5ecd5',wood='#c8b08e',sage='#8ca38b',sea='#7f9a96',rust='#b47c65',line={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
const updated=['apprentice','client','co-worker','colleague','intern','employment','hours','nine-to-five job','permanent','remote work','temporary','bonus','earn','hourly rate','pay cut','raise','wages','annual vacation','break','call in sick','day off','go on maternity leave','have a day off','maternity leave','paid time off (PTO)','sick leave','vacation','be laid off','get fired','laid off','made redundant','promotion','retire','retirement']
export const work35Terms=Object.freeze(updated)
function Type({x=152,y=178,t,size=11.5,align='middle',weight=630}){
 return <text x={x} y={y} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight} fill={ink} textAnchor={align}>{t}</text>
}
function SceneBase({cool=false}){
 return <><rect width="304" height="192" fill={cool?'#e0e7da':wall}/><path d="M0 151h304v41H0Z" fill={cool?'#c4d2c0':wood}/>
   <path d="M0 151h304m-304 22h304" fill="none" stroke={cool?'#b4c4b3':'#b9a281'} strokeWidth="1.35"/></>
}
function Person({x,y,i=0,scale=1,flip=false,gesture='rest'}){
 const skin=['#bf8a71','#d2a88c','#a77764'][i%3],hair=['#5d514e','#775e50','#564b4a'][i%3],shirt=[sage,sea,'#a68673'][i%3]
 return <g transform={`translate(${x} ${y}) scale(${flip?-scale:scale} ${scale})`} {...line} data-work35-person={i}>
  <path d="M-25 41q4-22 13-29 16-7 29-1 11 11 14 30Z" fill={shirt}/>
  <path d="M-7-7h17V9H-7Z" fill={skin}/><ellipse cx="1" cy="-21" rx="17.5" ry="22" fill={skin}/>
  <path d={i===1?'M-17-15q-8-24 9-28 21-7 27 13-10-1-17-7-10 12-19 22Z':'M-17-14q-12-25 12-30 20-3 24 13-12-1-16-8-10 13-20 25Z'} fill={hair}/>
  <path d="M10-21h1m-5 11q6 2 9-3" fill="none" strokeWidth="1.12"/>
  {gesture==='point'?<path d="M17 21q16 10 30-7" fill="none" stroke={skin} strokeWidth="7"/>:
   gesture==='phone'?<g><path d="M15 23q8-7 8-24l-7-11" fill="none" stroke={skin} strokeWidth="7"/><rect x="11" y="-17" width="9" height="17" rx="2" fill={sea}/></g>:null}
 </g>
}
function Board({x,y,w=120,h=120,title,rows=[],active=-1,footer,tag}){
 return <g transform={`translate(${x} ${y})`} data-work35-board={tag||title}>
  <rect x="3.5" y="4.5" width={w} height={h} rx="5.4" fill="#635e4e" opacity=".11"/>
  <rect width={w} height={h} rx="5.4" fill={paper} {...line}/>
  <Type x={w/2} y={19} t={title} size={title.length>17?9.7:12}/>
  <path d={`M9 27h${w-18}`} stroke="#9ca88d" strokeWidth="1.45"/>
  {rows.map(([a,b],i)=><g key={i}>
    {i===active&&<rect x="7" y={35+i*20} width={w-14} height="17" rx="3" fill="#d2d9bc"/>}
    <Type x={12} y={47+i*20} t={a} align="start" size={a.length>17?9.2:10.5} weight={560}/>
    {b&&<Type x={w-9} y={47+i*20} t={b} align="end" size={11} weight={670}/>}
  </g>)}
  {footer&&<Type x={w/2} y={h-8} t={footer} size={9.1}/>}
 </g>
}
function Desk({x=61,y=139,w=184}){
 return <g {...line}><rect x={x} y={y} width={w} height="13" rx="2" fill="#ae9678"/><path d={`M${x+8} ${y+5}h${w-16}`} stroke="#d3b995" strokeWidth="1.45"/></g>
}
function Bubble({x,y,w,text}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <path d={`M0 5q0-5 5-5h${w-10}q5 0 5 5v20H28l-9 9v-9H6q-6 0-6-6Z`} fill={paper} strokeWidth="1.35"/>
  <Type x={w/2} y={17} t={text} size={text.length>24?9.3:11}/>
 </g>
}
function People({kind}){
 const craft=kind==='apprentice',intern=kind==='intern',client=kind==='client'
 return <>
  <SceneBase cool/>
  {craft?<><Person x={76} y={110} i={1} gesture="point"/><Person x={226} y={112} i={0} gesture="point" flip/>
    <Desk/><path d="M111 128h77v12h-77Z" fill={rust} {...line}/><path d="M129 128l10-8 35 7" fill="none" {...line}/>
    <Bubble x={105} y={27} w={144} text="Let me show you first."/><Type t="Learns a trade from a mentor."/></>:
   intern?<><Person x={75} y={110} i={0} gesture="point"/><Person x={229} y={112} i={1} flip/>
    <Desk/><Board x={109} y={20} w={106} h={101} title="Placement" rows={[['Summer term'],['Assigned project']]} active={1}/><Type t="Works for a short learning placement."/></>:
   client?<><Person x={77} y={112} i={2} gesture="point"/><Person x={229} y={110} i={0} flip/>
    <Desk/><Bubble x={96} y={27} w={148} text="Could you design our site?"/><Type t="The person receiving a service."/></>:
   <><Person x={72} y={110} i={0} gesture="point"/><Person x={229} y={112} i={1} flip/>
     <Desk/><Board x={108} y={21} w={108} h={99} title="Same workplace" rows={[['Mia · design'],['Ravi · support']]} active={kind==='colleague'?1:0}/>
     <Type t={kind==='colleague'?'Someone you work with professionally.':'Someone who works with you.'}/></>}
 </>
}
function Schedule({kind}){
 const employment=kind==='employment',permanent=kind==='permanent',remote=kind==='remote work',temporary=kind==='temporary'
 const nine=kind==='nine-to-five job'
 return <>
  <SceneBase/>
  {remote?<><Person x={77} y={119} i={0} gesture="point"/><Person x={228} y={112} i={1} flip/>
   <Desk x={33} y={149} w={104}/><Desk x={174} y={149} w={105}/>
   <path d="M115 126h46l-6 26h-46Zm31-83v55" fill="#bac7b0" {...line} strokeDasharray="4 3"/>
   <path d="M97 73q49-31 94-4" fill="none" stroke="#8a9d8b" strokeWidth="2" strokeDasharray="4 4"/>
   <Type x={77} y={41} t="Home example"/><Type x={230} y={41} t="Office"/><Type t="Same team, different locations."/></>:
   employment||permanent||temporary?<><Person x={71} y={119} i={0} gesture="point"/>
     <Board x={126} y={24} w={145} h={129} title={employment?'A paid position':permanent?'Work agreement':'Work agreement'} rows={employment?[['Harbor Café'],['Staff member'],['Starts in April']]:permanent?[['Starts','April 1'],['End date','None set'],['Harbor Café']]:[['Starts','April 1'],['Ends','May 31'],['Harbor Café']]} active={employment?1:permanent?1:1}/>
     <Type t={employment?'The arrangement of having a job.':permanent?'No planned end date.':'An agreed end date in this example.'}/></>:
   <>
    <Board x={53} y={25} w={198} h={131} title={nine?'A regular daytime job':'A work schedule'} rows={[]}/>
    <Type x={93} y={72} t="9 a.m."/><Type x={212} y={72} t="5 p.m."/>
    <path d="M89 94h126" stroke={sage} strokeWidth="15" strokeLinecap="round"/>
    <path d="M91 84v23m123-23v23" stroke={ink} strokeWidth="1.8" strokeLinecap="round"/>
    <Type x={152} y={127} t={nine?'Monday–Friday example':'Start → end'} size={10.1}/>
    <Type t={nine?'Typical daytime pattern in this example.':'The time someone works.'}/>
   </>}
 </>
}
function Pay({kind}){
 const wage=kind==='wages',rate=kind==='hourly rate',earn=kind==='earn',bonus=kind==='bonus',cut=kind==='pay cut'
 const title=rate?'Amount per hour':earn?'Work and earnings':wage?'Weekly earnings':bonus?'One extra payment':'Change to base pay'
 const rows=rate?[['Rate','$20 / hour']]:earn?[['Rate','$20 / hour'],['Worked','5 hours'],['Earned','$100']]:
 wage?[['Rate','$20 / hour'],['Worked','24 hours'],['Earned','$480']]:bonus?[['Base','$480'],['Extra','$60'],['This pay','$540']]:
 cut?[['Before','$480'],['After','$432'],['Change','−$48']]:[['Before','$480'],['After','$528'],['Change','+$48']]
 return <>
  <SceneBase/>
  <Person x={72} y={116} i={0} gesture="point"/>
  <Board x={126} y={20} w={147} h={140} title={title} rows={rows} active={bonus||cut||kind==='raise'?1:earn||wage?2:0} footer="Fictional pay example"/>
  <Type t={rate?'The amount for each hour worked.':earn?'Receives money for doing work.':wage?'Money for the time worked.':bonus?'Extra on top of regular pay.':cut?'Base pay is lower.':'Base pay is higher.'}/>
 </>
}
function Week({x=36,y=25,w=175,title,mark=[],label,pattern='days'}){
 const size=(w-28)/5
 return <g transform={`translate(${x} ${y})`} data-work35-calendar={pattern}>
  <rect width={w} height="111" rx="7" fill={paper} {...line}/>
  <Type x={w/2} y={20} t={title} size={title.length>16?10:12}/>
  <path d={`M9 29h${w-18}`} stroke="#9aa88c" strokeWidth="1.55"/>
  {['M','T','W','T','F'].map((d,i)=><g key={i}>
   <rect x={14+i*size} y="50" width={size-4} height="31" rx="3" fill={mark.includes(i)?sage:'#e7dbbf'} stroke="#b5a78b" strokeWidth="1.3"/>
   <Type x={12+(i+.5)*size} y={69} t={d} size={11}/>
  </g>)}
  <Type x={w/2} y={99} t={label} size={9.9}/>
 </g>
}
function Leave({kind}){
 const announcement=kind==='call in sick',sick=kind==='sick leave',long=kind==='maternity leave',starts=kind==='go on maternity leave',pa=kind==='paid time off (PTO)',annual=kind==='annual vacation',vacation=kind==='vacation',day=kind==='day off',mid=kind==='break'
 if(announcement||starts||mid)return <>
  <SceneBase cool/>
  <Person x={68} y={116} i={0} gesture={announcement?'phone':'point'}/>
  {announcement?<><Bubble x={101} y={27} w={175} text="I’m sick and can’t come in today."/><Board x={143} y={77} w={125} h={67} title="Message to work" rows={ [['Today']] }/></>:
   starts?<><Bubble x={101} y={24} w={170} text="Leave starts before the birth."/><Week x={142} y={61} w={125} title="Start week" mark={[0]} label="Starts on Monday" pattern="starts"/></>:
   <><Type x={199} y={46} t="During a shift"/><path d="M139 82h124" stroke="#a6aa91" strokeWidth="8" strokeLinecap="round"/>
    <path d="M183 82h34" stroke={sea} strokeWidth="12" strokeLinecap="round"/>
    <Type x={200} y={106} t="A short pause"/><path d="M133 133h33v11h-33Z" fill={sage} {...line}/></>}
  <Type y={starts?185:178} t={announcement?'The worker contacts the workplace.':starts?'Starting a period away around a birth.':'A pause within the working day.'}/>
 </>;
 return <>
  <SceneBase cool/>
  <Person x={61} y={113} i={0}/>
  {sick?<Week x={107} y={27} w={165} title="Absence record" mark={[1,2]} label="Away due to illness" pattern="sick"/>:
   long?<Week x={107} y={27} w={165} title="Time away from work" mark={[0,1,2,3,4]} label="Around a child’s birth" pattern="maternity"/>:
   pa?<Week x={107} y={27} w={165} title="Approved time away" mark={[2,3]} label="Still paid for these days" pattern="paid"/>:
   annual?<Week x={107} y={27} w={165} title="Yearly allowance" mark={[0,1,2,3,4]} label="Planned time away" pattern="annual"/>:
   vacation?<Week x={107} y={27} w={165} title="A week away" mark={[0,1,2,3,4]} label="Not at work this week" pattern="vacation"/>:
   <Week x={107} y={27} w={165} title="This week’s roster" mark={[2]} label={day?'Wednesday: not working':'I’m off on Wednesday.'} pattern="day-off"/>}
  <Type t={sick?'A period away due to illness.':long?'Time away around the birth of a child.':pa?'Time away while still receiving pay.':annual?'Time off that recurs each year.':vacation?'Time away from work or usual duties.':day?'One day without a shift.':'The person isn’t due to work that day.'}/>
 </>
}
function Endings({kind}){
 const fired=kind==='get fired',prom=kind==='promotion',end=kind==='retire'||kind==='retirement',n=kind==='made redundant'
 return <>
  <SceneBase/>
  <Person x={66} y={end?105:113} i={0} gesture="point"/>
  {end&&<>
   <Desk x={24} y={142} w={80}/>
   {kind==='retire'?<><rect x="90" y="133" width="16" height="11" rx="2" fill={sea} {...line}/><path d="M94 137h8" stroke={paper} strokeWidth="1.5" strokeLinecap="round"/></>:
    <><path d="M70 124q15-8 25 2v15q-13-8-25-4-13-4-25 1v-14q13-6 25 0Z" fill={paper} {...line}/><path d="M70 124v12" fill="none" {...line} strokeWidth="1.1"/></>}
  </>}
  {prom?<Board x={119} y={24} w={155} h={132} title="At the same workplace" rows={ [['Before: Team member'],['Now: Team lead'],['More responsibility']] } active={1} footer="Fictional example"/>:
   end?<Board x={119} y={24} w={155} h={132} title={kind==='retire'?'Leaving working life':'Life after leaving work'} rows={kind==='retire'?[['Last workday: Friday'],['Steps away from work']]:[['Has finished working'],['Now in a new phase']]} active={0} footer="Fictional example"/>:
   <Board x={119} y={24} w={155} h={132} title={fired?'An individual dismissal':'A position is cut'} rows={fired?[['Person is dismissed'],['The role continues']]:[['Team needs fewer roles'],[n?'Position no longer needed':kind==='laid off'?'No longer in this role':'Will lose this position']]} active={1} footer={n?'Common U.K. wording':'Fictional example'}/>}
  <Type t={prom?'The person takes a higher role.':end?(kind==='retire'?'The action of ending working life.':'The period after ending working life.'):(fired?'Dismissed in this example.':'A job ends because fewer staff are needed.')}/>
 </>
}
export default function Work35Context({kind}){
 const Scene=['apprentice','client','co-worker','colleague','intern'].includes(kind)?People:
 ['employment','hours','nine-to-five job','permanent','remote work','temporary'].includes(kind)?Schedule:
 ['bonus','earn','hourly rate','pay cut','raise','wages'].includes(kind)?Pay:
 ['annual vacation','break','call in sick','day off','go on maternity leave','have a day off','maternity leave','paid time off (PTO)','sick leave','vacation'].includes(kind)?Leave:Endings
 return <VocabSvgCanvas bg={wall}><g data-work35-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
