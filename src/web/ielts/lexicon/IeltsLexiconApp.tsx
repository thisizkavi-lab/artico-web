import React, { useCallback, useEffect, useState } from 'react'
import { useLanguage } from '../../Language'
import type { LexiconChapter, LexiconChapterLocale, LexiconCuesManifest } from './types'
import { loadLexiconState, saveLexiconState, type LexiconProgressState } from './lexiconState'
import { useLexiconAudio } from './lexiconAudio'
import { normalizeLang } from './i18n'
import IeltsLexiconHub from './IeltsLexiconHub'
import IeltsLexiconChapter from './IeltsLexiconChapter'
import './ielts-lexicon.css'

const chapterLoaders = import.meta.glob('./chapters/ch-*.json')
const localeLoaders = import.meta.glob('./locales/*/ch-*.json')

let cuesPromise: Promise<LexiconCuesManifest> | null = null
function loadCuesManifest(): Promise<LexiconCuesManifest> {
  if (!cuesPromise) {
    cuesPromise = import('./audio/cues.json')
      .then((m) => (m.default || m) as LexiconCuesManifest)
      .catch(() => ({}))
  }
  return cuesPromise
}

function parseHashParams(): { ch: string | null; mode: 'notes' | 'worksheet' } {
  if (typeof window === 'undefined') return { ch: null, mode: 'notes' }
  const hash = window.location.hash || ''
  const qIdx = hash.indexOf('?')
  if (qIdx < 0) return { ch: null, mode: 'notes' }
  const params = new URLSearchParams(hash.slice(qIdx + 1))
  const rawCh = params.get('ch')
  const ch = rawCh && /^\d{2}$/.test(rawCh) ? rawCh : null
  const mode = params.get('mode') === 'worksheet' ? 'worksheet' : 'notes'
  return { ch, mode }
}

const HUB_HREF = '#/lesson/146/study?from=ielts&tab=lexicon'
const chapterHref = (id: string, mode?: 'notes' | 'worksheet') =>
  `${HUB_HREF}&ch=${id}${mode === 'worksheet' ? '&mode=worksheet' : ''}`

export default function IeltsLexiconApp({
  backHref,
}: {
  backHref: string
  coreHref?: string
}) {
  const { activeLanguage } = useLanguage()
  const lang = normalizeLang(activeLanguage)
  const [route, setRoute] = useState(parseHashParams)
  const [state, setState] = useState<LexiconProgressState>(loadLexiconState)
  const [chapter, setChapter] = useState<LexiconChapter | null>(null)
  const [locChapter, setLocChapter] = useState<LexiconChapterLocale | null>(null)
  const [cues, setCues] = useState<LexiconCuesManifest | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const sync = () => {
      const next = parseHashParams()
      setRoute(next)
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    let cancelled = false
    if (!route.ch) {
      setChapter(null)
      setLocChapter(null)
      loadCuesManifest().then((cuesData) => {
        if (!cancelled) setCues(cuesData)
      })
      return () => {
        cancelled = true
      }
    }
    setLoading(true)
    const chKey = `./chapters/ch-${route.ch}.json`
    const locKey = lang !== 'en' ? `./locales/${lang}/ch-${route.ch}.json` : ''
    const loadCh = chapterLoaders[chKey]
    const loadLoc = locKey ? localeLoaders[locKey] : undefined

    Promise.all([
      loadCh ? loadCh().then((m: any) => (m.default || m) as LexiconChapter) : Promise.resolve(null),
      loadLoc
        ? loadLoc()
            .then((m: any) => (m.default || m) as LexiconChapterLocale)
            .catch(() => null)
        : Promise.resolve(null),
      loadCuesManifest(),
    ]).then(([chData, locData, cuesData]) => {
      if (cancelled) return
      setChapter(chData)
      setLocChapter(locData)
      setCues(cuesData)
      setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [route.ch, lang])

  const chapterTrack = route.ch && cues ? cues[route.ch] ?? null : null
  const audio = useLexiconAudio(chapterTrack)

  const handleSetTrackFilter = useCallback((trackFilter: 'all' | 'academic' | 'gt') => {
    setState((prev) => {
      const next = { ...prev, trackFilter }
      saveLexiconState(next)
      return next
    })
  }, [])

  const handleToggleSave = useCallback(
    (entry: {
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
    }) => {
      setState((prev) => {
        const nextSaved = { ...prev.savedTerms }
        if (nextSaved[entry.id]) {
          delete nextSaved[entry.id]
        } else {
          const { id: _id, ...rest } = entry
          nextSaved[entry.id] = rest
        }
        const next = { ...prev, savedTerms: nextSaved }
        saveLexiconState(next)
        return next
      })
    },
    [],
  )

  const handleCompleteChapter = useCallback((chapterId: string) => {
    setState((prev) => {
      if (prev.completedChapters.includes(chapterId)) return prev
      const next = {
        ...prev,
        completedChapters: [...prev.completedChapters, chapterId],
      }
      saveLexiconState(next)
      return next
    })
  }, [])

  if (!route.ch) {
    return (
      <IeltsLexiconHub
        backHref={backHref}
        chapterHref={(cid) => chapterHref(cid)}
        state={state}
        cues={cues}
        onSetTrackFilter={handleSetTrackFilter}
        onToggleSave={handleToggleSave}
        audio={audio}
      />
    )
  }

  if (loading || !chapter) {
    return (
      <div className="aw-page ilx-page" aria-busy="true">
        <div className="ilx-shell" />
      </div>
    )
  }

  return (
    <IeltsLexiconChapter
      chapter={chapter}
      loc={locChapter}
      hubHref={HUB_HREF}
      chapterHref={chapterHref}
      initialMode={route.mode}
      audio={audio}
      state={state}
      onCompleteChapter={handleCompleteChapter}
      onToggleSave={handleToggleSave}
    />
  )
}
