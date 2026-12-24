// Reactive 5-language locale loader for Business English.
// Lazily loads only the active non-English locale pack (ja / ko / zh / ne) on demand.

import { useEffect, useState } from 'react'
import { useLanguage } from '../../Language'
import type { BusinessLang, BusinessLocalePack } from './types'
import { BUSINESS_UI, normalizeBusinessLang, type BusinessUiCopy } from './ui'

const PACK_CACHE: Partial<Record<Exclude<BusinessLang, 'en'>, BusinessLocalePack>> = {}

const LOADERS: Record<Exclude<BusinessLang, 'en'>, () => Promise<{ default: BusinessLocalePack }>> = {
  ja: () => import('./ja.json') as unknown as Promise<{ default: BusinessLocalePack }>,
  ko: () => import('./ko.json') as unknown as Promise<{ default: BusinessLocalePack }>,
  zh: () => import('./zh.json') as unknown as Promise<{ default: BusinessLocalePack }>,
  ne: () => import('./ne.json') as unknown as Promise<{ default: BusinessLocalePack }>,
}

export async function loadBusinessLocalePack(lang: BusinessLang): Promise<BusinessLocalePack | null> {
  if (lang === 'en') return null
  if (PACK_CACHE[lang]) return PACK_CACHE[lang] ?? null
  try {
    const mod = await LOADERS[lang]()
    const pack = mod?.default ?? null
    if (pack) PACK_CACHE[lang] = pack
    return pack
  } catch {
    return null
  }
}

export interface UseBusinessLocaleResult {
  lang: BusinessLang
  ui: BusinessUiCopy
  pack: BusinessLocalePack | null
}

export function useBusinessLocale(): UseBusinessLocaleResult {
  const { activeLanguage } = useLanguage()
  const lang = normalizeBusinessLang(activeLanguage)
  const [pack, setPack] = useState<BusinessLocalePack | null>(() =>
    lang === 'en' ? null : (PACK_CACHE[lang] ?? null),
  )

  useEffect(() => {
    if (lang === 'en') {
      setPack(null)
      return undefined
    }
    if (PACK_CACHE[lang]) {
      setPack(PACK_CACHE[lang] ?? null)
      return undefined
    }
    let cancelled = false
    void loadBusinessLocalePack(lang).then((loaded) => {
      if (!cancelled) setPack(loaded)
    })
    return () => {
      cancelled = true
    }
  }, [lang])

  return {
    lang,
    ui: BUSINESS_UI[lang],
    pack,
  }
}
