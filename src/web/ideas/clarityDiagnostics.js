/* Deterministic surface-level craft diagnostics and token-level LCS diff.
   Strictly local string heuristics: no fake AI grading, no quality scores,
   and no claims about factual truth or logical validity. */

const ABBREVIATIONS = new Set([
  'dr',
  'mr',
  'mrs',
  'ms',
  'prof',
  'sr',
  'jr',
  'st',
  'vs',
  'etc',
  'fig',
  'no',
  'vol',
  'ed',
  'e.g',
  'i.e',
  'u.s',
  'u.k',
  'ph.d',
])

const FILLER_TERMS = [
  'to be honest',
  'you know',
  'kind of',
  'sort of',
  'i mean',
  'basically',
  'actually',
  'literally',
  'honestly',
  'umm',
  'uhh',
  'erm',
  'um',
  'uh',
  'er',
]

const COLLOQUIAL_LIKE_PATTERNS = [
  /(?:^|[\s,])like,\s+/gi,
  /,\s+like(?=\s+(?:a|an|the|maybe|really|totally|super|very|just|so|basically|actually|you|i|we|they|it|this|that)\b)/gi,
  /\b(?:um|uh|er|erm|so|well|basically|actually|literally)\s+like\b/gi,
  /\b(?:i|he|she)\s+was\s+like\b/gi,
  /\b(?:we|they|you)\s+were\s+like\b/gi,
  /\blike\s+(?:um|uh|you\s+know|sort\s+of|kind\s+of)\b/gi,
]

const THROAT_CLEARING_PHRASES = [
  "in today's modern society",
  "in today's society",
  "in today's world",
  'it is important to note that',
  'it should be noted that',
  'it is worth noting that',
  'for all intents and purposes',
  'plays an important role in',
  'at the end of the day',
  'due to the fact that',
  'from the perspective of',
  'as a matter of fact',
  'needless to say',
  'plays a role in',
  'when it comes to',
  'the fact that',
  'in order to',
  'is a very',
]

const VAGUE_PLACEHOLDERS = [
  'stakeholders',
  'facilitating',
  'facilitate',
  'leveraging',
  'leverage',
  'utilizing',
  'utilize',
  'synergies',
  'synergy',
  'alignment',
  'paradigm',
  'holistic',
  'optimize',
  'ecosystem',
  'dynamics',
  'various',
  'aspects',
  'impact',
  'things',
  'stuff',
]

const ABSOLUTIST_TERMS = [
  'without exception',
  'every single',
  'all people',
  'undeniably',
  'guaranteed',
  'impossible',
  'everybody',
  'obviously',
  'everyone',
  'clearly',
  'always',
  'nobody',
  'no one',
  'proves',
  'never',
]

const WEAK_HEDGE_PHRASES = [
  'sorry if this makes no sense',
  "i don't really know, but",
  'i could be totally wrong',
  'this might sound dumb',
  'this may sound stupid',
  "maybe it's kind of",
  'just a random thought',
  'just my two cents',
  'sort of arguably',
  'perhaps possibly',
  'i might be wrong',
  'just my opinion',
  'i am no expert',
  "i'm no expert",
]

const SCOPING_SIGNALS = [
  'if and only if',
  'on the other hand',
  'under conditions',
  'provided that',
  'for instance',
  'for example',
  'in contrast',
  'in practice',
  'by contrast',
  'specifically',
  'depends on',
  'depending on',
  'assuming',
  'although',
  'whereas',
  'however',
  'because',
  'roughly',
  'unless',
  'except',
  'when',
]

const MAX_LCS_CELLS = 450 * 450
const CHUNK_TOKEN_LIMIT = 180

function normalizeApostrophes(text) {
  return text.replace(/[\u2018\u2019]/g, "'")
}

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function buildPhraseRegex(phrase) {
  const escaped = escapeRegex(phrase).replace(/\s+/g, '\\s+')
  return new RegExp(`(?<![A-Za-z0-9'])${escaped}(?![A-Za-z0-9'])`, 'gi')
}

function matchPhraseCatalog(normalizedText, phrases) {
  const masked = normalizedText.split('')
  const results = []

  // Longer phrases first so overlapping shorter phrases are not double-counted.
  const ordered = [...phrases].sort((a, b) => b.length - a.length)

  for (const phrase of ordered) {
    const working = masked.join('')
    const regex = buildPhraseRegex(phrase)
    let count = 0
    let match = regex.exec(working)
    while (match !== null) {
      count += 1
      for (let i = match.index; i < match.index + match[0].length; i += 1) {
        masked[i] = ' '
      }
      match = regex.exec(working)
    }
    if (count > 0) {
      results.push({ term: phrase, count })
    }
  }

  results.sort((a, b) => b.count - a.count || a.term.localeCompare(b.term))
  return results
}

function countColloquialLike(normalizedText) {
  const hitRanges = []
  for (const pattern of COLLOQUIAL_LIKE_PATTERNS) {
    pattern.lastIndex = 0
    let match = pattern.exec(normalizedText)
    while (match !== null) {
      const likeOffset = match[0].toLowerCase().indexOf('like')
      if (likeOffset >= 0) {
        const start = match.index + likeOffset
        const end = start + 4
        const overlaps = hitRanges.some(([s, e]) => start < e && end > s)
        if (!overlaps) hitRanges.push([start, end])
      }
      match = pattern.exec(normalizedText)
    }
  }
  return hitRanges.length
}

export function countWords(text) {
  if (typeof text !== 'string') return 0
  const trimmed = text.trim()
  if (!trimmed) return 0
  return trimmed.split(/\s+/).filter((token) => /[\p{L}\p{N}]/u.test(token)).length
}

export function splitSentences(text) {
  if (typeof text !== 'string') return []
  const cleaned = text.replace(/\r\n?/g, '\n').trim()
  if (!cleaned) return []

  const paragraphs = cleaned.split(/\n+/).map((p) => p.trim()).filter(Boolean)
  const sentences = []

  for (const paragraph of paragraphs) {
    let buffer = ''
    let i = 0
    while (i < paragraph.length) {
      const ch = paragraph[i]
      buffer += ch
      if (ch === '.' || ch === '!' || ch === '?') {
        const next = paragraph[i + 1]
        const prev = paragraph[i - 1]
        const isDecimal = ch === '.' && /\d/.test(prev || '') && /\d/.test(next || '')
        const isEllipsis = ch === '.' && next === '.'
        if (!isDecimal && !isEllipsis) {
          // Consume closing quotes or brackets directly after punctuation.
          while (i + 1 < paragraph.length && /['"\u201d\u2019)\]]/.test(paragraph[i + 1])) {
            i += 1
            buffer += paragraph[i]
          }
          const trailingWordMatch = buffer.match(/([A-Za-z]+(?:\.[A-Za-z]+)*)\.$/)
          const abbrKey = trailingWordMatch ? trailingWordMatch[1].toLowerCase() : ''
          const atEnd = i + 1 >= paragraph.length
          const followedBySpace = !atEnd && /\s/.test(paragraph[i + 1])

          if ((atEnd || followedBySpace) && !ABBREVIATIONS.has(abbrKey)) {
            const candidate = buffer.trim()
            if (candidate && /[\p{L}\p{N}]/u.test(candidate)) {
              sentences.push(candidate)
            }
            buffer = ''
            while (i + 1 < paragraph.length && /\s/.test(paragraph[i + 1])) {
              i += 1
            }
          }
        }
      }
      i += 1
    }

    const remainder = buffer.trim()
    if (remainder && /[\p{L}\p{N}]/u.test(remainder)) {
      sentences.push(remainder)
    }
  }

  return sentences
}

function summarizeTerms(matches, limit = 3) {
  return matches
    .slice(0, limit)
    .map((m) => `"${m.term}"`)
    .join(', ')
}

function sumCounts(matches) {
  return matches.reduce((total, item) => total + item.count, 0)
}

export function analyzeExpressionSurface(text) {
  const safeText = typeof text === 'string' ? text : ''
  const normalized = normalizeApostrophes(safeText)
  const wordCount = countWords(safeText)
  const sentences = splitSentences(safeText)
  const sentenceCount = sentences.length
  const avgSentenceWords =
    sentenceCount > 0 ? Math.round((wordCount / sentenceCount) * 10) / 10 : 0
  const longSentences = sentences.filter((sentence) => countWords(sentence) > 35)

  const fillerMatches = matchPhraseCatalog(normalized, FILLER_TERMS)
  const colloquialLikeCount = countColloquialLike(normalized)
  if (colloquialLikeCount > 0) {
    fillerMatches.push({ term: 'like (colloquial)', count: colloquialLikeCount })
    fillerMatches.sort((a, b) => b.count - a.count || a.term.localeCompare(b.term))
  }
  const fillerCount = sumCounts(fillerMatches)

  const throatClearingMatches = matchPhraseCatalog(normalized, THROAT_CLEARING_PHRASES)
  const vaguePlaceholders = matchPhraseCatalog(normalized, VAGUE_PLACEHOLDERS)
  const absolutistFlags = matchPhraseCatalog(normalized, ABSOLUTIST_TERMS)
  const weakHedgeMatches = matchPhraseCatalog(normalized, WEAK_HEDGE_PHRASES)
  const scopingSignals = matchPhraseCatalog(normalized, SCOPING_SIGNALS)

  const observations = []

  if (wordCount > 0) {
    if (longSentences.length > 0) {
      const plural = longSentences.length === 1 ? 'sentence exceeds' : 'sentences exceed'
      observations.push({
        kind: 'nudge',
        title: 'Long sentence load',
        detail: `${longSentences.length} ${plural} 35 words. Splitting one long sentence often surfaces a hidden premise or sharpens rhythm.`,
      })
    }

    if (throatClearingMatches.length > 0 || vaguePlaceholders.length >= 2) {
      const examples = [
        ...throatClearingMatches.slice(0, 2),
        ...vaguePlaceholders.slice(0, 2),
      ].slice(0, 3)
      observations.push({
        kind: 'nudge',
        title: 'Warm-up phrasing or placeholders',
        detail: `Spotted ${summarizeTerms(examples)}. Check whether replacing one phrase with a concrete actor, mechanism, or specific noun tightens the claim.`,
      })
    }

    if (fillerCount >= 3) {
      observations.push({
        kind: 'nudge',
        title: 'Spoken filler cluster',
        detail: `Detected ${fillerCount} filler tokens (${summarizeTerms(fillerMatches)}). Natural while thinking aloud; trimming them usually clarifies a refined version or Take 2.`,
      })
    }

    if (absolutistFlags.length > 0) {
      observations.push({
        kind: 'nudge',
        title: 'Scope check on universal words',
        detail: `Terms such as ${summarizeTerms(absolutistFlags)} signal a broad claim. Ask whether the claim truly holds in all cases or under specific conditions.`,
      })
    }

    if (weakHedgeMatches.length > 0) {
      observations.push({
        kind: 'nudge',
        title: 'Self-undermining hedge',
        detail: `Phrases such as ${summarizeTerms(weakHedgeMatches)} apologize for uncertainty rather than specifying it. State the exact boundary or evidence limit instead.`,
      })
    }

    if (scopingSignals.length >= 2 && wordCount >= 15) {
      observations.push({
        kind: 'strength',
        title: 'Visible scoping and grounding',
        detail: `Uses structural markers (${summarizeTerms(scopingSignals)}) that make conditions, contrasts, or reasons easier for a reader or listener to follow.`,
      })
    }

    if (
      wordCount >= 15 &&
      longSentences.length === 0 &&
      throatClearingMatches.length === 0 &&
      fillerCount <= 1 &&
      vaguePlaceholders.length === 0 &&
      observations.length < 4
    ) {
      observations.push({
        kind: 'strength',
        title: 'Lean surface phrasing',
        detail: 'No obvious filler clusters, warm-up padding, or oversized sentences detected. Check next whether the underlying claim is specific and testable.',
      })
    }

    if (wordCount < 12 && observations.length === 0) {
      observations.push({
        kind: 'info',
        title: 'Early short draft',
        detail: `${wordCount} ${wordCount === 1 ? 'word' : 'words'} so far. Surface checks become more useful once you include a claim and at least one reason or example.`,
      })
    }
  }

  return {
    wordCount,
    sentenceCount,
    avgSentenceWords,
    longSentences,
    fillerMatches,
    fillerCount,
    throatClearingMatches,
    vaguePlaceholders,
    absolutistFlags,
    weakHedgeMatches,
    scopingSignals,
    observations: observations.slice(0, 4),
    isHeuristic: true,
    methodNote:
      'Deterministic local surface check only. It detects word patterns, not factual truth, originality, or logical soundness.',
  }
}

function tokenizeWords(text) {
  if (typeof text !== 'string') return []
  const trimmed = text.trim()
  if (!trimmed) return []
  return trimmed.split(/\s+/).filter(Boolean)
}

function lcsExact(a, b) {
  const m = a.length
  const n = b.length
  if (m === 0) return b.map((value) => ({ type: 'add', value }))
  if (n === 0) return a.map((value) => ({ type: 'del', value }))

  const cols = n + 1
  const dp = new Int32Array((m + 1) * cols)

  for (let i = m - 1; i >= 0; i -= 1) {
    const rowOffset = i * cols
    const nextRowOffset = (i + 1) * cols
    for (let j = n - 1; j >= 0; j -= 1) {
      if (a[i] === b[j]) {
        dp[rowOffset + j] = dp[nextRowOffset + j + 1] + 1
      } else {
        const down = dp[nextRowOffset + j]
        const right = dp[rowOffset + j + 1]
        dp[rowOffset + j] = down >= right ? down : right
      }
    }
  }

  const out = []
  let i = 0
  let j = 0
  while (i < m && j < n) {
    if (a[i] === b[j]) {
      out.push({ type: 'same', value: a[i] })
      i += 1
      j += 1
    } else if (dp[(i + 1) * cols + j] >= dp[i * cols + j + 1]) {
      out.push({ type: 'del', value: a[i] })
      i += 1
    } else {
      out.push({ type: 'add', value: b[j] })
      j += 1
    }
  }
  while (i < m) {
    out.push({ type: 'del', value: a[i] })
    i += 1
  }
  while (j < n) {
    out.push({ type: 'add', value: b[j] })
    j += 1
  }
  return out
}

function diffBoundedSlice(a, b) {
  let prefix = 0
  while (prefix < a.length && prefix < b.length && a[prefix] === b[prefix]) {
    prefix += 1
  }
  let suffix = 0
  while (
    suffix < a.length - prefix &&
    suffix < b.length - prefix &&
    a[a.length - 1 - suffix] === b[b.length - 1 - suffix]
  ) {
    suffix += 1
  }

  const midA = a.slice(prefix, a.length - suffix)
  const midB = b.slice(prefix, b.length - suffix)
  const tokens = []

  for (let k = 0; k < prefix; k += 1) {
    tokens.push({ type: 'same', value: a[k] })
  }

  if (midA.length === 0) {
    for (const value of midB) tokens.push({ type: 'add', value })
  } else if (midB.length === 0) {
    for (const value of midA) tokens.push({ type: 'del', value })
  } else if (midA.length * midB.length <= MAX_LCS_CELLS) {
    tokens.push(...lcsExact(midA, midB))
  } else {
    // Safeguard for unusually long unpunctuated spans: diff in bounded aligned chunks.
    const maxChunks = Math.max(
      Math.ceil(midA.length / CHUNK_TOKEN_LIMIT),
      Math.ceil(midB.length / CHUNK_TOKEN_LIMIT),
    )
    const stepA = Math.ceil(midA.length / maxChunks)
    const stepB = Math.ceil(midB.length / maxChunks)
    for (let c = 0; c < maxChunks; c += 1) {
      const sliceA = midA.slice(c * stepA, (c + 1) * stepA)
      const sliceB = midB.slice(c * stepB, (c + 1) * stepB)
      if (sliceA.length * sliceB.length <= MAX_LCS_CELLS) {
        tokens.push(...lcsExact(sliceA, sliceB))
      } else {
        for (const value of sliceA) tokens.push({ type: 'del', value })
        for (const value of sliceB) tokens.push({ type: 'add', value })
      }
    }
  }

  for (let k = a.length - suffix; k < a.length; k += 1) {
    tokens.push({ type: 'same', value: a[k] })
  }
  return tokens
}

function diffBySentencesThenWords(beforeText, afterText) {
  const sA = splitSentences(beforeText)
  const sB = splitSentences(afterText)

  if (sA.length <= 1 || sB.length <= 1 || sA.length * sB.length > MAX_LCS_CELLS) {
    return diffBoundedSlice(tokenizeWords(beforeText), tokenizeWords(afterText))
  }

  const sentenceOps = lcsExact(sA, sB)
  const tokens = []
  let pendingDel = []
  let pendingAdd = []

  const flushPending = () => {
    if (pendingDel.length === 0 && pendingAdd.length === 0) return
    const delTokens = tokenizeWords(pendingDel.join(' '))
    const addTokens = tokenizeWords(pendingAdd.join(' '))
    tokens.push(...diffBoundedSlice(delTokens, addTokens))
    pendingDel = []
    pendingAdd = []
  }

  for (const op of sentenceOps) {
    if (op.type === 'same') {
      flushPending()
      for (const word of tokenizeWords(op.value)) {
        tokens.push({ type: 'same', value: word })
      }
    } else if (op.type === 'del') {
      pendingDel.push(op.value)
    } else {
      pendingAdd.push(op.value)
    }
  }
  flushPending()
  return tokens
}

export function computeWordDiff(beforeText, afterText) {
  const safeBefore = typeof beforeText === 'string' ? beforeText : ''
  const safeAfter = typeof afterText === 'string' ? afterText : ''

  const beforeTokens = tokenizeWords(safeBefore)
  const afterTokens = tokenizeWords(safeAfter)
  const beforeWords = countWords(safeBefore)
  const afterWords = countWords(safeAfter)

  let tokens
  if (beforeTokens.length * afterTokens.length <= MAX_LCS_CELLS) {
    tokens = diffBoundedSlice(beforeTokens, afterTokens)
  } else {
    tokens = diffBySentencesThenWords(safeBefore, safeAfter)
  }

  let addedCount = 0
  let removedCount = 0
  for (const token of tokens) {
    if (token.type === 'add') addedCount += 1
    else if (token.type === 'del') removedCount += 1
  }

  const deltaWords = afterWords - beforeWords
  const compressionPct =
    beforeWords > 0 ? Math.round(((beforeWords - afterWords) / beforeWords) * 100) : 0

  return {
    tokens,
    beforeWords,
    afterWords,
    deltaWords,
    compressionPct,
    addedCount,
    removedCount,
  }
}
