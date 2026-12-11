import React, { useId } from 'react';
import type { SceneKey } from '../types/course';

export interface SceneArtworkProps {
  scene: SceneKey;
  variant?: 'shelf' | 'card';
  seed?: number;
  className?: string;
}

const INK = '#263445';
const PAPER = '#FBF8F1';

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

function renderSceneWorld(
  scene: SceneKey,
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
      const fallbackBySpot: Record<
        string,
        | 'morning-street'
        | 'reunion-hug'
        | 'group-gathering'
        | 'restaurant-table'
        | 'thinking-choice'
        | 'cafe-counter'
        | 'office-desk'
        | 'support-comfort'
        | 'celebration-gift'
        | 'apology-spill'
      > = {
        'hello-wave': 'morning-street',
        'reunion-smile': 'reunion-hug',
        'self-intro-handshake': 'office-desk',
        'group-intro-three': 'group-gathering',
        'listening-nod': 'restaurant-table',
        'thinking-pause': 'thinking-choice',
        'pardon-lean-in': 'cafe-counter',
        'favor-empty-chair': 'cafe-counter',
        'offer-carry-box': 'office-desk',
        'choice-coffee-tea': 'cafe-counter',
        'opinion-table-chat': 'restaurant-table',
        'thank-you-cup': 'support-comfort',
        'compliment-smile': 'celebration-gift',
        'excuse-vs-sorry': 'apology-spill',
        'goodbye-doorway-wave': 'morning-street',
      };
      const fallbackScene = fallbackBySpot[String(scene)] ?? 'morning-street';
      return renderSceneWorld(fallbackScene, c, uid);
    }
  }
}

export const SceneArtwork: React.FC<SceneArtworkProps> = ({
  scene,
  variant = 'shelf',
  seed = 1,
  className,
}) => {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const clipId = `art-clip-${rawId}`;
  const cast = buildCast(seed);
  const isCard = variant === 'card';

  const classes = [
    'ar-scene-svg',
    isCard ? 'ar-scene-svg-card' : 'ar-scene-svg-shelf',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (isCard) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 280 165"
        width="100%"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
        className={classes}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width="280" height="165" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect x="0" y="0" width="280" height="165" fill={PAPER} />
          <g transform="translate(-10, -9) scale(0.8333)">
            {renderSceneWorld(scene, cast, rawId)}
          </g>
        </g>
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 360 240"
      width="100%"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
      className={classes}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="360" height="240" rx="14" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width="360" height="240" rx="14" fill={PAPER} />
        {renderSceneWorld(scene, cast, rawId)}
        <rect
          x="0.75"
          y="0.75"
          width="358.5"
          height="238.5"
          rx="13.25"
          fill="none"
          stroke={INK}
          strokeOpacity="0.1"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};

export default SceneArtwork;
