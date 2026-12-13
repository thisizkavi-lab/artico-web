/**
 * Unified Skill Study View (Listening, Reading, Writing, Speaking).
 *
 * Pairs crisp, self-contained lessons with real interactive skill labs directly
 * inside each unit (Listening X-Ray & Map Lab, Reading Evidence & Umbrella Lab,
 * Writing Band 6->7->8 Diff & Prompt Dissector, Speaking Model, 60s Prep &
 * Part 3 Societal Reframer) and a quick mastery check.
 */
import React, { useEffect, useState } from 'react'
import { IeltsAudioPlayer } from '../ieltsAudioPlayer.jsx'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import { isQuestionCorrect } from '../ieltsScoring.js'
import { IeltsVisualDemo } from './IeltsVisualDemos.jsx'

function renderTaggedText(text, tags) {
  if (!tags || !tags.length) return text
  let segments = [{ text, tag: null }]
  for (const tag of tags) {
    if (!tag.phrase) continue
    const next = []
    for (const seg of segments) {
      if (seg.tag) {
        next.push(seg)
        continue
      }
      const idx = seg.text.toLowerCase().indexOf(tag.phrase.toLowerCase())
      if (idx === -1) {
        next.push(seg)
      } else {
        if (idx > 0) next.push({ text: seg.text.slice(0, idx), tag: null })
        next.push({ text: seg.text.slice(idx, idx + tag.phrase.length), tag })
        const rest = seg.text.slice(idx + tag.phrase.length)
        if (rest) next.push({ text: rest, tag: null })
      }
    }
    segments = next
  }
  return segments.map((s, i) =>
    s.tag ? (
      <mark key={i} className={`ie2-tag ie2-tag-${s.tag.type}`} title={s.tag.note}>
        {s.text}
      </mark>
    ) : (
      <React.Fragment key={i}>{s.text}</React.Fragment>
    )
  )
}

function ListeningStudyLab({ lab }) {
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [showXray, setShowXray] = useState(false)
  const [replayWin, setReplayWin] = useState(null)
  const [activeLineId, setActiveLineId] = useState(null)

  const handleReplay = (line) => {
    setActiveLineId(line.id)
    if (typeof line.start === 'number' && typeof line.end === 'number') {
      setReplayWin({ start: Math.max(0, line.start - 0.3), end: line.end + 0.4, nonce: Date.now() })
    }
  }

  return (
    <div className="ie2-lab-box">
      <div className="ie2-lab-head">
        <div>
          <p className="ie2-lab-eyebrow">{lab.kind === 'listening-map' ? 'Interactive Map & Route Lab' : 'Interactive Listening X-Ray Lab'}</p>
          <h3>{lab.title}</h3>
        </div>
        <button type="button" className="ie2-btn-secondary" onClick={() => setShowXray((v) => !v)}>
          {showXray ? 'Hide X-Ray transcript' : 'Inspect X-Ray transcript'}
        </button>
      </div>
      <p className="ie2-lab-inst">{lab.instruction}</p>

      {lab.audio && (
        <IeltsAudioPlayer
          src={lab.audio}
          title={lab.title}
          accentNote={lab.accentLabel || 'Multi-accent training recording'}
          replayWindow={replayWin}
        />
      )}

      {lab.visual && <IeltsVisual visual={lab.visual} />}

      {(lab.questions || []).length > 0 && (
        <div style={{ display: 'grid', gap: 12, marginTop: 12 }}>
          {lab.questions.map((q) => {
            const val = answers[q.id] || ''
            const ok = checked ? isQuestionCorrect(q, val) : null
            return (
              <div key={q.id} style={{ padding: '12px 14px', border: '1px solid #e2e7ef', borderRadius: 9 }}>
                <p className="ie2-q-prompt" style={{ marginBottom: 8 }}>
                  {q.num ? `${q.num}. ` : ''}{q.prompt}
                  {q.limitHint && <span className="ie2-shared-note" style={{ marginLeft: 8 }}>({q.limitHint})</span>}
                </p>
                {q.options && q.kind !== 'multi' ? (
                  <div className="ie2-opt-list">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`ie2-opt${val === opt ? ' is-selected' : ''}${checked && opt === q.answer ? ' is-correct' : ''}${checked && val === opt && opt !== q.answer ? ' is-wrong' : ''}`}
                        onClick={() => !checked && setAnswers({ ...answers, [q.id]: opt })}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : q.kind === 'multi' && q.options ? (
                  <div className="ie2-opt-list">
                    {q.options.map((opt) => {
                      const letter = opt.trim().slice(0, 1).toUpperCase()
                      const selected = val.split(',').filter(Boolean)
                      const isSel = selected.includes(letter)
                      const toggle = () => {
                        if (checked) return
                        const next = isSel
                          ? selected.filter((x) => x !== letter)
                          : [...selected, letter].slice(-(q.selectCount || 2))
                        setAnswers({ ...answers, [q.id]: next.sort().join(',') })
                      }
                      return (
                        <button key={opt} type="button" className={`ie2-opt${isSel ? ' is-selected' : ''}`} onClick={toggle}>
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <input
                    type="text"
                    className="ie2-input"
                    value={val}
                    disabled={checked}
                    placeholder="Type answer..."
                    onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  />
                )}
                {checked && (
                  <div className={`ie2-rationale ${ok ? 'is-correct' : 'is-wrong'}`}>
                    <strong>{ok ? 'Correct.' : `Key: ${q.answer}.`}</strong> {q.why}
                  </div>
                )}
              </div>
            )
          })}
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="ie2-btn" onClick={() => { setChecked(true); setShowXray(true) }}>
              Check &amp; expose traps
            </button>
            {checked && (
              <button type="button" className="ie2-btn-secondary" onClick={() => { setAnswers({}); setChecked(false) }}>
                Reset lab
              </button>
            )}
          </div>
        </div>
      )}

      {showXray && Array.isArray(lab.transcript) && (
        <div className="ie2-transcript">
          <p className="ie2-check-label">Annotated X-Ray Transcript (Red = Distractor · Amber = Pivot · Blue = Paraphrase · Green = Confirmed Answer)</p>
          {lab.transcript.map((line) => (
            <div key={line.id} className={`ie2-tline${activeLineId === line.id ? ' is-active' : ''}`}>
              <span className="ie2-tspeaker">{line.speaker}</span>
              <div>
                <div className="ie2-ttext">{renderTaggedText(line.text, line.tags)}</div>
                {line.tags && line.tags.length > 0 && (
                  <div className="ie2-tag-notes">
                    {line.tags.map((t, ti) => (
                      <span key={ti} className="ie2-tag-pill">
                        <strong>{t.type}:</strong> {t.note}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {typeof line.start === 'number' && (
                <button type="button" className="ie2-btn-ghost" onClick={() => handleReplay(line)}>
                  Replay
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ReadingStudyLab({ lab }) {
  const [answers, setAnswers] = useState({})
  const [checked, setChecked] = useState(false)
  const [focusPara, setFocusPara] = useState(null)
  const [focusQuote, setFocusQuote] = useState('')

  const renderEvidence = (para) => {
    if (!focusQuote || focusPara !== para.id) return para.text
    const idx = para.text.indexOf(focusQuote)
    if (idx === -1) return para.text
    return (
      <>
        {para.text.slice(0, idx)}
        <mark className="ie2-evidence-mark">{focusQuote}</mark>
        {para.text.slice(idx + focusQuote.length)}
      </>
    )
  }

  return (
    <div className="ie2-lab-box">
      <p className="ie2-lab-eyebrow">{lab.kind === 'reading-umbrella' ? 'Interactive Umbrella Scope Lab' : 'Interactive Evidence & Paraphrase Lab'}</p>
      <h3 style={{ margin: '0 0 6px' }}>{lab.title}</h3>
      <p className="ie2-lab-inst">{lab.instruction}</p>

      {lab.visual && <IeltsVisual visual={lab.visual} />}

      <div className="ie2-diff-grid">
        <div className="ie2-card" style={{ padding: 14, maxHeight: 420, overflowY: 'auto' }}>
          {(lab.passage || []).map((p) => (
            <div key={p.id} className={`ie2-passage-para${focusPara === p.id ? ' is-evidence-focus' : ''}`} style={{ fontSize: 14.5 }}>
              <span className="ie2-para-id">{p.id}</span>
              {renderEvidence(p)}
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 10 }}>
          {(lab.questions || []).map((q) => {
            const val = answers[q.id] || ''
            const ok = checked ? isQuestionCorrect(q, val) : null
            return (
              <div key={q.id} style={{ padding: 12, border: '1px solid #e2e7ef', borderRadius: 9 }}>
                <p className="ie2-q-prompt" style={{ fontSize: 14, marginBottom: 8 }}>{q.prompt}</p>
                {q.options ? (
                  <div className="ie2-opt-list">
                    {q.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`ie2-opt${val === opt ? ' is-selected' : ''}${checked && opt === q.answer ? ' is-correct' : ''}${checked && val === opt && opt !== q.answer ? ' is-wrong' : ''}`}
                        onClick={() => !checked && setAnswers({ ...answers, [q.id]: opt })}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                ) : (
                  <input
                    type="text"
                    className="ie2-input"
                    value={val}
                    disabled={checked}
                    placeholder="Type answer from passage..."
                    onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })}
                  />
                )}
                {checked && (
                  <div className={`ie2-rationale ${ok ? 'is-correct' : 'is-wrong'}`}>
                    <strong>{ok ? 'Correct.' : `Key: ${q.answer}.`}</strong> {q.why}
                    {q.paraphraseBridge && <div style={{ marginTop: 4 }}><strong>Bridge:</strong> {q.paraphraseBridge}</div>}
                    {q.paragraph && (
                      <button
                        type="button"
                        className="ie2-btn-ghost"
                        style={{ paddingLeft: 0, marginTop: 4 }}
                        onClick={() => {
                          setFocusPara(q.paragraph)
                          setFocusQuote(q.evidenceQuote || '')
                        }}
                      >
                        Highlight evidence in Paragraph {q.paragraph}
                      </button>
                    )}
                  </div>
                )}
              </div>
            )
          })}
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="ie2-btn" onClick={() => setChecked(true)}>Check evidence</button>
            {checked && (
              <button type="button" className="ie2-btn-secondary" onClick={() => { setAnswers({}); setChecked(false); setFocusPara(null); setFocusQuote('') }}>
                Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function WritingStudyLab({ lab }) {
  const versions = Array.isArray(lab.versions) ? lab.versions : []
  const cases = Array.isArray(lab.cases) ? lab.cases : []
  const [selectedVerIdx, setSelectedVerIdx] = useState(versions.length > 1 ? versions.length - 1 : 0)
  const [compareMode, setCompareMode] = useState(versions.length >= 2)
  const [activeCaseIdx, setActiveCaseIdx] = useState(0)
  const [tier, setTier] = useState('compare')
  const [selectedChecks, setSelectedChecks] = useState({})

  const activeCase = cases[activeCaseIdx]

  return (
    <div className="ie2-lab-box">
      <div className="ie2-lab-head">
        <div>
          <p className="ie2-lab-eyebrow">{lab.kind === 'writing-dissector' ? 'Interactive Prompt Dissector' : 'Band 6 vs. Band 7 vs. Band 8 Diagnostic Diff'}</p>
          <h3>{lab.title}</h3>
        </div>
        {versions.length >= 2 && (
          <div className="ie2-track-switch">
            <button type="button" className={compareMode ? 'is-active' : ''} onClick={() => setCompareMode(true)}>
              Compare 6 vs 8
            </button>
            {versions.map((v, idx) => (
              <button
                key={v.band}
                type="button"
                className={!compareMode && selectedVerIdx === idx ? 'is-active' : ''}
                onClick={() => { setCompareMode(false); setSelectedVerIdx(idx) }}
              >
                {v.band}
              </button>
            ))}
          </div>
        )}
        {!versions.length && lab.band6 && lab.band8 && (
          <div className="ie2-track-switch">
            <button type="button" className={tier === 'compare' ? 'is-active' : ''} onClick={() => setTier('compare')}>Side-by-side</button>
            <button type="button" className={tier === 'band6' ? 'is-active' : ''} onClick={() => setTier('band6')}>Band 6</button>
            <button type="button" className={tier === 'band8' ? 'is-active' : ''} onClick={() => setTier('band8')}>Band 8+</button>
          </div>
        )}
      </div>
      <p className="ie2-lab-inst">{lab.instruction || lab.instructions}</p>

      {lab.prompt && (
        <div className="ie2-ref-row" style={{ marginBottom: 14, background: '#fafbfd' }}>
          <strong>Exam Prompt</strong>
          <p>{lab.prompt}</p>
        </div>
      )}

      {lab.visual && <IeltsVisual visual={lab.visual} />}

      {versions.length > 0 && (
        compareMode && versions.length >= 2 ? (
          <div className="ie2-diff-grid">
            {[versions[0], versions[versions.length - 1]].map((ver, vi) => (
              <div key={ver.band} className={`ie2-diff-col ${vi === 0 ? 'is-weak' : 'is-strong'}`}>
                <h4>{ver.band} · {ver.label}</h4>
                <p className="ie2-shared-note" style={{ margin: '0 0 10px' }}>{ver.criterionFocus}</p>
                <div style={{ display: 'grid', gap: 10 }}>
                  {(ver.paragraphs || []).map((p, pi) => (
                    <div key={pi}>
                      <strong style={{ fontSize: 12.5 }}>{p.role}</strong>
                      <p style={{ margin: '3px 0 4px', fontSize: 13.6 }}>{p.text}</p>
                      {p.note && <p className="ie2-shared-note" style={{ margin: 0 }}>{p.note}</p>}
                    </div>
                  ))}
                </div>
                {ver.verdict && <p style={{ margin: '10px 0 0', fontSize: 12.8 }}><strong>Examiner verdict:</strong> {ver.verdict}</p>}
              </div>
            ))}
          </div>
        ) : (
          (() => {
            const ver = versions[selectedVerIdx] || versions[0]
            return (
              <div className={`ie2-diff-col ${selectedVerIdx === 0 ? 'is-weak' : 'is-strong'}`}>
                <h4>{ver.band} · {ver.label}</h4>
                <p className="ie2-shared-note" style={{ margin: '0 0 10px' }}>{ver.criterionFocus}</p>
                <div className="ie2-ref-list">
                  {(ver.paragraphs || []).map((p, pi) => (
                    <div key={pi} className="ie2-ref-row">
                      <strong>{p.role}</strong>
                      <p style={{ color: '#182230', marginBottom: 4 }}>{p.text}</p>
                      {p.note && <p className="ie2-shared-note">{p.note}</p>}
                    </div>
                  ))}
                </div>
                {ver.verdict && <p style={{ margin: '10px 0 0', fontSize: 13 }}><strong>Examiner verdict:</strong> {ver.verdict}</p>}
              </div>
            )
          })()
        )
      )}

      {cases.length > 0 && activeCase && (
        <div style={{ marginTop: 12 }}>
          <div className="ie2-filter-row">
            {cases.map((c, idx) => (
              <button
                key={c.id || c.label}
                type="button"
                className={`ie2-chip${idx === activeCaseIdx ? ' is-active' : ''}`}
                onClick={() => setActiveCaseIdx(idx)}
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="ie2-ref-row" style={{ background: '#fafbfd', marginBottom: 12 }}>
            <strong>{activeCase.archetype || activeCase.label} {activeCase.register ? `· ${activeCase.register}` : ''}</strong>
            <p style={{ marginTop: 4 }}>{activeCase.prompt}</p>
            {activeCase.salutation && (
              <p className="ie2-shared-note" style={{ marginTop: 6 }}>
                Salutation: <strong>{activeCase.salutation}</strong> · Sign-off: <strong>{activeCase.signOff}</strong>
              </p>
            )}
          </div>
          {Array.isArray(activeCase.clauses) && (
            <div className="ie2-ref-list" style={{ marginBottom: 12 }}>
              {activeCase.clauses.map((cl, idx) => (
                <div key={idx} className="ie2-ref-row">
                  <strong>Prompt cue: "{cl.phrase}"</strong>
                  <p><strong>Must cover:</strong> {cl.obligation}</p>
                  <p style={{ color: '#8f5610', marginTop: 3 }}><strong>Band 6 trap:</strong> {cl.trap}</p>
                </div>
              ))}
            </div>
          )}
          {Array.isArray(activeCase.blueprint) && (
            <div className="ie2-method-box" style={{ margin: '10px 0 0' }}>
              <h3>Paragraph Blueprint</h3>
              <ol className="ie2-method-steps">
                {activeCase.blueprint.map((b, i) => (
                  <li key={i}><span className="ie2-step-num">{i + 1}</span><span>{b}</span></li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}

      {!versions.length && lab.band6 && lab.band8 && (
        <div className={tier === 'compare' ? 'ie2-diff-grid' : ''}>
          {(tier === 'compare' || tier === 'band6') && (
            <div className="ie2-diff-col is-weak">
              <h4>Band 6.0 Specimen</h4>
              <p style={{ whiteSpace: 'pre-line', fontSize: 13.8 }}>{lab.band6.text}</p>
              <p style={{ margin: '10px 0 0', fontSize: 12.8 }}><strong>Why it stalls at 6.0:</strong> {lab.band6.critique}</p>
            </div>
          )}
          {(tier === 'compare' || tier === 'band8') && (
            <div className="ie2-diff-col is-strong">
              <h4>Band 8.0+ Specimen</h4>
              <p style={{ whiteSpace: 'pre-line', fontSize: 13.8 }}>{lab.band8.text}</p>
              <p style={{ margin: '10px 0 0', fontSize: 12.8 }}><strong>Why it clears Band 8:</strong> {lab.band8.strengths}</p>
            </div>
          )}
        </div>
      )}

      {Array.isArray(lab.archetypes) && (
        <div className="ie2-ref-list" style={{ marginTop: 12 }}>
          {lab.archetypes.map((item) => {
            const open = Boolean(selectedChecks[item.name])
            return (
              <div key={item.name} className="ie2-ref-row">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                  <strong>{item.name}</strong>
                  <button
                    type="button"
                    className="ie2-btn-ghost"
                    onClick={() => setSelectedChecks({ ...selectedChecks, [item.name]: !open })}
                  >
                    {open ? 'Hide plan' : 'Dissect prompt'}
                  </button>
                </div>
                <p style={{ marginTop: 4 }}>{item.samplePrompt}</p>
                {open && (
                  <div className="ie2-rationale is-correct" style={{ marginTop: 8 }}>
                    <div><strong>Mandatory parts:</strong> {item.mustCover}</div>
                    <div style={{ marginTop: 4 }}><strong>4-paragraph structure:</strong> {item.structure}</div>
                    <div style={{ marginTop: 4 }}><strong>Band 6 trap:</strong> {item.trap}</div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function SpeakingStudyLab({ lab }) {
  const [prepLeft, setPrepLeft] = useState(60)
  const [prepRunning, setPrepRunning] = useState(false)
  const [prepNotes, setPrepNotes] = useState('')
  const [revealed, setRevealed] = useState({})

  useEffect(() => {
    if (!prepRunning) return
    const id = window.setInterval(() => {
      setPrepLeft((s) => {
        if (s <= 1) {
          setPrepRunning(false)
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [prepRunning])

  return (
    <div className="ie2-lab-box">
      <p className="ie2-lab-eyebrow">Interactive Speaking Lab</p>
      <h3 style={{ margin: '0 0 6px' }}>{lab.title}</h3>
      <p className="ie2-lab-inst">{lab.instruction}</p>

      {lab.audio && (
        <IeltsAudioPlayer
          src={lab.audio}
          title={lab.audioTitle || lab.title}
          accentNote={lab.accentLabel || 'Natural Band 8.0+ pacing model'}
        />
      )}

      {lab.kind === 'speaking-prep' && (
        <div className="ie2-card" style={{ padding: 16 }}>
          <p className="ie2-q-prompt">{lab.cueTopic}</p>
          <ul className="ie2-bullets">
            {(lab.bullets || []).map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '12px 0' }}>
            <span className="ie2-clock">00:{String(prepLeft).padStart(2, '0')}</span>
            <button type="button" className="ie2-btn" onClick={() => setPrepRunning((r) => !r)}>
              {prepRunning ? 'Pause 60s timer' : prepLeft === 0 ? 'Restart 60s timer' : 'Start 60s prep timer'}
            </button>
            <button type="button" className="ie2-btn-secondary" onClick={() => { setPrepRunning(false); setPrepLeft(60) }}>
              Reset
            </button>
          </div>
          <textarea
            className="ie2-editor"
            style={{ minHeight: 110 }}
            value={prepNotes}
            onChange={(e) => setPrepNotes(e.target.value)}
            placeholder="Jot 12-15 trigger keywords (Past context -> Core story -> Specific detail -> Reflection)..."
          />
          {lab.sampleNotes && (
            <div className="ie2-rationale" style={{ marginTop: 10 }}>
              <strong>Model 60-second keyword map:</strong> {lab.sampleNotes.join(' / ')}
            </div>
          )}
        </div>
      )}

      {lab.band6Sample && lab.band8Sample && (
        <div className="ie2-diff-grid">
          <div className="ie2-diff-col is-weak">
            <h4>Band 6.0 Reply</h4>
            <p style={{ fontSize: 13.8, whiteSpace: 'pre-line' }}>{lab.band6Sample}</p>
          </div>
          <div className="ie2-diff-col is-strong">
            <h4>Band 8.0+ Reply</h4>
            <p style={{ fontSize: 13.8, whiteSpace: 'pre-line' }}>{lab.band8Sample}</p>
          </div>
        </div>
      )}

      {(lab.modelTranscript || lab.cueCard?.modelTranscript) && (
        <div className="ie2-ref-row" style={{ marginTop: 12 }}>
          <strong>Full Exam-Length Spoken Model Transcript</strong>
          <p style={{ marginTop: 6, whiteSpace: 'pre-line' }}>{lab.modelTranscript || lab.cueCard.modelTranscript}</p>
          {lab.roundingOff && (
            <p style={{ marginTop: 8 }}><strong>Rounding-off follow-up:</strong> {Array.isArray(lab.roundingOff) ? lab.roundingOff.join(' / ') : lab.roundingOff}</p>
          )}
        </div>
      )}

      {Array.isArray(lab.criteriaBreakdown) && lab.criteriaBreakdown.length > 0 && (
        <div className="ie2-ref-list" style={{ marginTop: 12 }}>
          {lab.criteriaBreakdown.map((c) => (
            <div key={c.code} className="ie2-ref-row">
              <strong>{c.criterion} (Band {c.band6Score} vs. Band {c.band8Score})</strong>
              <p><strong>Band {c.band6Score}:</strong> {c.band6Note}</p>
              <p style={{ color: '#1f6645', marginTop: 3 }}><strong>Band {c.band8Score}:</strong> {c.band8Note}</p>
            </div>
          ))}
        </div>
      )}

      {Array.isArray(lab.reframes) && (
        <div className="ie2-ref-list" style={{ marginTop: 12 }}>
          {lab.reframes.map((item) => {
            const isOpen = Boolean(revealed[item.fn])
            return (
              <div key={item.fn} className="ie2-ref-row">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
                  <strong>{item.fn}: {item.question}</strong>
                  <button
                    type="button"
                    className="ie2-btn-ghost"
                    onClick={() => setRevealed({ ...revealed, [item.fn]: !isOpen })}
                  >
                    {isOpen ? 'Hide Band 8 upgrade' : 'Compare Band 6 -> 8'}
                  </button>
                </div>
                {isOpen && (
                  <div className="ie2-diff-grid" style={{ marginTop: 10 }}>
                    <div className="ie2-diff-col is-weak">
                      <h4>Band 6 (Personal Anecdote)</h4>
                      <p style={{ margin: 0, fontSize: 13.2 }}>{item.band6}</p>
                    </div>
                    <div className="ie2-diff-col is-strong">
                      <h4>Band 8 (Societal Analysis)</h4>
                      <p style={{ margin: 0, fontSize: 13.2 }}>{item.band8}</p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

const HAS_VISUAL_DEMO = new Set([
  'l-01', 'l-02', 'l-03', 'l-04', 'l-05', 'l-06', 'l-07', 'l-08',
  'r-01', 'r-02', 'r-03', 'r-04',
])

export function StudyLessonView({
  skill,
  skillTitle,
  lessons,
  activeUnitId,
  track,
  store,
  onMarkDone,
  practiceHref,
}) {
  const visibleLessons = lessons.filter(
    (l) => l.track === 'shared' || l.track === track
  )
  const activeLesson =
    visibleLessons.find((l) => l.id === activeUnitId) || visibleLessons[0]
  const currentIdx = visibleLessons.findIndex((l) => l.id === activeLesson?.id)
  const prevLesson = currentIdx > 0 ? visibleLessons[currentIdx - 1] : null
  const nextLesson =
    currentIdx >= 0 && currentIdx < visibleLessons.length - 1
      ? visibleLessons[currentIdx + 1]
      : null

  const hasDemo = activeLesson ? HAS_VISUAL_DEMO.has(activeLesson.id) : false
  const hasLab = Boolean(activeLesson?.workedLab)
  const defaultTab = hasDemo ? 'visual' : hasLab ? 'lab' : 'guide'

  const [activeTab, setActiveTab] = useState(defaultTab)
  const [picked, setPicked] = useState(null)
  const [openGroup, setOpenGroup] = useState(activeLesson?.partLabel || '')

  useEffect(() => {
    setPicked(null)
    setActiveTab(hasDemo ? 'visual' : hasLab ? 'lab' : 'guide')
    if (activeLesson?.partLabel) {
      setOpenGroup(activeLesson.partLabel)
    }
  }, [activeLesson?.id, activeLesson?.partLabel, hasDemo, hasLab])

  if (!activeLesson) return null

  const groups = Array.from(new Set(visibleLessons.map((l) => l.partLabel)))

  const handleCheck = (idx) => {
    setPicked(idx)
    if (idx === activeLesson.check.answer) {
      onMarkDone(activeLesson.id)
    }
  }

  return (
    <div className="vd-shell">
      <nav className="vd-rail" aria-label={skillTitle}>
        <div className="vd-rail-sticky">
          <div className="vd-sw" role="tablist" aria-label={`${skillTitle} mode`}>
            <a
              href={`#/application/tests/ielts/${skill}/study?unit=${activeLesson.id}&track=${track}`}
              className="is-on"
              aria-current="page"
            >
              Study
            </a>
            <a href={practiceHref}>Practice</a>
          </div>

          {groups.map((grp) => {
            const grpLessons = visibleLessons.filter((l) => l.partLabel === grp)
            const isExpanded = openGroup === grp || grp === activeLesson.partLabel
            return (
              <div key={grp}>
                <button
                  type="button"
                  className={`vd-part-btn${isExpanded ? ' is-active' : ''}`}
                  aria-expanded={isExpanded}
                  onClick={() => {
                    setOpenGroup(grp)
                    if (grp !== activeLesson.partLabel && grpLessons[0]) {
                      window.location.hash = `#/application/tests/ielts/${skill}/study?unit=${grpLessons[0].id}&track=${track}`
                    }
                  }}
                >
                  <span>{grp}</span>
                </button>
                {isExpanded && (
                  <ul className="vd-tree">
                    {grpLessons.map((lesson) => {
                      const isActive = lesson.id === activeLesson.id
                      const isDone = Boolean(store.completedLessons?.[lesson.id])
                      return (
                        <li key={lesson.id}>
                          <a
                            href={`#/application/tests/ielts/${skill}/study?unit=${lesson.id}&track=${track}`}
                            className={isActive ? 'is-current' : ''}
                            aria-current={isActive ? 'page' : undefined}
                          >
                            <span>{lesson.title}</span>
                            {isDone && (
                              <span className="vd-tree-check" aria-label="Completed">
                                ✓
                              </span>
                            )}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </div>
            )
          })}
        </div>
      </nav>

      <main className="vd-main">
        <div className="vd-crumb">
          <a href="#/application/tests">English Tests</a>
          <span aria-hidden="true">›</span>
          <a href={`#/application/tests/ielts/home/study?track=${track}`}>IELTS</a>
          <span aria-hidden="true">›</span>
          <span>{skillTitle}</span>
          {activeLesson.partLabel && activeLesson.partLabel !== 'All Parts' && (
            <>
              <span aria-hidden="true">›</span>
              <span>{activeLesson.partLabel}</span>
            </>
          )}
        </div>

        <h1 className="vd-h1">{activeLesson.title}</h1>
        <p className="vd-lead">{activeLesson.lead}</p>

        {/* Primary Visual Teaching Card (Visual Direction first!) */}
        {activeTab === 'visual' && hasDemo && (
          <IeltsVisualDemo lessonId={activeLesson.id} skill={skill} />
        )}

        {/* Worked Exam Lab */}
        {activeTab === 'lab' && activeLesson.workedLab && (
          <>
            {(activeLesson.workedLab.kind === 'listening-xray' || activeLesson.workedLab.kind === 'listening-map') && (
              <ListeningStudyLab key={activeLesson.id} lab={activeLesson.workedLab} />
            )}
            {(activeLesson.workedLab.kind === 'reading-evidence' || activeLesson.workedLab.kind === 'reading-umbrella') && (
              <ReadingStudyLab key={activeLesson.id} lab={activeLesson.workedLab} />
            )}
            {(activeLesson.workedLab.kind === 'writing-diff' || activeLesson.workedLab.kind === 'writing-dissector') && (
              <WritingStudyLab key={activeLesson.id} lab={activeLesson.workedLab} />
            )}
            {(activeLesson.workedLab.kind === 'speaking-model' || activeLesson.workedLab.kind === 'speaking-prep' || activeLesson.workedLab.kind === 'speaking-reframe') && (
              <SpeakingStudyLab key={activeLesson.id} lab={activeLesson.workedLab} />
            )}
          </>
        )}

        {/* Structured Guide, Reference Tables & Quick Mastery Check */}
        {activeTab === 'guide' && (
          <div className="vd-cd" style={{ padding: '28px 32px' }}>
            {(activeLesson.sections || []).map((sec) => (
              <section key={sec.heading} className="ie2-section">
                <h2>{sec.heading}</h2>
                {(sec.paragraphs || []).map((p, i) => <p key={i}>{p}</p>)}
                {Array.isArray(sec.bullets) && (
                  <ul className="ie2-bullets">
                    {sec.bullets.map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
                {sec.table && (
                  <div className="ie2-data-table-wrap">
                    <table className="ie2-data-table">
                      <thead>
                        <tr>{sec.table.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                      </thead>
                      <tbody>
                        {sec.table.rows.map((row, ri) => (
                          <tr key={ri}>
                            {row.map((cell, ci) => <td key={ci}>{ci === 0 ? <strong>{cell}</strong> : cell}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}

            {activeLesson.table && (
              <div className="ie2-data-table-wrap">
                <table className="ie2-data-table">
                  <thead>
                    <tr>{activeLesson.table.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {activeLesson.table.rows.map((row, ri) => (
                      <tr key={ri}>
                        {row.map((cell, ci) => <td key={ci}>{ci === 0 ? <strong>{cell}</strong> : cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {Array.isArray(activeLesson.methodSteps) && activeLesson.methodSteps.length > 0 && (
              <section className="ie2-method-box" style={{ background: '#F8F9FB' }}>
                <h3>Exam Method</h3>
                <ol className="ie2-method-steps">
                  {activeLesson.methodSteps.map((step, i) => (
                    <li key={i}>
                      <span className="ie2-step-num">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {activeLesson.check && (
              <section style={{ marginTop: 24, paddingTop: 22, borderTop: '1px solid #E2E7EE' }}>
                <p className="vd-k" style={{ marginBottom: 8, fontWeight: 600 }}>Quick check</p>
                <p className="ie2-q-prompt" style={{ fontSize: 16 }}>{activeLesson.check.prompt}</p>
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
                        onClick={() => handleCheck(idx)}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
                {picked !== null && (
                  <div className={`ie2-rationale ${picked === activeLesson.check.answer ? 'is-correct' : 'is-wrong'}`}>
                    <strong>{picked === activeLesson.check.answer ? 'Correct.' : 'Review this point.'}</strong>{' '}
                    {activeLesson.check.why}
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* Quiet hairline switcher for deep exam lab & full reference guide */}
        {(hasDemo || hasLab) && (
          <div className="vd-subtabs" role="tablist" aria-label="Lesson views">
            {hasDemo && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'visual'}
                className={activeTab === 'visual' ? 'is-active' : ''}
                onClick={() => setActiveTab('visual')}
              >
                Visual walkthrough
              </button>
            )}
            {hasLab && (
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'lab'}
                className={activeTab === 'lab' ? 'is-active' : ''}
                onClick={() => setActiveTab('lab')}
              >
                Worked exam lab
              </button>
            )}
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'guide'}
              className={activeTab === 'guide' ? 'is-active' : ''}
              onClick={() => setActiveTab('guide')}
            >
              Lesson notes &amp; check
            </button>
          </div>
        )}

        <footer className="vd-nx">
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <span className="vd-k">
              Lesson {currentIdx + 1} of {visibleLessons.length}
            </span>
            {prevLesson && (
              <a
                href={`#/application/tests/ielts/${skill}/study?unit=${prevLesson.id}&track=${track}`}
                className="vd-k"
                style={{ textDecoration: 'underline' }}
              >
                &larr; Previous
              </a>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {nextLesson ? (
              <a
                href={`#/application/tests/ielts/${skill}/study?unit=${nextLesson.id}&track=${track}`}
                className="vd-btn"
                onClick={() => onMarkDone(activeLesson.id)}
              >
                Next: {nextLesson.title} &rarr;
              </a>
            ) : (
              <a
                href={practiceHref}
                className="vd-btn"
                onClick={() => onMarkDone(activeLesson.id)}
              >
                Go to {skillTitle} Practice &rarr;
              </a>
            )}
          </div>
        </footer>
      </main>
    </div>
  )
}
