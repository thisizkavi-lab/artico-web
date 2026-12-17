import {ink,milk,TAU,sin,cos,turn,pulse} from './ink.js'

// A hand-held dryer pivots about the palm. The airstream and cord use its exact matrix.
export function dry(p,t){
  const {box,fill,line,oval,group,mask,grad,fade,star}=p
  const a=TAU*t/4, wave=sin(a), swish=cos(2*a-.5)
  const coat='#167673', light='#39aca0', skin='#f59a69', blush='#e36a52', shade='#b54b3c'
  // Sea-glass tile, sunlit shower window and a trailing pot of pothos.
  box(grad(0,0,20,384,'#a4d9d3','#d9f0d8'),0,0,608,384)
  for(let x=15;x<608;x+=78)box('#f6fff27a',x,0,2.5,384)
  for(let y=27;y<384;y+=78)box('#f6fff27a',0,y,608,2.5)
  fill('#fff8c859','M20 0H225L0 276V40Z M255 0H288L0 350V310Z')
  fill('#fffee58a','M409 0H608V251Z')
  box('#669896',0,301,148,12,4);box('#fff4d5',-5,289,156,13,5)
  for(const [x,y,r] of [[18,255,15],[58,235,21],[102,258,12]]){
    box('#528e87',x-6,y-13,12,14,3)
    box('#437971',x-8,y-17,16,6,2)
    box(x===58?'#f7a540':'#fff9e4',x-r,y,r*2,289-y,8)
    box(x===58?'#fff4c9':'#75b6af',x-r+5,y+12,2*r-10,14,2)
  }
  line('#367b68',3,'M7 -5Q28 17 21 81T0 179 M48 0Q38 50 85 70')
  for(const [x,y,d,s] of [[18,30,.9,1],[21,54,-.8,.87],[19,93,-.3,1],[11,131,.4,.9],[38,-9,-.8,1.25],[53,43,-1,.7],[76,62,-.46,.8],[6,-3,.12,1.1]]){
    group(x,y,d,()=>{
      fill('#267065','M0 0Q-27 14 1 54 Q36 13 0 0')
      fill('#419574','M0 0Q-27 14 1 54 L4 23Z')
      line('#a4cd7e',1.8,'M0 0 Q4 17 2 31')
    },s)
  }
  // The head turns slightly. Strand roots are in head space and tips lag downstream.
  const headY=2*sin(2*a), tilt=-.035+.036*wave
  function head(draw){group(364,187+headY,tilt,()=>group(-364,-187,0,draw))}
  head(()=>{
    fill(ink,'M295 140 Q290 56 373 39 C448 25 489 87 496 162 L503 337 L310 342Z')
    for(let j=0;j<5;j++){
      const y=[72,102,135,173,203][j], tip=[540,589,564,602,569][j]
      const w=sin(4*a-j*.92), h=sin(4*a-j*.92-1.24)
      const b=y+42+14*w+8*swish, e=y+23+22*h+11*swish
      const ribbon=`M407 ${y} C476 ${y-29} 480 ${b+23} ${tip} ${e} Q${tip-9} ${e+64} 492 ${b+61} L451 ${y+112} L393 ${y+88}Z`
      fill(j%2?'#302841':'#24223d',ribbon)
      line('#473650',4,`M442 ${y+19} C484 ${y-12} 495 ${b+38} ${tip-16} ${e+13}`)
      if(j===0||j===3)line(ink,3.5,`M434 ${y+9} C489 ${y-45} 509 ${b+25} ${tip+13} ${e-12}`)
    }
  })
  // Terry robe, collar, shoulder stripes and cast shadow beneath the chin.
  fill(grad(280,268,539,366,'#278e87','#126465'),'M190 394 Q200 310 279 286 L332 259 L419 250 Q465 263 527 294Q571 317 589 393Z')
  fill(skin,'M339 205L415 201Q402 272 445 283L358 377 L300 288Q348 278 339 205')
  fill(shade,'M339 210L412 190L414 237Q390 269 335 270Q342 251 339 210')
  fill(light,'M315 257Q271 276 253 296L342 399H397Q325 307 315 257')
  fill('#63cdb6','M425 246Q463 249 482 278 Q417 317 365 397H307Q366 295 425 246')
  line('#fff1b0',5,'M286 278Q298 310 340 351M448 263Q400 302 340 390')
  line('#ffeeba',2.5,'M455 268Q408 306 351 389 M278 283Q293 314 334 357')
  fill('#125759','M480 389Q487 336 512 323Q500 340 504 392')
  // Face, nose silhouette, ear, flyaway fringe, closed eye and cheek.
  head(()=>{
    fill(grad(304,116,425,224,'#ffb481',skin),'M297 96 Q333 39 398 77Q433 107 411 187Q395 237 344 247Q308 251 298 220L290 197Q265 195 275 182L290 159Q284 122 297 96')
    fill('#ed805c','M290 166Q282 191 302 189L291 197Q259 196 290 166')
    fill('#db674b','M290 128Q289 76 353 66L394 175Q354 159 341 111Q326 127 290 128')
    fill(ink,'M280 114 C268 55 322 27 373 36 C437 5 499 78 462 154 L417 207 L393 188 Q353 149 344 93Q319 121 280 114')
    fill('#3d314e','M284 100Q300 38 369 48Q324 55 316 84L318 69Z M364 53Q404 27 449 72Q399 47 385 63Z')
    line('#594059',3,'M361 84Q388 130 416 133M307 81Q319 58 346 55')
    line(ink,4,'M285 99 Q273 68 304 47 M354 56Q369 21 402 25')
    fill('#ffb081','M386 171C405 131 442 164 419 192Q405 209 390 198Z')
    line(shade,4,'M397 181Q404 162 414 174M405 178L400 187')
    line('#ffce49',6,'M402 198 C424 232 380 239 394 203')
    oval(milk,402,198,5)
    oval('#f68365',343,187,23,14,-.3)
    line(ink,6,'M298 143Q308 132 323 138')
    line(ink,5.5,'M299 158Q309 170 325 156M299 158l-5 -4M304 161l-4 -6')
    line('#782d36',4,'M300 210Q314 215 324 202')
    line('#ffcf9b',3.5,'M282 184l4 -5')
    for(const [x,y] of [[332,179],[344,176],[339,184],[353,182]])oval('#bd5146',x,y,1.9)
    // Two brass hair slides track the head.
    line('#ffbf43',7,'M384 112L410 91 M396 126L420 104')
  })
  const hand=[147+5*wave,221+12*swish], rot=-.17+.105*swish
  const [x,y]=hand, cord=turn(hand,rot,-3,56)
  // Wrist and forearm grow from the same grip as the dryer.
  line(skin,52,`M192 342 Q147 292 ${x} ${y}`)
  line(blush,8,`M201 328 Q168 284 ${x+19} ${y}`)
  line(ink,7,`M${cord} C${x-36} 304 11 267 34 399`)
  fill(coat,'M100 307 Q146 340 217 282Q233 290 249 338L274 389H144Z')
  group(x,y,rot,()=>{
    // A ruby enamel dryer with a perforated intake and a tapered nozzle.
    box(ink,-18,-81,34,138,12);box('#ac3941',-16,-77,24,119,9)
    box('#ffca49',8,-45,10,18,4)
    fill(ink,'M31 -122 L93 -114 L93 -79 L30 -74Z')
    box('#51435a',80,-115,8,37,3)
    fill(grad(0,-146,0,-51,'#ff765c','#ed433b','#a62f48'),'M-27 -147Q19 -148 58 -126L58 -67 Q24 -46 -34 -50C-95 -51 -94 -146 -27 -147Z')
    line('#ffad77',6,'M-25 -137Q6 -139 42 -125')
    line('#ffbe53',4,'M50 -128V-66')
    oval('#992d3e',-38,-98,40,47);oval(ink,-41,-98,33,39)
    for(let i=-2;i<=2;i++){const h=31-i*i*3;line('#6e6173',4,`M${-41+i*10} ${-98-h}v${2*h}`)}
    star('#fff1ad',25,-98,13,.15)
    // Closed fingers cover the handle. The thumb stays on the switch side.
    fill(skin,'M-20 23Q-43 -4 -28 -24Q-22 -33 1 -28L10 22Z')
    for(let j=0;j<4;j++){
      box(blush,-25,-27+j*14,35-j*2,17,8)
      box('#ffaf7c',-25,-28+j*14,34-j*2,13,7)
    }
    line(skin,18,'M19 17Q32 -9 18 -24')
    oval('#ffcca1',18,-24,5,6,-.35)
    for(let j=0;j<3;j++){
      const k=.5+.5*sin(5*a+j*2)
      const v=-101+14*(j-1)
      fade(.65+.3*sin(a*6+j),()=>line('#fffef1',4-j*.4,`M${103+6*k} ${v}q12 -7 26 0t${19+6*k} -1`))
    }
  })
  group(154,309,-.35,()=>{
    box(light,-58,-23,116,52,15);box('#fbe9a9',-58,-9,116,5)
    box('#fbe9a9',-58,3,116,2)
  })
  for(const [u,v,phase] of [[520,50,.2],[239,61,1.9],[568,297,2.8]]){
    star(milk,u,v,4+10*pulse(t,phase,phase+.42,phase+.98),.18)
  }
}
