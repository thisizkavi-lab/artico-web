import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'
const bg='#f1eddf',ink='#48585a',steel='#a0adac',dark='#6f827b',teal='#6d9287'
const pine='#bb9977',skin='#cb987b',soil='#927259',clay='#a77564'
const edge={stroke:ink,strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round'}
const fine={stroke:'#68756a',strokeWidth:1.35,strokeLinecap:'round',strokeLinejoin:'round'}
function Board({kind,children}){return <VocabSvgCanvas bg={bg}><g data-tools-context={kind}>{children}</g></VocabSvgCanvas>}
export function MonkeyWrench(){
 return <Board kind="monkey wrench">
   <ellipse cx="152" cy="156" rx="104" ry="6" fill="#8b7e5d" opacity=".19"/>
   <g transform="rotate(-23 153 96)" {...edge}>
     <path d="M82 85h116v15H82Z" fill={steel}/>
     <path d="M176 82h62q8 0 8 8v7q0 8-8 8h-62Z" fill={pine}/>
     <path d="M181 87h53m-53 12h53" stroke="#d9bd96" strokeWidth="1.7" fill="none"/>
     <path d="M78 50h22v40H78Z" fill={steel}/>
     <path d="M78 50h22v32h9v15H78Z" fill={steel}/>
     <path d="M130 51h23v35q-2 12-12 12h-15V85h4Z" fill="#8b9d9b"/>
     <path d="M100 52v25m30-25v25" stroke="#e4ecdb" strokeWidth="2.6"/>
     <path d="M99 85h52" fill="none" stroke="#677e75" strokeWidth="2"/>
     <path d="M111 108v12h66v-12" fill="none" stroke="#697c74" strokeWidth="2"/>
     <rect x="146" y="105" width="20" height="18" rx="4" fill="#b38b6b"/>
     <path d="M150 108v11m4-11v12m4-12v12m4-11v11" stroke="#715f51" strokeWidth="1.4"/>
     <path d="M171 107v14m4-14v14" stroke="#74867d" strokeWidth="1.3"/>
     <path d="m106 54 8-6 12 5 3 11-9 8-13-4-4-9Z" fill="#d4d5be" stroke={ink} strokeWidth="1.35"/>
     <circle cx="116" cy="60" r="3.8" fill={bg} stroke={ink} strokeWidth="1.2"/>
   </g>
 </Board>
}
function Person({x=80,y=44,crouch=false,grip}){
 const knee=crouch?12:0
 return <g transform={`translate(${x} ${y})`} {...edge}>
   <ellipse cx="0" cy={crouch?85:108} rx="21" ry="5" fill="#8d796550" stroke="none"/>
   <path d={`M-7 45q-4 15 ${-6-knee} ${crouch?23:56}m17-54q7 20 ${1+knee} ${crouch?21:53}`} fill="none" stroke="#696773" strokeWidth="9"/>
   <path d={`M${-20-knee} ${crouch?81:102}q8-5 16 2l4 5h-22ZM${1+knee} ${crouch?81:102}q10-6 16 2l4 5H${1+knee}Z`} fill={clay} strokeWidth="1.2"/>
   <path d="M-13 53q-4-15 0-28 4-12 17-11 10 1 15 13v25q-19 7-32 1Z" fill={teal}/>
   <ellipse cx="2" cy="2" rx="13" ry="16" fill={skin}/>
   <path d="M-10 3q-8-13 6-20 13-4 19 8-7 0-12-3-5 10-13 15Z" fill="#594a53"/>
   <path d="M8 3h1m2 6-2 1" fill="none" strokeWidth="1.1"/>
   {grip&&<><path d={`M12 24q15 12 ${grip[0]-x} ${grip[1]-y}`} stroke={teal} strokeWidth="9" fill="none"/><path d={`M${grip[0]-x-11} ${grip[1]-y-3}l11 3`} stroke={skin} strokeWidth="5" fill="none"/><ellipse cx={grip[0]-x} cy={grip[1]-y} rx="4.5" ry="3.1" fill={skin} strokeWidth="1.2"/></>}
 </g>
}
export function ToolsSetting({kind}){
 if(kind==='mow the lawn')return <Board kind={kind}>
  <path d="M0 138h304v54H0Z" fill="#a0ae84"/><path d="M0 144h188m38-9 7-15 4 17 8-21 3 19 7-15 3 14 9-15 5 15 8-15 4 16 7-14" {...fine} fill="none"/>
  <Person x={78} y={50} grip={[127,98]}/>
  <path d="m123 97 23 7 32 25" {...edge} fill="none" strokeWidth="4"/>
  <path d="M151 136q0-17 14-16h50l12 13v15h-76Z" {...edge} fill={clay}/><path d="M164 120v-11h35l11 12Z" fill="#6d7e70" {...edge}/>
  <circle cx="165" cy="146" r="11" fill={ink}/><circle cx="216" cy="146" r="11" fill={ink}/>
  <circle cx="165" cy="146" r="5" fill={steel}/><circle cx="216" cy="146" r="5" fill={steel}/>
 </Board>
 if(kind==='do the weeding')return <Board kind={kind}>
  <path d="M0 137h304v55H0Z" fill={soil}/>
  <path d="M211 144q21-11 43 0M21 152q31-15 70 0" stroke="#725545" strokeWidth="2" fill="none"/>
  <Person x={104} y={64} crouch grip={[173,115]}/>
  <path d="M173 110v24m0-5-5 10m5-9 7 8m-7-7 3 13m-4-27-12-10 12 4 13-9-5 11" stroke="#5e7255" strokeWidth="2" strokeLinecap="round" fill="none"/>
  <path d="M154 144q15-7 30 0l-3 5h-22Z" fill="#664a3e"/><path d="M165 139h2m14 2h2" stroke="#c9a989" strokeWidth="2"/>
 </Board>
 if(kind==='fit a carpet')return <Board kind={kind}>
  <path d="M21 32h262v91l-44 26H63l-42-28Z" fill="#d3d7c3"/><path d="M21 121h262l21 71H0Z" fill={pine}/>
  <path d="M21 118h262m-203 16H260m-219 17h234m-245 22h255" stroke="#9c8068" strokeWidth="1.6" fill="none"/>
  <path d="M178 122H267l9 50H108Z" fill="#789b91" {...edge}/><path d="M119 168h151m-105-30h103" stroke="#adc3ab" strokeWidth="1.4"/>
  <Person x={105} y={68} crouch grip={[162,137]}/>
  <path d="M143 133q10-8 36 0l10 12q-14 9-34-4Z" fill="#83a299" {...edge}/>
 </Board>
 const indoors=kind==='paint a room'
 return <Board kind={kind}>
  {indoors?<><path d="M13 30h266v116H13Z" fill="#d9d4bd"/><path d="M13 30h161v116H13Z" fill="#9fb4a3"/>
     <path d="M13 145h266v47H13Z" fill={pine}/><path d="M13 140h266v8H13Z" fill="#faf1d8" {...fine}/>
     <path d="M47 168h166l29 17-16 5H26Z" fill="#f3e7c7"/></>:<>
     <path d="M0 158h304v34H0Z" fill="#9cab88"/><path d="M71 59h165v104H71Z" fill="#d8c5a3"/>
     <path d="M71 59h105v104H71Z" fill="#9cb6a1"/>
     <path d="M71 133h165m-165-12h165m-165-12h165m-165-12h165m-165-12h165m-165-12h165m-165-12h165" stroke="#7e978a" opacity=".47"/>
     <path d="m57 64 98-52 100 52Z" fill="#88685c" {...edge}/><path d="M101 160v-46h29v46Z" fill="#637f75" {...edge}/>
     <path d="M196 87h28v29h-28Z" fill="#cad7c8" {...edge}/><path d="M211 87v29m-15-14h28" {...fine}/>
   </>}
  <path d="M174 44v83" stroke="#527a6e" strokeWidth="3" strokeLinecap="round"/>
  <Person x={209} y={indoors?48:56} grip={[174,97]}/>
  <path d="m174 72 7-9-7-7" {...edge} fill="none"/><rect x="157" y="45" width="32" height="13" rx="5" fill={teal} {...edge}/>
 </Board>
}
