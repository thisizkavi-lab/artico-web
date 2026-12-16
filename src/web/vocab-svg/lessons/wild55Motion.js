import {W,H,PI,cos,sin,clip01,ease,mix} from '../routine04/ink.js'
const ink='#e8e4bd',grass='#98a98d',olive='#728a7b',sky='#c8d2b4',root='#506b60',rust='#a5795e',brown='#806951',sand='#c4a483'
const ground=321
const phase=(v,a,b)=>ease((v-a)/(b-a))
const paths=[
 {from:105,hip:-72,far:true,forward:false,start:.63,next:3.06},
 {from:129,hip:-53,far:false,forward:false,start:1.3,next:3.74},
 {from:230,hip:51,far:true,forward:true,start:.99,next:3.37},
 {from:257,hip:75,far:false,forward:true,start:1.65,next:4.08},
]
export function prowl55Pose(t){
 const a=phase(t,.66,2.13),b=phase(t,3.07,4.62)
 const x=196+57*a+57*b,y=249-3*sin(PI*a)-4*sin(PI*b)
 const pause=t>=2.23&&t<3.05
 const foot=paths.map(l=>{
  const d=.56,u=clip01((t-l.start)/d),v=clip01((t-l.next)/d)
  const h=21*sin(PI*u)+20*sin(PI*v)
  return {...l,a:[x+l.hip,y+(l.forward?3:-4)],p:[l.from+57*ease(u)+57*ease(v),ground-h],planted:h<.02}
 })
 return {x,y,pause,foot,looking:phase(t,2.15,2.6)*(1-phase(t,2.72,3.13))}
}
export const branch55Grip=Object.freeze([304,92])
export function swing55Pose(t){
 const [gx,gy]=branch55Grip
 const angle=-.66*cos((t-.04)*PI*1.19)*Math.exp(-.034*t)
 const at=(length,shift=0)=>[gx+length*sin(angle+shift),gy+length*cos(angle+shift)]
 const shoulder=at(111),hips=at(174),head=at(115,-.24)
 return {gx,gy,angle,shoulder,hips,head,hand:[gx,gy],brace:at(115,.16),leftLeg:at(208,.12),rightLeg:at(202,-.17),look:sin(t*3.2)*.1}
}
function paintLabel(p,txt){
 p.box('#d9d0a8',0,346,W,38)
 const c=p.c;c.font='650 25px system-ui,sans-serif';c.fillStyle='#43554a';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,304,365)
}
function place(p,forest=false){
 p.box(p.grad(0,0,W,H,forest?'#dce2c7':'#b6c6ae', '#bdc9ae'),0,0,W,H)
 p.oval(forest?'#eee1b1':'#e3ddb3',110,73,33)
 p.fill('#a6b8a0','M0 242q92-75 230-21 79-48 173-19 102-19 205 39v88H0Z')
 p.fill('#93a98f','M0 259q106-46 215-9 151-53 245-2 80-15 148 2v79H0Z')
 p.box('#9eae8d',0,306,W,78)
 p.line('#7d967d',2.2,'M0 321h608')
 for(const x of [31,62,107,129,221,331,375,478,513,570])p.line('#738c6e',1.9,`M${x} 325q0-11-5-18m5 18 8-9`)
}
function bend(a,b,A,B,d){
 const x=b[0]-a[0],y=b[1]-a[1],n=Math.max(.01,Math.hypot(x,y)),nx=x/n,ny=y/n
 const k=Math.max(-A,Math.min(A,(n*n+A*A-B*B)/(2*n))),h=Math.sqrt(Math.max(0,A*A-k*k))
 return [a[0]+nx*k-d*ny*h,a[1]+ny*k+d*nx*h]
}
function catsLeg(p,f){
 const k=bend(f.a,f.p,50,45,f.forward?-1:1),color=f.far?'#796957':rust
 p.line(color,f.far?13:17,`M${f.a[0]} ${f.a[1]}L${k[0]} ${k[1]}`)
 p.line(color,f.far?9:11,`M${k[0]} ${k[1]}L${f.p[0]} ${f.p[1]-5}`)
 p.box(color,f.p[0]-8,f.p[1]-7,22,7,4)
}
function cat(p,s){
 p.group(s.x,s.y,0,()=>{
  p.line(rust,13,'M-72-3q-27-4-52 12t-59 20')
  p.fill(rust,'M-94 0q-2-28 25-37 25-10 66-7 55-10 79 2 33 22 13 39-28 17-82 9l-34 3q-56 10-67-9Z')
  p.oval('#c09674',-14,-10,61,18,-.04)
  p.fill(rust,'M66-36q25-9 43-4 24 6 30 22l20 10-7 13-27 4-33-9Z')
  p.oval(rust,106,-43,8,10);p.oval('#9a715e',128,-32,9,9)
  p.line('#686256',2.1,`M144-18h4m-10 15 12-4m-5 0 19-6m-20 7 22 2`)
  p.oval('#dfc980',137,-22-s.looking*2,4.5,2.4)
  for(const [x,y] of [[-64,-26],[-47,-34],[-38,-15],[-22,-24],[-2,-31],[9,-13],[27,-26],[44,-10],[60,-24],[76,-13],[95,-22],[108,-13]])p.oval('#876c5b',x,y,3.5,2.6)
 })
}
function prowl(p,t){
 const s=prowl55Pose(t);place(p)
 p.oval('#6b866952',s.x+17,321,117,7)
 for(const f of s.foot.filter(f=>f.far))catsLeg(p,f)
 cat(p,s)
 for(const f of s.foot.filter(f=>!f.far))catsLeg(p,f)
 if(s.pause){p.line('#d9d5aa',2.1,`M${s.x+173} ${s.y-14}l16-4m-17 10 17 1`)}
 paintLabel(p,s.pause?'Pauses before the next step':'Quiet, low, deliberate steps')
}
function arm(p,a,b,strong=true){
 const k=bend(a,b,66,62,1)
 p.line(strong?brown:sand,strong?23:17,`M${a[0]} ${a[1]}L${k[0]} ${k[1]}L${b[0]} ${b[1]}`)
}
function monkey(p,s){
 const {gx,gy,angle,head,hips,shoulder,hand,brace,leftLeg,rightLeg}=s
 arm(p,brace,[gx+11,gy+4],false)
 p.group(hips[0],hips[1],-angle*.95,()=>{
  p.line(brown,10,'M-7 13q-27 40-51 22-11-12 2-25 12-8 21 3')
  p.oval(brown,0,-14,30,50)
  p.oval(sand,3,-10,18,30)
 })
 const kneeA=bend(hips,leftLeg,38,34,1),kneeB=bend(hips,rightLeg,42,28,-1)
 for(const [k,v] of [[kneeA,leftLeg],[kneeB,rightLeg]]){
  p.line(brown,16,`M${hips[0]} ${hips[1]}L${k[0]} ${k[1]}L${v[0]} ${v[1]}`)
  p.oval(sand,v[0]+3,v[1],9,5)
 }
 p.group(head[0],head[1],-angle*.56,()=>{
  p.oval(brown,0,-8,29,31);p.oval(sand,0,-3,21,23)
  p.oval(brown,-26,-5,8,11);p.oval(brown,24,-6,8,11)
  p.oval(root,-6,-7,2.7);p.oval(root,8,-6,2.7)
  p.line(root,1.7,'M-5 7q7 4 14 0')
 })
 arm(p,shoulder,hand,true)
 p.oval(sand,gx+11,gy+4,10,7)
 p.oval(sand,gx,gy,11,7)
 p.line(root,1.2,`M${gx-5} ${gy-1}v5m5-8v6m5-6v6`)
}
function treeBranch(p){
 p.line('#79694f',30,'M43 91Q163 105 302 93 463 81 608 62')
 p.line('#a3936a',3.6,'M72 87q136 10 253-1 112-6 234-21')
 p.fill(olive,'M52 86Q15 72 17 49q26-10 46 14m111 27q-36-22-28-44 30 0 38 38m282-9q18-34 49-28-6 24-41 34')
 p.fill('#9eb28a','M83 87q-27-23-18-43 27 7 31 33m31 18q16-27 41-25-2 17-24 29m345-24q25-35 66-34-18 26-53 31')
}
function swing(p,t){
 const s=swing55Pose(t);place(p,true)
 p.oval('#758d6e64',s.hips[0],321,68-28*Math.abs(s.angle),6)
 treeBranch(p)
 monkey(p,s)
 paintLabel(p,'Back and forth beneath one fixed grip')
}
export const wild55Motion=Object.freeze({
 prowl:{id:'wild55-prowl',duration:5.3,poster:2.66,draw:prowl},
 swing:{id:'wild55-swing',duration:5.3,poster:2.57,draw:swing},
})
