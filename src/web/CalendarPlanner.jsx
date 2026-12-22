import { useEffect, useState } from 'react'
import { useLanguage } from './Language'
import {
  CALENDAR_RESPONSE_KEY, WEEKDAYS, defaultCalendarSchedule,
  readCalendarSchedule, serializeCalendarSchedule, googleCalendarScheduleUrl,
} from './calendarSchedule'
import { DEFAULT_PLAN, buildStudyPlan } from './studyPlan'
import {
  isArticoIOS,
  requestIOSReminders,
  subscribeIOSReminders,
  triggerIOSHaptic,
} from './iosCourseHost'

const labels = {
  en: {
    heading: 'Make time for English',
    lead: 'Choose when you can actually learn. Add your routine to Google Calendar in one step.',
    iosLead: 'Choose when you can actually learn. Set gentle weekly reminders on this iPhone.',
    days: 'Study days', time: 'Start time', minutes: 'Each session',
    add: 'Open Google Calendar',
    iosSet: 'Set iPhone reminders',
    iosUpdate: 'Update reminders',
    iosClear: 'Turn off reminders',
    iosOpenSettings: 'Open iPhone Settings',
    notes: 'A repeating event for 12 weeks. Review it and press Save in Google Calendar.',
    iosNotes: 'Private local notifications stored on this iPhone. Change or turn them off anytime.',
    iosDenied: 'Notifications are turned off for artico in iPhone Settings.',
    iosScheduled: 'Weekly reminders set on this iPhone ({count} days).',
    iosCleared: 'Reminders turned off.',
    mismatch: 'Your study goal is {goal} days/week; this schedule has {actual}.',
    timezone: 'Times use your device time zone',
    saved: 'Your preferred time is saved in this browser.',
    iosSaved: 'Your study routine is saved on this iPhone.',
    planned: 'A scheduled session is not proof of completed study.',
    plan: 'Adjust session length', noDays: 'Select at least one day.',
  },
  ja: {
    heading: '英語の学習時間を決める',
    lead: '続けやすい曜日と時間を選んで、Googleカレンダーに登録しましょう。',
    iosLead: '続けやすい曜日と時間を選んで、このiPhoneにやさしいリマインダーを設定しましょう。',
    days: '学習する曜日', time: '開始時間', minutes: '1回の学習時間',
    add: 'Googleカレンダーで開く',
    iosSet: 'iPhoneのリマインダーを設定',
    iosUpdate: 'リマインダーを更新',
    iosClear: 'リマインダーをオフにする',
    iosOpenSettings: 'iPhoneの設定を開く',
    notes: '12週間の繰り返し予定です。Googleカレンダーで内容を確認して「保存」してください。',
    iosNotes: 'このiPhoneだけに保存されるローカル通知です。いつでも変更・オフにできます。',
    iosDenied: 'iPhoneの「設定」で artico の通知がオフになっています。',
    iosScheduled: 'このiPhoneに毎週のリマインダーを設定しました（週{count}日）。',
    iosCleared: 'リマインダーをオフにしました。',
    mismatch: '学習目標は週{goal}日ですが、ここでは週{actual}日を選んでいます。',
    timezone: '端末のタイムゾーンを使用',
    saved: 'この端末に学習予定を保存しました。',
    iosSaved: '学習予定をこのiPhoneに保存しました。',
    planned: '予定は、実際に学習した記録ではありません。',
    plan: '学習時間を変更', noDays: '曜日を1つ以上選んでください。',
  },
  zh: {
    heading: '安排英语学习时间',
    lead: '选择你真正能坚持的日期和时间，一键添加到 Google 日历。',
    iosLead: '选择你真正能坚持的日期和时间，在这部 iPhone 上设置每周学习提醒。',
    days: '学习日期', time: '开始时间', minutes: '每次时长',
    add: '在 Google 日历中打开',
    iosSet: '设置 iPhone 提醒',
    iosUpdate: '更新提醒',
    iosClear: '关闭提醒',
    iosOpenSettings: '打开 iPhone 设置',
    notes: '为期 12 周的重复日程。在 Google 日历中确认后点击保存即可。',
    iosNotes: '仅保存在本机的本地通知，随时可以修改或关闭。',
    iosDenied: 'iPhone 设置中尚未开启 artico 的通知权限。',
    iosScheduled: '已在这部 iPhone 上设置每周提醒（每周 {count} 天）。',
    iosCleared: '已关闭提醒。',
    mismatch: '你的学习目标是每周 {goal} 天，当前选择了 {actual} 天。',
    timezone: '使用设备当前时区',
    saved: '已保存你的学习时间。',
    iosSaved: '已在这部 iPhone 上保存学习安排。',
    planned: '安排了日程不等于完成了学习。',
    plan: '调整学习时长', noDays: '请至少选择一天。',
  },
  ko: {
    heading: '영어 공부 시간 정하기',
    lead: '꾸준히 할 수 있는 요일과 시간을 골라 Google 캘린더에 추가해 보세요.',
    iosLead: '꾸준히 할 수 있는 요일과 시간을 골라 이 iPhone에 주간 알림을 설정해 보세요.',
    days: '학습 요일', time: '시작 시간', minutes: '1회 학습 시간',
    add: 'Google 캘린더에서 열기',
    iosSet: 'iPhone 알림 설정',
    iosUpdate: '알림 업데이트',
    iosClear: '알림 끄기',
    iosOpenSettings: 'iPhone 설정 열기',
    notes: '12주 반복 일정입니다. Google 캘린더에서 확인 후 저장하세요.',
    iosNotes: '이 iPhone에만 저장되는 로컬 알림이며 언제든 바꾸거나 끌 수 있어요.',
    iosDenied: 'iPhone 설정에서 artico 알림이 꺼져 있습니다.',
    iosScheduled: '이 iPhone에 매주 알림을 설정했어요 (주 {count}일).',
    iosCleared: '알림을 껐습니다.',
    mismatch: '목표는 주 {goal}일인데 현재 {actual}일이 선택되어 있어요.',
    timezone: '기기 시간대 기준',
    saved: '선호하는 학습 시간을 저장했어요.',
    iosSaved: '학습 일정을 이 iPhone에 저장했어요.',
    planned: '예정된 일정은 실제 학습 완료 기록이 아닙니다.',
    plan: '학습 시간 조정', noDays: '요일을 하나 이상 선택하세요.',
  },
  ne: {
    heading: 'अंग्रेजी सिक्ने समय तोक्नुहोस्',
    lead: 'तपाईंले साँच्चै सिक्न सक्ने बार र समय छान्नुहोस् र Google Calendar मा थप्नुहोस्।',
    iosLead: 'तपाईंले साँच्चै सिक्न सक्ने बार र समय छान्नुहोस् र यो iPhone मा साप्ताहिक रिमाइन्डर सेट गर्नुहोस्।',
    days: 'अभ्यासका दिनहरू', time: 'सुरु हुने समय', minutes: 'प्रत्येक सत्र',
    add: 'Google Calendar खोल्नुहोस्',
    iosSet: 'iPhone रिमाइन्डर सेट गर्नुहोस्',
    iosUpdate: 'रिमाइन्डर अद्यावधिक गर्नुहोस्',
    iosClear: 'रिमाइन्डर बन्द गर्नुहोस्',
    iosOpenSettings: 'iPhone Settings खोल्नुहोस्',
    notes: '१२ हप्ताको दोहोरिने तालिका। Google Calendar मा जाँचेर Save थिच्नुहोस्।',
    iosNotes: 'यो iPhone मै रहने निजी स्थानीय सूचना। जुनसुकै बेला बदल्न वा बन्द गर्न सकिन्छ।',
    iosDenied: 'iPhone Settings मा artico को सूचना बन्द छ।',
    iosScheduled: 'यो iPhone मा साप्ताहिक रिमाइन्डर सेट भयो (हप्तामा {count} दिन)।',
    iosCleared: 'रिमाइन्डर बन्द गरियो।',
    mismatch: 'तपाईंको लक्ष्य हप्तामा {goal} दिन हो, तर अहिले {actual} दिन छानिएको छ।',
    timezone: 'डिभाइसको समय क्षेत्र अनुसार',
    saved: 'तपाईंको समय सुरक्षित भयो।',
    iosSaved: 'अभ्यास तालिका यो iPhone मा सुरक्षित भयो।',
    planned: 'बनाएको तालिका आफैँमा पूरा भएको अभ्यास होइन।',
    plan: 'अभ्यास समय मिलाउनुहोस्', noDays: 'कम्तीमा एउटा दिन छान्नुहोस्।',
  },
}
const dayNames = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  ja: ['月', '火', '水', '木', '金', '土', '日'],
  zh: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
  ko: ['월', '화', '수', '목', '금', '토', '일'],
  ne: ['सोम', 'मंगल', 'बुध', 'बिही', 'शुक्र', 'शनि', 'आइत'],
}
const fullDayNames = {
  en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  ja: ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日', '日曜日'],
  zh: ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'],
  ko: ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'],
  ne: ['सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार', 'आइतबार'],
}

export default function CalendarPlanner({ learning, update, plan }) {
  const { language, activeLanguage } = useLanguage()
  const lang = activeLanguage || language || 'en'
  const l = labels[lang] ?? labels[language] ?? labels.en
  const shortDays = dayNames[lang] ?? dayNames.en
  const longDays = fullDayNames[lang] ?? fullDayNames.en
  const effectivePlan = plan ?? buildStudyPlan(DEFAULT_PLAN)
  const raw = learning.responses?.[CALENDAR_RESPONSE_KEY]
  const stored = readCalendarSchedule(raw, effectivePlan.days)
  const [draft, setDraft] = useState(() => stored ?? defaultCalendarSchedule(effectivePlan.days))
  const [justSaved, setJustSaved] = useState(false)
  const [iosReminderState, setIosReminderState] = useState({ auth: 'prompt', count: 0, enabled: false })
  const [iosFeedback, setIosFeedback] = useState('')
  const deviceZone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'
  const link = googleCalendarScheduleUrl(draft, effectivePlan, language, new Date(), deviceZone)
  const count = draft.days.length
  const mismatch = plan && count !== plan.days

  useEffect(() => {
    if (!isArticoIOS) return undefined
    const unsubscribe = subscribeIOSReminders((detail) => {
      setIosReminderState({
        auth: detail.auth || 'prompt',
        count: Number(detail.count || 0),
        enabled: Boolean(detail.enabled),
      })
      if (detail.auth === 'denied') {
        setIosFeedback(l.iosDenied)
        triggerIOSHaptic('warning')
      } else if (Number(detail.count || 0) > 0) {
        setIosFeedback(l.iosScheduled.replace('{count}', String(detail.count)))
        triggerIOSHaptic('success')
      } else if (detail.auth === 'granted') {
        setIosFeedback(l.iosCleared)
      }
    })
    requestIOSReminders({ action: 'status' })
    return unsubscribe
  }, [l.iosCleared, l.iosDenied, l.iosScheduled])

  const toggleDay = day => {
    triggerIOSHaptic('selection')
    setDraft(current => ({
      ...current,
      days: current.days.includes(day)
        ? current.days.filter(item => item !== day)
        : WEEKDAYS.filter(item => current.days.includes(item) || item === day),
    }))
    setJustSaved(false)
    setIosFeedback('')
  }
  const store = () => {
    if (!draft.days.length) return
    update(current => ({
      ...current,
      responses: {
        ...current.responses,
        [CALENDAR_RESPONSE_KEY]: serializeCalendarSchedule(draft, effectivePlan.days),
      },
    }))
    setJustSaved(true)
  }

  const scheduleOnIOS = () => {
    if (!draft.days.length) return
    store()
    const [hourStr, minStr] = (draft.time || '20:00').split(':')
    requestIOSReminders({
      action: 'schedule',
      days: draft.days,
      hour: Number(hourStr) || 20,
      minute: Number(minStr) || 0,
      minutes: effectivePlan.minutes,
      lang,
    })
  }

  const clearOnIOS = () => {
    triggerIOSHaptic('light')
    requestIOSReminders({ action: 'clear' })
  }

  return (
    <div className="aw-calendar-planner" id="aw-progress-calendar-editor">
      <div className="aw-calendar-planner-heading">
        <div>
          <h3>{l.heading}</h3>
          <p>{isArticoIOS ? l.iosLead : l.lead}</p>
        </div>
        <span className="aw-calendar-planner-length">{effectivePlan.minutes} min</span>
      </div>
      <div className="aw-calendar-planner-fields">
        <div className="aw-calendar-planner-days">
          <span className="aw-calendar-label">{l.days}</span>
          <div className="aw-calendar-days" role="group" aria-label={l.days}>
            {WEEKDAYS.map((day, index) => (
              <button key={day} type="button" className={draft.days.includes(day) ? 'is-active' : ''}
                aria-label={longDays[index]} aria-pressed={draft.days.includes(day)}
                onClick={() => toggleDay(day)}>
                {shortDays[index]}
              </button>
            ))}
          </div>
        </div>
        <label className="aw-calendar-time">
          <span className="aw-calendar-label">{l.time}</span>
          <input type="time" value={draft.time}
            onChange={event => { setDraft(current => ({ ...current, time: event.target.value })); setJustSaved(false); setIosFeedback('') }} />
        </label>
      </div>
      <div className="aw-calendar-plan-hint">
        <span>{l.minutes}: <strong>{effectivePlan.minutes} min</strong></span>
        <a href="#/progress">{l.plan} →</a>
      </div>
      {mismatch && <p className="aw-calendar-hint">
        {l.mismatch.replace('{goal}', String(plan.days)).replace('{actual}', String(count))}
      </p>}
      {!count && <p className="aw-calendar-hint" role="alert">{l.noDays}</p>}
      <div className="aw-calendar-planner-footer">
        {isArticoIOS ? (
          <>
            <button
              type="button"
              className={'aw-calendar-google' + (!count ? ' is-disabled' : '')}
              disabled={!count}
              onClick={scheduleOnIOS}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none">
                <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {iosReminderState.enabled ? l.iosUpdate : l.iosSet}
            </button>
            {iosReminderState.enabled && (
              <button type="button" className="aw-calendar-note" onClick={clearOnIOS} style={{ background: 'none', border: 0, textDecoration: 'underline', padding: '6px 0', cursor: 'pointer', color: 'inherit', font: 'inherit' }}>
                {l.iosClear}
              </button>
            )}
            {iosReminderState.auth === 'denied' && (
              <button type="button" className="aw-calendar-note" onClick={() => requestIOSReminders({ action: 'openSettings' })} style={{ background: 'none', border: 0, textDecoration: 'underline', padding: '6px 0', cursor: 'pointer', color: 'var(--brand)', font: 'inherit', fontWeight: 600 }}>
                {l.iosOpenSettings}
              </button>
            )}
            <span className="aw-calendar-note">{l.iosNotes}</span>
          </>
        ) : (
          <>
            <a className={'aw-calendar-google' + (!link ? ' is-disabled' : '')}
              href={link ?? undefined} target="_blank" rel="noopener noreferrer"
              aria-disabled={!link} tabIndex={link ? 0 : -1}
              onClick={event => { if (!link) event.preventDefault(); else store() }}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none">
                <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.7" />
                <path d="M3 10h18M8 3v4m8-4v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                <path d="M12 13v5m-2.5-2.5h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              {l.add} <span aria-hidden="true">↗</span>
            </a>
            <span className="aw-calendar-note">{l.notes}</span>
          </>
        )}
      </div>
      {(iosFeedback || justSaved) && (
        <p className="aw-calendar-saved" role="status">
          {iosFeedback || (isArticoIOS ? l.iosSaved : l.saved)}
        </p>
      )}
      <p className="aw-calendar-footer-note">{l.timezone}: {deviceZone}. {l.planned}</p>
    </div>
  )
}
