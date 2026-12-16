import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#4f5b4e',paper='#e9e9d8',light='#eee8d2',stone='#d3ddc7',moss='#7c9a88',
 deep='#5d7a70',blue='#7d99a4',clay='#aa6f64',red='#a15f57',wood='#baa184',skin='#c99e80',
 deepSkin='#9f765e',paleSkin='#d4b99b',gold='#bc9e75'
const frame={stroke:ink,strokeWidth:1.35,strokeLinecap:'round',strokeLinejoin:'round'}
const body=['ache','backache','fever','headache','hurt','ill','itchy','migraine','pain','painful','sick','sore throat','stomachache / stomach ache','swollen','symptom / symptoms']
const skinWords=['rash','cut (wound)','sprain','chickenpox','eczema','measles','mumps','tonsillitis']
const samples=['diabetes','high blood pressure','cold (sickness)','flu','infection','ER','urgent care','asthma','appendicitis']
export const health68Terms=Object.freeze([...body,...skinWords,...samples])
const captions={
 ache:'A shoulder that has been hurting for hours',backache:'The person feels it in their lower back',fever:'A body temperature above its usual range',
 headache:'Pain felt in the head',hurt:'Her knee starts hurting when it bumps the table',ill:'Not feeling well enough for normal activities',
 itchy:'A feeling that makes you want to scratch',migraine:'One example: a bad headache with sensitivity to light',pain:'The unpleasant feeling in the injured area',
 painful:'Even bending the sore knee causes discomfort',sick:'One use: feeling like you might throw up','sore throat':'Pain at the back of the throat when swallowing',
 'stomachache / stomach ache':'The person feels it in their belly',swollen:'The same finger looks bigger than usual', 'symptom / symptoms':'What a person notices when they feel unwell',
 rash:'A patch of skin that changes color or texture','cut (wound)':'A small opening in the skin, not the action of cutting',sprain:'A ligament injury around a joint',
 chickenpox:'One possible rash: small raised blisters',eczema:'One example of dry, irritated patches on skin',
 measles:'One possible rash: clustered flat or raised spots',mumps:'Swelling under the ears and around the jaw can occur',
 tonsillitis:'The tonsils at both sides of the throat can swell',
 diabetes:'A condition affecting how the body handles blood sugar','high blood pressure':'A cuff is used to measure the pressure in the arteries',
 'cold (sickness)':'One example: a stuffy nose and a cough',flu:'One example: sudden illness with fever and body aches',infection:'Germs can cause an infection inside the body',
 ER:'The emergency department at a hospital','urgent care':'A clinic for prompt care that is not an emergency',
 asthma:'A condition that can narrow the breathing tubes',appendicitis:'Inflammation of the small appendix branch',
}
function W({x=152,y,t,size=11,weight=650}){return <text x={x} y={y} fill={ink} dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>}
function Caption({term}){
 const t=captions[term]; if(t.length<43)return <W y={156} t={t} size={10.7}/>
 const split=t.lastIndexOf(' ',Math.ceil(t.length*.55))
 return <><W y={151} t={t.slice(0,split)} size={10.1}/><W y={166} t={t.slice(split+1)} size={10.1}/></>
}
function Room(){return <><rect x="27" y="21" width="250" height="117" rx="10" fill={stone}/><path d="M27 112h250v26H27Z" fill={wood} opacity=".42"/></>}
function Spot({x,y,r=8,lines=true}){
 return <g transform={`translate(${x} ${y})`} data-health68-part="felt-area"><circle r={r+4} fill="#caa491" opacity=".47"/><circle r={r} fill="none" stroke={red} strokeWidth="1.45"/>{lines&&<path d={`M0 ${-r-6}v-3m${r+6} ${r+7}h4m${-r-9} ${r+6}v3m${-r-6} ${-r-10}h-4`} fill="none" stroke={red} strokeWidth="1.4"/>}</g>
}
function Person({x,y,s=1,t=skin,c=moss,hand='down',seat=false,side=false}){
 const arm=hand==='head'?'M-20 6Q-34-6-24-29m44 35q14-7 11-29':hand==='throat'?'M-21 8q6 12 19-10m23 11 4 21':hand==='belly'?'M-20 9q-10 26 18 16m24-17q16 19-14 22':hand==='shoulder'?'M-20 7l-7 25m48-23q15 21-31-8':hand==='back'?'M-20 7l-9 18 13 7m37-24 9 23':hand==='knees'?'M-20 7l-15 32m55-30q13 15 1 31':'M-20 7l-7 26m47-26 7 26'
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...frame}>
 {seat&&<path d="M-29 38h69m-59 0-6 18m52-18 4 18" stroke={wood} strokeWidth="3.3" fill="none"/>}
 <path d={seat?'M-10 35l-13 9-5 17m39-26 18 9 2 17':'M-10 35l-7 26m28-26 7 26'} stroke={deep} strokeWidth="7" fill="none"/>
 <path d={seat?"M-35 63h12m49 0h11":"M-23 63h11m24 0h11"} stroke={ink} strokeWidth="2.8" fill="none"/>
 <path d="M-24 36l4-37q9-9 20-8 12 0 21 8l5 37Z" fill={c}/>
 <path d="M-4-9v-7h8v7" fill={t}/>
 <ellipse cx="0" cy="-24" rx="14" ry="17" fill={t}/>
 <path d="M-14-20q-8-18 3-23 9-5 19 0 9 6 8 16l-6 4-6-10q-6 7-17 9Z" fill={ink}/>
 <path d={side?'M5-26h2m4 0 3 5-4 2m-5 4h5':'M-5-25h1m9 0h1m-7 11 4-1'} fill="none" strokeWidth="1.1"/>
 <path d={arm} stroke={t} strokeWidth="5.5" fill="none"/>
 </g>
}
function Temp({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...frame}>
 <rect x="-10" y="-26" width="20" height="46" rx="7" fill={light}/><circle cx={0} cy={19} r="9" fill={clay}/>
 <path d="M0 17v-31m4 1h4m-4 7h4m-4 7h4" stroke={red} strokeWidth="2.2" fill="none"/>
 </g>
}
function Pain({term}){
 const marked={
 ache:[128,64,'shoulder'],backache:[131,89,'back'],headache:[151,50,'head'],pain:[178,112,'knees'],painful:[178,112,'knees'],hurt:[176,110,'knees'],'sore throat':[153,63,'throat'],'stomachache / stomach ache':[151,93,'belly']
 }[term]
 return <g data-health68-feature={term}><Room/>
 {marked?<><Person x={151} y={72} c={blue} hand={marked[2]} seat={['pain','painful','hurt'].includes(term)} side={term==='backache'}/>
  <Spot x={marked[0]} y={marked[1]} r={term==='headache'?11:8}/>
  {term==='ache'&&<g {...frame}><circle cx="211" cy="49" r="13" fill={light}/><path d="M211 41v8l6 4" fill="none"/><W x={211} y={73} t="Hours later" size={8.7}/></g>}
  {term==='hurt'&&<path d="M177 105h53v5h-53m44 0v19" stroke={wood} strokeWidth="3" fill="none"/>}
  {term==='painful'&&<path d="M202 115q-15-19-24-10m0 0 4-8m-4 8 9 1" stroke={deep} strokeWidth="1.45" fill="none"/>}
 </>:term==='fever'?<>
  <Person x={104} y={72} c={blue}/><Temp x={190} y={72} s={1.22}/>
  <W x={190} y={113} t="Elevated temperature" size={9.7}/>
 </>:term==='migraine'?<>
  <rect x="38" y="32" width="84" height="61" rx="5" fill={light}/><circle cx="76" cy="58" r="8" fill={gold}/>
  <path d="M81 57l39 7m-39 0 39 9" stroke={gold} strokeWidth="1.4"/>
  <Person x={178} y={73} hand="head" c={blue}/><path d="M123 32v62" stroke={deep} strokeWidth="4.5"/>
 </>:term==='swollen'?<g {...frame}>
 {[[101,false],[201,true]].map(([x,puff])=><g key={x} transform={`translate(${x} 0)`}>
  <path d="M-21 111Q-30 103-33 90l-8-15q-4-8 2-11 7-2 13 9l7 8-1-30q0-8 6-8 7-1 8 8v13l1-31Q-5 25 2 25q7 0 7 8v31l2-17q0-7 7-8 7 0 7 8l-1 23 4-9q2-6 7-5 6 0 5 8l-4 28q-4 15-15 20Z" fill={skin}/>
  {puff&&<path d="M-6 66V32q0-9 8-9 10 0 10 9v34q-7 13-18 0Z" fill={clay}/>}
  <W x={0} y={128} t={puff?'Later':'Before'} size={9.3}/>
 </g>)}
 </g>:term==='itchy'?<g {...frame}>
  <path d="M46 87q10-21 58-19l108 8q25 1 34 16-7 19-37 17L82 104q-29 0-36-17Z" fill={term==='itchy'?deepSkin:skin}/>
  <path d="M151 44q18-12 28 6l-17 25q-6 8-10 0l-3-6-15 11q-7-3-2-10l13-13Z" fill={paleSkin}/>
  <path d="M146 80l-6 12m14-9-3 11m11-13 1 11" stroke={clay} fill="none"/>
 </g>:term==='symptom / symptoms'?<>
  <Person x={89} y={69} c={blue} hand="throat"/>
  <g {...frame}>{['My throat hurts','I feel tired','My nose is runny'].map((t,i)=><g key={t}><rect x="141" y={37+i*26} width="103" height="21" rx="4" fill={light}/><W x={193} y={48+i*26} t={t} size={9}/></g>)}</g>
 </>:<>
  <Person x={152} y={73} hand={term==='sick'?'belly':'down'} c={blue} seat/>
  <path d="M63 100h41m-30 0v23m24-23v23" stroke={wood} strokeWidth="3" fill="none"/>
  {term==='sick'?<path d="M204 98h39l-6 16h-27Z" fill={light} stroke={ink}/>:<path d="M202 87h24v22h-24Zm23 0q14 0 10 11h-8" fill={light} stroke={ink}/>}
 </>}
 <Caption term={term}/>
 </g>
}
const dots=[[0,0],[-22,-7],[-6,18],[7,-19],[24,-1],[21,19],[-26,15],[-15,-22],[9,6],[38,5],[36,-12],[-38,6]]
function Patch({x,y,t=skin,kind,small=false}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${small?.78:1})`}>
  <path d="M-55-20q16-20 40-18l46 8q23 4 24 23-1 27-29 34l-38 2q-33-3-43-18Z" fill={t}/>
  {kind==='eczema'?<>
   <path d="M-35-5q10-17 26-14l26 6q20 0 19 15-8 17-34 15-25 7-37-4Z" fill="#ba8372" stroke="#956357"/>
   <path d="M-26-6l8 2m-5 8 12-2m0-12 9 4m-2 9 8 4m10-15 11 5m-10 5 9 3m-27 4 10 3" stroke="#e1c5a7" fill="none" strokeWidth="1.3"/>
  </>:kind==='cut (wound)'?<><path d="M-22-12q20 15 45 17" stroke={red} strokeWidth="2.8" fill="none"/><path d="M-18-9q16 6 37 13" stroke={clay} strokeWidth="1.4" fill="none"/></>:dots.slice(0,kind==='measles'?12:8).map(([dx,dy],i)=><g key={dx}>
   <circle cx={dx} cy={dy} r={kind==='chickenpox'?3.7+i%2*.8:2.45+i%3*.55} fill={kind==='chickenpox'?'#d9a28b':'#ac7666'} stroke={kind==='chickenpox'?red:'none'}/>
   {kind==='chickenpox'&&<circle cx={dx-.75} cy={dy-1.05} r="1.15" fill="#f0d3b5" stroke="none"/>}
  </g>)}
 </g>
}
function Anatomic({term}){
 return <g data-health68-feature={term}><Room/>
 {term==='sprain'?<g {...frame}>
  <path d="M131 34h38l-1 48q1 16 31 18l20 9v13h-79q-15-1-14-14l4-34Z" fill={skin}/>
  <path d="M141 40l12 45q4 16 35 19l17 4m-55-64 11 42q5 14 25 18" stroke={light} strokeWidth="4" fill="none"/>
  <path d="M131 85q21 0 40 16l-14 12q-13-2-24-10Z" fill={clay}/>
  <path d="M111 98h35" stroke={deep} fill="none" strokeDasharray="3 2"/>
  <W x={86} y={97} t="Ligament" size={8.8}/>
 </g>:term==='mumps'?<g {...frame}>
  <path d="M129 112h47l28 15H98Z" fill={blue}/>
  <path d="M136 102v17h31v-17" fill={skin}/><ellipse cx="152" cy="74" rx="37" ry="45" fill={skin}/>
  <ellipse cx="115" cy="74" rx="8" ry="13" fill={skin}/><ellipse cx="189" cy="74" rx="8" ry="13" fill={skin}/>
  <path d="M117 65q-4-30 15-35 26-14 45 3 9 10 10 29l-10-5q-3-15-17-18-15 17-41 22Z" fill={ink}/>
  <path d="M128 71h6m35 0h6m-28 16q6 2 9 0m-13 12 12-1" fill="none"/>
  <ellipse cx="123" cy="91" rx="13" ry="15" fill={clay} fillOpacity=".68" stroke="none"/><ellipse cx="180" cy="91" rx="13" ry="15" fill={clay} fillOpacity=".68" stroke="none"/>
  <path d="M95 99h13m85 0h13" stroke={ink} fill="none"/>
 </g>:term==='tonsillitis'?<g {...frame}>
  <path d="M98 47q51-20 108 0 18 28-2 51-49 34-99 1-23-27-7-52Z" fill="#bf8a77"/>
  <path d="M106 56q48-20 91 1 16 21 0 38-46 25-89 1-16-21-2-40Z" fill="#8d625a"/>
  <path d="M112 59q40-14 82 0l-4 8h-73Z" fill={light}/>
  <path d="M141 65q11 5 20 0l-4 10q-7 9-11 0Z" fill={clay}/>
  <ellipse cx="132" cy="83" rx="12" ry="15" fill={clay}/><ellipse cx="172" cy="83" rx="12" ry="15" fill={clay}/>
  <path d="M130 100q21-12 42 0-17 15-42 0Z" fill={skin}/>
  <path d="M86 89h31m69 0h29" stroke={deep} strokeDasharray="3 2"/>
 </g>:<>
  <Patch x={115} y={76} t={skin} kind={term} small/><Patch x={194} y={76} t={deepSkin} kind={term} small/>
  {term!=='cut (wound)'&&<W y={122} t="What it looks like can vary" size={9}/>}
 </>}
 <Caption term={term}/>
 </g>
}
function Meter({x=193,y=69,type}){
 return <g transform={`translate(${x} ${y})`} {...frame}><rect x="-28" y="-31" width="56" height="62" rx="8" fill={deep}/>
 <rect x="-22" y="-24" width="44" height="26" rx="4" fill={light}/>
 <path d={type==='blood-pressure'?'M-16-10h9l6-7 7 11 7-6h5':'M-15-11l8 3 7-7 7 2 10-3'} stroke={clay} fill="none"/>
 <circle cx="-9" cy="17" r="3" fill={light}/><circle cx="10" cy="17" r="3" fill={light}/>
 </g>
}
function Clinical({term}){
 const emergency=term==='ER',clinic=term==='urgent care',flu=term==='flu'
 return <g data-health68-feature={term}><Room/>
 {emergency||clinic?<g {...frame}>
  <path d="M65 63h175v62H65Zm-5 0h186V41H60Z" fill={emergency?blue:moss}/>
  <path d="M106 74h88v49h-88Z" fill={light}/><path d="M150 75v47m-36-42h32v32m8-32h31v32" fill="none"/>
  <W y={52} t={emergency?'HOSPITAL · EMERGENCY':'WALK-IN CLINIC'} size={10.6}/>
  {emergency?<><path d="M56 99h39l14 12v12H45v-17Z" fill={light}/><path d="M54 107h17m-9-8v17" stroke={clay} strokeWidth="2.2"/><circle cx="56" cy="125" r="4" fill={ink}/><circle cx="97" cy="125" r="4" fill={ink}/></>
  :<Person x={214} y={88} s={.57} hand="down" c={blue}/>}
 </g>:term==='diabetes'||term==='high blood pressure'?<g {...frame}>
  <Person x={94} y={67} s={.88} c={blue} seat/>
  <Meter type={term==='high blood pressure'?'blood-pressure':'glucose'}/>
  {term==='high blood pressure'?<><path d="M112 70l15 0 3 25-17 1Z" fill={moss}/><path d="M127 92q29 31 50 8" fill="none" stroke={deep} strokeWidth="1.8"/><W x={194} y={112} t="Blood pressure cuff" size={8.8}/></>
  :<><path d="M171 82l-17 10h-17" stroke={deep} fill="none"/><W x={194} y={112} t="Blood sugar meter" size={9.1}/></>}
 </g>:term==='cold (sickness)'||flu?<g {...frame}>
  <Person x={98} y={71} s={.86} c={blue} seat hand={flu?'belly':'throat'}/>
  {flu?<><Temp x={190} y={61}/><path d="M171 111l9-14 11 7 12-14" fill="none" stroke={clay} strokeWidth="2.1"/></>
  :<><path d="M169 80h44l5 24h-54Z" fill={moss}/><path d="M186 83q-18-21 5-21 12 0 9 21Z" fill={light}/></>}
  <W x={194} y={121} t={flu?'Fever and body aches':'Stuffy nose, cough'} size={9.4}/>
 </g>:term==='infection'?<g {...frame}>
  <rect x="55" y="45" width="194" height="77" rx="6" fill={light}/>
  <path d="M55 82q18-12 44 0 26-12 52 0 24-12 48 0 24-13 50 0" stroke={deep} fill="none"/>
  <path d="M155 69q15-9 23-1 7 10-6 24-11 16-26 6-17-14 9-29Z" fill={clay} fillOpacity=".72"/>
  {[[-41,-26],[13,-18],[-24,10],[27,-6],[14,17]].map(([x,y])=><circle key={x} cx={154+x} cy={76+y} r="3.4" fill={deep}/>)}
 </g>:term==='asthma'?<g {...frame}>
  <path d="M128 48q-21 3-39 41-4 19 12 27 22 6 43-16V54q-2-11-16-6Zm48 0q21 3 39 41 4 19-12 27-22 6-43-16V54q2-11 16-6Z" fill={clay}/>
  <path d="M152 36v34l-23 22m23-22 24 23m-47-1-18 13m65-12 17 12" stroke={light} strokeWidth="4" fill="none"/>
  <circle cx="178" cy="95" r="14" fill="none" stroke={deep} strokeWidth="1.75"/>
  <path d="M190 96h34" stroke={ink}/><W x={232} y={112} t="Airway" size={8.9}/>
 </g>:<g {...frame}>
  <path d="M118 46q18-7 36-2 17-5 32 3l8 23-9 50h-69l-8-47Z" fill={skin}/>
  <path d="M128 103V66q23-14 49-1v39m-49 0 8 6m-4-20q15-10 31 0m-28-12q15 9 34 2" stroke="#a58270" strokeWidth="6" fill="none"/>
  <path d="M137 108q5 6 5 12" fill="none" stroke={red} strokeWidth="3.8"/>
  <path d="M140 115h-40" fill="none" stroke={deep}/><W x={76} y={115} t="Appendix" size={9.4}/>
 </g>}
 <Caption term={term}/>
 </g>
}
export function Health68Context({term}){
 return <VocabSvgCanvas bg={paper}><g data-health68-art={term}>{body.includes(term)?<Pain term={term}/>:skinWords.includes(term)?<Anatomic term={term}/>:<Clinical term={term}/>}</g></VocabSvgCanvas>
}
