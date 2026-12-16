import { W,H,PI,TAU,ease,mix,cos,sin,clip01 } from '../routine04/ink.js'
import { shoeAt } from '../routine04/workScenes.js'

const wall='#e5ddc9', shade='#d4c0a5', floor='#baa38b', ink='#4b5053', dark='#5a5b57'
const shirt='#709087', pants='#625f6b', shoe='#8a605a', skin='#cd9878', hair='#554850'
const linen='#f1e5cf', clay='#bd876d', teal='#819d95', silver='#a2aca6', wood='#af8865'
const lerp=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)]
const s=(t,a,b)=>ease((t-a)/(b-a))
const clamp=(value,lo,hi)=>Math.min(hi,Math.max(lo,value))
const round=(x)=>Math.round(x*10)/10
const point=([x,y])=>[round(x),round(y)]
const curve=(from,to,k,lift=0)=>point([mix(from[0],to[0],k),mix(from[1],to[1],k)-lift*sin(PI*k)])
const tableDrops=[[292,226],[322,220],[355,234],[384,220],[408,230],[442,220],[468,232],[499,218],[520,228]]
const scrubs=[[.73,1.26],[1.26,1.78],[1.78,2.30],[2.3,2.82],[2.82,3.34]]
const scourXs=[362,448,357,450,360,454]
export function surfacePose(kind,t){
 if(kind==='wipe down'){
   const travel=s(t,.62,3.23)
   const q=[mix(257,546,travel),225.5]
   return {q,contact:t>=.62&&t<=3.23,remaining:tableDrops.map(([x])=>Number(q[0]+23<x)),kind}
 }
 if(kind==='polish'){
   const beat=s(t,.58,3.46)
   const angle=4*TAU*beat+.35
   const q=[410+44*cos(angle),227+14*sin(angle)]
   return {q,angle,contact:t>=.58&&t<=3.46,polished:s(t,1.3,3.39),kind}
 }
 let x=scourXs[0]
 for(let i=0;i<scrubs.length;i++){
   const [a,b]=scrubs[i]
   if(t>=a)x=mix(scourXs[i],scourXs[i+1],s(t,a,b))
 }
 return {q:[x,328],contact:t>=.73&&t<=3.34,stain:1-s(t,1.07,3.23),kind}
}

function room(p,night=false){
 const {box,fill,line,grad}=p
 box(grad(0,0,W,H,wall,'#e9d2b5'),0,0,W,H)
 box(floor,0,315,W,69)
 line('#9e8a72',3,'M0 315H608M0 338H608M0 364H608')
 line('#a68d76',1.5,'M159 315l-28 69m191-69 3 69m153-69 38 69')
 box('#9da69a',72,37,138,103,7);box(night?'#c3bbad':'#bbcbc0',77,42,128,93,5)
 fill('#91a799','M78 117q31-26 60-10t67 3v25H77z')
 line('#eaddbf',3.5,'M141 42V134M77 92H205')
 box('#927b68',67,135,148,9,2)
}
function counter(p,x=241,y=239,w=317){
 const {box,fill,line}=p
 fill('#c1aa8c',`M${x} ${y}l20 -36h${w-26}l6 36z`)
 box('#927b68',x,y,w,15,4)
 line('#7d6659',12,`M${x+14} ${y+14}l-5 82m${w-30}-82 4 82`)
 line('#dfcbb0',2,`M${x+10} ${y-7}h${w-20}`)
}
function worker(p,x,y=84,crouch=false,second=false,foot=null){
 const {fill,line,oval}=p
 oval('#6d604334',x+12,350,67,9)
 const lift=crouch?16:0
 if(foot){
  for(const [phase,hip,offset,col] of [[.51,x-20,-16,'#756c71'],[0,x+10,16,pants]]){
   const step=shoeAt(foot.walk?x-foot.base:0,foot.base+offset,phase,345)
   const knee=point([mix(hip,step[0],.58)+(crouch?19:8),mix(y+135,step[1],.54)])
   line(col,21,`M${hip} ${y+134}L${knee}L${step[0]} ${step[1]-7}`)
   fill(shoe,`M${step[0]-13} ${step[1]-10}q18-8 32 5l1 6h-37q-2-5 4-11Z`)
  }
 }else{
   line(pants,24,`M${x-20} ${y+134}Q${x-25} ${y+174} ${x-22-lift} 334M${x+10} ${y+133}Q${x+24+lift} ${y+174} ${x+37+lift} 335`)
   fill(shoe,`M${x-36-lift} 335q21-9 36 5l1 7h-42q-3-6 5-12ZM${x+24+lift} 335q22-9 37 5l2 7h-44q-2-6 5-12Z`)
 }
 fill(second?'#95846a':shirt,`M${x-33} ${y+149}q-9-38 2-75 7-18 26-21 24-4 36 19 14 32 11 77-35 7-75 0z`)
 line('#a6b0a0',2.3,`M${x-25} ${y+87}q15-17 35-17`)
 oval(skin,x+1,y+51,15,16)
 oval(skin,x+9,y+28,31,37,-.07)
 fill(hair,`M${x-21} ${y+26}q-13-30 10-44 36-16 51 18-13 2-31-6-10 17-30 32z`)
 line('#996f5e',1.6,`M${x+28} ${y+31}q5 8 7 10l-6 4m-3 7q-4 2-10-1`)
 line(ink,1.5,`M${x+21} ${y+31}l5 -1`)
 return [x+27,y+86]
}
function arm(p,shoulder,hand,alternate=false){
 const {line,oval}=p
 const el=[mix(shoulder[0],hand[0],.52),mix(shoulder[1],hand[1],.54)+(alternate?21:11)]
 const cuff=lerp(el,hand,.66)
 line('#546762',21,`M${shoulder}Q${el} ${cuff}`)
 line(shirt,16,`M${shoulder}Q${el} ${cuff}`)
 line(skin,12,`M${cuff}L${hand}`)
 oval(skin,...hand,10,7)
 line('#a06e58',1.35,`M${hand[0]-1} ${hand[1]+3}l7 -2`)
}
function cloth(p,x,y,angle=0){
 const {group,fill,line}=p
 group(x,y,angle,()=>{
  fill('#526c64','M-24 1q6-13 43-11l9 17-5 10-46-3z')
  fill('#8aa59a','M-22 2q4-11 40-10l8 15-4 8-45-3Z')
  line('#d0d6ba',2,'M-18 6q14-2 35 3 m-25-8 3 2')
 })
}
function faded(p,t,duration){
 p.fade(1-s(t,0,.16),()=>p.box(wall,0,0,W,H))
 p.fade(s(t,duration-.43,duration-.09),()=>p.box(wall,0,0,W,H))
}
function surface(p,t,kind){
 const {box,fill,line,oval,fade,grad}=p
 const f=surfacePose(kind,t),[x,y]=f.q
 room(p)
 if(kind==='scrub the floor'){
  const who=worker(p,clamp(205+(x-365)*.51,177,270),129,true,false,{base:218,walk:false})
  fill('#b6aca1','M280 324h267l33 55H249Z')
  line('#958b83',2,'M280 325h268m-280 24h293m-310 29h328m-271-53-18 54m57-54-8 54m79-54 10 54m49-54 20 54')
  fade(f.stain,()=>{oval('#926b56',399,349,43,8);oval('#a47d62',422,346,28,6)})
  fade(.65*(1-f.stain),()=>{oval('#bcd1c6',397,349,48,5);line('#e6e5cd',1.7,'M365 348q23-3 52 1')})
  const handle=[x-2,y-5]
  fill('#976b57',`M${x-34} ${y+4}q8-14 31-13 26 1 36 11l-1 10h-64z`)
  box('#8a715b',x-36,y+7,72,9,3)
  for(let j=-30;j<=30;j+=6)line('#597970',2.6,`M${x+j} ${y+16}l-2 9`)
  arm(p,who,handle)
 }else{
  const who=worker(p,clamp(165+(x-263)*.73,154,332),80,false,false,{base:kind==='wipe down'?155:248,walk:kind==='wipe down'})
  counter(p)
  if(kind==='wipe down'){
   tableDrops.forEach(([dx,dy],i)=>fade(f.remaining[i],()=>{
    oval('#6c8f97',dx,dy,7,3,-.25);oval('#e5e6cb',dx-1,dy-1,2.2,1.15)
   }))
   fade((1-f.remaining[4])*.5,()=>line('#f1ddbc',3,'M312 231q79 2 188-7'))
  }else{
   oval('#6f827b',410,227,91,19)
   oval(grad(325,207,498,246,'#777f72','#a6ada4','#5d706a'),410,224,88,17)
   oval('#778984',410,224,67,12)
   fade(1-f.polished,()=>{oval('#9c8a6b',416,226,49,7);oval('#a29880',382,222,26,5)})
   fade(f.polished,()=>{
    oval(grad(334,213,500,239,'#89a398','#e5edcb','#6e8b83'),410,224,66,12)
    line('#fcf2db',3.4,'M380 223q30-11 71-2')
    fill('#fff8df','M442 200l2 14 13 2-13 3-2 12-2-12-13-3 13-2Z')
   })
  }
  cloth(p,x,y,kind==='polish'?.13*sin(f.angle):0)
  arm(p,who,[x-7,y-7])
 }
 faded(p,t,4.85)
}

const stacks={
 'load the dishwasher':{from:[[354,224],[424,226]],to:[[397,297],[444,303]]},
 'unload the dishwasher':{from:[[397,297],[444,303]],to:[[444,110],[506,110]]},
}
export function dishPose(kind,t){
 const {from,to}=stacks[kind]
 const orders=[[.75,1.76],[2.16,3.18]]
 return orders.map(([a,b],i)=>{
   const k=s(t,a,b)
   const q=curve(from[i],to[i],k,kind==='load the dishwasher'?31:44)
   return {q,from:from[i],to:to[i],held:t>=a&&t<b,done:t>=b,progress:k,dirty:kind==='load the dishwasher'}
 })
}
function seekHand(t,items,orders,rest=[312,233]){
 const held=items.find(item=>item.held)
 if(held)return [held.q[0]-18,held.q[1]-2]
 const next=items.findIndex(item=>!item.done)
 if(next>=0){
   const free=next?orders[next-1][1]:0
   const old=next?[items[next-1].q[0]-18,items[next-1].q[1]-2]:rest
   return curve(old,[items[next].q[0]-18,items[next].q[1]-2],s(t,free+.06,orders[next][0]),9)
 }
 return curve([items.at(-1).q[0]-18,items.at(-1).q[1]-2],rest,s(t,orders.at(-1)[1],orders.at(-1)[1]+.56),11)
}
function plate(p,x,y,dirty=false,rx=25){
 const {oval,line}=p
 oval('#6c746c',x,y,rx,8);oval(linen,x,y-1.4,rx-1.5,6.7)
 oval('#a1b5a0',x,y-1,rx*.68,4.6);oval('#e9e5c9',x,y-1.4,rx*.60,3.4)
 if(dirty){oval('#a87965',x+1,y-1,4,1.6);line('#a88966',1.4,`M${x-8} ${y-1}l3 -1m12 1 4 1`)}
}
function dishScene(p,t,kind){
 const {box,fill,line}=p
 room(p)
 const plates=dishPose(kind,t),hand=seekHand(t,plates,[[.75,1.76],[2.16,3.18]])
 const actor=worker(p,clamp(210+(hand[0]-305)*.70,176,318),84,false,false,{base:194,walk:true})
 const opening=kind==='unload the dishwasher'
 if(opening){
   box('#886c57',405,59,128,64,4);box('#624f45',411,65,116,52,3);box('#b39370',410,112,120,7,2)
   fill('#b79773','M526 62l37-9v71l-37-6z');line('#664c40',3,'M551 81v12')
 }else{
   box('#7c8f84',469,95,58,84,5);line('#aeb5a0',2,'M475 103h46m-46 65h46')
 }
 counter(p,258,237,298)
 box('#5e706d',362,231,112,91,4);box('#3e5653',368,249,100,61,3)
 fill('#8a9c92','M370 292h96l26 39H345Z');line('#55665e',3,'M369 291h96l28 39H344Z')
 fill('#607e77','M372 277h91l11 41H360Z');line('#c4cbbb',2,'M372 277h91l11 41H360Z')
 for(let x=377;x<=454;x+=13)line('#b1bba8',1.6,`M${x} 281l-8 31`)
 for(let y=285;y<=308;y+=8)line('#adbaac',1.5,`M369 ${y}h98`)
 for(const v of plates)plate(p,...v.q,v.dirty)
 arm(p,actor,hand)
 faded(p,t,4.77)
}

const seatSet=[
 {from:[283,194],to:[360,246],type:'plate'}, {from:[298,190],to:[323,253],type:'fork'}, {from:[298,190],to:[395,252],type:'knife'},
 {from:[283,194],to:[467,277],type:'plate'}, {from:[298,190],to:[431,283],type:'fork'}, {from:[298,190],to:[502,281],type:'knife'},
]
const seatTimes=[[.52,.99],[1.12,1.51],[1.62,2.05],[2.19,2.72],[2.85,3.26],[3.39,3.82]]
export function settingPose(t){
 return seatSet.map((v,i)=>{
   const [a,b]=seatTimes[i],k=s(t,a,b)
   return {...v,q:curve(v.from,v.to,k,27),held:t>=a&&t<b,done:t>=b}
 })
}
function cutlery(p,x,y,type){
 const {line,oval}=p
 line('#e0dac4',5,`M${x} ${y-11}l1 23`)
 if(type==='fork')line('#e5dfcd',1.5,`M${x-4} ${y-17}v8h7v-8m-4 0v8m3-8v8`)
 else oval('#bbc0a9',x+1,y-11,3.3,7,-.12)
}
function setScene(p,t){
 const {box,fill,line,oval}=p
 room(p)
 const items=settingPose(t),hand=seekHand(t,items,seatTimes,[281,191])
 const actor=worker(p,clamp(174+(hand[0]-257)*.69,164,323),89,false,false,{base:181,walk:true})
 box('#849287',343,186,57,59,9);box('#849287',454,279,64,61,9)
 oval('#5c675c24',411,344,145,20)
 line('#806651',13,'M302 258l-8 70m59-48-5 65m181-64 8 61m6-89 8 74')
 fill('#896f56','M304 213h220l59 63q4 12-10 17H239q-9-5-4-18Z')
 fill('#ad8865','M304 207h220l59 68q1 6-8 7H242q-9 0-7-6Z')
 line('#c7a783',2,'M258 267l295 1m-267-24 247-1')
 box('#9a815d',243,192,81,12,2)
 const spare=items.filter(i=>i.type==='plate'&&!i.done&&!i.held).length
 for(let i=0;i<spare;i++)plate(p,282,193-i*4,false,17)
 for(const type of ['fork','knife'])if(items.some(i=>i.type===type&&!i.done&&!i.held))p.group(type==='fork'?306:314,193,1.24,()=>cutlery(p,0,0,type),.61)
 for(const item of items)if(item.done||item.held){
   if(item.type==='plate') plate(p,...item.q,false,26)
   else cutlery(p,...item.q,item.type)
 }
 arm(p,actor,hand)
 faded(p,t,5.12)
}

export function beddingPose(t){
 const old=s(t,.67,1.65), fresh=s(t,1.94,3.4), tucks=s(t,3.42,4.04)
 const basket=s(t,1.51,1.85)
 return {old,fresh,tucks,basket,
    hand: t<1.78?[mix(479,214,old),mix(245,272,basket)]:t<1.94?[214,244]:[mix(225,486,fresh),mix(245,284,tucks)]}
}
const mattress='M227 204h271l48 72-44 28H186l37-100Z'
function sheetScene(p,t){
 const {line,fill,box,oval,mask,fade}=p
 const f=beddingPose(t),[hx,hy]=f.hand
 room(p,true)
 const shoulder=worker(p,clamp(180+(hx-212)*.70,172,350),79,false,false,{base:179,walk:true})
 line('#785d4d',12,'M209 271v70m307-63v61M195 245v61')
 fill('#9b7e65','M218 197h281l49 76v24l-46 20H179v-17Z')
 fill('#a88d73','M222 200h277l45 74-43 27H181z')
 fill('#ddd0b0',mattress)
 line('#ab9679',2,'M205 283h281l42-15')
 oval('#e7dbc2',252,225,33,13,-.19)
 if(f.old<.99){
   const edge=479-265*f.old
   const oldPath=`M217 221h${edge-207}q${34*(1-f.old)} 4 ${52*(1-f.old)} 42l${-31*(1-f.old)} 22H194Z`
   fill('#848e92',oldPath)
   mask(oldPath,()=>{for(let x=223;x<=528;x+=23)line('#c4c9bb',4,`M${x} 221l-16 68`)})
   line('#737d81',3,`M${edge-8} 226q21 14 33 41`)
 }
 if(f.old>.58)fade(Math.min(1,(f.old-.58)*4),()=>{
  const x=mix(220,155,f.basket),y=mix(257,307,f.basket)
  oval('#77868a',x,y,39,17,-.14)
  line('#d0d0bc',2.6,`M${x-31} ${y}q30-15 58 0m-61 4q25-12 55 0m-41 4q17-6 30 0`)
 })
 box('#9a7e63',118,307,72,30,6);line('#b69877',1.4,'M125 314h57m-56 8h56m-55 7h55')
 if(f.fresh>0){
   const edge=mix(230,501,f.fresh),top=mix(243,220,f.fresh),tip=mix(12,40,f.fresh)
   const trailing=283+18*f.tucks
   fill('#547e77',`M225 ${top}H${edge}l${tip} 36q-12 12-39 ${trailing-top-36}H190Z`)
   line('#abc1ae',3,`M205 ${trailing-7}H${edge-18}q23 -5 35 -15`)
   if(f.tucks>0)fade(f.tucks,()=>line('#3e645f',2.1,'M190 299h309l43-24'))
 }
 arm(p,shoulder,[hx,hy-7])
 faded(p,t,5.2)
}

const topBody='M239 136Q272 113 308 126Q341 114 371 138V227H239Z'
const body='M239 136Q272 113 308 126Q341 114 371 138V287H239Z'
const sleeveL='M239 136l-69 37 17 42 52-26Z',sleeveR='M371 138l67 37-17 41-50-27Z'
export function foldPose(t){
 const left=s(t,.64,1.54),right=s(t,1.66,2.53),half=s(t,2.65,3.49)
 return {left,right,half,stretchLeft:1-1.82*left,stretchRight:1-1.82*right,stretchHalf:1-1.92*half,
         L:217-52*(1-left)+65*left,R:394+52*(1-right)-65*right,Y:277-95*half}
}
function foldScene(p,t){
 const {box,fill,line,oval,mask,group,fade}=p
 const f=foldPose(t)
 box('#cfba9a',0,0,W,H)
 for(let y=51;y<=342;y+=63)line('#b39d7a',2,`M0 ${y}H608`)
 oval('#74654c42',305,275,119,19)
 oval(skin,307,45,37,30)
 fill(hair,'M270 46q-7-22 13-33 40-14 61 18l-3 16q-14-13-35-10-17 11-34 12Z')
 fill(shirt,'M247 53q61-18 115 0l21 41-44-5-34 17-40-18-39 6Z')
 const baseColor='#708d87',darkColor='#56736f'
 const fabric=f.half>0?topBody:body
 fill(darkColor,fabric)
 mask(fabric,()=>{
   box(baseColor,239,107,132,124)
   if(f.half===0)box(baseColor,239,227,132,61)
   line('#a7b5a0',3,'M250 139q57-25 110-1 M263 170H346')
   line('#d0cab0',2,'M239 227H370')
 })
 for(const [pivot,scale,sleeve] of [[239,f.stretchLeft,sleeveL],[371,f.stretchRight,sleeveR]]){
   group(pivot,0,0,()=>group(-pivot,0,0,()=>{fill(baseColor,sleeve);line('#4b6863',2.5,sleeve)}),scale===0?.001:scale,1)
 }
 if(f.half>0)group(0,227,0,()=>{
  const bottom='M240 0H370V60H240Z'
  fill('#86a097',bottom);line('#556d67',2.6,bottom)
  line('#c6ceaf',2,'M250 53H359')
 },1,f.stretchHalf===0?.001:f.stretchHalf)
 const leftHand=t<=1.54?[f.L,187]:t<2.49?curve([282,187],[278,160],s(t,1.54,1.93),8):
   t<2.65?curve([278,160],[260,277],s(t,2.49,2.65),6):[260,f.Y]
 const rightHand=t<1.66?curve([326,114],[446,188],s(t,1.48,1.66),11):t<=2.53?[f.R,188]:
   t<2.65?curve([329,188],[350,277],s(t,2.53,2.65),6):[350,f.Y]
 if(t<3.58){arm(p,[248,83],leftHand,true);arm(p,[365,83],rightHand,true)}
 else fade(1-s(t,3.57,4.09),()=>{arm(p,[248,83],curve(leftHand,[266,104],s(t,3.57,4.09)));arm(p,[365,83],curve(rightHand,[344,104],s(t,3.57,4.09)))})
 faded(p,t,4.76)
}

export const chores11Motions=Object.freeze({
 'polish':{id:'polish-metal',poster:2.56,duration:4.85,draw:(p,t)=>surface(p,t,'polish')},
 'scrub the floor':{id:'scrub-floor-stain',poster:1.68,duration:4.85,draw:(p,t)=>surface(p,t,'scrub the floor')},
 'wipe down':{id:'wipe-counter',poster:2.1,duration:4.85,draw:(p,t)=>surface(p,t,'wipe down')},
 'load the dishwasher':{id:'load-dishwasher',poster:1.39,duration:4.77,draw:(p,t)=>dishScene(p,t,'load the dishwasher')},
 'set the table':{id:'set-dinner-table',poster:3.6,duration:5.12,draw:setScene},
 'unload the dishwasher':{id:'unload-dishwasher',poster:2.74,duration:4.77,draw:(p,t)=>dishScene(p,t,'unload the dishwasher')},
 'change the sheets':{id:'change-sheets',poster:2.65,duration:5.2,draw:sheetScene},
 'fold clothes':{id:'fold-shirt',poster:2.46,duration:4.76,draw:foldScene},
})

function putAway(p){
 const {box,fill,line,oval}=p
 room(p)
 box('#8b8b6f',393,121,125,167,5);box('#aaa487',402,128,106,150,4)
 line('#6c705e',5,'M402 178h106m-106 47h106')
 box('#c99b72',437,204,50,21,3);line('#a97e60',1.5,'M445 217h24')
 box('#a77b68',378,298,106,33,6);line('#e2c3a5',2,'M388 303h80')
 fill('#b58d66','M348 328l15-25 37 2 8 27Z');line('#815f4b',2,'M347 328h60')
 const actor=worker(p,218,123,true,false,{base:220,walk:false})
 fill('#b68a66','M302 292l25-8 17 19-26 10Z')
 fill('#769496','M334 340l15-19 21 9-8 15Z');oval('#9c7c64',367,347,11,4)
 arm(p,actor,[323,295])
 line('#c4b49a',1.6,'M419 247h79')
}
function vacuumScene(p,carpet){
 const {fill,box,line,oval}=p
 room(p)
 if(carpet){
  fill('#b88c77','M269 318h265l52 46H230Z')
  line('#e5c7ad',3,'M274 326h255l35 29H250Z')
  line('#e5c7ad',1.4,'M296 331h207m-210 7h220m-223 7h234')
 }else{
   for(const [x,y] of [[476,337],[489,342],[503,336],[518,342]])oval('#806652',x,y,3,2,.12)
 }
 const actor=worker(p,280,83,false,false,{base:278,walk:false})
 const q=[358,220]
 line('#446461',7,`M${q}Q426 209 388 274T254 304`)
 line('#5c706d',12,`M${q}L449 323`);line('#a6b4a2',6,`M${q}L449 323`)
 fill('#576e68','M439 320h26l23 17v8h-67v-7Z')
 line('#adbeae',2.1,'M429 339h54')
 fill('#a87b60','M196 306q6-26 48-25 27 0 29 25v21h-77Z')
 oval('#665951',218,326,16,12);oval('#b7ab92',217,326,9,7)
 line('#7e7767',2.4,'M226 289q11-5 23 1')
 arm(p,actor,q)
}
export const chores11Context=Object.freeze({
 'clean up':{id:'pick-up-and-put-away',poster:1.4,duration:4,draw:putAway},
 'vacuum':{id:'vacuum-hard-floor',poster:1.4,duration:4,draw:p=>vacuumScene(p,false)},
 'vacuum the carpet':{id:'vacuum-rug',poster:1.4,duration:4,draw:p=>vacuumScene(p,true)},
})
