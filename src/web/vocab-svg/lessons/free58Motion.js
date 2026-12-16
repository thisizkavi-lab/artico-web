import {W,H,PI,sin,cos,mix,ease,clip01} from '../routine04/ink.js'
const ink='#4a554a',stone='#e8e6d7',shelf='#d3c8ad',sun='#f2ebcd',leaf='#829587',teal='#658c7f',
 woods='#ac8f72',clay='#b78061',shadow='#946951',glow='#dcaa87',yarn='#7f5966',knit='#a57985',knitLight='#bf95a0',
 skin='#b48569',lightSkin='#d0a88c',heavy='#535c62',needle='#657d83',red='#9a5861',cloth='#a9bba9'
const span=(t,a,b)=>ease((t-a)/(b-a))
const lerp2=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]
const ellipseAt=(x,y,r,s,a)=>[x+r*cos(a),y+s*sin(a)]
export function pottery58Pose(t){
 const open=span(t,.66,1.59),raise=span(t,1.56,3.78),release=span(t,4.1,4.58)
 const top=248-96*raise-12*open,rim=44-9*open+7*raise
 return {top,rim,open,raise,release,spin:t*PI*2*.9,wheel:[306,307],base:292,
  inside:[306+rim-13,top+18+13*(1-raise)],outside:[306+rim+13,top+19+13*(1-raise)]}
}
const knitStart=[.38,1.87,3.36]
export function knit58Pose(t){
 const i=Math.min(2,Math.max(0,knitStart.findLastIndex(a=>a<=t)))
 const start=knitStart[i],u=clip01((t-start)/1.27)
 const insert=span(u,.05,.34),wrap=span(u,.34,.57),pull=span(u,.58,.79),slip=span(u,.79,.97)
 const center=[280+12*i,182-3*i],gripL=[145,238],gripR=[422,241]
 const needleL=[center[0]+43-22*slip,center[1]-22+9*slip]
 const needleR=lerp2([center[0]+58,center[1]+12],lerp2([center[0]-26,center[1]-21],[center[0]+19,center[1]+10],pull),insert)
 const active=lerp2(center,[needleR[0]+18,needleR[1]+9],pull)
 return {center,gripL,gripR,needleL,needleR,active,wrap,pull,slip,insert,u,i,finished:i+(slip>.99?1:0)}
}
const needleSteps=[.43,1.77,3.11]
export function sewing58Pose(t){
 const i=Math.min(2,Math.max(0,needleSteps.findLastIndex(a=>a<=t))),phase=clip01((t-needleSteps[i])/1.19)
 const entry=[203+72*i,256],exit=[242+72*i,256]
 const down=span(phase,.03,.31),under=span(phase,.31,.57),pull=span(phase,.58,.98)
 const tip=[mix(mix(entry[0]-6,entry[0],down),exit[0],under),mix(mix(196,272,down),180,span(phase,.58,.93))]
 const angle=1.14-.34*under-.26*pull
 const eye=[tip[0]-53*cos(angle),tip[1]-53*sin(angle)]
 return {i,phase,pull,entry,exit,tip,eye,angle,settled:phase>.99,
  slack:64*(1-pull),finished:i+(phase>.99?1:0)}
}
function desk(p,{sew=false,wet=false}={}){
 p.box(p.grad(0,0,0,H,'#efead9','#dfdccb'),0,0,W,H)
 p.box('#dedfc9',29,38,111,97)
 p.box('#e8ebd5',36,45,97,83)
 p.line('#b5c1a8',2.4,'M84 46v80m-48-38h98')
 p.box(shelf,0,sew?284:290,W,94)
 p.line('#bea68a',2,`M0 ${sew?290:296}h608`)
 if(wet){
  p.oval('#c2ac8f',498,289,49,12)
  p.fill('#a1b0a3','M461 257h74q-3 30-14 34h-45q-10-8-15-34Z')
  p.oval('#869d94',497,257,36,8)
 }
}
function caption(p,title){
 p.box('#e7dec3',0,345,W,39)
 const c=p.c;c.fillStyle=ink;c.font='660 25px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(title,304,365)
}
function fingers(p,x,y,a,shade=lightSkin){
 p.group(x,y,a,()=>{
  p.oval(shade,0,0,18,12)
  p.line(shade,8,'M-2-4q15-4 28 3 4 4-1 7l-13-1')
  p.line('#986e5c',1.3,'M10 2q9 1 14 1m-16-6 15 1')
 })
}
function forearm(p,from,via,to,sleeve=teal){
 p.line(sleeve,38,`M${from[0]} ${from[1]} Q${via[0]} ${via[1]} ${via[0]+(to[0]-via[0])*.48} ${via[1]+(to[1]-via[1])*.48}`)
 p.line(lightSkin,24,`M${via[0]+(to[0]-via[0])*.45} ${via[1]+(to[1]-via[1])*.45} L${to[0]} ${to[1]}`)
}
function pottery(p,t){
 const s=pottery58Pose(t),[cx,cy]=s.wheel,R=s.rim,B=s.base,y=s.top
 desk(p,{wet:true})
 // Shoulders behind the bench and their attached forearms, not floating tools.
 p.fill('#778d80','M158 242q9-58 43-90l48-21 86 11q43 5 82 77l-36 68H181Z')
 p.fill('#bcb199','M235 152q45 17 98 0l23 137H216Z')
 p.oval(skin,285,111,33,41);p.fill('#657166','M254 103q-3-42 29-46 39-6 43 41-30 0-48-15-9 25-24 20Z')
 p.oval(ink,270,107,3);p.oval(ink,302,106,3);p.line('#8d6758',1.35,'M281 128q9 4 16-1')
 p.box('#928e7d',252,304,111,34);p.oval('#b8b4a0',306,323,107,25);p.box('#a6a38e',198,302,216,15);p.oval('#bbc0ad',cx,cy-8,108,26)
 p.oval('#64797048',cx,cy-8,94,21)
 for(let i=0;i<10;i++)p.oval(i===2?'#8b7363':'#687f73',...ellipseAt(cx,cy-8,91,19,s.spin+i*PI/5),4.6,2.5)
 const [ix,iy]=s.inside,[ox,oy]=s.outside
 const surface=`M${cx-R} ${y}C${cx-R-14} ${y+22} ${cx-66} ${B-27} ${cx-46} ${B}Q${cx} ${B+17} ${cx+46} ${B}C${cx+64} ${B-25} ${cx+R+13} ${y+22} ${cx+R} ${y}Z`
 p.fill(p.grad(cx-R,y,cx+R,B,glow,clay),surface);p.line(shadow,2.3,surface)
 p.oval(glow,cx,y,R,13);p.oval(shadow,cx,y+.5,R*.65*Math.max(.12,s.open),8*Math.max(.08,s.open))
 if(s.open>.09){
  p.line('#8e6652',2,`M${cx-R*.65} ${y+2}q${R*.65} -11 ${1.3*R} -1`)
  for(let j=1;j<=3;j++){const yy=mix(y,B,j/(4+s.raise));p.line('#dfab89',2,`M${cx-R-6} ${yy}q${R} 14 ${2*R+13} 1`)}
 }
 const innerHand=[ix-17-29*s.release,iy-25-18*s.release],outerHand=[ox+18+28*s.release,oy+10-17*s.release]
 forearm(p,[211,183],[245,168],innerHand);fingers(p,...innerHand,.88)
 if(s.open>.18&&!s.release)p.line(lightSkin,7,`M${ix-1} ${iy-32}q9 12 1 32`)
 forearm(p,[366,184],[402,221],outerHand);fingers(p,...outerHand,PI+.28)
 if(s.open<.98)p.line(lightSkin,7,`M${innerHand[0]+12} ${innerHand[1]+4}L${cx+8} ${y+1}`)
 if(s.release>.8)p.line('#eee5c7',2,`M${cx-13} ${y-14}l0-6m21 7 6-5`)
 caption(p,s.release>.45?'A vessel keeps its new shape':s.raise>.13?'Hands draw up the walls as the wheel spins':'Hands open the soft clay on a spinning wheel')
}
function needleLine(p,start,tip,col){
 const d=`M${start.join(' ')} L${tip.join(' ')}`
 p.line(heavy,7.2,d);p.line(col,4.8,d);p.oval('#e2e9de',...tip,2.45)
}
function knitting(p,t){
 const s=knit58Pose(t),[x,y]=s.center
 desk(p)
 p.fill('#899b8a','M138 308q25-71 64-90 94-58 195 7 55 19 75 83Z')
 p.fill('#b18a8d',`M157 210q58 8 ${x-157} ${y-210} 55 41 142 29l-14 46q-85 63-188 21Z`)
 p.line('#785b6a',2,`M157 210q58 8 ${x-157} ${y-210} 55 41 142 29`)
 for(let r=0;r<3;r++)for(let i=0;i<9;i++){
  const lx=172+28*i,ly=218+r*13+(i>3?(i-3)*3:Math.max(0,3-i)*4)
  p.line((r+i)%3===0?'#e1b8b0':knitLight,2.5,`M${lx} ${ly}q10 16 18-1`)
 }
 for(let i=0;i<s.finished;i++){
  const peak=268+15*i
  p.line('#d8a7a9',3.2,`M${peak} 191q7 15 16 0`)
 }
 forearm(p,[104,239],[120,246],s.gripL);forearm(p,[495,268],[462,246],s.gripR)
 needleLine(p,[110,254],s.needleL,'#879b9b')
 needleLine(p,[456,257],s.needleR,'#8ca5a3')
 for(let j=0;j<6-s.finished;j++){
  const distance=42+j*16
  const u=(distance+18*s.slip)/Math.max(120,Math.hypot(s.needleL[0]-110,s.needleL[1]-254))
  const [lx,ly]=lerp2(s.needleL,[110,254],u)
  p.line(yarn,5,`M${lx-6} ${ly+12}q-12-17-1-23 11-6 17 6 5 7-6 14`)
 }
 for(let j=0;j<s.finished;j++){
  const u=.14+j*.085
  const [rx,ry]=lerp2(s.needleR,[456,257],u)
  p.line('#78545e',6,`M${rx-9} ${ry+9}q-6-11 3-18 10-3 13 6 0 8-6 14`)
 }
 const [ax,ay]=s.active
 p.line(red,4.25,`M489 293q-25-59-68-54-56 1-90-45Q${ax+24} ${ay-31} ${ax} ${ay+5}`)
 if(s.wrap>.04&&s.slip<.95)p.line(red,5.45,`M${ax-10} ${ay+9}q-13-16 1-23 17-5 18 9 0 8-11 13`)
 fingers(p,...s.gripL,-.37);fingers(p,...s.gripR,PI+.36)
 p.oval(knit,513,290,38,30);p.line('#d3a5a9',2.6,'M481 280q23 9 55 4m-57 7q30 12 56 4m-49 9q29 8 47 1')
 const title=s.wrap<.2?'A needle enters a loop':s.pull<.25?'The working yarn goes around the tip':s.slip<.93?'Draw a new loop through the old one':'The stitch transfers to the other needle'
 caption(p,title)
}
function sewing(p,t){
 const s=sewing58Pose(t),[x,y]=s.tip,[ex,ey]=s.eye
 desk(p,{sew:true})
 p.fill('#99ad9a','M107 293q55-65 229-62 94-2 178 23l-26 59q-114-18-168 7-106 21-203-7Z')
 p.line('#768d79',2,'M107 293q105 21 219 3 94-21 176-8m-342-45q117-20 252-9')
 p.fill('#c8caab','M137 240h317v39H137Z');p.line('#a4ac8b',2,'M137 240h317m-317 39h317')
 p.line('#a7a98e',1.9,'M156 256h11m61 0h11m61 0h11m61 0h11m61 0h11')
 forearm(p,[93,208],[130,239],[167,248]);fingers(p,171,249,.16)
 const hand=[ex-12*cos(s.angle),ey-12*sin(s.angle)]
 forearm(p,[500,147],[452,145],hand)
 for(let i=0;i<s.finished;i++){const X=203+72*i;p.line(red,5,`M${X-17} 255Q${X-5} 251 ${X+3} 256`);p.line('#c39a86',2,`M${X+3} 256h${34}`)}
 const last=[s.i===0?170:s.entry[0]-35,256]
 if(s.phase<.38) p.line(red,4,`M${last.join(' ')}Q${last[0]+12} ${147+s.slack*.17} ${ex} ${ey}`)
 else if(s.phase<.64) p.line(red,4,`M${last.join(' ')}Q${s.entry[0]-18} ${204+s.slack*.1} ${s.entry[0]} 256`)
 else p.line(red,4,`M${last.join(' ')}Q${last[0]+12} ${252-s.slack} ${s.entry[0]} 256M${s.exit[0]} 256Q${s.exit[0]+56} ${250-s.slack} ${ex} ${ey}`)
 const mask='M0 0H608V254H0Z'
 p.mask(mask,()=>{needleLine(p,s.eye,s.tip,'#a8bec0');p.oval('#f4ece0',ex,ey,2.1,2.5)})
 if(y>254&&s.phase<.67){
  p.line('#b6a788',2.4,`M${s.entry[0]-4} 256q14-10 24-1 10 9 18-1`)
  p.line('#637b7d',1.5,`M${x} 253v6`)
 }
 fingers(p,...hand,.41)
 caption(p,s.phase<.32?'A hand passes the needle through the cloth':s.phase<.63?'The needle passes beneath the fabric':'Pull the thread snug; the new stitch stays')
}
export const free58Motion=Object.freeze({
 'do pottery':{id:'free58-pottery',duration:5.05,poster:3.22,draw:pottery},
 knit:{id:'free58-knit',duration:4.95,poster:2.54,draw:knitting},
 sew:{id:'free58-sew',duration:4.84,poster:2.76,draw:sewing},
})
