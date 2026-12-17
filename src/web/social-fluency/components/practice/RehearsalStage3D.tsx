import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { ConversationCardBlock, ConversationTurn, SupportLang } from '../../types/course';
import { resolveText } from '../../lib/i18n';
import type { Track } from '../study/ink/direction';
import { preloadTiming } from '../study/ink/InkStage';
import { assignSceneClassmates, detectClassroomMood } from './rehearsalCast';
import { RehearsalClassroomController } from './rehearsalClassroom3d';

export interface RehearsalStage3DProps {
  scene: ConversationCardBlock;
  partner: ConversationTurn;
  turnIndex: number;
  turnId?: string;
  lang: SupportLang;
  speaking: boolean;
  split: boolean;
  audioRef: React.RefObject<HTMLAudioElement | null>;
  stageCanvasRef: React.MutableRefObject<HTMLCanvasElement | null>;
}

const RehearsalStage3D: React.FC<RehearsalStage3DProps> = ({
  scene,
  partner,
  turnIndex,
  turnId,
  lang,
  speaking,
  split,
  audioRef,
  stageCanvasRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<RehearsalClassroomController | null>(null);
  const timingsRef = useRef<Record<string, Track>>({});
  const stateRef = useRef({
    speaking,
    spokenText: partner.spokenText || '',
    turnIndex,
    turnId,
    split,
  });

  stateRef.current = {
    speaking,
    spokenText: partner.spokenText || '',
    turnIndex,
    turnId,
    split,
  };

  const castMap = useMemo(() => assignSceneClassmates(scene), [scene]);
  const classmateId = castMap[partner.who] ?? 'Male_Adult_04';
  const mood = useMemo(() => detectClassroomMood(scene), [scene]);

  const [ready, setReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // Sync ref for RehearsalRecorder composite video capture
  useEffect(() => {
    stageCanvasRef.current = canvasRef.current;
    return () => {
      if (stageCanvasRef.current === canvasRef.current) {
        stageCanvasRef.current = null;
      }
    };
  }, [stageCanvasRef]);

  // Preload optional forced-aligned phoneme track for Lesson 1 & staged scenes
  useEffect(() => {
    let alive = true;
    timingsRef.current = {};
    void preloadTiming(scene.id).then((pack) => {
      if (alive && pack?.turns) {
        timingsRef.current = pack.turns;
      }
    });
    return () => {
      alive = false;
    };
  }, [scene.id]);

  // Initialize Three.js WebGL classroom studio & animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let ctrl: RehearsalClassroomController | null = null;
    try {
      ctrl = new RehearsalClassroomController(canvas);
      controllerRef.current = ctrl;
      setWebglFailed(false);
    } catch {
      setWebglFailed(true);
      return;
    }

    const reducedMotion =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const doResize = () => {
      if (!ctrl || !canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 1 && rect.height > 1) {
        const isNarrow = stateRef.current.split && rect.width / rect.height < 1.15;
        ctrl.resize(rect.width, rect.height, isNarrow);
      }
    };

    doResize();
    const ro = new ResizeObserver(() => doResize());
    ro.observe(canvas);

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!ctrl || document.visibilityState === 'hidden') return;
      const cur = stateRef.current;
      const audioEl = audioRef.current;
      const tAudio = cur.speaking && audioEl ? audioEl.currentTime : 0;
      const audioDuration =
        cur.speaking && audioEl && Number.isFinite(audioEl.duration) && audioEl.duration > 0
          ? audioEl.duration
          : 0;
      const track = cur.turnId ? timingsRef.current[cur.turnId] : undefined;

      ctrl.render({
        speaking: cur.speaking,
        spokenText: cur.spokenText,
        turnIndex: cur.turnIndex,
        tAudio,
        audioDuration,
        track,
        reducedMotion,
      });
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controllerRef.current = null;
      ctrl?.dispose();
    };
  }, [audioRef]);

  // Update classroom lighting & contextual desk prop when scene changes
  useEffect(() => {
    controllerRef.current?.setMood(mood);
  }, [mood]);

  // Reframe portrait lens cleanly when toggling split-screen camera
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctrl = controllerRef.current;
    if (!canvas || !ctrl) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 1 && rect.height > 1) {
      ctrl.resize(rect.width, rect.height, split && rect.width / rect.height < 1.15);
    }
  }, [split]);

  // Load & swap sculpted Pixar classmate GLB (cached in memory after first load!)
  useEffect(() => {
    const ctrl = controllerRef.current;
    if (!ctrl) return;
    let alive = true;
    setReady(false);
    void ctrl
      .setClassmate(classmateId)
      .then(() => {
        if (alive) setReady(true);
      })
      .catch(() => {
        if (alive) setWebglFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [classmateId]);

  return (
    <figure
      className={`sr-stage sr-stage-3d${speaking ? ' speaking' : ''}`}
      role="img"
      aria-label={`${resolveText(scene.title, lang)} · ${partner.who}`}
    >
      <canvas ref={canvasRef} className="sr-stage-canvas" />
      {(!ready || webglFailed) && (
        <div className="sr-stage-fallback" aria-hidden="true">
          <span>{partner.who}</span>
        </div>
      )}
      <figcaption className="sr-partner" lang="en">
        {partner.who}
      </figcaption>
    </figure>
  );
};

export default RehearsalStage3D;
