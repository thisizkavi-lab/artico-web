import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#45554d',paper='#ece2d0',wood='#b59876',sand='#d6c4a5',ground='#c3ae8c'
const green='#749287',blue='#778d9c',amber='#c59470'
const edge={stroke:ink,strokeWidth:2.1,strokeLinecap:'round',strokeLinejoin:'round'}
function Surface({room=false}){
 return <>
  <rect width="304" height="192" fill={paper}/>
  <path d="M0 143h304v49H0Z" fill={sand}/>
  <path d="M0 143h304m-304 27h304" fill="none" stroke="#b9a787" strokeWidth="1.5"/>
  {room&&<g>
    <rect x="213" y="28" width="66" height="51" rx="5" fill="#b3b7a5" stroke="#aa9d85" strokeWidth="1.5"/>
    <path d="M219 34h54v38h-54Z" fill="#cdd1be"/>
    <path d="M245 35v37m-25-19h53" stroke="#eee6cd" strokeWidth="2" fill="none"/>
  </g>}
 </>
}
function Clothes({kind}){
 const body=kind==='onesie'||kind==='bodysuit'
 const long=kind==='babygro'
 const merge=body||long
 const path=body?'M118 44 84 59 65 99l34 11 18-25 4 50q11 4 17 15l4 12h22l4-12q7-11 18-15l4-50 17 25 34-11-19-40-34-15-12 8h-44Z':
  long?'M121 36 89 61 76 105l33 9 12-32 2 47-9 28 1 10h31l6-46 8 46h32l-1-12-8-25 1-49 12 32 33-8-14-44-28-25-14 11h-38Z':
   'M120 43 85 63l-15 30 26 14 22-24-1 38-8 29h35l9-26 9 26h34l-10-28-1-39 21 24 28-14-18-30-33-20-13 8h-37Z'
 return <>
   <Surface/>
   <ellipse cx="152" cy="167" rx="83" ry="9" fill="#ae9d8063"/>
   <g {...edge}>
    <path d={path} fill={body?green:long?blue:amber}/>
    <path d={`M133 ${long?38:45}q18 ${long?20:17} 36 0`} fill="none" stroke="#c5c4a8" strokeWidth="2.2"/>
    {merge?<path d={body?'M145 153v8m17-8v8':'M153 51v69m0-10 27 42'} stroke="#536c63" fill="none"/>:
      <path d="M151 60v52m-18-8h35v17h-35Z" fill="none" stroke="#957559" strokeWidth="1.6"/>}
    {body&&[146,153,160].map(x=><circle key={x} cx={x} cy="157" r="1.65" fill="#e5cba2" strokeWidth="1"/>)}
    {!body&&[60,72,84,96].map(y=><circle key={y} cx="153" cy={y} r="1.8" fill="#e5cba2" strokeWidth="1"/>)}
    {!body&&<path d={long?'M118 158l25 2m22 0 24-2':'M112 143h29m25 0h27'} stroke="#deccb0" strokeWidth="2" fill="none"/>}
   </g>
 </>
}
function Nipple({x,y,scale=1,nipple=true,highlight=true}){
 return <g transform={`translate(${x} ${y}) scale(${scale})`} {...edge}>
  <path d={nipple?'M-17-25h34q6 2 6 10v52q-1 11-11 11h-23q-10 0-11-11v-52q0-8 5-10Z':
   'M-12-25h24v15q17 7 17 20v27q-1 12-10 12h-37q-10 0-11-12V10q0-13 17-20Z'} fill={highlight?'#cad3bc':'#d2c9aa'}/>
  {nipple?<><rect x="-22" y="-27" width="44" height="10" rx="3" fill={green}/><path d="M-13-28q1-9 6-12 4-3 4-10 1-6 6-6 5 0 5 7 0 7 5 10 4 3 5 11Z" fill="#d4a97e"/></>:
   <rect x="-15" y="-32" width="30" height="15" rx="4" fill={blue}/>}
  {nipple?<path d="M4 1h11m-6 9h6m-11 10h11m-6 8h6" stroke="#768775" strokeWidth="1.5" fill="none"/>:
  <path d="M-24 11q26 10 49 0v23q-22 8-49 0Z" fill="#b9c6af" strokeWidth="1.25"/>}
 </g>
}
function Bottles({kind}){
 return <>
  <Surface/>
  <ellipse cx="152" cy="159" rx="105" ry="9" fill="#ae9d8063"/>
  <Nipple x={kind==='bottle'?149:160} y={108} scale={kind==='bottle'?1.05:1.03} nipple={kind==='baby bottle'}/>
  {kind==='baby bottle'?<g {...edge}><path d="M216 136h26l-3-32q-1-4-8-4h-8q-5 1-5 5Z" fill="#d5ccc0"/>
    <path d="M217 133h25" stroke="#a49f8c" strokeWidth="1.4"/></g>:<g opacity=".54"><Nipple x={222} y={122} scale=".61" nipple={false} highlight={false}/></g>}
 </>
}
function Mat({x,y,small=1}){
 return <g transform={`translate(${x} ${y}) scale(${small})`} {...edge}>
  <path d="M-71 4 -49-22H52L73 5l-8 14H-61Z" fill={blue}/>
  <path d="M-58 6l16-21h83l16 21H-58Z" fill="#c3c8b7"/>
  <path d="M-47 3H48m-85-7h73" stroke="#d9d8c1" strokeWidth="1.4" strokeDasharray="4 3"/>
  <path d="M-68 9q9 9 14 8H59q8-4 12-10" fill="none"/>
 </g>
}
function Change({kind}){
 const table=kind==='changing table'
 return <>
  <Surface room/>
  <ellipse cx="143" cy="164" rx="95" ry="10" fill="#a8967a58"/>
  {table&&<g {...edge}>
    <path d="M57 79h174v12H57Z" fill={wood}/>
    <path d="M58 92v67h12V91m148 1v67h11V91" fill="#9d8366"/>
    <path d="M70 119h148v9H70Zm0 27h148v7H70Z" fill="#bda080"/>
    <rect x="87" y="108" width="33" height="11" rx="3" fill="#a4aaa0"/>
    <rect x="151" y="131" width="49" height="14" rx="3" fill={green}/>
  </g>}
  <Mat x={143} y={table?74:117} small={table?.95:1.15}/>
 </>
}
function Crib(){
 return <g {...edge}>
   <path d="M58 118h188v27H58Z" fill="#c2aa89"/>
   <path d="M62 120q85-10 176 0v13H62Z" fill="#d9cfb6" strokeWidth="1.25"/>
   <path d="M47 86v74m211-74v74M52 89h200m-199 42h201" stroke="#736951" strokeWidth="5.4" fill="none"/>
   {Array.from({length:11},(_,i)=><path key={i} d={`M${61+i*18} 91v39`} stroke="#9c8868" strokeWidth="2.05" fill="none"/>)}
 </g>
}
function Mobile(){
 return <>
  <Surface room/>
  <g opacity=".63"><Crib/></g>
  <path d="M96 92V40q2-21 26-21h38" stroke="#7c826c" fill="none" strokeWidth="3" strokeLinecap="round"/>
  <path d="M161 19v15m-41 7q44-12 87 0-42 12-87 0Zm16 2v18m27-18v26m26-26v14" fill="none" stroke="#837963" strokeWidth="1.65"/>
  <path d="M126 64q1-6 6-5 3-5 7 0 5 1 4 5Z" fill="#7c978e"/>
  <path d="M158 67q1 10 12 9-7 9-13 0-3-4 1-9Z" fill="#c59772"/>
  <path d="M188 60l3 6 6 1-4 5 1 7-6-4-6 4 1-7-4-5 6-1Z" fill="#8884a3"/>
 </>
}
function Plush({kind}){
 const soft=kind==='soft toy'
 return <>
  <Surface/>
  <ellipse cx="152" cy="158" rx="114" ry="10" fill="#a8967a58"/>
  {soft?<g {...edge}>
   <path d="M103 44l15 35 42 4-30 28 7 37-34-20-34 20 7-38-30-27 42-4Z" fill="#c9a182"/>
   <path d="M103 54l12 30 34 4-27 21 7 29-26-16-27 16 7-30-27-21 34-4Z" stroke="#e3c39c" fill="none" strokeDasharray="2.4 4"/>
   <path d="M93 94h1m19 0h1m-16 9q5 4 10 0" strokeWidth="1.65" fill="none"/>
   <path d="M218 73q22 0 29 26v30q-7 19-33 17-26-2-26-20v-24q2-26 30-29Z" fill="#8fa79a"/>
   <path d="M201 105h1m28 0h1m-24 14q10 6 16 0" fill="none"/>
   <path d="M198 96q8-13 20-13m13 7 9 10m-46 18v10" stroke="#d8d5bc" fill="none" strokeDasharray="3 3"/>
  </g>:<g {...edge}>
    <path d="M68 107q14-31 48-39 54-13 85 20l24 38q1 18-17 20l-17-1q-3 14-26 13l-40-4q-19 3-26-12l-15 3q-13 0-14-10Z" fill="#90a396"/>
    <path d="M175 94q21-31 38-24 32 3 31 38 0 15-19 15l-15-5" fill="#9daa97"/>
    <path d="M215 121q17 34 26 17l-2-8" fill="none" strokeWidth="4.6"/>
    <ellipse cx="195" cy="100" rx="15" ry="21" fill="#b6b3a0"/>
    <path d="M113 93q30-12 54 4m-52 5q26-9 47 4m44-23q-16-8-21 16" stroke="#d6d2b9" strokeDasharray="3 3" fill="none"/>
    <circle cx="220" cy="95" r="3" fill={ink} stroke="none"/>
  </g>}
 </>
}
export default function BabyToys22Context({kind}){
 const view=['bodysuit','onesie','babygro','romper suit'].includes(kind)?<Clothes kind={kind}/>:
  ['bottle','baby bottle'].includes(kind)?<Bottles kind={kind}/>:
  ['changing mat','changing table'].includes(kind)?<Change kind={kind}/>:
  kind==='mobile'?<Mobile/>:<Plush kind={kind}/>
 return <VocabSvgCanvas bg={paper}><g data-toys22-art={kind}>{view}</g></VocabSvgCanvas>
}
