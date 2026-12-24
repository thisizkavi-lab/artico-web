import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import test from 'node:test'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
import { parseRoute } from '../learning.js'

test('Business English routes parse cleanly across hub, lessons, lingo, and lexicon', () => {
  assert.deepEqual(parseRoute('#/application/business'), {
    path: '/application/business',
    page: 'application',
    id: 'business',
    section: 'home',
  })
  assert.deepEqual(parseRoute('#/application/business/2'), {
    path: '/application/business/02/study',
    page: 'application',
    id: 'business',
    section: 'lesson',
    lesson: '02',
    mode: 'study',
  })
  assert.deepEqual(parseRoute('#/application/business/15/practice'), {
    path: '/application/business/15/practice',
    page: 'application',
    id: 'business',
    section: 'lesson',
    lesson: '15',
    mode: 'practice',
  })
  assert.deepEqual(parseRoute('#/application/business/lingo'), {
    path: '/application/business/lingo',
    page: 'application',
    id: 'business',
    section: 'lingo',
  })
  assert.deepEqual(parseRoute('#/application/business/lexicon?tab=traps'), {
    path: '/application/business/lexicon?tab=traps',
    page: 'application',
    id: 'business',
    section: 'lexicon',
    tab: 'traps',
  })
})

test('Business English v2 renders ALL 44 spoken-first lessons with reusable formulas, mouth-movement studio, and zero Slack lock-in', async (t) => {
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  t.after(() => vite.close())
  const { default: BusinessCourse } = await vite.ssrLoadModule('/src/web/business/BusinessCourse.tsx')
  const { BUSINESS_PARTS, BUSINESS_LESSONS } = await vite.ssrLoadModule('/src/web/business/curriculum.ts')
  const { ALL_BUSINESS_LESSONS } = await vite.ssrLoadModule('/src/web/business/parts/index.ts')
  const { loadBusinessLocalePack } = await vite.ssrLoadModule('/src/web/business/i18n/useBusinessLocale.ts')
  const { BUSINESS_UI } = await vite.ssrLoadModule('/src/web/business/i18n/ui.ts')
  const manifest = JSON.parse(fs.readFileSync(path.resolve('src/web/business/audio/manifest.json'), 'utf8'))
  const allAudioCues = new Set()
  for (const [packId, pack] of Object.entries(manifest)) {
    const mp3Path = path.resolve('public', pack.src)
    assert.ok(fs.existsSync(mp3Path) && fs.statSync(mp3Path).size > 10_000, `Audio pack ${packId} MP3 exists`)
    for (const cueId of Object.keys(pack.cues)) allAudioCues.add(cueId)
  }

  // Preload default SSR language pack ('ja') so SSR tests verify full localized rendering end-to-end
  const jaPack = await loadBusinessLocalePack('ja')
  assert.ok(jaPack && jaPack.lessons['01'], 'Japanese locale pack loads via Vite SSR')
  for (const code of ['en', 'ja', 'ko', 'zh', 'ne']) {
    assert.ok(BUSINESS_UI[code]?.businessEnglish, `UI copy present for ${code}`)
    assert.ok(BUSINESS_UI[code]?.patternsTitle, `Patterns title present for ${code}`)
  }

  assert.equal(BUSINESS_PARTS.length, 6)
  assert.equal(BUSINESS_LESSONS.length, 44)
  assert.equal(Object.keys(ALL_BUSINESS_LESSONS).length, 44)

  const hubHtml = renderToStaticMarkup(createElement(BusinessCourse, { route: parseRoute('#/application/business') }))
  assert.ok(hubHtml.includes(BUSINESS_UI.ja.businessEnglish), 'Hub renders localized course title')
  assert.ok(hubHtml.includes(jaPack.parts['1'].title), 'Hub renders localized Part 1 title')
  assert.ok(hubHtml.includes(BUSINESS_UI.ja.lingoDecoder), 'Hub renders localized Lingo Decoder pill')
  assert.ok(hubHtml.includes(BUSINESS_UI.ja.lexicon), 'Hub renders localized Lexicon pill')

  let spokenLessons = 0
  let totalFormulas = 0

  for (const meta of BUSINESS_LESSONS) {
    const lesson = ALL_BUSINESS_LESSONS[meta.id]
    assert.ok(lesson, `Lesson ${meta.id} data exists`)

    if (lesson.workspaceDemo.kind === 'call-contrast' || lesson.workspaceDemo.kind === 'call-xray') {
      spokenLessons += 1
    }

    // Verify bespoke watercolor illustration exists on disk
    const artFile = path.resolve('public', lesson.illustration.src)
    assert.ok(fs.existsSync(artFile) && fs.statSync(artFile).size > 5_000, `Lesson ${meta.id} illustration exists: ${lesson.illustration.src}`)

    // Verify extractable spoken formulas with slots, mouth cues, and studio audio
    assert.ok(Array.isArray(lesson.formulas) && lesson.formulas.length >= 2, `Lesson ${meta.id} has >= 2 spoken formulas`)
    for (const formula of lesson.formulas) {
      totalFormulas += 1
      assert.ok(formula.slots.length >= 1, `Formula ${formula.id} has slots`)
      assert.ok(formula.mouthCue.length > 5, `Formula ${formula.id} has mouth cue`)
      if (formula.cueId) assert.ok(allAudioCues.has(formula.cueId), `Formula ${formula.id} audio cue ${formula.cueId}`)
    }

    // Verify no arrow spacing bugs and valid hero/phrase cues
    for (const hero of lesson.heroes) {
      if (hero.cueId) assert.ok(allAudioCues.has(hero.cueId), `Lesson ${meta.id} hero cue ${hero.cueId}`)
      for (const part of hero.parts) {
        if (part.arrow) {
          assert.equal(part.text, part.text.trim(), `Lesson ${meta.id} arrow token "${part.text}" must not have leading/trailing space`)
        }
      }
    }
    for (const phrase of lesson.phrases) {
      if (phrase.cueId) assert.ok(allAudioCues.has(phrase.cueId), `Lesson ${meta.id} phrase cue ${phrase.cueId}`)
    }

    // Verify uniform General American accent tags across every spoken participant and turn
    const d = lesson.workspaceDemo
    for (const p of d.participants || []) {
      assert.equal(p.accent, 'US', `Lesson ${meta.id} participant ${p.name} must use uniform US accent`)
    }
    for (const turn of [...(d.turns || []), ...(d.strongTurns || []), ...(d.weakTurns || [])]) {
      assert.equal(turn.accent, 'US', `Lesson ${meta.id} turn ${turn.id} must use uniform US accent`)
    }

    const studyHtml = renderToStaticMarkup(createElement(BusinessCourse, { route: parseRoute(`#/application/business/${meta.id}/study`) }))
    const pracHtml = renderToStaticMarkup(createElement(BusinessCourse, { route: parseRoute(`#/application/business/${meta.id}/practice`) }))

    assert.ok(!studyHtml.includes('Full visual lesson queued'), `Lesson ${meta.id} must NOT show an intermediate queued screen`)
    assert.ok(!studyHtml.includes('>Slack<'), `Lesson ${meta.id} must NOT brand chat chrome as Slack`)
    assert.ok(!studyHtml.includes('Kestrel'), `Lesson ${meta.id} must use Northline, not Kestrel`)
    if (meta.id === '01') {
      assert.ok(studyHtml.includes('bz-intro-strip'), 'Lesson 01 renders brief Northline intro strip')
      assert.ok(studyHtml.includes('Northline'), 'Lesson 01 introduces Northline')
    } else {
      assert.ok(!studyHtml.includes('bz-intro-strip'), `Lesson ${meta.id} must NOT repeat the Lesson 01 intro strip`)
    }
    assert.ok(studyHtml.includes('bz-arrow-svg'), `Lesson ${meta.id} curved micro-arrows`)
    assert.ok(studyHtml.includes(BUSINESS_UI.ja.patternsTitle), `Lesson ${meta.id} reusable spoken formulas`)
    assert.ok(studyHtml.includes('bz-slot-pill'), `Lesson ${meta.id} interactive formula slots`)
    assert.ok(studyHtml.includes('bz-slot-tray'), `Lesson ${meta.id} open inline slot swap tray without dropdown hunt`)
    assert.ok(!studyHtml.includes('bz-mouth-cue'), `Lesson ${meta.id} must NOT render mouth rhythm row`)
    assert.ok(!studyHtml.includes('bz-lex-plug-btn'), `Lesson ${meta.id} simplified key terms without plug-in button clutter`)
    assert.ok(studyHtml.includes('bz-lesson-lex-grid'), `Lesson ${meta.id} inline lesson lexicon card`)
    if (lesson.workspaceDemo.kind === 'call-contrast' || lesson.workspaceDemo.kind === 'call-xray') {
      assert.ok(studyHtml.includes('bz-conv-turn'), `Lesson ${meta.id} Social Fluency back-and-forth speech bubbles`)
    }
    assert.ok(studyHtml.includes('assets/business/'), `Lesson ${meta.id} watercolor illustration`)
    assert.ok(studyHtml.includes('bz-app-frame'), `Lesson ${meta.id} conversation or workspace frame`)
    assert.ok(pracHtml.includes(BUSINESS_UI.ja.choosePatternsTitle), `Lesson ${meta.id} Select & Speak studio`)
    assert.ok(pracHtml.includes(BUSINESS_UI.ja.markComplete), `Lesson ${meta.id} practice completion`)
  }

  // Zero niche freight/Wall-Street/MBA buzzword regressions across curriculum, parts, formulas, and hubData
  const bannedRe = /\b(Kestrel|Incoterms|Bill of Lading|EBITDA|Minto|SCQA|BATNA|Workslop)\b/
  for (const rel of [
    'src/web/business/curriculum.ts',
    'src/web/business/hubData.ts',
    'src/web/business/parts/part01.ts',
    'src/web/business/parts/part02.ts',
    'src/web/business/parts/part03.ts',
    'src/web/business/parts/part04.ts',
    'src/web/business/parts/part05.ts',
    'src/web/business/parts/part06.ts',
    'src/web/business/formulas/part01.ts',
    'src/web/business/formulas/part02.ts',
    'src/web/business/formulas/part03.ts',
    'src/web/business/formulas/part04.ts',
    'src/web/business/formulas/part05.ts',
    'src/web/business/formulas/part06.ts',
  ]) {
    const src = fs.readFileSync(path.resolve(rel), 'utf8')
    assert.ok(!bannedRe.test(src), `Niche/banned term found in ${rel}: ${src.match(bannedRe)?.[0]}`)
  }

  assert.ok(spokenLessons >= 35, `Expected >= 35 spoken lessons (80%), got ${spokenLessons}`)
  assert.equal(totalFormulas, 88)
  assert.equal(allAudioCues.size, 542)

  // Verify all 4 non-English locale packs exist, parse cleanly, cover every key, and contain zero em dashes
  const { CORPORATE_LINGO, CORPORATE_LEXICON, AMBIGUITY_TRAPS } = await vite.ssrLoadModule('/src/web/business/hubData.ts')
  for (const lex of CORPORATE_LEXICON) {
    assert.ok(allAudioCues.has(lex.cueId), `Lexicon audio cue ${lex.cueId}`)
  }
  for (const langCode of ['ja', 'ko', 'zh', 'ne']) {
    const jsonPath = path.resolve(`src/web/business/i18n/${langCode}.json`)
    assert.ok(fs.existsSync(jsonPath), `Locale pack ${langCode}.json exists`)
    const raw = fs.readFileSync(jsonPath, 'utf8')
    assert.ok(!raw.includes('\u2014'), `Em dash found in ${langCode}.json`)
    const pack = JSON.parse(raw)
    assert.equal(Object.keys(pack.parts).length, 6, `${langCode} has 6 parts`)
    assert.equal(Object.keys(pack.lessons).length, 44, `${langCode} has 44 lessons`)
    assert.equal(Object.keys(pack.lingo).length, CORPORATE_LINGO.length, `${langCode} has ${CORPORATE_LINGO.length} lingo entries`)
    assert.equal(Object.keys(pack.lexicon).length, CORPORATE_LEXICON.length, `${langCode} has ${CORPORATE_LEXICON.length} lexicon entries`)
    assert.equal(Object.keys(pack.traps).length, AMBIGUITY_TRAPS.length, `${langCode} has ${AMBIGUITY_TRAPS.length} traps`)
    for (const meta of BUSINESS_LESSONS) {
      const ll = pack.lessons[meta.id]
      assert.ok(ll && ll.title && ll.ideaHeading && ll.note, `${langCode} lesson ${meta.id} complete`)
      for (const f of ALL_BUSINESS_LESSONS[meta.id].formulas) {
        assert.ok(ll.formulas?.[f.id]?.situation && ll.formulas?.[f.id]?.mouthCue, `${langCode} formula ${f.id} complete`)
      }
    }
  }

  // Zero em dashes across all src/web/business source files
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)],
    )
  for (const file of walk(path.resolve('src/web/business'))) {
    if (!/\.(ts|tsx|css|mjs|js)$/.test(file)) continue
    const content = fs.readFileSync(file, 'utf8')
    assert.ok(!content.includes('\u2014'), `Em dash found in ${file}`)
  }

  const lingoHtml = renderToStaticMarkup(createElement(BusinessCourse, { route: parseRoute('#/application/business/lingo') }))
  assert.ok(lingoHtml.includes(BUSINESS_UI.ja.lingoDecoder))
  assert.ok(lingoHtml.includes('circle back'))

  const lexHtml = renderToStaticMarkup(createElement(BusinessCourse, { route: parseRoute('#/application/business/lexicon?tab=traps') }))
  assert.ok(lexHtml.includes(BUSINESS_UI.ja.trapsTab))
  assert.ok(lexHtml.includes('Pipeline'))

  // Audio icon on SpokenFormulaRow is strictly conditional on matching the pre-recorded default slots
  const { isFormulaAtDefault } = await vite.ssrLoadModule('/src/web/business/AppTemplates.tsx')
  const l08 = ALL_BUSINESS_LESSONS['08']
  const f0 = l08.formulas[0]
  const defaults = Object.fromEntries(f0.slots.map((s) => [s.id, s.options[0]]))
  assert.equal(isFormulaAtDefault(f0, defaults), true)
  const firstSlot = f0.slots[0]
  assert.equal(isFormulaAtDefault(f0, { ...defaults, [firstSlot.id]: firstSlot.options[1] }), false)
  assert.equal(isFormulaAtDefault(f0, { ...defaults, [firstSlot.id]: 'custom phrase' }), false)
})
