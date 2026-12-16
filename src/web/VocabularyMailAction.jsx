import React, { useEffect,useRef,useState } from 'react'
import { VocabSvgCanvas } from './vocab-svg/VocabVectorPrimitives'
import { mailAction,mailDuration,mailNode,mailTimeline,routePoint,routeString } from './vocabularyMailMotion'
import './vocabulary-mail-action.css'

const langs=['en','ja','ne','zh','ko']
const labels={
 incoming:['Maya sends the original email to Jo and Mina. You’re Jo.','Maya が Jo と Mina に元のメールを送ります。あなたは Jo です。','Maya ले Jo र Mina लाई मूल इमेल पठाउँछिन्। तपाईं Jo हुनुहुन्छ।','Maya 把原邮件发给 Jo 和 Mina。你是 Jo。','Maya가 Jo와 Mina에게 원본 메일을 보냅니다. 당신은 Jo예요.'],
 forward:['Jo passes the original email to Alex, who wasn’t on it.','宛先にいなかった Alex に、Jo が元のメールを転送します。','Jo ले मूल इमेल त्यसमा नाम नभएका Alex लाई पठाउँछन्।','Jo 把原邮件转发给原先不在收件人名单里的 Alex。','Jo가 원래 받는 사람이 아니었던 Alex에게 원본 메일을 전달해요.'],
 reply:['Jo writes a new answer to Maya only.','Jo は差出人の Maya にだけ、新しい返信を書きます。','Jo ले Maya लाई मात्रै नयाँ जवाफ लेख्छन्।','Jo 写好新的回复，只发给发件人 Maya。','Jo가 보낸 사람인 Maya에게만 새 답장을 써요.'],
 'reply-all':['Jo writes one new answer, sent to Maya and Mina.','Jo は一通の返信を Maya と Mina の両方に送ります。','Jo ले एउटै नयाँ जवाफ Maya र Mina दुवैलाई पठाउँछन्।','Jo 写一封新回复，同时发给 Maya 和 Mina。','Jo가 새 답장 한 통을 Maya와 Mina 두 사람에게 모두 보내요.'],
 replay:['Replay example','もう一度見る','फेरि हेर्नुहोस्','重播示例','예시 다시 보기'],
}
const copy=(id,lang)=>labels[id][Math.max(0,langs.indexOf(lang))]
const colors={neutral:'#a9b5a6',outline:'#54717a',from:'#e7dbbd',reply:'#5c8581',original:'#a27563',dark:'#384b54',bg:'#e7eadb'}
function Packet({position,packet}){
 const original=packet==='original'
 return <g data-mail-packet={packet} transform={'translate('+position.join(' ')+')'}>
  <rect x="-12" y="-8" width="24" height="16" rx="3" fill={original?'#e6bc91':'#a1c6b3'} stroke={colors.outline} strokeWidth="1.4"/>
  <path d="M-8-3H6M-8 0H3M-8 3H0" fill="none" stroke={colors.dark} strokeWidth="1.1" strokeLinecap="round"/>
  {original&&<path d="M6 4l3-5" fill="none" stroke={colors.original} strokeWidth="1.4" strokeLinecap="round"/>}
 </g>
}
function Diagram({term,time}){
 const outcome=mailTimeline(term,time)
 const action=mailAction(term)
 if(!outcome||!action)return null
 const recipients=outcome.done?action.to:[]
 return <VocabSvgCanvas bg={colors.bg}>
  <g data-mail-phase={outcome.done?'done':outcome.answering?'answering':outcome.seen?'received':'incoming'}>
   {[...outcome.incoming,...outcome.outgoing].map(({to,route,position,packet},i)=>{
    const isOutgoing=i>=outcome.incoming.length
    if(isOutgoing&&!outcome.answering)return null
    const isActive=isOutgoing?outcome.answering:!outcome.answering
    const line=isOutgoing&&isActive?(packet==='original'?colors.original:colors.reply):colors.neutral
    const vector=[route.end[0]-route.control[0],route.end[1]-route.control[1]]
    const angle=Math.atan2(vector[1],vector[0])*180/Math.PI
    const hasPacket=isActive&&position>.015&&position<.98
    return <g key={(isOutgoing?'out':'in')+to}
      data-mail-leg={isOutgoing?'outgoing':'incoming'} data-mail-destination={to}>
     <path d={routeString(route)} stroke={line} fill="none" strokeWidth={isOutgoing&&isActive?2.4:1.5} strokeDasharray={isOutgoing&&isActive?undefined:'3 5'} />
     <path d="m-5 -3 6 3-6 3" transform={'translate('+route.end.join(' ')+') rotate('+angle+')'}
       fill="none" stroke={line} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
     {hasPacket&&<Packet position={routePoint(route,position)} packet={packet}/>}
    </g>
   })}
   {Object.entries(mailNode).map(([key,{name,x,y}])=>{
    const active=recipients.includes(key)||key==='jo'||(key==='maya'&&!outcome.seen)
    return <g key={key} data-mail-node={key} data-completed-recipient={recipients.includes(key)||undefined}>
     <rect x={x} y={y} width="68" height="29" rx="8" fill={active?'#f4ead0':'#edf0e1'} stroke={active?colors.outline:colors.neutral} strokeWidth={active?1.6:1.15}/>
     <circle cx={x+13} cy={y+14.5} r="5.4" fill={key==='jo'?colors.reply:recipients.includes(key)?colors[action.packet==='original'?'original':'reply']:colors.neutral}/>
     <text x={x+24} y={y+18.8} fontFamily="system-ui, sans-serif" fontSize="13.6" fontWeight={key==='jo'?750:560} fill={colors.dark}>{name}</text>
    </g>
   })}
  </g>
 </VocabSvgCanvas>
}
function useMailPlayer(term,still){
 const host=useRef(null),replayHandler=useRef(()=>{})
 const [time,setTime]=useState(still?mailDuration:0)
 useEffect(()=>{
  const el=host.current
  if(!el)return
  const view=el.closest('.aw-app')
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let now=still?mailDuration:0,visible=!('IntersectionObserver' in window), frame=0,last=null,closed=false
  const reduced=()=>still||media.matches||view?.dataset.motion==='reduced'
  const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=null}
  function tick(at){
    frame=0
    if(closed||!visible||document.hidden||reduced())return
    if(last!==null)now=Math.min(mailDuration,now+Math.min(.055,(at-last)/1000))
    last=at;setTime(now)
    if(now<mailDuration)frame=requestAnimationFrame(tick)
    else last=null
  }
  function sync(){
    if(reduced()){stop();now=mailDuration;setTime(now);return}
    if(!visible||document.hidden){stop();return}
    if(!frame&&now<mailDuration)frame=requestAnimationFrame(tick)
  }
  replayHandler.current=()=>{stop();now=0;setTime(now);sync()}
  if(reduced())now=mailDuration
  setTime(now)
  const observer='IntersectionObserver' in window ? new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}) : null
  observer?.observe(el)
  const mut=view&&new MutationObserver(sync)
  mut?.observe(view,{attributes:true,attributeFilter:['data-motion']})
  document.addEventListener('visibilitychange',sync)
  media.addEventListener?.('change',sync)
  sync()
  return ()=>{closed=true;stop();observer?.disconnect();mut?.disconnect();document.removeEventListener('visibilitychange',sync);media.removeEventListener?.('change',sync)}
 },[term,still])
 return [host,time,()=>replayHandler.current()]
}
export default function VocabularyMailAction({term,still=false,showControls=false,lang='en'}){
 const action=mailAction(term)
 const [host,time,replay]=useMailPlayer(term,still)
 if(!action)return null
 return <div ref={host} className={showControls?'vmd vmd-example':'vmd'} data-mail-action={action.type} data-mail-time={time.toFixed(3)}>
  <Diagram term={term} time={time} />
  {showControls&&<div className="vmd-caption" lang={lang}>
   <p>{copy('incoming',lang)} {copy(action.type,lang)}</p>
   <button type="button" onClick={replay}>{copy('replay',lang)}</button>
  </div>}
 </div>
}
