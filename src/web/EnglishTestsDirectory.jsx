import ExamArtwork from './ExamArtwork'
import Glyph from './Glyph'
import { useLanguage } from './Language'
import { ieltsPath } from './ieltsNavigation'
import { loadIeltsCourse, loadToeicCourse } from './screenLoaders'
import './exam-directory.css'

export default function EnglishTestsDirectory({ locked = false }) {
  const { t, activeLanguage } = useLanguage()
  const soonLabel = t('Coming soon')
  const exams = [
    { id: 'ielts', href: '#' + ieltsPath('home', 'study'), title: 'IELTS',
      prefetch: loadIeltsCourse,
      description: t('Prepare for listening, reading, writing, and speaking in Academic or General Training.') },
    { id: 'toeic', href: '#/application/tests/toeic/home', title: 'TOEIC Listening & Reading',
      prefetch: loadToeicCourse,
      description: t('Practise listening and reading in workplace situations across the seven test parts.') },
  ]
  return (
    <div className="ac-tests" lang={activeLanguage}>
      <header className="path-heading">
        <h1>{t('English Tests')}</h1>
        <p>{t('Prepare for IELTS or TOEIC with guided practice and timed tests.')}</p>
      </header>
      <nav className="exam-options" aria-label={t('Choose your exam')}>
        {exams.map(({ id, href, title, description, prefetch }) => {
          if (locked) {
            return (
              <div
                className={'exam-option exam-' + id + ' is-coming-soon'}
                key={id}
                aria-disabled="true"
              >
                <div className="exam-art"><ExamArtwork exam={id} /></div>
                <div className="exam-caption">
                  <div className="exam-caption-head">
                    <h2 lang="en">{title}</h2>
                    <span className="exam-soon">{soonLabel}</span>
                  </div>
                  <p>{description}</p>
                </div>
              </div>
            )
          }
          return (
            <a
              className={'exam-option exam-' + id}
              key={id}
              href={href}
              onMouseEnter={() => { void prefetch().catch(() => {}) }}
              onFocus={() => { void prefetch().catch(() => {}) }}
            >
              <div className="exam-art"><ExamArtwork exam={id} /></div>
              <div className="exam-caption">
                <h2 lang="en">{title}</h2>
                <p>{description}</p>
                <span className="exam-arrow"><Glyph name="arrow" size={22} /></span>
              </div>
            </a>
          )
        })}
      </nav>
    </div>
  )
}
