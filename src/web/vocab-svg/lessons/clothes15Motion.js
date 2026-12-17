import {W,H,PI,sin,clip01,ease,mix} from '../routine04/ink.js'

// Three shared physical rigs; the paired verbs act on the exact same objects.
// Frame coordinates adapted for recognition at flashcard, not poster, scale.
const paper='#e3dccb', wall='#e4d7be', ink='#3d4642', stitch='#b4b4a0'
const jacket='#698577', jacketLight='#82998a', jacketDark='#4f7063'
const skin='#c99271', skinDark='#ae795e', skinLight='#dfab88'
const tee='#d2aa78', cloth='#657575', buckle='#e2b779', metal='#a69d83'
const q=(t,a,b)=>ease((t-a)/(b-a))
const point=(a,b,p,lift=0)=>[mix(a[0],b[0],p),mix(a[1],b[1],p)-sin(PI*p)*lift]
const at=(a)=>a.map(x=>Math.round(x*100)/100)
const phase=(t,inverse,t0=.48,t1=3.2)=>inverse?t1-(t-t0):t
const rim=(p,x,y,color)=>{
 p.oval('#353c37',x,y,22,22)
 p.oval(color,x,y,19,19)
 p.oval('#a17a54',x,y,12.5,12.5)
 p.oval(color,x,y,10,10)
 p.line('#4a4437',3,`M${x-5} ${y-5}l10 10m-10 0 10-10`)
}
function base(p,kind='fabric'){
 p.box(p.grad(0,0,W,H,paper,wall),0,0,W,H)
 if(kind==='dressing'){
  p.fill('#ada991','M0 307h608v77H0Z')
  p.line('#918975',3,'M0 308h608m-610 51h612')
  p.box('#b59e7a',43,83,108,18,7)
  for(let x of [62,126]){
    p.oval('#6f715e',x,92,5)
    p.line('#776d57',3,`M${x} 94v14q0 7 7 5`)
  }
  p.box('#c9b497',496,189,80,117,6)
  p.line('#ac9271',3,'M503 206h64m-64 27h64m-64 26h64m-64 26h64')
 } else {
  p.oval('#a5997c4a',304,306,228,19)
 }
}
function forearm(p,start,wrist,angle=0,color=jacketDark){
 const end=at(wrist), elbow=at(point(start,end,.50,-12)),cuff=at(point(elbow,end,.61))
 p.line(ink,45,`M${start}Q${elbow} ${cuff}`);p.line(color,39,`M${start}Q${elbow} ${cuff}`)
 p.line(skinDark,29,`M${cuff}L${end}`);p.line(skin,24,`M${cuff}L${end}`)
 p.group(...end,angle,()=>{
  p.fill(skin,`M-16 11q-9-4-7-13l9-16q6-6 12-5l25 12q9 5 4 12-2 4-8 3l-20-5-2 8 9 6q5 4 1 8-4 3-10 0Z`)
  p.line(skinDark,2,`M-4-13q7 4 17 8m-16-2q6 4 19 7`)
  p.line(skinLight,2,`M-13 -9q-5 4-5 10`)
 })
}

export function buttonClothesPose(kind,t){
 const z=phase(t,kind==='undo')
 const gather=q(z,.54,1.41),through=q(z,1.54,2.26),settle=q(z,2.35,2.88)
 const left=mix(266,326,gather)+10*settle, right=mix(346,297,gather)+1*settle
 const dx=mix(0,10,q(z,1.41,1.80))-10*q(z,2.11,2.30)
 return {
  left,right,hole:[right+22,181],button:[left-16+dx,181],
  through,settle,overlap:left-right,
  grip:clip01((z-.38)/.20)*(1-q(z,2.83,3.18)),
 }
}
function jacketButton(p,t,kind){
 const f=buttonClothesPose(kind,t)
 const {left:l,right:r,hole:[hx,hy],button:[bx,by],through:u}=f
 base(p)
 const edgesLeft=`M60 97Q137 74 196 80L${l-14} 102Q${l+7} 156 ${l} 187L${l-3} 270Q150 288 65 271Z`
 const edgesRight=`M${r+14} 100Q432 66 549 96L542 277Q455 287 ${r+4} 268L${r} 182Q${r-6} 147 ${r+14} 100Z`
 p.fill('#cbb088','M79 92h441l23 186H64Z')
 p.fill(jacketDark,edgesLeft);p.line(ink,4,edgesLeft)
 p.line(stitch,2,`M${l-20} 108q17 52 12 83l-3 70`)
 // The sewing thread is under the flap; the same disc then appears through its cut.
 if(u<.16)rim(p,bx,by,buckle)
 p.fill(jacketLight,edgesRight);p.line(ink,4,edgesRight)
 p.line(stitch,2,`M${r+10} 113q-14 39-2 81l4 62`)
 p.box('#687e6c',hx-8,hy-24,16,48,7.5)
 p.box(ink,hx-5,hy-21,10,42,5)
 if(u>.04&&u<.83){
   p.mask(`M${hx-7} ${hy-25}h14v50h-14Z`,()=>p.group(bx,by,0,()=>rim(p,0,0,buckle),.22+.3*u,1))
 }
 if(u>=.83){
   const flatten=q(u,.83,.99)
   p.group(hx,hy,0,()=>rim(p,0,0,buckle),mix(.35,1,flatten),1)
 }
 // Extra stitch rows remain plain and attached to the folds.
 p.line('#596f60',2,`M${r+35} 128q54-22 122-19m-122 125q61 13 116 5`)
 p.line('#456050',2,`M${l-53} 128q-65-22-118-19m118 128q-57 11-111 5`)
 const a=f.grip
 const pinch=sin(PI*u)**1.25
 const gripLeft=[mix(102,mix(l-43,bx-29,pinch),a),mix(342,215-pinch*16,a)]
 forearm(p,[40,380],gripLeft,-.64)
 forearm(p,[572,381],[mix(509,r+62,a),mix(343,204,a)],-2.38)
 if(pinch>.12){
   const tip=at(point([gripLeft[0]+12,gripLeft[1]-9],[bx-5,by+5],pinch))
   p.line(skinDark,12,`M${gripLeft}Q${at([gripLeft[0]+11,gripLeft[1]-14])} ${tip}`)
   p.line(skinLight,8,`M${gripLeft}Q${at([gripLeft[0]+11,gripLeft[1]-14])} ${tip}`)
 }
}

export function beltClothesPose(kind,t){
 const z=phase(t,kind==='unfasten',.49,3.30)
 const insert=q(z,.74,1.88),latch=q(z,1.75,2.13),release=kind==='unfasten'?q(t,.61,.96)*(1-q(t,1.19,1.48)):0
 const left=mix(244,281,insert),right=mix(365,298,insert)
 return {left,right,insert,latch,release,hand:q(t,.2,.47)*(1-q(t,2.75,3.17))}
}
function belt(p,t,kind){
 const {left:l,right:r,insert,latch,release,hand}=beltClothesPose(kind,t)
 base(p)
 p.fill('#a899775c','M41 122q218-54 526 0v161q-287 31-528-5Z')
 p.fill('#b9aa89','M54 133q222-44 498 1v135q-278 32-498-2Z')
 p.line('#9b8d71',2,'M68 151q234-28 472 2M73 257q240 22 463-3')
 p.box(cloth,42,167,l-25,52,11);p.box(cloth,r+14,167,552-r,52,11)
 p.line('#a6a995',2,`M56 175H${l-3}M56 211H${l-3}M${r+25} 175h${521-r}m0 36h${-(521-r)}`)
 // Male cantilever tongues enter the open female housing; held buttons narrow together
 // during release. The wings seat inside visible side openings when latched.
 const wing=10*(1-.75*release-.47*sin(PI*insert)**2)
 p.box(ink,l-37,155,49,76,11);p.box(metal,l-33,159,44,68,8)
 for(const d of [-1,1]){
   const cy=193+d*16
   const prong=`M${l+2} ${cy-d*7}l29 ${-d*3} 12 ${d*(7+wing)}-8 ${d*2}-37 ${-d*5}Z`
   p.fill(ink,prong);p.line(ink,3,prong);p.fill(buckle,prong)
 }
 p.box(ink,r,151,67,85,13);p.box('#8c967e',r+4,155,59,77,11)
 for(const d of [-1,1]){
   const cy=193+d*24
   p.box(ink,r+3,cy-9,36,18,5)
   if(latch>.22)p.box(buckle,r+6,cy-6+d*release*4,21,12,4)
 }
 p.box('#59695f',r+45,165,13,59,4)
 // Same belts remain attached. Place fingers above and below the release tabs,
 // without obscuring the gap at the frame most useful as a visual cue.
 const a=[mix(127,l-57,hand),mix(327,225,hand)]
 const b=[mix(488,r+70-28*release,hand),mix(322,221-17*release,hand)]
 forearm(p,[99,379],a,-.49,'#697c74')
 forearm(p,[521,379],b,-2.39,'#697c74')
 if(release>.03){
   // Both digits are attached to the palm gripping the same receiver; only
   // the rounded ends touch the tabs as they squeeze into the casing.
   const top=at([b[0]-13*release,b[1]-46*release])
   const low=at([b[0]-15*release,b[1]+21*release])
   p.line(skinDark,13,`M${at(b)}Q${at([b[0]+3,b[1]-27*release])} ${top}M${at(b)}Q${at([b[0],b[1]+20*release])} ${low}`)
   p.line(skin,10,`M${at(b)}Q${at([b[0]+3,b[1]-27*release])} ${top}M${at(b)}Q${at([b[0],b[1]+20*release])} ${low}`)
 }
}

const shoulders=[[241,164],[341,164]]
const offWrist=[[207,230],[404,164]],inWrist=[[195,241],[390,231]]
const offElbow=[[218,201],[372,215]],inElbow=[[219,207],[363,207]]
export function dressingClothesPose(kind,t){
 const z=phase(t,kind==='take off',.53,3.81)
 const transfer=q(z,.55,1.71),lead=q(z,1.07,2.29),follow=q(z,2.12,3.43),settle=q(z,3.28,3.71)
 const x=mix(420,291,transfer),y=mix(158,143,transfer)+18*settle
 const shoulderFabric=[[x-50,y+14],[x+49,y+14]]
 const hold=[x+24,y+9], staging=[[x-86,y+152],[x+68,y+140]]
 const sleeves=[lead,follow].map((e,i)=>({
  fit:e,root:shoulderFabric[i],
  wrist:point(i===0?offWrist[0]:hold,inWrist[i],i===0?lead:follow,i===0?39:27),
  bareElbow:point(offElbow[i],inElbow[i],i===0?lead:follow,i===0?18:17),
  cuff:point(staging[i],[inWrist[i][0]+(i===0?9:-10),inWrist[i][1]-10],e,14),
 }))
 return {x,y,hold,transfer,settle,body:[x,y],shoulderFabric,sleeves,shoulders}
}
function sleevePath(a,b,c){
 return `M${at(a)}Q${at(b)} ${at(c)}`
}
function dressing(p,t,kind){
 const f=dressingClothesPose(kind,t),{x,y,transfer,settle,sleeves}=f
 base(p,'dressing')
 p.oval('#776a5454',291,337,100,13)
 p.line('#485b5c',30,'M274 274l-12 56m52-56 17 56')
 p.fill('#62625c','M252 316q13 3 19 11l-3 11h-43q-12-3-2-10Zm73 8q10-7 20-6l24 9q11 10-4 11h-43Z')
 // The coat's back and seams hang from the same collar and shoulder anchors.
 const back=`M${x-49} ${y+13}L${x-19} ${y-6}q19 13 39 0l29 19 8 135q-59 24-113 0Z`
 p.fill(jacketDark,back);p.line(ink,3,back)
 for(const [i,z] of sleeves.entries()){
   const elbow=i===0?[z.root[0]-21,z.root[1]+53]:[z.root[0]+14,z.root[1]+50]
   const seam=sleevePath(z.root,elbow,z.cuff)
   p.line(ink,36,seam);p.line(i?jacketLight:jacket,30,seam)
   p.group(...z.cuff,(i===0?-1:1)*.45,()=>{
    p.oval(jacketDark,0,0,17,8);p.oval(ink,0,1,12,4)
   })
 }
 const h=2*settle
 p.box(skinDark,276,126+h,31,44,8)
 p.fill(tee,`M242 ${158+h}q22-14 35-9 12 23 30 0 24 1 43 16l-14 62v48q-45 13-93-1v-53l-13-59Z`)
 p.line('#a7815e',2,`M273 ${151+h}q17 25 36 0`)
 p.group(289,107+h,.11*(1-settle),()=>{
   p.oval(skinDark,0,0,33,41);p.oval(skin,-1,1,29,36)
   p.fill('#584b50','M-29 13q-15-15-3-39 17-22 38-17 19 1 29 24 4 12-1 26l-6 2-4-21q-21 6-37-8-10 10-9 32Z')
   p.line(ink,3,'M-16 2h5m17 0h5');p.line('#8d654f',2,'M-4 16q5 3 11-1')
 })
 for(const [i,z] of sleeves.entries()){
   const arm=sleevePath(f.shoulders[i],z.bareElbow,z.wrist)
   if(z.fit<.86){p.line(skinDark,20,arm);p.line(skin,16,arm)}
   if(z.fit>.18){
    // During threading visible cloth actively meets the forearm. A stable cuff
    // exposes the hand only after its fingers have cleared that opening.
    const seam=sleevePath(z.root,point(z.bareElbow,z.cuff,.19),z.cuff)
    p.fade(q(z.fit,.18,.47),()=>{p.line(ink,33,seam);p.line(i?jacketLight:jacket,27,seam)})
   }
   if(z.fit<.22||z.fit>.61)
    p.oval(skin,...z.wrist,11,8,i===0?-.38:.23)
 }
 for(const d of [-1,1]){
   const start=x+d*20,side=x+d*51,edge=x+d*(17+6*(1-settle))
   const front=`M${start} ${y-8}L${side} ${y+12}q${d*11} 55 ${d*8} 139l${-d*42} 8L${edge} ${y+51}Z`
   p.fade(q(transfer,.2,.9),()=>{p.fill(d<0?jacket:jacketLight,front);p.line(ink,3,front)})
 }
}
function scene(id,kind,draw,poster,duration){
 return {id,poster,duration,draw:(p,t)=>{
  draw(p,t,kind)
  const wash=(1-q(t,0,.19))+q(t,duration-.32,duration-.07)
  p.fade(wash*.95,()=>p.box(paper,0,0,W,H))
 }}
}
export const clothes15Motion=Object.freeze({
 'do up':scene('button-through-buttonhole','do up',jacketButton,2.56,4.07),
 undo:scene('button-back-through-buttonhole','undo',jacketButton,3.12,4.07),
 fasten:scene('buckle-prongs-seat','fasten',belt,2.46,4.02),
 unfasten:scene('buckle-release-pull-apart','unfasten',belt,2.74,4.02),
 'put on (clothes)':scene('arms-into-jacket','put on (clothes)',dressing,3.63,4.55),
 'take off':scene('arms-out-of-jacket','take off',dressing,3.69,4.55),
})
