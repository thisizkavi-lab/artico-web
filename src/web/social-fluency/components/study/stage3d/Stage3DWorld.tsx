import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { AvatarKey } from '../../../types/course';
import { getLiveSpeechSync } from '../../../lib/speech';
import type { BackdropTheme, CharacterPose } from '../StageCharacters';
import {
  createCastActor3D,
  resolveCachedPoseGrounding,
  type InstantiatedActor3D,
} from './castRegistry';
import {
  populateEnvironment3D,
  resolveStageDirectorPlan,
  type ActorSlot3D,
} from './environments3d';
import { stage3DRenderHub } from './renderHub';
import {
  buildVisemeTimeline,
  OCULUS_VISEME_KEYS,
  sampleVisemeWeights,
  type OculusViseme,
} from './lipsyncEn';
import {
  applyCompiledPoseToRig,
  compilePose,
  POSE_SEATED_DESK,
  POSE_SEATED_LOUNGE,
  POSE_SEATED_TABLE,
  POSE_STANDING_CHAT_OPEN,
  POSE_STANDING_RELAXED,
  type CompiledPose,
} from './poses';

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
  turnProgress?: number | null;
  onActorAnchors?: (anchors: Record<string, ActorScreenAnchor3D>) => void;
  onReadyChange?: (ready: boolean) => void;
}

interface ManagedActorRuntime {
  descriptorKey: string;
  who: string;
  side: 'left' | 'right';
  slot: ActorSlot3D;
  instance: InstantiatedActor3D;
  basePose: CompiledPose;
  crownWorldY: number;
  phaseOffset: number;
  nextBlinkAt: number;
  blinkStartAt: number;
  currentVisemes: Record<OculusViseme, number>;
  currentJaw: number;
  currentSmile: number;
  currentBrowUp: number;
  gestureWeight: number;
  thinkWeight: number;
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

const _tmpEuler = new THREE.Euler(0, 0, 0, 'XYZ');
const _tmpQuat = new THREE.Quaternion();
const _projHead = new THREE.Vector3();
const _projFoot = new THREE.Vector3();

function applyAdditiveBoneEuler(
  bone: THREE.Bone | undefined,
  baseQuat: THREE.Quaternion | undefined,
  rx: number,
  ry: number,
  rz: number
): void {
  if (!bone || !baseQuat) return;
  _tmpEuler.set(rx, ry, rz, 'XYZ');
  _tmpQuat.setFromEuler(_tmpEuler);
  bone.quaternion.copy(baseQuat).multiply(_tmpQuat);
}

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
  turnProgress,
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
    turnProgress,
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
      activeTurnKey !== st.lastTurnKey;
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
    st.turnProgress = turnProgress;
    st.lastSpeechActive = isSpeechActive;
    st.lastTurnKey = activeTurnKey;

    if (turnOrSpeechChanged) {
      boostUntilMsRef.current = nowMs + 550;
      if (stageIdRef.current !== null) {
        stage3DRenderHub.markDirty(stageIdRef.current);
      }
    }
  }, [
    leftActors,
    rightActors,
    visemeTimeline,
    activeTurnKey,
    isSpeechActive,
    turnProgress,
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
          boostUntilMsRef.current = performance.now() + 260;
          stage3DRenderHub.markDirty(stageIdRef.current);
        }
      }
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

    populateEnvironment3D(scene, plan);

    const camera = new THREE.PerspectiveCamera(plan.fov, 16 / 9, 0.1, 24);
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
        const headBone =
          actor.instance.bones.Head || actor.instance.bones.Neck;
        if (headBone) {
          headBone.getWorldPosition(_projHead);
          _projHead.y = actor.crownWorldY + 0.025;
        } else {
          _projHead.set(actor.slot.x, actor.crownWorldY + 0.025, actor.slot.z);
        }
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
      // On narrow mobile viewports, pull camera gently back so both speakers & bubbles stay framed
      const narrowPullback = aspect < 1.35 ? (1.35 - aspect) * 1.55 : 0;
      camera.position.set(
        plan.cameraPos[0],
        plan.cameraPos[1],
        plan.cameraPos[2] + narrowPullback
      );
      camera.lookAt(
        plan.cameraTarget[0],
        plan.cameraTarget[1],
        plan.cameraTarget[2]
      );
      camera.updateProjectionMatrix();
      emitProjectedAnchors();
      if (stageIdRef.current !== null) {
        boostUntilMsRef.current = performance.now() + 220;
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

      const loaded = await Promise.all(
        specsToLoad.map(async ({ desc, slot, idx }) => {
          const instance = await createCastActor3D(
            desc.avatar,
            desc.who,
            desc.speakerIndex
          );
          const poseTemplate =
            slot.poseKind === 'seated-table'
              ? POSE_SEATED_TABLE
              : slot.poseKind === 'seated-desk'
                ? POSE_SEATED_DESK
                : slot.poseKind === 'seated-lounge'
                  ? POSE_SEATED_LOUNGE
                  : slot.poseKind === 'standing-open'
                    ? POSE_STANDING_CHAT_OPEN
                    : POSE_STANDING_RELAXED;
          const basePose = compilePose(poseTemplate, slot.mirrorPose);

          // Apply initial pose with proportional skeleton hip height BEFORE adding to scene
          applyCompiledPoseToRig(
            instance.armature,
            basePose,
            instance.restHipsY
          );
          instance.armature.position.set(0, 0, 0);
          instance.group.position.set(slot.x, 0, slot.z);
          instance.group.rotation.y = slot.rotY;

          // Cached skinned vertex floor grounding (computes bounds once per avatar+pose per session)
          const { crownWorldY } = resolveCachedPoseGrounding(
            instance.key,
            slot.poseKind,
            slot.mirrorPose,
            instance.group,
            instance.armature
          );

          return {
            descriptorKey: desc.key,
            who: desc.who,
            side: desc.side,
            slot,
            instance,
            basePose,
            crownWorldY,
            phaseOffset: idx * 1.73 + 0.4,
            nextBlinkAt: mountTimeSec + 1.1 + idx * 1.35,
            blinkStartAt: -10,
            currentVisemes: makeEmptyVisemeMap(),
            currentJaw: 0,
            currentSmile: 0.14,
            currentBrowUp: 0,
            gestureWeight: 0,
            thinkWeight: 0,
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

      // Allow parallel shader compilation before handing off the illustrated stage.
      if (hub.renderer.extensions.has('KHR_parallel_shader_compile')) {
        await hub.renderer.compileAsync(scene, camera);
        if (cancelled) return;
      }

      emitProjectedAnchors();
      boostUntilMsRef.current = performance.now() + 450;

      const registeredId = stage3DRenderHub.register({
        targetCanvas: canvas,
        ctx2d,
        scene,
        camera,
        getSize: () => stageSize,
        isVisible: () => isVisibleRef.current,
        isHighPriority: () =>
          liveStateRef.current.isSpeechActive ||
          performance.now() < boostUntilMsRef.current,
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

    const animateFrame = (nowSec: number, dt: number) => {
      const st = liveStateRef.current;
      const allDescs = [...st.leftActors, ...st.rightActors];
      const dampLipOpen = 1 - Math.exp(-24 * dt);
      const dampLipClose = 1 - Math.exp(-28 * dt);
      const dampMed = 1 - Math.exp(-7.5 * dt);
      const dampSlow = 1 - Math.exp(-4.2 * dt);

      // Direct 60fps audio/TTS hardware sync snapshot (zero React state lag)
      const liveSync = getLiveSpeechSync(st.isSpeechActive);
      const actuallySpeaking = st.isSpeechActive && liveSync.isSpeaking;

      let speechU = -1;
      if (actuallySpeaking) {
        if (
          typeof liveSync.progress === 'number' &&
          Number.isFinite(liveSync.progress)
        ) {
          speechU = Math.min(1, Math.max(0, liveSync.progress));
        } else if (
          typeof st.turnProgress === 'number' &&
          Number.isFinite(st.turnProgress) &&
          st.turnProgress > 0
        ) {
          speechU = Math.min(1, Math.max(0, st.turnProgress));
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
      if (actuallySpeaking && typeof liveSync.energy === 'number') {
        energyGate =
          liveSync.energy < 0.015
            ? 0.05
            : Math.min(1.16, 0.38 + liveSync.energy * 0.82);
        rawJaw *= energyGate;
      }

      // Subtle living camera micro-drift
      camera.position.x = plan.cameraPos[0] + Math.sin(nowSec * 0.35) * 0.01;

      for (let i = 0; i < runtimeActors.length; i++) {
        const actor = runtimeActors[i]!;
        const desc = allDescs.find((d) => d.key === actor.descriptorKey);
        const isCurrentSpeaker = Boolean(desc?.isCurrentSpeaker);
        const isSpeakingNow = isCurrentSpeaker && actuallySpeaking;
        const isThinkingNow = isCurrentSpeaker && desc?.pose === 'thinking';
        const isListeningToSpeech = !isCurrentSpeaker && actuallySpeaking;

        const { bones, morphMeshes } = actor.instance;
        const baseQ = actor.basePose.quaternions;
        const t = nowSec + actor.phaseOffset;

        // 1. Natural breathing + micro weight sway on Spine1 & Spine2
        const breath = Math.sin(t * 1.65) * 0.013;
        const sway = Math.sin(t * 0.72) * 0.009;
        applyAdditiveBoneEuler(
          bones.Spine1,
          baseQ.Spine1,
          breath,
          sway * 0.5,
          0
        );
        applyAdditiveBoneEuler(
          bones.Spine2,
          baseQ.Spine2,
          breath * 0.9,
          isSpeakingNow ? Math.sin(t * 2.4) * 0.018 : 0,
          0
        );

        // 2. Eye contact & conversational head tracking tailored to the blocking formation
        const inwardSign = actor.side === 'left' ? 1 : -1;
        const isSplitCall = plan.blocking === 'split-call';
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
          targetPitch = -0.05 + heightPitchBias * 0.5;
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

        actor.headYawOffset += (targetYaw - actor.headYawOffset) * dampSlow;
        actor.headPitchOffset +=
          (targetPitch - actor.headPitchOffset) * dampMed;

        applyAdditiveBoneEuler(
          bones.Neck,
          baseQ.Neck,
          actor.headPitchOffset * 0.42,
          actor.headYawOffset * 0.45,
          headRoll * 0.35
        );
        applyAdditiveBoneEuler(
          bones.Head,
          baseQ.Head,
          actor.headPitchOffset * 0.58,
          actor.headYawOffset * 0.55,
          headRoll * 0.65
        );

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

        // 3. Natural conversational hand & forearm beat gestures
        const targetGesture = isSpeakingNow ? 1 : 0;
        const targetThink = isThinkingNow ? 1 : 0;
        actor.gestureWeight += (targetGesture - actor.gestureWeight) * dampMed;
        actor.thinkWeight += (targetThink - actor.thinkWeight) * dampMed;

        const gw = actor.gestureWeight;
        const tw = actor.thinkWeight;
        const isSeated =
          actor.slot.poseKind !== 'standing' &&
          actor.slot.poseKind !== 'standing-open';

        if (gw > 0.004 || tw > 0.004) {
          const beatA = 0.5 + 0.5 * Math.sin(t * 3.7);
          const beatB = 0.5 + 0.5 * Math.sin(t * 2.4 + 1.1);
          const lift =
            gw * (0.14 + beatA * 0.14 + actor.currentJaw * 0.14) + tw * 0.2;

          if (actor.side === 'left') {
            applyAdditiveBoneEuler(
              bones.RightArm,
              baseQ.RightArm,
              isSeated ? -lift * 0.36 : -lift * 0.34,
              -lift * 0.18,
              isSeated ? -lift * 0.22 : -lift * 0.42
            );
            applyAdditiveBoneEuler(
              bones.RightForeArm,
              baseQ.RightForeArm,
              -lift * 0.36,
              -beatB * gw * 0.18,
              isSeated ? -lift * 0.28 : -lift * 0.72
            );
            applyAdditiveBoneEuler(
              bones.LeftForeArm,
              baseQ.LeftForeArm,
              -gw * beatB * 0.12,
              0,
              gw * beatB * 0.14
            );
          } else {
            applyAdditiveBoneEuler(
              bones.LeftArm,
              baseQ.LeftArm,
              isSeated ? -lift * 0.36 : -lift * 0.34,
              lift * 0.18,
              isSeated ? lift * 0.22 : lift * 0.42
            );
            applyAdditiveBoneEuler(
              bones.LeftForeArm,
              baseQ.LeftForeArm,
              -lift * 0.36,
              beatB * gw * 0.18,
              isSeated ? lift * 0.28 : lift * 0.72
            );
            applyAdditiveBoneEuler(
              bones.RightForeArm,
              baseQ.RightForeArm,
              -gw * beatB * 0.12,
              0,
              -gw * beatB * 0.14
            );
          }
        } else {
          if (bones.LeftArm && baseQ.LeftArm)
            bones.LeftArm.quaternion.copy(baseQ.LeftArm);
          if (bones.LeftForeArm && baseQ.LeftForeArm)
            bones.LeftForeArm.quaternion.copy(baseQ.LeftForeArm);
          if (bones.RightArm && baseQ.RightArm)
            bones.RightArm.quaternion.copy(baseQ.RightArm);
          if (bones.RightForeArm && baseQ.RightForeArm)
            bones.RightForeArm.quaternion.copy(baseQ.RightForeArm);
        }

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
        setMorphByName(morphMeshes, 'mouthOpen', cleanJaw * 0.52);

        const targetSmile = isSpeakingNow
          ? 0.14
          : isListeningToSpeech
            ? 0.19
            : 0.15;
        actor.currentSmile += (targetSmile - actor.currentSmile) * dampSlow;
        setMorphByName(morphMeshes, 'mouthSmile', actor.currentSmile);
        setMorphByName(morphMeshes, 'mouthSmileLeft', actor.currentSmile);
        setMorphByName(morphMeshes, 'mouthSmileRight', actor.currentSmile);

        const targetBrow = isSpeakingNow
          ? 0.1 + cleanJaw * 0.24
          : isThinkingNow
            ? 0.22
            : isListeningToSpeech
              ? 0.08
              : 0.04;
        actor.currentBrowUp += (targetBrow - actor.currentBrowUp) * dampMed;
        setMorphByName(morphMeshes, 'browInnerUp', actor.currentBrowUp);

        // 5. Natural periodic eye blinks
        if (nowSec >= actor.nextBlinkAt) {
          actor.blinkStartAt = nowSec;
          actor.nextBlinkAt =
            nowSec + 2.7 + ((i * 1.37 + nowSec * 0.7) % 2.9);
        }
        const blinkElapsed = nowSec - actor.blinkStartAt;
        let blinkVal = 0;
        if (blinkElapsed >= 0 && blinkElapsed < 0.15) {
          blinkVal = Math.sin((blinkElapsed / 0.15) * Math.PI);
        }
        setMorphByName(morphMeshes, 'eyeBlinkLeft', blinkVal);
        setMorphByName(morphMeshes, 'eyeBlinkRight', blinkVal);
        setMorphByName(morphMeshes, 'eyesClosed', blinkVal);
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
        const m = obj as THREE.Mesh;
        if (!m.isMesh) return;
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
      aria-hidden="true"
    />
  );
};

export default Stage3DWorld;
