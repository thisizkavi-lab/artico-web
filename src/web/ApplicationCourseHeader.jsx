import { Children, useId, useRef, useState } from 'react'
import { useLanguage } from './Language'
import { applicationTrack } from './applicationTracks'
import Glyph from './Glyph'
import TrackArtwork from './TrackArtwork'
import './application-course.css'
import './application-workspaces.css'

export function ApplicationCourseHeader({ trackId, primary, secondary, detail }) {
  const { language, activeLanguage, t } = useLanguage()
  const detailId = useId()
  const ja = language === 'ja'
  const track = applicationTrack(trackId)
  return (
    <header className="ac-intro" data-track={trackId} lang={activeLanguage}>
      <div className="ac-title">
        <h1>{ja ? track.ja : t(track.en)}</h1>
        {ja && <p className="ac-original-title" lang="en">{track.en}</p>}
        <p className="ac-deck">{ja ? track.jaSummary : t(track.enSummary)}</p>
      </div>
      <TrackArtwork name={trackId} />
      {(primary || secondary) && (
        <div className="ac-actions">
          {primary && <a className="ac-primary" href={primary.href} aria-describedby={detail ? detailId : undefined}>
            {primary.label}<Glyph name="arrow" />
          </a>}
          {secondary && <a className="ac-secondary" href={secondary.href}>{secondary.label}</a>}
          {detail && <p className="ac-detail" id={detailId}>{detail}</p>}
        </div>
      )}
    </header>
  )
}

// Keep each course's outline and practical tools available without losing the
// learner's search text or open modules when they switch between them.
export function CoursePlan({ children }) {
  const tabs = Children.toArray(children)
  const [active, setActive] = useState(0)
  const id = useId()
  const { activeLanguage, t } = useLanguage()
  const buttons = useRef([])
  function move(event, index) {
    const target = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key]
    if (target === undefined) return
    event.preventDefault()
    setActive(target)
    buttons.current[target].focus()
  }
  return (
    <div className="ac-course-plan">
      <div role="tablist" className="ac-plan-switch" aria-label={t('Learn')}>
        {tabs.map((tab, index) => (
          <button key={tab.key} id={id + '-tab-' + index} role="tab" type="button"
            aria-selected={active === index} aria-controls={id + '-panel-' + index}
            tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}
            ref={el => { buttons.current[index] = el }} onKeyDown={event => move(event, index)}>
            {index === 0 ? <Glyph name="book" size={21} /> : (
              <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/>
                <rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>
              </svg>
            )}
            <span lang={activeLanguage === 'ja' ? 'ja' : 'en'}>{tab.props.title}</span>
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div key={tab.key} role="tabpanel" hidden={active !== index}
          aria-labelledby={id + '-tab-' + index} id={id + '-panel-' + index}>{tab}</div>
      ))}
    </div>
  )
}

export function CourseLinks({ id, title, items, layout = 'grid' }) {
  const generatedId = useId()
  const headingId = id || generatedId
  const useGrid = layout === 'grid' && items.length >= 2
  return (
    <section className={`ac-links ${useGrid ? 'is-grid' : 'is-list'}`} aria-labelledby={headingId}>
      <h2 className="ac-section-title" id={headingId}>{title}</h2>
      <ul>{items.map(({ href, title: name, description, detail, tag }) => (
        <li key={href}>
          <a href={href}>
            <span className="ac-link-copy">
              <span className="ac-link-head">
                <strong>{name}</strong>
                {tag && <em className="ac-link-tag">{tag}</em>}
              </span>
              {description && <span>{description}</span>}
              {detail && <small>{detail}</small>}
            </span>
            <span className="ac-link-meta"><Glyph name="arrow" /></span>
          </a>
        </li>
      ))}</ul>
    </section>
  )
}

const findLabels = {
  en: ['Find a lesson', 'No lessons found. Try another word or lesson number.'],
  ja: ['レッスンを検索', '該当するレッスンがありません。別の単語や番号をお試しください。'],
  ne: ['पाठ खोज्नुहोस्', 'कुनै पाठ भेटिएन। अर्को शब्द वा पाठ नम्बर खोज्नुहोस्।'],
  zh: ['查找课程', '未找到课程。请尝试其他关键词或课号。'],
  ko: ['레슨 찾기', '일치하는 레슨이 없어요. 다른 단어나 레슨 번호를 입력해 보세요.'],
}

export function findCourseLessons(groups, query) {
  const term = query.normalize('NFKC').trim().toLowerCase()
  if (!term) return groups
  const numeric = /^\d+$/.test(term)
  return groups.flatMap(group => {
    const items = group.items.filter(item => numeric
      ? Number(item.number) === Number(term)
      : [group.title, item.title, item.description].filter(Boolean)
        .some(text => String(text).normalize('NFKC').toLowerCase().includes(term)))
    return items.length ? [{ ...group, items }] : []
  })
}

export function CourseOutline({ title, detail, groups }) {
  const headingId = useId()
  const { activeLanguage } = useLanguage()
  const [query, setQuery] = useState('')
  const [findLabel, emptyLabel] = findLabels[activeLanguage] || findLabels.en
  const matches = findCourseLessons(groups, query)
  const finding = Boolean(query.trim())
  return (
    <section className="ac-outline" aria-labelledby={headingId}>
      <div className="ac-outline-head">
        <div>
          <h2 className="ac-section-title" id={headingId}>{title}</h2>
          {detail && <span>{detail}</span>}
        </div>
        <label className="ac-find">
          <Glyph name="search" />
          <input type="search" aria-label={findLabel} placeholder={findLabel} value={query}
            onChange={event => setQuery(event.target.value)} />
        </label>
      </div>
      {matches.length === 0 && <p className="ac-no-results" role="status">{emptyLabel}</p>}
      <div className="ac-outline-groups">
        {matches.map(group => (
          <details key={group.id} open={finding || group.open || undefined}>
            <summary>
              <strong>{group.title}</strong>
              {!finding && <span className="ac-group-count">{group.detail}</span>}
              <span className="ac-chevron" aria-hidden="true" />
            </summary>
            {!finding && group.description && <p className="ac-group-description">{group.description}</p>}
            <ul>{group.items.map(item => (
              <li key={item.href}>
                <a className="ac-lesson-link" href={item.href}>
                  <span className="ac-lesson-number">{item.number}</span>
                  <span className="ac-lesson-copy">
                    <strong lang={item.titleLang}>{item.title}</strong>
                    {item.description && <small lang={item.descriptionLang}>{item.description}</small>}
                    {item.detail && <small className="ac-time">{item.detail}</small>}
                  </span>
                  {!item.secondary && <span className="ac-chevron" aria-hidden="true" />}
                </a>
                {item.secondary && (
                  <a className="ac-practice-link" href={item.secondary.href}
                    aria-label={`${item.secondary.label} ${item.number} ${item.title}`}>
                    {item.secondary.label}
                  </a>
                )}
              </li>
            ))}</ul>
          </details>
        ))}
      </div>
    </section>
  )
}
