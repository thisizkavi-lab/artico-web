import React from 'react'
import type {
  ChartVisualBar,
  EvidenceVisualRow,
  MultiSenseRow,
  PipelineStep,
  TimelineRow,
} from './types'

export function CurvedArrowIcon({
  dir,
  pos,
}: {
  dir: 'left' | 'center' | 'right'
  pos: 'top' | 'bottom'
}) {
  if (pos === 'top') {
    return (
      <svg className="ilx-arrow-svg is-top" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
        <path d="M18 3C11 3 9 8 9 15" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M6 11.5L9 15.5L12.2 11.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (dir === 'right') {
    return (
      <svg className="ilx-arrow-svg" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
        <path d="M4 15C11 15 13 10 13 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M9.8 6.2L13 2.5L16 6.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg className="ilx-arrow-svg" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
      <path d="M18 15C11 15 9 10 9 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M6 6.5L9 2.5L12.2 6.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SpeakerHeadIcon({ speaker }: { speaker: 'A' | 'B' }) {
  return (
    <span className={`ilx-speaker-avatar is-${speaker.toLowerCase()}`} aria-label={`Speaker ${speaker}`}>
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
      className={`ilx-audio-btn is-${size}${playing ? ' is-playing' : ''}`}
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

export function StatusPipelineVisual({
  steps,
  locSteps,
}: {
  steps: PipelineStep[]
  locSteps?: Array<{ label: string; sub: string }>
}) {
  return (
    <div className="ilx-diagram-card" role="img" aria-label="Stage progression">
      <div className="ilx-pipeline">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="ilx-pipe-line" aria-hidden="true" />}
            <div className={`ilx-pipe-node is-${step.tone}`}>
              <span className="ilx-pipe-dot" />
              <strong>{locSteps?.[idx]?.label || step.label}</strong>
              <small>{locSteps?.[idx]?.sub || step.sub}</small>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export function TimelineLimitVisual({
  rows,
  locRows,
}: {
  rows: TimelineRow[]
  locRows?: Array<{ sub?: string; okLabel?: string; blockedLabel?: string }>
}) {
  return (
    <div className="ilx-diagram-card" role="img" aria-label="Range and limit comparison">
      <div className="ilx-timeline-stack">
        {rows.map((row, idx) => {
          const pct = Math.max(18, Math.min(82, row.splitPct))
          const sub = locRows?.[idx]?.sub || row.sub
          const okLabel = locRows?.[idx]?.okLabel || row.okLabel
          const blockedLabel = locRows?.[idx]?.blockedLabel || row.blockedLabel
          return (
            <div key={idx} className="ilx-tl-row">
              <div className="ilx-tl-meta">
                <strong className={`ilx-tone-${row.tone}`} lang="en">
                  {row.label}
                </strong>
                <span>{sub}</span>
              </div>
              <div className="ilx-tl-bar">
                {row.okSide === 'left' ? (
                  <>
                    <div className={`ilx-tl-zone is-${row.tone}`} style={{ left: '0%', width: `${pct}%` }}>
                      <span>{okLabel}</span>
                    </div>
                    <div className={`ilx-tl-marker is-${row.tone}`} style={{ left: `${pct}%` }}>
                      <span>{row.marker}</span>
                    </div>
                    <div className="ilx-tl-blocked" style={{ left: `${pct}%`, width: `${100 - pct}%` }}>
                      <span>{blockedLabel}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="ilx-tl-blocked" style={{ left: '0%', width: `${pct}%` }}>
                      <span>{blockedLabel}</span>
                    </div>
                    <div className={`ilx-tl-marker is-${row.tone}`} style={{ left: `${pct}%` }}>
                      <span>{row.marker}</span>
                    </div>
                    <div className={`ilx-tl-zone is-${row.tone}`} style={{ left: `${pct}%`, width: `${100 - pct}%` }}>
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
  locTable,
}: {
  caption: string
  headers: [string, string, string]
  rows: MultiSenseRow[]
  locTable?: {
    caption?: string
    headers?: [string, string, string]
    rows?: Array<{ senseA?: string; senseB?: string }>
  }
}) {
  const h = locTable?.headers || headers
  return (
    <div className="ilx-table-wrap">
      <p className="ilx-table-cap">{locTable?.caption || caption}</p>
      <div className="ilx-table-scroll">
        <table className="ilx-sense-table">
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
                <td className="ilx-tone-a">{locTable?.rows?.[idx]?.senseA || row.senseA}</td>
                <td className="ilx-tone-b">{locTable?.rows?.[idx]?.senseB || row.senseB}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function DataChartVisual({
  caption,
  bars,
  takeaway,
  locChart,
}: {
  caption: string
  bars: ChartVisualBar[]
  takeaway: string
  locChart?: {
    caption?: string
    takeaway?: string
    bars?: Array<{ note?: string }>
  }
}) {
  const maxVal = Math.max(10, ...bars.map((b) => Math.abs(Number(b.value) || 0)))
  return (
    <div className="ilx-diagram-card ilx-chart-card" role="img" aria-label={caption}>
      <p className="ilx-table-cap">{locChart?.caption || caption}</p>
      <div className="ilx-chart-rows">
        {bars.map((bar, idx) => {
          const pct = Math.max(8, Math.min(100, Math.round((Math.abs(bar.value) / maxVal) * 100)))
          const note = locChart?.bars?.[idx]?.note || bar.note
          return (
            <div key={bar.label + idx} className="ilx-chart-row">
              <div className="ilx-chart-meta">
                <strong lang="en">{bar.label}</strong>
                <span className={`ilx-tone-${bar.tone} is-strong`} lang="en">
                  {bar.display}
                </span>
              </div>
              <div className="ilx-chart-track">
                <div className={`ilx-chart-fill is-${bar.tone}`} style={{ width: `${pct}%` }} />
              </div>
              {note && <span className="ilx-chart-note">{note}</span>}
            </div>
          )
        })}
      </div>
      <p className="ilx-chart-takeaway">{locChart?.takeaway || takeaway}</p>
    </div>
  )
}

export function EvidenceCheckVisual({
  caption,
  rows,
  locEvidence,
}: {
  caption: string
  rows: EvidenceVisualRow[]
  locEvidence?: {
    caption?: string
    rows?: Array<{ why?: string }>
  }
}) {
  return (
    <div className="ilx-diagram-card ilx-evidence-card" role="img" aria-label={caption}>
      <p className="ilx-table-cap">{locEvidence?.caption || caption}</p>
      <div className="ilx-evidence-list">
        {rows.map((row, idx) => {
          const verdictClass =
            row.verdict === 'TRUE' || row.verdict === 'FINAL'
              ? 'is-good'
              : row.verdict === 'FALSE' || row.verdict === 'TRAP'
                ? 'is-trap'
                : 'is-neutral'
          return (
            <div key={idx} className="ilx-evidence-row">
              <div className="ilx-evidence-top">
                <span className={`ilx-verdict-badge ${verdictClass}`}>{row.verdict}</span>
                <p className="ilx-evidence-claim" lang="en">{row.claim}</p>
              </div>
              <p className="ilx-evidence-source" lang="en">&ldquo;{row.source}&rdquo;</p>
              <p className="ilx-evidence-why">{locEvidence?.rows?.[idx]?.why || row.why}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
