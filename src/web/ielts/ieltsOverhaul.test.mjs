import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'

const REPO_ROOT = new URL('../../../', import.meta.url)

test('Essential Grammar IELTS/TOEIC focus sets (32 each) and IELTS Specialized Lexicon (24 chapters, 2,401 entries) have zero em/en dashes and valid structure', async () => {
  const { createServer } = await import('vite')
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  try {
    const { IELTS_GRAMMAR_IDS, TOEIC_GRAMMAR_IDS, getExamFocusChapters } = await vite.ssrLoadModule('/src/web/grammar/examFocus.ts')
    assert.equal(IELTS_GRAMMAR_IDS.length, 32)
    assert.equal(TOEIC_GRAMMAR_IDS.length, 32)
    assert.equal(getExamFocusChapters('ielts').length, 32)
    assert.equal(getExamFocusChapters('toeic').length, 32)

    const lexCatalog = JSON.parse(readFileSync(new URL('src/web/ielts/lexicon/catalog.json', REPO_ROOT), 'utf8'))
    const lexEntries = JSON.parse(readFileSync(new URL('src/web/ielts/lexicon/entries.json', REPO_ROOT), 'utf8'))
    assert.equal(lexCatalog.domains.length, 6)
    assert.equal(lexCatalog.chapters.length, 24)
    assert.equal(lexCatalog.totalEntries, lexEntries.length)
    assert.ok(lexEntries.length >= 2300, `Expected >= 2300 IELTS lexicon entries, got ${lexEntries.length}`)

    const { IELTS_UI } = await vite.ssrLoadModule('/src/web/ielts/i18n/ui.ts')
    for (const lang of ['en', 'ja', 'ne', 'zh', 'ko']) {
      assert.ok(IELTS_UI[lang]?.everythingAboutIelts, `Missing UI copy for ${lang}`)
      assert.ok(IELTS_UI[lang]?.reviewTitle, `Missing reviewTitle copy for ${lang}`)
    }
  } finally {
    await vite.close()
  }

  for (const rel of [
    'src/web/grammar/examFocus.ts',
    'src/web/ielts/lexicon/IeltsLexiconApp.tsx',
    'src/web/ielts/lexicon/IeltsLexiconHub.tsx',
    'src/web/ielts/lexicon/IeltsLexiconChapter.tsx',
    'src/web/ielts/lexicon/IeltsLexiconVisuals.tsx',
    'src/web/ielts/lexicon/i18n.ts',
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
