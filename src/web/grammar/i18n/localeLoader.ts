// Lazy locale loader for Artico Essential Grammar (ja, ne, zh, ko).
// Loads only the active language's catalog and current section JSON on demand,
// keeping English load time and initial JS bundle untouched.

import { useEffect, useState } from 'react'
import { GRAMMAR_CHAPTERS } from '../curriculum'
import type {
  GrammarCatalogLocale,
  GrammarChapterLocale,
  GrammarLang,
  GrammarSectionLocaleMap,
  GrammarSupportLang,
} from './types'

type CatalogImporter = () => Promise<{ default: GrammarCatalogLocale }>
type SectionLocaleImporter = () => Promise<{ default: GrammarSectionLocaleMap }>

const CATALOG_IMPORTERS: Record<GrammarSupportLang, CatalogImporter> = {
  ja: () => import('../locales/ja/catalog.json'),
  ne: () => import('../locales/ne/catalog.json'),
  zh: () => import('../locales/zh/catalog.json'),
  ko: () => import('../locales/ko/catalog.json'),
}

const SECTION_IMPORTERS: Record<GrammarSupportLang, Record<number, SectionLocaleImporter>> = {
  ja: {
    1: () => import('../locales/ja/section01.json'),
    2: () => import('../locales/ja/section02.json'),
    3: () => import('../locales/ja/section03.json'),
    4: () => import('../locales/ja/section04.json'),
    5: () => import('../locales/ja/section05.json'),
    6: () => import('../locales/ja/section06.json'),
    7: () => import('../locales/ja/section07.json'),
    8: () => import('../locales/ja/section08.json'),
    9: () => import('../locales/ja/section09.json'),
    10: () => import('../locales/ja/section10.json'),
    11: () => import('../locales/ja/section11.json'),
    12: () => import('../locales/ja/section12.json'),
  },
  ne: {
    1: () => import('../locales/ne/section01.json'),
    2: () => import('../locales/ne/section02.json'),
    3: () => import('../locales/ne/section03.json'),
    4: () => import('../locales/ne/section04.json'),
    5: () => import('../locales/ne/section05.json'),
    6: () => import('../locales/ne/section06.json'),
    7: () => import('../locales/ne/section07.json'),
    8: () => import('../locales/ne/section08.json'),
    9: () => import('../locales/ne/section09.json'),
    10: () => import('../locales/ne/section10.json'),
    11: () => import('../locales/ne/section11.json'),
    12: () => import('../locales/ne/section12.json'),
  },
  zh: {
    1: () => import('../locales/zh/section01.json'),
    2: () => import('../locales/zh/section02.json'),
    3: () => import('../locales/zh/section03.json'),
    4: () => import('../locales/zh/section04.json'),
    5: () => import('../locales/zh/section05.json'),
    6: () => import('../locales/zh/section06.json'),
    7: () => import('../locales/zh/section07.json'),
    8: () => import('../locales/zh/section08.json'),
    9: () => import('../locales/zh/section09.json'),
    10: () => import('../locales/zh/section10.json'),
    11: () => import('../locales/zh/section11.json'),
    12: () => import('../locales/zh/section12.json'),
  },
  ko: {
    1: () => import('../locales/ko/section01.json'),
    2: () => import('../locales/ko/section02.json'),
    3: () => import('../locales/ko/section03.json'),
    4: () => import('../locales/ko/section04.json'),
    5: () => import('../locales/ko/section05.json'),
    6: () => import('../locales/ko/section06.json'),
    7: () => import('../locales/ko/section07.json'),
    8: () => import('../locales/ko/section08.json'),
    9: () => import('../locales/ko/section09.json'),
    10: () => import('../locales/ko/section10.json'),
    11: () => import('../locales/ko/section11.json'),
    12: () => import('../locales/ko/section12.json'),
  },
}

const catalogCache = new Map<GrammarSupportLang, GrammarCatalogLocale>()
const catalogInflight = new Map<GrammarSupportLang, Promise<GrammarCatalogLocale | null>>()
const sectionCache = new Map<string, GrammarSectionLocaleMap>()
const sectionInflight = new Map<string, Promise<GrammarSectionLocaleMap>>()

export async function loadGrammarCatalogLocale(
  lang: GrammarLang,
): Promise<GrammarCatalogLocale | null> {
  if (lang === 'en') return null
  const cached = catalogCache.get(lang)
  if (cached) return cached
  const inflight = catalogInflight.get(lang)
  if (inflight) return inflight

  const p = CATALOG_IMPORTERS[lang]()
    .then((mod) => {
      const data = (mod?.default ?? mod) as GrammarCatalogLocale
      catalogCache.set(lang, data)
      catalogInflight.delete(lang)
      return data
    })
    .catch(() => {
      catalogInflight.delete(lang)
      return null
    })
  catalogInflight.set(lang, p)
  return p
}

export async function loadGrammarSectionLocale(
  lang: GrammarLang,
  sectionId: number,
): Promise<GrammarSectionLocaleMap> {
  if (lang === 'en') return {}
  const key = `${lang}:${sectionId}`
  const cached = sectionCache.get(key)
  if (cached) return cached
  const inflight = sectionInflight.get(key)
  if (inflight) return inflight

  const importer = SECTION_IMPORTERS[lang]?.[sectionId]
  if (!importer) return {}

  const p = importer()
    .then((mod) => {
      const data = (mod?.default ?? mod ?? {}) as GrammarSectionLocaleMap
      sectionCache.set(key, data)
      sectionInflight.delete(key)
      return data
    })
    .catch(() => {
      sectionInflight.delete(key)
      return {} as GrammarSectionLocaleMap
    })
  sectionInflight.set(key, p)
  return p
}

export function getCachedGrammarChapterLocale(
  lang: GrammarLang,
  chapterId: string | undefined,
  sectionId: number | undefined,
): GrammarChapterLocale | null {
  if (lang === 'en' || !chapterId || !sectionId) return null
  return sectionCache.get(`${lang}:${sectionId}`)?.[chapterId] ?? null
}

export function useGrammarCatalogLocale(lang: GrammarLang): GrammarCatalogLocale | null {
  const [catalog, setCatalog] = useState<GrammarCatalogLocale | null>(() =>
    lang === 'en' ? null : (catalogCache.get(lang) ?? null),
  )

  useEffect(() => {
    if (lang === 'en') {
      setCatalog(null)
      return undefined
    }
    const cached = catalogCache.get(lang)
    if (cached) {
      setCatalog(cached)
      return undefined
    }
    let alive = true
    loadGrammarCatalogLocale(lang).then((loaded) => {
      if (alive) setCatalog(loaded)
    })
    return () => {
      alive = false
    }
  }, [lang])

  return catalog
}

export function useGrammarChapterLocale(
  lang: GrammarLang,
  chapterId: string | undefined,
  sectionId: number | undefined,
): GrammarChapterLocale | null {
  const [chapterLocale, setChapterLocale] = useState<GrammarChapterLocale | null>(() =>
    getCachedGrammarChapterLocale(lang, chapterId, sectionId),
  )

  useEffect(() => {
    if (lang === 'en' || !chapterId || !sectionId) {
      setChapterLocale(null)
      return undefined
    }
    const cached = getCachedGrammarChapterLocale(lang, chapterId, sectionId)
    setChapterLocale(cached)
    let alive = true
    loadGrammarSectionLocale(lang, sectionId).then((secMap) => {
      if (!alive) return
      setChapterLocale(secMap[chapterId] ?? null)

      // Quietly prefetch next section when approaching a section boundary
      const idx = GRAMMAR_CHAPTERS.findIndex((c) => c.id === chapterId)
      const next = idx >= 0 ? GRAMMAR_CHAPTERS[idx + 1] : null
      if (next && next.sectionId !== sectionId) {
        void loadGrammarSectionLocale(lang, next.sectionId)
      }
    })
    return () => {
      alive = false
    }
  }, [lang, chapterId, sectionId])

  return chapterLocale
}
