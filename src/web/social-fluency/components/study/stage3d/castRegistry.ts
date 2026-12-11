/**
 * Reusable 3D Character Cast Registry for Social Fluency (`alex`, `sam`, `sara`,
 * `ben`, `emma`, `leo`, `maya`, `dan`).
 *
 * Calibrates all 4 rigged humanoid GLB models (`brunette.glb`, `david.glb`,
 * `avaturn.glb`, `avatarsdk.glb`) to a unified, natural adult standing height
 * (~1.69m-1.73m), athletic/balanced proportions, clean logo-free editorial
 * outfits, radiant skin tones, and glossy portrait eyes.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { AvatarKey } from '../../../types/course';
import { resolveAvatarKey } from '../../PersonAvatar';
import {
  applyCompiledPoseToRig,
  compilePose,
  POSE_STANDING_RELAXED,
} from './poses';
import { retargetRig, type RetargetConfig } from './retargeter';

export type BaseModelId = 'brunette' | 'david' | 'avaturn' | 'avatarsdk';

/** Canonical posed crown-to-sole standing height before subtle per-character variation */
export const CANONICAL_STANDING_HEIGHT_M = 1.71;

export interface SkinCurveTone {
  /** Midtone gamma (< 1 brightens gently, > 1 deepens warmly without darkening highlights) */
  gamma: number;
  /** Subtle warm RGB balance around 1.0 */
  warmth: [number, number, number];
}

export interface CastCharacterSpec {
  key: AvatarKey;
  baseModel: BaseModelId;
  glasses: boolean;
  beard: boolean;
  /** Subtle multiplier around CANONICAL_STANDING_HEIGHT_M (kept tightly in 0.985..1.012) */
  heightScale: number;
  topColor?: string;
  bottomColor?: string;
  innerColor?: string;
  shoeColor?: string;
  hairColor?: string;
  skinTone?: SkinCurveTone;
  /** For avatarsdk baked facial stubble: 0 = softened neat look, 1 = natural dark beard */
  stubbleStrength?: number;
}

const MODEL_PATHS: Record<BaseModelId, string> = {
  brunette: '/models/avatars/brunette.glb',
  david: '/models/avatars/david.glb',
  avaturn: '/models/avatars/avaturn.glb',
  avatarsdk: '/models/avatars/avatarsdk.glb',
};

/**
 * Clean posture-only retargeting (no spine stretching or uneven hip/eye rescaling;
 * exact height normalization is computed directly from true posed skinned bounds).
 */
const MODEL_RETARGETS: Partial<Record<BaseModelId, RetargetConfig>> = {
  avaturn: {
    bones: {
      Neck: { z: 0.014 },
      Head: { z: 0.014 },
      LeftShoulder: { rx: -0.42 },
      RightShoulder: { rx: -0.42 },
    },
  },
  avatarsdk: {
    bones: {
      Neck: { z: -0.008, rx: -0.1 },
      Neck1: { z: -0.008, rx: -0.1 },
      Neck2: { z: -0.008, rx: -0.1 },
      LeftShoulder: { rz: -0.26 },
      RightShoulder: { rz: 0.26 },
    },
  },
};

export const CAST_SPECS: Record<AvatarKey, CastCharacterSpec> = {
  sara: {
    key: 'sara',
    baseModel: 'brunette',
    glasses: false,
    beard: false,
    heightScale: 0.988,
    topColor: '#5e856f',
    bottomColor: '#4a6078',
    shoeColor: '#e8e2d9',
    hairColor: '#5c3520',
    skinTone: { gamma: 0.94, warmth: [1.03, 1.0, 0.98] },
  },
  emma: {
    key: 'emma',
    baseModel: 'avaturn',
    glasses: false,
    beard: false,
    heightScale: 0.992,
    topColor: '#5c7485',
    bottomColor: '#5c7485',
    innerColor: '#fbf6ee',
    hairColor: '#7d482d',
    skinTone: { gamma: 0.93, warmth: [1.03, 1.0, 0.98] },
  },
  maya: {
    key: 'maya',
    baseModel: 'brunette',
    glasses: true,
    beard: false,
    heightScale: 0.985,
    topColor: '#7b608c',
    bottomColor: '#343240',
    shoeColor: '#393642',
    hairColor: '#241c1b',
    skinTone: { gamma: 1.07, warmth: [1.03, 0.98, 0.94] },
  },
  ben: {
    key: 'ben',
    baseModel: 'david',
    glasses: true,
    beard: false,
    heightScale: 1.006,
    topColor: '#4e6e8e',
    bottomColor: '#354354',
    hairColor: '#583e2c',
    skinTone: { gamma: 0.94, warmth: [1.02, 1.0, 0.98] },
  },
  alex: {
    key: 'alex',
    baseModel: 'avatarsdk',
    glasses: false,
    beard: false,
    heightScale: 1.008,
    topColor: '#4f7496',
    bottomColor: '#323b47',
    hairColor: '#26201e',
    skinTone: { gamma: 0.96, warmth: [1.02, 1.0, 0.98] },
    stubbleStrength: 0.25,
  },
  leo: {
    key: 'leo',
    baseModel: 'david',
    glasses: false,
    beard: false,
    heightScale: 1.004,
    topColor: '#537a63',
    bottomColor: '#313e4c',
    hairColor: '#1e2733',
    skinTone: { gamma: 1.03, warmth: [1.03, 0.99, 0.95] },
  },
  sam: {
    key: 'sam',
    baseModel: 'avatarsdk',
    glasses: false,
    beard: false,
    heightScale: 1.002,
    topColor: '#c28b46',
    bottomColor: '#363e47',
    hairColor: '#1f1a19',
    skinTone: { gamma: 1.13, warmth: [1.04, 0.97, 0.91] },
    stubbleStrength: 0.65,
  },
  dan: {
    key: 'dan',
    baseModel: 'david',
    glasses: false,
    beard: false,
    heightScale: 1.012,
    topColor: '#995c48',
    bottomColor: '#2e3540',
    hairColor: '#211b1a',
    skinTone: { gamma: 1.12, warmth: [1.04, 0.97, 0.92] },
  },
};

interface LoadedModelTemplate {
  armature: THREE.Object3D;
  restHipsY: number;
  canonicalScale: number;
}

const loader = new GLTFLoader();
const templatePromises = new Map<BaseModelId, Promise<LoadedModelTemplate>>();
const recoloredTextureCache = new Map<string, THREE.Texture>();
const actorMaterialCache = new Map<string, THREE.Material>();
const poseGroundingCache = new Map<
  string,
  { groundShift: number; crownWorldY: number }
>();

let preloadScheduled = false;

/**
 * Silently warms all 4 compact GLB avatar templates during browser idle time so
 * navigating across Chapters 1-46 renders new scenes instantaneously.
 */
export function preloadAllCastTemplates(): void {
  if (preloadScheduled || typeof window === 'undefined') return;
  preloadScheduled = true;
  const run = () => {
    const ids: BaseModelId[] = ['brunette', 'david', 'avaturn', 'avatarsdk'];
    ids.forEach((id) => {
      void loadBaseTemplate(id).catch(() => {
        /* ignore background preload failures */
      });
    });
  };
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(run, { timeout: 2200 });
  } else {
    window.setTimeout(run, 600);
  }
}

/**
 * Returns deterministic floor-grounding shift and head-crown height for a posed
 * avatar, computing true skinned vertex bounds at most once per (avatar, pose, mirror)
 * across the entire browser session.
 */
export function resolveCachedPoseGrounding(
  avatarKey: AvatarKey,
  poseKind: string,
  mirrorPose: boolean,
  group: THREE.Group,
  armature: THREE.Object3D
): { groundShift: number; crownWorldY: number } {
  const cacheKey = `${avatarKey}:${poseKind}:${mirrorPose ? 'm' : 'n'}`;
  const cached = poseGroundingCache.get(cacheKey);
  if (cached) {
    const groupScale = group.scale.y || 1;
    armature.position.y += cached.groundShift / groupScale;
    group.updateMatrixWorld(true);
    return cached;
  }

  const skinnedBounds = computeSkinnedBounds(group, 2);
  let groundShift = 0;
  let crownWorldY = 1.71;
  if (
    Number.isFinite(skinnedBounds.min.y) &&
    Number.isFinite(skinnedBounds.max.y)
  ) {
    groundShift = Math.max(-0.25, Math.min(0.25, -skinnedBounds.min.y));
    const groupScale = group.scale.y || 1;
    armature.position.y += groundShift / groupScale;
    crownWorldY = skinnedBounds.max.y + groundShift;
  }
  group.updateMatrixWorld(true);

  const entry = { groundShift, crownWorldY };
  poseGroundingCache.set(cacheKey, entry);
  return entry;
}

const _skinTmpVec = new THREE.Vector3();

/**
 * Computes true world-space bounding box of posed SkinnedMeshes by evaluating
 * bone-deformed vertex positions (`SkinnedMesh.getVertexPosition`).
 */
export function computeSkinnedBounds(
  root: THREE.Object3D,
  vertexStride = 2
): THREE.Box3 {
  root.updateMatrixWorld(true);
  const box = new THREE.Box3();
  const stride = Math.max(1, vertexStride);

  root.traverse((obj) => {
    if (!obj.visible) return;
    const skinned = obj as THREE.SkinnedMesh;
    if (skinned.isSkinnedMesh && skinned.geometry?.attributes.position) {
      skinned.skeleton?.update();
      const count = skinned.geometry.attributes.position.count;
      for (let i = 0; i < count; i += stride) {
        skinned.getVertexPosition(i, _skinTmpVec);
        _skinTmpVec.applyMatrix4(skinned.matrixWorld);
        box.expandByPoint(_skinTmpVec);
      }
      return;
    }
    const mesh = obj as THREE.Mesh;
    if (mesh.isMesh && mesh.geometry?.attributes.position) {
      const pos = mesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i += stride) {
        _skinTmpVec.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
        box.expandByPoint(_skinTmpVec);
      }
    }
  });

  return box;
}

/**
 * Tailors `david.glb`'s torso meshes (`Wolf3D_Outfit_Top`, `Wolf3D_Outfit_Bottom`,
 * `Wolf3D_Body`) with a smooth C2 waist/abdomen taper so male characters have a
 * clean, fit, natural silhouette without forward stomach bulge.
 */
function tailorDavidPhysique(root: THREE.Object3D): void {
  const targetMeshes = new Set([
    'Wolf3D_Outfit_Top',
    'Wolf3D_Outfit_Bottom',
    'Wolf3D_Body',
  ]);
  const yMin = 0.82;
  const yMax = 1.42;
  const ySpan = yMax - yMin;

  root.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh || !targetMeshes.has(mesh.name)) return;
    mesh.geometry = mesh.geometry.clone();
    mesh.geometry.userData.isPooled = true;
    const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
    if (!pos) return;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const absX = Math.abs(x);

      // Strictly inside torso cylinder (leaves T-pose arms/hands at |x| > 0.25 untouched)
      if (y <= yMin || y >= yMax || absX >= 0.238) continue;

      const phase = ((y - yMin) / ySpan) * Math.PI * 2;
      const waistBell = 0.5 * (1 - Math.cos(phase));
      const torsoMask = Math.min(1, Math.max(0, (0.238 - absX) / 0.055));
      const w = waistBell * torsoMask;

      const nextX = x * (1 - w * 0.125);
      const nextZ =
        z > 0.035
          ? z - w * (z - 0.035) * 0.45
          : z < -0.05
            ? z - w * (z + 0.05) * 0.12
            : z;

      pos.setXYZ(i, nextX, y, nextZ);
    }

    pos.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  });
}

function loadBaseTemplate(modelId: BaseModelId): Promise<LoadedModelTemplate> {
  const existing = templatePromises.get(modelId);
  if (existing) return existing;

  const url = MODEL_PATHS[modelId];
  const promise = loader.loadAsync(url).then((gltf) => {
    gltf.scene.traverse((node) => {
      if ((node as THREE.Bone).isBone) {
        node.name = node.name.replaceAll('mixamorig', '');
      }
      const mesh = node as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.frustumCulled = false;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.geometry) {
          mesh.geometry.userData.isPooled = true;
        }
      }
    });

    if (modelId === 'david') {
      tailorDavidPhysique(gltf.scene);
    }

    const armature = gltf.scene.getObjectByName('Armature') || gltf.scene;
    armature.scale.setScalar(1);
    armature.position.set(0, 0, 0);

    const retargetCfg = MODEL_RETARGETS[modelId];
    if (retargetCfg) {
      retargetRig(armature, retargetCfg);
    }

    armature.updateMatrixWorld(true);
    const hipsBone = armature.getObjectByName('Hips');
    const hipsWorld = new THREE.Vector3();
    if (hipsBone) {
      hipsBone.getWorldPosition(hipsWorld);
    }
    const restHipsY = hipsWorld.y > 0.4 ? hipsWorld.y : 1.005;

    // Measure true posed standing crown-to-sole height on a disposable clone
    const measureClone = SkeletonUtils.clone(armature);
    measureClone.traverse((n) => {
      const m = n as THREE.Mesh;
      if (!m.isMesh) return;
      const low = m.name.toLowerCase();
      if (low.includes('glasses') || low.includes('beard')) {
        m.visible = false;
      }
    });
    const refPose = compilePose(POSE_STANDING_RELAXED, false);
    applyCompiledPoseToRig(measureClone, refPose, restHipsY);
    const bounds = computeSkinnedBounds(measureClone, 2);
    const rawStandingHeight =
      Number.isFinite(bounds.max.y) && Number.isFinite(bounds.min.y)
        ? Math.max(1.2, bounds.max.y - bounds.min.y)
        : CANONICAL_STANDING_HEIGHT_M;
    const canonicalScale = CANONICAL_STANDING_HEIGHT_M / rawStandingHeight;

    return {
      armature,
      restHipsY,
      canonicalScale,
    };
  });

  templatePromises.set(modelId, promise);
  return promise;
}

function parseHexRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16) / 255,
    parseInt(clean.slice(2, 4), 16) / 255,
    parseInt(clean.slice(4, 6), 16) / 255,
  ];
}

function makeCanvasFromTexture(
  sourceTex: THREE.Texture,
  maxDim = 512
): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
} | null {
  if (typeof document === 'undefined' || !sourceTex.image) return null;
  const img = sourceTex.image as
    | HTMLImageElement
    | HTMLCanvasElement
    | ImageBitmap;
  const w = Math.min(maxDim, img.width || maxDim);
  const h = Math.min(maxDim, img.height || maxDim);
  if (!w || !h) return null;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.drawImage(img as CanvasImageSource, 0, 0, w, h);
  return { canvas, ctx, w, h };
}

function finalizeCanvasTexture(
  canvas: HTMLCanvasElement,
  sourceTex: THREE.Texture,
  cacheKey: string
): THREE.Texture {
  const nextTex = new THREE.CanvasTexture(canvas);
  nextTex.flipY = sourceTex.flipY;
  nextTex.colorSpace = THREE.SRGBColorSpace;
  nextTex.wrapS = sourceTex.wrapS;
  nextTex.wrapT = sourceTex.wrapT;
  nextTex.needsUpdate = true;
  recoloredTextureCache.set(cacheKey, nextTex);
  return nextTex;
}

/**
 * Seamlessly patches over printed brand text ("METAPERSON AVATARS" chest logo &
 * "AVATAR SDK" tag) on `avatarsdk.glb`'s knit sweater texture using surrounding
 * clean fabric rows before recoloring, leaving 0% ghosting and 100% real knit weave.
 */
function patchAvatarSdkLogoRegions(
  data: Uint8ClampedArray,
  w: number,
  h: number
): void {
  // Region 1: Chest "METAPERSON AVATARS" logo [u: 0.47..0.75, v: 0.57..0.67]
  const x0 = Math.floor(w * 0.465);
  const x1 = Math.ceil(w * 0.755);
  const y0 = Math.floor(h * 0.565);
  const y1 = Math.ceil(h * 0.675);
  const spanY = Math.max(1, y1 - y0);
  const feather = Math.max(3, Math.round(w * 0.015));

  for (let y = y0; y <= y1; y++) {
    const t = (y - y0) / spanY;
    const topSrcY = Math.max(0, Math.floor(h * 0.515) + ((y - y0) % Math.max(4, Math.floor(h * 0.035))));
    const botSrcY = Math.min(h - 1, Math.floor(h * 0.695) + ((y - y0) % Math.max(4, Math.floor(h * 0.035))));

    const wy =
      y - y0 < feather
        ? (y - y0) / feather
        : y1 - y < feather
          ? (y1 - y) / feather
          : 1;

    for (let x = x0; x <= x1; x++) {
      const wx =
        x - x0 < feather
          ? (x - x0) / feather
          : x1 - x < feather
            ? (x1 - x) / feather
            : 1;
      const blend = Math.min(1, wx * wy);
      const dstIdx = (y * w + x) * 4;
      const topIdx = (topSrcY * w + x) * 4;
      const botIdx = (botSrcY * w + x) * 4;

      for (let c = 0; c < 3; c++) {
        const cleanVal = data[topIdx + c]! * (1 - t) + data[botIdx + c]! * t;
        data[dstIdx + c] = Math.round(
          data[dstIdx + c]! * (1 - blend) + cleanVal * blend
        );
      }
    }
  }

  // Region 2: Bottom-right white "AVATAR SDK" woven tag [u: 0.80..1.00, v: 0.78..0.95]
  const tx0 = Math.floor(w * 0.8);
  const ty0 = Math.floor(h * 0.78);
  const ty1 = Math.min(h - 1, Math.ceil(h * 0.95));
  const refX = Math.floor(w * 0.62);
  const refY = Math.floor(h * 0.76);
  const refIdx = (refY * w + refX) * 4;
  for (let y = ty0; y <= ty1; y++) {
    for (let x = tx0; x < w; x++) {
      const idx = (y * w + x) * 4;
      data[idx] = data[refIdx]!;
      data[idx + 1] = data[refIdx + 1]!;
      data[idx + 2] = data[refIdx + 2]!;
    }
  }
}

/**
 * Luminance-preserving offscreen canvas texture recoloring for tops, bottoms, shoes, and hair.
 */
function buildLuminanceRecoloredTexture(
  sourceTex: THREE.Texture,
  targetHex: string,
  cacheKey: string,
  mode: 'standard' | 'avatarsdk-top' | 'brunette-sport' = 'standard'
): THREE.Texture {
  const cached = recoloredTextureCache.get(cacheKey);
  if (cached) return cached;

  const built = makeCanvasFromTexture(sourceTex, 512);
  if (!built) return sourceTex;
  const { canvas, ctx, w, h } = built;

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  if (mode === 'avatarsdk-top') {
    patchAvatarSdkLogoRegions(data, w, h);
  }

  let sumLum = 0;
  let count = 0;
  for (let i = 0; i < data.length; i += 16) {
    if (data[i + 3]! > 32) {
      const r = data[i]! / 255;
      const g = data[i + 1]! / 255;
      const b = data[i + 2]! / 255;
      sumLum += 0.2126 * r + 0.7152 * g + 0.0722 * b;
      count += 1;
    }
  }
  const meanLum = Math.max(
    0.16,
    Math.min(0.82, count > 0 ? sumLum / count : 0.45)
  );
  const [tr, tg, tb] = parseHexRgb(targetHex);

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i]! / 255;
    const g = data[i + 1]! / 255;
    const b = data[i + 2]! / 255;
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

    let ratio: number;
    if (mode === 'brunette-sport') {
      // Flatten high-saturation orange gym piping and pale gray shoulder yoke into smooth knit fabric
      const clampedLum = Math.max(
        meanLum * 0.88,
        Math.min(meanLum * 1.1, lum)
      );
      ratio = 0.96 + ((clampedLum - meanLum) / Math.max(0.18, meanLum)) * 0.22;
    } else {
      ratio = Math.pow(Math.max(0.05, lum) / meanLum, 0.72);
    }

    const specLift = Math.max(0, ratio - 1.18) * 0.1;
    data[i] = Math.round(Math.min(1, tr * ratio + specLift) * 255);
    data[i + 1] = Math.round(Math.min(1, tg * ratio + specLift) * 255);
    data[i + 2] = Math.round(Math.min(1, tb * ratio + specLift) * 255);
  }

  ctx.putImageData(imgData, 0, 0);
  return finalizeCanvasTexture(canvas, sourceTex, cacheKey);
}

/**
 * Tailors `avaturn.glb`'s combined suit/blouse atlas (`avaturn_look_0_material`)
 * so the crisp inner blouse stays warm ivory while the dark charcoal blazer & slacks
 * adopt warm editorial colors (`emma`).
 */
function buildAvaturnOutfitTexture(
  sourceTex: THREE.Texture,
  jacketHex: string,
  pantsHex: string,
  innerHex: string,
  cacheKey: string
): THREE.Texture {
  const cached = recoloredTextureCache.get(cacheKey);
  if (cached) return cached;

  const built = makeCanvasFromTexture(sourceTex, 512);
  if (!built) return sourceTex;
  const { canvas, ctx, w, h } = built;

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const [jr, jg, jb] = parseHexRgb(jacketHex);
  const [pr, pg, pb] = parseHexRgb(pantsHex);
  const [ir, ig, ib] = parseHexRgb(innerHex);

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4;
      const r = data[idx]! / 255;
      const g = data[idx + 1]! / 255;
      const b = data[idx + 2]! / 255;
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      if (lum > 0.5) {
        // Inner blouse & subtle buttons
        const shade = 0.86 + ((lum - 0.5) / 0.5) * 0.18;
        data[idx] = Math.round(Math.min(1, ir * shade) * 255);
        data[idx + 1] = Math.round(Math.min(1, ig * shade) * 255);
        data[idx + 2] = Math.round(Math.min(1, ib * shade) * 255);
      } else {
        // Unified tailored suit fabric across all UV islands so sleeves & trousers have zero UV seam
        const shade = Math.pow(Math.max(0.08, lum) / 0.22, 0.52);
        data[idx] = Math.round(Math.min(1, jr * shade) * 255);
        data[idx + 1] = Math.round(Math.min(1, jg * shade) * 255);
        data[idx + 2] = Math.round(Math.min(1, jb * shade) * 255);
      }
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return finalizeCanvasTexture(canvas, sourceTex, cacheKey);
}

/**
 * Radiant, highlight-preserving skin tone & baked hair tailoring.
 * Keeps bright facial highlights, natural cheek/lip rosiness, and clear skin texture
 * without muddy RGB darkening; on `avatarsdk.glb`, also harmonizes the baked hair &
 * ginger beard region to natural dark espresso/charcoal tones.
 */
function buildTailoredSkinTexture(
  sourceTex: THREE.Texture,
  spec: CastCharacterSpec,
  isAvatarSdkHead: boolean,
  cacheKey: string
): THREE.Texture {
  const cached = recoloredTextureCache.get(cacheKey);
  if (cached) return cached;

  const built = makeCanvasFromTexture(sourceTex, 512);
  if (!built) return sourceTex;
  const { canvas, ctx, w, h } = built;

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const gamma = spec.skinTone?.gamma ?? 1.0;
  const [wr, wg, wb] = spec.skinTone?.warmth ?? [1, 1, 1];
  const [hr, hg, hb] = parseHexRgb(spec.hairColor ?? '#25201e');
  const stubbleKeep = spec.stubbleStrength ?? 0.5;

  // Measure skin cheek reference on avatarsdk head so softened stubble blends naturally
  const cheekSampleIdx = (Math.floor(h * 0.38) * w + Math.floor(w * 0.37)) * 4;
  const cheekR = (data[cheekSampleIdx] ?? 218) / 255;
  const cheekG = (data[cheekSampleIdx + 1] ?? 172) / 255;
  const cheekB = (data[cheekSampleIdx + 2] ?? 148) / 255;

  for (let y = 0; y < h; y++) {
    const v = y / h;
    for (let x = 0; x < w; x++) {
      const u = x / w;
      const idx = (y * w + x) * 4;
      if (data[idx + 3]! < 16) continue;

      let r = data[idx]! / 255;
      let g = data[idx + 1]! / 255;
      let b = data[idx + 2]! / 255;
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;

      if (isAvatarSdkHead) {
        // Detect baked hair crown/sides (`v < 0.44` outside central forehead face oval)
        const inCentralFace =
          u > 0.27 && u < 0.73 && v > 0.14 && v < 0.66;
        const isScalpHair = !inCentralFace && v < 0.47 && lum < 0.52;
        // Detect baked ginger beard/mustache pixels on lower jaw (exclude rosy lips right around center mouth)
        const inMouthOval =
          Math.hypot((u - 0.5) / 0.075, (v - 0.515) / 0.042) < 1.0;
        const isBeardRegion =
          u > 0.28 &&
          u < 0.72 &&
          v > 0.42 &&
          v < 0.65 &&
          !inMouthOval &&
          lum < 0.5 &&
          r - b > 0.08;

        if (isScalpHair) {
          const hairShade = Math.pow(Math.max(0.05, lum) / 0.28, 0.72);
          r = Math.min(1, hr * hairShade);
          g = Math.min(1, hg * hairShade);
          b = Math.min(1, hb * hairShade);
          data[idx] = Math.round(r * 255);
          data[idx + 1] = Math.round(g * 255);
          data[idx + 2] = Math.round(b * 255);
          continue;
        }

        if (isBeardRegion) {
          const beardMask = Math.min(1, Math.max(0, (0.5 - lum) / 0.24));
          const darkNeutralR = hr * (lum / 0.26);
          const darkNeutralG = hg * (lum / 0.26);
          const darkNeutralB = hb * (lum / 0.26);
          const targetR =
            cheekR * (1 - stubbleKeep) + darkNeutralR * stubbleKeep;
          const targetG =
            cheekG * (1 - stubbleKeep) + darkNeutralG * stubbleKeep;
          const targetB =
            cheekB * (1 - stubbleKeep) + darkNeutralB * stubbleKeep;
          r = r * (1 - beardMask * 0.85) + targetR * (beardMask * 0.85);
          g = g * (1 - beardMask * 0.85) + targetG * (beardMask * 0.85);
          b = b * (1 - beardMask * 0.85) + targetB * (beardMask * 0.85);
        }
      }

      // Apply highlight-preserving warm gamma skin curve
      r = Math.min(1, Math.pow(Math.max(0, r), gamma) * wr);
      g = Math.min(1, Math.pow(Math.max(0, g), gamma) * wg);
      b = Math.min(1, Math.pow(Math.max(0, b), gamma) * wb);

      data[idx] = Math.round(r * 255);
      data[idx + 1] = Math.round(g * 255);
      data[idx + 2] = Math.round(b * 255);
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return finalizeCanvasTexture(canvas, sourceTex, cacheKey);
}

export interface InstantiatedActor3D {
  key: AvatarKey;
  spec: CastCharacterSpec;
  /** Outer wrapper positioned & rotated on the stage floor */
  group: THREE.Group;
  /** Cloned armature root */
  armature: THREE.Object3D;
  /** Skeleton's native rest Hips Y height for proportional leg/seat posing */
  restHipsY: number;
  /** Quick bone lookup map */
  bones: Record<string, THREE.Bone>;
  /** All meshes carrying facial morph target dictionaries */
  morphMeshes: THREE.Mesh[];
}

export async function createCastActor3D(
  avatar?: AvatarKey,
  who?: string,
  speakerIndex?: number
): Promise<InstantiatedActor3D> {
  const resolvedKey = resolveAvatarKey(avatar, who, speakerIndex);
  const spec = CAST_SPECS[resolvedKey];
  const baseTemplate = await loadBaseTemplate(spec.baseModel);

  const armature = SkeletonUtils.clone(baseTemplate.armature);
  const bones: Record<string, THREE.Bone> = {};
  const morphMeshes: THREE.Mesh[] = [];

  armature.traverse((node) => {
    if ((node as THREE.Bone).isBone) {
      bones[node.name] = node as THREE.Bone;
    }

    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;

    mesh.frustumCulled = false;
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    const lowerMesh = mesh.name.toLowerCase();
    if (lowerMesh.includes('glasses')) {
      mesh.visible = spec.glasses;
      if (!spec.glasses) return;
    }
    if (lowerMesh.includes('beard')) {
      mesh.visible = spec.beard;
      if (!spec.beard) return;
    }

    const applyMatCustomization = (origMat: THREE.Material): THREE.Material => {
      const matName = (origMat.name || mesh.name || '').toLowerCase();
      const matCacheKey = `${spec.baseModel}:${spec.key}:${mesh.name}:${matName}`;
      const cachedMat = actorMaterialCache.get(matCacheKey);
      if (cachedMat) return cachedMat;

      const mat = origMat.clone() as THREE.MeshStandardMaterial;
      mat.userData.isPooled = true;

      if (matName.includes('avaturn_look_0') && spec.topColor) {
        if (mat.map) {
          mat.map = buildAvaturnOutfitTexture(
            mat.map,
            spec.topColor,
            spec.bottomColor ?? '#3b4b5e',
            spec.innerColor ?? '#fbf6ee',
            `${spec.baseModel}:${spec.key}:look0`
          );
        }
        mat.roughness = 0.72;
      } else if (
        spec.topColor &&
        (matName.includes('outfit_top') || matName === 'outfit_top')
      ) {
        if (mat.map) {
          const mode =
            spec.baseModel === 'avatarsdk'
              ? 'avatarsdk-top'
              : spec.baseModel === 'brunette'
                ? 'brunette-sport'
                : 'standard';
          mat.map = buildLuminanceRecoloredTexture(
            mat.map,
            spec.topColor,
            `${spec.baseModel}:${spec.key}:top`,
            mode
          );
        } else {
          mat.color.set(spec.topColor);
        }
        mat.roughnessMap = null;
        mat.metalnessMap = null;
        mat.roughness = 0.82;
        mat.metalness = 0.02;
      } else if (
        spec.bottomColor &&
        (matName.includes('outfit_bottom') || matName === 'outfit_bottom')
      ) {
        if (mat.map) {
          const mode =
            spec.baseModel === 'brunette' ? 'brunette-sport' : 'standard';
          mat.map = buildLuminanceRecoloredTexture(
            mat.map,
            spec.bottomColor,
            `${spec.baseModel}:${spec.key}:bottom`,
            mode
          );
        } else {
          mat.color.set(spec.bottomColor);
        }
        mat.roughnessMap = null;
        mat.metalnessMap = null;
        mat.roughness = 0.86;
        mat.metalness = 0.02;
      } else if (
        spec.shoeColor &&
        (matName.includes('footwear') || matName.includes('shoes'))
      ) {
        if (mat.map) {
          mat.map = buildLuminanceRecoloredTexture(
            mat.map,
            spec.shoeColor,
            `${spec.baseModel}:${spec.key}:shoes`,
            spec.baseModel === 'brunette' ? 'brunette-sport' : 'standard'
          );
        } else {
          mat.color.set(spec.shoeColor);
        }
        mat.roughness = 0.68;
      } else if (
        spec.hairColor &&
        (matName.includes('hair') || matName.includes('beard'))
      ) {
        if (mat.map) {
          mat.map = buildLuminanceRecoloredTexture(
            mat.map,
            spec.hairColor,
            `${spec.baseModel}:${spec.key}:hair:${matName}`
          );
        } else {
          mat.color.set(spec.hairColor);
        }
        mat.roughness = 0.58;
      } else if (
        matName.includes('skin') ||
        matName === 'body' ||
        matName === 'head' ||
        matName.includes('wolf3d_body') ||
        matName.includes('avatarhead') ||
        matName.includes('avatarbody')
      ) {
        const isAvatarSdkHead =
          spec.baseModel === 'avatarsdk' && matName.includes('avatarhead');
        if (mat.map && (spec.skinTone || isAvatarSdkHead)) {
          mat.map = buildTailoredSkinTexture(
            mat.map,
            spec,
            isAvatarSdkHead,
            `${spec.baseModel}:${spec.key}:skin:${matName}`
          );
        }
        mat.color.set('#ffffff');
        mat.roughness = 0.5;
        mat.metalness = 0.01;
        mat.envMapIntensity = 0.82;
      } else if (
        matName.includes('eye') &&
        !matName.includes('lash') &&
        !matName.includes('ao')
      ) {
        mat.roughness = 0.06;
        mat.metalness = 0.02;
        mat.envMapIntensity = 1.45;
      } else if (matName.includes('teeth')) {
        mat.roughness = 0.26;
      } else if (matName.includes('glasses')) {
        mat.roughness = 0.24;
        mat.metalness = 0.35;
      }

      actorMaterialCache.set(matCacheKey, mat);
      return mat;
    };

    if (Array.isArray(mesh.material)) {
      mesh.material = mesh.material.map(applyMatCustomization);
    } else if (mesh.material) {
      mesh.material = applyMatCustomization(mesh.material);
    }

    if (
      mesh.morphTargetDictionary &&
      mesh.morphTargetInfluences &&
      Object.keys(mesh.morphTargetDictionary).length > 0
    ) {
      mesh.morphTargetInfluences = new Array(
        mesh.morphTargetInfluences.length
      ).fill(0);
      morphMeshes.push(mesh);
    }
  });

  const group = new THREE.Group();
  group.scale.setScalar(baseTemplate.canonicalScale * spec.heightScale);
  group.add(armature);

  return {
    key: resolvedKey,
    spec,
    group,
    armature,
    restHipsY: baseTemplate.restHipsY,
    bones,
    morphMeshes,
  };
}
