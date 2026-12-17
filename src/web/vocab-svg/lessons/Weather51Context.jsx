import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#405653',field='#e8e7d3',milk='#f3ead5',mist='#d0dcce',cloud='#a6b8ac',blue='#759497',deep='#647b7e',sage='#a0ad8f',gold='#d0b17d',warm='#ad775f',skin='#bb8c70'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const weathers=new Set(['weather','climate','forecast','heatwave'])
const hotSurface=['boiling','chilly','cool','freezing','mild','stifling','warm']
const scales=['boiling point','Celsius','degrees (temperature)','Fahrenheit','freezing point','minus','temperature']
const skyKinds=['cloudy','dry','fog','foggy','humid','humidity','overcast','smog','sunny']
const rains=['downpour','light shower','rain','rainy','blizzard','snowstorm']
export const weather51Terms=Object.freeze([...hotSurface,...scales,...weathers,...skyKinds,...rains,'lightning','thundery'])
export const thermoRows=Object.freeze({
 boiling:[40,'Very hot outside','open'],chilly:[8,'Cold enough to want a jacket','outdoor'],
 cool:[14,'A little cold, not freezing','outdoor'],freezing:[-5,'Very cold outside','outdoor'],
 mild:[18,'Neither hot nor cold for this season','outdoor'],
 stifling:[36,'Oppressively hot, still air','room'],warm:[24,'Comfortably above cool','outdoor'],
})
function Word({x=152,y,children,size=12,weight=650,c=ink}){
 return <text x={x} y={y} textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight={weight} fontSize={size} fill={c}>{children}</text>
}
function House({x,y,s=1,soft=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={soft ? .38 : 1} {...line}>
  <path d="M1 0v-35l31-24 36 25V0Z" fill={milk}/>
  <path d="M-7-31l39-35 43 35" fill="none" stroke={warm} strokeWidth="7.3"/>
  <path d="M14-25h13v13H14Zm25 0h14v13H39Zm-11 13h12V0H28Z" fill={gold}/>
 </g>
}
function Person({x,y,s=1,coat=warm,winter=false,hot=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-7-30-10-3m18-27 4 27m-24 0h9m8 0h10" stroke={deep} strokeWidth="5.6" fill="none"/>
  <path d="M-22-27q4-38 20-39 25-3 30 39Z" fill={coat}/>
  <ellipse cy="-78" rx="15" ry="17" fill={skin}/>
  <path d="M-12-74q-11-19 6-22 21-6 23 12-5 5-16 0-2 6-13 10Z" fill="#645348"/>
  {winter&&<path d="M-17-90q14-17 30-5l3 11-35 2Z" fill={blue}/>}
  {winter&&<path d="M-12-65h24l-2 10H-12Zm17 8 11 20" fill={sage} stroke={sage} strokeWidth="5"/>}
  <path d="M6-78h1m-2 7 4-1" fill="none" strokeWidth="1.2"/>
  <path d={hot?'M14-53q17-3 18-23':'M8-53q10 3 10 21'} fill="none" stroke={skin} strokeWidth="6.5"/>
 </g>
}
function Thermo({x=58,y=45,h=81,value=20,unit='°C',fill=warm,ticks=true}){
 const fraction=Math.max(.13,Math.min(.94,(value+8)/54)), top=y+h*(1-fraction)
 return <g {...line}>
  <rect x={x-6} y={y} width="12" height={h+5} rx="6" fill={milk}/>
  <circle cx={x} cy={y+h} r="12" fill={milk}/><path d={`M${x} ${top}v${y+h-top}`} stroke={fill} strokeWidth="5"/>
  <circle cx={x} cy={y+h} r="6" fill={fill} stroke="none"/>
  {ticks&&[0,1,2,3,4].map(i=><path key={i} d={`M${x+8} ${y+7+i*(h-15)/4}h5`} fill="none" strokeWidth="1.2"/>)}
  <Word x={x+42} y={y+17} size={18}>{value}{unit}</Word>
 </g>
}
function Outside({kind}){
 const [temp,label,setting]=thermoRows[kind],win=temp<9,very=temp>32
 return <>
  <rect x="22" y="27" width="260" height="120" rx="9" fill={setting==='room'?gold:mist} {...line}/>
  {setting==='room'?<>
   <path d="M123 47h139v66H123Z" fill={milk} {...line}/>
   <path d="M154 47v67m52-67v67m-83-33h139" fill="none" {...line}/>
   <path d="M155 127h95" stroke={warm} strokeWidth="3" strokeLinecap="round"/>
  </>:<>
   <circle cx={230} cy={55} r={very?19:11} fill={gold}/>
   <path d="M23 126q69-19 130-7 66-21 129-1v28H23Z" fill={win?'#ced9ca':sage}/>
   <path d="M161 127v-38m-10 22h22m-19-15h15" fill="none" stroke={win?deep:sage} strokeWidth="3"/>
  </>}
  <Thermo x={66} y={54} h={68} value={temp} fill={win?deep:very?warm:blue}/>
  <Person x={192} y={140} s={.87} winter={win} hot={very} coat={win?deep:temp<20?blue:warm}/>
  <TextCaption>{label}</TextCaption>
 </>
}
function TextCaption({children}){return <Word y={175}>{children}</Word>}
function Metrics({kind}){
 const point=kind==='boiling point'||kind==='freezing point',boil=kind==='boiling point'
 const temp=boil?100:0,f=boil?212:32
 return point?<>
  <rect x="20" y="32" width="264" height="111" rx="9" fill={milk} {...line}/>
  <Word x={83} y={69} size={23}>{temp}°C</Word><Word x={83} y={104} size={23}>{f}°F</Word>
  <path d="M145 47v81" stroke={sage} strokeWidth="1.8" />
  <path d="M169 74h90l-7 52h-76Z" fill={mist} {...line}/>
  <path d="M173 94h82l-4 30h-74Z" fill={blue}/>
  {boil?<>
   {[185,208,232,244].map((v,i)=><circle key={v} cx={v} cy={103+(i%2)*12} r={i%2?4:3} fill={milk}/>)}
   <path d="M191 69q-4-8 1-17m19 17q-4-8 2-19m18 19q-3-10 2-19" stroke={blue} fill="none" strokeWidth="2.2" strokeLinecap="round"/>
  </>:<><path d="M177 96h76v7h-74Z" fill={milk}/><path d="M202 107h20v15h-20Z" fill={mist} {...line}/></>}
  <TextCaption>{boil?'Pure water boils at normal air pressure':'Pure water freezes at normal air pressure'}</TextCaption>
 </>:<>
  <rect x="25" y="30" width="254" height="111" rx="9" fill={milk} {...line}/>
  {['Celsius','Fahrenheit'].includes(kind)?<>
   <Word y={57} size={15}>The same water at two points</Word>
   <path d="M112 64v63m80-63v63m-145-28h209" fill="none" stroke={mist} strokeWidth="1.5"/>
   <Word x={75} y={86} size={10.8}>Freezes</Word><Word x={75} y={117} size={10.8}>Boils</Word>
   <Word x={152} y={86} size={18} c={kind==='Celsius'?warm:ink}>0°C</Word><Word x={152} y={117} size={18} c={kind==='Celsius'?warm:ink}>100°C</Word>
   <Word x={228} y={86} size={18} c={kind==='Fahrenheit'?warm:ink}>32°F</Word><Word x={228} y={117} size={18} c={kind==='Fahrenheit'?warm:ink}>212°F</Word>
  </>:kind==='minus'?<>
   <path d="M47 86h207" stroke={sage} strokeWidth="4" strokeLinecap="round"/>
   {[-10,-5,0,5,10].map((v,i)=><g key={v}><circle cx={52+50*i} cy={86} r={i===1?8:5} fill={i===1?warm:ink}/>
     <Word x={52+50*i} y={113} size={12}>{String(v).replace('-','−')}</Word></g>)}
   <Word y={61} size={16}>−5°C</Word>
  </>:<>
    <Thermo x={88} y={51} h={70} value={19} fill={blue}/>
    <path d="M135 66h49m-8-5 8 5-8 5" stroke={warm} strokeWidth="1.8" fill="none"/>
    <Word x={208} y={71} size={13}>{kind==='temperature'?'Reading':'Unit'}</Word>
    <Word x={211} y={106} size={17}>{kind==='temperature'?'How hot?':'Measured in °'}</Word>
  </>}
  <TextCaption>{kind==='minus'?'Below zero, not subtraction here':kind==='Celsius'||kind==='Fahrenheit'?'At normal air pressure; pure water':kind==='temperature'?'A measure of how hot or cold it is':'Units used to report a temperature'}</TextCaption>
 </>
}
function Cloud({x,y,s=1,f=cloud}){
 return <path transform={`translate(${x} ${y}) scale(${s})`} d="M-33 13q-7-12 11-17 0-13 15-16 13-2 20 7 15-4 17 7 11 2 9 19Z" fill={f} {...line}/>
}
function Time({kind}){
 const now=kind==='weather',years=kind==='climate'
 if(kind==='heatwave')return <>
  <rect x="20" y="33" width="264" height="108" rx="8" fill={milk} {...line}/>
  <path d="M40 89h225" stroke={blue} strokeWidth="2" strokeDasharray="4 4"/>
  <Word x={248} y={111} size={9}>Usual high</Word>
  <path d="M53 77 93 67 131 68 172 51 209 61" fill="none" stroke={warm} strokeWidth="3"/>
  {[53,93,131,172,209].map((x,i)=><g key={x}><circle cx={x} cy={[77,67,68,51,61][i]} r="5" fill={warm}/><Word x={x} y={128} size={10}>Day {i+1}</Word></g>)}
  <TextCaption>Much hotter than usual for several days</TextCaption>
 </>
 return <>
  <rect x="19" y="27" width="266" height="120" rx="8" fill={milk} {...line}/>
  <Word y={52} size={14}>{now?'Conditions right now':years?'Typical July across many years':'What may happen next'}</Word>
  {now?<><Cloud x={112} y={95} s={.75}/><path d="M99 107l-6 10m19-10-6 10m21-10-6 10" stroke={blue} strokeWidth="2.1"/>
   <Word x={198} y={96} size={19}>18°C</Word><Word x={198} y={118} size={12}>Rain at noon</Word></>:
   (years?['2005','2015','2025']:['Tomorrow','Day 2','Day 3']).map((v,i)=><g key={v}>
    <rect x={35+i*80} y="70" width="68" height="59" rx="6" fill={mist}/><Word x={69+i*80} y={86} size={10.5}>{v}</Word>
    {years||i===2?<circle cx={69+i*80} cy="103" r="8" fill={gold}/>:<Cloud x={69+i*80} y={102} s={.38}/>}
    <Word x={69+i*80} y={123} size={10}>{(years?['Usually warm','Usually warm','Usually warm']:['Some cloud','Likely rain','Likely sun'])[i]}</Word>
   </g>)}
  <TextCaption>{now?'The conditions at a place and time':years?'The long-term pattern, not today’s snapshot':'A prediction, not something observed yet'}</TextCaption>
 </>
}
function Air({kind}){
 const low=['fog','foggy','smog'].includes(kind),full=kind==='overcast',sunny=kind==='sunny',cloudy=kind==='cloudy'
 const humid=['humid','humidity','dry'].includes(kind),city=kind==='smog',amount=kind==='dry'?25:82
 if(kind==='humid')return <>
  <rect x="22" y="29" width="260" height="117" rx="8" fill={mist} {...line}/>
  <path d="M23 130q118-25 258-12v27H23Z" fill={sage}/>
  <Person x={89} y={140} s={.9} coat={blue} hot/>
  <path d="M78 63q-8 9-2 13m24-15q5 7 1 13" stroke={blue} strokeWidth="2" fill="none" strokeLinecap="round"/>
  <Word x={195} y={71} size={14}>Air feels damp</Word>
  <Word x={195} y={104} size={19}>82%</Word>
  <Word x={195} y={123} size={9.8}>Relative humidity · example</Word>
  <TextCaption>Damp air, not rain</TextCaption>
 </>
 if(humid)return <>
  <rect x="23" y="35" width="258" height="108" rx="8" fill={kind==='dry'?milk:mist} {...line}/>
  <Word y={60} size={13}>{kind==='dry'?'Little water vapor in the air':'A lot of moisture in the air'}</Word>
  <path d="M51 97h199" stroke={cloud} strokeWidth="9" strokeLinecap="round"/><path d={`M51 97h${199*amount/100}`} stroke={blue} strokeWidth="8" strokeLinecap="round"/>
  <Word y={86} size={15}>{amount}%</Word><Word x={52} y={123} size={9}>Lower</Word><Word x={250} y={123} size={9}>Higher</Word>
  <TextCaption>{kind==='humidity'?'A measure of moisture in the air':kind==='humid'?'Air that feels damp':'An example, not a universal cutoff'}</TextCaption>
 </>
 const label={cloudy:'Some sky still visible',sunny:'Direct sun with mostly clear skies',overcast:'Cloud covers nearly all the sky',
  fog:'A low cloud of droplets',foggy:'Hard to see far through the low cloud',smog:'Haze caused by air pollution'}[kind]
 return <>
  <rect y="15" width="304" height="134" fill={full?cloud:city?'#c8bda4':mist}/>
  <path d="M0 128q73-30 155-13 89-31 149-5v39H0Z" fill={sage}/>
  {(cloudy||full)&&<><Cloud x={63} y={53} s={1.22}/><Cloud x={154} y={41} s={1.36}/><Cloud x={249} y={59} s={1.02}/></>}
  {full&&<path d="M0 19h304v50q-76-3-147 4-71-17-157 0Z" fill={deep}/>}
  {sunny&&<circle cx="211" cy="53" r="23" fill={gold}/>}
  {city?<><path d="M30 137V79h32v58m10 0V62h36v75m12 0V83h37v54m26 0V73h33v64m25 0V61h34v76" fill={deep} opacity=".52"/><path d="M26 84h256m-271 18h286m-254 18h225" stroke="#bea786" strokeWidth="6" opacity=".74"/></>:
   <><House x={184} y={133} s={.85} soft={low}/><House x={57} y={141} s={.57} soft={low}/></>}
  {low&&!city&&[91,109,119,132].map((y,i)=><path key={y} d={`M${19+i*9} ${y}h${257-i*18}`} stroke={milk} strokeWidth={i%2?7:5} opacity={kind==='foggy'?.88:.63} strokeLinecap="round"/>)}
  {kind==='fog'&&<><path d="M155 62v36m-5-6 5 6 5-6" stroke={warm} strokeWidth="2.2" fill="none"/><Word y={50} size={10.3}>Droplets close to the ground</Word></>}
  {kind==='foggy'&&<><path d="M0 139q79-19 158-24" fill="none" stroke={milk} strokeWidth="12" opacity=".55"/><path d="M39 145q60-36 112-38" fill="none" stroke={deep} strokeWidth="2.2" strokeDasharray="7 5"/><path d="M34 143v-35m-7 0h14" stroke={warm} strokeWidth="3.5"/></>}
  <TextCaption>{label??'Moisture in the air'}</TextCaption>
 </>
}
function Wet({kind}){
 const snow=kind==='snowstorm'||kind==='blizzard',hard=kind==='downpour'||kind==='blizzard',light=kind==='light shower'
 return <>
  <rect y="15" width="304" height="134" fill={hard?deep:mist}/>
  <path d="M0 117q91-29 157 3 87-20 147-9v38H0Z" fill={snow?milk:sage}/>
  <House x={189} y={138} s={.86} soft={hard}/>
  <Cloud x={68} y={49} s={1.55} f={hard?deep:cloud}/><Cloud x={172} y={44} s={hard?1.36:.85} f={hard?deep:cloud}/>
  {Array.from({length:hard?29:light?7:snow?14:15},(_,i)=>{
   const x=23+(43*i)%260,y=65+(11*i)%62
   return snow?<g key={i}><circle cx={x} cy={y} r={hard?2.2:2.9} fill={milk}/>
    {hard&&<path d={`M${x-11} ${y-2}h13`} stroke={milk} strokeWidth="1.3" opacity=".74"/>}</g>:
    <path key={i} d={`M${x} ${y}l${hard?-10:-4} ${hard?23:light?8:14}`} stroke={hard?milk:blue} strokeWidth={hard?2.5:1.9} strokeLinecap="round"/>
  })}
  {kind==='rainy'&&<Person x={71} y={142} s={.65} coat={gold}/>}
  <TextCaption>{{'downpour':'Very heavy rain','light shower':'A brief spell of light rain','rain':'Water drops falling from the sky','rainy':'Weather with rain','blizzard':'Blowing snow and very poor visibility','snowstorm':'A storm with substantial snowfall'}[kind]}</TextCaption>
 </>
}
function StormCue({kind}){
 return <>
  <rect y="16" width="304" height="134" fill={deep}/>
  <path d="M0 123q65-27 143-12 98-32 161-2v41H0Z" fill={sage}/>
  <Cloud x={102} y={61} s={1.55} f={deep}/><Cloud x={197} y={46} s={1.35} f={deep}/>
  <path d="M148 54l-30 36h20l-11 26 33-38h-16l16-24Z" fill={gold} stroke={milk} strokeWidth="1.4"/>
  {kind==='thundery'&&[20,32,44].map(r=><path key={r} d={`M${144+r} ${80-r*.62}q${r*.58} ${r*.64} 0 ${r*1.24}`} fill="none" stroke={milk} strokeWidth="2.1" strokeLinecap="round"/>)}
  <TextCaption>{kind==='lightning'?'The visible flash, not the later sound':'Weather with the sound of a storm'}</TextCaption>
 </>
}
export function Weather51Art({kind}){
 return <VocabSvgCanvas bg={field}><g data-weather51-art={kind}>
  <rect y="151" width="304" height="41" fill="#d1d9c1"/>
  {hotSurface.includes(kind)?<Outside kind={kind}/>:scales.includes(kind)?<Metrics kind={kind}/>:weathers.has(kind)?<Time kind={kind}/>:
   skyKinds.includes(kind)?<Air kind={kind}/>:rains.includes(kind)?<Wet kind={kind}/>:<StormCue kind={kind}/>}
 </g></VocabSvgCanvas>
}
