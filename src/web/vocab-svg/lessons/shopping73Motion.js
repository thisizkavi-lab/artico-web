import {W,H,ease,mix,pulse} from '../routine04/ink.js'
import {joint59} from './actions59Geometry.js'
const ink='#405952',moss='#7e9e8a',forest='#537a69',cream='#eee9d8',blue='#76969e',
  blush='#ba8270',wood='#b7a088',wall='#dce4d1',skin='#ba9073',light='#c9a18e'
const u=(t,a,b)=>ease((t-a)/(b-a))
const path=(p,c,w,...pts)=>p.line(c,w,pts.map(([x,y],i)=>(i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)).join(' '))
function word(p,t,x=304,y=360,size=21,fill=ink,weight=650){
 const c=p.c;c.fillStyle=fill;c.font=weight+' '+size+'px system-ui,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillText(t,x,y)
}
function note(p,t){p.box(cream,0,335,W,49);word(p,t)}
function room(p,mirror=false){
 p.box(wall,0,0,W,H);p.box('#c7cdb6',0,273,W,62)
 p.box('#9f9c8b',0,272,W,2)
 if(mirror){
  p.box(forest,335,33,183,271,13);p.box('#b3c9c9',342,39,169,258,9)
  p.line('#e1e9df',2,'M357 99l125-48m-125 68 125-49');p.box('#c1d2ce',343,272,167,23,3)
  p.box(moss,55,41,62,234,11);p.line(forest,2.2,'M68 51v214m15-212v211m16-213v211')
 }else{
  p.box('#c5ceba',250,46,108,72,7);p.box(cream,255,51,98,62,5)
  for(let i=0;i<3;i++)p.box(i%2?blue:moss,265+i*27,64,21,12,2)
  p.box(wood,237,213,134,114,7);p.box('#ae957f',245,232,118,87,4)
 }
}
function arm(p,a,b,c,bend=1,joint=true,width=14){
 const e=joint?joint59(a,b,50,50,bend):[(a[0]+b[0])/2,(a[1]+b[1])/2+13*bend];
 path(p,c,width,a,e,b)
}
function face(p,x,y,inward,s){
 p.group(x,y,0,()=>{
  p.oval(s,0,0,24,27)
  p.fill(ink,'M-23-2q-8-25 10-32 25-10 39 15l-6 8-10-13q-14 14-33 15Z')
  p.oval(s,22,-3,4,6);p.line(ink,2,'M6-3h6m-5 17 5-3')
 },inward,1)
}
function actor(p,x,inward,acting,helper,behind=false){
 const top=behind?138:146,s=behind?light:skin,c=behind?forest:blue
 p.group(x,top,0,()=>{
  if(!behind){p.line(ink,16,'M-21 91l-5 76m46-77 7 77');p.line(ink,10,'M-32 167h22m33 0h23')}
  p.fill(c,'M-39 88l2-74Q-32-5 0-7 32-5 37 14l2 74Z')
  p.box(s,-7,-13,14,13,2)
  face(p,0,-34,inward,s)
 })
 if(acting){const shoulder=[x+inward*32,top+12];arm(p,shoulder,acting,s,inward===1?1:-1);p.oval(s,...acting,9,6)}
 if(helper){const shoulder=[x-inward*28,top+9];arm(p,shoulder,helper,s,inward===1?-1:1);p.oval(s,...helper,8,6)}
}
function tag(p,x,y,t){
 p.box(cream,x-27,y-12,54,23,5);word(p,t,x,y,14)
}
function coat(p,x,y,size=1,color=blush){
 p.group(x,y,0,()=>{
  p.fill(color,'M-38-18l15-23 13-6 10 9 10-9 13 6 15 23-14 16-6-8v37h-36V-10l-6 8Z')
  p.line(ink,2,'M0-36v61m-17-7h11m12 0h11')
 },size)
}
function handoff(t,item,moveEnd,from=175,to=436){
 const transit=u(t,item,moveEnd),x=mix(from,to,transit)
 return {x,y:187-22*Math.sin(Math.PI*transit),transit}
}
export function transaction73(type,t){
 const returned=handoff(t,.73,2.0,203,402), putAway=u(t,1.99,2.34)
 const item={...returned,x:returned.x+33*putAway,y:returned.y+23*putAway},replacement=handoff(t,2.40,3.71,403,200)
 const repayment=handoff(t,2.60,4.20,404,202)
 const firstActive=t<2.22,two=type==='exchange',money=type==='refund'
 return {item,replacement,repayment,firstActive,two,money,lastItemAtShop:type!=='exchange'&&t>=2}
}
function register(p){
 p.box('#e5d9bb',293,195,44,18,3);p.box(blue,302,177,25,17,3);p.box(cream,307,182,15,5,1)
}
function transaction(p,t,kind){
 const d=transaction73(kind,t),{item,replacement,repayment}=d
 room(p);register(p)
 let customer=null,clerk=null
 if(d.firstActive){
  if(item.transit<.67)customer=[Math.min(item.x,300)-12,item.y-43]
  if(item.transit>.34)clerk=[Math.max(item.x,312)+12,item.y-38]
 }else if(d.two||d.money){
  const r=d.two?replacement:repayment
  if(r.transit<.69)clerk=[Math.max(r.x,312)+11,r.y-(d.two?39:14)]
  if(r.transit>.33)customer=[Math.min(r.x,301)-10,r.y-(d.two?40:14)]
 }
 actor(p,155,1,customer||[181,225],null);actor(p,451,-1,clerk||[427,224],null,true)
 p.box(wood,403,223,100,103,5);p.box(cream,403,223,100,5,2)
 coat(p,item.x,item.y,d.two?.61:.68,blush)
 if(d.two){
  if(t>=2.38){
   coat(p,replacement.x,replacement.y,.76,blush)
   tag(p,replacement.x,replacement.y+43,'L')
  }
  tag(p,item.x+(item.x>380?36:0),item.y+(item.x>380?-4:35),'M')
 }else if(d.money&&t>=2.56){
  const x=repayment.x,y=repayment.y
  p.box(cream,x-22,y-11,44,22,4);p.box(moss,x-19,y-8,38,16,2);p.oval(cream,x,y,8,6)
  word(p,'$',x,y,11,forest)
 }
 note(p,kind==='exchange'?(t<2.2?'Shopper gives back size M':'Shopper receives size L'):
  kind==='return'?(t<2.05?'The shopper brings the item back':'The item stays with the shop'):
  t<2.35?'The shop takes the jacket back':'Money goes from shop to shopper')
}
export function fit73(t){
 const rise=u(t,.7,1.84),wear=u(t,1.68,2.68),check=pulse(t,2.75,3.36,5.4)
 const x=mix(259,206,rise),y=mix(219,171,rise)
 return {x,y,wear,check,lo:[mix(251,168,wear),mix(202,188,wear)],hi:[mix(260,248,wear),mix(180,201-18*check,wear)]}
}
function putOn(p,t){
 const s=fit73(t)
 room(p,true)
 // The figure in the mirror mirrors the simultaneous worn state and moving hand.
 const mirX=425
 p.fade(.62,()=>{
  p.group(mirX,191,0,()=>{
   p.line(ink,11,'M-17 38-22 102m39-64 6 64')
   p.box(blue,-27,-43,53,90,13)
   face(p,0,-83,-1,light)
   if(s.wear>.05)p.fade(s.wear,()=>coat(p,0,-5,.76))
   path(p,light,10,[-24,-26],[-39,-4],[-35,17-17*s.check])
   path(p,light,10,[25,-22],[36,-4],[29,18])
  })
 })
 actor(p,206,1,s.hi,s.lo)
 if(s.wear<.995)p.fade(1-s.wear,()=>coat(p,s.x,s.y,.86))
 if(s.wear>.025)p.fade(s.wear,()=>{
  coat(p,206,177,1.02)
  path(p,blush,15,[170,159],[155,179],[s.lo[0],s.lo[1]])
  path(p,blush,15,[241,160],[259,181],[s.hi[0],s.hi[1]])
  p.oval(skin,...s.lo,8,6);p.oval(skin,...s.hi,8,6)
 })
 note(p,t<1.8?'The shopper puts the jacket on':t<2.85?'The arms go into the sleeves':'Checks the fit in the mirror')
}
export const shopping73Motion=Object.freeze({
 exchange:{id:'shopping73-exchange',duration:5.1,poster:3.08,draw:(p,t)=>transaction(p,t,'exchange')},
 'try on':{id:'shopping73-fit',duration:5.4,poster:3.64,draw:putOn},
 return:{id:'shopping73-return',duration:4.7,poster:1.10,draw:(p,t)=>transaction(p,t,'return')},
 refund:{id:'shopping73-refund',duration:5.44,poster:3.36,draw:(p,t)=>transaction(p,t,'refund')},
})
