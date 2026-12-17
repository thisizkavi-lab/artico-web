import React, { useEffect, useRef, useState } from 'react';
import { getLiveSpeechSync } from '../../../lib/speech';
import type {
  ActorScreenAnchor3D,
  Stage3DActorDescriptor,
  Stage3DWorldProps,
} from '../stage3d/Stage3DWorld';

interface TrackKeyframe24 {
  t: number;
  frame24: number;
  viseme: string;
  jaw: number;
}

interface TurnTimelineSpec {
  shotId: string;
  durationSec: number;
  voiceStartSec: number;
  voiceEndSec: number;
  track24fps: TrackKeyframe24[];
  energy48Hz: number[];
}

interface TilePlacement {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
  dx: number;
  dy: number;
  layer: 'body' | 'head' | 'ambient';
}

interface ActionClipShotSpec {
  kind: 'action_clip';
  camera: string;
  mobileCenterX: number;
  fps: number;
  durationSec: number;
  videoFile: string;
  posterFile: string;
  anchors: Record<string, ActorScreenAnchor3D>;
}

interface DialoguePlateShotSpec {
  kind: 'dialogue_plate';
  camera: string;
  mobileCenterX: number;
  masterFile: string;
  atlasFile: string;
  atlasSize: [number, number];
  anchors: Record<string, ActorScreenAnchor3D>;
  tiles: Record<string, TilePlacement>;
}

type ShotSpec = ActionClipShotSpec | DialoguePlateShotSpec;

interface ShotPackManifest {
  schema: number;
  sceneId: string;
  title: string;
  width: number;
  height: number;
  speakingRoles: string[];
  turns: Record<string, TurnTimelineSpec>;
  shots: Record<string, ShotSpec>;
}

interface LoadedShotAssets {
  posterImg?: HTMLImageElement;
  videoEl?: HTMLVideoElement;
  masterImg?: HTMLImageElement;
  atlasImg?: HTMLImageElement;
}

const STUDIO_BASE = `${import.meta.env?.BASE_URL ?? '/'}little-prince-studio/`;

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

function hashRole(role: string): number {
  let h = 2166136261;
  for (let i = 0; i < role.length; i++) {
    h ^= role.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 1000;
}

function sampleVisemeAtTime(track: TrackKeyframe24[], tSec: number): { viseme: string; jaw: number } {
  if (!track.length || tSec < 0) return { viseme: 'sil', jaw: 0 };
  let lo = 0;
  let hi = track.length - 1;
  let ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (track[mid]!.t <= tSec + 0.008) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  const kf = track[ans]!;
  return { viseme: kf.viseme, jaw: kf.jaw };
}

function sampleEnergyAtTime(energy48: number[], tSec: number): number {
  if (!energy48.length || tSec < 0) return 0;
  const idx = Math.max(0, Math.min(energy48.length - 1, Math.round(tSec * 48)));
  return energy48[idx] ?? 0;
}

/**
 * Evaluates a deterministic stepped stop-motion blink phase ('open' | 'blink_half' | 'blink_closed')
 * from wall-clock time + per-character phase offset so characters stay emotionally alive even when paused.
 */
function sampleBlinkPhase(nowSec: number, role: string): 'open' | 'blink_half' | 'blink_closed' {
  const seed = hashRole(role);
  const period = 3.7 + (seed % 17) * 0.09; // 3.7s .. 5.2s natural blink interval
  const phase = (nowSec + seed * 0.013) % period;
  if (phase < 0.055) return 'blink_half';
  if (phase < 0.135) return 'blink_closed';
  if (phase < 0.185) return 'blink_half';
  return 'open';
}

export const StudioShotPackStage: React.FC<Stage3DWorldProps> = (props) => {
  const { blockId, onReadyChange, onLoadError } = props;
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const latestPropsRef = useRef<Stage3DWorldProps>(props);
  latestPropsRef.current = props;

  const [pack, setPack] = useState<ShotPackManifest | null>(null);
  const assetsRef = useRef<Record<string, LoadedShotAssets>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!blockId) return;
    let cancelled = false;
    setReady(false);
    onReadyChange?.(false);

    const sceneUrl = `${STUDIO_BASE}${blockId}/`;
    const createdVideos: HTMLVideoElement[] = [];

    fetch(`${sceneUrl}shotpack.json`)
      .then((r) => {
        if (!r.ok) throw new Error(`Missing shotpack for ${blockId}`);
        return r.json() as Promise<ShotPackManifest>;
      })
      .then(async (manifest) => {
        const loadedMap: Record<string, LoadedShotAssets> = {};
        const jobs: Promise<void>[] = [];

        for (const [shotId, shot] of Object.entries(manifest.shots)) {
          loadedMap[shotId] = {};
          if (shot.kind === 'action_clip') {
            jobs.push(
              loadImage(`${sceneUrl}${shot.posterFile}`).then((im) => {
                loadedMap[shotId]!.posterImg = im;
              })
            );
            const vid = document.createElement('video');
            vid.src = `${sceneUrl}${shot.videoFile}`;
            vid.muted = true;
            vid.playsInline = true;
            vid.preload = 'auto';
            vid.crossOrigin = 'anonymous';
            vid.load();
            createdVideos.push(vid);
            loadedMap[shotId]!.videoEl = vid;
          } else {
            jobs.push(
              loadImage(`${sceneUrl}${shot.masterFile}`).then((im) => {
                loadedMap[shotId]!.masterImg = im;
              }),
              loadImage(`${sceneUrl}${shot.atlasFile}`).then((im) => {
                loadedMap[shotId]!.atlasImg = im;
              })
            );
          }
        }

        await Promise.all(jobs);
        if (cancelled) return;
        assetsRef.current = loadedMap;
        setPack(manifest);
        setReady(true);
        onReadyChange?.(true);
      })
      .catch(() => {
        if (!cancelled) {
          onReadyChange?.(false);
          onLoadError?.();
        }
      });

    return () => {
      cancelled = true;
      for (const v of createdVideos) {
        try {
          v.pause();
          v.removeAttribute('src');
          v.load();
        } catch {
          // ignore
        }
      }
    };
  }, [blockId]);

  useEffect(() => {
    if (!ready || !pack) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) {
      onLoadError?.();
      return;
    }

    const W = pack.width;
    const H = pack.height;

    let cw = 1;
    let ch = 1;
    let dpr = 1;
    let visible = true;
    let rafId = 0;
    let lastAnchorSig = '';
    let activeVideoEl: HTMLVideoElement | null = null;

    const resizeCanvas = () => {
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
      shot: ShotSpec,
      scale: number,
      offsetX: number,
      offsetY: number,
      isMobilePortrait: boolean,
      allActors: Stage3DActorDescriptor[]
    ) => {
      const cb = latestPropsRef.current.onActorAnchors;
      if (!cb) return;
      const out: Record<string, ActorScreenAnchor3D> = {};
      let sig = '';

      // Pass 1: project every cast actor's 3D head/foot coordinates into the live viewport.
      const projected: Array<{
        desc: Stage3DActorDescriptor;
        headXPct: number;
        headTopYPct: number;
        footXPct: number;
      }> = [];

      for (const desc of allActors) {
        const raw = shot.anchors[desc.who];
        if (!raw) continue;
        const sxHead = (raw.headXPct / 100) * W * scale + offsetX;
        const syHead = (raw.headTopYPct / 100) * H * scale + offsetY;
        const sxFoot = (raw.footXPct / 100) * W * scale + offsetX;

        const headXPct = Math.max(8, Math.min(92, (sxHead / cw) * 100));
        const headTopYPct = Math.max(4, Math.min(86, (syHead / ch) * 100));
        const footXPct = Math.max(10, Math.min(90, (sxFoot / cw) * 100));
        projected.push({ desc, headXPct, headTopYPct, footXPct });
      }

      // Pass 2: solve face-free speech bubble placement so bubbles never cover faces/eyes!
      for (const item of projected) {
        let bubbleXPct: number;
        let bubbleBottomPct: number;
        let bubbleTailXPct: number;

        if (isMobilePortrait) {
          // Mobile portrait places the widescreen cinema frame below a dedicated atmospheric headroom canopy.
          bubbleXPct = Math.max(14, Math.min(86, item.headXPct));
          bubbleBottomPct = Math.max(66, Math.min(73.5, 100 - item.headTopYPct + 2.2));
          bubbleTailXPct = bubbleXPct;
        } else if (item.headTopYPct >= 15.2) {
          // Sufficient vertical headroom directly above speaker's hair crown.
          bubbleXPct = Math.max(14, Math.min(86, item.headXPct));
          bubbleBottomPct = Math.max(62, Math.min(85.2, 100 - item.headTopYPct + 2.4));
          bubbleTailXPct = bubbleXPct;
        } else {
          // Tall standing character or tight medium close-up: place bubble beside face in open negative space!
          // Note CSS `.pia-stage-bubble` uses `left: X%; transform: translateX(-X%)`, spanning ~[0.75*X, 0.75*X + 25]%.
          const tallHeads = projected
            .filter((p) => p.headTopYPct < 21.5)
            .map((p) => {
              const walkPadL = shot.kind === 'action_clip' && p.headXPct > 50 ? 5.5 : 0;
              const walkPadR = shot.kind === 'action_clip' && p.headXPct <= 50 ? 11.5 : 0;
              return [p.headXPct - 8.8 - walkPadL, p.headXPct + 8.8 + walkPadR] as const;
            });

          let bestX = item.headXPct < 50 ? 8 : 92;
          let bestCost = Number.POSITIVE_INFINITY;
          for (let candX = 6; candX <= 94; candX += 1) {
            const bL = 0.74 * candX;
            const bR = bL + 26;
            let overlap = 0;
            for (const [hL, hR] of tallHeads) {
              const ov = Math.max(0, Math.min(bR, hR) - Math.max(bL, hL));
              overlap += ov * 100;
            }
            const distCost = Math.abs(candX - item.headXPct) * 0.35;
            const totalCost = overlap + distCost;
            if (totalCost < bestCost) {
              bestCost = totalCost;
              bestX = candX;
            }
          }

          bubbleXPct = bestX;
          bubbleBottomPct = 76.5;
          bubbleTailXPct =
            bestX < item.headXPct - 10 ? 84 : bestX > item.headXPct + 10 ? 16 : bestX;
        }

        out[item.desc.key] = {
          headXPct: item.headXPct,
          headTopYPct: item.headTopYPct,
          footXPct: item.footXPct,
          bubbleXPct,
          bubbleBottomPct,
          bubbleTailXPct,
        };
        sig += `${item.desc.key}:${item.headXPct.toFixed(1)},${item.headTopYPct.toFixed(1)},${item.footXPct.toFixed(1)},${bubbleXPct.toFixed(1)},${bubbleBottomPct.toFixed(1)}|`;
      }

      if (sig && sig !== lastAnchorSig) {
        lastAnchorSig = sig;
        cb(out);
      }
    };

    const drawTile = (atlasImg: HTMLImageElement, tile: TilePlacement | undefined) => {
      if (!tile) return;
      ctx.drawImage(
        atlasImg,
        tile.sx,
        tile.sy,
        tile.sw,
        tile.sh,
        tile.dx,
        tile.dy,
        tile.sw,
        tile.sh
      );
    };

    const paintFrame = (nowMs: number) => {
      const state = latestPropsRef.current;
      const nowSec = nowMs * 0.001;
      const turnId = state.activeTurnKey.split(':').at(-1) ?? '';
      const firstTurnEntry = Object.entries(pack.turns)[0];
      const turnSpec = pack.turns[turnId] ?? firstTurnEntry?.[1];
      if (!turnSpec) return;

      const shotId = turnSpec.shotId;
      const shot = pack.shots[shotId];
      const shotAssets = assetsRef.current[shotId];
      if (!shot || !shotAssets) return;

      // Resolve exact deterministic playback clock `tSec` for the active turn!
      const liveSync = getLiveSpeechSync(false);
      const isMatchingClip =
        state.isSpeechActive &&
        liveSync.isSpeaking &&
        (!liveSync.recordingId || liveSync.recordingId === turnId);

      let tSec = 0;
      if (isMatchingClip && typeof liveSync.currentTimeSec === 'number') {
        tSec = liveSync.currentTimeSec;
      } else if (state.isSpeechActive && state.turnProgressRef) {
        tSec = state.turnProgressRef.current * turnSpec.durationSec;
      } else if (!state.isSpeechActive && state.turnProgressRef && state.turnProgressRef.current > 0.01 && state.turnProgressRef.current < 0.99) {
        // Paused mid-turn: hold exact paused timestamp!
        tSec = state.turnProgressRef.current * turnSpec.durationSec;
      }

      // Compute responsive viewport:
      // - Desktop / tablet landscape: top-aligned cover preserves 100% of upper studio headroom.
      // - Portrait phone: anchors near-full-width widescreen cinema frame at bottom beneath a seamless
      //   blurred atmospheric ceiling canopy so wide two-shots & entrances aren't chopped and bubbles never hit faces.
      const isMobilePortrait = cw < 640 && cw / ch < 1.35;
      let scale: number;
      let dispW: number;
      let dispH: number;
      let offsetX: number;
      let offsetY: number;

      if (isMobilePortrait) {
        dispH = Math.round(Math.min(ch * 0.70, cw / 1.46));
        scale = dispH / H;
        dispW = W * scale;
        offsetX = (cw - dispW) * shot.mobileCenterX;
        offsetY = ch - dispH;
      } else {
        scale = Math.max(cw / W, ch / H);
        dispW = W * scale;
        dispH = H * scale;
        const centerBiasX = cw / ch < 1.25 ? shot.mobileCenterX : 0.5;
        offsetX = (cw - dispW) * centerBiasX;
        offsetY = dispH > ch ? 0 : (ch - dispH) * 0.5;
      }

      const allActors = [...state.leftActors, ...state.rightActors];
      emitAnchors(shot, scale, offsetX, offsetY, isMobilePortrait, allActors);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#211b16';
      ctx.fillRect(0, 0, cw, ch);

      if (isMobilePortrait && offsetY > 2) {
        const canopySource =
          shot.kind === 'action_clip'
            ? shotAssets.videoEl && shotAssets.videoEl.readyState >= 2 && tSec > 0.02
              ? shotAssets.videoEl
              : shotAssets.posterImg
            : shotAssets.masterImg;
        if (canopySource) {
          ctx.save();
          // Vertically mirror the top strip around y = offsetY so row 0 at the seam is C0-continuous!
          ctx.translate(0, offsetY);
          ctx.scale(1, -1);
          try {
            ctx.filter = 'blur(14px)';
          } catch {
            // ignore on older canvas implementations
          }
          ctx.drawImage(
            canopySource,
            0,
            0,
            W,
            Math.max(16, Math.round(H * 0.22)),
            offsetX - 18,
            -12,
            dispW + 36,
            offsetY + 28
          );
          ctx.restore();
          const grad = ctx.createLinearGradient(0, 0, 0, offsetY + 12);
          grad.addColorStop(0, 'rgba(26, 21, 17, 0.24)');
          grad.addColorStop(0.84, 'rgba(26, 21, 17, 0.06)');
          grad.addColorStop(1, 'rgba(26, 21, 17, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, cw, offsetY + 12);
        }
      }

      ctx.save();
      ctx.translate(offsetX, offsetY);
      ctx.scale(scale, scale);

      if (shot.kind === 'action_clip') {
        const vid = shotAssets.videoEl;
        if (activeVideoEl && activeVideoEl !== vid && !activeVideoEl.paused) {
          activeVideoEl.pause();
        }
        activeVideoEl = vid ?? null;

        if (vid) {
          const targetRate = liveSync.playbackRate && liveSync.playbackRate > 0.2 ? liveSync.playbackRate : 1;
          if (Math.abs(vid.playbackRate - targetRate) > 0.02) {
            vid.playbackRate = targetRate;
          }

          if (state.isSpeechActive) {
            const clampedT = Math.max(0, Math.min(shot.durationSec - 0.02, tSec));
            if (Math.abs(vid.currentTime - clampedT) > 0.085) {
              try {
                vid.currentTime = clampedT;
              } catch {
                // ignore before metadata
              }
            }
            if (vid.paused && vid.readyState >= 2) {
              void vid.play().catch(() => {});
            }
          } else {
            if (!vid.paused) vid.pause();
            const pausedT = Math.max(0, Math.min(shot.durationSec - 0.02, tSec));
            if (vid.readyState >= 1 && Math.abs(vid.currentTime - pausedT) > 0.05) {
              try {
                vid.currentTime = pausedT;
              } catch {
                // ignore
              }
            }
          }

          if (vid.readyState >= 2 && (tSec > 0.02 || !vid.paused)) {
            ctx.drawImage(vid, 0, 0, W, H);
          } else if (shotAssets.posterImg) {
            ctx.drawImage(shotAssets.posterImg, 0, 0, W, H);
          }
        } else if (shotAssets.posterImg) {
          ctx.drawImage(shotAssets.posterImg, 0, 0, W, H);
        }
      } else {
        // Pause any previous action clip video immediately when cutting to a dialogue plate!
        if (activeVideoEl && !activeVideoEl.paused) {
          activeVideoEl.pause();
        }
        activeVideoEl = null;

        const masterImg = shotAssets.masterImg;
        const atlasImg = shotAssets.atlasImg;
        if (masterImg) {
          ctx.drawImage(masterImg, 0, 0, W, H);
        }

        if (atlasImg) {
          // 1. Ambient background extra loops (e.g. Barista working @ 3fps stop-motion cadence)
          const ambStep = Math.floor(nowSec * 2.6) % 4; // 0 = master base, 1..3 = amb tiles
          if (ambStep > 0) {
            for (const key of Object.keys(shot.tiles)) {
              if (key.startsWith('ambient:') && key.endsWith(`:${ambStep}`)) {
                drawTile(atlasImg, shot.tiles[key]);
              }
            }
          }

          // Identify current speaking character role
          const currentSpeakerWho = allActors.find((a) => a.isCurrentSpeaker)?.who ?? '';
          const energy = state.isSpeechActive ? sampleEnergyAtTime(turnSpec.energy48Hz, tSec) : 0;

          // 2. Body Gesture Layer + Orthogonal Head/Viseme/Blink/Listener Layer per speaking character!
          for (const role of pack.speakingRoles) {
            const isSpeaker = state.isSpeechActive && role === currentSpeakerWho;
            let usedBodyGesture = false;

            if (isSpeaker && tSec >= turnSpec.voiceStartSec && tSec <= turnSpec.voiceEndSec + 0.12) {
              // Phrase-driven stepped conversational arm arc (steps cleanly on 3Hz twos/fours, never mechanical sine!)
              const phraseBeat = Math.floor(tSec * 2.8);
              const gLevel = energy > 0.58 && phraseBeat % 3 !== 0 ? 'g2' : energy > 0.24 ? 'g1' : null;
              if (gLevel && shot.tiles[`${role}:body:${gLevel}`]) {
                drawTile(atlasImg, shot.tiles[`${role}:body:${gLevel}`]);
                usedBodyGesture = true;
              }
            }

            if (isSpeaker) {
              // Special prop/clock glance beat on `l15-conv-1` Turn 2 ("It's quarter to three")
              if (
                pack.sceneId === 'l15-conv-1' &&
                turnId === 'l15-c1-t2' &&
                role === 'Sabina' &&
                tSec < 0.72 &&
                shot.tiles['Sabina:glance_clock']
              ) {
                drawTile(atlasImg, shot.tiles['Sabina:glance_clock']);
                continue;
              }

              const { viseme } = sampleVisemeAtTime(turnSpec.track24fps, tSec);
              if (viseme !== 'sil' && shot.tiles[`${role}:vis:${viseme}`]) {
                drawTile(atlasImg, shot.tiles[`${role}:vis:${viseme}`]);
              } else {
                const blink = sampleBlinkPhase(nowSec, role);
                if (blink !== 'open' && shot.tiles[`${role}:${blink}`]) {
                  drawTile(atlasImg, shot.tiles[`${role}:${blink}`]);
                } else if (usedBodyGesture && shot.tiles[`${role}:vis:sil`]) {
                  drawTile(atlasImg, shot.tiles[`${role}:vis:sil`]);
                }
              }
            } else {
              // Active Listener: remains emotionally alive with natural blinks + warm attentive reactions!
              const blink = sampleBlinkPhase(nowSec, role);
              if (blink !== 'open' && shot.tiles[`${role}:${blink}`]) {
                drawTile(atlasImg, shot.tiles[`${role}:${blink}`]);
              } else if (state.isSpeechActive && energy > 0.45 && shot.tiles[`${role}:listen_warm`]) {
                drawTile(atlasImg, shot.tiles[`${role}:listen_warm`]);
              }
            }
          }
        }
      }

      ctx.restore();
    };

    resizeCanvas();
    paintFrame(performance.now());

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            resizeCanvas();
            paintFrame(performance.now());
          })
        : null;
    ro?.observe(container);

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              visible = Boolean(entry?.isIntersecting);
              if (!visible && activeVideoEl && !activeVideoEl.paused) {
                activeVideoEl.pause();
              }
            },
            { rootMargin: '220px 0px' }
          )
        : null;
    io?.observe(container);

    const tick = (nowMs: number) => {
      rafId = window.requestAnimationFrame(tick);
      if (!visible || document.hidden) return;
      paintFrame(nowMs);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (activeVideoEl && !activeVideoEl.paused) {
        activeVideoEl.pause();
      }
      ro?.disconnect();
      io?.disconnect();
    };
  }, [ready, pack]);

  return (
    <div
      ref={containerRef}
      className={`pia-stage3d-mount pia-studio-shotpack${ready ? ' is-ready' : ''}`}
      data-studio-shotpack={pack?.sceneId ?? undefined}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="pia-stage3d-canvas" />
    </div>
  );
};

export default StudioShotPackStage;
