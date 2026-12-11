/**
 * Annotated Guided Tests (4 Completely Unseen Sets: 2 Academic, 2 General Training).
 *
 * Distinct from blind Practice and timed Mocks: every question pairs an optional
 * pre-attempt Strategic Checkpoint ("where learners get confused") with a rich
 * post-answer Trap Autopsy (5-8s Listening Distractor Replay, Reading Evidence
 * Auto-Scroll + Paraphrase Bridge, Writing Band 6->7->8 rubric diff, Speaking
 * Band 6 vs Band 8 audio contrast).
 */
import React, { useState } from 'react'
import { IeltsAudioPlayer } from '../ieltsAudioPlayer.jsx'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import { countWords, isQuestionCorrect } from '../ieltsScoring.js'
import { renderParagraphWithMarks } from './PracticeRunner.jsx'

export function GuidedTestRunner({ sets, track, route, store, onSaveGuided }) {
  const trackSets = sets.filter((s) => s.track === track)
  const activeSet = route.set ? sets.find((s) => s.id === route.set) : null

  const [skillTab, setSkillTab] = useState('listening')
  const [showHint, setShowHint] = useState({})
  const [replayWin, setReplayWin] = useState(null)
  const [focusPara, setFocusPara] = useState(null)
  const [focusQuote, setFocusQuote] = useState('')
  const [writingLens, setWritingLens] = useState('TA')

  if (!activeSet) {
    return (
      <div className="ie2-wrap">
        <header className="ie2-skill-head">
          <div>
            <h1>Annotated Guided Tests</h1>
            <p>
              Unseen walkthrough tests showing exactly where candidates lose marks, with pre-question checkpoints and post-answer trap autopsies.
            </p>
          </div>
          <a href={`#/application/tests/ielts/mock/practice?track=${track}`} className="ie2-btn-secondary">
            Go to Full CD-IELTS Mocks &rarr;
          </a>
        </header>

        <div className="ie2-task-list">
          {trackSets.map((set, idx) => {
            const saved = store.guidedAttempts?.[set.id]
            const checkedCount = saved ? Object.keys(saved.checked || {}).length : 0
            return (
              <a
                key={set.id}
                href={`#/application/tests/ielts/guided/study?set=${set.id}&track=${set.track}`}
                className="ie2-task-row"
              >
                <div>
                  <strong>Guided Test 0{idx + 1}: {set.title}</strong>
                  <div className="ie2-task-meta">
                    <span>{set.track === 'gt' ? 'General Training' : 'Academic'}</span>
                    <span>{set.focusSummary}</span>
                    <span>4 annotated skills (100% unseen material)</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {checkedCount > 0 && (
                    <span className="ie2-status-pill is-done">{checkedCount} autopsies inspected</span>
                  )}
                  <span className="ie2-btn-ghost">Open walkthrough &rarr;</span>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    )
  }

  const saved = store.guidedAttempts?.[activeSet.id] || { answers: {}, checked: {} }

  const setAnswer = (qid, val) => {
    onSaveGuided(activeSet.id, {
      ...saved,
      answers: { ...saved.answers, [qid]: val },
      updatedAt: Date.now(),
    })
  }

  const markChecked = (qid) => {
    onSaveGuided(activeSet.id, {
      ...saved,
      checked: { ...saved.checked, [qid]: true },
      updatedAt: Date.now(),
    })
  }

  const listening = activeSet.listening
  const reading = activeSet.reading
  const writing = activeSet.writing
  const speaking = activeSet.speaking

  return (
    <div className="ie2-cdi-shell">
      <div className="ie2-cdi-bar">
        <div>
          <strong>{activeSet.title}</strong>
          <div className="ie2-shared-note">Annotated Guided Walkthrough · Toggle checkpoints before answering, then inspect each trap autopsy</div>
        </div>
        <a href={`#/application/tests/ielts/guided/study?track=${activeSet.track}`} className="ie2-btn-secondary">
          All Guided Tests
        </a>
      </div>

      <div className="ie2-filter-row" role="tablist" aria-label="Guided test skills">
        {[
          ['listening', '1. Listening X-Ray'],
          ['reading', '2. Reading Evidence'],
          ['writing', '3. Writing Band 6->8 Lab'],
          ['speaking', '4. Speaking Contrast'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={skillTab === id}
            className={`ie2-chip${skillTab === id ? ' is-active' : ''}`}
            onClick={() => setSkillTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {skillTab === 'listening' && listening && (
        <div className="ie2-wrap-narrow" style={{ padding: 0 }}>
          <div className="ie2-card">
            <p className="ie2-check-label">{listening.partLabel}</p>
            <h2 style={{ margin: '0 0 8px' }}>{listening.title}</h2>
            <p className="ie2-shared-note" style={{ marginBottom: 14 }}>{listening.instructions}</p>
            <IeltsAudioPlayer
              src={listening.audio}
              title={listening.title}
              accentNote={listening.accentLabel}
              replayWindow={replayWin}
            />
            {listening.visual && <IeltsVisual visual={listening.visual} />}
          </div>

          <div style={{ display: 'grid', gap: 12, marginTop: 14 }}>
            {listening.questions.map((q) => {
              const val = saved.answers[q.id] || ''
              const isChecked = Boolean(saved.checked[q.id])
              const ok = isChecked ? isQuestionCorrect(q, val) : null
              return (
                <div key={q.id} className="ie2-card" style={{ padding: '15px 18px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'flex-start' }}>
                    <p className="ie2-q-prompt" style={{ margin: 0 }}>{q.num}. {q.prompt}</p>
                    <button
                      type="button"
                      className="ie2-btn-ghost"
                      onClick={() => setShowHint({ ...showHint, [q.id]: !showHint[q.id] })}
                    >
                      {showHint[q.id] ? 'Hide checkpoint' : 'Where people get confused'}
                    </button>
                  </div>

                  {showHint[q.id] && (
                    <div className="ie2-rationale" style={{ marginBottom: 10 }}>
                      <strong>Pre-question checkpoint:</strong> {q.checkpoint}
                    </div>
                  )}

                  <div style={{ marginTop: 10 }}>
                    {q.options ? (
                      <div className="ie2-opt-list">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`ie2-opt${val === opt ? ' is-selected' : ''}${isChecked && opt === q.answer ? ' is-correct' : ''}${isChecked && val === opt && opt !== q.answer ? ' is-wrong' : ''}`}
                            onClick={() => setAnswer(q.id, opt)}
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
                        placeholder={q.limitHint || 'Type answer...'}
                        onChange={(e) => setAnswer(q.id, e.target.value)}
                      />
                    )}
                  </div>

                  <div style={{ marginTop: 10, display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                    <button type="button" className="ie2-btn-secondary" onClick={() => markChecked(q.id)}>
                      {isChecked ? 'Autopsy open' : 'Check & inspect trap autopsy'}
                    </button>
                    {isChecked && Array.isArray(q.replayRange) && (
                      <button
                        type="button"
                        className="ie2-btn-ghost"
                        onClick={() => setReplayWin({ start: q.replayRange[0], end: q.replayRange[1], nonce: Date.now() })}
                      >
                        Replay 6s distractor clip
                      </button>
                    )}
                  </div>

                  {isChecked && (
                    <div className={`ie2-rationale ${ok ? 'is-correct' : 'is-wrong'}`}>
                      <div><strong>{ok ? 'Correct.' : `Answer: ${q.answer}.`}</strong> {q.trapAutopsy}</div>
                      {q.remedialUnit && (
                        <a href={`#/application/tests/ielts/listening/study?unit=${q.remedialUnit}`} className="ie2-btn-ghost" style={{ paddingLeft: 0, display: 'inline-block', marginTop: 4 }}>
                          Review matching Listening lesson &rarr;
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {skillTab === 'reading' && reading && (
        <div className="ie2-split-workspace">
          <div className="ie2-pane">
            <p className="ie2-check-label">{reading.partLabel}</p>
            <h2 style={{ margin: '0 0 10px' }}>{reading.title}</h2>
            {reading.passage.map((p) => (
              <div
                key={p.id}
                id={`gpara-${p.id}`}
                className={`ie2-passage-para${focusPara === p.id ? ' is-evidence-focus' : ''}`}
              >
                <span className="ie2-para-id">{p.id}</span>
                {renderParagraphWithMarks(p.text, [], focusPara === p.id ? focusQuote : '')}
              </div>
            ))}
          </div>

          <div className="ie2-pane" style={{ display: 'grid', gap: 12 }}>
            {reading.headingBank && (
              <div className="ie2-ref-row" style={{ background: '#fafbfd' }}>
                <strong>Headings</strong>
                {reading.headingBank.map((h) => <p key={h.letter}><strong>{h.letter}.</strong> {h.text}</p>)}
              </div>
            )}
            {reading.questions.map((q) => {
              const val = saved.answers[q.id] || ''
              const isChecked = Boolean(saved.checked[q.id])
              const ok = isChecked ? isQuestionCorrect(q, val) : null
              return (
                <div key={q.id} className="ie2-card" style={{ padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <p className="ie2-q-prompt" style={{ margin: 0, fontSize: 14.2 }}>{q.num}. {q.prompt}</p>
                    <button type="button" className="ie2-btn-ghost" onClick={() => setShowHint({ ...showHint, [q.id]: !showHint[q.id] })}>
                      {showHint[q.id] ? 'Hide hint' : 'Trap warning'}
                    </button>
                  </div>
                  {showHint[q.id] && (
                    <div className="ie2-rationale" style={{ marginBottom: 8 }}>
                      <strong>Checkpoint:</strong> {q.checkpoint}
                    </div>
                  )}
                  <div style={{ marginTop: 8 }}>
                    {q.options ? (
                      <div className="ie2-opt-list">
                        {q.options.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            className={`ie2-opt${val === opt ? ' is-selected' : ''}${isChecked && opt === q.answer ? ' is-correct' : ''}${isChecked && val === opt && opt !== q.answer ? ' is-wrong' : ''}`}
                            onClick={() => setAnswer(q.id, opt)}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    ) : (
                      <input type="text" className="ie2-input" value={val} onChange={(e) => setAnswer(q.id, e.target.value)} placeholder={q.limitHint || 'Type answer...'} />
                    )}
                  </div>
                  <div style={{ marginTop: 8, display: 'flex', gap: 10 }}>
                    <button type="button" className="ie2-btn-secondary" onClick={() => {
                      markChecked(q.id)
                      setFocusPara(q.paragraph)
                      setFocusQuote(q.evidenceQuote || '')
                      document.getElementById(`gpara-${q.paragraph}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                    }}>
                      Check &amp; highlight evidence
                    </button>
                  </div>
                  {isChecked && (
                    <div className={`ie2-rationale ${ok ? 'is-correct' : 'is-wrong'}`}>
                      <div><strong>{ok ? 'Correct.' : `Answer: ${q.answer}.`}</strong> {q.trapAutopsy}</div>
                      {q.paraphraseBridge && <div style={{ marginTop: 4 }}><strong>Bridge:</strong> {q.paraphraseBridge}</div>}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {skillTab === 'writing' && writing && (
        <div className="ie2-wrap-narrow" style={{ padding: 0 }}>
          <div className="ie2-card">
            <p className="ie2-check-label">Guided Writing Task</p>
            <h2 style={{ margin: '0 0 8px' }}>{writing.title}</h2>
            <p style={{ fontSize: 15 }}>{writing.prompt}</p>
            {writing.visual && <IeltsVisual visual={writing.visual} />}
            <textarea
              className="ie2-editor"
              style={{ minHeight: 190, marginTop: 12 }}
              spellCheck={false}
              value={saved.answers.guidedWriting || ''}
              onChange={(e) => setAnswer('guidedWriting', e.target.value)}
              placeholder="Draft your own overview/outline or full response before opening the Band 6 -> 7 -> 8 comparison..."
            />
            <div className="ie2-word-strip">
              <span>Your draft: <strong>{countWords(saved.answers.guidedWriting || '')}</strong> words</span>
              <button type="button" className="ie2-btn" onClick={() => markChecked('guidedWriting')}>
                Compare Band 6.0 vs. Band 8.0+
              </button>
            </div>
          </div>

          {saved.checked.guidedWriting && (
            <div className="ie2-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
                <h2 style={{ margin: 0 }}>Rubric Lens Comparison</h2>
                <div className="ie2-filter-row" style={{ marginBottom: 0 }}>
                  {['TA', 'CC', 'LR', 'GRA'].map((lens) => (
                    <button key={lens} type="button" className={`ie2-chip${writingLens === lens ? ' is-active' : ''}`} onClick={() => setWritingLens(lens)}>
                      {lens} Lens
                    </button>
                  ))}
                </div>
              </div>
              {writing.lensNotes?.[writingLens] && (
                <div className="ie2-rationale" style={{ marginBottom: 14 }}>
                  <strong>{writingLens} Examiner Focus:</strong> {writing.lensNotes[writingLens]}
                </div>
              )}
              <div className="ie2-diff-grid">
                <div className="ie2-diff-col is-weak">
                  <h4>Band 6.0 Response</h4>
                  <p style={{ fontSize: 13.6, whiteSpace: 'pre-line' }}>{writing.band6Text}</p>
                </div>
                <div className="ie2-diff-col is-strong">
                  <h4>Band 8.0+ Response</h4>
                  <p style={{ fontSize: 13.6, whiteSpace: 'pre-line' }}>{writing.band8Text}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {skillTab === 'speaking' && speaking && (
        <div className="ie2-wrap-narrow" style={{ padding: 0 }}>
          <div className="ie2-card">
            <p className="ie2-check-label">Guided Speaking Contrast (Part 2 + Part 3 Escalation)</p>
            <h2 style={{ margin: '0 0 8px' }}>{speaking.title}</h2>
            <p className="ie2-q-prompt">{speaking.prompt}</p>
            {speaking.modelAudio && (
              <IeltsAudioPlayer
                src={speaking.modelAudio}
                title="Band 8.0+ Guided Speaking Model"
                accentNote="Notice smooth thought-group chunking, contrastive stress, and societal framing"
              />
            )}
            <div className="ie2-diff-grid">
              <div className="ie2-diff-col is-weak">
                <h4>Band 6.0 Response (What Holds It Back)</h4>
                <p style={{ fontSize: 13.8, whiteSpace: 'pre-line' }}>{speaking.band6Text}</p>
                <p style={{ fontSize: 12.8, marginTop: 8 }}><strong>Trap:</strong> {speaking.band6Note}</p>
              </div>
              <div className="ie2-diff-col is-strong">
                <h4>Band 8.0+ Response</h4>
                <p style={{ fontSize: 13.8, whiteSpace: 'pre-line' }}>{speaking.band8Text}</p>
                <p style={{ fontSize: 12.8, marginTop: 8 }}><strong>Why it clears Band 8:</strong> {speaking.band8Note}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
