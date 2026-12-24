// Cutting-edge minimalist TOEIC Listening & Reading experience:
// 1) Section entrance: About Listening / About Reading row + square-shaped visual Part cards
//    (NO Study | Practice toggle at the entrance).
// 2) Inside any Part: stationary sticky bar with < Back, gliding Study | Practice slider,
//    and Focus Mode trigger (NO Cards | Scroll toggle, NO Notes toggle).
//    - Study (out of Focus) = calm vertical scrollable cards
//    - Focus Mode = frosted card-by-card theater with directional spring transitions
//    - Practice = clean list of Part practice sets launching directly into the ETS booklet.

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import type { ToeicPartModule, ToeicSectionId } from '../types/toeic'
import { TOEIC_LISTENING_MODULES } from '../data/listeningChapters'
import { TOEIC_READING_MODULES } from '../data/readingChapters'
import { toeicHash, toeicSectionById } from '../toeicNavigation'
import { getAllPracticeCatalog, isDraftPractice } from '../bankLoader'
import { REF_ART_SVG } from '../../ielts/ref/refArtSvg.js'
import ToeicIcon from './ToeicIcons'
import { useToeicGuideAudio } from './ToeicAnnotatedText'
import { ToeicStudyCardRenderer } from './ToeicStudyCardRenderer'
import { ToeicFocusIcon, ToeicFocusTheater } from './ToeicFocusTheater'
import { AboutSectionEmblem, ToeicPartArtwork } from './ToeicPartArt'

const PROGRESS_KEY = 'artico.toeic.parts.v2'

interface StoredProgress {
  done: string[]
}

function loadProgress(): StoredProgress {
  if (typeof window === 'undefined') return { done: [] }
  try {
    const parsed = JSON.parse(window.localStorage.getItem(PROGRESS_KEY) || '{}')
    return {
      done: Array.isArray(parsed.done) ? parsed.done.filter((x: unknown) => typeof x === 'string') : [],
    }
  } catch {
    return { done: [] }
  }
}

function saveProgress(next: StoredProgress): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage restrictions
  }
}

interface PracticeHistoryEntry {
  attempts?: number
  bestCorrect?: number
  total?: number
}

interface Props {
  section: ToeicSectionId
  selectedPart: number | null
  activeMode: 'study' | 'practice'
  practiceHistory: Record<string, PracticeHistoryEntry | undefined>
  language: string
}

function cleanSetTopic(raw: string): string {
  return raw
    .replace(/^Part\s+\d+\s+(?:Drill|Set)\s*:\s*/i, '')
    .replace(/^Part\s+\d+\s+演習\s*[:：]\s*/, '')
    .trim()
}

export function ToeicChapterShell({
  section,
  selectedPart,
  activeMode,
  practiceHistory,
  language,
}: Props) {
  const ja = language === 'ja'
  const modules: readonly ToeicPartModule[] =
    section === 'listening' ? TOEIC_LISTENING_MODULES : TOEIC_READING_MODULES
  const aboutModule = useMemo(() => modules.find((m) => m.part === 0) || modules[0], [modules])
  const partModules = useMemo(() => modules.filter((m) => m.part > 0), [modules])
  const sectionMeta = toeicSectionById(section)

  const [progress, setProgress] = useState<StoredProgress>(loadProgress)
  const [focusOpen, setFocusOpen] = useState(false)
  const audio = useToeicGuideAudio()

  useEffect(() => {
    setFocusOpen(false)
    audio.stop()
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [section, selectedPart, activeMode])

  const markPartDone = useCallback((moduleId: string) => {
    setProgress((prev) => {
      if (prev.done.includes(moduleId)) return prev
      const next = { done: [...prev.done, moduleId] }
      saveProgress(next)
      return next
    })
  }, [])

  const openPart = useCallback(
    (part: number, launchFocus = false) => {
      audio.stop()
      setFocusOpen(launchFocus)
      if (typeof window !== 'undefined') {
        window.location.hash = toeicHash(section, { mode: 'study', part })
      }
    },
    [audio, section],
  )

  const openPracticePart = useCallback(
    (part?: number) => {
      audio.stop()
      setFocusOpen(false)
      if (typeof window !== 'undefined') {
        window.location.hash = toeicHash(section, { mode: 'practice', part: part ?? selectedPart ?? undefined })
      }
    },
    [audio, section, selectedPart],
  )

  const activeModule = useMemo(() => {
    if (selectedPart === null) return null
    return modules.find((m) => m.part === selectedPart) || null
  }, [modules, selectedPart])

  const partPracticeSets = useMemo(() => {
    if (!activeModule || activeModule.part <= 0) return []
    return getAllPracticeCatalog(section, activeModule.part).filter((t) => !isDraftPractice(t.id))
  }, [activeModule, section])

  // --- VIEW 2: INSIDE ABOUT OR A SPECIFIC PART ---
  if (activeModule) {
    const isAbout = activeModule.part === 0
    const displayTitle = isAbout
      ? ja ? activeModule.title.ja : activeModule.title.en
      : `${ja ? activeModule.partTag.ja : activeModule.partTag.en} · ${ja ? activeModule.title.ja : activeModule.title.en}`
    const isStudy = isAbout || activeMode === 'study'

    return (
      <div className="tc-index-page tcc-part-view">
        <div className={`tcc-sticky-bar${isAbout ? ' is-about' : ' is-part'}`}>
          <a
            href={toeicHash(section)}
            className="tcc-back-btn"
            aria-label={ja ? `${sectionMeta.jaTitle}に戻る` : `Back to ${sectionMeta.title}`}
            onClick={() => audio.stop()}
          >
            <ToeicIcon name="chevron-left" />
            <span>{ja ? sectionMeta.jaTitle : sectionMeta.title}</span>
          </a>

          {!isAbout && (
            <nav
              className="tabs tcc-part-tabs"
              aria-label="Lesson mode"
              data-mode={activeMode}
            >
              <a
                href={toeicHash(section, { mode: 'study', part: activeModule.part })}
                aria-current={activeMode === 'study' ? 'page' : undefined}
              >
                <ToeicIcon name="book-open" />
                <span>{ja ? '学習' : 'Study'}</span>
              </a>
              <a
                href={toeicHash(section, { mode: 'practice', part: activeModule.part })}
                aria-current={activeMode === 'practice' ? 'page' : undefined}
              >
                <ToeicIcon name="headphones" />
                <span>{ja ? '実践' : 'Practice'}</span>
              </a>
            </nav>
          )}

          <div className="tcc-bar-right">
            {isStudy && (
              <button
                type="button"
                className="tcc-focus-btn"
                aria-label={ja ? '集中モードを開く' : 'Open focus mode'}
                onClick={() => setFocusOpen(true)}
                title={ja ? '集中モードを開く' : 'Open focus mode'}
              >
                <ToeicFocusIcon />
                <span>{ja ? '集中' : 'Focus'}</span>
              </button>
            )}
          </div>
        </div>

        <h1 className="tcc-part-heading">{displayTitle}</h1>

        {isStudy ? (
          <div className="tcc-scroll-stack">
            {activeModule.cards.map((card) => (
              <div key={card.id} className="tcc-scroll-item">
                <ToeicStudyCardRenderer
                  card={card}
                  ja={ja}
                  showMarks
                  audio={audio}
                  section={section}
                  onSelectPart={(p) => openPart(p, false)}
                  onOpenPractice={openPracticePart}
                />
              </div>
            ))}
          </div>
        ) : (
          <section
            className="tcc-practice-sets"
            aria-label={ja ? `Part ${activeModule.part} 実践セット` : `Part ${activeModule.part} practice sets`}
          >
            <ul className="tcc-set-grid">
              {partPracticeSets.map((task, idx) => {
                const record = practiceHistory[task.id]
                const done = Boolean(record && (record.attempts ?? 0) > 0)
                const topic = cleanSetTopic(ja && task.jaTitle ? task.jaTitle : task.title)
                const qCount = typeof task.itemCount === 'number' && task.itemCount > 0 ? task.itemCount : null
                return (
                  <li key={task.id}>
                    <a
                      href={toeicHash(section, { mode: 'practice', part: activeModule.part, task: task.id })}
                      className={`tcc-set-card${done ? ' is-done' : ''}`}
                    >
                      <div className="tcc-test-card-top">
                        <span className="tcc-set-pill">{ja ? `セット ${idx + 1}` : `Set ${idx + 1}`}</span>
                        <ToeicIcon name="arrow-right" className="tcc-card-arrow" />
                      </div>
                      <strong>{topic}</strong>
                      <div className="tcc-set-card-foot">
                        {done && record && record.total ? (
                          <span className="tcc-set-score">
                            {record.bestCorrect ?? 0}/{record.total}
                          </span>
                        ) : qCount ? (
                          <span className="tcc-set-meta">{ja ? `${qCount}問` : `${qCount} questions`}</span>
                        ) : null}
                      </div>
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="tcc-full-tests-block">
              <div className="tcc-section-bar">
                <h2>{ja ? `${sectionMeta.jaTitle} 本番形式テスト` : `Full ${sectionMeta.title.toLowerCase()} tests`}</h2>
                <a className="tcc-inline-link" href={toeicHash('mocks')}>
                  <span>{ja ? 'すべての模試' : 'All mock tests'}</span>
                  <ToeicIcon name="arrow-right" />
                </a>
              </div>
              <ul className="tcc-test-grid" aria-label={ja ? 'セクション別模試' : 'Full section practice tests'}>
                <li>
                  <a
                    href={toeicHash('mocks', { form: section === 'listening' ? 'mock-form-01-listening' : 'mock-form-01-reading' })}
                    className="tcc-test-card"
                  >
                    <div className="tcc-test-card-top">
                      <span className="tcc-test-badge">{ja ? '模試 1' : 'Test 1'}</span>
                      <ToeicIcon name="arrow-right" className="tcc-card-arrow" />
                    </div>
                    <strong>{ja ? `${sectionMeta.jaTitle}模試 1` : `${sectionMeta.title} Test 1`}</strong>
                    <span>{section === 'listening' ? (ja ? 'Part 1-4 · 約45分' : 'Parts 1-4 · ~45m') : (ja ? 'Part 5-7 · 75分' : 'Parts 5-7 · 75m')}</span>
                  </a>
                </li>
                <li>
                  <a href={toeicHash('mocks', { form: 'mock-form-01' })} className="tcc-test-card">
                    <div className="tcc-test-card-top">
                      <span className="tcc-test-badge">{ja ? '模試 1' : 'Test 1'}</span>
                      <ToeicIcon name="arrow-right" className="tcc-card-arrow" />
                    </div>
                    <strong>{ja ? '本番模試 1 (200問)' : 'Mock Test 1'}</strong>
                    <span>{ja ? '全7パート · 約2時間' : '200 questions · ~2 hr'}</span>
                  </a>
                </li>
                <li>
                  <a href={toeicHash('mocks', { form: 'guided-walkthrough' })} className="tcc-test-card">
                    <div className="tcc-test-card-top">
                      <span className="tcc-test-badge">{ja ? 'ガイド' : 'Guided'}</span>
                      <ToeicIcon name="arrow-right" className="tcc-card-arrow" />
                    </div>
                    <strong>{ja ? 'ガイド付き模試' : 'Guided Test'}</strong>
                    <span>{ja ? 'ヒント・解説付き' : 'Parts 1-7 · Self-paced'}</span>
                  </a>
                </li>
              </ul>
            </div>
          </section>
        )}

        {focusOpen && isStudy && (
          <ToeicFocusTheater
            module={activeModule}
            ja={ja}
            audio={audio}
            initialIndex={0}
            onClose={() => setFocusOpen(false)}
            onSelectPart={(p) => openPart(p, true)}
            onOpenPractice={openPracticePart}
            onReachEnd={markPartDone}
          />
        )}
      </div>
    )
  }

  // --- VIEW 1: SECTION ENTRANCE (About row + square Part cards, NO Study | Practice toggle) ---
  return (
    <div className={`tc-index-page tcc-section-home is-${section}`}>
      <div className={`tc-skill-header tcc-clean-header is-${section}`}>
        <h1>{ja ? sectionMeta.jaTitle : sectionMeta.title}</h1>
        <img
          src={section === 'listening' ? REF_ART_SVG.skillListening : REF_ART_SVG.skillReading}
          alt=""
        />
      </div>

      <a
        href={toeicHash(section, { part: 0 })}
        className="tcc-about-row"
      >
        <span className="tcc-about-chip" aria-hidden="true">
          <AboutSectionEmblem section={section} />
        </span>
        <strong>{ja ? aboutModule.title.ja : aboutModule.title.en}</strong>
        <ToeicIcon name="arrow-right" className="tcc-card-arrow" />
      </a>

      <ul
        className={`tcc-part-grid is-${section === 'listening' ? 'four' : 'three'}`}
        aria-label={ja ? 'パート一覧' : 'Parts'}
      >
        {partModules.map((mod) => {
          const done = progress.done.includes(mod.id)
          return (
            <li key={mod.id}>
              <a
                href={toeicHash(section, { mode: 'study', part: mod.part })}
                className={`tcc-part-card is-tone-${mod.part}${done ? ' is-done' : ''}`}
              >
                <div className="tcc-part-plate">
                  <ToeicPartArtwork part={mod.part} />
                  {done && (
                    <span className="tcc-plate-done" aria-label={ja ? '完了' : 'Completed'}>
                      <ToeicIcon name="check" />
                    </span>
                  )}
                </div>
                <div className="tcc-part-foot">
                  <div className="tcc-part-labels">
                    <span className="tcc-part-tag">{ja ? mod.partTag.ja : mod.partTag.en}</span>
                    <strong className="tcc-part-name">{ja ? mod.title.ja : mod.title.en}</strong>
                  </div>
                  <ToeicIcon name="arrow-right" className="tcc-card-arrow" />
                </div>
              </a>
            </li>
          )
        })}
      </ul>

      <nav className="tcc-entrance-foot" aria-label={ja ? 'セクション模試' : 'Full practice tests'}>
        <a
          className="tcc-inline-link"
          href={toeicHash('mocks', { form: section === 'listening' ? 'mock-form-01-listening' : 'mock-form-01-reading' })}
        >
          <span>{ja ? `${sectionMeta.jaTitle}本番模試 (100問)` : `Full ${sectionMeta.title.toLowerCase()} test`}</span>
          <ToeicIcon name="arrow-right" />
        </a>
      </nav>
    </div>
  )
}
