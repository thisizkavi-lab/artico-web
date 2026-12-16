import {VocabSvgCanvas} from '../VocabVectorPrimitives'
const ink='#415c52',cream='#f2ecda',stone='#dfe4d2',blue='#809da7',sage='#8da995',moss='#628172',wood='#b5a187',clay='#b88070',water='#9fbeca'
const out={stroke:ink,strokeWidth:1.25,strokeLinejoin:'round',strokeLinecap:'round'}
export const science78Terms=Object.freeze(['experiment','hypothesis','observe','result / results','theory','chemicals','cloning','genetic engineering','reaction','gas','heat','liquid','solid','steam','electric shock'])
const captions={
 experiment:'A test set up to answer a question',
 hypothesis:'A testable idea about what might happen or why',
 observe:'Notice and examine what is actually happening',
 'result / results':'What the test or measurements show',
 theory:'An explanation supported by a wide body of evidence',
 chemicals:'Substances such as water and salt are chemicals',
 cloning:'Making a copy with matching genetic material',
 'genetic engineering':'A deliberate change to genetic material',
 reaction:'Substances change when they react; new substances form',
 gas:'Fills the space available, with no fixed shape',
 heat:'Energy goes from a warmer object to a cooler one',
 liquid:'Flows and takes the shape of its container',
 solid:'Keeps its own shape in this common example',
 steam:'Water vapor; the visible mist is tiny liquid droplets',
 'electric shock':'A sudden effect on the body from electrical current',
}
function Text({x=152,y=154,t,s=10.5,w=650,c=ink}){return <text x={x} y={y} dominantBaseline="middle" textAnchor="middle" fill={c} fontSize={s} fontWeight={w} fontFamily="system-ui,sans-serif">{t}</text>}
function Caption({term}){
 const t=captions[term]
 if(t.length<=43)return <Text t={t}/>
 const i=t.lastIndexOf(' ',Math.ceil(t.length*.57))
 return <><Text y={150} t={t.slice(0,i)} s={10.15}/><Text y={165} t={t.slice(i+1)} s={10.15}/></>
}
function Board(){return <rect x="24" y="22" width="256" height="114" rx="8.5" fill={stone}/>}
function Tag({x,y,w,t,c=moss}){return <><rect x={x} y={y} width={w} height="15" rx="2.5" fill={c}/><Text x={x+w/2} y={y+7.5} t={t} s={8.7} c={cream}/></>}
function Scene({x,w=99,t,children}){
 return <g {...out}><rect x={x} y="39" width={w} height="82" rx="4" fill={cream}/><Tag x={x+4} y={44} w={w-8} t={t}/>{children}</g>
}
function Ramp({x,y,ang=.76,c=blue}){
 return <g {...out}><path d={`M${x-34} ${y+13}h70v${-20*ang}Z`} fill={wood}/>
  <circle cx={x+ang*12} cy={y+3-ang*13} r="6.5" fill={c}/>
 </g>
}
function Eyes({x,y}){
 return <g {...out}><path d={`M${x-17} ${y}q17-13 34 0-17 13-34 0Z`} fill={cream}/><circle cx={x} cy={y} r="5.6" fill={blue}/><circle cx={x} cy={y} r="2.2" fill={ink}/></g>
}
function Inquiry({term}){
 return <g data-science78-feature={term}><Board/>
  {term==='experiment'?<>
   <Scene x={46} t="Example A"><Ramp x={95} y={89}/></Scene>
   <Scene x={158} t="Example B"><Ramp x={208} y={89} ang={1.65} c={sage}/></Scene>
  </>:term==='hypothesis'?<>
   <Ramp x={81} y={96} ang={1.05}/>
   <path d="M124 59h126v41h-64l-17 12v-12h-45Z" fill={cream} {...out}/>
   <Text x={187} y={75} t="Will it roll farther" s={10.3}/><Text x={187} y={89} t="on the steeper slope?" s={10.3}/>
  </>:term==='observe'?<>
   <Eyes x={80} y={83}/><path d="M104 83h46" stroke={moss} strokeDasharray="3 2"/>
   <Ramp x={199} y={91} ang={1.28}/>
   <Text x={152} y={122} t="Watch the ball's position" s={8.9}/>
  </>:term==='result / results'?<>
   <Scene x={46} t="Recorded A"><Text x={95} y={91} t="One mark" s={11}/><path d="M69 104h52" stroke={moss} strokeWidth="2.5"/></Scene>
   <Scene x={158} t="Recorded B"><Text x={208} y={91} t="Two marks" s={11}/><path d="M180 104h53m-53 6h53" stroke={blue} strokeWidth="2.5"/></Scene>
  </>:<>
   {[60,90,120].map((y,i)=><g key={y}><Tag x={58} y={y-7} w={81} t={'Evidence '+(i+1)} /><path d={`M142 ${y} 174 90`} stroke={moss} strokeWidth="1.4"/></g>)}
   <rect x="175" y="68" width="72" height="48" fill={cream} rx="3" {...out}/><Text x={211} y={92} t="Explanation" s={9.35}/>
  </>}
 </g>
}
function Plant({x,y}){
 return <g {...out}><path d={`M${x-16} ${y+9}h32l-5 18h-22Z`} fill={wood}/>
  <path d={`M${x} ${y+9}v-29m0 15q-18 1-18-12Q${x-3} ${y-17} ${x} ${y-4}m0 5q16-14 21-4-${5} 10-${21} 9`} fill={sage}/></g>
}
function Biology({term}){
 const clone=term==='cloning'
 return <g data-science78-feature={clone?'matching-genetic-copy':'changed-genetic-material'}><Board/>
  {clone?<><Plant x={93} y={83}/><Plant x={212} y={83}/><Text x={153} y={68} t="Matching DNA" s={9.7}/>
   <path d="M129 87h44m-44 8h44" stroke={moss} strokeWidth="1.5"/>
   <Text x={93} y={119} t="Original" s={9.7}/><Text x={212} y={119} t="Genetic copy" s={9.7}/></>:
   ['Before','Altered'].map((t,i)=><Scene key={t} x={48+111*i} w={95} t={t}>
    <path d={`M${61+111*i} 72q36 0 67 30m-67 0q36 0 67-30`} stroke={blue} fill="none" strokeWidth="2"/>
    {[0,1,2,3,4].map(j=><path key={j} d={`M${69+111*i+12*j} ${77+Math.min(j,4-j)*5}v${23-Math.min(j,4-j)*10}`} stroke={i===1&&j===2?clay:moss} strokeWidth={i===1&&j===2?5:2}/>)}
   </Scene>)}
 </g>
}
function Matter({term}){
 const gas=term==='gas',solid=term==='solid'
 return <g data-science78-feature={term}><Board/>
  {[{x:49,w:66,y:51,fillY:80},{x:140,w:113,y:70,fillY:95}].map(({x,w,y,fillY},i)=><g key={x} {...out}>
   <path d={`M${x} ${y}h${w}v${116-y}h-${w}Z`} fill={cream}/>
   {solid?<g transform={`translate(${x+w/2},90)`}><path d="M-14 0 0-9 14 0v22L0 25l-14-7Z" fill={blue}/><path d="M-14 0 0 8 14 0M0 8v17" fill="none" stroke={moss}/></g>:
    gas?Array.from({length:i?16:11},(_,j)=><circle key={j} cx={x+8+(j*23)%(w-15)} cy={y+6+(j*13)%(104-y)} r="1.85" fill={moss} stroke="none"/>):
    <path d={`M${x+1} ${fillY}h${w-2}v${115-fillY}h-${w-2}Z`} fill={water} stroke={blue}/>}
   <Text x={x+w/2} y={126} t={i?'Shorter container':'Taller container'} s={8.45}/>
  </g>)}
 </g>
}
function Other({term}){
 if(term==='chemicals')return <g data-science78-feature="ordinary-substances"><Board/>
  <Scene x={46} t="Water"><path d="M77 69h36v39H77Z" fill={water} {...out}/><path d="M79 82h32" stroke={cream}/></Scene>
  <Scene x={158} t="Salt"><path d="M186 75h43l-7 34h-29Z" fill={wood} {...out}/><path d="M187 76q21-13 40 0" fill={cream}/></Scene>
 </g>
 if(term==='reaction')return <g data-science78-feature="ordinary-rusting-example"><Board/>
  <Scene x={46} t="Before"><path d="M70 90h46l13 7-13 7H70Z" fill={blue} {...out}/><Text x={95} y={111} t="Iron surface" s={8.4}/></Scene>
  <Scene x={158} t="After long exposure"><path d="M182 90h46l13 7-13 7h-46Z" fill={blue} {...out}/><path d="M187 93h31m-33 5h34m-11-3h19" stroke={clay} strokeWidth="3.3"/>
   <Text x={207} y={111} t="Rust forms" s={8.4}/></Scene>
 </g>
 if(term==='heat')return <g data-science78-feature="warmer-to-cooler"><Board/>
  <Scene x={47} t="Warmer"><path d="M75 75h44v36H75Z" fill={clay} {...out}/></Scene>
  <Scene x={159} t="Cooler"><path d="M188 75h43v36h-43Z" fill={blue} {...out}/></Scene>
  <path d="M132 92h40m-6-5 6 5-6 5" stroke={ink} strokeWidth="2.1" fill="none"/>
 </g>
 if(term==='steam')return <g data-science78-feature="steam-and-visible-mist"><Board/>
  <path d="M66 106q-4-35 29-38 33 0 31 38Z" fill={blue} {...out}/><path d="M85 72q13-31 29 1m12 20 19-12 6 5" fill="none" {...out}/>
  <path d="M153 85q19-14 16-28t19-19" fill="none" stroke={moss} strokeWidth="1.4" strokeDasharray="3 2"/>
  <ellipse cx="207" cy="53" rx="28" ry="12" fill={cream}/><ellipse cx="225" cy="47" rx="19" ry="10" fill={cream}/>
  <Text x={221} y={77} t="Visible mist" s={9.55}/>
 </g>
 return <g data-science78-feature="recognizing-electrical-shock"><Board/>
  <path d="M102 59l-44 60h88Z" fill="#ddd0a9" {...out}/><path d="M111 72l-16 19h10l-12 19 27-24h-14Z" fill={clay}/>
  <path d="M182 108l8-24 12 3 2 27Zm22-16 16-6m-31 0-14-11" fill={blue} {...out}/>
  <circle cx="198" cy="69" r="10" fill="#c39780" {...out}/><path d="M188 65q3-13 18-6" stroke={ink} strokeWidth="2"/>
  <path d="M217 58l7-5m-4 14h10" fill="none" stroke={clay} strokeWidth="2.1"/>
  <Text x={206} y={124} t="Sudden jolt" s={8.8}/>
 </g>
}
export function Science78Context({term}){
 const art=['experiment','hypothesis','observe','result / results','theory'].includes(term)?<Inquiry term={term}/>:
 ['cloning','genetic engineering'].includes(term)?<Biology term={term}/>:
 ['gas','liquid','solid'].includes(term)?<Matter term={term}/>:<Other term={term}/>
 return <VocabSvgCanvas bg="#e8eada"><g data-science78-art={term}>{art}<Caption term={term}/></g></VocabSvgCanvas>
}
