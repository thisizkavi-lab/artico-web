import {useId} from 'react'
import {VocabSvgCanvas} from '../VocabVectorPrimitives'

const outline='M84 38q68-12 136 0l-3 106q-64 10-130 0Z'
const irregular=[[93,64,5],[116,94,9],[137,53,6],[167,67,8],[194,51,5],[209,83,8],[183,94,4],[152,104,7],[101,123,6],[136,132,5],[166,131,8],[206,124,6]]
const marks={checked:'#445d63',plain:'#607c79',polka:'#556d70',spotted:'#556d70',striped:'#58717c'}
export default function Clothes15Pattern({type}){
 const uid='vocab-weave-'+useId().replace(/[^A-Za-z0-9]/g,'')
 return <VocabSvgCanvas bg="#f0eadf">
   <ellipse cx="152" cy="158" rx="76" ry="9" fill="#dcd3c2"/>
   <defs><clipPath id={uid}><path d={outline}/></clipPath></defs>
   <g clipPath={`url(#${uid})`}>
     <rect x="76" y="25" width="152" height="126" fill={type==='plain'?marks.plain:'#c3cbbb'}/>
     {type==='checked'&&<>
       {[41,72,103,134].map(y=><rect key={y} x="81" y={y} width="142" height="15.5" fill={marks.checked} opacity=".61"/>)}
       {[92,123,154,185,216].map(x=><rect key={x} x={x} y="27" width="15.5" height="122" fill={marks.checked} opacity=".61"/>)}
     </>}
     {type==='striped'&&[40,66,92,118,144].map(y=><rect key={y} x="81" y={y} width="143" height="11" fill={marks.striped}/>)}
     {(type==='polka'||type==='spotted')&&(type==='spotted'?irregular:[50,74,98,122,146].flatMap((y,i)=>[99,123,147,171,195,219].map(x=>[x+12*(i%2),y,5.25]))).map(([cx,cy,r],i)=><circle key={i} cx={cx} cy={cy} r={r} fill={marks[type]}/>)}
     <path d="M88 45q63-11 127 0m-124 91q61 8 122 0" fill="none" stroke="#f0e9d0" strokeWidth="1.4" opacity=".65"/>
     {Array.from({length:19},(_,i)=><path key={i} d={`M${90+i*7} 28v118`} stroke="#273b3e" strokeWidth=".55" opacity=".11"/>)}
   </g>
   <path d={outline} fill="none" stroke="#37494a" strokeWidth="2.4" strokeLinejoin="round"/>
   <path d="M88 144v5m11-4v5m11-4v5m11-4v5m11-4v5m11-4v5m11-4v5m11-4v5m11-5v5m11-6v5m11-5v4m11-6v4" fill="none" stroke="#73837c" strokeWidth="1.5" strokeLinecap="round"/>
 </VocabSvgCanvas>
}
