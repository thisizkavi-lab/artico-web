import {ink,milk,TAU,PI,sin,cos,mod,mix,ease,turn} from './ink.js'

// A tracking shot. The ground moves exactly as fast as each planted shoe or paw.
export const speed=624/3.6
export function foot(time,period,base,floor,lift){
  const f=mod(time/period,1), half=period*speed/4
  if(f<.5)return [base+half-f*period*speed,floor,0]
  // Hermite swing with matching incoming/outgoing x velocities. Zero vertical impact.
  const s=2*f-1
  return [base+half*(-1-2*s+4*ease(s)),floor-lift*sin(PI*s)**2,sin(PI*s)]
}
export function knee([x,y],[u,v],a,b,sign=1){
  const dx=u-x,dy=v-y,d=Math.hypot(dx,dy)
  const m=(d*d+a*a-b*b)/(2*d),h=sign*Math.sqrt(Math.max(0,a*a-m*m))
  return [x+(m*dx+h*dy)/d,y+(m*dy-h*dx)/d]
}
export function stroll(t){
  const a=TAU*t/1.2,b=2*a, bob=3.5*cos(b)
  const hip=[187,206+bob]
  const shoes=[.6,0].map(dt=>foot(t+dt,1.2,187,320,26))
  const grip=[276-4*cos(a),176+bob+6*sin(a)]
  const dog=[424,280+3*cos(2*b)]
  const ring=[dog[0]+31,dog[1]-24]
  const feet=[.3,0,0,.3].map((dt,i)=>foot(t+dt,.6,dog[0]+(i%2?37:-38),326,13))
  return {a,b,bob,hip,shoes,grip,dog,ring,feet}
}

export function walk(p,t){
  const {box,fill,line,oval,group,grad,mask,star}=p
  const {a,b,bob,hip,shoes,grip,dog,ring,feet}=stroll(t)
  const dist=speed*t, navy='#24304e', hair='#452437', skin='#fa9b6d', red='#da393d'
  // Tile every layer over a full travel distance. The sun is optically at infinity.
  function repeat(span,draw){
    for(let x=-mod(dist*span/624,span)-span;x<=608+span;x+=span)group(x,0,0,draw)
  }
  box(grad(0,0,0,246,'#ed9b9c','#ffcd93','#fff0b2'),0,0,608,384)
  oval('#fff4bf',455,102,56)
  fill('#ffe4b8','M30 109Q40 94 65 93Q115 37 148 85Q180 80 205 109Z M384 110Q412 99 426 104Q463 83 478 110Z M502 86Q529 43 563 64Q613 42 640 86Z')
  line('#a95851',3,'M305 80q10 -2 16 7q2 -8 12 -11M338 57q9 0 12 6q3 -7 10 -8')
  repeat(156,()=>{
    fill('#de8a79','M0 201L0 166H16V146H27V129H39V146H46V182H60V165H80V183H115V142L121 139L128 110L132 140L139 143V182H156V238H0Z')
    for(let j=0;j<3;j++)box('#ffcc8d',26,153+8*j,7,4,1)
    fill('#b17178','M-1 224V195Q43 166 87 194Q120 171 157 195V230Z')
  })
  box('#f5b89b',0,214,608,62)
  for(let j=0;j<5;j++)box('#fff2b4',450-53*sin(j*5)-j*9,219+9*j,40+21*sin(j*3),3,2)
  repeat(312,()=>{
    for(const [x,y,r] of [[12,240,39],[50,227,37],[99,249,55],[151,220,46],[207,232,33],[250,235,53],[306,223,26]]){
      oval('#7b7662',x,y,r);oval('#99a369',x-5,y-9,r*.85)
      oval('#c2be67',x-5,y-r*.55,r*.51,r*.24,-.36)
    }
    box('#7b8f65',-1,239,314,51)
  })
  repeat(624,()=>{
    // Two autumn tree crowns leave the moving figures on an open, pale field.
    for(const [x,y,s] of [[37,286,1],[583,280,.86]]){
      group(x,y,0,()=>{
        for(const [u,v,r] of [[-57,-247,72],[13,-290,85],[72,-286,52],[-48,-185,44],[22,-223,69]]){
          oval('#d85540',u,v,r);oval('#f37541',u-9,v-17,r*.9)
          oval('#ffae43',u-25,v-33,r*.68)
        }
        fill('#773442','M-18 0Q-6 -104 -15 -165L-58 -232Q-37 -209 -10 -193L0 -265L7 -163L59 -218L12 -142Q7 -54 18 0Z')
        fill('#a9463a','M4 0L6 -133L35 -169L12 -131L18 0')
        line('#773442',4,'M-7 -169Q-39 -135 -65 -176M-12 -174L-10 -231M36 -184L36 -220')
        for(let j=0;j<10;j++)oval('#fcaf43',71*sin(j*2),-224+40*cos(j*1.3),6,12,j)
      },s)
    }
    for(let j=0;j<16;j++){
      const x=39*j
      oval('#337568',x,274,32,15+14*sin(j)**2)
      oval('#508957',x+18,265,18,13,.47)
    }
    box('#52765a',-1,273,626,38)
    for(let j=0;j<52;j++)oval('#aeb653',12*j,285+4*cos(j),3,8,j*.6)
  })
  box('#ffe0a5',0,295,608,90)
  box('#f7bf79',0,295,608,6)
  repeat(624,()=>{
    for(let j=0;j<12;j++){
      const x=52*j,y=313+60*(.5+.5*sin(j*9))
      oval('#efb274',x,y+2,15,2)
      oval(j%2?'#dc583a':'#f39722',x,y-2,11,4,sin(j)*.6)
    }
    box('#f7c487',44,351,86,3,2);box('#f7c487',496,343,102,3,2)
  })
  // A few falling leaves mark the direction of travel.
  for(let j=0;j<5;j++){
    const q=mod(t/3.6+j*.2,1)
    const x=mod(j*174+80-164*q+24*sin(4*PI*q),690)-36
    group(x,-18+442*q,11*q+j,()=>{
      oval('#d95330',0,0,10,4);line('#a84634',1.7,'M-12 1L5 0')
    })
  }
  oval('#a34f453c',188,335,99,8);oval('#a34f453c',427,336,100,7)
  // Farthest sleeve and hand on the leash. Slack changes without sliding either end.
  const [gx,gy]=grip
  line('#ad412c',31,`M195 ${123+bob} Q201 ${184+bob} ${gx-19} ${gy}`)
  line('#893427',18,`M${gx-24} ${gy}L${gx} ${gy}`)
  line('#492239',5.5,`M${gx} ${gy}q-1 -32 13 -25q16 9 -13 25`)
  oval(skin,gx,gy,12,10,-.3);line('#d3634b',2,`M${gx+5} ${gy+1}l-4 6`)
  // Solve the human chain before drawing the cut of the trousers over it.
  shoes.forEach((shoe,i)=>{
    const [kx,ky]=knee(hip,shoe,63,63),[x,y,s]=shoe
    const col=i?navy:'#413852'
    const angle=.55*s*s*cos(a+(i?0:PI)+PI)
    group(x,y,angle,()=>{
      box(milk,-9,-19,18,24,4)
      box(red,-9,-8,18,4)
      fill(i?red:'#ac2a39','M-12 -3Q-3 5 9 -4L23 2Q35 3 35 13L-13 13Z')
      box(milk,-14,9,50,5,2)
      line('#fff2c3',2.6,'M14 0L10 4M21 3L18 6')
    })
    line(col,37,`M${hip}L${kx} ${ky}`)
    const end=turn([x,y],Math.atan2(kx-x,y-ky),0,-12)
    const outer=turn(end,Math.atan2(kx-x,y-ky),-15,0),inner=turn(end,Math.atan2(kx-x,y-ky),15,0)
    fill(col,`M${kx-18} ${ky-2}L${kx+18} ${ky-2}L${inner}L${outer}Z`)
    line(col,30,`M${kx} ${ky}L${mix(kx,x,.68)} ${mix(ky,y,.68)}`)
    line('#57506a',3,`M${kx-10} ${ky+3}L${mix(outer[0],kx,.19)} ${mix(outer[1],ky,.19)}`)
  })
  group(187,bob,.018*sin(a),()=>{
    // Coat tails, high collar, face and bouncing ponytail.
    group(-19,68,.14*sin(b-.5),()=>{
      fill(hair,'M0 0Q-23 -35 -44 -10Q-59 20 -84 9Q-70 46 -34 26Q-16 13 0 15')
      line('#7b3741',3,'M-27 2Q-46 25 -61 22')
    })
    fill(hair,'M-28 71Q-28 26 15 34Q45 39 39 78L14 100L-16 94Z')
    fill(skin,'M7 59L38 58L46 74L40 77Q42 95 23 92L21 112L-3 106L0 86Q-21 68 2 72Z')
    fill(hair,'M6 70L3 81L-8 60L27 53Q21 67 6 70')
    oval('#f4775c',20,79,6,4)
    oval(ink,30,68,2.5,3.4);line(hair,2.4,'M32 83Q36 85 39 82')
    oval('#ffde61',2,84,4)
    group(6,48,-.12,()=>{
      fill('#ffac26','M-36 8Q-31 -36 2 -34Q28 -35 34 8Z')
      box('#ffcb41',-39,2,78,16,7)
      for(let j=-4;j<=4;j++)line('#ed9027',2.6,`M${8*j} 6v8`)
      oval('#ffdc57',-5,-34,10)
    })
    fill(grad(-36,120,33,214,'#ffc343','#f18b21'),'M-17 102Q13 91 29 127L44 218Q19 230 -63 216Q-43 170 -39 126Q-36 107 -17 102')
    fill('#db5928','M-32 150L-8 217L-59 209Z')
    line('#b85120',2.8,'M19 121L32 213M-3 188l18 -2')
    for(let j=0;j<3;j++)oval('#79332d',16+j*3,142+j*27,3.5)
    fill(red,`M2 104 Q-44 ${117+8*sin(b)} -87 ${91+10*cos(b-.5)} L-82 ${106+9*cos(b)} L-98 ${113+10*cos(b)} Q-58 139 0 116`)
    box(red,-24,93,58,24,10)
    line('#ff8753',4,'M-16 99Q13 105 28 102')
    group(-16,130,.11+.51*cos(a),()=>{
      oval(skin,12,73,10,13,-.25)
      line('#e87522',35,'M0 0Q-3 31 7 58')
      line('#ffb635',30,'M-2 -3Q-3 27 7 53')
      box('#ffcf49',-10,49,34,16,4)
      line('#ce6520',2.5,'M-9 44l7 -4')
    })
  })
  // Corgi. Diagonal pairs share a phase. The entire collar moves with the ribcage.
  const [dx,dy]=dog
  function paw(i){
    const [x,y,s]=feet[i], rear=i%2===0, fur=i<2?'#a24025':'#e06a25'
    const hx=dx+(rear?-38:37)
    line(fur,18,`M${hx} ${dy+8}Q${hx+(rear?8:-7)} ${dy+25} ${x} ${y}`)
    const sock=i<2?'#e6ae79':milk
    oval(sock,x+3,y+3,12,6,.08*s);oval(sock,x,y-1,8,7)
  }
  paw(0);paw(1)
  group(dx,dy,0,()=>{
    group(-51,-6,.42*sin(b*2-.6),()=>{
      fill('#db5c1f','M4 14Q-37 5 -47 -32Q-19 -39 -3 -13L16 -1Z')
      fill(milk,'M-30 -6Q-47 -16 -49 -35Q-31 -40 -17 -29L-27 -21L-19 -18Z')
    })
    fill('#e56a21','M-62 -4Q-56 -34 -7 -25Q26 -18 39 -42L62 -24Q68 20 38 28Q12 34 -29 27Q-67 27 -62 -4Z')
    fill('#ff9432','M-55 -6Q-45 -31 -4 -22Q20 -16 36 -30Q25 -6 -6 -10Q-32 -18 -55 -6')
    fill(milk,'M-28 15Q25 29 29 -22L59 -36Q78 0 45 28Q-7 35 -28 15')
    fill(red,'M28 -29L66 -13L44 12L37 -9Z')
    line('#a5282c',8,'M29 -22L63 -15')
    star('#ffd772',47,-7,6)

    group(57,-32,.07*sin(2*b-.34)-.07,()=>{
      fill('#a64028','M-2 -19Q16 -56 24 -51Q30 -44 23 -16')
      fill('#ef7b26','M-28 4Q-39 -10 -35 -48Q-30 -61 -6 -28Q27 -31 34 -5L56 3Q55 26 23 28Q-13 29 -28 4')
      fill('#743142','M-23 -14Q-31 -25 -28 -41Q-18 -32 -13 -20Z')
      fill(milk,'M8 -26Q14 -9 9 1Q-8 -1 -12 11Q1 30 27 30Q52 24 56 4L32 -6L23 -22Z')
      oval(ink,5,-7,4,5);oval(milk,6,-9,1.5)
      oval(ink,51,2,9,6,-.1)
      fill('#57233b','M11 9Q20 18 43 12Q27 36 11 9')
      oval('#ff7381',29,21+2*sin(2*b),7,9,.12)
      line('#7f3437',2.4,'M-1 -17l7 -2')
    })
  })
  paw(2);paw(3)
  // Repaint the near-side tether on top of the fur. A low curve reads as a tied tail.
  line('#402039',5.5,`M${gx+6} ${gy+4} Q362 ${225+8*sin(a)} ${ring}`)
  oval('#502337',...ring,7);oval('#ffce48',...ring,4)
}
