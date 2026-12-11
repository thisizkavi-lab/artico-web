/**
 * Module 0: Everything About IELTS (8 Crisp Lessons + Interactive Widgets).
 *
 * Includes:
 * - Clean minimal left lesson rail (no clutter numbers, subtle opacity on inactive items)
 * - Live Band Score & Conversion Calculator (reconciled identically with Simulator scoring)
 * - May 2023+ Writing & Speaking Band 6 -> 7 -> 8 Rubric Matrix
 * - Interactive CD-IELTS Screen Tour Sandbox (text highlight, Review circle flag, word counter, contrast)
 * - 12 Debunked IELTS Myths
 * - Single Persisted Personal Study Plan
 */
import React, { useState } from 'react'
import {
  IELTS_MYTHS_12,
  OFFICIAL_IELTS_LINKS,
  OVERVIEW_LESSONS,
  RUBRIC_COMPARE_SPEAKING,
  RUBRIC_COMPARE_WRITING,
} from '../data/overviewCurriculum.js'
import {
  BAND_TABLES,
  computeWritingBand,
  countWords,
  rawToBand,
  roundIeltsOverall,
} from '../ieltsScoring.js'

function BandCalculatorWidget({ track }) {
  const [lRaw, setLRaw] = useState(31)
  const [rRaw, setRRaw] = useState(31)
  const [rScale, setRScale] = useState(track === 'gt' ? 'gt-reading' : 'academic-reading')
  const [wT1, setWT1] = useState(6.5)
  const [wT2, setWT2] = useState(7.0)
  const [sp, setSp] = useState(7.0)

  const lBand = rawToBand(lRaw, 'listening').band
  const rBand = rawToBand(rRaw, rScale).band
  const wBand = computeWritingBand(wT1, wT2)
  const overall = roundIeltsOverall([lBand, rBand, wBand, sp])

  return (
    <div className="ie2-lab-box">
      <div className="ie2-lab-head">
        <div>
          <p className="ie2-lab-eyebrow">Interactive Calculator</p>
          <h3>Test how raw marks, Task 2 weighting, and rounding produce your Overall Band</h3>
        </div>
        <div className="ie2-track-switch">
          <button type="button" className={rScale === 'academic-reading' ? 'is-active' : ''} onClick={() => setRScale('academic-reading')}>
            Academic Reading
          </button>
          <button type="button" className={rScale === 'gt-reading' ? 'is-active' : ''} onClick={() => setRScale('gt-reading')}>
            GT Reading
          </button>
        </div>
      </div>

      <div className="ie2-calc-grid">
        <div className="ie2-calc-field">
          <label htmlFor="calc-l"><span>Listening raw ({lRaw}/40)</span><strong>Band {lBand.toFixed(1)}</strong></label>
          <input id="calc-l" type="range" min="10" max="40" value={lRaw} onChange={(e) => setLRaw(Number(e.target.value))} />
        </div>
        <div className="ie2-calc-field">
          <label htmlFor="calc-r"><span>{rScale === 'gt-reading' ? 'GT' : 'Academic'} Reading ({rRaw}/40)</span><strong>Band {rBand.toFixed(1)}</strong></label>
          <input id="calc-r" type="range" min="10" max="40" value={rRaw} onChange={(e) => setRRaw(Number(e.target.value))} />
        </div>
        <div className="ie2-calc-field">
          <label htmlFor="calc-w1"><span>Writing Task 1 (1/3 weight)</span><strong>Band {wT1.toFixed(1)}</strong></label>
          <input id="calc-w1" type="range" min="4" max="9" step="0.5" value={wT1} onChange={(e) => setWT1(Number(e.target.value))} />
          <label htmlFor="calc-w2" style={{ marginTop: 10 }}><span>Writing Task 2 (2/3 weight)</span><strong>Band {wT2.toFixed(1)}</strong></label>
          <input id="calc-w2" type="range" min="4" max="9" step="0.5" value={wT2} onChange={(e) => setWT2(Number(e.target.value))} />
        </div>
        <div className="ie2-calc-field">
          <label htmlFor="calc-sp"><span>Speaking Band</span><strong>Band {sp.toFixed(1)}</strong></label>
          <input id="calc-sp" type="range" min="4" max="9" step="0.5" value={sp} onChange={(e) => setSp(Number(e.target.value))} />
          <p className="ie2-shared-note" style={{ marginTop: 12 }}>
            Combined Writing Band: <strong>{wBand.toFixed(1)}</strong>
          </p>
        </div>
      </div>

      <div className="ie2-calc-result">
        <div>
          <strong>Projected Official Overall Band</strong>
          <div className="ie2-shared-note">
            Exact mean: {((lBand + rBand + wBand + sp) / 4).toFixed(3)} (.25 and .75 round up)
          </div>
        </div>
        <span className="ie2-calc-band">{overall.toFixed(1)}</span>
      </div>

      <div className="ie2-data-table-wrap" style={{ marginTop: 16 }}>
        <p className="ie2-data-table-title">Official Benchmark Raw-Score Conversion Table (out of 40, +/-1 equating variance)</p>
        <table className="ie2-data-table">
          <thead>
            <tr>
              <th>Band</th>
              <th>Listening (AC &amp; GT)</th>
              <th>Academic Reading</th>
              <th>General Training Reading</th>
            </tr>
          </thead>
          <tbody>
            {[9.0, 8.5, 8.0, 7.5, 7.0, 6.5, 6.0, 5.5, 5.0].map((b) => {
              const fmt = (scale) => {
                const row = BAND_TABLES[scale].find((r) => r.band === b)
                return row ? (row.min === row.max ? `${row.min}` : `${row.min}-${row.max}`) : '-'
              }
              return (
                <tr key={b}>
                  <td><strong>{b.toFixed(1)}</strong></td>
                  <td>{fmt('listening')}</td>
                  <td>{fmt('academic-reading')}</td>
                  <td>{fmt('gt-reading')}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function RubricMatrixWidget() {
  const [skill, setSkill] = useState('writing')
  const rows = skill === 'writing' ? RUBRIC_COMPARE_WRITING : RUBRIC_COMPARE_SPEAKING

  return (
    <div className="ie2-lab-box">
      <div className="ie2-lab-head">
        <div>
          <p className="ie2-lab-eyebrow">Official May 2023+ Unified Rubrics</p>
          <h3>What visibly separates Band 6.0, Band 7.0, and Band 8.0</h3>
        </div>
        <div className="ie2-track-switch">
          <button type="button" className={skill === 'writing' ? 'is-active' : ''} onClick={() => setSkill('writing')}>Writing</button>
          <button type="button" className={skill === 'speaking' ? 'is-active' : ''} onClick={() => setSkill('speaking')}>Speaking</button>
        </div>
      </div>

      {rows.map((row) => (
        <div key={row.criterion} style={{ borderTop: '1px solid #e2e7ef', paddingTop: 14, marginTop: 14 }}>
          <h4 style={{ margin: '0 0 8px', fontSize: 15 }}>{row.criterion}</h4>
          <div className="ie2-data-table-wrap" style={{ margin: '0 0 10px' }}>
            <table className="ie2-data-table">
              <thead>
                <tr>
                  <th>Band 6.0 (Plateau)</th>
                  <th>Band 7.0 (Target)</th>
                  <th>Band 8.0 (High Control)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{row.band6}</td>
                  <td>{row.band7}</td>
                  <td>{row.band8}</td>
                </tr>
              </tbody>
            </table>
          </div>
          {row.exampleWeak && (
            <div className="ie2-diff-grid">
              <div className="ie2-diff-col is-weak">
                <h4>Typical Band 6.0</h4>
                <p style={{ margin: 0, fontSize: 13.5 }}>{row.exampleWeak}</p>
              </div>
              <div className="ie2-diff-col is-strong">
                <h4>Band 7.5-8.0 Upgrade</h4>
                <p style={{ margin: 0, fontSize: 13.5 }}>{row.exampleStrong}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

function CdScreenTourWidget() {
  const [flagged, setFlagged] = useState(true)
  const [highlighted, setHighlighted] = useState(false)
  const [contrast, setContrast] = useState('light')
  const [draft, setDraft] = useState('Overall, rail passenger numbers rose steadily while bus ridership declined.')

  return (
    <div className={`ie2-lab-box ie2-cdi-shell ${contrast === 'dark' ? 'contrast-dark' : contrast === 'yellow' ? 'contrast-yellow' : ''}`} style={{ padding: '18px 20px' }}>
      <div className="ie2-lab-head">
        <div>
          <p className="ie2-lab-eyebrow">Interactive CD-IELTS Sandbox</p>
          <h3>Try the real computer test controls</h3>
        </div>
        <div className="ie2-filter-row" style={{ marginBottom: 0 }}>
          {['light', 'dark', 'yellow'].map((c) => (
            <button
              key={c}
              type="button"
              className={`ie2-chip${contrast === c ? ' is-active' : ''}`}
              onClick={() => setContrast(c)}
            >
              {c === 'light' ? 'Black on White' : c === 'dark' ? 'White on Black' : 'Yellow on Black'}
            </button>
          ))}
        </div>
      </div>

      <div className="ie2-diff-grid">
        <div className="ie2-card" style={{ padding: 14 }}>
          <p className="ie2-check-label">1. Reading Highlight &amp; Review Flag</p>
          <p className="ie2-passage-para" style={{ margin: '0 0 10px', fontSize: 14.5 }}>
            Coastal engineers initially believed salt marshes grew{' '}
            <span className={highlighted ? 'ie2-hl-mark' : ''}>only during calm summer tides</span>,
            yet winter storm sediment proved equally vital.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" className="ie2-btn-secondary" onClick={() => setHighlighted((v) => !v)}>
              {highlighted ? 'Remove highlight' : 'Highlight qualifier'}
            </button>
            <button type="button" className="ie2-btn-secondary" onClick={() => setFlagged((v) => !v)}>
              {flagged ? 'Remove Review flag' : 'Flag Q14 for review'}
            </button>
            <span className={`ie2-qtile${flagged ? ' is-flagged' : ''}`} title="Bottom bar question tile">14</span>
          </div>
        </div>

        <div className="ie2-card" style={{ padding: 14 }}>
          <p className="ie2-check-label">2. Writing Editor (Spellcheck OFF + Live Count)</p>
          <textarea
            className="ie2-editor"
            style={{ minHeight: 96 }}
            spellCheck={false}
            autoCorrect="off"
            autoCapitalize="off"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="CD-IELTS writing sandbox"
          />
          <div className="ie2-word-strip">
            <span>Words: <strong>{countWords(draft)}</strong></span>
            <span>Spellcheck disabled (exam-faithful)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function PersonalPlanWidget({ store, onSavePlan }) {
  const [plan, setPlan] = useState(store.plan)
  const [savedToast, setSavedToast] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    onSavePlan(plan)
    setSavedToast(true)
    window.setTimeout(() => setSavedToast(false), 2200)
  }

  return (
    <form className="ie2-lab-box" onSubmit={handleSave}>
      <p className="ie2-lab-eyebrow">Saved on this device</p>
      <h3 style={{ margin: '0 0 12px' }}>Your Personal IELTS Target Plan</h3>
      <div className="ie2-calc-grid">
        <div className="ie2-calc-field">
          <label htmlFor="plan-band"><span>Target Overall Band</span></label>
          <select
            id="plan-band"
            className="ie2-input"
            value={plan.targetBand}
            onChange={(e) => setPlan({ ...plan, targetBand: e.target.value })}
          >
            {['6.0', '6.5', '7.0', '7.5', '8.0', '8.5'].map((b) => (
              <option key={b} value={b}>Band {b}</option>
            ))}
          </select>
        </div>
        <div className="ie2-calc-field">
          <label htmlFor="plan-date"><span>Target Exam Date (optional)</span></label>
          <input
            id="plan-date"
            type="date"
            className="ie2-input"
            value={plan.examDate}
            onChange={(e) => setPlan({ ...plan, examDate: e.target.value })}
          />
        </div>
        <div className="ie2-calc-field">
          <label htmlFor="plan-hours"><span>Study Hours per Week</span></label>
          <select
            id="plan-hours"
            className="ie2-input"
            value={plan.weeklyHours}
            onChange={(e) => setPlan({ ...plan, weeklyHours: e.target.value })}
          >
            {['4', '6', '8', '12', '16', '20'].map((h) => (
              <option key={h} value={h}>{h} hours / week</option>
            ))}
          </select>
        </div>
        <div className="ie2-calc-field">
          <label htmlFor="plan-skill"><span>Priority Skill</span></label>
          <select
            id="plan-skill"
            className="ie2-input"
            value={plan.focusSkill}
            onChange={(e) => setPlan({ ...plan, focusSkill: e.target.value })}
          >
            <option value="listening">Listening</option>
            <option value="reading">Reading</option>
            <option value="writing">Writing</option>
            <option value="speaking">Speaking</option>
          </select>
        </div>
      </div>

      <label htmlFor="plan-note" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
        Specific score goal or weak areas to track
      </label>
      <textarea
        id="plan-note"
        className="ie2-editor"
        style={{ minHeight: 84, marginBottom: 12 }}
        value={plan.note}
        onChange={(e) => setPlan({ ...plan, note: e.target.value })}
        placeholder="Example: Need 7.0 minimum in Writing and Reading before September university deadline."
      />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button type="submit" className="ie2-btn">Save target plan</button>
        {savedToast && <span className="ie2-shared-note">Saved to your IELTS Hub.</span>}
      </div>
    </form>
  )
}

export function OverviewModule({ route, store, track, onMarkDone, onSavePlan }) {
  const activeLesson =
    OVERVIEW_LESSONS.find((l) => l.id === route.unit) || OVERVIEW_LESSONS[0]
  const currentIdx = OVERVIEW_LESSONS.findIndex((l) => l.id === activeLesson.id)
  const prevLesson = currentIdx > 0 ? OVERVIEW_LESSONS[currentIdx - 1] : null
  const nextLesson = currentIdx < OVERVIEW_LESSONS.length - 1 ? OVERVIEW_LESSONS[currentIdx + 1] : null

  const [picked, setPicked] = useState(null)

  const handleSelectOption = (idx) => {
    setPicked(idx)
    if (idx === activeLesson.check.answer) {
      onMarkDone(activeLesson.id)
    }
  }

  const groups = Array.from(new Set(OVERVIEW_LESSONS.map((l) => l.group)))

  return (
    <div className="ie2-reader-layout">
      <aside className="ie2-lesson-rail" aria-label="Everything about IELTS lessons">
        <p className="ie2-rail-title">Everything about IELTS</p>
        {groups.map((group) => (
          <div key={group} className="ie2-rail-group">
            <p className="ie2-rail-group-label">{group}</p>
            <ul className="ie2-rail-list">
              {OVERVIEW_LESSONS.filter((l) => l.group === group).map((lesson) => {
                const isActive = lesson.id === activeLesson.id
                const isDone = Boolean(store.completedLessons?.[lesson.id])
                return (
                  <li key={lesson.id}>
                    <a
                      href={`#/application/tests/ielts/overview/study?unit=${lesson.id}`}
                      className={`ie2-rail-item${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setPicked(null)}
                    >
                      <span>{lesson.title}</span>
                      {isDone && <span className="ie2-rail-done" aria-label="Completed">✓</span>}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </aside>

      <article className="ie2-article">
        <span className="ie2-article-num">{Number(activeLesson.number)}</span>
        <h1>{activeLesson.title}</h1>
        <p className="ie2-article-lead">{activeLesson.lead}</p>

        {activeLesson.sections.map((sec) => (
          <section key={sec.heading} className="ie2-section">
            <h2>{sec.heading}</h2>
            {sec.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
          </section>
        ))}

        {activeLesson.comparisonTable && (
          <div className="ie2-data-table-wrap">
            <table className="ie2-data-table">
              <thead>
                <tr>{activeLesson.comparisonTable.headers.map((h) => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {activeLesson.comparisonTable.rows.map((row, idx) => (
                  <tr key={idx}>
                    {row.map((cell, ci) => <td key={ci}>{ci === 0 ? <strong>{cell}</strong> : cell}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeLesson.timeline && (
          <div className="ie2-task-list" style={{ margin: '16px 0 22px' }}>
            {activeLesson.timeline.map((step) => (
              <div key={step.skill} className="ie2-ref-row">
                <strong>{step.skill} · {step.time}</strong>
                <p>{step.items} | {step.rule}</p>
              </div>
            ))}
          </div>
        )}

        {activeLesson.widget === 'band-calculator' && <BandCalculatorWidget track={track} />}
        {activeLesson.widget === 'rubric-matrix' && <RubricMatrixWidget />}
        {activeLesson.widget === 'cd-screen-tour' && <CdScreenTourWidget />}
        {activeLesson.widget === 'myths-12' && (
          <div className="ie2-ref-list" style={{ margin: '14px 0 22px' }}>
            {IELTS_MYTHS_12.map((m, idx) => (
              <div key={idx} className="ie2-ref-row">
                <strong>Myth {idx + 1}: "{m.myth}"</strong>
                <p><strong>Reality:</strong> {m.truth}</p>
              </div>
            ))}
          </div>
        )}
        {activeLesson.widget === 'personal-plan' && (
          <PersonalPlanWidget store={store} onSavePlan={onSavePlan} />
        )}
        {activeLesson.widget === 'language-bridge' && (
          <div className="ie2-lab-box">
            <p className="ie2-lab-eyebrow">Reference &amp; Official Samples</p>
            <h3 style={{ margin: '0 0 10px' }}>Two tools to keep open while you train</h3>
            <p style={{ margin: '0 0 14px', fontSize: 14 }}>
              Use the searchable Language &amp; Criteria Bank for natural collocations and Band 7+ precision distinctions, and cross-check official sample formats anytime on ielts.org.
            </p>
            <div style={{ marginBottom: 16 }}>
              <a href="#/application/tests/ielts/language/study" className="ie2-btn">
                Open Language &amp; Criteria Bank
              </a>
            </div>
            <div className="ie2-ref-list">
              {OFFICIAL_IELTS_LINKS.map((link) => (
                <div key={link.url} className="ie2-ref-row">
                  <a href={link.url} target="_blank" rel="noopener noreferrer" style={{ fontWeight: 650, color: '#285bc0', textDecoration: 'none' }}>
                    {link.title} ↗
                  </a>
                  <p>{link.note}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeLesson.check && (
          <section className="ie2-check-box">
            <p className="ie2-check-label">Quick Check</p>
            <p className="ie2-q-prompt">{activeLesson.check.prompt}</p>
            <div className="ie2-opt-list">
              {activeLesson.check.options.map((opt, idx) => {
                const answered = picked !== null
                const isCorrect = idx === activeLesson.check.answer
                const cls = answered
                  ? isCorrect
                    ? 'is-correct'
                    : picked === idx
                      ? 'is-wrong'
                      : ''
                  : ''
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`ie2-opt ${cls}`}
                    onClick={() => handleSelectOption(idx)}
                  >
                    <span>{opt}</span>
                  </button>
                )
              })}
            </div>
            {picked !== null && (
              <div className={`ie2-rationale ${picked === activeLesson.check.answer ? 'is-correct' : 'is-wrong'}`}>
                <strong>{picked === activeLesson.check.answer ? 'Correct.' : 'Look closer.'}</strong>{' '}
                {activeLesson.check.why}
              </div>
            )}
          </section>
        )}

        <footer className="ie2-lesson-foot">
          <div>
            {prevLesson ? (
              <a
                href={`#/application/tests/ielts/overview/study?unit=${prevLesson.id}`}
                className="ie2-btn-secondary"
                onClick={() => setPicked(null)}
              >
                &larr; {prevLesson.title}
              </a>
            ) : <span />}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {!store.completedLessons?.[activeLesson.id] && (
              <button type="button" className="ie2-btn-secondary" onClick={() => onMarkDone(activeLesson.id)}>
                Mark complete
              </button>
            )}
            {nextLesson ? (
              <a
                href={`#/application/tests/ielts/overview/study?unit=${nextLesson.id}`}
                className="ie2-btn"
                onClick={() => setPicked(null)}
              >
                Next: {nextLesson.title} &rarr;
              </a>
            ) : (
              <a href="#/application/tests/ielts/listening/study" className="ie2-btn">
                Start Listening Study &rarr;
              </a>
            )}
          </div>
        </footer>
      </article>
    </div>
  )
}
