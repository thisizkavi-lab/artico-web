// Bespoke theme-native editorial SVG plates for IELTS Listening (Parts 1-4),
// Reading (Passages/Sections 1-3), Writing (Tasks 1-2 AC & GT), and Speaking (Parts 1-3).
// Matches Artico TOEIC and Interviews' compact pastel-plate aesthetic across all 6 themes (incl. Ink).

import React from 'react'

export function AboutIeltsEmblem({ skill }: { skill: string }) {
  switch (skill) {
    case 'listening':
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
          <rect x="3" y="13.5" width="3.6" height="6" rx="1.8" />
          <rect x="17.4" y="13.5" width="3.6" height="6" rx="1.8" />
          <path d="M9.5 13.5v2M12 11.5v5M14.5 13.5v2" />
        </svg>
      )
    case 'reading':
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
          <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5A2.5 2.5 0 0 1 20 21V5.5Z" />
          <path d="M7.2 7.5h1.6M15.2 7.5h1.6M15.2 11h1.6" />
        </svg>
      )
    case 'writing':
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0" />
          <path d="M12 18v3M8.5 21h7" />
        </svg>
      )
  }
}

export function IeltsPartArtwork({
  skill,
  part,
  isGt = false,
}: {
  skill: string
  part: number
  isGt?: boolean
}) {
  // --- LISTENING PARTS 1-4 ---
  if (skill === 'listening') {
    if (part === 1) {
      // Everyday conversation + booking form card
      return (
        <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
          <g className="ielts-art-float">
            <rect x="22" y="26" width="84" height="30" rx="11" className="ielts-art-paper" />
            <circle cx="37" cy="41" r="5.5" className="ielts-art-accent" />
            <rect x="49" y="36" width="46" height="4.5" rx="2.25" className="ielts-art-ink-bar" />
            <rect x="49" y="44" width="32" height="4" rx="2" className="ielts-art-muted-bar" />

            <rect x="30" y="66" width="84" height="30" rx="11" className="ielts-art-paper" />
            <circle cx="45" cy="81" r="5.5" className="ielts-art-warm" />
            <rect x="57" y="76" width="44" height="4.5" rx="2.25" className="ielts-art-ink-bar" />
            <rect x="57" y="84" width="36" height="4" rx="2" className="ielts-art-muted-bar" />
          </g>
          <g className="ielts-art-nudge">
            <rect x="124" y="24" width="74" height="98" rx="12" className="ielts-art-paper" />
            <rect x="135" y="37" width="38" height="5" rx="2.5" className="ielts-art-ink-bar" />
            <line x1="135" y1="50" x2="187" y2="50" className="ielts-art-rule" />
            <rect x="135" y="59" width="52" height="14" rx="5" className="ielts-art-accent-soft" />
            <rect x="141" y="64" width="28" height="4.5" rx="2.25" className="ielts-art-accent-bar" />
            <rect x="135" y="81" width="52" height="14" rx="5" className="ielts-art-ok-soft" />
            <rect x="141" y="86" width="34" height="4.5" rx="2.25" className="ielts-art-ok-bar" />
            <rect x="135" y="103" width="36" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          </g>
        </svg>
      )
    }

    if (part === 2) {
      // Public talk + clean architectural map with route & pin
      return (
        <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
          <rect x="34" y="18" width="152" height="112" rx="14" className="ielts-art-paper" />
          {/* Clean map blocks */}
          <rect x="48" y="32" width="46" height="32" rx="7" className="ielts-art-muted-soft" />
          <rect x="48" y="82" width="46" height="34" rx="7" className="ielts-art-ok-soft" />
          <rect x="124" y="32" width="48" height="34" rx="7" className="ielts-art-accent-soft" />
          <rect x="124" y="84" width="48" height="32" rx="7" className="ielts-art-muted-soft" />
          {/* Path */}
          <path d="M108 118 V74 H148 V66" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 3" className="ielts-art-accent-stroke" />
          <circle cx="108" cy="116" r="4" className="ielts-art-warm" />
          <g className="ielts-art-focus">
            <circle cx="148" cy="49" r="10" className="ielts-art-accent" />
            <text x="148" y="53" textAnchor="middle" className="ielts-art-letter-on-accent">B</text>
          </g>
        </svg>
      )
    }

    if (part === 3) {
      // Academic seminar discussion + flow stages
      return (
        <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
          <g className="ielts-art-float">
            <rect x="24" y="24" width="76" height="26" rx="10" className="ielts-art-paper" />
            <circle cx="38" cy="37" r="5" className="ielts-art-accent" />
            <rect x="49" y="34.5" width="40" height="5" rx="2.5" className="ielts-art-ink-bar" />

            <rect x="32" y="59" width="76" height="26" rx="10" className="ielts-art-paper" />
            <circle cx="46" cy="72" r="5" className="ielts-art-warm" />
            <rect x="57" y="69.5" width="40" height="5" rx="2.5" className="ielts-art-ink-bar" />

            <rect x="24" y="94" width="76" height="26" rx="10" className="ielts-art-paper" />
            <circle cx="38" cy="107" r="5" className="ielts-art-ok" />
            <rect x="49" y="104.5" width="38" height="5" rx="2.5" className="ielts-art-ink-bar" />
          </g>
          <g className="ielts-art-nudge">
            <rect x="122" y="24" width="74" height="24" rx="8" className="ielts-art-paper" />
            <rect x="132" y="33.5" width="46" height="5" rx="2.5" className="ielts-art-muted-bar" />
            <line x1="159" y1="48" x2="159" y2="60" className="ielts-art-accent-stroke" strokeWidth="1.8" />
            <rect x="122" y="60" width="74" height="26" rx="8" className="ielts-art-paper-active" />
            <rect x="132" y="70.5" width="52" height="5" rx="2.5" className="ielts-art-accent-bar" />
            <line x1="159" y1="86" x2="159" y2="98" className="ielts-art-accent-stroke" strokeWidth="1.8" />
            <rect x="122" y="98" width="74" height="24" rx="8" className="ielts-art-paper" />
            <rect x="132" y="107.5" width="42" height="5" rx="2.5" className="ielts-art-muted-bar" />
          </g>
        </svg>
      )
    }

    // Part 4: Academic lecture mic + structured notes
    return (
      <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
        <g className="ielts-art-float">
          <rect x="24" y="34" width="56" height="80" rx="14" className="ielts-art-paper" />
          <rect x="44" y="48" width="16" height="26" rx="8" className="ielts-art-accent-soft" />
          <rect x="44" y="48" width="16" height="26" rx="8" className="ielts-art-accent-stroke" fill="none" strokeWidth="1.9" />
          <path d="M38 68 a14 14 0 0 0 28 0" className="ielts-art-stroke" fill="none" strokeWidth="1.9" strokeLinecap="round" />
          <line x1="52" y1="82" x2="52" y2="95" className="ielts-art-stroke" strokeWidth="1.9" strokeLinecap="round" />
          <line x1="43" y1="95" x2="61" y2="95" className="ielts-art-stroke" strokeWidth="1.9" strokeLinecap="round" />
        </g>
        <g className="ielts-art-nudge">
          <rect x="94" y="22" width="102" height="104" rx="13" className="ielts-art-paper" />
          <rect x="108" y="36" width="54" height="5.5" rx="2.75" className="ielts-art-ink-bar" />
          <line x1="108" y1="49" x2="182" y2="49" className="ielts-art-rule" />
          <circle cx="112" cy="63" r="3" className="ielts-art-accent" />
          <rect x="122" y="60.5" width="56" height="5" rx="2.5" className="ielts-art-muted-bar" />
          <circle cx="112" cy="83" r="3" className="ielts-art-accent" />
          <rect x="122" y="77" width="44" height="13" rx="5" className="ielts-art-accent-soft" />
          <rect x="128" y="81.5" width="28" height="4" rx="2" className="ielts-art-accent-bar" />
          <circle cx="112" cy="103" r="3" className="ielts-art-ok" />
          <rect x="122" y="100.5" width="48" height="5" rx="2.5" className="ielts-art-muted-bar" />
        </g>
      </svg>
    )
  }

  // --- READING PASSAGES / SECTIONS 1-3 ---
  if (skill === 'reading') {
    if (part === 1) {
      // Finding facts / Everyday notices + True/False check pill
      return (
        <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
          <rect x="34" y="18" width="118" height="112" rx="13" className="ielts-art-paper" />
          <rect x="48" y="33" width="66" height="6" rx="3" className="ielts-art-ink-bar" />
          <line x1="48" y1="47" x2="138" y2="47" className="ielts-art-rule" />
          <rect x="48" y="57" width="88" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <rect x="48" y="69" width="76" height="12" rx="4" className="ielts-art-ok-soft" />
          <rect x="53" y="73" width="54" height="4" rx="2" className="ielts-art-ok-bar" />
          <rect x="48" y="90" width="84" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <rect x="48" y="102" width="64" height="4.5" rx="2.25" className="ielts-art-muted-bar" />

          <g className="ielts-art-focus">
            <rect x="132" y="66" width="56" height="46" rx="12" className="ielts-art-paper-active" />
            <circle cx="160" cy="83" r="10" className="ielts-art-ok" />
            <path d="M155.5 83.2l3 3.1 6-6.2" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="145" y="99" width="30" height="4.5" rx="2.25" className="ielts-art-accent-bar" />
          </g>
        </svg>
      )
    }

    if (part === 2) {
      // Main idea / Matching headings (i, ii, iii)
      return (
        <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
          <g className="ielts-art-float">
            <rect x="26" y="20" width="168" height="30" rx="10" className="ielts-art-paper" />
            <rect x="36" y="27" width="22" height="16" rx="5" className="ielts-art-accent-soft" />
            <text x="47" y="38.5" textAnchor="middle" className="ielts-art-letter-accent">i</text>
            <rect x="68" y="32.5" width="94" height="5" rx="2.5" className="ielts-art-ink-bar" />
          </g>
          <g className="ielts-art-nudge">
            <rect x="26" y="59" width="168" height="30" rx="10" className="ielts-art-paper-active" />
            <rect x="36" y="66" width="22" height="16" rx="5" className="ielts-art-accent" />
            <text x="47" y="77.5" textAnchor="middle" className="ielts-art-letter-on-accent">ii</text>
            <rect x="68" y="71.5" width="108" height="5" rx="2.5" className="ielts-art-accent-bar" />
          </g>
          <rect x="26" y="98" width="168" height="30" rx="10" className="ielts-art-paper" />
          <rect x="36" y="105" width="22" height="16" rx="5" className="ielts-art-muted-soft" />
          <text x="47" y="116.5" textAnchor="middle" className="ielts-art-letter-muted">iii</text>
          <rect x="68" y="110.5" width="84" height="5" rx="2.5" className="ielts-art-muted-bar" />
        </svg>
      )
    }

    // Passage/Section 3: Interpreting an argument + writer stance
    return (
      <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
        <rect x="30" y="20" width="104" height="108" rx="13" className="ielts-art-paper-back" />
        <rect x="44" y="35" width="54" height="5" rx="2.5" className="ielts-art-ink-bar" />
        <rect x="44" y="49" width="74" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        <rect x="44" y="61" width="66" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        <g className="ielts-art-float">
          <rect x="86" y="34" width="104" height="94" rx="13" className="ielts-art-paper" />
          <rect x="100" y="48" width="44" height="5" rx="2.5" className="ielts-art-accent-bar" />
          <rect x="100" y="60" width="76" height="13" rx="4" className="ielts-art-warm-soft" />
          <rect x="106" y="64.5" width="54" height="4" rx="2" className="ielts-art-warm" />
          <rect x="100" y="82" width="72" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <rect x="100" y="94" width="58" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <rect x="100" y="106" width="40" height="4.5" rx="2.25" className="ielts-art-accent-bar" />
        </g>
      </svg>
    )
  }

  // --- WRITING TASKS 1-2 ---
  if (skill === 'writing') {
    if (part === 1 && !isGt) {
      // Academic Task 1: Visual report (chart + trend line)
      return (
        <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
          <rect x="32" y="20" width="156" height="108" rx="14" className="ielts-art-paper" />
          <line x1="50" y1="104" x2="170" y2="104" className="ielts-art-rule" />
          <g className="ielts-art-float">
            <rect x="58" y="72" width="18" height="32" rx="4" className="ielts-art-muted-soft" />
            <rect x="86" y="54" width="18" height="50" rx="4" className="ielts-art-accent-soft" />
            <rect x="114" y="64" width="18" height="40" rx="4" className="ielts-art-ok-soft" />
            <rect x="142" y="42" width="18" height="62" rx="4" className="ielts-art-accent" />
          </g>
          <path d="M67 66 L95 48 L123 56 L151 35" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="ielts-art-warm-stroke" />
          <circle cx="151" cy="35" r="3.5" className="ielts-art-warm" />
        </svg>
      )
    }

    if (part === 1 && isGt) {
      // GT Task 1: Letter card with 3 bullet points
      return (
        <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
          <rect x="40" y="18" width="140" height="112" rx="14" className="ielts-art-paper" />
          <rect x="56" y="34" width="44" height="5" rx="2.5" className="ielts-art-accent-bar" />
          <line x1="56" y1="47" x2="164" y2="47" className="ielts-art-rule" />
          <g className="ielts-art-nudge">
            <circle cx="60" cy="62" r="3.2" className="ielts-art-accent" />
            <rect x="70" y="59.5" width="84" height="5" rx="2.5" className="ielts-art-ink-bar" />
            <circle cx="60" cy="80" r="3.2" className="ielts-art-ok" />
            <rect x="70" y="77.5" width="76" height="5" rx="2.5" className="ielts-art-muted-bar" />
            <circle cx="60" cy="98" r="3.2" className="ielts-art-warm" />
            <rect x="70" y="95.5" width="66" height="5" rx="2.5" className="ielts-art-muted-bar" />
          </g>
          <rect x="120" y="112" width="42" height="4.5" rx="2.25" className="ielts-art-accent-bar" />
        </svg>
      )
    }

    // Task 2: Structured essay sheet with thesis & topic sentences
    return (
      <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
        <rect x="42" y="16" width="136" height="116" rx="14" className="ielts-art-paper" />
        <rect x="58" y="30" width="62" height="5.5" rx="2.75" className="ielts-art-ink-bar" />
        <g className="ielts-art-nudge">
          <rect x="56" y="43" width="108" height="16" rx="6" className="ielts-art-accent-soft" />
          <rect x="63" y="48.5" width="84" height="5" rx="2.5" className="ielts-art-accent-bar" />
        </g>
        <rect x="58" y="69" width="102" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        <rect x="58" y="80" width="90" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        <rect x="58" y="95" width="102" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        <rect x="58" y="106" width="74" height="4.5" rx="2.25" className="ielts-art-ok-bar" />
      </svg>
    )
  }

  // --- SPEAKING PARTS 1-3 ---
  if (part === 1) {
    // Part 1: Warm interview Q&A exchange
    return (
      <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
        <g className="ielts-art-float">
          <rect x="28" y="24" width="120" height="36" rx="13" className="ielts-art-paper" />
          <circle cx="46" cy="42" r="8" className="ielts-art-accent-soft" />
          <text x="46" y="45.5" textAnchor="middle" className="ielts-art-letter-accent">?</text>
          <rect x="62" y="36" width="68" height="5" rx="2.5" className="ielts-art-ink-bar" />
          <rect x="62" y="45" width="44" height="4" rx="2" className="ielts-art-muted-bar" />
        </g>
        <g className="ielts-art-nudge">
          <rect x="64" y="74" width="128" height="48" rx="13" className="ielts-art-paper-active" />
          <circle cx="82" cy="98" r="8" className="ielts-art-accent" />
          <path d="M79 98h6M82 95v6" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="98" y="89" width="78" height="5" rx="2.5" className="ielts-art-accent-bar" />
          <rect x="98" y="99" width="64" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <rect x="98" y="108" width="46" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        </g>
      </svg>
    )
  }

  if (part === 2) {
    // Part 2: Cue card + 2-minute speech ring
    return (
      <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
        <g className="ielts-art-float">
          <rect x="26" y="22" width="112" height="104" rx="13" className="ielts-art-paper" />
          <rect x="40" y="36" width="58" height="5.5" rx="2.75" className="ielts-art-ink-bar" />
          <line x1="40" y1="49" x2="124" y2="49" className="ielts-art-rule" />
          <circle cx="44" cy="63" r="2.8" className="ielts-art-accent" />
          <rect x="54" y="60.5" width="62" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <circle cx="44" cy="79" r="2.8" className="ielts-art-accent" />
          <rect x="54" y="76.5" width="52" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <circle cx="44" cy="95" r="2.8" className="ielts-art-ok" />
          <rect x="54" y="92.5" width="58" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
          <rect x="40" y="108" width="44" height="4.5" rx="2.25" className="ielts-art-accent-bar" />
        </g>
        <g className="ielts-art-focus">
          <circle cx="168" cy="74" r="28" className="ielts-art-paper" />
          <circle cx="168" cy="74" r="21" fill="none" strokeWidth="3.2" className="ielts-art-rule" />
          <path d="M168 53 A21 21 0 1 1 149 84" fill="none" strokeWidth="3.2" strokeLinecap="round" className="ielts-art-accent-stroke" />
          <text x="168" y="78" textAnchor="middle" className="ielts-art-letter-accent">2m</text>
        </g>
      </svg>
    )
  }

  // Part 3: Balanced discussion (two viewpoints + nuance)
  return (
    <svg viewBox="0 0 220 148" className="ielts-art-svg" aria-hidden="true">
      <g className="ielts-art-float">
        <rect x="24" y="26" width="80" height="74" rx="13" className="ielts-art-paper" />
        <rect x="36" y="40" width="28" height="12" rx="5" className="ielts-art-accent-soft" />
        <rect x="36" y="60" width="54" height="4.5" rx="2.25" className="ielts-art-ink-bar" />
        <rect x="36" y="71" width="44" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        <rect x="36" y="82" width="34" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
      </g>
      <g className="ielts-art-nudge">
        <rect x="116" y="46" width="80" height="74" rx="13" className="ielts-art-paper-active" />
        <rect x="128" y="60" width="32" height="12" rx="5" className="ielts-art-warm-soft" />
        <rect x="128" y="80" width="54" height="4.5" rx="2.25" className="ielts-art-accent-bar" />
        <rect x="128" y="91" width="46" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
        <rect x="128" y="102" width="38" height="4.5" rx="2.25" className="ielts-art-muted-bar" />
      </g>
    </svg>
  )
}
