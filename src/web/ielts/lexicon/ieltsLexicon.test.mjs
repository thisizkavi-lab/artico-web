import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..')
const LEXICON_DIR = path.resolve(import.meta.dirname)
const CHAPTERS_DIR = path.join(LEXICON_DIR, 'chapters')
const LOCALES_DIR = path.join(LEXICON_DIR, 'locales')
const PUBLIC_DIR = path.join(REPO_ROOT, 'public')

const catalog = JSON.parse(fs.readFileSync(path.join(LEXICON_DIR, 'catalog.json'), 'utf8'))
const entries = JSON.parse(fs.readFileSync(path.join(LEXICON_DIR, 'entries.json'), 'utf8'))
const cuesManifest = JSON.parse(fs.readFileSync(path.join(LEXICON_DIR, 'audio/cues.json'), 'utf8'))

const LOCALES = [
  ['ja', /[\u3040-\u30ff\u3400-\u9fff]/],
  ['ne', /[\u0900-\u097f]/],
  ['zh', /[\u4e00-\u9fff]/],
  ['ko', /[\uac00-\ud7af]/],
]

test('All curated IELTS Lexicon entries are intact, chapter-mapped, track-tagged, and dash-free', () => {
  assert.equal(entries.length, catalog.totalEntries)
  assert.ok(entries.length >= 2300)
  assert.equal(catalog.domains.length, 6)
  assert.equal(catalog.chapters.length, 24)

  const chapterIds = new Set(catalog.chapters.map((c) => c.id))
  const seenIds = new Set()
  for (const e of entries) {
    assert.ok(!seenIds.has(e.id), `Duplicate entry id ${e.id}`)
    seenIds.add(e.id)
    assert.ok(chapterIds.has(e.chapterId), `Invalid chapterId ${e.chapterId} on ${e.id}`)
    assert.ok([1, 2, 3].includes(e.tier), `Invalid tier on ${e.id}`)
    assert.ok(['shared', 'academic', 'gt'].includes(e.track), `Invalid track on ${e.id}`)
    assert.ok(e.term && e.meaning && e.watchFor && e.example, `Missing EN field on ${e.id}`)
  }

  const rawEntries = fs.readFileSync(path.join(LEXICON_DIR, 'entries.json'), 'utf8')
  assert.ok(!rawEntries.includes('\u2014') && !rawEntries.includes('\u2013'), 'Found em/en dash in entries.json')
})

test('All 24 IELTS chapters pass structural, visual, micro-scene, worksheet, and zero-dash checks', () => {
  for (const chMeta of catalog.chapters) {
    const chFile = path.join(CHAPTERS_DIR, `ch-${chMeta.id}.json`)
    assert.ok(fs.existsSync(chFile), `Missing ${chFile}`)
    const raw = fs.readFileSync(chFile, 'utf8')
    assert.ok(!raw.includes('\u2014') && !raw.includes('\u2013'), `Em/en dash in ch-${chMeta.id}.json`)
    const ch = JSON.parse(raw)

    const checkTokensSpacing = (arr, ctx) => {
      for (let i = 1; i < arr.length; i += 1) {
        const prev = arr[i - 1].text || ''
        const curr = arr[i].text || ''
        assert.ok(
          !(/[A-Za-z0-9]$/.test(prev) && /^[A-Za-z0-9]/.test(curr)),
          `Missing space between "${prev}" and "${curr}" in ${ctx}`,
        )
      }
    }

    assert.equal(ch.id, chMeta.id)
    assert.equal(ch.cards.length, 5, `ch-${chMeta.id} must have 5 cards`)
    for (const card of ch.cards) {
      assert.equal(card.decision.choices.length, 2)
      assert.equal(card.decision.choices.filter((c) => c.isCorrect).length, 1)
      assert.equal(card.heroes.length, 2)
      card.heroes.forEach((h, hi) => checkTokensSpacing(h.parts, `ch-${chMeta.id} ${card.id} hero ${hi}`))
      checkTokensSpacing(card.note.parts, `ch-${chMeta.id} ${card.id} note`)
      ;(card.dialogue || []).forEach((d, di) => checkTokensSpacing(d.parts, `ch-${chMeta.id} ${card.id} dialogue ${di}`))
      if (card.notice) checkTokensSpacing(card.notice.parts, `ch-${chMeta.id} ${card.id} notice`)

      const vk = card.visual.kind
      if (vk === 'pipeline') {
        assert.ok(card.visual.steps.length >= 3 && card.visual.steps.length <= 4)
      } else if (vk === 'timeline') {
        assert.equal(card.visual.rows.length, 2)
      } else if (vk === 'table') {
        assert.equal(card.visual.headers.length, 3)
        assert.ok(card.visual.rows.length >= 2 && card.visual.rows.length <= 4)
      } else if (vk === 'chart') {
        assert.ok(card.visual.bars.length >= 2 && card.visual.bars.length <= 4)
        assert.ok(card.visual.takeaway)
      } else if (vk === 'evidence') {
        assert.equal(card.visual.rows.length, 2)
      } else {
        assert.fail(`Unknown visual kind "${vk}" on ch-${chMeta.id} card ${card.id}`)
      }
    }

    const usedSceneIds = new Set(
      ch.scene.paragraphs.flatMap((p) => p.filter((t) => t.entryId).map((t) => t.entryId)),
    )
    assert.ok(usedSceneIds.size >= 6, `ch-${chMeta.id} scene has fewer than 6 underlined terms`)
    for (const eid of usedSceneIds) {
      assert.ok(ch.scene.entries[eid], `ch-${chMeta.id} missing scene entry ${eid}`)
    }

    ch.scene.paragraphs.forEach((p, pi) => checkTokensSpacing(p, `ch-${chMeta.id} scene p${pi}`))
    assert.equal(ch.worksheet.slashTraps.length, 4)
    assert.equal(ch.worksheet.listenTraps.length, 2)
    ch.worksheet.listenTraps.forEach((lt, li) => checkTokensSpacing(lt.transcript, `ch-${chMeta.id} listen ${li}`))
    assert.ok(ch.worksheet.confusableCheck.options.includes(ch.worksheet.confusableCheck.correct))
    assert.equal(ch.recap.length, 5)
  }
})

test('All 4 locale packs (ja, ne, zh, ko) cover 24 chapters and all search glosses with zero dash defects', () => {
  for (const [lang, scriptRe] of LOCALES) {
    const glossFile = path.join(LOCALES_DIR, lang, 'entries-gloss.json')
    assert.ok(fs.existsSync(glossFile), `Missing ${lang} entries-gloss.json`)
    const glossRaw = fs.readFileSync(glossFile, 'utf8')
    assert.ok(!glossRaw.includes('\u2014') && !glossRaw.includes('\u2013'), `Em/en dash in ${lang} entries-gloss.json`)
    const gloss = JSON.parse(glossRaw)
    assert.equal(Object.keys(gloss).length, entries.length, `${lang} gloss entry count mismatch`)

    for (const chMeta of catalog.chapters) {
      const ch = JSON.parse(fs.readFileSync(path.join(CHAPTERS_DIR, `ch-${chMeta.id}.json`), 'utf8'))
      const locFile = path.join(LOCALES_DIR, lang, `ch-${chMeta.id}.json`)
      assert.ok(fs.existsSync(locFile), `Missing ${lang} ch-${chMeta.id}.json`)
      const raw = fs.readFileSync(locFile, 'utf8')
      assert.ok(!raw.includes('\u2014') && !raw.includes('\u2013'), `Em/en dash in ${lang} ch-${chMeta.id}.json`)
      assert.ok(scriptRe.test(raw), `Missing ${lang} script in ch-${chMeta.id}.json`)
      const loc = JSON.parse(raw)
      assert.equal(loc.cards.length, ch.cards.length)
      assert.equal(loc.worksheet.slashWhys.length, ch.worksheet.slashTraps.length)
      assert.equal(loc.worksheet.listenTraps.length, ch.worksheet.listenTraps.length)
      assert.equal(loc.recap.length, ch.recap.length)
    }
  }
})

test('All 24 chapter studio MP3 sprites and millisecond cues exist and cover every audioId', () => {
  for (const chMeta of catalog.chapters) {
    const ch = JSON.parse(fs.readFileSync(path.join(CHAPTERS_DIR, `ch-${chMeta.id}.json`), 'utf8'))
    const track = cuesManifest[chMeta.id]
    assert.ok(track, `Missing cuesManifest entry for ch-${chMeta.id}`)
    const mp3Path = path.join(PUBLIC_DIR, track.src.replace(/^\//, ''))
    assert.ok(fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 20000, `Missing/empty MP3 ${track.src}`)

    const requiredIds = new Set()
    for (const card of ch.cards) {
      requiredIds.add(card.termA.audioId)
      requiredIds.add(card.termB.audioId)
      requiredIds.add(card.decision.audioId)
      card.heroes.forEach((h) => requiredIds.add(h.audioId))
      ;(card.dialogue || []).forEach((d) => requiredIds.add(d.audioId))
    }
    ch.worksheet.listenTraps.forEach((lt) => requiredIds.add(lt.audioId))
    requiredIds.add('scene-full')
    for (const eid of Object.keys(ch.scene.entries)) {
      requiredIds.add(`scene-${eid}`)
    }

    for (const aid of requiredIds) {
      const range = track.cues[aid]
      assert.ok(Array.isArray(range) && range.length === 2 && range[1] > range[0], `Missing/invalid cue ${aid} in ch-${chMeta.id}`)
    }
  }
})
