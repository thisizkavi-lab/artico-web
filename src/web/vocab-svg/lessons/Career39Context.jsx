import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#455951',cream='#f4ecdb',room='#e7e5d4',sage='#91a991',teal='#729294',rust='#b3826c',tan='#c8aa88',muted='#8e9f90',frost='#d6ddc8',paper='#f6f0de'
const frame={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
const roles={
 'bottom of the career ladder':{labels:['New to the team','First role'],stage:'first'},
 'career path':{labels:['Trainee','Technician','Supervisor'],stage:'path'},
 'dead-end job':{labels:['Same duties','No route to grow'],stage:'stuck'},
 'get ahead':{labels:['Learned a new skill','More responsibility'],stage:'progress'},
 'hold a position':{labels:['Maya · Technician','Her current role'],stage:'current'},
 promote:{labels:['Technician','Supervisor'],stage:'rise'},
 'set your sights on something':{labels:['One goal','I want to run the workshop.'],stage:'goal'},
 'step down':{labels:['Ran the team','Leaves that role'],stage:'down'},
}
const hiring={
 fire:{labels:['Maya runs the shop.','Maya ends the work agreement.'],scene:'employer'},
 fired:{labels:['Jo’s last shift','The employer ended the agreement.'],scene:'worker'},
 'lay off':{labels:['From three posts to two','The business removes one job.'],scene:'post'},
 quit:{labels:['Jo tells Maya','I’ve decided to leave.'],scene:'self'},
 'take on someone':{labels:['New team member','The business brings someone in.'],scene:'welcome'},
 'take someone on':{labels:['New team member','The business brings someone in.'],scene:'welcome'},
}
const doing={
 'have your hands full':{labels:['On the phone','Another request is waiting.'],scene:'occupied'},
 lead:{labels:['Maya shows a direction','The team works toward it.'],scene:'guide'},
 manage:{labels:['People, time and supplies','Maya keeps the work organized.'],scene:'organize'},
 project:{labels:['Replace the shop sign','Design → Make → Install'],scene:'whole'},
 'snowed under':{labels:['Orders arriving','More work than Jo can finish.'],scene:'flood'},
 'tackle something head-on':{labels:['Sign won’t fit','Jo talks through the problem now.'],scene:'direct'},
 task:{labels:['One job to do','Attach the sign.'],scene:'single'},
 'up to your ears':{labels:['Jo is very busy','Three orders due together.'],scene:'packed'},
 'up to your eyeballs':{labels:['Jo is very busy','Three orders due together.'],scene:'packed'},
 'give and take':{labels:['I can cover Monday.','I’ll take Friday.'],scene:'swap'},
 'go the extra mile':{labels:['The required work is done.','Jo also checks it will last.'],scene:'extra'},
 train:{labels:['Maya shows how','Jo tries the same task.'],scene:'teach'},
}
export const career39Terms=Object.freeze([...Object.keys(roles),...Object.keys(hiring),...Object.keys(doing)])
function Type({x=152,y,t,size=13,align='middle',weight=630}){
 return <text x={x} y={y} textAnchor={align} fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>
}
function Figure({x,y,who=0,s=1,left=false,reach=true,call=false}){
 const skin=['#bd8f71','#a5745e','#d2ac8e'][who],coat=[sage,teal,rust][who],hair=['#595143','#50483f','#725d50'][who]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s} ${s})`} {...frame}>
  <path d="M-24 41q3-22 13-30 12-7 25 1 9 8 14 29Z" fill={coat}/>
  <path d="M-4-5h11V7H-4Z" fill={skin}/>
  <ellipse cx="0" cy="-18" rx="15.3" ry="18.7" fill={skin}/><path d="M-14-9q-11-22 8-27 17-5 22 11-9 1-15-6-7 10-15 22Z" fill={hair}/>
  <path d="M8-18h1m-4 9q4 1 6-1" fill="none" strokeWidth="1.1"/>
  {reach&&<path d="M12 19q9 12 28 7" fill="none" stroke={skin} strokeWidth="6.8"/>}
  {call&&<><path d="M12 23Q25 15 15-4" fill="none" stroke={skin} strokeWidth="7"/><rect x="12" y="-13" width="6" height="14" rx="2" transform="rotate(-20 15 -6)" fill={ink}/></>}
 </g>
}
function Panel({x,y,w=97,h=46,word,select=false}){
 return <g {...frame}><rect x={x-w/2} y={y-h/2} width={w} height={h} rx="6" fill={select?sage:cream}/>
 <Type x={x} y={y+4} size={10.7} t={word}/></g>
}
function Arrow({x,y,w=29,color=rust}){
 return <path d={`M${x} ${y}h${w}m-6-5 6 5-6 5`} stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
}
function Bench({x=29,y=148,w=246}){
 return <g {...frame}><rect x={x} y={y} width={w} height="9" rx="2" fill={tan}/><path d={`M${x+11} ${y+9}v14m${w-22}-14v14`} fill="none"/></g>
}
function Sheet({x,y,s=1,check=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...frame}>
  <rect x="-18" y="-24" width="36" height="48" rx="3" fill={paper}/><path d="M-11-13h22m-22 7h21m-21 7h19m-19 9h13" fill="none" stroke={teal} strokeWidth="1.4"/>
  {check&&<path d="M2 12l4 4 9-11" fill="none" stroke={rust} strokeWidth="2.3"/>}
 </g>
}
function Sign({x,y,s=1,bad=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...frame}>
  <rect x="-34" y="-14" width="68" height="28" rx="3" fill={tan}/>
  <path d="M-17-5h34m-34 8h26" stroke={cream} strokeWidth="2"/>
  <circle cx="-27" cy="0" r="2.2" fill={ink}/><circle cx="27" cy="0" r="2.2" fill={ink}/>
  {bad&&<path d="M27 0h16m-5-8 9 7-9 8" fill="none" stroke={rust} strokeWidth="2.4"/>}
 </g>
}
function RoleStory({d}){
 const {labels,stage}=d
 return <g data-career39-role={stage}>
  {stage==='path'?<>
   {labels.map((label,i)=>{const x=55+i*97;return <g key={label}><Figure x={x} y={87} s={.8} reach={i!==2}/><Panel x={x} y={138} w={87} h={28} word={label} select={i===2}/>{i<2&&<Arrow x={x+36} y={103} w={24}/>}</g>})}
   <Type y={177} size={12} t="One route through several roles"/>
  </>:stage==='rise'||stage==='down'||stage==='stuck'?<>
   <Figure x={72} y={110} s={.94} reach={stage!=='down'}/><Figure x={232} y={110} s={.94} left reach={stage==='rise'}/>
   <Panel x={72} y={50} w={113} h={33} word={labels[0]}/><Panel x={232} y={50} w={122} h={33} word={labels[1]} select={stage==='rise'}/>
   {stage==='stuck'?<><Type x={72} y={75} size={10.5} t="Year 1"/><Type x={232} y={75} size={10.5} t="Year 3"/><path d="M114 106h69m-56 12h69m-77-5-6-7 6-6m72 12 6 6-6 6" stroke={muted} strokeWidth="2" fill="none"/></>:<Arrow x={115} y={110} w={73}/>}
   <Bench/><Type y={177} size={11.8} t={stage==='rise'?'Same person · more responsibility':stage==='down'?'Steps out of a senior role':'Same work, year after year'}/>
  </>:<>
    <Figure x={84} y={111} s={1.16} reach={stage!=='goal'}/>
    {stage==='progress'?<><Figure x={211} y={112} s={.84} who={1} left/><Sign x={156} y={125} s={.75}/></>:stage==='goal'?<Panel x={204} y={109} w={153} h={43} word={labels[1]}/>:<Sheet x={214} y={112} s={.80} check={stage==='current'}/>}
    <Panel x={153} y={47} w={193} h={37} word={labels[0]} select={stage==='current'}/><Bench/>
    {stage!=='goal'&&<Type y={177} size={12} t={labels[1]}/>}
  </>}
 </g>
}
function Hiring({d}){
 const {scene,labels}=d
 return <g data-career39-hiring={scene}>
  <Type y={37} size={15} t={labels[0]}/>
  {scene==='post'?<>
   {[[38,0],[77,1],[116,2],[201,0],[246,2]].map(([x,who],i)=><g key={x} data-career39-job={i<3?'before':'after'}><Figure x={x} y={104} who={who} s={.59} reach={false}/></g>)}
   <path d="M24 132h112m43 0h81" stroke={muted} strokeWidth="2" fill="none"/>
   <Arrow x={137} y={99} w={43}/>
   <circle cx="77" cy="80" r="9" fill={paper} stroke={rust} strokeWidth="1.6"/><path d="M74 77l6 6m-6 0 6-6" stroke={rust} strokeWidth="2"/>
  </>:scene==='worker'?<>
    <Figure x={155} y={109} who={1} s={1.13} reach={false}/><path d="M228 77h35v70h-35Z" fill={frost} {...frame}/><path d="M238 113h3" stroke={ink} strokeWidth="2"/><Sheet x={86} y={116} s={.83}/>
  </>:<>
   <Figure x={88} y={110} who={0} s={.93} reach={scene==='employer'||scene==='welcome'}/>
   <Figure x={217} y={110} who={1} s={.93} left reach={scene==='self'||scene==='welcome'}/>
   {scene==='self'?<path d="M138 91h43v17h-10l5 7-14-7h-24Z" fill={paper} {...frame}/>:<Sheet x={152} y={121} s={.66} check={scene==='welcome'}/>}
  </>}
  <Bench/><Type y={177} size={12} t={labels[1]}/>
 </g>
}
function Process({single=false}){
 return <>{(single?['Attach']:['Design','Make','Install']).map((v,i)=>{
  const x=single?219:55+i*97;
  return <g key={v}><Panel x={x} y={129} w={82} h={28} word={v} select={single}/>{!single&&i<2&&<Arrow x={x+41} y={129} w={15}/>}</g>
 })}</>
}
function Work({d}){
 const {scene,labels}=d
 return <g data-career39-work={scene}>
  <Type y={36} size={labels[0].length>26?12.5:15} t={labels[0]}/>
  {scene==='whole'?<><Sign x={152} y={80} s={1.06}/><Process/></>:
   scene==='swap'?<>
    <Figure x={77} y={114} s={.78}/><Figure x={227} y={114} s={.78} who={1} left/>
    <Panel x={151} y={86} w={100} h={30} word="Switch shifts" select/><Arrow x={128} y={127} w={36}/><path d="M167 142h-40m5-4-5 4 5 4" fill="none" stroke={teal} strokeWidth="2"/>
   </>:
   ['occupied','flood','packed','organize'].includes(scene)?<>
    <Figure x={81} y={113} who={scene==='organize'?0:1} s={.96} call={scene==='occupied'} reach={scene!=='occupied'}/>
    {scene==='organize'?<><Panel x={184} y={78} w={80} h={28} word="People"/><Panel x={216} y={111} w={107} h={31} word="Schedule"/><Sheet x={163} y={127} s={.5} check/></>:
     scene==='occupied'?<><Sheet x={153} y={115} s={.58}/><Figure x={230} y={112} who={2} s={.84} left/><path d="M183 79h35v15h-5l-6 6v-6h-24Z" fill={paper} {...frame}/></>:
      <>{(scene==='flood'?[141,164,187,211,235]:[157,190,224]).map((x,i)=><Sheet key={x} x={x} y={scene==='flood'?125-i%3*14:109} s={scene==='flood'?.62:.84}/>)}{scene==='flood'&&<path d="M253 70v25m-6-7 6 7 6-7" fill="none" stroke={rust} strokeWidth="2.2"/>}</>}
   </>:<>
    <Figure x={74} y={111} who={scene==='extra'||scene==='direct'?1:0} s={.83}/>
    {scene!=='single'&&<Figure x={231} y={108} who={scene==='extra'||scene==='direct'?0:1} s={.83} left/>}
    <Sign x={148} y={132} s={.87} bad={scene==='direct'}/>
    {scene==='single'?<Process single/>:scene==='guide'?<Arrow x={124} y={81} w={57}/>:scene==='teach'?<><Sheet x={151} y={90} s={.56}/><path d="M129 76 123 70m54 6 7-7" stroke={rust} strokeWidth="2.2"/></>:scene==='extra'?<><Sheet x={171} y={88} s={.63} check/><path d="M131 120v-22m-5 6 5-6 5 6" fill="none" stroke={teal} strokeWidth="2"/></>:<path d="M135 78h37v17h-15l-9 6v-6h-13Z" fill={paper} {...frame}/>}
   </>}
  {scene!=='whole'&&<Bench/>}
  <Type y={177} size={labels[1].length>30?11.3:12} t={labels[1]}/>
 </g>
}
export function Career39Art({kind}){
 return <VocabSvgCanvas bg={room}>
  <g data-career39-art={kind}>
   <path d="M0 156h304v36H0Z" fill={frost}/>
   {roles[kind]?<RoleStory d={roles[kind]}/>:hiring[kind]?<Hiring d={hiring[kind]}/>:<Work d={doing[kind]}/>}
  </g>
 </VocabSvgCanvas>
}
