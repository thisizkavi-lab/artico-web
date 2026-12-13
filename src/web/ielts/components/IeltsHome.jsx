/**
 * Purposeful, Calm IELTS Course Hub.
 * Shows active track, resumable work if any, all 6 core destinations with real
 * lesson & practice counts + completion progress, and direct Guided / Language entry.
 */
import React from 'react'

function HubIcon({ id }) {
  const props = {
    viewBox: '0 0 24 24',
    width: 21,
    height: 21,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.85,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }
  switch (id) {
    case 'overview':
      return <svg {...props}><circle cx="12" cy="12" r="9.5" /><polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" /></svg>
    case 'listening':
      return <svg {...props}><path d="M4 13v-1a8 8 0 0 1 16 0v1" /><rect x="3" y="13" width="3.5" height="6" rx="1.5" /><rect x="17.5" y="13" width="3.5" height="6" rx="1.5" /></svg>
    case 'reading':
      return <svg {...props}><path d="M3.5 5.5A2.5 2.5 0 0 1 6 3h4.5A2.5 2.5 0 0 1 13 5.5V19a2 2 0 0 0-2-2H5.5a2 2 0 0 1-2-2V5.5Z" /><path d="M20.5 5.5A2.5 2.5 0 0 0 18 3h-4.5A2.5 2.5 0 0 0 11 5.5V19a2 2 0 0 1 2-2h5.5a2 2 0 0 0 2-2V5.5Z" /></svg>
    case 'writing':
      return <svg {...props}><path d="M13 3.5H6.5A2.5 2.5 0 0 0 4 6v12a2.5 2.5 0 0 0 2.5 2.5h11A2.5 2.5 0 0 0 20 18v-5.5" /><path d="M18.6 3.9a1.8 1.8 0 0 1 2.5 2.5l-6.6 6.6-3.2.8.8-3.2 6.5-6.7Z" /></svg>
    case 'speaking':
      return <svg {...props}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0" /><path d="M12 17.5V21M9 21h6" /></svg>
    case 'guided':
      return <svg {...props}><circle cx="12" cy="12" r="9" /><path d="M12 8v4l2.5 2.5" /></svg>
    default:
      return <svg {...props}><rect x="5" y="4.5" width="14" height="16.5" rx="2.2" /><path d="M8.5 10.5l1.2 1.2 2.3-2.3M14 10.5h2M8.5 15l1.2 1.2 2.3-2.3M14 15h2" /></svg>
  }
}

export function IeltsHome({ store, track, mode = 'study', counts }) {
  const completed = store.completedLessons || {}
  const doneCount = (ids) => ids.filter((id) => Boolean(completed[id])).length
  const activeMock = store.mockAttempts.find((m) => m.status === 'active')
  const activePractice = store.practiceAttempts.find((a) => a.status === 'active')

  const trackLabel = track === 'gt' ? 'IELTS General Training' : 'IELTS Academic'
  const skillMode = mode === 'practice' ? 'practice' : 'study'

  const cards = [
    {
      id: 'overview',
      wide: true,
      title: 'Everything about IELTS',
      desc: 'Exam structure, 2026 computer format, band conversion math, examiner rubrics, and your target study plan.',
      meta: [`${doneCount(counts.overviewIds)} / ${counts.overviewIds.length} lessons`, 'Band calculator & screen tour'],
      href: '#/application/tests/ielts/overview/study',
    },
    {
      id: 'listening',
      title: 'Listening',
      desc: 'Parts 1 to 4 walkthroughs, distractor replay labs, maps, multi-select, and full multi-accent drills.',
      meta: [`${doneCount(counts.listeningIds)} / ${counts.listeningIds.length} study lessons`, `${counts.listeningDrills} full drills`],
      href: `#/application/tests/ielts/listening/${skillMode}`,
    },
    {
      id: 'reading',
      title: 'Reading',
      desc: track === 'gt'
        ? 'GT Sections 1 to 3 speed scanning, all 11 official question types, and full-length passages.'
        : 'Academic Passages 1 to 3, all 11 official question types, paraphrase locking, and 800-word passages.',
      meta: [`${doneCount(counts.readingIds)} / ${counts.readingIds.length} study lessons`, `${counts.readingDrills} full sets (${track === 'gt' ? 'GT' : 'Academic'})`],
      href: `#/application/tests/ielts/reading/${skillMode}?track=${track}`,
    },
    {
      id: 'writing',
      title: 'Writing',
      desc: track === 'gt'
        ? 'Formal, semi-formal & informal letters, all 5 Task 2 essay archetypes, and full Band 6 vs. Band 8 models.'
        : 'All 7 Task 1 visual types, all 5 Task 2 essay archetypes, interactive rubric diffs, and full Band 8 models.',
      meta: [`${doneCount(counts.writingIds)} / ${counts.writingIds.length} study lessons`, `${counts.writingDrills} full prompts`],
      href: `#/application/tests/ielts/writing/${skillMode}?track=${track}`,
    },
    {
      id: 'speaking',
      title: 'Speaking',
      desc: 'Part 1 rhythm, Part 2 60-second prep & full 2-minute models, Part 3 societal framing, and mic practice.',
      meta: [`${doneCount(counts.speakingIds)} / ${counts.speakingIds.length} study lessons`, `${counts.speakingDrills} audio drills`],
      href: `#/application/tests/ielts/speaking/${skillMode}`,
    },
    {
      id: 'mock',
      wide: true,
      title: 'Guided Tests & CD-IELTS Mock Simulator',
      desc: 'Unseen annotated Guided Tests exposing real exam traps, plus full 4-skill and single-skill IELTS on Computer simulations with persistent diagnostics.',
      meta: [`${counts.guidedSets} unseen Guided Tests`, `${counts.mockForms} full unseen CD-IELTS Forms`],
      href: `#/application/tests/ielts/mock/practice?track=${track}`,
    },
  ]

  return (
    <div className="ie2-wrap" style={{ paddingTop: 28 }}>
      <header className="ie2-home-head" style={{ marginBottom: 28 }}>
        <div>
          <div className="vd-crumb" style={{ marginBottom: 8 }}>
            <a href="#/application/tests">English Tests</a>
            <span aria-hidden="true">›</span>
            <span>{trackLabel}</span>
          </div>
          <h1 className="ie2-home-title" aria-label={trackLabel}>IELTS</h1>
          <p className="ie2-home-sub">
            Study how each part works, practice with exam-length sets, and sit full IELTS on Computer mocks.
          </p>
        </div>
        {store.plan?.targetBand && (
          <a href="#/application/tests/ielts/overview/study?unit=ov-07" className="ie2-top-link">
            Target Band {store.plan.targetBand}
            {store.plan.examDate ? ` · ${store.plan.examDate}` : ''}
          </a>
        )}
      </header>

      {(activeMock || activePractice) && (
        <div className="ie2-resume-strip">
          <div>
            <strong>Continue where you left off</strong>
            <span>
              {activeMock
                ? `${activeMock.formTitle} (${activeMock.sitting} sitting in progress)`
                : `${activePractice.title} (${activePractice.skill} practice in progress)`}
            </span>
          </div>
          <a
            className="ie2-btn"
            href={
              activeMock
                ? `#/application/tests/ielts/simulation/practice?form=${activeMock.formId}&attempt=${activeMock.id}`
                : `#/application/tests/ielts/${activePractice.skill}/practice?task=${activePractice.taskId}&attempt=${activePractice.id}`
            }
          >
            Resume now
          </a>
        </div>
      )}

      <nav className="ie2-hub-grid" aria-label="IELTS sections">
        {cards.map((card) => (
          <a
            key={card.id}
            href={card.href}
            className={`ie2-hub-card${card.wide ? ' is-wide' : ''}`}
          >
            <span className="ie2-hub-icon">
              <HubIcon id={card.id} />
            </span>
            <span className="ie2-hub-copy">
              <strong>{card.title}</strong>
              <p>{card.desc}</p>
              <span className="ie2-hub-meta">
                {card.meta.map((m) => <span key={m}>{m}</span>)}
              </span>
            </span>
            <svg className="ie2-hub-chev" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m9 6 6 6-6 6" />
            </svg>
          </a>
        ))}
      </nav>

      <div className="ie2-hub-secondary">
        <a href={`#/application/tests/ielts/guided/study?track=${track}`} className="ie2-task-row">
          <div>
            <strong>Annotated Guided Tests</strong>
            <span className="ie2-task-meta">
              <span>Unseen walkthroughs with pre-question checkpoints &amp; trap autopsies</span>
            </span>
          </div>
          <span className="ie2-btn-ghost">Open</span>
        </a>
        <a href="#/application/tests/ielts/language/study" className="ie2-task-row">
          <div>
            <strong>Language &amp; Criteria Reference Bank</strong>
            <span className="ie2-task-meta">
              <span>Precision distinctions, collocations, Task 1 frames &amp; grammar repairs</span>
            </span>
          </div>
          <span className="ie2-btn-ghost">Browse</span>
        </a>
      </div>
    </div>
  )
}
