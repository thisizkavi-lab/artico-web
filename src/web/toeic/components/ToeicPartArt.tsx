// Bespoke theme-native editorial SVG plates for TOEIC Listening (Parts 1-4)
// and Reading (Parts 5-7) square cards, plus About row emblems.
// Designed to harmonize with Artico Interviews' calm pastel-plate aesthetic
// across all 6 Artico themes (including Ink dark theme) with subtle hover motion.

import React from 'react'

export function AboutSectionEmblem({ section }: { section: 'listening' | 'reading' }) {
  if (section === 'listening') {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
        <rect x="3" y="13.5" width="3.6" height="6" rx="1.8" />
        <rect x="17.4" y="13.5" width="3.6" height="6" rx="1.8" />
        <path d="M9.5 13.5v2M12 11.5v5M14.5 13.5v2" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 21V5.5Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H13v17h4.5A2.5 2.5 0 0 1 20 21V5.5Z" />
      <path d="M7.2 7.5h1.6M15.2 7.5h1.6M15.2 11h1.6" />
    </svg>
  )
}

export function ToeicPartArtwork({ part }: { part: number }) {
  switch (part) {
    // Part 1: Photographs - framed camera photograph with viewfinder brackets & sound pulse
    case 1:
      return (
        <svg viewBox="0 0 220 148" className="tc-art-svg" aria-hidden="true">
          {/* Quiet ambient backdrop card */}
          <rect x="44" y="20" width="132" height="106" rx="14" className="tc-art-paper-back" />
          {/* Main framed photo */}
          <g className="tc-art-motion-float">
            <rect x="52" y="24" width="116" height="98" rx="12" className="tc-art-paper" />
            {/* Photo viewport */}
            <rect x="62" y="34" width="96" height="62" rx="7" className="tc-art-sky" />
            {/* Sun */}
            <circle cx="136" cy="51" r="7" className="tc-art-warm" />
            {/* Minimalist horizon + silhouettes */}
            <path d="M62 84 L88 62 L110 79 L126 68 L158 88 L158 96 L62 96 Z" className="tc-art-accent-soft" />
            <path d="M62 88 L88 67 L110 83 L126 73 L158 91" className="tc-art-stroke" fill="none" />
            {/* Caption line beneath photo */}
            <rect x="64" y="106" width="46" height="5.5" rx="2.75" className="tc-art-muted-bar" />
            <circle cx="147" cy="109" r="4" className="tc-art-accent" />
          </g>
          {/* Crisp viewfinder corner brackets */}
          <g className="tc-art-motion-focus" fill="none" strokeWidth="2.2" strokeLinecap="round">
            <path d="M36 40 V30 H46" className="tc-art-accent-stroke" />
            <path d="M184 40 V30 H174" className="tc-art-accent-stroke" />
            <path d="M36 108 V118 H46" className="tc-art-accent-stroke" />
            <path d="M184 108 V118 H174" className="tc-art-accent-stroke" />
          </g>
        </svg>
      )

    // Part 2: Question-Response - crisp spoken prompt + 3 acoustic choices (A, B, C)
    case 2:
      return (
        <svg viewBox="0 0 220 148" className="tc-art-svg" aria-hidden="true">
          {/* Prompt speech card */}
          <g className="tc-art-motion-float">
            <rect x="30" y="20" width="118" height="36" rx="12" className="tc-art-paper" />
            <circle cx="48" cy="38" r="9" className="tc-art-accent-soft" />
            <text x="48" y="42" textAnchor="middle" className="tc-art-letter-accent">?</text>
            <rect x="66" y="32" width="66" height="5" rx="2.5" className="tc-art-ink-bar" />
            <rect x="66" y="41" width="42" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          </g>
          {/* Three audio reply bars A / B / C */}
          <g transform="translate(68, 66)">
            <rect x="0" y="0" width="122" height="20" rx="8" className="tc-art-paper" />
            <text x="13" y="13.5" className="tc-art-letter-muted">A</text>
            <rect x="28" y="8" width="58" height="4.5" rx="2.25" className="tc-art-muted-bar" />

            <g className="tc-art-motion-nudge">
              <rect x="0" y="26" width="122" height="22" rx="8" className="tc-art-paper-active" />
              <circle cx="14" cy="37" r="6.5" className="tc-art-accent" />
              <text x="14" y="40.5" textAnchor="middle" className="tc-art-letter-on-accent">B</text>
              <rect x="28" y="34.5" width="72" height="5" rx="2.5" className="tc-art-accent-bar" />
            </g>

            <rect x="0" y="54" width="122" height="20" rx="8" className="tc-art-paper" />
            <text x="13" y="67.5" className="tc-art-letter-muted">C</text>
            <rect x="28" y="62" width="48" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          </g>
        </svg>
      )

    // Part 3: Conversations - alternating dialogue turns + linked graphic table
    case 3:
      return (
        <svg viewBox="0 0 220 148" className="tc-art-svg" aria-hidden="true">
          {/* Dialogue stack on left */}
          <g className="tc-art-motion-float">
            <rect x="24" y="26" width="84" height="26" rx="10" className="tc-art-paper" />
            <circle cx="38" cy="39" r="5" className="tc-art-accent" />
            <rect x="49" y="34" width="48" height="4.5" rx="2.25" className="tc-art-ink-bar" />
            <rect x="49" y="42" width="32" height="4" rx="2" className="tc-art-muted-bar" />

            <rect x="34" y="60" width="84" height="26" rx="10" className="tc-art-paper" />
            <circle cx="48" cy="73" r="5" className="tc-art-warm" />
            <rect x="59" y="68" width="46" height="4.5" rx="2.25" className="tc-art-ink-bar" />
            <rect x="59" y="76" width="38" height="4" rx="2" className="tc-art-muted-bar" />

            <rect x="24" y="94" width="84" height="26" rx="10" className="tc-art-paper" />
            <circle cx="38" cy="107" r="5" className="tc-art-accent" />
            <rect x="49" y="102" width="44" height="4.5" rx="2.25" className="tc-art-ink-bar" />
            <rect x="49" y="110" width="28" height="4" rx="2" className="tc-art-muted-bar" />
          </g>
          {/* Mini printed schedule / graphic on right */}
          <g className="tc-art-motion-nudge">
            <rect x="128" y="30" width="68" height="88" rx="11" className="tc-art-paper" />
            <rect x="138" y="42" width="48" height="5" rx="2.5" className="tc-art-ink-bar" />
            <line x1="138" y1="56" x2="186" y2="56" className="tc-art-rule" />
            <rect x="138" y="63" width="48" height="12" rx="4" className="tc-art-accent-soft" />
            <rect x="143" y="67" width="26" height="4" rx="2" className="tc-art-accent-bar" />
            <rect x="138" y="81" width="34" height="4.5" rx="2.25" className="tc-art-muted-bar" />
            <rect x="138" y="92" width="42" height="4.5" rx="2.25" className="tc-art-muted-bar" />
            <rect x="138" y="103" width="28" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          </g>
        </svg>
      )

    // Part 4: Short Talks - broadcast voice badge + 3 structured speech beats
    case 4:
      return (
        <svg viewBox="0 0 220 148" className="tc-art-svg" aria-hidden="true">
          {/* Speaker mic badge on left */}
          <g className="tc-art-motion-float">
            <rect x="26" y="36" width="60" height="76" rx="14" className="tc-art-paper" />
            <rect x="48" y="50" width="16" height="26" rx="8" className="tc-art-accent-soft" strokeWidth="1.8" />
            <rect x="48" y="50" width="16" height="26" rx="8" className="tc-art-accent-stroke" fill="none" strokeWidth="1.9" />
            <path d="M42 70 a14 14 0 0 0 28 0" className="tc-art-stroke" fill="none" strokeWidth="1.9" strokeLinecap="round" />
            <line x1="56" y1="84" x2="56" y2="95" className="tc-art-stroke" strokeWidth="1.9" strokeLinecap="round" />
            <line x1="47" y1="95" x2="65" y2="95" className="tc-art-stroke" strokeWidth="1.9" strokeLinecap="round" />
          </g>
          {/* Three structured beat cards on right */}
          <g transform="translate(100, 26)" className="tc-art-motion-nudge">
            <rect x="0" y="0" width="94" height="26" rx="9" className="tc-art-paper" />
            <circle cx="14" cy="13" r="6.5" className="tc-art-accent-soft" />
            <text x="14" y="16.5" textAnchor="middle" className="tc-art-letter-accent">1</text>
            <rect x="28" y="10.5" width="52" height="5" rx="2.5" className="tc-art-ink-bar" />

            <rect x="0" y="35" width="94" height="26" rx="9" className="tc-art-paper-active" />
            <circle cx="14" cy="48" r="6.5" className="tc-art-accent" />
            <text x="14" y="51.5" textAnchor="middle" className="tc-art-letter-on-accent">2</text>
            <rect x="28" y="45.5" width="56" height="5" rx="2.5" className="tc-art-accent-bar" />

            <rect x="0" y="70" width="94" height="26" rx="9" className="tc-art-paper" />
            <circle cx="14" cy="83" r="6.5" className="tc-art-ok-soft" />
            <text x="14" y="86.5" textAnchor="middle" className="tc-art-letter-ok">3</text>
            <rect x="28" y="80.5" width="44" height="5" rx="2.5" className="tc-art-ink-bar" />
          </g>
        </svg>
      )

    // Part 5: Incomplete Sentences - clean sentence tile + precision highlighted blank slot
    case 5:
      return (
        <svg viewBox="0 0 220 148" className="tc-art-svg" aria-hidden="true">
          <rect x="22" y="34" width="176" height="80" rx="14" className="tc-art-paper" />
          {/* Line 1 of sentence */}
          <rect x="38" y="54" width="44" height="6" rx="3" className="tc-art-ink-bar" />
          <g className="tc-art-motion-nudge">
            <rect x="90" y="47" width="46" height="20" rx="7" className="tc-art-accent-soft" />
            <rect x="90" y="47" width="46" height="20" rx="7" className="tc-art-accent-stroke" fill="none" strokeWidth="1.6" strokeDasharray="4 2.5" />
            <rect x="102" y="55" width="22" height="4.5" rx="2.25" className="tc-art-accent-bar" />
          </g>
          <rect x="144" y="54" width="38" height="6" rx="3" className="tc-art-ink-bar" />
          {/* Line 2 of sentence */}
          <rect x="38" y="79" width="118" height="5.5" rx="2.75" className="tc-art-muted-bar" />
          {/* Subtle syntax arc connecting subject -> blank */}
          <path d="M58 66 Q84 96 113 71" fill="none" strokeWidth="1.8" strokeLinecap="round" className="tc-art-accent-stroke" />
          <circle cx="58" cy="66" r="2.8" className="tc-art-accent" />
          <circle cx="113" cy="71" r="2.8" className="tc-art-accent" />
        </svg>
      )

    // Part 6: Text Completion - memo document with glowing inserted bridge line
    case 6:
      return (
        <svg viewBox="0 0 220 148" className="tc-art-svg" aria-hidden="true">
          <rect x="44" y="18" width="132" height="112" rx="13" className="tc-art-paper" />
          {/* Memo header */}
          <rect x="60" y="31" width="34" height="5" rx="2.5" className="tc-art-accent-bar" />
          <rect x="60" y="41" width="74" height="5.5" rx="2.75" className="tc-art-ink-bar" />
          <line x1="60" y1="53" x2="160" y2="53" className="tc-art-rule" />
          {/* Top paragraph */}
          <rect x="60" y="61" width="98" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          {/* Highlighted bridge insertion */}
          <g className="tc-art-motion-nudge">
            <rect x="56" y="73" width="108" height="22" rx="7" className="tc-art-accent-soft" />
            <rect x="64" y="81.5" width="76" height="5" rx="2.5" className="tc-art-accent-bar" />
            <circle cx="152" cy="84" r="4" className="tc-art-accent" />
          </g>
          {/* Bottom paragraph */}
          <rect x="60" y="103" width="88" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          <rect x="60" y="113" width="62" height="4.5" rx="2.25" className="tc-art-muted-bar" />
        </svg>
      )

    // Part 7: Reading Comprehension - layered linked workplace documents
    default:
      return (
        <svg viewBox="0 0 220 148" className="tc-art-svg" aria-hidden="true">
          {/* Back sheet (table / schedule) */}
          <rect x="30" y="20" width="100" height="94" rx="12" className="tc-art-paper-back" />
          <rect x="42" y="34" width="44" height="5" rx="2.5" className="tc-art-ink-bar" />
          <rect x="42" y="46" width="74" height="12" rx="4" className="tc-art-warm-soft" />
          <rect x="42" y="65" width="66" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          <rect x="42" y="76" width="54" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          <rect x="42" y="87" width="48" height="4.5" rx="2.25" className="tc-art-muted-bar" />

          {/* Front sheet (email / notice) */}
          <g className="tc-art-motion-float">
            <rect x="88" y="34" width="102" height="94" rx="12" className="tc-art-paper" />
            <rect x="102" y="48" width="38" height="5" rx="2.5" className="tc-art-accent-bar" />
            <rect x="102" y="59" width="72" height="5.5" rx="2.75" className="tc-art-ink-bar" />
            <line x1="102" y1="71" x2="176" y2="71" className="tc-art-rule" />
            <rect x="102" y="79" width="72" height="4.5" rx="2.25" className="tc-art-muted-bar" />
            <rect x="102" y="90" width="60" height="12" rx="4" className="tc-art-accent-soft" />
            <rect x="107" y="94" width="38" height="4" rx="2" className="tc-art-accent-bar" />
            <rect x="102" y="109" width="48" height="4.5" rx="2.25" className="tc-art-muted-bar" />
          </g>

          {/* Subtle cross-document connector dot */}
          <path d="M116 52 Q128 52 128 96" fill="none" strokeWidth="1.7" strokeDasharray="3 3" className="tc-art-accent-stroke" />
        </svg>
      )
  }
}
