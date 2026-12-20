import { useLanguage } from './Language'
import { applicationTracks } from './applicationTracks'
import { loadApplication } from './screenLoaders'
import TrackArtwork from './TrackArtwork'
import ApplicationArtwork from './ApplicationArtwork'
import Glyph from './Glyph'
import './application-course.css'
import './application-gallery.css'

const groups = [
  { id: 'work', title: 'Work & study' },
  { id: 'expression', title: 'Reading & expression' },
]

// The introductory gesture plays once. Revisit it on a deliberate hover or
// keyboard focus, without restarting a drawing that is already in motion.
function replayArtwork(event) {
  const drawing = event.currentTarget.querySelector('.ag-scene')
  for (const motion of drawing?.getAnimations?.({ subtree: true }) ?? []) {
    const delay = motion.effect.getTiming().delay
    if (motion.playState !== 'finished' && motion.currentTime >= delay) continue
    motion.currentTime = delay
    motion.play()
  }
}

function CourseCover({ track, title }) {
  const onHover = (event) => {
    replayArtwork(event)
    void loadApplication().catch(() => {})
  }
  return (
    <a className="ag-cover" data-course={track.id} href={'#/application/' + track.id}
      onPointerEnter={onHover} onFocus={onHover}>
      <div className="ag-art">
        <ApplicationArtwork name={track.id} />
      </div>
      <h3>{title}</h3>
      <Glyph name="arrow" size={21} />
    </a>
  )
}

export default function ApplicationDirectory({ locked = false, embedded = false }) {
  const { language, activeLanguage, t } = useLanguage()
  const Row = locked ? 'div' : 'a'
  const gallery = embedded && !locked
  return (
    <div className={embedded ? 'rl-application' : 'aw-page ac-directory'} lang={activeLanguage}>
      {(!embedded || locked) && <header className="ac-directory-head">
        {!embedded && <h1>{t('Application')}</h1>}
        {locked
          ? <p className="ac-availability"><strong>{t('Locked')}</strong><span aria-hidden="true"> · </span>{t('These courses are available on the web.')}</p>
          : <p>{t('What would you like to do in English?')}</p>}
      </header>}
      <div className={gallery ? 'ag-gallery' : 'ac-directory-groups'}>
        {groups.map(group => (
          <section className={gallery ? 'ag-group ag-' + group.id : 'ac-directory-group'} key={group.id} aria-labelledby={'ac-group-' + group.id}>
            <h2 id={'ac-group-' + group.id}>{t(group.title)}</h2>
            <ul>
              {applicationTracks.filter(track => track.group === group.id).map(track => {
                const title = language === 'ja' ? track.ja : t(track.en)
                return (
                  <li key={track.id}>
                    {gallery ? <CourseCover track={track} title={title} /> : (
                      <Row className={embedded ? 'rl-vertical-lesson' : 'ac-directory-course'} href={locked ? undefined : '#/application/' + track.id}>
                        <TrackArtwork name={track.id} />
                        <strong className={embedded ? 'rl-vertical-lesson-title' : 'ac-directory-copy'}>{title}</strong>
                        {!locked && <span className="ac-chevron" aria-hidden="true" />}
                      </Row>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
