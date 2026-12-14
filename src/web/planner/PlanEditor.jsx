import { useRef, useState } from 'react'
import { LinkBack, RouteList, Rationale, prettyDate, spanTime, scenarios } from './shared'
import { durations, goals, estimate, endOfPlan, shift, weekday, asDate } from './schedule'
import Glyph from '../Glyph'
import CurriculumIcon from '../CurriculumIcon'
import PathArtwork from '../PathArtwork'

export function TimeFields({ w, label, slot, onChange }) {
  return <div className="pl-time">
    <input type="time" required aria-label={label + ' · ' + w.startTime} value={slot.time}
      onChange={e => onChange({ ...slot, time: e.target.value })} />
    <select aria-label={label + ' · ' + w.duration} value={slot.minutes}
      onChange={e => onChange({ ...slot, minutes: Number(e.target.value) })}>
      {durations.map(n => <option key={n} value={n}>{spanTime(n,w)}</option>)}
    </select>
  </div>
}

function Schedule({ draft, change, w, lang, today }) {
  const { minutes, topics, events, minimum, budget } = estimate(draft, today)
  const monday = shift(today,-weekday(today))
  function slotChange(i, value) {
    change({ slots: draft.slots.map((slot,index) => index === i ? value : slot) })
  }
  return <>
    <div className="pl-period">
      <strong>{w.planLength}</strong>
      <div>{[4,8,12,16].map(n => <button type="button" key={n} aria-pressed={draft.weeks === n}
        onClick={() => change({ weeks:n, start: endOfPlan({...draft,weeks:n}) < today ? today : draft.start })}>{n} {w.weeks}</button>)}</div>
    </div>
    <div className="pl-editor-grid">
      <section className="pl-box pl-slots">
        {draft.slots.map((slot,i) => {
          const label = asDate(shift(monday,i)).toLocaleDateString(lang, {weekday:'long'})
          return <div key={i}>
            <label><input type="checkbox" checked={!!slot} onChange={() => slotChange(i,slot ? null :
              { ...(draft.slots.find(Boolean) ?? {minutes:20,time:'19:00'}) })} />{label}</label>
            {slot ? <TimeFields label={label} w={w} slot={slot} onChange={value => slotChange(i,value)} />
              : <small>{w.off}</small>}
          </div>
        })}
      </section>
      <aside className="pl-preview" aria-live="polite">
        <strong>{w.available}</strong>
        <h2>{spanTime(minutes,w)}</h2>
        <p>{events.length} {w.session} · {prettyDate(draft.start,lang)} – {prettyDate(endOfPlan(draft),lang)}</p>
        <hr />
        {minimum !== null && draft.slots.some(Boolean) ? <>
          <strong>{w.average}</strong>
          <h3>{minimum} {w.per}</h3>
          <p>{topics.length} × 45 {w.minutes} = {spanTime(budget,w)}</p>
          {budget > minutes && <p className="pl-notice">{w.short}</p>}
        </> : <p>{w.noSlots}</p>}
        <Rationale w={w} />
      </aside>
    </div>
    <label className="pl-field">{w.habit}
      <input type="text" value={draft.cue} onChange={e => change({cue:e.target.value})}
        maxLength={80} placeholder={w.habitExample} />
    </label>
    <RouteList plan={draft} w={w} lang={lang}/>
  </>
}

export default function PlanEditor({ initial, today, w, lang, save, onCancel }) {
  const [step, setStep] = useState(onCancel ? 2 : 0)
  const [draft,setDraft] = useState(() => today > endOfPlan(initial)
    ? { ...initial, start: today, exceptions:{}, done:{} } : initial)
  const heading = useRef(null)
  const change = patch => setDraft(d => ({ ...d,...patch }))
  function go(to) {
    setStep(to)
    const main = heading.current.closest('main')
    if (main) main.scrollTop = 0
    heading.current.focus({preventScroll:true})
  }
  const levels = draft.level !== null
  const chosen = levels && draft.target
  const allowed = [levels, chosen, chosen && draft.slots.some(Boolean) && estimate(draft,today).events.length > 0][step]
  function submit(event) {
    event.preventDefault()
    if (!allowed) return
    if (step < 2) return go(step+1)
    save({ ...draft, vision:draft.vision.trim(), cue:draft.cue.trim() })
  }
  return <form onSubmit={submit} className="pl-editor">
    <header className="pl-header" ref={heading} tabIndex={-1}>
      <h1>{w.plan}</h1>
      {onCancel && <button type="button" className="pl-link" onClick={onCancel}>{w.cancel}</button>}
    </header>
    <div className="pl-steps">
      {w.steps.map((label,i) => <button type="button" key={i} disabled={i === 1 ? !levels : i === 2 && !chosen}
        aria-current={step===i ? 'step' : undefined} onClick={() => go(i)}>
        <span>{i+1}</span>{label}
      </button>)}
    </div>
    {step === 0 ? <>
      <article className="pl-question">
        <div><p>{w.scene}</p>
          <h2 lang="en">“How did you hear about this class?”</h2>
          <p>{w.attempt}</p>
          <details><summary>{w.example}</summary><p lang="en">A friend told me about it. She took it last year. How about you?</p></details>
        </div>
        <PathArtwork name="social"/>
      </article>
      <fieldset className="pl-box pl-choices"><legend>{w.how}</legend>
        {w.levels.map((label,level) => <label key={level}>
          <input type="radio" name="level" value={level} checked={draft.level===level}
            onChange={()=>change({level})} />{label}
        </label>)}
      </fieldset>
    </> : step === 1 ? <>
      <h2>{w.goal}</h2>
      <fieldset className="pl-box pl-choices pl-goals"><legend>{w.aim}</legend>
        {Object.keys(goals).map(target => <label key={target}>
          <CurriculumIcon name={scenarios[target].icon} size={23}/>
          <span><strong>{w[target]}</strong><small lang="en">{scenarios[target].task}</small></span>
          <input type="radio" name="target" checked={draft.target===target} onChange={()=>change({target})} />
        </label>)}
      </fieldset>
      <label className="pl-field">{w.custom}<input type="text" value={draft.vision}
        maxLength={140} onChange={e=>change({vision:e.target.value})} /></label>
    </> : <>
      <h2>{w.schedule}</h2><p>{w.days}</p>
      <Schedule draft={draft} change={change} w={w} lang={lang} today={today}/>
    </>}
    <footer className="pl-actions">
      {step > 0 ? <LinkBack w={w} action={()=>go(step-1)}/> : <span/>}
      <button type="submit" className="pl-primary" disabled={!allowed}>
        {step === 2 ? w.save : w.next}<Glyph name={step === 2 ? 'check' : 'arrow'}/>
      </button>
    </footer>
  </form>
}
