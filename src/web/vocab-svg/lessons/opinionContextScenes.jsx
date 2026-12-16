import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'
const ink='#444956',mid='#829c99',sand='#d8bc91',dark='#565065',warm='#ba806b',green='#728d83'
const stroke={stroke:ink,strokeWidth:2.1,strokeLinecap:'round',strokeLinejoin:'round'}
const d=(...s)=>s.join(' ')
function Actor({x,y,scale=1,facing=1,feel='smile',shirt=green,skin='#d9a07d',hair='#514453'}){
 return <g transform={d('translate(',x,y,') scale(',scale*facing,scale,')')} data-observer={feel}>
  <path d="M-29 54Q-26 26-13 18L5 18Q18 25 26 53Z" fill={shirt} {...stroke}/>
  <path d="M-9 6h12V25q-6 7-12 0Z" fill={skin} {...stroke}/>
  <path d="M-20-17Q-16-33 0-30Q17-31 20-15l6 12-6 5q-4 14-16 15-21 0-25-16z" fill={skin} {...stroke}/>
  <path d="M-21 1q-9-12-5-22 7-16 25-15 15 1 20 17-13-5-22-12Q-12-17-21-12Z" fill={hair} {...stroke}/>
  <path d={feel==='worry'?'M4-12l6-3m-6 23q4-5 9-1':feel==='angry'?'M4-14l8 3m-8 19 9-4':'M4-13q4-3 9-1'} fill="none" stroke={ink} strokeWidth="1.45" strokeLinecap="round"/>
  {feel==='wow'?<><circle cx="9" cy="-7" r="2" fill={ink}/><ellipse cx="9" cy="7" rx="4.5" ry="6.1" fill="#805e62"/></>:
   <><path d={feel==='calm'?'M4-7q4 3 8 0':'M8-7h1.8'} fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round"/>
   {feel==='smile'||feel==='calm'?<path d="M3 6q6 5 11-2" fill="none" stroke="#915f5f" strokeWidth="1.8" strokeLinecap="round"/>:null}</>}
 </g>
}
function Arm({d:path,x,y,skin='#d9a07d',shirt=green}){
 return <g><path d={path} fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round"/>
 <path d={path} fill="none" stroke={shirt} strokeWidth="8" strokeLinecap="round"/>
 <ellipse cx={x} cy={y} rx="5.5" ry="4.9" fill={skin} stroke={ink} strokeWidth="1.35"/></g>
}
function Stage({children,bg='#ece5d4',floor='#c3aa8b',line=140}){
 return <VocabSvgCanvas bg={bg}><path d={d('M0',line,'H304V192H0Z')} fill={floor}/>
  <path d={d('M0',line,'H304')} stroke="#9d9687" strokeWidth="1.6"/>{children}</VocabSvgCanvas>
}
function Amazing(){
 return <Stage bg="#e6dccc" floor="#ae9789">
  <path d="M0 0h68Q45 49 62 113H0zm304 0h-68q29 47 15 113h53Z" fill="#756c80"/>
  <Actor x={99} y={73} scale={.91} shirt="#77728a"/>
  <path d="M73 128H211V140H73Z" fill="#8e695d" {...stroke}/>
  <path d="M116 105H155L153 128H118Z" fill="#535669" {...stroke}/>
  <ellipse cx="135" cy="105" rx="26" ry="6" fill="#626175" {...stroke}/>
  <path d="M135 105q8-30 34-33t10-36q-6-8-4-17q16 2 19 19 8 32-20 40t-33 31Z" fill="#c98876" {...stroke}/>
  <Arm d="M112 98Q132 95 151 81" x={151} y={81} shirt="#77728a"/>
  <path d="M151 81l15-19" stroke={ink} strokeWidth="2.8" strokeLinecap="round"/>
  <Actor x={215} y={139} scale={.76} facing={-1} feel="wow" shirt="#91a296" skin="#a97763"/>
  <Actor x={259} y={147} scale={.66} facing={-1} feel="wow" shirt="#c08a78"/>
 </Stage>
}
function Delicious(){
 return <Stage bg="#f0e4d0" floor="#c5a07c" line={143}>
  <path d="M18 46h69v56H18z" fill="#c6d2b4" {...stroke}/><path d="M52 46v56m-34-27h69" fill="none" stroke="#a4b3a3" strokeWidth="2"/>
  <Actor x={132} y={83} scale={1.32} shirt="#829d8f" feel="calm"/>
  <path d="M22 142h260v14H22z" fill="#bd9c79" {...stroke}/>
  <path d="M141 129h66q-4 16-34 16-26 0-32-16Z" fill="#a97e74" {...stroke}/>
  <ellipse cx="174" cy="129" rx="33" ry="7" fill="#dfc099" {...stroke}/><path d="M153 129q22-8 42 0" fill="none" stroke="#967c67" strokeWidth="1.5"/>
  <path d="M167 117q-4-5 0-10t0-9m15 19q-4-5 0-10t0-10" stroke="#bfa891" fill="none" strokeWidth="1.7" strokeLinecap="round"/>
  <path d="M193 118l-37-24" stroke="#71807d" strokeWidth="3" strokeLinecap="round"/>
  <ellipse cx="151" cy="92" rx="6" ry="3.5" fill="#ba9467" {...stroke}/>
  <Arm d="M142 125Q170 143 191 117" x={191} y={117} shirt="#829d8f"/>
 </Stage>
}
function Exciting(){
 return <Stage bg="#e7e8d4" floor="#bcab88">
  <rect x="83" y="29" width="141" height="71" rx="7" fill="#f2dbb1" {...stroke}/>
  <path d="M104 79q18-17 46-17t52 17" fill="#758c7d" {...stroke}/>
  <path d="M128 62V44m22 16V38m25 22V44m-53 0h12m10-6h12m13 6h12" fill="none" stroke="#817369" strokeWidth="2.3" strokeLinecap="round"/>
  <path d="M152 70l0 25" fill="none" stroke="#d2cda6" strokeWidth="2" strokeDasharray="4 4"/>
  <Actor x={72} y={112} scale={1.18} feel="wow" shirt="#6d8a8b" skin="#a87561"/>
  <Actor x={240} y={115} scale={1.11} facing={-1} feel="smile" shirt="#b88973"/>
  <path d="M129 120l34-8 15 16-35 8Z M148 133l32-7 8 15-32 6Z" fill="#d5ac75" {...stroke}/>
  <path d="M146 117l10 12m9 2 9 12" stroke="#f3ddaf" strokeWidth="2" strokeDasharray="2 2"/>
  <Arm d="M88 149Q109 164 136 127" x={136} y={127} skin="#a87561" shirt="#6d8a8b"/>
  <Arm d="M224 151Q198 159 180 139" x={180} y={139} shirt="#b88973"/>
  <path d="M34 168H274v24H34Z" fill="#af9072" {...stroke}/>
  <path d="M34 169H275" stroke="#e6d3aa" strokeWidth="3"/>
 </Stage>
}
function Fun(){
 return <Stage bg="#ebdfc7" floor="#b39b7d">
  <path d="M33 154h238l-18 21H51Z" fill="#c9b38d" {...stroke}/>
  <ellipse cx="153" cy="152" rx="31" ry="8" fill="#8bac9e" {...stroke}/>
  <path d="M122 153v-25q1-8 7-3l9 9 9-13q5-4 8 0l7 15 10-9q6-4 11 2v24Z" fill="#d9a169" {...stroke}/>
  <Actor x={71} y={93} scale={.98} shirt="#6c8c88"/>
  <Actor x={229} y={93} scale={.98} facing={-1} shirt="#b68374" skin="#a9765e"/>
  <Arm d="M93 118Q112 119 125 100" x={125} y={100} shirt="#6c8c88"/>
  <Arm d="M206 119Q188 125 175 109" x={175} y={109} skin="#a9765e" shirt="#b68374"/>
  <ellipse cx="151" cy="101" rx="18" ry="7" fill="none" stroke="#a47768" strokeWidth="2.8" transform="rotate(16 151 101)"/>
  <path d="M91 71l11-9m114 8-11-9m-46 15 6-14" fill="none" stroke="#b19177" strokeWidth="2" strokeLinecap="round"/>
 </Stage>
}
function Shot({variant}){
 const far=variant==='great',bad=variant==='bad',x=far?63:109,
       rim=bad?[247,86]:[218,105],cue=bad?'worry':far?'wow':'smile'
 return <Stage bg="#e6e8db" floor="#c1b292" line={141}>
  <path d="M16 155H282M141 143l-72 36" fill="none" stroke="#e9dbb5" strokeWidth="2.7"/>
  <path d="M246 143V53h-16" fill="none" stroke="#687a78" strokeWidth="5" strokeLinecap="round"/>
  <path d="M225 50h7v49h-7z" fill="#8da6a4" {...stroke}/>
  <ellipse cx="218" cy="99" rx="16" ry="4" fill="none" stroke="#b47263" strokeWidth="2.7"/>
  <path d="M203 100l7 21h16l7-21m-25 9h20m-17-8 11 19m4-19-11 18" fill="none" stroke="#8f9e96" strokeWidth="1.6"/>
  <path d={d('M',x-10,151,'l-6 29h11l5-23 6 23h10l-5-29Z')} fill="#646c78" {...stroke}/>
  <path d={d('M',x-19,180,'h15l3 5h-21Zm25 0h13l5 5H6Z')} fill="#866b5c" {...stroke}/>
  <Actor x={x} y={111} scale={.83} feel={cue} shirt="#6e8d88"/>
  <Arm d={d('M',x+13,127,'Q',x+27,116,x+29,95)} x={x+29} y={95} shirt="#6e8d88"/>
  <path d={d('M',x+33,91,'Q',far?131:160,20,rim[0],rim[1])} fill="none" stroke="#a68571" strokeWidth="1.6" strokeDasharray="3 4"/>
  <circle cx={rim[0]} cy={rim[1]} r="7.2" fill="#cb9461" {...stroke}/>
  <path d={d('M',rim[0]-5,rim[1]-4,'q8 3 9 8m-3-10q-3 6-8 7')} fill="none" stroke="#936047" strokeWidth="1.15"/>
 </Stage>
}
function Incredible(){
 return <Stage bg="#dfe5d4" floor="#a5b699">
  <path d="M117 149V50H273V150M117 50l19 17h117l20-17M135 67v82m118-82v82" fill="none" stroke="#839d91" strokeWidth="2.4"/>
  <path d="M118 88h155m-155 21h155m-155 22h155m-135-62v78m25-78v78m25-78v78m25-78v78m23-78v78" fill="none" stroke="#b4bfae" strokeWidth="1.3"/>
  <path d="M117 151V50H273V151" fill="none" stroke="#efdabb" strokeWidth="4"/>
  <path d="M153 112q25-16 45-17l11 18q-14 15-45 14z" fill="#ae7d6d" {...stroke}/>
  <path d="M164 122q-16 10-37 13m40-17-36 0" fill="none" stroke="#76596a" strokeWidth="10" strokeLinecap="round"/>
  <circle cx="203" cy="100" r="13" fill="#be8969" {...stroke}/><path d="M192 94q8-14 22-3l2 9q-15-5-24-6Z" fill="#5b4d57"/>
  <Arm d="M207 108Q232 103 251 81" x={251} y={81} shirt="#ae7d6d" skin="#be8969"/>
  <circle cx="262" cy="72" r="8" fill="#f3e8d0" {...stroke}/><path d="M262 67l4 3-3 4-4-1v-4Z" fill={ink}/>
  <Actor x={68} y={132} scale={.86} feel="wow" shirt="#758e86" skin="#a27663"/>
 </Stage>
}
function Nice(){
 return <Stage bg="#edf0db" floor="#c3ac87">
  <path d="M22 35h65v105H22z" fill="#c1ac87" {...stroke}/><path d="M31 44h45v95H31Z" fill="#86a398" {...stroke}/>
  <path d="M12 157h179" stroke="#dfcba8" strokeWidth="2"/>
  <Actor x={106} y={97} scale={.95} shirt="#829f8c" skin="#a6765b"/>
  <Actor x={234} y={94} scale={1.02} facing={-1} shirt="#be8c73"/>
  <path d="M171 113l26-3 4 30-24 3Z M160 135l27-7 5 23-27 6Z" fill="#f1e0bb" {...stroke}/>
  <path d="M177 122l11-2m-7 5 12-1m-24 15 13-4" stroke="#a7977e" strokeWidth="1.4"/>
  <Arm d="M121 122Q145 139 170 131" x={170} y={131} shirt="#829f8c" skin="#a6765b"/>
  <Arm d="M219 119Q206 138 198 131" x={198} y={131} shirt="#be8c73"/>
  <path d="M70 146h188v19H70Z" fill="#b59b76" {...stroke}/><path d="M76 147h176" stroke="#e0c69d" strokeWidth="3"/>
 </Stage>
}
function StandingOut(){
 const Runner=({x,y,s,shirt,skin})=><g transform={d('translate(',x,y,') scale(',s,')')}>
   <path d="M-9 43L3 59l-14 28M3 43l-18 22-18 1" fill="none" stroke="#666c75" strokeWidth="11" strokeLinecap="round"/>
   <path d="M-11 87h12m-34-21-5 9" stroke="#8c6b5b" strokeWidth="6" strokeLinecap="round"/>
   <Actor x={0} y={0} scale={1} feel="smile" shirt={shirt} skin={skin}/>
   <Arm d="M13 27q15-7 23-21" x={36} y={6} shirt={shirt} skin={skin}/>
 </g>
 return <Stage bg="#e6e9d7" floor="#ab8775">
  <path d="M0 151h304M0 178h304" stroke="#efdec0" strokeWidth="2.5"/>
  <path d="M260 177V63m25 85V60" stroke="#f1debc" fill="none" strokeWidth="4"/>
  <Runner x={72} y={97} s={.66} shirt="#9f9c8c" skin="#c08c6d"/>
  <Runner x={125} y={106} s={.71} shirt="#8b9b91" skin="#a87863"/>
  <Runner x={228} y={101} s={.86} shirt="#bf8a71" skin="#a77661"/>
  <path d="M258 101q13-4 27-6" fill="none" stroke="#f5ddad" strokeWidth="4.2" strokeLinecap="round"/>
 </Stage>
}

function Superb(){
 return <Stage bg="#e7dfcd" floor="#ae9478">
  <path d="M193 34h83v76h-83z" fill="#b9c5a7" {...stroke}/><path d="M236 34v76m-43-37h83" stroke="#d3d4b3" strokeWidth="2"/>
  <Actor x={100} y={80} scale={1.17} shirt="#831f33" skin="#a77560" feel="calm"/>
  <path d="M64 141h202v14H64Z" fill="#b98f6d" {...stroke}/>
  <path d="M80 135h75m21 0h79" fill="none" stroke="#835f56" strokeWidth="1.8"/>
  <ellipse cx="146" cy="141" rx="34" ry="7" fill="#7b9290" {...stroke}/>
  <path d="M131 134q-11-17 2-26 9-6 6-17h13q-2 10 8 17 13 11 0 26Z" fill="#98aaa0" {...stroke}/>
  <ellipse cx="145" cy="91" rx="7" ry="2.7" fill="#6f8a85" {...stroke}/>
  <path d="M131 113q16-7 30 0m-27 12q12 5 24 0" fill="none" stroke="#c6c7aa" strokeWidth="1.7"/>
  <Arm d="M108 118Q122 129 132 118" x={132} y={118} shirt="#831f33" skin="#a77560"/>
  <path d="M205 137q-8-14 3-18 6-2 4-7h11q-2 8 6 10 9 6 2 15Z M237 137q-6-14 2-17 6-4 4-7h9q-2 6 3 9 7 6 1 15Z" fill="#c19278" {...stroke}/>
 </Stage>
}
export const opinionPositiveArt={
 amazing:Amazing,delicious:Delicious,exciting:Exciting,fun:Fun,
 good:()=> <Shot variant="good"/>,great:()=> <Shot variant="great"/>,bad:()=> <Shot variant="bad"/>,
 incredible:Incredible,nice:Nice,outstanding:StandingOut,superb:Superb,
}

function AwfulWeather(){
 return <Stage bg="#cadace" floor="#9faba0" line={146}>
  <path d="M15 31q7-15 26-15 0-12 23-13t30 17q22-4 31 14h-107Z M172 42q8-19 28-18 4-14 27-15t33 20q23-4 30 13Z" fill="#8fa4a1"/>
  <path d="M35 56l-8 16m51-20-8 16m51-16-8 16m36-20-8 16m47 1-8 16m41-35-8 16m54 1-8 16m36 17-8 16m-244-14-8 16m253 5-8 16m-220-11-8 16" stroke="#6e9698" strokeWidth="2" strokeLinecap="round"/>
  <Actor x={120} y={103} scale={1.05} feel="worry" facing={-1} shirt="#647f87"/>
  <path d="M138 97l52-76" stroke={ink} strokeWidth="3" strokeLinecap="round" />
  <path d="M159 47q17-22 35-28 23 5 48 24Q216 38 200 30q-14 1-41 17Z" fill="#b88572" {...stroke}/>
  <path d="M199 31l11 22m-31-15-7 15m24-20-4 15" fill="none" stroke="#765f60" strokeWidth="1.8"/>
  <Arm d="M133 122Q144 120 146 87" x={146} y={87} shirt="#647f87"/>
  <ellipse cx="221" cy="157" rx="26" ry="5" fill="#abc3b8" stroke="#779a99" strokeWidth="2"/>
 </Stage>
}
function ConfusingSigns(){
 return <Stage bg="#e4ead7" floor="#bdb69a">
  <path d="M31 141Q48 118 92 108m183 31q-40-18-78-28" fill="none" stroke="#dcd2aa" strokeWidth="15"/>
  <path d="M157 131V45" stroke="#7a7663" strokeWidth="7" strokeLinecap="round"/>
  <path d="M154 60H77L63 72l14 12h77Z M159 82h73l14 11-14 12h-73Z" fill="#c0ae88" {...stroke}/>
  <path d="M94 78v-8l6-5 6 5v8Zm119 21v-8l6-5 6 5v8Z" fill="#718e88" {...stroke}/>
  <path d="M111 74h27m32 21h27" stroke="#e0cfa5" strokeWidth="2"/>
  <Actor x={102} y={122} scale={1.08} feel="worry" shirt="#85988a"/>
  <Arm d="M117 143Q134 130 125 109" x={125} y={109} shirt="#85988a"/>
  <path d="M92 77q2-10 11-7 9 3 0 11v5m1 6v1" fill="none" stroke="#ac7969" strokeWidth="2.5" strokeLinecap="round"/>
 </Stage>
}
function DisgustingTaste(){
 return <Stage bg="#eae5d1" floor="#b6a482">
  <Actor x={107} y={82} scale={1.23} feel="worry" shirt="#859f90"/>
  <path d="M64 144h207v17H64Z" fill="#bc9670" {...stroke}/>
  <ellipse cx="203" cy="136" rx="48" ry="13" fill="#e5dcc2" {...stroke}/>
  <path d="M173 132q-4-17 12-20 11-12 19-5 5-8 19-1 13 4 9 21-8 11-27 10-21 3-32-5Z" fill="#9a9e73" {...stroke}/>
  <path d="M184 124q12-14 17-11m1 17 14-10m-3-8 11-3" fill="none" stroke="#66766a" strokeWidth="2.2"/>
  <Arm d="M119 118Q124 92 136 84" x={136} y={84} shirt="#859f90"/>
  <Arm d="M98 129Q117 151 160 138" x={160} y={138} shirt="#859f90"/>
  <path d="M175 106q-8-10-3-18m48 3q9-9 3-18" fill="none" stroke="#92a17e" strokeWidth="2" strokeLinecap="round"/>
 </Stage>
}
function IrritatingDrip(){
 return <Stage bg="#d9dad0" floor="#acaca0" line={147}>
  <path d="M9 47h78v60H9z" fill="#788e92" {...stroke}/><path d="M10 52h76v53H10z" fill="#576e79"/><path d="M30 76q10 1 14-8-1 17-15 18q-11-3-9-13 4 4 10 3Z" fill="#edcf91"/>
  <path d="M218 83h51q12 0 13 11v10h-9V94h-55Z" fill="#9ba8a0" {...stroke}/><path d="M246 77h16m-8 1v6" stroke={ink} strokeWidth="4" strokeLinecap="round"/>
  <path d="M277 111q-10 14 0 20 9-5 0-20Z" fill="#7ca5ac" {...stroke}/>
  <path d="M240 142q29-5 52 0l-4 9h-43Z" fill="#8caaa3" {...stroke}/><ellipse cx="276" cy="142" rx="11" ry="3" fill="none" stroke="#507f8c" strokeWidth="1.4"/>
  <path d="M40 142h150v15H40Z" fill="#967d73" {...stroke}/><path d="M43 126h143v22H43Z" fill="#baa58e" {...stroke}/>
  <path d="M51 126q10-15 37-8l9 10Z" fill="#f0ddbc" {...stroke}/>
  <Actor x={106} y={108} scale={.66} feel="worry" facing={-1} shirt="#828d88"/>
  <path d="M68 132q52-24 72-5l48-1v21H69Z" fill="#8ca8a1" {...stroke}/>
  <path d="M183 97l16-2m-19 10 17 0m-20 9 13 3" fill="none" stroke="#b97d68" strokeWidth="1.8" strokeLinecap="round"/>
 </Stage>
}
function NastyRemark(){
 return <Stage bg="#eadfcd" floor="#bca286">
  <Actor x={78} y={111} scale={1.25} feel="angry" shirt="#aa816d"/>
  <Actor x={225} y={114} scale={1.12} facing={-1} feel="worry" shirt="#80958c" skin="#a57562"/>
  <path d="M97 73V44q0-17 19-17h76q19 0 19 17v19q0 15-17 15h-67l-24 15 3-15Z" fill="#eedfc3" {...stroke}/>
  <path d="M132 51l10 7 9-12 13 11 13-11 10 8" fill="none" stroke="#b87a6a" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round"/>
  <Arm d="M98 140Q117 143 138 127" x={138} y={127} shirt="#aa816d"/>
  <Arm d="M211 140Q192 129 190 116" x={190} y={116} shirt="#80958c" skin="#a57562"/>
 </Stage>
}
function UnpleasantSeat(){
 return <Stage bg="#dce3d2" floor="#aaa88b" line={139}>
  <path d="M17 41l-5 11m29-7-5 10m28-13-5 11m27-9-5 10m137-15-6 11m28-13-5 11m31-9-5 9m31-12-5 11" stroke="#8aa6a3" strokeWidth="1.9" strokeLinecap="round"/>
  <path d="M49 111h205v14H49Z M43 135h217v12H43Z" fill="#ad8b6f" {...stroke}/>
  <path d="M58 147l-4 20m196-19 6 19" stroke={ink} strokeWidth="4" strokeLinecap="round"/>
  <ellipse cx="78" cy="138" rx="22" ry="4" fill="#8aaba4"/><ellipse cx="226" cy="138" rx="21" ry="4" fill="#8aaba4"/>
  <Actor x={150} y={109} scale={.99} feel="worry" shirt="#6c8c89"/>
  <path d="M129 144q18-8 31 0l13 15-10 20h-13l7-18-14-7-2 17h-12z" fill="#727680" {...stroke}/>
  <Arm d="M163 137Q179 152 184 134" x={184} y={134} shirt="#6c8c89"/>
  <path d="M133 64l-3 7m43-7 3 7m-55 9-3 6m71-5 3 6" stroke="#84a4a4" strokeWidth="2.3" strokeLinecap="round"/>
 </Stage>
}
function Grateful(){
 return <Stage bg="#e7e9d4" floor="#b0a989">
  <Actor x={69} y={109} scale={1.05} feel="smile" shirt="#8f9f83" skin="#a77159"/>
  <Actor x={232} y={111} scale={1.12} facing={-1} feel="calm" shirt="#6d9290"/>
  <path d="M111 113q13-28 42-30 26 3 38 30-13-9-27 0-12-8-25 0-12-8-28 0Z" fill="#c19073" {...stroke}/>
  <path d="M153 112v35q-3 8-11 4" fill="none" stroke={ink} strokeWidth="2.1" strokeLinecap="round"/>
  <Arm d="M88 136Q108 149 146 136" x={146} y={136} shirt="#8f9f83" skin="#a77159"/>
  <Arm d="M217 139Q195 159 155 142" x={155} y={142} shirt="#6d9290"/>
  <path d="M213 139q7-14 11-18" stroke="#394f53" strokeWidth="8" strokeLinecap="round"/><path d="M213 139q7-14 11-18" stroke="#d9a07d" strokeWidth="5.4" strokeLinecap="round"/>
  <path d="M55 55l-7 10m28-20-7 10m172-8-7 10m27-1-7 10" stroke="#7d9f9d" strokeWidth="2" strokeLinecap="round"/>
 </Stage>
}
function Important(){
 return <Stage bg="#e7e7d6" floor="#b7a084">
  <path d="M91 84h122q25 0 25 28v54H64v-54q0-28 27-28Z" fill="#94a596" {...stroke}/>
  <path d="M69 111Q82 92 95 90h114q21 0 24 22l-17 39H80Z" fill="#c4c1a1" {...stroke}/>
  <path d="M85 100h32l8 16-20 18-24-8Z" fill="#b48d6f" {...stroke}/>
  <path d="M187 96h32l5 23-16 17-24-9Z" fill="#ad9287" {...stroke}/>
  <path d="M129 76l56-6 7 66-54 6Z" fill="#758d89" {...stroke}/>
  <circle cx="160" cy="104" r="13" fill="none" stroke="#e8ca99" strokeWidth="2"/>
  <path d="M148 104h24m-12-12q-9 12 0 24q9-12 0-24m-13 30 27-2" fill="none" stroke="#e8ca99" strokeWidth="1.5"/>
  <path d="M128 31q21 7 27 31" fill="none" stroke="#9d746b" strokeWidth="19" strokeLinecap="round"/>
  <path d="M139 37q10 11 16 23l7 13" fill="none" stroke={ink} strokeWidth="12" strokeLinecap="round"/>
  <path d="M139 37q10 11 16 23l7 13" fill="none" stroke="#d9a07d" strokeWidth="8" strokeLinecap="round"/>
  <path d="M151 68l7 11m15-6 11-5" fill="none" stroke="#d9a07d" strokeWidth="5.3" strokeLinecap="round"/>
 </Stage>
}
function RespectableResult(){
 return <Stage bg="#e7e8d3" floor="#c3ac86">
  <Actor x={78} y={113} scale={1.07} feel="smile" shirt="#70958b"/>
  <Actor x={242} y={116} scale={1.03} feel="smile" facing={-1} shirt="#b48573" skin="#a97961"/>
  <rect x="104" y="40" width="102" height="91" rx="4" fill="#eee3c7" {...stroke}/>
  <path d="M115 63h26m-26 11h38m-38 37h67m-67 6h52" fill="none" stroke="#a8ab94" strokeWidth="2" strokeLinecap="round"/>
  <text x="160" y="98" fill="#547b6f" fontSize="23" textAnchor="middle" fontWeight="700">82 / 100</text>
  <Arm d="M92 139Q108 151 116 123" x={116} y={123} shirt="#70958b"/>
  <Arm d="M226 137Q205 131 199 113" x={199} y={113} shirt="#b48573" skin="#a97961"/>
 </Stage>
}
function ShockingNews(){
 return <Stage bg="#e1e4d3" floor="#b6a68b">
  <rect x="13" y="30" width="74" height="67" rx="4" fill="#b5c6ac" {...stroke}/><path d="M50 30v67m-37-33h74" stroke="#d4d6b7" strokeWidth="2"/>
  <Actor x={128} y={82} scale={1.4} shirt="#788983" feel="wow" skin="#aa775c"/>
  <path d="M48 141h248v17H48Z" fill="#bb9874" {...stroke}/>
  <g transform="rotate(-7 221 106)">
   <rect x="200" y="70" width="44" height="70" rx="5" fill="#697a80" {...stroke}/>
   <rect x="204" y="75" width="36" height="55" rx="2" fill="#ead7b8"/>
   <path d="M208 102v-8l9-7 8 7v9h-6l-1-7-4 0-1 6Zm19 0 2-14-5 3" fill="#be8a75" stroke="#956f63" strokeWidth="1.3" />
   <path d="M208 112h25m-25 6h20m-20 6h15" fill="none" stroke="#aa7d6c" strokeWidth="1.7" strokeLinecap="round"/>
  </g>
  <Arm d="M143 126Q174 153 207 117" x={207} y={117} shirt="#788983" skin="#aa775c"/>
  <path d="M135 42l-4-10m11 10 5-10m2 16 10-4" fill="none" stroke="#b78c73" strokeWidth="2.3" strokeLinecap="round"/>
 </Stage>
}
function Comfortable(){
 return <Stage bg="#e7e9d4" floor="#b9a684">
  <path d="M219 54h22l14 30h-50Z" fill="#d8b379" {...stroke}/>
  <path d="M230 83v61m-19 5h37" fill="none" stroke="#92846e" strokeWidth="4" strokeLinecap="round"/>
  <path d="M60 75q0-24 27-24h68q29 0 29 24v61H60Z" fill="#8ca89b" {...stroke}/>
  <path d="M59 120q-17 1-14 15l9 25h138l8-25q2-12-14-14l-28 15H82Z" fill="#71988d" {...stroke}/>
  <path d="M68 157l-5 15m113-15 5 15" stroke="#776b60" strokeWidth="4" strokeLinecap="round"/>
  <Actor x={116} y={94} scale={1.09} feel="calm" facing={-1} shirt="#b88975"/>
  <path d="M106 149q32-16 59-11l19 14 40 3 13 11h-56l-28-12-23 2Z" fill="#758389" {...stroke}/>
  <path d="M80 117q6-9 19-3 11 5 6 24l-25 5Z" fill="#d4ba83" {...stroke}/>
  <Arm d="M131 123Q137 144 157 141" x={157} y={141} shirt="#b88975"/>
 </Stage>
}
function Flashlight({dead}){
 return <Stage bg="#d5d9cf" floor="#a79c84" line={139}>
  <path d="M141 95q-8-19 10-22h99q19 0 19 26v34H140Z" fill="#8ca199" {...stroke}/>
  <path d="M142 119h125v14H142Z" fill="#7f968d" {...stroke}/>
  <path d="M151 133v9m111-9v9" stroke="#766e67" strokeWidth="4" strokeLinecap="round"/>
  <Actor x={74} y={105} scale={.82} feel={dead?'worry':'smile'} shirt="#80968a"/>
  <path d="M120 128l27-6 1 11-27 6-10-4Z" fill="#6a7980" {...stroke}/>
  <path d="M145 121l6-1v14l-6 1Z" fill={dead?'#808582':'#e3cc8f'} {...stroke}/>
  {!dead&&<path d="M152 121l83 15v14l-84-16Z" fill="#f4dfa77f"/>}
  <Arm d="M86 133Q102 150 124 132" x={124} y={132} shirt="#80968a"/>
  {dead?<path d="M156 124l11 7m-1-8-9 9" fill="none" stroke="#b17d69" strokeWidth="2.3" strokeLinecap="round"/>:
   <path d="M206 141q-6-5 1-8 6 0 5 5l10 3 4-3 3 2-5 5-13-4z" fill="#d1ac74" {...stroke}/>}
 </Stage>
}
function WorthTheWalk(){
 return <Stage bg="#e5e8d3" floor="#b1b69a" line={152}>
  <path d="M7 139L68 51l48 50 19-19 27 56H7Z" fill="#95a392" {...stroke}/>
  <path d="M51 76l17-25 21 23-14-4-11 5-6-6Z" fill="#f3e8c9"/>
  <path d="M29 151q18-15 27-25t31-6q20 0 30-19" fill="none" stroke="#ccbb91" strokeWidth="9" strokeLinecap="round"/>
  <path d="M151 21v155" stroke="#c2b59b" strokeWidth="2" strokeDasharray="4 5"/>
  <path d="M170 137l32-38 24 22 17-23 44 43Z" fill="#799a94"/>
  <path d="M179 149q33-22 90-5l21 17H177Z" fill="#a6beb0"/>
  <circle cx="250" cy="70" r="21" fill="#e6c18b"/>
  <path d="M69 143l-9 21m20-17 5 18m98-19-5 18m17-19 6 20" stroke="#5b6872" strokeWidth="5" strokeLinecap="round"/>
  <Actor x={78} y={116} scale={.58} feel="worry" shirt="#749385"/>
  <path d="M62 124l-7 15 12 4 3-12Z" fill="#a78268" {...stroke}/>
  <Actor x={189} y={116} scale={.54} feel="calm" shirt="#749385"/>
  <path d="M175 127l-4 13 9 2 3-12Z" fill="#a78268" {...stroke}/>
  <path d="M112 71q39-15 73 1m-9-8 9 8-10 2" fill="none" stroke="#b68368" strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round"/>
 </Stage>
}
export const opinionOtherArt={
 awful:AwfulWeather,confusing:ConfusingSigns,disgusting:DisgustingTaste,irritating:IrritatingDrip,
 nasty:NastyRemark,unpleasant:UnpleasantSeat,grateful:Grateful,important:Important,respectable:RespectableResult,
 shocking:ShockingNews,comfortable:Comfortable,useful:()=> <Flashlight/>,useless:()=> <Flashlight dead/>, 'worth it':WorthTheWalk
}
