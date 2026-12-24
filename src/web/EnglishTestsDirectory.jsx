import ExamArtwork from './ExamArtwork'
import Glyph from './Glyph'
import { useLanguage } from './Language'
import { ieltsPath } from './ieltsNavigation'
import { loadIeltsCourse, loadToeicCourse } from './screenLoaders'
import './exam-directory.css'

export default function EnglishTestsDirectory({ locked = false }) {
  const { t, activeLanguage } = useLanguage()
  const showSupport = activeLanguage !== 'en'
  const soonLabel = t('Coming soon')
  const exams = [
    {
      id: 'ielts',
      href: '#' + ieltsPath('home', 'study'),
      title: 'IELTS',
      prefetch: loadIeltsCourse,
      enDesc: 'Prepare for listening, reading, writing, and speaking in Academic or General Training.',
      supportDesc: showSupport ? t('Prepare for listening, reading, writing, and speaking in Academic or General Training.') : null,
    },
    {
      id: 'toeic',
      href: '#/application/tests/toeic/home',
      title: 'TOEIC Listening & Reading',
      prefetch: loadToeicCourse,
      enDesc: 'Practise listening and reading in workplace situations across the seven test parts.',
      supportDesc: showSupport ? t('Practise listening and reading in workplace situations across the seven test parts.') : null,
    },
  ]
  const headingSupport = showSupport && t('English Tests') !== 'English Tests' ? t('English Tests') : null
  const leadSupport = showSupport ? t('Prepare for IELTS or TOEIC with guided practice and timed tests.') : null
  return (
    <div className="ac-tests" lang={activeLanguage}>
      <header className="path-heading">
        <h1 lang="en">
          English Tests
          {headingSupport && <span className="ag-group-support" lang={activeLanguage}>{headingSupport}</span>}
        </h1>
        <p lang="en">Prepare for IELTS or TOEIC with guided practice and timed tests.</p>
        {leadSupport && leadSupport !== 'Prepare for IELTS or TOEIC with guided practice and timed tests.' && (
          <p className="ag-support" lang={activeLanguage}>{leadSupport}</p>
        )}
      </header>
      <nav className="exam-options" aria-label="Choose your exam">
        {exams.map(({ id, href, title, enDesc, supportDesc, prefetch }) => {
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
                  <p lang="en">{enDesc}</p>
                  {supportDesc && supportDesc !== enDesc && (
                    <p className="ag-support" lang={activeLanguage}>{supportDesc}</p>
                  )}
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
                <p lang="en">{enDesc}</p>
                {supportDesc && supportDesc !== enDesc && (
                  <p className="ag-support" lang={activeLanguage}>{supportDesc}</p>
                )}
                <span className="exam-arrow"><Glyph name="arrow" size={22} /></span>
              </div>
            </a>
          )
        })}
      </nav>
    </div>
  )
}
