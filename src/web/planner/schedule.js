import { WEEKDAYS, defaultCalendarSchedule } from '../calendarSchedule.js'

// All dates are calendar dates in the learner's local time zone. Never add 24h
// to a timestamp to advance a local day (daylight saving days vary in length).
export const PLAN_KEY = 'progress-learning-plan'
export const pad = number => String(number).padStart(2, '0')
export const dayKey = (date = new Date()) =>
  [date.getFullYear(), pad(date.getMonth() + 1), pad(date.getDate())].join('-')
export const asDate = key => new Date(key + 'T12:00:00')
export function shift(key, n) {
  const date = asDate(key)
  date.setDate(date.getDate() + n)
  return dayKey(date)
}
export const weekday = key => (asDate(key).getDay() + 6) % 7
export const isDay = key => typeof key === 'string' && /^\d{4}-\d\d-\d\d$/.test(key) && shift(key, 0) === key
const validSlot = v => v && typeof v.time === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(v.time)
  && Number.isInteger(v.minutes) && v.minutes >= 5 && v.minutes <= 180

// Deliberate sequences of actual Artico lesson numbers. Entry practice changes
// with the learner's own example, independently of their preferred context.
const introductions = [[1, 2, 3, 4], [2, 3, 4], [3, 4], [145]]
export const goals = {
  connect: [11, 12, 13, 14, 35, 17, 18, 28],
  explore: [42, 60, 61, 66, 45, 51, 64, 67],
  build: [83, 84, 85, 86, 88, 89, 95, 96],
  exchange: [78, 80, 81, 113, 138, 139, 140, 142],
  share: [25, 38, 111, 125, 131, 132, 133, 134],
}
export const routeFor = plan => [...introductions[plan.level], ...goals[plan.target]]
export const durations = [5,10,15,20,25,30,45,60,75,90,120,150,180]
export function initialPlan({ routine, calendar, target }, today = dayKey()) {
  const old = calendar ?? defaultCalendarSchedule(routine?.days ?? 3)
  return {
    v: 1, start: today, weeks: 8, level: null, target: Object.hasOwn(goals, target) ? target : null,
    vision: '', cue: '', exceptions: {}, done: {},
    slots: WEEKDAYS.map(day => old.days.includes(day)
      ? { minutes: routine?.minutes ?? 20, time: old.time } : null),
  }
}
export function readPlan(value) {
  if (!value || typeof value !== 'string') return null
  try {
    const p = JSON.parse(value)
    if (p?.v !== 1 || !isDay(p.start) || ![4,8,12,16].includes(p.weeks)
      || ![0,1,2,3].includes(p.level) || typeof p.target !== 'string' || !Object.hasOwn(goals, p.target)
      || !Array.isArray(p.slots) || p.slots.length !== 7 || !p.slots.some(validSlot)
      || !p.slots.every(slot => slot === null || validSlot(slot))) return null
    const safeEntries = (value, check) => Object.fromEntries(Object.entries(value ?? {}).filter(check))
    return {
      v: 1, start: p.start, weeks: p.weeks, level: p.level, target: p.target,
      vision: typeof p.vision === 'string' ? p.vision.slice(0,140) : '',
      cue: typeof p.cue === 'string' ? p.cue.slice(0,80) : '',
      slots: p.slots,
      exceptions: safeEntries(p.exceptions, ([key,v]) => isDay(key) && (v === null || validSlot(v))),
      done: safeEntries(p.done, ([id, date]) => routeFor(p).includes(Number(id)) && isDay(date)),
    }
  } catch { return null }
}
export const endOfPlan = plan => shift(plan.start, plan.weeks * 7 - 1)
export const slotOn = (plan, key) => key < plan.start || key > endOfPlan(plan) ? null
  : Object.hasOwn(plan.exceptions, key) ? plan.exceptions[key] : plan.slots[weekday(key)]

export function sessions(plan, from = plan.start) {
  return Array.from({ length: plan.weeks * 7 }, (_, i) => shift(plan.start, i))
    .filter(key => key >= from)
    .flatMap(key => {
      const slot = slotOn(plan, key)
      return slot ? [{ ...slot, key }] : []
    })
}
export function estimate(plan, from = plan.start) {
  const events = sessions(plan, from)
  const minutes = events.reduce((n,x) => n + x.minutes, 0)
  const topics = routeFor(plan).filter(n => !plan.done[n])
  // A transparent workload assumption, never an hours-to-proficiency formula.
  const budget = topics.length * 45
  const minimum = events.length ? Math.ceil(budget / events.length) : null
  return { events, minutes, minimum, budget, topics }
}

// Suggest a minute per due phrase, leaving at least two thirds of the session
// available for study and speaking. Put an odd spare minute towards speaking.
export function splitSession(minutes, due) {
  const recall = Math.min(due, 10, Math.floor(minutes / 3))
  const study = Math.floor((minutes - recall) / 2)
  return { recall, study, practice: minutes - recall - study }
}

export const intervals = [1, 3, 7, 14, 30, 60]
export const REVIEW_KEY = 'artico.phrase-review.v1'
export const validPhrase = id => /^l([1-9]|[1-9]\d|1[0-3]\d|14[0-5])-[a-zA-Z0-9_-]{1,80}$/.test(id)
export const lessonOf = id => Number(id.slice(1).split('-')[0])
export function readReviews() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(REVIEW_KEY))
    return Object.fromEntries(Object.entries(raw ?? {}).filter(([id, r]) =>
      validPhrase(id) && isDay(r?.due) && isDay(r?.last) &&
      Number.isInteger(r.stage) && r.stage >= 0 && r.stage < intervals.length))
  } catch { return {} }
}

// Advancing takes a successful delayed retrieval. Re-rating the same day
// cannot push a card weeks into the future, and a miss brings it back tomorrow.
export function revise(prior, rating, day) {
  const matured = prior && prior.due <= day && prior.last !== day
  let stage = prior?.stage ?? 0
  if (rating === 'needs-work') stage = 0
  else if (rating === 'practicing') stage = Math.min(stage, 1)
  else if (matured) stage = Math.min(stage + 1, intervals.length - 1)
  const due = shift(day, intervals[stage])
  return { stage, last: day, due: prior && !matured && prior.due < due ? prior.due : due }
}
export function recordRecall(id, rating, day = dayKey()) {
  if (!validPhrase(id)) return
  const records = readReviews()
  if (!rating) delete records[id]
  else records[id] = revise(records[id], rating, day)
  try {
    window.localStorage.setItem(REVIEW_KEY, JSON.stringify(records))
    return records
  } catch { return null }
}
export function duePhrases(reviews, practice, saved, day = dayKey()) {
  const memoryCards = practice?.memoryCards ?? {}
  // A phrase explicitly saved, selected, or rated enters spaced repetition.
  // If an FSRS card exists in `practice.memoryCards`, its FSRS due date is authoritative.
  const ids = new Set([
    ...Object.keys(memoryCards),
    ...Object.keys(reviews ?? {}),
    ...(saved ?? []),
    ...(practice?.savedPhraseIds ?? []),
    ...Object.keys(practice?.phraseRatings ?? {}),
  ])
  const dueDateFor = (id) => memoryCards[id]?.due ?? reviews?.[id]?.due ?? null
  return [...ids]
    .filter((id) => {
      if (!validPhrase(id)) return false
      const due = dueDateFor(id)
      return !due || due <= day
    })
    .sort((a, b) => {
      const aDue = dueDateFor(a) ?? day
      const bDue = dueDateFor(b) ?? day
      return (
        aDue.localeCompare(bDue) ||
        Number(practice?.phraseRatings?.[b] === 'needs-work') -
          Number(practice?.phraseRatings?.[a] === 'needs-work')
      )
    })
}

export function eventDates({ key, time, minutes }) {
  const start = new Date(key + 'T' + time + ':00')
  const end = new Date(start.getTime() + minutes * 60000)
  const stamp = d => d.toISOString().replace(/[-:]/g, '').slice(0,15) + 'Z'
  return [stamp(start), stamp(end)]
}
export function googleEvent(event, title) {
  const url = new URL('https://calendar.google.com/calendar/render')
  url.searchParams.set('action','TEMPLATE')
  url.searchParams.set('text','artico · ' + title)
  url.searchParams.set('dates', eventDates(event).join('/'))
  url.searchParams.set('ctz', Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC')
  return url.toString()
}
export function calendarText(events, title, now = new Date()) {
  const stamp = now.toISOString().replace(/[-:]/g, '').slice(0,15) + 'Z'
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Artico//Learning plan//EN','CALSCALE:GREGORIAN']
  for (const event of events) {
    const [start, end] = eventDates(event)
    lines.push('BEGIN:VEVENT', 'UID:artico-' + event.key + '@artico.local', 'DTSTAMP:' + stamp,
      'DTSTART:' + start, 'DTEND:' + end, 'SUMMARY:artico · ' + title, 'END:VEVENT')
  }
  return [...lines,'END:VCALENDAR',''].join('\r\n')
}
