import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#455951',cream='#f2ebd6',base='#e7e5d0',sage='#9fb49b',blue='#789798',floor='#d8dbbc',wood='#bda283',rust='#ae7760'
const line={stroke:ink,strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'}
const paperwork={
 'action item':{heading:'One thing to do',rows:['Print sign'],foot:'Jo · Thu',form:'single'},
 'action points':{heading:'Who will do what',rows:['Jo — print sign · Thu','Maya — call staff · Wed','Lee — check the doors · Fri'],foot:'Three assigned tasks',form:'actions'},
 agenda:{heading:'Before the meeting',rows:['9:00  Staffing','9:15  Opening time','9:30  Other items'],foot:'Topics and times to discuss',form:'plan'},
 'any other business / AOB':{heading:'After the planned items',rows:['Opening time','Staffing','New: Friday delivery'],foot:'An extra topic at the end',form:'last'},
 'main objective':{heading:'One goal',rows:['Open at 9:00 on Friday'],foot:'Other decisions help get us there.',form:'goal'},
 'meeting minutes':{heading:'Record from Wednesday',rows:['Decided: Open at 9:00','Jo will print the sign','Maya will tell the staff'],foot:'What happened and was decided',form:'record'},
 'on the agenda':{heading:'Topics for Wednesday',rows:['Staffing','Opening time','Signs'],foot:'Opening time is listed to discuss.',form:'selected'},
 'review the minutes':{heading:'Record from Wednesday',rows:['Decided: Open at 9:00','Jo will print the sign','Maya will tell the staff'],foot:'Read back and check the record.',form:'review'},
 'take minutes':{heading:'During the meeting',rows:['Decided: Open at 9:00','Sign: Jo','…'],foot:'Jo writes as people speak.',form:'writing'},
 'follow-up':{heading:'The meeting was Wednesday',rows:['Thursday message','Is the sign ready?'],foot:'A later check on the earlier decision',form:'later'},
}
const scenes=['strategy','reach a consensus','sum up','unanimous agreement']
export const meeting40Terms=Object.freeze([...Object.keys(paperwork),...scenes])
function Label({x=152,y,t,size=13,align='middle',weight=650}){
 return <text x={x} y={y} textAnchor={align} fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>
}
function Person({x,y,i=0,s=.9,left=false}){
 const a=['#bd9578','#a57662','#c4a285'][i],coat=[sage,blue,rust][i]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s},${s})`} {...line}>
  <path d="M-22 32q5-21 14-24 12-6 21 2 9 7 12 22Z" fill={coat}/>
  <path d="M-4-6h9V7h-9Z" fill={a}/><ellipse cy="-17" rx="13" ry="17" fill={a}/>
  <path d="M-12-9q-9-18 7-24 14-4 19 11-9 1-14-5-6 8-12 18Z" fill="#625748"/>
  <path d="M7-18h1m-4 10 5-1" fill="none" strokeWidth="1.1"/>
 </g>
}
function Arrow({x,y,w=36}){
 return <path d={`M${x} ${y}h${w}m-7-6 7 6-7 6`} fill="none" stroke={rust} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
}
function DocScene({record}){
 const {heading,rows,foot,form}=record,one=rows.length===1
 return <g data-meeting40-document={form}>
  <rect x="36" y="34" width="232" height="119" rx="10" fill={cream} {...line}/>
  <path d="M36 65h232" stroke={sage} strokeWidth="1.5"/>
  <Label y={56} t={heading} size={14}/>
  {rows.map((t,i)=>{
   const y=one?102:88+i*22,active=form==='selected'&&i===1||form==='last'&&i===2
   return <g key={t}>{active?<rect x="53" y={y-15} width="198" height="21" rx="4" fill={sage}/>:!one&&<path d={`M58 ${y+4}h188`} stroke="#c9ccb4" strokeWidth="1.2"/>}
   <Label x={one?'152':65} y={y} t={t} size={one?18:12.3} align={one?'middle':'start'}/></g>
  })}
  {form==='review'?<><circle cx="216" cy="107" r="17" fill="none" stroke={blue} strokeWidth="3"/><path d="M229 119l17 16" stroke={blue} strokeWidth="3.7" strokeLinecap="round"/></>:form==='writing'?<><Person x={232} y={96} i={1} s={.64} left/><path d="M219 113q-8 12-28 15" fill="none" stroke="#a57662" strokeWidth="4" strokeLinecap="round"/><path d="M192 125l-11 11 6-3" fill="none" stroke={ink} strokeWidth="1.8"/></>:form==='later'?<g {...line}><rect x="201" y="98" width="45" height="32" rx="4" fill={wood}/><path d="M201 99l22 17 23-17" fill="none"/></g>:form==='single'?<rect x="92" y="90" width="11" height="11" rx="2" fill="none" stroke={blue} strokeWidth="1.8"/>:form==='goal'?<g {...line}><path d="M129 139v-14l16-9 16 9v14zm10 0v-11h12v11" fill={wood}/><circle cx="179" cy="128" r="11" fill={cream}/><path d="M179 120v8h-7" fill="none" stroke={blue} strokeWidth="1.8"/></g>:null}
  <Label y={174} t={foot} size={foot.length>35?11:12}/>
 </g>
}
function Strategy(){
 return <g data-meeting40-team="sequence">
  <Label y={42} t="Ready to open on Friday" size={15}/>
  {['Choose roles','Test the doors','Open on time'].map((a,i)=>{
   const x=55+i*97
   return <g key={a}>
    <rect x={x-39} y="68" width="78" height="72" rx="7" fill={i===2?sage:cream} {...line}/>
    {i===2?<path d={`M${x-12} 116V86h24v30M${x-5} 101v3`} fill={wood} {...line}/>:i===1?<path d={`M${x-14} 117V87h27v30m-22-12 8 6 12-13`} fill="none" {...line}/>:<path d={`M${x-14} 86h28v30h-28Zm4 8h19m-19 7h19m-19 7h13`} fill="none" {...line}/>}
    <Label x={x} y={158} t={a} size={10.8}/>
    {i<2&&<Arrow x={x+39} y={103} w={16}/>}
   </g>
  })}
 </g>
}
function Consensus({unanimous}){
 const n=unanimous?4:3
 return <g data-meeting40-team={unanimous?'unanimous':'convergence'}>
  <Label y={35} t={unanimous?'Four voters · four yeses':'Different ideas, one workable plan'} size={unanimous?15:13.7}/>
  {Array.from({length:n},(_,i)=>{
   const x=unanimous?46+71*i:57+94*i
   return <g key={i}><Person x={x} y={96} i={i%3} s={.82}/>
    <Label x={x} y={145} t={unanimous?'Yes':['8:30','9:00','9:30'][i]} size={13}/>
    {unanimous?<path data-meeting40-yes="" d={`M${x-6} 157l5 5 10-10`} fill="none" stroke={blue} strokeWidth="2.9" strokeLinecap="round"/>:
    <path d={`M${x} 151Q${x} 164 152 167`} fill="none" stroke={sage} strokeWidth="1.5"/>
    }
   </g>
  })}
  {!unanimous&&<><rect x="96" y="163" width="112" height="21" rx="7" fill={sage}/><Label y={178} t="Open at 9:00" size={11.5}/></>}
 </g>
}
function Brief(){
 return <g data-meeting40-team="brief">
  <Label y={38} t="Three details, one closing thought" size={14}/>
  <rect x="17" y="63" width="115" height="91" rx="7" fill={cream} {...line}/>
  <Label x={72} y={84} t="Staff informed" size={11.3}/><Label x={72} y={108} t="Signs ready" size={11.3}/><Label x={72} y={132} t="Doors checked" size={11.3}/>
  <Arrow x={133} y={107} w={32}/>
  <rect x="169" y="79" width="118" height="55" rx="7" fill={sage} {...line}/>
  <Label x={228} y={101} t="Ready to open" size={11.5}/><Label x={228} y={121} t="Friday at 9:00" size={12}/>
 </g>
}
export function Meeting40Art({kind}){
 return <VocabSvgCanvas bg={base}><g data-meeting40-art={kind}>
  <path d="M0 151h304v41H0Z" fill={floor}/>
  {paperwork[kind]?<DocScene record={paperwork[kind]}/>:kind==='strategy'?<Strategy/>:kind==='sum up'?<Brief/>:<Consensus unanimous={kind==='unanimous agreement'}/>}
 </g></VocabSvgCanvas>
}
