import { useLanguage } from './Language'
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import topics from './vocabularyTopics.json'
// Chapter 98's directory should not load hundreds of vocabulary scenes,
// country flags or number illustrations before a topic is selected.
const VocabularyCountriesLesson = lazy(() => import('./VocabularyCountriesLesson'))
const VocabularyNumbersLesson = lazy(() => import('./VocabularyNumbersLesson'))
const VocabularyTopicLesson = lazy(() => import('./VocabularyTopicLesson'))
import { CurriculumIcon } from './CurriculumIcon'
import RecordedVocabularyButton, { VocabularyAudioScope } from './RecordedVocabularyButton'
import './vocabulary.css'

let searchEnginePromise = null
function loadVocabularySearch() {
  if (!searchEnginePromise) searchEnginePromise = import('./vocabularySearch')
  return searchEnginePromise
}


/** Match each of the 78 topic titles with an illustration-free, semantic vector icon.
 * The title remains the accessible label; icons are decorative.
 */
const vocabularyTopicIcons = [
  'globe', 'hash', 'clock', 'sunCloud', 'tag', 'thumbsUp', 'messages', 'quote', 'house', 'utensils',
  'broom', 'hammer', 'truck', 'body', 'shirt', 'watch', 'eye', 'brain', 'smile', 'family',
  'heart', 'baby', 'graduation', 'pencil', 'languages', 'message', 'scales', 'utensils', 'apple', 'carrot',
  'cake', 'coffee', 'chef', 'briefcase', 'calendarCheck', 'building', 'laptop', 'wallet', 'briefcase', 'presentation',
  'quote', 'interview', 'trophy', 'plane', 'car', 'mapPin', 'bed', 'camera', 'bike', 'waves',
  'cloudSun', 'mountain', 'leaf', 'paw', 'rabbit', 'bird', 'fish', 'palette', 'activity', 'ball',
  'soccer', 'dumbbell', 'book', 'music', 'film', 'tv', 'newspaper', 'thermometer', 'stethoscope', 'salad',
  'activity', 'storefront', 'bag', 'basket', 'building', 'phone', 'cpu', 'atom'
]

const vocabularyIndex = '#/lesson/146/study'
const topicHref = (number) => `${vocabularyIndex}/${String(number).padStart(2, '0')}`

function LessonLink({ topic, japanese }) {
  return (
    <li className="vl-lesson-item">
      <a className="vl-lesson-link" href={topicHref(topic.sourceLesson)}
        aria-label={japanese ? `レッスン${topic.sourceLesson}：${topic.ja}` : `Lesson ${topic.sourceLesson}: ${topic.topic}`}>
        <span className="vl-lesson-icon" aria-hidden="true"><CurriculumIcon name={vocabularyTopicIcons[topic.sourceLesson - 1] ?? 'book'} size={27} /></span>
        <span className="vl-lesson-titles">
          <strong lang={japanese ? 'ja' : 'en'}>{japanese ? topic.ja : topic.topic}</strong>
          <small lang={japanese ? 'en' : 'ja'}>{japanese ? topic.topic : topic.ja}</small>
        </span>
        <span className="vl-lesson-arrow" aria-hidden="true">→</span>
      </a>
      <RecordedVocabularyButton text={topic.topic} topic={topic.sourceLesson} japanese={japanese} className="vl-directory-audio" />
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

function quickFilterTopics(query) {
  const q = query.trim().toLowerCase()
  if (!q) return topics
  const numeric = /^\d+$/.test(q) ? Number(q) : null
  return topics.filter((topic) => {
    if (numeric !== null && topic.sourceLesson === numeric) return true
    const pad = String(topic.sourceLesson).padStart(2, '0')
    return (
      topic.topic.toLowerCase().includes(q) ||
      topic.ja.toLowerCase().includes(q) ||
      pad === q
    )
  })
}

function VocabularyIndex({ japanese }) {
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
    return searchMod ? searchMod.filterVocabularyTopics(trimmed, topics) : quickFilterTopics(trimmed)
  }, [trimmed, searchMod])

  const wordResults = useMemo(() => {
    if (!trimmed || !searchMod) return { items: [], total: 0 }
    return searchMod.searchVocabularyWords(trimmed, { limit: showAllWords ? 200 : 24 })
  }, [trimmed, searchMod, showAllWords])

  const countLabel = !trimmed
    ? `${topics.length} ${japanese ? 'レッスン' : 'lessons'}`
    : loadingSearch
      ? (japanese ? '検索中…' : 'Searching…')
      : japanese
        ? `${wordResults.total}語 · ${matchingTopics.length}レッスン`
        : `${wordResults.total} ${wordResults.total === 1 ? 'word' : 'words'} · ${matchingTopics.length} ${matchingTopics.length === 1 ? 'lesson' : 'lessons'}`

  return (
    <div className="aw-page vl-page">
      <a className="vl-back" href="#/courses?social">
        <span aria-hidden="true">←</span> {japanese ? '学習コースへ' : 'Back to Learn'}
      </a>
      <header className="vl-heading">
        <p className="vl-eyebrow">CHAPTER 146 · VOCABULARY</p>
        <h1>{japanese ? '語彙のレッスン' : 'Vocabulary lessons'}</h1>
        <p>{japanese
          ? '学びたいトピックを選びましょう。78のトピックから、学びたいレッスンを選びましょう。'
          : 'Choose a topic to explore. All 78 vocabulary lessons are ready to explore.'}</p>
      </header>

      <section className="vl-directory" aria-labelledby="vl-directory-heading">
        <div className="vl-directory-heading">
          <div className="vl-directory-title">
            <p className="vl-section-label">YOUR VOCABULARY LIBRARY</p>
            <h2 id="vl-directory-heading">
              {trimmed
                ? (japanese ? '検索結果' : 'Search results')
                : (japanese ? 'すべてのレッスン' : 'All lessons')}
            </h2>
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
                placeholder={japanese ? '単語・日本語・トピックを検索…' : 'Search words, phrases, or topics…'}
                aria-label={japanese ? '語彙ライブラリを検索' : 'Search vocabulary library'}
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
                  aria-label={japanese ? '検索をクリア' : 'Clear search'}
                >
                  ×
                </button>
              ) : (
                <kbd className="vl-search-kbd" aria-hidden="true">/</kbd>
              )}
            </div>
            <span className="vl-count" aria-live="polite">{countLabel}</span>
          </div>
        </div>

        {!trimmed ? (
          <ol className="vl-lesson-list">
            {topics.map((topic) => <LessonLink key={topic.sourceLesson} topic={topic} japanese={japanese} />)}
          </ol>
        ) : (
          <div className="vl-search-results">
            {wordResults.items.length > 0 && (
              <div className="vl-search-group">
                <div className="vl-search-group-head">
                  <h3>{japanese ? '一致した単語・フレーズ' : 'Words & phrases'}</h3>
                  <span>{wordResults.total}</span>
                </div>
                <ul className="vl-word-hits">
                  {wordResults.items.map((hit) => {
                    const num = String(hit.lesson).padStart(2, '0')
                    return (
                      <li key={hit.id} className="vl-word-hit">
                        <a className="vl-word-hit-link" href={topicHref(hit.lesson)}>
                          <span className="vl-word-hit-main">
                            <strong lang="en"><HighlightMatch text={hit.term} query={trimmed} /></strong>
                            {hit.ja && <span className="vl-word-hit-ja" lang="ja"><HighlightMatch text={hit.ja} query={trimmed} /></span>}
                            {hit.note && <small className="vl-word-hit-note"><HighlightMatch text={hit.note} query={trimmed} /></small>}
                          </span>
                          <span className="vl-word-hit-lesson">
                            <small>{japanese ? `レッスン ${num}` : `Lesson ${num}`}</small>
                            <span>{japanese ? hit.lessonJa : hit.lessonTopic}</span>
                          </span>
                          <span className="vl-lesson-arrow" aria-hidden="true">→</span>
                        </a>
                        <RecordedVocabularyButton
                          text={hit.term}
                          topic={hit.lesson}
                          japanese={japanese}
                          className="vl-search-audio"
                        />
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
                    {japanese
                      ? `すべての候補を表示（全${wordResults.total}語）`
                      : `Show more matches (${wordResults.total} total)`}
                  </button>
                )}
              </div>
            )}

            {matchingTopics.length > 0 && (
              <div className="vl-search-group">
                <div className="vl-search-group-head">
                  <h3>{japanese ? '一致したレッスン' : 'Matching lessons'}</h3>
                  <span>{matchingTopics.length}</span>
                </div>
                <ol className="vl-lesson-list">
                  {matchingTopics.map((topic) => <LessonLink key={topic.sourceLesson} topic={topic} japanese={japanese} />)}
                </ol>
              </div>
            )}

            {!loadingSearch && wordResults.items.length === 0 && matchingTopics.length === 0 && (
              <div className="vl-search-empty" role="status">
                <p>
                  {japanese
                    ? `「${trimmed}」に一致する単語やレッスンは見つかりませんでした。`
                    : `No words or lessons matched "${trimmed}".`}
                </p>
                <button type="button" className="vl-search-reset" onClick={() => setQuery('')}>
                  {japanese ? '検索をリセット' : 'Reset search'}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
      <nav className="vl-bottom-nav" aria-label={japanese ? '学習ナビゲーション' : 'Learning navigation'}>
        <a href="#/lesson/145/study">← {japanese ? '第145課' : 'Lesson 145'}</a>
        <a href="#/progress">{japanese ? '進捗を見る' : 'My Progress'} →</a>
      </nav>
    </div>
  )
}

function VocabularyLesson({ topic, japanese }) {
  const number = String(topic.sourceLesson).padStart(2, '0')
  const previous = topics[topic.sourceLesson - 2]
  const next = topics[topic.sourceLesson]

  return (
    <div className="aw-page vl-page vl-detail-page">
      <a className="vl-back" href={vocabularyIndex}>
        <span aria-hidden="true">←</span> {japanese ? '語彙のレッスン一覧へ' : 'All vocabulary lessons'}
      </a>
      <header className="vl-heading vl-detail-heading">
        <p className="vl-eyebrow">VOCABULARY · LESSON {number}</p>
        <div className="vl-detail-title-row">
          <h1 lang={japanese ? 'ja' : 'en'}>{japanese ? topic.ja : topic.topic}</h1>
          <RecordedVocabularyButton text={topic.topic} japanese={japanese} className="vl-topic-audio" />
        </div>
        <p className="vl-subtitle" lang={japanese ? 'en' : 'ja'}>{japanese ? topic.topic : topic.ja}</p>
      </header>

      <Suspense fallback={<p className="vlt-empty" role="status">{japanese ? 'レッスンを読み込んでいます…' : 'Loading vocabulary…'}</p>}>
        {topic.sourceLesson === 1
          ? <VocabularyCountriesLesson japanese={japanese} />
          : topic.sourceLesson === 2
            ? <VocabularyNumbersLesson japanese={japanese} />
            : <VocabularyTopicLesson key={topic.sourceLesson} topic={topic} japanese={japanese} />}
      </Suspense>


      <nav className="vl-lesson-navigation" aria-label={japanese ? '語彙レッスンの移動' : 'Vocabulary lesson navigation'}>
        {previous ? (
          <a className="vl-step-card vl-step-previous" href={topicHref(previous.sourceLesson)}>
            <span className="vl-step-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5m7 7-7-7 7-7" /></svg>
            </span>
            <span className="vl-step-copy">
              <small>{japanese ? '前のレッスン' : 'Previous lesson'} <span className="vl-step-separator">·</span> {String(previous.sourceLesson).padStart(2, '0')}</small>
              <strong lang={japanese ? 'ja' : 'en'}>{japanese ? previous.ja : previous.topic}</strong>
            </span>
          </a>
        ) : <span className="vl-step-spacer" aria-hidden="true" />}
        {next ? (
          <a className="vl-step-card vl-step-next" href={topicHref(next.sourceLesson)}>
            <span className="vl-step-copy">
              <small>{japanese ? '次のレッスン' : 'Next lesson'} <span className="vl-step-separator">·</span> {String(next.sourceLesson).padStart(2, '0')}</small>
              <strong lang={japanese ? 'ja' : 'en'}>{japanese ? next.ja : next.topic}</strong>
            </span>
            <span className="vl-step-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
            </span>
          </a>
        ) : <span className="vl-step-spacer" aria-hidden="true" />}
      </nav>
    </div>
  )
}

export default function Vocabulary({ route }) {
  const { language } = useLanguage()
  const japanese = language === 'ja'
  const selected = topics.find((topic) => topic.sourceLesson === Number(route.topic))

  return (
    <VocabularyAudioScope topic={selected?.sourceLesson}>
      {selected ? <VocabularyLesson topic={selected} japanese={japanese} /> : <VocabularyIndex japanese={japanese} />}
    </VocabularyAudioScope>
  )
}
