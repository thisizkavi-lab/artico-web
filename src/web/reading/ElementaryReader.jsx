import { useEffect, useMemo, useRef, useState } from 'react'
import { InteractiveText, WordPopover } from './InteractiveText'
import { narratePassage, stopReadingAudio, tokenizeWordsWithOffsets } from './readingAudio'

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/'
const assetUrl = (rel) => `${BASE_URL}${String(rel || '').replace(/^\/+/, '')}`

function scrollStageToTop() {
  if (typeof document !== 'undefined') {
    const scroller = document.getElementById('aw-content')
    if (scroller) {
      scroller.scrollTop = 0
      try {
        scroller.scrollTo({ top: 0, behavior: 'instant' })
      } catch {
        scroller.scrollTop = 0
      }
    }
  }
  if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
    try {
      window.scrollTo({ top: 0, behavior: 'instant' })
    } catch {
      window.scrollTo(0, 0)
    }
  }
}

export default function ElementaryReader({
  story,
  nextStory,
  lang,
  store,
  onSavePosition,
  onMarkComplete,
  onToggleSaveWord,
  onUpdatePrefs,
}) {
  const savedPage = store.positions?.[story.id]?.page ?? 0
  const initialPage = Math.max(0, Math.min(story.pages.length - 1, savedPage))
  const [pageIdx, setPageIdx] = useState(initialPage)
  const [selection, setSelection] = useState(null)
  const [speakingWordIdx, setSpeakingWordIdx] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [answers, setAnswers] = useState({})
  const touchStartX = useRef(null)

  const highlightGlossed = store.prefs?.highlightGlossed ?? true
  const speed = store.prefs?.speed ?? 0.96
  const isSlow = speed < 0.85
  const page = story.pages[pageIdx] || story.pages[0]
  const totalPages = story.pages.length
  const isFirst = pageIdx === 0
  const isLast = pageIdx === totalPages - 1
  const ja = lang === 'ja'

  useEffect(() => {
    const start = Math.max(0, Math.min(story.pages.length - 1, store.positions?.[story.id]?.page ?? 0))
    setPageIdx(start)
    setSelection(null)
    setAnswers({})
    stopReadingAudio()
    setIsPlaying(false)
    setSpeakingWordIdx(-1)
  }, [story.id])

  useEffect(() => {
    onSavePosition?.(story, pageIdx, totalPages)
    if (pageIdx === totalPages - 1) {
      onMarkComplete?.(story.id)
    }
  }, [story.id, pageIdx, totalPages])

  useEffect(() => {
    stopReadingAudio()
    setIsPlaying(false)
    setSpeakingWordIdx(-1)
    setSelection(null)
    scrollStageToTop()
    return () => stopReadingAudio()
  }, [pageIdx, story.id])

  useEffect(() => {
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return
      if (e.key === 'ArrowRight' && pageIdx < totalPages - 1) {
        setPageIdx((p) => Math.min(totalPages - 1, p + 1))
      } else if (e.key === 'ArrowLeft' && pageIdx > 0) {
        setPageIdx((p) => Math.max(0, p - 1))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pageIdx, totalPages])

  const paragraphOffsets = useMemo(() => {
    const offsets = []
    let acc = 0
    for (const p of page.paragraphs) {
      offsets.push(acc)
      acc += tokenizeWordsWithOffsets(p).length
    }
    return offsets
  }, [page])

  const fullPageText = useMemo(() => page.paragraphs.join(' '), [page])
  const pageWordSpans = useMemo(() => tokenizeWordsWithOffsets(fullPageText), [fullPageText])

  const startNarrationAt = (rateToUse, startWordIdx = 0) => {
    const safeStart = startWordIdx > 0 && pageWordSpans[startWordIdx] ? startWordIdx : 0
    const sliceText = safeStart > 0
      ? fullPageText.slice(pageWordSpans[safeStart].start)
      : fullPageText

    narratePassage(sliceText, {
      rate: rateToUse,
      onStart: () => setIsPlaying(true),
      onWordIndex: (relIdx) => setSpeakingWordIdx(relIdx >= 0 ? safeStart + relIdx : -1),
      onEnd: () => {
        setIsPlaying(false)
        setSpeakingWordIdx(-1)
      },
    })
  }

  const toggleNarration = () => {
    if (isPlaying) {
      stopReadingAudio()
      setIsPlaying(false)
      setSpeakingWordIdx(-1)
      return
    }
    startNarrationAt(speed, 0)
  }

  const toggleSpeed = () => {
    const nextSpeed = isSlow ? 0.96 : 0.78
    onUpdatePrefs?.({ speed: nextSpeed })
    if (isPlaying) {
      startNarrationAt(nextSpeed, Math.max(0, speakingWordIdx))
    }
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current == null) return
    const endX = e.changedTouches?.[0]?.clientX
    if (endX == null) return
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) < 55) return
    if (delta < 0 && !isLast) setPageIdx((p) => p + 1)
    if (delta > 0 && !isFirst) setPageIdx((p) => p - 1)
  }

  const bandClass = `band-${story.band}`
  const isChapterBook = story.layoutMode === 'chapter-book'
  const progressText = isChapterBook
    ? (ja ? `${pageIdx + 1} / ${totalPages}章` : `Part ${pageIdx + 1} of ${totalPages}`)
    : (ja ? `${pageIdx + 1} / ${totalPages}ページ` : `Page ${pageIdx + 1} of ${totalPages}`)

  return (
    <div
      className="rd2-shell is-storybook"
      onClick={() => selection && setSelection(null)}
    >
      <div className="rd2-reader-bar">
        <a className="rd2-back-link" href="#/application/reading/elementary">
          ← {ja ? '絵本と物語' : 'Picture Books'}
        </a>

        <div className="rd2-reader-tools">
          <button
            type="button"
            className={`rd2-quiet-btn ${isPlaying ? 'is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation()
              toggleNarration()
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

      <header className={`rd2-story-header ${isChapterBook ? 'is-chapter' : ''}`}>
        <span className="rd2-story-meta">
          {ja ? story.jaCultureLabel : story.cultureLabel} · {ja ? story.jaBandLabel : story.bandLabel}
        </span>
        <h1 lang="en">{story.title}</h1>
        {ja && story.jaTitle && (
          <p className="rd2-story-ja-title" lang="ja">
            {story.jaTitle}
          </p>
        )}
      </header>

      <article
        className={`rd2-storybook-stage ${isChapterBook ? 'mode-chapter' : ''}`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        aria-label={`${story.title}, page ${pageIdx + 1} of ${totalPages}`}
      >
        {isChapterBook ? (
          <div>
            {page.chapter && <span className="rd2-chapter-label">{page.chapter}</span>}
            {page.image && (
              <figure className="rd2-book-plate is-chapter">
                <img src={assetUrl(page.image)} alt={page.alt} loading="eager" />
              </figure>
            )}
            <div className={`rd2-story-copy ${bandClass}`} lang="en">
              {page.paragraphs.map((p, i) => (
                <p key={i}>
                  <InteractiveText
                    text={p}
                    glossary={story.glossary}
                    activeWordIndex={speakingWordIdx}
                    wordOffset={paragraphOffsets[i]}
                    selectedWordKey={selection?.key}
                    highlightGlossed={highlightGlossed}
                    onSelectWord={setSelection}
                  />
                </p>
              ))}
            </div>
          </div>
        ) : (
          <div className="rd2-spread-grid">
            {page.image && (
              <figure className="rd2-book-plate">
                <img src={assetUrl(page.image)} alt={page.alt} loading="eager" />
              </figure>
            )}
            <div className={`rd2-story-copy ${bandClass} in-spread`} lang="en">
              {page.paragraphs.map((p, i) => (
                <p key={i}>
                  <InteractiveText
                    text={p}
                    glossary={story.glossary}
                    activeWordIndex={speakingWordIdx}
                    wordOffset={paragraphOffsets[i]}
                    selectedWordKey={selection?.key}
                    highlightGlossed={highlightGlossed}
                    onSelectWord={setSelection}
                  />
                </p>
              ))}
            </div>
          </div>
        )}

        <nav className="rd2-book-controls" aria-label={ja ? 'ページ移動' : 'Story page navigation'}>
          <button
            type="button"
            className="rd2-turn-btn"
            disabled={isFirst}
            onClick={() => setPageIdx((p) => Math.max(0, p - 1))}
          >
            ← {ja ? '前のページ' : 'Previous'}
          </button>

          <div className="rd2-page-center">
            <div className="rd2-page-dots" role="tablist" aria-label={ja ? 'ページ一覧' : 'Story pages'}>
              {story.pages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`rd2-dot ${idx === pageIdx ? 'is-current' : ''}`}
                  aria-label={`Page ${idx + 1}`}
                  aria-current={idx === pageIdx ? 'page' : undefined}
                  onClick={() => setPageIdx(idx)}
                />
              ))}
            </div>
            <span className="rd2-page-counter">{progressText}</span>
          </div>

          <button
            type="button"
            className={`rd2-turn-btn ${!isLast ? 'is-primary' : ''}`}
            disabled={isLast}
            onClick={() => setPageIdx((p) => Math.min(totalPages - 1, p + 1))}
          >
            {ja ? '次のページ' : 'Next'} →
          </button>
        </nav>
      </article>

      {pageIdx === 0 && (
        <p className="rd2-tap-hint">
          {ja
            ? '文中の単語をタップするとアメリカ英語の発音と意味を確認できます。左右キーやスワイプでもページをめくれます。'
            : 'Tap any word to hear American English pronunciation and see its meaning. Use arrow keys or swipe to turn pages.'}
        </p>
      )}

      {isLast && story.reflection && (
        <section className="rd2-post-reading" aria-label={ja ? '物語を振り返る' : 'Story reflection'}>
          <h2>{ja ? '物語を振り返る' : 'After reading'}</h2>
          <p className="rd2-post-lead" lang="en">{story.reflection.prompt}</p>
          {ja && story.reflection.jaPrompt && (
            <p className="rd2-post-lead-ja" lang="ja">{story.reflection.jaPrompt}</p>
          )}

          <div className="rd2-q-list">
            {story.reflection.questions.map((q, qi) => {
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
                          onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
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
            <a className="rd2-quiet-btn" href="#/application/reading/elementary">
              ← {ja ? '絵本棚に戻る' : 'Back to Picture Books'}
            </a>
            {nextStory ? (
              <a className="rd2-turn-btn is-primary" href={`#/application/reading/elementary/${nextStory.id}`}>
                {ja ? `次の物語: ${nextStory.title}` : `Next story: ${nextStory.title}`} →
              </a>
            ) : (
              <a className="rd2-turn-btn is-primary" href="#/application/reading/intermediate">
                {ja ? '暮らしの英語へ進む' : 'Continue to Everyday English'} →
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
