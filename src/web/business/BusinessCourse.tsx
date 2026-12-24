// Artico Business English UI
// Clean, de-congested layout matching Social Fluency (hub) + Essential Grammar (hero arrows & art)
// + authentic spoken conversation, Team Chat, and Mail UI templates.

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { PersonAvatar } from '../social-fluency/components/PersonAvatar'
import {
  BUSINESS_LESSONS,
  BUSINESS_PARTS,
  getBusinessPart,
  getLessonsForPart,
} from './curriculum'
import { getBusinessLesson } from './parts'
import {
  AMBIGUITY_TRAPS,
  CORPORATE_LEXICON,
  CORPORATE_LINGO,
  LEXICON_DEPARTMENTS,
  LINGO_CATEGORIES,
} from './hubData'
import { BusinessPartArtwork } from './PartArtwork'
import {
  EmailAppTemplate,
  HeroArrowSentence,
  InlineRuns,
  SpokenFormulaRow,
  SpokenSceneTemplate,
  StudioAudioBtn,
  TeamChatTemplate,
} from './AppTemplates'
import { LESSON_LEXICON_MAP } from './lessonLexiconMap'
import { SpeakingPracticeStudio } from './SpeakingPracticeStudio'
import { useBusinessAudio, type UseBusinessAudioResult } from './businessAudio'
import { useBusinessLocale, type UseBusinessLocaleResult } from './i18n/useBusinessLocale'
import {
  loadBusinessState,
  readBusinessSessionPart,
  readBusinessSessionSearch,
  saveBusinessState,
  writeBusinessSessionPart,
  writeBusinessSessionSearch,
  type BusinessCourseState,
} from './businessState'
import type {
  BusinessLessonData,
  BusinessLessonMeta,
  BusinessPartMeta,
  BusinessRoute,
  LexiconDepartment,
  LingoCategory,
} from './types'
import './business.css'

function bizHref(lessonId?: string, mode: 'study' | 'practice' = 'study'): string {
  if (!lessonId) return '#/application/business'
  return `#/application/business/${lessonId.padStart(2, '0')}/${mode}`
}

function formatRange(part: BusinessPartMeta): string {
  return `${String(part.rangeStart).padStart(2, '0')}-${String(part.rangeEnd).padStart(2, '0')}`
}

function resolvePublicAsset(rel: string): string {
  const base = (typeof import.meta !== 'undefined' && (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) || './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${rel.replace(/^\/+/, '')}`
}

function scrollStageToTop(): void {
  if (typeof document !== 'undefined') {
    const scroller = document.getElementById('aw-content')
    if (scroller) {
      scroller.scrollTop = 0
      try {
        scroller.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      } catch {
        scroller.scrollTop = 0
      }
    }
  }
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    try {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    } catch {
      window.scrollTo(0, 0)
    }
  }
}

/* --- Social Fluency Style Part Picker Dropdown (Part 1 .. Part 6) --- */
function BusinessPartPicker({
  partId,
  onSelect,
  loc,
}: {
  partId: number
  onSelect: (nextId: number) => void
  loc: UseBusinessLocaleResult
}) {
  const current = getBusinessPart(partId)
  const currentIndex = BUSINESS_PARTS.indexOf(current)
  const partTitle = (part: BusinessPartMeta) => loc.pack?.parts?.[String(part.id)]?.title || part.title
  const [active, setActive] = useState(-1)
  const opened = active >= 0
  const pickerRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    if (!opened) return undefined
    const closeOutside = (e: PointerEvent) => {
      if (!pickerRef.current?.contains(e.target as Node)) setActive(-1)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [opened])

  useLayoutEffect(() => {
    if (!opened) return
    const opt = listRef.current?.children[active] as HTMLElement | undefined
    opt?.focus({ preventScroll: true })
  }, [active, opened])

  const close = () => {
    setActive(-1)
    triggerRef.current?.focus({ preventScroll: true })
  }

  const choose = (nextId: number) => {
    close()
    onSelect(nextId)
  }

  const handleKeys = (e: React.KeyboardEvent) => {
    const last = BUSINESS_PARTS.length - 1
    if (e.key === 'Escape' && opened) close()
    else if (e.key === 'Home') setActive(0)
    else if (e.key === 'End') setActive(last)
    else if (e.key === 'ArrowDown') setActive(opened ? Math.min(active + 1, last) : currentIndex)
    else if (e.key === 'ArrowUp') setActive(opened ? Math.max(active - 1, 0) : currentIndex)
    else return
    e.preventDefault()
  }

  return (
    <div
      className="bz-picker"
      ref={pickerRef}
      onKeyDown={handleKeys}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(-1)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="bz-unit-trigger"
        aria-haspopup="listbox"
        aria-expanded={opened}
        onClick={() => (opened ? close() : setActive(currentIndex))}
      >
        <BusinessPartArtwork partId={current.id} />
        <span className="bz-part-caption">
          <span className="bz-part-badge">{loc.ui.partBadge(current.id)}</span>
          <strong>{partTitle(current)}</strong>
        </span>
        <svg className="bz-unit-chevron" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.5 7.5 10 12l4.5-4.5" />
        </svg>
      </button>

      {opened && (
        <div ref={listRef} className="bz-unit-list" role="listbox" aria-label="Business English parts">
          {BUSINESS_PARTS.map((part, idx) => {
            const selected = part.id === current.id
            return (
              <button
                key={part.id}
                role="option"
                type="button"
                tabIndex={idx === active ? 0 : -1}
                aria-selected={selected}
                onClick={() => choose(part.id)}
              >
                <BusinessPartArtwork partId={part.id} />
                <span className="bz-option-caption">
                  <small>{loc.ui.partBadge(part.id)}</small>
                  <strong>{partTitle(part)}</strong>
                </span>
                <span className="bz-unit-range">{formatRange(part)}</span>
                <span className="bz-option-check" aria-hidden="true">
                  {selected && (
                    <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 9.5 7.4 12.8 14 5.8" />
                    </svg>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* --- Main Course Hub (Clean Social Fluency Card Map) --- */
function BusinessHub({
  state,
  loc,
}: {
  state: BusinessCourseState
  loc: UseBusinessLocaleResult
}) {
  const [selectedPart, setSelectedPart] = useState<number>(readBusinessSessionPart)
  const [query, setQuery] = useState<string>(readBusinessSessionSearch)
  const completedSet = useMemo(() => new Set(state.completedLessons), [state.completedLessons])

  useEffect(() => {
    writeBusinessSessionPart(selectedPart)
  }, [selectedPart])

  useEffect(() => {
    writeBusinessSessionSearch(query)
  }, [query])

  const trimmed = query.trim().toLowerCase()
  const numQuery = /^\d+$/.test(trimmed) ? Number(trimmed) : null
  const tokens = useMemo(() => trimmed.split(/\s+/).filter(Boolean), [trimmed])

  const currentPart = getBusinessPart(selectedPart)
  const partLessons = useMemo(() => getLessonsForPart(currentPart.id), [currentPart.id])

  const searchGroups = useMemo(() => {
    if (!trimmed) return []
    return BUSINESS_PARTS.map((part) => {
      const locPart = loc.pack?.parts?.[String(part.id)]
      const partHay = `${part.badge} ${part.title} ${locPart?.title ?? ''}`.toLowerCase()
      const partHit = tokens.length > 0 && tokens.every((t) => partHay.includes(t))
      const items = BUSINESS_LESSONS.filter((l) => {
        if (l.partId !== part.id) return false
        if (numQuery !== null) return l.number === numQuery
        if (partHit) return true
        const locLesson = loc.pack?.lessons?.[l.id]
        const hay = `${l.id} ${l.title} ${l.snippet} ${l.searchKeywords} ${locLesson?.title ?? ''} ${locLesson?.snippet ?? ''}`.toLowerCase()
        return tokens.every((t) => hay.includes(t))
      })
      return { part, items }
    }).filter((g) => g.items.length > 0)
  }, [trimmed, numQuery, tokens, loc.pack])

  const renderLessonRows = (items: BusinessLessonMeta[]) => (
    <div className="bz-chapters-card" role="list">
      {items.map((lesson) => {
        const done = completedSet.has(lesson.id)
        const locLesson = loc.pack?.lessons?.[lesson.id]
        return (
          <a
            key={lesson.id}
            role="listitem"
            href={bizHref(lesson.id, 'study')}
            className={`bz-chapter-row is-playable${done ? ' is-completed' : ''}`}
          >
            <span className="bz-row-num">
              {done ? (
                <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-label={loc.ui.completed}>
                  <path d="M4 9.5 7.4 12.8 14 5.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                lesson.id
              )}
            </span>
            <span className="bz-row-title">
              <span className="bz-row-main">{locLesson?.title || lesson.title}</span>
            </span>
            <span className="bz-row-arrow" aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )

  return (
    <div className="aw-page bz-page">
      <div className="bz-hub-map">
        <a className="bz-origin-back" href="#/courses?application">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{loc.ui.application}</span>
        </a>

        <div className="bz-map-header">
          <header className="bz-map-heading">
            <div className="bz-title-row">
              <h1>{loc.ui.businessEnglish}</h1>
              {state.completedLessons.length > 0 && (
                <span className="bz-progress-pill">
                  {state.completedLessons.length} / {BUSINESS_LESSONS.length}
                </span>
              )}
            </div>
          </header>

          <div className="bz-map-tools">
            <label className="bz-search">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="9" r="5.5" />
                <path d="M13.5 13.5 17 17" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={loc.ui.findLesson}
                aria-label={loc.ui.findLesson}
              />
            </label>
            <a className="bz-hub-pill" href="#/application/business/lexicon">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4.5 4.5h9a2 2 0 0 1 2 2v9h-9a2 2 0 0 0-2 2v-13Z" />
                <path d="M4.5 15.5a2 2 0 0 1 2-2h9" />
              </svg>
              <span>{loc.ui.lexicon}</span>
            </a>
            <a className="bz-hub-pill" href="#/application/business/lingo">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 5.5h12a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 2.5v-2.5H4A1.5 1.5 0 0 1 2.5 13V7A1.5 1.5 0 0 1 4 5.5Z" />
              </svg>
              <span>{loc.ui.lingoDecoder}</span>
            </a>
          </div>
        </div>

        {trimmed ? (
          <div className="bz-search-results">
            {searchGroups.length === 0 ? (
              <div className="bz-dk-main">
                <p className="bz-dk-explain">{loc.ui.noMatches(query.trim())}</p>
                <div>
                  <button type="button" className="bz-secondary-btn" onClick={() => setQuery('')}>
                    {loc.ui.showAllLessons}
                  </button>
                </div>
              </div>
            ) : (
              searchGroups.map(({ part, items }) => (
                <section key={part.id} className="bz-result-group" aria-label={loc.pack?.parts?.[String(part.id)]?.title || part.title}>
                  <h2>
                    <span>{loc.ui.partBadge(part.id)}</span>
                    {loc.pack?.parts?.[String(part.id)]?.title || part.title}
                  </h2>
                  {renderLessonRows(items)}
                </section>
              ))
            )}
          </div>
        ) : (
          <section aria-label={loc.pack?.parts?.[String(currentPart.id)]?.title || currentPart.title}>
            <div className="bz-unit-bar">
              <BusinessPartPicker partId={currentPart.id} onSelect={setSelectedPart} loc={loc} />
              <span className="bz-unit-range">{formatRange(currentPart)}</span>
            </div>
            {renderLessonRows(partLessons)}
          </section>
        )}
      </div>
    </div>
  )
}

/* --- Native App Showcase Card (Spoken Room / Call / Team Chat / Mail) --- */
function WorkspaceDemoCard({
  lesson,
  audio,
  loc,
}: {
  lesson: BusinessLessonData
  audio: UseBusinessAudioResult
  loc: UseBusinessLocaleResult
}) {
  const demo = lesson.workspaceDemo
  const locLesson = loc.pack?.lessons?.[lesson.id]
  const demoHeading = locLesson?.demoHeading || demo.heading
  const [slackMode, setSlackMode] = useState<'weak' | 'strong'>('strong')
  const [emailMode, setEmailMode] = useState<'weak' | 'strong'>('strong')
  const [channelIdx, setChannelIdx] = useState(0)
  const [xrayOn, setXrayOn] = useState(true)
  const [callMode, setCallMode] = useState<'weak' | 'strong'>('strong')

  let controls: React.ReactNode = null
  let content: React.ReactNode = null

  if (demo.kind === 'slack-compare') {
    controls = (
      <div className="bz-seg-tabs" role="tablist" aria-label="Message version">
        <button
          type="button"
          role="tab"
          aria-selected={slackMode === 'weak'}
          className={slackMode === 'weak' ? 'is-active' : ''}
          onClick={() => setSlackMode('weak')}
        >
          {loc.ui.before}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={slackMode === 'strong'}
          className={slackMode === 'strong' ? 'is-active' : ''}
          onClick={() => setSlackMode('strong')}
        >
          {loc.ui.after}
        </button>
      </div>
    )
    content = (
      <TeamChatTemplate
        channel={(slackMode === 'weak' ? demo.weakChannel : demo.strongChannel) || '#ops'}
        messages={(slackMode === 'weak' ? demo.weakMessages : demo.strongMessages) || []}
        audio={audio}
        footerNote={slackMode === 'weak' ? demo.weakNote : demo.strongNote}
        ui={loc.ui}
      />
    )
  } else if (demo.kind === 'email-compare' && demo.weakEmail && demo.strongEmail) {
    controls = (
      <div className="bz-seg-tabs" role="tablist" aria-label="Email version">
        <button
          type="button"
          role="tab"
          aria-selected={emailMode === 'weak'}
          className={emailMode === 'weak' ? 'is-active' : ''}
          onClick={() => setEmailMode('weak')}
        >
          {loc.ui.before}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={emailMode === 'strong'}
          className={emailMode === 'strong' ? 'is-active' : ''}
          onClick={() => setEmailMode('strong')}
        >
          {loc.ui.after}
        </button>
      </div>
    )
    content = (
      <EmailAppTemplate
        email={emailMode === 'weak' ? demo.weakEmail : demo.strongEmail}
        audio={audio}
        footerNote={emailMode === 'weak' ? demo.weakNote : demo.strongNote}
        ui={loc.ui}
      />
    )
  } else if (demo.kind === 'channel-morph' && demo.variants?.length) {
    const active = demo.variants[channelIdx] ?? demo.variants[0]
    controls = (
      <div className="bz-seg-tabs" role="tablist" aria-label="Workplace channel">
        {demo.variants.map((v, i) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={i === channelIdx}
            className={i === channelIdx ? 'is-active' : ''}
            onClick={() => setChannelIdx(i)}
          >
            {v.label}
          </button>
        ))}
      </div>
    )
    content =
      active.appKind === 'email' && active.email ? (
        <EmailAppTemplate email={active.email} audio={audio} footerNote={active.takeaway} ui={loc.ui} />
      ) : (
        <TeamChatTemplate
          channel={active.channel || '#team'}
          messages={active.slackMessages || []}
          audio={audio}
          footerNote={active.takeaway}
          ui={loc.ui}
        />
      )
  } else if (demo.kind === 'call-xray') {
    controls = (
      <div className="bz-seg-tabs" role="group" aria-label="Subtext captions">
        <button
          type="button"
          className={!xrayOn ? 'is-active' : ''}
          onClick={() => setXrayOn(false)}
        >
          {loc.ui.literalWords}
        </button>
        <button
          type="button"
          className={xrayOn ? 'is-active' : ''}
          onClick={() => setXrayOn(true)}
        >
          {loc.ui.realMeaning}
        </button>
      </div>
    )
    content = (
      <SpokenSceneTemplate
        title={demo.callTitle || 'Live Conversation'}
        setting={demo.setting ?? 'call'}
        participants={demo.participants || []}
        turns={demo.turns || []}
        groupCueId={demo.groupCueId}
        showSubtext={xrayOn}
        audio={audio}
        ui={loc.ui}
      />
    )
  } else if (demo.kind === 'call-contrast') {
    controls = (
      <div className="bz-seg-tabs" role="tablist" aria-label="Conversation approach">
        <button
          type="button"
          role="tab"
          aria-selected={callMode === 'weak'}
          className={callMode === 'weak' ? 'is-active' : ''}
          onClick={() => setCallMode('weak')}
        >
          {demo.weakLabel || loc.ui.before}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={callMode === 'strong'}
          className={callMode === 'strong' ? 'is-active' : ''}
          onClick={() => setCallMode('strong')}
        >
          {demo.strongLabel || loc.ui.after}
        </button>
      </div>
    )
    content = (
      <SpokenSceneTemplate
        title={demo.callTitle || 'Live Conversation'}
        setting={demo.setting ?? 'call'}
        participants={demo.participants || []}
        turns={(callMode === 'weak' ? demo.weakTurns : demo.strongTurns) || []}
        groupCueId={callMode === 'strong' ? demo.groupCueId : undefined}
        audio={audio}
        footerNote={callMode === 'weak' ? demo.weakTakeaway : demo.strongTakeaway}
        ui={loc.ui}
      />
    )
  }

  return (
    <section className="bz-dk-unit" aria-label={demoHeading}>
      <article className="bz-dk-main">
        <div className="bz-dk-head is-split">
          <div className="bz-dk-head-left">
            <span className="bz-step-num" aria-hidden="true">1</span>
            <h2>{demoHeading}</h2>
          </div>
          {controls}
        </div>

        <div className="bz-scene-lead">
          <p className="bz-dk-explain">{locLesson?.ideaExplain || lesson.ideaExplain}</p>
          <figure className={`bz-dk-art bz-scene-art is-tone-${lesson.illustration.tone}`}>
            <img
              src={resolvePublicAsset(lesson.illustration.src)}
              alt={lesson.illustration.alt}
              loading="eager"
            />
          </figure>
        </div>

        {content}

        <aside className="bz-sf-memo" aria-label={loc.ui.noteLabel}>
          <strong>{loc.ui.noteLabel}</strong>{' '}
          {locLesson?.note ? locLesson.note : <InlineRuns runs={lesson.note} />}
        </aside>
      </article>
    </section>
  )
}

/* --- Lesson Lexicon Card (Clean, Scannable Terms Right Inside the Lesson) --- */
function LessonLexiconCard({
  lessonId,
  audio,
  loc,
}: {
  lessonId: string
  audio: UseBusinessAudioResult
  loc: UseBusinessLocaleResult
}) {
  const picks = LESSON_LEXICON_MAP[lessonId]
  if (!picks) return null

  const lexItems = picks.lexiconIds
    .map((id) => CORPORATE_LEXICON.find((x) => x.id === id))
    .filter((x): x is (typeof CORPORATE_LEXICON)[number] => Boolean(x))
  const lingoItems = (picks.lingoIds ?? [])
    .map((id) => CORPORATE_LINGO.find((l) => l.id === id))
    .filter((l): l is (typeof CORPORATE_LINGO)[number] => Boolean(l))

  if (!lexItems.length && !lingoItems.length) return null

  return (
    <section className="bz-dk-main" aria-label={loc.ui.lexiconStepTitle}>
      <div className="bz-dk-head is-split">
        <div className="bz-dk-head-left">
          <span className="bz-step-num" aria-hidden="true">3</span>
          <h2>{loc.ui.lexiconStepTitle}</h2>
        </div>
        <a href="#/application/business/lexicon" className="bz-text-link">
          {loc.ui.allLexiconLink}
        </a>
      </div>

      <div className="bz-lesson-lex-grid">
        {lexItems.map((item) => {
          const ll = loc.pack?.lexicon?.[item.id]
          return (
            <article key={item.id} className="bz-lesson-lex-item">
              <div className="bz-lex-head">
                <h3 className="bz-lex-term" lang="en">{item.term}</h3>
                <StudioAudioBtn cueId={item.cueId} label={`Listen to ${item.term}`} size="sm" audio={audio} />
              </div>
              <p className="bz-lex-meaning">{ll?.meaning || item.meaning}</p>
              <p className="bz-lex-tip">{ll?.boundary || item.boundary}</p>
            </article>
          )
        })}

        {lingoItems.map((item) => {
          const lingoLoc = loc.pack?.lingo?.[item.id]
          return (
            <article key={item.id} className="bz-lesson-lex-item">
              <div className="bz-lex-head">
                <h3 className="bz-lex-term" lang="en">{item.phrase}</h3>
                <StudioAudioBtn cueId={item.cueId} label={`Listen to ${item.phrase}`} size="sm" audio={audio} />
              </div>
              <p className="bz-lex-meaning">{lingoLoc || item.subtext}</p>
              <p className="bz-lex-tip">
                <span>{loc.ui.sayLabel}</span>{' '}
                <span lang="en">{item.plainAlternative}</span>
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/* --- Playable Lesson View: 1. Conversation (Social Fluency Style) -> 2. Pattern -> 3. Lesson Lexicon --- */
function PlayableLessonView({
  lesson,
  mode,
  state,
  updateState,
  loc,
}: {
  lesson: BusinessLessonData
  mode: 'study' | 'practice'
  state: BusinessCourseState
  updateState: (fn: (prev: BusinessCourseState) => BusinessCourseState) => void
  loc: UseBusinessLocaleResult
}) {
  const audio = useBusinessAudio()
  const [focusOpen, setFocusOpen] = useState(false)
  const [focusIdx, setFocusIdx] = useState(0)
  const [showRecap, setShowRecap] = useState(false)
  const locLesson = loc.pack?.lessons?.[lesson.id]
  const isCompleted = state.completedLessons.includes(lesson.id)
  const lessonIndex = BUSINESS_LESSONS.findIndex((l) => l.id === lesson.id)
  const prevLesson = lessonIndex > 0 ? BUSINESS_LESSONS[lessonIndex - 1] : null
  const nextLesson =
    lessonIndex >= 0 && lessonIndex < BUSINESS_LESSONS.length - 1
      ? BUSINESS_LESSONS[lessonIndex + 1]
      : null

  useEffect(() => {
    audio.stop()
    setFocusIdx(0)
    setShowRecap(false)
    writeBusinessSessionPart(lesson.partId)
    scrollStageToTop()
  }, [lesson.id, lesson.partId, mode])

  const handleToggleDone = () => {
    const wasDone = isCompleted
    updateState((prev) => ({
      ...prev,
      completedLessons: wasDone
        ? prev.completedLessons.filter((id) => id !== lesson.id)
        : [...prev.completedLessons, lesson.id],
    }))
    if (!wasDone) setShowRecap(true)
  }

  // Step 1: Real Workplace Conversation FIRST (Social Fluency back-and-forth bubbles + art + memo)
  const cardConversation = <WorkspaceDemoCard key={`conv-${lesson.id}`} lesson={lesson} audio={audio} loc={loc} />

  // Step 2: Draw Out the Pattern (Curved-arrow breakdown + direct slot builder + useful lines & swaps)
  const cardPattern = (
    <section
      key={`pat-${lesson.id}`}
      className="bz-dk-unit"
      aria-label={loc.ui.patternsTitle}
    >
      <article className="bz-dk-main">
        <div className="bz-dk-head">
          <span className="bz-step-num" aria-hidden="true">2</span>
          <h2>{locLesson?.ideaHeading || lesson.ideaHeading}</h2>
        </div>

        <div className="bz-heroes-stack">
          {lesson.heroes.map((hero, idx) => (
            <HeroArrowSentence key={idx} line={hero} audio={audio} />
          ))}
        </div>

        {lesson.formulas?.length ? (
          <div className="bz-pattern-drawer">
            <div className="bz-pattern-drawer-head">
              <h3>{loc.ui.patternsTitle}</h3>
              <p>{loc.ui.patternsSub}</p>
            </div>
            <div className="bz-formula-list">
              {lesson.formulas.map((f, idx) => (
                <SpokenFormulaRow
                  key={f.id}
                  formula={f}
                  audio={audio}
                  defaultOpen={idx === 0}
                  ui={loc.ui}
                  locale={locLesson?.formulas?.[f.id]}
                />
              ))}
            </div>
          </div>
        ) : null}
      </article>

      <div className="bz-dk-connector" aria-hidden="true" />
      <div className="bz-dk-more">
        <div className="bz-more-block">
          <span className="bz-more-label">{loc.ui.usefulLines}</span>
          <ul className="bz-more-grid">
            {lesson.phrases.map((item) => (
              <li
                key={item.id}
                className={`bz-more-item${audio.activeCueId === item.cueId ? ' is-speaking' : ''}`}
              >
                <StudioAudioBtn cueId={item.cueId} label="Listen to phrase" size="sm" audio={audio} />
                <div className="bz-more-copy">
                  <span className="bz-more-en" lang="en">
                    <InlineRuns runs={item.runs} />
                  </span>
                  <span className="bz-more-intent">{item.intent}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="bz-more-block bz-more-contrast">
          <span className="bz-more-label">{loc.ui.sayInstead}</span>
          <div className="bz-swap-list">
            {lesson.contrasts.map((c, idx) => (
              <div key={idx} className="bz-swap-row">
                <span className="bz-swap-bad" lang="en">{c.insteadOf}</span>
                <span className="bz-swap-arrow" aria-hidden="true">-&gt;</span>
                <span className="bz-swap-good" lang="en">{c.say}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )

  // Step 3: Key Workplace Lexicon & Lingo right inside the lesson
  const cardLexicon = (
    <LessonLexiconCard
      key={`lex-${lesson.id}`}
      lessonId={lesson.id}
      audio={audio}
      loc={loc}
    />
  )

  const practiceStudio = (
    <SpeakingPracticeStudio
      key={`p-${lesson.id}`}
      lesson={lesson}
      audio={audio}
      state={state}
      updateState={updateState}
      ui={loc.ui}
      lessonLocale={locLesson}
    />
  )

  const slides =
    mode === 'study'
      ? [cardConversation, cardPattern, cardLexicon]
      : [practiceStudio]
  const clampedIdx = Math.min(focusIdx, Math.max(0, slides.length - 1))

  return (
    <div className="aw-page bz-page">
      <div className="bz-shell">
        <div className="bz-sticky-bar">
          <a href="#/application/business" className="bz-back-btn">
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12.5 5 7.5 10l5 5" />
            </svg>
            <span>{loc.ui.businessEnglish}</span>
          </a>

          <nav className="bz-mode-switch" aria-label="Lesson mode">
            <a
              href={bizHref(lesson.id, 'study')}
              className={mode === 'study' ? 'is-active' : ''}
              aria-current={mode === 'study' ? 'page' : undefined}
            >
              {loc.ui.study}
            </a>
            <a
              href={bizHref(lesson.id, 'practice')}
              className={mode === 'practice' ? 'is-active' : ''}
              aria-current={mode === 'practice' ? 'page' : undefined}
            >
              {loc.ui.practice}
            </a>
          </nav>

          <div className="bz-sticky-actions">
            {audio.hasAnyAudio && (
              <button
                type="button"
                className={`bz-tool-btn${audio.slow ? ' is-active' : ''}`}
                aria-pressed={audio.slow}
                onClick={audio.toggleSlow}
              >
                {audio.rate === 1 ? '1.0x' : `${audio.rate}x`}
              </button>
            )}
            <button
              type="button"
              className="bz-tool-btn"
              onClick={() => {
                audio.stop()
                setFocusIdx(0)
                setFocusOpen(true)
              }}
            >
              {loc.ui.focus}
            </button>
          </div>
        </div>

        <header className="bz-lesson-head">
          <h1>{locLesson?.title || lesson.title}</h1>
        </header>

        {mode === 'study' && lesson.id === '01' && (
          <section className="bz-intro-strip" aria-label={loc.ui.introTitle}>
            <div className="bz-intro-copy">
              <h2>{loc.ui.introTitle}</h2>
              <p>{loc.ui.introBody}</p>
            </div>
            <ul className="bz-cast-strip" aria-label="Northline team">
              {([
                { key: 'alex', name: 'Alex' },
                { key: 'maya', name: 'Maya' },
                { key: 'daniel', name: 'Daniel' },
                { key: 'hannah', name: 'Hannah' },
                { key: 'sam', name: 'Sam' },
                { key: 'chris', name: 'Chris' },
              ] as const).map((member, idx) => (
                <li key={member.key} className="bz-cast-chip">
                  <span className="bz-cast-av" aria-hidden="true">
                    <PersonAvatar who={member.name} speakerIndex={idx} size={26} />
                  </span>
                  <span className="bz-cast-text">
                    <strong>{member.name}</strong>
                    <span>{loc.ui.castRoles[member.key]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {mode === 'study' ? (
          <>
            {cardConversation}
            {cardPattern}
            {cardLexicon}
            <div className="bz-footer-bar">
              {prevLesson ? (
                <a href={bizHref(prevLesson.id, 'study')} className="bz-secondary-btn">
                  <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12.5 5 7.5 10l5 5" />
                  </svg>
                  <span>{prevLesson.id}</span>
                </a>
              ) : (
                <a href="#/application/business" className="bz-secondary-btn">
                  {loc.ui.allLessons}
                </a>
              )}
              <div className="bz-footer-actions">
                <a href={bizHref(lesson.id, 'practice')} className="bz-primary-btn">
                  <span>{loc.ui.moveToPractice}</span>
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 10h10M11 6l4 4-4 4" />
                  </svg>
                </a>
                {nextLesson && (
                  <a href={bizHref(nextLesson.id, 'study')} className="bz-secondary-btn">
                    <span>{nextLesson.id}</span>
                    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7.5 5 12.5 10l-5 5" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            {practiceStudio}
            <div className="bz-footer-bar">
              <a href={bizHref(lesson.id, 'study')} className="bz-secondary-btn">
                {loc.ui.backToStudy}
              </a>
              <div className="bz-footer-actions">
                <button type="button" className="bz-primary-btn" onClick={handleToggleDone}>
                  <span>{isCompleted ? loc.ui.completed : loc.ui.markComplete}</span>
                </button>
                {nextLesson && (
                  <a href={bizHref(nextLesson.id, 'study')} className="bz-secondary-btn">
                    <span>{loc.ui.nextShort(nextLesson.id)}</span>
                    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M7.5 5 12.5 10l-5 5" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {focusOpen && (
        <div className="bz-focus-overlay" role="dialog" aria-modal="true" aria-label={loc.ui.focus}>
          <div className="bz-sticky-bar" style={{ maxWidth: 800, width: '100%', margin: '0 auto' }}>
            <span className="bz-part-badge">
              {clampedIdx + 1} / {slides.length}
            </span>
            <button type="button" className="bz-tool-btn" onClick={() => setFocusOpen(false)}>
              {loc.ui.exitFocus}
            </button>
          </div>
          <div className="bz-focus-stage">
            <div className="bz-focus-inner">{slides[clampedIdx]}</div>
          </div>
          <div className="bz-focus-foot">
            <button
              type="button"
              className="bz-secondary-btn"
              disabled={clampedIdx === 0}
              onClick={() => setFocusIdx((i) => Math.max(0, i - 1))}
            >
              {loc.ui.previous}
            </button>
            {clampedIdx < slides.length - 1 ? (
              <button
                type="button"
                className="bz-primary-btn"
                onClick={() => setFocusIdx((i) => Math.min(slides.length - 1, i + 1))}
              >
                {loc.ui.next}
              </button>
            ) : (
              <button
                type="button"
                className="bz-primary-btn"
                onClick={() => {
                  setFocusOpen(false)
                  if (mode === 'study') window.location.hash = `/application/business/${lesson.id}/practice`
                  else setShowRecap(true)
                }}
              >
                {mode === 'study' ? loc.ui.moveToPractice : loc.ui.markComplete}
              </button>
            )}
          </div>
        </div>
      )}

      {showRecap && (
        <div className="bz-modal-backdrop" role="dialog" aria-modal="true" aria-label={loc.ui.recapTitle}>
          <div className="bz-modal-card">
            <h2 style={{ margin: 0, fontSize: 21 }}>{loc.ui.recapTitle}</h2>
            <ul className="bz-recap-list">
              {lesson.recapPoints.map((runs, idx) => (
                <li key={idx}>
                  <span className="bz-recap-check" aria-hidden="true">
                    <svg viewBox="0 0 18 18" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 9.5 7.4 12.8 14 5.8" />
                    </svg>
                  </span>
                  <span><InlineRuns runs={runs} /></span>
                </li>
              ))}
            </ul>
            <div className="bz-footer-bar">
              <button type="button" className="bz-secondary-btn" onClick={() => setShowRecap(false)}>
                {loc.ui.stayHere}
              </button>
              {nextLesson ? (
                <a
                  href={bizHref(nextLesson.id, 'study')}
                  className="bz-primary-btn"
                  onClick={() => setShowRecap(false)}
                >
                  <span>{loc.ui.nextLesson(nextLesson.id)}</span>
                  <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 10h10M11 6l4 4-4 4" />
                  </svg>
                </a>
              ) : (
                <a href="#/application/business" className="bz-primary-btn" onClick={() => setShowRecap(false)}>
                  {loc.ui.backToLessons}
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* --- Companion Hub 1: Corporate Lingo & Subtext Decoder --- */
function BusinessLingoHub({ loc }: { loc: UseBusinessLocaleResult }) {
  const audio = useBusinessAudio()
  const [category, setCategory] = useState<'all' | LingoCategory>('all')
  const [search, setSearch] = useState('')

  const items = useMemo(() => {
    const q = search.trim().toLowerCase()
    return CORPORATE_LINGO.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      const locSub = loc.pack?.lingo?.[item.id] ?? ''
      const hay = `${item.phrase} ${item.subtext} ${locSub} ${item.plainAlternative}`.toLowerCase()
      return hay.includes(q)
    })
  }, [category, search, loc.pack])

  return (
    <div className="aw-page bz-page">
      <div className="bz-hub-map">
        <a className="bz-origin-back" href="#/application/business">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{loc.ui.businessEnglish}</span>
        </a>

        <div className="bz-map-header">
          <header className="bz-map-heading">
            <h1>{loc.ui.lingoDecoder}</h1>
          </header>

          <label className="bz-search">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5 17 17" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={loc.ui.searchPhrase}
              aria-label={loc.ui.searchPhrase}
            />
          </label>
        </div>

        <div className="bz-filter-row" role="tablist" aria-label="Lingo categories">
          {LINGO_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`bz-filter-chip${category === cat.id ? ' is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {loc.ui.lingoCats[cat.id] || cat.label}
            </button>
          ))}
        </div>

        <div className="bz-hub-grid">
          {items.map((item) => (
            <article key={item.id} className="bz-lingo-card">
              <div className="bz-lingo-head">
                <h2 className="bz-lingo-phrase" lang="en">{item.phrase}</h2>
                <StudioAudioBtn cueId={item.cueId} label={`Listen to ${item.phrase}`} size="sm" audio={audio} />
              </div>
              <div className="bz-subtext-box">
                <strong>{loc.ui.meansLabel}</strong> {loc.pack?.lingo?.[item.id] || item.subtext}
              </div>
              <div className="bz-plain-alt" lang="en">
                {loc.ui.sayLabel} &ldquo;{item.plainAlternative}&rdquo;
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

/* --- Companion Hub 2: Corporate Lexicon & 20 Ambiguity Traps --- */
function BusinessLexiconHub({
  initialTab,
  loc,
}: {
  initialTab?: 'lexicon' | 'traps'
  loc: UseBusinessLocaleResult
}) {
  const audio = useBusinessAudio()
  const [tab, setTab] = useState<'lexicon' | 'traps'>(initialTab ?? 'lexicon')
  const [dept, setDept] = useState<'all' | LexiconDepartment>('all')
  const [search, setSearch] = useState('')

  const lexItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    return CORPORATE_LEXICON.filter((item) => {
      if (dept !== 'all' && item.department !== dept) return false
      if (!q) return true
      const locLex = loc.pack?.lexicon?.[item.id]
      const hay = `${item.term} ${item.meaning} ${item.boundary} ${locLex?.meaning ?? ''} ${locLex?.boundary ?? ''}`.toLowerCase()
      return hay.includes(q)
    })
  }, [dept, search, loc.pack])

  const trapItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return AMBIGUITY_TRAPS
    return AMBIGUITY_TRAPS.filter((t) => {
      const locRule = loc.pack?.traps?.[t.id] ?? ''
      return `${t.term} ${t.rule} ${locRule} ${t.senses.map((s) => `${s.context} ${s.meaning}`).join(' ')}`
        .toLowerCase()
        .includes(q)
    })
  }, [search, loc.pack])

  return (
    <div className="aw-page bz-page">
      <div className="bz-hub-map">
        <a className="bz-origin-back" href="#/application/business">
          <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12.5 5 7.5 10l5 5" />
          </svg>
          <span>{loc.ui.businessEnglish}</span>
        </a>

        <div className="bz-map-header">
          <header className="bz-map-heading">
            <h1>{loc.ui.lexicon}</h1>
          </header>

          <div className="bz-map-tools">
            <div className="bz-seg-tabs" role="tablist" aria-label="Lexicon view">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'lexicon'}
                className={tab === 'lexicon' ? 'is-active' : ''}
                onClick={() => setTab('lexicon')}
              >
                {loc.ui.departmentsTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'traps'}
                className={tab === 'traps' ? 'is-active' : ''}
                onClick={() => setTab('traps')}
              >
                {loc.ui.trapsTab}
              </button>
            </div>
            <label className="bz-search">
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="9" cy="9" r="5.5" />
                <path d="M13.5 13.5 17 17" />
              </svg>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={loc.ui.searchTerms}
                aria-label={loc.ui.searchTerms}
              />
            </label>
          </div>
        </div>

        {tab === 'lexicon' ? (
          <>
            <div className="bz-filter-row" role="tablist" aria-label="Departments">
              {LEXICON_DEPARTMENTS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={dept === d.id}
                  className={`bz-filter-chip${dept === d.id ? ' is-active' : ''}`}
                  onClick={() => setDept(d.id)}
                >
                  {loc.ui.lexDepts[d.id] || d.label}
                </button>
              ))}
            </div>
            <div className="bz-hub-grid">
              {lexItems.map((item) => {
                const locLex = loc.pack?.lexicon?.[item.id]
                return (
                  <article key={item.id} className="bz-lex-card">
                    <div className="bz-lex-head">
                      <h2 className="bz-lex-term" lang="en">{item.term}</h2>
                      <StudioAudioBtn
                        cueId={item.cueId}
                        label={`Listen to ${item.term}`}
                        size="sm"
                        audio={audio}
                      />
                    </div>
                    <p className="bz-lex-meaning">{locLex?.meaning || item.meaning}</p>
                    <div className="bz-lex-boundary">{locLex?.boundary || item.boundary}</div>
                    <p className="bz-lex-example" lang="en">&ldquo;{item.example}&rdquo;</p>
                  </article>
                )
              })}
            </div>
          </>
        ) : (
          <div className="bz-hub-grid">
            {trapItems.map((trap) => (
              <article key={trap.id} className="bz-trap-card">
                <h2 className="bz-trap-term" lang="en">{trap.term}</h2>
                <div className="bz-trap-senses">
                  {trap.senses.map((s) => (
                    <div key={s.context} className="bz-trap-sense">
                      <strong>{s.context}</strong>
                      <span>{s.meaning}</span>
                    </div>
                  ))}
                </div>
                <div className="bz-lex-boundary">{loc.pack?.traps?.[trap.id] || trap.rule}</div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function BusinessCourse({ route }: { route: BusinessRoute }) {
  const [state, setState] = useState<BusinessCourseState>(loadBusinessState)
  const loc = useBusinessLocale()

  const updateState = (fn: (prev: BusinessCourseState) => BusinessCourseState) => {
    setState((prev) => {
      const next = fn(prev)
      saveBusinessState(next)
      return next
    })
  }

  if (route.section === 'lingo') return <BusinessLingoHub loc={loc} />
  if (route.section === 'lexicon') return <BusinessLexiconHub initialTab={route.tab} loc={loc} />
  if (route.section === 'lesson' && route.lesson) {
    const lesson = getBusinessLesson(route.lesson)
    if (lesson) {
      return (
        <PlayableLessonView
          lesson={lesson}
          mode={route.mode === 'practice' ? 'practice' : 'study'}
          state={state}
          updateState={updateState}
          loc={loc}
        />
      )
    }
  }

  return <BusinessHub state={state} loc={loc} />
}
