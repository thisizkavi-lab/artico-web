import { useEffect, useState } from 'react'
import { normalizeIeltsLang, type IeltsLang } from './ui'

export interface IeltsReasonLocaleMap {
  /** Keyed by `${skill}:${paperTitle}:${qNum}` -> translated rationale */
  reasons: Record<string, string>
  /** Keyed by `${skill}:${paperTitle}:${qNum}` -> translated paraphrase bridge */
  bridges?: Record<string, string>
}

const localeModules = import.meta.glob('../locales/*/explanations.json')
const cache = new Map<IeltsLang, IeltsReasonLocaleMap | null>()

export async function loadIeltsReasonLocale(lang: IeltsLang): Promise<IeltsReasonLocaleMap | null> {
  if (lang === 'en') return null
  if (cache.has(lang)) return cache.get(lang) || null
  const key = `../locales/${lang}/explanations.json`
  const loader = localeModules[key]
  if (!loader) return null
  try {
    const mod: any = await loader()
    const data = (mod?.default || mod) as IeltsReasonLocaleMap
    cache.set(lang, data)
    return data
  } catch {
    cache.set(lang, null)
    return null
  }
}

export function useIeltsReasonLocale(rawLang: string | null | undefined): IeltsReasonLocaleMap | null {
  const lang = normalizeIeltsLang(rawLang)
  const [data, setData] = useState<IeltsReasonLocaleMap | null>(() => (lang === 'en' ? null : cache.get(lang) || null))

  useEffect(() => {
    if (lang === 'en') {
      setData(null)
      return
    }
    let alive = true
    loadIeltsReasonLocale(lang).then((loaded) => {
      if (alive) setData(loaded)
    })
    return () => {
      alive = false
    }
  }, [lang])

  return data
}
