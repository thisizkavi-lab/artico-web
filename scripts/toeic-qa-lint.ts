#!/usr/bin/env node
/**
 * Artico TOEIC L&R Psychometric, Schema, Media & ETS Coverage Linter (Gate A).
 *
 * Audits study, practice, diagnostic, and mock TOEIC banks against
 * scripts/toeic-pattern-matrix.json:
 *   - Zero em dashes (\u2014) anywhere
 *   - Answer-key distribution (21-29% A-D; 28-39% A-C in P2), max consecutive <= 3,
 *     and Practice set max share <= 40% (4-opt) / <= 45% (3-opt)
 *   - Option-length bias ratio (mean key words / mean distractor words within 0.88..1.15)
 *   - 4-accent quota balance (25% +- 5% US / UK / CA / AU)
 *   - Part 1 B&W safety (zero chromatic hue words, zero SVGs, valid JPGs)
 *   - Part 5 clause-skeleton chunks (>= 3) & L1 trap presence
 *   - Part 6 mandatory 1 sentence-insertion per text
 *   - Part 7 verbatim evidence-span matching against document text
 *   - Bilingual EN + JA explanations on every option
 *   - Ordered verbatim ToeicAnnotatedText mark validation ([BAD_MARK])
 *   - Duplicate prompt/sentence and duplicate entity (names/emails/companies) detection
 *   - No-spoiler practice set title check
 *   - Valid patternId against scripts/toeic-pattern-matrix.json (111 patterns)
 *   - Study scope (--scope=study, included in --scope=all): 25 lessons + chapters,
 *     zero SVGs, zero .m4a, valid links, verbatim marks
 *   - ETS 111-pattern Coverage Heatmap (>= minPractice / >= 3x on --scope=all / --scope=practice)
 *
 * Usage:
 *   node scripts/toeic-qa-lint.ts [--json] [--strict] [--scope=all|live|draft|practice|study|diag|mock01|mock02|mock03|mock04|mock05]
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

interface PatternDef {
  readonly id: string
  readonly minPractice?: number
}

interface PatternMatrix {
  readonly parts: Record<string, { readonly patterns?: readonly PatternDef[] }>
}

interface TimingEntry {
  readonly out: string
  readonly duration: number
  readonly timings?: readonly unknown[]
}

const ROOT = resolve(import.meta.dirname, '..')
const PUBLIC_DIR = resolve(ROOT, 'public')
const MATRIX = JSON.parse(readFileSync(resolve(ROOT, 'scripts/toeic-pattern-matrix.json'), 'utf8')) as PatternMatrix
const TIMINGS = JSON.parse(
  readFileSync(resolve(ROOT, 'src/web/toeic/audioTimings.generated.json'), 'utf8'),
) as Record<string, TimingEntry>
const TIMING_BY_OUT = new Map<string, TimingEntry>(Object.values(TIMINGS).map((e) => [e.out, e]))

const VALID_PATTERN_IDS = new Set<string>()
for (const partObj of Object.values(MATRIX.parts)) {
  for (const p of partObj.patterns || []) {
    VALID_PATTERN_IDS.add(p.id)
  }
}

// Chromatic hue words invisible in grayscale ETS exam booklets (black/white/dark/light/striped ARE visible)
const CHROMATIC_HUE_RE = /\b(red|blue|green|yellow|orange|purple|pink|violet|teal|navy|maroon|crimson|turquoise|cyan|magenta|beige|tan|brown|gold|golden|scarlet|emerald)\b/i
const SPOILER_TITLE_RE = /\b(trap|traps|echo|homophone|polarity|reversal|hypernyms?)\b|ひっかけ|トラップ/i
const EMAIL_RE = /\b[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}\b/g
const PERSON_RE = /\b(?:Mr\.|Ms\.|Mrs\.|Dr\.|Prof\.)[ \t]+[A-Z][a-z]{2,}(?:[ \t]+[A-Z][a-z]{2,})?\b/g
const COMPANY_RE = /\b[A-Z][a-zA-Z0-9&'-]+(?:[ \t]+[A-Z][a-zA-Z0-9&'-]+){0,3}[ \t]+(?:Inc\.|Corp\.|LLC|Ltd\.|Co\.|Associates|Logistics|Holdings|Solutions|Enterprises|Industries|Systems|Technologies|Consulting|Group|Manufacturing|Airlines|Motors)\b/g
const ASCII_ALNUM_RE = /[A-Za-z0-9]/
const ATTRIBUTION_CLUTTER_RE = /\b(?:CC\s*BY(?:-SA|-NC|-ND)?|Wikimedia|Unsplash)\b/i

const args = process.argv.slice(2)
const JSON_OUT = args.includes('--json')
const STRICT = args.includes('--strict')
const SCOPE = (args.find((a) => a.startsWith('--scope=')) || '--scope=all').split('=')[1]
const VALID_SCOPES = new Set(['all', 'live', 'draft', 'practice', 'study', 'diag', 'mock01', 'mock02', 'mock03', 'mock04', 'mock05'])

interface AuditBucket {
  totalQuestions: number
  keyCounts4: Record<'A' | 'B' | 'C' | 'D', number>
  keyCounts3: Record<'A' | 'B' | 'C', number>
  keyCounts: Record<'A' | 'B' | 'C' | 'D', number>
  maxConsecutive: number
  _lastKey: string | null
  _run: number
  keyWordSum: number
  keyOptCount: number
  distWordSum: number
  distOptCount: number
  accents: Record<'US' | 'UK' | 'CA' | 'AU', number>
  partStats: Record<number, {
    questions: number
    keyCounts4: Record<'A' | 'B' | 'C' | 'D', number>
    keyCounts3: Record<'A' | 'B' | 'C', number>
    keyWordSum: number
    keyOptCount: number
    distWordSum: number
    distOptCount: number
    accents: Record<'US' | 'UK' | 'CA' | 'AU', number>
  }>
  svgPhotos: number
  jpgPhotos: number
  missingPhotos: number
  colorWordP1: number
  missingJaExplain: number
  badMarks: number
  sliceMarks: number
  missingChunksP5: number
  missingL1TrapP5: number
  missingP6Insertion: number
  unmatchedP7Evidence: number
  spoilerTitles: number
  duplicatePrompts: number
  duplicateEntities: number
  missingPatternId: number
  unknownPatternId: number
  badRemedialLinks: number
  missingAudio: number
  missingTimings: number
  timingTurnMismatches: number
  badEvidenceTurns: number
  attributionClutter: number
  studyM4aCount: number
  studySvgCount: number
  studyBadLinks: number
  errors: string[]
  warnings: string[]
  patternCounts: Record<string, number>
  genreCounts: Record<string, number>
  _seenPrompts: Map<string, string>
}

function wordCount(str: unknown): number {
  return String(str || '').trim().split(/\s+/).filter(Boolean).length
}

function normText(str: unknown): string {
  return String(str || '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
}

function collectDocText(docs: readonly any[] = []): string {
  const out: string[] = []
  for (const doc of docs) {
    if (!doc) continue
    if (doc.title) out.push(doc.title)
    if (doc.subtitle) out.push(doc.subtitle)
    if (doc.url) out.push(doc.url)
    if (Array.isArray(doc.meta)) {
      for (const pair of doc.meta) {
        if (Array.isArray(pair)) out.push(pair.join(' '))
        else out.push(String(pair))
      }
    }
    if (Array.isArray(doc.paragraphs)) {
      for (const p of doc.paragraphs) {
        if (typeof p === 'string') out.push(p)
        else if (Array.isArray(p)) out.push(p.map((s: any) => (typeof s === 'string' ? s : s?.text || '')).join(' '))
      }
    }
    if (Array.isArray(doc.bullets)) out.push(...doc.bullets)
    if (doc.footerNote) out.push(doc.footerNote)
    if (doc.table?.headers) out.push(...doc.table.headers.map(String))
    if (doc.table?.rows) {
      for (const r of doc.table.rows) out.push(...r.map(String))
    }
    if (Array.isArray(doc.messages)) {
      for (const m of doc.messages) {
        if (m.sender) out.push(m.sender)
        if (m.time) out.push(m.time)
        if (m.text) out.push(m.text)
      }
    }
  }
  return normText(out.join(' '))
}

function collectStrings(obj: unknown, out: string[] = []): string[] {
  if (typeof obj === 'string') {
    out.push(obj)
    return out
  }
  if (Array.isArray(obj)) {
    for (const v of obj) collectStrings(v, out)
    return out
  }
  if (obj && typeof obj === 'object') {
    for (const v of Object.values(obj)) collectStrings(v, out)
  }
  return out
}

function scanEmDashes(obj: unknown, pathStr: string, bucket: AuditBucket): void {
  if (typeof obj === 'string') {
    if (obj.includes('\u2014')) {
      bucket.errors.push(`[EM_DASH] ${pathStr}: contains em dash`)
    }
    return
  }
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => scanEmDashes(v, `${pathStr}[${i}]`, bucket))
    return
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      scanEmDashes(v, `${pathStr}.${k}`, bucket)
    }
  }
}

function addGateAFinding(bucket: AuditBucket, msg: string): void {
  if (STRICT) bucket.errors.push(msg)
  else bucket.warnings.push(msg)
}

function validateOrderedMarks(
  text: unknown,
  marks: unknown,
  fieldName: string,
  ctx: string,
  bucket: AuditBucket,
): void {
  if (!Array.isArray(marks) || marks.length === 0) return
  if (typeof text !== 'string' || !text.length) {
    bucket.badMarks += 1
    addGateAFinding(bucket, `[BAD_MARK] ${ctx}.${fieldName}: paired text is missing`)
    return
  }
  let cursor = 0
  for (let i = 0; i < marks.length; i += 1) {
    const entry = marks[i]
    if (!Array.isArray(entry) || entry.length < 2) {
      bucket.badMarks += 1
      addGateAFinding(bucket, `[BAD_MARK] ${ctx}.${fieldName}[${i}]: invalid mark tuple`)
      continue
    }
    const [phrase, kind] = entry
    if (typeof phrase !== 'string' || !phrase) {
      bucket.badMarks += 1
      addGateAFinding(bucket, `[BAD_MARK] ${ctx}.${fieldName}[${i}]: empty mark phrase`)
      continue
    }
    if (kind !== 'cue' && kind !== 'trap' && kind !== 'answer') {
      bucket.badMarks += 1
      addGateAFinding(bucket, `[BAD_MARK] ${ctx}.${fieldName}[${i}]: invalid mark kind "${String(kind)}"`)
    }
    const idx = text.indexOf(phrase, cursor)
    if (idx < 0) {
      bucket.badMarks += 1
      addGateAFinding(
        bucket,
        `[BAD_MARK] ${ctx}.${fieldName}[${i}]: "${phrase}" not found in strict left-to-right order from index ${cursor}`,
      )
    } else {
      const startsAlnum = ASCII_ALNUM_RE.test(phrase[0])
      const endsAlnum = ASCII_ALNUM_RE.test(phrase[phrase.length - 1])
      const prevChar = idx > 0 ? text[idx - 1] : ''
      const nextChar = idx + phrase.length < text.length ? text[idx + phrase.length] : ''
      if (
        (startsAlnum && prevChar && ASCII_ALNUM_RE.test(prevChar)) ||
        (endsAlnum && nextChar && ASCII_ALNUM_RE.test(nextChar))
      ) {
        bucket.sliceMarks += 1
        addGateAFinding(
          bucket,
          `[SLICE_MARK] ${ctx}.${fieldName}[${i}]: "${phrase}" slices mid-word in "${text.slice(Math.max(0, idx - 8), Math.min(text.length, idx + phrase.length + 8))}"`,
        )
      }
      cursor = idx + phrase.length
    }
  }
}

function makeBucket(): AuditBucket {
  return {
    totalQuestions: 0,
    keyCounts4: { A: 0, B: 0, C: 0, D: 0 },
    keyCounts3: { A: 0, B: 0, C: 0 },
    keyCounts: { A: 0, B: 0, C: 0, D: 0 },
    maxConsecutive: 0,
    _lastKey: null,
    _run: 0,
    keyWordSum: 0,
    keyOptCount: 0,
    distWordSum: 0,
    distOptCount: 0,
    accents: { US: 0, UK: 0, CA: 0, AU: 0 },
    partStats: {},
    svgPhotos: 0,
    jpgPhotos: 0,
    missingPhotos: 0,
    colorWordP1: 0,
    missingJaExplain: 0,
    badMarks: 0,
    sliceMarks: 0,
    missingChunksP5: 0,
    missingL1TrapP5: 0,
    missingP6Insertion: 0,
    unmatchedP7Evidence: 0,
    spoilerTitles: 0,
    duplicatePrompts: 0,
    duplicateEntities: 0,
    missingPatternId: 0,
    unknownPatternId: 0,
    badRemedialLinks: 0,
    missingAudio: 0,
    missingTimings: 0,
    timingTurnMismatches: 0,
    badEvidenceTurns: 0,
    attributionClutter: 0,
    studyM4aCount: 0,
    studySvgCount: 0,
    studyBadLinks: 0,
    errors: [],
    warnings: [],
    patternCounts: {},
    genreCounts: {},
    _seenPrompts: new Map(),
  }
}

function ensurePartStat(bucket: AuditBucket, part: number) {
  if (!bucket.partStats[part]) {
    bucket.partStats[part] = {
      questions: 0,
      keyCounts4: { A: 0, B: 0, C: 0, D: 0 },
      keyCounts3: { A: 0, B: 0, C: 0 },
      keyWordSum: 0,
      keyOptCount: 0,
      distWordSum: 0,
      distOptCount: 0,
      accents: { US: 0, UK: 0, CA: 0, AU: 0 },
    }
  }
  return bucket.partStats[part]
}

function recordKey(bucket: AuditBucket, key: string, part: number, optionCount: number): void {
  bucket.totalQuestions += 1
  if (key in bucket.keyCounts) bucket.keyCounts[key as 'A' | 'B' | 'C' | 'D'] += 1
  const ps = ensurePartStat(bucket, part)
  ps.questions += 1
  if (optionCount === 3) {
    if (key in bucket.keyCounts3) {
      bucket.keyCounts3[key as 'A' | 'B' | 'C'] += 1
      ps.keyCounts3[key as 'A' | 'B' | 'C'] += 1
    }
  } else if (key in bucket.keyCounts4) {
    bucket.keyCounts4[key as 'A' | 'B' | 'C' | 'D'] += 1
    ps.keyCounts4[key as 'A' | 'B' | 'C' | 'D'] += 1
  }
  if (key === bucket._lastKey) {
    bucket._run += 1
  } else {
    bucket._lastKey = key
    bucket._run = 1
  }
  if (bucket._run > bucket.maxConsecutive) bucket.maxConsecutive = bucket._run
}

function recordPattern(bucket: AuditBucket, item: any, ctx: string): void {
  const pids: string[] = []
  if (item.patternId) pids.push(item.patternId)
  if (Array.isArray(item.patternIds)) pids.push(...item.patternIds)
  if (pids.length === 0) {
    bucket.missingPatternId += 1
    addGateAFinding(bucket, `[MISSING_PATTERN_ID] ${ctx}: missing patternId`)
  } else {
    for (const p of pids) {
      if (!VALID_PATTERN_IDS.has(p)) {
        bucket.unknownPatternId += 1
        addGateAFinding(bucket, `[UNKNOWN_PATTERN_ID] ${ctx}: unknown patternId "${p}"`)
      } else {
        bucket.patternCounts[p] = (bucket.patternCounts[p] || 0) + 1
      }
    }
  }
}

function recordAccents(bucket: AuditBucket, accents: unknown, part: number): void {
  if (!Array.isArray(accents)) return
  const ps = ensurePartStat(bucket, part)
  for (const a of accents) {
    const code = String(a).toUpperCase()
    if (code === 'US' || code === 'UK' || code === 'CA' || code === 'AU') {
      bucket.accents[code] += 1
      ps.accents[code] += 1
    }
  }
}

function auditOptions(bucket: AuditBucket, item: any, expectedCount: number, ctx: string, part: number): void {
  const opts: any[] = item.options || []
  if (opts.length !== expectedCount) {
    bucket.errors.push(`[OPT_COUNT] ${ctx}: expected ${expectedCount} options, got ${opts.length}`)
  }
  const keyOpt = opts.find((o) => o.key === item.correctKey)
  if (!keyOpt) {
    bucket.errors.push(`[BAD_KEY] ${ctx}: correctKey "${item.correctKey}" missing from options`)
  }
  recordKey(bucket, item.correctKey, part, expectedCount)
  const ps = ensurePartStat(bucket, part)

  for (const o of opts) {
    const wc = wordCount(o.text)
    if (o.key === item.correctKey) {
      bucket.keyWordSum += wc
      bucket.keyOptCount += 1
      ps.keyWordSum += wc
      ps.keyOptCount += 1
    } else {
      bucket.distWordSum += wc
      bucket.distOptCount += 1
      ps.distWordSum += wc
      ps.distOptCount += 1
    }
    if (!o.explain || !String(o.explain).trim()) {
      bucket.errors.push(`[NO_EN_EXPLAIN] ${ctx} (${o.key}): missing English explain`)
    }
    if (!o.jaExplain || !String(o.jaExplain).trim()) {
      bucket.missingJaExplain += 1
      addGateAFinding(bucket, `[NO_JA_EXPLAIN] ${ctx} (${o.key}): missing Japanese jaExplain`)
    }
    validateOrderedMarks(o.explain, o.explainMarks, 'explainMarks', `${ctx}(${o.key})`, bucket)
    validateOrderedMarks(o.jaExplain, o.jaExplainMarks, 'jaExplainMarks', `${ctx}(${o.key})`, bucket)
    if (part === 1 && CHROMATIC_HUE_RE.test(o.text || '')) {
      const m = (o.text || '').match(CHROMATIC_HUE_RE)
      bucket.colorWordP1 += 1
      addGateAFinding(bucket, `[P1_COLOR_WORD] ${ctx} (${o.key}): chromatic hue "${m?.[0]}" in "${o.text}"`)
    }
  }

  validateOrderedMarks(item.l1Trap, item.l1TrapMarks, 'l1TrapMarks', ctx, bucket)
  validateOrderedMarks(item.jaL1Trap, item.jaL1TrapMarks, 'jaL1TrapMarks', ctx, bucket)
  validateOrderedMarks(item.cohesionNote, item.cohesionNoteMarks, 'cohesionNoteMarks', ctx, bucket)
  validateOrderedMarks(item.jaCohesionNote, item.jaCohesionNoteMarks, 'jaCohesionNoteMarks', ctx, bucket)
}

function checkDuplicatePrompt(bucket: AuditBucket, text: unknown, ctx: string): void {
  const n = normText(text)
  if (n.length < 18) return
  if (bucket._seenPrompts.has(n)) {
    bucket.duplicatePrompts += 1
    addGateAFinding(bucket, `[DUP_PROMPT] ${ctx} duplicates ${bucket._seenPrompts.get(n)}`)
  } else {
    bucket._seenPrompts.set(n, ctx)
  }
}

function checkDuplicateEntitiesAcrossUnits(
  bucket: AuditBucket,
  units: readonly { readonly unitId: string; readonly payload: unknown }[],
  scopeLabel: string,
): void {
  const seenEmails = new Map<string, string>()
  const seenPeople = new Map<string, string>()
  const seenCompanies = new Map<string, string>()

  for (const { unitId, payload } of units) {
    const corpus = collectStrings(payload).join('\n')
    const unitEmails = new Set((corpus.match(EMAIL_RE) || []).map((e) => e.toLowerCase()))
    const unitPeople = new Set((corpus.match(PERSON_RE) || []).map((p) => p.replace(/\s+/g, ' ').trim()))
    const unitCompanies = new Set((corpus.match(COMPANY_RE) || []).map((c) => c.replace(/\s+/g, ' ').trim()))

    for (const email of unitEmails) {
      if (seenEmails.has(email) && seenEmails.get(email) !== unitId) {
        bucket.duplicateEntities += 1
        addGateAFinding(bucket, `[DUP_ENTITY] ${scopeLabel}: duplicate email "${email}" in ${unitId} and ${seenEmails.get(email)}`)
      } else {
        seenEmails.set(email, unitId)
      }
    }
    for (const person of unitPeople) {
      if (seenPeople.has(person) && seenPeople.get(person) !== unitId) {
        bucket.duplicateEntities += 1
        addGateAFinding(bucket, `[DUP_ENTITY] ${scopeLabel}: duplicate person "${person}" in ${unitId} and ${seenPeople.get(person)}`)
      } else {
        seenPeople.set(person, unitId)
      }
    }
    for (const company of unitCompanies) {
      if (seenCompanies.has(company) && seenCompanies.get(company) !== unitId) {
        bucket.duplicateEntities += 1
        addGateAFinding(bucket, `[DUP_ENTITY] ${scopeLabel}: duplicate company "${company}" in ${unitId} and ${seenCompanies.get(company)}`)
      } else {
        seenCompanies.set(company, unitId)
      }
    }
  }
}

function checkRemedialLessonId(
  bucket: AuditBucket,
  remedialLessonId: unknown,
  expectedSection: 'listening' | 'reading',
  ctx: string,
  studySectionById: Map<string, 'listening' | 'reading'>,
): void {
  if (typeof remedialLessonId !== 'string' || !remedialLessonId.trim()) {
    bucket.badRemedialLinks += 1
    addGateAFinding(bucket, `[BAD_REMEDIAL_LINK] ${ctx}: missing remedialLessonId`)
    return
  }
  const actualSection = studySectionById.get(remedialLessonId)
  if (!actualSection) {
    bucket.badRemedialLinks += 1
    addGateAFinding(bucket, `[BAD_REMEDIAL_LINK] ${ctx}: unknown remedialLessonId "${remedialLessonId}"`)
    return
  }
  const expectedPrefix = expectedSection === 'listening' ? 'l' : 'r'
  if (actualSection !== expectedSection || !remedialLessonId.startsWith(expectedPrefix)) {
    bucket.badRemedialLinks += 1
    addGateAFinding(
      bucket,
      `[BAD_REMEDIAL_LINK] ${ctx}: cross-section remedialLessonId "${remedialLessonId}" for ${expectedSection}`,
    )
  }
}

function auditListeningAudio(
  bucket: AuditBucket,
  audioSrc: unknown,
  ctx: string,
  opts: { requireMp3OnDisk: boolean; turns?: readonly any[] },
): void {
  if (typeof audioSrc !== 'string' || !audioSrc.trim()) {
    bucket.missingAudio += 1
    addGateAFinding(bucket, `[NO_AUDIO_SRC] ${ctx}: missing audioSrc`)
    return
  }
  const normAudio = audioSrc.replace(/^\/+/, '')
  const timingRec = TIMING_BY_OUT.get(normAudio)
  if (!timingRec) {
    bucket.missingTimings += 1
    addGateAFinding(bucket, `[NO_TIMING] ${ctx}: missing audioTimings entry for ${normAudio}`)
  }
  if (opts.requireMp3OnDisk) {
    if (!normAudio.endsWith('.mp3')) {
      bucket.missingAudio += 1
      addGateAFinding(bucket, `[AUDIO_NOT_MP3] ${ctx}: expected .mp3 audioSrc, got ${normAudio}`)
    } else if (!existsSync(resolve(PUBLIC_DIR, normAudio))) {
      bucket.missingAudio += 1
      addGateAFinding(bucket, `[MISSING_AUDIO] ${ctx}: audio file not present in public/${normAudio}`)
    }
  }
  if (Array.isArray(opts.turns) && timingRec) {
    const timingCount = timingRec.timings?.length || 0
    if (timingCount !== opts.turns.length) {
      bucket.timingTurnMismatches += 1
      addGateAFinding(
        bucket,
        `[TIMING_TURN_MISMATCH] ${ctx}: timings.length (${timingCount}) !== turns.length (${opts.turns.length})`,
      )
    }
  }
}

function auditAttributionsFile(bucket: AuditBucket): void {
  const attrPath = resolve(PUBLIC_DIR, 'assets/toeic/part1/photos/ATTRIBUTIONS.md')
  if (!existsSync(attrPath)) return
  const content = readFileSync(attrPath, 'utf8')
  if (ATTRIBUTION_CLUTTER_RE.test(content)) {
    bucket.attributionClutter += 1
    addGateAFinding(
      bucket,
      '[ATTRIBUTIONS_CLUTTER] public/assets/toeic/part1/photos/ATTRIBUTIONS.md: contains CC BY / Wikimedia / Unsplash clutter',
    )
  }
}

function auditPart1Item(
  bucket: AuditBucket,
  item: any,
  ctx: string,
  requirePattern = true,
  checkAudioDisk = false,
): void {
  scanEmDashes(item, ctx, bucket)
  if (requirePattern) recordPattern(bucket, item, ctx)
  recordAccents(bucket, item.accents, 1)
  auditListeningAudio(bucket, item.audioSrc, ctx, { requireMp3OnDisk: checkAudioDisk })
  const creditBlob = `${item.photo?.credit || ''} ${item.rights ? JSON.stringify(item.rights) : ''}`
  if (ATTRIBUTION_CLUTTER_RE.test(creditBlob)) {
    bucket.attributionClutter += 1
    addGateAFinding(bucket, `[PHOTO_ATTRIBUTION_CLUTTER] ${ctx}: stock/CC attribution clutter in photo.credit or rights`)
  }
  const src = item.photo?.src || ''
  if (src.endsWith('.svg')) {
    bucket.svgPhotos += 1
    addGateAFinding(bucket, `[P1_SVG] ${ctx}: cartoon SVG (${src}) needs real 4:3 documentary photo`)
  } else if (src.endsWith('.jpg') || src.endsWith('.jpeg') || src.endsWith('.png') || src.endsWith('.webp')) {
    bucket.jpgPhotos += 1
    if (!existsSync(resolve(PUBLIC_DIR, src.replace(/^\/+/, '')))) {
      bucket.missingPhotos += 1
      addGateAFinding(bucket, `[P1_MISSING_PHOTO] ${ctx}: file not present in public/${src}`)
    }
  } else {
    bucket.errors.push(`[P1_BAD_PHOTO] ${ctx}: invalid photo src "${src}"`)
  }
  auditOptions(bucket, item, 4, ctx, 1)
}

function auditPart2Item(
  bucket: AuditBucket,
  item: any,
  ctx: string,
  requirePattern = true,
  checkAudioDisk = false,
): void {
  scanEmDashes(item, ctx, bucket)
  if (requirePattern) recordPattern(bucket, item, ctx)
  recordAccents(bucket, item.accents, 2)
  auditListeningAudio(bucket, item.audioSrc, ctx, { requireMp3OnDisk: checkAudioDisk })
  checkDuplicatePrompt(bucket, item.promptText, ctx)
  auditOptions(bucket, item, 3, ctx, 2)
}

function auditPart34Group(
  bucket: AuditBucket,
  group: any,
  part: number,
  ctx: string,
  requirePattern = true,
  checkAudioDisk = false,
): void {
  scanEmDashes(group, ctx, bucket)
  recordAccents(bucket, group.accents, part)
  if (group.genre) bucket.genreCounts[group.genre] = (bucket.genreCounts[group.genre] || 0) + 1
  const qs = group.questions || []
  if (qs.length !== 3) {
    bucket.errors.push(`[P${part}_QCOUNT] ${ctx}: expected 3 questions, got ${qs.length}`)
  }
  auditListeningAudio(bucket, group.audioSrc, ctx, {
    requireMp3OnDisk: checkAudioDisk,
    turns: Array.isArray(group.turns) ? group.turns : undefined,
  })
  for (const q of qs) {
    const qCtx = `${ctx}#Q${q.number ?? '?'}`
    if (q.evidenceTurn !== undefined && q.evidenceTurn !== null) {
      const turnCount = Array.isArray(group.turns) ? group.turns.length : 0
      if (!Number.isInteger(q.evidenceTurn) || q.evidenceTurn < 0 || q.evidenceTurn >= turnCount) {
        bucket.badEvidenceTurns += 1
        addGateAFinding(
          bucket,
          `[BAD_EVIDENCE_TURN] ${qCtx}: evidenceTurn=${q.evidenceTurn} out of bounds for ${turnCount} turns`,
        )
      }
    }
    if (requirePattern) recordPattern(bucket, q, qCtx)
    checkDuplicatePrompt(bucket, `${group.id || ctx}:${q.prompt}`, qCtx)
    auditOptions(bucket, q, 4, qCtx, part)
  }
}

function auditPart5Item(bucket: AuditBucket, item: any, ctx: string, requirePattern = true): void {
  scanEmDashes(item, ctx, bucket)
  if (requirePattern) recordPattern(bucket, item, ctx)
  checkDuplicatePrompt(bucket, item.sentence, ctx)
  if (!/(_{3,}|-{4,})/.test(item.sentence || '')) {
    bucket.errors.push(`[P5_NO_BLANK] ${ctx}: sentence missing blank marker`)
  }
  if (!Array.isArray(item.chunks) || item.chunks.length < 3) {
    bucket.missingChunksP5 += 1
    addGateAFinding(bucket, `[P5_NO_CHUNKS] ${ctx}: missing >= 3 clause-skeleton chunks`)
  }
  if (!item.l1Trap && !item.jaL1Trap) {
    bucket.missingL1TrapP5 += 1
    addGateAFinding(bucket, `[P5_NO_L1_TRAP] ${ctx}: missing l1Trap / jaL1Trap`)
  }
  auditOptions(bucket, item, 4, ctx, 5)
}

function auditPart6Group(bucket: AuditBucket, group: any, ctx: string, requirePattern = true): void {
  scanEmDashes(group, ctx, bucket)
  const genre = group.doc?.genre
  if (genre) bucket.genreCounts[`p6:${genre}`] = (bucket.genreCounts[`p6:${genre}`] || 0) + 1
  const blanks = group.blanks || []
  if (blanks.length !== 4) {
    bucket.errors.push(`[P6_BLANKS] ${ctx}: expected 4 blanks, got ${blanks.length}`)
  }
  let insertionCount = 0
  for (const b of blanks) {
    const bCtx = `${ctx}#B${b.number ?? '?'}`
    if (requirePattern) recordPattern(bucket, b, bCtx)
    const avgWords = (b.options || []).reduce((s: number, o: any) => s + wordCount(o.text), 0) / Math.max(1, (b.options || []).length)
    if (b.isInsertion || avgWords >= 6) insertionCount += 1
    auditOptions(bucket, b, 4, bCtx, 6)
  }
  if (insertionCount !== 1) {
    bucket.missingP6Insertion += 1
    addGateAFinding(bucket, `[P6_NO_INSERTION] ${ctx}: expected exact 1 full-sentence insertion blank, got ${insertionCount}`)
  }
}

function auditPart7Group(bucket: AuditBucket, group: any, ctx: string, requirePattern = true): void {
  scanEmDashes(group, ctx, bucket)
  const docs = group.docs || []
  for (const d of docs) {
    if (d.genre) bucket.genreCounts[`p7:${d.genre}`] = (bucket.genreCounts[`p7:${d.genre}`] || 0) + 1
  }
  const haystack = collectDocText(docs)
  for (const q of group.questions || []) {
    const qCtx = `${ctx}#Q${q.number ?? '?'}`
    if (requirePattern) recordPattern(bucket, q, qCtx)
    checkDuplicatePrompt(bucket, `${docs[0]?.title || ''}:${q.prompt}`, qCtx)
    const evList = Array.isArray(q.evidence) ? q.evidence : typeof q.evidence === 'string' ? [q.evidence] : []
    for (const ev of evList) {
      const needle = normText(ev)
      if (needle.length >= 3 && !haystack.includes(needle)) {
        bucket.unmatchedP7Evidence += 1
        addGateAFinding(bucket, `[P7_EVIDENCE_MISMATCH] ${qCtx}: evidence "${ev}" not found verbatim in docs`)
      }
    }
    auditOptions(bucket, q, 4, qCtx, 7)
  }
}

function checkSetKeyBalance(bucket: AuditBucket, items: readonly any[], optionCount: number, ctx: string): void {
  if (!items.length) return
  const counts: Record<string, number> = {}
  let lastKey: string | null = null
  let run = 0
  let maxRun = 0
  for (const it of items) {
    const k = it.correctKey
    if (!k) continue
    counts[k] = (counts[k] || 0) + 1
    if (k === lastKey) run += 1
    else {
      lastKey = k
      run = 1
    }
    if (run > maxRun) maxRun = run
  }
  if (maxRun > 3) {
    addGateAFinding(bucket, `[KEY_STREAK] ${ctx}: maxConsecutive=${maxRun} > 3`)
  }
  if (items.length >= 3) {
    const maxShare = Math.max(...Object.values(counts)) / items.length
    const limit = optionCount === 3 ? 0.45 : 0.40
    if (maxShare > limit) {
      addGateAFinding(
        bucket,
        `[SET_KEY_BALANCE] ${ctx}: max option share ${(maxShare * 100).toFixed(1)}% exceeds ${Math.round(limit * 100)}%`,
      )
    }
  }
}

function checkPsychometricThresholds(bucket: AuditBucket, label: string, kind: 'practice' | 'mock'): void {
  if (bucket.maxConsecutive > 3) {
    addGateAFinding(bucket, `[KEY_STREAK] ${label}: maxConsecutive=${bucket.maxConsecutive} > 3`)
  }

  // Length bias check
  const meanKey = bucket.keyOptCount ? bucket.keyWordSum / bucket.keyOptCount : 0
  const meanDist = bucket.distOptCount ? bucket.distWordSum / bucket.distOptCount : 0
  const lenRatio = meanDist ? +(meanKey / meanDist).toFixed(3) : 1
  if (bucket.totalQuestions >= 20 && (lenRatio < 0.88 || lenRatio > 1.15)) {
    addGateAFinding(bucket, `[LENGTH_BIAS] ${label}: lenBias=${lenRatio} outside 0.88..1.15`)
  }

  if (kind === 'mock') {
    const total4 = Object.values(bucket.keyCounts4).reduce((a, c) => a + c, 0)
    if (total4 >= 100) {
      for (const [k, v] of Object.entries(bucket.keyCounts4)) {
        const share = v / total4
        if (share < 0.21 || share > 0.29) {
          addGateAFinding(bucket, `[KEY_BALANCE_4OPT] ${label}: ${k}=${(share * 100).toFixed(1)}% outside 21-29%`)
        }
      }
    }
    const total3 = Object.values(bucket.keyCounts3).reduce((a, c) => a + c, 0)
    if (total3 >= 20) {
      for (const [k, v] of Object.entries(bucket.keyCounts3)) {
        const share = v / total3
        if (share < 0.28 || share > 0.39) {
          addGateAFinding(bucket, `[KEY_BALANCE_3OPT] ${label}: P2 ${k}=${(share * 100).toFixed(1)}% outside 28-39%`)
        }
      }
    }
    const totalAcc = Object.values(bucket.accents).reduce((a, c) => a + c, 0)
    if (totalAcc >= 20) {
      for (const [code, v] of Object.entries(bucket.accents)) {
        const share = v / totalAcc
        if (share < 0.20 || share > 0.30) {
          addGateAFinding(bucket, `[ACCENT_BALANCE] ${label}: ${code}=${(share * 100).toFixed(1)}% outside 20-30%`)
        }
      }
    }
  } else {
    // Per Practice Part thresholds
    for (const [partStr, ps] of Object.entries(bucket.partStats)) {
      const partNum = Number(partStr)
      if (ps.questions >= 20) {
        const pMeanKey = ps.keyOptCount ? ps.keyWordSum / ps.keyOptCount : 0
        const pMeanDist = ps.distOptCount ? ps.distWordSum / ps.distOptCount : 0
        const pLenRatio = pMeanDist ? +(pMeanKey / pMeanDist).toFixed(3) : 1
        if (pLenRatio < 0.88 || pLenRatio > 1.15) {
          addGateAFinding(bucket, `[LENGTH_BIAS] ${label}/Part${partNum}: lenBias=${pLenRatio} outside 0.88..1.15`)
        }
        if (partNum === 2) {
          const total3 = Object.values(ps.keyCounts3).reduce((a, c) => a + c, 0)
          for (const [k, v] of Object.entries(ps.keyCounts3)) {
            const share = v / Math.max(1, total3)
            if (share < 0.28 || share > 0.39) {
              addGateAFinding(bucket, `[KEY_BALANCE_3OPT] ${label}/Part2: ${k}=${(share * 100).toFixed(1)}% outside 28-39%`)
            }
          }
        } else {
          const total4 = Object.values(ps.keyCounts4).reduce((a, c) => a + c, 0)
          for (const [k, v] of Object.entries(ps.keyCounts4)) {
            const share = v / Math.max(1, total4)
            if (share < 0.21 || share > 0.29) {
              addGateAFinding(bucket, `[KEY_BALANCE_4OPT] ${label}/Part${partNum}: ${k}=${(share * 100).toFixed(1)}% outside 21-29%`)
            }
          }
        }
      }
      if (partNum <= 4) {
        const totalAcc = Object.values(ps.accents).reduce((a, c) => a + c, 0)
        if (totalAcc >= 20) {
          for (const [code, v] of Object.entries(ps.accents)) {
            const share = v / totalAcc
            if (share < 0.20 || share > 0.30) {
              addGateAFinding(bucket, `[ACCENT_BALANCE] ${label}/Part${partNum}: ${code}=${(share * 100).toFixed(1)}% outside 20-30%`)
            }
          }
        }
      }
    }
  }
}

function auditPracticeTasks(
  bucket: AuditBucket,
  tasks: readonly any[],
  label: string,
  studySectionById: Map<string, 'listening' | 'reading'>,
): void {
  for (const t of tasks) {
    const ctx = `${label}/${t.id}`
    const expectedSection: 'listening' | 'reading' = t.section === 'reading' || t.part >= 5 ? 'reading' : 'listening'
    checkRemedialLessonId(bucket, t.remedialLessonId, expectedSection, ctx, studySectionById)
    if (SPOILER_TITLE_RE.test(`${t.title || ''} ${t.jaTitle || ''}`)) {
      bucket.spoilerTitles += 1
      addGateAFinding(bucket, `[SPOILER_TITLE] ${ctx}: title leaks trap name ("${t.title}")`)
    }
    const entityUnits: { unitId: string; payload: unknown }[] = []
    if (t.kind === 'part1') {
      const items = t.items || []
      items.forEach((it: any) => {
        auditPart1Item(bucket, it, `${ctx}/${it.id}`, true, true)
        if (it.remedialLessonId) checkRemedialLessonId(bucket, it.remedialLessonId, 'listening', `${ctx}/${it.id}`, studySectionById)
        entityUnits.push({ unitId: it.id, payload: it })
      })
      checkSetKeyBalance(bucket, items, 4, ctx)
    } else if (t.kind === 'part2') {
      const items = t.items || []
      items.forEach((it: any) => {
        auditPart2Item(bucket, it, `${ctx}/${it.id}`, true, true)
        if (it.remedialLessonId) checkRemedialLessonId(bucket, it.remedialLessonId, 'listening', `${ctx}/${it.id}`, studySectionById)
        entityUnits.push({ unitId: it.id, payload: it })
      })
      checkSetKeyBalance(bucket, items, 3, ctx)
    } else if (t.kind === 'part34') {
      const groups = Array.isArray(t.groups) ? t.groups : [t]
      const setQs: any[] = []
      groups.forEach((g: any, idx: number) => {
        const gCtx = groups.length > 1 ? `${ctx}[${idx + 1}]` : ctx
        auditPart34Group(bucket, g, t.part, gCtx, true, true)
        for (const q of g.questions || []) {
          if (q.remedialLessonId) checkRemedialLessonId(bucket, q.remedialLessonId, 'listening', `${gCtx}#Q${q.number ?? '?'}`, studySectionById)
        }
        setQs.push(...(g.questions || []))
        entityUnits.push({ unitId: g.id || gCtx, payload: g })
      })
      checkSetKeyBalance(bucket, setQs, 4, ctx)
    } else if (t.kind === 'part5') {
      const items = t.items || []
      items.forEach((it: any) => {
        auditPart5Item(bucket, it, `${ctx}/${it.id}`)
        if (it.remedialLessonId) checkRemedialLessonId(bucket, it.remedialLessonId, 'reading', `${ctx}/${it.id}`, studySectionById)
        entityUnits.push({ unitId: it.id, payload: it })
      })
      checkSetKeyBalance(bucket, items, 4, ctx)
    } else if (t.kind === 'part6') {
      const groups = Array.isArray(t.groups) ? t.groups : [t]
      const setBlanks: any[] = []
      groups.forEach((g: any, idx: number) => {
        const gCtx = groups.length > 1 ? `${ctx}[${idx + 1}]` : ctx
        auditPart6Group(bucket, g, gCtx)
        for (const b of g.blanks || []) {
          if (b.remedialLessonId) checkRemedialLessonId(bucket, b.remedialLessonId, 'reading', `${gCtx}#B${b.number ?? '?'}`, studySectionById)
        }
        setBlanks.push(...(g.blanks || []))
        entityUnits.push({ unitId: g.id || gCtx, payload: g })
      })
      checkSetKeyBalance(bucket, setBlanks, 4, ctx)
    } else if (t.kind === 'part7') {
      const groups = Array.isArray(t.groups) ? t.groups : [t]
      const setQs: any[] = []
      groups.forEach((g: any, idx: number) => {
        const gCtx = groups.length > 1 ? `${ctx}[${idx + 1}]` : ctx
        auditPart7Group(bucket, g, gCtx)
        for (const q of g.questions || []) {
          if (q.remedialLessonId) checkRemedialLessonId(bucket, q.remedialLessonId, 'reading', `${gCtx}#Q${q.number ?? '?'}`, studySectionById)
        }
        setQs.push(...(g.questions || []))
        entityUnits.push({ unitId: g.id || gCtx, payload: g })
      })
      checkSetKeyBalance(bucket, setQs, 4, ctx)
    }
    if (entityUnits.length > 1) {
      checkDuplicateEntitiesAcrossUnits(bucket, entityUnits, ctx)
    }
  }
  checkPsychometricThresholds(bucket, label, 'practice')
}

function auditMockForm(
  bucket: AuditBucket,
  form: any,
  label: string,
  studySectionById: Map<string, 'listening' | 'reading'>,
): void {
  const units: { unitId: string; payload: unknown }[] = []
  for (const it of form.listening?.part1 || []) {
    const id = it.id || `Q${it.number}`
    const ctx = `${label}/p1/${id}`
    auditPart1Item(bucket, it, ctx, true, true)
    checkRemedialLessonId(bucket, it.remedialLessonId, 'listening', ctx, studySectionById)
    units.push({ unitId: `p1:${id}`, payload: it })
  }
  for (const it of form.listening?.part2 || []) {
    const id = it.id || `Q${it.number}`
    const ctx = `${label}/p2/${id}`
    auditPart2Item(bucket, it, ctx, true, true)
    checkRemedialLessonId(bucket, it.remedialLessonId, 'listening', ctx, studySectionById)
    units.push({ unitId: `p2:${id}`, payload: it })
  }
  for (const g of form.listening?.part3 || []) {
    const gCtx = `${label}/p3/${g.id}`
    auditPart34Group(bucket, g, 3, gCtx, true, true)
    for (const q of g.questions || []) {
      checkRemedialLessonId(bucket, q.remedialLessonId, 'listening', `${gCtx}#Q${q.number ?? '?'}`, studySectionById)
    }
    units.push({ unitId: `p3:${g.id}`, payload: g })
  }
  for (const g of form.listening?.part4 || []) {
    const gCtx = `${label}/p4/${g.id}`
    auditPart34Group(bucket, g, 4, gCtx, true, true)
    for (const q of g.questions || []) {
      checkRemedialLessonId(bucket, q.remedialLessonId, 'listening', `${gCtx}#Q${q.number ?? '?'}`, studySectionById)
    }
    units.push({ unitId: `p4:${g.id}`, payload: g })
  }
  for (const it of form.reading?.part5 || []) {
    const id = it.id || `Q${it.number}`
    const ctx = `${label}/p5/${id}`
    auditPart5Item(bucket, it, ctx)
    checkRemedialLessonId(bucket, it.remedialLessonId, 'reading', ctx, studySectionById)
    units.push({ unitId: `p5:${id}`, payload: it })
  }
  for (const g of form.reading?.part6 || []) {
    const gCtx = `${label}/p6/${g.id}`
    auditPart6Group(bucket, g, gCtx)
    for (const b of g.blanks || []) {
      checkRemedialLessonId(bucket, b.remedialLessonId, 'reading', `${gCtx}#B${b.number ?? '?'}`, studySectionById)
    }
    units.push({ unitId: `p6:${g.id}`, payload: g })
  }
  for (const g of form.reading?.part7 || []) {
    const gCtx = `${label}/p7/${g.id}`
    auditPart7Group(bucket, g, gCtx)
    for (const q of g.questions || []) {
      checkRemedialLessonId(bucket, q.remedialLessonId, 'reading', `${gCtx}#Q${q.number ?? '?'}`, studySectionById)
    }
    units.push({ unitId: `p7:${g.id}`, payload: g })
  }
  checkDuplicateEntitiesAcrossUnits(bucket, units, label)
  checkPsychometricThresholds(bucket, label, 'mock')
}

function scanStudyMediaPaths(obj: unknown, ctx: string, bucket: AuditBucket): void {
  if (typeof obj === 'string') {
    if (/\.svg(?:$|[?#])/i.test(obj) && !obj.includes('office-conversation.svg')) {
      bucket.studySvgCount += 1
      addGateAFinding(bucket, `[STUDY_SVG] ${ctx}: SVG asset reference (${obj})`)
    }
    if (/\.m4a(?:$|[?#])/i.test(obj)) {
      bucket.studyM4aCount += 1
      addGateAFinding(bucket, `[STUDY_M4A] ${ctx}: legacy .m4a audio reference (${obj})`)
    }
    return
  }
  if (Array.isArray(obj)) {
    obj.forEach((v, i) => scanStudyMediaPaths(v, `${ctx}[${i}]`, bucket))
    return
  }
  if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'src' || k === 'imgSrc' || k === 'audioSrc') {
        scanStudyMediaPaths(v, `${ctx}.${k}`, bucket)
      } else {
        scanStudyMediaPaths(v, `${ctx}.${k}`, bucket)
      }
    }
  }
}

function auditChapterModules(bucket: AuditBucket, modules: readonly any[], label: string): void {
  for (const mod of modules) {
    const modCtx = `${label}/${mod.id}`
    scanEmDashes(mod, modCtx, bucket)
    for (const card of mod.cards || []) {
      const cardCtx = `${modCtx}/${card.id}`
      scanStudyMediaPaths(card, cardCtx, bucket)

      if (card.practicePart !== undefined && (card.practicePart < 1 || card.practicePart > 7)) {
        bucket.studyBadLinks += 1
        addGateAFinding(bucket, `[STUDY_BAD_LINK] ${cardCtx}: invalid practicePart ${card.practicePart}`)
      }
      if (card.nextPart !== undefined && (card.nextPart < 1 || card.nextPart > 7)) {
        bucket.studyBadLinks += 1
        addGateAFinding(bucket, `[STUDY_BAD_LINK] ${cardCtx}: invalid nextPart ${card.nextPart}`)
      }

      if (Array.isArray(card.points)) {
        card.points.forEach((pt: any, i: number) => {
          validateOrderedMarks(pt.body?.en, pt.marksEn, 'marksEn', `${cardCtx}.points[${i}]`, bucket)
          validateOrderedMarks(pt.body?.ja, pt.marksJa, 'marksJa', `${cardCtx}.points[${i}]`, bucket)
        })
      }
      if (card.note) {
        validateOrderedMarks(card.note.text?.en, card.note.marksEn, 'marksEn', `${cardCtx}.note`, bucket)
        validateOrderedMarks(card.note.text?.ja, card.note.marksJa, 'marksJa', `${cardCtx}.note`, bucket)
      }
      if (Array.isArray(card.sentences)) {
        card.sentences.forEach((s: any, i: number) => {
          validateOrderedMarks(s.text, s.marks, 'marks', `${cardCtx}.sentences[${i}]`, bucket)
        })
      }
      if (Array.isArray(card.profiles)) {
        card.profiles.forEach((p: any, i: number) => {
          validateOrderedMarks(p.note?.en, p.noteMarksEn, 'noteMarksEn', `${cardCtx}.profiles[${i}]`, bucket)
          validateOrderedMarks(p.note?.ja, p.noteMarksJa, 'noteMarksJa', `${cardCtx}.profiles[${i}]`, bucket)
        })
      }
      if (Array.isArray(card.rows)) {
        card.rows.forEach((r: any, i: number) => {
          validateOrderedMarks(r.trapExample, r.trapMarks, 'trapMarks', `${cardCtx}.rows[${i}]`, bucket)
          validateOrderedMarks(r.fixExample, r.fixMarks, 'fixMarks', `${cardCtx}.rows[${i}]`, bucket)
        })
      }
      if (Array.isArray(card.lines)) {
        card.lines.forEach((l: any, i: number) => {
          validateOrderedMarks(l.text, l.marks, 'marks', `${cardCtx}.lines[${i}]`, bucket)
        })
      }
      if (Array.isArray(card.questions)) {
        card.questions.forEach((q: any, i: number) => {
          validateOrderedMarks(q.reason?.en, q.marksEn, 'marksEn', `${cardCtx}.questions[${i}]`, bucket)
          validateOrderedMarks(q.reason?.ja, q.marksJa, 'marksJa', `${cardCtx}.questions[${i}]`, bucket)
        })
      }
      if (card.reason) {
        validateOrderedMarks(card.reason.en, card.reasonMarksEn, 'reasonMarksEn', cardCtx, bucket)
        validateOrderedMarks(card.reason.ja, card.reasonMarksJa, 'reasonMarksJa', cardCtx, bucket)
      }
      if (card.sentence) {
        validateOrderedMarks(card.sentence, card.sentenceMarks, 'sentenceMarks', cardCtx, bucket)
      }
      if (card.doc) {
        validateOrderedMarks(card.doc.beforeBlank, card.doc.beforeMarks, 'beforeMarks', `${cardCtx}.doc`, bucket)
        validateOrderedMarks(card.doc.afterBlank, card.doc.afterMarks, 'afterMarks', `${cardCtx}.doc`, bucket)
        if (Array.isArray(card.doc.placementParagraph)) {
          card.doc.placementParagraph.forEach((seg: any, i: number) => {
            validateOrderedMarks(seg.text, seg.marks, 'marks', `${cardCtx}.doc.placementParagraph[${i}]`, bucket)
          })
        }
      }
      if (Array.isArray(card.chat)) {
        card.chat.forEach((c: any, i: number) => {
          validateOrderedMarks(c.text, c.marks, 'marks', `${cardCtx}.chat[${i}]`, bucket)
        })
      }
      if (card.doubleDocs) {
        validateOrderedMarks(card.doubleDocs.emailBody, card.doubleDocs.emailMarks, 'emailMarks', `${cardCtx}.doubleDocs`, bucket)
      }
      if (card.prompt) {
        validateOrderedMarks(card.prompt, card.promptMarks, 'promptMarks', cardCtx, bucket)
      }
    }
  }
}

function auditStudyCurriculum(
  bucket: AuditBucket,
  listeningLessons: readonly any[],
  readingLessons: readonly any[],
  listeningModules: readonly any[],
  readingModules: readonly any[],
  validPracticeIds: Set<string>,
  practiceSectionById: Map<string, string>,
): void {
  const taggedLessons = [
    ...listeningLessons.map((l) => ({ lesson: l, expectedSection: 'listening' })),
    ...readingLessons.map((l) => ({ lesson: l, expectedSection: 'reading' })),
  ]
  if (taggedLessons.length !== 25) {
    addGateAFinding(bucket, `[STUDY_COUNT] expected 25 study lessons, got ${taggedLessons.length}`)
  }
  const seenLessonIds = new Set<string>()
  for (const { lesson, expectedSection: inferredSection } of taggedLessons) {
    const ctx = `study/${lesson.id}`
    if (seenLessonIds.has(lesson.id)) {
      bucket.errors.push(`[STUDY_DUP_ID] duplicate study lesson id ${lesson.id}`)
    }
    seenLessonIds.add(lesson.id)
    scanEmDashes(lesson, ctx, bucket)
    scanStudyMediaPaths(lesson, ctx, bucket)

    if (lesson.practiceTaskId) {
      if (!validPracticeIds.has(lesson.practiceTaskId)) {
        bucket.studyBadLinks += 1
        addGateAFinding(bucket, `[STUDY_BAD_LINK] ${ctx}: unknown practiceTaskId "${lesson.practiceTaskId}"`)
      } else {
        const expectedSection = lesson.section || inferredSection
        const targetSection = practiceSectionById.get(lesson.practiceTaskId)
        if (targetSection && targetSection !== expectedSection) {
          bucket.studyBadLinks += 1
          addGateAFinding(bucket, `[STUDY_BAD_LINK] ${ctx}: cross-section practiceTaskId "${lesson.practiceTaskId}"`)
        }
      }
    }

    if (lesson.labType === 'part1') {
      for (const it of lesson.items || []) auditPart1Item(bucket, it, `${ctx}/${it.id}`, false)
    } else if (lesson.labType === 'part2') {
      for (const it of lesson.items || []) auditPart2Item(bucket, it, `${ctx}/${it.id}`, false)
    } else if (lesson.labType === 'part34') {
      auditPart34Group(bucket, lesson, lesson.part, ctx, false)
    } else if (lesson.labType === 'part5') {
      for (const it of lesson.items || []) {
        scanEmDashes(it, `${ctx}/${it.id}`, bucket)
        if (!/(_{3,}|-{4,})/.test(it.sentence || '')) {
          bucket.errors.push(`[P5_NO_BLANK] ${ctx}/${it.id}: sentence missing blank marker`)
        }
        auditOptions(bucket, it, 4, `${ctx}/${it.id}`, 5)
      }
    } else if (lesson.labType === 'part6') {
      auditPart6Group(bucket, lesson, ctx, false)
    } else if (lesson.labType === 'part7') {
      auditPart7Group(bucket, lesson, ctx, false)
    }
  }

  auditChapterModules(bucket, listeningModules, 'chapters-listening')
  auditChapterModules(bucket, readingModules, 'chapters-reading')
}

function scanSourceEmDashes(bucket: AuditBucket): void {
  const dirsToScan = [
    resolve(ROOT, 'src/web/toeic'),
    resolve(ROOT, 'docs/toeic-reconstruction'),
  ]
  const walk = (dirPath: string) => {
    if (!existsSync(dirPath)) return
    for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
      const full = resolve(dirPath, entry.name)
      if (entry.isDirectory()) walk(full)
      else if (/\.(js|jsx|ts|tsx|css|md)$/.test(entry.name)) {
        const text = readFileSync(full, 'utf8')
        if (text.includes('\u2014')) {
          bucket.errors.push(`[EM_DASH_FILE] ${full.replace(ROOT + '/', '')}: contains em dash (\\u2014)`)
        }
      }
    }
  }
  for (const d of dirsToScan) walk(d)
  const toeicCourse = resolve(ROOT, 'src/web/ToeicCourse.jsx')
  if (existsSync(toeicCourse) && readFileSync(toeicCourse, 'utf8').includes('\u2014')) {
    bucket.errors.push('[EM_DASH_FILE] src/web/ToeicCourse.jsx: contains em dash (\\u2014)')
  }
}

function summarizeBucket(name: string, b: AuditBucket) {
  const meanKey = b.keyOptCount ? b.keyWordSum / b.keyOptCount : 0
  const meanDist = b.distOptCount ? b.distWordSum / b.distOptCount : 0
  const lenRatio = meanDist ? +(meanKey / meanDist).toFixed(3) : 1
  const totalKeys = Object.values(b.keyCounts).reduce((a, c) => a + c, 0) || 1
  const keyPct = Object.fromEntries(
    Object.entries(b.keyCounts).map(([k, v]) => [k, `${Math.round((v / totalKeys) * 100)}%`]),
  )
  const totalAcc = Object.values(b.accents).reduce((a, c) => a + c, 0)
  const accPct = totalAcc
    ? Object.fromEntries(Object.entries(b.accents).map(([k, v]) => [k, `${Math.round((v / totalAcc) * 100)}%`]))
    : null

  return {
    name,
    questions: b.totalQuestions,
    keyPct,
    maxConsecutive: b.maxConsecutive,
    lengthBiasRatio: lenRatio,
    lengthBiasFlag: lenRatio < 0.88 || lenRatio > 1.15,
    accentPct: accPct,
    part1Photos: { realJpg: b.jpgPhotos, missingJpg: b.missingPhotos, cartoonSvg: b.svgPhotos, colorWordWarnings: b.colorWordP1 },
    pedagogy: {
      missingJaExplain: b.missingJaExplain,
      badMarks: b.badMarks,
      sliceMarks: b.sliceMarks,
      missingChunksP5: b.missingChunksP5,
      missingL1TrapP5: b.missingL1TrapP5,
      missingP6Insertion: b.missingP6Insertion,
      unmatchedP7Evidence: b.unmatchedP7Evidence,
      spoilerTitles: b.spoilerTitles,
      duplicatePrompts: b.duplicatePrompts,
      duplicateEntities: b.duplicateEntities,
      untaggedPatternId: b.missingPatternId,
      unknownPatternId: b.unknownPatternId,
      badRemedialLinks: b.badRemedialLinks,
      missingAudio: b.missingAudio,
      missingTimings: b.missingTimings,
      timingTurnMismatches: b.timingTurnMismatches,
      badEvidenceTurns: b.badEvidenceTurns,
      attributionClutter: b.attributionClutter,
      studyM4aCount: b.studyM4aCount,
      studySvgCount: b.studySvgCount,
      studyBadLinks: b.studyBadLinks,
    },
    errorCount: b.errors.length,
    warningCount: b.warnings.length,
    sampleErrors: b.errors.slice(0, 12),
    sampleWarnings: b.warnings.slice(0, 12),
  }
}

async function main(): Promise<void> {
  if (!VALID_SCOPES.has(SCOPE)) {
    console.error(`Invalid --scope=${SCOPE}. Expected one of: ${Array.from(VALID_SCOPES).join(', ')}`)
    process.exit(1)
  }

  const { ALL_TOEIC_PRACTICE_TASKS } = await import('../src/web/toeic/practice/index.ts')
  const { TASKS: PILOT } = await import('../src/web/toeic/banks/pilotPractice.ts')
  const { TASKS: EXP1 } = await import('../src/web/toeic/banks/expansionPractice1.ts')
  const { FORM: DIAG } = await import('../src/web/toeic/banks/diagnostic30.ts')
  const { MOCK_FORM_01 } = await import('../src/web/toeic/mocks/index.ts')
  const { FORM: M02 } = await import('../src/web/toeic/banks/mockForm02.ts')
  const { FORM: M03 } = await import('../src/web/toeic/banks/mockForm03.ts')
  const { FORM: M04 } = await import('../src/web/toeic/banks/mockForm04.ts')
  const { FORM: M05 } = await import('../src/web/toeic/banks/mockForm05.ts')
  const { LISTENING_STUDY_LESSONS, READING_STUDY_LESSONS } = await import('../src/web/toeic/study/index.ts')
  const { TOEIC_LISTENING_MODULES } = await import('../src/web/toeic/data/listeningChapters.ts')
  const { TOEIC_READING_MODULES } = await import('../src/web/toeic/data/readingChapters.ts')

  const validPracticeIds = new Set<string>()
  const practiceSectionById = new Map<string, string>()
  for (const t of [...ALL_TOEIC_PRACTICE_TASKS, ...PILOT, ...EXP1]) {
    validPracticeIds.add(t.id)
    practiceSectionById.set(t.id, t.section)
  }

  const studySectionById = new Map<string, 'listening' | 'reading'>()
  for (const l of LISTENING_STUDY_LESSONS) studySectionById.set(l.id, 'listening')
  for (const l of READING_STUDY_LESSONS) studySectionById.set(l.id, 'reading')

  const buckets: Record<string, AuditBucket> = {}
  const run = (key: string, fn: (b: AuditBucket) => void) => {
    const b = makeBucket()
    fn(b)
    buckets[key] = b
  }

  if (SCOPE === 'all' || SCOPE === 'live' || SCOPE === 'practice') {
    run('live-practice', (b) => auditPracticeTasks(b, ALL_TOEIC_PRACTICE_TASKS, 'live', studySectionById))
  }
  if (SCOPE === 'draft' || ((SCOPE === 'all' || SCOPE === 'practice') && ALL_TOEIC_PRACTICE_TASKS.length < 62)) {
    const liveIds = new Set(ALL_TOEIC_PRACTICE_TASKS.map((t: any) => t.id))
    const draftTasks = [...PILOT, ...EXP1].filter((t: any) => !liveIds.has(t.id))
    if (draftTasks.length > 0 || SCOPE === 'draft') {
      run('draft-practice', (b) => auditPracticeTasks(b, draftTasks, 'draft', studySectionById))
    }
  }
  if (SCOPE === 'all' || SCOPE === 'study') {
    run('study', (b) => {
      auditStudyCurriculum(
        b,
        LISTENING_STUDY_LESSONS,
        READING_STUDY_LESSONS,
        TOEIC_LISTENING_MODULES,
        TOEIC_READING_MODULES,
        validPracticeIds,
        practiceSectionById,
      )
      if (SCOPE === 'all' || SCOPE === 'study') scanSourceEmDashes(b)
    })
  }
  if (SCOPE === 'all' || SCOPE === 'diag') {
    run('diagnostic-30', (b) => auditMockForm(b, DIAG, 'diag30', studySectionById))
  }
  if (SCOPE === 'all' || SCOPE === 'live' || SCOPE === 'mock01') {
    run('mock-form-01', (b) => auditMockForm(b, MOCK_FORM_01, 'mock01', studySectionById))
  }
  if (SCOPE === 'all' || SCOPE === 'draft' || SCOPE === 'mock02') {
    run('mock-form-02', (b) => auditMockForm(b, M02, 'mock02', studySectionById))
  }
  if (SCOPE === 'all' || SCOPE === 'draft' || SCOPE === 'mock03') {
    run('mock-form-03', (b) => auditMockForm(b, M03, 'mock03', studySectionById))
  }
  if (SCOPE === 'all' || SCOPE === 'draft' || SCOPE === 'mock04') {
    run('mock-form-04', (b) => auditMockForm(b, M04, 'mock04', studySectionById))
  }
  if (SCOPE === 'all' || SCOPE === 'draft' || SCOPE === 'mock05') {
    run('mock-form-05', (b) => auditMockForm(b, M05, 'mock05', studySectionById))
  }
  const attrTargetBucket =
    buckets['live-practice'] ||
    buckets['draft-practice'] ||
    buckets['diagnostic-30'] ||
    buckets['mock-form-01'] ||
    buckets['mock-form-02'] ||
    buckets['mock-form-03'] ||
    buckets['mock-form-04'] ||
    buckets['mock-form-05']
  if (attrTargetBucket) {
    auditAttributionsFile(attrTargetBucket)
  }

  // Compute ETS Pattern Coverage Heatmap across all audited practice buckets
  const practicePatternTotals: Record<string, number> = {}
  for (const [k, b] of Object.entries(buckets)) {
    if (!k.includes('practice')) continue
    for (const [pid, cnt] of Object.entries(b.patternCounts)) {
      practicePatternTotals[pid] = (practicePatternTotals[pid] || 0) + cnt
    }
  }
  let totalDefinedPatterns = 0
  let metPatterns = 0
  const unmetPatterns: string[] = []
  for (const partObj of Object.values(MATRIX.parts)) {
    for (const p of partObj.patterns || []) {
      totalDefinedPatterns += 1
      const minRequired = Math.max(3, p.minPractice || 3)
      const actual = practicePatternTotals[p.id] || 0
      if (actual >= minRequired) metPatterns += 1
      else unmetPatterns.push(`${p.id} (${actual}/${minRequired})`)
    }
  }

  if (STRICT && (SCOPE === 'all' || SCOPE === 'practice') && metPatterns < totalDefinedPatterns) {
    const targetBucket = buckets['live-practice'] || Object.values(buckets)[0]
    if (targetBucket) {
      targetBucket.errors.push(
        `[COVERAGE_HEATMAP] ${metPatterns}/${totalDefinedPatterns} ETS patterns met >= minPractice (>=3x). Unmet sample: ${unmetPatterns.slice(0, 8).join(', ')}`,
      )
    }
  }

  const summaries = Object.entries(buckets).map(([k, b]) => summarizeBucket(k, b))
  const totalErrors = summaries.reduce((s, x) => s + x.errorCount, 0)
  const report = {
    scope: SCOPE,
    strict: STRICT,
    totalQuestionsAudited: summaries.reduce((s, x) => s + x.questions, 0),
    totalErrors,
    patternCoverage: { met: metPatterns, total: totalDefinedPatterns },
    buckets: summaries,
  }

  if (JSON_OUT) {
    console.log(JSON.stringify(report, null, 2))
  } else {
    console.log(`\n=== ARTICO TOEIC GATE-A PSYCHOMETRIC AUDIT (scope=${SCOPE}${STRICT ? ' STRICT' : ''}) ===`)
    console.log(
      `Total questions audited: ${report.totalQuestionsAudited} | Hard errors: ${totalErrors} | ETS Pattern Coverage: ${metPatterns}/${totalDefinedPatterns}`,
    )
    for (const s of summaries) {
      console.log(`\n[${s.name}] ${s.questions} Qs | errors=${s.errorCount} warnings=${s.warningCount}`)
      if (s.questions > 0) {
        console.log(
          `  Keys: ${JSON.stringify(s.keyPct)} | maxConsec=${s.maxConsecutive} | lenBias=${s.lengthBiasRatio}${s.lengthBiasFlag ? ' [FLAG]' : ' [OK]'}`,
        )
      }
      if (s.accentPct) console.log(`  Accents: ${JSON.stringify(s.accentPct)}`)
      if (s.questions > 0) console.log(`  P1 Photos: ${JSON.stringify(s.part1Photos)}`)
      console.log(`  Pedagogy:  ${JSON.stringify(s.pedagogy)}`)
      if (s.sampleErrors.length) {
        console.log('  Sample Errors:')
        for (const e of s.sampleErrors.slice(0, 6)) console.log(`    - ${e}`)
      }
      if (s.sampleWarnings.length) {
        console.log('  Sample Warnings:')
        for (const w of s.sampleWarnings.slice(0, 6)) console.log(`    - ${w}`)
      }
    }
  }

  if (STRICT && totalErrors > 0) process.exit(1)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
