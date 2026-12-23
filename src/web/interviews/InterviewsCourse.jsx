// Native Artico Interviews experience:
// Landing (Courses / My Space), The big picture, Job Interviews & Admissions/Scholarships courses,
// Question library, My Space, Answer Builder desk, Typst PDF Document Tools, and Rehearsal Studio.

import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CourseLinks } from '../ApplicationCourseHeader'
import { useLanguage } from '../Language'
import '../jobs/jobs.css'
import './styles/index.css'
import {
  attemptStorageKey,
  commitInterviewsStore,
  createEmptyAttempt,
  getFamilyQuestion,
  getGuidedQuestion,
  getGuideline,
  insertPhraseAtCaret,
  INTERVIEW_CURRICULUM_BANK,
  INTERVIEW_PATHWAYS,
  loadInterviewsStore,
  resolveActiveNotes,
} from './interviewsData'
import { interviewCourseGroup, interviewCourseLabel, interviewsHref } from './interviewsNavigation'
import { InterviewsHome, InterviewsTabs } from './InterviewsNav'
import UnifiedQuestionBank from './UnifiedQuestionBank'
import MySpaceWorkspace, { NotesLibrary, spaceText } from './MySpaceWorkspace'
import AnswerBuilderHub from './AnswerBuilderHub'
import WritingDesk from './WritingDesk'
import { articoDeskInsert, articoDeskSelectedWords } from './deskInsertion'
import { getStudioFollowUpAudio, getStudioPromptAudio } from './studio/studioAudioManifest'

const DocumentWorkspace = lazy(() => import('./documents/DocumentWorkspace'))
const RehearsalStudio = lazy(() => import('./studio/RehearsalStudio'))

function ActionButton({ children, onClick, primary = false, ...rest }) {
  return (
    <button
      type="button"
      className={'jc2-btn' + (primary ? ' jc2-btn-primary' : '')}
      onClick={onClick}
      {...rest}
    >
      {children}
    </button>
  )
}

function PanelSection({ children, className = '', ...rest }) {
  return (
    <section className={'jc2-panel ' + className} {...rest}>
      {children}
    </section>
  )
}

function TextField({ id, label, value, onChange, rows = 4, placeholder }) {
  return (
    <div className="jc2-field">
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        className="jc2-textarea"
        rows={rows}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

function PageHeading({ title, eyebrow, headingRef }) {
  return (
    <header className="jc2-page-head iar-heading">
      {eyebrow && <p className="iar-kicker">{eyebrow}</p>}
      <h1 tabIndex={-1} ref={headingRef}>
        {title}
      </h1>
    </header>
  )
}

function normalizeLegacyRoute(route) {
  const sec = route?.section || 'home'
  if (sec === 'curriculum') return { section: 'home', panel: 'jobs', pathway: 'job', family: undefined }
  if (sec === 'resume') return { section: 'space', panel: 'cv', pathway: 'job', family: undefined }
  if (sec === 'cover-letter') return { section: 'space', panel: 'letter', pathway: 'job', family: undefined }
  if (sec === 'stories') return { section: 'space', panel: 'evidence', pathway: 'job', family: undefined }
  if (sec === 'mock') return { section: 'space', panel: 'rehearse', pathway: 'job', family: undefined }
  return { section: sec, panel: route?.panel, pathway: route?.pathway, family: route?.family }
}

let lastFocusKey = null

export default function InterviewsCourse({ route }) {
  const { language } = useLanguage()
  const ja = language === 'ja'
  const trSpace = (s) => spaceText(ja, s)

  const normalized = normalizeLegacyRoute(route)
  const section = normalized.section
  const panel = normalized.panel
  const family = normalized.family

  const [storeState, setStoreState] = useState(() => loadInterviewsStore())
  const store = storeState.store
  const canSave = storeState.canSave

  const [statusMessage, setStatusMessage] = useState('')
  const [copyMessage, setCopyMessage] = useState('')
  const [decodeIndex, setDecodeIndex] = useState(-1)
  const headingRef = useRef(null)
  const draftRef = useRef(null)

  const pathway = INTERVIEW_PATHWAYS.find((p) => p.id === (normalized.pathway || store.pathway)) || INTERVIEW_PATHWAYS[0]
  const attemptKey = attemptStorageKey(pathway.id, family)
  const attempt = store.attempts[attemptKey] || createEmptyAttempt()
  const questionData = family === undefined ? getGuidedQuestion(pathway) : getFamilyQuestion(pathway, family)
  const guideline = getGuideline(pathway.id, family)
  const rawNotes = attempt.notes || []
  const activeNotes = resolveActiveNotes(attempt)
  const hasBuilderNotes = attempt.builderNotes?.some((e) => e?.trim())
  const stage = attempt.stage
  const isDeskActive = section === 'practice' && panel === 'builder'

  const updateStore = (updater) => {
    const result = commitInterviewsStore(updater, store)
    setStoreState(result)
    return result.canSave
  }

  const updateAttempt = (patch) =>
    updateStore((prev) => {
      const current = prev.attempts[attemptKey] || createEmptyAttempt()
      const delta = typeof patch === 'function' ? patch(current) : patch
      return {
        ...prev,
        pathway: pathway.id,
        attempts: {
          ...prev.attempts,
          [attemptKey]: {
            ...(!prev.attempts[attemptKey] && isDeskActive ? { savedNote: false } : {}),
            ...current,
            ...delta,
            touched: Date.now(),
          },
        },
      }
    })

  useEffect(() => {
    setStatusMessage('')
    setCopyMessage('')
    if (section === 'practice' && panel === 'builder' && attempt.deskMode === 'custom' && !attempt.deskCustomLabels) {
      updateAttempt({ deskCustomLabels: [...(store.deskCustomLabels?.[pathway.id] || [])] })
    }
  }, [section, attemptKey, panel])

  const focusSignature = [
    section,
    panel,
    pathway.id,
    family,
    section === 'practice' ? stage : section === 'studio' ? attempt.part : '',
    section === 'studio' && Boolean(attempt.freshWording),
  ].join(':')

  useLayoutEffect(() => {
    if (lastFocusKey && lastFocusKey !== focusSignature) {
      headingRef.current?.focus({ preventScroll: false })
    }
    lastFocusKey = focusSignature
  }, [focusSignature])

  const selectedTab =
    section === 'practice'
      ? panel === 'builder'
        ? 'space'
        : 'questions'
      : section === 'studio'
        ? 'space'
        : section

  const draftView = attempt.draftView || 'full'
  const storageNotice = canSave
    ? 'Your drafts stay in this browser; Artico does not record you here.'
    : 'This browser would not save your draft. Copy it before closing this tab.'

  const navigateTo = (nextSection) => {
    window.location.hash = interviewsHref(nextSection, pathway.id, family).slice(1)
  }

  const setIndexedNote = (fieldName, idx, value) => {
    updateAttempt((cur) => {
      const next = [...(cur[fieldName] || [])]
      next[idx] = value
      return { [fieldName]: next }
    })
  }

  const goStudio = (mode) => {
    const patch = { stage: 'saved' }
    if (mode) {
      patch.draftView = mode
      patch.freshWording = false
    }
    updateAttempt(patch)
    navigateTo('studio')
  }

  const saveAndRehearse = () => {
    if (!attempt.draft?.trim()) {
      setStatusMessage('Write a few words, or try it aloud instead.')
      draftRef.current?.focus()
      return
    }
    goStudio('full')
  }

  const resetForFreshTake = () => {
    const prior = {
      take: attempt.take || '',
      oral: attempt.takeOral,
      probe: attempt.probeAnswer || '',
      probeOral: attempt.probeOral,
      ask: attempt.ask || '',
      askOral: attempt.askOral,
      probeQuestion: questionData.ask,
      question: attempt.takeQuestion || questionData.q,
      fitNote: attempt.fitNote || '',
    }
    updateAttempt({
      part: 'take',
      history: [...(attempt.history || []), prior],
      take: '',
      freshTake: '',
      takeOral: false,
      ticks: {},
      probeAnswer: '',
      probeOral: false,
      ask: '',
      askOral: false,
      fitNote: '',
      draftView: 'full',
      freshWording: false,
      version: (attempt.version || 0) + 1,
    })
  }

  const copyDraftText = async () => {
    setCopyMessage('')
    try {
      await navigator.clipboard.writeText(attempt.draft || '')
      setCopyMessage('Draft copied.')
    } catch {
      setCopyMessage('Select the draft and copy it manually.')
    }
  }

  const insertGuidedPhrase = (phrase) => {
    const curText = attempt.draft || ''
    const result = insertPhraseAtCaret(curText, draftRef.current?.selectionEnd ?? curText.length, phrase)
    updateAttempt({ draft: result.value })
    setStatusMessage('Phrase inserted. Finish it with your own words.')
    requestAnimationFrame(() => {
      draftRef.current?.focus()
      draftRef.current?.setSelectionRange(result.caret, result.caret)
    })
  }

  // Build ordered workspace items from persisted attempts (exact legacy ID preservation)
  const workspaceItems = Object.entries(store.attempts)
    .filter(
      ([, a]) =>
        a.draft?.trim() ||
        a.takeOral ||
        a.take?.trim() ||
        a.stage === 'saved' ||
        a.notes?.some(Boolean) ||
        a.builderNotes?.some((e) => e?.trim()) ||
        a.deskCustomNotes?.some((e) => e?.trim()) ||
        a.deskStrokes?.length ||
        a.savedNote === true,
    )
    .reverse()
    .sort((a, b) => (b[1].touched || 0) - (a[1].touched || 0))
    .map(([key, a]) => {
      const [pId, fRaw] = key.split(':')
      const pw = INTERVIEW_PATHWAYS.find((item) => item.id === pId)
      if (!pw || !/^(?:guided|[0-9]|5-scores)$/.test(fRaw || '')) return null
      const f =
        fRaw === 'guided'
          ? undefined
          : pId === 'research' && fRaw === '5'
            ? '5-overlap'
            : fRaw === '5-scores'
              ? '5'
              : fRaw
      const qObj = fRaw === 'guided' ? getGuidedQuestion(pw) : getFamilyQuestion(pw, f)
      const hasWork = Boolean(
        a.draft?.trim() ||
          a.builderNotes?.some((e) => e?.trim()) ||
          a.deskCustomNotes?.some((e) => e?.trim()) ||
          a.deskStrokes?.length,
      )
      return {
        href: interviewsHref('studio', pw.id, f),
        editHref: interviewsHref('practice', pw.id, f, 'builder'),
        preview: a.draft?.trim() || '',
        savedNote: a.savedNote,
        updatedAt: a.touched || 0,
        hasWork,
        title: qObj.q,
        detail: pw.name,
        description: a.part === 'review' ? 'Review your rehearsal' : 'Continue rehearsal',
        finished: a.part === 'review',
      }
    })
    .filter(Boolean)

  const tabs = <InterviewsTabs selected={selectedTab} pathway={pathway.id} ja={ja} />

  // 1. Landing / Overview / Course Outline
  if (section === 'home') {
    const courseTabs =
      panel === 'jobs' || panel === 'academia' ? (
        <InterviewsTabs selected="home" pathway={panel === 'jobs' ? 'job' : 'phd'} ja={ja} />
      ) : (
        tabs
      )
    return <InterviewsHome panel={panel} tabs={courseTabs} focusRef={headingRef} />
  }

  // 2. Unified Question Bank
  if (section === 'questions') {
    const tracks = INTERVIEW_PATHWAYS.map((p) => {
      const families = [
        ...INTERVIEW_CURRICULUM_BANK.lessons.map((_, idx) => idx),
        ...(p.id === 'research' ? ['5-overlap'] : []),
        null,
      ]
      return {
        id: p.id,
        name: p.name,
        questions: families.map((f) => ({
          family: f,
          title: f === null ? 'Guided rehearsal' : INTERVIEW_CURRICULUM_BANK.lessons[f === '5-overlap' ? 5 : f].n,
          question: (f === null ? getGuidedQuestion(p) : getFamilyQuestion(p, f)).q,
          href: interviewsHref('practice', p.id, f),
          builderHref: interviewsHref('practice', p.id, f, 'builder'),
          studioHref: interviewsHref('studio', p.id, f),
        })),
      }
    })
    return (
      <div className="jc2-page ac-home iar-page auc-bank-page" lang={ja ? 'ja' : 'en'}>
        {tabs}
        <UnifiedQuestionBank
          japanese={ja}
          selected={pathway.id}
          tracks={tracks}
          courseHref={interviewsHref('home', undefined, undefined, interviewCourseGroup(pathway.id))}
          groupHref={(g) => interviewsHref('questions', g === 'jobs' ? 'job' : 'phd')}
        />
      </div>
    )
  }

  // 3. My Space & Panels (Builder Hub, Notes Library, Documents, Rehearse Chooser, Legacy panels)
  if (section === 'space') {
    const names = {
      answers: 'My answers',
      phrases: 'Saved phrases',
      materials: 'Application materials',
      cv: 'Résumé / CV',
      letter: 'Cover letter',
      sop: 'Statement of purpose',
      builder: 'Answer Builder',
      evidence: 'Story bank',
      rehearse: 'Choose a rehearsal',
    }
    const builderTracks = INTERVIEW_PATHWAYS.map((p) => {
      const families = [
        ...INTERVIEW_CURRICULUM_BANK.lessons.map((_, idx) => idx),
        ...(p.id === 'research' ? ['5-overlap'] : []),
        null,
      ]
      return {
        id: p.id,
        name: trSpace(p.name),
        questions: families.map((f) => ({
          family: f,
          title: f === null ? 'Guided rehearsal' : INTERVIEW_CURRICULUM_BANK.lessons[f === '5-overlap' ? 5 : f].n,
          question: (f === null ? getGuidedQuestion(p) : getFamilyQuestion(p, f)).q,
          href: interviewsHref('practice', p.id, f, 'builder'),
        })),
      }
    })

    return (
      <div className="jc2-page ac-home iar-page" lang={ja ? 'ja' : 'en'}>
        {panel === 'answers' ? null : panel ? (
          <PageHeading title={trSpace(names[panel] || panel)} eyebrow={trSpace('My Space')} headingRef={headingRef} />
        ) : (
          <PageHeading title={trSpace('My Space')} headingRef={headingRef} />
        )}
        {tabs}

        {!panel && (
          <MySpaceWorkspace
            items={workspaceItems}
            panel={(p) => interviewsHref('space', pathway.id, undefined, p)}
            canSave={canSave}
            japanese={ja}
          />
        )}

        {panel === 'answers' && (
          <NotesLibrary
            japanese={ja}
            items={workspaceItems}
            headingRef={headingRef}
            backHref={interviewsHref('space', pathway.id)}
            builderHref={interviewsHref('space', pathway.id, undefined, 'builder')}
          />
        )}

        {panel === 'phrases' && (
          <PanelSection>
            {store.phrases.length > 0 ? (
              <ul className="iar-phrases">
                {store.phrases.map((phrase) => (
                  <li key={phrase}>
                    <span>{phrase}</span>
                    <ActionButton
                      onClick={() =>
                        updateStore((prev) => ({
                          ...prev,
                          phrases: prev.phrases.filter((x) => x !== phrase),
                        }))
                      }
                    >
                      {trSpace('Remove')}
                    </ActionButton>
                  </li>
                ))}
              </ul>
            ) : (
              <p>{trSpace('Save useful wording from the language help in any rehearsal.')}</p>
            )}
          </PanelSection>
        )}

        {panel === 'builder' && (
          <AnswerBuilderHub
            japanese={ja}
            items={workspaceItems}
            selected={pathway.id}
            tracks={builderTracks}
            trackHref={(tId) => interviewsHref('space', tId, undefined, 'builder')}
            backHref={interviewsHref('space', pathway.id)}
            notesHref={interviewsHref('space', pathway.id, undefined, 'answers')}
          />
        )}

        {['cv', 'letter', 'sop'].includes(panel) && (
          <Suspense fallback={<p className="jc2-muted" role="status">{ja ? '書類ツールを読み込み中…' : 'Loading document tool…'}</p>}>
            <DocumentWorkspace
              kind={panel}
              japanese={ja}
              career={store.career || {}}
              updateCareer={(patch) =>
                updateStore((prev) => ({
                  ...prev,
                  career: { ...(prev.career || {}), ...patch },
                }))
              }
              questionHref={interviewsHref(
                'practice',
                panel === 'sop' && !['phd', 'award'].includes(pathway.id) ? 'phd' : pathway.id,
                panel === 'cv' ? 2 : 1,
                'builder',
              )}
              canSave={canSave}
            />
          </Suspense>
        )}

        {panel === 'evidence' && (
          <PanelSection>
            <TextField
              id="iar-career-evidence"
              label={trSpace('Stories to draw on')}
              placeholder={trSpace('What happened, what did you do, and what changed?')}
              rows={8}
              value={store.career?.evidence}
              onChange={(val) =>
                updateStore((prev) => ({
                  ...prev,
                  career: { ...(prev.career || {}), evidence: val },
                }))
              }
            />
          </PanelSection>
        )}

        {panel === 'rehearse' && (
          <>
            {workspaceItems.length > 0 && (
              <CourseLinks
                title={trSpace('Your saved rehearsals')}
                items={workspaceItems.map((e) => ({ ...e, detail: trSpace(e.detail) }))}
                layout="list"
              />
            )}
            <CourseLinks
              title={trSpace(workspaceItems.length ? 'Try another interview' : 'Pick an interview')}
              items={['job', 'phd'].map((id) => ({
                href: interviewsHref('questions', id),
                title: interviewCourseLabel(id, ja),
                description: trSpace('Practise aloud with or without notes.'),
              }))}
              layout="list"
            />
          </>
        )}

        {panel === 'materials' && (
          <PanelSection className="iar-career">
            <TextField
              id="iar-career-cv"
              label={trSpace('CV notes')}
              placeholder={trSpace('What did you do? Add one result or detail you can explain in an interview.')}
              value={store.career?.cv}
              onChange={(val) =>
                updateStore((prev) => ({ ...prev, career: { ...(prev.career || {}), cv: val } }))
              }
            />
            <TextField
              id="iar-career-letter"
              label={trSpace('Cover letter notes')}
              placeholder={trSpace('Why this opportunity? Write a reason and an example in your own words.')}
              value={store.career?.letter}
              onChange={(val) =>
                updateStore((prev) => ({ ...prev, career: { ...(prev.career || {}), letter: val } }))
              }
            />
            <TextField
              id="iar-career-evidence"
              label={trSpace('Stories to draw on')}
              placeholder={trSpace('What happened, what did you do, and what changed?')}
              value={store.career?.evidence}
              onChange={(val) =>
                updateStore((prev) => ({ ...prev, career: { ...(prev.career || {}), evidence: val } }))
              }
            />
          </PanelSection>
        )}

        {panel && panel !== 'builder' && panel !== 'answers' && (
          <p className="iar-slot">
            <a href={interviewsHref('space', pathway.id)}>{trSpace('Back to My Space')}</a>
          </p>
        )}

        {panel && (
          <p className="jc2-muted iar-data-note">
            {panel === 'answers'
              ? canSave
                ? ja ? 'ノートはこのブラウザーに保存されます。' : 'Your notes stay in this browser.'
                : trSpace(storageNotice)
              : trSpace(storageNotice)}
          </p>
        )}
      </div>
    )
  }

  // 4. Answer Builder Writing Desk (section === 'practice' && panel === 'builder')
  if (section === 'practice' && panel === 'builder') {
    const deskMode = ['freeform', 'outline', 'custom'].includes(attempt.deskMode)
      ? attempt.deskMode
      : hasBuilderNotes
        ? 'outline'
        : 'freeform'
    const lexiconMode = ['closed', 'compact', 'expanded'].includes(attempt.lexiconMode)
      ? attempt.lexiconMode
      : 'compact'

    const hasOwnWork = () =>
      Boolean(attempt.draft?.trim() || activeNotes.some((n) => n?.trim()) || attempt.deskStrokes?.length)

    return (
      <div className="jc2-page iar-page artico-desk-page" lang={ja ? 'ja' : 'en'}>
        {tabs}
        <WritingDesk
          question={questionData.q}
          pathwayName={interviewCourseLabel(pathway.id, ja)}
          pathway={pathway.id}
          family={family}
          aim={guideline.aim}
          japanese={ja}
          draft={attempt.draft || ''}
          draftRef={draftRef}
          headingRef={headingRef}
          notes={attempt.builderNotes || []}
          outlines={guideline.notes || []}
          savedPhrases={store.phrases || []}
          suggestedPhrases={[...new Set([...guideline.phrases, ...(questionData.bank ? [] : questionData.phrases)])]}
          deskMode={deskMode}
          lexiconMode={lexiconMode}
          sketchOpen={Boolean(attempt.deskSketchOpen)}
          sketchStrokes={Array.isArray(attempt.deskStrokes) ? attempt.deskStrokes : []}
          customLabels={attempt.deskCustomLabels || store.deskCustomLabels?.[pathway.id] || []}
          customNotes={attempt.deskCustomNotes || []}
          setDraft={(val) => {
            updateAttempt({ draft: val })
            setStatusMessage('')
            setCopyMessage('')
          }}
          setNote={(idx, val) => setIndexedNote('builderNotes', idx, val)}
          setDeskMode={(mode) =>
            updateAttempt((cur) => ({
              deskMode: mode,
              ...(mode === 'custom' && !cur.deskCustomLabels
                ? { deskCustomLabels: [...(store.deskCustomLabels?.[pathway.id] || [])] }
                : {}),
            }))
          }
          setLexiconMode={(mode) => updateAttempt({ lexiconMode: mode })}
          setSketchOpen={(open) => updateAttempt({ deskSketchOpen: open })}
          setSketchStrokes={(strokes) => updateAttempt({ deskStrokes: strokes })}
          setCustomLabel={(idx, val) =>
            updateStore((prev) => {
              const cur = prev.attempts[attemptKey] || createEmptyAttempt()
              const labels = [...(cur.deskCustomLabels || prev.deskCustomLabels?.[pathway.id] || [])]
              labels[idx] = val
              return {
                ...prev,
                pathway: pathway.id,
                attempts: {
                  ...prev.attempts,
                  [attemptKey]: {
                    ...(!prev.attempts[attemptKey] ? { savedNote: false } : {}),
                    ...cur,
                    deskCustomLabels: labels,
                    touched: Date.now(),
                  },
                },
                deskCustomLabels: {
                  ...(prev.deskCustomLabels || {}),
                  [pathway.id]: labels,
                },
              }
            })
          }
          setCustomNote={(idx, val) => setIndexedNote('deskCustomNotes', idx, val)}
          insertPhrase={(phrase) =>
            articoDeskInsert(draftRef.current, attempt.draft || '', phrase, (val) => updateAttempt({ draft: val }), setStatusMessage, ja)
          }
          savePhrase={(phrase) => {
            const clean = phrase.trim()
            if (clean && clean.length <= 240) {
              updateStore((prev) => ({
                ...prev,
                phrases: prev.phrases.some(
                  (p) => p.trim().replace(/\s+/g, ' ').toLowerCase() === clean.replace(/\s+/g, ' ').toLowerCase(),
                )
                  ? prev.phrases
                  : [...prev.phrases, clean],
              }))
            }
          }}
          removePhrase={(phrase) =>
            updateStore((prev) => ({
              ...prev,
              phrases: prev.phrases.filter((p) => p !== phrase),
            }))
          }
          saveSelection={() => {
            const sel = articoDeskSelectedWords(draftRef.current)
            if (!sel || sel.length > 240) {
              setStatusMessage(
                ja ? '回答内の短い表現を選択してください。' : 'Select a phrase of up to 240 characters in your answer.',
              )
              return
            }
            updateStore((prev) => ({ ...prev, phrases: [...new Set([...prev.phrases, sel])] }))
            setStatusMessage(ja ? 'レキシコンに保存しました。' : 'Saved to Lexicon.')
          }}
          rehearse={() => {
            if (hasOwnWork()) updateAttempt({ savedNote: true })
            if (attempt.part !== 'take') resetForFreshTake()
            if (attempt.draft?.trim()) saveAndRehearse()
            else if (activeNotes.some((e) => e?.trim())) goStudio('cues')
            else goStudio('hide')
          }}
          rehearseWithout={() => {
            if (hasOwnWork()) updateAttempt({ savedNote: true })
            if (attempt.part !== 'take') resetForFreshTake()
            goStudio('hide')
          }}
          canSave={canSave}
          status={statusMessage || copyMessage || ''}
          backHref={interviewsHref('space', pathway.id, undefined, 'builder')}
          notesHref={interviewsHref('space', pathway.id, undefined, 'answers')}
          savedNote={attempt.savedNote === true || (attempt.savedNote === undefined && Boolean(attempt.draft?.trim()))}
          saveNote={() => {
            const ok = updateAttempt({ savedNote: true })
            setStatusMessage(
              ok
                ? ja ? 'マイノートに保存しました。' : 'Saved to My notes.'
                : ja ? 'このタブ内でのみ保存されています。' : 'Kept in this tab only.',
            )
          }}
        />
      </div>
    )
  }

  // 5. Guided Practice (from "Guided practice" link in course modules or Question Bank "Explore")
  if (section === 'practice') {
    const isWrite = questionData.bank || stage === 'write' || stage === 'saved'
    const isDecode = stage === 'decode'
    const hasDraft = Boolean(attempt.draft?.trim())
    const allPhrases = [...new Set([...guideline.phrases, ...(questionData.bank ? [] : questionData.phrases)])]

    return (
      <div className="jc2-page iar-page" lang="en">
        {tabs}
        {isWrite && (
          <a className="iar-editor-back" href={interviewsHref('space', pathway.id, undefined, 'builder')}>
            ← Answer Builder
          </a>
        )}
        <PageHeading
          title={questionData.q}
          eyebrow={`${interviewCourseLabel(pathway.id, ja)} · ${questionData.familyLabel}`}
          headingRef={headingRef}
        />

        <PanelSection className={isWrite ? 'iar-work iar-editor' : 'iar-work'}>
          {isWrite ? (
            <>
              <p className="iar-kicker">{guideline.aim}</p>

              <div className="jc2-field">
                <label htmlFor="iar-draft">Your answer</label>
                <textarea
                  id="iar-draft"
                  ref={draftRef}
                  className="jc2-textarea"
                  rows={5}
                  value={attempt.draft ?? ''}
                  placeholder="Write it the way you’d say it."
                  onChange={(e) => {
                    updateAttempt({ draft: e.currentTarget.value })
                    setStatusMessage('')
                    setCopyMessage('')
                  }}
                />
              </div>

              <details className="iar-language iar-builder-notes" open={hasBuilderNotes || undefined}>
                <summary>Outline</summary>
                <p className="jc2-muted">Use any prompt that helps. A word or two is enough to rehearse from.</p>
                <div className="iar-notes">
                  {guideline.notes.map((prompt, idx) => (
                    <div key={prompt} className="jc2-field">
                      <label htmlFor={`iar-bnote-${idx}`}>{prompt}</label>
                      <input
                        id={`iar-bnote-${idx}`}
                        value={attempt.builderNotes?.[idx] ?? ''}
                        onChange={(e) => setIndexedNote('builderNotes', idx, e.currentTarget.value)}
                      />
                    </div>
                  ))}
                </div>
                {rawNotes.some((n) => n?.trim()) && (
                  <details className="iar-previous-notes">
                    <summary>Previous notes</summary>
                    <ul>
                      {rawNotes
                        .filter((n) => n?.trim())
                        .map((n, i) => (
                          <li key={i}>{n}</li>
                        ))}
                    </ul>
                  </details>
                )}
              </details>

              <details className="iar-language iar-builder-language">
                <summary>Useful phrases</summary>
                <p className="jc2-muted">Choose a phrase to insert where you are writing. Change it to sound like you.</p>
                <div className="iar-phrases">
                  {allPhrases.map((phrase) => {
                    const saved = store.phrases.includes(phrase)
                    return (
                      <div key={phrase} className="iar-phrase-row">
                        <ActionButton onClick={() => insertGuidedPhrase(phrase)}>{phrase}</ActionButton>
                        <ActionButton
                          onClick={() =>
                            updateStore((prev) => ({
                              ...prev,
                              phrases: saved ? prev.phrases.filter((x) => x !== phrase) : [...prev.phrases, phrase],
                            }))
                          }
                        >
                          {saved ? 'Saved' : 'Save phrase'}
                        </ActionButton>
                      </div>
                    )
                  })}
                </div>
              </details>

              <div className="jc2-btn-wrap">
                {hasDraft ? (
                  <ActionButton primary onClick={saveAndRehearse}>
                    Save &amp; rehearse
                  </ActionButton>
                ) : activeNotes.some((e) => e?.trim()) ? (
                  <ActionButton primary onClick={() => goStudio('cues')}>
                    Rehearse from my notes
                  </ActionButton>
                ) : (
                  <ActionButton primary onClick={() => goStudio('hide')}>
                    Try it aloud
                  </ActionButton>
                )}
                {(hasDraft || activeNotes.some((e) => e?.trim())) && (
                  <ActionButton onClick={() => goStudio('hide')}>Try it aloud without notes</ActionButton>
                )}
                {hasDraft && (
                  <ActionButton
                    onClick={() => {
                      setStatusMessage('')
                      void copyDraftText()
                    }}
                  >
                    Copy draft
                  </ActionButton>
                )}
              </div>

              <p className="jc2-muted" role="status">
                {statusMessage ||
                  copyMessage ||
                  (canSave && (hasDraft || hasBuilderNotes) ? 'Saved in My Space. Nothing is recorded.' : storageNotice)}
              </p>
            </>
          ) : (
            <>
              <p className="iar-kicker">{isDecode ? 'Decode the example' : 'Read the example'}</p>
              <p>{questionData.deck}</p>
              <div className="iar-model" aria-label="Fictional Artico example">
                <p className="iar-kicker">Fictional Artico example · transcript</p>
                <p className="iar-speaker">{questionData.clip[1].speaker}</p>
                {questionData.clip.slice(1).map((line, idx) => (
                  <p key={line.id} className={isDecode && decodeIndex === idx ? 'is-marked' : ''}>
                    {line.text}
                  </p>
                ))}
              </div>
              {isDecode && (
                <div className="iar-decode">
                  <div className="jc2-btn-wrap" role="group" aria-label="Parts of the answer">
                    {questionData.tags.map((tag, idx) => (
                      <ActionButton
                        key={tag}
                        aria-pressed={decodeIndex === idx}
                        onClick={() => setDecodeIndex(idx)}
                      >
                        {tag}
                      </ActionButton>
                    ))}
                  </div>
                  <p aria-live="polite">
                    {decodeIndex >= 0 ? questionData.details[decodeIndex] : 'Pick a part of the answer to see what it does.'}
                  </p>
                </div>
              )}
              <div className="jc2-btn-wrap">
                <ActionButton
                  primary
                  onClick={() => updateAttempt({ stage: isDecode ? 'write' : 'decode' })}
                >
                  {isDecode ? 'Make it my answer' : 'Decode the example'}
                </ActionButton>
                {!isDecode && (
                  <ActionButton onClick={() => updateAttempt({ stage: 'write' })}>Go to my answer</ActionButton>
                )}
              </div>
            </>
          )}
        </PanelSection>

        {isWrite && !questionData.bank && (
          <details className="jc2-panel">
            <summary>Read the fictional example again</summary>
            {questionData.clip.slice(1).map((line) => (
              <p key={line.id}>{line.text}</p>
            ))}
          </details>
        )}

        <p className="iar-slot">
          <a href={interviewsHref('home')}>Change interview type</a>
        </p>
      </div>
    )
  }

  // 6. Rehearsal Studio
  if (section === 'studio') {
    const cueList = (attempt.cues?.some((e) => e?.trim()) ? attempt.cues : activeNotes).filter(
      (e) => typeof e === 'string' && e.trim(),
    )
    const initialCueMode = draftView === 'hide' ? 'hidden' : draftView === 'cues' ? 'cues' : 'draft'
    return (
      <div className="jc2-page iar-page artico-studio-page" lang={ja ? 'ja' : 'en'}>
        {tabs}
        <Suspense fallback={<p className="jc2-muted" role="status">{ja ? 'リハーサルスタジオを準備中…' : 'Preparing Rehearsal Studio…'}</p>}>
          <RehearsalStudio
            japanese={ja}
            question={questionData.q}
            pathwayName={interviewCourseLabel(pathway.id, ja)}
            draft={attempt.draft || ''}
            cues={cueList}
            headingRef={headingRef}
            backHref={interviewsHref('practice', pathway.id, family, 'builder')}
            notesHref={interviewsHref('space', pathway.id, undefined, 'answers')}
            sessionKey={attemptKey}
            initialCueMode={initialCueMode}
            audioSrc={getStudioPromptAudio(questionData.q)}
            followUp={questionData.ask}
            followUpAudioSrc={getStudioFollowUpAudio(questionData.ask)}
          />
        </Suspense>
      </div>
    )
  }

  return null
}
