import React, { useEffect, useRef, useState } from 'react';
import { getLiveSpeechSync } from '../../../lib/speech';
import type {
  ActorScreenAnchor3D,
  Stage3DActorDescriptor,
  Stage3DWorldProps,
} from '../stage3d/Stage3DWorld';
import {
  TOON2D_CAST,
  drawToonCharacter2D,
  resolveToonCharacterDesign,
  type ComputedPuppetScreenBounds,
  type ToonHandPose,
  type ToonPuppetPoseState,
  type ToonViseme,
} from './toon2dPuppetRig';

interface TrackKeyframe24 {
  t: number;
  viseme: ToonViseme;
  jaw: number;
}

interface TurnAlignmentSpec {
  durationSec: number;
  voiceStartSec: number;
  voiceEndSec: number;
  track24fps: TrackKeyframe24[];
  energy48Hz: number[];
}

interface PartialShotPack {
  turns?: Record<string, TurnAlignmentSpec>;
}

const STUDIO_BASE = `${import.meta.env?.BASE_URL ?? '/'}little-prince-studio/`;
const STAGE_W = 1344;
const STAGE_H = 756;
const INK = '#1e1916';

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 1000;
}

function sampleBlinkAmount(nowSec: number, who: string): number {
  const seed = hashStr(who);
  const period = 3.5 + (seed % 19) * 0.085;
  const ph = (nowSec + seed * 0.017) % period;
  if (ph < 0.045) return 0.52;
  if (ph < 0.115) return 1.0;
  if (ph < 0.160) return 0.48;
  return 0.0;
}

function sampleForcedViseme(
  turnAlign: TurnAlignmentSpec | undefined,
  spokenText: string,
  tSec: number,
  fallbackDurationSec: number
): { viseme: ToonViseme; energy: number } {
  if (turnAlign && turnAlign.track24fps?.length) {
    const tr = turnAlign.track24fps;
    let lo = 0;
    let hi = tr.length - 1;
    let ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (tr[mid]!.t <= tSec + 0.008) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    const kf = tr[ans]!;
    const eIdx = Math.max(0, Math.min((turnAlign.energy48Hz?.length ?? 1) - 1, Math.round(tSec * 48)));
    const rawE = turnAlign.energy48Hz?.[eIdx] ?? kf.jaw ?? 0.5;
    return { viseme: kf.viseme || 'sil', energy: Math.max(0.25, rawE) };
  }

  // Instant grapheme-to-viseme fallback for scenes without precomputed MMS_FA JSON
  const clean = spokenText.trim();
  if (!clean || tSec <= 0.04 || tSec >= fallbackDurationSec - 0.06) {
    return { viseme: 'sil', energy: 0 };
  }
  const u = Math.max(0, Math.min(0.999, tSec / Math.max(0.4, fallbackDurationSec)));
  const idx = Math.floor(u * clean.length);
  const two = clean.slice(idx, idx + 2).toLowerCase();
  const ch = (clean[idx] ?? ' ').toLowerCase();

  if (ch === ' ' || ch === ',' || ch === '.' || ch === '!' || ch === '?') {
    return { viseme: 'sil', energy: 0.1 };
  }
  if (two === 'th') return { viseme: 'TH', energy: 0.45 };
  if (two === 'sh' || two === 'ch') return { viseme: 'CH', energy: 0.52 };
  if (two === 'oo' || ch === 'w' || ch === 'u') return { viseme: 'OO', energy: 0.55 };
  if ('mbp'.includes(ch)) return { viseme: 'PP', energy: 0.2 };
  if ('fv'.includes(ch)) return { viseme: 'FF', energy: 0.35 };
  if ('sztdnl'.includes(ch)) return { viseme: 'DD', energy: 0.46 };
  if (ch === 'o') return { viseme: 'OH', energy: 0.72 };
  if (ch === 'a') return { viseme: 'AA', energy: 0.82 };
  if ('eiy'.includes(ch)) return { viseme: 'EH', energy: 0.65 };
  return { viseme: 'DD', energy: 0.42 };
}

// ---------------------------------------------------------------------------
// Illustrated 2D Cel-Shaded Environments (Background + Foreground Occluders)
// ---------------------------------------------------------------------------

function drawElevatorSet2D(ctx: CanvasRenderingContext2D, doorOpenProgress: number): {
  drawForegroundDoors: () => void;
} {
  // 1. Exterior Lobby Cream Plaster Walls
  ctx.fillStyle = '#e7dfd0';
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);

  // Lower dado wainscot trim
  ctx.fillStyle = '#d7ccb8';
  ctx.fillRect(0, 440, STAGE_W, 225);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 440);
  ctx.lineTo(STAGE_W, 440);
  ctx.stroke();

  // Lobby terrazzo floor
  ctx.fillStyle = '#bfb29e';
  ctx.fillRect(0, 650, STAGE_W, 110);
  ctx.beginPath();
  ctx.moveTo(0, 650);
  ctx.lineTo(STAGE_W, 650);
  ctx.stroke();

  // 2. Recessed Elevator Cab Interior (`x = 390 .. 954`, `y = 82 .. 655`)
  const cabX = 390;
  const cabW = 564;
  const cabTop = 82;
  const cabBot = 655;

  // Cab upper cream paneling
  ctx.fillStyle = '#efe5d1';
  ctx.fillRect(cabX, cabTop, cabW, 345);

  // Warm overhead ceiling light cove glow
  const ceilGrad = ctx.createRadialGradient(STAGE_W * 0.5, cabTop + 10, 20, STAGE_W * 0.5, cabTop + 120, 340);
  ceilGrad.addColorStop(0, 'rgba(255, 226, 162, 0.55)');
  ceilGrad.addColorStop(1, 'rgba(255, 226, 162, 0)');
  ctx.fillStyle = ceilGrad;
  ctx.fillRect(cabX, cabTop, cabW, 345);

  // Recessed back panels
  ctx.strokeStyle = '#c8bca6';
  ctx.lineWidth = 2.2;
  for (const px of [424, 594, 764]) {
    ctx.strokeRect(px, cabTop + 34, 146, 265);
  }

  // Cab lower rich walnut wood wainscot
  ctx.fillStyle = '#754b30';
  ctx.fillRect(cabX, 427, cabW, cabBot - 427);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.strokeRect(cabX, 427, cabW, cabBot - 427);
  for (const px of [424, 594, 764]) {
    ctx.fillStyle = '#653f27';
    ctx.fillRect(px, 452, 146, 168);
    ctx.strokeRect(px, 452, 146, 168);
  }

  // Cab floor inside threshold
  ctx.fillStyle = '#a89a85';
  ctx.fillRect(cabX, 646, cabW, 24);

  // Polished antique brass handrail across back cab wall
  ctx.fillStyle = '#d4aa58';
  ctx.fillRect(cabX + 16, 408, cabW - 32, 12);
  ctx.strokeRect(cabX + 16, 408, cabW - 32, 12);

  // Interior brass floor-button plate on right wall
  ctx.fillStyle = '#c99f50';
  ctx.beginPath();
  ctx.roundRect(894, 280, 32, 98, 5);
  ctx.fill();
  ctx.stroke();
  for (let b = 0; b < 4; b++) {
    ctx.beginPath();
    ctx.arc(910, 298 + b * 20, 4.8, 0, Math.PI * 2);
    ctx.fillStyle = b === 3 ? '#ffe082' : '#eee5d3';
    ctx.fill();
    ctx.stroke();
  }

  // Two glowing warm lobby sconces on outer plaster walls
  for (const sx of [210, 1134]) {
    const glow = ctx.createRadialGradient(sx, 210, 8, sx, 210, 115);
    glow.addColorStop(0, 'rgba(255, 214, 130, 0.55)');
    glow.addColorStop(1, 'rgba(255, 214, 130, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sx, 210, 115, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#c89e4e';
    ctx.fillRect(sx - 15, 224, 30, 16);
    ctx.strokeRect(sx - 15, 224, 30, 16);

    ctx.fillStyle = '#fff2c9';
    ctx.beginPath();
    ctx.roundRect(sx - 20, 164, 40, 64, 8);
    ctx.fill();
    ctx.stroke();
  }

  return {
    drawForegroundDoors: () => {
      // Sliding brushed-bronze elevator doors + thick brass portal architrave!
      const openPx = 228 * doorOpenProgress;
      const center = STAGE_W * 0.5;
      const doorW = 284;

      ctx.save();
      ctx.beginPath();
      ctx.rect(cabX, cabTop, cabW, cabBot - cabTop + 14);
      ctx.clip();

      // Left & Right sliding bronze door leaves
      for (const side of [-1, 1] as const) {
        const dx = side < 0 ? center - doorW - openPx : center + openPx;
        ctx.fillStyle = '#8b775c';
        ctx.fillRect(dx, cabTop, doorW, cabBot - cabTop + 10);
        ctx.fillStyle = '#78654c';
        ctx.fillRect(side < 0 ? dx + doorW - 22 : dx, cabTop, 22, cabBot - cabTop + 10);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.6;
        ctx.strokeRect(dx, cabTop, doorW, cabBot - cabTop + 10);
      }
      ctx.restore();

      // Mask outer lobby wall outside portal so sliding doors tuck into wall pockets!
      ctx.fillStyle = '#e7dfd0';
      ctx.fillRect(0, cabTop, cabX - 24, 358);
      ctx.fillRect(cabX + cabW + 24, cabTop, STAGE_W - (cabX + cabW + 24), 358);
      ctx.fillStyle = '#d7ccb8';
      ctx.fillRect(0, 440, cabX - 24, 210);
      ctx.fillRect(cabX + cabW + 24, 440, STAGE_W - (cabX + cabW + 24), 210);

      // Redraw sconces on top of pocket wall mask
      for (const sx of [210, 1134]) {
        ctx.fillStyle = '#c89e4e';
        ctx.fillRect(sx - 15, 224, 30, 16);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.3;
        ctx.strokeRect(sx - 15, 224, 30, 16);
        ctx.fillStyle = '#fff2c9';
        ctx.beginPath();
        ctx.roundRect(sx - 20, 164, 40, 64, 8);
        ctx.fill();
        ctx.stroke();
      }

      // Thick sculpted antique-brass elevator portal architrave!
      ctx.fillStyle = '#cca252';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;
      // Left jamb, Right jamb, Top header
      ctx.fillRect(cabX - 26, cabTop - 16, 28, cabBot - cabTop + 26);
      ctx.strokeRect(cabX - 26, cabTop - 16, 28, cabBot - cabTop + 26);
      ctx.fillRect(cabX + cabW - 2, cabTop - 16, 28, cabBot - cabTop + 26);
      ctx.strokeRect(cabX + cabW - 2, cabTop - 16, 28, cabBot - cabTop + 26);
      ctx.fillRect(cabX - 32, cabTop - 26, cabW + 64, 28);
      ctx.strokeRect(cabX - 32, cabTop - 26, cabW + 64, 28);

      // Vintage half-moon brass floor dial above header
      ctx.beginPath();
      ctx.arc(center, cabTop - 26, 42, Math.PI, 0, false);
      ctx.closePath();
      ctx.fillStyle = '#e6c677';
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(center, cabTop - 28);
      ctx.lineTo(center - 18, cabTop - 54);
      ctx.lineWidth = 2.8;
      ctx.strokeStyle = '#9c2b23';
      ctx.stroke();
    },
  };
}

function drawCafeSet2D(
  ctx: CanvasRenderingContext2D,
  nowSec: number,
  doorSwingRatio: number
): { drawForegroundCounterAndTable: () => void } {
  // 1. Warm Cafe Plaster Back Wall & Oak Plank Floor
  ctx.fillStyle = '#dfd4c1';
  ctx.fillRect(0, 0, STAGE_W, 650);

  ctx.fillStyle = '#8b5e3c';
  ctx.fillRect(0, 642, STAGE_W, 120);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 642);
  ctx.lineTo(STAGE_W, 642);
  ctx.stroke();

  // 2. Exterior Morning Street View through Open Doorway (`x = 185..425`) & Big Cafe Window (`x = 590..1185`)
  const drawExteriorThroughRect = (rx: number, ry: number, rw: number, rh: number) => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(rx, ry, rw, rh);
    ctx.clip();

    const sky = ctx.createLinearGradient(0, ry, 0, ry + rh);
    sky.addColorStop(0, '#9dbad4');
    sky.addColorStop(1, '#c9d9e6');
    ctx.fillStyle = sky;
    ctx.fillRect(rx, ry, rw, rh);

    // Soft distant European/townhouse silhouettes & warm streetlamp bokeh orbs
    ctx.fillStyle = '#8e847c';
    ctx.fillRect(rx - 20, ry + 120, 190, 360);
    ctx.fillStyle = '#7e7671';
    ctx.fillRect(rx + 185, ry + 85, 240, 390);
    ctx.fillStyle = '#978b82';
    ctx.fillRect(rx + 430, ry + 110, 220, 360);

    for (const [bx, by, br] of [
      [rx + 75, ry + 205, 13],
      [rx + 265, ry + 195, 11],
      [rx + 465, ry + 210, 14],
    ] as const) {
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 219, 138, 0.78)';
      ctx.fill();
    }
    ctx.restore();
  };

  // Doorway portal (`x = 188..424, y = 96..642`)
  drawExteriorThroughRect(188, 96, 236, 546);
  ctx.strokeStyle = '#627560';
  ctx.lineWidth = 10;
  ctx.strokeRect(188, 96, 236, 546);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.6;
  ctx.strokeRect(183, 91, 246, 551);

  // Swung-inward Sage-Green Wooden Cafe Door on left hinge (`x = 188`)!
  const doorProjW = Math.round(92 + doorSwingRatio * 24);
  ctx.fillStyle = '#6c8069';
  ctx.beginPath();
  ctx.moveTo(188, 96);
  ctx.lineTo(188 + doorProjW, 112);
  ctx.lineTo(188 + doorProjW, 654);
  ctx.lineTo(188, 642);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glass pane inside swung door + brass pull handle
  ctx.fillStyle = 'rgba(182, 210, 228, 0.58)';
  ctx.beginPath();
  ctx.moveTo(202, 126);
  ctx.lineTo(188 + doorProjW - 14, 139);
  ctx.lineTo(188 + doorProjW - 14, 375);
  ctx.lineTo(202, 370);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#d6ac57';
  ctx.fillRect(188 + doorProjW - 12, 385, 8, 46);
  ctx.strokeRect(188 + doorProjW - 12, 385, 8, 46);

  // Mullioned Cafe Window (`x = 595..1175, y = 96..395`)
  drawExteriorThroughRect(595, 96, 580, 299);
  ctx.strokeStyle = '#6c8069';
  ctx.lineWidth = 9;
  ctx.strokeRect(595, 96, 580, 299);
  ctx.beginPath();
  ctx.moveTo(788, 96);
  ctx.lineTo(788, 395);
  ctx.moveTo(982, 96);
  ctx.lineTo(982, 395);
  ctx.moveTo(595, 185);
  ctx.lineTo(1175, 185);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(590, 91, 590, 309);

  // Chalkboard Menu on Center Wall Pier (`x = 462..558, y = 168..330`)
  ctx.fillStyle = '#5c3a24';
  ctx.beginPath();
  ctx.roundRect(458, 165, 102, 165, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#24292b';
  ctx.fillRect(467, 174, 84, 147);
  ctx.strokeStyle = 'rgba(240, 234, 218, 0.55)';
  ctx.lineWidth = 2.0;
  for (let r = 0; r < 5; r++) {
    ctx.beginPath();
    ctx.moveTo(478, 198 + r * 24);
    ctx.lineTo(536 - (r % 2) * 14, 198 + r * 24);
    ctx.stroke();
  }

  // Two Hanging Brass Dome Pendant Lamps + Warm Golden Light Cones
  for (const [lx, ly] of [
    [135, 152],
    [710, 128],
  ] as const) {
    const cone = ctx.createRadialGradient(lx, ly + 18, 10, lx, ly + 165, 250);
    cone.addColorStop(0, 'rgba(255, 216, 132, 0.42)');
    cone.addColorStop(1, 'rgba(255, 216, 132, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(lx - 35, ly);
    ctx.lineTo(lx + 35, ly);
    ctx.lineTo(lx + 240, ly + 360);
    ctx.lineTo(lx - 240, ly + 360);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(lx, 0);
    ctx.lineTo(lx, ly - 24);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(lx, ly + 4, 15, 0, Math.PI * 2);
    ctx.fillStyle = '#fff3c4';
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(lx, ly + 2, 46, Math.PI, 0, false);
    ctx.closePath();
    ctx.fillStyle = '#cca250';
    ctx.fill();
    ctx.stroke();
  }

  return {
    drawForegroundCounterAndTable: () => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.6;

      // 1. Right Espresso Counter (`x = 900..1344, y = 456..756`) — occludes Barista's lower body naturally!
      ctx.fillStyle = '#5a3923';
      ctx.fillRect(910, 468, 444, 290);
      ctx.strokeRect(910, 468, 444, 290);

      // Birch counter top slab
      ctx.fillStyle = '#d8bc96';
      ctx.beginPath();
      ctx.roundRect(896, 452, 458, 22, 4);
      ctx.fill();
      ctx.stroke();

      // Red-Terracotta 2-Group Espresso Machine (`x = 1135..1310, y = 342..452`)
      ctx.fillStyle = '#b94832';
      ctx.beginPath();
      ctx.roundRect(1140, 344, 165, 108, [10, 10, 3, 3]);
      ctx.fill();
      ctx.stroke();

      // Brass drip tray & group heads
      ctx.fillStyle = '#cfa452';
      ctx.fillRect(1152, 434, 140, 18);
      ctx.strokeRect(1152, 434, 140, 18);
      for (const gx of [1182, 1244]) {
        ctx.fillRect(gx, 386, 26, 22);
        ctx.strokeRect(gx, 386, 26, 22);
      }

      // Animated rising espresso steam wisps!
      ctx.strokeStyle = 'rgba(255, 252, 244, 0.58)';
      ctx.lineWidth = 2.4;
      for (let w = 0; w < 2; w++) {
        const lift = ((nowSec * 22 + w * 18) % 36);
        const alpha = Math.sin((lift / 36) * Math.PI) * 0.65;
        ctx.strokeStyle = `rgba(255, 252, 244, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.moveTo(1118 + w * 14, 432 - lift);
        ctx.quadraticCurveTo(1112 + Math.sin(nowSec * 4 + w) * 7, 416 - lift, 1122 + w * 12, 400 - lift);
        ctx.stroke();
      }

      // Ceramic cup on counter
      ctx.fillStyle = '#f2ece0';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.roundRect(1108, 430, 24, 22, [2, 2, 7, 7]);
      ctx.fill();
      ctx.stroke();

      // 2. Foreground-Left Bistro Table Edge (`x = 0..235, y = 548..756`) for depth layering!
      ctx.fillStyle = '#583722';
      ctx.fillRect(92, 566, 20, 194);
      ctx.strokeRect(92, 566, 20, 194);

      ctx.fillStyle = '#dec39d';
      ctx.beginPath();
      ctx.roundRect(-12, 548, 224, 20, 5);
      ctx.fill();
      ctx.stroke();

      // Ceramic cup & saucer on foreground left table
      ctx.fillStyle = '#f3ede1';
      ctx.beginPath();
      ctx.ellipse(132, 546, 24, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(118, 520, 28, 25, [3, 3, 9, 9]);
      ctx.fill();
      ctx.stroke();
    },
  };
}

function drawParkOrFallbackSet2D(
  ctx: CanvasRenderingContext2D,
  theme: string,
  sceneId: string,
  isClockScene: boolean
): void {
  if (theme.includes('park') || theme.includes('outdoor') || sceneId === 'l2-conv-2') {
    const sky = ctx.createLinearGradient(0, 0, 0, 540);
    sky.addColorStop(0, '#bfd9ec');
    sky.addColorStop(1, '#e4eff6');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, STAGE_W, 560);

    // Rolling lawn & path
    ctx.fillStyle = '#6f9664';
    ctx.fillRect(0, 545, STAGE_W, 215);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, 545);
    ctx.lineTo(STAGE_W, 545);
    ctx.stroke();

    // Stylized cartoon park trees
    for (const [tx, ty, tr] of [
      [190, 320, 108],
      [625, 295, 118],
      [1135, 315, 105],
    ] as const) {
      ctx.fillStyle = '#7d5638';
      ctx.fillRect(tx - 16, ty + 40, 32, 210);
      ctx.strokeRect(tx - 16, ty + 40, 32, 210);

      ctx.beginPath();
      ctx.arc(tx, ty, tr, 0, Math.PI * 2);
      ctx.fillStyle = '#4e7745';
      ctx.fill();
      ctx.stroke();
    }

    // Wooden water-station table & blue water cooler on left
    ctx.fillStyle = '#c9a97e';
    ctx.fillRect(150, 495, 195, 16);
    ctx.strokeRect(150, 495, 195, 16);
    ctx.fillRect(168, 511, 14, 130);
    ctx.strokeRect(168, 511, 14, 130);
    ctx.fillRect(314, 511, 14, 130);
    ctx.strokeRect(314, 511, 14, 130);

    ctx.fillStyle = '#4c78a8';
    ctx.beginPath();
    ctx.roundRect(210, 405, 74, 90, 6);
    ctx.fill();
    ctx.stroke();
    return;
  }

  // Clean warm apartment / office interior fallback (with `2:45` wall clock on `l15-conv-1`!)
  ctx.fillStyle = '#e5dccb';
  ctx.fillRect(0, 0, STAGE_W, 650);
  ctx.fillStyle = '#7b5438';
  ctx.fillRect(0, 650, STAGE_W, 110);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 650);
  ctx.lineTo(STAGE_W, 650);
  ctx.stroke();

  // Apartment front door
  ctx.fillStyle = '#6d4c35';
  ctx.fillRect(240, 88, 330, 562);
  ctx.strokeRect(240, 88, 330, 562);

  if (isClockScene) {
    // Readable `2:45` ("quarter to three") wall clock!
    const cx = 755;
    const cy = 225;
    ctx.beginPath();
    ctx.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx.fillStyle = '#d1a756';
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 47, 0, Math.PI * 2);
    ctx.fillStyle = '#fcfaf2';
    ctx.fill();
    ctx.stroke();
    // Hour hand near 2:45 (~2.75 -> -8deg from 3 o'clock) & minute hand at 9 o'clock!
    ctx.lineWidth = 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 26, cy - 4);
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - 37, cy);
    ctx.stroke();
  }
}

export const Toon2DStage: React.FC<Stage3DWorldProps> = (props) => {
  const { blockId, onReadyChange } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const latestPropsRef = useRef<Stage3DWorldProps>(props);
  latestPropsRef.current = props;

  const [alignments, setAlignments] = useState<Record<string, TurnAlignmentSpec>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setReady(false);

    const finishReady = (turnsMap: Record<string, TurnAlignmentSpec>) => {
      if (cancelled) return;
      setAlignments(turnsMap);
      setReady(true);
      onReadyChange?.(true);
    };

    if (!blockId) {
      finishReady({});
      return;
    }

    fetch(`${STUDIO_BASE}${blockId}/shotpack.json`)
      .then((r) => (r.ok ? (r.json() as Promise<PartialShotPack>) : { turns: {} }))
      .then((data) => finishReady(data.turns ?? {}))
      .catch(() => finishReady({}));

    return () => {
      cancelled = true;
    };
  }, [blockId]);

  useEffect(() => {
    if (!ready) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      props.onLoadError?.();
      return;
    }

    let cw = 1;
    let ch = 1;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    let lastAnchorSig = '';

    const resize = () => {
      const rect = container.getBoundingClientRect();
      cw = Math.max(1, Math.round(rect.width));
      ch = Math.max(1, Math.round(rect.height));
      dpr = Math.min(2, window.devicePixelRatio || 1);
      const pw = Math.round(cw * dpr);
      const ph = Math.round(ch * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
    };

    const emitAnchors = (
      actorBounds: Array<{ desc: Stage3DActorDescriptor; b: ComputedPuppetScreenBounds }>,
      camZoom: number,
      camFocusX: number,
      camFocusY: number,
      viewScale: number,
      viewOffsetX: number,
      viewOffsetY: number,
      isMobilePortrait: boolean
    ) => {
      const cb = latestPropsRef.current.onActorAnchors;
      if (!cb) return;

      const projected: Array<{
        desc: Stage3DActorDescriptor;
        headXPct: number;
        headTopYPct: number;
        footXPct: number;
      }> = [];

      for (const { desc, b } of actorBounds) {
        // Transform world `(STAGE_W x STAGE_H)` through camera `(camZoom, camFocusX, camFocusY)` -> viewport
        const camX = (b.headCenterX - camFocusX) * camZoom + STAGE_W * 0.5;
        const camTopY = (b.headTopY - camFocusY) * camZoom + STAGE_H * 0.5;
        const camFootX = (b.footX - camFocusX) * camZoom + STAGE_W * 0.5;

        const sxHead = camX * viewScale + viewOffsetX;
        const syHead = camTopY * viewScale + viewOffsetY;
        const sxFoot = camFootX * viewScale + viewOffsetX;

        const headXPct = Math.max(8, Math.min(92, (sxHead / cw) * 100));
        const headTopYPct = Math.max(4, Math.min(86, (syHead / ch) * 100));
        const footXPct = Math.max(10, Math.min(90, (sxFoot / cw) * 100));
        projected.push({ desc, headXPct, headTopYPct, footXPct });
      }

      const out: Record<string, ActorScreenAnchor3D> = {};
      let sig = '';

      for (const item of projected) {
        let bubbleXPct: number;
        let bubbleBottomPct: number;
        let bubbleTailXPct: number;

        if (isMobilePortrait) {
          bubbleXPct = Math.max(14, Math.min(86, item.headXPct));
          bubbleBottomPct = Math.max(66, Math.min(74, 100 - item.headTopYPct + 2.4));
          bubbleTailXPct = bubbleXPct;
        } else if (item.headTopYPct >= 16.0) {
          bubbleXPct = Math.max(14, Math.min(86, item.headXPct));
          bubbleBottomPct = Math.max(62, Math.min(85, 100 - item.headTopYPct + 2.5));
          bubbleTailXPct = bubbleXPct;
        } else {
          // 1D face-corridor placement beside tall standing speakers
          const tallHeads = projected
            .filter((p) => p.headTopYPct < 22)
            .map((p) => [p.headXPct - 9.5, p.headXPct + 9.5] as const);
          let bestX = item.headXPct < 50 ? 8 : 92;
          let bestCost = Number.POSITIVE_INFINITY;
          for (let candX = 6; candX <= 94; candX += 1) {
            const bL = 0.74 * candX;
            const bR = bL + 26;
            let overlap = 0;
            for (const [hL, hR] of tallHeads) {
              overlap += Math.max(0, Math.min(bR, hR) - Math.max(bL, hL)) * 100;
            }
            const cost = overlap + Math.abs(candX - item.headXPct) * 0.35;
            if (cost < bestCost) {
              bestCost = cost;
              bestX = candX;
            }
          }
          bubbleXPct = bestX;
          bubbleBottomPct = 76.5;
          bubbleTailXPct = bestX < item.headXPct - 10 ? 84 : bestX > item.headXPct + 10 ? 16 : bestX;
        }

        out[item.desc.key] = {
          headXPct: item.headXPct,
          headTopYPct: item.headTopYPct,
          footXPct: item.footXPct,
          bubbleXPct,
          bubbleBottomPct,
          bubbleTailXPct,
        };
        sig += `${item.desc.key}:${item.headXPct.toFixed(0)},${item.headTopYPct.toFixed(0)},${bubbleXPct.toFixed(0)}|`;
      }

      if (sig && sig !== lastAnchorSig) {
        lastAnchorSig = sig;
        cb(out);
      }
    };

    const paint = (nowMs: number) => {
      const state = latestPropsRef.current;
      const nowSec = nowMs * 0.001;
      const sceneId = state.blockId || '';
      const turnId = state.activeTurnKey.split(':').at(-1) ?? '';
      const turnAlign = alignments[turnId];
      const estDur =
        turnAlign?.durationSec ??
        Math.max(1.4, state.activeSpokenText.trim().split(/\s+/).length * 0.37 + 0.45);

      const liveSync = getLiveSpeechSync(false);
      const isMatchingClip =
        state.isSpeechActive &&
        liveSync.isSpeaking &&
        (!liveSync.recordingId || liveSync.recordingId === turnId);

      let tSec = 0;
      if (isMatchingClip && typeof liveSync.currentTimeSec === 'number') {
        tSec = liveSync.currentTimeSec;
      } else if (state.isSpeechActive && state.turnProgressRef) {
        tSec = state.turnProgressRef.current * estDur;
      } else if (
        !state.isSpeechActive &&
        state.turnProgressRef &&
        state.turnProgressRef.current > 0.01 &&
        state.turnProgressRef.current < 0.99
      ) {
        tSec = state.turnProgressRef.current * estDur;
      }

      // Responsive desktop / mobile portrait framing
      const isMobilePortrait = cw < 640 && cw / ch < 1.35;
      let viewScale: number;
      let dispW: number;
      let dispH: number;
      let viewOffsetX: number;
      let viewOffsetY: number;

      if (isMobilePortrait) {
        dispH = Math.round(Math.min(ch * 0.72, cw / 1.44));
        viewScale = dispH / STAGE_H;
        dispW = STAGE_W * viewScale;
        viewOffsetX = (cw - dispW) * 0.5;
        viewOffsetY = ch - dispH;
      } else {
        viewScale = Math.max(cw / STAGE_W, ch / STAGE_H);
        dispW = STAGE_W * viewScale;
        dispH = STAGE_H * viewScale;
        viewOffsetX = (cw - dispW) * 0.5;
        viewOffsetY = dispH > ch ? 0 : (ch - dispH) * 0.5;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = sceneId === 'l1-conv-1' ? '#d8cebd' : '#cfc2ae';
      ctx.fillRect(0, 0, cw, ch);

      const allActors = [...state.leftActors, ...state.rightActors];
      const activeSpeakerWho = allActors.find((a) => a.isCurrentSpeaker)?.who ?? '';
      const activeSpeech = state.isSpeechActive
        ? sampleForcedViseme(turnAlign, state.activeSpokenText, tSec, estDur)
        : { viseme: 'sil' as ToonViseme, energy: 0 };

      // -----------------------------------------------------------------------
      // Motivated Multi-Camera 2D Director (`camZoom`, `camFocusX`, `camFocusY`)
      // -----------------------------------------------------------------------
      let camZoom = 1.04;
      let camFocusX = STAGE_W * 0.5;
      let camFocusY = STAGE_H * 0.5;

      if (sceneId === 'l1-conv-1') {
        if (turnId.endsWith('t1')) {
          camZoom = 1.0;
          camFocusX = 672;
          camFocusY = 378;
        } else if (turnId.endsWith('t3')) {
          camZoom = 1.36;
          camFocusX = 640;
          camFocusY = 328;
        } else {
          camZoom = 1.28;
          camFocusX = 672;
          camFocusY = 335;
        }
      } else if (sceneId === 'l1-conv-2') {
        if (turnId.endsWith('t1')) {
          camZoom = 1.0;
          camFocusX = 672;
          camFocusY = 378;
        } else if (turnId.endsWith('t2')) {
          camZoom = 1.34;
          camFocusX = 665;
          camFocusY = 335;
        } else if (turnId.endsWith('t3')) {
          camZoom = 1.38;
          camFocusX = 615;
          camFocusY = 330;
        } else {
          camZoom = 1.28;
          camFocusX = 655;
          camFocusY = 338;
        }
      } else if (allActors.length <= 2) {
        camZoom = 1.18;
        camFocusX = STAGE_W * 0.5;
        camFocusY = 352;
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, viewOffsetY, cw, dispH);
      ctx.clip();

      ctx.translate(viewOffsetX, viewOffsetY);
      ctx.scale(viewScale, viewScale);

      // Apply 2D Virtual Camera Transform
      ctx.translate(STAGE_W * 0.5, STAGE_H * 0.5);
      ctx.scale(camZoom, camZoom);
      ctx.translate(-camFocusX, -camFocusY);

      const boundsOut: Array<{ desc: Stage3DActorDescriptor; b: ComputedPuppetScreenBounds }> = [];

      // =======================================================================
      // SCENE A: `l1-conv-1` — Morning in the Apartment Elevator
      // =======================================================================
      if (sceneId === 'l1-conv-1') {
        const isTurn1 = turnId.endsWith('t1') || !turnId;
        const doorOpen = isTurn1 && state.isSpeechActive ? smoothstep(0.0, 0.72, tSec) * 0.72 + 0.28 : 1.0;
        const elev = drawElevatorSet2D(ctx, doorOpen);

        for (const desc of allActors) {
          const design = resolveToonCharacterDesign(desc.who, desc.avatar);
          const isNeighbor = design.id === 'neighbor' || desc.side === 'left';
          const isSpk = state.isSpeechActive && desc.who === activeSpeakerWho;
          const phraseStep = Math.floor(tSec * 2.8);
          const gestAmt = isSpk
            ? activeSpeech.energy > 0.45 && phraseStep % 3 !== 0
              ? 0.85
              : 0.48
            : 0.0;

          const pose: ToonPuppetPoseState = {
            x: isNeighbor ? 565 : 778,
            y: 650,
            scale: 1.0,
            bodyFacing: isNeighbor ? 1 : -1,
            headYaw: isNeighbor ? 0.68 : -0.72,
            headTiltRad: isSpk ? Math.sin(tSec * 5.2) * 0.025 : 0.015,
            torsoLeanRad: isSpk ? 0.035 : 0.015,
            posture: 'standing',
            walkPhase: 0,
            viseme: isSpk ? activeSpeech.viseme : 'sil',
            jawEnergy: isSpk ? activeSpeech.energy : 0,
            smile: isNeighbor ? (isSpk ? 0.45 : 0.38) : (isSpk ? 0.65 : 0.52),
            browLift: isSpk ? 0.25 + activeSpeech.energy * 0.25 : 0.12,
            blink: sampleBlinkAmount(nowSec, desc.who),
            gazeX: isNeighbor ? 0.55 : -0.55,
            gazeY: isNeighbor ? 0.10 : -0.10,
            gestureAmount: gestAmt,
            gestureHand: isNeighbor ? 'far' : 'near',
            gesturePose: 'open_palm_talk',
            holdingBriefcase: isNeighbor,
            breathSec: nowSec + (isNeighbor ? 0 : 1.3),
          };

          const b = drawToonCharacter2D(ctx, design, pose);
          boundsOut.push({ desc, b });
        }

        elev.drawForegroundDoors();
      }
      // =======================================================================
      // SCENE B: `l1-conv-2` — Running Into Emma at the Café
      // =======================================================================
      else if (sceneId === 'l1-conv-2') {
        const isEntranceTurn = turnId.endsWith('t1');
        // When idle on Turn 1 before Play, show Emma midway through the open doorway waving;
        // during active playback, animate her full walk-in from doorway (`300 -> 495`)!
        const walkProgress = isEntranceTurn
          ? state.isSpeechActive
            ? smoothstep(0.0, 1.45, tSec)
            : tSec > 0.05
              ? smoothstep(0.0, 1.45, tSec)
              : 0.35
          : 1.0;

        const cafe = drawCafeSet2D(ctx, nowSec, walkProgress);

        // 1. Background Ambient Life: Barista working behind the espresso counter!
        drawToonCharacter2D(ctx, TOON2D_CAST.barista!, {
          x: 1038,
          y: 646,
          scale: 0.94,
          bodyFacing: 1,
          headYaw: 0.55 + Math.sin(nowSec * 1.1) * 0.14,
          headTiltRad: 0.04,
          torsoLeanRad: 0.06,
          posture: 'barista',
          walkPhase: 0,
          viseme: 'sil',
          jawEnergy: 0,
          smile: 0.36,
          browLift: 0.05,
          blink: sampleBlinkAmount(nowSec, 'Barista'),
          gazeX: 0.45,
          gazeY: 0.25,
          gestureAmount: 0.3,
          gestureHand: 'near',
          gesturePose: 'cup_hold',
          breathSec: nowSec,
        });

        // 2. Foreground Espresso Counter & Bistro Table (occludes Barista's lower body!)
        cafe.drawForegroundCounterAndTable();

        // 3. Hero Cast: Emma (entering door -> queue) & Sakura (reacting causally to Emma's voice!)
        for (const desc of allActors) {
          const design = resolveToonCharacterDesign(desc.who, desc.avatar);
          const isEmma = design.id === 'emma' || desc.side === 'left';
          const isSpk = state.isSpeechActive && desc.who === activeSpeakerWho;

          if (isEmma) {
            const emmaX = 305 + walkProgress * 195;
            const isWalkingNow = isEntranceTurn && state.isSpeechActive && walkProgress < 0.96;
            const isWaving = isEntranceTurn && (!state.isSpeechActive || tSec < 1.85);
            const phraseStep = Math.floor(tSec * 2.9);
            const gestAmt = isWaving
              ? 0.92
              : isSpk
                ? activeSpeech.energy > 0.42 && phraseStep % 3 !== 0
                  ? 0.85
                  : 0.50
                : 0.0;

            const b = drawToonCharacter2D(ctx, design, {
              x: emmaX,
              y: 648,
              scale: 1.0,
              bodyFacing: 1,
              headYaw: 0.72,
              headTiltRad: isSpk ? Math.sin(tSec * 5.4) * 0.03 : 0.02,
              torsoLeanRad: isWalkingNow ? 0.06 : 0.03,
              posture: isWalkingNow ? 'walking' : 'standing',
              walkPhase: tSec * 8.4,
              viseme: isSpk ? activeSpeech.viseme : 'sil',
              jawEnergy: isSpk ? activeSpeech.energy : 0,
              smile: isWaving || isSpk ? 0.78 : 0.58,
              browLift: isWaving ? 0.55 : isSpk ? 0.32 : 0.16,
              blink: sampleBlinkAmount(nowSec, desc.who),
              gazeX: 0.62,
              gazeY: 0.04,
              gestureAmount: gestAmt,
              gestureHand: isWalkingNow ? 'far' : 'near',
              gesturePose: isWaving ? 'wave_hi' : phraseStep % 2 === 0 ? 'open_palm_talk' : 'point_casual',
              waveWagRad: isWaving && state.isSpeechActive ? Math.sin(tSec * 12) * 0.24 : 0.12,
              breathSec: nowSec + 0.7,
            });
            boundsOut.push({ desc, b });
          } else {
            // Sakura: Initially waiting facing counter (`+1`), turns head then shoulders `160 ms` after Emma calls out!
            const reactT = isEntranceTurn
              ? state.isSpeechActive
                ? smoothstep(0.16, 0.88, tSec)
                : 1.0
              : 1.0;
            const sakuraFacing: 1 | -1 = reactT > 0.45 ? -1 : 1;
            const sakuraHeadYaw = 0.62 * (1 - reactT) + -0.76 * reactT;
            const phraseStep = Math.floor(tSec * 2.8);
            const gestAmt = isSpk
              ? activeSpeech.energy > 0.42 && phraseStep % 3 !== 0
                ? 0.82
                : 0.48
              : 0.0;

            const b = drawToonCharacter2D(ctx, design, {
              x: 808,
              y: 648,
              scale: 1.0,
              bodyFacing: sakuraFacing,
              headYaw: sakuraHeadYaw,
              headTiltRad: isSpk ? Math.sin(tSec * 5.0) * 0.025 : -0.015,
              torsoLeanRad: 0.025,
              posture: 'standing',
              walkPhase: 0,
              viseme: isSpk ? activeSpeech.viseme : 'sil',
              jawEnergy: isSpk ? activeSpeech.energy : 0,
              smile: reactT > 0.4 ? (isSpk ? 0.74 : 0.62) : 0.30,
              browLift: isEntranceTurn && reactT > 0.2 && reactT < 0.95 ? 0.58 : isSpk ? 0.30 : 0.14,
              blink: sampleBlinkAmount(nowSec, desc.who),
              gazeX: reactT > 0.2 ? -0.60 : 0.45,
              gazeY: -0.03,
              gestureAmount: gestAmt,
              gestureHand: 'near',
              gesturePose: 'open_palm_talk',
              breathSec: nowSec + 1.9,
            });
            boundsOut.push({ desc, b });
          }
        }
      }
      // =======================================================================
      // GENERAL 2- OR 3-ACTOR SCENE STAGING (`l2-conv-2`, `l5-conv-1`, `l15-conv-1`, etc.)
      // =======================================================================
      else {
        const isCafeScene = state.backdropTheme === 'cafe' || sceneId === 'l5-conv-1';
        const cafeSet = isCafeScene ? drawCafeSet2D(ctx, nowSec, 1.0) : null;
        if (!cafeSet) {
          drawParkOrFallbackSet2D(ctx, state.backdropTheme, sceneId, sceneId === 'l15-conv-1');
        } else {
          cafeSet.drawForegroundCounterAndTable();
        }

        const n = Math.max(1, allActors.length);
        const slotXs = n === 3 ? [410, 665, 925] : [515, 825];
        const spkIdx = Math.max(0, allActors.findIndex((a) => a.who === activeSpeakerWho));

        allActors.forEach((desc, idx) => {
          const design = resolveToonCharacterDesign(desc.who, desc.avatar);
          const ax = slotXs[Math.min(slotXs.length - 1, idx)]!;
          const targetX = slotXs[Math.min(slotXs.length - 1, spkIdx === idx ? (idx === 0 ? 1 : 0) : spkIdx)]!;
          const lookRight = targetX >= ax;
          const isSpk = state.isSpeechActive && desc.who === activeSpeakerWho;
          const isSeatedActor = desc.pose === 'sit' || (sceneId === 'l5-conv-1' && idx === 0);
          const phraseStep = Math.floor(tSec * 2.8);

          const b = drawToonCharacter2D(ctx, design, {
            x: ax,
            y: 648,
            scale: 1.0,
            bodyFacing: lookRight ? 1 : -1,
            headYaw: lookRight ? 0.68 : -0.68,
            headTiltRad: isSpk ? Math.sin(tSec * 5.1) * 0.025 : 0.01,
            torsoLeanRad: 0.025,
            posture: isSeatedActor ? 'seated' : 'standing',
            walkPhase: 0,
            viseme: isSpk ? activeSpeech.viseme : 'sil',
            jawEnergy: isSpk ? activeSpeech.energy : 0,
            smile: isSpk ? 0.62 : 0.48,
            browLift: isSpk ? 0.28 : 0.10,
            blink: sampleBlinkAmount(nowSec, desc.who),
            gazeX: lookRight ? 0.55 : -0.55,
            gazeY: 0,
            gestureAmount: isSpk ? (activeSpeech.energy > 0.44 && phraseStep % 3 !== 0 ? 0.82 : 0.48) : 0,
            gestureHand: 'near',
            gesturePose: phraseStep % 2 === 0 ? 'open_palm_talk' : 'point_casual',
            breathSec: nowSec + idx * 1.1,
          });
          boundsOut.push({ desc, b });
        });
      }

      ctx.restore();

      emitAnchors(
        boundsOut,
        camZoom,
        camFocusX,
        camFocusY,
        viewScale,
        viewOffsetX,
        viewOffsetY,
        isMobilePortrait
      );
    };

    resize();
    paint(performance.now());

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resize();
            paint(performance.now());
          })
        : null;
    ro?.observe(container);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              visible = Boolean(entry?.isIntersecting);
            },
            { rootMargin: '220px 0px' }
          )
        : null;
    io?.observe(container);

    const tick = (nowMs: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      paint(nowMs);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
    };
  }, [ready, alignments]);

  return (
    <div
      ref={containerRef}
      className={`pia-stage3d-mount pia-studio-shotpack pia-toon2d-stage${ready ? ' is-ready' : ''}`}
      data-toon2d-stage={blockId ?? 'scene'}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="pia-stage3d-canvas" />
    </div>
  );
};

export default Toon2DStage;
