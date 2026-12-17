import { useState } from 'react'
import { useLanguage } from './Language'
import PathArtwork from './PathArtwork'
import Glyph from './Glyph'
import { isArticoIOS } from './iosCourseHost'
import { TONGUE_TWISTERS_DONE_KEY } from './learning'
import {
  levelZeroDoneBadge,
  readSocialStoreSnapshot,
  resolveLevelZeroLearnPrompt,
} from './levelZeroCompletion'
import './home.css'

const startingPoints = [
  {
    id:'foundation',
    label:'Level Zero',
    ja:'レベルゼロ',
    description:'Start with letters and sounds.',
    descriptionJa:'文字と音から始める。',
    href:'#/courses?foundation',
  },
  {
    id:'social',
    label:'Social Fluency',
    ja:'日常会話',
    description:'Speak naturally in everyday situations.',
    descriptionJa:'日常の会話を練習する。',
    href:'#/courses?social',
  },
  {
    id:'application',
    label:'Application',
    ja:'実践',
    description:'Use English for your own goals.',
    descriptionJa:'自分の目的に英語を使う。',
    href:'#/courses?application',
  },
]

export default function CourseDirectory({ learning, route }) {
  const { activeLanguage, language, t } = useLanguage()
  const ja = language === 'ja'
  const [dismissed, setDismissed] = useState(false)

  const levelZeroDone = learning?.responses?.[TONGUE_TWISTERS_DONE_KEY] === '1'
  const prompt = !dismissed
    ? resolveLevelZeroLearnPrompt({
        routePath: route?.path,
        learning,
        socialStore: readSocialStoreSnapshot(),
        language: activeLanguage || language,
      })
    : null

  function dismissPrompt() {
    setDismissed(true)
    if (typeof window !== 'undefined' && window.location.hash === '#/courses?completed=level-zero') {
      window.location.hash = '#/courses'
    }
  }

  return (
    <div className="aw-page aw-library-page ah-page">
      <header className="ah-heading path-heading">
        <h1>{t('Courses')}</h1>
      </header>
      {prompt && (
        <section
          className="ah-complete-prompt"
          aria-live="polite"
          data-level-zero-prompt={prompt.status}
        >
          <div className="ah-complete-prompt-copy">
            <span className="ah-complete-badge">
              <span className="ah-complete-badge-icon" aria-hidden="true">
                <Glyph name="check" size={14} />
              </span>
              {prompt.badge}
            </span>
            <h2>{prompt.title}</h2>
            <p>{prompt.body}</p>
          </div>
          <div className="ah-complete-prompt-actions">
            <a className="ah-complete-primary" href={prompt.primaryHref}>
              {prompt.primaryLabel} <Glyph name="arrow" size={17} />
            </a>
            <button type="button" className="ah-complete-dismiss" onClick={dismissPrompt}>
              {prompt.dismissLabel}
            </button>
          </div>
        </section>
      )}
      <div className="ah-options">
        {startingPoints.map(point => (
          <a className={'ah-option ah-option--' + point.id} key={point.id} href={point.href}>
            <span className="ah-illustration" aria-hidden="true">
              <PathArtwork animated name={point.id} />
            </span>
            <div className="ah-copy">
              <div className="ah-copy-head">
                <h2 lang={activeLanguage}>{ja ? point.ja : t(point.label)}</h2>
                {point.id === 'foundation' && levelZeroDone && (
                  <span className="ah-option-done" aria-label={levelZeroDoneBadge(activeLanguage || language)}>
                    <Glyph name="check" size={13} />
                    {levelZeroDoneBadge(activeLanguage || language)}
                  </span>
                )}
              </div>
              <p>{isArticoIOS && point.id === 'application'
                ? (ja ? '準備中' : t('Coming later'))
                : (ja ? point.descriptionJa : t(point.description))}</p>
            </div>
            <span className="ah-card-arrow" aria-hidden="true"><Glyph name="arrow" size={22} /></span>
          </a>
        ))}
      </div>
    </div>
  )
}
