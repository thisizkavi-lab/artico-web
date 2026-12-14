import { asDate, routeFor, pad } from './schedule'
import { findSocialLessonMeta, resolveLocalized } from '../social-fluency/catalog'
import Glyph from '../Glyph'

export const scenarios = {
  connect: { icon:'messages', challenge:'conversationalist', task:'Meet a neighbour. Ask about their weekend and follow up on one detail.' },
  explore: { icon:'globe', challenge:'explorer', task:'At a station, ask for directions and confirm which train to take.' },
  build: { icon:'briefcase', challenge:'collaborator', task:'Give a short project update, flag a delay and agree on a next step.' },
  exchange: { icon:'school', challenge:'thinker', task:'Explain your view, give a reason and ask a classmate what they think.' },
  share: { icon:'book', challenge:'storyteller', task:'Tell a friend a one-minute story about a plan that went wrong.' },
}
export const prettyDate = (key,lang) => asDate(key).toLocaleDateString(lang,{month:'short',day:'numeric'})
export const spanTime = (minutes,w) => {
  if (minutes < 60) return minutes + ' ' + w.minutes
  const rest = minutes % 60
  return Math.floor(minutes/60) + ' ' + w.hour + (rest ? ' ' + rest + ' ' + w.minutes : '')
}
export const lessonTitle = (id,lang) => {
  const lesson = findSocialLessonMeta(id)
  return (resolveLocalized(lesson?.localizedTitle,lang) || lesson?.title || '').replaceAll('*','')
}

export function LinkBack({w,action}) {
  return <button className="pl-link" type="button" onClick={action}><Glyph name="back"/>{w.back}</button>
}
export function Rationale({w}) {
  return <details className="pl-info"><summary>{w.howPlan}</summary>
    <p>{w.budget}</p><p>{w.spacing}</p>
    <p><a href="https://doi.org/10.1111/lang.12479" target="_blank" rel="noreferrer">Kim &amp; Webb (2022) ↗</a>
      {' · '}<a href="https://pubmed.ncbi.nlm.nih.gov/33683913/" target="_blank" rel="noreferrer">Yang et al. (2021) ↗</a></p>
  </details>
}
export function RouteList({plan,w,lang,undo}) {
  return <details className="pl-box pl-list">
    <summary>{w.path} <span>{routeFor(plan).length}</span></summary>
    {routeFor(plan).map(id => <div key={id}>
      <a href={'#/lesson/'+pad(id)+'/study'} target={undo ? undefined : '_blank'} rel="noreferrer">
        <small>{pad(id)}</small>{lessonTitle(id,lang)}
      </a>
      {plan.done[id] && <span>{prettyDate(plan.done[id],lang)}</span>}
      {plan.done[id] && undo && <button type="button" className="pl-link" onClick={()=>undo(id)}>{w.undo}</button>}
    </div>)}
  </details>
}
