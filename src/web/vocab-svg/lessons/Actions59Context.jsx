import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#3e554e',paper='#e6eadd',green='#82a396',teal='#6e9388',clay='#ad7f78',wood='#b1a082',skin='#ba9077',warm='#c8af87',light='#edead4',blue='#8fa8ae'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const skills=['abilities','able to','improve','know how to','learn to','try']
const manual=['dig','hold','fix','repair','make']
const stage=['listen','act']
export const actions59Still=Object.freeze([...skills,...manual,...stage])
const captions={
 abilities:'Different things a person can do','able to':'Someone is capable of doing this','improve':'Later, the same skill is better',
 'know how to':'Understand the steps to do it','learn to':'Practice until you can do it alone',
 try:'Make an attempt, even without success',
 dig:'Move earth out of the ground',hold:'Keep the object in your hands',
 fix:'Get the loose part working again',repair:'Restore a damaged part',make:'Use pieces to create something new',
 listen:'Pay attention to the sound you hear',act:'Perform a role in a scene',
}
function Person({x,y,s=1,tone=teal,lean=0,arms,feet=[[-12,49],[16,48]],face=1}){
 const rs=arms??[[-34,12],[37,7]]
 return <g transform={`translate(${x} ${y}) scale(${face*s} ${s})`} {...line}>
  <path d={`M-10 4Q-12 23 ${feet[0].join(' ')}M10 5Q12 23 ${feet[1].join(' ')}`} fill="none" stroke="#758d84" strokeWidth="8.5"/>
  <path d={`M${feet[0][0]-8} ${feet[0][1]}h16m${feet[1][0]-feet[0][0]-16} ${feet[1][1]-feet[0][1]}h16`} stroke={ink} strokeWidth="4.5"/>
  <path d={`M-13-34Q-22-8 ${rs[0].join(' ')}M13-35Q24-8 ${rs[1].join(' ')}`} fill="none" stroke={skin} strokeWidth="7.75"/>
  <path d={`M-17-38q16-8 32 0l4 43q-16 9-37 1Z`} fill={tone}/>
  <g transform={`translate(${lean} 0)`}><path d="M-5-39v-12h12v12" fill={skin}/><ellipse cx="1" cy="-61" rx="12" ry="15" fill={skin}/>
  <path d="M-11-61q-5-15 10-17 12 0 14 12-10 1-17-5-3 9-7 10Z" fill="#637569"/>
  <circle cx="7" cy="-60" r="1.5" fill={ink} stroke="none"/></g>
  {[...rs].map((p,i)=><circle key={i} cx={p[0]} cy={p[1]} r="4.6" stroke="none" fill={skin}/>)}
 </g>
}
function Back({ground=141,room=false}){
 return <>
  {room?<><rect x="21" y="47" width="64" height="52" rx="3" fill="#cfdbca"/><path d="M53 47v52m-31-23h62" stroke="#edf0dc" fill="none" strokeWidth="2"/></>:
   <path d="M0 120q69-28 159-17 85-29 145-17v58H0Z" fill="#c3d3ba"/>}
  <path d={`M0 ${ground}h304v${157-ground}H0Z`} fill={room?'#cbc2a8':'#aaba9d'}/>
  <path d={`M0 ${ground}h304`} stroke="#9ead96" strokeWidth="1.3"/>
 </>
}
function Bike({x=213,y=120,s=1,adapt=true}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <circle cx="-33" cy="0" r="23" fill="none"/><circle cx="33" cy="0" r="23" fill="none"/>
  <path d="M-33 0l23-15 11 15-34 0 24-26m10 26 14-30-25 15m25-15 18 30m-20-37h9m-28 11h-14" fill="none" stroke={adapt?teal:ink} strokeWidth="2.8"/>
  <circle cx="1" cy="0" r="3" fill={wood}/>
 </g>
}
function ProgressNote({x,y,count}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <path d="M0 0h49v36H0Z" fill={light}/><path d="M8 8h31m-31 16h30" stroke="#9bad99" strokeWidth="1.3"/>
  {Array.from({length:count},(_,i)=><path key={i} d={`M${7+i*9} 15l3 4 6-7`} fill="none" stroke={teal} strokeWidth="1.9"/>)}
 </g>
}
function Skill({term}){
 if(term==='abilities')return <><Back room/>
  <Person x={93} y={102} s={.78} arms={[[-26,0],[39,-18]]}/>
  <rect x="125" y="52" width="138" height="65" rx="5" fill={light} {...line}/>
  <g {...line} fill={green}><path d="M139 91 154 68l17 24Z"/><path d="M185 85v-16l16-7v17"/><circle cx="180" cy="87" r="5.5"/><circle cx="196" cy="81" r="5.5"/><rect x="220" y="72" width="22" height="20" rx="4"/></g>
  <path d="M220 81h21m-11-9v20" fill="none" stroke={light} strokeWidth="1.6"/>
 </>;
 if(term==='able to')return <><Back/>
  <Person x={156} y={96} s={.84} arms={[[-16,-2],[40,-2]]} feet={[[-22,48],[29,47]]}/>
  <path d="M143 79h47v37h-47Z" fill={wood} {...line}/><path d="M143 91h47m-38 7v-12h10m12 0h10v12" fill="none" stroke={ink}/>
  <path d="M142 94h8m32 0h9" stroke={skin} strokeWidth="5" strokeLinecap="round"/><path d="M192 83l6 5 11-14" stroke={teal} strokeWidth="2.7" fill="none"/>
 </>;
 if(term==='improve')return <><Back room/>
  <ProgressNote x={148} y={73} count={1}/><ProgressNote x={216} y={57} count={4}/>
  <path d="M201 87l10-5m-5-1 5 1-1 5" fill="none" stroke={teal} strokeWidth="2"/>
  <Person x={102} y={107} s={.77} arms={[[-31,1],[59,-9]]}/>
  <path d="M133 119h123m-112 3v22m97-22v22" stroke={wood} strokeWidth="5"/>
 </>;
 if(term==='know how to')return <><Back room/>
  <Person x={164} y={101} s={.82} arms={[[-34,-30],[35,-30]]}/>
  <path d="M133 64q19-8 32 0 16-7 35-1l-3 39q-19-3-32 4-15-5-32-3Z" fill={light} {...line}/>
  <path d="M164 66v39m-22-29h11m-11 9h12m21-11h12m-12 9h10m-10 9h11" fill="none" stroke={teal} strokeWidth="1.6"/>
  <path d="M212 80l7 7 12-15" fill="none" stroke={green} strokeWidth="3"/>
 </>;
 if(term==='learn to')return <><Back/>
  <Person x={113} y={98} s={.86} arms={[[-29,-2],[59,-2]]}/>
  <Bike x={194} y={127} s={.89}/>
  <Person x={177} y={99} s={.62} tone={clay} arms={[[-34,2],[27,2]]} feet={[[-29,42],[31,45]]}/>
 </>;
 return <><Back room/>
  <Person x={105} y={105} s={.82} tone={blue} arms={[[-28,6],[47,-30]]}/>
  <ellipse cx="211" cy="129" rx="25" ry="9" fill={wood} {...line}/>
  <path d="M190 129l5 18h33l7-18" fill={green} {...line}/>
  <path d="M158 79q37-7 45 26" stroke={clay} strokeWidth="2" strokeDasharray="3 4" fill="none"/>
  <circle cx="201" cy="107" r="5" fill={clay} {...line}/>
 </>;
}
function Manual({term}){
 if(term==='dig')return <><Back/>
  <path d="M99 141q34 18 71 3l18 13h-99Z" fill="#ac8d72"/>
  <path d="M189 141q22-23 62 0" fill={wood} {...line}/>
  <Person x={113} y={99} s={.82} arms={[[28,4],[68,25]]}/>
  <path d="M138 98l53 40" stroke={wood} strokeWidth="4.1" strokeLinecap="round"/>
  <path d="M184 129l21 9-21 11-7-8Z" fill={blue} {...line}/>
 </>;
 if(term==='hold')return <><Back room/>
  <Person x={140} y={97} s={.88} tone={blue} arms={[[38,-13],[65,-13]]}/>
  <path d="M171 72h31l-4 31h-21Z" fill={warm} {...line}/>
  <path d="M197 77q17-2 15 9-1 7-12 7" fill="none" stroke={ink} strokeWidth="2.4"/>
  <path d="M141 91 175 95m-23-8 24 4" fill="none" stroke={skin} strokeWidth="6" strokeLinecap="round"/>
 </>;
 if(term==='fix'||term==='repair')return <><Back room/>
  <Person x={115} y={104} s={.82} tone={term==='fix'?green:blue} arms={[[30,-8],[68,9]]}/>
  {term==='fix'?<><path d="M182 96h82v8h-82Zm49 8 0 41m16-41v41" fill={wood} {...line}/>
    <path d="m185 104-40 20m33-16 2-8 8 6" fill="none" stroke={ink} strokeWidth="3"/>
    <circle cx="183" cy="102" r="3" fill={warm} {...line}/>
  </>:<><path d="M145 121h130v8H145Z" fill={wood} {...line}/>
    <path d="M174 118q31-64 76-44l16 44Z" fill={clay} {...line}/><path d="m232 78-13 11 10 7-11 13 5 9" fill="none" stroke={light} strokeWidth="2.65"/>
    <path d="m165 106 46-10m-45 11 7-6" stroke={teal} strokeWidth="4" fill="none"/>
  </>}
 </>;
 return <><Back room/>
  <Person x={104} y={104} s={.81} arms={[[49,13],[73,-12]]}/>
  <path d="M142 125h125v7H142Z" fill={wood} {...line}/>
  <path d="M177 82h54v42h-54Z" fill={warm} {...line}/><path d="M166 83l38-25 40 25Z" fill={clay} {...line}/>
  <circle cx="205" cy="96" r="9" fill={ink}/>
  <path d="M176 113h-23m16-21h-11" stroke={teal} strokeWidth="3.2" strokeLinecap="round"/>
 </>;
}
function Stage({term}){
 if(term==='listen')return <><Back room/>
  <Person x={122} y={117} s={.76} tone={blue} arms={[[-27,-4],[33,-48]]}/>
  <path d="M207 104V65q10-2 23-9v36m-23-19 23-9" fill="none" stroke={teal} strokeWidth="3.6"/><circle cx="202" cy="104" r="6" fill={teal}/><circle cx="225" cy="92" r="6" fill={teal}/>
  <path d="M188 84q-12-8-20-1m-2 12q-11-4-15-2" fill="none" stroke={wood} strokeWidth="2"/>
 </>;
 return <><path d="M0 32q60 22 146 2 90 20 158-2v122H0Z" fill="#a7b8b4"/>
  <path d="M0 34h71q-8 38-19 69l19 11-14 40H0Zm304 0h-71q8 38 19 69l-19 11 14 40h57Z" fill={clay}/>
  <path d="M63 123h181v10H63Z" fill={wood}/>
  <Person x={125} y={91} s={.72} arms={[[-29,-38],[35,-23]]} tone={teal}/>
  <Person x={181} y={90} s={.72} face={-1} arms={[[-22,-31],[39,1]]} tone={blue}/>
  <g fill={ink}><ellipse cx="77" cy="148" rx="9" ry="11"/><ellipse cx="109" cy="154" rx="9" ry="12"/><ellipse cx="148" cy="151" rx="9" ry="10"/><ellipse cx="182" cy="154" rx="9" ry="11"/><ellipse cx="222" cy="147" rx="9" ry="11"/></g>
 </>;
}
export function Actions59Context({term}){
 return <VocabSvgCanvas bg={paper}><g data-actions59-art={term}>
  {skills.includes(term)?<Skill term={term}/>:manual.includes(term)?<Manual term={term}/>:<Stage term={term}/>}
  <path d="M0 157h304v35H0Z" fill="#edf0e1"/>
  <text x="152" y="178" fill={ink} textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="650" fontSize="11.8">{captions[term]}</text>
 </g></VocabSvgCanvas>
}
