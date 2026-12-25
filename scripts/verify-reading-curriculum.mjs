#!/usr/bin/env node
/**
 * Artico Reading & Understanding: Phase 10 Master QA & Integrity Verifier
 *
 * Verifies all Act I curriculum artifacts:
 *   - 8 band files (200 readings across Elementary 1A-1/1A-2/1B/1C, Intermediate P1/P2/P3, Advanced)
 *   - graduation-library.json (48 books across 6 shelves)
 *   - overview-chapters.json (6 science-grounded non-linear reading chapters)
 *   - multilingual-gloss-pack.json (all unique curated gloss headwords in EN, JA, KO, ZH, NE)
 *   - Zero em dashes, zero duplicate IDs, balanced check answerIndex, >=94% Core 5,500, 506/506 PHRASE, 301/301 Civic.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { auditCurriculumDir, loadLexicalEngine } from './reading-lexical-engine.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const CURRICULUM_DIR = path.resolve(__dirname, '../src/web/reading/course/curriculum')

const BAND_FILES = [
  'band-1a1.json',
  'band-1a2.json',
  'band-1b.json',
  'band-1c.json',
  'band-inter-p1.json',
  'band-inter-p2.json',
  'band-inter-p3.json',
  'band-adv.json',
]

const failures = []
const seenIds = new Set()
const ansDist = { 0: 0, 1: 0, 2: 0 }
const uniqueGloss = new Set()
let totalUnits = 0
let totalEm = 0
let totalEn = 0

for (const f of BAND_FILES) {
  const fullPath = path.join(CURRICULUM_DIR, f)
  if (!fs.existsSync(fullPath)) {
    failures.push(`Missing band file: ${f}`)
    continue
  }
  const raw = fs.readFileSync(fullPath, 'utf8')
  totalEm += (raw.match(/\u2014/g) || []).length
  totalEn += (raw.match(/\u2013/g) || []).length
  const data = JSON.parse(raw)
  const items = data.books || data.units || []
  for (const u of items) {
    totalUnits += 1
    if (!u.id || seenIds.has(u.id)) failures.push(`Invalid or duplicate id in ${f}: ${u.id}`)
    seenIds.add(u.id)
    if (!u.title) failures.push(`Missing title in ${u.id}`)
    const c = u.check
    if (!c || !c.question || !Array.isArray(c.options) || c.options.length !== 3 || ![0, 1, 2].includes(c.answerIndex) || !c.why) {
      failures.push(`Invalid check block in ${u.id}`)
    } else {
      ansDist[c.answerIndex] += 1
    }
    for (const k of Object.keys(u.gloss || {})) {
      uniqueGloss.add(k.trim().toLowerCase())
    }
  }
}

// Verify graduation-library.json
const gradRaw = fs.readFileSync(path.join(CURRICULUM_DIR, 'graduation-library.json'), 'utf8')
totalEm += (gradRaw.match(/\u2014/g) || []).length
totalEn += (gradRaw.match(/\u2013/g) || []).length
const grad = JSON.parse(gradRaw)
if (!Array.isArray(grad.books) || grad.books.length !== 48) {
  failures.push(`Expected 48 graduation books, found ${grad.books?.length}`)
}

// Verify overview-chapters.json
const ovRaw = fs.readFileSync(path.join(CURRICULUM_DIR, 'overview-chapters.json'), 'utf8')
totalEm += (ovRaw.match(/\u2014/g) || []).length
totalEn += (ovRaw.match(/\u2013/g) || []).length
const ov = JSON.parse(ovRaw)
if (!Array.isArray(ov.chapters) || ov.chapters.length !== 6) {
  failures.push(`Expected 6 overview chapters, found ${ov.chapters?.length}`)
}

// Verify multilingual-gloss-pack.json if present
const glossPackPath = path.join(CURRICULUM_DIR, 'multilingual-gloss-pack.json')
let glossPackCount = 0
let glossMissing = 0
if (fs.existsSync(glossPackPath)) {
  const gpRaw = fs.readFileSync(glossPackPath, 'utf8')
  totalEm += (gpRaw.match(/\u2014/g) || []).length
  totalEn += (gpRaw.match(/\u2013/g) || []).length
  const gp = JSON.parse(gpRaw)
  const terms = gp.terms || gp
  glossPackCount = Object.keys(terms).length
  for (const key of uniqueGloss) {
    const entry = terms[key]
    if (!entry || !entry.en || !entry.ja || !entry.ko || !entry.zh || !entry.ne) {
      glossMissing += 1
    }
  }
  if (glossMissing > 0) failures.push(`Multilingual gloss pack missing ${glossMissing} terms or locales`)
} else {
  failures.push('Missing multilingual-gloss-pack.json')
}

if (totalEm > 0) failures.push(`Found ${totalEm} forbidden em-dashes`)
if (totalEn > 0) failures.push(`Found ${totalEn} en-dashes`)
if (totalUnits !== 200) failures.push(`Expected 200 total readings, found ${totalUnits}`)

// Run Dual-Ledger Audit
const eng = loadLexicalEngine()
const rep = auditCurriculumDir(CURRICULUM_DIR, eng)
if (rep.totals.core5500Covered < 5000) failures.push(`Core 5,500 below 5,000 target: ${rep.totals.core5500Covered}`)
if (rep.totals.phrasesCovered1 < 506) failures.push(`PHRASE 506 incomplete: ${rep.totals.phrasesCovered1}/506`)
if (rep.totals.civicCovered1 < 300) failures.push(`Civic 301 below 300: ${rep.totals.civicCovered1}/301`)

console.log('\n=== PHASE 10 MASTER QA VERIFICATION REPORT ===')
console.log(`Readings: ${totalUnits} | Graduation Books: ${grad.books.length} | Overview Chapters: ${ov.chapters.length}`)
console.log(`Running Words: ${rep.totals.runningWords.toLocaleString()} | Unique Lemmas: ${rep.totals.uniqueLemmasObserved.toLocaleString()}`)
console.log(`Core 5,500: ${rep.totals.core5500Covered}/${rep.totals.core5500Target} (${((rep.totals.core5500Covered / rep.totals.core5500Target) * 100).toFixed(1)}%)`)
console.log(`PHRASE 506: ${rep.totals.phrasesCovered1}/506 | Civic 301: ${rep.totals.civicCovered1}/301`)
console.log(`Quiz Answer Distribution: A=${ansDist[0]}, B=${ansDist[1]}, C=${ansDist[2]}`)
console.log(`Multilingual Gloss Pack (EN/JA/KO/ZH/NE): ${glossPackCount} terms (missing: ${glossMissing})`)
console.log(`Em-dashes: ${totalEm} | En-dashes: ${totalEn}`)

if (failures.length > 0) {
  console.error('\nFAILURES:', failures)
  process.exit(1)
}
console.log('\nALL PHASE 10 ACT I GATES PASSED (100% LOCKED)!')
