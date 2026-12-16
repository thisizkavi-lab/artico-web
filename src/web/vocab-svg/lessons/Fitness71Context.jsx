import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#475b51',paper='#e8ead9',cream='#eee8d0',stone='#d2ddc7',green='#7d9b8c',deep='#5d7e72',
 blue='#829ba2',clay='#ae7c6d',wood='#b8a083',skin='#c49a7b',gold='#bb9e73'
const frame={stroke:ink,strokeWidth:1.4,strokeLinecap:'round',strokeLinejoin:'round'}
export const fitness71Terms=Object.freeze(['warm up','cool down','fitness','keep fit','circuit training','changing room','locker room','sauna','steam room','spa','sleep well','wellness','personal trainer','strength'])
const captions={
 'warm up':'Move gently first to get ready for harder activity','cool down':'Slow the movement after the harder activity',
 fitness:'How able the body is to handle physical activity','keep fit':'Stay active regularly over time',
 'circuit training':'Work through several exercise stations in order',
 'changing room':'A room where you can change clothes','locker room':'A room with lockers for personal things',
 sauna:'A hot room, typically with relatively dry air','steam room':'A hot room filled with moist air',
 spa:'A place offering relaxation or personal care services','sleep well':'Get a restful night of sleep',
 wellness:'Overall well-being, not just exercise',
 'personal trainer':'A person who guides someone else’s exercise',
 strength:'The ability to exert force, for example to lift',
}
function W({x=152,y,t,size=10.8,weight=650}){return <text x={x} y={y} fill={ink} textAnchor="middle" dominantBaseline="middle" fontFamily="system-ui,sans-serif" fontSize={size} fontWeight={weight}>{t}</text>}
function Caption({term}){
 const t=captions[term]; if(t.length<=43)return <W y={156} t={t}/>
 const i=t.lastIndexOf(' ',Math.ceil(t.length*.55))
 return <><W y={151} t={t.slice(0,i)} size={10.2}/><W y={165} t={t.slice(i+1)} size={10.2}/></>
}
function Room(){return <><rect x="25" y="23" width="254" height="114" rx="10" fill={stone}/><path d="M25 111h254v26H25Z" fill={wood} opacity=".52"/></>}
function Person({x,y,s=1,c=blue,t=skin,pose='walk',look=1}){
 const legs={
 walk:'M-9 32l-10 14-13 13m41-28 15 9 12 18',run:'M-10 32l-15 9 6 16m28-25 14 8 11-11',
 sit:'M-10 31l-20 13v15m38-28 17 13v17',stand:'M-9 31l-7 27m25-27 7 27',
 }[pose]||'M-9 31l-7 27m25-27 7 27'
 const arm=pose==='run'?'M-16 7l-20 9-7-8m59-3 17 5 9-9':pose==='coach'?'M-16 7l-8 22m40-22 22 6':pose==='lift'?'M-16 4l-12-24m43 24 14-24':'M-16 8l-11 21m42-22 11 21'
 return <g {...frame} transform={`translate(${x} ${y}) scale(${s*look} ${s})`}>
 <path d={legs} stroke={deep} strokeWidth="5.8" fill="none"/>
 <path d="M-22 32l5-33q9-8 17-7 10 0 17 8l5 33Z" fill={c}/>
 <path d="M-4-8v-7h8v7" fill={t}/><ellipse cx="0" cy="-21" rx="12" ry="15" fill={t}/>
 <path d="M-12-20q-6-16 7-19 15-2 18 10l-5 5-5-8q-8 7-14 7Z" fill={ink}/>
 <path d="M-5-20h1m8 0h1m-4 7 3-1" fill="none" strokeWidth="1"/>
 <path d={arm} stroke={t} strokeWidth="4.2" fill="none"/>
 {pose==='lift'&&<path d="M-39-21h81m-77-7v15m10-17v17m55-17v17m10-15v14" stroke={ink} strokeWidth="2.6"/>}
 </g>
}
function Tile({x,w=100,title,active=false,children}){
 return <g {...frame}><rect x={x} y="34" width={w} height="93" rx="5" fill={cream} stroke={active?clay:deep} strokeWidth={active?2:1.2}/>
 <W x={x+w/2} y={48} t={title} size={w<78?8.7:9.6}/>{children}</g>
}
function Routine({term}){
 return <g data-fitness71-feature={term}><Room/>
 {term==='warm up'||term==='cool down'?<g>
  <Tile x={39} w={103} title={term==='warm up'?'Start gently':'Harder activity'} active={term==='warm up'}>
   <Person x={90} y={83} s={.66} pose={term==='warm up'?'walk':'run'}/>
  </Tile>
  <path d="M144 82h16m-5-4 5 4-5 4" stroke={deep} strokeWidth="1.5" fill="none"/>
  <Tile x={162} w={103} title={term==='warm up'?'Then do more':'Ease off'} active={term==='cool down'}>
   <Person x={213} y={83} s={.66} pose={term==='warm up'?'run':'walk'} c={green}/>
  </Tile>
 </g>:term==='circuit training'?<>
  {['Step','Cycle','Lift'].map((t,i)=><Tile key={t} x={39+i*79} w={70} title={(i+1)+' · '+t}>
    <Person x={74+i*79} y={83} s={.53} pose={i===2?'lift':i===1?'sit':'walk'}/>
    {i===0?<path d="M56 115h24v6H56Z" fill={green}/>:i===1?<path d="M140 114h27m-20 0 9-15m-9 15h17" stroke={deep} fill="none"/>:null}
  </Tile>)}
  <path d="M105 91h10m66 0h12" stroke={clay} strokeWidth="1.5"/>
 </>:term==='personal trainer'?<>
  <Person x={100} y={78} s={.83} c={green} pose="coach"/>
  <Person x={213} y={79} s={.81} pose="lift" c={blue}/>
  <path d="M126 59h44v20h-18l-9 6v-6h-17Z" fill={cream} stroke={deep}/><W x={149} y={69} t="Coach" size={8.5}/>
 </>:term==='strength'?<>
  <Person x={149} y={83} s={.98} pose="lift" c={blue}/>
  <path d="M213 110V75m-5 6 5-6 5 6" fill="none" stroke={clay} strokeWidth="2"/>
 </>:<>
  {['Monday','Wednesday','Friday'].map((t,i)=><Tile key={t} x={39+i*79} w={70} title={t} active={term==='keep fit'}>
    <Person x={74+i*79} y={82} s={.52} pose={i===2?'lift':i===1?'run':'walk'} c={i===0?blue:green}/>
  </Tile>)}
 </>}
 <Caption term={term}/>
 </g>
}
function Facility({term}){
 const change=term==='changing room',locker=term==='locker room',sauna=term==='sauna',steam=term==='steam room'
 return <g data-fitness71-feature={term}><Room/>
 {change||locker?<g {...frame}>
  <path d="M45 39h211v87H45Z" fill={cream}/>
  <path d="M55 45h91v61H55Z" fill={blue}/><path d="M60 48v54m15-54v54m15-54v54m15-54v54m15-54v54m15-54v54" stroke={deep} fill="none"/>
  {[154,183,212].map((x,i)=><g key={x}><path d={`M${x} 49h26v60h-26Zm4 8h18m-18 5h18`} fill={i===0?green:stone}/><circle cx={x+20} cy="83" r="1.7" fill={ink}/></g>)}
  <path d={change?'M53 43h95v65H53Z':'M151 46h89v66h-89Z'} fill="none" stroke={clay} strokeWidth="2.0"/>
  <path d="M94 112h105v7H94Zm7 7v10m92-10v10" fill={wood}/>
 </g>:sauna||steam?<g {...frame}>
  <path d="M48 40h208v87H48Z" fill={sauna?wood:blue}/>
  <path d={sauna?'M50 55h205m-205 12h205m-205 12h205m-205 12h205m-205 12h205':'M48 60h208m-208 19h208m-208 19h208m-179-57v84m30-84v84m30-84v84m30-84v84m29-84v84m29-84v84'} stroke={sauna?'#98846f':'#a9bcc0'} fill="none"/>
  <path d="M64 94h132v10H64Zm-1 19h133v9H63Z" fill={sauna?cream:stone}/>
  {sauna?<><path d="M205 83h36v39h-36Z" fill={deep}/><path d="M205 83q6-16 18-2 12-15 18 2" fill={ink}/><path d="M215 65q-6-8 1-13m12 15q-5-8 2-14" fill="none" stroke={clay}/></>
  :<g fill={cream} opacity=".82" stroke="none"><ellipse cx="192" cy="75" rx="34" ry="14"/><ellipse cx="206" cy="62" rx="25" ry="11"/><ellipse cx="222" cy="53" rx="16" ry="9"/></g>}
 </g>:<>
  <Tile x={39} w={103} title="Reception"><path d="M54 93h73v20H54Z" fill={green}/><Person x={90} y={85} s={.52} c={blue}/></Tile>
  <Tile x={162} w={103} title="Quiet treatment room"><path d="M176 101h76v12h-76Zm6 12v10m65-10v10" fill={wood}/><path d="M184 93h25v8h-25Z" fill={green}/></Tile>
 </>}
 <Caption term={term}/>
 </g>
}
function Wellness({term}){
 return <g data-fitness71-feature={term}><Room/>
 {term==='sleep well'?<g {...frame}>
  <rect x="48" y="43" width="84" height="63" rx="4" fill={deep}/>
  <path d="M72 62q5-13 14-6-13 7-5 17-12 0-9-11Z" fill={cream}/>
  <path d="M56 100h70v25H56m0-54v57" fill={wood}/><path d="M67 105h42l10 12H67Z" fill={blue}/>
  <ellipse cx="72" cy="102" rx="7" ry="6" fill={skin}/>
  <rect x="174" y="43" width="80" height="63" rx="4" fill={cream}/><circle cx="236" cy="57" r="7" fill={gold}/>
  <Person x={214} y={86} s={.63} pose="stand" c={green}/>
  <path d="M137 84h26m-7-5 7 5-7 5" stroke={deep} fill="none"/>
 </g>:<>
  <Tile x={38} w={73} title="Rest"><path d="M49 101h52v12H49Z" fill={blue}/><path d="M48 89v32" stroke={wood} strokeWidth="3"/></Tile>
  <Tile x={116} w={73} title="Movement"><Person x={152} y={85} s={.57} pose="walk"/></Tile>
  <Tile x={194} w={73} title="Connection"><Person x={214} y={89} s={.45} pose="coach" c={green}/><Person x={245} y={90} s={.45} look={-1}/></Tile>
 </>}
 <Caption term={term}/>
 </g>
}
export function Fitness71Context({term}){
 const place=['changing room','locker room','sauna','steam room','spa']
 return <VocabSvgCanvas bg={paper}><g data-fitness71-art={term}>{place.includes(term)?<Facility term={term}/>:['sleep well','wellness'].includes(term)?<Wellness term={term}/>:<Routine term={term}/>}</g></VocabSvgCanvas>
}
