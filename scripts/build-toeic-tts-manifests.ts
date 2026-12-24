#!/usr/bin/env node
/**
 * Build Studio Gemini 3.8 TTS JSON manifests for Artico TOEIC L&R:
 *   - scripts/toeic-audio-diag30-38.json   (8 tracks)
 *   - scripts/toeic-audio-prac-p1-38.json  (34 new tracks; preserves 2 verified .mp3)
 *   - scripts/toeic-audio-prac-p2a-38.json (40 tracks: Practice Part 2 Sets 1-4)
 *   - scripts/toeic-audio-prac-p2b-38.json (40 tracks: Practice Part 2 Sets 5-8)
 *   - scripts/toeic-audio-prac-p3-38.json  (23 new tracks; preserves 1 verified .mp3)
 *   - scripts/toeic-audio-prac-p4-38.json  (24 tracks)
 *   - scripts/toeic-audio-mock01-38.json   (54 tracks)
 *   - scripts/toeic-audio-mock02-38.json   (54 tracks)
 *   - scripts/toeic-audio-mock03-38.json   (54 tracks)
 *   - scripts/toeic-audio-mock04-38.json   (54 tracks)
 *   - scripts/toeic-audio-mock05-38.json   (54 tracks)
 *
 * Usage:
 *   node scripts/build-toeic-tts-manifests.ts
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, resolve } from 'node:path'
import { FORM as DIAG } from '../src/web/toeic/banks/diagnostic30.ts'
import { MOCK_FORM_02_LISTENING } from '../src/web/toeic/banks/mockForm02Listening.ts'
import { MOCK_FORM_03_LISTENING } from '../src/web/toeic/banks/mockForm03Listening.ts'
import { MOCK_FORM_04_LISTENING } from '../src/web/toeic/banks/mockForm04Listening.ts'
import { MOCK_FORM_05_LISTENING } from '../src/web/toeic/banks/mockForm05Listening.ts'
import { MOCK01_LISTENING } from '../src/web/toeic/mocks/mockForm01Listening.ts'
import { PART1_PRACTICE_TASKS } from '../src/web/toeic/practice/part1.ts'
import { PART2_PRACTICE_TASKS } from '../src/web/toeic/practice/part2.ts'
import { PART3_PRACTICE_TASKS } from '../src/web/toeic/practice/part3.ts'
import { PART4_PRACTICE_TASKS } from '../src/web/toeic/practice/part4.ts'

type AccentCode = 'US' | 'UK' | 'CA' | 'AU'
type GenderCode = 'F' | 'M'

interface VoiceMeta {
  readonly id: string
  readonly accent: AccentCode
  readonly gender: GenderCode
}

interface VoiceCast {
  readonly voices: Record<string, VoiceMeta>
}

interface TimingEntry {
  readonly out: string
  readonly duration: number
  readonly timings?: readonly unknown[]
}

interface ManifestSegment {
  readonly voiceKey: string
  readonly text: string
  readonly speaker: string
  readonly accent?: AccentCode
  readonly pauseBefore?: number
  readonly pauseAfter: number
  readonly trackTiming: boolean
}

interface ManifestTrack {
  readonly id: string
  readonly out: string
  readonly kind: 'part1' | 'part2' | 'part3' | 'part4'
  readonly segments: readonly ManifestSegment[]
}

const ROOT = resolve(import.meta.dirname, '..')
const PUBLIC_DIR = resolve(ROOT, 'public')
const CAST = JSON.parse(readFileSync(resolve(ROOT, 'scripts/toeic-voice-cast.json'), 'utf8')) as VoiceCast
const EXISTING_TIMINGS = JSON.parse(
  readFileSync(resolve(ROOT, 'src/web/toeic/audioTimings.generated.json'), 'utf8'),
) as Record<string, TimingEntry>

const SPEAKER_VOICE_KEYS = Object.keys(CAST.voices).filter((k) => k !== 'NARRATOR')

const FEMALE_NAME_RE = /\b(woman|female|brenda|camille|chloe|claire|clara|diane|elena|farida|fiona|freya|gemma|hannah|ingrid|julie|keiko|kendra|kylie|leah|maren|maya|mei|naomi|nora|paige|priya|rachel|sienna|simone|sofia|sonia|sophia|tara|tessa|wendy|andrea|amber)\b/i
const MALE_NAME_RE = /\b(man|male|alistair|arthur|ben|callum|carlos|cedric|daniel|david|derek|ethan|gavin|gordon|hassan|julian|kenji|liam|lucas|marcus|martin|owen|peter|samir|sanjay|trevor|victor|warren)\b/i

function stemId(audioSrc: string): string {
  return basename(audioSrc, '.mp3')
}

function normAccent(a: unknown): AccentCode {
  const up = String(a || 'US').toUpperCase()
  if (up === 'UK' || up === 'CA' || up === 'AU') return up
  return 'US'
}

function cleanTtsText(raw: string): string {
  return String(raw || '')
    .replace(/\bQ&A\b/g, 'Q and A')
    .replace(/\s+/g, ' ')
    .trim()
}

function isAlreadyVerified(audioSrc: string, expectedTurnCount?: number): boolean {
  const norm = audioSrc.replace(/^\/+/, '')
  const id = stemId(norm)
  const onDisk = existsSync(resolve(PUBLIC_DIR, norm))
  const rec = EXISTING_TIMINGS[id]
  if (!onDisk || !rec || rec.out !== norm) return false
  if (typeof expectedTurnCount === 'number') {
    return Array.isArray(rec.timings) && rec.timings.length === expectedTurnCount
  }
  return true
}

class VoiceAllocator {
  private readonly usage = new Map<string, number>()
  private neutralCursor = 0

  constructor() {
    for (const k of SPEAKER_VOICE_KEYS) this.usage.set(k, 0)
  }

  record(voiceKey: string): void {
    if (voiceKey === 'NARRATOR') return
    this.usage.set(voiceKey, (this.usage.get(voiceKey) || 0) + 1)
  }

  inferGender(speakerLabel: string): GenderCode {
    if (FEMALE_NAME_RE.test(speakerLabel)) return 'F'
    if (MALE_NAME_RE.test(speakerLabel)) return 'M'
    const g: GenderCode = this.neutralCursor % 2 === 0 ? 'F' : 'M'
    this.neutralCursor += 1
    return g
  }

  pick(accent: AccentCode, gender?: GenderCode, exclude: ReadonlySet<string> = new Set()): string {
    const candidates = SPEAKER_VOICE_KEYS.filter((k) => {
      const m = CAST.voices[k]
      if (!m || m.accent !== accent) return false
      if (gender && m.gender !== gender) return false
      return !exclude.has(k)
    })
    const pool = candidates.length > 0
      ? candidates
      : SPEAKER_VOICE_KEYS.filter((k) => CAST.voices[k]?.accent === accent && !exclude.has(k))
    const finalPool = pool.length > 0 ? pool : SPEAKER_VOICE_KEYS.filter((k) => !exclude.has(k))
    finalPool.sort((a, b) => (this.usage.get(a) || 0) - (this.usage.get(b) || 0))
    const chosen = finalPool[0] || `${accent}-F`
    this.record(chosen)
    return chosen
  }

  stats(): Record<string, number> {
    const out: Record<string, number> = {}
    for (const k of SPEAKER_VOICE_KEYS) out[k] = this.usage.get(k) || 0
    return out
  }
}

function buildPart1Track(
  item: any,
  alloc: VoiceAllocator,
  finalPause: number,
): ManifestTrack {
  const out = String(item.audioSrc).replace(/^\/+/, '')
  const accent = normAccent(item.accents?.[0])
  let voiceKey = item.voiceKey && CAST.voices[item.voiceKey] ? String(item.voiceKey) : ''
  if (voiceKey) alloc.record(voiceKey)
  else voiceKey = alloc.pick(accent)

  const segments: ManifestSegment[] = [
    {
      voiceKey: 'NARRATOR',
      text: `Number ${item.number}.`,
      speaker: 'Narrator',
      pauseAfter: 0.55,
      trackTiming: false,
    },
    ...(item.options || []).map((opt: any, idx: number, arr: readonly any[]) => ({
      voiceKey,
      text: `${opt.key}. ${cleanTtsText(opt.text)}`,
      speaker: String(opt.key),
      accent,
      pauseAfter: idx === arr.length - 1 ? finalPause : 0.85,
      trackTiming: true,
    })),
  ]

  return {
    id: stemId(out),
    out,
    kind: 'part1',
    segments,
  }
}

function buildPart2Track(
  item: any,
  alloc: VoiceAllocator,
  finalPause: number,
): ManifestTrack {
  const out = String(item.audioSrc).replace(/^\/+/, '')
  const promptAccent = normAccent(item.promptAccent || item.accents?.[0])
  const replyAccent = normAccent(item.accents?.[1] || item.accents?.[0])

  let promptVK = item.promptVoiceKey && CAST.voices[item.promptVoiceKey] ? String(item.promptVoiceKey) : ''
  if (promptVK) alloc.record(promptVK)
  else promptVK = alloc.pick(promptAccent)

  const promptGender = CAST.voices[promptVK]?.gender || 'F'
  const targetReplyGender: GenderCode = promptGender === 'F' ? 'M' : 'F'

  let replyVK = item.replyVoiceKey && CAST.voices[item.replyVoiceKey] ? String(item.replyVoiceKey) : ''
  if (replyVK && replyVK !== promptVK) {
    alloc.record(replyVK)
  } else {
    replyVK = alloc.pick(replyAccent, targetReplyGender, new Set([promptVK]))
  }

  const segments: ManifestSegment[] = [
    {
      voiceKey: 'NARRATOR',
      text: `Number ${item.number}.`,
      speaker: 'Narrator',
      pauseAfter: 0.5,
      trackTiming: false,
    },
    {
      voiceKey: promptVK,
      text: cleanTtsText(item.promptText),
      speaker: 'Prompt',
      accent: CAST.voices[promptVK]?.accent || promptAccent,
      pauseAfter: 0.9,
      trackTiming: true,
    },
    ...(item.options || []).map((opt: any, idx: number, arr: readonly any[]) => ({
      voiceKey: replyVK,
      text: `${opt.key}. ${cleanTtsText(opt.text)}`,
      speaker: String(opt.key),
      accent: CAST.voices[replyVK]?.accent || replyAccent,
      pauseAfter: idx === arr.length - 1 ? finalPause : 0.75,
      trackTiming: true,
    })),
  ]

  return {
    id: stemId(out),
    out,
    kind: 'part2',
    segments,
  }
}

function defaultLeadIn(group: any, part: 3 | 4): string {
  if (group.leadIn) return cleanTtsText(group.leadIn)
  const r0 = group.range?.[0] ?? group.questions?.[0]?.number ?? 1
  const r1 = group.range?.[1] ?? group.questions?.[group.questions.length - 1]?.number ?? r0 + 2
  if (part === 3) {
    const suffix = group.threeSpeakers ? ' with three speakers' : ''
    const gfx = group.graphic ? ' and graphic' : ''
    return `Questions ${r0} through ${r1} refer to the following conversation${suffix}${gfx}.`
  }
  const gfx = group.graphic ? ' and graphic' : ''
  return `Questions ${r0} through ${r1} refer to the following talk${gfx}.`
}

function buildPart34Track(
  group: any,
  part: 3 | 4,
  alloc: VoiceAllocator,
  opts: {
    readonly includeSpokenQuestions: boolean
    readonly spokenQuestionPause: number
    readonly finalTrackPause: number
  },
): ManifestTrack {
  const out = String(group.audioSrc).replace(/^\/+/, '')
  const speakerVoiceMap = new Map<string, string>()
  const usedInGroup = new Set<string>()

  // Pre-seed any explicit turn voiceKeys so distinct speakers stay consistent
  for (const turn of group.turns || []) {
    if (turn.voiceKey && CAST.voices[turn.voiceKey] && !speakerVoiceMap.has(turn.speaker)) {
      speakerVoiceMap.set(turn.speaker, turn.voiceKey)
      usedInGroup.add(turn.voiceKey)
    }
  }

  const segments: ManifestSegment[] = [
    {
      voiceKey: 'NARRATOR',
      text: defaultLeadIn(group, part),
      speaker: 'Narrator',
      pauseAfter: 0.65,
      trackTiming: false,
    },
  ]

  const turns = group.turns || []
  for (let i = 0; i < turns.length; i += 1) {
    const turn = turns[i]
    const spk = String(turn.speaker || (part === 4 ? 'Speaker' : `Speaker ${i + 1}`))
    const accent = normAccent(turn.accent || group.accents?.[0])

    let voiceKey = turn.voiceKey && CAST.voices[turn.voiceKey] ? String(turn.voiceKey) : speakerVoiceMap.get(spk)
    if (voiceKey) {
      alloc.record(voiceKey)
    } else {
      const gender = alloc.inferGender(spk)
      voiceKey = alloc.pick(accent, gender, usedInGroup)
      speakerVoiceMap.set(spk, voiceKey)
      usedInGroup.add(voiceKey)
    }

    const isLastTurn = i === turns.length - 1
    segments.push({
      voiceKey,
      text: cleanTtsText(turn.text),
      speaker: spk,
      accent: CAST.voices[voiceKey]?.accent || accent,
      pauseAfter: isLastTurn
        ? (opts.includeSpokenQuestions ? 0.5 : opts.finalTrackPause)
        : 0.28,
      trackTiming: true,
    })
  }

  if (opts.includeSpokenQuestions) {
    const qs = group.questions || []
    for (let qi = 0; qi < qs.length; qi += 1) {
      const q = qs[qi]
      segments.push({
        voiceKey: 'NARRATOR',
        text: `Number ${q.number}. ${cleanTtsText(q.prompt)}`,
        speaker: 'Narrator',
        pauseBefore: qi === 0 ? 0.8 : 0.0,
        pauseAfter: opts.spokenQuestionPause,
        trackTiming: false,
      })
    }
  }

  return {
    id: stemId(out),
    out,
    kind: part === 3 ? 'part3' : 'part4',
    segments,
  }
}

function writeManifest(filename: string, tracks: readonly ManifestTrack[]): void {
  const outPath = resolve(ROOT, 'scripts', filename)
  writeFileSync(outPath, JSON.stringify({ tracks }, null, 2) + '\n', 'utf8')
  console.log(`Wrote ${filename}: ${tracks.length} tracks`)
}

function main(): void {
  const alloc = new VoiceAllocator()

  // 1. Diagnostic 30 (8 tracks)
  const diagTracks: ManifestTrack[] = [
    ...DIAG.listening.part1.map((it) => buildPart1Track(it, alloc, 0.4)),
    ...DIAG.listening.part2.map((it) => buildPart2Track(it, alloc, 0.4)),
    ...DIAG.listening.part3.map((g) =>
      buildPart34Track(g, 3, alloc, { includeSpokenQuestions: true, spokenQuestionPause: 2.0, finalTrackPause: 0.4 }),
    ),
    ...DIAG.listening.part4.map((g) =>
      buildPart34Track(g, 4, alloc, { includeSpokenQuestions: true, spokenQuestionPause: 2.0, finalTrackPause: 0.4 }),
    ),
  ]
  writeManifest('toeic-audio-diag30-38.json', diagTracks)

  // 2. Practice Part 1 (34 new tracks; skip already-verified prac-p1-ladder & prac-p1-barista)
  const pracP1Tracks: ManifestTrack[] = []
  let skippedP1 = 0
  for (const task of PART1_PRACTICE_TASKS) {
    for (const it of task.items || []) {
      const src = String(it.audioSrc || '').replace(/^\/+/, '')
      if ((src.endsWith('prac-p1-ladder.mp3') || src.endsWith('prac-p1-barista.mp3')) && isAlreadyVerified(src, 4)) {
        skippedP1 += 1
        continue
      }
      pracP1Tracks.push(buildPart1Track(it, alloc, 0.35))
    }
  }
  console.log(`Practice Part 1 preserved verified tracks: ${skippedP1}`)
  writeManifest('toeic-audio-prac-p1-38.json', pracP1Tracks)

  // 3 & 4. Practice Part 2 (Sets 1-4 = 40 tracks, Sets 5-8 = 40 tracks)
  const p2Sets1to4 = PART2_PRACTICE_TASKS.slice(0, 4).flatMap((t) =>
    (t.items || []).map((it) => buildPart2Track(it, alloc, 0.35)),
  )
  const p2Sets5to8 = PART2_PRACTICE_TASKS.slice(4, 8).flatMap((t) =>
    (t.items || []).map((it) => buildPart2Track(it, alloc, 0.35)),
  )
  writeManifest('toeic-audio-prac-p2a-38.json', p2Sets1to4)
  writeManifest('toeic-audio-prac-p2b-38.json', p2Sets5to8)

  // 5. Practice Part 3 (23 new tracks; skip already-verified prac-p3-repair)
  const pracP3Tracks: ManifestTrack[] = []
  let skippedP3 = 0
  for (const task of PART3_PRACTICE_TASKS) {
    for (const g of task.groups || []) {
      const src = String(g.audioSrc || '').replace(/^\/+/, '')
      if (src.endsWith('prac-p3-repair.mp3') && isAlreadyVerified(src, g.turns?.length)) {
        skippedP3 += 1
        continue
      }
      pracP3Tracks.push(
        buildPart34Track(g, 3, alloc, { includeSpokenQuestions: false, spokenQuestionPause: 0, finalTrackPause: 0.35 }),
      )
    }
  }
  console.log(`Practice Part 3 preserved verified tracks: ${skippedP3}`)
  writeManifest('toeic-audio-prac-p3-38.json', pracP3Tracks)

  // 6. Practice Part 4 (24 tracks)
  const pracP4Tracks = PART4_PRACTICE_TASKS.flatMap((task) =>
    (task.groups || []).map((g) =>
      buildPart34Track(g, 4, alloc, { includeSpokenQuestions: false, spokenQuestionPause: 0, finalTrackPause: 0.35 }),
    ),
  )
  writeManifest('toeic-audio-prac-p4-38.json', pracP4Tracks)

  // 7-11. Mock Forms 01-05 (54 tracks each, calibrated for 40-50 min total Listening)
  const mockConfigs = [
    { file: 'toeic-audio-mock01-38.json', bank: MOCK01_LISTENING, p1p2Final: 4.0, spokenPause: 5.0 },
    { file: 'toeic-audio-mock02-38.json', bank: MOCK_FORM_02_LISTENING, p1p2Final: 4.0, spokenPause: 4.2 },
    { file: 'toeic-audio-mock03-38.json', bank: MOCK_FORM_03_LISTENING, p1p2Final: 4.5, spokenPause: 6.8 },
    { file: 'toeic-audio-mock04-38.json', bank: MOCK_FORM_04_LISTENING, p1p2Final: 4.5, spokenPause: 5.8 },
    { file: 'toeic-audio-mock05-38.json', bank: MOCK_FORM_05_LISTENING, p1p2Final: 4.5, spokenPause: 5.8 },
  ] as const

  for (const cfg of mockConfigs) {
    const tracks: ManifestTrack[] = [
      ...cfg.bank.part1.map((it) => buildPart1Track(it, alloc, cfg.p1p2Final)),
      ...cfg.bank.part2.map((it) => buildPart2Track(it, alloc, cfg.p1p2Final)),
      ...cfg.bank.part3.map((g) =>
        buildPart34Track(g, 3, alloc, {
          includeSpokenQuestions: true,
          spokenQuestionPause: cfg.spokenPause,
          finalTrackPause: 0.5,
        }),
      ),
      ...cfg.bank.part4.map((g) =>
        buildPart34Track(g, 4, alloc, {
          includeSpokenQuestions: true,
          spokenQuestionPause: cfg.spokenPause,
          finalTrackPause: 0.5,
        }),
      ),
    ]
    writeManifest(cfg.file, tracks)
  }

  console.log('\nVoice-cast usage across all 16 speaker voices:')
  const stats = alloc.stats()
  for (const [k, v] of Object.entries(stats)) {
    console.log(`  ${k.padEnd(7)} : ${v}`)
  }
}

main()
