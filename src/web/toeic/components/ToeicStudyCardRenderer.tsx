// Clean, calm card renderer for TOEIC Study cards (Scroll View & Focus Mode).
// Strictly avoids stacked super-headings / kickers: one clear heading + focused visual/example + quiet warm note.

import React, { useState } from 'react'
import type {
  AccentStudioCard,
  BilingualText,
  FormatFigureCard,
  PracticeHandoffCard,
  QuickCheckCard,
  ToeicStudyCard,
  ToeicStudyNote,
  TrapCompareCard,
  WorkedAudioCard,
  WorkedReadingCard,
} from '../types/toeic'
import { toeicHash } from '../toeicNavigation'
import ToeicIcon from './ToeicIcons'
import { ToeicVisualFigure } from './ToeicVisualFigures'
import {
  ToeicAnnotatedText,
  ToeicAudioStrip,
  toeicAssetUrl,
} from './ToeicAnnotatedText'

export interface ToeicGuideAudioController {
  playingId: string | null
  currentTime: number
  duration: number
  progress: number
  errorId: string | null
  toggle: (id: string, relSrc: string) => void
  playSegment: (id: string, relSrc: string, startSec: number, endSec?: number | null) => void
  isLineActive: (id: string, start: number, end: number) => boolean
  stop: () => void
}

interface CardProps {
  card: ToeicStudyCard
  ja: boolean
  showMarks: boolean
  audio: ToeicGuideAudioController
  section: 'listening' | 'reading'
  inFocus?: boolean
  onSelectPart?: (part: number) => void
  onOpenPractice?: (part?: number) => void
  onExitFocus?: () => void
}

function pick(text: BilingualText, _ja: boolean): string {
  return text.en
}

function BilingualCopy({
  text,
  ja,
  marksEn,
  marksJa,
  showMarks = false,
  className,
}: {
  text: BilingualText
  ja: boolean
  marksEn?: any
  marksJa?: any
  showMarks?: boolean
  className?: string
}) {
  return (
    <span className={className ? `tcc-bilingual-block ${className}` : 'tcc-bilingual-block'}>
      <span lang="en">
        {marksEn ? <ToeicAnnotatedText text={text.en} marks={marksEn} active={showMarks} /> : text.en}
      </span>
      {ja && text.ja && text.ja !== text.en && (
        <span className="tc-support-sub" lang="ja">
          {marksJa ? <ToeicAnnotatedText text={text.ja} marks={marksJa} active={showMarks} /> : text.ja}
        </span>
      )}
    </span>
  )
}

function MarginNote({
  note,
  ja,
  showMarks,
}: {
  note?: ToeicStudyNote
  ja: boolean
  showMarks: boolean
}) {
  if (!note) return null
  const label = note.label ? note.label.en : 'Note'
  return (
    <aside className="tcc-margin-note" aria-label={label}>
      <p className="tcc-margin-note-en" lang="en">
        <strong className="tcc-margin-note-label">{label}:</strong>{' '}
        <ToeicAnnotatedText text={note.text.en} marks={note.marksEn} active={showMarks} />
      </p>
      {ja && note.text.ja && (
        <p className="tcc-margin-note-ja" lang="ja">
          <ToeicAnnotatedText text={note.text.ja} marks={note.marksJa} active={showMarks} />
        </p>
      )}
    </aside>
  )
}

function FormatFigureCardView({
  card,
  ja,
  showMarks,
}: {
  card: FormatFigureCard
  ja: boolean
  showMarks: boolean
}) {
  return (
    <article className="tcc-card tcc-card-format">
      <header className="tcc-head">
        <h2 className="tcc-title">
          <BilingualCopy text={card.title} ja={ja} />
        </h2>
        <p className="tcc-lead">
          <BilingualCopy text={card.lead} ja={ja} />
        </p>
      </header>

      <ToeicVisualFigure id={card.figure} ja={ja} />

      <ol className="tcc-points">
        {card.points.map((pt) => (
          <li key={pt.index} className="tcc-point">
            <span className="tcc-point-num" aria-hidden="true">{pt.index}</span>
            <div className="tcc-point-body">
              <strong>
                <BilingualCopy text={pt.title} ja={ja} />
              </strong>
              <p>
                <BilingualCopy
                  text={pt.body}
                  ja={ja}
                  marksEn={pt.marksEn}
                  marksJa={pt.marksJa}
                  showMarks={showMarks}
                />
              </p>
            </div>
          </li>
        ))}
      </ol>

      <MarginNote note={card.note} ja={ja} showMarks={showMarks} />
    </article>
  )
}

function AccentStudioCardView({
  card,
  ja,
  showMarks,
  audio,
}: {
  card: AccentStudioCard
  ja: boolean
  showMarks: boolean
  audio: ToeicGuideAudioController
}) {
  const [idx, setIdx] = useState(0)
  const active = card.profiles[idx] || card.profiles[0]

  const switchAccent = (nextIdx: number) => {
    if (audio.playingId?.startsWith('accent-')) audio.stop()
    setIdx(nextIdx)
  }

  return (
    <article className="tcc-card tcc-card-accent">
      <header className="tcc-head">
        <h2 className="tcc-title"><BilingualCopy text={card.title} ja={ja} /></h2>
      </header>

      <div className="tcc-pill-tabs" role="tablist" aria-label={ja ? '英語アクセント切替' : 'Exam accents'}>
        {card.profiles.map((p, i) => (
          <button
            key={p.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            className={`tcc-pill-tab${i === idx ? ' is-selected' : ''}`}
            onClick={() => switchAccent(i)}
          >
            <span className="tcc-code-badge">{p.code}</span>
            <span>{pick(p.name, ja)}</span>
          </button>
        ))}
      </div>

      <ToeicAudioStrip
        id={active.id}
        src={active.src}
        audio={audio}
        fallbackDuration={active.duration}
        label={ja ? `${active.name.ja}を聴く` : `Play ${active.name.en}`}
        pauseLabel={ja ? '一時停止' : 'Pause'}
      />

      <div className="tcc-transcript" lang="en">
        {card.sentences.map((s, i) => {
          const [start, end] = active.timings[i] || [0, 0]
          const speaking = audio.isLineActive(active.id, start, end)
          return (
            <button
              key={i}
              type="button"
              className={`tcc-transcript-line${speaking ? ' is-speaking' : ''}`}
              onClick={() => audio.playSegment(active.id, active.src, start, end)}
            >
              <span className="tcc-line-text">
                <ToeicAnnotatedText text={s.text} marks={s.marks} active={showMarks} />
              </span>
            </button>
          )
        })}
      </div>

      <div className="tcc-accent-callout">
        <strong lang="en">{active.code} · {active.name.en}:</strong>{' '}
        <BilingualCopy
          text={active.note}
          ja={ja}
          marksEn={active.noteMarksEn}
          marksJa={active.noteMarksJa}
          showMarks={showMarks}
        />
      </div>

      <MarginNote note={card.note} ja={ja} showMarks={showMarks} />
    </article>
  )
}

function TrapCompareCardView({
  card,
  ja,
  showMarks,
}: {
  card: TrapCompareCard
  ja: boolean
  showMarks: boolean
}) {
  return (
    <article className="tcc-card tcc-card-compare">
      <header className="tcc-head">
        <h2 className="tcc-title"><BilingualCopy text={card.title} ja={ja} /></h2>
        <p className="tcc-lead"><BilingualCopy text={card.lead} ja={ja} /></p>
      </header>

      <div className="tcc-compare-list">
        {card.rows.map((row, i) => (
          <div key={i} className="tcc-compare-pair">
            <div className="tcc-compare-side is-trap">
              <span className="tcc-side-badge is-trap" lang="en">{row.trapLabel.en}</span>
              <p className="tcc-side-quote" lang="en">
                <ToeicAnnotatedText text={row.trapExample} marks={row.trapMarks} active={showMarks} />
              </p>
              <p className="tcc-side-why"><BilingualCopy text={row.trapWhy} ja={ja} /></p>
            </div>
            <div className="tcc-compare-side is-fix">
              <span className="tcc-side-badge is-fix" lang="en">{row.fixLabel.en}</span>
              <p className="tcc-side-quote" lang="en">
                <ToeicAnnotatedText text={row.fixExample} marks={row.fixMarks} active={showMarks} />
              </p>
              <p className="tcc-side-why"><BilingualCopy text={row.fixWhy} ja={ja} /></p>
            </div>
          </div>
        ))}
      </div>

      <MarginNote note={card.note} ja={ja} showMarks={showMarks} />
    </article>
  )
}

function WorkedAudioCardView({
  card,
  ja,
  showMarks,
  audio,
}: {
  card: WorkedAudioCard
  ja: boolean
  showMarks: boolean
  audio: ToeicGuideAudioController
}) {
  const [revealed, setRevealed] = useState(false)
  const [picked, setPicked] = useState<string | null>(null)
  const [examBw, setExamBw] = useState(false)
  const selectableOptions = !card.questions && card.lines.filter((l) => !l.isQuestion)

  const audioControls = (
    <div className="tcc-photo-controls">
      <ToeicAudioStrip
        id={card.id}
        src={card.audioSrc}
        audio={audio}
        fallbackDuration={card.duration}
        label={ja ? '音声を再生' : 'Play recording'}
        pauseLabel={ja ? '一時停止' : 'Pause'}
      />

      {selectableOptions && selectableOptions.length > 0 && !revealed && (
        <div className="tcc-try-bar" role="group" aria-label={ja ? '聴いて選ぶ' : 'Pick your answer'}>
          <span className="tcc-try-label">{ja ? '聴いて選ぶ：' : 'Pick one:'}</span>
          {selectableOptions.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`tcc-bubble-btn${picked === opt.key ? ' is-picked' : ''}`}
              onClick={() => {
                setPicked(opt.key)
                setRevealed(true)
              }}
            >
              {opt.key}
            </button>
          ))}
          <button
            type="button"
            className="tcc-reveal-link"
            onClick={() => setRevealed(true)}
          >
            {ja ? 'スクリプトを見る' : 'Show script'}
          </button>
        </div>
      )}
    </div>
  )

  return (
    <article className="tcc-card tcc-card-worked">
      <header className="tcc-head">
        <div className="tcc-head-row">
          <h2 className="tcc-title">{pick(card.title, ja)}</h2>
          <span className="tcc-meta-chip">{card.accentBadge}</span>
        </div>
      </header>

      {card.image ? (
        <div className="tcc-photo-split">
          <figure className={`tcc-photo-frame${examBw ? ' is-bw' : ''}`}>
            <img src={toeicAssetUrl(card.image.src)} alt={card.image.alt} loading="lazy" />
            <button
              type="button"
              className={`tcc-photo-bw-chip${examBw ? ' is-on' : ''}`}
              aria-pressed={examBw}
              onClick={() => setExamBw((v) => !v)}
            >
              {ja ? '本番モノクロ' : 'Exam B&W'}
            </button>
          </figure>
          <div className="tcc-photo-side">
            {audioControls}
            {!revealed && (
              <p className="tcc-photo-guide-hint">
                {ja
                  ? '写真の手元・背景・人物の有無を見てから音声を1回聴き、A〜Dを選んでください。'
                  : 'Scan hands, background, and whether anyone is present, then play once and pick A-D.'}
              </p>
            )}
          </div>
        </div>
      ) : (
        <>
          {card.graphic && (
            <div className="tcc-graphic-box" lang="en">
              <p className="tcc-graphic-title">{card.graphic.title}</p>
              <table className="tcc-graphic-table">
                <thead>
                  <tr>
                    {card.graphic.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {card.graphic.rows.map((r, ri) => (
                    <tr key={ri}>
                      {r.map((cell, ci) => (
                        <td key={ci}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {audioControls}
        </>
      )}

      {(revealed || card.questions) && (
        <>
          <div className="tcc-transcript" lang="en">
            {card.lines.map((line) => {
              const speaking = audio.isLineActive(card.id, line.start, line.end)
              const lineClasses = [
                'tcc-transcript-line',
                speaking ? 'is-speaking' : '',
                line.isQuestion ? 'is-question' : '',
                line.correct ? 'is-correct' : '',
              ]
                .filter(Boolean)
                .join(' ')
              return (
                <button
                  key={line.key}
                  type="button"
                  className={lineClasses}
                  onClick={() => audio.playSegment(card.id, card.audioSrc, line.start, line.end)}
                >
                  <span className="tcc-line-badge">
                    {line.speaker || line.beat || line.key}
                  </span>
                  <span className="tcc-line-text">
                    <ToeicAnnotatedText text={line.text} marks={line.marks} active={showMarks} />
                  </span>
                </button>
              )
            })}
          </div>

          {card.reason && (
            <div className="tcc-explain-box">
              <div className="tcc-explain-head">
                <span className="tcc-answer-pill">
                  {ja ? '正解' : 'Answer'} ({card.answerKey})
                </span>
                {picked && (
                  <span className={`tcc-verdict-chip ${picked === card.answerKey ? 'is-ok' : 'is-miss'}`}>
                    {picked === card.answerKey
                      ? ja ? '正解' : 'Correct'
                      : ja ? `選択: ${picked}` : `You picked ${picked}`}
                  </span>
                )}
                {card.answerText && <strong lang="en">{card.answerText}</strong>}
              </div>
              <p>
                <BilingualCopy
                  text={card.reason}
                  ja={ja}
                  marksEn={card.reasonMarksEn}
                  marksJa={card.reasonMarksJa}
                  showMarks={showMarks}
                />
              </p>
            </div>
          )}

          {card.questions && (
            <div className="tcc-q-stack">
              {card.questions.map((q) => (
                <div key={q.num} className="tcc-q-item">
                  <div className="tcc-q-head">
                    <span className="tcc-q-num">Q{q.num}</span>
                    <strong lang="en">{q.prompt}</strong>
                  </div>
                  <p className="tcc-q-answer" lang="en">
                    <span className="tcc-answer-pill">{ja ? '正解' : 'Key'}</span> {q.answer}
                  </p>
                  <p className="tcc-q-reason">
                    <BilingualCopy
                      text={q.reason}
                      ja={ja}
                      marksEn={q.marksEn}
                      marksJa={q.marksJa}
                      showMarks={showMarks}
                    />
                  </p>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      <MarginNote note={card.note} ja={ja} showMarks={showMarks} />
    </article>
  )
}

function WorkedReadingCardView({
  card,
  ja,
  showMarks,
}: {
  card: WorkedReadingCard
  ja: boolean
  showMarks: boolean
}) {
  const [picked, setPicked] = useState<string | null>(null)
  const [revealed, setRevealed] = useState(false)

  const handleChoose = (key: string) => {
    setPicked(key)
    setRevealed(true)
  }

  return (
    <article className="tcc-card tcc-card-worked">
      <header className="tcc-head">
        <div className="tcc-head-row">
          <h2 className="tcc-title">{pick(card.title, ja)}</h2>
          {card.speedBadge && <span className="tcc-meta-chip">{pick(card.speedBadge, ja)}</span>}
        </div>
      </header>

      {card.sentence && (
        <div className="tcc-paper-excerpt" lang="en">
          <p className="tcc-p5-line">
            <ToeicAnnotatedText text={card.sentence} marks={card.sentenceMarks} active={showMarks && revealed} />
          </p>
          {card.chunks && revealed && (
            <div className="tcc-chunks" aria-label={ja ? '文の骨格' : 'Clause skeleton'}>
              {card.chunks.map((c, i) => (
                <div key={i} className={`tcc-chunk is-${c.role}`}>
                  <small>{pick(c.label, ja)}</small>
                  <span>{c.text}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {card.doc && (
        <div className="tcc-paper-excerpt" lang="en">
          <div className="tcc-doc-head">
            <span>{card.doc.tag}</span>
            <strong>{card.doc.title}</strong>
          </div>
          {card.doc.placementSentence && (
            <div className="tcc-insert-quote">
              <small>{ja ? '挿入する1文' : 'Sentence to insert'}:</small>
              <p>“{card.doc.placementSentence}”</p>
            </div>
          )}
          {card.doc.beforeBlank && (
            <p className="tcc-doc-body">
              <ToeicAnnotatedText text={card.doc.beforeBlank} marks={card.doc.beforeMarks} active={showMarks && revealed} />{' '}
              <span className="tcc-doc-blank">[{card.doc.blankNum}]</span>{' '}
              <ToeicAnnotatedText text={card.doc.afterBlank || ''} marks={card.doc.afterMarks} active={showMarks && revealed} />
            </p>
          )}
          {card.doc.placementParagraph && (
            <p className="tcc-doc-body">
              {card.doc.placementParagraph.map((seg, i) =>
                seg.slot ? (
                  <button
                    key={i}
                    type="button"
                    className={`tcc-slot-pill${revealed && seg.correctSlot ? ' is-correct' : ''}${picked === String(seg.slot) ? ' is-picked' : ''}`}
                    onClick={() => handleChoose(String(seg.slot))}
                  >
                    [{seg.slot}]
                  </button>
                ) : (
                  <React.Fragment key={i}>
                    <ToeicAnnotatedText text={seg.text || ''} marks={seg.marks} active={showMarks && revealed} />
                  </React.Fragment>
                ),
              )}
            </p>
          )}
        </div>
      )}

      {card.chat && (
        <div className="tcc-chat-box" lang="en">
          {card.chat.map((m) => (
            <div key={m.time} className={`tcc-chat-row${m.highlight ? ' is-quoted' : ''}`}>
              <div className="tcc-chat-meta">
                <b>{m.who}</b>
                <span>{m.time}</span>
              </div>
              <p>
                <ToeicAnnotatedText text={m.text} marks={m.marks} active={showMarks} />
              </p>
            </div>
          ))}
        </div>
      )}

      {card.doubleDocs && (
        <div className="tcc-double-grid" lang="en">
          <div className="tcc-graphic-box">
            <p className="tcc-graphic-title">{card.doubleDocs.tableTitle}</p>
            <table className="tcc-graphic-table">
              <thead>
                <tr>
                  {card.doubleDocs.tableHeaders.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {card.doubleDocs.tableRows.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((cell, ci) => (
                      <td key={ci}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="tcc-paper-excerpt">
            <div className="tcc-doc-head">
              <span>{card.doubleDocs.emailTag}</span>
              <strong>{card.doubleDocs.emailTitle}</strong>
            </div>
            <p className="tcc-doc-body">
              <ToeicAnnotatedText
                text={card.doubleDocs.emailBody}
                marks={card.doubleDocs.emailMarks}
                active={showMarks && revealed}
              />
            </p>
          </div>
        </div>
      )}

      {card.questionStem && (
        <p className="tcc-q-stem" lang="en">{card.questionStem}</p>
      )}

      {card.options && (
        <div className="tcc-choice-grid" lang="en">
          {card.options.map((opt) => {
            const isCorrect = revealed && opt.correct
            const isWrongPick = revealed && picked === opt.key && !opt.correct
            return (
              <button
                key={opt.key}
                type="button"
                className={`tcc-choice-btn${isCorrect ? ' is-correct' : ''}${isWrongPick ? ' is-wrong' : ''}`}
                onClick={() => handleChoose(opt.key)}
              >
                <span className="tcc-choice-key">{opt.key}</span>
                <span className="tcc-choice-copy">
                  <span>{opt.text}</span>
                  {revealed && opt.trapTag && (
                    <small className="tcc-trap-tag">{pick(opt.trapTag, ja)}</small>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {!revealed && (
        <div className="tcc-try-bar">
          <button type="button" className="tcc-reveal-link" onClick={() => setRevealed(true)}>
            {ja ? '正解と解説を見る' : 'Show answer'}
          </button>
        </div>
      )}

      {revealed && (
        <div className="tcc-explain-box">
          <div className="tcc-explain-head">
            <span className="tcc-answer-pill" lang="en">
              Answer ({card.answerKey})
            </span>
            <strong lang="en">{card.answerText}</strong>
          </div>
          <p>
            <BilingualCopy
              text={card.reason}
              ja={ja}
              marksEn={card.reasonMarksEn}
              marksJa={card.reasonMarksJa}
              showMarks={showMarks}
            />
          </p>
        </div>
      )}

      <MarginNote note={card.note} ja={ja} showMarks={showMarks} />
    </article>
  )
}

function QuickCheckCardView({
  card,
  ja,
  showMarks,
}: {
  card: QuickCheckCard
  ja: boolean
  showMarks: boolean
}) {
  const [picked, setPicked] = useState<string | null>(null)
  const chosen = card.options.find((o) => o.key === picked)

  return (
    <article className="tcc-card tcc-card-check">
      <header className="tcc-head">
        <h2 className="tcc-title">{pick(card.title, ja)}</h2>
        {card.context && <p className="tcc-lead">{pick(card.context, ja)}</p>}
      </header>

      <p className="tcc-check-prompt" lang="en">
        <ToeicAnnotatedText text={card.prompt} marks={card.promptMarks} active={showMarks && Boolean(picked)} />
      </p>

      <div className="tcc-choice-grid" lang="en">
        {card.options.map((opt) => {
          const isCorrect = Boolean(picked) && opt.correct
          const isWrong = picked === opt.key && !opt.correct
          return (
            <button
              key={opt.key}
              type="button"
              className={`tcc-choice-btn${isCorrect ? ' is-correct' : ''}${isWrong ? ' is-wrong' : ''}`}
              onClick={() => setPicked(opt.key)}
            >
              <span className="tcc-choice-key">{opt.key}</span>
              <span className="tcc-choice-copy">{opt.text}</span>
            </button>
          )
        })}
      </div>

      {chosen && (
        <div className={`tcc-explain-box${chosen.correct ? ' is-ok' : ' is-warn'}`}>
          <div className="tcc-explain-head">
            <span className="tcc-answer-pill" lang="en">
              {chosen.correct ? 'Correct' : 'Watch out'}
            </span>
          </div>
          <p><BilingualCopy text={chosen.feedback} ja={ja} /></p>
          <p className="tcc-takeaway"><BilingualCopy text={card.takeaway} ja={ja} /></p>
        </div>
      )}

      <MarginNote note={card.note} ja={ja} showMarks={showMarks} />
    </article>
  )
}

function PracticeHandoffCardView({
  card,
  ja,
  section,
  inFocus,
  onSelectPart,
  onOpenPractice,
  onExitFocus,
}: {
  card: PracticeHandoffCard
  ja: boolean
  section: 'listening' | 'reading'
  inFocus?: boolean
  onSelectPart?: (part: number) => void
  onOpenPractice?: (part?: number) => void
  onExitFocus?: () => void
}) {
  return (
    <article className="tcc-card tcc-card-handoff">
      <h2 className="tcc-title"><BilingualCopy text={card.title} ja={ja} /></h2>
      <p className="tcc-lead"><BilingualCopy text={card.body} ja={ja} /></p>

      <div className="tcc-handoff-actions">
        {card.practicePart && onOpenPractice && (
          <button
            type="button"
            className="tcc-btn-primary"
            onClick={() => {
              onExitFocus?.()
              onOpenPractice(card.practicePart)
            }}
          >
            <ToeicIcon name="headphones" />
            <span>
              {ja ? `Part ${card.practicePart} 実践へ` : `Practice Part ${card.practicePart}`}
            </span>
          </button>
        )}

        {card.nextPart !== undefined && card.nextPartTitle && onSelectPart && (
          <button
            type="button"
            className={card.practicePart ? 'tcc-btn-secondary' : 'tcc-btn-primary'}
            onClick={() => onSelectPart(card.nextPart!)}
          >
            <span>{ja ? `次へ：${card.nextPartTitle.ja}` : `Next: ${card.nextPartTitle.en}`}</span>
            <ToeicIcon name="arrow-right" />
          </button>
        )}

        {card.nextPart === undefined && (
          <a
            href={toeicHash(section === 'listening' ? 'reading' : 'mocks')}
            className={card.practicePart ? 'tcc-btn-secondary' : 'tcc-btn-primary'}
            onClick={() => onExitFocus?.()}
          >
            <span>
              {section === 'listening'
                ? ja ? 'リーディングへ進む' : 'Continue to Reading'
                : ja ? '模擬試験へ進む' : 'Go to Mock tests'}
            </span>
            <ToeicIcon name="arrow-right" />
          </a>
        )}

        {inFocus && onExitFocus && (
          <button type="button" className="tcc-btn-ghost" onClick={onExitFocus}>
            <span>{ja ? 'スクロール表示に戻る' : 'Back to scroll'}</span>
          </button>
        )}
      </div>
    </article>
  )
}

export function ToeicStudyCardRenderer(props: CardProps) {
  const { card } = props
  switch (card.kind) {
    case 'format-figure':
      return <FormatFigureCardView card={card} ja={props.ja} showMarks={props.showMarks} />
    case 'accent-studio':
      return <AccentStudioCardView card={card} ja={props.ja} showMarks={props.showMarks} audio={props.audio} />
    case 'trap-compare':
      return <TrapCompareCardView card={card} ja={props.ja} showMarks={props.showMarks} />
    case 'worked-audio':
      return <WorkedAudioCardView card={card} ja={props.ja} showMarks={props.showMarks} audio={props.audio} />
    case 'worked-reading':
      return <WorkedReadingCardView card={card} ja={props.ja} showMarks={props.showMarks} />
    case 'quick-check':
      return <QuickCheckCardView card={card} ja={props.ja} showMarks={props.showMarks} />
    case 'handoff':
      return (
        <PracticeHandoffCardView
          card={card}
          ja={props.ja}
          section={props.section}
          inFocus={props.inFocus}
          onSelectPart={props.onSelectPart}
          onOpenPractice={props.onOpenPractice}
          onExitFocus={props.onExitFocus}
        />
      )
  }
}
