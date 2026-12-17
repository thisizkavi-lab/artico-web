import React, { useEffect, useRef, useState } from 'react';
import { isPragmaticProtoEnabled } from '../../../lib/pragmaticPrototype';
import { getLiveSpeechSync } from '../../../lib/speech';
import type { ActorScreenAnchor3D, Stage3DWorldProps } from '../stage3d/Stage3DWorld';
import LittlePrinceStage from '../little-prince/LittlePrinceStage';
import StudioShotPackStage from '../little-prince/StudioShotPackStage';
import { evaluateStaging, mouthAt, STAGINGS, type StagingId, type Track } from './direction';
import { getCachedArtForStaging, loadArtForStaging, paint } from './stage';
import { isFreeInkBlock, isProtectedMode } from '../../../../account/accessPolicy.js';

type Props = Stage3DWorldProps & {
  stagingId: StagingId;
  seated?: boolean;
};
type Pack = { turns: Record<string, Track> };

const timingCache = new Map<string, Promise<Pack>>();

async function fetchTimingRaw(blockId: string): Promise<Pack> {
  if (isProtectedMode() && !isFreeInkBlock(blockId)) {
    const gated = await fetch(`/api/artico/content/ink-timing/${encodeURIComponent(blockId)}`, {
      credentials: 'same-origin',
    });
    if (gated.ok) return gated.json();
    throw new Error('Missing timing for ' + blockId);
  }
  const prefix = import.meta.env?.BASE_URL ?? '/';
  if (isPragmaticProtoEnabled()) {
    const protoUrl = `${prefix}ink-stage/timings-proto/${blockId}.json?v=pass2`;
    const protoRes = await fetch(protoUrl);
    if (protoRes.ok) return protoRes.json();
  }
  const localUrl = `${prefix}ink-stage/timings/${blockId}.json`;
  const primary = await fetch(localUrl);
  if (primary.ok) return primary.json();
  const studioFallback = await fetch(`${prefix}little-prince-studio/${blockId}/shotpack.json`);
  if (!studioFallback.ok) throw new Error('Missing timing for ' + blockId);
  return studioFallback.json();
}

export function preloadTiming(blockId: string): Promise<Pack> {
  const cached = timingCache.get(blockId);
  if (cached) return cached;
  const req = fetchTimingRaw(blockId).catch((err) => {
    timingCache.delete(blockId);
    throw err;
  });
  timingCache.set(blockId, req);
  return req;
}

export default function InkStage(props: Props) {
  const { blockId, stagingId, onReadyChange } = props;
  const spec = STAGINGS[stagingId];
  const room = spec.room;
  const latest = useRef(props);
  const canvas = useRef<HTMLCanvasElement>(null);
  const refresh = useRef<() => void>(() => {});
  const [state, setState] = useState<'loading' | 'ready' | 'fallback'>(() =>
    getCachedArtForStaging(stagingId) ? 'ready' : 'loading'
  );

  useEffect(() => {
    latest.current = props;
    refresh.current();
  }, [props]);

  useEffect(() => {
    const el = canvas.current;
    if (!el || !blockId) return;
    const g = el.getContext('2d', { alpha: false });
    if (!g) { setState('fallback'); return; }
    const controller = new AbortController();
    let frame = 0;
    let visible = true;
    let exposure = '';
    let anchors = '';
    let lastTurn = '';
    let t = 0;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scene = el.closest('.pia-scene-world');
    let bubble: Element | null = null;
    let caption = 0;
    let w = 0, h = 0;
    const observer = new ResizeObserver(() => refresh.current());
    const visibility = new IntersectionObserver((entries) => {
      visible = Boolean(entries[entries.length - 1]?.isIntersecting);
      refresh.current();
    });

    // Start timing fetch in parallel, but paint the resting scene IMMEDIATELY once art decodes!
    let pack: Pack = { turns: {} };
    void preloadTiming(blockId)
      .then((loaded) => {
        if (controller.signal.aborted) return;
        pack = loaded;
        exposure = '';
        refresh.current();
      })
      .catch(() => {
        /* resting frame and fallback visemes remain usable even without timing JSON */
      });

    const mountWithArt = (art: Awaited<ReturnType<typeof loadArtForStaging>>) => {
      if (controller.signal.aborted) return;
      function draw() {
        frame = 0;
        if (!visible || document.hidden || !w || !h) return;
        const p = latest.current;
        const id = p.activeTurnKey.split(':').pop()!;
        const line = pack.turns[id];
        if (id !== lastTurn) { lastTurn = id; t = 0; }
        const live = getLiveSpeechSync(false);
        const active = p.isSpeechActive && live.isSpeaking && live.recordingId === id;
        if (active) {
          t = live.currentTimeSec ?? (p.turnProgressRef?.current ?? 0) * (line?.durationSec ?? 3.2);
        }
        const turnNum = Number(id.match(/(\d+)$/)?.[1] ?? id.slice(-1));
        const beat = evaluateStaging(stagingId, turnNum, t, motion.matches);
        const speakerViseme = mouthAt(line, t, active);
        const listenerViseme = active && beat.listenerViseme ? beat.listenerViseme : 'sil';
        const allActors = [...p.leftActors, ...p.rightActors];
        const activeActor = allActors.find(a => a.isCurrentSpeaker);
        const activeWho = activeActor?.who.toLowerCase() ?? '';
        const isTrio = spec.cast.length === 3;
        const left = !isTrio && activeWho
          ? (activeWho === spec.cast[0] ? true : activeWho === spec.cast[1] ? false : p.leftActors.some(a => a.isCurrentSpeaker))
          : p.leftActors.some(a => a.isCurrentSpeaker);
        const mouthL = isTrio ? (activeWho === spec.cast[0] ? speakerViseme : listenerViseme) : (left ? speakerViseme : listenerViseme);
        const mouthM = isTrio ? (activeWho === spec.cast[1] ? speakerViseme : listenerViseme) : 'sil';
        const mouthR = isTrio ? (activeWho === spec.cast[2] ? speakerViseme : listenerViseme) : (left ? listenerViseme : speakerViseme);
        const steam = room === 'lift' || room === 'street' || room === 'street_evening' || room === 'park' || room === 'lobby' || room === 'hallway' || room === 'party' || room === 'market' || room === 'grocery' || room === 'iced' || room === 'dinner' || motion.matches ? 0 : Math.floor(t * 4) % 4;
        // Subtle 8fps 3-phase hand-traced ink boil during active playback (0 when paused or reduced-motion).
        const boil = active && !motion.matches ? (Math.floor(t * 8) % 3) : 0;
        const stamp = [
          id, beat.left, beat.mid ?? '', beat.right, beat.eyesL, beat.eyesM ?? '', beat.eyesR, beat.shot,
          mouthL, mouthM, mouthR, left, activeWho, steam, boil,
          beat.cupLeftHeld ? 1 : 0, beat.cupRightHeld ? 1 : 0,
          beat.bagPlanted ? 1 : 0, beat.glassBumped ? 1 : 0, beat.liftArriving ? 1 : 0,
        ].join('/');
        if (stamp !== exposure) {
          exposure = stamp;
          g!.imageSmoothingEnabled = true;
          g!.imageSmoothingQuality = 'high';
          g!.setTransform(el!.width / w, 0, 0, el!.height / h, 0, 0);
          const layout = paint(g!, art, w, h, room, beat, left, mouthL, mouthR, steam, caption, boil, mouthM, spec.splitCall, turnNum);
          const key = [w, h, beat.shot, Math.round(layout.top), Math.round(layout.left), Math.round(layout.mid ?? -1), Math.round(layout.right), activeWho].join('/');
          if (anchors !== key) {
            anchors = key;
            const next: Record<string, ActorScreenAnchor3D> = {};
            for (const actorInfo of allActors) {
              const who = actorInfo.who.toLowerCase();
              const x = isTrio
                ? (who === spec.cast[0] ? layout.left : who === spec.cast[1] ? (layout.mid ?? layout.left) : layout.right)
                : (who === spec.cast[0] ? layout.left : who === spec.cast[1] ? layout.right : actorInfo.side === 'left' ? layout.left : layout.right);
              next[actorInfo.key] = {
                headXPct: x,
                headTopYPct: layout.top,
                footXPct: x,
                bubbleXPct: x,
                bubbleBottomPct: 100 - layout.top + 3.7,
                bubbleTailXPct: x,
              };
            }
            p.onActorAnchors?.(next);
          }
        }
        if (p.isSpeechActive) frame = requestAnimationFrame(draw);
      }
      function measure() {
        cancelAnimationFrame(frame);
        const next = scene?.querySelector('.pia-stage-bubble') ?? null;
        if (next !== bubble) {
          if (bubble) observer.unobserve(bubble);
          if (next) observer.observe(next);
          bubble = next;
        }
        const height = bubble?.getBoundingClientRect().height ?? 0;
        const dpr = Math.min(devicePixelRatio || 1, 2.5);
        const width = el!.clientWidth, heightPx = el!.clientHeight;
        const px = Math.round(width * dpr), py = Math.round(heightPx * dpr);
        if (el!.width !== px || el!.height !== py || height !== caption || w !== width || h !== heightPx) {
          w = width; h = heightPx; caption = height;
          el!.width = px; el!.height = py;
          exposure = '';
        }
        draw();
      }
      refresh.current = measure;
      observer.observe(el);
      visibility.observe(el);
      motion.addEventListener('change', measure);
      document.addEventListener('visibilitychange', measure);
      measure();
      setState('ready');
      onReadyChange?.(true);
    };

    const syncArt = getCachedArtForStaging(stagingId);
    if (syncArt) {
      mountWithArt(syncArt);
    } else {
      loadArtForStaging(stagingId)
        .then(mountWithArt)
        .catch(() => {
          if (!controller.signal.aborted) setState('fallback');
        });
    }
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', refresh.current);
      document.removeEventListener('visibilitychange', refresh.current);
      observer.disconnect();
      visibility.disconnect();
      refresh.current = () => {};
      onReadyChange?.(false);
    };
  }, [blockId, stagingId, room, onReadyChange]);

  if (state === 'fallback') {
    return (blockId === 'l1-conv-1' || blockId === 'l1-conv-2')
      ? <StudioShotPackStage {...props} />
      : <LittlePrinceStage {...props} />;
  }
  return (
    <div
      className={'pia-stage3d-mount' + (state === 'ready' ? ' is-ready' : '')}
      data-ink-stage={room}
      data-ink-staging={stagingId}
    >
      <canvas className="pia-stage3d-canvas" ref={canvas} aria-hidden="true" />
    </div>
  );
}
