import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#464e45',background='#ebe0cd',warm='#d4bea0',dish='#f5ecd8',neutral='#b19c7e',leaf='#789171',blue='#748f8d',gold='#cba268',red='#ad6b5e'
const line={stroke:ink,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
export const pantry31IllustratedTerms=Object.freeze(['cereal','noodles','pasta','spaghetti','ice cream','mousse','sorbet','basil','chives','cilantro','flavorings','herbs','dill','mint','parsley','spices','chutney','jam','marmalade','vinegar'])
function Type({x=152,y=180,t,size=12}){return <text x={x} y={y} fill={ink} fontFamily="system-ui,sans-serif" fontSize={size} fontWeight="630" textAnchor="middle">{t}</text>}
function Surface({pale=false}){
 return <>
  <rect width="304" height="192" fill={pale?'#e0e7db':background}/>
  <path d="M0 152h304v40H0Z" fill={pale?'#c4d2c3':warm}/>
  <path d="M0 152h304m-304 22h304" stroke={pale?'#b7c6b5':'#c4ad90'} strokeWidth="1.4"/>
 </>
}
function Tray({x=152,y=131,r=109,ry=34}){
 return <g><ellipse cx={x} cy={y+8} rx={r+2} ry={ry*.89} fill="#494a40" opacity=".1"/><ellipse cx={x} cy={y} rx={r} ry={ry} fill={dish} {...line}/><ellipse cx={x} cy={y} rx={r*.86} ry={ry*.73} fill="none" stroke="#c1ae8d" strokeWidth="1.4"/></g>
}
function Bowl({x=152,y=99,s=1,fill=blue}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
  <path d="M-55 0h110q-8 31-35 45h-40Q-47 32-55 0Z" fill={fill}/>
  <ellipse rx="55" ry="13" fill={dish}/><path d="M-38 22q44 14 76 0" stroke="#b8c9b6" strokeWidth="2" fill="none"/>
 </g>
}
function GrainHead({x,y,a=0,s=1}){
 return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
  <path d="M0 26v-58" fill="none" stroke={neutral}/>
  {[[-6,-22],[6,-16],[-6,-10],[6,-4],[-6,2],[6,8]].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="3.5" ry="7" transform={`rotate(${x>0?34:-34} ${x} ${y})`} fill={gold} strokeWidth="1.25"/>)}
 </g>
}
function Cereal(){
 return <>
  <Surface/><Tray x={73} y={122} r={45} ry={21}/>
  <GrainHead x={80} y={92} a={-21} s={1.15}/><GrainHead x={61} y={91} a={-46} s={.94}/>
  {[0,1,2].map(i=><ellipse key={i} cx={59+13*i} cy={123+i%2*7} rx="5" ry="3" fill={gold} {...line}/>)}
  <path d="M143 74h28v61h-28Z" fill="#d8c398" {...line}/>
  <Bowl x={217} y={112} s={.94}/>
  {[[-27,2],[-15,-4],[-5,0],[3,-6],[13,1],[21,-4],[32,2]].map(([x,y],i)=><ellipse key={i} cx={217+x} cy={111+y} rx="5.5" ry="3.6" fill={gold} {...line} strokeWidth="1"/>)}
  <path d="M244 109l28-39" stroke={ink} strokeWidth="3" strokeLinecap="round"/>
  <Type x={76} t="Grain sense"/><Type x={220} t="Breakfast sense"/>
 </>
}
function LongPasta({x=152,y=111,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#b38655" strokeWidth="2.65" strokeLinecap="round">
   {Array.from({length:5},(_,i)=><path key={i} d={`M${-40+i*1.8} ${8+i*4}q-12-13 11-16 10-1 22-5 26-9 38 3 21 1 16 11-3 7-21 9-19 5-41-2`}/>)}
 </g>
}
function Pasta({kind}){
 if(kind==='noodles')return <>
  <Surface/><Bowl x={154} y={102} s={1.35}/>
  <path d="M90 104q50-12 124-1" fill="none" stroke={gold} strokeWidth="3" strokeLinecap="round"/>
  <g {...line}><path d="M176 40 249 27m-74 22 77-12" fill="none" stroke="#845948" strokeWidth="2.6"/></g>
  {Array.from({length:5},(_,i)=><path key={i} d={`M${174+5*i} 47q-4 21 9 40 7 9 6 14`} fill="none" stroke={gold} strokeWidth="2.5" strokeLinecap="round"/>)}
  <Type t="Long strands in soup, one example."/>
 </>;
 const single=kind==='spaghetti'
 return <>
  <Surface/><Tray/>
  <LongPasta x={single?150:92} y={single?111:116} s={single?1.23:.74}/>
  {single?<>
    <path d="M124 102q5-16 23-16 7 2 16 0 13 2 17 12-4 15-28 12-10 4-28-8Z" fill={red} {...line}/>
    <path d="M153 86q2-10 13-8-2 8-13 8Zm-2 0q-11-3-12-9 11-1 12 9Z" fill={leaf} {...line}/>
  </>:<g {...line}>
    <path d="M151 93l15 5 11-9v27l-11-7-15 8Z" fill={gold}/>
    <path d="M184 106l11-13 9 7-14 19Zm24 0 11-12 10 8-14 18Z" fill={gold}/>
    <path d="M168 130q16-7 26 5 8 11 1 16l-7-5q3-3 0-7-5-4-13 1Z" fill={gold}/>
   </g>}
  <Type t={single?'One long, round kind':'A group of shapes'}/>
 </>
}
function CupDessert({kind}){
 const ice=kind==='ice cream',sorbet=kind==='sorbet'
 return <>
  <Surface pale/>
  <path d="M102 104h88q-2 39-38 48-42-3-50-48Z" fill={blue} {...line}/>
  <path d="M145 151v13l-16 2m23-15v13l17 2m-42 0h43" fill="none" {...line}/>
  <ellipse cx="146" cy="103" rx="44" ry="10" fill={dish} {...line}/>
  {ice||sorbet?<g data-pantry31-dessert="same-scoops" {...line}>
   <path d="M115 99q-4-16 6-25 8-8 19-4 4-19 20-18 20-1 25 16 14 2 18 17 2 11-7 17-9 7-21 1-15 5-29-2-19 5-31-2Z" fill={sorbet?red:'#dbc7a1'}/>
   <path d="M130 84q8-7 19-5m7-13q11-4 17 6m5 8q12 3 12 11" stroke={sorbet?'#d9a18b':'#f4e2b6'} strokeWidth="2.4" fill="none"/>
  </g>:<g {...line}>
   <path d="M109 99q6-13 19-19 16-4 27-17 13 8 11 17 18 2 26 19-19 13-43 4-18 5-40-4Z" fill="#9c7361"/>
   {[[125,94],[140,90],[147,95],[166,92],[174,100],[156,77]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%2?2.3:1.7} fill="#ca9f7e" stroke="none"/>)}
  </g>}
  {ice?<g {...line}><path d="M224 98h29v42h-29Z" fill="#c5cec0"/><ellipse cx="238.5" cy="98" rx="14.5" ry="5.5" fill={dish}/>
   <path d="M228 111h21v25h-21Z" fill="#f1e4c4" stroke="none"/></g>:
   sorbet?<g {...line}><ellipse cx="238" cy="119" rx="15" ry="21" transform="rotate(17 238 119)" fill={gold}/><path d="M239 105q7-13 19-9-6 10-19 9Z" fill={leaf}/></g>:
   <path d="M228 138q-7 12-17 4-7-7 4-14 5-3 8-1l37-30" stroke={ink} strokeWidth="3" strokeLinecap="round" fill="none"/>}
  <Type y={184} t={ice?'Milk-and-cream example':sorbet?'Fruit-and-ice example':'Soft and airy, not a scoop'} size={11}/>
 </>
}
const outlines={
 basil:'M0 26q-12-5-20-21-8-16 1-30 12 0 25 10 10 10 12 20-5 16-18 21Z',
 mint:'M0 29-12 22l1-7-9-4 2-6-7-5 3-8-4-5 6-5 3-7 8 3 3-7 9 6 7 1 1 7 8 1-1 8 5 5-5 6 1 7-9 4-2 6Z',
 cilantro:'M0 29q-8-6-19-9-13-2-10-9 0-7 11-7-15-5-13-13 1-7 15-6-9-7-4-13 6-5 16 0 3-9 11-8 8 2 6 11 10-4 15 1 3 7-7 12 11 2 10 10-4 9-17 11-1 12-14 20Z',
 parsley:'M0 29-16 21-25 24-21 13-31 10-25 1-31-9-20-8-20-20-11-13-8-26-2-21 4-33 9-20 16-25 17-12 25-17 24-7 32-5 27 3 33 8 23 14 26 20 14 20Z',
}
function HerbLeaf({kind,x,y,a=0,s=1,c=leaf}){
 return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`} {...line}>
  <path d={outlines[kind]} fill={c}/>
  <path d="M0 26Q-5 7 -2-21m0 39-12-12m12 6L9 0m-12 3-8-10" fill="none" stroke="#bdc79d" strokeWidth="1.55"/>
 </g>
}
function Dill({x,y,s=1}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#63866b" strokeWidth="2.05" strokeLinecap="round">
  <path d="M0 47q7-28 18-87m-8 40-26-25m22 35-30-17m40-11 18-23M0 28l25-18"/>
  {[[-13,-21],[-5,-13],[25,-32],[-19,-5],[-10,0],[19,13],[9,22]].map(([x,y],i)=><path key={i} d={`M${x} ${y}l-3-11m3 11 9-6m-9 6 1-4`} />)}
 </g>
}
function Herb({kind}){
 const fresh=['basil','mint','cilantro','parsley'].includes(kind)
 return <>
  <Surface pale/><Tray/>
  {fresh?<>
   <path d="M78 139q18-65 63-96m-38 47 37 11m-31-29-18-12" fill="none" stroke="#5f7e63" strokeWidth="3" strokeLinecap="round"/>
   <HerbLeaf kind={kind} x={91} y={73} s={.74} a={-31}/><HerbLeaf kind={kind} x={143} y={62} s={.82} a={15}/><HerbLeaf kind={kind} x={139} y={111} s={.68} a={80}/>
   <HerbLeaf kind={kind} x={216} y={100} s={1.32} a={12}/>
   <Type t={{basil:'Broad, softly pointed example.',mint:'Toothed leaves on this sprig.',cilantro:'Leaf sprig with rounded lobes.',parsley:'Flat-leaf example with pointed lobes.'}[kind]} size={11}/>
  </>:kind==='chives'?<>
   <g transform="rotate(-24 135 101)" {...line}>
    {[0,1,2,3].map(i=><path key={i} d={`M60 ${80+i*9}q55-3 126 ${-11+i*1.7}l2 4q-72 ${10-i*1.1}-128 ${12-i*2.0}Z`} fill={leaf}/>)}
    <path d="M119 80v39" stroke={gold} strokeWidth="7"/>
   </g>
   {[[-10,-5],[5,-4],[-5,10],[13,9]].map(([x,y],i)=><g key={i} transform={`translate(${225+x} ${118+y})`} {...line}><ellipse rx="5.8" ry="4.4" fill={leaf}/><ellipse rx="2.3" ry="1.6" fill={dish} stroke="none"/></g>)}
   <Type t="Fine stems and hollow cut rings." size={11}/>
  </>:kind==='dill'?<>
   <Dill x={126} y={104} s={1.17}/><Dill x={181} y={107} s={.92}/>
   <Type t="Feathery leaves."/>
  </>:<>
   <HerbLeaf kind="basil" x={107} y={106} a={-42}/><HerbLeaf kind="mint" x={157} y={95} a={-7}/><Dill x={193} y={103} s={.81}/>
   <Type t="Fresh leaves used for flavor."/>
  </>}
 </>
}
function Jar({x,y,s=1,content=red,lid=blue}){
 return <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
   <path d="M-34-34h68v72q0 6-7 6h-54q-7 0-7-6Z" fill={content}/>
   <path d="M-38-40h76v13h-76Z" fill={lid}/><path d="M-26-15h52v34h-52Z" fill={dish}/>
   <path d="M-33 36h66" fill="none" stroke="#d3b48a" strokeWidth="1.35"/>
 </g>
}
function Spread({kind}){
 const peel=kind==='marmalade',savory=kind==='chutney',fill=peel?'#c79355':savory?'#9a7755':red
 return <>
  <Surface/><Tray/>
  <Jar x={93} y={104} s={.99} content={fill}/>
  <g {...line}>
   <path d="M138 125l27-18 50 3 18 17-17 15-64-1Z" fill={dish}/>
   <path d="M151 124q18-9 27-7 23 5 32 1 16 1 14 10-15 9-38 5-22 8-35-2Z" fill={fill}/>
   {peel?<path d="M166 126q13-6 18-1m4 5q11-8 21-4m-45 3 4-1" fill="none" stroke="#efd09c" strokeWidth="2.6" strokeLinecap="round"/>:
    savory?[[168,125],[178,129],[194,125],[205,129],[215,124]].map(([x,y],i)=><rect key={i} x={x-2} y={y-2} width="4" height="4" rx=".6" transform={`rotate(${i*15} ${x} ${y})`} stroke="none" fill="#e0b783"/>):
     [[166,127],[184,126],[200,130],[209,124]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2" fill="#81584a" stroke="none"/>)}
   {peel?<path d="M208 89l49-14q1 15-15 22-12 6-34-8Z" fill={gold}/>:
    savory?<g><path d="M218 91l16-17 16 9-6 14Z" fill={gold}/><path d="M238 93l13-11 12 6-8 11Z" fill="#d1a675"/><path d="M215 81q8-13 22-12-7 12-22 12Z" fill={leaf}/></g>:
    <path d="M222 89q0-20 17-20 14-2 17 12-1 15-15 21-16-3-19-13Z" fill={red}/>}
  </g>
  <Type t={peel?'Citrus spread with peel.':savory?'A chunky spiced condiment.':'A crushed-fruit spread.'}/>
 </>
}
function Seasoning({kind}){
 const acid=kind==='vinegar'
 return <>
  <Surface/>
  {kind==='spices'?<>
    <Tray/>
    <g {...line}>
     <path d="M66 106q36-19 67-2l-10 27q-24 17-47 0Z" fill="#b58761"/><path d="M68 107l34-24 28 22q-30 10-62 2Z" fill={red}/>
     <path d="M140 116l59-26 5 11-59 25Zm13 19 56-25 5 11-57 22Z" fill="#a48164"/>
     {[[-16,0],[-2,-4],[9,4],[17,-3]].map(([x,y],i)=><ellipse key={i} cx={230+x} cy={126+y} rx="5.5" ry="3.8" transform={`rotate(${i*16} ${230+x} ${126+y})`} fill={gold}/>)}
    </g><Type t="Examples: dried bark, seeds, and powder." size={11}/>
  </>:<>
   <path d={acid?'M74 48h27v31l14 27v46H60v-46l14-27Z':'M76 57h28v21l16 15v57H60V93l16-15Z'} fill={acid?'#b49872':blue} {...line}/>
   <rect x="69" y="105" width="37" height="22" rx="2" fill={dish} {...line}/>
   {acid?<><Bowl x={208} y={109} s={1.05}/><HerbLeaf kind="basil" x={203} y={101} s={.5} a={46}/><path d="M132 102q3-6 12-11m-7 2 7-2-2 7" fill="none" stroke="#728979" strokeWidth="1.8"/><Type y={174} t="A sour dressing ingredient."/></>:
    <><Bowl x={207} y={107} s={.98}/><path d="M121 60l24 5m-16 29 34 14m-26 0 39 7" fill="none" stroke="#a58d65" strokeWidth="1.55" strokeLinecap="round" strokeDasharray="3 4"/><path d="M155 82q10 9 5 14-8 6-9-2-1-4 4-12Z" fill={gold} {...line}/><Type t="Adds flavor to a mixture."/></>}
  </>}
 </>
}
export default function Pantry31Context({kind}){
 const Scene=kind==='cereal'?Cereal:['noodles','pasta','spaghetti'].includes(kind)?Pasta:
 ['ice cream','mousse','sorbet'].includes(kind)?CupDessert:['basil','chives','cilantro','herbs','dill','mint','parsley'].includes(kind)?Herb:
 ['chutney','jam','marmalade'].includes(kind)?Spread:Seasoning
 return <VocabSvgCanvas bg={background}><g data-pantry31-art={kind}><Scene kind={kind}/></g></VocabSvgCanvas>
}
