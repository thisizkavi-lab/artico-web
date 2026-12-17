import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#455a51',paper='#e9ebd9',ivory='#ede8d0',stone='#d5dec9',moss='#789687',deep='#5f7d71',blue='#7f98a0',clay='#ac796b',wood='#bca789',skin='#c59674',gold='#b99d69'
const frame={stroke:ink,strokeWidth:1.4,strokeLinecap:'round',strokeLinejoin:'round'}
const menu=['breakfast TV','chat show','children’s show','children’s TV','costume drama','current affairs','documentary','news','period drama','satire','sitcom','soap opera','sports program','sports show','talk show','TV program','show / shows']
const lineTerms=['adverts','commercial break','episode','preview','series','TV schedule','commercial','season / seasons','video on demand','catch-up TV','record']
const people=['couch potato','host','interview','news anchor','newsreader','presenter','reporter']
export const television66Terms=Object.freeze([...menu,...lineTerms,...people,'channel','volume'])
function W({x=152,y,t,size=11,color=ink,weight=650}){
 return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fill={color} fontSize={size} fontWeight={weight} fontFamily="system-ui,sans-serif">{t}</text>
}
function Screen({children,feature='shared-tv-frame',label}){
 return <g data-tv66-feature={feature}>
 <rect x="39" y="17" width="226" height="126" rx="9" fill={ink}/>
 <rect x="45" y="23" width="214" height="113" rx="5" fill={stone}/>
 <path d="M152 143v8m-22 1h44" stroke={ink} strokeWidth="4" strokeLinecap="round"/>
 {children}
 {label&&<W y={167} t={label} size={label.length>49?9.7:11}/>}
 </g>
}
function Person({x,y,s=1,c=moss,t=skin,desk=false,id=0,reach=false}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
 <ellipse cy="-22" rx="13" ry="16" fill={t}/>
 <path d={id%2?'M-12-23q-4-13 6-16 13-6 19 9l-4 8-6-7-13 6Z':'M-13-21q-7-18 10-19 15-3 17 9l-4 5q-8-7-11-8-7 7-12 9Z'} fill={ink}/>
 <path d="M-5-22h1m8 0h1m-6 8 4-1" fill="none" strokeWidth="1"/>
 <path d="M-4-8v-5h8v5" fill={t}/>
 <path d="M-23 35l6-33q7-9 17-9 11 0 17 9l6 33Z" fill={c}/>
 <path d={reach?'M-15 9l-11 16m39-16 19 3 8-12':'M-14 7l-9 17m37-17 9 17'} fill="none" stroke={t} strokeWidth="4.3"/>
 {!desk&&<path d="M-10 35l-5 23m25-23 5 23" stroke={deep} strokeWidth="6" fill="none"/>}
 {desk&&<><path d="M-33 27h66v16h-66Z" fill={wood}/><path d="M-12 29h24m-22 4h20" stroke={ivory} strokeWidth="1.35"/></>}
 </g>
}
function littleTrack({x=83,y=70,s=1}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
  <path d="M0 9h138v36H0Z" fill={blue}/><path d="M7 15h124v16H7Z" fill={stone}/>
  <path d="M7 24h124m-106-8v15m21-15v15m21-15v15m21-15v15m21-15v15" fill="none" stroke={deep}/>
  <circle cx="24" cy="45" r="4.6" fill={ink}/><circle cx="112" cy="45" r="4.6" fill={ink}/>
 </g>
}
const formatCopy={
 'breakfast TV':'An early-morning mix of news, weather and conversation',
 'chat show':'A host talks to invited guests',
 'children’s show':'One program made for young viewers','children’s TV':'A range of programs for young viewers',
 'costume drama':'A historical story with clothing of the era','current affairs':'A deeper look at an issue people face today',
 documentary:'A factual film about real events',news:'A report on what happened today',
 'period drama':'A story set in an earlier period',satire:'Humor that points out what is wrong with an idea',
 sitcom:'The same characters face funny everyday situations','soap opera':'Continuing stories about the same people’s lives',
 'sports program':'One program centered on games or sport','sports show':'One program centered on games or sport',
 'talk show':'A host talks to invited guests','TV program':'One piece shown on a television service','show / shows':'Several individual programs listed together',
}
function Format({term}){
 const t=formatCopy[term],label=term==='chat show'||term==='talk show'?'guest-conversation':term==='sports program'||term==='sports show'?'sports-coverage':term
 return <Screen feature={label} label={t}>
 {term==='breakfast TV'?<g {...frame}>
  <rect x="54" y="29" width="57" height="50" rx="5" fill={ivory}/><circle cx="82" cy="50" r="10" fill={gold}/><path d="M82 35v-4m-13 8-4-3m31 3 3-3m-34 15h5m25 0h5" fill="none"/>
  <W x={83} y={71} t="07:15" size={10}/>
  <Person x={159} y={82} s={.83} c={blue} desk/><Person x={222} y={82} s={.83} id={1} desk/>
  <path d="M52 109h199v21H52Z" fill={ivory}/><W x={151} y={120} t="Morning updates and a guest" size={9.4}/>
 </g>:term==='chat show'||term==='talk show'?<g {...frame}>
  <path d="M49 104h206v28H49Z" fill={wood}/>
  <Person x={104} y={82} s={.83} reach/><Person x={201} y={82} s={.83} id={1} c={blue}/>
  <path d="M130 50h38v21h-10l-7 6v-6h-21Z" fill={ivory}/><path d="M153 82h31v18h-9l-5 5v-5h-17Z" fill={ivory}/>
  <W x={149} y={61} t="How?" size={8.4}/><W x={169} y={91} t="Like this." size={6.7}/>
 </g>:term==='children’s show'||term==='children’s TV'||term==='TV program'||term==='show / shows'?<g {...frame}>
  {(term==='children’s show'||term==='TV program')?<g>
   <rect x="73" y="35" width="156" height="91" rx="6" fill={ivory}/>
   <path d="M87 98q26-28 50 0 38-24 76 0v16H87Z" fill={moss}/>
   <circle cx="175" cy="56" r="9" fill={gold}/>
   <W x={152} y={51} t={term==='TV program'?'Harbor Stories':'Kite Club'} size={12}/>
   {term==='TV program'?<g><path d="M122 81h46l-8 11h-32Z" fill={clay}/><path d="M141 81V62l15 16h-15Z" fill={blue}/></g>:<><path d="M136 69l13-14 12 13-11 9Z" fill={clay}/><path d="M150 77q6 5-7 5" fill="none"/></>}
  </g>:<g>{(term==='children’s TV'?['Kite Club','Animal Hour','Make & Play']:['Kite Club','Harbor Stories','Evening Goals']).map((n,i)=><g key={n}>
   <rect x={54+i*68} y="44" width="60" height="67" rx="4" fill={i===0?ivory:i===1?'#becab6':'#d4bda9'}/>
   <path d={i===0?`M${70+i*68} 79l14-17 12 15-12 10Z`:i===1?`M${69+i*68} 85l11-15 9 7 8-11 5 19Z`:`M${68+i*68} 85h32v-22h-32Zm5-6 9-11 9 11`} fill={moss}/>
   <W x={84+i*68} y={100} t={n} size={7.5}/>
  </g>)}</g>}
 </g>:term==='costume drama'||term==='period drama'?<g {...frame}>
  <path d="M53 84h198m-198 31h198" fill="none" stroke={deep}/>{littleTrack({x:63,y:47,s:1.36})}
  <Person x={117} y={96} s={.62} c={blue}/><Person x={176} y={96} s={.62} c={clay} id={1}/>
  <path d="M105 93h24l8 24H97Z" fill={blue}/><path d="M166 91h20l12 27h-39Z" fill={clay}/>
  {term==='costume drama'?<path d="M155 81h44v39h-44Z" fill="none" stroke={gold} strokeWidth="2" strokeDasharray="3 2"/>:<><rect x="177" y="30" width="59" height="22" rx="3" fill={ivory}/><W x={206} y={42} t="1908" size={12}/></>}
 </g>:term==='news'||term==='current affairs'||term==='documentary'?<g {...frame}>
  {term==='news'?<><Person x={111} y={84} s={.89} desk c={blue}/><path d="M154 44h86v56h-86Z" fill={ivory}/><path d="M159 79q18-15 35 0 18-15 42 0m-73-28h65" fill="none" stroke={deep}/><W x={196} y={88} t="Flood this morning" size={8.4}/></>:term==='current affairs'?<><Person x={88} y={82} s={.78} desk/><Person x={220} y={82} s={.78} desk c={blue} id={1}/><path d="M120 46h70v47h-70Z" fill={ivory}/><W x={155} y={58} t="Why the flooding?" size={8}/><path d="M129 79l12-9 13 7 13-7 11 9" fill="none"/></>:<>
   <path d="M63 83q35-42 65-5 18-18 61 8 20-8 53 15v24H63Z" fill={blue}/><path d="M105 65v39m78-41v41m-75-29h73m-71 2 32 15 39-15" stroke={deep} fill="none"/><W y={49} t="The River and the City" size={11.5}/><W y={112} t="Archive photos and eyewitness accounts" size={8.7}/>
  </>}
 </g>:term==='sports program'||term==='sports show'?<g {...frame}>
  <rect x="53" y="38" width="116" height="81" rx="5" fill={moss}/>
  <path d="M60 47h101v63H60Zm50 0v63m-9-31a9 9 0 1 0 18 0 9 9 0 1 0-18 0" stroke={ivory} fill="none"/>
  <circle cx="85" cy="80" r="3" fill={clay}/><circle cx="123" cy="91" r="3" fill={blue}/><circle cx="132" cy="62" r="3" fill={clay}/>
  <W x={218} y={45} t="2 : 1" size={14}/><Person x={209} y={88} s={.73} desk/>
 </g>:<g {...frame}>
  {term==='satire'?<>
   <path d="M63 59h179v60H63Z" fill={ivory}/><path d="M71 105h154" fill="none"/>
   <Person x={87} y={83} s={.60} c={clay} reach/><path d="M144 63h84v39h-84Z" fill={stone}/>
   <W x={186} y={73} t="Fewer cars!" size={9}/><W x={188} y={88} t="More parking?" size={9}/>
  </>:<>
   <path d="M69 77h166v50H69Z" fill={term==='sitcom'?'#c2a385':'#9daea6'}/>
   <Person x={105} y={86} s={.68} c={blue}/><Person x={153} y={86} s={.68} c={moss} id={1}/><Person x={200} y={86} s={.68} c={clay}/>
   <path d={term==='sitcom'?'M108 49l5 7m47-12 3 8m24-7 5 6':'M103 50h99'} stroke={deep} fill="none"/>
   {term==='soap opera'&&<W y={43} t="Part 36 · The secret returns" size={10}/>}
  </>}
 </g>}
 </Screen>
}
const timelineCopy={
 adverts:'Several short messages promoting products',
 'commercial break':'Regular programming pauses while paid messages play',
 episode:'One installment of the same ongoing story',
 preview:'A short look at what will play next',
 series:'All the installments belonging to the same show',
 'TV schedule':'Which programs are on, by time and channel',
 commercial:'One paid message promoting a product',
 'season / seasons':'One group of episodes released as a set',
 'video on demand':'Choose a program from the catalog and play it now',
 'catch-up TV':'Play a program you missed when it was first shown',
 record:'Save the program so you can play it later',
}
function Card({x,y,w=60,h=66,title,subtitle,fill=ivory,active=false}){
 return <g {...frame}>
 <rect x={x} y={y} width={w} height={h} rx="5" fill={fill} stroke={active?clay:ink} strokeWidth={active?2.0:1.15}/>
 <path d={`M${x+9} ${y+h*.56}l${w*.23} ${-h*.25} ${w*.17} ${h*.11} ${w*.15} ${-h*.22} ${w*.20} ${h*.26}Z`} fill={moss} stroke="none"/>
 <W x={x+w/2} y={y+h*.72} t={title} size={w<57?7.35:8.6}/>
 {subtitle&&<W x={x+w/2} y={y+h*.88} t={subtitle} size={w<57?6.8:7.5} weight={520}/>}
 </g>
}
function Product({x,y,id,s=1}){
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
 {id===0?<g><circle cx="-12" cy="8" r="8" fill={ivory}/><circle cx="13" cy="8" r="8" fill={ivory}/><path d="M-12 8-1-3l8 11h-8L-5-4m12 12 5-16 4-3m-19 7h-6" fill="none" stroke={clay} strokeWidth="2"/></g>:id===1?<g><path d="M-19 11q-5-13 7-18 14-6 29 2 8 9 1 16Z" fill={gold}/><path d="M-10-5l7 6m3-7 6 6m4-4 6 5" fill="none" stroke={ivory}/></g>:<g><path d="M-5-15H5v7l5 6v18h-20V-2l5-6Z" fill={blue}/><path d="M-8 3H8" fill="none" stroke={ivory} strokeWidth="2.4"/></g>}
 </g>
}
function Series({term}){
 const ads=term==='adverts'||term==='commercial'
 const whole=term==='series'
 return <Screen feature={term==='episode'?'one-episode':term==='season / seasons'?'season-inside-series':term==='series'?'whole-series':term} label={timelineCopy[term]}>
 {ads?<g>
  {term==='commercial'?<><rect x="102" y="33" width="100" height="91" rx="6" fill={ivory} stroke={clay} strokeWidth="2"/><Product x={152} y={68} id={0} s={1.30}/><W y={101} t="Bright Bikes" size={9.5}/><W y={113} t="Ride for less" size={8}/></>
  :['Bright Bikes','North Bakery','Clear Water'].map((x,i)=><g key={x}><rect x={53+i*69} y="39" width="61" height="78" rx="5" fill={[ivory,'#d6c2a7','#c3d1bd'][i]} stroke={ink}/><Product x={83+i*69} y={66} id={i} s={.91}/><W x={84+i*69} y={93} t={x} size={8.2}/><W x={84+i*69} y={106} t={['Ride for less','Fresh today','Refill here'][i]} size={7.4}/></g>)}
 </g>:term==='commercial break'?<g {...frame}>
  <rect x="54" y="45" width="196" height="70" rx="5" fill={ivory}/>
  <path d="M60 73h45v23H60Zm138 0h45v23h-45Z" fill={moss}/>
  <path d="M110 73h24v23h-24m30-23h22v23h-22m28-23h24v23h-24Z" fill={clay}/>
  <W x={152} y={58} t="A pause in the program" size={9.6}/>
  <W x={152} y={106} t="Paid spots" size={8.8}/><W x={83} y={85} t="Part 1" size={8.4}/><W x={219} y={85} t="Part 2" size={8.4}/>
 </g>:term==='episode'||term==='season / seasons'||whole?<g {...frame}>
  <path d="M51 34h202v89H51Z" fill={whole?'#c3d0b6':ivory}/>
  <W y={45} t="Harbor Stories" size={11.2}/>
  {[0,1].map(i=><g key={i}>
   <rect x={58+i*96} y="57" width="91" height="54" rx="4" fill={term==='season / seasons'&&!i?'#c9d2b8':'#dedfc9'} stroke={term==='season / seasons'&&!i?clay:deep}/>
   <W x={103+i*96} y={66} t={'Set '+(i+1)} size={8}/>
   {[0,1,2].map(j=><g key={j}><rect x={64+i*96+j*28} y="77" width="22" height="22" rx="3" fill={!i&&j===1&&term==='episode'?clay:ivory}/><W x={75+i*96+j*28} y={89} t={String(j+1)} size={9}/></g>)}
  </g>)}
 </g>:term==='TV schedule'?<g {...frame}>
  <rect x="54" y="34" width="195" height="87" rx="6" fill={ivory}/>
  {['17:00','18:00','19:00'].map((x,i)=><W key={x} x={113+i*49} y={48} t={x} size={8.7}/>)}
  {['01','02','03'].map((x,i)=><g key={x}><W x={69} y={66+i*18} t={x} size={8.3}/><rect x="86" y={60+i*18} width={[48,93,67][i]} height="12" rx="2" fill={moss}/><rect x={90+[48,93,67][i]} y={60+i*18} width={149-[48,93,67][i]} height="12" rx="2" fill="none"/></g>)}
  <path d="M130 45v69" stroke={clay} strokeWidth="1.8"/>
 </g>:term==='preview'?<>
  <Card x={64} y={39} w={76} h={76} title="Harbor Stories" subtitle="Next at 18:00" active/>
  <path d="M151 74h21m-6-5 6 5-6 5" stroke={deep} strokeWidth="2" fill="none"/>
  <rect x="180" y="49" width="60" height="55" rx="5" fill={ivory}/>
  <W x={210} y={71} t="0:24" size={12}/><W x={210} y={89} t="A short clip" size={8}/>
 </>:<>
   <Card x={55} y={38} w={65} h={76} title={term==='catch-up TV'?'Missed it?':term==='record'?'On now':'From the library'} subtitle={term==='catch-up TV'?'Aired yesterday':term==='record'?'Live broadcast':'Pick any title'} active/>
   <path d="M128 75h35m-7-5 7 5-7 5" fill="none" stroke={deep} strokeWidth="2"/>
   <Card x={172} y={38} w={76} h={76} title="Harbor Stories" subtitle={term==='record'?'Save for later':'Play now'} fill="#c6d0b9"/>
   {term==='record'?<circle cx="220" cy="63" r="6" fill={clay}/>:<path d="M213 51v17l12-8Z" fill={deep}/>}
 </>}
 </Screen>
}
const personCopy={
 'couch potato':'Someone who spends a lot of time on the couch watching TV',
 host:'The person welcoming guests and guiding the show',
 interview:'One person asks questions; the other answers',
 'news anchor':'The person who presents and links the news reports',
 newsreader:'The person who reads the news bulletin on air',
 presenter:'The person who introduces a program to viewers',
 reporter:'The person describing events from where they happen',
}
function People({term}){
 const live=term==='reporter',news=term==='newsreader'||term==='news anchor',question=term==='interview'||term==='host'
 if(term==='couch potato')return <g data-tv66-feature="watching-on-the-couch">
   <rect x="30" y="27" width="244" height="117" rx="10" fill={stone}/>
   <path d="M38 116h225v22H38Z" fill={wood}/><g {...frame}><path d="M50 122V89q0-8 11-9h33q14 2 14 15h55v29Z" fill={moss}/>
   <path d="M66 102q8-14 19-8l29 6 39 5v9l-28 5H67Z" fill={blue}/><circle cx="72" cy="96" r="9" fill={skin}/>
   <path d="M64 94q0-11 8-11 8 0 10 8l-10 2Z" fill={ink}/>
   <path d="M175 63h73v49h-73Zm37 49v9m-12 0h24" fill={blue}/><path d="M234 74 184 99m32-27-31 15" stroke={ivory} strokeWidth="1.2"/>
   </g><W y={161} t={personCopy[term]} size={9.6}/>
 </g>
 return <Screen feature={news?'news-desk':term} label={personCopy[term]}>
 {question?<g {...frame}>
  <path d="M49 102h207v28H49Z" fill={wood}/>
  <Person x={103} y={85} s={.84} reach c={blue}/><Person x={206} y={85} s={.84} id={1}/>
  <path d="M137 47h38v17h-20l-6 6v-6h-12Z" fill={ivory}/><W x={155} y={55} t={term==='host'?'Welcome!':'What happened?'} size={term==='host'?7.6:5.2}/>
  {term==='interview'&&<><path d="M177 72h39v15h-14l-5 6v-6h-20Z" fill={ivory}/><W x={197} y={80} t="I saw it." size={6.5}/></>}
 </g>:news?<g {...frame}>
  <Person x={145} y={81} s={1.06} desk c={blue}/>
  <path d="M58 50h42v31H58Zm149 0h42v31h-42Z" fill={ivory}/><path d="M62 68h34m-32-6h28m120 10 11-12 8 8 12-7" fill="none"/>
  {term==='newsreader'?<><path d="M146 93h53v30h-53l-9-9Z" fill={ivory}/><path d="M150 103h43m-43 5h35m-35 5h41" fill="none" stroke={deep}/></>:<><path d="M63 105h38m111 0h32" stroke={deep} fill="none" strokeDasharray="2 2"/><W x={83} y={114} t="Report 1" size={7.2}/><W x={229} y={114} t="Report 2" size={7.2}/></>}
 </g>:<g {...frame}>
  {live?<><path d="M56 85h190m-172 0v-28h39v28m91 0V45h26v40" stroke={deep} fill="none"/><rect x="210" y="30" width="37" height="16" rx="2" fill={ivory}/><W x={229} y={38} t="On site" size={7.5}/></>:<><path d="M158 39h88v63h-88Z" fill={ivory}/><W x={202} y={60} t="Today in the garden" size={8.1}/><path d="M183 90q10-20 35-13" stroke={deep} fill="none"/></>}
  <Person x={112} y={76} s={.87} reach c={live?clay:blue}/>
  {live&&<path d="M146 79l-16-15m-1-1 2-3" stroke={ink} strokeWidth="3.6" fill="none"/>}
 </g>}
 </Screen>
}
function DeviceMeaning({term}){
 return <Screen feature={term==='channel'?'broadcast-number':'sound-level'} label={term==='channel'?'A numbered service showing its own programs':'How loud the sound is'}>
 {term==='channel'?<g>{['01','02','03'].map((n,i)=><Card key={n} x={56+i*67} y={40} w={61} h={72} title={n} subtitle={['Local news','Evening goals','Music stages'][i]} active={i===1}/>)}</g>:<g {...frame}>
 <path d="M80 70h16l17-13v45L96 89H80Z" fill={deep}/><path d="M117 69q14 10 0 22m5-30q24 21 0 39" fill="none" stroke={deep}/>
 {[0,1,2,3,4,5].map(i=><rect key={i} x={140+i*14} y={96-i*6} width="10" height={8+i*6} rx="2" fill={i<4?moss:'#cbd6c1'}/>)}
 </g>}
 </Screen>
}
export function Television66Context({term}){
 return <VocabSvgCanvas bg={paper}><g data-tv66-art={term}>{menu.includes(term)?<Format term={term}/>:lineTerms.includes(term)?<Series term={term}/>:people.includes(term)?<People term={term}/>:<DeviceMeaning term={term}/>}</g></VocabSvgCanvas>
}
