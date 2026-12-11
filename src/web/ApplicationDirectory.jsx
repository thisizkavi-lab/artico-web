import { useLanguage } from './Language'
import { applicationTracks } from './applicationTracks'
import { CourseArtwork } from './ApplicationCourseHeader'

const groups = [
  { id: 'work', title: 'Work & study' },
  { id: 'expression', title: 'Reading & expression' },
]

export default function ApplicationDirectory({ locked = false }) {
  const { language, activeLanguage, t } = useLanguage()
  const Row = locked ? 'div' : 'a'
  return (
    <div className="aw-page ac-directory" lang={activeLanguage}>
      <header className="ac-directory-head">
        <h1>{t('Application')}</h1>
        {locked
          ? <p className="ac-availability"><strong>{t('Locked')}</strong><span aria-hidden="true"> · </span>{t('These courses are available on the web.')}</p>
          : <p>{t('What would you like to do in English?')}</p>}
      </header>
      <div className="ac-directory-groups">
        {groups.map(group => (
          <section className="ac-directory-group" key={group.id} aria-labelledby={'ac-group-' + group.id}>
            <h2 id={'ac-group-' + group.id}>{t(group.title)}</h2>
            <ul>
              {applicationTracks.filter(track => track.group === group.id).map(track => (
                <li key={track.id}>
                  <Row className="ac-directory-course" href={locked ? undefined : '#/application/' + track.id}>
                    <CourseArtwork trackId={track.id} />
                    <span className="ac-directory-copy">
                      <strong>{language === 'ja' ? track.ja : t(track.en)}</strong>
                      <span>{language === 'ja' ? track.jaSummary : t(track.enSummary)}</span>
                    </span>
                    {!locked && <span className="ac-chevron" aria-hidden="true" />}
                  </Row>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
