import React, { useEffect, useMemo, useState } from 'react'
import type { MethodStep } from './types'

type VisualKind =
  | 'form-scan'
  | 'pivot-trap'
  | 'sound-pair'
  | 'unit-check'
  | 'compass-map'
  | 'consensus'
  | 'signpost'
  | 'reading-locate'
  | 'negation-flip'
  | 'heading-gist'
  | 'clock-plan'
  | 'prompt-slice'
  | 'report-blocks'
  | 'peel-chain'
  | 'register-dial'
  | 'speak-pick'
  | 'ppf-notepad'
  | 'speak-story'
  | 'speak-direct'
  | 'speak-extend'
  | 'speak-stop'
  | 'ppf-timeline'
  | 'society-zoom'
  | 'speak-nuance'

function detectVisual(skill: string | undefined, step: MethodStep, idx: number): VisualKind {
  const hay = `${step.title} ${step.detail}`.toLowerCase()

  // 1. Speaking-only visuals (strictly scoped so Reading/Writing never leak)
  if (skill === 'speaking') {
    if (hay.includes('first genuine') || hay.includes('memory or choice') || hay.includes('first 5 sec')) {
      return 'speak-pick'
    }
    if (hay.includes('trigger words') || hay.includes('notepad') || hay.includes('next 55 sec')) {
      return 'ppf-notepad'
    }
    if (hay.includes('clear story') || hay.includes('ticking bullets') || hay.includes('2 min talk')) {
      return 'speak-story'
    }
    if (hay.includes('stop') || hay.includes('hand the floor') || hay.includes('rounding-off') || hay.includes('at 2:00')) {
      return 'speak-stop'
    }
    if (hay.includes('qualification') || hay.includes('caveat') || hay.includes('nuance')) {
      return 'speak-nuance'
    }
    if (hay.includes('societal') || hay.includes('wider society') || hay.includes('zoom out')) {
      return 'society-zoom'
    }
    if (hay.includes('contrast') || hay.includes('past') || hay.includes('present') || hay.includes('future')) {
      return 'ppf-timeline'
    }
    if (hay.includes('extend') || hay.includes('reason') || hay.includes('routine') || hay.includes('concrete example')) {
      return 'speak-extend'
    }
    if (hay.includes('exact question') || hay.includes('direct') || hay.includes('sentence one') || hay.includes('mechanism')) {
      return 'speak-direct'
    }
    const speakingCycle: VisualKind[] = ['speak-direct', 'speak-extend', 'ppf-timeline', 'speak-stop']
    return speakingCycle[idx % speakingCycle.length]
  }

  // 2. Listening-only visuals
  if (skill === 'listening') {
    if (hay.includes('compass') || hay.includes('map') || hay.includes('trace the speaker')) {
      return 'compass-map'
    }
    if (hay.includes('predict') || hay.includes('field type') || hay.includes('pre-read') || hay.includes('scan the form')) {
      return 'form-scan'
    }
    if (hay.includes('wait out') || hay.includes('first date') || hay.includes('distractor') || hay.includes('self-correction') || hay.includes('filter')) {
      return 'pivot-trap'
    }
    if (hay.includes('unit') || hay.includes('spelling') || hay.includes('plural') || hay.includes('proofread') || hay.includes('word limit')) {
      return 'unit-check'
    }
    if (hay.includes('sound-alike') || hay.includes('teen/ty') || hay.includes('pronunciation') || hay.includes('double letter')) {
      return 'sound-pair'
    }
    if (hay.includes('veto') || hay.includes('agree') || hay.includes('consensus') || hay.includes('roles') || hay.includes('speaker')) {
      return 'consensus'
    }
    if (hay.includes('signpost') || hay.includes('lecture') || hay.includes('continuous') || hay.includes('lead-in')) {
      return 'signpost'
    }
    const listenCycle: VisualKind[] = ['form-scan', 'pivot-trap', 'sound-pair', 'unit-check']
    return listenCycle[idx % listenCycle.length]
  }

  // 3. Reading-only visuals
  if (skill === 'reading' || skill === 'reading-gt') {
    if (hay.includes('negation') || hay.includes('false') || hay.includes('not given') || hay.includes('writer') || hay.includes('attitude')) {
      return 'negation-flip'
    }
    if (hay.includes('heading') || hay.includes('gist') || hay.includes('paragraph') || hay.includes('subheading')) {
      return 'heading-gist'
    }
    if (hay.includes('unit') || hay.includes('spelling') || hay.includes('plural') || hay.includes('word limit') || hay.includes('audit')) {
      return 'unit-check'
    }
    if (hay.includes('minute') || hay.includes('hard stop')) {
      return 'clock-plan'
    }
    if (hay.includes('question') || hay.includes('locate') || hay.includes('anchor') || hay.includes('scan') || hay.includes('clause')) {
      return 'reading-locate'
    }
    const readCycle: VisualKind[] = ['reading-locate', 'negation-flip', 'heading-gist', 'unit-check']
    return readCycle[idx % readCycle.length]
  }

  // 4. Writing-only visuals
  if (skill === 'writing-ac' || skill === 'writing-gt') {
    if (hay.includes('register') || hay.includes('salutation') || hay.includes('formal') || hay.includes('letter') || hay.includes('greeting')) {
      return 'register-dial'
    }
    if (hay.includes('overview') || hay.includes('group') || hay.includes('visual') || hay.includes('chart') || hay.includes('comparison')) {
      return 'report-blocks'
    }
    if (hay.includes('analyze') || hay.includes('analyse') || hay.includes('micro-topic') || hay.includes('dissect') || hay.includes('decode')) {
      return 'prompt-slice'
    }
    if (hay.includes('peel') || hay.includes('body') || hay.includes('claim') || hay.includes('example') || hay.includes('paragraph')) {
      return 'peel-chain'
    }
    if (hay.includes('proofread') || hay.includes('check') || hay.includes('spelling') || hay.includes('edit') || hay.includes('audit')) {
      return 'unit-check'
    }
    if (hay.includes('plan') || hay.includes('outline') || hay.includes('minute') || hay.includes('introduction')) {
      return 'clock-plan'
    }
    const writeCycle: VisualKind[] = ['prompt-slice', 'clock-plan', 'peel-chain', 'unit-check']
    return writeCycle[idx % writeCycle.length]
  }

  const fallback: VisualKind[] = ['reading-locate', 'pivot-trap', 'peel-chain', 'unit-check']
  return fallback[idx % fallback.length]
}

const SKILL_POOL: Record<string, VisualKind[]> = {
  speaking: ['speak-pick', 'ppf-notepad', 'speak-story', 'speak-stop', 'speak-direct', 'speak-extend', 'ppf-timeline', 'society-zoom', 'speak-nuance'],
  listening: ['form-scan', 'pivot-trap', 'sound-pair', 'unit-check', 'compass-map', 'consensus', 'signpost'],
  reading: ['reading-locate', 'negation-flip', 'heading-gist', 'unit-check', 'clock-plan'],
  'reading-gt': ['reading-locate', 'negation-flip', 'heading-gist', 'unit-check', 'clock-plan'],
  'writing-ac': ['prompt-slice', 'report-blocks', 'peel-chain', 'unit-check', 'clock-plan'],
  'writing-gt': ['register-dial', 'prompt-slice', 'peel-chain', 'unit-check', 'clock-plan'],
}

function resolveDeckVisuals(skill: string | undefined, steps: MethodStep[]): VisualKind[] {
  const used = new Set<VisualKind>()
  const pool = (skill && SKILL_POOL[skill]) || ['reading-locate', 'pivot-trap', 'peel-chain', 'unit-check']
  return steps.map((step, idx) => {
    let kind = detectVisual(skill, step, idx)
    if (used.has(kind)) {
      const alt = pool.find((k) => !used.has(k))
      if (alt) kind = alt
    }
    used.add(kind)
    return kind
  })
}

function SlideGraphicSvg({ kind }: { kind: VisualKind }) {
  switch (kind) {
    case 'speak-pick':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="24" y="20" width="212" height="30" rx="9" className="vis-sheet-dim" />
          <circle cx="42" cy="35" r="5" className="vis-muted" />
          <rect x="56" y="32" width="112" height="6" rx="3" className="vis-muted" />
          <text x="218" y="39" textAnchor="end" className="vis-txt-soft">too slow</text>

          <rect x="18" y="61" width="224" height="38" rx="11" className="vis-good-box vis-pulse" />
          <circle cx="38" cy="80" r="8" className="vis-good-solid" />
          <path d="M34.5 80 L37 82.6 L42 77.4" className="vis-check-stroke" />
          <text x="56" y="84" className="vis-txt-good-lg">First genuine memory</text>
          <rect x="194" y="70" width="36" height="20" rx="6" className="vis-sheet" />
          <text x="212" y="83" textAnchor="middle" className="vis-txt-main">5 sec</text>

          <rect x="24" y="110" width="212" height="28" rx="9" className="vis-sheet-dim" />
          <circle cx="42" cy="124" r="5" className="vis-muted" />
          <rect x="56" y="121" width="90" height="6" rx="3" className="vis-muted" />
          <text x="218" y="128" textAnchor="end" className="vis-txt-soft">invented</text>
        </svg>
      )
    case 'ppf-notepad':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="16" y="16" width="228" height="124" rx="12" className="vis-sheet" />
          <line x1="92" y1="26" x2="92" y2="130" className="vis-divider" />
          <line x1="168" y1="26" x2="168" y2="130" className="vis-divider" />

          <text x="54" y="38" textAnchor="middle" className="vis-txt-cap">PAST</text>
          <rect x="28" y="50" width="48" height="8" rx="4" className="vis-ink-soft" />
          <rect x="28" y="66" width="54" height="8" rx="4" className="vis-muted" />
          <rect x="28" y="82" width="40" height="8" rx="4" className="vis-muted" />
          <rect x="28" y="98" width="46" height="8" rx="4" className="vis-muted" />

          <text x="130" y="38" textAnchor="middle" className="vis-txt-good">PRESENT</text>
          <rect x="103" y="50" width="54" height="8" rx="4" className="vis-good-box vis-pulse" />
          <rect x="103" y="66" width="46" height="8" rx="4" className="vis-good-soft" />
          <rect x="103" y="82" width="52" height="8" rx="4" className="vis-good-soft" />
          <rect x="103" y="98" width="38" height="8" rx="4" className="vis-good-soft" />

          <text x="206" y="38" textAnchor="middle" className="vis-txt-cap">FUTURE</text>
          <rect x="180" y="50" width="50" height="8" rx="4" className="vis-ink-soft" />
          <rect x="180" y="66" width="42" height="8" rx="4" className="vis-muted" />
          <rect x="180" y="82" width="52" height="8" rx="4" className="vis-muted" />

          <text x="130" y="126" textAnchor="middle" className="vis-txt-soft">12 to 15 trigger words</text>
        </svg>
      )
    case 'speak-story':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <path d="M26 112 C72 112, 86 44, 134 44 C180 44, 194 94, 234 78" className="vis-arc-line" />
          <circle cx="38" cy="110" r="6" className="vis-ink-solid" />
          <circle cx="134" cy="44" r="7.5" className="vis-good-solid vis-pulse" />
          <circle cx="226" cy="80" r="6" className="vis-ink-solid" />

          <rect x="18" y="122" width="58" height="22" rx="7" className="vis-sheet" />
          <text x="47" y="136" textAnchor="middle" className="vis-txt-main">Setup</text>

          <rect x="82" y="12" width="104" height="22" rx="7" className="vis-good-box" />
          <text x="134" y="26" textAnchor="middle" className="vis-txt-good">Concrete detail</text>

          <rect x="184" y="96" width="60" height="22" rx="7" className="vis-sheet" />
          <text x="214" y="110" textAnchor="middle" className="vis-txt-main">Impact</text>

          <text x="226" y="64" textAnchor="middle" className="vis-txt-soft">2:00</text>
        </svg>
      )
    case 'speak-stop':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <g className="vis-wave-group">
            <rect x="26" y="66" width="6" height="24" rx="3" className="vis-bar vis-bar-1" />
            <rect x="38" y="52" width="6" height="52" rx="3" className="vis-bar vis-bar-2" />
            <rect x="50" y="60" width="6" height="36" rx="3" className="vis-bar vis-bar-3" />
            <rect x="62" y="56" width="6" height="44" rx="3" className="vis-bar vis-bar-4" />
            <rect x="74" y="68" width="6" height="20" rx="3" className="vis-bar vis-bar-1" />
          </g>
          <line x1="92" y1="78" x2="146" y2="78" className="vis-track-line" />
          <rect x="152" y="54" width="88" height="48" rx="12" className="vis-good-box vis-pulse" />
          <circle cx="174" cy="78" r="10" className="vis-good-solid" />
          <path d="M169.5 78 L172.8 81.3 L179 75" className="vis-check-stroke" />
          <text x="211" y="75" textAnchor="middle" className="vis-txt-good">Done</text>
          <text x="211" y="89" textAnchor="middle" className="vis-txt-soft">clean close</text>
        </svg>
      )
    case 'speak-direct':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="20" y="54" width="76" height="48" rx="12" className="vis-sheet" />
          <text x="58" y="75" textAnchor="middle" className="vis-txt-cap">EXAMINER</text>
          <text x="58" y="90" textAnchor="middle" className="vis-txt-main">Question</text>

          <path d="M104 78 H134" className="vis-arrow-line" />
          <path d="M128 72 L136 78 L128 84" className="vis-arrow-head" />

          <rect x="142" y="50" width="98" height="56" rx="12" className="vis-good-box vis-pulse" />
          <text x="191" y="74" textAnchor="middle" className="vis-txt-good-lg">Sentence 1</text>
          <text x="191" y="92" textAnchor="middle" className="vis-txt-good">Direct answer</text>
        </svg>
      )
    case 'speak-extend':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="22" y="34" width="216" height="36" rx="10" className="vis-sheet" />
          <text x="40" y="56" className="vis-txt-main">1. Direct reply</text>
          <path d="M130 74 V86" className="vis-arrow-line" />
          <rect x="22" y="88" width="216" height="42" rx="11" className="vis-good-box vis-pulse" />
          <text x="40" y="108" className="vis-txt-good-lg">2. +1 concrete reason or routine</text>
          <text x="40" y="122" className="vis-txt-soft">why · when · everyday detail</text>
        </svg>
      )
    case 'ppf-timeline':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <line x1="34" y1="86" x2="226" y2="86" className="vis-track-line" />
          <circle cx="52" cy="86" r="7" className="vis-ink-solid" />
          <circle cx="130" cy="86" r="9" className="vis-good-solid vis-pulse" />
          <circle cx="208" cy="86" r="7" className="vis-ink-solid" />

          <rect x="24" y="42" width="56" height="24" rx="7" className="vis-sheet" />
          <text x="52" y="58" textAnchor="middle" className="vis-txt-main">Past</text>

          <rect x="96" y="38" width="68" height="28" rx="8" className="vis-good-box" />
          <text x="130" y="56" textAnchor="middle" className="vis-txt-good-lg">Present</text>

          <rect x="180" y="42" width="56" height="24" rx="7" className="vis-sheet" />
          <text x="208" y="58" textAnchor="middle" className="vis-txt-main">Future</text>

          <text x="130" y="118" textAnchor="middle" className="vis-txt-soft">Natural tense variety</text>
        </svg>
      )
    case 'society-zoom':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <circle cx="62" cy="78" r="24" className="vis-sheet" />
          <text x="62" y="82" textAnchor="middle" className="vis-txt-main">Me</text>
          <path d="M94 78 H122" className="vis-arrow-line" />
          <path d="M116 72 L124 78 L116 84" className="vis-arrow-head" />
          <circle cx="182" cy="78" r="46" className="vis-good-box vis-pulse" />
          <circle cx="182" cy="78" r="28" className="vis-sheet" />
          <text x="182" y="75" textAnchor="middle" className="vis-txt-good-lg">Wider</text>
          <text x="182" y="90" textAnchor="middle" className="vis-txt-good">society</text>
        </svg>
      )
    case 'speak-nuance':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="20" y="46" width="96" height="60" rx="12" className="vis-sheet" />
          <text x="68" y="72" textAnchor="middle" className="vis-txt-main">Main stance</text>
          <text x="68" y="88" textAnchor="middle" className="vis-txt-soft">clear claim</text>

          <path d="M122 76 H138" className="vis-arrow-line" />

          <rect x="144" y="46" width="96" height="60" rx="12" className="vis-good-box vis-pulse" />
          <text x="192" y="72" textAnchor="middle" className="vis-txt-good-lg">Caveat</text>
          <text x="192" y="88" textAnchor="middle" className="vis-txt-good">Band 8+ depth</text>
        </svg>
      )
    case 'form-scan':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="22" y="18" width="216" height="120" rx="12" className="vis-sheet" />
          <rect x="38" y="36" width="54" height="9" rx="4.5" className="vis-muted" />
          <rect x="104" y="34" width="84" height="13" rx="6" className="vis-ink-soft" />
          <rect x="38" y="64" width="44" height="9" rx="4.5" className="vis-muted" />
          <rect x="104" y="62" width="108" height="13" rx="6" className="vis-ink-soft" />
          <rect x="38" y="92" width="62" height="9" rx="4.5" className="vis-muted" />
          <rect x="104" y="90" width="76" height="13" rx="6" className="vis-good-box" />
          <text x="142" y="100" textAnchor="middle" className="vis-txt-good">£ fee / date</text>
          <line x1="30" y1="40" x2="230" y2="40" className="vis-scan-beam" />
        </svg>
      )
    case 'pivot-trap':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="18" y="50" width="86" height="54" rx="12" className="vis-trap-box" />
          <text x="61" y="74" textAnchor="middle" className="vis-txt-trap">12 Oct</text>
          <text x="61" y="90" textAnchor="middle" className="vis-txt-soft">first mention</text>
          <line x1="34" y1="70" x2="88" y2="70" className="vis-strike" />

          <path d="M112 77 H146" className="vis-arrow-line" />
          <path d="M140 71 L148 77 L140 83" className="vis-arrow-head" />

          <rect x="154" y="50" width="88" height="54" rx="12" className="vis-good-box vis-pulse" />
          <text x="198" y="75" textAnchor="middle" className="vis-txt-good-lg">19 Oct</text>
          <text x="198" y="91" textAnchor="middle" className="vis-txt-good">confirmed</text>
        </svg>
      )
    case 'sound-pair':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="18" y="52" width="74" height="50" rx="11" className="vis-sheet" />
          <text x="55" y="82" textAnchor="middle" className="vis-txt-main">14 / 40</text>
          <g className="vis-wave-group">
            <rect x="108" y="64" width="6" height="28" rx="3" className="vis-bar vis-bar-1" />
            <rect x="120" y="50" width="6" height="56" rx="3" className="vis-bar vis-bar-2" />
            <rect x="132" y="60" width="6" height="36" rx="3" className="vis-bar vis-bar-3" />
            <rect x="144" y="54" width="6" height="48" rx="3" className="vis-bar vis-bar-4" />
          </g>
          <rect x="166" y="52" width="76" height="50" rx="11" className="vis-good-box" />
          <text x="204" y="82" textAnchor="middle" className="vis-txt-good-lg">M vs N</text>
        </svg>
      )
    case 'unit-check':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="20" y="48" width="220" height="60" rx="14" className="vis-sheet" />
          <text x="52" y="84" textAnchor="middle" className="vis-txt-muted">£</text>
          <rect x="70" y="60" width="76" height="36" rx="9" className="vis-good-box" />
          <text x="108" y="83" textAnchor="middle" className="vis-txt-good-lg">28</text>
          <text x="164" y="83" className="vis-txt-soft">-s</text>
          <circle cx="210" cy="78" r="14" className="vis-good-solid vis-pulse" />
          <path d="M204 78 L208.2 82.2 L216.5 74" className="vis-check-stroke" />
        </svg>
      )
    case 'compass-map':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <circle cx="58" cy="78" r="30" className="vis-sheet" />
          <text x="58" y="60" textAnchor="middle" className="vis-txt-cap">N</text>
          <path d="M58 64 L64 84 L58 79 L52 84 Z" className="vis-ink-solid vis-needle" />
          <path d="M106 114 H166 V46 H224" className="vis-route-path" />
          <circle cx="106" cy="114" r="6" className="vis-muted-dot" />
          <circle cx="224" cy="46" r="8" className="vis-good-solid vis-pulse" />
          <text x="224" y="32" textAnchor="middle" className="vis-txt-good">Target</text>
        </svg>
      )
    case 'consensus':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="20" y="28" width="96" height="40" rx="10" className="vis-trap-box" />
          <text x="68" y="52" textAnchor="middle" className="vis-txt-trap">Idea A (veto)</text>
          <path d="M122 48 C138 48 134 104 148 104" className="vis-arrow-line" />
          <rect x="150" y="82" width="92" height="44" rx="10" className="vis-good-box vis-pulse" />
          <text x="196" y="108" textAnchor="middle" className="vis-txt-good-lg">Agreed B</text>
        </svg>
      )
    case 'signpost':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <line x1="28" y1="92" x2="232" y2="92" className="vis-track-line" />
          <circle cx="50" cy="92" r="7" className="vis-ink-solid" />
          <circle cx="130" cy="92" r="8" className="vis-ink-solid vis-pulse" />
          <circle cx="210" cy="92" r="8" className="vis-good-solid" />
          <rect x="22" y="50" width="56" height="24" rx="7" className="vis-sheet" />
          <text x="50" y="66" textAnchor="middle" className="vis-txt-main">First</text>
          <rect x="98" y="50" width="64" height="24" rx="7" className="vis-sheet" />
          <text x="130" y="66" textAnchor="middle" className="vis-txt-main">Next</text>
          <rect x="176" y="48" width="68" height="28" rx="8" className="vis-good-box" />
          <text x="210" y="66" textAnchor="middle" className="vis-txt-good">Finally</text>
        </svg>
      )
    case 'negation-flip':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="16" y="52" width="68" height="52" rx="11" className="vis-good-box" />
          <text x="50" y="82" textAnchor="middle" className="vis-txt-good-lg">TRUE</text>
          <rect x="96" y="52" width="68" height="52" rx="11" className="vis-trap-box vis-pulse" />
          <text x="130" y="82" textAnchor="middle" className="vis-txt-trap">FALSE</text>
          <rect x="176" y="52" width="68" height="52" rx="11" className="vis-sheet" />
          <text x="210" y="82" textAnchor="middle" className="vis-txt-main">NG</text>
        </svg>
      )
    case 'heading-gist':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="18" y="30" width="114" height="96" rx="11" className="vis-sheet" />
          <rect x="32" y="50" width="84" height="8" rx="4" className="vis-muted" />
          <rect x="32" y="68" width="76" height="8" rx="4" className="vis-muted" />
          <rect x="32" y="86" width="82" height="8" rx="4" className="vis-muted" />
          <rect x="32" y="104" width="54" height="8" rx="4" className="vis-muted" />
          <path d="M138 78 H160" className="vis-arrow-line" />
          <path d="M154 72 L162 78 L154 84" className="vis-arrow-head" />
          <rect x="168" y="52" width="74" height="52" rx="11" className="vis-good-box vis-pulse" />
          <text x="205" y="76" textAnchor="middle" className="vis-txt-good-lg">Gist</text>
          <text x="205" y="92" textAnchor="middle" className="vis-txt-good">4 words</text>
        </svg>
      )
    case 'reading-locate':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="20" y="22" width="220" height="112" rx="12" className="vis-sheet" />
          <rect x="36" y="42" width="176" height="8" rx="4" className="vis-muted" />
          <rect x="36" y="62" width="54" height="10" rx="5" className="vis-muted" />
          <rect x="96" y="59" width="88" height="16" rx="6" className="vis-good-box vis-pulse" />
          <text x="140" y="71" textAnchor="middle" className="vis-txt-good">exact proof</text>
          <rect x="36" y="86" width="154" height="8" rx="4" className="vis-muted" />
          <rect x="36" y="106" width="120" height="8" rx="4" className="vis-muted" />
        </svg>
      )
    case 'clock-plan':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="18" y="56" width="52" height="42" rx="10" className="vis-sheet" />
          <text x="44" y="81" textAnchor="middle" className="vis-txt-main">Plan</text>
          <rect x="76" y="52" width="118" height="50" rx="11" className="vis-good-box vis-pulse" />
          <text x="135" y="82" textAnchor="middle" className="vis-txt-good-lg">Write</text>
          <rect x="200" y="56" width="42" height="42" rx="10" className="vis-sheet" />
          <text x="221" y="81" textAnchor="middle" className="vis-txt-main">Fix</text>
        </svg>
      )
    case 'prompt-slice':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="16" y="52" width="68" height="52" rx="11" className="vis-sheet" />
          <text x="50" y="82" textAnchor="middle" className="vis-txt-main">Topic</text>
          <rect x="94" y="48" width="76" height="60" rx="12" className="vis-good-box vis-pulse" />
          <text x="132" y="82" textAnchor="middle" className="vis-txt-good-lg">Focus</text>
          <rect x="180" y="52" width="64" height="52" rx="11" className="vis-trap-box" />
          <text x="212" y="82" textAnchor="middle" className="vis-txt-trap">Task</text>
        </svg>
      )
    case 'report-blocks':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="16" y="54" width="46" height="48" rx="9" className="vis-sheet" />
          <text x="39" y="82" textAnchor="middle" className="vis-txt-main">Intro</text>
          <rect x="68" y="42" width="76" height="72" rx="12" className="vis-good-box vis-pulse" />
          <text x="106" y="82" textAnchor="middle" className="vis-txt-good-lg">Overview</text>
          <rect x="150" y="54" width="44" height="48" rx="9" className="vis-sheet" />
          <text x="172" y="82" textAnchor="middle" className="vis-txt-main">B1</text>
          <rect x="200" y="54" width="44" height="48" rx="9" className="vis-sheet" />
          <text x="222" y="82" textAnchor="middle" className="vis-txt-main">B2</text>
        </svg>
      )
    case 'peel-chain':
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="16" y="54" width="64" height="46" rx="10" className="vis-sheet" />
          <text x="48" y="81" textAnchor="middle" className="vis-txt-main">Claim</text>
          <path d="M84 77 H96" className="vis-arrow-line" />
          <rect x="98" y="54" width="62" height="46" rx="10" className="vis-sheet" />
          <text x="129" y="81" textAnchor="middle" className="vis-txt-main">Why</text>
          <path d="M164 77 H176" className="vis-arrow-line" />
          <rect x="178" y="50" width="66" height="54" rx="11" className="vis-good-box vis-pulse" />
          <text x="211" y="81" textAnchor="middle" className="vis-txt-good-lg">Proof</text>
        </svg>
      )
    case 'register-dial':
    default:
      return (
        <svg viewBox="0 0 260 156" className="is3-slide-svg" aria-hidden="true">
          <rect x="18" y="58" width="68" height="40" rx="20" className="vis-sheet" />
          <text x="52" y="82" textAnchor="middle" className="vis-txt-main">Formal</text>
          <rect x="96" y="54" width="68" height="48" rx="24" className="vis-good-box vis-pulse" />
          <text x="130" y="82" textAnchor="middle" className="vis-txt-good-lg">Semi</text>
          <rect x="174" y="58" width="68" height="40" rx="20" className="vis-sheet" />
          <text x="208" y="82" textAnchor="middle" className="vis-txt-main">Friend</text>
        </svg>
      )
  }
}

export function VisualMethodCards({
  title,
  timing,
  steps,
  skill,
}: {
  title: string
  timing?: string
  steps: MethodStep[]
  skill?: string
}) {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    setActiveIdx(0)
  }, [skill, title, steps])

  const kinds = useMemo(() => resolveDeckVisuals(skill, steps), [skill, steps])

  if (!steps.length) return null
  const safeIdx = Math.min(activeIdx, steps.length - 1)
  const current = steps[safeIdx]
  const currentKind = kinds[safeIdx] || 'speak-direct'

  const goPrev = () => setActiveIdx((i) => Math.max(0, i - 1))
  const goNext = () => setActiveIdx((i) => Math.min(steps.length - 1, i + 1))

  return (
    <section className="iec-card is3-deck-card" aria-label={title}>
      <header className="is3-deck-top">
        <div className="is3-deck-heading">
          <h2>{title}</h2>
          {timing && <span className="is3-deck-timing">{timing}</span>}
        </div>
        <div className="is3-deck-controls">
          <span className="is3-deck-counter" aria-live="polite">
            {String(safeIdx + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="is3-deck-nav"
            aria-label="Previous slide"
            disabled={safeIdx === 0}
            onClick={goPrev}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="is3-deck-nav"
            aria-label="Next slide"
            disabled={safeIdx === steps.length - 1}
            onClick={goNext}
          >
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </header>

      <div key={`${skill}-${safeIdx}`} className="is3-deck-stage">
        <div className="is3-deck-copy">
          <span className="is3-deck-kicker">
            {current.step}
            {current.timing ? ` · ${current.timing}` : ''}
          </span>
          <h3>{current.title}</h3>
          <p>{current.detail}</p>
        </div>
        <div className="is3-deck-art" aria-hidden="true">
          <SlideGraphicSvg kind={currentKind} />
        </div>
      </div>

      <nav className="is3-deck-rail" aria-label="Method slides">
        {steps.map((s, idx) => {
          const isActive = idx === safeIdx
          return (
            <button
              key={`${s.step}-${s.title}`}
              type="button"
              className={`is3-deck-tab${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="is3-deck-tab-bar" aria-hidden="true" />
              <span className="is3-deck-tab-meta">
                <b>{s.step}</b>
                <span>{s.title}</span>
              </span>
            </button>
          )
        })}
      </nav>
    </section>
  )
}
