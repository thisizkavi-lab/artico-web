import { useId } from 'react'
import { bodyActionPose } from './bodyMotion14Pose'

const ink='#30383a',skin='#f0c39f',edge='#916b56',blue='#91b1bd',shirt='#a4c0c3',shade='#73949c',hair='#525760'
const stroke={stroke:ink,strokeWidth:3.2,strokeLinecap:'round',strokeLinejoin:'round'}
const thin={stroke:edge,strokeWidth:1.65,strokeLinecap:'round',strokeLinejoin:'round'}
const n=x=>Number(x.toFixed(3))
function Eye({x,y,closed=0,look=0,width=1}){
 const id=useId()
 const h=Math.max(.13,(1-closed)*9)
 const face=`M-14 0Q0 ${-h*1.8} 14 0Q0 ${h*1.8} -14 0Z`
 return <g transform={`translate(${x} ${y}) scale(${width} 1)`} data-body-eye-y={y} data-body-eyelid-open={n(1-closed)}>
  <defs><clipPath id={id}><path d={face}/></clipPath></defs>
  <path d={face} fill="#fffaf0"/>
  <g clipPath={`url(#${id})`}><circle cx={look} r="6.7" fill="#829b79" data-body-iris="true"/><circle cx={look} r="3.4" fill={ink}/><circle cx={look+1.1} cy="-1.4" r="1" fill="#fffaf0"/></g>
  <path d={`M-14 0Q0 ${-h*1.8} 14 0`} {...stroke} strokeWidth="2.3" fill="none"/>
  <path d={`M-14 0Q0 ${h*1.8} 14 0`} {...stroke} strokeWidth="1.15" fill="none"/>
 </g>
}
function Front({f}){
 const y=f.yaw*11
 const s=1-.12*Math.abs(f.yaw)
 return <g data-body-head="front" data-body-yaw={n(f.yaw)} transform={`translate(${n(f.tremor)} 0)`}>
  <path d="M145 127v27h29v-27" fill={skin} {...stroke}/>
  <ellipse cx={116-2*f.yaw} cy="94" rx={7-f.yaw*2.6} ry="12" fill={skin} {...stroke}/>
  <ellipse cx={204-2*f.yaw} cy="94" rx={7+f.yaw*2.6} ry="12" fill={skin} {...stroke}/>
  <path d="M117 66q1-27 43-31 42 3 44 31v38q-2 18-17 29-12 9-27 9-15 0-29-9-14-11-14-29Z" fill={skin} {...stroke}/>
  <path d="M116 73q-2-31 27-40 35-8 53 12 7 9 9 25-21-3-34-19-17 15-55 22Z" fill={hair}/>
  <g transform={`translate(${n(160+y)} 0) scale(${n(s)} 1) translate(-160 0)`}>
    <path d="M126 77q13-7 23-2m23 0q11-5 24 2" fill="none" {...stroke} strokeWidth="2.5"/>
    <Eye x={139} y={92} closed={f.closed} look={f.yaw*2.1} width={1-Math.max(0,f.yaw)*.28}/>
    <Eye x={181} y={92} closed={f.closed} look={f.yaw*2.1} width={1+Math.min(0,f.yaw)*.28}/>
    <path d={`M${160+y*.14} 97l${-4+y*.28} 12q5 4 11 0`} fill="none" {...thin}/>
    <path d="M148 121q12 7 25 0" fill="none" {...stroke} strokeWidth="1.75"/>
  </g>
 </g>
}
function SideHead({angle=0,closed=0,open=0}){
 return <g data-body-head="profile" data-body-pitch={n(angle)} transform={`rotate(${n(angle)} 156 145)`}>
  <path d="M138 125v27h28v-29Z" fill={skin} {...stroke}/>
  <path d="M117 70q-1-31 27-38 28-4 39 18 6 15 3 31l13 17-12 6-2 13q-5 14-20 17-23 0-38-20-10-18-10-44Z" fill={skin} {...stroke}/>
  <path d="M116 76q-3-25 14-42 13-13 35-7 16 4 21 25-14-1-25-11-12 21-45 35Z" fill={hair}/>
  <ellipse cx="137" cy="90" rx="6.4" ry="9" fill="#e5a887" stroke={edge} strokeWidth="1.4"/>
  <path d="M134 88q4-4 5 3" fill="none" {...thin}/>
  <path d="M166 77q7-4 13 0" fill="none" {...stroke} strokeWidth="2.15"/>
  <path d={`M166 88q6 ${-5*(1-closed)} 14 0`} fill="none" {...stroke} strokeWidth="2.15" data-body-profile-eye="true"/>
  {open>.07?<ellipse cx="180" cy="111" rx={3.5+2.2*open} ry={1.7+4.4*open} fill="#935e59" stroke={edge} strokeWidth="1.3"/>
    :<path d="M175 111q6 2 10-1" fill="none" {...thin}/>}
 </g>
}
function Chest({f,side=false}){
 const rise=n(f.shoulders), width=n(1+.13*f.chest), height=n(1+.065*f.chest)
 const lhs=side?123:111,rhs=side?196:209
 return <g data-body-chest={n(f.chest)} data-body-shoulders={rise} transform={`translate(${n(f.tremor)} 0) translate(160 200) scale(${width} ${height}) translate(-160 -200)`}>
   <path d={`M132 145Q${lhs} ${145-rise} ${lhs-3} ${161-rise}L111 200h98l1-31Q${rhs} ${143-rise} 177 143Z`} fill={shirt} {...stroke}/>
   <path d={`M136 ${145-rise*.3}q17 15 38 0m-54 ${34-rise*.35}q40 7 77 0`} fill="none" stroke={shade} strokeWidth="2.05"/>
   <path d="M116 197h87" stroke="#a0bab9" strokeWidth="1.6"/>
 </g>
}
function OpenHands({f}){
 const x1=n(112+40.5*f.clap),x2=n(208-40.5*f.clap)
 const el1=n(100+18*f.clap),el2=n(220-18*f.clap)
 return <g data-body-palm-gap={n(x2-x1-15)}>
  <path d={`M120 146Q${el1} 170 ${x1} 158M200 146Q${el2} 170 ${x2} 158`} stroke={shade} strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  <g fill={skin} {...stroke} strokeWidth="1.55">
    <ellipse cx={x1} cy="146" rx="7.5" ry="14"/><ellipse cx={x2} cy="146" rx="7.5" ry="14"/>
  </g>
  <path d={`M${x1-3} 139l2 11m${x2-x1+1} -11l-2 11`} {...thin} fill="none"/>
  {f.clap>.96&&<path d="M160 120v8m-9-3 3 6m15-6-3 6" stroke="#a87960" strokeWidth="2" fill="none" strokeLinecap="round"/>}
 </g>
}
function RaisedHands({f}){
 const y=n(-f.shoulders*.83)
 return <g transform={`translate(0 ${y})`}>
  <path d="M118 150l-23 12-18-21m125 9 23 12 18-21" fill="none" stroke={shade} strokeWidth="16" strokeLinecap="round"/>
  <path d="M93 157l-12-17m145 17 11-17" stroke={skin} strokeWidth="11" fill="none" strokeLinecap="round"/>
  <path d="M66 140q8-13 18-5l5 6-13 8Z M231 141l5-6q10-8 18 5l-10 9Z" fill={skin} {...stroke} strokeWidth="1.6"/>
 </g>
}
function FoldedArms({f}){
 return <g transform={`translate(${n(f.tremor)} ${n(-f.shoulders)})`} data-folded-arms="true">
  <path d="M115 152l21 31 54-21m17-11-18 32-55-20" stroke={shade} strokeWidth="16" fill="none" strokeLinecap="round"/>
  <path d="M164 173l27-10m-35 10-24-9" stroke={skin} strokeWidth="9" fill="none" strokeLinecap="round"/>
 </g>
}
function BentElbow({f}){
 const x=n(205-31*f.elbow),y=n(179-63*f.elbow),handX=n(195+26*f.elbow),handY=n(196-60*f.elbow)
 return <g data-body-elbow={n(f.elbow)}>
  <path d={`M127 ${151-f.shoulders} Q146 ${174-f.elbow*43} ${x} ${y} L${handX} ${handY}`} fill="none" stroke={shade} strokeWidth="18" strokeLinecap="round" strokeLinejoin="round"/>
  <path d={`M${x+(handX-x)*.54} ${y+(handY-y)*.54}L${handX} ${handY}`} fill="none" stroke={skin} strokeWidth="12" strokeLinecap="round"/>
  <ellipse cx={handX} cy={handY} rx="8" ry="5.5" fill={skin} {...stroke} strokeWidth="1.4"/>
 </g>
}
export default function VocabularyBodyPose({term,time}){
 const f=bodyActionPose(term,time)
 const profile=['nod','cough','sneeze','sigh'].includes(term)
 return <>
  <Chest f={f} side={profile}/>
  {profile?<SideHead angle={f.tilt+f.pitch} closed={f.closed} open={term==='sigh'?f.air:Math.abs(f.pitch)*.08}/>:<Front f={f}/>}
  {term==='clap'&&<OpenHands f={f}/>}
  {term==='shrug'&&<RaisedHands f={f}/>}
  {f.folded&&<><FoldedArms f={f}/>{Math.abs(f.tremor)>.25&&<path d="M97 144l-8 6 8 6-8 7m133-19l8 6-8 6 8 7" stroke={shade} strokeWidth="2" fill="none" strokeLinecap="round" opacity=".74"/>}</>}
  {['cough','sneeze'].includes(term)&&<BentElbow f={f}/>}
  {f.air>0 && <g opacity={n(f.air*.65)} data-body-air={n(f.air)} stroke={shade} strokeWidth="2.3" fill="none" strokeLinecap="round">
    <path d={`M196 111q17-7 31-1t27 1m-51 9q12-3 26 1t24-2`} />
  </g>}
 </>
}
