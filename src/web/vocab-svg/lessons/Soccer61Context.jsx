import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#40564f',grass='#a3bda0',pale='#e7ecdb',turf='#8fac91',light='#eff0d9',linepaint='#eaf0d7',
 blue='#7f9da5',clay='#ad7d73',teal='#709689',sand='#b4a487',gold='#d0b478',skin='#c39880',slate='#657977'
const line={stroke:ink,strokeWidth:1.62,strokeLinecap:'round',strokeLinejoin:'round'}
const positions=['defender','forward (soccer player)','midfielder','striker']
const persons=['goalkeeper / goalie (informal)','linesman','referee','security','steward']
const kit=['bar (goalpost)','field (sports)','goalpost','net','penalty spot','pitch (sports)','goal']
const kicks=['corner kick','free kick','kickoff','penalty','tackle']
const time=['full time','halftime / half time','injury time','stoppage time']
const cards=['be booked','be sent off','booked','sent off']
export const soccer61Terms=Object.freeze([...positions,...persons,...kit,...kicks,...time,...cards])
const captions={
 defender:'Protects the team’s own goal area','forward (soccer player)':'Plays in attack, nearer the other goal',
 midfielder:'Links defence and attack in the middle',striker:'An attacking role especially focused on scoring',
 'goalkeeper / goalie (informal)':'The player who guards the goal',
 linesman:'The assistant referee works along the touchline',referee:'The match official makes decisions on the field',
 security:'Keeps entrances and crowds safe',steward:'Helps spectators find their way and seats',
 'bar (goalpost)':'The horizontal bar across the two posts','field (sports)':'The marked surface where the match is played',
 goalpost:'One of the upright posts beside the opening',net:'The mesh behind the goal frame',
 'penalty spot':'The marked point for a penalty kick','pitch (sports)':'Another name for a marked playing field',
 goal:'The opening fixed by the posts and bar',
 'corner kick':'Play restarts at the corner arc','free kick':'A restart after an offence, from its position',
 kickoff:'The restart uses the center mark',penalty:'A kick from the penalty spot against the goalkeeper',
 tackle:'A player challenges for possession of the ball',
 'full time':'The second half and added time have ended','halftime / half time':'The break between the two halves',
 'injury time':'An injury stoppage is one reason for added time',
 'stoppage time':'Extra minutes make up for time lost during play',
 'be booked':'The referee shows a yellow card to the player',
 'be sent off':'The referee dismisses the player with a red card',
 booked:'A yellow-card caution has been recorded','sent off':'The dismissed player has left the field',
}
function Word({x,y,text,fill=ink,size=12,strong=680}){
 return <text x={x} y={y} fill={fill} fontFamily="system-ui,sans-serif" textAnchor="middle" dominantBaseline="middle" fontWeight={strong} fontSize={size}>{text}</text>
}
function Football({x,y,r=4}){
 return <g transform={`translate(${x} ${y}) scale(${r/4})`}><circle r="4" fill={light} stroke={ink} strokeWidth=".65"/><path d="M-1-2l2-.2 1.5 2-1.1 1.8h-2.2l-1.6-1.6Z" fill={ink}/></g>
}
function Player({x,y,s=1,face=1,shirt=teal,legs=[[-9,35],[14,35]],hands=[[-20,0],[27,-5]],stripes=false,num}){
 return <g transform={`translate(${x} ${y}) scale(${s*face} ${s})`} {...line}>
  <path d={`M-8 2Q-9 20 ${legs[0].join(' ')}M7 3Q12 18 ${legs[1].join(' ')}`} stroke={slate} strokeWidth="7" fill="none"/>
  <path d={`M-10-26Q-15-9 ${hands[0].join(' ')}M12-26Q17-15 ${hands[1].join(' ')}`} stroke={skin} strokeWidth="6.2" fill="none"/>
  <path d="M-13-29Q1-35 14-29l3 32q-16 7-30 0Z" fill={shirt}/>
  {stripes&&<path d="M-10-17h24m-24 7h24" fill="none" stroke={light} strokeWidth="2.4"/>}
  <ellipse cy="-44" rx="9.1" ry="11" fill={skin}/>
  <path d="M-9-44q-2-12 8-12 10 0 11 8-5 0-12-3-3 6-7 7Z" fill="#65746a"/>
  <circle cx="6" cy="-43" r="1.17" fill={ink} stroke="none"/>
  {hands.map((p,i)=><circle key={i} cx={p[0]} cy={p[1]} r="4" fill={skin} stroke="none"/>)}
  {legs.map((p,i)=><path key={i} d={`M${p[0]-5} ${p[1]}h13`} stroke={ink} strokeWidth="3.5"/>)}
  {num!==undefined&&<text x="1" y="-10" textAnchor="middle" fontSize="12" fontWeight="750" fill={light} stroke="none" transform={`scale(${face} 1)`}>{num}</text>}
 </g>
}
function GroundLine(){
 return <>
  <path d="M0 103q102-25 188-9 66-13 116-10v73H0Z" fill="#bcceae"/>
  <path d="M0 129h304v28H0Z" fill={grass}/>
  <path d="M0 143h304" fill="none" stroke={linepaint} strokeWidth="2"/>
 </>;
}
function Pitch({focus,interactive=false}){
 const rect=[28,39,249,111]
 return <g data-soccer61-part="same-pitch">
  <rect x="24" y="35" width="257" height="119" rx="6" fill={grass}/>
  {[0,2,4].map(i=><rect key={i} x={29+i*41} y="39" height="111" width="41" fill="#91b398"/>)}
  <path d="M28 39h249v111H28Zm124 0v111M28 69h37v52H28m249-52h-37v52h37m-247-39h14v25H30m245-25h-14v25h14" fill="none" stroke={linepaint} strokeWidth="1.8"/>
  <circle cx="152" cy="95" r="20" fill="none" stroke={linepaint} strokeWidth="1.6"/>
  <circle cx="152" cy="95" r="2.2" fill={linepaint}/>
  <circle cx="251" cy="95" r="2.2" fill={linepaint}/>
  <circle cx="52" cy="95" r="2.2" fill={linepaint}/>
  <path d="M278 86h9v18h-9M28 86h-9v18h9m10-65q2 7-9 9m239-9q2 8 9 9m-249 94q9-1 10 8m229 0q2-9 10-9" fill="none" stroke={linepaint} strokeWidth="1.4"/>
  {focus==='pitch (sports)'&&<rect x={rect[0]} y={rect[1]} width={rect[2]} height={rect[3]} fill="none" stroke={ink} strokeWidth="2.3" data-soccer61-part="boundaries"/>}
 </g>
}
function Position({term}){
 const key={defender:[73,92],midfielder:[145,109],'forward (soccer player)':[212,81],striker:[232,98]}[term]
 const faint=[[51,96],[84,70],[86,119],[140,80],[163,119],[215,80],[219,105],[255,91]]
 return <><Pitch/>
  <path d="M191 24h64m-8-6 8 6-8 6" fill="none" stroke={ink} strokeWidth="1.9"/>
  <Word x={153} y={24} text="Attacking" size={9.3}/>
  {faint.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4.3" fill={i===7?blue:teal} opacity=".64" stroke={linepaint} strokeWidth=".9"/>)}
  <circle cx={key[0]} cy={key[1]} r="11" fill={light}/>
  <circle cx={key[0]} cy={key[1]} r="7.15" fill={ink} stroke="#c3d6af" strokeWidth="1.55" data-soccer61-part="highlighted-position"/>
  {term==='striker'&&<><path d="M240 98h17" fill="none" stroke={clay} strokeWidth="1.9" strokeDasharray="3 3"/><Football x={257} y={98} r={3.3}/></>}
 </>;
}
function GoalFrame({focus}){
 const is=(name)=>focus===name
 return <g {...line} data-soccer61-part="same-goal">
  <path d="M70 131V62h131v69L239 146V80l-38-18m-131 69 37 15h132" fill="#bfd0b7"/>
  <path d="M72 69l35 16v61m-15-77 37 16v61m-15-77 37 16v61m-15-77 37 16v61m-15-77 37 16v61m-15-77 37 16v61m-15-77 37 16v61M73 77h126l40 17M73 91h126l40 17M73 103h126l40 17M73 115h126l40 17M73 127h126l40 17" stroke={is('net')?ink:'#7f9e8c'} strokeWidth={is('net')?1.3:.9} fill="none"/>
  <path d="M70 132V62h131v70" fill="none" stroke={light} strokeWidth="5.2" />
  {is('bar (goalpost)')&&<path data-soccer61-part="crossbar" d="M70 62h131" stroke={clay} fill="none" strokeWidth="5.4"/>}
  {is('goalpost')&&<path data-soccer61-part="upright" d="M70 62v71" stroke={clay} fill="none" strokeWidth="5.4"/>}
  {is('net')&&<path data-soccer61-part="mesh" d="M218 111h27l12-17" stroke={clay} fill="none" strokeWidth="1.9"/>}
  {is('goal')&&<path data-soccer61-part="whole-opening" d="M70 132V62h131v70" fill="none" stroke={clay} strokeWidth="4.25"/>}
 </g>
}
function Kit({term}){
 if(term==='field (sports)'||term==='pitch (sports)')return <><Pitch focus={term}/><path d="M152 22v13m-5-7 5 7 5-7" fill="none" stroke={ink} strokeWidth="1.55"/></>;
 if(term==='penalty spot')return <><Pitch/>
  <path d="M247 95h-49l-20-34" stroke={ink} fill="none" strokeWidth="1.55"/>
  <circle cx="251" cy="95" r="8" fill="none" stroke={clay} strokeWidth="1.65"/>
  <circle cx="251" cy="95" r="2.85" fill={ink} data-soccer61-part="mark"/>
 </>;
 return <><GroundLine/><GoalFrame focus={term}/></>;
}
function Flag({x,y}){
 return <g {...line}><path d={`M${x} ${y}v-31`} fill="none"/><path d={`M${x} ${y-31}l13 3v17l-13-3Z`} fill={gold}/><path d={`M${x} ${y-31}l7 2v7l-7-2Zm7 9 6 2v6l-6-1Z`} fill={clay} stroke="none"/></g>
}
function PersonRole({term}){
 if(term==='goalkeeper / goalie (informal)')return <><GroundLine/><GoalFrame/>
  <Player x={139} y={116} s={.83} shirt={clay} hands={[[-23,-18],[36,-27]]}/>
  <circle cx="169" cy="93" r="5.3" fill={light} {...line}/><circle cx="120" cy="101" r="5.0" fill={light} {...line}/>
  <Football x={174} y={87} r={5.3}/>
 </>;
 if(term==='linesman')return <><GroundLine/>
  <path d="M0 120h304v16H0Z" fill={sand}/><path d="M0 135h304" stroke={linepaint} strokeWidth="3.2"/>
  <Player x={133} y={100} s={.83} shirt={gold} hands={[[-19,2],[32,-31]]}/>
  <Flag x={159} y={74}/><Football x={201} y={141} r={3.8}/>
 </>;
 if(term==='referee')return <><Pitch/>
  <Player x={139} y={107} s={.74} shirt={gold} hands={[[-21,2],[37,-36]]}/>
  <Player x={210} y={112} s={.61} shirt={clay} hands={[[-15,5],[29,-3]]}/>
  <path d="M165 79l-8-1m-1-4 7-2" fill="none" stroke={ink} strokeWidth="1.5"/>
 </>;
 const steward=term==='steward'
 return <>
  <path d="M0 127h304v29H0Z" fill={sand}/>
  {steward?<g {...line} fill={blue}>
   {[0,1,2].flatMap(i=>[0,1].map(j=><rect key={i*2+j} x={171+i*27} y={70+j*30} width="22" height="20" rx="3"/>))}
   <path d="M163 127h96m-86-66h56" fill="none" stroke={sand} strokeWidth="3.5"/>
   <Word x={192} y={60} text="Seats" size={9.5}/>
  </g>:<g {...line}><path d="M149 129V65h84v62m-94-56h108m-87 55V77m60 0v49" fill="none" stroke={slate} strokeWidth="3"/>
   <rect x="157" y="52" width="69" height="15" rx="2" fill={light}/>
   <Word x={191} y={60} text="Gate" size={9.5}/>
  </g>}
  <Player x={110} y={106} s={.87} shirt={steward?gold:slate} stripes={steward} hands={steward?[[-15,4],[47,-21]]:[[-17,0],[22,-18]]}/>
  <Player x={200} y={125} s={.55} shirt={blue} hands={[[-21,5],[21,4]]}/>
 </>;
}
const placement={'corner kick':[273,43],kickoff:[152,95],penalty:[251,95],'free kick':[201,80],tackle:[178,102]}
function Kick({term}){
 const [x,y]=placement[term],tackle=term==='tackle'
 return <><Pitch/>
  <circle cx={x} cy={y} r={term==='corner kick'?10:9} fill="none" stroke={clay} strokeWidth="1.95"/>
  <Football x={x} y={y} r={4.2}/>
  {term==='corner kick'?<><path d="M273 47L226 77" fill="none" stroke={ink} strokeWidth="1.7" strokeDasharray="4 3"/><Flag x={279} y={44}/></>:
   term==='kickoff'?<><path d="M142 71q14-5 25 4" fill="none" stroke={ink} strokeWidth="1.6"/><circle cx="142" cy="70" r="5.5" fill={teal} stroke={linepaint}/><circle cx="166" cy="77" r="5.5" fill={blue} stroke={linepaint}/></>:
   term==='penalty'?<><path d="M252 95h25" stroke={ink} strokeWidth="1.75" strokeDasharray="4 3"/><circle cx="273" cy="96" r="5.3" fill={clay} stroke={linepaint}/><circle cx="235" cy="96" r="5.1" fill={teal} stroke={linepaint}/></>:
   tackle?<><Player x={158} y={112} s={.58} shirt={teal} hands={[[-22,-10],[31,-7]]} legs={[[-13,35],[29,-9]]}/>
    <Player x={210} y={114} s={.62} face={-1} shirt={clay} hands={[[-17,-5],[14,-9]]} legs={[[-12,29],[20,34]]}/></>:
   <><path d="M204 79q19-13 43 4" stroke={ink} strokeWidth="1.7" strokeDasharray="3 3" fill="none"/>
    {[90,99,108].map(y0=><circle key={y0} cx="233" cy={y0} r="4" fill={blue} stroke={linepaint}/>)}</>}
 </>;
}
function TimeCard({term}){
 const half=term==='halftime / half time',full=term==='full time',injury=term==='injury time'
 return <><GroundLine/>
  <g data-soccer61-part="timing-figure" {...line}>
   <rect x="62" y="47" width="183" height="56" rx="8" fill={slate}/>
   <rect x="72" y="57" width="96" height="36" rx="4" fill="#d4ddc3"/>
   <rect x="177" y="57" width="58" height="36" rx="4" fill={half||full?sand:gold}/>
   <Word x={120} y={75} text={half?'45:00':full?'94:00':'90:00'} size={22}/>
   <Word x={205} y={75} text={half?'Break':full?'End':'+4'} size={half?13:15}/>
   <path d="M90 122h126" stroke={creamLine} strokeWidth="2.5"/>
   {[90,153,215].map(x=><circle key={x} cx={x} cy="122" r="3.3" fill={x===(half?153:215)?clay:light} />)}
   {!half&&!full&&<path d="M216 122h30" fill="none" stroke={clay} strokeWidth="3"/>}
   {injury&&<g transform="translate(35 107)"><rect width="31" height="29" rx="4" fill={light}/><path d="M9 15h13m-6-6v12" stroke={clay} strokeWidth="3"/></g>}
   {!half&&full&&<Word x={247} y={127} text="+4 played" size={8.8}/>}
  </g>
 </>;
}
const creamLine='#e5e6c8'
function Cards({term}){
 const yellow=term==='be booked'||term==='booked',record=term==='booked',left=term==='sent off'
 return <><GroundLine/>
  {record?<g {...line}>
   <rect x="160" y="59" width="94" height="75" rx="6" fill={light}/><rect x="170" y="72" width="11" height="16" rx="2" fill={gold}/>
   <Word x={198} y={82} text="#6" size={13}/><path d="m215 82 4 4 8-10m-56 23h64m-64 13h47" fill="none" stroke={teal} strokeWidth="1.75"/>
  </g>:left?<g {...line}>
   <path d="M205 139V71h58v68Z" fill={slate}/><path d="M216 140V95q1-12 17-13 16 1 18 13v45Z" fill={ink}/>
   <path d="M191 121h24m-6-5 6 5-6 5" fill="none" stroke={clay} strokeWidth="2.2"/>
  </g>:<>
   <Player x={105} y={113} s={.93} shirt={gold} hands={[[-22,1],[37,-43]]}/>
   <rect x="134" y="56" width="13" height="19" rx="2" fill={yellow?gold:clay} {...line}/>
   <path d="M170 87h10m-5-3v8" stroke={slate} fill="none" strokeWidth="1.5"/>
  </>}
  <Player x={record?113:left?170:213} y={114} s={.84} face={left?1:-1} shirt={blue} num={6} hands={left?[[-20,7],[24,-7]]:[[-25,-8],[26,0]]}/>
 </>;
}
export function Soccer61Context({term}){
 const art=positions.includes(term)?<Position term={term}/>:persons.includes(term)?<PersonRole term={term}/>:kit.includes(term)?<Kit term={term}/>:kicks.includes(term)?<Kick term={term}/>:time.includes(term)?<TimeCard term={term}/>:<Cards term={term}/>
 return <VocabSvgCanvas bg={pale}><g data-soccer61-art={term}>
  {art}
  <path d="M0 157h304v35H0Z" fill="#edf0e2"/>
  <Word x={152} y={178} text={captions[term]} size="11.55"/>
 </g></VocabSvgCanvas>
}
