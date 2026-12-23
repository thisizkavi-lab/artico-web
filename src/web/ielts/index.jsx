/**
 * Unified Entry Controller for Artico IELTS.
 * Keeps legacy v2 curriculum/practice banks (~1.1 MB) and Three.js (~690 KB)
 * out of initial IELTS loads via lazy code-splitting.
 */
import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  emptyIeltsStore,
  IELTS_V2_STORAGE_KEY,
  loadIeltsV2,
  sanitiseIeltsV2,
  saveIeltsV2,
} from './ieltsStorage.js'
import { getSkillMeta, REF_OVERVIEW_TOPICS } from './ref/data/refGuideData.js'
import { RefNotebookButton, RefNotebookProvider } from './ref/RefNotebook.jsx'
import { RefHomeView } from './ref/RefHomeView.jsx'
import { RefOverviewView } from './ref/RefOverviewView.jsx'
import {
  RefLessonFoot,
  RefLessonNav,
  RefSkillAboutView,
  RefSkillEntrance,
} from './ref/RefSkillGuide.jsx'
import RefPartStudy from './ref/RefPartStudy.jsx'
import { RefListeningView } from './ref/RefListeningView.jsx'
import { RefReadingView } from './ref/RefReadingView.jsx'
import { RefWritingView } from './ref/RefWritingView.jsx'
import { RefSpeakingView } from './ref/RefSpeakingView.jsx'
import { RefGuidedWalkthrough } from './ref/RefGuidedWalkthrough.jsx'
import { RefMocksHub } from './ref/RefMocksView.jsx'
import RefCdiMockPrototype, { RefCdiPracticeSession } from './ref/RefCdiMockPrototype.jsx'
import { RefPartPracticePicker, RefPracticeHub } from './ref/RefPracticeHub.jsx'
import {
  getUnifiedListeningSets,
  getUnifiedReadingSets,
  getUnifiedSpeakingSets,
  getUnifiedWritingSets,
} from './ref/data/refUnifiedBank.js'
import {
  refHomeHref,
  refMocksHubHref,
  refOverviewHref,
  refPartIntroHref,
  refPartPracticeHref,
  refSkillHref,
} from './ref/refRoutes.js'
import { IconChevronRight } from './ref/RefIcons.jsx'
import './ielts.css'
import './ielts-vd.css'
import './ref/ielts-ref.css'
import './ref/ielts-cdi-mock.css'
import './ref/ielts-cards.css'

const LegacyIeltsRoutes = lazy(() => import('./LegacyIeltsRoutes.jsx'))

function useIeltsV2Store() {
  const [store, setStore] = useState(() => {
    try {
      return loadIeltsV2(window.localStorage)
    } catch {
      return emptyIeltsStore()
    }
  })
  const latest = useRef(store)
  latest.current = store

  useEffect(() => {
    const flush = () => {
      try {
        saveIeltsV2(window.localStorage, latest.current)
      } catch {
        /* ignore blocked storage */
      }
    }
    const receive = (event) => {
      if (event.key !== IELTS_V2_STORAGE_KEY) return
      try {
        const incoming = sanitiseIeltsV2(JSON.parse(event.newValue))
        latest.current = incoming
        setStore(incoming)
      } catch {
        /* ignore corrupt cross-tab payload */
      }
    }
    window.addEventListener('pagehide', flush)
    window.addEventListener('storage', receive)
    return () => {
      window.removeEventListener('pagehide', flush)
      window.removeEventListener('storage', receive)
    }
  }, [])

  const update = useCallback((updater) => {
    // Commit before changing the hash so active sittings never vanish across navigation.
    const current = latest.current
    const next = updater(current)
    latest.current = next
    try {
      saveIeltsV2(window.localStorage, next)
    } catch {
      /* ignore blocked storage */
    }
    setStore(next)
  }, [])

  return { store, update }
}

const SKILL_CONTENT_VIEW = {
  listening: RefListeningView,
  reading: RefReadingView,
  writing: RefWritingView,
  speaking: RefSpeakingView,
}

export default function IeltsCourseV2({ route }) {
  const { store, update } = useIeltsV2Store()
  const [partFocusOpen, setPartFocusOpen] = useState(false)
  const track = route.track || store.track || 'academic'
  const isGt = track === 'gt'

  useEffect(() => {
    if (route.track && route.track !== store.track) {
      update((prev) => ({ ...prev, track: route.track }))
    }
  }, [route.track, store.track, update])

  const handleChangeTrack = useCallback(
    (nextTrack) => {
      update((prev) => ({ ...prev, track: nextTrack }))
      if (typeof window !== 'undefined' && window.location.hash.includes('track=')) {
        window.location.hash = window.location.hash.replace(
          /track=(?:academic|gt)/,
          `track=${nextTrack}`
        )
      }
    },
    [update]
  )

  const legacyHandlers = useMemo(
    () => ({
      handleMarkDone: (unitId) =>
        update((prev) => ({
          ...prev,
          completedLessons: { ...prev.completedLessons, [unitId]: Date.now() },
        })),
      handleSavePlan: (plan) => update((prev) => ({ ...prev, plan })),
      handleStartPractice: (attempt) =>
        update((prev) => ({ ...prev, practiceAttempts: [...prev.practiceAttempts, attempt] })),
      handleUpdatePractice: (attemptId, patch) =>
        update((prev) => ({
          ...prev,
          practiceAttempts: prev.practiceAttempts.map((a) =>
            a.id === attemptId ? { ...a, ...patch } : a
          ),
        })),
      handleFinishPractice: (attemptId, scoreSummary) =>
        update((prev) => ({
          ...prev,
          practiceAttempts: prev.practiceAttempts.map((a) =>
            a.id === attemptId
              ? { ...a, status: 'completed', completedAt: Date.now(), pausedAt: null, scoreSummary }
              : a
          ),
        })),
      handleSaveGuided: (setId, data) =>
        update((prev) => ({
          ...prev,
          guidedAttempts: { ...prev.guidedAttempts, [setId]: data },
        })),
      handleStartMock: (attempt) =>
        update((prev) => ({ ...prev, mockAttempts: [...prev.mockAttempts, attempt] })),
      handleUpdateMock: (attemptId, patch) =>
        update((prev) => ({
          ...prev,
          mockAttempts: prev.mockAttempts.map((m) =>
            m.id === attemptId ? { ...m, ...patch } : m
          ),
        })),
      handleCompleteMock: (attemptId, report) =>
        update((prev) => ({
          ...prev,
          mockAttempts: prev.mockAttempts.map((m) =>
            m.id === attemptId
              ? { ...m, status: 'completed', stage: 'report', completedAt: Date.now(), report }
              : m
          ),
        })),
      handleDeleteAttempt: (kind, id) =>
        update((prev) =>
          kind === 'mock'
            ? { ...prev, mockAttempts: prev.mockAttempts.filter((m) => m.id !== id) }
            : { ...prev, practiceAttempts: prev.practiceAttempts.filter((a) => a.id !== id) }
        ),
    }),
    [update]
  )

  const area = route.area || 'home'
  const isSkill = ['listening', 'reading', 'writing', 'speaking'].includes(area)
  const skillMeta = isSkill ? getSkillMeta(area, isGt) : null
  const clampedPart =
    skillMeta && route.part
      ? Math.max(1, Math.min(skillMeta.parts.length, Number(route.part)))
      : null

  let pageTitle = 'IELTS'
  let crumbNode = null
  if (area === 'overview') {
    const chIdx = Math.max(0, Math.min(REF_OVERVIEW_TOPICS.length - 1, (route.part || 1) - 1))
    pageTitle = route.unit || route.lesson ? 'Everything about IELTS' : REF_OVERVIEW_TOPICS[chIdx]
    crumbNode = route.unit || route.lesson ? (
      <a href={refOverviewHref(1, track)}>Overview</a>
    ) : (
      <strong>Overview</strong>
    )
  } else if (isSkill && skillMeta) {
    const isPractice = route.view === 'practice' || Boolean(route.task)
    const isAbout = !clampedPart && !isPractice && route.tab === 'about'
    pageTitle = clampedPart
      ? `${skillMeta.name} · ${skillMeta.unit} ${clampedPart}${isPractice ? ' practice' : ''}`
      : isAbout
        ? `About ${skillMeta.name}`
        : skillMeta.name
    crumbNode =
      clampedPart || route.unit || route.lesson || route.task ? (
        <a href={refSkillHref(area, 'study', { track })}>
          {skillMeta.name}
        </a>
      ) : isAbout ? (
        <>
          <a href={refSkillHref(area, 'study', { track })}>{skillMeta.name}</a>
          <IconChevronRight size={15} />
          <strong>About</strong>
        </>
      ) : isPractice ? (
        <>
          <a href={refSkillHref(area, 'study', { track })}>{skillMeta.name}</a>
          <IconChevronRight size={15} />
          <strong>Practice</strong>
        </>
      ) : (
        <strong>{skillMeta.name}</strong>
      )
  } else if (area === 'guided') {
    pageTitle = 'Guided test'
    crumbNode = <a href={refMocksHubHref(track)}>Mock tests</a>
  } else if (area === 'simulation') {
    pageTitle = 'Simulated test'
    crumbNode = <a href={refMocksHubHref(track)}>Mock tests</a>
  } else if (area === 'mock' || area === 'mocks') {
    pageTitle = 'Mock tests'
    crumbNode = <strong>Mock tests</strong>
  } else if (area === 'language') {
    pageTitle = 'Language Bank'
    crumbNode = <strong>Language Bank</strong>
  } else if (area === 'attempts') {
    pageTitle = 'My Attempts'
    crumbNode = <strong>My Attempts</strong>
  }

  useEffect(() => {
    setPartFocusOpen(false)
    const vp = typeof document !== 'undefined' ? document.getElementById('aw-content') : null
    if (vp) vp.scrollTop = 0
    else if (typeof window !== 'undefined') window.scrollTo(0, 0)
  }, [route.path])

  const hideNotebookInSim = area === 'simulation' && !route.form && !route.attempt

  const renderLegacy = () => (
    <Suspense fallback={<div style={{ padding: '40px 0', color: 'var(--muted)' }}>Loading...</div>}>
      <LegacyIeltsRoutes
        area={area}
        route={route}
        track={track}
        store={store}
        handlers={legacyHandlers}
      />
    </Suspense>
  )

  const renderContent = () => {
    if (area === 'home') {
      return (
        <RefHomeView
          track={track}
          mode={route.view === 'practice' ? 'practice' : 'study'}
          onChangeTrack={handleChangeTrack}
        />
      )
    }

    if (area === 'overview') {
      if (route.unit || route.lesson) return renderLegacy()
      return (
        <RefOverviewView
          chapter={route.part || 1}
          track={track}
          onChangeTrack={handleChangeTrack}
        />
      )
    }

    if (area === 'language' || area === 'attempts') {
      return renderLegacy()
    }

    if (area === 'guided') {
      if (route.set) return renderLegacy()
      return <RefGuidedWalkthrough track={track} />
    }

    if (area === 'mock' || area === 'mocks') {
      if (route.form || route.attempt) return renderLegacy()
      return <RefMocksHub track={track} />
    }

    if (area === 'simulation') {
      if (route.form || route.attempt) return renderLegacy()
      const validScopes = ['listening', 'reading', 'writing', 'speaking']
      const initialScope = validScopes.includes(route.tab) ? route.tab : 'full'
      return (
        <RefCdiMockPrototype
          track={track}
          setId={route.set}
          initialScope={initialScope}
        />
      )
    }

    if (isSkill) {
      if (route.task || route.attempt || route.unit || route.lesson) {
        return renderLegacy()
      }

      if (!clampedPart) {
        if (route.view === 'practice') {
          return <RefPracticeHub skill={area} track={track} initialTab={route.tab} />
        }
        if (route.tab === 'about') {
          return <RefSkillAboutView skill={area} track={track} />
        }
        return (
          <RefSkillEntrance
            skill={area}
            practice={false}
            track={track}
          />
        )
      }

      const isPractice = route.view === 'practice'
      const isIntro = !isPractice && route.tab === 'intro'
      const isShortDrill = isPractice && route.tab === 'short'
      const SkillBody = SKILL_CONTENT_VIEW[area]

      if (isPractice && !isShortDrill) {
        const isGtTrack = track === 'gt'
        const sets =
          area === 'listening'
            ? getUnifiedListeningSets(clampedPart)
            : area === 'reading'
              ? getUnifiedReadingSets(clampedPart, isGtTrack)
              : area === 'writing'
                ? getUnifiedWritingSets(clampedPart, isGtTrack)
                : getUnifiedSpeakingSets(clampedPart)
        const selectedSet = route.set ? sets.find((s) => s.id === route.set) : null
        if (selectedSet) {
          return (
            <RefCdiPracticeSession
              skill={area}
              set={selectedSet}
              part={clampedPart}
              track={track}
              backHref={refPartPracticeHref(area, clampedPart, track)}
              backLabel={`Back to ${skillMeta.unit} ${clampedPart} practice sets`}
            />
          )
        }
        return (
          <div className="iec-part-shell">
            <RefLessonNav
              skill={area}
              mode="practice"
              part={clampedPart}
              track={track}
              isIntro={false}
            />
            <RefPartPracticePicker
              skill={area}
              part={clampedPart}
              track={track}
              sets={sets}
            />
            <RefLessonFoot
              skill={area}
              mode="practice"
              part={clampedPart}
              track={track}
              isShortDrill={false}
            />
          </div>
        )
      }

      return (
        <div className="iec-part-shell">
          <RefLessonNav
            skill={area}
            mode={isPractice ? 'practice' : 'study'}
            part={clampedPart}
            track={track}
            isIntro={isIntro}
            onOpenFocus={!isPractice ? () => setPartFocusOpen(true) : undefined}
          />
          {!isPractice ? (
            <RefPartStudy
              key={`${area}-${clampedPart}-${track}`}
              skill={area}
              part={clampedPart}
              track={track}
              isIntro={isIntro}
              Body={SkillBody}
              focusOpen={partFocusOpen}
              onCloseFocus={() => setPartFocusOpen(false)}
            />
          ) : (
            <>
              <SkillBody part={clampedPart} practice track={track} />
              <RefLessonFoot
                skill={area}
                mode="practice"
                part={clampedPart}
                track={track}
                isShortDrill={isShortDrill}
              />
            </>
          )}
        </div>
      )
    }

    return (
      <RefHomeView
        track={track}
        onChangeTrack={handleChangeTrack}
        store={store}
      />
    )
  }

  return (
    <div className="ie2-root">
      <div className="ie2-ref">
        <RefNotebookProvider
          title={pageTitle}
          routeHref={`#${route.path}`}
          track={track}
          onChangeTrack={handleChangeTrack}
        >
          <div className="ie2-ref-bar">
            <div className="ie2-ref-bar-inner">
              <nav className="ie2-ref-crumbs" aria-label="IELTS breadcrumb">
                <a href={refHomeHref(track)}>IELTS</a>
                {crumbNode && (
                  <>
                    <IconChevronRight size={15} />
                    {crumbNode}
                  </>
                )}
              </nav>
              <div className="ie2-ref-bar-actions">
                {!hideNotebookInSim && <RefNotebookButton />}
              </div>
            </div>
          </div>

          <div className="ie2-ref-main" key={`${route.path}-${track}`}>
            {renderContent()}
          </div>
        </RefNotebookProvider>
      </div>
    </div>
  )
}
