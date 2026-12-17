import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { isReviewRecordingHeld } from './reviewRecordings'
import ToeicReviewAudioNotice from './components/ToeicReviewAudioNotice'
import ToeicIcon from './components/ToeicIcons'
import ToeicWaveformPlayer, { findAudioTiming } from './components/ToeicWaveformPlayer'
import ToeicGraphicCard from './components/ToeicGraphicCard'
import { TOEIC_PARTS, toeicHash, toeicPartByNumber } from './toeicNavigation'

export const ORIGINAL_PART_DIRECTIONS = {
  1: 'For each photograph, listen to four short statements (A-D) played once and choose the one that best describes what you see.',
  2: 'Listen to a spoken question or statement followed by three responses (A-C). Nothing is printed for this part; mark the best reply on your answer sheet.',
  3: 'Listen to each workplace conversation once, review any accompanying graphic, and choose the best answer (A-D) for each of the three questions.',
  4: 'Listen to each short talk once, inspect any accompanying graphic, and choose the best answer (A-D) for each of the three questions.',
  5: 'Read each incomplete sentence and select the word or phrase (A-D) that best completes it.',
  6: 'Read each workplace passage and select the word, phrase, or sentence (A-D) that best fits each numbered blank.',
  7: 'Read the single or linked workplace documents and select the best answer (A-D) for each question.',
}

function renderMarkText(text, highlights = [], active = false) {
  if (!active || !highlights.length || typeof text !== 'string') return text
  const valid = Array.from(new Set(highlights.filter((h) => typeof h === 'string' && h.trim().length >= 2).map((h) => h.trim()))).sort((a, b) => b.length - a.length)
  if (!valid.length) return text
  const escaped = valid.map((p) => {
    const safe = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return p.length <= 3 && /^[a-zA-Z0-9]+$/.test(p) ? `\\b${safe}\\b` : safe
  })
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi')
  return text.split(regex).map((chunk, i) =>
    valid.some((v) => v.toLowerCase() === chunk.toLowerCase()) ? <mark key={i}>{chunk}</mark> : chunk,
  )
}

function rowHasClue(row, highlights = [], active = false) {
  if (!active || !highlights.length || !Array.isArray(row)) return false
  const text = row.join(' ').toLowerCase()
  return highlights.some((h) => typeof h === 'string' && h.trim().length >= 2 && text.includes(h.trim().toLowerCase()))
}

function PaperDocument({ doc, highlights = [], showMarks = false }) {
  if (!doc) return null
  const isEmail = doc.genre === 'email' || doc.genre === 'memo' || doc.meta?.length > 0
  return (
    <div className={`paperDoc${isEmail ? ' order' : ''}`} lang="en">
      {doc.meta?.length > 0 && (
        <div className="from">
          {doc.meta.map(([k, v]) => (
            <div key={k}>
              <b>{k}:</b> {renderMarkText(v, highlights, showMarks)}
            </div>
          ))}
        </div>
      )}
      {doc.title && <h3 style={{ fontSize: 16, marginBottom: 6 }}>{doc.title}</h3>}
      {doc.subtitle && <p className="sm mute" style={{ marginTop: 0 }}>{doc.subtitle}</p>}
      {doc.genre === 'chat' && Array.isArray(doc.messages) ? (
        doc.messages.map((m, i) => (
          <p key={i}>
            <b>{m.sender} ({m.time}):</b> {renderMarkText(m.text, highlights, showMarks)}
          </p>
        ))
      ) : (
        <>
          {doc.paragraphs?.map((para, i) => (
            <p key={i}>{renderMarkText(para, highlights, showMarks)}</p>
          ))}
          {doc.table && (
            <table>
              <thead>
                <tr>
                  {doc.table.headers.map((h) => <th key={h}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {doc.table.rows.map((row, ri) => (
                  <tr key={ri} className={rowHasClue(row, highlights, showMarks) ? 'markrow' : undefined}>
                    {row.map((cell, ci) => (
                      <td key={ci}>{renderMarkText(cell, highlights, showMarks)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {doc.bullets?.map((b, i) => (
            <p key={i}>· {renderMarkText(b, highlights, showMarks)}</p>
          ))}
          {doc.footerNote && <p style={{ fontSize: 13 }}>{renderMarkText(doc.footerNote, highlights, showMarks)}</p>}
        </>
      )}
    </div>
  )
}

function Part6PaperDoc({ doc, blanks, showMarks = false }) {
  if (!doc) return null
  return (
    <div className="paperDoc order" lang="en">
      {doc.meta?.length > 0 && (
        <div className="from">
          {doc.meta.map(([k, v]) => (
            <div key={k}>
              <b>{k}:</b> {v}
            </div>
          ))}
        </div>
      )}
      {doc.title && <h3 style={{ fontSize: 16, marginBottom: 6 }}>{doc.title}</h3>}
      {doc.paragraphs.map((para, pi) => (
        <p key={pi}>
          {para.map((seg, si) => {
            if (typeof seg === 'string') return seg
            if (seg.blank) {
              const b = blanks.find((x) => x.number === seg.blank)
              if (showMarks && b) {
                const ans = b.options.find((o) => o.key === b.correctKey)?.text || ''
                return <mark key={si}>{ans}</mark>
              }
              return (
                <span key={si} className="gap">
                  -------<small>{seg.blank}.</small>
                </span>
              )
            }
            return seg.text || ''
          })}
        </p>
      ))}
    </div>
  )
}

function Verdict({ chosen, correctKey, ja }) {
  const gotIt = chosen === correctKey
  return (
    <span className="verdict">
      {chosen && !gotIt && <span className="miss">{ja ? `選択 ${chosen}` : `You chose ${chosen}`}</span>}
      <span className="graded">
        {gotIt ? (
          <>
            <ToeicIcon name="check" />
            {ja ? `${correctKey} 正解` : `${correctKey} is correct`}
          </>
        ) : (
          ja ? `正解 ${correctKey}` : `Correct answer ${correctKey}`
        )}
      </span>
    </span>
  )
}

export default function ToeicPracticeRunner({
  task,
  partTasks = [],
  onRecordResult,
  nextTask = null,
  language = 'en',
}) {
  const ja = language === 'ja'
  const pickerRef = useRef(null)
  const audioQueueRef = useRef(null)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [audioStatus, setAudioStatus] = useState('idle') // idle | playing | done
  const [playingTrackIdx, setPlayingTrackIdx] = useState(0)
  const submittedRef = useRef(false)

  const items = useMemo(() => {
    if (task.kind === 'part1' || task.kind === 'part2' || task.kind === 'part5') return task.items || []
    if (task.kind === 'part6') return task.blanks || []
    return task.questions || []
  }, [task])

  const audioClips = useMemo(() => {
    if (task.kind === 'part1' || task.kind === 'part2') {
      return (task.items || []).map((it) => it.audioSrc).filter(Boolean)
    }
    if (task.kind === 'part34' && task.audioSrc) return [task.audioSrc]
    return []
  }, [task])

  const audioHeld = audioClips.some(isReviewRecordingHeld)

  const totalAudioSec = useMemo(() => {
    let sum = 0
    for (const src of audioClips) {
      sum += findAudioTiming(src)?.duration || 16
    }
    return Math.round(sum)
  }, [audioClips])

  useEffect(() => {
    if (submitted) return undefined
    const id = window.setInterval(() => setElapsed((prev) => prev + 1), 1000)
    return () => window.clearInterval(id)
  }, [submitted])

  const handleMark = useCallback(
    (key, letter) => {
      if (submitted) return
      setAnswers((prev) => ({ ...prev, [key]: letter }))
    },
    [submitted],
  )

  const finalize = useCallback(() => {
    if (submittedRef.current) return
    submittedRef.current = true
    if (audioQueueRef.current) audioQueueRef.current.pause()
    let correct = 0
    const outcomes = []
    for (let i = 0; i < items.length; i += 1) {
      const it = items[i]
      const key = it.id ?? it.number ?? i + 1
      const picked = answers[key] || ''
      const ok = picked === it.correctKey
      if (ok) correct += 1
      outcomes.push({
        itemId: it.itemId || `${task.id}-${key}`,
        sourceKind: 'practice',
        sourceId: task.id,
        part: task.part,
        section: task.section,
        skill: it.skill || it.errorTag || it.skillTag || `part-${task.part}`,
        promptPreview: it.prompt || it.sentence || it.promptText || task.title,
        userChoice: picked,
        correctKey: it.correctKey,
        remedialLessonId: it.remedialLessonId || task.remedialLessonId || null,
        ok,
      })
    }
    setSubmitted(true)
    onRecordResult?.({
      taskId: task.id,
      correct,
      total: items.length,
      seconds: elapsed,
      mode: 'untimed',
      outcomes,
    })
  }, [answers, elapsed, items, onRecordResult, task])

  const startSinglePlay = () => {
    if (audioHeld || audioStatus !== 'idle' || audioClips.length === 0) return
    setAudioStatus('playing')
    setPlayingTrackIdx(0)
    window.setTimeout(() => {
      audioQueueRef.current?.play().catch(() => {})
    }, 60)
  }

  const handleClipEnded = () => {
    if (playingTrackIdx + 1 < audioClips.length) {
      const next = playingTrackIdx + 1
      setPlayingTrackIdx(next)
      window.setTimeout(() => {
        audioQueueRef.current?.play().catch(() => {})
      }, 900)
    } else {
      setAudioStatus('done')
    }
  }

  const handleReset = () => {
    submittedRef.current = false
    setAnswers({})
    setSubmitted(false)
    setElapsed(0)
    setAudioStatus('idle')
    setPlayingTrackIdx(0)
  }

  const answeredCount = items.filter((it, idx) => Boolean(answers[it.id ?? it.number ?? idx + 1])).length
  const correctCount = submitted
    ? items.filter((it, idx) => answers[it.id ?? it.number ?? idx + 1] === it.correctKey).length
    : 0
  const partMeta = toeicPartByNumber(task.part)
  const studyHref = task.remedialLessonId
    ? toeicHash(task.section, { mode: 'study', lesson: task.remedialLessonId })
    : toeicHash(task.section, { mode: 'study', part: task.part })
  const allHighlights = submitted ? (task.questions || []).flatMap((q) => q.evidence || []) : []
  const closePicker = () => {
    if (pickerRef.current) pickerRef.current.open = false
  }

  return (
    <div>
      {/* Exact Prototype Part Header */}
      <div className="lead">
        <div>
          <h1>{ja ? partMeta.jaName : partMeta.name}</h1>
          <p>{ja ? '解答用紙にマークし、すべて解答してから答えを確認しましょう。' : 'Use the answer sheet. Check your answers when you finish the set.'}</p>
        </div>
      </div>

      {/* Exact Prototype Mode Bar (.modes) + Set Picker Dropdown (.pick) */}
      <div className="modes">
        <nav className="tabs" aria-label="Lesson mode">
          <a href={studyHref}>
            <ToeicIcon name="book-open" />
            <span>Study</span>
          </a>
          <a href={toeicHash(task.section, { mode: 'practice', task: task.id })} aria-current="page">
            <ToeicIcon name="headphones" />
            <span>Practice</span>
          </a>
        </nav>

        <details ref={pickerRef} className="pick">
          <summary>
            <span>{ja ? 'セットを選ぶ' : 'Choose a set'}</span>
            <ToeicIcon name="chevron-down" />
          </summary>
          <div className="popup">
            {partTasks.length > 0 && (
              <>
                <small>{ja ? `Part ${task.part} の演習セット` : `Part ${task.part} sets`}</small>
                {partTasks.map((t, idx) => (
                  <a
                    key={t.id}
                    href={toeicHash(t.section, { mode: 'practice', task: t.id })}
                    className={t.id === task.id ? 'selected' : ''}
                    onClick={closePicker}
                  >
                    <span className="number">{String(idx + 1).padStart(2, '0')}</span>
                    <span>{ja ? t.jaTitle || t.title : t.title}</span>
                  </a>
                ))}
                <div className="rule" />
              </>
            )}
            <a href={toeicHash('home')} onClick={closePicker}>
              <ToeicIcon name="book-open" />
              <span>{ja ? 'コース一覧' : 'Course overview'}</span>
            </a>
            {TOEIC_PARTS.map((p) => (
              <a
                key={p.number}
                href={toeicHash(p.section, { mode: 'practice', part: p.number })}
                className={p.number === task.part ? 'selected' : ''}
                onClick={closePicker}
              >
                <span className="number">{String(p.number).padStart(2, '0')}</span>
                <span>{ja ? p.jaName : p.name}</span>
              </a>
            ))}
          </div>
        </details>
      </div>

      {!submitted ? (
        /* Exact Prototype .bookDesk: Left pure-white .booklet + Right sticky .sheet */
        <div className="bookDesk">
          <section className={`booklet p${task.part}${task.section === 'reading' ? ' zeroMark' : ''}`} aria-label="Test booklet">
            <div className="directions" lang="en">
              <b>PART {task.part}</b>
              <p>
                <b>Directions</b> &nbsp;{task.directions || ORIGINAL_PART_DIRECTIONS[task.part]}
              </p>
            </div>

            {task.kind === 'part1' && (
              <div className="bookColumns">
                {task.items.map((it) => (
                  <div key={it.id} className="item">
                    <b>{it.number}.</b>
                    <div>
                      <img className="bookPhoto" src={it.photo.src} alt={it.photo.alt} />
                      {it.photo.credit && <p className="sm mute" style={{ marginTop: 6 }}>{it.photo.credit}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {task.kind === 'part2' && (
              <div>
                {task.items.map((it) => (
                  <div key={it.id} className="spoken" lang="en">
                    <b>{it.number}.</b>
                    <span>Mark your choice on the answer sheet.</span>
                  </div>
                ))}
              </div>
            )}

            {task.kind === 'part34' && (
              <div>
                {task.graphic && (
                  <div style={{ marginBottom: 18 }}>
                    <ToeicGraphicCard graphic={task.graphic} showBridge={false} language={language} />
                  </div>
                )}
                <div className={`bookColumns p${task.part}`}>
                  {task.questions.map((q) => (
                    <div key={q.number} className="item" lang="en">
                      <b>{q.number}.</b>
                      <div>
                        <div>{q.prompt}</div>
                        {q.options.map((o) => (
                          <div key={o.key} className="printOption">
                            <span>({o.key})</span>
                            <span>{o.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {task.kind === 'part5' && (
              <div className="bookColumns p5">
                {task.items.map((it) => (
                  <div key={it.id} className="item" lang="en">
                    <b>{it.number}.</b>
                    <div>
                      <div>{it.sentence}</div>
                      {it.options.map((o) => (
                        <div key={o.key} className="printOption">
                          <span>({o.key})</span>
                          <span>{o.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {task.kind === 'part6' && (
              <div>
                <p className="ref" lang="en">
                  <b>Questions {task.blanks[0]?.number}-{task.blanks[task.blanks.length - 1]?.number}</b> refer to the following document.
                </p>
                <Part6PaperDoc doc={task.doc} blanks={task.blanks} showMarks={false} />
                <div className="bookColumns p6">
                  {task.blanks.map((b) => (
                    <div key={b.number} className="item" lang="en">
                      <b>{b.number}.</b>
                      <div>
                        {b.options.map((o) => (
                          <div key={o.key} className="printOption">
                            <span>({o.key})</span>
                            <span>{o.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {task.kind === 'part7' && (
              <div className="spread">
                <div>
                  <p className="ref" lang="en">
                    <b>Questions {task.questions[0]?.number}-{task.questions[task.questions.length - 1]?.number}</b> refer to the following {task.docs.length > 1 ? 'documents' : 'document'}.
                  </p>
                  {task.docs.map((doc) => (
                    <PaperDocument key={doc.id} doc={doc} />
                  ))}
                </div>
                <div className="bookColumns p7">
                  {task.questions.map((q) => (
                    <div key={q.number} className="item" lang="en">
                      <b>{q.number}.</b>
                      <div>
                        <div>{q.prompt}</div>
                        {q.options.map((o) => (
                          <div key={o.key} className="printOption">
                            <span>({o.key})</span>
                            <span>{o.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Right Sticky Circular-Oval Answer Sheet (.sheet) */}
          <section className="sheet" aria-label="Answer sheet">
            {audioHeld && <ToeicReviewAudioNotice language={language} />}
            {!audioHeld && audioClips.length > 0 && (
              <div className="lockPlay">
                <audio
                  ref={audioQueueRef}
                  src={audioClips[playingTrackIdx]}
                  preload="auto"
                  onEnded={handleClipEnded}
                />
                <button
                  type="button"
                  className="action"
                  disabled={audioStatus !== 'idle'}
                  onClick={startSinglePlay}
                >
                  <ToeicIcon name={audioStatus === 'playing' ? 'audio-lines' : audioStatus === 'done' ? 'check' : 'play'} />
                  <span>
                    {audioStatus === 'playing'
                      ? (ja ? `再生中 (${playingTrackIdx + 1}/${audioClips.length})` : `Playing (${playingTrackIdx + 1}/${audioClips.length})`)
                      : audioStatus === 'done'
                        ? (ja ? '再生済み' : 'Recording finished')
                        : (ja ? '音声を再生' : 'Play recording')}
                  </span>
                </button>
                <small>
                  {audioStatus === 'idle'
                    ? `${Math.floor(totalAudioSec / 60)}:${String(totalAudioSec % 60).padStart(2, '0')} · ${ja ? '1回のみ' : 'One play'}`
                    : ''}
                </small>
              </div>
            )}

            <div className="sheetTitle">
              <h3>{ja ? '解答用紙' : 'Answer sheet'}</h3>
              <span className="sm mute">
                {answeredCount} / {items.length}
              </span>
            </div>

            <div className="bubblesheet">
              {items.map((it, idx) => {
                const key = it.id ?? it.number ?? idx + 1
                const num = it.number ?? idx + 1
                const letters = task.part === 2 ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D']
                return (
                  <div key={key} className="sheetRow" role="group" aria-label={`Question ${num}`}>
                    <b>{num}</b>
                    {letters.map((l) => (
                      <button
                        key={l}
                        type="button"
                        className="oval"
                        aria-pressed={answers[key] === l}
                        aria-label={`${num} ${l}`}
                        onClick={() => handleMark(key, l)}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              className="action gradeBtn"
              disabled={answeredCount === 0}
              onClick={finalize}
            >
              <span>{ja ? '答え合わせ' : 'Check answers'}</span>
              <ToeicIcon name="arrow-right" />
            </button>
          </section>
        </div>
      ) : (
        /* Exact Prototype Flat Hairline Practice Review (.ansReview) */
        <div>
          <div className="split late">
            <h2>
              {ja ? '解説' : 'Review'} &nbsp; <span className="graded">{correctCount} / {items.length}</span>
            </h2>
            <button type="button" className="bare" onClick={handleReset}>
              <ToeicIcon name="rotate-ccw" />
              <span>{ja ? 'もう一度' : 'Try again'}</span>
            </button>
          </div>

          {task.kind === 'part34' && task.audioSrc && (
            <ToeicWaveformPlayer src={task.audioSrc} language={language} />
          )}

          {task.kind === 'part6' && (
            <details className="fold">
              <summary>
                <span>{ja ? '本文を確認する' : 'Review the text'}</span>
                <ToeicIcon name="chevron-down" />
              </summary>
              <div>
                <Part6PaperDoc doc={task.doc} blanks={task.blanks} showMarks={true} />
              </div>
            </details>
          )}

          {task.kind === 'part7' && (
            <details className="fold">
              <summary>
                <span>{ja ? '本文を確認する' : 'Review the text'}</span>
                <ToeicIcon name="chevron-down" />
              </summary>
              <div>
                {task.docs.map((doc) => (
                  <PaperDocument key={doc.id} doc={doc} highlights={allHighlights} showMarks={true} />
                ))}
              </div>
            </details>
          )}

          {items.map((it, idx) => {
            const key = it.id ?? it.number ?? idx + 1
            const num = it.number ?? idx + 1
            const user = answers[key]
            const correctOpt = it.options.find((o) => o.key === it.correctKey)
            return (
              <div key={key} className="ansReview">
                <div className="split">
                  <div className="line">
                    <b>{num}.</b>
                    <Verdict chosen={user} correctKey={it.correctKey} ja={ja} />
                  </div>
                </div>
                {task.kind === 'part1' && it.photo && (
                  <img className="tablePhoto" src={it.photo.src} alt={it.photo.alt} />
                )}
                {(task.kind === 'part1' || task.kind === 'part2') && it.audioSrc && (
                  <ToeicWaveformPlayer src={it.audioSrc} language={language} />
                )}
                {(it.promptText || it.prompt || it.sentence) && (
                  <p lang="en">{it.promptText || it.prompt || it.sentence}</p>
                )}
                <div className="solution">
                  <b>{it.correctKey}</b> &nbsp; <span lang="en">{correctOpt?.text}</span>
                </div>
                <p>{ja ? correctOpt?.jaExplain || correctOpt?.explain : correctOpt?.explain}</p>
                <details className="fold">
                  <summary>
                    <span>{ja ? 'すべての選択肢を比較する' : 'Compare all choices'}</span>
                    <ToeicIcon name="chevron-down" />
                  </summary>
                  <div>
                    {it.options.map((o) => (
                      <div key={o.key} className={`choice-line${o.key === it.correctKey ? ' good' : ''}`}>
                        <span className="tag">{o.key}</span>
                        <div>
                          <strong lang="en">{o.text}</strong>
                          <p>{ja ? o.jaExplain || o.explain : o.explain}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            )
          })}

          {task.kind === 'part34' && task.turns?.length > 0 && (
            <details className="fold">
              <summary>
                <span>{ja ? 'スクリプトを見る' : 'Read the transcript'}</span>
                <ToeicIcon name="chevron-down" />
              </summary>
              <div>
                {task.turns.map((turn, i) => (
                  <div key={i} className="audioLine">
                    <strong>{turn.speaker}</strong>
                    <span lang="en">{turn.text}</span>
                  </div>
                ))}
              </div>
            </details>
          )}

          <div className="split studyFoot">
            <a href={toeicHash('home')} className="back">
              <ToeicIcon name="chevron-left" />
              <span>TOEIC</span>
            </a>
            {nextTask ? (
              <a href={toeicHash(nextTask.section, { mode: 'practice', task: nextTask.id })} className="action">
                <span>{ja ? '次のセットへ' : 'Next set'}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            ) : (
              <a href={toeicHash('mocks')} className="action">
                <span>{ja ? '模擬試験へ' : 'Mock tests'}</span>
                <ToeicIcon name="arrow-right" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
