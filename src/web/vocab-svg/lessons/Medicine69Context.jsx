import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#495951',paper='#e9ead8',ivory='#ede8d1',stone='#d2dec7',moss='#809d8d',deep='#5d7e70',blue='#8298a1',
 clay='#af7a6b',wood='#b99f82',skin='#c59879',gold='#bc9e6e'
const frame={stroke:ink,strokeWidth:1.4,strokeLinecap:'round',strokeLinejoin:'round'}
const people=["doctor's office",'patient (hospital)','pharmacist','pharmacy','clinic','hospital']
const care=['appointment','medical treatment','test results','treatment','prescription','vaccine','side effect','dose','resuscitate','feel better','recover','rest','gain weight','lose weight']
const medicine=['medication / medicine (healthcare)','medication','medicine','painkillers','pain reliever','adhesive bandage','bandage']
export const medicine69Terms=Object.freeze([...people,...care,...medicine])
const captions={
 "doctor's office":'The room where you see the doctor','patient (hospital)':'The person receiving care in the hospital',
 pharmacist:'The person trained to dispense medicines',pharmacy:'The place that fills prescriptions',clinic:'A health facility people visit for care',
 hospital:'A larger facility where people can be admitted',appointment:'A scheduled time for an individual visit',
 'medical treatment':'Care to address a health condition or injury','test results':'What the completed medical test found',
 treatment:'Care a person receives for a problem',prescription:'An order for a medicine from a prescriber',
 vaccine:'A product that prepares the immune system to respond', 'side effect':'An unintended effect from a medicine, such as drowsiness',
 dose:'The amount meant for a single time','resuscitate':'A team attempts to restore vital functions',
 'feel better':'Now the person notices they feel less unwell',recover:'Regain health over time after being ill or injured',
 rest:'Pause activity for a while, with or without sleep','gain weight':'The scale reads higher later','lose weight':'The scale reads lower later',
 'medication / medicine (healthcare)':'Products used to treat or manage a condition',medication:'Products used to treat or manage a condition',medicine:'A treatment product, in this meaning of the word',
 painkillers:'Medicines intended to ease pain','pain reliever':'A medicine intended to ease pain',
 'adhesive bandage':'A dressing with sticky backing for a small area',bandage:'A strip that wraps around a larger area',
}
function W({x=152,y,t,size=10.7,weight=650}){
 return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fontSize={size} fontWeight={weight} fontFamily="system-ui,sans-serif" fill={ink}>{t}</text>
}
function Caption({term}){
 const t=captions[term]
 if(t.length<43)return <W y={156} t={t}/>
 const mid=t.lastIndexOf(' ',Math.ceil(t.length*.55))
 return <><W y={151} t={t.slice(0,mid)} size={10.1}/><W y={166} t={t.slice(mid+1)} size={10.1}/></>
}
function Room(){return <><rect x="25" y="23" width="254" height="114" rx="10" fill={stone}/><path d="M25 112h254v25H25Z" fill={wood} opacity=".51"/></>}
function Figure({x,y,c=blue,t=skin,s=1,chair=false,id=0,arm=false}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
 {chair&&<path d="M-23 37h51m-45 0v19m40-19v19" stroke={wood} strokeWidth="3" fill="none"/>}
 <path d={chair?'M-9 31l-14 12 3 17m27-29 17 12v17':'M-9 31l-7 29m25-29 7 29'} stroke={deep} strokeWidth="6.5" fill="none"/>
 <path d="M-24 33l6-34q8-8 17-8 12 0 17 8l6 34Z" fill={c}/>
 <path d="M-4-9v-7h8v7" fill={t}/>
 <ellipse cx="0" cy="-21" rx="12.5" ry="16" fill={t}/>
 <path d={id?'M-13-20q-4-15 7-18 16-6 19 12l-4 5-6-9q-8 7-14 7Z':'M-13-21q-5-16 8-18 16-5 19 13l-4 3-7-9q-4 6-15 9Z'} fill={ink}/>
 <path d="M-5-21h2m7 0h2m-6 7 4-1" fill="none" strokeWidth="1"/>
 <path d={arm?'M-16 5l-6 20m38-20 7 15 15-6':'M-16 5l-10 22m42-22 8 21'} stroke={t} strokeWidth="4.6" fill="none"/>
 </g>
}
function Pack({x,y,style='bottle',s=1}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
 {style==='bottle'?<>
  <path d="M-12-21H12v9l5 5v37h-34V-7l5-5Z" fill={wood}/><path d="M-15-24h30v9h-30Z" fill={moss}/>
  <path d="M-13 5h26v16h-26Z" fill={ivory}/><path d="M-7 12H7" fill="none" stroke={deep}/>
 </>:style==='tube'?<>
  <path d="M-13-23h28L10 23h-17Z" fill={blue}/><path d="M-8 23h19v7H-8Z" fill={ivory}/>
  <path d="M-7-8H9m-15 7H8" fill="none" stroke={ivory}/>
 </>:<>
  <rect x="-20" y="-25" width="40" height="55" rx="5" fill={ivory}/>
  {[-10,9].map(a=>[-13,2,16].map(b=><ellipse key={a+':'+b} cx={a} cy={b} rx="4" ry="5.6" fill={moss}/>))}
 </>}
 </g>
}
function Building({term}){
 if(term==='pharmacist'||term==='pharmacy')return <g data-medicine69-feature={term}><Room/>
  {term==='pharmacy'?<g {...frame}>
   <path d="M59 45h186v84H59Z" fill={blue}/><path d="M56 47h192V31H56Z" fill={moss}/>
   <path d="M70 58h64v61H70Zm76 0h90v46h-90Z" fill={ivory}/>
   <Pack x={170} y={80} s={.51}/><Pack x={199} y={82} style="blister" s={.46}/><Pack x={221} y={83} style="tube" s={.39}/>
   <W y={39} t="Prescriptions" size={9.4}/>
  </g>:<g {...frame}>
   <path d="M49 41h207v60H49Z" fill={ivory}/><path d="M62 66h178m-178 21h178" stroke={deep}/>
   {[71,96,119,184,210,234].map((x,i)=><Pack key={x} x={x} y={i%2?78:57} s={.34} style={i%2?'tube':'bottle'}/>)}
   <Figure x={151} y={77} s={.87} c={ivory} arm/>
   <path d="M48 101h207v26H48Z" fill={moss}/><path d="M200 93h23v8h-23Z" fill={wood}/>
   <path d="M139 76h18v9h-18Z" fill={ivory}/><W x={147} y={80} t="Staff" size={5.7}/>
  </g>}
 <Caption term={term}/></g>
 return <g data-medicine69-feature={term}><Room/>
 {term==='clinic'||term==='hospital'?<g {...frame}>
  <path d={term==='hospital'?'M62 46h180v81H62Zm38-19h104v19H100Z':'M73 63h159v66H73Zm-9 0 87-28 91 28Z'} fill={term==='hospital'?blue:moss}/>
  <path d="M92 78h29v18H92Zm91 0h29v18h-29Zm-48 0h34v47h-34Z" fill={ivory}/>
  {term==='hospital'&&<path d="M78 58h32v15H78Zm113 0h32v15h-32Z" fill={stone}/>}
  <W y={term==='hospital'?37:58} t={term==='hospital'?'Inpatient ward':'Outpatient visits'} size={9.7}/>
 </g>:<g {...frame}>
  <path d="M61 82h68v29H61Zm-5 29h80m-69 0v17m54-17v17" fill={wood}/>
  <path d="M140 98h113v14H140Zm4 14v15m101-15v15m-102-15V83" fill={ivory}/>
  {term==='patient (hospital)'?<><ellipse cx="157" cy="96" rx="9" ry="10" fill={skin}/><path d="M163 94h56q17 1 19 12h-76Z" fill={blue}/><path d="M156 70v13" stroke={deep}/></>
  :<><Figure x={89} y={74} s={.57} c={ivory} chair/><path d="M164 79h63v14h-63Z" fill={blue}/></>}
 </g>}
 <Caption term={term}/>
 </g>
}
function Starting({term}){
 return <g data-medicine69-feature={term}><Room/>
 {term==='appointment'||term==='test results'||term==='prescription'?<g {...frame}>
 <rect x="77" y="29" width="150" height="100" rx="6" fill={ivory}/>
 {term==='appointment'?<>
  <W y={44} t="Clinic visit" size={11}/><path d="M86 54h131v59H86Zm0 18h131m-131 20h131m-96-38v59m39-59v59m29-59v59" stroke={deep} fill="none"/>
  <path d="M161 73h26v17h-26Z" fill={moss}/><W x={173} y={82} t="10:40" size={7.8}/>
 </>:term==='test results'?<>
  <W y={46} t="Blood test report" size={11}/><path d="M95 61h114m-114 15h114m-114 15h114m-114 15h114m-39-52v56" stroke={deep} fill="none"/>
  <W x={190} y={67} t="Finding" size={8.1}/><path d="M181 83h16m-16 14h16" stroke={clay} strokeWidth="1.9"/>
 </>:<>
  <W y={47} t="Clinician’s order" size={10.6}/><W x={102} y={67} t="Rx" size={13}/><path d="M117 67h87m-100 15h101m-101 11h101" stroke={deep} fill="none"/>
  <path d="M139 112q16-14 29-1l28-9" stroke={clay} fill="none"/>
 </>}
 </g>:term==='vaccine'?<g {...frame}>
  <Pack x={103} y={78} s={1.18}/><path d="M136 80h31m-6-6 6 6-6 6" stroke={deep} strokeWidth="2.1" fill="none"/>
  <path d="M183 53l27-9 27 9v26q-4 24-27 38-21-13-27-37Z" fill={moss}/><path d="M197 81l8 7 16-19" stroke={ivory} strokeWidth="3.2" fill="none"/>
 </g>:term==='dose'?<g {...frame}>
  <path d="M70 55h75l-10 65H80Z" fill={ivory}/><path d="M76 86h63l-4 30H81Z" fill={blue}/>
  <path d="M88 70h29m-29 12h21m-20 13h29" stroke={deep} fill="none"/>
  <path d="M151 86h28" stroke={clay}/><W x={210} y={87} t="One amount" size={9.7}/>
  <W x={209} y={105} t="No quantities shown" size={7.4}/>
 </g>:term==='side effect'?<g {...frame}>
  <Pack x={96} y={80} s={.92}/><path d="M125 76l31-23m-31 31 31 24" stroke={deep} strokeWidth="1.7" fill="none"/>
  <rect x="160" y="35" width="90" height="32" rx="4" fill={ivory}/><rect x="160" y="91" width="90" height="32" rx="4" fill="#d8bfaa"/>
  <W x={205} y={51} t="Intended effect" size={8.8}/><W x={206} y={107} t="Sleepy afterward" size={9.1}/>
 </g>:term==='resuscitate'?<g {...frame}>
  <path d="M73 100h156v18H73Zm10 18v14m137-14v14" fill={ivory}/>
  <path d="M100 93h68l28 9h-96Z" fill={blue}/><ellipse cx="187" cy="94" rx="12" ry="9" fill={skin}/>
  <Figure x={102} y={72} c={ivory} s={.63}/><Figure x={223} y={70} c={moss} s={.67} id={1}/>
  <path d="M150 35h51v34h-51Z" fill={deep}/><path d="M157 56h9l5-11 7 13 9-6h7" fill="none" stroke={ivory} strokeWidth="1.8"/>
 </g>:<>
  <Figure x={104} y={72} c={ivory} s={.88} arm/><Figure x={199} y={77} c={blue} chair s={.75} id={1}/>
  <path d="M139 92h38v12h-38m5 0v18m28-18v18" stroke={wood} strokeWidth="3" fill="none"/>
  <Pack x={160} y={81} s={.37} style={term==='medical treatment'?'tube':'bottle'}/>
 </>}
 <Caption term={term}/>
 </g>
}
function Recovery({term}){
 const weighing=term==='gain weight'||term==='lose weight',rest=term==='rest',done=term==='recover'
 return <g data-medicine69-feature={term}><Room/>
 {weighing?<g {...frame}>
   {[85,219].map((x,i)=><g key={x}>
    <rect x={x-48} y="31" width="96" height="102" rx="6" fill={ivory}/>
    <Figure x={x} y={82} s={.58} c={moss}/>
    <path d={`M${x-28} 117h56v7h-56Z`} fill={deep}/>
    <W x={x} y={43} t={i?'Later':'Earlier'} size={9.3}/>
   </g>)}
   <path d={term==='gain weight'?'M139 104l25-20m-9 0h9v10':'M139 84l25 20m-9 0h9v-10'} stroke={clay} strokeWidth="2" fill="none"/>
  </g>:rest?<g {...frame}>
   <path d="M65 88h48v43H65Zm69 5h100v33H134Z" fill={moss}/><Figure x={164} y={84} s={.75} chair id={1}/>
   <rect x="65" y="59" width="41" height="30" rx="4" fill={ivory}/><path d="M70 64h30m-30 6h26m-26 6h27" stroke={deep} fill="none"/>
   <path d="M216 77h14v16h-14Zm13 0h6v10h-6" fill={ivory}/>
  </g>:<g {...frame}>
   <rect x="44" y="34" width="99" height="94" rx="6" fill={ivory}/><rect x="161" y="34" width="99" height="94" rx="6" fill="#cbd9bf"/>
   <Figure x={95} y={81} s={.58} chair c={blue}/><Figure x={209} y={81} s={.58} arm c={moss}/>
   <W x={93} y={45} t="While unwell" size={8.8}/><W x={212} y={45} t={done?'Back to usual tasks':'Less discomfort'} size={8.5}/>
   <path d="M146 79h12m-5-4 5 4-5 4" stroke={deep} fill="none"/>
  </g>}
 <Caption term={term}/>
 </g>
}
function Products({term}){
 return <g data-medicine69-feature={term}><Room/>
 {term==='adhesive bandage'||term==='bandage'?<g {...frame}>
 <path d="M59 69q37-6 62-3l108 8q22 2 26 14-5 18-33 21l-123-3q-19 0-40-10Z" fill={skin}/>
 {term==='adhesive bandage'?<>
  <rect x="127" y="76" width="61" height="19" rx="8" fill="#b3856c" transform="rotate(-14 153 86)"/>
  <path d="M146 79h21v18h-21Z" fill={ivory} transform="rotate(-14 153 87)"/>
 </>:<>
  <path d="M116 66h77l-7 43-76-3Z" fill={ivory}/><path d="M130 67l-7 39m25-38-6 39m24-38-6 39m24-38-6 39" stroke={deep} fill="none"/>
 </>}
 </g>:term==='painkillers'||term==='pain reliever'?<>
   <Pack x={112} y={77} style={term==='painkillers'?'blister':'bottle'} s={1.24}/>
   <path d="M145 77h31m-6-5 6 5-6 5" stroke={deep} strokeWidth="1.6" fill="none"/>
   <Figure x={209} y={75} s={.79} c={moss}/>
   <path d="M187 60q8-15 25-15" stroke={clay} strokeDasharray="2 2" fill="none"/>
 </>:<>
   <Pack x={92} y={76} s={1.04}/><Pack x={152} y={79} style="blister" s={1.03}/><Pack x={210} y={79} style="tube" s={1.03}/>
 </>}
 <Caption term={term}/>
 </g>
}
export function Medicine69Context({term}){
 const recovery=['gain weight','lose weight','feel better','recover','rest']
 return <VocabSvgCanvas bg={paper}><g data-medicine69-art={term}>{people.includes(term)?<Building term={term}/>:medicine.includes(term)?<Products term={term}/>:recovery.includes(term)?<Recovery term={term}/>:<Starting term={term}/>}</g></VocabSvgCanvas>
}
