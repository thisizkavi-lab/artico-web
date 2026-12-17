/**
 * Shared Three.js runtime for Microsoft Rocketbox avatars (`lod=full`, 175 blendshapes, MIT)
 * converted via `ch-bas/rocketbox-threejs` (`v0.1.4`, MIT).
 *
 * Powers Artico's Rehearsal Studio classroom (`rehearsalClassroom3d.ts`) with
 * layered seated mocap (lower-body seated base + upper-body gestures) and
 * audio-synced 15-viseme + ARKit facial acting.
 */
import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import {
  buildVisemeTimeline,
  OCULUS_VISEME_KEYS,
  sampleVisemeWeights,
  type OculusViseme,
  type VisemeTimeline,
} from './lipsyncEn';
import { mouthAt, type Track } from '../ink/direction';

export type RocketboxGender = 'female' | 'male';

/** Exact Rocketbox `full` morph names for all 15 Oculus lip-sync visemes. */
export const ROCKETBOX_VISEME_MAP: Record<OculusViseme, string> = {
  sil: 'AA_VI_00_Sil',
  PP: 'AA_VI_01_PP',
  FF: 'AA_VI_02_FF',
  TH: 'AA_VI_03_TH',
  DD: 'AA_VI_04_DD',
  kk: 'AA_VI_05_KK',
  CH: 'AA_VI_06_CH',
  SS: 'AA_VI_07_SS',
  nn: 'AA_VI_08_nn',
  RR: 'AA_VI_09_RR',
  aa: 'AA_VI_10_aa',
  E: 'AA_VI_11_E',
  I: 'AA_VI_12_I',
  O: 'AA_VI_13_O',
  U: 'AA_VI_14_U',
};

export interface MorphBinding {
  mesh: THREE.Mesh;
  index: number;
}

export interface BonePoseSnapshot {
  bone: THREE.Object3D;
  position: THREE.Vector3;
  quaternion: THREE.Quaternion;
}

export interface RocketboxActor {
  avatarId: string;
  gender: RocketboxGender;
  root: THREE.Group;
  scene: THREE.Object3D;
  mixer: THREE.AnimationMixer;
  clips: Map<string, THREE.AnimationClip>;
  actions: Map<string, THREE.AnimationAction>;
  activeClip: string | null;
  bones: Map<string, THREE.Object3D>;
  morphs: Map<string, MorphBinding[]>;
  smoothedMorphs: Record<string, number>;
  headHeight: number;
  eyeHeight: number;
  /** Bind-pose world quaternions (relative to actor root) for exact camera eye-contact aiming */
  bindWorldQuats: {
    neck?: THREE.Quaternion;
    head?: THREE.Quaternion;
    leftEye?: THREE.Quaternion;
    rightEye?: THREE.Quaternion;
  };
  crossfadeTo: (clipName: string, fadeSec?: number, loop?: boolean, startTime?: number) => void;
  /**
   * Layered seated playback: locks hips/legs to `sit_table_idle` while smoothly
   * crossfading ONLY upper-body tracks (`sit_table_idle`, `talk`, `listen`, `wave`)
   * so the classmate stays comfortably seated at the study table while gesturing.
   */
  crossfadeSeatedUpper: (clipName: string, fadeSec?: number, loop?: boolean, startTime?: number) => void;
  /** Captures a clean, jitter-free snapshot of all bone transforms at the current animation pose. */
  capturePoseSnapshot: () => BonePoseSnapshot[];
  /** Restores a previously captured bone pose snapshot instantaneously before additive motion. */
  restorePoseSnapshot: (snapshot: BonePoseSnapshot[]) => void;
  setMorph: (name: string, value: number) => void;
  update: (dt: number) => void;
  dispose: () => void;
}

const BUFFER_CACHE = new Map<string, Promise<ArrayBuffer>>();
const ANIM_GLTF_CACHE = new Map<RocketboxGender, Promise<THREE.AnimationClip[]>>();

/** Matches Rocketbox's bone naming regardless of spaces/underscores/prefixes. */
export function boneKey(name: string): string {
  return name
    .replace(/^.*[|:]/, '')
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, ' ');
}

function resolveAssetUrl(relPath: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  return `${base}${relPath.replace(/^\/+/, '')}`;
}

function createMeshoptLoader(): GLTFLoader {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  return loader;
}

function fetchBuffer(relPath: string): Promise<ArrayBuffer> {
  const cached = BUFFER_CACHE.get(relPath);
  if (cached) return cached.then((b) => b.slice(0));
  const url = resolveAssetUrl(relPath);
  const req = fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
    return res.arrayBuffer();
  });
  BUFFER_CACHE.set(relPath, req);
  return req.then((b) => b.slice(0));
}

function parseGltfBuffer(buf: ArrayBuffer): Promise<GLTF> {
  const loader = createMeshoptLoader();
  return new Promise((resolve, reject) => {
    loader.parse(buf, '', resolve, reject);
  });
}

export function loadRocketboxClips(gender: RocketboxGender): Promise<THREE.AnimationClip[]> {
  const existing = ANIM_GLTF_CACHE.get(gender);
  if (existing) return existing;
  const relPath = `models/rocketbox/rocketbox-anims-${gender}.glb`;
  const pending = fetchBuffer(relPath)
    .then((buf) => parseGltfBuffer(buf))
    .then((gltf) => gltf.animations || []);
  ANIM_GLTF_CACHE.set(gender, pending);
  return pending;
}

const PELVIS_KEY = boneKey('Bip01 Pelvis');

/**
 * Strip prerecorded mocap jaw/lip/tongue/eye bone tracks so our audio-synced
 * 15-viseme + ARKit facial blendshapes and natural gaze stay 100% crisp and uncontested.
 */
/**
 * Strip prerecorded mocap jaw/lip/tongue/eye bone tracks so our audio-synced
 * 15-viseme + ARKit facial blendshapes and natural gaze stay 100% crisp and uncontested.
 */
function isProceduralFaceBoneKey(key: string): boolean {
  return /\b(mjaw|jaw|lupperlip|rupperlip|upperlip|lmouthbottom|rmouthbottom|mouthbottom|mtongue|tongue|leye|reye)\b/.test(
    key
  );
}

/**
 * Identifies upper-body bones (mid/upper spine, neck, head, shoulders, arms, hands, fingers)
 * for layered seated animation so lower body stays planted in `sit_table_idle` while upper body
 * gestures (`talk`, `listen`, `wave`, `sit_table_idle`) crossfade cleanly.
 */
function isUpperBodyBoneKey(key: string): boolean {
  return /\b(spine1|spine2|spine3|neck|head|clavicle|upperarm|forearm|hand|finger|thumb|index|middle|ring|pinky)\b/.test(
    key
  );
}

function splitClipByUpperBody(source: THREE.AnimationClip, wantUpper: boolean, suffix: string): THREE.AnimationClip {
  const tracks = source.tracks.filter((t) => {
    const parsed = THREE.PropertyBinding.parseTrackName(t.name);
    const key = boneKey(parsed.nodeName);
    return isUpperBodyBoneKey(key) === wantUpper;
  });
  return new THREE.AnimationClip(`${source.name}${suffix}`, source.duration, tracks, source.blendMode);
}

/**
 * Retargets a clip's track node names onto an avatar's exact loaded bone names
 * via `boneKey`, strips prerecorded facial-bone noise, and removes horizontal XY drift
 * from pelvis translation so walks and standing gestures remain anchored to the actor's root.
 */
function bindClipToAvatar(
  source: THREE.AnimationClip,
  bonesByKey: Map<string, THREE.Object3D>,
  pelvisUpAxis: THREE.Vector3,
  inPlace: boolean
): THREE.AnimationClip {
  const tracks: THREE.KeyframeTrack[] = [];

  for (const track of source.tracks) {
    const parsed = THREE.PropertyBinding.parseTrackName(track.name);
    const key = boneKey(parsed.nodeName);
    if (isProceduralFaceBoneKey(key)) continue;
    const targetNode = bonesByKey.get(key);
    if (!targetNode) continue;

    const reboundName = `${targetNode.name}.${parsed.propertyName}`;
    if (inPlace && parsed.propertyName === 'position' && key === PELVIS_KEY && track.values.length >= 3) {
      const cloned = track.clone();
      cloned.name = reboundName;
      const vals = cloned.values;
      const x0 = vals[0] ?? 0;
      const y0 = vals[1] ?? 0;
      const z0 = vals[2] ?? 0;
      for (let i = 0; i + 2 < vals.length; i += 3) {
        const dx = (vals[i] ?? 0) - x0;
        const dy = (vals[i + 1] ?? 0) - y0;
        const dz = (vals[i + 2] ?? 0) - z0;
        const rise = dx * pelvisUpAxis.x + dy * pelvisUpAxis.y + dz * pelvisUpAxis.z;
        vals[i] = x0 + rise * pelvisUpAxis.x;
        vals[i + 1] = y0 + rise * pelvisUpAxis.y;
        vals[i + 2] = z0 + rise * pelvisUpAxis.z;
      }
      tracks.push(cloned);
    } else if (reboundName !== track.name) {
      const cloned = track.clone();
      cloned.name = reboundName;
      tracks.push(cloned);
    } else {
      tracks.push(track);
    }
  }

  return new THREE.AnimationClip(source.name, source.duration, tracks, source.blendMode);
}

/**
 * Loads a Rocketbox `full` avatar + its matching skeleton's 25 mocap clips,
 * sets up hair alphaTest & natural studio material roughness, and prepares
 * all 175 blendshapes for instant lip-sync & facial acting.
 */
export async function loadRocketboxActor(
  avatarId: string,
  gender: RocketboxGender
): Promise<RocketboxActor> {
  const [avatarBuf, rawClips] = await Promise.all([
    fetchBuffer(`models/rocketbox/${avatarId}.full.glb`),
    loadRocketboxClips(gender),
  ]);

  const gltf = await parseGltfBuffer(avatarBuf);
  const scene = gltf.scene;
  const root = new THREE.Group();
  root.name = `Rocketbox_${avatarId}`;
  root.add(scene);

  const bones = new Map<string, THREE.Object3D>();
  const morphs = new Map<string, MorphBinding[]>();

  scene.traverse((obj) => {
    if (obj.name) {
      const k = boneKey(obj.name);
      if (!bones.has(k)) bones.set(k, obj);
    }
    const mesh = obj as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    if ((mesh as THREE.SkinnedMesh).isSkinnedMesh) {
      mesh.frustumCulled = false;
    }

    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const hasTransparent = mats.some((m) => m && m.transparent);
    if (hasTransparent) {
      mesh.renderOrder = 1;
    }
    for (const m of mats) {
      if (!m) continue;
      if (m.transparent) {
        m.alphaTest = 0.02;
        m.needsUpdate = true;
      }
      // Gently tame excessive glossy sheen on skin/fabric under warm studio lighting
      if (m instanceof THREE.MeshStandardMaterial) {
        if (m.roughness < 0.42 && !m.transparent) {
          m.roughness = Math.max(m.roughness, 0.56);
        }
        m.envMapIntensity = 0.72;
      }
    }

    if (mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
      for (const [mName, idx] of Object.entries(mesh.morphTargetDictionary)) {
        const list = morphs.get(mName) ?? [];
        list.push({ mesh, index: idx });
        morphs.set(mName, list);
      }
    }
  });

  // Compute pelvis parent-space up axis for accurate in-place horizontal stripping
  root.updateMatrixWorld(true);
  const pelvis = bones.get(PELVIS_KEY);
  const pelvisUpAxis = new THREE.Vector3(0, 1, 0);
  if (pelvis?.parent) {
    const pq = new THREE.Quaternion();
    pelvis.parent.getWorldQuaternion(pq);
    pelvisUpAxis.applyQuaternion(pq.invert()).normalize();
  }

  // Measure real eye & head height + bind-pose world orientations in T-pose (facing +Z, up +Y)
  const neckBone = bones.get(boneKey('Bip01 Neck'));
  const headBone = bones.get(boneKey('Bip01 Head'));
  const leftEye = bones.get(boneKey('Bip01 LEye'));
  const rightEye = bones.get(boneKey('Bip01 REye'));
  const captureBindWorldQuat = (bone?: THREE.Object3D): THREE.Quaternion | undefined => {
    if (!bone) return undefined;
    const q = new THREE.Quaternion();
    bone.getWorldQuaternion(q);
    return q;
  };
  const bindWorldQuats = {
    neck: captureBindWorldQuat(neckBone),
    head: captureBindWorldQuat(headBone),
    leftEye: captureBindWorldQuat(leftEye),
    rightEye: captureBindWorldQuat(rightEye),
  };

  const wp = new THREE.Vector3();
  const eyeHeight = leftEye
    ? leftEye.getWorldPosition(wp).y
    : headBone
      ? headBone.getWorldPosition(wp).y + 0.08
      : gender === 'female'
        ? 1.56
        : 1.65;
  const headHeight = headBone ? headBone.getWorldPosition(wp).y : eyeHeight - 0.08;

  const mixer = new THREE.AnimationMixer(scene);
  const clips = new Map<string, THREE.AnimationClip>();
  const actions = new Map<string, THREE.AnimationAction>();

  for (const raw of rawClips) {
    // Strip horizontal root drift for walks, seated idles, and gestures so world-space staging stays exact
    const inPlace = [
      'walk',
      'stroll',
      'walk_start',
      'walk_stop',
      'talk',
      'listen',
      'wave',
      'idle',
      'idle_breathe',
      'idle_look_around',
      'sit_table_idle',
      'sit_chair_idle',
      'work_table',
      'drink',
    ].includes(raw.name);
    const bound = bindClipToAvatar(raw, bones, pelvisUpAxis, inPlace);
    clips.set(raw.name, bound);
  }

  let seatedLowerAction: THREE.AnimationAction | null = null;
  let activeUpperKey: string | null = null;
  const upperActions = new Map<string, THREE.AnimationAction>();

  const actor: RocketboxActor = {
    avatarId,
    gender,
    root,
    scene,
    mixer,
    clips,
    actions,
    activeClip: null,
    bones,
    morphs,
    smoothedMorphs: {},
    headHeight,
    eyeHeight,
    bindWorldQuats,

    setMorph(name: string, value: number) {
      const bindings = morphs.get(name);
      if (!bindings) return;
      const clamped = Math.max(0, Math.min(1, value));
      for (const b of bindings) {
        if (b.mesh.morphTargetInfluences) {
          b.mesh.morphTargetInfluences[b.index] = clamped;
        }
      }
    },

    crossfadeTo(clipName: string, fadeSec = 0.35, loop = true, startTime?: number) {
      const clip = clips.get(clipName) ?? clips.get('idle_breathe') ?? clips.get('idle');
      if (!clip) return;
      const resolvedName = clip.name;
      if (actor.activeClip === resolvedName && startTime === undefined) return;

      let next = actions.get(resolvedName);
      if (!next) {
        next = mixer.clipAction(clip);
        actions.set(resolvedName, next);
      }

      const prev = actor.activeClip ? actions.get(actor.activeClip) : undefined;
      next.enabled = true;
      next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
      next.clampWhenFinished = !loop;

      if (startTime !== undefined) {
        next.reset();
        next.time = startTime % Math.max(0.1, clip.duration);
      } else if (!next.isRunning()) {
        next.reset();
      }

      if (prev && prev !== next && fadeSec > 0) {
        next.setEffectiveWeight(1);
        next.play();
        prev.crossFadeTo(next, fadeSec, false);
      } else {
        for (const [k, a] of actions.entries()) {
          if (k !== resolvedName) a.stop();
        }
        next.setEffectiveWeight(1);
        next.play();
      }
      actor.activeClip = resolvedName;
    },

    crossfadeSeatedUpper(clipName: string, fadeSec = 0.35, loop = true, startTime?: number) {
      // 1) Keep lower-body seated base (`sit_table_idle` hips/legs) running continuously
      if (!seatedLowerAction) {
        const sitSource = clips.get('sit_table_idle') ?? clips.get('sit_chair_idle');
        if (sitSource) {
          const lowerClip = splitClipByUpperBody(sitSource, false, '__lower');
          seatedLowerAction = mixer.clipAction(lowerClip);
          seatedLowerAction.enabled = true;
          seatedLowerAction.setLoop(THREE.LoopRepeat, Infinity);
          seatedLowerAction.setEffectiveWeight(1);
          seatedLowerAction.play();
        }
      } else if (!seatedLowerAction.isRunning()) {
        seatedLowerAction.enabled = true;
        seatedLowerAction.setEffectiveWeight(1);
        seatedLowerAction.play();
      }

      // Stop any full-body actions that might conflict with layered seated playback
      for (const a of actions.values()) a.stop();
      actor.activeClip = null;

      // 2) Crossfade upper-body gesture clip cleanly above the seated base
      const upperSource =
        clips.get(clipName) ?? clips.get('sit_table_idle') ?? clips.get('sit_chair_idle') ?? clips.get('idle_breathe');
      if (!upperSource) return;
      const resolvedKey = upperSource.name;
      if (activeUpperKey === resolvedKey && startTime === undefined) return;

      let next = upperActions.get(resolvedKey);
      if (!next) {
        const upperClip = splitClipByUpperBody(upperSource, true, '__upper');
        next = mixer.clipAction(upperClip);
        upperActions.set(resolvedKey, next);
      }

      const prev = activeUpperKey ? upperActions.get(activeUpperKey) : undefined;
      next.enabled = true;
      next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
      next.clampWhenFinished = !loop;

      if (startTime !== undefined) {
        next.reset();
        next.time = startTime % Math.max(0.1, upperSource.duration);
      } else if (!next.isRunning()) {
        next.reset();
      }

      if (prev && prev !== next && fadeSec > 0) {
        next.setEffectiveWeight(1);
        next.play();
        prev.crossFadeTo(next, fadeSec, false);
      } else {
        for (const [k, a] of upperActions.entries()) {
          if (k !== resolvedKey) a.stop();
        }
        next.setEffectiveWeight(1);
        next.play();
      }
      activeUpperKey = resolvedKey;
    },

    capturePoseSnapshot(): BonePoseSnapshot[] {
      const snap: BonePoseSnapshot[] = [];
      for (const bone of bones.values()) {
        snap.push({
          bone,
          position: bone.position.clone(),
          quaternion: bone.quaternion.clone(),
        });
      }
      return snap;
    },

    restorePoseSnapshot(snapshot: BonePoseSnapshot[]) {
      for (const item of snapshot) {
        item.bone.position.copy(item.position);
        item.bone.quaternion.copy(item.quaternion);
      }
    },

    update(dt: number) {
      mixer.update(dt);
    },

    dispose() {
      mixer.stopAllAction();
      mixer.uncacheRoot(scene);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.geometry?.dispose();
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if (!m) continue;
          const std = m as THREE.MeshStandardMaterial;
          std.map?.dispose();
          std.normalMap?.dispose();
          std.roughnessMap?.dispose();
          std.metalnessMap?.dispose();
          m.dispose();
        }
      });
    },
  };

  return actor;
}

const _tmpRootQ = new THREE.Quaternion();
const _tmpParentQ = new THREE.Quaternion();
const _tmpBoneQ = new THREE.Quaternion();
const _tmpDeltaQ = new THREE.Quaternion();
const _tmpWorldAxis = new THREE.Vector3();
const _aimPos = new THREE.Vector3();
const _aimFwd = new THREE.Vector3();
const _aimRight = new THREE.Vector3();
const _aimUp = new THREE.Vector3();
const _aimMat = new THREE.Matrix4();
const _aimBasisQ = new THREE.Quaternion();
const _aimTargetWorldQ = new THREE.Quaternion();
const _aimCurWorldQ = new THREE.Quaternion();
const _WORLD_UP = new THREE.Vector3(0, 1, 0);

function slerpBoneTowardTarget(
  actor: RocketboxActor,
  bone: THREE.Object3D | undefined,
  bindWorldQ: THREE.Quaternion | undefined,
  targetWorldPos: THREE.Vector3,
  weight: number
): void {
  if (!bone?.parent || !bindWorldQ || weight <= 0) return;
  actor.root.updateMatrixWorld(true);
  bone.getWorldPosition(_aimPos);
  _aimFwd.copy(targetWorldPos).sub(_aimPos);
  if (_aimFwd.lengthSq() < 1e-6) return;
  _aimFwd.normalize();

  _aimRight.crossVectors(_WORLD_UP, _aimFwd);
  if (_aimRight.lengthSq() < 1e-6) _aimRight.set(1, 0, 0);
  else _aimRight.normalize();
  _aimUp.crossVectors(_aimFwd, _aimRight).normalize();

  _aimMat.makeBasis(_aimRight, _aimUp, _aimFwd);
  _aimBasisQ.setFromRotationMatrix(_aimMat);

  // Target bone world orientation maps bind +Z -> _aimFwd and bind +Y -> _aimUp
  _aimTargetWorldQ.copy(_aimBasisQ).multiply(bindWorldQ);
  bone.getWorldQuaternion(_aimCurWorldQ);
  if (weight < 0.999) {
    _aimCurWorldQ.slerp(_aimTargetWorldQ, weight);
  } else {
    _aimCurWorldQ.copy(_aimTargetWorldQ);
  }

  bone.parent.getWorldQuaternion(_tmpParentQ);
  bone.quaternion.copy(_tmpParentQ.invert().multiply(_aimCurWorldQ));
}

/**
 * Corrects mocap downward/sideways head drift so the classmate looks straight at
 * the learner's eye level (`targetWorldPos`), keeping the head naturally level.
 */
export function aimActorHeadAtTarget(
  actor: RocketboxActor,
  targetWorldPos: THREE.Vector3,
  neckWeight = 0.36,
  headWeight = 0.92
): void {
  slerpBoneTowardTarget(actor, actor.bones.get(boneKey('Bip01 Neck')), actor.bindWorldQuats.neck, targetWorldPos, neckWeight);
  slerpBoneTowardTarget(actor, actor.bones.get(boneKey('Bip01 Head')), actor.bindWorldQuats.head, targetWorldPos, headWeight);
}

/**
 * Locks both eyeballs (`Bip01 LEye` & `Bip01 REye`) directly onto the learner's eye
 * (`targetWorldPos`) after head nods/tilts so genuine eye contact never breaks.
 */
export function aimActorEyesAtTarget(
  actor: RocketboxActor,
  targetWorldPos: THREE.Vector3,
  eyeWeight = 1.0
): void {
  slerpBoneTowardTarget(actor, actor.bones.get(boneKey('Bip01 LEye')), actor.bindWorldQuats.leftEye, targetWorldPos, eyeWeight);
  slerpBoneTowardTarget(actor, actor.bones.get(boneKey('Bip01 REye')), actor.bindWorldQuats.rightEye, targetWorldPos, eyeWeight);
}

/**
 * Applies an additive rotation to a Rocketbox bone around an axis expressed in the
 * actor's own root space (`+X` = pitch forward/nod down, `+Y` = yaw left, `+Z` = roll),
 * independent of 3ds Max Biped (`Bip01`) local bone-axis conventions.
 */
export function applyActorSpaceBoneRotation(
  actor: RocketboxActor,
  bipBoneName: string,
  rootSpaceAxis: THREE.Vector3,
  angleRad: number
): void {
  if (Math.abs(angleRad) < 1e-4) return;
  const bone = actor.bones.get(boneKey(bipBoneName));
  if (!bone?.parent) return;

  actor.root.updateMatrixWorld(true);
  actor.root.getWorldQuaternion(_tmpRootQ);
  bone.parent.getWorldQuaternion(_tmpParentQ);
  bone.getWorldQuaternion(_tmpBoneQ);

  _tmpWorldAxis.copy(rootSpaceAxis).applyQuaternion(_tmpRootQ).normalize();
  _tmpDeltaQ.setFromAxisAngle(_tmpWorldAxis, angleRad);

  // localNext = parentWorld^-1 * deltaWorld * boneWorld
  bone.quaternion.copy(_tmpParentQ.invert().multiply(_tmpDeltaQ).multiply(_tmpBoneQ));
}

/** Smoothly damp a named Rocketbox blendshape toward `target`. */
function dampMorph(
  actor: RocketboxActor,
  morphName: string,
  target: number,
  lambda: number,
  dt: number
): void {
  const prev = actor.smoothedMorphs[morphName] ?? 0;
  const next = THREE.MathUtils.lerp(prev, target, 1 - Math.exp(-lambda * dt));
  actor.smoothedMorphs[morphName] = next;
  actor.setMorph(morphName, next);
}

const VISEME_SCRATCH: Record<OculusViseme, number> = {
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

export interface FacePerformanceInput {
  speaking: boolean;
  spokenText: string;
  tAudio: number;
  audioDuration: number;
  track?: Track;
  elapsed: number;
  warmth?: number; // 0..1 smile warmth (default 0.36)
  browExpressive?: number; // 0..1 eyebrow lift (default 0.24)
  empathy?: number; // 0..1 gentle compassionate inner-brow softness for apologies/empathy
  reducedMotion?: boolean;
  seedOffset?: number;
}

const TIMELINE_CACHE = new Map<string, VisemeTimeline>();

function getVisemeTimeline(text: string): VisemeTimeline {
  let cached = TIMELINE_CACHE.get(text);
  if (!cached) {
    cached = buildVisemeTimeline(text);
    if (TIMELINE_CACHE.size > 160) TIMELINE_CACHE.clear();
    TIMELINE_CACHE.set(text, cached);
  }
  return cached;
}

/**
 * Drives all 15 Oculus visemes (`AA_VI_*`) + ARKit jaw/lips/smile/brows/blinks (`AK_*`)
 * on any Rocketbox `full` avatar from our recorded audio + forced-aligned timings.
 */
export function updateRocketboxFace(
  actor: RocketboxActor,
  input: FacePerformanceInput,
  dt: number
): void {
  const {
    speaking,
    spokenText,
    tAudio,
    audioDuration,
    track,
    elapsed,
    warmth = 0.36,
    browExpressive = 0.24,
    empathy = 0,
    reducedMotion = false,
    seedOffset = 0,
  } = input;

  // 1) Oculus 15-viseme + ARKit jaw lip-sync
  let jawTarget = 0;
  let funnelTarget = 0;
  let puckerTarget = 0;

  for (const k of OCULUS_VISEME_KEYS) VISEME_SCRATCH[k] = 0;

  if (speaking && spokenText.trim()) {
    const timeline = getVisemeTimeline(spokenText);
    const dur = audioDuration > 0.12 ? audioDuration : timeline.estimatedDurationSec;
    const u = Math.max(0, Math.min(1, tAudio / Math.max(0.2, dur)));

    let gate = 1.0;
    if (track && tAudio >= 0) {
      const m = mouthAt(track, tAudio);
      gate = m === 'closed' ? 0.12 : m === 'small' ? 0.62 : m === 'wide' ? 1.15 : 0.96;
    }

    const rawJaw = sampleVisemeWeights(timeline, u, VISEME_SCRATCH);
    for (const k of OCULUS_VISEME_KEYS) {
      VISEME_SCRATCH[k] = Math.min(0.74, VISEME_SCRATCH[k] * gate * 0.78);
    }
    jawTarget = Math.min(0.36, rawJaw * gate * 0.56);
    funnelTarget = Math.min(0.42, (VISEME_SCRATCH.O * 0.6 + VISEME_SCRATCH.CH * 0.45) * 0.72);
    puckerTarget = Math.min(0.44, (VISEME_SCRATCH.U * 0.72 + VISEME_SCRATCH.RR * 0.35) * 0.75);
  }

  for (const k of OCULUS_VISEME_KEYS) {
    const rbName = ROCKETBOX_VISEME_MAP[k];
    const target = k === 'sil' ? 0 : VISEME_SCRATCH[k];
    dampMorph(actor, rbName, target, speaking ? 24 : 15, dt);
  }

  dampMorph(actor, 'AK_25_JawOpen', jawTarget, speaking ? 22 : 14, dt);
  dampMorph(actor, 'AK_32_MouthFunnel', funnelTarget, 20, dt);
  dampMorph(actor, 'AK_38_MouthPucker', puckerTarget, 20, dt);

  // 2) Bright, attentive direct eye contact with natural asynchronous blinking (no droopy lids!)
  const blinkCycle = (elapsed + seedOffset * 1.37) % 3.85;
  let blink = 0;
  if (!reducedMotion) {
    if (blinkCycle > 3.52 && blinkCycle < 3.69) {
      blink = Math.sin(((blinkCycle - 3.52) / 0.17) * Math.PI);
    } else if (Math.floor((elapsed + seedOffset) / 3.85) % 4 === 0 && blinkCycle > 3.71 && blinkCycle < 3.84) {
      blink = Math.sin(((blinkCycle - 3.71) / 0.13) * Math.PI) * 0.82;
    }
  }
  const lidValue = Math.max(0.05, blink);
  dampMorph(actor, 'AK_09_EyeBlinkLeft', lidValue, 40, dt);
  dampMorph(actor, 'AK_10_EyeBlinkRight', lidValue, 40, dt);
  dampMorph(actor, 'AK_21_EyeWideLeft', 0, 12, dt);
  dampMorph(actor, 'AK_22_EyeWideRight', 0, 12, dt);
  // Gentle upward iris centering without pushing eyes wide/upturned across all 25 avatars
  dampMorph(actor, 'AK_11_EyeLookDownLeft', 0, 14, dt);
  dampMorph(actor, 'AK_12_EyeLookDownRight', 0, 14, dt);
  dampMorph(actor, 'AK_17_EyeLookUpLeft', 0.05, 10, dt);
  dampMorph(actor, 'AK_18_EyeLookUpRight', 0.05, 10, dt);

  // 3) Clear, subtle, genuine warm smile (uses AK + SR + HB smile blendshapes for unmistakable friendly warmth)
  const openDamp = Math.max(0.28, 1 - jawTarget * 1.55);
  const smileBase = (speaking ? warmth * 0.78 : warmth * 1.38) * openDamp;
  const smileBreath = reducedMotion ? 0 : Math.sin(elapsed * 0.85 + seedOffset) * 0.025;
  const smile = Math.max(0, Math.min(0.82, smileBase + smileBreath));
  dampMorph(actor, 'AK_44_MouthSmileLeft', smile, 6, dt);
  dampMorph(actor, 'AK_45_MouthSmileRight', smile, 6, dt);
  dampMorph(actor, 'SR_34_Mouth_Smile_Left', smile * 0.56, 6, dt);
  dampMorph(actor, 'SR_35_Mouth_Smile_Right', smile * 0.56, 6, dt);
  dampMorph(actor, 'HB_07_MouthSmile', smile * 0.48, 6, dt);
  dampMorph(actor, 'AK_28_MouthDimpleLeft', smile * 0.30, 6, dt);
  dampMorph(actor, 'AK_29_MouthDimpleRight', smile * 0.30, 6, dt);
  dampMorph(actor, 'AK_07_CheekSquintLeft', smile * 0.36, 6, dt);
  dampMorph(actor, 'AK_08_CheekSquintRight', smile * 0.36, 6, dt);
  dampMorph(actor, 'AK_19_EyeSquintLeft', smile * 0.18, 6, dt);
  dampMorph(actor, 'AK_20_EyeSquintRight', smile * 0.18, 6, dt);

  // 4) Relaxed natural eyebrows (gentle lift on questions/emphasis; soft compassionate inner brow on apologies/empathy)
  const isQuestion = speaking && spokenText.includes('?');
  const phraseBeat = reducedMotion
    ? 0
    : speaking
      ? Math.max(0, Math.sin(tAudio * 3.1 + 0.6)) * 0.11
      : Math.max(0, Math.sin(elapsed * 0.55 + seedOffset)) * 0.015;
  const browUp = speaking
    ? Math.min(0.22, (isQuestion ? 0.13 : 0.015) + browExpressive * 0.10 + phraseBeat)
    : Math.min(0.03, phraseBeat);
  const innerBrow = Math.min(0.28, browUp * 0.75 + empathy * 0.20);
  const outerBrow = Math.max(0, browUp * 0.65 * (1 - empathy * 0.55));
  dampMorph(actor, 'AK_03_BrowInnerUp', innerBrow, 7, dt);
  dampMorph(actor, 'AK_04_BrowOuterUpLeft', outerBrow, 7, dt);
  dampMorph(actor, 'AK_05_BrowOuterUpRight', outerBrow, 7, dt);
}
