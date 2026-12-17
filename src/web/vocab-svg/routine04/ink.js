// Artboard units, y down. Share paths across frames, never cache interpolated paths.
export const W=608, H=384, TAU=Math.PI*2, ink='#23233e', milk='#fff5dd'
export const {sin,cos,PI,abs}=Math
export const clip01=x=>Math.min(1,Math.max(0,x))
export const ease=x=>clip01(x)**2*(3-2*clip01(x))
export const mix=(a,b,t)=>a+(b-a)*t
export const mod=(t,p)=>((t%p)+p)%p
export const pulse=(t,a,b,c)=>ease((t-a)/(b-a))*(1-ease((t-b)/(c-b)))
export const turn=([x,y],a,dx,dy)=>[x+dx*cos(a)-dy*sin(a),y+dx*sin(a)+dy*cos(a)]
// Repeating hash for paper and foliage. Every render of a pose uses the same marks.
export function rng(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}
const paths=new Map()
export function pen(c){
  function shape(d){
    if(d instanceof Path2D)return d
    if(paths.has(d))return paths.get(d)
    const p=new Path2D(d)
    if(paths.size<1500 && !/\.\d{4}/.test(d))paths.set(d,p)
    return p
  }
  function fill(color,d){ c.fillStyle=color;c.fill(shape(d)) }
  function line(color,w,d){ c.strokeStyle=color;c.lineWidth=w;c.stroke(shape(d)) }
  function oval(col,x,y,rx,ry=rx,a=0){
    c.beginPath();c.ellipse(x,y,rx,ry,a,0,TAU);c.fillStyle=col;c.fill()
  }
  function box(col,x,y,w,h,r=0){
    c.fillStyle=col
    if(!r)c.fillRect(x,y,w,h)
    else{ c.beginPath();c.roundRect(x,y,w,h,r);c.fill() }
  }
  // Local coordinates isolate every joint. Always restore clips, alpha and transforms.
  function group(x,y,a,draw,sx=1,sy=sx){
    c.save(); c.translate(x,y);c.rotate(a);c.scale(sx,sy);draw();c.restore()
  }
  function mask(d,draw){ c.save(); c.clip(shape(d)); draw();c.restore() }
  function fade(k,draw){ c.save(); c.globalAlpha*=clip01(k);draw();c.restore() }
  function grad(x,y,x2,y2,...colors){
    const g=c.createLinearGradient(x,y,x2,y2)
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color))
    return g
  }
  function star(col,x,y,r,a=0){
    group(x,y,a,()=>fill(col,'M0 -1 Q.12 -.1 .82 0 Q.12 .1 0 1 Q-.12 .1 -.82 0 Q-.12 -.1 0 -1'),r)
  }
  c.lineJoin=c.lineCap='round'
  return {c,fill,line,oval,box,group,mask,fade,grad,star}
}
// One small, fixed grain tile. No flicker, images or network requests.
let tile
export function paper(c){
  if(!tile){
    tile=document.createElement('canvas'); tile.width=tile.height=192
    const g=tile.getContext('2d'), im=g.createImageData(192,192), rand=rng(427)
    for(let i=0;i<im.data.length;i+=4){
      const k=rand()>.5
      im.data[i]=k?255:38; im.data[i+1]=k?250:24; im.data[i+2]=k?210:50
      im.data[i+3]=Math.floor(21*rand())
    }
    g.putImageData(im,0,0)
  }
  c.fillStyle=c.createPattern(tile,'repeat');c.fillRect(0,0,W,H)
}
