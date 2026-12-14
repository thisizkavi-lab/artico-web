import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { sanitizeLearning, emptyLearning } from '../learning.js'
import { words } from './words.js'
import {
  PLAN_KEY, initialPlan, readPlan, estimate, shift, slotOn, routeFor, goals, sessions,
  revise, duePhrases, validPhrase, lessonOf, calendarText, googleEvent, endOfPlan, eventDates, splitSession, durations
} from './schedule.js'

const start = '2026-12-14'
const plan = { ...initialPlan({target:'connect'}, start),level:1 }

test('Existing planning settings seed a new week and survive the app storage boundary',()=>{
  const old = initialPlan({routine:{days:5,minutes:45},calendar:{days:['TU','SA'],time:'16:15'},target:'build'},start)
  assert.equal(old.slots[1].minutes,45)
  assert.equal(old.slots[5].time,'16:15')
  assert.equal(old.slots[0],null)
  const hydrated = sanitizeLearning({...emptyLearning,responses:{[PLAN_KEY]:JSON.stringify(plan)}})
  assert.deepEqual(readPlan(hydrated.responses[PLAN_KEY]),plan)
  for (const patch of [{target:'__proto__'},{start:'2026-02-30'},{slots:[]},{level:-1},{weeks:500},{slots:Array(7).fill({time:'25:00',minutes:5})}])
    assert.equal(readPlan(JSON.stringify({...plan,...patch})),null)
  assert.equal(readPlan('!'),null)
})

test('Plan effort compares actual available minutes with planned lesson blocks',()=>{
  const work = estimate(plan)
  assert.equal(work.events.length,24)
  assert.equal(work.minutes,480)
  assert.equal(work.budget,495)
  assert.equal(work.minimum,21)
  assert.equal(estimate({...plan,done:{2:start}}).budget,450)
  assert.equal(estimate(plan,'2030-01-01').minimum,null)
  assert.ok(routeFor({...plan,level:0}).length > routeFor({...plan,level:3}).length)
})

test('One date can move while recurrent slots stay intact and calendar copies preserve duration',()=>{
  const custom = {...plan,exceptions:{[start]:null,'2026-12-15':{time:'23:55',minutes:45}}}
  assert.equal(slotOn(custom,start),null)
  assert.equal(slotOn(custom,shift(start,7)).minutes,20)
  assert.equal(endOfPlan(custom), '2027-02-07')
  const rows = sessions(custom)
  const event = rows[0]
  assert.equal(event.key,'2026-12-15')
  const [a,b] = eventDates(event)
  assert.notEqual(a,b)
  const url = new URL(googleEvent(event, 'Study'))
  assert.equal(url.searchParams.get('dates'),a+'/'+b)
  assert.equal(url.searchParams.get('action'),'TEMPLATE')
  const file = calendarText(rows,'Study')
  assert.equal((file.match(/BEGIN:VEVENT/g)||[]).length,24)
  assert.ok(file.includes('DTSTART:'+a+'\r\nDTEND:'+b))
  assert.equal(shift('2028-02-28',1),'2028-02-29')
  assert.equal(shift('2026-03-08',1),'2026-03-09')
})

test('Session guidance fits a short day and leaves time for speaking even with a backlog',()=>{
  assert.deepEqual(splitSession(5,0),{recall:0,study:2,practice:3})
  assert.deepEqual(splitSession(20,4),{recall:4,study:8,practice:8})
  for(const minutes of durations) for(const due of [0,1,2,10,300]){
    const {recall,study,practice} = splitSession(minutes,due)
    assert.equal(recall + study + practice, minutes)
    assert.ok(recall <= due && recall <= 10 && recall <= minutes/3)
    assert.ok(practice >= study && study >= 2)
  }
})

test('The review clock advances on delayed recall, never on rapid same-day repeats',()=>{
  let r = revise(null,'comfortable',start)
  assert.equal(r.due,'2026-12-15')
  assert.deepEqual(revise(r,'comfortable',start),r)
  r = revise(r,'comfortable',r.due)
  assert.equal(r.stage,1)
  assert.equal(r.due,'2026-12-18')
  r = revise(r,'comfortable',r.due)
  assert.equal(r.due,'2026-12-25')
  assert.equal(revise(r,'comfortable','2026-12-19').due,'2026-12-25')
  assert.equal(revise(r,'needs-work','2026-12-20').due,'2026-12-21')
  const practice={savedPhraseIds:['l1-st-1','l1-st-2'],phraseRatings:{'l2-p-1':'needs-work'}}
  assert.deepEqual(duePhrases({'l1-st-1':r},practice,['l1-st-2','legacy'],'2026-12-24'),['l2-p-1','l1-st-2'])
})

test('Every suggested path has actual responses and all 145 lessons use schedulable IDs',()=>{
  const planned = new Set()
  for(const target of Object.keys(goals)) for (const level of [0,1,2,3]){
    const ids=routeFor({...plan,level,target})
    assert.equal(ids.length,new Set(ids).size)
    ids.forEach(id=>planned.add(id))
  }
  for(let n=1;n<=145;n++){
    const data=JSON.parse(readFileSync(new URL('../../../public/social-fluency/lessons/lesson-'+n+'.json',import.meta.url)))
    if(planned.has(n)) assert.ok(data.practicePhrases.filter(p=>p.coupledReply?.en).length>=3,'lesson '+n)
    for(const p of data.practicePhrases) {
      assert.ok(validPhrase(p.id))
      assert.equal(lessonOf(p.id),n)
    }
  }
})
test('Explanation language choices include the full planner',()=>{
  for(const lang of ['en','ja','ne','zh','ko']){
    const w=words(lang)
    assert.equal(w.steps.length,3)
    assert.equal(w.levels.length,4)
    assert.equal(w.ratings.length,3)
    assert.ok(Object.values(w).every(Boolean))
  }
})
