import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'
const ink='#46555e',skin='#d6a07e',deep='#a57362',brown='#56605e',rust='#ad7867',moss='#839d8e',tan='#c8ac87',bg='#e8e8d7'
const st={stroke:ink,strokeWidth:2,strokeLinejoin:'round',strokeLinecap:'round'}
const d=(...data)=>data.join(' ')
function Person({x,y,s=1,face='kind',flip=false,shirt=moss,tone=skin}){
 return <g transform={d('translate(',x,y,') scale(',flip?-s:s,s,')')}>
  <path d="M-28 49q1-26 15-36h17q15 3 23 36Z" fill={shirt} {...st}/>
  <path d="M-9 4h12v15q-5 6-12 0Z" fill={tone} {...st}/>
  <path d="M-21-14q4-16 20-15 16 0 19 14l6 11-6 3q-4 17-15 18-17 0-22-14Z" fill={tone} {...st}/>
  <path d="M-21 2q-10-14-4-23 6-15 25-13 16 1 20 16-11-6-24-11-5 13-17 20Z" fill="#534651" {...st}/>
  <path d={face==='worried'?'M2-12l9-3m-8 19q4-5 9-2':face==='firm'?'M2-14l9 2m-7 17h7':'M2-13q4-3 9-1'} fill="none" stroke={ink} strokeWidth="1.6" strokeLinecap="round"/>
  <path d={face==='wink'?'M2-7q4 4 8 0':'M6-7h2'} fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round"/>
  {face==='surprise'?<ellipse cx="8" cy="5" rx="4.4" ry="5.1" fill="#795356"/>:
   face==='kind'||face==='wink'?<path d="M3 4q5 5 10-2" fill="none" stroke="#8d5c5a" strokeWidth="1.6" strokeLinecap="round"/>:null}
 </g>
}
function Hand({arm,x,y,color=moss,tone=skin}){
 return <g><path d={arm} fill="none" stroke={ink} strokeWidth="11" strokeLinecap="round"/>
 <path d={arm} fill="none" stroke={color} strokeWidth="7.4" strokeLinecap="round"/>
 <ellipse cx={x} cy={y} rx="5.3" ry="4.8" fill={tone} stroke={ink} strokeWidth="1.3"/></g>
}
function Stage({children,ground=144,back=bg}){
 return <VocabSvgCanvas bg={back}>
  <path d={d('M0',ground,'H304V192H0Z')} fill="#b7ad92"/>
  <path d={d('M0',ground,'H304')} stroke="#9c9b86" strokeWidth="2"/>{children}
 </VocabSvgCanvas>
}
const table=(x=37,y=136,w=230)=><g><rect x={x} y={y} width={w} height="12" rx="4" fill={tan} {...st}/><path d={d('M',x+9,y+11,'v31M',x+w-10,y+11,'v31')} stroke="#8c7563" strokeWidth="3.5" strokeLinecap="round"/></g>
function Talk({type,x,y,color='#efe1bd',larger=false}){
 const width=larger?60:38
 const p=d('M',x,y,'h',width,'q10 0 10 10v14q0 9-10 9H',x+19,'l-11 10 2-10h-11q-10 0-10-9V',y+10,'q0-10 11-10Z')
 return <g><path d={p} fill={color} {...st}/>
  {type==='rumor'?<path d={d('M',x+5,y+11,'h28m-28 5h21m-21 6h25')} fill="none" stroke="#a18a72" strokeWidth="1.9" strokeLinecap="round"/>:
   type==='!? '?<path d={d('M',x+7,y+12,'q7-7 15 0 3 5-7 10m0 3v2')} fill="none" stroke={rust} strokeWidth="2.2" strokeLinecap="round"/>:
   <path d={d('M',x+6,y+11,'h',larger?41:25,'m',larger?-41:-25,'6h',larger?35:19,'m',larger?-35:-19,'6h',larger?31:25)} fill="none" stroke="#9f8f75" strokeWidth="1.8" strokeLinecap="round"/>}
 </g>
}
function FenceChoice(){
 return <Stage back="#e8e9d7"><Person x={154} y={124} s={.99} face="worried"/>
  <path d="M18 38h92v63H18Zm178 0h90v63h-90z" fill="#eee0bc" {...st}/>
  <path d="M30 82l15-26 14 19 13-12 21 21H30Z" fill="#839e90" {...st}/>
  <path d="M214 84v-24h54v24Zm11-24v-8h31v8m-29 8h5m18 0h5" fill="#bd9580" {...st}/>
  <path d="M127 99q-14-15-38-14m88 14q14-14 39-14m-118-5-9 5 9 7m108-12 10 5-10 7" fill="none" stroke={rust} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
  <Hand arm="M166 141Q179 134 170 123" x={170} y={123}/>
 </Stage>
}
function ColdFeet(){
 return <Stage back="#e4e5d5">
  <path d="M143 27h124v72H143z" fill="#d3d8bc" {...st}/><path d="M161 50h86m-86 9h42m-24 26 20-13 16 4 18-9" fill="none" stroke="#899f8f" strokeWidth="2"/>
  <path d="M188 103h54l-4 46h-43Z" fill="#b19771" {...st}/><path d="M196 107h36v34h-36Z" fill="#c4aa82" />
  <Person x={109} y={112} s={1} face="worried" shirt="#909e8e"/>
  <path d="M126 124l22-6 5 27-22 5Z" fill="#f0dfbd" {...st}/>
  <Hand arm="M119 139L134 136" x={134} y={136} color="#909e8e"/>
  <Hand arm="M109 141Q113 150 144 142" x={144} y={142} color="#909e8e"/>
  <path d="M93 159q-13 2-27-7m8-4-8 4 7 7" fill="none" stroke="#a98170" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M196 169q0-10 12-10t11 10zm26 0q0-10 11-10t11 10zm26 0q0-10 10-10t10 10Z" fill="#817a78" {...st}/>
 </Stage>
}
function FaceTheMusic(){
 return <Stage><Person x={80} y={106} face="worried"/><Person x={236} y={108} face="firm" flip shirt="#bc9278" tone={deep}/>
  {table(39,140,226)}
  <path d="M129 139l17-16-3-15h23l-3 19 12 10-18 3-4-10-7 4-3 6Z" fill="#9ba99a" {...st}/>
  <path d="M131 124l8 3m22 2 14-7m-19-16-6-10" fill="none" stroke="#a77762" strokeWidth="1.8"/>
  <Hand arm="M98 128Q110 127 132 120" x={132} y={120}/>
  <Hand arm="M216 134Q202 147 181 137" x={181} y={137} color="#bc9278" tone={deep}/>
  <Talk x={108} y={36} type="rumor"/>
 </Stage>
}
function EasyPuzzle(){
 return <Stage back="#e9e6cf">
  <Person x={92} y={100} s={1.13} face="kind" tone={deep}/>
  {table(62,140,211)}
  <rect x="139" y="110" width="104" height="34" rx="4" fill="#cfbb8d" {...st}/>
  <rect x="147" y="117" width="21" height="19" rx="2" fill="#86a293" {...st}/>
  <ellipse cx="188" cy="126" rx="11" ry="10" fill="#be9079" {...st}/>
  <path d="M211 136l12-19 12 19Z" fill="#a99f7c" {...st}/>
  <path d="M210 117l12-19 12 19Z" fill="#a9b79c" {...st}/>
  <Hand arm="M109 124Q149 146 218 103" x={218} y={103} tone={deep}/>
 </Stage>
}
function KindHeart(){
 return <Stage back="#e6ead8">
  <path d="M24 133h256M24 166h252" fill="none" stroke="#dac8a2" strokeWidth="2"/>
  <Person x={75} y={110} face="kind" shirt="#7c9990" tone={deep}/>
  <Person x={228} y={113} face="kind" flip shirt="#ba8d75"/>
  <path d="M126 145l10-25h29l16 25-10 19h-36Z" fill="#bd9f77" {...st}/>
  <circle cx="132" cy="126" r="7" fill="#d69662" {...st}/><circle cx="170" cy="145" r="7" fill="#d69662" {...st}/><circle cx="186" cy="157" r="7" fill="#d69662" {...st}/>
  <Hand arm="M93 136Q118 148 153 150" x={153} y={150} color="#7c9990" tone={deep}/>
  <Hand arm="M213 137Q199 150 183 147" x={183} y={147} color="#ba8d75"/>
  <circle cx="152" cy="146" r="6.4" fill="#d69662" {...st}/>
 </Stage>
}
function FallingInLove(){
 return <Stage back="#e8e6d2">
  <path d="M28 120q45-37 97-15T276 98v46H25Z" fill="#aebda1"/>
  <Person x={91} y={101} s={1.25} face="kind" shirt="#8da095"/>
  <Person x={217} y={101} s={1.2} face="kind" flip shirt="#b98b79" tone={deep}/>
  <Hand arm="M108 132Q134 150 149 130" x={149} y={130} color="#8da095"/>
  <Hand arm="M201 130Q183 148 158 130" x={158} y={130} color="#b98b79" tone={deep}/>
  <path d="M153 76q-25-19-16-27 6-8 16 2 8-10 16-3 8 10-16 28Z" fill="#b98074" stroke="#936c63" strokeWidth="1.6"/>
  <path d="M41 154h222" stroke="#e2d2aa" strokeWidth="2"/>
 </Stage>
}
function PrinterJam(){
 return <Stage back="#e7e7d3">
  {table(83,133,188)}
  <Person x={67} y={101} face="worried" shirt="#8a9c8f"/>
  <rect x="144" y="85" width="107" height="48" rx="6" fill="#849e94" {...st}/>
  <path d="M162 85V61h64v24" fill="#d9cfac" {...st}/>
  <path d="M158 115h84m-75 6 8 17 16-5 13 9 8-21Z" fill="#efe0b9" {...st}/>
  <path d="M178 141l7-6 10 5m-30-35 8-3 4 2" fill="none" stroke="#a6806c" strokeWidth="1.5"/>
  <Hand arm="M78 127Q109 153 167 133" x={167} y={133} color="#8a9c8f"/>
  <path d="M179 107l7-7 7 7-7 7Z" fill="#b77e6a" {...st}/>
  <path d="M186 104v4m0 2v1" stroke="#f2e3c0" strokeWidth="1.3" strokeLinecap="round"/>
 </Stage>
}
function Teasing(){
 return <Stage>
  <Person x={86} y={106} face="wink" s={1.13} shirt="#b98e77"/>
  <Person x={213} y={111} face="surprise" s={1.13} flip tone={deep}/>
  <path d="M99 50q0-12 13-12h81q13 0 13 12v21q0 11-13 11h-55l-21 12 6-12h-11q-13 0-13-11z" fill="#efe2bf" {...st}/>
  <path d="M132 69h41l-7 8h-27Z" fill="#ad806a" {...st}/>
  <path d="M150 69V50l-14 14h14m2-15 14 14h-14" fill="#8ea692" {...st}/>
  <Hand arm="M104 137Q123 146 140 130" x={140} y={130} color="#b98e77"/>
  <path d="M223 55q5-11 14-4 6 5-1 10l-4 4v3m0 5v1" stroke={rust} strokeWidth="2.2" strokeLinecap="round" fill="none"/>
 </Stage>
}
function RumorChain(){
 return <Stage back="#e6ead7">
  <Person x={55} y={115} s={.88} shirt="#a98c76"/>
  <Person x={133} y={113} s={.88} shirt="#869b88" tone={deep}/>
  <Person x={245} y={111} s={.95} flip face="surprise" shirt="#909ba0" />
  <Hand arm="M70 139Q76 126 79 112" x={79} y={112} color="#a98c76"/>
  <Hand arm="M145 139Q157 127 160 110" x={160} y={110} color="#869b88" tone={deep}/>
  <path d="M67 75q48-44 80-2m1 5q58-53 92 8" fill="none" stroke={rust} strokeWidth="2" strokeDasharray="3 5"/>
  <path d="M138 67l9 6-11 1m96 5 8 7-10 0" fill="none" stroke={rust} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
 </Stage>
}
function RightDiagnosis(){
 return <Stage>
  <Person x={60} y={116} s={.86} shirt="#79a095"/>
  <Person x={249} y={113} s={.83} flip face="surprise" tone={deep}/>
  <rect x="86" y="25" width="134" height="86" rx="7" fill="#eddec0" {...st}/>
  <circle cx="112" cy="79" r="17" fill="none" {...st}/><circle cx="191" cy="79" r="17" fill="none" {...st}/>
  <path d="M112 79l25-38h20l-11 12 20 29 20-27 5 24m-79 0h54m-29-38 29 41" fill="none" {...st}/>
  <path d="M160 84q11 11 24-5" fill="none" stroke={rust} strokeWidth="2.5" strokeDasharray="2 3"/>
  <ellipse cx="173" cy="85" rx="20" ry="13" stroke={rust} strokeWidth="2" fill="none"/>
  <Hand arm="M70 138Q107 142 158 99" x={158} y={99} color="#79a095"/>
 </Stage>
}
function SurpriseSecret({spill=false}){
 return <Stage back="#e8e7d5">
  <path d="M0 25q151 57 304 0" fill="none" stroke="#889c86" strokeWidth="1.4"/>
  <path d="M24 34l9 19 11-14m23 4 11 17 12-13m20 1 11 18 15-15m31 0 11 15 12-15" fill="#b8856c" stroke="#a27766" strokeWidth="1.2"/>
  <Person x={64} y={114} s={1.02} face={spill?'firm':'surprise'} shirt="#879c8d" tone={deep}/>
  <Person x={252} y={112} s={1.1} face="surprise" flip shirt="#b98b75"/>
  <path d="M94 132h98v13H94Z" fill="#ad8e73" {...st}/>
  <path d="M126 107h39v25h-39Zm-6-5h50v8h-50Z" fill="#c19775" {...st}/>
  <path d="M144 102q-14-3-13-10 7-7 14 8 7-14 13-8 5 7-13 10v29" fill="none" stroke={rust} strokeWidth="2.6" strokeLinecap="round"/>
  {spill?<Hand arm="M76 137Q104 151 129 122" x={129} y={122} color="#879c8d" tone={deep}/>:
   <Hand arm="M82 136Q93 125 82 111" x={82} y={111} color="#879c8d" tone={deep}/>}
  <Talk x={175} y={57} type={spill?'rumor':'!? '}/>
 </Stage>
}
function AlertAtWork(){
 return <Stage>
  <Person x={76} y={113} s={1.05} face="firm" shirt="#76998e" tone={deep}/>
  <rect x="119" y="33" width="159" height="88" rx="6" fill="#eadbb8" {...st}/>
  <path d="M119 55h159m-128 0v66m32-66v66m32-66v66m32-66v66m-127-44h159m-159 23h159" stroke="#a0a998" strokeWidth="1.5"/>
  <path d="M156 80h51v15h-51Z M183 83h54v9h-54Z" fill="#b48a73" {...st}/>
  <rect x="243" y="106" width="29" height="7" rx="2" fill="#7eaa91"/>
  <path d="M212 92q16 22 34 18" fill="none" stroke={rust} strokeWidth="2.1" strokeLinecap="round"/>
  <Hand arm="M92 138Q131 153 174 93" x={174} y={93} color="#76998e" tone={deep}/>
 </Stage>
}
function CheckingClaim(){
 return <Stage back="#e7e8d2">
  <Person x={104} y={105} s={1.12} face="worried" shirt="#849c8c"/>
  {table(67,143,204)}
  <g transform="rotate(-8 168 125)"><rect x="151" y="105" width="35" height="39" rx="4" fill="#b4b8a0" {...st}/>
   <path d="M157 112h23m-23 5h18m-18 6h20m-20 6h14" stroke="#6f8178" strokeWidth="1.4"/></g>
  <path d="M200 108h45v34h-45Z" fill="#efe0be" {...st}/>
  <path d="M208 117h27m-27 6h23m-23 8h28" stroke="#a8987a" strokeWidth="1.5"/>
  <Hand arm="M123 129Q139 145 162 125" x={162} y={125} color="#849c8c"/>
  <path d="M197 86l8-4m-7 10 12-1m-12 8 8 3" stroke="#b5856c" strokeWidth="2" strokeLinecap="round"/>
 </Stage>
}
export const idiomContextArt={
 'be on the fence / on the fence / sit on the fence':FenceChoice,
 'cold feet / get cold feet':ColdFeet,
 'face the music':FaceTheMusic,'piece of cake':EasyPuzzle,
 'have a heart of gold / heart of gold':KindHeart,'head over heels':FallingInLove,
 'pain in the neck':PrinterJam,'pulling your leg':Teasing,
 'hear something on the grapevine':RumorChain,'hit the nail on the head':RightDiagnosis,
 'let the cat out of the bag':()=> <SurpriseSecret/>,'on the ball':AlertAtWork,
 'take something with a pinch of salt':CheckingClaim,'spill the beans':()=> <SurpriseSecret spill/>,
}

function RushedShortcut(){
 return <Stage>
  {table(43,134,214)}
  <Person x={77} y={107} s={.91} face="firm" shirt="#8a9c8b"/>
  <path d="M140 70h64v62h-64Z" fill="#e6d3a9" {...st}/>
  <path d="M149 82h8v8h-8Zm0 17h8v8h-8Zm0 17h8v8h-8Z" fill="none" {...st}/>
  <path d="M150 86l3 3 8-10m-1 21 5 4m-5 13 5 4m3-36h24m-23 19h24m-23 17h22" fill="none" stroke={rust} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  <path d="M216 124l3-25h17l-3 25Z" fill="#b79076" {...st}/><path d="M218 121h18m-18-18 12 9" stroke="#e4c39a" strokeWidth="1.8"/>
  <Hand arm="M92 128Q117 143 144 115" x={144} y={115} color="#8a9c8b"/>
  <path d="M208 88q20-13 35-1m-9-9 9 9-10 3" fill="none" stroke={rust} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
 </Stage>
}
function DoneToday(){
 return <Stage>
  <rect x="183" y="42" width="94" height="75" rx="3" fill="#d1b78e" {...st}/>
  <path d="M187 98q14-17 29-9 24 12 57-3v25h-86Z" fill="#8fa095"/>
  <path d="M228 88q-2-16 14-18 15 4 13 17" fill="#e0b179"/>
  <Person x={104} y={101} s={1.14} face="kind" shirt="#7e978b"/>
  {table(45,143,216)}
  <path d="M132 132l72-13 13 21-73 3Z" fill="#a1947b" {...st}/>
  <path d="M141 128l54-38 18 27-64 25Z" fill="#bcc6a9" {...st}/>
  <Hand arm="M120 125Q146 126 172 109" x={172} y={109} color="#7e978b"/>
  <path d="M68 144h19m-24 3h31" stroke="#a17462" strokeWidth="2" strokeLinecap="round"/>
 </Stage>
}
function RareVisit(){
 return <Stage back="#e4e9d2">
  <path d="M18 43h130v93H18Z" fill="#eee0bc" {...st}/>
  <path d="M18 67h130m-130 17h130m-130 17h130m-130 17h130m-112-51v69m19-69v69m19-69v69m19-69v69m19-69v69m18-69v69" stroke="#a1ab93" strokeWidth="1.4"/>
  <path d="M124 120v15h17v-15Z" fill="#bc806b" {...st}/>
  <path d="M128 124h10l-1 4h-8Z" fill="#eed1a1"/>
  <path d="M36 51h32m15 0h29" stroke="#879f8b" strokeWidth="2.2" strokeLinecap="round"/>
  <path d="M150 123q25-44 52-49m-12 0h12l-6 10" fill="none" stroke={rust} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"/>
  <Person x={225} y={108} s={.92} face="smile" flip shirt="#b58b73"/>
  <path d="M195 136h-31v23h33Zm-25-5h20v7h-20Z" fill="#9a806b" {...st}/>
  <Hand arm="M213 132Q206 142 189 135" x={189} y={135} color="#b58b73"/>
 </Stage>
}
function TeacherFavorite(){
 return <Stage>
  <path d="M83 23h167v63H83Z" fill="#8aab91" {...st}/>
  <path d="M96 39h52m-52 9h29m67 15 17-23 16 23Z" fill="none" stroke="#d7d9b6" strokeWidth="2"/>
  <Person x={225} y={94} s={.98} flip shirt="#b58873" tone={deep}/>
  <Person x={145} y={128} s={.75} face="kind" shirt="#8a9c88"/>
  <Person x={57} y={132} s={.71} face="worried" shirt="#909a95" tone={deep}/>
  <Person x={83} y={119} s={.68} face="firm" shirt="#b19b81"/>
  <path d="M111 151h68v10h-68zm-81 1h62v9H30Z" fill="#c0946c" {...st}/>
  <path d="M142 115l4 7 8 2-6 6 1 8-7-4-7 4 1-8-6-6 8-2Z" fill="#d0a468" {...st}/>
  <Hand arm="M209 119Q195 134 157 124" x={157} y={124} color="#b58873" tone={deep}/>
 </Stage>
}
function BreakTheSilence(){
 return <Stage back="#e7e7d2">
  <path d="M31 114h46v28H31Zm184 0h49v28h-49Z" fill="#aaad91" {...st}/>
  <Person x={69} y={116} s={1.04} face="kind" shirt="#8aa08d"/>
  <Person x={236} y={116} s={1.05} face="kind" flip tone={deep} shirt="#b68772"/>
  {table(91,142,120)}
  <path d="M167 110h21v30h-21Z" fill="#d3ab7c" {...st}/>
  <path d="M187 116q13-2 9 9-3 4-9 3" fill="none" stroke={ink} strokeWidth="2"/>
  <Hand arm="M86 141Q118 149 166 129" x={166} y={129} color="#8aa08d"/>
  <Talk x={92} y={47} type="rumor"/>
  <Talk x={178} y={58} color="#dfdfbc" type="rumor"/>
 </Stage>
}
function WatchThePot(){
 return <Stage back="#e7e7d1">
  <path d="M24 30h88v52H24z" fill="#c3caad" {...st}/>
  <path d="M68 30v52m-44-26h88" stroke="#dfe0bc" strokeWidth="2"/>
  <Person x={98} y={101} s={1.11} face="firm" shirt="#849d8e" tone={deep}/>
  {table(55,143,206)}
  <path d="M160 121h62l-5 22h-54Z" fill="#a98172" {...st}/>
  <path d="M157 123h65m-5 4h14m-74 0h-9m40-6v-5h8v5" fill="none" {...st}/>
  <path d="M181 109q-6-8 0-15m20 14q-7-6 0-15" fill="none" stroke="#9caa91" strokeWidth="2" strokeLinecap="round"/>
  <path d="M117 95q23-11 44-1" fill="none" stroke="#8e8974" strokeWidth="1.65" strokeDasharray="3 4"/>
 </Stage>
}
function TooMuchParty(){
 return <Stage>
  <path d="M11 25q151 62 281 0" fill="none" stroke="#899e87" strokeWidth="2"/>
  <path d="M26 32l14 24 14-14m22 6 13 23 18-18m18 2 13 20 16-22m15 1 18 20 13-23m19-8 17 17 12-24" fill="#bd9275" stroke={rust} strokeWidth="1.2"/>
  <Person x={59} y={104} face="surprise" s={1.08} shirt="#7f9b8d"/>
  {table(86,143,190)}
  <path d="M131 131h91v12h-91Zm10-18h70v18h-70Zm11-19h47v19h-47Zm12-16h25v16h-25Z" fill="#d7ae83" {...st}/>
  <path d="M162 83v-10h7v10M177 80V64h5v16m7 0V69h5v11m-55 44h74m-58-19h35" stroke="#a47566" strokeWidth="2" strokeLinecap="round"/>
  <path d="M204 42h8m-4-4v8m30 25h10m-5-5v10m-29 16h8m-4-4v8" stroke="#a8856b" strokeWidth="1.7" strokeLinecap="round"/>
 </Stage>
}
function FeelingSick(){
 return <Stage back="#e4e8d6">
  <path d="M182 26h99v63h-99Z" fill="#c1c9ac" {...st}/>
  <path d="M182 54h99m-50-28v63" stroke="#e1debd" strokeWidth="2.4"/>
  <path d="M45 75q0-16 20-16h69q22 0 22 17v64H45Z" fill="#829e8f" {...st}/>
  <Person x={92} y={106} face="worried" shirt="#87a294"/>
  <path d="M43 127q37-1 63 2l42-6 20 30H44Z" fill="#a5b7a4" {...st}/>
  <Hand arm="M117 133Q113 118 111 107" x={111} y={107} color="#87a294"/>
  <path d="M112 109l18 5" stroke="#7f8e8a" strokeWidth="2.8" strokeLinecap="round"/>
  <path d="M199 124h48v15h-48Zm5-13h37v13h-37Z" fill="#ae9575" {...st}/>
  <path d="M212 106q7-11 14-5l8-1-2 10h-22Z" fill="#eee4c8" {...st}/>
 </Stage>
}
function RelaxWithFriends(){
 return <Stage>
  <path d="M40 104q-4-17 17-20h193q20 0 20 20v46H41Z" fill="#a0ad8e" {...st}/>
  <path d="M34 133q1-10 20-10h197q18 0 21 10l-7 29H42Z" fill="#8e9f85" {...st}/>
  <Person x={89} y={116} s={.94} face="kind" shirt="#b48470"/>
  <Person x={175} y={112} s={.98} face="wink" flip tone={deep} shirt="#819795"/>
  <Person x={235} y={122} s={.82} face="kind" flip shirt="#9b9c83"/>
  <path d="M53 151h181l-18 19H68Z" fill="#c4a27b" {...st}/>
  <path d="M106 144h26v13h-26zm48 0h24v13h-24Z" fill="#e1d4ad" {...st}/>
  <Hand arm="M106 140Q115 149 119 145" x={119} y={145} color="#b48470"/>
  <Hand arm="M163 135Q147 148 161 147" x={161} y={147} tone={deep} color="#819795"/>
  <Talk x={130} y={47} type="rumor"/>
 </Stage>
}
Object.assign(idiomContextArt,{
 'cut corners':RushedShortcut,'call it a day':DoneToday,'once in a blue moon':RareVisit,
 'teacher’s pet':TeacherFavorite,'break the ice':BreakTheSilence,'keep an eye on':WatchThePot,
 'over the top':TooMuchParty,'feel under the weather':FeelingSick,'let your hair down':RelaxWithFriends,
})
