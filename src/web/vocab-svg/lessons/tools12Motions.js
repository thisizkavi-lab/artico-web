import { W,H,PI,TAU,ease,mix,turn,sin,cos } from '../routine04/ink.js'

const paper='#e7dbc3', plum='#55444c', skin='#d4a083', sleeve='#6f9288', trim='#60564e'
const k=(t,a,b)=>ease((t-a)/(b-a))
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))

const path=(a,b,f,drop=0)=>[mix(a[0],b[0],f),mix(a[1],b[1],f)+drop*sin(PI*f)]
const socket=[345,107], oldRest=[221,218], newRest=[471,218]
export function bulbExchangePose(t){
 const remove=k(t,.48,1.43),replace=k(t,1.75,2.85),switchPress=k(t,3.05,3.42)
 const old=path(socket,oldRest,remove,19),bulb=path(newRest,socket,replace,19)
 return {old,bulb,remove,replace,switchPress, lit:t>=3.42,
  oldGrip:t>=.48&&t<1.43,newGrip:t>=1.75&&t<2.85,installed:t>=2.85,
  twist:sin(TAU*3*remove)*(1-remove)*.13}
}
function wall(p){
 const {box,line,grad}=p
 box(grad(0,0,W,H,'#ded6c0',paper),0,0,W,H)
 box('#b9a388',0,321,W,63);line('#a58970',2.5,'M0 321H608M0 352H608')
 box('#9eab9d',49,48,114,99,5);box('#c0cac0',54,53,104,89,5)
 line('#eee3c4',3,'M106 53v89M54 96h104')
}
function person(p,x,y){
 const {box,fill,line,oval}=p
 oval('#72625230',x+17,350,55,11)
 line('#65616a',22,`M${x-17} ${y+143}l-9 92m34-92 26 92`)
 fill('#876058',`M${x-38} 338q21-5 34 4v10h-39Zm${62} 0q18-7 34 5v9h-37z`)
 fill(sleeve,`M${x-36} ${y+153}q-10-55 8-79 17-25 42-14 31 17 30 91-41 12-80 2z`)
 oval(skin,x+4,y+29,32,40)
 fill(plum,`M${x-26} ${y+37}q-16-37 9-50 39-19 56 18-20 1-31-9-17 24-34 41z`)
 line('#9b6754',2,`M${x+24} ${y+26}l8 13-5 4m3 8q-8 4-14-1`)
 line('#52424a',1.5,`M${x+20} ${y+25}l5 1`)
 return [x+26,y+91]
}
function hand(p,start,at,elbowBias=18){
 const {line,oval}=p
 const mid=[mix(start[0],at[0],.55),mix(start[1],at[1],.53)+elbowBias]
 const cuff=[mix(mid[0],at[0],.7),mix(mid[1],at[1],.7)]
 line('#526d63',23,`M${start}Q${mid} ${cuff}`);line(sleeve,17,`M${start}Q${mid} ${cuff}`)
 line(skin,12,`M${cuff}L${at}`);oval(skin,...at,11,7.5)
 line('#a26d58',1.4,`M${at[0]} ${at[1]+3}l6 -3`)
}
function bulb(p,x,y,old,lit=false,twist=0){
 const {fill,line,box,oval,group,grad}=p
 group(x,y,twist,()=>{
   oval('#79705520',0,31,24,20)
   box('#63756f',-9,0,18,16,3)
   line('#b9beb0',1.8,'M-7 3l15-1m-15 5 15-1m-15 4 15-1')
   const glass='M-10 14q-3 6-9 10-9 10-4 22 6 11 23 11t23-11q5-13-4-23-5-2-9-9Z'
   fill(lit?grad(-10,15,20,56,'#fff3bd','#edd590'):old?'#b8ada0':'#d9e1ce',glass)
   line('#71827c',2,glass)
   line(lit?'#ad744b':old?'#736860':'#81948a',1.7,old?'M-7 36l3 12 4-10m4-4 3 14':'M-7 36l3 12h8l3-12')
 })
}
function lamp(p,t){
 const {box,fill,line,oval,fade,grad}=p
 const f=bulbExchangePose(t)
 wall(p)
 const a=person(p,clamp(175+50*f.replace,172,225),104)
 const desk='M178 271h354l22 27H157Z'
 fill('#988268',desk);box('#836a53',165,292,387,14,4)
 line('#78634f',11,'M185 305l-6 63m342-63 8 63')
 box('#a8a294',327,265,112,15,7);box('#67877f',344,259,79,8,3)
 line('#546d66',12,'M401 259V67Q397 49 382 49h-13')
 fill('#7a9485','M286 106l18-56h83l18 56Z')
 line('#587269',3,'M286 105l18-55h83l18 55Z')
 oval('#89938a',345,106,59,8)
 box('#505e58',335,102,20,10,3)
 if(f.lit){
   fade(k(t,3.42,3.76),()=>{
    fill(grad(320,123,327,280,'#edd99755','#f9dc8449'),'M326 114h39l92 168H223Z')
    oval('#efcf7f47',345,141,48,38)
    oval('#f6e4ab6a',347,147,34,27)
   })
 }
 bulb(p,...f.old,true,false,f.twist)
 bulb(p,...f.bulb,false,f.lit&&f.installed,-.14*sin(PI*f.replace*4))
 box(f.lit?'#af8f59':'#716e61',407,f.lit?269:270,13,5,2)
 line('#c3bfa2',1.15,`M410 ${f.lit?271:272}h5`)
 let h
 if(f.oldGrip)h=[f.old[0]-19,f.old[1]+41]
 else if(f.newGrip)h=[f.bulb[0]-19,f.bulb[1]+40]
 else if(t<.48)h=path([202,221],[326,148],k(t,.17,.48))
 else if(t<1.75)h=path([202,259],[452,258],k(t,1.43,1.75),30)
 else if(t<3.42)h=path([326,147],[414,275],f.switchPress,-13)
 else h=path([414,275],[245,243],k(t,3.45,3.97),21)
 hand(p,a,h,12)
 fade(1-k(t,0,.16),()=>box(paper,0,0,W,H));fade(k(t,4.65,5.15),()=>box(paper,0,0,W,H))
}

const basin='M210 172H529L498 261Q490 284 448 292H289Q255 286 246 263Z'
export function drainPose(t){
 const pump=t>=.54&&t<=2.05?.5-.5*cos(TAU*2*(t-.54)/1.51):0
 const clear=k(t,2.26,3.38)
 const lift=k(t,2.07,2.66)
 const water=78*(1-clear)
 return {pump,clear,water,lift, swirl: t>=2.21&&t<3.38,
   tool:[mix(366,414,lift),mix(275+9*pump,191,lift)], contact:t>=.54&&t<=2.07,
   free:t>3.38}
}
function sink(p,t){
 const {box,fill,oval,line,mask,grad,fade,c}=p
 const f=drainPose(t),[tx,ty]=f.tool
 wall(p)
 box('#b49b7e',181,173,392,12,4)
 box('#9e846a',187,184,17,136,4);box('#9e846a',540,184,22,136,4)
 line('#c8ae8d',2,'M193 187v128m354-128v128')
 const shoulder=person(p,181+(tx-366)*.68,109)
 line('#677471',22,'M366 287v42q0 24 28 24 30 0 30-26v-6q0-14 13-14h59')
 line('#9ca8a0',15,'M366 287v42q0 24 28 24 30 0 30-26v-6q0-14 13-14h59')
 if(f.swirl||t>2.31&&t<3.71)
   line('#8fb5bd',5.4,'M366 287v42q0 24 28 24 30 0 30-26v-6q0-14 13-14h59')
 fill('#aab3a6',basin);line('#566966',3,basin)
 line('#d4d8c1',4,'M228 175l30 83q7 15 31 19h163q30 0 37-22l22-80')
 oval('#637f7b',367,285,34,9);oval('#485f5f',367,284,25,5)
 line('#b2c2b4',2,'M355 282h24m-23 4h20')
 if(f.water>.5){
  const y=285-f.water
  mask(basin,()=>{
    fill(grad(0,y,0,289,'#a9c7c3ce','#6b9aa8bb'),`M204 ${y}q160 ${-8-3*f.pump} 331 0v90H206Z`)
    line('#f2ebd1',2.2,`M234 ${y+2}q110 ${-9-3*f.pump} 251 1`)
    if(f.swirl){
      const r=31+34*(1-f.clear),angle=(t-2.2)*TAU*1.7
      for(const [dy,col,w,phase] of [[0,'#e8e5c9',2.6,0],[2,'#86abb4',2.2,1.14],[-4,'#eef6d5',1.6,3.2]]){
       c.save();c.translate(367,y+5+dy);c.scale(1,.26);c.beginPath();c.arc(0,0,r+dy,angle+phase,angle+phase+1.82);c.lineWidth=w*1.8;c.strokeStyle=col;c.stroke();c.restore()
      }
    }
  })
 }
 line('#6a928b',5,'M203 170h328')
 line('#758b85',13,'M469 165v-45q0-23-25-23-29 0-29 26v6');line('#b7c0a9',5,'M470 164v-44q0-21-26-21-24 0-24 25')
 box('#60766f',456,164,31,7,3)
 const reachX=tx-8,reachY=ty-116
 line('#775b4c',12,`M${tx} ${ty-11}l-6 -144`);line('#b98463',6,`M${tx} ${ty-11}l-6 -144`)
 fill('#ae7769',`M${tx-31} ${ty+4}q5-${21-5*f.pump} 31-${27-6*f.pump} 27 4 33 ${24-5*f.pump}l-6 5Z`)
 line('#764f50',3,`M${tx-30} ${ty+4}h60`)
 hand(p,shoulder,[reachX,reachY])
 if(f.free)fade(k(t,3.4,3.72),()=>line('#e3e7ca',2.4,'M350 282q13-3 30 0'))
 fade(1-k(t,0,.16),()=>box(paper,0,0,W,H));fade(k(t,4.23,4.75),()=>box(paper,0,0,W,H))
}
const clearSink=Object.freeze({id:'unblock-and-drain',duration:4.8,poster:2.72,draw:sink})
export const tools12Motions=Object.freeze({
 'change a lightbulb':{id:'replace-lightbulb',duration:5.19,poster:3.54,draw:lamp},
 'unblock the sink':clearSink,
 'unclog the sink':clearSink,
})
