import {W,H,ease,mix} from '../routine04/ink.js'

const paper='#e8dfcb',ink='#44544e',skin='#be8e70',soft='#d4a283',hair='#554a4b',green='#6e8b81'
const groups=[.51,2.30],long=1.18
const shape=[
 [0,13,2,0],[.11,9,7,2],[.27,16,15,7],[.43,14,7,4],
 [.55,12,1.8,0],[.70,10,9,6],[.84,11,10,7],[.96,15,4,3],[1,13,2,0],
]
export function repeatedMouthPose(t){
 const hit=groups.findIndex(s=>t>=s&&t<s+long)
 const f=hit<0?0:(t-groups[hit])/long
 let i=shape.findIndex(row=>row[0]>=f)
 if(i<1)i=1
 const start=shape[i-1],end=shape[i],z=ease((f-start[0])/(end[0]-start[0]))
 const [width,spread,jaw]=start.slice(1).map((v,j)=>mix(v,end[j+1],z))
 const spoken=groups.filter(s=>t>=s+long).length
 return {word:'One more.',utterance:hit+1,width,spread,jaw,spoken,pause:hit<0&&spoken===1}
}
function wave(p,cx,cy,level,color){
 const {line}=p
 const l=[5,11,17,9,0,9,16,11,6]
 for(const [i,h] of l.entries()){
  const x=cx+i*9
  line(color,2.4,`M${x} ${cy-h*level}v${h*level*2}`)
 }
}
function record(p,row,{word},active,show){
 const y=75+row*126
 p.box(active?'#8fa79a':'#c3bd9f',329,y,236,92,13)
 p.box('#ece0c4',335,y+6,224,80,10)
 p.oval('#738b7e',359,y+26,13)
 p.c.font='700 13px system-ui';p.c.textAlign='center';p.c.fillStyle='#f8f2da';p.c.fillText(String(row+1),359,y+31)
 if(show||active){
   p.c.textAlign='left';p.c.font='700 23px system-ui';p.c.fillStyle=ink;p.c.fillText(word,382,y+33)
   wave(p,393,y+60,1,active?'#698d7e':'#9a9b80')
 } else {
   p.line('#b4aa8d',2,'M381 '+(y+27)+'h113m-113 18h84')
 }
}
function portrait(p,f){
 const {box,fill,oval,line,grad,group}=p
 box(grad(0,0,W,H,paper,'#e7d7b8'),0,0,W,H)
 box('#bda884',0,309,W,75)
 line('#a48e6c',2,'M0 310h608m-608 47h608')
 oval('#88745956',155,342,110,14)
 box('#a4aa92',29,68,85,91,7);line('#d4d0ad',2.8,'M71 70v86m-40-43h82')
 fill(green,'M45 332q18-66 56-89 29-18 81-18 61 12 89 106-79 24-226 1Z')
 line('#8fa394',2.6,'M83 288q32-20 69-21')
 fill('#976b56','M133 196h55l2 44q-30 22-60 1Z')
 fill(skin,`M114 132q2-57 42-64 58-7 71 50l-2 23q23 14 4 26l-2 14q-1 ${30+f.jaw*.8}-32 ${37+f.jaw} -57 5-76-54Z`)
 oval(skin,120,148,17,22,.09);line('#9a6f5b',2.1,'M113 147q6-13 11-1l-6 7')
 fill(hair,'M114 148q-24-22-14-53 14-42 52-45 52-6 73 34 4 8 5 19-50 6-76-29-8 19-27 42-3 14-7 26Z')
 line(ink,3.4,'M195 122q9-3 15 0m-13 11h7')
 oval(soft,199,152,14,7,.20)
 const lipX=220,lipY=173
 const w=f.width,h=f.spread
 group(lipX,lipY,0,()=>{
   const outline=`M${-w} 1q${w*.62} ${-h*.55} ${w} ${-h*.53}t${w} ${h*.53}q-${w*.68} ${h} -${w} ${h*.9}T${-w} 1Z`
   fill(h>3?'#563e3e':'#885d50',outline)
   line('#8f6151',1.8,`M${-w} 0Q0 ${-h*.68} ${w} 1`)
   if(h>9)fill('#ead5bd',`M${-w*.55} 0q${w*.6} ${-h*.34} ${w*1.07} 0V3q-${w*.6} -2 -${w*1.08} 0Z`)
 })
 record(p,0,f,f.utterance===1,f.spoken>=1)
 record(p,1,f,f.utterance===2,f.spoken>=2)
}
export const language25Repeat={
 id:'same-sentence-twice-with-pause',duration:4.49,poster:3.72,
 draw(p,t){
  portrait(p,repeatedMouthPose(t))
  p.fade((1-ease(t/.17)+ease((t-4.13)/.27))*.92,()=>p.box(paper,0,0,W,H))
 },
}
