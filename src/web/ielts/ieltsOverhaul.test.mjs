import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const REPO_ROOT = new URL('../../../', import.meta.url)

test('IELTS Grammar (8 chapters, 32 drills) and IELTS Academic Lexicon (10 packs, 100 entries, 30 checks) have zero em/en dashes and valid answers', async () => {
  const { createServer } = await import('vite')
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  try {
    const { IELTS_GRAMMAR_CHAPTERS } = await vite.ssrLoadModule('/src/web/ielts/grammar/ieltsGrammarData.ts')
    assert.equal(IELTS_GRAMMAR_CHAPTERS.length, 8)
    let totalDrills = 0
    for (const ch of IELTS_GRAMMAR_CHAPTERS) {
      assert.ok(ch.id && ch.code && ch.title && ch.rule && ch.band6 && ch.band8 && ch.note)
      assert.ok(ch.examples.length >= 3, `${ch.id} needs >= 3 examples`)
      assert.ok(ch.drills.length === 4, `${ch.id} needs 4 drills`)
      for (const d of ch.drills) {
        totalDrills += 1
        assert.ok(d.answer >= 0 && d.answer < d.options.length, `Bad answer index on ${d.id}`)
      }
    }
    assert.equal(totalDrills, 32)

    const { IELTS_LEXICON_PACKS } = await vite.ssrLoadModule('/src/web/ielts/lexicon/ieltsLexiconData.ts')
    assert.equal(IELTS_LEXICON_PACKS.length, 10)
    let totalEntries = 0
    let totalQuizzes = 0
    for (const pack of IELTS_LEXICON_PACKS) {
      assert.ok(pack.id && pack.code && pack.title && pack.summary)
      assert.equal(pack.entries.length, 10, `${pack.id} should have 10 entries`)
      assert.equal(pack.quizzes.length, 3, `${pack.id} should have 3 quizzes`)
      totalEntries += pack.entries.length
      totalQuizzes += pack.quizzes.length
      for (const q of pack.quizzes) {
        assert.ok(q.answer >= 0 && q.answer < q.options.length, `Bad answer index on ${q.id}`)
      }
    }
    assert.equal(totalEntries, 100)
    assert.equal(totalQuizzes, 30)

    const { IELTS_UI } = await vite.ssrLoadModule('/src/web/ielts/i18n/ui.ts')
    for (const lang of ['en', 'ja', 'ne', 'zh', 'ko']) {
      assert.ok(IELTS_UI[lang]?.everythingAboutIelts, `Missing UI copy for ${lang}`)
      assert.ok(IELTS_UI[lang]?.l1CoachNote, `Missing L1 coach note for ${lang}`)
    }
  } finally {
    await vite.close()
  }

  for (const rel of [
    'src/web/ielts/grammar/ieltsGrammarData.ts',
    'src/web/ielts/grammar/IeltsGrammarApp.tsx',
    'src/web/ielts/grammar/ielts-grammar.css',
    'src/web/ielts/lexicon/ieltsLexiconData.ts',
    'src/web/ielts/lexicon/IeltsLexiconApp.tsx',
    'src/web/ielts/lexicon/ielts-lexicon.css',
    'src/web/ielts/i18n/ui.ts',
    'src/web/ielts/i18n/localeLoader.ts',
  ]) {
    const text = readFileSync(new URL(rel, REPO_ROOT), 'utf8')
    assert.doesNotMatch(text, /\u2014/, `Em dash in ${rel}`)
    assert.doesNotMatch(text, /\u2013/, `En dash in ${rel}`)
  }
})

test('IELTS 4-language explanation locale packs (ja, ne, zh, ko) exist with valid scripts and zero em/en dashes', () => {
  const checks = [
    ['ja', /[\u3040-\u30ff\u4e00-\u9fff]/],
    ['ne', /[\u0900-\u097f]/],
    ['zh', /[\u4e00-\u9fff]/],
    ['ko', /[\uac00-\ud7af]/],
  ]
  for (const [lang, re] of checks) {
    const url = new URL(`src/web/ielts/locales/${lang}/explanations.json`, REPO_ROOT)
    assert.ok(existsSync(url), `Missing locale pack ${lang}`)
    const raw = readFileSync(url, 'utf8')
    assert.doesNotMatch(raw, /\u2014/, `Em dash in ${lang} explanations`)
    assert.doesNotMatch(raw, /\u2013/, `En dash in ${lang} explanations`)
    const data = JSON.parse(raw)
    const keys = Object.keys(data.reasons || {})
    assert.ok(keys.length >= 100, `Expected >= 100 translated reasons in ${lang}, got ${keys.length}`)
    for (const k of keys) {
      assert.match(data.reasons[k], re, `Missing target script in ${lang} for ${k}`)
    }
  }
})

test('zero robotic .m4a files remain in active IELTS audio directories and all 120 Test 1 items have decoded reasons', async () => {
  for (const sub of ['sim', 'v2', 'sim25']) {
    const dir = new URL(`public/audio/ielts/${sub}/`, REPO_ROOT)
    if (!existsSync(dir)) continue
    const m4as = readdirSync(dir).filter((f) => f.endsWith('.m4a'))
    assert.equal(m4as.length, 0, `Found leftover robotic .m4a files in public/audio/ielts/${sub}/: ${m4as.slice(0, 5).join(', ')}`)
  }

  const { REF_LISTENING_PAPERS, REF_ACADEMIC_READING_PAPERS, REF_GT_READING_PAPERS } = await import(
    './ref/data/refPapersData.js'
  )
  for (const [label, papers] of [
    ['Listening', REF_LISTENING_PAPERS],
    ['Academic Reading', REF_ACADEMIC_READING_PAPERS],
    ['GT Reading', REF_GT_READING_PAPERS],
  ]) {
    for (const p of papers) {
      for (const q of p.items) {
        assert.ok(q.reason && q.reason.trim().length > 10, `Missing reason on Test 1 ${label} Q${q.n}`)
      }
    }
  }
})
