import { useLanguage } from './Language'
import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import topics from './vocabularyTopics.json'
// Chapter 146's directory should not load hundreds of vocabulary scenes,
// country flags or number illustrations before a topic is selected.
const VocabularyCountriesLesson = lazy(() => import('./VocabularyCountriesLesson'))
const VocabularyNumbersLesson = lazy(() => import('./VocabularyNumbersLesson'))
const VocabularyTopicLesson = lazy(() => import('./VocabularyTopicLesson'))
const VocabularyPractice = lazy(() => import('./VocabularyPractice'))
const ToeicLexiconApp = lazy(() => import('./toeic/lexicon/ToeicLexiconApp'))
const IeltsLexiconApp = lazy(() => import('./ielts/lexicon/IeltsLexiconApp'))
import Glyph from './Glyph'
import VocabularyTopicStamp from './VocabularyTopicStamp'
import { vocabularyTopicTitle } from './vocabularyTopicTitles'
import { vocabularyDirectoryCopy, vocabularyCount, vocabularyLessonNumber } from './vocabularyDirectoryCopy'
import RecordedVocabularyButton, { VocabularyAudioScope } from './RecordedVocabularyButton'
import { useAccount } from './account/AccountContext'
import { isFreeVocabularyTopic } from './account/accessPolicy'
import { CourseLock } from './CourseAccessGate'
import './vocabulary.css'
import './vocabulary-directory.css'
import './vocabulary-card-system.css'
import './vocabulary-lesson-header.css'
import LessonModeSwitch, { lessonModeLabel } from './LessonModeSwitch'
import { vocabularyModeHref } from './vocabularyStudyMode'
import { UI_STRINGS } from './social-fluency/lib/i18n'

let searchEnginePromise = null
function loadVocabularySearch() {
  if (!searchEnginePromise) searchEnginePromise = import('./vocabularySearch')
  return searchEnginePromise
}

const vocabularyIndex = '#/lesson/146/study'
const vocabularyIndexHref = (from, tab) => {
  const qs = new URLSearchParams()
  if (from) qs.set('from', from)
  if (from && tab) qs.set('tab', tab)
  const suffix = qs.toString() ? `?${qs.toString()}` : ''
  return `${vocabularyIndex}${suffix}`
}
const topicHref = (number, from) =>
  `${vocabularyIndex}/${String(number).padStart(2, '0')}${from ? `?from=${from}` : ''}`

function VocabChooserArt({ kind }) {
  if (kind === 'core') {
    return (
      <svg className="vl-choice-art" viewBox="0 0 96 96" width="84" height="84" fill="none" aria-hidden="true">
        <path d="M48 26v48" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M16 68a4 4 0 0 1-4-4V24a4 4 0 0 1 4-4h18a14 14 0 0 1 14 14 14 14 0 0 1 14-14h18a4 4 0 0 1 4 4v40a4 4 0 0 1-4 4H60a12 12 0 0 0-12 10 12 12 0 0 0-12-10H16Z" fill="currentColor" fillOpacity="0.11" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M24 34h12M24 44h10M60 34h12M60 44h10" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg className="vl-choice-art" viewBox="0 0 96 96" width="84" height="84" fill="none" aria-hidden="true">
      <rect x="16" y="18" width="44" height="58" rx="10" fill="currentColor" fillOpacity="0.11" stroke="currentColor" strokeWidth="2.4" />
      <rect x="36" y="26" width="44" height="54" rx="10" fill="#ffffff" fillOpacity="0.88" stroke="currentColor" strokeWidth="2.4" />
      <path d="M46 42h24M46 53h18M46 64h22" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

const VOCAB_ORIGIN_META = {
  ielts: {
    label: 'IELTS',
    href: '#/application/tests/ielts/home/study',
    lexiconTab: 'IELTS Specialized Lexicon',
    subtitle: '24 contrast chapters and 2,401 exam entries across Listening, Reading, Writing, Speaking, and high-transfer IELTS topics.',
    packs: [
      { code: '01', title: 'Task 1 trends and data verbs', detail: 'surge, plateau, fluctuate, overtake, account for, proportion' },
      { code: '02', title: 'Academic Word List collocations', detail: 'pose a threat, allocate funding, address inequality, empirical evidence' },
      { code: '03', title: 'Task 2 essay topic packs', detail: 'environment, urban planning, public health, education, technology' },
      { code: '04', title: 'Reading and Listening paraphrases', detail: 'high-frequency synonym families tested across IELTS passages' },
    ],
  },
  toeic: {
    label: 'TOEIC',
    href: '#/application/tests/toeic/home',
    lexiconTab: 'TOEIC Business Lexicon',
    subtitle: 'Workplace domain packs and ETS paraphrase pairs built directly on top of Core Vocabulary.',
    packs: [
      { code: '01', title: 'Shipping, inventory, and orders', detail: 'invoice, consignment, backorder, dispatch, customs clearance' },
      { code: '02', title: 'HR, hiring, and workplace policy', detail: 'onboarding, appraisal, reimbursement, stipend, compliance' },
      { code: '03', title: 'Facilities, travel, and itineraries', detail: 'renovation, shuttle, layover, complimentary, voucher' },
      { code: '04', title: 'ETS listening and reading paraphrases', detail: 'reschedule <-> move to a later date, complimentary <-> free of charge' },
    ],
  },
}

function LessonLink({ topic, japanese, lang, from }) {
  const { enabled: accountsEnabled, canStudySocial } = useAccount()
  const localized=vocabularyTopicTitle(topic.sourceLesson,lang)
  const visible=localized || topic.topic
  const locked = accountsEnabled && !canStudySocial && !isFreeVocabularyTopic(topic.sourceLesson)
  return (
    <li className="vl-lesson-item">
      <a className="vl-lesson-link" href={topicHref(topic.sourceLesson, from)}
        aria-label={vocabularyLessonNumber(topic.sourceLesson, lang) + ': ' + visible}>
        <VocabularyTopicStamp number={topic.sourceLesson} />
        <span className="vl-lesson-titles">
          <strong lang={localized ? lang : 'en'}>{visible}</strong>
          <small>
            <span className="vl-topic-number" aria-hidden="true">{String(topic.sourceLesson).padStart(2, '0')}</span>
            <span lang={lang === 'en' ? 'ja' : 'en'}>{lang === 'en' ? topic.ja : topic.topic}</span>
          </small>
        </span>
        <span className="vl-topic-chevron">{locked ? <CourseLock /> : <Glyph name="chevronRight" size={17} />}</span>
      </a>
      {!locked && <RecordedVocabularyButton text={topic.topic} topic={topic.sourceLesson} japanese={japanese} className="vl-directory-audio" />}
    </li>
  )
}

function HighlightMatch({ text, query }) {
  const clean = String(text || '')
  const needle = String(query || '').trim()
  if (!clean || !needle) return clean
  const idx = clean.toLowerCase().indexOf(needle.toLowerCase())
  if (idx < 0) return clean
  return (
    <>
      {clean.slice(0, idx)}
      <mark className="vl-search-hit">{clean.slice(idx, idx + needle.length)}</mark>
      {clean.slice(idx + needle.length)}
    </>
  )
}

function quickFilterTopics(query,lang) {
  const q = query.trim().toLowerCase()
  if (!q) return topics
  const numeric = /^\d+$/.test(q) ? Number(q) : null
  return topics.filter((topic) => {
    if (numeric !== null && topic.sourceLesson === numeric) return true
    const pad = String(topic.sourceLesson).padStart(2, '0')
    return (
      topic.topic.toLowerCase().includes(q) ||
      topic.ja.toLowerCase().includes(q) ||
      vocabularyTopicTitle(topic.sourceLesson,lang)?.toLowerCase().includes(q) ||
      pad === q
    )
  })
}

function VocabularyIndex({ japanese, from, tab }) {
  const { activeLanguage: lang, t } = useLanguage()
  const { enabled: accountsEnabled, canStudySocial } = useAccount()
  const copy = vocabularyDirectoryCopy(lang)
  const origin = from ? VOCAB_ORIGIN_META[from] : null
  const [query, setQuery] = useState('')
  const [searchMod, setSearchMod] = useState(null)
  const [loadingSearch, setLoadingSearch] = useState(false)
  const [showAllWords, setShowAllWords] = useState(false)
  const inputRef = useRef(null)

  const trimmed = query.trim()

  const ensureSearchLoaded = () => {
    if (searchMod || loadingSearch) return
    setLoadingSearch(true)
    loadVocabularySearch()
      .then((mod) => {
        setSearchMod(mod)
        setLoadingSearch(false)
      })
      .catch(() => setLoadingSearch(false))
  }

  useEffect(() => {
    if (trimmed) ensureSearchLoaded()
    setShowAllWords(false)
  }, [trimmed])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const tag = event.target?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable) return
        event.preventDefault()
        inputRef.current?.focus()
        ensureSearchLoaded()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchMod, loadingSearch])

  const matchingTopics = useMemo(() => {
    if (!trimmed) return topics
    const fast=quickFilterTopics(trimmed, lang)
    if (!searchMod) return fast
    const matching=new Set([...fast,...searchMod.filterVocabularyTopics(trimmed, topics)])
    return topics.filter(topic=>matching.has(topic))
  }, [trimmed, searchMod,lang])

  const wordResults = useMemo(() => {
    if (!trimmed || !searchMod) return { items: [], total: 0 }
    return searchMod.searchVocabularyWords(trimmed, { lang, limit: showAllWords ? 200 : 24 })
  }, [trimmed, searchMod, showAllWords,lang])

  const count = (n, singular, plural) => vocabularyCount(n, n === 1 ? singular : plural, lang)
  const labelTopics = (n) => count(n, copy.topic, copy.topics)
  const countLabel = !trimmed ? labelTopics(topics.length) : loadingSearch ? copy.loading
    : count(wordResults.total, copy.word, copy.words) + ' · ' + labelTopics(matchingTopics.length)

  // Two-card entrance chooser for IELTS and TOEIC (mirrors TOEIC Listening / Reading tiles)
  if (origin && !tab) {
    return (
      <div className="aw-page vl-page vl-catalog vl-chooser-page" lang={lang}>
        <a className="vl-back" href={origin.href}>
          <Glyph name="back" size={17} />{origin.label}
        </a>

        <div className="vl-chooser-head">
          <h1 lang="en">Vocabulary</h1>
          <span className="vl-chooser-sub">
            {lang !== 'en' && t('Vocabulary') !== 'Vocabulary' ? `${t('Vocabulary')} · ${origin.label}` : origin.label}
          </span>
        </div>

        <div className="vl-choice-grid" aria-label={`${origin.label} vocabulary tracks`}>
          <a
            className="vl-choice-tile is-primary"
            href={vocabularyIndexHref(from, 'core')}
          >
            <div className="vl-choice-copy">
              <h2>Core Vocabulary</h2>
              <p className="vl-choice-meta">78 topics · Recorded audio</p>
              <svg className="vl-choice-arrow" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <VocabChooserArt kind="core" />
          </a>

          <a
            className="vl-choice-tile is-exam"
            href={vocabularyIndexHref(from, 'lexicon')}
          >
            <div className="vl-choice-copy">
              <h2>{origin.lexiconTab}</h2>
              <p className="vl-choice-meta">
                {from === 'toeic' ? '24 chapters · 2,132 entries' : '24 chapters · 2,401 entries'}
              </p>
              <svg className="vl-choice-arrow" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
            <VocabChooserArt kind="lexicon" />
          </a>
        </div>
      </div>
    )
  }

  // Exam-specific Lexicon view (?from=ielts|toeic&tab=lexicon)
  if (origin && tab === 'lexicon') {
    if (from === 'toeic') {
      return (
        <Suspense fallback={<div className="aw-page vl-page" aria-busy="true" />}>
          <ToeicLexiconApp backHref={vocabularyIndexHref(from)} />
        </Suspense>
      )
    }
    if (from === 'ielts') {
      return (
        <Suspense fallback={<div className="aw-page vl-page" aria-busy="true" />}>
          <IeltsLexiconApp
            backHref={vocabularyIndexHref(from)}
            coreHref={vocabularyIndexHref(from, 'core')}
          />
        </Suspense>
      )
    }
    return (
      <div className="aw-page vl-page vl-catalog" lang={lang}>
        <a className="vl-back" href={vocabularyIndexHref(from)}>
          <Glyph name="back" size={17} />{t('Vocabulary')}
        </a>

        <section className="vl-exam-panel" aria-label={origin.lexiconTab}>
          <div className="vl-exam-head">
            <span className="vl-exam-badge">In development</span>
            <h1>{origin.lexiconTab}</h1>
            <p>{origin.subtitle}</p>
          </div>
          <ol className="vl-exam-pack-list">
            {origin.packs.map((pack) => (
              <li key={pack.code} className="vl-exam-pack">
                <span className="vl-exam-code">{pack.code}</span>
                <div>
                  <strong>{pack.title}</strong>
                  <small>{pack.detail}</small>
                </div>
              </li>
            ))}
          </ol>
          <div>
            <a className="vl-exam-cta" href={vocabularyIndexHref(from, 'core')}>
              Open Core Vocabulary →
            </a>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="aw-page vl-page vl-catalog" lang={lang}>
      <a className="vl-back" href={origin ? vocabularyIndexHref(from) : '#/courses?social'}>
        <Glyph name="back" size={17} />{origin ? t('Vocabulary') : copy.back}
      </a>
      <header className="vl-heading">
        <h1>{origin ? 'Core Vocabulary' : t('Vocabulary')}</h1>
        <p>{copy.prompt}</p>
      </header>

      <section className="vl-directory" aria-labelledby="vl-directory-heading">
        <div className="vl-directory-heading">
          <div className="vl-directory-title">
            <h2 id="vl-directory-heading">{trimmed ? copy.results : copy.all}</h2>
          </div>
          <div className="vl-directory-tools">
            <div className="vl-search-box">
              <svg className="vl-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                className="vl-search-input"
                value={query}
                onFocus={ensureSearchLoaded}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setQuery('')
                    e.currentTarget.blur()
                  }
                }}
                placeholder={copy.hint}
                aria-label={copy.search}
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button
                  type="button"
                  className="vl-search-clear"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  aria-label={copy.clear}
                >
                  ×
                </button>
              ) : (
                <kbd className="vl-search-kbd" aria-hidden="true">/</kbd>
              )}
            </div>
          </div>
          <span className="vl-count" aria-live="polite">{countLabel}</span>
        </div>

        {!trimmed ? (
          <ol className="vl-lesson-list">
            {topics.map((topic) => <LessonLink key={topic.sourceLesson} topic={topic} japanese={japanese} lang={lang} from={from} />)}
          </ol>
        ) : (
          <div className="vl-search-results">
            {matchingTopics.length > 0 && (
              <div className="vl-search-group">
                <div className="vl-search-group-head">
                  <h3>{copy.matching}</h3>
                  <span>{matchingTopics.length}</span>
                </div>
                <ol className="vl-lesson-list">
                  {matchingTopics.map((topic) => <LessonLink key={topic.sourceLesson} topic={topic} japanese={japanese} lang={lang} from={from} />)}
                </ol>
              </div>
            )}

            {wordResults.items.length > 0 && (
              <div className="vl-search-group">
                <div className="vl-search-group-head">
                  <h3>{copy.phrases}</h3>
                  <span>{wordResults.total}</span>
                </div>
                <ul className="vl-word-hits">
                  {wordResults.items.map((hit) => {
                    const gloss=searchMod?.vocabularySearchGloss?.(hit,lang)
                    const audio=searchMod?.vocabularySearchAudio?.(hit)
                    const hitLocked = accountsEnabled && !canStudySocial && !isFreeVocabularyTopic(hit.lesson)
                    return (
                      <li key={hit.id} className="vl-word-hit">
                        <a className="vl-word-hit-link" href={topicHref(hit.lesson, from)}>
                          <span className="vl-word-hit-main">
                            <strong lang="en"><HighlightMatch text={hit.term} query={trimmed} /></strong>
                            {gloss && <span className="vl-word-hit-ja" lang={lang==='en'?'ja':lang}><HighlightMatch text={gloss} query={trimmed} /></span>}
                            {hit.note && <small className="vl-word-hit-note"><HighlightMatch text={hit.note} query={trimmed} /></small>}
                          </span>
                          <span className="vl-word-hit-lesson">
                            <small>{vocabularyLessonNumber(hit.lesson, lang)}</small>
                            <span>{vocabularyTopicTitle(hit.lesson,lang) || hit.lessonTopic}</span>
                          </span>
                          <span className="vl-lesson-arrow" aria-hidden="true">→</span>
                        </a>
                        {hitLocked ? (
                          <span className="vl-search-audio" aria-hidden="true"><CourseLock /></span>
                        ) : (
                          <RecordedVocabularyButton
                            text={audio?.key || hit.term}
                            topic={hit.lesson}
                            fallbackTopic={audio?.fallbackTopic}
                            japanese={japanese}
                            className="vl-search-audio"
                          />
                        )}
                      </li>
                    )
                  })}
                </ul>
                {wordResults.total > wordResults.items.length && (
                  <button
                    type="button"
                    className="vl-search-more"
                    onClick={() => setShowAllWords(true)}
                  >
                    {copy.more} ({wordResults.total})
                  </button>
                )}
              </div>
            )}

            {!loadingSearch && wordResults.items.length === 0 && matchingTopics.length === 0 && (
              <div className="vl-search-empty" role="status">
                <p>{copy.none}</p>
                <button type="button" className="vl-search-reset" onClick={() => setQuery('')}>
                  {copy.reset}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
      {!origin && (
        <nav className="vl-bottom-nav" aria-label={copy.navigation}>
          <a href="#/lesson/145/study">← {vocabularyLessonNumber(145, lang)}</a>
          <a href="#/progress">{t('Your progress')} →</a>
        </nav>
      )}
    </div>
  )
}

function VocabularyLessonHeader({ topic, lang, copy, japanese, localized, from }) {
  const header = useRef(null)
  const [localBack,setLocalBack]=useState(false)
  const indexHref = vocabularyIndexHref(from, from ? 'core' : undefined)
  useLayoutEffect(()=>{
    const app=header.current?.closest('.aw-app')
    const trail=app?.querySelector(`.aw-breadcrumbs a[href="${indexHref}"]`)
    const measure=()=>{
      const rect=trail?.getBoundingClientRect()
      setLocalBack(!rect || rect.width<1 || rect.height<1 || getComputedStyle(trail).visibility==='hidden')
    }
    measure()
    const observer=typeof ResizeObserver==='function' ? new ResizeObserver(measure) : null
    if (trail) observer?.observe(trail)
    window.addEventListener('resize',measure)
    return ()=>{
      observer?.disconnect()
      window.removeEventListener('resize',measure)
    }
  },[indexHref])
  const stamp=<VocabularyTopicStamp number={topic.sourceLesson} />
  const ui=UI_STRINGS[lang]||UI_STRINGS.en
  return <header ref={header} className="vl-heading vl-detail-heading vl-lesson-masthead">
    {localBack
      ? <a className="vl-lesson-stampbox has-return" href={indexHref} aria-label={copy.indexLink}>
          {stamp}<span className="vl-lesson-stamp-return" aria-hidden="true"><Glyph name="back" size={13} /></span>
        </a>
      : <span className="vl-lesson-stampbox">{stamp}</span>}
    <div className="vl-lesson-identity">
      <p className="vl-lesson-id">{vocabularyLessonNumber(topic.sourceLesson,lang)}</p>
      <div className="vl-detail-title-row">
        <h1 lang={localized?lang:'en'}>{localized||topic.topic}</h1>
        <RecordedVocabularyButton text={topic.topic} japanese={japanese} className="vl-topic-audio"
          labels={{play:ui.hearWordLabel,pause:ui.stopAudio,pending:ui.audioUnavailable,failed:ui.audioUnavailable}}/>
      </div>
      {lang!=='en' && localized && localized!==topic.topic && <p className="vl-subtitle" lang="en">{topic.topic}</p>}
    </div>
  </header>
}

function VocabularyLesson({ topic, japanese, topicMode, topicPhase, topicWord, learning, save, from }) {
  const {activeLanguage} = useLanguage()
  const ui=UI_STRINGS[activeLanguage] || UI_STRINGS.en
  const copy=vocabularyDirectoryCopy(activeLanguage)
  const localized=vocabularyTopicTitle(topic.sourceLesson,activeLanguage)
  const practice=topicMode==='practice'
  const previous = topics[topic.sourceLesson - 2]
  const next = topics[topic.sourceLesson]
  const withFrom = (href) => (from ? `${href}${href.includes('?') ? '&' : '?'}from=${from}` : href)

  return (
    <div className="aw-page vl-page vl-detail-page">
      <VocabularyLessonHeader topic={topic} lang={activeLanguage} copy={copy} japanese={japanese} localized={localized} from={from} />

      <div className="vl-mode-bar">
        <LessonModeSwitch className="vl-vocabulary-modes" mode={practice ? 'practice' : 'study'}
          studyHref={withFrom(vocabularyModeHref(topic.sourceLesson))}
          practiceHref={withFrom(vocabularyModeHref(topic.sourceLesson, 'practice', practice ? topicPhase : null, practice ? topicWord : null))}
          study={ui.study} practice={ui.practice}
          label={lessonModeLabel(activeLanguage)} />
      </div>
      <Suspense fallback={<p className="vlt-empty" role="status">{copy.loadingLesson}</p>}>
        {practice ? <VocabularyPractice key={topic.sourceLesson} topic={topic} phase={topicPhase} bookmarkWord={topicWord}
            japanese={japanese} savedIds={learning?.saved} onSave={save} />
          : topic.sourceLesson === 1
            ? <VocabularyCountriesLesson japanese={japanese} showMode={false} />
            : topic.sourceLesson === 2
              ? <VocabularyNumbersLesson japanese={japanese} showInlinePractice={false} />
              : <VocabularyTopicLesson key={topic.sourceLesson} topic={topic} japanese={japanese} />}
      </Suspense>

      <nav className="vl-lesson-navigation vl-lesson-pager" aria-label={copy.lessonNav}>
        {[[previous,'previous'],[next,'next']].map(([target,direction])=>target && (
          <a key={direction} className="vl-pager-link" data-direction={direction} href={withFrom(topicHref(target.sourceLesson))}
            rel={direction==='previous'?'prev':'next'}>
            <span className="vl-pager-icon" aria-hidden="true"><Glyph name="back" size={17} /></span>
            <span className="vl-pager-copy">
              <small>{copy[direction]}</small>
              <strong lang={activeLanguage}>{vocabularyTopicTitle(target.sourceLesson,activeLanguage) || target.topic}</strong>
            </span>
          </a>
        ))}
      </nav>
    </div>
  )
}

export default function Vocabulary({ route, learning, save }) {
  const { language } = useLanguage()
  const japanese = language === 'ja'
  const selected = topics.find((topic) => topic.sourceLesson === Number(route.topic))

  return (
    <VocabularyAudioScope topic={selected?.sourceLesson}>
      {selected ? <VocabularyLesson topic={selected} japanese={japanese} topicMode={route.topicMode} topicPhase={route.topicPhase}
          topicWord={route.topicWord} learning={learning} save={save} from={route.from} /> : <VocabularyIndex japanese={japanese} from={route.from} tab={route.tab} />}
    </VocabularyAudioScope>
  )
}
