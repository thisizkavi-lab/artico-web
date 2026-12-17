import { useId, useState } from 'react'
import { TOEIC_PARTS, toeicHash } from './toeicNavigation'
import { ALL_TOEIC_STUDY_LESSONS, getStudyLessons } from './study/index'
import { ALL_TOEIC_PRACTICE_TASKS, getPracticeTasks } from './practice/index'
import './toeic-home.css'

function Arrow() {
  return <svg viewBox="0 0 20 20" width="17" height="17" fill="none" aria-hidden="true"><path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export default function ToeicHome({ state, language }) {
  const ja = language === 'ja'
  const [mode, setMode] = useState('study')
  const id = useId()
  const practice = mode === 'practice'
  const completed = new Set(state.completedLessons)
  const catalog = practice ? ALL_TOEIC_PRACTICE_TASKS : ALL_TOEIC_STUDY_LESSONS
  const doneFor = item => practice ? Boolean(state.practiceHistory[item.id]) : completed.has(item.id)
  const countFor = items => items.filter(doneFor).length
  const count = countFor(catalog)
  // A new learner gets one concrete starting point. Returning learners get
  // a partially completed part, then the first unfinished part if needed.
  const itemsFor = part => practice ? getPracticeTasks(part.section, part.number) : getStudyLessons(part.section, part.number)
  const candidate = TOEIC_PARTS.find(part => {
    const items = itemsFor(part)
    const done = countFor(items)
    return done > 0 && done < items.length
  }) || (count ? TOEIC_PARTS.find(part => {
    const items = itemsFor(part)
    return items.length > countFor(items)
  }) : null)
  const start = candidate || TOEIC_PARTS[1]
  const startingLabel = candidate
    ? (ja ? '次に取り組む' : 'Next to try')
    : count ? (ja ? '復習する' : 'Review a part') : (ja ? 'おすすめのスタート' : 'Suggested starting point')
  const label = (part) => ja ? part.jaName : part.name
  const isComplete = (part) => {
    const items = itemsFor(part)
    return items.length > 0 && countFor(items) === items.length
  }
  const url = part => toeicHash(part.section, { mode, part: part.number })
  const mockAttempts = state.mockAttempts.length

  return <div className="tch-home">
    <header className="tch-header">
      <div>
        <h1>TOEIC Listening &amp; Reading</h1>
        <p>{ja ? '全200問 · 120分 · 職場と日常の英語' : '200 questions · 120 minutes · Everyday and workplace English'}</p>
      </div>
      <a className="tch-link" href={toeicHash('overview')}>{ja ? 'テストガイド' : 'Test guide'}<Arrow /></a>
    </header>

    <section className="tch-feature" aria-labelledby={id + '-next'}>
      <div className="tch-feature-copy">
        <p className="tch-kicker">{startingLabel} · Part {start.number}</p>
        <h2 id={id + '-next'}>{label(start)}</h2>
        <p>{ja ? start.jaSummary : start.summary}</p>
        <a className="tch-action" href={url(start)}>{practice ? (ja ? 'このパートを練習する' : 'Practice this part') : (ja ? 'このパートを学習する' : 'Study this part')}<Arrow /></a>
      </div>
      <div className="tch-feature-mark" aria-hidden="true"><span>PART</span><strong>{String(start.number).padStart(2, '0')}</strong></div>
    </section>

    <div className="tch-controls">
      <fieldset>
        <legend className="tch-sr-only">{ja ? '学習モード' : 'Learning mode'}</legend>
        {['study', 'practice'].map(value => <label key={value}>
          <input type="radio" name={id} value={value} checked={mode === value} onChange={() => setMode(value)} />
          <span>{value === 'study' ? (ja ? '学習' : 'Study') : (ja ? '練習' : 'Practice')}</span>
        </label>)}
      </fieldset>
      <a className="tch-link" href={toeicHash('mocks')}>{ja ? '模擬試験' : 'Mock tests'}<Arrow /></a>
    </div>
    {(count > 0 || mockAttempts > 0) && <p className="tch-progress" aria-live="polite">
      {[
        count > 0 && (ja ? `${practice ? '練習' : '学習'} ${count}/${catalog.length} 完了` : `${count}/${catalog.length} ${practice ? 'practice sets' : 'lessons'} completed`),
        mockAttempts > 0 && (ja ? `模試 ${mockAttempts} 回受験` : `${mockAttempts} mock ${mockAttempts === 1 ? 'attempt' : 'attempts'}`),
      ].filter(Boolean).join(' · ')}
    </p>}

    <div className="tch-parts">
      {['listening', 'reading'].map(section => {
        const heading = section === 'listening' ? (ja ? 'リスニング' : 'Listening') : (ja ? 'リーディング' : 'Reading')
        return <section key={section} aria-labelledby={id + '-' + section}>
          <h2 id={id + '-' + section}>{heading}</h2>
          <ul>{TOEIC_PARTS.filter(part => part.section === section).map(part => {
            const done = isComplete(part)
            return <li key={part.number}><a href={url(part)} className="tch-part">
              <span className="tch-part-no">Part {String(part.number).padStart(2, '0')}</span>
              <strong>{label(part)}</strong>
              {done && <span className="tch-done"><span aria-hidden="true">✓</span><span className="tch-sr-only">{ja ? '完了' : 'Completed'}</span></span>}
              <Arrow />
            </a></li>
          })}</ul>
          <a className="tch-link tch-all" href={toeicHash(section, { mode })}>{ja ? `${heading}をすべて見る` : `All ${heading} ${practice ? 'practice' : 'lessons'}`}<Arrow /></a>
        </section>
      })}
    </div>
  </div>
}
