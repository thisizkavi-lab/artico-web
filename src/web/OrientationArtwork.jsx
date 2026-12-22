import { useState } from 'react'
import { triggerIOSHaptic } from './iosCourseHost'

/**
 * Interactive hand-drawn visual for Beat 03 ("Why friction matters").
 * Zero superscript eyebrows — just a crisp toggle between the two learning loops,
 * live hand-drawn Artico SVG storytelling, and a single heading + description.
 */
export function FrictionVisual({
  leftTitle,
  leftBody,
  rightTitle,
  rightBody,
  ariaLabel,
}) {
  const [mode, setMode] = useState('friction')
  const isFriction = mode === 'friction'

  function selectMode(next) {
    if (next === mode) return
    triggerIOSHaptic('selection')
    setMode(next)
  }

  return (
    <div className="og-friction-stage" role="region" aria-label={ariaLabel}>
      <div className="og-friction-switch" role="tablist" aria-label={ariaLabel}>
        <button
          type="button"
          role="tab"
          aria-selected={!isFriction}
          className={!isFriction ? 'is-selected' : ''}
          onClick={() => selectMode('taps')}
        >
          {leftTitle}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={isFriction}
          className={isFriction ? 'is-selected' : ''}
          onClick={() => selectMode('friction')}
        >
          {rightTitle}
        </button>
      </div>

      <div className={`og-friction-canvas ${isFriction ? 'is-friction' : 'is-taps'}`} aria-hidden="true">
        <svg viewBox="0 0 580 204" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Quiet notebook baseline */}
          <path
            className="og-art-rule"
            d="M34 166 Q290 163 546 167"
            strokeWidth="1.5"
          />
          <path
            className="og-art-guide"
            d="M236 52 Q388 49 536 53 M236 108 Q388 106 536 109"
            strokeWidth="1.2"
            strokeDasharray="4 7"
          />

          {/* Ghost comparison curve so the contrast is immediately readable */}
          <path
            className="og-art-ghost"
            d={
              isFriction
                ? 'M236 154 C272 90 302 68 338 72 C384 78 416 144 532 158'
                : 'M236 154 C264 160 282 146 312 126 C356 96 426 68 530 48'
            }
            strokeWidth="2"
            strokeDasharray="4 6"
          />

          {isFriction ? (
            <g className="og-scene-friction" key="friction">
              {/* Left hand-drawn vignette: recall pause -> speak aloud -> rhythm waves */}
              <g transform="translate(38 28)">
                {/* Open study sheet */}
                <path
                  className="og-art-sheet"
                  d="M14 90 Q66 78 122 86 L132 128 Q74 122 8 130 Z"
                  strokeWidth="1.8"
                />
                <path className="og-art-ink" d="M28 102 Q58 98 86 101 M25 113 Q52 110 74 112" strokeWidth="1.7" />
                {/* Coral phrase highlight drawn under key line */}
                <path
                  className="og-art-draw og-art-coral"
                  pathLength="1"
                  d="M28 106 Q56 102 86 105"
                  strokeWidth="2.8"
                />
                {/* Thoughtful pause dots rising */}
                <circle className="og-art-pause-1" cx="44" cy="64" r="3" />
                <circle className="og-art-pause-2" cx="56" cy="56" r="3.4" />
                <circle className="og-art-pause-3" cx="69" cy="50" r="3.8" />
                {/* Spoken voice arc + Artico coral cadence marks */}
                <path
                  className="og-art-speech-bubble"
                  d="M84 22 Q112 14 140 24 Q158 32 154 52 Q150 68 126 70 L106 72 L96 81 L98 69 Q78 65 78 46 Q78 29 84 22 Z"
                  strokeWidth="1.9"
                />
                {/* Live vocal rhythm wave inside bubble */}
                <path
                  className="og-art-wave og-art-indigo"
                  pathLength="1"
                  d="M94 48 Q101 34 108 48 T122 48 T136 46"
                  strokeWidth="2.6"
                />
                {/* Artico signature coral speech rays */}
                <path
                  className="og-art-rays og-art-coral"
                  d="M159 26 L170 18 M163 40 L178 39 M159 53 L170 60"
                  strokeWidth="2.4"
                />
                {/* Small retry loop arc */}
                <path
                  className="og-art-loop-arc og-art-sage"
                  d="M114 78 C126 90 144 88 148 74"
                  strokeWidth="1.8"
                />
                <path className="og-art-sage" d="M144 76 L149 72 L151 78" strokeWidth="1.8" />
              </g>

              {/* Right rising retention curve */}
              <path
                className="og-art-curve-strong og-art-indigo"
                pathLength="1"
                d="M236 154 C264 160 282 146 312 126 C356 96 426 68 530 48"
                strokeWidth="3.2"
              />
              {/* Recall milestones along curve */}
              <circle className="og-art-node og-node-1" cx="312" cy="126" r="5" />
              <circle className="og-art-node og-node-2" cx="418" cy="79" r="5" />
              {/* Solid spoken arrival at real conversation */}
              <g className="og-art-arrival" transform="translate(530 48)">
                <circle className="og-art-coral-fill" cx="0" cy="0" r="6.5" />
                <circle className="og-art-coral-ring" cx="0" cy="0" r="13" strokeWidth="1.7" />
              </g>
            </g>
          ) : (
            <g className="og-scene-taps" key="taps">
              {/* Left hand-drawn vignette: effortless screen card + fleeting streak stars */}
              <g transform="translate(46 24)">
                <rect
                  className="og-art-sheet"
                  x="16"
                  y="16"
                  width="96"
                  height="118"
                  rx="14"
                  strokeWidth="1.9"
                />
                {/* Multiple-choice tap pills inside phone */}
                <rect className="og-art-pill-soft" x="28" y="34" width="72" height="17" rx="7" strokeWidth="1.4" />
                <rect className="og-art-pill-tap" x="28" y="60" width="72" height="17" rx="7" strokeWidth="1.6" />
                <rect className="og-art-pill-soft" x="28" y="86" width="72" height="17" rx="7" strokeWidth="1.4" />
                {/* Tap ripple on selected pill */}
                <circle className="og-art-tap-ripple" cx="84" cy="69" r="10" strokeWidth="1.7" />
                {/* Floating gold streak sparks that fade out */}
                <path className="og-art-spark-fade" d="M126 30 L129 22 L132 30 L140 33 L132 36 L129 44 L126 36 L118 33 Z" />
                <circle className="og-art-spark-fade-2" cx="144" cy="54" r="3.5" />
                <circle className="og-art-spark-fade-3" cx="136" cy="72" r="2.6" />
              </g>

              {/* Right fading retention curve: quick spike, rapid drop */}
              <path
                className="og-art-curve-fade"
                pathLength="1"
                d="M236 154 C272 90 302 68 338 72 C384 78 416 144 532 158"
                strokeWidth="3"
              />
              {/* Hollow endpoint where real conversation stalls */}
              <g className="og-art-stall" transform="translate(532 158)">
                <circle className="og-art-hollow" cx="0" cy="0" r="6" strokeWidth="2" />
                <g transform="translate(0 -11)">
                  <path className="og-art-muted-stroke" d="M-24 -26 Q-10 -34 4 -26 Q14 -20 12 -10 Q10 -2 -4 -2 L-10 4 L-10 -2 Q-24 -3 -24 -14 Z" strokeWidth="1.5" />
                  <circle className="og-art-muted-fill" cx="-13" cy="-14" r="1.4" />
                  <circle className="og-art-muted-fill" cx="-6" cy="-14" r="1.4" />
                  <circle className="og-art-muted-fill" cx="1" cy="-14" r="1.4" />
                </g>
              </g>
            </g>
          )}
        </svg>
      </div>

      <div className="og-friction-copy">
        <h3>{isFriction ? rightTitle : leftTitle}</h3>
        <p>{isFriction ? rightBody : leftBody}</p>
      </div>
    </div>
  )
}

/**
 * Three bespoke hand-drawn animated miniatures for Beat 05 ("How artico works"),
 * inspired directly by Artico's Landing page Miniatures.jsx & Conversation.jsx.
 */
export function LoopMiniArt({ kind }) {
  if (kind === 'understand') {
    return (
      <svg className="og-mini-svg og-mini-understand" viewBox="0 0 180 112" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {/* Soft tinted table shadow */}
        <path className="og-art-sage" d="M24 94 Q90 98 156 93" strokeWidth="2" opacity="0.42" />
        {/* Open notebook */}
        <path className="og-art-indigo-fill" d="M34 46 Q62 39 90 48 Q118 39 146 46 L144 90 Q116 83 90 91 Q64 83 36 90 Z" strokeWidth="1.6" />
        <path className="og-art-sheet" d="M38 41 Q64 34 90 44 Q116 34 142 41 L140 85 Q114 78 90 87 Q66 78 40 85 Z" strokeWidth="1.8" />
        <path className="og-art-ink" d="M90 44 L90 86" strokeWidth="1.3" opacity="0.55" />
        {/* Text lines */}
        <path className="og-art-ink" d="M49 53 Q66 50 80 53 M49 62 Q67 59 80 62 M49 71 Q64 69 76 71 M100 53 Q116 50 130 52 M100 62 Q117 60 128 62" strokeWidth="1.5" opacity="0.7" />
        {/* Animated coral underline highlighting the key spoken phrase */}
        <path className="og-mini-draw-1 og-art-coral" pathLength="1" d="M99 71 Q115 68 131 70" strokeWidth="3" />
        {/* Warm speech bubble floating gently above */}
        <g className="og-mini-float">
          <path className="og-art-gold-fill" d="M56 14 Q90 8 124 14 Q134 17 134 27 Q134 36 122 37 L96 37 L88 43 L87 37 L58 37 Q46 36 46 27 Q46 17 56 14 Z" strokeWidth="1.7" />
          <path className="og-art-ink" d="M62 24 Q74 21 86 24 M95 24 Q106 21 118 24" strokeWidth="1.8" />
        </g>
        {/* Subtle listening waves */}
        <path className="og-mini-pulse-1 og-art-indigo" d="M33 23 Q27 29 33 36 M25 18 Q16 29 25 41" strokeWidth="2" />
      </svg>
    )
  }

  if (kind === 'speak') {
    return (
      <svg className="og-mini-svg og-mini-speak" viewBox="0 0 180 112" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="og-art-sage" d="M24 94 Q90 98 156 93" strokeWidth="2" opacity="0.42" />
        {/* Left speaker bubble (warm cream + indigo voice wave) */}
        <g className="og-mini-turn-a">
          <path className="og-art-sheet" d="M26 26 Q58 20 90 27 Q100 30 100 44 Q100 57 86 59 L46 59 L34 69 L37 59 Q22 57 22 44 Q22 30 26 26 Z" strokeWidth="1.85" />
          <path className="og-mini-wave-a og-art-indigo" pathLength="1" d="M38 43 Q46 32 54 43 T70 43 T84 42" strokeWidth="2.5" />
          <path className="og-mini-rays-a og-art-coral" d="M104 29 L114 23 M107 40 L118 40 M104 51 L113 56" strokeWidth="2.1" />
        </g>
        {/* Right reply bubble (warm gold + ink reply wave) */}
        <g className="og-mini-turn-b">
          <path className="og-art-gold-fill" d="M88 53 Q120 48 152 54 Q160 57 160 69 Q160 81 146 83 L143 92 L132 83 L92 83 Q80 81 80 69 Q80 57 88 53 Z" strokeWidth="1.85" />
          <path className="og-mini-wave-b og-art-ink" pathLength="1" d="M97 68 Q106 58 115 68 T133 68 T145 67" strokeWidth="2.3" />
          <path className="og-mini-rays-b og-art-indigo" d="M75 59 L66 54 M73 69 L62 69 M75 79 L67 84" strokeWidth="2" />
        </g>
      </svg>
    )
  }

  return (
    <svg className="og-mini-svg og-mini-return" viewBox="0 0 180 112" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path className="og-art-sage" d="M24 94 Q90 98 156 93" strokeWidth="2" opacity="0.42" />
      {/* Back memory cards resting quietly */}
      <rect className="og-art-sage-fill" x="48" y="42" width="84" height="46" rx="10" transform="rotate(-6 90 65)" strokeWidth="1.6" />
      <rect className="og-art-gold-fill" x="50" y="39" width="84" height="46" rx="10" transform="rotate(4 92 62)" strokeWidth="1.6" />
      {/* Top returning card gliding smoothly into focus */}
      <g className="og-mini-card-rise">
        <rect className="og-art-sheet" x="46" y="34" width="88" height="50" rx="11" strokeWidth="1.9" />
        {/* Coral bookmark tab */}
        <path className="og-art-coral-fill" d="M113 34 V51 L118 47 L123 51 V34 Z" strokeWidth="1.5" />
        <path className="og-art-ink" d="M59 50 Q79 48 100 50 M59 61 Q75 59 92 61" strokeWidth="1.8" />
        {/* Drawn check mark confirming retention */}
        <path className="og-mini-check og-art-indigo" pathLength="1" d="M60 72 L65 77 L75 66" strokeWidth="2.4" />
      </g>
      {/* Organic dotted return orbit arc above card */}
      <path className="og-mini-orbit og-art-coral" d="M35 54 C30 22 68 12 96 18 C116 22 128 24 137 16" strokeWidth="1.8" strokeDasharray="3.5 5.5" />
      <path className="og-art-coral" d="M132 14 L139 15 L137 22" strokeWidth="1.8" />
    </svg>
  )
}
