import {W,H,PI,sin,cos,ease,clip01,mix} from '../routine04/ink.js'
const ink='#e2e1bd',green='#a1a48d',sky='#52666a',belt='#817562',wood='#6c7b70'
const active=(t,a,b)=>t>=a&&t<b
export function thunder51Pose(t){
 const bolt=active(t,.7,1.0), onset=2.12, end=3.71, rumble=active(t,onset,end)
 const age=Math.max(t-onset,0)
 const vibration=rumble?sin(age*26)*Math.sin(PI*clip01(age/(end-onset)))*2.85:0
 const wave=rumble?78+92*age:0
 const notice=rumble?ease(age/.27)*(1-ease((age-.98)/.6)):0
 return {bolt,rumble,vibration,wave,notice,onset,end,
  stage:t<.7?'A storm in the distance':bolt?'A flash of light first':t<onset?'A short quiet gap':rumble?'The sound comes later':'The rumble fades'}
}
function text(p,t){
 const c=p.c;c.font='650 27px system-ui,sans-serif';c.fillStyle='#45564a';c.textAlign='center';c.textBaseline='middle';c.fillText(t,304,366)
}
const lamp='#d4be8b'
function cloud(p,x,y){
 p.group(x,y,0,()=>{
  p.fill('#485d5d','M-55 8q-3-19 23-22 0-20 23-20 20-5 28 10 22-2 25 12 18 3 16 20Z')
  p.line('#8a9d8f',1.25,'M-20-22q4-8 17-7 11-2 17 4')
 })
}
function watcher(p,notice){
 const x=502,y=197,s=notice
 p.group(x,y,-.105*s,()=>{
  p.fill('#a18e71','M-42 103q2-41 22-60 10-14 33-12 22 5 29 29l9 43Z')
  p.box('#b58a73',-9,12,22,29,6)
  p.oval('#c39275',0,-8,26,33)
  p.fill('#695245','M-22-6q-19-26 0-36 31-15 46 12-12 12-34 0-1 16-12 24Z')
  p.oval('#a1725b',-17,-8,7,11)
  p.line('#765849',2.4,'M-20-9h5m-5 2 3 3M15-5h4m-12 11 7-1')
  const xx=mix(29,-19,s), yy=mix(81,9,s)
  p.line('#a18e71',15,`M22 52Q${17-20*s} ${70-23*s} ${xx} ${yy+11}`)
  p.line('#c39275',11,`M${xx} ${yy+13}v-13`)
  p.oval('#c39275',xx,yy,7,9)
 })
}
function painter(p,t){
 const f=thunder51Pose(t)
 p.box(p.grad(0,0,W,H,'#d9d5b9','#b6b59b'),0,0,W,H)
 p.box('#959f89',81,42,324,257,13)
 p.box('#677e74',96,55,297,230,8)
 p.mask('M103 63h283v213H103Z',()=>{
  p.box(sky,105,63,281,215,4)
  p.fill('#678077','M105 194q75-43 138-17 54-37 143 7v94H105Z')
  p.fill('#74877a','M106 215q94-27 174-16 47-20 106 14v63H106Z')
  p.box('#6a7f74',105,243,281,35)
  p.line('#8d9c86',2.6,'M110 256q97 0 153 5 40 4 120-4')
  cloud(p,183,121);cloud(p,293,110);cloud(p,372,133)
  if(f.bolt){
   p.fill('#e5dca3','M272 114l-37 36h23l-12 32 39-43h-25l24-25Z')
  }
  if(f.rumble)p.fade(.66,()=>{
   for(let i=0;i<3;i++){
    const r=f.wave-28*i
    if(r<20)continue
    const x=254,y=145,xx=x+r*cos(.68),dy=r*sin(.68)
    p.line('#d2d2a2',2.3,`M${xx} ${y-dy}A${r} ${r} 0 0 1 ${xx} ${y+dy}`)
   }
  })
 })
 p.group(239+f.vibration,168,0,()=>{
  p.line('#829485',9,'M-139-109h280v219h-280Z')
  p.line(wood,7,'M-139 2h280m-140-110v215')
  p.line('#aab59d',2.1,'M-133-104h269m-269 208h269')
 })
 if(f.rumble){
  const len=6+Math.abs(f.vibration)*2
  p.line('#ebe2b8',2.5,`M86 139l-${len} -6m0 18h${len}m318-12l${len} -6m0 18h-${len}`)
 }
 p.box('#8b9280',74,278,339,18,5)
 p.box('#9f9d81',27,301,548,9,3)
 p.box(belt,0,313,608,71)
 p.box(lamp,29,232,25,56,6)
 watcher(p,f.notice)
 p.box('#dad2b1',0,346,W,38)
 text(p,f.stage)
}
export const thunder51Scene=Object.freeze({id:'weather51-thunder',duration:5.21,poster:2.94,draw:painter})
