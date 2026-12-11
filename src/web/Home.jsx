import { useLanguage } from './Language'
import CurriculumIcon from './CurriculumIcon'
import Glyph from './Glyph'
import { isArticoIOS } from './iosCourseHost'
import './home.css'

const startingPoints = [
  {
    id:'orientation',
    icon:'compass',
    label:'Orientation',
    ja:'はじめに',
    description:'Get to know Artico.',
    descriptionJa:'Articoの使い方を知る。',
    href:'#/foundation/orientation/study',
  },
  {
    id:'foundation',
    icon:'levelZero',
    label:'Level Zero',
    ja:'レベルゼロ',
    description:'Start with letters and sounds.',
    descriptionJa:'文字と音から始める。',
    href:'#/courses?foundation',
  },
  {
    id:'social',
    icon:'socialDuo',
    label:'Social Fluency',
    ja:'日常会話',
    description:'Speak naturally in everyday situations.',
    descriptionJa:'日常の会話を練習する。',
    href:'#/courses?social',
  },
  {
    id:'application',
    icon:'globe',
    label:'Application',
    ja:'実践',
    description:'Use English for your own goals.',
    descriptionJa:'自分の目的に英語を使う。',
    href:'#/courses?application',
  },
]

export default function Home() {
  const { activeLanguage, language, t } = useLanguage()
  const ja = language === 'ja'
  return (
    <div className="aw-page aw-library-page ah-page">
      <header className="ah-heading">
        <h1>{ja ? 'どこから始める？' : t('Pick your starting point.')}</h1>
      </header>
      <div className="ah-options">
        {startingPoints.map(point => (
          <a className={'ah-option ah-option--' + point.id} key={point.id} href={point.href}>
            <span className="ah-illustration" aria-hidden="true">
              <CurriculumIcon name={point.icon} size={44} />
            </span>
            <div className="ah-copy">
              <h2 lang={ja ? 'en' : activeLanguage}>{ja ? point.label : t(point.label)}</h2>
              <p>{isArticoIOS && point.id === 'application'
                ? (ja ? '準備中' : t('Coming later'))
                : (ja ? point.descriptionJa : t(point.description))}</p>
            </div>
            <span className="ah-card-arrow" aria-hidden="true"><Glyph name="chevronRight" size={20} /></span>
          </a>
        ))}
      </div>
    </div>
  )
}
