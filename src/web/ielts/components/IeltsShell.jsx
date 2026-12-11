/**
 * Shared Top Context Bar for Artico IELTS v2.
 * Provides ONE persistent Academic / General Training track selector,
 * active-attempt counter, and direct jumps to Language Bank & My Attempts.
 */
import React from 'react'

export function IeltsShell({ route, store, onChangeTrack, children }) {
  const track = route.track || store.track || 'academic'
  const sharedSkill = route.area === 'listening' || route.area === 'speaking'
  const activeCount =
    store.practiceAttempts.filter((a) => a.status === 'active').length +
    store.mockAttempts.filter((m) => m.status === 'active').length

  return (
    <div className="ie2-root">
      <div className="ie2-topbar">
        <div className="ie2-topbar-left">
          <div className="ie2-track-switch" role="group" aria-label="IELTS exam track">
            <button
              type="button"
              className={track === 'academic' ? 'is-active' : ''}
              aria-pressed={track === 'academic'}
              onClick={() => onChangeTrack('academic')}
            >
              Academic
            </button>
            <button
              type="button"
              className={track === 'gt' ? 'is-active' : ''}
              aria-pressed={track === 'gt'}
              onClick={() => onChangeTrack('gt')}
            >
              General Training
            </button>
          </div>
          {sharedSkill && (
            <span className="ie2-shared-note">
              Same exam format for Academic &amp; General Training
            </span>
          )}
        </div>

        <div className="ie2-topbar-right">
          <a
            href="#/application/tests/ielts/language/study"
            className={`ie2-top-link${route.area === 'language' ? ' is-active' : ''}`}
          >
            Language Bank
          </a>
          <a
            href="#/application/tests/ielts/attempts/practice"
            className={`ie2-top-link${route.area === 'attempts' ? ' is-active' : ''}`}
          >
            My Attempts
            {activeCount > 0 && <span className="ie2-count-dot">{activeCount}</span>}
          </a>
        </div>
      </div>

      {children}
    </div>
  )
}
