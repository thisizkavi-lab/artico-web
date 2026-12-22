import { useEffect, useState } from 'react'
import { asDate, calendarText, endOfPlan, googleEvent, sessions, shift, slotOn, weekday } from './schedule'
import { prettyDate, spanTime } from './shared'
import { TimeFields } from './PlanEditor'
import Glyph from '../Glyph'
import {
  isArticoIOS,
  requestIOSReminders,
  subscribeIOSReminders,
  triggerIOSHaptic,
} from '../iosCourseHost'

const SLOT_DAYS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU']

const IOS_REMINDER_COPY = {
  en: {
    set: 'Set iPhone reminders',
    update: 'Update iPhone reminders',
    clear: 'Turn off reminders',
    openSettings: 'Open iPhone Settings',
    note: 'Private weekly reminders stored on this iPhone. Change or turn them off anytime.',
    scheduled: (n) => `Weekly reminders set on this iPhone (${n} days).`,
    cleared: 'Reminders turned off.',
    denied: 'Notifications are turned off for artico in iPhone Settings.',
  },
  ja: {
    set: 'iPhoneのリマインダーを設定',
    update: 'iPhoneのリマインダーを更新',
    clear: 'リマインダーをオフにする',
    openSettings: 'iPhoneの設定を開く',
    note: 'このiPhoneだけに保存される毎週の通知です。いつでも変更・オフにできます。',
    scheduled: (n) => `このiPhoneに毎週のリマインダーを設定しました（週${n}日）。`,
    cleared: 'リマインダーをオフにしました。',
    denied: 'iPhoneの「設定」で artico の通知がオフになっています。',
  },
  zh: {
    set: '设置 iPhone 提醒',
    update: '更新 iPhone 提醒',
    clear: '关闭提醒',
    openSettings: '打开 iPhone 设置',
    note: '仅保存在本机的每周本地通知，随时可以修改或关闭。',
    scheduled: (n) => `已在这部 iPhone 上设置每周提醒（每周 ${n} 天）。`,
    cleared: '已关闭提醒。',
    denied: 'iPhone 设置中尚未开启 artico 的通知权限。',
  },
  ko: {
    set: 'iPhone 알림 설정',
    update: 'iPhone 알림 업데이트',
    clear: '알림 끄기',
    openSettings: 'iPhone 설정 열기',
    note: '이 iPhone에만 저장되는 주간 로컬 알림이에요. 언제든 바꾸거나 끌 수 있습니다.',
    scheduled: (n) => `이 iPhone에 매주 알림을 설정했어요 (주 ${n}일).`,
    cleared: '알림을 껐습니다.',
    denied: 'iPhone 설정에서 artico 알림이 꺼져 있습니다.',
  },
  ne: {
    set: 'iPhone रिमाइन्डर सेट गर्नुहोस्',
    update: 'iPhone रिमाइन्डर अद्यावधिक गर्नुहोस्',
    clear: 'रिमाइन्डर बन्द गर्नुहोस्',
    openSettings: 'iPhone Settings खोल्नुहोस्',
    note: 'यो iPhone मै रहने निजी साप्ताहिक सूचना। जुनसुकै बेला बदल्न वा बन्द गर्न सकिन्छ।',
    scheduled: (n) => `यो iPhone मा साप्ताहिक रिमाइन्डर सेट भयो (हप्तामा ${n} दिन)।`,
    cleared: 'रिमाइन्डर बन्द गरियो।',
    denied: 'iPhone Settings मा artico को सूचना बन्द छ।',
  },
}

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
    {!isArticoIOS && slot && selected>=today && <a className="pl-link" target="_blank" rel="noreferrer"
      href={googleEvent({...slot,key:selected},w.scheduleLabel)}>{w.calendar} ↗</a>}
  </div>
}

export default function Week({plan,today,lang,w,save}) {
  const end = endOfPlan(plan)
  const [chosen,setChosen] = useState(today)
  const [iosReminder, setIosReminder] = useState({ auth: 'prompt', count: 0, enabled: false })
  const [iosMessage, setIosMessage] = useState('')
  const selected = chosen < plan.start || chosen > end ? plan.start : chosen
  const monday = shift(selected,-weekday(selected))
  const events = sessions(plan,today)
  const copy = IOS_REMINDER_COPY[lang] ?? IOS_REMINDER_COPY.en

  useEffect(() => {
    if (!isArticoIOS) return undefined
    const unsubscribe = subscribeIOSReminders((detail) => {
      const next = {
        auth: detail.auth || 'prompt',
        count: Number(detail.count || 0),
        enabled: Boolean(detail.enabled),
      }
      setIosReminder(next)
      if (next.auth === 'denied') {
        setIosMessage(copy.denied)
        triggerIOSHaptic('warning')
      } else if (next.count > 0) {
        setIosMessage(copy.scheduled(next.count))
        triggerIOSHaptic('success')
      } else if (next.auth === 'granted') {
        setIosMessage(copy.cleared)
      }
    })
    requestIOSReminders({ action: 'status' })
    return unsubscribe
  }, [copy])

  function move(amount) {
    triggerIOSHaptic('selection')
    const key = shift(selected,amount)
    setChosen(key < plan.start ? plan.start : key > end ? end : key)
  }

  function scheduleIOSReminders() {
    const slots = plan.slots
      .map((slot, index) => {
        if (!slot) return null
        const [hourStr, minStr] = (slot.time || '19:00').split(':')
        return {
          day: SLOT_DAYS[index],
          hour: Number(hourStr) || 19,
          minute: Number(minStr) || 0,
          minutes: Number(slot.minutes) || 15,
        }
      })
      .filter(Boolean)
    if (!slots.length) return
    requestIOSReminders({ action: 'schedule', slots, lang })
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
        onClick={()=>{triggerIOSHaptic('selection');setChosen(key)}}>
        <small>{date.toLocaleDateString(lang,{weekday:'short'})}</small><strong>{date.getDate()}</strong>
        <span>{slot?.time || '–'}</span>
      </button>
    })}</div>
    <Day key={selected} {...{plan,today,selected,save,lang,w}}/>
    <footer>
      {isArticoIOS ? (
        <>
          <button type="button" className="pl-link" disabled={!events.length} onClick={scheduleIOSReminders}>
            {iosReminder.enabled ? copy.update : copy.set}
          </button>
          {iosReminder.enabled && (
            <button type="button" className="pl-link" onClick={() => { triggerIOSHaptic('light'); requestIOSReminders({ action: 'clear' }) }}>
              {copy.clear}
            </button>
          )}
          {iosReminder.auth === 'denied' && (
            <button type="button" className="pl-link" onClick={() => requestIOSReminders({ action: 'openSettings' })}>
              {copy.openSettings}
            </button>
          )}
          <small>{iosMessage || copy.note}</small>
        </>
      ) : (
        <>
          <button className="pl-link" disabled={!events.length} onClick={()=>exportWeek(events,w.scheduleLabel)}>{w.export}</button>
          <small>{w.calendarNote}</small>
        </>
      )}
    </footer>
  </section>
}
