#!/usr/bin/env node
/**
 * Extracts canonical TTS and 5-language i18n manifests from all 175 Essential Grammar chapters.
 * Outputs to the scratch directory passed via --out-dir (default: ./scratch-grammar).
 */
import fs from 'node:fs'
import path from 'node:path'
import { GRAMMAR_SECTIONS, GRAMMAR_CHAPTERS } from '../src/web/grammar/curriculum.ts'

const outDirIdx = process.argv.indexOf('--out-dir')
const OUT_DIR =
  outDirIdx >= 0 && process.argv[outDirIdx + 1]
    ? path.resolve(process.argv[outDirIdx + 1])
    : path.resolve(import.meta.dirname, '../scratch-grammar')

fs.mkdirSync(OUT_DIR, { recursive: true })

const MALE_NAMES = /\b(?:I am|I'm|My name is|My name's|I'm called)\s+(?:Ken|Ren|Taro|Sam|Sora|Alex|Leo|Ben|Tom|Dan|Jack|Max|Nick|Paul|Mark|David|Mike|Chris|Ryan|Liam|Noah|Koji|Yuto|Haruto|Daiki|Riku)\b/i
const FEMALE_NAMES = /\b(?:I am|I'm|My name is|My name's|I'm called)\s+(?:Yuki|Maya|Hana|Mina|Haruka|Aoi|Emma|Sara|Sarah|Anna|Lisa|Kate|Lucy|Amy|Nora|Clara|Mei|Saki|Yui|Emi|Rina|Mika)\b/i

function joinParts(parts) {
  return parts.map((p) => p.text).join('').replace(/\s+/g, ' ').trim()
}

/**
 * Normalizes a visual grammar display sentence into natural verbatim speech text
 * plus an optional delivery style override for Gemini 3.8 Flash TTS.
 * Returns null for purely schematic formula lines that should not be spoken.
 */
function prepareForTts(raw) {
  let text = raw.replace(/\s+/g, ' ').trim()
  if (!text) return null

  // Purely schematic formula lines (e.g. "Cause = PAST (had eaten) -> Result = NOW ...")
  if (/^Cause\s*=/i.test(text) || /=.*->.*=/.test(text)) {
    return null
  }

  let styleHint = null

  // Intonation editorial cues in Ch. 104: "(voice up: ...)" / "(voice down: ...)"
  if (/\(voice up:/i.test(text)) {
    styleHint = 'rising'
    text = text.replace(/\s*\(voice up:[^)]*\)/gi, '').trim()
  } else if (/\(voice down:/i.test(text)) {
    styleHint = 'falling'
    text = text.replace(/\s*\(voice down:[^)]*\)/gi, '').trim()
  }

  // Time glosses like "It's eight oh-five (8:05)." -> "It's eight oh-five."
  text = text.replace(/\s*\(\d{1,2}:\d{2}\)/g, '')

  // Date/year pronunciation glosses: "January 1 (January first)" -> "January first"
  text = text.replace(/\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}\s*\(([^)]+)\)/g, '$1')
  text = text.replace(/\b(?:19|20)\d{2}\s*\(([^)]+)\)/g, '$1')

  // Mixed conditional time tags: "(past)", "(now)", "(always)"
  text = text.replace(/\s*\((?:past|now|always)\)/gi, '')

  // Arrow transformations:
  // Ch. 028 "Hike -> go hiking; cycle -> go cycling." -> "Hike, go hiking. <short pause> Cycle, go cycling."
  if (text.includes('->')) {
    if (text.includes(';')) {
      text = text
        .split(/\s*;\s*/)
        .map((chunk) => {
          const clean = chunk.replace(/\s*->\s*/g, ', ').replace(/[.\s]+$/, '')
          return clean.charAt(0).toUpperCase() + clean.slice(1) + '.'
        })
        .join(' <short pause> ')
    } else {
      // Reported speech: '"I feel dizzy." -> Mina said she felt dizzy.'
      const [lhs, rhs] = text.split(/\s*->\s*/)
      const cleanLhs = lhs.replace(/^"+|"+$/g, '').trim()
      const cleanRhs = rhs.replace(/^"+|"+$/g, '').trim()
      text = `${cleanLhs} <short pause> ${cleanRhs}`
    }
  }

  // Slash pairs:
  // Full sentence pairs: "Yes, it is. / No, it isn't." or "May I ...? / Can I ...?"
  if (text.includes(' / ')) {
    const slashParts = text.split(/\s*\/\s*/)
    if (slashParts.length === 2 && /[.!?]$/.test(slashParts[0])) {
      text = `${slashParts[0]} <short pause> ${slashParts[1]}`
    } else if (slashParts.length === 2) {
      // Inline word/phrase variant like "Ken continued to study / studying on the Shinkansen to Osaka."
      // or "Sam is really tired / really exhausted after the night shift."
      // Expand to two clean sentences or "X, or Y"
      const m1 = text.match(/^(.*?)\b(to [a-z]+)\s*\/\s*([a-z]+ing)\b(.*)$/i)
      const m2 = text.match(/^(.*?)\b(really [a-z]+)\s*\/\s*(really [a-z]+)\b(.*)$/i)
      if (m1) {
        text = `${m1[1]}${m1[2]}${m1[4]} <short pause> ${m1[1]}${m1[3]}${m1[4]}`
      } else if (m2) {
        text = `${m2[1]}${m2[2]}${m2[4]} <short pause> ${m2[1]}${m2[3]}${m2[4]}`
      } else {
        text = text.replace(/\s*\/\s*/g, ', or ')
      }
    }
  }

  // Spelled-out names like "S-A-T-O", "H-A-N-A", "K-Y-O-T-O", "M-I-N-A" -> "S, A, T, O" so TTS spells each letter
  text = text.replace(/\b([A-Z](?:-[A-Z]){2,})\b/g, (_, seq) => seq.split('-').join(', '))

  // Clean double spaces or stray quotes
  text = text.replace(/\s+([.,!?;:])/g, '$1').replace(/\s+/g, ' ').trim()

  return { text, styleHint }
}

function pickSingleVoice(text, chNum, ptNum, idx) {
  if (MALE_NAMES.test(text)) return (chNum + idx) % 2 === 0 ? 'US-M' : 'US-M2'
  if (FEMALE_NAMES.test(text)) return (chNum + idx) % 2 === 0 ? 'US-F' : 'US-F2'
  const pool = ['US-F', 'US-M', 'US-F2', 'US-M2']
  return pool[(chNum * 3 + ptNum + idx) % pool.length]
}

function pickDialogueVoices(lines, chNum, ptNum) {
  const aText = lines.filter((l) => l.speaker === 'A').map((l) => l.display).join(' ')
  const bText = lines.filter((l) => l.speaker === 'B').map((l) => l.display).join(' ')

  let aIsMale = false
  if (MALE_NAMES.test(aText) || FEMALE_NAMES.test(bText)) aIsMale = true
  else if (FEMALE_NAMES.test(aText) || MALE_NAMES.test(bText)) aIsMale = false
  else aIsMale = (chNum + ptNum) % 2 === 1

  const femaleVoice = (chNum + ptNum) % 2 === 0 ? 'US-F' : 'US-F2'
  const maleVoice = (chNum + ptNum) % 2 === 0 ? 'US-M' : 'US-M2'
  return aIsMale ? { A: maleVoice, B: femaleVoice } : { A: femaleVoice, B: maleVoice }
}

const ttsChapters = []
const i18nChapters = []
let totalUnits = 0
let skippedFormulas = 0

for (let secId = 1; secId <= 12; secId++) {
  const s = String(secId).padStart(2, '0')
  const { chapters } = await import(`../src/web/grammar/sections/section${s}.ts`)

  for (const ch of chapters) {
    const units = []

    const i18nPoints = []
    for (const pt of ch.points) {
      const heroTexts = []
      const heroArrows = []

      for (let hi = 0; hi < pt.heroes.length; hi++) {
        const display = joinParts(pt.heroes[hi].parts)
        heroTexts.push(display)

        const arrowsForHero = []
        for (let pi = 0; pi < pt.heroes[hi].parts.length; pi++) {
          const part = pt.heroes[hi].parts[pi]
          if (part.arrow) {
            arrowsForHero.push({
              partIndex: pi,
              token: part.text.trim(),
              arrow: part.arrow,
            })
          }
        }
        heroArrows.push(arrowsForHero)

        const prep = prepareForTts(display)
        if (prep) {
          units.push({
            id: `p${pt.number}-h${hi}`,
            kind: 'hero',
            voiceKey: pickSingleVoice(display, ch.number, pt.number, hi),
            text: prep.text,
            display,
            styleHint: prep.styleHint,
          })
          totalUnits++
        } else {
          skippedFormulas++
        }
      }

      const moreTexts = []
      for (let mi = 0; mi < (pt.moreExamples?.length ?? 0); mi++) {
        const display = joinParts(pt.moreExamples[mi].parts)
        moreTexts.push(display)
        const prep = prepareForTts(display)
        if (prep) {
          units.push({
            id: `p${pt.number}-m${mi}`,
            kind: 'more',
            voiceKey: pickSingleVoice(display, ch.number, pt.number, mi + 1),
            text: prep.text,
            display,
            styleHint: prep.styleHint,
          })
          totalUnits++
        } else {
          skippedFormulas++
        }
      }

      const dialogueDisplays = pt.dialogue.map((line) => ({
        speaker: line.speaker,
        display: joinParts(line.parts),
      }))
      const dVoices = pickDialogueVoices(dialogueDisplays, ch.number, pt.number)
      for (let di = 0; di < dialogueDisplays.length; di++) {
        const line = dialogueDisplays[di]
        const prep = prepareForTts(line.display)
        if (prep) {
          units.push({
            id: `p${pt.number}-d${di}`,
            kind: 'dialogue',
            dialogueGroup: `p${pt.number}-d`,
            speaker: line.speaker,
            turnIndex: di,
            isLastTurn: di === dialogueDisplays.length - 1,
            voiceKey: dVoices[line.speaker] ?? 'US-F',
            text: prep.text,
            display: line.display,
            styleHint: prep.styleHint,
          })
          totalUnits++
        }
      }

      i18nPoints.push({
        number: pt.number,
        title: pt.title,
        explain: pt.explain,
        heroTexts,
        heroArrows,
        buildCaption: pt.build?.caption ?? null,
        buildHeaders: pt.build ? pt.build.headers.map((h) => h.label) : [],
        memo: pt.memo?.text ?? null,
        moreTexts,
        dialogueLines: dialogueDisplays.map((d) => `${d.speaker}: ${d.display}`),
      })
    }

    ttsChapters.push({
      id: ch.id,
      number: ch.number,
      sectionId: ch.sectionId,
      title: ch.title,
      out: `audio/grammar/ch-${ch.id}.mp3`,
      units,
    })

    i18nChapters.push({
      id: ch.id,
      number: ch.number,
      sectionId: ch.sectionId,
      title: ch.title,
      subtitle: ch.subtitle,
      patternPreview: ch.patternPreview,
      colorKey: ch.colorKey,
      points: i18nPoints,
      recap: ch.recap,
      worksheetSections: ch.worksheetSections.map((ws) => ({
        pointNumber: ws.pointNumber,
        heading: ws.heading,
        instruction: ws.instruction,
      })),
      yourTurn: {
        cue: ch.yourTurn.cue,
        example: ch.yourTurn.example,
        placeholder: ch.yourTurn.placeholder,
        hint: ch.yourTurn.checkRule.hint,
        success: ch.yourTurn.checkRule.success ?? null,
      },
    })
  }
}

const ttsPath = path.join(OUT_DIR, 'grammar-tts-manifest.json')
const i18nPath = path.join(OUT_DIR, 'grammar-i18n-source.json')

fs.writeFileSync(
  ttsPath,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      chapterCount: ttsChapters.length,
      totalUnits,
      skippedFormulas,
      chapters: ttsChapters,
    },
    null,
    2,
  ) + '\n',
)

fs.writeFileSync(
  i18nPath,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      sections: GRAMMAR_SECTIONS.map((s) => ({
        id: s.id,
        slug: s.slug,
        title: s.title,
        subtitle: s.subtitle,
        rangeStart: s.rangeStart,
        rangeEnd: s.rangeEnd,
      })),
      chapterCount: i18nChapters.length,
      chapters: i18nChapters,
    },
    null,
    2,
  ) + '\n',
)

console.log(
  `[extract-grammar] OK: ${ttsChapters.length} chapters, ${totalUnits} TTS units (${skippedFormulas} visual formulas skipped)`,
)
console.log(`  TTS manifest:  ${ttsPath}`)
console.log(`  i18n source:   ${i18nPath}`)
