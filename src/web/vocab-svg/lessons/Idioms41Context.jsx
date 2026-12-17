import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#455952',bg='#e8e4d1',paper='#f3edda',sage='#9bb29a',pale='#d2dbc5',wood='#bea586',teal='#78989a',rust='#b27c65'
const line={stroke:ink,strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round'}
const planning={
 'ahead of the game':{title:'Ready before opening day',left:'Wed',right:'Fri',sub:'The supplies are already ready.',content:'early'},
 'change of pace':{title:'A different kind of afternoon',left:'Morning',right:'Afternoon',sub:'From desk work to being outdoors.',content:'change'},
 'game plan':{title:'How we’ll open Friday',left:'Prepare stock',right:'Test doors',sub:'A practical plan before starting.',content:'plan'},
 'get down to business':{title:'From small talk to doing the job',left:'Catch up',right:'Plan the launch',sub:'The group starts the main work.',content:'work'},
 'get the ball rolling':{title:'What starts the job?',left:'Draft ready',right:'First quote sent',sub:'One action puts things in motion.',content:'first'},
 'raise the bar':{title:'Agree on a higher standard',left:'1 check',right:'2 checks',sub:'Make the expectation higher up front.',content:'standards'},
 'think outside the box':{title:'No new signboard available',left:'Cannot buy one',right:'Reuse the old board',sub:'A different solution works.',content:'idea'},
}
const people={
 'ball is in your court':{top:'Maya sends two choices.',bottom:'Now Jo decides.',topic:'Jo’s decision',kind:'turn'},
 'circle back':{top:'“Let’s come back to the sign Tuesday.”',bottom:'The same issue, discussed again later.',topic:'Sign · Tue',kind:'return'},
 'in a nutshell':{top:'Signs ready, staff briefed, doors tested',bottom:'Ready to open Friday at 9.',topic:'In one line',kind:'brief'},
 'on the same page':{top:'Maya: Friday at nine',bottom:'Jo: Friday at nine',topic:'Same plan',kind:'match'},
 'take it offline':{top:'Discussed in the group',bottom:'These two talk separately later.',topic:'One-to-one later',kind:'separate'},
 'touch base':{top:'“All set for Friday?”',bottom:'A short check-in with Jo.',topic:'Quick check',kind:'check'},
 'win-win':{top:'Jo gets the morning shift.',bottom:'The shop gets Friday covered.',topic:'Both benefit',kind:'both'},
}
const deals={
 'ballpark figure':{title:'Before a firm price',amount:'About $200',desc:'A rough estimate, not a quote.',icon:'estimate'},
 'corner the market':{title:'One supplier fills nine of ten orders',amount:'9 / 10',desc:'Very strong control of this market.',icon:'share'},
 'do something by the book':{title:'Follow the stated procedure',amount:'All checks done',desc:'No skipped steps.',icon:'rules'},
 'red tape':{title:'Job waits for another approval',amount:'Still waiting',desc:'The process is slowing down the work.',icon:'wait'},
 'throw money down the drain':{title:'Printed flyers with the wrong date',amount:'$50 spent',desc:'They can’t be used.',icon:'waste'},
}
export const idioms41Terms=Object.freeze([...Object.keys(planning),...Object.keys(people),...Object.keys(deals)])

function Label({x=152,y,t,size=13,align='middle',weight=630}){
 return <text x={x} y={y} fill={ink} textAnchor={align} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>
}
function Actor({x,y,who=0,s=.85,left=false}){
 const skin=['#bd9276','#a77a65','#c9a588'][who],coat=[sage,teal,rust][who]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s},${s})`} {...line}>
  <path d="M-24 34q5-22 16-26 10-6 21 2 11 8 13 24Z" fill={coat}/>
  <path d="M-5-7h11V7H-5Z" fill={skin}/><ellipse cy="-19" rx="15" ry="18" fill={skin}/>
  <path d="M-13-12q-10-18 8-24 17-5 20 11-8 1-15-5-5 8-13 18Z" fill="#615344"/>
  <path d="M9-19h1m-5 10q4 2 6-1" fill="none" strokeWidth="1.15"/>
  <path d="M13 17q9 12 26 8" fill="none" stroke={skin} strokeWidth="5.4"/>
 </g>
}
function Sheet({x=0,y=0,s=1,style='paper'}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <rect x="-24" y="-27" width="48" height="54" rx="5" fill={style==='new'?sage:paper}/>
  {style==='clock'?<><circle r="15" fill={pale}/><path d="M0-9V0h-8" fill="none"/></>:
   style==='sign'?<><path d="M-19-7h38v14h-38Z" fill={wood}/><path d="M-12-1h24" fill="none" stroke={paper}/></>:
   style==='attention'?<><path d="M0-15V6m0 5v4" fill="none" stroke={rust} strokeWidth="3"/></>:
   <path d="M-14-12h28m-28 10h25m-25 10h22m-22 10h14" fill="none" stroke={teal} strokeWidth="1.55"/>}
  {(style==='new'||style==='check')&&<path d="M7 15l5 4 9-13" fill="none" stroke={ink} strokeWidth="2.4"/>}
 </g>
}
function Tag({x,y,t,w=114,h=25,active=false}){
 return <g><rect x={x-w/2} y={y-h/2} width={w} height={h} rx="5" fill={active?sage:paper} {...line}/><Label x={x} y={y+4} size={10.7} t={t}/></g>
}
function Arrow({x,y,w=36,reversed=false}){
 return <path d={reversed?`M${x+w} ${y}h-${w}m7-6-7 6 7 6`:`M${x} ${y}h${w}m-7-6 7 6-7 6`} fill="none" stroke={rust} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
}
function Desk({x=21,y=144,w=262}){
 return <g {...line}><rect x={x} y={y} width={w} height="9" rx="2" fill={wood}/>
 <path d={`M${x+8} ${y+9}v13m${w-16}-13v13`} fill="none"/></g>
}
function Workplace({d}){
 const {title,left,right,sub,content}=d
 return <g data-idiom41-work={content}>
  <Label y={35} t={title} size={title.length>30?12:15}/>
  {content==='plan'?<>
   <Tag x={57} y={72} w={87} t={left}/><Tag x={153} y={72} w={88} t={right}/><Tag x={248} y={72} w={86} t="Open at 9" active/>
   <Arrow x={100} y={72} w={13}/><Arrow x={196} y={72} w={13}/>
   <Sheet x={57} y={118} s={.65}/><Sheet x={153} y={118} s={.65} style="check"/><Sheet x={248} y={118} s={.65} style="clock"/>
  </>:<>
   <Tag x={76} y={64} t={left} w={110}/><Tag x={227} y={64} t={right} w={122} active/>
   <Arrow x={132} y={106} w={37}/>
   {content==='early'?<><Sheet x={76} y={106} style="check"/><Sheet x={227} y={106} style="clock"/></>:
    content==='change'?<><Actor x={59} y={113} who={0}/><Sheet x={105} y={111} s={.62}/><rect x="193" y="80" width="76" height="62" rx="5" fill="#d7e0ca"/><path d="M229 138l18-24 13 9 9-7v22Z" fill="#8fae95"/><circle cx="253" cy="95" r="8" fill="#e5c69a"/><Actor x={218} y={113} who={0}/><path d="M249 138V113m0 17q-12-1-10-10 5-5 10 5 9-11 15-7 5 9-15 12Z" fill={sage} {...line}/></>:
    content==='work'?<><Actor x={61} y={112}/><path d="M83 86h31v16h-12l-8 6 3-6h-14Z" fill={paper} {...line}/><Actor x={208} y={113} who={1}/><Sheet x={247} y={115} s={.60} style="new"/></>:
    content==='first'?<><Sheet x={76} y={109} s={.91}/><path d="M197 99h59v37h-59Zm0 0 29 23 30-23" fill={paper} {...line}/><path d="M204 93h46" stroke={rust} strokeWidth="2.1"/></>:
    content==='standards'?<><Sheet x={76} y={109} s={.92} style="check"/><Sheet x={209} y={113} s={.83} style="check"/><Sheet x={242} y={113} s={.83} style="check"/></>:
    <><Sheet x={75} y={111} s={.86} style="attention"/><Actor x={201} y={116}/><Sheet x={246} y={110} s={.87} style="sign"/></>}
  </>}
  <Desk/><Label y={176} size={sub.length>35?11:12.2} t={sub}/>
 </g>
}
function Together({d}){
 const {top,bottom,topic,kind}=d
 return <g data-idiom41-talk={kind}>
  <Label y={38} size={top.length>33?11.4:13.9} t={top}/>
  {kind==='brief'?<>
   <Sheet x={56} y={102} s={.81}/><Sheet x={80} y={104} s={.77}/><Sheet x={105} y={108} s={.75}/>
   <Arrow x={132} y={103} w={53}/><Tag x={234} y={105} w={90} t={topic} active/>
  </>:kind==='separate'?<>
   {[43,70,100].map((x,i)=><Actor key={x} x={x} y={107} who={i} s={.54}/>)}
   <Arrow x={127} y={105} w={36}/>
   <Actor x={217} y={106} who={0} s={.64}/><Actor x={254} y={106} who={1} left s={.64}/>
   <Tag x={232} y={136} w={109} h={22} t={topic} active/>
  </>:<>
   <Actor x={69} y={116} who={0}/><Actor x={236} y={116} who={1} left/>
   {kind==='turn'?<><Arrow x={102} y={114} w={88}/><Tag x={152} y={89} w={95} t={topic} active/></>:
    kind==='return'?<><Sheet x={151} y={102} s={.62} style="clock"/><Tag x={151} y={136} t={topic} w={90} active/></>:
    kind==='match'?<><Sheet x={112} y={94} s={.52} style="clock"/><Sheet x={192} y={94} s={.52} style="clock"/><Tag x={152} y={136} t={topic} w={92} active/></>:
    kind==='check'?<><path d="M122 79h60v29h-30l-8 8v-8h-22Z" fill={paper} {...line}/><Tag x={152} y={137} t={topic} w={95} active/></>:
    <><Arrow x={132} y={92} w={37}/><Arrow x={132} y={112} w={37} reversed/><Tag x={152} y={137} t={topic} w={96} active/></>}
  </>}
  <Desk x={24} y={153} w={256}/><Label y={177} size={bottom.length>35?11:12} t={bottom}/>
 </g>
}
function Trade({d}){
 const {title,amount,desc,icon}=d
 return <g data-idiom41-deal={icon}>
  <Label y={39} size={title.length>34?11.9:14} t={title}/>
  {icon==='share'?<g>{Array.from({length:10},(_,i)=>{
   const x=43+i*24;return <g key={i} {...line}><path d={`M${x-9} 87h18v22h-18Z`} fill={i<9?sage:wood}/><path d={`M${x-9} 91h18m-9-4v9`} fill="none"/></g>
  })}</g>:icon==='estimate'?<><Actor x={77} y={112}/><path d="M112 66h145v42h-123l-20 12 5-12h-7Z" fill={paper} {...line}/><Label x={184} y={93} t={amount} size={19}/></>:
  icon==='rules'?<><Sheet x={89} y={101} style="check"/><Arrow x={116} y={103} w={69}/><Sheet x={217} y={101} style="new"/></>:
  icon==='wait'?<><Sheet x={79} y={99} s={.74}/><Sheet x={133} y={104} s={.74}/><Sheet x={184} y={107} s={.74}/><Sheet x={235} y={102} s={.72} style="clock"/></>:
  <><Sheet x={91} y={99} s={.82}/><Sheet x={119} y={107} s={.74}/><Arrow x={149} y={103} w={43}/><path d="M206 91h46l-7 40h-33Z" fill={teal} {...line}/><path d="M204 91h49m-32 7 2 25m14-25-3 25" fill="none" {...line}/></>}
  {icon!=='estimate'&&<Label y={143} size={17} t={amount}/>}
  <Label y={174} size={desc.length>35?11:12.3} t={desc}/>
 </g>
}
export function Idioms41Art({kind}){
 return <VocabSvgCanvas bg={bg}><g data-idiom41-art={kind}>
  <rect y="151" width="304" height="41" fill={pale}/>
  {planning[kind]?<Workplace d={planning[kind]}/>:people[kind]?<Together d={people[kind]}/>:<Trade d={deals[kind]}/>}
 </g></VocabSvgCanvas>
}
