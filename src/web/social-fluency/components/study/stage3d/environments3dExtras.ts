/**
 * Pooled Specialized 3D Environments & Storytelling Props for Chapters 1-46.
 *
 * Built exclusively on `geoMatPool.ts` so every mesh shares cached unit
 * BufferGeometries and cached MeshStandardMaterials with zero GPU memory churn.
 */
import * as THREE from 'three';
import {
  addPooledBox,
  addPooledCone,
  addPooledCyl,
  addPooledPlane,
  addPooledSphere,
  getPooledStdMat,
} from './geoMatPool';
import type { SplitHalfPreset } from './chapterScenes01To46';
import type { StageDirectorPlan } from './environments3d';

/* ==========================================================================
   Reusable Pooled Storytelling Props
   ========================================================================== */

export function buildRescueDogProp(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = -0.52;

  const coat = getPooledStdMat('#c98d52', 0.86, 0.01);
  const chest = getPooledStdMat('#ead4b7', 0.88, 0.01);
  const ear = getPooledStdMat('#9e6635', 0.88, 0.01);
  const nose = getPooledStdMat('#262220', 0.3, 0.05);
  const collar = getPooledStdMat('#c24b3c', 0.65, 0.04);
  const leash = getPooledStdMat('#52463d', 0.75, 0.05);

  // Seated dog torso + warm cream chest
  const body = addPooledSphere(g, 0.145, 14, 10, coat, 0, 0.24, -0.02);
  body.scale.set(0.115, 0.16, 0.145);
  const chestPatch = addPooledSphere(g, 0.1, 10, 8, chest, 0, 0.26, 0.075, false, false);
  chestPatch.scale.set(0.078, 0.11, 0.065);

  // Head + muzzle + floppy ears + glossy dark eyes/nose
  addPooledSphere(g, 0.092, 14, 10, coat, 0, 0.45, 0.065);
  const snout = addPooledBox(g, 0.075, 0.058, 0.088, chest, 0, 0.43, 0.14);
  snout.rotation.x = 0.06;
  addPooledSphere(g, 0.02, 10, 8, nose, 0, 0.448, 0.185, false, false);
  addPooledSphere(g, 0.011, 8, 8, nose, -0.036, 0.472, 0.142, false, false);
  addPooledSphere(g, 0.011, 8, 8, nose, 0.036, 0.472, 0.142, false, false);

  for (const side of [-1, 1]) {
    const e = addPooledBox(g, 0.036, 0.105, 0.052, ear, side * 0.085, 0.43, 0.05);
    e.rotation.z = side * 0.22;
    // Front legs planted cleanly at y = 0
    addPooledCyl(g, 0.024, 0.02, 0.23, 8, coat, side * 0.056, 0.115, 0.085);
    addPooledSphere(g, 0.026, 8, 8, chest, side * 0.056, 0.02, 0.1);
    // Seated haunches
    const haunch = addPooledSphere(g, 0.075, 10, 8, coat, side * 0.082, 0.11, -0.06);
    haunch.scale.set(0.06, 0.095, 0.09);
  }

  // Red collar + upward soft leash hint + cheerful curved tail
  addPooledCyl(g, 0.068, 0.072, 0.026, 14, collar, 0, 0.365, 0.045, false, false);
  const tail = addPooledCyl(g, 0.016, 0.024, 0.18, 8, coat, 0, 0.16, -0.17);
  tail.rotation.x = -0.82;
  const leashSeg = addPooledCyl(g, 0.006, 0.006, 0.56, 6, leash, -0.08, 0.62, -0.04, false, false);
  leashSeg.rotation.z = 0.26;
  leashSeg.rotation.x = -0.22;

  return g;
}

export function buildPetCatProp(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = 0.35;

  const fur = getPooledStdMat('#d6935a', 0.84, 0.01);
  const belly = getPooledStdMat('#f5ead8', 0.86, 0.01);
  const bowlMat = getPooledStdMat('#6f8f82', 0.35, 0.05);
  const kibbleMat = getPooledStdMat('#63432c', 0.9, 0);

  // Cute sitting ginger cat Milo
  const torso = addPooledSphere(g, 0.09, 12, 10, fur, 0, 0.13, 0);
  torso.scale.set(0.082, 0.12, 0.095);
  addPooledSphere(g, 0.066, 12, 10, fur, 0, 0.27, 0.032);
  addPooledCone(g, 0.024, 0.052, 8, fur, -0.04, 0.335, 0.032);
  addPooledCone(g, 0.024, 0.052, 8, fur, 0.04, 0.335, 0.032);
  addPooledSphere(g, 0.045, 10, 8, belly, 0, 0.12, 0.065, false, false);
  const tail = addPooledCyl(g, 0.014, 0.016, 0.18, 8, fur, 0.08, 0.09, -0.05);
  tail.rotation.z = -0.62;

  // Ceramic food & water bowls right next to Milo
  addPooledCyl(g, 0.068, 0.075, 0.042, 14, bowlMat, 0.22, 0.021, 0.04);
  addPooledCyl(g, 0.058, 0.058, 0.01, 14, kibbleMat, 0.22, 0.04, 0.04, false, false);
  addPooledCyl(g, 0.064, 0.07, 0.042, 14, getPooledStdMat('#d4e4ee', 0.3, 0.05), 0.38, 0.021, 0.04);
  return g;
}

export function buildWatchPartyTvProp(
  x: number,
  y: number,
  z: number,
  isBasketball = true
): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  const bezel = getPooledStdMat('#1f242b', 0.35, 0.45);
  const court = getPooledStdMat(
    isBasketball ? '#c98f52' : '#3a4f73',
    0.32,
    0.05,
    isBasketball ? '#d99a54' : '#5878ab',
    0.58
  );
  const line = getPooledStdMat('#ffffff', 0.3, 0, '#ffffff', 0.7);
  const scoreBg = getPooledStdMat('#1d2738', 0.35, 0.1);
  const orangeGlow = getPooledStdMat('#f28538', 0.3, 0, '#ff8e3c', 0.9);
  const blueGlow = getPooledStdMat('#5294e2', 0.3, 0, '#62a4f5', 0.9);

  addPooledBox(g, 1.18, 0.68, 0.045, bezel, 0, 0, 0, false, false);
  addPooledBox(g, 1.1, 0.6, 0.05, court, 0, 0, 0.004, false, false);

  if (isBasketball) {
    // Stylized basketball court lines + glowing 52-52 scoreboard bar
    addPooledBox(g, 0.016, 0.52, 0.054, line, 0, 0.02, 0.006, false, false);
    addPooledBox(g, 0.72, 0.1, 0.056, scoreBg, 0, -0.22, 0.008, false, false);
    addPooledBox(g, 0.16, 0.052, 0.058, orangeGlow, -0.18, -0.22, 0.01, false, false);
    addPooledBox(g, 0.16, 0.052, 0.058, blueGlow, 0.18, -0.22, 0.01, false, false);
  } else {
    // Cozy warm comedy movie scene frame
    addPooledBox(g, 0.88, 0.04, 0.054, getPooledStdMat('#f8e4a8', 0.3, 0, '#ffe699', 0.85), 0, -0.2, 0.008, false, false);
  }
  return g;
}

export function buildCardGameProp(y = 0.405, z = 0.14): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, y, z);

  const cardBack = getPooledStdMat('#a83c3c', 0.55, 0.02);
  const cardFront = getPooledStdMat('#fbf9f4', 0.6, 0.01);
  const bowlMat = getPooledStdMat('#e2c99e', 0.5, 0.02);

  // Stacked deck in center + fanned cards toward both players
  addPooledBox(g, 0.068, 0.024, 0.095, cardBack, 0, 0.012, 0, false, true);
  const cards: Array<[number, number, number]> = [
    [-0.14, 0.03, 0.24],
    [-0.11, -0.02, -0.18],
    [0.13, 0.02, -0.28],
    [0.11, -0.04, 0.16],
  ];
  for (const [cx, cz, ry] of cards) {
    const c = addPooledBox(g, 0.064, 0.004, 0.09, cardFront, cx, 0.003, cz, false, false);
    c.rotation.y = ry;
  }
  // Small snack bowl on corner of coffee table
  addPooledCyl(g, 0.075, 0.052, 0.055, 14, bowlMat, 0.02, 0.028, -0.14);
  return g;
}

export function buildTakeoutBoxesProp(y = 0.405, z = 0.14): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, y, z);
  const boxWhite = getPooledStdMat('#f8f5ef', 0.65, 0.01);
  const redStripe = getPooledStdMat('#c74d3e', 0.65, 0.01);
  const woodChop = getPooledStdMat('#c9a272', 0.7, 0.02);

  for (const [bx, bz, ry] of [
    [-0.1, 0.03, 0.2],
    [0.09, -0.02, -0.15],
  ] as const) {
    const b = addPooledBox(g, 0.11, 0.095, 0.1, boxWhite, bx, 0.048, bz);
    b.rotation.y = ry;
    const stripe = addPooledBox(g, 0.113, 0.022, 0.103, redStripe, bx, 0.052, bz, false, false);
    stripe.rotation.y = ry;
  }
  const chop = addPooledCyl(g, 0.005, 0.004, 0.19, 6, woodChop, 0.02, 0.006, 0.11, false, false);
  chop.rotation.z = Math.PI / 2;
  chop.rotation.y = 0.3;
  return g;
}

export function buildGiftBagProp(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = -0.25;
  const bagMat = getPooledStdMat('#5d8770', 0.72, 0.02);
  const tissueMat = getPooledStdMat('#f9ead0', 0.85, 0);
  const ribbonMat = getPooledStdMat('#d6a45c', 0.5, 0.12);

  addPooledBox(g, 0.24, 0.3, 0.14, bagMat, 0, 0.15, 0);
  addPooledBox(g, 0.244, 0.03, 0.144, ribbonMat, 0, 0.16, 0, false, false);
  const t1 = addPooledCone(g, 0.08, 0.12, 8, tissueMat, -0.04, 0.34, 0, false, false);
  t1.rotation.z = 0.22;
  const t2 = addPooledCone(g, 0.075, 0.11, 8, tissueMat, 0.045, 0.33, 0.01, false, false);
  t2.rotation.z = -0.2;
  return g;
}

export function buildTravelBagProp(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = 0.28;
  const canvasMat = getPooledStdMat('#4c635b', 0.82, 0.02);
  const leatherMat = getPooledStdMat('#7c5234', 0.58, 0.08);
  const brassMat = getPooledStdMat('#c7a05e', 0.35, 0.65);

  addPooledBox(g, 0.48, 0.27, 0.24, canvasMat, 0, 0.135, 0);
  addPooledBox(g, 0.49, 0.035, 0.25, leatherMat, 0, 0.02, 0, false, true);
  for (const sx of [-0.14, 0.14]) {
    addPooledBox(g, 0.032, 0.276, 0.252, leatherMat, sx, 0.138, 0, false, false);
  }
  addPooledBox(g, 0.18, 0.024, 0.03, leatherMat, 0, 0.32, 0, false, false);
  addPooledBox(g, 0.06, 0.02, 0.02, brassMat, 0, 0.275, 0.125, false, false);
  return g;
}

export function buildPartyCoolerProp(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = 0.24;
  const bodyMat = getPooledStdMat('#3f78a8', 0.48, 0.06);
  const lidMat = getPooledStdMat('#f6f8fa', 0.42, 0.04);
  const handleMat = getPooledStdMat('#cfd7df', 0.45, 0.1);

  addPooledBox(g, 0.56, 0.38, 0.34, bodyMat, 0, 0.19, 0);
  addPooledBox(g, 0.59, 0.07, 0.37, lidMat, 0, 0.415, 0);
  addPooledBox(g, 0.04, 0.06, 0.16, handleMat, -0.3, 0.32, 0, false, false);
  addPooledBox(g, 0.04, 0.06, 0.16, handleMat, 0.3, 0.32, 0, false, false);
  // Drinks sitting on cooler lid
  addPooledCyl(g, 0.032, 0.032, 0.11, 14, getPooledStdMat('#e07358', 0.32, 0.25), -0.12, 0.505, 0.02);
  addPooledCyl(g, 0.032, 0.032, 0.11, 14, getPooledStdMat('#73a884', 0.32, 0.25), -0.02, 0.505, -0.04);
  return g;
}

export function buildLaundryBasketProp(x: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const basketMat = getPooledStdMat('#cbb799', 0.86, 0.01);
  const rimMat = getPooledStdMat('#b59f80', 0.82, 0.02);
  const clothA = getPooledStdMat('#7d9cb5', 0.9, 0);
  const clothB = getPooledStdMat('#e8dfd0', 0.9, 0);

  addPooledCyl(g, 0.22, 0.18, 0.36, 14, basketMat, 0, 0.18, 0);
  addPooledCyl(g, 0.23, 0.225, 0.032, 14, rimMat, 0, 0.355, 0);
  const c1 = addPooledSphere(g, 0.12, 10, 8, clothA, -0.05, 0.38, 0.02);
  c1.scale.set(0.13, 0.08, 0.11);
  const c2 = addPooledSphere(g, 0.11, 10, 8, clothB, 0.07, 0.39, -0.02);
  c2.scale.set(0.12, 0.075, 0.1);
  return g;
}

export function buildTissueBoxProp(x: number, y: number, z: number): THREE.Group {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  addPooledBox(g, 0.16, 0.078, 0.095, getPooledStdMat('#90b0c2', 0.72, 0.02), 0, 0.039, 0);
  const t = addPooledCone(g, 0.042, 0.075, 8, getPooledStdMat('#ffffff', 0.92, 0), 0, 0.105, 0, false, false);
  t.rotation.z = 0.18;
  return g;
}

export function buildPotluckSpreadProp(): THREE.Group {
  const g = new THREE.Group();
  g.position.set(0, 0, -1.04);
  const wood = getPooledStdMat('#8c6343', 0.64, 0.05);
  const linen = getPooledStdMat('#f7f2e8', 0.88, 0);
  const dishA = getPooledStdMat('#c76a4a', 0.4, 0.04);
  const dishB = getPooledStdMat('#5d856a', 0.4, 0.04);
  const veggieMat = getPooledStdMat('#d98d4a', 0.7, 0.02);

  addPooledBox(g, 1.88, 0.76, 0.52, wood, 0, 0.38, 0);
  addPooledBox(g, 1.92, 0.025, 0.56, linen, 0, 0.772, 0);
  // Warm roasted-veggie casserole dish + salad bowl + stacked plates
  addPooledBox(g, 0.34, 0.085, 0.24, dishA, -0.36, 0.825, 0.02);
  addPooledBox(g, 0.28, 0.03, 0.19, veggieMat, -0.36, 0.87, 0.02, false, false);
  addPooledCyl(g, 0.14, 0.1, 0.09, 14, dishB, 0.1, 0.83, -0.02);
  addPooledCyl(g, 0.11, 0.11, 0.075, 14, getPooledStdMat('#faf7f0', 0.35, 0.03), 0.54, 0.82, 0.02);
  return g;
}

export function buildTablesideDinnerSet(
  dinerSide: 'left' | 'right',
  showToGoBox: boolean,
  isNight: boolean
): THREE.Group {
  const g = new THREE.Group();
  const dir = dinerSide === 'right' ? 1 : -1;
  // Offset table slightly toward the seated diner so the standing server has 100% open floor clearance!
  g.position.set(0.11 * dir, 0, 0.02);

  const topMat = getPooledStdMat(isNight ? '#f6f1e8' : '#d8c5ae', 0.58, 0.02);
  const baseMat = getPooledStdMat('#36312e', 0.45, 0.5);
  const plateMat = getPooledStdMat('#ffffff', 0.28, 0.04);
  const foodMat = getPooledStdMat('#d28952', 0.65, 0.02);
  const greensMat = getPooledStdMat('#638c5a', 0.72, 0.01);
  const glassMat = getPooledStdMat('#e2eef7', 0.16, 0.12, '#e2eef7', 0.1, 0.82);

  addPooledCyl(g, 0.21, 0.23, 0.024, 22, baseMat, 0, 0.012, 0);
  addPooledCyl(g, 0.036, 0.04, 0.67, 14, baseMat, 0, 0.345, 0);
  addPooledCyl(g, 0.36, 0.35, 0.032, 22, topMat, 0, 0.695, 0);

  // Dinner plate in front of seated diner
  addPooledCyl(g, 0.115, 0.095, 0.014, 14, plateMat, 0.14 * dir, 0.718, 0.02);
  const entree = addPooledSphere(g, 0.055, 10, 8, foodMat, 0.15 * dir, 0.735, 0.01, false, false);
  entree.scale.set(0.068, 0.024, 0.048);
  const side = addPooledSphere(g, 0.04, 10, 8, greensMat, 0.1 * dir, 0.732, 0.06, false, false);
  side.scale.set(0.042, 0.022, 0.035);

  // Water glass + warm votive candle
  addPooledCyl(g, 0.028, 0.023, 0.095, 14, glassMat, 0.02 * dir, 0.758, 0.13);
  addPooledCyl(
    g,
    0.028,
    0.025,
    0.062,
    14,
    getPooledStdMat('#f7da99', 0.24, 0.05, '#ffba5c', 1.3),
    -0.06 * dir,
    0.742,
    -0.05
  );

  if (showToGoBox) {
    // Kraft leftover to-go box + black check presenter on server's edge of table
    addPooledBox(g, 0.16, 0.068, 0.14, getPooledStdMat('#d6b286', 0.82, 0.01), -0.14 * dir, 0.745, 0.08);
    addPooledBox(g, 0.11, 0.012, 0.16, getPooledStdMat('#26282c', 0.55, 0.1), -0.16 * dir, 0.717, -0.08);
  }
  return g;
}

export function buildServiceCounterFurniture(plan: StageDirectorPlan): THREE.Group {
  const g = new THREE.Group();
  const staffOnLeft = plan.deskOwnerSide === 'left';
  const dir = staffOnLeft ? 1 : -1;

  // Angled cleanly between behind-counter staff (z = -0.44) and front-of-counter customer (z = +0.24)
  g.position.set(-0.18 * dir, 0, -0.08);
  g.rotation.y = 0.22 * dir;

  if (plan.storyProps.hostPodium) {
    // Warm walnut bistro host stand with reservation tablet & menu stack
    const wood = getPooledStdMat('#63432c', 0.58, 0.06);
    const brass = getPooledStdMat('#c79f5e', 0.35, 0.65);
    const screen = getPooledStdMat('#2c3c4f', 0.25, 0.2, '#6298d8', 0.45);
    addPooledBox(g, 0.54, 1.04, 0.38, wood, 0, 0.52, 0);
    addPooledBox(g, 0.58, 0.036, 0.42, wood, 0, 1.055, 0);
    addPooledBox(g, 0.46, 0.02, 0.02, brass, 0, 0.94, 0.2, false, false);
    const tablet = addPooledBox(g, 0.2, 0.14, 0.014, screen, -0.06, 1.13, -0.02, false, false);
    tablet.rotation.x = -0.48;
    addPooledBox(g, 0.18, 0.04, 0.24, getPooledStdMat('#362c28', 0.7, 0.05), 0.14, 1.09, 0.04);
    return g;
  }

  if (plan.envTheme === 'drive-thru-lane') {
    // Cafe drive-thru brick sill & open service window ledge
    const wall = getPooledStdMat('#6e5544', 0.82, 0.03);
    const sill = getPooledStdMat('#e8dfd2', 0.45, 0.04);
    const frame = getPooledStdMat('#303840', 0.42, 0.45);
    addPooledBox(g, 1.24, 0.94, 0.36, wall, 0, 0.47, 0);
    addPooledBox(g, 1.3, 0.045, 0.44, sill, 0, 0.96, 0.02);
    // Window frame posts flanking staff
    addPooledBox(g, 0.07, 1.15, 0.12, frame, -0.58, 1.54, 0);
    addPooledBox(g, 0.07, 1.15, 0.12, frame, 0.58, 1.54, 0);
    addPooledBox(g, 1.28, 0.08, 0.16, frame, 0, 2.12, 0);
    // Cold brew cup sitting on pickup ledge
    addPooledCyl(g, 0.036, 0.028, 0.11, 14, getPooledStdMat('#eef4f8', 0.28, 0.06), 0.22, 1.035, 0.06);
    addPooledCyl(g, 0.032, 0.025, 0.08, 14, getPooledStdMat('#593822', 0.3, 0.04), 0.22, 1.028, 0.06, false, false);
    return g;
  }

  // Standard cafe / fast-casual service counter (slatted wood base + white quartz top)
  const baseMat = getPooledStdMat(
    plan.envTheme === 'fast-casual-counter' ? '#c9a67d' : '#8a6242',
    0.66,
    0.05
  );
  const topMat = getPooledStdMat('#f5f0e7', 0.4, 0.04);
  addPooledBox(g, 1.16, 0.9, 0.44, baseMat, 0, 0.45, 0);
  addPooledBox(g, 1.22, 0.045, 0.5, topMat, 0, 0.922, 0);

  if (plan.storyProps.grainBowlLine) {
    // Glass sneeze guard + colorful grain / greens / protein prep pans
    const glass = getPooledStdMat('#e2f0f8', 0.14, 0.1, '#eef7fc', 0.14, 0.45);
    const guard = addPooledBox(g, 1.12, 0.28, 0.018, glass, 0, 1.1, 0.18, false, false);
    guard.rotation.x = 0.24;
    const panColors = ['#7da86b', '#d9a45b', '#d9694a', '#e8d8b5'];
    panColors.forEach((hex, i) => {
      const px = -0.34 + i * 0.22;
      addPooledBox(g, 0.18, 0.036, 0.24, getPooledStdMat('#cfd6dd', 0.3, 0.65), px, 0.96, 0, false, true);
      addPooledBox(g, 0.15, 0.038, 0.2, getPooledStdMat(hex, 0.72, 0.02), px, 0.966, 0, false, false);
    });
  } else if (plan.storyProps.pickupShelf) {
    // Register POS + kraft mobile takeout bag ready on counter
    const pos = addPooledBox(g, 0.22, 0.15, 0.02, getPooledStdMat('#2d3744', 0.35, 0.4), -0.28, 1.05, 0);
    pos.rotation.x = -0.22;
    addPooledBox(g, 0.18, 0.24, 0.12, getPooledStdMat('#c99e6e', 0.84, 0.01), 0.22, 1.06, 0.04);
    addPooledBox(g, 0.08, 0.05, 0.008, getPooledStdMat('#ffffff', 0.7, 0), 0.22, 1.08, 0.102, false, false);
  } else {
    // Cafe pastry display dome + compact POS + oat latte cup
    addPooledCyl(g, 0.14, 0.13, 0.018, 14, getPooledStdMat('#faf6ef', 0.35, 0.02), 0.24, 0.955, 0.04);
    const loaf = addPooledSphere(g, 0.06, 10, 8, getPooledStdMat('#c48444', 0.62, 0.02), 0.24, 0.99, 0.04);
    loaf.scale.set(0.085, 0.042, 0.055);
    const pos = addPooledBox(g, 0.2, 0.14, 0.02, getPooledStdMat('#323b45', 0.35, 0.4), -0.26, 1.04, 0);
    pos.rotation.x = -0.2;
  }

  return g;
}

/* ==========================================================================
   9 Brand-New Dedicated 3D Environments (Pooled Geometry & Materials)
   ========================================================================== */

export function buildGroceryAisleEnv(envGroup: THREE.Group, showCart: boolean): void {
  const floorMat = getPooledStdMat('#e6e2da', 0.64, 0.04);
  const tileLine = getPooledStdMat('#d4cfc4', 0.7, 0.02);
  const wallMat = getPooledStdMat('#f5f3ee', 0.9, 0.01);
  const shelfSteel = getPooledStdMat('#d8dde3', 0.46, 0.35);
  const headerGreen = getPooledStdMat('#3c6e54', 0.68, 0.04);
  const crateWood = getPooledStdMat('#b8895a', 0.76, 0.02);

  const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;
  for (let x = -2.2; x <= 2.21; x += 0.72) {
    addPooledBox(envGroup, 0.018, 0.003, 3.6, tileLine, x, 0.002, 0, false, true);
  }
  addPooledPlane(envGroup, 26, 6, wallMat, 0, 3, -1.9, true);

  // Stocked neighborhood grocery shelves across the back wall
  const pkgPalette = ['#d4644e', '#4d7ea8', '#e2b25c', '#5e9168', '#9c6e8f', '#d98c4a'];
  for (const bayX of [-1.42, 0, 1.42]) {
    addPooledBox(envGroup, 1.28, 2.08, 0.36, shelfSteel, bayX, 1.04, -1.68, false, true);
    for (let s = 0; s < 4; s++) {
      const sy = 0.46 + s * 0.42;
      addPooledBox(envGroup, 1.24, 0.03, 0.38, getPooledStdMat('#eceff2', 0.5, 0.2), bayX, sy, -1.64, false, true);
      for (let i = 0; i < 6; i++) {
        const px = bayX - 0.48 + i * 0.19;
        const ph = 0.17 + ((s + i) % 3) * 0.045;
        const col = pkgPalette[(s * 3 + i + (bayX > 0 ? 2 : 0)) % pkgPalette.length]!;
        addPooledBox(
          envGroup,
          0.13,
          ph,
          0.12,
          getPooledStdMat(col, 0.65, 0.02),
          px,
          sy + ph * 0.5 + 0.015,
          -1.56,
          false,
          false
        );
      }
    }
  }

  // Hanging green aisle marker sign ("AISLE 4")
  addPooledBox(envGroup, 0.86, 0.22, 0.04, headerGreen, 0, 2.18, -1.42, false, false);
  addPooledBox(envGroup, 0.48, 0.04, 0.046, getPooledStdMat('#f7f4ec', 0.7, 0), 0, 2.18, -1.415, false, false);

  // Produce display crate on far left
  addPooledBox(envGroup, 0.58, 0.56, 0.42, crateWood, -1.58, 0.28, -1.16);
  for (const [ox, hex] of [
    [-0.14, '#d45242'],
    [0.02, '#6fa358'],
    [0.16, '#e69f40'],
  ] as const) {
    addPooledSphere(envGroup, 0.072, 10, 8, getPooledStdMat(hex, 0.55, 0.02), -1.58 + ox, 0.61, -1.14);
  }

  if (showCart) {
    // Sleek shopping cart parked right beside Shopper on right-rear
    const cart = new THREE.Group();
    cart.position.set(1.06, 0, -0.68);
    cart.rotation.y = -0.34;
    const chrome = getPooledStdMat('#adb6bf', 0.3, 0.75);
    const handle = getPooledStdMat('#c75142', 0.55, 0.05);
    const bag = getPooledStdMat('#cfa474', 0.84, 0.01);
    addPooledBox(cart, 0.46, 0.32, 0.66, chrome, 0, 0.64, 0);
    addPooledBox(cart, 0.42, 0.025, 0.62, getPooledStdMat('#95a0aa', 0.35, 0.7), 0, 0.2, 0);
    for (const [lx, lz] of [
      [-0.2, -0.28],
      [0.2, -0.28],
      [-0.2, 0.28],
      [0.2, 0.28],
    ] as const) {
      addPooledCyl(cart, 0.012, 0.012, 0.58, 8, chrome, lx, 0.32, lz);
      addPooledCyl(cart, 0.036, 0.036, 0.024, 10, getPooledStdMat('#2d3136', 0.8, 0.1), lx, 0.036, lz);
    }
    const bar = addPooledCyl(cart, 0.016, 0.016, 0.48, 8, handle, 0, 0.86, 0.34);
    bar.rotation.z = Math.PI / 2;
    // Grocery bag peeking out of cart
    addPooledBox(cart, 0.22, 0.26, 0.16, bag, -0.04, 0.82, -0.06);
    envGroup.add(cart);
  }
}

export function buildGymWeightRoomEnv(envGroup: THREE.Group, seatedX: number): void {
  const matFloor = getPooledStdMat('#3c4149', 0.86, 0.04);
  const wallMat = getPooledStdMat('#e7ecf1', 0.88, 0.02);
  const mirrorFrame = getPooledStdMat('#374250', 0.4, 0.45);
  const mirrorGlass = getPooledStdMat('#d4e3ee', 0.14, 0.35, '#e2eef7', 0.22);
  const rackSteel = getPooledStdMat('#2c323b', 0.42, 0.62);
  const weightRubber = getPooledStdMat('#20242a', 0.75, 0.12);
  const chrome = getPooledStdMat('#ced5dc', 0.22, 0.85);
  const benchPad = getPooledStdMat('#2b333e', 0.72, 0.08);

  const floor = addPooledPlane(envGroup, 26, 12, matFloor, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;
  addPooledPlane(envGroup, 26, 6, wallMat, 0, 3, -1.85, true);
  addPooledBox(envGroup, 26, 0.12, 0.05, rackSteel, 0, 0.06, -1.82, false, true);

  // Full-wall gym mirror panels with clean vertical seams
  for (const mx of [-1.2, 0.05, 1.3]) {
    addPooledBox(envGroup, 1.18, 1.72, 0.04, mirrorFrame, mx, 1.34, -1.81, false, false);
    addPooledBox(envGroup, 1.1, 1.64, 0.046, mirrorGlass, mx, 1.34, -1.805, false, false);
  }

  // 2-tier dumbbell rack against back wall
  addPooledBox(envGroup, 2.2, 0.045, 0.32, rackSteel, 0.15, 0.58, -1.42);
  addPooledBox(envGroup, 2.2, 0.045, 0.32, rackSteel, 0.15, 0.26, -1.36);
  for (const lx of [-0.9, 0.15, 1.2]) {
    addPooledBox(envGroup, 0.055, 0.68, 0.36, rackSteel, lx, 0.34, -1.4);
  }
  for (let i = 0; i < 6; i++) {
    const dx = -0.72 + i * 0.34;
    for (const dy of [0.65, 0.33]) {
      const bar = addPooledCyl(envGroup, 0.012, 0.012, 0.18, 8, chrome, dx, dy, -1.38, false, false);
      bar.rotation.z = Math.PI / 2;
      for (const side of [-0.075, 0.075]) {
        const plate = addPooledCyl(envGroup, 0.052 + i * 0.003, 0.052 + i * 0.003, 0.038, 10, weightRubber, dx + side, dy, -1.38);
        plate.rotation.z = Math.PI / 2;
      }
    }
  }

  // Weight bench positioned cleanly under the seated Gymgoer (`y = 0.45m`)
  const bench = new THREE.Group();
  bench.position.set(seatedX, 0, -0.05);
  bench.rotation.y = 0.9;
  addPooledBox(bench, 0.34, 0.08, 1.06, benchPad, 0, 0.44, -0.06);
  addPooledBox(bench, 0.06, 0.4, 0.06, rackSteel, 0, 0.2, 0.32);
  addPooledBox(bench, 0.06, 0.4, 0.06, rackSteel, 0, 0.2, -0.42);
  addPooledBox(bench, 0.36, 0.04, 0.06, rackSteel, 0, 0.02, 0.32);
  addPooledBox(bench, 0.36, 0.04, 0.06, rackSteel, 0, 0.02, -0.42);
  // Pair of dumbbells resting on the rubber floor near bench
  const dbBar = addPooledCyl(bench, 0.012, 0.012, 0.18, 8, chrome, 0.28, 0.055, 0.14);
  dbBar.rotation.x = Math.PI / 2;
  addPooledCyl(bench, 0.055, 0.055, 0.04, 10, weightRubber, 0.28, 0.055, 0.07).rotation.x = Math.PI / 2;
  addPooledCyl(bench, 0.055, 0.055, 0.04, 10, weightRubber, 0.28, 0.055, 0.21).rotation.x = Math.PI / 2;
  envGroup.add(bench);
}

export function buildRecCourtEnv(envGroup: THREE.Group): void {
  const mapleMat = getPooledStdMat('#d4ad7d', 0.52, 0.04);
  const courtBlue = getPooledStdMat('#4b79a1', 0.72, 0.02);
  const lineWhite = getPooledStdMat('#f8fafc', 0.6, 0);
  const wallMat = getPooledStdMat('#eef1f4', 0.88, 0.01);
  const padMat = getPooledStdMat('#3b5d82', 0.82, 0.02);
  const postMat = getPooledStdMat('#262d36', 0.4, 0.6);
  const netMat = getPooledStdMat('#e6ecf2', 0.8, 0.05, '#ffffff', 0.08, 0.68);

  const floor = addPooledPlane(envGroup, 26, 12, mapleMat, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;

  // Painted indoor pickleball court rectangle + kitchen line behind players
  addPooledBox(envGroup, 4.4, 0.004, 2.2, courtBlue, 0, 0.002, -1.1, false, true);
  addPooledBox(envGroup, 4.46, 0.006, 0.04, lineWhite, 0, 0.003, -0.02, false, true);
  addPooledBox(envGroup, 4.46, 0.006, 0.04, lineWhite, 0, 0.003, -1.15, false, true);
  addPooledBox(envGroup, 0.04, 0.006, 2.2, lineWhite, 0, 0.003, -1.1, false, true);

  // Back gym wall + blue athletic wall pads + "LOCKERS" hallway sign
  addPooledPlane(envGroup, 26, 6, wallMat, 0, 3, -2.3, true);
  for (let px = -2.2; px <= 2.21; px += 0.74) {
    addPooledBox(envGroup, 0.7, 1.48, 0.06, padMat, px, 0.74, -2.25, false, true);
  }
  addPooledBox(envGroup, 0.96, 0.24, 0.04, getPooledStdMat('#2e4763', 0.55, 0.1), 1.38, 1.92, -2.24, false, false);
  addPooledBox(envGroup, 0.56, 0.04, 0.045, lineWhite, 1.38, 1.92, -2.235, false, false);

  // Pickleball net spanning mid-background (`z = -1.22`, clear of standing actors!)
  addPooledCyl(envGroup, 0.032, 0.032, 0.92, 10, postMat, -1.68, 0.46, -1.22);
  addPooledCyl(envGroup, 0.032, 0.032, 0.92, 10, postMat, 1.68, 0.46, -1.22);
  addPooledBox(envGroup, 3.32, 0.045, 0.024, lineWhite, 0, 0.88, -1.22, false, false);
  addPooledBox(envGroup, 3.3, 0.62, 0.012, netMat, 0, 0.55, -1.22, false, false);

  // Gym duffel bag resting courtside
  envGroup.add(buildTravelBagProp(1.26, -0.45));
}

export function buildConcertVenueEnv(envGroup: THREE.Group): void {
  const floorMat = getPooledStdMat('#282531', 0.82, 0.06);
  const wallMat = getPooledStdMat('#1e1a2a', 0.9, 0.04);
  const trussMat = getPooledStdMat('#525866', 0.38, 0.72);
  const stageWood = getPooledStdMat('#362c38', 0.76, 0.05);
  const speakerMat = getPooledStdMat('#1b1d22', 0.78, 0.12);
  const warmSpot = getPooledStdMat('#ffd185', 0.2, 0, '#ffae47', 1.85);
  const violetSpot = getPooledStdMat('#c79eff', 0.2, 0, '#9a5cff', 1.75);
  const tealSpot = getPooledStdMat('#8ce8e0', 0.2, 0, '#44cfc4', 1.5);

  const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;
  addPooledPlane(envGroup, 26, 6, wallMat, 0, 3, -2.3, true);

  // Elevated music stage backdrop & lighting glow wash
  addPooledBox(envGroup, 4.4, 0.48, 0.9, stageWood, 0, 0.24, -1.85, false, true);
  addPooledBox(envGroup, 3.4, 1.65, 0.04, getPooledStdMat('#2d2247', 0.8, 0.02, '#4d327d', 0.48), 0, 1.32, -2.24, false, false);

  // Overhead aluminum lighting truss with glowing stage cans
  addPooledBox(envGroup, 3.8, 0.08, 0.08, trussMat, 0, 2.24, -1.55, false, false);
  const lights: Array<[number, THREE.Material]> = [
    [-1.25, violetSpot],
    [-0.45, warmSpot],
    [0.45, tealSpot],
    [1.25, warmSpot],
  ];
  for (const [lx, mat] of lights) {
    addPooledCyl(envGroup, 0.055, 0.065, 0.12, 10, speakerMat, lx, 2.15, -1.55, false, false);
    addPooledSphere(envGroup, 0.048, 10, 8, mat, lx, 2.09, -1.52, false, false);
  }

  // Twin matte-black concert speaker stacks flanking stage
  for (const sx of [-1.62, 1.62]) {
    addPooledBox(envGroup, 0.48, 1.15, 0.36, speakerMat, sx, 0.85, -1.64);
    addPooledCyl(envGroup, 0.14, 0.14, 0.03, 14, getPooledStdMat('#2d3138', 0.6, 0.2), sx, 1.12, -1.45, false, false).rotation.x = Math.PI / 2;
    addPooledCyl(envGroup, 0.16, 0.16, 0.03, 14, getPooledStdMat('#2d3138', 0.6, 0.2), sx, 0.68, -1.45, false, false).rotation.x = Math.PI / 2;
  }

  // Subtle glowing MERCH booth sign on far right wall
  addPooledBox(envGroup, 0.72, 0.18, 0.04, getPooledStdMat('#362b4a', 0.5, 0.1), 1.66, 1.84, -1.8, false, false);
  addPooledBox(envGroup, 0.44, 0.038, 0.046, warmSpot, 1.66, 1.84, -1.79, false, false);
}

export function buildCinemaTheaterEnv(envGroup: THREE.Group, seatedX: number): void {
  const carpetMat = getPooledStdMat('#2c2438', 0.92, 0.01);
  const wallMat = getPooledStdMat('#211c2b', 0.9, 0.02);
  const velvetRed = getPooledStdMat('#8c2f3b', 0.86, 0.02);
  const velvetDark = getPooledStdMat('#6b222c', 0.88, 0.02);
  const armMat = getPooledStdMat('#262229', 0.6, 0.12);
  const stepGlow = getPooledStdMat('#ffe5a8', 0.2, 0, '#ffbf5e', 1.35);
  const sconceGlow = getPooledStdMat('#ffdfb0', 0.25, 0, '#ffb454', 1.2);

  const floor = addPooledPlane(envGroup, 26, 12, carpetMat, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;
  addPooledPlane(envGroup, 26, 6, wallMat, 0, 3, -2.1, true);

  // Subtle warm aisle floor LED runner along standing right-side aisle
  addPooledBox(envGroup, 0.03, 0.01, 2.8, stepGlow, 0.24, 0.008, -0.35, false, false);

  // Acoustic dark wall panels & warm cinema wall sconces
  for (const wx of [-1.5, 0, 1.5]) {
    addPooledBox(envGroup, 1.12, 1.75, 0.04, getPooledStdMat('#2a2336', 0.88, 0.02), wx, 1.38, -2.05, false, false);
  }
  for (const sx of [-0.76, 0.76]) {
    addPooledBox(envGroup, 0.09, 0.28, 0.05, sconceGlow, sx, 1.62, -2.02, false, false);
  }

  // Row G plush crimson theater seat right under seated Moviegoer + adjacent Row G seat
  const buildTheaterSeat = (
    x: number,
    yBase: number,
    z: number,
    rotY = 0,
    hideFrontArm = false
  ) => {
    const sg = new THREE.Group();
    sg.position.set(x, yBase, z);
    sg.rotation.y = rotY;
    addPooledBox(sg, 0.48, 0.12, 0.46, velvetRed, 0, 0.39, 0);
    // Clean center pedestal support under seat cushion
    addPooledBox(sg, 0.14, 0.34, 0.16, armMat, 0, 0.17, -0.04);
    const back = addPooledBox(sg, 0.48, 0.56, 0.11, velvetRed, 0, 0.68, -0.21);
    back.rotation.x = -0.1;
    addPooledBox(sg, 0.44, 0.12, 0.12, velvetDark, 0, 0.94, -0.23);
    const armXs = hideFrontArm ? [0.26] : [-0.26, 0.26];
    for (const ax of armXs) {
      addPooledBox(sg, 0.055, 0.12, 0.38, armMat, ax, 0.49, -0.04);
      addPooledBox(sg, 0.05, 0.44, 0.06, armMat, ax, 0.24, -0.16);
    }
    return sg;
  };

  // Moviegoer's Row G seat (angled to match seated actor; camera-side arm omitted so legs stay clear)
  envGroup.add(buildTheaterSeat(seatedX, 0, -0.04, 0.88, true));
  envGroup.add(buildTheaterSeat(seatedX - 0.68, 0, -0.34, 0.14, false));

  // Raised Row H behind them (riser + 4 red cinema seats)
  addPooledBox(envGroup, 3.8, 0.24, 1.0, getPooledStdMat('#251e30', 0.9, 0.02), -0.35, 0.12, -1.35, false, true);
  for (const rx of [-1.45, -0.9, -0.35, 0.2]) {
    envGroup.add(buildTheaterSeat(rx, 0.24, -1.28, 0));
  }
}

export function buildRestaurantDiningEnv(envGroup: THREE.Group): void {
  const floorMat = getPooledStdMat('#7d5a3f', 0.62, 0.05);
  const wallMat = getPooledStdMat('#efe5d6', 0.88, 0.02);
  const wainscotMat = getPooledStdMat('#5b4636', 0.72, 0.05);
  const trimMat = getPooledStdMat('#8a6849', 0.6, 0.08);
  const boothFabric = getPooledStdMat('#4b6656', 0.86, 0.02);
  const windowGlow = getPooledStdMat('#364963', 0.28, 0.1, '#4c6587', 0.36);
  const brassMat = getPooledStdMat('#c99d55', 0.34, 0.65);
  const globeMat = getPooledStdMat('#fff1d0', 0.2, 0, '#ffbf66', 1.45);

  const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;
  addPooledPlane(envGroup, 26, 6, wallMat, 0, 3, -1.9, true);
  addPooledBox(envGroup, 26, 0.92, 0.045, wainscotMat, 0, 0.46, -1.86, false, true);
  addPooledBox(envGroup, 26, 0.05, 0.07, trimMat, 0, 0.93, -1.85, false, true);

  // Warm backlit evening bistro window on left
  addPooledBox(envGroup, 1.18, 1.14, 0.06, wainscotMat, -1.36, 1.54, -1.85, false, false);
  addPooledBox(envGroup, 1.06, 1.02, 0.066, windowGlow, -1.36, 1.54, -1.845, false, false);
  addPooledBox(envGroup, 0.032, 1.02, 0.074, wainscotMat, -1.36, 1.54, -1.838, false, false);
  addPooledBox(envGroup, 1.06, 0.032, 0.074, wainscotMat, -1.36, 1.58, -1.838, false, false);

  // Upholstered corner dining booth along back center-left
  addPooledBox(envGroup, 1.24, 0.42, 0.46, boothFabric, -1.24, 0.21, -1.48);
  addPooledBox(envGroup, 1.24, 0.56, 0.14, boothFabric, -1.24, 0.68, -1.66);

  // Back bar shelving with glowing amber bottles & glasses on right
  for (const sy of [1.26, 1.64]) {
    addPooledBox(envGroup, 1.28, 0.038, 0.22, wainscotMat, 1.18, sy, -1.74);
  }
  const bottleColors = ['#4d6b47', '#8c3b36', '#d49a4c', '#3b5c4b', '#b8683c'];
  bottleColors.forEach((hex, idx) => {
    addPooledCyl(envGroup, 0.026, 0.03, 0.19, 10, getPooledStdMat(hex, 0.25, 0.15), 0.72 + idx * 0.21, 1.38, -1.72, false, false);
  });

  // Warm suspended amber brass bistro pendant globes
  for (const px of [-0.68, 0.68]) {
    addPooledCyl(envGroup, 0.006, 0.006, 0.58, 6, brassMat, px, 2.48, -1.16, false, false);
    addPooledSphere(envGroup, 0.082, 14, 10, globeMat, px, 2.15, -1.16, false, false);
  }

  // Framed bistro menu print center-back
  addPooledBox(envGroup, 0.62, 0.48, 0.03, wainscotMat, 0.04, 1.56, -1.86, false, false);
  addPooledBox(envGroup, 0.54, 0.4, 0.036, getPooledStdMat('#fbf6ec', 0.88, 0), 0.04, 1.56, -1.855, false, false);
  addPooledBox(envGroup, 0.34, 0.025, 0.04, wainscotMat, 0.04, 1.64, -1.85, false, false);
  addPooledBox(envGroup, 0.28, 0.02, 0.04, getPooledStdMat('#9e8975', 0.8, 0), 0.04, 1.56, -1.85, false, false);
}

export function buildFastCasualCounterEnv(
  envGroup: THREE.Group,
  showPickupShelf: boolean
): void {
  const floorMat = getPooledStdMat('#e2ded6', 0.68, 0.03);
  const wallMat = getPooledStdMat('#f7f5f0', 0.9, 0.01);
  const birchMat = getPooledStdMat('#d4b185', 0.64, 0.03);
  const greenMenu = getPooledStdMat('#2f5745', 0.75, 0.04);
  const creamText = getPooledStdMat('#f5efe2', 0.8, 0);

  const floor = addPooledPlane(envGroup, 26, 12, floorMat, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;
  addPooledPlane(envGroup, 26, 6, wallMat, 0, 3, -1.9, true);

  // Warm vertical birch slats across left wall
  for (let sx = -2.1; sx <= -0.6; sx += 0.14) {
    addPooledBox(envGroup, 0.06, 2.4, 0.045, birchMat, sx, 1.2, -1.86, false, true);
  }

  // Twin modern green menu boards overhead
  for (const mx of [-0.42, 0.56]) {
    addPooledBox(envGroup, 0.86, 0.54, 0.04, greenMenu, mx, 1.82, -1.86, false, false);
    for (let l = 0; l < 4; l++) {
      addPooledBox(envGroup, 0.56 - (l % 2) * 0.12, 0.022, 0.046, creamText, mx - 0.06, 1.96 - l * 0.095, -1.855, false, false);
    }
  }

  if (showPickupShelf) {
    // Dedicated wooden & steel "MOBILE PICKUP" cubby rack on right wall with kraft bags!
    const steel = getPooledStdMat('#323b42', 0.45, 0.5);
    const bag = getPooledStdMat('#cfa474', 0.84, 0.01);
    addPooledBox(envGroup, 0.92, 1.56, 0.34, steel, 1.48, 0.78, -1.64);
    for (const sy of [0.56, 0.98, 1.38]) {
      addPooledBox(envGroup, 0.86, 0.032, 0.36, birchMat, 1.48, sy, -1.62, false, true);
    }
    addPooledBox(envGroup, 0.88, 0.16, 0.04, greenMenu, 1.48, 1.66, -1.46, false, false);
    addPooledBox(envGroup, 0.52, 0.032, 0.046, creamText, 1.48, 1.66, -1.455, false, false);
    // Kraft bags sitting on pickup shelf
    addPooledBox(envGroup, 0.18, 0.24, 0.12, bag, 1.26, 1.12, -1.58);
    addPooledBox(envGroup, 0.18, 0.24, 0.12, bag, 1.64, 0.7, -1.58);
  }
}

export function buildDriveThruLaneEnv(envGroup: THREE.Group): void {
  const asphalt = getPooledStdMat('#5b6169', 0.88, 0.03);
  const stripe = getPooledStdMat('#e6cf7e', 0.8, 0.02);
  const curb = getPooledStdMat('#cbc5ba', 0.84, 0.02);
  const sky = getPooledStdMat('#cfe7f8', 0.95, 0, '#e2f1fc', 0.32);
  const cafeBrick = getPooledStdMat('#c78d6e', 0.84, 0.02);
  const sageAwning = getPooledStdMat('#3f6b56', 0.76, 0.02);
  const menuBg = getPooledStdMat('#26323a', 0.5, 0.15);
  const menuGlow = getPooledStdMat('#faf4e6', 0.3, 0, '#fff2d6', 0.65);

  const floor = addPooledPlane(envGroup, 26, 12, asphalt, 0, 0, 0, true);
  floor.rotation.x = -Math.PI / 2;
  addPooledBox(envGroup, 26, 0.006, 0.07, stripe, 0, 0.003, 0.75, false, true);
  addPooledBox(envGroup, 26, 0.09, 0.16, curb, 0, 0.045, -1.45, false, true);

  // Morning blue sky behind cafe exterior & drive-thru menu board
  addPooledPlane(envGroup, 28, 7, sky, 0, 3.2, -2.6, false);

  // Cafe building wall on left + striped drive-thru overhang awning
  addPooledBox(envGroup, 3.2, 2.5, 0.2, cafeBrick, -1.4, 1.25, -1.9, false, true);
  const overhang = addPooledBox(envGroup, 2.6, 0.08, 0.76, sageAwning, -0.7, 2.18, -1.52);
  overhang.rotation.x = 0.18;

  // Illuminated drive-thru menu board & speaker post on right-rear
  addPooledBox(envGroup, 1.06, 1.38, 0.12, menuBg, 1.24, 1.22, -1.78);
  addPooledBox(envGroup, 0.92, 1.02, 0.13, menuGlow, 1.24, 1.28, -1.77, false, false);
  for (let i = 0; i < 4; i++) {
    addPooledBox(envGroup, 0.68, 0.04, 0.136, getPooledStdMat('#3c4d57', 0.7, 0), 1.24, 1.58 - i * 0.18, -1.765, false, false);
  }
  addPooledCyl(envGroup, 0.04, 0.045, 1.05, 10, menuBg, 1.88, 0.525, -1.35);
  addPooledBox(envGroup, 0.2, 0.26, 0.1, menuBg, 1.88, 1.12, -1.35);
}

export function buildSplitCallEnv(
  envGroup: THREE.Group,
  leftEnv: SplitHalfPreset,
  rightEnv: SplitHalfPreset,
  showTissues: boolean
): void {
  const paletteFor = (preset: SplitHalfPreset) => {
    switch (preset) {
      case 'office-desk':
        return { floor: '#d6c8b6', wall: '#edf2f7', accent: '#627d98', win: '#cde4f5', night: false };
      case 'home-desk':
        return { floor: '#c7a480', wall: '#f5eee2', accent: '#6f8f7a', win: '#d3e8f7', night: false };
      case 'home-sofa':
        return { floor: '#c4a07d', wall: '#f7f0e4', accent: '#c98863', win: '#caddeb', night: false };
      case 'home-morning':
        return { floor: '#caa784', wall: '#f8f2e7', accent: '#7a9c84', win: '#d6ecfb', night: false };
      case 'ramen-table':
        return { floor: '#7d5a3f', wall: '#3c3442', accent: '#d99a54', win: '#ffda99', night: true };
      case 'transit-street':
        return { floor: '#5e5b61', wall: '#2e3c54', accent: '#8ca9c9', win: '#ffe0a3', night: true };
      case 'cafe-window':
        return { floor: '#c49d76', wall: '#f5ede0', accent: '#5b826b', win: '#cde6f8', night: false };
      case 'home-evening':
      default:
        return { floor: '#8c6d52', wall: '#3e384a', accent: '#d6a468', win: '#4c618a', night: true };
    }
  };

  const lp = paletteFor(leftEnv);
  const rp = paletteFor(rightEnv);

  // Split floor & back walls cleanly down x = 0
  const floorL = addPooledPlane(envGroup, 12, 12, getPooledStdMat(lp.floor, 0.72, 0.03), -6, 0, 0, true);
  floorL.rotation.x = -Math.PI / 2;
  const floorR = addPooledPlane(envGroup, 12, 12, getPooledStdMat(rp.floor, 0.72, 0.03), 6, 0, 0, true);
  floorR.rotation.x = -Math.PI / 2;

  addPooledPlane(envGroup, 12, 6, getPooledStdMat(lp.wall, 0.9, 0.01), -6, 3, -1.78, true);
  addPooledPlane(envGroup, 12, 6, getPooledStdMat(rp.wall, 0.9, 0.01), 6, 3, -1.78, true);

  // Crisp subtle vertical architectural split pillar at x = 0 signaling remote call/text!
  addPooledBox(envGroup, 0.055, 4.2, 0.12, getPooledStdMat('#ffffff', 0.5, 0.05, '#ffffff', 0.25), 0, 1.9, -1.7);
  addPooledBox(envGroup, 0.022, 0.008, 3.2, getPooledStdMat('#e2e6ea', 0.6, 0.05), 0, 0.004, -0.2, false, false);

  // Left half backdrop window + shelf/prop
  addPooledBox(envGroup, 0.96, 1.06, 0.05, getPooledStdMat(lp.accent, 0.65, 0.06), -1.16, 1.48, -1.73, false, false);
  addPooledBox(envGroup, 0.84, 0.94, 0.056, getPooledStdMat(lp.win, 0.28, 0.05, lp.win, 0.36), -1.16, 1.48, -1.725, false, false);

  // Right half backdrop window + shelf/prop
  addPooledBox(envGroup, 0.96, 1.06, 0.05, getPooledStdMat(rp.accent, 0.65, 0.06), 1.16, 1.48, -1.73, false, false);
  addPooledBox(envGroup, 0.84, 0.94, 0.056, getPooledStdMat(rp.win, 0.28, 0.05, rp.win, 0.36), 1.16, 1.48, -1.725, false, false);

  // Optional tissue box on left side table for sick-day texting scene (`l34-conv-2`)
  if (showTissues) {
    addPooledCyl(envGroup, 0.22, 0.22, 0.028, 14, getPooledStdMat('#a37b56', 0.62, 0.04), -1.26, 0.44, -0.18);
    addPooledCyl(envGroup, 0.02, 0.02, 0.44, 10, getPooledStdMat('#6e5038', 0.65, 0.05), -1.26, 0.22, -0.18);
    envGroup.add(buildTissueBoxProp(-1.26, 0.455, -0.18));
  }
}
