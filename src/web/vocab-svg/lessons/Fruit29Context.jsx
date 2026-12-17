import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#454840',straw='#eee4d1',plate='#f7eed9',wood='#d4bea0',leaf='#6c8c75',red='#ab6a60',gold='#cfa65f'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
export const fruit29IllustratedTerms=Object.freeze(['grapefruit','mandarin','orange (fruit)','blackcurrants','currant','redcurrants','nectarine','peach','pear','quince','golden raisin','raisin','sultana'])
function Type({x=152,y,t,fontSize=12}){
 return <text x={x} y={y} fill={ink} fontFamily="system-ui,sans-serif" fontSize={fontSize} fontWeight="640" textAnchor="middle">{t}</text>
}
function Ground({cool=false}){
 return <><rect width="304" height="192" fill={cool?'#e1e8dd':straw}/>
  <path d="M0 151h304v41H0Z" fill={cool?'#c9d6c7':wood}/><path d="M0 151h304m-304 23h304" stroke={cool?'#b7c7b8':'#c5ae90'} strokeWidth="1.4"/>
 </>
}
function Tray({x=152,y=130,r=108,ry=31}){
 return <g><ellipse cx={x} cy={y+7} rx={r+3} ry={ry*.91} fill="#4a4b3b" opacity=".1"/><ellipse cx={x} cy={y} rx={r} ry={ry} fill={plate} {...line}/><ellipse cx={x} cy={y} rx={r*.85} ry={ry*.78} fill="none" stroke="#c4ad8a" strokeWidth="1.3"/></g>
}
function Citrus({kind}){
 const largeCitrus=kind==='grapefruit',mini=kind==='mandarin',r=largeCitrus?50:mini?36:42,peel=largeCitrus?'#d7ab64':mini?'#d99858':'#d59a4f',middle=largeCitrus?'#be7a72':'#d28b56'
 return <>
  <Ground/><Tray y={122}/>
  <g transform="translate(101 96)" {...line}>
   <ellipse rx={r} ry={mini?r*.76:r*.89} fill={peel}/>
   <path d={`M0 ${-r*.84}q7-13 18-13-5 15-18 14Z`} fill={leaf}/>
   {Array.from({length:12},(_,i)=>{
    const a=i*2.4,b=4+Math.sqrt(i/12)*r*.71
    return <circle key={i} cx={Math.cos(a)*b} cy={Math.sin(a)*b*.7+3} r="1.05" stroke="none" fill="#9e6b48"/>
   })}
   <path d={`M${-r*.65} -17q7-14 24-17`} fill="none" stroke="#efcc90" strokeWidth="3.4"/>
  </g>
  {mini?<g {...line}>
    {[{x:189,y:93,a:-22},{x:215,y:114,a:10},{x:177,y:127,a:-14}].map(({x,y,a})=><g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M-21 3q-5-2 0-7 18-13 39-5 7 2 4 9-10 16-33 13Z" fill={middle}/><path d="M-21 3q12-4 21-2 15 6 22-1" fill="none" stroke="#f2cca3" strokeWidth="1.5"/>
    </g>)}
  </g>:<g transform="translate(202 103)" {...line}>
    <circle r={r*.91} fill={peel}/><circle r={r*.82} fill="#efdbac"/><circle r={r*.72} fill={middle}/>
    {Array.from({length:largeCitrus?11:10},(_,i)=>{
     const a=i*Math.PI*2/(largeCitrus?11:10)
     return <path key={i} d={`M0 0L${Math.cos(a)*r*.72} ${Math.sin(a)*r*.72}`} fill="none" stroke="#f2d0a6" strokeWidth={largeCitrus?2.45:1.55}/>
    })}<circle r={largeCitrus?5:3} fill="#efd5a6" stroke="none"/>
  </g>}
  {mini&&<Type y={169} t="Easy-peel variety example"/>}
 </>
}
function Cluster({x=152,y=95,form='dark',s=1}){
 const fill=form==='red'?'#af6660':'#665365',highlight=form==='red'?'#e5aa98':'#b09eb0'
 const berries=[[0,-18],[-16,-13],[14,-6],[-11,6],[11,14],[-5,27],[5,40]]
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
   <path d="M-4-19q0-17 1-33m2 18q16-26 34-13-12 18-32 15Zm-2-7q-17-22-32-9 10 13 32 10Z" fill={leaf}/>
   {berries.map(([bx,by],i)=><path key={i} d={`M-2 -36Q4 ${by-13} ${bx} ${by}`} fill="none" stroke="#6e7f62" strokeWidth="1.3"/>)}
   {berries.map(([bx,by],i)=><g key={i}><circle cx={bx} cy={by} r="8.5" fill={fill}/><path d={`M${bx-4} ${by-2}q1-3 4-3`} fill="none" stroke={highlight} strokeWidth="2"/><path d={`M${bx+1} ${by+6}l2 2`} fill="none" stroke="#51434d" strokeWidth="1.8"/></g>)}
 </g>
}
function Wrinkles({x,y,s=1,tone='dark',a=0}){
 const colors={dark:['#695053','#9c7671'],gold:['#bd8c4e','#e6bb79'],tiny:['#57454f','#8e7580']}
 const [body,high]=colors[tone]
 return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
  <path d="M-12-2q1-4 5-6 5-4 9-1 4-3 8 2 5 2 4 7-2 4-5 5-3 5-9 4-5 2-9-3-5-2-3-8Z" fill={body}/>
  <path d="M-8 0q4-5 8-3m-6 8q4-3 6-1m3-3q4-3 6-1" stroke={high} strokeWidth="1.15" fill="none"/>
 </g>
}
function Berries({kind}){
 return <>
  <Ground cool/>
  {kind==='currant'?<>
    <Tray x={84} y={139} r={54} ry={17}/><Tray x={220} y={128} r={57} ry={29}/>
    <Cluster x={83} y={93} form="red" s={.94}/>
    {[[-17,0],[4,-6],[14,7],[-8,14],[-22,10],[21,-6]].map(([x,y],i)=><Wrinkles key={i} x={220+x} y={123+y} s={.63} a={i*23} tone="tiny"/>)}
    <Type x={84} y={26} t="Fresh berry"/><Type x={220} y={26} t="Small dried grape"/><Type y={176} t="One word, two foods." fontSize={11}/>
  </>:<>
   <Tray y={132} r={85} ry={25}/>
   <Cluster x={141} y={81} form={kind==='redcurrants'?'red':'dark'} s={1.40}/>
   <Cluster x={212} y={105} form={kind==='redcurrants'?'red':'dark'} s={.69}/>
  </>}
 </>
}
const pit='M-4-17q9-6 15 2 8 17-6 30-5 1-10-3-6-14 1-29Z'
function PeachShape({x=96,y=96,s=1,fuzzy=false}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M0-36q-23-10-39 3-14 11-14 32 1 23 23 37 18 10 31 8 21 1 42-15 16-15 11-38-4-19-22-26-17-6-32-1Z" fill={red}/>
  <path d="M0-36q15 3 17 20 8 29-16 54" fill="none" stroke="#834f4b" strokeWidth="2"/>
  <path d="M-36-24Q-50-8-44 10" fill="none" stroke="#dfad91" strokeWidth={fuzzy?3:5}/>
  {fuzzy&&<g data-fruit29-texture="fuzzy" stroke="#efd1a7" strokeWidth="1.3">
   {Array.from({length:19},(_,i)=>{
    const angle=2.12+i*.181
    const x=50*Math.cos(angle),y=37*Math.sin(angle)+4
    return <path key={i} d={`M${x} ${y}l${3.5*Math.cos(angle)} ${3.5*Math.sin(angle)}`}/>
   })}
  </g>}
 </g>
}
function StoneFruit({kind}){
 const fuzzy=kind==='peach'
 return <>
  <Ground/><Tray y={129} ry={26}/>
  <PeachShape fuzzy={fuzzy}/>
  <g transform="translate(207 102)" {...line}>
    <path d="M0-36q-42-9-47 23-5 31 34 49 17 6 35-4 24-14 21-36-1-24-43-32Z" fill="#db9d6a" stroke="#ac6358" strokeWidth="3"/>
    <path d={pit} fill="#966a50"/>
  </g>
  <Type y={170} t={fuzzy?'Fuzzy skin':'Smooth skin'} fontSize={13}/>
 </>
}
function Pears({kind}){
 const dense=kind==='quince',fruit=dense?'#c8a364':'#98a675',shape=dense?
 'M-3-41q-30-7-42 17-13 29 1 50 16 22 42 20 39 3 49-31 5-20-12-36-15-17-38-20Z':
 'M-5-43q-15 0-19 20-3 12-17 26-11 9-7 28 5 19 41 17 29 1 38-15 12-21-4-36-13-14-15-29-2-12-17-11Z'
 return <>
  <Ground/><Tray y={134} ry={27}/>
  <g transform="translate(98 98)" {...line}>
   <path d={shape} fill={fruit}/>
   <path d="M-5-43q3-10 7-14" fill="none" stroke="#7f684e" strokeWidth="3.2"/>
   <path d="M0-47q13-14 31-9-7 16-29 15Z" fill={leaf}/>
   {dense&&[-27,-13,13,28,0].map((x,i)=><circle key={x} r="1.7" cx={x} cy={-6+i*8} stroke="none" fill="#967340"/>)}
  </g>
  <g transform="translate(209 101) scale(.94)" {...line}>
   <path d={shape} fill={plate} stroke={fruit} strokeWidth="3.4"/>
   <path d="M0-9q-10 6-11 21 7 12 22 1-3-15-11-22Z" fill="#dfbf8d" stroke="none"/>
   {(dense?[[-5,1],[-7,9],[0,6],[7,11],[4,15]]:[[-5,4],[5,10]]).map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="1.9" ry="3.2" transform={`rotate(${i*17-18} ${x} ${y})`} fill="#87634d" stroke="none"/>)}
  </g>
 </>
}
function DryFruit({kind}){
 const amber=kind!=='raisin',tone=amber?'gold':'dark'
 return <>
  <Ground/>
  <Tray y={120} ry={39}/>
  <g data-fruit29-dried={tone}>
   {[[-29,-5,-28],[0,-18,12],[26,-10,36],[-47,14,19],[-14,19,-15],[15,14,20],[46,14,4]].map(([x,y,a],i)=><Wrinkles key={i} x={152+x} y={113+y} a={a} s={1.25} tone={tone}/>)}
  </g>
  {amber?<><Type y={43} t={kind==='sultana'?'Common UK baking name':'Common U.S. baking name'} fontSize={13}/><Type y={173} t="These names can overlap." fontSize={11}/></>:
   <><Type y={43} t="Dried grapes" fontSize={13}/><Type y={173} t="This example is dark." fontSize={11}/></>}
 </>
}
export default function Fruit29Context({kind}){
 const Scene=['grapefruit','mandarin','orange (fruit)'].includes(kind)?Citrus:['blackcurrants','currant','redcurrants'].includes(kind)?Berries:
  ['nectarine','peach'].includes(kind)?StoneFruit:['pear','quince'].includes(kind)?Pears:DryFruit
 return <VocabSvgCanvas bg={straw}><g data-fruit29-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
