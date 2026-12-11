import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import {
  WRITING_DRAFT_PREFIX,
  WRITING_DRAFT_LIMIT,
  readWritingDraft,
  saveWritingDraft,
  listWritingDraftIds,
  writingWordCount,
  readWorksheetNotes,
  saveWorksheetNotes,
  readWritingStyle,
  saveWritingStyle,
  readSnapshots,
  saveSnapshot,
  deleteSnapshot,
  listFreewrites,
  createFreewrite,
  renameFreewrite,
  deleteFreewrite,
  exportWritingBundle,
  importWritingBundle,
} from './writingDrafts.js'
import {
  WRITING_STYLES,
  WRITING_CATEGORIES,
  WRITING_PROMPT_INDEX,
  ALL_PROMPT_IDS,
  getCategoryById,
  getSubcategoryById,
  getPromptMeta,
  getPromptsByBatch,
} from './writing/prompts/taxonomy.js'
import { preloadAllBatches, loadPromptDetail, clearBatchCache } from './writing/prompts/loader.js'
import { computeWordDiff, summarizeDiff } from './writing/textDiff.js'
import { analyzeExpressiveDraft, VOICE_REFLECTION_DIMENSIONS } from './writing/expressiveDiagnostics.js'
import {
  EXPRESSION_LITERARY_EXCERPTS,
  CREATIVE_LITERARY_EXCERPTS,
  WRITING_VIDEO_REGISTRY,
  getLiteraryExcerpt,
  getWritingVideo,
} from './writing/verifiedSources.js'
import { EXPRESSION_ARCS, EXPRESSION_LESSONS, EMOTIONAL_GRANULARITY_MATRICES } from './writing/expression/expressionData.js'
import { CREATIVE_MODULES, CREATIVE_LESSONS } from './writing/creative/creativeData.js'
import { CREATIVE_WORKSHOPS, getWorkshopStageDraftId } from './writing/workshops/workshopsData.js'
import { parseRoute } from './learning.js'

const legacyArchive = JSON.parse(fs.readFileSync(new URL('./writingPrompts.json', import.meta.url), 'utf8'))

function memoryStorage() {
  const entries = new Map()
  return {
    getItem: (key) => (entries.has(key) ? entries.get(key) : null),
    setItem: (key, value) => {
      entries.set(key, String(value))
    },
    removeItem: (key) => {
      entries.delete(key)
    },
    get size() {
      return entries.size
    },
  }
}

test('Writing Lab preserves 100% of all 215 original prompts and adds 44 curated expansion prompts (259 total)', () => {
  assert.equal(legacyArchive.prompts.length, 215)
  assert.equal(WRITING_STYLES.length, 11)
  assert.equal(WRITING_CATEGORIES.length, 13)
  assert.equal(WRITING_PROMPT_INDEX.length, 259)
  assert.equal(new Set(ALL_PROMPT_IDS).size, 259)

  // Every single original legacy prompt ID must survive intact
  for (const oldPrompt of legacyArchive.prompts) {
    const preserved = getPromptMeta(oldPrompt.id)
    assert.ok(preserved, `Missing legacy prompt ID ${oldPrompt.id}`)
    assert.ok(getCategoryById(preserved.category), `${oldPrompt.id} invalid category`)
    assert.ok(getSubcategoryById(preserved.subcategory), `${oldPrompt.id} invalid subcategory`)
    assert.ok(preserved.title.length > 3 && preserved.jaTitle.length > 1, `${oldPrompt.id} missing title`)
    assert.ok(preserved.prompt.length > 12, `${oldPrompt.id} missing prompt`)
  }

  // Batch distribution sums cleanly to 259
  const counts = [1, 2, 3, 4, 5, 6, 7, 8].map((b) => getPromptsByBatch(b).length)
  assert.deepEqual(counts, [34, 38, 38, 25, 27, 36, 36, 25])
  assert.equal(counts.reduce((a, b) => a + b, 0), 259)
})

test('all 8 lazy prompt batches load cleanly and give every prompt individualized lexicon, worksheet, and 3 samples', async () => {
  clearBatchCache()
  const all = await preloadAllBatches()
  assert.equal(Object.keys(all).length, 259)

  const detail = await loadPromptDetail('c03-001')
  assert.ok(detail && detail.id === 'c03-001' && detail.lexicon.groups.length >= 3)

  for (const meta of WRITING_PROMPT_INDEX) {
    const item = all[meta.id]
    assert.ok(item, `Missing enriched batch entry for ${meta.id}`)
    assert.ok(item.intro?.length > 15 && item.jaIntro?.length > 5, `${meta.id} missing intro`)
    assert.ok(Array.isArray(item.lexicon?.groups) && item.lexicon.groups.length >= 3, `${meta.id} needs >=3 lexicon groups`)
    const totalLex = item.lexicon.groups.reduce((sum, g) => sum + (g.items?.length || 0), 0)
    assert.ok(totalLex >= 12, `${meta.id} needs >=12 lexicon items, got ${totalLex}`)
    assert.ok(Array.isArray(item.lexicon?.patterns) && item.lexicon.patterns.length >= 2, `${meta.id} needs >=2 patterns`)
    assert.ok(Array.isArray(item.lexicon?.distinctions) && item.lexicon.distinctions.length >= 1, `${meta.id} needs >=1 distinction`)
    assert.ok(Array.isArray(item.worksheet?.steps) && item.worksheet.steps.length === 4, `${meta.id} needs 4 worksheet steps`)
    assert.ok(Array.isArray(item.samples) && item.samples.length === 3, `${meta.id} needs 3 samples`)
    assert.deepEqual(
      item.samples.map((s) => s.depth),
      ['Foundational', 'Developing', 'Advanced'],
      `${meta.id} sample depths`,
    )
    if (meta.hasCorrespondenceGuide) {
      assert.ok(item.correspondenceGuide?.moves?.length >= 3, `${meta.id} missing correspondenceGuide`)
    }
  }
})

test('Art of Expression, Creative Writing, Longitudinal Workshops, and Verified Sources are complete and cross-linked', () => {
  assert.equal(EXPRESSION_ARCS.length, 5)
  assert.equal(EXPRESSION_LESSONS.length, 15)
  assert.equal(EMOTIONAL_GRANULARITY_MATRICES.length, 6)
  for (const lesson of EXPRESSION_LESSONS) {
    for (const eid of lesson.excerptIds || []) assert.ok(getLiteraryExcerpt(eid), `Expression ${lesson.id} bad excerpt ${eid}`)
    for (const vid of lesson.videoIds || []) assert.ok(getWritingVideo(vid), `Expression ${lesson.id} bad video ${vid}`)
    for (const pid of lesson.linkedPromptIds || []) assert.ok(getPromptMeta(pid), `Expression ${lesson.id} bad prompt ${pid}`)
    assert.ok(lesson.exercise?.workedModels?.length >= 2, `Expression ${lesson.id} needs >=2 worked models`)
  }

  assert.equal(CREATIVE_MODULES.length, 6)
  assert.equal(CREATIVE_LESSONS.length, 20)
  for (const lesson of CREATIVE_LESSONS) {
    for (const eid of lesson.excerptIds || []) assert.ok(getLiteraryExcerpt(eid), `Creative ${lesson.id} bad excerpt ${eid}`)
    for (const vid of lesson.videoIds || []) assert.ok(getWritingVideo(vid), `Creative ${lesson.id} bad video ${vid}`)
    for (const pid of lesson.linkedPromptIds || []) assert.ok(getPromptMeta(pid), `Creative ${lesson.id} bad prompt ${pid}`)
    assert.ok(lesson.principles?.antiDogma?.length > 20, `Creative ${lesson.id} missing antiDogma guardrail`)
    assert.ok(lesson.exercise?.workedModels?.length >= 2, `Creative ${lesson.id} needs >=2 worked models`)
  }

  assert.equal(EXPRESSION_LITERARY_EXCERPTS.length, 8)
  assert.equal(CREATIVE_LITERARY_EXCERPTS.length, 16)
  assert.equal(WRITING_VIDEO_REGISTRY.length, 17)
  for (const v of WRITING_VIDEO_REGISTRY) {
    assert.match(v.videoId, /^[A-Za-z0-9_-]{11}$/)
    assert.ok(v.endSec > v.startSec, `Video ${v.id} invalid timestamp bounds`)
  }

  assert.equal(CREATIVE_WORKSHOPS.length, 3)
  assert.deepEqual(
    CREATIVE_WORKSHOPS.map((w) => w.stages.length),
    [9, 9, 6],
  )
})

test('writing drafts, snapshots, worksheets, freewrites, and backup bundles persist safely and reject bad keys', () => {
  const store = memoryStorage()
  const first = 'c01-001'
  const second = 'c12-003'
  const expanded = 'x07-001'
  const expId = 'exp-04'
  const crvId = 'crv-08'
  const cwId = getWorkshopStageDraftId('short-story', 's1')

  assert.equal(readWritingDraft(store, first), '')
  assert.equal(saveWritingDraft(store, first, 'My own introduction.'), true)
  assert.equal(saveWritingDraft(store, second, 'Dear friend,'), true)
  assert.equal(saveWritingDraft(store, expanded, 'Rain taps on the tin awning.'), true)
  assert.equal(saveWritingDraft(store, expId, 'Wistful rather than nostalgic.'), true)
  assert.equal(saveWritingDraft(store, crvId, 'Level 4 psychic distance draft.'), true)
  assert.equal(saveWritingDraft(store, cwId, 'A locksmith who forgets his own door.'), true)

  assert.equal(readWritingDraft(store, first), 'My own introduction.')
  assert.equal(readWritingDraft(store, second), 'Dear friend,')
  assert.deepEqual([...listWritingDraftIds(store, [first, second, expanded])], [first, second, expanded])

  assert.equal(saveWritingDraft(store, first, ''), true)
  assert.equal(readWritingDraft(store, first), '')
  assert.equal(store.getItem(WRITING_DRAFT_PREFIX + first), null)

  // Snapshots, worksheets, styles, and freewrites
  assert.equal(saveWorksheetNotes(store, second, { w1: 'Opening warmth' }), true)
  assert.equal(readWorksheetNotes(store, second).w1, 'Opening warmth')
  assert.equal(saveWritingStyle(store, second, 'Personal'), true)
  assert.equal(readWritingStyle(store, second), 'Personal')

  const snap = saveSnapshot(store, second, 'Dear friend, first draft.', 'Draft 1')
  assert.ok(snap)
  assert.equal(readSnapshots(store, second).length, 1)
  deleteSnapshot(store, second, snap.id)
  assert.equal(readSnapshots(store, second).length, 0)

  const fw = createFreewrite(store, 'Late Night Train')
  assert.ok(fw && fw.id.startsWith('free-'))
  assert.equal(listFreewrites(store).length, 1)
  renameFreewrite(store, fw.id, 'Midnight Local')
  assert.equal(listFreewrites(store)[0].title, 'Midnight Local')
  assert.equal(saveWritingDraft(store, fw.id, 'Fluorescent lights hummed above the vinyl seats.'), true)

  // Export & import bundle into a fresh storage
  const bundleJson = exportWritingBundle(store, [second, expanded])
  const fresh = memoryStorage()
  const imported = importWritingBundle(fresh, bundleJson)
  assert.equal(imported.ok, true)
  assert.equal(readWritingDraft(fresh, second), 'Dear friend,')
  assert.equal(readWritingDraft(fresh, fw.id), 'Fluorescent lights hummed above the vinyl seats.')

  deleteFreewrite(store, fw.id)
  assert.equal(listFreewrites(store).length, 0)

  // Rejection of bad keys, oversized drafts, and unavailable storage
  assert.equal(saveWritingDraft(store, '__proto__', 'invalid'), false)
  assert.equal(saveWritingDraft(store, 'c20-001', 'invalid'), false)
  assert.equal(saveWritingDraft(store, 'c01-001', 'a'.repeat(WRITING_DRAFT_LIMIT + 1)), false)
  assert.equal(writingWordCount(''), 0)
  assert.equal(writingWordCount('One  two\nthree'), 3)

  const unavailable = {
    getItem: () => {
      throw Error('private mode')
    },
    setItem: () => {
      throw Error('quota')
    },
    removeItem: () => {
      throw Error('private mode')
    },
  }
  assert.equal(readWritingDraft(unavailable, 'c01-001'), '')
  assert.equal(saveWritingDraft(unavailable, 'c01-001', 'hello'), false)
  assert.deepEqual([...listWritingDraftIds(unavailable, ['c01-001'])], [])
})

test('word diff, expressive craft diagnostics, and Writing hash routes work cleanly', () => {
  const diff = computeWordDiff('The cold wind blew across the harbor.', 'The salt wind swept across the quiet harbor.')
  const summary = summarizeDiff(diff)
  assert.ok(summary.addedWords >= 2 && summary.removedWords >= 2 && summary.unchangedWords >= 4)

  const diag = analyzeExpressiveDraft(
    'At the end of the day, we delve into this very rich tapestry. Cold rain smelled like wet iron against my cheek.',
    { promptText: 'Describe a rainy day' },
  )
  assert.equal(VOICE_REFLECTION_DIMENSIONS.length, 6)
  assert.ok(diag.clicheHits.length >= 1)
  assert.ok(diag.inflationHits.length >= 2)
  assert.ok(diag.sensoryAnchors.total >= 2)

  assert.deepEqual(parseRoute('#/application/writing'), {
    path: '/application/writing',
    page: 'application',
    id: 'writing',
    section: 'home',
  })
  assert.deepEqual(parseRoute('#/application/writing/lab?cat=t03&prompt=c03-001'), {
    path: '/application/writing/lab?cat=t03&prompt=c03-001',
    page: 'application',
    id: 'writing',
    section: 'lab',
    cat: 't03',
    prompt: 'c03-001',
  })
  assert.deepEqual(parseRoute('#/application/writing/expression/04/study'), {
    path: '/application/writing/expression/04/study',
    page: 'application',
    id: 'writing',
    section: 'expression',
    lesson: '04',
    mode: 'study',
  })
  assert.deepEqual(parseRoute('#/application/writing/creative/08/practice'), {
    path: '/application/writing/creative/08/practice',
    page: 'application',
    id: 'writing',
    section: 'creative',
    lesson: '08',
    mode: 'practice',
  })
  assert.deepEqual(parseRoute('#/application/writing/workshops?project=novel&stage=3'), {
    path: '/application/writing/workshops?project=novel&stage=3',
    page: 'application',
    id: 'writing',
    section: 'workshops',
    project: 'novel',
    stage: '3',
  })
  assert.deepEqual(parseRoute('#/application/writing/portfolio?stream=freewrite'), {
    path: '/application/writing/portfolio?stream=freewrite',
    page: 'application',
    id: 'writing',
    section: 'portfolio',
    stream: 'freewrite',
  })
})

test('redesigned Writing source files contain zero em dashes', () => {
  const root = path.resolve(import.meta.dirname)
  const collect = (dir) => {
    const out = []
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) out.push(...collect(full))
      else if (/\.(?:js|jsx|css)$/.test(entry.name)) out.push(full)
    }
    return out
  }
  const files = [
    path.join(root, 'WritingStudio.jsx'),
    path.join(root, 'writingDrafts.js'),
    ...collect(path.join(root, 'writing')),
  ]
  for (const file of files) {
    const content = fs.readFileSync(file, 'utf8')
    assert.equal(content.includes('\u2014'), false, `Em dash found in ${path.relative(root, file)}`)
  }
})
