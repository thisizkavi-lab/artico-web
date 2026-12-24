import React, { useCallback, useEffect, useState } from 'react'
import { useLanguage } from '../../Language'
import cuesManifestData from './audio/cues.json'
import type { LexiconChapter, LexiconChapterJa, LexiconCuesManifest } from './types'
import { loadLexiconState, saveLexiconState, type LexiconProgressState } from './lexiconState'
import { useLexiconAudio } from './lexiconAudio'
import ToeicLexiconHub from './ToeicLexiconHub'
import ToeicLexiconChapter from './ToeicLexiconChapter'
import './toeic-lexicon.css'

const chapterLoaders = import.meta.glob('./chapters/ch-*.json')
const jaLoaders = import.meta.glob('./locales/ja/ch-*.json')
const CUES_MANIFEST = cuesManifestData as LexiconCuesManifest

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

const HUB_HREF = '#/lesson/146/study?from=toeic&tab=lexicon'
const chapterHref = (id: string, mode?: 'notes' | 'worksheet') =>
  `${HUB_HREF}&ch=${id}${mode === 'worksheet' ? '&mode=worksheet' : ''}`

export default function ToeicLexiconApp({ backHref }: { backHref: string }) {
  const { activeLanguage: lang } = useLanguage()
  const [route, setRoute] = useState(parseHashParams)
  const [state, setState] = useState<LexiconProgressState>(loadLexiconState)
  const [chapter, setChapter] = useState<LexiconChapter | null>(null)
  const [jaChapter, setJaChapter] = useState<LexiconChapterJa | null>(null)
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
    if (!route.ch) {
      setChapter(null)
      setJaChapter(null)
      return
    }
    let cancelled = false
    setLoading(true)
    const chKey = `./chapters/ch-${route.ch}.json`
    const jaKey = `./locales/ja/ch-${route.ch}.json`
    const loadCh = chapterLoaders[chKey]
    const loadJa = jaLoaders[jaKey]

    Promise.all([
      loadCh ? loadCh().then((m: any) => (m.default || m) as LexiconChapter) : Promise.resolve(null),
      lang === 'ja' && loadJa ? loadJa().then((m: any) => (m.default || m) as LexiconChapterJa).catch(() => null) : Promise.resolve(null),
    ]).then(([chData, jaData]) => {
      if (cancelled) return
      setChapter(chData)
      setJaChapter(jaData)
      setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [route.ch, lang])

  const chapterTrack = route.ch ? CUES_MANIFEST[route.ch] ?? null : null
  const audio = useLexiconAudio(chapterTrack)

  const handleToggleSave = useCallback(
    (entry: {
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

  const handleRecordChecked = useCallback((chapterId: string, cardId: string) => {
    setState((prev) => {
      const existing = prev.checkedByChapter[chapterId] || []
      if (existing.includes(cardId)) return prev
      const next = {
        ...prev,
        checkedByChapter: {
          ...prev.checkedByChapter,
          [chapterId]: [...existing, cardId],
        },
      }
      saveLexiconState(next)
      return next
    })
  }, [])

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
      <ToeicLexiconHub
        backHref={backHref}
        chapterHref={(id) => chapterHref(id)}
        state={state}
        onToggleSave={handleToggleSave}
        audio={audio}
      />
    )
  }

  if (loading || !chapter) {
    return (
      <div className="aw-page tlx-page" aria-busy="true">
        <div className="tlx-shell">
          <div className="tlx-loading-box">{lang === 'ja' ? '読み込み中...' : 'Loading chapter...'}</div>
        </div>
      </div>
    )
  }

  return (
    <ToeicLexiconChapter
      chapter={chapter}
      ja={jaChapter}
      hubHref={HUB_HREF}
      chapterHref={chapterHref}
      initialMode={route.mode}
      audio={audio}
      state={state}
      onRecordChecked={handleRecordChecked}
      onCompleteChapter={handleCompleteChapter}
      onToggleSave={handleToggleSave}
    />
  )
}
