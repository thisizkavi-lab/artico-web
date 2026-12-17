import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#3c5550',paper='#e8ecdf',clay='#b38172',warm='#cbb68d',wood='#ac9577',blue='#8cabb0',
 grass='#a4bda1',teal='#72998b',gold='#c8ab76',silver='#91a7a4',white='#eeebd6',light='#eeedd9',skin='#bd9277',deep='#5c7876'
const line={stroke:ink,strokeWidth:1.62,strokeLinecap:'round',strokeLinejoin:'round'}
const bats=['baseball bat','bat','bowling pins','hockey stick']
const wear=['armband','float','lifejacket','harness','pads','ice skates','roller skates']
const craft=['oars','paddle']
const spaces=['court','tennis court','rink','ice rink','running track','track','sports']
export const equipment62Terms=Object.freeze([...bats,...wear,...craft,...spaces])
const captions={
 'baseball bat':'Round barrel, narrowing to a handle','bat':'A handled object used to hit a ball in some sports',
 'bowling pins':'Targets at the end of one ten-pin lane','hockey stick':'Field and ice versions use different blades',
 armband:'An inflatable example worn around the upper arm','float':'This foam board helps a swimmer at the surface',
 lifejacket:'A buoyant vest is worn on the body','oars':'The shafts pivot where the boat supports them',
 paddle:'Held freely in the hands, not fixed to the boat',
 harness:'A wearable support around the waist and legs',
 pads:'Worn over joints for protection','ice skates':'Metal blades glide over ice','roller skates':'Wheels move over a firm surface',
 court:'A marked game area; basketball is one example',
 'tennis court':'A net divides the marked tennis playing area',
 rink:'A bounded skating area; this one is dry','ice rink':'A rink whose skating surface is ice',
 'running track':'Marked lanes form one measured running course',
 track:'A marked course; a running track is one example',
 sports:'Different activities, each with its own rules',
}
function Mat({wall=false,water=false}){
 return <>
  {wall&&<><path d="M25 45h50v55H25Z" fill="#cdd9bd"/><path d="M49 46v52m-23-27h48" fill="none" stroke={white} strokeWidth="1.9"/></>}
  <path d={water?'M0 93q63-9 162-1 61 6 142-2v67H0Z':'M0 130h304v27H0Z'} fill={water?'#abc8be':'#c9c2a8'}/>
  <path d={water?'M0 95q50-9 106-2t108 2 90-2m-270 26 55-2m118 9h62':'M0 142h304'} fill="none" stroke={water?'#789f99':'#b2ad92'} strokeWidth="1.7"/>
 </>;
}
function Bat({shape='baseball',x,y,a=0,s=1}){
 return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
  {shape==='baseball'?<path d="M-4 48h-5v-4l6-1v-33l-3-25-5-30q-2-13 12-14 14 0 12 14l-4 30L4 10v33l6 1v4Z" fill={wood}/>:<path d="M-4 47V11l-9-5V-44q0-5 6-6H9q5 0 5 5V4l-10 6v37Z" fill={warm}/>}
  <path d="M-3 18h7m-7 7h7m-7 7h7m-7 7h7" stroke={teal} strokeWidth="2.1"/>
  <path d={shape==='baseball'?'M-3-51q-1 21 3 31':'M-7-42h17m-16 12v29'} fill="none" stroke={white} strokeWidth="1.55"/>
 </g>
}
function Pins({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-9 15q-5-9 1-19l5-9-2-7q-1-5 5-5 5 0 5 5l-2 7 5 9q6 11 1 19-10 4-18 0Z" fill={white}/>
  <path d="M-4-11h8m-7 3h6" fill="none" stroke={clay} strokeWidth="2.2"/>
 </g>
}
function Bats({term}){
 if(term==='bowling pins')return <><Mat/>
  <path d="M52 142 91 71h120l36 71Z" fill={warm} {...line}/><path d="M48 142h204" stroke={wood} strokeWidth="3.2"/>
  {[3,2,1,0].flatMap(i=>Array.from({length:i+1},(_,j)=><Pins key={i*4+j} x={151+((j-i*.5)*24)} y={124-i*10} s={.52-i*.036}/>))}
  <circle cx="82" cy="129" r="10" fill={blue} {...line}/><path d="M79 126h2m4 1h2m-6 4h2" stroke={ink} strokeWidth="2.1" strokeLinecap="round"/>
 </>;
 if(term==='hockey stick')return <><Mat/>
  <path d="M39 128h107v18H39Z" fill={grass}/><path d="M155 128h112v18H155Z" fill={blue}/>
  <path d="M62 44l41 76q6 11 15 7l12-3" fill="none" stroke={ink} strokeWidth="8.8" strokeLinecap="round"/>
  <path d="M62 44l41 76q6 11 15 7l12-3" fill="none" stroke={wood} strokeWidth="4.7" strokeLinecap="round"/>
  <path d="M167 44l49 80 39 2" fill="none" stroke={ink} strokeWidth="8.0" strokeLinecap="round"/>
  <path d="M167 44l49 80 39 2" fill="none" stroke={teal} strokeWidth="4.6" strokeLinecap="round"/>
  <circle cx="135" cy="132" r="5.1" fill={white} {...line}/>
  <ellipse cx="268" cy="134" rx="6" ry="2.6" fill={ink}/>
 </>;
 if(term==='baseball bat')return <><Mat/><Bat x={146} y={90} a={64} s={1.23}/>
  <circle cx="238" cy="79" r="13" fill={white} {...line}/>
  <path d="M232 68q7 10-2 19m12-18q-2 11 4 18" fill="none" stroke={clay} strokeWidth="1.4"/>
 </>;
 return <><Mat/><Bat x={108} y={89} a={-26} s={.90}/><Bat shape="cricket" x={188} y={90} a={26} s={.93}/>
  <circle cx="149" cy="122" r="8.1" fill={clay} {...line}/><path d="M145 115q6 8 1 14" fill="none" stroke={white} strokeWidth="1.6"/>
 </>;
}
function Body({x,y,s=1,arms=[[-30,8],[35,8]],legs=[[-12,41],[13,40]],shirt=teal}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d={`M-9 0Q-14 20 ${legs[0].join(' ')}M10 0Q15 20 ${legs[1].join(' ')}`} fill="none" stroke={deep} strokeWidth="9.6"/>
  <path d={`M-11-27Q-18-13 ${arms[0].join(' ')}M11-27Q22-17 ${arms[1].join(' ')}`} fill="none" stroke={skin} strokeWidth="7.0"/>
  <path d="M-16-31Q-1-38 16-31l3 34q-17 9-36 2Z" fill={shirt}/>
  <ellipse cy="-47" rx="11" ry="12" fill={skin}/>
  <path d="M-10-47q-3-13 10-13 10 1 11 9-8 0-13-4-4 7-8 8Z" fill="#65786b"/>
  <circle cx="5.7" cy="-46.8" r="1.4" fill={ink} stroke="none"/>
 </g>
}
function Boots({roller=false}){
 return <><Mat/>
  {[[98,94],[181,104]].map(([x,y],i)=><g key={i} transform={`translate(${x} ${y})`} {...line}>
   <path d="M-31-33q11 1 20-3l12 29 31 10q6 3 6 11h-73l1-19Z" fill={i?'#b5c1a9':blue}/>
   <path d="M-17-23l16 1m-14 5 17 2m-16 5 20 4m-14 4 18 5" fill="none" stroke={white} strokeWidth="1.9"/>
   <path d="M-35 14h73v4h-73Z" fill={deep}/>
   {roller?<g data-eq62-part="wheels">
    <path d="M-28 18 33 18v9h-61Z" fill={wood}/>
    {[-23,-7,9,25].map(X=><circle key={X} cx={X} cy="30" r="6.8" fill={clay}/>)}
    {[-23,-7,9,25].map(X=><circle key={X} cx={X} cy="30" r="2.0" fill={white} strokeWidth=".75"/>)}
   </g>:<g fill="none" data-eq62-part="blade"><path d="M-27 18v12m50-12v12m-55 1q7 5 55 2 10-2 16-9" stroke={deep} strokeWidth="3.35"/><path d="M-26 32h55" stroke="#d0dbcd" strokeWidth="1.2"/></g>}
  </g>)}
 </>;
}
function WaterGear({term}){
 if(term==='float')return <><Mat water/>
  <path d="M37 107q33-5 55 8l51 1" stroke={teal} strokeWidth="11" fill="none" strokeLinecap="round"/>
  <ellipse cx="133" cy="99" rx="14" ry="12" fill={skin} {...line}/>
  <path d="M122 95q-3-12 9-12 14 2 15 10l-16 2Z" fill={blue} {...line}/>
  <path d="M137 109q22 5 51-13m-47 16q30 6 55-10" stroke={skin} strokeWidth="6.7" fill="none" strokeLinecap="round"/>
  <ellipse cx="202" cy="100" rx="35" ry="13" fill={gold} {...line} data-eq62-part="foam-board"/>
  <ellipse cx="202" cy="100" rx="27" ry="8.6" fill="none" stroke={white} strokeWidth="1.55"/>
  <path d="M182 101l12 2m-9-7 10 2" stroke={skin} strokeWidth="4.2" strokeLinecap="round"/>
 </>;
 if(term==='armband')return <><Mat water/>
  <Body x={109} y={113} s={.93} arms={[[-29,-11],[36,-8]]} shirt={blue}/>
  <ellipse cx="90" cy="90" rx="9.6" ry="11.6" fill={gold} {...line}/>
  <ellipse cx="129" cy="89" rx="9.6" ry="11.6" fill={gold} {...line}/>
  <path d="M139 86h56" fill="none" stroke={ink} strokeWidth="1.55" strokeDasharray="3 4"/>
  <ellipse cx="217" cy="95" rx="23" ry="16" fill={warm} {...line} data-eq62-part="arm-float"/>
  <ellipse cx="216" cy="84" rx="24" ry="8.9" fill={gold} {...line}/>
  <ellipse cx="216" cy="84" rx="13" ry="4" fill={paper} {...line}/>
 </>;
 return <><Mat water/>
  <Body x={151} y={111} s={1.04} arms={[[-35,3],[39,4]]} shirt={teal}/>
  <path d="M132 77l9-9q11 13 19 0l13 9 1 39q-24 8-45 0Z" fill={gold} {...line} data-eq62-part="worn-vest"/>
  <path d="M131 96h42m-42 12h42m-21-31v43" fill="none" stroke={deep} strokeWidth="3.05"/>
  <rect x="148" y="93" width="8" height="5.7" rx="1" fill={white} stroke={deep}/>
  <rect x="148" y="105" width="8" height="5.7" rx="1" fill={white} stroke={deep}/>
 </>;
}
function Wear({term}){
 if(term==='ice skates'||term==='roller skates')return <Boots roller={term==='roller skates'}/>;
 if(term!=='harness'&&term!=='pads')return <WaterGear term={term}/>;
 const harness=term==='harness'
 return <><Mat wall/>
  <Body x={147} y={101} s={1.03} legs={[[-19,48],[19,48]]} shirt={blue}/>
  {harness?<g fill="none" data-eq62-part="support-contact">
   <path d="M129 98q19 11 37 0" stroke={clay} strokeWidth="7"/>
   <path d="M134 108q0 17-10 19-10-2-2-12l13-5m21-2q0 17 10 19 11-3 2-13l-12-4" stroke={clay} strokeWidth="5"/>
   <path d="M145 104l-11 9m12-9 12 8" stroke={ink} strokeWidth="2.7"/>
  </g>:<g fill={clay} {...line} data-eq62-part="joint-padding">
   <rect x="123" y="118" width="18" height="15" rx="4"/>
   <rect x="157" y="118" width="18" height="15" rx="4"/>
   <path d="M126 123h12m23 0h10m-43 5h8m26 0h7" fill="none" stroke={white} strokeWidth="1.3"/>
  </g>}
 </>;
}
function Watercraft({term}){
 const row=term==='oars'
 return <><Mat water/>
  <path d="M36 101q119-30 236 0-119 27-236 0Z" fill={row?white:wood} {...line}/>
  <path d="M82 100h145" stroke={row?teal:deep} strokeWidth="1.55"/>
  <Body x={148} y={94} s={.62} shirt={blue} legs={[[-13,15],[21,17]]} arms={row?[[-25,-20],[38,-9]]:[[-30,-24],[31,-5]]}/>
  {row?<g data-eq62-part="locked-oars" {...line}>
   <path d="M132 82l-35-9-48-16m122 31 25 17 55 28" fill="none" stroke={ink} strokeWidth="3.5"/>
   <path d="M49 57 37 48 23 46l3 8 19 6Zm198 75 15 6 14 7-6 4-14-5-10-8Z" fill={blue}/>
   <circle cx="97" cy="73" r="5.5" fill={warm}/><circle cx="196" cy="105" r="5.5" fill={warm}/>
   <path d="M99 74l13 23m84 8 11-3" fill="none" stroke={slate} strokeWidth="1.85"/>
  </g>:<g data-eq62-part="free-shaft" {...line}>
   <path d="M107 72l106 34" fill="none" stroke={ink} strokeWidth="3.5"/>
   <path d="M103 69l6-3 4 7-6 4Z" fill={teal}/>
   <path d="M205 102l11 1 10 10q10 10 5 16-10 2-21-8-9-7-5-19Z" fill={teal}/>
  </g>}
 </>;
}
const slate='#6c8180'
function Court({tennis=false}){
 const outline='M47 57H258l23 80H25Z'
 return <g {...line} data-eq62-part="matched-court">
  <path d={outline} fill={tennis?blue:warm}/>
  <path d={outline} fill="none" stroke={light} strokeWidth="2.5"/>
  {tennis?<><path d="M72 60l-9 74m168-74 8 74M41 99h231m-225-17h215m-226 33h238m-120-56v75" fill="none" stroke={light} strokeWidth="1.65"/>
   <path d="M36 97v17m232-17v17m-232-15h232m-232 12h232" fill="none" stroke={ink} strokeWidth="1.45"/>
   <circle cx="192" cy="115" r="3.7" fill={gold}/>
  </>:<><path d="M153 59v76m-22-76h44l12 26h-69Zm-9 76 9-25h45l10 25" fill="none" stroke={light} strokeWidth="1.65"/>
   <ellipse cx="153" cy="96" rx="20" ry="11" fill="none" stroke={light} strokeWidth="1.45"/>
   <path d="M137 63h30m-29 65h30" fill="none" stroke={deep} strokeWidth="3.05"/>
   <path d="M155 52v14m-14-14h28v10h-28Z" fill={white}/><ellipse cx="153" cy="67" rx="8" ry="2.45" fill={clay}/>
  </>}
 </g>
}
function Rink({ice}){
 return <g {...line} data-eq62-part="matched-rink">
  <rect x="39" y="50" width="227" height="94" rx="42" fill={ice?'#acc7ca':warm}/>
  <rect x="48" y="58" width="209" height="78" rx="34" fill={ice?'#c5ddda':'#c4b28e'} stroke={white} strokeWidth="2.1"/>
  {ice?<><path d="M151 58v78m-33-78v78m66-78v78" fill="none" stroke={slate} strokeWidth="1.25"/>
   {[88,214].flatMap(x=>[76,119].map(y=><circle key={x+y} cx={x} cy={y} r="7.5" fill="none" stroke={clay} strokeWidth="1.3"/>))}
   <path d="M57 91v12h7v-12m185 0v12h-7v-12" fill="none" stroke={slate} strokeWidth="1.5"/>
  </>:<><path d="M73 98q-7-24 22-27h107q37 3 33 24-2 28-42 28H112q-28-1-39-25Z" fill="none" stroke={light} strokeWidth="2.2"/>
   <g fill={teal} strokeWidth="1.0"><circle cx="107" cy="73" r="5.2"/><circle cx="198" cy="80" r="5.2"/><circle cx="213" cy="111" r="5.2"/><circle cx="117" cy="122" r="5.2"/></g></>}
 </g>
}
function Track({running}){
 return <g {...line} data-eq62-part="matched-track">
  <rect x="36" y="51" width="232" height="92" rx="44" fill={clay}/>
  <rect x="75" y="77" width="154" height="41" rx="19" fill={grass}/>
  {[0,1,2].map(i=><rect key={i} x={44+i*8} y={57+i*6} width={216-i*16} height={80-i*12} rx={39-i*5} fill="none" stroke={light} strokeWidth="1.4"/>)}
  <path d="M202 119v22" fill="none" stroke={white} strokeWidth="2.35"/>
  {running?<><path d="M211 121v16m7-14v10m8-11v12" fill="none" stroke={light} strokeWidth="1.2"/>
    <circle cx="157" cy="131" r="4.6" fill={deep} stroke={light}/></>:<path d="M135 97h31m-6-4 6 4-6 4" stroke={deep} fill="none"/>}
 </g>
}
function Venues({term}){
 const court=term==='court'||term==='tennis court',rink=term==='rink'||term==='ice rink',track=term==='track'||term==='running track'
 if(court||rink||track)return <><Mat/>{court?<Court tennis={term==='tennis court'}/>:rink?<Rink ice={term==='ice rink'}/>:<Track running={term==='running track'}/>}</>
 return <>
  <path d="M19 48h84v92H19Z" fill="#c7d6bd"/><path d="M111 48h84v92h-84Z" fill="#ccdace"/><path d="M203 48h82v92h-82Z" fill="#d8d4bd"/>
  <Body x={63} y={114} s={.52} legs={[[-23,35],[21,28]]} shirt={teal}/>
  <Body x={148} y={114} s={.51} arms={[[-41,-35],[26,-54]]} shirt={blue}/>
  <Body x={241} y={114} s={.52} arms={[[-29,-10],[37,-25]]} shirt={clay}/>
  <path d="M162 88l12-12m-9-5 9 5 6-8" fill="none" stroke={deep} strokeWidth="1.8"/>
  <circle cx="80" cy="130" r="4.6" fill={white} {...line}/>
  <path d="M259 83q18 6 5 13-13 5-16-3 5-8 11-10Z" fill={white} {...line}/>
 </>;
}
export function Equipment62Context({term}){
 const art=bats.includes(term)?<Bats term={term}/>:wear.includes(term)?<Wear term={term}/>:craft.includes(term)?<Watercraft term={term}/>:<Venues term={term}/>
 return <VocabSvgCanvas bg={paper}><g data-equipment62-art={term}>
  {art}<path d="M0 157h304v35H0Z" fill="#edf0e2"/>
  <text x="152" y="178" textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontWeight="650" fontSize={captions[term].length>49?10.2:11.25}>{captions[term]}</text>
 </g></VocabSvgCanvas>
}
