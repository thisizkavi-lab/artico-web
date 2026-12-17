import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#485858',pale='#eff0e5',creme='#f8f4e5',blue='#739397',lt='#c6d6d2',deep='#5a7074',metal='#afc1c0',wood='#c5a784',accent='#bc7960',muted='#97a49a'
const line={stroke:ink,strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'}
const machineTerms={
 'copier / photocopier':'copy',printer:'print',scanner:'scan',shredder:'shred',
}
const kitTerms=['office equipment','charger','diary','file / files','folder / folders','planner','hole punch','ruler','stapler','staples','stationery']
export const office37Terms=Object.freeze([...Object.keys(machineTerms),...kitTerms])

function Type({x,y,size=11,t,align='middle',weight=620}){
 return <text x={x} y={y} textAnchor={align} fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>
}
function Arrow({x=85,y=96,w=16}){
 return <path d={`M${x} ${y}h${w}m-7-6 7 6-7 6`} fill="none" stroke={accent} strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/>
}
function Page({x=0,y=0,s=1,blueprint=true,holes=false,staple=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-20-29h29l11 11v47h-40Z" fill={creme}/><path d="M9-29v11h11" fill="none"/>
  {blueprint&&<g fill="none" stroke={blue} strokeWidth="1.6"><path d="M-12-10h25m-25 22h25m-25 6h17"/><path d="M-11 6-5-4l6 10Z" fill={lt}/><circle cx="8" cy="2" r="4" fill={wood}/></g>}
  {holes&&<g fill={muted} strokeWidth="1"><circle cx="-16" cy="-10" r="2"/><circle cx="-16" cy="6" r="2"/></g>}
  {staple&&<path d="M-15-22l7-3" fill="none" stroke={deep} strokeWidth="2.5"/>}
 </g>
}
function Screen({x,y,laptop=false}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <rect x="-31" y="-34" width="62" height="46" rx="4" fill={deep}/><rect x="-26" y="-29" width="52" height="36" rx="2" fill={lt}/>
  <Page y={-11} s={.48}/>
  {laptop?<path d="M-31 12h62l8 10h-78Z" fill={metal}/>:<path d="M-5 12h10v8h16v5h-42v-5h16Z" fill={metal}/>}
 </g>
}
function Printer({x,y,s=1,photocopy=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  {photocopy?<><path d="M-39-16v-18l68-12 8 19v11Z" fill={metal}/><path d="M-36-25h69" fill="none"/><path d="M-30-36l31-6 11 9-32 4Z" fill={creme}/></>:<Page y={-28} s={.65}/>}
  <rect x="-42" y="-18" width="84" height={photocopy?69:59} rx="6" fill={lt}/>
  <path d="M-41-2h82m-69 9h56v16h-56Z" fill={deep}/>
  <circle cx="30" cy="-10" r="2.8" fill={accent}/>
  <path d="M-30 30h60m-51 9h42" fill="none" stroke={blue} strokeWidth="1.4"/>
  <Page y={22} s={.6}/>
 </g>
}
function Scanner({x,y}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <path d="M-31-11-22-42h75L37-11Z" fill={creme}/>
  <path d="M-31-11h68l14 41h-104Z" fill={metal}/>
  <path d="M-27-5h58l10 25h-82Z" fill={lt}/><path d="M-16-2h29l8 18h-44Z" fill={creme}/>
  <path d="M-15 3h28m-30 5h30m-2 4h-30" stroke={blue} strokeWidth="1.3"/>
  <rect x="-53" y="30" width="104" height="10" rx="2" fill={deep}/>
  <circle cx="41" cy="35" r="2.1" fill={accent} stroke="none"/>
 </g>
}
function Shredder({x,y}){
 return <g transform={`translate(${x} ${y})`} {...line}>
  <Page y={-42} s={.85}/>
  <rect x="-39" y="-20" width="78" height="82" rx="8" fill={metal}/>
  <rect x="-43" y="-21" width="86" height="16" rx="5" fill={deep}/>
  <rect x="-27" y="7" width="54" height="46" rx="4" fill="#667b79"/>
  <path d="M-18-16h36" fill="none" stroke={ink} strokeWidth="2.9"/>
  {[-20,-12,-4,4,12,20].map((a,i)=><path key={a} d={`M${a} 11v${22+(i%3)*8}`} fill="none" stroke={creme} strokeWidth="3.5"/>)}
 </g>
}
const paths={
 copy:['Paper original','Paper copy'],print:['Screen file','Printed page'],scan:['Paper original','Screen file'],shred:['Whole page','Paper strips'],
}
function Process({kind}){
 const [a,b]=paths[kind];return <g data-office37-process={kind}>
  <rect x="11" y="28" width="82" height="113" rx="8" fill="#e6eadd"/>
  <rect x="211" y="28" width="82" height="113" rx="8" fill="#e6eadd"/>
  {kind==='print'?<Screen x={52} y={86} laptop/>:<Page x={52} y={86} s={1.13}/>}
  <Arrow x={86} y={92} w={20}/><Arrow x={199} y={92} w={20}/>
  {kind==='copy'?<Printer x={152} y={92} s={.97} photocopy/>:kind==='print'?<Printer x={152} y={92} s={.97}/>:kind==='scan'?<Scanner x={152} y={93}/>:<Shredder x={152} y={85}/>}
  {kind==='scan'?<Screen x={252} y={86} laptop/>:kind==='shred'?<g data-office37-strips="" stroke={creme} strokeWidth="4.8" fill="none"><rect x="225" y="53" width="54" height="66" rx="4" fill={deep} stroke="none"/>{[-18,-9,0,9,18].map((m,i)=><path key={m} d={`M${252+m} 65q${i%2?-4:4} 10 0 22l${i%2?3:-2} ${12+i%3*4}`}/>)}</g>:<Page x={252} y={86} s={1.13}/>}
  <Type x={52} y={163} size={12} t={a}/><Type x={252} y={163} size={12} t={b}/>
 </g>
}
function GearGroup({equipment}){
 return <g data-office37-kit={equipment?'equipment':'supplies'}>
  <path d="M16 132h272v14H16Z" fill={wood} {...line}/>
  {equipment?<><Printer x={63} y={96} s={.71}/><Screen x={153} y={105}/><path d="M221 108q0-28 24-28t24 28" fill="none" stroke={deep} strokeWidth="6"/><path d="M223 110v19m44-19v19m-1-2q-5 9-16 9" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round"/></>:
   <><Page x={67} y={97} s={1.08}/><path d="M46 80h41m-41 11h39m-39 10h34" fill="none" stroke={blue} strokeWidth="1.8"/>
    <path d="M118 116h79v15h-79Z" fill={wood} {...line}/><path d="M120 119h73m-66 1v6m11-6v4m11-4v6m11-6v4m11-4v6m11-6v4" fill="none" stroke={ink} strokeWidth="1.2"/>
    <path d="M221 87l12 44h27l11-44" fill={blue} {...line}/><path d="M236 87l-3-37 7-1 5 38m4 0 4-43 7 1-4 42" fill={wood} {...line}/><path d="M222 87h48" stroke={ink} strokeWidth="2"/></>}
  <Type x={152} y={171} size={12} t={equipment?'Machines and devices used at work':'Paper, pens and other writing supplies'}/>
 </g>
}
function Charger(){
 return <g {...line}>
  <rect x="27" y="41" width="79" height="104" rx="8" fill={creme}/><rect x="43" y="55" width="46" height="75" rx="8" fill="#e1d7bb"/>
  <path d="M57 68v7m14-7v7m-7 6v5" fill="none" strokeWidth="2.4"/>
  <path d="M69 107h16v31H69Z" fill={metal}/>
  <rect x="78" y="103" width="56" height="39" rx="7" fill={blue}/>
  <path d="M134 122q18-1 20 11 9 41 59 20 13-5 18-31" fill="none" stroke={deep} strokeWidth="4"/>
  <rect x="207" y="39" width="51" height="88" rx="7" fill={deep}/><rect x="214" y="46" width="37" height="73" rx="5" fill={lt}/>
  <path d="M223 67h19v30h-19Zm6-4h7m-4 11-4 9h7l-4 7" fill="none" stroke={ink} strokeWidth="1.5"/>
  <path d="M228 126h8v10h-8Z" fill={wood}/>
 </g>
}
function Book({planner}){
 return <g data-office37-dated={planner?'plan':'record'} {...line}>
  <path d="M31 44q58-15 121 9 62-24 121-9v112q-67-7-121 12-60-19-121-12Z" fill={deep}/>
  <path d="M40 40q56-9 112 16 54-25 112-16v106q-69-6-112 17-56-22-112-17Z" fill={creme}/>
  <path d="M152 56v106" fill="none" stroke={muted}/>
  <Type x={92} y={73} size={13} t={planner?'Next week':'Yesterday'}/>
  <Type x={204} y={73} size={13} t={planner?'Tue · 10:00':'Tuesday'}/>
  {planner?<><path d="M64 90h52v40H64Zm0 13h52m-40-13v40m13-40v40m14-40v40m-39-14h52" fill="none" stroke={blue} strokeWidth="1.35"/><rect x="91" y="105" width="10" height="9" rx="1" fill={wood} stroke="none"/>
   <rect x="173" y="94" width="10" height="10" rx="2" fill="none" stroke={blue}/><Type x={208} y={104} t="Call Mina"/><path d="M175 121h48m-48 10h37" stroke={muted} strokeWidth="1.2"/></>:
   <><path d="M60 94q8-6 15-2t20 2 23-3m-58 19q8-7 16-2t22 1 20-3m-58 19q8-5 16-1t20-1" fill="none" stroke={blue} strokeWidth="1.6"/><Type x={209} y={101} t="I met Mina."/><path d="M176 120q9-4 18-1t20 2 21-4m-59 14q10-6 18-2t20 2" fill="none" stroke={blue} strokeWidth="1.5"/></>}
 </g>
}
function Filing({record}){
 return <g {...line} data-office37-filing={record?'records':'cover'}>
  {record?<><path d="M56 52h55l11 12h99v81H56Z" fill={wood}/><path d="M72 69h133v68H72Z" fill={blue}/><Page x={116} y={99} s={.87}/><Page x={139} y={103} s={.87}/><Page x={162} y={107} s={.87}/><path d="M55 119h169l-8 34H55Z" fill="#b8aa89"/>
  <Type x={139} y={140} size={13} t="Project records"/><Type x={152} y={176} size={12} t="Documents kept together"/></>:
  <><path d="M53 63h78l13 12h92v75H53Z" fill={wood}/><Page x={139} y={92} s={1.25}/><path d="M48 105h188l-13 48H48Z" fill="#bdb18e"/><path d="M69 114h58" fill="none" stroke={creme} strokeWidth="2"/><Type x={152} y={176} size={12} t="Cover that holds the papers"/></>}
 </g>
}
function StationeryDetail({kind}){
 return <g {...line}>
  {kind==='hole punch'?<><path d="M48 109h105v22H48Z" fill={blue}/><path d="M58 109V91q10-33 89-28 19 3 8 20l-18 8H84v18Z" fill={deep}/><path d="M86 92v24m31-24v24" fill="none" stroke={ink} strokeWidth="4"/><path d="M68 113h83" fill="none" stroke={creme} strokeWidth="3"/>
   <Arrow x={156} y={104} w={29}/><g transform="rotate(-90 219 99)"><Page x={219} y={99} s={1.35} holes blueprint={false}/></g><circle cx="208" cy="147" r="3" fill={wood}/><circle cx="229" cy="147" r="3" fill={wood}/></>:
   kind==='ruler'?<><path d="M35 104h235v40H35Z" fill={blue}/><path d="M63 92v-6h124v6M63 89h124" fill="none" stroke={accent} strokeWidth="2.1"/>
    {Array.from({length:16},(_,i)=><path key={i} d={`M${63+i*12.4} 106v${i%5===0?15:i%2?6:9}`} fill="none" stroke={creme} strokeWidth="1.45"/>)}
    {[0,5,10,15].map(i=><Type key={i} x={63+12.4*i} y={137} size={11} t={i}/>)}
    <Type x={125} y={78} size={13} t="10 cm"/></>:
   kind==='staples'?<>
    <g transform="translate(15 69) scale(.58)" opacity=".47"><path d="M14 92h136v24H14Z" fill={metal}/><path d="M14 56q-3-12 12-14l111 26q12 3 11 30h-12V85L14 64Z" fill={lt}/></g>
    <g data-office37-fastener="" fill="none" stroke={deep} strokeWidth="3.1">
     <path d="M134 107V67h116v40m-116-40 9-14h116l-9 14m9-14v36"/>
     {[146,158,170,182,194,206,218,230,242].map(x=><path key={x} d={`M${x} 107V67l9-14`} strokeWidth="2.3"/>)}
     <path d="M146 151v-22h30v22m16 0v-22h30v22m16 0v-22h25v22" strokeWidth="3.5"/>
    </g></>:
   <><g transform="translate(36 21)"><path d="M14 92h136v24H14Z" fill={metal}/><path d="M14 56q-3-12 12-14l111 26q12 3 11 30h-12V85L14 64Z" fill={accent}/><path d="M24 78v16m-8-9h20" fill="none" stroke={deep}/></g>
    <path d="M193 118h43v17h-43Z" fill={wood}/><Page x={234} y={102} s={1.13} staple/><Arrow x={177} y={103} w={24}/></>}
 </g>
}
export function Office37Art({kind}){
 const process=machineTerms[kind];
 return <VocabSvgCanvas bg={pale}>
  <g data-office37-art={kind}>
   <path d="M12 151h280" stroke="#d9ded1" strokeWidth="1.2"/>
   {process?<Process kind={process}/>:kind==='office equipment'||kind==='stationery'?<GearGroup equipment={kind==='office equipment'}/>:kind==='charger'?<Charger/>:kind==='diary'||kind==='planner'?<Book planner={kind==='planner'}/>:kind==='file / files'||kind==='folder / folders'?<Filing record={kind==='file / files'}/>:<StationeryDetail kind={kind}/>}
  </g>
 </VocabSvgCanvas>
}
