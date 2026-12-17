import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#455a53',field='#e8e6d2',paper='#f4ecdb',sage='#9daf96',sea='#779597',wood='#c2a282',rust='#ad795e',floor='#d3dbc6'
const line={stroke:ink,strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round'}
export const lodging47Terms=Object.freeze(['dorm','guesthouse','hostel','double room','front desk','laundry service','no vacancies','reception','single room','twin beds','vacancies','all-inclusive','check-in','check-out','be delayed','delayed','direct flight','cruise'])
function Type({x=152,y,t,size=13,align='middle',weight=650}){
 return <text x={x} y={y} fill={ink} textAnchor={align} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight} stroke="none">{t}</text>
}
function Action({x,y,person=0,s=.84,left=false,job=true}){
 const hair=['#6e5644','#53443f','#796855'][person],skin=['#c69578','#a97b61','#d0a08b'][person],coat=[sea,sage,rust][person]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s} ${s})`} {...line}>
  <path d="M-23 35q4-23 15-27 12-6 23 5 8 7 10 22Z" fill={coat}/>
  <ellipse cy="-20" rx="15" ry="18" fill={skin}/><path d="M-13-12q-10-20 7-25 16-6 22 10-8 6-17-3-5 9-12 18Z" fill={hair}/>
  <path d="M8-19h1m-5 9q4 2 6-1" fill="none" strokeWidth="1.1"/>
  {job&&<path d="M12 18q7 11 30 8" fill="none" stroke={skin} strokeWidth="6.5"/>}
 </g>
}
function Bed({x,y,w=57,h=84}){
 return <g {...line}>
  <rect x={x} y={y} width={w} height={h} rx="5" fill={wood}/>
  <rect x={x+4} y={y+6} width={w-8} height={h-10} rx="5" fill={paper}/>
  <rect x={x+4} y={y+28} width={w-8} height={h-33} rx="5" fill={sea}/>
  {(w>68?[x+12,x+w-37]:[x+(w-29)/2]).map(a=><rect key={a} x={a} y={y+11} width="26" height="15" rx="4" fill={paper}/>)}
 </g>
}
function Room({kind}){
 const beds=kind==='single room'?[[125,52]]:kind==='double room'?[[104,94]]:[[78,53],[173,53]]
 return <g data-lodging47-beds={beds.length}>
  <path d="M54 28h196v106H54Z" fill={paper} {...line}/>
  <path d="M54 28h196m-196 0v106m196-106v106m-196 0h74m49 0h73" fill="none" {...line}/>
  {beds.map(([x,w])=><Bed key={x} x={x} y={38} w={w}/>)}
  <path d="M128 134v-24q24 0 24 24" fill="none" stroke={wood} strokeWidth="1.7"/>
  <Type y={169} size={14} t={kind==='single room'?'One guest':kind==='double room'?'One bed for two':'Two separate beds'}/>
 </g>
}
function Inn({which}){
 return <>
  {which==='dorm'?<><Bed x={58} y={43} w={49} h={82}/><Bed x={127} y={43} w={49} h={82}/><Bed x={196} y={43} w={49} h={82}/><Type y={167} t="A shared sleeping room"/></>:
   which==='hostel'?<><path d="M60 66l92-34 92 34v76H60Z" fill={wood} {...line}/><path d="M75 76h49v54H75Zm56 0h48v54h-48Zm54 0h43v66h-43Z" fill={paper} {...line}/>
   <path d="M83 93h31m-31 8h31m24-8h29m-29 8h29" stroke={sea} fill="none" strokeWidth="2"/><Type y={170} t="Low-cost place with shared rooms"/></>:
   <><path d="M72 75l80-45 80 45v70H72Z" fill={wood} {...line}/><path d="M84 84h46v33H84Zm85 0h46v33h-46Zm-33 25h26v36h-26Z" fill={paper} {...line}/>
   <Action x={58} y={123} s={.65} person={1}/><Action x={244} y={125} s={.65} person={2} left/><Type y={170} t="A small place taking overnight guests"/></>}
 </>
}
function Service({which}){
 const guest=which!=='front desk'
 return <g data-lodging47-service={which}>
  <Action x={143} y={107} s={.94} person={0}/>
  {guest&&<Action x={231} y={116} s={.85} person={2} left/>}
  <path d="M37 118h178v37H37Z" fill={wood} {...line}/><path d="M37 118h178m-168 12h158" fill="none" {...line}/>
  {which==='laundry service'?<g {...line}><rect x="52" y="73" width="61" height="44" rx="4" fill={sea}/><path d="M57 79l51 33m-50 0 50-33" stroke={paper} strokeWidth="1.5"/>
    <path d="M186 94h18v22h-18Z" fill={paper}/></g>:<g {...line}><path d="M53 103h42v15H53Zm0 6h42" fill={sage}/><path d="M169 114h24m-22 0q0-16 10-16t10 16" fill={wood}/></g>}
  <Type y={175} t={which==='front desk'?'The counter you go to':which==='reception'?'Where staff greet guests':'Staff collect clothes to wash'}/>
 </g>
}
function Spaces({full}){
 return <g data-lodging47-space={full?0:2}>
  <rect x="23" y="26" width="258" height="122" rx="9" fill={paper} {...line}/>
  {[0,1,2,3,4,5].map(i=>{
   const x=63+i%3*87,y=64+Math.floor(i/3)*45,v=!full&&i>3
   return <g key={i}><rect x={x-30} y={y-17} width="60" height="34" rx="5" fill={v?sage:wood} {...line}/>
    <Type x={x} y={y+4} size={10.6} t={v?'Free':'Taken'}/></g>
  })}
  <Type y={175} size={14} t={full?'0 rooms free':'2 rooms free'}/>
 </g>
}
function Timing({inward,delay}){
 return <g data-lodging47-timing={delay?'delay':inward?'arrive':'leave'}>
  <rect x="33" y="35" width="238" height="103" rx="9" fill={paper} {...line}/>
  <Type y={65} t={delay?'Departure moved later':inward?'Register on arrival':'Finish your stay'} size={15}/>
  {delay?<><Type x={79} y={109} size={20} t="10:00"/><path d="M125 103h54m-8-6 8 6-8 6" stroke={rust} strokeWidth="2.3" fill="none" strokeLinecap="round"/><Type x={226} y={109} size={20} t="11:15"/></>:
    <><path d="M113 92h77v25h-77Z" fill={sage} {...line}/><Type y={110} t={inward?'After 15:00':'Before 11:00'} size={14}/></>}
  <Type y={173} t={delay?'Later than planned':'One hotel’s example time'} size={12}/>
 </g>
}
function Trip({kind}){
 return <>
  {kind==='all-inclusive'?<>
   <Type y={47} t="An example package includes"/>
   {['Room','Meals','Activities'].map((a,i)=><g key={a}><rect x={23+i*90} y="70" width="78" height="54" rx="6" fill={i===1?sage:paper} {...line}/>
     <Type x={62+i*90} y={102} t={a} size={11.5}/></g>)}
   <Type y={171} t="Covered by the package price"/>
  </>:kind==='direct flight'?<g data-lodging47-direct="">
   <Type y={43} size={16} t="Same flight throughout"/><path d="M55 74h195" stroke={sea} strokeWidth="3" fill="none"/>
   <circle cx="55" cy="74" r="5" fill={sea}/><circle cx="153" cy="74" r="5" fill={wood}/><circle cx="250" cy="74" r="5" fill={sea}/>
   <Type y={96} t="May stop on the way" size={12}/>
   <path d="M55 135q102-31 195 0" stroke={ink} strokeWidth="2.4" fill="none"/>
   <circle cx="55" cy="135" r="5" fill={ink}/><circle cx="250" cy="135" r="5" fill={ink}/>
   <Type y={167} t="Compared with a trip with no stops" size={11}/>
  </g>:<>
   <path d="M24 119H280v37H24Z" fill={sea}/><path d="M59 118h159l-16 25H81Z" fill={paper} {...line}/>
   <path d="M83 118v-19h118v19m-106-19V87h97v12m-48-12v-19h22v19" fill={paper} {...line}/>
   <path d="M30 72q108-64 232 0" fill="none" stroke={tealAlt} strokeWidth="2.25" strokeDasharray="5 5"/>
   {[30,152,262].map((x,i)=><circle key={x} cx={x} cy={i===1?40:72} r="6" fill={rust}/>)}
   <Type y={177} t="A vacation trip by ship with port visits" size={11.8}/>
  </>}
 </>
}
const tealAlt='#78938a'
export function Lodging47Art({kind}){
 return <VocabSvgCanvas bg={field}><g data-lodging47-art={kind}>
  <rect y="150" width="304" height="42" fill={floor}/>
  {['dorm','guesthouse','hostel'].includes(kind)?<Inn which={kind}/>:['double room','single room','twin beds'].includes(kind)?<Room kind={kind}/>:
   ['front desk','laundry service','reception'].includes(kind)?<Service which={kind}/>:['no vacancies','vacancies'].includes(kind)?<Spaces full={kind==='no vacancies'}/>:
   ['check-in','check-out','be delayed','delayed'].includes(kind)?<Timing inward={kind==='check-in'} delay={kind==='be delayed'||kind==='delayed'}/>:<Trip kind={kind}/>}
 </g></VocabSvgCanvas>
}
