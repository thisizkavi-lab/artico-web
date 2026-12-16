import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#39464b',table='#eae0ce',paper='#f6ecd9',porcelain='#efe9db',rim='#9baba2',somber='#6b8993',green='#819984',copper='#bc8466',gold='#d5ab64',warm='#a86e55'
const line={stroke:ink,strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round'}
export const food28IllustratedTerms=Object.freeze(['meat','breast','leg','prawn','shrimp','scallops','seafood platter','dairy','egg white','poached egg','chips','fries','snack'])
function Type({x,y,t,large=false}){
 return <text x={x} y={y} fill={ink} fontFamily="system-ui,sans-serif" fontSize={large?14:11} fontWeight="620" textAnchor="middle">{t}</text>
}
function Board({blue=false}){
 return <>
  <rect width="304" height="192" fill={blue?'#dce5df':table}/>
  <path d="M0 152h304v40H0Z" fill={blue?'#c5d5cf':'#d8c7a9'}/>
  <path d="M0 152h304m-304 18h304" stroke={blue?'#b1c3bb':'#c9b799'} strokeWidth="1.35"/>
 </>
}
function Plate({x=152,y=115,rx=103,ry=42}){
 return <g><ellipse cx={x} cy={y+12} rx={rx+5} ry={ry*.91} fill="#3f4b49" opacity=".11"/><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={porcelain} {...line}/>
 <ellipse cx={x} cy={y-1} rx={rx*.83} ry={ry*.78} fill="#f8f1df" stroke={rim} strokeWidth="1.6"/></g>
}
function Roast({x,y,s=1,which}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-41-34q40-23 77-4 20 17 21 44-4 29-36 30h-31q-40-1-43-29-1-26 12-41Z" fill={copper}/>
  <path d="M-42-21Q-24-52 2-34 17-28 15-7l-2 26q-27 16-55 0-12-15 0-40Z" data-cut="breast" fill={which==='breast'?gold:'#ce9975'} stroke={which==='breast'?ink:'#7c5343'} strokeWidth={which==='breast'?3:1.6}/>
  <path d="M28-4q13-10 24 4 2 8 5 19l11 7h8q5 1 4 7-4 7-10 4l-10-4q-18 7-34-5-11-13 2-32Z" data-cut="leg" fill={which==='leg'?gold:'#bb8262'} stroke={which==='leg'?ink:'#7c5343'} strokeWidth={which==='leg'?3:1.6}/>
  <path d="M-17-28q-12 14-9 32m63 9q4 1 5 7" fill="none" stroke="#ecd3aa" strokeWidth="1.5"/>
 </g>
}
function Slices({x=159,y=112,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-39 6q-21-6-17-24 4-13 20-15 17-2 35 14 7 9-8 19-11 5-30 6Z" fill="#a96858"/>
  <path d="M-38-9q11-9 25-4" stroke="#f1cdad" strokeWidth="3" fill="none"/>
  <path d="M-11 20q-11-12 5-20 26-13 44 6 8 10-3 20-26 13-46-6Z" fill={warm}/>
  <path d="M1 11q10-6 24 2" stroke="#edcbb0" strokeWidth="3" fill="none"/>
  <path d="M32-14q11-11 30-7 13 4 14 15-1 11-18 13-15-1-29-8Z" fill="#ba8b76"/>
 </g>
}
function Meat({kind}){
 if(kind==='meat')return <><Board/><Plate x={115} y={111} rx={62} ry={32}/><Slices x={110} y={106} s={.76}/><Plate x={224} y={111} rx={54} ry={30}/><Roast x={223} y={105} s={.57}/></>
 return <>
   <Board/><Plate x={94} y={112} rx={66} ry={33}/><Roast x={91} y={100} s={.8} which={kind}/>
   <path d="M165 107h26m-7-6 7 6-7 6" fill="none" stroke="#648277" strokeWidth="2.5" strokeLinecap="round"/>
   <Plate x={231} y={112} rx={56} ry={33}/>
   {kind==='breast'?<g {...line}><path d="M198 109q9-28 49-26 17 2 19 14 1 13-13 24-28 16-55-1Z" fill={gold}/>
    <path d="M208 109q21-8 39-22m-26 31q18-4 32-16m-18 22 23-11" stroke="#926f51" strokeWidth="1.6" fill="none"/></g>:
    <g {...line}><path d="M199 105q11-23 32-14 12 4 15 12l16-2q-1-4 4-6 6-1 6 4 6 3 2 7-5 4-9 1l-17 4q-4 15-24 17-28 1-25-23Z" fill={gold}/>
    <path d="M208 106q5-9 15-9" stroke="#efc58e" strokeWidth="2.2" fill="none"/></g>}
 </>
}
function Crustacean({x,y,s=1,tilt=0}){
 return <g data-food28-cue="same-crustacean" transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} {...line}>
  <path d="M-38 13q-13-15-6-25-12-5-19-1 11 5 14 14-11 1-17 7 13 0 21 9Z" fill="#b97c68"/>
  <path d="M-39 13q-7-14-3-32 8-21 32-26 24-6 43 10 9 8 9 19-5 10-16 8-12-3-19-1-4 1-5 6-1 8-11 12-9 4-17-4-4-5-11 4Z" fill="#dba085"/>
  <path d="M-34-35q9 5 11 15m13-24q2 6 3 16m15-13q1 7-1 12m14-6q1 7-2 12m15 1q18-15 34-12m-34 16q21-4 33 1" fill="none" stroke="#835d55" strokeWidth="1.45"/>
  <circle cx="27" cy="-25" r="2.2" fill={ink}/><path d="M0-5q2 10 11 17m-22-13q0 11 7 19m-18-24q-2 12 4 20" fill="none" stroke="#95675b" strokeWidth="1.35"/>
 </g>
}
function ShellFan({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-12 25l-3-10q-24-10-26-26l8-11 11-2 10-7h24l10 7 11 2 8 11q-2 16-26 26l-3 10Z" fill="#d7ad8e"/>
  <path d="M-5 18l-29-31m31 30L-19-22M0 18V-27m4 44 15-39M6 19l29-32" stroke="#a77762" strokeWidth="1.6" fill="none"/>
 </g>
}
function Seafood({kind}){
 const prawn=kind==='prawn',shrimp=kind==='shrimp'
 return <>
  <Board blue/>
  <Plate x={152} y={109} rx={108} ry={49}/>
  {(prawn||shrimp)?<>
    <Crustacean x={150} y={108} s={1.31} tilt={-8}/>
    <Type x={152} y={36} t={prawn?'Common UK menu name':'Common U.S. menu name'} large/>
    <Type x={152} y={176} t="Names overlap across regions."/>
  </>:kind==='scallops'?<>
   <ShellFan x={123} y={98} s={.93}/>
   {[{x:181,y:103},{x:208,y:127},{x:164,y:127}].map(({x,y})=><g key={x} transform={`translate(${x} ${y})`} {...line}>
     <path d="M-13-5q13-9 26 0V5q-13 10-26 0Z" fill="#eedcc3"/>
     <ellipse cy="-5" rx="13" ry="6" fill="#ca9a6c"/><path d="M-7-6q8-4 14 0" fill="none" stroke="#a47856" strokeWidth="1.35"/>
    </g>)}
  </>:<>
   <Crustacean x={193} y={122} s={.72} tilt={-16}/>
   <g transform="translate(108 101)" {...line}><path d="M-34 4q5-26 22-23Q10-30 28-12L40 5l-13 14H-17Z" fill="#b79b85"/><path d="M-23 5Q-2-15 24-3L32 6q-30 15-55-1Z" fill="#e7cfad"/></g>
   <path d="M159 80q11-21 30-7-8 17-30 7Zm-13 53q-2-21-18-23-3 15 18 23Z" fill={green} {...line}/>
   <path d="M214 79l23-8q3 7-5 17-10 4-18-9Z" fill={gold} {...line}/>
  </>}
 </>
}
function Dairy(){
 return <>
  <Board/>
  <path d="M72 142V68l16-12V40h27v17l14 11v74Z" fill="#b0c1bb" {...line}/>
  <path d="M77 77h47v59H77Z" fill="#f4ecdc"/><path d="M87 43h29" stroke={somber} strokeWidth="4"/>
  <path d="M124 134l53-24 45 19v23h-98Z" fill={gold} {...line}/><path d="M124 134h98" {...line} fill="none"/>
  {[{x:145,y:140},{x:161,y:145},{x:202,y:143}].map(({x,y})=><circle key={x} cx={x} cy={y} r="2.7" fill="#bf934e"/>)}
  <path d="M190 81h55l-7 35h-41Z" fill={somber} {...line}/><ellipse cx="217.5" cy="81" rx="27.5" ry="7" fill="#f4ecdc" {...line}/><path d="M213 81l3-29" stroke={ink} strokeWidth="3" strokeLinecap="round"/>
  <path d="M153 111V87l31-8v24Z" fill="#ceaa68" {...line}/><path d="M153 87l30-8 17 7-34 9Z" fill="#e5c485" {...line}/>
 </>
}
function Egg({kind}){
 return <>
  <Board blue/>
  {kind==='egg white'?<>
    <Plate x={107} y={118} rx={63} ry={34}/>
    <path d="M64 117q-3-20 22-24 9-11 27-6 8 7 22 9 19 4 15 18-3 15-27 17-20-4-36 1-22 1-23-15Z" fill="#fcf6e8" {...line}/>
    <circle cx="106" cy="107" r="16" fill={gold} {...line}/>
    <path d="M178 127l-41-7m6 7-6-7 8-3" fill="none" stroke="#648277" strokeWidth="2.6" strokeLinecap="round"/>
    <path d="M183 96h87l-12 40h-61Z" fill={somber} {...line}/><ellipse cx="226.5" cy="96" rx="43.5" ry="11" fill="#e6f0e4" {...line}/>
    <ellipse cx="226" cy="98" rx="30" ry="6" fill="#fdf9ec" stroke="#acc6c0" strokeWidth="1.4"/>
  </>:<>
    <Plate x={155} y={111} rx={90} ry={43}/>
    <path d="M103 120q-10-14 2-24 9-8 13-23 7-17 24-18 12-1 20 6 11 8 14 24 26 9 26 24-2 19-27 23-22-5-40 1-21 2-32-13Z" fill="#fcf8ea" {...line}/>
    <path d="M158 82q-17 4-18 22 15-2 20 21 10 0 13-10-2-18-15-33Z" fill="#e2ab61" {...line}/>
    <path d="M103 89q-12 7-14 15m93 21q18-3 25-14" fill="none" stroke="#a8b7ae" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M222 53h21m-18 6h15" stroke={somber} strokeWidth="2" strokeLinecap="round"/>
  </>}
 </>
}
function Potato({x,y,bags=false,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  {bags?<>
    <path d="M-36-38l44-5-7 56-40 5Z" fill={sageColor}/><path d="M-35-31l41-5m-39 37L0-4" stroke="#b5bf99" strokeWidth="2"/>
    {[[-15,12,-22],[6,22,20],[17,8,-15],[25,23,18]].map(([x,y,a])=><g key={x} transform={`translate(${x} ${y}) rotate(${a})`}><ellipse rx="12" ry="7" fill={gold}/><path d="M-5 0q5-4 10 0" fill="none" stroke="#a6824d" strokeWidth="1.25"/></g>)}
  </>:<>
    {[-25,-12,1,15,25].map((x,i)=><path key={x} d={`M${x} 5l${(i-2)*2} -42 9-2 1 44Z`} fill={gold}/>)}
    <path d="M-33 0q32 15 67 0l-8 34h-48Z" fill={somber}/><path d="M-25 16q23 8 51 0" fill="none" stroke="#c0cbbc" strokeWidth="2"/>
  </>}
 </g>
}
const sageColor='#849984'
function Snack({kind}){
 return <>
  <Board/>
  {kind==='chips'?<>
    <Plate x={84} y={107} rx={57} ry={33}/><Plate x={220} y={107} rx={58} ry={33}/>
    <Potato x={82} y={108} s={.93}/><Potato x={212} y={112} s={.92} bags/>
    <Type x={84} y={52} t="UK" large/><Type x={222} y={52} t="U.S." large/><Type x={84} y={169} t="Hot potato sticks"/><Type x={222} y={169} t="Thin potato slices"/>
  </>:kind==='fries'?<>
    <Plate x={151} y={107} rx={93} ry={42}/><Potato x={150} y={99} s={1.35}/>
    <Type x={152} y={168} t="Hot potato sticks" large/>
  </>:<>
    <path d="M47 66v55m101-55v55m107-55v55" stroke="#a69783" strokeWidth="1.5" strokeDasharray="3 4"/>
    <path d="M46 126h210" stroke="#a69783" strokeWidth="2"/>
    <Plate x={47} y={97} rx={27} ry={15}/><Plate x={255} y={97} rx={27} ry={15}/>
    <path d="M31 95l16-14 16 14-16 8Z" fill={gold} {...line}/><path d="M243 93q7-12 17-6 8 4 5 10-10 13-22-4Z" fill={warm} {...line}/>
    <Plate x={148} y={98} rx={37} ry={22}/>
    <circle cx="136" cy="98" r="10" fill={gold} {...line}/><path d="M151 102q-3-8 7-13 10 3 5 11-6 7-12 2Z" fill={warm} {...line}/>
    <Type x={47} y={151} t="Lunch"/><Type x={148} y={151} t="A small bite" large/><Type x={255} y={151} t="Dinner"/>
  </>}
 </>
}
export default function Food28Context({kind}){
 const Scene=['meat','breast','leg'].includes(kind)?Meat:['prawn','shrimp','scallops','seafood platter'].includes(kind)?Seafood:kind==='dairy'?Dairy:['egg white','poached egg'].includes(kind)?Egg:Snack
 return <VocabSvgCanvas bg={table}><g data-food28-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
