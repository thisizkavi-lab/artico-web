import React, { useEffect, useMemo, useRef, useState } from 'react'
import Glyph from '../../Glyph'
import { useLanguage } from '../../Language'
import rawCatalog from './catalog.json'
import type { LexiconCatalog, LexiconEntry } from './types'
import type { LexiconProgressState } from './lexiconState'
import type { LexiconAudioController } from './lexiconAudio'
import { AudioPlayButton } from './ToeicLexiconVisuals'

const catalog = rawCatalog as LexiconCatalog
const CHAPTER_MAP = new Map(catalog.chapters.map((c) => [c.id, c]))

let entriesPromise: Promise<LexiconEntry[]> | null = null
export function loadAllLexiconEntries(): Promise<LexiconEntry[]> {
  if (!entriesPromise) {
    entriesPromise = import('./entries.json').then((mod) => (mod.default || mod) as LexiconEntry[])
  }
  return entriesPromise
}

export default function ToeicLexiconHub({
  backHref,
  chapterHref,
  state,
  onToggleSave,
  audio,
}: {
  backHref: string
  chapterHref: (chapterId: string) => string
  state: LexiconProgressState
  onToggleSave: (entry: {
    id: string
    term: string
    pos: string
    meaning: string
    meaningJa?: string
    commonUse: string
    watchFor: string
    watchForJa?: string
    chapterId: string
    spokenText?: string
  }) => void
  audio: LexiconAudioController
}) {
  const { activeLanguage: lang } = useLanguage()
  const isJa = lang === 'ja'
  const [query, setQuery] = useState('')
  const [entries, setEntries] = useState<LexiconEntry[] | null>(null)
  const [loadingEntries, setLoadingEntries] = useState(false)
  const [showSaved, setShowSaved] = useState(false)
  const [showAllHits, setShowAllHits] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const trimmed = query.trim().toLowerCase()
  const savedList = useMemo(() => Object.entries(state.savedTerms), [state.savedTerms])
  const completedSet = useMemo(() => new Set(state.completedChapters), [state.completedChapters])

  const ensureEntries = () => {
    if (entries || loadingEntries) return
    setLoadingEntries(true)
    loadAllLexiconEntries()
      .then((list) => {
        setEntries(list)
        setLoadingEntries(false)
      })
      .catch(() => setLoadingEntries(false))
  }

  useEffect(() => {
    if (trimmed) ensureEntries()
    setShowAllHits(false)
  }, [trimmed])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA') return
        e.preventDefault()
        inputRef.current?.focus()
        ensureEntries()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [entries, loadingEntries])

  const searchHits = useMemo(() => {
    if (!trimmed || !entries) return []
    const hits = entries.filter(
      (e) =>
        e.term.toLowerCase().includes(trimmed) ||
        e.meaning.toLowerCase().includes(trimmed) ||
        e.meaningJa.toLowerCase().includes(trimmed) ||
        e.watchFor.toLowerCase().includes(trimmed) ||
        e.watchForJa.toLowerCase().includes(trimmed) ||
        e.commonUse.toLowerCase().includes(trimmed),
    )
    hits.sort((a, b) => {
      const aExact = a.term.toLowerCase().startsWith(trimmed) ? 0 : 1
      const bExact = b.term.toLowerCase().startsWith(trimmed) ? 0 : 1
      if (aExact !== bExact) return aExact - bExact
      return a.tier - b.tier
    })
    return hits
  }, [trimmed, entries])

  const visibleHits = showAllHits ? searchHits.slice(0, 120) : searchHits.slice(0, 24)

  return (
    <div className="aw-page tlx-page" lang={lang}>
      <div className="tlx-hub-shell">
        <a className="tlx-back-btn" href={backHref} lang="en">
          <Glyph name="back" size={17} />
          Vocabulary
        </a>

        <header className="tlx-hub-header">
          <div className="tlx-hub-heading">
            <h1 lang="en">TOEIC Business Lexicon</h1>
            {isJa && <span className="tlx-support-sub" lang="ja">TOEIC ビジネス語彙</span>}
          </div>

          <div className="tlx-hub-tools">
            <div className="tlx-search-box">
              <svg className="tlx-search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                className="tlx-search-input"
                value={query}
                onFocus={ensureEntries}
                onChange={(e) => {
                  setQuery(e.target.value)
                  if (showSaved) setShowSaved(false)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setQuery('')
                    e.currentTarget.blur()
                  }
                }}
                placeholder={isJa ? 'Search 2,132 words (英語 / 日本語)...' : 'Search 2,132 words...'}
                aria-label="Search TOEIC Business Lexicon"
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button type="button" className="tlx-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
                  ×
                </button>
              ) : (
                <kbd className="tlx-search-kbd" aria-hidden="true">/</kbd>
              )}
            </div>

            {savedList.length > 0 && (
              <button
                type="button"
                className={`tlx-pill-btn${showSaved ? ' is-on' : ''}`}
                onClick={() => {
                  setQuery('')
                  setShowSaved((v) => !v)
                }}
                aria-pressed={showSaved}
              >
                Saved ({savedList.length})
              </button>
            )}
          </div>
        </header>

        {/* SAVED REVIEW LIST */}
        {showSaved && !trimmed && (
          <section className="tlx-saved-panel" aria-label="Saved for review">
            <div className="tlx-saved-head">
              <div>
                <h2 lang="en">Saved for review</h2>
                {isJa && <span className="tlx-support-inline" lang="ja">保存した語彙</span>}
              </div>
              <button type="button" className="tlx-ghost-link" onClick={() => setShowSaved(false)}>
                Close
              </button>
            </div>
            <div className="tlx-hit-grid">
              {savedList.map(([id, item]) => {
                const ch = CHAPTER_MAP.get(item.chapterId)
                return (
                  <article key={id} className="tlx-entry-card">
                    <div className="tlx-entry-top">
                      <div className="tlx-entry-term">
                        <strong lang="en">{item.term}</strong>
                        {item.pos && <span className="tlx-lens-pos">{item.pos}</span>}
                        <AudioPlayButton
                          size="sm"
                          playing={audio.activeId === `saved-${id}`}
                          label={`Pronounce ${item.term}`}
                          onClick={() => audio.speakText(`saved-${id}`, item.spokenText || item.term)}
                        />
                      </div>
                      <button
                        type="button"
                        className="tlx-save-btn is-saved"
                        onClick={() => onToggleSave({ id, ...item })}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="tlx-entry-meaning" lang="en">{item.meaning}</p>
                    {isJa && item.meaningJa && (
                      <p className="tlx-support-line" lang="ja">{item.meaningJa}</p>
                    )}
                    <div className="tlx-entry-trap">
                      <p lang="en"><strong>Note: </strong>{item.watchFor}</p>
                      {isJa && item.watchForJa && (
                        <p className="tlx-support-note" lang="ja">{item.watchForJa}</p>
                      )}
                    </div>
                    {ch && (
                      <a className="tlx-entry-ch-link" href={chapterHref(ch.id)} lang="en">
                        {ch.id} · {ch.title} →
                      </a>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* LIVE SEARCH RESULTS ACROSS ALL 2,132 ENTRIES */}
        {trimmed ? (
          <section className="tlx-search-results" aria-live="polite">
            <div className="tlx-search-bar-meta">
              <span>
                {loadingEntries
                  ? 'Loading...'
                  : `${searchHits.length} ${searchHits.length === 1 ? 'result' : 'results'}`}
              </span>
            </div>

            {!loadingEntries && visibleHits.length === 0 ? (
              <div className="tlx-empty-search">
                <p>No matching words found.</p>
                {isJa && <p className="tlx-support-line" lang="ja">一致する語彙が見つかりませんでした。</p>}
                <button type="button" className="tlx-pill-btn" onClick={() => setQuery('')}>
                  Clear
                </button>
              </div>
            ) : (
              <>
                <div className="tlx-hit-grid">
                  {visibleHits.map((e) => {
                    const saved = Boolean(state.savedTerms[e.id])
                    const ch = CHAPTER_MAP.get(e.chapterId)
                    return (
                      <article key={e.id} className="tlx-entry-card">
                        <div className="tlx-entry-top">
                          <div className="tlx-entry-term">
                            <strong lang="en">{e.term}</strong>
                            {e.pos && <span className="tlx-lens-pos">{e.pos}</span>}
                            <AudioPlayButton
                              size="sm"
                              playing={audio.activeId === `search-${e.id}`}
                              label={`Pronounce ${e.term}`}
                              onClick={() => audio.speakText(`search-${e.id}`, `${e.term}. ${e.example}`)}
                            />
                          </div>
                          <button
                            type="button"
                            className={`tlx-save-btn${saved ? ' is-saved' : ''}`}
                            onClick={() =>
                              onToggleSave({
                                id: e.id,
                                term: e.term,
                                pos: e.pos,
                                meaning: e.meaning,
                                meaningJa: e.meaningJa,
                                commonUse: e.commonUse,
                                watchFor: e.watchFor,
                                watchForJa: e.watchForJa,
                                chapterId: e.chapterId,
                                spokenText: e.example,
                              })
                            }
                          >
                            {saved ? 'Saved' : 'Save'}
                          </button>
                        </div>

                        <p className="tlx-entry-meaning" lang="en">{e.meaning}</p>
                        {isJa && <p className="tlx-support-line" lang="ja">{e.meaningJa}</p>}

                        <p className="tlx-entry-example" lang="en">{e.example}</p>

                        <div className="tlx-entry-trap">
                          <p lang="en"><strong>Note: </strong>{e.watchFor}</p>
                          {isJa && <p className="tlx-support-note" lang="ja">{e.watchForJa}</p>}
                        </div>

                        <div className="tlx-entry-foot">
                          <span className="tlx-lens-chip" lang="en">{e.commonUse}</span>
                          {ch && (
                            <a className="tlx-entry-ch-link" href={chapterHref(ch.id)} lang="en">
                              {ch.id} · {ch.title} →
                            </a>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>
                {searchHits.length > visibleHits.length && (
                  <div className="tlx-more-hits-wrap">
                    <button type="button" className="tlx-pill-btn" onClick={() => setShowAllHits(true)}>
                      Show more ({searchHits.length - visibleHits.length})
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        ) : (
          /* CLEAN 6-DOMAIN -> 24-CHAPTER MAP (ENGLISH PRIMARY + QUIET JAPANESE SUPPORT) */
          <div className="tlx-domain-stack">
            {catalog.domains.map((domain) => {
              const domainChapters = domain.chapterIds
                .map((cid) => CHAPTER_MAP.get(cid))
                .filter((c): c is NonNullable<typeof c> => Boolean(c))
              return (
                <section key={domain.id} className="tlx-domain-section" aria-label={domain.title}>
                  <div className="tlx-domain-head">
                    <span className="tlx-domain-num">{domain.id}</span>
                    <div className="tlx-domain-title-wrap">
                      <h2 lang="en">{domain.title}</h2>
                      {isJa && <span className="tlx-support-inline" lang="ja">{domain.titleJa}</span>}
                    </div>
                  </div>

                  <ol className="tlx-chapter-list">
                    {domainChapters.map((ch) => {
                      const done = completedSet.has(ch.id)
                      return (
                        <li key={ch.id} className={`tlx-chapter-row${done ? ' is-completed' : ''}`}>
                          <a className="tlx-chapter-link" href={chapterHref(ch.id)}>
                            <span className="tlx-row-num" aria-hidden="true">
                              {done ? '✓' : ch.id}
                            </span>
                            <span className="tlx-row-copy">
                              <span className="tlx-row-title-line">
                                <strong className="tlx-row-title" lang="en">{ch.title}</strong>
                                {isJa && <span className="tlx-row-ja" lang="ja">{ch.titleJa}</span>}
                              </span>
                              {ch.wordsPreview && (
                                <span className="tlx-row-sub" lang="en">{ch.wordsPreview}</span>
                              )}
                            </span>
                            <span className="tlx-row-chevron" aria-hidden="true" />
                          </a>
                        </li>
                      )
                    })}
                  </ol>
                </section>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
