// Reusable exposure-sheet director for the TED-Ed hand-inked 2D vignette stage.
// Every sample is deterministic from (staging, turn, timeSec, reducedMotion):
// jumping straight to line 4, pausing, or replaying a line never depends on prior state.

export type {
  Room,
  DrawnOverride,
  WordTiming,
  Track,
  Pose,
  Look,
  Shot,
  Beat,
  Span,
  TurnDirection,
  CallSurface,
  SplitPanelConfig,
  SplitCallConfig,
  SceneMood,
  ScenePropTag,
  StagingSpec,
} from './types';
export { INF } from './types';

import type { Beat, DrawnOverride, Look, Room, Span, StagingSpec, Track } from './types';
import { UNIT1A_STAGINGS } from './scenes/unit1a';
import { UNIT1B_STAGINGS } from './scenes/unit1b';
import { UNIT2_STAGINGS } from './scenes/unit2';
import { UNIT3_STAGINGS } from './scenes/unit3';
import { UNIT4_STAGINGS } from './scenes/unit4';
import { UNIT5_STAGINGS } from './scenes/unit5';

export const STAGINGS: Record<string, StagingSpec> = {
  ...UNIT1A_STAGINGS,
  ...UNIT1B_STAGINGS,
  ...UNIT2_STAGINGS,
  ...UNIT3_STAGINGS,
  ...UNIT4_STAGINGS,
  ...UNIT5_STAGINGS,
};

export type StagingId = string;

export function resolveInkStaging(blockId: string | undefined, override: DrawnOverride): StagingId | null {
  if (!blockId || !override) return null;
  if (override === 'drawn-seated') {
    if (blockId === 'l1-conv-2') return 'l1-conv-2:seated';
    if (blockId === 'l1-conv-1') return 'l1-conv-1';
    return null;
  }
  if (Object.prototype.hasOwnProperty.call(STAGINGS, blockId) && blockId !== 'l1-conv-2:seated') {
    return blockId as StagingId;
  }
  return null;
}

function pickSpan<T>(spans: readonly Span<T>[] | undefined, t: number, fallback: T): T {
  if (!spans) return fallback;
  let out = fallback;
  for (const [start, end, val] of spans) {
    if (t >= start && t < end) out = val;
  }
  return out;
}

export function mouthAt(track: Track | undefined, time: number, speaking: boolean): string {
  if (!track || !speaking || time < track.voiceStartSec - .025 || time >= track.voiceEndSec) return 'sil';
  for (let i = track.track24fps.length - 1; i >= 0; --i) {
    const key = track.track24fps[i]!;
    if (key.t <= time + .008) return key.viseme;
  }
  return 'sil';
}

export function evaluateStaging(stagingId: StagingId, turn: number, t: number, reduced = false): Beat {
  const spec = STAGINGS[stagingId];
  const cue = spec.turns[turn] ?? spec.turns[1]!;
  const [baseL, baseR] = reduced && cue.reducedBase ? cue.reducedBase : cue.base;
  const baseM = reduced && cue.reducedBaseMid ? cue.reducedBaseMid : cue.baseMid;
  const left = reduced ? baseL : pickSpan(cue.posesL, t, baseL);
  const mid = baseM ? (reduced ? baseM : pickSpan(cue.posesM, t, baseM)) : undefined;
  const right = reduced ? baseR : pickSpan(cue.posesR, t, baseR);
  const eyesL: Look = reduced ? 'normal' : pickSpan(cue.eyesL, t, 'normal');
  const eyesM: Look | undefined = baseM ? (reduced ? 'normal' : pickSpan(cue.eyesM, t, 'normal')) : undefined;
  const eyesR: Look = reduced ? 'normal' : pickSpan(cue.eyesR, t, 'normal');
  const listenerViseme = reduced ? undefined : pickSpan<string | undefined>(cue.listenerMouth, t, undefined);
  const glassBumped = !reduced && Boolean(cue.glassBumped && t >= cue.glassBumped[0] && t < cue.glassBumped[1]);
  const liftArriving = !reduced && Boolean(cue.liftArrivingAfter !== undefined && t >= cue.liftArrivingAfter);

  return {
    left,
    mid,
    right,
    eyesL,
    eyesM,
    eyesR,
    shot: reduced ? 'wide' : cue.shot,
    listenerViseme,
    cupLeftHeld: left === 'emma_seat_cup',
    cupRightHeld: right === 'cup',
    bagPlanted: stagingId === 'l9-conv-2' && left !== 'jisoo_bag_bump',
    glassBumped,
    liftArriving,
  };
}

export function acting(room: Room, turn: number, t: number, reduced = false): Beat {
  const map: Record<Room, StagingId> = {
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
  return evaluateStaging(map[room], turn, t, reduced);
}
