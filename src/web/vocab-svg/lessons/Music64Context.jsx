import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#425752',paper='#e9ebdd',card='#dde3d2',ivory='#ece5cf',pale='#c5d1b9',green='#78988c',dark='#54746b',wood='#b69c7c',clay='#a87366',skin='#bb8e74',blue='#7e959a',gold='#b69969'
const frame={stroke:ink,strokeWidth:1.35,strokeLinecap:'round',strokeLinejoin:'round'}
const groups=['band','choir','group','guitar player','orchestra','singer','solo','perform','rehearse','festival','busk']
const roles=['composer','compose','conductor']
const formats=['album','playlist','lyrics','melody','song','streaming','record']
const styles={
 'classical':['A string trio','violin','violin','cello'],
 'country':['Fiddle and acoustic guitar','violin','guitar','mic'],
 'hip-hop':['MC, beats and turntables','mic','deck','pads'],
 jazz:['Trio with an improvised horn part','horn','bass','drums'],
 latin:['One salsa band: piano and congas','keys','conga','horn'],
 opera:['Sung drama with an orchestra','mic','mic','violin'],
 pop:['Lead voice with keys and drums','mic','keys','drums'],
 rap:['Rhymed words over a backing beat','mic','pads','mic'],
 'rock (music)':['Electric guitar, bass and drums','electric','bass','drums'],
 soul:['Lead singer and backing voices','mic','mic','keys'],
}
const nouns=['cello','violin','instrument']
export const music64Terms=Object.freeze([...nouns,...groups,...roles,...formats,...Object.keys(styles)])
function Word({x=152,y,text,size=11.2,weight=650,color=ink}){
 return <text x={x} y={y} fill={color} dominantBaseline="middle" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{text}</text>
}
function Stage({audience=false,street=false}){
 return <>
  <rect x="24" y="15" width="256" height="125" rx="11" fill={street?'#d7ddc8':card}/>
  <path d="M24 108h256v31H24Z" fill={street?'#bfb7a0':'#c7b89e'}/>
  <path d="M24 120h256m-256 12h256" fill="none" stroke="#ada995"/>
  {street?<g {...frame}><path d="M31 105V27h64v78m153 0V48h27v59" fill="#d4c5ab"/><path d="M40 65h43V36H40Zm0 11h43v29H40Z" fill={blue}/><path d="M232 104V38q-5-16-16-10m-5 3h11l-4-6Z" fill={gold}/></g>:<><path d="M29 37h245M29 51h245" stroke="#c2cbb7"/><path d="M40 103V26m222 0v77" stroke={blue} strokeWidth="3"/></>}
  {audience&&<g fill={dark}>{[42,61,84,106,128,150,172,194,216,238,260].map((x,i)=><path key={x} d={`M${x-7} 139v-5q1-5 7-6 7 1 8 6v5ZM${x-4} 126a4 4 0 1 0 8 0 4 4 0 1 0-8 0`} transform={i%2?'translate(0 -2)':undefined}/>)}</g>}
 </>
}
function Device({kind='mic',x=0,y=0,s=1,color=clay}){
 const path={
 guitar:'M-18 2q1-7 10-5 5-6 11-1 3 2 1 5l22-8 2 3L9 5q3 5-2 10-5 4-12 2-14 1-13-9Z',
 electric:'M-20 4l9-4 3-7 7 4 5 4L25-6l4 3L9 6l-4 10-9-4-10 4Z',
 bass:'M-15 4l6-5 8 1 4 3 28-14 3 4L7 8l-4 9-17-3Z',
 violin:'M-16 0q-5-7 4-10 7-3 8 3 9-4 10 2l22-4 2 3L6 1q0 10-9 10-1 6-9 2-10-2-4-8Z',
 cello:'M-12-3q-7-7 0-10 11-5 12 3 10-2 10 7 0 3-2 5 12 4 6 14-6 9-18 5-11-3-11-9 0-5 5-8Z',
 horn:'M-16-11h7v13q0 8 10 8 9 0 9-9L7-10h18L21 2q-3 16-18 15-14 0-15-12v-9h-6Z',
 }
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...frame}>
  {path[kind]&&<path d={path[kind]} fill={kind==='horn'?gold:color}/>}
  {['guitar','electric','bass','violin'].includes(kind)&&<><path d={kind==='violin'?'M-12 1l41-7':'M-13 8 28-3'} stroke={ivory} strokeWidth=".9"/>{kind==='guitar'&&<circle cx="-4" cy="6" r="3.6" fill={ink} stroke="none"/>}</>}
  {kind==='violin'&&<path d="M-21 16 5-14" stroke={wood} strokeWidth="2"/>}
  {kind==='cello'&&<><path d="M0 18l1-52-4-5h7l4 7-2 49m-9 7v7" fill="none"/><path d="M-18 13 18-7" stroke={gold} strokeWidth="2"/></>}
  {kind==='mic'&&<><path d="M-4 22H7M1 22V-9" fill="none"/><path d="M1-9 16-18" strokeWidth="3"/><ellipse cx="16" cy="-18" rx="4" ry="3.2" fill={blue}/></>}
  {kind==='deck'&&<><rect x="-24" y="-9" width="48" height="25" rx="4" fill={blue}/><circle cx="-11" cy="3" r="8" fill={ink}/><circle cx="11" cy="3" r="8" fill={ink}/><path d="M-11 0v6m22-6v6M0-3V9" stroke={ivory}/></>}
  {kind==='pads'&&<><rect x="-19" y="-5" width="40" height="20" rx="4" fill={blue}/><path d="M-13 0h27m-27 5h27m-27 5h27m-22-11v13m8-13v13m8-13v13" stroke={ivory}/></>}
  {kind==='keys'&&<><path d="M-26-6h54l-4 19h-49Z" fill={ivory}/><path d="M-19-6v18m8-18v18m8-18v18m8-18v18m8-18v18m8-18v18m-30-18v7m15-7v7m15-7v7" fill="none"/><path d="M-20 13 21 25m0-12-41 12"/></>}
  {kind==='drums'&&<><circle cx="2" cy="9" r="13" fill={color}/><circle cx="2" cy="9" r="9" fill={ivory}/><path d="M-19-7v24m39-24v24m-25-26h18m-50 1h19m25 0h21" fill="none"/><ellipse cx="-21" cy="-7" rx="8" ry="2.4" fill={gold}/><ellipse cx="22" cy="-7" rx="8" ry="2.4" fill={gold}/></>}
  {kind==='conga'&&<><path d="M-12 1q-1 7 4 19h8Q5 10 4 1m2-6q-1 10 5 24h7q6-13 4-24" fill={clay}/><ellipse cx="-4" cy="1" rx="8" ry="3" fill={ivory}/><ellipse cx="14" cy="-5" rx="8" ry="3" fill={ivory}/></>}
 </g>
}
function Person({x,y,kind='mic',s=1,color=green,tone=skin,seated=false,sheet=false,shoulder=false,sung=false,hair=0}){
 const lower=seated?'M-11 38-20 50v17m31-29 18 12v17':'M-9 38l-7 29m25-29 7 29'
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s})`}>
  {seated&&<path d="M-19 45h36m-32 0-8 22m33-22 9 22" stroke={wood} strokeWidth="3"/>}
  <path d={lower} stroke={dark} strokeWidth="6" fill="none"/>
  <path d={seated?'M-24 67h9m41 0h9':'M-21 67h9m24 0h9'} fill="none" strokeWidth="3"/>
  <path d="M-20 40l4-36q5-7 15-7 11 0 16 7l5 36Z" fill={color}/>
  <path d="M-4-5v-8h8v8" fill={tone}/>
  <ellipse cx="0" cy="-20" rx="12" ry="15" fill={tone}/>
  <path d={['M-12-19q-6-13 7-17 14-5 18 10l-4 4q-7-3-11-8-3 5-10 8Z','M-13-19v-9q0-10 12-10 14 0 14 12v8l-4-5-3-8-16 8Z','M-13-18q-5-21 12-21 18-1 15 19l-5-2q-1-6-6-9l-12 7Z'][hair%3]} fill={ink}/>
  <path d="M-4-20h.7m7 0h.7" fill="none" strokeWidth="1"/>
  {kind==='mic'||sung?<><ellipse cx="5" cy="-13" rx="2.7" ry="2.35" fill={clay}/><path d="M12-18q4 2 4 5m0-9q5 2 6 6" fill="none" stroke={clay} strokeWidth="1.1"/></>:<path d="M-1-13l3-1" fill="none" strokeWidth="1"/>}
  {shoulder?<Device kind="violin" x={17} y={-4} s={.85}/>:sheet?<path d="M-12 14l12 3 12-3v11L0 28l-12-3Zm12 3v11" fill={ivory}/>:kind?<Device kind={kind} x={kind==='mic'?8:0} y={kind==='cello'?42:kind==='mic'?3:26} s={kind==='mic'?1:1}/>:null}
  <path d={shoulder?'M-15 6l5 13 21-20m4 12 15 6 6-23':sheet?'M-15 10l-4 9 7 6m27-15 4 9-7 6':kind==='mic'?'M-15 11l-4 15m34-15 4 7 7-20':kind==='cello'?'M-15 10l10 10m20-7 1 19-15 5':kind?'M-15 12l-7 13 9 5m28-18 6 12-12 5':'M-15 10l-5 16m35-16 5 16'} fill="none" stroke={tone} strokeWidth="4.3"/>
 </g>
}
function Genre({term}){
 const [example,a,b,c]=styles[term]
 if(term==='opera')return <g data-music64-feature="genre-example">
 <Stage/>
 <g {...frame}><path d="M24 20h256v10q-58 16-128 0-74 16-128 0Z" fill={clay}/><path d="M24 30h18l-7 55-11-4Zm256 0h-18l7 55 11-4Z" fill={clay}/></g>
 <Person x={123} y={57} kind={null} sung s={.80} color={clay}/>
 <Person x={180} y={57} kind={null} sung s={.80} color={green} hair={1}/>
 <path d="M57 115h190v24H57Z" fill="#bda78c"/>
 {[90,132,174,216].map((x,i)=><g key={x}><circle cx={x} cy="128" r="4.7" fill={ink}/><path d={`M${x-5} 139l2-8h6l2 8`} fill={blue}/><Device kind="violin" x={x+5} y={134} s={.26}/></g>)}
 <Word y={152} text={example}/><Word y={165} size={8.9} weight={510} text="One musical example"/>
 </g>
 return <g data-music64-feature="genre-example"><Stage audience={term==='opera'||term==='pop'}/>
  <path d="M66 30h171" stroke="#aebaa3"/>
  <Person x={74} y={70} kind={a} s={.76} color={green}/>
  <Person x={151} y={69} kind={b} s={.81} hair={1} color={blue} tone="#c7a88a"/>
  <Person x={228} y={70} kind={c} s={.76} hair={2} color={clay} tone="#9f755e"/>
  <Word y={152} text={example}/><Word y={165} size={8.9} weight={510} text="One musical example"/>
 </g>
}
const sceneCopy={band:'A set of musicians playing together',choir:'Voices rehearsing the same piece',group:'Several people making music together','guitar player':'The person playing the guitar',orchestra:'Several instrument sections play together',singer:'The person making the music with their voice',solo:'One musician has the part on their own',perform:'The audience is here to hear the piece',rehearse:'Practice the piece before the audience arrives',festival:'Several music acts share an event',busk:'Play in a public place for passersby'}
function GroupScene({term}){
 if(term==='festival')return <g data-music64-feature="festival">
  <Stage audience/><path d="M48 47 151 29l103 18v52H48Z" fill="#afbbac" stroke={ink} strokeWidth="1.25"/>
  {[['14:00','Folk trio'],['16:00','Choir'],['18:00','Brass band']].map(([time,name],i)=><g key={time}>
   <rect x={56+i*66} y="58" width="60" height="39" rx="3" fill={ivory}/><Word x={86+i*66} y={69} text={time} size={10}/><Word x={86+i*66} y={84} text={name} size={8.7}/>
  </g>)}<Word y={157} text={sceneCopy[term]}/>
 </g>
 const types={band:['guitar','drums','bass'],choir:['mic','mic','mic','mic','mic'],group:[null,null,null],orchestra:['violin','violin','cello','horn','horn'],perform:['mic','guitar','drums'],rehearse:['mic','guitar','drums']}
 const ensemble=types[term],voice=term==='singer',busk=term==='busk',solo=term==='solo',guitar=term==='guitar player'
 return <g data-music64-feature={term}>
  <Stage audience={term==='perform'} street={busk}/>
  {term==='rehearse'&&<g {...frame}><path d="M72 31h44v29H72Z" fill={ivory}/><path d="M94 36v16m-8-10h16" stroke={dark}/><path d="M209 33h32v24h-32Z" fill="#c5d0be"/><Word x={225} y={46} text="2×" size={10}/></g>}
  {ensemble?ensemble.map((kind,i)=><Person key={i} x={152+(i-(ensemble.length-1)/2)*(ensemble.length===5?43:70)} y={73} kind={kind} s={ensemble.length===5?.74:.86} seated={term==='orchestra'} sheet={term==='choir'} sung={term==='choir'} hair={i} color={[blue,green,clay][i%3]} tone={['#ab7c65','#d4ad89','#a57d68'][i%3]}/>)
  :<><Person x={busk?114:147} y={59} kind={voice?'mic':solo?'violin':'guitar'} s={1.02} seated={guitar}/>
    {solo&&<><path d="M70 78h26l3 35H68Zm139 0h26l2 35h-30Z" fill="none" stroke="#97a38c" strokeWidth="1.25" strokeDasharray="2 3"/><path d="M121 28h58" stroke={gold} strokeWidth="2"/></>}
    {busk&&<><Person x={211} y={79} kind={null} s={.66} color={blue}/><path d="M65 120q29-15 56-3l-6 13-43 1Z" fill={dark} stroke={ink}/><circle cx="91" cy="121" r="2.5" fill={gold}/><circle cx="103" cy="123" r="2.4" fill={gold}/></>}
    {guitar&&<path d="M204 49h-25l-17-14" fill="none" stroke={dark} strokeWidth="1.65"/>}
  </>}
  <Word y={157} text={sceneCopy[term]}/>
 </g>
}
function Notes({x,y,w=80,tune=false}){
 return <g fill="none" stroke={dark} strokeWidth="1">
 {Array.from({length:5},(_,i)=><path key={i} d={`M${x} ${y+i*4.9}h${w}`}/>)}
 {(tune?[3,1,2,0,1]:[2,3,1,2,0]).map((level,i)=><g key={i} transform={`translate(${x+9+i*w*.18} ${y+level*4.9})`}><ellipse rx="3.1" ry="2" transform="rotate(-20)" fill={clay} stroke="none"/><path d="M2-1v-11" stroke={clay} strokeWidth="1.35"/></g>)}
 </g>
}
function ShareMusic({term}){
 const display={
 album:'A set of tracks released as one work',playlist:'Pick tracks from several releases and put them in order',
 lyrics:'The words sung in the piece',melody:'The tune goes up and down in pitch',song:'The complete piece you can sing or play',
 streaming:'Play from a service as the track arrives',record:'Capture the performance so it can play back later',
 }[term]
 if(term==='melody')return <g data-music64-feature="pitch-not-timing"><rect x="37" y="25" width="230" height="101" rx="12" fill={card}/>
  <path d="M66 102H241m-175 0V46m0 0-4 7m4-7 4 7" stroke={dark} fill="none"/>
  <Word x={46} y={48} text="high" size={7.5}/><Word x={46} y={101} text="low" size={7.5}/>
  <path d="M81 89l36-13 40 6 37-28 36 16" fill="none" stroke={dark} strokeWidth="2.2"/>
  {[[81,89],[117,76],[157,82],[194,54],[230,70]].map(([x,y])=><g key={x}><ellipse cx={x} cy={y} rx="4.2" ry="3" fill={clay}/><path d={`M${x+3} ${y}v-10`} stroke={clay} strokeWidth="1.3"/></g>)}
  <Word y={150} text={display}/>
 </g>
 const now=term==='streaming',capture=term==='record',text=term==='lyrics',song=term==='song',list=term==='playlist'
 return <g data-music64-feature={term}>
 <rect x="33" y="24" width="238" height="113" rx="11" fill={card}/>
 {now||capture?<g {...frame}>
  {now?<path d="M55 80q-6-3-6-11 1-10 13-11 4-12 16-10 8 1 13 10 14 0 14 12-2 11-14 11Z" fill={ivory}/>:<Device kind="mic" x={71} y={69} s={1.3}/>}
  <path d="M115 72h47m0 0-7-5m7 5-7 5m-37 10h29" fill="none" stroke={dark} strokeWidth="2"/>
  <rect x="168" y="39" width="75" height="78" rx="6" fill={ivory}/>
  <path d="M180 83h51m-47-21 6-8 7 9 5-13 5 12 8-4 7 4" fill="none" stroke={dark}/>
  <path d="M183 96h36" fill="none" stroke={blue} strokeWidth="2.4"/>
  {capture?<circle cx="222" cy="97" r="4.5" fill={clay}/>:<path d="M223 92v11l9-5Z" fill={green}/>}
  <Word x={76} y={110} text={now?'Music service':'Live sound'} size={8.7}/>
 </g>:text||song?<g {...frame}><rect x="66" y="31" width="172" height="92" rx="8" fill={ivory}/>
  <Word y={46} text="Across the water" size={10}/>
  {song&&<Notes x={88} y={66} w={128} tune/>}
  <rect x="86" y={song?94:59} width="132" height={song?20:49} rx="3" fill={text?'#d4dfc5':card} stroke={text?dark:'none'}/>
  <Word y={song?104:72} text="Carry me across the water" size={10} weight={550}/>
  {text&&<><Word y={86} text="The lantern leads me home" size={10} weight={550}/><Word y={99} text="I follow where it shines" size={10} weight={550}/></>}
 </g>:<g {...frame}>
  <rect x="58" y="34" width="56" height="67" rx="6" fill={list?ivory:green}/><circle cx="86" cy="63" r="16" fill={list?card:dark}/><circle cx="86" cy="63" r="4" fill={ivory}/>
  {list&&<><rect x="66" y="83" width="49" height="33" rx="3" fill={clay}/><rect x="78" y="95" width="43" height="27" rx="3" fill={gold}/></>}
  <rect x="135" y="36" width="108" height="83" rx="6" fill={ivory}/>
  <Word x={189} y={48} text={list?'My morning mix':'Harbor songs'} size={10}/>
  {['Across the water','Morning tide','The lights go out'].map((s,i)=><g key={s}>
   <rect x="144" y={56+i*18} width="12" height="11" rx="2" fill={list?[green,clay,gold][i]:green} stroke="none"/>
   <Word x={194} y={62+i*18} text={s} size={7.9} weight={550}/>
  </g>)}
 </g>}
 <Word y={154} text={display} size={display.length>50?10:11.2}/>
 </g>
}
function Role({term}){
 if(term==='conductor')return <g data-music64-feature="leader-faces-players">
 <Stage/><Person x={66} y={76} s={.65} kind="violin" seated/><Person x={236} y={76} s={.65} kind="violin" seated color={blue}/>
 <g {...frame}>
 <path d="M119 119l10-34q12-15 22-14 20 0 26 15l11 33Z" fill={blue}/>
 <ellipse cx="151" cy="60" rx="15" ry="18" fill={ink}/>
 <path d="M133 86 113 69m57 17 27-39" stroke={blue} strokeWidth="11" fill="none"/>
 <circle cx="197" cy="46" r="5" fill={skin}/><path d="M196 44l30-13" strokeWidth="2.5"/>
 <path d="M127 107q12-8 23 0 12-7 25-1l-6 13-19-3-23 3Z" fill={ivory}/>
 </g><Word y={157} text="The person who cues and leads the players"/>
 </g>
 return <g data-music64-feature="writing-the-score"><rect x="26" y="17" width="252" height="116" rx="11" fill={card}/>
 <path d="M42 101h220v27H42Z" fill={wood}/>
 <Person x={82} y={64} kind={null} s={.94} seated/>
 <g {...frame}>
  <path d="M126 48q34-8 65 2 26-11 56 0v70q-28-7-56-1-33-10-65-1Z" fill={ivory}/>
  <path d="M191 51v67" fill="none"/><Notes x={132} y={81} w={50}/><Notes x={195} y={81} w={45} tune/>
  <path d="M99 87q23-9 46-19" stroke={skin} strokeWidth="9" fill="none"/>
  <path d="M141 68l17 20" stroke={dark} strokeWidth="3" fill="none"/>
 </g><Word y={157} text={term==='composer'?'The person who writes the music':'Create music and write down its notes'}/>
 </g>
}
function StringSize({term}){
 const pair=term==='instrument'
 return <g data-music64-feature={term==='cello'?'endpin-supported':term==='violin'?'held-at-shoulder':'different-instruments'}>
 <Stage/>
 {(pair||term==='violin')&&<g><Person x={pair?83:145} y={64} kind={null} s={1} shoulder/></g>}
 {(pair||term==='cello')&&<><Person x={pair?215:148} y={62} kind="cello" s={1.15} seated color={blue}/><path d={`M${pair?211:144} 120v12`} stroke={dark} strokeWidth="1.6"/><path d={`M${pair?198:131} 132h26`} stroke={dark} strokeWidth="1.4"/></>}
 <Word y={157} text={pair?'Two different objects used to make music':term==='cello'?'Large strings between the knees, endpin on the floor':'Small strings supported at the shoulder'} size={term==='cello'?10.4:11.2}/>
 </g>
}
export function Music64Context({term}){
 return <VocabSvgCanvas bg={paper}><g data-music64-art={term}>
 {nouns.includes(term)?<StringSize term={term}/>:groups.includes(term)?<GroupScene term={term}/>:roles.includes(term)?<Role term={term}/>:formats.includes(term)?<ShareMusic term={term}/>:styles[term]?<Genre term={term}/>:null}
 </g></VocabSvgCanvas>
}
