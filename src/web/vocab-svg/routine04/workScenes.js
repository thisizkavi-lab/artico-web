import { TAU, PI, ink, clip01, ease, mix, sin, cos, turn } from './ink.js'

const skin='#e3a67e',hair='#513b48',coat='#4f8279',teal='#78a097'
const trouser='#4c535e',sock='#7f554d',wood='#9b715c',brass='#dca972'
const beat=(t,a,b)=>ease((t-a)/(b-a))
const through=(t,a,b)=>clip01((t-a)/(b-a))
const point=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)]

function room(p,school=false){
  const {box,line,oval,grad,fill}=p
  box(grad(0,0,608,384,school?'#e5dfbe':'#dedfcb',school?'#c7d5bd':'#e6cdb3'),0,0,608,384)
  box(grad(0,299,0,384,'#b7ab92','#a58e7c'),0,304,608,80)
  line('#a39180',3,'M0 304H608')
  line('#c6b49a',2,'M5 345H603M47 384L173 304M310 384L329 304M546 384L482 304')
  if(!school){
    box('#8ba9a1',52,32,125,102,7)
    box(grad(0,36,0,129,'#a7bdb8','#f0d3a1'),57,36,115,92,3)
    fill('#8ca8a0','M57 110Q100 75 136 102T172 99V128H57Z')
    line('#e0c6a1',4,'M108 36v92M57 93h114')
    box(wood,48,126,137,8,3)
    fill('#eec29772','M61 132H172L350 304H219Z')
    oval('#7562572c',304,336,200,25)
  }
}

function clock(p,x,y,minute,hour=9){
  const {line,oval}=p
  oval('#837266',x,y,36);oval('#f5e9ca',x,y,32)
  for(let h=0;h<12;h++){
    const a=h*TAU/12
    line('#6f6560',h%3===0?2.6:1.2,`M${x+cos(a)*24} ${y+sin(a)*24}L${x+cos(a)*28} ${y+sin(a)*28}`)
  }
  const hp=turn([x,y],(hour*30+minute/2)*PI/180,0,-15)
  const mp=turn([x,y],minute*TAU/60,0,-23)
  line('#625961',3,`M${x} ${y}L${hp}`)
  line('#865748',2.6,`M${x} ${y}L${mp}`)
  oval('#674d4e',x,y,3.2)
}

function profile(p,x,y,a=0,skinColor=skin,hairColor=hair){
  const {group,line,fill,oval,grad}=p
  group(x,y,a,()=>{
    fill(grad(-22,-25,29,37,skinColor,'#bd8065'),'M-26-7Q-31-34-6-36Q18-43 24-18L24-10L35 5Q35 9 26 9Q24 28 7 32Q-16 40-26 15Z')
    fill(hairColor,'M-25 8Q-39-7-30-27Q-23-44-1-45Q22-44 25-23Q13-26 4-27Q-9-37-13-20Q-11-7-25 8Z')
    line('#755265',2.2,'M-29-20Q-20-36-7-37M1-38Q11-39 19-29')
    oval(skinColor,-23,4,7,10)
    line('#946651',1.9,'M-25 2q5-4 6 5')
    line('#524447',2.2,'M10-11q5-5 11-1M19 16q4 2 7-1')
    oval('#4a4248',17,-5,2.5,3.3)
  })
}

function arm(p,shoulder,hand,col=coat){
  const {line,oval}=p
  const elbow=[mix(shoulder[0],hand[0],.47)-3,mix(shoulder[1],hand[1],.48)+18]
  const d=`M${shoulder}Q${elbow} ${hand}`
  line('#525063',17,d);line(col,12,d)
  const wrist=point(elbow,hand,.76)
  line(skin,7.2,`M${wrist}L${hand}`)
  oval(skin,...hand,7,5.6)
}

export function officePose(t,starting){
  const a=starting?beat(t,.49,1.58):1-beat(t,1.75,2.92)
  const hinge=[414,254], angle=a*1.31, tip=turn(hinge,angle,-112,0)
  const handMix=starting?beat(t,1.58,1.94):1-beat(t,1.29,1.75)
  const atKeys=starting?through(t,1.99,3.8):1-through(t,.95,1.32)
  const typing=atKeys>.02?sin(t*TAU*4.5)*2.7:0
  const hands=[[352+typing*.65,246+typing],[323-typing*.45,248-typing]]
  const contact=point(tip,hands[0],handMix)
  const other=point([309,252],hands[1],handMix)
  return {a,angle,hinge,tip,handMix,contact,other,typing}
}

function laptop(p,{a,hinge,tip}){
  const {fill,line,box,oval}=p
  box('#473f54',293,250,125,10,4)
  if(a>.06){
    const top=`M${tip}h30L437 248H407Z`
    fill('#44485b',top)
    fill('#7f9e99',`M${tip[0]+5} ${tip[1]+5}h21L429 244H410Z`)
    line('#b6d0ae',2,`M${tip[0]+8} ${tip[1]+12}l19 1M${tip[0]+12} ${tip[1]+20}l17 1`)
    box('#6d6873',302,247,81,4,2)
    for(let i=0;i<11;i++)oval('#bfaba2',309+i*6,249,1.4,.7)
  }else line('#8f7f7a',3.3,`M${tip[0]} 252L${hinge[0]} 252`)
}

function deskScene(p,t,starting){
  const {fill,line,box,oval,fade}=p
  room(p)
  clock(p,488,77,starting?0:4,starting?9:5)
  const pose=officePose(t,starting)
  box('#707d77',158,190,51,111,13);box('#9cb1a0',166,198,42,86,11)
  line('#766158',8,'M180 284L170 336M220 285L229 336')
  fill(trouser,'M219 255Q254 251 280 265L291 314L273 321L251 289H208Z')
  fill(sock,'M267 318Q274 313 285 316L302 322Q307 327 302 333H268Z')
  fill(coat,'M193 258Q198 212 207 193Q216 177 240 174Q265 180 278 213L277 263Q242 274 193 258Z')
  fill(teal,'M213 183Q228 179 244 187L241 202Q226 194 212 203Z')
  profile(p,245,147,starting?.075*pose.a:.04)
  arm(p,[234,200],pose.other,'#5d9383')
  box(wood,121,263,394,24,5);box('#bd9475',114,255,411,13,5)
  line('#866150',8,'M134 284L129 338M502 284L506 337')
  laptop(p,pose)
  arm(p,[263,203],pose.contact)
  box('#c77c57',452,229,21,25,5);oval('#e7bb91',462,229,10,3)
  line('#ae785b',2,'M474 234q13 2 0 13')
  box('#a99583',469,252,32,4,2)
  // The short low-contrast interval hides the loop reset, not any teaching action.
  fade(starting?beat(t,4.12,4.48):beat(t,3.4,3.76),()=>box('#e9dfca',0,0,608,384))
  fade(1-beat(t,0,.18),()=>box('#e9dfca',0,0,608,384))
}

function folio(p,x,y,scale=1){
  const {line,fill,box,group}=p
  group(x,y,0,()=>{
    line('#60504d',4,'M-11 5V3Q-10-8 0-8Q11-8 12 4V6')
    box('#645454',-26,4,53,34,6);box('#997151',-26,1,53,21,5)
    fill('#c29968','M-24 11q25 8 50 0v3q-23 10-50 0z')
    box('#d9ac72',-4,18,8,7,2)
  },scale)
}

// Ground contact derived in world coordinates. Each stance foot stays fixed.
export function shoeAt(progress,startX,phase,ground=337){
  const advance=40
  const next=progress/advance+phase,step=Math.floor(next),q=next-step
  const origin=startX+(step-phase)*advance
  const swing=through(q,.58,1)
  return [origin + advance * ease(swing),ground-16*sin(PI*swing)]
}

function walkPerson(p,x,progress,hand,targetY=337,lean=0,bag=false){
  const {line,fill,oval,group}=p
  const hip=[x,targetY-77]
  for(const [phase,col] of [[.5,'#6c6670'],[0,trouser]]){
    const shoe=shoeAt(progress,x-progress,phase,targetY)
    const knee=[mix(hip[0],shoe[0],.48)+5,mix(hip[1],shoe[1],.49)]
    line(col,16,`M${hip}L${knee}L${shoe[0]} ${shoe[1]-5}`)
    fill(sock,`M${shoe[0]-8} ${shoe[1]-9}q5-4 10 1q18 0 19 6q-10 5-28 2Z`)
  }
  group(x,hip[1],lean,()=>{
    fill(coat,'M-19-12Q-24-35-12-69Q-5-81 10-76Q26-65 25-45L22-11Q4 1-19-12Z')
    line(teal,3,'M-16-52Q-4-63 10-63M-16-48Q-2-57 11-58')
    profile(p,3,-95,.03)
  })
  if(bag)folio(p,...hand,.88)
  arm(p,[x+10,hip[1]-58],hand)
}

export function leavingPose(t){
  const travel=368*through(t,1.18,3.7)
  const x=236+travel
  const hand=point([255,238],[275,260],beat(t,.35,.78))
  const lifted=beat(t,.81,1.17)
  hand[0]+=travel
  hand[1]-=22*lifted
  if(travel>0)hand[1]+=sin(travel/40*TAU)*2.3
  return {x,travel,hand,attached:t>=.78}
}

function exitScene(p,t){
  const {box,fill,line,mask,fade}=p
  room(p)
  const pose=leavingPose(t)
  box('#6e6660',467,73,103,231,6);box('#a3ad97',478,80,82,225,2)
  fill('#ead2a2','M479 80H559V302H479Z')
  fill('#b6b398','M479 203H559V302H479Z')
  line('#877368',3,'M479 302H563')
  box('#726667',112,251,114,17,4);box('#b98d6b',107,245,125,10,4)
  line(wood,8,'M120 267v62M220 266l7 62')
  box('#995745',251,299,52,11,4)
  box('#9b8476',247,266,57,35,3)
  if(!pose.attached)folio(p,275,260,.88)
  mask('M0 0H548V80H552V304H548V384H0Z',()=>walkPerson(p,pose.x,pose.travel,pose.hand,337,.05,pose.attached))
  box('#7d7467',551,78,8,228,2)
  fade(beat(t,3.78,4.04),()=>box('#e9dfca',0,0,608,384))
  fade(1-beat(t,0,.18),()=>box('#e9dfca',0,0,608,384))
}

export function latePose(t){
  const travel=128*through(t,1.32,2.86)
  return {minute:12*beat(t,.46,1.28),travel,x:534-travel,look:beat(t,2.72,3.35),writing:beat(t,.12,.58)}
}

function lateScene(p,t){
  const {box,fill,line,oval,group,fade,mask}=p
  room(p,true)
  box('#8d745b',42,58,246,130,3);box('#5d8076',49,65,232,117,2)
  line('#cabba0',4,'M66 169H258')
  const pose=latePose(t)
  const chalk=[162+36*pose.writing,112-18*pose.writing]
  if(pose.writing>.05)line('#eeeece',3,`M162 112L${chalk}`)
  line('#c2c4ac',2,'M72 89h37m-37 12h23m-23 12h31m-31 12h45')
  clock(p,380,63,pose.minute)
  box('#716258',480,82,97,222,4);box('#9fa488',488,89,80,216,4)
  box('#d2c29a',492,91,72,204,4);fill('#d3aa7d','M488 90L526 99V295L488 305Z')
  oval('#726152',518,198,4,7)
  fill('#a66e5c','M123 275Q126 221 134 186Q156 165 178 190L184 273Z')
  profile(p,151,154,-.05,'#c68a68','#4a4147')
  arm(p,[168,202],[chalk[0],chalk[1]+6],'#a66e5c')
  box('#e4d7b1',chalk[0]-2,chalk[1]-1,4,8,2)
  for(const [x,y,c] of [[105,305,'#b17860'],[219,327,'#6a8781']]){
    fill(c,`M${x-37} ${y+16}q3-35 37-36q33-1 37 35Z`)
    oval(c==='#b17860'?'#bf886a':'#bd9273',x,y-38,24,28)
    fill(hair,`M${x-22} ${y-37}q-9-32 15-32q27-9 31 30q-15-9-46 2Z`)
    box(wood,x-42,y,87,12,4);box('#927360',x-34,y+10,6,26,2);box('#927360',x+30,y+10,5,26,2)
  }
  if(t>1.13){
    const leftX=pose.x
    mask('M0 86H556V304H608V384H0Z',()=>{
      group(leftX,0,0,()=>group(0,0,0,()=>walkPerson(p,0,pose.travel,[21,252],339,-.04-.13*pose.look,true),-1,1))
    })
  }
  fade(beat(t,4.08,4.38),()=>box('#e4debc',0,0,608,384))
  fade(1-beat(t,0,.18),()=>box('#e4debc',0,0,608,384))
}

export const officeScenes={
  late:{id:'arrive-late-class',draw:lateScene,duration:4.4,poster:2.96},
  start:{id:'start-work',draw:(p,t)=>deskScene(p,t,true),duration:4.5,poster:1.27},
  finish:{id:'finish-work',draw:(p,t)=>deskScene(p,t,false),duration:3.8,poster:2.21},
  leave:{id:'leave-work',draw:exitScene,duration:4.1,poster:2.43},
}
