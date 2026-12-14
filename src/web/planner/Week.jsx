import { useState } from 'react'
import { asDate, calendarText, endOfPlan, googleEvent, sessions, shift, slotOn, weekday } from './schedule'
import { prettyDate, spanTime } from './shared'
import { TimeFields } from './PlanEditor'
import Glyph from '../Glyph'

function exportWeek(events, title) {
  const url = URL.createObjectURL(new Blob([calendarText(events,title)], {type:'text/calendar;charset=utf-8'}))
  const link = document.createElement('a')
  link.href = url
  link.download = 'artico-' + events[0].key + '.ics'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(url), 2000)
}

function Day({ plan, selected, save, lang, today, w }) {
  const slot = slotOn(plan, selected)
  const [editing,setEditing] = useState(false)
  const [temp,setTemp] = useState(slot || plan.slots.find(Boolean))
  const title = prettyDate(selected,lang)
  function adjust(next) {
    save({...plan,exceptions:{ ...plan.exceptions,[selected]:next }})
    setEditing(false)
  }
  if (editing) return <form className="pl-day-edit" onSubmit={event=>{event.preventDefault();adjust(temp)}}>
    <TimeFields slot={temp} onChange={setTemp} w={w} label={title}/>
    <button className="pl-secondary" type="submit">{w.save}</button>
    {slot && <button className="pl-link" type="button" onClick={()=>adjust(null)}>{w.off}</button>}
    <button type="button" className="pl-link" onClick={()=>setEditing(false)}>{w.cancel}</button>
  </form>
  return <div className="pl-day-detail">
    <strong>{title} · {slot ? slot.time + ' · ' + spanTime(slot.minutes,w) : w.off}</strong>
    {selected>=today && <button className="pl-link" onClick={()=>{setTemp(slot || plan.slots.find(Boolean));setEditing(true)}}>{slot?w.change:w.add}</button>}
    {slot && selected>=today && <a className="pl-link" target="_blank" rel="noreferrer"
      href={googleEvent({...slot,key:selected},w.scheduleLabel)}>{w.calendar} ↗</a>}
  </div>
}

export default function Week({plan,today,lang,w,save}) {
  const end = endOfPlan(plan)
  const [chosen,setChosen] = useState(today)
  const selected = chosen < plan.start || chosen > end ? plan.start : chosen
  const monday = shift(selected,-weekday(selected))
  const events = sessions(plan,today)
  function move(amount) {
    const key = shift(selected,amount)
    setChosen(key < plan.start ? plan.start : key > end ? end : key)
  }
  return <section className="pl-box pl-week">
    <header>
      <h2>{shift(today,-weekday(today)) === monday ? w.week :
        prettyDate(monday,lang)+' – '+prettyDate(shift(monday,6),lang)}</h2>
      <button aria-label={w.prev} disabled={monday<=plan.start} onClick={()=>move(-7)}><Glyph name="back"/></button>
      <button aria-label={w.nextWeek} disabled={shift(monday,6)>=end} onClick={()=>move(7)}><Glyph name="arrow"/></button>
    </header>
    <div className="pl-days">{Array.from({length:7},(_,i)=>{
      const key = shift(monday,i)
      const date = asDate(key)
      const slot = slotOn(plan,key)
      return <button key={key} disabled={key<plan.start||key>end} aria-pressed={key===selected}
        aria-current={key===today?'date':undefined}
        aria-label={date.toLocaleDateString(lang,{dateStyle:'full'}) + ' · ' + (slot ? slot.time : w.off)}
        onClick={()=>setChosen(key)}>
        <small>{date.toLocaleDateString(lang,{weekday:'short'})}</small><strong>{date.getDate()}</strong>
        <span>{slot?.time || '–'}</span>
      </button>
    })}</div>
    <Day key={selected} {...{plan,today,selected,save,lang,w}}/>
    <footer>
      <button className="pl-link" disabled={!events.length} onClick={()=>exportWeek(events,w.scheduleLabel)}>{w.export}</button>
      <small>{w.calendarNote}</small>
    </footer>
  </section>
}
