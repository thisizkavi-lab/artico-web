import { normalizeName } from './profileIdentity.js'
import { dayKey, isDay, shift } from './planner/schedule.js'

// Only the last local calendar day (not the name or an exact time) is saved.
// A returning learner sees the same choice all day after a break.
export const HOME_GREETING_KEY = 'artico.home-greeting.v1'

const templates = {
  en: {
    intro: ['Welcome to artico.', 'Welcome to artico, {name}.'],
    back: ['Welcome back.', 'Welcome back, {name}.'],
    morning: ['Good morning.', 'Good morning, {name}.'],
    afternoon: ['Good afternoon.', 'Good afternoon, {name}.'],
    evening: ['Good evening.', 'Good evening, {name}.'],
  },
  ja: {
    intro: ['artico へようこそ', '{name}さん、artico へようこそ'],
    back: ['おかえりなさい', '{name}さん、おかえりなさい'],
    morning: ['おはようございます', '{name}さん、おはようございます'],
    afternoon: ['こんにちは', '{name}さん、こんにちは'],
    evening: ['こんばんは', '{name}さん、こんばんは'],
  },
  ne: {
    intro: ['artico मा स्वागत छ।', 'artico मा स्वागत छ, {name}।'],
    back: ['फेरि स्वागत छ।', 'फेरि स्वागत छ, {name}।'],
    morning: ['शुभ प्रभात।', 'शुभ प्रभात, {name}।'],
    afternoon: ['नमस्कार।', 'नमस्कार, {name}।'],
    evening: ['शुभ साँझ।', 'शुभ साँझ, {name}।'],
  },
  zh: {
    intro: ['欢迎来到 artico', '欢迎来到 artico，{name}'],
    back: ['欢迎回来', '欢迎回来，{name}'],
    morning: ['早上好', '早上好，{name}'],
    afternoon: ['下午好', '下午好，{name}'],
    evening: ['晚上好', '晚上好，{name}'],
  },
  ko: {
    intro: ['artico에 오신 걸 환영해요.', '{name}님, artico에 오신 걸 환영해요.'],
    back: ['다시 오신 걸 환영해요.', '{name}님, 다시 오신 걸 환영해요.'],
    morning: ['좋은 아침이에요.', '{name}님, 좋은 아침이에요.'],
    afternoon: ['안녕하세요.', '{name}님, 안녕하세요.'],
    evening: ['좋은 저녁이에요.', '{name}님, 좋은 저녁이에요.'],
  },
}
const placeholders = new Set(['guest', 'ゲスト', 'अतिथि', '访客', '訪客', '게스트'])

export function greetingPeriod(hour) {
  if (!Number.isInteger(hour) || hour < 5 || hour >= 23) return 'neutral'
  if (hour < 12) return 'morning'
  if (hour < 18) return 'afternoon'
  return 'evening'
}

export function homeVisit(previous, day) {
  if (isDay(previous?.day) && typeof previous.afterBreak === 'boolean') {
    if (previous.day === day) return previous
    return { day, afterBreak: previous.day <= shift(day, -3) }
  }
  return { day, afterBreak: false }
}

export function homeClock(date, previous) {
  const day = dayKey(date)
  const period = greetingPeriod(date.getHours())
  const visit = homeVisit(previous?.visit, day)
  return previous?.period === period && previous.visit === visit ? previous : { day, period, visit }
}

export function readGreetingClock() {
  let visit
  try {
    const record = JSON.parse(window.localStorage.getItem(HOME_GREETING_KEY))
    if (record) visit = { day: record.day, afterBreak: record.afterBreak }
  } catch {}
  return homeClock(new Date(), { visit })
}

export function saveGreetingDay(visit) {
  try {
    const value = JSON.stringify(visit)
    if (window.localStorage.getItem(HOME_GREETING_KEY) !== value) window.localStorage.setItem(HOME_GREETING_KEY, value)
  } catch {}
}

function displayName(raw) {
  // Keep the saved text in its original script and case. Remove invisible
  // layout controls from older records but keep meaningful joiners/accents.
  const clean = typeof raw === 'string' ? raw.replace(/[\u0000-\u001f\u007f-\u009f]/g, ' ')
    .replace(/[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '') : ''
  const name = normalizeName(clean)
  return placeholders.has(name.normalize('NFKC').toLowerCase()) ? '' : name
}

export function homeGreeting({ lang, name: rawName, period, firstVisit, afterBreak = false }) {
  const name = displayName(rawName)
  const timed = ['morning', 'afternoon', 'evening'].includes(period) ? period : null
  const kind = afterBreak ? 'back' : firstVisit ? (name && timed ? timed : 'intro') : timed ?? 'back'
  const strings = Object.hasOwn(templates, lang) ? templates[lang] : templates.en
  const [generic, named] = strings[kind]
  if (!name) return { before: generic, name: '', after: '' }
  const [before, suffix] = named.split('{name}')
  const after = lang === 'ja' && /(?:さん|様|さま|先生)$/.test(name) ? suffix.slice(2)
    : lang === 'ko' && /님$/.test(name) ? suffix.slice(1)
    : suffix
  return { before, name, after }
}
