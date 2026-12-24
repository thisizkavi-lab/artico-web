import { useLanguage } from './Language'
import { isArticoIOS } from './iosCourseHost'
import { useEffect, useState } from 'react'
import { Button, Heading, Icon } from './components'
import TrackArtwork from './TrackArtwork'
import CurriculumIcon, { foundationIcon } from './CurriculumIcon'
import { introductionAliases } from '../course/introductions'
import { parseVocabularyBookmark, vocabularyModeHref } from './vocabularyStudyMode'
import { learningStages } from './pathway'
import { parseRoute } from './learning'
import { prepareFirstScreen } from './prepareRoute'
import { foundationSteps, savedItems } from './content'
import ApplicationDirectory from './ApplicationDirectory'
import { isLocalDevHost } from './applicationTracks'
import {
  VOCABULARY_CHAPTER_ID,
  socialUnits,
} from './social-fluency/catalog'
import { chapterLabels, socialChapterTitle, socialPartAliases, socialPartLabel, socialUnitTitle, topicLabels, unitLabels } from './social-fluency/navigationLabels'
import SocialMap from './social-fluency/SocialMap'
import { useLearnerStore } from './social-fluency/lib/store'
import { dayKey } from './planner/schedule'
import { useAccount } from './account/AccountContext'
import { isFreeSocialChapter } from './account/accessPolicy'
import { CourseLock } from './CourseAccessGate'
import './library-readable.css'
import CourseDirectory from './CourseDirectory'

const OTHER_HALF_LABEL = {
  en: 'The Other Half of English',
  ja: '英語のもう半分',
  ne: 'अंग्रेजीको अर्को पाटो',
  zh: '英语的另一半',
  ko: '영어의 또 다른 절반',
}

const VOCABULARY_HINT = {
  en: 'Browse 78 topics with recorded audio.',
  ja: '音声付きの78テーマ。',
  ne: 'रेकर्ड गरिएको अडियोसहितका ७८ विषय हेर्नुस्।',
  zh: '浏览带有录音的 78 个主题。',
  ko: '녹음이 있는 78개 주제를 둘러보세요.',
}

const GRAMMAR_LABEL = {
  en: 'Grammar',
  ja: '文法',
  ne: 'व्याकरण',
  zh: '语法',
  ko: '문법',
}

const GRAMMAR_HINT = {
  en: '175 visual chapters from zero to advanced.',
  ja: 'ゼロから上級までの175のビジュアル文法章。',
  ne: 'शून्यदेखि उच्च स्तरसम्मका १७५ दृश्य व्याकरण पाठ।',
  zh: '从零基础到进阶的 175 个图解语法章节。',
  ko: '기초부터 고급까지 175개의 시각 문법 챕터.',
}

const GUIDE_HINT = {
  en: 'Hear how tone, slang and context change what someone means.',
  ja: '声の調子やスラング、場面から、言葉の裏にある意味を読み取ろう。',
  zh: '从语气、俚语和语境中听懂话外之意。',
  ko: '말투와 속어, 상황에 따라 의미가 어떻게 달라지는지 알아보세요.',
  ne: 'बोल्ने शैली, बोलीचालीका शब्द र सन्दर्भले अर्थ कसरी बदल्छन् बुझ्नुहोस्।',
}

const SOCIAL_SEARCH_SESSION_KEY = 'artico.social.search.v1'

function readSessionSearch() {
  if (typeof window === 'undefined') return ''
  try {
    return window.sessionStorage.getItem(SOCIAL_SEARCH_SESSION_KEY) ?? ''
  } catch {
    return ''
  }
}

function writeSessionSearch(val) {
  if (typeof window === 'undefined') return
  try {
    if (val) window.sessionStorage.setItem(SOCIAL_SEARCH_SESSION_KEY, val)
    else window.sessionStorage.removeItem(SOCIAL_SEARCH_SESSION_KEY)
  } catch {
    // ignore
  }
}

function englishStem(word) {
  let w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (w.length < 5) return w
  for (const suffix of ['ification', 'ization', 'ation', 'ition', 'ment', 'ness', 'ings', 'ing', 'ied', 'ies', 'ize', 'ise', 'ous', 'ive', 'al', 'ed', 'es', 'ly', 's']) {
    if (w.endsWith(suffix) && w.length - suffix.length >= 4) {
      w = w.slice(0, -suffix.length)
      break
    }
  }
  return w
}

function matchesSmartQuery(searchableText, rawQuery) {
  if (!rawQuery) return false
  if (searchableText.includes(rawQuery)) return true
  const tokens = rawQuery.split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return false
  const haystackWords = searchableText.split(/[^a-z0-9\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af\u0900-\u097f]+/).filter(Boolean)
  return tokens.every((tok) => {
    if (searchableText.includes(tok)) return true
    const stem = englishStem(tok)
    if (stem.length < 4) return false
    return haystackWords.some((word) => word.startsWith(stem) || englishStem(word) === stem)
  })
}

function CourseLesson({
  href,
  number,
  iconName,
  title,
  snippet = '',
  active = false,
  recommended = false,
  completed = false,
  practiced = false,
  dueCount = 0,
  locked = false,
}) {
  const { language, t } = useLanguage()
  const prefetch = locked ? undefined : () => prepareFirstScreen(parseRoute(href))
  return (
    <a className={'rl-vertical-lesson' + (active ? ' is-current' : '') + (locked ? ' is-locked' : '') + (completed ? ' is-completed' : '')} href={href}
      onMouseEnter={prefetch}
      onFocus={prefetch}
      aria-current={active ? 'location' : undefined}>
      <span className="rl-vertical-lesson-number">
        {completed && !locked ? (
          <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-label={t('Completed')}>
            <path d="M4 9.5 7.4 12.8 14 5.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : number}
      </span>
      {iconName && <CurriculumIcon name={iconName} size={19} />}
      <span className="rl-vertical-lesson-title">
        {title}
        {recommended && <small className="rl-lesson-recommended">{language === 'ja' ? 'おすすめ' : t('Recommended')}</small>}
        {snippet && <small className="rl-lesson-snippet">{snippet}</small>}
      </span>
      {!locked && dueCount > 0 && (
        <span className="rl-lesson-due-pill" title={t('Due for review')}>
          {dueCount}
        </span>
      )}
      {!locked && !completed && practiced && dueCount === 0 && (
        <span className="rl-lesson-practiced-dot" aria-hidden="true" title={t('In progress')} />
      )}
      {locked ? <CourseLock /> : <span className="rl-vertical-arrow" aria-hidden="true" />}
    </a>
  )
}

const foundation = learningStages.find(stage => stage.id === 'foundation')
const courseDetails = new Map([
  [foundation.overview, { id: foundation.id, title: foundation.title }],
  ['/courses?social', { id: 'social', title: 'Social Fluency' }],
  ['/courses?application', { id: 'application', title: 'Application' }],
])

export function Courses({ route, ...props }) {
  const course = courseDetails.get(route.path)
  return course
    ? <CourseMap {...props} course={course} />
    : <CourseDirectory learning={props.learning} route={route} />
}

function CourseMap({ learning, course, onBrowseSocial }) {
  const { t, language, activeLanguage } = useLanguage()
  const { enabled: accountsEnabled, canStudySocial, isAdmin } = useAccount()
  const application = course.id === 'application'
  const social = course.id === 'social'

  const currentLessonMatch = learning.last?.match(/\/lesson\/(\d+)/)
  const currentLessonNum = currentLessonMatch ? Number(currentLessonMatch[1]) : null

  const initialUnitIdx = socialUnits.findIndex((unit) =>
    currentLessonNum && currentLessonNum >= unit.lessonStart && currentLessonNum <= unit.lessonEnd,
  )
  const { completedLessons, practicedLessons, memoryCards } = useLearnerStore()
  const completedSet = new Set(completedLessons ?? [])
  const practicedSet = new Set(practicedLessons ?? [])
  const todayStr = dayKey(new Date())
  const dueCountByLesson = {}
  for (const card of Object.values(memoryCards ?? {})) {
    if (card && typeof card.lessonNumber === 'number' && typeof card.dueDay === 'string' && card.dueDay <= todayStr) {
      dueCountByLesson[card.lessonNumber] = (dueCountByLesson[card.lessonNumber] ?? 0) + 1
    }
  }

  const resolvedInitialUnit = initialUnitIdx >= 0 ? initialUnitIdx : 0
  const [selectedUnit, setSelectedUnit] = useState(socialUnits[resolvedInitialUnit]?.roman ?? 'I')
  const [search, setSearch] = useState(() => (social ? readSessionSearch() : ''))
  useEffect(() => {
    if (social) onBrowseSocial?.()
  }, [social, onBrowseSocial])
  useEffect(() => {
    if (social) writeSessionSearch(search)
  }, [social, search])
  const query = search.trim().toLowerCase()
  const chapterNumberQuery = /^\d+$/.test(query) ? Number(query) : null
  const vocabularyTitle = t('Vocabulary')
  const vocabularyMatches = Boolean(query) && (
    chapterNumberQuery === Number(VOCABULARY_CHAPTER_ID) ||
    ['vocabulary', '語彙', vocabularyTitle].some(label => matchesSmartQuery(label.toLowerCase(), query))
  )
  const grammarTitle = GRAMMAR_LABEL[activeLanguage || language] ?? GRAMMAR_LABEL.en
  const grammarMatches = Boolean(query) && (
    ['grammar', 'essential grammar', '文法', '语法', '문법', grammarTitle].some(label => matchesSmartQuery(label.toLowerCase(), query))
  )

  const visibleUnits = query ? socialUnits.map((unit) => {
    const unitSearchable = [
      unit.roman,
      ...socialPartAliases(unit.roman),
      unit.title,
      ...Object.values(unit.localizedTitle ?? {}),
      ...Object.values(unitLabels[unit.roman] ?? {}),
    ].filter(Boolean).join(' ').toLowerCase()
    const unitMatches = Boolean(query) && matchesSmartQuery(unitSearchable, query)

    const subunits = unit.subunits.map((subunit) => {
      const subSearchable = [
        subunit.letter,
        `${unit.roman}.${subunit.letter}`,
        subunit.title,
        ...Object.values(subunit.localizedTitle ?? {}),
        ...Object.values(topicLabels[`${unit.roman}.${subunit.letter}`] ?? {}),
      ].filter(Boolean).join(' ').toLowerCase()
      const subMatches = Boolean(query) && matchesSmartQuery(subSearchable, query)

      const lessons = subunit.lessons.filter((lesson) => {
        if (chapterNumberQuery !== null) return lesson.lessonNumber === chapterNumberQuery
        if (unitMatches || subMatches) return true
        const searchable = [
          String(lesson.lessonNumber),
          lesson.id,
          lesson.title,
          ...Object.values(lesson.localizedTitle ?? {}),
          ...(typeof lesson.goal === 'string' ? [lesson.goal] : Object.values(lesson.goal ?? {})),
          ...Object.values(chapterLabels[lesson.lessonNumber] ?? {}),
        ].filter(Boolean).join(' ').toLowerCase()
        return matchesSmartQuery(searchable, query)
      })

      return { ...subunit, lessons }
    }).filter((sub) => sub.lessons.length > 0)

    return { ...unit, subunits }
  }).filter((unit) => unit.subunits.length > 0) : socialUnits

  const socialLang = activeLanguage || language
  const showOtherHalf = !isArticoIOS && (!query || Object.values(OTHER_HALF_LABEL).some(text =>
    matchesSmartQuery(text.toLowerCase(), query)) || matchesSmartQuery((GUIDE_HINT[socialLang] ?? GUIDE_HINT.en).toLowerCase(), query))

  function lessonRows(lessons, showSnippet = false) {
    return lessons.map(lesson => {
      const displayTitle = socialChapterTitle(lesson.lessonNumber, socialLang)
      let snippet = ''
      if (showSnippet) {
        const localizedGoal = typeof lesson.goal === 'string'
          ? lesson.goal
          : (lesson.goal?.[socialLang] ?? lesson.goal?.en ?? '')
        if (localizedGoal) {
          snippet = localizedGoal.length > 88 ? `${localizedGoal.slice(0, 85).trimEnd()}…` : localizedGoal
        } else if (lesson.title && lesson.title.toLowerCase() !== displayTitle.toLowerCase()) {
          snippet = lesson.title
        }
      }
      return (
        <CourseLesson key={lesson.id}
          href={'#/lesson/' + lesson.id + '/study'}
          number={lesson.id}
          title={displayTitle}
          snippet={snippet}
          active={lesson.lessonNumber === currentLessonNum}
          completed={completedSet.has(lesson.lessonNumber)}
          practiced={practicedSet.has(lesson.lessonNumber)}
          dueCount={dueCountByLesson[lesson.lessonNumber] ?? 0}
          locked={accountsEnabled && !canStudySocial && !isFreeSocialChapter(lesson.lessonNumber)} />
      )
    })
  }

  return (
    <div className="aw-page aw-library-page rl-vertical-page">
      <div className="rl-map-header">
        <header className="path-heading"><h1 lang={activeLanguage}>{t(course.title)}</h1></header>
        {social && (
          <div className="rl-social-find">
            <label className="rl-vertical-search">
              <CurriculumIcon name="search" size={18} />
              <input type="search" value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('Find a chapter')} aria-label={t('Find a chapter')} />
            </label>
            <a className={'rl-social-vocabulary' + (vocabularyMatches ? ' is-match' : '')}
              href={`#/lesson/${VOCABULARY_CHAPTER_ID}/study`} title={VOCABULARY_HINT[socialLang] ?? VOCABULARY_HINT.en}>
              <CurriculumIcon name="book" size={17} />
              {vocabularyTitle}
            </a>
            <a className={'rl-social-vocabulary' + (grammarMatches ? ' is-match' : '')}
              href="#/grammar?from=social" title={GRAMMAR_HINT[socialLang] ?? GRAMMAR_HINT.en}>
              <CurriculumIcon name="notebook" size={17} />
              {grammarTitle}
            </a>
          </div>
        )}
      </div>

      <div id="rl-course-content">
        {application ? (() => {
          const localDev = isLocalDevHost()
          return <ApplicationDirectory embedded locked={!(isAdmin || localDev)} adminPreview={isAdmin && !localDev} />
        })() : !social ? (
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
            {query ? (
              <div className="rl-chapter-results">
                {visibleUnits.map(unit => (
                  <section key={unit.roman}>
                    <h2><span>{socialPartLabel(unit.roman, socialLang)}</span> {socialUnitTitle(unit.roman, socialLang)}</h2>
                    {lessonRows(unit.subunits.flatMap(group => group.lessons), true)}
                  </section>
                ))}
                {!visibleUnits.length && !vocabularyMatches && !grammarMatches && !showOtherHalf && (
                  <p className="rl-vertical-empty" role="status">{t('No chapters match. Try a shorter search.')}</p>
                )}
              </div>
            ) : (
              <SocialMap socialLang={socialLang}
                selectedUnit={selectedUnit}
                onUnitChange={setSelectedUnit} lessonRows={lessonRows} />
            )}

            {showOtherHalf && (
              <div className="rl-course-extras">
                <a className="rl-vertical-lesson rl-guide-link" href="#/other-half">
                  <TrackArtwork name="ideas" />
                  <span className="rl-vertical-lesson-title">
                    <strong>{OTHER_HALF_LABEL[socialLang] ?? OTHER_HALF_LABEL.en}</strong>
                    <span>{GUIDE_HINT[socialLang] ?? GUIDE_HINT.en}</span>
                  </span>
                  <span className="rl-vertical-arrow" aria-hidden="true" />
                </a>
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
