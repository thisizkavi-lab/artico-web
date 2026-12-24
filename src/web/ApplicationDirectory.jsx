import { useLanguage } from './Language'
import { applicationTracks, isApplicationTrackReleased } from './applicationTracks'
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

function CourseCover({ track, title, supportTitle, locked = true, adminPreview = false, soonLabel = 'Coming soon' }) {
  const released = isApplicationTrackReleased(track.id)
  const canOpen = !locked || released
  const onHover = (event) => {
    replayArtwork(event)
    if (canOpen) void loadApplication().catch(() => {})
  }
  if (!canOpen) {
    return (
      <div className="ag-cover is-coming-soon" data-course={track.id} aria-disabled="true">
        <div className="ag-art">
          <ApplicationArtwork name={track.id} />
        </div>
        <div className="ag-cover-copy">
          <h3 lang="en">{title}</h3>
          {supportTitle && <span className="ag-support">{supportTitle}</span>}
          <span className="ag-soon">{soonLabel}</span>
        </div>
      </div>
    )
  }
  return (
    <a className="ag-cover" data-course={track.id} href={'#/application/' + track.id}
      onPointerEnter={onHover} onFocus={onHover}>
      <div className="ag-art">
        <ApplicationArtwork name={track.id} />
      </div>
      <div className="ag-cover-title-wrap">
        <h3 lang="en">{title}</h3>
        {supportTitle && <span className="ag-support">{supportTitle}</span>}
        {adminPreview && !released && <span className="ag-soon">{soonLabel} · Admin</span>}
      </div>
      <Glyph name="arrow" size={21} />
    </a>
  )
}

export default function ApplicationDirectory({ locked = true, embedded = false, adminPreview = false }) {
  const { language, activeLanguage, t } = useLanguage()
  const gallery = embedded
  const soonLabel = t('Coming soon')
  const showSupport = activeLanguage !== 'en'
  return (
    <div className={embedded ? 'rl-application' : 'aw-page ac-directory'} lang={activeLanguage}>
      {!embedded && <header className="ac-directory-head">
        <h1 lang="en">Application</h1>
        <p lang="en">What would you like to do in English?</p>
        {showSupport && (
          <p className="ag-support" lang={activeLanguage}>
            {t('What would you like to do in English?')}
          </p>
        )}
      </header>}
      <div className={gallery ? 'ag-gallery' : 'ac-directory-groups'}>
        {groups.map(group => {
          const groupSupport = showSupport && t(group.title) !== group.title ? t(group.title) : null
          return (
          <section className={gallery ? 'ag-group ag-' + group.id : 'ac-directory-group'} key={group.id} aria-labelledby={'ac-group-' + group.id}>
            <h2 id={'ac-group-' + group.id} lang="en">
              {group.title}
              {groupSupport && <span className="ag-group-support" lang={activeLanguage}>{groupSupport}</span>}
            </h2>
            <ul>
              {applicationTracks.filter(track => track.group === group.id).map(track => {
                const localized = language === 'ja' ? track.ja : t(track.en)
                const supportTitle = showSupport && localized && localized !== track.en ? localized : null
                const canOpen = !locked || isApplicationTrackReleased(track.id)
                const Row = canOpen ? 'a' : 'div'
                return (
                  <li key={track.id}>
                    {gallery ? <CourseCover track={track} title={track.en} supportTitle={supportTitle} locked={locked} adminPreview={adminPreview} soonLabel={soonLabel} /> : (
                      <Row className={embedded ? 'rl-vertical-lesson' : 'ac-directory-course'} href={canOpen ? '#/application/' + track.id : undefined}>
                        <TrackArtwork name={track.id} />
                        <span className={embedded ? 'rl-vertical-lesson-title' : 'ac-directory-copy'}>
                          <strong lang="en">{track.en}</strong>
                          {supportTitle && <span className="ag-support" lang={activeLanguage}>{supportTitle}</span>}
                        </span>
                        {canOpen ? <span className="ac-chevron" aria-hidden="true" /> : <span className="ag-soon">{soonLabel}</span>}
                      </Row>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
          )
        })}
      </div>
    </div>
  )
}
