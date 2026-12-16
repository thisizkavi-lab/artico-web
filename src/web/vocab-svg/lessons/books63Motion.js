import {W,H,PI,sin,cos,clip01,ease,mix} from '../routine04/ink.js'
const ink='#475952',stone='#e3e8d8',cream='#efe9cf',white='#eee9d4',paper='#e8e4cf',
 green='#819e90',cloth='#688e83',wood='#ba9d7d',skin='#c0977a',light='#d3ac8e',deep='#648078'
const spineX=304,spineTop=76,spineFoot=313,starts=[.59,1.24,1.88,2.53,3.18],turnTime=.50
export const books63Turns=Object.freeze([...starts])
export function reading63Pose(t){
 const done=starts.filter(a=>t>a+turnTime).length
 const start=starts.find(a=>t>=a&&t<=a+turnTime)
 const phase=start===undefined?0:clip01((t-start)/turnTime)
 const angle=phase>0?PI*ease(clip01((phase-.12)/.88)):0
 const bow=sin(angle),index=start===undefined?-1:starts.indexOf(start)
 const r=213,outer=[spineX+r*cos(angle),spineFoot-18-52*bow],left=12+2*done,right=left+1
 const pressure=start===undefined?0:ease((.25-phase)/.25)
 const reach=start===undefined?0:ease(1-(phase-.28)/.4)
 return {done,phase,angle,bow,index,outer,left,right,active:start!==undefined,
  leftSpine:[spineX,spineTop],footSpine:[spineX,spineFoot],
  leftHand:[96,284],thumb:[541-25*reach,306-14*reach-4*pressure],released:phase>.23}
}
const leftLeaf='M303 76Q233 63 99 98l8 200q100-13 196 15Z'
const rightLeaf='M305 76q87-13 219 24l-9 199q-114-14-210 14Z'
function beforePaper(p){
 p.box(p.grad(0,0,W,H,'#e9eadb','#d7ddc9'),0,0,W,H)
 p.box('#c7baa0',0,243,W,104)
 p.line('#b4ab92',2,'M0 276h608m-608 44h608')
 p.box('#e5e5ce',31,62,50,118,3)
 p.line('#b7c5ab',2,'M37 78h37m-38 8h24m-24 10h35')
 p.oval('#b5bda07a',307,310,234,26)
 p.fill(cloth,'M292 66q-97-14-207 22l7 225Q191 296 300 325q109-27 228-8l9-226Q406 46 314 66Z')
 p.line(ink,2.15,'M292 66q-97-14-207 22l7 225Q191 296 300 325q109-27 228-8l9-226Q406 46 314 66Z')
 p.fill(paper,'M303 82Q213 54 97 95l5 212q100-10 198 15 94-26 218-15l12-210Q391 54 305 82Z')
 p.fill(white,leftLeaf);p.fill(cream,rightLeaf)
 p.line('#b1ae95',1.25,leftLeaf);p.line('#b3ae93',1.25,rightLeaf)
 p.line('#9da892',1.8,'M303 83v231')
 p.line('#c7bfa2',1.5,'M105 303q122-11 197 14 89-23 214-14')
}
function code(s){return [9,12,17,14,15,12,16,9,15,12][s%10]}
function textLines(p,left,count){
 for(let j=0;j<10;j++){
  const a=left?126:326,w=code(j+count)*9,y=120+j*14+(left?Math.cos(j*.15)*2:Math.sin(j*.3)*4)
  p.line(j===0?'#819789':'#b5bda8',j===0?2.7:1.7,`M${a} ${y}q${w*.55} -5 ${w} 0`)
 }
 p.line('#c2bea5',1.25,left?'M124 270h140':'M332 273h141')
}
function movingPaper(p,s){
 const a=s.angle,b=s.bow,dx=213*cos(a),edge=s.outer[0],et=spineTop+23-52*b
 const bottom=s.outer[1],shape=`M305 ${spineTop}Q${mix(305,edge,.57)} ${spineTop-17*b} ${edge} ${et}
  Q${edge-15*b} ${mix(et,bottom,.52)} ${edge-4*b} ${bottom}Q${mix(305,edge,.57)} ${spineFoot-14*b} 305 ${spineFoot}Z`
 p.fade(.30*b,()=>p.fill('#8b9d81',`M310 ${spineTop+5} Q${edge} ${et+23} ${edge+23} ${bottom+15}l${-dx} 18Z`))
 p.fill(a<PI/2?'#f2ebd4':'#e7e5ce',shape);p.line('#a2a588',1.85,shape)
 if(Math.abs(dx)>14)p.mask(shape,()=>{
  for(let i=0;i<10;i++){
   const frac=.17+i*.069,y=mix(spineTop,spineFoot,frac),yy=mix(et,bottom,frac)
   const L=.86-(code(i+s.index)%6)*.05
   p.line('#aab4a0',1.6,`M${305+dx*.11} ${y-7*b}Q${305+dx*.44} ${(y+yy)/2-16*b} ${305+dx*L} ${mix(y,yy,L)}`)
  }
 })
}
function number(p,txt,x,y){
 const c=p.c;c.font='570 18px system-ui,sans-serif';c.fillStyle='#788f80';c.textAlign='center';c.textBaseline='middle';c.fillText(String(txt),x,y)
}
function hands(p,s){
 p.line(cloth,40,'M-6 319q34-12 52-32')
 p.line(light,28,'M43 290l37-12')
 p.oval(skin,...s.leftHand,19,13,-.19)
 p.line(light,8.3,'M78 270q15-11 22-4l12 11m-22 7q12-8 23-7')
 p.line(cloth,41,'M608 320q-25-4-43-16')
 p.line(light,28,'M567 304q-11-6-21-8')
 p.oval(skin,545,297,19,12,.26)
 p.line(light,8.5,`M547 296q-9-5 ${s.thumb.join(' ')}`)
 p.line('#a17b67',1.15,`M${s.thumb[0]+2} ${s.thumb[1]-2}l6-1`)
}
function draw(p,t){
 const s=reading63Pose(t)
 beforePaper(p)
 textLines(p,true,s.left)
 textLines(p,false,s.right+2*(s.active?1:0))
 number(p,s.left,254,282);number(p,s.right+2*(s.active&&s.angle>1.45?1:0),465,283)
 if(s.active&&s.phase>0)movingPaper(p,s)
 hands(p,s)
 p.box('#e7dec0',0,344,W,40)
 const c=p.c;c.fillStyle=ink;c.font='650 23px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle'
 c.fillText(s.active&&!s.released?'The thumb catches the next page':s.done>=5?'Several pages have passed without stopping':'The thumb releases pages in quick succession',304,364)
}
export const books63Motion=Object.freeze({
 'flick through':{id:'books63-flick',duration:4.79,poster:1.01,draw},
 'flip through':{id:'books63-flip',duration:4.79,poster:1.01,draw},
})
