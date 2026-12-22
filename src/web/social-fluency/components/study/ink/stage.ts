import { actor, type Art, type ArtImage } from './cels';
import { STAGINGS, type Beat, type CallSurface, type Room, type SceneMood, type ScenePropTag, type Shot, type SplitCallConfig, type SplitPanelConfig, type StagingId } from './direction';
import {
  paintBackgroundSceneProps,
  paintForegroundSceneProps,
  paintSceneMoodOverlay,
  paintTabletopSceneProps,
  type ScenePropContext,
} from './sceneProps';

const base = import.meta.env?.BASE_URL ?? '/';
const ASSET_REV = '2';

export interface CameraState {
  /** Continuous multi-plane depth [0=wide .. 0.25=two .. 0.55=near .. 1=closeup]. */
  zoomT: number;
  /** Continuous speaker pan [-1=right .. 0=center .. +1=left]. */
  pan: number;
}

export function shotToZoomT(shot: Shot): number {
  return shot === 'closeup' ? 1 : shot === 'near' ? 0.55 : shot === 'two' ? 0.25 : 0;
}

const decodedImageCache = new Map<string, Promise<ArtImage>>();
const syncImageCache = new Map<string, ArtImage>();

function preferredMaxSpriteHeight(): number {
  if (typeof window === 'undefined') return 1536;
  const dpr = window.devicePixelRatio || 1;
  const cores = typeof navigator !== 'undefined' ? (navigator.hardwareConcurrency || 8) : 8;
  // Cap decoded character sheet height to match device display & CPU budget:
  // 768p on 1x/low-core laptops (-75% VRAM/RAM), 1024p on mid-DPI, 1152p on 2x Retina (-44% RAM, still 1.5x supersampled).
  if (cores <= 4 || dpr <= 1.15) return 768;
  if (dpr <= 1.65) return 1024;
  return 1152;
}

function loadFallbackHtmlImage(url: string, priority: 'high' | 'low'): Promise<HTMLImageElement> {
  return (async () => {
    const img = new Image();
    img.decoding = 'async';
    try {
      (img as HTMLImageElement & { fetchPriority?: string }).fetchPriority = priority;
    } catch { /* unsupported browser */ }
    img.src = url;
    await img.decode();
    return img;
  })();
}

function loadDecodedImage(name: string, priority: 'high' | 'low' = 'high'): Promise<ArtImage> {
  const cached = decodedImageCache.get(name);
  if (cached) return cached;
  const url = `${base}ink-stage/${name}.webp?v=${ASSET_REV}`;
  const promise = (async (): Promise<ArtImage> => {
    if (typeof fetch === 'function' && typeof createImageBitmap === 'function') {
      try {
        const init: RequestInit & { priority?: string } = {};
        init.priority = priority;
        const res = await fetch(url, init);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        const raw = await createImageBitmap(blob);
        const maxH = preferredMaxSpriteHeight();
        // Downsample oversized 2x source atlases & room plates off the main thread once
        // to match the device's display DPR & CPU core budget (-44% to -75% RAM/VRAM).
        if (raw.height > maxH) {
          try {
            const resized = await createImageBitmap(raw, {
              resizeHeight: maxH,
              resizeQuality: 'high',
            });
            raw.close();
            syncImageCache.set(name, resized);
            return resized;
          } catch {
            // Browser lacks resizeHeight option — keep raw GPU-ready ImageBitmap.
          }
        }
        syncImageCache.set(name, raw);
        return raw;
      } catch {
        /* fallback cleanly to HTMLImageElement decode */
      }
    }
    const img = await loadFallbackHtmlImage(url, priority);
    syncImageCache.set(name, img);
    return img;
  })().catch((err) => {
    decodedImageCache.delete(name);
    throw err;
  });
  decodedImageCache.set(name, promise);
  return promise;
}

async function decodeFiles(files: readonly string[], priority: 'high' | 'low' = 'high'): Promise<Art> {
  return Object.fromEntries(await Promise.all(files.map(async (name) => {
    const img = await loadDecodedImage(name, priority);
    return [name, img] as const;
  })));
}

export function getCachedArtForStaging(stagingId: StagingId): Art | null {
  const files = STAGINGS[stagingId]?.atlases;
  if (!files) return null;
  const out: Art = {};
  for (const name of files) {
    const img = syncImageCache.get(name);
    if (!img) return null;
    out[name] = img;
  }
  return out;
}

export function getCachedBackdropForStaging(stagingId: StagingId): ArtImage | null {
  const first = STAGINGS[stagingId]?.atlases?.[0];
  if (!first) return null;
  return syncImageCache.get(first) ?? null;
}

export function loadBackdropForStaging(
  stagingId: StagingId,
  priority: 'high' | 'low' = 'high',
): Promise<ArtImage | null> {
  const first = STAGINGS[stagingId]?.atlases?.[0];
  if (!first) return Promise.resolve(null);
  const cached = syncImageCache.get(first);
  if (cached) return Promise.resolve(cached);
  return loadDecodedImage(first, priority).catch(() => null);
}

export function preloadStagingArt(stagingId: StagingId, priority: 'high' | 'low' = 'high'): Promise<void> {
  const files = STAGINGS[stagingId]?.atlases;
  if (!files || files.length === 0) return Promise.resolve();
  // Prioritize the compact room backdrop first so progressive first paint happens in <50ms.
  const [backdrop, ...rest] = files;
  const jobs: Promise<unknown>[] = [];
  if (backdrop) jobs.push(loadDecodedImage(backdrop, priority).catch(() => {}));
  for (const name of rest) {
    jobs.push(loadDecodedImage(name, priority).catch(() => {}));
  }
  return Promise.all(jobs).then(() => {});
}

export async function loadArtForStaging(stagingId: StagingId, priority: 'high' | 'low' = 'high'): Promise<Art> {
  const sync = getCachedArtForStaging(stagingId);
  if (sync) return sync;
  return decodeFiles(STAGINGS[stagingId].atlases, priority);
}

export async function loadArt(room: Room): Promise<Art> {
  const fallbackMap: Record<Room, StagingId> = {
    lift: 'l1-conv-1',
    cafe: 'l1-conv-2',
    seated: 'l1-conv-2:seated',
    lunch: 'l144-conv-2',
    grocery: 'l9-conv-2',
    iced: 'l126-conv-1',
    dinner: 'l145-conv-1',
    office: 'l145-conv-2',
    coffee: 'l35-conv-1',
    seminar: 'l79-conv-2',
    ramen: 'l135-conv-1',
    desk: 'l14-conv-2',
    desk_right: 'l8-conv-1',
    street: 'l3-conv-2',
    street_evening: 'l4-conv-2',
    cafe_mixed: 'l5-conv-1',
    market: 'l9-conv-1',
    park: 'l2-conv-1',
    lobby: 'l11-conv-1',
    lobby_rain: 'l11-conv-1',
    breakroom: 'l14-conv-1',
    hallway: 'l12-conv-2',
    party: 'l12-conv-1',
    apartment: 'l20-conv-1',
    apartment_table: 'l31-conv-2',
    kitchen: 'l22-conv-1',
    diner: 'l21-conv-2',
    gym: 'l36-conv-1',
    venue: 'l38-conv-1',
    store: 'l48-conv-1',
    clinic: 'l68-conv-1',
    clinic_mixed: 'l70-conv-1',
    transit: 'l64-conv-1',
    salon: 'l52-conv-1',
    salon_mixed_l: 'l52-conv-1',
    salon_mixed_r: 'l52-conv-2',
    desk_lobby: 'l54-conv-1',
    campus: 'l78-conv-1',
    campus_seat: 'l78-conv-2',
    office_stand: 'l87-conv-1',
    bistro_server_l: 'l45-conv-1',
    bistro_server_r: 'l45-conv-2',
    phone_split: 'l54-conv-2',
    video_split: 'l71-conv-2',
    bookstore: 'l105-conv-1',
    patio: 'l106-conv-1',
    patio_table: 'l107-conv-1',
  };
  return loadArtForStaging(fallbackMap[room]);
}

type Pen = CanvasRenderingContext2D;

// Resolution-independent crop helper for 768p-authored coordinates on Retina prop sheets.
function drawProp768(
  g: Pen,
  sheet: ArtImage,
  sx: number,
  sy: number,
  sw: number,
  sh: number,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
) {
  const r = sheet.height / 768;
  g.drawImage(sheet, sx * r, sy * r, sw * r, sh * r, dx, dy, dw, dh);
}

// Per-context offscreen backdrop cache so 24fps lip-sync never rescales the full room plate every frame.
interface PlateCacheEntry {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  key: string;
  plate: ArtImage;
}
const plateCaches = new WeakMap<Pen, PlateCacheEntry>();

function drawCachedRoomPlate(
  g: Pen,
  plate: ArtImage,
  backX: number,
  backY: number,
  bgDrawW: number,
  bgDrawH: number,
  w: number,
  h: number,
  room: Room,
  applyMoodTint = false,
): void {
  if (typeof document === 'undefined' || !g.canvas) {
    g.drawImage(plate, backX, backY, bgDrawW, bgDrawH);
    if (applyMoodTint) tintPaperMood(g, w, h, room);
    return;
  }
  const pxW = g.canvas.width || Math.round(w);
  const pxH = g.canvas.height || Math.round(h);
  const key = `${pxW}x${pxH}|${Math.round(backX * 2)}|${Math.round(backY * 2)}|${Math.round(bgDrawW * 2)}|${Math.round(bgDrawH * 2)}|${room}|${applyMoodTint ? 1 : 0}`;
  let entry = plateCaches.get(g);
  if (entry && entry.plate === plate && entry.key === key) {
    g.drawImage(entry.canvas, 0, 0, w, h);
    return;
  }
  if (!entry) {
    const off = document.createElement('canvas');
    const offCtx = off.getContext('2d', { alpha: false });
    if (!offCtx) {
      g.drawImage(plate, backX, backY, bgDrawW, bgDrawH);
      if (applyMoodTint) tintPaperMood(g, w, h, room);
      return;
    }
    entry = { canvas: off, ctx: offCtx, key: '', plate };
    plateCaches.set(g, entry);
  }
  if (entry.canvas.width !== pxW || entry.canvas.height !== pxH) {
    entry.canvas.width = pxW;
    entry.canvas.height = pxH;
  }
  const oc = entry.ctx;
  oc.setTransform(pxW / w, 0, 0, pxH / h, 0, 0);
  oc.imageSmoothingEnabled = true;
  oc.imageSmoothingQuality = 'high';
  oc.drawImage(plate, backX, backY, bgDrawW, bgDrawH);
  if (applyMoodTint) tintPaperMood(oc, w, h, room);
  entry.key = key;
  entry.plate = plate;
  g.drawImage(entry.canvas, 0, 0, w, h);
}

/** Instant progressive room-plate preview while character atlases finish decoding. */
export function paintBackdropPreview(
  g: Pen,
  plate: ArtImage,
  w: number,
  h: number,
  room: Room,
): void {
  if (!plate || plate.width <= 0 || plate.height <= 0 || w <= 0 || h <= 0) return;
  const cover = Math.max(w / plate.width, h / plate.height);
  const dw = plate.width * cover;
  const dh = plate.height * cover;
  const dx = (w - dw) * 0.5;
  const dy = (h - dh) * 0.5;
  drawCachedRoomPlate(g, plate, dx, dy, dw, dh, w, h, room, true);
  paintScreenPaperGrain(g, w, h);
}

// Cached 1:1 screen-space cold-press paper grain tile so paper tooth never scales or blurs on camera cuts.
let cachedPaperPattern: CanvasPattern | null | undefined;
function getScreenPaperPattern(g: Pen): CanvasPattern | null {
  if (cachedPaperPattern !== undefined) return cachedPaperPattern;
  if (typeof document === 'undefined') {
    cachedPaperPattern = null;
    return null;
  }
  const tile = document.createElement('canvas');
  tile.width = 160;
  tile.height = 160;
  const tg = tile.getContext('2d');
  if (!tg) {
    cachedPaperPattern = null;
    return null;
  }
  const imgData = tg.createImageData(160, 160);
  const d = imgData.data;
  // Deterministic LCG fine paper-fiber grain (zero runtime randomness jitter)
  let seed = 0x51f2a9c3;
  for (let i = 0; i < d.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const v = (seed >>> 24) & 0xff;
    const shade = v > 128 ? 248 : 38;
    const alpha = Math.abs(v - 128) >> 3; // 0..15 subtle physical tooth
    d[i] = shade;
    d[i + 1] = shade - 2;
    d[i + 2] = shade - 5;
    d[i + 3] = alpha;
  }
  tg.putImageData(imgData, 0, 0);
  cachedPaperPattern = g.createPattern(tile, 'repeat');
  return cachedPaperPattern;
}

function paintScreenPaperGrain(g: Pen, w: number, h: number) {
  const pat = getScreenPaperPattern(g);
  if (!pat) return;
  g.save();
  g.fillStyle = pat;
  g.fillRect(0, 0, w, h);
  g.restore();
}

// Matte TED-Ed paper ground anchor: subtle flat wash oval + broken hand-inked dash ticks (`— ·`).
function groundAnchor(g: Pen, x: number, y: number, width: number) {
  g.save();
  g.translate(x, y);
  g.fillStyle = 'rgba(42, 34, 30, 0.14)';
  g.beginPath();
  g.ellipse(0, 0, width * 0.78, width * 0.085, 0, 0, Math.PI * 2);
  g.fill();

  g.strokeStyle = 'rgba(36, 32, 30, 0.58)';
  g.lineWidth = 1.45;
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(-width * 0.92, 1.5);
  g.lineTo(-width * 0.74, 1.5);
  g.moveTo(width * 0.72, 1.5);
  g.lineTo(width * 0.88, 1.5);
  g.moveTo(width * 0.95, 1.5);
  g.lineTo(width * 0.98, 1.5);
  g.stroke();
  g.restore();
}

const steamPaths: readonly string[] = [
  'M-2 -4 C5 -14 -9 -20 -2 -30',
  'M0 -7 C-6 -18 6 -22 -1 -33',
  'M2 -11 C-5 -24 4 -26 0 -38',
  'M0 -16 Q5 -24 -1 -35',
];
const steamPathCache: Array<Path2D | null> = [null, null, null, null];

function steam(g: Pen, x: number, y: number, scale: number, step: number) {
  const idx = ((step % 4) + 4) % 4;
  let path = steamPathCache[idx];
  if (!path && typeof Path2D !== 'undefined') {
    path = new Path2D(steamPaths[idx]!);
    steamPathCache[idx] = path;
  }
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  g.lineWidth = 1.8;
  g.lineCap = 'round';
  g.strokeStyle = '#5a504b';
  g.globalAlpha = [.28, .38, .24, .14][idx]!;
  if (path) g.stroke(path);
  g.restore();
}

function paintLobbyDoorRain(
  g: Pen,
  backX: number,
  backY: number,
  drawW: number,
  drawH: number,
  step: number,
) {
  // Subtle cool rainy tint + crisp diagonal rain streaks clipped cleanly inside the apartment lobby glass door.
  g.save();
  const rx = backX + 0.595 * drawW;
  const ry = backY + 0.330 * drawH;
  const rw = 0.200 * drawW;
  const rh = 0.448 * drawH;
  g.beginPath();
  g.rect(rx, ry, rw, rh);
  g.clip();

  g.fillStyle = 'rgba(138, 166, 190, 0.24)';
  g.fillRect(rx, ry, rw, rh);

  g.strokeStyle = 'rgba(64, 88, 108, 0.36)';
  g.lineWidth = Math.max(1.0, drawH / 880);
  g.lineCap = 'round';
  const phase = (step % 4) * 0.25;
  g.beginPath();
  for (let i = 0; i < 22; i++) {
    const col = ((i * 37) % 100) / 100;
    const row = (((i * 29) % 100) / 100 + phase) % 1;
    const x0 = rx + col * rw;
    const y0 = ry + row * rh;
    const len = drawH * 0.042;
    g.moveTo(x0, y0);
    g.lineTo(x0 - len * 0.28, y0 + len);
  }
  g.stroke();
  g.restore();
}

function tintPaperMood(g: Pen, w: number, h: number, room: Room) {
  if (
    room !== 'grocery' &&
    room !== 'iced' &&
    room !== 'dinner' &&
    room !== 'ramen' &&
    room !== 'lobby_rain' &&
    room !== 'party' &&
    room !== 'street_evening' &&
    room !== 'venue'
  ) {
    return;
  }
  g.save();
  g.globalCompositeOperation = 'multiply';
  g.fillStyle =
    room === 'grocery'
      ? 'rgba(244, 224, 218, 0.55)'
      : room === 'dinner'
        ? 'rgba(244, 224, 200, 0.50)'
        : room === 'ramen'
          ? 'rgba(252, 234, 210, 0.28)'
          : room === 'lobby_rain'
            ? 'rgba(220, 230, 238, 0.40)'
            : room === 'party' || room === 'venue'
              ? 'rgba(252, 238, 216, 0.26)'
              : room === 'street_evening'
                ? 'rgba(216, 220, 238, 0.36)'
                : 'rgba(214, 232, 232, 0.62)';
  g.fillRect(0, 0, w, h);
  g.restore();
}

// Single-side café table for Lesson 1 seated study (?stage=drawn-seated).
function soloSideTable(g: Pen, art: Art, x: number, foot: number, h: number, held: boolean, step: number) {
  const sheet = art['ted-props']!;
  const tableH = h * 0.54;
  const k = tableH / 426;
  const tw = 266 * k;
  const sx = held ? 387 : 73;
  drawProp768(g, sheet, sx, 221, 266, 426, x - tw * 0.5, foot - tableH, tw, tableH);
  if (!held) steam(g, x + tw * 0.16, foot - tableH + 62 * k, k * 0.9, step);
}

function paintLiftArrivalGlow(g: Pen, backX: number, backY: number, drawW: number, drawH: number) {
  g.save();
  const cx = backX + (836 / 1672) * drawW;
  const cy = backY + (210 / 941) * drawH;
  const rad = (24 / 941) * drawH;
  const glow = g.createRadialGradient(cx, cy, 0, cx, cy, rad);
  glow.addColorStop(0, 'rgba(255, 234, 170, 0.62)');
  glow.addColorStop(1, 'rgba(255, 210, 115, 0)');
  g.fillStyle = glow;
  g.beginPath();
  g.arc(cx, cy, rad, 0, Math.PI * 2);
  g.fill();
  g.restore();
}

function paintPlantedGroceryBag(g: Pen, art: Art, lx: number, ly: number, lh: number, drawAnchor: boolean) {
  const sheet = art['ted-props'];
  if (!sheet) return;
  const bagH = lh * 0.365;
  const k = bagH / 212;
  const bagW = 145 * k;
  const cx = lx + lh * 0.212;
  const footY = ly - lh * 0.010;
  if (drawAnchor) groundAnchor(g, cx, footY - 1, bagW * 0.55);
  drawProp768(g, sheet, 1093, 453, 145, 212, cx - bagW * 0.5, footY - bagH, bagW, bagH);
}

function paintWorkOrRamenTable(
  g: Pen,
  art: Art,
  room: 'office' | 'seminar' | 'ramen' | 'campus_seat',
  tableX: number,
  foot: number,
  seatH: number,
  step: number,
) {
  const sheet = art['ted-work-props'];
  if (!sheet) return;
  if (room === 'ramen') {
    const tableH = seatH * 0.445;
    const tk = tableH / 264;
    const tw = 396 * tk;
    const dx = tableX - tw * 0.5;
    const dy = foot - tableH;
    drawProp768(g, sheet, 923, 307, 396, 264, dx, dy, tw, tableH);
    // Rising animated steam wisps directly above both ceramic ramen bowls!
    steam(g, dx + tw * 0.22, dy + tableH * 0.14, tk * 0.95, step);
    steam(g, dx + tw * 0.78, dy + tableH * 0.14, tk * 0.95, (step + 2) % 4);
    return;
  }
  // Rectangular conference / seminar table with two laptops, open notebook, pen & mug.
  const tableH = seatH * 0.475;
  const tk = tableH / 281;
  const tw = 407 * tk;
  const dx = tableX - tw * 0.5;
  const dy = foot - tableH;
  drawProp768(g, sheet, 47, 290, 407, 281, dx, dy, tw, tableH);
  steam(g, dx + tw * 0.56, dy + tableH * 0.30, tk * 0.72, step);
}

function paintDroppedKnitGlove(g: Pen, x: number, y: number, scale: number) {
  // Subtle hand-inked dark-olive dropped knit glove resting flat on the grocery aisle floor (l9-conv-1 T1..T2).
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  g.fillStyle = 'rgba(42, 34, 30, 0.14)';
  g.beginPath();
  g.ellipse(0, 3, 18, 4.5, 0, 0, Math.PI * 2);
  g.fill();

  g.fillStyle = '#5c6449';
  g.strokeStyle = '#24201e';
  g.lineWidth = 1.65;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  g.beginPath();
  g.moveTo(-14, 1);
  g.quadraticCurveTo(-12, -5, -4, -5);
  g.lineTo(5, -6);
  g.quadraticCurveTo(13, -6, 13, -2);
  g.quadraticCurveTo(14, 2, 7, 3);
  g.lineTo(-4, 3);
  g.lineTo(-14, 2.5);
  g.closePath();
  g.fill();
  g.stroke();
  // Ribbed cuff accent lines
  g.beginPath();
  g.moveTo(-10, -3.5);
  g.lineTo(-10, 2.2);
  g.moveTo(-7, -4);
  g.lineTo(-7, 2.4);
  g.stroke();
  g.restore();
}

function paintOfficeWorkstationDesk(
  g: Pen,
  art: Art,
  deskX: number,
  foot: number,
  seatH: number,
  step: number,
) {
  const sheet = art['ted-work-props'];
  if (!sheet) return;
  const deskH = seatH * 0.52;
  const dk = deskH / 304;
  const dw = 399 * dk;
  const dx = deskX - dw * 0.5;
  const dy = foot - deskH;
  drawProp768(g, sheet, 489, 267, 399, 304, dx, dy, dw, deskH);
  // Subtle steam above the sage mug on the right side of the desk
  steam(g, dx + dw * 0.80, dy + deskH * 0.26, dk * 0.75, step);
}

function paintSharedTable(
  g: Pen,
  art: Art,
  room: Room,
  tableX: number,
  foot: number,
  seatH: number,
  lx: number,
  ly: number,
  lh: number,
  rx: number,
  ry: number,
  rh: number,
  beat: Beat,
  step: number,
  sceneProps?: readonly ScenePropTag[],
  propCtx?: ScenePropContext,
) {
  const sheet = art['ted-props'];
  if (!sheet) return;
  const tableH = seatH * 0.525;
  const tk = tableH / 341;
  const tw = 306 * tk;
  const dx = tableX - tw * 0.5;
  const dy = foot - tableH;
  drawProp768(g, sheet, 700, 306, 306, 341, dx, dy, tw, tableH);

  const surfaceY = dy + 42 * tk;
  const tabletopCtx = propCtx
    ? { ...propCtx, tableX, tableTopY: surfaceY + 11 * tk, tableW: tw }
    : undefined;
  const replacesDrinks = tabletopCtx
    ? paintTabletopSceneProps(sceneProps, tabletopCtx)
    : false;
  if (replacesDrinks) return;

  if (room === 'lunch' || room === 'office' || room === 'coffee') {
    const ck = tk * 0.72;
    const spots = [
      { cx: tableX - tw * 0.215, held: beat.cupLeftHeld, flip: true },
      { cx: tableX + tw * 0.215, held: beat.cupRightHeld, flip: false },
    ] as const;

    for (const s of spots) {
      const baseSaucerY = surfaceY + 12 * tk;
      g.save();
      g.translate(s.cx, baseSaucerY);
      if (s.flip) g.scale(-1, 1);
      if (s.held) {
        const ew = 124 * ck, eh = 49 * ck;
        drawProp768(g, sheet, 1183, 188, 124, 49, -ew * 0.48, -eh, ew, eh);
      } else {
        const fw = 112 * ck, fh = 84 * ck;
        drawProp768(g, sheet, 1048, 157, 112, 84, -fw * 0.48, -fh, fw, fh);
      }
      g.restore();
      if (!s.held) {
        steam(g, s.cx + (s.flip ? 3 : -3) * ck, baseSaucerY - 85 * ck, ck * 0.9, (step + (s.flip ? 1 : 0)) % 4);
      }
    }
    if (beat.cupLeftHeld) steam(g, lx + lh * 0.145, ly - lh * 0.67, lh / 640, step);
    if (beat.cupRightHeld) steam(g, rx - rh * 0.135, ry - rh * 0.72, rh / 640, (step + 2) % 4);
  } else if (room === 'grocery') {
    const gk = tk * 0.56;
    const gw = 69 * gk;
    const gh = 106 * gk;
    const gx = tableX + tw * 0.18;
    const gy = surfaceY + 12 * tk;
    g.save();
    g.translate(gx, gy);
    if (beat.glassBumped) g.rotate(0.09);
    drawProp768(g, sheet, 1202, 305, 69, 106, -gw * 0.5, -gh, gw, gh);
    if (beat.glassBumped) {
      g.lineCap = 'round';
      g.strokeStyle = '#24201e';
      g.lineWidth = Math.max(1.2, 1.6 * gk);
      g.beginPath();
      g.moveTo(-gw * 0.68, -gh * 0.78);
      g.lineTo(-gw * 0.86, -gh * 0.88);
      g.moveTo(gw * 0.68, -gh * 0.74);
      g.lineTo(gw * 0.86, -gh * 0.84);
      g.stroke();
    }
    g.restore();
  } else if (room === 'dinner' || room === 'diner' || room === 'apartment_table' || room === 'patio_table') {
    const gk = tk * 0.56;
    const gw = 69 * gk;
    const gh = 106 * gk;
    for (const [cx, dyOff] of [
      [tableX - tw * 0.20, 11],
      [tableX + tw * 0.20, 13],
    ] as const) {
      g.save();
      g.translate(cx, surfaceY + dyOff * tk);
      drawProp768(g, sheet, 1202, 305, 69, 106, -gw * 0.5, -gh, gw, gh);
      g.restore();
    }
  } else if (room === 'iced') {
    const ik = tk * 0.58;
    const iw = 74 * ik;
    const ih = 143 * ik;
    for (const [cx, flip, dyOff] of [
      [tableX - tw * 0.21, true, 10],
      [tableX + tw * 0.21, false, 12],
    ] as const) {
      g.save();
      g.translate(cx, surfaceY + dyOff * tk);
      if (flip) g.scale(-1, 1);
      drawProp768(g, sheet, 1069, 269, 74, 143, -iw * 0.5, -ih, iw, ih);
      g.restore();
    }
  }
}

function paintCallVoiceWaves(
  g: Pen,
  x: number,
  y: number,
  dir: 1 | -1,
  scale: number,
  step: number,
  color = '#3b6a4c',
) {
  // Subtle stepped hand-inked acoustic arcs emanating from an active phone or handset medallion.
  const count = 1 + (step % 3); // 1 -> 2 -> 3 gentle ripples at 4fps
  g.save();
  g.translate(x, y);
  g.scale(dir * scale, scale);
  g.strokeStyle = color;
  g.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const r = 6 + i * 5.2;
    g.globalAlpha = 0.78 - i * 0.2;
    g.lineWidth = Math.max(1.3, 1.85 - i * 0.2);
    g.beginPath();
    g.arc(0, 0, r, -0.58, 0.58);
    g.stroke();
  }
  g.restore();
}

function paintHandsetMedallion(
  g: Pen,
  cx: number,
  cy: number,
  radius: number,
  leftSpeaking: boolean,
  speakingActive: boolean,
  step: number,
) {
  // Crisp hand-inked editorial circular medallion with a classic curved telephone handset silhouette.
  g.save();
  // Soft paper ring halo
  g.fillStyle = '#f8f1e4';
  g.strokeStyle = '#2d2825';
  g.lineWidth = 2.0;
  g.beginPath();
  g.arc(cx, cy, radius, 0, Math.PI * 2);
  g.fill();
  g.stroke();

  // Subtle inner sage accent ring
  g.strokeStyle = 'rgba(95, 140, 102, 0.45)';
  g.lineWidth = 1.15;
  g.beginPath();
  g.arc(cx, cy, radius - 3.2, 0, Math.PI * 2);
  g.stroke();

  // Classic diagonal telephone receiver silhouette (instantly readable at every size)
  const s = radius / 17;
  g.save();
  g.translate(cx, cy);
  g.rotate(-0.72);
  g.scale(s, s);
  g.fillStyle = '#2d2825';
  g.beginPath();
  g.moveTo(-7.8, -1.6);
  g.quadraticCurveTo(-8.2, -5.2, -4.6, -5.2);
  g.lineTo(-3.4, -5.2);
  g.quadraticCurveTo(-2.2, -5.2, -2.0, -3.5);
  g.lineTo(-1.8, -1.8);
  g.quadraticCurveTo(0, -1.0, 1.8, -1.8);
  g.lineTo(2.0, -3.5);
  g.quadraticCurveTo(2.2, -5.2, 3.4, -5.2);
  g.lineTo(4.6, -5.2);
  g.quadraticCurveTo(8.2, -5.2, 7.8, -1.6);
  g.quadraticCurveTo(7.3, 4.6, 0, 4.6);
  g.quadraticCurveTo(-7.3, 4.6, -7.8, -1.6);
  g.closePath();
  g.fill();
  g.restore();

  // Subtle acoustic arcs on the active speaker's side of the medallion
  if (speakingActive) {
    const dir: 1 | -1 = leftSpeaking ? -1 : 1;
    paintCallVoiceWaves(g, cx + dir * (radius + 3), cy, dir, Math.max(0.75, s * 0.95), step, '#3b6a4c');
  }
  g.restore();
}

function paintSignalBadge(g: Pen, x: number, y: number, weak: boolean, step: number) {
  // Minimal flat-matte mobile signal bar badge for outdoor/walking phone panels.
  g.save();
  const bw = 34;
  const bh = 20;
  g.fillStyle = 'rgba(248, 241, 228, 0.92)';
  g.strokeStyle = '#2d2825';
  g.lineWidth = 1.4;
  g.beginPath();
  g.roundRect(x, y, bw, bh, 6);
  g.fill();
  g.stroke();

  const litBars = weak ? (step % 2 === 0 ? 1 : 2) : 4;
  const barX0 = x + 7;
  const baseBottom = y + bh - 5;
  for (let i = 0; i < 4; i++) {
    const barH = 3.5 + i * 2.4;
    g.fillStyle = i < litBars ? (weak ? '#b86a54' : '#4f7d58') : 'rgba(45, 40, 37, 0.22)';
    g.beginPath();
    g.roundRect(barX0 + i * 5.2, baseBottom - barH, 3.2, barH, 1.2);
    g.fill();
  }
  g.restore();
}

function paintCallForegroundDesk(
  g: Pen,
  art: Art,
  surface: CallSurface,
  px: number,
  py: number,
  panelW: number,
  panelH: number,
  sideIdx: 0 | 1,
  isSpeakingSide: boolean,
  voiceMoving: boolean,
  step: number,
) {
  if (surface === 'none') return;
  const sheet = art['ted-call-props'];
  if (!sheet) return;
  const narrow = panelW < 220;
  const spec =
    surface === 'office'
      ? { sx: 49, sy: 295, sw: 403, sh: 179, phoneX: 0.675, phoneY: 0.25, mugX: 0.825, mugY: 0.44, drawScreenWave: false }
      : surface === 'kitchen'
        ? { sx: 914, sy: 295, sw: 403, sh: 179, phoneX: 0.375, phoneY: 0.25, mugX: 0.215, mugY: 0.42, drawScreenWave: true }
        : { sx: 481, sy: 302, sw: 403, sh: 172, phoneX: 0.205, phoneY: 0.27, mugX: 0.768, mugY: 0.34, drawScreenWave: true };

  const dw = panelW * (narrow ? 0.96 : 0.82);
  const dh = dw * (spec.sh / spec.sw);
  const dx = px + (panelW - dw) * 0.5;
  const dy = py + panelH - dh * (narrow ? 0.96 : 0.86);

  drawProp768(g, sheet, spec.sx, spec.sy, spec.sw, spec.sh, dx, dy, dw, dh);

  // Subtle animated steam wisps above the desk mug
  const mugSteamX = dx + dw * spec.mugX;
  const mugSteamY = dy + dh * (spec.mugY - 0.08);
  steam(g, mugSteamX, mugSteamY, (dw / 403) * 0.82, (step + sideIdx * 2) % 4);

  // Live miniature sage voice waveform on dark smartphone screens (props 1 & 2) so both desks show an active call
  const phoneCx = dx + dw * spec.phoneX;
  const phoneCy = dy + dh * spec.phoneY;
  if (spec.drawScreenWave) {
    g.save();
    g.translate(phoneCx, phoneCy + dh * 0.06);
    g.rotate(surface === 'home' ? -0.14 : -0.10);
    const barUnit = Math.max(1.2, dw / 185);
    const heights = isSpeakingSide
      ? [
          [2.4, 5.2, 7.6, 4.4, 2.6],
          [3.6, 6.8, 4.2, 6.4, 3.0],
          [2.8, 4.2, 8.0, 5.2, 3.4],
          [4.0, 6.0, 5.0, 7.2, 2.4],
        ][step % 4]!
      : [1.6, 2.2, 2.6, 2.2, 1.6];
    g.strokeStyle = isSpeakingSide ? '#88b98f' : 'rgba(136, 185, 143, 0.52)';
    g.lineWidth = Math.max(1.1, barUnit * 0.85);
    g.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const bx = (i - 2) * barUnit * 1.95;
      const bh = heights[i]! * (barUnit * 0.58);
      g.beginPath();
      g.moveTo(bx, -bh);
      g.lineTo(bx, bh);
      g.stroke();
    }
    // Tiny green call dot at bottom of screen
    g.fillStyle = '#6da375';
    g.beginPath();
    g.arc(0, dh * 0.145, Math.max(2.0, barUnit * 1.35), 0, Math.PI * 2);
    g.fill();
    g.restore();
  }

  // Animated hand-inked sound-wave arcs radiating from the active speaker's smartphone toward the split
  if (isSpeakingSide) {
    const dir: 1 | -1 = sideIdx === 0 ? 1 : -1;
    const waveX = phoneCx + dir * (dw * 0.075);
    const waveY = phoneCy + dh * 0.02;
    paintCallVoiceWaves(g, waveX, waveY, dir, Math.max(0.65, dw / 340), voiceMoving ? step : 1, '#3b6a4c');
  }
}

function defaultSplitAnchor(bgName: string, sideIdx: 0 | 1, narrowPanel: boolean): number {
  if (bgName === 'ted-call-office') return narrowPanel ? (sideIdx === 0 ? 0.34 : 0.68) : 0.5;
  if (bgName === 'ted-call-home') return narrowPanel ? (sideIdx === 0 ? 0.32 : 0.68) : 0.5;
  if (bgName === 'ted-office') return sideIdx === 0 ? 0.16 : 0.86;
  if (bgName === 'ted-apartment') return sideIdx === 0 ? 0.15 : 0.85;
  if (bgName === 'ted-desk-lobby') return 0.84;
  if (bgName === 'ted-kitchen') return sideIdx === 0 ? 0.12 : 0.88;
  if (bgName === 'ted-street') return sideIdx === 0 ? 0.15 : 0.85;
  if (bgName === 'ted-cafe') return 0.74;
  if (bgName === 'ted-clinic') return 0.86;
  return 0.5;
}

export function paint(
  g: Pen,
  art: Art,
  w: number,
  h: number,
  room: Room,
  beat: Beat,
  leftSpeaking: boolean,
  mouthL: string,
  mouthR: string,
  step: number,
  caption: number | null,
  boil = 0,
  mouthM = 'sil',
  splitCall?: SplitCallConfig,
  turnNum = 1,
  cam?: CameraState,
  sceneProps?: readonly ScenePropTag[],
  sceneMood?: SceneMood,
): { left: number; mid?: number; right: number; top: number } {
  const lift = room === 'lift';
  const street = room === 'street' || room === 'street_evening';
  const park = room === 'park';
  const lobby = room === 'lobby' || room === 'lobby_rain';
  const breakroom = room === 'breakroom';
  const hallway = room === 'hallway';
  const party = room === 'party';
  const market = room === 'market';
  const apartment = room === 'apartment';
  const kitchen = room === 'kitchen';
  const gym = room === 'gym';
  const venue = room === 'venue';
  const store = room === 'store';
  const clinic = room === 'clinic';
  const clinicMixed = room === 'clinic_mixed';
  const transit = room === 'transit';
  const salon = room === 'salon';
  const deskLobby = room === 'desk_lobby';
  const campus = room === 'campus';
  const officeStand = room === 'office_stand';
  const bookstore = room === 'bookstore';
  const patio = room === 'patio';
  const openStandingPlate =
    street || park || lobby || breakroom || hallway || party || market ||
    apartment || kitchen || gym || venue || store || clinic || transit ||
    salon || deskLobby || campus || officeStand || bookstore || patio;
  const soloSeated = room === 'seated';
  const deskMixed = room === 'desk';
  const deskRightMixed = room === 'desk_right';
  const cafeMixed = room === 'cafe_mixed';
  const bistroServerL = room === 'bistro_server_l';
  const bistroServerR = room === 'bistro_server_r';
  const salonMixedL = room === 'salon_mixed_l';
  const salonMixedR = room === 'salon_mixed_r';
  const splitCallRoom = room === 'phone_split' || room === 'video_split';
  const wideWorkTable = room === 'office' || room === 'seminar' || room === 'ramen' || room === 'campus_seat';
  const bothSeated =
    room === 'lunch' ||
    room === 'grocery' ||
    room === 'iced' ||
    room === 'dinner' ||
    room === 'coffee' ||
    room === 'diner' ||
    room === 'apartment_table' ||
    room === 'patio_table' ||
    wideWorkTable;
  const wide = beat.shot === 'wide';
  const near = beat.shot === 'near';
  const closeup = beat.shot === 'closeup';
  const zt = cam ? Math.max(0, Math.min(1, cam.zoomT)) : shotToZoomT(beat.shot);
  const panSign = cam ? Math.max(-1, Math.min(1, cam.pan)) : (leftSpeaking ? 1 : -1);
  const panStrength = cam ? Math.max(0, (zt - 0.55) / 0.45) : (closeup ? 1 : 0);

  const safe = caption === null || caption <= 0
    ? h * (wide ? .185 : .145)
    : Math.max(
        h * (near && !lift ? .285 : .26),
        Math.min(h * .52, caption + 28),
        w < 550 && !wide ? Math.min(148, h * .36) : 0,
      );
  const ground = h - Math.max(40, h * .09);
  const full = Math.max(120, ground - safe);

  // Split-screen TED-Ed flat-matte Phone Call & Video Call renderer
  if (splitCallRoom) {
    const isVideo = room === 'video_split';
    const narrow = w < 560;
    const resolveBg = (cfg: SplitPanelConfig | undefined, sideIdx: 0 | 1): { name: string; img: ArtImage } => {
      const requested = cfg?.bg;
      if (requested && art[requested]) return { name: requested, img: art[requested]! };
      const order = sideIdx === 0
        ? ['ted-call-office', 'ted-desk-lobby', 'ted-office', 'ted-clinic', 'ted-cafe', 'ted-street']
        : ['ted-call-home', 'ted-apartment', 'ted-kitchen', 'ted-street', 'ted-lobby', 'ted-office'];
      for (const key of order) {
        if (art[key]) return { name: key, img: art[key]! };
      }
      const firstKey = Object.keys(art)[0]!;
      return { name: firstKey, img: art[firstKey]! };
    };

    const leftPanelCfg = splitCall?.left;
    const rightPanelCfg = splitCall?.right;
    const leftBgInfo = resolveBg(leftPanelCfg, 0);
    const rightBgInfo = resolveBg(rightPanelCfg, 1);

    // Warm hand-inked parchment outer frame for both Phone & Video editorial compositions
    g.fillStyle = isVideo ? '#efe7d8' : '#f4ece0';
    g.fillRect(0, 0, w, h);

    const outerPad = isVideo ? Math.max(8, Math.round(w * 0.015)) : Math.max(5, Math.round(w * 0.008));
    const topBarH = isVideo ? (narrow ? 22 : 26) : 0;
    const topPad = outerPad + topBarH;
    const botPad = outerPad + (isVideo ? (narrow ? 4 : 6) : 0);
    const gap = isVideo ? (narrow ? 6 : 10) : 0;
    const panelW = (w - outerPad * 2 - gap) * 0.5;
    const panelH = h - topPad - botPad;
    const radius = isVideo ? 10 : 6;
    const narrowPanel = panelW / Math.max(1, panelH) < 0.65;

    // Minimalist TED-Ed video-call top window bar (traffic-light dots + crisp tiny camera glyph)
    if (isVideo) {
      g.save();
      const barMidY = outerPad + topBarH * 0.44;
      const dotR = narrow ? 3.0 : 3.5;
      const dotColors = ['#c98572', '#d9b56a', '#7da182'];
      for (let i = 0; i < 3; i++) {
        g.fillStyle = dotColors[i]!;
        g.strokeStyle = '#2d2825';
        g.lineWidth = 1.05;
        g.beginPath();
        g.arc(outerPad + 10 + i * (dotR * 3.1), barMidY, dotR, 0, Math.PI * 2);
        g.fill();
        g.stroke();
      }
      // Minimal hand-inked video camera glyph centered in top bar
      const camX = w * 0.5;
      g.strokeStyle = '#38322e';
      g.fillStyle = '#faf4e8';
      g.lineWidth = 1.45;
      g.lineJoin = 'round';
      g.beginPath();
      g.roundRect(camX - 9, barMidY - 4.8, 12.5, 9.6, 2.2);
      g.fill();
      g.stroke();
      g.beginPath();
      g.moveTo(camX + 3.5, barMidY - 2.2);
      g.lineTo(camX + 8.5, barMidY - 4.4);
      g.lineTo(camX + 8.5, barMidY + 4.4);
      g.lineTo(camX + 3.5, barMidY + 2.2);
      g.closePath();
      g.fill();
      g.stroke();
      // Subtle live sage status dot beside camera
      g.fillStyle = '#5d8c66';
      g.beginPath();
      g.arc(camX + 16, barMidY, 2.8, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    // Chest-up / waist-up editorial portrait framing: large expressive faces, zero dead ceiling, zero floating knees
    const hasBubble = caption !== null && caption > 4;
    const crownY = hasBubble
      ? Math.max(topPad + panelH * (narrow ? 0.10 : 0.11), Math.min(h * 0.36, caption + 20))
      : topPad + panelH * (narrow ? 0.12 : 0.12);
    const availH = Math.max(120, topPad + panelH - crownY);
    const shotScale = closeup ? 1.06 : near ? 1.01 : 0.96;
    const torsoFrac = isVideo ? 0.49 : 0.53;
    const maxByW = panelW * (narrow ? 2.36 : 1.56);
    const size = Math.min((availH / torsoFrac) * shotScale, maxByW);
    const baseY = crownY + size;
    const boilL = boil === 0 ? 0 : boil;
    const boilR = boil === 0 ? 0 : ((boil + 1) % 3);
    const voiceMoving = (leftSpeaking ? mouthL : mouthR) !== 'sil';

    const drawHalf = (
      sideIdx: 0 | 1,
      bgInfo: { name: string; img: ArtImage },
      cfg: SplitPanelConfig | undefined,
      pose: Beat['left'],
      eyes: Beat['eyesL'],
      mouth: string,
      boilPh: number,
      baseTint: string,
    ): number => {
      const px = outerPad + sideIdx * (panelW + gap);
      const py = topPad;
      const isSpeakingSide = sideIdx === 0 ? leftSpeaking : !leftSpeaking;
      const isMuted = isVideo && cfg?.mutedTurn === turnNum;
      const surface: CallSurface = isVideo
        ? 'none'
        : (cfg?.surface ?? (sideIdx === 0 ? 'office' : 'home'));

      g.save();
      g.beginPath();
      if (isVideo) {
        g.roundRect(px, py, panelW, panelH, radius);
      } else {
        const tl = sideIdx === 0 ? radius : 0;
        const tr = sideIdx === 1 ? radius : 0;
        const br = sideIdx === 1 ? radius : 0;
        const bl = sideIdx === 0 ? radius : 0;
        g.roundRect(px, py, panelW, panelH, [tl, tr, br, bl]);
      }
      g.clip();

      // Anchor room backdrop cleanly to its rich architectural zone (never blank center walls!)
      const bg = bgInfo.img;
      const cover = Math.max(panelW / bg.width, panelH / bg.height) * 1.03;
      const dw = bg.width * cover;
      const dh = bg.height * cover;
      const anchorX = cfg?.anchorX ?? defaultSplitAnchor(bgInfo.name, sideIdx, narrowPanel);
      const rawBgX = px + panelW * 0.5 - dw * anchorX;
      const bgX = Math.min(px, Math.max(px + panelW - dw, rawBgX));
      const bgY = py + (panelH - dh) * 0.42;
      g.drawImage(bg, bgX, bgY, dw, dh);

      // Subtle warm/cool spatial separation tint + optional dusk mood
      g.fillStyle = baseTint;
      g.fillRect(px, py, panelW, panelH);
      if (cfg?.dusk) {
        g.save();
        g.globalCompositeOperation = 'multiply';
        g.fillStyle = 'rgba(216, 220, 238, 0.34)';
        g.fillRect(px, py, panelW, panelH);
        g.restore();
      }

      // Draw chest-up expressive 2x Retina character (slight outward offset on narrow phones so inward hand gestures stay clear of center divider)
      const cx = px + panelW * (narrow ? (sideIdx === 0 ? 0.44 : 0.56) : 0.5);
      const headX = actor(g, art, pose, cx, baseY, size, eyes, mouth, boilPh);

      // Foreground call desk/counter with smartphone on stand, laptop/notebook, steaming mug & voice arcs
      if (!isVideo) {
        paintCallForegroundDesk(g, art, surface, px, py, panelW, panelH, sideIdx, isSpeakingSide, voiceMoving, step);
        if (surface === 'none') {
          const badgeX = sideIdx === 0 ? px + 10 : px + panelW - 44;
          const isWeakNow = cfg?.weakSignalTurns
            ? cfg.weakSignalTurns.includes(turnNum)
            : Boolean(cfg?.weakSignal);
          paintSignalBadge(g, badgeX, py + 10, isWeakNow, step);
        }
        // l59-conv-1: kitchen sink leak water drips (T1-T3) -> silver shut-off valve turn + slowed single drop (T4)
        if (cfg?.sinkLeak) {
          const bx = px + panelW - 42;
          const by = py + 10;
          g.save();
          g.fillStyle = 'rgba(248, 241, 228, 0.94)';
          g.strokeStyle = '#2d2825';
          g.lineWidth = 1.3;
          g.beginPath();
          g.roundRect(bx, by, 32, 26, 6);
          g.fill();
          g.stroke();
          if (turnNum <= 3) {
            // Active falling blue water drips
            g.fillStyle = '#5c93b8';
            const dyOff = (step % 2) * 2.5;
            for (const [dx, dy] of [[10, 8], [16, 14], [22, 9]] as const) {
              g.beginPath();
              g.arc(bx + dx, by + dy + dyOff, 2.3, 0, Math.PI * 2);
              g.fill();
            }
            g.fillRect(bx + 7, by + 20, 18, 2.4);
          } else {
            // T4: clockwise silver shut-off valve + tiny green slowed-down check
            g.strokeStyle = '#4e5860';
            g.lineWidth = 2.0;
            g.beginPath();
            g.arc(bx + 16, by + 13, 6.5, 0, Math.PI * 2);
            g.moveTo(bx + 10, by + 13);
            g.lineTo(bx + 22, by + 13);
            g.stroke();
            g.fillStyle = '#5d8c66';
            g.beginPath();
            g.arc(bx + 26, by + 7, 3.2, 0, Math.PI * 2);
            g.fill();
          }
          g.restore();
        }
      }

      // l83-conv-2: Zoom chat resume attachment pill (T1) -> compact 1-page resume card (T2) -> referral confirmation (T4)
      if (isVideo && cfg?.resumeUpload) {
        g.save();
        if (sideIdx === 1 && turnNum === 1) {
          const cx0 = px + panelW - 58;
          const cy0 = py + panelH - 28;
          g.fillStyle = 'rgba(248, 241, 228, 0.95)';
          g.strokeStyle = '#2d2825';
          g.lineWidth = 1.3;
          g.beginPath();
          g.roundRect(cx0, cy0, 48, 19, 5);
          g.fill();
          g.stroke();
          g.fillStyle = '#c86f58';
          g.fillRect(cx0 + 6, cy0 + 5, 7, 9);
          g.fillStyle = '#46413d';
          g.fillRect(cx0 + 16, cy0 + 7, 24, 2.5);
          g.fillRect(cx0 + 16, cy0 + 11.5, 16, 2);
        } else if (sideIdx === 0 && turnNum === 2) {
          const cx0 = px + 10;
          const cy0 = py + panelH - 52;
          g.fillStyle = 'rgba(250, 245, 234, 0.96)';
          g.strokeStyle = '#2d2825';
          g.lineWidth = 1.4;
          g.beginPath();
          g.roundRect(cx0, cy0, 38, 44, 5);
          g.fill();
          g.stroke();
          g.fillStyle = '#5d8c66';
          g.fillRect(cx0 + 6, cy0 + 7, 16, 3.5);
          g.fillStyle = '#8b837b';
          for (let r = 0; r < 4; r++) {
            g.fillRect(cx0 + 6, cy0 + 15 + r * 6, r % 2 === 0 ? 26 : 20, 2.5);
          }
        } else if (sideIdx === 0 && turnNum >= 4) {
          const cx0 = px + 10;
          const cy0 = py + panelH - 28;
          g.fillStyle = 'rgba(248, 241, 228, 0.95)';
          g.strokeStyle = '#5d8c66';
          g.lineWidth = 1.4;
          g.beginPath();
          g.roundRect(cx0, cy0, 36, 19, 5);
          g.fill();
          g.stroke();
          g.fillStyle = '#5d8c66';
          g.beginPath();
          g.arc(cx0 + 11, cy0 + 9.5, 4.5, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = '#46413d';
          g.fillRect(cx0 + 19, cy0 + 8, 11, 3);
        }
        g.restore();
      }

      // Gentle editorial focus contrast: listening half softens slightly so the active speaker shines
      if (!isSpeakingSide) {
        g.fillStyle = 'rgba(44, 38, 34, 0.055)';
        g.fillRect(px, py, panelW, panelH);
      }

      // Video tile corner mic/audio-level indicator
      if (isVideo) {
        const ix = px + 10;
        const iy = py + 10;
        g.save();
        g.fillStyle = 'rgba(248, 241, 228, 0.92)';
        g.strokeStyle = '#2d2825';
        g.lineWidth = 1.3;
        g.beginPath();
        g.roundRect(ix, iy, 24, 18, 6);
        g.fill();
        g.stroke();

        if (isMuted) {
          // Terracotta muted microphone with diagonal slash (e.g. l95-conv-1 Turn 1!)
          g.strokeStyle = '#b85c48';
          g.fillStyle = '#b85c48';
          g.lineWidth = 1.6;
          g.lineCap = 'round';
          g.beginPath();
          g.roundRect(ix + 10, iy + 4.5, 4, 6.5, 2);
          g.fill();
          g.beginPath();
          g.moveTo(ix + 6.5, iy + 14);
          g.lineTo(ix + 17.5, iy + 4);
          g.stroke();
        } else {
          // 3-bar hand-inked voice level meter (animated when active, quiet dot bars when listening)
          const bars = isSpeakingSide
            ? [[4.5, 9.5, 6.0], [7.5, 5.5, 9.0], [5.5, 10.0, 4.5], [8.5, 6.5, 7.5]][step % 4]!
            : [2.8, 3.6, 2.8];
          g.strokeStyle = isSpeakingSide ? '#4a7b55' : 'rgba(56, 50, 46, 0.34)';
          g.lineWidth = 2.0;
          g.lineCap = 'round';
          for (let i = 0; i < 3; i++) {
            const bx = ix + 7.5 + i * 4.5;
            const bh = bars[i]!;
            g.beginPath();
            g.moveTo(bx, iy + 9 - bh * 0.5);
            g.lineTo(bx, iy + 9 + bh * 0.5);
            g.stroke();
          }
        }
        g.restore();
      }

      g.restore();

      if (isVideo) {
        g.save();
        g.strokeStyle = isSpeakingSide && !isMuted ? '#588661' : '#38322e';
        g.lineWidth = isSpeakingSide && !isMuted ? 2.5 : 1.8;
        g.beginPath();
        g.roundRect(px, py, panelW, panelH, radius);
        g.stroke();
        g.restore();
      }
      return headX;
    };

    const headL = drawHalf(0, leftBgInfo, leftPanelCfg, beat.left, beat.eyesL, mouthL, boilL, 'rgba(220, 230, 238, 0.14)');
    const headR = drawHalf(1, rightBgInfo, rightPanelCfg, beat.right, beat.eyesR, mouthR, boilR, 'rgba(248, 238, 222, 0.10)');

    // l95-conv-1: Live Zoom screen share (mobile layout wireframe card docked bottom-center) + T4 chat-link toast!
    if (isVideo && splitCall?.screenShareFromTurn !== undefined && turnNum >= splitCall.screenShareFromTurn) {
      g.save();
      const sw = narrow ? 62 : 76;
      const sh = narrow ? 88 : 106;
      const sx = w * 0.5 - sw * 0.5;
      const sy = topPad + panelH - sh - 8;
      // Green "Sharing" pill in top center window bar
      g.fillStyle = '#588661';
      g.strokeStyle = '#2d2825';
      g.lineWidth = 1.1;
      g.beginPath();
      g.roundRect(w * 0.5 + 24, outerPad + topBarH * 0.18, narrow ? 38 : 48, topBarH * 0.54, 5);
      g.fill();
      g.stroke();
      // Hand-inked mobile app layout wireframe card docked cleanly without blocking faces
      g.fillStyle = '#363230';
      g.strokeStyle = '#2d2825';
      g.lineWidth = 1.6;
      g.beginPath();
      g.roundRect(sx, sy, sw, sh, 9);
      g.fill();
      g.stroke();
      g.fillStyle = '#faf5ea';
      g.beginPath();
      g.roundRect(sx + 4, sy + 6, sw - 8, sh - 12, 6);
      g.fill();
      // Wireframe hero header + cards + CTA bar
      g.fillStyle = '#6d9276';
      g.beginPath();
      g.roundRect(sx + 8, sy + 12, sw - 16, sh * 0.24, 4);
      g.fill();
      g.fillStyle = '#dce5ea';
      g.beginPath();
      g.roundRect(sx + 8, sy + 12 + sh * 0.29, (sw - 20) * 0.5, sh * 0.22, 3);
      g.roundRect(sx + 12 + (sw - 20) * 0.5, sy + 12 + sh * 0.29, (sw - 20) * 0.5, sh * 0.22, 3);
      g.fill();
      g.fillStyle = '#c8735b';
      g.beginPath();
      g.roundRect(sx + 12, sy + sh - 22, sw - 24, 10, 4);
      g.fill();

      if (turnNum >= 4) {
        // Bottom-right chat link drop pill ("I'll drop the link in the chat")
        const lx0 = w - outerPad - (narrow ? 46 : 56);
        const ly0 = topPad + panelH - 26;
        g.fillStyle = 'rgba(250, 245, 234, 0.96)';
        g.strokeStyle = '#588661';
        g.lineWidth = 1.4;
        g.beginPath();
        g.roundRect(lx0, ly0, narrow ? 38 : 48, 18, 5);
        g.fill();
        g.stroke();
        g.fillStyle = '#588661';
        g.fillRect(lx0 + 7, ly0 + 7.5, narrow ? 24 : 34, 3);
      }
      g.restore();
    }

    if (!isVideo) {
      // Crisp outer editorial frame + hand-inked center split line + real classic telephone handset medallion
      g.save();
      g.strokeStyle = '#2d2825';
      g.lineWidth = 2.0;
      g.beginPath();
      g.roundRect(outerPad, topPad, w - outerPad * 2, panelH, radius);
      g.stroke();

      g.lineWidth = 2.6;
      g.beginPath();
      g.moveTo(w * 0.5, topPad);
      g.lineTo(w * 0.5, topPad + panelH);
      g.stroke();

      const badgeR = narrow ? 14 : 17;
      const badgeY = topPad + Math.max(badgeR + 10, Math.min(panelH * 0.10, 38));
      paintHandsetMedallion(g, w * 0.5, badgeY, badgeR, leftSpeaking, true, voiceMoving ? step : 1);
      g.restore();
    }

    paintScreenPaperGrain(g, w, h);
    return { left: headL / w * 100, right: headR / w * 100, top: crownY / h * 100 };
  }

  const plate = lift
    ? art['ted-lift']!
    : street
      ? art['ted-street']!
      : park
        ? (art['ted-park-runclub'] ?? art['ted-park']!)
        : lobby
          ? art['ted-lobby']!
          : breakroom
            ? art['ted-breakroom']!
            : hallway
              ? art['ted-hallway']!
              : party
                ? art['ted-party']!
                : market
                  ? art['ted-grocery']!
                  : apartment || room === 'apartment_table'
                    ? art['ted-apartment']!
                    : kitchen
                      ? art['ted-kitchen']!
                      : room === 'diner' || bistroServerL || bistroServerR
                        ? art['ted-diner']!
                        : gym
                          ? art['ted-gym']!
                          : venue
                            ? art['ted-venue']!
                            : store
                              ? art['ted-store']!
                              : clinic || clinicMixed
                                ? art['ted-clinic']!
                                : transit
                                  ? art['ted-transit']!
                                  : salon || salonMixedL || salonMixedR
                                    ? art['ted-salon']!
                                    : deskLobby
                                      ? art['ted-desk-lobby']!
                                      : campus || room === 'campus_seat'
                                        ? art['ted-campus']!
                                        : bookstore
                                          ? art['ted-bookstore']!
                                          : patio || room === 'patio_table'
                                            ? art['ted-patio']!
                                            : room === 'office' || officeStand || deskMixed || deskRightMixed
                                              ? art['ted-office']!
                                              : room === 'seminar'
                                                ? art['ted-seminar']!
                                                : room === 'ramen'
                                                  ? art['ted-ramen']!
                                                  : bothSeated || cafeMixed
                                                    ? art['ted-nook']!
                                                    : art['ted-cafe']!;

  // Multi-plane camera: foreground actors step closer on 'two' (1.10x), 'near' (1.24x), and
  // true waist-up editorial 'closeup' (1.44x), while the background plane shifts only with gentle
  // depth parallax (1.025x / 1.06x / 1.12x) — keeping 2x Retina actors supersampled and crisp!
  if (bothSeated) {
    const narrow = w < 560;
    const wideSeatH = Math.min(full * 0.98, w * (narrow ? 0.66 : 0.85));
    const actorZoom = cam ? 1.0 + zt * 0.44 : (wide ? 1.0 : closeup ? 1.44 : near ? 1.24 : 1.10);
    const bgParallax = cam ? 1.0 + zt * 0.12 : (wide ? 1.0 : closeup ? 1.12 : near ? 1.06 : 1.025);

    const seatH = Math.min(wideSeatH * actorZoom, w * (narrow ? (closeup ? 0.88 : 0.76) : (closeup ? 1.22 : 1.02)));
    const baseY = wide
      ? ground
      : closeup
        ? Math.max(ground + seatH * 0.14, safe + seatH * 1.00)
        : near
          ? Math.min(h + seatH * 0.14, Math.max(ground + seatH * 0.06, safe + seatH * 1.01))
          : Math.min(h - 8, Math.max(ground + seatH * 0.015, safe + seatH * 1.02));

    const horizonFrac = room === 'apartment_table' || room === 'diner' || room === 'campus_seat' || room === 'patio_table' ? 1191 / 1512 : 786 / 941;
    const coverScale = Math.max(w / plate.width, h / plate.height, ground / (plate.height * horizonFrac));
    const bgScale = coverScale * bgParallax;
    const bgDrawW = plate.width * bgScale;
    const bgDrawH = plate.height * bgScale;
    // Anchor background ground line subtly behind the foreground actors so planes separate naturally
    const bgAnchorY = wide ? baseY : ground + (baseY - ground) * (closeup ? 0.18 : 0.25);
    const backY = Math.min(0, Math.max(h - bgDrawH, bgAnchorY - bgDrawH * horizonFrac));
    const speakerPan = !narrow ? panSign * panStrength * w * 0.025 : 0;
    const backX = (w - bgDrawW) * .5 + speakerPan * 0.35;
    drawCachedRoomPlate(g, plate, backX, backY, bgDrawW, bgDrawH, w, h, room, true);
    paintSceneMoodOverlay(g, w, h, sceneMood);

    const leftStanding = beat.left.includes('_stand_');
    const rightStanding = beat.right.includes('_stand_');
    const lh = seatH * (leftStanding ? 1.15 : room === 'lunch' ? 0.99 : wideWorkTable || room === 'dinner' || room === 'coffee' || room === 'diner' || room === 'apartment_table' || room === 'patio_table' ? 1.0 : 0.98);
    const rh = seatH * (rightStanding ? 1.15 : room === 'iced' ? 1.02 : wideWorkTable || room === 'dinner' || room === 'coffee' || room === 'diner' || room === 'apartment_table' || room === 'patio_table' ? 1.0 : room === 'grocery' ? 0.99 : 0.97);

    const maxHalf = Math.max(seatH * 0.24, w * 0.5 - seatH * (closeup ? 0.19 : 0.24));
    const desiredHalf = wideWorkTable
      ? seatH * (wide ? 0.51 : closeup ? 0.42 : near ? 0.455 : 0.485)
      : seatH * (wide ? 0.455 : closeup ? 0.365 : near ? 0.405 : 0.435);
    const half = Math.min(desiredHalf, maxHalf);
    const center = w * 0.5 + speakerPan;

    const lx = center - half;
    const rx = center + half;
    const ly = baseY;
    const ry = baseY;
    const tableX = center + (room === 'grocery' ? seatH * 0.025 : 0);

    const propCtx: ScenePropContext = {
      g, w, h, backX, backY, bgDrawW, bgDrawH,
      lx, ly, lh, rx, ry, rh, center, baseY, size: seatH, tableX,
      step, turnNum, leftSpeaking, narrow,
    };
    paintBackgroundSceneProps(sceneProps, propCtx);

    if (ly <= h - 6) {
      groundAnchor(g, lx + lh * 0.02, ly - 2, lh * 0.26);
      groundAnchor(g, rx - rh * 0.02, ry - 2, rh * 0.26);
      groundAnchor(g, tableX, ly + seatH * 0.01, seatH * (wideWorkTable ? 0.30 : 0.17));
    }

    const boilL = boil === 0 ? 0 : boil;
    const boilR = boil === 0 ? 0 : ((boil + 1) % 3);

    const headL = actor(g, art, beat.left, lx, ly, lh, beat.eyesL, mouthL, boilL);
    if (beat.bagPlanted) {
      paintPlantedGroceryBag(g, art, lx, ly, lh, ly <= h - 6);
    }
    const headR = actor(g, art, beat.right, rx, ry, rh, beat.eyesR, mouthR, boilR);

    if (wideWorkTable) {
      paintWorkOrRamenTable(g, art, room, tableX, ly + seatH * 0.012, seatH, step);
      const workTableH = seatH * (room === 'ramen' ? 0.445 : 0.475);
      const workTableW = workTableH * (room === 'ramen' ? 396 / 264 : 407 / 281);
      paintTabletopSceneProps(sceneProps, {
        ...propCtx,
        tableX,
        tableTopY: ly + seatH * 0.012 - workTableH * 0.72,
        tableW: workTableW,
      });
    } else if (!sceneProps?.includes('living_couch') || sceneProps.includes('table_streaming_tablet')) {
      paintSharedTable(g, art, room, tableX, ly + seatH * 0.012, seatH, lx, ly, lh, rx, ry, rh, beat, step, sceneProps, propCtx);
    }
    paintForegroundSceneProps(sceneProps, propCtx);
    paintScreenPaperGrain(g, w, h);

    void leftSpeaking;
    return { left: headL / w * 100, right: headR / w * 100, top: safe / h * 100 };
  }

  // Mixed Standing + Seated Office Workstation Desk (e.g., l14-conv-2: Hannah seated at desk, Kenji standing beside her!)
  if (deskMixed) {
    const narrow = w < 560;
    const wideSize = Math.min(full, w * (narrow ? 0.78 : 0.96));
    const actorZoom = cam ? 1.0 + zt * 0.44 : (wide ? 1.0 : closeup ? 1.44 : near ? 1.24 : 1.10);
    const bgParallax = cam ? 1.0 + zt * 0.12 : (wide ? 1.0 : closeup ? 1.12 : near ? 1.06 : 1.025);
    const size = Math.min(wideSize * actorZoom, w * (narrow ? (closeup ? 0.96 : 0.88) : (closeup ? 1.24 : 1.06)));
    const baseY = wide
      ? Math.min(ground, safe + size)
      : closeup
        ? safe + size
        : Math.min(h + size * 0.14, Math.max(safe + size, ground + (size - wideSize) * 0.48));

    const horizonFrac = 1192 / 1512;
    const coverScale = Math.max(w / plate.width, h / plate.height, ground / (plate.height * horizonFrac));
    const bgScale = coverScale * bgParallax;
    const bgDrawW = plate.width * bgScale;
    const bgDrawH = plate.height * bgScale;
    const bgAnchorY = wide ? baseY : ground + (baseY - ground) * (closeup ? 0.18 : 0.25);
    const backY = Math.min(0, Math.max(h - bgDrawH, bgAnchorY - bgDrawH * horizonFrac));
    const speakerPan = !narrow ? panSign * panStrength * w * 0.024 : 0;
    const backX = (w - bgDrawW) * .5 + speakerPan * 0.35;
    drawCachedRoomPlate(g, plate, backX, backY, bgDrawW, bgDrawH, w, h, room, false);

    // Authentic asymmetric eye height: seated Hannah ~0.82x vs full-height standing Kenji ~1.00x!
    const lh = size * 0.82;
    const rh = size * 1.00;
    const maxHalf = Math.max(size * 0.25, w * 0.5 - size * (closeup ? 0.17 : 0.22));
    const half = Math.min(size * (wide ? 0.43 : closeup ? 0.35 : near ? 0.385 : 0.41), maxHalf);
    const center = w * 0.5 + speakerPan;
    const lx = center - half;
    const rx = center + half;
    const deskX = center - size * 0.03;

    if (baseY <= h - 6) {
      groundAnchor(g, lx + lh * 0.02, baseY - 2, lh * 0.26);
      groundAnchor(g, deskX, baseY + size * 0.008, size * 0.24);
      groundAnchor(g, rx, baseY - 2, size * 0.16);
    }

    const boilL = boil === 0 ? 0 : boil;
    const boilR = boil === 0 ? 0 : ((boil + 1) % 3);
    const deskPropCtx: ScenePropContext = {
      g, w, h, backX, backY, bgDrawW, bgDrawH,
      lx, ly: baseY, lh, rx, ry: baseY, rh, center, baseY, size, tableX: deskX,
      step, turnNum, leftSpeaking, narrow,
    };
    paintBackgroundSceneProps(sceneProps, deskPropCtx);
    const headL = actor(g, art, beat.left, lx, baseY, lh, beat.eyesL, mouthL, boilL);
    paintOfficeWorkstationDesk(g, art, deskX, baseY + size * 0.01, lh, step);
    const deskH = lh * 0.52;
    const deskW = deskH * (399 / 304);
    paintTabletopSceneProps(sceneProps, {
      ...deskPropCtx,
      tableX: deskX,
      tableTopY: baseY + size * 0.01 - deskH * 0.55,
      tableW: deskW,
    });
    const headR = actor(g, art, beat.right, rx, baseY, rh, beat.eyesR, mouthR, boilR);
    if (beat.right === 'kenji_stand_mug') {
      steam(g, rx - rh * 0.02, baseY - rh * 0.57, rh / 620, (step + 2) % 4);
    }
    paintForegroundSceneProps(sceneProps, deskPropCtx);
    paintScreenPaperGrain(g, w, h);
    void leftSpeaking;
    return { left: headL / w * 100, right: headR / w * 100, top: safe / h * 100 };
  }

  // Reversed Mixed Standing + Seated Office Workstation Desk (e.g. l8-conv-1: Standing Jake left brings iced coffee to Seated Rohan right!)
  if (deskRightMixed) {
    const narrow = w < 560;
    const wideSize = Math.min(full, w * (narrow ? 0.78 : 0.96));
    const actorZoom = cam ? 1.0 + zt * 0.44 : (wide ? 1.0 : closeup ? 1.44 : near ? 1.24 : 1.10);
    const bgParallax = cam ? 1.0 + zt * 0.12 : (wide ? 1.0 : closeup ? 1.12 : near ? 1.06 : 1.025);
    const size = Math.min(wideSize * actorZoom, w * (narrow ? (closeup ? 0.96 : 0.88) : (closeup ? 1.24 : 1.06)));
    const baseY = wide
      ? Math.min(ground, safe + size)
      : closeup
        ? safe + size
        : Math.min(h + size * 0.14, Math.max(safe + size, ground + (size - wideSize) * 0.48));

    const horizonFrac = 1192 / 1512;
    const coverScale = Math.max(w / plate.width, h / plate.height, ground / (plate.height * horizonFrac));
    const bgScale = coverScale * bgParallax;
    const bgDrawW = plate.width * bgScale;
    const bgDrawH = plate.height * bgScale;
    const bgAnchorY = wide ? baseY : ground + (baseY - ground) * (closeup ? 0.18 : 0.25);
    const backY = Math.min(0, Math.max(h - bgDrawH, bgAnchorY - bgDrawH * horizonFrac));
    const speakerPan = !narrow ? panSign * panStrength * w * 0.024 : 0;
    const backX = (w - bgDrawW) * .5 + speakerPan * 0.35;
    drawCachedRoomPlate(g, plate, backX, backY, bgDrawW, bgDrawH, w, h, room, false);

    // Authentic asymmetric eye height: standing Jake ~1.00x on left vs seated Rohan ~0.82x on right!
    const lh = size * 1.00;
    const rh = size * 0.82;
    const maxHalf = Math.max(size * 0.25, w * 0.5 - size * (closeup ? 0.17 : 0.22));
    const half = Math.min(size * (wide ? 0.43 : closeup ? 0.35 : near ? 0.385 : 0.41), maxHalf);
    const center = w * 0.5 + speakerPan;
    const lx = center - half;
    const rx = center + half;
    const deskX = center + size * 0.03;

    if (baseY <= h - 6) {
      groundAnchor(g, lx, baseY - 2, size * 0.16);
      groundAnchor(g, deskX, baseY + size * 0.008, size * 0.24);
      groundAnchor(g, rx - rh * 0.02, baseY - 2, rh * 0.26);
    }

    const boilL = boil === 0 ? 0 : boil;
    const boilR = boil === 0 ? 0 : ((boil + 1) % 3);
    const deskRPropCtx: ScenePropContext = {
      g, w, h, backX, backY, bgDrawW, bgDrawH,
      lx, ly: baseY, lh, rx, ry: baseY, rh, center, baseY, size, tableX: deskX,
      step, turnNum, leftSpeaking, narrow,
    };
    paintBackgroundSceneProps(sceneProps, deskRPropCtx);
    const headR = actor(g, art, beat.right, rx, baseY, rh, beat.eyesR, mouthR, boilR);
    // Flip the workstation desk horizontally so its laptop faces seated Rohan on the right!
    g.save();
    g.translate(deskX, 0);
    g.scale(-1, 1);
    paintOfficeWorkstationDesk(g, art, 0, baseY + size * 0.01, rh, step);
    g.restore();
    // Once Jake hands over the iced latte (T3..T4), show the iced latte resting right on Rohan's desk!
    if (beat.left !== 'jake_stand_r_iced_coffee' && art['ted-props']) {
      const ik = (rh * 0.52 / 304) * 0.58;
      const iw = 74 * ik;
      const ih = 143 * ik;
      const cupX = deskX - rh * 0.16;
      const cupY = baseY + size * 0.01 - rh * 0.39;
      drawProp768(g, art['ted-props']!, 1069, 269, 74, 143, cupX - iw * 0.5, cupY - ih, iw, ih);
    }
    const deskRH = rh * 0.52;
    const deskRW = deskRH * (399 / 304);
    paintTabletopSceneProps(sceneProps, {
      ...deskRPropCtx,
      tableX: deskX,
      tableTopY: baseY + size * 0.01 - deskRH * 0.55,
      tableW: deskRW,
    });
    const headL = actor(g, art, beat.left, lx, baseY, lh, beat.eyesL, mouthL, boilL);
    paintForegroundSceneProps(sceneProps, deskRPropCtx);
    paintScreenPaperGrain(g, w, h);
    void leftSpeaking;
    return { left: headL / w * 100, right: headR / w * 100, top: safe / h * 100 };
  }

  // Mixed Seated + Standing Packed Café Table (e.g. l5-conv-1: Maya seated left at café table, Wei standing right asking for a seat!)
  if (cafeMixed) {
    const narrow = w < 560;
    const wideSize = Math.min(full, w * (narrow ? 0.78 : 0.96));
    const actorZoom = cam ? 1.0 + zt * 0.44 : (wide ? 1.0 : closeup ? 1.44 : near ? 1.24 : 1.10);
    const bgParallax = cam ? 1.0 + zt * 0.12 : (wide ? 1.0 : closeup ? 1.12 : near ? 1.06 : 1.025);
    const size = Math.min(wideSize * actorZoom, w * (narrow ? (closeup ? 0.96 : 0.88) : (closeup ? 1.24 : 1.06)));
    const baseY = wide
      ? Math.min(ground, safe + size)
      : closeup
        ? safe + size
        : Math.min(h + size * 0.14, Math.max(safe + size, ground + (size - wideSize) * 0.48));

    const horizonFrac = room === 'apartment_table' || room === 'diner' || room === 'campus_seat' || room === 'patio_table' ? 1191 / 1512 : 786 / 941;
    const coverScale = Math.max(w / plate.width, h / plate.height, ground / (plate.height * horizonFrac));
    const bgScale = coverScale * bgParallax;
    const bgDrawW = plate.width * bgScale;
    const bgDrawH = plate.height * bgScale;
    const bgAnchorY = wide ? baseY : ground + (baseY - ground) * (closeup ? 0.18 : 0.25);
    const backY = Math.min(0, Math.max(h - bgDrawH, bgAnchorY - bgDrawH * horizonFrac));
    const speakerPan = !narrow ? panSign * panStrength * w * 0.024 : 0;
    const backX = (w - bgDrawW) * .5 + speakerPan * 0.35;
    drawCachedRoomPlate(g, plate, backX, backY, bgDrawW, bgDrawH, w, h, room, false);
    paintSceneMoodOverlay(g, w, h, sceneMood);

    // Authentic asymmetric eye height: seated Maya ~0.82x vs standing Wei ~0.99x (or ~0.82x once Wei sits down in T3-T4!).
    const rightSeated =
      beat.right === 'wei_listen' ||
      beat.right === 'wei_wraps' ||
      beat.right === 'wei_good_news' ||
      beat.right === 'wei_appreciate';
    const lh = size * 0.82;
    const rh = size * (rightSeated ? 0.82 : 0.99);
    const maxHalf = Math.max(size * 0.25, w * 0.5 - size * (closeup ? 0.17 : 0.22));
    const half = Math.min(size * (wide ? (rightSeated ? 0.44 : 0.42) : closeup ? 0.34 : near ? 0.38 : 0.40), maxHalf);
    const center = w * 0.5 + speakerPan;
    const lx = center - half;
    const rx = center + half;
    const tableX = center - size * (rightSeated ? 0.02 : 0.04);

    const propCtx: ScenePropContext = {
      g, w, h, backX, backY, bgDrawW, bgDrawH,
      lx, ly: baseY, lh, rx, ry: baseY, rh, center, baseY, size, tableX,
      step, turnNum, leftSpeaking, narrow, rightSeated,
    };
    paintBackgroundSceneProps(sceneProps, propCtx);

    if (baseY <= h - 6) {
      groundAnchor(g, lx + lh * 0.02, baseY - 2, lh * 0.26);
      groundAnchor(g, tableX, baseY + size * 0.008, size * 0.16);
      groundAnchor(g, rx - (rightSeated ? rh * 0.02 : 0), baseY - 2, rightSeated ? rh * 0.26 : size * 0.16);
    }

    const boilL = boil === 0 ? 0 : boil;
    const boilR = boil === 0 ? 0 : ((boil + 1) % 3);
    const headL = actor(g, art, beat.left, lx, baseY, lh, beat.eyesL, mouthL, boilL);
    const sheet = art['ted-props'];
    if (sheet) {
      const tableH = lh * 0.53;
      const tk = tableH / 341;
      const tw = 306 * tk;
      const dx = tableX - tw * 0.5;
      const dy = baseY + size * 0.01 - tableH;
      drawProp768(g, sheet, 700, 306, 306, 341, dx, dy, tw, tableH);
      // Maya's steaming coffee cup on the left side of the café table
      const ck = tk * 0.72;
      const fw = 112 * ck, fh = 84 * ck;
      const cx = tableX - tw * 0.20;
      const cy = dy + 54 * tk;
      g.save();
      g.translate(cx, cy);
      g.scale(-1, 1);
      drawProp768(g, sheet, 1048, 157, 112, 84, -fw * 0.48, -fh, fw, fh);
      g.restore();
      steam(g, cx + 3 * ck, cy - 85 * ck, ck * 0.9, step);
    }
    const headR = actor(g, art, beat.right, rx, baseY, rh, beat.eyesR, mouthR, boilR);
    paintForegroundSceneProps(sceneProps, propCtx);
    paintScreenPaperGrain(g, w, h);
    void leftSpeaking;
    return { left: headL / w * 100, right: headR / w * 100, top: safe / h * 100 };
  }

  // Mixed Standing Server + Seated Diner Bistro Table, Standing Stylist + Seated Client, or Standing Clinician + Seated Patient!
  if (bistroServerL || bistroServerR || salonMixedL || salonMixedR || clinicMixed) {
    const standingLeft = bistroServerL || salonMixedL || clinicMixed;
    const hasTable = bistroServerL || bistroServerR;
    const narrow = w < 560;
    const wideSize = Math.min(full, w * (narrow ? 0.78 : 0.96));
    const actorZoom = cam ? 1.0 + zt * 0.44 : (wide ? 1.0 : closeup ? 1.44 : near ? 1.24 : 1.10);
    const bgParallax = cam ? 1.0 + zt * 0.12 : (wide ? 1.0 : closeup ? 1.12 : near ? 1.06 : 1.025);
    const size = Math.min(wideSize * actorZoom, w * (narrow ? (closeup ? 0.96 : 0.88) : (closeup ? 1.24 : 1.06)));
    const baseY = wide
      ? Math.min(ground, safe + size)
      : closeup
        ? safe + size
        : Math.min(h + size * 0.14, Math.max(safe + size, ground + (size - wideSize) * 0.48));

    const horizonFrac = 1192 / 1512;
    const coverScale = Math.max(w / plate.width, h / plate.height, ground / (plate.height * horizonFrac));
    const bgScale = coverScale * bgParallax;
    const bgDrawW = plate.width * bgScale;
    const bgDrawH = plate.height * bgScale;
    const bgAnchorY = wide ? baseY : ground + (baseY - ground) * (closeup ? 0.18 : 0.25);
    const backY = Math.min(0, Math.max(h - bgDrawH, bgAnchorY - bgDrawH * horizonFrac));
    const speakerPan = !narrow ? panSign * panStrength * w * 0.024 : 0;
    const backX = (w - bgDrawW) * .5 + speakerPan * 0.35;
    drawCachedRoomPlate(g, plate, backX, backY, bgDrawW, bgDrawH, w, h, room, false);
    paintSceneMoodOverlay(g, w, h, sceneMood);

    const lh = size * (standingLeft ? 0.99 : 0.82);
    const rh = size * (standingLeft ? 0.82 : 0.99);
    const maxHalf = Math.max(size * 0.25, w * 0.5 - size * (closeup ? 0.17 : 0.22));
    const half = Math.min(size * (wide ? (hasTable ? 0.42 : 0.33) : closeup ? 0.33 : near ? 0.37 : 0.39), maxHalf);
    const center = w * 0.5 + speakerPan;
    const lx = center - half;
    const rx = center + half;
    const tableX = center + (standingLeft ? size * 0.04 : -size * 0.04);

    const propCtx: ScenePropContext = {
      g, w, h, backX, backY, bgDrawW, bgDrawH,
      lx, ly: baseY, lh, rx, ry: baseY, rh, center, baseY, size, tableX,
      step, turnNum, leftSpeaking, narrow,
    };
    paintBackgroundSceneProps(sceneProps, propCtx);

    if (baseY <= h - 6) {
      groundAnchor(g, lx, baseY - 2, lh * (standingLeft ? 0.17 : 0.26));
      if (hasTable) groundAnchor(g, tableX, baseY + size * 0.008, size * 0.16);
      groundAnchor(g, rx, baseY - 2, rh * (standingLeft ? 0.26 : 0.17));
    }

    const boilL = boil === 0 ? 0 : boil;
    const boilR = boil === 0 ? 0 : ((boil + 1) % 3);
    const seatedH = Math.min(lh, rh);
    let headL: number, headR: number;
    if (standingLeft) {
      headR = actor(g, art, beat.right, rx, baseY, rh, beat.eyesR, mouthR, boilR);
      if (hasTable && art['ted-props']) {
        const sheet = art['ted-props']!;
        const tableH = seatedH * 0.53;
        const tk = tableH / 341;
        const tw = 306 * tk;
        const dx = tableX - tw * 0.5;
        const dy = baseY + size * 0.01 - tableH;
        drawProp768(g, sheet, 700, 306, 306, 341, dx, dy, tw, tableH);
        const gk = tk * 0.56;
        const gw = 69 * gk, gh = 106 * gk;
        drawProp768(g, sheet, 1202, 305, 69, 106, tableX + tw * 0.16 - gw * 0.5, dy + 54 * tk - gh, gw, gh);
        paintTabletopSceneProps(sceneProps, { ...propCtx, tableX, tableTopY: dy + 54 * tk, tableW: tw });
      }
      headL = actor(g, art, beat.left, lx, baseY, lh, beat.eyesL, mouthL, boilL);
    } else {
      headL = actor(g, art, beat.left, lx, baseY, lh, beat.eyesL, mouthL, boilL);
      if (hasTable && art['ted-props']) {
        const sheet = art['ted-props']!;
        const tableH = seatedH * 0.53;
        const tk = tableH / 341;
        const tw = 306 * tk;
        const dx = tableX - tw * 0.5;
        const dy = baseY + size * 0.01 - tableH;
        drawProp768(g, sheet, 700, 306, 306, 341, dx, dy, tw, tableH);
        const gk = tk * 0.56;
        const gw = 69 * gk, gh = 106 * gk;
        drawProp768(g, sheet, 1202, 305, 69, 106, tableX - tw * 0.16 - gw * 0.5, dy + 54 * tk - gh, gw, gh);
        paintTabletopSceneProps(sceneProps, { ...propCtx, tableX, tableTopY: dy + 54 * tk, tableW: tw });
      }
      headR = actor(g, art, beat.right, rx, baseY, rh, beat.eyesR, mouthR, boilR);
    }
    paintForegroundSceneProps(sceneProps, propCtx);
    paintScreenPaperGrain(g, w, h);
    return { left: headL / w * 100, right: headR / w * 100, top: safe / h * 100 };
  }

  // Standing & mixed standing/seated rooms (2-person and genuine 3-person standing ensembles!)
  const hasMid = Boolean(beat.mid);
  const narrow = w < 560;
  const wideSize = Math.min(full, w * (hasMid ? (narrow ? 0.78 : 0.94) : 1.02));
  const actorZoom = cam
    ? 1.0 + zt * (hasMid ? 0.38 : 0.54)
    : wide
      ? 1.0
      : closeup
        ? (hasMid ? 1.38 : 1.54)
        : near
          ? (hasMid ? 1.18 : 1.28)
          : (hasMid ? 1.07 : 1.11);
  const bgParallax = cam ? 1.0 + zt * 0.13 : (wide ? 1.0 : closeup ? 1.13 : near ? 1.07 : 1.03);

  const size = Math.min(
    wideSize * actorZoom,
    w * (hasMid ? (narrow ? 0.96 : 1.18) : closeup ? (narrow ? 1.06 : 1.36) : near ? 1.14 : 1.05),
  );
  const baseY = wide || closeup
    ? safe + size
    : Math.max(safe + size, ground + (size - wideSize) * 0.55);

  const horizonFrac = openStandingPlate ? (hallway ? 1192 / 1512 : 1191 / 1512) : (lift ? 810 : 812) / 941;
  const coverScale = Math.max(w / plate.width, h / plate.height, (safe + wideSize) / (plate.height * horizonFrac));
  const bgScale = coverScale * bgParallax;
  const bgDrawW = plate.width * bgScale;
  const bgDrawH = plate.height * bgScale;
  const bgAnchorY = (safe + wideSize) + (baseY - (safe + wideSize)) * (closeup ? 0.16 : 0.25);
  const backY = Math.min(0, Math.max(h - bgDrawH, bgAnchorY - bgDrawH * horizonFrac));
  const speakerPan = !narrow && !hasMid ? panSign * panStrength * w * 0.028 : 0;
  const backX = (w - bgDrawW) * .5 + speakerPan * 0.35;
  drawCachedRoomPlate(g, plate, backX, backY, bgDrawW, bgDrawH, w, h, room, room !== 'lobby_rain');
  if (room === 'lobby_rain') {
    paintLobbyDoorRain(g, backX, backY, bgDrawW, bgDrawH, step);
    tintPaperMood(g, w, h, room);
  }
  paintSceneMoodOverlay(g, w, h, sceneMood);
  if (lift && beat.liftArriving) paintLiftArrivalGlow(g, backX, backY, bgDrawW, bgDrawH);
  if (room === 'cafe' || soloSeated) steam(g, backX + (1095 / 1672) * bgDrawW, backY + (412 / 941) * bgDrawH, 1.35 * (bgDrawH / 941), step);
  if (breakroom) steam(g, backX + 0.064 * bgDrawW, backY + 0.56 * bgDrawH, 1.05 * (bgDrawH / 941), step);

  if (hasMid && beat.mid) {
    // 3-person standing blocking (e.g. l2-conv-2: Sam far-left, Raju center-left, Maya right).
    const center = w * 0.5;
    const spread = narrow
      ? w * 0.305
      : Math.min(w * (closeup ? 0.275 : 0.285), size * (wide ? 0.62 : closeup ? 0.44 : near ? 0.52 : 0.58));
    const lx = Math.max(w * 0.16, center - spread * 0.98);
    const mx = center - spread * 0.16;
    const rx = Math.min(w * 0.84, center + spread * 0.98);
    const lh = size * 0.99;
    const mh = size * 0.98;
    const rh = size * 0.93;
    const ly = baseY;
    const my = baseY - size * 0.014;
    const ry = baseY;

    if (ly <= h - 6) {
      groundAnchor(g, lx, ly - 2, size * .15);
      groundAnchor(g, mx, my - 2, size * .15);
      groundAnchor(g, rx, ry - 2, size * .15);
    }

    const boilL = boil === 0 ? 0 : boil;
    const boilM = boil === 0 ? 0 : ((boil + 2) % 3);
    const boilR = boil === 0 ? 0 : ((boil + 1) % 3);

    const headM = actor(g, art, beat.mid, mx, my, mh, beat.eyesM ?? 'normal', mouthM, boilM);
    const headL = actor(g, art, beat.left, lx, ly, lh, beat.eyesL, mouthL, boilL);
    const headR = actor(g, art, beat.right, rx, ry, rh, beat.eyesR, mouthR, boilR);
    paintScreenPaperGrain(g, w, h);
    return { left: headL / w * 100, mid: headM / w * 100, right: headR / w * 100, top: safe / h * 100 };
  }

  const stageCenter = (!lift && !soloSeated && !openStandingPlate ? w * (wide ? 0.455 : 0.468) : w * 0.5) + speakerPan;
  const half = wide
    ? Math.min(w * (soloSeated ? .23 : .185), full * (lift ? .27 : soloSeated ? .52 : openStandingPlate ? .34 : .42))
    : closeup
      ? Math.min(w * (narrow ? .24 : .205), size * (lift ? .215 : soloSeated ? .25 : .235))
      : Math.min(w * (soloSeated ? .255 : .218), size * (lift ? .235 : soloSeated ? .285 : .25));

  const cafeCounterService =
    room === 'cafe' &&
    (beat.right.startsWith('staff_stand_') || beat.right.startsWith('agent_stand_'));

  let lx = stageCenter - half;
  let rx = stageCenter + half;
  const ly = baseY;
  let ry = baseY;
  const lh = size * (lift ? 1.0 : openStandingPlate ? 0.95 : 0.98);
  let rh = size * (lift ? 0.91 : soloSeated ? 0.81 : openStandingPlate ? 0.98 : 0.92);
  if (cafeCounterService) {
    // Customer stands on the open floor left of the espresso bar; Barista/Manager stands behind the counter on the right,
    // locked cleanly to the physical counter scale & floor line so they never bob or peek under the counter at any zoom.
    lx = Math.max(w * 0.22, Math.min(w * 0.46, backX + bgDrawW * 0.425));
    rx = Math.max(w * 0.58, Math.min(w * 0.84, backX + bgDrawW * 0.742));
    ry = backY + bgDrawH * 0.865;
    rh = bgDrawH * 0.575;
  }
  if (soloSeated && !wide) {
    ry -= size * .045;
    rh = size * .83;
  }

  if (beat.left === 'wave') lx = Math.max(size * .20, lx - size * .16);
  else if (beat.left === 'pass' || beat.left === 'wave_mid') lx -= size * .06;

  if (beat.right === 'stride') { rx = Math.min(w - size * .26, rx + size * .16); ry += size * .022; rh *= 1.015; }
  else if (beat.right === 'turn' && lift) { rx = Math.min(w - size * .26, rx + size * .06); ry += size * .008; }

  const tableX = wide ? rx - size * .33 : stageCenter - size * .02;
  const standPropCtx: ScenePropContext = {
    g, w, h, backX, backY, bgDrawW, bgDrawH,
    lx, ly, lh, rx, ry, rh, center: stageCenter, baseY, size, tableX,
    step, turnNum, leftSpeaking, narrow,
  };
  paintBackgroundSceneProps(sceneProps, standPropCtx);

  if (ly <= h - 6) {
    groundAnchor(g, lx, ly - 2, size * .17);
    if (!cafeCounterService) {
      groundAnchor(g, rx - (soloSeated ? size * .04 : 0), ry - 2, size * (soloSeated ? .26 : .155));
    }
    if (soloSeated) groundAnchor(g, tableX, ly - 1, size * .15);
  }

  const boilL = boil === 0 ? 0 : boil;
  const boilR = boil === 0 ? 0 : ((boil + 1) % 3);

  const headL = actor(g, art, beat.left, lx, ly, lh, beat.eyesL, mouthL, boilL);
  let headR: number;
  if (cafeCounterService && plate) {
    // Clip the Barista/Manager cleanly at the counter tabletop so zero shoe pixels ever peek below the counter at any zoom,
    // then paint the illustrated espresso counter top lip cleanly over their waist.
    g.save();
    g.beginPath();
    g.rect(0, 0, w, backY + bgDrawH * 0.605);
    g.clip();
    headR = actor(g, art, beat.right, rx, ry, rh, beat.eyesR, mouthR, boilR);
    g.restore();
    const sx = plate.width * 0.516;
    const sy = plate.height * 0.580;
    const sw = plate.width * 0.372;
    const sh = plate.height * 0.305;
    g.drawImage(
      plate,
      sx, sy, sw, sh,
      backX + bgDrawW * 0.516, backY + bgDrawH * 0.580,
      bgDrawW * 0.372, bgDrawH * 0.305,
    );
  } else {
    headR = actor(g, art, beat.right, rx, ry, rh, beat.eyesR, mouthR, boilR);
  }
  // In l9-conv-1 grocery aisle ONLY (never l49-conv-1!), paint the Shopper's dropped knit glove on the floor during T1..T2!
  if (market && beat.left.startsWith('jisoo_') && beat.left !== 'jisoo_stand_r_point_glove' && beat.right !== 'shopper_stand_thank') {
    paintDroppedKnitGlove(g, stageCenter + half * 0.28, baseY - 2, size / 440);
  }
  if (beat.right === 'kenji_stand_mug') {
    steam(g, rx - rh * 0.02, ry - rh * 0.57, rh / 620, (step + 2) % 4);
  }
  if (soloSeated) {
    soloSideTable(g, art, tableX, ly + size * .012, size, beat.cupRightHeld, step);
    if (beat.cupRightHeld) steam(g, rx - rh * 0.135, ry - rh * 0.72, rh / 640, step);
  }
  paintForegroundSceneProps(sceneProps, standPropCtx);
  paintScreenPaperGrain(g, w, h);
  return { left: headL / w * 100, right: headR / w * 100, top: safe / h * 100 };
}

/**
 * Renders a single partner actor framed in a warm medium-close-up portrait
 * inside their actual TED-Ed scene room backdrop for the Practice Rehearsal Studio.
 * Works across all 289 staged scenes and supports live lip-sync visemes & split-screen framing.
 */
export function paintRehearsalPartner(
  g: Pen,
  art: Art,
  w: number,
  h: number,
  stagingId: StagingId,
  partnerWho: string,
  beat: Beat,
  speaking: boolean,
  viseme: string,
  boil = 0,
  split = false,
): void {
  const spec = STAGINGS[stagingId];
  g.save();
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';

  // 1. Paint room backdrop (cover-fit with subtle close-up parallax zoom)
  const roomKey = spec?.atlases?.[0];
  const plate = roomKey ? art[roomKey] : undefined;
  const plateW = plate ? ('naturalWidth' in plate ? plate.naturalWidth : plate.width) : 0;
  const plateH = plate ? ('naturalHeight' in plate ? plate.naturalHeight : plate.height) : 0;
  if (plate && plateW > 0 && plateH > 0) {
    const scale = Math.max(w / plateW, h / plateH) * (split ? 1.12 : 1.08);
    const dw = plateW * scale;
    const dh = plateH * scale;
    const dx = (w - dw) * 0.5;
    const dy = (h - dh) * 0.38;
    g.drawImage(plate, dx, dy, dw, dh);
    // Soft atmospheric separation so foreground character reads effortlessly
    g.fillStyle = 'rgba(250, 247, 240, 0.12)';
    g.fillRect(0, 0, w, h);
  } else {
    g.fillStyle = '#e6e3d8';
    g.fillRect(0, 0, w, h);
  }

  // 2. Match partner name to cast slot (left / mid / right)
  const cast = spec?.cast ?? [];
  const norm = partnerWho.trim().toLowerCase();
  const alias = norm === 'maya' ? 'asha' : norm;
  let slotIdx = cast.findIndex((c) => c.toLowerCase() === norm || c.toLowerCase() === alias);
  if (slotIdx < 0) slotIdx = 0;

  let pose = beat.left;
  let look = beat.eyesL;
  if (cast.length === 3 && slotIdx === 1 && beat.mid) {
    pose = beat.mid;
    look = beat.eyesM ?? 'normal';
  } else if (slotIdx === cast.length - 1 && cast.length >= 2) {
    pose = beat.right;
    look = beat.eyesR;
  }

  // 3. Draw character centered in waist/chest-up medium portrait (consistent crown top across all cast)
  const allAtlasesReady = Boolean(spec?.atlases?.every((key) => Boolean(art[key])));
  if (pose && art && allAtlasesReady) {
    const charH = Math.min(h * (split ? 1.44 : 1.56), w * (split ? 2.25 : 1.42));
    const crownY = h * (split ? 0.13 : 0.10);
    const footY = crownY + charH;
    actor(g, art, pose, w * 0.5, footY, charH, look, speaking ? viseme : 'sil', speaking ? boil : 0);
  }

  // 4. Subtle matte cold-press paper grain
  paintScreenPaperGrain(g, w, h);
  g.restore();
}
