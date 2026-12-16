import {useId} from 'react'
import {actionViewport,feedingBowl,feedingPose,fittingPose} from './vocabularyActionGeometry'

const ink='#263746', skin='#b77d59', hair='#35414b', cream='#ede3d1', blue='#546f8d'
const line={stroke:ink,strokeWidth:2.2,strokeLinecap:'round',strokeLinejoin:'round'}
const joint={...line,fill:'none'}

function Head({profile=false}) {
  return <g {...line}>
    <path d="M-7 55v14h14V54Z" fill={skin}/>
    <path d="M-18 38q0-21 19-21 20 0 19 22l3 6-5 4q-2 14-16 15-14-1-18-14l-4-3z" fill={skin}/>
    <path d="M-18 45q-7-16 2-24 7-11 22-8 12 2 16 16-13-1-22-7l-6 13-5-2-5 13z" fill={hair}/>
    <path d={profile?'M13 39h1m-5 13 5-1':'M-6 39h1m11 0h1m-6 13q3 2 6 0'} {...joint} strokeWidth="1.6"/>
  </g>
}
function TailoredFigure({p,style=false}) {
  const {neck,cuff,left,right,hem}=fittingPose(p)
  const sleevePath=`M-18 ${neck+2}Q-27 ${neck+5}-33 ${neck+18}L-${left+24} ${cuff}l12 4 10-${15+6*p}V${hem}h42V${cuff-13}l10 17 12-4L34 ${neck+17}Q28 ${neck+5}17 ${neck+2}L8 ${neck} 0 ${neck+10}-8 ${neck}Z`
  return <g {...line}>
    <path d="M-19 129h38l-2 52H5l-5-28-5 28h-13z" fill="#647689"/>
    <path d="M-19 179h13l4 7q0 2-4 2h-19q-2-4 6-9zm24 0h13l8 6q2 3-3 3H5z" fill="#354856"/>
    <Head />
    <path d="M-8 67l-15 8-4 63h54l-5-63-14-8q-8 7-16 0z" fill="#d6b89a"/>
    <path d={`M-21 78Q-37 88 -34 ${cuff-5}L-${left+17} ${cuff+2}M20 78Q39 90 35 ${cuff-4}L${right+17} ${cuff+2}`}
      fill="none" strokeWidth="13"/>
    <path d={`M-21 78Q-37 88 -34 ${cuff-5}L-${left+17} ${cuff+2}M20 78Q39 90 35 ${cuff-4}L${right+17} ${cuff+2}`}
      fill="none" stroke={skin} strokeWidth="9"/>
    <path d={sleevePath} fill={style?"#627d6f":blue}/>
    {style&&<path d="M-9 69q10 6 21-1l-5 13 6 29-12 6-5-24-8-7Z" fill="#ceaa72" stroke="#545f52" strokeWidth="1.5"/>}
    <path d={`M0 ${neck+10}v${hem-neck-13}M-17 ${hem-15}l9 4m16 0 9-4`}
      fill="none" stroke="#c0d0da" strokeWidth="1.6"/>
    <circle cx={-(left+17)} cy={cuff+3} r="5" fill={skin}/>
    <circle cx={right+17} cy={cuff+3} r="5" fill={skin}/>
  </g>
}
function Mirror({id,p,style}) {
  return <g {...line}>
    <defs><clipPath id={id}><rect x="208" y="24" width="75" height="142" rx="24"/></clipPath></defs>
    <rect x="203" y="19" width="85" height="153" rx="28" fill="#e7dbcb"/>
    <rect x="208" y="24" width="75" height="142" rx="24" fill="#dce8ea"/>
    <g clipPath={`url(#${id})`} opacity=".69" data-mirror-reflection="">
      <g transform="translate(246,25) scale(-.74,.74)"><TailoredFigure p={p} style={style}/></g>
      <path d="m230 30-16 48m25-49-10 32" stroke="#fff" strokeWidth="2" opacity=".70"/>
    </g>
    <path d="M208 175h76m-64 1v7m53-7v7" fill="none"/>
  </g>
}
function Fitting({staticFit,p,id,style}) {
  const amount=staticFit||style?1:p
  return <>
    <Mirror id={id} p={amount} style={style}/>
    {style&&<g stroke="#746b58" strokeWidth="2" fill="none">
      <path d="M24 19v136m15-133v33q0 7 7 7m0-5l-16 10h33l-16-10m-13 11-8 42 12 4 5-13 3 29h16l-2-33 6 13 10-5-10-36z" fill="#b49a78"/>
      <path d="M193 39v19m-9-10h18m-29 16v11m-5-6h10" stroke="#a18452" strokeLinecap="round"/>
    </g>}
    <ellipse cx="114" cy="185" rx="49" ry="5" fill="#d3c6b1"/>
    <g transform="translate(113,0)" data-fitted-pose={amount>=1?'fitted':'adjusting'}><TailoredFigure p={amount} style={style}/></g>
    {staticFit&&<g stroke="#497c6e" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="m155 119 24-12m-44 36 40 4" strokeDasharray="2.5 4.5"/>
      <circle cx="187" cy="128" r="14" fill="#eaf0e4"/>
      <path d="m180 128 5 5 8-10"/>
    </g>}
  </>
}
function Pet({dog,bend}) {
  const color=dog?'#bb915e':'#c6946e'
  return <g {...line}>
    <path d={dog?'M245 142q16-10 34-6l11 11-3 17-2 16h-9l-2-16-20-1-4 17h-10l4-23z':'M245 143q15-12 30-7l13 13-4 15-3 16h-9v-16l-22 0-4 16h-9l6-20z'} fill={color}/>
    <path d={dog?'M282 143q19-4 22-16':'M282 145q18-5 14-27'} fill="none" stroke={color} strokeWidth="7"/>
    <g transform={`rotate(${-bend},250,150)`} data-pet-head="">
      {dog?<><path d="M223 136q3-11 17-13 13 0 16 18l-4 12-15 1-10-3-10-7z" fill={color}/>
        <path d="M245 124q10 0 12 8l-1 15q-6 3-10-2z" fill="#886748"/></>
        :<path d="M223 139l4-15 9 7 12-6 3 13q8 14-1 19-13 4-24-5l-8-7z" fill={color}/>}
      <path d="M231 140h1m-13 5 4 1" {...joint} strokeWidth="1.8"/>
    </g>
  </g>
}
function Feeding({term,p}) {
  const hand=feedingPose(p)
  return <>
    <ellipse cx="107" cy="183" rx="58" ry="6" fill="#d3c6b1"/>
    <ellipse cx="252" cy="184" rx="48" ry="5" fill="#d3c6b1"/>
    <g {...line}>
      <path d="M91 122q17-12 38 1l18 19-4 11-31-5-13 24-20 10H62q-4-5 6-8l12-8 2-26z" fill="#718698"/>
      <path d="M118 142q20 3 21 10l-8 19h21q8 2 9 10h-41q-7-3-4-11l6-13z" fill="#526879"/>
      <g transform="translate(102,17) rotate(12,0,55)"><Head profile/></g>
      <path d="M93 76q15 7 26 9l13 32-1 19-45 4-3-32q-3-22 10-32z" fill="#72938b"/>
      <path d={`M108 94Q132 104 ${hand.cx} ${hand.cy+5}`} fill="none" strokeWidth="15"/>
      <path d={`M108 94Q132 104 ${hand.cx} ${hand.cy+5}`} fill="none" stroke={skin} strokeWidth="11"/>
      <g transform={`translate(${hand.cx},${hand.cy}) rotate(${hand.tilt})`} data-food-cup="">
        <path d="M-13 3h28l-6 13H-9Z" fill="#80a9b1"/>
        <path d="M-13 3Q0-4 15 3 1 9-13 3Z" fill="#bbd1d0"/>
        <path d="M15 3l5-3" fill="none"/>
        <path d="M-5 9q4-2 8 0" stroke={skin} strokeWidth="4.5"/>
      </g>
      <Pet dog={term==='feed the dog'||term==='feed the pets'} bend={hand.bend} />
      <path d={`M${feedingBowl.left} ${feedingBowl.lip}h${feedingBowl.right-feedingBowl.left}l-8 17h-36Z`} fill="#688f98"/>
      <ellipse cx="198" cy={feedingBowl.lip} rx="26" ry="5" fill="#bad0cf"/>
      <g fill="#8d6249" stroke="none" data-feeding-grains="">
        {hand.grains.map(([x,y],i)=><circle key={i} cx={x} cy={Math.min(y,feedingBowl.lip+2)} r={i%2?2.4:2.9}/>)}
      </g>
    </g>
  </>
}
export default function VocabularyActionArtwork({term,progress,playing}) {
  const id='vocab-reflect-'+useId().replace(/[^A-Za-z0-9]/g,'')
  const feeding=term.startsWith('feed')
  return <svg viewBox={'0 0 '+actionViewport.join(' ')} aria-hidden="true" data-moving={playing||undefined}>
    <rect width="320" height="200" fill={cream}/>
    <path d="M0 0h320v150H0z" fill="#f7f3e9"/>
    <path d="M0 150h320M0 156h320" fill="none" stroke="#c6b8a3" />
    {feeding?<Feeding term={term} p={progress} />:<Fitting staticFit={term==='fit'} style={term==='suit (someone)'} p={progress} id={id} />}
  </svg>
}
