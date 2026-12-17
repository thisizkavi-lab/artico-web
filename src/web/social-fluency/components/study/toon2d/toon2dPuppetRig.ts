/**
 * Toon-Boom-Harmony-Style 2D Vector Puppet Rig, Analytical 2-Bone IK,
 * 12-Viseme Mouth Replacement Chart, Clipped Pupil-Tracking Eye Rig,
 * and Hand Replacement Library for Artico's 2D Animation Experiment.
 */

export type ToonViseme =
  | 'sil'
  | 'PP'
  | 'FF'
  | 'TH'
  | 'DD'
  | 'CH'
  | 'OO'
  | 'OH'
  | 'EH'
  | 'AA';

export type ToonHandPose =
  | 'relaxed'
  | 'grip_briefcase'
  | 'wave_hi'
  | 'open_palm_talk'
  | 'point_casual'
  | 'cup_hold';

export type ToonHairStyle =
  | 'sakura_bun'
  | 'maya_bun'
  | 'emma_wavy'
  | 'senior_swept'
  | 'sam_feathered'
  | 'short_crop';

export type ToonOutfitStyle =
  | 'mustard_sweater_skirt'
  | 'rust_cardigan_jeans'
  | 'navy_suit_tie'
  | 'sage_blazer_shirt'
  | 'teal_pullover_chinos'
  | 'barista_apron';

export interface ToonCharacterDesign {
  id: string;
  gender: 'female' | 'male';
  heightScale: number;
  skin: string;
  skinShadow: string;
  blush: string;
  lipTint: string;
  iris: string;
  hairStyle: ToonHairStyle;
  hair: string;
  hairHighlight: string;
  hairShadow: string;
  outfit: ToonOutfitStyle;
  topColor: string;
  topShadow: string;
  underColor: string;
  bottomColor: string;
  bottomShadow: string;
  shoeColor: string;
  glasses?: boolean;
  beard?: boolean;
  freckles?: boolean;
}

export interface ToonPuppetPoseState {
  /** World root foot anchor `(x, y)` in logical `1344x756` stage coordinates */
  x: number;
  y: number;
  /** Overall character scale (`1.0` ≈ `450px` tall adult in medium-wide view) */
  scale: number;
  /** Body facing direction: `+1` = facing right, `-1` = facing left */
  bodyFacing: 1 | -1;
  /** Smooth head 3/4 yaw in `[-1 .. +1]` (`+1` = looking right, `-1` = looking left, `0` = front) */
  headYaw: number;
  /** Head nod/tilt in radians */
  headTiltRad: number;
  /** Subtle torso lean in radians */
  torsoLeanRad: number;
  /** Posture mode */
  posture: 'standing' | 'walking' | 'seated' | 'barista';
  /** Walk cycle phase in radians when `posture === 'walking'` */
  walkPhase: number;
  /** Active phoneme viseme */
  viseme: ToonViseme;
  /** Audio RMS jaw intensity `[0..1]` */
  jawEnergy: number;
  /** Emotional smile `[0..1]` */
  smile: number;
  /** Brow lift `[-0.6 .. +1.0]` (`>0` surprised/warm lift, `<0` concerned/focused) */
  browLift: number;
  /** Blink `[0..1]` (`0` open, `0.5` half, `1` closed) */
  blink: number;
  /** Normalized pupil gaze offset `[-1..+1]` */
  gazeX: number;
  gazeY: number;
  /** Gesture state `[0..1]` and active hand pose */
  gestureAmount: number;
  gestureHand: 'near' | 'far' | 'both';
  gesturePose: ToonHandPose;
  /** Optional wave oscillation in radians */
  waveWagRad?: number;
  /** True if carrying Neighbor's cognac leather briefcase in right hand */
  holdingBriefcase?: boolean;
  /** Optional subtle breathing phase in seconds */
  breathSec: number;
}

export interface ComputedPuppetScreenBounds {
  headCenterX: number;
  headTopY: number;
  footX: number;
}

const INK = '#1e1916';
const INK_SOFT = '#332924';

export const TOON2D_CAST: Record<string, ToonCharacterDesign> = {
  sakura: {
    id: 'sakura',
    gender: 'female',
    heightScale: 0.96,
    skin: '#f6d3bd',
    skinShadow: '#e2b499',
    blush: 'rgba(232, 118, 104, 0.34)',
    lipTint: '#c97267',
    iris: '#3b2114',
    hairStyle: 'sakura_bun',
    hair: '#241d1b',
    hairHighlight: '#3b312d',
    hairShadow: '#15100f',
    outfit: 'mustard_sweater_skirt',
    topColor: '#d9982f',
    topShadow: '#b5781c',
    underColor: '#f5efe4',
    bottomColor: '#3a3635',
    bottomShadow: '#262322',
    shoeColor: '#6d3f24',
  },
  maya: {
    id: 'maya',
    gender: 'female',
    heightScale: 0.98,
    skin: '#ebc6ab',
    skinShadow: '#d2a586',
    blush: 'rgba(225, 112, 98, 0.30)',
    lipTint: '#bf685e',
    iris: '#361e12',
    hairStyle: 'maya_bun',
    hair: '#221d1c',
    hairHighlight: '#3a3230',
    hairShadow: '#141110',
    outfit: 'rust_cardigan_jeans',
    topColor: '#4a7368',
    topShadow: '#35564d',
    underColor: '#f5efe4',
    bottomColor: '#313744',
    bottomShadow: '#21252f',
    shoeColor: '#ebe3d5',
  },
  emma: {
    id: 'emma',
    gender: 'female',
    heightScale: 1.0,
    skin: '#fae0ce',
    skinShadow: '#e4bea6',
    blush: 'rgba(236, 126, 112, 0.34)',
    lipTint: '#cc756b',
    iris: '#3b7a47',
    hairStyle: 'emma_wavy',
    hair: '#9e472a',
    hairHighlight: '#bd603e',
    hairShadow: '#753019',
    outfit: 'rust_cardigan_jeans',
    topColor: '#b85335',
    topShadow: '#913c23',
    underColor: '#f4ede0',
    bottomColor: '#3b5278',
    bottomShadow: '#293b59',
    shoeColor: '#ebe3d5',
    freckles: true,
  },
  neighbor: {
    id: 'neighbor',
    gender: 'male',
    heightScale: 1.05,
    skin: '#f0cbb3',
    skinShadow: '#d7aa8e',
    blush: 'rgba(214, 118, 104, 0.22)',
    lipTint: '#b27268',
    iris: '#48626e',
    hairStyle: 'senior_swept',
    hair: '#9aa0a6',
    hairHighlight: '#bcc2c7',
    hairShadow: '#737980',
    outfit: 'navy_suit_tie',
    topColor: '#2c3d5e',
    topShadow: '#1d2942',
    underColor: '#f5f4f0',
    bottomColor: '#263552',
    bottomShadow: '#19243a',
    shoeColor: '#382015',
    glasses: true,
    beard: true,
  },
  barista: {
    id: 'barista',
    gender: 'male',
    heightScale: 1.01,
    skin: '#c99673',
    skinShadow: '#ab7957',
    blush: 'rgba(186, 92, 78, 0.22)',
    lipTint: '#94564c',
    iris: '#2b170e',
    hairStyle: 'short_crop',
    hair: '#1f1b1a',
    hairHighlight: '#36302e',
    hairShadow: '#120f0f',
    outfit: 'barista_apron',
    topColor: '#dfd7c8',
    topShadow: '#c2b8a5',
    underColor: '#422c20',
    bottomColor: '#2b2928',
    bottomShadow: '#1c1a19',
    shoeColor: '#332218',
  },
  sam: {
    id: 'sam',
    gender: 'male',
    heightScale: 1.03,
    skin: '#f2ceb6',
    skinShadow: '#d9ae92',
    blush: 'rgba(220, 118, 102, 0.24)',
    lipTint: '#b67267',
    iris: '#4a2e1b',
    hairStyle: 'sam_feathered',
    hair: '#6e472d',
    hairHighlight: '#8c5e3f',
    hairShadow: '#4f311d',
    outfit: 'sage_blazer_shirt',
    topColor: '#728267',
    topShadow: '#57664e',
    underColor: '#efe9dc',
    bottomColor: '#3d3733',
    bottomShadow: '#292522',
    shoeColor: '#57351f',
  },
  raju: {
    id: 'raju',
    gender: 'male',
    heightScale: 1.02,
    skin: '#b87d56',
    skinShadow: '#96613e',
    blush: 'rgba(175, 82, 68, 0.22)',
    lipTint: '#854941',
    iris: '#26140c',
    hairStyle: 'short_crop',
    hair: '#1c1817',
    hairHighlight: '#332c2a',
    hairShadow: '#0f0d0c',
    outfit: 'teal_pullover_chinos',
    topColor: '#355f6e',
    topShadow: '#254652',
    underColor: '#f0ece1',
    bottomColor: '#2f2e30',
    bottomShadow: '#1f1e20',
    shoeColor: '#4a3121',
  },
  wei: {
    id: 'wei',
    gender: 'male',
    heightScale: 1.03,
    skin: '#efd0b6',
    skinShadow: '#d4af91',
    blush: 'rgba(218, 114, 98, 0.22)',
    lipTint: '#b36e63',
    iris: '#2a1810',
    hairStyle: 'sam_feathered',
    hair: '#1e1c1c',
    hairHighlight: '#363333',
    hairShadow: '#111010',
    outfit: 'teal_pullover_chinos',
    topColor: '#3b6472',
    topShadow: '#294954',
    underColor: '#f2ede2',
    bottomColor: '#2d2c2e',
    bottomShadow: '#1d1c1e',
    shoeColor: '#3d281b',
  },
  jake: {
    id: 'jake',
    gender: 'male',
    heightScale: 1.04,
    skin: '#f2ccb3',
    skinShadow: '#d7ac90',
    blush: 'rgba(218, 114, 98, 0.24)',
    lipTint: '#b47065',
    iris: '#3b5f82',
    hairStyle: 'sam_feathered',
    hair: '#543824',
    hairHighlight: '#704d34',
    hairShadow: '#3b2617',
    outfit: 'sage_blazer_shirt',
    topColor: '#6d826b',
    topShadow: '#526450',
    underColor: '#f2ece0',
    bottomColor: '#363940',
    bottomShadow: '#24262b',
    shoeColor: '#4f311e',
  },
  sabina: {
    id: 'sabina',
    gender: 'female',
    heightScale: 0.99,
    skin: '#deb08e',
    skinShadow: '#c2906d',
    blush: 'rgba(212, 102, 88, 0.30)',
    lipTint: '#ad5b53',
    iris: '#331c11',
    hairStyle: 'emma_wavy',
    hair: '#261d1a',
    hairHighlight: '#3d302b',
    hairShadow: '#16100e',
    outfit: 'rust_cardigan_jeans',
    topColor: '#b55433',
    topShadow: '#8e3d21',
    underColor: '#f3ede2',
    bottomColor: '#354869',
    bottomShadow: '#24324a',
    shoeColor: '#eae2d3',
  },
};

export function resolveToonCharacterDesign(who: string, avatar?: string): ToonCharacterDesign {
  const key = (who || avatar || '').trim().toLowerCase();
  if (key.includes('sakura')) return TOON2D_CAST.sakura!;
  if (key.includes('emma')) return TOON2D_CAST.emma!;
  if (key.includes('neighbor') || key.includes('senior')) return TOON2D_CAST.neighbor!;
  if (key.includes('barista')) return TOON2D_CAST.barista!;
  if (key.includes('sam')) return TOON2D_CAST.sam!;
  if (key.includes('maya')) return TOON2D_CAST.maya!;
  if (key.includes('raju')) return TOON2D_CAST.raju!;
  if (key.includes('wei')) return TOON2D_CAST.wei!;
  if (key.includes('jake')) return TOON2D_CAST.jake!;
  if (key.includes('sabina')) return TOON2D_CAST.sabina!;
  // Deterministic fallback from cast palette
  const pool = [TOON2D_CAST.sam!, TOON2D_CAST.maya!, TOON2D_CAST.emma!, TOON2D_CAST.wei!];
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return pool[h % pool.length]!;
}

/**
 * Exact 2-bone analytical planar IK solver (`root -> joint -> end`).
 * `bendDir` (`+1` or `-1`) picks the anatomically natural elbow/knee bend side.
 */
export function solveTwoBoneIK(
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
  const maxD = L1 + L2 - 1.5;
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

/**
 * Draws an entire 2-bone cartoon limb (`root -> joint -> end`) as ONE seamless
 * continuous Toon-Boom / Rick-and-Morty inked tube (zero internal joint seams or arc glitches!).
 */
function drawContinuousCartoonLimb(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  jx: number,
  jy: number,
  x1: number,
  y1: number,
  thickness: number,
  upperFill: string,
  lowerFill?: string,
  cuffColor?: string
): void {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const traceLimb = () => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    // Slight organic quadratic curve right through the elbow/knee joint!
    const mid1X = x0 + (jx - x0) * 0.85;
    const mid1Y = y0 + (jy - y0) * 0.85;
    const mid2X = jx + (x1 - jx) * 0.15;
    const mid2Y = jy + (y1 - jy) * 0.15;
    ctx.lineTo(mid1X, mid1Y);
    ctx.quadraticCurveTo(jx, jy, mid2X, mid2Y);
    ctx.lineTo(x1, y1);
  };

  // Pass 1: Continuous crisp outer ink contour
  traceLimb();
  ctx.strokeStyle = INK;
  ctx.lineWidth = thickness + 5.0;
  ctx.stroke();

  // Pass 2: Continuous inner clothing/skin fill (zero elbow/knee seam!)
  if (!lowerFill || lowerFill === upperFill) {
    traceLimb();
    ctx.strokeStyle = upperFill;
    ctx.lineWidth = thickness;
    ctx.stroke();
  } else {
    // Rolled-sleeve barista transition at forearm
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(jx, jy);
    ctx.strokeStyle = upperFill;
    ctx.lineWidth = thickness;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(jx, jy);
    ctx.lineTo(x1, y1);
    ctx.strokeStyle = lowerFill;
    ctx.lineWidth = thickness - 1.5;
    ctx.stroke();
  }

  // Optional crisp shirt cuff band near wrist
  if (cuffColor) {
    const cx0 = jx + (x1 - jx) * 0.84;
    const cy0 = jy + (y1 - jy) * 0.84;
    ctx.beginPath();
    ctx.moveTo(cx0, cy0);
    ctx.lineTo(x1, y1);
    ctx.strokeStyle = INK;
    ctx.lineWidth = thickness + 3.4;
    ctx.stroke();
    ctx.strokeStyle = cuffColor;
    ctx.lineWidth = thickness - 1.0;
    ctx.stroke();
  }

  ctx.restore();
}

function drawLeatherBriefcase2D(ctx: CanvasRenderingContext2D, hx: number, hy: number): void {
  ctx.save();
  ctx.translate(hx, hy);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Arched leather handle
  ctx.beginPath();
  ctx.arc(0, 8, 13, Math.PI, 0, false);
  ctx.lineWidth = 5.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.lineWidth = 3.0;
  ctx.strokeStyle = '#7c4728';
  ctx.stroke();

  // Main bag body hanging straight under gravity
  const bw = 72;
  const bh = 52;
  ctx.beginPath();
  ctx.roundRect(-bw * 0.5, 8, bw, bh, 7);
  ctx.fillStyle = '#8b4f2c';
  ctx.fill();

  // Bottom/side cel shadow
  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#6c3b1e';
  ctx.fillRect(-bw * 0.5, 44, bw, 18);
  ctx.fillRect(-bw * 0.5, 8, 12, bh);
  ctx.restore();

  ctx.lineWidth = 2.6;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Top stitched flap
  ctx.beginPath();
  ctx.roundRect(-bw * 0.5 + 1, 8, bw - 2, 22, [7, 7, 5, 5]);
  ctx.fillStyle = '#9c5b34';
  ctx.fill();
  ctx.lineWidth = 2.3;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Two brass clasps
  for (const sx of [-19, 19]) {
    ctx.beginPath();
    ctx.roundRect(sx - 3.5, 24, 7, 12, 2);
    ctx.fillStyle = '#dfb25b';
    ctx.fill();
    ctx.lineWidth = 1.9;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }

  ctx.restore();
}

function drawToonHand(
  ctx: CanvasRenderingContext2D,
  wx: number,
  wy: number,
  forearmAngle: number,
  facing: 1 | -1,
  pose: ToonHandPose,
  skin: string,
  skinShadow: string,
  wagRad = 0
): void {
  ctx.save();
  ctx.translate(wx, wy);

  if (pose === 'grip_briefcase') {
    // Draw briefcase first, then fingers curled cleanly over the handle!
    drawLeatherBriefcase2D(ctx, 0, 2);
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    for (let i = -1.5; i <= 1.5; i += 1) {
      ctx.beginPath();
      ctx.roundRect(i * 4.4 - 2.4, -3.5, 4.8, 10, 2.4);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (pose === 'cup_hold') {
    // Ceramic espresso cup held in hand
    ctx.beginPath();
    ctx.roundRect(-9, -11, 20, 22, [3, 3, 7, 7]);
    ctx.fillStyle = '#efe9dd';
    ctx.fill();
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = INK;
    ctx.stroke();
    // Fingers wrapped around cup side
    ctx.fillStyle = skin;
    for (let k = 0; k < 3; k++) {
      ctx.beginPath();
      ctx.roundRect(-11, -6 + k * 5.2, 11, 4.8, 2.4);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (pose === 'wave_hi') {
    ctx.rotate(-Math.PI * 0.5 + wagRad + facing * 0.18);
    ctx.fillStyle = skin;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    // Open friendly 5-finger splayed cartoon wave hand!
    ctx.beginPath();
    ctx.ellipse(3, 0, 9.5, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    const fingerAngles = [-0.55, -0.22, 0.06, 0.34];
    const fingerLens = [12, 14.5, 13.8, 11];
    fingerAngles.forEach((fa, idx) => {
      ctx.save();
      ctx.translate(7, (idx - 1.5) * 3.6);
      ctx.rotate(fa);
      ctx.beginPath();
      ctx.roundRect(0, -2.3, fingerLens[idx]!, 4.6, 2.3);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
    // Thumb
    ctx.save();
    ctx.translate(1, -6.5 * facing);
    ctx.rotate(-0.85 * facing);
    ctx.beginPath();
    ctx.roundRect(0, -2.4, 10, 4.8, 2.4);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.restore();
    return;
  }

  ctx.rotate(forearmAngle);
  ctx.fillStyle = skin;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;

  if (pose === 'open_palm_talk' || pose === 'point_casual') {
    // Expressive upturned conversational 2D hand
    ctx.beginPath();
    ctx.ellipse(6, 0, 9, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Thumb angled up
    ctx.save();
    ctx.translate(3, -4.5);
    ctx.rotate(-0.62);
    ctx.beginPath();
    ctx.roundRect(0, -2.3, 10.5, 4.6, 2.3);
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Index + expressive fingers
    const count = pose === 'point_casual' ? 1 : 3;
    for (let k = 0; k < count; k++) {
      ctx.save();
      ctx.translate(11, -3.2 + k * 3.4);
      ctx.rotate(-0.14 + k * 0.15);
      ctx.beginPath();
      ctx.roundRect(0, -2.2, 12.5 - k * 1.1, 4.4, 2.2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    if (pose === 'point_casual') {
      ctx.fillStyle = skinShadow;
      for (let k = 1; k < 3; k++) {
        ctx.beginPath();
        ctx.roundRect(8, -1 + k * 3.2, 6.5, 4.2, 2.1);
        ctx.fill();
        ctx.stroke();
      }
    }
  } else {
    // Natural relaxed curved hand at side
    ctx.beginPath();
    ctx.roundRect(-2, -5.5, 15, 11, 5.5);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(7, -1.5);
    ctx.quadraticCurveTo(13, 0, 12, 4.2);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = INK_SOFT;
    ctx.stroke();
  }

  ctx.restore();
}

function drawBackHair2D(
  ctx: CanvasRenderingContext2D,
  design: ToonCharacterDesign,
  yaw: number
): void {
  const shiftX = -yaw * 8;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (design.hairStyle === 'sakura_bun' || design.hairStyle === 'maya_bun') {
    // Sculpted coiled low bun positioned naturally opposite facing direction!
    const bunX = shiftX - Math.sign(yaw || 0.35) * 34;
    const bunY = 4;
    ctx.beginPath();
    ctx.arc(bunX, bunY, 20, 0, Math.PI * 2);
    ctx.fillStyle = design.hairShadow;
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Inner spiral paper/ink fold lines inside bun
    ctx.beginPath();
    ctx.arc(bunX - 2, bunY - 2, 12, 0.4, Math.PI * 1.65);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = design.hairHighlight;
    ctx.stroke();
  } else if (design.hairStyle === 'emma_wavy') {
    // Flowing shoulder-length wavy back hair mass behind neck & shoulders!
    ctx.beginPath();
    ctx.moveTo(-36 + shiftX, -22);
    ctx.bezierCurveTo(-48 + shiftX, 8, -42 + shiftX, 34, -46 + shiftX, 58);
    ctx.quadraticCurveTo(-24 + shiftX, 66, 0 + shiftX, 64);
    ctx.quadraticCurveTo(26 + shiftX, 66, 44 + shiftX, 56);
    ctx.bezierCurveTo(40 + shiftX, 32, 46 + shiftX, 6, 35 + shiftX, -22);
    ctx.closePath();
    ctx.fillStyle = design.hairShadow;
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
}

function drawFrontHair2D(
  ctx: CanvasRenderingContext2D,
  design: ToonCharacterDesign,
  yaw: number
): void {
  const px = yaw * 6;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (design.hairStyle === 'sakura_bun' || design.hairStyle === 'maya_bun') {
    const partX = design.hairStyle === 'sakura_bun' ? -10 + px : 4 + px;
    ctx.beginPath();
    ctx.moveTo(partX, -38);
    ctx.bezierCurveTo(partX - 24, -36, -42, -16, -37, 8);
    ctx.quadraticCurveTo(-33, -12, -22, -21);
    ctx.quadraticCurveTo(-10, -29, partX, -27);
    ctx.quadraticCurveTo(16 + px, -28, 28, -17);
    ctx.quadraticCurveTo(35, -9, 37, 6);
    ctx.bezierCurveTo(42, -18, 26 + px, -44, -2 + px, -45);
    ctx.quadraticCurveTo(-20 + px, -45, partX, -38);
    ctx.closePath();
    ctx.fillStyle = design.hair;
    ctx.fill();

    // Subtle warm crown sheen band
    ctx.beginPath();
    ctx.moveTo(partX - 16, -34);
    ctx.quadraticCurveTo(partX, -40, partX + 22, -31);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = design.hairHighlight;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(partX, -38);
    ctx.bezierCurveTo(partX - 24, -36, -42, -16, -37, 8);
    ctx.quadraticCurveTo(-33, -12, -22, -21);
    ctx.quadraticCurveTo(-10, -29, partX, -27);
    ctx.quadraticCurveTo(16 + px, -28, 28, -17);
    ctx.quadraticCurveTo(35, -9, 37, 6);
    ctx.bezierCurveTo(42, -18, 26 + px, -44, -2 + px, -45);
    ctx.closePath();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = INK;
    ctx.stroke();
  } else if (design.hairStyle === 'emma_wavy') {
    const partX = -11 + px;
    // Left & right wavy framing locks cascading down past cheeks!
    ctx.beginPath();
    ctx.moveTo(partX, -36);
    ctx.bezierCurveTo(-34, -38, -46, -10, -41, 18);
    ctx.bezierCurveTo(-38, 34, -44, 46, -36, 56);
    ctx.quadraticCurveTo(-28, 53, -27, 38);
    ctx.bezierCurveTo(-26, 18, -30, -8, -19, -22);
    ctx.quadraticCurveTo(-8, -30, partX, -27);
    ctx.quadraticCurveTo(14 + px, -28, 25, -17);
    ctx.bezierCurveTo(32, -4, 28, 22, 30, 42);
    ctx.quadraticCurveTo(33, 54, 40, 54);
    ctx.bezierCurveTo(45, 38, 40, 18, 42, -4);
    ctx.bezierCurveTo(44, -30, 22 + px, -46, -3 + px, -46);
    ctx.quadraticCurveTo(-20 + px, -46, partX, -36);
    ctx.closePath();
    ctx.fillStyle = design.hair;
    ctx.fill();

    // Copper wave highlight strokes
    ctx.beginPath();
    ctx.moveTo(-34, -6);
    ctx.quadraticCurveTo(-31, 14, -34, 34);
    ctx.moveTo(34, -4);
    ctx.quadraticCurveTo(31, 16, 35, 34);
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = design.hairHighlight;
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(partX, -36);
    ctx.bezierCurveTo(-34, -38, -46, -10, -41, 18);
    ctx.bezierCurveTo(-38, 34, -44, 46, -36, 56);
    ctx.quadraticCurveTo(-28, 53, -27, 38);
    ctx.bezierCurveTo(-26, 18, -30, -8, -19, -22);
    ctx.quadraticCurveTo(-8, -30, partX, -27);
    ctx.quadraticCurveTo(14 + px, -28, 25, -17);
    ctx.bezierCurveTo(32, -4, 28, 22, 30, 42);
    ctx.quadraticCurveTo(33, 54, 40, 54);
    ctx.bezierCurveTo(45, 38, 40, 18, 42, -4);
    ctx.bezierCurveTo(44, -30, 22 + px, -46, -3 + px, -46);
    ctx.closePath();
    ctx.stroke();
  } else {
    // Feathered / swept / cropped men's hair (`sam_feathered`, `senior_swept`, `short_crop`)
    const spiky = design.hairStyle === 'sam_feathered' ? 7 : design.hairStyle === 'senior_swept' ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(-36, 4);
    ctx.quadraticCurveTo(-41, -18, -31, -34);
    ctx.lineTo(-25, -39 - spiky * 0.5);
    ctx.lineTo(-18, -36);
    ctx.quadraticCurveTo(-6, -48 - spiky, 10 + px, -45 - spiky * 0.6);
    ctx.lineTo(18 + px, -48 - spiky * 0.8);
    ctx.lineTo(22 + px, -41);
    ctx.quadraticCurveTo(39, -32, 37, 3);
    // Tapered sideburn & clean forehead tufts!
    ctx.lineTo(33, 4);
    ctx.lineTo(31, -14);
    ctx.lineTo(23 + px, -23);
    ctx.lineTo(16 + px, -18 - spiky * 0.3);
    ctx.lineTo(9 + px, -26);
    ctx.lineTo(-2 + px, -19 - spiky * 0.4);
    ctx.lineTo(-10 + px, -27);
    ctx.lineTo(-21, -20);
    ctx.lineTo(-30, -13);
    ctx.lineTo(-33, 4);
    ctx.closePath();

    ctx.fillStyle = design.hair;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-16, -36);
    ctx.quadraticCurveTo(4 + px, -43, 22 + px, -33);
    ctx.lineWidth = 3.0;
    ctx.strokeStyle = design.hairHighlight;
    ctx.stroke();

    ctx.lineWidth = 2.5;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.moveTo(-36, 4);
    ctx.quadraticCurveTo(-41, -18, -31, -34);
    ctx.lineTo(-25, -39 - spiky * 0.5);
    ctx.lineTo(-18, -36);
    ctx.quadraticCurveTo(-6, -48 - spiky, 10 + px, -45 - spiky * 0.6);
    ctx.lineTo(18 + px, -48 - spiky * 0.8);
    ctx.lineTo(22 + px, -41);
    ctx.quadraticCurveTo(39, -32, 37, 3);
    ctx.lineTo(33, 4);
    ctx.lineTo(31, -14);
    ctx.lineTo(23 + px, -23);
    ctx.lineTo(16 + px, -18 - spiky * 0.3);
    ctx.lineTo(9 + px, -26);
    ctx.lineTo(-2 + px, -19 - spiky * 0.4);
    ctx.lineTo(-10 + px, -27);
    ctx.lineTo(-21, -20);
    ctx.lineTo(-30, -13);
    ctx.lineTo(-33, 4);
    ctx.closePath();
    ctx.stroke();
  }
}

function drawToonVisemeMouth(
  ctx: CanvasRenderingContext2D,
  mx: number,
  my: number,
  viseme: ToonViseme,
  jawEnergy: number,
  smile: number,
  isFemale: boolean,
  lipTint: string
): void {
  ctx.save();
  ctx.translate(mx, my);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const e = 0.45 + 0.55 * Math.max(0, Math.min(1, jawEnergy));

  if (viseme === 'sil') {
    const curve = (smile - 0.25) * 6.5;
    ctx.beginPath();
    ctx.moveTo(-9.5, -curve * 0.28);
    ctx.quadraticCurveTo(0, curve, 9.5, -curve * 0.28);
    ctx.lineWidth = 2.3;
    ctx.strokeStyle = INK;
    ctx.stroke();

    if (isFemale) {
      ctx.beginPath();
      ctx.moveTo(-4.5, curve * 0.55 + 2.8);
      ctx.quadraticCurveTo(0, curve * 0.55 + 4.0, 4.5, curve * 0.55 + 2.8);
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = lipTint;
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (viseme === 'PP') {
    ctx.beginPath();
    ctx.moveTo(-8.5, 0.5);
    ctx.lineTo(8.5, 0.5);
    ctx.moveTo(-9.2, -1.5);
    ctx.lineTo(-8.2, 2.2);
    ctx.moveTo(9.2, -1.5);
    ctx.lineTo(8.2, 2.2);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (viseme === 'FF') {
    // Upper teeth biting gently onto lower lip!
    ctx.beginPath();
    ctx.moveTo(-8.5, -1);
    ctx.quadraticCurveTo(0, 4.2, 8.5, -1);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.restore();
    return;
  }

  // Open speaking visemes (`TH`, `DD`, `CH`, `EH`, `AA`, `OH`, `OO`):
  // Classic crisp 2D cartoon D-bean / oval oral cavity with clipped upper teeth & pink tongue!
  let w = 18;
  let h = 10;
  if (viseme === 'OO') {
    w = 8.5;
    h = 8.5;
  } else if (viseme === 'OH') {
    w = 12.5;
    h = 13.5 * e + 3;
  } else if (viseme === 'AA') {
    w = 19.5;
    h = 14.5 * e + 3.5;
  } else if (viseme === 'EH') {
    w = 18.0;
    h = 10.5 * e + 2.5;
  } else if (viseme === 'CH') {
    w = 15.5;
    h = 8.5 * e + 2;
  } else if (viseme === 'DD' || viseme === 'TH') {
    w = 16.5;
    h = 7.2 * e + 2;
  }

  ctx.beginPath();
  if (viseme === 'OO' || viseme === 'OH') {
    ctx.ellipse(0, h * 0.32, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
  } else {
    // Classic Rick-and-Morty / Toon-Boom asymmetric D-bean speaking mouth
    ctx.moveTo(-w * 0.5, -1);
    ctx.quadraticCurveTo(0, -2.5, w * 0.5, -1);
    ctx.bezierCurveTo(w * 0.54, h * 0.65, w * 0.25, h, 0, h);
    ctx.bezierCurveTo(-w * 0.25, h, -w * 0.54, h * 0.65, -w * 0.5, -1);
    ctx.closePath();
  }

  ctx.fillStyle = '#361318';
  ctx.fill();

  ctx.save();
  ctx.clip();

  // White upper teeth band
  if (viseme !== 'OO') {
    ctx.fillStyle = '#fcfbf7';
    ctx.fillRect(-w * 0.6, -4, w * 1.2, viseme === 'DD' ? h * 0.48 : Math.min(4.6, h * 0.36));
    if (viseme === 'DD') {
      // Lower teeth strip for S/T/D!
      ctx.fillRect(-w * 0.5, h * 0.58, w, h * 0.5);
    }
  }

  // Pink tongue curve at bottom of oral cavity (peeking higher on `TH`!)
  if (viseme !== 'DD') {
    ctx.beginPath();
    const ty = viseme === 'TH' ? h * 0.48 : h * 0.88;
    ctx.ellipse(1, ty, w * 0.38, h * 0.42, 0, Math.PI, 0, false);
    ctx.fillStyle = '#e06f6b';
    ctx.fill();
  }

  ctx.restore();

  ctx.lineWidth = 2.2;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.restore();
}

function drawToonHead2D(
  ctx: CanvasRenderingContext2D,
  design: ToonCharacterDesign,
  pose: ToonPuppetPoseState
): void {
  const yaw = Math.max(-1, Math.min(1, pose.headYaw));
  const jawOpenPx =
    pose.viseme === 'AA' || pose.viseme === 'OH'
      ? 4.5 * (0.4 + 0.6 * pose.jawEnergy)
      : pose.viseme === 'EH' || pose.viseme === 'CH'
        ? 2.4 * (0.4 + 0.6 * pose.jawEnergy)
        : 0;

  // 1. Back hair mass behind head
  drawBackHair2D(ctx, design, yaw);

  // 2. Near ear (positioned opposite facing direction)
  const earDir = yaw >= 0 ? -1 : 1;
  const earX = earDir * (33 - Math.abs(yaw) * 3);
  ctx.beginPath();
  ctx.ellipse(earX, 3, 6.5, 9.5, earDir * 0.12, 0, Math.PI * 2);
  ctx.fillStyle = design.skinShadow;
  ctx.fill();
  ctx.lineWidth = 2.3;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // 3. Sculpted 2.5D Head & Cheek-Jaw Silhouette (responds dynamically to 3/4 `yaw` & `jawOpenPx`!)
  const chinX = yaw * 6.5;
  const chinY = 39 + jawOpenPx;
  const rSide = 34 + (yaw > 0 ? yaw * 3.5 : yaw * 1.5);
  const lSide = -34 + (yaw < 0 ? yaw * 3.5 : yaw * 1.5);

  ctx.beginPath();
  ctx.moveTo(0, -39);
  ctx.bezierCurveTo(23, -39, 36, -24, 35, -3);
  ctx.bezierCurveTo(rSide + 1, 14, chinX + 21, chinY - 4, chinX, chinY);
  ctx.bezierCurveTo(chinX - 21, chinY - 4, lSide - 1, 14, -35, -3);
  ctx.bezierCurveTo(-36, -24, -23, -39, 0, -39);
  ctx.closePath();

  ctx.fillStyle = design.skin;
  ctx.fill();

  // Directional cel shadow crescent along back side of face & jawline
  ctx.save();
  ctx.clip();
  ctx.beginPath();
  const shSide = yaw >= 0 ? -1 : 1;
  ctx.arc(shSide * -8, -4, 37, 0, Math.PI * 2);
  ctx.rect(-60, -60, 120, 130);
  ctx.fillStyle = design.skinShadow;
  ctx.fill('evenodd');

  // Rosy cheek blush ovals
  const faceX = yaw * 9.5;
  ctx.fillStyle = design.blush;
  ctx.beginPath();
  ctx.ellipse(faceX - 17, 11, 7.5, 4.4, 0, 0, Math.PI * 2);
  ctx.ellipse(faceX + 17, 11, 7.5, 4.4, 0, 0, Math.PI * 2);
  ctx.fill();

  if (design.freckles) {
    ctx.fillStyle = 'rgba(155, 86, 54, 0.48)';
    for (const [fx, fy] of [
      [-15, 9],
      [-19, 11],
      [-13, 12],
      [14, 9],
      [18, 11],
      [15, 12],
    ] as const) {
      ctx.beginPath();
      ctx.arc(faceX + fx, fy, 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Neighbor's neatly groomed silver cartoon beard & moustache integrated onto jawline!
  if (design.beard) {
    ctx.beginPath();
    ctx.moveTo(-34, 6);
    ctx.quadraticCurveTo(-18, 18, faceX - 13, 16);
    ctx.quadraticCurveTo(faceX, 13, faceX + 13, 16);
    ctx.quadraticCurveTo(18, 18, 34, 6);
    ctx.lineTo(36, 46);
    ctx.lineTo(-36, 46);
    ctx.closePath();
    ctx.fillStyle = design.hair;
    ctx.fill();
    ctx.lineWidth = 1.9;
    ctx.strokeStyle = INK_SOFT;
    ctx.stroke();

    // Clean skin mouth-cutout patch inside beard so mouth visemes pop with full contrast
    ctx.beginPath();
    ctx.ellipse(faceX, 23 + jawOpenPx * 0.35, 13.5, 7.5 + jawOpenPx * 0.45, 0, 0, Math.PI * 2);
    ctx.fillStyle = design.skin;
    ctx.fill();
  }
  ctx.restore();

  // Crisp outer head ink stroke
  ctx.beginPath();
  ctx.moveTo(0, -39);
  ctx.bezierCurveTo(23, -39, 36, -24, 35, -3);
  ctx.bezierCurveTo(rSide + 1, 14, chinX + 21, chinY - 4, chinX, chinY);
  ctx.bezierCurveTo(chinX - 21, chinY - 4, lSide - 1, 14, -35, -3);
  ctx.bezierCurveTo(-36, -24, -23, -39, 0, -39);
  ctx.closePath();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // 4. Expressive Clipped 2D Eyes + Live Pupil Tracking + Dynamic Eyelids!
  const eyeCenterX = yaw * 9.5;
  const eyeY = -3.5;
  const eyeSpacing = 14.5;
  const eyeSpecs = [
    { side: -1, cx: eyeCenterX - eyeSpacing * (yaw > 0 ? 1 - yaw * 0.14 : 1), rx: 9.6 * (yaw < 0 ? 1 + yaw * 0.14 : 1) },
    { side: 1, cx: eyeCenterX + eyeSpacing * (yaw < 0 ? 1 + yaw * 0.14 : 1), rx: 9.6 * (yaw > 0 ? 1 - yaw * 0.14 : 1) },
  ];

  for (const es of eyeSpecs) {
    const ry = 9.2;
    if (pose.blink > 0.86) {
      // Closed snappy blink curve
      ctx.beginPath();
      ctx.moveTo(es.cx - es.rx, eyeY + 1);
      ctx.quadraticCurveTo(es.cx, eyeY + 4.8, es.cx + es.rx, eyeY + 1);
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = INK;
      ctx.stroke();
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(es.cx, eyeY, es.rx, ry, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#fcfaf4';
      ctx.fill();
      ctx.clip();

      // Pupil + iris + crisp white catchlight locked to `gazeX, gazeY`!
      const px = es.cx + Math.max(-1, Math.min(1, pose.gazeX)) * (es.rx * 0.36);
      const py = eyeY + Math.max(-1, Math.min(1, pose.gazeY)) * (ry * 0.28);

      ctx.beginPath();
      ctx.arc(px, py, 4.7, 0, Math.PI * 2);
      ctx.fillStyle = design.iris;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fillStyle = '#120f0e';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(px - 1.5, py - 1.6, 1.35, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      // Upper eyelid shadow & half-blink slice!
      const lidDrop = ry * (0.20 + pose.blink * 1.45);
      ctx.fillStyle = design.skinShadow;
      ctx.fillRect(es.cx - es.rx - 2, eyeY - ry - 2, es.rx * 2 + 4, lidDrop);
      ctx.beginPath();
      ctx.moveTo(es.cx - es.rx - 2, eyeY - ry + lidDrop);
      ctx.lineTo(es.cx + es.rx + 2, eyeY - ry + lidDrop);
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = INK;
      ctx.stroke();

      // Warm smiling lower-lid rise (`smile`)
      if (pose.smile > 0.35) {
        const sq = (pose.smile - 0.35) * 6.5;
        ctx.beginPath();
        ctx.ellipse(es.cx, eyeY + ry + 3 - sq, es.rx * 1.15, 5.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = design.skin;
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = INK;
        ctx.stroke();
      }
      ctx.restore();

      // Crisp inked eye outline + subtle female outer lash flick
      ctx.beginPath();
      ctx.ellipse(es.cx, eyeY, es.rx, ry, 0, 0, Math.PI * 2);
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = INK;
      ctx.stroke();

      if (design.gender === 'female') {
        const wingDir = es.side;
        ctx.beginPath();
        ctx.moveTo(es.cx + wingDir * (es.rx - 1), eyeY - 3.5);
        ctx.lineTo(es.cx + wingDir * (es.rx + 3.2), eyeY - 5.8);
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = INK;
        ctx.stroke();
      }
    }

    // 5. Expressive Bezier Eyebrows!
    const by = eyeY - 13.5 - pose.browLift * 4.5;
    const innerTilt = pose.browLift * -1.8;
    ctx.beginPath();
    ctx.moveTo(es.cx - es.side * (es.rx * 0.85), by + innerTilt);
    ctx.quadraticCurveTo(es.cx, by - 3.2 - Math.max(0, pose.browLift) * 2.0, es.cx + es.side * (es.rx * 0.95), by + 1.4);
    ctx.lineWidth = design.gender === 'male' ? 3.8 : 2.9;
    ctx.strokeStyle = design.hairShadow;
    ctx.stroke();
  }

  // 6. Crisp 2D Cartoon Nose pointing along `yaw`
  const noseDir = yaw >= 0 ? 1 : -1;
  const nx = eyeCenterX + yaw * 3.5;
  ctx.beginPath();
  ctx.moveTo(nx, 1.5);
  ctx.lineTo(nx + noseDir * (4.2 + Math.abs(yaw) * 3.2), 10.5);
  ctx.quadraticCurveTo(nx + noseDir * 1.5, 13.0, nx - noseDir * 1.5, 12.2);
  ctx.lineWidth = 2.0;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // 7. Optional Round Wire Eyeglasses (Neighbor)
  if (design.glasses) {
    ctx.strokeStyle = '#626a73';
    ctx.lineWidth = 2.0;
    for (const es of eyeSpecs) {
      ctx.beginPath();
      ctx.arc(es.cx, eyeY + 0.5, es.rx + 3.0, 0, Math.PI * 2);
      ctx.stroke();
      // Subtle white lens glint
      ctx.beginPath();
      ctx.moveTo(es.cx - 4, eyeY - 5);
      ctx.lineTo(es.cx - 1, eyeY - 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = '#626a73';
      ctx.lineWidth = 2.0;
    }
    // Bridge + temple arm to ear
    ctx.beginPath();
    ctx.moveTo(eyeSpecs[0]!.cx + eyeSpecs[0]!.rx + 3, eyeY - 0.5);
    ctx.quadraticCurveTo(eyeCenterX, eyeY - 3, eyeSpecs[1]!.cx - eyeSpecs[1]!.rx - 3, eyeY - 0.5);
    ctx.stroke();
  }

  // 8. 12-Viseme Mouth Replacement Chart!
  drawToonVisemeMouth(
    ctx,
    eyeCenterX + yaw * 1.5,
    22.5,
    pose.viseme,
    pose.jawEnergy,
    pose.smile,
    design.gender === 'female',
    design.lipTint
  );

  // 9. Front Hair Layer (drawn over upper forehead & temples for true parallax!)
  drawFrontHair2D(ctx, design, yaw);
}

/**
 * Draws a complete rigged 2D Toon-Boom-style character and returns its exact
 * logical `1344x756` screen head/foot coordinates for speech bubble & pill anchoring.
 */
export function drawToonCharacter2D(
  ctx: CanvasRenderingContext2D,
  design: ToonCharacterDesign,
  pose: ToonPuppetPoseState
): ComputedPuppetScreenBounds {
  const s = pose.scale * design.heightScale;
  const f = pose.bodyFacing;
  const breathY = Math.sin(pose.breathSec * 2.1) * 1.4;

  ctx.save();
  ctx.translate(pose.x, pose.y);
  ctx.scale(s, s);

  const isSeated = pose.posture === 'seated';
  const hipY = isSeated ? -136 : -192 + (pose.posture === 'walking' ? Math.abs(Math.cos(pose.walkPhase)) * 5 : 0);
  const hipX = 0;
  const torsoLen = 110;
  const shoulderX = hipX + Math.sin(pose.torsoLeanRad) * torsoLen * f;
  const shoulderY = hipY - Math.cos(pose.torsoLeanRad) * torsoLen + breathY;
  const neckTopX = shoulderX + Math.sin(pose.torsoLeanRad) * 18 * f;
  const neckTopY = shoulderY - 18;
  const headCenterX = neckTopX;
  const headCenterY = neckTopY - 34;

  // Arm & Leg segment lengths (`L_THIGH + L_SHIN = 178` matches standing hip-to-ankle `176px` for tall straight legs!)
  const L_THIGH = 89;
  const L_SHIN = 89;
  const L_UPPER = 60;
  const L_FORE = 57;

  // Compute Far & Near Arm IK Targets!
  const g = pose.gestureAmount;
  const wag = pose.waveWagRad ?? 0;

  const farShoulderX = shoulderX + f * 20;
  const farShoulderY = shoulderY + 13;
  const nearShoulderX = shoulderX - f * 21;
  const nearShoulderY = shoulderY + 13;

  const computeArmTarget = (isNear: boolean): { tx: number; ty: number; handPose: ToonHandPose } => {
    if (pose.holdingBriefcase && isNear) {
      return { tx: nearShoulderX + f * 2, ty: nearShoulderY + 112, handPose: 'grip_briefcase' };
    }
    if (pose.posture === 'barista') {
      const workShift = Math.sin(pose.breathSec * 3.4) * 8;
      return isNear
        ? { tx: nearShoulderX + f * (48 + workShift), ty: nearShoulderY + 62, handPose: 'cup_hold' }
        : { tx: farShoulderX + f * (52 - workShift * 0.5), ty: farShoulderY + 58, handPose: 'open_palm_talk' };
    }
    if (pose.posture === 'walking') {
      const sw = Math.sin(pose.walkPhase) * (isNear ? -22 : 22);
      const isWaving = g > 0.15 && pose.gesturePose === 'wave_hi' && !isNear;
      if (isWaving) {
        return {
          tx: farShoulderX + f * (64 * g + 22),
          ty: farShoulderY - 36 * g,
          handPose: 'wave_hi',
        };
      }
      return {
        tx: (isNear ? nearShoulderX : farShoulderX) + f * sw,
        ty: (isNear ? nearShoulderY : farShoulderY) + 111,
        handPose: 'relaxed',
      };
    }

    const activeThisArm =
      g > 0.05 &&
      (pose.gestureHand === 'both' ||
        (pose.gestureHand === 'near' && isNear) ||
        (pose.gestureHand === 'far' && !isNear));

    if (activeThisArm) {
      if (pose.gesturePose === 'wave_hi') {
        // Extend waving hand cleanly forward & clear of face!
        return {
          tx: shoulderX + f * (72 + Math.sin(wag) * 6),
          ty: shoulderY - 22 * g,
          handPose: 'wave_hi',
        };
      }
      return {
        tx: (isNear ? nearShoulderX : farShoulderX) + f * (38 + 38 * g),
        ty: (isNear ? nearShoulderY : farShoulderY) + (68 - 40 * g),
        handPose: pose.gesturePose,
      };
    }

    if (isSeated) {
      return {
        tx: (isNear ? nearShoulderX : farShoulderX) + f * 48,
        ty: (isNear ? nearShoulderY : farShoulderY) + 74,
        handPose: 'relaxed',
      };
    }

    // Relaxed natural standing arms hanging cleanly beside hips
    return {
      tx: (isNear ? nearShoulderX : farShoulderX) + f * 5,
      ty: (isNear ? nearShoulderY : farShoulderY) + 113,
      handPose: 'relaxed',
    };
  };

  // 1. FAR ARM (drawn behind torso — `+f` bends elbow anatomically BACKWARD!)
  const farTgt = computeArmTarget(false);
  const farIK = solveTwoBoneIK(farShoulderX, farShoulderY, farTgt.tx, farTgt.ty, L_UPPER, L_FORE, f);
  drawContinuousCartoonLimb(
    ctx,
    farShoulderX,
    farShoulderY,
    farIK.jx,
    farIK.jy,
    farIK.ex,
    farIK.ey,
    18,
    design.topShadow,
    design.outfit === 'barista_apron' ? design.skinShadow : design.topShadow
  );
  drawToonHand(ctx, farIK.ex, farIK.ey, farIK.lowerAngle, f, farTgt.handPose, design.skin, design.skinShadow, wag);

  // 2. LEGS, SKIRT & SHOES (`-f` bends knees anatomically FORWARD!)
  const wearsSkirt = design.outfit === 'mustard_sweater_skirt';
  const drawSingleLeg = (isNear: boolean) => {
    const lx0 = hipX + (isNear ? -f * 10 : f * 11);
    const ly0 = hipY + 4;
    let footX = lx0 + f * 2;
    let footY = -12;

    if (pose.posture === 'walking') {
      const ph = pose.walkPhase + (isNear ? 0 : Math.PI);
      footX = lx0 + Math.sin(ph) * 32 * f;
      footY = -12 - Math.max(0, -Math.cos(ph)) * 18;
    } else if (isSeated) {
      footX = lx0 + f * 68;
      footY = -12;
    }

    const legIK = solveTwoBoneIK(lx0, ly0, footX, footY, L_THIGH, L_SHIN, (-f) as 1 | -1);
    if (!wearsSkirt) {
      const pCol = isNear ? design.bottomColor : design.bottomShadow;
      drawContinuousCartoonLimb(ctx, lx0, ly0, legIK.jx, legIK.jy, legIK.ex, legIK.ey, 22, pCol);
    } else {
      const skinCol = isNear ? design.skin : design.skinShadow;
      drawContinuousCartoonLimb(ctx, lx0, ly0, legIK.jx, legIK.jy, legIK.ex, legIK.ey, 15, skinCol, skinCol, '#efeade');
    }

    // Crisp cartoon shoe planted cleanly on floor
    ctx.save();
    ctx.translate(legIK.ex, legIK.ey + 4);
    ctx.beginPath();
    ctx.moveTo(-10 * f, -6);
    ctx.lineTo(14 * f, -5);
    ctx.quadraticCurveTo(24 * f, -1, 22 * f, 7);
    ctx.lineTo(-11 * f, 7);
    ctx.closePath();
    ctx.fillStyle = design.shoeColor;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.restore();
  };

  // Floor contact shadow ellipse
  ctx.beginPath();
  ctx.ellipse(0, 0, 38, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(24, 18, 14, 0.20)';
  ctx.fill();

  drawSingleLeg(false);
  drawSingleLeg(true);

  if (wearsSkirt) {
    // Flared A-line pleated charcoal midi skirt with crisp pleat ink lines!
    const skTopY = hipY - 8;
    const skBotY = isSeated ? hipY + 46 : hipY + 106;
    const skShiftX = isSeated ? f * 34 : 0;
    ctx.beginPath();
    ctx.moveTo(hipX - 24, skTopY);
    ctx.lineTo(hipX + 24, skTopY);
    ctx.lineTo(hipX + 38 + skShiftX, skBotY);
    ctx.quadraticCurveTo(hipX + skShiftX, skBotY + 7, hipX - 36 + skShiftX * 0.4, skBotY);
    ctx.closePath();
    ctx.fillStyle = design.bottomColor;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // Pleat crease lines
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = design.bottomShadow;
    for (const frac of [-0.55, -0.2, 0.18, 0.55]) {
      ctx.beginPath();
      ctx.moveTo(hipX + frac * 22, skTopY + 6);
      ctx.lineTo(hipX + skShiftX * 0.7 + frac * 34, skBotY - 2);
      ctx.stroke();
    }
  }

  // 3. TORSO & LAYERED TAILORED CLOTHING
  ctx.save();
  const topY = shoulderY + 2;
  const botY = hipY + 10;
  const chestShift = f * 4;

  // Base torso silhouette
  ctx.beginPath();
  ctx.moveTo(shoulderX - 27, topY + 6);
  ctx.quadraticCurveTo(shoulderX, topY - 4, shoulderX + 26, topY + 6);
  ctx.lineTo(hipX + 25 + chestShift * 0.4, botY);
  ctx.quadraticCurveTo(hipX, botY + 7, hipX - 25, botY);
  ctx.closePath();

  const isOpenLayer =
    design.outfit === 'rust_cardigan_jeans' ||
    design.outfit === 'sage_blazer_shirt' ||
    design.outfit === 'navy_suit_tie';

  ctx.fillStyle = isOpenLayer ? design.underColor : design.topColor;
  ctx.fill();

  ctx.save();
  ctx.clip();

  if (isOpenLayer) {
    // Left & right open cardigan / blazer / buttoned suit jacket panels over inner shirt/tee!
    const vCenter = shoulderX + f * 7;
    const openHalf = design.outfit === 'navy_suit_tie' ? 3 : 12;
    ctx.fillStyle = design.topColor;

    if (design.outfit === 'navy_suit_tie') {
      // Burgundy tie tucked cleanly inside V-opening!
      ctx.beginPath();
      ctx.moveTo(vCenter - 4, topY + 8);
      ctx.lineTo(vCenter + 4, topY + 8);
      ctx.lineTo(vCenter + 6.5, topY + 62);
      ctx.lineTo(vCenter, topY + 72);
      ctx.lineTo(vCenter - 6.5, topY + 62);
      ctx.closePath();
      ctx.fillStyle = '#8e2430';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = INK;
      ctx.stroke();

      // Buttoned suit jacket V-opening
      ctx.fillStyle = design.topColor;
      ctx.beginPath();
      ctx.moveTo(shoulderX - 34, topY - 6);
      ctx.lineTo(vCenter - 15, topY - 2);
      ctx.lineTo(vCenter - 1, topY + 62);
      ctx.lineTo(vCenter + 1, topY + 62);
      ctx.lineTo(vCenter + 15, topY - 2);
      ctx.lineTo(shoulderX + 34, topY - 6);
      ctx.lineTo(hipX + 34, botY + 14);
      ctx.lineTo(hipX - 34, botY + 14);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 2.1;
      ctx.strokeStyle = INK;
      ctx.stroke();
    } else {
      // Open Cardigan or Open Sage Blazer panels
      ctx.fillRect(shoulderX - 36, topY - 6, vCenter - openHalf - (shoulderX - 36), 140);
      ctx.fillRect(vCenter + openHalf, topY - 6, 48, 140);
      ctx.lineWidth = 2.1;
      ctx.strokeStyle = INK;
      ctx.beginPath();
      ctx.moveTo(vCenter - openHalf, topY - 4);
      ctx.lineTo(vCenter - openHalf, botY + 10);
      ctx.moveTo(vCenter + openHalf, topY - 4);
      ctx.lineTo(vCenter + openHalf, botY + 10);
      ctx.stroke();
    }
  } else if (design.outfit === 'barista_apron') {
    // Espresso canvas barista apron over cream henley!
    ctx.fillStyle = design.underColor;
    ctx.fillRect(shoulderX - 18, topY + 18, 38, 110);
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = INK;
    ctx.strokeRect(shoulderX - 18, topY + 18, 38, 110);
  } else {
    // Subtle sweater cel shadow along back ribcage + hem rib band
    ctx.fillStyle = design.topShadow;
    ctx.fillRect(f > 0 ? shoulderX - 32 : shoulderX + 14, topY - 6, 18, 130);
    ctx.fillRect(hipX - 30, botY - 8, 60, 14);
  }
  ctx.restore();

  // Outer torso contour stroke
  ctx.beginPath();
  ctx.moveTo(shoulderX - 27, topY + 6);
  ctx.quadraticCurveTo(shoulderX, topY - 4, shoulderX + 26, topY + 6);
  ctx.lineTo(hipX + 25 + chestShift * 0.4, botY);
  ctx.quadraticCurveTo(hipX, botY + 7, hipX - 25, botY);
  ctx.closePath();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Crisp 2D Collar / Neckline Detail!
  if (design.outfit === 'navy_suit_tie' || design.outfit === 'sage_blazer_shirt') {
    const vc = shoulderX + f * 6;
    // White folded shirt collar points
    ctx.fillStyle = design.underColor;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(shoulderX - 11, topY + 1);
    ctx.lineTo(vc - 3, topY + 13);
    ctx.lineTo(vc - 12, topY + 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(shoulderX + 11, topY + 1);
    ctx.lineTo(vc + 3, topY + 13);
    ctx.lineTo(vc + 12, topY + 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Ribbed sweater / tee crew collar band
    ctx.beginPath();
    ctx.ellipse(shoulderX + f * 2, topY + 3, 13.5, 5.5, 0, 0, Math.PI);
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = design.outfit === 'rust_cardigan_jeans' ? design.underColor : design.topShadow;
    ctx.stroke();
    ctx.lineWidth = 2.0;
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
  ctx.restore();

  // 4. SLENDER NECK + HEAD
  drawContinuousCartoonLimb(ctx, shoulderX, shoulderY + 6, shoulderX, neckTopY + 12, neckTopX, neckTopY + 2, 14, design.skinShadow);

  ctx.save();
  ctx.translate(headCenterX, headCenterY);
  ctx.rotate(pose.headTiltRad);
  drawToonHead2D(ctx, design, pose);
  ctx.restore();

  // 5. NEAR ARM (drawn in front of torso — `+f` bends elbow anatomically BACKWARD!)
  const nearTgt = computeArmTarget(true);
  const nearIK = solveTwoBoneIK(
    nearShoulderX,
    nearShoulderY,
    nearTgt.tx,
    nearTgt.ty,
    L_UPPER,
    L_FORE,
    f
  );
  drawContinuousCartoonLimb(
    ctx,
    nearShoulderX,
    nearShoulderY,
    nearIK.jx,
    nearIK.jy,
    nearIK.ex,
    nearIK.ey,
    19,
    design.topColor,
    design.outfit === 'barista_apron' ? design.skin : design.topColor,
    design.outfit === 'navy_suit_tie' ? '#f7f6f2' : undefined
  );
  drawToonHand(ctx, nearIK.ex, nearIK.ey, nearIK.lowerAngle, f, nearTgt.handPose, design.skin, design.skinShadow, wag);

  ctx.restore();

  return {
    headCenterX: pose.x + headCenterX * s,
    headTopY: pose.y + (headCenterY - 50) * s,
    footX: pose.x,
  };
}
