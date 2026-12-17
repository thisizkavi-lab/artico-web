import {ink,milk,TAU,PI,sin,cos,abs,pulse,turn,ease,clip01,mix} from './ink.js'

// Piecewise cubic path controls the wrist. Negative screen y is upward.
// The tangent at release and the object velocity match in y (see motion guide).
export function toss(t){
  const d=t-.8, u=clip01(d), hit=t-1.8
  let lift=0
  if(d<-.14) lift=1.8*ease(t/.2)+9*pulse(t,.1,.4,.66)
  else if(d<0){
    const s=(d+.14)/.14
    lift=mix(1.8,28.8,ease(s))+640*.14*s*s*(s-1)
  }else if(d<.08) lift=28.8+640*d-4000*d*d
  else if(hit<0)lift=54.4-25.6*ease((d-.08)/.44)-640*hit*clip01(1+hit/.24)**2
  else if(hit<.09)lift=28.8-640*hit+(640/.18)*hit*hit
  else lift=3*pulse(hit,.09,.22,.42)
  // During flight the empty pan pulls away. Both contact frames share a level rim.
  const tilt=.058*pulse(d,0,.4,1)-.025*pulse(t,.29,.54,.76)
  const x=259-9*pulse(t,.15,.53,.8)+10*pulse(d,0,.34,1)
  const palm=[x,249-lift]
  const center=turn(palm,tilt,158,12)
  const air=d>0&&d<1
  const cake=air?[417,232.2-640*u*(1-u)]:center
  return {palm,center,tilt,cake,air,u,lift}
}

export function cook(p,t){
  const {box,fill,line,oval,group,mask,grad,star,fade}=p
  const {palm,center,tilt,cake,air,u,lift}=toss(t)
  const [x,y]=palm
  const skin='#ac5038',sun='#d77445',rim='#382841',mint='#79c9ac',deep='#176963'
  // An arch frames the airborne food. Keep the flight lane clear of mullions.
  box(grad(0,0,165,384,'#fa9653','#ffd486','#ffbb67'),0,0,608,384)
  for(let i=0;i<4;i++){
    box('#fff0ac77',0,94*i,608,3)
    for(let j=0;j<6;j++)box('#fff0ac77',139*j+(i%2)*64,94*i,3,94)
  }
  const arch='M257 290V130A169 169 0 0 1 595 130V290Z'
  mask(arch,()=>{
    box(grad(0,0,0,235,'#89cbda','#ffedb7','#ffcd79'),248,0,360,306)
    oval('#fff4be',524,87,45)
    fill('#fffae2','M260 90Q284 73 312 79C322 47 364 47 373 75Q393 71 401 90Z M472 133Q482 113 510 119Q538 94 568 117Q602 108 616 133Z')
    fill('#ffac68','M237 222Q292 141 342 184T464 187T614 158V302H230Z')
    fill('#de8060','M234 209L277 179L317 206V246L361 205L389 219L457 188L530 227L573 166L630 192V310H218Z')
    for(const [i,j,h] of [[270,185,64],[477,225,40],[560,176,78],[576,195,48],[313,218,33]]){
      oval('#5e9981',i,j,11,h*.6);line('#4e8174',4,`M${i} ${j}v${h}`)
    }
    line('#b06c4c',3,'M329 28q9 2 12 7q2 -7 11 -10 M298 46q8 -2 12 4q2 -6 9 -7')
    box('#fff1c5',253,229,355,19)
    box('#ce7650',252,245,360,61)
  })
  line('#fff3c7',12,arch)
  box('#eb8745',0,132,113,12,5);box('#ffe199',0,126,108,8,2)
  box('#fff3cf',8,63,40,63,9);box('#a65334',7,60,43,9,3)
  box('#e5653b',14,83,28,18,2)
  // Rolled apron and striped tee. Arm bends at the elbow as the pan rises.
  fill(skin,'M135 135H206L189 199L227 232H93L133 176Z')
  fill('#73323a','M146 149L207 139L193 186L192 206Z')
  fill(grad(106,165,204,350,'#8bdbc0','#4aa893'),'M119 174 Q144 213 198 201Q239 217 248 332L22 347 Q12 221 119 174')
  fill(deep,'M148 200L177 196L194 242L226 232Q240 249 256 339H160Q188 300 148 200')
  line('#a2dec1',3,'M165 203L177 238')
  oval('#ffca50',189,253,6)
  fill(sun,'M106 273Q107 286 119 287 L125 324L62 346L52 285Z')
  line(skin,47,`M91 306Q166 326 ${x-6} ${y+5}`)
  line(sun,34,`M91 300Q162 320 ${x-8} ${y+2}`)
  const tee='M28 271Q28 205 86 207Q128 211 133 278L40 300Z'
  fill(mint,tee)
  mask(tee,()=>{for(let j=0;j<3;j++)line('#edffce',8,`M28 ${247+j*22}l112 -31`)})
  line(deep,7,'M37 296L134 273')
  // Gaze follows the object. Head and glasses rotate around the base of the ear.
  const gaze=air?sin(PI*u):0, nod=.04*sin(TAU*t/3)-.21*gaze
  group(148,154,nod,()=>group(-148,-154,0,()=>{
    fill(grad(211,101,136,176,'#d87b48','#ae5034'),'M100 100Q112 40 186 48Q234 48 227 105L242 129Q244 137 229 138L226 159 Q213 199 157 169Q127 150 100 100Z')
    fill(ink,'M92 119Q80 51 141 27 Q217 9 226 66Q198 91 168 74Q180 112 147 126L135 158Q102 160 92 119')
    for(const [cx,cy,r] of [[93,109,23],[85,78,26],[109,61,30],[138,43,30],[174,40,26],[198,46,28],[223,48,20],[123,115,29],[114,137,23]])oval(ink,cx,cy,r)
    fill('#40324b','M68 83Q71 57 94 63Q93 30 120 37Q134 4 159 30Q136 20 131 49Q101 40 106 72Q85 59 68 83')
    line('#57405a',4,'M170 35Q182 21 195 39M87 102Q79 91 97 85')
    line('#682e30',4,'M228 137L222 136')
    oval('#b45238',180,141,16,9)
    line(ink,6,'M178 96Q187 86 201 91')
    oval(ink,198+3*cos(gaze),114-5*gaze,5,8)
    oval(milk,202,111-5*gaze,1.7)
    line(ink,4,'M218 112Q231 103 234 108 M168 113L132 112')
    const lens=new Path2D();lens.arc(194,114,24,0,TAU)
    line(ink,4.5,lens)
    line('#fffbc1',3,'M175 113Q176 104 184 100')
    fill(sun,'M145 116C130 91 105 119 130 138Q144 146 150 131Z')
    line('#8e3a2e',4,'M127 119Q135 114 140 127')
    oval('#fdd069',142,137,4.5)
    fill(ink,'M193 149Q196 134 217 137L230 144Q213 150 193 149')
    line('#612632',4,'M205 154Q214 162 222 155')
  }))
  // Back lip, grip and skillet share one transform. The food is layered between rims.
  function pan(draw){ group(x,y,tilt,draw) }
  pan(()=>{
    fill(skin,'M-11 22Q-9 -24 15 -23Q34 -22 27 -1L11 25Z')
    line(ink,19,'M-28 -7L75 8');line('#4d4759',5,'M-23 -11L57 1')
    line('#bca8a4',16,'M44 3L74 8')
    oval(rim,158,18,99,16);oval('#604354',158,16,91,11)
    for(let j=0;j<4;j++){
      group(-16+j*12,-9+j*1.7,.2,()=>{
        box(skin,-5,-12,16,33,7);box('#df8657',-5,-12,13,20,7)
      })
    }
    line(sun,16,'M23 17Q22 -4 4 -4')
  })
  function pancake(px,py,rx,ry,angle,hot=false){
    group(px,py,angle,()=>{
      oval('#a64a20',0,4,rx,ry+6)
      box('#bd5824',-rx,-4,rx*2,9,4)
      oval('#ffd56a',0,-4,rx,ry+3)
      oval(hot?'#dc7328':'#e98a31',0,-5,rx*.91,ry)
      if(ry>10){
        for(let j=0;j<9;j++)oval('#b655235e',rx*.66*cos(j*2.3),-5+ry*.65*sin(j*2.3),2+j%3,1+j%3)
        line('#ffb949',3,`M${-.7*rx} -4q0 ${-ry*.62} ${rx*.55} ${-ry*.72}`)
      }
    })
  }
  // One visible half-turn about a horizontal axis, then a gentle landing.
  const pitch=.16+PI*u
  pancake(...cake,62,6+44*abs(sin(pitch)),tilt-.29*sin(2*PI*u),false)
  pan(()=>{
    fill(grad(0,13,0,58,'#39415b','#171f38'),'M59 16Q159 41 257 16Q249 58 219 57L99 57Q70 56 59 16')
    line('#8f90a0',4,'M59 16Q158 39 257 16')
    line('#61637b',4,'M78 32L91 43')
  })
  if(air){
    for(const k of [-1,1])fade(sin(u*PI),()=>{
      line('#fffce1',4,`M${417+k*72} ${cake[1]+18}q${k*6} 19 0 34`)
      star('#fffcec',417+k*92,cake[1]-16,9+4*sin(u*PI))
    })
  }
  // Counter, hob, juice and a plated stack with butter and maple syrup.
  box('#f9c26a',0,325,608,59);box('#ffe3a1',0,325,608,8)
  box('#303147',348,306,139,14,3)
  box('#ee6642',365,310,104,5,2)
  box(ink,301,318,235,32,10);box('#4f5566',300,322,236,19,7)
  box('#282b3e',332,316,168,8,3);oval('#f26c4b',509,331,4)
  oval('#b75d414f',165,356,134,15)
  oval('#407c83',165,345,114,20);oval('#fff9dd',165,341,114,19)
  for(let j=0;j<3;j++)pancake(165+j%2*4,332-15*j,72,9,0)
  fill('#94401f','M118 298Q165 281 207 297 Q222 301 202 308 Q198 310 198 325Q191 334 188 321V315Q183 304 174 320V335Q170 344 163 336V316Q162 307 135 307Z')
  fill('#ffcc37','M144 291L181 287L190 294L190 302L154 305L144 299Z')
  fill('#fff6a7','M144 291L179 286L190 294L154 298Z')
  group(49,338,0,()=>{
    fill('#fffadd','M-34 -94H34L25 9H-25Z')
    fill('#ff9625','M-28 -76H28L21 3H-21Z')
    line('#fff4b5',4,'M-19 -67L-15 -24')
    oval('#ff8b22',24,-83,24);oval('#ffdb72',24,-83,19)
    for(let j=0;j<6;j++)line('#fff7bb',2,`M24 -83l${18*cos(j*PI/3)} ${18*sin(j*PI/3)}`)
  })
  group(568,322,0,()=>{
    line('#23605e',10,'M-27 -30Q-61 -37 -50 -12Q-42 1 -26 -5')
    box(deep,-31,-43,62,58,[4,4,22,22])
    oval('#91c8a4',0,-42,31,6);oval('#533037',0,-41,25,4)
    star('#ffd678',0,-17,13)
    for(let j=0;j<2;j++)line('#fff7d2bb',4,`M${-8+j*17} -57q${12*sin(t*TAU/3+j)} -10 0 -24t2 -20`)
  })
}
