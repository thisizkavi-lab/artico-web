import {W,H,ease,mix} from '../routine04/ink.js'

export const transfer38Example=Object.freeze({from:120,to:60,amount:40})
const t0=.89,t1=2.21
const ink='#415956',pale='#e8eadb',sand='#bca683',paper='#f6f0dd',sage='#a5b9a4',sageLine='#728d81',rock='#b6c6b4',terracotta='#ac745d'
const currency=n=>`$${n}`
export function transfer38Pose(t){
 const {from,to,amount}=transfer38Example
 const s=ease((t-t0)/(t1-t0)),arrived=t>=t1
 return {
  phase:t<t0?'before':arrived?'complete':'moving',
  x:mix(231,377,s),y:235-50*Math.sin(Math.PI*s),
  fromBefore:from,toBefore:to,amount,
  from:from-(arrived?amount:0),
  to:to+(arrived?amount:0),
  arrived,
 }
}
function write(p,s,x,y,size=24,color=ink,weight=650){
 const c=p.c;c.fillStyle=color;c.font=`${weight} ${size}px system-ui,sans-serif`
 c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)
}
function account(p,x,k,before,after,arrived){
 p.box('#b9c5ad',x+3,56,238,211,16)
 p.box(paper,x,51,238,208,16)
 p.box(k==='A'?sage:rock,x+12,63,214,52,9)
 write(p,k,x+119,91,36)
 if(!arrived){
  write(p,currency(before),x+119,168,61)
 }else{
  write(p,currency(before),x+119,141,30,'#596f65')
  write(p,currency(after),x+119,201,56)
  p.line(sageLine,2.5,`M${x+92} 158h54`)
 }
}
function draw(p,t){
 const f=transfer38Pose(t)
 p.box(p.grad(0,0,W,H,'#eeecdb',pale),0,0,W,H)
 p.box('#d9ddc6',0,283,W,101)
 p.line('#b4c1a9',2,'M0 283h608')
 account(p,23,'A',f.fromBefore,f.from,f.arrived)
 account(p,347,'B',f.toBefore,f.to,f.arrived)
 // The movement is a digital transaction cue, not a physical bill.
 p.line(sageLine,5,'M265 238H343m-14-13 14 13-14 13')
 if(f.phase==='moving'){
  p.box(terracotta,f.x-43,f.y-21,86,43,10)
  write(p,currency(f.amount),f.x,f.y+1,28,'#fff3da',780)
 }
 if(f.arrived){
  write(p,`−${currency(f.amount)}`,135,316,34,terracotta,760)
  write(p,`+${currency(f.amount)}`,473,316,34,ink,760)
  write(p,'Posted',304,358,28,ink,730)
 }else{
  write(p,f.phase==='moving'?'Sending':'Before',304,323,27,ink,730)
  if(f.phase==='before')write(p,currency(f.amount),304,359,28,terracotta,740)
 }
}
export const finance38Transfer={id:'finance38-transfer',duration:4.69,poster:3.36,draw}
