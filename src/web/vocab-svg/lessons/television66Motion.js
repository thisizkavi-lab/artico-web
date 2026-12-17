import {W,H,TAU,cos,sin,clip01,ease,mix} from '../routine04/ink.js'
const ink='#465b53',blue='#7893a4',deck='#637983',green='#779786',dark='#58726b',
 clay='#a96d62',wood='#b69d80',stone='#d3deca',ivory='#eae7d2',skin='#c09275',light='#d7ad89'
const buttonXY={power:[501,182],channel:[500,219],louder:[526,241]}
const singlePress=Object.freeze([1.02])
export const volumePress66=Object.freeze([.81,1.58,2.35])
export const remoteLatency66=.075
const press=(t,k)=>ease((t-k+.20)/.20)*(1-ease((t-k-.061)/.21))
export function televisionPose66(t,type){
 const loud=type==='turn up the volume',channel=type==='change channel',isOn=type==='turn on',isOff=type==='turn off'
 const times=loud?volumePress66:singlePress
 const touch=Math.max(...times.map(s=>press(t,s))),active=times.some(s=>t>=s&&t-s<.06)
 const newStates=times.filter(s=>t>=s+remoteLatency66).length
 const key=channel?'channel':loud?'louder':'power',center=buttonXY[key]
 const waiting=[center[0]+17,center[1]+18]
 return {touch,active,key,center,thumb:[mix(waiting[0],center[0],touch),mix(waiting[1],center[1],touch)],
  screenOn:isOn?newStates>0:isOff?newStates===0:true,channel:channel&&newStates>0?2:1,level:loud?2+newStates:2,pressCount:newStates}
}
function word(p,t,x,y,size=19,color=ink,weight=650){
 const c=p.c;c.font=weight+' '+size+'px system-ui,sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle=color;c.fillText(t,x,y)
}
function livingRoom(p){
 p.box(p.grad(0,0,W,H,'#e8e8d7','#d2dcc9'),0,0,W,H)
 p.box('#d2ddc7',35,44,67,158,6)
 p.box('#e3e8d5',39,48,57,142,4)
 p.line('#b3c1ac',3,'M63 48v145m-25-75h57')
 p.box(wood,31,263,424,34,5)
 p.line('#887969',4,'M58 297l-5 29m378-29 5 29')
 p.line('#d0b79a',2,'M37 280h410')
 p.oval('#aebba555',241,316,210,13)
}
const viewport=[67,62,337,183]
const screenCut='M72 62h328q4 0 4 5v174q0 4-4 4H72q-5 0-5-4V67q0-5 5-5Z'
function news(p,t){
 p.box('#899da2',...viewport);p.box('#b8cac3',72,67,327,90)
 p.line('#a9bdb1',2,'M73 104h328m-250-38v90m149-90v90')
 p.box('#acbbb0',85,80,86,54,5);p.line('#728e88',2,'M94 109l16-13 18 11 18-17 17 7')
 p.box('#acbbb0',307,79,75,54,5);p.line('#708982',3,'M318 118v-13m13 13V96m13 22v-15m13 15V91m13 27v-9')
 p.fill(deck,'M180 214l11-59q12-24 46-24t47 22l11 61Z')
 p.fill(light,'M227 130v-17h19v17q-7 16-19 0Z')
 p.oval(light,236,100,23,27)
 p.fill(ink,'M214 105q-9-25 10-31 17-12 31 4 8 8 3 18l-10-7q-13 7-24 7Z')
 p.line(ink,1.4,'M227 101h3m11 0h3')
 p.line(ink,1.7,`M235 113l4 ${2*cos(t*19)}`)
 p.box('#a78775',118,187,223,25,4);p.box('#9a7066',67,218,337,27)
 word(p,'Local news',135,232,15,ivory)
}
function sports(p,t){
 p.box('#7eaa8f',...viewport)
 for(let i=0;i<6;i++)p.box(i%2?'#8db299':'#85a995',76+i*53,66,52,171)
 p.line(ivory,2.1,'M86 77h296v149H86Zm148 0v149m-148-124h37v96H86m296-96h-37v96h37')
 p.oval('#b0c3a6',234,151,27,26)
 p.line('#dae4cd',1.2,'M234 125a26 26 0 1 1 0 52 26 26 0 1 1 0-52Z')
 for(const [i,x,y] of [[0,158,123],[1,183,161],[2,223,135],[3,270,171],[4,285,104],[5,315,146],[6,205,180],[7,143,169]]){
  const xx=x+9*sin(t*3.9+i),yy=y+5*cos(t*3.7+i*.62)
  p.oval(i%2?clay:blue,xx,yy,5.5,6)
 }
 p.oval(ivory,227+24*sin(t*4.1),145+6*cos(t*4.5),3.8)
}
function volume(p,n){
 p.box('#435950',191,193,190,45,6)
 p.fill(ivory,'M202 210h7l9-7v24l-9-6h-7Z')
 p.line(ivory,1.7,'M223 209q8 6 0 13')
 for(let i=0;i<7;i++)p.box(i<n?'#c2cfac':'#778a74',238+i*18,218-i*1.8,12,6+i*1.8,2)
}
export function drawSet66(p,s,t,loud){
 p.box(ink,56,51,359,207,11);p.box('#51615d',63,58,345,190,8)
 p.box('#2d423d',...viewport)
 p.mask(screenCut,()=>{
  if(s.screenOn){if(s.channel===1)news(p,t);else sports(p,t)}
  else {p.box(p.grad(72,63,404,245,'#394d47','#293c37'),...viewport);p.fill('#3d514b','M89 62h44l-35 182H67Z')}
  if(s.screenOn&&loud)volume(p,s.level)
  if(s.screenOn){p.box('#435950',357,70,37,23,4);word(p,'0'+s.channel,375,82,15,ivory)}
 })
 p.oval(s.screenOn?'#b7c9a0':clay,390,252,3.4)
 p.line(ink,8,'M238 258v11m-26 2h52')
}
function handRemote(p,s){
 p.line(deck,43,'M611 304q-30 5-60-31')
 p.line(skin,33,'M553 277q-23-10-31-55l-17-30')
 p.oval(light,536,241,22,46,-.45)
 p.line(light,12,'M546 246q-7-36-21-61m18 74q-6-16-11-27')
 p.box('#a4a98788',467,175,77,124,15)
 p.box(ink,473,160,72,128,13);p.box('#4e6765',479,166,59,115,10)
 p.oval(s.active&&s.key==='power'?ivory:clay,501,182,8)
 p.line(ink,1.2,'M500 177v5m-3-2a4 4 0 1 0 7 0')
 p.oval('#a9b6a3',506,207,14);p.oval(dark,506,207,8)
 p.box('#8fa695',490,219,19,45,5);p.box('#8fa695',517,219,16,45,5)
 p.line(ink,1.2,'M494 225l4-3 5 3m-9 26 4 3 5-3m18-14h9m-4-4v8m-5 9h9')
 const [x,y]=s.thumb
 p.line(light,19,`M558 249Q550 224 ${x} ${y}`)
 p.oval(light,x,y,8,5,-.46)
 p.line('#a47d67',1.05,`M${x-2} ${y-3}l5-1`)
 if(s.active)p.line('#f0dec0',2,`M${s.center[0]-13} ${s.center[1]-3}h-7m9-6-5-5`)
}
const texts={
 'change channel':['Program 01','Program 02 on the same screen'],
 'turn off':['The program is playing','The screen goes dark'],
 'turn on':['The screen is dark','The program comes into view'],
 'turn up the volume':['Two bars to start','Each press adds one bar'],
}
function draw(p,t,k){
 const s=televisionPose66(t,k)
 livingRoom(p);drawSet66(p,s,t,k==='turn up the volume');handRemote(p,s)
 p.box('#e7e3cd',0,342,W,42)
 word(p,texts[k][s.pressCount?1:0],304,365,22)
}
export const television66Motion=Object.freeze({
 'change channel':{id:'television66-channel',duration:4.30,poster:1.36,draw:(p,t)=>draw(p,t,'change channel')},
 'turn off':{id:'television66-off',duration:4.03,poster:1.28,draw:(p,t)=>draw(p,t,'turn off')},
 'turn on':{id:'television66-on',duration:4.03,poster:1.28,draw:(p,t)=>draw(p,t,'turn on')},
 'turn up the volume':{id:'television66-volume',duration:4.61,poster:2.44,draw:(p,t)=>draw(p,t,'turn up the volume')},
})
