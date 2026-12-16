import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#48554d',wash='#eee2c9',mat='#d5c0a1',cream='#f8ead0',blue='#88aaa5',sage='#819982',warm='#b77b65',line={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
export const table32IllustratedTerms=Object.freeze(['juice','lemonade','milkshake','orangeade','smoothie','soda','dine','taste','carbonated','chilled','gone off','iced','non-carbonated','off (food)','sparkling','still (drink)','strong','order'])
function Type({x=152,y=177,t,fontSize=12}){return <text x={x} y={y} fill={ink} fontFamily="system-ui,sans-serif" fontSize={fontSize} fontWeight="640" textAnchor="middle">{t}</text>}
function Mat(){
 return <><rect width="304" height="192" fill={wash}/><path d="M0 151h304v41H0Z" fill={mat}/><path d="M0 151h304m-304 23h304" fill="none" stroke="#c6ad8b" strokeWidth="1.4"/></>
}
function Glass({x=151,y=65,s=1,fill=blue,bubbles=false,ice=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line} data-table32-glass="">
   <path d="M-34 0h68l-8 75h-52Z" fill="#e7e9ce"/>
   <path d="M-31 24h62l-6 48h-50Z" fill={fill} stroke="none"/>
   <ellipse cy="24" rx="30" ry="4.5" fill={fill} stroke="#bfc9af" strokeWidth="1.3"/>
   {ice&&[[0,31],[13,37],[-16,30]].map(([x,y],i)=><rect key={i} data-ice="" x={x-5.5} y={y-5.5} width="11" height="11" rx="1.2" transform={`rotate(${i*12-19} ${x} ${y})`} fill="#e7eee2" stroke="#91aca3" strokeWidth="1.2"/>)}
   {bubbles&&[[-17,30],[-4,36],[13,32],[10,46],[-11,49],[-2,61],[16,53],[-19,62]].map(([x,y],i)=><circle key={i} data-bubble="" cx={x} cy={y} r={i%2?2:2.7} fill="#e1ead7" stroke="#719a8d" strokeWidth=".95"/>)}
   <path d="M-25 10l6 56m42-56-5 55" stroke="#f1ecd2" strokeWidth="2.15" fill="none"/>
   <path d="M-35 0h70" fill="none" strokeWidth="2.35"/>
 </g>
}
function Fruit({x=215,y=121,kind='lemon',s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  {kind==='lemon'||kind==='orange'?<>
   <path d="M-26 0q5-25 47-23 2 19-10 27-14 9-37-4Z" fill={kind==='lemon'?'#d8b264':'#cf9661'}/>
   <path d="M-20-2q6-20 38-19-5 24-38 19Zm4-3 28-10m-18 11 7-15m-5 18 18-10" fill="none" stroke="#f1d2a0" strokeWidth="1.55"/>
  </>:<>
   <path d="M-18-10q8-16 21-8 9-8 18 3 8 10-7 24-11 11-20 7-16-10-12-26Z" fill={warm}/>
   <path d="M1-16q3-8 13-9-3 9-13 9Z" fill={sage}/>
  </>}
 </g>
}
function Drink({kind}){
 const milk=kind==='milkshake',smooth=kind==='smoothie',soda=kind==='soda',juice=kind==='juice',orange=kind==='orangeade',blend=milk||smooth
 const col=milk?'#caa49a':smooth?'#a76f79':soda?'#b18a67':juice||orange?'#cb9962':'#d7b875'
 return <>
  <Mat/>
  {soda?<>
   <Glass x={95} y={62} fill={blue} bubbles/><Glass x={209} y={62} fill={col} bubbles/>
   <Type x={95} t="Soda water"/><Type x={210} t="U.S. soft-drink sense"/>
  </>:<>
   <Glass x={125} y={57} s={1.15} fill={col} bubbles={orange} ice={!blend&&!juice}/>
   {milk?<g transform="translate(213 91)" {...line}>
    <path d="M-15-21h30l11 56h-52Z" fill="#b3c4b0"/><path d="M-19 1h38l4 32h-46Z" fill={cream} stroke="none"/><path d="M-17-20h34" strokeWidth="2.7"/>
   </g>:<Fruit kind={juice||smooth?'berry':orange?'orange':'lemon'} x={218} y={130} s={1.18}/>}
   {smooth&&<Fruit kind="orange" x={198} y={105} s={.70}/>}
   <Type t={milk?'Blended milk example':smooth?'Blended fruit example':juice?'Liquid from produce':orange?'A sweet orange drink':'A sweet lemon drink'}/>
  </>}
 </>
}
function WaterState({kind}){
 const bubbles=kind==='carbonated'||kind==='sparkling',ice=kind==='iced',chill=kind==='chilled'
 return <>
  <Mat/>
  <Glass x={149} y={53} s={1.21} bubbles={bubbles} ice={ice} fill={ice||chill?'#9bb2a8':blue}/>
  {chill&&<g {...line} transform="translate(233 98)">
   <path d="M-4 15v-35q0-6 5-6t5 6v35q8 7 2 13-9 6-14-2-2-5 2-11Z" fill="#dbe6d0"/>
   <path d="M1 6v15" fill="none" stroke="#62948b" strokeWidth="2.8"/><circle cx="1" cy="23" r="3.7" fill="#62948b" stroke="none"/>
  </g>}
  <Type t={ice?'Served over ice.':chill?'Served cold, no ice here.':bubbles?(kind==='sparkling'?'A fizzy-water example.':'Gas makes the bubbles.'):(kind==='still (drink)'?'A plain-water example.':'No carbonation in this example.')}/>
 </>
}
function Carton({x,y,old=false,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line} data-table32-carton={old?'spoiled':'earlier'}>
   <path d="M-28-23 11-28 28-11 29 43h-57Z" fill="#ddd4b5"/>
   <path d="M-28-23l15 15h41m-41 0v48" fill="none" stroke="#9c9175"/>
   <path d="M-8 4h30v17H-8Z" fill={blue} stroke="none"/>
   <path d="M-8 10h24m-24 5h20" stroke="#d9e2c7" strokeWidth="1.2"/>
   {old&&<><path d="M26 40q30-8 44 1 2 10-17 11-19 0-27-4Z" fill="#b5ae80"/>
    <path d="M42 29q-8-6-2-13 5-7 0-14m11 28q-9-8-2-16" fill="none" stroke="#9c9a74" strokeWidth="1.8"/></>}
  </g>
}
function Spoilage({kind}){
 return <>
  <Mat/>
  {kind==='gone off'?<>
    <Carton x={82} y={105} s={.89}/><Carton x={215} y={105} old s={.89}/>
    <path d="M136 104h26m-8-6 8 6-8 6" fill="none" stroke="#768b77" strokeWidth="2.5" strokeLinecap="round"/>
    <Type x={82} t="Earlier"/><Type x={215} t="Later: spoiled"/>
  </>:<><Carton x={139} y={98} old s={1.23}/><Type t="This food has spoiled."/></>}
 </>
}
function Person({x,y,c=blue,k=0,s=1,gesture='rest'}){
 const skin=k?'#bc876e':'#c69678'
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
   <path d="M-29 40q4-22 11-28 18-10 33-2 11 13 15 30Z" fill={c}/>
   <path d="M-8-9h16v20H-8Z" fill={skin}/>
   <ellipse cx="0" cy="-22" rx="19" ry="24" fill={skin}/>
   <path d="M-19-20q-9-23 11-28 20-4 28 16-8 1-17-9-6 13-22 21Z" fill="#5b504d"/>
   <path d="M10-21h2m-5 11q5 3 8-2" fill="none" strokeWidth="1.3"/>
   {gesture==='spoon'?<path d="M16 18q14 5 24-6l18-22" fill="none" stroke={skin} strokeWidth="6.25"/>:
    gesture==='point'?<path d="M12 18q21 11 38-1" fill="none" stroke={skin} strokeWidth="6.25"/>:null}
 </g>
}
function Eating({kind}){
 const ordering=kind==='order',taste=kind==='taste'
 return <>
  <Mat/>
  <Person x={86} y={114} c={sage} gesture={taste?'spoon':'point'}/>
  {taste?<>
   <path d="M141 104l-27-3" fill="none" stroke={ink} strokeWidth="2.45" strokeLinecap="round"/><ellipse cx="111" cy="101" rx="5" ry="2.8" fill={warm} {...line}/>
   <path d="M166 125q18-9 68-4-3 29-38 33-28-2-30-29Z" fill={blue} {...line}/><ellipse cx="200" cy="125" rx="34" ry="6" fill={cream} {...line}/>
   <Type t="One small sample."/>
  </>:<>
   <g transform="translate(456 0) scale(-1 1)"><Person x={225} y={115} c={blue} k={1}/></g>
   <rect x="51" y="139" width="202" height="11" rx="3" fill="#aa8e70" {...line}/>
   <ellipse cx="111" cy="138" rx="27" ry="6.3" fill={cream} {...line}/><ellipse cx="200" cy="138" rx="27" ry="6.3" fill={cream} {...line}/>
   {ordering?<>
    <path d="M96 32h130v29H134l-13 11-2-11H96Z" fill={cream} {...line}/><Type y={51} t="The soup, please."/>
    <path d="M200 96l22-3 3 31-23 2Z" fill={cream} {...line}/><path d="M205 103l11-1m-11 8 11-1" stroke="#a99a78" strokeWidth="1.7"/>
   </>:<>
    <ellipse cx="112" cy="134" rx="15" ry="4.2" fill={warm}/><ellipse cx="202" cy="134" rx="16" ry="4.2" fill={sage}/>
    <Type t="Sit down and have a meal."/>
   </>}
  </>}
 </>
}
function Coffee(){
 return <>
  <Mat/>
  {[{x:89,drink:'#b68d71',t:'Mild'},{x:214,drink:'#796255',t:'More intense flavor'}].map(({x,drink,t})=><g key={x} {...line}>
    <path d={`M${x-35} 86h70q-3 41-34 52-33-8-36-52Z`} fill={cream}/>
    <ellipse cx={x} cy="86" rx="35" ry="9.5" fill={drink}/>
    <path d={`M${x+35} 93q21-3 18 10-3 11-22 12`} fill="none" strokeWidth="2.5"/>
    <Type x={x} t={t}/>
  </g>)}
 </>
}
export default function Table32Context({kind}){
 const Scene=['juice','lemonade','milkshake','orangeade','smoothie','soda'].includes(kind)?Drink:['carbonated','chilled','iced','non-carbonated','sparkling','still (drink)'].includes(kind)?WaterState:
 ['gone off','off (food)'].includes(kind)?Spoilage:['dine','taste','order'].includes(kind)?Eating:Coffee
 return <VocabSvgCanvas bg={wash}><g data-table32-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
