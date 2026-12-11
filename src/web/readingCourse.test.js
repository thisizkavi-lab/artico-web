import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ELEMENTARY_BANDS, ELEMENTARY_CULTURES, ELEMENTARY_STORIES, ELEMENTARY_STORY_BY_ID } from './reading/data/elementaryIndex.js'
import { INTERMEDIATE_ITEMS, INTERMEDIATE_BY_ID } from './reading/data/intermediateData.js'
import { ADVANCED_SHELVES, ADVANCED_WORKS, ADVANCED_BY_ID } from './reading/data/advancedData.js'
import { parseRoute, visit, emptyLearning } from './learning.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')

test('Elementary stage covers all 7 cumulative bands, all 5 cultural traditions, and valid PNG plates', () => {
  assert.equal(ELEMENTARY_BANDS.length, 7)
  assert.deepEqual(
    ELEMENTARY_BANDS.map((b) => b.band),
    [100, 300, 500, 1000, 2000, 3000, 5000],
  )
  assert.ok(ELEMENTARY_STORIES.length >= 14)
  assert.equal(new Set(ELEMENTARY_STORIES.map((s) => s.id)).size, ELEMENTARY_STORIES.length)

  // Every required cultural tradition is authentically represented
  const cultures = new Set(ELEMENTARY_STORIES.map((s) => s.culture))
  for (const required of ['english', 'nepalese', 'japanese', 'korean', 'chinese']) {
    assert.ok(cultures.has(required), `missing cultural tradition: ${required}`)
  }
  assert.equal(ELEMENTARY_CULTURES.length, 6)

  // Every vocabulary band has at least 2 stories and every PNG plate exists on disk
  for (const { band } of ELEMENTARY_BANDS) {
    const inBand = ELEMENTARY_STORIES.filter((s) => s.band === band)
    assert.ok(inBand.length >= 2, `band ${band} should have at least 2 stories`)
  }
  for (const story of ELEMENTARY_STORIES) {
    assert.equal(ELEMENTARY_STORY_BY_ID[story.id], story)
    assert.ok(fs.existsSync(path.join(ROOT, 'public', story.cover)), `missing cover: ${story.cover}`)
    assert.ok(story.pages.length >= 3)
    for (const page of story.pages) {
      assert.ok(page.paragraphs.length >= 1)
      if (page.image) {
        assert.ok(fs.existsSync(path.join(ROOT, 'public', page.image)), `missing page image: ${page.image}`)
      }
    }
    assert.ok(Object.keys(story.glossary).length >= 6)
    assert.ok(story.reflection.questions.length >= 2)
  }
})

test('Intermediate stage spans all 4 tiers and valid format-native assets including illustrated memes', () => {
  assert.ok(INTERMEDIATE_ITEMS.length >= 14)
  assert.equal(new Set(INTERMEDIATE_ITEMS.map((i) => i.id)).size, INTERMEDIATE_ITEMS.length)
  for (const tier of [1, 2, 3, 4]) {
    assert.ok(INTERMEDIATE_ITEMS.filter((i) => i.tier === tier).length >= 3, `tier ${tier}`)
  }
  const memeItem = INTERMEDIATE_BY_ID['meme-formats']
  assert.ok(memeItem && memeItem.content.formats.length >= 4)
  for (const fmt of memeItem.content.formats) {
    assert.ok(fs.existsSync(path.join(ROOT, 'public', fmt.image)), `missing meme art: ${fmt.image}`)
    assert.ok(fmt.variations.length >= 2)
  }
  for (const item of INTERMEDIATE_ITEMS) {
    assert.equal(INTERMEDIATE_BY_ID[item.id], item)
    assert.ok(item.questions.length >= 2)
  }
})

test('Advanced stage covers literature, philosophy, science/technical, and society shelves', () => {
  assert.equal(ADVANCED_SHELVES.length, 4)
  assert.ok(ADVANCED_WORKS.length >= 9)
  assert.equal(new Set(ADVANCED_WORKS.map((w) => w.id)).size, ADVANCED_WORKS.length)
  for (const shelf of ADVANCED_SHELVES) {
    assert.ok(ADVANCED_WORKS.filter((w) => w.shelf === shelf.id).length >= 2, `shelf ${shelf.id}`)
  }
  for (const work of ADVANCED_WORKS) {
    assert.equal(ADVANCED_BY_ID[work.id], work)
    assert.ok(work.sections.length >= 1)
    assert.ok(work.inquiry.length >= 1)
  }
})

test('New three-stage and legacy Reading deep links resolve cleanly and reject invalid paths', () => {
  const elem = parseRoute('#/application/reading/elementary/lion-and-mouse')
  assert.equal(elem.page, 'application')
  assert.equal(elem.id, 'reading')
  assert.equal(elem.stage, 'elementary')
  assert.equal(elem.text, 'lion-and-mouse')
  assert.equal(visit({ ...emptyLearning }, elem.path).last, '/application/reading/elementary/lion-and-mouse')

  const inter = parseRoute('#/application/reading/intermediate/meme-formats')
  assert.equal(inter.stage, 'intermediate')
  assert.equal(inter.text, 'meme-formats')

  const adv = parseRoute('#/application/reading/advanced/story-of-an-hour')
  assert.equal(adv.stage, 'advanced')
  assert.equal(adv.text, 'story-of-an-hour')

  for (const mode of ['study', 'practice']) {
    const legacy = parseRoute('#/application/reading/stories/' + mode + '?text=future-letter')
    assert.equal(legacy.page, 'application')
    assert.equal(legacy.collection, 'stories')
    assert.equal(legacy.view, mode)
    const state = visit({ ...emptyLearning }, legacy.path)
    assert.equal(state.last, legacy.path)
    if (mode === 'practice') assert.equal(state.lastPractice, legacy.path)
  }

  assert.equal(parseRoute('#/application/reading/unknown/practice').path, '/courses?application')
  assert.equal(parseRoute('#/application/reading/short/study?text=bad%2Fpath').text, undefined)
  assert.equal(parseRoute('#/application/reading/short/study/extra').path, '/application/reading')
})
