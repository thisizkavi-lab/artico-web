import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const REPO_ROOT = path.resolve(import.meta.dirname, '../../../..')
const LEXICON_DIR = path.resolve(import.meta.dirname)
const CHAPTERS_DIR = path.join(LEXICON_DIR, 'chapters')
const JA_DIR = path.join(LEXICON_DIR, 'locales/ja')
const PUBLIC_DIR = path.join(REPO_ROOT, 'public')

const catalog = JSON.parse(fs.readFileSync(path.join(LEXICON_DIR, 'catalog.json'), 'utf8'))
const entries = JSON.parse(fs.readFileSync(path.join(LEXICON_DIR, 'entries.json'), 'utf8'))
const cuesManifest = JSON.parse(fs.readFileSync(path.join(LEXICON_DIR, 'audio/cues.json'), 'utf8'))

const JA_SCRIPT_RE = /[\u3040-\u30ff\u3400-\u9fff]/
const FORBIDDEN_SCRIPT_RE = /[\uac00-\ud7a3\u0900-\u097f]/

test('All 2,132 TOEIC Lexicon entries are intact, chapter-mapped, Japanese-glossed, and dash-free', () => {
  assert.equal(entries.length, 2132)
  assert.equal(catalog.totalEntries, 2132)
  assert.equal(catalog.domains.length, 6)
  assert.equal(catalog.chapters.length, 24)

  const chapterIds = new Set(catalog.chapters.map((c) => c.id))
  const seenIds = new Set()
  for (const e of entries) {
    assert.ok(!seenIds.has(e.id), `Duplicate entry id ${e.id}`)
    seenIds.add(e.id)
    assert.ok(chapterIds.has(e.chapterId), `Invalid chapterId ${e.chapterId} on ${e.id}`)
    assert.ok([1, 2, 3].includes(e.tier), `Invalid tier on ${e.id}`)
    assert.ok(e.term && e.meaning && e.watchFor && e.example, `Missing EN field on ${e.id}`)
    assert.ok(JA_SCRIPT_RE.test(e.meaningJa), `Missing JA meaning on ${e.id}`)
    assert.ok(JA_SCRIPT_RE.test(e.watchForJa), `Missing JA watchFor on ${e.id}`)
    assert.ok(!FORBIDDEN_SCRIPT_RE.test(e.meaningJa + e.watchForJa), `Wrong script on ${e.id}`)
  }

  const rawEntries = fs.readFileSync(path.join(LEXICON_DIR, 'entries.json'), 'utf8')
  assert.ok(!rawEntries.includes('\u2014') && !rawEntries.includes('\u2013'), 'Found em/en dash in entries.json')
})

test('All 24 chapters pass structural, visual, micro-scene, worksheet, and zero-em-dash checks', () => {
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
      if (card.visual.kind === 'diptych') {
        const assetPath = path.join(PUBLIC_DIR, card.visual.src.replace(/^\//, ''))
        assert.ok(fs.existsSync(assetPath) && fs.statSync(assetPath).size > 10000, `Missing diptych asset ${card.visual.src}`)
      } else if (card.visual.kind === 'pipeline') {
        assert.ok(card.visual.steps.length >= 3 && card.visual.steps.length <= 4)
      } else if (card.visual.kind === 'timeline') {
        assert.equal(card.visual.rows.length, 2)
      } else if (card.visual.kind === 'table') {
        assert.equal(card.visual.headers.length, 3)
        assert.ok(card.visual.rows.length >= 2 && card.visual.rows.length <= 4)
      } else {
        assert.fail(`Unknown visual kind on ch-${chMeta.id} card ${card.id}`)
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

test('All 24 Japanese chapter locales match EN structure with zero dash or script defects', () => {
  for (const chMeta of catalog.chapters) {
    const ch = JSON.parse(fs.readFileSync(path.join(CHAPTERS_DIR, `ch-${chMeta.id}.json`), 'utf8'))
    const jaFile = path.join(JA_DIR, `ch-${chMeta.id}.json`)
    assert.ok(fs.existsSync(jaFile), `Missing JA locale ch-${chMeta.id}.json`)
    const raw = fs.readFileSync(jaFile, 'utf8')
    assert.ok(!raw.includes('\u2014') && !raw.includes('\u2013'), `Em/en dash in JA ch-${chMeta.id}.json`)
    assert.ok(JA_SCRIPT_RE.test(raw), `Missing Japanese script in JA ch-${chMeta.id}.json`)
    assert.ok(!FORBIDDEN_SCRIPT_RE.test(raw), `Forbidden script in JA ch-${chMeta.id}.json`)

    const ja = JSON.parse(raw)
    assert.equal(ja.cards.length, ch.cards.length)
    for (let i = 0; i < ch.cards.length; i += 1) {
      assert.equal(ja.cards[i].id, ch.cards[i].id)
      assert.equal(ja.cards[i].heroGlosses.length, 2)
      assert.equal(ja.cards[i].heroArrows.length, 2)
      assert.equal(ja.cards[i].choices.length, 2)
    }
    assert.equal(ja.worksheet.slashWhys.length, ch.worksheet.slashTraps.length)
    assert.equal(ja.worksheet.listenTraps.length, ch.worksheet.listenTraps.length)
    assert.equal(ja.recap.length, ch.recap.length)
  }
})

test('All 24 chapter studio MP3s and millisecond cues exist and cover every audioId', () => {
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

    for (const aid of requiredIds) {
      const range = track.cues[aid]
      assert.ok(Array.isArray(range) && range.length === 2 && range[1] > range[0], `Missing/invalid cue ${aid} in ch-${chMeta.id}`)
    }
  }
})
