import {VocabSvgCanvas} from '../VocabVectorPrimitives'

// Fictional, non-graphic classroom examples. The shared people remain equally
// neutral under an accusation, adjudication and sentence.
const palette={ink:'#37444c',paper:'#e9e1d4',wash:'#f4ede0',wood:'#b09b80',sage:'#81978a',slate:'#6d8996',warm:'#a46d5d',gold:'#a78554',light:'#d9d1c2'}
const {ink,paper,wash,wood,sage,slate,warm,gold,light}=palette
const stroke={stroke:ink,strokeWidth:1.9,strokeLinecap:'round',strokeLinejoin:'round'}
const sourceKeys=['crime','crime wave','bribery','burglary','commit a crime','hacking','mugging','robbery','speeding','911','arrest','arrest somebody','suspect','ticket','lawyer','judge','jury','trial','find somebody guilty','find somebody not guilty','guilty','not guilty','reach a verdict','fine','sentence somebody to something','serve a sentence']
export const law27IllustratedTerms=Object.freeze(sourceKeys)

function Type({x,y,children,size=12,weight=650,color=ink,anchor='middle'}){
 return <text x={x} y={y} fill={color} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight} textAnchor={anchor}>{children}</text>
}
function Ground({line=140}){
 return <>
   <rect width="304" height="192" fill={paper}/>
   <path d={`M0 ${line}h304v${192-line}H0Z`} fill="#d1c1a9"/>
   <path d={`M0 ${line}h304m-304 25h304`} stroke="#c1b19d" strokeWidth="1.45" fill="none"/>
 </>
}
function Sheet({x,y,w=111,h=124,title,rows=[],symbol,accent=sage,footer,scale=1}){
 return <g transform={`translate(${x} ${y}) scale(${scale})`}>
  <rect x="4" y="5" width={w} height={h} rx="7" fill="#5b5040" opacity=".11"/>
  <rect width={w} height={h} rx="7" fill={wash} {...stroke}/>
  <path d={`M9 28h${w-18}`} stroke={accent} strokeWidth="2" />
  <Type x={w/2} y={19} size={11.5}>{title}</Type>
  {symbol&&<g transform={`translate(${w/2} 55)`}>
    <circle r="15" fill={accent} stroke={ink} strokeWidth="1.4"/>
    {symbol==='check'?<path d="M-7 0l5 5 9-10" fill="none" {...stroke}/>:
     symbol==='question'?<path d="M-5-4c0-7 12-7 11-1 0 4-6 4-6 8m0 4v1" fill="none" {...stroke}/>:
     symbol==='case'?<path d="M-7-5h14v11h-14ZM-3-5v-3h6v3" fill="none" {...stroke}/>:
     <path d="M-8-2h16m-8-6v15" fill="none" {...stroke}/>}
  </g>}
  {rows.map((row,i)=><Type key={i} x={w/2} y={(symbol?83:49)+i*16} size={row.length>20?8.45:10.5} weight={560}>{row}</Type>)}
  {footer&&<Type x={w/2} y={h-9} size={8.5} color="#5c6865">{footer}</Type>}
 </g>
}
function Person({x,y,index=0,s=1,role,pose}){
 const skin=['#b77e67','#d1a48a','#aa7866','#c5997a'][index%4],hair=['#655049','#69584d','#584a44','#77604e'][index%4]
 const fabric=role==='officer'?'#536d7a':role==='court'?'#505661':[sage,slate,'#aa836d','#879483'][index%4]
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
   <path d="M-22 40l4-28q8-11 18-11 10 0 18 11l4 28Z" fill={fabric} {...stroke}/>
   <path d="M-6-3v-8H7v9L1 3Z" fill={skin} {...stroke}/>
   <path d="M-13-20q1-17 14-17 15 0 15 17 0 17-14 19-13-1-15-19Z" fill={skin} {...stroke}/>
   <path d="M-15-20q-3-13 7-17 13-8 23 6l2 10-6-8-4 0-11 8Z" fill={hair} {...stroke}/>
   <path d="M4-21h1m4 12q2 1 4 0" {...stroke} strokeWidth="1.1" fill="none"/>
   {role==='officer'&&<><path d="M-15-31h32l-5-8h-23Zm19 49h7v8H4Z" fill="#d4b778" {...stroke} strokeWidth="1.2"/><path d="M-19-30H20" {...stroke}/></>}
   {role==='court'&&<path d="M-6 5 1 23 8 5" fill="#ded5c7" {...stroke} strokeWidth="1.3"/>}
   {pose==='speak'&&<path d="M10 19q15 7 29 2" stroke={skin} strokeWidth="7" fill="none" strokeLinecap="round"/>}
 </g>
}
function Bubble({x,y,w,lines,lead='left'}){
 return <g transform={`translate(${x} ${y})`}>
   <path d={`M0 7q0-7 7-7h${w-14}q7 0 7 7v${lines.length*13+5}q0 7-7 7H${lead==='left'?27:w-18}l-9 9-1-9H7q-7 0-7-7Z`} fill={wash} stroke="#8f8f80" strokeWidth="1.35"/>
   {lines.map((t,i)=><Type key={i} x={w/2} y={16+i*13} size={t.length>20?9.5:11} weight={650}>{t}</Type>)}
 </g>
}
function Bench({x,y,w=144,h=35,shade=wood}){
 return <g {...stroke}><rect x={x} y={y} width={w} height={h} rx="2" fill={shade}/><path d={`M${x+8} ${y+10}h${w-16}v${h-17}h-${w-16}Z`} fill={paper} opacity=".35"/><path d={`M${x-3} ${y}h${w+6}`} strokeWidth="3"/></g>
}
function Bike({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" {...stroke}>
  <circle cx="-21" cy="0" r="13"/><circle cx="22" cy="0" r="13"/>
  <path d="M-21 0l16-22L5 0h-26L13-18 22 0m-35-23h11m15 5-2-8 7-4" stroke={warm} strokeWidth="3"/>
 </g>
}
function CityReport({kind}){
 return <>
  <Ground/>
  {kind==='crime wave'?<g>
   <rect x="40" y="23" width="224" height="143" rx="8" fill={wash} {...stroke}/>
   <Type x={152} y={45} size={13}>Cases reported</Type>
   <path d="M60 119H243" stroke={ink} strokeWidth="1.45"/>
   {[3,4,11,13].map((n,i)=><g key={i}><rect x={72+i*43} width="26" height={n*4.25} y={119-n*4.25} rx="2" fill={i>1?warm:sage}/><Type x={85+i*43} y={113-n*4.25} size={9}>{n}</Type><Type x={85+i*43} y={133} size={8}>Wk {i+1}</Type></g>)}
   <Type x={152} y={151} size={8.5} color="#53615e">Same district · fictional counts</Type>
  </g>:kind==='crime'?<>
   <Sheet x={100} y={20} h={149} title="Case reports" symbol="case" rows={['Bike stolen','Window damaged','False invoice']} footer="Three different examples"/>
   <Bike x={66} y={128} s={.8}/>
   <path d="M245 62h27v45h-27Zm4 12h18m-18 17h18" fill={slate} {...stroke}/>
  </>:<>
   <Person x={76} y={111} pose="speak"/><Bike x={219} y={129} s={1.45}/>
   <Bubble x={111} y={29} w={151} lines={['Someone stole','my bicycle.']}/>
   <path d="M177 143h81" stroke="#a69782" strokeWidth="2" strokeDasharray="4 5"/>
  </>}
 </>
}
function Offense({kind}){
 if(kind==='hacking')return <>
   <Ground/>
   <g {...stroke}><path d="M126 44h142v94H126Zm-14 94h171l-12 17H127Z" fill={slate}/><rect x="137" y="54" width="119" height="73" rx="4" fill={wash}/>
    <path d="M188 79v-8a9 9 0 0 1 18 0" fill="none"/><rect x="182" y="78" width="30" height="19" rx="3" fill={warm}/></g>
   <Type x={196} y={114} size={9.6}>Access without permission</Type>
   <Person x={74} y={117} index={1} pose="speak"/>
 </>;
 if(kind==='burglary')return <>
   <Ground/>
   <path d="M156 140V65l57-37 57 37v75Z" fill={sage} {...stroke}/>
   <path d="M183 72h38v68h-38Z" fill="#887461" {...stroke}/><circle cx="211" cy="107" r="1.8" fill={wash}/>
   <rect x="232" y="75" width="26" height="25" fill={wash} {...stroke}/>
   <Person x={69} y={113} index={1}/><Bubble x={22} y={29} w={138} lines={['Someone went in','and stole the radio.']}/>
   <path d="M232 111h24v16h-24Zm7-1 10-8" fill="none" stroke="#62594e" strokeWidth="1.7" strokeDasharray="2 3"/>
  </>;
 if(kind==='bribery')return <>
  <Ground/>
  <Person x={69} y={108} index={2} pose="speak"/><Person x={226} y={100} index={1} />
  <Bench x={112} y={125} w={158} h={37}/>
  <g {...stroke}><path d="M159 111h38v23h-38Z" fill={sage}/><path d="M164 122h5m19 0h4" fill="none"/><circle cx="178" cy="122" r="4" fill={paper}/><path d="M207 111h30v23h-30Z" fill={wash}/></g>
  <Bubble x={86} y={29} w={158} lines={['Money in return','for approval?']}/>
 </>;
 const street=kind==='mugging'
 return <>
   <Ground/>
   {street?<><path d="M216 141v-81q0-19 20-19h14" fill="none" {...stroke} strokeWidth="3"/><path d="M248 39h21v8h-21Z" fill={gold} {...stroke}/><path d="M187 158h78" stroke="#b4a58d" strokeWidth="2" strokeDasharray="10 7"/></>:
     <><Bench x={165} y={123} w={111} h={42}/><path d="M201 115h49v9h-49Zm9-15h32v12h-32Z" fill={slate} {...stroke}/></>}
   <Person x={84} y={119} index={street?1:2} pose="speak"/>
   <Bubble x={106} y={24} w={174} lines={street?['I was threatened on the','street. My bag was taken.']:['They threatened me','and took the cash.']}/>
   {street&&<path d="M235 110q-4-13-9-9-5 1-7 9m-9 0h33v26h-33Z" fill="none" stroke="#7b6d61" strokeWidth="2" strokeDasharray="3 3"/>}
 </>
}
function Road({kind}){
 if(kind==='ticket'||kind==='fine')return <>
  <Ground/><Person x={78} y={117} index={kind==='ticket'?0:1} role={kind==='ticket'?'officer':undefined} pose="speak"/>
  <Sheet x={147} y={20} w={115} h={148} accent={kind==='ticket'?warm:sage} title={kind==='ticket'?'Traffic notice':'Amount due'} symbol={kind==='ticket'?'case':'check'} rows={kind==='ticket'?['Limit 60','Recorded 78']:['$75.00','Court-ordered payment']} footer="Fictional example"/>
 </>;
 return <>
  <Ground/>
  <path d="M0 127h304v65H0Z" fill="#7e8483"/><path d="M12 158h280" stroke="#ddd6c9" strokeWidth="2.5" strokeDasharray="24 17"/>
  <path d="M61 139V83" {...stroke} strokeWidth="3"/><circle cx="61" cy="64" r="20" fill={wash} stroke={warm} strokeWidth="4"/><Type x={61} y={70} size={16}>60</Type>
  <path d="M114 140v-13l18-9 16-15h54l23 14 20 3v20Z" fill={slate} {...stroke}/><path d="M145 116l10-9h39l14 9Z" fill={wash} {...stroke}/>
  <g fill="#41494a" {...stroke}><circle cx="143" cy="139" r="10"/><circle cx="212" cy="139" r="10"/></g>
  <rect x="165" y="30" width="90" height="54" rx="7" fill={wash} {...stroke}/>
  <Type x={210} y={55} size={19}>78</Type><Type x={210} y={72} size={8.5}>SPEED</Type>
 </>
}
function PublicSafety({kind}){
 if(kind==='911')return <>
   <Ground/>
   <rect x="43" y="20" width="80" height="149" rx="13" fill={slate} {...stroke}/><rect x="50" y="34" width="66" height="111" rx="5" fill={wash} {...stroke}/>
   <Type x={83} y={87} size={28}>911</Type><path d="M73 109q8-7 12 2l6 5q3 6-4 8-11-2-17-11Z" fill={sage} {...stroke}/>
   <Person x={208} y={107} index={1} pose="speak"/>
   <Bubble x={146} y={24} w={129} lines={['U.S. emergency','call example']}/>
 </>;
 const suspect=kind==='suspect', act=kind==='arrest somebody'
 return <>
  <Ground/>
  <path d="M22 139V58h95v81Z" fill={light} {...stroke}/><rect x="38" y="75" width="25" height="24" fill={wash} {...stroke}/><rect x="77" y="73" width="25" height="25" fill={wash} {...stroke}/>
  <Person x={89} y={115} role="officer" pose={act?'speak':undefined}/>
  <Person x={218} y={115} index={1} role="civilian"/>
  {suspect?<Sheet x={132} y={24} w={137} h={56} title="A possible link" rows={['Not yet proved']} accent={gold}/>:
   act?<Bubble x={110} y={30} w={171} lines={['The officer took him','into custody.']}/>:
   <Sheet x={143} y={23} w={114} h={56} title="Custody record" rows={['Police action']} accent={slate}/>}
 </>
}
function Courtroom({kind}){
 const process=kind.startsWith('find somebody'), neg=kind.endsWith('not guilty'), result=kind==='guilty'||kind==='not guilty'
 const reaching=kind==='reach a verdict', serve=kind==='serve a sentence', sentencing=kind.startsWith('sentence ')
 const judge=kind==='judge',jury=kind==='jury',lawyer=kind==='lawyer'
 if(result)return <>
   <Ground/>
   <Person x={73} y={114} index={1}/>
   <Sheet x={123} y={25} w={135} h={133} title="Verdict" symbol={neg?'question':'check'} accent={neg?gold:sage} rows={neg?['Charge not proved']:['Charge proved']} footer="Same fictional case"/>
 </>;
 if(serve)return <>
   <Ground/>
   <Person x={77} y={114} index={1}/>
   <Sheet x={139} y={26} w={126} h={126} title="Court order" accent={slate} rows={['Penalty in progress']}/>
   {[0,1,2,3,4].map(i=><rect key={i} x={152+20*i} y="108" width="15" height="16" rx="2" fill={i<3?sage:paper} {...stroke} strokeWidth=".9"/>)}
 </>;
 return <>
  <Ground/>
  <path d="M20 67h264m-264 10h264" stroke="#c8baa7" strokeWidth="2"/>
  <g>
   {reaching||jury?<><Person x={88} y={101} index={0} s={.82}/><Person x={126} y={100} index={2} s={.84}/><Person x={168} y={101} index={3} s={.82}/><Person x={213} y={100} index={0} s={.88}/><Bench x={58} y={122} w={190} h={38}/></>:
    <>
     <Person x={152} y={78} index={0} role="court" s={judge?1.1:.88} pose={process||sentencing?'speak':undefined}/><Bench x={92} y={101} w={121} h={35}/>
     {!judge&&<><Person x={64} y={120} index={2} role={lawyer?'court':undefined} pose={lawyer||kind==='trial'?'speak':undefined}/><Person x={243} y={120} index={1}/></>}
    </>}
  </g>
  {judge?<Type x={152} y={162} size={11}>Runs the hearing</Type>:
   lawyer?<Bubble x={11} y={41} w={101} lines={['I represent','my client.']}/>:
   jury?<Type x={152} y={49} size={11}>Listens to the evidence</Type>:
   reaching?<Bubble x={65} y={20} w={174} lines={['We have agreed','on the decision.']}/>:
   sentencing?<Bubble x={178} y={27} w={110} lines={['I order you','to pay a fine.']}/>:
   process?<Bubble x={176} y={26} w={116} lines={neg?['The charge','was not proved.']:['The charge','was proved.']}/>:
   <><Type x={151} y={37} size={11}>Hearing the evidence</Type><path d="M105 155h83m-76 6h69" stroke={slate} strokeWidth="1.6" strokeLinecap="round"/></>}
 </>
}

export default function Law27Context({kind}){
 const category=['crime','crime wave','commit a crime'].includes(kind)?CityReport:
  ['bribery','burglary','hacking','mugging','robbery'].includes(kind)?Offense:
  ['speeding','ticket','fine'].includes(kind)?Road:
  ['911','arrest','arrest somebody','suspect'].includes(kind)?PublicSafety:Courtroom
 const Scene=category
 return <VocabSvgCanvas bg={paper}><g data-law27-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
