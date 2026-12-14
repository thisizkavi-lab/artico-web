import { useLanguage } from './Language'
import { applicationTracks } from './applicationTracks'
import TrackArtwork from './TrackArtwork'
import './application-course.css'

const groups = [
  { id: 'work', title: 'Work & study' },
  { id: 'expression', title: 'Reading & expression' },
]

export default function ApplicationDirectory({ locked = false, embedded = false }) {
  const { language, activeLanguage, t } = useLanguage()
  const Row = locked ? 'div' : 'a'
  return (
    <div className={embedded ? 'rl-application' : 'aw-page ac-directory'} lang={activeLanguage}>
      {(!embedded || locked) && <header className="ac-directory-head">
        {!embedded && <h1>{t('Application')}</h1>}
        {locked
          ? <p className="ac-availability"><strong>{t('Locked')}</strong><span aria-hidden="true"> · </span>{t('These courses are available on the web.')}</p>
          : <p>{t('What would you like to do in English?')}</p>}
      </header>}
      <div className="ac-directory-groups">
        {groups.map(group => (
          <section className="ac-directory-group" key={group.id} aria-labelledby={'ac-group-' + group.id}>
            <h2 id={'ac-group-' + group.id}>{t(group.title)}</h2>
            <ul>
              {applicationTracks.filter(track => track.group === group.id).map(track => (
                <li key={track.id}>
                  <Row className={embedded ? 'rl-vertical-lesson' : 'ac-directory-course'} href={locked ? undefined : '#/application/' + track.id}>
                    <TrackArtwork name={track.id} />
                    <span className={embedded ? 'rl-vertical-lesson-title' : 'ac-directory-copy'}>
                      <strong>{language === 'ja' ? track.ja : t(track.en)}</strong>
                      <span>{language === 'ja' ? track.jaSummary : t(track.enSummary)}</span>
                    </span>
                    {!locked && <span className={embedded ? 'rl-vertical-arrow' : 'ac-chevron'} aria-hidden="true" />}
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
