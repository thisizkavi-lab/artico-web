import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { parseRoute, shouldResetRouteScrollToTop } from '../learning.js'
import {
  getGrammarChapterMeta,
  GRAMMAR_CHAPTERS,
  GRAMMAR_SECTIONS,
  resolveGrammarChapterId,
} from './curriculum.ts'
import { evaluateYourTurn, isTransformCorrect } from './evaluators.ts'
import { getExamFocusChapters, IELTS_GRAMMAR_IDS, TOEIC_GRAMMAR_IDS } from './examFocus.ts'
import { sanitizeGrammarState } from './grammarState.ts'
import { loadGrammarSection } from './sectionLoader.ts'
import { buildGrammarWorksheetPdf } from './worksheetPdf.ts'
import { annotateGrammarText, buildChapterToneLexicon, splitRecapExample } from './grammarAnnotator.ts'
import { GRAMMAR_UI } from './i18n/ui.ts'

const GRAMMAR_DIR = new URL('./', import.meta.url)
const SECTIONS_DIR = new URL('./sections/', import.meta.url)
const I18N_DIR = new URL('./i18n/', import.meta.url)
const LOCALES_DIR = new URL('./locales/', import.meta.url)
const AUDIO_DIR = new URL('./audio/', import.meta.url)
const PUBLIC_DIR = new URL('../../../public/', import.meta.url)

const BANNED_JARGON = [
  'determiner',
  'auxiliary',
  'participle',
  'infinitive',
  'gerund',
  'predicate',
  'reflexive',
  'causative',
  'subjunctive',
  'non-defining',
  'ellipsis',
  'cleft',
  'stative',
  'transitive',
  'intransitive',
  'modal verb',
  'adverbial',
  'prepositional',
]

test('Essential Grammar routes resolve all 175 chapters plus legacy pilot aliases and reset scroll', () => {
  const hub = parseRoute('#/grammar')
  assert.equal(hub.page, 'grammar')
  assert.equal(hub.path, '/grammar')
  assert.equal(shouldResetRouteScrollToTop(hub), true)

  const ch1 = parseRoute('#/grammar/001')
  assert.equal(ch1.lesson, '001')
  assert.equal(ch1.mode, 'study')

  const ch175 = parseRoute('#/grammar/175?mode=practice')
  assert.equal(ch175.lesson, '175')
  assert.equal(ch175.mode, 'practice')

  // Legacy pilot links smoothly redirect to their unified Essential Grammar chapter numbers
  assert.equal(parseRoute('#/grammar/1-04').lesson, '005')
  assert.equal(parseRoute('#/grammar/2-03').lesson, '042')
  assert.equal(parseRoute('#/grammar/2-25').lesson, '071')
  assert.equal(parseRoute('#/grammar/4-37?mode=practice').lesson, '172')
  assert.equal(resolveGrammarChapterId('5'), '005')
  assert.equal(getGrammarChapterMeta('4-37')?.id, '172')

  // Context-aware cross-course Grammar and Vocabulary links preserve ?from= and ?tab=
  const fromSocial = parseRoute('#/grammar?from=social')
  assert.equal(fromSocial.from, 'social')
  assert.equal(fromSocial.path, '/grammar?from=social')

  const fromIeltsChooser = parseRoute('#/grammar?from=ielts')
  assert.equal(fromIeltsChooser.from, 'ielts')
  assert.equal(fromIeltsChooser.tab, undefined)

  const fromIeltsEssential = parseRoute('#/grammar?from=ielts&tab=essential')
  assert.equal(fromIeltsEssential.from, 'ielts')
  assert.equal(fromIeltsEssential.tab, 'essential')
  assert.equal(fromIeltsEssential.path, '/grammar?from=ielts&tab=essential')

  const fromIelts = parseRoute('#/grammar?from=ielts&tab=exam')
  assert.equal(fromIelts.from, 'ielts')
  assert.equal(fromIelts.tab, 'exam')
  assert.equal(fromIelts.path, '/grammar?from=ielts&tab=exam')

  const fromToeicLesson = parseRoute('#/grammar/005?mode=practice&from=toeic')
  assert.equal(fromToeicLesson.lesson, '005')
  assert.equal(fromToeicLesson.mode, 'practice')
  assert.equal(fromToeicLesson.from, 'toeic')

  const vocabIeltsChooser = parseRoute('#/lesson/146/study?from=ielts')
  assert.equal(vocabIeltsChooser.page, 'vocabulary')
  assert.equal(vocabIeltsChooser.from, 'ielts')
  assert.equal(vocabIeltsChooser.tab, undefined)

  const vocabIeltsCore = parseRoute('#/lesson/146/study?from=ielts&tab=core')
  assert.equal(vocabIeltsCore.from, 'ielts')
  assert.equal(vocabIeltsCore.tab, 'core')

  const vocabIelts = parseRoute('#/lesson/146/study?from=ielts&tab=lexicon')
  assert.equal(vocabIelts.page, 'vocabulary')
  assert.equal(vocabIelts.from, 'ielts')
  assert.equal(vocabIelts.tab, 'lexicon')

  const vocabToeicTopic = parseRoute('#/lesson/146/study/05?from=toeic')
  assert.equal(vocabToeicTopic.page, 'vocabulary')
  assert.equal(vocabToeicTopic.topic, '05')
  assert.equal(vocabToeicTopic.from, 'toeic')
})

test('Curriculum manifest covers 12 plain sections and 175 sequential chapters with internal stage 1..4', () => {
  assert.equal(GRAMMAR_SECTIONS.length, 12)
  assert.equal(GRAMMAR_CHAPTERS.length, 175)
  GRAMMAR_CHAPTERS.forEach((ch, idx) => {
    const num = idx + 1
    assert.equal(ch.number, num)
    assert.equal(ch.id, String(num).padStart(3, '0'))
    assert.ok([1, 2, 3, 4].includes(ch.stage), `${ch.id}: invalid internal stage`)
    assert.ok(!/level\s*[1-4]/i.test(ch.title), `${ch.id}: learner title must not expose Level 1..4`)
  })
})

test('All 12 lazy-loaded sections deliver all 175 complete chapters with arrows, worksheets, and working evaluators', async () => {
  const seenIds = new Set()
  const seenItemIds = new Set()

  for (const sec of GRAMMAR_SECTIONS) {
    const chapters = await loadGrammarSection(sec.id)
    const expectedCount = sec.rangeEnd - sec.rangeStart + 1
    assert.equal(
      chapters.length,
      expectedCount,
      `Section ${sec.id} (${sec.title}): expected ${expectedCount} chapters, got ${chapters.length}`,
    )

    for (const ch of chapters) {
      assert.ok(!seenIds.has(ch.id), `Duplicate chapter id ${ch.id}`)
      seenIds.add(ch.id)

      const meta = getGrammarChapterMeta(ch.id)
      assert.ok(meta, `${ch.id}: missing in curriculum.ts`)
      assert.equal(ch.sectionId, sec.id, `${ch.id}: sectionId mismatch`)
      assert.equal(ch.stage, meta.stage, `${ch.id}: stage mismatch`)
      assert.ok(ch.colorKey.aLabel && ch.colorKey.bLabel, `${ch.id}: missing 2-color legend`)

      // Points quality check (2 to 3 atomic points, curved micro-arrows, dialogues, illustrations)
      assert.ok(ch.points.length >= 2 && ch.points.length <= 3, `${ch.id}: expected 2 or 3 points`)
      let hasBuild = false
      for (const pt of ch.points) {
        assert.ok(pt.explain.trim().length >= 12, `${ch.id} P${pt.number}: missing explain`)
        assert.ok(
          pt.explain.trim().split(/\s+/).length <= 32,
          `${ch.id} P${pt.number}: keep explanation stupidly simple (<= 32 words): "${pt.explain}"`,
        )
        assert.ok(pt.heroes.length >= 1, `${ch.id} P${pt.number}: missing hero sentence`)
        const hasArrow = pt.heroes.some((h) => h.parts.some((p) => Boolean(p.arrow)))
        assert.ok(hasArrow, `${ch.id} P${pt.number}: missing curved micro-arrow callout`)

        // Guard mobile left-edge overhang: align='left' never allowed within first 10 chars of a hero line
        for (const hero of pt.heroes) {
          let prefixLen = 0
          for (const part of hero.parts) {
            if (part.arrow && part.align === 'left' && part.pos !== 'top') {
              assert.ok(
                prefixLen >= 8,
                `${ch.id} P${pt.number}: avoid align:'left' near start of line ("${part.text}" -> "${part.arrow}")`,
              )
            }
            prefixLen += part.text.length
          }
        }

        assert.ok(pt.dialogue.length >= 2, `${ch.id} P${pt.number}: missing A:/B: dialogue`)
        if (pt.memo) {
          assert.equal(pt.memo.label, 'Note', `${ch.id} P${pt.number}: use "Note" label instead of "${pt.memo.label}"`)
          assert.ok(
            pt.memo.text.trim().split(/\s+/).length <= 48,
            `${ch.id} P${pt.number}: keep Note concise (<= 48 words)`,
          )
        }
        if (pt.build) hasBuild = true
        if (pt.image) {
          assert.ok(
            existsSync(new URL(pt.image.src, PUBLIC_DIR)),
            `${ch.id} P${pt.number}: missing illustration ${pt.image.src}`,
          )
        }
      }
      assert.ok(hasBuild, `${ch.id}: expected at least one "How to build it" table`)
      assert.ok(
        Array.isArray(ch.recap) && ch.recap.length >= 2 && ch.recap.length <= 3,
        `${ch.id}: expected 2 or 3 plain-English recap bullets`,
      )
      for (const r of ch.recap) {
        assert.ok(r.trim().length >= 10, `${ch.id}: recap bullet too short`)
        assert.ok(r.trim().split(/\s+/).length <= 22, `${ch.id}: keep recap bullet crisp (<= 22 words): "${r}"`)
      }
      assert.ok(existsSync(new URL(ch.coverLeft, PUBLIC_DIR)), `${ch.id}: missing coverLeft`)
      assert.ok(existsSync(new URL(ch.coverRight, PUBLIC_DIR)), `${ch.id}: missing coverRight`)

      // Mirrored Irodori worksheet check
      assert.ok(ch.worksheetSections.length >= 2, `${ch.id}: expected >= 2 worksheet sections`)
      for (const ws of ch.worksheetSections) {
        assert.ok(ws.example, `${ch.id} WS${ws.pointNumber}: missing solved Ex.`)
        if (ws.kind === 'slash') {
          assert.ok((ws.slashItems?.length ?? 0) >= 2, `${ch.id} WS${ws.pointNumber}: need >= 2 slash items`)
          for (const s of ws.slashItems ?? []) {
            assert.ok(!seenItemIds.has(s.id), `Duplicate slash item id ${s.id}`)
            seenItemIds.add(s.id)
            assert.ok(
              s.options.includes(s.correct),
              `${ch.id} ${s.id}: correct "${s.correct}" not in options [${s.options.join(', ')}]`,
            )
          }
        } else {
          assert.ok((ws.transformItems?.length ?? 0) >= 2, `${ch.id} WS${ws.pointNumber}: need >= 2 transform items`)
          for (const t of ws.transformItems ?? []) {
            assert.ok(!seenItemIds.has(t.id), `Duplicate transform item id ${t.id}`)
            seenItemIds.add(t.id)
            assert.ok(
              isTransformCorrect(t.displayAnswer, t.accepted),
              `${ch.id} ${t.id}: displayAnswer "${t.displayAnswer}" must pass accepted`,
            )
          }
        }
      }

      // Your Turn checkRule must validate its own example as 'good'
      const res = evaluateYourTurn(ch.yourTurn.checkRule, ch.yourTurn.example)
      assert.equal(
        res.tone,
        'good',
        `${ch.id}: yourTurn.example ("${ch.yourTurn.example}") failed its own checkRule (${res.message})`,
      )
    }
  }

  assert.equal(seenIds.size, 175)
})

test('State sanitizer migrates legacy pilot IDs cleanly', () => {
  const clean = sanitizeGrammarState({
    completedLessons: ['1-04', '4-37', '005', 99],
    slashPicks: { '005-s1': 'that' },
    transformInputs: { '172-t1': 'got my bike fixed' },
    ownDrafts: { '005-own': 'This cup here is warm and those books are mine.' },
  })
  assert.deepEqual(clean.completedLessons, ['005', '172'])
  assert.equal(clean.slashPicks['005-s1'], 'that')
})

test('Worksheet PDF generator outputs valid multi-section PDF 1.4 bytes with optional Answer Key', async () => {
  const sec1 = await loadGrammarSection(1)
  const ch2 = sec1.find((c) => c.id === '002')
  assert.ok(ch2, 'Chapter 002 missing')

  const blankPdf = buildGrammarWorksheetPdf(ch2, {
    sectionTitle: GRAMMAR_SECTIONS[0].title,
    includeAnswers: false,
  })
  const blankText = Buffer.from(blankPdf).toString('latin1')
  assert.ok(blankText.startsWith('%PDF-1.4\n'), 'PDF must start with %PDF-1.4 header')
  assert.ok(blankText.includes('%%EOF'), 'PDF must end with %%EOF trailer')
  assert.ok(blankText.includes('Age, home, and am / is / are'), 'PDF must include chapter title')
  assert.ok(!blankText.includes('(Answer Key) Tj'), 'Blank sheet must omit Answer Key box')

  const keyPdf = buildGrammarWorksheetPdf(ch2, {
    sectionTitle: GRAMMAR_SECTIONS[0].title,
    includeAnswers: true,
  })
  const keyText = Buffer.from(keyPdf).toString('latin1')
  assert.ok(keyText.startsWith('%PDF-1.4\n'))
  assert.ok(keyText.includes('(Answer Key) Tj'), 'Answer-included PDF must render Answer Key box')
  assert.ok(keyText.includes('%%EOF'))
})

test('Editorial annotator highlights keywords, traps, and examples cleanly across all 175 chapters', async () => {
  const sec1 = await loadGrammarSection(1)
  const ch1 = sec1.find((c) => c.id === '001')
  assert.ok(ch1)
  const lex1 = buildChapterToneLexicon(ch1)
  const note1 = annotateGrammarText(ch1.points[0].memo.text, lex1, 'note')
  assert.ok(note1.some((s) => s.kind === 'key' && /given name first/i.test(s.text)))
  assert.ok(note1.some((s) => s.kind === 'avoid' && /not Sato Ken/i.test(s.text)))
  assert.ok(note1.some((s) => s.kind === 'key' && /big letter/i.test(s.text)))

  const { rule, example } = splitRecapExample(ch1.recap[0])
  assert.equal(example, 'I am Ken Sato')
  const ruleSegs = annotateGrammarText(rule, lex1, 'recap')
  assert.ok(ruleSegs.some((s) => s.kind === 'a' && s.text === 'I am'))
  assert.ok(ruleSegs.some((s) => s.kind === 'a' && s.text === 'My name is'))

  // Every Note across all 175 chapters must receive at least one editorial emphasis span
  for (const sec of GRAMMAR_SECTIONS) {
    const chs = await loadGrammarSection(sec.id)
    for (const ch of chs) {
      const lex = buildChapterToneLexicon(ch)
      for (const pt of ch.points) {
        if (!pt.memo) continue
        const segs = annotateGrammarText(pt.memo.text, lex, 'note')
        assert.ok(
          segs.some((s) => Boolean(s.kind)),
          `${ch.id} P${pt.number}: expected at least one annotated highlight in Note`,
        )
      }
    }
  }
})

test('All Essential Grammar source files contain zero em dashes, en dashes, or banned textbook jargon', () => {
  const topFiles = readdirSync(GRAMMAR_DIR)
    .filter((name) => /\.(ts|tsx|css)$/.test(name))
    .map((name) => ({ name, url: new URL(name, GRAMMAR_DIR) }))

  const secFiles = existsSync(SECTIONS_DIR)
    ? readdirSync(SECTIONS_DIR)
        .filter((name) => /\.ts$/.test(name))
        .map((name) => ({ name: `sections/${name}`, url: new URL(name, SECTIONS_DIR) }))
    : []

  const i18nFiles = existsSync(I18N_DIR)
    ? readdirSync(I18N_DIR)
        .filter((name) => /\.ts$/.test(name))
        .map((name) => ({ name: `i18n/${name}`, url: new URL(name, I18N_DIR) }))
    : []

  for (const file of [...topFiles, ...secFiles, ...i18nFiles]) {
    const content = readFileSync(file.url, 'utf8')
    assert.ok(!content.includes('\u2014'), `${file.name}: must not contain em dash`)
    assert.ok(!content.includes('\u2013'), `${file.name}: must not contain en dash`)
    if (file.name.startsWith('sections/')) {
      const lower = content.toLowerCase()
      for (const term of BANNED_JARGON) {
        assert.ok(!lower.includes(term), `${file.name}: avoid textbook jargon "${term}"`)
      }
      assert.ok(!/level\s*[1-4]/i.test(content), `${file.name}: must not expose "Level 1..4"`)
    }
  }
})

test('Essential Grammar UI dictionary covers all 5 languages and multilingual annotator works across scripts', async () => {
  for (const lang of ['en', 'ja', 'ne', 'zh', 'ko']) {
    const ui = GRAMMAR_UI[lang]
    assert.ok(ui, `Missing GRAMMAR_UI for ${lang}`)
    assert.ok(ui.essentialGrammar.length > 0)
    assert.ok(ui.playExchange.length > 0)
    assert.ok(ui.examRoadmaps.toeic.items.length === 4)
    assert.ok(ui.examRoadmaps.ielts.items.length === 4)
  }

  const sec1 = await loadGrammarSection(1)
  const ch2 = sec1.find((c) => c.id === '002')
  assert.ok(ch2)
  const lex2 = buildChapterToneLexicon(ch2)

  // Multilingual recap example splitting (ASCII & fullwidth parens + localized prefixes)
  const jaRecap = splitRecapExample("年齢を言うときは、am, is, are の後ろに数字を続けます (I'm 25 or I'm 25 years old)")
  assert.equal(jaRecap.example, "I'm 25 or I'm 25 years old")
  const neRecap = splitRecapExample("ठाउँको नामअघि from प्रयोग गर्नुहोस् (जस्तै: from Japan)।")
  assert.equal(neRecap.example, 'from Japan')

  // Localized wrong-form trap highlighting
  const jaNote = annotateGrammarText('「I am 25 years」とは言えません。', lex2, 'note')
  assert.ok(jaNote.some((s) => s.kind === 'avoid' && s.text.includes('I am 25 years')))
})

test('All 4 support languages (ja, ne, zh, ko) translate all 175 chapters with exact structural parity', async () => {
  const scriptChecks = {
    ja: /[\u3040-\u30ff\u3400-\u9fff]/,
    ne: /[\u0900-\u097f]/,
    zh: /[\u4e00-\u9fff]/,
    ko: /[\uac00-\ud7a3]/,
  }

  for (const lang of ['ja', 'ne', 'zh', 'ko']) {
    const catalogUrl = new URL(`${lang}/catalog.json`, LOCALES_DIR)
    assert.ok(existsSync(catalogUrl), `Missing catalog for ${lang}`)
    const rawCat = readFileSync(catalogUrl, 'utf8')
    assert.ok(!rawCat.includes('\u2014') && !rawCat.includes('\u2013'), `${lang}/catalog.json has em/en dash`)
    const catalog = JSON.parse(rawCat)
    assert.equal(Object.keys(catalog.sections).length, 12, `${lang}: expected 12 section titles`)
    assert.equal(Object.keys(catalog.chapters).length, 175, `${lang}: expected 175 catalog chapters`)

    for (const sec of GRAMMAR_SECTIONS) {
      const secUrl = new URL(`${lang}/section${String(sec.id).padStart(2, '0')}.json`, LOCALES_DIR)
      assert.ok(existsSync(secUrl), `Missing ${lang}/section${String(sec.id).padStart(2, '0')}.json`)
      const rawSec = readFileSync(secUrl, 'utf8')
      assert.ok(!rawSec.includes('\u2014') && !rawSec.includes('\u2013'), `${lang} sec ${sec.id} has em/en dash`)
      const secData = JSON.parse(rawSec)
      const enChapters = await loadGrammarSection(sec.id)

      for (const ch of enChapters) {
        const loc = secData[ch.id]
        assert.ok(loc, `${lang}: missing chapter ${ch.id}`)
        assert.ok(scriptChecks[lang].test(loc.title), `${lang} ${ch.id}: title missing target script`)
        assert.equal(loc.points.length, ch.points.length, `${lang} ${ch.id}: points count mismatch`)
        assert.equal(loc.recap.length, ch.recap.length, `${lang} ${ch.id}: recap count mismatch`)
        assert.equal(loc.worksheetSections.length, ch.worksheetSections.length, `${lang} ${ch.id}: ws count mismatch`)

        for (let pi = 0; pi < ch.points.length; pi += 1) {
          const enPt = ch.points[pi]
          const locPt = loc.points[pi]
          assert.equal(locPt.heroGlosses.length, enPt.heroes.length, `${lang} ${ch.id} p${pi + 1}: heroGlosses length`)
          assert.equal(locPt.moreGlosses.length, (enPt.moreExamples ?? []).length, `${lang} ${ch.id} p${pi + 1}: moreGlosses length`)
          assert.equal(locPt.dialogueGlosses.length, enPt.dialogue.length, `${lang} ${ch.id} p${pi + 1}: dialogueGlosses length`)
        }
      }
    }
  }
})

test('All 175 Essential Grammar chapters have studio MP3 sprites on disk and valid cue maps', async () => {
  let totalCues = 0
  for (const sec of GRAMMAR_SECTIONS) {
    const secUrl = new URL(`section${String(sec.id).padStart(2, '0')}.json`, AUDIO_DIR)
    assert.ok(existsSync(secUrl), `Missing audio/section${String(sec.id).padStart(2, '0')}.json`)
    const secAudio = JSON.parse(readFileSync(secUrl, 'utf8'))
    const enChapters = await loadGrammarSection(sec.id)

    for (const ch of enChapters) {
      const meta = secAudio[ch.id]
      assert.ok(meta, `Missing audio metadata for chapter ${ch.id}`)
      assert.equal(meta.src, `audio/grammar/ch-${ch.id}.mp3`)
      const mp3Url = new URL(meta.src, PUBLIC_DIR)
      assert.ok(existsSync(mp3Url), `Missing MP3 on disk: public/${meta.src}`)
      const mp3Bytes = readFileSync(mp3Url).byteLength
      assert.ok(mp3Bytes > 8000, `MP3 too small (${mp3Bytes} bytes): ${meta.src}`)
      assert.ok(meta.duration > 5, `Chapter ${ch.id} duration too short: ${meta.duration}`)

      for (const pt of ch.points) {
        const dGroup = meta.cues[`p${pt.number}-d`]
        assert.ok(Array.isArray(dGroup) && dGroup[1] > dGroup[0], `${ch.id} p${pt.number}: missing dialogue cue`)
        for (let di = 0; di < pt.dialogue.length; di += 1) {
          const tc = meta.cues[`p${pt.number}-d${di}`]
          assert.ok(Array.isArray(tc) && tc[1] > tc[0], `${ch.id} p${pt.number} d${di}: invalid turn cue`)
          totalCues += 1
        }
        for (let mi = 0; mi < (pt.moreExamples ?? []).length; mi += 1) {
          const mc = meta.cues[`p${pt.number}-m${mi}`]
          assert.ok(Array.isArray(mc) && mc[1] > mc[0], `${ch.id} p${pt.number} m${mi}: invalid more cue`)
          totalCues += 1
        }
      }
    }
  }
  assert.ok(totalCues >= 2300, `Expected >= 2300 verified cues across 175 chapters, got ${totalCues}`)
})

test('Curated IELTS and TOEIC focus subsets map cleanly to non-basic Essential Grammar chapters', () => {
  for (const [label, ids, focus] of [
    ['IELTS', IELTS_GRAMMAR_IDS, 'ielts'],
    ['TOEIC', TOEIC_GRAMMAR_IDS, 'toeic'],
  ]) {
    assert.equal(ids.length, 32, `${label} should curate 32 chapters`)
    assert.equal(new Set(ids).size, ids.length, `${label} has duplicate chapter ids`)
    const chapters = getExamFocusChapters(focus)
    assert.equal(chapters.length, 32, `${label} chapter lookup mismatch`)
    let prev = 0
    for (const ch of chapters) {
      assert.ok(ch.number >= 75, `${label} chapter ${ch.id} should skip basic A1/A2 chapters`)
      assert.ok(ch.number > prev, `${label} chapters should be strictly ascending`)
      prev = ch.number
    }
  }
  assert.equal(sanitizeGrammarState({ examFocus: 'ielts' }).examFocus, 'ielts')
  assert.equal(sanitizeGrammarState({ examFocus: 'toeic' }).examFocus, 'toeic')
  assert.equal(sanitizeGrammarState({ examFocus: 'invalid' }).examFocus, null)
})
