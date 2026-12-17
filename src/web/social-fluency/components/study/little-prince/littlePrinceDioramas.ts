import type { BackdropTheme } from '../StageCharacters';
import {
  CHAPTER_SCENES_01_TO_46,
  type SceneDirectorBlueprint,
  type SplitHalfPreset,
} from '../stage3d/chapterScenes01To46';
import { CHAPTER_SCENES_47_TO_56 } from '../stage3d/chapterScenes47To56';
import { CHAPTER_SCENES_57_TO_70 } from '../stage3d/chapterScenes57To70';
import { CHAPTER_SCENES_71_TO_85 } from '../stage3d/chapterScenes71To85';
import { CHAPTER_SCENES_86_TO_100 } from '../stage3d/chapterScenes86To100';
import { CHAPTER_SCENES_101_TO_115 } from '../stage3d/chapterScenes101To115';
import { CHAPTER_SCENES_116_TO_145 } from '../stage3d/chapterScenes116To145';
import type { SceneSetKind } from '../stage3d/sceneSpecificSets';

export type DioramaSetId =
  | 'cafe'
  | 'cafe_counter'
  | 'pub'
  | 'restaurant'
  | 'park'
  | 'office'
  | 'office_hall'
  | 'home'
  | 'home_entry'
  | 'kitchen'
  | 'street'
  | 'clinic'
  | 'grocery'
  | 'transit'
  | 'lobby';

export const STAGE_W = 1344;
export const STAGE_H = 756;

export interface SeatSpec {
  cx: number;
  bottomY: number;
  height: number;
}

export interface DioramaConfig {
  id: DioramaSetId;
  /** 'full' stages full-body head-to-toe puppets grounded on the floor with contact shadows when available */
  framing?: 'full' | 'medium';
  leftSeat: SeatSpec;
  rightSeat: SeatSpec;
  /** Dedicated full-body standing floor coordinates (bottomY = shoe contact line on floor) */
  fullLeftSeat?: SeatSpec;
  fullRightSeat?: SeatSpec;
  /** Subtle tonal integration so neutral studio clay matches each miniature room's lighting */
  puppetFilter: string;
  /** Soft directional room-light kiss over the puppet */
  rimWarm: string;
}

/**
 * Calibrated seat positions for all 15 miniature dioramas (1344x756 virtual stage).
 * Leaves generous clean headroom (~33–37% above crowns) so in-scene speech bubbles
 * sit warmly right above the speaker without ever covering faces, while keeping
 * raised clay hands visible above tables/counters and lower torsos grounded.
 */
export const DIORAMA_CONFIGS: Record<DioramaSetId, DioramaConfig> = {
  cafe: {
    id: 'cafe',
    leftSeat: { cx: 344, bottomY: 766, height: 556 },
    rightSeat: { cx: 1000, bottomY: 766, height: 556 },
    puppetFilter: 'brightness(0.96) contrast(1.02) sepia(0.11) saturate(1.02)',
    rimWarm: 'rgba(255, 214, 148, 0.14)',
  },
  cafe_counter: {
    id: 'cafe_counter',
    framing: 'full',
    // Medium fallback seats for characters without full-body kits yet
    leftSeat: { cx: 432, bottomY: 766, height: 562 },
    rightSeat: { cx: 908, bottomY: 766, height: 562 },
    // Intimate Little Prince medium-three-quarter framing with softly defocused café door & lamp backdrop
    fullLeftSeat: { cx: 446, bottomY: 966, height: 786 },
    fullRightSeat: { cx: 898, bottomY: 966, height: 786 },
    puppetFilter: 'brightness(0.98) contrast(1.01) sepia(0.08) saturate(1.02)',
    rimWarm: 'rgba(255, 222, 162, 0.11)',
  },
  pub: {
    id: 'pub',
    leftSeat: { cx: 342, bottomY: 694, height: 506 },
    rightSeat: { cx: 1002, bottomY: 694, height: 506 },
    puppetFilter: 'brightness(0.92) contrast(1.04) sepia(0.18) saturate(1.04)',
    rimWarm: 'rgba(255, 194, 108, 0.14)',
  },
  restaurant: {
    id: 'restaurant',
    leftSeat: { cx: 344, bottomY: 766, height: 556 },
    rightSeat: { cx: 998, bottomY: 766, height: 556 },
    puppetFilter: 'brightness(0.94) contrast(1.03) sepia(0.16) saturate(1.03)',
    rimWarm: 'rgba(255, 198, 118, 0.16)',
  },
  park: {
    id: 'park',
    leftSeat: { cx: 432, bottomY: 766, height: 554 },
    rightSeat: { cx: 912, bottomY: 766, height: 554 },
    puppetFilter: 'brightness(1.02) contrast(1.02) sepia(0.08) saturate(1.05)',
    rimWarm: 'rgba(255, 226, 162, 0.11)',
  },
  office: {
    id: 'office',
    leftSeat: { cx: 432, bottomY: 660, height: 484 },
    rightSeat: { cx: 916, bottomY: 660, height: 484 },
    puppetFilter: 'brightness(1.00) contrast(1.01) sepia(0.04) saturate(1.00)',
    rimWarm: 'rgba(255, 238, 198, 0.10)',
  },
  office_hall: {
    id: 'office_hall',
    leftSeat: { cx: 436, bottomY: 766, height: 558 },
    rightSeat: { cx: 908, bottomY: 766, height: 558 },
    puppetFilter: 'brightness(1.01) contrast(1.01) sepia(0.04) saturate(1.01)',
    rimWarm: 'rgba(255, 240, 202, 0.10)',
  },
  home: {
    id: 'home',
    leftSeat: { cx: 446, bottomY: 766, height: 544 },
    rightSeat: { cx: 898, bottomY: 766, height: 544 },
    puppetFilter: 'brightness(0.96) contrast(1.02) sepia(0.12) saturate(1.02)',
    rimWarm: 'rgba(255, 214, 146, 0.14)',
  },
  home_entry: {
    id: 'home_entry',
    leftSeat: { cx: 434, bottomY: 766, height: 560 },
    rightSeat: { cx: 910, bottomY: 766, height: 560 },
    puppetFilter: 'brightness(0.98) contrast(1.02) sepia(0.09) saturate(1.02)',
    rimWarm: 'rgba(255, 224, 166, 0.12)',
  },
  kitchen: {
    id: 'kitchen',
    leftSeat: { cx: 374, bottomY: 704, height: 516 },
    rightSeat: { cx: 970, bottomY: 704, height: 516 },
    puppetFilter: 'brightness(1.01) contrast(1.01) sepia(0.07) saturate(1.02)',
    rimWarm: 'rgba(255, 234, 184, 0.12)',
  },
  street: {
    id: 'street',
    leftSeat: { cx: 428, bottomY: 766, height: 558 },
    rightSeat: { cx: 916, bottomY: 766, height: 558 },
    puppetFilter: 'brightness(1.01) contrast(1.02) sepia(0.07) saturate(1.04)',
    rimWarm: 'rgba(255, 228, 174, 0.11)',
  },
  clinic: {
    id: 'clinic',
    leftSeat: { cx: 360, bottomY: 700, height: 514 },
    rightSeat: { cx: 980, bottomY: 700, height: 514 },
    puppetFilter: 'brightness(1.01) contrast(1.01) sepia(0.04) saturate(1.00)',
    rimWarm: 'rgba(255, 244, 216, 0.09)',
  },
  grocery: {
    id: 'grocery',
    leftSeat: { cx: 368, bottomY: 704, height: 514 },
    rightSeat: { cx: 982, bottomY: 704, height: 514 },
    puppetFilter: 'brightness(0.97) contrast(1.02) sepia(0.10) saturate(1.03)',
    rimWarm: 'rgba(255, 216, 152, 0.12)',
  },
  transit: {
    id: 'transit',
    leftSeat: { cx: 368, bottomY: 700, height: 514 },
    rightSeat: { cx: 976, bottomY: 700, height: 514 },
    puppetFilter: 'brightness(0.99) contrast(1.02) sepia(0.08) saturate(1.02)',
    rimWarm: 'rgba(255, 228, 176, 0.12)',
  },
  lobby: {
    id: 'lobby',
    framing: 'full',
    leftSeat: { cx: 424, bottomY: 766, height: 558 },
    rightSeat: { cx: 920, bottomY: 766, height: 558 },
    // Intimate Little Prince medium-three-quarter framing: faces & gestures close, Neighbor's briefcase clearly above bottom pill
    fullLeftSeat: { cx: 446, bottomY: 904, height: 746 },
    fullRightSeat: { cx: 898, bottomY: 904, height: 746 },
    puppetFilter: 'brightness(0.99) contrast(1.01) sepia(0.06) saturate(1.01)',
    rimWarm: 'rgba(255, 226, 170, 0.11)',
  },
};

export interface SceneStagingCue {
  /** Asymmetric standing vs seated height elevation (e.g. server at table, visitor dropping by desk) */
  standingSide?: 'left' | 'right';
  /** Subtle stop-motion entrance glide for walk-in / arriving speaker */
  enteringSide?: 'left' | 'right';
}

export type DioramaPlan =
  | { mode: 'single'; setId: DioramaSetId; staging?: SceneStagingCue }
  | { mode: 'split'; leftSet: DioramaSetId; rightSet: DioramaSetId };

function lookupBlueprint(blockId?: string): SceneDirectorBlueprint | undefined {
  if (!blockId) return undefined;
  return (
    CHAPTER_SCENES_01_TO_46[blockId] ??
    CHAPTER_SCENES_47_TO_56[blockId] ??
    CHAPTER_SCENES_57_TO_70[blockId] ??
    CHAPTER_SCENES_71_TO_85[blockId] ??
    CHAPTER_SCENES_86_TO_100[blockId] ??
    CHAPTER_SCENES_101_TO_115[blockId] ??
    CHAPTER_SCENES_116_TO_145[blockId]
  );
}

const SPLIT_HALF_TO_SET: Record<SplitHalfPreset, DioramaSetId> = {
  'office-desk': 'office',
  'home-desk': 'home',
  'home-sofa': 'home',
  'home-morning': 'kitchen',
  'home-evening': 'home',
  'ramen-table': 'restaurant',
  'transit-street': 'street',
  'cafe-window': 'cafe',
};

const SET_KIND_TO_DIORAMA: Record<SceneSetKind, DioramaSetId> = {
  pub: 'pub',
  'home-goods': 'grocery',
  deli: 'grocery',
  checkout: 'grocery',
  'fitting-room': 'grocery',
  'shoe-store': 'grocery',
  'clothing-return': 'grocery',
  'parcel-counter': 'transit',
  'hair-salon': 'street',
  'market-stall': 'grocery',
  bank: 'transit',
  'apartment-tour': 'home_entry',
  leasing: 'office',
  'move-in': 'home_entry',
  'maintenance-kitchen': 'kitchen',
  'building-lobby': 'lobby',
  'subway-platform': 'transit',
  'car-pickup': 'street',
  'car-ride': 'street',
  'gas-station': 'street',
  'airport-checkin': 'transit',
  'plane-row': 'transit',
  'border-booth': 'transit',
  'rental-counter': 'transit',
  'hotel-desk': 'transit',
  'airport-gate': 'transit',
  'baggage-desk': 'transit',
  pharmacy: 'clinic',
  'exam-room': 'clinic',
  'clinic-reception': 'clinic',
  'document-desk': 'transit',
  'lecture-hall': 'office',
  'seminar-room': 'office',
  'library-table': 'office',
  'faculty-office': 'office',
  'interview-room': 'office',
  'parking-lot': 'street',
  'storm-apartment': 'home',
  'standup-board': 'office_hall',
  'presentation-room': 'office',
  'cafe-pickup': 'cafe_counter',
  'restaurant-street': 'street',
  'changing-street': 'street',
  'bookstore-street': 'street',
  'compost-kitchen': 'kitchen',
  'phone-cafe': 'cafe',
  'photo-patio': 'park',
  'phone-lounge': 'home',
  'matcha-counter': 'cafe_counter',
  'sandwich-tip-counter': 'cafe_counter',
  'grocery-kitchen': 'kitchen',
  'backyard-patio': 'park',
  'secondhand-living-room': 'home',
  'riverfront-park': 'park',
  'iced-coffee-table': 'cafe',
  'packed-trip-room': 'home_entry',
  'tea-kitchen': 'kitchen',
  'moving-kitchen': 'kitchen',
  'stapler-breakroom': 'office_hall',
  'ramen-counter': 'restaurant',
  'subway-entrance': 'transit',
  'camera-cafe': 'cafe',
  'precall-office': 'office',
  'summit-lobby': 'lobby',
  'paint-sample-street': 'street',
  'paint-test-room': 'home_entry',
  'rainy-office-lobby': 'lobby',
};

const CAFE_STANDING_RE =
  /\b(walking through the door|walks in|steps into|in line|coffee line|waiting in line|espresso line|espresso bar|pickup|order at the counter|at the counter|bumps into|runs into|spots)\b/i;

const HOME_ENTRY_RE =
  /\b(front door|apartment door|doorway|welcome mat|coat|arriving|carrying boxes|moving boxes|housewarming|party|potluck|standing)\b/i;

const ENTERING_LEFT_RE =
  /\b(walking through the door|walks in|walks over|steps into|drops by|stops by|swings by|comes in)\b/i;

export function resolveDioramaPlan(params: {
  blockId?: string;
  backdropTheme: BackdropTheme;
  titleText: string;
  settingText: string;
}): DioramaPlan {
  const { blockId, backdropTheme, titleText, settingText } = params;
  const blueprint = lookupBlueprint(blockId);
  const combined = `${titleText} ${settingText}`.toLowerCase();
  const blk = blueprint?.blocking;
  const primary = blueprint?.primarySide ?? 'left';

  if (blockId?.startsWith('ielts-speaking')) {
    return { mode: 'single', setId: 'office' };
  }

  if (blueprint?.envTheme === 'split-call' && blueprint.splitHalves) {
    return {
      mode: 'split',
      leftSet: SPLIT_HALF_TO_SET[blueprint.splitHalves.leftEnv] ?? 'home',
      rightSet: SPLIT_HALF_TO_SET[blueprint.splitHalves.rightEnv] ?? 'office',
    };
  }

  // Compute natural asymmetric / walk-in staging cues from blocking & story
  const staging: SceneStagingCue = {};
  if (blk === 'table-service') {
    // Server stands beside the seated guest's table
    staging.standingSide = primary;
  } else if (blk === 'desk-dropby' || blk === 'table-dropby') {
    // Visitor stands beside the seated desk/table occupant
    staging.standingSide = primary === 'right' ? 'left' : 'right';
    staging.enteringSide = staging.standingSide;
  } else if (
    blk === 'standing-walk-talk' ||
    ENTERING_LEFT_RE.test(combined)
  ) {
    staging.enteringSide = 'left';
  }

  const isStandingBlocking =
    blk === 'standing-close' ||
    blk === 'standing-tight' ||
    blk === 'standing-walk-talk';

  // 1. Hand-authored specific set kind wins first
  if (blueprint?.setKind && SET_KIND_TO_DIORAMA[blueprint.setKind]) {
    return { mode: 'single', setId: SET_KIND_TO_DIORAMA[blueprint.setKind], staging };
  }

  // 2. Story-specific props override
  const env = blueprint?.envTheme ?? backdropTheme;
  if (blueprint?.props?.insideElevator || blueprint?.props?.apartmentHallway) {
    return { mode: 'single', setId: 'lobby', staging };
  }
  if (blueprint?.props?.kitchenCounter || blueprint?.props?.cookingStove) {
    return { mode: 'single', setId: 'kitchen', staging };
  }
  if (blueprint?.props?.apartmentDoorway) {
    return { mode: 'single', setId: 'home_entry', staging };
  }

  switch (env) {
    case 'elevator-lobby':
      return { mode: 'single', setId: 'lobby', staging };
    case 'cafe-interior':
      // Standing in line / walking in through the cafe door / espresso counter chat uses the open standing cafe set!
      if (
        isStandingBlocking ||
        blk === 'counter-chat' ||
        blk === 'service-counter' ||
        blueprint?.props?.espressoBar ||
        blueprint?.props?.bakeryCounter ||
        CAFE_STANDING_RE.test(combined)
      ) {
        return { mode: 'single', setId: 'cafe_counter', staging };
      }
      return { mode: 'single', setId: 'cafe', staging };
    case 'restaurant-dining':
      if (blk === 'service-counter' || blueprint?.props?.hostPodium) {
        return { mode: 'single', setId: 'cafe_counter', staging };
      }
      return { mode: 'single', setId: 'restaurant', staging };
    case 'fast-casual-counter':
      if (/\b(bar|pub|tap|drink|tab|cocktail|pint|brewery)\b/.test(combined)) {
        return { mode: 'single', setId: 'pub', staging };
      }
      return { mode: 'single', setId: 'cafe_counter', staging };
    case 'evening-bistro-street':
      if (/\b(bar|pub|tap|drink|tab|cocktail|pint|bartender)\b/.test(combined)) {
        return { mode: 'single', setId: 'pub', staging };
      }
      if (
        !isStandingBlocking &&
        /\b(table|dinner|bistro|restaurant|menu|server|waiter|check|starter|entree)\b/.test(
          combined
        )
      ) {
        return { mode: 'single', setId: 'restaurant', staging };
      }
      return { mode: 'single', setId: 'street', staging };
    case 'bakery-street-day':
    case 'drive-thru-lane':
    case 'cinema-theater':
    case 'concert-venue':
      return { mode: 'single', setId: 'street', staging };
    case 'park-outdoors':
    case 'rec-court':
      return { mode: 'single', setId: 'park', staging };
    case 'grocery-aisle':
      return { mode: 'single', setId: 'grocery', staging };
    case 'clinic-store':
      if (
        /\b(doctor|nurse|clinic|pharmacy|pharmacist|dentist|prescription|symptom|therapist|appointment|checkup)\b/.test(
          combined
        )
      ) {
        return { mode: 'single', setId: 'clinic', staging };
      }
      if (
        /\b(hotel|airport|gate|flight|train|subway|station|ticket|bank|dmv|clerk|front desk|reception|customs|passport|baggage)\b/.test(
          combined
        )
      ) {
        return { mode: 'single', setId: 'transit', staging };
      }
      return { mode: 'single', setId: 'grocery', staging };
    case 'home-cozy':
    case 'party-gathering':
    case 'halloween-evening':
      if (
        /\b(kitchen|stove|fridge|kettle|cook|dishes|sink|counter|tea|pancakes|breakfast|potluck)\b/.test(
          combined
        )
      ) {
        return { mode: 'single', setId: 'kitchen', staging };
      }
      if (isStandingBlocking || env === 'party-gathering' || HOME_ENTRY_RE.test(combined)) {
        return { mode: 'single', setId: 'home_entry', staging };
      }
      return { mode: 'single', setId: 'home', staging };
    case 'office-meeting':
    case 'gym-weight-room':
      if (
        /\b(hotel|airport|gate|flight|train|subway|station|bank|dmv|front desk|reception)\b/.test(
          combined
        )
      ) {
        return { mode: 'single', setId: 'transit', staging };
      }
      if (isStandingBlocking) {
        return { mode: 'single', setId: 'office_hall', staging };
      }
      return { mode: 'single', setId: 'office', staging };
    default:
      return { mode: 'single', setId: 'cafe_counter', staging };
  }
}

// ---------------------------------------------------------------------------
// Deterministic Ambient Seeds for Subtle 12fps Stop-Motion Diorama Life
// ---------------------------------------------------------------------------

const PARK_LEAVES = Array.from({ length: 10 }, (_, i) => ({
  x: (i * 137 + 90) % STAGE_W,
  y: (i * 89) % STAGE_H,
  spY: 16 + (i % 4) * 7,
  swayAmp: 22 + (i % 3) * 12,
  swaySp: 0.9 + (i % 4) * 0.25,
  rotSp: (i % 2 === 0 ? 1 : -1) * (0.6 + (i % 3) * 0.35),
  size: 10.5 + (i % 4) * 3.2,
  color: ['#c87b33', '#b85432', '#d79e3b', '#7b8756'][i % 4]!,
  ph: i * 1.3,
}));

const DUST_MOTES = Array.from({ length: 22 }, (_, i) => ({
  x: 740 + ((i * 67) % 540),
  y: 90 + ((i * 53) % 480),
  r: 1.4 + (i % 3) * 0.85,
  sp: 7 + (i % 4) * 3,
  ph: i * 0.9,
}));

const WINDOW_BOKEH = Array.from({ length: 5 }, (_, i) => ({
  y: 250 + i * 50,
  r: 15 + (i % 3) * 7,
  sp: 16 + i * 5,
  dir: i % 2 === 0 ? 1 : -1,
  color: i % 2 === 0 ? 'rgba(255, 206, 130, 0.20)' : 'rgba(255, 165, 110, 0.14)',
  ph: i * 110,
}));

const PINT_BUBBLES = Array.from({ length: 14 }, (_, i) => ({
  glass: i < 7 ? 0 : 1,
  ox: ((i * 19) % 44) - 22,
  ph: (i * 0.29) % 1,
  r: 1.1 + (i % 2) * 0.7,
}));

function drawWarmGlow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  innerColor: string,
  outerColor: string
): void {
  const g = ctx.createRadialGradient(x, y, Math.max(2, radius * 0.05), x, y, radius);
  g.addColorStop(0, innerColor);
  g.addColorStop(1, outerColor);
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

function drawSteamWisps(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  t12: number,
  phaseOffset: number,
  height = 54
): void {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const life = (t12 * 0.28 + phaseOffset + i * 0.33) % 1;
    const alpha = Math.sin(life * Math.PI) * 0.24;
    if (alpha <= 0.01) continue;
    const startY = baseY - life * height;
    const drift = Math.sin(t12 * 1.4 + phaseOffset + i * 2.1) * 7;
    const ox = (i - 1) * 9;
    ctx.strokeStyle = `rgba(255, 250, 242, ${alpha.toFixed(3)})`;
    ctx.lineWidth = 2.2 - life * 0.9;
    ctx.beginPath();
    ctx.moveTo(cx + ox, startY + 14);
    ctx.quadraticCurveTo(
      cx + ox + drift,
      startY + 4,
      cx + ox - drift * 0.6,
      startY - 12
    );
    ctx.stroke();
  }
  ctx.restore();
}

function drawCutPaperLeaves(
  ctx: CanvasRenderingContext2D,
  count: number,
  t12: number,
  px: number,
  py: number
): void {
  ctx.save();
  for (let i = 0; i < Math.min(count, PARK_LEAVES.length); i++) {
    const lf = PARK_LEAVES[i]!;
    const y = ((lf.y + t12 * lf.spY) % (STAGE_H + 60)) - 30 + py;
    const x =
      ((lf.x + Math.sin(t12 * lf.swaySp + lf.ph) * lf.swayAmp + t12 * 8) %
        (STAGE_W + 80)) -
      40 +
      px;
    const rot = t12 * lf.rotSp + lf.ph;
    const flipScale = 0.42 + 0.58 * Math.abs(Math.cos(t12 * 1.3 + lf.ph));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(1, flipScale);
    ctx.globalAlpha = 0.86;
    const s = lf.size;
    ctx.fillStyle = lf.color;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.72, -s * 0.45, s * 0.68, s * 0.4, 0, s * 0.85);
    ctx.bezierCurveTo(-s * 0.68, s * 0.4, -s * 0.72, -s * 0.45, 0, -s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(55, 32, 16, 0.14)';
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.72, -s * 0.45, s * 0.68, s * 0.4, 0, s * 0.85);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(65, 40, 22, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.75);
    ctx.lineTo(0, s * 1.18);
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawSunbeamDust(
  ctx: CanvasRenderingContext2D,
  t12: number,
  px: number,
  py: number,
  alphaScale = 1
): void {
  ctx.save();
  for (const d of DUST_MOTES) {
    const x = d.x + Math.sin(t12 * 0.6 + d.ph) * 14 + px;
    const y = 80 + (((d.y - t12 * d.sp) % 480) + 480) % 480 + py;
    const a = (0.16 + 0.18 * Math.sin(t12 * 1.5 + d.ph)) * alphaScale;
    ctx.fillStyle = `rgba(255, 243, 210, ${a.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(x, y, d.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Tailored subtle 12fps stop-motion background layer rendered BEHIND the puppets.
 */
export function drawDioramaBackgroundMotion(
  ctx: CanvasRenderingContext2D,
  setId: DioramaSetId,
  t12: number,
  nowSec: number,
  px: number,
  py: number
): void {
  if (setId === 'cafe') {
    ctx.save();
    ctx.beginPath();
    ctx.rect(760 + px, 0 + py, 584, 480);
    ctx.clip();
    for (const b of WINDOW_BOKEH) {
      const x =
        760 + ((((b.ph + t12 * b.sp * b.dir) % 560) + 560) % 560) - 20 + px;
      const y = b.y - 45 + Math.sin(t12 * 0.9 + b.ph) * 4 + py;
      const g = ctx.createRadialGradient(x, y, 2, x, y, b.r);
      g.addColorStop(0, b.color);
      g.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const fl = 0.11 + 0.028 * Math.sin(t12 * 3.8) + 0.012 * Math.cos(t12 * 8.4);
    drawWarmGlow(
      ctx,
      672 + px,
      138 + py,
      250,
      `rgba(255, 216, 132, ${fl.toFixed(3)})`,
      'rgba(255, 194, 96, 0)'
    );
    return;
  }

  if (setId === 'cafe_counter') {
    // Soft twilight street bokeh drifting gently outside the macro-defocused ajar café door
    ctx.save();
    ctx.beginPath();
    ctx.rect(112 + px, 155 + py, 240, 520);
    ctx.clip();
    for (const b of WINDOW_BOKEH) {
      const x =
        112 + ((((b.ph + t12 * b.sp * b.dir) % 240) + 240) % 240) - 8 + px;
      const y = b.y * 1.35 + 18 + Math.sin(t12 * 0.9 + b.ph) * 5 + py;
      const g = ctx.createRadialGradient(x, y, 2, x, y, b.r * 1.15);
      g.addColorStop(0, b.color);
      g.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, b.r * 1.15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Soft breathing warm pendant halo on upper-right
    const fl = 0.09 + 0.022 * Math.sin(t12 * 3.2);
    drawWarmGlow(
      ctx,
      1196 + px,
      180 + py,
      235,
      `rgba(255, 224, 152, ${fl.toFixed(3)})`,
      'rgba(255, 194, 96, 0)'
    );
    return;
  }

  if (setId === 'pub') {
    ctx.save();
    ctx.beginPath();
    ctx.rect(795 + px, 82 + py, 445, 435);
    ctx.clip();
    for (const b of WINDOW_BOKEH) {
      const x =
        795 + ((((b.ph + t12 * b.sp * b.dir) % 480) + 480) % 480) - 20 + px;
      const y = b.y + Math.sin(t12 * 0.9 + b.ph) * 4 + py;
      const g = ctx.createRadialGradient(x, y, 2, x, y, b.r);
      g.addColorStop(0, b.color);
      g.addColorStop(1, 'rgba(255,200,120,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const fl = 0.09 + 0.03 * Math.sin(t12 * 4.3) + 0.015 * Math.cos(t12 * 9.1);
    drawWarmGlow(
      ctx,
      362 + px,
      150 + py,
      175,
      `rgba(255, 206, 112, ${fl.toFixed(3)})`,
      'rgba(255, 190, 90, 0)'
    );
    drawWarmGlow(
      ctx,
      672 + px,
      170 + py,
      270,
      `rgba(255, 206, 112, ${fl.toFixed(3)})`,
      'rgba(255, 190, 90, 0)'
    );
    return;
  }

  if (setId === 'restaurant') {
    const bgCandles: readonly [number, number, number, number][] = [
      [750, 368, 42, 0.0],
      [928, 355, 46, 1.4],
      [1186, 384, 52, 2.7],
    ];
    for (const [cx, cy, r, ph] of bgCandles) {
      const fl =
        0.22 + 0.09 * Math.sin(t12 * 7.2 + ph) + 0.05 * Math.cos(t12 * 13.4 + ph);
      drawWarmGlow(
        ctx,
        cx + px,
        cy + py,
        r,
        `rgba(255, 222, 138, ${fl.toFixed(3)})`,
        'rgba(255, 180, 75, 0)'
      );
    }
    return;
  }

  if (setId === 'park') {
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const cx =
        ((i * 440 + t12 * (3.5 + i * 1.2)) % (STAGE_W + 260)) - 130 + px;
      const cy = 62 + i * 28 + py;
      const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, 110);
      g.addColorStop(0, 'rgba(255, 249, 238, 0.16)');
      g.addColorStop(1, 'rgba(255, 249, 238, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 110, 32, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (setId === 'office') {
    const sec = Math.floor(nowSec % 60);
    const angle = (sec / 60) * Math.PI * 2 - Math.PI / 2;
    const cx = 672 + px;
    const cy = 171 + py;
    ctx.save();
    ctx.strokeStyle = 'rgba(138, 106, 56, 0.88)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - Math.cos(angle) * 8, cy - Math.sin(angle) * 8);
    ctx.lineTo(cx + Math.cos(angle) * 44, cy + Math.sin(angle) * 44);
    ctx.stroke();
    ctx.fillStyle = '#9a7a42';
    ctx.beginPath();
    ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const pulse = 0.045 + 0.018 * Math.sin(t12 * 0.7);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createLinearGradient(1260 + px, 140 + py, 740 + px, 470 + py);
    g.addColorStop(0, `rgba(255, 234, 182, ${(pulse * 1.4).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255, 234, 182, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(620 + px, 60 + py, 720, 480);
    ctx.restore();
    return;
  }

  if (setId === 'office_hall') {
    const pulse = 0.045 + 0.016 * Math.sin(t12 * 0.7);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createLinearGradient(960 + px, 120 + py, 640 + px, 520 + py);
    g.addColorStop(0, `rgba(255, 240, 198, ${(pulse * 1.5).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255, 240, 198, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(580 + px, 60 + py, 760, 520);
    ctx.restore();
    return;
  }

  if (setId === 'home') {
    const fl = 0.12 + 0.025 * Math.sin(t12 * 3.1);
    drawWarmGlow(
      ctx,
      250 + px,
      165 + py,
      240,
      `rgba(255, 214, 134, ${fl.toFixed(3)})`,
      'rgba(255, 194, 102, 0)'
    );
    return;
  }

  if (setId === 'home_entry') {
    const fl = 0.12 + 0.025 * Math.sin(t12 * 3.1);
    drawWarmGlow(
      ctx,
      1040 + px,
      320 + py,
      210,
      `rgba(255, 214, 134, ${fl.toFixed(3)})`,
      'rgba(255, 194, 102, 0)'
    );
    return;
  }

  if (setId === 'kitchen' || setId === 'clinic') {
    const pulse = 0.04 + 0.016 * Math.sin(t12 * 0.65);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g = ctx.createLinearGradient(1320 + px, 160 + py, 760 + px, 500 + py);
    g.addColorStop(0, `rgba(255, 240, 198, ${(pulse * 1.5).toFixed(3)})`);
    g.addColorStop(1, 'rgba(255, 240, 198, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(680 + px, 50 + py, 664, 520);
    ctx.restore();
    return;
  }

  if (setId === 'street') {
    const fl = 0.08 + 0.022 * Math.sin(t12 * 2.4);
    drawWarmGlow(
      ctx,
      672 + px,
      430 + py,
      230,
      `rgba(255, 212, 132, ${fl.toFixed(3)})`,
      'rgba(255, 190, 96, 0)'
    );
    return;
  }

  if (setId === 'grocery') {
    const fl = 0.095 + 0.022 * Math.sin(t12 * 3.4);
    for (const lx of [250, 672, 1092]) {
      drawWarmGlow(
        ctx,
        lx + px,
        136 + py,
        190,
        `rgba(255, 214, 134, ${fl.toFixed(3)})`,
        'rgba(255, 192, 96, 0)'
      );
    }
    return;
  }

  if (setId === 'transit') {
    const fl = 0.1 + 0.022 * Math.sin(t12 * 2.9);
    drawWarmGlow(
      ctx,
      672 + px,
      110 + py,
      195,
      `rgba(255, 224, 152, ${fl.toFixed(3)})`,
      'rgba(255, 202, 112, 0)'
    );
    drawWarmGlow(
      ctx,
      896 + px,
      150 + py,
      165,
      `rgba(255, 224, 152, ${(fl * 0.85).toFixed(3)})`,
      'rgba(255, 202, 112, 0)'
    );
    return;
  }

  if (setId === 'lobby') {
    const fl = 0.095 + 0.022 * Math.sin(t12 * 3.6) + 0.008 * Math.cos(t12 * 7.8);
    // Softly defocused warm clay sconces flanking the elevator doorway
    drawWarmGlow(
      ctx,
      172 + px,
      314 + py,
      215,
      `rgba(255, 218, 142, ${fl.toFixed(3)})`,
      'rgba(255, 194, 102, 0)'
    );
    drawWarmGlow(
      ctx,
      1172 + px,
      314 + py,
      215,
      `rgba(255, 218, 142, ${fl.toFixed(3)})`,
      'rgba(255, 194, 102, 0)'
    );
    // Cozy warm cab glow softly radiating from inside the half-open clay elevator
    drawWarmGlow(
      ctx,
      672 + px,
      470 + py,
      270,
      `rgba(255, 234, 184, ${(0.07 + 0.015 * Math.sin(t12 * 2.1)).toFixed(3)})`,
      'rgba(255, 218, 150, 0)'
    );
  }
}

/**
 * Tailored subtle 12fps stop-motion foreground layer rendered IN FRONT OF props.
 */
export function drawDioramaForegroundMotion(
  ctx: CanvasRenderingContext2D,
  setId: DioramaSetId,
  t12: number,
  px: number,
  py: number
): void {
  if (setId === 'cafe') {
    drawSteamWisps(ctx, 582 + px, 542 + py, t12, 0.1, 46);
    drawSteamWisps(ctx, 762 + px, 542 + py, t12, 0.55, 46);
    return;
  }

  if (setId === 'pub') {
    ctx.save();
    for (const b of PINT_BUBBLES) {
      const life = (b.ph + t12 * 0.22) % 1;
      const gx = (b.glass === 0 ? 598 : 756) + b.ox + px;
      const gy = 626 - life * 76 + py;
      const a = Math.sin(life * Math.PI) * 0.42;
      ctx.fillStyle = `rgba(255, 238, 188, ${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(gx, gy, b.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (setId === 'restaurant') {
    const cx = 670 + px;
    const cy = 434 + py;
    const swayX = Math.sin(t12 * 8.4) * 1.4 + Math.cos(t12 * 14.2) * 0.7;
    const stretchY = 1.0 + Math.sin(t12 * 10.6) * 0.1;
    const glowA =
      0.24 + 0.07 * Math.sin(t12 * 9.5) + 0.03 * Math.cos(t12 * 17.1);

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, 240);
    halo.addColorStop(0, `rgba(255, 212, 122, ${glowA.toFixed(3)})`);
    halo.addColorStop(0.35, `rgba(255, 178, 76, ${(glowA * 0.45).toFixed(3)})`);
    halo.addColorStop(1, 'rgba(255, 160, 60, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(cx - 240, cy - 240, 480, 480);

    ctx.translate(cx + swayX, cy);
    ctx.scale(1, stretchY);
    const fg = ctx.createRadialGradient(0, -4, 1, 0, -4, 13);
    fg.addColorStop(0, 'rgba(255, 252, 232, 0.85)');
    fg.addColorStop(0.5, 'rgba(255, 198, 92, 0.55)');
    fg.addColorStop(1, 'rgba(255, 150, 40, 0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.ellipse(0, -5, 6.5, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  if (setId === 'park') {
    drawCutPaperLeaves(ctx, 10, t12, px, py);
    return;
  }

  if (setId === 'street') {
    drawCutPaperLeaves(ctx, 4, t12, px, py);
    return;
  }

  if (setId === 'home') {
    drawSteamWisps(ctx, 498 + px, 540 + py, t12, 0.2, 42);
    drawSteamWisps(ctx, 616 + px, 568 + py, t12, 0.7, 36);
    return;
  }

  if (setId === 'kitchen') {
    drawSteamWisps(ctx, 858 + px, 544 + py, t12, 0.3, 44);
    drawSunbeamDust(ctx, t12, px, py, 0.75);
    return;
  }

  if (setId === 'office' || setId === 'office_hall') {
    drawSunbeamDust(ctx, t12, px, py, 0.9);
    return;
  }

  if (setId === 'clinic' || setId === 'home_entry') {
    drawSunbeamDust(ctx, t12, px, py, 0.6);
  }
}
