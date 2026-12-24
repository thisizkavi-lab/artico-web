import React, { useEffect, useMemo, useRef, useState } from 'react'
import Glyph from '../../Glyph'
import { useLanguage } from '../../Language'
import rawCatalog from './catalog.json'
import type { EntriesGlossMap, LexiconCatalog, LexiconCuesManifest, LexiconEntry, LexiconLocaleCode } from './types'
import type { LexiconProgressState } from './lexiconState'
import type { LexiconAudioController } from './lexiconAudio'
import { IELTS_LEXICON_UI, normalizeLang, pickLocalized, trackMatches } from './i18n'
import { AudioPlayButton } from './IeltsLexiconVisuals'

const catalog = rawCatalog as LexiconCatalog
const CHAPTER_MAP = new Map(catalog.chapters.map((c) => [c.id, c]))

let entriesPromise: Promise<LexiconEntry[]> | null = null
export function loadAllLexiconEntries(): Promise<LexiconEntry[]> {
  if (!entriesPromise) {
    entriesPromise = import('./entries.json').then((mod) => (mod.default || mod) as LexiconEntry[])
  }
  return entriesPromise
}

const glossLoaders = import.meta.glob('./locales/*/entries-gloss.json')
const glossCache = new Map<LexiconLocaleCode, Promise<EntriesGlossMap>>()
function loadEntriesGloss(lang: LexiconLocaleCode): Promise<EntriesGlossMap> {
  const existing = glossCache.get(lang)
  if (existing) return existing
  const loader = glossLoaders[`./locales/${lang}/entries-gloss.json`]
  const prom = loader
    ? loader()
        .then((mod: any) => (mod.default || mod) as EntriesGlossMap)
        .catch(() => ({}))
    : Promise.resolve({})
  glossCache.set(lang, prom)
  return prom
}

export default function IeltsLexiconHub({
  backHref,
  chapterHref,
  state,
  cues,
  onSetTrackFilter,
  onToggleSave,
  audio,
}: {
  backHref: string
  chapterHref: (chapterId: string) => string
  state: LexiconProgressState
  cues?: LexiconCuesManifest | null
  onSetTrackFilter: (track: 'all' | 'academic' | 'gt') => void
  onToggleSave: (entry: {
    id: string
    term: string
    pos: string
    meaning: string
    localizedMeaning?: string
    commonUse: string
    watchFor: string
    localizedWatchFor?: string
    chapterId: string
    cueId?: string
    spokenText?: string
  }) => void
  audio: LexiconAudioController
}) {
  const { activeLanguage } = useLanguage()
  const lang = normalizeLang(activeLanguage)
  const ui = IELTS_LEXICON_UI[lang]

  const [query, setQuery] = useState('')
  const [entries, setEntries] = useState<LexiconEntry[] | null>(null)
  const [glossMap, setGlossMap] = useState<EntriesGlossMap | null>(null)
  const [loadingEntries, setLoadingEntries] = useState(false)
  const [showSaved, setShowSaved] = useState(false)
  const [showAllHits, setShowAllHits] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const trimmed = query.trim().toLowerCase()
  const savedList = useMemo(() => Object.entries(state.savedTerms), [state.savedTerms])
  const completedSet = useMemo(() => new Set(state.completedChapters), [state.completedChapters])
  const trackFilter = state.trackFilter || 'all'

  const ensureEntries = () => {
    if (!entries && !loadingEntries) {
      setLoadingEntries(true)
      loadAllLexiconEntries()
        .then((list) => {
          setEntries(list)
          setLoadingEntries(false)
        })
        .catch(() => setLoadingEntries(false))
    }
    if (lang !== 'en') {
      loadEntriesGloss(lang).then((map) => setGlossMap(map))
    }
  }

  useEffect(() => {
    if (lang === 'en') {
      setGlossMap(null)
    } else if (entries || trimmed) {
      loadEntriesGloss(lang).then((map) => setGlossMap(map))
    }
  }, [lang, entries, trimmed])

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
  }, [entries, loadingEntries, lang])

  const searchHits = useMemo(() => {
    if (!trimmed || !entries) return []
    const hits = entries.filter((e) => {
      if (!trackMatches(e.track, trackFilter)) return false
      const g = glossMap?.[e.id]
      return (
        e.term.toLowerCase().includes(trimmed) ||
        e.meaning.toLowerCase().includes(trimmed) ||
        e.watchFor.toLowerCase().includes(trimmed) ||
        e.commonUse.toLowerCase().includes(trimmed) ||
        (g ? g[0].toLowerCase().includes(trimmed) || g[1].toLowerCase().includes(trimmed) : false)
      )
    })
    hits.sort((a, b) => {
      const aExact = a.term.toLowerCase().startsWith(trimmed) ? 0 : 1
      const bExact = b.term.toLowerCase().startsWith(trimmed) ? 0 : 1
      if (aExact !== bExact) return aExact - bExact
      return a.tier - b.tier
    })
    return hits
  }, [trimmed, entries, glossMap, trackFilter])

  const visibleHits = showAllHits ? searchHits.slice(0, 120) : searchHits.slice(0, 24)

  return (
    <div className="aw-page ilx-page" lang={lang}>
      <div className="ilx-hub-shell">
        <a className="ilx-back-btn" href={backHref}>
          <Glyph name="back" size={17} />
          {ui.backToVocab}
        </a>

        <header className="ilx-hub-header">
          <div className="ilx-hub-heading">
            <h1>{ui.hubTitle}</h1>
          </div>

          <div className="ilx-hub-tools">
            <div className="ilx-track-filter" role="group" aria-label="IELTS track">
              {(['all', 'academic', 'gt'] as const).map((t) => {
                const label = t === 'all' ? ui.trackAll : t === 'academic' ? ui.trackAcademic : ui.trackGt
                return (
                  <button
                    key={t}
                    type="button"
                    className={`ilx-track-btn${trackFilter === t ? ' is-active' : ''}`}
                    aria-pressed={trackFilter === t}
                    onClick={() => onSetTrackFilter(t)}
                  >
                    {label}
                  </button>
                )
              })}
            </div>

            <div className="ilx-search-box">
              <svg className="ilx-search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                className="ilx-search-input"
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
                placeholder={ui.searchPlaceholder(catalog.totalEntries)}
                aria-label={ui.searchAria}
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button type="button" className="ilx-search-clear" onClick={() => setQuery('')} aria-label={ui.clearSearch}>
                  ×
                </button>
              ) : (
                <kbd className="ilx-search-kbd" aria-hidden="true">/</kbd>
              )}
            </div>

            {savedList.length > 0 && (
              <button
                type="button"
                className={`ilx-pill-btn${showSaved ? ' is-on' : ''}`}
                onClick={() => {
                  setQuery('')
                  setShowSaved((v) => !v)
                }}
                aria-pressed={showSaved}
              >
                {ui.savedPill(savedList.length)}
              </button>
            )}
          </div>
        </header>

        {/* SAVED REVIEW LIST */}
        {showSaved && !trimmed && (
          <section className="ilx-saved-panel" aria-label={ui.savedHeading}>
            <div className="ilx-saved-head">
              <h2>{ui.savedHeading}</h2>
              <button type="button" className="ilx-ghost-link" onClick={() => setShowSaved(false)}>
                {ui.close}
              </button>
            </div>
            <div className="ilx-hit-grid">
              {savedList.map(([id, item]) => {
                const ch = CHAPTER_MAP.get(item.chapterId)
                return (
                  <article key={id} className="ilx-entry-card">
                    <div className="ilx-entry-top">
                      <div className="ilx-entry-term">
                        <strong lang="en">{item.term}</strong>
                        {item.pos && <span className="ilx-lens-pos">{item.pos}</span>}
                        <AudioPlayButton
                          size="sm"
                          playing={audio.activeId === (item.cueId || `saved-${id}`)}
                          label={`Pronounce ${item.term}`}
                          onClick={() => {
                            const track = cues?.[item.chapterId]
                            if (item.cueId && track?.cues?.[item.cueId]) {
                              audio.playTrackCue(track, item.cueId, item.spokenText || item.term)
                            } else {
                              audio.speakText(`saved-${id}`, item.spokenText || item.term)
                            }
                          }}
                        />
                      </div>
                      <button
                        type="button"
                        className="ilx-save-btn is-saved"
                        onClick={() => onToggleSave({ id, ...item })}
                      >
                        {ui.remove}
                      </button>
                    </div>
                    <p className="ilx-entry-meaning">
                      {lang !== 'en' && item.localizedMeaning ? item.localizedMeaning : item.meaning}
                    </p>
                    <p className="ilx-entry-trap">
                      <strong>{ui.noteLabel}</strong>
                      {lang !== 'en' && item.localizedWatchFor ? item.localizedWatchFor : item.watchFor}
                    </p>
                    {ch && (
                      <a className="ilx-entry-ch-link" href={chapterHref(ch.id)}>
                        {ch.id} · {pickLocalized(ch.title, ch.titles, lang)} →
                      </a>
                    )}
                  </article>
                )
              })}
            </div>
          </section>
        )}

        {/* LIVE SEARCH RESULTS ACROSS ALL CURATED ENTRIES */}
        {trimmed ? (
          <section className="ilx-search-results" aria-live="polite">
            <div className="ilx-search-bar-meta">
              <span>{loadingEntries ? ui.loading : ui.resultCount(searchHits.length)}</span>
            </div>

            {!loadingEntries && visibleHits.length === 0 ? (
              <div className="ilx-empty-search">
                <p>{ui.noMatches}</p>
                <button type="button" className="ilx-pill-btn" onClick={() => setQuery('')}>
                  {ui.clear}
                </button>
              </div>
            ) : (
              <>
                <div className="ilx-hit-grid">
                  {visibleHits.map((e) => {
                    const saved = Boolean(state.savedTerms[e.id])
                    const ch = CHAPTER_MAP.get(e.chapterId)
                    const loc = glossMap?.[e.id]
                    const locMeaning = lang !== 'en' ? loc?.[0] : undefined
                    const locWatchFor = lang !== 'en' ? loc?.[1] : undefined
                    return (
                      <article key={e.id} className="ilx-entry-card">
                        <div className="ilx-entry-top">
                          <div className="ilx-entry-term">
                            <strong lang="en">{e.term}</strong>
                            {e.pos && <span className="ilx-lens-pos">{e.pos}</span>}
                            {e.track !== 'shared' && (
                              <span className={`ilx-track-tag is-${e.track}`}>
                                {e.track === 'academic' ? ui.trackBadgeAcademic : ui.trackBadgeGt}
                              </span>
                            )}
                            <AudioPlayButton
                              size="sm"
                              playing={audio.activeId === `search-${e.id}`}
                              label={`Pronounce ${e.term}`}
                              onClick={() => audio.speakText(`search-${e.id}`, `${e.term}. ${e.example}`)}
                            />
                          </div>
                          <button
                            type="button"
                            className={`ilx-save-btn${saved ? ' is-saved' : ''}`}
                            onClick={() =>
                              onToggleSave({
                                id: e.id,
                                term: e.term,
                                pos: e.pos,
                                meaning: e.meaning,
                                localizedMeaning: locMeaning,
                                commonUse: e.commonUse,
                                watchFor: e.watchFor,
                                localizedWatchFor: locWatchFor,
                                chapterId: e.chapterId,
                                spokenText: e.example,
                              })
                            }
                          >
                            {saved ? ui.saved : ui.save}
                          </button>
                        </div>

                        <p className="ilx-entry-meaning">
                          {locMeaning || e.meaning}
                          {locMeaning && <span className="ilx-entry-en-sub"> · {e.meaning}</span>}
                        </p>

                        <p className="ilx-entry-example" lang="en">{e.example}</p>

                        <p className="ilx-entry-trap">
                          <strong>{ui.noteLabel}</strong>
                          {locWatchFor || e.watchFor}
                        </p>

                        <div className="ilx-entry-foot">
                          <span className="ilx-lens-chip">{e.commonUse}</span>
                          {ch && (
                            <a className="ilx-entry-ch-link" href={chapterHref(ch.id)}>
                              {ch.id} · {pickLocalized(ch.title, ch.titles, lang)} →
                            </a>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>
                {searchHits.length > visibleHits.length && (
                  <div className="ilx-more-hits-wrap">
                    <button type="button" className="ilx-pill-btn" onClick={() => setShowAllHits(true)}>
                      {ui.showMore(searchHits.length - visibleHits.length)}
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        ) : (
          /* CLEAN 6-DOMAIN -> 24-CHAPTER MAP */
          <div className="ilx-domain-stack">
            {catalog.domains.map((domain) => {
              const domainChapters = domain.chapterIds
                .map((cid) => CHAPTER_MAP.get(cid))
                .filter((c): c is NonNullable<typeof c> => Boolean(c))
                .filter((c) => trackMatches(c.track, trackFilter))
              if (domainChapters.length === 0) return null

              return (
                <section key={domain.id} className="ilx-domain-section" aria-label={domain.title}>
                  <div className="ilx-domain-head">
                    <span className="ilx-domain-num">{domain.id}</span>
                    <h2>{pickLocalized(domain.title, domain.titles, lang)}</h2>
                  </div>

                  <ol className="ilx-chapter-list">
                    {domainChapters.map((ch) => {
                      const done = completedSet.has(ch.id)
                      return (
                        <li key={ch.id} className={`ilx-chapter-row${done ? ' is-completed' : ''}`}>
                          <a className="ilx-chapter-link" href={chapterHref(ch.id)}>
                            <span className="ilx-row-num" aria-hidden="true">
                              {done ? '✓' : ch.id}
                            </span>
                            <span className="ilx-row-copy">
                              <span className="ilx-row-title-line">
                                <strong className="ilx-row-title">{pickLocalized(ch.title, ch.titles, lang)}</strong>
                                {ch.track !== 'shared' && (
                                  <span className={`ilx-track-tag is-${ch.track}`}>
                                    {ch.track === 'academic' ? ui.trackBadgeAcademic : ui.trackBadgeGt}
                                  </span>
                                )}
                              </span>
                              {ch.wordsPreview && (
                                <span className="ilx-row-sub" lang="en">{ch.wordsPreview}</span>
                              )}
                            </span>
                            <span className="ilx-row-chevron" aria-hidden="true" />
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
