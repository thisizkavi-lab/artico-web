import {W,H,PI,sin,cos,clip01,ease,mix,turn} from '../routine04/ink.js'
const ink='#455a50',deep='#607c70',blue='#79929a',moss='#86a28c',wood='#ba9f81',stone='#d9e0cc',paper='#ede7d1',
 skin='#c59878',light='#d4ac8a',clay='#a67560',scab='#8a5e4f'
export const heal69Marks=Object.freeze([.49,1.74,3.10])
export function healPose69(t){
 const frac=ease((t-.55)/2.93)
 return {frac,opacity:(1-frac)**1.2,length:1-.36*frac,phase:t<1.35?0:t<3.09?1:2}
}
const hip=[345,244],supportY=265
export function recline69(t){
 const lower=ease((t-.74)/1.63),rotation=-PI/2*lower
 const lift1=ease((t-1.04)/1.08),lift2=ease((t-1.20)/1.09)
 const head=turn(hip,rotation,-7,-158)
 const touch=ease((lower-.86)/.14)
 const brace=ease((t-.70)/.48)*(1-ease((t-1.82)/.57))
 const shoulder=turn(hip,rotation,-15,-88),relaxed=turn(hip,rotation,-26,-27)
 const hand=[mix(relaxed[0],309,brace),mix(relaxed[1],276,brace)]
 const elbow=[mix(shoulder[0]-13,308,brace),mix(shoulder[1]+32,235,brace)]
 return {rotation,head,hip,lower,touch,brace,shoulder,hand,elbow,pillowTop:supportY+6*touch,knees:[[mix(374,401,lift1),mix(278,251,lift1)],[mix(389,419,lift2),mix(285,253,lift2)]],heels:[[mix(389,519,lift1),mix(324,260,lift1)],[mix(426,539,lift2),mix(325,263,lift2)]]}
}
function word(p,t,x,y,size=20,weight=645){
 const c=p.c;c.font=weight+' '+size+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillStyle=ink;c.fillText(t,x,y)
}
function levels(p,labels,j){
 p.box('#e9e3c9',0,328,W,56)
 labels.forEach((x,i)=>{
  let cx=120+i*183
  p.box(i===j?'#c7d4bb':'#e1e2cb',cx-78,341,156,31,6)
  word(p,x,cx,357,17,i===j?700:540)
 })
}
function heal(p,t){
 const s=healPose69(t)
 p.box(p.grad(0,0,W,H,'#e9ead7','#d1ddc8'),0,0,W,H)
 p.box('#dee5cf',37,39,534,235,11)
 p.oval('#b6bea38a',306,248,223,23)
 p.fill(light,'M52 159q42-24 109-22l302 15q65 3 86 57 9 31-25 43l-330-6q-85-3-142-38-19-12 0-49Z')
 p.line(clay,2,'M52 159q42-24 109-22l302 15q65 3 86 57 9 31-25 43l-330-6q-85-3-142-38-19-12 0-49Z')
 for(const [x,y,r] of [[174,191,1.5],[199,220,1.7],[376,164,1.7],[420,209,2.4],[484,205,1.8],[145,222,1.6]])p.oval('#b18267',x,y,r)
 p.group(307,202,-.21,()=>p.fade(s.opacity,()=>{
  p.oval('#c59079',0,2,83*s.length,13)
  p.line(scab,3.1,`M${-74*s.length} -2q${57*s.length} -3 ${98*s.length} 4t${51*s.length} 1`)
  p.line(clay,1.3,`M${-55*s.length} 0q${55*s.length} -2 ${106*s.length} 4`)
 }))
 levels(p,['Small scratch','Mark fades','Skin is clear'],s.phase)
}
function bed(p,s){
 p.box(p.grad(0,0,W,H,'#e9e8d5','#d6dfc9'),0,0,W,H)
 p.box('#e3e8d0',72,46,116,109,6)
 p.line('#aebda9',3,'M127 50v102m-54-56h114')
 p.box('#c8b79b',0,289,W,40)
 p.line('#ada084',2,'M0 316h608')
 p.fill(wood,'M89 158h17v134H89Zm0 114h463v24H89Z')
 p.line(ink,3.4,'M92 297v25m450-26v26')
 p.box('#e9e5cd',100,277,446,13,6)
 p.box('#a0b6a5',101,285,447,11,3)
 p.fill(paper,`M134 279Q140 ${s.pillowTop+2} 169 ${s.pillowTop}Q190 ${s.pillowTop-3} 217 ${s.pillowTop+1}Q226 ${s.pillowTop+5} 230 278Z`)
 p.line('#a3aa8e',1.65,`M134 279Q140 ${s.pillowTop+2} 169 ${s.pillowTop}Q190 ${s.pillowTop-3} 217 ${s.pillowTop+1}Q226 ${s.pillowTop+5} 230 278Z`)
}
function actor(p,s){
 const [x,y]=s.hip
 p.oval('#a6ab926a',351,276,215,12)
 p.line('#718b92',17,`M${s.shoulder.join(' ')}L${s.elbow.join(' ')}`)
 p.line(skin,12,`M${s.elbow.join(' ')}L${s.hand.join(' ')}`)
 p.oval(skin,...s.hand,9,5,-.2)
 for(let i=0;i<2;i++){
  const [kx,ky]=s.knees[i],[hx,hy]=s.heels[i]
  p.line(i?'#6b8678':deep,24,`M${x+i*6} ${y+i*5}Q${(x+kx)/2} ${(y+ky)/2} ${kx} ${ky}L${hx} ${hy-4}`)
  p.line('#546e62',9,`M${hx-2} ${hy-4}l18 ${s.lower> .5?-.5:3}`)
 }
 p.group(x,y,s.rotation,()=>{
  p.fill(blue,'M-27 9l3-91q8-28 27-31 22 1 31 26l5 96Z')
  p.line('#aabbb0',2.4,'M2-103 13-65 14-7')
  p.fill(skin,'M-9-111v-26H8v25q-7 9-17 1Z')
  p.oval(light,-7,-158,21,28)
  p.fill(ink,'M-28-153q-5-31 15-37 18-4 29 16l1 11-8-3-4-8q-10 10-24 10Z')
  p.line(ink,1.4,'M-15-157h3m10 0h3m-9 13 5-1')
  p.line(blue,17,'M23-90q12 34 11 54')
  p.line(light,13,'M35-38l-3 23')
  p.oval(light,31,-11,8,11,-.20)
 })
}
function lie(p,t){
 const s=recline69(t);bed(p,s);actor(p,s)
 levels(p,['Sits on the bed','Lowers the body','Head on the pillow'],s.lower<.08?0:s.lower<.94?1:2)
}
export const medicine69Motion=Object.freeze({
 heal:{id:'medicine69-heal',duration:4.42,poster:1.81,draw:heal},
 'lie down':{id:'medicine69-lie',duration:4.70,poster:2.72,draw:lie},
})
