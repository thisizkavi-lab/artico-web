import {W,H,ease,mix} from '../routine04/ink.js'
const ink='#405b52',moss='#698876',mint='#98b3a0',paper='#eee9d3',wall='#dce4d2',
  blue='#809ca6',clay='#b88472',wood='#b6a18a',skin='#c89d83'
function text(p,title,x=304,y=365,s=20,col=ink,w=650){
 const c=p.c;c.fillStyle=col;c.font=w+' '+s+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(title,x,y)
}
function room(p){
 p.box(wall,0,0,W,H);p.box('#cbd2ba',0,282,W,53);p.box(wood,0,281,W,2)
}
function note(p,t){p.box(paper,0,335,W,49);text(p,t)}
function folder(p,x,y,k=1){
 p.group(x,y,0,()=>{
  p.fill(wood,'M-35-18h28l7 8h35v31h-70Z');p.fill(paper,'M-31-12h24l7 7h32v22h-63Z')
 },k)
}
function file(p,x,y,k=1){
 p.group(x,y,0,()=>{
  p.fill(moss,'M-21-27h26l15 15v38h-41Z')
  p.fill(paper,'M-17-23h20l13 13v32h-33Z')
  p.line(ink,2.5,'M2-22v13h12m-25 12h22m-22 7h20')
 },k)
}
function route(p,a,b){
 p.line('#8b9f8d',2.8,`M${a} 153H${b}`)
 const sign=Math.sign(b-a)
 p.line('#738876',2.6,`M${b-13*sign} 145 ${b} 153 ${b-13*sign} 161`)
}
function device(p,x,y,name,kind){
 if(kind==='cloud'){
  p.fill(blue,`M${x-77} ${y+34}q-46-13-20-54 15-20 38-19 15-45 56-40 35 1 49 36 42-1 53 32 11 34-26 44Z`)
  p.box(paper,x-69,y-29,139,54,7);folder(p,x,y+38,.79)
 }else if(kind==='drive'){
  p.box(blue,x-96,y-66,192,145,14);p.box('#b2c3bb',x-86,y-54,172,110,9)
  p.box(ink,x-69,y+63,138,4,2)
  p.oval(mint,x+73,y+68,5,4);folder(p,x,y+38,.79)
 }else{
  p.box(ink,x-101,y-70,202,139,11);p.box('#a5bec1',x-93,y-62,186,117,7)
  p.fill(blue,`M${x-104} ${y+69}h208l14 12h-236Z`)
  p.box(paper,x-61,y-42,122,28,6);folder(p,x,y+38,.76)
 }
 text(p,name,x,y+103,19)
}
export function transfer76(action,t){
 const backup=action==='back up',up=action==='upload'
 const x0=backup||!up?137:472,x1=x0===137?472:137
 const progress=ease((t-.83)/2.04),visible=t>.82&&t<2.9
 return {backup,up,x0,x1,progress,visible,arrived:t>=2.86,x:mix(x0,x1,progress),y:mix(156,133,Math.sin(Math.PI*progress))}
}
function transfer(p,t,action){
 const a=transfer76(action,t);room(p)
 device(p,137,154,a.backup?'Computer':'Online storage',a.backup?'local':'cloud')
 device(p,472,154,a.backup?'Separate drive':'Your device',a.backup?'drive':'local')
 route(p,a.x0===137?243:362,a.x0===137?362:243)
 // Transfer a copy; the original stays visible, independent from this moving instance.
 file(p,a.x0,150,.74)
 if(a.visible)file(p,a.x,a.y,.85)
 if(a.arrived){
  file(p,a.x1,150,.74)
  p.oval(mint,a.x1+34,148,9,9);p.line(moss,2.8,`M${a.x1+30} 148l3 3 5-6`)
 }
 note(p,a.backup?(a.arrived?'Two copies in separate places':'Copy the file to a second place'):
  a.up?(a.arrived?'A copy is now online':'The file goes from device to online storage'):
  a.arrived?'A copy is now on your device':'The file goes from online storage to device')
}
export function plug76(t){
 const slide=ease((t-.72)/1.90)
 return {tip:mix(224,343,slide),y:193,slide,lit:slide>=.998&&t>=2.65,within:slide>.994}
}
function plug(p,t){
 const a=plug76(t),x=a.tip,y=a.y
 room(p)
 // Side view of a common consumer device and one suitable charging connector.
 p.box(blue,340,91,188,172,15);p.box('#add0c3',354,103,162,145,10)
 p.box(ink,338,181,20,24,4)
 p.box(paper,411,148,69,43,8);p.line(ink,2,`M480 162h4v14h-4`)
 p.box(a.lit?'#7f9a6d':'#bacabb',418,155,54,29,4)
 if(a.lit){p.line('#faf4d8',3,'M446 158l-10 12h9l-4 11 13-14h-9Z');p.oval(moss,335,156,5.5)}
 p.line(ink,8,`M74 229q44 0 60-24t${x-192} -12`)
 p.group(x,y,0,()=>{
  p.box(ink,-68,-7,49,14,4);p.box(moss,-45,-11,33,22,5);p.box('#c9ccc2',-13,-7.7,13,15.4,3)
  if(a.within)p.box(ink,-3,-7.5,3.5,15,1)
  // Fingers and palm stay in contact with the connector sleeve.
  p.fill(skin,'M-106-31q17-17 35-12l22 11 12 15q-2 8-12 5l-15-7-11-4 16 15q4 5-2 8l-18-7-30-3q-18-6-14-16Z')
  p.line(wood,2,'M-106-30q12 3 24 13m-11-13q10 4 17 9')
 })
 note(p,a.lit?'The connector is in; the charging light is on':'The plug moves straight toward the matching socket')
}
export const gadget76Motion=Object.freeze({
 'back up':{id:'gadget76-backup',duration:5.12,poster:3.79,draw:(p,t)=>transfer(p,t,'back up')},
 download:{id:'gadget76-download',duration:4.88,poster:1.9,draw:(p,t)=>transfer(p,t,'download')},
 'plug in':{id:'gadget76-plug',duration:4.65,poster:2.93,draw:plug},
 upload:{id:'gadget76-upload',duration:4.88,poster:1.9,draw:(p,t)=>transfer(p,t,'upload')},
})
