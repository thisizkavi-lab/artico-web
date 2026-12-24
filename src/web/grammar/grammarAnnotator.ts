// Chapter-aware editorial annotator for Essential Grammar Notes and Review Note cards.
// Pure TypeScript (zero JSX) so Node unit tests verify annotation quality across all 175 chapters.
// Extracts each chapter's exact Tone A (Plum) and Tone B (Teal) tokens from heroes, build tables,
// examples, and color keys, plus detects wrong-form trap spans and key rule emphasis phrases.

import type { GrammarChapter, SemanticTone } from './types'

export type AnnotationKind = 'a' | 'b' | 'key' | 'avoid'

export interface AnnotationSegment {
  text: string
  kind?: AnnotationKind
}

export interface ToneToken {
  phrase: string
  tone: SemanticTone
}

const PROSE_STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'to',
  'in',
  'on',
  'at',
  'of',
  'for',
  'with',
  'by',
  'or',
  'and',
  'so',
  'as',
  'if',
  'be',
  'no',
  'not',
  'up',
  'out',
  'off',
  'it',
  'he',
  'she',
  'we',
  'you',
  'they',
  'i',
  'do',
  'one',
  'all',
  'two',
  'get',
  'got',
  'use',
  'say',
  'put',
  'see',
  'go',
  'now',
  'new',
  'big',
  'old',
  'too',
  'own',
  'word',
  'words',
  'time',
  'form',
  'forms',
  'short',
  'full',
  'real',
  'past',
  'plain',
  'thing',
  'things',
  'place',
  'person',
  'people',
  'name',
  'names',
  'rule',
  'rules',
  'action',
  'actions',
  'english',
  'speech',
  'everyday',
  'first',
  'last',
  'main',
  'same',
  'long',
  'work',
  'works',
  'verb',
  'verbs',
  'noun',
  'nouns',
  'open',
  'talk',
  'chat',
  'only',
  'also',
  'very',
  'more',
  'most',
  'less',
  'least',
  'good',
  'well',
  'best',
  'next',
  'back',
  'here',
  'then',
  'than',
  'make',
  'take',
  'give',
  'come',
  'feel',
  'look',
  'need',
  'want',
  'know',
  'like',
  'sound',
  'sounds',
  'means',
  'never',
  'always',
])

const SAFE_SHORT_GRAMMAR_TOKENS = new Set([
  'am',
  'is',
  'are',
  'was',
  'were',
  'been',
  'being',
  'has',
  'have',
  'had',
  'does',
  'did',
  'can',
  "can't",
  'cannot',
  'could',
  "couldn't",
  'will',
  "won't",
  'would',
  "wouldn't",
  'should',
  "shouldn't",
  'might',
  'must',
  'may',
  "don't",
  "doesn't",
  "didn't",
  "isn't",
  "aren't",
  "wasn't",
  "weren't",
  "haven't",
  "hasn't",
  "hadn't",
  "i'm",
  "you're",
  "we're",
  "they're",
  "he's",
  "she's",
  "it's",
  "i'll",
  "you'll",
  "we'll",
  "i'd",
  "you'd",
  "she'd",
  "he'd",
  "we'd",
  "they'd",
  "i've",
  "you've",
  "we've",
  "they've",
  "name's",
  'whose',
  'which',
  'whom',
  'who',
  'where',
  'when',
  'why',
  'how',
  'this',
  'that',
  'these',
  'those',
  'my',
  'your',
  'mine',
  'yours',
  'hers',
  'ours',
  'theirs',
  'his',
  'her',
  'its',
  'our',
  'their',
  'some',
  'any',
  'none',
  'each',
  'every',
  'both',
  'either',
  'neither',
  'another',
  'other',
  'others',
  'much',
  'many',
  'few',
  'little',
  'enough',
  'until',
  'during',
  'while',
  'since',
  'ago',
  'yet',
  'already',
  'just',
  'still',
  'anymore',
  'ever',
  'hardly',
  'barely',
  'rarely',
  'unless',
  'although',
  'though',
  'despite',
  'because',
  'however',
  'whether',
  'wish',
  'used to',
  'going to',
  'gonna',
  'wanna',
  'from',
  'spell',
  'such',
  'myself',
  'yourself',
  'himself',
  'herself',
  'itself',
  'ourselves',
  'themselves',
  'someone',
  'anyone',
  'everyone',
  'no one',
  'something',
  'anything',
  'everything',
  'nothing',
  'somewhere',
  'anywhere',
  'everywhere',
  'nowhere',
])

const NOTE_EMPHASIS_PATTERNS: readonly RegExp[] = [
  /\b(?:given name first|first name first|big letter|capital letter|spoken sound|not spelling|real fact|one person or thing|three forms|plural\/polite|plural and polite|everyday talk|everyday speech|everyday spoken English|fast speech|casual speech|formal speech|formal writing|plain word|plain verb|plain form|short form|full form|third form|exact count|one negative|same form|no apostrophe|two commas|rising tone|falling tone|statement order|no extra beat|drop the comma|keep the main word plain|never contract|never repeat|never add -s|always singular|always plural|always write I|call pets he or she|he or she)\b/gi,
  /\b(?:drop a or an|put a or an|pick a\/an|drop the|drop to|end on to|use it for|use he for|use she for|add -[a-z]+|drop -[a-z]+|keep -[a-z]+)\b/gi,
  /(?:^|[\s(])(?:-[a-z]{1,4}|'[a-z]{1,3}|[A-Z]-[A-Z](?:-[A-Z])+)(?=[\s.,;:!?)]|$)/g,
]

// Matches genuine wrong/avoid grammar examples (EN + localized JA/NE/ZH/KO patterns).
const AVOID_PATTERNS: readonly RegExp[] = [
  /\b(?:never say|never write|never use|not say|not write)\s+"[^"]{2,52}"/gi,
  /(?:,|,\s*"|\")\s*(?:never|not)\s+"[^"]{2,52}"/gi,
  /\(\s*(?:never|not)\s+[A-Za-z'][A-Za-z0-9'\-]*\s+[A-Za-z0-9'\-\s]{1,36}\)/gi,
  /,\s*(?:never|not)\s+[A-Za-z'][A-Za-z0-9'\-]*\s+[A-Za-z0-9'\-\s]{1,32}(?=[.)]|$)/gi,
  // Localized wrong-form quotes: JA 「...」とは言えません / NE "..." नभन्नुहोस् / ZH 不要说 "..." / KO "..."라고만 쓰면
  /[「"]([^「」"]{2,52})[」"]\s*(?:とは言えません|は言えません|は使えません|は不自然|は間違い|は×|नभन्नुहोस्|नलेख्नुहोस्|प्रयोग नगर्नुहोस्|गलत हो|라고만 쓰면|라고 쓰지|라고 말하지|는 어색|은 어색|는 틀려)/gi,
  /(?:不要说|不能说|不要写|不可说)\s*[「"“]([^「」"”]{2,52})[」"”]/gi,
]

function normalizeToken(raw: string): string {
  return raw
    .replace(/^[\s.,;:!?()"]+/, '')
    .replace(/[\s.,;:!?()"]+$/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function isUsefulToken(phrase: string): boolean {
  if (!phrase || phrase.length < 2) return false
  const lower = phrase.toLowerCase()
  if (/^\d+$/.test(lower)) return false
  if (/^[-'][a-z]{1,4}$/.test(lower)) return true
  if (phrase.includes(' ')) {
    const wc = phrase.split(' ').length
    return wc <= 4
  }
  if (PROSE_STOP_WORDS.has(lower)) return false
  return SAFE_SHORT_GRAMMAR_TOKENS.has(lower) || lower.length >= 4
}

export function buildChapterToneLexicon(chapter: GrammarChapter): ToneToken[] {
  const seen = new Map<string, SemanticTone>()
  const add = (raw: string, tone: SemanticTone, priority = false) => {
    const clean = normalizeToken(raw)
    if (!isUsefulToken(clean)) return
    const key = clean.toLowerCase()
    if (priority || !seen.has(key)) {
      seen.set(key, tone)
    }
  }

  // 1. Hero tagged tokens (highest signal)
  for (const pt of chapter.points) {
    for (const hero of pt.heroes) {
      for (const part of hero.parts) {
        if (part.tone) add(part.text, part.tone, true)
      }
    }
  }

  // 2. Build-table tagged cells
  for (const pt of chapter.points) {
    if (!pt.build) continue
    for (const row of pt.build.rows) {
      for (const cell of row) {
        if (!cell.tone) continue
        for (const piece of cell.text.split(/\s*\/\s*/)) {
          add(piece, cell.tone)
        }
      }
    }
  }

  // 3. More-examples tagged phrases (catches everyday variants like "My name's", "from Japan", "Japanese")
  for (const pt of chapter.points) {
    for (const ex of pt.moreExamples ?? []) {
      for (const part of ex.parts) {
        if (part.tone) add(part.text, part.tone)
      }
    }
  }

  // 4. Color-key labels (both main text and short parenthetical grammar cues like "(would)" or "(who / that)")
  const parseKeyLabel = (label: string, tone: SemanticTone) => {
    const parens = label.match(/\(([^)]+)\)/g) ?? []
    for (const p of parens) {
      for (const piece of p.slice(1, -1).split(/\s*(?:\/|,|\+|&|\bvs\.?\b)\s*/i)) {
        add(piece, tone)
      }
    }
    for (const piece of label.replace(/\([^)]*\)/g, ' ').split(/\s*(?:\/|,|\+|&|\bvs\.?\b)\s*/i)) {
      add(piece, tone)
    }
  }
  parseKeyLabel(chapter.colorKey.aLabel, 'a')
  parseKeyLabel(chapter.colorKey.bLabel, 'b')

  return Array.from(seen.entries())
    .map(([phrase, tone]) => ({ phrase, tone }))
    .sort((a, b) => b.phrase.length - a.phrase.length)
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function buildTokenRegex(phrase: string): RegExp {
  const esc = escapeRegExp(phrase)
  const startsWord = /^[A-Za-z0-9]/.test(phrase)
  const endsWord = /[A-Za-z0-9]$/.test(phrase)
  const left = startsWord ? '(?<![A-Za-z0-9\'-])' : '(?<![A-Za-z0-9])'
  const right = endsWord ? '(?![A-Za-z0-9\'-])' : '(?![A-Za-z0-9])'
  return new RegExp(`${left}${esc}${right}`, 'gi')
}

interface RawSpan {
  start: number
  end: number
  kind: AnnotationKind
  priority: number
}

function resolveSpans(text: string, spans: RawSpan[]): AnnotationSegment[] {
  if (!text) return []
  if (spans.length === 0) return [{ text }]

  const sorted = [...spans].sort(
    (a, b) => b.priority - a.priority || (b.end - b.start) - (a.end - a.start) || a.start - b.start,
  )

  const chosen: RawSpan[] = []
  for (const s of sorted) {
    if (s.start < 0 || s.end <= s.start || s.end > text.length) continue
    const overlaps = chosen.some((c) => s.start < c.end && s.end > c.start)
    if (!overlaps) chosen.push(s)
  }

  chosen.sort((a, b) => a.start - b.start)

  const out: AnnotationSegment[] = []
  let cursor = 0
  for (const s of chosen) {
    if (s.start > cursor) {
      out.push({ text: text.slice(cursor, s.start) })
    }
    out.push({ text: text.slice(s.start, s.end), kind: s.kind })
    cursor = s.end
  }
  if (cursor < text.length) {
    out.push({ text: text.slice(cursor) })
  }
  return out
}

export function annotateGrammarText(
  text: string,
  lexicon: readonly ToneToken[],
  mode: 'note' | 'recap',
): AnnotationSegment[] {
  if (!text) return []
  const spans: RawSpan[] = []

  // Pass 1: Explicit wrong / trap spans ("not Sato Ken", 'never "Did you went?"', localized traps)
  for (const re of AVOID_PATTERNS) {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      const full = m[0]
      if (m[1]) {
        const qStart = m.index + full.indexOf(m[1])
        if (m[1].length >= 2) {
          spans.push({ start: qStart, end: qStart + m[1].length, kind: 'avoid', priority: 42 })
        }
        continue
      }
      const innerMatch = full.match(/(?:never say|never write|never use|not say|not write|never|not)\s+(.+)$/i)
      if (innerMatch && innerMatch.index !== undefined) {
        const sub = innerMatch[0]
        const start = m.index + full.indexOf(sub)
        const trimmed = sub.replace(/[)\s]+$/, '')
        if (trimmed.length >= 4) {
          spans.push({ start, end: start + trimmed.length, kind: 'avoid', priority: 42 })
        }
      }
    }
  }

  // Pass 2: Quoted examples ("..." containing grammar targets; strip trailing punctuation cleanly)
  const quoteRe = /"([^"]{2,46})"/g
  let qm: RegExpExecArray | null
  while ((qm = quoteRe.exec(text)) !== null) {
    const rawInner = qm[1]
    const cleanInner = rawInner.replace(/[.,;!?]+$/, '')
    if (cleanInner.length < 2) continue
    const innerStart = qm.index + 1

    let matchedTone: SemanticTone | null = null
    for (const tok of lexicon) {
      if (cleanInner.toLowerCase() === tok.phrase.toLowerCase()) {
        matchedTone = tok.tone
        break
      }
    }
    if (matchedTone) {
      spans.push({ start: innerStart, end: innerStart + cleanInner.length, kind: matchedTone, priority: 35 })
    } else if (mode === 'note') {
      let foundInside = false
      for (const tok of lexicon) {
        const tre = buildTokenRegex(tok.phrase)
        let tm: RegExpExecArray | null
        while ((tm = tre.exec(cleanInner)) !== null) {
          foundInside = true
          spans.push({
            start: innerStart + tm.index,
            end: innerStart + tm.index + tm[0].length,
            kind: tok.tone,
            priority: 32,
          })
        }
      }
      if (!foundInside) {
        spans.push({ start: innerStart, end: innerStart + cleanInner.length, kind: 'key', priority: 20 })
      }
    }
  }

  // Pass 3: Chapter Tone A & Tone B tokens across the sentence
  for (const tok of lexicon) {
    const re = buildTokenRegex(tok.phrase)
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      spans.push({
        start: m.index,
        end: m.index + m[0].length,
        kind: tok.tone,
        priority: 30 + Math.min(8, tok.phrase.length / 4),
      })
    }
  }

  // Pass 4: Key rule emphasis phrases inside Notes (underlined in warm ink)
  if (mode === 'note') {
    for (const re of NOTE_EMPHASIS_PATTERNS) {
      re.lastIndex = 0
      let m: RegExpExecArray | null
      while ((m = re.exec(text)) !== null) {
        const raw = m[0]
        const leadSpaces = raw.length - raw.replace(/^[\s(]+/, '').length
        const start = m.index + leadSpaces
        const clean = raw.slice(leadSpaces)
        if (clean.length >= 2) {
          spans.push({ start, end: start + clean.length, kind: 'key', priority: 18 })
        }
      }
    }

    if (spans.length === 0) {
      const fallback = text.match(/\b([A-Za-z']+(?:\s+[A-Za-z']+){1,3})\b/)
      if (fallback && fallback.index !== undefined) {
        spans.push({
          start: fallback.index,
          end: fallback.index + fallback[0].length,
          kind: 'key',
          priority: 10,
        })
      }
    }
  }

  return resolveSpans(text, spans)
}

export function splitRecapExample(line: string): { rule: string; example?: string } {
  const trimmed = line.trim()
  const match = trimmed.match(/^(.*?)\s*[(\uFF08]([^()\uFF08\uFF09]{3,90})[)\uFF09]([\.\?!\u3002\u0964]?)$/)
  if (!match) return { rule: trimmed }
  const before = match[1].trim()
  let inside = match[2].trim()
  const punct = match[3] || ''
  // Only split when the parenthetical contains English example letters and enough rule text precedes it
  if (before.length < 10 || before.includes('(') || before.includes('\uFF08') || !/[A-Za-z]{2,}/.test(inside)) {
    return { rule: trimmed }
  }
  // Strip localized "e.g.:" prefixes inside parentheses since the UI renders its own e.g. badge
  inside = inside.replace(/^(?:e\.g\.|例|जस्तै|例如|예)\s*[:：\s]+/i, '').trim()
  const hasEndPunct = /[.?!\u3002\u0964]$/.test(before)
  const cleanBefore = hasEndPunct ? before : `${before}${punct || (/[A-Za-z]$/.test(before) ? '.' : '')}`
  return { rule: cleanBefore, example: inside }
}

export function inferRecapTone(
  chapter: GrammarChapter,
  index: number,
  segments: readonly AnnotationSegment[],
): SemanticTone {
  const pt = chapter.points[index]
  if (pt?.image?.tone) return pt.image.tone
  let aCount = 0
  let bCount = 0
  for (const s of segments) {
    if (s.kind === 'a') aCount += 1
    if (s.kind === 'b') bCount += 1
  }
  if (bCount > aCount) return 'b'
  if (aCount > 0) return 'a'
  return index % 2 === 1 ? 'b' : 'a'
}
