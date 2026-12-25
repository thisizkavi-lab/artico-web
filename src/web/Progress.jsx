import { useState, useEffect, lazy, Suspense } from 'react'
import { useLanguage } from './Language'
import { useAccount } from './account/AccountContext'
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
import { MemoryForecastCard } from './planner/MemoryForecastCard'
import { prioritizeDueCards, shiftDayKey, summarizeMemory } from './planner/fsrs'
import './progress.css'

const MemoryFocusReview = lazy(() =>
  import('./planner/MemoryFocusReview').then((m) => ({ default: m.MemoryFocusReview })),
)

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
  const memoryCards = practice.memoryCards ?? {}
  const memorySummary = summarizeMemory(memoryCards, today)
  const legacyNext = Object.values(reviews).map(r=>r.due).sort()[0] ?? null
  const next = [memorySummary.nextDueDay, legacyNext].filter(Boolean).sort()[0] ?? null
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
  const startFocusReview = (previewTomorrow = false) => {
    const day = previewTomorrow ? shiftDayKey(today, 1) : today
    const fsrsIds = prioritizeDueCards(memoryCards, day, {
      maxCount: Math.max(10, recall || 10),
      includeUpcoming: previewTomorrow,
    }).map(c => c.id)
    const merged = [...new Set([...fsrsIds, ...(previewTomorrow ? [] : due)])].slice(0, Math.max(10, recall || 10))
    if (!merged.length) return
    review({ ids: merged, reviewDay: day, previewMode: previewTomorrow })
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
        {due.length>0 && <button className="pl-primary" onClick={()=>startFocusReview(false)}>{w.reviewNow}<Glyph name="arrow"/></button>}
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
    <div style={{ marginTop: '18px' }}>
      <MemoryForecastCard
        cards={memoryCards}
        today={today}
        lang={lang}
        onStartReview={due.length > 0 ? () => startFocusReview(false) : undefined}
        onPreviewTomorrow={memorySummary.enrolledCount > 0 ? () => startFocusReview(true) : undefined}
      />
    </div>
    {!expired && <Week {...{plan,today,lang,w,save}}/>}
    <RouteList {...{plan,w,lang}} undo={changeDone}/>
    <Reflection key={plan.target} {...{learning,update,plan,w,today,lang}}/>
    <Rationale w={w}/>
  </>
}

function HomeReview({learning, today, lang, t}) {
  const practice = useLearnerStore()
  // Keep the queue stable while rating a phrase changes its next due date.
  const [ids] = useState(() => {
    const fsrsDue = prioritizeDueCards(practice.memoryCards ?? {}, today, { maxCount: 10 }).map(c => c.id)
    const legacyDue = duePhrases(readReviews(), practice, learning.saved, today)
    return [...new Set([...fsrsDue, ...legacyDue])].slice(0, 10)
  })
  const finish = () => { window.location.hash = '/home' }
  return <div className="pl-page" lang={lang}>
    {ids.length ? (
      <MemoryFocusReview
        phraseIds={ids}
        reviewDay={today}
        lang={lang}
        onClose={finish}
      />
    ) : (
      <a className="pl-link" href="#/home"><Glyph name="back"/>{t('Home')}</a>
    )}
  </div>
}

const GUEST_PROGRESS_COPY = {
  en: {
    title: 'Sign in to save your progress',
    body: 'All open courses are free to study right away. Sign in to save your progress and sync across devices.',
    cta: 'Sign in',
  },
  ja: {
    title: 'ログインして進捗を保存',
    body: '公開中のコースはすべて無料で学べます。ログインすると学習記録を保存し、端末間で同期できます。',
    cta: 'サインイン',
  },
  ne: {
    title: 'प्रगति सुरक्षित गर्न साइन इन गर्नुहोस्',
    body: 'खुला भएका सबै पाठ्यक्रम निःशुल्क सिक्न सकिन्छ। प्रगति सुरक्षित राख्न र सबै डिभाइसमा सिङ्क गर्न साइन इन गर्नुहोस्।',
    cta: 'साइन इन',
  },
  zh: {
    title: '登录以保存学习进度',
    body: '所有已开放课程均可免费学习。登录后即可保存学习记录并跨设备同步。',
    cta: '登录',
  },
  ko: {
    title: '로그인하여 학습 진도 저장',
    body: '공개된 모든 코스를 무료로 학습할 수 있어요. 로그인하면 진도를 저장하고 기기 간 동기화할 수 있습니다.',
    cta: '로그인',
  },
}

export default function Progress({learning,update,reviewDue}) {
  const {language,activeLanguage:lang,t} = useLanguage()
  const { enabled: accountsEnabled, loading: accountLoading, user, openSignInModal } = useAccount()
  const w = words(lang)
  const guestCopy = GUEST_PROGRESS_COPY[lang] ?? GUEST_PROGRESS_COPY.en
  const practice = useLearnerStore()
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
  const memoryCards = practice.memoryCards ?? {}
  const memorySummary = summarizeMemory(memoryCards, today)
  function top() { document.getElementById('aw-content')?.scrollTo({top:0,behavior:'instant'}) }
  function save(next) {
    update(current=>({...current,responses:{...current.responses,[PLAN_KEY]:JSON.stringify(next)}}))
  }
  function launchLooseMemoryReview(previewTomorrow = false) {
    const day = previewTomorrow ? shiftDayKey(today, 1) : today
    const ids = prioritizeDueCards(memoryCards, day, {
      maxCount: 10,
      includeUpcoming: previewTomorrow,
    }).map(c => c.id)
    if (!ids.length) return
    setRound({ ids, reviewDay: day, previewMode: previewTomorrow })
    top()
  }
  return <div className="pl-page" lang={lang}>
    {accountsEnabled && !accountLoading && !user && !round && (
      <section className="pl-guest-save" aria-label={guestCopy.title}>
        <div className="pl-guest-save-copy">
          <strong>{guestCopy.title}</strong>
          <p>{guestCopy.body}</p>
        </div>
        <button
          type="button"
          className="pl-primary"
          onClick={() => openSignInModal('#/progress', { showTour: false, initialIntent: 'signin' })}
        >
          {guestCopy.cta}
        </button>
      </section>
    )}
    {round ? (
      round.ids?.length ? (
        <Suspense fallback={null}>
          <MemoryFocusReview
            phraseIds={round.ids}
            reviewDay={round.reviewDay || today}
            previewMode={Boolean(round.previewMode)}
            lang={lang}
            onClose={()=>{setRound(null);top()}}
          />
        </Suspense>
      ) : (
        <Recall {...{...round,w,t,lang,today}} finish={()=>{setRound(null);top()}}/>
      )
    ) : editing || !plan ? <>
        {!editing && memorySummary.enrolledCount > 0 && (
          <div style={{ marginBottom: '22px' }}>
            <MemoryForecastCard
              cards={memoryCards}
              today={today}
              lang={lang}
              onStartReview={memorySummary.dueTodayCount > 0 ? () => launchLooseMemoryReview(false) : undefined}
              onPreviewTomorrow={() => launchLooseMemoryReview(true)}
            />
          </div>
        )}
        <PlanEditor initial={plan || initialPlan({routine,calendar,target:goal},today)}
          save={p=>{save(p);setEditing(false);top()}} onCancel={plan ? ()=>{setEditing(false);top()} : null}
          {...{w,lang,today}}/>
      </>
      : <Dashboard {...{learning,update,plan,save,w,lang,today}} edit={()=>{setEditing(true);top()}}
          review={data=>{setRound(data);top()}}/>}
    {!round && <div className="pl-links">
      {learning.last && !isGuidePath(learning.last) && resume && <a className="aw-progress-resume" href={'#'+resumePath(learning.last)}>
        <Glyph name="play"/>{resume}<Glyph name="chevronRight"/></a>}
      <a href="#/saved"><Glyph name="save"/>{t('Saved phrases')} · {learning.saved.length}<Glyph name="chevronRight"/></a>
      <a href="#/self-assessment"><Glyph name="book"/>{w.self}<Glyph name="chevronRight"/></a>
    </div>}
  </div>
}
