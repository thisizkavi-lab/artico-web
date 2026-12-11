/**
 * Writing Process & Contrast Workshop Lab
 * 3-step anti-template IELTS Writing laboratory:
 * 1. Prompt & Visual Dissector (click clauses/elements to reveal hidden obligations)
 * 2. Band 6 Ceiling vs. Band 8+ Controlled Contrast (filterable by official criteria)
 * 3. Micro-Draft CD-IELTS Pad (spellCheck={false}, live word counter, mechanical-linker detector, self-audit)
 */

import React, { useState } from 'react'

const MECHANICAL_LINKERS = [
  'firstly',
  'secondly',
  'first and foremost',
  'last but not least',
  'every coin has two sides',
  'in a nutshell',
  'nowadays',
  'moreover',
  'furthermore',
  'besides',
  'in addition to this',
  'it is crystal clear that',
  'from my perspective',
]

function countWords(text) {
  return String(text ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
}

function findMechanicalPhrases(text) {
  const src = String(text ?? '')
  return MECHANICAL_LINKERS.filter((phrase) => {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return new RegExp(`\\b${escaped}\\b`, 'i').test(src)
  })
}

function RenewableHeatingChartSvg() {
  const years = ['2010', '2015', '2020', '2025']
  const xPos = [86, 224, 362, 500]
  // Scale: 0% maps to y=210, 60% maps to y=30 (3px per percentage point)
  const yOf = (pct) => 210 - pct * 3
  const north = [18, 29, 44, 56]
  const central = [12, 16, 24, 38]
  const coastal = [22, 24, 21, 19]

  const toPath = (arr) => arr.map((v, i) => `${i === 0 ? 'M' : 'L'} ${xPos[i]} ${yOf(v)}`).join(' ')

  return (
    <figure className="il-map-figure">
      <svg viewBox="0 0 580 264" width="100%" role="img" aria-label="Line graph showing percentage of households using renewable heating across three regions from 2010 to 2025">
        <rect x="0" y="0" width="580" height="264" rx="8" fill="#ffffff" />
        <text x="20" y="22" fontSize="12.5" fontWeight="700" fill="#1b2d45">
          Households using renewable heating systems (% of total homes, fictional training data)
        </text>

        {[0, 20, 40, 60].map((tick) => (
          <g key={tick}>
            <line x1="60" y1={yOf(tick)} x2="525" y2={yOf(tick)} stroke="#e2e8f0" strokeWidth="1" />
            <text x="50" y={yOf(tick) + 4} textAnchor="end" fontSize="11" fill="#5b6777">{tick}%</text>
          </g>
        ))}

        {years.map((yr, i) => (
          <text key={yr} x={xPos[i]} y="232" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">
            {yr}
          </text>
        ))}

        <path d={toPath(north)} fill="none" stroke="#285bcc" strokeWidth="2.8" />
        <path d={toPath(central)} fill="none" stroke="#0284c7" strokeWidth="2.8" strokeDasharray="6 3" />
        <path d={toPath(coastal)} fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="2 3" />

        {north.map((v, i) => (
          <g key={`n-${i}`}>
            <circle cx={xPos[i]} cy={yOf(v)} r="4" fill="#285bcc" />
            <text
              x={xPos[i] + (i === 0 ? -18 : 0)}
              y={yOf(v) + (i === 0 ? 4 : -10)}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#285bcc"
            >
              {v}%
            </text>
          </g>
        ))}
        {central.map((v, i) => (
          <g key={`c-${i}`}>
            <circle cx={xPos[i]} cy={yOf(v)} r="4" fill="#0284c7" />
            <text
              x={xPos[i]}
              y={yOf(v) + (i >= 2 ? -10 : 16)}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#0284c7"
            >
              {v}%
            </text>
          </g>
        ))}
        {coastal.map((v, i) => (
          <g key={`s-${i}`}>
            <circle cx={xPos[i]} cy={yOf(v)} r="4" fill="#64748b" />
            <text
              x={xPos[i] + (i === 1 ? 18 : 0)}
              y={yOf(v) + (i === 0 ? -10 : i === 1 ? 4 : 16)}
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="#475569"
            >
              {v}%
            </text>
          </g>
        ))}

        <g transform="translate(62, 248)">
          <line x1="0" y1="0" x2="18" y2="0" stroke="#285bcc" strokeWidth="3" />
          <text x="24" y="4" fontSize="11" fill="#1b2d45">Northern Region</text>
          <line x1="145" y1="0" x2="163" y2="0" stroke="#0284c7" strokeWidth="3" strokeDasharray="6 3" />
          <text x="169" y="4" fontSize="11" fill="#1b2d45">Central Valley</text>
          <line x1="280" y1="0" x2="298" y2="0" stroke="#64748b" strokeWidth="2.5" strokeDasharray="2 3" />
          <text x="304" y="4" fontSize="11" fill="#1b2d45">Coastal Belt</text>
        </g>
      </svg>
    </figure>
  )
}

export default function WritingWorkshopLab({ lab }) {
  const [step, setStep] = useState('dissect')
  const [activeHotspot, setActiveHotspot] = useState(lab.hotspots?.[0]?.id ?? null)
  const [criterion, setCriterion] = useState('ALL')
  const [draft, setDraft] = useState('')
  const [checkedItems, setCheckedItems] = useState({})

  const selectedHotspot = (lab.hotspots || []).find((h) => h.id === activeHotspot) || lab.hotspots?.[0]
  const words = countWords(draft)
  const flaggedLinkers = findMechanicalPhrases(draft)

  const criteriaTabs = Array.from(new Set(['ALL', lab.taskCriterionCode || 'TR', 'CC', 'LR', 'GRA']))
  const filterNotes = (notes) =>
    criterion === 'ALL' ? notes : notes.filter((n) => n.code === criterion)

  return (
    <section className="il-lab il-lab-writing" aria-label={lab.title}>
      <header className="il-lab-head">
        <div>
          <div className="il-lab-kicker">Writing Workshop</div>
          <h4 className="il-lab-title">{lab.title}</h4>
          <p className="il-lab-subtitle">{lab.subtitle}</p>
        </div>
        <span className="il-provenance-pill">{lab.trackLabel}</span>
      </header>

      <div className="il-lab-body">
        {lab.visual === 'renewable-heating-chart' && <RenewableHeatingChartSvg />}

        <div className="il-tabs" role="group" aria-label="Writing workshop stage">
          <button
            type="button"
            aria-pressed={step === 'dissect'}
            className={`il-tab ${step === 'dissect' ? 'il-active' : ''}`}
            onClick={() => setStep('dissect')}
          >
            1. Prompt Dissector
          </button>
          <button
            type="button"
            aria-pressed={step === 'contrast'}
            className={`il-tab ${step === 'contrast' ? 'il-active' : ''}`}
            onClick={() => setStep('contrast')}
          >
            2. Band 6 vs. Band 8+ Contrast
          </button>
          <button
            type="button"
            aria-pressed={step === 'draft'}
            className={`il-tab ${step === 'draft' ? 'il-active' : ''}`}
            onClick={() => setStep('draft')}
          >
            3. Micro-Draft &amp; Audit
          </button>
        </div>

        {step === 'dissect' && (
          <div>
            <div className="il-dissector-prompt">
              {(lab.promptSegments || []).map((seg, i) =>
                seg.hotspotId ? (
                  <button
                    key={i}
                    type="button"
                    className={`il-hotspot ${activeHotspot === seg.hotspotId ? 'il-active' : ''}`}
                    aria-pressed={activeHotspot === seg.hotspotId}
                    onClick={() => setActiveHotspot(seg.hotspotId)}
                  >
                    {seg.text}
                  </button>
                ) : (
                  <React.Fragment key={i}>{seg.text}</React.Fragment>
                )
              )}
            </div>

            {selectedHotspot && (
              <div className="il-hotspot-card" role="region" aria-label="Selected prompt obligation" aria-live="polite">
                <strong>{selectedHotspot.label}</strong>
                <p>{selectedHotspot.analysis}</p>
              </div>
            )}

            <div className="il-note-strip">
              Select each highlighted obligation above before drafting so your plan satisfies every part of the prompt.
            </div>
          </div>
        )}

        {step === 'contrast' && (
          <div>
            <div className="il-chip-row" role="group" aria-label="Filter assessment criterion">
              {criteriaTabs.map((code) => (
                <button
                  key={code}
                  type="button"
                  className={`il-chip ${criterion === code ? 'il-active' : ''}`}
                  aria-pressed={criterion === code}
                  onClick={() => setCriterion(code)}
                >
                  {code === 'ALL' ? 'All 4 criteria' : code}
                </button>
              ))}
            </div>

            <div className="il-contrast-grid">
              <div className="il-sample-col il-col-ceiling">
                <div className="il-sample-head">
                  <span className="il-sample-badge">{lab.contrast.ceilingLabel}</span>
                </div>
                <p className="il-sample-text">{lab.contrast.ceilingText}</p>
                <ul className="il-criterion-list">
                  {filterNotes(lab.contrast.ceilingNotes).map((n, i) => (
                    <li key={i}>
                      <span className="il-criterion-tag">{n.code}</span>
                      {n.text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="il-sample-col il-col-controlled">
                <div className="il-sample-head">
                  <span className="il-sample-badge">{lab.contrast.controlledLabel}</span>
                </div>
                <p className="il-sample-text">{lab.contrast.controlledText}</p>
                <ul className="il-criterion-list">
                  {filterNotes(lab.contrast.controlledNotes).map((n, i) => (
                    <li key={i}>
                      <span className="il-criterion-tag">{n.code}</span>
                      {n.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="il-note-strip">
              Original illustrative comparison aligned with the May 2023+ public IELTS Band Descriptors.
            </div>
          </div>
        )}

        {step === 'draft' && (
          <div>
            <p className="il-q-prompt il-draft-prompt">
              {lab.microDraft.prompt}
            </p>
            <textarea
              className="il-draft-area"
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="sentences"
              placeholder={lab.microDraft.placeholder}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              aria-label={lab.microDraft.prompt}
            />
            <div className="il-draft-status">
              <span>
                <strong>{words} words</strong> (target micro-draft: {lab.microDraft.targetRange} · spellcheck off like CD-IELTS)
              </span>
              {draft.length > 0 && (
                <button
                  type="button"
                  className="il-btn il-btn-secondary il-btn-sm"
                  onClick={() => setDraft('')}
                >
                  Clear draft
                </button>
              )}
            </div>

            {flaggedLinkers.length > 0 && (
              <div className="il-audit-alert" role="status">
                <strong>Mechanical linker check:</strong> Detected{' '}
                <code>{flaggedLinkers.join(', ')}</code>. At Band 7 to 9, examiners reward idea-driven reference chains (such as &ldquo;this shift&rdquo; or &ldquo;such incentives&rdquo;) over formulaic sentence-front linkers.
              </div>
            )}

            <div className="il-checklist">
              <strong className="il-checklist-heading">Self-audit checklist:</strong>
              {lab.microDraft.checklist.map((item, idx) => (
                <label key={idx} className="il-check-item">
                  <input
                    type="checkbox"
                    checked={Boolean(checkedItems[idx])}
                    onChange={(e) =>
                      setCheckedItems((prev) => ({ ...prev, [idx]: e.target.checked }))
                    }
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
