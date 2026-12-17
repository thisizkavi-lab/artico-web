import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#465a54',air='#e7e6d0',ground='#c9bea2',teal='#799a99',green='#a5b7a0',warm='#bd9d7c',paper='#f5edd7',rust='#ab745b'
const pen={stroke:ink,strokeWidth:1.85,strokeLinecap:'round',strokeLinejoin:'round'}
export const travel44StaticTerms=Object.freeze(['moped','rideshare','platform','station','commuters'])
function Text({x=152,y,t,size=12,align='middle',weight=650}){
 return <text x={x} y={y} fill={ink} fontFamily="system-ui,sans-serif" textAnchor={align} fontSize={size} fontWeight={weight}>{t}</text>
}
function Wheel({x,y,r=18}){
 return <g {...pen}><circle cx={x} cy={y} r={r} fill={ink}/><circle cx={x} cy={y} r={r*.72} fill="#bcc6aa"/>
 <path d={`M${x-r*.62} ${y}h${r*1.24}m-${r*.62} -${r*.61}v${r*1.22}`} fill="none" stroke={teal} strokeWidth="1.3"/></g>
}
function Car(){
 return <g {...pen}>
  <path d="M137 126v-18l21-12 16-23h54l23 22 19 9 8 22v12H137Z" fill={warm}/>
  <path d="M177 77h47l16 18h-76Z" fill={teal}/><path d="M197 77v18m15 10h13m36 6h11" fill="none"/>
  <Wheel x={162} y={135} r={13}/><Wheel x={251} y={135} r={13}/>
 </g>
}
function Person({x,y,s=1,who=0,left=false}){
 const skin=['#bf9478','#a57963','#cca78a'][who],shirt=[green,teal,rust][who]
 return <g transform={`translate(${x} ${y}) scale(${left?-s:s} ${s})`} {...pen}>
  <path d="M-16 36-19 8q5-14 16-14 12 0 20 14l-2 28Z" fill={shirt}/>
  <ellipse cy="-18" rx="12" ry="14" fill={skin}/><path d="M-12-12q-8-11 4-20 11-8 19 8-7 3-13-3-3 7-10 15Z" fill={ink}/>
  <path d="M-9 36-13 58m20-22 5 21m-25 1h-6m31 0h8" fill="none" strokeWidth="3"/>
  <path d="M13 12l8 15 9 1" fill="none" stroke={skin} strokeWidth="3.7"/>
 </g>
}
function Moped(){
 return <g data-travel44-moped="">
  <Wheel x={80} y={130} r={23}/><Wheel x={217} y={130} r={23}/>
  <path d="M79 128l34-46 44 47H79Zm51-44h58l30 44m-63 0 31-44-3-28h18" fill="none" stroke={teal} strokeWidth="5.8" strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M110 81V60m-16 0h29m51-6h23" fill="none" stroke={ink} strokeWidth="4.4" strokeLinecap="round"/>
  <path d="M128 88h29l12 18-9 15h-36l-8-16Z" fill={warm} {...pen}/>
  <path d="M134 103h20m-20 6h19" fill="none" {...pen}/>
  <circle cx="156" cy="132" r="8" fill={rust} {...pen}/><path d="M156 132l11 13m-8 0h16m-19-13-10-9m-8 0h15" fill="none" {...pen}/>
  <Text y={177} t="One type with a motor and pedals"/>
 </g>
}
function AppCar(){
 return <g data-travel44-app="">
  <rect x="28" y="54" width="63" height="89" rx="8" fill={teal} {...pen}/>
  <rect x="33" y="63" width="53" height="72" rx="4" fill={paper}/>
  <path d="M43 119q7-13 17-5 8 3 7-8t8-11" fill="none" stroke={teal} strokeWidth="2.4"/>
  <circle cx="76" cy="93" r="5" fill={rust}/>
  <path d="M90 100h38m-8-6 8 6-8 6" stroke={rust} fill="none" strokeWidth="2.8" strokeLinecap="round"/>
  <Car/><Text y={176} t="Request a lift by app"/>
 </g>
}
function Transit({platform}){
 return <>
  {platform?<g data-travel44-platform="">
   <path d="M162 58h139v85H162Z" fill={teal} {...pen}/><path d="M170 64h52v77h-52Z" fill={paper} {...pen}/>
   <path d="M228 68h27v32h-27Zm35 0h27v32h-27Z" fill={green} {...pen}/>
   <path d="M12 143h158v13H12Z" fill="#d7c299" {...pen}/><path d="M158 145v8m8-8v8" stroke={rust} strokeWidth="2.2"/>
   <Person x={115} y={101} s={.72}/><Text x={76} y={177} t="Board here"/><Text x={222} y={177} t="Train beside it"/>
  </g>:<g data-travel44-station="">
   <path d="M84 68l70-36 69 36v83H84Z" fill={warm} {...pen}/><path d="M98 78h112v62H98Z" fill={paper} {...pen}/>
   <path d="M118 88h31v46h-31zm42 0h29v46h-29Z" fill={teal} {...pen}/>
   <path d="M24 145h257m-252-5v12m245-13v12" fill="none" stroke={ink} strokeWidth="2.5"/>
   <path d="M212 126h56v19h-56Z" fill={green} {...pen}/>
   <Text y={176} t="Where people arrive and board"/>
  </g>}
 </>
}
function Commute(){
 return <g data-travel44-commute="">
  <Person x={61} y={105} who={0} s={.73}/><Person x={85} y={110} who={1} s={.63}/><Person x={108} y={110} who={2} s={.63}/>
  <path d="M126 116h55m-7-6 7 6-7 6" fill="none" stroke={rust} strokeWidth="2.5" strokeLinecap="round"/>
  <path d="M211 151V71h63v80Zm9-71h15v17h-15Zm27 0h15v17h-15m-41 11h15v16h-15m12 27v-18h15v18" fill={teal} {...pen}/>
  <Text x={81} y={59} t="Home"/><Text x={243} y={59} t="Work"/>
  <Text y={177} t="Their regular journey"/>
 </g>
}
export function Travel44Art({kind}){
 return <VocabSvgCanvas bg={air}><g data-travel44-art={kind}>
  <path d="M0 151h304v41H0Z" fill={ground}/>
  {kind==='moped'?<Moped/>:kind==='rideshare'?<AppCar/>:kind==='commuters'?<Commute/>:<Transit platform={kind==='platform'}/>}
 </g></VocabSvgCanvas>
}
