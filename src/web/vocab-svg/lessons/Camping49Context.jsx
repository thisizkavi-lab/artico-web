import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#48584d',paper='#f5ebd5',field='#e7e6d1',leaf='#91a58c',dust='#bec6a6',aqua='#77958e',clay='#aa755b',sand='#c4a483'
const rule={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
export const camping49Terms=Object.freeze([
 'camper van','groundsheet','guyline / guy rope','motor home','RV','RV / travel trailer','tent',
 'tent peg','tent pole','build a fire','bug spray','insect repellent','bike rack','chain','cycle pump',
 'fix a puncture','frame','gear','handlebar','lock','pedal','reflector','saddle',
])
function Word({x=152,y,children,size=12,weight=650}){
 return <text x={x} y={y} fill={ink} textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight} stroke="none">{children}</text>
}
function Tree({x,y,s=1}){
 return <path d="M-15 0-2-32 3-33 14 0H3v8h-6V0Z" transform={`translate(${x} ${y}) scale(${s})`} fill={leaf}/>
}
function Vehicle({which,x=0,y=0,s=1}){
 const van=which==='camper van',trailer=which==='RV / travel trailer'
 const frame=van?'M33 111V74q0-20 29-21h93q18 1 30 13l49 26v22H33Z':trailer?'M36 112V78q0-25 28-28h113q30 1 39 24l13 38Z':'M30 111V56q0-14 14-14h128q24 0 23 30l31 18q9 4 9 15v7Z'
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...rule}>
  <path d={frame} fill={van?aqua:trailer?sand:dust}/>
  <path d="M43 92h178m-178 5h175" stroke={paper} fill="none" strokeWidth="2"/>
  {trailer?<path d="M228 103l25 5h16m-17 0v11m-5 0h9" fill="none" strokeWidth="2.7"/>:<path d="M164 76h38l20 14h-59Z" fill={paper}/>}
  <path d={van?'M48 65h43v22H48Zm49 0h43v22H97Z':trailer?'M58 63h41v23H58Zm56 0h40v23h-40Z':'M44 54h44v25H44Zm53 0h46v25H97Z'} fill={paper}/>
  <path d={trailer?'M172 63h28v49h-28Z':'M130 84h27v28h-27Z'} fill={paper}/>
  {(trailer?[122]:[69,196]).map(w=><g key={w}><circle cx={w} cy="112" r="14" fill={ink}/><circle cx={w} cy="112" r="5" fill={dust}/></g>)}
  {van&&<path d="M50 54l25-12 79 11" fill={leaf}/>}
 </g>
}
function RV({kind}){
 return kind==='RV'?<>
  <path d="M21 40h262v106H21Z" fill={paper} {...rule}/><path d="M112 61v68m87-68v68" stroke={dust} fill="none"/>
  <Vehicle which="camper van" x={15} y={35} s={.34}/><Vehicle which="motor home" x={105} y={35} s={.35}/><Vehicle which="RV / travel trailer" x={192} y={35} s={.33}/>
  <Word x={64} y={104} size={10}>Van</Word><Word x={153} y={104} size={10}>Motor home</Word><Word x={242} y={104} size={10}>Trailer</Word>
  <Word y={126} size={10.6}>Examples of recreational vehicles</Word>
  <Word y={174}>A broad group, not one vehicle shape</Word>
 </>:kind==='RV / travel trailer'?<>
  <path d="M19 123h263" stroke={leaf} strokeWidth="4"/>
  <g transform="translate(13 0)" {...rule}><path d="M0 106V90l16-10h27l18 8 12 5v19H0Z" fill={aqua}/><path d="M11 91l11-7h20l11 7Z" fill={paper}/>
   <circle cx="16" cy="110" r="8" fill={ink}/><circle cx="53" cy="110" r="8" fill={ink}/><path d="M72 103h15l8 3" fill="none"/></g>
  <g transform="translate(310 17.4) scale(-.75 .82)"><Vehicle which={kind}/></g>
  <Word y={173}>The living space is towed</Word>
 </>:<>
  <Tree x={42} y={128}/><Tree x={267} y={122} s={.85}/><path d="M22 138q144-24 257-7" stroke={dust} strokeWidth="12" fill="none"/>
  <Vehicle which={kind} x={20} y={-1} s={1.02}/>
  <Word y={174}>{kind==='camper van'?'A van fitted for sleeping':'A self-powered home on wheels'}</Word>
 </>
}
function Tent({kind}){
 const ground=kind==='groundsheet',line=kind==='guyline / guy rope',peg=kind==='tent peg',pole=kind==='tent pole'
 return <>
  <path d="M22 140h261" stroke={leaf} strokeWidth="3"/><Tree x={55} y={130} s={.65}/><Tree x={253} y={131} s={.54}/>
  <path d="M41 145l36-20H226l41 21-58 3H50Z" fill={ground?clay:'#afb69a'} {...rule}/>
  <path d="M59 139Q92 41 145 45q64-12 103 94Z" fill={pole?paper:ground?'#c9cbae':dust} {...rule}/>
  <path d="M76 139q28-53 65-77 32 29 51 77Z" fill="#869d84" {...rule}/>
  <path d="M58 139Q92 41 145 45q64-12 103 94M90 139q38-84 120-78" fill="none" stroke={pole?clay:ink} strokeWidth={pole?4.5:1.3} strokeLinecap="round"/>
  <path d="M79 92 34 139m189-53 45 53" fill="none" stroke={line?clay:ink} strokeWidth={line?4:1.4} strokeLinecap="round"/>
  <path d="M32 133h5l-4 15m235-15h5l-4 15" stroke={peg?clay:ink} strokeWidth={peg?6:2} fill="none" strokeLinecap="round"/>
  {peg&&<g transform="translate(12 -8)" {...rule}><circle cx="230" cy="55" r="25" fill={paper}/><path d="M218 45h17l-8 26" stroke={clay} strokeWidth="6" fill="none"/><path d="M252 73l12 66" fill="none" stroke={clay} strokeWidth="1.6" strokeDasharray="3 3"/></g>}
  <Word y={175}>{ground?'The protective layer underneath':line?'The tension line to a ground peg':peg?'The anchor in the ground':pole?'The pole that supports the fabric':'A portable fabric shelter'}</Word>
 </>
}
function CampingObject({kind}){
 const fire=kind==='build a fire',repellent=kind==='insect repellent'
 return fire?<>
  <path d="M44 139h218" fill="none" stroke={leaf} strokeWidth="6" strokeLinecap="round"/>
  <ellipse cx="210" cy="131" rx="48" ry="22" fill={sand} {...rule}/>
  {[172,192,215,241,253].map((x,i)=><ellipse key={x} cx={x} cy={i===0||i===4?134:149} rx="11" ry="8" fill={dust} {...rule}/>)}
  <path d="M194 134l41-13m-39-6 32 20" fill="none" stroke={clay} strokeWidth="9" strokeLinecap="round"/>
  <path d="M72 140q-2-35 16-56t49-9q19 11 13 27l-22 9-21 30Z" fill={aqua} {...rule}/>
  <path d="M113 92q26 23 62 29" fill="none" stroke={sand} strokeWidth="11" strokeLinecap="round"/>
  <ellipse cx="130" cy="65" rx="16" ry="19" fill={sand} {...rule}/><path d="M114 66q-12-24 11-24 17-1 21 12l-13 2-7 11Z" fill={clay} {...rule}/>
  <path d="M170 113l30 10" stroke={clay} strokeWidth="8" strokeLinecap="round"/>
  <Word y={175}>Preparing a permitted campsite fire</Word>
 </>:<>
  <path d="M81 70h32v71H81Z" fill={repellent?leaf:aqua} {...rule}/><path d="M86 63h22v8H86Zm7-8h26v8H93Z" fill={paper} {...rule}/>
  <path d="M85 93h24v32H85Z" fill={paper} {...rule}/><path d="m91 108 4 4 9-9" fill="none" stroke={aqua} strokeWidth="2.1"/>
  <path d="M158 130q26-29 50-30 17-7 32 0l21 11-15 9-28-4q-29 15-44 27Z" fill={sand} {...rule}/>
  <path d="M129 73q23 20 44 32" fill="none" stroke={aqua} strokeWidth="3" strokeDasharray="2 5" strokeLinecap="round"/>
  <path d="M201 62q3-8 13-5l9 8 9-6q5-2 8 2m-17 4-1 13m-10-12-8 9m26-9 6 9m-13-7 15 1" stroke={ink} strokeWidth="1.6" fill="none"/>
  <path d="M198 78q-21 7-31 6" fill="none" stroke={clay} strokeWidth="1.7" strokeDasharray="4 3"/>
  <Word y={175}>{repellent?'Keeps insects away':'A spray to avoid bites outdoors'}</Word>
 </>
}
const bikeLabels={
 'bike rack':'A fixed place to park a bike','chain':'Transfers pedal motion to the rear wheel','cycle pump':'Adds air through the tire valve',
 'fix a puncture':'The hole in the inner tube is patched','frame':'The main structure holds the parts together',
 'gear':'A toothed wheel in the bike’s drivetrain','handlebar':'The bar you turn to steer',
 'lock':'Connects the bike to the fixed rack','pedal':'The platform you push with your foot',
 'reflector':'Sends light back toward its source','saddle':'The seat on a bicycle',
}
const detailParts=new Set(['chain','gear','lock','pedal','reflector','saddle'])
function Detail({kind,from}){
 const cog=(cx,cy)=>Array.from({length:32},(_,i)=>{
  const a=i*Math.PI/16,r=i%4===0||i%4===3?11:14
  return `${cx+Math.cos(a)*r},${cy+Math.sin(a)*r}`
 }).join(' ')
 return <g data-camping49-detail={kind} {...rule}>
  <path d={`M${from[0]} ${from[1]}l${205-from[0]} ${55-from[1]}h10`} fill="none" stroke={clay} strokeWidth="1.15" strokeDasharray="3 3"/>
  <rect x="211" y="20" width="80" height="54" rx="8" fill={paper} stroke={clay} strokeWidth="1.4"/>
  {kind==='gear'?<><polygon points={cog(249,47)} fill={clay}/><circle cx="249" cy="47" r="6" fill={paper}/></>:
   kind==='chain'?<><path d="M233 39q-11 0-11 9t11 9h40q13 0 13-9t-13-9Z" fill="none" stroke={clay} strokeWidth="2.8" strokeDasharray="4 2"/><circle cx="233" cy="48" r="6" fill={dust}/><circle cx="273" cy="48" r="7" fill={dust}/></>:
   kind==='lock'?<><path d="M233 61V43q0-14 11-14t12 14v17" fill="none" stroke={aqua} strokeWidth="4"/><path d="M227 42l49 12" fill="none" stroke={clay} strokeWidth="4"/><path d="M251 57V44q0-11 9-11t9 11v14Zm-2-3h22v7h-22Z" fill={leaf}/></>:
   kind==='pedal'?<><path d="M227 36l21 15h10" fill="none" stroke={ink} strokeWidth="3"/><rect x="253" y="46" width="28" height="11" rx="3" fill={clay}/><path d="M258 49v5m6-5v5m6-5v5m6-5v5" stroke={paper}/></>:
   kind==='reflector'?<><path d="M263 64V29" fill="none" stroke={aqua} strokeWidth="3"/><rect x="253" y="35" width="9" height="24" rx="2" fill={clay}/><path d="M222 42h27m-5-3 5 3-5 3m6 8h-27m5-3-5 3 5 3" stroke={clay} fill="none" strokeLinecap="round"/></>:
   <><path d="M246 48v17" fill="none" stroke={aqua} strokeWidth="4"/><path d="M224 41q10-11 27-6l22 4q5 2 5 6-6 5-22 6l-25-2q-9-3-7-8Z" fill={clay}/></>}
 </g>
}
function Component({kind}){
 const points={'chain':[112,119],'gear':[75,112],'frame':[149,84],'handlebar':[180,62],'pedal':[160,122],'saddle':[121,68],'reflector':[92,80],'lock':[105,91],'bike rack':[222,90],'cycle pump':[210,109]}
 const focus=points[kind]??[152,85], rack=['bike rack','lock'].includes(kind)
 return kind==='fix a puncture'?<>
  <path d="M16 127h272m-136-48m0-34v90" fill="none" stroke={dust} strokeWidth="2"/>
  {[79,223].map((x,i)=><g key={x} transform={`translate(${x} 0)`} {...rule}><circle cy="98" r="36" fill={paper}/><circle cy="98" r="30" fill="none" stroke={ink} strokeWidth="9"/>
   {i?<path d="M-10 67q12-7 23 0v11q-14-6-23-1Z" fill={aqua}/>:<path d="M-4 61l4 12 4-12" fill={clay} stroke="none"/>}
   <Word x={0} y={51} size={10.6}>{i?'Sealed':'Air leaks'}</Word>
  </g>)}
  <Word y={175}>{bikeLabels[kind]}</Word>
 </>:<>
  {rack&&<path d="M97 133V93q0-20 18-20t18 20v40m72 0V90q0-19 17-19t17 19v43m-148 0h154" stroke={kind==='bike rack'?clay:leaf} strokeWidth={kind==='bike rack'?5.2:3.7} fill="none" strokeLinecap="round"/>}
  {[75,204].map(x=><g key={x} {...rule}><circle cx={x} cy="111" r="32" fill={paper}/><circle cx={x} cy="111" r="27" fill="none" stroke={leaf}/><path d={`M${x} 84v54m-27-27h54m-46-19 38 38m-38 0 38-38`} stroke={leaf} strokeWidth=".9"/><circle cx={x} cy="111" r="4" fill={ink}/></g>)}
  <path d="M75 111 122 75 145 115 75 111 145 115 173 84 122 75m51 9 31 27" stroke={kind==='frame'?clay:aqua} strokeWidth={kind==='frame'?5.4:4.2} strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  <path d="M122 75v-8m51 17 2-18 4-4h12" fill="none" stroke={kind==='handlebar'?clay:ink} strokeWidth={kind==='handlebar'?4.5:2.3} strokeLinecap="round"/>
  <rect x="107" y="64" width="28" height="6.5" rx="3.2" fill={kind==='saddle'?clay:ink}/>
  <path d="M75 107 143 106m-68 9 66 9" stroke={kind==='chain'?clay:rule.stroke} strokeWidth={kind==='chain'?3.4:1.5} fill="none" strokeLinecap="round" strokeDasharray="2.5 1.4"/>
  <circle cx="145" cy="115" r="9.5" fill={paper} stroke={kind==='gear'?clay:ink} strokeWidth={kind==='gear'?3.1:1.2} strokeDasharray="1.3 .9"/>
  <circle cx="75" cy="111" r="5.2" fill="#ccbea0" stroke={kind==='gear'?clay:ink} strokeWidth={kind==='gear'?2.6:1.1} strokeDasharray="1.4 .8"/>
  <path d="M145 115l12 7h13" fill="none" stroke={kind==='pedal'?clay:ink} strokeWidth={kind==='pedal'?4.5:2.1} strokeLinecap="round"/>
  {kind==='lock'&&<path d="M104 98V81q0-7 6-7t6 7v17Zm-2-5h17v8h-17Z" fill="none" stroke={clay} strokeWidth="3.6" strokeLinecap="round"/>}
  <path d="M97 78h-8v5h8" fill={kind==='reflector'?clay:'#98a891'} {...rule}/>
  {kind==='reflector'&&<path d="M83 83H62m4-4-4 4 4 4m-5-11h22m-4-3 4 3-4 3" stroke={clay} fill="none" strokeWidth="1.9" strokeLinecap="round"/>}
  {kind==='cycle pump'&&<path d="M241 133V72m-13 0h26m-24 61h23m-12-6q-4 20-17 11l-12-27" fill="none" stroke={clay} strokeWidth="3.4" strokeLinecap="round"/>}
  {!['bike rack','frame','cycle pump','chain','lock'].includes(kind)&&<path d={`M${focus[0]} ${focus[1]-9}v-13`} stroke={clay} strokeWidth="1.6" strokeDasharray="2 3"/>}
  {detailParts.has(kind)&&<Detail kind={kind} from={focus}/>}
  <Word y={175}>{bikeLabels[kind]}</Word>
 </>
}
export function Camping49Art({kind}){
 const part=['groundsheet','guyline / guy rope','tent','tent peg','tent pole'].includes(kind)
 const vehicle=['camper van','motor home','RV','RV / travel trailer'].includes(kind)
 return <VocabSvgCanvas bg={field}><g data-camping49-art={kind}>
  <rect y="151" width="304" height="41" fill="#d0d8bf"/>
  {vehicle?<RV kind={kind}/>:part?<Tent kind={kind}/>:kind in bikeLabels?<Component kind={kind}/>:<CampingObject kind={kind}/>}
 </g></VocabSvgCanvas>
}
