#!/usr/bin/env node
/**
 * Artico Reading & Understanding: Dual-Ledger Lexical & Contextual-Diversity Engine (Phase 0)
 *
 * Measures every story and band against:
 *   1. Official NGSL 1.2 + SFI 15K Word-Family Ledger (Bands 1-5: 1..5,500 + Extended 5,501..15,000)
 *   2. Official Martinez & Schmitt PHRASE List (506 non-transparent multi-word expressions)
 *   3. Contextual Diversity (distinct stories per word/chunk, per Adelman et al. / Webb / Nation)
 *   4. SOV -> SVO Syntactic Clause Depth (for Japanese, Korean, Nepali & Chinese learners)
 *   5. Morphological Affix Coverage (Nagy & Anderson multiplier)
 *
 * Usage:
 *   node scripts/reading-lexical-engine.mjs [--json] [--queue 35] [--band band1]
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'reading-lexical-data')
const COURSE_JSON_PATH = path.resolve(__dirname, '../src/web/reading/course/readingCourseData.json')
const CURRICULUM_DIR = path.resolve(__dirname, '../src/web/reading/course/curriculum')

const BAND_ORDER = ['band1', 'band2', 'band3', 'band4', 'band5', 'extended']
const BAND_INDEX = Object.fromEntries(BAND_ORDER.map((b, i) => [b, i]))

const CONTRACTION_MAP = {
  "i'm": ['i', 'be'],
  "you're": ['you', 'be'],
  "he's": ['he', 'be'],
  "she's": ['she', 'be'],
  "it's": ['it', 'be'],
  "we're": ['we', 'be'],
  "they're": ['they', 'be'],
  "that's": ['that', 'be'],
  "there's": ['there', 'be'],
  "here's": ['here', 'be'],
  "what's": ['what', 'be'],
  "who's": ['who', 'be'],
  "where's": ['where', 'be'],
  "let's": ['let', 'us'],
  "don't": ['do', 'not'],
  "doesn't": ['do', 'not'],
  "didn't": ['do', 'not'],
  "can't": ['can', 'not'],
  "cannot": ['can', 'not'],
  "won't": ['will', 'not'],
  "wouldn't": ['would', 'not'],
  "couldn't": ['could', 'not'],
  "shouldn't": ['should', 'not'],
  "isn't": ['be', 'not'],
  "aren't": ['be', 'not'],
  "wasn't": ['be', 'not'],
  "weren't": ['be', 'not'],
  "haven't": ['have', 'not'],
  "hasn't": ['have', 'not'],
  "hadn't": ['have', 'not'],
  "i've": ['i', 'have'],
  "you've": ['you', 'have'],
  "we've": ['we', 'have'],
  "they've": ['they', 'have'],
  "i'll": ['i', 'will'],
  "you'll": ['you', 'will'],
  "he'll": ['he', 'will'],
  "she'll": ['she', 'will'],
  "it'll": ['it', 'will'],
  "we'll": ['we', 'will'],
  "they'll": ['they', 'will'],
  "i'd": ['i', 'would'],
  "you'd": ['you', 'would'],
  "he'd": ['he', 'would'],
  "she'd": ['she', 'would'],
  "we'd": ['we', 'would'],
  "they'd": ['they', 'would'],
}

const COMMON_VERB_INFLECTIONS = {
  be: '(?:be|am|is|are|was|were|been|being)',
  have: '(?:have|has|had|having)',
  do: '(?:do|does|did|done|doing)',
  go: '(?:go|goes|went|gone|going)',
  get: '(?:get|gets|got|gotten|getting)',
  make: '(?:make|makes|made|making)',
  take: '(?:take|takes|took|taken|taking)',
  come: '(?:come|comes|came|coming)',
  give: '(?:give|gives|gave|given|giving)',
  find: '(?:find|finds|found|finding)',
  keep: '(?:keep|keeps|kept|keeping)',
  put: '(?:put|puts|putting)',
  set: '(?:set|sets|setting)',
  turn: '(?:turn|turns|turned|turning)',
  look: '(?:look|looks|looked|looking)',
  run: '(?:run|runs|ran|running)',
  bring: '(?:bring|brings|brought|bringing)',
  hold: '(?:hold|holds|held|holding)',
  carry: '(?:carry|carries|carried|carrying)',
  pick: '(?:pick|picks|picked|picking)',
  point: '(?:point|points|pointed|pointing)',
  end: '(?:end|ends|ended|ending)',
  work: '(?:work|works|worked|working)',
  break: '(?:break|breaks|broke|broken|breaking)',
  stand: '(?:stand|stands|stood|standing)',
  deal: '(?:deal|deals|dealt|dealing)',
  fall: '(?:fall|falls|fell|fallen|falling)',
  grow: '(?:grow|grows|grew|grown|growing)',
  leave: '(?:leave|leaves|left|leaving)',
  lead: '(?:lead|leads|led|leading)',
  pay: '(?:pay|pays|paid|paying)',
  say: '(?:say|says|said|saying)',
  see: '(?:see|sees|saw|seen|seeing)',
  seem: '(?:seem|seems|seemed|seeming)',
  show: '(?:show|shows|showed|shown|showing)',
  speak: '(?:speak|speaks|spoke|spoken|speaking)',
  talk: '(?:talk|talks|talked|talking)',
  tell: '(?:tell|tells|told|telling)',
  think: '(?:think|thinks|thought|thinking)',
  use: '(?:use|uses|used|using)',
  hang: '(?:hang|hangs|hung|hanged|hanging)',
  figure: '(?:figure|figures|figured|figuring)',
  check: '(?:check|checks|checked|checking)',
  call: '(?:call|calls|called|calling)',
  catch: '(?:catch|catches|caught|catching)',
  cut: '(?:cut|cuts|cutting)',
  draw: '(?:draw|draws|drew|drawn|drawing)',
  feel: '(?:feel|feels|felt|feeling)',
  hear: '(?:hear|hears|heard|hearing)',
  know: '(?:know|knows|knew|known|knowing)',
  let: '(?:let|lets|letting)',
  live: '(?:live|lives|lived|living)',
  mean: '(?:mean|means|meant|meaning)',
  mind: '(?:mind|minds|minded|minding)',
  move: '(?:move|moves|moved|moving)',
  pass: '(?:pass|passes|passed|passing)',
  play: '(?:play|plays|played|playing)',
  pull: '(?:pull|pulls|pulled|pulling)',
  sit: '(?:sit|sits|sat|sitting)',
  sort: '(?:sort|sorts|sorted|sorting)',
  spend: '(?:spend|spends|spent|spending)',
  stick: '(?:stick|sticks|stuck|sticking)',
  try: '(?:try|tries|tried|trying)',
  watch: '(?:watch|watches|watched|watching)',
}

const CLAUSE_MARKERS = new Set([
  'who', 'whom', 'whose', 'which', 'that', 'although', 'though', 'whereas',
  'unless', 'because', 'while', 'since', 'whenever', 'wherever', 'whether', 'however',
])

const MORPH_AFFIXES = [
  { id: 'un-', re: /^un[a-z]{3,}$/ },
  { id: 're-', re: /^re[a-z]{3,}$/ },
  { id: 'dis-', re: /^dis[a-z]{3,}$/ },
  { id: 'mis-', re: /^mis[a-z]{3,}$/ },
  { id: 'over-', re: /^over[a-z]{3,}$/ },
  { id: '-ful', re: /^[a-z]{3,}ful$/ },
  { id: '-less', re: /^[a-z]{3,}less$/ },
  { id: '-able/-ible', re: /^[a-z]{3,}(?:able|ible)$/ },
  { id: '-ness', re: /^[a-z]{3,}ness$/ },
  { id: '-ment', re: /^[a-z]{3,}ment$/ },
  { id: '-tion/-sion', re: /^[a-z]{3,}(?:tion|sion)$/ },
  { id: '-ly', re: /^[a-z]{3,}ly$/ },
]

const CIVIC_SOCIETY_DOMAINS = {
  governmentPolitics: [
    'government', 'political', 'policy', 'state', 'public', 'national', 'federal', 'local',
    'council', 'committee', 'parliament', 'congress', 'senate', 'minister', 'president',
    'mayor', 'governor', 'election', 'vote', 'voter', 'ballot', 'campaign', 'party',
    'candidate', 'democracy', 'republic', 'constitution', 'legislation', 'legislature',
    'bill', 'act', 'reform', 'opposition', 'coalition', 'majority', 'minority', 'citizen',
    'citizenship', 'civic', 'diplomatic', 'treaty', 'embassy', 'sovereignty', 'regime',
    'administration', 'official', 'authority', 'agency', 'department', 'ministry',
    'bureaucracy', 'bureaucratic', 'referendum', 'district', 'municipal',
  ],
  bureaucracyForms: [
    'application', 'applicant', 'apply', 'form', 'document', 'documentation', 'certificate',
    'permit', 'license', 'registration', 'register', 'renewal', 'renew', 'eligible',
    'eligibility', 'requirement', 'require', 'mandatory', 'optional', 'exempt', 'exemption',
    'procedure', 'process', 'regulation', 'rule', 'guideline', 'compliance', 'comply',
    'verify', 'verification', 'approve', 'approval', 'reject', 'rejection', 'pending',
    'status', 'deadline', 'fee', 'charge', 'surcharge', 'waive', 'submit', 'submission',
    'signature', 'resident', 'residency', 'visa', 'passport', 'immigration', 'customs',
    'declare', 'inspection', 'audit', 'record', 'archive', 'notice', 'valid', 'expire',
    'expiration',
  ],
  lawCourtsContracts: [
    'law', 'legal', 'illegal', 'court', 'judge', 'jury', 'lawyer', 'attorney', 'trial',
    'case', 'lawsuit', 'sue', 'claim', 'complaint', 'evidence', 'proof', 'witness',
    'testimony', 'verdict', 'sentence', 'guilty', 'innocent', 'fine', 'penalty', 'punishment',
    'crime', 'criminal', 'offense', 'violation', 'violate', 'enforce', 'enforcement',
    'arrest', 'police', 'security', 'right', 'duty', 'obligation', 'liability', 'liable',
    'contract', 'agreement', 'clause', 'term', 'condition', 'binding', 'breach', 'dispute',
    'arbitration', 'settlement', 'appeal', 'dismiss', 'statute', 'jurisdiction', 'consent',
    'privacy', 'copyright', 'patent', 'fraud', 'corruption', 'prosecute', 'defendant',
    'plaintiff',
  ],
  economyTaxHousing: [
    'economy', 'economic', 'financial', 'finance', 'money', 'bank', 'credit', 'debt', 'loan',
    'mortgage', 'interest', 'rate', 'inflation', 'recession', 'deficit', 'surplus', 'budget',
    'tax', 'taxation', 'income', 'revenue', 'expense', 'cost', 'price', 'market', 'trade',
    'export', 'import', 'tariff', 'subsidy', 'grant', 'fund', 'invest', 'investment',
    'investor', 'stock', 'share', 'profit', 'loss', 'bankruptcy', 'currency', 'exchange',
    'wage', 'salary', 'pension', 'insurance', 'premium', 'deductible', 'refund', 'deposit',
    'lease', 'rent', 'tenant', 'landlord', 'property', 'estate', 'utility', 'invoice',
    'receipt', 'transaction',
  ],
  societyWelfareWork: [
    'society', 'social', 'community', 'population', 'census', 'demographic', 'welfare',
    'poverty', 'inequality', 'homeless', 'charity', 'nonprofit', 'volunteer', 'healthcare',
    'medical', 'clinic', 'vaccine', 'epidemic', 'quarantine', 'education', 'curriculum',
    'tuition', 'scholarship', 'infrastructure', 'transit', 'zoning', 'housing', 'environment',
    'climate', 'emission', 'pollution', 'conservation', 'energy', 'union', 'strike',
    'employer', 'employee', 'staff', 'executive', 'board', 'merger', 'layoff', 'severance',
    'promotion', 'discrimination', 'harassment', 'ethics', 'transparency', 'accountability',
    'media', 'journalism', 'press', 'editorial', 'bias', 'propaganda', 'censorship', 'survey',
    'poll', 'statistic', 'data', 'percentage', 'average', 'trend', 'forecast',
  ],
}

const DEFERRED_ABSTRACT_1A = new Set([
  'company', 'report', 'system', 'state', 'million', 'billion', 'trillion',
  'government', 'business', 'information', 'service', 'issue', 'market', 'program',
  'process', 'public', 'rate', 'development', 'political', 'policy', 'research',
  'economic', 'law', 'social', 'staff', 'account', 'condition', 'activity',
  'individual', 'position', 'situation', 'value', 'power', 'control', 'concern',
  'product', 'effect', 'force', 'record', 'period', 'general', 'require', 'produce',
  'charge', 'approach', 'term', 'level', 'support', 'provide', 'consider', 'involve',
  'describe', 'available', 'particular', 'major', 'certain', 'actually', 'however',
  'although', 'whether', 'perhaps', 'within', 'among', 'per', 'area', 'increase',
  'result', 'offer', 'lead', 'reason', 'form', 'member', 'order', 'fact', 'example',
  'experience', 'view', 'cause', 'deal', 'base', 'suggest', 'develop', 'subject',
  'remain', 'history', 'create', 'type', 'receive', 'sale', 'further', 'sense',
  'agree', 'design', 'event', 'decision', 'model', 'raise', 'customer', 'site',
  'health', 'war', 'computer', 'film', 'language', 'class', 'student', 'teacher',
  'office', 'test', 'practice', 'community', 'role', 'detail', 'difference', 'action',
  'local', 'include', 'course', 'group', 'case', 'study', 'important', 'since',
  'during', 'such', 'country', 'interest', 'problem',
])

function compilePhraseRegex(rawPhrase) {
  let cleaned = rawPhrase
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\ba\(n\)/g, '__AN__')
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!cleaned) return null

  const tokens = cleaned.split(' ')
  const parts = tokens.map((tok, idx) => {
    if (tok === '__an__' || tok === '__AN__') return 'an?'
    if (tok === "one's" || tok === 'ones') return "(?:my|your|his|her|its|our|their|[a-z]+'s)"
    if (tok === 'someone' || tok === 'sb' || tok === 'somebody') return "[a-z']+"
    if (tok === 'something' || tok === 'sth') return "[a-z']+(?:\\s+[a-z']+)?"
    if (tok.includes('/')) {
      const alts = tok.split('/').map((a) => a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      if (alts.includes('is') && alts.includes('are')) {
        return '(?:is|are|was|were|be)'
      }
      return `(?:${alts.join('|')})`
    }
    if (idx === 0 && COMMON_VERB_INFLECTIONS[tok]) {
      return COMMON_VERB_INFLECTIONS[tok]
    }
    if (idx === 1 && tokens[0] === 'there' && COMMON_VERB_INFLECTIONS[tok]) {
      return COMMON_VERB_INFLECTIONS[tok]
    }
    return tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  })

  try {
    return new RegExp(`(?<![a-z'])${parts.join('\\s+')}(?![a-z'])`, 'i')
  } catch {
    return null
  }
}

export function loadLexicalEngine() {
  const wordLedger = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'master-word-ledger.json'), 'utf8'))
  const phraseLedger = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'master-phrase-ledger.json'), 'utf8'))

  const byLemma = new Map()
  for (const w of wordLedger.words) {
    byLemma.set(w.lemma, w)
  }
  const formToLemma = wordLedger.formToLemma || {}

  const compiledPhrases = phraseLedger.phrases
    .map((p) => ({ ...p, regex: compilePhraseRegex(p.phrase) }))
    .filter((p) => p.regex)

  function resolveLemma(rawWord) {
    const w = rawWord.toLowerCase().replace(/[’]/g, "'")
    if (formToLemma[w]) return formToLemma[w]
    if (byLemma.has(w)) return w

    // Strip possessive 's
    if (w.endsWith("'s") && w.length > 3) {
      const base = w.slice(0, -2)
      if (formToLemma[base]) return formToLemma[base]
      if (byLemma.has(base)) return base
    }

    // Rule-based inflectional fallback for words beyond NGSL 2,809
    const candidates = []
    if (w.endsWith('ies') && w.length > 4) candidates.push(w.slice(0, -3) + 'y')
    if (w.endsWith('ied') && w.length > 4) candidates.push(w.slice(0, -3) + 'y')
    if (w.endsWith('ves') && w.length > 4) candidates.push(w.slice(0, -3) + 'f', w.slice(0, -3) + 'fe')
    if (w.endsWith('es') && w.length > 4) candidates.push(w.slice(0, -2), w.slice(0, -1))
    if (w.endsWith('s') && w.length > 3 && !w.endsWith('ss')) candidates.push(w.slice(0, -1))
    if (w.endsWith('ing') && w.length > 5) {
      const stem = w.slice(0, -3)
      candidates.push(stem, stem + 'e')
      if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) candidates.push(stem.slice(0, -1))
    }
    if (w.endsWith('ed') && w.length > 4) {
      const stem = w.slice(0, -2)
      candidates.push(stem, stem + 'e')
      if (stem.length > 2 && stem[stem.length - 1] === stem[stem.length - 2]) candidates.push(stem.slice(0, -1))
    }
    if (w.endsWith('er') && w.length > 4) candidates.push(w.slice(0, -2), w.slice(0, -1))
    if (w.endsWith('est') && w.length > 5) candidates.push(w.slice(0, -3), w.slice(0, -2))
    if (w.endsWith('ly') && w.length > 4) candidates.push(w.slice(0, -2), w.slice(0, -2) + 'e')

    for (const c of candidates) {
      if (formToLemma[c]) return formToLemma[c]
      if (byLemma.has(c)) return c
    }
    return null
  }

  function auditText(rawText, targetBand = 'band2', options = {}) {
    const { allowA1Visual = false } = options
    const cleanText = String(rawText || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/[“”]/g, '"')
      .replace(/[’]/g, "'")
      .replace(/\s+/g, ' ')
      .trim()

    const sentences = cleanText
      .split(/(?<=[.!?])["'”’]?\s+/)
      .map((s) => s.trim())
      .filter(Boolean)

    const targetIdx = BAND_INDEX[targetBand] ?? 1
    let totalTokens = 0
    let inBandTokens = 0
    let visualComfortTokens = 0
    let properNounTokens = 0
    let unknownTokens = 0
    let clauseMarkers = 0
    const sentenceLengths = []
    const matchedLemmas = new Map() // lemma -> count
    const outOfBandWords = new Map() // word -> { rank, band, cefr, count }
    const unknownWords = new Set()
    const morphHits = new Set()

    for (const sent of sentences) {
      const rawWords = sent.match(/[A-Za-z]+(?:[-'][A-Za-z]+)*/g) || []
      if (rawWords.length > 0) sentenceLengths.push(rawWords.length)

      rawWords.forEach((rawToken, posIdx) => {
        const subParts = rawToken.includes('-') && !byLemma.has(rawToken.toLowerCase())
          ? rawToken.split('-').filter(Boolean)
          : [rawToken]

        for (const raw of subParts) {
          const lower = raw.toLowerCase()
          if (CLAUSE_MARKERS.has(lower)) clauseMarkers += 1

          // Expand contractions into component lemmas
          if (CONTRACTION_MAP[lower]) {
            for (const part of CONTRACTION_MAP[lower]) {
              totalTokens += 1
              const lm = resolveLemma(part) || part
              const entry = byLemma.get(lm)
              matchedLemmas.set(lm, (matchedLemmas.get(lm) || 0) + 1)
              if (!entry || (BAND_INDEX[entry.band] ?? 5) <= targetIdx) {
                inBandTokens += 1
                visualComfortTokens += 1
              }
            }
            continue
          }

          totalTokens += 1
          const lm = resolveLemma(lower)

          for (const af of MORPH_AFFIXES) {
            if (af.re.test(lower)) morphHits.add(af.id)
          }

          if (lm && byLemma.has(lm)) {
            const entry = byLemma.get(lm)
            matchedLemmas.set(lm, (matchedLemmas.get(lm) || 0) + 1)
            const bIdx = BAND_INDEX[entry.band] ?? 5
            const isA1 = String(entry.cefr || '').toLowerCase() === 'a1'
            if (bIdx <= targetIdx) {
              inBandTokens += 1
              visualComfortTokens += 1
            } else if (allowA1Visual && isA1) {
              visualComfortTokens += 1
              const prev = outOfBandWords.get(lm) || { rank: entry.rank, band: entry.band, cefr: entry.cefr, count: 0 }
              prev.count += 1
              outOfBandWords.set(lm, prev)
            } else {
              const prev = outOfBandWords.get(lm) || { rank: entry.rank, band: entry.band, cefr: entry.cefr, count: 0 }
              prev.count += 1
              outOfBandWords.set(lm, prev)
            }
            continue
          }

          // Capitalized proper noun not found in the 15K dictionary (e.g., Leo, Milo, Kyoto)
          const isCap = /^[A-Z][a-z]+(?:'s)?$/.test(raw)
          if (isCap && (posIdx > 0 || raw.length >= 2)) {
            properNounTokens += 1
            inBandTokens += 1
            visualComfortTokens += 1
            continue
          }

          unknownTokens += 1
          unknownWords.add(lower)
        }
      })
    }

    // Match PHRASE 506 chunks
    const phrasesFound = []
    for (const p of compiledPhrases) {
      if (p.regex.test(cleanText)) {
        phrasesFound.push({ id: p.id, phrase: p.phrase, band: p.band, integratedRank: p.integratedRank })
      }
    }

    const avgSentenceLen = sentenceLengths.length
      ? Number((sentenceLengths.reduce((a, b) => a + b, 0) / sentenceLengths.length).toFixed(1))
      : 0
    const maxSentenceLen = sentenceLengths.length ? Math.max(...sentenceLengths) : 0
    const coveragePct = totalTokens > 0 ? Number(((inBandTokens / totalTokens) * 100).toFixed(1)) : 0
    const visualComfortPct = totalTokens > 0 ? Number(((visualComfortTokens / totalTokens) * 100).toFixed(1)) : 0

    return {
      totalTokens,
      sentenceCount: sentences.length,
      avgSentenceLen,
      maxSentenceLen,
      clauseMarkers,
      coveragePct,
      visualComfortPct,
      properNounTokens,
      unknownTokens,
      uniqueLemmas: matchedLemmas.size,
      matchedLemmas,
      outOfBandWords: Array.from(outOfBandWords.entries())
        .map(([lemma, info]) => ({ lemma, ...info }))
        .sort((a, b) => b.rank - a.rank),
      unknownWords: Array.from(unknownWords),
      phrasesFound,
      morphHits: Array.from(morphHits),
    }
  }

  return {
    wordLedger,
    phraseLedger,
    byLemma,
    resolveLemma,
    auditText,
    DEFERRED_ABSTRACT_1A,
    CIVIC_SOCIETY_DOMAINS,
  }
}

function extractCurrentUnitText(courseData, unitId) {
  const epb = courseData.EXTRA_PICTURE_BOOKS || {}
  const es = courseData.EXTRA_STORIES || {}
  const ei = courseData.EXTRA_INTER || {}
  const ea = courseData.EXTRA_ADVANCED || {}
  const nat = (courseData.NATIVE_MAP || {})[unitId]
  const chunks = []

  if (epb[unitId]) {
    for (const p of epb[unitId]) chunks.push(p.plain || p.html || '')
  } else if (nat === 'u1') {
    for (const p of courseData.U1_PAGES || []) {
      for (const s of p.sentences || []) chunks.push(s.plain || s.html || '')
    }
  } else if (nat === 'u2') {
    for (const l of courseData.U2_BAKERY?.lines || []) chunks.push(l.plain || l.html || '')
  } else if (nat === 'u2b') {
    for (const p of courseData.U2B_STORY?.paragraphs || []) chunks.push(p.plain || p.html || '')
  } else if (nat === 'u2e' && es.u2e) {
    for (const p of es.u2e.paragraphs || []) chunks.push(typeof p === 'string' ? p : p.plain || p.html || '')
  } else if (nat === 'u3') {
    for (const m of courseData.U3_CHAT?.messages || []) chunks.push(m.text || m.html || '')
  } else if (nat === 'u3b') {
    for (const m of courseData.U3B_GROUP?.messages || []) chunks.push(m.text || m.html || '')
  } else if (nat === 'u4') {
    const em = courseData.U4_EMAIL || {}
    if (em.subject) chunks.push(em.subject)
    for (const b of em.blocks || em.paragraphs || []) chunks.push(typeof b === 'string' ? b : b.plain || b.html || '')
  } else if (nat === 'u5') {
    for (const r of courseData.U5_NOTICE || []) chunks.push(r.en || r.html || '')
  } else if (nat === 'u5b') {
    // Hardcoded Event Poster in ReadingUnitViews.jsx (Weekend Jazz Night)
    chunks.push('Live at Blue Note Cellar. Weekend Jazz Night. Featuring The Kamogawa Quartet. Saturday December 20. Doors 7:00 PM. Music starts 8:00 PM. 15 dollar cover at the door. Cash or card. RSVP online for table seating; standing room open all night.')
  } else if (nat === 'u5c') {
    const fp = courseData.U5C_FINEPRINT || {}
    if (fp.headline) chunks.push(fp.headline)
    if (fp.price) chunks.push(fp.price)
    for (const b of fp.bullets || []) chunks.push(b)
    if (fp.finePrint) chunks.push(fp.finePrint)
  } else if (nat === 'u6') {
    for (const l of courseData.U6_MEME_LAYERS || []) chunks.push(l.en || '')
  } else if (nat === 'u6b') {
    const items = Array.isArray(courseData.U6B_REVIEWS)
      ? courseData.U6B_REVIEWS
      : courseData.U6B_REVIEWS?.items || courseData.U6B_REVIEWS?.reviews || []
    for (const r of items) {
      if (r.title) chunks.push(r.title)
      chunks.push(r.body || r.text || r.html || '')
    }
  } else if (nat === 'u6c') {
    const f = courseData.U6C_FORUM || {}
    if (f.title) chunks.push(f.title)
    if (f.body) chunks.push(f.body)
    for (const c of f.comments || []) chunks.push(c.body || c.text || c.html || '')
  } else if (nat === 'u7') {
    for (const p of courseData.U7_ESSAY || []) {
      for (const s of p.sentences || []) chunks.push(s.html || s.plain || '')
    }
  } else if (nat === 'u7b') {
    for (const p of courseData.U7B_ESSAY?.paragraphs || []) {
      for (const s of p.sentences || []) chunks.push(s.html || s.plain || '')
    }
  } else if (nat === 'u8') {
    const arr = Array.isArray(courseData.U8_CLOSE) ? courseData.U8_CLOSE : courseData.U8_CLOSE?.paragraphs || []
    for (const p of arr) {
      if (p && Array.isArray(p.sentences)) {
        for (const s of p.sentences) chunks.push(s.html || s.plain || '')
      } else {
        chunks.push(typeof p === 'string' ? p : p.html || p.text || '')
      }
    }
  } else if (nat === 'u9') {
    for (const p of courseData.U9_BOOK?.paragraphs || []) chunks.push(typeof p === 'string' ? p : p.html || p.text || '')
  } else if (es[unitId]) {
    for (const p of es[unitId].paragraphs || []) chunks.push(typeof p === 'string' ? p : p.plain || p.html || '')
  } else if (ei[unitId]) {
    const obj = ei[unitId]
    for (const fk of ['subject', 'postTitleHtml', 'bodyHtml', 'body', 'plain', 'captionHtml', 'role']) {
      if (obj[fk]) chunks.push(obj[fk])
    }
    for (const k of ['messages', 'blocks', 'paragraphs', 'rows', 'posts', 'comments', 'reviews', 'items', 'layers']) {
      if (Array.isArray(obj[k])) {
        for (const it of obj[k]) {
          if (typeof it === 'string') chunks.push(it)
          else if (it && typeof it === 'object') {
            if (Array.isArray(it.sentences)) {
              for (const s of it.sentences) chunks.push(s.plain || s.html || '')
            }
            for (const fk of ['text', 'plain', 'html', 'en', 'body', 'desc']) {
              if (it[fk]) {
                chunks.push(it[fk])
                break
              }
            }
          }
        }
      }
    }
  } else if (ea[unitId]) {
    for (const p of ea[unitId].paragraphs || []) chunks.push(typeof p === 'string' ? p : p.html || p.text || '')
  }

  return chunks.join(' ')
}

function targetBandForModule(levelId, modId) {
  if (modId === 'm0') return 'band2'
  if (modId === 'm1') return 'band3'
  if (modId === 'm2') return 'band4'
  if (levelId === 'intermediate') return 'band5'
  return 'extended'
}

export function auditCourseData(courseData, engine = loadLexicalEngine()) {
  const lemmaDocFreq = new Map() // lemma -> Set(unitId)
  const lemmaTotalFreq = new Map() // lemma -> total count
  const phraseDocFreq = new Map() // phraseId -> Set(unitId)
  const moduleSummaries = []
  const unitReports = []

  for (const lvl of courseData.LEVELS || []) {
    for (const mod of lvl.modules || []) {
      const targetBand = targetBandForModule(lvl.id, mod.id)
      const modLemmas = new Set()
      const modPhrases = new Set()
      let modTokens = 0
      let modCovSum = 0
      let modSentLenSum = 0
      let modClauseMarkers = 0
      let unitCount = 0

      for (const u of mod.units || []) {
        const text = extractCurrentUnitText(courseData, u.id)
        const res = engine.auditText(text, targetBand)
        unitCount += 1
        modTokens += res.totalTokens
        modCovSum += res.coveragePct
        modSentLenSum += res.avgSentenceLen
        modClauseMarkers += res.clauseMarkers

        for (const [lm, cnt] of res.matchedLemmas.entries()) {
          modLemmas.add(lm)
          lemmaTotalFreq.set(lm, (lemmaTotalFreq.get(lm) || 0) + cnt)
          if (!lemmaDocFreq.has(lm)) lemmaDocFreq.set(lm, new Set())
          lemmaDocFreq.get(lm).add(u.id)
        }
        for (const ph of res.phrasesFound) {
          modPhrases.add(ph.id)
          if (!phraseDocFreq.has(ph.id)) phraseDocFreq.set(ph.id, new Set())
          phraseDocFreq.get(ph.id).add(u.id)
        }

        unitReports.push({
          id: u.id,
          title: u.title,
          levelId: lvl.id,
          moduleId: mod.id,
          targetBand,
          tokens: res.totalTokens,
          sentences: res.sentenceCount,
          avgSentenceLen: res.avgSentenceLen,
          clauseMarkers: res.clauseMarkers,
          coveragePct: res.coveragePct,
          uniqueLemmas: res.uniqueLemmas,
          phraseCount: res.phrasesFound.length,
          outOfBandCount: res.outOfBandWords.length,
          topOutOfBand: res.outOfBandWords.slice(0, 6).map((x) => `${x.lemma}(#${x.rank})`),
        })
      }

      moduleSummaries.push({
        levelId: lvl.id,
        moduleId: mod.id,
        title: mod.title,
        targetBand,
        units: unitCount,
        totalTokens: modTokens,
        avgTokens: unitCount ? Math.round(modTokens / unitCount) : 0,
        avgCoveragePct: unitCount ? Number((modCovSum / unitCount).toFixed(1)) : 0,
        avgSentenceLen: unitCount ? Number((modSentLenSum / unitCount).toFixed(1)) : 0,
        clauseMarkers: modClauseMarkers,
        uniqueLemmas: modLemmas.size,
        uniquePhrases: modPhrases.size,
      })
    }
  }

  // Band-by-band Contextual Diversity Ledger (Bands 1-5)
  const bandReport = {}
  for (const band of ['band1', 'band2', 'band3', 'band4', 'band5']) {
    const targetWords = engine.wordLedger.words.filter((w) => w.band === band)
    let covered1 = 0
    let reinforced3 = 0
    let anchored6 = 0
    const missing = []
    const underExposed = []

    for (const w of targetWords) {
      const df = lemmaDocFreq.get(w.lemma)?.size || 0
      if (df >= 1) covered1 += 1
      if (df >= 3) reinforced3 += 1
      if (df >= 6) anchored6 += 1
      if (df === 0) missing.push({ rank: w.rank, lemma: w.lemma, cefr: w.cefr })
      else if (df < 3) underExposed.push({ rank: w.rank, lemma: w.lemma, stories: df })
    }

    bandReport[band] = {
      targetCount: targetWords.length,
      covered1,
      coveredPct: Number(((covered1 / Math.max(1, targetWords.length)) * 100).toFixed(1)),
      reinforced3,
      reinforcedPct: Number(((reinforced3 / Math.max(1, targetWords.length)) * 100).toFixed(1)),
      anchored6,
      anchoredPct: Number(((anchored6 / Math.max(1, targetWords.length)) * 100).toFixed(1)),
      missingCount: missing.length,
      topMissing: missing.slice(0, 40),
      topUnderExposed: underExposed.slice(0, 25),
    }
  }

  // PHRASE 506 Contextual Diversity Ledger
  const allPhrases = engine.phraseLedger.phrases
  let phCov1 = 0
  let phReinf3 = 0
  const phMissing = []
  for (const p of allPhrases) {
    const df = phraseDocFreq.get(p.id)?.size || 0
    if (df >= 1) phCov1 += 1
    if (df >= 3) phReinf3 += 1
    if (df === 0) phMissing.push({ rank: p.integratedRank, phrase: p.phrase, band: p.band })
  }

  const totalTokens = moduleSummaries.reduce((a, m) => a + m.totalTokens, 0)
  const totalUniqueLemmas = lemmaDocFreq.size
  const totalLemmas5k = Array.from(lemmaDocFreq.keys()).filter((lm) => {
    const e = engine.byLemma.get(lm)
    return e && e.rank <= 5500
  }).length

  // Civic, Government, Bureaucracy, Legal, Economic & Society Ledger (Intermediate Part 1 target)
  const civicReport = {}
  let civicTotal = 0
  let civicCov1 = 0
  let civicReinf3 = 0
  for (const [domain, words] of Object.entries(CIVIC_SOCIETY_DOMAINS)) {
    let cov1 = 0
    let reinf3 = 0
    const missing = []
    for (const w of words) {
      civicTotal += 1
      const lm = engine.resolveLemma(w) || w
      const df = Math.max(
        lemmaDocFreq.get(w)?.size || 0,
        lemmaDocFreq.get(lm)?.size || 0,
        rawWordDocFreq.get(w)?.size || 0,
      )
      if (df >= 1) { cov1 += 1; civicCov1 += 1 }
      if (df >= 3) { reinf3 += 1; civicReinf3 += 1 }
      if (df === 0) missing.push(w)
    }
    civicReport[domain] = {
      targetCount: words.length,
      covered1: cov1,
      coveredPct: Number(((cov1 / Math.max(1, words.length)) * 100).toFixed(1)),
      reinforced3: reinf3,
      missingCount: missing.length,
      topMissing: missing.slice(0, 20),
    }
  }

  return {
    totals: {
      units: unitReports.length,
      runningWords: totalTokens,
      uniqueLemmasObserved: totalUniqueLemmas,
      core5500Covered: totalLemmas5k,
      core5500Target: 5502,
      phrasesCovered1: phCov1,
      phrasesReinforced3: phReinf3,
      phrasesTarget: allPhrases.length,
      civicCovered1: civicCov1,
      civicReinforced3: civicReinf3,
      civicTarget: civicTotal,
    },
    moduleSummaries,
    bandReport,
    civicReport,
    phraseReport: {
      targetCount: allPhrases.length,
      covered1: phCov1,
      coveredPct: Number(((phCov1 / Math.max(1, allPhrases.length)) * 100).toFixed(1)),
      reinforced3: phReinf3,
      topMissing: phMissing.slice(0, 40),
    },
    unitReports,
  }
}

const CURRICULUM_FILE_ORDER = [
  'band-1a1.json',
  'band-1a2.json',
  'band-1b.json',
  'band-1c.json',
  'band-inter-p1.json',
  'band-inter-p2.json',
  'band-inter-p3.json',
  'band-adv.json',
]

function targetBandForCurriculumFile(fileName, unitBand) {
  const b = String(unitBand || fileName || '').toLowerCase()
  if (b.includes('1a1')) return { targetBand: 'band1', allowA1Visual: true }
  if (b.includes('1a2')) return { targetBand: 'band2', allowA1Visual: true }
  if (b.includes('1b')) return { targetBand: 'band3', allowA1Visual: false }
  if (b.includes('1c')) return { targetBand: 'band4', allowA1Visual: false }
  if (b.includes('inter')) return { targetBand: 'band5', allowA1Visual: false }
  return { targetBand: 'extended', allowA1Visual: false }
}

function extractCurriculumUnitText(unit) {
  const parts = []
  if (Array.isArray(unit.spreads)) {
    for (const sp of unit.spreads) {
      if (typeof sp === 'string') parts.push(sp)
      else if (sp && sp.text) parts.push(sp.text)
    }
  }
  if (Array.isArray(unit.paragraphs)) {
    for (const p of unit.paragraphs) {
      parts.push(typeof p === 'string' ? p : p.text || p.plain || p.html || '')
    }
  }
  if (Array.isArray(unit.messages)) {
    for (const m of unit.messages) {
      parts.push(typeof m === 'string' ? m : m.text || m.body || '')
    }
  }
  if (Array.isArray(unit.blocks)) {
    for (const b of unit.blocks) {
      parts.push(typeof b === 'string' ? b : b.text || b.body || '')
    }
  }
  if (unit.body) parts.push(unit.body)
  return parts.join(' ').trim()
}

export function auditCurriculumDir(dirPath = CURRICULUM_DIR, engine = loadLexicalEngine()) {
  const existingFiles = fs.existsSync(dirPath)
    ? fs.readdirSync(dirPath).filter((f) => f.endsWith('.json') && CURRICULUM_FILE_ORDER.includes(f))
    : []
  const orderedFiles = CURRICULUM_FILE_ORDER.filter((f) => existingFiles.includes(f))

  const lemmaDocFreq = new Map()
  const rawWordDocFreq = new Map()
  const phraseDocFreq = new Map()
  const seenLemmasSoFar = new Set()
  const fileSummaries = []
  const unitReports = []
  let totalEmDashes = 0

  for (const fname of orderedFiles) {
    const rawStr = fs.readFileSync(path.join(dirPath, fname), 'utf8')
    totalEmDashes += (rawStr.match(/\u2014/g) || []).length
    const data = JSON.parse(rawStr)
    const units = Array.isArray(data) ? data : data.units || data.books || []
    let fileTokens = 0
    let fileCovSum = 0
    let fileVisSum = 0
    let fileSentLenSum = 0
    let fileClauses = 0
    const fileLemmas = new Set()
    const filePhrases = new Set()

    for (const u of units) {
      const { targetBand, allowA1Visual } = targetBandForCurriculumFile(fname, u.band || data.band)
      const text = extractCurriculumUnitText(u)
      const res = engine.auditText(text, targetBand, { allowA1Visual })

      // Pure Flow verification: % of tokens whose lemma was already met in earlier books
      let pureFlowKnownPct = null
      let pureFlowNewLemmas = []
      if (u.pureFlow) {
        let knownTok = 0
        let totalLmTok = 0
        for (const [lm, cnt] of res.matchedLemmas.entries()) {
          totalLmTok += cnt
          if (seenLemmasSoFar.has(lm)) knownTok += cnt
          else pureFlowNewLemmas.push(lm)
        }
        pureFlowKnownPct = totalLmTok > 0 ? Number(((knownTok / totalLmTok) * 100).toFixed(1)) : 100
      }

      fileTokens += res.totalTokens
      fileCovSum += res.coveragePct
      fileVisSum += res.visualComfortPct
      fileSentLenSum += res.avgSentenceLen
      fileClauses += res.clauseMarkers

      for (const [lm] of res.matchedLemmas.entries()) {
        fileLemmas.add(lm)
        seenLemmasSoFar.add(lm)
        if (!lemmaDocFreq.has(lm)) lemmaDocFreq.set(lm, new Set())
        lemmaDocFreq.get(lm).add(u.id)
      }
      for (const rawTok of (text.toLowerCase().match(/[a-z]+/g) || [])) {
        if (!rawWordDocFreq.has(rawTok)) rawWordDocFreq.set(rawTok, new Set())
        rawWordDocFreq.get(rawTok).add(u.id)
      }
      for (const ph of res.phrasesFound) {
        filePhrases.add(ph.id)
        if (!phraseDocFreq.has(ph.id)) phraseDocFreq.set(ph.id, new Set())
        phraseDocFreq.get(ph.id).add(u.id)
      }

      const unitEmDashes = (JSON.stringify(u).match(/\u2014/g) || []).length
      const hardOutOfBand = res.outOfBandWords.filter((w) => {
        if (!allowA1Visual) return true
        return String(w.cefr || '').toLowerCase() !== 'a1'
      })

      unitReports.push({
        file: fname,
        id: u.id,
        title: u.title,
        world: u.world || '',
        pureFlow: Boolean(u.pureFlow),
        pureFlowKnownPct,
        pureFlowNewLemmas,
        targetBand,
        tokens: res.totalTokens,
        sentences: res.sentenceCount,
        avgSentenceLen: res.avgSentenceLen,
        maxSentenceLen: res.maxSentenceLen,
        clauseMarkers: res.clauseMarkers,
        coveragePct: res.coveragePct,
        visualComfortPct: res.visualComfortPct,
        uniqueLemmas: res.uniqueLemmas,
        phrases: res.phrasesFound.map((p) => p.phrase),
        hardOutOfBand: hardOutOfBand.map((w) => `${w.lemma}(#${w.rank},${w.cefr || '-'})`),
        unknownWords: res.unknownWords,
        emDashes: unitEmDashes,
      })
    }

    fileSummaries.push({
      file: fname,
      units: units.length,
      totalTokens: fileTokens,
      avgTokens: units.length ? Math.round(fileTokens / units.length) : 0,
      avgCoveragePct: units.length ? Number((fileCovSum / units.length).toFixed(1)) : 0,
      avgVisualComfortPct: units.length ? Number((fileVisSum / units.length).toFixed(1)) : 0,
      avgSentenceLen: units.length ? Number((fileSentLenSum / units.length).toFixed(1)) : 0,
      clauseMarkers: fileClauses,
      uniqueLemmas: fileLemmas.size,
      uniquePhrases: filePhrases.size,
    })
  }

  // Band-by-band report + Story-Ready 1A (405 words) report
  const bandReport = {}
  for (const band of ['band1', 'band2', 'band3', 'band4', 'band5']) {
    const targetWords = engine.wordLedger.words.filter((w) => w.band === band)
    let covered1 = 0
    let reinforced3 = 0
    let anchored6 = 0
    const missing = []
    const missingStoryReady = []
    const underExposedStoryReady = []
    let storyReadyTarget = 0
    let storyReadyCov1 = 0
    let storyReadyReinf3 = 0

    for (const w of targetWords) {
      const df = lemmaDocFreq.get(w.lemma)?.size || 0
      const isStoryReady = !engine.DEFERRED_ABSTRACT_1A.has(w.lemma)
      if (isStoryReady) {
        storyReadyTarget += 1
        if (df >= 1) storyReadyCov1 += 1
        if (df >= 3) storyReadyReinf3 += 1
        if (df === 0) missingStoryReady.push({ rank: w.rank, lemma: w.lemma })
        else if (df < 3) underExposedStoryReady.push({ rank: w.rank, lemma: w.lemma, stories: df })
      }
      if (df >= 1) covered1 += 1
      if (df >= 3) reinforced3 += 1
      if (df >= 6) anchored6 += 1
      if (df === 0) missing.push({ rank: w.rank, lemma: w.lemma, cefr: w.cefr })
    }

    bandReport[band] = {
      targetCount: targetWords.length,
      covered1,
      coveredPct: Number(((covered1 / Math.max(1, targetWords.length)) * 100).toFixed(1)),
      reinforced3,
      reinforcedPct: Number(((reinforced3 / Math.max(1, targetWords.length)) * 100).toFixed(1)),
      anchored6,
      anchoredPct: Number(((anchored6 / Math.max(1, targetWords.length)) * 100).toFixed(1)),
      storyReadyTarget,
      storyReadyCov1,
      storyReadyCovPct: Number(((storyReadyCov1 / Math.max(1, storyReadyTarget)) * 100).toFixed(1)),
      storyReadyReinf3,
      storyReadyReinfPct: Number(((storyReadyReinf3 / Math.max(1, storyReadyTarget)) * 100).toFixed(1)),
      missingCount: missing.length,
      missingStoryReady,
      underExposedStoryReady,
      topMissing: missing.slice(0, 60),
    }
  }

  const allPhrases = engine.phraseLedger.phrases
  let phCov1 = 0
  let phReinf3 = 0
  const phByBand = {}
  for (const p of allPhrases) {
    const df = phraseDocFreq.get(p.id)?.size || 0
    if (!phByBand[p.band]) phByBand[p.band] = { target: 0, covered1: 0, reinforced3: 0, missing: [] }
    phByBand[p.band].target += 1
    if (df >= 1) { phCov1 += 1; phByBand[p.band].covered1 += 1 }
    if (df >= 3) { phReinf3 += 1; phByBand[p.band].reinforced3 += 1 }
    if (df === 0) phByBand[p.band].missing.push(p.phrase)
  }

  const civicReport = {}
  let civicTotal = 0
  let civicCov1 = 0
  for (const [domain, words] of Object.entries(CIVIC_SOCIETY_DOMAINS)) {
    let cov1 = 0
    const missing = []
    for (const w of words) {
      civicTotal += 1
      const lm = engine.resolveLemma(w) || w
      const df = Math.max(
        lemmaDocFreq.get(w)?.size || 0,
        lemmaDocFreq.get(lm)?.size || 0,
        rawWordDocFreq.get(w)?.size || 0,
      )
      if (df >= 1) { cov1 += 1; civicCov1 += 1 }
      else missing.push(w)
    }
    civicReport[domain] = { targetCount: words.length, covered1: cov1, missing }
  }

  const totalTokens = fileSummaries.reduce((a, m) => a + m.totalTokens, 0)
  const totalLemmas5k = Array.from(lemmaDocFreq.keys()).filter((lm) => {
    const e = engine.byLemma.get(lm)
    return e && e.rank <= 5500
  }).length

  return {
    totals: {
      files: orderedFiles.length,
      units: unitReports.length,
      runningWords: totalTokens,
      uniqueLemmasObserved: lemmaDocFreq.size,
      core5500Covered: totalLemmas5k,
      core5500Target: 5502,
      phrasesCovered1: phCov1,
      phrasesReinforced3: phReinf3,
      phrasesTarget: allPhrases.length,
      civicCovered1: civicCov1,
      civicTarget: civicTotal,
      totalEmDashes,
    },
    fileSummaries,
    bandReport,
    phraseByBand: phByBand,
    civicReport,
    unitReports,
  }
}

// CLI Runner
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const asJson = args.includes('--json')
  const useCurriculum = args.includes('--curriculum')
  const bandFilterIdx = args.indexOf('--band')
  const bandFilter = bandFilterIdx >= 0 ? args[bandFilterIdx + 1] : null
  const queueIdx = args.indexOf('--queue')
  const queueLimit = queueIdx >= 0 ? parseInt(args[queueIdx + 1], 10) || 25 : 20

  const engine = loadLexicalEngine()

  if (useCurriculum) {
    const report = auditCurriculumDir(CURRICULUM_DIR, engine)
    if (asJson) {
      console.log(JSON.stringify(report, null, 2))
      process.exit(0)
    }
    console.log('\n=== ARTICO ACT I CURRICULUM DUAL-LEDGER AUDIT ===')
    console.log(
      `Files: ${report.totals.files} | Units: ${report.totals.units} | Running Words: ${report.totals.runningWords.toLocaleString()} | ` +
        `Core 5,500: ${report.totals.core5500Covered}/${report.totals.core5500Target} | ` +
        `PHRASE 506: ${report.totals.phrasesCovered1}/${report.totals.phrasesTarget} | ` +
        `Civic 301: ${report.totals.civicCovered1}/${report.totals.civicTarget} | Em-dashes: ${report.totals.totalEmDashes}`,
    )
    console.log('\n--- Per-File Summary ---')
    for (const f of report.fileSummaries) {
      console.log(
        `  ${f.file.padEnd(20)} | ${String(f.units).padStart(2)}u | ${String(f.totalTokens).padStart(5)}w (avg ${String(f.avgTokens).padStart(3)}w) | ` +
          `rawCov ${String(f.avgCoveragePct).padStart(5)}% | visComf ${String(f.avgVisualComfortPct).padStart(5)}% | ` +
          `sent ${String(f.avgSentenceLen).padStart(4)}w | clauses ${String(f.clauseMarkers).padStart(3)} | chunks ${String(f.uniquePhrases).padStart(2)}`,
      )
    }
    console.log('\n--- Per-Unit Detail (Alerts & Comfort) ---')
    for (const u of report.unitReports) {
      const pfStr = u.pureFlow ? ` | PURE_FLOW ${u.pureFlowKnownPct}%${u.pureFlowNewLemmas.length ? ' new:[' + u.pureFlowNewLemmas.join(',') + ']' : ''}` : ''
      const oobStr = u.hardOutOfBand.length ? ` | non-A1 OOB: ${u.hardOutOfBand.slice(0, 5).join(', ')}` : ''
      const unkStr = u.unknownWords.length ? ` | UNK: ${u.unknownWords.join(', ')}` : ''
      console.log(
        `  [${u.id.padEnd(6)}] ${u.title.slice(0, 30).padEnd(30)} | ${String(u.tokens).padStart(3)}w | ` +
          `raw ${String(u.coveragePct).padStart(5)}% | vis ${String(u.visualComfortPct).padStart(5)}% | ` +
          `sent ${String(u.avgSentenceLen).padStart(4)}w | cl ${u.clauseMarkers}${pfStr}${oobStr}${unkStr}`,
      )
    }
    console.log('\n--- Band Contextual Diversity ---')
    const bandsToShow = bandFilter ? [bandFilter] : ['band1', 'band2', 'band3', 'band4', 'band5']
    for (const b of bandsToShow) {
      const r = report.bandReport[b]
      if (!r) continue
      const srNote = b === 'band1' || b === 'band2'
        ? ` | Story-Ready: ${r.storyReadyCov1}/${r.storyReadyTarget} (${r.storyReadyCovPct}%, >=3: ${r.storyReadyReinf3})`
        : ''
      console.log(
        `  ${b.padEnd(6)} (${String(r.targetCount).padStart(4)}w): >=1: ${String(r.covered1).padStart(4)} (${String(r.coveredPct).padStart(5)}%) | >=3: ${String(r.reinforced3).padStart(4)}${srNote}`,
      )
      if (b === 'band1' || b === 'band2') {
        console.log(`    Missing story-ready ${b} (${r.missingStoryReady.length}): ${r.missingStoryReady.slice(0, queueLimit).map((x) => x.lemma).join(', ')}`)
      } else {
        console.log(`    Top missing ${b}: ${r.topMissing.slice(0, queueLimit).map((x) => x.lemma).join(', ')}`)
      }
    }
    console.log('\n--- PHRASE 506 by Band ---')
    for (const [b, info] of Object.entries(report.phraseByBand)) {
      console.log(`  ${b.padEnd(6)}: ${info.covered1}/${info.target} (>=3: ${info.reinforced3}) | missing sample: ${info.missing.slice(0, 12).join(', ')}`)
    }
    process.exit(0)
  }

  const courseData = JSON.parse(fs.readFileSync(COURSE_JSON_PATH, 'utf8'))
  const report = auditCourseData(courseData, engine)

  if (asJson) {
    console.log(JSON.stringify(report, null, 2))
    process.exit(0)
  }

  console.log('\n=== ARTICO READING DUAL-LEDGER BASELINE AUDIT ===')
  console.log(
    `Total Units: ${report.totals.units} | Running Words: ${report.totals.runningWords.toLocaleString()} | ` +
      `Core 5,500 Words Covered: ${report.totals.core5500Covered}/${report.totals.core5500Target} ` +
      `(${((report.totals.core5500Covered / report.totals.core5500Target) * 100).toFixed(1)}%) | ` +
      `PHRASE 506 Chunks: ${report.totals.phrasesCovered1}/${report.totals.phrasesTarget} ` +
      `(${report.phraseReport.coveredPct}%)`,
  )

  console.log('\n--- Per-Module Health (Coverage, Length, Clause Depth) ---')
  for (const m of report.moduleSummaries) {
    console.log(
      `  [${m.moduleId.padEnd(3)}] ${m.title.slice(0, 38).padEnd(38)} | ` +
        `${String(m.units).padStart(2)}u | ${String(m.totalTokens).padStart(5)}w (avg ${String(m.avgTokens).padStart(3)}w) | ` +
        `cov ${String(m.avgCoveragePct).padStart(5)}% | sent ${String(m.avgSentenceLen).padStart(4)}w | ` +
        `clauses ${String(m.clauseMarkers).padStart(3)} | chunks ${String(m.uniquePhrases).padStart(2)}`,
    )
  }

  console.log('\n--- Contextual Diversity Across Bands (Distinct Stories per Word) ---')
  const bandsToShow = bandFilter ? [bandFilter] : ['band1', 'band2', 'band3', 'band4', 'band5']
  for (const b of bandsToShow) {
    const r = report.bandReport[b]
    if (!r) continue
    console.log(
      `  ${b.padEnd(6)} (${String(r.targetCount).padStart(4)} words): ` +
        `>=1 story: ${String(r.covered1).padStart(4)} (${String(r.coveredPct).padStart(5)}%) | ` +
        `>=3 stories: ${String(r.reinforced3).padStart(4)} (${String(r.reinforcedPct).padStart(5)}%) | ` +
        `>=6 stories: ${String(r.anchored6).padStart(4)} (${String(r.anchoredPct).padStart(5)}%)`,
    )
    console.log(
      `    Top missing ${b}: ${r.topMissing
        .slice(0, queueLimit)
        .map((x) => `${x.lemma}(#${x.rank})`)
        .join(', ')}`,
    )
  }

  console.log(
    `\n--- Civic, Bureaucracy, Law & Society Ledger (Intermediate Part 1 Smuggling Target: ${report.totals.civicCovered1}/${report.totals.civicTarget} covered, >=3 stories: ${report.totals.civicReinforced3}) ---`,
  )
  for (const [domain, info] of Object.entries(report.civicReport)) {
    console.log(
      `  ${domain.padEnd(20)} (${String(info.targetCount).padStart(2)}w): >=1 story ${String(info.covered1).padStart(2)} (${String(info.coveredPct).padStart(5)}%) | >=3 stories ${String(info.reinforced3).padStart(2)} | missing sample: ${info.topMissing.slice(0, 10).join(', ')}`,
    )
  }

  console.log(
    `\n--- Top Missing PHRASE 506 Chunks (covered: ${report.phraseReport.covered1}/${report.phraseReport.targetCount}, >=3 stories: ${report.phraseReport.reinforced3}) ---`,
  )
  console.log(
    '  ' +
      report.phraseReport.topMissing
        .slice(0, queueLimit)
        .map((p) => `"${p.phrase}"(#${p.rank})`)
        .join(', '),
  )
}
