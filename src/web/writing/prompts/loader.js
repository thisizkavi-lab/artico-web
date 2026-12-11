// Lazy code-split batch loader for Artico's 259 Writing Lab prompts.
// Each dynamic import maps to one Vite chunk (batch01.js..batch08.js) and caches in memory.

import { getPromptMeta } from './taxonomy.js'

export const BATCH_LOADERS = {
  1: () => import('./batch01.js').then(m => m.BATCH_01_PROMPTS),
  2: () => import('./batch02.js').then(m => m.BATCH_02_PROMPTS),
  3: () => import('./batch03.js').then(m => m.BATCH_03_PROMPTS),
  4: () => import('./batch04.js').then(m => m.BATCH_04_PROMPTS),
  5: () => import('./batch05.js').then(m => m.BATCH_05_PROMPTS),
  6: () => import('./batch06.js').then(m => m.BATCH_06_PROMPTS),
  7: () => import('./batch07.js').then(m => m.BATCH_07_PROMPTS),
  8: () => import('./batch08.js').then(m => m.BATCH_08_PROMPTS),
}

const batchCache = new Map()
const inFlightBatches = new Map()

/**
 * Lazily loads a single prompt detail batch (1..8) and caches it in memory.
 * Concurrent calls for the same batch share one in-flight import promise.
 */
export async function loadBatch(batchNum) {
  const num = Number(batchNum)
  const loader = BATCH_LOADERS[num]
  if (!loader) {
    throw new Error(`Unknown writing prompt batch: ${batchNum}`)
  }

  if (batchCache.has(num)) {
    return batchCache.get(num)
  }

  if (inFlightBatches.has(num)) {
    return inFlightBatches.get(num)
  }

  const pending = Promise.resolve()
    .then(() => loader())
    .then(promptsMap => {
      if (!promptsMap || typeof promptsMap !== 'object') {
        throw new Error(`Batch ${num} did not export a valid prompt map`)
      }
      batchCache.set(num, promptsMap)
      inFlightBatches.delete(num)
      return promptsMap
    })
    .catch(error => {
      inFlightBatches.delete(num)
      throw error
    })

  inFlightBatches.set(num, pending)
  return pending
}

/**
 * Loads the single batch owning `promptId` and returns the enriched detail
 * cleanly merged with its lightweight metadata from taxonomy.js.
 * Returns null if `promptId` is not in the catalog.
 */
export async function loadPromptDetail(promptId) {
  const meta = getPromptMeta(promptId)
  if (!meta) return null

  const batchMap = await loadBatch(meta.batch)
  const detail = batchMap instanceof Map ? batchMap.get(promptId) : batchMap[promptId]

  if (!detail) {
    return { ...meta }
  }

  return {
    ...meta,
    ...detail,
    id: meta.id,
    category: meta.category,
    subcategory: meta.subcategory,
    legacyCategory: meta.legacyCategory,
    title: meta.title,
    jaTitle: meta.jaTitle,
    prompt: meta.prompt,
    archetype: meta.archetype,
    batch: meta.batch,
    isExpansion: meta.isExpansion,
    hasCorrespondenceGuide: meta.hasCorrespondenceGuide,
    styles: Array.isArray(detail.styles) && detail.styles.length > 0 ? detail.styles : meta.styles,
  }
}

/**
 * Loads all 8 prompt detail batches in parallel and returns a flat map of
 * all 259 prompt details keyed by prompt ID. Intended for test suites and audits.
 */
export async function preloadAllBatches() {
  const batchNumbers = Object.keys(BATCH_LOADERS).map(Number)
  const loadedBatches = await Promise.all(batchNumbers.map(num => loadBatch(num)))
  const merged = {}
  for (const batchMap of loadedBatches) {
    if (batchMap instanceof Map) {
      for (const [id, detail] of batchMap.entries()) {
        merged[id] = detail
      }
    } else {
      Object.assign(merged, batchMap)
    }
  }
  return merged
}

/**
 * Clears cached batch maps (primarily for isolated unit tests).
 */
export function clearBatchCache() {
  batchCache.clear()
  inFlightBatches.clear()
}
