import {W,H,ease,sin,cos,PI,mix} from '../routine04/ink.js'
const ink='#48594f',paper='#f0e8cc',shade='#c9d1b7',sky='#e9e7cf',sage='#94a789',teal='#718f8b',rust='#a96952'
const step=(t,a,b)=>ease((t-a)/(b-a))
export const camping49Layout=Object.freeze({earth:321,tentFoot:[84,422],bikeWheel:[181,416],radius:54,saddle:[263,180],crank:[279,273],bar:[363,160]})
function lerp(a,b,f){return a.map((x,i)=>mix(x,b[i],f))}
function sample(stops,u){
 if(u<=stops[0][0])return stops[0].slice(1)
 const idx=stops.findIndex(([t])=>t>=u)
 if(idx<0)return stops.at(-1).slice(1)
 const [a,...pa]=stops[idx-1],[b,...pb]=stops[idx]
 return lerp(pa,pb,ease((u-a)/(b-a)))
}
export function tent49Pose(t){
 const lift=step(t,1.15,3.48)
 const apex=[250, mix(294,129,lift)],right=[367,mix(307,207,lift)]
 const contact=t>=1.12&&t<=3.56
 const hand=contact?right:lerp(t<1.12?[448,243]:right,t<1.12?right:[438,251],t<1.12?step(t,.41,1.12):step(t,3.56,4.36))
 const hip=[443+mix(-4,4,lift),273-36*lift],head=[411+45*lift,183-40*lift]
 return {lift,apex,right,contact,hand,hip,head,feet:[444,484],stage:t<1.14?'Fabric flat on the ground':t<3.5?'The poles lift the fabric':'The shelter stands'}
}
const legKey=[
 [0,279,320],[.17,281,294],[.36,218,224],[.52,224,166],[.59,261,164],[.67,294,169],[.81,307,205],[1,306,269],
]
const hipKey=[[0,242,216],[.19,248,209],[.53,258,187],[.75,262,171],[1,263,177]]
export function cycle49Pose(kind,t){
 const amount=step(t,.51,3.76),isMount=kind==='get on a bike',u=isMount?amount:1-amount
 const hip=sample(hipKey,u),raised=sample(legKey,u),plant=[225+18*u,321]
 const shoulder=[hip[0]+34,hip[1]-62],head=[shoulder[0]+10,shoulder[1]-36],hand=[...camping49Layout.bar]
 return {u,isMount,hip,raised,plant,shoulder,head,hand,behind:u>.57,
         stage:isMount?(u<.15?'Stand beside a still bike':u<.92?'One leg goes over the saddle':'Settled on the saddle'):
         (u>.88?'Stop before moving the leg':u>.08?'Lift the leg back over':'Both feet beside the bike')}
}
function words(p,s){
 const c=p.c;c.font='660 26px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(s,304,365)
}
function scene(p,field){
 p.box(p.grad(0,0,W,H,sky,'#d3dcc4'),0,0,W,H)
 p.oval('#eee3b6',112,92,29)
 p.fill('#c0cbb4','M0 232q95-81 223-18 121-124 240-47 75 1 145 68v71H0Z')
 p.fill('#b0c1a7','M0 263q85-41 164-10 92-51 206-1 166-46 238 6v71H0Z')
 p.box(field,0,315,608,69)
 p.line('#81967e',2,'M0 320h608')
}
function joints(a,b,l1,l2,side){
 const x=b[0]-a[0],y=b[1]-a[1],d=Math.max(.001,Math.hypot(x,y)),nx=x/d,ny=y/d
 const k=Math.max(-l1,Math.min(l1,(d*d+l1*l1-l2*l2)/(2*d))),h=Math.sqrt(Math.max(0,l1*l1-k*k))
 return [a[0]+nx*k-ny*h*side,a[1]+ny*k+nx*h*side]
}
function segment(p,a,b,k,c,w=14){
 p.line(c,w,`M${a[0]} ${a[1]}L${k[0]} ${k[1]}L${b[0]} ${b[1]}`)
}
function tentActor(p,s){
 const [hx,hy]=s.hip,[x,y]=s.head
 const rear=[s.feet[1]-13,316],near=[s.feet[0],315]
 const thigh=lerp([hx-25,hy+17],[hx-4,hy+31],s.lift)
 p.oval('#62776137',467,319,54,8)
 segment(p,s.hip,rear,[hx+25,hy+22],'#6d816c',17)
 segment(p,s.hip,near,thigh,'#788972',19)
 p.box(ink,near[0]-9,311,22,9,4);p.box(ink,rear[0]-6,310,22,9,4)
 const shu=[x+4,y+31],shv=[x+16,y+32]
 p.fill(rust,`M${shu[0]-12} ${shu[1]-10}q25-10 38 12L${hx+27} ${hy+17}q-20 12-46 0Z`)
 p.box('#ba8c70',x-5,y+12,14,21,6);p.oval('#bf9274',x,y,19,23)
 p.fill('#655047',`M${x-14} ${y+7}q-19-17 3-29 29-11 32 10-8 8-24-5-5 12-11 24Z`)
 p.line('#785947',1.9,`M${x-15} ${y-1}h3`)
 const spare=[hx+18,hy-7];const k=joints(shv,spare,36,32,-1)
 segment(p,shv,spare,k,'#a96350',12)
 const e=joints(shu,s.hand,58,53,1);p.line(rust,15,`M${shu[0]} ${shu[1]}L${e[0]} ${e[1]}`);p.line('#bf9274',11,`M${e[0]} ${e[1]}L${s.hand[0]} ${s.hand[1]}`)
 p.oval('#bf9274',...s.hand,7.5,6.4)
}
function raiseTent(p,t){
 const s=tent49Pose(t),[ax,ay]=s.apex,[rx,ry]=s.right
 scene(p,'#b8bd99')
 p.fill('#9ca48a','M66 316l47-31h278l70 31-25 13H87Z');p.line('#6f846f',2,'M66 316l47-31h278l70 31-25 13H87Z')
 const side=`M85 315Q${mix(159,147,s.lift)} ${mix(302,183,s.lift)} ${ax} ${ay}Q327 ${mix(296,148,s.lift)} 422 314Z`
 p.fill('#95a88e',side);p.line(ink,3.4,side)
 const front=`M85 315Q${mix(155,147,s.lift)} ${mix(305,184,s.lift)} ${ax} ${ay}L${rx} ${ry}Q401 ${mix(309,253,s.lift)} 422 314Z`
 p.fill('#acb798',front);p.line('#708973',2,front)
 const door=`M131 315Q155 ${mix(306,260,s.lift)} 220 ${mix(300,193,s.lift)}Q244 ${mix(309,232,s.lift)} 274 315Z`
 p.fill('#80977e',door);p.line('#e6e1bd',2,door)
 p.line('#647d6a',3.3,`M85 315Q${mix(159,147,s.lift)} ${mix(302,183,s.lift)} ${ax} ${ay}Q327 ${mix(296,148,s.lift)} 422 314`)
 p.line(teal,3.2,`M145 314Q259 ${mix(305,151,s.lift)} ${rx} ${ry}Q392 ${mix(309,236,s.lift)} 422 314`)
 for(const px of [85,422])p.line('#6b7863',6,`M${px} 310l-7 11`)
 tentActor(p,s)
 p.box('#ded1a7',0,346,W,38);words(p,s.stage)
}
function wheel(p,cx){
 const cy=camping49Layout.earth-camping49Layout.radius,r=camping49Layout.radius
 p.oval('#5e7561',cx,cy,r);p.oval('#aebca8',cx,cy,r-6);p.oval('#cdd6b8',cx,cy,r-8)
 for(let i=0;i<12;i++){const a=PI*i/6;p.line('#90a18e',1.4,`M${cx} ${cy}L${cx+(r-8)*cos(a)} ${cy+(r-8)*sin(a)}`)}
 p.oval(ink,cx,cy,5)
}
function bike(p){
 const [rear,front]=camping49Layout.bikeWheel;wheel(p,rear);wheel(p,front)
 p.line(teal,9,'M181 267 259 190 279 273 181 267 279 273 343 195 259 190m84 5 73 72')
 p.line('#647c70',4,'M259 190l4-10m80 15 4-28 12-7h11')
 p.box(ink,244,173,42,9,5)
 p.oval('#788f7e',279,273,17);p.oval('#bfcaac',279,273,8)
 p.line('#596e5f',3,'M179 258 273 256m-93 20 91 13m7-16 25 2')
 p.box(ink,298,268,21,7,3)
}
function riderLeg(p,s,foot,dye,side,lifting=false){
 const k=joints(s.hip,foot,66,63,side);segment(p,s.hip,foot,k,dye,16)
 p.box(lifting?'#8d624d':'#566a60',foot[0]-10,foot[1]-4,23,7,3)
}
function rider(p,s){
 const [x,y]=s.head, [hx,hy]=s.hip,[sx,sy]=s.shoulder
 p.fill(rust,`M${hx-18} ${hy+3}q-2-46 34-71 25-12 31 17-${10+s.u*4} 28-11 57Z`)
 p.box('#b7876f',x-7,y+14,15,20,6);p.oval('#bf8e71',x,y,18,22)
 p.fill('#986957',`M${x-23} ${y-4}q0-23 22-25 26-2 31 17l-17 8-15-4Z`)
 p.line(paper,2.8,`M${x-12} ${y-12}q14-13 30-3`);p.line('#74614f',1.8,`M${x+13} ${y+2}h3m-20 1q2 11 10 15`)
 const k=joints(s.shoulder,s.hand,52,44,-1)
 p.line(rust,15,`M${sx} ${sy}L${k[0]} ${k[1]}`)
 p.line('#bf8e71',10,`M${k[0]} ${k[1]}L${s.hand[0]} ${s.hand[1]}`)
 p.oval('#bf8e71',...s.hand,7.5,5.4)
}
function mountBike(p,t,kind){
 const s=cycle49Pose(kind,t)
 scene(p,'#c5b591')
 p.oval('#64766332',307,326,201,8)
 if(s.behind)riderLeg(p,s,s.raised,'#687d6c',-1,true)
 bike(p)
 riderLeg(p,s,s.plant,'#7e8d77',-1)
 if(!s.behind)riderLeg(p,s,s.raised,'#6c816e',-1,true)
 rider(p,s)
 p.box('#ded1a7',0,346,W,38);words(p,s.stage)
}
export const camping49Motion=Object.freeze({
 'pitch a tent':{id:'camping49-tent',duration:5.32,poster:3.85,draw:raiseTent},
 'get off a bike':{id:'camping49-off',duration:5.12,poster:4.2,draw:(p,t)=>mountBike(p,t,'get off a bike')},
 'get on a bike':{id:'camping49-on',duration:5.12,poster:4.2,draw:(p,t)=>mountBike(p,t,'get on a bike')},
})
