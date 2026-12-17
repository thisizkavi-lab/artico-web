import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#4d574c',paper='#eae8d7',light='#eee7cf',stone='#d5ddc6',moss='#789587',deep='#617b6e',clay='#ac7a6a',
 blue='#8197a0',shadow='#9eaa96',wood='#bca488',skin='#c49679',gold='#bd9f6e',dusk='#53696b'
const frame={stroke:ink,strokeWidth:1.36,strokeLinecap:'round',strokeLinejoin:'round'}
const genres=['comedy','horror','musical','plays (performance)','romantic comedy','shows','thriller','tragedy']
const people=['audience','cast','director','hero','main character','usher','villain','character']
const venues=['balcony (theater)','circle','multiplex','opera house','orchestra pit','orchestra seating','stalls','theater']
const production=['performance','applause','dialog / dialogue','script','subtitles','sets','props','stage','special effects','stunt','scene']
export const theater65Terms=Object.freeze([...genres,...people,...venues,...production])
function Word({x=152,y,text,size=10.8,color=ink,weight=655}){
 return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fill={color} fontSize={size} fontWeight={weight} fontFamily="system-ui,sans-serif">{text}</text>
}
function Room({dark=false}){
 return <>
  <rect x="23" y="18" width="258" height="123" rx="11" fill={dark?'#9daea0':stone}/>
  <path d="M23 104h258v37H23Z" fill={dark?'#728577':'#c8b79a'}/>
  <path d="M24 120h256m-256 11h256" fill="none" stroke={dark?'#728976':'#aaa187'}/>
 </>
}
function Actor({x,y,s=1,c=moss,t=skin,id=0,arms='normal',look=1}){
 const heads=['M-13-9q-8-16 6-22 16-5 20 10l-3 7q-7-4-10-9-6 6-13 8Z','M-13-11q-4-15 8-20 14-5 18 11l-5 3-3-7-14 7Z','M-14-11q-5-21 13-20 17-2 18 16l-8-2-5-10-14 9Z']
 let hand=arms==='reach'?'M-16 9l-11 11m43-11 15-16':arms==='open'?'M-16 8-34-4m50 12 18-17':arms==='bag'?'M-16 7l-10 21 11-3m31-19 7 19-12-5':arms==='counter'?'M-16 4l-9 12 17 5m24-16 9 12-15 4':'M-16 7l-6 20m38-20 7 20'
 return <g transform={`translate(${x} ${y}) scale(${s*look} ${s})`} {...frame}>
  <path d="M-9 29l-5 24m23-24 5 24" stroke={deep} strokeWidth="6" fill="none"/>
  <path d="M-20 54h9m22 0h9" fill="none" strokeWidth="3"/>
  <path d="M-21 32l5-33q5-7 16-7 10 0 17 7l5 33Z" fill={c}/>
  <path d="M-4-8v-8h8v8" fill={t}/>
  <ellipse cx="0" cy="-18" rx="13" ry="15" fill={t}/>
  <path d={heads[id%3]} fill={ink}/>
  <path d="M-5-17h1.1m8 0h1.1m-4 7 3-1" fill="none" strokeWidth="1"/>
  <path d={hand} fill="none" stroke={t} strokeWidth="4.5"/>
  {arms==='bag'&&<><path d="M-15 22h26v17h-26Z" fill={gold}/><path d="M-7 22v-5H4v5" fill="none"/></>}
 </g>
}
function Curtain({small=false}){
 return <g {...frame}>
  <path d={small?'M48 26h207v13q-54 14-103 1-48 13-104 0Z':'M23 18h258v25q-56 15-129 2-75 14-129-2Z'} fill={clay}/>
  <path d="M23 32h33l-12 72 7 25H23Zm258 0h-33l12 72-7 25h28Z" fill={clay}/>
  <path d="M40 51l-8 70m231-70 8 70" stroke="#c8a592" fill="none"/>
 </g>
}
function Rows({looking=false,x=48,w=208,y=121,n=10,color=deep}){
 return <g fill={color} data-theater65-part="rows-of-viewers">
 {Array.from({length:n},(_,i)=>{const xx=x+i*w/(n-1),yy=y+(i%2===0?1:0);return <g key={i}><circle cx={xx} cy={yy} r="4.0"/><path d={`M${xx-6} ${yy+12}l1-7q4-3 10 0l1 7Z`}/>{looking&&<path d={`M${xx-6} ${yy+15}h12`} stroke={ink} strokeWidth="1.1"/>}</g>})}
 </g>
}
const genreCaptions={
 comedy:'One story played for laughter',horror:'Unease and fear are central to the story',musical:'Songs advance the story on stage',
 'plays (performance)':'Actors tell a story live, on a stage','romantic comedy':'A funny story about falling in love',
 shows:'Several live acts on one program',thriller:'A tense moment: will she reach the train in time?',tragedy:'A story builds to an unhappy ending',
}
function SceneStory({term}){
 const horror=term==='horror',thrill=term==='thriller',sad=term==='tragedy',amusing=term==='comedy',romance=term==='romantic comedy'
 const live=term==='musical'||term==='plays (performance)'||term==='shows'
 return <g data-theater65-feature={live?'live-performance-example':'story-example'}>
 <Room dark={horror||thrill}/>{live&&<Curtain/>}
 {term==='shows'?<g {...frame}>
  <rect x="67" y="41" width="170" height="78" rx="5" fill={light}/>
  <Word y={56} text="Tonight on stage"/>
  <Word y={75} text="18:30 · Acrobatics" size={9.5}/>
  <Word y={91} text="19:00 · Solo guitar" size={9.5}/>
  <Word y={105} text="19:30 · Comedy" size={9.5}/>
 </g>:sad?<g>
  <path d="M49 109h209m-199-79v80m163-80v80M77 42h140v54H77Z" fill="#b7c3af" stroke={deep}/>
  <Actor x={117} y={71} s={.98} arms="bag"/>
  <path d="M169 103h64v3h-64m7 0v16m52-16v16" stroke={ink} strokeWidth="1.5" fill="none"/>
  <path d="M191 96q9-5 17 0l6 7h-26Z" fill={clay}/>
  <Word x={205} y={62} text="The last goodbye" size={9}/>
 </g>:horror?<g>
  <path d="M83 111V34h71v75Z" fill={dusk} stroke={ink}/>
  <path d="M85 37l54 15v60l-54-4Z" fill={blue} stroke={ink}/>
  <path d="M141 67h13" stroke={gold} strokeWidth="1.5"/>
  <Actor x={189} y={74} s={.95} c={clay} look={-1} arms="reach"/>
  <path d="M55 101q18-31 32-21" stroke="#798b79" fill="none" strokeWidth="2"/>
 </g>:thrill?<g {...frame}>
  <path d="M129 58h139v62H129Z" fill={dusk}/><path d="M152 64h38v22h-38m48-22h38v22h-38" fill={paleGray}/>
  <path d="M124 123h155" stroke={deep} fill="none"/>
  <circle cx="80" cy="50" r="17" fill={light}/><path d="M80 39v12l7 5" fill="none"/><Word x={80} y={73} text="Last train" size={8.3}/>
  <Actor x={101} y={89} s={.72} c={clay} arms="bag"/>
 </g>:<g>
  <Actor x={amusing?94:111} y={76} s={.90} arms={amusing?'open':live?'reach':'bag'} c={moss}/>
  <Actor x={193} y={76} s={.90} arms={term==='musical'?'open':'reach'} c={clay} id={1} look={-1}/>
  {term==='musical'?<g stroke={deep} strokeWidth="1.45" fill={deep}><path d="M138 50v-12l8 3m15 5V32l8 3" fill="none"/><ellipse cx="135" cy="51" rx="3" ry="2"/><ellipse cx="158" cy="47" rx="3" ry="2"/></g>:amusing?<g {...frame}>
   <path d="M135 114q16-11 27 1-11 5-27-1Z" fill={blue}/><path d="M86 44l7 9m-2-15 6 10m83-1 6-7" fill="none" stroke={clay}/>
  </g>:romance?<g {...frame}><path d="M133 120h38m-33 0v-18m28 18v-18m-33-1h39" fill="none"/><path d="M150 97q-12-8-5-11 4-1 6 3 2-4 6-2 6 5-7 10Z" fill={clay}/></g>:<path d="M62 81V59h39v22" stroke={deep} fill="none"/>}
 </g>}
 {live&&<Rows x={43} y={126} w={219}/>}
 <Word y={157} text={genreCaptions[term]} size={genreCaptions[term].length>49?9.85:10.7}/>
 </g>
}
const paleGray='#b4c2ad'
const roleCaptions={'audience':'The people watching the same performance',cast:'All the actors playing roles in one production',director:'The person guiding how the actors play a scene',hero:'The person who helps a stranger catch the train','main character':'The story follows this person','usher':'The worker shows visitors to their seats',villain:'This character stops others on purpose',character:'A person in the story, played by an actor'}
function People({term}){
 const crowd=term==='cast'||term==='audience',center=term==='character'||term==='main character',direction=term==='director'
 return <g data-theater65-feature={crowd?(term==='cast'?'actors-not-viewers':'viewers-not-actors'):term}><Room/>
  {crowd?<><Curtain/>
   {[79,123,168,214].map((x,i)=><Actor key={x} x={x} y={71} s={.68} id={i} c={term==='cast'?[clay,moss,blue,moss][i]:'#9da89c'} arms={term==='cast'?'open':'normal'}/>)}
   <Rows x={44} w={216} y={128} color={term==='audience'?deep:'#a69e8d'} looking/>
   <path d={term==='cast'?'M54 51v60h195V51':'M32 119v23h239v-23'} fill="none" stroke={clay} strokeWidth="2" strokeDasharray={term==='cast'?'3 2':undefined}/>
  </>:center?<g {...frame}>
   <path d="M45 37h211v89H45Z" fill={light}/>
   {[57,122,187].map((x,i)=><g key={x}><rect x={x} y="45" width="62" height="67" rx="4" fill={term==='main character'?'#c1cdb6':i===1?'#e1c6ab':'#d4d9c6'}/><Actor x={x+31} y={75} s={.62} c={term==='main character'?clay:i===1?moss:shadow} id={term==='main character'?0:i} arms={term==='main character'?'bag':'normal'}/></g>)}
   <path d={term==='main character'?'M60 117h187':'M123 117h59'} stroke={clay} strokeWidth="2.2"/>
  </g>:direction?<g {...frame}>
   <rect x="109" y="44" width="65" height="44" rx="4" fill={light}/><path d="M112 77q12-12 29-8 13 2 30 7" fill="none"/>
   <path d="M60 105h39m-30-4 26-48m-24 12 24 37" stroke={deep} fill="none"/><path d="M67 50h38v20H67Zm37 5 9 1v8l-9 2Z" fill={blue}/>
   <Actor x={133} y={78} s={.83} c={clay} arms="reach"/><Actor x={218} y={82} s={.86} c={moss} look={-1} id={1}/>
   <path d="M148 53q21-16 43-8" fill="none" stroke={deep} strokeDasharray="2 2"/>
  </g>:term==='usher'?<g {...frame}>
   {[168,204,237].map(x=><path key={x} d={`M${x} 76h21v28h-21zm-4 32h28m-3 0v18`} fill={clay}/>)}
   <Actor x={82} y={80} s={.91} c={blue} arms="reach"/><Actor x={131} y={92} s={.53} c={moss} arms="bag" id={1}/>
   <path d="M112 68l59 15-62-10Z" fill="#dcceb0" stroke={gold}/>
  </g>:<g {...frame}>
   <path d="M193 41h53v76h-53Z" fill={blue}/><path d="M204 51h31v24h-31Z" fill={stone}/>
   <Actor x={103} y={81} s={.88} arms={term==='hero'?'reach':'bag'} c={clay}/>
   <Actor x={187} y={80} s={.82} arms={term==='villain'?'reach':'normal'} c={blue} id={2}/>
   {term==='villain'?<path d="M221 82h18v14h-18Zm4 0v-3a5 5 0 0 1 10 0v3" fill={gold}/>:<path d="M225 84h18m-12-5-6 5 6 5" stroke={deep} fill="none"/>}
  </g>}
 <Word y={157} text={roleCaptions[term]} size={roleCaptions[term].length>48?10:11}/>
 </g>
}
const venueModel={
 'balcony (theater)':['upper-balcony','Higher seating on a separate tier'],
 circle:['first-raised-tier','An elevated tier in this example theater'],
 'orchestra pit':['musicians-below','The musicians sit below stage level'],
 'orchestra seating':['main-floor-audience','Main-floor audience seating (US)'],
 stalls:['main-floor-audience','Main-floor audience seating (UK)'],
 theater:['whole-live-auditorium','A room where people watch live shows'],
}
// UK/US terms vary by venue. This is a model of a theater, not a copy of a venue map.
function Venue({term}){
 const conf=venueModel[term]
 if(!conf)return <g data-theater65-feature={term}>
 <Room/>{term==='multiplex'?<g {...frame}>
  <path d="M38 53h228v70H38Z" fill={blue}/><path d="M38 53h228v-12H38Z" fill={deep}/>
  {[50,104,157,211].map((x,i)=><g key={x}><path d={`M${x} 68h42v56h-42Z`} fill={light}/><path d={`M${x+7} 98h28v26h-28Z`} fill={stone}/><Word x={x+21} y={83} text={'Screen '+(i+1)} size={8}/></g>)}
 </g>:<g {...frame}>
  <path d="M47 106h111V63L102 38 47 63Z" fill={light}/><path d="M44 68h117m-117 42h117" fill="none"/>
  {[58,83,108,133].map(x=><path key={x} d={`M${x} 73h12v32h-12Z`} fill={wood}/>)}<circle cx="103" cy="55" r="6" fill={moss}/>
  <rect x="160" y="43" width="95" height="71" rx="5" fill={light}/>
  <path d="M166 49h84v8l-12 5-11-4-18 4-17-5-15 5-11-3Z" fill={clay}/>
  <Actor x={196} y={76} s={.45} c={moss}/><Actor x={222} y={76} s={.45} c={clay} arms="open" id={1}/>
  <path d="M192 67v-8l5 2m24 6v-8l5 2" stroke={deep} fill="none"/>
  <path d="M165 101h85v11h-85Z" fill={wood}/><Rows x={179} w={57} y={102} n={4}/>
 </g>}
 <Word y={155} text={term==='multiplex'?'One cinema building with several screens':'A venue built to stage sung drama'}/>
 </g>
 const [state,desc]=conf,sel=name=>state===name
 return <g data-theater65-feature={state}>
  <rect x="26" y="22" width="252" height="116" rx="9" fill={stone}/>
  <g {...frame}>
   <path d="M45 112h67l15 11h28l18-11 83-18v38H45Z" fill={wood}/>
   <path d="M48 58h61v50H48Z" fill={light}/><path d="M48 58h61v10H48Zm0 10h9v40h-9Z" fill={clay}/>
   <Actor x={77} y={88} s={.35} c={moss}/>
   <path d="M111 107h44v21h-32l-12-9Z" fill={sel('musicians-below')?'#d7b49a':'#afad95'}/>
   {[120,135,148].map((x,i)=><g key={x}><circle cx={x} cy={110+i%2*2} r="2.4" fill={ink}/><path d={`M${x-3} 119h6m-1-8 5 8`} fill="none"/></g>)}
   <path d="M156 108l97-19v15l-97 18Z" fill={sel('main-floor-audience')?clay:'#a7b59e'}/>
   <path d="M179 70l73-12v15l-73 11Z" fill={sel('first-raised-tier')?clay:'#a7b59e'}/>
   <path d="M193 44l59-12v14l-59 13Z" fill={sel('upper-balcony')?clay:'#a7b59e'}/>
   {[[156,106,7],[178,67,5],[193,42,4]].map(([x,y,n])=>Array.from({length:n},(_,j)=><path key={x+j} d={`M${x+j*13} ${y-j*2.45}h6v-5l-2-2-2 .5v4`} stroke={deep} fill="none"/>))}
   <Word x={74} y={122} text="Stage" size={7.6}/>
  </g>
  <Word y={155} text={desc} size={desc.length>48?9.6:11.1}/>
 </g>
}
const productionCaptions={
 performance:'Actors present the story to the people watching',applause:'The people watching clap their hands',
 'dialog / dialogue':'Two characters speak to each other',script:'A page of lines and actions for the actors',
 subtitles:'The spoken words appear at the bottom of the screen',sets:'The built walls and platforms form the place on stage',
 props:'Objects carried or handled by an actor',stage:'The raised area where the actors perform',
 'special effects':'A shot before and after an added illusion',stunt:'A rehearsed physical action filmed for the story',scene:'One part of the story set in the same place and moment',
}
function Said({x,y,note,w}){
 return <g {...frame}><path d={`M${x} ${y}h${w}v23h-23l-6 7v-7h-${w-29}Z`} fill={light}/>
 <Word x={x+w/2} y={y+11} text={note} size={8.2}/></g>
}
function Production({term}){
 if(term==='script')return <g data-theater65-feature="written-for-actors">
 <Room/><g {...frame}><rect x="62" y="25" width="180" height="111" rx="5" fill={light}/>
  <Word y={41} text="THE LAST TRAIN" size={11}/><path d="M75 50h153" stroke={shadow}/>
  <Word x={150} y={61} text="After dark, on the platform" size={8.7} weight={550}/>
  <Word x={120} y={82} text="JO · Hold the door!" size={9.5}/><Word x={128} y={97} text="MAYA · I’ll tell the driver." size={9.5}/>
  <Word x={155} y={117} text="Jo stops and turns toward the light." size={8.6} weight={510}/>
 </g><Word y={156} text={productionCaptions[term]} size={10}/>
 </g>
 if(term==='subtitles'||term==='dialog / dialogue')return <g data-theater65-feature={term==='subtitles'?'words-under-the-picture':'back-and-forth-speech'}>
 <Room/><g {...frame}><path d="M48 28h209v94H48Z" fill={blue}/>
  <path d="M139 36h111v53H139Z" fill={stone}/><path d="M152 44h96m-96 21h96" stroke={shadow}/>
  <Actor x={99} y={77} s={.63} c={clay} arms="reach"/><Actor x={204} y={77} s={.63} c={moss} look={-1} id={1}/>
  {term==='subtitles'?<><path d="M66 104h160v18H66Z" fill={dusk}/><Word y={113} text="I’ll tell the driver." size={9.4} color={light}/></>:<><Said x={58} y={37} note="Hold the door!" w={70}/><Said x={168} y={35} note="I’ll tell the driver." w={88}/></>}
 </g><Word y={156} text={productionCaptions[term]} size={10.3}/>
 </g>
 if(term==='scene')return <g data-theater65-feature="one-continuous-story-moment">
 <Room/>
 {[['Earlier','Street'],['One moment','Platform'],['Later','On the train']].map(([a,b],i)=><g key={a} {...frame}>
  <rect x={35+i*80} y="45" width="72" height="66" rx="4" fill={i===1?light:'#b9c7b6'} stroke={i===1?clay:deep}/>
  <Word x={71+i*80} y={56} text={a} size={7.9}/><Actor x={71+i*80} y={79} s={.39} c={clay} arms="bag"/>
  <Word x={71+i*80} y={102} text={b} size={7.8}/>
 </g>)}<Word y={156} text={productionCaptions.scene} size={10.1}/>
 </g>
 if(term==='special effects'||term==='stunt')return <g data-theater65-feature={term}>
 <Room/>
 {term==='special effects'?<g {...frame}>
  {[38,151].map((x,i)=><g key={x}><rect x={x} y="44" width="108" height="69" rx="4" fill={i?dusk:moss}/>
  <Actor x={x+52} y={80} s={.58} c={clay} arms="open"/>
  {i?<path d={`M${x+1} 51l22 13 12-10 15 24 19-17 14 6 22-16v43l-15-11-21 9-14-4-24 4-16-9-15 7Z`} fill="#b9c4b0" fillOpacity=".39" stroke={shadow}/>:<path d={`M${x+19} 63h10m-5-5v10m${56} -1h10m-5-5v10`} stroke={light}/>}
  <Word x={x+54} y={127} text={i?'Edited shot':'Original shot'} size={8.4}/>
  </g>)}
 </g>:<g {...frame}>
  <path d="M46 71h36v22H46Zm35 6 8-2v12l-8-2Zm-18 16 12 24m-12-24-12 24" fill={blue}/>
  <path d="M122 109h96v19h-96Z" fill={moss}/><path d="M221 115h23v13h-23Z" fill={wood}/>
  <g transform="translate(162 73) rotate(-32)"><Actor x={0} y={0} s={.83} c={clay} arms="open"/></g>
  <path d="M126 53q26-17 46-8" fill="none" stroke={deep} strokeDasharray="3 3"/>
 </g>}
 <Word y={156} text={productionCaptions[term]} size={10.2}/>
 </g>
 return <g data-theater65-feature={term}>
  <Room/><Curtain/>
  <path d="M44 98h216v22H44Z" fill={term==='stage'?clay:wood} stroke={ink}/>
  {(term==='sets'||term==='props')&&<g {...frame}>
   <path d="M60 53h89v55H60Zm12 9h37v31H72Zm107-13h63v60h-63Z" fill={term==='sets'?moss:stone}/>
   <path d="M189 61h43v47h-43Z" fill={wood}/><circle cx="197" cy="82" r="2" fill={ink}/>
   <path d="M150 102h25v16h-25zm6 0v-5h11v5" fill={term==='props'?clay:gold}/>
   <Actor x={151} y={77} s={.62} c={blue} arms={term==='props'?'bag':'normal'}/>
   {term==='sets'&&<path d="M56 50h96v58H56Zm119-4h70v66h-70Z" fill="none" stroke={clay} strokeWidth="2" strokeDasharray="3 2"/>}
   {term==='props'&&<path d="M133 101h48v24h-48Z" fill="none" stroke={clay} strokeWidth="2" strokeDasharray="3 2"/>}
  </g>}
  {term==='performance'&&<><Actor x={114} y={74} s={.74} c={blue} arms="open"/><Actor x={190} y={77} s={.74} c={clay} arms="reach" look={-1} id={2}/><Rows looking/></>}
  {term==='applause'&&<><Actor x={154} y={65} s={.55} arms="open"/><Rows x={60} w={185} y={122} n={7}/><g {...frame} stroke={skin} strokeWidth="2">
   {[62,94,124,152,182,213,244].map((x,i)=><path key={x} d={`M${x-6} ${135-i%2*2}l${i%2?4:5}-18m7 18-4-18`} fill="none"/>)}
  </g></>}
  {term==='stage'&&<path d="M43 98h217v22H43Z" fill="none" stroke={clay} strokeWidth="2.5" strokeDasharray="3 2"/>}
  <Word y={157} text={productionCaptions[term]} size={productionCaptions[term].length>47?10:11.1}/>
 </g>
}
export function Theater65Context({term}){
 return <VocabSvgCanvas bg={paper}><g data-theater65-art={term}>{genres.includes(term)?<SceneStory term={term}/>:people.includes(term)?<People term={term}/>:venues.includes(term)?<Venue term={term}/>:production.includes(term)?<Production term={term}/>:null}</g></VocabSvgCanvas>
}
