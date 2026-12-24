// Lazy section loader for Artico Essential Grammar (12 code-split section chunks).
// Keeps the main bundle light while prefetching neighboring sections seamlessly.

import type { GrammarChapter } from './types.ts'
import { getGrammarChapterMeta, GRAMMAR_CHAPTERS } from './curriculum.ts'

type SectionModule = { chapters: readonly GrammarChapter[] }
type SectionImporter = () => Promise<SectionModule>

const SECTION_IMPORTERS: Record<number, SectionImporter> = {
  1: () => import('./sections/section01.ts'),
  2: () => import('./sections/section02.ts'),
  3: () => import('./sections/section03.ts'),
  4: () => import('./sections/section04.ts'),
  5: () => import('./sections/section05.ts'),
  6: () => import('./sections/section06.ts'),
  7: () => import('./sections/section07.ts'),
  8: () => import('./sections/section08.ts'),
  9: () => import('./sections/section09.ts'),
  10: () => import('./sections/section10.ts'),
  11: () => import('./sections/section11.ts'),
  12: () => import('./sections/section12.ts'),
}

const sectionCache = new Map<number, readonly GrammarChapter[]>()
const inflight = new Map<number, Promise<readonly GrammarChapter[]>>()

export async function loadGrammarSection(sectionId: number): Promise<readonly GrammarChapter[]> {
  const cached = sectionCache.get(sectionId)
  if (cached) return cached
  const pending = inflight.get(sectionId)
  if (pending) return pending

  const importer = SECTION_IMPORTERS[sectionId]
  if (!importer) return []

  const promise = importer()
    .then((mod) => {
      const list = mod.chapters ?? []
      sectionCache.set(sectionId, list)
      inflight.delete(sectionId)
      return list
    })
    .catch((err) => {
      inflight.delete(sectionId)
      throw err
    })
  inflight.set(sectionId, promise)
  return promise
}

export function getCachedGrammarChapter(rawId?: string | null): GrammarChapter | null {
  const meta = getGrammarChapterMeta(rawId)
  if (!meta) return null
  const list = sectionCache.get(meta.sectionId)
  if (!list) return null
  return list.find((c) => c.id === meta.id) ?? null
}

export async function loadGrammarChapter(rawId?: string | null): Promise<GrammarChapter | null> {
  const meta = getGrammarChapterMeta(rawId)
  if (!meta) return null
  const list = await loadGrammarSection(meta.sectionId)
  const found = list.find((c) => c.id === meta.id) ?? null

  // Quietly prefetch next chapter's section when approaching a boundary
  const nextMeta = GRAMMAR_CHAPTERS[meta.number]
  if (nextMeta && nextMeta.sectionId !== meta.sectionId && !sectionCache.has(nextMeta.sectionId)) {
    void loadGrammarSection(nextMeta.sectionId).catch(() => {})
  }
  return found
}
