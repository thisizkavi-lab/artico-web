import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ensureDecodedEnvelope,
  getLiveSpeechSync,
  sampleDecodedEnvelopeAt,
} from '../../../lib/speech';
import type {
  ActorScreenAnchor3D,
  Stage3DActorDescriptor,
  Stage3DWorldProps,
} from '../stage3d/Stage3DWorld';
import {
  buildVisemeTimeline,
  sampleVisemeWeights,
  type OculusViseme,
} from '../stage3d/lipsyncEn';
import {
  resolvePuppetIdsForScene,
  type LittlePrincePuppetId,
} from './littlePrinceCast';
import {
  DIORAMA_CONFIGS,
  STAGE_H,
  STAGE_W,
  drawDioramaBackgroundMotion,
  drawDioramaForegroundMotion,
  resolveDioramaPlan,
  type DioramaPlan,
  type DioramaSetId,
  type SeatSpec,
} from './littlePrinceDioramas';
import { propsForActor } from './littlePrinceSceneDirection';

type ClayViseme = 'closed' | 'eh' | 'ah' | 'oh' | 'fv';

interface PatchSpec {
  file: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface PropDef {
  file: string;
  w: number;
  h: number;
  /** Grip point (handle centre) in prop image pixels. */
  gripX: number;
  gripY: number;
  /** Rendered prop height in kit pixels (the figure is ~928 kit px tall). */
  kitHeight: number;
  /** 'behind' = under the body (bags in the far hand), 'front' = over the body. */
  layer: 'behind' | 'front';
  hand: 'rest';
}

interface HandAnchorSpec {
  x: number;
  y: number;
  /** Optional sculpted clay fingers drawn over the prop handle for a real physical grip. */
  gripOverlay?: PatchSpec;
}

interface PuppetFullKit {
  w: number;
  h: number;
  facing: 'left' | 'right';
  crownY: number;
  footY: number;
  base: string;
  gesture?: string;
  hands?: { rest?: HandAnchorSpec };
  mouth: {
    closed: null;
    eh?: PatchSpec;
    ah?: PatchSpec;
    oh?: PatchSpec;
    fv?: PatchSpec;
  };
  eye: {
    open: null;
    closed?: PatchSpec;
  };
}

interface PuppetManifestEntry {
  id: LittlePrincePuppetId;
  num: string;
  name: string;
  group: string;
  facing: 'left' | 'right';
  base: string;
  gesture?: string;
  mouth: {
    closed: null;
    eh?: PatchSpec;
    ah?: PatchSpec;
    oh?: PatchSpec;
    fv?: PatchSpec;
  };
  eye: {
    open: null;
    closed?: PatchSpec;
  };
  full?: PuppetFullKit;
}

interface SetManifestEntry {
  bg: string;
  fg: string | null;
}

interface LittlePrinceManifest {
  puppets: Record<string, PuppetManifestEntry>;
  sets: Record<string, SetManifestEntry>;
  props?: Record<string, PropDef>;
}

const ASSET_ROOT = `${import.meta.env?.BASE_URL ?? '/'}little-prince/`;
const ASSET_VER = 'v9';

let manifestPromise: Promise<LittlePrinceManifest> | null = null;
const imageCache = new Map<string, Promise<HTMLImageElement>>();
const loadedImages = new Map<string, HTMLImageElement>();

function loadManifest(): Promise<LittlePrinceManifest> {
  if (!manifestPromise) {
    manifestPromise = fetch(`${ASSET_ROOT}manifest.json?v=${ASSET_VER}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Little Prince manifest failed (${res.status})`);
        return res.json() as Promise<LittlePrinceManifest>;
      })
      .catch((err) => {
        manifestPromise = null;
        throw err;
      });
  }
  return manifestPromise;
}

function loadAssetImage(relPath: string): Promise<HTMLImageElement> {
  const ready = loadedImages.get(relPath);
  if (ready) return Promise.resolve(ready);

  const existing = imageCache.get(relPath);
  if (existing) return existing;

  const p = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      loadedImages.set(relPath, img);
      resolve(img);
    };
    img.onerror = () => {
      imageCache.delete(relPath);
      reject(new Error(`Failed to load Little Prince asset: ${relPath}`));
    };
    img.src = `${ASSET_ROOT}${relPath}?v=${ASSET_VER}`;
  });
  imageCache.set(relPath, p);
  return p;
}

function makeEmptyVisemeMap(): Record<OculusViseme, number> {
  return {
    sil: 0,
    PP: 0,
    FF: 0,
    TH: 0,
    DD: 0,
    kk: 0,
    CH: 0,
    SS: 0,
    nn: 0,
    RR: 0,
    aa: 0,
    E: 0,
    I: 0,
    O: 0,
    U: 0,
  };
}

interface AudioSyncFrame {
  /** Normalized [0..1] progress across voiced speech (or -1 when idle) */
  speechProgress: number;
  /** Normalized [0..1] turn progress for hand-gesture phrasing */
  gestureProgress: number;
  /** Decoded [0..1] waveform syllable energy when playing recorded audio, or null for TTS fallback */
  energy: number | null;
  /** True on a sharp inter-syllable consonant dip inside this 12fps step */
  consonantDip: boolean;
  /** High-frequency [0..1] sibilant/fricative ratio ('s', 'f', 'th'), or null */
  fricative: number | null;
}

function pickClayViseme(
  weights: Record<OculusViseme, number>,
  jawOpen: number,
  energy: number | null,
  consonantDip: boolean,
  _fricative: number | null
): ClayViseme {
  // 1. When real decoded waveform peak energy is available, lock mouth strictly to spoken syllables!
  if (energy !== null) {
    if (energy < 0.10) return 'closed';

    // Bilabial closures ('m', 'b', 'p') and sharp inter-syllable consonant dips close or tuck cleanly
    if (consonantDip) {
      return weights.FF > 0.24 ? 'fv' : 'closed';
    }
    if (weights.PP > 0.32 && energy < 0.52) {
      return 'closed';
    }

    // Quiet consonant onsets/codas
    if (energy < 0.22) {
      return weights.FF > 0.22 ? 'fv' : 'eh';
    }

    const fvScore = weights.FF * 1.28;
    const ohScore = Math.max(weights.O, weights.U) * 1.22;
    const ahScore = weights.aa * 1.12;
    const ehScore = Math.max(
      weights.E * 1.06,
      weights.I * 1.06,
      weights.TH * 0.84,
      weights.DD * 0.82,
      weights.kk * 0.78,
      weights.CH * 0.86,
      weights.SS * 0.76,
      weights.nn * 0.8,
      weights.RR * 0.84,
      0.2
    );

    if (fvScore >= ohScore && fvScore >= ahScore && fvScore >= ehScore && energy < 0.56) {
      return 'fv';
    }
    if (ohScore >= ahScore * 0.88 && ohScore >= ehScore * 0.9) {
      return 'oh';
    }
    if (ahScore >= ehScore * 0.86 && energy >= 0.36) {
      return 'ah';
    }
    // Strong stressed diphthongs ('Hey!', 'today', 'thanks') open cleanly into 'ah' at peak energy
    if (energy >= 0.74 && weights.I < 0.48 && ohScore < 0.35) {
      return 'ah';
    }
    return 'eh';
  }

  // 2. Fallback for browser Web Speech TTS when no PCM waveform is present
  if (jawOpen < 0.03) return 'closed';

  const closedScore = weights.PP * 1.15 + weights.sil * 0.8;
  const fvScore = weights.FF * 1.26;
  const ohScore = Math.max(weights.O, weights.U) * 1.12;
  const ahScore = weights.aa * 1.04;
  const ehScore = Math.max(
    weights.E,
    weights.I,
    weights.TH * 0.86,
    weights.DD * 0.8,
    weights.kk * 0.76,
    weights.CH * 0.84,
    weights.SS * 0.74,
    weights.nn * 0.78,
    weights.RR * 0.8
  );

  const bestOpen = Math.max(fvScore, ohScore, ahScore, ehScore);
  if (bestOpen < 0.14 || closedScore > bestOpen * 1.08) {
    return 'closed';
  }
  if (fvScore >= ohScore && fvScore >= ahScore && fvScore >= ehScore) return 'fv';
  if (ohScore >= ahScore && ohScore >= ehScore) return 'oh';
  if (ahScore >= ehScore) return 'ah';
  return 'eh';
}

/**
 * Natural conversational hand-gesture beats for the active speaker.
 * Keeps hands steady for meaningful phrase windows (~0.7s+ holds) so puppets
 * never jitter, and rests calmly during leading/trailing silence or listening turns.
 */
function shouldShowGesture(
  isSpeakingActor: boolean,
  u: number,
  estimatedSec: number
): boolean {
  if (!isSpeakingActor) return false;
  if (u < 0.02 || u > 0.92) return false;
  if (estimatedSec <= 3.1) {
    return u >= 0.03 && u <= 0.90;
  }
  // Longer multi-sentence turns alternate smoothly between expressive emphasis and relaxed rest
  const elapsed = u * estimatedSec;
  const cycle = elapsed % 2.8;
  return cycle >= 0.14 && cycle <= 2.05;
}

function computeBlinkState(nowSec: number, seed: number): boolean {
  const period = 3.7 + (seed % 5) * 0.48;
  const phase = (nowSec + seed * 1.37) % period;
  // Crisp 2-frame clay eyelid blink at 12fps (~150ms)
  return phase >= period - 0.15;
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/** Relative standing height of full-body puppets so the cast never looks uniformly sized. */
const FULL_BODY_STATURE: Partial<Record<LittlePrincePuppetId, number>> = {
  npc_senior: 1.04,
  emma: 0.97,
  sakura: 0.95,
};

interface PlacedActor {
  descriptor: Stage3DActorDescriptor;
  puppetId: LittlePrincePuppetId;
  seat: SeatSpec;
  useFullBody: boolean;
  crownFrac: number;
  targetFacing: 'left' | 'right';
  seed: number;
  props: PropDef[];
}

function drawHeldProp(
  ctx: CanvasRenderingContext2D,
  kit: PuppetFullKit,
  prop: PropDef
): void {
  const hand = kit.hands?.[prop.hand];
  const img = loadedImages.get(prop.file);
  if (!hand || !img) return;
  const s = prop.kitHeight / prop.h;
  ctx.drawImage(
    img,
    hand.x - prop.gripX * s,
    hand.y - prop.gripY * s,
    prop.w * s,
    prop.h * s
  );
  if (hand.gripOverlay) {
    const gripImg = loadedImages.get(hand.gripOverlay.file);
    if (gripImg) {
      ctx.drawImage(
        gripImg,
        hand.gripOverlay.x,
        hand.gripOverlay.y,
        hand.gripOverlay.w,
        hand.gripOverlay.h
      );
    }
  }
}

function adaptSeatForAspect(
  baseSeat: SeatSpec,
  side: 'left' | 'right',
  aspect: number,
  indexInSide: number,
  countInSide: number
): SeatSpec {
  let { cx, bottomY, height } = baseSeat;

  // On narrow portrait mobile frames, pull outer seats gently inward so both
  // clay puppets, held props, faces, and forward hand gestures stay 100% visible.
  if (aspect < 1.52) {
    const narrowT = Math.max(0, Math.min(1, (1.52 - aspect) / 0.52));
    const targetCx = side === 'left' ? Math.max(cx, 488) : Math.min(cx, 856);
    cx = cx + (targetCx - cx) * narrowT;
    const scaleK = 1 - 0.11 * narrowT;
    if (bottomY > STAGE_H) {
      bottomY = STAGE_H + (bottomY - STAGE_H) * scaleK;
    }
    height = height * scaleK;
  }

  // Graceful 3-actor spacing when 2 speakers share a side
  if (countInSide >= 2) {
    const offset = indexInSide === 0 ? -96 : 104;
    cx = side === 'left' ? cx + offset * 0.9 : cx - offset * 0.9;
    height *= 0.91;
  }

  return { cx, bottomY, height };
}

function resolveCameraTransform(
  cameraView: Stage3DWorldProps['cameraView'],
  cw: number,
  ch: number
): { scale: number; offsetX: number; offsetY: number } {
  const baseScale = Math.max(cw / STAGE_W, ch / STAGE_H);
  let zoom = 1.0;
  let panX = 0;
  let panY = 0;

  if (cameraView === 'examiner' || cameraView === 'over-candidate') {
    zoom = 1.18;
    panX = 148;
    panY = 22;
  } else if (cameraView === 'candidate' || cameraView === 'over-examiner') {
    zoom = 1.18;
    panX = -148;
    panY = 22;
  }

  const scale = baseScale * zoom;
  return {
    scale,
    offsetX: cw * 0.5 + panX * scale,
    offsetY: ch * 0.5 + panY * scale,
  };
}

function drawSinglePuppet(
  ctx: CanvasRenderingContext2D,
  entry: PuppetManifestEntry,
  seat: SeatSpec,
  useFullBody: boolean,
  targetFacing: 'left' | 'right',
  filter: string,
  rimWarm: string,
  viseme: ClayViseme,
  isBlinking: boolean,
  showGesture: boolean,
  props: PropDef[] = []
): void {
  const fullKit = useFullBody ? entry.full : undefined;
  const kitW = fullKit ? fullKit.w : 720;
  const kitH = fullKit ? fullKit.h : 720;
  const kitFacing = fullKit ? fullKit.facing : entry.facing;
  const kitBase = fullKit ? fullKit.base : entry.base;
  const kitGesture = fullKit ? fullKit.gesture : entry.gesture;
  const kitMouth = fullKit ? fullKit.mouth : entry.mouth;
  const kitEye = fullKit ? fullKit.eye : entry.eye;

  const useGesture = Boolean(showGesture && kitGesture && loadedImages.has(kitGesture));
  const bodyImg = useGesture
    ? loadedImages.get(kitGesture!)
    : loadedImages.get(kitBase);
  if (!bodyImg) return;

  const flip = kitFacing !== targetFacing;
  const h = seat.height;
  const localScale = h / kitH;
  // For full-body puppets, seat.bottomY is the exact shoe floor-contact Y
  const footOffset = fullKit ? (kitH - fullKit.footY) * localScale : 0;
  const topY = seat.bottomY - h + footOffset;

  // Grounded soft elliptical floor contact shadow directly under full-body clay shoes
  if (fullKit) {
    const shRx = h * 0.165;
    const shRy = h * 0.032;
    const shY = seat.bottomY - 2;
    ctx.save();
    ctx.translate(seat.cx, shY);
    ctx.scale(1, shRy / shRx);
    const sg = ctx.createRadialGradient(0, 0, shRx * 0.12, 0, 0, shRx);
    sg.addColorStop(0, 'rgba(46, 32, 18, 0.34)');
    sg.addColorStop(0.62, 'rgba(46, 32, 18, 0.14)');
    sg.addColorStop(1, 'rgba(46, 32, 18, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, shRx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.save();
  if (filter) {
    ctx.filter = filter;
  }
  ctx.translate(seat.cx, topY);
  ctx.scale(flip ? -localScale : localScale, localScale);
  ctx.translate(-kitW * 0.5, 0);

  // 0. Props carried in the far hand sit behind the body, so the fingers overlap the handle.
  if (fullKit) {
    for (const prop of props) {
      if (prop.layer === 'behind') drawHeldProp(ctx, fullKit, prop);
    }
  }

  // 1. Base or forward-gesturing clay puppet body + locked head (ZERO whole-body bounce!)
  ctx.drawImage(bodyImg, 0, 0, kitW, kitH);

  // 2. Sculpted 3D clay mouth replacement patch
  if (viseme !== 'closed') {
    const patch = kitMouth[viseme];
    const patchImg = patch ? loadedImages.get(patch.file) : undefined;
    if (patch && patchImg) {
      ctx.drawImage(patchImg, patch.x, patch.y, patch.w, patch.h);
    }
  }

  // 3. Sculpted 3D clay eyelid blink patch
  if (isBlinking) {
    const eyePatch = kitEye.closed;
    const eyeImg = eyePatch ? loadedImages.get(eyePatch.file) : undefined;
    if (eyePatch && eyeImg) {
      ctx.drawImage(eyeImg, eyePatch.x, eyePatch.y, eyePatch.w, eyePatch.h);
    }
  }

  if (fullKit) {
    for (const prop of props) {
      if (prop.layer === 'front') drawHeldProp(ctx, fullKit, prop);
    }
  }

  ctx.restore();

  // Subtle room-lighting integration kiss over the clay puppet
  if (rimWarm) {
    const renderW = kitW * localScale;
    ctx.save();
    const lg = ctx.createRadialGradient(
      seat.cx,
      topY + h * 0.42,
      18,
      seat.cx,
      topY + h * 0.42,
      h * 0.42
    );
    lg.addColorStop(0, rimWarm);
    lg.addColorStop(1, 'rgba(255, 220, 160, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = lg;
    ctx.fillRect(seat.cx - renderW * 0.5, topY, renderW, h);
    ctx.restore();
  }
}

export const LittlePrinceStage: React.FC<Stage3DWorldProps> = ({
  blockId,
  backdropTheme,
  titleText,
  settingText,
  leftActors,
  rightActors,
  activeSpokenText,
  activeTurnKey,
  isSpeechActive,
  turnProgressRef,
  externalAudioClock,
  cameraView,
  onActorAnchors,
  onReadyChange,
  onLoadError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  const dioramaPlan: DioramaPlan = useMemo(
    () =>
      resolveDioramaPlan({
        blockId,
        backdropTheme,
        titleText,
        settingText,
      }),
    [blockId, backdropTheme, titleText, settingText]
  );

  const allActors = useMemo(
    () => [...leftActors, ...rightActors],
    [leftActors, rightActors]
  );

  // Changing a speaking pose doesn't change which set or puppets to load.
  const castAssetKey = JSON.stringify(allActors.map(({ key, who, avatar, speakerIndex }) => ({ key, who, avatar, speakerIndex })));
  const castForAssets = useMemo(
    () => JSON.parse(castAssetKey) as Pick<(typeof allActors)[number], 'key' | 'who' | 'avatar' | 'speakerIndex'>[],
    [castAssetKey]
  );

  const puppetIds = useMemo(
    () =>
      resolvePuppetIdsForScene(
        castForAssets.map((a) => ({
          who: a.who,
          avatar: a.avatar,
          speakerIndex: a.speakerIndex,
        }))
      ),
    [castForAssets]
  );

  const actorPuppetMap = useMemo(() => {
    const map = new Map<string, LittlePrincePuppetId>();
    castForAssets.forEach((a, i) => {
      map.set(a.key, puppetIds[i] ?? 'sam');
    });
    return map;
  }, [castForAssets, puppetIds]);

  const visemeTimeline = useMemo(
    () => buildVisemeTimeline(activeSpokenText || ''),
    [activeSpokenText]
  );

  // Per-scene props from the direction layer, keyed by actor key.
  const actorPropIds = useMemo(() => {
    const map = new Map<string, string[]>();
    castForAssets.forEach((a) => map.set(a.key, propsForActor(blockId, a.who)));
    return map;
  }, [castForAssets, blockId]);

  // Keep latest reactive props in a ref so the 12fps loop never tears down on turn changes
  const liveRef = useRef({
    dioramaPlan,
    leftActors,
    rightActors,
    actorPuppetMap,
    actorPropIds,
    visemeTimeline,
    activeTurnKey,
    isSpeechActive,
    turnProgressRef,
    externalAudioClock,
    cameraView,
    onActorAnchors,
    turnStartMs: 0,
  });

  useEffect(() => {
    const prevTurn = liveRef.current.activeTurnKey;
    const prevSpeaking = liveRef.current.isSpeechActive;
    liveRef.current = {
      ...liveRef.current,
      dioramaPlan,
      leftActors,
      rightActors,
      actorPuppetMap,
      actorPropIds,
      visemeTimeline,
      activeTurnKey,
      isSpeechActive,
      turnProgressRef,
      externalAudioClock,
      cameraView,
      onActorAnchors,
      turnStartMs:
        prevTurn !== activeTurnKey || (!prevSpeaking && isSpeechActive)
          ? performance.now()
          : liveRef.current.turnStartMs,
    };
  }, [
    dioramaPlan,
    leftActors,
    rightActors,
    actorPuppetMap,
    actorPropIds,
    visemeTimeline,
    activeTurnKey,
    isSpeechActive,
    turnProgressRef,
    externalAudioClock,
    cameraView,
    onActorAnchors,
  ]);

  const manifestRef = useRef<LittlePrinceManifest | null>(null);
  const lastAnchorsSigRef = useRef('');

  // Load manifest + ONLY the assets needed for this specific scene (~350 KB)
  const assetSignature = useMemo(() => {
    const setsKey =
      dioramaPlan.mode === 'split'
        ? `split:${dioramaPlan.leftSet}:${dioramaPlan.rightSet}`
        : `single:${dioramaPlan.setId}`;
    const propsKey = [...actorPropIds.values()].flat().sort().join(',');
    return `${setsKey}|${puppetIds.join(',')}|${propsKey}`;
  }, [dioramaPlan, puppetIds, actorPropIds]);

  useEffect(() => {
    let cancelled = false;
    setReady(false);
    onReadyChange?.(false);

    (async () => {
      try {
        const manifest = await loadManifest();
        if (cancelled) return;
        manifestRef.current = manifest;

        const needed = new Set<string>();
        const addSet = (id: DioramaSetId) => {
          const entry = manifest.sets[id];
          if (!entry) return;
          needed.add(entry.bg);
          if (entry.fg) needed.add(entry.fg);
        };

        if (dioramaPlan.mode === 'split') {
          addSet(dioramaPlan.leftSet);
          addSet(dioramaPlan.rightSet);
        } else {
          addSet(dioramaPlan.setId);
        }

        const wantsFull =
          dioramaPlan.mode === 'single' &&
          DIORAMA_CONFIGS[dioramaPlan.setId]?.framing === 'full';
        const allHaveFull =
          wantsFull && puppetIds.every((pid) => Boolean(manifest.puppets[pid]?.full));

        for (const pid of puppetIds) {
          const p = manifest.puppets[pid];
          if (!p) continue;
          if (allHaveFull && p.full) {
            needed.add(p.full.base);
            if (p.full.gesture) needed.add(p.full.gesture);
            if (p.full.mouth.eh) needed.add(p.full.mouth.eh.file);
            if (p.full.mouth.ah) needed.add(p.full.mouth.ah.file);
            if (p.full.mouth.oh) needed.add(p.full.mouth.oh.file);
            if (p.full.mouth.fv) needed.add(p.full.mouth.fv.file);
            if (p.full.eye.closed) needed.add(p.full.eye.closed.file);
            if (p.full.hands?.rest?.gripOverlay) {
              needed.add(p.full.hands.rest.gripOverlay.file);
            }
            for (const ids of actorPropIds.values()) {
              for (const id of ids) {
                const prop = manifest.props?.[id];
                if (prop) needed.add(prop.file);
              }
            }
          } else {
            needed.add(p.base);
            if (p.gesture) needed.add(p.gesture);
            if (p.mouth.eh) needed.add(p.mouth.eh.file);
            if (p.mouth.ah) needed.add(p.mouth.ah.file);
            if (p.mouth.oh) needed.add(p.mouth.oh.file);
            if (p.mouth.fv) needed.add(p.mouth.fv.file);
            if (p.eye.closed) needed.add(p.eye.closed.file);
          }
        }

        await Promise.all([...needed].map((rel) => loadAssetImage(rel)));
        if (cancelled) return;
        setReady(true);
        onReadyChange?.(true);
      } catch (err) {
        if (!cancelled) {
          console.error('LittlePrinceStage failed to load assets:', err);
          setReady(false);
          onReadyChange?.(false);
          onLoadError?.();
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [assetSignature, dioramaPlan, puppetIds, actorPropIds, onReadyChange, onLoadError]);

  // 12fps Stop-Motion Render Loop (pauses cleanly when offscreen or tab hidden)
  useEffect(() => {
    if (!ready) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      onLoadError?.();
      return;
    }

    const visemeWeights = makeEmptyVisemeMap();
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let visible = true;
    let rafId = 0;
    let lastPaintedStep = -1;
    let lastSizeKey = '';
    let cssW = 0;
    let cssH = 0;

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      cssW = Math.max(1, rect.width);
      cssH = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(cssW * dpr));
      const nextH = Math.max(1, Math.round(cssH * dpr));
      const key = `${nextW}x${nextH}`;
      if (key !== lastSizeKey) {
        lastSizeKey = key;
        canvas.width = nextW;
        canvas.height = nextH;
        lastPaintedStep = -1;
      }
    };

    const emitAnchorsIfChanged = (
      placed: PlacedActor[],
      cam: { scale: number; offsetX: number; offsetY: number },
      cw: number,
      ch: number
    ) => {
      const cb = liveRef.current.onActorAnchors;
      if (!cb || cw <= 0 || ch <= 0) return;

      const anchors: Record<string, ActorScreenAnchor3D> = {};
      const parts: string[] = [];

      for (const p of placed) {
        const sx = p.seat.cx;
        const headTopStageY = p.seat.bottomY - p.seat.height * p.crownFrac;
        const screenX = cam.offsetX + (sx - STAGE_W * 0.5) * cam.scale;
        const screenY = cam.offsetY + (headTopStageY - STAGE_H * 0.5) * cam.scale;

        const headXPct = Math.max(12, Math.min(88, (screenX / cw) * 100));
        const headTopYPct = Math.max(6, Math.min(58, (screenY / ch) * 100));
        const footXPct = headXPct;

        anchors[p.descriptor.key] = { headXPct, headTopYPct, footXPct };
        parts.push(
          `${p.descriptor.key}:${headXPct.toFixed(1)},${headTopYPct.toFixed(1)}`
        );
      }

      const sig = parts.join('|');
      if (sig !== lastAnchorsSigRef.current) {
        lastAnchorsSigRef.current = sig;
        cb(anchors);
      }
    };

    const resolveAudioSync = (nowMs: number): AudioSyncFrame => {
      const state = liveRef.current;
      if (!state.isSpeechActive) {
        return {
          speechProgress: -1,
          gestureProgress: -1,
          energy: null,
          consonantDip: false,
          fricative: null,
        };
      }

      // 1. Explicit IELTS audio element clock
      const ext = state.externalAudioClock?.current;
      if (ext?.element && ext.end > ext.start) {
        const cur = ext.element.currentTime;
        const span = ext.end - ext.start;
        const u = Math.max(0, Math.min(1, (cur - ext.start) / span));
        const src = ext.element.currentSrc || ext.element.src;
        if (src) ensureDecodedEnvelope(src);
        const envSample = sampleDecodedEnvelopeAt(src, cur);
        return {
          speechProgress: u,
          gestureProgress: u,
          energy: envSample ? envSample.energy : null,
          consonantDip: envSample ? envSample.consonantDip : false,
          fricative: envSample ? envSample.fricative : null,
        };
      }

      // 2. Social Fluency live recorded audio (with decoded 48Hz PCM waveform!) or TTS clock
      const snap = getLiveSpeechSync(true);
      if (
        snap.isSpeaking &&
        typeof snap.progress === 'number' &&
        Number.isFinite(snap.progress)
      ) {
        const sp =
          typeof snap.speechProgress === 'number' && Number.isFinite(snap.speechProgress)
            ? Math.max(0, Math.min(1, snap.speechProgress))
            : Math.max(0, Math.min(1, snap.progress));
        return {
          speechProgress: sp,
          gestureProgress: sp,
          energy: snap.energy,
          consonantDip: Boolean(snap.consonantDip),
          fricative: snap.fricative ?? null,
        };
      }

      // 3. Player ref fallback
      if (
        state.turnProgressRef &&
        Number.isFinite(state.turnProgressRef.current) &&
        state.turnProgressRef.current > 0
      ) {
        const u = Math.max(0, Math.min(1, state.turnProgressRef.current));
        return {
          speechProgress: u,
          gestureProgress: u,
          energy: null,
          consonantDip: false,
          fricative: null,
        };
      }

      // 4. Estimated duration wall-clock fallback
      const estMs = Math.max(900, state.visemeTimeline.estimatedDurationSec * 1000);
      const u = Math.max(0, Math.min(0.98, (nowMs - state.turnStartMs) / estMs));
      return {
        speechProgress: u,
        gestureProgress: u,
        energy: null,
        consonantDip: false,
        fricative: null,
      };
    };

    const evaluateTurnViseme = (sync: AudioSyncFrame): ClayViseme => {
      const state = liveRef.current;
      if (!state.isSpeechActive || sync.speechProgress < 0) return 'closed';
      // When sync.speechProgress is already trimmed to [voiceStartSec..voiceEndSec],
      // map cleanly inside sampleVisemeWeights's active [0.025..0.965] window.
      const timelineU =
        sync.energy !== null
          ? 0.028 + sync.speechProgress * 0.934
          : sync.speechProgress;
      const jaw = sampleVisemeWeights(
        state.visemeTimeline,
        timelineU,
        visemeWeights
      );
      return pickClayViseme(
        visemeWeights,
        jaw,
        sync.energy,
        sync.consonantDip,
        sync.fricative
      );
    };

    const drawSingleDiorama = (
      manifest: LittlePrinceManifest,
      setId: DioramaSetId,
      placed: PlacedActor[],
      t12: number,
      nowSec: number,
      sync: AudioSyncFrame
    ) => {
      const cfg = DIORAMA_CONFIGS[setId];
      const setEntry = manifest.sets[setId];
      if (!setEntry) return;
      const bgImg = loadedImages.get(setEntry.bg);
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, STAGE_W, STAGE_H);
      }

      if (!reducedMotion) {
        drawDioramaBackgroundMotion(ctx, setId, t12, nowSec, 0, 0);
      }

      const state = liveRef.current;
      const activeViseme = evaluateTurnViseme(sync);
      const estSec = state.visemeTimeline.estimatedDurationSec;

      for (const actor of placed) {
        const entry = manifest.puppets[actor.puppetId];
        if (!entry) continue;
        const isSpeakingNow = actor.descriptor.isCurrentSpeaker && state.isSpeechActive;
        const viseme: ClayViseme = isSpeakingNow ? activeViseme : 'closed';
        const blinking = computeBlinkState(nowSec, actor.seed);
        const gesturing = shouldShowGesture(isSpeakingNow, sync.gestureProgress, estSec);

        drawSinglePuppet(
          ctx,
          entry,
          actor.seat,
          actor.useFullBody,
          actor.targetFacing,
          cfg.puppetFilter,
          cfg.rimWarm,
          viseme,
          blinking,
          gesturing,
          actor.props
        );
      }

      if (setEntry.fg) {
        const fgImg = loadedImages.get(setEntry.fg);
        if (fgImg) {
          ctx.drawImage(fgImg, 0, 0, STAGE_W, STAGE_H);
        }
      }

      if (!reducedMotion) {
        drawDioramaForegroundMotion(ctx, setId, t12, 0, 0);
      }
    };

    const drawSplitCallDiorama = (
      manifest: LittlePrinceManifest,
      leftSetId: DioramaSetId,
      rightSetId: DioramaSetId,
      placed: PlacedActor[],
      t12: number,
      nowSec: number,
      sync: AudioSyncFrame
    ) => {
      const state = liveRef.current;
      const activeViseme = evaluateTurnViseme(sync);
      const estSec = state.visemeTimeline.estimatedDurationSec;

      const halves: readonly {
        side: 'left' | 'right';
        setId: DioramaSetId;
        clipX: number;
        clipW: number;
        bgShiftX: number;
      }[] = [
        { side: 'left', setId: leftSetId, clipX: 0, clipW: 666, bgShiftX: -140 },
        { side: 'right', setId: rightSetId, clipX: 678, clipW: 666, bgShiftX: 140 },
      ];

      for (const half of halves) {
        const cfg = DIORAMA_CONFIGS[half.setId];
        const setEntry = manifest.sets[half.setId];
        if (!setEntry) continue;

        ctx.save();
        ctx.beginPath();
        ctx.rect(half.clipX, 0, half.clipW, STAGE_H);
        ctx.clip();

        const bgImg = loadedImages.get(setEntry.bg);
        if (bgImg) {
          ctx.drawImage(bgImg, half.bgShiftX, 0, STAGE_W, STAGE_H);
        }

        if (!reducedMotion) {
          drawDioramaBackgroundMotion(ctx, half.setId, t12, nowSec, half.bgShiftX, 0);
        }

        for (const actor of placed) {
          if (actor.descriptor.side !== half.side) continue;
          const entry = manifest.puppets[actor.puppetId];
          if (!entry) continue;
          const isSpeakingNow = actor.descriptor.isCurrentSpeaker && state.isSpeechActive;
          const viseme: ClayViseme = isSpeakingNow ? activeViseme : 'closed';
          const blinking = computeBlinkState(nowSec, actor.seed);
          const gesturing = shouldShowGesture(isSpeakingNow, sync.gestureProgress, estSec);

          drawSinglePuppet(
            ctx,
            entry,
            actor.seat,
            false,
            actor.targetFacing,
            cfg.puppetFilter,
            cfg.rimWarm,
            viseme,
            blinking,
            gesturing,
          actor.props
          );
        }

        if (setEntry.fg) {
          const fgImg = loadedImages.get(setEntry.fg);
          if (fgImg) {
            ctx.drawImage(fgImg, half.bgShiftX, 0, STAGE_W, STAGE_H);
          }
        }

        ctx.restore();
      }

      // Crisp warm balsa-wood miniature frame divider between the two rooms
      ctx.save();
      ctx.fillStyle = '#e7dfd2';
      ctx.fillRect(666, 0, 12, STAGE_H);
      ctx.fillStyle = 'rgba(54, 42, 30, 0.18)';
      ctx.fillRect(665, 0, 1.5, STAGE_H);
      ctx.fillRect(677.5, 0, 1.5, STAGE_H);
      ctx.restore();
    };

    const paintFrame = (nowMs: number, force = false) => {
      const manifest = manifestRef.current;
      if (!manifest) return;

      const nowSec = nowMs / 1000;
      const step12 = Math.floor(nowSec * 12);
      if (!force && step12 === lastPaintedStep) return;
      lastPaintedStep = step12;
      const t12 = step12 / 12;

      const cw = canvas.width;
      const ch = canvas.height;
      if (cw <= 0 || ch <= 0) return;

      const state = liveRef.current;
      const aspect = cw / ch;
      const cam = resolveCameraTransform(state.cameraView, cw, ch);

      const placed: PlacedActor[] = [];
      const plan = state.dioramaPlan;

      if (plan.mode === 'split') {
        state.leftActors.forEach((desc, idx) => {
          const pid = state.actorPuppetMap.get(desc.key) ?? 'sam';
          const baseSeat: SeatSpec = { cx: 360, bottomY: 766, height: 548 };
          const seat = adaptSeatForAspect(
            baseSeat,
            'left',
            aspect,
            idx,
            state.leftActors.length
          );
          placed.push({
            descriptor: desc,
            puppetId: pid,
            seat,
            useFullBody: false,
            crownFrac: 0.87,
            targetFacing: 'right',
            seed: hashString(`${desc.key}:${pid}`),
            props: [],
          });
        });
        state.rightActors.forEach((desc, idx) => {
          const pid = state.actorPuppetMap.get(desc.key) ?? 'emma';
          const baseSeat: SeatSpec = { cx: 984, bottomY: 766, height: 548 };
          const seat = adaptSeatForAspect(
            baseSeat,
            'right',
            aspect,
            idx,
            state.rightActors.length
          );
          placed.push({
            descriptor: desc,
            puppetId: pid,
            seat,
            useFullBody: false,
            crownFrac: 0.87,
            targetFacing: 'left',
            seed: hashString(`${desc.key}:${pid}`),
            props: [],
          });
        });
      } else {
        const cfg = DIORAMA_CONFIGS[plan.setId];
        const standingSide = plan.staging?.standingSide;
        const canUseFullAll =
          cfg.framing === 'full' &&
          [...state.leftActors, ...state.rightActors].every((desc) => {
            const pid = state.actorPuppetMap.get(desc.key) ?? 'sam';
            return Boolean(manifest.puppets[pid]?.full);
          });
        const heldProps = (key: string, useFull: boolean): PropDef[] =>
          useFull
            ? (state.actorPropIds.get(key) ?? [])
                .map((id) => manifest.props?.[id])
                .filter((p): p is PropDef => Boolean(p))
            : [];
        const withStature = (seat: SeatSpec, pid: LittlePrincePuppetId, useFull: boolean): SeatSpec =>
          useFull ? { ...seat, height: seat.height * (FULL_BODY_STATURE[pid] ?? 1) } : seat;

        state.leftActors.forEach((desc, idx) => {
          const pid = state.actorPuppetMap.get(desc.key) ?? 'sam';
          const pEntry = manifest.puppets[pid];
          const useFull = canUseFullAll && Boolean(pEntry?.full);
          const baseLeft = useFull && cfg.fullLeftSeat ? cfg.fullLeftSeat : cfg.leftSeat;
          const rawSeat =
            !useFull && standingSide === 'left'
              ? {
                  cx: baseLeft.cx,
                  bottomY: baseLeft.bottomY,
                  height: baseLeft.height + 46,
                }
              : baseLeft;
          const seat = withStature(
            adaptSeatForAspect(rawSeat, 'left', aspect, idx, state.leftActors.length),
            pid,
            useFull
          );
          const crownFrac =
            useFull && pEntry?.full
              ? (pEntry.full.footY - pEntry.full.crownY) / pEntry.full.h
              : 0.87;
          placed.push({
            descriptor: desc,
            puppetId: pid,
            seat,
            useFullBody: useFull,
            crownFrac,
            targetFacing: 'right',
            seed: hashString(`${desc.key}:${pid}`),
            props: heldProps(desc.key, useFull),
          });
        });
        state.rightActors.forEach((desc, idx) => {
          const pid = state.actorPuppetMap.get(desc.key) ?? 'emma';
          const pEntry = manifest.puppets[pid];
          const useFull = canUseFullAll && Boolean(pEntry?.full);
          const baseRight = useFull && cfg.fullRightSeat ? cfg.fullRightSeat : cfg.rightSeat;
          const rawSeat =
            !useFull && standingSide === 'right'
              ? {
                  cx: baseRight.cx,
                  bottomY: baseRight.bottomY,
                  height: baseRight.height + 46,
                }
              : baseRight;
          const seat = withStature(
            adaptSeatForAspect(rawSeat, 'right', aspect, idx, state.rightActors.length),
            pid,
            useFull
          );
          const crownFrac =
            useFull && pEntry?.full
              ? (pEntry.full.footY - pEntry.full.crownY) / pEntry.full.h
              : 0.87;
          placed.push({
            descriptor: desc,
            puppetId: pid,
            seat,
            useFullBody: useFull,
            crownFrac,
            targetFacing: 'left',
            seed: hashString(`${desc.key}:${pid}`),
            props: heldProps(desc.key, useFull),
          });
        });
      }

      emitAnchorsIfChanged(placed, cam, cw, ch);

      const audioSync = resolveAudioSync(nowMs);

      ctx.save();
      ctx.fillStyle = '#241d17';
      ctx.fillRect(0, 0, cw, ch);
      ctx.translate(cam.offsetX, cam.offsetY);
      ctx.scale(cam.scale, cam.scale);
      ctx.translate(-STAGE_W * 0.5, -STAGE_H * 0.5);

      if (plan.mode === 'split') {
        drawSplitCallDiorama(
          manifest,
          plan.leftSet,
          plan.rightSet,
          placed,
          t12,
          nowSec,
          audioSync
        );
      } else {
        drawSingleDiorama(
          manifest,
          plan.setId,
          placed,
          t12,
          nowSec,
          audioSync
        );
      }

      ctx.restore();
    };

    resizeCanvas();
    paintFrame(performance.now(), true);

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resizeCanvas();
            paintFrame(performance.now(), true);
          })
        : null;
    ro?.observe(container);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              visible = Boolean(entry?.isIntersecting);
              if (visible) {
                lastPaintedStep = -1;
              }
            },
            { rootMargin: '220px 0px' }
          )
        : null;
    io?.observe(container);

    const tick = (nowMs: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      paintFrame(nowMs, false);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      io?.disconnect();
    };
  }, [ready, assetSignature, onLoadError]);

  return (
    <div
      ref={containerRef}
      className={`pia-stage3d-mount${ready ? ' is-ready' : ''}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="pia-stage3d-canvas" />
    </div>
  );
};

export default LittlePrinceStage;
