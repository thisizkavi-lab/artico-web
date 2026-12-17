import {W,H,ease,PI,TAU,sin,cos} from '../routine04/ink.js'
import {origin,routeStops} from '../../vocabularyNeighborhoodRoute.js'

const ink='#495b54',map='#dfe5cf',street='#a9b29a',asphalt='#cbd0b8',paper='#f4ecd4',green='#97ae8e',brick='#c49d7a',route='#667f78',rust='#ad735b'
const goPast={points:[origin,[306,251],[306,160],[306,65]],term:'go past'}
const transform=([x,y])=>[x,22+y]
export const directions46Routes=Object.freeze({
 'go past':goPast,
 'take the first left':routeStops.firstLeft,
 'take the second right':routeStops.secondRight,
})
const mainTime=3.25,started=.58
function length(a,b){
 return Math.hypot(a[0]-b[0],a[1]-b[1])
}
function counts(points,i){
 return [251,160,65].filter(y=>points.slice(0,i+1).some(p=>p[0]===306&&p[1]===y)).length
}
export function directions46Pose(term,t){
 const d=directions46Routes[term],pts=d.points;
 const ds=pts.slice(1).map((b,i)=>length(pts[i],b)),total=ds.reduce((a,b)=>a+b,0)
 const q=ease((t-started)/(mainTime-started)),where=q*total
 let distance=where,part=0
 for(;part<ds.length-1&&distance>=ds[part];part++)distance-=ds[part]
 const a=pts[part],b=pts[part+1],u=distance/ds[part],x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u
 const heading=Math.atan2(b[1]-a[1],b[0]-a[0])
 const moving=t>started&&t<mainTime
 const markerHeading=t<started?-PI/2:heading
 return {x,y,heading:markerHeading,part,distance:where,moving,total,
  stopped:t>=mainTime,crossed:counts(pts,part),
  origin:pts[0],end:pts.at(-1),
  path:[...pts.slice(0,part+1),[x,y]],
  goal:term==='go past'?'< Continue beyond the kiosk':term==='take the first left'?'First crossing → left':'Pass the first, then turn right',
 }
}
function Text(p,s,x,y,size=24,col=ink,weight=670){
 const c=p.c;c.font=`${weight} ${size}px system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)
}
function landmark(p,x,y,s=1,kind='library'){
 p.group(x,y,0,()=>{
  p.box(brick,-27,-12,54,34,5)
  p.fill(kind==='kiosk'?rust:route,'M-32-12 0-32 32-12Z')
  p.box(paper,-5,6,12,16,2)
  p.box(paper,-18,-3,9,9,2);p.box(paper,11,-3,9,9,2)
 },s)
}
function drawing(p,t,term){
 const f=directions46Pose(term,t)
 p.box(map,0,0,W,H)
 p.line(street,36,'M26 87H576m-550 95H576m-550 91H576M125 87V295M306 61V331M466 83V300')
 p.line(asphalt,29,'M26 87H576m-550 95H576m-550 91H576M125 87V295M306 61V331M466 83V300')
 p.box('#b5c5a5',36,194,192,60,8)
 p.line('#dbe0bd',4,'M48 239q75-35 158-25')
 for(const [x,y,r] of [[59,209,10],[79,217,8],[112,205,7],[184,229,10],[207,229,6]])p.oval(green,x,y,r)
 Text(p,'Park',144,239,18)
 landmark(p,511,132,.84,'library');Text(p,'Library',510,168,17)
 if(term==='go past'){landmark(p,362,147,.70,'kiosk');Text(p,'Kiosk',363,168,16)}
 p.line(ink,3,'M54 153v-34m-7 7 7-7 7 7');Text(p,'N',54,108,17)
 const d=directions46Routes[term],projection=pts=>pts.map((q,i)=>`${i?'L':'M'}${transform(q)}`).join(' ')
 p.line('#f4ead0',12,projection(d.points))
 p.line('#8fa598',5,projection(d.points))
 p.line(route,8,projection(f.path))
 const [dx,dy]=transform(f.end);p.oval(rust,dx,dy,8)
 p.oval(paper,...transform(f.origin),6)
 for(const [i,y] of [251,160].entries()){
  const passed=f.crossed>i || (f.x===306&&Math.abs(f.y-y)<1)
  const x=term==='take the first left'?338:274,j=y+22
  p.oval(passed?green:paper,x,j,13)
  Text(p,i+1,x,j+1,16)
 }
 const [x,y]=transform([f.x,f.y]),q=f.moving?sin(f.distance*TAU/37)*9:0
 p.group(x,y,f.heading,()=>{
  p.oval('#5364542d',0,0,19,12)
  p.line('#566d62',6,`M-5 -6 ${q} -7m-5 13 ${-q} 1`)
  p.oval('#607e74',0,0,10,9)
  p.oval('#be9778',11,0,6,6)
  p.line(ink,2.7,'M14 0h4')
 })
 p.box('#d3ddc7',0,343,W,41)
 const msg=term==='go past'?'Keep going beyond the kiosk':term==='take the first left'?'First crossing: left':'Pass one right turn; take the next'
 Text(p,msg,304,364,23)
}
export const directions46Motion=Object.freeze(Object.fromEntries(Object.keys(directions46Routes).map((term,i)=>[
 term,{id:['map46-past','map46-first','map46-second'][i],duration:4.71,poster:3.76,draw:(p,t)=>drawing(p,t,term)},
])))
