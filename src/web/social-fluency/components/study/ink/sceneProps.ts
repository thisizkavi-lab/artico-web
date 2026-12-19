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
  rightSeated?: boolean;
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

function drawCheckBadge(g: Pen, x: number, y: number, r: number, fill = '#5d8c66', lw = 1.2): void {
  g.save();
  g.fillStyle = fill;
  g.strokeStyle = INK;
  g.lineWidth = lw;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
  g.stroke();
  g.strokeStyle = '#faf5ea';
  g.lineWidth = Math.max(1.2, r * 0.28);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(x - r * 0.42, y + r * 0.02);
  g.lineTo(x - r * 0.10, y + r * 0.36);
  g.lineTo(x + r * 0.45, y - r * 0.34);
  g.stroke();
  g.restore();
}

function drawMusicNote(g: Pen, x: number, y: number, s: number, color = '#4f7a5a'): void {
  g.save();
  g.translate(x, y);
  g.fillStyle = color;
  g.strokeStyle = color;
  g.lineWidth = Math.max(1.2, 1.5 * s);
  g.lineCap = 'round';
  g.beginPath();
  g.ellipse(0, 0, 3.2 * s, 2.3 * s, -0.35, 0, Math.PI * 2);
  g.fill();
  g.beginPath();
  g.moveTo(2.6 * s, -0.5 * s);
  g.lineTo(2.6 * s, -11.5 * s);
  g.quadraticCurveTo(7.5 * s, -10.0 * s, 6.8 * s, -5.8 * s);
  g.stroke();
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
 * Hand-inked TED-Ed flat-matte wooden spindle-back cafe chair (matches Maya's & Wei's chair palette).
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

  // Far legs
  g.fillStyle = woodDark;
  g.beginPath();
  g.roundRect(28 * k, seatY + 12 * k, 11 * k, -seatY - 15 * k, 2 * k);
  g.roundRect(-34 * k, seatY + 12 * k, 11 * k, -seatY - 15 * k, 2 * k);
  g.fill();
  g.stroke();

  // Horizontal stretcher bar
  roundBox(g, -48 * k, -58 * k, 96 * k, 9 * k, 2 * k, woodDark, lw * 0.85);

  // Backrest posts + 3 vertical spindles
  roundBox(g, -57 * k, backTopY, 13 * k, seatY - backTopY + 14 * k, 4 * k, woodMain, lw);
  for (const sx of [-40, -26, -12]) {
    roundBox(g, sx * k, backTopY + 14 * k, 7 * k, seatY - backTopY - 14 * k, 2 * k, woodLight, lw * 0.8);
  }
  // Curved top rail
  roundBox(g, -61 * k, backTopY - 4 * k, 64 * k, 19 * k, 5 * k, woodMain, lw);

  // Near legs
  roundBox(g, 41 * k, seatY + 12 * k, 12 * k, -seatY - 12 * k, 2.5 * k, woodMain, lw);
  roundBox(g, -55 * k, seatY + 12 * k, 12 * k, -seatY - 12 * k, 2.5 * k, woodMain, lw);

  // Solid full-width wooden seat plank
  roundBox(g, -59 * k, seatY, 118 * k, 17 * k, 5 * k, woodLight, lw);

  if (reserved) {
    // Draped rust-terracotta cardigan over the backrest
    g.fillStyle = '#c4745a';
    g.beginPath();
    g.moveTo(-64 * k, backTopY + 5 * k);
    g.quadraticCurveTo(-28 * k, backTopY - 12 * k, 8 * k, backTopY + 8 * k);
    g.lineTo(4 * k, seatY - 16 * k);
    g.quadraticCurveTo(-30 * k, seatY - 8 * k, -65 * k, seatY - 15 * k);
    g.closePath();
    g.fill();
    g.stroke();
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

function drawWallOutlet(g: Pen, x: number, y: number, scale: number, plugged = false, cordTargetX?: number, cordFloorY?: number): void {
  const s = Math.max(0.55, scale);
  const lw = Math.max(1.0, 1.35 * s);
  g.save();
  g.translate(x, y);
  roundBox(g, -11 * s, -17 * s, 22 * s, 34 * s, 3 * s, '#f3ebdc', lw);
  for (const ry of [-7.5, 7.5]) {
    roundBox(g, -6.5 * s, (ry - 5) * s, 13 * s, 10 * s, 2.5 * s, '#dfd5c3', lw * 0.75);
    g.fillStyle = INK;
    g.fillRect(-3.6 * s, (ry - 2.4) * s, 1.6 * s, 3.8 * s);
    g.fillRect(2.0 * s, (ry - 2.4) * s, 1.6 * s, 3.8 * s);
    g.beginPath();
    g.arc(0, (ry + 2.8) * s, 1.25 * s, 0, Math.PI * 2);
    g.fill();
  }
  if (plugged) {
    // White USB-C power adapter plugged firmly into lower outlet receptacle!
    roundBox(g, -6 * s, 1 * s, 15 * s, 13 * s, 3 * s, '#faf8f2', lw);
    // Tiny green charging LED on adapter
    g.fillStyle = '#5da36c';
    g.beginPath();
    g.arc(5 * s, 7.5 * s, 1.7 * s, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();

  if (plugged && cordTargetX !== undefined && cordFloorY !== undefined) {
    // Grounded charging cable running neatly down from outlet along baseboard toward Wei's seat
    const startX = x + 8 * s;
    const startY = y + 8 * s;
    g.save();
    g.lineCap = 'round';
    g.strokeStyle = INK;
    g.lineWidth = Math.max(3.2, 4.2 * s);
    g.beginPath();
    g.moveTo(startX, startY);
    g.quadraticCurveTo(startX + 18 * s, cordFloorY - 2, (startX + cordTargetX) * 0.52, cordFloorY - 2);
    g.quadraticCurveTo(cordTargetX - 24 * s, cordFloorY - 2, cordTargetX, cordFloorY - 22 * s);
    g.stroke();
    g.strokeStyle = '#faf7f0';
    g.lineWidth = Math.max(1.8, 2.4 * s);
    g.beginPath();
    g.moveTo(startX, startY);
    g.quadraticCurveTo(startX + 18 * s, cordFloorY - 2, (startX + cordTargetX) * 0.52, cordFloorY - 2);
    g.quadraticCurveTo(cordTargetX - 24 * s, cordFloorY - 2, cordTargetX, cordFloorY - 22 * s);
    g.stroke();
    g.restore();
  }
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
  g.save();
  g.fillStyle = 'rgba(72, 48, 28, 0.10)';
  g.fillRect(x + w * 0.72, y + lw * 0.5, w * 0.28 - lw * 0.5, h - lw);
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

function drawSuitcase(g: Pen, x: number, footY: number, scale: number, tint = '#5e7688', tagged = true): void {
  const s = scale;
  const lw = Math.max(1.2, 1.65 * s);
  const bw = 54 * s;
  const bh = 74 * s;
  softShadow(g, x, footY - 1, bw * 0.62, 5.5 * s);
  g.save();
  g.strokeStyle = INK;
  g.lineWidth = lw;
  g.beginPath();
  g.moveTo(x - 11 * s, footY - bh - 8 * s);
  g.lineTo(x - 11 * s, footY - bh - 34 * s);
  g.lineTo(x + 11 * s, footY - bh - 34 * s);
  g.lineTo(x + 11 * s, footY - bh - 8 * s);
  g.stroke();
  roundBox(g, x - 14 * s, footY - bh - 38 * s, 28 * s, 7 * s, 3 * s, '#3d3733', lw * 0.9);
  g.fillStyle = '#38322e';
  for (const wx of [-17, 17]) {
    g.beginPath();
    g.arc(x + wx * s, footY - 4 * s, 4.5 * s, 0, Math.PI * 2);
    g.fill();
  }
  roundBox(g, x - bw * 0.5, footY - bh - 7 * s, bw, bh, 8 * s, tint, lw);
  g.strokeStyle = 'rgba(43, 37, 34, 0.32)';
  g.lineWidth = Math.max(1, 1.2 * s);
  for (const rx of [-12, 0, 12]) {
    g.beginPath();
    g.moveTo(x + rx * s, footY - bh + 4 * s);
    g.lineTo(x + rx * s, footY - 18 * s);
    g.stroke();
  }
  if (tagged) {
    roundBox(g, x + bw * 0.25, footY - bh + 2 * s, 11 * s, 16 * s, 2 * s, '#f2e6d0', lw * 0.75);
    g.fillStyle = '#504a46';
    g.fillRect(x + bw * 0.25 + 2.5 * s, footY - bh + 6 * s, 6 * s, 2 * s);
    g.fillRect(x + bw * 0.25 + 2.5 * s, footY - bh + 10 * s, 5 * s, 2 * s);
  }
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
  roundBox(g, left + cw * 0.03, footY - ch * 0.14, cw * 0.94, ch * 0.14, 2, '#9a846b', lw * 0.85);
  roundBox(g, left, topY + ch * 0.11, cw, ch * 0.78, 4, bodyFill, lw);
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
  roundBox(g, left - cw * 0.03, topY, cw * 1.06, ch * 0.13, 4, topFill, lw);
  return topY;
}

type PhoneScreenStyle =
  | 'photo'
  | 'photo2'
  | 'qr'
  | 'radar'
  | 'radar_warn'
  | 'feed'
  | 'ad_tent'
  | 'music'
  | 'checked'
  | 'off';

function drawSmartphone(
  g: Pen,
  x: number,
  y: number,
  scale: number,
  tilt = -0.14,
  screenStyle: PhoneScreenStyle = 'feed',
): void {
  const s = Math.max(0.55, scale);
  const lw = Math.max(1.1, 1.45 * s);
  const pw = 18 * s;
  const ph = 31 * s;
  g.save();
  g.translate(x, y);
  g.rotate(tilt);
  roundBox(g, -pw * 0.5, -ph * 0.5, pw, ph, 3.5 * s, '#363230', lw);
  if (screenStyle === 'off') {
    // Dimmed face-down/asleep dark screen
    roundBox(g, -pw * 0.39, -ph * 0.40, pw * 0.78, ph * 0.78, 1.8 * s, '#4c4846', lw * 0.55);
    g.restore();
    return;
  }
  const screenColor =
    screenStyle === 'radar'
      ? '#4b7382'
      : screenStyle === 'radar_warn'
        ? '#5b3938'
        : screenStyle === 'photo'
          ? '#d6dce2'
          : screenStyle === 'photo2'
            ? '#f3dfbe'
            : screenStyle === 'music'
              ? '#3b4a42'
              : '#f7f3ea';
  roundBox(g, -pw * 0.39, -ph * 0.40, pw * 0.78, ph * 0.78, 1.8 * s, screenColor, lw * 0.55);
  if (screenStyle === 'qr') {
    g.fillStyle = INK;
    g.fillRect(-4.5 * s, -6 * s, 3.5 * s, 3.5 * s);
    g.fillRect(1 * s, -6 * s, 3.5 * s, 3.5 * s);
    g.fillRect(-4.5 * s, -0.5 * s, 3.5 * s, 3.5 * s);
    g.fillRect(1.5 * s, 0.5 * s, 2.5 * s, 2.5 * s);
  } else if (screenStyle === 'radar' || screenStyle === 'radar_warn') {
    g.fillStyle = screenStyle === 'radar_warn' ? '#d95342' : '#d4a34e';
    g.beginPath();
    g.arc(0, -1 * s, 4.8 * s, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = screenStyle === 'radar_warn' ? '#f5d27a' : '#c25c49';
    g.beginPath();
    g.arc(1.2 * s, -2 * s, 2.2 * s, 0, Math.PI * 2);
    g.fill();
    if (screenStyle === 'radar_warn') {
      // Crisp red warning header bar at top of radar screen
      g.fillStyle = '#d9483b';
      g.fillRect(-pw * 0.36, -ph * 0.37, pw * 0.72, 4.2 * s);
    }
  } else if (screenStyle === 'photo' || screenStyle === 'photo2') {
    g.fillStyle = screenStyle === 'photo2' ? '#7ea37a' : '#8a98a2';
    g.fillRect(-pw * 0.34, 1 * s, pw * 0.68, ph * 0.22);
    g.fillStyle = screenStyle === 'photo2' ? '#e2a35b' : '#b28674';
    g.beginPath();
    g.arc(screenStyle === 'photo2' ? 0 : -1.8 * s, -3.5 * s, 3.2 * s, 0, Math.PI * 2);
    g.fill();
    if (screenStyle === 'photo2') {
      // Golden-hour sun glow + second smiling silhouette
      g.fillStyle = '#c88062';
      g.beginPath();
      g.arc(3.0 * s, -2.6 * s, 2.3 * s, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#5d8c66';
      g.beginPath();
      g.arc(4.2 * s, 7.6 * s, 2.2 * s, 0, Math.PI * 2);
      g.fill();
    }
  } else if (screenStyle === 'ad_tent') {
    // Terracotta AD pill + A-frame green camping tent graphic!
    g.fillStyle = '#c86f58';
    g.fillRect(-pw * 0.32, -ph * 0.34, pw * 0.36, 3.4 * s);
    g.fillStyle = '#678f6d';
    g.beginPath();
    g.moveTo(0, -4.5 * s);
    g.lineTo(5.6 * s, 5.5 * s);
    g.lineTo(-5.6 * s, 5.5 * s);
    g.closePath();
    g.fill();
    g.fillStyle = '#3b4a3e';
    g.beginPath();
    g.moveTo(0, 0.5 * s);
    g.lineTo(2.0 * s, 5.5 * s);
    g.lineTo(-2.0 * s, 5.5 * s);
    g.closePath();
    g.fill();
  } else if (screenStyle === 'music') {
    // Album art square + bright green Now Playing equalizer bars
    g.fillStyle = '#d89b5a';
    g.fillRect(-4.5 * s, -9.5 * s, 9 * s, 9 * s);
    g.fillStyle = '#7ec286';
    g.fillRect(-4.5 * s, 3 * s, 2 * s, 5.5 * s);
    g.fillRect(-1 * s, 1 * s, 2 * s, 7.5 * s);
    g.fillRect(2.5 * s, 4 * s, 2 * s, 4.5 * s);
  } else if (screenStyle === 'checked') {
    drawCheckBadge(g, 0, 0, 4.8 * s, '#5d8c66', lw * 0.65);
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
    g.strokeStyle = '#537b63';
    g.lineWidth = lw * 1.4;
    g.beginPath();
    g.moveTo(1.5 * s, -28 * s);
    g.lineTo(5 * s, -39 * s);
    g.stroke();
    g.strokeStyle = INK;
    g.lineWidth = lw;
  }
  g.fillStyle = iced ? '#b98862' : '#f4ece0';
  g.beginPath();
  g.moveTo(-8.5 * s, -24 * s);
  g.lineTo(8.5 * s, -24 * s);
  g.lineTo(6.2 * s, 0);
  g.lineTo(-6.2 * s, 0);
  g.closePath();
  g.fill();
  g.stroke();
  roundBox(g, -7.2 * s, -16 * s, 14.4 * s, 8 * s, 1 * s, iced ? '#efe3d0' : '#c69a6b', lw);
  roundBox(g, -9.8 * s, -28 * s, 19.6 * s, 4.6 * s, 2 * s, iced ? '#e9f0f2' : '#3a3430', lw * 0.9);
  g.restore();
}

function drawKraftBag(g: Pen, x: number, footY: number, w: number, h: number, lw: number, tint = '#d6b489'): void {
  softShadow(g, x, footY - 1, w * 0.56, Math.max(3, w * 0.1));
  roundBox(g, x - w * 0.5, footY - h, w, h, 3, tint, lw);
  roundBox(g, x - w * 0.5, footY - h, w, h * 0.22, 2, '#c7a274', lw * 0.85);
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
  const { g, w, h, lx, rx, lh, rh, center, baseY, size, tableX, step, turnNum, rightSeated } = ctx;
  const s = size / 340;
  const lw = Math.max(1.15, 1.65 * s);
  const hasTag = (t: ScenePropTag) => props.includes(t);

  for (const tag of props) {
    switch (tag) {
      case 'cafe_chairs_outlet': {
        // l5-conv-1:
        // T1-T2: bare wall outlet + reserved chair w/ cardigan & tote + open empty wooden chair right beside standing Wei.
        // T3: Wei sits down on the open wooden chair (so don't double-draw the empty right chair when rightSeated is true!).
        // T4: Wei plugs his white USB-C charger brick into the baseboard wall outlet with cord running cleanly to his seat!
        const outletX = Math.max(w * 0.06, lx - lh * 0.34);
        const outletY = Math.min(h - 14, baseY - lh * 0.16);
        const plugged = turnNum >= 4;
        drawWallOutlet(g, outletX, outletY, s * 0.92, plugged, rx - rh * 0.06, baseY - 2);

        const tx = tableX ?? center - size * 0.04;
        // Reserved chair sits directly on the right side of Maya's table facing Maya
        const reservedX = rightSeated ? Math.max(w * 0.08, lx - lh * 0.46) : tx + lh * 0.285;
        if (!rightSeated) {
          drawCafeWoodChair(g, reservedX, baseY - 1, lh, -1, true);
          // Open wooden end chair sits cleanly to Wei's right on T1-T2 before he takes the seat!
          const openX = Math.min(w - lh * 0.16, rx + rh * 0.24);
          drawCafeWoodChair(g, openX, baseY - 1, lh, -1, false);
        } else {
          // On T3-T4 Wei is seated on the open end chair; keep the friend's reserved chair & cardigan visible behind center-left!
          drawCafeWoodChair(g, tx - lh * 0.04, baseY - lh * 0.06, lh * 0.88, -1, true);
        }
        break;
      }

      case 'lobby_door_ajar': {
        // l5-conv-2 T4: when Wei says "Yes please, thank you!" after Emma offers to get the door,
        // show a warm sunlit ajar opening along the right edge of the lobby entrance!
        if (turnNum >= 4) {
          const dx = Math.min(w - 34 * s, rx + rh * 0.26);
          const dh = Math.min(h * 0.62, size * 0.78);
          const dy = baseY - dh;
          g.save();
          // Warm outdoor daylight sliver pouring through the opened lobby door
          g.fillStyle = 'rgba(255, 245, 214, 0.58)';
          g.fillRect(dx, dy, 26 * s, dh);
          // Angled open glass-and-wood door leaf swung ajar
          roundBox(g, dx + 14 * s, dy + 4 * s, 14 * s, dh - 6 * s, 2 * s, '#d8ccb8', lw * 0.9);
          roundBox(g, dx + 17 * s, dy + 14 * s, 8 * s, dh * 0.48, 1.5 * s, '#dbe7ec', lw * 0.65);
          // Silver door push bar
          roundBox(g, dx + 15 * s, dy + dh * 0.54, 12 * s, 4 * s, 1.5 * s, '#8d9296', lw * 0.6);
          g.restore();
        }
        break;
      }

      case 'q2_slides_screen':
      case 'q2_qa_slides_screen': {
        // Wall-mounted presentation display:
        // - q2_slides_screen (l96-conv-1): Slide 3 Q2 May Signups bar chart + T1-T2 terracotta laser cursor on May bar -> T3-T4 sage 2x referral highlight!
        // - q2_qa_slides_screen (l96-conv-2): T1-T2 Slide 6 closing Overview bullets -> T3-T4 switches BACK to Slide 5 Q4 Retention curve!
        const sw = Math.min(w * 0.34, size * 0.56);
        const sh = sw * 0.62;
        const sx = center - sw * 0.5;
        const sy = Math.max(18, baseY - size * 0.96);
        roundBox(g, sx - 5 * s, sy - 5 * s, sw + 10 * s, sh + 10 * s, 6 * s, '#3d3733', lw);
        roundBox(g, sx, sy, sw, sh, 3 * s, '#faf5ea', lw * 0.85);

        const isQa = tag === 'q2_qa_slides_screen';
        if (isQa && turnNum <= 2) {
          // Slide 6: High-level Overview / Q&A summary bullets
          roundBox(g, sx + sw * 0.06, sy + sh * 0.10, sw * 0.42, sh * 0.11, 2 * s, '#dce5ea', 0);
          roundBox(g, sx + sw * 0.74, sy + sh * 0.10, sw * 0.19, sh * 0.11, 3 * s, '#6d8394', 0);
          for (let i = 0; i < 4; i++) {
            const by = sy + sh * (0.31 + i * 0.14);
            g.save();
            g.fillStyle = '#6d9276';
            g.beginPath();
            g.arc(sx + sw * 0.14, by + sh * 0.035, 3.2 * s, 0, Math.PI * 2);
            g.fill();
            g.restore();
            roundBox(g, sx + sw * 0.21, by, sw * (i % 2 === 0 ? 0.62 : 0.48), sh * 0.07, 2 * s, '#c6bfb2', 0);
          }
          break;
        }

        if (isQa && turnNum >= 3) {
          // Slide 5 (stepped back on T3!): Q4 Retention rising line curve!
          roundBox(g, sx + sw * 0.06, sy + sh * 0.10, sw * 0.44, sh * 0.11, 2 * s, '#dbe8df', 0);
          roundBox(g, sx + sw * 0.74, sy + sh * 0.10, sw * 0.19, sh * 0.11, 3 * s, '#5d8c66', 0);
          const axX = sx + sw * 0.12;
          const axBot = sy + sh * 0.84;
          const axW = sw * 0.76;
          const axH = sh * 0.50;
          g.save();
          g.strokeStyle = '#6d655f';
          g.lineWidth = Math.max(1, 1.2 * s);
          g.beginPath();
          g.moveTo(axX, axBot - axH);
          g.lineTo(axX, axBot);
          g.lineTo(axX + axW, axBot);
          g.stroke();
          // Smooth Q4 retention curve with data nodes
          const pts: readonly [number, number][] = [
            [axX + axW * 0.08, axBot - axH * 0.36],
            [axX + axW * 0.36, axBot - axH * 0.54],
            [axX + axW * 0.64, axBot - axH * 0.70],
            [axX + axW * 0.90, axBot - axH * 0.88],
          ];
          g.strokeStyle = '#4e8362';
          g.lineWidth = Math.max(2.0, 2.6 * s);
          g.beginPath();
          g.moveTo(pts[0]![0], pts[0]![1]);
          for (let i = 1; i < pts.length; i++) g.lineTo(pts[i]![0], pts[i]![1]);
          g.stroke();
          for (const [px, py] of pts) {
            g.fillStyle = '#faf5ea';
            g.strokeStyle = '#4e8362';
            g.lineWidth = Math.max(1.4, 1.8 * s);
            g.beginPath();
            g.arc(px, py, 3.6 * s, 0, Math.PI * 2);
            g.fill();
            g.stroke();
          }
          g.restore();
          break;
        }

        // Slide 3 (l96-conv-1): Q2 Signups bar chart jumping in May
        roundBox(g, sx + sw * 0.06, sy + sh * 0.10, sw * 0.36, sh * 0.10, 2 * s, '#dce5ea', 0);
        roundBox(g, sx + sw * 0.72, sy + sh * 0.10, sw * 0.21, sh * 0.11, 3 * s, '#c8735b', 0);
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
          { f: 0.86, col: turnNum >= 3 ? '#4c885f' : '#6d9276' }, // May signup jump!
          { f: 0.92, col: '#6d9276' },
        ];
        const bw = axW / 6.2;
        bars.forEach((b, idx) => {
          const bx = axX + axW * (0.09 + idx * 0.23);
          const bh = axH * b.f;
          roundBox(g, bx, axBot - bh, bw, bh, 2 * s, b.col, lw * 0.65);
        });
        g.strokeStyle = '#c4634c';
        g.lineWidth = Math.max(1.3, 1.8 * s);
        g.beginPath();
        g.moveTo(axX + axW * 0.16, axBot - axH * 0.42);
        g.lineTo(axX + axW * 0.40, axBot - axH * 0.52);
        g.lineTo(axX + axW * 0.62, axBot - axH * 0.92);
        g.lineTo(axX + axW * 0.85, axBot - axH * 0.98);
        g.stroke();
        // Turn-aware cursor / referral highlight over the May spike bar!
        const mayX = axX + axW * 0.55 + bw * 0.5;
        const mayTopY = axBot - axH * 0.86;
        if (turnNum <= 2) {
          // Terracotta laser cursor dot + halo tracking May bar ("If you follow my cursor on this chart...")
          g.fillStyle = 'rgba(200, 96, 72, 0.28)';
          g.beginPath();
          g.arc(mayX, mayTopY - 2 * s, 7.5 * s, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#c85842';
          g.beginPath();
          g.arc(mayX, mayTopY - 2 * s, 3.2 * s, 0, Math.PI * 2);
          g.fill();
        } else {
          // T3-T4: sage referral conversion highlight pill above May spike
          roundBox(g, mayX - 13 * s, mayTopY - 15 * s, 26 * s, 11 * s, 4 * s, '#5d8c66', lw * 0.6);
          g.fillStyle = '#faf5ea';
          g.fillRect(mayX - 7 * s, mayTopY - 11 * s, 5 * s, 3 * s);
          g.fillRect(mayX + 1 * s, mayTopY - 11 * s, 6 * s, 3 * s);
        }
        g.restore();
        break;
      }

      case 'neon_lime_wall_patch': {
        // l143-conv-2: neon-lime wall paint patch T1-T4; on T4 adds a grounded sage-green paint sample swatch taped right beside it!
        const pw = size * 0.25;
        const ph = size * 0.22;
        const px = center - pw * (turnNum >= 4 ? 0.72 : 0.5);
        const py = baseY - size * 0.78;
        g.save();
        g.fillStyle = '#c2ec4b';
        g.strokeStyle = '#89ad28';
        g.lineWidth = Math.max(1.1, 1.5 * s);
        g.beginPath();
        g.roundRect(px, py, pw, ph, 4 * s);
        g.fill();
        g.stroke();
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

        if (turnNum >= 4) {
          // T4 ("What about the sage green?"): calm sage-green paint sample card taped right next to the neon-lime patch!
          const sx0 = px + pw + 10 * s;
          const sw0 = size * 0.15;
          const sh0 = size * 0.18;
          roundBox(g, sx0, py + 6 * s, sw0, sh0, 3 * s, '#f6f1e6', lw * 0.85);
          roundBox(g, sx0 + 4 * s, py + 11 * s, sw0 - 8 * s, sh0 - 16 * s, 2 * s, '#8aa58e', lw * 0.65);
          // Cream painter's tape strip holding swatch cleanly on the wall
          roundBox(g, sx0 + sw0 * 0.28, py + 2 * s, sw0 * 0.44, 6 * s, 1.5 * s, '#e5d8bc', lw * 0.6);
        }

        // Open sample paint can + brush on floor drop-cloth between them
        const cx = center;
        roundBox(g, cx - 28 * s, baseY - 6 * s, 56 * s, 8 * s, 2 * s, '#ebe2d0', lw * 0.75);
        roundBox(g, cx - 12 * s, baseY - 30 * s, 24 * s, 25 * s, 3 * s, '#d8d4cc', lw);
        roundBox(g, cx - 12 * s, baseY - 22 * s, 24 * s, 10 * s, 1 * s, '#c2ec4b', lw * 0.7);
        g.save();
        g.translate(cx + 16 * s, baseY - 12 * s);
        g.rotate(0.42);
        roundBox(g, -3 * s, -22 * s, 6 * s, 18 * s, 2 * s, '#b88354', lw * 0.8);
        roundBox(g, -4 * s, -28 * s, 8 * s, 7 * s, 1.5 * s, '#c2ec4b', lw * 0.8);
        g.restore();
        break;
      }

      case 'wall_thermostat': {
        // l26-conv-2: wall-mounted digital thermostat shifting from warm amber (T1-T2) to cool sage 72° (T3-T4)
        const tx = center;
        const ty = baseY - size * 0.64;
        roundBox(g, tx - 17 * s, ty - 14 * s, 34 * s, 28 * s, 6 * s, '#f2ece0', lw);
        const cool = turnNum >= 3;
        roundBox(g, tx - 12 * s, ty - 9 * s, 24 * s, 18 * s, 4 * s, cool ? '#6d9b8f' : '#d6975c', lw * 0.7);
        // Subtle temperature indicator bar inside screen
        roundBox(g, tx - 7 * s, ty - 2 * s, cool ? 10 * s : 15 * s, 4 * s, 1.5 * s, '#faf6ee', 0);
        break;
      }

      case 'hall_laundry_door': {
        // l56-conv-1: apartment hall closet door closed (T1-T3) -> swings open revealing stacked washer/dryer on T4!
        const dw = size * 0.25;
        const dh = size * 0.66;
        const dx = center - dw * 0.5;
        const dy = baseY - dh;
        if (turnNum <= 3) {
          roundBox(g, dx, dy, dw, dh, 3 * s, '#e8dfd0', lw);
          roundBox(g, dx + 7 * s, dy + 10 * s, dw - 14 * s, dh * 0.36, 2 * s, '#dfd5c3', lw * 0.65);
          roundBox(g, dx + 7 * s, dy + dh * 0.52, dw - 14 * s, dh * 0.38, 2 * s, '#dfd5c3', lw * 0.65);
          g.save();
          g.fillStyle = '#a8844c';
          g.beginPath();
          g.arc(dx + dw - 10 * s, dy + dh * 0.54, 3 * s, 0, Math.PI * 2);
          g.fill();
          g.restore();
        } else {
          // Open hall closet alcove with stacked white front-load washer & dryer!
          roundBox(g, dx, dy, dw, dh, 3 * s, '#c6bfb2', lw);
          // Bottom washer + top dryer
          for (const uy of [dy + dh * 0.52, dy + dh * 0.14]) {
            roundBox(g, dx + 5 * s, uy, dw - 10 * s, dh * 0.36, 3 * s, '#f6f3ec', lw * 0.85);
            g.save();
            g.fillStyle = '#536470';
            g.strokeStyle = INK;
            g.lineWidth = lw * 0.8;
            g.beginPath();
            g.arc(dx + dw * 0.5, uy + dh * 0.20, dw * 0.24, 0, Math.PI * 2);
            g.fill();
            g.stroke();
            g.restore();
          }
          // Swung-open closet door leaf on left edge
          roundBox(g, dx - 16 * s, dy + 4 * s, 16 * s, dh - 4 * s, 2 * s, '#e8dfd0', lw * 0.85);
        }
        break;
      }

      case 'cafe_music_notes': {
        // l132-conv-2: upper cafe wall speaker with drifting throwback music notes on T1-T2 ("Hear this song?")
        const sx0 = center;
        const sy0 = Math.max(24, baseY - size * 0.90);
        roundBox(g, sx0 - 15 * s, sy0 - 10 * s, 30 * s, 20 * s, 4 * s, '#3d3936', lw * 0.9);
        g.save();
        g.fillStyle = '#58534e';
        g.beginPath();
        g.arc(sx0, sy0, 5.5 * s, 0, Math.PI * 2);
        g.fill();
        g.restore();
        if (turnNum <= 2) {
          const drift = (step % 4) * 2.5 * s;
          drawMusicNote(g, sx0 - 24 * s, sy0 + 6 * s - drift * 0.5, s * 0.95, '#4c7557');
          drawMusicNote(g, sx0 + 22 * s, sy0 + 4 * s - drift * 0.35, s * 0.85, '#c27158');
          if (turnNum === 1) {
            drawMusicNote(g, sx0 + 4 * s, sy0 + 22 * s - drift * 0.4, s * 0.8, '#667f92');
          }
        }
        break;
      }

      case 'entry_chair_coat': {
        // l28-conv-1:
        // T1: empty entry chair (no coat yet!).
        // T2: Sam kicks off sneakers onto entry mat (chair still empty!).
        // T3-T4: Sam throws his coat onto the chair ("Just throw your coat on that chair").
        const chairX = Math.max(w * 0.12, lx - lh * 0.28);
        drawCafeWoodChair(g, chairX, baseY - 2, lh * 0.84, 1, turnNum >= 3);
        if (turnNum >= 2) {
          // Grounded kicked-off sneakers neatly paired on the apartment entry mat
          const matX = Math.min(w - 34 * s, rx + rh * 0.20);
          roundBox(g, matX - 24 * s, baseY - 6 * s, 48 * s, 7 * s, 2 * s, '#9c7c5c', lw * 0.8);
          roundBox(g, matX - 16 * s, baseY - 12 * s, 16 * s, 8 * s, 3 * s, '#e8e2d4', lw * 0.8);
          roundBox(g, matX + 2 * s, baseY - 11 * s, 16 * s, 8 * s, 3 * s, '#e8e2d4', lw * 0.8);
        }
        break;
      }

      case 'coffee_table_pasta_shelf': {
        const shW = size * 0.30;
        const shX = center - shW * 0.5;
        const shY = baseY - size * 0.80;
        roundBox(g, shX, shY, shW, 9 * s, 2.5 * s, '#b68556', lw);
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
        roundBox(g, center - 18 * s, ty - 7 * s, 26 * s, 7 * s, 1.5 * s, '#7b9480', lw * 0.75);
        break;
      }

      case 'weight_bench': {
        const bw = size * 0.42;
        const bx = center - bw * 0.5;
        const by = baseY - size * 0.19;
        softShadow(g, center, baseY - 1, bw * 0.52, 6 * s);
        roundBox(g, bx + bw * 0.12, by + 10 * s, 8 * s, baseY - by - 11 * s, 2 * s, '#565c62', lw);
        roundBox(g, bx + bw * 0.80, by + 10 * s, 8 * s, baseY - by - 11 * s, 2 * s, '#565c62', lw);
        roundBox(g, bx, by, bw, 14 * s, 5 * s, '#454e57', lw);
        for (const dx of [-bw * 0.25, bw * 0.25]) {
          roundBox(g, center + dx - 12 * s, baseY - 10 * s, 24 * s, 4 * s, 1.5 * s, '#6d7378', lw * 0.8);
          roundBox(g, center + dx - 16 * s, baseY - 15 * s, 7 * s, 14 * s, 2 * s, '#3b4045', lw * 0.8);
          roundBox(g, center + dx + 9 * s, baseY - 15 * s, 7 * s, 14 * s, 2 * s, '#3b4045', lw * 0.8);
        }
        break;
      }

      case 'park_bench_tote': {
        // l33-conv-2: bare slatted park bench on T1-T2; open tote bag + Band-Aid box appear on T3-T4!
        const bw = size * 0.54;
        const bx = center - bw * 0.5;
        const seatY = baseY - size * 0.21;
        softShadow(g, center, baseY - 2, bw * 0.52, 6 * s);
        roundBox(g, bx + 8 * s, seatY - 26 * s, 7 * s, baseY - seatY + 24 * s, 2 * s, '#464d4a', lw);
        roundBox(g, bx + bw - 15 * s, seatY - 26 * s, 7 * s, baseY - seatY + 24 * s, 2 * s, '#464d4a', lw);
        roundBox(g, bx, seatY - 28 * s, bw, 10 * s, 3 * s, '#b68456', lw);
        roundBox(g, bx, seatY - 14 * s, bw, 10 * s, 3 * s, '#c29060', lw);
        roundBox(g, bx - 4 * s, seatY, bw + 8 * s, 11 * s, 3 * s, '#b68456', lw);
        if (turnNum >= 3) {
          drawKraftBag(g, center - bw * 0.16, seatY + 1, 28 * s, 30 * s, lw * 0.85, '#eee4d2');
          roundBox(g, center - bw * 0.16 - 5 * s, seatY - 35 * s, 11 * s, 10 * s, 2 * s, '#c86855', lw * 0.7);
        }
        break;
      }

      case 'theater_seats': {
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
        const mw = size * 0.28;
        const mh = size * 0.46;
        const mx = center - mw * 0.5;
        const my = baseY - mh - size * 0.16;
        softShadow(g, center, baseY - 1, mw * 0.42, 5 * s);
        roundBox(g, center - 7 * s, my + mh - 4 * s, 14 * s, baseY - (my + mh) + 3 * s, 2 * s, '#4a4d4c', lw);
        roundBox(g, mx, my, mw, mh, 6 * s, '#3b4a42', lw);
        roundBox(g, mx + 6 * s, my + 8 * s, mw - 12 * s, mh * 0.58, 3 * s, '#f6efe2', lw * 0.75);
        g.save();
        g.fillStyle = '#5c534c';
        for (let i = 0; i < 4; i++) {
          g.fillRect(mx + 12 * s, my + (18 + i * 14) * s, mw * (i % 2 === 0 ? 0.58 : 0.46), 3.5 * s);
        }
        roundBox(g, center - 14 * s, my + mh * 0.73, 28 * s, 20 * s, 3 * s, '#2e3532', lw * 0.75);
        g.restore();
        break;
      }

      case 'living_couch': {
        const sw = Math.min(w * 0.82, size * 1.18);
        const sh = size * 0.44;
        const sx = center - sw * 0.5;
        const sy = baseY - sh;
        softShadow(g, center, baseY - 1, sw * 0.50, 7 * s);
        roundBox(g, sx + sw * 0.06, baseY - 12 * s, 10 * s, 12 * s, 2 * s, '#8c613b', lw * 0.85);
        roundBox(g, sx + sw * 0.94 - 10 * s, baseY - 12 * s, 10 * s, 12 * s, 2 * s, '#8c613b', lw * 0.85);
        roundBox(g, sx + sw * 0.06, sy, sw * 0.88, sh * 0.62, 12 * s, '#8e9e8b', lw);
        roundBox(g, sx + sw * 0.04, sy + sh * 0.46, sw * 0.92, sh * 0.44, 8 * s, '#7d8e7b', lw);
        roundBox(g, sx, sy + sh * 0.30, sw * 0.09, sh * 0.60, 8 * s, '#879884', lw);
        roundBox(g, sx + sw * 0.91, sy + sh * 0.30, sw * 0.09, sh * 0.60, 8 * s, '#879884', lw);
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
          g.fillStyle = turnNum >= 4 ? '#73c686' : '#e0b356';
          g.beginPath();
          g.arc(rx0 + 8 * s, ry0 + 6 * s, 2.2 * s, 0, Math.PI * 2);
          g.arc(rx0 + 15 * s, ry0 + 6 * s, 2.2 * s, 0, Math.PI * 2);
          g.fill();
          if (turnNum >= 3) {
            // Subtle white SSID sticker tag under router on T3-T4
            roundBox(g, rx0 + 19 * s, ry0 + 3 * s, 10 * s, 6 * s, 1 * s, '#faf6ee', lw * 0.5);
          }
          g.restore();
        }
        break;
      }

      case 'luggage_suitcase':
      case 'uber_suitcase_trunk': {
        // Turn-aware airport checkin (l64-conv-1): suitcase checked behind counter on T4!
        if (tag === 'luggage_suitcase' && hasTag('airport_checkin_counter') && turnNum >= 4) {
          break;
        }
        const isUber = tag === 'uber_suitcase_trunk';
        const isHotel = hasTag('hotel_checkin_counter');
        // Shift suitcase closer to open trunk on l62-conv-1 T4 or hotel desk on l66-conv-1 T4
        const sx = isUber && turnNum >= 4
          ? Math.max(center + 14 * s, rx - rh * 0.04)
          : isHotel && turnNum >= 4
            ? Math.max(center + 28 * s, rx - rh * 0.04)
            : Math.min(w - 38 * s, rx + rh * 0.24);
        const showTag = hasTag('airport_checkin_counter')
          ? turnNum >= 2
          : isHotel
            ? turnNum >= 4
            : true;
        drawSuitcase(g, sx, baseY, s * 1.05, '#5e7688', showTag);
        if (isUber) {
          // Grounded cream-white rideshare sedan rear + wheel + blinking amber hazard light;
          // Trunk lid stays CLOSED on T1-T3 and POPS WIDE OPEN on T4 ("Trunk's open!")!
          const carW = Math.min(w * 0.21, size * 0.36);
          const carTop = baseY - size * 0.34;
          const carH = size * 0.27;
          softShadow(g, carW * 0.45, baseY - 1, carW * 0.52, 6 * s);
          roundBox(g, -12 * s, carTop, carW + 12 * s, carH, 12 * s, '#ebe6dc', lw);
          roundBox(g, -12 * s, baseY - size * 0.12, carW + 12 * s, size * 0.06, 4 * s, '#cfc8bc', lw * 0.8);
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
          if (turnNum >= 4) {
            // T4: trunk lid popped wide open!
            g.fillStyle = '#dfd9cd';
            g.beginPath();
            g.moveTo(carW * 0.44, carTop + 2);
            g.lineTo(carW * 0.96, carTop - size * 0.20);
            g.lineTo(carW * 1.04, carTop - size * 0.15);
            g.lineTo(carW * 0.64, carTop + 6);
            g.closePath();
            g.fill();
            g.stroke();
          } else {
            // T1-T3: sleek closed trunk seam line
            g.strokeStyle = '#9a9286';
            g.lineWidth = lw * 0.8;
            g.beginPath();
            g.moveTo(carW * 0.52, carTop + 4);
            g.lineTo(carW - 6 * s, carTop + 10 * s);
            g.stroke();
          }
          // Tail lamp + warm blinking amber hazard light
          roundBox(g, carW - 22 * s, carTop + carH * 0.24, 17 * s, 9 * s, 3 * s, '#d86e56', lw * 0.8);
          roundBox(g, carW - 14 * s, carTop + carH * 0.26, 8 * s, 6 * s, 2 * s, step % 2 === 0 ? '#f6c44f' : '#c9973e', lw * 0.6);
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
        // l36-conv-2: paddle visible by wall on T1-T4; Kenji's blue gym duffel drops by the wall on T3-T4 ("drop my bag by the wall")!
        const gx = Math.max(w * 0.08, lx - lh * 0.26);
        const gw = 60 * s;
        const gh = 32 * s;
        if (turnNum >= 3) {
          softShadow(g, gx, baseY - 1, gw * 0.55, 5 * s);
          roundBox(g, gx - gw * 0.5, baseY - gh, gw, gh, 9 * s, '#4d647a', lw);
        }
        g.save();
        g.translate(gx + (turnNum >= 3 ? gw * 0.32 : 0), baseY - (turnNum >= 3 ? gh + 12 * s : 22 * s));
        g.rotate(0.26);
        roundBox(g, -11 * s, -16 * s, 22 * s, 24 * s, 7 * s, '#d9a452', lw * 0.9);
        roundBox(g, -3 * s, 8 * s, 6 * s, 12 * s, 2 * s, '#363230', lw * 0.8);
        g.restore();
        break;
      }

      case 'party_cooler': {
        // l40-conv-1: closed cooler T1-T2 -> lid tilts open on T3 ("Grab a cider") -> bottle shifts right on T4!
        const cx = center;
        const cw = 64 * s;
        const ch = 46 * s;
        softShadow(g, cx, baseY - 1, cw * 0.55, 5.5 * s);
        roundBox(g, cx - cw * 0.5, baseY - ch, cw, ch, 6 * s, '#c36350', lw);
        g.save();
        if (turnNum === 3) {
          g.translate(cx - cw * 0.52, baseY - ch - 2 * s);
          g.rotate(-0.34);
          roundBox(g, 0, -10 * s, cw * 1.04, 11 * s, 4 * s, '#f6efe2', lw);
        } else {
          roundBox(g, cx - cw * 0.53, baseY - ch - 8 * s, cw * 1.06, 12 * s, 4 * s, '#f6efe2', lw);
        }
        g.restore();
        const bottles = turnNum >= 4 ? [14] : [-10, 10];
        for (const bx of bottles) {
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
        // Nudge chip bowl toward Alex on T4 ("Grab some chips!")
        drawChipBowl(g, cx + (turnNum >= 4 ? -6 * s : 0), baseY - th - 2 * s, s * (turnNum >= 4 ? 0.94 : 0.85));
        break;
      }

      case 'snapped_umbrella': {
        // l144-conv-1: T1 animated shake-off water droplets -> T2 tilted showing crooked broken navy ribs -> T3-T4 settled leaning
        const ux = Math.min(w - 30 * s, rx + rh * 0.19);
        g.save();
        g.fillStyle = 'rgba(120, 152, 176, 0.30)';
        g.beginPath();
        g.ellipse(ux, baseY - 1, 22 * s, 4.5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.translate(ux, baseY - 2);
        if (turnNum === 2) g.rotate(-0.16);
        g.strokeStyle = INK;
        g.lineWidth = lw * 1.1;
        g.lineCap = 'round';
        g.beginPath();
        g.moveTo(-4 * s, 0);
        g.lineTo(4 * s, -46 * s);
        g.lineTo(16 * s, -80 * s);
        g.stroke();
        g.fillStyle = '#485d72';
        g.beginPath();
        g.moveTo(4 * s, -44 * s);
        g.lineTo(28 * s, -56 * s);
        g.lineTo(15 * s, -26 * s);
        g.closePath();
        g.fill();
        g.stroke();
        g.beginPath();
        g.arc(19 * s, -80 * s, 5 * s, Math.PI, 0);
        g.stroke();
        if (turnNum === 1) {
          // Crisp shake-off rain droplets flying from wet umbrella!
          g.fillStyle = '#6c95b0';
          const dropOff = (step % 2) * 3 * s;
          for (const [dx, dy] of [[-12, -32], [22, -38], [28, -22]] as const) {
            g.beginPath();
            g.arc(dx * s + dropOff, dy * s + dropOff, 2.2 * s, 0, Math.PI * 2);
            g.fill();
          }
        }
        g.restore();
        break;
      }

      case 'clothes_rack_shoes': {
        // l50-conv-2: T1-T3 1 jacket on rack + go-back sweater resting on right shoebox; T4 go-back hangs on rack!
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
        roundBox(g, rx0 + 8 * s, baseY - rh0 + 12 * s, 22 * s, 46 * s, 4 * s, '#6c7e8c', lw * 0.85);
        if (turnNum >= 4) {
          roundBox(g, rx0 + 26 * s, baseY - rh0 + 14 * s, 22 * s, 44 * s, 4 * s, '#b87a5e', lw * 0.85);
        }
        g.restore();
        roundBox(g, center - 18 * s, baseY - 18 * s, 36 * s, 18 * s, 2.5 * s, '#d9c6aa', lw * 0.9);
        roundBox(g, center - 19 * s, baseY - 22 * s, 38 * s, 6 * s, 2 * s, '#c86f56', lw * 0.8);
        if (turnNum <= 3) {
          // Folded go-back garment resting atop the shoebox ready to hang on T4
          roundBox(g, center - 14 * s, baseY - 31 * s, 28 * s, 9 * s, 3 * s, '#b87a5e', lw * 0.8);
        }
        break;
      }

      case 'overhead_bin': {
        // l64-conv-2: T1 open bin with Sam's navy bag -> T2 Jisoo's green backpack stowed inside -> T3-T4 bin closed neatly!
        g.save();
        const openBin = turnNum <= 2;
        g.fillStyle = openBin ? '#dcd4c6' : '#ede7dc';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(w, 0);
        g.lineTo(w, h * (openBin ? 0.16 : 0.14));
        g.quadraticCurveTo(w * 0.5, h * (openBin ? 0.22 : 0.20), 0, h * (openBin ? 0.16 : 0.14));
        g.closePath();
        g.fill();
        g.stroke();
        if (openBin) {
          // Open recessed bin cavity showing Sam's navy bag (T1-T2) + Jisoo's green backpack tucked in beside it (T2)!
          roundBox(g, w * 0.26, h * 0.03, w * 0.48, h * 0.13, 5 * s, '#52504c', lw * 0.8);
          roundBox(g, w * 0.30, h * 0.05, w * 0.17, h * 0.095, 4 * s, '#4c657c', lw * 0.8);
          if (turnNum === 2) {
            roundBox(g, w * 0.50, h * 0.05, w * 0.18, h * 0.095, 5 * s, '#5c7261', lw * 0.8);
          }
        } else {
          for (const frac of [0.24, 0.50, 0.76]) {
            roundBox(g, w * frac - 16 * s, h * 0.11, 32 * s, 6 * s, 2 * s, '#8d8780', lw * 0.7);
          }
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
 * (cleanly grounded at floor, counter, or dash level — never obscuring character faces or floating mid-air!).
 */
export function paintForegroundSceneProps(
  props: readonly ScenePropTag[] | undefined,
  ctx: ScenePropContext,
): void {
  if (!props || props.length === 0) return;
  const { g, w, h, lx, lh, rx, ry, rh, center, baseY, size, step, turnNum } = ctx;
  const s = size / 340;
  const lw = Math.max(1.15, 1.65 * s);
  const hasTag = (t: ScenePropTag) => props.includes(t);

  for (const tag of props) {
    switch (tag) {
      case 'campus_notes_bench': {
        // l80-conv-1: grounded campus stone bench/ledge holding Hannah's Chapter 4 spiral notebook
        // T1-T2 on Hannah's left side -> T3-T4 shifts right to Kenji's side ("Want my notes?" -> "Yes, please!")
        const cw = Math.min(w * 0.44, size * 0.54);
        const ch = size * 0.28;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#cfc7ba', '#e7e0d4');
        const nx = turnNum >= 3 ? center + cw * 0.16 : center - cw * 0.24;
        roundBox(g, nx - 16 * s, topY - 12 * s, 32 * s, 12 * s, 2 * s, '#6c8aa3', lw * 0.85);
        roundBox(g, nx - 13 * s, topY - 14 * s, 26 * s, 5 * s, 1 * s, '#faf5ea', lw * 0.65);
        // Spiral rings
        g.save();
        g.fillStyle = '#474340';
        for (let i = 0; i < 4; i++) {
          g.fillRect(nx - 12 * s + i * 7 * s, topY - 14 * s, 2 * s, 4 * s);
        }
        g.restore();
        break;
      }

      case 'exam_turnin_desk': {
        // l82-conv-1: T1-T3 baseline 2 blue books / tray / 2 Scantrons -> T4 Wei turns all 3 in (stacks visibly increment!)
        const cw = Math.min(w * 0.52, size * 0.68);
        const ch = size * 0.34;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#caa074', '#dfc099');
        const count = turnNum >= 4 ? 3 : 2;
        for (let i = 0; i < count; i++) {
          roundBox(g, center - cw * 0.36 + (i === 2 ? 3 * s : 0), topY - (8 + i * 5) * s, 32 * s, 6 * s, 1.5 * s, i === 2 ? '#5984b0' : '#6f97bd', lw * 0.8);
        }
        // Wire cheat-sheet tray in middle
        roundBox(g, center - 18 * s, topY - 12 * s, 36 * s, 12 * s, 2 * s, '#5c6064', lw * 0.85);
        roundBox(g, center - 14 * s, topY - 15 * s, 28 * s, 6 * s, 1 * s, '#faf3e4', lw * 0.65);
        if (turnNum >= 4) {
          roundBox(g, center - 12 * s, topY - 19 * s, 25 * s, 5 * s, 1 * s, '#f2e8c8', lw * 0.65);
        }
        for (let i = 0; i < count; i++) {
          roundBox(g, center + cw * 0.16 + (i === 2 ? -2 * s : 0), topY - (7 + i * 4.5) * s, 30 * s, 5.5 * s, 1 * s, i === 2 ? '#cde0bc' : '#dfe8d4', lw * 0.75);
        }
        break;
      }

      case 'pickup_counter_pos': {
        // l91-conv-1: T1 idle POS -> T2-T3 active blue order lookup -> T4 green ready check + wrapped panini bag w/ ticket!
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#b98b60', '#efe4d4');
        roundBox(g, center + 10 * s, topY - 8 * s, 14 * s, 8 * s, 2 * s, '#46413e', lw * 0.8);
        roundBox(g, center + 4 * s, topY - 34 * s, 28 * s, 26 * s, 3 * s, '#35312e', lw);
        roundBox(g, center + 7 * s, topY - 31 * s, 22 * s, 19 * s, 2 * s, turnNum >= 2 ? '#d8edf5' : '#e8f0f2', lw * 0.65);
        if (turnNum === 2 || turnNum === 3) {
          // Highlighted panini order row on POS tablet
          roundBox(g, center + 9 * s, topY - 26 * s, 18 * s, 5 * s, 1 * s, '#638db0', 0);
          roundBox(g, center + 9 * s, topY - 19 * s, 14 * s, 4 * s, 1 * s, '#b8cbd4', 0);
        } else if (turnNum >= 4) {
          drawCheckBadge(g, center + 18 * s, topY - 21 * s, 6 * s, '#5d8c66', lw * 0.65);
        }
        drawTakeawayCup(g, center - cw * 0.12, topY + 1, s * 0.88, false);
        if (turnNum >= 4) {
          // Freshly spotted wrapped panini kraft bag + clipped order ticket on pickup pass!
          drawKraftBag(g, center - cw * 0.30, topY + 1, 28 * s, 30 * s, lw * 0.85, '#d8b68c');
          roundBox(g, center - cw * 0.30 - 6 * s, topY - 24 * s, 12 * s, 10 * s, 1 * s, '#faf5ea', lw * 0.65);
        } else {
          roundBox(g, center - cw * 0.28, topY - 14 * s, 16 * s, 14 * s, 1.5 * s, '#faf5ea', lw * 0.75);
        }
        break;
      }

      case 'cafe_refund_counter': {
        // l55-conv-1: cafe counter with POS + Asha's statement phone (T1 & T3) -> T4 POS green refunded check + refund slip!
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#b98b60', '#efe4d4');
        roundBox(g, center - 24 * s, topY - 8 * s, 14 * s, 8 * s, 2 * s, '#46413e', lw * 0.8);
        roundBox(g, center - 30 * s, topY - 34 * s, 28 * s, 26 * s, 3 * s, '#35312e', lw);
        roundBox(g, center - 27 * s, topY - 31 * s, 22 * s, 19 * s, 2 * s, '#e8f0f2', lw * 0.65);
        if (turnNum >= 4) {
          drawCheckBadge(g, center - 16 * s, topY - 21 * s, 6 * s, '#5d8c66', lw * 0.65);
          roundBox(g, center + 10 * s, topY - 15 * s, 16 * s, 15 * s, 1.5 * s, '#faf5ea', lw * 0.75);
        } else if (turnNum === 1 || turnNum === 3) {
          drawSmartphone(g, center + 18 * s, topY - 15 * s, s * 0.85, -0.14, 'feed');
        }
        break;
      }

      case 'gas_register_counter': {
        // l63-conv-1: convenience store register + card reader: T1-T2 idle -> T3 card tapped -> T4 green approved!
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#c6bfb2', '#ece6da');
        roundBox(g, center - 24 * s, topY - 26 * s, 26 * s, 26 * s, 3 * s, '#43484c', lw * 0.9);
        roundBox(g, center - 21 * s, topY - 22 * s, 20 * s, 12 * s, 1.5 * s, '#d8e6ee', lw * 0.55);
        // Card terminal on right side of register
        roundBox(g, center + 14 * s, topY - 16 * s, 18 * s, 16 * s, 3 * s, '#383c40', lw * 0.9);
        if (turnNum === 3) {
          roundBox(g, center + 20 * s, topY - 26 * s, 18 * s, 11 * s, 2 * s, '#6384a6', lw * 0.8);
        } else if (turnNum >= 4) {
          drawCheckBadge(g, center + 23 * s, topY - 9 * s, 5.5 * s, '#5d8c66', lw * 0.6);
        }
        break;
      }

      case 'hotel_checkin_counter': {
        // l66-conv-1: sleek hotel front desk (NO apartment keys!)
        // T1 clean desk -> T2 Asha slides ID + credit card -> T3 processing -> T4 cards back + cream bag-storage ticket!
        const cw = Math.min(w * 0.50, size * 0.62);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#9a7a5c', '#efe7da');
        roundBox(g, center - 32 * s, topY - 24 * s, 24 * s, 19 * s, 2.5 * s, '#3b4248', lw * 0.9);
        roundBox(g, center - 29 * s, topY - 21 * s, 18 * s, 13 * s, 1.5 * s, '#d8e6ee', lw * 0.55);
        if (turnNum === 2 || turnNum === 3) {
          const cx0 = turnNum === 2 ? center + 12 * s : center - 2 * s;
          roundBox(g, cx0, topY - 10 * s, 18 * s, 10 * s, 2 * s, '#f6efe2', lw * 0.8);
          roundBox(g, cx0 + 14 * s, topY - 12 * s, 16 * s, 10 * s, 2 * s, '#5f7f9e', lw * 0.8);
        } else if (turnNum >= 4) {
          // Cream baggage-claim storage ticket on Asha's right side
          roundBox(g, center + 14 * s, topY - 13 * s, 22 * s, 13 * s, 2 * s, '#f5e8cc', lw * 0.85);
          roundBox(g, center + 17 * s, topY - 10 * s, 12 * s, 3 * s, 1 * s, '#c86f58', 0);
        }
        break;
      }

      case 'bowl_counter': {
        // l43-conv-1: T1-T2 base greens/rice bowl (no ranch cup yet) -> T3 toppings added -> T4 lidded white ranch cup slides right!
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d5c7b2', '#f1eadc');
        g.save();
        g.fillStyle = '#7f9c6d';
        g.beginPath();
        g.ellipse(center - 10 * s, topY - 12 * s, 18 * s, 7 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.85;
        g.stroke();
        if (turnNum >= 3) {
          // Added chicken/roasted toppings on T3-T4
          g.fillStyle = '#c88352';
          g.beginPath();
          g.ellipse(center - 12 * s, topY - 14 * s, 8 * s, 3.5 * s, 0, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#e0be66';
          g.beginPath();
          g.arc(center - 2 * s, topY - 13 * s, 3 * s, 0, Math.PI * 2);
          g.fill();
        }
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
        if (turnNum >= 4) {
          // Lidded white ranch cup handed across on T4!
          roundBox(g, center + 20 * s, topY - 11 * s, 13 * s, 11 * s, 2 * s, '#faf6ee', lw * 0.8);
          roundBox(g, center + 19 * s, topY - 14 * s, 15 * s, 3.5 * s, 1.5 * s, '#dde6e8', lw * 0.7);
        }
        break;
      }

      case 'takeout_counter': {
        // l43-conv-2: T1 empty counter -> T2-T3 kraft bag only (missing chips!) -> T4 red chip bag tucked right in!
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d5c7b2', '#f1eadc');
        if (turnNum >= 2) {
          drawKraftBag(g, center + (turnNum >= 3 ? 4 * s : -10 * s), topY + 1, 32 * s, 36 * s, lw * 0.9);
        }
        if (turnNum >= 4) {
          roundBox(g, center + 20 * s, topY - 24 * s, 19 * s, 24 * s, 3 * s, '#c86e55', lw * 0.85);
          roundBox(g, center + 23 * s, topY - 17 * s, 13 * s, 9 * s, 1.5 * s, '#f2d98e', lw * 0.6);
        }
        break;
      }

      case 'kitchen_compost_counter': {
        // l108-conv-2: T1 veggie scraps on board + closed green bin -> T2 bin lid tilts open -> T3-T4 clean board + closed bin!
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        roundBox(g, center + 8 * s, topY - 34 * s, 28 * s, 34 * s, 4 * s, '#6c9c6e', lw);
        g.save();
        if (turnNum === 2) {
          g.translate(center + 38 * s, topY - 35 * s);
          g.rotate(-0.55);
          roundBox(g, -32 * s, -5 * s, 32 * s, 7 * s, 3 * s, '#568358', lw);
        } else {
          roundBox(g, center + 6 * s, topY - 39 * s, 32 * s, 7 * s, 3 * s, '#568358', lw);
        }
        g.restore();
        roundBox(g, center - 38 * s, topY - 5 * s, 34 * s, 5 * s, 2 * s, '#c49460', lw * 0.85);
        if (turnNum <= 2) {
          const sx0 = turnNum === 2 ? center - 10 * s : center - 22 * s;
          g.save();
          g.fillStyle = '#7ba164';
          g.beginPath();
          g.ellipse(sx0, topY - 8 * s, 10 * s, 4 * s, 0, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        break;
      }

      case 'kitchen_prep_board': {
        // l29-conv-1: T1-T2 cutting board tucked right with whole peppers -> T3-T4 board centered with diced pepper cubes + knife!
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        const shift = turnNum <= 2 ? 12 * s : 0;
        roundBox(g, center - 34 * s + shift, topY - 6 * s, 64 * s, 6 * s, 2.5 * s, '#c3905c', lw);
        if (turnNum <= 2) {
          roundBox(g, center - 22 * s + shift, topY - 22 * s, 15 * s, 16 * s, 6 * s, '#cc5d4c', lw * 0.9);
          roundBox(g, center - 4 * s + shift, topY - 21 * s, 15 * s, 15 * s, 6 * s, '#e2b850', lw * 0.9);
        } else {
          // Diced bell pepper cubes + chef knife in action on T3-T4!
          for (const [dx, col] of [[-24, '#cc5d4c'], [-14, '#cc5d4c'], [-6, '#e2b850'], [2, '#e2b850']] as const) {
            roundBox(g, center + dx * s, topY - 12 * s, 7 * s, 6 * s, 1.5 * s, col, lw * 0.7);
          }
          roundBox(g, center + 12 * s, topY - 12 * s, 16 * s, 6 * s, 1.5 * s, '#cdd4d8', lw * 0.8);
          roundBox(g, center + 26 * s, topY - 12 * s, 10 * s, 5 * s, 1.5 * s, '#3d3632', lw * 0.8);
        }
        break;
      }

      case 'kitchen_skillet_stove': {
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#d9d3c8');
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
        // l30-conv-1: T1-T2 whole crispy pancake -> T3-T4 one tasting wedge separated toward Jake (left)!
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        g.save();
        g.fillStyle = '#f6f1e6';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.ellipse(center - 8 * s, topY - 4 * s, 26 * s, 7 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#d9a452';
        g.beginPath();
        g.ellipse(center - 6 * s, topY - 6 * s, turnNum >= 3 ? 15 * s : 19 * s, 5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        if (turnNum >= 3) {
          // Tasting wedge placed on small napkin on Jake's left side!
          roundBox(g, center - 42 * s, topY - 4 * s, 16 * s, 4 * s, 1 * s, '#faf6ee', lw * 0.65);
          g.fillStyle = '#dfae5a';
          g.beginPath();
          g.moveTo(center - 40 * s, topY - 5 * s);
          g.lineTo(center - 28 * s, topY - 5 * s);
          g.lineTo(center - 34 * s, topY - 12 * s);
          g.closePath();
          g.fill();
          g.stroke();
        }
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
        // l31-conv-1: T1-T2 pasta dish left + open spot beside it -> T3-T4 Jisoo's roasted veggies placed beside pasta + T4 drinks!
        const cw = Math.min(w * 0.54, size * 0.68);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        roundBox(g, center - cw * 0.36, topY - 14 * s, 34 * s, 14 * s, 3 * s, '#c8735b', lw * 0.9);
        roundBox(g, center - cw * 0.33, topY - 17 * s, 28 * s, 5 * s, 2 * s, '#e5c16d', lw * 0.7);
        if (turnNum >= 3) {
          roundBox(g, center - 12 * s, topY - 14 * s, 34 * s, 14 * s, 3 * s, '#6d8b74', lw * 0.9);
          roundBox(g, center - 9 * s, topY - 17 * s, 28 * s, 5 * s, 2 * s, '#d18249', lw * 0.7);
        }
        for (let i = 0; i < (turnNum >= 3 ? 2 : 3); i++) {
          roundBox(g, center + cw * 0.20, topY - (5 + i * 4) * s, 24 * s, 4 * s, 2 * s, '#f6efe2', lw * 0.75);
        }
        if (turnNum >= 4) {
          // Emma's drinks pitcher on right edge ("Just grabbing drinks!")
          roundBox(g, center + cw * 0.34, topY - 24 * s, 13 * s, 24 * s, 3 * s, '#c4dfe6', lw * 0.8);
        }
        break;
      }

      case 'grocery_chips_counter': {
        // l117-conv-2: T1 tiny chip bag on Momo's LEFT -> T2 center-right -> T3-T4 pasta box unpacked + Momo's phone!
        const cw = Math.min(w * 0.50, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#e5dccb', '#f4efe4');
        drawKraftBag(g, center - 16 * s, topY + 1, 28 * s, 34 * s, lw * 0.9);
        drawKraftBag(g, center + 12 * s, topY + 1, 26 * s, 30 * s, lw * 0.9);
        const chipX = turnNum === 1 ? center - 42 * s : center + 28 * s;
        roundBox(g, chipX, topY - 18 * s, 15 * s, 18 * s, 2.5 * s, '#cb6851', lw * 0.85);
        roundBox(g, chipX + 3 * s, topY - 13 * s, 9 * s, 6 * s, 1 * s, '#f2d98c', lw * 0.6);
        if (turnNum >= 3) {
          // Concert-ticket phone on Momo's left + pasta box unpacked on T4!
          drawSmartphone(g, center - 38 * s, topY - 14 * s, s * 0.78, 0.16, 'feed');
          if (turnNum >= 4) {
            roundBox(g, center - 4 * s, topY - 24 * s, 14 * s, 24 * s, 2 * s, '#4c7198', lw * 0.8);
            roundBox(g, center - 1 * s, topY - 16 * s, 8 * s, 8 * s, 1 * s, '#e8c468', 0);
          }
        }
        break;
      }

      case 'breakroom_carafe': {
        // l131-conv-1: T1 carafe tilted pouring dark coffee stream into mug -> T2-T4 upright carafe beside steaming full mug!
        const cw = Math.min(w * 0.44, size * 0.54);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d2c9bc', '#ece5d8');
        g.save();
        if (turnNum === 1) {
          g.translate(center - 2 * s, topY - 28 * s);
          g.rotate(0.45);
          roundBox(g, -11 * s, -14 * s, 22 * s, 26 * s, 6 * s, '#563c2d', lw);
          roundBox(g, -11 * s, -14 * s, 22 * s, 9 * s, 3 * s, '#dce4e6', lw * 0.8);
          g.restore();
          // Pouring dark coffee arc into mug
          g.save();
          g.strokeStyle = '#563c2d';
          g.lineWidth = Math.max(2, 2.6 * s);
          g.beginPath();
          g.moveTo(center + 11 * s, topY - 24 * s);
          g.quadraticCurveTo(center + 19 * s, topY - 22 * s, center + 20 * s, topY - 14 * s);
          g.stroke();
          g.restore();
        } else {
          roundBox(g, center - 16 * s, topY - 28 * s, 22 * s, 28 * s, 6 * s, '#563c2d', lw);
          roundBox(g, center - 16 * s, topY - 28 * s, 22 * s, 10 * s, 3 * s, '#dce4e6', lw * 0.8);
          roundBox(g, center - 14 * s, topY - 32 * s, 18 * s, 5 * s, 2 * s, '#36312e', lw * 0.85);
          g.restore();
        }
        roundBox(g, center + 14 * s, topY - 16 * s, 15 * s, 16 * s, 3 * s, '#f6efe2', lw * 0.9);
        drawSteamWisp(g, center + 21 * s, topY - 20 * s, s * 0.65, step);
        break;
      }

      case 'market_craft_booth': {
        // l53-conv-1: T1-T2 mugs + idle white reader -> T3 Jisoo's phone tapping right on top w/ NFC waves -> T4 green approved + receipt!
        const cw = Math.min(w * 0.52, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#b7885a', '#e9decb');
        for (const [mx, col] of [[-28, '#6e8c77'], [-10, '#c67358'], [6, '#d9b26a']] as const) {
          roundBox(g, center + mx * s, topY - 17 * s, 14 * s, 17 * s, 3 * s, col, lw * 0.85);
        }
        roundBox(g, center + 26 * s, topY - 14 * s, 16 * s, 14 * s, 3 * s, '#f7f5f0', lw * 0.9);
        roundBox(g, center + 29 * s, topY - 11 * s, 10 * s, 6 * s, 1.5 * s, turnNum >= 4 ? '#4d9660' : '#96a8b2', lw * 0.55);
        if (turnNum === 3) {
          // Apple Pay phone tapping directly atop the card terminal with contactless arcs!
          drawSmartphone(g, center + 36 * s, topY - 32 * s, s * 0.82, -0.42, 'checked');
          g.save();
          g.strokeStyle = '#4d8a60';
          g.lineWidth = Math.max(1.2, 1.5 * s);
          for (let i = 1; i <= 2; i++) {
            g.beginPath();
            g.arc(center + 34 * s, topY - 15 * s, (4 + i * 3.8) * s, -Math.PI * 0.85, -Math.PI * 0.15);
            g.stroke();
          }
          g.restore();
        } else if (turnNum >= 4) {
          drawCheckBadge(g, center + 34 * s, topY - 22 * s, 5.5 * s, '#5d8c66', lw * 0.65);
          roundBox(g, center + 16 * s, topY - 13 * s, 10 * s, 13 * s, 1 * s, '#faf6ee', lw * 0.7);
        }
        break;
      }

      case 'retail_checkout_bags': {
        // l49-conv-2: T1-T2 tahini jar only -> T3 Wei's green reusable tote appears -> T4 jar bagged + receipt tucked inside!
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d5ccbe', '#ebe4d8');
        if (turnNum <= 3) {
          roundBox(g, center + 8 * s, topY - 22 * s, 15 * s, 22 * s, 3 * s, '#dfc18e', lw * 0.85);
          roundBox(g, center + 9 * s, topY - 26 * s, 13 * s, 5 * s, 1.5 * s, '#3d3733', lw * 0.8);
          if (turnNum === 3) {
            drawKraftBag(g, center - 16 * s, topY + 1, 30 * s, 34 * s, lw * 0.9, '#7a947d');
          }
        } else {
          // T4: tahini jar & paper receipt tucked inside Wei's reusable green tote shifted toward Wei!
          roundBox(g, center + 4 * s, topY - 40 * s, 13 * s, 14 * s, 2 * s, '#dfc18e', lw * 0.75);
          roundBox(g, center + 17 * s, topY - 44 * s, 10 * s, 16 * s, 1 * s, '#faf6ee', lw * 0.7);
          drawKraftBag(g, center + 12 * s, topY + 1, 32 * s, 34 * s, lw * 0.9, '#7a947d');
        }
        break;
      }

      case 'retail_return_sweater': {
        // l51-conv-1: T1-T2 folded tagged sweater only (no phone yet!) -> T3 Momo's phone w/ emailed receipt -> T4 sweater slides left!
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d8cab7', '#f0e7da');
        const swX = turnNum >= 4 ? center - 38 * s : center - 24 * s;
        roundBox(g, swX, topY - 18 * s, 40 * s, 18 * s, 5 * s, '#bd6f57', lw);
        roundBox(g, swX + 32 * s, topY - 24 * s, 9 * s, 13 * s, 1.5 * s, '#faf4e8', lw * 0.75);
        if (turnNum === 3) {
          drawSmartphone(g, center + 26 * s, topY - 15 * s, s * 0.85, 0.14, 'feed');
        } else if (turnNum >= 4) {
          drawCheckBadge(g, center + 14 * s, topY - 12 * s, 5.5 * s, '#5d8c66', lw * 0.65);
        }
        break;
      }

      case 'ups_return_counter': {
        // l51-conv-2: T1 QR phone + unboxed blue item -> T2 green scan check -> T3 taped box slides center -> T4 green scan + white drop-off receipt!
        const cw = Math.min(w * 0.52, size * 0.64);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#c8a782', '#ebe1d0');
        if (turnNum <= 2) {
          roundBox(g, center - 16 * s, topY - 14 * s, 22 * s, 14 * s, 3 * s, '#6d8394', lw * 0.85);
          drawSmartphone(g, center + 20 * s, topY - 15 * s, s * 0.84, -0.10, turnNum === 2 ? 'checked' : 'qr');
        } else {
          drawCardboardBox(g, center - 24 * s, topY - 26 * s, 36 * s, 26 * s, lw * 0.9, true);
          if (turnNum >= 4) {
            drawCheckBadge(g, center - 6 * s, topY - 32 * s, 5.5 * s, '#5d8c66', lw * 0.65);
            // Printed white drop-off receipt slid right to Momo!
            roundBox(g, center + 20 * s, topY - 15 * s, 14 * s, 15 * s, 1.5 * s, '#faf6ee', lw * 0.8);
          }
        }
        break;
      }

      case 'airport_checkin_counter':
      case 'airport_border_counter':
      case 'airport_gate_counter':
      case 'baggage_claim_counter': {
        const cw = Math.min(w * 0.50, size * 0.62);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#bcc6ce', '#eae6de');
        roundBox(g, center - 34 * s, topY - 26 * s, 26 * s, 20 * s, 2.5 * s, '#3b4248', lw * 0.9);
        roundBox(g, center - 31 * s, topY - 23 * s, 20 * s, 14 * s, 1.5 * s, '#d8e6ee', lw * 0.55);
        if (tag === 'airport_border_counter') {
          // l65-conv-1: T1 clean counter -> T2-T4 navy passport slides onto counter!
          if (turnNum >= 2) {
            const px = turnNum === 2 ? center + 10 * s : center + 2 * s;
            roundBox(g, px, topY - 14 * s, 17 * s, 14 * s, 2 * s, '#3b4e6b', lw * 0.85);
          }
        } else if (tag === 'airport_gate_counter') {
          // l67-conv-1: T1-T3 clean monitor only -> T4 rebooked boarding passes + gold $15 meal vouchers slide right!
          if (turnNum >= 4) {
            roundBox(g, center + 6 * s, topY - 11 * s, 28 * s, 11 * s, 2 * s, '#f6efe2', lw * 0.8);
            roundBox(g, center + 10 * s, topY - 17 * s, 22 * s, 9 * s, 2 * s, '#dfbe74', lw * 0.75);
          }
        } else if (tag === 'baggage_claim_counter') {
          // l67-conv-2: T1-T3 small red-accented claim tag only -> T4 printed white tracking slip slides across!
          roundBox(g, center + 6 * s, topY - 12 * s, 11 * s, 8 * s, 1.5 * s, '#c86f58', lw * 0.7);
          if (turnNum >= 4) {
            roundBox(g, center + 20 * s, topY - 13 * s, 22 * s, 12 * s, 2 * s, '#faf4e6', lw * 0.8);
          }
        } else {
          // airport_checkin_counter (l64-conv-1): T1-T3 ID card only -> T4 printed boarding pass + ID!
          roundBox(g, center + 6 * s, topY - 10 * s, 16 * s, 10 * s, 2 * s, '#dde6ee', lw * 0.75);
          roundBox(g, center + 9 * s, topY - 8 * s, 5 * s, 5 * s, 1 * s, '#7b94a8', 0);
          if (turnNum >= 4) {
            roundBox(g, center + 22 * s, topY - 12 * s, 24 * s, 11 * s, 2 * s, '#f6efe2', lw * 0.8);
          }
        }
        break;
      }

      case 'pharmacy_counter':
      case 'clinic_insurance_counter': {
        const cw = Math.min(w * 0.48, size * 0.60);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d6dfd9', '#f3f1ea');
        if (tag === 'pharmacy_counter') {
          // l68-conv-1: T1-T2 clean counter ("behind the counter") -> T3 Sudafed box brought out -> T4 ID card slides beside it!
          if (turnNum >= 3) {
            roundBox(g, center - 18 * s, topY - 22 * s, 24 * s, 22 * s, 2.5 * s, '#faf6ee', lw * 0.9);
            roundBox(g, center - 18 * s, topY - 22 * s, 24 * s, 8 * s, 2 * s, '#c65d4b', lw * 0.75);
          }
          if (turnNum >= 4) {
            roundBox(g, center + 14 * s, topY - 10 * s, 18 * s, 10 * s, 2 * s, '#dde6ee', lw * 0.8);
          }
        } else {
          // l71-conv-1: T1-T2 scanner only -> T3 amber ready LED -> T4 blue insurance card tapped on scanner w/ green LED!
          roundBox(g, center - 14 * s, topY - 14 * s, 24 * s, 14 * s, 3 * s, '#464b4f', lw * 0.9);
          g.save();
          g.fillStyle = turnNum >= 4 ? '#6bc77a' : turnNum === 3 ? '#e2b850' : '#7b8286';
          g.beginPath();
          g.arc(center + 4 * s, topY - 8 * s, 2.4 * s, 0, Math.PI * 2);
          g.fill();
          g.restore();
          if (turnNum >= 4) {
            roundBox(g, center - 8 * s, topY - 22 * s, 20 * s, 11 * s, 2 * s, '#6d94b2', lw * 0.85);
          }
        }
        break;
      }

      case 'dmv_docs_counter':
      case 'movein_keys_counter': {
        const cw = Math.min(w * 0.50, size * 0.62);
        const ch = size * 0.35;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d3c4ae', '#f0e8da');
        if (tag === 'movein_keys_counter') {
          // l57-conv-1: T1 folder tucked left -> T2-T4 inspection sheet, blue key fob & brass mailbox key slide right to Raju!
          const ox = turnNum >= 2 ? 6 * s : -14 * s;
          roundBox(g, center - 24 * s + ox, topY - 12 * s, 34 * s, 12 * s, 2 * s, '#dfc188', lw * 0.9);
          if (turnNum >= 2) {
            roundBox(g, center - 20 * s + ox, topY - 17 * s, 26 * s, 8 * s, 1.5 * s, '#faf5ea', lw * 0.75);
            roundBox(g, center + 16 * s, topY - 11 * s, 11 * s, 11 * s, 4 * s, '#455464', lw * 0.85);
            roundBox(g, center + 28 * s, topY - 8 * s, 14 * s, 5 * s, 2 * s, '#d4aa58', lw * 0.8);
          }
        } else {
          // l72-conv-1 & l72-conv-2: T1-T2 closed manila folder on right -> T3-T4 printed docs/passport spread across + T4 temp slip!
          if (turnNum <= 2) {
            roundBox(g, center + 8 * s, topY - 11 * s, 32 * s, 11 * s, 2 * s, '#dfc188', lw * 0.9);
          } else {
            roundBox(g, center - 28 * s, topY - 12 * s, 34 * s, 12 * s, 2 * s, '#dfc188', lw * 0.9);
            roundBox(g, center - 24 * s, topY - 18 * s, 26 * s, 9 * s, 1.5 * s, '#faf5ea', lw * 0.75);
            if (turnNum >= 4) {
              roundBox(g, center + 12 * s, topY - 14 * s, 16 * s, 14 * s, 2 * s, '#3b4e6b', lw * 0.85);
              roundBox(g, center + 26 * s, topY - 10 * s, 16 * s, 10 * s, 1.5 * s, '#f2e8cc', lw * 0.75);
            }
          }
        }
        break;
      }

      case 'takeout_dinner_bag': {
        drawKraftBag(g, center, baseY - 1, 34 * s, 40 * s, lw, '#d6b489');
        break;
      }

      case 'delivery_box_handoff': {
        // l23-conv-1: T1-T2 box on Ben's right side -> T3-T4 slides across to Sakura's left side!
        const bw = 46 * s;
        const bh = 34 * s;
        const bx = turnNum >= 3 ? center - size * 0.10 : center + size * 0.08;
        softShadow(g, bx, baseY - 1, bw * 0.58, 5 * s);
        drawCardboardBox(g, bx - bw * 0.5, baseY - bh, bw, bh, lw, true);
        break;
      }

      case 'gift_bag_handoff': {
        // l39-conv-2: T1 bag on Minho's right -> T2 slides to Sam's left -> T3-T4 opened with ceramic kitchen pitcher revealed!
        const gx = turnNum === 1 ? center + size * 0.08 : center - size * 0.06;
        const gy = baseY - 1;
        g.save();
        g.fillStyle = '#faf3e4';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.85;
        g.beginPath();
        g.moveTo(gx - 12 * s, gy - 42 * s);
        g.lineTo(gx - (turnNum >= 3 ? 22 : 18) * s, gy - 58 * s);
        g.lineTo(gx - 2 * s, gy - 50 * s);
        g.lineTo(gx + (turnNum >= 3 ? 16 : 10) * s, gy - 60 * s);
        g.lineTo(gx + 16 * s, gy - 42 * s);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();
        drawKraftBag(g, gx, gy, 36 * s, 44 * s, lw, '#c56f59');
        roundBox(g, gx + 10 * s, gy - 36 * s, 9 * s, 12 * s, 1.5 * s, '#faf3e4', lw * 0.7);
        if (turnNum >= 4) {
          // Revealed warm sage ceramic kitchen pitcher/bowl set proudly beside open gift bag!
          roundBox(g, gx + 26 * s, gy - 28 * s, 20 * s, 27 * s, 5 * s, '#7ea084', lw * 0.9);
          roundBox(g, gx + 28 * s, gy - 32 * s, 16 * s, 5 * s, 2 * s, '#96b69c', lw * 0.75);
        }
        break;
      }

      case 'backpack_left':
      case 'backpack_right': {
        // In l64-conv-2 (airplane overhead bin), Jisoo's backpack lifts UP into the bin on T2-T4!
        if (tag === 'backpack_right' && hasTag('overhead_bin') && turnNum >= 2) {
          break;
        }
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
        const px = Math.min(w - 28 * s, rx + rh * 0.18);
        drawKraftBag(g, px, baseY - 1, 28 * s, 32 * s, lw * 0.9, '#d6ba92');
        roundBox(g, px - 9 * s, baseY - 40 * s, 18 * s, 14 * s, 2.5 * s, '#d9d6cf', lw * 0.85);
        roundBox(g, px - 9 * s, baseY - 34 * s, 18 * s, 6 * s, 1 * s, '#c2ec4b', lw * 0.65);
        break;
      }

      case 'charger_tote': {
        // l20-conv-1 & l20-conv-2: entry table with coiled white charger; tote bag clears on T4 when leaving!
        if (turnNum <= 3) {
          const tx = Math.max(w * 0.10, lx - lh * 0.21);
          drawKraftBag(g, tx, baseY - 1, 34 * s, 38 * s, lw * 0.9, '#eee4d2');
        }
        const stW = 54 * s;
        const stH = size * 0.24;
        const topY = drawServiceCounter(g, center, baseY + 1, stW, stH, lw * 0.9, '#c79c6d', '#e5cba8');
        const cx0 = turnNum >= 2 ? center + 6 * s : center - 10 * s;
        roundBox(g, cx0 - 6 * s, topY - 11 * s, 12 * s, 11 * s, 2.5 * s, '#faf8f2', lw * 0.8);
        g.save();
        g.strokeStyle = '#faf8f2';
        g.lineWidth = Math.max(2, 2.8 * s);
        g.beginPath();
        g.arc(cx0 + 11 * s, topY - 4 * s, 6.5 * s, Math.PI * 0.9, Math.PI * 2.1);
        g.stroke();
        g.strokeStyle = INK;
        g.lineWidth = Math.max(0.85, 1.0 * s);
        g.beginPath();
        g.arc(cx0 + 11 * s, topY - 4 * s, 7.6 * s, Math.PI * 0.9, Math.PI * 2.1);
        g.stroke();
        g.restore();
        break;
      }

      case 'stapler_right': {
        // l133-conv-2: charcoal desk stapler on breakroom counter; on T4 empty ceramic tea mug appears beside it!
        const cw = Math.min(w * 0.42, size * 0.50);
        const ch = size * 0.34;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#d2c9bc', '#ece5d8');
        const sx0 = turnNum >= 3 ? center - 24 * s : center - 15 * s;
        roundBox(g, sx0, topY - 7 * s, 30 * s, 7 * s, 2 * s, '#4b4d50', lw * 0.85);
        roundBox(g, sx0 + 2 * s, topY - 13 * s, 26 * s, 6 * s, 2.5 * s, '#2f3235', lw * 0.85);
        if (turnNum >= 4) {
          // Empty ceramic mug on counter ("A mug for my water... I mean, my tea")
          roundBox(g, center + 14 * s, topY - 17 * s, 15 * s, 17 * s, 3 * s, '#f6efe2', lw * 0.9);
          roundBox(g, center + 28 * s, topY - 13 * s, 5 * s, 9 * s, 2 * s, '#f6efe2', lw * 0.8);
        }
        break;
      }

      case 'ankle_brace_clinic': {
        roundBox(g, rx - rh * 0.095, ry - rh * 0.125, 16 * s, 20 * s, 4.5 * s, '#a7c0b0', lw * 0.85);
        const cartW = 54 * s;
        const cartH = size * 0.31;
        const cartX = center - size * 0.02;
        const topY = drawServiceCounter(g, cartX, baseY + 1, cartW, cartH, lw * 0.9, '#dce3df', '#f5f2eb');
        roundBox(g, cartX - 18 * s, topY - 7 * s, 22 * s, 7 * s, 1.5 * s, '#b4875a', lw * 0.8);
        roundBox(g, cartX - 15 * s, topY - 9 * s, 16 * s, 4 * s, 1 * s, '#faf6ee', lw * 0.65);
        roundBox(g, cartX + 8 * s, topY - 12 * s, 14 * s, 12 * s, 3 * s, '#556e82', lw * 0.8);
        break;
      }

      case 'hand_mirror_right': {
        // l52-conv-2: T1-T2 mirror propped upright angled toward Rohan -> T3-T4 mirror laid down beside barber comb/clippers!
        const trayX = center;
        const trayH = size * 0.30;
        const topY = drawServiceCounter(g, trayX, baseY + 1, 52 * s, trayH, lw * 0.9, '#8c694b', '#d9c5aa');
        g.save();
        if (turnNum <= 2) {
          g.translate(trayX - 4 * s, topY - 18 * s);
          g.rotate(-0.26);
          roundBox(g, -3 * s, 8 * s, 6 * s, 14 * s, 2.5 * s, '#7a5232', lw * 0.8);
          g.fillStyle = '#8c613b';
          g.strokeStyle = INK;
          g.lineWidth = lw * 0.85;
          g.beginPath();
          g.arc(0, 0, 12.5 * s, 0, Math.PI * 2);
          g.fill();
          g.stroke();
          g.fillStyle = '#dce8ec';
          g.beginPath();
          g.arc(0, 0, 9.2 * s, 0, Math.PI * 2);
          g.fill();
          g.stroke();
        } else {
          // T3-T4: mirror resting flat on tray + barber clippers ready ("blend that right in")
          roundBox(g, trayX - 20 * s, topY - 6 * s, 22 * s, 6 * s, 3 * s, '#8c613b', lw * 0.8);
          roundBox(g, trayX + 6 * s, topY - 12 * s, 14 * s, 12 * s, 3 * s, '#3b4045', lw * 0.85);
          roundBox(g, trayX + 8 * s, topY - 15 * s, 10 * s, 4 * s, 1 * s, '#c6cdd2', lw * 0.65);
        }
        g.restore();
        break;
      }

      case 'grab_shoes_radar': {
        // l77-conv-2: T1 sneakers on floor + dark phone -> T2 amber Watch radar -> T3 red Warning radar -> T4 sneakers picked up (removed from floor)!
        if (turnNum <= 3) {
          const sx = Math.min(w - 30 * s, rx + rh * 0.22);
          softShadow(g, sx, baseY - 1, 24 * s, 4 * s);
          roundBox(g, sx - 16 * s, baseY - 12 * s, 24 * s, 11 * s, 4 * s, '#5b7285', lw * 0.85);
          roundBox(g, sx + 4 * s, baseY - 10 * s, 24 * s, 10 * s, 4 * s, '#5b7285', lw * 0.85);
        }
        const topY = drawServiceCounter(g, center, baseY + 1, 52 * s, size * 0.26, lw * 0.9, '#c79c6d', '#e8d4b8');
        const style: PhoneScreenStyle = turnNum === 1 ? 'off' : turnNum === 2 ? 'radar' : 'radar_warn';
        drawSmartphone(g, center, topY - 15 * s, s * 0.88, -0.06, style);
        break;
      }

      case 'forwarding_note': {
        // l59-conv-2: T1-T4 apartment keys only -> T5 handwritten forwarding-address card slides across to Manager!
        const topY = drawServiceCounter(g, center, baseY + 1, 56 * s, size * 0.28, lw * 0.9, '#c89f72', '#ead8be');
        roundBox(g, center + 10 * s, topY - 7 * s, 12 * s, 5 * s, 2 * s, '#d4aa58', lw * 0.75);
        if (turnNum >= 5) {
          roundBox(g, center - 16 * s, topY - 9 * s, 24 * s, 9 * s, 1.5 * s, '#faf4e6', lw * 0.8);
        }
        break;
      }

      case 'phone_left':
      case 'phone_right': {
        // Render grounded smartphone ONLY where a genuine furniture/vehicle/booth surface exists
        // (car_interior dash mount and market_craft_booth table already render their own phone).
        // Avoid freestanding pedestals on open streets, parks, or aisles.
        if (hasTag('car_interior') || hasTag('market_craft_booth')) break;
        if (hasTag('living_couch')) {
          // l115-conv-2: grounded low walnut coffee table in front of couch holding Wei's phone!
          // T1-T2 glowing feed on Wei's left -> T3 shifts center showing A-frame camping tent AD card -> T4 resting!
          const tw = Math.min(w * 0.34, size * 0.44);
          const th = size * 0.16;
          const topY = drawServiceCounter(g, center, baseY + 2, tw, th, lw * 0.9, '#b58252', '#caa074');
          const px = turnNum === 3 ? center : center - tw * 0.20;
          const style: PhoneScreenStyle = turnNum === 3 ? 'ad_tent' : turnNum === 4 ? 'off' : 'feed';
          drawSmartphone(g, px, topY - 14 * s, s * 0.90, turnNum === 3 ? 0.04 : 0.16, style);
        }
        break;
      }

      case 'insurance_photo_pair': {
        // l76-conv-1: car fender + wheel + blinking amber hazard light + license plate (T1-T3) -> T4 insurance card + camera phone!
        const carW = Math.min(w * 0.19, size * 0.32);
        const carTop = baseY - size * 0.28;
        roundBox(g, -10 * s, carTop, carW + 10 * s, size * 0.22, 10 * s, '#6d7a84', lw);
        // Blinking amber hazard lamp on bumper corner (T1: "I put my hazards on")
        roundBox(g, carW - 18 * s, carTop + size * 0.06, 12 * s, 7 * s, 2 * s, step % 2 === 0 ? '#f6c44f' : '#c9973e', lw * 0.7);
        // Crisp white rear license plate
        roundBox(g, carW * 0.14, carTop + size * 0.08, 26 * s, 12 * s, 2 * s, '#f6f3ec', lw * 0.75);
        roundBox(g, carW * 0.18, carTop + size * 0.12, 18 * s, 3 * s, 1 * s, '#46586e', 0);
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
        if (turnNum >= 4) {
          // T4: insurance card + smartphone camera propped neatly on car trunk lip
          roundBox(g, carW * 0.42, carTop - 11 * s, 20 * s, 12 * s, 2 * s, '#e8f0f6', lw * 0.8);
          drawSmartphone(g, carW * 0.82, carTop - 14 * s, s * 0.80, -0.12, 'photo');
        }
        break;
      }

      case 'walk_pastry_coldbrew': {
        // l11-conv-2: pickup counter with order arriving prominently on T3-T4 with warm cinnamon-roll aroma wisps!
        const cw = Math.min(w * 0.44, size * 0.54);
        const ch = size * 0.34;
        const topY = drawServiceCounter(g, center, baseY + 2, cw, ch, lw, '#b98b60', '#efe4d4');
        if (turnNum >= 3) {
          drawTakeawayCup(g, center - 16 * s, topY + 1, s * 0.92, true);
          drawKraftBag(g, center + 16 * s, topY + 1, 28 * s, 32 * s, lw * 0.85, '#dfbe95');
          drawSteamWisp(g, center + 16 * s, topY - 36 * s, s * 0.72, step);
        } else {
          // T1-T2 waiting in pickup line: small pickup number tent
          roundBox(g, center - 8 * s, topY - 12 * s, 16 * s, 12 * s, 2 * s, '#f6efe2', lw * 0.75);
        }
        break;
      }

      case 'walk_iced_pair': {
        const topY = drawServiceCounter(g, center, baseY + 1, 62 * s, size * 0.28, lw * 0.9, '#b88b62', '#ebe0ce');
        drawTakeawayCup(g, center - 14 * s, topY + 1, s * 0.88, true);
        drawTakeawayCup(g, center + 14 * s, topY + 1, s * 0.88, true);
        break;
      }

      case 'walk_hot_coffee_pair': {
        const topY = drawServiceCounter(g, center, baseY + 1, 62 * s, size * 0.28, lw * 0.9, '#b88b62', '#ebe0ce');
        drawTakeawayCup(g, center - 14 * s, topY + 1, s * 0.88, false);
        drawTakeawayCup(g, center + 14 * s, topY + 1, s * 0.88, false);
        break;
      }

      case 'car_interior': {
        // l110-conv-1: car interior + mounted smartphone on center-right dash:
        // T1-T2 idle playlist -> T3-T4 bright "Now Playing" equalizer + animated floating music notes!
        g.save();
        g.fillStyle = '#363b40';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.fillRect(0, 0, w, Math.max(10, h * 0.045));
        roundBox(g, w * 0.5 - 24 * s, Math.max(8, h * 0.04), 48 * s, 12 * s, 4 * s, '#444a50', lw * 0.85);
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
        g.strokeStyle = '#25282c';
        g.lineWidth = Math.max(4, 6 * s);
        g.beginPath();
        g.arc(lx, h - dashH * 0.18, Math.min(w * 0.12, 46 * s), Math.PI * 1.12, Math.PI * 1.88);
        g.stroke();
        g.restore();

        if (hasTag('phone_right')) {
          const mx = center + size * 0.04;
          const my = h - dashH * 0.98;
          // Compact matte dash phone mount + phone!
          roundBox(g, mx - 4 * s, my + 8 * s, 8 * s, 10 * s, 2 * s, '#2b2d30', lw * 0.7);
          drawSmartphone(g, mx, my - 4 * s, s * 0.92, -0.04, turnNum >= 3 ? 'music' : 'off');
          if (turnNum >= 3) {
            const lift = (step % 4) * 2.2 * s;
            drawMusicNote(g, mx - 20 * s, my - 22 * s - lift * 0.6, s * 0.9, '#7ec286');
            drawMusicNote(g, mx + 18 * s, my - 28 * s - lift * 0.4, s * 0.85, '#e8be66');
          }
        }
        break;
      }

      default:
        break;
    }
  }
}

/**
 * Layer 3: Tabletop hero props & laptop status callouts drawn directly ON the shared table or workstation desk.
 * Returns true if the prop replaces the default glasses on the table.
 */
export function paintTabletopSceneProps(
  props: readonly ScenePropTag[] | undefined,
  ctx: ScenePropContext,
): boolean {
  if (!props || props.length === 0) return false;
  const { g, tableX, tableTopY, tableW, size, step, turnNum } = ctx;
  if (tableX === undefined || tableTopY === undefined || tableW === undefined) return false;

  const s = size / 340;
  const lw = Math.max(1.05, 1.45 * s);
  let replacesDefaultDrinks = false;

  for (const tag of props) {
    switch (tag) {
      case 'table_hot_tea': {
        replacesDefaultDrinks = true;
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
        for (const ox of [-tableW * 0.28, tableW * 0.28]) {
          roundBox(g, tableX + ox - 7.5 * s, tableTopY - 15 * s, 15 * s, 15 * s, 3 * s, '#f6efe2', lw * 0.9);
          drawSteamWisp(g, tableX + ox, tableTopY - 19 * s, s * 0.62, step);
        }
        break;
      }

      case 'table_bistro_steak': {
        // l46-conv-1: T1-T2 wrong seared steak in front of Raju -> T3 shifted left toward server -> T4 cleared off table!
        if (turnNum >= 4) break;
        const ox = turnNum === 3 ? -tableW * 0.24 : -tableW * 0.08;
        g.save();
        g.fillStyle = '#faf5ea';
        g.strokeStyle = INK;
        g.lineWidth = lw;
        g.beginPath();
        g.ellipse(tableX + ox, tableTopY - 3 * s, tableW * 0.24, 7 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#7d4b3a';
        g.beginPath();
        g.ellipse(tableX + ox - tableW * 0.03, tableTopY - 5 * s, tableW * 0.13, 4.5 * s, -0.1, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.fillStyle = '#6c9268';
        g.beginPath();
        g.arc(tableX + ox + tableW * 0.11, tableTopY - 5 * s, 4 * s, 0, Math.PI * 2);
        g.fill();
        g.restore();
        break;
      }

      case 'table_bistro_check': {
        // l46-conv-2: T1-T2 finished dinner plate only -> T3 folio + TWO payment cards -> T4 collected toward server + to-go box!
        g.save();
        g.fillStyle = '#faf5ea';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.9;
        g.beginPath();
        g.ellipse(tableX - tableW * 0.20, tableTopY - 3 * s, tableW * 0.18, 5.5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.restore();
        if (turnNum >= 3) {
          const fx = turnNum >= 4 ? tableX - tableW * 0.04 : tableX + tableW * 0.04;
          roundBox(g, fx, tableTopY - 13 * s, 22 * s, 14 * s, 2 * s, '#363230', lw * 0.9);
          roundBox(g, fx + 3 * s, tableTopY - 18 * s, 14 * s, 8 * s, 1 * s, '#faf4e6', lw * 0.65);
          // Two distinct payment cards ("split it evenly on two cards")!
          roundBox(g, fx + 12 * s, tableTopY - 17 * s, 11 * s, 7 * s, 1.5 * s, '#6384a6', lw * 0.7);
          roundBox(g, fx + 16 * s, tableTopY - 13 * s, 11 * s, 7 * s, 1.5 * s, '#c67358', lw * 0.7);
        }
        if (turnNum >= 4) {
          // Cream folded to-go box on right side!
          roundBox(g, tableX + tableW * 0.18, tableTopY - 14 * s, 22 * s, 14 * s, 2.5 * s, '#f2e8d4', lw * 0.85);
        }
        break;
      }

      case 'table_taco_check': {
        // l53-conv-2: T1 Emma's blue card in folio only -> T2-T3 Jisoo's phone appears -> T4-T5 green Venmo check!
        g.save();
        g.fillStyle = '#faf5ea';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.9;
        g.beginPath();
        g.ellipse(tableX - tableW * 0.22, tableTopY - 3 * s, tableW * 0.17, 5.5 * s, 0, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        g.restore();
        roundBox(g, tableX - tableW * 0.02, tableTopY - 13 * s, 22 * s, 14 * s, 2 * s, '#363230', lw * 0.9);
        roundBox(g, tableX + tableW * 0.01, tableTopY - 18 * s, 14 * s, 8 * s, 1 * s, '#faf4e6', lw * 0.65);
        roundBox(g, tableX + tableW * 0.11, tableTopY - 16 * s, 11 * s, 7 * s, 1.5 * s, '#6384a6', lw * 0.7);
        if (turnNum >= 2) {
          drawSmartphone(g, tableX + tableW * 0.28, tableTopY - 11 * s, s * 0.74, 0.22, turnNum >= 4 ? 'checked' : 'feed');
        }
        break;
      }

      case 'table_dinner_ring': {
        // l39-conv-1: T1 warm dinner plates only -> T2-T3 engagement ring sparkle over Sam's left hand!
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
        if (turnNum >= 2 && turnNum <= 3) {
          const gx = tableX - tableW * 0.30;
          const gy = tableTopY - 26 * s;
          const pulse = turnNum === 3 ? 1.15 : 1.0;
          g.strokeStyle = '#d4a644';
          g.lineWidth = Math.max(1.3, 1.8 * s);
          g.beginPath();
          g.moveTo(gx, gy - 7 * s * pulse);
          g.lineTo(gx, gy + 7 * s * pulse);
          g.moveTo(gx - 7 * s * pulse, gy);
          g.lineTo(gx + 7 * s * pulse, gy);
          g.stroke();
        }
        g.restore();
        break;
      }

      case 'table_leftovers_clear': {
        // l31-conv-2: T1-T2 two separate post-dinner plates -> T3 lidded leftovers container appears -> T4 plates stacked neatly!
        if (turnNum <= 3) {
          roundBox(g, tableX - tableW * 0.32, tableTopY - 5 * s, 24 * s, 4 * s, 2 * s, '#f6efe2', lw * 0.8);
          roundBox(g, tableX + tableW * 0.08, tableTopY - 5 * s, 24 * s, 4 * s, 2 * s, '#f6efe2', lw * 0.8);
        } else {
          for (let i = 0; i < 2; i++) {
            roundBox(g, tableX - tableW * 0.30, tableTopY - (5 + i * 4.5) * s, 26 * s, 4 * s, 2 * s, '#f6efe2', lw * 0.8);
          }
        }
        if (turnNum >= 3) {
          roundBox(g, tableX + tableW * 0.02, tableTopY - 14 * s, 26 * s, 14 * s, 3 * s, '#dce6e4', lw * 0.9);
          roundBox(g, tableX + tableW * 0.01, tableTopY - 17 * s, 28 * s, 4.5 * s, 2 * s, '#6d9276', lw * 0.8);
        }
        break;
      }

      case 'table_playing_cards': {
        // l37-conv-2: T1-T3 fanned played cards + draw deck -> T4 gathered into neat stack ready to shuffle!
        replacesDefaultDrinks = true;
        if (turnNum >= 4) {
          roundBox(g, tableX - 10 * s, tableTopY - 12 * s, 20 * s, 12 * s, 2.5 * s, '#b85c4c', lw * 0.9);
          roundBox(g, tableX - 8 * s, tableTopY - 15 * s, 20 * s, 5 * s, 2 * s, '#faf6ee', lw * 0.75);
        } else {
          roundBox(g, tableX - 24 * s, tableTopY - 9 * s, 16 * s, 10 * s, 2 * s, '#b85c4c', lw * 0.85);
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
        }
        break;
      }

      case 'table_blue_book_rubric': {
        // l82-conv-2: T1 closed blue book + rubric -> T2 highlighted rubric -> T3 open blue book w/ red 6/10 -> T4 corrected circled 8/10!
        const openBook = turnNum >= 3;
        roundBox(g, tableX - 30 * s, tableTopY - 10 * s, openBook ? 30 * s : 24 * s, 12 * s, 2 * s, '#7ea4c6', lw * 0.85);
        if (openBook) {
          roundBox(g, tableX - 27 * s, tableTopY - 13 * s, 24 * s, 10 * s, 1 * s, '#faf6ee', lw * 0.7);
          // Red grade mark on T3 -> corrected green/red circled 8/10 on T4!
          g.save();
          if (turnNum === 3) {
            g.fillStyle = '#c85842';
            g.fillRect(tableX - 23 * s, tableTopY - 10 * s, 9 * s, 2.5 * s);
            g.fillRect(tableX - 11 * s, tableTopY - 10 * s, 5 * s, 2.5 * s);
          } else {
            // Strike-through old score + circled upgraded 8/10!
            g.strokeStyle = '#c85842';
            g.lineWidth = Math.max(1.1, 1.4 * s);
            g.beginPath();
            g.moveTo(tableX - 24 * s, tableTopY - 7 * s);
            g.lineTo(tableX - 15 * s, tableTopY - 11 * s);
            g.stroke();
            g.strokeStyle = '#4c885f';
            g.beginPath();
            g.arc(tableX - 9 * s, tableTopY - 8.5 * s, 4.2 * s, 0, Math.PI * 2);
            g.stroke();
          }
          g.restore();
        }
        roundBox(g, tableX + 4 * s, tableTopY - 9 * s, 24 * s, 11 * s, 1.5 * s, turnNum === 2 ? '#f3ecd4' : '#faf5ea', lw * 0.8);
        if (turnNum >= 2) {
          g.save();
          g.fillStyle = '#6c9274';
          g.fillRect(tableX + 8 * s, tableTopY - 6.5 * s, 14 * s, 2 * s);
          g.fillRect(tableX + 8 * s, tableTopY - 3 * s, 11 * s, 2 * s);
          g.restore();
        }
        break;
      }

      case 'table_streaming_tablet': {
        // l112-conv-2: T1-T2 bright blue cartoon (Avatar) -> T3 browse grid -> T4 warm sunset foreign show + white subtitle bars & CC badge!
        replacesDefaultDrinks = true;
        roundBox(g, tableX - 22 * s, tableTopY - 28 * s, 44 * s, 28 * s, 4 * s, '#363230', lw);
        const screenBg = turnNum <= 2 ? '#9bc0d4' : turnNum === 3 ? '#3b4248' : '#d69766';
        roundBox(g, tableX - 19 * s, tableTopY - 25 * s, 38 * s, 22 * s, 2 * s, screenBg, lw * 0.6);
        g.save();
        if (turnNum <= 2) {
          g.fillStyle = '#e8c45a';
          g.beginPath();
          g.arc(tableX + 8 * s, tableTopY - 19 * s, 4 * s, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#789e76';
          g.fillRect(tableX - 19 * s, tableTopY - 10 * s, 38 * s, 7 * s);
        } else if (turnNum === 3) {
          // 4-tile streaming catalog browse grid
          const cols = ['#7a9ab0', '#c8735b', '#7a9c7d', '#d4a45a'];
          for (let i = 0; i < 4; i++) {
            const gx = tableX - 16 * s + (i % 2) * 17 * s;
            const gy = tableTopY - 22 * s + Math.floor(i / 2) * 9.5 * s;
            roundBox(g, gx, gy, 15 * s, 7.5 * s, 1.5 * s, cols[i]!, 0);
          }
        } else {
          // T4: Distinct warm sunset show + crisp white subtitle bars + CC badge!
          g.fillStyle = '#5c4b5e';
          g.fillRect(tableX - 19 * s, tableTopY - 14 * s, 38 * s, 11 * s);
          // Crisp subtitle bars across bottom
          g.fillStyle = '#faf6ee';
          g.fillRect(tableX - 13 * s, tableTopY - 9 * s, 26 * s, 2.3 * s);
          g.fillRect(tableX - 9 * s, tableTopY - 5.5 * s, 18 * s, 2.1 * s);
          // Tiny gold CC badge top-right
          roundBox(g, tableX + 9 * s, tableTopY - 23.5 * s, 8 * s, 4.5 * s, 1 * s, '#f2d37a', 0);
        }
        g.restore();
        break;
      }

      case 'table_phone_center': {
        // l114-conv-1 / l17-conv-2 / l112-conv-1 / l113-conv-2:
        // T1-T2 dim Photo #1 (tilt left) -> T3-T4 swipes to warm golden-hour Photo #2 (tilt right)!
        const style: PhoneScreenStyle = turnNum >= 3 ? 'photo2' : 'photo';
        drawSmartphone(g, tableX, tableTopY - 11 * s, s * 0.82, turnNum >= 3 ? -0.18 : 0.20, style);
        break;
      }

      case 'diner_email_phone': {
        // l129-conv-1: T1 lit rejection email phone -> T2-T4 flipped face-down/off ("Forget that tonight")
        drawSmartphone(g, tableX - tableW * 0.08, tableTopY - 10 * s, s * 0.78, 0.24, turnNum === 1 ? 'feed' : 'off');
        if (turnNum === 1) {
          g.save();
          g.fillStyle = '#c85842';
          g.beginPath();
          g.arc(tableX - tableW * 0.08 + 7 * s, tableTopY - 20 * s, 3 * s, 0, Math.PI * 2);
          g.fill();
          g.restore();
        }
        break;
      }

      case 'diner_refill_glasses': {
        // l140-conv-2: overrides default full glasses -> visibly low/nearly empty T1-T3, freshly topped up T4!
        replacesDefaultDrinks = true;
        const full = turnNum >= 4;
        for (const ox of [-tableW * 0.22, tableW * 0.22]) {
          const gx = tableX + ox;
          roundBox(g, gx - 6 * s, tableTopY - 20 * s, 12 * s, 20 * s, 2 * s, 'rgba(232, 240, 244, 0.72)', lw * 0.85);
          const fillH = full ? 15 * s : 4 * s;
          roundBox(g, gx - 5 * s, tableTopY - fillH - 1 * s, 10 * s, fillH, 1 * s, '#9fc4d6', 0);
        }
        break;
      }

      case 'desk_tissue_box': {
        // l34-conv-1: pastel tissue box with crisp white tissue tuft on Sakura's desk!
        const bx = tableX - tableW * 0.14;
        roundBox(g, bx - 12 * s, tableTopY - 11 * s, 24 * s, 11 * s, 2.5 * s, '#9bb4c4', lw * 0.85);
        g.save();
        g.fillStyle = '#faf8f2';
        g.strokeStyle = INK;
        g.lineWidth = lw * 0.7;
        g.beginPath();
        g.moveTo(bx - 5 * s, tableTopY - 11 * s);
        g.quadraticCurveTo(bx - 8 * s, tableTopY - 22 * s, bx + 2 * s, tableTopY - 20 * s);
        g.quadraticCurveTo(bx + 8 * s, tableTopY - 17 * s, bx + 5 * s, tableTopY - 11 * s);
        g.closePath();
        g.fill();
        g.stroke();
        g.restore();
        break;
      }

      case 'desk_laptop_perms': {
        // l92-conv-1: anchored status badge above Sabina's desk laptop: T1 terracotta locked padlock -> T2-T3 green unlocked check!
        if (turnNum >= 4) break;
        const bx = tableX + tableW * 0.10;
        const by = tableTopY - 36 * s;
        roundBox(g, bx - 14 * s, by - 12 * s, 28 * s, 22 * s, 5 * s, '#faf5ea', lw * 0.85);
        if (turnNum === 1) {
          // Terracotta locked padlock
          g.save();
          g.strokeStyle = '#c45b46';
          g.lineWidth = Math.max(1.4, 1.8 * s);
          g.beginPath();
          g.arc(bx, by - 3 * s, 4 * s, Math.PI, 0);
          g.stroke();
          roundBox(g, bx - 5.5 * s, by - 3 * s, 11 * s, 8.5 * s, 2 * s, '#c45b46', lw * 0.55);
          g.restore();
        } else {
          drawCheckBadge(g, bx, by - 1 * s, 6.5 * s, '#5d8c66', lw * 0.65);
        }
        break;
      }

      case 'desk_laptop_calendar': {
        // l98-conv-2: anchored calendar card above Manager's laptop: T2 calendar lookup -> T3-T4 May 12-16 green approved!
        if (turnNum < 2) break;
        const bx = tableX + tableW * 0.10;
        const by = tableTopY - 38 * s;
        roundBox(g, bx - 16 * s, by - 13 * s, 32 * s, 24 * s, 4 * s, '#faf5ea', lw * 0.85);
        roundBox(g, bx - 16 * s, by - 13 * s, 32 * s, 6 * s, 3 * s, '#c86f58', lw * 0.65);
        // Calendar grid rows
        for (let r = 0; r < 2; r++) {
          const highlight = turnNum >= 3 && r === 1;
          roundBox(g, bx - 12 * s, by - 3 * s + r * 6 * s, 24 * s, 4 * s, 1 * s, highlight ? '#6d9b76' : '#d2cabd', 0);
        }
        if (turnNum >= 4) {
          drawCheckBadge(g, bx + 13 * s, by + 7 * s, 5.5 * s, '#5d8c66', lw * 0.6);
        }
        break;
      }

      case 'office_laptop_invoice': {
        // l101-conv-2: T3 invoice sent badge over left laptop -> T4 green check!
        if (turnNum < 3) break;
        const bx = tableX - tableW * 0.24;
        const by = tableTopY - 34 * s;
        roundBox(g, bx - 14 * s, by - 10 * s, 28 * s, 19 * s, 5 * s, '#faf5ea', lw * 0.8);
        if (turnNum === 3) {
          g.save();
          g.fillStyle = '#5c84a8';
          g.beginPath();
          g.moveTo(bx - 7 * s, by);
          g.lineTo(bx + 7 * s, by - 5 * s);
          g.lineTo(bx + 2 * s, by + 5 * s);
          g.closePath();
          g.fill();
          g.restore();
        } else {
          drawCheckBadge(g, bx, by, 5.5 * s, '#5d8c66', lw * 0.6);
        }
        break;
      }

      case 'office_laptop_slide4': {
        // l141-conv-1: T1-T2 red-flagged Slide 4 alert over laptop -> T3 cleared -> T4 sage waiting-room chime!
        if (turnNum === 3) break;
        const bx = tableX;
        const by = tableTopY - 34 * s;
        roundBox(g, bx - 15 * s, by - 11 * s, 30 * s, 20 * s, 5 * s, '#faf5ea', lw * 0.85);
        if (turnNum <= 2) {
          g.save();
          g.fillStyle = '#c85842';
          g.beginPath();
          g.arc(bx, by - 1 * s, 6.5 * s, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#faf5ea';
          g.fillRect(bx - 1.1 * s, by - 5 * s, 2.2 * s, 4.8 * s);
          g.fillRect(bx - 1.1 * s, by + 1.2 * s, 2.2 * s, 2.0 * s);
          g.restore();
        } else {
          // T4: client waiting-room green video chime badge!
          drawCheckBadge(g, bx, by - 1 * s, 6.5 * s, '#5d8c66', lw * 0.65);
        }
        break;
      }

      default:
        break;
    }
  }

  return replacesDefaultDrinks;
}
