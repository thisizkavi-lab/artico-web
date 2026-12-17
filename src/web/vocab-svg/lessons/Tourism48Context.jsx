import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#46544b',bg='#e7e7d2',sky='#d5ded0',white='#f3ecd8',leaf='#97a987',teal='#759191',wood='#bc9f7e',warm='#a76d55',rule='#627466'
const outline={stroke:ink,strokeWidth:1.68,strokeLinecap:'round',strokeLinejoin:'round'}
export const tourism48Terms=Object.freeze([
 'leg of a trip / leg of a journey','off the beaten path / off the beaten track','tourist trap','culture shock',
 'feel homesick','get away from it all','getaway','hopelessly lost','itchy feet','once-in-a-lifetime','out of season',
 'thirst for adventure','unspoiled',
])
function Word({x=152,y,children,size=11.8,weight=650}){
 return <text x={x} y={y} textAnchor="middle" fill={ink} fontFamily="system-ui,sans-serif" fontWeight={weight} fontSize={size} stroke="none">{children}</text>
}
function Person({x,y,s=1,d=1,who=0,arm='neutral'}){
 const skin=['#ba886d','#aa7659','#ca997b'][who],coat=[warm,teal,'#859873'][who],hair=['#675146','#484344','#776250'][who]
 return <g transform={`translate(${x} ${y}) scale(${s*d} ${s})`} {...outline}>
  <path d="M-8 0-10-28m19 28 3-28" fill="none" stroke={rule} strokeWidth="5"/><path d="M-15 0h8m13 0h9" fill="none" strokeWidth="4"/>
  <path d="M-18-28q0-24 9-30 11-7 21 1 9 8 11 29Z" fill={coat}/>
  <path d="M-13-29v-24h11v24" fill={wood}/><path d="M-2-62v8h9v-8" fill={skin}/>
  <ellipse cx="3" cy="-71" rx="12" ry="15" fill={skin}/>
  <path d="M-7-69q-6-15 7-18 15-4 19 9-5 7-14 0-5 5-12 9Z" fill={hair}/>
  <path d="M11-72h1m-4 7 5-1" fill="none" strokeWidth=".8"/>
  <path d={arm==='point'?'M12-49q6 8 19 1':arm==='lift'?'M12-49q15 11 13-8':arm==='map'?'M12-48q4 9 16 11':'M11-50q7 8 9 17'} fill="none" stroke={skin} strokeWidth="5.5"/>
 </g>
}
function Hill({x=0,y=0}){
 return <g transform={`translate(${x} ${y})`} {...outline}>
  <path d="M8 94l59-67 43 51 52-61 55 67 43-40 36 51Z" fill={leaf} stroke={rule}/>
  <path d="m147 35 15-18 17 20-11-1-6 8-7-8Z" fill={white} stroke="none"/>
  <path d="M6 103q61 5 98-12 62-26 121-1 28 12 74 6v37H6Z" fill={teal} stroke="none"/>
  <path d="M11 117q54-3 85 2t98-4 96 2" fill="none" stroke="#d6d9bd" strokeWidth="2"/>
  {[28,49,224,248,271].map((p,i)=><path key={p} d={`M${p-7} 100l7-23 8 23h-6v10h-3v-10Z`} fill={i%2?leaf:rule} stroke="none"/>)}
 </g>
}
function TravelLeg(){
 return <>
  <path d="M34 86h236" fill="none" stroke="#a2af9b" strokeWidth="7" strokeLinecap="round"/>
  <path d="M111 86h87" fill="none" stroke={warm} strokeWidth="8" strokeLinecap="round"/>
  {[[32,'Start'],[111,'A'],[198,'B'],[270,'End']].map(([x,w])=><g key={x}><circle cx={x} cy={86} r="8" fill={[111,198].includes(x)?warm:teal} {...outline}/><Word x={x} y={119}>{w}</Word></g>)}
  <path d="M111 139v8h87v-8" fill="none" stroke={warm} strokeWidth="2.5"/>
  <Word y={47} size={14}>One part of the journey</Word><Word y={174}>A to B, not the whole trip</Word>
 </>
}
function Trails(){
 return <>
  <Hill y={14}/><path d="M31 139q65-14 118-58T270 50" fill="none" stroke={white} strokeWidth="12" strokeLinecap="round"/>
  <path d="M109 115q27-40 39-42 23-8 10-28l32-11" fill="none" stroke={warm} strokeWidth="3.4" strokeDasharray="5 5" strokeLinecap="round"/>
  {[45,70,92].map((x,k)=><g key={x} transform={`translate(${x} ${136-k*5}) scale(.28)`}><Person x={0} y={0} who={k}/></g>)}
  <Person x={174} y={57} s={.34} who={1}/>
  <Word y={173}>A quieter route most visitors miss</Word>
 </>
}
function Shack({close}){
 const x=close?113:0,w=close?78:126
 return <g transform={`translate(${x} 0)`} {...outline}>
  <path d={`M113 83h${w}v61H113Z`} fill={wood}/>
  <path d={`M106 84h${w+14}l-7-24H113Z`} fill={warm}/>
  <path d={`M123 103h${w-20}v29h-${w-20}Z`} fill={sky}/>
  {close?<path d="M126 109h50m-50 6h50m-50 6h50" stroke={rule} fill="none"/>:<><path d="M155 103v29m43-29v29" stroke={rule} fill="none"/>
    <path d="M139 122v-8m43 8v-8m41 8v-8" stroke={warm} strokeWidth="3.5"/></>}
 </g>
}
function Trap(){
 return <>
  <Shack close={false}/><Person x={72} y={146} s={.89} arm="map"/>
  <rect x="136" y="37" width="80" height="27" rx="5" fill={white} {...outline}/><Word x={176} y={55} size={14}>Photos $45</Word>
  <rect x="34" y="42" width="59" height="34" rx="5" fill="#d6ddc5" {...outline}/><Word x={63} y={57} size={9}>Usual price</Word><Word x={63} y={70} size={12}>$8</Word>
  <Word y={174}>Visitors pay far more here</Word>
 </>
}
function Shock(){
 return <>
  <path d="M29 53h246v91H29Z" fill={white} {...outline}/><path d="M181 53v91m-142-12h231" fill="none" {...outline}/>
  <path d="M195 66h52v40h-52Z" fill={sky} {...outline}/><Word x={221} y={82} size={11}>Take a</Word><Word x={221} y={96} size={11}>number</Word>
  <path d="M195 110h46l-4 24h-42Z" fill={leaf} {...outline}/>
  <Person x={107} y={144} s={.82} arm="lift"/>
  <Person x={165} y={143} s={.68} who={1} arm="point"/>
  <path d="M39 68q0-12 12-12h63q8 0 8 9v15q0 6-8 6H71l-11 8 2-8H51q-12 0-12-10Z" fill={sky} {...outline}/>
  <Word x={80} y={73} size={10}>Where’s the line?</Word>
  <Word y={174}>A familiar task works differently here</Word>
 </>
}
function Retreat({kind}){
 const home=kind==='feel homesick',weekend=kind==='getaway'
 return <>
  <rect x="18" y="27" width="268" height="116" rx="11" fill={sky} {...outline}/>
  {home?<>
   <Person x={76} y={139} s={1.04} arm="lift"/>
   <path d="M109 35h145q8 0 8 8v58q0 9-8 9h-98l-21 13 2-13h-28q-9 0-9-9V44q0-9 9-9Z" fill={white} {...outline}/>
   <path d="M119 99V57h54v42M119 57l27-15 27 15" fill={wood} {...outline}/>
   <Person x={192} y={100} s={.52} who={1} arm="lift"/><Person x={227} y={100} s={.49} who={2}/>
  </>:<>
   <svg x="103" y="35" width="174" height="99" viewBox="0 0 304 144"><Hill/></svg>
   <path d="M144 113V91h38v22h-38Zm-2-23 21-16 23 16Z" fill={wood} {...outline}/>
   {weekend?<>
    <rect x="31" y="51" width="88" height="76" rx="6" fill={white} {...outline}/><path d="M31 69h88" {...outline}/>
    <Word x={75} y={65} size={11}>Weekend</Word><Word x={75} y={91} size={13}>Sat → Sun</Word><Word x={75} y={111} size={9}>Cabin booked</Word>
   </>:<>
    <path d="M36 100V72h20v28m8 0V53h25v47" fill={teal} {...outline}/><path d="M40 76h11m-11 7h11m19-23h14m-14 8h14m-14 8h14" stroke={white} fill="none"/>
    <path d="M69 114h58m-8-7 8 7-8 7" stroke={warm} strokeWidth="2.7" strokeLinecap="round" fill="none"/>
   </>}
  </>}
  <Word y={174}>{home?'Missing your people and home':weekend?'A short holiday away':'Leave daily noise and demands behind'}</Word>
 </>
}
function Lost(){
 return <>
  <path d="M26 129q57-44 124-15 64-50 126-43m-138 43q38-46 31-77m-30 75q36 6 87 26" fill="none" stroke={leaf} strokeWidth="7" strokeLinecap="round"/>
  <path d="M127 114v-68m-1 14H88l-9 8 8 8h39m2 4h26l10 8-10 8h-26" fill={wood} {...outline}/>
  <Person x={174} y={146} s={1} who={1} arm="map"/>
  <path d="M188 100l21 6 16-6-3 26-15 7-21-6Z" fill={white} {...outline}/>
  <path d="M191 120q5-14 16-8l13-6" fill="none" stroke={warm} strokeWidth="2"/>
  <Word x={221} y={73} size={21}>?</Word><Word y={174}>No idea how to get back</Word>
 </>
}
function Longing({adventure}){
 return <>
  {adventure?<Hill y={8}/>:<>
   <path d="M203 40h69v95h-69Z" fill={sky} {...outline}/>
   <path d="M216 112h41m-21 23V41" fill="none" {...outline}/>
   <path d="M214 98q13-21 29-17 11 1 25-9v27Z" fill={leaf}/>
  </>}
  <Person x={adventure?46:81} y={147} s={1.15} arm={adventure?'point':'map'} who={adventure?2:0}/>
  {adventure?<>
   <path d="M68 136q46-43 87-24 48 22 65-70" stroke={warm} strokeWidth="3.5" strokeDasharray="7 5" fill="none"/>
   <path d="M212 44l9-11 6 12" stroke={warm} strokeWidth="2.7" fill="none"/>
  </>:<>
   <path d="M92 100l35-7 11 13-34 7Z" fill={white} {...outline}/>
   <path d="M118 91q-2-12 6-17h41q20 0 20-13V55q0-12-13-12h-66q-12 0-12 11v9q0 11 12 11h10Z" fill={white} {...outline}/>
   <path d="M111 60h54m-29-9 11 9-10 10" fill="none" stroke={teal} strokeWidth="2.5"/><circle cx="112" cy="61" r="3" fill={warm}/>
  </>}
  <Word y={174}>{adventure?'Eager to try bold, new experiences':'Restless and eager to travel again'}</Word>
 </>
}
function Time({season}){
 return season?<>
  <path d="M21 43h122v96H21Zm140 0h122v96H161Z" fill={white} {...outline}/>
  <path d="M21 66h122m18 0h122" fill="none" {...outline}/><Word x={82} y={59} size={13}>February</Word><Word x={221} y={59} size={13}>July</Word>
  <path d="M30 105h105m34 0h105" fill="none" stroke={leaf} strokeWidth="14"/>
  <path d="M57 98h48v28H57Zm138 0h49v28h-49Z" fill={teal} {...outline}/>
  <path d="M62 101l38 21m-36 0 35-21" fill="none" stroke={warm} strokeWidth="4"/>
  <Word x={81} y={87} size={11}>Closed</Word><Word x={219} y={87} size={11}>Open</Word><Word y={174}>Outside this pool’s busy summer season</Word>
 </>:<>
  <path d="M33 110h238" fill="none" stroke={leaf} strokeWidth="4"/>
  {[46,99,152,205,258].map((x,i)=><g key={x}><circle cx={x} cy="110" r={i===3?9:5} fill={i===3?warm:teal}/><Word x={x} y={134} size={10}>Age {18+12*i}</Word></g>)}
  <path d="M205 101v-23" fill="none" stroke={warm} strokeWidth="2.2"/>
  <path d="M129 69l25-17 20 14 22-29 17 22 15-15 24 25Z" fill={leaf} {...outline}/><circle cx="186" cy="51" r="8" fill={wood}/>
  <Word y={174}>One very rare chance in a person’s life</Word>
 </>
}
export function Tourism48Art({kind}){
 let body
 switch(kind){
  case 'leg of a trip / leg of a journey':body=<TravelLeg/>;break
  case 'off the beaten path / off the beaten track':body=<Trails/>;break
  case 'tourist trap':body=<Trap/>;break
  case 'culture shock':body=<Shock/>;break
  case 'feel homesick':case 'get away from it all':case 'getaway':body=<Retreat kind={kind}/>;break
  case 'hopelessly lost':body=<Lost/>;break
  case 'itchy feet':case 'thirst for adventure':body=<Longing adventure={kind==='thirst for adventure'}/>;break
  case 'once-in-a-lifetime':case 'out of season':body=<Time season={kind==='out of season'}/>;break
  case 'unspoiled':body=<><Hill y={12}/><Word y={174}>Still natural and little changed</Word></>;break
 }
 return <VocabSvgCanvas bg={bg}><g data-tourism48-art={kind}><rect y="151" width="304" height="41" fill="#d1d9c3"/>{body}</g></VocabSvgCanvas>
}
