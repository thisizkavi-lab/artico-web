import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const ink='#46574d',mat='#e7e6d8',plate='#f4ead0',sage='#779274',leaf='#86a07a',dark='#587c67',paper='#faedcf',bronze='#b77959',height=192
const line={stroke:ink,strokeWidth:1.75,strokeLinecap:'round',strokeLinejoin:'round'}
export const vegetables30IllustratedTerms=Object.freeze(['broccoli','cabbage','cauliflower','leeks','lettuce','cucumber / cucumbers','pepper / peppers','zucchini','beans','peas'])
function Type({x=152,y=174,t}){
 return <text x={x} y={y} fill={ink} fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="620" textAnchor="middle">{t}</text>
}
function Mat(){
 return <>
  <rect width="304" height={height} fill={mat}/>
  <path d="M0 152h304v40H0Z" fill="#cdc9af"/>
  <path d="M0 152h304m-304 20h304" stroke="#bdbca1" strokeWidth="1.3"/>
 </>
}
function Tray({x=152,y=127,r=105,ry=36}){
 return <g><ellipse cx={x} cy={y+7} ry={ry*.89} rx={r+5} fill="#414a3c" opacity=".11"/><ellipse cx={x} cy={y} rx={r} ry={ry} fill={plate} {...line}/><ellipse cx={x} cy={y} rx={r*.86} ry={ry*.80} fill="none" stroke="#bbb192" strokeWidth="1.55"/></g>
}
const crown='M-49 9q-8-14 6-23-5-15 14-19 8-17 28-11 17-14 29 2 17-1 23 15 15 11 9 21-1 12-16 16-12 12-26 3-10 7-21 3-14 7-28-4-15 5-18-3Z'
function Head({kind}){
 const dense=kind==='cauliflower',fill=dense?'#e2d1a1':'#62866a'
 return <>
  <Mat/><Tray/>
  <g transform="translate(114 92)" {...line}>
    {dense?<>
     <path d="M-10 48q-35-12-56-53 24 0 39 18l-7-41q24 4 41 30L26-18l21 14q9-14 26-14-4 29-27 49-18 22-56 17Z" fill={leaf}/>
     <path d="M-47 11q13 19 27 24m53-7q23-14 28-30" fill="none" stroke="#b6c1a0" strokeWidth="2"/>
    </>:<path d="M-23-8l13 32 1 32 26-2 2-33 16-27-12-15-6 32-22-25Z" fill={leaf}/>}
    <g transform={dense?'translate(2 5) scale(1.04)':'translate(0 -14) scale(1.09)'} data-vegetables30-head={dense?'dense':'branched'}>
      <path d={crown} fill={fill}/>
      {[[-30,-12],[-14,-24],[3,-31],[18,-23],[37,-12],[-24,2],[1,-4],[21,-2],[42,3],[6,13]].map(([x,y],i)=><path key={i} d={`M${x-5} ${y+3}q3-7 9-2`} stroke={dense?'#b39a75':'#a5b89a'} strokeWidth={dense?1.7:2} fill="none"/>)}
    </g>
  </g>
  <g transform="translate(223 111) scale(.6)" {...line}>
    <path d={dense?'M-13-10l2 23h24l1-26Z':'M-12-10l2 39h22l5-48Z'} fill={leaf}/>
    <path d={crown} transform={dense?'scale(.57)':'translate(0 -6) scale(.55)'} fill={fill}/>
  </g>
  <Type t={dense?'Compact head; pale florets':'Branching stems; green florets'}/>
 </>
}
function Frill({x,y,s=1,t=0,col=leaf}){
 return <g transform={`translate(${x} ${y}) rotate(${t}) scale(${s})`} {...line}>
  <path d="M0 39q-12-11-17-17-5-2-5-11-13-3-8-13-9-6-3-14 0-9 10-10 5-12 15-9 10-13 18-4 11-4 17 8 9 1 11 13 7 8-1 17 6 12-7 17-1 15-16 16Z" fill={col}/>
  <path d="M0 36Q-3 5 3-25m-4 36-18-14M2 3l19-14M0 22l10-8" stroke="#c6cf9d" strokeWidth="2" fill="none"/>
 </g>
}
function Foliage({kind}){
 const cabbage=kind==='cabbage'
 return <>
  <Mat/><Tray/>
  {cabbage?<g {...line}>
    <path d="M109 49q43-17 62 22 21 37-9 67-21 24-67 9-39-11-35-48 2-34 49-50Z" fill={sage}/>
    <path d="M162 126Q115 104 105 58m46 80Q101 130 73 93m67 52q-26-22-38-45m46 25 10-25" fill="none" stroke="#afbf9f" strokeWidth="2.55"/>
    <path d="M165 129q7-21 28-36 36-24 70 11-7 42-48 45-27-2-50-20Z" fill={leaf}/>
    <path d="M171 127q33-30 77-21-13 32-38 34-22-1-39-13Z" fill="#dce2bd"/>
    <path d="M181 123q23-14 56-12m-50 16q24-6 40-5m-31 10 15-1" fill="none" stroke="#94a984" strokeWidth="1.8"/>
   </g>:<>
    <Frill x={99} y={98} s={1.11} t={-29} col={dark}/><Frill x={124} y={80} s={1.11} t={5}/>
    <Frill x={159} y={96} s={1.08} t={26} col="#91a66d"/><Frill x={119} y={120} s={.76} t={8} col="#aaba80"/>
    <Frill x={226} y={113} s={.76} t={50} col={leaf}/>
   </>}
  <Type t={cabbage?'A tight head with layered leaves.':'A loose-leaf example.'}/>
 </>
}
function Leek({x,y,s=1,turn=-39}){
 return <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} {...line}>
   <path d="M-13 45 14 45 19-14 14-43-13-43-17-13Z" fill="#e4e6cb"/>
   <path d="M-18-10Q-28-39-23-103l19 40 5-46 12 40 17-37q3 48-12 96Z" fill={leaf}/>
   <path d="M-19-32q17 3 34 12M-14 2h30M-11 23h24" fill="none" stroke="#b5c396" strokeWidth="2"/>
   <path d="M-10 45l-4 13m13-13v15m9-15 7 12" fill="none" stroke="#9c9678" strokeWidth="1.25"/>
 </g>
}
function Leeks(){
 return <>
  <Mat/><Tray/>
  <Leek x={119} y={108} s={.90}/><Leek x={151} y={112} s={.73} turn={-58}/>
  {[{x:215,y:109},{x:231,y:127},{x:203,y:137}].map(({x,y})=><g key={x} transform={`translate(${x} ${y}) rotate(15)`} {...line}>
    <ellipse rx="12" ry="8" fill="#a5b981"/><ellipse rx="9" ry="5" fill="#ecedca"/><ellipse rx="5" ry="2.5" fill="none" stroke="#b4bc89"/>
   </g>)}
 </>
}
function StemFlesh({kind}){
 const zucchini=kind==='zucchini',fill=zucchini?'#608164':'#739775'
 return <>
  <Mat/><Tray/>
  <g transform="translate(125 93) rotate(-13)" {...line}>
   <path d={zucchini?'M-76-10q21 1 35-6 41-12 94-6 34 3 35 22 0 17-21 21-50 6-110-4-25-4-33-7Z':
    'M-80-8q11-17 33-17 44 0 78-2 42 0 59 15 13 15-1 26-20 14-60 6-41-7-69-5-40 4-40-23Z'} fill={fill}/>
   {zucchini?<path d="M-78-13l-15-3-6 11 14 10 11-4Z" data-vegetables30-stem="ribbed" fill="#70856c"/>:
    <path d="M-80-3l-9 0q-5 2-7 7" data-vegetables30-stem="slender" fill="none" strokeWidth="2.2"/>}
   <path d="M-63-8q34-9 67-7 43 2 62 6" fill="none" stroke="#9db18e" strokeWidth={zucchini?3:2.1}/>
   {Array.from({length:11},(_,i)=><circle key={i} cx={i*13-49} cy={i%2?5:-2} r={zucchini?.85:1.6} fill="#aac196" stroke="none"/>)}
  </g>
  {[{x:186,y:127},{x:230,y:137}].map(({x,y})=><g key={x} transform={`translate(${x} ${y})`} {...line}>
    <ellipse rx="24" ry="13" fill={fill}/><ellipse rx="20" ry="10" fill={zucchini?'#e5e1bc':'#c5d9ac'} stroke="none"/>
    {!zucchini&&<ellipse rx="12.5" ry="6.3" fill="#9ebc86" stroke="none" data-vegetables30-cavity="visible"/>}
    {(zucchini?[[0,0],[3,2],[-3,1]]:[[-8,0],[-4,-3],[0,-1],[4,3],[8,-2],[-3,2]]).map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx={zucchini?1.35:2.2} ry="1.1" transform={`rotate(${i*24} ${x} ${y})`} fill="#f4edce" stroke="none"/>)}
   </g>)}
  <Type t={zucchini?'Pale cut flesh in this example':'A distinct seed area in this example'}/>
 </>
}
function Bell(){
 return <>
  <Mat/><Tray/>
  <g transform="translate(98 98)" {...line}>
   <path d="M-32-20q5-20 22-18 11-4 24 2 23-6 29 13 10 28-6 51l-14 9-13-5-13 5-10-4-13-6q-12-17-6-47Z" fill={bronze}/>
   <path d="M-5-34q6-17 13-18 11-1 13 4l-3 7q-12-4-15 6Z" fill={sage}/>
   <path d="M-14-28q-14 25-6 49m31-46q12 28 2 46m14-46q14 21 5 44" fill="none" stroke="#dda682" strokeWidth="2.45"/>
  </g>
  <g transform="translate(212 112)" {...line}>
   <path d="M-26-19q8-12 20-10 12 4 19 0 19 2 20 17 7 13-8 23-1 14-18 13-6 0-11-7-12 8-22-2-8-7-5-15-7-9 5-19Z" fill={bronze}/>
   <path d="M-20-14q10-12 24-7 12-5 20 6 8 11-7 19-1 15-14 11-8-7-11-3-13 7-16-3 2-9-3-13 1-5 7-10Z" fill="#dfaa85" stroke="none"/>
   <path d="M-13-14q5 3 10 9m3-1q9-4 16-6m-17 8 4 13m-6-11-8 5" stroke="#eed4a3" strokeWidth="3" fill="none"/>
   {[[-6,-8],[6,-5],[1,3],[-8,4],[10,-9],[3,8]].map(([x,y],i)=><ellipse key={i} cx={x} cy={y} rx="2.5" ry="1.5" fill="#f9e9b8" stroke="none"/>)}
  </g>
  <Type t="A sweet variety, not ground spice."/>
 </>
}
function Seeds({beans}){
 const colors=['#9f6a55','#d5ad75','#b48c60','#927f76']
 return <>
  <Mat/><Tray/>
  <g transform="translate(109 112) rotate(-20)" {...line}>
    <path d={beans?'M-64-5q16-16 56-12 42 1 67 6 7 1 7 5-19 17-58 25-48 11-72-24Z':'M-67-1q4-7 13-13 31-15 64-13 31 1 58 12-17 11-49 32-44 27-86-18Z'} fill={sage}/>
    <path d={beans?'M-58-4q22-9 51-7 31 0 57 6-24 12-45 17-38 8-63-16Z':'M-59-1q25-22 60-21 28 0 54 6-19 14-42 27-36 21-72-12Z'} fill="#b2bc82" stroke="none"/>
    {beans?[-31,-9,14,33].map((x,i)=><path key={x} transform={`translate(${x} ${i%2?0:5})`} d="M-8 4q-6-8 3-11-1 6 5 7 8-3 10 2-1 6-9 8-7 2-9-6Z" fill="#b78865"/>):
    [-38,-20,-1,18,36].map((x,i)=><circle key={x} cx={x} cy={7-i*3} r="8.4" fill={leaf}/>)}
  </g>
  {beans?[-18,2,19].map((x,i)=><path key={x} transform={`translate(${219+x} ${133-i%2*14}) rotate(${i*30}) scale(1.22)`} d="M-8 4q-6-8 3-11-1 6 5 7 8-3 10 2-1 6-9 8-7 2-9-6Z" fill={colors[i]} {...line}/>):
   [-18,2,19].map((x,i)=><circle key={x} cx={219+x} cy={134-i%2*16} r="9.4" fill={leaf} {...line}/>)}
  <Type t={beans?'Different beans, same food group':'Small round seeds in a pod'}/>
 </>
}
export default function Vegetables30Context({kind}){
 const Scene=['broccoli','cauliflower'].includes(kind)?Head:['cabbage','lettuce'].includes(kind)?Foliage:kind==='leeks'?Leeks:
 ['cucumber / cucumbers','zucchini'].includes(kind)?StemFlesh:kind==='pepper / peppers'?Bell:Seeds
 return <VocabSvgCanvas bg={mat}><g data-vegetables30-art={kind}><Scene kind={kind} beans={kind==='beans'}/></g></VocabSvgCanvas>
}
