import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const sky='#e2eae0',ink='#3e554e',grass='#9fb99e',shade='#80a394',wood='#b1a082',
 teal='#7a9d93',blue='#8ba9b5',clay='#af8077',skin='#bd9277',cream='#f2ebd5',gold='#c3a977',slate='#657f81'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const ballSports=['badminton','basketball','cricket','hockey','ice hockey','rugby','squash','table tennis','tennis','volleyball']
const forms=['boxing','gymnastics','judo','roller-skating','skating']
const floats=['canoeing','kayaking','rowing','scuba diving','snorkeling / snorkelling','hang gliding','paragliding']
const results=['lose','tie','win']
export const sports60Terms=Object.freeze([...ballSports,...forms,...floats,...results])
const captions={
 badminton:'Rackets and a shuttle over a net',basketball:'A ball aimed into a raised hoop',cricket:'A flat bat, a ball and three upright stumps',
 hockey:'One field version: a curved stick and a ball', 'ice hockey':'Skates and a flat puck on ice',
 rugby:'Carry or pass a rugby ball during play',squash:'A small ball played against a front wall',
 'table tennis':'A light ball, paddles and a table with a net',tennis:'A ball played across a full-size court',
 volleyball:'The ball goes over the net without a racket',boxing:'Boxers wear gloves and meet in a ring',
 gymnastics:'One event: an athlete balances on a beam',judo:'Two competitors on a mat in judo uniforms',
 'roller-skating':'Boots roll on wheels','skating':'Blades glide on an ice surface in this example',
 canoeing:'In this canoe, one blade dips into water',kayaking:'A kayak paddle has a blade at each end',
 rowing:'The oars pivot in fixed locks on the boat', 'scuba diving':'A tank supplies air while the diver is below',
 'snorkeling / snorkelling':'A tube stays above the water’s surface',
 'hang gliding':'A person hangs below a rigid triangular wing',
 paragliding:'A pilot hangs below a flexible inflated canopy',
 lose:'The highlighted side finishes with fewer points',tie:'Both sides finish with equal points',
 win:'The highlighted side finishes with more points',
}
const top={sport:[[-34,-23],[28,-31],[-22,39],[22,40]],strike:[[-22,-21],[42,-21],[-24,42],[23,42]],
 ready:[[-26,-13],[32,-13],[-21,41],[22,42]],high:[[-32,-43],[21,-55],[-15,42],[16,39]],
 skate:[[-31,-15],[33,-21],[-29,38],[24,40]],block:[[-18,-42],[24,-43],[-27,40],[20,40]]}
function SportsPerson({x,y,s=1,f=1,pose='ready',color=teal,target,first,pants=slate,wheels=false,ice=false,seated=false}){
 const [a,b,c0,d0]=top[pose]||top.ready, hands=[first||a,target||b],c=seated?[-10,16]:c0,d=seated?[23,16]:d0,feet=[c,d]
 return <g transform={`translate(${x} ${y}) scale(${s*f} ${s})`} {...line}>
  <path d={`M-8 4Q-17 23 ${c.join(' ')}M9 3Q17 23 ${d.join(' ')}`} fill="none" stroke={pants} strokeWidth="8.9"/>
  <path d={`M-13-30Q-22-16 ${hands[0].join(' ')}M13-32Q23-20 ${hands[1].join(' ')}`} fill="none" stroke={skin} strokeWidth="6.6"/>
  <path d="M-15-34q14-7 30 0l4 37q-15 8-36 1Z" fill={color}/>
  <path d="M-4-34v-10h8v10" stroke={skin} strokeWidth="5.2"/>
  <ellipse cx="1" cy="-53" rx="11" ry="13" fill={skin}/>
  <path d="M-9-54q-4-12 8-13 11 1 13 9-7 0-13-4-2 7-8 8Z" fill="#67756b"/>
  <circle cx="7" cy="-52" r="1.5" fill={ink} stroke="none"/>
  {hands.map(([X,Y],i)=><circle key={i} cx={X} cy={Y} r="4.4" fill={skin} stroke="none"/>)}
  {feet.map(([X,Y],i)=><g key={i}><path d={`M${X-8} ${Y-2}h19v5h-19Z`} fill={ink} stroke="none"/>
   {ice&&<path d={`M${X-8} ${Y+4}v4h19v-3`} fill="none" stroke="#799ea9"/>}
   {wheels&&[-5,2,9].map(z=><circle key={z} cx={X+z} cy={Y+6} r="2.65" fill={clay}/>)}
  </g>)}
 </g>
}
function Field({floor=136,court=false,inside=false,ice=false}){
 return <>
  {inside?<><path d="M24 47h250v91H24Z" fill="#d4dfce"/><path d="M25 63h247m-247 34h247" stroke="#b29e88" strokeWidth="1.9"/></>:
  <><path d="M0 79q79-11 156-2 93-15 148-7v33H0Z" fill="#c5d4bc"/>
  <path d="M0 92q63-14 141-7 90-13 163-4v35H0Z" fill="#b4c9ae"/></>}
  <path d={`M0 ${floor-22}h304v${179-floor}H0Z`} fill={ice?'#b4cbd0':court?'#baa991':grass}/>
  <path d={`M0 ${floor}h304m-262-22-13 42m252-42 11 41`} fill="none" stroke={cream} strokeWidth="1.8"/>
 </>
}
function Racket({x,y,a=-45,s=1,small=false}){
 return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
  <path d="M0 0v-21" stroke={ink} strokeWidth="3.9"/>
  <ellipse cy="-33" rx={small?'8':'11'} ry="15" fill={small?clay:cream}/>
  {!small&&<path d="M-6-43v18m6-23v26m6-22v18m-15-14H9m-19 6H10m-17 6H7" fill="none" stroke={teal} strokeWidth=".85"/>}
 </g>
}
function Net({a=150,b=224,y=83,h=32}){
 return <g stroke="#627c75" strokeWidth="1.1" fill="none" strokeLinecap="round">
  <path d={`M${a} ${y-4}v${h+12}m${b-a} -${h+12}v${h+12}`} strokeWidth="2.8"/>
  <path d={`M${a} ${y}h${b-a}v${h}h-${b-a}Z`} />
  <path d={`M${a} ${y}h${b-a}`} stroke={cream} strokeWidth="3"/>
  {[.17,.32,.47,.62,.77,.92].map(u=><path key={u} d={`M${a+(b-a)*u} ${y+2}v${h-2}`}/>)}
  {[.26,.5,.74].map(u=><path key={u} d={`M${a} ${y+h*u}h${b-a}`}/>)}
 </g>
}
function Court({term}){
 const ice=term==='ice hockey',hock=term==='hockey'||ice,ttl=term==='table tennis',ten=term==='tennis',sq=term==='squash',bad=term==='badminton'
 if(hock)return <><Field ice={ice}/><Net a={210} b={277} y={84} h={44}/>
  <SportsPerson x={111} y={104} s={.83} pose="skate" target={[28,1]} ice={ice}/>
  <path d={ice?'M132 105l41 31h20':'M132 105l37 25q3 8 10 7h10'} fill="none" stroke={ink} strokeWidth="3.8" strokeLinecap="round"/>
  <ellipse data-sport60-detail={ice?'puck':'field-ball'} cx="199" cy={ice?'140':'135'} rx={ice?'6':'4'} ry={ice?'2.7':'4'} fill={ice?ink:cream} {...line}/>
 </>;
 if(term==='basketball')return <><Field court inside/>
  <SportsPerson x={104} y={105} s={.83} pose="high" target={[24,-51]} color={clay}/>
  <path d="M252 52v77m-3-82h-46v22h46Z" fill={cream} {...line}/>
  <path d="M206 67h36m-32 0 6 20h19l6-20m-23 1 5 18m7-18v17" fill="none" stroke={slate} strokeWidth="1.5"/>
  <ellipse cx="224" cy="68" rx="19" ry="4" fill="none" stroke={clay} strokeWidth="2.3"/><circle cx="173" cy="53" r="7" fill={gold} {...line}/><path d="M166 53h14m-7-7v14" fill="none" stroke="#876c52"/>
  <path d="M122 62q14-18 39-15m22 8q13 0 24 8" stroke={teal} strokeDasharray="4 4" fill="none"/>
 </>;
 if(term==='cricket')return <><Field/>
  <path d="M27 117h235l25 32H5Z" fill="#c6b591"/><path d="M33 124h218" stroke={cream} strokeWidth="2"/>
  <path d="M184 102v37m9-37v37m9-37v37m-20-35h22" stroke="#7e765b" strokeWidth="3" strokeLinecap="round"/>
  <SportsPerson x={129} y={106} s={.76} pose="strike" target={[34,4]}/>
  <path d="M155 108 174 121" stroke={ink} strokeWidth="3"/>
  <path d="M167 116l8-3 18 15-10 8Z" fill={gold} {...line}/><circle cx="207" cy="130" r="4.25" fill={clay} {...line}/>
 </>;
 if(term==='rugby')return <><Field/>
  <path d="M232 62v70m31-70v70m-31-23h31" fill="none" stroke="#f0eddb" strokeWidth="3"/>
  <SportsPerson x={128} y={105} s={.85} pose="skate" color={clay} target={[29,-24]}/>
  <ellipse cx="149" cy="83" rx="15" ry="7.4" transform="rotate(-22 149 83)" fill={cream} {...line}/>
  <path d="m139 89 20-11" stroke={clay} strokeWidth="1.45"/>
  <SportsPerson x={203} y={107} s={.64} f={-1} pose="ready"/>
 </>;
 if(ttl)return <><Field court inside/>
  <SportsPerson x={52} y={103} s={.68} pose="strike" target={[43,-24]} />
  <SportsPerson x={267} y={102} s={.65} f={-1} pose="strike" color={clay} target={[47,-27]}/>
  <path d="M94 108h117l-11 13H83Z" fill={teal} {...line}/>
  <path d="M91 119v24m107-24v24" stroke={slate} strokeWidth="3.2"/>
  <Net a={144} b={178} y={98} h={12}/>
  <Racket x={81} y={87} a={38} s={.47} small/><Racket x={236} y={84} a={-34} s={.45} small/>
  <circle cx="161" cy="82" r="3.8" fill={cream} {...line}/>
 </>;
 return <><Field court={sq||bad} inside={sq||bad}/>
  {!sq&&<Net a={123} b={218} y={term==='volleyball'?69:term==='tennis'?108:85} h={term==='tennis'?19:34}/>}
  <SportsPerson x={86} y={106} s={.77} target={sq?[45,-15]:[34,-39]} pose={term==='volleyball'?'block':'strike'}/>
  {!sq&&<SportsPerson x={249} y={104} s={.68} f={-1} tone={clay} target={term==='volleyball'?[24,-45]:[34,-35]}/>}
  {term!=='volleyball'&&<Racket x={sq?120:112} y={sq?94:76} a={sq?61:46} s={sq?.76:ten?.72:.69}/>}
  {!sq&&!bad&&ten&&<Racket x={226} y={80} a={-45} s={.65}/>}
  {bad?<g data-sport60-detail="shuttle" {...line}><path d="M176 57l-11-13-12 1 18 17z" fill={cream}/><path d="M172 59q-1 5 3 6 6 0 5-5-2-4-8-1Z" fill={wood}/></g>:
   <circle cx={sq?233:term==='volleyball'?154:174} cy={sq?91:term==='volleyball'?57:94} r={sq?'3.5':term==='volleyball'?'8.4':'4.2'} fill={sq?ink:cream} {...line}/>}
  {sq&&<path d="M208 100l23-9-15-8m16-14v40" fill="none" stroke={teal} strokeWidth="1.8" strokeDasharray="3 3"/>}
  {term==='volleyball'&&<path d="M147 55q12 0 15 7m-10-12q1 9-3 13" fill="none" stroke="#94afa5" strokeWidth="1.0"/>}
 </>;
}
function WaterBase({surface=93,deep=false}){
 return <>
  {surface>65&&<path d={`M0 72q57-28 135-16 93-29 169-18v${surface-38}H0Z`} fill="#bed1ba"/>}
  <path d={`M0 ${surface}Q50 ${surface-3} 101 ${surface}T202 ${surface}T304 ${surface}v${157-surface}H0Z`} fill={deep?'#9bbbbe':'#a8c9bf'}/>
  <path d={`M0 ${surface+1}Q50 ${surface-2} 101 ${surface+1}T202 ${surface+1}T304 ${surface+1}m-282 23q64-7 117 2m45 15q51 3 86-2`} fill="none" stroke="#789d98" strokeWidth="1.45"/>
 </>;
}
function Boat({term}){
 const row=term==='rowing',canoe=term==='canoeing'
 const w=row?207:canoe?206:202,a=154-w/2,b=154+w/2,y=106
 return <><WaterBase surface={102}/>
  <path d={canoe?`M${a} 82q24 24 99 21 84 2 106-21-13 32-29 33H77q-15-4-26-33Z`:
     `M${a} ${y}q57-12 107-12 53 0 100 12-75 16-131 14-57-3-76-14Z`} fill={canoe?wood:row?cream:clay} {...line}/>
  <path d="M98 105h111" fill="none" stroke={canoe?'#876f58':slate} strokeWidth="2.5"/>
  <SportsPerson x={150} y={101} s={.65} f={row?-1:1} target={canoe?[46,-25]:[27,-26]} first={canoe?[29,-43]:row?undefined:[-5,-44]} seated color={teal}/>
  <path d={canoe?'M149 48l67 81':row?'M132 84l49 19 61 36m-76-46 24-21 36-14':'M106 47l122 75'} stroke={ink} strokeWidth="2.9" strokeLinecap="round"/>
  <g fill={row?blue:cream} {...line} data-sport60-detail={canoe?'single-blade':row?'oarlocks':'double-blade'}>
   {canoe?<path d="M210 121l18 13q5 10-3 12-7-2-17-14Z"/>:row?<><path d="M234 135l16 7-5 8-16-8Z"/><path d="M213 62l19-8-3-6-20 8Z"/><circle cx="181" cy="103" r="4.7"/><circle cx="190" cy="72" r="4.2"/></>:<><path d="M110 49 91 44l-4-8 9-3 16 9Z"/><path d="M225 117l18 6 6 10-9 4-16-14Z"/></>}
  </g><path d="M96 128q38 3 65 0m35 8 28 2" stroke="#719c97" strokeWidth="1.4" fill="none"/>
 </>;
}
function Underwater({term}){
 const scuba=term==='scuba diving',y=scuba?94:63
 return <><WaterBase surface={scuba?52:52} deep={scuba}/>
  <g transform={`translate(142 ${y})`} {...line}>
   <path d="M-28 2q-24 1-41 13m19-15-25-7" fill="none" stroke={scuba?slate:skin} strokeWidth="9"/>
   <path d="M-66 10l-26 4 12 6 16-4Zm-6-20-20-5 5 11 17 1Z" fill={gold}/>
   <path d="M-38-11h56l14 9-12 13-58 2Z" fill={scuba?teal:clay}/>
   <path d="M10 1q12 14 36 15m-20-19 31 6" fill="none" stroke={skin} strokeWidth="6.5"/>
   <ellipse cx="35" cy="-2" rx="15" ry="12" fill={skin}/>
   <path d="M38-10l11 1 1 9H41" fill={blue}/>
   {scuba?<g data-sport60-detail="air-tank"><rect x="-33" y="-26" width="43" height="15" rx="7" fill={gold}/><path d="M11-20q31-3 33 17l3 4" fill="none" stroke={slate} strokeWidth="2.4"/></g>:
    <path data-sport60-detail="air-tube" d="M46 5q13 0 13-11v-29q0-5 5-6h5" fill="none" stroke={slate} strokeWidth="3.5" strokeLinecap="round"/>}
   {scuba&&<g fill="none" stroke="#eff1dc"><circle cx="58" cy="-20" r="3.5"/><circle cx="66" cy="-31" r="4.5"/><circle cx="71" cy="-42" r="3"/></g>}
  </g>
  <path d="M25 140q75-11 141-1 74-4 138-3v21H0Z" fill="#afaf94"/>
  <path d="M104 149q-6-11-4-19m4 19 8-15m109 13q-7-12-7-20m7 21 4-17" fill="none" stroke={teal} strokeWidth="2"/>
 </>;
}
function Air({para}){
 return <><Field floor={153}/>
  <path d="M0 134 81 64l37 40 47-32 64 62 47-39 28 31v31H0Z" fill="#b4c5b5"/>
  {para?<g {...line} data-sport60-detail="flexible-canopy">
   <path d="M57 67q13-39 95-42 61-2 93 40-39-17-86-16-56-4-102 18Z" fill={clay}/>
   <path d="M67 63q56-29 169-1m-81-37-5 24m-38-18-15 22m96-22 13 23m-126 4 15-19m135 19-13-18" fill="none" stroke="#e6c5a9"/>
   <path d="M66 62l88 49m-39-57 39 57 15 5 53-63m-64 56 17-61m-7 68 68-51" fill="none" stroke={ink} strokeWidth=".85"/>
   <path d="M147 105q12 5 24 1l7 17-19 10-13-9Z" fill={teal}/>
   <ellipse cx="166" cy="101" rx="6.5" ry="7.2" fill={skin}/>
   <path d="M166 125l15-2 15 7m-31 0 14 6 13 2" fill="none" stroke={slate} strokeWidth="4.5"/>
  </g>:<g {...line} data-sport60-detail="rigid-wing">
   <path d="M57 70 143 30 257 68l-72-2-34-15-34 17Z" fill={blue}/>
   <path d="M64 69l80-38 16 20 25 15m-43-36 2 31" fill="none" stroke={cream} strokeWidth="2"/>
   <path d="M150 64v28m-15 9 13-29 24 29Z" fill="none" stroke={slate} strokeWidth="2"/>
   <path d="M110 111q30-19 55-10l8 19-38 4-28-6Z" fill={teal}/>
   <ellipse cx="161" cy="101" rx="7.2" ry="6.7" fill={skin}/>
   <path d="M153 111l10-13 7-4" fill="none" stroke={skin} strokeWidth="4"/>
  </g>}
 </>;
}
function Form({term}){
 const skate=term==='skating'||term==='roller-skating',ice=term==='skating'
 if(skate)return <><Field floor={146} ice={ice} court={!ice}/>
  <SportsPerson x={149} y={102} s={.93} pose="skate" ice={ice} wheels={!ice} color={clay}/>
  <path d={ice?'M75 144q36 9 92-1m13 6q17 3 43 1':'M64 149h177m-152-7h25'} stroke={ice?'#8baeb4':'#cabea4'} strokeWidth="1.6" fill="none"/>
 </>;
 if(term==='gymnastics')return <><Field court inside/>
  <path d="M73 123h160v9H73Zm11 9h6v16h-6Zm131 0h6v16h-6Z" fill={wood} {...line}/>
  <g {...line} transform="translate(150 84)">
   <path d="M-7 5Q0 26 13 39M-8 9q-18 2-49-18" stroke={slate} strokeWidth="8.95" fill="none"/>
   <path d="M-7-33q-14-10-32-19m51 19q24-2 36-22" fill="none" stroke={skin} strokeWidth="7.25"/>
   <path d="M-16-36q18-3 31 3l-3 40H-8Z" fill={clay}/>
   <ellipse cx="0" cy="-52" rx="10" ry="11" fill={skin}/>
   <path d="M-11-53q3-15 16-10 5 2 6 9-9 0-14-4-5 6-8 5Z" fill={ink}/>
   <path d="M3 39h20" stroke={ink} strokeWidth="4"/>
  </g>
 </>;
 return <><Field court inside/>
  <path d={term==='judo'?'M45 135 82 117h146l29 24-193 8Z':'M40 138h224v10H40Z'} fill={term==='judo'?teal:wood} {...line}/>
  {term==='boxing'&&<path d="M52 61v85m199-84v84M52 70h199M52 88h199M52 105h199" stroke={clay} strokeWidth="2" fill="none"/>}
  <SportsPerson x={103} y={106} s={.81} pose="block" target={term==='boxing'?[33,-41]:[57,-18]} color={term==='judo'?cream:blue}/>
  <SportsPerson x={198} y={106} s={.81} f={-1} pose="block" target={term==='boxing'?[33,-41]:[59,-18]} color={term==='judo'?blue:clay}/>
  {term==='boxing'?<g fill={clay} {...line}><ellipse cx="130" cy="73" rx="8" ry="7"/><ellipse cx="88" cy="72" rx="7.5" ry="7"/><ellipse cx="171" cy="73" rx="8" ry="7"/><ellipse cx="213" cy="72" rx="7.5" ry="7"/></g>:
   <path d="M94 101h20m69 0h24" stroke={ink} strokeWidth="3.8" strokeLinecap="round"/>}
 </>;
}
function Scores({term}){
 const nums=term==='lose'?[1,2]:term==='tie'?[2,2]:[3,2]
 return <><Field floor={135}/>
  <g transform="translate(0 -18)" data-sport60-detail="final-score">
  <path d="M78 37h148v59H78Z" fill="#637e77" {...line}/>
  <rect x="88" y="47" width="54" height="35" rx="4" fill="#cedac0" stroke={cream} strokeWidth="2.2"/><rect x="163" y="47" width="53" height="35" rx="4" fill="#bba894"/>
  {[115,190].map((x,i)=><text key={x} x={x} y="74" fill={ink} textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="750" fontSize="26">{nums[i]}</text>)}
  <path d="M148 58h6m-6 12h6" stroke={cream} strokeWidth="2"/>
  <path d="M107 89h17m-13 0 4 6 4-6" fill={cream}/>
  </g>
  <SportsPerson x={102} y={117} s={.61} pose={term==='win'?'high':'ready'} color={teal}/>
  <SportsPerson x={198} y={117} s={.61} f={-1} pose="ready" color={clay}/>
  <path d="M78 141h44" stroke={cream} strokeWidth="3" strokeLinecap="round"/>
 </>;
}
export function Sports60Context({term}){
 const art=ballSports.includes(term)?<Court term={term}/>:forms.includes(term)?<Form term={term}/>:results.includes(term)?<Scores term={term}/>:
 term==='scuba diving'||term==='snorkeling / snorkelling'?<Underwater term={term}/>:term==='hang gliding'||term==='paragliding'?<Air para={term==='paragliding'}/>:<Boat term={term}/>
 return <VocabSvgCanvas bg={sky}><g data-sports60-art={term}>
  {art}
  <path d="M0 157h304v35H0Z" fill="#edf0e2"/>
  <text x="152" y="178" textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontWeight="650" fontSize="11.65">{captions[term]}</text>
 </g></VocabSvgCanvas>
}
