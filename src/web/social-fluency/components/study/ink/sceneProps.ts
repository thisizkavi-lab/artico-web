import type { SceneMood, ScenePropTag } from './types';

type Pen = CanvasRenderingContext2D;

export interface ScenePropContext {
  g: Pen;
  w: number;
  h: number;
  backX: number;
  backY: number;
  bgDrawW: number;
  bgDrawH: number;
  lx: number;
  ly: number;
  lh: number;
  rx: number;
  ry: number;
  rh: number;
  center: number;
  baseY: number;
  size: number;
  tableX?: number;
  tableTopY?: number;
  tableW?: number;
  step: number;
  turnNum: number;
  leftSpeaking: boolean;
  narrow: boolean;
}

const INK = '#2b2522';
const SHADOW = 'rgba(42, 34, 30, 0.14)';

function softShadow(g: Pen, x: number, y: number, rx: number, ry: number): void {
  g.save();
  g.fillStyle = SHADOW;
  g.beginPath();
  g.ellipse(x, y, Math.max(1, rx), Math.max(1, ry), 0, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function roundBox(
  g: Pen,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  lw = 1.6,
  stroke = INK,
): void {
  g.save();
  g.fillStyle = fill;
  g.strokeStyle = stroke;
  g.lineWidth = lw;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.beginPath();
  g.roundRect(x, y, w, h, r);
  g.fill();
  if (lw > 0) g.stroke();
  g.restore();
}

function drawSteamWisp(g: Pen, x: number, y: number, scale: number, step: number): void {
  const s = ((step % 4) + 4) % 4;
  const shift = (s - 1.5) * 2.2;
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  g.strokeStyle = '#5a504b';
  g.lineWidth = 1.6;
  g.lineCap = 'round';
  g.globalAlpha = [0.28, 0.38, 0.24, 0.15][s]!;
  g.beginPath();
  g.moveTo(0, 0);
  g.quadraticCurveTo(-5 + shift, -10, 1, -20);
  g.quadraticCurveTo(5 - shift, -27, -1, -34);
  g.stroke();
  g.restore();
}

/**
 * Hand-inked TED-Ed flat-matte wooden spindle-back cafe chair (matches Maya's chair palette).
 * facing: -1 faces left (right side of table), +1 faces right.
 */
function drawCafeWoodChair(
  g: Pen,
  x: number,
  footY: number,
  seatRefH: number,
  facing: -1 | 1,
  reserved: boolean,
): void {
  // Exact 1:1 proportions matching Maya's wooden spindle-back cafe chair (seat & backrest heights aligned!)
  const k = seatRefH / 465;
  const lw = Math.max(1.2, 1.65 * k);
  g.save();
  g.translate(x, footY);
  softShadow(g, 0, -1, 66 * k, 7.5 * k);
  g.scale(facing, 1);

  const woodMain = '#b78554';
  const woodDark = '#94653a';
  const woodLight = '#c89968';
  const seatY = -152 * k;
  const backTopY = -286 * k;

  g.strokeStyle = INK;
  g.lineWidth = lw;
  g.lineJoin = 'round';
  g.lineCap = 'round';

  // Far legs (slightly darker wood for subtle 2.5D depth)
  g.fillStyle = woodDark;
  g.beginPath();
  g.roundRect(28 * k, seatY + 12 * k, 11 * k, -seatY - 15 * k, 2 * k);
  g.roundRect(-34 * k, seatY + 12 * k, 11 * k, -seatY - 15 * k, 2 * k);
  g.fill();
  g.stroke();

  // Horizontal stretcher bar
  roundBox(g, -48 * k, -58 * k, 96 * k, 9 * k, 2 * k, woodDark, lw * 0.85);

  // Backrest posts + curved top rail + 3 vertical spindles (facing right in local space => back is at -x)
  roundBox(g, -57 * k, backTopY, 13 * k, seatY - backTopY + 14 * k, 4 * k, woodMain, lw);
  for (const sx of [-40, -26, -12]) {
    roundBox(g, sx * k, backTopY + 14 * k, 7 * k, seatY - backTopY - 14 * k, 2 * k, woodLight, lw * 0.8);
  }
  // Curved top rail
  roundBox(g, -61 * k, backTopY - 4 * k, 64 * k, 19 * k, 5 * k, woodMain, lw);

  // Near legs (front right + back left)
  roundBox(g, 41 * k, seatY + 12 * k, 12 * k, -seatY - 12 * k, 2.5 * k, woodMain, lw);
  roundBox(g, -55 * k, seatY + 12 * k, 12 * k, -seatY - 12 * k, 2.5 * k, woodMain, lw);

  // Solid full-width wooden seat plank
  roundBox(g, -59 * k, seatY, 118 * k, 17 * k, 5 * k, woodLight, lw);

  if (reserved) {
    // Draped rust-terracotta cardigan over the backrest ("Sorry, someone's actually sitting there")
    g.fillStyle = '#c4745a';
    g.beginPath();
    g.moveTo(-64 * k, backTopY + 5 * k);
    g.quadraticCurveTo(-28 * k, backTopY - 12 * k, 8 * k, backTopY + 8 * k);
    g.lineTo(4 * k, seatY - 16 * k);
    g.quadraticCurveTo(-30 * k, seatY - 8 * k, -65 * k, seatY - 15 * k);
    g.closePath();
    g.fill();
    g.stroke();
    // Soft fabric drape folds
    g.beginPath();
    g.moveTo(-40 * k, backTopY + 16 * k);
    g.quadraticCurveTo(-36 * k, seatY - 48 * k, -42 * k, seatY - 16 * k);
    g.moveTo(-18 * k, backTopY + 20 * k);
    g.quadraticCurveTo(-14 * k, seatY - 50 * k, -19 * k, seatY - 18 * k);
    g.stroke();

    // Cream-canvas tote bag resting squarely on the wooden seat
    roundBox(g, -6 * k, seatY - 56 * k, 56 * k, 56 * k, 7 * k, '#efe5d1', lw);
    g.strokeStyle = '#627c68';
    g.lineWidth = lw * 1.4;
    g.beginPath();
    g.arc(22 * k, seatY - 56 * k, 15 * k, Math.PI, 0);
    g.stroke();
    g.strokeStyle = INK;
    g.lineWidth = lw * 0.8;
    g.beginPath();
    g.arc(22 * k, seatY - 56 * k, 16.5 * k, Math.PI, 0);
    g.stroke();
    roundBox(g, -6 * k, seatY - 22 * k, 56 * k, 9 * k, 2 * k, '#7e9781', lw * 0.7);
  }

  g.restore();
}

function drawWallOutlet(g: Pen, x: number, y: number, scale: number): void {
  const s = Math.max(0.55, scale);
  const lw = Math.max(1.0, 1.35 * s);
  g.save();
  g.translate(x, y);
  roundBox(g, -11 * s, -17 * s, 22 * s, 34 * s, 3 * s, '#f3ebdc', lw);
  // Two duplex receptacles
  for (const ry of [-7.5, 7.5]) {
    roundBox(g, -6.5 * s, (ry - 5) * s, 13 * s, 10 * s, 2.5 * s, '#dfd5c3', lw * 0.75);
    g.fillStyle = INK;
    g.fillRect(-3.6 * s, (ry - 2.4) * s, 1.6 * s, 3.8 * s);
    g.fillRect(2.0 * s, (ry - 2.4) * s, 1.6 * s, 3.8 * s);
    g.beginPath();
    g.arc(0, (ry + 2.8) * s, 1.25 * s, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();
}

function drawCardboardBox(
  g: Pen,
  x: number,
  y: number,
  w: number,
  h: number,
  lw: number,
  withLabel = true,
): void {
  roundBox(g, x, y, w, h, Math.max(2, lw * 1.4), '#cfa77b', lw);
  // Subtle shaded side panel
  g.save();
  g.fillStyle = 'rgba(72, 48, 28, 0.10)';
  g.fillRect(x + w * 0.72, y + lw * 0.5, w * 0.28 - lw * 0.5, h - lw);
  // Packing tape strip across top seam
  roundBox(g, x + w * 0.36, y, w * 0.28, h * 0.28, 1.5, '#e6d3b3', lw * 0.75);
  if (withLabel) {
    roundBox(g, x + w * 0.12, y + h * 0.34, w * 0.38, h * 0.30, 1.5, '#faf4e8', lw * 0.7);
    g.strokeStyle = '#6c625c';
    g.lineWidth = Math.max(0.8, lw * 0.65);
    g.beginPath();
    g.moveTo(x + w * 0.17, y + h * 0.44);
    g.lineTo(x + w * 0.44, y + h * 0.44);
    g.moveTo(x + w * 0.17, y + h * 0.54);
    g.lineTo(x + w * 0.37, y + h * 0.54);
    g.stroke();
  }
  g.restore();
}

function drawSuitcase(g: Pen, x: number, footY: number, scale: number, tint = '#5e7688'): void {
  const s = scale;
  const lw = Math.max(1.2, 1.65 * s);
  const bw = 54 * s;
  const bh = 74 * s;
  softShadow(g, x, footY - 1, bw * 0.62, 5.5 * s);
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = lw;
  // Telescoping handle
  g.beginPath();
  g.moveTo(x - 11 * s, footY - bh - 8 * s);
  g.lineTo(x - 11 * s, footY - bh - 34 * s);
  g.lineTo(x + 11 * s, footY - bh - 34 * s);
  g.lineTo(x + 11 * s, footY - bh - 8 * s);
  g.stroke();
  roundBox(g, x - 14 * s, footY - bh - 38 * s, 28 * s, 7 * s, 3 * s, '#3d3733', lw * 0.9);
  // Wheels
  g.fillStyle = '#38322e';
  for (const wx of [-17, 17]) {
    g.beginPath();
    g.arc(x + wx * s, footY - 4 * s, 4.5 * s, 0, Math.PI * 2);
    g.fill();
  }
  // Hard-shell case body
  roundBox(g, x - bw * 0.5, footY - bh - 7 * s, bw, bh, 8 * s, tint, lw);
  // Matte vertical ribs
  g.strokeStyle = 'rgba(43, 37, 34, 0.32)';
  g.lineWidth = Math.max(1, 1.2 * s);
  for (const rx of [-12, 0, 12]) {
    g.beginPath();
    g.moveTo(x + rx * s, footY - bh + 4 * s);
    g.lineTo(x + rx * s, footY - 18 * s);
    g.stroke();
  }
  // Cream luggage tag
  roundBox(g, x + bw * 0.25, footY - bh + 2 * s, 11 * s, 16 * s, 2 * s, '#f2e6d0', lw * 0.75);
  g.restore();
}

function drawServiceCounter(
  g: Pen,
  cx: number,
  footY: number,
  cw: number,
  ch: number,
  lw: number,
  bodyFill = '#d8c3a5',
  topFill = '#eee3d1',
): number {
  const left = cx - cw * 0.5;
  const topY = footY - ch;
  softShadow(g, cx, footY + 1, cw * 0.52, Math.max(4, ch * 0.06));
  // Recessed base kickplate
  roundBox(g, left + cw * 0.03, footY - ch * 0.14, cw * 0.94, ch * 0.14, 2, '#9a846b', lw * 0.85);
  // Counter body
  roundBox(g, left, topY + ch * 0.11, cw, ch * 0.78, 4, bodyFill, lw);
  // Vertical beadboard panel details
  g.save();
  g.strokeStyle = 'rgba(43, 37, 34, 0.16)';
  g.lineWidth = Math.max(0.9, lw * 0.7);
  for (let i = 1; i <= 3; i++) {
    const px = left + (cw * i) / 4;
    g.beginPath();
    g.moveTo(px, topY + ch * 0.18);
    g.lineTo(px, footY - ch * 0.18);
    g.stroke();
  }
  g.restore();
  // Countertop slab
  roundBox(g, left - cw * 0.03, topY, cw * 1.06, ch * 0.13, 4, topFill, lw);
  return topY;
}

function drawSmartphone(
  g: Pen,
  x: number,
  y: number,
  scale: number,
  tilt = -0.14,
  screenStyle: 'photo' | 'qr' | 'radar' | 'feed' = 'feed',
): void {
  const s = Math.max(0.55, scale);
  const lw = Math.max(1.1, 1.45 * s);
  const pw = 18 * s;
  const ph = 31 * s;
  g.save();
  g.translate(x, y);
  g.rotate(tilt);
  roundBox(g, -pw * 0.5, -ph * 0.5, pw, ph, 3.5 * s, '#363230', lw);
  const screenColor =
    screenStyle === 'radar'
      ? '#4b7382'
      : screenStyle === 'photo'
        ? '#e8d8be'
        : '#f7f3ea';
  roundBox(g, -pw * 0.39, -ph * 0.40, pw * 0.78, ph * 0.78, 1.8 * s, screenColor, lw * 0.55);
  if (screenStyle === 'qr') {
    g.fillStyle = INK;
    g.fillRect(-4.5 * s, -6 * s, 3.5 * s, 3.5 * s);
    g.fillRect(1 * s, -6 * s, 3.5 * s, 3.5 * s);
    g.fillRect(-4.5 * s, -0.5 * s, 3.5 * s, 3.5 * s);
    g.fillRect(1.5 * s, 0.5 * s, 2.5 * s, 2.5 * s);
  } else if (screenStyle === 'radar') {
    g.fillStyle = '#d4a34e';
    g.beginPath();
    g.arc(0, -1 * s, 4.5 * s, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#c25c49';
    g.beginPath();
    g.arc(1.2 * s, -2 * s, 2.3 * s, 0, Math.PI * 2);
    g.fill();
  } else if (screenStyle === 'photo') {
    g.fillStyle = '#8aa28b';
    g.fillRect(-pw * 0.34, 1 * s, pw * 0.68, ph * 0.22);
    g.fillStyle = '#c88062';
    g.beginPath();
    g.arc(0, -3.5 * s, 3.2 * s, 0, Math.PI * 2);
    g.fill();
  } else {
    g.fillStyle = '#6c8aa3';
    g.fillRect(-pw * 0.30, -ph * 0.28, pw * 0.60, 4.5 * s);
    g.fillStyle = '#c9bdb0';
    g.fillRect(-pw * 0.30, -ph * 0.05, pw * 0.48, 2.4 * s);
    g.fillRect(-pw * 0.30, ph * 0.09, pw * 0.56, 2.4 * s);
  }
  g.restore();
}

function drawTakeawayCup(g: Pen, x: number, y: number, scale: number, iced: boolean): void {
  const s = Math.max(0.55, scale);
  const lw = Math.max(1.0, 1.35 * s);
  g.save();
  g.translate(x, y);
  g.strokeStyle = INK;
  g.lineWidth = lw;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  if (iced) {
    // Straw
    g.strokeStyle = '#537b63';
    g.lineWidth = lw * 1.4;
    g.beginPath();
    g.moveTo(1.5 * s, -28 * s);
    g.lineTo(5 * s, -39 * s);
    g.stroke();
    g.strokeStyle = INK;
    g.lineWidth = lw;
  }
  // Tapered cup body
  g.fillStyle = iced ? '#b98862' : '#f4ece0';
  g.beginPath();
  g.moveTo(-8.5 * s, -24 * s);
  g.lineTo(8.5 * s, -24 * s);
  g.lineTo(6.2 * s, 0);
  g.lineTo(-6.2 * s, 0);
  g.closePath();
  g.fill();
  g.stroke();
  // Sleeve or cream swirl
  roundBox(g, -7.2 * s, -16 * s, 14.4 * s, 8 * s, 1 * s, iced ? '#efe3d0' : '#c69a6b', lw);
  // Lid
  roundBox(g, -9.8 * s, -28 * s, 19.6 * s, 4.6 * s, 2 * s, iced ? '#e9f0f2' : '#3a3430', lw * 0.9);
  g.restore();
}

function drawKraftBag(g: Pen, x: number, footY: number, w: number, h: number, lw: number, tint = '#d6b489'): void {
  softShadow(g, x, footY - 1, w * 0.56, Math.max(3, w * 0.1));
  roundBox(g, x - w * 0.5, footY - h, w, h, 3, tint, lw);
  // Folded top cuff
  roundBox(g, x - w * 0.5, footY - h, w, h * 0.22, 2, '#c7a274', lw * 0.85);
  // Paper handles
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = lw;
  g.beginPath();
  g.arc(x, footY - h, w * 0.22, Math.PI, 0);
  g.stroke();
  g.restore();
}

function drawChipBowl(g: Pen, x: number, y: number, scale: number): void {
  const s = scale;
  const lw = Math.max(1.1, 1.45 * s);
  g.save();
  g.translate(x, y);
  g.strokeStyle = INK;
  g.lineWidth = lw;
  g.lineJoin = 'round';
  // Tortilla chips peeking above bowl rim
  g.fillStyle = '#e5bd6c';
  for (const [cx, cy, ang] of [[-12, -16, -0.3], [-2, -20, 0.15], [9, -17, 0.35], [2, -14, -0.1]] as const) {
    g.save();
    g.translate(cx * s, cy * s);
    g.rotate(ang);
    g.beginPath();
    g.moveTo(0, -8 * s);
    g.lineTo(8 * s, 6 * s);
    g.lineTo(-8 * s, 6 * s);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
  }
  // Matte ceramic bowl
  g.fillStyle = '#c86f58';
  g.beginPath();
  g.moveTo(-22 * s, -14 * s);
  g.lineTo(22 * s, -14 * s);
  g.quadraticCurveTo(19 * s, 4 * s, 0, 4 * s);
  g.quadraticCurveTo(-19 * s, 4 * s, -22 * s, -14 * s);
  g.closePath();
  g.fill();
  g.stroke();
  g.restore();
}

/** Optional extra atmospheric wash for evening park, storm clouds, or dim cinema. */
export function paintSceneMoodOverlay(
  g: Pen,
  w: number,
  h: number,
  mood: SceneMood | undefined,
): void {
  if (!mood) return;
  g.save();
  g.globalCompositeOperation = 'multiply';
  if (mood === 'evening') {
    g.fillStyle = 'rgba(206, 202, 232, 0.42)';
  } else if (mood === 'storm') {
    g.fillStyle = 'rgba(176, 190, 206, 0.48)';
  } else {
    // cinema dim theater glow
    g.fillStyle = 'rgba(170, 166, 194, 0.50)';
  }
  g.fillRect(0, 0, w, h);
  g.restore();
}

/**
 * Layer 1: Background/Wall/Seating props drawn AFTER the room plate & mood tint,
 * BEFORE foreground characters so characters stand/sit naturally in front of them.
 */
export function paintBackgroundSceneProps(
  props: readonly ScenePropTag[] | undefined,
  ctx: ScenePropContext,
): void {
  if (!props || props.length === 0) return;
  const { g, w, h, lx, rx, lh, rh, center, baseY, size, tableX, step } = ctx;
  const s = size / 340;
  const lw = Math.max(1.15, 1.65 * s);

  for (const tag of props) {
    switch (tag) {
      case 'cafe_chairs_outlet': {
        // l5-conv-1: 1) Baseboard power outlet near Maya's table,
        // 2) Reserved wooden cafe chair with draped cardigan & tote across from Maya ("someone's sitting there"),
        // 3) Empty open wooden end chair right beside Wei ("That end chair is open though!").
        const outletX = Math.max(w * 0.06, lx - lh * 0.34);
        const outletY = Math.min(h - 14, baseY - lh * 0.16);
        drawWallOutlet(g, outletX, outletY, s * 0.92);

        const tx = tableX ?? center - size * 0.04;
        // Reserved chair sits directly on the right side of the shared table facing Maya (left)
        const reservedX = tx + lh * 0.285;
        drawCafeWoodChair(g, reservedX, baseY - 1, lh, -1, true);

        // Open wooden end chair sits cleanly to Wei's right (unmistakably unoccupied!)
        const openX = Math.min(w - lh * 0.16, rx + rh * 0.24);
        drawCafeWoodChair(g, openX, baseY - 1, lh, -1, false);
        break;
      }

      case 'q2_slides_screen': {
        // Wall-mounted presentation display showing Q2 Signups chart jumping in May (Slide 3)
        const sw = Math.min(w * 0.34, size * 0.56);
        const sh = sw * 0.62;
        const sx = center - sw * 0.5;
        const sy = Math.max(18, baseY - size * 0.96);
        // Subtle mount pole + wall shadow
        roundBox(g, sx - 5 * s, sy - 5 * s, sw + 10 * s, sh + 10 * s, 6 * s, '#3d3733', lw);
        roundBox(g, sx, sy, sw, sh, 3 * s, '#faf5ea', lw * 0.85);
        // Header bar + slide badge
        roundBox(g, sx + sw * 0.06, sy + sh * 0.10, sw * 0.36, sh * 0.10, 2 * s, '#dce5ea', 0);
        roundBox(g, sx + sw * 0.72, sy + sh * 0.10, sw * 0.21, sh * 0.11, 3 * s, '#c8735b', 0);
        // Chart axes + rising Q2 bars (Apr -> May jump -> Jun)
        const axX = sx + sw * 0.12;
        const axBot = sy + sh * 0.84;
        const axW = sw * 0.76;
        const axH = sh * 0.52;
        g.save();
        g.strokeStyle = '#6d655f';
        g.lineWidth = Math.max(1, 1.2 * s);
        g.beginPath();
        g.moveTo(axX, axBot - axH);
        g.lineTo(axX, axBot);
        g.lineTo(axX + axW, axBot);
        g.stroke();
        const bars = [
          { f: 0.34, col: '#9aaeb8' },
          { f: 0.44, col: '#9aaeb8' },
          { f: 0.86, col: '#6d9276' }, // May signup jump!
          { f: 0.92, col: '#6d9276' },
        ];
        const bw = axW / 6.2;
        bars.forEach((b, idx) => {
          const bx = axX + axW * (0.09 + idx * 0.23);
          const bh = axH * b.f;
          roundBox(g, bx, axBot - bh, bw, bh, 2 * s, b.col, lw * 0.65);
        });
        // Trend arrow highlight
        g.strokeStyle = '#c4634c';
        g.lineWidth = Math.max(1.3, 1.8 * s);
        g.beginPath();
        g.moveTo(axX + axW * 0.16, axBot - axH * 0.42);
        g.lineTo(axX + axW * 0.40, axBot - axH * 0.52);
        g.lineTo(axX + axW * 0.62, axBot - axH * 0.92);
        g.lineTo(axX + axW * 0.85, axBot - axH * 0.98);
        g.stroke();
        g.restore();
        break;
      }

      case 'neon_lime_wall_patch': {
        // l143-conv-2: unmistakable hand-brushed neon-lime paint test patch on apartment wall + paint can/brush
        const pw = size * 0.27;
        const ph = size * 0.23;
        const px = center - pw * 0.5;
        const py = baseY - size * 0.78;
        g.save();
        g.fillStyle = '#c2ec4b';
        g.strokeStyle = '#89ad28';
        g.lineWidth = Math.max(1.1, 1.5 * s);
        g.beginPath();
        g.roundRect(px, py, pw, ph, 4 * s);
        g.fill();
        g.stroke();
        // Diagonal roller/brush texture streaks
        g.strokeStyle = 'rgba(240, 255, 160, 0.55)';
        g.lineWidth = Math.max(2, 4 * s);
        g.beginPath();
        g.moveTo(px + pw * 0.16, py + ph * 0.22);
        g.lineTo(px + pw * 0.82, py + ph * 0.18);
        g.moveTo(px + pw * 0.12, py + ph * 0.52);
        g.lineTo(px + pw * 0.88, py + ph * 0.46);
        g.moveTo(px + pw * 0.20, py + ph * 0.80);
        g.lineTo(px + pw * 0.78, py + ph * 0.76);
        g.stroke();
        g.restore();

        // Small open sample paint can + brush on floor drop-cloth between them
        const cx = center;
        roundBox(g, cx - 28 * s, baseY - 6 * s, 56 * s, 8 * s, 2 * s, '#ebe2d0', lw * 0.75);
        roundBox(g, cx - 12 * s, baseY - 30 * s, 24 * s, 25 * s, 3 * s, '#d8d4cc', lw);
        roundBox(g, cx - 12 * s, baseY - 22 * s, 24 * s, 10 * s, 1 * s, '#c2ec4b', lw * 0.7);
        // Paintbrush resting against can
        g.save();
        g.translate(cx + 16 * s, baseY - 12 * s);
        g.rotate(0.42);
        roundBox(g, -3 * s, -22 * s, 6 * s, 18 * s, 2 * s, '#b88354', lw * 0.8);
        roundBox(g, -4 * s, -28 * s, 8 * s, 7 * s, 1.5 * s, '#c2ec4b', lw * 0.8);
        g.restore();
        break;
      }

      case 'entry_chair_coat': {
        const chairX = Math.max(w * 0.12, lx - lh * 0.28);
        drawCafeWoodChair(g, chairX, baseY - 2, lh * 0.84, 1, true);
        break;
      }

      case 'coffee_table_pasta_shelf': {
        // l119-conv-1: wall shelf with chrome hand-crank pasta maker + mid-century wooden coffee table
        const shW = size * 0.30;
        const shX = center - shW * 0.5;
        const shY = baseY - size * 0.80;
        roundBox(g, shX, shY, shW, 9 * s, 2.5 * s, '#b68556', lw);
        // Hand-crank pasta maker silhouette on shelf
        const pmX = center;
        roundBox(g, pmX - 18 * s, shY - 24 * s, 36 * s, 24 * s, 4 * s, '#cfd5d8', lw);
        roundBox(g, pmX - 13 * s, shY - 20 * s, 26 * s, 8 * s, 2 * s, '#8c969c', lw * 0.7);
        g.save();
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.moveTo(pmX + 18 * s, shY - 14 * s);
        g.lineTo(pmX + 27 * s, shY - 14 * s);
        g.lineTo(pmX + 27 * s, shY - 24 * s);
        g.stroke();
        roundBox(g, pmX + 24 * s, shY - 29 * s, 7 * s, 8 * s, 2 * s, '#c67359', lw * 0.75);
        g.restore();

        // Low mid-century walnut coffee table on floor between them
        const tw = size * 0.34;
        const th = size * 0.16;
        const tx = center - tw * 0.5;
        const ty = baseY - th;
        softShadow(g, center, baseY - 1, tw * 0.54, 5 * s);
        g.save();
        g.strokeStyle = INK;
        g.lineWidth = lw * 1.1;
        g.beginPath();
        g.moveTo(tx + tw * 0.14, ty + 8 * s);
        g.lineTo(tx + tw * 0.08, baseY - 2);
        g.moveTo(tx + tw * 0.86, ty + 8 * s);
        g.lineTo(tx + tw * 0.92, baseY - 2);
        g.stroke();
        g.restore();
        roundBox(g, tx, ty, tw, 11 * s, 4 * s, '#b88250', lw);
        // Small book & cup on coffee table
        roundBox(g, center - 18 * s, ty - 7 * s, 26 * s, 7 * s, 1.5 * s, '#7b9480', lw * 0.75);
        break;
      }

      case 'weight_bench': {
        // l36-conv-1: gym flat weight bench + barbell/dumbbells
        const bw = size * 0.42;
        const bx = center - bw * 0.5;
        const by = baseY - size * 0.19;
        softShadow(g, center, baseY - 1, bw * 0.52, 6 * s);
        // Steel legs
        roundBox(g, bx + bw * 0.12, by + 10 * s, 8 * s, baseY - by - 11 * s, 2 * s, '#565c62', lw);
        roundBox(g, bx + bw * 0.80, by + 10 * s, 8 * s, baseY - by - 11 * s, 2 * s, '#565c62', lw);
        // Padded slate bench cushion
        roundBox(g, bx, by, bw, 14 * s, 5 * s, '#454e57', lw);
        // Dumbbells on floor beside bench
        for (const dx of [-bw * 0.25, bw * 0.25]) {
          roundBox(g, center + dx - 12 * s, baseY - 10 * s, 24 * s, 4 * s, 1.5 * s, '#6d7378', lw * 0.8);
          roundBox(g, center + dx - 16 * s, baseY - 15 * s, 7 * s, 14 * s, 2 * s, '#3b4045', lw * 0.8);
          roundBox(g, center + dx + 9 * s, baseY - 15 * s, 7 * s, 14 * s, 2 * s, '#3b4045', lw * 0.8);
        }
        break;
      }

      case 'park_bench_tote': {
        // l33-conv-2: wooden slatted park bench behind actors + canvas tote bag
        const bw = size * 0.54;
        const bx = center - bw * 0.5;
        const seatY = baseY - size * 0.21;
        softShadow(g, center, baseY - 2, bw * 0.52, 6 * s);
        // Iron bench legs/arms
        roundBox(g, bx + 8 * s, seatY - 26 * s, 7 * s, baseY - seatY + 24 * s, 2 * s, '#464d4a', lw);
        roundBox(g, bx + bw - 15 * s, seatY - 26 * s, 7 * s, baseY - seatY + 24 * s, 2 * s, '#464d4a', lw);
        // Wooden backrest slats + seat plank
        roundBox(g, bx, seatY - 28 * s, bw, 10 * s, 3 * s, '#b68456', lw);
        roundBox(g, bx, seatY - 14 * s, bw, 10 * s, 3 * s, '#c29060', lw);
        roundBox(g, bx - 4 * s, seatY, bw + 8 * s, 11 * s, 3 * s, '#b68456', lw);
        // Tote bag with tiny Band-Aid box peeking out on the bench seat
        drawKraftBag(g, center - bw * 0.16, seatY + 1, 28 * s, 30 * s, lw * 0.85, '#eee4d2');
        roundBox(g, center - bw * 0.16 - 5 * s, seatY - 35 * s, 11 * s, 10 * s, 2 * s, '#c86855', lw * 0.7);
        break;
      }

      case 'theater_seats': {
        // l38-conv-2: row of velvet burgundy movie theater seats behind them
        const seatW = size * 0.17;
        const seatH = size * 0.28;
        const rowY = baseY - seatH;
        for (let i = -2; i <= 2; i++) {
          const sx = center + i * (seatW * 1.06) - seatW * 0.5;
          roundBox(g, sx, rowY, seatW, seatH * 0.82, 7 * s, '#8e4548', lw);
          roundBox(g, sx + seatW * 0.1, rowY + seatH * 0.12, seatW * 0.8, seatH * 0.45, 5 * s, '#a05256', lw * 0.65);
          roundBox(g, sx - 3 * s, rowY + seatH * 0.56, 7 * s, seatH * 0.42, 2.5 * s, '#423836', lw * 0.85);
        }
        break;
      }

      case 'drive_thru_speaker': {
        // l42-conv-2: coffee drive-thru menu board + intercom speaker post
        const mw = size * 0.28;
        const mh = size * 0.46;
        const mx = center - mw * 0.5;
        const my = baseY - mh - size * 0.16;
        softShadow(g, center, baseY - 1, mw * 0.42, 5 * s);
        roundBox(g, center - 7 * s, my + mh - 4 * s, 14 * s, baseY - (my + mh) + 3 * s, 2 * s, '#4a4d4c', lw);
        roundBox(g, mx, my, mw, mh, 6 * s, '#3b4a42', lw);
        roundBox(g, mx + 6 * s, my + 8 * s, mw - 12 * s, mh * 0.58, 3 * s, '#f6efe2', lw * 0.75);
        // Menu text bars
        g.save();
        g.fillStyle = '#5c534c';
        for (let i = 0; i < 4; i++) {
          g.fillRect(mx + 12 * s, my + (18 + i * 14) * s, mw * (i % 2 === 0 ? 0.58 : 0.46), 3.5 * s);
        }
        // Speaker grille below menu
        roundBox(g, center - 14 * s, my + mh * 0.73, 28 * s, 20 * s, 3 * s, '#2e3532', lw * 0.75);
        g.restore();
        break;
      }

      case 'living_couch': {
        // Cozy sage-oatmeal apartment sofa spanning behind the two seated friends
        const sw = Math.min(w * 0.82, size * 1.18);
        const sh = size * 0.44;
        const sx = center - sw * 0.5;
        const sy = baseY - sh;
        softShadow(g, center, baseY - 1, sw * 0.50, 7 * s);
        // Wooden sofa feet
        roundBox(g, sx + sw * 0.06, baseY - 12 * s, 10 * s, 12 * s, 2 * s, '#8c613b', lw * 0.85);
        roundBox(g, sx + sw * 0.94 - 10 * s, baseY - 12 * s, 10 * s, 12 * s, 2 * s, '#8c613b', lw * 0.85);
        // Back cushions
        roundBox(g, sx + sw * 0.06, sy, sw * 0.88, sh * 0.62, 12 * s, '#8e9e8b', lw);
        // Seat deck
        roundBox(g, sx + sw * 0.04, sy + sh * 0.46, sw * 0.92, sh * 0.44, 8 * s, '#7d8e7b', lw);
        // Rolled side armrests
        roundBox(g, sx, sy + sh * 0.30, sw * 0.09, sh * 0.60, 8 * s, '#879884', lw);
        roundBox(g, sx + sw * 0.91, sy + sh * 0.30, sw * 0.09, sh * 0.60, 8 * s, '#879884', lw);
        // Accent throw pillow
        roundBox(g, sx + sw * 0.11, sy + sh * 0.14, sw * 0.14, sh * 0.34, 6 * s, '#d8a46c', lw * 0.85);
        break;
      }

      case 'moving_boxes_stack':
      case 'moving_boxes_router': {
        const bx = Math.max(w * 0.07, lx - lh * 0.34);
        const b1w = size * 0.17;
        const b1h = size * 0.14;
        softShadow(g, bx + b1w * 0.5, baseY - 1, b1w * 0.62, 5 * s);
        drawCardboardBox(g, bx, baseY - b1h, b1w, b1h, lw, true);
        drawCardboardBox(g, bx + b1w * 0.08, baseY - b1h * 1.92, b1w * 0.84, b1h * 0.92, lw, false);
        if (tag === 'moving_boxes_router') {
          // Compact matte-charcoal Wi-Fi router with antennas & glowing sage LED on top of boxes
          const rx0 = bx + b1w * 0.22;
          const ry0 = baseY - b1h * 1.92 - 12 * s;
          g.save();
          g.strokeStyle = INK;
          g.lineWidth = lw;
          g.beginPath();
          g.moveTo(rx0 + 6 * s, ry0);
          g.lineTo(rx0 + 3 * s, ry0 - 15 * s);
          g.moveTo(rx0 + 26 * s, ry0);
          g.lineTo(rx0 + 29 * s, ry0 - 15 * s);
          g.stroke();
          roundBox(g, rx0, ry0, 32 * s, 12 * s, 3 * s, '#3f4448', lw * 0.9);
          g.fillStyle = '#73c686';
          g.beginPath();
          g.arc(rx0 + 8 * s, ry0 + 6 * s, 2.2 * s, 0, Math.PI * 2);
          g.arc(rx0 + 15 * s, ry0 + 6 * s, 2.2 * s, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        break;
      }

      case 'luggage_suitcase':
      case 'uber_suitcase_trunk': {
        const sx = Math.min(w - 38 * s, rx + rh * 0.24);
        drawSuitcase(g, sx, baseY, s * 1.05, '#5e7688');
        if (tag === 'uber_suitcase_trunk') {
          // Grounded cream-white rideshare sedan rear + wheel + amber hazard light + open trunk lip (l62-conv-1!)
          const carW = Math.min(w * 0.21, size * 0.36);
          const carTop = baseY - size * 0.34;
          const carH = size * 0.27;
          softShadow(g, carW * 0.45, baseY - 1, carW * 0.52, 6 * s);
          roundBox(g, -12 * s, carTop, carW + 12 * s, carH, 12 * s, '#ebe6dc', lw);
          // Subtle lower bumper trim
          roundBox(g, -12 * s, baseY - size * 0.12, carW + 12 * s, size * 0.06, 4 * s, '#cfc8bc', lw * 0.8);
          // Grounded rear wheel & hubcap resting solidly on the pavement!
          const wheelX = carW * 0.56;
          const wheelR = Math.max(12, size * 0.078);
          g.save();
          g.fillStyle = '#36393d';
          g.strokeStyle = INK;
          g.lineWidth = lw;
          g.beginPath();
          g.arc(wheelX, baseY - wheelR, wheelR, 0, Math.PI * 2);
          g.fill();
          g.stroke();
          g.fillStyle = '#c5c9cc';
          g.beginPath();
          g.arc(wheelX, baseY - wheelR, wheelR * 0.48, 0, Math.PI * 2);
          g.fill();
          g.stroke();
          // Raised open trunk lid silhouette
          g.fillStyle = '#dfd9cd';
          g.beginPath();
          g.moveTo(carW * 0.44, carTop + 2);
          g.lineTo(carW * 0.96, carTop - size * 0.20);
          g.lineTo(carW * 1.04, carTop - size * 0.15);
          g.lineTo(carW * 0.64, carTop + 6);
          g.closePath();
          g.fill();
          g.stroke();
          // Warm glowing amber hazard light + red tail lamp
          roundBox(g, carW - 22 * s, carTop + carH * 0.24, 17 * s, 9 * s, 3 * s, '#d86e56', lw * 0.8);
          roundBox(g, carW - 14 * s, carTop + carH * 0.26, 8 * s, 6 * s, 2 * s, '#f2b84b', lw * 0.6);
          g.restore();
        }
        break;
      }

      case 'weekend_duffel': {
        const dx = Math.min(w - 42 * s, rx + rh * 0.22);
        const dw = 68 * s;
        const dh = 36 * s;
        softShadow(g, dx, baseY - 1, dw * 0.55, 5.5 * s);
        roundBox(g, dx - dw * 0.5, baseY - dh, dw, dh, 11 * s, '#6d836f', lw);
        roundBox(g, dx - dw * 0.18, baseY - dh, dw * 0.36, dh, 3 * s, '#566958', lw * 0.75);
        g.save();
        g.strokeStyle = '#3b332e';
        g.lineWidth = lw * 1.25;
        g.beginPath();
        g.arc(dx, baseY - dh + 2 * s, 16 * s, Math.PI, 0);
        g.stroke();
        g.restore();
        break;
      }

      case 'gym_bag_paddle': {
        const gx = Math.max(w * 0.08, lx - lh * 0.26);
        const gw = 60 * s;
        const gh = 32 * s;
        softShadow(g, gx, baseY - 1, gw * 0.55, 5 * s);
        roundBox(g, gx - gw * 0.5, baseY - gh, gw, gh, 9 * s, '#4d647a', lw);
        // Pickleball paddle peeking out of side pocket
        g.save();
        g.translate(gx + gw * 0.32, baseY - gh - 12 * s);
        g.rotate(0.26);
        roundBox(g, -11 * s, -16 * s, 22 * s, 24 * s, 7 * s, '#d9a452', lw * 0.9);
        roundBox(g, -3 * s, 8 * s, 6 * s, 12 * s, 2 * s, '#363230', lw * 0.8);
        g.restore();
        break;
      }

      case 'party_cooler': {
        const cx = center;
        const cw = 64 * s;
        const ch = 46 * s;
        softShadow(g, cx, baseY - 1, cw * 0.55, 5.5 * s);
        roundBox(g, cx - cw * 0.5, baseY - ch, cw, ch, 6 * s, '#c36350', lw);
        roundBox(g, cx - cw * 0.53, baseY - ch - 8 * s, cw * 1.06, 12 * s, 4 * s, '#f6efe2', lw);
        // Two cider bottles resting on cooler lid
        for (const bx of [-10, 10]) {
          roundBox(g, cx + bx * s - 4 * s, baseY - ch - 26 * s, 8 * s, 18 * s, 2.5 * s, '#7e9a62', lw * 0.8);
          roundBox(g, cx + bx * s - 2 * s, baseY - ch - 33 * s, 4 * s, 8 * s, 1 * s, '#7e9a62', lw * 0.75);
        }
        break;
      }

      case 'party_snack_table': {
        const cx = center;
        const th = size * 0.30;
        const tw = size * 0.22;
        softShadow(g, cx, baseY - 1, tw * 0.45, 5 * s);
        roundBox(g, cx - 4 * s, baseY - th + 6 * s, 8 * s, th - 8 * s, 2 * s, '#7a593c', lw);
        roundBox(g, cx - tw * 0.5, baseY - th, tw, 9 * s, 4 * s, '#c08e5c', lw);
        drawChipBowl(g, cx, baseY - th - 2 * s, s * 0.85);
        break;
      }

      case 'snapped_umbrella': {
        // l144-conv-1: bent/snapped dark-navy umbrella leaning by Sakura + puddle droplets
        const ux = Math.min(w - 30 * s, rx + rh * 0.19);
        g.save();
        g.fillStyle = 'rgba(120, 152, 176, 0.30)';
        g.beginPath();
        g.ellipse(ux, baseY - 1, 22 * s, 4.5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = INK;
        g.lineWidth = lw * 1.1;
        g.lineCap = 'round';
        // Bent shaft
        g.beginPath();
        g.moveTo(ux - 4 * s, baseY - 2);
        g.lineTo(ux + 4 * s, baseY - 48 * s);
        g.lineTo(ux + 16 * s, baseY - 82 * s);
        g.stroke();
        // Snapped crooked navy fabric rib flapping out
        g.fillStyle = '#485d72';
        g.beginPath();
        g.moveTo(ux + 4 * s, baseY - 46 * s);
        g.lineTo(ux + 28 * s, baseY - 58 * s);
        g.lineTo(ux + 15 * s, baseY - 28 * s);
        g.closePath();
        g.fill();
        g.stroke();
        // J-handle
        g.beginPath();
        g.arc(ux + 19 * s, baseY - 82 * s, 5 * s, Math.PI, 0);
        g.stroke();
        g.restore();
        break;
      }

      case 'clothes_rack_shoes': {
        // l50-conv-1 / l50-conv-2: minimalist store go-back clothing rack + sneaker box
        const rx0 = Math.max(w * 0.08, lx - lh * 0.30);
        const rw = size * 0.24;
        const rh0 = size * 0.62;
        g.save();
        g.strokeStyle = '#46413d';
        g.lineWidth = lw * 1.15;
        g.beginPath();
        g.moveTo(rx0, baseY - 2);
        g.lineTo(rx0, baseY - rh0);
        g.lineTo(rx0 + rw, baseY - rh0);
        g.lineTo(rx0 + rw, baseY - 2);
        g.stroke();
        // Hanging jackets on rack
        roundBox(g, rx0 + 8 * s, baseY - rh0 + 12 * s, 22 * s, 46 * s, 4 * s, '#6c7e8c', lw * 0.85);
        roundBox(g, rx0 + 26 * s, baseY - rh0 + 14 * s, 22 * s, 44 * s, 4 * s, '#b87a5e', lw * 0.85);
        g.restore();
        // Shoe box on floor by center
        roundBox(g, center - 18 * s, baseY - 18 * s, 36 * s, 18 * s, 2.5 * s, '#d9c6aa', lw * 0.9);
        roundBox(g, center - 19 * s, baseY - 22 * s, 38 * s, 6 * s, 2 * s, '#c86f56', lw * 0.8);
        break;
      }

      case 'overhead_bin': {
        // l64-conv-2: curved airplane overhead luggage bin along upper frame
        g.save();
        g.fillStyle = '#ede7dc';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(w, 0);
        g.lineTo(w, h * 0.14);
        g.quadraticCurveTo(w * 0.5, h * 0.20, 0, h * 0.14);
        g.closePath();
        g.fill();
        g.stroke();
        // Bin latch handles
        for (const frac of [0.24, 0.50, 0.76]) {
          roundBox(g, w * frac - 16 * s, h * 0.11, 32 * s, 6 * s, 2 * s, '#8d8780', lw * 0.7);
        }
        g.restore();
        break;
      }

      default:
        break;
    }
  }
}

/**
 * Layer 2: Foreground counters, desks, and waist/ground hero props drawn AFTER actors
 * (cleanly grounded at floor or waist level — never obscuring character faces!).
 */
export function paintForegroundSceneProps(
  props: readonly ScenePropTag[] | undefined,
  ctx: ScenePropContext,
): void {
  if (!props || props.length === 0) return;
  const { g, w, h, lx, ly, lh, rx, ry, rh, center, baseY, size, step } = ctx;
  const s = size / 340;
  const lw = Math.max(1.15, 1.65 * s);

  for (const tag of props) {
    switch (tag) {
      case 'exam_turnin_desk': {
        // l82-conv-1: classroom front desk with blue books (left), wire cheat-sheet tray (mid), Scantrons (right)
        const cw = Math.min(w * 0.52, size * 0.68);
        const ch = size * 0.34;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#caa074', '#dfc099');
        // Blue books stack on left
        for (let i = 0; i < 3; i++) {
          roundBox(g, center - cw * 0.36, topY - (8 + i * 5) * s, 32 * s, 6 * s, 1.5 * s, '#6f97bd', lw * 0.8);
        }
        // Wire cheat-sheet tray in middle
        roundBox(g, center - 18 * s, topY - 12 * s, 36 * s, 12 * s, 2 * s, '#5c6064', lw * 0.85);
        roundBox(g, center - 14 * s, topY - 15 * s, 28 * s, 6 * s, 1 * s, '#faf3e4', lw * 0.65);
        // Scantron bubble sheets stack on right
        for (let i = 0; i < 3; i++) {
          roundBox(g, center + cw * 0.16, topY - (7 + i * 4.5) * s, 30 * s, 5.5 * s, 1 * s, '#dfe8d4', lw * 0.75);
        }
        break;
      }

      case 'pickup_counter_pos': {
        // l91-conv-1: cafe pickup counter with POS order screen + tickets
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#b98b60', '#efe4d4');
        // POS tablet on angled stand
        roundBox(g, center + 10 * s, topY - 8 * s, 14 * s, 8 * s, 2 * s, '#46413e', lw * 0.8);
        roundBox(g, center + 4 * s, topY - 34 * s, 28 * s, 26 * s, 3 * s, '#35312e', lw);
        roundBox(g, center + 7 * s, topY - 31 * s, 22 * s, 19 * s, 2 * s, '#e8f0f2', lw * 0.65);
        // Paper order ticket + cup on pickup side
        roundBox(g, center - cw * 0.28, topY - 14 * s, 16 * s, 14 * s, 1.5 * s, '#faf5ea', lw * 0.75);
        drawTakeawayCup(g, center - cw * 0.12, topY + 1, s * 0.88, false);
        break;
      }

      case 'bowl_counter': {
        // l43-conv-1: grain-bowl counter with lunch bowl + side ranch cup
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d5c7b2', '#f1eadc');
        // Kraft grain bowl with greens/grains
        g.save();
        g.fillStyle = '#7f9c6d';
        g.beginPath();
        g.ellipse(center - 10 * s, topY - 12 * s, 18 * s, 7 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.85;
        g.stroke();
        g.fillStyle = '#cfa97e';
        g.beginPath();
        g.moveTo(center - 29 * s, topY - 12 * s);
        g.lineTo(center + 9 * s, topY - 12 * s);
        g.lineTo(center + 3 * s, topY + 1);
        g.lineTo(center - 23 * s, topY + 1);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();
        // Little white ranch dressing cup on the side
        roundBox(g, center + 18 * s, topY - 11 * s, 13 * s, 11 * s, 2 * s, '#faf6ee', lw * 0.8);
        roundBox(g, center + 17 * s, topY - 14 * s, 15 * s, 3.5 * s, 1.5 * s, '#dde6e8', lw * 0.7);
        break;
      }

      case 'takeout_counter': {
        // l43-conv-2: pickup counter with kraft takeout bag + side bag of chips
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d5c7b2', '#f1eadc');
        drawKraftBag(g, center - 12 * s, topY + 1, 32 * s, 36 * s, lw * 0.9);
        // Crinkled side chip bag
        roundBox(g, center + 16 * s, topY - 24 * s, 19 * s, 24 * s, 3 * s, '#c86e55', lw * 0.85);
        roundBox(g, center + 19 * s, topY - 17 * s, 13 * s, 9 * s, 1.5 * s, '#f2d98e', lw * 0.6);
        break;
      }

      case 'kitchen_compost_counter': {
        // l108-conv-2: kitchen counter with green compost bin + veggie scraps
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        // Bright sage-green countertop compost bin
        roundBox(g, center + 8 * s, topY - 34 * s, 28 * s, 34 * s, 4 * s, '#6c9c6e', lw);
        roundBox(g, center + 6 * s, topY - 39 * s, 32 * s, 7 * s, 3 * s, '#568358', lw);
        // Cutting board + veggie scraps on left
        roundBox(g, center - 38 * s, topY - 5 * s, 34 * s, 5 * s, 2 * s, '#c49460', lw * 0.85);
        g.save();
        g.fillStyle = '#7ba164';
        g.beginPath();
        g.ellipse(center - 22 * s, topY - 8 * s, 10 * s, 4 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
        break;
      }

      case 'kitchen_prep_board': {
        // l29-conv-1: cutting board + red/yellow bell peppers + chef knife
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        roundBox(g, center - 34 * s, topY - 6 * s, 68 * s, 6 * s, 2.5 * s, '#c3905c', lw);
        // Red & yellow bell peppers
        roundBox(g, center - 24 * s, topY - 22 * s, 15 * s, 16 * s, 6 * s, '#cc5d4c', lw * 0.9);
        roundBox(g, center - 6 * s, topY - 21 * s, 15 * s, 15 * s, 6 * s, '#e2b850', lw * 0.9);
        // Chef's knife
        roundBox(g, center + 12 * s, topY - 12 * s, 16 * s, 6 * s, 1.5 * s, '#cdd4d8', lw * 0.8);
        roundBox(g, center + 26 * s, topY - 12 * s, 10 * s, 5 * s, 1.5 * s, '#3d3632', lw * 0.8);
        break;
      }

      case 'kitchen_skillet_stove': {
        // l29-conv-2: cast-iron skillet simmering warm tomato-garlic sauce + steam wisps
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#d9d3c8');
        // Skillet handle + pan + simmering red sauce
        roundBox(g, center + 22 * s, topY - 11 * s, 26 * s, 5 * s, 2 * s, '#3a3634', lw * 0.85);
        roundBox(g, center - 26 * s, topY - 14 * s, 50 * s, 14 * s, 4 * s, '#3c3937', lw);
        g.save();
        g.fillStyle = '#c45842';
        g.beginPath();
        g.ellipse(center - 1 * s, topY - 13 * s, 21 * s, 4.5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
        drawSteamWisp(g, center - 8 * s, topY - 19 * s, s * 0.78, step);
        drawSteamWisp(g, center + 7 * s, topY - 21 * s, s * 0.72, (step + 2) % 4);
        break;
      }

      case 'kitchen_pancake_plate': {
        // l30-conv-1: crispy savory pancake plate + red dipping-sauce bowl
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        // Ceramic plate + golden scallion pancake
        g.save();
        g.fillStyle = '#f6f1e6';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.ellipse(center - 10 * s, topY - 4 * s, 26 * s, 7 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#d9a452';
        g.beginPath();
        g.ellipse(center - 10 * s, topY - 6 * s, 19 * s, 5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        // Dipping sauce dish
        g.fillStyle = '#47423e';
        g.beginPath();
        g.ellipse(center + 24 * s, topY - 5 * s, 10 * s, 5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#b4483a';
        g.beginPath();
        g.ellipse(center + 24 * s, topY - 6 * s, 7 * s, 3 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.restore();
        break;
      }

      case 'kitchen_potluck_counter': {
        // l31-conv-1: potluck counter with pasta dish, roasted veggies dish, and stack of plates
        const cw = Math.min(w * 0.54, size * 0.68);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        // Pasta casserole dish
        roundBox(g, center - cw * 0.36, topY - 14 * s, 34 * s, 14 * s, 3 * s, '#c8735b', lw * 0.9);
        roundBox(g, center - cw * 0.33, topY - 17 * s, 28 * s, 5 * s, 2 * s, '#e5c16d', lw * 0.7);
        // Roasted veggies casserole dish
        roundBox(g, center - 12 * s, topY - 14 * s, 34 * s, 14 * s, 3 * s, '#6d8b74', lw * 0.9);
        roundBox(g, center - 9 * s, topY - 17 * s, 28 * s, 5 * s, 2 * s, '#d18249', lw * 0.7);
        // Stack of ceramic plates
        for (let i = 0; i < 3; i++) {
          roundBox(g, center + cw * 0.20, topY - (5 + i * 4) * s, 24 * s, 4 * s, 2 * s, '#f6efe2', lw * 0.75);
        }
        break;
      }

      case 'grocery_chips_counter': {
        // l117-conv-2: two kraft grocery bags + tiny crinkled chip bag
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        drawKraftBag(g, center - 24 * s, topY + 1, 28 * s, 34 * s, lw * 0.9);
        drawKraftBag(g, center + 6 * s, topY + 1, 26 * s, 30 * s, lw * 0.9);
        // Comically tiny chip bag
        roundBox(g, center + 26 * s, topY - 18 * s, 15 * s, 18 * s, 2.5 * s, '#cb6851', lw * 0.85);
        roundBox(g, center + 29 * s, topY - 13 * s, 9 * s, 6 * s, 1 * s, '#f2d98c', lw * 0.6);
        break;
      }

      case 'breakroom_carafe': {
        // l131-conv-1: office breakroom counter with coffee carafe + ceramic mug
        const cw = Math.min(w * 0.44, size * 0.54);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d2c9bc', '#ece5d8');
        // Glass coffee carafe filled with dark coffee
        roundBox(g, center - 16 * s, topY - 28 * s, 22 * s, 28 * s, 6 * s, '#563c2d', lw);
        roundBox(g, center - 16 * s, topY - 28 * s, 22 * s, 10 * s, 3 * s, '#dce4e6', lw * 0.8);
        roundBox(g, center - 14 * s, topY - 32 * s, 18 * s, 5 * s, 2 * s, '#36312e', lw * 0.85);
        // Ceramic mug beside carafe
        roundBox(g, center + 14 * s, topY - 16 * s, 15 * s, 16 * s, 3 * s, '#f6efe2', lw * 0.9);
        drawSteamWisp(g, center + 21 * s, topY - 20 * s, s * 0.65, step);
        break;
      }

      case 'market_craft_booth': {
        // l53-conv-1: street craft market booth table with handmade mugs + white tap-to-pay reader
        const cw = Math.min(w * 0.52, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#b7885a', '#e9decb');
        // Three handmade ceramic mugs on booth table
        for (const [mx, col] of [[-28, '#6e8c77'], [-10, '#c67358'], [6, '#d9b26a']] as const) {
          roundBox(g, center + mx * s, topY - 17 * s, 14 * s, 17 * s, 3 * s, col, lw * 0.85);
        }
        // Compact white tap-to-pay card terminal
        roundBox(g, center + 26 * s, topY - 14 * s, 16 * s, 14 * s, 3 * s, '#f7f5f0', lw * 0.9);
        roundBox(g, center + 29 * s, topY - 11 * s, 10 * s, 6 * s, 1.5 * s, '#6d9276', lw * 0.55);
        break;
      }

      case 'retail_checkout_bags': {
        // l49-conv-2: grocery checkout counter with reusable tote bag, tahini jar & paper receipt
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d5ccbe', '#ebe4d8');
        drawKraftBag(g, center - 16 * s, topY + 1, 30 * s, 34 * s, lw * 0.9, '#7a947d');
        // Glass tahini jar
        roundBox(g, center + 10 * s, topY - 22 * s, 15 * s, 22 * s, 3 * s, '#dfc18e', lw * 0.85);
        roundBox(g, center + 11 * s, topY - 26 * s, 13 * s, 5 * s, 1.5 * s, '#3d3733', lw * 0.8);
        // Receipt slip
        roundBox(g, center + 28 * s, topY - 16 * s, 12 * s, 16 * s, 1 * s, '#faf6ee', lw * 0.75);
        break;
      }

      case 'retail_return_sweater': {
        // l51-conv-1: store counter with folded tagged sweater + phone emailed receipt
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d8cab7', '#f0e7da');
        // Folded rust-knit sweater with white price tag
        roundBox(g, center - 28 * s, topY - 18 * s, 40 * s, 18 * s, 5 * s, '#bd6f57', lw);
        roundBox(g, center + 4 * s, topY - 24 * s, 9 * s, 13 * s, 1.5 * s, '#faf4e8', lw * 0.75);
        drawSmartphone(g, center + 26 * s, topY - 13 * s, s * 0.82, 0.18, 'feed');
        break;
      }

      case 'ups_return_counter': {
        // l51-conv-2: UPS drop-off counter with taped labeled box, unboxed item, QR phone & receipt
        const cw = Math.min(w * 0.52, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#c8a782', '#ebe1d0');
        drawCardboardBox(g, center - 34 * s, topY - 26 * s, 36 * s, 26 * s, lw * 0.9, true);
        roundBox(g, center + 8 * s, topY - 14 * s, 20 * s, 14 * s, 3 * s, '#6d8394', lw * 0.85);
        drawSmartphone(g, center + 34 * s, topY - 14 * s, s * 0.80, -0.1, 'qr');
        break;
      }

      case 'airport_checkin_counter':
      case 'airport_border_counter':
      case 'airport_gate_counter':
      case 'baggage_claim_counter': {
        const cw = Math.min(w * 0.50, size * 0.62);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#bcc6ce', '#eae6de');
        // Counter monitor
        roundBox(g, center - 34 * s, topY - 26 * s, 26 * s, 20 * s, 2.5 * s, '#3b4248', lw * 0.9);
        roundBox(g, center - 31 * s, topY - 23 * s, 20 * s, 14 * s, 1.5 * s, '#d8e6ee', lw * 0.55);
        if (tag === 'airport_border_counter') {
          // Navy passport booklet on counter
          roundBox(g, center + 8 * s, topY - 14 * s, 17 * s, 14 * s, 2 * s, '#3b4e6b', lw * 0.85);
        } else if (tag === 'airport_gate_counter') {
          // Boarding pass & $15 meal vouchers
          roundBox(g, center + 6 * s, topY - 11 * s, 28 * s, 11 * s, 2 * s, '#f6efe2', lw * 0.8);
          roundBox(g, center + 10 * s, topY - 17 * s, 22 * s, 9 * s, 2 * s, '#dfbe74', lw * 0.75);
        } else if (tag === 'baggage_claim_counter') {
          // Claim tag & tracking slip
          roundBox(g, center + 8 * s, topY - 12 * s, 24 * s, 10 * s, 2 * s, '#faf4e6', lw * 0.8);
          roundBox(g, center + 12 * s, topY - 16 * s, 10 * s, 7 * s, 1.5 * s, '#c86f58', lw * 0.7);
        } else {
          // ID card & boarding pass
          roundBox(g, center + 8 * s, topY - 11 * s, 22 * s, 11 * s, 2 * s, '#f6efe2', lw * 0.8);
          roundBox(g, center + 11 * s, topY - 9 * s, 6 * s, 6 * s, 1 * s, '#7b94a8', 0);
        }
        break;
      }

      case 'pharmacy_counter':
      case 'clinic_insurance_counter': {
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d6dfd9', '#f3f1ea');
        if (tag === 'pharmacy_counter') {
          // Decongestant medicine box + ID card
          roundBox(g, center - 18 * s, topY - 22 * s, 24 * s, 22 * s, 2.5 * s, '#faf6ee', lw * 0.9);
          roundBox(g, center - 18 * s, topY - 22 * s, 24 * s, 8 * s, 2 * s, '#c65d4b', lw * 0.75);
          roundBox(g, center + 14 * s, topY - 10 * s, 18 * s, 10 * s, 2 * s, '#dde6ee', lw * 0.8);
        } else {
          // Card scanner + insurance card
          roundBox(g, center - 14 * s, topY - 14 * s, 22 * s, 14 * s, 3 * s, '#464b4f', lw * 0.9);
          roundBox(g, center + 14 * s, topY - 11 * s, 20 * s, 11 * s, 2 * s, '#6d94b2', lw * 0.85);
        }
        break;
      }

      case 'dmv_docs_counter':
      case 'movein_keys_counter': {
        const cw = Math.min(w * 0.50, size * 0.62);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d3c4ae', '#f0e8da');
        // Manila folder + printed documents
        roundBox(g, center - 28 * s, topY - 12 * s, 36 * s, 12 * s, 2 * s, '#dfc188', lw * 0.9);
        roundBox(g, center - 24 * s, topY - 17 * s, 28 * s, 8 * s, 1.5 * s, '#faf5ea', lw * 0.75);
        if (tag === 'movein_keys_counter') {
          // Key fob + brass mailbox key
          roundBox(g, center + 16 * s, topY - 11 * s, 11 * s, 11 * s, 4 * s, '#455464', lw * 0.85);
          roundBox(g, center + 28 * s, topY - 8 * s, 14 * s, 5 * s, 2 * s, '#d4aa58', lw * 0.8);
        } else {
          // Passport beside printed docs
          roundBox(g, center + 16 * s, topY - 14 * s, 16 * s, 14 * s, 2 * s, '#3b4e6b', lw * 0.85);
        }
        break;
      }

      case 'takeout_dinner_bag': {
        drawKraftBag(g, center, baseY - 1, 34 * s, 40 * s, lw, '#d6b489');
        break;
      }

      case 'delivery_box_handoff': {
        // l23-conv-1: kraft shipping box grounded cleanly on the apartment hallway floor between Ben & Sakura
        const bw = 46 * s;
        const bh = 34 * s;
        softShadow(g, center, baseY - 1, bw * 0.58, 5 * s);
        drawCardboardBox(g, center - bw * 0.5, baseY - bh, bw, bh, lw, true);
        break;
      }

      case 'gift_bag_handoff': {
        // l39-conv-2: warm terracotta housewarming gift bag with cream tissue paper
        const gx = center;
        const gy = baseY - 1;
        // Cream tissue paper puffs peeking above bag
        g.save();
        g.fillStyle = '#faf3e4';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.85;
        g.beginPath();
        g.moveTo(gx - 12 * s, gy - 42 * s);
        g.lineTo(gx - 18 * s, gy - 58 * s);
        g.lineTo(gx - 2 * s, gy - 50 * s);
        g.lineTo(gx + 10 * s, gy - 60 * s);
        g.lineTo(gx + 16 * s, gy - 42 * s);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();
        drawKraftBag(g, gx, gy, 36 * s, 44 * s, lw, '#c56f59');
        // Tiny cream gift tag
        roundBox(g, gx + 10 * s, gy - 36 * s, 9 * s, 12 * s, 1.5 * s, '#faf3e4', lw * 0.7);
        break;
      }

      case 'backpack_left':
      case 'backpack_right': {
        const bx = tag === 'backpack_left' ? Math.max(w * 0.08, lx - lh * 0.22) : Math.min(w - 30 * s, rx + rh * 0.20);
        const bw = 38 * s;
        const bh = 48 * s;
        softShadow(g, bx, baseY - 1, bw * 0.56, 5 * s);
        roundBox(g, bx - bw * 0.5, baseY - bh, bw, bh, 10 * s, '#5c7261', lw);
        roundBox(g, bx - bw * 0.36, baseY - bh * 0.48, bw * 0.72, bh * 0.38, 5 * s, '#4c6050', lw * 0.85);
        break;
      }

      case 'carry_on_right': {
        drawSuitcase(g, Math.min(w - 32 * s, rx + rh * 0.22), baseY, s * 0.86, '#7a6d62');
        break;
      }

      case 'paint_can_bag': {
        // l143-conv-1: small hardware paint sample can (LIME) beside Asha
        const px = Math.min(w - 28 * s, rx + rh * 0.18);
        drawKraftBag(g, px, baseY - 1, 28 * s, 32 * s, lw * 0.9, '#d6ba92');
        roundBox(g, px - 9 * s, baseY - 40 * s, 18 * s, 14 * s, 2.5 * s, '#d9d6cf', lw * 0.85);
        roundBox(g, px - 9 * s, baseY - 34 * s, 18 * s, 6 * s, 1 * s, '#c2ec4b', lw * 0.65);
        break;
      }

      case 'charger_tote': {
        // l20-conv-1 / l20-conv-2: canvas tote bag on floor + small grounded entryway table with coiled white charger
        const tx = Math.max(w * 0.10, lx - lh * 0.21);
        drawKraftBag(g, tx, baseY - 1, 34 * s, 38 * s, lw * 0.9, '#eee4d2');
        const stW = 54 * s;
        const stH = size * 0.24;
        const topY = drawServiceCounter(g, center, baseY + 1, stW, stH, lw * 0.9, '#c79c6d', '#e5cba8');
        roundBox(g, center - 12 * s, topY - 11 * s, 12 * s, 11 * s, 2.5 * s, '#faf8f2', lw * 0.8);
        g.save();
        g.strokeStyle = '#faf8f2';
        g.lineWidth = Math.max(2, 2.8 * s);
        g.beginPath();
        g.arc(center + 7 * s, topY - 4 * s, 6.5 * s, Math.PI * 0.9, Math.PI * 2.1);
        g.stroke();
        g.strokeStyle = INK;
        g.lineWidth = Math.max(0.85, 1.0 * s);
        g.beginPath();
        g.arc(center + 7 * s, topY - 4 * s, 7.6 * s, Math.PI * 0.9, Math.PI * 2.1);
        g.stroke();
        g.restore();
        break;
      }

      case 'stapler_right': {
        // l133-conv-2: office breakroom counter with the charcoal desk stapler sitting unmistakably on it!
        const cw = Math.min(w * 0.42, size * 0.50);
        const ch = size * 0.34;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d2c9bc', '#ece5d8');
        roundBox(g, center - 15 * s, topY - 7 * s, 30 * s, 7 * s, 2 * s, '#4b4d50', lw * 0.85);
        roundBox(g, center - 13 * s, topY - 13 * s, 26 * s, 6 * s, 2.5 * s, '#2f3235', lw * 0.85);
        break;
      }

      case 'ankle_brace_clinic': {
        // l70-conv-1 / l70-conv-2: pale-sage compression ankle brace cleanly around Sabina's right ankle
        // + grounded medical exam cart between them holding the clinician's clipboard & vitals cuff!
        roundBox(g, rx - rh * 0.095, ry - rh * 0.125, 16 * s, 20 * s, 4.5 * s, '#a7c0b0', lw * 0.85);
        const cartW = 54 * s;
        const cartH = size * 0.31;
        const cartX = center - size * 0.02;
        const topY = drawServiceCounter(g, cartX, baseY + 1, cartW, cartH, lw * 0.9, '#dce3df', '#f5f2eb');
        // Medical clipboard resting solidly on top of the clinic cart
        roundBox(g, cartX - 18 * s, topY - 7 * s, 22 * s, 7 * s, 1.5 * s, '#b4875a', lw * 0.8);
        roundBox(g, cartX - 15 * s, topY - 9 * s, 16 * s, 4 * s, 1 * s, '#faf6ee', lw * 0.65);
        // Compact blood-pressure vitals cuff beside clipboard
        roundBox(g, cartX + 8 * s, topY - 12 * s, 14 * s, 12 * s, 3 * s, '#556e82', lw * 0.8);
        break;
      }

      case 'hand_mirror_right': {
        // l52-conv-2: grounded barber station side tray holding the classic round hand mirror
        const trayX = center;
        const trayH = size * 0.30;
        const topY = drawServiceCounter(g, trayX, baseY + 1, 50 * s, trayH, lw * 0.9, '#8c694b', '#d9c5aa');
        // Round hand mirror propped neatly on the barber tray
        g.save();
        g.translate(trayX, topY - 13 * s);
        g.rotate(-0.22);
        roundBox(g, -3 * s, 8 * s, 6 * s, 14 * s, 2.5 * s, '#7a5232', lw * 0.8);
        g.fillStyle = '#8c613b';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.85;
        g.beginPath();
        g.arc(0, 0, 12 * s, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#dce8ec';
        g.beginPath();
        g.arc(0, 0, 8.8 * s, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.restore();
        break;
      }

      case 'grab_shoes_radar': {
        // l77-conv-2: sneakers ready on apartment floor + low entryway side table with weather-radar tablet/phone
        const sx = Math.min(w - 30 * s, rx + rh * 0.22);
        softShadow(g, sx, baseY - 1, 24 * s, 4 * s);
        roundBox(g, sx - 16 * s, baseY - 12 * s, 24 * s, 11 * s, 4 * s, '#5b7285', lw * 0.85);
        roundBox(g, sx + 4 * s, baseY - 10 * s, 24 * s, 10 * s, 4 * s, '#5b7285', lw * 0.85);
        const topY = drawServiceCounter(g, center, baseY + 1, 52 * s, size * 0.26, lw * 0.9, '#c79c6d', '#e8d4b8');
        drawSmartphone(g, center, topY - 15 * s, s * 0.85, -0.06, 'radar');
        break;
      }

      case 'forwarding_note': {
        // l59-conv-2: grounded entryway table with handwritten forwarding-address card & apartment keys
        const topY = drawServiceCounter(g, center, baseY + 1, 56 * s, size * 0.28, lw * 0.9, '#c89f72', '#ead8be');
        roundBox(g, center - 16 * s, topY - 9 * s, 24 * s, 9 * s, 1.5 * s, '#faf4e6', lw * 0.8);
        roundBox(g, center + 12 * s, topY - 7 * s, 12 * s, 5 * s, 2 * s, '#d4aa58', lw * 0.75);
        break;
      }

      case 'phone_left':
      case 'phone_right': {
        // Grounded cleanly on a compact matte side stand/ledge only when there is no table/counter — NEVER floating in mid-air!
        if (ctx.tableX !== undefined && ctx.tableTopY !== undefined) {
          drawSmartphone(g, ctx.tableX, ctx.tableTopY - 12 * s, s * 0.78, tag === 'phone_left' ? 0.16 : -0.16, 'photo');
        }
        break;
      }

      case 'insurance_photo_pair': {
        // l76-conv-1: grounded parking-lot bollard/curb edge + car fender on left (zero floating items!)
        const carW = Math.min(w * 0.18, size * 0.30);
        roundBox(g, -10 * s, baseY - size * 0.28, carW + 10 * s, size * 0.22, 10 * s, '#6d7a84', lw);
        const wheelR = Math.max(11, size * 0.072);
        g.save();
        g.fillStyle = '#34383c';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.arc(carW * 0.56, baseY - wheelR, wheelR, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.restore();
        break;
      }

      case 'walk_pastry_coldbrew': {
        // l11-conv-2: cafe pickup counter between Asha & Hannah with cold brew cup + warm cinnamon-roll bakery bag!
        const cw = Math.min(w * 0.44, size * 0.54);
        const ch = size * 0.34;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#b98b60', '#efe4d4');
        drawTakeawayCup(g, center - 16 * s, topY + 1, s * 0.92, true);
        drawKraftBag(g, center + 16 * s, topY + 1, 28 * s, 32 * s, lw * 0.85, '#dfbe95');
        break;
      }

      case 'walk_iced_pair': {
        // Grounded café sidewalk bistro ledge / coffee stand holding two iced coffees with straws!
        const topY = drawServiceCounter(g, center, baseY + 1, 62 * s, size * 0.28, lw * 0.9, '#b88b62', '#ebe0ce');
        drawTakeawayCup(g, center - 14 * s, topY + 1, s * 0.88, true);
        drawTakeawayCup(g, center + 14 * s, topY + 1, s * 0.88, true);
        break;
      }

      case 'walk_hot_coffee_pair': {
        // Grounded café sidewalk ledge holding two hot takeaway coffee cups!
        const topY = drawServiceCounter(g, center, baseY + 1, 62 * s, size * 0.28, lw * 0.9, '#b88b62', '#ebe0ce');
        drawTakeawayCup(g, center - 14 * s, topY + 1, s * 0.88, false);
        drawTakeawayCup(g, center + 14 * s, topY + 1, s * 0.88, false);
        break;
      }

      case 'car_interior': {
        // Clean flat-matte TED-Ed car interior framing (dashboard edge, side A-pillars, rear-view mirror)
        g.save();
        g.fillStyle = '#363b40';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        // Top cabin roof lining + rear-view mirror
        g.fillRect(0, 0, w, Math.max(10, h * 0.045));
        roundBox(g, w * 0.5 - 24 * s, Math.max(8, h * 0.04), 48 * s, 12 * s, 4 * s, '#444a50', lw * 0.85);
        // Subtle matte dashboard lip across very bottom of frame
        const dashH = Math.max(24, h * 0.11);
        g.fillStyle = '#3d4248';
        g.beginPath();
        g.moveTo(0, h - dashH * 0.88);
        g.quadraticCurveTo(w * 0.5, h - dashH * 1.15, w, h - dashH * 0.88);
        g.lineTo(w, h);
        g.lineTo(0, h);
        g.closePath();
        g.fill();
        g.stroke();
        // Steering wheel top arc on driver's left side
        g.strokeStyle = '#25282c';
        g.lineWidth = Math.max(4, 6 * s);
        g.beginPath();
        g.arc(lx, h - dashH * 0.18, Math.min(w * 0.12, 46 * s), Math.PI * 1.12, Math.PI * 1.88);
        g.stroke();
        g.restore();
        break;
      }

      default:
        break;
    }
  }
}

/**
 * Layer 3: Tabletop hero props drawn directly ON the shared café / diner / bistro / campus table.
 * Returns true if the prop replaces the default glasses on the table (e.g., hot tea instead of water).
 */
export function paintTabletopSceneProps(
  props: readonly ScenePropTag[] | undefined,
  ctx: ScenePropContext,
): boolean {
  if (!props || props.length === 0) return false;
  const { g, tableX, tableTopY, tableW, size, step } = ctx;
  if (tableX === undefined || tableTopY === undefined || tableW === undefined) return false;

  const s = size / 340;
  const lw = Math.max(1.05, 1.45 * s);
  let replacesDefaultDrinks = false;

  for (const tag of props) {
    switch (tag) {
      case 'table_hot_tea': {
        // l125-conv-2 / l134-conv-1: steaming hot ceramic tea mugs + teapot (replaces cold water glasses)
        replacesDefaultDrinks = true;
        // Teapot in center
        g.save();
        g.fillStyle = '#7b9783';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.arc(tableX, tableTopY - 12 * s, 12 * s, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        roundBox(g, tableX - 5 * s, tableTopY - 26 * s, 10 * s, 4 * s, 2 * s, '#637d6b', lw * 0.8);
        g.restore();
        // Two steaming tea mugs
        for (const ox of [-tableW * 0.28, tableW * 0.28]) {
          roundBox(g, tableX + ox - 7.5 * s, tableTopY - 15 * s, 15 * s, 15 * s, 3 * s, '#f6efe2', lw * 0.9);
          drawSteamWisp(g, tableX + ox, tableTopY - 19 * s, s * 0.62, step);
        }
        break;
      }

      case 'table_bistro_steak': {
        // l46-conv-1: ceramic dinner plate with seared steak & garnish right on Raju's bistro table
        g.save();
        g.fillStyle = '#faf5ea';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.ellipse(tableX - tableW * 0.08, tableTopY - 3 * s, tableW * 0.24, 7 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#7d4b3a';
        g.beginPath();
        g.ellipse(tableX - tableW * 0.11, tableTopY - 5 * s, tableW * 0.13, 4.5 * s, -0.1, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        // Green herb garnish
        g.fillStyle = '#6c9268';
        g.beginPath();
        g.arc(tableX + tableW * 0.03, tableTopY - 5 * s, 4 * s, 0, Math.PI * 2);
        g.fill();
        g.restore();
        break;
      }

      case 'table_bistro_check':
      case 'table_taco_check': {
        // l46-conv-2 / l53-conv-2: cleared dinner plates + leather check folio + two payment cards
        g.save();
        g.fillStyle = '#faf5ea';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.9;
        g.beginPath();
        g.ellipse(tableX - tableW * 0.20, tableTopY - 3 * s, tableW * 0.18, 5.5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.restore();
        // Black check presenter folio with white receipt + two cards peeking out
        roundBox(g, tableX + tableW * 0.02, tableTopY - 13 * s, 22 * s, 14 * s, 2 * s, '#363230', lw * 0.9);
        roundBox(g, tableX + tableW * 0.05, tableTopY - 18 * s, 14 * s, 8 * s, 1 * s, '#faf4e6', lw * 0.65);
        roundBox(g, tableX + tableW * 0.16, tableTopY - 16 * s, 11 * s, 7 * s, 1.5 * s, '#6384a6', lw * 0.7);
        if (tag === 'table_taco_check') {
          drawSmartphone(g, tableX + tableW * 0.30, tableTopY - 10 * s, s * 0.70, 0.25, 'feed');
        }
        break;
      }

      case 'table_dinner_ring': {
        // l39-conv-1: two warm dinner plates + delicate sparkle star near Sam's engagement ring hand
        g.save();
        g.fillStyle = '#faf5ea';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.9;
        for (const ox of [-tableW * 0.22, tableW * 0.22]) {
          g.beginPath();
          g.ellipse(tableX + ox, tableTopY - 3 * s, tableW * 0.17, 5.5 * s, 0, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        }
        // Subtle 4-point warm gold sparkle glint over left side of table (Sam's hand)
        const gx = tableX - tableW * 0.32;
        const gy = tableTopY - 26 * s;
        g.strokeStyle = '#d4a644';
        g.lineWidth = Math.max(1.2, 1.7 * s);
        g.beginPath();
        g.moveTo(gx, gy - 7 * s);
        g.lineTo(gx, gy + 7 * s);
        g.moveTo(gx - 7 * s, gy);
        g.lineTo(gx + 7 * s, gy);
        g.stroke();
        g.restore();
        break;
      }

      case 'table_leftovers_clear': {
        // l31-conv-2: stacked cleared plates + lidded leftover container
        for (let i = 0; i < 2; i++) {
          roundBox(g, tableX - tableW * 0.30, tableTopY - (5 + i * 4) * s, 26 * s, 4 * s, 2 * s, '#f6efe2', lw * 0.8);
        }
        roundBox(g, tableX + tableW * 0.04, tableTopY - 14 * s, 26 * s, 14 * s, 3 * s, '#dce6e4', lw * 0.9);
        roundBox(g, tableX + tableW * 0.03, tableTopY - 17 * s, 28 * s, 4.5 * s, 2 * s, '#6d9276', lw * 0.8);
        break;
      }

      case 'table_playing_cards': {
        // l37-conv-2: fanned playing cards + draw deck on apartment table
        replacesDefaultDrinks = true;
        // Draw deck
        roundBox(g, tableX - 24 * s, tableTopY - 9 * s, 16 * s, 10 * s, 2 * s, '#b85c4c', lw * 0.85);
        // Fanned played cards
        for (const [ox, ang, suit] of [[4, -0.25, '#c25042'], [12, 0.05, '#2b2522'], [20, 0.28, '#c25042']] as const) {
          g.save();
          g.translate(tableX + ox * s, tableTopY - 8 * s);
          g.rotate(ang);
          roundBox(g, -6 * s, -8 * s, 12 * s, 16 * s, 2 * s, '#faf6ee', lw * 0.8);
          g.fillStyle = suit;
          g.beginPath();
          g.arc(0, 0, 2.2 * s, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        break;
      }

      case 'table_blue_book_rubric': {
        // l82-conv-2: graded pale-blue exam booklet + printed rubric sheet on campus table
        roundBox(g, tableX - 28 * s, tableTopY - 9 * s, 26 * s, 11 * s, 2 * s, '#7ea4c6', lw * 0.85);
        roundBox(g, tableX + 4 * s, tableTopY - 8 * s, 24 * s, 10 * s, 1.5 * s, '#faf5ea', lw * 0.8);
        break;
      }

      case 'table_streaming_tablet': {
        // l112-conv-2: glowing propped streaming tablet for cartoon movie night
        replacesDefaultDrinks = true;
        roundBox(g, tableX - 20 * s, tableTopY - 26 * s, 40 * s, 26 * s, 4 * s, '#363230', lw);
        roundBox(g, tableX - 17 * s, tableTopY - 23 * s, 34 * s, 20 * s, 2 * s, '#9bc0d4', lw * 0.6);
        // Cartoon sun & hill doodle inside tablet screen
        g.save();
        g.fillStyle = '#e8c45a';
        g.beginPath();
        g.arc(tableX + 7 * s, tableTopY - 17 * s, 4 * s, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = '#789e76';
        g.fillRect(tableX - 17 * s, tableTopY - 9 * s, 34 * s, 6 * s);
        g.restore();
        break;
      }

      case 'table_phone_center': {
        drawSmartphone(g, tableX, tableTopY - 10 * s, s * 0.78, 0.22, 'photo');
        break;
      }

      default:
        break;
    }
  }

  return replacesDefaultDrinks;
}
