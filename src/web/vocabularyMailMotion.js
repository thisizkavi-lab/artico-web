// One fictional received message and its exact receiver sets. This module only
// computes a teaching diagram; it never creates or sends a real message.
const spec = Object.freeze({
  'forward (email action)': { type:'forward',to:['alex'], packet:'original' },
  reply: { type:'reply',to:['maya'], packet:'answer' },
  'reply all': { type:'reply-all',to:['maya','mina'], packet:'answer' },
})
export const mailOriginal = Object.freeze({from:'maya',to:Object.freeze(['jo','mina'])})
export const mailAction = term => spec[term] || null
export const mailDuration=2.9
export const mailNode = Object.freeze({
  maya: {name:'Maya',x:18,y:20}, mina: {name:'Mina',x:18,y:81},
  alex: {name:'Alex',x:18,y:142}, jo: {name:'Jo',x:219,y:81},
})
const clean=x=>Math.max(0,Math.min(1,x))
const eased=x=> {x=clean(x);return x*x*(3-2*x)}
export const mailRoute = (from,to) => {
  const a=mailNode[from],b=mailNode[to]
  if(from==='maya'&&to==='mina')return {start:[a.x+35,a.y+29],control:[61,63],end:[b.x+35,b.y]}
  const leftToRight=a.x<b.x
  const output=[a.x+(leftToRight?68:0),a.y+14.5]
  const input=[b.x+(leftToRight?0:68),b.y+14.5]
  const travel=leftToRight? -15:15
  return {start:output,control:[leftToRight?143:161,(output[1]+input[1])/2+travel],end:input}
}
export const routeString=({start,control,end})=>'M '+start.join(' ')+' Q '+control.join(' ')+' '+end.join(' ')
export const routePoint=({start,control,end},x)=>{
  const left=1-x
  return [0,1].map(i=>left*left*start[i]+2*left*x*control[i]+x*x*end[i])
}
export function mailTimeline(term,t){
  const action=mailAction(term)
  if(!action)return null
  const seen=t>.99, answering=t>=1.24, done=t>=2.39
  const incomingP=eased((t-.2)/.79),outgoingP=eased((t-1.24)/1.15)
  const incoming=mailOriginal.to.map(to=>({to,route:mailRoute(mailOriginal.from,to),packet:'original',position:incomingP}))
  const outgoing=action.to.map(to=>({to,route:mailRoute('jo',to),packet:action.packet,position:outgoingP}))
  return {incoming,outgoing,seen,answering,done}
}
