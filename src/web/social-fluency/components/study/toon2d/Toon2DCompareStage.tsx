import React, { useEffect, useRef, useState } from 'react';
import { getLiveSpeechSync } from '../../../lib/speech';
import type {
  ActorScreenAnchor3D,
  Stage3DActorDescriptor,
  Stage3DWorldProps,
} from '../stage3d/Stage3DWorld';
import type { ToonViseme } from './toon2dPuppetRig';
import {
  DUAL_STYLE_CAST,
  computeSnappyActingModulation,
  drawDualStyleCharacter2D,
  drawTedCafeBistroChair,
  drawTedCafeBistroTableAndCups,
  resolveDualCharacterSpec,
  sampleSnappyBlink,
  snappyTransition,
  type Artico2DVisualStyle,
  type DualActorBounds,
  type DualActorPose,
} from './toon2dDualStyleRig';

export type CompareViewMode = 'split' | 'rick-morty' | 'ted-spolitak';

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

const BASE_URL = import.meta.env?.BASE_URL ?? '/';
const STUDIO_BASE = `${BASE_URL}little-prince-studio/`;
const COMPARE_BG_BASE = `${BASE_URL}toon2d-compare/`;

const STAGE_W = 1344;
const STAGE_H = 756;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(1e-5, edge1 - edge0)));
  return t * t * (3 - 2 * t);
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
    const eIdx = Math.max(
      0,
      Math.min((turnAlign.energy48Hz?.length ?? 1) - 1, Math.round(tSec * 48))
    );
    const rawE = turnAlign.energy48Hz?.[eIdx] ?? kf.jaw ?? 0.5;
    return { viseme: kf.viseme || 'sil', energy: Math.max(0.25, rawE) };
  }

  const clean = spokenText.trim();
  if (!clean || tSec <= 0.04 || tSec >= fallbackDurationSec - 0.06) {
    return { viseme: 'sil', energy: 0 };
  }
  const u = Math.max(0, Math.min(0.999, tSec / Math.max(0.4, fallbackDurationSec)));
  const idx = Math.floor(u * clean.length);
  const two = clean.slice(idx, idx + 2).toLowerCase();
  const ch = (clean[idx] ?? ' ').toLowerCase();

  if (' ,.!?'.includes(ch)) return { viseme: 'sil', energy: 0.1 };
  if (two === 'th') return { viseme: 'TH', energy: 0.45 };
  if (two === 'sh' || two === 'ch') return { viseme: 'CH', energy: 0.52 };
  if (two === 'oo' || ch === 'w' || ch === 'u') return { viseme: 'OO', energy: 0.55 };
  if ('mbp'.includes(ch)) return { viseme: 'PP', energy: 0.22 };
  if ('fv'.includes(ch)) return { viseme: 'FF', energy: 0.36 };
  if ('sztdnl'.includes(ch)) return { viseme: 'DD', energy: 0.48 };
  if (ch === 'o') return { viseme: 'OH', energy: 0.72 };
  if (ch === 'a') return { viseme: 'AA', energy: 0.82 };
  if ('eiy'.includes(ch)) return { viseme: 'EH', energy: 0.65 };
  return { viseme: 'DD', energy: 0.42 };
}

// ---------------------------------------------------------------------------
// Image Cache + Cached Cold-Press Watercolor Paper Vignette Generator
// ---------------------------------------------------------------------------

const bgImageCache = new Map<string, HTMLImageElement>();

function loadCachedImage(url: string, onLoad?: () => void): HTMLImageElement | null {
  if (typeof Image === 'undefined') return null;
  const existing = bgImageCache.get(url);
  if (existing) return existing.complete && existing.naturalWidth > 0 ? existing : null;
  const img = new Image();
  img.decoding = 'async';
  if (onLoad) img.onload = onLoad;
  img.src = url;
  bgImageCache.set(url, img);
  return null;
}

const matteGrainCache = new Map<string, HTMLCanvasElement>();

/**
 * Authentic Denys Spolitak TED-Ed background field (matched to all 11 reference frames):
 * Full-bleed edge-to-edge muted solid matte color + whisper-subtle (~3.8%) uniform fine
 * grain + gentle ~9% darker outer vignette (ZERO white paper margins, ZERO watercolor blobs!).
 */
function getTedSubtleMatteField(
  themeKey: 'elevator' | 'cafe' | 'park' | 'office'
): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  const hit = matteGrainCache.get(themeKey);
  if (hit) return hit;

  const c = document.createElement('canvas');
  c.width = 672;
  c.height = 378;
  const g = c.getContext('2d');
  if (!g) return null;

  const palette: Record<typeof themeKey, { center: string; edge: string }> = {
    elevator: { center: '#b3a0a5', edge: '#98868b' }, // Dusty mauve-taupe (Image 1 kitchen)
    cafe: { center: '#ead3ba', edge: '#d5b797' },     // Warm toasted sand (Image 3 & 6)
    park: { center: '#9cb292', edge: '#819877' },     // Muted sage-olive (Image 5 & 9)
    office: { center: '#b8b0a9', edge: '#9d958e' },   // Warm stone-taupe (Image 10 chef wall)
  };
  const pal = palette[themeKey];

  const vg = g.createRadialGradient(
    c.width * 0.5,
    c.height * 0.48,
    c.width * 0.14,
    c.width * 0.5,
    c.height * 0.5,
    c.width * 0.74
  );
  vg.addColorStop(0, pal.center);
  vg.addColorStop(1, pal.edge);
  g.fillStyle = vg;
  g.fillRect(0, 0, c.width, c.height);

  // Whisper-subtle uniform fine paper grain (~3.8%, barely perceptible)
  const imgData = g.getImageData(0, 0, c.width, c.height);
  const d = imgData.data;
  let seed = 4242;
  for (let i = 0; i < d.length; i += 4) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const grain = ((seed >>> 24) - 128) * 0.055;
    d[i] = Math.max(0, Math.min(255, d[i]! + grain));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1]! + grain));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2]! + grain));
  }
  g.putImageData(imgData, 0, 0);

  matteGrainCache.set(themeKey, c);
  return c;
}

function drawBrokenInkHorizon(
  ctx: CanvasRenderingContext2D,
  y: number,
  segments: ReadonlyArray<[number, number]>
): void {
  ctx.save();
  ctx.strokeStyle = '#2b2623';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (const [x0, x1] of segments) {
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
  }
  ctx.stroke();

  // Tiny Denys Spolitak ground pebble/crumb dashes below horizon (Images 3, 6, 10!)
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (const [x0, x1] of segments) {
    const mid = (x0 + x1) * 0.5;
    ctx.moveTo(x0 + 18, y + 12);
    ctx.lineTo(x0 + 27, y + 12);
    ctx.moveTo(mid - 4, y + 18);
    ctx.lineTo(mid + 3, y + 18);
    ctx.moveTo(x1 - 24, y + 9);
    ctx.lineTo(x1 - 18, y + 9);
  }
  ctx.stroke();
  ctx.restore();
}

function drawTedElevatorSet(ctx: CanvasRenderingContext2D, floorY: number): void {
  const plate = getTedSubtleMatteField('elevator');
  if (plate) ctx.drawImage(plate, 0, 0, STAGE_W, STAGE_H);
  else {
    ctx.fillStyle = '#ad9b9f';
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }

  // 1. Faint monochromatic background wall tile grid + diagonal tile sheen (exact Image 1 craft!)
  ctx.save();
  ctx.strokeStyle = 'rgba(66, 54, 58, 0.24)';
  ctx.lineWidth = 1.4;
  const tileSize = 86;
  const wallTop = 128;
  for (let r = 0; r < 6; r++) {
    const ty = wallTop + r * tileSize;
    if (ty >= floorY) break;
    for (let c = 1; c < 15; c++) {
      const tx = c * tileSize;
      if (tx > 370 && tx < 910) continue; // Behind elevator cab
      ctx.strokeRect(tx, ty, tileSize - 3, Math.min(tileSize - 3, floorY - ty));
      // Subtle pale tile diagonal highlight stroke
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 250, 246, 0.14)';
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(tx + 24, ty + 52);
      ctx.lineTo(tx + 48, ty + 28);
      ctx.stroke();
      ctx.restore();
    }
  }
  ctx.restore();

  // 2. Crisp Charcoal-Inked Flat-Colored Elevator Cab (`#2b2623` ink + 2.4px white inner rim!)
  const cabX = 398;
  const cabW = 548;
  const cabTop = 94;
  const INK = '#2b2623';

  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Outer painted steel-blue elevator frame (palette nod to Image 1's steel-blue fridge!)
  ctx.fillStyle = '#7e96a6';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(cabX - 30, cabTop - 24, cabW + 60, floorY - (cabTop - 24), [6, 6, 0, 0]);
  ctx.fill();
  ctx.stroke();

  // 2.4px pale white inner rim highlight along outer elevator frame
  ctx.strokeStyle = 'rgba(255, 253, 248, 0.65)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cabX - 26, floorY - 4);
  ctx.lineTo(cabX - 26, cabTop - 19);
  ctx.lineTo(cabX + cabW + 25, cabTop - 19);
  ctx.stroke();

  // Interior warm cream upper cab wall + walnut wood lower wainscot
  ctx.fillStyle = '#efe2cd';
  ctx.fillRect(cabX, cabTop, cabW, floorY - cabTop);

  // Subtle vertical back panel seams
  ctx.strokeStyle = 'rgba(72, 58, 46, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cabX + 182, cabTop + 14);
  ctx.lineTo(cabX + 182, floorY - 210);
  ctx.moveTo(cabX + 366, cabTop + 14);
  ctx.lineTo(cabX + 366, floorY - 210);
  ctx.stroke();

  // Lower warm wood wainscot + brass handrail
  const wainTop = floorY - 210;
  ctx.fillStyle = '#9a7252';
  ctx.fillRect(cabX, wainTop, cabW, 210);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.0;
  ctx.strokeRect(cabX, wainTop, cabW, 210);

  // Brushed brass handrail across back wall
  ctx.fillStyle = '#d9b162';
  ctx.beginPath();
  ctx.roundRect(cabX + 24, wainTop - 22, cabW - 48, 12, 6);
  ctx.fill();
  ctx.stroke();

  // Left & Right open sliding steel-blue door edges
  ctx.fillStyle = '#688090';
  ctx.fillRect(cabX, cabTop, 28, floorY - cabTop);
  ctx.strokeRect(cabX, cabTop, 28, floorY - cabTop);
  ctx.fillRect(cabX + cabW - 28, cabTop, 28, floorY - cabTop);
  ctx.strokeRect(cabX + cabW - 28, cabTop, 28, floorY - cabTop);

  // Inner cab border stroke
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.strokeRect(cabX, cabTop, cabW, floorY - cabTop);

  // Top center floor indicator badge ("4")
  ctx.fillStyle = '#3b3533';
  ctx.beginPath();
  ctx.roundRect(STAGE_W * 0.5 - 32, cabTop - 56, 64, 26, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f4b956';
  ctx.font = '700 15px "Hanken Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('4', STAGE_W * 0.5, cabTop - 42);

  // Right jamb call button plate
  ctx.fillStyle = '#d9ccb8';
  ctx.beginPath();
  ctx.roundRect(cabX + cabW + 46, 360, 26, 64, 4);
  ctx.fill();
  ctx.stroke();
  for (const by of [380, 404]) {
    ctx.beginPath();
    ctx.arc(cabX + cabW + 59, by, 5.2, 0, Math.PI * 2);
    ctx.fillStyle = by === 380 ? '#f5c265' : '#f5efe4';
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();

  drawBrokenInkHorizon(ctx, floorY, [
    [120, 355],
    [368, 982],
    [1002, 1225],
  ]);
}

function drawTedCafeSet(ctx: CanvasRenderingContext2D, floorY: number, nowSec: number): void {
  const plate = getTedSubtleMatteField('cafe');
  if (plate) ctx.drawImage(plate, 0, 0, STAGE_W, STAGE_H);
  else {
    ctx.fillStyle = '#e7cfb6';
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }

  const INK = '#2b2623';

  // 1. Faint ~22% opacity background wall line-art sketches (exact Image 10 chef-wall technique!)
  ctx.save();
  ctx.strokeStyle = 'rgba(78, 62, 48, 0.22)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Faint café paned window & arched door outline on left background wall
  ctx.beginPath();
  ctx.roundRect(86, 130, 148, floorY - 130, [6, 6, 0, 0]);
  ctx.moveTo(86, 330);
  ctx.lineTo(234, 330);
  ctx.moveTo(160, 130);
  ctx.lineTo(160, 330);
  ctx.stroke();

  ctx.strokeRect(262, 146, 210, 240);
  ctx.beginPath();
  ctx.moveTo(332, 146);
  ctx.lineTo(332, 386);
  ctx.moveTo(402, 146);
  ctx.lineTo(402, 386);
  ctx.moveTo(262, 266);
  ctx.lineTo(472, 266);
  ctx.stroke();

  // Faint chalkboard menu frames & hanging coffee-pot / cup sketches on upper-right wall
  for (const mx of [855, 1015]) {
    ctx.beginPath();
    ctx.roundRect(mx, 136, 128, 162, 5);
    for (let row = 0; row < 5; row++) {
      ctx.moveTo(mx + 20, 174 + row * 24);
      ctx.lineTo(mx + 82, 174 + row * 24);
      ctx.moveTo(mx + 96, 174 + row * 24);
      ctx.lineTo(mx + 108, 174 + row * 24);
    }
    ctx.stroke();
  }
  ctx.restore();

  // 2. Crisp Charcoal-Inked Hanging Brass Pendant Lamp + Subtle Warm Glow Cone
  const lampX = 646;
  const glow = ctx.createRadialGradient(lampX, 176, 14, lampX, 340, 290);
  glow.addColorStop(0, 'rgba(255, 248, 224, 0.42)');
  glow.addColorStop(1, 'rgba(255, 248, 224, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.moveTo(lampX - 42, 174);
  ctx.lineTo(lampX + 42, 174);
  ctx.lineTo(lampX + 250, floorY);
  ctx.lineTo(lampX - 250, floorY);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(lampX, 0);
  ctx.lineTo(lampX, 132);
  ctx.stroke();

  // Brass lamp shade + bulb + white inner rim highlight
  ctx.fillStyle = '#cfa354';
  ctx.beginPath();
  ctx.moveTo(lampX - 12, 132);
  ctx.lineTo(lampX + 12, 132);
  ctx.quadraticCurveTo(lampX + 46, 148, lampX + 52, 174);
  ctx.lineTo(lampX - 52, 174);
  ctx.quadraticCurveTo(lampX - 46, 148, lampX - 12, 132);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 253, 246, 0.72)';
  ctx.lineWidth = 2.3;
  ctx.beginPath();
  ctx.moveTo(lampX - 10, 136);
  ctx.quadraticCurveTo(lampX - 40, 150, lampX - 45, 170);
  ctx.stroke();

  ctx.fillStyle = '#fff9e2';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(lampX, 176, 10, 0, Math.PI, false);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // 3. Crisp Charcoal-Inked Right Espresso & Pastry Counter (`x = 965..1285`)
  const cx = 968;
  const cw = 306;
  const cy = floorY - 196;
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.1;

  // Counter body + recessed wood panels + 2.4px white inner rim
  ctx.fillStyle = '#a87e58';
  ctx.fillRect(cx, cy + 16, cw, 180);
  ctx.strokeRect(cx, cy + 16, cw, 180);

  ctx.fillStyle = '#946c49';
  ctx.fillRect(cx + 20, cy + 36, 120, 134);
  ctx.strokeRect(cx + 20, cy + 36, 120, 134);
  ctx.fillRect(cx + 162, cy + 36, 122, 134);
  ctx.strokeRect(cx + 162, cy + 36, 122, 134);

  // Overhanging butcher-block counter top
  ctx.fillStyle = '#c49a70';
  ctx.beginPath();
  ctx.roundRect(cx - 10, cy, cw + 20, 18, 4);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 253, 246, 0.70)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx - 6, cy + 4);
  ctx.lineTo(cx + cw + 6, cy + 4);
  ctx.stroke();

  // Glass pastry stand + golden croissants
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.9;
  ctx.fillStyle = '#ede6d8';
  ctx.fillRect(cx + 42, cy - 14, 14, 14);
  ctx.strokeRect(cx + 42, cy - 14, 14, 14);
  ctx.beginPath();
  ctx.ellipse(cx + 49, cy - 16, 44, 6.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Croissants inside dome
  for (const px of [cx + 30, cx + 50, cx + 68]) {
    ctx.beginPath();
    ctx.ellipse(px, cy - 24, 11, 7, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#cf9348';
    ctx.fill();
    ctx.stroke();
  }
  // Translucent glass dome + white arc glint
  ctx.fillStyle = 'rgba(232, 244, 246, 0.38)';
  ctx.beginPath();
  ctx.arc(cx + 49, cy - 18, 40, Math.PI, 0, false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + 49, cy - 60, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Crisp sage-steel Espresso Machine (`cx + 142`, styled like Image 1 & 3 lab/kitchen gear!)
  const ex = cx + 138;
  const ey = cy - 92;
  ctx.fillStyle = '#829b94';
  ctx.beginPath();
  ctx.roundRect(ex, ey, 136, 92, [8, 8, 2, 2]);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#5c6f6a';
  ctx.fillRect(ex + 16, ey + 28, 104, 48);
  ctx.strokeRect(ex + 16, ey + 28, 104, 48);

  // White inner rim on espresso machine
  ctx.strokeStyle = 'rgba(255, 253, 248, 0.72)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(ex + 5, ey + 86);
  ctx.lineTo(ex + 5, ey + 6);
  ctx.lineTo(ex + 128, ey + 6);
  ctx.stroke();

  // Two stacked cups on warmer + animated Denys Spolitak broken-ink steam lines (Image 6!)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.7;
  ctx.fillStyle = '#f6f1e6';
  for (const ux of [ex + 26, ex + 54]) {
    ctx.fillRect(ux, ey - 14, 18, 14);
    ctx.strokeRect(ux, ey - 14, 18, 14);
  }

  const steamShift = Math.floor(nowSec * 6) % 3;
  ctx.beginPath();
  ctx.moveTo(ex + 68, ey - 24 - steamShift * 3);
  ctx.quadraticCurveTo(ex + 63, ey - 38, ex + 70, ey - 52);
  ctx.moveTo(ex + 88, ey - 20 - ((steamShift + 1) % 3) * 3);
  ctx.quadraticCurveTo(ex + 93, ey - 34, ex + 86, ey - 46);
  ctx.stroke();

  ctx.restore();

  drawBrokenInkHorizon(ctx, floorY, [
    [95, 315],
    [340, 955],
  ]);
}

// ---------------------------------------------------------------------------
// Fallback Muted-Line RM & Broken-Ink TED-Ed Sets for Non-Lesson-1 Scenes
// ---------------------------------------------------------------------------

function drawFallbackEnvironment(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  isPark: boolean,
  showClock: boolean
): void {
  if (style === 'ted-spolitak') {
    const wash = getTedSubtleMatteField(isPark ? 'park' : 'office');
    if (wash) {
      ctx.drawImage(wash, 0, 0, STAGE_W, STAGE_H);
    } else {
      ctx.fillStyle = isPark ? '#95ab8b' : '#b2aaa3';
      ctx.fillRect(0, 0, STAGE_W, STAGE_H);
    }

    drawBrokenInkHorizon(ctx, 648, [
      [140, 485],
      [515, 890],
      [920, 1200],
    ]);

    if (isPark) {
      // Minimalist TED-Ed park wooden bench & leafy shrub island
      ctx.fillStyle = '#a9825c';
      ctx.strokeStyle = '#2b2623';
      ctx.lineWidth = 1.85;
      for (const yBar of [515, 534]) {
        ctx.beginPath();
        ctx.roundRect(890, yBar, 165, 13, 3);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillRect(884, 554, 178, 10);
      ctx.strokeRect(884, 554, 178, 10);
      ctx.fillStyle = '#5c5854';
      ctx.fillRect(905, 564, 9, 31);
      ctx.strokeRect(905, 564, 9, 31);
      ctx.fillRect(1032, 564, 9, 31);
      ctx.strokeRect(1032, 564, 9, 31);
    } else if (showClock) {
      // Minimalist hand-inked 2:45 wall clock floating in vignette wash
      ctx.beginPath();
      ctx.arc(672, 215, 38, 0, Math.PI * 2);
      ctx.fillStyle = '#fbf8f0';
      ctx.fill();
      ctx.lineWidth = 2.0;
      ctx.strokeStyle = '#2b2623';
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(672, 215);
      ctx.lineTo(690, 206);
      ctx.moveTo(672, 215);
      ctx.lineTo(646, 215);
      ctx.stroke();
    }
    return;
  }

  // Subtle Rick & Morty Muted-Line Painted Fallback Environment
  const BG_LINE = '#6a5d4f';
  if (isPark) {
    const sky = ctx.createLinearGradient(0, 0, 0, 480);
    sky.addColorStop(0, '#c7dce6');
    sky.addColorStop(1, '#e8e4d0');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, STAGE_W, 480);

    ctx.fillStyle = '#97b07c';
    ctx.fillRect(0, 460, STAGE_W, 130);
    ctx.fillStyle = '#cfc3ad';
    ctx.fillRect(0, 585, STAGE_W, 171);
    ctx.strokeStyle = BG_LINE;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 585);
    ctx.lineTo(STAGE_W, 585);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#e6ddcd';
    ctx.fillRect(0, 0, STAGE_W, 595);
    ctx.fillStyle = '#bfa688';
    ctx.fillRect(0, 595, STAGE_W, 161);
    ctx.strokeStyle = BG_LINE;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 595);
    ctx.lineTo(STAGE_W, 595);
    ctx.stroke();

    if (showClock) {
      ctx.beginPath();
      ctx.arc(672, 210, 40, 0, Math.PI * 2);
      ctx.fillStyle = '#f8f4ea';
      ctx.fill();
      ctx.strokeStyle = BG_LINE;
      ctx.lineWidth = 2.0;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(672, 210);
      ctx.lineTo(691, 201);
      ctx.moveTo(672, 210);
      ctx.lineTo(645, 210);
      ctx.stroke();
    }
  }
}

// ---------------------------------------------------------------------------
// Single-Style Scene Renderer (Invoked Twice in Split Mode, Once in Full Mode!)
// ---------------------------------------------------------------------------

interface SceneRenderContext {
  sceneId: string;
  backdropTheme: string;
  turnId: string;
  tSec: number;
  nowSec: number;
  isSpeechActive: boolean;
  activeSpeakerWho: string;
  activeSpeech: { viseme: ToonViseme; energy: number };
  allActors: Stage3DActorDescriptor[];
  onImageLoad: () => void;
}

function renderStyledScene16x9(
  ctx: CanvasRenderingContext2D,
  style: Artico2DVisualStyle,
  rc: SceneRenderContext
): Array<{ desc: Stage3DActorDescriptor; b: DualActorBounds }> {
  const {
    sceneId,
    backdropTheme,
    turnId,
    tSec,
    nowSec,
    isSpeechActive,
    activeSpeakerWho,
    activeSpeech,
    allActors,
    onImageLoad,
  } = rc;

  const boundsOut: Array<{ desc: Stage3DActorDescriptor; b: DualActorBounds }> = [];

  // =========================================================================
  // SCENE 1: `l1-conv-1` — Morning in the Apartment Elevator
  // =========================================================================
  if (sceneId === 'l1-conv-1') {
    const floorY = style === 'ted-spolitak' ? 674 : 696;
    if (style === 'ted-spolitak') {
      drawTedElevatorSet(ctx, floorY);
    } else {
      const bgImg = loadCachedImage(`${COMPARE_BG_BASE}rm-elevator-bg.jpg`, onImageLoad);
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, STAGE_W, STAGE_H);
      } else {
        ctx.fillStyle = '#dfd5c3';
        ctx.fillRect(0, 0, STAGE_W, STAGE_H);
      }
    }

    const baseScale = style === 'ted-spolitak' ? 1.32 : 1.28;
    const neighborX = style === 'ted-spolitak' ? 536 : 522;
    const sakuraX = style === 'ted-spolitak' ? 806 : 822;

    for (const desc of allActors) {
      const spec = resolveDualCharacterSpec(desc.who, desc.avatar);
      const isNeighbor = spec.id === 'neighbor' || desc.side === 'left';
      const isSpk = isSpeechActive && desc.who === activeSpeakerWho;

      const mod = computeSnappyActingModulation({
        who: desc.who,
        specId: spec.id,
        isSpeaker: isSpk,
        isSpeechActive,
        tSec,
        nowSec,
        speechEnergy: activeSpeech.energy,
        defaultListenHand: isNeighbor ? 'grip_briefcase' : 'relaxed',
      });

      const pose: DualActorPose = {
        x: isNeighbor ? neighborX : sakuraX,
        y: floorY,
        scale: baseScale,
        bodyFacing: isNeighbor ? 1 : -1,
        headYaw: isNeighbor ? 0.68 : -0.72,
        headTiltRad: mod.headTiltRad,
        torsoLeanRad: mod.torsoLeanRad,
        shoulderShrugPx: mod.shoulderShrugPx,
        posture: 'standing',
        walkPhase: 0,
        viseme: isSpk ? activeSpeech.viseme : 'sil',
        jawEnergy: isSpk ? activeSpeech.energy : 0,
        smile: isNeighbor ? (isSpk ? 0.46 : 0.36) : isSpk ? 0.62 : 0.48,
        innerBrowLift: mod.innerBrowLift,
        outerBrowLift: mod.outerBrowLift,
        upperLidDroop: mod.upperLidDroop,
        blink: sampleSnappyBlink(nowSec, desc.who),
        gazeX: (isNeighbor ? 0.56 : -0.56) + mod.gazeOffsetX,
        gazeY: (isNeighbor ? 0.08 : -0.08) + mod.gazeOffsetY,
        nearHandPose: isNeighbor ? 'grip_briefcase' : mod.nearHandPose,
        farHandPose: isNeighbor && isSpk ? 'open_palm_talk' : 'relaxed',
        nearGestureAmt: isNeighbor ? 0 : mod.nearGestureAmt,
        farGestureAmt: isNeighbor && isSpk ? 0.68 : 0,
        waveWagRad: 0,
        holdingBriefcase: isNeighbor,
        nowSec,
      };

      const b = drawDualStyleCharacter2D(ctx, style, spec, pose);
      boundsOut.push({ desc, b });
    }

    return boundsOut;
  }

  // =========================================================================
  // SCENE 2: `l1-conv-2` (and Café Reunion / Café Drop-by)
  // =========================================================================
  const isCafe = sceneId === 'l1-conv-2' || sceneId === 'l5-conv-1' || backdropTheme.includes('cafe');
  if (isCafe) {
    const tedFloorY = 676;
    if (style === 'ted-spolitak') {
      drawTedCafeSet(ctx, tedFloorY, nowSec);
    } else {
      const bgImg = loadCachedImage(`${COMPARE_BG_BASE}rm-cafe-bg.jpg`, onImageLoad);
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, STAGE_W, STAGE_H);
      } else {
        ctx.fillStyle = '#d8ccb8';
        ctx.fillRect(0, 0, STAGE_W, STAGE_H);
      }

      // Subtle rising espresso steam wisps above the RM espresso machine
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 250, 240, 0.34)';
      ctx.lineWidth = 2.0;
      for (let s = 0; s < 2; s++) {
        const ph = (nowSec * 0.8 + s * 0.5) % 1;
        const sy = 335 - ph * 32;
        ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.65;
        ctx.beginPath();
        ctx.moveTo(1140 + s * 14, sy + 14);
        ctx.quadraticCurveTo(
          1140 + s * 14 + Math.sin(nowSec * 2.5 + s) * 6,
          sy + 6,
          1140 + s * 14 - 2,
          sy
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    // In Rick & Morty full café room, show Barista working behind the oak espresso counter at human scale!
    if (style === 'rick-morty') {
      ctx.save();
      ctx.beginPath();
      ctx.rect(980, 160, 350, 246); // Clipped cleanly at oak counter top (`y = 406`)!
      ctx.clip();
      drawDualStyleCharacter2D(ctx, 'rick-morty', DUAL_STYLE_CAST.barista!, {
        x: 1196,
        y: 572,
        scale: 0.78,
        bodyFacing: -1,
        headYaw: -0.58,
        headTiltRad: 0.04,
        torsoLeanRad: 0.05,
        shoulderShrugPx: 0,
        posture: 'barista',
        walkPhase: 0,
        viseme: 'sil',
        jawEnergy: 0,
        smile: 0.35,
        innerBrowLift: 0.08,
        outerBrowLift: 0.06,
        upperLidDroop: 0.16,
        blink: sampleSnappyBlink(nowSec, 'Barista'),
        gazeX: -0.45,
        gazeY: 0.22,
        nearHandPose: 'cup_rest',
        farHandPose: 'relaxed',
        nearGestureAmt: 0.2,
        farGestureAmt: 0,
        waveWagRad: 0,
        nowSec,
      });
      ctx.restore();
    }

    if (sceneId === 'l1-conv-2') {
      const isEntranceTurn = turnId.endsWith('t1');
      const walkProgress = isEntranceTurn
        ? isSpeechActive
          ? smoothstep(0.0, 1.35, tSec)
          : tSec > 0.05
            ? smoothstep(0.0, 1.35, tSec)
            : 0.38
        : 1.0;

      // In TED-Ed Vignette Island, stage the hand-inked bistro chair + table + coffee cups
      // under the brass pendant lamp (matching artico_lesson1_cafe_reunion_1797352015330.jpg!)
      if (style === 'ted-spolitak') {
        drawTedCafeBistroChair(ctx, 818, tedFloorY, 1.28);
      }

      for (const desc of allActors) {
        const spec = resolveDualCharacterSpec(desc.who, desc.avatar);
        const isEmma = spec.id === 'emma' || desc.side === 'left';
        const isSpk = isSpeechActive && desc.who === activeSpeakerWho;

        const mod = computeSnappyActingModulation({
          who: desc.who,
          specId: spec.id,
          isSpeaker: isSpk,
          isSpeechActive,
          tSec,
          nowSec,
          speechEnergy: activeSpeech.energy,
          defaultListenHand: isEmma ? 'relaxed' : 'chin_thought',
        });

        if (isEmma) {
          const startX = style === 'ted-spolitak' ? 285 : 292;
          const endX = style === 'ted-spolitak' ? 452 : 478;
          const emmaX = startX + walkProgress * (endX - startX);
          const isWalking = isEntranceTurn && isSpeechActive && walkProgress < 0.96;
          const isWaving = isEntranceTurn && (!isSpeechActive || tSec < 1.75);

          const b = drawDualStyleCharacter2D(ctx, style, spec, {
            x: emmaX,
            y: style === 'ted-spolitak' ? tedFloorY : 708,
            scale: style === 'ted-spolitak' ? 1.32 : 1.28,
            bodyFacing: 1,
            headYaw: 0.72,
            headTiltRad: isWaving ? -0.025 : mod.headTiltRad,
            torsoLeanRad: isWalking ? 0.055 : mod.torsoLeanRad,
            shoulderShrugPx: mod.shoulderShrugPx,
            posture: isWalking ? 'walking' : 'standing',
            walkPhase: Math.floor(tSec * 15) / 15 * 8.6,
            viseme: isSpk ? activeSpeech.viseme : 'sil',
            jawEnergy: isSpk ? activeSpeech.energy : 0,
            smile: isWaving || isSpk ? 0.76 : 0.56,
            innerBrowLift: isWaving ? 0.52 : mod.innerBrowLift,
            outerBrowLift: isWaving ? 0.44 : mod.outerBrowLift,
            upperLidDroop: isWaving ? 0.02 : mod.upperLidDroop,
            blink: sampleSnappyBlink(nowSec, desc.who),
            gazeX: 0.60 + mod.gazeOffsetX,
            gazeY: 0.04 + mod.gazeOffsetY,
            nearHandPose: isWaving && !isWalking ? 'wave_hi' : mod.nearHandPose,
            farHandPose: isWaving && isWalking ? 'wave_hi' : 'relaxed',
            nearGestureAmt: isWaving && !isWalking ? 0.95 : mod.nearGestureAmt,
            farGestureAmt: isWaving && isWalking ? 0.95 : 0,
            waveWagRad:
              isWaving && isSpeechActive
                ? Math.sin(Math.floor(tSec * 14) / 14 * 12) * 0.22
                : 0.10,
            nowSec,
          });
          boundsOut.push({ desc, b });
        } else {
          // Sakura: causal recognition reaction `160 ms` after Emma calls out!
          const reactSnap = isEntranceTurn
            ? isSpeechActive
              ? snappyTransition(tSec, 0.16, 0.34)
              : 1.0
            : 1.0;

          if (style === 'ted-spolitak') {
            // Seated comfortably on the bistro chair under the warm pendant lamp!
            const b = drawDualStyleCharacter2D(ctx, style, spec, {
              x: 806,
              y: tedFloorY,
              scale: 1.32,
              bodyFacing: -1,
              headYaw: -0.74,
              headTiltRad: mod.headTiltRad,
              torsoLeanRad: 0.03,
              shoulderShrugPx: mod.shoulderShrugPx,
              posture: 'seated',
              walkPhase: 0,
              viseme: isSpk ? activeSpeech.viseme : 'sil',
              jawEnergy: isSpk ? activeSpeech.energy : 0,
              smile: reactSnap > 0.3 ? (isSpk ? 0.72 : 0.60) : 0.32,
              innerBrowLift:
                isEntranceTurn && reactSnap > 0.15 && tSec < 1.2 ? 0.56 : mod.innerBrowLift,
              outerBrowLift:
                isEntranceTurn && reactSnap > 0.15 && tSec < 1.2 ? 0.46 : mod.outerBrowLift,
              upperLidDroop: mod.upperLidDroop,
              blink: sampleSnappyBlink(nowSec, desc.who),
              gazeX: -0.58 + mod.gazeOffsetX,
              gazeY: -0.05 + mod.gazeOffsetY,
              nearHandPose: isSpk ? mod.nearHandPose : 'chin_thought',
              farHandPose: 'cup_rest',
              nearGestureAmt: isSpk ? mod.nearGestureAmt : 1.0,
              farGestureAmt: 0,
              waveWagRad: 0,
              nowSec,
            });
            boundsOut.push({ desc, b });
          } else {
            // Standing in the Rick & Morty café room, pivoting toward Emma's voice!
            const facing: 1 | -1 = reactSnap > 0.45 ? -1 : 1;
            const yaw = 0.62 * (1 - reactSnap) + -0.74 * reactSnap;
            const b = drawDualStyleCharacter2D(ctx, style, spec, {
              x: 762,
              y: 708,
              scale: 1.28,
              bodyFacing: facing,
              headYaw: yaw,
              headTiltRad: mod.headTiltRad,
              torsoLeanRad: mod.torsoLeanRad,
              shoulderShrugPx: mod.shoulderShrugPx,
              posture: 'standing',
              walkPhase: 0,
              viseme: isSpk ? activeSpeech.viseme : 'sil',
              jawEnergy: isSpk ? activeSpeech.energy : 0,
              smile: reactSnap > 0.3 ? (isSpk ? 0.72 : 0.58) : 0.30,
              innerBrowLift:
                isEntranceTurn && reactSnap > 0.15 && tSec < 1.2 ? 0.56 : mod.innerBrowLift,
              outerBrowLift:
                isEntranceTurn && reactSnap > 0.15 && tSec < 1.2 ? 0.46 : mod.outerBrowLift,
              upperLidDroop: mod.upperLidDroop,
              blink: sampleSnappyBlink(nowSec, desc.who),
              gazeX: (reactSnap > 0.2 ? -0.58 : 0.45) + mod.gazeOffsetX,
              gazeY: -0.03 + mod.gazeOffsetY,
              nearHandPose: mod.nearHandPose,
              farHandPose: 'relaxed',
              nearGestureAmt: mod.nearGestureAmt,
              farGestureAmt: 0,
              waveWagRad: 0,
              nowSec,
            });
            boundsOut.push({ desc, b });
          }
        }
      }

      if (style === 'ted-spolitak') {
        drawTedCafeBistroTableAndCups(ctx, 646, tedFloorY, 1.24);
      }

      return boundsOut;
    }
  }

  // =========================================================================
  // GENERAL 2- OR 3-CHARACTER SCENE STAGING (`l2-conv-2`, `l5-conv-1`, `l15-conv-1`, etc.)
  // =========================================================================
  const isPark = backdropTheme.includes('park') || sceneId === 'l2-conv-2';
  if (!isCafe) {
    drawFallbackEnvironment(ctx, style, isPark, sceneId === 'l15-conv-1');
  }

  const n = Math.max(1, allActors.length);
  const slotXs = n === 3 ? [420, 672, 920] : [525, 815];
  const spkIdx = Math.max(0, allActors.findIndex((a) => a.who === activeSpeakerWho));
  const floorY = isCafe ? (style === 'ted-spolitak' ? 638 : 656) : 636;

  allActors.forEach((desc, idx) => {
    const spec = resolveDualCharacterSpec(desc.who, desc.avatar);
    const ax = slotXs[Math.min(slotXs.length - 1, idx)]!;
    const targetX = slotXs[Math.min(slotXs.length - 1, spkIdx === idx ? (idx === 0 ? 1 : 0) : spkIdx)]!;
    const lookRight = targetX >= ax;
    const isSpk = isSpeechActive && desc.who === activeSpeakerWho;
    const isSeated = desc.pose === 'sit' || (sceneId === 'l5-conv-1' && idx === 0);

    const mod = computeSnappyActingModulation({
      who: desc.who,
      specId: spec.id,
      isSpeaker: isSpk,
      isSpeechActive,
      tSec,
      nowSec,
      speechEnergy: activeSpeech.energy,
    });

    const b = drawDualStyleCharacter2D(ctx, style, spec, {
      x: ax,
      y: floorY,
      scale: 0.98,
      bodyFacing: lookRight ? 1 : -1,
      headYaw: lookRight ? 0.68 : -0.68,
      headTiltRad: mod.headTiltRad,
      torsoLeanRad: mod.torsoLeanRad,
      shoulderShrugPx: mod.shoulderShrugPx,
      posture: isSeated ? 'seated' : 'standing',
      walkPhase: 0,
      viseme: isSpk ? activeSpeech.viseme : 'sil',
      jawEnergy: isSpk ? activeSpeech.energy : 0,
      smile: isSpk ? 0.60 : 0.46,
      innerBrowLift: mod.innerBrowLift,
      outerBrowLift: mod.outerBrowLift,
      upperLidDroop: mod.upperLidDroop,
      blink: sampleSnappyBlink(nowSec, desc.who),
      gazeX: (lookRight ? 0.54 : -0.54) + mod.gazeOffsetX,
      gazeY: mod.gazeOffsetY,
      nearHandPose: mod.nearHandPose,
      farHandPose: 'relaxed',
      nearGestureAmt: mod.nearGestureAmt,
      farGestureAmt: 0,
      waveWagRad: 0,
      nowSec,
    });
    boundsOut.push({ desc, b });
  });

  return boundsOut;
}

// ---------------------------------------------------------------------------
// Live Interactive Side-by-Side Comparison Component
// ---------------------------------------------------------------------------

export const Toon2DCompareStage: React.FC<
  Stage3DWorldProps & { initialMode?: CompareViewMode }
> = ({
  blockId,
  backdropTheme,
  leftActors,
  rightActors,
  activeSpokenText,
  activeTurnKey,
  isSpeechActive,
  turnProgressRef,
  onActorAnchors,
  onReadyChange,
  onLoadError,
  initialMode = 'split',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const [viewMode, setViewMode] = useState<CompareViewMode>(initialMode);
  const [alignments, setAlignments] = useState<Record<string, TurnAlignmentSpec> | null>(null);
  const [, setBgTick] = useState(0);

  useEffect(() => {
    setViewMode(initialMode);
  }, [initialMode]);

  const liveRef = useRef({
    blockId: blockId ?? '',
    backdropTheme,
    leftActors,
    rightActors,
    activeSpokenText,
    activeTurnKey,
    isSpeechActive,
    viewMode,
  });
  liveRef.current = {
    blockId: blockId ?? '',
    backdropTheme,
    leftActors,
    rightActors,
    activeSpokenText,
    activeTurnKey,
    isSpeechActive,
    viewMode,
  };

  const callbacksRef = useRef({ onActorAnchors, onReadyChange });
  callbacksRef.current = { onActorAnchors, onReadyChange };

  useEffect(() => {
    setReady(true);
    callbacksRef.current.onReadyChange?.(true);
    return () => {
      callbacksRef.current.onReadyChange?.(false);
    };
  }, []);

  // Load MMS_FA forced phoneme alignments when available for exact frame-locked lip-sync
  useEffect(() => {
    if (!blockId) return;
    let cancelled = false;
    fetch(`${STUDIO_BASE}${blockId}/shotpack.json`)
      .then((r) => (r.ok ? (r.json() as Promise<PartialShotPack>) : null))
      .then((sp) => {
        if (!cancelled && sp?.turns) {
          setAlignments(sp.turns);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [blockId]);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onLoadError?.();
      return;
    }

    let rafId = 0;
    let visible = true;
    let cw = 1;
    let ch = 1;
    let dpr = 1;
    let lastAnchorHash = '';

    const bumpBg = () => setBgTick((n) => n + 1);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      cw = Math.max(1, rect.width);
      ch = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.max(1, Math.round(cw * dpr));
      const ph = Math.max(1, Math.round(ch * dpr));
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
    };

    const drawFramedMonitor = (
      x: number,
      y: number,
      w: number,
      h: number,
      style: Artico2DVisualStyle,
      label: string,
      rc: SceneRenderContext
    ) => {
      // Subtle elevated gallery card shadow & crisp rounded monitor frame
      ctx.save();
      ctx.fillStyle = style === 'ted-spolitak' ? '#f7f4ec' : '#26211d';
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 12);
      ctx.shadowColor = 'rgba(20, 28, 42, 0.10)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 4;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 12);
      ctx.clip();

      const scale = w / STAGE_W;
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      const out = renderStyledScene16x9(ctx, style, rc);
      ctx.restore();

      // Subtle hairline border
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 12);
      ctx.strokeStyle = 'rgba(30, 42, 60, 0.13)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Clean editorial style caption above monitor
      ctx.font = '650 11.5px "Hanken Grotesk", -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillStyle = '#47566a';
      ctx.textBaseline = 'bottom';
      ctx.fillText(label, x + 4, y - 7);
      ctx.restore();

      return out;
    };

    const paint = (nowMs: number) => {
      const state = liveRef.current;
      const nowSec = nowMs * 0.001;
      const sceneId = state.blockId;
      const rawKey = state.activeTurnKey || '';
      const colonIdx = rawKey.indexOf(':');
      const turnId = colonIdx >= 0 ? rawKey.slice(colonIdx + 1) : rawKey;
      const turnAlign = alignments?.[turnId];

      const live = getLiveSpeechSync();
      const prog = Math.max(0, Math.min(1, turnProgressRef.current ?? 0));
      const words = (state.activeSpokenText || '').trim().split(/\s+/).filter(Boolean).length;
      const estDur = turnAlign?.durationSec ?? Math.max(1.2, words * 0.37 + 0.42);
      const tSec =
        state.isSpeechActive && live.turnId === turnId && live.currentTimeSec > 0
          ? live.currentTimeSec
          : prog * estDur;

      const allActors = [...state.leftActors, ...state.rightActors];
      const activeSpeakerWho = allActors.find((a) => a.isCurrentSpeaker)?.who ?? '';
      const activeSpeech = state.isSpeechActive
        ? sampleForcedViseme(turnAlign, state.activeSpokenText, tSec, estDur)
        : { viseme: 'sil' as ToonViseme, energy: 0 };

      const rc: SceneRenderContext = {
        sceneId,
        backdropTheme: state.backdropTheme,
        turnId,
        tSec,
        nowSec,
        isSpeechActive: state.isSpeechActive,
        activeSpeakerWho,
        activeSpeech,
        allActors,
        onImageLoad: bumpBg,
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (state.viewMode === 'split') {
        // Warm gallery studio backdrop so the speech bubble above and speaker pills below
        // never collide with either uncropped 16:9 side-by-side frame!
        ctx.fillStyle = '#f4f2ec';
        ctx.fillRect(0, 0, cw, ch);

        const isStackedMobile = cw < 640;
        if (!isStackedMobile) {
          const topClearance = 132; // Dedicated clean band for live bilingual speech bubble!
          const botClearance = 56; // Dedicated clean band for speaker pills!
          const padX = 18;
          const gap = 16;
          const availW = Math.max(200, (cw - padX * 2 - gap) * 0.5);
          const availH = Math.max(140, ch - topClearance - botClearance);
          const monW = Math.min(availW, availH * (16 / 9));
          const monH = monW * (9 / 16);
          const totalRowW = monW * 2 + gap;
          const leftX = (cw - totalRowW) * 0.5;
          const rightX = leftX + monW + gap;
          const monY = topClearance + Math.max(6, (availH - monH) * 0.5);

          drawFramedMonitor(
            leftX,
            monY,
            monW,
            monH,
            'rick-morty',
            'A · SUBTLE RICK & MORTY 2D',
            rc
          );
          drawFramedMonitor(
            rightX,
            monY,
            monW,
            monH,
            'ted-spolitak',
            'B · TED-ED (DENYS SPOLITAK) 2D',
            rc
          );
        } else {
          const topClearance = 122;
          const botClearance = 54;
          const padX = 14;
          const gap = 26;
          const availW = cw - padX * 2;
          const availH = Math.max(120, (ch - topClearance - botClearance - gap) * 0.5);
          const monW = Math.min(availW, availH * (16 / 9));
          const monH = monW * (9 / 16);
          const monX = (cw - monW) * 0.5;
          const topY = topClearance + 8;
          const botY = topY + monH + gap;

          drawFramedMonitor(monX, topY, monW, monH, 'rick-morty', 'A · RICK & MORTY 2D', rc);
          drawFramedMonitor(
            monX,
            botY,
            monW,
            monH,
            'ted-spolitak',
            'B · TED-ED (DENYS SPOLITAK) 2D',
            rc
          );
        }

        // Emit face-safe top-band bubble anchors for split view
        const anchors: Record<string, ActorScreenAnchor3D> = {};
        allActors.forEach((desc, idx) => {
          const isLeft = desc.side === 'left' || idx === 0;
          anchors[desc.key] = {
            headXPct: isLeft ? 34 : 52,
            headTopYPct: 24,
            footXPct: isLeft ? 28 : 72,
            bubbleXPct: 38,
            bubbleBottomPct: 79.5,
            bubbleTailXPct: isLeft ? 33 : 44,
          };
        });
        const hash = `split:${allActors.map((a) => a.key).join(',')}`;
        if (hash !== lastAnchorHash) {
          lastAnchorHash = hash;
          callbacksRef.current.onActorAnchors?.(anchors);
        }
        return;
      }

      // =====================================================================
      // FULL-BLEED 16:9 SINGLE-STYLE VIEW (`'rick-morty'` or `'ted-spolitak'`)
      // =====================================================================
      const chosenStyle: Artico2DVisualStyle =
        state.viewMode === 'ted-spolitak' ? 'ted-spolitak' : 'rick-morty';
      ctx.fillStyle = chosenStyle === 'ted-spolitak' ? '#f7f4ec' : '#cfc3b0';
      ctx.fillRect(0, 0, cw, ch);

      const scale = Math.max(cw / STAGE_W, ch / STAGE_H);
      const offX = (cw - STAGE_W * scale) * 0.5;
      const offY = (ch - STAGE_H * scale) * 0.5;

      ctx.save();
      ctx.translate(offX, offY);
      ctx.scale(scale, scale);
      const bounds = renderStyledScene16x9(ctx, chosenStyle, rc);
      ctx.restore();

      const anchors: Record<string, ActorScreenAnchor3D> = {};
      let h = chosenStyle;
      for (const { desc, b } of bounds) {
        const sx = b.headCenterX * scale + offX;
        const sy = b.headTopY * scale + offY;
        const fx = b.footX * scale + offX;
        const headXPct = Math.max(14, Math.min(86, (sx / cw) * 100));
        const headTopYPct = Math.max(12, Math.min(72, (sy / ch) * 100));
        const footXPct = Math.max(12, Math.min(88, (fx / cw) * 100));
        anchors[desc.key] = {
          headXPct,
          headTopYPct,
          footXPct,
          bubbleXPct: Math.max(24, Math.min(76, headXPct)),
          bubbleBottomPct: Math.max(64, Math.min(83, 100 - headTopYPct + 3.2)),
          bubbleTailXPct: headXPct,
        };
        h += `|${desc.key}:${Math.round(headXPct)}:${Math.round(headTopYPct)}`;
      }
      if (h !== lastAnchorHash) {
        lastAnchorHash = h;
        callbacksRef.current.onActorAnchors?.(anchors);
      }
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
            { rootMargin: '240px 0px' }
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
      className={`pia-stage3d-mount pia-studio-shotpack pia-compare2d-stage${
        viewMode === 'split' ? ' is-split-mode' : ' is-full-mode'
      }${ready ? ' is-ready' : ''}`}
      data-compare2d-stage={blockId ?? 'scene'}
      data-compare2d-mode={viewMode}
    >
      <canvas ref={canvasRef} className="pia-stage3d-canvas" aria-hidden="true" />

      <div
        className="pia-compare2d-switcher"
        role="group"
        aria-label="Animation style comparison view"
      >
        {(
          [
            ['split', 'Side by Side'],
            ['rick-morty', 'Rick & Morty'],
            ['ted-spolitak', 'TED-Ed Style'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`pia-compare2d-pill${viewMode === id ? ' is-active' : ''}`}
            aria-pressed={viewMode === id}
            onClick={(e) => {
              e.stopPropagation();
              setViewMode(id);
            }}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Toon2DCompareStage;
