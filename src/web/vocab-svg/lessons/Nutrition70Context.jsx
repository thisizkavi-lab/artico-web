import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#495c52',paper='#ececda',cream='#eee6cd',stone='#d7dfc8',moss='#81a090',deep='#617e70',blue='#8299a0',
 clay='#b57d6d',gold='#c1a371',orange='#c49a66',wood='#b7a083',skin='#c99c7d'
const frame={stroke:ink,strokeWidth:1.38,strokeLinecap:'round',strokeLinejoin:'round'}
const nutrient=['calories','cholesterol','energy','fiber','iron','minerals','nutrition','saturated fat','unsaturated fat','vitamins']
const food=['legumes','processed food','pulses','superfoods','whole grains']
const choices=['allergic to something','allergy / allergies','balanced diet','calorie-controlled diet','dairy-free','detox','diet','gluten-free','pescatarian','vegan','vegetarian']
const actions=['cut down on something','eat something in moderation','give something up / give up something','good source of something','high in something','low in something','portion']
export const nutrition70Terms=Object.freeze([...nutrient,...food,...choices,...actions])
const captions={
 calories:'A unit used to measure the energy in food',cholesterol:'A waxy substance the body uses; it also travels in blood',
 energy:'Food supplies energy the body can use',fiber:'A part of plant foods found in beans, fruit and whole grains',
 iron:'A mineral found in foods such as lentils and meat',
 minerals:'Nutrients such as calcium and iron',nutrition:'How the body gets and uses what it needs from food',
 'saturated fat':'A type of fat found in butter, among other foods',
 'unsaturated fat':'Many oils, nuts and seeds contain this kind of fat',
 vitamins:'Different foods provide different vitamins',
 legumes:'Plants such as beans and peas, including fresh or dried forms',
 'processed food':'Food changed from its original form, for example by canning',
 pulses:'Dry edible seeds such as lentils and dry beans',
 superfoods:'A promotional term, not an official food class','whole grains':'The outer layer, inner part and germ all remain',
 'allergic to something':'An ingredient such as peanuts triggers an allergic reaction',
 'allergy / allergies':'The person’s immune system reacts to a trigger',
 'balanced diet':'A range of foods in suitable amounts over time',
 'calorie-controlled diet':'An eating plan that sets an energy amount',
 'dairy-free':'Describes food made without milk ingredients',
 detox:'Often a product claim; the label does not prove it works',
 diet:'The foods a person usually eats and drinks',
 'gluten-free':'A label for foods that meet a limit for gluten',
 pescatarian:'Eats fish but not other animal meat',
 vegan:'Does not eat animal products',
 vegetarian:'Does not eat meat or fish; some eat eggs and dairy',
 'cut down on something':'Have less of the same thing than before',
 'eat something in moderation':'Have a limited amount, rather than a lot',
 'give something up / give up something':'Stop having it, instead of just having less',
 'good source of something':'This food provides an appreciable amount of a nutrient',
 'high in something':'A relatively large amount in the same serving size',
 'low in something':'A relatively small amount in the same serving size',
 portion:'The amount served to one person in this example',
}
function W({x=152,y,t,size=10.7,weight=650}){
 return <text x={x} y={y} fill={ink} dominantBaseline="middle" textAnchor="middle" fontSize={size} fontWeight={weight} fontFamily="system-ui,sans-serif">{t}</text>
}
function Caption({term}){
 const t=captions[term]
 if(t.length<42)return <W y={155} t={t}/>
 const split=t.lastIndexOf(' ',Math.ceil(t.length*.53))
 return <><W y={151} t={t.slice(0,split)} size={10.1}/><W y={165} t={t.slice(split+1)} size={10.1}/></>
}
function Room(){return <><rect x="25" y="22" width="254" height="115" rx="10" fill={stone}/><path d="M25 114h254v23H25Z" fill={wood} opacity=".44"/></>}
function Pack({x,y,type='carton',s=1,tag=false}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
 {type==='jar'?<><path d="M-18-26h36v12l6 8v39h-48V-6l6-8Z" fill={moss}/><path d="M-22-29h44v12h-44Z" fill={deep}/></>
 :type==='can'?<><rect x="-23" y="-28" width="46" height="64" rx="5" fill={moss}/><ellipse cy="-28" rx="23" ry="6" fill={blue}/><ellipse cy="35" rx="23" ry="4" fill={blue}/></>
 :<><path d="M-22-18l11-15h26l7 15v55h-44Z" fill={moss}/><path d="M-22-18h44l-7-15h-26Z" fill={blue}/></>}
 <rect x="-17" y="-5" width="34" height="27" rx="2" fill={cream}/><path d="M-12 5h24m-20 6h16" stroke={deep} fill="none"/>
 {tag&&<circle cx="17" cy="-13" r="6" fill={gold}/>}
 </g>
}
function Food({x,y,what,s=1}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
 {what==='peas'?<><path d="M-25 8q17-25 51-13-17 26-51 13Z" fill={moss}/><path d="M-21 7q21 8 44-10" fill="none"/>{[-14,-6,2,11].map((k,i)=><circle key={k} cx={k} cy={1-i} r="3.8" fill={stone}/>)}</>
 :what==='beans'?<><path d="M-23 0h46q-2 19-23 22-21-2-23-22Z" fill={wood}/><ellipse rx="23" ry="8" fill={cream}/>{[-13,-4,5,13].map((k,i)=><ellipse key={k} cx={k} cy={i%2?2:-3} rx="5.1" ry="3.4" fill={i%2?clay:orange}/>)}</>
 :what==='fish'?<><path d="M-23 0q20-20 38-5l13-8v23l-14-7q-17 16-37-3Z" fill={blue}/><circle cx="-14" cy="-2" r="2.1" fill={ink}/><path d="M3-8l-4 10 8-3" fill="none"/></>
 :what==='veg'?<><path d="M-20 8q8-16 16-13l10 5q-3 15-17 18Z" fill={orange}/><path d="M-5-4q-2-11 5-14 13 4 16 17-7 2-21-3Z" fill={moss}/><path d="M7 11q3-11 15-12 6 9-5 19Z" fill={deep}/></>
 :what==='bread'?<><path d="M-24 14v-18q0-13 23-13 25 0 25 13v18Z" fill={wood}/><path d="M-18 10V-3q0-10 17-10 18 0 18 10v13Z" fill={cream}/><ellipse cx="-8" cy="0" rx="1.3" ry="1.8" fill={gold}/></>
 :what==='fruit'?<><circle cx="1" cy="0" r="17" fill={orange}/><path d="M0-17q8-11 18-6-1 8-18 6" fill={moss}/></>
 :what==='snack'?<><path d="M-18-10h36l6 24h-48Z" fill={clay}/><path d="M-14-4h28m-22 6H8" fill="none" stroke={cream}/></>
 :what==='oil'?<><path d="M-8-23H8v10l8 9v28H-16V-4l8-9Z" fill={gold}/><path d="M-11 4h22v14h-22Z" fill={cream}/></>
 :what==='nuts'?<><path d="M-19 6q2-16 13-19 13 13 1 25-9 4-14-6Z" fill={gold}/><path d="M1 10q4-19 16-20 11 12-2 23-10 5-14-3Z" fill={wood}/><path d="M-13 8l8-10m11 10 10-11" fill="none" stroke={cream}/></>
 :what==='butter'?<><path d="M-21-8l29-8 19 7L0 0Z" fill="#d6bb7e"/><path d="M-21-8V9L0 17V0Zm21 8 27-9v15L0 17Z" fill={gold}/></>
 :what==='egg'?<><ellipse cx="-8" cy="0" rx="10" ry="15" transform="rotate(-12 -8 0)" fill={ivory}/></>
 :what==='meat'?<><path d="M-24 6q4-23 21-21 14-4 24 9 9 12-4 18-19 8-41-6Z" fill={clay}/><path d="M-10 2q5-7 11-3 4 3-1 6-6 1-10-3Z" fill={cream}/></>
 :null}
 </g>
}
const ivory=cream
function Tile({x,y,w=78,h=84,title,note,items,mark=false}){
 return <g {...frame}>
  <rect x={x} y={y} width={w} height={h} rx="5" fill={ivory} stroke={mark?clay:deep} strokeWidth={mark?1.8:1.2}/>
  {title&&<W x={x+w/2} y={y+13} t={title} size={w<90?8.8:10.0}/>}
  {items?.map((what,i)=><Food key={i} x={x+w/2+(i-(items.length-1)/2)*(w<80?30:38)} y={y+h*.55} what={what} s={.72}/>)}
  {note&&<W x={x+w/2} y={y+h-11} t={note} size={w<90?7.6:8.2} weight={550}/>}
 </g>
}
const wholePics={fiber:['beans','fruit','bread'],iron:['beans','meat'],vitamins:['fruit','veg','egg'],minerals:['beans','fish','veg'],nutrition:['bread','veg','beans']}
function Nutrient({term}){
 return <g data-nutrition70-feature={term}><Room/>
 {wholePics[term]?<Tile x={61} y={32} w={182} h={95} title={term==='iron'?'Example foods':term==='minerals'?'Calcium · Iron · Potassium':term==='vitamins'?'Examples include A, C and D':term==='nutrition'?'Food groups supply different nutrients':'Plant food examples'} items={wholePics[term]}/>
 :term==='calories'||term==='energy'?<g {...frame}>
  <Tile x={43} y={36} w={90} h={91} title="One serving" items={['bread']}/>
  <path d="M137 81h24m-6-4 6 4-6 5" fill="none" stroke={deep} strokeWidth="1.8"/>
  <rect x="169" y="39" width="92" height="87" rx="6" fill={cream}/>
  <W x={215} y={58} t={term==='calories'?'Food label':'Everyday activity'} size={9.5}/>
  {term==='calories'?<W x={215} y={85} t="Energy · kcal" size={10.5}/>:<path d="M217 71l-14 17h11l-6 15 20-21h-13Z" fill={gold}/>}
 </g>:term==='cholesterol'?<g {...frame}>
  <rect x="50" y="56" width="204" height="48" rx="21" fill="#d1a08c"/><rect x="56" y="65" width="192" height="31" rx="15" fill="#b9796e"/>
  {[83,123,160,193,226].map((x,i)=><g key={x}><ellipse cx={x} cy={i%2?86:74} rx="5.8" ry="3.4" fill={clay}/>{i%2===0&&<circle cx={x+11} cy={86} r="3.8" fill={gold}/>}</g>)}
  <path d="M174 90l16 18" stroke={deep}/><W x={207} y={121} t="Carried in blood" size={9.2}/>
 </g>:<>
  <Tile x={40} y={35} w={103} h={93} title={term==='saturated fat'?'Butter example':'Oil example'} items={[term==='saturated fat'?'butter':'oil']} mark/>
  <Tile x={161} y={35} w={103} h={93} title={term==='saturated fat'?'Oil example':'Nuts and seeds'} items={term==='saturated fat'?['oil']:['nuts']}/>
 </>}
 <Caption term={term}/>
 </g>
}
function FoodExample({term}){
 return <g data-nutrition70-feature={term}><Room/>
 {term==='legumes'||term==='pulses'?<>
  <Tile x={39} y={39} w={106} h={86} title="Fresh peas" items={['peas']} note="Fresh vegetable" mark={term==='legumes'}/>
  <Tile x={158} y={39} w={106} h={86} title="Dry beans" items={['beans']} note="Dry seeds" mark/>
 </>:term==='processed food'?<>
  <Tile x={41} y={38} w={95} h={87} title="Fresh beans" items={['peas']}/><path d="M140 84h23m-7-5 7 5-7 5" stroke={deep} strokeWidth="1.8" fill="none"/>
  <Pack x={216} y={76} type="can" s={.93}/><W x={216} y={123} t="Canned beans" size={9.6}/>
 </>:term==='superfoods'?<g {...frame}>
  <rect x="49" y="33" width="206" height="94" rx="8" fill={cream}/><path d="M50 57h204" stroke={moss} strokeWidth="1.7"/>
  <W y={45} t="PREMIUM BERRY MIX" size={12.2}/>
  <g fill={blue}>{[[93,86,8],[109,82,7],[103,99,8],[123,90,8],[131,103,6],[91,103,6]].map(([x,y,r])=><circle key={x} cx={x} cy={y} r={r}/>)}
  <path d="M100 75q8-13 18-8-2 9-18 8" fill={moss}/></g>
  <W x={195} y={84} t="Retail claim" size={10.9}/><W x={195} y={105} t="Not a food class" size={8.8}/>
 </g>:<g {...frame}>
  <ellipse cx="121" cy="79" rx="50" ry="33" fill={wood}/><ellipse cx="121" cy="79" rx="43" ry="26" fill={gold}/>
  <path d="M101 89q-1-15 17-21 12 13 2 22Z" fill={moss}/>
  <path d="M155 59l25-12m-25 30h25m-58 12 58 20" fill="none" stroke={deep}/>
  <W x={212} y={46} t="Outer layer" size={9.1}/><W x={213} y={76} t="Inner part" size={9.1}/><W x={212} y={110} t="Germ" size={9.1}/>
 </g>}
 <Caption term={term}/>
 </g>
}
function Choice({term}){
 const plates={pescatarian:{yes:['fish','veg'],no:['meat']},vegan:{yes:['beans','veg'],no:['meat','fish','egg']},vegetarian:{yes:['veg','egg'],no:['fish','meat']}}
 const p=plates[term],dairy=term==='dairy-free',gluten=term==='gluten-free',allergy=term==='allergy / allergies'||term==='allergic to something'
 return <g data-nutrition70-feature={term}><Room/>
 {p?<><Tile x={39} y={36} w={108} h={92} title="May eat" items={p.yes} mark/><Tile x={157} y={36} w={107} h={92} title="Does not eat" items={p.no}/></>
 :dairy||gluten?<g {...frame}>
  {dairy?<Pack x={88} y={75}/>:<Food x={88} y={77} what="bread" s={1.29}/>}
  <path d="M65 49l45 54" stroke={clay} strokeWidth="2.0"/>
  <rect x="135" y="41" width="116" height="82" rx="5" fill={cream}/>
  <W x={193} y={58} t="Ingredient example" size={9.6}/>
  <path d="M145 71h96m-96 29h95" stroke={deep} fill="none"/>
  <W x={193} y={87} t={dairy?'No milk ingredients':'Checked for gluten'} size={9.8}/>
 </g>:allergy?<>
  <Tile x={46} y={36} w={107} h={90} title="Ingredients" note="Contains peanuts"/>
  <path d="M159 81h20m-5-4 5 4-5 4" stroke={clay} fill="none" strokeWidth="1.7"/>
  <g {...frame}><circle cx="211" cy="65" r="15" fill={skin}/><path d="M189 113l5-28q19-8 36 0l6 28Z" fill={blue}/><circle cx="216" cy="73" r="2.3" fill={clay}/><circle cx="222" cy="71" r="2.3" fill={clay}/></g>
 </>:term==='detox'?<g {...frame}>
  <Pack x={94} y={77} type="jar" s={1.10}/><rect x="139" y="41" width="104" height="76" rx="5" fill={cream}/>
  <W x={190} y={58} t="“Cleanse” claim" size={10.4}/><W x={190} y={82} t="Marketing, not" size={9.2}/><W x={190} y={97} t="medical evidence" size={9.2}/>
 </g>:term==='calorie-controlled diet'?<>
  <Tile x={42} y={36} w={107} h={90} title="Planned meals" items={['bread','veg']}/>
  <Tile x={162} y={36} w={101} h={90} title="Energy plan" note="A planned amount" mark/>
  <path d="M183 73h56m-56 8h51m-51 8h39" stroke={deep} strokeWidth="1.9"/>
 </>:<>
  <Tile x={37} y={36} w={73} h={90} title="Morning" items={['bread','fruit']}/>
  <Tile x={116} y={36} w={73} h={90} title="Midday" items={['veg','beans']}/>
  <Tile x={195} y={36} w={73} h={90} title="Evening" items={['fish','veg']}/>{term==='balanced diet'&&<path d="M43 129v4h220v-4" stroke={clay} strokeWidth="1.9" fill="none"/>}
 </>}
 <Caption term={term}/>
 </g>
}
function Actions({term}){
 const amount=term==='cut down on something'||term==='give something up / give up something'||term==='eat something in moderation'
 const hl=term==='high in something'||term==='low in something',isHigh=term==='high in something'
 return <g data-nutrition70-feature={term}><Room/>
 {term==='eat something in moderation'?<g {...frame}>
  <rect x="39" y="38" width="226" height="90" rx="6" fill={cream}/>
  <W y={52} t="Occasionally, a small amount" size={10.3}/>
  <path d="M65 102h174" stroke={deep} fill="none"/>
  {Array.from({length:7},(_,i)=><g key={i}><circle cx={68+i*28} cy={102} r="3" fill={i===1||i===5?clay:stone}/>
   {(i===1||i===5)&&<Food x={68+i*28} y={79} what="snack" s={.43}/>}</g>)}
  </g>:amount?<g {...frame}>
  {[0,1].map(i=><g key={i}><rect x={40+i*122} y="37" width="99" height="91" rx="6" fill={cream} stroke={i?clay:deep}/>
   <W x={90+i*122} y={51} t={i?term==='eat something in moderation'?'Occasionally':'Later':'Before'} size={9.7}/>
   {Array.from({length:i?(term==='give something up / give up something'?0:1):3},(_,j)=><Food key={j} x={61+i*122+j*28} y={88} what="snack" s={.47}/>)}
   {i===1&&term==='give something up / give up something'&&<W x={212} y={89} t="None" size={10.9}/>}
  </g>)}
  <path d="M142 82h17m-5-5 5 5-5 5" stroke={deep} fill="none" strokeWidth="1.45"/>
 </g>:hl?<g {...frame}>
  {[0,1].map(i=><g key={i}><rect x={45+i*116} y="34" width="94" height="92" rx="5" fill={cream} stroke={i===Number(isHigh)?clay:deep}/>
   <W x={92+i*116} y={48} t="Same serving" size={9}/>
   <W x={93+i*116} y={70} t="Fiber" size={8.8}/>
   {[0,1,2,3,4].map(j=><rect key={j} x={61+i*116+j*12} y="87" width="9" height="11" rx="1.5" fill={j<(i?5:1)?moss:stone} stroke={deep} strokeWidth=".75"/>)}
   <W x={92+i*116} y={111} t={i?'More':'Less'} size={9.0}/>
  </g>)}
 </g>:term==='portion'?<>
  <Food x={95} y={79} what="bread" s={1.36}/><path d="M126 81h38m-6-5 6 5-6 5" stroke={deep} strokeWidth="1.65" fill="none"/>
  <ellipse cx="206" cy="91" rx="35" ry="25" fill={cream} stroke={ink}/><Food x={206} y={83} what="bread" s={.54}/>
 </>:<>
  <Tile x={43} y={35} w={104} h={92} title="Cooked lentils" items={['beans']}/>
  <Tile x={163} y={35} w={102} h={92} title="Provides fiber" note="A contributing food" mark/>
  <path d="M146 80h22" stroke={deep} strokeWidth="1.7"/>
 </>}
 <Caption term={term}/>
 </g>
}
export function Nutrition70Context({term}){
 return <VocabSvgCanvas bg={paper}><g data-nutrition70-art={term}>{nutrient.includes(term)?<Nutrient term={term}/>:food.includes(term)?<FoodExample term={term}/>:choices.includes(term)?<Choice term={term}/>:<Actions term={term}/>}</g></VocabSvgCanvas>
}
