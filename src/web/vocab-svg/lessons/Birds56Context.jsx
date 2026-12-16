import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#45584e',pale='#e4e7d2',leaf='#8c9f81',wood='#a08668',blue='#789894',deep='#657d77',cream='#f3ead3',gold='#d2b47c',rust='#a77760'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const birds=['crow (bird)','dove','eagle','hawk','pelican','pigeon','seagull','vulture']
const insects=['bug / bugs','insect / insects','bee','butterfly','moth','spider']
const anatomy=['beak','feather / feathers','wings','nest']
export const birds56Terms=Object.freeze([...birds,...insects,...anatomy])
function Word({x=152,y,children,size=12}){
 return <text x={x} y={y} fill={ink} textAnchor="middle" fontFamily="system-ui,sans-serif" fontWeight="650" fontSize={size}>{children}</text>
}
function Caption({children}){return <Word y={174}>{children}</Word>}
function Bank({water}){
 return <>
  <path d="M0 124q58-27 128-15 94-27 176 4v38H0Z" fill="#a8b69a"/>
  {water&&<path d="M0 130q107 5 168-4 71-2 136 6v18H0Z" fill={blue}/>}
 </>
}
function Perch({x,y,s=1,kind='dove',highlight=false}){
 const crow=kind==='crow (bird)',gull=kind==='seagull',pel=kind==='pelican',dove=kind==='dove',pigeon=kind==='pigeon'
 const bird=crow?deep:gull||pel?cream:dove?wood:'#90a39a'
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d={dove?'M-37 5-90 22-69 9-19-12Z':crow?'M-41 6-83 27-61 6-22-12Z':'M-39 8-66 25-64 7-26-13Z'} fill={bird}/>
  <path d={pigeon?'M-48 3q0-29 42-32 16-8 28-22 18-10 35 6 10 12-3 32-6 35-56 40-42-4-46-24Z':
   pel?'M-57-2q11-23 43-23 27 13 35-14 11-25 34-17 13 4 10 22l-20 14 1 22-16 18-64 5Z':
   'M-52 7q0-22 40-39 21-9 40-2 4-16 22-17 18-3 25 13 8 13-7 22l-16 4-18 27-66 7Z'} fill={bird}/>
  <path d={pel?'M-49 3q21-23 64-8-13 26-63 17Z':'M-34-9q27-18 65-8-15 31-62 30Z'} fill={crow||gull?rock:pigeon?deep:'#ad9f87'} />
  {pigeon&&<><path d="M32-27q10-4 20-1-5 10-19 16l-11-3Z" fill="#638c7a"/><path d="M-4-10l9 20M6-16l8 19" stroke={cream} strokeWidth="2"/></>}
  {dove&&<><circle cx="31" cy="-14" r="3.3" fill={ink}/><circle cx="-12" cy="-4" r="2.8" fill={deep}/><circle cx="7" cy="-8" r="2.9" fill={deep}/></>}
  <path d={pel?'M59-43h60q2 20-19 32-19 8-44-5Z':gull?'M69-37l29 2-24 16-8-5Z':crow?'M68-39h21l19 8-18 6-23-4Z':pigeon?'M54-39l18 5-17 8Z':'M69-38l22 6-22 10Z'} fill={highlight?rust:pel||gull?gold:crow?deep:'#9f9276'}/>
  <circle cx={pel?54:pigeon?50:62} cy={pel?-45:-37} r="3" fill={crow?cream:ink}/>
  <path d="M4 19v21m20-21v21M-2 40h16m4 0h17" fill="none" stroke={gold} strokeWidth="2.8" strokeLinecap="round"/>
 </g>
}
function BirdExample({kind}){
 const water=['pelican','seagull'].includes(kind)
 const name={ 'crow (bird)':'A dark bird with a stout bill',dove:'A slim, long-tailed example in this family',
  pelican:'A long bill with a deep throat pouch',pigeon:'A plumper relative in the same bird family',seagull:'A familiar coastal gull'}
 return <>
  <Bank water={water}/>
  <path d={water?'M53 134h190l-11 10H61Z':'M43 130q93 6 215-3'} fill={water?wood:'none'} stroke={wood} strokeWidth={water?1:7} strokeLinecap="round"/>
  <Perch x={143} y={94} s={kind==='dove'?.82:kind==='pelican'?.95:1} kind={kind}/>
  <Caption>{name[kind]}</Caption>
 </>
}
const Wing='M0 0Q30-33 74-42q37-5 63 7l-12 9 10 7-13 6 5 11-16 5 0 13-14 6-5 7-24-4-21-10-23-8Z'
function Raptor({kind,teaching=false}){
 const eagle=kind==='eagle',hawk=kind==='hawk',vulture=kind==='vulture'
 const xLeft=eagle?132:hawk?117:135
 return <>
  <Bank/>
  <g transform={`translate(152 92) scale(${eagle?.90:hawk?.76:.92})`} {...line}>
   {[1,-1].map(d=><g key={d} transform={`scale(${d} 1) rotate(${vulture?-12:hawk?6:0})`}>
    <path d={Wing} fill={teaching?blue:eagle?wood:hawk?gold:deep}/>
    <path d="M31 5q49-33 89-26m-64 31 42 10m-23-19 38 8" stroke={cream} strokeWidth="1.45" opacity=".78" fill="none"/>
   </g>)}
   <path d={hawk?'M-11 16l-8 30h38l-8-30Z':eagle?'M-12 14l-13 27q25 10 49 0l-11-27Z':'M-12 12l-9 26h43l-11-26Z'} fill={eagle?cream:wood}/>
   <ellipse cy="4" rx="21" ry="30" fill={teaching?deep:eagle?wood:hawk?gold:deep}/>
   <ellipse cy="-18" rx={vulture?9:15} ry={vulture?12:16} fill={vulture?rust:eagle?cream:wood}/>
   <path d="M-6-15H6l-6 10Z" fill={gold}/><circle cx="-6" cy="-22" r="2" fill={ink}/><circle cx="6" cy="-22" r="2" fill={ink}/>
  </g>
  {teaching&&<g stroke={rust} strokeWidth="2.6" strokeLinecap="round" fill="none">
   <path d={`M${152-xLeft} 42l22 24m-3-9 3 9-7-2M${152+xLeft} 42l-22 24m3-9-3 9 7-2`}/>
  </g>}
  <Caption>{teaching?'The pair of limbs used for flying in many birds':eagle?'Broad wings and a pale head in this adult example':hawk?'A raptor with a reddish tail, one example': 'One example with a bare head and broad wings'}</Caption>
 </>
}
const legs6=[
 'M141 68l-30-16-36-8-13 18','M139 77l-37-2-33 9-17 18','M138 87l-31 19-17 21-21 4',
]
const legs8=['M143 72l-32-21-26-3-22 16','M140 79l-41-11-32 6-20 18','M140 87l-45 5-30 11-9 21','M145 94l-34 18-10 19-24 12']
function Small({kind,x=0,y=0,s=1}){
 const spider=kind==='spider',bee=kind==='bee',teach=kind==='insect / insects'
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  {[1,-1].map(d=><g key={d} transform={d===-1?'translate(304 0) scale(-1 1)':undefined}>
    {(spider?legs8:legs6).map((p,i)=><path key={i} data-insect-leg={spider?'spider':'insect'} d={p} fill="none" stroke={teach?rust:ink} strokeWidth={teach?3.1:2.5}/>)}
    {!spider&&<path d="M146 48q-4-20-17-28" fill="none" strokeWidth="2.65"/>}
  </g>)}
  {spider?<>
    <ellipse cx="152" cy="109" rx="27" ry="34" fill={deep}/><ellipse cx="152" cy="79" rx="15" ry="22" fill={wood}/>
    <path d="M147 60l-4-8m14 8 5-8" stroke={deep} strokeWidth="2.1"/>
  </>:<>
   <ellipse cx="152" cy="104" rx="25" ry="34" fill={bee?gold:blue}/>
   {bee&&<path d="M133 83q19-3 38 4m-42 13q23 3 46 5m-42 10q19 3 38 4" fill="none" stroke={deep} strokeWidth="7"/>}
   <ellipse cx="152" cy="76" rx="18" ry="19" fill={teach?wood:blue}/>
   <ellipse cx="152" cy="50" rx="17" ry="16" fill={bee?wood:leaf}/>
   <circle cx="145" cy="47" r="2" fill={ink}/><circle cx="159" cy="47" r="2" fill={ink}/>
   {bee&&<><path d="M139 74q-47-38-58-14-8 24 26 27l29-7Zm26 0q47-38 58-14 8 24-26 27l-29-7Z" fill={cream} fillOpacity=".85"/><path d="M138 80q-25 0-23 15 2 9 23-2m28-13q25 0 23 15-2 9-23-2" fill={cream} opacity=".82"/></>}
  </>}
 </g>
}
function Bugs({kind}){
 if(kind==='bug / bugs')return <>
  <path d="M24 123q29-67 101-67 78-21 147-2-36 67-117 80-77 31-131-11Z" fill="#b3c2a0" {...line}/>
  <path d="M38 126Q146 107 262 59" fill="none" stroke={leaf} strokeWidth="2.2"/>
  <Small kind="bee" x={20} y={41} s={.48}/><Small kind="spider" x={155} y={42} s={.44}/>
  <Caption>Everyday word for small creatures like these</Caption>
 </>
 if(kind==='insect / insects')return <>
  <Small kind={kind} x={37} y={5} s={.93}/>
  <path d="M177 53h56m-58 26h58m-55 28h55" stroke={rust} strokeWidth="1.4" strokeDasharray="3 3" fill="none"/>
  <Word x={250} y={56} size={10}>Head</Word><Word x={254} y={82} size={10}>Thorax</Word><Word x={254} y={110} size={10}>Abdomen</Word>
  <Caption>Three body regions and six legs</Caption>
 </>
 return <>
  <Small kind={kind} x={9} y={0} s={.96}/>
  {kind==='spider'&&<path d="M18 37q68-9 128 14m88 3 55-26m-263 89 64-13m126 6 71 18" fill="none" stroke={leaf} strokeWidth="1.15"/>}
  <Caption>{kind==='spider'?'Eight legs, not an insect':'One winged insect that visits flowers'}</Caption>
 </>
}
function WingedInsect({moth}){
 return <>
  {[1,-1].map(d=><g key={d} transform={`translate(152 72) scale(${d} 1)`} {...line}>
   <path d={moth?'M0-7q46-31 94-21 28 2 32 24-20 16-44 23-12 41-53 39-25-8-29-48Z':'M0-11Q49-56 99-38q40 22 4 58-13 11-25 11-7 30-48 28-32-4-30-45Z'} fill={moth?wood:gold}/>
   <path d={moth?'M14 0q39-24 90-20M9 23q42-9 78-5':'M16-4q38-29 82-22M9 8q60 11 85 3m-79 8q29 17 34 34'} fill="none" stroke={moth?cream:rust} strokeWidth="2"/>
   <ellipse cx={moth?78:87} cy={moth?15:-11} rx={moth?9:6} ry={moth?6:3.6} fill={deep}/>
   <path d="M5-21q8-24 32-31" fill="none" strokeWidth="2.5"/>
   {moth?[14,19,24,29,34].map((x,i)=><path key={x} d={`M${x} ${-31-i*4}l-3-7m3 7 5-2`} stroke={deep} fill="none" strokeWidth="1.65"/>):<circle cx="37" cy="-52" r="3.4" fill={deep}/>}
  </g>)}
  <path d="M145 46q8-14 15-2l3 21-3 42q-2 18-8 20-8-3-9-26Z" fill={deep} {...line}/>
  <Caption>{moth?'Feathery antennae on this example':'Club-tipped antennae on this example'}</Caption>
 </>
}
function Parts({kind}){
 if(kind==='wings')return <Raptor teaching kind="eagle"/>
 if(kind==='beak')return <>
  <Bank/><path d="M24 139h253" stroke={wood} strokeWidth="7" fill="none" strokeLinecap="round"/>
  <Perch x={136} y={99} s={.95} kind="crow (bird)" highlight/>
  <path d="M238 68 266 49m-7 0 7 0-2 7" stroke={rust} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  <Caption>The hard mouthpart of a bird</Caption>
 </>
 if(kind==='feather / feathers')return <>
  <path d="M67 116q20-117 151-93-31 89-140 115Z" fill={blue} {...line}/>
  <path d="M78 143 201 37m-99 83 4-37m9 30 15-44m-1 34 16-45m-2 37 27-49m-81 84 39-4m-22-9 40-3m-26-9 42-11m-25-4 32-13" stroke={deep} strokeWidth="1.7" strokeLinecap="round" fill="none"/>
  <path d="M162 65 235 50" stroke={rust} strokeWidth="1.55" strokeDasharray="4 3"/> <Word x={254} y={53} size={10.5}>Shaft</Word>
  <Caption>One of the structures that cover a bird</Caption>
 </>
 return <>
  <Bank/><path d="M31 140q105-16 248-3" fill="none" stroke={wood} strokeWidth="7"/>
  <path d="M61 96q75 23 182-6-10 38-74 46-63 8-108-40Z" fill={wood} {...line}/>
  {[105,149,191].map((x,i)=><ellipse key={x} cx={x} cy={93+(i%2)*2} rx="18" ry="25" fill={i===1?cream:blue} {...line}/>)}
  <path d="M58 98q111 11 187-5-19 41-93 41-66 3-94-36Z" fill={wood} {...line}/>
  <path d="M75 103q53 24 146 2m-151 10q75-11 144 7m-109 6q64 1 107-22" fill="none" stroke={gold} strokeWidth="2"/>
  <Caption>A place prepared for eggs or young</Caption>
 </>
}
export function Birds56Art({kind}){
 return <VocabSvgCanvas bg={pale}><g data-birds56-art={kind}>
  <rect y="151" width="304" height="41" fill="#d2dac1"/>
  {['eagle','hawk','vulture'].includes(kind)?<Raptor kind={kind}/>:birds.includes(kind)?<BirdExample kind={kind}/>:['moth','butterfly'].includes(kind)?<WingedInsect moth={kind==='moth'}/>:
   insects.includes(kind)?<Bugs kind={kind}/>:<Parts kind={kind}/>}
 </g></VocabSvgCanvas>
}
const rock='#969d8e'
