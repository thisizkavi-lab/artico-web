/**
 * Dual-Style High-Craft 2D Puppet Rig & Snappy Pose-to-Pose Acting Engine
 *
 * Renders the EXACT SAME skeletal pose, hand dexterity, micro-gaze, brow acting,
 * and MMS_FA forced-phoneme lip-sync in two distinct production styles side-by-side:
 *   1. `'rick-morty'`   — Subtle Adult TV Craft (6.5-head proportions, close-set
 *                         off-white eyes + tiny dark dot pupils, slicing eyelids,
 *                         crisp charcoal ink, single-tone hard cel shadow, rounded
 *                         chiclet-teeth bean-mouth phonemes).
 *   2. `'ted-spolitak'` — Denys Spolitak TED-Ed Editorial Gouache Craft (6.5-head
 *                         proportions, small warm solid ink-bead eyes, organic
 *                         dry-ink charcoal pen with 10fps micro-boil, chalky
 *                         gouache palette + 2px pale off-white rim highlight,
 *                         understated editorial mouths, broken dark-ink floor lines).
 */

import type { ToonViseme } from './toon2dPuppetRig';

export type Artico2DVisualStyle = 'rick-morty' | 'ted-spolitak';

export type DualHandPose =
  | 'relaxed'
  | 'pocket_tuck'
  | 'chin_thought'
  | 'wave_hi'
  | 'open_palm_talk'
  | 'emphasis_pinch'
  | 'grip_briefcase'
  | 'cup_rest';

export type DualHairStyle =
  | 'sakura_bun'
  | 'maya_bun'
  | 'emma_wavy'
  | 'senior_swept'
  | 'sam_feathered'
  | 'short_crop';

export type DualOutfitStyle =
  | 'mustard_sweater_skirt'
  | 'rust_cardigan_jeans'
  | 'navy_suit_tie'
  | 'sage_blazer_shirt'
  | 'teal_pullover_chinos'
  | 'barista_apron';

export interface DualCharacterSpec {
  id: string;
  gender: 'female' | 'male';
  heightScale: number;
  shoulderHalfW: number;
  jawWidth: number;
  chinLength: number;
  skin: string;
  skinShadow: string;
  tedSkin: string;
  tedSkinShadow: string;
  lipTint: string;
  hairStyle: DualHairStyle;
  hair: string;
  hairHighlight: string;
  hairShadow: string;
  outfit: DualOutfitStyle;
  topColor: string;
  topShadow: string;
  tedTopColor: string;
  tedTopShadow: string;
  underColor: string;
  bottomColor: string;
  bottomShadow: string;
  shoeColor: string;
  glasses?: boolean;
  beard?: boolean;
  freckles?: boolean;
}

export interface DualActorPose {
  /** Logical `1344x756` stage foot root `(x, y)` */
  x: number;
  y: number;
  scale: number;
  bodyFacing: 1 | -1;
  /** 3/4 yaw in `[-1 .. +1]` */
  headYaw: number;
  headTiltRad: number;
  torsoLeanRad: number;
  shoulderShrugPx: number;
  posture: 'standing' | 'walking' | 'seated' | 'barista';
  walkPhase: number;
  viseme: ToonViseme;
  jawEnergy: number;
  /** Emotional expression controls */
  smile: number;
  /** Inner brow lift `[-0.6 .. +1.0]` */
  innerBrowLift: number;
  /** Outer brow lift `[-0.5 .. +0.9]` (asymmetry creates skepticism / dry wit) */
  outerBrowLift: number;
  /** Upper eyelid droop `[0..0.65]` (polite nod, relaxed listening, dry skepticism) */
  upperLidDroop: number;
  /** Snappy 2-frame blink `[0..1]` */
  blink: number;
  gazeX: number;
  gazeY: number;
  /** Independent near & far hand dexterity */
  nearHandPose: DualHandPose;
  farHandPose: DualHandPose;
  nearGestureAmt: number;
  farGestureAmt: number;
  waveWagRad: number;
  holdingBriefcase?: boolean;
  /** Time in seconds (used only for subtle 10fps dry-ink micro-boil in TED-Ed mode) */
  nowSec: number;
}

export interface DualActorBounds {
  headCenterX: number;
  headTopY: number;
  footX: number;
}

const RM_INK = '#1d1a18';
const TED_INK = '#2b2623';
const TED_RIM = 'rgba(255, 252, 244, 0.80)';

export const DUAL_STYLE_CAST: Record<string, DualCharacterSpec> = {
  sakura: {
    id: 'sakura',
    gender: 'female',
    heightScale: 0.96,
    shoulderHalfW: 27.0,
    jawWidth: 23.2,
    chinLength: 27.5,
    skin: '#f3cfb7',
    skinShadow: '#dfb397',
    tedSkin: '#f2d3bc',
    tedSkinShadow: '#ddb79c',
    lipTint: '#be6f65',
    hairStyle: 'sakura_bun',
    hair: '#282220',
    hairHighlight: '#413734',
    hairShadow: '#191413',
    outfit: 'mustard_sweater_skirt',
    topColor: '#d1973b',
    topShadow: '#b07924',
    tedTopColor: '#c99344',
    tedTopShadow: '#a7742c',
    underColor: '#f5efe4',
    bottomColor: '#3c3938',
    bottomShadow: '#2a2726',
    shoeColor: '#6d4026',
  },
  emma: {
    id: 'emma',
    gender: 'female',
    heightScale: 0.99,
    shoulderHalfW: 28.0,
    jawWidth: 23.8,
    chinLength: 28.0,
    skin: '#f8dccb',
    skinShadow: '#e2bda7',
    tedSkin: '#f6daca',
    tedSkinShadow: '#dfbaa5',
    lipTint: '#c37167',
    hairStyle: 'emma_wavy',
    hair: '#9c4c2f',
    hairHighlight: '#b96443',
    hairShadow: '#76341c',
    outfit: 'rust_cardigan_jeans',
    topColor: '#b3573b',
    topShadow: '#8f4028',
    tedTopColor: '#ac583f',
    tedTopShadow: '#89412b',
    underColor: '#f3ede0',
    bottomColor: '#486284',
    bottomShadow: '#354965',
    shoeColor: '#eee8dc',
    freckles: true,
  },
  neighbor: {
    id: 'neighbor',
    gender: 'male',
    heightScale: 1.05,
    shoulderHalfW: 31.5,
    jawWidth: 25.2,
    chinLength: 29.8,
    skin: '#eecab3',
    skinShadow: '#d6aa8f',
    tedSkin: '#edd0bc',
    tedSkinShadow: '#d4b098',
    lipTint: '#a66d64',
    hairStyle: 'senior_swept',
    hair: '#9da2a6',
    hairHighlight: '#bfc4c8',
    hairShadow: '#777d82',
    outfit: 'navy_suit_tie',
    topColor: '#32435f',
    topShadow: '#233046',
    tedTopColor: '#3d4d66',
    tedTopShadow: '#2b384d',
    underColor: '#f5f3ee',
    bottomColor: '#2d3c56',
    bottomShadow: '#1f2b3f',
    shoeColor: '#4a2d1d',
    glasses: true,
    beard: true,
  },
  sam: {
    id: 'sam',
    gender: 'male',
    heightScale: 1.04,
    shoulderHalfW: 30.8,
    jawWidth: 24.6,
    chinLength: 30.0,
    skin: '#f0cdb6',
    skinShadow: '#d8ad92',
    tedSkin: '#efd0bb',
    tedSkinShadow: '#d6b097',
    lipTint: '#ae6f64',
    hairStyle: 'sam_feathered',
    hair: '#6c4830',
    hairHighlight: '#895e42',
    hairShadow: '#4d321f',
    outfit: 'sage_blazer_shirt',
    topColor: '#78866c',
    topShadow: '#5d6b52',
    tedTopColor: '#76846b',
    tedTopShadow: '#5b6851',
    underColor: '#f1ece0',
    bottomColor: '#3d3936',
    bottomShadow: '#2b2826',
    shoeColor: '#573a26',
  },
  jake: {
    id: 'jake',
    gender: 'male',
    heightScale: 1.04,
    shoulderHalfW: 28.0,
    jawWidth: 22.5,
    chinLength: 29.6,
    skin: '#f1ccb4',
    skinShadow: '#d8ad91',
    tedSkin: '#f0ceba',
    tedSkinShadow: '#d6b098',
    lipTint: '#ae6e63',
    hairStyle: 'sam_feathered',
    hair: '#5a3d28',
    hairHighlight: '#765239',
    hairShadow: '#3f291a',
    outfit: 'teal_pullover_chinos',
    topColor: '#3e5673',
    topShadow: '#2c3f56',
    tedTopColor: '#455b75',
    tedTopShadow: '#314359',
    underColor: '#f3efe5',
    bottomColor: '#8d7a62',
    bottomShadow: '#6f5e49',
    shoeColor: '#ece5d7',
  },
  raju: {
    id: 'raju',
    gender: 'male',
    heightScale: 1.02,
    shoulderHalfW: 27.5,
    jawWidth: 22.2,
    chinLength: 29.2,
    skin: '#ba815b',
    skinShadow: '#996441',
    tedSkin: '#bc8561',
    tedSkinShadow: '#9b6847',
    lipTint: '#844b43',
    hairStyle: 'short_crop',
    hair: '#201c1b',
    hairHighlight: '#38312f',
    hairShadow: '#120f0e',
    outfit: 'teal_pullover_chinos',
    topColor: '#38626f',
    topShadow: '#274752',
    tedTopColor: '#416672',
    tedTopShadow: '#2e4c56',
    underColor: '#f1ede3',
    bottomColor: '#333234',
    bottomShadow: '#232224',
    shoeColor: '#4c3323',
  },
  wei: {
    id: 'wei',
    gender: 'male',
    heightScale: 1.03,
    shoulderHalfW: 27.2,
    jawWidth: 21.8,
    chinLength: 29.0,
    skin: '#eed0b7',
    skinShadow: '#d4af92',
    tedSkin: '#edd2bc',
    tedSkinShadow: '#d4b299',
    lipTint: '#ad6d63',
    hairStyle: 'short_crop',
    hair: '#221f1f',
    hairHighlight: '#3a3636',
    hairShadow: '#131111',
    outfit: 'teal_pullover_chinos',
    topColor: '#3f6774',
    topShadow: '#2c4b56',
    tedTopColor: '#466a75',
    tedTopShadow: '#335059',
    underColor: '#f3eee4',
    bottomColor: '#323133',
    bottomShadow: '#222123',
    shoeColor: '#3f2a1d',
    glasses: true,
  },
  maya: {
    id: 'maya',
    gender: 'female',
    heightScale: 0.98,
    shoulderHalfW: 24.0,
    jawWidth: 20.8,
    chinLength: 27.8,
    skin: '#eac5ab',
    skinShadow: '#d1a486',
    tedSkin: '#e9c8b0',
    tedSkinShadow: '#d0a78c',
    lipTint: '#ba675e',
    hairStyle: 'maya_bun',
    hair: '#241f1e',
    hairHighlight: '#3c3432',
    hairShadow: '#151211',
    outfit: 'rust_cardigan_jeans',
    topColor: '#4f756a',
    topShadow: '#39584f',
    tedTopColor: '#56786e',
    tedTopShadow: '#3f5c53',
    underColor: '#f4efe5',
    bottomColor: '#363c48',
    bottomShadow: '#252932',
    shoeColor: '#ece5d8',
  },
  sabina: {
    id: 'sabina',
    gender: 'female',
    heightScale: 0.99,
    shoulderHalfW: 24.2,
    jawWidth: 21.0,
    chinLength: 28.0,
    skin: '#ddb190',
    skinShadow: '#c1916f',
    tedSkin: '#deb496',
    tedSkinShadow: '#c29576',
    lipTint: '#a95c54',
    hairStyle: 'emma_wavy',
    hair: '#271f1c',
    hairHighlight: '#3f322d',
    hairShadow: '#17110f',
    outfit: 'rust_cardigan_jeans',
    topColor: '#b05739',
    topShadow: '#8b4027',
    tedTopColor: '#ab593e',
    tedTopShadow: '#87422b',
    underColor: '#f3ede2',
    bottomColor: '#3a4c6a',
    bottomShadow: '#29374e',
    shoeColor: '#ebe4d6',
  },
  barista: {
    id: 'barista',
    gender: 'male',
    heightScale: 1.0,
    shoulderHalfW: 29.5,
    jawWidth: 24.0,
    chinLength: 28.8,
    skin: '#eabfa3',
    skinShadow: '#cf9e80',
    tedSkin: '#e9c3aa',
    tedSkinShadow: '#ce9f83',
    lipTint: '#a4645b',
    hairStyle: 'short_crop',
    hair: '#4d3323',
    hairHighlight: '#684733',
    hairShadow: '#362216',
    outfit: 'barista_apron',
    topColor: '#e7e0d2',
    topShadow: '#cbc2b0',
    tedTopColor: '#e6dfd2',
    tedTopShadow: '#cabfa9',
    underColor: '#564234',
    bottomColor: '#322f2d',
    bottomShadow: '#221f1e',
    shoeColor: '#3a271c',
  },
};

export function resolveDualCharacterSpec(who: string, avatar?: string): DualCharacterSpec {
  const key = `${who || ''} ${avatar || ''}`.trim().toLowerCase();
  if (key.includes('sakura')) return DUAL_STYLE_CAST.sakura!;
  if (key.includes('emma') || key.includes('sara')) return DUAL_STYLE_CAST.emma!;
  if (key.includes('neighbor') || key.includes('senior') || key.includes('manager')) {
    return DUAL_STYLE_CAST.neighbor!;
  }
  if (key.includes('barista') || key.includes('server') || key.includes('cashier')) {
    return DUAL_STYLE_CAST.barista!;
  }
  if (key.includes('sam') || key.includes('alex')) return DUAL_STYLE_CAST.sam!;
  if (key.includes('jake') || key.includes('ben')) return DUAL_STYLE_CAST.jake!;
  if (key.includes('raju') || key.includes('rohan')) return DUAL_STYLE_CAST.raju!;
  if (key.includes('wei') || key.includes('kenji') || key.includes('minho')) {
    return DUAL_STYLE_CAST.wei!;
  }
  if (key.includes('maya') || key.includes('asha') || key.includes('mei')) {
    return DUAL_STYLE_CAST.maya!;
  }
  if (key.includes('sabina') || key.includes('hannah') || key.includes('jisoo')) {
    return DUAL_STYLE_CAST.sabina!;
  }
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  const pool = [
    DUAL_STYLE_CAST.sam!,
    DUAL_STYLE_CAST.emma!,
    DUAL_STYLE_CAST.jake!,
    DUAL_STYLE_CAST.sakura!,
  ];
  return pool[h % pool.length]!;
}

// ---------------------------------------------------------------------------
// Snappy Pose-to-Pose "Suddenness" Timing Curves (Zero Floaty Sine Bobbing!)
// ---------------------------------------------------------------------------

function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 10000;
}

/**
 * Snappy Toon-Boom / Rick-and-Morty pose transition curve:
 * Holds 0 until `edge0`, snaps across `~95 ms` with a subtle 5% micro-overshoot,
 * and locks solidly to `1.0` (zero continuous drift).
 */
export function snappyTransition(t: number, edge0: number, duration = 0.095): number {
  if (t <= edge0) return 0;
  const u = (t - edge0) / Math.max(0.02, duration);
  if (u >= 1) return 1;
  // Fast cubic-out with gentle 4.5% overshoot at u=0.72 settling cleanly to 1.0
  const base = 1 - Math.pow(1 - u, 3);
  const overshoot = Math.sin(u * Math.PI) * 0.045 * u;
  return base + overshoot;
}

/**
 * Evaluates a stepped Pose-Hold sequence: given a beat window (~0.72s per hold),
 * transitions briskly over the first `90 ms` and holds rock-steady for the remaining `630 ms`.
 */
export function evaluateSnappyBeatValue(
  tSec: number,
  seed: number,
  values: readonly number[],
  beatPeriodSec = 0.76
): number {
  if (values.length === 0) return 0;
  const quantT = Math.floor(tSec * 15) / 15; // Stepped on twos/threes (15fps)
  const rawIdx = Math.max(0, Math.floor(quantT / beatPeriodSec));
  const localT = quantT - rawIdx * beatPeriodSec;
  const pick = (idx: number) => values[(idx * 7 + seed) % values.length]!;
  const prev = rawIdx === 0 ? values[seed % values.length]! : pick(rawIdx - 1);
  const curr = pick(rawIdx);
  const alpha = snappyTransition(localT, 0, 0.09);
  return prev + (curr - prev) * alpha;
}

export function sampleSnappyBlink(nowSec: number, who: string): number {
  const seed = hashSeed(who);
  const period = 3.7 + (seed % 17) * 0.11;
  const ph = (nowSec + (seed % 97) * 0.031) % period;
  // True 2-frame cartoon blink (snaps shut and snaps open, never slow-motion lid droop)
  if (ph < 0.038) return 0.55;
  if (ph < 0.105) return 1.0;
  if (ph < 0.140) return 0.40;
  return 0.0;
}

/**
 * Computes deterministic snappy micro-acting (head tilt, brow asymmetry, eye saccades,
 * upper-lid attitude, and hand dexterity) for both speakers and active listeners.
 */
export function computeSnappyActingModulation(params: {
  who: string;
  specId: string;
  isSpeaker: boolean;
  isSpeechActive: boolean;
  tSec: number;
  nowSec: number;
  speechEnergy: number;
  defaultListenHand?: DualHandPose;
}): {
  headTiltRad: number;
  torsoLeanRad: number;
  shoulderShrugPx: number;
  innerBrowLift: number;
  outerBrowLift: number;
  upperLidDroop: number;
  gazeOffsetX: number;
  gazeOffsetY: number;
  nearHandPose: DualHandPose;
  nearGestureAmt: number;
} {
  const seed = hashSeed(params.who);
  const { isSpeaker, isSpeechActive, tSec, nowSec, speechEnergy, specId } = params;

  if (isSpeaker && isSpeechActive) {
    const headTiltRad = evaluateSnappyBeatValue(
      tSec,
      seed,
      [-0.038, 0.028, 0.0, 0.044, -0.022, 0.015],
      0.74
    );
    const torsoLeanRad = evaluateSnappyBeatValue(
      tSec,
      seed + 3,
      [0.032, 0.048, 0.022, 0.042],
      1.15
    );
    const shoulderShrugPx =
      speechEnergy > 0.62
        ? evaluateSnappyBeatValue(tSec, seed + 5, [0, -2.5, 0, -1.8], 0.68)
        : 0;
    const innerBrowLift =
      evaluateSnappyBeatValue(tSec, seed + 11, [0.18, 0.42, 0.08, 0.34, 0.15], 0.68) +
      (speechEnergy > 0.68 ? 0.14 : 0);
    const outerBrowLift = evaluateSnappyBeatValue(
      tSec,
      seed + 17,
      [0.14, 0.32, 0.02, 0.28, 0.18],
      0.68
    );
    const upperLidDroop = evaluateSnappyBeatValue(
      tSec,
      seed + 23,
      [0.10, 0.04, 0.18, 0.08],
      0.92
    );

    // Subtle saccade: holds eye contact, occasionally darts slightly up/aside on a thought beat
    const gazeOffsetX = evaluateSnappyBeatValue(
      tSec,
      seed + 29,
      [0, 0, 0, -0.18, 0, 0.12],
      1.05
    );
    const gazeOffsetY = evaluateSnappyBeatValue(
      tSec,
      seed + 31,
      [0, 0, -0.14, 0, 0.06, 0],
      1.05
    );

    // Pose-to-pose hand gesture beat (snaps to gesture pose, holds, returns cleanly)
    const handBeatIdx = Math.floor(Math.floor(tSec * 15) / 15 / 0.86);
    const handPoses: readonly DualHandPose[] =
      specId === 'sakura'
        ? ['open_palm_talk', 'chin_thought', 'emphasis_pinch', 'relaxed']
        : specId === 'sam' || specId === 'jake'
          ? ['open_palm_talk', 'pocket_tuck', 'emphasis_pinch', 'open_palm_talk']
          : ['open_palm_talk', 'emphasis_pinch', 'open_palm_talk', 'relaxed'];
    const nearHandPose = handPoses[(handBeatIdx + seed) % handPoses.length]!;
    const rawGestAmt =
      nearHandPose === 'relaxed' || nearHandPose === 'pocket_tuck'
        ? 0.0
        : evaluateSnappyBeatValue(tSec, seed + 41, [0.88, 0.64, 0.94, 0.55], 0.86);

    return {
      headTiltRad,
      torsoLeanRad,
      shoulderShrugPx,
      innerBrowLift,
      outerBrowLift,
      upperLidDroop,
      gazeOffsetX,
      gazeOffsetY,
      nearHandPose,
      nearGestureAmt: rawGestAmt,
    };
  }

  // Active Listener State: Completely calm torso, attentive saccades + occasional polite nod!
  const listenClock = isSpeechActive ? tSec : Math.floor(nowSec * 0.5) * 2.0;
  const politeNod =
    isSpeechActive && tSec > 0.9
      ? evaluateSnappyBeatValue(listenClock, seed + 7, [0, 0.036, 0, 0, 0.028], 1.35)
      : 0.01;
  const defaultHand: DualHandPose =
    params.defaultListenHand ??
    (specId === 'sakura'
      ? 'chin_thought'
      : specId === 'sam' || specId === 'jake'
        ? 'pocket_tuck'
        : 'relaxed');

  return {
    headTiltRad: politeNod,
    torsoLeanRad: 0.015,
    shoulderShrugPx: 0,
    innerBrowLift: politeNod > 0.02 ? 0.22 : 0.10,
    outerBrowLift: politeNod > 0.02 ? 0.16 : 0.08,
    upperLidDroop: politeNod > 0.02 ? 0.28 : 0.14,
    gazeOffsetX: isSpeechActive
      ? evaluateSnappyBeatValue(tSec, seed + 53, [0, 0, 0.08, 0, -0.06], 1.6)
      : 0,
    gazeOffsetY: isSpeechActive
      ? evaluateSnappyBeatValue(tSec, seed + 59, [0, 0.08, 0, -0.05], 1.6)
      : 0,
    nearHandPose: defaultHand,
    nearGestureAmt: defaultHand === 'chin_thought' ? 1.0 : 0.0,
  };
}

// ---------------------------------------------------------------------------
// 2-Bone Analytical Planar IK & Tapered Tailored Sleeve / Trouser Limbs
// ---------------------------------------------------------------------------

function solvePlanarIK(
  rx: number,
  ry: number,
  tx: number,
  ty: number,
  L1: number,
  L2: number,
  bendDir: 1 | -1
): { jx: number; jy: number; ex: number; ey: number; upperAngle: number; lowerAngle: number } {
  const dx = tx - rx;
  const dy = ty - ry;
  const rawDist = Math.hypot(dx, dy);
  const minD = Math.abs(L1 - L2) + 2;
  const maxD = L1 + L2 - 1.2;
  const d = Math.max(minD, Math.min(maxD, rawDist || minD));
  const baseAng = Math.atan2(dy, dx);
  const cosA = Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)));
  const angA = Math.acos(cosA);
  const upperAngle = baseAng + bendDir * angA;
  const jx = rx + Math.cos(upperAngle) * L1;
  const jy = ry + Math.sin(upperAngle) * L1;
  const ex = rx + Math.cos(baseAng) * d;
  const ey = ry + Math.sin(baseAng) * d;
  const lowerAngle = Math.atan2(ey - jy, ex - jx);
  return { jx, jy, ex, ey, upperAngle, lowerAngle };
}

function boilOffset(style: Artico2DVisualStyle, nowSec: number, salt: number): number {
  if (style !== 'ted-spolitak') return 0;
  const tick = Math.floor(nowSec * 10); // Subtle 10fps 2-frame hand-inked boil
  const h = Math.sin(tick * 12.9898 + salt * 78.233) * 43758.5453;
  return ((h - Math.floor(h)) - 0.5) * 0.52;
}

function drawTailoredLimb(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  x0: number,
  y0: number,
  jx: number,
  jy: number,
  x1: number,
  y1: number,
  rootWidth: number,
  tipWidth: number,
  fill: string,
  opts?: {
    cuffColor?: string;
    isRibbedCuff?: boolean;
    isRolledDenimCuff?: boolean;
    drawElbowCreases?: boolean;
    litSide?: 1 | -1;
    nowSec?: number;
  }
): void {
  const ink = style === 'ted-spolitak' ? TED_INK : RM_INK;
  const lineW = style === 'ted-spolitak' ? 1.95 : 2.15;
  const b = boilOffset(style, opts?.nowSec ?? 0, x0 + y0);

  // Build tapered polygon tube (`root -> elbow/knee -> wrist/ankle`)
  const uAng = Math.atan2(jy - y0, jx - x0);
  const lAng = Math.atan2(y1 - jy, x1 - jx);
  const uNx = -Math.sin(uAng);
  const uNy = Math.cos(uAng);
  const lNx = -Math.sin(lAng);
  const lNy = Math.cos(lAng);
  const mAng = Math.atan2(uNy + lNy, uNx + lNx);
  const mNx = Math.cos(mAng);
  const mNy = Math.sin(mAng);

  const r0 = rootWidth * 0.5;
  const rMid = (rootWidth * 0.52 + tipWidth * 0.48) * 0.5;
  const r1 = tipWidth * 0.5;

  const tracePoly = () => {
    ctx.beginPath();
    ctx.moveTo(x0 + uNx * r0 + b, y0 + uNy * r0);
    ctx.quadraticCurveTo(
      jx + mNx * rMid + b,
      jy + mNy * rMid,
      x1 + lNx * r1,
      y1 + lNy * r1
    );
    ctx.lineTo(x1 - lNx * r1, y1 - lNy * r1);
    ctx.quadraticCurveTo(
      jx - mNx * rMid - b,
      jy - mNy * rMid,
      x0 - uNx * r0,
      y0 - uNy * r0
    );
    ctx.closePath();
  };

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  tracePoly();
  ctx.fillStyle = fill;
  ctx.fill();

  // Denys Spolitak TED-Ed signature: crisp 1.8px pale off-white rim highlight along lit edge!
  if (style === 'ted-spolitak') {
    // Inset 2.2px inside the charcoal outline (exact Denys Spolitak inner white rim highlight!)
    ctx.save();
    ctx.clip();
    const side = opts?.litSide ?? 1;
    ctx.beginPath();
    ctx.moveTo(x0 + uNx * (r0 - 2.6) * side, y0 + uNy * (r0 - 2.6) * side);
    ctx.quadraticCurveTo(
      jx + mNx * (rMid - 2.6) * side,
      jy + mNy * (rMid - 2.6) * side,
      x1 + lNx * (r1 - 2.4) * side,
      y1 + lNy * (r1 - 2.4) * side
    );
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.restore();
  }

  tracePoly();
  ctx.strokeStyle = ink;
  ctx.lineWidth = lineW;
  ctx.stroke();

  // Subtle interior elbow/knee fabric fold ticks when limb is bent!
  const bendAngle = Math.abs(((lAng - uAng + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
  if (opts?.drawElbowCreases && bendAngle > 0.22) {
    const innerSign = Math.sin(lAng - uAng) >= 0 ? 1 : -1;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.35;
    ctx.beginPath();
    ctx.moveTo(jx + mNx * rMid * 0.85 * innerSign, jy + mNy * rMid * 0.85 * innerSign);
    ctx.lineTo(jx + mNx * rMid * 0.12 * innerSign - Math.cos(lAng) * 4, jy + mNy * rMid * 0.12 * innerSign - Math.sin(lAng) * 4);
    ctx.moveTo(jx + mNx * rMid * 0.72 * innerSign + Math.cos(lAng) * 4.5, jy + mNy * rMid * 0.72 * innerSign + Math.sin(lAng) * 4.5);
    ctx.lineTo(jx + mNx * rMid * 0.22 * innerSign + Math.cos(lAng) * 1.5, jy + mNy * rMid * 0.22 * innerSign + Math.sin(lAng) * 1.5);
    ctx.stroke();
  }

  // Ribbed knit sweater cuff, crisp shirt cuff, or rolled indigo denim ankle cuff!
  if (opts?.isRibbedCuff || opts?.cuffColor || opts?.isRolledDenimCuff) {
    const cuffLen = opts.isRolledDenimCuff ? 7.5 : 6.5;
    const cx = x1 - Math.cos(lAng) * cuffLen;
    const cy = y1 - Math.sin(lAng) * cuffLen;
    ctx.beginPath();
    ctx.moveTo(cx + lNx * (r1 + 0.7), cy + lNy * (r1 + 0.7));
    ctx.lineTo(x1 + lNx * (r1 + 0.4), y1 + lNy * (r1 + 0.4));
    ctx.lineTo(x1 - lNx * (r1 + 0.4), y1 - lNy * (r1 + 0.4));
    ctx.lineTo(cx - lNx * (r1 + 0.7), cy - lNy * (r1 + 0.7));
    ctx.closePath();
    ctx.fillStyle = opts.cuffColor ?? fill;
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = lineW * 0.88;
    ctx.stroke();

    if (opts.isRibbedCuff) {
      ctx.lineWidth = 1.1;
      for (const rib of [-0.45, 0, 0.45]) {
        ctx.beginPath();
        ctx.moveTo(cx + lNx * r1 * rib, cy + lNy * r1 * rib);
        ctx.lineTo(x1 + lNx * r1 * rib, y1 + lNy * r1 * rib);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

// ---------------------------------------------------------------------------
// 5-Finger Smooth-Wrist Minimalist Hands & Prop Attachments
// ---------------------------------------------------------------------------

function drawStructuredBriefcase(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  hx: number,
  hy: number
): void {
  const ink = style === 'ted-spolitak' ? TED_INK : RM_INK;
  ctx.save();
  ctx.translate(hx, hy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Arched leather handle
  ctx.beginPath();
  ctx.arc(0, 7, 10.5, Math.PI, 0, false);
  ctx.lineWidth = 4.6;
  ctx.strokeStyle = ink;
  ctx.stroke();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = '#7e4a2b';
  ctx.stroke();

  const bw = 64;
  const bh = 46;
  ctx.beginPath();
  ctx.roundRect(-bw * 0.5, 7, bw, bh, 5.5);
  ctx.fillStyle = style === 'ted-spolitak' ? '#8c5838' : '#8b512f';
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#6e3e22';
  ctx.fillRect(-bw * 0.5, 41, bw, 14);
  ctx.fillRect(-bw * 0.5, 7, 9, bh);
  if (style === 'ted-spolitak') {
    ctx.strokeStyle = TED_RIM;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(bw * 0.5 - 1.5, 9);
    ctx.lineTo(bw * 0.5 - 1.5, 51);
    ctx.stroke();
  }
  ctx.restore();

  ctx.lineWidth = 2.0;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Stitched top flap
  ctx.beginPath();
  ctx.roundRect(-bw * 0.5 + 1, 7, bw - 2, 18, [5.5, 5.5, 4, 4]);
  ctx.fillStyle = style === 'ted-spolitak' ? '#9b6543' : '#9c5d37';
  ctx.fill();
  ctx.lineWidth = 1.85;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Center brass latch lock (matching both model sheets!)
  ctx.beginPath();
  ctx.roundRect(-5, 21, 10, 10.5, 2);
  ctx.fillStyle = '#dab05e';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.restore();
}

function drawDualHand(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  wx: number,
  wy: number,
  forearmAngle: number,
  facing: 1 | -1,
  pose: DualHandPose,
  skin: string,
  skinShadow: string,
  pocketSlashColor?: string,
  wagRad = 0
): void {
  const ink = style === 'ted-spolitak' ? TED_INK : RM_INK;
  const lw = style === 'ted-spolitak' ? 1.75 : 1.95;

  if (pose === 'pocket_tuck') {
    // Hand tucked cleanly inside trouser/blazer pocket with crisp angled pocket welt line!
    ctx.save();
    ctx.translate(wx, wy);
    ctx.beginPath();
    ctx.moveTo(-8 * facing, -7);
    ctx.lineTo(7 * facing, 7);
    ctx.lineWidth = lw + 0.5;
    ctx.strokeStyle = pocketSlashColor ?? ink;
    ctx.stroke();
    ctx.lineWidth = lw;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.translate(wx, wy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (pose === 'grip_briefcase') {
    drawStructuredBriefcase(ctx, style, 0, 2);
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    for (let i = -1.5; i <= 1.5; i += 1) {
      ctx.beginPath();
      ctx.roundRect(i * 3.6 - 1.9, -3, 3.8, 8.2, 1.9);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (pose === 'chin_thought') {
    // Thoughtful hand-near-chin pose (Sakura in TED-Ed sheet & fridge scene in TED-Ed video!)
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.ellipse(0, 1, 5.8, 6.8, -facing * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Gently curled index finger resting upward toward chin
    ctx.beginPath();
    ctx.moveTo(facing * 2.5, -4);
    ctx.quadraticCurveTo(facing * 5.5, -11, -facing * 2.5, -11.5);
    ctx.quadraticCurveTo(-facing * 5.5, -11, -facing * 3.5, -6.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Second curled finger tuck
    ctx.beginPath();
    ctx.arc(facing * 2.2, -1.5, 3.0, 0, Math.PI * 1.3);
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (pose === 'wave_hi') {
    ctx.rotate(-Math.PI * 0.5 + wagRad + facing * 0.16);
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    // Smooth-wrist minimalist 5-finger open greeting hand (no bony knuckles!)
    ctx.beginPath();
    ctx.moveTo(-4, -5.2);
    ctx.lineTo(4, -5.8);
    // 4 clean rounded fingers fanning naturally
    const tips: ReadonlyArray<[number, number, number, number]> = [
      [14.5, -7.2, 5.5, -3.2],
      [16.8, -2.5, 6.2, -0.6],
      [16.0, 2.2, 5.8, 2.2],
      [13.2, 6.4, 4.0, 5.4],
    ];
    for (const [tx, ty, vx, vy] of tips) {
      ctx.quadraticCurveTo(tx, ty - 1.5, tx, ty);
      ctx.quadraticCurveTo(tx - 1, ty + 1.8, vx, vy);
    }
    ctx.quadraticCurveTo(-1, 6.2, -4, 4.8);
    // Smooth thumb branching off upper palm
    ctx.moveTo(0, -4.5);
    ctx.quadraticCurveTo(4.5, -12.5 * (facing > 0 ? 1 : -1), 8.2, -10.5 * (facing > 0 ? 1 : -1));
    ctx.quadraticCurveTo(9.0, -7.8 * (facing > 0 ? 1 : -1), 4.2, -5.0);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (pose === 'open_palm_talk' || pose === 'emphasis_pinch') {
    ctx.rotate(forearmAngle * 0.55);
    ctx.fillStyle = skin;
    ctx.strokeStyle = ink;
    ctx.lineWidth = lw;
    // Upturned natural conversational hand (like Emma in the cast sheet!)
    ctx.beginPath();
    ctx.ellipse(5.5, 0.5, 7.2, 5.0, -0.1 * facing, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Thumb angled softly upward
    ctx.beginPath();
    ctx.moveTo(2.0, -3.2);
    ctx.quadraticCurveTo(5.8, -9.2, 9.2, -7.4);
    ctx.quadraticCurveTo(9.4, -4.8, 5.6, -2.4);
    ctx.fill();
    ctx.stroke();

    // Tapered fingers extending cleanly outward
    const fingerCount = pose === 'emphasis_pinch' ? 2 : 3;
    for (let k = 0; k < fingerCount; k++) {
      ctx.save();
      ctx.translate(10.2, -2.6 + k * 2.7);
      ctx.rotate(-0.16 + k * 0.14);
      ctx.beginPath();
      ctx.roundRect(0, -1.7, 10.2 - k * 1.1, 3.4, 1.7);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  // Default `'relaxed'` or `'cup_rest'`: natural smooth wrist tapering into relaxed fingers
  ctx.rotate(forearmAngle);
  ctx.fillStyle = skin;
  ctx.strokeStyle = ink;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(-2, -4.6);
  ctx.quadraticCurveTo(7.5, -5.0, 13.0, -1.8);
  ctx.quadraticCurveTo(14.5, 1.2, 11.8, 4.0);
  ctx.quadraticCurveTo(5.5, 5.2, -2, 4.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Delicate interior thumb/finger separation line
  ctx.beginPath();
  ctx.moveTo(4.5, -1.2);
  ctx.quadraticCurveTo(9.8, -0.4, 10.6, 2.8);
  ctx.lineWidth = 1.25;
  ctx.strokeStyle = skinShadow;
  ctx.stroke();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.15;
  ctx.stroke();

  ctx.restore();
}

// ---------------------------------------------------------------------------
// Sculpted Grounded Hair, Distinct Adult Head Shapes, Dual Eyes & 9 Phonemes
// ---------------------------------------------------------------------------

function drawDualBackHair(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  spec: DualCharacterSpec,
  yaw: number
): void {
  const ink = style === 'ted-spolitak' ? TED_INK : RM_INK;
  const lw = style === 'ted-spolitak' ? 1.9 : 2.1;
  const shiftX = -yaw * 5.5;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (spec.hairStyle === 'sakura_bun' || spec.hairStyle === 'maya_bun') {
    const bunSide = yaw >= 0 ? -1 : 1;
    const bunX = shiftX + bunSide * 22.5;
    const bunY = 4.5;
    ctx.beginPath();
    ctx.arc(bunX, bunY, 12.8, 0, Math.PI * 2);
    ctx.fillStyle = spec.hairShadow;
    ctx.fill();
    ctx.lineWidth = lw;
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Coiled hair twist crease inside bun
    ctx.beginPath();
    ctx.arc(bunX - bunSide * 1.5, bunY - 1, 7.5, 0.35, Math.PI * 1.6);
    ctx.lineWidth = 1.35;
    ctx.strokeStyle = spec.hairHighlight;
    ctx.stroke();
  } else if (spec.hairStyle === 'emma_wavy') {
    // Soft wavy shoulder-length back hair mass behind neck & shoulders (arched behind neck, never a bib!)
    ctx.beginPath();
    ctx.moveTo(-24 + shiftX, -14);
    ctx.bezierCurveTo(-34 + shiftX, 2, -31 + shiftX, 17, -36 + shiftX, 32);
    ctx.quadraticCurveTo(-29 + shiftX, 37, -21 + shiftX, 33);
    ctx.quadraticCurveTo(-15 + shiftX, 36, -10 + shiftX, 26);
    ctx.quadraticCurveTo(0 + shiftX, 18, 10 + shiftX, 26);
    ctx.quadraticCurveTo(15 + shiftX, 36, 21 + shiftX, 33);
    ctx.quadraticCurveTo(29 + shiftX, 37, 35 + shiftX, 31);
    ctx.bezierCurveTo(30 + shiftX, 16, 33 + shiftX, 2, 23 + shiftX, -14);
    ctx.closePath();
    ctx.fillStyle = spec.hairShadow;
    ctx.fill();
    ctx.lineWidth = lw;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }

  ctx.restore();
}

function drawDualFrontHair(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  spec: DualCharacterSpec,
  yaw: number
): void {
  const ink = style === 'ted-spolitak' ? TED_INK : RM_INK;
  const lw = style === 'ted-spolitak' ? 1.9 : 2.1;
  const px = yaw * 4.2;

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (spec.hairStyle === 'sakura_bun' || spec.hairStyle === 'maya_bun') {
    const partX = spec.hairStyle === 'sakura_bun' ? -6 + px : 4 + px;
    const traceCap = () => {
      ctx.beginPath();
      ctx.moveTo(partX, -27.5);
      ctx.bezierCurveTo(partX - 16, -26, -27, -11, -24, 5);
      ctx.quadraticCurveTo(-21, -8, -14, -15.5);
      ctx.quadraticCurveTo(-6, -21, partX, -19.5);
      ctx.quadraticCurveTo(11 + px, -20.5, 19, -12.5);
      ctx.quadraticCurveTo(23.5, -7, 24, 4);
      ctx.bezierCurveTo(27.5, -13, 18 + px, -32, -1 + px, -32.5);
      ctx.quadraticCurveTo(-14 + px, -32.5, partX, -27.5);
      ctx.closePath();
    };
    traceCap();
    ctx.fillStyle = spec.hair;
    ctx.fill();

    // Glossy pill-arc crown highlight in TED-Ed (like Image 8 grey bob!) or warm sheen in RM
    ctx.beginPath();
    ctx.moveTo(partX - 11, -24.5);
    ctx.quadraticCurveTo(partX + 2, -29.2, partX + 15, -22.2);
    ctx.lineWidth = style === 'ted-spolitak' ? 2.8 : 2.3;
    ctx.strokeStyle =
      style === 'ted-spolitak' ? 'rgba(255, 253, 248, 0.42)' : spec.hairHighlight;
    ctx.stroke();
    if (style === 'ted-spolitak') {
      ctx.beginPath();
      ctx.arc(partX + 18.5, -19.2, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 253, 248, 0.42)';
      ctx.fill();
    }

    traceCap();
    ctx.lineWidth = lw;
    ctx.strokeStyle = ink;
    ctx.stroke();
  } else if (spec.hairStyle === 'emma_wavy') {
    // Swept parted crown waves that open cleanly around the cheeks (never a boxy helmet!)
    const partX = -7 + px;
    const traceWaves = () => {
      ctx.beginPath();
      ctx.moveTo(partX, -26);
      ctx.bezierCurveTo(-24, -27, -33, -12, -31, 4);
      ctx.bezierCurveTo(-30, 14, -36, 23, -32, 31);
      ctx.quadraticCurveTo(-25, 29, -24, 18);
      ctx.bezierCurveTo(-23, 5, -24, -8, -16, -16.5);
      ctx.quadraticCurveTo(-7, -21.5, partX, -19.5);
      ctx.quadraticCurveTo(11 + px, -20.5, 19, -13);
      ctx.bezierCurveTo(24.5, -6, 24, 8, 26, 20);
      ctx.quadraticCurveTo(28, 28, 33, 27);
      ctx.bezierCurveTo(36, 18, 31, 6, 31.5, -5);
      ctx.bezierCurveTo(32, -21, 18 + px, -33, -2 + px, -33);
      ctx.quadraticCurveTo(-15 + px, -33, partX, -26);
      ctx.closePath();
    };
    traceWaves();
    ctx.fillStyle = spec.hair;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-26, -6);
    ctx.quadraticCurveTo(-24, 6, -27, 17);
    ctx.moveTo(26, -5);
    ctx.quadraticCurveTo(24, 6, 28, 16);
    ctx.lineWidth = style === 'ted-spolitak' ? 2.6 : 1.75;
    ctx.strokeStyle =
      style === 'ted-spolitak' ? 'rgba(255, 253, 248, 0.40)' : spec.hairHighlight;
    ctx.stroke();

    traceWaves();
    ctx.lineWidth = lw;
    ctx.strokeStyle = ink;
    ctx.stroke();
  } else {
    // Grounded men's hair (`senior_swept`, `sam_feathered`, `short_crop`)
    const tuft = spec.hairStyle === 'sam_feathered' ? 5.2 : spec.hairStyle === 'senior_swept' ? 2.6 : 1.4;
    const traceMensHair = () => {
      ctx.beginPath();
      ctx.moveTo(-23.5, 3);
      ctx.quadraticCurveTo(-27, -13, -20.5, -24.5);
      ctx.lineTo(-16.5, -28 - tuft * 0.45);
      ctx.lineTo(-11.5, -26);
      ctx.quadraticCurveTo(-4, -34 - tuft * 0.85, 7 + px, -32 - tuft * 0.55);
      ctx.lineTo(13 + px, -34.5 - tuft * 0.7);
      ctx.lineTo(16 + px, -29.5);
      ctx.quadraticCurveTo(26.5, -23, 24.5, 2.5);
      ctx.lineTo(21.5, 3);
      ctx.lineTo(20, -10.5);
      ctx.lineTo(15 + px, -17);
      ctx.lineTo(10.5 + px, -14 - tuft * 0.25);
      ctx.lineTo(5.5 + px, -19);
      ctx.lineTo(-1.5 + px, -15 - tuft * 0.3);
      ctx.lineTo(-7 + px, -19.5);
      ctx.lineTo(-14.5, -15);
      ctx.lineTo(-20, -9.5);
      ctx.lineTo(-21.5, 3);
      ctx.closePath();
    };
    traceMensHair();
    ctx.fillStyle = spec.hair;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-11, -25.5);
    ctx.quadraticCurveTo(3 + px, -30.5, 15 + px, -23.5);
    ctx.lineWidth = style === 'ted-spolitak' ? 2.6 : 2.2;
    ctx.strokeStyle =
      style === 'ted-spolitak' ? 'rgba(255, 253, 248, 0.40)' : spec.hairHighlight;
    ctx.stroke();

    traceMensHair();
    ctx.lineWidth = lw;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }

  ctx.restore();
}

function drawRickAndMortyMouth(
  ctx: CanvasRenderingContext2D,
  mx: number,
  my: number,
  viseme: ToonViseme,
  jawEnergy: number,
  smile: number
): void {
  ctx.save();
  ctx.translate(mx, my);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const e = 0.45 + 0.55 * Math.max(0, Math.min(1, jawEnergy));

  if (viseme === 'sil') {
    const curve = (smile - 0.25) * 4.4;
    // Subtle asymmetric adult resting mouth + tiny corner crease tick
    ctx.beginPath();
    ctx.moveTo(-6.6, -curve * 0.22);
    ctx.quadraticCurveTo(0.4, curve, 6.8, -curve * 0.34);
    ctx.lineWidth = 1.95;
    ctx.strokeStyle = RM_INK;
    ctx.stroke();
    if (smile > 0.55) {
      ctx.beginPath();
      ctx.arc(7.3, -curve * 0.34 - 0.3, 1.5, 0.5, 2.3);
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (viseme === 'PP') {
    // M / B / P pressed lips with corner ticks (exact match to concept_3 chart!)
    ctx.beginPath();
    ctx.moveTo(-6.4, 0.2);
    ctx.lineTo(6.4, 0.2);
    ctx.moveTo(-6.9, -1.2);
    ctx.lineTo(-6.1, 1.5);
    ctx.moveTo(6.9, -1.2);
    ctx.lineTo(6.1, 1.5);
    ctx.lineWidth = 1.9;
    ctx.strokeStyle = RM_INK;
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (viseme === 'FF') {
    // F / V rounded white chiclet teeth touching lower lip + 2 tiny lip-tuck ticks
    ctx.beginPath();
    ctx.moveTo(-6.0, -0.8);
    ctx.quadraticCurveTo(0, -1.6, 6.0, -0.8);
    ctx.quadraticCurveTo(4.6, 2.8, 0, 2.8);
    ctx.quadraticCurveTo(-4.6, 2.8, -6.0, -0.8);
    ctx.closePath();
    ctx.fillStyle = '#fcfbf7';
    ctx.fill();
    ctx.lineWidth = 1.75;
    ctx.strokeStyle = RM_INK;
    ctx.stroke();
    ctx.restore();
    return;
  }

  let w = 12.6;
  let h = 7.4;
  if (viseme === 'OO') {
    w = 5.6;
    h = 5.8;
  } else if (viseme === 'OH') {
    w = 8.4;
    h = 9.6 * e + 2.0;
  } else if (viseme === 'AA') {
    w = 13.6;
    h = 10.2 * e + 2.2;
  } else if (viseme === 'EH') {
    w = 12.8;
    h = 7.6 * e + 1.8;
  } else if (viseme === 'CH' || viseme === 'DD') {
    w = 11.6;
    h = 5.4 * e + 1.6;
  } else if (viseme === 'TH') {
    w = 11.4;
    h = 6.2 * e + 1.6;
  }

  ctx.beginPath();
  if (viseme === 'OO' || viseme === 'OH') {
    ctx.ellipse(0, h * 0.28, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
  } else {
    ctx.moveTo(-w * 0.5, -0.8);
    ctx.quadraticCurveTo(0, -1.9, w * 0.5, -0.8);
    ctx.bezierCurveTo(w * 0.54, h * 0.66, w * 0.26, h, 0, h);
    ctx.bezierCurveTo(-w * 0.26, h, -w * 0.54, h * 0.66, -w * 0.5, -0.8);
    ctx.closePath();
  }
  ctx.fillStyle = '#3a161a';
  ctx.fill();

  ctx.save();
  ctx.clip();

  // Clean rounded white chiclet teeth strip (`S/T/D` shows closed teeth grid!)
  if (viseme !== 'OO') {
    ctx.fillStyle = '#faf8f2';
    if (viseme === 'DD') {
      ctx.fillRect(-w * 0.55, -2, w * 1.1, h + 3);
      ctx.strokeStyle = 'rgba(29,26,24,0.38)';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, h * 0.45);
      ctx.lineTo(w * 0.5, h * 0.45);
      for (const tx of [-2.8, 0, 2.8]) {
        ctx.moveTo(tx, -2);
        ctx.lineTo(tx, h + 2);
      }
      ctx.stroke();
    } else {
      const th = Math.min(3.1, h * 0.34);
      ctx.fillRect(-w * 0.55, -2.2, w * 1.1, th + 1.4);
    }
  }

  // Flat coral tongue curve
  if (viseme !== 'DD') {
    ctx.beginPath();
    const ty = viseme === 'TH' ? h * 0.48 : h * 0.88;
    ctx.ellipse(0.6, ty, w * 0.38, h * 0.42, 0, Math.PI, 0, false);
    ctx.fillStyle = '#dc706b';
    ctx.fill();
  }
  ctx.restore();

  ctx.lineWidth = 1.85;
  ctx.strokeStyle = RM_INK;
  ctx.stroke();
  ctx.restore();
}

function drawTedSpolitakMouth(
  ctx: CanvasRenderingContext2D,
  mx: number,
  my: number,
  viseme: ToonViseme,
  jawEnergy: number,
  smile: number,
  lipTint: string
): void {
  // Denys Spolitak TED-Ed editorial mouths: smaller, warmer, delicate dry-ink proportions
  ctx.save();
  ctx.translate(mx, my);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const e = 0.42 + 0.58 * Math.max(0, Math.min(1, jawEnergy));

  if (viseme === 'sil' || viseme === 'PP') {
    const curve = viseme === 'PP' ? 0.2 : (smile - 0.22) * 3.5;
    ctx.beginPath();
    ctx.moveTo(-4.8, -curve * 0.2);
    ctx.quadraticCurveTo(0.2, curve, 5.0, -curve * 0.32);
    ctx.lineWidth = 1.7;
    ctx.strokeStyle = TED_INK;
    ctx.stroke();

    // Subtle soft lower-lip gouache tint dash
    ctx.beginPath();
    ctx.moveTo(-2.2, curve * 0.55 + 1.9);
    ctx.quadraticCurveTo(0, curve * 0.55 + 2.5, 2.2, curve * 0.55 + 1.9);
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = lipTint;
    ctx.stroke();
    ctx.restore();
    return;
  }

  let w = 8.4;
  let h = 5.0;
  if (viseme === 'OO') {
    w = 4.2;
    h = 4.5;
  } else if (viseme === 'OH') {
    w = 6.2;
    h = 6.8 * e + 1.4;
  } else if (viseme === 'AA') {
    w = 9.6;
    h = 7.0 * e + 1.6;
  } else if (viseme === 'EH') {
    w = 9.0;
    h = 5.4 * e + 1.4;
  } else {
    w = 8.0;
    h = 4.0 * e + 1.2;
  }

  ctx.beginPath();
  if (viseme === 'OO' || viseme === 'OH') {
    ctx.ellipse(0, h * 0.26, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
  } else {
    ctx.moveTo(-w * 0.5, -0.5);
    ctx.quadraticCurveTo(0, -1.2, w * 0.5, -0.5);
    ctx.bezierCurveTo(w * 0.52, h * 0.68, w * 0.24, h, 0, h);
    ctx.bezierCurveTo(-w * 0.24, h, -w * 0.52, h * 0.68, -w * 0.5, -0.5);
    ctx.closePath();
  }
  ctx.fillStyle = '#5a2b29';
  ctx.fill();

  ctx.save();
  ctx.clip();
  if (viseme !== 'OO' && viseme !== 'OH') {
    ctx.fillStyle = '#f8f4ea';
    ctx.fillRect(-w * 0.52, -1.6, w * 1.04, 2.3);
  }
  ctx.beginPath();
  ctx.ellipse(0.4, h * 0.9, w * 0.36, h * 0.4, 0, Math.PI, 0, false);
  ctx.fillStyle = '#cf746d';
  ctx.fill();
  ctx.restore();

  ctx.lineWidth = 1.65;
  ctx.strokeStyle = TED_INK;
  ctx.stroke();
  ctx.restore();
}

function drawDualHead(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  spec: DualCharacterSpec,
  pose: DualActorPose
): void {
  const ink = style === 'ted-spolitak' ? TED_INK : RM_INK;
  const lw = style === 'ted-spolitak' ? 1.9 : 2.15;
  const skin = style === 'ted-spolitak' ? spec.tedSkin : spec.skin;
  const skinShadow = style === 'ted-spolitak' ? spec.tedSkinShadow : spec.skinShadow;
  const yaw = Math.max(-1, Math.min(1, pose.headYaw));
  const b = boilOffset(style, pose.nowSec, 13.7);

  const jawOpenPx =
    pose.viseme === 'AA' || pose.viseme === 'OH'
      ? 2.8 * (0.4 + 0.6 * pose.jawEnergy)
      : pose.viseme === 'EH' || pose.viseme === 'CH'
        ? 1.5 * (0.4 + 0.6 * pose.jawEnergy)
        : 0;

  // (Back hair is drawn behind the neck inside drawDualStyleCharacter2D!)

  // 2. Ear opposite facing direction with interior helix line
  const earDir = yaw >= 0 ? -1 : 1;
  const earX = earDir * (spec.jawWidth + 0.8 - Math.abs(yaw) * 1.5);
  ctx.beginPath();
  ctx.ellipse(earX, 2.2, 4.4, 6.8, earDir * 0.1, 0, Math.PI * 2);
  ctx.fillStyle = skinShadow;
  ctx.fill();
  ctx.lineWidth = lw * 0.92;
  ctx.strokeStyle = ink;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(earX + earDir * 0.6, 2.2, 2.2, -0.8, 1.4);
  ctx.lineWidth = 1.15;
  ctx.stroke();

  // 3. Sculpted 6.5-Head Adult Cranium & Distinct Character Jawline
  const jw = spec.jawWidth;
  const chinY = spec.chinLength + jawOpenPx;
  const chinX = yaw * 4.5;
  const rSide = jw + (yaw > 0 ? yaw * 2.4 : yaw * 0.9);
  const lSide = -jw + (yaw < 0 ? yaw * 2.4 : yaw * 0.9);

  const traceHead = () => {
    ctx.beginPath();
    ctx.moveTo(0 + b, -28.0);
    ctx.bezierCurveTo(jw * 0.72, -28.0, jw + 2.2, -17.0, rSide, -2.0);
    ctx.bezierCurveTo(rSide + 0.6, 10.5, chinX + jw * 0.62, chinY - 2.5, chinX, chinY);
    ctx.bezierCurveTo(chinX - jw * 0.62, chinY - 2.5, lSide - 0.6, 10.5, lSide, -2.0);
    ctx.bezierCurveTo(-jw - 2.2, -17.0, -jw * 0.72, -28.0, 0 + b, -28.0);
    ctx.closePath();
  };

  traceHead();
  ctx.fillStyle = skin;
  ctx.fill();

  ctx.save();
  ctx.clip();

  // Side jaw/temple cel shadow (crisp hard cel in RM, softer warm wash in TED-Ed)
  const shSide = yaw >= 0 ? -1 : 1;
  ctx.beginPath();
  ctx.arc(shSide * -5.5, -2.5, jw + 3.5, 0, Math.PI * 2);
  ctx.rect(-45, -45, 90, 95);
  ctx.fillStyle = skinShadow;
  ctx.globalAlpha = style === 'ted-spolitak' ? 0.55 : 0.85;
  ctx.fill('evenodd');
  ctx.globalAlpha = 1.0;

  const faceX = yaw * 6.4;

  // TED-Ed delicate watercolor cheek warmth (never opaque pink stickers!)
  if (style === 'ted-spolitak') {
    for (const cxOff of [-10.5, 10.5]) {
      const grad = ctx.createRadialGradient(faceX + cxOff, 7.2, 0.5, faceX + cxOff, 7.2, 6.5);
      grad.addColorStop(0, 'rgba(218, 130, 112, 0.24)');
      grad.addColorStop(1, 'rgba(218, 130, 112, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(faceX + cxOff, 7.2, 6.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Emma's subtle nose-bridge & upper-cheek freckles
  if (spec.freckles) {
    ctx.fillStyle = 'rgba(150, 86, 56, 0.46)';
    for (const [fx, fy] of [
      [-9.5, 5.8],
      [-12.2, 7.2],
      [-7.8, 7.6],
      [9.5, 5.8],
      [12.2, 7.2],
      [8.0, 7.6],
    ] as const) {
      ctx.beginPath();
      ctx.arc(faceX + fx, fy, 0.85, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Neighbor's tailored silver beard & mustache
  if (spec.beard) {
    ctx.beginPath();
    ctx.moveTo(-jw - 2, 4.5);
    ctx.quadraticCurveTo(-12, 12.5, faceX - 8.5, 11.2);
    ctx.quadraticCurveTo(faceX, 9.2, faceX + 8.5, 11.2);
    ctx.quadraticCurveTo(12, 12.5, jw + 2, 4.5);
    ctx.lineTo(jw + 4, 36);
    ctx.lineTo(-jw - 4, 36);
    ctx.closePath();
    ctx.fillStyle = spec.hair;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Clean skin cutout around lips so phoneme mouths remain crisp
    ctx.beginPath();
    ctx.ellipse(faceX, 16.5 + jawOpenPx * 0.3, 8.8, 4.8 + jawOpenPx * 0.38, 0, 0, Math.PI * 2);
    ctx.fillStyle = skin;
    ctx.fill();
  }

  ctx.restore();

  // Outer head contour stroke
  traceHead();
  ctx.lineWidth = lw;
  ctx.strokeStyle = ink;
  ctx.stroke();

  const eyeCenterX = yaw * 6.4;
  const eyeY = -2.4;

  // =========================================================================
  // 4. STYLE-SPECIFIC EYES & EYELIDS (THE DEFINING DIFFERENCE!)
  // =========================================================================
  if (style === 'rick-morty') {
    // SUBTLE RICK & MORTY: Calmer, warmer rounded off-white eyes (`#F6F4EC`) +
    // TINY SOLID DARK DOT PUPILS + Relaxed Resting Upper Eyelids (never wide bug-eyed!)
    const spacing = 6.2;
    const eyes = [
      { side: -1 as const, cx: eyeCenterX - spacing * (yaw > 0 ? 0.90 : 1.02), rx: 4.65 * (yaw < 0 ? 1.04 : 0.94) },
      { side: 1 as const, cx: eyeCenterX + spacing * (yaw < 0 ? 0.90 : 1.02), rx: 4.65 * (yaw > 0 ? 0.94 : 1.04) },
    ];
    const ry = 4.95;

    for (const es of eyes) {
      if (pose.blink > 0.85) {
        ctx.beginPath();
        ctx.moveTo(es.cx - es.rx, eyeY + 0.5);
        ctx.quadraticCurveTo(es.cx, eyeY + 2.2, es.cx + es.rx, eyeY + 0.5);
        ctx.lineWidth = 1.95;
        ctx.strokeStyle = RM_INK;
        ctx.stroke();
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(es.cx, eyeY, es.rx, ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#f6f4ec';
        ctx.fill();
        ctx.clip();

        // Small solid dark charcoal dot pupil (`r = 1.52 px`)
        const px = es.cx + Math.max(-1, Math.min(1, pose.gazeX)) * (es.rx * 0.40);
        const py = eyeY + 0.25 + Math.max(-1, Math.min(1, pose.gazeY)) * (ry * 0.34);
        ctx.beginPath();
        ctx.arc(px, py, 1.52, 0, Math.PI * 2);
        ctx.fillStyle = '#191615';
        ctx.fill();

        // Natural calm resting upper-lid cut (`0.22` minimum so eyes feel warm & relaxed!)
        const baseLid = Math.max(0.20, pose.upperLidDroop + 0.10);
        const lidCut = ry * Math.min(1.85, baseLid * 0.95 + pose.blink * 1.5);
        ctx.fillStyle = skin;
        ctx.fillRect(es.cx - es.rx - 2, eyeY - ry - 2, es.rx * 2 + 4, lidCut + 2);
        ctx.beginPath();
        ctx.moveTo(es.cx - es.rx - 1, eyeY - ry + lidCut);
        ctx.lineTo(es.cx + es.rx + 1, eyeY - ry + lidCut);
        ctx.lineWidth = 1.45;
        ctx.strokeStyle = RM_INK;
        ctx.stroke();

        // Subtle warm smiling lower-lid rise
        if (pose.smile > 0.50) {
          const rise = (pose.smile - 0.50) * 3.2;
          ctx.beginPath();
          ctx.ellipse(es.cx, eyeY + ry + 2.1 - rise, es.rx * 1.15, 3.0, 0, 0, Math.PI * 2);
          ctx.fillStyle = skin;
          ctx.fill();
          ctx.lineWidth = 1.25;
          ctx.strokeStyle = RM_INK;
          ctx.stroke();
        }
        ctx.restore();

        ctx.beginPath();
        ctx.ellipse(es.cx, eyeY, es.rx, ry, 0, 0, Math.PI * 2);
        ctx.lineWidth = 1.75;
        ctx.strokeStyle = RM_INK;
        ctx.stroke();
      }

      // Single-stroke expressive eyebrow (`innerBrowLift` vs `outerBrowLift`)
      const by = eyeY - 7.5;
      const inY = by - pose.innerBrowLift * 3.2;
      const outY = by - pose.outerBrowLift * 2.8 + 0.9;
      const midY = Math.min(inY, outY) - 1.5;
      ctx.beginPath();
      ctx.moveTo(es.cx - es.side * (es.rx * 0.85), inY);
      ctx.quadraticCurveTo(es.cx, midY, es.cx + es.side * (es.rx * 0.92), outY);
      ctx.lineWidth = spec.gender === 'male' ? 2.4 : 1.9;
      ctx.strokeStyle = RM_INK;
      ctx.stroke();
    }
  } else {
    // DENYS SPOLITAK TED-ED (matched directly to the 11 reference frames):
    // Warm solid dark-charcoal vertical-oval eyes + tiny crisp off-white pinpoint glint
    // + bold rounded-cap dark eyebrows!
    const spacing = 7.4;
    const eyes = [
      { side: -1 as const, cx: eyeCenterX - spacing * (yaw > 0 ? 0.92 : 1.04) },
      { side: 1 as const, cx: eyeCenterX + spacing * (yaw < 0 ? 0.92 : 1.04) },
    ];

    for (const es of eyes) {
      const gx = es.cx + Math.max(-1, Math.min(1, pose.gazeX)) * 1.45;
      const gy = eyeY + 0.5 + Math.max(-1, Math.min(1, pose.gazeY)) * 1.0;

      if (pose.blink > 0.82) {
        ctx.beginPath();
        ctx.moveTo(es.cx - 3.6, eyeY + 1.1);
        ctx.quadraticCurveTo(es.cx, eyeY + 2.8, es.cx + 3.6, eyeY + 1.1);
        ctx.lineWidth = 1.9;
        ctx.strokeStyle = TED_INK;
        ctx.stroke();
      } else {
        const beadRy = Math.max(1.5, 2.75 * (1 - pose.upperLidDroop * 0.30));
        ctx.beginPath();
        ctx.ellipse(gx, gy, 2.05, beadRy, 0, 0, Math.PI * 2);
        ctx.fillStyle = TED_INK;
        ctx.fill();

        // Tiny pinpoint off-white catchlight dot in upper-left of dark oval eye (Image 5, 6, 8!)
        ctx.beginPath();
        ctx.arc(gx - 0.65, gy - beadRy * 0.34, 0.58, 0, Math.PI * 2);
        ctx.fillStyle = '#faf7f0';
        ctx.fill();

        // Clean flat/curved upper eyelid line when relaxed or nodding (Image 2 & Image 9!)
        if (pose.upperLidDroop > 0.16) {
          ctx.beginPath();
          ctx.moveTo(es.cx - 3.2, gy - beadRy + 0.3);
          ctx.lineTo(es.cx + 3.2, gy - beadRy + 0.3);
          ctx.lineWidth = 1.45;
          ctx.strokeStyle = TED_INK;
          ctx.stroke();
        }
      }

      // Bold rounded-cap expressive dark eyebrow (Image 5, 6, 9, 10!)
      const by = eyeY - 7.6;
      const inY = by - pose.innerBrowLift * 3.1;
      const outY = by - pose.outerBrowLift * 2.7 + 1.0;
      ctx.beginPath();
      ctx.moveTo(es.cx - es.side * 4.6, inY);
      ctx.quadraticCurveTo(es.cx, Math.min(inY, outY) - 1.5, es.cx + es.side * 4.9, outY);
      ctx.lineWidth = spec.gender === 'male' ? 2.8 : 2.2;
      ctx.strokeStyle = TED_INK;
      ctx.stroke();
    }
  }

  // 5. Clean Continuous Bridge-to-Rounded-Hook Nose (`Image 5, 8, 9, 10`)
  const noseDir = yaw >= 0 ? 1 : -1;
  const nx = eyeCenterX + yaw * 2.1;
  ctx.beginPath();
  ctx.moveTo(nx, -0.5);
  ctx.lineTo(nx + noseDir * (2.2 + Math.abs(yaw) * 1.8), 6.4);
  ctx.quadraticCurveTo(
    nx + noseDir * (3.6 + Math.abs(yaw) * 1.8),
    8.6,
    nx - noseDir * 1.2,
    8.4
  );
  ctx.lineWidth = style === 'ted-spolitak' ? 1.65 : 1.75;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // 6. Optional Thin Round Wire-Frame Glasses (`Neighbor`, `Wei`)
  if (spec.glasses) {
    const sp = style === 'ted-spolitak' ? 7.6 : 6.7;
    const rLens = style === 'ted-spolitak' ? 5.8 : 6.9;
    const lx = eyeCenterX - sp;
    const rx = eyeCenterX + sp;
    ctx.strokeStyle = '#555b61';
    ctx.lineWidth = 1.5;
    for (const gx of [lx, rx]) {
      ctx.beginPath();
      ctx.arc(gx, eyeY + 0.4, rLens, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(lx + rLens, eyeY - 0.3);
    ctx.quadraticCurveTo(eyeCenterX, eyeY - 2.0, rx - rLens, eyeY - 0.3);
    ctx.stroke();
  }

  // 7. Phoneme Mouth Replacement Chart (Style-Specific!)
  if (style === 'rick-morty') {
    drawRickAndMortyMouth(ctx, eyeCenterX + yaw * 1.2, 16.2, pose.viseme, pose.jawEnergy, pose.smile);
  } else {
    drawTedSpolitakMouth(
      ctx,
      eyeCenterX + yaw * 1.2,
      16.0,
      pose.viseme,
      pose.jawEnergy,
      pose.smile,
      spec.lipTint
    );
  }

  // 8. Front Hair Layer over upper forehead & temples
  drawDualFrontHair(ctx, style, spec, yaw);
}

// ---------------------------------------------------------------------------
// Complete Character Drawer (Legs, Shoes, Skirt, Tailored Torso, Arms, Head)
// ---------------------------------------------------------------------------

export function drawDualStyleCharacter2D(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  spec: DualCharacterSpec,
  pose: DualActorPose
): DualActorBounds {
  const ink = style === 'ted-spolitak' ? TED_INK : RM_INK;
  const lw = style === 'ted-spolitak' ? 1.95 : 2.15;
  const skin = style === 'ted-spolitak' ? spec.tedSkin : spec.skin;
  const skinShadow = style === 'ted-spolitak' ? spec.tedSkinShadow : spec.skinShadow;
  const topColor = style === 'ted-spolitak' ? spec.tedTopColor : spec.topColor;
  const topShadow = style === 'ted-spolitak' ? spec.tedTopShadow : spec.topShadow;

  const s = pose.scale * spec.heightScale;
  const f = pose.bodyFacing;
  const isSeated = pose.posture === 'seated';

  ctx.save();
  ctx.translate(pose.x, pose.y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const walkBounce = pose.posture === 'walking' ? Math.abs(Math.cos(pose.walkPhase)) * 3.6 : 0;
  // Grounded adult proportions (`standing hipY = -156` avoids stilt legs; `seated hipY = -82` sits directly on chair cushion `-76`!)
  const hipY = isSeated ? -82 : -156 + walkBounce;
  const hipX = isSeated ? -f * 4 : 0;
  const torsoLen = 102;
  const shoulderX = hipX + Math.sin(pose.torsoLeanRad) * torsoLen * f;
  const shoulderY = hipY - Math.cos(pose.torsoLeanRad) * torsoLen + pose.shoulderShrugPx;
  const neckTopX = shoulderX + Math.sin(pose.torsoLeanRad) * 14 * f;
  const neckTopY = shoulderY - 13;
  const headCenterX = neckTopX;
  const headCenterY = neckTopY - 26.5;

  const L_THIGH = 74;
  const L_SHIN = 74;
  const L_UPPER = 54;
  const L_FORE = 52;

  const shW = spec.shoulderHalfW;
  const farShoulderX = shoulderX + f * (shW - 5);
  const farShoulderY = shoulderY + 12;
  const nearShoulderX = shoulderX - f * (shW - 4);
  const nearShoulderY = shoulderY + 12;

  const resolveArmTarget = (
    isNear: boolean
  ): { tx: number; ty: number; handPose: DualHandPose } => {
    const sx = isNear ? nearShoulderX : farShoulderX;
    const sy = isNear ? nearShoulderY : farShoulderY;
    const hPose = isNear ? pose.nearHandPose : pose.farHandPose;
    const amt = isNear ? pose.nearGestureAmt : pose.farGestureAmt;

    if (pose.holdingBriefcase && isNear) {
      return { tx: sx + f * 2, ty: sy + 100, handPose: 'grip_briefcase' };
    }
    if (pose.posture === 'barista') {
      return isNear
        ? { tx: sx + f * 44, ty: sy + 58, handPose: 'cup_rest' }
        : { tx: sx + f * 48, ty: sy + 55, handPose: 'open_palm_talk' };
    }
    if (pose.posture === 'walking') {
      if (!isNear && hPose === 'wave_hi') {
        return {
          tx: sx + f * (56 + Math.sin(pose.waveWagRad) * 4),
          ty: sy - 24,
          handPose: 'wave_hi',
        };
      }
      const swing = Math.sin(pose.walkPhase) * (isNear ? -18 : 18);
      return { tx: sx + f * swing, ty: sy + 99, handPose: 'relaxed' };
    }

    if (hPose === 'chin_thought' && isNear) {
      return {
        tx: headCenterX + f * 15,
        ty: headCenterY + 30,
        handPose: 'chin_thought',
      };
    }
    if (hPose === 'pocket_tuck' && isNear && !isSeated) {
      return {
        tx: hipX - f * 14,
        ty: hipY + 10,
        handPose: 'pocket_tuck',
      };
    }
    if (hPose === 'wave_hi') {
      return {
        tx: shoulderX + f * (62 + Math.sin(pose.waveWagRad) * 5),
        ty: shoulderY - 18,
        handPose: 'wave_hi',
      };
    }
    if ((hPose === 'open_palm_talk' || hPose === 'emphasis_pinch') && amt > 0.08) {
      return {
        tx: sx + f * (34 + 28 * amt),
        ty: sy + (64 - 30 * amt),
        handPose: hPose,
      };
    }
    if (isSeated) {
      return {
        tx: sx + f * (isNear ? 38 : 44),
        ty: sy + 56,
        handPose: 'cup_rest',
      };
    }
    return { tx: sx + f * 4, ty: sy + 101, handPose: 'relaxed' };
  };

  // 0. Ground Contact Shadow / Denys Spolitak Broken Dark-Ink Floor Lines (`—  ———  —`)
  if (style === 'ted-spolitak') {
    ctx.beginPath();
    ctx.ellipse(0, 1, 34, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(58, 49, 40, 0.14)';
    ctx.fill();

    // Signature TED-Ed dashed charcoal floor contact line + subtle diagonal hatch ticks
    ctx.strokeStyle = TED_INK;
    ctx.lineWidth = 1.45;
    ctx.beginPath();
    ctx.moveTo(-48, 2.5);
    ctx.lineTo(-36, 2.5);
    ctx.moveTo(-28, 2.5);
    ctx.lineTo(26, 2.5);
    ctx.moveTo(33, 2.5);
    ctx.lineTo(45, 2.5);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.ellipse(0, 1, 35, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(20, 16, 13, 0.22)';
    ctx.fill();
  }

  // 1. FAR ARM (behind torso)
  const farTgt = resolveArmTarget(false);
  const farIK = solvePlanarIK(farShoulderX, farShoulderY, farTgt.tx, farTgt.ty, L_UPPER, L_FORE, f);
  drawTailoredLimb(
    ctx,
    style,
    farShoulderX,
    farShoulderY,
    farIK.jx,
    farIK.jy,
    farIK.ex,
    farIK.ey,
    16.5,
    12.5,
    topShadow,
    {
      cuffColor: spec.outfit === 'navy_suit_tie' ? '#f5f3ee' : undefined,
      isRibbedCuff:
        spec.outfit === 'mustard_sweater_skirt' || spec.outfit === 'rust_cardigan_jeans',
      drawElbowCreases: true,
      litSide: -1,
      nowSec: pose.nowSec,
    }
  );
  drawDualHand(
    ctx,
    style,
    farIK.ex,
    farIK.ey,
    farIK.lowerAngle,
    f,
    farTgt.handPose,
    skinShadow,
    skinShadow,
    spec.bottomColor,
    pose.waveWagRad
  );

  // 2. LEGS, TAILORED SHOES & PLEATED SKIRT
  const wearsSkirt = spec.outfit === 'mustard_sweater_skirt';
  const isJeans = spec.outfit === 'rust_cardigan_jeans';
  const isSneakers = spec.shoeColor.toLowerCase().startsWith('#e');

  const drawLegAndShoe = (isNear: boolean) => {
    const lx0 = hipX + (isNear ? -f * 9.5 : f * 10.5);
    const ly0 = hipY + 4;
    let footX = lx0 + (isNear ? -f * 1.5 : f * 4.5);
    let footY = -10;

    if (pose.posture === 'walking') {
      const ph = pose.walkPhase + (isNear ? 0 : Math.PI);
      footX = lx0 + Math.sin(ph) * 28 * f;
      footY = -10 - Math.max(0, -Math.cos(ph)) * 15;
    } else if (isSeated) {
      footX = lx0 + f * (isNear ? 48 : 58);
      footY = -10;
    }

    const legIK = solvePlanarIK(lx0, ly0, footX, footY, L_THIGH, L_SHIN, (-f) as 1 | -1);
    if (!wearsSkirt) {
      drawTailoredLimb(
        ctx,
        style,
        lx0,
        ly0,
        legIK.jx,
        legIK.jy,
        legIK.ex,
        legIK.ey,
        24.0,
        17.2,
        isNear ? spec.bottomColor : spec.bottomShadow,
        {
          isRolledDenimCuff: isJeans,
          cuffColor: isJeans ? '#7892b5' : undefined,
          drawElbowCreases: isSeated || pose.posture === 'walking',
          litSide: f,
          nowSec: pose.nowSec,
        }
      );
    } else {
      // Lower legs + crew socks peeking under Sakura's midi pleated skirt!
      const legSkin = isNear ? skin : skinShadow;
      drawTailoredLimb(
        ctx,
        style,
        lx0,
        ly0,
        legIK.jx,
        legIK.jy,
        legIK.ex,
        legIK.ey,
        14.0,
        10.2,
        legSkin,
        {
          cuffColor: '#ebe5d7',
          litSide: f,
          nowSec: pose.nowSec,
        }
      );
    }

    // Sculpted Shoe (Canvas Sneaker with rubber sole/toe cap OR Laced Leather Oxford)
    ctx.save();
    ctx.translate(legIK.ex, legIK.ey + 3.5);
    ctx.beginPath();
    ctx.moveTo(-9.5 * f, -5.5);
    ctx.lineTo(8 * f, -5.0);
    ctx.quadraticCurveTo(21 * f, -1.5, 20.5 * f, 6.2);
    ctx.lineTo(-10.5 * f, 6.2);
    ctx.closePath();
    ctx.fillStyle = spec.shoeColor;
    ctx.fill();
    ctx.lineWidth = lw * 0.94;
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Crisp rubber sole band & lace ticks
    ctx.beginPath();
    ctx.moveTo(-10.2 * f, 3.8);
    ctx.lineTo(20.0 * f, 3.8);
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = isSneakers ? ink : '#261810';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(4 * f, -3.6);
    ctx.lineTo(6.5 * f, -1.5);
    ctx.moveTo(7.5 * f, -2.8);
    ctx.lineTo(9.8 * f, -0.8);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = ink;
    ctx.stroke();
    ctx.restore();
  };

  drawLegAndShoe(false);
  drawLegAndShoe(true);

  if (wearsSkirt) {
    const skTopY = hipY - 6;
    const skBotY = isSeated ? hipY + 46 : hipY + 96;
    const skShiftX = isSeated ? f * 48 : 0;
    const traceSkirt = () => {
      ctx.beginPath();
      ctx.moveTo(hipX - 24, skTopY);
      ctx.lineTo(hipX + 24, skTopY);
      ctx.lineTo(hipX + 38 + skShiftX, skBotY);
      ctx.quadraticCurveTo(hipX + skShiftX * 0.6, skBotY + 6, hipX - 36 + skShiftX * 0.25, skBotY);
      ctx.closePath();
    };
    traceSkirt();
    ctx.fillStyle = spec.bottomColor;
    ctx.fill();

    if (style === 'ted-spolitak') {
      ctx.save();
      ctx.clip();
      ctx.beginPath();
      ctx.moveTo(hipX + f * 20, skTopY + 2);
      ctx.lineTo(hipX + f * 33 + skShiftX, skBotY - 2);
      ctx.strokeStyle = TED_RIM;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.restore();
    }

    traceSkirt();
    ctx.lineWidth = lw;
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Crisp vertical pleat ink folds
    ctx.lineWidth = 1.35;
    ctx.strokeStyle = ink;
    for (const frac of [-0.58, -0.22, 0.16, 0.54]) {
      ctx.beginPath();
      ctx.moveTo(hipX + frac * 19, skTopY + 5);
      ctx.lineTo(hipX + skShiftX * 0.65 + frac * 30, skBotY - 1.5);
      ctx.stroke();
    }
  }

  // 3. TAILORED TORSO, LAPELS, BUTTONS, POCKETS & HEMBANDS
  ctx.save();
  const topY = shoulderY + 2;
  const botY = hipY + 9;
  const traceTorso = () => {
    ctx.beginPath();
    ctx.moveTo(shoulderX - shW, topY + 7);
    ctx.quadraticCurveTo(shoulderX, topY - 4, shoulderX + shW, topY + 7);
    ctx.lineTo(hipX + (shW - 2.5) + f * 2, botY);
    ctx.quadraticCurveTo(hipX, botY + 6.5, hipX - (shW - 2.5), botY);
    ctx.closePath();
  };

  const isOpenOuter =
    spec.outfit === 'rust_cardigan_jeans' ||
    spec.outfit === 'sage_blazer_shirt' ||
    spec.outfit === 'navy_suit_tie';

  traceTorso();
  ctx.fillStyle = isOpenOuter ? spec.underColor : topColor;
  ctx.fill();

  ctx.save();
  ctx.clip();

  if (spec.outfit === 'navy_suit_tie') {
    const vc = shoulderX + f * 6;
    // Burgundy necktie inside crisp white V-shirt opening
    ctx.beginPath();
    ctx.moveTo(vc - 3.6, topY + 8);
    ctx.lineTo(vc + 3.6, topY + 8);
    ctx.lineTo(vc + 5.8, topY + 56);
    ctx.lineTo(vc, topY + 65);
    ctx.lineTo(vc - 5.8, topY + 56);
    ctx.closePath();
    ctx.fillStyle = '#8b2934';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Buttoned tailored navy suit panels + notched lapels
    ctx.fillStyle = topColor;
    ctx.beginPath();
    ctx.moveTo(shoulderX - 36, topY - 6);
    ctx.lineTo(vc - 14, topY - 2);
    ctx.lineTo(vc - 0.8, topY + 58);
    ctx.lineTo(vc + 0.8, topY + 58);
    ctx.lineTo(vc + 14, topY - 2);
    ctx.lineTo(shoulderX + 36, topY - 6);
    ctx.lineTo(hipX + 36, botY + 14);
    ctx.lineTo(hipX - 36, botY + 14);
    ctx.closePath();
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = ink;
    ctx.stroke();

    // Center seam, lapel notches & suit buttons
    ctx.beginPath();
    ctx.moveTo(vc, topY + 58);
    ctx.lineTo(vc, botY + 10);
    ctx.moveTo(vc - 13, topY + 18);
    ctx.lineTo(vc - 9, topY + 21);
    ctx.moveTo(vc + 13, topY + 18);
    ctx.lineTo(vc + 9, topY + 21);
    ctx.stroke();
    for (const by of [topY + 64, topY + 79]) {
      ctx.beginPath();
      ctx.arc(vc - f * 2.5, by, 1.8, 0, Math.PI * 2);
      ctx.fillStyle = ink;
      ctx.fill();
    }
  } else if (spec.outfit === 'rust_cardigan_jeans' || spec.outfit === 'sage_blazer_shirt') {
    const vc = shoulderX + f * 6.5;
    const openHalf = spec.outfit === 'sage_blazer_shirt' ? 10.5 : 11.5;
    ctx.fillStyle = topColor;
    ctx.fillRect(shoulderX - 38, topY - 6, vc - openHalf - (shoulderX - 38), 140);
    ctx.fillRect(vc + openHalf, topY - 6, 48, 140);

    // Back cel shadow along outer rib
    ctx.fillStyle = topShadow;
    ctx.fillRect(f > 0 ? shoulderX - 36 : shoulderX + 20, topY - 6, 12, 140);

    ctx.lineWidth = 1.8;
    ctx.strokeStyle = ink;
    ctx.beginPath();
    ctx.moveTo(vc - openHalf, topY - 4);
    ctx.lineTo(vc - openHalf, botY + 10);
    ctx.moveTo(vc + openHalf, topY - 4);
    ctx.lineTo(vc + openHalf, botY + 10);
    ctx.stroke();

    if (spec.outfit === 'rust_cardigan_jeans') {
      // Cardigan buttons & patch pocket lines (matching Emma's model sheet!)
      for (const by of [topY + 34, topY + 52, topY + 70, topY + 88]) {
        ctx.beginPath();
        ctx.arc(vc + openHalf + 3.8, by, 1.7, 0, Math.PI * 2);
        ctx.fillStyle = '#4e2214';
        ctx.fill();
      }
      ctx.lineWidth = 1.3;
      ctx.strokeRect(vc - openHalf - 15, botY - 28, 12, 16);
    } else {
      // Sam's inner collared shirt placket & buttons + blazer breast pocket
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(vc, topY + 14);
      ctx.lineTo(vc, botY + 8);
      ctx.stroke();
      for (const by of [topY + 28, topY + 46, topY + 64, topY + 82]) {
        ctx.beginPath();
        ctx.arc(vc + 2.2, by, 1.1, 0, Math.PI * 2);
        ctx.fillStyle = ink;
        ctx.fill();
      }
      ctx.strokeRect(vc + openHalf + 4, topY + 32, 10, 12);
    }
  } else if (spec.outfit === 'barista_apron') {
    ctx.fillStyle = spec.underColor;
    ctx.fillRect(shoulderX - 17, topY + 18, 36, 110);
    ctx.lineWidth = 1.75;
    ctx.strokeStyle = ink;
    ctx.strokeRect(shoulderX - 17, topY + 18, 36, 110);
  } else {
    // Crewneck Sweater (`Sakura`, `Jake`, `Raju`, `Wei`) with back shadow & ribbed hemband
    ctx.fillStyle = topShadow;
    ctx.fillRect(f > 0 ? shoulderX - 34 : shoulderX + 16, topY - 6, 15, 130);
    ctx.fillRect(hipX - 32, botY - 8, 64, 12);
    ctx.lineWidth = 1.3;
    ctx.strokeStyle = ink;
    ctx.beginPath();
    ctx.moveTo(hipX - 30, botY - 8);
    ctx.lineTo(hipX + 30, botY - 8);
    for (let rx = -20; rx <= 20; rx += 5) {
      ctx.moveTo(hipX + rx, botY - 8);
      ctx.lineTo(hipX + rx, botY + 4);
    }
    ctx.stroke();
  }

  // TED-Ed inset 2.4px pale white inner rim highlight along lit torso contour
  if (style === 'ted-spolitak') {
    ctx.beginPath();
    ctx.moveTo(shoulderX + f * (shW - 3.4), topY + 8);
    ctx.lineTo(hipX + f * (shW - 5.2), botY - 3);
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.72)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  ctx.restore();

  traceTorso();
  ctx.lineWidth = lw;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Tailored Collar / Ribbed Crewneck Band
  if (spec.outfit === 'navy_suit_tie' || spec.outfit === 'sage_blazer_shirt') {
    const vc = shoulderX + f * 5.5;
    ctx.fillStyle = spec.underColor;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.7;
    for (const side of [-1, 1] as const) {
      ctx.beginPath();
      ctx.moveTo(shoulderX + side * 10, topY + 1);
      ctx.lineTo(vc + side * 2.5, topY + 12);
      ctx.lineTo(vc + side * 11, topY + 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  } else {
    ctx.beginPath();
    ctx.ellipse(shoulderX + f * 1.5, topY + 2.5, 12.2, 5.0, 0, 0, Math.PI);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = spec.outfit === 'rust_cardigan_jeans' ? spec.underColor : topShadow;
    ctx.stroke();
    ctx.lineWidth = 1.7;
    ctx.strokeStyle = ink;
    ctx.stroke();
  }
  ctx.restore();

  // 4. BACK HAIR (physically behind neck & collar!) -> NECK -> SCULPTED HEAD
  ctx.save();
  ctx.translate(headCenterX, headCenterY);
  ctx.rotate(pose.headTiltRad);
  drawDualBackHair(ctx, style, spec, Math.max(-1, Math.min(1, pose.headYaw)));
  ctx.restore();

  drawTailoredLimb(
    ctx,
    style,
    shoulderX,
    shoulderY + 5,
    shoulderX,
    neckTopY + 9,
    neckTopX,
    neckTopY + 1,
    12.5,
    11.5,
    skinShadow,
    { nowSec: pose.nowSec }
  );

  ctx.save();
  ctx.translate(headCenterX, headCenterY);
  ctx.rotate(pose.headTiltRad);
  drawDualHead(ctx, style, spec, pose);
  ctx.restore();

  // 5. NEAR ARM (drawn in front of torso)
  const nearTgt = resolveArmTarget(true);
  const nearIK = solvePlanarIK(
    nearShoulderX,
    nearShoulderY,
    nearTgt.tx,
    nearTgt.ty,
    L_UPPER,
    L_FORE,
    f
  );
  drawTailoredLimb(
    ctx,
    style,
    nearShoulderX,
    nearShoulderY,
    nearIK.jx,
    nearIK.jy,
    nearIK.ex,
    nearIK.ey,
    17.5,
    13.2,
    topColor,
    {
      cuffColor: spec.outfit === 'navy_suit_tie' ? '#f5f3ee' : undefined,
      isRibbedCuff:
        spec.outfit === 'mustard_sweater_skirt' || spec.outfit === 'rust_cardigan_jeans',
      drawElbowCreases: true,
      litSide: f,
      nowSec: pose.nowSec,
    }
  );
  drawDualHand(
    ctx,
    style,
    nearIK.ex,
    nearIK.ey,
    nearIK.lowerAngle,
    f,
    nearTgt.handPose,
    skin,
    skinShadow,
    spec.bottomColor,
    pose.waveWagRad
  );

  ctx.restore();

  return {
    headCenterX: pose.x + headCenterX * s,
    headTopY: pose.y + (headCenterY - 36) * s,
    footX: pose.x,
  };
}

// ---------------------------------------------------------------------------
// Hand-Inked TED-Ed Vignette Island Props (Bistro Table, Café Chair & Cups)
// ---------------------------------------------------------------------------

export function drawTedCafeBistroChair(
  ctx: CanvasRenderingContext2D,
  cx: number,
  floorY: number,
  propScale = 1.16
): void {
  ctx.save();
  ctx.translate(cx, floorY);
  ctx.scale(propScale, propScale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Curved bentwood café chair backrest & rear/front legs (matches artico_lesson1_cafe_reunion!)
  ctx.strokeStyle = TED_INK;
  ctx.fillStyle = '#8e6746';
  ctx.lineWidth = 1.9;

  // Back & front legs
  for (const [xTop, yTop, xBot] of [
    [-22, -74, -27],
    [22, -74, 30],
    [24, -148, 22],
  ] as const) {
    ctx.beginPath();
    ctx.moveTo(xTop, yTop);
    ctx.lineTo(xBot, 0);
    ctx.lineWidth = 5.5;
    ctx.strokeStyle = TED_INK;
    ctx.stroke();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = '#8e6746';
    ctx.stroke();
  }

  // Curved backrest panel
  ctx.beginPath();
  ctx.roundRect(10, -162, 18, 34, 5);
  ctx.fillStyle = '#9c7350';
  ctx.fill();
  ctx.lineWidth = 1.85;
  ctx.strokeStyle = TED_INK;
  ctx.stroke();

  // Seat cushion disk
  ctx.beginPath();
  ctx.ellipse(0, -76, 30, 6.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#966d4b';
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

export function drawTedCafeBistroTableAndCups(
  ctx: CanvasRenderingContext2D,
  tx: number,
  floorY: number,
  propScale = 1.14
): void {
  ctx.save();
  ctx.translate(tx, floorY);
  ctx.scale(propScale, propScale);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Cast-iron pedestal base & stem
  ctx.beginPath();
  ctx.ellipse(0, -2, 42, 8.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#7e7872';
  ctx.fill();
  ctx.lineWidth = 1.85;
  ctx.strokeStyle = TED_INK;
  ctx.stroke();

  ctx.fillStyle = '#6c6661';
  ctx.fillRect(-5.5, -144, 11, 141);
  ctx.strokeRect(-5.5, -144, 11, 141);

  // Warm round oak bistro tabletop (`y = -148`)
  ctx.beginPath();
  ctx.ellipse(0, -143, 88, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#8d6443';
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(0, -148, 88, 15.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#b98c64';
  ctx.fill();
  ctx.stroke();

  // Two hand-inked ceramic coffee cups on saucers (left for Emma/guest, right for Sakura)
  for (const cupX of [-42, 34]) {
    ctx.save();
    ctx.translate(cupX, -153);
    // Saucer
    ctx.beginPath();
    ctx.ellipse(0, 3.5, 16, 4.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ebe4d6';
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = TED_INK;
    ctx.stroke();

    // Cup handle
    ctx.beginPath();
    ctx.arc(cupX > 0 ? 10.5 : -10.5, -5, 4.4, 0, Math.PI * 2);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = TED_INK;
    ctx.stroke();

    // Ceramic cup body
    ctx.beginPath();
    ctx.moveTo(-10, -13);
    ctx.lineTo(10, -13);
    ctx.quadraticCurveTo(9, 2.5, 5.5, 3);
    ctx.lineTo(-5.5, 3);
    ctx.quadraticCurveTo(-9, 2.5, -10, -13);
    ctx.closePath();
    ctx.fillStyle = '#f5efe2';
    ctx.fill();
    ctx.lineWidth = 1.55;
    ctx.strokeStyle = TED_INK;
    ctx.stroke();

    // Espresso rim
    ctx.beginPath();
    ctx.ellipse(0, -13, 9.6, 2.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#6e472d';
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}
