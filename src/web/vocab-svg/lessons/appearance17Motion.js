import {W,H,PI,ease,mix,sin,clip01} from '../routine04/ink.js'

const paper='#e3dccd',cream='#eadeca',ink='#414747', garment='#6b8e87',darkGarment='#53746c'
const hair='#5a4542',hairLine='#896253',skin='#ca9877',skinDark='#a87159',tie='#bd856a'
const q=(t,a,b)=>ease((t-a)/(b-a))
const pt=(p)=>p.map(x=>Math.round(x*100)/100)
const move=(a,b,u,raise=0)=>pt([mix(a[0],b[0],u),mix(a[1],b[1],u)-sin(u*PI)*raise])
const months=['JAN','APR','AUG','DEC']
const turns=[1.28,2.57,3.84]
export function growHairPose(t){
 const term=q(t,.46,4.47)
 const sum=turns.filter(x=>t>=x+.31).length
 const fold=turns.find(x=>t>=x&&t<x+.31)
 return {end:mix(154,304,term),shoulderY:218,month:sum,page:months[sum],
  turn:fold==null?0:clip01((t-fold)/.31),len:term}
}
export function tieHairPose(t){
 const reach=q(t,.64,1.41),gather=q(t,1.34,2.32),release=q(t,3.12,3.79)
 const secure=q(t,2.44,2.94),pivot=[302,191]
 const spread=mix(71,20,gather)
 const hands=[-1,1].map(d=>{
   const neutral=[302+d*105,304],incoming=[302+d*spread,166+18*gather]
   return move(move(neutral,incoming,reach,21),neutral,release,19)
 })
 const swing=t<3.01?0:sin((t-3.01)*12.2)*Math.exp(-(t-3.01)*4.2)*gather
 return {reach,gather,secure,release,pivot,spread,hands,swing,tailY:mix(303,286,gather)}
}
function room(p){
 p.box(p.grad(0,0,W,H,paper,cream),0,0,W,H)
 p.box('#bbaa8c',0,305,W,79)
 p.line('#a99274',2,'M0 306h608m-610 44h612')
 p.box('#c8b497',435,255,133,86,6)
 p.line('#a79375',2,'M447 276h109m-109 26h109m-109 25h109')
 p.oval('#70624f3c',304,341,138,12)
}
function shoulders(p,x){
 const {group,fill,line,oval}=p
 group(x,0,0,()=>{
   fill(darkGarment,'M-109 329q4-62 18-87 15-24 65-27l50 0q43 4 64 26 18 29 22 88-98 27-219 0Z')
   fill(garment,'M-101 325q6-48 17-65 16-24 59-30h50q49 7 63 31 12 23 15 65-104 23-204-1Z')
   fill(skin,'M-23 167q4 31-8 53 32 29 63 0-12-8-10-51Z')
   line(skinDark,2.5,'M-30 222q31 19 59 0')
   line('#b4c1aa',3,'M-34 224q34 21 68 0')
   oval(skin,-45,142,13,21,.02)
   oval(skin,45,142,13,21,-.02)
   oval(skinDark,0,136,47,55)
 })
}
function locks(p,x,bottom,gather=0,swing=0){
 const {group,fill,line}=p
 group(x,0,0,()=>{
  const taper=mix(mix(42,55,q(bottom,150,226)),10,gather),stem=16*swing
  const outer=Math.min(192,bottom-14),bend=Math.min(166,bottom-22)
  const height=Math.max(8,bottom-outer)
  const tipLeft=-taper+stem,tipRight=taper+stem
  // Root-to-tip continuity: no separate sections sliding down from the scalp.
  const outline=`M-47 ${bend}Q-65 103 -49 84q20-30 49-28 36-2 52 31Q68 119 48 ${bend}Q${mix(62,11,gather)} ${outer-11} ${mix(68,13,gather)} ${outer}Q${mix(74,18,gather)} ${outer+height*.47} ${tipRight} ${bottom} Q${stem} ${bottom+11} ${tipLeft} ${bottom-1}Q${mix(-73,-17,gather)} ${outer+height*.47} ${mix(-67,-12,gather)} ${outer}Q-56 ${bend+14}-47 ${bend}Z`
  fill(hair,outline);line('#4f403e',3,outline)
  for(const dx of [-1,1]){
   line(hairLine,3,`M${dx*33} 88Q${dx*58} 124 ${dx*42} ${bend-1}Q${dx*mix(56,11,gather)} ${outer+height*.29} ${stem+dx*taper*.63} ${bottom-9}`)
  }
  line('#a47863',2.5,`M-9 72Q-31 95-25 126T-11 ${bend}Q${-taper*.25} ${outer+height*.38} ${stem-taper*.28} ${bottom-10}`)
  line('#715146',2.5,`M8 89Q36 114 28 139T24 ${bend}Q${mix(50,8,gather)} ${outer+height*.38} ${stem+taper*.33} ${bottom-7}`)
 })
}
function arm(p,root,hand,sign,k){
 const {line,oval,group,fill}=p
 const elbow=[root[0]+sign*(35+48*k),mix(root[1]+66,root[1]-17,k)]
 const cuff=move(root,elbow,.49)
 const d=`M${pt(root)}Q${pt(elbow)} ${pt(hand)}`
 line(ink,32,d);line(skinDark,28,d);line(skin,23,d)
 line(darkGarment,31,`M${pt(root)}L${cuff}`);line(garment,23,`M${pt(root)}L${cuff}`)
 group(...hand,sign*.28,()=>{
   fill(skin,'M-9 10q-7-5-6-14l5-17q4-6 9-3l4 9q6-6 12 0l4 8q2 8-4 12-9 6-24 5Z')
   line(skinDark,1.9,'M-5-12q3 8 7 9m3-10 4 7')
 },-sign,1)
}
function calendar(p,f){
 const {box,oval,line,group,fill,c}=p
 const x=411,y=74,width=133,height=155
 box('#9d8a6d',x-6,y+8,width+12,height,8)
 box('#ede2ca',x,y,width,height,7)
 const flip=f.turn>0
 function page(label,small=false) {
   box('#f7edda',0,0,width,132,5)
   box('#758d7f',0,0,width,34,5);box('#758d7f',0,14,width,20)
   c.textAlign='center';c.font='700 21px system-ui';c.fillStyle='#fcf3de';c.fillText(label,width/2,24)
   for(let r=0;r<4;r++)for(let i=0;i<5;i++){
     const cx=25+i*20,cy=52+r*17
     if(r===2&&i===3)oval('#b28169',cx,cy,6)
     else box('#c8bea6',cx-4,cy-3,8,6,1.8)
   }
   if(small)line('#cab89a',1.5,'M11 110h111')
 }
 group(x,y+6,0,()=>page(months[Math.min(f.month+(flip?1:0),3)]))
 if(flip){
   const diagonal=Math.cos(PI*f.turn)
   const topY=y+6
   if(diagonal>.015){
    group(x,topY,0,()=>page(f.page,true),1,diagonal)
   }else if(diagonal<-.015){
    const dh=-diagonal*66
    fill('#bdac8b',`M${x} ${topY}h${width}l-8 ${-dh}H${x+9}Z`)
    line('#9e8c72',1.1,`M${x} ${topY}h${width}l-8 ${-dh}`)
   }
 }
 for(const dx of [23,110]){box('#525953',x+dx,y-13,7,21,3);line('#b4b3a2',1.2,`M${x+dx+2} ${y-10}v14`)}
}
function grow(p,t){
 room(p);const f=growHairPose(t),x=238
 shoulders(p,x);locks(p,x,f.end)
 // The fixed shoulder reference is understated and does not move with the hair.
 p.line('#aaa084',1.75,'M311 220h53m0-2v60m-6-1h11')
 calendar(p,f)
}
function tied(p,t) {
 room(p);const f=tieHairPose(t)
 shoulders(p,302);locks(p,302,f.tailY,f.gather,f.swing)
 if(f.secure>.03){
   const {pivot:[x,y]}=f
   const k=f.secure
   p.oval('#4e3c3b',x,y,21-8*k,8)
   p.oval(tie,x,y-1,17-6*k,6.2)
   p.line('#e1ac8c',1.5,`M${x-8} ${y-2}q9-4 16 0`)
 }
 for(const [i,sg] of [-1,1].entries()){
   const busy=f.reach*(1-f.release)
   // Attached thumb and near fingers remain close to the hair edge until the tie is secure.
   const wrist=f.hands[i]
   arm(p,[302+sg*81,251],wrist,sg,busy)
 }
}
function scene(id,duration,poster,main){
 return {id,duration,poster,draw:(p,t)=>{
   main(p,t)
   const fade=(1-q(t,0,.19))+q(t,duration-.33,duration-.07)
   p.fade(fade*.94,()=>p.box(paper,0,0,W,H))
 }}
}
export const appearance17Motion=Object.freeze({
 'grow your hair':scene('hair-grows-across-calendar',5.25,4.50,grow),
 'tie your hair back':scene('hands-gather-hair-elastic',4.58,2.88,tied)
})
