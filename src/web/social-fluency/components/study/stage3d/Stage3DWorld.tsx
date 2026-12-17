import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { AvatarKey } from '../../../types/course';
import { getLiveSpeechSync } from '../../../lib/speech';
import type { BackdropTheme, CharacterPose } from '../StageCharacters';
import {
  castForScene,
  createCastActor3D,
  type InstantiatedActor3D,
} from './castRegistry';
import {
  populateEnvironment3D,
  resolveStageDirectorPlan,
  type ActorSlot3D,
} from './environments3d';
import { stage3DRenderHub } from './renderHub';
import { SCENE_DIRECTIONS, sceneActorCue, sceneWardrobe, sceneFootwear } from './sceneDirection';
import {
  buildVisemeTimeline,
  OCULUS_VISEME_KEYS,
  sampleVisemeWeights,
  type OculusViseme,
} from './lipsyncEn';
export interface Stage3DActorDescriptor {
  key: string;
  who: string;
  avatar?: AvatarKey;
  speakerIndex: number;
  side: 'left' | 'right';
  pose: CharacterPose;
  isCurrentSpeaker: boolean;
}

export interface ActorScreenAnchor3D {
  /** Horizontal head center in [0..100]% of stage container width */
  headXPct: number;
  /** Top of head/crown in [0..100]% from top of stage container */
  headTopYPct: number;
  /** Horizontal foot/body center in [0..100]% of stage container width */
  footXPct: number;
  /** Optional safe horizontal bubble position [0..100]% to clear tall standing faces */
  bubbleXPct?: number;
  /** Optional safe bubble bottom inset [0..100]% from bottom of stage container */
  bubbleBottomPct?: number;
  /** Optional horizontal tail position [12..88]% within bubble when shifted beside a tall face */
  bubbleTailXPct?: number;
}

export interface Stage3DWorldProps {
  blockId?: string;
  backdropTheme: BackdropTheme;
  titleText: string;
  settingText: string;
  leftActors: Stage3DActorDescriptor[];
  rightActors: Stage3DActorDescriptor[];
  activeSpokenText: string;
  activeTurnKey: string;
  isSpeechActive: boolean;
  /** Optional normalized [0..1] progress fallback */
  turnProgressRef?: { current: number };
  /** Optional separate media clock for IELTS recordings, never reads Social Fluency's audio. */
  externalAudioClock?: { current: { element: HTMLAudioElement | null; start: number; end: number } | null };
  cameraView?: 'wide' | 'examiner' | 'candidate' | 'over-examiner' | 'over-candidate' | 'desk';
  prepPhase?: 'ready' | 'preparing' | 'prepared' | 'speaking' | 'finished';
  onActorAnchors?: (anchors: Record<string, ActorScreenAnchor3D>) => void;
  onReadyChange?: (ready: boolean) => void;
  onLoadError?: () => void;
}

interface ManagedActorRuntime {
  descriptorKey: string;
  who: string;
  side: 'left' | 'right';
  slot: ActorSlot3D;
  instance: InstantiatedActor3D;
  crownWorldY: number;
  phaseOffset: number;
  nextBlinkAt: number;
  blinkStartAt: number;
  currentVisemes: Record<OculusViseme, number>;
  currentJaw: number;
  currentSmile: number;
  currentBrowUp: number;
  gestureWeight: number;
  headYawOffset: number;
  headPitchOffset: number;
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

function setMorphByName(
  meshes: THREE.Mesh[],
  targetName: string,
  value: number
): void {
  for (let i = 0; i < meshes.length; i++) {
    const m = meshes[i]!;
    const dict = m.morphTargetDictionary;
    const infl = m.morphTargetInfluences;
    if (!dict || !infl) continue;
    const idx = dict[targetName];
    if (idx !== undefined) {
      infl[idx] = value;
    }
  }
}

const _projHead = new THREE.Vector3();
const _projFoot = new THREE.Vector3();

export const Stage3DWorld: React.FC<Stage3DWorldProps> = ({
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
  prepPhase,
  onActorAnchors,
  onReadyChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  // Kept in refs so scrolling offscreen pauses GPU frames at 0fps WITHOUT tearing down the scene
  const isVisibleRef = useRef(typeof IntersectionObserver === 'undefined');
  const stageIdRef = useRef<number | null>(null);
  const boostUntilMsRef = useRef(0);

  const leftFirstWho = leftActors[0]?.who ?? '';
  const rightFirstWho = rightActors[0]?.who ?? '';

  const plan = useMemo(
    () =>
      resolveStageDirectorPlan(
        backdropTheme,
        titleText,
        settingText,
        leftActors.length,
        rightActors.length,
        leftFirstWho,
        rightFirstWho,
        blockId
      ),
    [
      backdropTheme,
      titleText,
      settingText,
      leftActors.length,
      rightActors.length,
      leftFirstWho,
      rightFirstWho,
      blockId,
    ]
  );

  const visemeTimeline = useMemo(
    () => buildVisemeTimeline(activeSpokenText),
    [activeSpokenText]
  );

  const onAnchorsRef = useRef(onActorAnchors);
  onAnchorsRef.current = onActorAnchors;

  // Live reactive state refs read inside the shared render hub without recreating the WebGL scene
  const liveStateRef = useRef({
    leftActors,
    rightActors,
    visemeTimeline,
    activeTurnKey,
    isSpeechActive,
    turnProgressRef,
    externalAudioClock,
    cameraView,
    prepPhase,
    speechStartedAtSec: 0,
    lastSpeechActive: false,
    lastTurnKey: '',
  });

  useEffect(() => {
    const st = liveStateRef.current;
    const nowMs = typeof performance !== 'undefined' ? performance.now() : 0;
    const nowSec = nowMs / 1000;
    const turnOrSpeechChanged =
      isSpeechActive !== st.lastSpeechActive ||
      activeTurnKey !== st.lastTurnKey || cameraView !== st.cameraView || prepPhase !== st.prepPhase;
    if (
      (isSpeechActive && !st.lastSpeechActive) ||
      activeTurnKey !== st.lastTurnKey
    ) {
      st.speechStartedAtSec = nowSec;
    }
    st.leftActors = leftActors;
    st.rightActors = rightActors;
    st.visemeTimeline = visemeTimeline;
    st.activeTurnKey = activeTurnKey;
    st.isSpeechActive = isSpeechActive;
    st.turnProgressRef = turnProgressRef;
    st.externalAudioClock = externalAudioClock;
    st.cameraView = cameraView;
    st.prepPhase = prepPhase;
    st.lastSpeechActive = isSpeechActive;
    st.lastTurnKey = activeTurnKey;

    if (turnOrSpeechChanged && stageIdRef.current !== null) {
      boostUntilMsRef.current = nowMs + (cameraView ? 1100 : 550);
      stage3DRenderHub.markDirty(stageIdRef.current);
    }
  }, [
    leftActors,
    rightActors,
    visemeTimeline,
    activeTurnKey,
    isSpeechActive,
    turnProgressRef,
    externalAudioClock,
    cameraView,
    prepPhase,
  ]);

  // Pause off-screen stages at 0fps while keeping their scene & avatars warm in memory
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const wasVisible = isVisibleRef.current;
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !wasVisible && stageIdRef.current !== null) {
          stage3DRenderHub.markDirty(stageIdRef.current);
        }
      },
      { root: el.closest('main') }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const castSignature = useMemo(() => {
    const lSig = leftActors
      .map((a) => `${a.key}:${a.avatar ?? ''}:${a.who}:${a.speakerIndex}`)
      .join('|');
    const rSig = rightActors
      .map((a) => `${a.key}:${a.avatar ?? ''}:${a.who}:${a.speakerIndex}`)
      .join('|');
    return `${blockId ?? ''}::${plan.envTheme}::${plan.blocking}::${plan.storySignature}::L[${lSig}]::R[${rSig}]`;
  }, [
    blockId,
    plan.envTheme,
    plan.blocking,
    plan.storySignature,
    leftActors,
    rightActors,
  ]);

  useEffect(() => {
    const host = containerRef.current;
    if (!host || typeof window === 'undefined') return;

    let cancelled = false;
    setIsReady(false);
    onReadyChange?.(false);

    const hub = stage3DRenderHub.ensureRenderer();
    if (!hub) {
      setWebglFailed(true);
      return;
    }

    const canvas = document.createElement('canvas');
    canvas.className = 'pia-stage3d-canvas';
    const ctx2d = canvas.getContext('2d', { alpha: false });
    if (!ctx2d) {
      setWebglFailed(true);
      return;
    }
    host.innerHTML = '';
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(plan.skyColor);
    scene.fog = new THREE.Fog(plan.skyColor, 13.0, 30.0);

    // Reuse the singleton pre-baked RoomEnvironment PMREM cubemap (0ms per stage!)
    scene.environment = hub.envTexture;
    const isNightEnv =
      plan.envTheme === 'evening-bistro-street' ||
      plan.envTheme === 'party-gathering' ||
      plan.envTheme === 'halloween-evening' ||
      plan.envTheme === 'concert-venue' ||
      plan.envTheme === 'cinema-theater' ||
      plan.envTheme === 'restaurant-dining';
    scene.environmentIntensity = isNightEnv ? 0.46 : 0.56;

    const environment = populateEnvironment3D(scene, plan);
    const examCard = environment.getObjectByName('ielts-cue-card');
    const roadside = environment.getObjectByName('moving-roadside');
    const trunk = environment.getObjectByName('sedan-trunk');
    const valve = environment.getObjectByName('turnable-shut-off-valve');
    const puddle = environment.getObjectByName('leak-puddle');
    const deliveredPanini = environment.getObjectByName('delivered-panini');
    const tipTablet = environment.getObjectByName('tip-tablet-pivot');

    // Bake the fixed set transforms once. Keep the authored moving props and
    // their descendants live, including the roadside's individual children.
    environment.updateMatrixWorld(true);
    environment.traverse(obj => {
      obj.matrixAutoUpdate = obj.matrixWorldAutoUpdate = false;
      if (obj instanceof THREE.DirectionalLight && obj.castShadow) {
        obj.shadow.mapSize.setScalar(stage3DRenderHub.shadowSize);
      }
    });
    for (const prop of [roadside, trunk, valve, puddle, deliveredPanini, tipTablet]) {
      prop?.traverse(obj => {
        obj.matrixAutoUpdate = obj.matrixWorldAutoUpdate = true;
      });
    }
    const reduceMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const camera = new THREE.PerspectiveCamera(plan.fov, 16 / 9, 0.1, 24);
    const examLook = new THREE.Vector3(...plan.cameraTarget);
    const shotPos = new THREE.Vector3();
    const shotLook = new THREE.Vector3();
    const runtimeActors: ManagedActorRuntime[] = [];
    const stageSize = { width: 720, height: 448 };
    let lastAnchorsSig = '';

    const emitProjectedAnchors = () => {
      if (runtimeActors.length === 0 || !onAnchorsRef.current) return;
      camera.updateMatrixWorld(true);
      const nextAnchors: Record<string, ActorScreenAnchor3D> = {};
      let sig = '';

      for (const actor of runtimeActors) {
        actor.instance.group.updateMatrixWorld(true);
        actor.instance.head.getWorldPosition(_projHead);
        _projHead.y = actor.crownWorldY + 0.025;
        _projHead.project(camera);

        _projFoot.set(actor.slot.x, 0.04, actor.slot.z);
        _projFoot.project(camera);

        const headXPct = Math.round(
          Math.min(92, Math.max(8, (_projHead.x * 0.5 + 0.5) * 100)) * 10
        ) / 10;
        const headTopYPct = Math.round(
          Math.min(65, Math.max(10, (0.5 - _projHead.y * 0.5) * 100)) * 10
        ) / 10;
        const footXPct = Math.round(
          Math.min(92, Math.max(8, (_projFoot.x * 0.5 + 0.5) * 100)) * 10
        ) / 10;

        nextAnchors[actor.descriptorKey] = {
          headXPct,
          headTopYPct,
          footXPct,
        };
        sig += `${actor.descriptorKey}:${headXPct},${headTopYPct},${footXPct}|`;
      }

      if (sig !== lastAnchorsSig) {
        lastAnchorsSig = sig;
        onAnchorsRef.current(nextAnchors);
      }
    };

    const updateCameraSize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.max(280, Math.round(rect.width || 720));
      const h = Math.max(280, Math.round(rect.height || 448));
      stageSize.width = w;
      stageSize.height = h;
      const aspect = w / h;
      camera.aspect = aspect;
      // Leave room under standing actors for the name labels, including the
      // person closest to the lens in a three-person conversation.
      const narrowPullback = aspect < 1.35 ? (1.35 - aspect) * 1.55 : 0;
      const standing = [...plan.leftSlots, ...plan.rightSlots].some(
        slot => slot.poseKind.startsWith('standing')
      );
      const clearance = standing ? Math.max(0.5 - narrowPullback, 0) : 0;
      camera.position.set(
        plan.cameraPos[0],
        plan.cameraPos[1],
        plan.cameraPos[2] + narrowPullback + clearance
      );
      camera.lookAt(
        plan.cameraTarget[0],
        plan.cameraTarget[1] - (standing ? 0.06 : 0),
        plan.cameraTarget[2]
      );
      camera.updateProjectionMatrix();
      emitProjectedAnchors();
      if (stageIdRef.current !== null) {
        stage3DRenderHub.markDirty(stageIdRef.current);
      }
    };
    updateCameraSize();

    const resizeObs =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => updateCameraSize())
        : null;
    resizeObs?.observe(host);

    const sampledVisemes = makeEmptyVisemeMap();
    const mountTimeSec = performance.now() / 1000;

    const setupCast = async () => {
      const specsToLoad: Array<{
        desc: Stage3DActorDescriptor;
        slot: ActorSlot3D;
        idx: number;
      }> = [];

      liveStateRef.current.leftActors.forEach((desc, i) => {
        const slot = plan.leftSlots[i] ?? plan.leftSlots[0]!;
        specsToLoad.push({ desc, slot, idx: i });
      });
      liveStateRef.current.rightActors.forEach((desc, i) => {
        const slot = plan.rightSlots[i] ?? plan.rightSlots[0]!;
        specsToLoad.push({ desc, slot, idx: i + 2 });
      });

      const roles = castForScene(specsToLoad.map(({ desc }) => desc));
      const loaded = await Promise.all(
        specsToLoad.map(async ({ desc, slot, idx }, index) => {
          const phaseOffset = idx * 1.73 + 0.4;
          const instance = await createCastActor3D(
            roles[index]!, slot.poseKind, phaseOffset, sceneWardrobe(blockId, desc.who), sceneFootwear(blockId, desc.who)
          );
          instance.group.position.set(slot.x, 0, slot.z);
          instance.group.rotation.y = slot.rotY;

          return {
            descriptorKey: desc.key,
            who: desc.who,
            side: desc.side,
            slot,
            instance,
            crownWorldY: instance.crownWorldY,
            phaseOffset,
            nextBlinkAt: mountTimeSec + 1.1 + idx * 1.35,
            blinkStartAt: -10,
            currentVisemes: makeEmptyVisemeMap(),
            currentJaw: 0,
            currentSmile: 0.14,
            currentBrowUp: 0,
            gestureWeight: 0,
            headYawOffset:
              plan.blocking === 'split-call'
                ? 0
                : desc.side === 'left'
                  ? 0.15
                  : -0.15,
            headPitchOffset: 0,
          } satisfies ManagedActorRuntime;
        })
      );

      if (cancelled) return;

      for (const actor of loaded) {
        scene.add(actor.instance.group);
        runtimeActors.push(actor);
      }

      // Compile before revealing the first frame of the conversation.
      if (hub.renderer.extensions.has('KHR_parallel_shader_compile')) {
        await hub.renderer.compileAsync(scene, camera);
        if (cancelled) return;
      }

      emitProjectedAnchors();

      const registeredId = stage3DRenderHub.register({
        targetCanvas: canvas,
        ctx2d,
        scene,
        camera,
        getSize: () => stageSize,
        isVisible: () => isVisibleRef.current,
        isAnimating: (nowMs) =>
          liveStateRef.current.isSpeechActive ||
          (!reduceMotion && nowMs < boostUntilMsRef.current),
        animate: animateFrame,
        onRenderError: () => {
          if (cancelled) return;
          onReadyChange?.(false);
          setWebglFailed(true);
        },
        onFirstFrame: () => {
          if (cancelled) return;
          setIsReady(true);
          onReadyChange?.(true);
        },
      });
      stageIdRef.current = registeredId;
    };

    const animateFrame = (nowSec: number, dt: number, settled: boolean) => {
      const st = liveStateRef.current;
      const allDescs = [...st.leftActors, ...st.rightActors];
      const dampLipOpen = settled ? 1 : 1 - Math.exp(-24 * dt);
      const dampLipClose = settled ? 1 : 1 - Math.exp(-28 * dt);
      const dampMed = settled ? 1 : 1 - Math.exp(-7.5 * dt);
      const dampSlow = settled ? 1 : 1 - Math.exp(-4.2 * dt);

      // Read the playback position directly, even when the GPU skips frames.
      const external = st.externalAudioClock?.current;
      const media = external?.element;
      const externalActive = Boolean(media && external && !media.paused && !media.ended && media.currentTime >= external.start && media.currentTime < external.end);
      const liveSync = getLiveSpeechSync(st.isSpeechActive && !st.externalAudioClock);
      const actuallySpeaking = st.externalAudioClock ? externalActive : st.isSpeechActive && liveSync.isSpeaking;
      const fallbackProgress = st.turnProgressRef?.current;

      let speechU = -1;
      if (actuallySpeaking) {
        if (external && media && external.end > external.start) {
          speechU = Math.max(0, Math.min(1, (media.currentTime - external.start) / (external.end - external.start)));
        } else if (
          typeof liveSync.progress === 'number' &&
          Number.isFinite(liveSync.progress)
        ) {
          speechU = Math.min(1, Math.max(0, liveSync.progress));
        } else if (
          typeof fallbackProgress === 'number' &&
          Number.isFinite(fallbackProgress) &&
          fallbackProgress > 0
        ) {
          speechU = Math.min(1, Math.max(0, fallbackProgress));
        } else {
          const elapsed = Math.max(0, nowSec - st.speechStartedAtSec);
          const dur = st.visemeTimeline.estimatedDurationSec;
          speechU = Math.min(1, elapsed / Math.max(0.4, dur));
        }
      }

      let rawJaw =
        actuallySpeaking && speechU >= 0
          ? sampleVisemeWeights(st.visemeTimeline, speechU, sampledVisemes)
          : 0;

      // Modulate visemes & jaw openness by real Web Audio RMS waveform energy when available
      // so breath pauses and leading/trailing clip silence close the mouth immediately
      let energyGate = 1;
      if (actuallySpeaking && !st.externalAudioClock && typeof liveSync.energy === 'number') {
        energyGate =
          liveSync.energy < 0.015
            ? 0.05
            : Math.min(1.16, 0.38 + liveSync.energy * 0.82);
        rawJaw *= energyGate;
      }

      if (roadside && !reduceMotion) {
        const travel = Math.max(0, nowSec - mountTimeSec) * .68;
        roadside.children.forEach((object, i) => { object.position.x = ((i * 1.55 + travel) % 10.85) - 5.425; });
      }
      // These actions occur on the specific line where the story says they do.
      const fourthLine = st.activeTurnKey.endsWith('-t4');
      if (deliveredPanini) deliveredPanini.visible = fourthLine;
      if (tipTablet) {
        const towardGuest = /-t[34]$/.test(st.activeTurnKey);
        const angle = towardGuest ? 0 : Math.PI;
        tipTablet.rotation.y += (angle-tipTablet.rotation.y)*(reduceMotion?1:dampMed);
      }
      if (trunk && blockId==='l62-conv-1') {
        const angle = fourthLine ? .92 : 0;
        trunk.rotation.z += (angle-trunk.rotation.z)*(reduceMotion?1:dampMed);
      }
      if (valve && puddle && blockId==='l59-conv-1') {
        const targetAngle = fourthLine ? -Math.PI/2 : 0;
        valve.rotation.z += (targetAngle-valve.rotation.z)*(reduceMotion?1:dampMed);
        // Existing water does not disappear; only a slight reduction in the
        // visible pooling extent marks that the active leak has slowed.
        const targetX = fourthLine ? .20 : .24;
        puddle.scale.x += (targetX-puddle.scale.x)*(reduceMotion?1:dampSlow);
      }
      // Optional IELTS camera shots. Existing Social Fluency camera behavior is unchanged.
      if (st.cameraView) {
        const pull = Math.max(0, 1.25 - camera.aspect) * 1.2;
        const shot = st.cameraView;
        if (shot === 'examiner' || shot === 'candidate') {
          const x = shot === 'examiner' ? -.62 : .62;
          shotPos.set(x * .45, 1.24, 1.95 + pull); shotLook.set(x, 1.08, -.03);
        } else if (shot === 'over-examiner' || shot === 'over-candidate') {
          const sign = shot === 'over-examiner' ? -1 : 1;
          shotPos.set(sign * 1.18, 1.31, 1.72 + pull); shotLook.set(-sign * .62, 1.05, -.03);
        } else if (shot === 'desk') {
          shotPos.set(.12, 1.9, 1.45 + pull); shotLook.set(.04, .74, .04);
        } else {
          shotPos.set(0, plan.cameraPos[1], plan.cameraPos[2] + pull); shotLook.set(...plan.cameraTarget);
        }
        const blend = reduceMotion || settled ? 1 : 1 - Math.exp(-5.5 * dt);
        camera.position.lerp(shotPos, blend); examLook.lerp(shotLook, blend); camera.lookAt(examLook);
        if (examCard) {
          const given = st.prepPhase && st.prepPhase !== 'ready';
          examCard.position.x += ((given ? .20 : -.23) - examCard.position.x) * blend;
        }
      } else camera.position.x = plan.cameraPos[0] + Math.sin(nowSec * 0.35) * 0.01;

      for (let i = 0; i < runtimeActors.length; i++) {
        const actor = runtimeActors[i]!;
        const desc = allDescs.find((d) => d.key === actor.descriptorKey);
        const isCurrentSpeaker = Boolean(desc?.isCurrentSpeaker);
        const isSpeakingNow = isCurrentSpeaker && actuallySpeaking;
        const isThinkingNow = isCurrentSpeaker && desc?.pose === 'thinking';
        const isListeningToSpeech = !isCurrentSpeaker && actuallySpeaking;

        const { morphMeshes } = actor.instance;
        const t = nowSec + actor.phaseOffset;

        // 2. Eye contact & conversational head tracking tailored to the blocking formation
        const inwardSign = actor.side === 'left' ? 1 : -1;
        const isSplitCall = plan.blocking === 'split-call' || plan.setKind === 'car-ride' || plan.setKind === 'plane-row';
        const isAsymmetricHeight =
          plan.blocking === 'desk-dropby' ||
          plan.blocking === 'table-dropby' ||
          plan.blocking === 'table-service';
        const isActorSeated =
          actor.slot.poseKind !== 'standing' &&
          actor.slot.poseKind !== 'standing-open';

        // Standing visitor looks gently down toward seated partner; seated partner looks up
        const heightPitchBias = isAsymmetricHeight
          ? isActorSeated
            ? -0.075
            : 0.065
          : 0;

        let targetYaw = isSplitCall
          ? inwardSign * 0.03
          : plan.blocking === 'service-counter'
            ? inwardSign * 0.12
            : inwardSign * 0.16;
        let targetPitch = -0.012 + heightPitchBias;
        let headRoll = 0;

        if (isSpeakingNow) {
          targetYaw = isSplitCall
            ? inwardSign * 0.03 + Math.sin(t * 1.9) * 0.035
            : inwardSign * (0.14 + Math.sin(t * 1.9) * 0.04);
          targetPitch =
            -0.016 +
            heightPitchBias +
            Math.sin(t * 4.1) * 0.026 -
            actor.currentJaw * 0.05;
          headRoll = Math.sin(t * 2.1) * 0.024;
        } else if (isThinkingNow) {
          targetYaw = isSplitCall ? 0 : inwardSign * 0.05;
          targetPitch = st.prepPhase === 'preparing' && actor.side === 'right' ? -.28 : -0.05 + heightPitchBias * 0.5;
          headRoll = inwardSign * 0.05;
        } else if (isListeningToSpeech) {
          targetYaw = isSplitCall ? inwardSign * 0.02 : inwardSign * 0.19;
          const nodCycle = t % 3.1;
          const nodWave =
            nodCycle < 0.75
              ? Math.sin((nodCycle / 0.75) * Math.PI * 2) * 0.044
              : 0;
          targetPitch = -0.008 + heightPitchBias + nodWave;
          headRoll = -inwardSign * 0.018;
        }

        const cue = sceneActorCue(blockId, st.activeTurnKey, actor.who);
        // Apply authored object-directed gaze even on manually selected, paused lines.
        if (cue?.pitch !== undefined) targetPitch = cue.pitch;
        if (cue?.roll !== undefined) headRoll = cue.roll;
        actor.headYawOffset += (targetYaw - actor.headYawOffset) * dampSlow;
        actor.headPitchOffset +=
          (targetPitch - actor.headPitchOffset) * dampMed;

        // Subtle eye-gaze morphs toward conversation partner (camera-centered for split calls)
        const lookHoriz = isSplitCall
          ? 0.02
          : Math.min(0.28, Math.abs(actor.headYawOffset) * 1.05);
        if (actor.side === 'left') {
          setMorphByName(morphMeshes, 'eyeLookInLeft', lookHoriz);
          setMorphByName(morphMeshes, 'eyeLookOutRight', lookHoriz);
        } else {
          setMorphByName(morphMeshes, 'eyeLookOutLeft', lookHoriz);
          setMorphByName(morphMeshes, 'eyeLookInRight', lookHoriz);
        }

        const targetGesture = isSpeakingNow ? (cue?.gesture ?? 1) : isThinkingNow ? 0.15 : 0;
        actor.gestureWeight += (targetGesture - actor.gestureWeight) * dampMed;
        actor.instance.animate(
          dt, actor.gestureWeight, actor.headYawOffset, actor.headPitchOffset, headRoll
        );

        // 4. Crisp 15-Viseme Lip-Sync + Jaw Open + Warm Conversational Expressions
        for (let vIdx = 0; vIdx < OCULUS_VISEME_KEYS.length; vIdx++) {
          const vk = OCULUS_VISEME_KEYS[vIdx]!;
          const targetV = isSpeakingNow ? sampledVisemes[vk] * energyGate : 0;
          const damp =
            targetV >= actor.currentVisemes[vk] ? dampLipOpen : dampLipClose;
          const nextV =
            actor.currentVisemes[vk] +
            (targetV - actor.currentVisemes[vk]) * damp;
          actor.currentVisemes[vk] = nextV < 0.002 ? 0 : nextV;
          setMorphByName(morphMeshes, `viseme_${vk}`, actor.currentVisemes[vk]);
        }

        const targetJaw = isSpeakingNow ? rawJaw : 0;
        const jawDamp =
          targetJaw >= actor.currentJaw ? dampLipOpen : dampLipClose;
        actor.currentJaw += (targetJaw - actor.currentJaw) * jawDamp;
        const cleanJaw = actor.currentJaw < 0.002 ? 0 : actor.currentJaw;
        setMorphByName(morphMeshes, 'jawOpen', cleanJaw * 0.6);

        const targetSmile = cue?.smile ?? (isSpeakingNow
          ? 0.14
          : isListeningToSpeech
            ? 0.19
            : 0.15);
        actor.currentSmile += (targetSmile - actor.currentSmile) * dampSlow;
        setMorphByName(morphMeshes, 'mouthSmileLeft', actor.currentSmile);
        setMorphByName(morphMeshes, 'mouthSmileRight', actor.currentSmile);

        const targetBrow = cue?.brow ?? (isSpeakingNow
          ? 0.1 + cleanJaw * 0.24
          : isThinkingNow
            ? 0.22
            : isListeningToSpeech
              ? 0.08
              : 0.04);
        actor.currentBrowUp += (targetBrow - actor.currentBrowUp) * dampMed;
        setMorphByName(morphMeshes, 'browInnerUp', actor.currentBrowUp);

        // 5. Natural periodic eye blinks
        if (!settled && nowSec >= actor.nextBlinkAt) {
          actor.blinkStartAt = nowSec;
          actor.nextBlinkAt =
            nowSec + 2.7 + ((i * 1.37 + nowSec * 0.7) % 2.9);
        }
        const blinkElapsed = nowSec - actor.blinkStartAt;
        let blinkVal = 0;
        if (!settled && blinkElapsed >= 0 && blinkElapsed < 0.15) {
          blinkVal = Math.sin((blinkElapsed / 0.15) * Math.PI);
        }
        setMorphByName(morphMeshes, 'eyeBlinkLeft', blinkVal);
        setMorphByName(morphMeshes, 'eyeBlinkRight', blinkVal);
      }
    };

    setupCast().catch((err) => {
      if (!cancelled) {
        console.error('Stage3DWorld failed to load 3D cast:', err);
        setWebglFailed(true);
      }
    });

    return () => {
      cancelled = true;
      if (stageIdRef.current !== null) {
        stage3DRenderHub.unregister(stageIdRef.current);
        stageIdRef.current = null;
      }
      resizeObs?.disconnect();
      runtimeActors.length = 0;

      // Pooled-safe disposal: never dispose shared GLB geometries, cached avatar materials,
      // or geoMatPool buffers shared across scenes
      scene.traverse((obj) => {
        if (obj instanceof THREE.DirectionalLight) obj.shadow.dispose();
        const m = obj as THREE.Mesh;
        if (!m.isMesh) return;
        if ((m as THREE.SkinnedMesh).isSkinnedMesh) (m as THREE.SkinnedMesh).skeleton.dispose();
        if (m.geometry && !m.geometry.userData?.isPooled) {
          m.geometry.dispose();
        }
        if (Array.isArray(m.material)) {
          m.material.forEach((mat) => {
            if (mat && !mat.userData?.isPooled) mat.dispose();
          });
        } else if (m.material && !m.material.userData?.isPooled) {
          m.material.dispose();
        }
      });
      host.innerHTML = '';
    };
  }, [castSignature, plan, onReadyChange]);

  if (webglFailed) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={`pia-stage3d-mount${isReady ? ' is-ready' : ''}`}
      data-blocking={plan.blocking}
      data-env-theme={plan.envTheme}
      data-directed={blockId && SCENE_DIRECTIONS[blockId] ? 'true' : undefined}
      data-directed-turn={blockId && SCENE_DIRECTIONS[blockId] ? activeTurnKey : undefined}
      data-wardrobe={blockId && SCENE_DIRECTIONS[blockId]?.wardrobe ? JSON.stringify(SCENE_DIRECTIONS[blockId].wardrobe) : undefined}
      data-footwear={blockId && SCENE_DIRECTIONS[blockId]?.footwear ? JSON.stringify(SCENE_DIRECTIONS[blockId].footwear) : undefined}
      aria-hidden="true"
    />
  );
};

export default Stage3DWorld;
