import React from 'react'
import { VocabSvgCanvas } from '../VocabVectorPrimitives'

const paper='#f3eee4',ink='#4a5656',skin='#edbb98',sleeve='#86a5ab',edge='#937565'
const line={stroke:ink,strokeWidth:2.1,strokeLinejoin:'round',strokeLinecap:'round'}
const armBase='M54 79q52-8 93-2l54 5 19-9q8-3 12 2l-1 5 14 4q11 3 7 12-4 11-24 10l-17-1-68 2q-42 7-89 2Z'
const ankle='M134 43h41l-5 43q0 13 11 22l41 17q17 7 8 16-8 10-40 4l-33 3-42-3q-14-2-9-18l15-40Z'
function Arm({outer=armBase}){
 return <>
   <path d={outer} fill={skin} {...line}/>
   <path d="M52 75h44l-3 41H52Z" fill={sleeve} {...line}/>
   <path d="M87 82v26m124-12 22 3" fill="none" stroke={edge} strokeWidth="1.45"/>
 </>
}
function Foot(){
 return <>
   <path d={ankle} fill={skin} {...line}/>
   <path d="M132 43h45l-3 19h-48Z" fill={sleeve} {...line}/>
   <path d="M130 93q12 10 30 9m-40 29q19 5 47 0" fill="none" stroke={edge} strokeWidth="1.4"/>
 </>
}
function Sore(){
 return <>
   <path d="M92 165q3-51 18-68 13-10 43-7 22 4 34 31l6 45Z" fill={sleeve} {...line}/>
   <path d="M126 86v13h19V86" fill={skin} {...line}/>
   <path d="M112 60q0-23 21-23 20 1 22 25l5 13-5 3q-2 13-16 13-14 0-24-16Z" fill={skin} {...line}/>
   <path d="M112 62q-9-25 15-29 23-7 30 19-11-1-20-8-12 16-25 18Z" fill="#625661"/>
   <path d="m142 67 7 2m-2 11-8 2" fill="none" stroke={ink} strokeWidth="1.4" strokeLinecap="round"/>
   <path d="M117 117q2 22 20 26 17 3 36-37" stroke="#6a9098" strokeWidth="11" fill="none" strokeLinecap="round"/>
   <path d="M163 127l10-22" stroke={skin} strokeWidth="8" fill="none" strokeLinecap="round"/>
   <ellipse cx="173" cy="106" rx="6.8" ry="6.1" fill={skin} {...line} strokeWidth="1.1"/>
   <path d="M181 81l4 8m10-5-4 9m13 2-8 6" fill="none" stroke="#a86e59" strokeWidth="2" strokeLinecap="round"/>
 </>
}
export default function BodyMinorArt({term}){
 return <VocabSvgCanvas bg={paper}><g data-minor-art={term}>
  <path d="M0 144h304v48H0Z" fill="#e8e1d3"/>
  <ellipse cx="153" cy="151" rx="91" ry="5" fill="#786d57" opacity=".15"/>
  {term==='swelling'?<>
    <Foot/>
    <path d="M120 86q15-14 43 5 19 11 17 22-5 21-37 15-27-7-26-22Z" fill="#d79a88" opacity=".7" stroke="#995f58" strokeWidth="1.55"/>
    <path d="M129 79q-4 13-7 23l-8 14m58-27q3 10 10 16" fill="none" stroke="#63827f" strokeWidth="1.5" strokeDasharray="3 4"/>
  </>:term==='sore'?<Sore/>:<Arm/>}
  {term==='bruise'&&<>
    <path d="M144 94q-12-10 4-14 11-5 22 5 7 5 4 11-14 7-30-2Z" fill="#98778d" opacity=".76"/>
    <path d="M144 92q-3-7 5-9 10-4 18 3 5 3 2 7-12 6-25-1Z" fill="#886a82"/>
  </>}
  {term==='burn'&&<>
    <path d="M147 91q-3-5 5-7 5-4 13-6 11-1 16 6-2 9-15 13-14 2-19-6Z" fill="#ba7d71" opacity=".74"/>
    <path d="M179 52h50l-2 15h-44Z" fill="#81968e" {...line}/>
    <path d="M228 55h13q9 0 4 7-4 5-17 2" fill="none" {...line}/>
    <path d="M192 48q-6-5 2-10t-1-9m13 18q-5-6 1-10t0-8" fill="none" stroke="#a28a75" strokeWidth="1.6" strokeLinecap="round"/>
  </>}
  {term==='cut'&&<>
    <path d="M140 99q-3-5 19-12 13-3 13 1-4 5-32 11Z" fill="#a66861" opacity=".53"/>
    <path d="m139 100 28-13" fill="none" stroke="#8b5757" strokeWidth="2.25" strokeLinecap="round"/>
  </>}
  {term==='scrape'&&<>
    <path d="M133 87q9-9 29-5l17 8q-4 13-24 12-18 3-22-7Z" fill="#d59b84" opacity=".82"/>
    <path d="m139 91 15-4m-12 8 20-5m-9 8 14-3m-3-7 6 2" fill="none" stroke="#9c685d" strokeWidth="1.15" strokeLinecap="round"/>
  </>}
 </g></VocabSvgCanvas>
}
