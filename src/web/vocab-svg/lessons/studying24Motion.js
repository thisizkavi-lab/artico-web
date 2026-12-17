import {W,H,PI,ease,mix,cos,sin} from '../routine04/ink.js'

const paper='#e9dec8',ink='#49584f',skin='#c99573',blue='#718c87',clay='#ad856c',strap='#9a8a72'
const q=(t,a,b)=>ease((t-a)/(b-a))
const cutoff=2.08
const stampTime=(t)=>{
 const minute=Math.floor((t-cutoff)*2.3)
 const h=minute<0?11:12
 const m=String((60+minute)%60).padStart(2,'0')
 return `${h}:${m}`
}
export function submissionPose(kind,t){
 const on=kind==='meet a deadline', deadline=kind==='deadline'
 const arrival=on?1.67:2.65
 const start=arrival-.77
 const approach=deadline?0:q(t,start,arrival)
 const letGo=deadline?0:q(t,arrival,arrival+.26)
 const withdraw=deadline?0:q(t,arrival+.18,arrival+.67)
 const startPoint=[261,277],trayPoint=[324,266]
 const position=[mix(startPoint[0],trayPoint[0],approach),mix(startPoint[1],trayPoint[1],approach)-sin(PI*approach)*19]
 const hand=[mix(position[0]-22,248,withdraw),mix(position[1]-13,298,withdraw)]
 return {kind,t,cutoff,clock:deadline?'12:00':stampTime(t),durationUntilCutoff:cutoff-t,
   position,hand,approach,letGo,submitted:!deadline&&t>=arrival,
   status:deadline||t<arrival?'':arrival<cutoff?'on-time':'late',
   stamped:deadline||t<arrival?'':stampTime(arrival),minute:deadline?0:(t-cutoff)*2.3}
}
function label(p,text,x,y,size=20,color=ink,bold=true){
 p.c.textAlign='center';p.c.font=`${bold?'700 ':'500 '}${size}px system-ui`;p.c.fillStyle=color;p.c.fillText(text,x,y)
}
function clock(p,f){
 const {oval,line,box,grad}=p
 oval('#847960',429,111,76)
 oval('#c6ac86',429,111,71)
 oval('#f3e7c9',429,111,65)
 for(const i of [0,1,2,3,4,5,6,7,8,9,10,11]){
  const a=i*PI/6
  line(i===0?'#a97764':'#9a9075',i===0?3.8:1.7,`M${429+sin(a)*57} ${111-cos(a)*57}L${429+sin(a)*62} ${111-cos(a)*62}`)
 }
 const a=f.minute*PI/30,d=f.minute*PI/360
 line(ink,3.8,`M429 111l${sin(d)*38} ${-cos(d)*38}`)
 line('#6b8b7b',2.9,`M429 111l${sin(a)*50} ${-cos(a)*50}`)
 oval('#6b7361',429,111,4.8)
 label(p,'12',429,68,16)
 box('#b4a380',375,191,110,39,7)
 box('#f0e1c3',380,196,100,29,5);label(p,f.clock,430,220,24)
}
function backdrop(p){
 const {fill,box,line,grad,oval}=p
 box(grad(0,0,W,H,paper,'#e8d4b6'),0,0,W,H)
 box('#a4af99',44,66,109,90,6)
 line('#dad8bb',3,'M100 68v84m-53-43h103')
 box('#b9a07b',204,65,126,54,5);box('#e9d9b7',210,70,114,43,5)
 label(p,'DUE 12:00',267,99,20)
 box('#b39d7b',0,316,W,68);line('#a48b6a',2,'M0 316h608m-608 47h608')
 oval('#88765b30',309,348,209,14)
 box('#ae9875',181,278,354,24,7);box('#cab08a',177,274,362,12,5)
 line('#8d795f',6,'M202 300l-8 55m326-55 9 56')
}
function documentInHand(p,x,y,turn,done){
 const {group,box,line,fill}=p
 group(x,y,turn,()=>{
  box('#7c79685c',-37,-22,76,48,5)
  box('#efe3c4',-39,-25,76,48,4)
  line('#9ca48b',2,`M-26-11h50m-50 8h44m-44 8h49m-49 8h32`)
  if(done)fill('#bca485','M17 5h10v11H17Z')
 })
}
function reach(p,hand){
 const {oval,line}=p
 const a=[194,222],dx=hand[0]-a[0],dy=hand[1]-a[1],d=Math.hypot(dx,dy)
 const upper=61,lower=58,u=dx/d,v=dy/d
 const along=(upper*upper-lower*lower+d*d)/(2*d)
 const bend=Math.sqrt(Math.max(0,upper*upper-along*along))
 const e=[a[0]+u*along-v*bend,a[1]+v*along+u*bend]
 const cuff=[mix(e[0],hand[0],.73),mix(e[1],hand[1],.73)]
 line('#657769',25,`M${a}L${e}L${cuff}`);line(blue,20,`M${a}L${e}L${cuff}`)
 line('#9c7257',17,`M${cuff}L${hand}`)
 line(skin,14,`M${cuff}L${hand}`);oval(skin,...hand,10,6.4,.15)
}
function learner(p,f){
 const {fill,line,oval,box,group}=p
 group(23,0,0,()=>{
 box('#93856d',84,215,59,72,7)
 line('#6f7160',4,'M93 282l-3 59m46-57 4 57m-56-58h62')
 fill('#65736f','M130 278h44l47 35-6 12-26-12-16-8-11 21h-17Z')
 fill('#4f6059','M148 316h14l-3 13-23 7q-7-4 1-9Zm63 0 6 4 14 0 5 5-7 5-25-1Z')
 fill(blue,'M126 283q6-43 4-58 6-24 29-24 14 1 25 17 2 42-14 65Z')
 box(skin,151,188,18,22,5)
 group(161,158,.09,()=>{
   oval(skin,1,5,26,39)
   fill('#594b49','M-21 6q-16-20 2-39 19-13 37 7 8 6 9 19-15 3-25-10-3 11-16 18Z')
   line(ink,1.7,'M16 4h5m-1 12q2 3 6 1')
 })
 })
 reach(p,f.hand)
}
function thesisScene(p,t,kind){
 const f=submissionPose(kind,t)
 backdrop(p);clock(p,f)
 const {fill,box,line}=p
 box('#8d8871',280,249,91,32,6)
 box('#a9ac92',284,253,83,22,5)
 documentInHand(p,...f.position,(1-f.approach)*-.12-.10*sin(PI*f.approach),f.submitted)
 if(kind!=='deadline')learner(p,f)
 fill('#7d876d','M279 274h94v7H279Z')
 line('#b8b9a0',1.2,'M284 274h83')
 if(f.submitted){
  const border=f.status==='late'?'#9b7565':'#6d8b79'
  box(border,359,282,96,40,7);box('#e6ddbf',364,286,86,31,5)
  label(p,f.stamped,407,310,25,ink)
 }
}
function make(kind,id,poster){
 return {id,poster,duration:4.44,draw:(p,t)=>{
   thesisScene(p,t,kind)
   if(kind!=='deadline')p.fade((1-q(t,0,.16)+q(t,4.08,4.36))*.91,()=>p.box(paper,0,0,W,H))
 }}
}
export const studying24Motion=Object.freeze({
 deadline:make('deadline','posted-noon-cutoff',1.44),
 'meet a deadline':make('meet a deadline','work-lands-before-noon',1.90),
 'miss a deadline':make('miss a deadline','work-lands-after-noon',2.82),
})
