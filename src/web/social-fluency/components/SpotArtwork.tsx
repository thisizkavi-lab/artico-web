import React, { useId } from 'react';
import type { AvatarKey, SpotSceneKey } from '../types/course';

export interface SpotArtworkProps {
  scene: SpotSceneKey;
  framing?: 'spot' | 'framed';
  seed?: number;
  className?: string;
}

type BespokeSpotSceneKey =
  | 'hello-wave'
  | 'reunion-smile'
  | 'self-intro-handshake'
  | 'group-intro-three'
  | 'listening-nod'
  | 'thinking-pause'
  | 'pardon-lean-in'
  | 'favor-empty-chair'
  | 'offer-carry-box'
  | 'choice-coffee-tea'
  | 'opinion-table-chat'
  | 'thank-you-cup'
  | 'compliment-smile'
  | 'excuse-vs-sorry'
  | 'goodbye-doorway-wave'
  | 'personality-trip-plan'
  | 'otc-aisle-consult'
  | 'rx-pickup-window';

type LegacySpotSceneKey = Exclude<SpotSceneKey, BespokeSpotSceneKey>;

const BESPOKE_SCENE_SET = new Set<string>([
  'hello-wave',
  'reunion-smile',
  'self-intro-handshake',
  'group-intro-three',
  'listening-nod',
  'thinking-pause',
  'pardon-lean-in',
  'favor-empty-chair',
  'offer-carry-box',
  'choice-coffee-tea',
  'opinion-table-chat',
  'thank-you-cup',
  'compliment-smile',
  'excuse-vs-sorry',
  'goodbye-doorway-wave',
  'personality-trip-plan',
  'otc-aisle-consult',
  'rx-pickup-window',
]);

function isBespokeSpotScene(scene: SpotSceneKey): scene is BespokeSpotSceneKey {
  return BESPOKE_SCENE_SET.has(scene);
}

const INK = '#2c3a47';
const FRAMED_PAPER = '#fbf9f4';

/* ============================================================================
 * ORGANIC FREEFORM PEBBLE WASHES & LEGACY CLIP BLOBS (Zero Rectangular Borders)
 * ========================================================================== */

const ORGANIC_WASH_PATHS = [
  'M 48 34 C 98 12, 224 10, 274 34 C 312 52, 314 140, 278 170 C 234 196, 92 196, 44 170 C 10 148, 12 52, 48 34 Z',
  'M 56 28 C 114 14, 212 8, 268 32 C 308 50, 312 134, 274 168 C 228 198, 96 194, 46 168 C 12 146, 14 48, 56 28 Z',
  'M 42 38 C 92 14, 228 14, 280 38 C 312 56, 310 144, 272 172 C 224 196, 90 198, 42 170 C 10 148, 8 58, 42 38 Z',
  'M 52 30 C 108 10, 218 12, 272 30 C 310 46, 314 138, 280 168 C 238 196, 86 196, 40 168 C 10 144, 12 50, 52 30 Z',
] as const;

const SpotPebbleWash: React.FC<{
  color: string;
  secondaryColor?: string;
  variant?: 0 | 1 | 2 | 3;
  groundShadowRx?: number;
  groundShadowY?: number;
}> = ({
  color,
  secondaryColor,
  variant = 0,
  groundShadowRx = 104,
  groundShadowY = 187,
}) => {
  const d = ORGANIC_WASH_PATHS[variant] ?? ORGANIC_WASH_PATHS[0];
  return (
    <g>
      <path d={d} fill={color} opacity="0.55" />
      {secondaryColor && (
        <path
          d="M 78 44 C 132 24, 206 26, 250 48 C 282 66, 280 132, 246 156 C 202 178, 114 178, 74 154 C 44 134, 44 62, 78 44 Z"
          fill={secondaryColor}
          opacity="0.32"
        />
      )}
      <ellipse
        cx="160"
        cy={groundShadowY}
        rx={groundShadowRx}
        ry="7.5"
        fill={INK}
        opacity="0.085"
      />
    </g>
  );
};

/* ============================================================================
 * UNIFIED 8-CHARACTER CAST FOR V3 BESPOKE SPOT VIGNETTES
 * ========================================================================== */

interface SpotCastAppearance {
  skin: string;
  skinShadow: string;
  blush: string;
  hair: string;
  hairAccent: string;
  hairKind: 'wave' | 'curls' | 'bob' | 'side-part' | 'bun' | 'tousled' | 'long-waves' | 'crop';
  glasses?: 'rect' | 'round';
  stubble?: boolean;
  topColor: string;
  topTrim: string;
  innerColor: string;
  topStyle: 'overshirt' | 'sweater' | 'cardigan' | 'collared' | 'apron' | 'jacket';
  pantsColor: string;
  shoeColor: string;
}

const SPOT_ACTORS: Record<AvatarKey, SpotCastAppearance> = {
  alex: {
    skin: '#ecc29d',
    skinShadow: '#d4a178',
    blush: '#df8574',
    hair: '#372b26',
    hairAccent: '#59473f',
    hairKind: 'wave',
    topColor: '#5c7d86',
    topTrim: '#47656d',
    innerColor: '#faf6ef',
    topStyle: 'overshirt',
    pantsColor: '#3f5166',
    shoeColor: '#ebe5da',
  },
  sam: {
    skin: '#a96e4a',
    skinShadow: '#8b5535',
    blush: '#9d4c40',
    hair: '#241f1e',
    hairAccent: '#413836',
    hairKind: 'curls',
    topColor: '#c58f49',
    topTrim: '#a47334',
    innerColor: '#faf4ea',
    topStyle: 'sweater',
    pantsColor: '#4c5b52',
    shoeColor: '#6b5341',
  },
  sara: {
    skin: '#f4d2b8',
    skinShadow: '#ddb090',
    blush: '#e68a7b',
    hair: '#6b3e2b',
    hairAccent: '#8c563f',
    hairKind: 'bob',
    topColor: '#6d8b75',
    topTrim: '#54705c',
    innerColor: '#fbf7f0',
    topStyle: 'cardigan',
    pantsColor: '#62564c',
    shoeColor: '#be6f58',
  },
  ben: {
    skin: '#e5b995',
    skinShadow: '#cb9a73',
    blush: '#da806f',
    hair: '#4b382c',
    hairAccent: '#6a5141',
    hairKind: 'side-part',
    glasses: 'rect',
    topColor: '#597392',
    topTrim: '#445b77',
    innerColor: '#f7fafc',
    topStyle: 'collared',
    pantsColor: '#3d4654',
    shoeColor: '#73533d',
  },
  emma: {
    skin: '#f7d8c2',
    skinShadow: '#e1b79b',
    blush: '#e99082',
    hair: '#8d5334',
    hairAccent: '#ad6b47',
    hairKind: 'bun',
    topColor: '#c1735c',
    topTrim: '#a35b46',
    innerColor: '#fbf5ee',
    topStyle: 'sweater',
    pantsColor: '#4c627a',
    shoeColor: '#f3ede2',
  },
  leo: {
    skin: '#d69c73',
    skinShadow: '#bb7e55',
    blush: '#ca6d5d',
    hair: '#252e3a',
    hairAccent: '#414f61',
    hairKind: 'tousled',
    topColor: '#577461',
    topTrim: '#425b4b',
    innerColor: '#f6f1e7',
    topStyle: 'overshirt',
    pantsColor: '#84725e',
    shoeColor: '#3a4654',
  },
  maya: {
    skin: '#bd7f58',
    skinShadow: '#9e623e',
    blush: '#ad5548',
    hair: '#28201f',
    hairAccent: '#473a38',
    hairKind: 'long-waves',
    glasses: 'round',
    topColor: '#7c6685',
    topTrim: '#614d69',
    innerColor: '#faf5f8',
    topStyle: 'cardigan',
    pantsColor: '#3f4b5e',
    shoeColor: '#c4874b',
  },
  dan: {
    skin: '#8e593d',
    skinShadow: '#6f422a',
    blush: '#884139',
    hair: '#201b1a',
    hairAccent: '#3b3331',
    hairKind: 'crop',
    stubble: true,
    topColor: '#857766',
    topTrim: '#6b5e4f',
    innerColor: '#edf2f7',
    topStyle: 'overshirt',
    pantsColor: '#485548',
    shoeColor: '#d9d0c1',
  },
};

type SpotHandKind =
  | 'relaxed'
  | 'wave'
  | 'open-palm'
  | 'point'
  | 'chin'
  | 'ear-cup'
  | 'heart'
  | 'apology-up'
  | 'coffee-to-go'
  | 'offer-cup'
  | 'none';

interface SpotArmSpec {
  cx: number;
  cy: number;
  hx: number;
  hy: number;
  hand?: SpotHandKind;
  waveRays?: boolean;
  waveRaysLeft?: boolean;
}

type SpotExpression =
  | 'warm-smile'
  | 'big-joy'
  | 'happy-open'
  | 'engaged-nod'
  | 'calm-think'
  | 'polite-listen'
  | 'speaking'
  | 'apologetic'
  | 'grateful';

interface SpotFigureProps {
  actor: AvatarKey;
  x: number;
  groundY?: number;
  facing?: 1 | -1;
  scale?: number;
  lean?: number;
  headTilt?: number;
  headTurnBack?: boolean;
  stride?: boolean;
  seated?: boolean;
  chair?: boolean;
  expression?: SpotExpression;
  nearArm?: SpotArmSpec;
  farArm?: SpotArmSpec;
  shoulderBag?: boolean;
  overrideTopStyle?: SpotCastAppearance['topStyle'];
  overrideTopColor?: string;
}

const WoodenCafeChair: React.FC<{ x?: number; y?: number; facing?: 1 | -1 }> = ({
  x = 0,
  y = 0,
  facing = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${facing}, 1)`}>
    {/* Backrest posts & curved slat */}
    <path
      d="M -16 -36 L -19 -78 M -6 -36 L -9 -76"
      stroke={INK}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M -21 -76 Q -14 -80 -7 -75 L -6 -63 Q -13 -67 -20 -63 Z"
      fill="#c99663"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    {/* Chair legs */}
    <path
      d="M -14 -34 L -18 0 M 11 -34 L 15 0 M -7 -34 L -9 -2 M 5 -34 L 7 -2"
      stroke={INK}
      strokeWidth="2.1"
      strokeLinecap="round"
    />
    {/* Warm wood seat + soft cushion */}
    <rect
      x="-18"
      y="-38"
      width="33"
      height="5.5"
      rx="2.6"
      fill="#b88452"
      stroke={INK}
      strokeWidth="1.6"
    />
    <rect
      x="-16"
      y="-41.5"
      width="29"
      height="4"
      rx="2"
      fill="#f4ede1"
      stroke={INK}
      strokeWidth="1.3"
    />
  </g>
);

const SpotArmSvg: React.FC<{
  sx: number;
  sy: number;
  spec: SpotArmSpec;
  sleeveColor: string;
  skinColor: string;
}> = ({ sx, sy, spec, sleeveColor, skinColor }) => {
  const { cx, cy, hx, hy, hand = 'relaxed', waveRays = false } = spec;
  const d = `M ${sx} ${sy} Q ${cx} ${cy} ${hx} ${hy}`;

  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={INK}
        strokeWidth="9.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={d}
        fill="none"
        stroke={sleeveColor}
        strokeWidth="6.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {hand === 'relaxed' && (
        <circle
          cx={hx}
          cy={hy}
          r="4.3"
          fill={skinColor}
          stroke={INK}
          strokeWidth="1.55"
        />
      )}

      {hand === 'wave' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <circle cx="0" cy="0" r="4.5" fill={skinColor} stroke={INK} strokeWidth="1.55" />
          <path
            d="M -3 -3 L -4.5 -8.5 M -0.5 -4 L -0.5 -9.5 M 2.2 -3.5 L 3.8 -8.8 M 4 -1 L 7.2 -4.5"
            stroke={skinColor}
            strokeWidth="2.7"
            strokeLinecap="round"
          />
          <path
            d="M -3 -3 L -4.5 -8.5 M -0.5 -4 L -0.5 -9.5 M 2.2 -3.5 L 3.8 -8.8 M 4 -1 L 7.2 -4.5"
            stroke={INK}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {waveRays && (
            <path
              d="M 8 -10 Q 12 -6 10 -1 M 11 -13 Q 16 -7 14 0"
              fill="none"
              stroke="#e5a23c"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          )}
          {spec.waveRaysLeft && (
            <path
              d="M -8 -10 Q -12 -6 -10 -1 M -11 -13 Q -16 -7 -14 0"
              fill="none"
              stroke="#e5a23c"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          )}
        </g>
      )}

      {hand === 'open-palm' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <ellipse
            cx="2.5"
            cy="-0.8"
            rx="5.4"
            ry="3.6"
            transform="rotate(-12)"
            fill={skinColor}
            stroke={INK}
            strokeWidth="1.5"
          />
          <path
            d="M 0 -2.8 L 3.5 -5.8 M 5.5 -1.8 L 9.2 -2.6"
            stroke={INK}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      )}

      {hand === 'point' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <circle cx="0" cy="0" r="4.1" fill={skinColor} stroke={INK} strokeWidth="1.5" />
          <line
            x1="2.5"
            y1="-0.8"
            x2="10.8"
            y2="-2.2"
            stroke={INK}
            strokeWidth="4.1"
            strokeLinecap="round"
          />
          <line
            x1="2.5"
            y1="-0.8"
            x2="10.8"
            y2="-2.2"
            stroke={skinColor}
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </g>
      )}

      {hand === 'chin' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <circle cx="0" cy="0" r="4.0" fill={skinColor} stroke={INK} strokeWidth="1.5" />
          <line
            x1="-0.5"
            y1="-2.5"
            x2="-1.5"
            y2="-8.2"
            stroke={INK}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <line
            x1="-0.5"
            y1="-2.5"
            x2="-1.5"
            y2="-8.2"
            stroke={skinColor}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>
      )}

      {hand === 'ear-cup' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <path
            d="M -2.5 -5.5 C -6.8 -3.5 -6.8 3.5 -2.5 5.5"
            fill="none"
            stroke={INK}
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <path
            d="M -2.5 -5.5 C -6.8 -3.5 -6.8 3.5 -2.5 5.5"
            fill="none"
            stroke={skinColor}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M -9.5 -7.5 C -13.5 -3.5 -13.5 3.5 -9.5 7.5"
            fill="none"
            stroke="#e5a23c"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </g>
      )}

      {hand === 'heart' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <ellipse
            cx="0"
            cy="0"
            rx="4.8"
            ry="3.6"
            fill={skinColor}
            stroke={INK}
            strokeWidth="1.5"
          />
        </g>
      )}

      {hand === 'apology-up' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <ellipse
            cx="0"
            cy="-1"
            rx="4.4"
            ry="5.2"
            fill={skinColor}
            stroke={INK}
            strokeWidth="1.55"
          />
          <path
            d="M -2.2 -4.5 L -2.8 -8.2 M 0 -5.2 L 0 -9.0 M 2.2 -4.5 L 2.8 -8.2"
            stroke={INK}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      )}

      {hand === 'coffee-to-go' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <path
            d="M 4 -15 Q 2 -20 5 -24 M 8 -14 Q 6 -19 9 -23"
            fill="none"
            stroke={INK}
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 0 -9 H 12 L 10.4 7 H 1.6 Z"
            fill="#faf6ee"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M 0.8 -3 H 11.2 L 10.7 2.5 H 1.3 Z" fill="#c9935b" />
          <rect
            x="-1.2"
            y="-12"
            width="14.4"
            height="3.2"
            rx="1.4"
            fill="#ffffff"
            stroke={INK}
            strokeWidth="1.4"
          />
          <circle cx="0" cy="0" r="4.0" fill={skinColor} stroke={INK} strokeWidth="1.5" />
        </g>
      )}

      {hand === 'offer-cup' && (
        <g transform={`translate(${hx}, ${hy})`}>
          <path
            d="M 4 -14 Q 2 -19 5 -23 M 9 -13 Q 7 -18 10 -22"
            fill="none"
            stroke={INK}
            strokeOpacity="0.45"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 1 -8 H 14 L 12.6 5.5 C 12.2 7.5 2.8 7.5 2.4 5.5 Z"
            fill="#f7efe2"
            stroke={INK}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M 13.5 -5.5 C 17.5 -5.5 17.5 2.5 13 2.5"
            fill="none"
            stroke={INK}
            strokeWidth="1.55"
          />
          <path d="M 2 -2.5 H 13" stroke="#d9825b" strokeWidth="2.2" />
          <circle cx="0" cy="0.5" r="4.1" fill={skinColor} stroke={INK} strokeWidth="1.5" />
        </g>
      )}
    </g>
  );
};

const SpotFigure: React.FC<SpotFigureProps> = ({
  actor,
  x,
  groundY = 186,
  facing = 1,
  scale = 1,
  lean = 0,
  headTilt = 0,
  headTurnBack = false,
  stride = false,
  seated = false,
  chair = false,
  expression = 'warm-smile',
  nearArm = { cx: -21, cy: -66, hx: -17, hy: -44, hand: 'relaxed' },
  farArm = { cx: 19, cy: -66, hx: 22, hy: -48, hand: 'relaxed' },
  shoulderBag = false,
  overrideTopStyle,
  overrideTopColor,
}) => {
  const a = SPOT_ACTORS[actor];
  const topStyle = overrideTopStyle ?? a.topStyle;
  const topColor = overrideTopColor ?? a.topColor;
  const bodyShiftY = seated ? 10 : 0;
  const nearShoulderY = -89 + bodyShiftY;
  const farShoulderY = -90 + bodyShiftY;

  return (
    <g transform={`translate(${x}, ${groundY}) scale(${facing * scale}, ${scale})`}>
      {seated && chair && <WoodenCafeChair x={-2} y={0} facing={1} />}

      {/* Legs & Shoes */}
      {seated ? (
        <g>
          {/* Far seated leg */}
          <path
            d="M 2 -40 L 22 -38 L 22 -6"
            fill="none"
            stroke={INK}
            strokeWidth="11.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 2 -40 L 22 -38 L 22 -6"
            fill="none"
            stroke={a.pantsColor}
            strokeWidth="8.0"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 18 -6 H 30 C 31.5 -6 32 -1 29 0 H 17 Z"
            fill={a.shoeColor}
            stroke={INK}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          {/* Near seated leg */}
          <path
            d="M -4 -39 L 17 -36 L 17 -5"
            fill="none"
            stroke={INK}
            strokeWidth="11.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M -4 -39 L 17 -36 L 17 -5"
            fill="none"
            stroke={a.pantsColor}
            strokeWidth="8.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 13 -5 H 26 C 27.5 -5 28 0 25 0 H 12 Z"
            fill={a.shoeColor}
            stroke={INK}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </g>
      ) : stride ? (
        <g>
          {/* Back leg in gentle walk */}
          <path
            d="M -4 -50 L -11 -26 L -15 -6"
            fill="none"
            stroke={INK}
            strokeWidth="11.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M -4 -50 L -11 -26 L -15 -6"
            fill="none"
            stroke={a.pantsColor}
            strokeWidth="8.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M -19 -6 H -7 C -5.5 -6 -5 -1 -8 0 H -19 Z"
            fill={a.shoeColor}
            stroke={INK}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          {/* Front stepping leg */}
          <path
            d="M 4 -50 L 9 -26 L 12 -6"
            fill="none"
            stroke={INK}
            strokeWidth="11.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 4 -50 L 9 -26 L 12 -6"
            fill="none"
            stroke={a.pantsColor}
            strokeWidth="8.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 8 -6 H 21 C 22.8 -6 23 -1 20 0 H 8 Z"
            fill={a.shoeColor}
            stroke={INK}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </g>
      ) : (
        <g>
          {/* Far standing leg */}
          <path
            d="M 5 -50 L 6 -6"
            fill="none"
            stroke={INK}
            strokeWidth="11.4"
            strokeLinecap="round"
          />
          <path
            d="M 5 -50 L 6 -6"
            fill="none"
            stroke={a.pantsColor}
            strokeWidth="8.2"
            strokeLinecap="round"
          />
          <path
            d="M 2 -6 H 15 C 16.5 -6 17 -1 14 0 H 2 Z"
            fill={a.shoeColor}
            stroke={INK}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          {/* Near standing leg */}
          <path
            d="M -6 -50 L -6 -6"
            fill="none"
            stroke={INK}
            strokeWidth="11.6"
            strokeLinecap="round"
          />
          <path
            d="M -6 -50 L -6 -6"
            fill="none"
            stroke={a.pantsColor}
            strokeWidth="8.4"
            strokeLinecap="round"
          />
          <path
            d="M -10 -6 H 3 C 4.5 -6 5 -1 2 0 H -10 Z"
            fill={a.shoeColor}
            stroke={INK}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Upper body group with natural waist lean */}
      <g transform={`translate(0, ${-48 + bodyShiftY}) rotate(${lean}) translate(0, ${48 - bodyShiftY})`}>
        {/* Far arm behind torso */}
        <SpotArmSvg
          sx={10}
          sy={farShoulderY}
          spec={farArm}
          sleeveColor={topColor}
          skinColor={a.skin}
        />

        {/* Shoulder tote bag behind/at hip if enabled */}
        {shoulderBag && (
          <path
            d={`M -19 ${-58 + bodyShiftY} H -3 L -1 ${-34 + bodyShiftY} C -1 ${-31 + bodyShiftY} -20 ${-31 + bodyShiftY} -21 ${-34 + bodyShiftY} Z`}
            fill="#d7ae7e"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        )}

        {/* Sculpted Editorial Torso */}
        <g transform={`translate(0, ${bodyShiftY})`}>
          <path
            d="M -17 -91 C -11 -97 9 -97 15 -91 L 18 -47 Q 0 -43 -19 -47 Z"
            fill={topColor}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          {topStyle === 'overshirt' && (
            <>
              <path
                d="M -4 -95 Q 2 -88 8 -95 L 9 -46 L -5 -46 Z"
                fill={a.innerColor}
                stroke={INK}
                strokeWidth="1.4"
              />
              <path
                d="M -4 -95 L -10 -86 L -5 -83 Z M 8 -95 L 13 -86 L 8 -83 Z"
                fill={a.topTrim}
                stroke={INK}
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            </>
          )}

          {topStyle === 'jacket' && (
            <>
              <path
                d="M -4 -95 Q 2 -88 8 -95 L 9 -46 L -5 -46 Z"
                fill={a.innerColor}
                stroke={INK}
                strokeWidth="1.4"
              />
              <path
                d="M -5 -95 L -12 -82 L -4 -74 M 8 -95 L 14 -82 L 8 -74"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <rect
                x="-14"
                y="-66"
                width="7"
                height="7.5"
                rx="1.4"
                fill={a.topTrim}
                stroke={INK}
                strokeWidth="1.25"
              />
            </>
          )}

          {topStyle === 'collared' && (
            <>
              <polygon
                points="-4,-95 8,-95 2,-82"
                fill={a.innerColor}
                stroke={INK}
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <line x1="2" y1="-82" x2="2" y2="-46" stroke={INK} strokeWidth="1.3" strokeOpacity="0.45" />
            </>
          )}

          {topStyle === 'cardigan' && (
            <path
              d="M -5 -95 Q 2 -85 9 -95 L 5 -46 L -1 -46 Z"
              fill={a.innerColor}
              stroke={INK}
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          )}

          {topStyle === 'sweater' && (
            <>
              <path
                d="M -6 -95 Q 2 -88 9 -95 Q 2 -85 -6 -95 Z"
                fill={a.topTrim}
                stroke={INK}
                strokeWidth="1.35"
              />
              <path
                d="M -16 -68 H 16 M -17 -57 H 17"
                stroke={a.innerColor}
                strokeWidth="2.2"
                strokeOpacity="0.42"
              />
            </>
          )}

          {topStyle === 'apron' && (
            <>
              <path
                d="M -10 -82 H 12 L 14 -46 H -12 Z"
                fill="#faf5ec"
                stroke={INK}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M -6 -82 L -5 -94 M 8 -82 L 7 -94"
                stroke={INK}
                strokeWidth="2.0"
                strokeLinecap="round"
              />
            </>
          )}

          {shoulderBag && (
            <path
              d="M -10 -94 C -13 -80 -14 -68 -16 -56"
              fill="none"
              stroke="#5b4636"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
        </g>

        {/* Head, Neck & Hair with independent headTilt & optional turn-back */}
        <g
          transform={`translate(0, ${-98 + bodyShiftY}) scale(${headTurnBack ? -1 : 1}, 1) rotate(${headTilt}) translate(0, ${98 - bodyShiftY})`}
        >
          <g transform={`translate(0, ${bodyShiftY})`}>
            {/* Back Hair */}
            {a.hairKind === 'bun' && (
              <g>
                <circle cx="-11" cy="-133" r="7.2" fill={a.hair} stroke={INK} strokeWidth="1.6" />
                <path
                  d="M -7 -128 Q -11 -132 -15 -127"
                  fill="none"
                  stroke="#c9735b"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </g>
            )}
            {a.hairKind === 'bob' && (
              <path
                d="M -14 -122 C -18 -111 -16 -100 -9 -98 L 11 -98 C 16 -101 16 -111 14 -120 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            )}
            {a.hairKind === 'long-waves' && (
              <path
                d="M -14 -122 C -20 -110 -18 -96 -20 -86 C -13 -83 -4 -84 11 -86 C 16 -96 16 -109 14 -120 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            )}
            {a.hairKind === 'curls' && (
              <g fill={a.hair} stroke={INK} strokeWidth="1.55">
                <circle cx="-12.5" cy="-124" r="6.8" />
                <circle cx="-14" cy="-115" r="6.4" />
                <circle cx="-11" cy="-106" r="5.8" />
                <circle cx="10.5" cy="-124" r="6.2" />
              </g>
            )}

            {/* Neck & Chin Shadow */}
            <path
              d="M -4.2 -103 L -4.6 -93 Q 1.2 -89.5 6.0 -93 L 5.2 -103 Z"
              fill={a.skin}
              stroke={INK}
              strokeWidth="1.55"
              strokeLinejoin="round"
            />
            <path d="M -4.0 -101 Q 1.0 -96.5 5.0 -101 Z" fill={a.skinShadow} />

            {/* Outer Ear */}
            <ellipse
              cx="-12.2"
              cy="-113.5"
              rx="3.4"
              ry="4.4"
              fill={a.skin}
              stroke={INK}
              strokeWidth="1.55"
            />

            {/* Sculpted 3/4 Head */}
            <path
              d="M -12 -120 C -12.8 -131 -4 -134.5 3.5 -133.8 C 11.5 -133 15.2 -126 15.2 -116 C 15.2 -106 11 -99.5 2.4 -99 C -6.2 -99 -12 -104.5 -12 -113.5 Z"
              fill={a.skin}
              stroke={INK}
              strokeWidth="1.65"
              strokeLinejoin="round"
            />

            {/* Subtle Stubble on Dan */}
            {a.stubble && (
              <path
                d="M -11 -109 C -10 -102 -4 -99.4 2.5 -99.4 C 9.5 -99.4 13.8 -103 14.5 -109 C 11.5 -103.8 7.5 -101.8 2.5 -101.8 C -3.5 -101.8 -8.5 -104 -11 -109 Z"
                fill={a.hair}
                opacity="0.16"
              />
            )}

            {/* Cheek Blush */}
            <ellipse cx="-4.2" cy="-110.5" rx="2.9" ry="1.6" fill={a.blush} opacity="0.27" />
            <ellipse cx="10.4" cy="-110.8" rx="2.6" ry="1.5" fill={a.blush} opacity="0.27" />

            {/* Nose */}
            <path
              d="M 3.6 -116.2 Q 6.6 -113.2 3.6 -111.6"
              fill="none"
              stroke={INK}
              strokeWidth="1.45"
              strokeLinecap="round"
            />

            {/* Eyes */}
            {expression === 'big-joy' || expression === 'grateful' ? (
              <g fill="none" stroke={INK} strokeWidth="1.75" strokeLinecap="round">
                <path d="M -4.2 -115.2 Q -1.5 -118.4 1.0 -115.2" />
                <path d="M 5.6 -115.2 Q 8.2 -118.4 10.6 -115.2" />
              </g>
            ) : (
              <g>
                <ellipse
                  cx="-1.5"
                  cy={expression === 'calm-think' ? -117.2 : -115.8}
                  rx="1.65"
                  ry="2.1"
                  fill={INK}
                />
                <circle
                  cx={expression === 'calm-think' ? -1.0 : -2.0}
                  cy={expression === 'calm-think' ? -118.0 : -116.5}
                  r="0.65"
                  fill="#ffffff"
                />
                <ellipse
                  cx="8.0"
                  cy={expression === 'calm-think' ? -117.2 : -115.8}
                  rx="1.65"
                  ry="2.1"
                  fill={INK}
                />
                <circle
                  cx={expression === 'calm-think' ? 8.5 : 7.5}
                  cy={expression === 'calm-think' ? -118.0 : -116.5}
                  r="0.65"
                  fill="#ffffff"
                />
              </g>
            )}

            {/* Eyebrows */}
            {expression === 'apologetic' ? (
              <path
                d="M -4.8 -120.2 Q -1.8 -122.4 1.0 -122.2 M 5.6 -122.2 Q 8.4 -122.4 11.0 -120.2"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : expression === 'calm-think' ? (
              <path
                d="M -4.6 -121.4 Q -1.6 -122.6 1.2 -121.6 M 5.4 -122.6 Q 8.4 -124.2 11.0 -122.0"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M -4.6 -121.0 Q -1.6 -122.8 1.2 -121.4 M 5.4 -121.4 Q 8.2 -122.8 10.8 -121.0"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}

            {/* Glasses */}
            {a.glasses === 'rect' && (
              <g fill="#ffffff" fillOpacity="0.2" stroke={INK} strokeWidth="1.25">
                <rect x="-5.4" y="-119.0" width="7.2" height="6.0" rx="2.2" />
                <rect x="4.4" y="-119.0" width="7.0" height="6.0" rx="2.2" />
                <line x1="1.8" y1="-116.2" x2="4.4" y2="-116.2" fill="none" />
                <line x1="-11.2" y1="-116.0" x2="-5.4" y2="-116.0" fill="none" />
              </g>
            )}
            {a.glasses === 'round' && (
              <g fill="#ffffff" fillOpacity="0.2" stroke={INK} strokeWidth="1.25">
                <circle cx="-1.6" cy="-115.8" r="3.5" />
                <circle cx="8.0" cy="-115.8" r="3.5" />
                <line x1="1.9" y1="-116.0" x2="4.5" y2="-116.0" fill="none" />
                <line x1="-11.2" y1="-115.8" x2="-5.1" y2="-115.8" fill="none" />
              </g>
            )}

            {/* Mouth */}
            {(expression === 'big-joy' || expression === 'happy-open') && (
              <path
                d="M -0.4 -107.8 Q 3.6 -107.2 7.4 -108.0 Q 6.8 -102.8 3.3 -102.8 Q -0.2 -103.2 -0.4 -107.8 Z"
                fill="#d46a5a"
                stroke={INK}
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
            )}
            {expression === 'speaking' && (
              <ellipse
                cx="3.6"
                cy="-106.2"
                rx="2.7"
                ry="2.0"
                fill="#d46a5a"
                stroke={INK}
                strokeWidth="1.4"
              />
            )}
            {expression === 'apologetic' && (
              <path
                d="M 0.8 -105.5 Q 3.5 -107.4 6.2 -105.5"
                fill="none"
                stroke={INK}
                strokeWidth="1.45"
                strokeLinecap="round"
              />
            )}
            {expression === 'calm-think' && (
              <path
                d="M 0.8 -106.4 Q 3.8 -104.6 6.6 -106.6"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            )}
            {(expression === 'warm-smile' ||
              expression === 'engaged-nod' ||
              expression === 'polite-listen' ||
              expression === 'grateful') && (
              <path
                d="M -0.2 -107.2 Q 3.6 -103.8 7.4 -107.4"
                fill="none"
                stroke={INK}
                strokeWidth="1.55"
                strokeLinecap="round"
              />
            )}

            {/* Front Hair */}
            {a.hairKind === 'wave' && (
              <path
                d="M -12.5 -116 C -14 -128 -5 -135 4.5 -134.5 C 12.5 -134 16.5 -128 15.2 -121 C 11 -125 6 -125 1 -127 C -3 -123 -8 -122 -11 -116 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
            )}
            {a.hairKind === 'tousled' && (
              <path
                d="M -12.5 -116 C -15 -127 -10 -135 -4 -136 L -5 -138.5 L 0 -136.5 C 6 -138 13 -134 15.5 -127 L 17.5 -128.5 L 15 -122 C 11 -125 6 -124 2 -127 C -1 -122 -6 -122 -10.5 -123 L -11 -116 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
            )}
            {(a.hairKind === 'bob' || a.hairKind === 'long-waves') && (
              <g>
                <path
                  d="M -12.5 -117 C -14 -129 -5 -135 4 -134.5 C 12 -134 15.8 -127 15 -121 C 10 -124 6 -126 2 -129 C -2 -123 -7 -122 -11.2 -121 Z"
                  fill={a.hair}
                  stroke={INK}
                  strokeWidth="1.55"
                  strokeLinejoin="round"
                />
                {a.hairKind === 'bob' && (
                  <circle cx="-11.5" cy="-111.5" r="1.2" fill="#eab658" stroke={INK} strokeWidth="0.8" />
                )}
              </g>
            )}
            {a.hairKind === 'bun' && (
              <path
                d="M -12.5 -116 C -14 -129 -5 -135 4 -134.5 C 11.5 -134 15.2 -127 15 -122 C 9.5 -125.5 3 -126 -2.5 -124 C -7 -122.5 -9.5 -119.5 -11 -115 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
            )}
            {a.hairKind === 'curls' && (
              <path
                d="M -12.5 -118 C -14 -128 -8 -135 -1 -134.5 C 4 -137.5 10 -136 13 -131 C 16.8 -129.5 17 -123 14 -121 C 10 -124 6 -123 3 -125.5 C -1 -122.5 -6 -122.5 -10.5 -120 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
            )}
            {a.hairKind === 'side-part' && (
              <path
                d="M -12.5 -115 C -14 -128 -6 -135 3.5 -134.5 C 11.5 -134 15.2 -128 15 -122.5 C 8.5 -126.5 0 -127 -6.5 -125 L -9.5 -129 C -10.2 -124 -10.5 -119 -11 -114.5 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
            )}
            {a.hairKind === 'crop' && (
              <path
                d="M -12.2 -118 C -12.8 -129 -5 -134.5 3.5 -134.2 C 11.5 -133.8 15 -129 14.8 -122.5 C 10.5 -126 4 -126.5 -2 -126 C -7 -125.5 -10 -122.5 -11.2 -118 Z"
                fill={a.hair}
                stroke={INK}
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
            )}
          </g>
        </g>

        {/* Near arm in front of torso */}
        <SpotArmSvg
          sx={-13}
          sy={nearShoulderY}
          spec={nearArm}
          sleeveColor={topColor}
          skinColor={a.skin}
        />
      </g>
    </g>
  );
};

/* Front-facing connector figure used for the middle friend in group-intro-three */
const FrontIntroducerFigure: React.FC<{ x: number; groundY: number; scale?: number }> = ({
  x,
  groundY,
  scale = 0.95,
}) => {
  const a = SPOT_ACTORS.leo;
  return (
    <g transform={`translate(${x}, ${groundY}) scale(${scale})`}>
      {/* Standing legs */}
      <path d="M -7 -50 L -8 -6 M 7 -50 L 8 -6" stroke={INK} strokeWidth="11.2" strokeLinecap="round" />
      <path d="M -7 -50 L -8 -6 M 7 -50 L 8 -6" stroke={a.pantsColor} strokeWidth="8.0" strokeLinecap="round" />
      <path
        d="M -14 -6 H -3 C -2 -6 -2 0 -4 0 H -15 Z M 3 -6 H 14 C 16 -6 16 0 14 0 H 3 Z"
        fill={a.shoeColor}
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Both open introducing arms */}
      <g transform="scale(-1, 1)">
        <SpotArmSvg
          sx={15}
          sy={-89}
          spec={{ cx: 32, cy: -74, hx: 48, hy: -68, hand: 'open-palm' }}
          sleeveColor={a.topColor}
          skinColor={a.skin}
        />
      </g>
      <SpotArmSvg
        sx={15}
        sy={-89}
        spec={{ cx: 32, cy: -74, hx: 48, hy: -68, hand: 'open-palm' }}
        sleeveColor={a.topColor}
        skinColor={a.skin}
      />
      {/* Symmetrical torso */}
      <path
        d="M -17 -91 C -10 -97 10 -97 17 -91 L 19 -47 Q 0 -43 -19 -47 Z"
        fill={a.topColor}
        stroke={INK}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M -5 -95 Q 0 -88 5 -95 L 6 -46 L -6 -46 Z"
        fill={a.innerColor}
        stroke={INK}
        strokeWidth="1.4"
      />
      {/* Neck & Head */}
      <path
        d="M -4 -103 L -4.5 -93 Q 0 -90 4.5 -93 L 4 -103 Z"
        fill={a.skin}
        stroke={INK}
        strokeWidth="1.5"
      />
      <ellipse cx="-13" cy="-115" rx="2.6" ry="3.6" fill={a.skin} stroke={INK} strokeWidth="1.5" />
      <ellipse cx="13" cy="-115" rx="2.6" ry="3.6" fill={a.skin} stroke={INK} strokeWidth="1.5" />
      <path
        d="M -12.5 -119 C -12.5 -130 -6.5 -134.5 0 -134.5 C 6.5 -134.5 12.5 -130 12.5 -119 C 12.5 -107 7.5 -99.5 0 -99.5 C -7.5 -99.5 -12.5 -107 -12.5 -119 Z"
        fill={a.skin}
        stroke={INK}
        strokeWidth="1.65"
      />
      <ellipse cx="-6.8" cy="-111.5" rx="2.4" ry="1.4" fill={a.blush} opacity="0.26" />
      <ellipse cx="6.8" cy="-111.5" rx="2.4" ry="1.4" fill={a.blush} opacity="0.26" />
      <ellipse cx="-4.6" cy="-116" rx="1.55" ry="1.95" fill={INK} />
      <circle cx="-5.1" cy="-116.7" r="0.6" fill="#ffffff" />
      <ellipse cx="4.6" cy="-116" rx="1.55" ry="1.95" fill={INK} />
      <circle cx="4.1" cy="-116.7" r="0.6" fill="#ffffff" />
      <path
        d="M -7.2 -121 Q -4.6 -122.6 -2.2 -121.3 M 2.2 -121.3 Q 4.6 -122.6 7.2 -121"
        fill="none"
        stroke={INK}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M 0 -116 Q 1.8 -113.2 -0.4 -112"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M -3.8 -107.4 Q 0 -103.8 3.8 -107.4"
        fill="none"
        stroke={INK}
        strokeWidth="1.55"
        strokeLinecap="round"
      />
      <path
        d="M -13 -118 C -14 -129 -8 -136 0 -136 C 8 -136 14 -129 13 -118 C 10 -124 5 -126 0 -127 C -5 -126 -10 -124 -13 -118 Z"
        fill={a.hair}
        stroke={INK}
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
    </g>
  );
};

const RoundCafeTableSpot: React.FC<{ cx?: number; topY?: number; cups?: boolean }> = ({
  cx = 160,
  topY = 135,
  cups = true,
}) => (
  <g>
    {/* Pedestal & base */}
    <line x1={cx} y1={topY + 4} x2={cx} y2={185} stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
    <ellipse cx={cx} cy={185} rx="22" ry="4.5" fill="#8b6b4e" stroke={INK} strokeWidth="1.6" />
    {/* Tabletop */}
    <ellipse cx={cx} cy={topY} rx="42" ry="9.5" fill="#d9ad7c" stroke={INK} strokeWidth="1.7" />
    <ellipse cx={cx} cy={topY - 1.5} rx="38" ry="7.2" fill="#e8c396" />
    {cups && (
      <>
        {/* Left cup */}
        <g transform={`translate(${cx - 18}, ${topY - 8})`}>
          <path
            d="M -5 0 H 5 L 4 8 H -4 Z"
            fill="#faf6ee"
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M 5 1.5 C 7.8 1.5 7.8 6 4.6 6" fill="none" stroke={INK} strokeWidth="1.3" />
          <ellipse cx="0" cy="8" rx="6.5" ry="1.8" fill="#faf6ee" stroke={INK} strokeWidth="1.2" />
        </g>
        {/* Right cup */}
        <g transform={`translate(${cx + 17}, ${topY - 8})`}>
          <path
            d="M -5 0 H 5 L 4 8 H -4 Z"
            fill="#f4e6d8"
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path d="M -5 1.5 C -7.8 1.5 -7.8 6 -4.6 6" fill="none" stroke={INK} strokeWidth="1.3" />
          <ellipse cx="0" cy="8" rx="6.5" ry="1.8" fill="#faf6ee" stroke={INK} strokeWidth="1.2" />
        </g>
      </>
    )}
  </g>
);

const SparkleStar: React.FC<{ x: number; y: number; r?: number; color?: string }> = ({
  x,
  y,
  r = 5.5,
  color = '#eab03c',
}) => (
  <path
    transform={`translate(${x}, ${y})`}
    d={`M 0 ${-r} Q 0 0 ${r} 0 Q 0 0 0 ${r} Q 0 0 ${-r} 0 Q 0 0 0 ${-r} Z`}
    fill={color}
    stroke={INK}
    strokeWidth="1.0"
    strokeLinejoin="round"
  />
);

/* ============================================================================
 * 15 BESPOKE V3 FLOATING EDITORIAL SPOT ILLUSTRATIONS (viewBox 0 0 320 210)
 * ========================================================================== */

function renderBespokeSpotScene(scene: BespokeSpotSceneKey): React.ReactNode {
  switch (scene) {
    case 'hello-wave': {
      return (
        <g>
          <SpotPebbleWash color="#fcebc9" secondaryColor="#fff6e3" variant={0} />
          {/* Soft morning sun & diagonal sunbeams */}
          <g>
            <polygon
              points="252,40 165,150 202,162"
              fill="#ffe49c"
              opacity="0.28"
            />
            <polygon
              points="252,40 112,126 144,144"
              fill="#ffe49c"
              opacity="0.2"
            />
            <circle cx="254" cy="40" r="19" fill="#ffe28a" opacity="0.45" />
            <circle cx="254" cy="40" r="12.5" fill="#ffd25e" stroke={INK} strokeWidth="1.5" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="254"
                y1="23"
                x2="254"
                y2="18"
                stroke="#e29d30"
                strokeWidth="1.8"
                strokeLinecap="round"
                transform={`rotate(${deg} 254 40)`}
              />
            ))}
          </g>
          {/* Subtle sidewalk line & leafy morning sprig */}
          <path
            d="M 52 178 Q 160 181 268 178"
            fill="none"
            stroke={INK}
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <PottedPlant x={48} y={158} s={0.62} pot="#c97d57" />

          {/* Alex passing in the morning with takeaway coffee + warm wave */}
          <SpotFigure
            actor="alex"
            x={102}
            groundY={186}
            facing={1}
            stride
            expression="happy-open"
            farArm={{ cx: 24, cy: -96, hx: 30, hy: -116, hand: 'wave', waveRays: true }}
            nearArm={{ cx: -6, cy: -66, hx: 18, hy: -62, hand: 'coffee-to-go' }}
          />

          {/* Sara waving back warmly */}
          <SpotFigure
            actor="sara"
            x={216}
            groundY={186}
            facing={-1}
            stride
            shoulderBag
            expression="warm-smile"
            farArm={{ cx: 24, cy: -94, hx: 30, hy: -114, hand: 'wave', waveRays: true }}
            nearArm={{ cx: -20, cy: -66, hx: -14, hy: -48, hand: 'relaxed' }}
          />
        </g>
      );
    }

    case 'reunion-smile': {
      return (
        <g>
          <SpotPebbleWash color="#f9e2d8" secondaryColor="#fdf0ea" variant={1} />
          {/* Sidewalk stones & leafy planter */}
          <path
            d="M 54 180 H 92 M 136 181 H 184 M 224 180 H 264"
            stroke={INK}
            strokeOpacity="0.15"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <PottedPlant x={270} y={160} s={0.58} pot="#be7653" />

          {/* Happy recognition burst between the two friends */}
          <g stroke="#e59e38" strokeWidth="2.1" strokeLinecap="round">
            <line x1="160" y1="36" x2="160" y2="26" />
            <line x1="147" y1="41" x2="140" y2="33" />
            <line x1="173" y1="41" x2="180" y2="33" />
          </g>
          <SparkleStar x={160} y={48} r={5} color="#f0b643" />

          {/* Emma lighting up with open arms */}
          <SpotFigure
            actor="emma"
            x={106}
            groundY={186}
            facing={1}
            lean={5}
            stride
            expression="big-joy"
            farArm={{ cx: 24, cy: -96, hx: 38, hy: -96, hand: 'open-palm' }}
            nearArm={{ cx: 0, cy: -76, hx: 32, hy: -76, hand: 'open-palm' }}
          />

          {/* Sam lighting up with big grin & open welcoming arms */}
          <SpotFigure
            actor="sam"
            x={214}
            groundY={186}
            facing={-1}
            lean={5}
            stride
            expression="happy-open"
            farArm={{ cx: 24, cy: -96, hx: 38, hy: -96, hand: 'open-palm' }}
            nearArm={{ cx: 0, cy: -76, hx: 32, hy: -76, hand: 'open-palm' }}
          />
        </g>
      );
    }

    case 'self-intro-handshake': {
      return (
        <g>
          <SpotPebbleWash color="#e1edf9" secondaryColor="#f1f7fd" variant={2} />
          <PottedPlant x={46} y={158} s={0.65} pot="#c67d57" />

          {/* Alex introducing himself with warm wave + handshake */}
          <SpotFigure
            actor="alex"
            x={108}
            groundY={186}
            facing={1}
            lean={2}
            expression="warm-smile"
            farArm={{ cx: 22, cy: -92, hx: 26, hy: -108, hand: 'wave', waveRays: false }}
            nearArm={{ cx: 14, cy: -66, hx: 48, hy: -65, hand: 'none' }}
          />

          {/* Ben shaking hands warmly */}
          <SpotFigure
            actor="ben"
            x={212}
            groundY={186}
            facing={-1}
            lean={2}
            expression="warm-smile"
            farArm={{ cx: 18, cy: -66, hx: 14, hy: -48, hand: 'relaxed' }}
            nearArm={{ cx: 14, cy: -66, hx: 48, hy: -65, hand: 'none' }}
          />

          {/* Warm clasped handshake right at (160, 121) */}
          <g transform="translate(160, 121)">
            <ellipse
              cx="-2"
              cy="0"
              rx="6.2"
              ry="4.5"
              transform="rotate(10)"
              fill={SPOT_ACTORS.alex.skin}
              stroke={INK}
              strokeWidth="1.55"
            />
            <ellipse
              cx="2.5"
              cy="0.5"
              rx="5.8"
              ry="4.3"
              transform="rotate(-12)"
              fill={SPOT_ACTORS.ben.skin}
              stroke={INK}
              strokeWidth="1.55"
            />
            <path
              d="M -3 -3.2 Q 1 -5.2 4.5 -2.5 M -2 2.2 L 3 2.8"
              fill="none"
              stroke={INK}
              strokeWidth="1.35"
              strokeLinecap="round"
            />
          </g>
        </g>
      );
    }

    case 'group-intro-three': {
      return (
        <g>
          <SpotPebbleWash
            color="#dff0ea"
            secondaryColor="#eff8f5"
            variant={3}
            groundShadowRx={124}
          />
          {/* Subtle connecting smile arc on floor */}
          <path
            d="M 86 188 Q 160 196 234 188"
            fill="none"
            stroke={INK}
            strokeOpacity="0.16"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* Middle friend (Leo) standing slightly back in a triangle, open palms introducing A to B */}
          <FrontIntroducerFigure x={160} groundY={176} scale={0.94} />

          {/* Person A (Sara) on left */}
          <SpotFigure
            actor="sara"
            x={68}
            groundY={187}
            facing={1}
            scale={0.95}
            expression="warm-smile"
            farArm={{ cx: 20, cy: -86, hx: 28, hy: -98, hand: 'wave', waveRays: false }}
            nearArm={{ cx: -18, cy: -66, hx: -14, hy: -46, hand: 'relaxed' }}
          />

          {/* Person B (Ben) on right */}
          <SpotFigure
            actor="ben"
            x={252}
            groundY={187}
            facing={-1}
            scale={0.95}
            expression="warm-smile"
            farArm={{ cx: 20, cy: -74, hx: 30, hy: -72, hand: 'open-palm' }}
            nearArm={{ cx: -18, cy: -66, hx: -14, hy: -46, hand: 'relaxed' }}
          />
        </g>
      );
    }

    case 'listening-nod': {
      return (
        <g>
          <SpotPebbleWash color="#eae6f8" secondaryColor="#f5f3fc" variant={0} />

          {/* Wordless story speech cloud above Maya */}
          <g transform="translate(188, 38)">
            <rect
              x="0"
              y="0"
              width="48"
              height="26"
              rx="12"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.45"
            />
            <polygon
              points="26,25 33,33 36,25"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <line x1="27" y1="25" x2="35" y2="25" stroke="#ffffff" strokeWidth="2.2" />
            <path
              d="M 11 10 Q 17 7 23 10 T 37 10 M 11 17 H 29"
              fill="none"
              stroke="#7c6685"
              strokeWidth="2.0"
              strokeLinecap="round"
            />
          </g>

          {/* Engaged listener (Alex) leaning forward, nodding warmly */}
          <SpotFigure
            actor="alex"
            x={94}
            groundY={186}
            facing={1}
            seated
            chair
            lean={7}
            headTilt={6}
            expression="engaged-nod"
            farArm={{ cx: 18, cy: -62, hx: 28, hy: -55, hand: 'relaxed' }}
            nearArm={{ cx: -8, cy: -60, hx: 18, hy: -53, hand: 'open-palm' }}
          />
          {/* Gentle nod motion arcs beside listener's head */}
          <path
            d="M 118 66 Q 123 72 119 79 M 123 68 Q 127 73 124 78"
            fill="none"
            stroke="#6d8b75"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          {/* Speaker (Maya) gesturing warmly across table */}
          <SpotFigure
            actor="maya"
            x={226}
            groundY={186}
            facing={-1}
            seated
            chair
            lean={2}
            expression="speaking"
            farArm={{ cx: 20, cy: -68, hx: 34, hy: -68, hand: 'open-palm' }}
            nearArm={{ cx: -2, cy: -62, hx: 26, hy: -60, hand: 'open-palm' }}
          />

          {/* Small round table between them */}
          <RoundCafeTableSpot cx={160} topY={137} cups />
        </g>
      );
    }

    case 'thinking-pause': {
      return (
        <g>
          <SpotPebbleWash color="#e5edf8" secondaryColor="#f4f8fd" variant={1} groundShadowRx={86} />
          <PottedPlant x={66} y={160} s={0.62} pot="#c77e58" />

          {/* Calm, unhurried thought cloud (zero stress, zero text) */}
          <circle cx="176" cy="64" r="3.4" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
          <circle cx="188" cy="54" r="5.2" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
          <g transform="translate(232, 42)">
            <path
              d="M -28 12 H 28 C 36 12 39 2 31 -3 C 30 -13 18 -16 11 -10 C 6 -20 -10 -20 -15 -9 C -24 -11 -32 -4 -30 4 C -36 5 -35 12 -28 12 Z"
              fill="#ffffff"
              stroke={INK}
              strokeWidth="1.55"
              strokeLinejoin="round"
            />
            <circle cx="-13" cy="-1" r="5" fill="#f6cf65" stroke={INK} strokeWidth="1.2" />
            <rect
              x="-2"
              y="-6"
              width="9.5"
              height="9.5"
              rx="2.4"
              fill="#92c3e8"
              stroke={INK}
              strokeWidth="1.2"
            />
            <polygon
              points="18,-6 24,4 12,4"
              fill="#84b895"
              stroke={INK}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>

          {/* Sam with calm upward gaze & finger near chin */}
          <SpotFigure
            actor="sam"
            x={138}
            groundY={187}
            facing={1}
            scale={1.06}
            headTilt={-4}
            expression="calm-think"
            farArm={{ cx: 18, cy: -68, hx: 16, hy: -48, hand: 'relaxed' }}
            nearArm={{ cx: -8, cy: -72, hx: 6, hy: -96, hand: 'chin' }}
          />
        </g>
      );
    }

    case 'pardon-lean-in': {
      return (
        <g>
          <SpotPebbleWash color="#f8ead6" secondaryColor="#fdf5ea" variant={2} />

          {/* Noisy café cues: floating warm pendant lamp + ambient chatter/clink ripples */}
          <g>
            <polygon points="140,42 172,42 204,136 108,136" fill="#ffe89e" opacity="0.22" />
            <ellipse cx="156" cy="20" rx="6" ry="2" fill={INK} opacity="0.28" />
            <line x1="156" y1="20" x2="156" y2="32" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
            <ellipse cx="156" cy="43" rx="17" ry="4.5" fill="#fff3c4" stroke={INK} strokeWidth="1.45" />
            <path
              d="M 138 43 C 140 29 172 29 174 43 Z"
              fill="#d98a4e"
              stroke={INK}
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
          </g>
          <g fill="none" stroke={INK} strokeOpacity="0.2" strokeWidth="1.4" strokeLinecap="round">
            <path d="M 52 66 A 10 10 0 0 1 60 54 M 47 68 A 15 15 0 0 1 59 49" />
            <path d="M 268 62 A 10 10 0 0 0 260 50 M 273 64 A 15 15 0 0 0 261 45" />
          </g>

          {/* Polite listener (Emma) leaning in with hand gently cupped near ear & warm smile */}
          <SpotFigure
            actor="emma"
            x={98}
            groundY={186}
            facing={1}
            lean={9}
            headTilt={4}
            expression="polite-listen"
            farArm={{ cx: 18, cy: -68, hx: 20, hy: -50, hand: 'relaxed' }}
            nearArm={{ cx: -28, cy: -88, hx: -11, hy: -113, hand: 'ear-cup' }}
          />

          {/* Speaker (Dan) talking across small café counter/table */}
          <SpotFigure
            actor="dan"
            x={224}
            groundY={186}
            facing={-1}
            expression="speaking"
            farArm={{ cx: 20, cy: -74, hx: 34, hy: -72, hand: 'open-palm' }}
            nearArm={{ cx: -6, cy: -66, hx: 16, hy: -62, hand: 'coffee-to-go' }}
          />
          {/* Soft speech waves from Dan */}
          <path
            d="M 196 72 A 9 9 0 0 0 196 84 M 190 69 A 14 14 0 0 0 190 87"
            fill="none"
            stroke="#d98a4e"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </g>
      );
    }

    case 'favor-empty-chair': {
      return (
        <g>
          <SpotPebbleWash
            color="#e1f1ee"
            secondaryColor="#eff8f6"
            variant={3}
            groundShadowRx={118}
          />

          {/* Standing person (Alex) politely gesturing toward the empty chair */}
          <SpotFigure
            actor="alex"
            x={64}
            groundY={186}
            facing={1}
            lean={4}
            expression="warm-smile"
            farArm={{ cx: 18, cy: -68, hx: 16, hy: -62, hand: 'coffee-to-go' }}
            nearArm={{ cx: 4, cy: -70, hx: 34, hy: -66, hand: 'point' }}
          />

          {/* Clearly unoccupied wooden café chair in the middle! */}
          <g>
            <ellipse cx="140" cy="186" rx="20" ry="4" fill={INK} opacity="0.09" />
            <WoodenCafeChair x={140} y={186} facing={1} />
            {/* Subtle highlight arc cleanly ABOVE empty chair backrest */}
            <path
              d="M 122 96 Q 136 86 150 96"
              fill="none"
              stroke="#5c9b8e"
              strokeWidth="1.6"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          </g>

          {/* Seated person (Sara) gesturing warmly: "Please, go ahead!" */}
          <SpotFigure
            actor="sara"
            x={248}
            groundY={186}
            facing={-1}
            seated
            chair
            lean={3}
            expression="happy-open"
            farArm={{ cx: 22, cy: -68, hx: 42, hy: -66, hand: 'open-palm' }}
            nearArm={{ cx: 0, cy: -62, hx: 32, hy: -58, hand: 'open-palm' }}
          />

          {/* Café table between empty chair and Sara */}
          <RoundCafeTableSpot cx={194} topY={137} cups={false} />
          {/* Sara's mug & closed notebook on table */}
          <rect
            x="184"
            y="131"
            width="20"
            height="4.5"
            rx="1.5"
            fill="#6d8b75"
            stroke={INK}
            strokeWidth="1.3"
          />
          <g transform="translate(212, 128)">
            <path d="M -4.5 0 H 4.5 L 3.8 7.5 H -3.8 Z" fill="#faf6ee" stroke={INK} strokeWidth="1.35" />
          </g>
        </g>
      );
    }

    case 'offer-carry-box': {
      return (
        <g>
          <SpotPebbleWash color="#f9ebdc" secondaryColor="#fdf5ec" variant={0} groundShadowRx={118} />

          {/* Open doorway frame & angled open wooden door */}
          <g>
            <path
              d="M 218 184 V 36 H 272 V 184"
              fill="#eef4f8"
              fillOpacity="0.65"
              stroke={INK}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Open door leaf */}
            <polygon
              points="272,36 296,46 296,178 272,184"
              fill="#d4a06a"
              stroke={INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <rect
              x="278"
              y="50"
              width="12"
              height="50"
              rx="2"
              fill="none"
              stroke={INK}
              strokeOpacity="0.35"
              strokeWidth="1.2"
            />
            <circle cx="277" cy="113" r="2.5" fill="#f0be49" stroke={INK} strokeWidth="1.2" />
          </g>

          {/* Ben carrying a stacked box toward the door */}
          <SpotFigure
            actor="ben"
            x={108}
            groundY={186}
            facing={1}
            stride
            lean={3}
            expression="warm-smile"
            farArm={{ cx: 22, cy: -70, hx: 36, hy: -68, hand: 'none' }}
            nearArm={{ cx: 6, cy: -64, hx: 28, hy: -58, hand: 'none' }}
          />

          {/* Stacked cardboard boxes held by Ben & reached for by Maya */}
          <g transform="translate(148, 118)">
            {/* Bottom box */}
            <rect
              x="-20"
              y="-4"
              width="38"
              height="24"
              rx="2.5"
              fill="#d5a874"
              stroke={INK}
              strokeWidth="1.65"
            />
            <rect x="-20" y="5" width="38" height="4" fill="#edd8b8" opacity="0.85" />
            {/* Top box */}
            <rect
              x="-16"
              y="-24"
              width="31"
              height="20"
              rx="2.5"
              fill="#dfb684"
              stroke={INK}
              strokeWidth="1.65"
            />
            <rect x="-3" y="-24" width="5" height="20" fill="#f2dfc2" opacity="0.9" />
            {/* Ben's supporting hand under bottom box */}
            <ellipse
              cx="-8"
              cy="19"
              rx="5"
              ry="3.2"
              fill={SPOT_ACTORS.ben.skin}
              stroke={INK}
              strokeWidth="1.45"
            />
          </g>

          {/* Helpful person (Maya) stepping in holding open door & reaching to help with box */}
          <SpotFigure
            actor="maya"
            x={204}
            groundY={186}
            facing={-1}
            lean={4}
            expression="happy-open"
            farArm={{ cx: -22, cy: -76, hx: -40, hy: -73, hand: 'relaxed' }}
            nearArm={{ cx: 18, cy: -74, hx: 40, hy: -72, hand: 'open-palm' }}
          />
        </g>
      );
    }

    case 'choice-coffee-tea': {
      return (
        <g>
          <SpotPebbleWash color="#edf2df" secondaryColor="#f7faef" variant={1} groundShadowRx={114} />

          {/* Barista (Leo) in café apron behind counter */}
          <SpotFigure
            actor="leo"
            x={236}
            groundY={186}
            facing={-1}
            overrideTopStyle="apron"
            expression="warm-smile"
            farArm={{ cx: 22, cy: -74, hx: 42, hy: -70, hand: 'open-palm' }}
            nearArm={{ cx: -14, cy: -68, hx: 8, hy: -56, hand: 'relaxed' }}
          />

          {/* Customer (Emma) choosing happily */}
          <SpotFigure
            actor="emma"
            x={78}
            groundY={186}
            facing={1}
            lean={3}
            expression="happy-open"
            farArm={{ cx: 16, cy: -68, hx: 14, hy: -50, hand: 'relaxed' }}
            nearArm={{ cx: 6, cy: -72, hx: 36, hy: -68, hand: 'point' }}
          />

          {/* Floating warm wood café counter */}
          <g>
            <rect
              x="110"
              y="138"
              width="156"
              height="46"
              rx="8"
              fill="#cfa375"
              stroke={INK}
              strokeWidth="1.7"
            />
            <rect
              x="106"
              y="134"
              width="164"
              height="7"
              rx="3.2"
              fill="#e6be92"
              stroke={INK}
              strokeWidth="1.65"
            />

            {/* Option 1: Steaming Coffee Mug */}
            <g transform="translate(144, 122)">
              <SteamWisps x={0} y={-8} color={INK} />
              <path
                d="M -9 -4 H 9 L 7.5 12 H -7.5 Z"
                fill="#d97b58"
                stroke={INK}
                strokeWidth="1.55"
                strokeLinejoin="round"
              />
              <path d="M 8.5 -1 C 13 -1 13 8 8 8" fill="none" stroke={INK} strokeWidth="1.55" />
              <ellipse cx="0" cy="-4" rx="9" ry="2.4" fill="#6b422b" stroke={INK} strokeWidth="1.3" />
            </g>

            {/* Option 2: Rounded Teapot + Iced Drink with Straw */}
            <g transform="translate(194, 122)">
              {/* Teapot */}
              <path
                d="M -18 3 C -23 2 -25 -3 -22 -6"
                fill="none"
                stroke={INK}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <ellipse
                cx="-6"
                cy="4"
                rx="12.5"
                ry="8.5"
                fill="#6fa397"
                stroke={INK}
                strokeWidth="1.55"
              />
              <path
                d="M 5 0 C 11 0 11 8 5 8"
                fill="none"
                stroke={INK}
                strokeWidth="1.5"
              />
              <ellipse cx="-6" cy="-4.5" rx="6.5" ry="2" fill="#86b8ac" stroke={INK} strokeWidth="1.35" />
              <circle cx="-6" cy="-7" r="2" fill="#faf6ee" stroke={INK} strokeWidth="1.2" />
              {/* Iced drink glass with straw & lemon slice */}
              <path
                d="M 16 -7 H 28 L 26 12 H 18 Z"
                fill="#d9eff8"
                stroke={INK}
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              <path d="M 17.2 -1 H 26.8 L 25.6 11 H 18.4 Z" fill="#efc268" opacity="0.82" />
              <line x1="23" y1="-15" x2="20" y2="8" stroke="#c96452" strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="28" cy="-7" r="4" fill="#ffd966" stroke={INK} strokeWidth="1.25" />
            </g>
          </g>
        </g>
      );
    }

    case 'opinion-table-chat': {
      return (
        <g>
          <SpotPebbleWash color="#e6eef7" secondaryColor="#f5f8fc" variant={2} />

          {/* Two harmonious overlapping speech clouds showing friendly give-and-take */}
          <g transform="translate(106, 32)">
            <rect
              x="0"
              y="0"
              width="52"
              height="26"
              rx="12"
              fill="#dceaf9"
              stroke={INK}
              strokeWidth="1.45"
            />
            <polygon
              points="14,25 10,33 22,25"
              fill="#dceaf9"
              stroke={INK}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <line x1="14" y1="25" x2="21" y2="25" stroke="#dceaf9" strokeWidth="2.2" />
            <circle cx="16" cy="13" r="3.5" fill="#597392" />
            <line x1="25" y1="11" x2="40" y2="11" stroke="#597392" strokeWidth="2" strokeLinecap="round" />
            <line x1="25" y1="16" x2="36" y2="16" stroke="#597392" strokeWidth="2" strokeLinecap="round" />
          </g>

          <g transform="translate(164, 38)">
            <rect
              x="0"
              y="0"
              width="52"
              height="26"
              rx="12"
              fill="#fde6d2"
              stroke={INK}
              strokeWidth="1.45"
            />
            <polygon
              points="38,25 42,33 30,25"
              fill="#fde6d2"
              stroke={INK}
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            <line x1="31" y1="25" x2="38" y2="25" stroke="#fde6d2" strokeWidth="2.2" />
            <polygon points="16,9 20,17 12,17" fill="#c57b52" />
            <line x1="25" y1="11" x2="40" y2="11" stroke="#c57b52" strokeWidth="2" strokeLinecap="round" />
            <line x1="25" y1="16" x2="36" y2="16" stroke="#c57b52" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Sara & Leo chatting comfortably across a round table with open hand gestures */}
          <SpotFigure
            actor="sara"
            x={92}
            groundY={186}
            facing={1}
            seated
            chair
            lean={3}
            expression="warm-smile"
            farArm={{ cx: 20, cy: -66, hx: 34, hy: -64, hand: 'open-palm' }}
            nearArm={{ cx: -4, cy: -60, hx: 22, hy: -56, hand: 'open-palm' }}
          />

          <SpotFigure
            actor="leo"
            x={228}
            groundY={186}
            facing={-1}
            seated
            chair
            lean={3}
            expression="happy-open"
            farArm={{ cx: 20, cy: -66, hx: 34, hy: -64, hand: 'open-palm' }}
            nearArm={{ cx: -4, cy: -60, hx: 22, hy: -56, hand: 'open-palm' }}
          />

          <RoundCafeTableSpot cx={160} topY={137} cups />
        </g>
      );
    }

    case 'thank-you-cup': {
      return (
        <g>
          <SpotPebbleWash color="#fbe7e2" secondaryColor="#fdf3f0" variant={3} />

          {/* Subtle warm appreciation heart above the cup exchange */}
          <path
            d="M 160 56 C 155 49 146 52 148 60 C 150 66 160 72 160 72 C 160 72 170 66 172 60 C 174 52 165 49 160 56 Z"
            fill="#ef8d7c"
            stroke={INK}
            strokeWidth="1.45"
            strokeLinejoin="round"
          />

          {/* Sam handing a warm steaming cup forward */}
          <SpotFigure
            actor="sam"
            x={106}
            groundY={186}
            facing={1}
            lean={3}
            expression="warm-smile"
            farArm={{ cx: 22, cy: -68, hx: 34, hy: -64, hand: 'open-palm' }}
            nearArm={{ cx: 12, cy: -68, hx: 44, hy: -66, hand: 'offer-cup' }}
          />

          {/* Maya smiling with hand over heart in warm gratitude */}
          <SpotFigure
            actor="maya"
            x={210}
            groundY={186}
            facing={-1}
            lean={2}
            headTilt={4}
            expression="grateful"
            farArm={{ cx: 24, cy: -66, hx: 44, hy: -63, hand: 'open-palm' }}
            nearArm={{ cx: -16, cy: -68, hx: 3, hy: -74, hand: 'heart' }}
          />
        </g>
      );
    }

    case 'compliment-smile': {
      return (
        <g>
          <SpotPebbleWash color="#f2e9f7" secondaryColor="#f9f4fc" variant={0} />

          {/* Sara gesturing admiringly toward Emma's stylish jacket & shoulder bag */}
          <SpotFigure
            actor="sara"
            x={98}
            groundY={186}
            facing={1}
            lean={3}
            expression="happy-open"
            farArm={{ cx: 20, cy: -74, hx: 36, hy: -74, hand: 'open-palm' }}
            nearArm={{ cx: 8, cy: -68, hx: 40, hy: -68, hand: 'point' }}
          />

          {/* Emma beaming warmly in structured mustard-terracotta jacket + shoulder bag */}
          <SpotFigure
            actor="emma"
            x={216}
            groundY={186}
            facing={-1}
            shoulderBag
            overrideTopStyle="jacket"
            overrideTopColor="#d2824c"
            expression="big-joy"
            farArm={{ cx: 18, cy: -68, hx: 22, hy: -52, hand: 'relaxed' }}
            nearArm={{ cx: -16, cy: -68, hx: 2, hy: -74, hand: 'heart' }}
          />

          {/* Crisp editorial sparkle stars highlighting the complimented jacket & bag */}
          <SparkleStar x={184} y={96} r={5.5} color="#f0b643" />
          <SparkleStar x={246} y={108} r={5.0} color="#f0b643" />
          <SparkleStar x={244} y={142} r={4.4} color="#e59866" />
        </g>
      );
    }

    case 'excuse-vs-sorry': {
      return (
        <g>
          {/* LEFT MINI-VIGNETTE: "Excuse me" (Before — politely slipping past in a narrow aisle) */}
          <path
            d="M 22 34 C 54 18, 118 18, 144 36 C 158 50, 158 148, 142 172 C 116 194, 48 194, 20 170 C 6 150, 6 52, 22 34 Z"
            fill="#dff0f4"
            opacity="0.55"
          />
          <ellipse cx="82" cy="184" rx="56" ry="6" fill={INK} opacity="0.08" />

          {/* Narrow aisle shelf unit on far left */}
          <g transform="translate(18, 64)">
            <line x1="0" y1="0" x2="0" y2="114" stroke={INK} strokeWidth="2.0" strokeLinecap="round" />
            <line x1="18" y1="6" x2="18" y2="114" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
            {[24, 58, 92].map((sy) => (
              <g key={sy}>
                <line x1="0" y1={sy} x2="20" y2={sy} stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
                <rect
                  x="3"
                  y={sy - 13}
                  width="6"
                  height="12"
                  rx="1.2"
                  fill="#d98762"
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <rect
                  x="10.5"
                  y={sy - 11}
                  width="6"
                  height="10"
                  rx="1.2"
                  fill="#6ea18d"
                  stroke={INK}
                  strokeWidth="1.2"
                />
              </g>
            ))}
          </g>

          {/* Shopper browsing shelf */}
          <SpotFigure
            actor="dan"
            x={64}
            groundY={182}
            facing={-1}
            scale={0.78}
            expression="warm-smile"
            farArm={{ cx: 18, cy: -70, hx: 28, hy: -68, hand: 'relaxed' }}
            nearArm={{ cx: -16, cy: -66, hx: -12, hy: -48, hand: 'relaxed' }}
          />

          {/* Polite passerby raising hand gently before slipping past */}
          <SpotFigure
            actor="emma"
            x={118}
            groundY={184}
            facing={-1}
            scale={0.78}
            lean={4}
            stride
            expression="warm-smile"
            farArm={{ cx: 22, cy: -84, hx: 34, hy: -94, hand: 'apology-up' }}
            nearArm={{ cx: -14, cy: -66, hx: 8, hy: -62, hand: 'open-palm' }}
          />

          {/* Polite curved slip-past floor arrow */}
          <path
            d="M 132 186 Q 94 198 48 186"
            fill="none"
            stroke="#498496"
            strokeWidth="1.7"
            strokeDasharray="3.5 3.5"
            strokeLinecap="round"
          />
          <path
            d="M 52 183 L 46 186 L 51 190"
            fill="none"
            stroke="#498496"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Subtle center divider */}
          <line
            x1="160"
            y1="28"
            x2="160"
            y2="188"
            stroke={INK}
            strokeOpacity="0.18"
            strokeWidth="1.4"
            strokeDasharray="4 5"
            strokeLinecap="round"
          />

          {/* RIGHT MINI-VIGNETTE: "Sorry!" (After — accidental light shoulder bump + apologetic hand up) */}
          <path
            d="M 178 34 C 210 18, 274 18, 300 36 C 314 50, 314 148, 298 172 C 272 194, 204 194, 176 170 C 162 150, 162 52, 178 34 Z"
            fill="#fbe6dc"
            opacity="0.55"
          />
          <ellipse cx="239" cy="184" rx="56" ry="6" fill={INK} opacity="0.08" />

          {/* Leo recoiling slightly from accidental light bump with apologetic hand up */}
          <SpotFigure
            actor="leo"
            x={222}
            groundY={184}
            facing={1}
            scale={0.78}
            lean={-6}
            expression="apologetic"
            farArm={{ cx: 16, cy: -68, hx: 12, hy: -52, hand: 'relaxed' }}
            nearArm={{ cx: -14, cy: -88, hx: 8, hy: -106, hand: 'apology-up' }}
          />

          {/* Sara smiling reassuringly ("No worries!") */}
          <SpotFigure
            actor="sara"
            x={255}
            groundY={184}
            facing={-1}
            scale={0.78}
            lean={-5}
            expression="warm-smile"
            farArm={{ cx: 18, cy: -74, hx: 26, hy: -76, hand: 'open-palm' }}
            nearArm={{ cx: -16, cy: -66, hx: -12, hy: -48, hand: 'relaxed' }}
          />

          {/* Accidental shoulder-bump burst right between their shoulders */}
          <g transform="translate(238.5, 110)">
            <polygon
              points="0,-9.5 2.5,-2.5 9.5,-3 3.5,1.5 6,8.5 0,4 -6,8.5 -3.5,1.5 -9.5,-3 -2.5,-2.5"
              fill="#f3a847"
              stroke={INK}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M -9 -9 L -14 -14 M 9 -9 L 14 -14 M 0 -12 L 0 -17"
              stroke="#d96b52"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </g>
        </g>
      );
    }

    case 'goodbye-doorway-wave': {
      return (
        <g>
          <SpotPebbleWash color="#fcedd8" secondaryColor="#fdf6eb" variant={1} groundShadowRx={118} />

          {/* Warm sunlit open arched doorway on the left */}
          <g>
            <path
              d="M 52 184 V 66 A 30 30 0 0 1 112 66 V 184 Z"
              fill="#ffe9ba"
              stroke={INK}
              strokeWidth="1.75"
            />
            {/* Open door leaf inside doorway */}
            <polygon
              points="52,66 72,74 72,178 52,184"
              fill="#c88d58"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="67" cy="126" r="2.2" fill="#f2c14e" stroke={INK} strokeWidth="1.1" />
            {/* Warm threshold light spill */}
            <polygon points="52,184 112,184 148,192 68,192" fill="#ffe5a3" opacity="0.45" />
          </g>

          <PottedPlant x={42} y={160} s={0.58} pot="#c67953" />
          <ParkTree x={278} y={142} s={0.58} foliage="#86b581" shade="#6c9b67" />

          {/* Alex standing warmly at the open doorway waving goodbye */}
          <SpotFigure
            actor="alex"
            x={96}
            groundY={186}
            facing={1}
            expression="warm-smile"
            farArm={{ cx: 24, cy: -94, hx: 30, hy: -114, hand: 'wave', waveRays: true }}
            nearArm={{ cx: -18, cy: -66, hx: -14, hy: -48, hand: 'relaxed' }}
          />

          {/* Maya heading off rightward with bag slung over shoulder, turning back & waving warmly! */}
          <SpotFigure
            actor="maya"
            x={216}
            groundY={186}
            facing={1}
            stride
            headTurnBack
            shoulderBag
            expression="happy-open"
            farArm={{ cx: 20, cy: -66, hx: 22, hy: -48, hand: 'relaxed' }}
            nearArm={{ cx: -26, cy: -94, hx: -34, hy: -114, hand: 'wave', waveRaysLeft: true }}
          />
        </g>
      );
    }

    case 'personality-trip-plan': {
      return (
        <g>
          <SpotPebbleWash color="#e7effb" secondaryColor="#f6f9fe" variant={2} groundShadowRx={118} />

          {/* Organized Ben beside his neatly packed carry-on suitcase & checklist */}
          <SpotFigure
            actor="ben"
            x={94}
            groundY={186}
            facing={1}
            expression="warm-smile"
            farArm={{ cx: 22, cy: -76, hx: 36, hy: -82, hand: 'open-palm' }}
            nearArm={{ cx: -14, cy: -68, hx: -8, hy: -50, hand: 'relaxed' }}
          />

          {/* Neat carry-on suitcase + checked-off packing clipboard in middle */}
          <g transform="translate(152, 146)">
            <path d="M -8 -20 V -36 H 8 V -20" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
            <rect x="-20" y="-20" width="40" height="54" rx="7" fill="#5c7fbe" stroke={INK} strokeWidth="1.65" />
            <line x1="-8" y1="-20" x2="-8" y2="34" stroke="#dce8fb" strokeWidth="1.8" />
            <line x1="8" y1="-20" x2="8" y2="34" stroke="#dce8fb" strokeWidth="1.8" />
            <circle cx="-12" cy="37" r="3" fill={INK} />
            <circle cx="12" cy="37" r="3" fill={INK} />
          </g>

          {/* Floating checklist badge above suitcase */}
          <g transform="translate(148, 66) rotate(-4)">
            <rect x="-20" y="-22" width="40" height="44" rx="5" fill="#ffffff" stroke={INK} strokeWidth="1.55" />
            <rect x="-9" y="-26" width="18" height="6" rx="2" fill="#8ea4be" stroke={INK} strokeWidth="1.3" />
            <path d="M -13 -10 L -10 -7 L -5 -13 M -13 2 L -10 5 L -5 -1 M -13 14 L -10 17 L -5 11" fill="none" stroke="#3b9468" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="0" y1="-9" x2="12" y2="-9" stroke="#5c7fbe" strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="3" x2="12" y2="3" stroke="#5c7fbe" strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="15" x2="10" y2="15" stroke="#5c7fbe" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Easygoing Maya laughing on the right with her quirky paper backup map */}
          <SpotFigure
            actor="maya"
            x={224}
            groundY={186}
            facing={-1}
            expression="happy-open"
            farArm={{ cx: 20, cy: -76, hx: 36, hy: -80, hand: 'open-palm' }}
            nearArm={{ cx: -14, cy: -72, hx: 10, hy: -72, hand: 'offer-cup' }}
          />
        </g>
      );
    }

    case 'otc-aisle-consult': {
      return (
        <g>
          <SpotPebbleWash color="#e4f3f6" secondaryColor="#f4fbfc" variant={0} groundShadowRx={118} />

          {/* Open OTC Pharmacy Aisle Shelf Unit in center-left */}
          <g transform="translate(154, 114)">
            <rect x="-36" y="-58" width="72" height="114" rx="6" fill="#ffffff" stroke={INK} strokeWidth="1.65" />
            <line x1="-36" y1="-22" x2="36" y2="-22" stroke={INK} strokeWidth="1.5" />
            <line x1="-36" y1="16" x2="36" y2="16" stroke={INK} strokeWidth="1.5" />
            {/* Shelf 1: Daytime non-drowsy boxes */}
            <rect x="-26" y="-48" width="20" height="26" rx="2.5" fill="#4f86d6" stroke={INK} strokeWidth="1.4" />
            <circle cx="-16" cy="-38" r="4.5" fill="#ffd45c" />
            <rect x="2" y="-46" width="22" height="24" rx="2.5" fill="#5ab08a" stroke={INK} strokeWidth="1.4" />
            {/* Shelf 2: Allergy & Cold boxes */}
            <rect x="-26" y="-10" width="22" height="26" rx="2.5" fill="#e58c52" stroke={INK} strokeWidth="1.4" />
            <rect x="4" y="-8" width="20" height="24" rx="2.5" fill="#8975c2" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Shopper Leo asking about daytime sinus relief */}
          <SpotFigure
            actor="leo"
            x={78}
            groundY={186}
            facing={1}
            expression="speaking"
            farArm={{ cx: 20, cy: -74, hx: 38, hy: -78, hand: 'point' }}
            nearArm={{ cx: -14, cy: -66, hx: -10, hy: -48, hand: 'relaxed' }}
          />

          {/* Pharmacist Alex in crisp white coat pointing out non-drowsy option */}
          <SpotFigure
            actor="alex"
            x={236}
            groundY={186}
            facing={-1}
            overrideTopStyle="collared"
            overrideTopColor="#ffffff"
            expression="warm-smile"
            farArm={{ cx: 22, cy: -78, hx: 42, hy: -86, hand: 'point' }}
            nearArm={{ cx: -14, cy: -66, hx: -8, hy: -50, hand: 'relaxed' }}
          />
        </g>
      );
    }

    case 'rx-pickup-window': {
      return (
        <g>
          <SpotPebbleWash color="#e3f3ef" secondaryColor="#f3fbf9" variant={3} groundShadowRx={118} />

          {/* Pharmacist Sara behind the Rx pickup window */}
          <SpotFigure
            actor="sara"
            x={226}
            groundY={186}
            facing={-1}
            overrideTopStyle="collared"
            overrideTopColor="#ffffff"
            expression="warm-smile"
            farArm={{ cx: 22, cy: -74, hx: 40, hy: -70, hand: 'open-palm' }}
            nearArm={{ cx: -14, cy: -66, hx: 8, hy: -56, hand: 'relaxed' }}
          />

          {/* Patient Dan picking up his prescription */}
          <SpotFigure
            actor="dan"
            x={82}
            groundY={186}
            facing={1}
            expression="warm-smile"
            farArm={{ cx: 18, cy: -72, hx: 34, hy: -68, hand: 'open-palm' }}
            nearArm={{ cx: -14, cy: -66, hx: -10, hy: -48, hand: 'relaxed' }}
          />

          {/* Clean Pharmacy Pickup Counter with Rx Bottle + Generic Savings Tag */}
          <g>
            <rect x="116" y="138" width="144" height="46" rx="7" fill="#d9e5ef" stroke={INK} strokeWidth="1.65" />
            <rect x="112" y="133" width="152" height="7" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
            {/* E-Script Monitor */}
            <rect x="196" y="98" width="44" height="30" rx="4" fill="#465b73" stroke={INK} strokeWidth="1.55" />
            <rect x="200" y="102" width="36" height="22" rx="2" fill="#e6f2fc" />
            <path d="M 211 113 L 216 118 L 225 108" fill="none" stroke="#2f8a63" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="218" y1="128" x2="218" y2="133" stroke={INK} strokeWidth="2.4" />
            {/* Amber Rx Bottle + White Generic Bottle on counter */}
            <rect x="138" y="112" width="16" height="21" rx="3" fill="#e5943c" stroke={INK} strokeWidth="1.45" />
            <rect x="136" y="107" width="20" height="5" rx="1.5" fill="#ffffff" stroke={INK} strokeWidth="1.35" />
            <rect x="162" y="114" width="15" height="19" rx="3" fill="#ffffff" stroke={INK} strokeWidth="1.45" />
            <rect x="160" y="109" width="19" height="5" rx="1.5" fill="#5ab08a" stroke={INK} strokeWidth="1.35" />
          </g>
        </g>
      );
    }
  }
}

/* ============================================================================
 * 30 LEGACY SPOT SCENE KEYS (Lessons 11–353 — Soft Organic Blob in Spot Mode)
 * ========================================================================== */

interface SkinTone {
  base: string;
  shadow: string;
  blush: string;
}

interface HairShade {
  fill: string;
  accent: string;
}

interface OutfitPalette {
  outer: string;
  inner: string;
  trim: string;
}

const SKIN_TONES: readonly [SkinTone, ...SkinTone[]] = [
  { base: '#F7D5BA', shadow: '#E3B492', blush: '#E88B7B' },
  { base: '#ECC19C', shadow: '#D59F76', blush: '#DE7E6D' },
  { base: '#D99E75', shadow: '#BE7F56', blush: '#C96A5A' },
  { base: '#B97B56', shadow: '#9A5F3D', blush: '#A85244' },
  { base: '#8F593D', shadow: '#70422A', blush: '#8B3E36' },
  { base: '#F3CCB3', shadow: '#DCA889', blush: '#E4877B' },
];

const HAIR_SHADES: readonly [HairShade, ...HairShade[]] = [
  { fill: '#2F2623', accent: '#4A3D38' },
  { fill: '#5B3E2E', accent: '#785440' },
  { fill: '#8B4E32', accent: '#A86647' },
  { fill: '#242D38', accent: '#3C4959' },
  { fill: '#755338', accent: '#916A4B' },
  { fill: '#6B3A2C', accent: '#884E3E' },
];

const OUTFIT_PALETTES: readonly [OutfitPalette, ...OutfitPalette[]] = [
  { outer: '#6B8F80', inner: '#FAF6EE', trim: '#4F7063' },
  { outer: '#CF6E53', inner: '#FBF5EC', trim: '#A85139' },
  { outer: '#4D75A8', inner: '#EFF4FC', trim: '#385985' },
  { outer: '#D49B43', inner: '#FAF6EE', trim: '#B07B2A' },
  { outer: '#748B5E', inner: '#F7F2E7', trim: '#586D44' },
  { outer: '#84638B', inner: '#FAF3F7', trim: '#65486C' },
  { outer: '#487B84', inner: '#F8FBFD', trim: '#335D65' },
  { outer: '#B85A44', inner: '#F8F0E3', trim: '#914230' },
  { outer: '#3F5B7D', inner: '#FAF6EE', trim: '#2C435E' },
  { outer: '#C8894B', inner: '#FAF6EE', trim: '#9E6833' },
];

type HairStyle =
  | 'tousled'
  | 'bob'
  | 'ponytail'
  | 'curls'
  | 'side-part'
  | 'bun'
  | 'long-waves'
  | 'cap';

type OutfitKind = 'overshirt' | 'sweater' | 'blazer' | 'apron' | 'coat-med';

type FaceMood =
  | 'greet'
  | 'smile'
  | 'joy'
  | 'listen'
  | 'talk'
  | 'empathy'
  | 'apology'
  | 'ponder';

type ArmPose =
  | 'down'
  | 'pocket'
  | 'wave'
  | 'open-palm'
  | 'coffee'
  | 'mug-offer'
  | 'phone-ear'
  | 'phone-front'
  | 'point-up'
  | 'point-forward'
  | 'desk-rest'
  | 'clipboard'
  | 'bag'
  | 'gift'
  | 'parcel'
  | 'chin'
  | 'heart-apology'
  | 'sheepish-head'
  | 'umbrella'
  | 'hug-reach'
  | 'wrench'
  | 'bottle'
  | 'map-sheet';

const HAIR_LIST: readonly [HairStyle, ...HairStyle[]] = [
  'tousled',
  'bob',
  'ponytail',
  'curls',
  'side-part',
  'bun',
  'long-waves',
];

function hashSeed(seed: number, salt: number): number {
  const n = Math.imul(seed + 131, 2654435761) ^ Math.imul(salt + 17, 1597334677);
  return Math.abs(n | 0);
}

function pick<T>(items: readonly [T, ...T[]], index: number): T {
  const safeIdx = ((index % items.length) + items.length) % items.length;
  return items[safeIdx] ?? items[0];
}

interface CastProfile {
  skinA: number;
  skinB: number;
  skinC: number;
  skinD: number;
  hairShadeA: number;
  hairShadeB: number;
  hairShadeC: number;
  hairShadeD: number;
  hairA: HairStyle;
  hairB: HairStyle;
  hairC: HairStyle;
  hairD: HairStyle;
  outfitA: number;
  outfitB: number;
  outfitC: number;
  outfitD: number;
  glassesA: boolean;
  glassesB: boolean;
}

function buildCast(seed: number): CastProfile {
  const h0 = hashSeed(seed, 1);
  const h1 = hashSeed(seed, 2);
  const h2 = hashSeed(seed, 3);
  const h3 = hashSeed(seed, 4);

  const skinA = h0 % SKIN_TONES.length;
  const skinB = (skinA + 1 + (h1 % (SKIN_TONES.length - 1))) % SKIN_TONES.length;
  const skinC = (skinB + 2) % SKIN_TONES.length;
  const skinD = (skinA + 3) % SKIN_TONES.length;

  const hairShadeA = h1 % HAIR_SHADES.length;
  const hairShadeB = (hairShadeA + 1 + (h2 % (HAIR_SHADES.length - 1))) % HAIR_SHADES.length;
  const hairShadeC = (hairShadeB + 2) % HAIR_SHADES.length;
  const hairShadeD = (hairShadeA + 3) % HAIR_SHADES.length;

  const idxHairA = h2 % HAIR_LIST.length;
  const idxHairB = (idxHairA + 1 + (h3 % (HAIR_LIST.length - 1))) % HAIR_LIST.length;
  const idxHairC = (idxHairB + 2) % HAIR_LIST.length;
  const idxHairD = (idxHairA + 3) % HAIR_LIST.length;

  const outfitA = h3 % OUTFIT_PALETTES.length;
  const outfitB = (outfitA + 2 + (h0 % 5)) % OUTFIT_PALETTES.length;
  const outfitC = (outfitB + 3) % OUTFIT_PALETTES.length;
  const outfitD = (outfitA + 5) % OUTFIT_PALETTES.length;

  return {
    skinA,
    skinB,
    skinC,
    skinD,
    hairShadeA,
    hairShadeB,
    hairShadeC,
    hairShadeD,
    hairA: pick(HAIR_LIST, idxHairA),
    hairB: pick(HAIR_LIST, idxHairB),
    hairC: pick(HAIR_LIST, idxHairC),
    hairD: pick(HAIR_LIST, idxHairD),
    outfitA,
    outfitB,
    outfitC,
    outfitD,
    glassesA: h0 % 6 === 0,
    glassesB: h1 % 5 === 1,
  };
}

/* ============================================================================
 * REUSABLE ENVIRONMENT & SYMBOLIC PROP PRIMITIVES (Zero words/letters/numbers)
 * ========================================================================== */

const Cloud: React.FC<{ x: number; y: number; s?: number; fill?: string; opacity?: number }> = ({
  x,
  y,
  s = 1,
  fill = '#FFFFFF',
  opacity = 0.88,
}) => (
  <path
    transform={`translate(${x}, ${y}) scale(${s})`}
    d="M -26 8 H 28 C 35 8 38 1 32 -3 C 31 -11 21 -14 15 -9 C 10 -19 -6 -19 -11 -8 C -19 -10 -26 -4 -25 2 C -31 3 -31 8 -26 8 Z"
    fill={fill}
    opacity={opacity}
  />
);

const SunGlow: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 22 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r * 2.1} fill="#FFE596" opacity="0.28" />
    <circle cx={cx} cy={cy} r={r * 1.45} fill="#FFDF80" opacity="0.42" />
    <circle cx={cx} cy={cy} r={r} fill="#FFD25A" stroke={INK} strokeWidth="1.6" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
      <line
        key={deg}
        x1={cx}
        y1={cy - r - 5}
        x2={cx}
        y2={cy - r - 11}
        stroke="#E9A832"
        strokeWidth="2.2"
        strokeLinecap="round"
        transform={`rotate(${deg} ${cx} ${cy})`}
      />
    ))}
  </g>
);

const ParkTree: React.FC<{
  x: number;
  y: number;
  s?: number;
  foliage?: string;
  shade?: string;
}> = ({ x, y, s = 1, foliage = '#7EB07A', shade = '#659862' }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path
      d="M -5 44 L -4 6 L 4 6 L 6 44 Z"
      fill="#8E6749"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M 0 18 L -10 8 M 0 14 L 9 5"
      stroke={INK}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="-16" cy="-4" r="19" fill={shade} stroke={INK} strokeWidth="1.6" />
    <circle cx="16" cy="-2" r="18" fill={shade} stroke={INK} strokeWidth="1.6" />
    <circle cx="0" cy="-16" r="23" fill={foliage} stroke={INK} strokeWidth="1.6" />
    <circle cx="-4" cy="-6" r="16" fill={foliage} />
  </g>
);

const PottedPlant: React.FC<{ x: number; y: number; s?: number; pot?: string }> = ({
  x,
  y,
  s = 1,
  pot = '#C97B53',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path
      d="M 0 4 C -14 -4 -18 -18 -8 -24 C 0 -20 3 -8 0 4 Z"
      fill="#6A9B74"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M 2 4 C 15 -6 20 -20 10 -26 C 2 -20 -1 -8 2 4 Z"
      fill="#7FB088"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M 1 6 C -6 -10 -4 -28 2 -34 C 8 -28 8 -10 1 6 Z"
      fill="#5B8C66"
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M -13 4 H 15 L 11 26 H -9 Z"
      fill={pot}
      stroke={INK}
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <rect
      x="-15"
      y="1"
      width="32"
      height="5"
      rx="2"
      fill={pot}
      stroke={INK}
      strokeWidth="1.6"
    />
  </g>
);

const ArchedWindow: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  sky?: string;
  night?: boolean;
}> = ({ x, y, w = 76, h = 98, sky = '#DCEBFB', night = false }) => {
  const r = w / 2;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path
        d={`M 0 ${h} V ${r} A ${r} ${r} 0 0 1 ${w} ${r} V ${h} Z`}
        fill={night ? '#2C3E63' : sky}
        stroke={INK}
        strokeWidth="1.7"
      />
      {night ? (
        <>
          <path
            d={`M ${w * 0.62} ${r * 0.58} A 8 8 0 1 1 ${w * 0.52} ${r * 0.88} A 6 6 0 1 0 ${w * 0.62} ${r * 0.58} Z`}
            fill="#FFE28A"
          />
          <circle cx={w * 0.3} cy={r * 0.65} r="1.6" fill="#FFE8A3" />
          <circle cx={w * 0.74} cy={r * 1.15} r="1.4" fill="#FFE8A3" />
        </>
      ) : (
        <>
          <circle cx={w * 0.7} cy={r * 0.72} r="9" fill="#FFE082" opacity="0.85" />
          <path
            d={`M 4 ${h - 14} Q ${w * 0.35} ${h - 28} ${w - 4} ${h - 12} V ${h - 1} H 4 Z`}
            fill="#A9CFA6"
            opacity="0.7"
          />
        </>
      )}
      <line x1={r} y1="3" x2={r} y2={h} stroke="#FAF6EE" strokeWidth="3" />
      <line x1="3" y1={h * 0.56} x2={w - 3} y2={h * 0.56} stroke="#FAF6EE" strokeWidth="3" />
      <line x1={r} y1="2" x2={r} y2={h} stroke={INK} strokeWidth="1.4" strokeOpacity="0.45" />
      <line
        x1="2"
        y1={h * 0.56}
        x2={w - 2}
        y2={h * 0.56}
        stroke={INK}
        strokeWidth="1.4"
        strokeOpacity="0.45"
      />
      <rect
        x="-5"
        y={h - 2}
        width={w + 10}
        height="6"
        rx="2"
        fill="#FAF5EC"
        stroke={INK}
        strokeWidth="1.6"
      />
    </g>
  );
};

const HangingLamp: React.FC<{
  x: number;
  drop?: number;
  shade?: string;
  glow?: boolean;
}> = ({ x, drop = 36, shade = '#D98A4E', glow = true }) => (
  <g>
    {glow && (
      <polygon
        points={`${x - 16},${drop + 12} ${x + 16},${drop + 12} ${x + 56},${drop + 110} ${x - 56},${drop + 110}`}
        fill="#FFE89E"
        opacity="0.22"
      />
    )}
    <line x1={x} y1="0" x2={x} y2={drop} stroke={INK} strokeWidth="1.8" />
    <ellipse cx={x} cy={drop + 12} rx="18" ry="5" fill="#FFF3C4" stroke={INK} strokeWidth="1.5" />
    <path
      d={`M ${x - 19} ${drop + 12} C ${x - 17} ${drop - 3} ${x + 17} ${drop - 3} ${x + 19} ${drop + 12} Z`}
      fill={shade}
      stroke={INK}
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </g>
);

const WallClock: React.FC<{ cx: number; cy: number; r?: number }> = ({ cx, cy, r = 15 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill="#FAF7F0" stroke={INK} strokeWidth="1.7" />
    <circle cx={cx} cy={cy} r={r - 3} fill="none" stroke="#D8D1C3" strokeWidth="1" />
    <line
      x1={cx}
      y1={cy}
      x2={cx - r * 0.42}
      y2={cy - r * 0.34}
      stroke={INK}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <line
      x1={cx}
      y1={cy}
      x2={cx + r * 0.48}
      y2={cy - r * 0.46}
      stroke={INK}
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx={cx} cy={cy} r="1.8" fill="#CF6E53" />
  </g>
);

const SteamWisps: React.FC<{ x: number; y: number; color?: string }> = ({
  x,
  y,
  color = '#FFFFFF',
}) => (
  <g stroke={color} strokeWidth="1.7" strokeLinecap="round" fill="none" opacity="0.85">
    <path d={`M ${x - 5} ${y} Q ${x - 8} ${y - 6} ${x - 4} ${y - 11} Q ${x - 1} ${y - 16} ${x - 5} ${y - 21}`} />
    <path d={`M ${x + 2} ${y - 2} Q ${x - 1} ${y - 8} ${x + 3} ${y - 14} Q ${x + 6} ${y - 19} ${x + 2} ${y - 24}`} />
  </g>
);

const MedicalCross: React.FC<{ cx: number; cy: number; size?: number; color?: string }> = ({
  cx,
  cy,
  size = 16,
  color = '#D95B5B',
}) => {
  const arm = size * 0.34;
  const half = size;
  return (
    <g>
      <circle cx={cx} cy={cy} r={size * 1.45} fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
      <rect
        x={cx - arm}
        y={cy - half}
        width={arm * 2}
        height={half * 2}
        rx="2"
        fill={color}
      />
      <rect
        x={cx - half}
        y={cy - arm}
        width={half * 2}
        height={arm * 2}
        rx="2"
        fill={color}
      />
    </g>
  );
};

/* ============================================================================
 * EXPRESSIVE EDITORIAL CHARACTER ENGINE (Warm 3/4 Turn, Zero Stick Figures)
 * ========================================================================== */

interface PersonProps {
  x: number;
  y: number;
  facing?: 1 | -1;
  scale?: number;
  tilt?: number;
  skinIdx: number;
  hairShadeIdx: number;
  hairStyle: HairStyle;
  outfitIdx: number;
  outfitKind?: OutfitKind;
  mood: FaceMood;
  nearArm?: ArmPose;
  farArm?: ArmPose;
  bagStrap?: boolean;
  glasses?: boolean;
  stethoscope?: boolean;
}

interface ArmRenderProps {
  side: 'near' | 'far';
  pose: ArmPose;
  sleeveColor: string;
  trimColor: string;
  skinColor: string;
}

const CharacterArm: React.FC<ArmRenderProps> = ({
  side,
  pose,
  sleeveColor,
  trimColor,
  skinColor,
}) => {
  const sx = side === 'near' ? -21 : 17;
  const sy = side === 'near' ? 39 : 38;

  let cx = sx;
  let cy = sy + 28;
  let ex = sx;
  let ey = sy + 56;

  if (side === 'near') {
    switch (pose) {
      case 'down':
        cx = -30;
        cy = 68;
        ex = -25;
        ey = 96;
        break;
      case 'pocket':
        cx = -36;
        cy = 65;
        ex = -18;
        ey = 90;
        break;
      case 'wave':
        cx = -39;
        cy = 48;
        ex = -36;
        ey = 14;
        break;
      case 'open-palm':
        cx = -22;
        cy = 68;
        ex = 14;
        ey = 58;
        break;
      case 'coffee':
        cx = -32;
        cy = 68;
        ex = -4;
        ey = 62;
        break;
      case 'mug-offer':
        cx = -16;
        cy = 66;
        ex = 28;
        ey = 56;
        break;
      case 'phone-ear':
        cx = -42;
        cy = 34;
        ex = -21;
        ey = 5;
        break;
      case 'phone-front':
        cx = -24;
        cy = 66;
        ex = 12;
        ey = 58;
        break;
      case 'point-up':
        cx = -34;
        cy = 48;
        ex = -30;
        ey = 16;
        break;
      case 'point-forward':
        cx = -16;
        cy = 60;
        ex = 26;
        ey = 48;
        break;
      case 'desk-rest':
        cx = -24;
        cy = 66;
        ex = 6;
        ey = 71;
        break;
      case 'clipboard':
        cx = -30;
        cy = 66;
        ex = -3;
        ey = 62;
        break;
      case 'bag':
        cx = -31;
        cy = 64;
        ex = -12;
        ey = 68;
        break;
      case 'gift':
        cx = -24;
        cy = 66;
        ex = 14;
        ey = 60;
        break;
      case 'parcel':
        cx = -24;
        cy = 66;
        ex = 12;
        ey = 62;
        break;
      case 'chin':
        cx = -22;
        cy = 58;
        ex = 2;
        ey = 26;
        break;
      case 'heart-apology':
        cx = -28;
        cy = 64;
        ex = -1;
        ey = 53;
        break;
      case 'sheepish-head':
        cx = -44;
        cy = 18;
        ex = -19;
        ey = -10;
        break;
      case 'umbrella':
        cx = -32;
        cy = 48;
        ex = -24;
        ey = 24;
        break;
      case 'hug-reach':
        cx = -12;
        cy = 58;
        ex = 28;
        ey = 50;
        break;
      case 'wrench':
        cx = -34;
        cy = 58;
        ex = -16;
        ey = 42;
        break;
      case 'bottle':
        cx = -31;
        cy = 64;
        ex = -8;
        ey = 60;
        break;
      case 'map-sheet':
        cx = -24;
        cy = 66;
        ex = 10;
        ey = 58;
        break;
    }
  } else {
    switch (pose) {
      case 'down':
        cx = 25;
        cy = 66;
        ex = 22;
        ey = 94;
        break;
      case 'pocket':
        cx = 28;
        cy = 64;
        ex = 16;
        ey = 88;
        break;
      case 'wave':
        cx = 34;
        cy = 48;
        ex = 40;
        ey = 14;
        break;
      case 'open-palm':
        cx = 28;
        cy = 60;
        ex = 46;
        ey = 50;
        break;
      case 'coffee':
        cx = 26;
        cy = 62;
        ex = 38;
        ey = 55;
        break;
      case 'mug-offer':
        cx = 32;
        cy = 56;
        ex = 52;
        ey = 50;
        break;
      case 'phone-ear':
        cx = 36;
        cy = 34;
        ex = 18;
        ey = 6;
        break;
      case 'phone-front':
        cx = 28;
        cy = 62;
        ex = 42;
        ey = 53;
        break;
      case 'point-up':
        cx = 34;
        cy = 46;
        ex = 42;
        ey = 16;
        break;
      case 'point-forward':
        cx = 34;
        cy = 44;
        ex = 54;
        ey = 38;
        break;
      case 'desk-rest':
        cx = 28;
        cy = 62;
        ex = 42;
        ey = 70;
        break;
      case 'clipboard':
        cx = 28;
        cy = 62;
        ex = 40;
        ey = 56;
        break;
      case 'bag':
        cx = 28;
        cy = 62;
        ex = 36;
        ey = 66;
        break;
      case 'gift':
        cx = 28;
        cy = 62;
        ex = 45;
        ey = 56;
        break;
      case 'parcel':
        cx = 26;
        cy = 62;
        ex = 42;
        ey = 58;
        break;
      case 'chin':
        cx = 26;
        cy = 54;
        ex = 12;
        ey = 26;
        break;
      case 'heart-apology':
        cx = 26;
        cy = 58;
        ex = 8;
        ey = 52;
        break;
      case 'sheepish-head':
        cx = 34;
        cy = 20;
        ex = 10;
        ey = -10;
        break;
      case 'umbrella':
        cx = 32;
        cy = 48;
        ex = 35;
        ey = 26;
        break;
      case 'hug-reach':
        cx = 35;
        cy = 44;
        ex = 54;
        ey = 36;
        break;
      case 'wrench':
        cx = 32;
        cy = 54;
        ex = 42;
        ey = 36;
        break;
      case 'bottle':
        cx = 28;
        cy = 60;
        ex = 40;
        ey = 54;
        break;
      case 'map-sheet':
        cx = 28;
        cy = 60;
        ex = 44;
        ey = 54;
        break;
    }
  }

  const armD = `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;

  return (
    <g>
      {/* Ink-outlined cartoon sleeve */}
      <path
        d={armD}
        fill="none"
        stroke={INK}
        strokeWidth="12.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={armD}
        fill="none"
        stroke={sleeveColor}
        strokeWidth="8.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Hand & gesture details */}
      {pose !== 'pocket' && (
        <circle cx={ex} cy={ey} r="5.2" fill={skinColor} stroke={INK} strokeWidth="1.7" />
      )}

      {pose === 'wave' && (
        <g transform={`translate(${ex}, ${ey})`}>
          <path
            d="M -3 -3 L -4 -9 M 0 -4 L 0 -10 M 3 -3 L 5 -9 M 4 0 L 8 -4"
            stroke={skinColor}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M -3 -3 L -4 -9 M 0 -4 L 0 -10 M 3 -3 L 5 -9"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d={
              side === 'far'
                ? 'M 9 -11 L 15 -16 M 11 -4 L 18 -6 M 9 3 L 15 5'
                : 'M -9 -11 L -15 -16 M -11 -4 L -18 -6 M -9 3 L -15 5'
            }
            stroke="#EAA83B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {pose === 'open-palm' && (
        <path
          d={`M ${ex} ${ey} L ${ex + 9} ${ey - 2} M ${ex + 1} ${ey - 2} L ${ex + 6} ${ey - 6}`}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      )}

      {pose === 'point-up' && (
        <g transform={`translate(${ex}, ${ey})`}>
          <line x1="1" y1="-3" x2="2" y2="-12" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
          <line
            x1="1"
            y1="-3"
            x2="2"
            y2="-12"
            stroke={skinColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {pose === 'point-forward' && (
        <g transform={`translate(${ex}, ${ey})`}>
          <line x1="3" y1="-1" x2="13" y2="-3" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
          <line
            x1="3"
            y1="-1"
            x2="13"
            y2="-3"
            stroke={skinColor}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {(pose === 'coffee' || pose === 'mug-offer') && (
        <g transform={`translate(${ex + 5}, ${ey - 4})`}>
          <SteamWisps x={2} y={-8} />
          <path
            d="M -6 -6 H 8 L 6 11 H -4 Z"
            fill="#FAF5EC"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="-7.5" y="-9" width="17" height="3.5" rx="1.5" fill="#FAF5EC" stroke={INK} strokeWidth="1.5" />
          <path
            d="M -5.2 -1 H 7.2 L 6.5 5 H -4.5 Z"
            fill={pose === 'mug-offer' ? '#D9825B' : '#C69557'}
          />
          {pose === 'mug-offer' && (
            <path
              d="M 7.5 -3 C 12 -3 12 6 7 6"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
            />
          )}
        </g>
      )}

      {pose === 'phone-ear' && (
        <g transform={`translate(${ex + 2}, ${ey - 3}) rotate(-16)`}>
          <rect
            x="-4"
            y="-9"
            width="8.5"
            height="16"
            rx="2"
            fill="#34465D"
            stroke={INK}
            strokeWidth="1.5"
          />
          <path
            d="M -9 -8 A 9 9 0 0 0 -9 6 M -13 -11 A 13 13 0 0 0 -13 9"
            fill="none"
            stroke="#EAA83B"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      )}

      {pose === 'phone-front' && (
        <g transform={`translate(${ex + 5}, ${ey - 5}) rotate(18)`}>
          <polygon points="-4,-6 10,-22 -12,-20" fill="#FFE79B" opacity="0.38" />
          <rect
            x="-5"
            y="-8"
            width="10"
            height="16"
            rx="2"
            fill="#3A4E68"
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect x="-3.2" y="-5.5" width="6.4" height="10.5" rx="1" fill="#A9D4F5" />
        </g>
      )}

      {pose === 'clipboard' && (
        <g transform={`translate(${ex + 4}, ${ey - 6}) rotate(-8)`}>
          <rect
            x="-8"
            y="-10"
            width="18"
            height="23"
            rx="2.5"
            fill="#C79458"
            stroke={INK}
            strokeWidth="1.6"
          />
          <rect x="-5.5" y="-6.5" width="13" height="17" rx="1" fill="#FFFFFF" />
          <rect x="-3" y="-12" width="8" height="4" rx="1.2" fill="#7D8B99" stroke={INK} strokeWidth="1.3" />
          <path
            d="M -3 -2 H 5 M -3 2.5 H 5 M -3 7 H 3"
            stroke="#7B8FA3"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {pose === 'bag' && (
        <g transform={`translate(${ex}, ${ey + 2})`}>
          <path
            d="M -5 4 C -5 -5 5 -5 5 4"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
          />
          <path
            d="M -11 4 H 11 L 13 28 H -13 Z"
            fill="#D8B17E"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line x1="7" y1="4" x2="8" y2="28" stroke="#BC9360" strokeWidth="2" />
        </g>
      )}

      {pose === 'gift' && (
        <g transform={`translate(${ex + 6}, ${ey - 6})`}>
          <rect
            x="-11"
            y="-7"
            width="22"
            height="19"
            rx="2"
            fill="#F4C76B"
            stroke={INK}
            strokeWidth="1.6"
          />
          <rect x="-12.5" y="-10" width="25" height="5" rx="1.5" fill="#F9D583" stroke={INK} strokeWidth="1.6" />
          <rect x="-2.2" y="-10" width="4.4" height="22" fill="#D96552" />
          <path
            d="M 0 -10 C -8 -17 -10 -10 0 -10 C 10 -10 8 -17 0 -10 Z"
            fill="#D96552"
            stroke={INK}
            strokeWidth="1.5"
          />
        </g>
      )}

      {pose === 'parcel' && (
        <g transform={`translate(${ex + 6}, ${ey - 5})`}>
          <rect
            x="-12"
            y="-8"
            width="24"
            height="18"
            rx="2"
            fill="#D5AB78"
            stroke={INK}
            strokeWidth="1.6"
          />
          <rect x="-12" y="-2" width="24" height="4" fill="#EBD7B7" opacity="0.85" />
          <rect x="2" y="-6" width="7" height="4.5" rx="0.8" fill="#FAF6EE" />
        </g>
      )}

      {pose === 'wrench' && (
        <g transform={`translate(${ex - 2}, ${ey - 10}) rotate(-24)`}>
          <rect
            x="-2.2"
            y="-8"
            width="4.4"
            height="18"
            rx="1.5"
            fill="#9BAAB8"
            stroke={INK}
            strokeWidth="1.5"
          />
          <path
            d="M -6 -13 A 6 6 0 1 0 6 -13 L 3 -13 L 3 -9 L -3 -9 L -3 -13 Z"
            fill="#B5C3D1"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </g>
      )}

      {pose === 'bottle' && (
        <g transform={`translate(${ex + 2}, ${ey - 6}) rotate(10)`}>
          <rect
            x="-5"
            y="-6"
            width="10"
            height="18"
            rx="3"
            fill="#5AA9B8"
            stroke={INK}
            strokeWidth="1.5"
          />
          <rect x="-3.5" y="-10" width="7" height="4" rx="1.2" fill={trimColor} stroke={INK} strokeWidth="1.4" />
        </g>
      )}

      {pose === 'map-sheet' && (
        <g transform={`translate(${ex + 7}, ${ey - 4}) rotate(-8)`}>
          <polygon
            points="-12,-9 -4,-11 4,-8 12,-10 12,9 4,11 -4,8 -12,10"
            fill="#FAF5E8"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M -8 4 Q -2 -4 3 1 T 9 -4"
            fill="none"
            stroke="#D96552"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="9" cy="-4" r="2" fill="#4D75A8" />
        </g>
      )}
    </g>
  );
};

const Person: React.FC<PersonProps> = ({
  x,
  y,
  facing = 1,
  scale = 1,
  tilt = 0,
  skinIdx,
  hairShadeIdx,
  hairStyle,
  outfitIdx,
  outfitKind = 'overshirt',
  mood,
  nearArm = 'down',
  farArm = 'open-palm',
  bagStrap = false,
  glasses = false,
  stethoscope = false,
}) => {
  const skin = pick(SKIN_TONES, skinIdx);
  const hair = pick(HAIR_SHADES, hairShadeIdx);
  const outfit = pick(OUTFIT_PALETTES, outfitIdx);
  const sleeveColor = outfitKind === 'coat-med' ? '#F8FAFC' : outfit.outer;

  return (
    <g transform={`translate(${x}, ${y}) scale(${facing * scale}, ${scale})`}>
      {/* 1. Back hair layer behind head & shoulders */}
      <g transform={`rotate(${tilt})`}>
        {hairStyle === 'ponytail' && (
          <path
            d="M -14 -12 C -28 -16 -34 -2 -29 12 C -26 20 -34 24 -24 27 C -16 26 -14 14 -13 2 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}
        {hairStyle === 'bun' && (
          <g>
            <circle cx="-15" cy="-22" r="9.5" fill={hair.fill} stroke={INK} strokeWidth="1.8" />
            <path
              d="M -10 -15 Q -14 -20 -19 -14"
              fill="none"
              stroke={ outfit.outer }
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        )}
        {hairStyle === 'bob' && (
          <path
            d="M -19 -10 C -24 4 -22 19 -12 22 L 15 21 C 21 16 22 4 19 -8 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}
        {hairStyle === 'long-waves' && (
          <path
            d="M -18 -10 C -26 4 -23 22 -26 36 C -18 40 -8 39 14 36 C 20 24 20 8 18 -8 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        )}
        {hairStyle === 'curls' && (
          <g fill={hair.fill} stroke={INK} strokeWidth="1.7">
            <circle cx="-16" cy="-12" r="9" />
            <circle cx="-18" cy="0" r="8.5" />
            <circle cx="-14" cy="11" r="8" />
            <circle cx="14" cy="-12" r="8" />
          </g>
        )}
      </g>

      {/* 2. Far arm (+x side, behind torso) */}
      <CharacterArm
        side="far"
        pose={farArm}
        sleeveColor={sleeveColor}
        trimColor={outfit.trim}
        skinColor={skin.base}
      />

      {/* Optional backpack shell peeking behind outer shoulder */}
      {bagStrap && (
        <path
          d="M -22 42 C -35 44 -38 64 -34 86 L -22 86 Z"
          fill="#435060"
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      )}

      {/* 3. Layered Editorial Torso */}
      <g>
        <path
          d="M -24 38 C -16 29 13 29 21 37 L 28 144 L -31 144 Z"
          fill={outfitKind === 'coat-med' ? '#F8FAFC' : outfit.outer}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {outfitKind === 'overshirt' && (
          <>
            <path
              d="M -7 32 Q 2 41 10 32 L 13 144 L -9 144 Z"
              fill={outfit.inner}
              stroke={INK}
              strokeWidth="1.5"
            />
            <path
              d="M -7 32 L -15 44 L -8 49 L -6 37 Z M 10 32 L 17 43 L 11 48 L 9 37 Z"
              fill={outfit.trim}
              stroke={INK}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect
              x="-21"
              y="56"
              width="9"
              height="10"
              rx="1.5"
              fill="none"
              stroke={INK}
              strokeWidth="1.3"
              opacity="0.65"
            />
            <circle cx="-11.5" cy="56" r="1.2" fill={INK} />
            <circle cx="-12" cy="70" r="1.2" fill={INK} />
            <circle cx="-12.5" cy="84" r="1.2" fill={INK} />
          </>
        )}

        {outfitKind === 'sweater' && (
          <>
            <path
              d="M -9 32 Q 1.5 42 11 32 Q 1.5 47 -9 32 Z"
              fill={outfit.trim}
              stroke={INK}
              strokeWidth="1.5"
            />
            <path
              d="M -25 56 H 23 M -27 72 H 24 M -28 88 H 25"
              stroke={outfit.inner}
              strokeWidth="3.2"
              opacity="0.55"
            />
          </>
        )}

        {outfitKind === 'blazer' && (
          <>
            <polygon
              points="-7,32 10,32 3,68"
              fill={outfit.inner}
              stroke={INK}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M -7 32 L -14 48 L 3 68 M 10 32 L 16 47 L 3 68"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="3" cy="75" r="1.5" fill={INK} />
          </>
        )}

        {outfitKind === 'apron' && (
          <>
            <path
              d="M -8 32 Q 2 40 10 32"
              fill="none"
              stroke={outfit.inner}
              strokeWidth="3"
            />
            <path
              d="M -14 49 H 16 L 20 144 H -18 Z"
              fill="#FAF5EC"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M -8 49 L -7 33 M 10 49 L 9 33"
              stroke={INK}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="-9"
              y="72"
              width="19"
              height="12"
              rx="2"
              fill="none"
              stroke={INK}
              strokeWidth="1.4"
            />
          </>
        )}

        {outfitKind === 'coat-med' && (
          <>
            <polygon
              points="-7,32 10,32 3,66"
              fill={outfit.outer}
              stroke={INK}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M -7 32 L -14 49 L 3 66 L 3 144 M 10 32 L 16 48 L 3 66"
              fill="none"
              stroke={INK}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <rect x="-20" y="56" width="10" height="11" rx="1.5" fill="#EAF2FA" stroke={INK} strokeWidth="1.3" />
            {stethoscope && (
              <g fill="none" stroke="#3D5269" strokeWidth="2" strokeLinecap="round">
                <path d="M -9 34 C -14 50 -10 62 -4 66" />
                <path d="M 11 34 C 15 48 13 58 10 63" />
                <circle cx="10" cy="65" r="3.2" fill="#CBD6E2" stroke={INK} strokeWidth="1.4" />
              </g>
            )}
          </>
        )}

        {bagStrap && (
          <path
            d="M -16 33 C -19 54 -20 74 -25 94"
            fill="none"
            stroke="#3B4654"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}
      </g>

      {/* 4. Neck, Sculpted 3/4 Head, Expressive Face & Front Hair */}
      <g transform={`rotate(${tilt})`}>
        {/* Neck + chin shadow */}
        <path
          d="M -5.5 17 L -6 33 Q 1.5 38 7.5 33 L 6.5 17 Z"
          fill={skin.base}
          stroke={INK}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M -5.2 20 Q 1 26 6.2 20 Z" fill={skin.shadow} />

        {/* Outer ear */}
        <ellipse
          cx="-16"
          cy="2.5"
          rx="4.6"
          ry="5.8"
          fill={skin.base}
          stroke={INK}
          strokeWidth="1.7"
        />
        <path
          d="M -16 0.2 C -17.8 1.5 -17.5 4.2 -15.5 4.8"
          fill="none"
          stroke={INK}
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Sculpted 3/4 face silhouette */}
        <path
          d="M -15.5 -6 C -16.5 -21 -5 -25 4.5 -24 C 14.5 -23 19.5 -14 19.5 -1 C 19.5 12 14 21 3 22 C -8 22 -15.5 15 -15.5 3 Z"
          fill={skin.base}
          stroke={INK}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Cheek warmth */}
        <ellipse cx="-5.5" cy="6.5" rx="3.8" ry="2.1" fill={skin.blush} opacity="0.26" />
        <ellipse cx="13.5" cy="6" rx="3.5" ry="2" fill={skin.blush} opacity="0.26" />

        {/* Editorial 3/4 nose */}
        <path
          d="M 4.5 -0.5 Q 8.2 3.2 4.5 5.2"
          fill="none"
          stroke={INK}
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Eyes */}
        {mood === 'joy' ? (
          <g fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round">
            <path d="M -5.2 0.8 Q -2 -3.2 1.2 0.8" />
            <path d="M 7.2 0.8 Q 10.2 -3.2 13.2 0.8" />
          </g>
        ) : (
          <g>
            <ellipse
              cx="-2"
              cy={mood === 'ponder' ? -1 : 0}
              rx="2.1"
              ry="2.7"
              fill={INK}
            />
            <circle cx="-2.6" cy={mood === 'ponder' ? -2 : -0.9} r="0.85" fill="#FFFFFF" />
            <ellipse
              cx="10"
              cy={mood === 'ponder' ? -1 : 0}
              rx="2.1"
              ry="2.7"
              fill={INK}
            />
            <circle cx="9.4" cy={mood === 'ponder' ? -2 : -0.9} r="0.85" fill="#FFFFFF" />
          </g>
        )}

        {/* Eyebrows */}
        {mood === 'empathy' && (
          <g fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round">
            <path d="M -6 -6.2 Q -2 -8.4 1.2 -8.2" />
            <path d="M 7.2 -8.2 Q 10.5 -8.4 13.8 -6.2" />
          </g>
        )}
        {mood === 'apology' && (
          <g>
            <path
              d="M -6 -5.8 Q -2 -8.5 1.2 -8.5 M 7.2 -8.5 Q 10.5 -8.5 13.8 -5.8"
              fill="none"
              stroke={INK}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M -10.5 -7 C -12.5 -3 -8.5 -3 -10.5 -7 Z"
              fill="#8CC7F7"
              stroke={INK}
              strokeWidth="1.1"
            />
          </g>
        )}
        {mood === 'ponder' && (
          <g fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round">
            <path d="M -5.8 -7.2 Q -2 -8.2 1.2 -7.4" />
            <path d="M 7 -9.6 Q 10.4 -11.5 13.8 -8.8" />
          </g>
        )}
        {(mood === 'greet' || mood === 'joy' || mood === 'smile' || mood === 'listen' || mood === 'talk') && (
          <g fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round">
            <path d="M -5.8 -7 Q -2 -9.2 1.4 -7.5" />
            <path d="M 7 -7.5 Q 10.4 -9.2 13.6 -7" />
          </g>
        )}

        {/* Optional lightweight glasses */}
        {glasses && (
          <g fill="none" stroke="#36485E" strokeWidth="1.4">
            <rect x="-6.8" y="-4.2" width="9.2" height="8" rx="3.6" />
            <rect x="5.6" y="-4.2" width="9" height="8" rx="3.6" />
            <line x1="2.4" y1="-0.8" x2="5.6" y2="-0.8" />
            <line x1="-14" y1="-1" x2="-6.8" y2="-0.8" />
          </g>
        )}

        {/* Expressive Mouth */}
        {(mood === 'greet' || mood === 'joy') && (
          <g>
            <path
              d="M -0.5 9.8 Q 4.5 10.4 9.2 9.4 Q 8.6 15.8 4 15.8 Q -0.4 15.2 -0.5 9.8 Z"
              fill="#D46A5A"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M 1.4 14.5 Q 4.2 12.8 7 14.4" fill="#F09A8C" />
          </g>
        )}
        {mood === 'talk' && (
          <ellipse
            cx="4.4"
            cy="11.8"
            rx="3.4"
            ry="2.5"
            fill="#D46A5A"
            stroke={INK}
            strokeWidth="1.6"
          />
        )}
        {(mood === 'smile' || mood === 'listen' || mood === 'empathy') && (
          <path
            d="M -0.2 10.5 Q 4.5 14.6 9 10.2"
            fill="none"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        )}
        {mood === 'apology' && (
          <path
            d="M 1.4 12.6 Q 4.3 10.2 7.2 12.6 Q 4.3 14.4 1.4 12.6 Z"
            fill="#D46A5A"
            stroke={INK}
            strokeWidth="1.5"
          />
        )}
        {mood === 'ponder' && (
          <path
            d="M 1.8 11.8 Q 4.8 11 7.2 12.2"
            fill="none"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        )}

        {/* Front sculpted hair / cap */}
        {hairStyle === 'tousled' && (
          <path
            d="M -16 -2 C -19 -14 -14 -24 -6 -26 L -8 -29 L -1 -27 C 6 -29 15 -25 19 -16 L 22 -18 L 19 -10 C 14 -14 8 -13 3 -17 C 0 -11 -6 -10 -12 -12 L -13 -2 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        )}
        {(hairStyle === 'bob' || hairStyle === 'long-waves') && (
          <path
            d="M -16 -3 C -18 -18 -7 -26 5 -25 C 15 -24 20 -16 19 -8 C 13 -12 8 -14 3 -18 C -2 -11 -8 -10 -14 -9 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        )}
        {(hairStyle === 'ponytail' || hairStyle === 'bun') && (
          <path
            d="M -16 -1 C -18 -18 -6 -26 5 -25 C 14 -24 19 -16 19 -9 C 12 -14 4 -15 -3 -12 C -9 -10 -12 -6 -14 0 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        )}
        {hairStyle === 'curls' && (
          <path
            d="M -16 -4 C -18 -16 -11 -26 -2 -25 C 4 -29 12 -27 16 -21 C 21 -19 22 -11 18 -8 C 13 -12 8 -11 4 -14 C -1 -10 -7 -10 -13 -7 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        )}
        {hairStyle === 'side-part' && (
          <path
            d="M -16 0 C -18 -17 -8 -26 4 -25 C 14 -24 19 -17 19 -10 C 11 -15 0 -16 -8 -13 L -12 -18 C -13 -12 -13 -5 -14 1 Z"
            fill={hair.fill}
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        )}
        {hairStyle === 'cap' && (
          <g>
            <path
              d="M -16 -3 C -16 -12 -12 -16 -8 -14 L -13 -1 Z"
              fill={hair.fill}
              stroke={INK}
              strokeWidth="1.6"
            />
            <path
              d="M -17 -9 C -17 -23 -4 -27 7 -25 C 16 -24 19 -17 19 -10 Z"
              fill="#8DA0AD"
              stroke={INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M 4 -11 C 14 -13 24 -11 27 -7 C 21 -5 12 -7 2 -9 Z"
              fill="#728694"
              stroke={INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>

      {/* 5. Near arm (-x outer shoulder, in front of torso) */}
      <CharacterArm
        side="near"
        pose={nearArm}
        sleeveColor={sleeveColor}
        trimColor={outfit.trim}
        skinColor={skin.base}
      />
    </g>
  );
};

/* ============================================================================
 * SCENE WORLDS 1–15 (Full-Bleed Layered Backgrounds + Interacting Characters)
 * ========================================================================== */

function renderLegacySceneWorld(
  scene: LegacySpotSceneKey,
  c: CastProfile,
  uid: string
): React.ReactNode {
  switch (scene) {
    case 'morning-street': {
      const skyId = `${uid}-morn-sky`;
      return (
        <g>
          <defs>
            <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF5D9" />
              <stop offset="68%" stopColor="#FDE2AC" />
              <stop offset="100%" stopColor="#F9D59B" />
            </linearGradient>
          </defs>
          <rect x="-25" y="-25" width="410" height="290" fill={`url(#${skyId})`} />
          <SunGlow cx={180} cy={58} r={21} />
          <Cloud x={64} y={46} s={0.78} opacity={0.85} />
          <Cloud x={302} y={42} s={0.72} opacity={0.82} />

          {/* Distant neighborhood rowhouses & morning greenery */}
          <g opacity="0.88">
            <rect x="18" y="102" width="56" height="86" rx="2" fill="#F2D2B6" stroke={INK} strokeWidth="1.4" />
            <polygon points="14,102 46,78 78,102" fill="#D98368" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="34" y="116" width="12" height="16" rx="1.5" fill="#FAF6EE" stroke={INK} strokeWidth="1.2" />
            <rect x="52" y="116" width="12" height="16" rx="1.5" fill="#FAF6EE" stroke={INK} strokeWidth="1.2" />

            <rect x="288" y="96" width="58" height="92" rx="2" fill="#E9D8C0" stroke={INK} strokeWidth="1.4" />
            <polygon points="284,96 317,74 350,96" fill="#7D9B8C" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="304" y="112" width="13" height="17" rx="1.5" fill="#FAF6EE" stroke={INK} strokeWidth="1.2" />
            <rect x="323" y="112" width="13" height="17" rx="1.5" fill="#FAF6EE" stroke={INK} strokeWidth="1.2" />
          </g>
          <path
            d="M -25 182 Q 90 162 185 176 T 385 172 V 265 H -25 Z"
            fill="#B7D5AE"
          />
          <ParkTree x={84} y={138} s={0.68} foliage="#87B882" shade="#6D9E68" />
          <ParkTree x={278} y={140} s={0.64} foliage="#8FBE89" shade="#73A36E" />

          {/* Neighborhood sidewalk */}
          <rect x="-25" y="184" width="410" height="80" fill="#EADBC3" stroke={INK} strokeWidth="1.6" />
          <line x1="-25" y1="191" x2="385" y2="191" stroke="#D5C2A5" strokeWidth="2" />

          {/* Greeting neighbors */}
          <Person
            x={106}
            y={98}
            facing={1}
            tilt={-2}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="greet"
            farArm="wave"
            nearArm="pocket"
            bagStrap
          />
          <Person
            x={254}
            y={100}
            facing={-1}
            tilt={2}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="smile"
            farArm="wave"
            nearArm="coffee"
          />
        </g>
      );
    }

    case 'afternoon-park': {
      const skyId = `${uid}-park-sky`;
      return (
        <g>
          <defs>
            <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D7EEFC" />
              <stop offset="100%" stopColor="#F2FAFE" />
            </linearGradient>
          </defs>
          <rect x="-25" y="-25" width="410" height="290" fill={`url(#${skyId})`} />
          <circle cx="308" cy="44" r="18" fill="#FFE074" opacity="0.9" />
          <Cloud x={82} y={42} s={0.85} />
          <Cloud x={216} y={34} s={0.68} />

          {/* Layered sunlit park hills */}
          <path
            d="M -25 156 Q 95 124 210 148 T 385 138 V 265 H -25 Z"
            fill="#B5DAB2"
            stroke={INK}
            strokeWidth="1.4"
          />
          <path
            d="M -25 176 Q 130 154 250 170 T 385 164 V 265 H -25 Z"
            fill="#92C38E"
            stroke={INK}
            strokeWidth="1.5"
          />
          {/* Winding sandy park path */}
          <path
            d="M 142 164 Q 178 192 152 265 H 228 Q 206 194 196 164 Z"
            fill="#F1E0C5"
            stroke={INK}
            strokeWidth="1.4"
          />

          {/* Park bench & lush trees */}
          <g transform="translate(180, 152)">
            <rect x="-28" y="-10" width="56" height="6" rx="2" fill="#C68B59" stroke={INK} strokeWidth="1.4" />
            <rect x="-28" y="-1" width="56" height="5" rx="2" fill="#C68B59" stroke={INK} strokeWidth="1.4" />
            <rect x="-31" y="6" width="62" height="5" rx="2" fill="#B07646" stroke={INK} strokeWidth="1.4" />
            <line x1="-22" y1="-10" x2="-22" y2="18" stroke={INK} strokeWidth="2" />
            <line x1="22" y1="-10" x2="22" y2="18" stroke={INK} strokeWidth="2" />
          </g>
          <ParkTree x={52} y={118} s={0.95} />
          <ParkTree x={312} y={122} s={0.88} foliage="#88BA83" shade="#6B9E67" />

          <Person
            x={108}
            y={100}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="talk"
            farArm="open-palm"
            nearArm="pocket"
            glasses={c.glassesA}
          />
          <Person
            x={252}
            y={101}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="smile"
            farArm="open-palm"
            nearArm="bag"
          />
        </g>
      );
    }

    case 'evening-night': {
      const skyId = `${uid}-night-sky`;
      return (
        <g>
          <defs>
            <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1F2F4F" />
              <stop offset="62%" stopColor="#3B4E76" />
              <stop offset="100%" stopColor="#656388" />
            </linearGradient>
          </defs>
          <rect x="-25" y="-25" width="410" height="290" fill={`url(#${skyId})`} />

          {/* Crescent moon & twinkling evening stars */}
          <path
            d="M 82 32 A 16 16 0 1 1 66 54 A 12.5 12.5 0 1 0 82 32 Z"
            fill="#FFE48F"
            stroke={INK}
            strokeWidth="1.3"
          />
          {[
            [42, 38],
            [132, 28],
            [236, 32],
            [308, 44],
            [274, 24],
          ].map(([sx, sy], idx) => (
            <path
              key={idx}
              d={`M ${sx} ${(sy ?? 0) - 4} L ${(sx ?? 0) + 1.2} ${(sy ?? 0) - 1.2} L ${(sx ?? 0) + 4} ${sy} L ${(sx ?? 0) + 1.2} ${(sy ?? 0) + 1.2} L ${sx} ${(sy ?? 0) + 4} L ${(sx ?? 0) - 1.2} ${(sy ?? 0) + 1.2} L ${(sx ?? 0) - 4} ${sy} L ${(sx ?? 0) - 1.2} ${(sy ?? 0) - 1.2} Z`}
              fill="#FFF0B8"
            />
          ))}

          {/* Quiet twilight town skyline with warm glowing windows */}
          <g fill="#2A3856" stroke={INK} strokeWidth="1.4">
            <rect x="14" y="114" width="58" height="76" />
            <rect x="72" y="128" width="52" height="62" />
            <rect x="242" y="118" width="56" height="72" />
            <rect x="298" y="104" width="54" height="86" />
          </g>
          <g fill="#FFE18C" opacity="0.85">
            <rect x="26" y="126" width="9" height="12" rx="1" />
            <rect x="44" y="126" width="9" height="12" rx="1" />
            <rect x="26" y="146" width="9" height="12" rx="1" />
            <rect x="256" y="132" width="9" height="12" rx="1" />
            <rect x="312" y="120" width="9" height="12" rx="1" />
            <rect x="328" y="140" width="9" height="12" rx="1" />
          </g>

          {/* Vintage streetlamp & warm golden light cone */}
          <polygon
            points="172,56 188,56 244,196 116,196"
            fill="#FFE494"
            opacity="0.22"
          />
          <line x1="180" y1="54" x2="180" y2="190" stroke="#1E2836" strokeWidth="4" />
          <path
            d="M 168 54 H 192 L 188 68 H 172 Z"
            fill="#FFE58F"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M 164 54 Q 180 44 196 54 Z" fill="#2A384C" stroke={INK} strokeWidth="1.6" />

          {/* Evening sidewalk */}
          <rect x="-25" y="188" width="410" height="76" fill="#46536B" stroke={INK} strokeWidth="1.6" />

          <Person
            x={108}
            y={100}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={3}
            outfitKind="overshirt"
            mood="smile"
            farArm="wave"
            nearArm="pocket"
          />
          <Person
            x={252}
            y={101}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={1}
            outfitKind="sweater"
            mood="greet"
            farArm="wave"
            nearArm="down"
          />
        </g>
      );
    }

    case 'group-gathering': {
      return (
        <g>
          {/* Warm sunlit courtyard terrace with festoon string lights */}
          <rect x="-25" y="-25" width="410" height="290" fill="#FCF0DA" />
          <rect x="-25" y="186" width="410" height="78" fill="#E6D2B5" stroke={INK} strokeWidth="1.6" />
          <ArchedWindow x={142} y={44} w={74} h={94} sky="#DCECFB" />

          {/* Overhead café string lights */}
          <path
            d="M -10 22 Q 95 44 180 26 Q 268 44 370 20"
            fill="none"
            stroke={INK}
            strokeWidth="1.4"
          />
          {[36, 86, 134, 180, 228, 278, 326].map((bx) => (
            <circle
              key={bx}
              cx={bx}
              cy={bx === 180 ? 28 : 34}
              r="4.5"
              fill="#FFE07D"
              stroke={INK}
              strokeWidth="1.3"
            />
          ))}

          <PottedPlant x={30} y={160} s={0.85} />
          <PottedPlant x={334} y={162} s={0.8} pot="#B67856" />

          {/* 4-person friendly gathering: arriving speaker on left + 3 welcoming friends */}
          <Person
            x={72}
            y={102}
            facing={1}
            scale={0.95}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="greet"
            farArm="wave"
            nearArm="pocket"
            bagStrap
          />
          <Person
            x={172}
            y={106}
            facing={-1}
            scale={0.9}
            skinIdx={c.skinC}
            hairShadeIdx={c.hairShadeC}
            hairStyle={c.hairC}
            outfitIdx={c.outfitC}
            outfitKind="sweater"
            mood="joy"
            farArm="wave"
            nearArm="down"
          />
          <Person
            x={236}
            y={99}
            facing={-1}
            scale={0.93}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="greet"
            farArm="open-palm"
            nearArm="coffee"
          />
          <Person
            x={298}
            y={105}
            facing={-1}
            scale={0.91}
            skinIdx={c.skinD}
            hairShadeIdx={c.hairShadeD}
            hairStyle={c.hairD}
            outfitIdx={c.outfitD}
            outfitKind="blazer"
            mood="smile"
            farArm="wave"
            nearArm="pocket"
          />
        </g>
      );
    }

    case 'reunion-hug': {
      return (
        <g>
          {/* Warm sunny plaza colonnade */}
          <rect x="-25" y="-25" width="410" height="290" fill="#FBEED7" />
          <ArchedWindow x={40} y={38} w={68} h={94} sky="#DDECFB" />
          <ArchedWindow x={252} y={38} w={68} h={94} sky="#DDECFB" />
          <rect x="-25" y="184" width="410" height="80" fill="#E7D3B6" stroke={INK} strokeWidth="1.6" />

          {/* Joyful reunion burst lines in upper center */}
          <g stroke="#E9A33A" strokeWidth="2.4" strokeLinecap="round">
            <line x1="180" y1="46" x2="180" y2="34" />
            <line x1="164" y1="52" x2="155" y2="43" />
            <line x1="196" y1="52" x2="205" y2="43" />
          </g>
          <PottedPlant x={32} y={160} s={0.82} />

          {/* Two close friends leaning in with open embrace arms */}
          <Person
            x={124}
            y={99}
            facing={1}
            tilt={4}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="joy"
            farArm="hug-reach"
            nearArm="hug-reach"
            bagStrap
          />
          <Person
            x={236}
            y={100}
            facing={-1}
            tilt={-4}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="joy"
            farArm="hug-reach"
            nearArm="hug-reach"
          />
        </g>
      );
    }

    case 'cafe-counter': {
      return (
        <g>
          {/* Warm ochre café interior */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F5E9CF" />
          <HangingLamp x={108} drop={30} shade="#C97450" />
          <HangingLamp x={262} drop={26} shade="#6B8F80" />

          {/* Visual café board (mug + pastry icons, zero letters) & wooden coffee shelf */}
          <rect
            x="154"
            y="28"
            width="68"
            height="46"
            rx="4"
            fill="#364844"
            stroke={INK}
            strokeWidth="1.6"
          />
          <path d="M 166 44 H 178 V 55 Q 172 60 166 55 Z" fill="#FAF3E3" />
          <path d="M 178 46 C 182 46 182 53 178 53" fill="none" stroke="#FAF3E3" strokeWidth="1.5" />
          <line x1="188" y1="45" x2="210" y2="45" stroke="#E5D5B5" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="188" y1="53" x2="205" y2="53" stroke="#E5D5B5" strokeWidth="2.2" strokeLinecap="round" />

          {/* Back shelf with canisters */}
          <line x1="20" y1="78" x2="82" y2="78" stroke="#B6854D" strokeWidth="4" strokeLinecap="round" />
          <rect x="28" y="58" width="13" height="19" rx="2" fill="#7D9A8B" stroke={INK} strokeWidth="1.4" />
          <rect x="46" y="54" width="14" height="23" rx="2" fill="#D49A45" stroke={INK} strokeWidth="1.4" />
          <rect x="64" y="60" width="12" height="17" rx="2" fill="#C96D52" stroke={INK} strokeWidth="1.4" />

          {/* Barista & Customer */}
          <Person
            x={110}
            y={96}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={0}
            outfitKind="apron"
            mood="smile"
            farArm="mug-offer"
            nearArm="desk-rest"
          />
          <Person
            x={254}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="greet"
            farArm="open-palm"
            nearArm="bag"
            glasses={c.glassesB}
          />

          {/* Foreground oak café counter + espresso machine + pastry dome */}
          <rect x="-25" y="172" width="235" height="92" fill="#C9965B" stroke={INK} strokeWidth="1.7" />
          <rect x="-25" y="168" width="242" height="8" rx="2" fill="#E6C391" stroke={INK} strokeWidth="1.7" />

          {/* Espresso machine on left of counter */}
          <g transform="translate(36, 128)">
            <rect x="0" y="0" width="44" height="40" rx="4" fill="#88A599" stroke={INK} strokeWidth="1.6" />
            <rect x="4" y="5" width="36" height="8" rx="2" fill="#FAF6EE" stroke={INK} strokeWidth="1.3" />
            <rect x="14" y="16" width="16" height="9" rx="1.5" fill="#43525E" />
            <line x1="22" y1="25" x2="32" y2="29" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="15" y="29" width="12" height="10" rx="1.5" fill="#FAF6EE" stroke={INK} strokeWidth="1.3" />
          </g>

          {/* Glass pastry cloche */}
          <g transform="translate(186, 154)">
            <path d="M -16 14 A 16 14 0 0 1 16 14 Z" fill="#EDF5FA" fillOpacity="0.65" stroke={INK} strokeWidth="1.4" />
            <circle cx="0" cy="-1" r="2.5" fill="#FAF6EE" stroke={INK} strokeWidth="1.3" />
            <ellipse cx="0" cy="11" rx="9" ry="4" fill="#D58E49" stroke={INK} strokeWidth="1.3" />
            <rect x="-19" y="13" width="38" height="3.5" rx="1.5" fill="#FAF6EE" stroke={INK} strokeWidth="1.4" />
          </g>
        </g>
      );
    }

    case 'restaurant-table': {
      return (
        <g>
          {/* Cozy warm bistro dining room */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F6E8D5" />
          <ArchedWindow x={144} y={32} w={72} h={92} sky="#E3EFFB" />
          <HangingLamp x={180} drop={22} shade="#D47451" />

          {/* Framed botanical art on side walls */}
          <rect x="34" y="50" width="36" height="46" rx="3" fill="#FAF6EE" stroke={INK} strokeWidth="1.5" />
          <path d="M 52 84 V 62 M 52 74 L 45 68 M 52 69 L 59 63" stroke="#6E9975" strokeWidth="2" strokeLinecap="round" />
          <rect x="290" y="50" width="36" height="46" rx="3" fill="#FAF6EE" stroke={INK} strokeWidth="1.5" />
          <circle cx="308" cy="72" r="9" fill="#E9B869" opacity="0.75" />

          {/* Upholstered bistro booth backs */}
          <rect x="18" y="128" width="54" height="96" rx="10" fill="#A95347" stroke={INK} strokeWidth="1.7" />
          <rect x="288" y="128" width="54" height="96" rx="10" fill="#A95347" stroke={INK} strokeWidth="1.7" />

          {/* Two diners seated across the table */}
          <Person
            x={96}
            y={98}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="blazer"
            mood="talk"
            farArm="open-palm"
            nearArm="desk-rest"
          />
          <Person
            x={264}
            y={99}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="smile"
            farArm="desk-rest"
            nearArm="coffee"
          />

          {/* Clothed bistro table + plates, glasses, and bud vase */}
          <rect x="92" y="176" width="176" height="88" rx="4" fill="#C28D59" stroke={INK} strokeWidth="1.7" />
          <path
            d="M 86 172 H 274 L 268 194 Q 225 186 180 194 Q 135 186 92 194 Z"
            fill="#FAF7F0"
            stroke={INK}
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Meal plates & water glasses */}
          <ellipse cx="136" cy="170" rx="20" ry="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <ellipse cx="136" cy="169" rx="11" ry="3" fill="#DE8352" />
          <ellipse cx="224" cy="170" rx="20" ry="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <ellipse cx="224" cy="169" rx="11" ry="3" fill="#7CA878" />
          <rect x="161" y="156" width="9" height="14" rx="1.5" fill="#DCEEFB" stroke={INK} strokeWidth="1.4" />
          <rect x="192" y="156" width="9" height="14" rx="1.5" fill="#DCEEFB" stroke={INK} strokeWidth="1.4" />
          <path d="M 176 170 L 178 156 H 182 L 184 170 Z" fill="#D98B5F" stroke={INK} strokeWidth="1.3" />
          <circle cx="180" cy="150" r="4.5" fill="#F09480" stroke={INK} strokeWidth="1.2" />
        </g>
      );
    }

    case 'kitchen-cooking': {
      return (
        <g>
          {/* Sunny home kitchen */}
          <rect x="-25" y="-25" width="410" height="290" fill="#FBF3E4" />

          {/* Subtle tile backsplash band */}
          <rect x="-25" y="96" width="410" height="78" fill="#F3ECE0" />
          <path
            d="M 0 116 H 360 M 0 136 H 360 M 0 156 H 360 M 60 96 V 174 M 120 96 V 174 M 180 96 V 174 M 240 96 V 174 M 300 96 V 174"
            stroke="#DFD5C3"
            strokeWidth="1"
          />

          {/* Upper wood kitchen cabinets + range hood */}
          <rect x="14" y="16" width="96" height="58" rx="3" fill="#DFB883" stroke={INK} strokeWidth="1.6" />
          <line x1="62" y1="16" x2="62" y2="74" stroke={INK} strokeWidth="1.5" />
          <line x1="55" y1="54" x2="55" y2="64" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="69" y1="54" x2="69" y2="64" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

          <path
            d="M 152 10 H 208 L 224 58 H 136 Z"
            fill="#CBD6DF"
            stroke={INK}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Utensil rail */}
          <line x1="254" y1="74" x2="332" y2="74" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="274" y1="74" x2="274" y2="96" stroke={INK} strokeWidth="1.6" />
          <circle cx="274" cy="100" r="5" fill="#9AA8B5" stroke={INK} strokeWidth="1.4" />
          <line x1="306" y1="74" x2="306" y2="95" stroke={INK} strokeWidth="1.6" />
          <rect x="301" y="95" width="10" height="8" rx="1.5" fill="#9AA8B5" stroke={INK} strokeWidth="1.4" />

          {/* Two people cooking & chatting */}
          <Person
            x={106}
            y={96}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={4}
            outfitKind="apron"
            mood="joy"
            farArm="open-palm"
            nearArm="desk-rest"
          />
          <Person
            x={256}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="smile"
            farArm="desk-rest"
            nearArm="coffee"
          />

          {/* Kitchen counter + steaming coral Dutch oven pot + cutting board with produce */}
          <rect x="-25" y="172" width="410" height="92" fill="#E4C89E" stroke={INK} strokeWidth="1.7" />
          <rect x="-25" y="168" width="410" height="7" fill="#FAF6EE" stroke={INK} strokeWidth="1.7" />

          {/* Steaming Dutch oven */}
          <g transform="translate(168, 152)">
            <SteamWisps x={0} y={-8} color="#9BA8B4" />
            <rect x="-20" y="0" width="40" height="18" rx="4" fill="#D96B4E" stroke={INK} strokeWidth="1.6" />
            <path d="M -22 -2 H 22 L 18 -6 H -18 Z" fill="#E78367" stroke={INK} strokeWidth="1.5" />
            <circle cx="0" cy="-8" r="2.5" fill={INK} />
            <line x1="-24" y1="5" x2="-20" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <line x1="20" y1="5" x2="24" y2="5" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          </g>

          {/* Cutting board + fresh tomato & greens */}
          <rect x="218" y="163" width="38" height="6" rx="2" fill="#C68E53" stroke={INK} strokeWidth="1.4" />
          <circle cx="228" cy="159" r="5" fill="#DE5D4E" stroke={INK} strokeWidth="1.3" />
          <circle cx="242" cy="159" r="5.5" fill="#6DA469" stroke={INK} strokeWidth="1.3" />
        </g>
      );
    }

    case 'grocery-checkout': {
      return (
        <g>
          {/* Bright neighborhood market */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F1F6EC" />

          {/* Stocked market shelves in background */}
          <g>
            <rect x="18" y="34" width="112" height="92" rx="3" fill="#FAF7EF" stroke={INK} strokeWidth="1.5" />
            <line x1="18" y1="64" x2="130" y2="64" stroke="#C59862" strokeWidth="3.5" />
            <line x1="18" y1="94" x2="130" y2="94" stroke="#C59862" strokeWidth="3.5" />
            {/* Colorful jars & boxes (pure color blocks) */}
            <rect x="28" y="44" width="14" height="18" rx="2" fill="#E39A46" stroke={INK} strokeWidth="1.3" />
            <rect x="46" y="42" width="16" height="20" rx="2" fill="#6D9B7C" stroke={INK} strokeWidth="1.3" />
            <rect x="68" y="46" width="14" height="16" rx="2" fill="#D96B52" stroke={INK} strokeWidth="1.3" />
            <rect x="88" y="43" width="18" height="19" rx="2" fill="#5D84B2" stroke={INK} strokeWidth="1.3" />
            <circle cx="38" cy="86" r="6.5" fill="#E2634F" stroke={INK} strokeWidth="1.3" />
            <circle cx="52" cy="86" r="6.5" fill="#E2634F" stroke={INK} strokeWidth="1.3" />
            <circle cx="76" cy="86" r="6.5" fill="#F0AD42" stroke={INK} strokeWidth="1.3" />
            <circle cx="90" cy="86" r="6.5" fill="#82B366" stroke={INK} strokeWidth="1.3" />
          </g>

          <HangingLamp x={228} drop={26} shade="#6B8F80" />

          {/* Friendly clerk & shopper */}
          <Person
            x={106}
            y={96}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={4}
            outfitKind="apron"
            mood="smile"
            farArm="open-palm"
            nearArm="desk-rest"
          />
          <Person
            x={256}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="greet"
            farArm="open-palm"
            nearArm="bag"
          />

          {/* Checkout counter + POS screen + packed grocery bag */}
          <rect x="-25" y="172" width="248" height="92" fill="#D5DFE3" stroke={INK} strokeWidth="1.7" />
          <rect x="-25" y="167" width="252" height="7" fill="#526273" stroke={INK} strokeWidth="1.6" />

          {/* POS checkout screen with green checkmark */}
          <g transform="translate(154, 140)">
            <rect x="0" y="0" width="28" height="21" rx="3" fill="#FAF8F3" stroke={INK} strokeWidth="1.6" />
            <rect x="4" y="4" width="20" height="13" rx="1.5" fill="#DCEEF3" />
            <path d="M 10 10.5 L 13 13.5 L 18.5 7.5" fill="none" stroke="#478C63" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="14" y1="21" x2="14" y2="27" stroke={INK} strokeWidth="2.5" />
          </g>

          {/* Kraft grocery bag with baguette & greens */}
          <g transform="translate(198, 136)">
            <ellipse cx="4" cy="0" rx="5" ry="12" transform="rotate(-14 4 0)" fill="#E3AE62" stroke={INK} strokeWidth="1.4" />
            <circle cx="15" cy="2" r="7" fill="#6DA469" stroke={INK} strokeWidth="1.4" />
            <rect x="-4" y="4" width="26" height="27" rx="1.5" fill="#D9B27C" stroke={INK} strokeWidth="1.6" />
          </g>
        </g>
      );
    }

    case 'office-desk': {
      return (
        <g>
          {/* Bright sunlit modern workspace */}
          <rect x="-25" y="-25" width="410" height="290" fill="#ECF3FA" />

          {/* Wide office window with greenery & sky */}
          <rect x="26" y="24" width="136" height="92" rx="4" fill="#D8ECFC" stroke={INK} strokeWidth="1.6" />
          <circle cx="132" cy="46" r="11" fill="#FFE07D" opacity="0.85" />
          <path d="M 28 98 Q 76 80 160 96 V 114 H 28 Z" fill="#A6CFA4" opacity="0.75" />
          <line x1="94" y1="24" x2="94" y2="116" stroke="#FAF7F0" strokeWidth="3.5" />
          <line x1="26" y1="72" x2="162" y2="72" stroke="#FAF7F0" strokeWidth="3.5" />

          <WallClock cx={204} cy={46} r={15} />

          {/* Office bookshelf */}
          <line x1="258" y1="74" x2="338" y2="74" stroke="#B68B59" strokeWidth="4" strokeLinecap="round" />
          <rect x="266" y="50" width="10" height="23" rx="1.5" fill="#5D84B2" stroke={INK} strokeWidth="1.3" />
          <rect x="278" y="47" width="11" height="26" rx="1.5" fill="#D48B4C" stroke={INK} strokeWidth="1.3" />
          <rect x="292" y="52" width="10" height="21" rx="1.5" fill="#6E9985" stroke={INK} strokeWidth="1.3" />
          <PottedPlant x={322} y={58} s={0.55} />

          {/* Seated coworker & visiting colleague */}
          <Person
            x={102}
            y={98}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="blazer"
            mood="talk"
            farArm="open-palm"
            nearArm="desk-rest"
            glasses={c.glassesA}
          />
          <Person
            x={256}
            y={96}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="smile"
            farArm="open-palm"
            nearArm="coffee"
          />

          {/* Clean wood desk + sleek monitor + pen cup */}
          <rect x="-25" y="174" width="235" height="90" fill="#DFC39B" stroke={INK} strokeWidth="1.7" />
          <rect x="-25" y="170" width="239" height="6" fill="#F2DEC0" stroke={INK} strokeWidth="1.6" />

          <g transform="translate(148, 128)">
            <rect x="0" y="0" width="48" height="33" rx="3" fill="#3B4D63" stroke={INK} strokeWidth="1.6" />
            <rect x="3.5" y="3.5" width="41" height="24" rx="1.5" fill="#E6F2FC" />
            <rect x="8" y="8" width="14" height="15" rx="1" fill="#8AB8E6" />
            <rect x="25" y="8" width="15" height="6" rx="1" fill="#F0B57D" />
            <rect x="25" y="17" width="15" height="6" rx="1" fill="#9BCBA3" />
            <rect x="20" y="33" width="8" height="9" fill="#9AA8B6" stroke={INK} strokeWidth="1.4" />
            <rect x="13" y="41" width="22" height="3" rx="1" fill="#9AA8B6" stroke={INK} strokeWidth="1.4" />
          </g>
        </g>
      );
    }

    case 'meeting-board': {
      return (
        <g>
          {/* Collaborative meeting room */}
          <rect x="-25" y="-25" width="410" height="290" fill="#EEF3F9" />

          {/* Framed conference whiteboard with visual bar-chart & trend arrow */}
          <rect
            x="108"
            y="24"
            width="142"
            height="94"
            rx="5"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="1.8"
          />
          <rect x="104" y="116" width="150" height="5" rx="2" fill="#CBD5E1" stroke={INK} strokeWidth="1.5" />

          {/* Chart bars + rising trend arrow + visual sticky squares */}
          <line x1="124" y1="98" x2="196" y2="98" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <rect x="132" y="76" width="13" height="22" rx="1.5" fill="#76A5D1" stroke={INK} strokeWidth="1.3" />
          <rect x="152" y="62" width="13" height="36" rx="1.5" fill="#6AA38B" stroke={INK} strokeWidth="1.3" />
          <rect x="172" y="46" width="13" height="52" rx="1.5" fill="#E2845C" stroke={INK} strokeWidth="1.3" />
          <path
            d="M 130 68 L 154 52 L 182 36 M 174 35 L 183 35 L 182 44"
            fill="none"
            stroke="#D49B43"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="210" y="40" width="22" height="18" rx="2" fill="#FFF0A8" stroke={INK} strokeWidth="1.3" />
          <rect x="210" y="66" width="22" height="18" rx="2" fill="#FFD6C9" stroke={INK} strokeWidth="1.3" />

          {/* 3-person meeting: Presenter on left + 2 engaged teammates on right */}
          <Person
            x={72}
            y={98}
            facing={1}
            scale={0.95}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={2}
            outfitKind="blazer"
            mood="talk"
            farArm="point-up"
            nearArm="pocket"
          />
          <Person
            x={224}
            y={104}
            facing={-1}
            scale={0.92}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="listen"
            farArm="desk-rest"
            nearArm="chin"
            glasses={c.glassesB}
          />
          <Person
            x={296}
            y={101}
            facing={-1}
            scale={0.93}
            skinIdx={c.skinC}
            hairShadeIdx={c.hairShadeC}
            hairStyle={c.hairC}
            outfitIdx={c.outfitC}
            outfitKind="sweater"
            mood="smile"
            farArm="open-palm"
            nearArm="coffee"
          />

          {/* Foreground conference table edge */}
          <rect x="-25" y="186" width="410" height="78" fill="#D7B992" stroke={INK} strokeWidth="1.7" />
        </g>
      );
    }

    case 'video-call': {
      const clipTile = `${uid}-vid-tile`;
      return (
        <g>
          <defs>
            <clipPath id={clipTile}>
              <rect x="176" y="38" width="158" height="114" rx="6" />
            </clipPath>
          </defs>
          {/* Cozy home-office wall */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F5EEE3" />
          <PottedPlant x={34} y={148} s={0.82} />

          {/* Floating remote video-call window frame */}
          <rect
            x="176"
            y="24"
            width="158"
            height="128"
            rx="8"
            fill="#FFFFFF"
            stroke={INK}
            strokeWidth="1.8"
          />
          {/* Window header bar with colored status dots */}
          <rect
            x="176"
            y="24"
            width="158"
            height="15"
            rx="6"
            fill="#E2EAF3"
            stroke={INK}
            strokeWidth="1.5"
          />
          <circle cx="187" cy="31.5" r="2.5" fill="#E2735E" />
          <circle cx="196" cy="31.5" r="2.5" fill="#F0BD4F" />
          <circle cx="205" cy="31.5" r="2.5" fill="#63B279" />

          {/* Remote speaker rendered inside the video tile */}
          <g clipPath={`url(#${clipTile})`}>
            <rect x="176" y="38" width="158" height="114" fill="#E6F1FA" />
            <rect x="190" y="50" width="38" height="44" rx="2" fill="#FAF6EE" stroke={INK} strokeWidth="1.2" />
            <Person
              x={258}
              y={88}
              facing={-1}
              scale={0.82}
              skinIdx={c.skinB}
              hairShadeIdx={c.hairShadeB}
              hairStyle={c.hairB}
              outfitIdx={c.outfitB}
              outfitKind="sweater"
              mood="greet"
              farArm="wave"
              nearArm="down"
            />
          </g>
          <rect
            x="176"
            y="38"
            width="158"
            height="114"
            rx="4"
            fill="none"
            stroke={INK}
            strokeWidth="1.5"
          />
          {/* Subtle call control pill at bottom of video tile */}
          <rect x="234" y="139" width="42" height="9" rx="4.5" fill="#263445" opacity="0.72" />
          <circle cx="245" cy="143.5" r="2.2" fill="#FAF7F0" />
          <circle cx="255" cy="143.5" r="2.2" fill="#FAF7F0" />
          <circle cx="265" cy="143.5" r="2.2" fill="#E26B53" />

          {/* Local speaker at desk with open laptop */}
          <Person
            x={94}
            y={98}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="smile"
            farArm="wave"
            nearArm="desk-rest"
          />

          {/* Foreground desk + open laptop */}
          <rect x="-25" y="176" width="230" height="88" fill="#D8B68B" stroke={INK} strokeWidth="1.7" />
          <g transform="translate(122, 138)">
            <polygon
              points="18,0 56,0 46,36 8,36"
              fill="#55697E"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="18" r="3.5" fill="#DCE9F6" opacity="0.6" />
            <rect x="-12" y="34" width="60" height="4.5" rx="2" fill="#8B9BAE" stroke={INK} strokeWidth="1.5" />
          </g>
        </g>
      );
    }

    case 'phone-call': {
      return (
        <g>
          {/* Split-screen world: Left cozy indoor room | Right breezy outdoor park */}
          <polygon points="-25,-25 202,-25 158,265 -25,265" fill="#FAF0DC" />
          <polygon points="202,-25 385,-25 385,265 158,265" fill="#E1EFFB" />

          {/* Left room window & floor */}
          <ArchedWindow x={22} y={40} w={56} h={78} sky="#DCECFB" />
          <polygon points="-25,186 170,186 158,265 -25,265" fill="#E5CFB0" stroke={INK} strokeWidth="1.5" />

          {/* Right outdoor clouds, tree & grass */}
          <Cloud x={306} y={42} s={0.74} />
          <ParkTree x={326} y={136} s={0.72} />
          <polygon points="170,186 385,186 385,265 158,265" fill="#9BC796" stroke={INK} strokeWidth="1.5" />

          {/* Crisp editorial split divider */}
          <line x1="202" y1="-25" x2="158" y2="265" stroke="#FAF8F2" strokeWidth="6" />
          <line x1="202" y1="-25" x2="158" y2="265" stroke={INK} strokeWidth="1.8" />

          {/* Live voice connection arc overhead */}
          <path
            d="M 112 58 Q 180 18 248 58"
            fill="none"
            stroke="#E59A3C"
            strokeWidth="2.4"
            strokeDasharray="5 5"
            strokeLinecap="round"
          />
          <circle cx="180" cy="38" r="11" fill="#FFF6DC" stroke={INK} strokeWidth="1.5" />
          <path
            d="M 175 40 L 175 36 M 178.5 42 L 178.5 34 M 182 41 L 182 35 M 185.5 39 L 185.5 37"
            stroke="#D97248"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          {/* Two callers connected on their phones */}
          <Person
            x={94}
            y={100}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="sweater"
            mood="talk"
            nearArm="phone-ear"
            farArm="open-palm"
          />
          <Person
            x={264}
            y={100}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="smile"
            nearArm="phone-ear"
            farArm="pocket"
            bagStrap
          />
        </g>
      );
    }

    case 'texting-email': {
      return (
        <g>
          {/* Cozy warm lounge backdrop */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F8EFE0" />
          <ArchedWindow x={28} y={38} w={62} h={84} sky="#E1EFFB" />
          <PottedPlant x={328} y={160} s={0.8} />
          <rect x="-25" y="188" width="410" height="76" fill="#E6D2B6" stroke={INK} strokeWidth="1.6" />

          {/* Floating visual envelope & chat-dots bubbles (zero letters/words) */}
          <path
            d="M 122 86 Q 180 48 238 86"
            fill="none"
            stroke="#94AEC9"
            strokeWidth="1.8"
            strokeDasharray="4 4"
          />
          {/* Envelope icon */}
          <g transform="translate(180, 48)">
            <rect
              x="-20"
              y="-13"
              width="40"
              height="26"
              rx="3"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="1.7"
            />
            <path
              d="M -19 -12 L 0 3 L 19 -12"
              fill="none"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="2" r="3.5" fill="#E06D53" />
          </g>
          {/* Outgoing & incoming chat bubbles with 3 dots */}
          <g transform="translate(144, 82)">
            <rect x="-18" y="-10" width="36" height="20" rx="8" fill="#E3EFFD" stroke={INK} strokeWidth="1.5" />
            <circle cx="-7" cy="0" r="2" fill="#4B75A8" />
            <circle cx="0" cy="0" r="2" fill="#4B75A8" />
            <circle cx="7" cy="0" r="2" fill="#4B75A8" />
          </g>
          <g transform="translate(216, 86)">
            <rect x="-18" y="-10" width="36" height="20" rx="8" fill="#FDECE5" stroke={INK} strokeWidth="1.5" />
            <line x1="-9" y1="-2" x2="9" y2="-2" stroke="#D16E52" strokeWidth="2" strokeLinecap="round" />
            <line x1="-9" y1="3" x2="4" y2="3" stroke="#D16E52" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Two people messaging happily on smartphones */}
          <Person
            x={94}
            y={100}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="smile"
            farArm="phone-front"
            nearArm="pocket"
          />
          <Person
            x={266}
            y={100}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="joy"
            farArm="phone-front"
            nearArm="down"
          />
        </g>
      );
    }

    case 'transit-train': {
      return (
        <g>
          {/* Commuter train / subway car interior */}
          <rect x="-25" y="-25" width="410" height="290" fill="#E5ECF4" />
          <rect x="-25" y="138" width="410" height="126" fill="#D4DEE9" stroke={INK} strokeWidth="1.5" />

          {/* Two wide rounded train windows with outdoor landscape */}
          {[32, 200].map((wx) => (
            <g key={wx} transform={`translate(${wx}, 42)`}>
              <rect
                x="0"
                y="0"
                width="128"
                height="78"
                rx="10"
                fill="#D7ECFC"
                stroke={INK}
                strokeWidth="1.8"
              />
              <Cloud x={44} y={24} s={0.55} />
              <path
                d="M 2 62 Q 46 44 92 58 T 126 54 V 76 H 2 Z"
                fill="#9AC798"
              />
              <line x1="18" y1="16" x2="42" y2="16" stroke="#FFFFFF" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
            </g>
          ))}

          {/* Overhead steel grab bar + commuter hand straps */}
          <line x1="-25" y1="22" x2="385" y2="22" stroke="#7B8C9E" strokeWidth="4.5" />
          <line x1="-25" y1="22" x2="385" y2="22" stroke={INK} strokeWidth="1.4" />
          {[68, 152, 212, 294].map((sx) => (
            <g key={sx} transform={`translate(${sx}, 22)`}>
              <line x1="0" y1="0" x2="0" y2="18" stroke={INK} strokeWidth="2" />
              <path
                d="M -6 18 H 6 L 8 30 Q 0 34 -8 30 Z"
                fill="none"
                stroke="#D9834F"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />
            </g>
          ))}

          {/* Transit bench seat backs */}
          <rect x="-10" y="156" width="380" height="36" rx="4" fill="#6488A8" stroke={INK} strokeWidth="1.6" />
          <rect x="-25" y="192" width="410" height="72" fill="#BFCBD8" stroke={INK} strokeWidth="1.6" />

          {/* Commuters chatting on the ride */}
          <Person
            x={110}
            y={99}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="talk"
            farArm="open-palm"
            nearArm="pocket"
            bagStrap
          />
          <Person
            x={250}
            y={100}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="blazer"
            mood="smile"
            farArm="open-palm"
            nearArm="bag"
          />
        </g>
      );
    }

    case 'airport-hotel': {
      return (
        <g>
          {/* Airy modern airport terminal / hotel lobby */}
          <rect x="-25" y="-25" width="410" height="290" fill="#EDF3F8" />

          {/* Panoramic terminal glass wall with sky, clouds & ascending airplane */}
          <rect x="22" y="20" width="316" height="126" rx="6" fill="#D4EAFC" stroke={INK} strokeWidth="1.7" />
          <Cloud x={88} y={56} s={0.78} />
          <Cloud x={268} y={48} s={0.7} />

          {/* Ascending airplane silhouette */}
          <g transform="translate(182, 62) rotate(-14)">
            <path
              d="M -26 2 C -12 -2 12 -2 26 0 C 31 1 32 5 26 6 L -24 6 L -31 -4 L -26 -4 Z"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon
              points="-2,2 -12,15 -4,15 8,4"
              fill="#9CC2E6"
              stroke={INK}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>

          {/* Terminal window mullions */}
          <line x1="126" y1="20" x2="112" y2="146" stroke="#FAF8F4" strokeWidth="3.5" />
          <line x1="234" y1="20" x2="248" y2="146" stroke="#FAF8F4" strokeWidth="3.5" />
          <line x1="22" y1="92" x2="338" y2="92" stroke="#FAF8F4" strokeWidth="3" />

          {/* Polished lobby floor */}
          <rect x="-25" y="182" width="410" height="82" fill="#DCE4EC" stroke={INK} strokeWidth="1.6" />

          {/* Rolling carry-on suitcase in center */}
          <g transform="translate(180, 154)">
            <path d="M -6 -22 V 0 M 6 -22 V 0 M -8 -22 H 8" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <rect x="-15" y="0" width="30" height="38" rx="5" fill="#D97C54" stroke={INK} strokeWidth="1.6" />
            <line x1="-10" y1="10" x2="10" y2="10" stroke="#B9613C" strokeWidth="2" />
            <line x1="-10" y1="26" x2="10" y2="26" stroke="#B9613C" strokeWidth="2" />
            <circle cx="-10" cy="41" r="3" fill={INK} />
            <circle cx="10" cy="41" r="3" fill={INK} />
          </g>

          {/* Traveler & staff/companion */}
          <Person
            x={102}
            y={98}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="smile"
            farArm="open-palm"
            nearArm="pocket"
            bagStrap
          />
          <Person
            x={258}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={2}
            outfitKind="blazer"
            mood="greet"
            farArm="open-palm"
            nearArm="clipboard"
          />
        </g>
      );
    }

    case 'directions-map': {
      return (
        <g>
          {/* Sunny city corner with pastel buildings & crosswalk */}
          <rect x="-25" y="-25" width="410" height="290" fill="#DDF0FC" />
          <Cloud x={118} y={34} s={0.72} />

          {/* Corner building facades with striped cafe awnings */}
          <rect x="-10" y="54" width="84" height="132" fill="#F4DFC4" stroke={INK} strokeWidth="1.5" />
          <path d="M -10 112 H 78 L 72 126 H -10 Z" fill="#D96E53" stroke={INK} strokeWidth="1.4" />
          <rect x="16" y="70" width="22" height="28" rx="2" fill="#FAF6EE" stroke={INK} strokeWidth="1.3" />

          <rect x="286" y="48" width="84" height="138" fill="#E6E1D3" stroke={INK} strokeWidth="1.5" />
          <path d="M 282 110 H 370 V 124 H 288 Z" fill="#699382" stroke={INK} strokeWidth="1.4" />
          <rect x="312" y="66" width="24" height="28" rx="2" fill="#FAF6EE" stroke={INK} strokeWidth="1.3" />

          {/* Street & zebra crosswalk */}
          <rect x="-25" y="184" width="410" height="80" fill="#8C99A6" stroke={INK} strokeWidth="1.6" />
          {[56, 118, 180, 242, 304].map((cx) => (
            <polygon
              key={cx}
              points={`${cx - 16},194 ${cx + 16},194 ${cx + 22},212 ${cx - 22},212`}
              fill="#FAF7F0"
              opacity="0.88"
            />
          ))}

          {/* Street corner directional arrow signpost + floating location pin (zero letters) */}
          <line x1="180" y1="68" x2="180" y2="186" stroke="#4D5C6B" strokeWidth="4" />
          <polygon
            points="146,76 184,76 194,84 184,92 146,92"
            fill="#5C89B5"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <polygon
            points="214,96 176,96 166,104 176,112 214,112"
            fill="#6E9E76"
            stroke={INK}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Floating coral map pin above signpost */}
          <g transform="translate(180, 46)">
            <path
              d="M 0 15 C -10 5 -12 -2 -12 -7 A 12 12 0 1 1 12 -7 C 12 -2 10 5 0 15 Z"
              fill="#E26452"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="0" cy="-7" r="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
          </g>

          {/* Traveler with map & helpful local pointing the way */}
          <Person
            x={100}
            y={100}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="listen"
            farArm="map-sheet"
            nearArm="pocket"
            bagStrap
          />
          <Person
            x={258}
            y={99}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="smile"
            farArm="point-forward"
            nearArm="down"
          />
        </g>
      );
    }

    case 'doctor-clinic': {
      return (
        <g>
          {/* Calm reassuring clinic room */}
          <rect x="-25" y="-25" width="410" height="290" fill="#EAF4F2" />
          <rect x="-25" y="168" width="410" height="96" fill="#DCE9E6" stroke={INK} strokeWidth="1.5" />

          {/* Medical cross emblem + visual pulse-wave chart */}
          <MedicalCross cx={180} cy={48} size={13} color="#D95B5B" />
          <g transform="translate(26, 40)">
            <rect x="0" y="0" width="58" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <path
              d="M 8 24 H 19 L 24 12 L 30 33 L 36 18 L 40 24 H 50"
              fill="none"
              stroke="#52948B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
          <PottedPlant x={326} y={150} s={0.76} pot="#8EB3A8" />

          {/* Caring clinician in white coat + stethoscope & patient */}
          <Person
            x={106}
            y={98}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={6}
            outfitKind="coat-med"
            mood="empathy"
            farArm="open-palm"
            nearArm="clipboard"
            stethoscope
            glasses={c.glassesA}
          />
          <Person
            x={254}
            y={100}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="talk"
            nearArm="heart-apology"
            farArm="open-palm"
          />
        </g>
      );
    }

    case 'pharmacy-wellness': {
      return (
        <g>
          {/* Clean bright neighborhood pharmacy */}
          <rect x="-25" y="-25" width="410" height="290" fill="#EEF6F0" />

          {/* Green wellness cross badge */}
          <MedicalCross cx={194} cy={44} size={12} color="#4C9A6F" />

          {/* Back-wall shelves with neat amber & teal medicine bottles */}
          <g>
            <rect x="20" y="30" width="118" height="92" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <line x1="20" y1="60" x2="138" y2="60" stroke="#B6CFC0" strokeWidth="3" />
            <line x1="20" y1="90" x2="138" y2="90" stroke="#B6CFC0" strokeWidth="3" />
            {[32, 54, 78, 102].map((bx, i) => (
              <g key={bx}>
                <rect
                  x={bx}
                  y="41"
                  width="13"
                  height="17"
                  rx="2.5"
                  fill={i % 2 === 0 ? '#D88D48' : '#5B989E'}
                  stroke={INK}
                  strokeWidth="1.2"
                />
                <rect x={bx + 2} y="37" width="9" height="4" rx="1" fill="#FAF7F0" stroke={INK} strokeWidth="1.1" />
                <rect
                  x={bx}
                  y="71"
                  width="14"
                  height="17"
                  rx="2"
                  fill={i % 2 === 0 ? '#79AD8B' : '#E5B25D'}
                  stroke={INK}
                  strokeWidth="1.2"
                />
              </g>
            ))}
          </g>

          {/* Friendly pharmacist & customer */}
          <Person
            x={108}
            y={96}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={0}
            outfitKind="coat-med"
            mood="smile"
            farArm="open-palm"
            nearArm="desk-rest"
          />
          <Person
            x={254}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="listen"
            farArm="open-palm"
            nearArm="pocket"
          />

          {/* Clean white & wood pharmacy counter + wellness paper bag & bottle */}
          <rect x="-25" y="172" width="242" height="92" fill="#E3EDE6" stroke={INK} strokeWidth="1.7" />
          <rect x="-25" y="167" width="246" height="7" fill="#C9A06C" stroke={INK} strokeWidth="1.6" />
          <g transform="translate(174, 142)">
            <rect x="0" y="0" width="22" height="25" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <path d="M 8 12 H 14 M 11 9 V 15" stroke="#4C9A6F" strokeWidth="2" strokeLinecap="round" />
            <rect x="28" y="9" width="11" height="16" rx="2" fill="#D88D48" stroke={INK} strokeWidth="1.4" />
            <rect x="29.5" y="5" width="8" height="4" rx="1" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" />
          </g>
        </g>
      );
    }

    case 'gym-outdoors': {
      const skyId = `${uid}-gym-sky`;
      return (
        <g>
          <defs>
            <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CEEBFB" />
              <stop offset="100%" stopColor="#F0FAFE" />
            </linearGradient>
          </defs>
          <rect x="-25" y="-25" width="410" height="290" fill={`url(#${skyId})`} />
          <SunGlow cx={298} cy={46} r={17} />
          <Cloud x={96} y={40} s={0.78} />

          {/* Distant trail hills & trees */}
          <path
            d="M -25 152 L 62 108 L 138 144 L 226 104 L 318 146 L 385 122 V 265 H -25 Z"
            fill="#A6CEB6"
            stroke={INK}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M -25 172 Q 120 150 240 168 T 385 162 V 265 H -25 Z"
            fill="#8DC08B"
            stroke={INK}
            strokeWidth="1.5"
          />
          <ParkTree x={42} y={128} s={0.76} />

          {/* Terracotta running track curve + teal dumbbell pair */}
          <path
            d="M -25 186 Q 180 172 385 188 V 265 H -25 Z"
            fill="#DF9A78"
            stroke={INK}
            strokeWidth="1.6"
          />
          <path
            d="M -25 198 Q 180 184 385 200"
            fill="none"
            stroke="#FAF6EE"
            strokeWidth="2"
            strokeDasharray="10 8"
          />

          {/* Dumbbells resting on trail mat */}
          <g transform="translate(180, 178)">
            <ellipse cx="0" cy="8" rx="28" ry="6" fill="#5D8896" opacity="0.35" />
            <line x1="-12" y1="4" x2="12" y2="4" stroke={INK} strokeWidth="3" />
            <rect x="-17" y="-2" width="6" height="12" rx="2" fill="#487B84" stroke={INK} strokeWidth="1.4" />
            <rect x="11" y="-2" width="6" height="12" rx="2" fill="#487B84" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Active workout / trail friends */}
          <Person
            x={106}
            y={99}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle="cap"
            outfitIdx={6}
            outfitKind="sweater"
            mood="joy"
            farArm="wave"
            nearArm="bottle"
          />
          <Person
            x={254}
            y={100}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle="ponytail"
            outfitIdx={1}
            outfitKind="sweater"
            mood="greet"
            farArm="open-palm"
            nearArm="pocket"
          />
        </g>
      );
    }

    case 'home-living': {
      return (
        <g>
          {/* Warm sun-drenched living room */}
          <rect x="-25" y="-25" width="410" height="290" fill="#FAF0DF" />
          <ArchedWindow x={236} y={30} w={74} h={94} sky="#DCECFB" />

          {/* Framed geometric wall print */}
          <rect x="132" y="34" width="62" height="48" rx="3" fill="#FAF7F0" stroke={INK} strokeWidth="1.6" />
          <circle cx="154" cy="56" r="10" fill="#E5A25D" />
          <path d="M 156 72 Q 172 52 186 72 Z" fill="#6D9683" />

          {/* Arched brass floor lamp on left */}
          <g>
            <polygon points="40,56 68,56 92,160 18,160" fill="#FFE699" opacity="0.22" />
            <path d="M 32 192 V 62 Q 32 36 54 44" fill="none" stroke="#B68642" strokeWidth="3" />
            <path d="M 42 54 H 66 L 62 42 H 46 Z" fill="#E39D52" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
          </g>

          <PottedPlant x={332} y={158} s={0.85} />

          {/* Plush sage living room sofa behind characters */}
          <rect x="64" y="136" width="232" height="72" rx="14" fill="#7D9F8C" stroke={INK} strokeWidth="1.7" />
          <rect x="52" y="154" width="24" height="58" rx="9" fill="#688B78" stroke={INK} strokeWidth="1.7" />
          <rect x="284" y="154" width="24" height="58" rx="9" fill="#688B78" stroke={INK} strokeWidth="1.7" />
          {/* Throw pillow */}
          <rect
            x="166"
            y="148"
            width="28"
            height="26"
            rx="5"
            transform="rotate(8 180 161)"
            fill="#E9B162"
            stroke={INK}
            strokeWidth="1.5"
          />

          <rect x="-25" y="198" width="410" height="66" fill="#E3C9A6" stroke={INK} strokeWidth="1.6" />

          {/* Roommates / family chatting comfortably at home */}
          <Person
            x={114}
            y={99}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="sweater"
            mood="smile"
            nearArm="coffee"
            farArm="open-palm"
          />
          <Person
            x={246}
            y={100}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="talk"
            farArm="open-palm"
            nearArm="pocket"
          />
        </g>
      );
    }

    case 'home-repair': {
      return (
        <g>
          {/* Bright utility / kitchen sink room */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F8F2E6" />
          <rect x="-25" y="114" width="410" height="84" fill="#E8EEF2" stroke={INK} strokeWidth="1.4" />
          <rect x="-25" y="194" width="410" height="70" fill="#D9C7AE" stroke={INK} strokeWidth="1.6" />

          {/* Porcelain basin sink + curved faucet + leaky U-pipe with water droplets */}
          <g transform="translate(180, 128)">
            {/* Faucet */}
            <path
              d="M 0 0 V -16 A 8 8 0 0 1 16 -16 V -9"
              fill="none"
              stroke="#8B9CAB"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Basin */}
            <path
              d="M -28 0 H 28 L 22 18 H -22 Z"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* U-bend pipe */}
            <path
              d="M -4 18 V 36 A 9 9 0 0 0 14 36 V 28 H 28"
              fill="none"
              stroke="#97A8B8"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M -4 18 V 36 A 9 9 0 0 0 14 36 V 28 H 28"
              fill="none"
              stroke={INK}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Leak droplets */}
            <path d="M 5 48 C 2 53 8 53 5 48 Z" fill="#6BB6E8" stroke={INK} strokeWidth="1.1" />
            <path d="M -3 55 C -6 60 0 60 -3 55 Z" fill="#6BB6E8" stroke={INK} strokeWidth="1.1" />
            <ellipse cx="4" cy="64" rx="14" ry="3.5" fill="#9ED1F3" opacity="0.7" />
          </g>

          {/* Classic red toolbox */}
          <g transform="translate(180, 178)">
            <rect x="-18" y="4" width="36" height="18" rx="2.5" fill="#D95D4B" stroke={INK} strokeWidth="1.6" />
            <path d="M -7 4 V 0 H 7 V 4" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="-18" y1="11" x2="18" y2="11" stroke={INK} strokeWidth="1.4" />
            <rect x="-3" y="9" width="6" height="4" rx="1" fill="#F4C76B" stroke={INK} strokeWidth="1.2" />
          </g>

          {/* Homeowner pointing at pipe & capable repairperson holding wrench */}
          <Person
            x={94}
            y={100}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="sweater"
            mood="talk"
            farArm="point-forward"
            nearArm="heart-apology"
          />
          <Person
            x={266}
            y={99}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle="cap"
            outfitIdx={2}
            outfitKind="overshirt"
            mood="smile"
            nearArm="wrench"
            farArm="open-palm"
          />
        </g>
      );
    }

    case 'bank-post-desk': {
      return (
        <g>
          {/* Warm post-office / civic service counter */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F5EFE4" />
          <ArchedWindow x={34} y={32} w={68} h={92} sky="#DEEBFB" />
          <WallClock cx={180} cy={46} r={16} />
          <ArchedWindow x={258} y={32} w={68} h={92} sky="#DEEBFB" />

          {/* Service clerk & customer with parcel */}
          <Person
            x={106}
            y={97}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={2}
            outfitKind="blazer"
            mood="smile"
            farArm="open-palm"
            nearArm="desk-rest"
            glasses={c.glassesA}
          />
          <Person
            x={256}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="overshirt"
            mood="talk"
            farArm="parcel"
            nearArm="bag"
          />

          {/* Polished walnut service counter + brass desk bell + card reader */}
          <rect x="-25" y="172" width="240" height="92" fill="#B88754" stroke={INK} strokeWidth="1.7" />
          <rect x="-25" y="167" width="244" height="7" fill="#DFB888" stroke={INK} strokeWidth="1.6" />
          {/* Brass service bell */}
          <path d="M 164 167 A 9 8 0 0 1 182 167 Z" fill="#F0BD4F" stroke={INK} strokeWidth="1.5" />
          <circle cx="173" cy="158" r="2" fill={INK} />
        </g>
      );
    }

    case 'classroom-campus': {
      return (
        <g>
          {/* Sunlit seminar classroom */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F7F1E3" />

          {/* Deep-green chalkboard with pure geometric shapes (zero letters/numbers) */}
          <rect
            x="92"
            y="24"
            width="176"
            height="92"
            rx="4"
            fill="#355B4E"
            stroke="#B6854D"
            strokeWidth="4"
          />
          <rect x="92" y="24" width="176" height="92" rx="4" fill="none" stroke={INK} strokeWidth="1.5" />
          {/* Geometric diagrams on chalkboard */}
          <polygon
            points="122,86 142,48 162,86"
            fill="none"
            stroke="#FAF5E8"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="196" cy="68" r="16" fill="none" stroke="#F6D87A" strokeWidth="1.8" />
          <circle cx="212" cy="68" r="16" fill="none" stroke="#9ED8D2" strokeWidth="1.8" />
          <line x1="234" y1="54" x2="252" y2="54" stroke="#FAF5E8" strokeWidth="2" strokeLinecap="round" />
          <line x1="234" y1="64" x2="248" y2="64" stroke="#FAF5E8" strokeWidth="2" strokeLinecap="round" />
          <line x1="234" y1="74" x2="250" y2="74" stroke="#FAF5E8" strokeWidth="2" strokeLinecap="round" />

          {/* Student & instructor / study partner */}
          <Person
            x={102}
            y={99}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="sweater"
            mood="talk"
            farArm="point-up"
            nearArm="desk-rest"
            bagStrap
          />
          <Person
            x={258}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={4}
            outfitKind="blazer"
            mood="smile"
            farArm="open-palm"
            nearArm="clipboard"
            glasses
          />

          {/* Seminar desk + stack of colorful hardcover books */}
          <rect x="-25" y="176" width="410" height="88" fill="#D9B689" stroke={INK} strokeWidth="1.7" />
          <g transform="translate(158, 152)">
            <rect x="0" y="15" width="44" height="9" rx="2" fill="#4D75A8" stroke={INK} strokeWidth="1.4" />
            <rect x="3" y="7" width="38" height="8" rx="2" fill="#D96E53" stroke={INK} strokeWidth="1.4" />
            <rect x="5" y="0" width="34" height="7" rx="2" fill="#E8B254" stroke={INK} strokeWidth="1.4" />
          </g>
        </g>
      );
    }

    case 'job-interview': {
      return (
        <g>
          {/* Contemporary studio / office lounge */}
          <rect x="-25" y="-25" width="410" height="290" fill="#EEF2F7" />

          {/* Tall studio window with soft skyline */}
          <rect x="128" y="20" width="104" height="106" rx="4" fill="#DCECFB" stroke={INK} strokeWidth="1.6" />
          <rect x="142" y="72" width="22" height="52" fill="#B5CBE0" />
          <rect x="170" y="56" width="26" height="68" fill="#A3BED8" />
          <rect x="200" y="80" width="20" height="44" fill="#B5CBE0" />
          <line x1="180" y1="20" x2="180" y2="126" stroke="#FAF8F4" strokeWidth="3" />
          <line x1="128" y1="74" x2="232" y2="74" stroke="#FAF8F4" strokeWidth="3" />

          <PottedPlant x={326} y={156} s={0.82} pot="#758899" />

          {/* Studio armchairs */}
          <rect x="44" y="132" width="82" height="76" rx="14" fill="#D9A86C" stroke={INK} strokeWidth="1.7" />
          <rect x="234" y="132" width="82" height="76" rx="14" fill="#7D94A8" stroke={INK} strokeWidth="1.7" />

          {/* Candidate & interviewer */}
          <Person
            x={104}
            y={98}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={8}
            outfitKind="blazer"
            mood="smile"
            farArm="open-palm"
            nearArm="desk-rest"
          />
          <Person
            x={256}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={6}
            outfitKind="blazer"
            mood="listen"
            farArm="open-palm"
            nearArm="clipboard"
            glasses={c.glassesB}
          />

          {/* Low studio meeting table */}
          <rect x="108" y="182" width="144" height="82" rx="4" fill="#C9A273" stroke={INK} strokeWidth="1.7" />
          <rect x="158" y="168" width="10" height="14" rx="1.5" fill="#E3F2FD" stroke={INK} strokeWidth="1.3" />
          <rect x="192" y="168" width="10" height="14" rx="1.5" fill="#E3F2FD" stroke={INK} strokeWidth="1.3" />
        </g>
      );
    }

    case 'celebration-gift': {
      return (
        <g>
          {/* Warm festive celebration room */}
          <rect x="-25" y="-25" width="410" height="290" fill="#FFF3DC" />

          {/* Colorful triangular party bunting garland across top */}
          <path
            d="M -10 18 Q 180 52 370 18"
            fill="none"
            stroke={INK}
            strokeWidth="1.6"
          />
          {[
            { x: 34, y: 25, col: '#E26B53' },
            { x: 76, y: 31, col: '#5B98A6' },
            { x: 118, y: 35, col: '#F0B646' },
            { x: 160, y: 37, col: '#886790' },
            { x: 202, y: 37, col: '#6FA37C' },
            { x: 244, y: 35, col: '#E26B53' },
            { x: 286, y: 31, col: '#F0B646' },
            { x: 326, y: 25, col: '#5B98A6' },
          ].map((b, i) => (
            <polygon
              key={i}
              points={`${b.x - 13},${b.y} ${b.x + 13},${b.y} ${b.x},${b.y + 20}`}
              fill={b.col}
              stroke={INK}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          ))}

          {/* Joyful confetti dots */}
          <circle cx="62" cy="64" r="3" fill="#E26B53" />
          <circle cx="184" cy="62" r="3.2" fill="#5B98A6" />
          <circle cx="298" cy="66" r="3" fill="#F0B646" />
          <circle cx="146" cy="56" r="2.5" fill="#6FA37C" />
          <circle cx="226" cy="58" r="2.5" fill="#886790" />

          {/* Gift-giver offering ribbon box & delighted recipient */}
          <Person
            x={104}
            y={99}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="joy"
            farArm="gift"
            nearArm="pocket"
          />
          <Person
            x={256}
            y={99}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="greet"
            farArm="open-palm"
            nearArm="heart-apology"
          />

          {/* Side celebration table with frosted cake & 3 lit candles */}
          <rect x="132" y="184" width="96" height="80" rx="4" fill="#DFB685" stroke={INK} strokeWidth="1.7" />
          <g transform="translate(184, 182)">
            <ellipse cx="0" cy="2" rx="26" ry="5" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
            <rect x="-20" y="-16" width="40" height="18" rx="4" fill="#F9DCE0" stroke={INK} strokeWidth="1.5" />
            <path d="M -20 -10 Q -10 -4 0 -10 Q 10 -4 20 -10" fill="none" stroke="#FFFFFF" strokeWidth="3" />
            {[-9, 0, 9].map((cx) => (
              <g key={cx}>
                <line x1={cx} y1="-16" x2={cx} y2="-24" stroke="#5B98A6" strokeWidth="2.2" />
                <path
                  d={`M ${cx} -30 C ${cx - 3} -26 ${cx + 3} -26 ${cx} -30 Z`}
                  fill="#FFB838"
                  stroke="#D97A2B"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>
        </g>
      );
    }

    case 'weather-elements': {
      const skyId = `${uid}-rain-sky`;
      return (
        <g>
          <defs>
            <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8CADB" />
              <stop offset="100%" stopColor="#DCE6F0" />
            </linearGradient>
          </defs>
          <rect x="-25" y="-25" width="410" height="290" fill={`url(#${skyId})`} />

          {/* Rainclouds & diagonal raindrop streaks */}
          <Cloud x={78} y={32} s={0.95} fill="#9DB1C4" opacity={0.9} />
          <Cloud x={274} y={30} s={0.9} fill="#A5B8CA" opacity={0.9} />
          <g stroke="#6E93B5" strokeWidth="1.6" strokeLinecap="round" opacity="0.65">
            {[
              [28, 62],
              [58, 86],
              [42, 132],
              [288, 64],
              [318, 92],
              [304, 138],
              [338, 122],
              [198, 54],
            ].map(([rx, ry], idx) => (
              <line
                key={idx}
                x1={rx}
                y1={ry}
                x2={(rx ?? 0) - 6}
                y2={(ry ?? 0) + 14}
              />
            ))}
          </g>

          {/* Wet sidewalk with puddle ripples */}
          <rect x="-25" y="188" width="410" height="76" fill="#9AA9B8" stroke={INK} strokeWidth="1.6" />
          <ellipse cx="64" cy="204" rx="22" ry="4.5" fill="#B8D2E8" stroke="#6E93B5" strokeWidth="1.2" />
          <ellipse cx="308" cy="206" rx="24" ry="5" fill="#B8D2E8" stroke="#6E93B5" strokeWidth="1.2" />

          {/* Wide warm umbrella shaft & dome sheltering the pair */}
          <line x1="168" y1="48" x2="152" y2="134" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M 152 134 A 4.5 4.5 0 0 1 143 134"
            fill="none"
            stroke="#C27D44"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Two people chatting warmly under the shared umbrella */}
          <Person
            x={116}
            y={102}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={3}
            outfitKind="overshirt"
            mood="smile"
            farArm="umbrella"
            nearArm="pocket"
          />
          <Person
            x={244}
            y={103}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={2}
            outfitKind="sweater"
            mood="greet"
            farArm="open-palm"
            nearArm="bag"
          />

          {/* Umbrella canopy overarching above */}
          <path
            d="M 78 66 C 98 22 238 22 258 66 Q 228 58 200 66 Q 168 58 136 66 Q 106 58 78 66 Z"
            fill="#E06D53"
            stroke={INK}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="168" y1="30" x2="168" y2="23" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );
    }

    case 'apology-spill': {
      return (
        <g>
          {/* Warm café / lounge interior */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F9EFE1" />
          <ArchedWindow x={144} y={30} w={72} h={88} sky="#E1EFFB" />
          <PottedPlant x={32} y={160} s={0.78} />

          {/* Reassuring golden rays near forgiving friend */}
          <g stroke="#EAA83B" strokeWidth="2.4" strokeLinecap="round">
            <line x1="202" y1="86" x2="212" y2="78" />
            <line x1="200" y1="96" x2="212" y2="96" />
            <line x1="202" y1="106" x2="212" y2="112" />
          </g>

          {/* Sheepish apologetic speaker + warm forgiving friend */}
          <Person
            x={100}
            y={99}
            facing={1}
            tilt={3}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle="tousled"
            outfitIdx={2}
            outfitKind="sweater"
            mood="apology"
            nearArm="sheepish-head"
            farArm="heart-apology"
            bagStrap
          />
          <Person
            x={258}
            y={98}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle="cap"
            outfitIdx={4}
            outfitKind="overshirt"
            mood="joy"
            farArm="wave"
            nearArm="open-palm"
          />

          {/* Foreground round café table with tipped cup & spilled coffee puddle */}
          <ellipse cx="180" cy="176" rx="68" ry="15" fill="#DFBE93" stroke={INK} strokeWidth="1.7" />
          <rect x="172" y="191" width="16" height="72" fill="#7D6852" stroke={INK} strokeWidth="1.6" />

          {/* Spilled coffee puddle + tipped white mug */}
          <path
            d="M 164 174 C 178 168 202 170 206 177 C 209 183 186 186 172 182 C 160 180 158 176 164 174 Z"
            fill="#8C593A"
          />
          <circle cx="212" cy="176" r="2.2" fill="#8C593A" />
          <g transform="translate(154, 171) rotate(78)">
            <rect x="-7" y="-8" width="14" height="16" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <path d="M 7 -4 C 11 -4 11 4 7 4" fill="none" stroke={INK} strokeWidth="1.5" />
          </g>
        </g>
      );
    }

    case 'thinking-choice': {
      return (
        <g>
          {/* Warm studio / café backdrop */}
          <rect x="-25" y="-25" width="410" height="290" fill="#F7F1E5" />
          <rect x="-25" y="188" width="410" height="76" fill="#E4D2B7" stroke={INK} strokeWidth="1.6" />

          {/* Thought dots rising to two floating visual option cards (zero text!) */}
          <circle cx="126" cy="76" r="2.5" fill="#8EA3B8" />
          <circle cx="136" cy="66" r="3.5" fill="#8EA3B8" />

          {/* Option Card 1: Warm cup / sunny indoor choice */}
          <g transform="translate(148, 46) rotate(-4)">
            <rect
              x="-26"
              y="-22"
              width="52"
              height="44"
              rx="7"
              fill="#EAF3FF"
              stroke={INK}
              strokeWidth="1.7"
            />
            <circle cx="0" cy="-4" r="9" fill="#FFD25A" stroke={INK} strokeWidth="1.4" />
            <line x1="-12" y1="12" x2="12" y2="12" stroke="#6A8EB8" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Option Card 2: Outdoor tree / mountain choice */}
          <g transform="translate(216, 46) rotate(4)">
            <rect
              x="-26"
              y="-22"
              width="52"
              height="44"
              rx="7"
              fill="#FDF0EA"
              stroke={INK}
              strokeWidth="1.7"
            />
            <polygon
              points="-12,8 0,-12 12,8"
              fill="#6FA37C"
              stroke={INK}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <line x1="-12" y1="14" x2="12" y2="14" stroke="#CF7C63" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Pondering speaker with hand on chin + friend weighing in */}
          <Person
            x={104}
            y={101}
            facing={1}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={c.outfitA}
            outfitKind="overshirt"
            mood="ponder"
            nearArm="chin"
            farArm="point-up"
          />
          <Person
            x={256}
            y={100}
            facing={-1}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={c.outfitB}
            outfitKind="sweater"
            mood="smile"
            farArm="open-palm"
            nearArm="coffee"
          />
        </g>
      );
    }

    case 'support-comfort': {
      return (
        <g>
          {/* Extra-warm comforting cozy room */}
          <rect x="-25" y="-25" width="410" height="290" fill="#FAF0E2" />
          <ArchedWindow x={40} y={32} w={68} h={90} sky="#CFDFF0" night />
          <HangingLamp x={294} drop={28} shade="#DE8E57" />

          {/* Cozy cushioned couch behind the two friends */}
          <rect x="64" y="138" width="232" height="76" rx="15" fill="#B8836A" stroke={INK} strokeWidth="1.7" />
          <rect x="52" y="156" width="24" height="60" rx="9" fill="#9E6C55" stroke={INK} strokeWidth="1.7" />
          <rect x="284" y="156" width="24" height="60" rx="9" fill="#9E6C55" stroke={INK} strokeWidth="1.7" />
          <rect x="-25" y="200" width="410" height="64" fill="#E4CEB2" stroke={INK} strokeWidth="1.6" />

          {/* Caring friend offering a warm steaming mug of tea + comforted friend */}
          <Person
            x={116}
            y={100}
            facing={1}
            tilt={3}
            skinIdx={c.skinA}
            hairShadeIdx={c.hairShadeA}
            hairStyle={c.hairA}
            outfitIdx={0}
            outfitKind="sweater"
            mood="empathy"
            farArm="mug-offer"
            nearArm="open-palm"
          />
          <Person
            x={244}
            y={102}
            facing={-1}
            tilt={-2}
            skinIdx={c.skinB}
            hairShadeIdx={c.hairShadeB}
            hairStyle={c.hairB}
            outfitIdx={5}
            outfitKind="sweater"
            mood="empathy"
            nearArm="heart-apology"
            farArm="open-palm"
          />
        </g>
      );
    }

    default: {
      const exhaustiveCheck: never = scene;
      return exhaustiveCheck;
    }
  }
}

export const SpotArtwork: React.FC<SpotArtworkProps> = ({
  scene,
  framing = 'spot',
  seed = 1,
  className,
}) => {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `spot-art-clip-${rawId}`;
  const isFramed = framing === 'framed';

  const classes = [
    'ar-spot-svg',
    isFramed ? 'ar-spot-svg-framed' : 'ar-spot-svg-spot',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (isBespokeSpotScene(scene)) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 210"
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
        className={classes}
        style={
          isFramed
            ? { display: 'block' }
            : { background: 'transparent', border: 'none', display: 'block' }
        }
      >
        {isFramed && (
          <rect
            x="2"
            y="2"
            width="316"
            height="206"
            rx="16"
            fill={FRAMED_PAPER}
            stroke={INK}
            strokeOpacity="0.1"
            strokeWidth="1.2"
          />
        )}
        {renderBespokeSpotScene(scene)}
      </svg>
    );
  }

  const cast = buildCast(seed);
  const blobIdx = ((Math.abs(seed) % ORGANIC_WASH_PATHS.length) + ORGANIC_WASH_PATHS.length) % ORGANIC_WASH_PATHS.length;
  const organicBlobPath = ORGANIC_WASH_PATHS[blobIdx] ?? ORGANIC_WASH_PATHS[0];

  if (isFramed) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 210"
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
        focusable="false"
        className={classes}
        style={{ display: 'block' }}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x="2" y="2" width="316" height="206" rx="16" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect x="2" y="2" width="316" height="206" rx="16" fill={FRAMED_PAPER} />
          <g transform="translate(0, -1) scale(0.8889)">
            {renderLegacySceneWorld(scene, cast, rawId)}
          </g>
        </g>
        <rect
          x="2"
          y="2"
          width="316"
          height="206"
          rx="16"
          fill="none"
          stroke={INK}
          strokeOpacity="0.1"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 210"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={classes}
      style={{ background: 'transparent', border: 'none', display: 'block' }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={organicBlobPath} />
        </clipPath>
      </defs>
      {/* Soft pastel halo & ground shadow so legacy scenes melt organically into any section */}
      <path
        d={organicBlobPath}
        transform="translate(0, 3)"
        fill="#e9eef5"
        opacity="0.45"
      />
      <ellipse cx="160" cy="196" rx="108" ry="7.5" fill={INK} opacity="0.08" />
      <g clipPath={`url(#${clipId})`}>
        <g transform="translate(4, 2) scale(0.8667)">
          {renderLegacySceneWorld(scene, cast, rawId)}
        </g>
      </g>
    </svg>
  );
};

export default SpotArtwork;
