import React from 'react'
import type { MultiSenseRow, PipelineStep, TimelineRow } from './types'

export function CurvedArrowIcon({
  dir,
  pos,
}: {
  dir: 'left' | 'center' | 'right'
  pos: 'top' | 'bottom'
}) {
  if (pos === 'top') {
    return (
      <svg className="tlx-arrow-svg is-top" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
        <path d="M18 3C11 3 9 8 9 15" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M6 11.5L9 15.5L12.2 11.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (dir === 'right') {
    return (
      <svg className="tlx-arrow-svg" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
        <path d="M4 15C11 15 13 10 13 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M9.8 6.2L13 2.5L16 6.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg className="tlx-arrow-svg" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
      <path d="M18 15C11 15 9 10 9 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M6 6.5L9 2.5L12.2 6.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SpeakerHeadIcon({ speaker }: { speaker: 'A' | 'B' }) {
  return (
    <span className={`tlx-speaker-avatar is-${speaker.toLowerCase()}`} aria-label={`Speaker ${speaker}`}>
      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="8.5" r="4.1" />
        <path d="M4.6 20.2c.8-3.8 3.6-5.7 7.4-5.7s6.6 1.9 7.4 5.7c.1.5-.3.8-.8.8H5.4c-.5 0-.9-.3-.8-.8Z" />
      </svg>
    </span>
  )
}

export function AudioPlayButton({
  playing,
  label,
  size = 'md',
  onClick,
}: {
  playing: boolean
  label: string
  size?: 'sm' | 'md'
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className={`tlx-audio-btn is-${size}${playing ? ' is-playing' : ''}`}
      onClick={onClick}
      aria-label={label}
      aria-pressed={playing}
    >
      {playing ? (
        <svg viewBox="0 0 18 18" width={size === 'sm' ? 10 : 12} height={size === 'sm' ? 10 : 12} fill="currentColor" aria-hidden="true">
          <rect x="4" y="4" width="10" height="10" rx="2" />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" width={size === 'sm' ? 12 : 14} height={size === 'sm' ? 12 : 14} fill="currentColor" aria-hidden="true">
          <path d="M6.4 4.6v10.8L15.6 10 6.4 4.6Z" />
        </svg>
      )}
    </button>
  )
}

export function DiptychVisual({
  src,
  alt,
  labelA,
  labelB,
  cropSide,
}: {
  src: string
  alt: string
  labelA: string
  labelB: string
  cropSide?: 'right'
}) {
  if (cropSide === 'right') {
    return (
      <figure className="tlx-single-photo" aria-label={alt}>
        <div className="tlx-single-photo-frame">
          <img src={src} alt={alt} className="is-crop-right" loading="eager" />
        </div>
      </figure>
    )
  }

  return (
    <figure className="tlx-diptych" aria-label={alt}>
      <div className="tlx-diptych-frame">
        <img src={src} alt={alt} loading="eager" />
      </div>
      <figcaption className="tlx-diptych-caps">
        <span className="tlx-cap-a">{labelA}</span>
        <span className="tlx-cap-b">{labelB}</span>
      </figcaption>
    </figure>
  )
}

export function StatusPipelineVisual({
  steps,
  jaSteps,
}: {
  steps: PipelineStep[]
  jaSteps?: Array<{ label: string; sub: string }>
}) {
  return (
    <div className="tlx-diagram-card" role="img" aria-label="Workflow status progression">
      <div className="tlx-pipeline">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="tlx-pipe-line" aria-hidden="true" />}
            <div className={`tlx-pipe-node is-${step.tone}`}>
              <span className="tlx-pipe-dot" />
              <strong>{jaSteps?.[idx]?.label || step.label}</strong>
              <small>{jaSteps?.[idx]?.sub || step.sub}</small>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export function TimelineLimitVisual({
  rows,
  jaRows,
}: {
  rows: TimelineRow[]
  jaRows?: Array<{ sub?: string; okLabel?: string; blockedLabel?: string }>
}) {
  return (
    <div className="tlx-diagram-card" role="img" aria-label="Time and limit comparison">
      <div className="tlx-timeline-stack">
        {rows.map((row, idx) => {
          const pct = Math.max(18, Math.min(82, row.splitPct))
          const sub = jaRows?.[idx]?.sub || row.sub
          const okLabel = jaRows?.[idx]?.okLabel || row.okLabel
          const blockedLabel = jaRows?.[idx]?.blockedLabel || row.blockedLabel
          return (
            <div key={idx} className="tlx-tl-row">
              <div className="tlx-tl-meta">
                <strong className={`tlx-tone-${row.tone}`} lang="en">
                  {row.label}
                </strong>
                <span>{sub}</span>
              </div>
              <div className="tlx-tl-bar">
                {row.okSide === 'left' ? (
                  <>
                    <div className={`tlx-tl-zone is-${row.tone}`} style={{ left: '0%', width: `${pct}%` }}>
                      <span>{okLabel}</span>
                    </div>
                    <div className={`tlx-tl-marker is-${row.tone}`} style={{ left: `${pct}%` }}>
                      <span>{row.marker}</span>
                    </div>
                    <div className="tlx-tl-blocked" style={{ left: `${pct}%`, width: `${100 - pct}%` }}>
                      <span>{blockedLabel}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="tlx-tl-blocked" style={{ left: '0%', width: `${pct}%` }}>
                      <span>{blockedLabel}</span>
                    </div>
                    <div className={`tlx-tl-marker is-${row.tone}`} style={{ left: `${pct}%` }}>
                      <span>{row.marker}</span>
                    </div>
                    <div className={`tlx-tl-zone is-${row.tone}`} style={{ left: `${pct}%`, width: `${100 - pct}%` }}>
                      <span>{okLabel}</span>
                    </div>
                  </>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function MultiSenseTableVisual({
  caption,
  headers,
  rows,
  jaTable,
}: {
  caption: string
  headers: [string, string, string]
  rows: MultiSenseRow[]
  jaTable?: {
    caption?: string
    headers?: [string, string, string]
    rows?: Array<{ senseA?: string; senseB?: string }>
  }
}) {
  const h = jaTable?.headers || headers
  return (
    <div className="tlx-table-wrap">
      <p className="tlx-table-cap">{jaTable?.caption || caption}</p>
      <div className="tlx-table-scroll">
        <table className="tlx-sense-table">
          <thead>
            <tr>
              <th scope="col">{h[0]}</th>
              <th scope="col" className="is-col-a">{h[1]}</th>
              <th scope="col" className="is-col-b">{h[2]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={row.word + idx}>
                <td className="is-word" lang="en">{row.word}</td>
                <td className="tlx-tone-a">{jaTable?.rows?.[idx]?.senseA || row.senseA}</td>
                <td className="tlx-tone-b">{jaTable?.rows?.[idx]?.senseB || row.senseB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
