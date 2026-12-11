import { useId } from 'react'
import { useLanguage } from './Language'
import { applicationArtworkPath, applicationTrack } from './applicationTracks'
import './application-course.css'

export function CourseArtwork({ trackId, loading = 'lazy' }) {
  return <img className="ac-illustration" src={import.meta.env.BASE_URL + applicationArtworkPath(trackId)}
    width="543" height="362" alt="" loading={loading} decoding="async" />
}

export function ApplicationCourseHeader({ trackId, primary, secondary, detail }) {
  const { language, activeLanguage, t } = useLanguage()
  const detailId = useId()
  const ja = language === 'ja'
  const track = applicationTrack(trackId)
  return (
    <header className="ac-intro" lang={activeLanguage}>
      <div className="ac-title">
        <h1>{ja ? track.ja : t(track.en)}</h1>
        {ja && <p className="ac-original-title" lang="en">{track.en}</p>}
        <p className="ac-deck">{ja ? track.jaSummary : t(track.enSummary)}</p>
      </div>
      <CourseArtwork trackId={trackId} loading="eager" />
      {(primary || secondary) && (
        <div className="ac-actions">
          {primary && <a className="ac-primary" href={primary.href} aria-describedby={detail ? detailId : undefined}>
            {primary.label}<span aria-hidden="true">→</span>
          </a>}
          {secondary && <a className="ac-secondary" href={secondary.href}>{secondary.label}</a>}
          {detail && <p className="ac-detail" id={detailId}>{detail}</p>}
        </div>
      )}
    </header>
  )
}

export function CourseLinks({ id, title, items, layout = 'grid' }) {
  const generatedId = useId()
  const headingId = id || generatedId
  const useGrid = layout === 'grid' && items.length >= 2
  return (
    <section className={`ac-links ${useGrid ? 'is-grid' : 'is-list'}`} aria-labelledby={headingId}>
      <h2 className="ac-section-title" id={headingId} tabIndex={id ? -1 : undefined}>{title}</h2>
      <ul>{items.map(({ href, title: name, description, detail, tag }) => (
        <li key={href}>
          <a href={href}>
            <span className="ac-link-copy">
              <span className="ac-link-head">
                <strong>{name}</strong>
                {tag && <em className="ac-link-tag">{tag}</em>}
              </span>
              {description && <span>{description}</span>}
            </span>
            <span className="ac-link-meta">
              {detail && <small>{detail}</small>}
              <span className="ac-chevron" aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}</ul>
    </section>
  )
}

export function CourseOutline({ title, detail, groups, jump }) {
  const headingId = useId()
  return (
    <section className="ac-outline" aria-labelledby={headingId}>
      <div className="ac-outline-head">
        <div>
          <h2 className="ac-section-title" id={headingId}>{title}</h2>
          {detail && <span>{detail}</span>}
        </div>
        {jump && <button className="ac-section-jump" type="button" onClick={() => {
          const section = document.getElementById(jump.id)
          section?.focus({ preventScroll: true })
          section?.scrollIntoView({ block: 'start' })
        }}>{jump.label}<span aria-hidden="true">↓</span></button>}
      </div>
      <div className="ac-outline-groups">
        {groups.map((group) => (
          <details key={group.id} open={group.open || undefined}>
            <summary>
              <strong>{group.title}</strong>
              <span className="ac-group-count">{group.detail}</span>
              <span className="ac-chevron" aria-hidden="true" />
            </summary>
            {group.description && <p className="ac-group-description">{group.description}</p>}
            <ul>{group.items.map((item) => (
              <li key={item.href}>
                <a className="ac-lesson-link" href={item.href}>
                  <span className="ac-lesson-number">{item.number}</span>
                  <span className="ac-lesson-copy">
                    <strong lang={item.titleLang}>{item.title}</strong>
                    {item.description && <small lang={item.descriptionLang}>{item.description}</small>}
                    {item.detail && <small>{item.detail}</small>}
                  </span>
                  <span className="ac-chevron" aria-hidden="true" />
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
