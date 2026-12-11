import { createContext, useContext, useEffect, useRef, useState } from 'react'
import '../chapter.css'
import '../readable-course.css'
import '../introductions.css'
import '../learning-flow.css'
import '../lesson-navigation.css'
import '../social-study-surfaces.css'
import '../social-fluency/social-fluency-v5.css'
import '../social-fluency/components/study/phrases-in-action-player.css'

import { useLanguage } from '../Language'
import CurriculumIcon from '../CurriculumIcon'
import { GlyphSvg } from '../social-fluency/components/Icons'
import { PhrasesInActionPlayer } from '../social-fluency/components/study/PhrasesInActionPlayer'
import { isSupportLang, UI_STRINGS } from '../social-fluency/lib/i18n'
import { speak, stopSpeech } from '../social-fluency/lib/speech'
import { otherHalfChapters, otherHalfGroups } from './data/chaptersMeta'
import { OTHER_HALF_SCENES } from './data/otherHalfScenesAndPractice'
import OtherHalfPracticeView from './OtherHalfPracticeView'
import './other-half.css'

export const OTHER_HALF_ROOT = '#/other-half'
export const chapterHref = (number) =>
  `${OTHER_HALF_ROOT}/${String(number).padStart(2, '0')}`
export const chapterStudyHref = (number) =>
  `${chapterHref(number)}/study`
export const chapterPracticeHref = (number) =>
  `${chapterHref(number)}/practice`

export const OhModeContext = createContext('study')

export function useOhLang() {
  const { language, activeLanguage } = useLanguage()
  const active = activeLanguage || language || 'en'
  const ja = language === 'ja' || active === 'ja'
  const supportLang = isSupportLang(active) ? active : ja ? 'ja' : 'en'
  const pick = (en, jaText) => (ja && jaText ? jaText : en)
  return { ja, pick, supportLang }
}

export function SpeakButton({ text, rate = 0.96, label }) {
  const [playing, setPlaying] = useState(false)

  useEffect(() => () => stopSpeech(), [])

  const onClick = () => {
    if (playing) {
      stopSpeech()
      setPlaying(false)
      return
    }
    setPlaying(true)
    speak(text, {
      rate,
      onEnd: () => setPlaying(false),
    })
  }

  return (
    <button
      type="button"
      className={`oh-speak${playing ? ' is-playing' : ''}`}
      aria-label={label || `Listen: ${text}`}
      onClick={onClick}
    >
      <svg
        viewBox="0 0 24 24"
        width="15"
        height="15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      </svg>
    </button>
  )
}

export function EnglishLine({ text, ja, rate = 0.96, className = '' }) {
  const { ja: showJa } = useOhLang()
  return (
    <div className={className}>
      <div className="oh-en-line">
        <span className="oh-en-quote" lang="en">“{text}”</span>
        <SpeakButton text={text} rate={rate} />
      </div>
      {showJa && ja && <span className="oh-ja-gloss" lang="ja">{ja}</span>}
    </div>
  )
}

export function Section({ id, kicker, title, jaTitle, wide = false, children }) {
  const { ja } = useOhLang()
  return (
    <section
      id={id}
      tabIndex={-1}
      className={`oh-section oh-study-card${wide ? ' is-wide' : ''}`}
    >
      {(kicker || title) && (
        <header className="oh-sec-head">
          {kicker && <span className="oh-sec-kicker">{kicker}</span>}
          {title && <h2>{title}</h2>}
          {ja && jaTitle && <span className="oh-sec-ja" lang="ja">{jaTitle}</span>}
        </header>
      )}
      {children}
    </section>
  )
}

export function BilingualProse({ en, ja }) {
  const { ja: showJa } = useOhLang()
  return (
    <>
      <p className="oh-prose">{en}</p>
      {showJa && ja && <p className="oh-prose-ja" lang="ja">{ja}</p>}
    </>
  )
}

export function ChapterShell({
  chapter,
  mode: modeProp,
  sections = [],
  advisory,
  recognitionOnly = false,
  children,
}) {
  const ctxMode = useContext(OhModeContext)
  const mode = modeProp || ctxMode || 'study'
  const isPractice = mode === 'practice'
  const isRecognitionTopic =
    recognitionOnly || chapter.number === 3 || chapter.number === 8

  const { ja, supportLang } = useOhLang()
  const ui = UI_STRINGS[supportLang]
  const contentsRef = useRef(null)

  const idx = otherHalfChapters.findIndex((c) => c.number === chapter.number)
  const prev = idx > 0 ? otherHalfChapters[idx - 1] : null
  const next = idx >= 0 && idx < otherHalfChapters.length - 1 ? otherHalfChapters[idx + 1] : null
  const group = otherHalfGroups.find((g) => g.id === chapter.group)
  const chapterScenes = OTHER_HALF_SCENES[chapter.number] || []

  useEffect(() => {
    stopSpeech()
    if (contentsRef.current) contentsRef.current.open = false
    return () => stopSpeech()
  }, [chapter.number, mode])

  const jumpSections = [
    ...(chapterScenes.length > 0
      ? [{ id: 'oh-scene-in-action', title: 'Scene in action', jaTitle: '会話シーンで見る' }]
      : []),
    ...sections,
  ]

  const scrollToSection = (sectionId) => {
    if (contentsRef.current) contentsRef.current.open = false
    const target = document.getElementById(sectionId)
    if (!target) return
    target.focus({ preventScroll: true })
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="ip-page sfv5-page oh-unified-page" lang={supportLang}>
      <header className="ip-lesson-heading oh-chapter-heading">
        <p className="ip-kicker">
          {ja
            ? `${group ? group.jaTitle : 'フィールドノート'} · トピック ${String(chapter.number).padStart(2, '0')}`
            : `Field Note ${String(chapter.number).padStart(2, '0')}${group ? ` · ${group.title}` : ''}`}
        </p>
        <div className="ip-heading-title">
          <CurriculumIcon name={group?.icon || 'messages'} size={28} />
          <div className="ip-heading-title-stack">
            <h1 lang="en">{chapter.title}</h1>
            {ja && chapter.jaTitle && (
              <p className="ip-lesson-localized-title" lang="ja">
                {chapter.jaTitle}
              </p>
            )}
          </div>
        </div>
        <p className="ip-lesson-goal">{ja ? chapter.jaSubtitle : chapter.subtitle}</p>
      </header>

      <div className="ip-mode-bar">
        <nav className="ip-mode-switch" aria-label="Lesson mode">
          <a
            href={chapterStudyHref(chapter.number)}
            aria-current={!isPractice ? 'page' : undefined}
          >
            <GlyphSvg name="book" size={18} />
            <span>{ui.study}</span>
          </a>
          <a
            href={chapterPracticeHref(chapter.number)}
            aria-current={isPractice ? 'page' : undefined}
          >
            <GlyphSvg name="headphones" size={18} />
            <span>{ui.practice}</span>
          </a>
        </nav>

        {!isPractice && jumpSections.length > 0 && (
          <details
            ref={contentsRef}
            className="ip-contents"
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false
                event.currentTarget.querySelector('summary')?.focus()
              }
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                event.currentTarget.open = false
              }
            }}
          >
            <summary>
              <span>{ja ? 'この章の目次' : 'In this chapter'}</span>
              <GlyphSvg name="chevron" size={16} />
            </summary>
            <nav aria-label={ja ? 'この章の目次' : 'In this chapter'}>
              {jumpSections.map((sec, i) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => scrollToSection(sec.id)}
                >
                  {String(i + 1).padStart(2, '0')}
                  <span>{ja && sec.jaTitle ? sec.jaTitle : sec.title}</span>
                </button>
              ))}
            </nav>
          </details>
        )}
      </div>

      {isPractice ? (
        <OtherHalfPracticeView chapter={chapter} />
      ) : (
        <div className="oh-study-stack">
          {advisory && (
            <aside className="oh-advisory-card">
              <div className="oh-advisory-badge" aria-hidden="true">i</div>
              <div>
                <strong>{ja ? advisory.jaTitle : advisory.title}</strong>
                <p>{ja ? advisory.jaBody : advisory.body}</p>
              </div>
            </aside>
          )}

          {chapterScenes.length > 0 && (
            <div id="oh-scene-in-action" className="oh-scenes-wrap" tabIndex={-1}>
              {chapterScenes.map((block, index) => (
                <PhrasesInActionPlayer
                  key={block.id}
                  block={block}
                  lang={supportLang}
                  exampleIndex={index}
                  totalExamples={chapterScenes.length}
                />
              ))}
            </div>
          )}

          <div className="oh-body">{children}</div>

          <section className="oh-takeaway-card">
            <span className="oh-sec-kicker">
              {ja ? '覚えておきたい視点' : 'Key takeaway'}
            </span>
            <p>{ja ? chapter.jaTakeaway : chapter.takeaway}</p>
          </section>
        </div>
      )}

      <footer className="ln-footer">
        {!isPractice && (
          <div className="ip-study-end">
            <div>
              <h2>
                {isRecognitionTopic
                  ? ja
                    ? '実際の場面で聞き分けを確かめる'
                    : 'Check your ear in real situations'
                  : ui.tryOutLoudHeading}
              </h2>
              <p>
                {isRecognitionTopic
                  ? ja
                    ? '文脈・声のトーン・誰に向けられた言葉かから意味とリスクを見抜く確認に進みます。強い表現を口に出す必要はありません。'
                    : 'Read real scenarios and check how context, tone, and direction shape meaning. Speaking explicit words is never required.'
                  : ui.tryOutLoudSub}
              </p>
            </div>
            <a className="ip-primary" href={chapterPracticeHref(chapter.number)}>
              {isRecognitionTopic
                ? ja
                  ? '場面チェックへ進む'
                  : 'Check real situations'
                : ui.goToPractice}{' '}
              →
            </a>
          </div>
        )}

        <nav className="ln-navigation" aria-label="Topic navigation">
          {prev ? (
            <a href={chapterHref(prev.number)} rel="prev">
              <GlyphSvg name="chevron-left" size={18} />
              <span>
                <span>{ja ? '前のトピック' : 'Previous topic'}</span>
                <strong lang="en">
                  {String(prev.number).padStart(2, '0')} · {prev.title}
                </strong>
                {ja && prev.jaTitle && (
                  <small className="ln-nav-localized" lang="ja">{prev.jaTitle}</small>
                )}
              </span>
            </a>
          ) : (
            <a href={`${OTHER_HALF_ROOT}/introduction`} rel="prev">
              <GlyphSvg name="chevron-left" size={18} />
              <span>
                <span>{ja ? 'ガイドの考え方' : 'Orientation'}</span>
                <strong>{ja ? 'なぜ見抜く力が先なのか' : 'About this guide'}</strong>
              </span>
            </a>
          )}

          {next ? (
            <a href={chapterHref(next.number)} rel="next">
              <span>
                <span>{ja ? '次のトピック' : 'Next topic'}</span>
                <strong lang="en">
                  {String(next.number).padStart(2, '0')} · {next.title}
                </strong>
                {ja && next.jaTitle && (
                  <small className="ln-nav-localized" lang="ja">{next.jaTitle}</small>
                )}
              </span>
              <GlyphSvg name="chevron-right" size={18} />
            </a>
          ) : (
            <a href={OTHER_HALF_ROOT} rel="next">
              <span>
                <span>{ja ? 'インタラクティブ体験へ' : 'Interactive guide'}</span>
                <strong>{ja ? '英語のもう半分トップへ戻る' : 'The Other Half of English'}</strong>
              </span>
              <GlyphSvg name="chevron-right" size={18} />
            </a>
          )}
        </nav>
      </footer>
    </div>
  )
}
