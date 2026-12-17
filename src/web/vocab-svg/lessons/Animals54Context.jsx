import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#435850',field='#e4e6d0',muted='#d1dac2',green='#a0af91',blue='#79958d',cream='#f0e8d2',clay='#ac785e',sand='#c29e7e',gold='#d5b888',skin='#bd8c72'
const line={stroke:ink,strokeWidth:1.68,strokeLinecap:'round',strokeLinejoin:'round'}
const mammals=['cat','kitten','dog','puppy','ferret','gerbil','guinea pig','hamster','mouse (animal)','bull','cow']
const equipment=['aquarium','fish tank','collar (pet)','doghouse','kennel','leash / lead (for a pet) (often UK)']
const bodyparts=['claw(s)','ears','fur','legs','paws','tail (animal)']
const care=['adopt','shelter']
export const animals54Terms=Object.freeze([...mammals,...equipment,...bodyparts,...care])
function Word({x=152,y,children,size=11.9,weight=650}){
 return <text x={x} y={y} fill={ink} textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{children}</text>
}
function Caption({children}){return <Word y={174}>{children}</Word>}
function Floor({y=142}){
 return <><rect y={y} width="304" height={150-y} fill={green}/><path d={`M0 ${y}h304`} stroke={blue} strokeWidth="1.6"/></>
}
function Cat({x,y,s=1,young=false,tone=clay}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-18-3q-23-9-30-34-5-15 0-20 5-6 7 6 2 19 27 31" fill="none" stroke={tone} strokeWidth="7"/>
  <path d="M-35 4q-17-29 12-46 27-5 48 10 11 14 0 35Z" fill={tone}/>
  <path d="M-17-3q-2-20 9-30 11-10 19 8L18 0Z" fill={cream} stroke="none"/>
  <path d="M-27-12q-10 9-9 17h20m17-23q15 13 10 22h21" fill="none"/>
  <g transform={young?'translate(6 -43) scale(1.13)':'translate(9 -46)'}>
   <path d="M-21-7l-5-28 19 16q11-4 19 0l17-15-4 24q7 15-6 22-16 9-34 0-10-4-6-19Z" fill={tone}/>
   <path d="M-21-23l2 12 9-9m28 0 8-5-3 12" fill={sand} stroke="none"/>
   <path d="M-19 0 1 1 21-2q3 10-17 13-21 0-23-11Z" fill={cream} stroke="none"/>
   <path d="M1-1 6-1l-2 4Zm-25-1-13-3m14 7-13 5M26-3l13-3M25 2l14 3" strokeWidth="1.24" fill="none"/>
   <ellipse cx="-9" cy="-5" rx={young?3.2:2.3} ry="2.4" fill={ink}/><ellipse cx="14" cy="-6" rx={young?3.2:2.2} ry="2.3" fill={ink}/>
  </g>
 </g>
}
function Dog({x,y,s=1,young=false,collar=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-36-18q-24-11-29-30" fill="none" stroke={clay} strokeWidth="7" />
  <path d="M-28-8l-5 17h14l6-15m30-2 5 16h17l-5-17" fill={sand}/>
  <path d="M-42-19q0-28 39-30 28-5 56 5 14 13 0 26-29 15-78 12Z" fill={sand}/>
  <path d="M-28-6q-9-9 3-16 13-5 14 5l-3 21H-33Zm65-2q-6-11 4-18 11-1 13 8l-1 22H37Z" fill={clay}/>
  <path d="M19-41q16-15 24-31l17 22 9 33-15 5-18-18Z" fill={sand}/>
  {collar&&<path d="M40-45l21 9-3 6-22-8Z" fill={blue}/>}
  <g transform={young?'translate(56 -67) scale(1.13)':'translate(53 -69)'}>
   <path d="M-15-17q15-20 35-1l7 10 17 3 6 5-6 9-24 1-11 12q-25-4-25-23Z" fill={sand}/>
   <path d="M-15-16q-13-3-11 12 0 11 6 17 10 3 16-5 6-15-11-24Z" fill={clay}/>
   <circle cx="20" cy="-6" r={young?2.9:2.4} fill={ink}/><path d="M43-3h8v6h-8Zm-13 9 10-1" fill={ink}/>
  </g>
 </g>
}
function SmallMammal({kind}){
 const ferret=kind==='ferret',gerbil=kind==='gerbil',pig=kind==='guinea pig',hamster=kind==='hamster'
 const body=ferret?'M53 118q0-20 38-30 18-11 55-3 32 10 53-2 19-15 42-3 19 16-4 33-47 12-86 6-52 28-98-1Z':pig?
  'M68 125q-6-30 27-45 42-21 87-6 40 14 48 41-5 21-59 23H97Z':
  hamster?'M92 130q-15-35 9-55 20-23 52-16 47 3 60 40 13 37-23 39h-73Z':
  gerbil?'M100 130q-13-38 10-57 19-21 41-12 37 14 51 61 0 15-49 16Z':
  'M80 129q4-31 36-45 42-20 68 4l23 21 27 10-9 11-84 7Z'
 return <>
  <Floor/>
  {!pig&&!hamster&&<path d={ferret?'M83 117q-23 30-59 12m1 0 14 8':gerbil?'M132 135q-58 1-76-19-11-14 8-22':'M99 126q-55 6-57-17-2-13 12-10'} fill="none" stroke={clay} strokeWidth={ferret?9:gerbil?5.3:3.5} strokeLinecap="round"/>}
  <path d={body} fill={pig?sand:hamster?gold:green} {...line}/>
  {gerbil&&<><path d="M91 129q-15 8-33 5m6-39q-6-6-9 0 5 7 9 0" stroke={clay} strokeWidth="3.2" fill="none" strokeLinecap="round"/><path d="M156 113q20-2 24 6m-29 15h30" stroke={clay} strokeWidth="3.6" fill="none" strokeLinecap="round"/></>}

  {ferret?<><path d="M199 90q14-9 25-9l19 6-7 14-40 2Z" fill={cream}/><circle cx="228" cy="90" r="3" fill={ink}/><path d="M85 115v19m34-17v14m79-20 2 16m24-18v13" stroke={ink} strokeWidth="4.8" fill="none" strokeLinecap="round"/></>:
   pig?<><path d="M83 92q42-29 73-20-24 17-21 66h-29q-40 0-23-46Zm77-19q43 5 60 35-1 15-34 15l-15-11Z" fill={clay}/>
    <circle cx="204" cy="103" r="3" fill={ink}/><circle cx="185" cy="87" r="8" fill={sand} {...line}/><path d="M111 131v7m70-9v7" stroke={ink} strokeWidth="5" fill="none"/></>:
    <><circle cx={hamster?134:166} cy={hamster?75:90} r={hamster?12:14} fill={clay} {...line}/>
    {hamster&&<circle cx="187" cy="79" r="10" fill={clay} {...line}/>}
    <path d={hamster?'M109 106q34-16 71-13 37 5 30 32-8 15-42 8h-47q-24-5-12-27Z':'M156 103q23-6 53 7l-1 15-34 2Z'} fill={cream}/>
    <circle cx={hamster?177:194} cy={hamster?98:107} r="3.3" fill={ink}/><path d={hamster?'M182 123h7m-41 8-2 9m37-9 4 9':'M218 119h14m-14 4 13 5m-28 1v9m-69-2v5'} fill="none" stroke={ink} strokeWidth="1.9"/></>}
  <Caption>{{ferret:'A long-bodied pet, often with a face mask',gerbil:'A small rodent with a long furred tail','guinea pig':'Rounded body without a visible long tail',hamster:'Rounded cheeks and a short tail','mouse (animal)':'A small body with a thin tail and pointed nose'}[kind]}</Caption>
 </>
}
function Cattle({bull}){
 return <>
  <Floor/><path d="M57 132Q49 91 74 73q31-12 52-2l77 3 24 20q7 17-4 28l-16 11Z" fill={sand} {...line}/>
  <path d="M73 110v27m19-19v20m98-24v25m22-23v20" stroke={clay} strokeWidth="9" strokeLinecap="round"/>
  <path d="M64 82q-25 15-28 39m2-5-6 7" fill="none" stroke={clay} strokeWidth="4.5" strokeLinecap="round"/>
  <path d="M155 79q10-17 46-17 30 4 36 30l-13 21-45-3Z" fill={bull?clay:cream} {...line}/>
  <path d="M179 65q-18-12-12-29 4 11 19 20m28 10q18-12 14-28-7 12-20 19" fill={gold} {...line}/>
  <path d="M195 92q33-11 42 3l-5 15h-39Z" fill={sand} {...line}/>
  <circle cx="218" cy="83" r="2.7" fill={ink}/>
  {!bull&&<path d="M155 127q10-10 21 0l-2 15h-6v-7l-4 7h-6l4-10Z" fill={clay} {...line}/>}
  <Caption>{bull?'An adult male of domestic cattle':'An adult female of domestic cattle'}</Caption>
 </>
}
function Tanks({home}){
 return <>
  <path d={home?'M63 43h178v97H63Z':'M26 126V83q0-43 49-47h148q54 6 54 47v43Z'} fill="#6b8780" {...line}/>
  <path d={home?'M69 55h166v74H69Z':'M34 120V85q0-34 41-39h146q47 4 47 37v37Z'} fill="#a5c4b4" {...line}/>
  <path d={home?'M69 66h165m-165 57h165':'M45 62h208m-217 48h228'} fill="none" stroke={cream} strokeWidth="1.3"/>
  {[95,153,204].map((x,i)=><g key={x} transform={`translate(${x} ${74+i%2*21})`} {...line}>
   <path d="M-14 0-25-7v14Zm0 0q12-12 27-2 7 3 12 3-22 13-39-1Z" fill={i%2?sand:clay}/>
   <circle cx="13" cy="1" r="1.3" fill={ink}/>
  </g>)}
  {!home&&<><path d="M96 146v-18m-5 8h10m-5 0v10m108 0v-18m-5 8h10" stroke={ink} strokeWidth="3.4" fill="none"/><circle cx="96" cy="127" r="3.3" fill={ink}/><circle cx="204" cy="127" r="3.3" fill={ink}/></>}
  <Caption>{home?'A container for keeping fish':'A tank or a place displaying aquatic life'}</Caption>
 </>
}
function DogGear({lead}){
 return <>
  <Floor/><Dog x={129} y={133} s={1.22} collar/>
  {lead?<><path d="M177 84q39-20 64-18 21 5 32-22 5-8-5-12-16 0-19 17 1 8 11 4" fill="none" stroke={clay} strokeWidth="5.1" strokeLinecap="round"/>
  <circle cx="179" cy="84" r="4" fill={gold} {...line}/><path d="M248 39q16-10 28 9" stroke={skin} strokeWidth="9" strokeLinecap="round" fill="none"/></>:
  <><path d="M178 91 239 55" stroke={clay} strokeDasharray="4 3" strokeWidth="2" fill="none"/>
   <circle cx="242" cy="48" r="28" fill={cream} {...line}/><ellipse cx="241" cy="48" rx="20" ry="10" fill="none" stroke={blue} strokeWidth="5"/>
   <rect x="240" y="51" width="7" height="8" rx="1" fill={gold} {...line}/></>}
  <Caption>{lead?'Connects your hand to the dog’s collar':'The band fastened around a pet’s neck'}</Caption>
 </>
}
function Housing({kennel}){
 return <>
  <Floor/>
  {kennel?<>
   <path d="M29 135V66l122-29 124 28v70Z" fill={sand} {...line}/>
   <path d="M28 66 152 33 278 66" fill="none" stroke={clay} strokeWidth="7"/>
   {[45,125,205].map((x,i)=><g key={x}>
    <path d={`M${x} 78h53v57h-53Z`} fill={cream} {...line}/><Dog x={x+25} y={128} s={.28} young={i%2===0}/>
    <path d={`M${x+8} 79v55m13-55v55m14-55v55m13-55v55`} stroke={blue} strokeWidth="1.5"/>
   </g>)}
  </>:<>
   <path d="M37 135V73l84-43 81 44v61Z" fill={sand} {...line}/>
   <path d="M30 75l91-49 91 49" fill="none" stroke={clay} strokeWidth="7" strokeLinecap="round"/>
   <path d="M87 134v-27q1-29 35-28 36 2 37 26v29Z" fill={cream} {...line}/><Dog x={138} y={133} s={.44} young/>
  </>}
  <Caption>{kennel?'Also a place where dogs are boarded':'A small outdoor shelter for a dog'}</Caption>
 </>
}
const bodyCues={
 'claw(s)':[146,138,'Curved nails at the ends of the toes'],ears:[163,43,'The parts the animal hears with'],fur:[87,108,'The hair covering the animal'],
 legs:[135,121,'Limbs the animal stands and walks on'],paws:[145,136,'The feet and pads'], 'tail (animal)':[61,87,'The part extending beyond the body'],
}
function Body({kind}){
 const [x,y,t]=bodyCues[kind]
 return <>
  <Floor/><Cat x={119} y={132} s={1.25}/>{kind==='claw(s)'&&<path d="M143 137v4m5-4v4m5-4v4" stroke={ink} strokeWidth="1.3" strokeLinecap="round"/>}<circle cx={x} cy={y} r="6" fill="none" stroke={clay} strokeWidth="2.5"/>
  <path d={`M${x} ${y-8}L204 65`} stroke={clay} strokeWidth="1.8" strokeDasharray="4 3"/>
  <circle cx="247" cy="68" r="32" fill={cream} {...line}/>
  {kind==='ears'?<path d="M229 79l-3-30 20 14 18-16-1 32Z" fill={sand} {...line}/>:
   kind==='fur'?<path d="M222 74q10-5 12-16 7 5 7 13 9-10 8-17 8 7 9 14 9-6 9-14v24h-45Z" fill={sand} {...line}/>:
   kind==='legs'?<path d="M235 49h25l-6 22 12 14h-21l-4-17Z" fill={sand} {...line}/>:
   kind==='tail (animal)'?<path d="M225 82q31-6 34-28 0-9 6-9 6 37-36 40Z" fill={sand} {...line}/>:
    <><path d="M230 78q-9-14 3-24 15-7 26 0 15 15 1 27Z" fill={sand} {...line}/>
    {kind==='claw(s)'?<path d="M232 54q-6-9 2-11l4 9m7-1q-4-10 5-11l4 12m5 1q3-8 9-6l-3 9" fill={cream} {...line}/>:
     <><ellipse cx="247" cy="67" rx="8" ry="6" fill={clay}/><circle cx="236" cy="59" r="3" fill={clay}/><circle cx="246" cy="56" r="3" fill={clay}/><circle cx="257" cy="60" r="3" fill={clay}/></>}</>}
  <Caption>{t}</Caption>
 </>
}
function Care({adopt}){
 return <>
  <path d="M27 138V60L151 27l126 34v77Z" fill={sand} {...line}/>
  <path d="M26 62 152 25l127 37" fill="none" stroke={clay} strokeWidth="7"/>
  <path d="M44 78h49v53H44Zm176 0h45v53h-45Z" fill={muted} {...line}/>
  <Dog x={218} y={134} s={.62} young/>
  <g transform="translate(106 129)" {...line}>
   <path d="M-28 3q3-27 16-32 16-7 31 0 11 9 16 32Z" fill={blue}/>
   <ellipse cy="-44" rx="14" ry="17" fill={skin}/>
   <path d="M-11-42q-11-20 8-20 17-5 20 10-6 7-15 0-2 6-13 10Z" fill={ink}/>
   {adopt?<path d="M11-20q16 10 32 9" fill="none" stroke={skin} strokeWidth="6.8"/>:<path d="M10-19q22-7 32-2" stroke={skin} strokeWidth="6.8" fill="none"/>}
  </g>
  {adopt?<><path d="M132 117l35-3 11 16-43 4Z" fill={cream} {...line}/><path d="M139 125l15-2 4 2 9-4" stroke={blue} strokeWidth="1.4" fill="none"/></>:
    <><path d="M135 108h32l-5 9h-22Z" fill={cream} {...line}/><Word x={159} y={62} size={11}>Animal care</Word></>}
  <Caption>{adopt?'Make the animal part of your home':'A place that cares for animals needing homes'}</Caption>
 </>
}
export function Animals54Art({kind}){
 const young=kind==='kitten'||kind==='puppy'
 return <VocabSvgCanvas bg={field}><g data-animals54-art={kind}>
  <rect y="151" width="304" height="41" fill="#d0d8bf"/>
  {['cat','kitten','dog','puppy'].includes(kind)?<>
   <Floor/><path d="M22 143h260" stroke={green} strokeWidth="1.8"/>
   {kind==='cat'||kind==='kitten'?<Cat x={153} y={137} s={young ? .92 : 1.33} young={young}/>:<Dog x={153} y={134} s={young ? .88 : 1.18} young={young}/>}
   <Caption>{young?kind==='kitten'?'A young cat':'A young dog':kind==='cat'?'An adult example':'An adult example'}</Caption>
  </>:kind==='bull'||kind==='cow'?<Cattle bull={kind==='bull'}/>:mammals.includes(kind)?<SmallMammal kind={kind}/>:
   kind==='aquarium'||kind==='fish tank'?<Tanks home={kind==='fish tank'}/>:kind==='collar (pet)'||kind.startsWith('leash /')?<DogGear lead={kind.startsWith('leash /')}/>:
   kind==='doghouse'||kind==='kennel'?<Housing kennel={kind==='kennel'}/>:bodyparts.includes(kind)?<Body kind={kind}/>:<Care adopt={kind==='adopt'}/>}
 </g></VocabSvgCanvas>
}
