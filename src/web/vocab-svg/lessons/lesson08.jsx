import React from 'react'
import { idiomContextArt } from './idiomContextScenes'
import RoutineCanvas from '../routine04/RoutineCanvas'
import { idiomMotionScenes } from './idiomMotionScenes'
import {
  AnalogClockDial,
  DirectionArrow,
  GroundShadow,
  ST,
  ST_THIN,
  StarFourPoint,
  SunWithRays,
  VocabSvgCanvas,
} from '../VocabVectorPrimitives'

/* ==========================================================================
   Lesson 08: Common English idioms (27 terms)
   Canvas: viewBox="0 0 304 192" (center = 152, 96)
   Zero alphabetic target words in <text>; all defs scoped with ${uid}.
   ========================================================================== */

export const LESSON_VECTORS = {
  /* ========================================================================
     Group 0: Decisions, effort, and time
     ======================================================================== */

  'against the clock': (_uid, _term, still) => <RoutineCanvas scene={idiomMotionScenes.deadline} still={still}/>,

  'be on the fence / on the fence / sit on the fence': idiomContextArt['be on the fence / on the fence / sit on the fence'],

  'cold feet / get cold feet': idiomContextArt['cold feet / get cold feet'],

  'cut corners': idiomContextArt['cut corners'],

  'call it a day': idiomContextArt['call it a day'],

  'face the music': idiomContextArt['face the music'],

  'get the hang of it': (_uid, _term, still) => <RoutineCanvas scene={idiomMotionScenes.rhythm} still={still}/>,

  'hit the road': () => (
    <VocabSvgCanvas bg="#eaf3ff">
      <SunWithRays cx={256} cy={38} r={16} rayLen={6} />

      {/* Rolling green hills on horizon */}
      <path d="M 0 112 Q 78 88 164 106 T 304 98 L 304 192 L 0 192 Z" fill="#86efac" />
      <path d="M 0 124 Q 104 104 206 118 T 304 112 L 304 192 L 0 192 Z" fill="#4ade80" />

      {/* Open highway perspective */}
      <polygon points="16,192 162,192 264,106 232,106" fill="#334155" {...ST} />
      <line x1="92" y1="192" x2="248" y2="106" stroke="#fbbf24" strokeWidth="3.2" strokeDasharray="12 9" strokeLinecap="round" />

      {/* Forward departure arrow */}
      <DirectionArrow x1={188} y1={146} x2={232} y2={122} color="#ffffff" width={3.2} head={8} className="vv-anim-slide-right" />

      {/* Exhaust puffs trailing behind car */}
      <circle cx="42" cy="148" r="8" fill="#ffffff" opacity="0.85" className="vv-anim-steam" />
      <circle cx="28" cy="154" r="6" fill="#ffffff" opacity="0.7" className="vv-anim-steam-2" />

      {/* Packed road-trip car bouncing onto the road */}
      <g className="vv-box vv-anim-bounce">
        {/* Strapped rooftop suitcase */}
        <rect x="86" y="84" width="40" height="16" rx="4" fill="#b47b4c" {...ST} />
        <line x1="98" y1="84" x2="98" y2="100" stroke="#fde047" strokeWidth="2.4" />
        <line x1="114" y1="84" x2="114" y2="100" stroke="#fde047" strokeWidth="2.4" />

        {/* Car cabin & body */}
        <path d="M 72 122 L 84 100 L 132 100 L 148 122 Z" fill="#ef4444" {...ST} />
        <polygon points="88,104 108,104 108,120 79,120" fill="#bae6fd" {...ST_THIN} />
        <polygon points="113,104 129,104 141,120 113,120" fill="#bae6fd" {...ST_THIN} />
        <rect x="58" y="120" width="108" height="26" rx="10" fill="#ef4444" {...ST} />
        <rect x="158" y="126" width="9" height="9" rx="3" fill="#fde047" {...ST_THIN} />

        {/* Wheels */}
        <circle cx="82" cy="148" r="13" fill="#1e2f47" />
        <circle cx="82" cy="148" r="6" fill="#e2e8f0" />
        <circle cx="140" cy="148" r="13" fill="#1e2f47" />
        <circle cx="140" cy="148" r="6" fill="#e2e8f0" />
      </g>
    </VocabSvgCanvas>
  ),

  'once in a blue moon': idiomContextArt['once in a blue moon'],

  'piece of cake': idiomContextArt['piece of cake'],

  /* ========================================================================
     Group 1: People and relationships
     ======================================================================== */

  'have a heart of gold / heart of gold': idiomContextArt['have a heart of gold / heart of gold'],

  'head over heels': idiomContextArt['head over heels'],

  'pain in the neck': idiomContextArt['pain in the neck'],

  'pulling your leg': idiomContextArt['pulling your leg'],

  'teacher’s pet': idiomContextArt['teacher’s pet'],

  'break the ice': idiomContextArt['break the ice'],

  'lend a hand': () => (
    <VocabSvgCanvas bg="#f4f8fd">
      {/* Stepped stone ledge on the right */}
      <path d="M 0 166 L 166 166 L 166 102 Q 166 94 174 94 L 304 94 L 304 192 L 0 192 Z" fill="#cbd5e1" {...ST} />
      <rect x="166" y="90" width="138" height="10" rx="4" fill="#4ade80" {...ST} />

      {/* Upward lift arrow */}
      <DirectionArrow x1={116} y1={82} x2={140} y2={58} color="#16a34a" width={3.2} head={8} className="vv-anim-slide-up" />

      {/* Lower climber reaching up */}
      <g>
        <line x1="88" y1="138" x2="78" y2="164" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <line x1="102" y1="138" x2="124" y2="156" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" />
        <rect x="70" y="106" width="14" height="26" rx="5" fill="#ea580c" {...ST_THIN} />
        <rect x="82" y="102" width="26" height="38" rx="9" fill="#285bcc" {...ST} />
        <circle cx="96" cy="82" r="14" fill="#fbd3b4" {...ST} />
        <circle cx="101" cy="80" r="2" fill="#1e2f47" />
        <path d="M 96 87 Q 101 91 105 87" fill="none" {...ST_THIN} />
        {/* Reaching arm */}
        <line x1="104" y1="110" x2="146" y2="92" stroke="#285bcc" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Upper helper kneeling and extending a helping hand */}
      <g>
        <path d="M 218 76 L 238 88 L 254 88" fill="none" stroke="#1e3a8a" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="200" y="46" width="28" height="36" rx="9" fill="#f59e0b" {...ST} />
        <circle cx="204" cy="30" r="14" fill="#fbd3b4" {...ST} />
        <circle cx="199" cy="29" r="2" fill="#1e2f47" />
        <path d="M 196 36 Q 201 40 206 36" fill="none" {...ST_THIN} />
        {/* Extending helping arm */}
        <line x1="202" y1="56" x2="156" y2="88" stroke="#f59e0b" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Focal highlight on the clasped helping hands */}
      <circle cx="151" cy="90" r="18" fill="none" stroke="#fbbf24" strokeWidth="2.6" className="vv-box vv-anim-pulse-ring" />
      <circle cx="148" cy="91" r="6" fill="#fbd3b4" {...ST} />
      <circle cx="154" cy="89" r="6" fill="#dfa378" {...ST} />
    </VocabSvgCanvas>
  ),

  /* ========================================================================
     Group 2: Knowledge, secrets, and judgment
     ======================================================================== */

  'hear something on the grapevine': idiomContextArt['hear something on the grapevine'],

  'hit the nail on the head': idiomContextArt['hit the nail on the head'],

  'keep an eye on': idiomContextArt['keep an eye on'],

  'let the cat out of the bag': idiomContextArt['let the cat out of the bag'],

  'on the ball': idiomContextArt['on the ball'],

  'over the top': idiomContextArt['over the top'],

  'take something with a pinch of salt': idiomContextArt['take something with a pinch of salt'],

  'spill the beans': idiomContextArt['spill the beans'],

  /* ========================================================================
     Group 3: Well-being and relaxing
     ======================================================================== */

  'feel under the weather': idiomContextArt['feel under the weather'],

  'let your hair down': idiomContextArt['let your hair down'],
}

export default LESSON_VECTORS
