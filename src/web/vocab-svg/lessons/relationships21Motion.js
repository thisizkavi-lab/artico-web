import {W,H,PI,sin,ease,mix} from '../routine04/ink.js'
import {shoeAt} from '../routine04/workScenes.js'

const paper='#e5ddca',clay='#bc8f71',ink='#49534e',green='#6d8b7e',blue='#6d8391',skin='#c59070',skin2='#a77964',hair='#5a4a4b'
const q=(t,a,b)=>ease((t-a)/(b-a))
const pt=(a)=>a.map(x=>Math.round(x*100)/100)
const pos=(a,b,u)=>pt([mix(a[0],b[0],u),mix(a[1],b[1],u)])
const ranks=[[.05,119,'5'],[1.34,153,'8'],[2.52,196,'12'],[3.75,234,'16']]
export function growUpPose(t){
 let size=ranks[0][1]
 for(let i=1;i<ranks.length;i++){
   const from=ranks[i-1][1],to=ranks[i][1],when=ranks[i][0]
   size+=(to-from)*q(t,when-.58,when)
 }
 return {size,sole:327,x:280,marks:ranks.filter(([x])=>t>=x).map(([_,h,tag])=>[327-h,tag])}
}
export function bumpIntoPose(t){
 const enter1=q(t,.52,2.16),approach=q(t,.46,1.30),around=q(t,.98,1.79),meet=q(t,1.52,2.20)
 const a=pos([100,315],[270,303],enter1)
 const b=pt([451-72*approach-37*meet,267+39*around])
 const recognized=q(t,2.25,2.74)
 return {a,b,around,recognized,paceA:enter1*171,paceB:72*approach+37*meet+26*around,
   shifting:t>.49&&t<2.20,open:q(t,2.36,2.98)*(1-q(t,3.63,4.19))}
}
const exchanges={
 'keep in touch':[[.51,'L',0],[1.00,'R',0],[1.74,'L',1],[2.31,'R',1],[3.13,'L',2],[3.70,'R',2],[4.41,'L',3],[4.94,'R',3]],
 'drift apart':[[.56,'L',0],[1.02,'R',0],[1.73,'L',1],[2.58,'R',1],[3.31,'L',2]],
}
const calendar=['MAY','JUL','SEP','NOV']
export function contactsPose(kind,t){
 const tics=exchanges[kind], month=t<1.52?0:t<3.0?1:t<4.24?2:3
 return {month,tag:calendar[month],kind,shown:tics.filter(a=>t>=a[0]),
  writing:tics.find(([x])=>t>=x-.20&&t<x+.14)?.[1]||'',quiet:kind==='drift apart'&&t>=4.24}
}
function place(p,angle='room'){
 p.box(p.grad(0,0,W,H,paper,'#ead5b6'),0,0,W,H)
 if(angle==='room'){
   p.box('#b49974',326,48,99,278,8)
   p.box('#91795f',342,57,71,272,5)
   p.box('#c7a97d',345,63,62,254,4)
   p.line('#9b8567',2,'M353 67v247m45-245v236')
   p.box('#b2a680',0,326,W,58);p.line('#928665',2,'M0 327h608m-609 31h610')
   p.box('#97a18a',431,149,139,119,7)
   p.line('#b9c1ab',3,'M437 180h128m-128 31h128m-128 29h128')
 }else{
   p.fill('#a8a68b','M0 272q97-36 243-18 141 16 365-19v149H0Z')
   p.box('#baab8d',0,279,W,105);p.line('#9a8d72',2,'M0 281h608m-608 53h608')
   p.fill('#bba586','M381 89 607 66v176l-231 19Z')
   p.fill('#887f70','M547 69l61-3v173l-58 9Z')
   p.line('#948369',3,'M380 88v174m10-6 118-12M434 83l1 166')
   p.fill('#b8a98b','M363 274 377 259 608 239v44l-245 10Z')
   p.line('#958971',1.8,'M363 282q121-20 245-20')
   p.box('#735f54',454,145,65,78,5);p.box('#aab8ab',460,150,53,67,4)
   p.line('#d8d4b9',2.7,'M489 152v64m-28-33h53')
   p.line('#908978',2,'M384 263l166 6m-469 65-15 47m159-47-10 45')
 }
}
function body(p,sole,x,height,color,face=1,skinTone=skin,step=null,wave=0){
 const scale=height/235
 p.oval('#68624e39',x,sole+2,35*scale,7.5)
 p.group(x,sole,0,()=>{
  const elbowX=(d)=>d*(26+wave*14)
  for(const [i,phase] of [0,.50].entries()){
   const foot=step==null?[i?12:-12,0]:shoeAt(step/scale,(i?12:-12)-step/scale,phase,0)
   const knee=[mix(i?13:-12,foot[0],.57)+4,mix(-67,foot[1],.52)]
   p.line(i?'#667174':'#515c61',17,`M${i?13:-12} -75L${pt(knee)}L${pt([foot[0],foot[1]-6])}`)
   p.group(...foot,0,()=>p.fill('#5a635d','M-8-7q11-4 19 1l7 5H-8Z'))
  }
  p.fill(color,'M-28-76q-9-24-3-65 9-18 28-20 22 0 36 18 7 26 1 65-32 10-62 2Z')
  p.line('#9db0a2',2.6,'M-18-146q9 8 18 7')
  p.box(skinTone,-8,-170,19,19,5)
  p.oval(skinTone,1,-198,26,37,.04)
  p.fill(hair,'M-24-194q-11-27 10-37 21-12 38 9 3 4 3 13-17 3-33-10-1 18-18 25Z')
  p.oval(skinTone,25,-196,5,8)
  p.line(ink,1.9,'M13-197h4m-1 13q4 2 8-1')
  const sway=step==null?0:sin(step*.14)*11
  const r=`M12-148Q${elbowX(1)} ${-127-wave*15} ${31+wave*9} ${-106+sway-wave*67}`
  p.line(ink,16,r);p.line(skinTone,11,r);p.oval(skinTone,31+wave*9,-106+sway-wave*67,7,5.5)
 },face*scale,scale)
}
function height(p,t){
 place(p)
 const f=growUpPose(t)
 for(let i=0;i<19;i++){
   const y=86+i*12.4;p.line('#aea17b',1.25,`M346 ${y}h${i%3?9:14}`)
 }
 for(const [y,no] of f.marks){
   p.line(ink,2.3,`M347 ${y}h44`)
   p.c.font='600 14px system-ui';p.c.textAlign='right';p.c.fillStyle=ink;p.c.fillText(no,389,y-4)
 }
 const last=f.marks.at(-1)?.[0]??208
 p.line('#999680',1.2,`M313 ${last}h23`)
 body(p,f.sole,f.x,f.size,green,1)
}
function corners(p,t){
 place(p,'street')
 const f=bumpIntoPose(t)
 body(p,f.b[1],f.b[0],146,clay,-1,skin2,f.shifting?f.paceB:null,f.open*.7)
 body(p,f.a[1],f.a[0],152,green,1,skin,f.shifting?f.paceA:null,f.open)
 if(f.recognized>.05){
   p.fade(f.recognized,()=>{
    p.box('#f3e7ca',243,109,81,30,8)
    p.fill('#f3e7ca','M268 135l7 11 9-11Z')
    p.c.textAlign='center';p.c.font='700 15px system-ui';p.c.fillStyle=ink;p.c.fillText('Hey!',283,129)
   })
 }
}
function city(p,d){
 const right=d>0
 const x=right?395:14
 p.box(right?'#b6c3b4':'#c1bdab',x,76,198,128,8)
 if(right){
   p.fill('#8f9e87',`M${x+3} 188q46-91 101-26 48-71 91 29v12H${x+3}Z`)
   p.line('#718779',2,`M${x+68} 192v-37m-10 32 10-38 12 38`)
 }else{
   p.box('#929e95',x+20,98,34,105);p.box('#a4a495',x+71,115,44,89);p.box('#9ba8a2',x+129,105,42,98)
   for(const y of [122,142,162]){
     p.line('#cdd0b4',4,`M${x+26} ${y}h15m38 0h23m38 0h22`)
   }
 }
 p.c.textAlign='center';p.c.font='700 19px system-ui';p.c.fillStyle=ink;p.c.fillText(right?'HILLVIEW':'BAYSIDE',x+99,63)
}
function phone(p,x,y,tone,d){
 p.group(x,y,d,()=>{
   p.box('#475856',-13,-24,27,48,5)
   p.box(tone,-9,-20,19,37,2)
   p.line('#a59b80',1.4,'M-3 20h7')
 })
}
function chatPair(p,t,kind){
 place(p)
 p.box(paper,0,0,W,H)
 city(p,-1);city(p,1)
 const f=contactsPose(kind,t)
 p.oval('#a49b803d',112,339,89,11);p.oval('#a49b803d',501,339,89,11)
 p.box('#b8a686',32,284,154,55,7);p.box('#b8a686',421,284,154,55,7)
 body(p,321,113,156,green,1,skin,null,f.writing==='L'?.18:.04)
 body(p,321,504,155,blue,-1,skin2,null,f.writing==='R'?.18:.04)
 phone(p,137,249,f.writing==='L'?'#e0d1a2':'#a1af99',-.16)
 phone(p,480,249,f.writing==='R'?'#e0d1a2':'#a1af99',.16)
 p.box('#647661',218,27,173,313,17)
 p.box('#f0e3c9',224,34,161,300,13)
 p.box('#a9af92',224,37,161,41,8)
 p.c.textAlign='center';p.c.font='700 17px system-ui';p.c.fillStyle=ink;p.c.fillText(f.tag,305,65)
 const show=f.shown
 for(const [i,[at,d,m]] of show.entries()){
   const y=94+i*26,r=d==='R',x=r?302:239,w=66
   p.fade(.3+.7*q(t,at,at+.13),()=>{
     p.box(r?'#b9c7ba':'#b09076',x,y,w,21,7)
     p.line(r?'#7b9386':'#866950',1.65,`M${x+11} ${y+8}h${m%2?29:36}m-${m%2?29:36} 5h23`)
   })
 }
 if(f.quiet){
   p.c.font='600 13px system-ui';p.c.fillStyle='#696456';p.c.fillText('No new messages',305,288)
   p.line('#b3aa8f',1.2,'M244 272h121')
 }
}
function scene(id,duration,poster,draw){
 return {id,duration,poster,draw:(p,t)=>{
  draw(p,t)
  p.fade((1-q(t,0,.18)+q(t,duration-.34,duration-.07))*.92,()=>p.box(paper,0,0,W,H))
 }}
}
export const relationships21Motion=Object.freeze({
 'grow up':scene('age-with-doorframe-marks',4.83,4.25,height),
 'bump into someone':scene('accidental-corner-meeting',4.65,2.93,corners),
 'keep in touch':scene('messages-both-directions-over-months',5.72,5.16,(p,t)=>chatPair(p,t,'keep in touch')),
 'drift apart':scene('message-thread-fades-over-months',5.72,4.83,(p,t)=>chatPair(p,t,'drift apart')),
})
