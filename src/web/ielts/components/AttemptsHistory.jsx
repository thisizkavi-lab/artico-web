/**
 * Persistent My Attempts & Resume Dashboard.
 * Ensures zero lost work: every active or completed Practice Drill and CD-IELTS
 * Mock Sitting can be resumed or reviewed in 1 click.
 */
import React from 'react'

function formatDate(ts) {
  try {
    return new Date(ts).toLocaleDateString('en', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}

export function AttemptsHistory({ store, onDeleteAttempt }) {
  const mocks = [...store.mockAttempts].reverse()
  const practices = [...store.practiceAttempts].reverse()

  return (
    <div className="ie2-wrap">
      <header className="ie2-skill-head">
        <div>
          <h1>My Attempts &amp; Saved Reports</h1>
          <p>
            All Practice drills and full CD-IELTS Mock simulations stay saved on this device so you can pause, study a weak unit, and return without losing work.
          </p>
        </div>
      </header>

      <section className="ie2-card">
        <h2>CD-IELTS Mock Sittings ({mocks.length})</h2>
        {mocks.length === 0 ? (
          <p className="ie2-home-sub">
            No mock sittings recorded yet. Start from{' '}
            <a href="#/application/tests/ielts/mock/practice">Mock Tests</a>.
          </p>
        ) : (
          <div className="ie2-task-list">
            {mocks.map((m) => (
              <div key={m.id} className="ie2-task-row">
                <div>
                  <strong>{m.formTitle} · {m.sitting === 'full' ? 'Full 4-Skill Sitting' : `${m.sitting} Sitting`}</strong>
                  <div className="ie2-task-meta">
                    <span>{m.track === 'gt' ? 'General Training' : 'Academic'}</span>
                    <span>Started {formatDate(m.startedAt)}</span>
                    {m.report?.listening && (
                      <span>Listening {m.report.listening.correctCount}/40 (Band {m.report.listening.bandInfo?.formatted})</span>
                    )}
                    {m.report?.reading && (
                      <span>Reading {m.report.reading.correctCount}/40 (Band {m.report.reading.bandInfo?.formatted})</span>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className={`ie2-status-pill ${m.status === 'completed' ? 'is-done' : 'is-active'}`}>
                    {m.status === 'completed' ? 'Completed' : 'In progress'}
                  </span>
                  <a
                    className="ie2-btn-secondary"
                    href={`#/application/tests/ielts/simulation/practice?form=${m.formId}&attempt=${m.id}`}
                  >
                    {m.status === 'completed' ? 'View report' : 'Resume'}
                  </a>
                  <button
                    type="button"
                    className="ie2-btn-ghost"
                    onClick={() => onDeleteAttempt('mock', m.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="ie2-card">
        <h2>Focused Skill Practice Drills ({practices.length})</h2>
        {practices.length === 0 ? (
          <p className="ie2-home-sub">
            No practice attempts saved yet. Open Listening, Reading, Writing, or Speaking Practice to begin.
          </p>
        ) : (
          <div className="ie2-task-list">
            {practices.map((a) => (
              <div key={a.id} className="ie2-task-row">
                <div>
                  <strong>{a.title}</strong>
                  <div className="ie2-task-meta">
                    <span style={{ textTransform: 'capitalize' }}>{a.skill}</span>
                    <span>{a.timed ? 'Timed' : 'Untimed'}</span>
                    <span>{formatDate(a.startedAt)}</span>
                    {a.scoreSummary && typeof a.scoreSummary.correctCount === 'number' && (
                      <span>Score {a.scoreSummary.correctCount}/{a.scoreSummary.total}</span>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className={`ie2-status-pill ${a.status === 'completed' ? 'is-done' : 'is-active'}`}>
                    {a.status === 'completed' ? 'Completed' : 'Paused / Active'}
                  </span>
                  <a
                    className="ie2-btn-secondary"
                    href={`#/application/tests/ielts/${a.skill}/practice?task=${a.taskId}&attempt=${a.id}`}
                  >
                    {a.status === 'completed' ? 'Review' : 'Resume'}
                  </a>
                  <button
                    type="button"
                    className="ie2-btn-ghost"
                    onClick={() => onDeleteAttempt('practice', a.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
