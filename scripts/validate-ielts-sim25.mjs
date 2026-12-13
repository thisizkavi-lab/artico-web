#!/usr/bin/env node
/**
 * Strict Quality & Integrity Validator for Artico IELTS Simulated Tests 4 to 25.
 *
 * Usage:
 *   node scripts/validate-ielts-sim25.mjs [--tests 4-14] [--part shared|ac|gt|all] [--check-audio]
 */
import { existsSync, readFileSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = resolve(__dirname, '..')
const SIM_DIR = join(ROOT, 'src/web/ielts/ref/data/simTests')
const PUBLIC_DIR = join(ROOT, 'public')

const VALID_VOICES = new Set([
  'UK-M', 'UK-F', 'UK-M2', 'UK-F2', 'AU-F', 'IE-F', 'US-F', 'US-M', 'IN-M', 'EXAMINER', 'MODEL_F', 'MODEL_M',
])
const VALID_VISUAL_KINDS = new Set(['line', 'bar', 'pie', 'table', 'process', 'map', 'mixed', 'listening-map'])

const args = process.argv.slice(2)
const checkAudio = args.includes('--check-audio')
const partIdx = args.indexOf('--part')
const partFilter = partIdx >= 0 ? args[partIdx + 1] : 'all'
const testsIdx = args.indexOf('--tests')
let testNums = Array.from({ length: 22 }, (_, i) => i + 4)
if (testsIdx >= 0 && args[testsIdx + 1]) {
  const raw = args[testsIdx + 1]
  if (raw.includes('-')) {
    const [a, b] = raw.split('-').map(Number)
    testNums = Array.from({ length: b - a + 1 }, (_, i) => a + i)
  } else {
    testNums = raw.split(',').map(Number)
  }
}

const errors = []
const warnings = []
const seenQuestionIds = new Set()

function err(ctx, msg) {
  errors.push(`[${ctx}] ${msg}`)
}
function warn(ctx, msg) {
  warnings.push(`[${ctx}] ${msg}`)
}
function wc(text) {
  return String(text || '').trim().split(/\s+/).filter(Boolean).length
}
function modelWordCount(m) {
  if (!m) return 0
  if (typeof m === 'string') return wc(m)
  if (Array.isArray(m.paragraphs)) {
    return m.paragraphs.reduce((acc, p) => acc + wc(typeof p === 'string' ? p : p.text), 0)
  }
  return 0
}

function checkNoDashes(filePath, ctx) {
  const raw = readFileSync(filePath, 'utf8')
  if (raw.includes('\u2014')) err(ctx, 'Contains forbidden em dash (U+2014)')
  if (raw.includes('\u2013')) err(ctx, 'Contains forbidden en dash (U+2013)')
}

function validateVisual(visual, ctx) {
  if (!visual || typeof visual !== 'object') {
    err(ctx, 'Missing visual object')
    return
  }
  if (!VALID_VISUAL_KINDS.has(visual.kind)) {
    err(ctx, `Unknown visual kind "${visual.kind}"`)
    return
  }
  if (visual.kind === 'mixed') {
    if (!Array.isArray(visual.parts) || visual.parts.length < 2) {
      err(ctx, 'Mixed visual must have at least 2 parts')
    } else {
      visual.parts.forEach((p, i) => validateVisual(p, `${ctx}.parts[${i}]`))
    }
  } else if (visual.kind === 'line') {
    if (!Array.isArray(visual.xLabels) || visual.xLabels.length < 3) err(ctx, 'Line chart needs >=3 xLabels')
    if (!Array.isArray(visual.series) || visual.series.length < 2) err(ctx, 'Line chart needs >=2 series')
  } else if (visual.kind === 'bar') {
    if (!Array.isArray(visual.categories) || visual.categories.length < 3) err(ctx, 'Bar chart needs >=3 categories')
    if (!Array.isArray(visual.series) || visual.series.length < 2) err(ctx, 'Bar chart needs >=2 series')
  } else if (visual.kind === 'pie') {
    if (!Array.isArray(visual.pies) || visual.pies.length < 1) err(ctx, 'Pie chart needs >=1 pie')
  } else if (visual.kind === 'table') {
    if (!Array.isArray(visual.columns) || visual.columns.length < 3) err(ctx, 'Table needs >=3 columns')
    if (!Array.isArray(visual.rows) || visual.rows.length < 3) err(ctx, 'Table needs >=3 rows')
  } else if (visual.kind === 'process') {
    if (!Array.isArray(visual.steps) || visual.steps.length < 5) err(ctx, 'Process diagram needs >=5 steps')
  } else if (visual.kind === 'map') {
    if (!Array.isArray(visual.panels) || visual.panels.length !== 2) err(ctx, 'Map comparison needs 2 panels')
  } else if (visual.kind === 'listening-map') {
    if (!Array.isArray(visual.spots) || visual.spots.length < 5) err(ctx, 'Listening map needs >=5 lettered spots')
    if (!Array.isArray(visual.landmarks) || visual.landmarks.length < 3) err(ctx, 'Listening map needs >=3 landmarks')
  }
}

function validateQuestions(questions, ctx, { expectedNums, validParagraphIds, fullPassageText, isListening, mapSpotLetters }) {
  if (!Array.isArray(questions) || questions.length !== expectedNums.length) {
    err(ctx, `Expected ${expectedNums.length} questions, got ${questions?.length}`)
    return
  }
  questions.forEach((q, idx) => {
    const qCtx = `${ctx} Q${q?.num ?? idx + 1}`
    if (q.num !== expectedNums[idx]) err(qCtx, `Expected num ${expectedNums[idx]}, got ${q.num}`)
    if (!q.id) err(qCtx, 'Missing id')
    else if (seenQuestionIds.has(q.id)) err(qCtx, `Duplicate question id "${q.id}"`)
    else seenQuestionIds.add(q.id)

    if (!q.prompt || !String(q.prompt).trim()) err(qCtx, 'Missing prompt')
    if (!q.answer || !String(q.answer).trim()) err(qCtx, 'Missing answer')
    if (!q.why || wc(q.why) < 4) err(qCtx, 'Missing or overly short explanation (why)')

    if (isListening) {
      if (!validParagraphIds.has(q.paragraph)) {
        err(qCtx, `Transcript line id "${q.paragraph}" not found in part transcript`)
      }
      if (q.kind === 'map' && mapSpotLetters) {
        const ans = String(q.answer).trim().toUpperCase()
        if (!mapSpotLetters.has(ans)) err(qCtx, `Map answer "${ans}" not in visual spots [${[...mapSpotLetters]}]`)
      }
    } else {
      const isNG = String(q.answer).trim().toLowerCase() === 'not given'
      if (!isNG) {
        if (!q.evidenceQuote || String(q.evidenceQuote).trim().length < 12) {
          err(qCtx, 'Missing evidenceQuote (>=12 chars) for non-Not-Given reading question')
        } else if (!fullPassageText.includes(q.evidenceQuote)) {
          err(qCtx, `evidenceQuote is NOT an exact substring of the passage: "${q.evidenceQuote.slice(0, 70)}"`)
        }
      }
    }

    const choiceKinds = new Set(['tfng', 'ynng', 'mcq', 'multi', 'matching', 'matching-info', 'matching-features', 'headings', 'sentence-endings', 'wordbank', 'map'])
    if (choiceKinds.has(q.kind)) {
      if (!Array.isArray(q.options) || q.options.length < 3) {
        err(qCtx, `Choice kind "${q.kind}" requires options array (>=3)`)
      }
    }
    if (q.kind === 'gap' || q.kind === 'table' || q.kind === 'short') {
      if (Array.isArray(q.options) && q.options.length) {
        err(qCtx, `Completion kind "${q.kind}" should not have options array`)
      }
      if (!q.limitHint) err(qCtx, `Completion kind "${q.kind}" missing limitHint`)
    }
  })
}

let timingsMap = {}
if (checkAudio) {
  const tPath = join(SIM_DIR, 'audioTimingsSim25.js')
  if (existsSync(tPath)) {
    const mod = await import(pathToFileURL(tPath).href)
    timingsMap = mod.AUDIO_TIMINGS_SIM25 || {}
  }
}

let validatedFiles = 0

for (const num of testNums) {
  const pad = String(num).padStart(2, '0')

  if (partFilter === 'all' || partFilter === 'shared') {
    const fPath = join(SIM_DIR, `t${pad}-shared.js`)
    const ctx = `t${pad}-shared`
    if (!existsSync(fPath)) {
      err(ctx, 'File does not exist')
    } else {
      validatedFiles++
      checkNoDashes(fPath, ctx)
      const mod = await import(pathToFileURL(fPath).href)
      const data = mod.default || mod[`SIM_${pad}_SHARED`]
      if (!data?.listening?.parts || data.listening.parts.length !== 4) {
        err(ctx, `Expected 4 listening parts, got ${data?.listening?.parts?.length}`)
      } else {
        data.listening.parts.forEach((p, idx) => {
          const pCtx = `${ctx}:L-P${idx + 1}`
          if (!Array.isArray(p.transcript) || p.transcript.length < 8) {
            err(pCtx, `Transcript too short (${p.transcript?.length || 0} turns, need >=8)`)
          }
          const lineIds = new Set()
          let totalWords = 0
          ;(p.transcript || []).forEach((line, li) => {
            if (!line.id) err(pCtx, `Line ${li} missing id`)
            else lineIds.add(line.id)
            if (!VALID_VOICES.has(line.voiceKey)) err(pCtx, `Invalid voiceKey "${line.voiceKey}" on line ${line.id}`)
            totalWords += wc(line.text)
          })
          if (totalWords < 220) warn(pCtx, `Listening transcript slightly brief (${totalWords} words)`)
          let spotLetters = null
          if (p.visual) {
            validateVisual(p.visual, `${pCtx}.visual`)
            if (p.visual.kind === 'listening-map') {
              spotLetters = new Set((p.visual.spots || []).map((s) => String(s.letter).toUpperCase()))
            }
          }
          const expectedNums = Array.from({ length: 10 }, (_, i) => idx * 10 + i + 1)
          validateQuestions(p.questions, pCtx, {
            expectedNums,
            validParagraphIds: lineIds,
            isListening: true,
            mapSpotLetters: spotLetters,
          })
          if (checkAudio) {
            if (!p.audio || !existsSync(join(PUBLIC_DIR, p.audio))) {
              err(pCtx, `Missing audio file on disk: ${p.audio}`)
            }
            if (!timingsMap[p.audio]?.duration) {
              err(pCtx, `Missing timing metadata in audioTimingsSim25.js for ${p.audio}`)
            }
          }
        })
      }

      const sp = data?.speaking
      if (!sp?.part1 || !sp?.part2 || !sp?.part3) {
        err(ctx, 'Missing speaking part1, part2, or part3')
      } else {
        if (!Array.isArray(sp.part1.questions) || sp.part1.questions.length < 4) err(ctx, 'Speaking Part 1 needs >=4 questions')
        if (!sp.part2.prompt || !Array.isArray(sp.part2.bullets) || sp.part2.bullets.length < 4) err(ctx, 'Speaking Part 2 needs prompt + >=4 bullets')
        if (!Array.isArray(sp.part3.questions) || sp.part3.questions.length < 4) err(ctx, 'Speaking Part 3 needs >=4 questions')
        if (checkAudio) {
          for (const pk of ['part1', 'part2', 'part3']) {
            const rel = sp[pk]?.audio
            if (!rel || !existsSync(join(PUBLIC_DIR, rel))) err(ctx, `Missing speaking audio: ${rel}`)
          }
        }
      }
    }
  }

  if (partFilter === 'all' || partFilter === 'ac') {
    const fPath = join(SIM_DIR, `t${pad}-ac.js`)
    const ctx = `t${pad}-ac`
    if (!existsSync(fPath)) {
      err(ctx, 'File does not exist')
    } else {
      validatedFiles++
      checkNoDashes(fPath, ctx)
      const mod = await import(pathToFileURL(fPath).href)
      const data = mod.default || mod[`SIM_${pad}_AC`]
      const passages = data?.reading?.passages
      if (!Array.isArray(passages) || passages.length !== 3) {
        err(ctx, `Expected 3 Academic Reading passages, got ${passages?.length}`)
      } else {
        let qCursor = 1
        let totalReadWords = 0
        passages.forEach((pass, idx) => {
          const pCtx = `${ctx}:AC-R${idx + 1}`
          const pCount = pass.paragraphs?.length || 0
          if (pCount < 5 || pCount > 10) err(pCtx, `Expected 5-10 paragraphs, got ${pCount}`)
          const fullText = (pass.paragraphs || []).map((p) => p.text).join('\n\n')
          const pWords = wc(fullText)
          totalReadWords += pWords
          if (pWords < 520) err(pCtx, `Academic passage too short (${pWords} words, minimum 520)`)
          const qLen = pass.questions?.length || 0
          const expectedNums = Array.from({ length: qLen }, (_, i) => qCursor + i)
          qCursor += qLen
          validateQuestions(pass.questions, pCtx, {
            expectedNums,
            fullPassageText: fullText,
            isListening: false,
          })
        })
        if (qCursor - 1 !== 40) err(ctx, `Academic Reading must total 40 questions, got ${qCursor - 1}`)
        if (totalReadWords < 1750) err(ctx, `Total Academic Reading word count too low (${totalReadWords}, minimum 1750)`)
      }

      const tasks = data?.writing?.tasks
      if (!Array.isArray(tasks) || tasks.length !== 2) {
        err(ctx, 'Expected 2 Academic Writing tasks')
      } else {
        validateVisual(tasks[0].visual, `${ctx}:AC-W1.visual`)
        if (modelWordCount(tasks[0].band8Model) < 150) err(ctx, `Academic W1 model too short (${modelWordCount(tasks[0].band8Model)} words, need >=150)`)
        if (modelWordCount(tasks[1].band8Model) < 245) err(ctx, `Academic W2 model too short (${modelWordCount(tasks[1].band8Model)} words, need >=245)`)
      }
    }
  }

  if (partFilter === 'all' || partFilter === 'gt') {
    const fPath = join(SIM_DIR, `t${pad}-gt.js`)
    const ctx = `t${pad}-gt`
    if (!existsSync(fPath)) {
      err(ctx, 'File does not exist')
    } else {
      validatedFiles++
      checkNoDashes(fPath, ctx)
      const mod = await import(pathToFileURL(fPath).href)
      const data = mod.default || mod[`SIM_${pad}_GT`]
      const passages = data?.reading?.passages
      if (!Array.isArray(passages) || passages.length !== 3) {
        err(ctx, `Expected 3 GT Reading sections, got ${passages?.length}`)
      } else {
        let qCursor = 1
        passages.forEach((pass, idx) => {
          const pCtx = `${ctx}:GT-S${idx + 1}`
          const pCount = pass.paragraphs?.length || 0
          if (pCount < 5 || pCount > 10) err(pCtx, `Expected 5-10 paragraphs, got ${pCount}`)
          const fullText = (pass.paragraphs || []).map((p) => p.text).join('\n\n')
          const pWords = wc(fullText)
          const minW = idx === 2 ? 580 : 380
          if (pWords < minW) err(pCtx, `GT Section ${idx + 1} too short (${pWords} words, minimum ${minW})`)
          const qLen = pass.questions?.length || 0
          const expectedNums = Array.from({ length: qLen }, (_, i) => qCursor + i)
          qCursor += qLen
          validateQuestions(pass.questions, pCtx, {
            expectedNums,
            fullPassageText: fullText,
            isListening: false,
          })
        })
        if (qCursor - 1 !== 40) err(ctx, `GT Reading must total 40 questions, got ${qCursor - 1}`)
      }

      const tasks = data?.writing?.tasks
      if (!Array.isArray(tasks) || tasks.length !== 2) {
        err(ctx, 'Expected 2 GT Writing tasks')
      } else {
        if (!Array.isArray(tasks[0].bullets) || tasks[0].bullets.length < 3) err(ctx, 'GT W1 letter must have 3 bullets')
        if (modelWordCount(tasks[0].band8Model) < 150) err(ctx, `GT W1 letter model too short (${modelWordCount(tasks[0].band8Model)} words, need >=150)`)
        if (modelWordCount(tasks[1].band8Model) < 245) err(ctx, `GT W2 essay model too short (${modelWordCount(tasks[1].band8Model)} words, need >=245)`)
      }
    }
  }
}

console.log(`Validated ${validatedFiles} file(s) across tests [${testNums[0]}..${testNums[testNums.length - 1]}] (part=${partFilter}, checkAudio=${checkAudio}).`)
if (warnings.length) {
  console.log(`\nWarnings (${warnings.length}):`)
  warnings.slice(0, 30).forEach((w) => console.log('  WARN:', w))
}
if (errors.length) {
  console.error(`\nERRORS (${errors.length}):`)
  errors.slice(0, 80).forEach((e) => console.error('  ERR:', e))
  if (errors.length > 80) console.error(`  ...and ${errors.length - 80} more errors.`)
  process.exit(1)
}
console.log('ALL CHECKS PASSED!')
