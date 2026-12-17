import React, { useEffect, useRef, useState } from 'react';
import { getLiveSpeechSync } from '../../../lib/speech';
import type { ActorScreenAnchor3D, Stage3DWorldProps } from './Stage3DWorld';
import type { Track } from '../ink/direction';
import { preloadTiming } from '../ink/InkStage';
import {
  RocketboxStoryController,
  type RocketboxStorySceneId,
} from './rocketboxScenes';

export interface RocketboxStoryStageProps extends Stage3DWorldProps {
  sceneId: RocketboxStorySceneId;
  /** When embedded inside Side-by-Side comparison, avoid fighting parent actor label anchors */
  suppressAnchors?: boolean;
}

function parseTurnFromKey(activeTurnKey: string): { turnIndex: number; turnId: string } {
  const rawId = activeTurnKey.includes(':') ? activeTurnKey.split(':').slice(1).join(':') : activeTurnKey;
  const m = rawId.match(/-t(\d+)$/i);
  if (m) {
    return { turnIndex: Math.max(0, Number(m[1]) - 1), turnId: rawId };
  }
  const num = Number(rawId);
  return { turnIndex: Number.isFinite(num) && num >= 0 ? num : 0, turnId: rawId };
}

const RocketboxStoryStage: React.FC<RocketboxStoryStageProps> = ({
  sceneId,
  leftActors,
  rightActors,
  activeSpokenText,
  activeTurnKey,
  isSpeechActive,
  turnProgressRef,
  onActorAnchors,
  onReadyChange,
  onLoadError,
  suppressAnchors = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timingsRef = useRef<Record<string, Track>>({});
  const [loaded, setLoaded] = useState(false);

  const leftSpeaker = leftActors.some((a) => a.isCurrentSpeaker);
  const rightSpeaker = rightActors.some((a) => a.isCurrentSpeaker);
  const activeSpeakerSide: 'left' | 'right' | null = leftSpeaker
    ? 'left'
    : rightSpeaker
      ? 'right'
      : null;

  const { turnIndex, turnId } = parseTurnFromKey(activeTurnKey);

  const liveRef = useRef({
    turnIndex,
    turnId,
    activeSpeakerSide,
    spokenText: activeSpokenText,
    isSpeechActive,
    leftKey: leftActors[0]?.key ?? 'left',
    rightKey: rightActors[0]?.key ?? 'right',
    suppressAnchors,
  });

  liveRef.current = {
    turnIndex,
    turnId,
    activeSpeakerSide,
    spokenText: activeSpokenText,
    isSpeechActive,
    leftKey: leftActors[0]?.key ?? 'left',
    rightKey: rightActors[0]?.key ?? 'right',
    suppressAnchors,
  };

  useEffect(() => {
    let alive = true;
    void preloadTiming(sceneId).then((pack) => {
      if (alive && pack?.turns) {
        timingsRef.current = pack.turns;
      }
    });
    return () => {
      alive = false;
    };
  }, [sceneId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctrl: RocketboxStoryController | null = null;
    try {
      ctrl = new RocketboxStoryController(canvas, sceneId);
    } catch {
      onLoadError?.();
      return;
    }

    let alive = true;
    setLoaded(false);

    const doResize = () => {
      if (!ctrl || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 1 && rect.height > 1) {
        ctrl.resize(rect.width, rect.height);
      }
    };
    doResize();
    const ro = new ResizeObserver(doResize);
    ro.observe(canvas);

    void ctrl
      .load()
      .then(() => {
        if (!alive) return;
        setLoaded(true);
        onReadyChange?.(true);
      })
      .catch(() => {
        if (alive) onLoadError?.();
      });

    const reducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let frameCount = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!ctrl || document.visibilityState === 'hidden') return;
      const cur = liveRef.current;
      const sync = getLiveSpeechSync();
      const progress =
        cur.isSpeechActive && sync && sync.duration > 0.1
          ? Math.max(0, Math.min(1, sync.currentTime / sync.duration))
          : turnProgressRef?.current ?? 0;

      ctrl.render({
        turnIndex: cur.turnIndex,
        activeSpeakerSide: cur.activeSpeakerSide,
        spokenText: cur.spokenText,
        isSpeechActive: cur.isSpeechActive,
        turnProgress: progress,
        track: timingsRef.current[cur.turnId],
        reducedMotion,
      });

      frameCount += 1;
      if (!cur.suppressAnchors && onActorAnchors && frameCount % 15 === 1) {
        const projected = ctrl.projectAnchors();
        const map: Record<string, ActorScreenAnchor3D> = {};
        if (projected.left) {
          map[cur.leftKey] = {
            headXPct: projected.left.footXPct,
            headTopYPct: projected.left.headYPct,
            footXPct: projected.left.footXPct,
          };
        }
        if (projected.right) {
          map[cur.rightKey] = {
            headXPct: projected.right.footXPct,
            headTopYPct: projected.right.headYPct,
            footXPct: projected.right.footXPct,
          };
        }
        if (Object.keys(map).length > 0) {
          onActorAnchors(map);
        }
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      ctrl?.dispose();
    };
  }, [sceneId, turnProgressRef, onActorAnchors, onReadyChange, onLoadError]);

  return (
    <div className="rb-story-stage">
      <canvas ref={canvasRef} className="rb-story-canvas" />
      {!loaded && (
        <div className="rb-story-loading" role="status">
          Loading 3D Rocketbox scene…
        </div>
      )}
    </div>
  );
};

export default RocketboxStoryStage;
