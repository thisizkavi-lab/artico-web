import { useEffect, useState } from 'react'
import { useLanguage } from './Language'
import Glyph from './Glyph'
import { savedApplicationCourse } from './breadcrumbPaths'
import { foundationSteps } from './content'
import { ORIENTATION_RESPONSE_KEY, parseOrientationAnswers } from './orientationProfile'
import { PLAN_RESPONSE_KEY, readStudyPlan } from './studyPlan'
import { CALENDAR_RESPONSE_KEY, readCalendarSchedule } from './calendarSchedule'
import { CHECKIN_RESPONSE_KEY, checkinOptions, parseCheckins, saveCheckin } from './progressCheckin'
import { resumePath } from './social-fluency/lib/resume.js'
import { isGuidePath } from './learning'
import { useLearnerStore } from './social-fluency/lib/store'
import {
  PLAN_KEY, dayKey, duePhrases, endOfPlan, estimate, initialPlan, pad, readPlan,
  readReviews, routeFor, slotOn, splitSession,
} from './planner/schedule'
import { words } from './planner/words'
import { lessonTitle, prettyDate, Rationale, RouteList, scenarios, spanTime } from './planner/shared'
import PlanEditor from './planner/PlanEditor'
import Week from './planner/Week'
import Recall from './planner/Recall'
import './progress.css'

function Reflection({learning,update,plan,today,w,lang}) {
  const {task,challenge} = scenarios[plan.target]
  const history = parseCheckins(learning.responses?.[CHECKIN_RESPONSE_KEY])
  const previous = history.filter(item=>item.challenge===challenge)
  const [rating,choose] = useState(null)
  function record() {
    update(current=>({
      ...current,
      responses: {
        ...current.responses,
        [CHECKIN_RESPONSE_KEY]:JSON.stringify({v:1,history:saveCheckin(
          parseCheckins(current.responses?.[CHECKIN_RESPONSE_KEY]),{date:today,challenge,rating})}),
      },
    }))
  }
  const recorded = previous.at(-1)?.date===today && previous.at(-1)?.rating===rating
  return <section className="pl-box pl-reflect">
    <h2>{w.checkpoint}</h2><p lang="en">{task}</p>
    <div className="pl-ratings">
      {checkinOptions.map((item,i)=><button className="pl-secondary" key={item.value} aria-pressed={rating===item.value}
        onClick={()=>choose(item.value)}>{w.ratings[i]}</button>)}
    </div>
    <button className="pl-link" disabled={!rating || recorded} onClick={record}>{recorded?w.recorded:w.record}</button>
    {previous.length>0 && <div aria-live="polite">{previous.slice(-3).reverse().map(item=>
      <p key={item.date}>{prettyDate(item.date,lang)} · {w.ratings[checkinOptions.findIndex(opt=>opt.value===item.rating)]}</p>)}</div>}
  </section>
}

function Dashboard({learning,update,plan,save,edit,w,lang,today,review}) {
  const practice = useLearnerStore()
  const reviews = readReviews()
  const due = duePhrases(reviews,practice,learning.saved,today)
  const next = Object.values(reviews).map(r=>r.due).sort()[0]
  const {topics,events} = estimate(plan,today)
  const slot = slotOn(plan,today)
  const expired = endOfPlan(plan)<today
  const lesson = topics[0]
  const length = slot?.minutes ?? events[0]?.minutes ?? 10
  const {recall, study, practice: speaking} = splitSession(length,due.length)
  const title = lesson && lessonTitle(lesson,lang)
  const changeDone = id=>{
    const done = {...plan.done}
    if (done[id]) delete done[id]
    else done[id] = today
    save({...plan,done})
  }
  return <>
    <header className="pl-header">
      <h1>{w.plan}</h1>
      <button className="pl-secondary" onClick={edit}>{w.edit}</button>
    </header>
    <article className="pl-today">
      <div className="pl-meta">{w[plan.target]}<span>{prettyDate(today,lang)}</span></div>
      {plan.vision && <p>{plan.vision}</p>}
      {expired ? <p>{w.over}</p> : <>
        <h2>{slot ? w.day + ' · ' + slot.time + ' · ' + spanTime(length,w) : w.off}</h2>
        {slot && lesson && <p className="pl-allocation">
          {recall > 0 && <span>{w.review} {spanTime(recall,w)}</span>}
          <span>{w.learn} {spanTime(study,w)}</span>
          <span>{w.practice} {spanTime(speaking,w)}</span>
        </p>}
        {slot && length > 45 && <p>{w.breaks}</p>}
        {!slot && events.length>0 && <p>{prettyDate(events[0].key,lang)} · {events[0].time} · {spanTime(length,w)}</p>}
        <details><summary>{w.prep}</summary>{plan.cue && <p>{plan.cue}</p>}<p>{w.ready}</p></details>
      </>}
      <div className="pl-task">
        <div><strong>{w.due} · {due.length}</strong>
          {!due.length && <p>{next ? w.later + ' · ' + prettyDate(next,lang) : w.reviewHint}</p>}
        </div>
        {due.length>0 && <button className="pl-primary" onClick={()=>review({ids:due.slice(0,recall)})}>{w.reviewNow}<Glyph name="arrow"/></button>}
      </div>
      {lesson ? <div className="pl-task">
        <div><small>Social Fluency · {pad(lesson)}</small><h3>{title}</h3>
          <button className="pl-link" onClick={()=>changeDone(lesson)}><Glyph name="check" size={16}/>{w.done}</button>
        </div>
        <div className="pl-buttons">
          <a className={due.length?'pl-secondary':'pl-primary'} href={'#/lesson/'+pad(lesson)+'/study'}>{w.learn}<Glyph name="arrow"/></a>
          <a className="pl-secondary" href={'#/lesson/'+pad(lesson)+'/practice'}>{w.practice}</a>
        </div>
      </div> : <p>{w.checkpoint} · {w[plan.target]}</p>}
      <button className="pl-link" onClick={()=>review({lesson:lesson || routeFor(plan).at(-1), ids:[]})}>
        {w.recall}<Glyph name="arrow" size={16}/>
      </button>
    </article>
    {!expired && <Week {...{plan,today,lang,w,save}}/>}
    <RouteList {...{plan,w,lang}} undo={changeDone}/>
    <Reflection key={plan.target} {...{learning,update,plan,w,today,lang}}/>
    <Rationale w={w}/>
  </>
}

function HomeReview({learning, today, lang, t, w}) {
  const practice = useLearnerStore()
  // Keep the queue stable while rating a phrase changes its next due date.
  const [ids] = useState(() => duePhrases(readReviews(), practice, learning.saved, today).slice(0, 10))
  const finish = () => { window.location.hash = '/home' }
  return <div className="pl-page" lang={lang}>
    {ids.length ? <Recall {...{ids,today,lang,t,finish}} w={{ ...w, back: t('Home'), plan: t('Home') }} />
      : <a className="pl-link" href="#/home"><Glyph name="back"/>{t('Home')}</a>}
  </div>
}

export default function Progress({learning,update,reviewDue}) {
  const {language,activeLanguage:lang,t} = useLanguage()
  const w = words(lang)
  const [today,setToday] = useState(dayKey)
  const [editing,setEditing] = useState(false)
  const [round,setRound] = useState(null)
  useEffect(()=>{
    const tick = ()=>setToday(dayKey())
    const interval = setInterval(tick,60000)
    window.addEventListener('focus',tick)
    return ()=>{clearInterval(interval);window.removeEventListener('focus',tick)}
  },[])
  if (reviewDue) return <HomeReview {...{learning,today,lang,t,w}} />
  const responses = learning.responses ?? {}
  const plan = readPlan(responses[PLAN_KEY])
  const routine = readStudyPlan(responses[PLAN_RESPONSE_KEY])
  const calendar = readCalendarSchedule(responses[CALENDAR_RESPONSE_KEY],routine?.days)
  const goal = parseOrientationAnswers(responses[ORIENTATION_RESPONSE_KEY]).goal
  const foundation = foundationSteps.find(step=>learning.last?.startsWith('/foundation/'+step.id+'/'))
  const chapter = learning.last?.match(/^\/lesson\/(\d+)/)?.[1]
  const course = savedApplicationCourse(learning.last,{language,t})
  const resume = chapter ? lessonTitle(chapter,lang) : course?.title ||
    (foundation && (language==='ja'?foundation.ja:t(foundation.en)))
  function top() { document.getElementById('aw-content')?.scrollTo({top:0,behavior:'instant'}) }
  function save(next) {
    update(current=>({...current,responses:{...current.responses,[PLAN_KEY]:JSON.stringify(next)}}))
  }
  return <div className="pl-page" lang={lang}>
    {round ? <Recall {...{...round,w,t,lang,today}} finish={()=>{setRound(null);top()}}/>
      : editing || !plan ? <PlanEditor initial={plan || initialPlan({routine,calendar,target:goal},today)}
          save={p=>{save(p);setEditing(false);top()}} onCancel={plan ? ()=>{setEditing(false);top()} : null}
          {...{w,lang,today}}/>
      : <Dashboard {...{learning,update,plan,save,w,lang,today}} edit={()=>{setEditing(true);top()}}
          review={data=>{setRound(data);top()}}/>}
    {!round && <div className="pl-links">
      {learning.last && !isGuidePath(learning.last) && resume && <a className="aw-progress-resume" href={'#'+resumePath(learning.last)}>
        <Glyph name="play"/>{resume}<Glyph name="chevronRight"/></a>}
      <a href="#/saved"><Glyph name="save"/>{t('Saved phrases')} · {learning.saved.length}<Glyph name="chevronRight"/></a>
      <a href="#/foundation/orientation/practice"><Glyph name="book"/>{w.self}<Glyph name="chevronRight"/></a>
    </div>}
  </div>
}
