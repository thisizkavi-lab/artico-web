import { useLanguage } from './Language'
import { parseVocabularyBookmark, vocabularyModeHref } from './vocabularyStudyMode'
import { isArticoIOS } from './iosCourseHost'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { Button, Heading, Icon } from './components'
import PathArtwork from './PathArtwork'
import TrackArtwork from './TrackArtwork'
import CurriculumIcon, { foundationIcon } from './CurriculumIcon'
import { introductionAliases } from '../course/introductions'
import { getLearningStage, learningStages } from './pathway'
import { foundationSteps, savedItems } from './content'
import ApplicationDirectory from './ApplicationDirectory'
import {
  VOCABULARY_CHAPTER_ID,
  resolveLocalized,
  socialUnits,
} from './social-fluency/catalog'
import { chapterLabels, navigationLabel, topicLabels, unitLabels } from './social-fluency/navigationLabels'
import SocialMap from './social-fluency/SocialMap'
import './library-readable.css'

const compactMapQuery = '(max-width: 600px)'
const isCompactMap = () => window.matchMedia(compactMapQuery).matches
const isDesktopMapOnServer = () => false

function subscribeToMapWidth(onChange) {
  const media = window.matchMedia(compactMapQuery)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

const OTHER_HALF_LABEL = {
  en: 'The Other Half of English',
  ja: '英語のもう半分',
  ne: 'अंग्रेजीको अर्को पाटो',
  zh: '英语的另一半',
  ko: '영어의 또 다른 절반',
}

const GUIDE_HINT = {
  en: 'Hear how tone, slang and context change what someone means.',
  ja: '声の調子やスラング、場面から、言葉の裏にある意味を読み取ろう。',
  zh: '从语气、俚语和语境中听懂话外之意。',
  ko: '말투와 속어, 상황에 따라 의미가 어떻게 달라지는지 알아보세요.',
  ne: 'बोल्ने शैली, बोलीचालीका शब्द र सन्दर्भले अर्थ कसरी बदल्छन् बुझ्नुहोस्।',
}

function CourseLesson({ href, number, iconName, title, fullTitle, active = false, recommended = false }) {
  const { language, t } = useLanguage()
  return (
    <a className={'rl-vertical-lesson' + (active ? ' is-current' : '')} href={href}
      title={fullTitle} aria-current={active ? 'location' : undefined}>
      <span className="rl-vertical-lesson-number">{number}</span>
      {iconName && <CurriculumIcon name={iconName} size={19} />}
      <span className="rl-vertical-lesson-title">
        {title}
        {recommended && <small className="rl-lesson-recommended">{language === 'ja' ? 'おすすめ' : t('Recommended')}</small>}
      </span>
      <span className="rl-vertical-arrow" aria-hidden="true" />
    </a>
  )
}

export function Courses({ learning, route, onBrowseSocial }) {
  const { t, language, activeLanguage } = useLanguage()
  const compact = useSyncExternalStore(subscribeToMapWidth, isCompactMap, isDesktopMapOnServer)
  const learnStages = learningStages.filter(stage => stage.id !== 'orientation')
  const requestedStage = learnStages.find(stage => route.path.includes('?' + stage.id))?.id
  const application = route.path === '/courses?application'
  const selectedStage = requestedStage ??
    (getLearningStage(learning.last)?.id === 'social' ? 'social' : 'foundation')

  const currentLessonMatch = learning.last?.match(/\/lesson\/(\d+)/)
  const currentLessonNum = currentLessonMatch ? Number(currentLessonMatch[1]) : null

  const initialUnitIdx = socialUnits.findIndex((unit) =>
    currentLessonNum && currentLessonNum >= unit.lessonStart && currentLessonNum <= unit.lessonEnd,
  )
  const resolvedInitialUnit = initialUnitIdx >= 0 ? initialUnitIdx : 0
  const [selectedUnit, setSelectedUnit] = useState(socialUnits[resolvedInitialUnit]?.roman ?? 'I')
  const [search, setSearch] = useState('')
  useEffect(() => {
    if (!application && selectedStage === 'social') onBrowseSocial?.()
  }, [application, selectedStage, onBrowseSocial])
  const query = search.trim().toLowerCase()
  const chapterNumberQuery = /^\d+$/.test(query) ? Number(query) : null
  const vocabularyMatches = Boolean(query) &&
    (chapterNumberQuery === Number(VOCABULARY_CHAPTER_ID) || 'vocabulary 語彙'.includes(query))

  const visibleUnits = query ? socialUnits.map((unit) => {
    const unitSearchable = [
      unit.roman,
      unit.title,
      ...Object.values(unit.localizedTitle ?? {}),
      ...(unitLabels[unit.roman] ?? []),
    ].filter(Boolean).join(' ').toLowerCase()
    const unitMatches = Boolean(query) && unitSearchable.includes(query)

    const subunits = unit.subunits.map((subunit) => {
      const subSearchable = [
        subunit.letter,
        `${unit.roman}.${subunit.letter}`,
        subunit.title,
        ...Object.values(subunit.localizedTitle ?? {}),
        ...(topicLabels[`${unit.roman}.${subunit.letter}`] ?? []),
      ].filter(Boolean).join(' ').toLowerCase()
      const subMatches = Boolean(query) && subSearchable.includes(query)

      const lessons = subunit.lessons.filter((lesson) => {
        if (chapterNumberQuery !== null) return lesson.lessonNumber === chapterNumberQuery
        if (unitMatches || subMatches) return true
        const searchable = [
          String(lesson.lessonNumber),
          lesson.id,
          lesson.title,
          ...Object.values(lesson.localizedTitle ?? {}),
          ...(typeof lesson.goal === 'string' ? [lesson.goal] : Object.values(lesson.goal ?? {})),
          ...(chapterLabels[lesson.lessonNumber] ?? []),
        ].filter(Boolean).join(' ').toLowerCase()
        return searchable.includes(query)
      })

      return { ...subunit, lessons }
    }).filter((sub) => sub.lessons.length > 0)

    return { ...unit, subunits }
  }).filter((unit) => unit.subunits.length > 0) : socialUnits

  const socialLang = activeLanguage || language
  const titleOf = (item) => resolveLocalized(item.localizedTitle, socialLang) || item.title
  const foundation = learnStages.find(stage => stage.id === 'foundation')
  const social = !application && selectedStage === 'social'

  const showVocabulary = !compact && (!query || vocabularyMatches)
  const showOtherHalf = !isArticoIOS && (!query || Object.values(OTHER_HALF_LABEL).some(text =>
    text.toLowerCase().includes(query)) || (GUIDE_HINT[socialLang] ?? GUIDE_HINT.en).toLowerCase().includes(query))
  const searchBox = (
    <label className="rl-vertical-search">
      <CurriculumIcon name="search" size={18} />
      <input type="search" value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={t('Find a chapter')} aria-label={t('Find a chapter')} />
    </label>
  )

  function lessonRows(lessons) {
    return lessons.map(lesson => (
      <CourseLesson key={lesson.id}
        href={'#/lesson/' + lesson.id + '/study'}
        number={lesson.id}
        title={compact ? navigationLabel(chapterLabels[lesson.lessonNumber], socialLang, titleOf(lesson)) : titleOf(lesson)}
        fullTitle={compact ? titleOf(lesson) : undefined}
        active={lesson.lessonNumber === currentLessonNum} />
    ))
  }

  return (
    <div className={'aw-page aw-library-page rl-vertical-page' + (compact ? ' rl-compact-map' : '')}>
      <div className="rl-map-header">
        <header className="path-heading"><h1 lang={activeLanguage}>{t('Choose your next step.')}</h1></header>
        {social && !compact && searchBox}
      </div>
      <nav className="rl-course-switch" aria-label={t('YOUR LEARNING PATH')}>
        {learnStages.map(stage => (
          <a key={stage.id} className="rl-vertical-stage-button" href={'#' + stage.overview}
            aria-current={!application && stage.id === selectedStage ? 'page' : undefined}>
            <PathArtwork animated name={stage.id} />
            {t(stage.title)}
          </a>
        ))}
        <a className="rl-vertical-stage-button rl-application-entry" href="#/courses?application"
          aria-current={application ? 'page' : undefined}>
          <PathArtwork animated name="application" />
          {t('Application')}
        </a>
      </nav>

      <div id="rl-course-content">
        {application ? <ApplicationDirectory embedded locked={isArticoIOS} /> : !social ? (
          <div className="rl-vertical-foundation">
            {foundation.lessonIds.map((id, i) => {
              const lesson = foundationSteps.find(item => item.id === id)
              if (!lesson) return null
              return <CourseLesson key={id}
                href={'#/foundation/' + id + '/study'}
                number={String(i + 1).padStart(2, '0')}
                iconName={foundationIcon(id)}
                title={language === 'ja' ? lesson.ja : t(lesson.en)}
                recommended={id === 'tongue-intro'}
                active={learning.last?.startsWith('/foundation/' + id + '/')} />
            })}
          </div>
        ) : (
          <div className="rl-vertical-social">
            {compact && (
              <div className="rl-social-find">
                {searchBox}
                <a className={'rl-phone-vocabulary' + (vocabularyMatches ? ' is-match' : '')}
                  href={`#/lesson/${VOCABULARY_CHAPTER_ID}/study`}>
                  <CurriculumIcon name="book" size={16} />
                  {language === 'ja' ? '語彙' : 'Vocabulary'}
                </a>
              </div>
            )}
            {query ? (
              <div className="rl-chapter-results">
                {visibleUnits.map(unit => (
                  <section key={unit.roman}>
                    <h2><span>{unit.roman}</span> {titleOf(unit)}</h2>
                    {lessonRows(unit.subunits.flatMap(group => group.lessons))}
                  </section>
                ))}
                {!visibleUnits.length && !vocabularyMatches && !showOtherHalf && (
                  <p className="rl-vertical-empty" role="status">{t('No chapters match. Try a shorter search.')}</p>
                )}
              </div>
            ) : (
              <SocialMap compact={compact} socialLang={socialLang}
                selectedUnit={selectedUnit}
                onUnitChange={setSelectedUnit} lessonRows={lessonRows} />
            )}

            {(showVocabulary || showOtherHalf) && (
              <div className="rl-course-extras">
                {showVocabulary && <CourseLesson href={`#/lesson/${VOCABULARY_CHAPTER_ID}/study`}
                  number={VOCABULARY_CHAPTER_ID} iconName="book"
                  title={language === 'ja' ? '語彙 · 78テーマ' : 'Vocabulary · 78 topics'} />}
                {showOtherHalf && (
                  <a className="rl-vertical-lesson rl-guide-link" href="#/other-half">
                    <TrackArtwork name="ideas" />
                    <span className="rl-vertical-lesson-title">
                      <strong>{OTHER_HALF_LABEL[socialLang] ?? OTHER_HALF_LABEL.en}</strong>
                      <span>{GUIDE_HINT[socialLang] ?? GUIDE_HINT.en}</span>
                    </span>
                    <span className="rl-vertical-arrow" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function PracticeLibrary({ learning }) {
  const { t } = useLanguage()
  return (
    <div className="aw-page aw-library-page">
      <Heading eyebrow={t("PRACTICE")} title={t("Give the words another go.")} />
      <p className="rl-intro"> {t("Choose a lesson, build your phrase set, and come back to it whenever you like.")} </p>
      <div className="rl-chapter-list">
        {learning.lastPractice && (
          <a href={`#${learning.lastPractice}`}>
            <strong>{t("Resume your last practice")}</strong>
            <Icon name="next" />
          </a>
        )}
        <a href="#/courses?social">
          <strong>{t("Conversation phrases")}</strong>
          <Icon name="next" />
        </a>
        <a href="#/foundation/tongue-intro/practice">
          <strong>{t("Sounds & tongue twisters")}</strong>
          <Icon name="next" />
        </a>
        <a href="#/saved">
          <strong>{t("Saved phrases")}</strong>
          <span>{learning.saved.length}</span>
          <Icon name="next" />
        </a>
      </div>
    </div>
  )
}

export function Saved({ learning, save }) {
  const { t } = useLanguage()
  const items = learning.saved
    .map((id) => learning.savedDetails[id] ?? savedItems[id])
    .filter(Boolean)
  return (
    <div className="aw-page aw-library-page">
      <Heading eyebrow={t("YOUR PHRASES")} title={t("Keep a useful phrase.")} />
      <p className="rl-intro">{t("A small collection of words you want to come back to.")}</p>
      {items.length ? (
        <div className="aw-saved-list">
          {items.map((item) => {
            const vocabulary = parseVocabularyBookmark(item.id)
            return <article key={item.id}>
              <p lang="en">{item.en}</p>
              <div className="aw-actions">
                {vocabulary ? (
                  <Button href={vocabularyModeHref(vocabulary.topic,'practice','review',vocabulary.word).slice(1)} variant="outline">
                    {t('Practice')} · {t('Vocabulary')}
                  </Button>
                ) : (item.chapter || introductionAliases[item.id]) && (
                  <Button
                    href={`/lesson/${item.chapter ?? '02'}/practice?line=${introductionAliases[item.id] ?? item.id}`}
                    variant="outline"
                  >
                    {t('Practice')} · {t('Chapter {id}', { id: item.chapter ?? '02' })}
                  </Button>
                )}
                <Button variant="quiet" onClick={() => save(item.id)}> {t("Remove")} </Button>
              </div>
            </article>
          })}
        </div>
      ) : (
        <div className="aw-empty">
          <h2>{t("No saved phrases yet.")}</h2>
          <p>{t("Save a phrase during practice to keep it here.")}</p>
          <Button href="/courses?social">{t("Explore lessons")}</Button>
        </div>
      )}
    </div>
  )
}
