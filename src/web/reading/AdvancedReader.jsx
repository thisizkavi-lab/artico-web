import { useEffect, useMemo, useState } from 'react'
import { InteractiveText, WordPopover } from './InteractiveText'
import { narratePassage, stopReadingAudio } from './readingAudio'

export default function AdvancedReader({
  work,
  nextWork,
  lang,
  store,
  onSavePosition,
  onMarkComplete,
  onToggleSaveWord,
  onUpdatePrefs,
}) {
  const [selection, setSelection] = useState(null)
  const [showNotes, setShowNotes] = useState(true)
  const [answers, setAnswers] = useState({})
  const [isPlaying, setIsPlaying] = useState(false)

  const highlightGlossed = store.prefs?.highlightGlossed ?? true
  const speed = store.prefs?.speed ?? 0.96
  const isSlow = speed < 0.85
  const ja = lang === 'ja'

  useEffect(() => {
    setSelection(null)
    setAnswers({})
    stopReadingAudio()
    setIsPlaying(false)
    onSavePosition?.(work, 0, 1)
    return () => stopReadingAudio()
  }, [work.id])

  const renderText = (txt) => (
    <InteractiveText
      text={txt}
      glossary={work.glossary}
      selectedWordKey={selection?.key}
      highlightGlossed={highlightGlossed}
      onSelectWord={setSelection}
    />
  )

  const spokenPassage = useMemo(
    () =>
      work.sections
        .flatMap((s) => {
          const prefix = s.heading ? `${s.heading}. ` : s.imrad ? `${s.imrad}. ` : ''
          const lines = s.blocks
            .filter((b) => b.type === 'p' || b.type === 'verse')
            .map((b) => b.text)
          return lines.length ? [prefix + lines.join(' ')] : []
        })
        .join(' '),
    [work],
  )

  const playWorkAudio = (rateToUse) => {
    narratePassage(spokenPassage, {
      rate: rateToUse,
      onStart: () => setIsPlaying(true),
      onEnd: () => setIsPlaying(false),
    })
  }

  const toggleListen = () => {
    if (isPlaying) {
      stopReadingAudio()
      setIsPlaying(false)
      return
    }
    playWorkAudio(speed)
  }

  const toggleSpeed = () => {
    const nextSpeed = isSlow ? 0.96 : 0.78
    onUpdatePrefs?.({ speed: nextSpeed })
    if (isPlaying) {
      playWorkAudio(nextSpeed)
    }
  }

  const handleAnswer = (qi, oi) => {
    const next = { ...answers, [qi]: oi }
    setAnswers(next)
    if (Object.keys(next).length >= (work.inquiry?.length || 0)) {
      onMarkComplete?.(work.id)
    }
  }

  const hasMarginNotes = work.sections.some((s) => s.blocks.some((b) => b.type === 'note'))

  return (
    <div className="rd2-shell is-literary" onClick={() => selection && setSelection(null)}>
      <div className="rd2-reader-bar">
        <a className="rd2-back-link" href="#/application/reading/advanced">
          ← {ja ? '文学と思想' : 'Literature & Ideas'}
        </a>

        <div className="rd2-reader-tools">
          <button
            type="button"
            className={`rd2-quiet-btn ${isPlaying ? 'is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              toggleListen()
            }}
          >
            {isPlaying ? (ja ? '■ 停止' : '■ Stop') : (ja ? '▶ 朗読' : '▶ Listen')}
          </button>
          <button
            type="button"
            className="rd2-quiet-btn"
            aria-pressed={isSlow}
            onClick={(e) => {
              e.stopPropagation()
              toggleSpeed()
            }}
            title={ja ? '読み上げ速度を切り替え' : 'Toggle narration speed'}
          >
            {isSlow ? '0.8x' : '1.0x'}
          </button>
          {hasMarginNotes && (
            <button
              type="button"
              className="rd2-quiet-btn"
              aria-pressed={showNotes}
              onClick={(e) => {
                e.stopPropagation()
                setShowNotes((v) => !v)
              }}
            >
              {ja ? '注釈' : 'Notes'}
            </button>
          )}
          <button
            type="button"
            className="rd2-quiet-btn"
            aria-pressed={highlightGlossed}
            onClick={(e) => {
              e.stopPropagation()
              onUpdatePrefs?.({ highlightGlossed: !highlightGlossed })
            }}
          >
            {ja ? '語注ヒント' : 'Word hints'}
          </button>
        </div>
      </div>

      <article className="rd2-literary-sheet">
        <header className="rd2-lit-head">
          <h1 lang="en">{work.title}</h1>
          {ja && work.jaTitle && (
            <p className="rd2-lit-ja-title" lang="ja">{work.jaTitle}</p>
          )}
          <p className="rd2-lit-byline">
            {work.author} · {ja ? `読了目安 ${work.readingMinutes}分` : `${work.readingMinutes} min read`}
          </p>
          {work.context && <p className="rd2-lit-context">{work.context}</p>}
        </header>

        <div className="rd2-lit-body" lang="en">
          {work.sections.map((sec, si) => (
            <section key={si} className="rd2-lit-sec">
              {sec.imrad && <span className="rd2-imrad-badge">{sec.imrad}</span>}
              {sec.heading && <h2 className="rd2-lit-sec-heading">{sec.heading}</h2>}

              {sec.blocks.map((block, bi) => {
                if (block.type === 'p') {
                  return <p key={bi}>{renderText(block.text)}</p>
                }
                if (block.type === 'verse') {
                  return <div className="rd2-lit-verse" key={bi}>{renderText(block.text)}</div>
                }
                if (block.type === 'note') {
                  if (!showNotes) return null
                  return (
                    <aside className="rd2-lit-note" key={bi}>
                      {block.text}
                    </aside>
                  )
                }
                if (block.type === 'code') {
                  return (
                    <pre className="rd2-code-block" key={bi}>
                      <code>{block.text}</code>
                    </pre>
                  )
                }
                if (block.type === 'chart') {
                  return (
                    <figure className="rd2-lit-figure" key={bi}>
                      <figcaption className="rd2-lit-fig-caption">
                        Figure 1 · Mean Vocabulary Recall Accuracy (%)
                      </figcaption>
                      <div className="rd2-bar-list">
                        {block.bars.map((b) => (
                          <div key={b.label}>
                            <div className="rd2-bar-head">
                              <span>{b.label}</span>
                              <strong>{b.val}%</strong>
                            </div>
                            <div className="rd2-bar-track">
                              <div
                                className="rd2-bar-fill"
                                style={{ width: `${b.val}%`, backgroundColor: b.color }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </figure>
                  )
                }
                return null
              })}
            </section>
          ))}
        </div>
      </article>

      {work.inquiry?.length > 0 && (
        <section className="rd2-post-reading" aria-label={ja ? 'テキストを読み解く' : 'Close reading'}>
          <h2>{ja ? 'テキストを読み解く' : 'Close reading'}</h2>
          <div className="rd2-q-list">
            {work.inquiry.map((q, qi) => {
              const chosen = answers[qi]
              return (
                <div className="rd2-q-item" key={qi}>
                  <p className="rd2-q-prompt">{q.q}</p>
                  <div className="rd2-q-options">
                    {q.options.map((opt, oi) => {
                      let cls = 'rd2-q-opt'
                      let marker = '○'
                      if (chosen !== undefined) {
                        if (oi === q.answer) {
                          cls += ' is-correct'
                          marker = '✓'
                        } else if (oi === chosen) {
                          cls += ' is-wrong'
                          marker = '×'
                        }
                      }
                      return (
                        <button
                          key={oi}
                          type="button"
                          className={cls}
                          onClick={() => handleAnswer(qi, oi)}
                        >
                          <span className="rd2-q-marker" aria-hidden="true">{marker}</span>
                          <span>{opt}</span>
                        </button>
                      )
                    })}
                  </div>
                  {chosen !== undefined && <p className="rd2-q-why">{q.why}</p>}
                </div>
              )
            })}
          </div>

          <div className="rd2-post-nav">
            <a className="rd2-quiet-btn" href="#/application/reading/advanced">
              ← {ja ? '一覧に戻る' : 'Back to Literature & Ideas'}
            </a>
            {nextWork ? (
              <a className="rd2-turn-btn is-primary" href={`#/application/reading/advanced/${nextWork.id}`}>
                {ja ? `次を読む: ${nextWork.title}` : `Next: ${nextWork.title}`} →
              </a>
            ) : (
              <a className="rd2-turn-btn is-primary" href="#/application/reading">
                {ja ? 'リーディング概要へ戻る' : 'Return to Overview'} →
              </a>
            )}
          </div>
        </section>
      )}

      <WordPopover
        selection={selection}
        lang={lang}
        savedMap={store.saved}
        onToggleSave={onToggleSaveWord}
        onClose={() => setSelection(null)}
      />
    </div>
  )
}
