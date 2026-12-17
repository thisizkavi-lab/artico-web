/**
 * Real-time Three.js 3D Language-Institute Classroom & Pixar Classmate Animation Engine
 * for Artico's Rehearsal Studio.
 *
 * - Renders a warm, sunlit language-school study desk & cozy classroom background with
 *   subtle per-scene contextual cues (`cafe`, `office`, `dining`, `transit`, `clinic`, `home`).
 * - Loads our 4 sculpted half-body Pixar-style classmates (`hana`, `clara`, `ken`, `liam`)
 *   with ArrayBuffer caching so switching roles/scenes is instantaneous.
 * - Drives smooth synchronized lip-sync (blending forced-aligned `timings.json` envelope
 *   with `lipsyncEn.ts` English phoneme visemes + `jaw` bone sync for teeth/tongue).
 * - Solves two-bone world-space arm IK + finger articulation for expressive speaking gestures
 *   (friendly greeting wave, inviting open-palm beats, empathetic softening) and alive
 *   attentive listening reactions (breathing, natural blinking, eye contact, subtle nods).
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  buildVisemeTimeline,
  OCULUS_VISEME_KEYS,
  sampleVisemeWeights,
  type OculusViseme,
  type VisemeTimeline,
} from '../study/stage3d/lipsyncEn';
import { mouthAt, type Track } from '../study/ink/direction';
import { CLASSMATES, type ClassmateId, type ClassroomMood } from './rehearsalCast';

export interface RehearsalFrameInput {
  speaking: boolean;
  spokenText: string;
  turnIndex: number;
  tAudio: number;
  audioDuration: number;
  track?: Track;
  reducedMotion: boolean;
}

interface LoadedClassmate {
  id: ClassmateId;
  root: THREE.Group;
  bones: Record<string, THREE.Bone>;
  restQuat: Record<string, THREE.Quaternion>;
  morphMeshes: THREE.Mesh[];
  smoothedMorphs: Record<string, number>;
  eyeWorldY: number;
  shoulderWorldY: number;
  shoulderHalfW: number;
  /** Live smoothed IK wrist targets & pose blend state */
  armState: {
    leftTarget: THREE.Vector3;
    rightTarget: THREE.Vector3;
    leftCurl: number;
    rightCurl: number;
    leftPalmUp: number;
    rightPalmUp: number;
    speakEnergy: number;
    jawAngle: number;
  };
}

interface MoodRig {
  keyColor: number;
  keyIntensity: number;
  fillColor: number;
  fillIntensity: number;
  bgColor: number;
  windowTint: number;
  props: THREE.Group;
}

const EYE_TARGET_Y = 1.34;
const DESK_TOP_Y = 0.88;
const MODEL_BUFFER_CACHE = new Map<ClassmateId, Promise<ArrayBuffer>>();

function lookupBone(bones: Record<string, THREE.Bone>, name: string): THREE.Bone | undefined {
  return bones[name] ?? bones[name.replace(/\./g, '')] ?? bones[name.replace(/\./g, '_')];
}

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _vD = new THREE.Vector3();
const _qA = new THREE.Quaternion();
const _qB = new THREE.Quaternion();
const _qParent = new THREE.Quaternion();
const _qParentInv = new THREE.Quaternion();
const _m4 = new THREE.Matrix4();

function resolveModelUrl(relPath: string): string {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  return `${base}${relPath.replace(/^\/+/, '')}`;
}

function fetchClassmateBuffer(id: ClassmateId): Promise<ArrayBuffer> {
  const existing = MODEL_BUFFER_CACHE.get(id);
  if (existing) return existing.then((buf) => buf.slice(0));
  const url = resolveModelUrl(CLASSMATES[id].modelFile);
  const pending = fetch(url).then((res) => {
    if (!res.ok) throw new Error(`Failed to fetch ${url} (${res.status})`);
    return res.arrayBuffer();
  });
  MODEL_BUFFER_CACHE.set(id, pending);
  return pending.then((buf) => buf.slice(0));
}

function worldPos(obj: THREE.Object3D, out = new THREE.Vector3()): THREE.Vector3 {
  return obj.getWorldPosition(out);
}

function applyWorldDelta(bone: THREE.Bone, worldDelta: THREE.Quaternion): void {
  if (!bone.parent) return;
  bone.parent.getWorldQuaternion(_qParent);
  _qParentInv.copy(_qParent).invert();
  _qA.copy(_qParentInv).multiply(worldDelta).multiply(_qParent);
  bone.quaternion.premultiply(_qA);
  bone.updateMatrixWorld(true);
}

function aimBoneAt(bone: THREE.Bone, child: THREE.Bone, targetWorld: THREE.Vector3): void {
  const pBone = worldPos(bone, _vA);
  const pChild = worldPos(child, _vB);
  const curDir = pChild.sub(pBone);
  if (curDir.lengthSq() < 1e-8) return;
  curDir.normalize();

  const goalDir = _vC.copy(targetWorld).sub(pBone);
  if (goalDir.lengthSq() < 1e-8) return;
  goalDir.normalize();

  _qB.setFromUnitVectors(curDir, goalDir);
  applyWorldDelta(bone, _qB);
}

function damp(current: number, target: number, lambda: number, dt: number): number {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function dampVec3(cur: THREE.Vector3, target: THREE.Vector3, lambda: number, dt: number): void {
  const alpha = 1 - Math.exp(-lambda * dt);
  cur.lerp(target, alpha);
}

/**
 * Two-bone world-space arm IK solver tailored for MPFB2's clean `upperarm01 -> lowerarm01 -> wrist`
 * chain with smooth palm orientation and natural 5-finger curl.
 */
function solveArmIK(
  actor: LoadedClassmate,
  side: 'L' | 'R',
  targetWorld: THREE.Vector3,
  palmUp: number,
  wristWaveZ: number,
  fingerCurl: number
): void {
  const sgn = side === 'L' ? 1 : -1;
  const upper = lookupBone(actor.bones, `upperarm01.${side}`);
  const fore = lookupBone(actor.bones, `lowerarm01.${side}`);
  const wrist = lookupBone(actor.bones, `wrist.${side}`);
  if (!upper || !fore || !wrist) return;

  const shoulderPos = worldPos(upper, new THREE.Vector3());
  const elbowRestPos = worldPos(fore, new THREE.Vector3());
  const wristRestPos = worldPos(wrist, new THREE.Vector3());
  const upperLen = Math.max(0.18, shoulderPos.distanceTo(elbowRestPos));
  const foreLen = Math.max(0.16, elbowRestPos.distanceTo(wristRestPos));

  const toTarget = targetWorld.clone().sub(shoulderPos);
  const maxReach = upperLen + foreLen - 0.008;
  const minReach = Math.abs(upperLen - foreLen) + 0.04;
  const dist = THREE.MathUtils.clamp(toTarget.length(), minReach, maxReach);
  const dir = toTarget.normalize();

  // Natural outward-down-back elbow pole vector so elbows never chicken-wing awkwardly
  const pole = new THREE.Vector3(sgn * 0.56, -0.84, -0.34).normalize();
  const bend = pole.addScaledVector(dir, -pole.dot(dir));
  if (bend.lengthSq() < 1e-6) bend.set(sgn, -1, 0);
  bend.normalize();

  const along = (dist * dist + upperLen * upperLen - foreLen * foreLen) / (2 * dist);
  const perp = Math.sqrt(Math.max(0, upperLen * upperLen - along * along));
  const elbowWorld = shoulderPos
    .clone()
    .addScaledVector(dir, along)
    .addScaledVector(bend, perp);

  aimBoneAt(upper, fore, elbowWorld);
  const clampedWrist = shoulderPos.clone().addScaledVector(dir, dist);
  aimBoneAt(fore, wrist, clampedWrist);

  // Subtle natural forearm pronation/supination & wrist pitch/wave!
  const lowerTwist = lookupBone(actor.bones, `lowerarm02.${side}`);
  if (lowerTwist) {
    // Turn palm softly open/upward when explaining or waving!
    _qB.setFromAxisAngle(_vD.set(0, 1, 0), sgn * (0.25 - palmUp * 0.85));
    lowerTwist.quaternion.multiply(_qB);
    lowerTwist.updateMatrixWorld(true);
  }

  // Gentle wrist pitch & wave tilt
  _qB.setFromEuler(new THREE.Euler(palmUp * 0.16, 0, wristWaveZ));
  wrist.quaternion.multiply(_qB);
  wrist.updateMatrixWorld(true);

  // Soft natural finger curl on all 5 fingers (`finger1` = thumb, `finger2..5` = index..pinky)
  for (let f = 1; f <= 5; f++) {
    const isThumb = f === 1;
    const spreadCurl = isThumb ? fingerCurl * 0.42 : fingerCurl * (0.85 + (f - 2) * 0.12);
    for (let seg = 1; seg <= 3; seg++) {
      const fb = lookupBone(actor.bones, `finger${f}-${seg}.${side}`);
      if (!fb) continue;
      const segWeight = seg === 1 ? 0.85 : seg === 2 ? 1.05 : 0.70;
      const angle = spreadCurl * segWeight;
      if (isThumb) {
        _qB.setFromEuler(new THREE.Euler(angle * 0.35, 0, -sgn * angle * 0.55));
      } else {
        _qB.setFromEuler(new THREE.Euler(angle, 0, 0));
      }
      fb.quaternion.multiply(_qB);
    }
  }
}

function makeMat(color: number, roughness = 0.82, metalness = 0.0): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function makeRoundedBox(w: number, h: number, d: number, mat: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/**
 * Build the shared warm sunlit language-institute classroom studio AND the 6 subtle
 * contextual desk prop sets so every scene feels grounded in the same cozy rehearsal room
 * while quietly nodding to its textbook scenario.
 */
function buildClassroomEnvironment(scene: THREE.Scene): {
  keyLight: THREE.DirectionalLight;
  fillLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  windowGlowMat: THREE.MeshStandardMaterial;
  moods: Record<ClassroomMood, MoodRig>;
} {
  // 1) Warm sunlit 3-point Pixar portrait lighting
  const hemiLight = new THREE.HemisphereLight(0xfff6e9, 0xd8c3a8, 0.72);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.85);
  keyLight.position.set(-1.35, 2.25, 1.85);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.4;
  keyLight.shadow.camera.far = 6.0;
  keyLight.shadow.camera.left = -1.2;
  keyLight.shadow.camera.right = 1.2;
  keyLight.shadow.camera.top = 1.2;
  keyLight.shadow.camera.bottom = -1.2;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.radius = 3.5;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdbe8f8, 0.62);
  fillLight.position.set(1.65, 1.55, 1.45);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe4bc, 0.92);
  rimLight.position.set(0.65, 2.05, -1.25);
  scene.add(rimLight);

  // 2) Shared cozy language-school classroom architecture
  const room = new THREE.Group();
  scene.add(room);

  const wallMat = makeMat(0xefe6d7, 0.94);
  const wainscotMat = makeMat(0xcfa980, 0.80);
  const oakMat = makeMat(0xb98a5b, 0.68);
  const oakDarkMat = makeMat(0x8c623d, 0.74);
  const frameMat = makeMat(0xded3c1, 0.82);

  // Warm plaster back wall
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(5.5, 3.6), wallMat);
  backWall.position.set(0, 1.65, -1.18);
  backWall.receiveShadow = true;
  room.add(backWall);

  // Lower oak wainscot & chair rail along back wall
  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.96, 0.04), wainscotMat);
  wainscot.position.set(0, 0.48, -1.16);
  wainscot.receiveShadow = true;
  room.add(wainscot);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.045, 0.065), oakMat);
  rail.position.set(0, 0.96, -1.15);
  room.add(rail);

  // Sunlit classroom window on viewer-left back wall (casts warm daylight ambiance!)
  const winGroup = new THREE.Group();
  winGroup.position.set(-0.98, 1.52, -1.14);
  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff8ea,
    emissive: 0xffe9c4,
    emissiveIntensity: 0.72,
    roughness: 0.25,
  });
  const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.08), windowGlowMat);
  winGroup.add(winGlass);
  // Crisp timber window outer frame & mullions
  for (const [w, h, x, y] of [
    [0.84, 0.055, 0, 0.56],
    [0.84, 0.065, 0, -0.56],
    [0.055, 1.16, -0.40, 0],
    [0.055, 1.16, 0.40, 0],
    [0.76, 0.030, 0, 0.06],
    [0.030, 1.08, 0, 0],
  ] as const) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), frameMat);
    bar.position.set(x, y, 0.02);
    winGroup.add(bar);
  }
  room.add(winGroup);

  // Shallow classroom oak bookshelf on viewer-left-mid with muted textbooks & potted plant!
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-0.56, 0.98, -1.04);
  for (const sy of [0.22, 0.54]) {
    const plank = makeRoundedBox(0.56, 0.026, 0.18, oakMat);
    plank.position.set(0, sy, 0);
    shelfGroup.add(plank);
  }
  // Muted hardcover language books on lower shelf
  const bookPalette = [0x4c6882, 0xc77d56, 0x62806d, 0xd4a653, 0x8d6c7c, 0x5c758e];
  let bx = -0.22;
  for (let i = 0; i < bookPalette.length; i++) {
    const bw = 0.028 + (i % 2) * 0.008;
    const bh = 0.15 + (i % 3) * 0.022;
    const bk = makeRoundedBox(bw, bh, 0.12, makeMat(bookPalette[i]!, 0.78));
    bk.position.set(bx + bw * 0.5, 0.233 + bh * 0.5, 0.01);
    if (i === bookPalette.length - 1) {
      bk.rotation.z = -0.18;
      bk.position.x += 0.022;
    }
    shelfGroup.add(bk);
    bx += bw + 0.004;
  }
  // Cute terracotta potted houseplant on upper shelf
  const potMat = makeMat(0xc47352, 0.80);
  const leafMat = makeMat(0x4f7a57, 0.68);
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.038, 0.082, 16), potMat);
  pot.position.set(0.14, 0.594, 0.01);
  shelfGroup.add(pot);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.3;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), leafMat);
    leaf.scale.set(0.55, 1.35, 0.35);
    leaf.position.set(0.14 + Math.cos(ang) * 0.038, 0.662 + (i % 2) * 0.018, 0.01 + Math.sin(ang) * 0.032);
    leaf.rotation.set(Math.sin(ang) * 0.45, ang, -Math.cos(ang) * 0.52);
    shelfGroup.add(leaf);
  }
  // Stacked horizontal study books next to plant
  const stackA = makeRoundedBox(0.16, 0.026, 0.12, makeMat(0xdfe4e8, 0.85));
  stackA.position.set(-0.11, 0.566, 0.01);
  shelfGroup.add(stackA);
  const stackB = makeRoundedBox(0.14, 0.022, 0.11, makeMat(0xd6a154, 0.82));
  stackB.position.set(-0.10, 0.590, 0.01);
  stackB.rotation.y = 0.08;
  shelfGroup.add(stackB);
  room.add(shelfGroup);

  // Warm classroom cork pinboard on viewer-right back wall with subtle pinned study notes!
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0.64, 1.48, -1.14);
  const boardFrame = makeRoundedBox(0.68, 0.50, 0.032, oakMat);
  boardGroup.add(boardFrame);
  const cork = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.44, 0.024), makeMat(0xc59f75, 0.92));
  cork.position.z = 0.008;
  boardGroup.add(cork);
  const cardColors = [0xf8f3e6, 0xe7efe9, 0xf6e9dc, 0xe8eef6];
  const cardCoords: Array<[number, number, number, number, number]> = [
    [-0.17, 0.08, 0.16, 0.19, -0.04],
    [0.04, 0.10, 0.18, 0.15, 0.03],
    [0.20, -0.06, 0.14, 0.18, -0.05],
    [-0.08, -0.10, 0.19, 0.12, 0.02],
  ];
  cardCoords.forEach(([cx, cy, cw, ch, rot], idx) => {
    const card = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, 0.005), makeMat(cardColors[idx % cardColors.length]!, 0.90));
    card.position.set(cx, cy, 0.023);
    card.rotation.z = rot;
    boardGroup.add(card);
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), makeMat(idx % 2 === 0 ? 0xc85c48 : 0x3f6894, 0.45));
    pin.position.set(cx, cy + ch * 0.36, 0.028);
    boardGroup.add(pin);
  });
  room.add(boardGroup);

  // Sleek low wooden classroom chair backrest (sits neatly behind mid-back, never towering over head!)
  const chairBack = makeRoundedBox(0.38, 0.24, 0.036, oakDarkMat);
  chairBack.position.set(0, 0.99, -0.22);
  room.add(chairBack);
  for (const sx of [-0.15, 0.15]) {
    const post = makeRoundedBox(0.028, 0.34, 0.028, oakDarkMat);
    post.position.set(sx, 0.86, -0.22);
    room.add(post);
  }

  // 3) Matte warm oak study desk right in front of the classmate (clearly visible in lower foreground!)
  const desk = makeRoundedBox(2.2, 0.050, 0.64, oakMat);
  desk.position.set(0, DESK_TOP_Y - 0.025, 0.44);
  room.add(desk);

  const deskApron = makeRoundedBox(2.1, 0.38, 0.56, oakDarkMat);
  deskApron.position.set(0, DESK_TOP_Y - 0.24, 0.44);
  room.add(deskApron);

  // Shared anchor on EVERY classroom desk: open Artico English textbook + pen (viewer-right foreground!)
  const textbook = new THREE.Group();
  textbook.position.set(0.25, DESK_TOP_Y, 0.34);
  textbook.rotation.y = -0.16;
  const cover = makeRoundedBox(0.26, 0.010, 0.19, makeMat(0x2e4a6d, 0.80));
  cover.position.y = 0.005;
  textbook.add(cover);
  const pageL = makeRoundedBox(0.118, 0.011, 0.175, makeMat(0xf8f3e8, 0.92));
  pageL.position.set(-0.062, 0.014, 0);
  pageL.rotation.z = 0.03;
  textbook.add(pageL);
  const pageR = makeRoundedBox(0.118, 0.011, 0.175, makeMat(0xf5efe2, 0.92));
  pageR.position.set(0.062, 0.014, 0);
  pageR.rotation.z = -0.03;
  textbook.add(pageR);
  // Subtle printed text lines on pages
  const inkMat = makeMat(0x7c8694, 0.95);
  for (let i = 0; i < 4; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.0015, 0.006), inkMat);
    line.position.set(-0.062, 0.021, -0.045 + i * 0.028);
    textbook.add(line);
  }
  const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.135, 10), makeMat(0x3a4d62, 0.48, 0.15));
  pen.rotation.set(Math.PI / 2, 0, 0.32);
  pen.position.set(0.16, 0.006, 0.02);
  textbook.add(pen);
  room.add(textbook);

  // 4) Subtle contextual desk props per ClassroomMood (placed neatly on viewer-left of desk!)
  const makeMug = (bodyColor: number, x: number, z: number): THREE.Group => {
    const g = new THREE.Group();
    g.position.set(x, DESK_TOP_Y, z);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.034, 0.088, 18), makeMat(bodyColor, 0.42));
    body.position.y = 0.044;
    body.castShadow = true;
    g.add(body);
    const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.005, 16), makeMat(0x3c2315, 0.25));
    coffee.position.y = 0.082;
    g.add(coffee);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.006, 8, 16, Math.PI), makeMat(bodyColor, 0.42));
    handle.position.set(0.038, 0.046, 0);
    handle.rotation.z = -Math.PI / 2;
    g.add(handle);
    return g;
  };

  const makeProps = (kind: ClassroomMood): THREE.Group => {
    const g = new THREE.Group();
    if (kind === 'cafe') {
      g.add(makeMug(0xf4ece0, -0.26, 0.29));
      // Small folded wooden café menu card
      const card = makeRoundedBox(0.09, 0.11, 0.008, makeMat(0xd4b68c, 0.85));
      card.position.set(-0.37, DESK_TOP_Y + 0.052, 0.24);
      card.rotation.set(-0.18, 0.38, 0);
      g.add(card);
    } else if (kind === 'office') {
      // Sleek matte silver-graphite laptop edge on viewer-left
      const lap = new THREE.Group();
      lap.position.set(-0.32, DESK_TOP_Y, 0.28);
      lap.rotation.y = 0.44;
      const base = makeRoundedBox(0.24, 0.009, 0.17, makeMat(0xc8ced6, 0.36, 0.55));
      base.position.y = 0.0045;
      lap.add(base);
      const lid = makeRoundedBox(0.24, 0.16, 0.007, makeMat(0xb8c0ca, 0.38, 0.55));
      lid.position.set(0, 0.082, -0.082);
      lid.rotation.x = -0.18;
      lap.add(lid);
      g.add(lap);
    } else if (kind === 'dining') {
      // Warm terracotta teacup on saucer
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.044, 0.010, 18), makeMat(0xf4efe7, 0.40));
      saucer.position.set(-0.27, DESK_TOP_Y + 0.005, 0.29);
      g.add(saucer);
      const cup = makeMug(0xc97b58, -0.27, 0.29);
      cup.scale.set(0.86, 0.72, 0.86);
      cup.position.y = DESK_TOP_Y + 0.008;
      g.add(cup);
    } else if (kind === 'transit') {
      // Kraft takeaway coffee cup with sage sleeve + folded city map card
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.028, 0.112, 16), makeMat(0xf4efe8, 0.80));
      cup.position.set(-0.27, DESK_TOP_Y + 0.056, 0.29);
      g.add(cup);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.033, 0.042, 16), makeMat(0xbc9163, 0.88));
      sleeve.position.set(-0.27, DESK_TOP_Y + 0.052, 0.29);
      g.add(sleeve);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.038, 0.014, 16), makeMat(0xf7f5f0, 0.50));
      lid.position.set(-0.27, DESK_TOP_Y + 0.118, 0.29);
      g.add(lid);
    } else if (kind === 'clinic') {
      // Calm glass of water + tidy light-slate clipboard
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.027, 0.095, 16),
        new THREE.MeshStandardMaterial({ color: 0xd9eef5, roughness: 0.18, transparent: true, opacity: 0.72 })
      );
      glass.position.set(-0.26, DESK_TOP_Y + 0.048, 0.29);
      g.add(glass);
    } else {
      // Cozy home/classroom default: sage-cream ceramic mug + wooden pencil tumbler
      g.add(makeMug(0xd9e1d8, -0.27, 0.29));
    }
    g.visible = false;
    room.add(g);
    return g;
  };

  const moods: Record<ClassroomMood, MoodRig> = {
    home: { keyColor: 0xfff1dc, keyIntensity: 1.85, fillColor: 0xdbe8f8, fillIntensity: 0.64, bgColor: 0xe6dccb, windowTint: 0xffe9c4, props: makeProps('home') },
    cafe: { keyColor: 0xffebd0, keyIntensity: 1.92, fillColor: 0xe4e8f4, fillIntensity: 0.60, bgColor: 0xe9dbc8, windowTint: 0xffe2b5, props: makeProps('cafe') },
    office: { keyColor: 0xfff7ec, keyIntensity: 1.82, fillColor: 0xd8e8fa, fillIntensity: 0.72, bgColor: 0xe3e0d8, windowTint: 0xfff2dc, props: makeProps('office') },
    dining: { keyColor: 0xffe5c2, keyIntensity: 1.88, fillColor: 0xdfe4f2, fillIntensity: 0.58, bgColor: 0xe6d6c3, windowTint: 0xffd9a3, props: makeProps('dining') },
    transit: { keyColor: 0xfff6e8, keyIntensity: 1.85, fillColor: 0xd6e8fb, fillIntensity: 0.68, bgColor: 0xe2dfd7, windowTint: 0xfff0d6, props: makeProps('transit') },
    clinic: { keyColor: 0xfff9f0, keyIntensity: 1.78, fillColor: 0xd9eef7, fillIntensity: 0.76, bgColor: 0xe4e6e3, windowTint: 0xf6f9fc, props: makeProps('clinic') },
  };

  return { keyLight, fillLight, hemiLight, windowGlowMat, moods };
}

/** Detect natural conversational intent from spoken text for expressive Pixar acting */
function analyzeTurnIntent(text: string, turnIndex: number): {
  isGreeting: boolean;
  isQuestion: boolean;
  isEmpathy: boolean;
} {
  const low = text.toLowerCase();
  const isGreeting =
    turnIndex <= 1 &&
    /\b(morning|good morning|afternoon|evening|hi\b|hey\b|hello|how'?s it going|how are you|good to see|nice to meet|long time)\b/.test(low);
  const isQuestion = low.includes('?');
  const isEmpathy = /\b(sorry|afraid|actually|unfortunately|maybe|not sure|tough|busy|oh no|honestly|well,)\b/.test(low);
  return { isGreeting, isQuestion, isEmpathy };
}

export class RehearsalClassroomController {
  private readonly canvas: HTMLCanvasElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly pmrem: THREE.PMREMGenerator;
  private readonly envRT: THREE.WebGLRenderTarget;
  private readonly envRig: ReturnType<typeof buildClassroomEnvironment>;
  private readonly actorContainer = new THREE.Group();
  private readonly loader = new GLTFLoader();

  private activeActor: LoadedClassmate | null = null;
  private actorCache = new Map<ClassmateId, LoadedClassmate>();
  private loadingId: ClassmateId | null = null;
  private disposed = false;

  private activeMood: ClassroomMood = 'home';
  private cachedText = '';
  private cachedTimeline: VisemeTimeline | null = null;
  private readonly visemeScratch: Record<OculusViseme, number> = {
    sil: 0, PP: 0, FF: 0, TH: 0, DD: 0, kk: 0, CH: 0, SS: 0, nn: 0, RR: 0, aa: 0, E: 0, I: 0, O: 0, U: 0,
  };

  private lastTimeSec = performance.now() / 1000;
  private nextBlinkSec = performance.now() / 1000 + 2.4;
  private blinkEndSec = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true, // required so RehearsalRecorder captures composite video smoothly!
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xe6dccb);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.42;

    this.camera = new THREE.PerspectiveCamera(34, 16 / 10, 0.1, 18);
    this.camera.position.set(0, 1.32, 1.24);
    this.camera.lookAt(0, 1.15, 0);

    this.envRig = buildClassroomEnvironment(this.scene);
    this.scene.add(this.actorContainer);
    this.setMood('home');
  }

  public setMood(mood: ClassroomMood): void {
    this.activeMood = mood;
    for (const [k, rig] of Object.entries(this.envRig.moods) as Array<[ClassroomMood, MoodRig]>) {
      rig.props.visible = k === mood;
    }
    const cur = this.envRig.moods[mood];
    this.envRig.keyLight.color.setHex(cur.keyColor);
    this.envRig.keyLight.intensity = cur.keyIntensity;
    this.envRig.fillLight.color.setHex(cur.fillColor);
    this.envRig.fillLight.intensity = cur.fillIntensity;
    this.envRig.windowGlowMat.emissive.setHex(cur.windowTint);
    (this.scene.background as THREE.Color).setHex(cur.bgColor);
  }

  public resize(cssW: number, cssH: number, isNarrowSplit: boolean): void {
    const w = Math.max(2, Math.floor(cssW));
    const h = Math.max(2, Math.floor(cssH));
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    this.camera.aspect = aspect;
    // Balanced cinematic classroom portrait framing: ~14% headroom, expressive eyes at upper third,
    // both gesturing hands + oak study desk + textbook & contextual desk props clearly visible!
    if (isNarrowSplit || aspect < 1.15) {
      this.camera.fov = 39;
      this.camera.position.set(0, 1.24, 1.54);
      this.camera.lookAt(0, 1.07, 0.05);
    } else if (aspect < 1.42) {
      this.camera.fov = 37;
      this.camera.position.set(0, 1.25, 1.44);
      this.camera.lookAt(0, 1.08, 0.05);
    } else {
      this.camera.fov = 36;
      this.camera.position.set(0, 1.25, 1.38);
      this.camera.lookAt(0, 1.09, 0.05);
    }
    this.camera.updateProjectionMatrix();
  }

  public async setClassmate(id: ClassmateId): Promise<void> {
    if (this.activeActor?.id === id) return;
    this.loadingId = id;

    let actor = this.actorCache.get(id);
    if (!actor) {
      const buf = await fetchClassmateBuffer(id);
      if (this.disposed) return;
      const gltf = await this.loader.parseAsync(buf, '');
      if (this.disposed) return;
      actor = this.prepareClassmate(id, gltf.scene);
      this.actorCache.set(id, actor);
    }

    if (this.disposed || this.loadingId !== id) return;
    if (this.activeActor) {
      this.actorContainer.remove(this.activeActor.root);
    }
    this.activeActor = actor;
    this.actorContainer.add(actor.root);
  }

  private prepareClassmate(id: ClassmateId, gltfScene: THREE.Group): LoadedClassmate {
    const bones: Record<string, THREE.Bone> = {};
    const restQuat: Record<string, THREE.Quaternion> = {};
    const morphMeshes: THREE.Mesh[] = [];

    gltfScene.traverse((node) => {
      if ((node as THREE.Bone).isBone) {
        const bone = node as THREE.Bone;
        bones[bone.name] = bone;
        restQuat[bone.name] = bone.quaternion.clone();
      }
      if ((node as THREE.Mesh).isMesh) {
        const mesh = node as THREE.Mesh;
        mesh.frustumCulled = false;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        if (mesh.morphTargetDictionary && mesh.morphTargetInfluences) {
          morphMeshes.push(mesh);
        }
        // Soften PBR specular slightly on matte fabrics while keeping eyes glistening
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) {
          if (m instanceof THREE.MeshStandardMaterial) {
            if (m.name.includes('_eye_mat')) {
              m.roughness = 0.05;
              m.envMapIntensity = 1.2;
            } else if (m.name.includes('_skin_mat')) {
              m.roughness = 0.56;
              m.envMapIntensity = 0.45;
            } else if (m.name.includes('_hair_mat')) {
              m.roughness = 0.52;
              m.envMapIntensity = 0.55;
            } else {
              m.envMapIntensity = 0.35;
            }
          }
        }
      }
    });

    const root = new THREE.Group();
    root.add(gltfScene);
    root.updateMatrixWorld(true);

    // Align EVERY classmate's eye horizon to exact EYE_TARGET_Y (1.34m) & seat cleanly behind oak desk!
    // NOTE: GLTFLoader sanitizes Blender dots (`eye.L` -> `eyeL`), so always use lookupBone!
    const eyeL = lookupBone(bones, 'eye.L');
    const eyeR = lookupBone(bones, 'eye.R');
    const headB = lookupBone(bones, 'head');
    const rawEyeY =
      eyeL && eyeR
        ? (worldPos(eyeL, _vA).y + worldPos(eyeR, _vB).y) * 0.5
        : headB
        ? worldPos(headB, _vA).y + 0.055
        : 1.50;
    gltfScene.position.set(0, EYE_TARGET_Y - rawEyeY, -0.02);
    root.updateMatrixWorld(true);

    const shL = lookupBone(bones, 'upperarm01.L');
    const shR = lookupBone(bones, 'upperarm01.R');
    const shoulderWorldY = shL ? worldPos(shL, _vA).y : 1.12;
    const shoulderHalfW =
      shL && shR ? Math.abs(worldPos(shL, _vA).x - worldPos(shR, _vB).x) * 0.5 : 0.16;

    const restL = new THREE.Vector3(shoulderHalfW + 0.015, DESK_TOP_Y + 0.032, 0.26);
    const restR = new THREE.Vector3(-(shoulderHalfW + 0.015), DESK_TOP_Y + 0.032, 0.26);

    const actor: LoadedClassmate = {
      id,
      root,
      bones,
      restQuat,
      morphMeshes,
      smoothedMorphs: {},
      eyeWorldY: EYE_TARGET_Y,
      shoulderWorldY,
      shoulderHalfW,
      armState: {
        leftTarget: restL.clone(),
        rightTarget: restR.clone(),
        leftCurl: 0.26,
        rightCurl: 0.26,
        leftPalmUp: 0.12,
        rightPalmUp: 0.12,
        speakEnergy: 0,
        jawAngle: 0,
      },
    };
    return actor;
  }

  public render(input: RehearsalFrameInput): void {
    if (this.disposed) return;
    const nowSec = performance.now() / 1000;
    const dt = Math.min(0.05, Math.max(0.001, nowSec - this.lastTimeSec));
    this.lastTimeSec = nowSec;

    const actor = this.activeActor;
    if (actor) {
      this.animateClassmate(actor, input, nowSec, dt);
    }

    this.renderer.render(this.scene, this.camera);
  }

  private animateClassmate(
    actor: LoadedClassmate,
    input: RehearsalFrameInput,
    nowSec: number,
    dt: number
  ): void {
    const { speaking, spokenText, turnIndex, tAudio, audioDuration, track, reducedMotion } = input;
    const intent = analyzeTurnIntent(spokenText, turnIndex);

    // 1) Reset animated bones cleanly to rest pose before solving frame deltas (ZERO drift!)
    for (const [bname, qRest] of Object.entries(actor.restQuat)) {
      const b = actor.bones[bname];
      if (b) b.quaternion.copy(qRest);
    }

    // 2) Lip-sync visemes (hybrid: forced-aligned `timings.json` closure/amplitude + `lipsyncEn.ts` English phonemes!)
    if (spokenText !== this.cachedText) {
      this.cachedText = spokenText;
      this.cachedTimeline = buildVisemeTimeline(spokenText);
    }

    const targetMorphs: Record<string, number> = {};
    for (const k of OCULUS_VISEME_KEYS) {
      targetMorphs[`viseme_${k}`] = 0;
    }

    let jawOpen = 0;
    let instantSpeechEnergy = 0;

    if (speaking && this.cachedTimeline) {
      const dur = audioDuration > 0.15 ? audioDuration : this.cachedTimeline.estimatedDurationSec;
      const u = THREE.MathUtils.clamp(tAudio / Math.max(0.2, dur), 0, 1);
      jawOpen = sampleVisemeWeights(this.cachedTimeline, u, this.visemeScratch);

      // Blend with forced-aligned audio envelope when available (snaps pauses & consonants accurately!)
      let envelope = 1.0;
      if (track) {
        const shape = mouthAt(track, tAudio, true);
        if (shape === 'closed' || shape === 'sil') {
          envelope = 0.08;
        } else if (shape === 'mbp') {
          envelope = 0.25;
          this.visemeScratch.PP = Math.max(this.visemeScratch.PP, 0.72);
        } else if (shape === 'fv') {
          envelope = 0.55;
          this.visemeScratch.FF = Math.max(this.visemeScratch.FF, 0.65);
        } else if (shape === 'round') {
          envelope = 1.05;
          this.visemeScratch.O = Math.max(this.visemeScratch.O, 0.55);
        } else if (shape === 'open') {
          envelope = 1.12;
          jawOpen = Math.max(jawOpen, 0.34);
        } else if (shape === 'wide') {
          envelope = 1.02;
          this.visemeScratch.E = Math.max(this.visemeScratch.E, 0.42);
        }
      }

      for (const k of OCULUS_VISEME_KEYS) {
        if (k === 'sil') continue;
        targetMorphs[`viseme_${k}`] = Math.min(0.95, this.visemeScratch[k] * envelope * 1.12);
      }
      jawOpen = Math.min(0.55, jawOpen * envelope);
      instantSpeechEnergy = Math.min(1, jawOpen * 2.4 + (envelope > 0.3 ? 0.25 : 0));
    }

    actor.armState.speakEnergy = damp(actor.armState.speakEnergy, instantSpeechEnergy, 7.5, dt);

    // 3) Natural periodic blinks + warm listening/speaking smile & expressive brows!
    let blinkTarget = 0;
    if (!reducedMotion) {
      if (nowSec >= this.nextBlinkSec) {
        this.blinkEndSec = nowSec + 0.14;
        this.nextBlinkSec = nowSec + 3.1 + Math.random() * 2.1;
      }
      if (nowSec < this.blinkEndSec) {
        const p = 1 - (this.blinkEndSec - nowSec) / 0.14;
        blinkTarget = Math.sin(p * Math.PI);
      }
    }

    const smileTarget = speaking
      ? intent.isGreeting
        ? 0.58
        : intent.isEmpathy
        ? 0.14
        : 0.28
      : 0.42; // warm attentive listening smile when it's the learner's turn!

    const browUpTarget = speaking
      ? intent.isQuestion
        ? 0.48 + 0.16 * actor.armState.speakEnergy
        : intent.isGreeting
        ? 0.34
        : 0.14 * actor.armState.speakEnergy
      : 0.08 + (reducedMotion ? 0 : 0.04 * Math.sin(nowSec * 0.7));

    const browSoftTarget = speaking && intent.isEmpathy ? 0.46 : 0.0;

    targetMorphs.eyesClosed = blinkTarget;
    targetMorphs.smile = smileTarget;
    targetMorphs.browUp = browUpTarget;
    targetMorphs.browSoft = browSoftTarget;

    // Apply smoothly damped morph target weights across face skin, 3D brows & 3D lashes!
    for (const [mName, targetVal] of Object.entries(targetMorphs)) {
      const prev = actor.smoothedMorphs[mName] ?? 0;
      const isBlink = mName === 'eyesClosed';
      const isViseme = mName.startsWith('viseme_');
      const speed = isBlink ? 28 : isViseme ? (targetVal > prev ? 20 : 14) : 6.5;
      const next = damp(prev, targetVal, speed, dt);
      actor.smoothedMorphs[mName] = next;

      for (const mesh of actor.morphMeshes) {
        const idx = mesh.morphTargetDictionary?.[mName];
        if (idx !== undefined && mesh.morphTargetInfluences) {
          mesh.morphTargetInfluences[idx] = next;
        }
      }
    }

    // Sync `jaw` bone cleanly for lower teeth & tongue (never double-deforms face skin!)
    const targetJawAngle = jawOpen * 0.28;
    actor.armState.jawAngle = damp(actor.armState.jawAngle, targetJawAngle, 18, dt);
    const jawBone = actor.bones['jaw'];
    if (jawBone) {
      _qB.setFromEuler(new THREE.Euler(actor.armState.jawAngle, 0, 0));
      jawBone.quaternion.multiply(_qB);
    }

    // 4) Breathing, engaged posture, attentive listening nods & natural head/eye acting!
    const breath = reducedMotion ? 0 : Math.sin(nowSec * 1.45);
    const spine02 = actor.bones['spine02'];
    const spine01 = actor.bones['spine01'];
    if (spine02) {
      const lean = speaking ? 0.045 : 0.025;
      _qB.setFromEuler(new THREE.Euler(lean + breath * 0.012, 0, 0));
      spine02.quaternion.multiply(_qB);
    }
    if (spine01) {
      const sway = reducedMotion ? 0 : Math.sin(nowSec * 0.52) * (speaking ? 0.022 : 0.012);
      _qB.setFromEuler(new THREE.Euler(-breath * 0.008, sway * 0.6, sway));
      spine01.quaternion.multiply(_qB);
    }

    // Head & neck expressive performance (encouraging nods while listening; conversational emphasis while speaking!)
    const headBone = actor.bones['head'];
    const neckBone = actor.bones['neck01'];
    let headPitch = 0;
    let headYaw = 0;
    let headRoll = 0;

    if (!reducedMotion) {
      if (speaking) {
        const beat = Math.sin(tAudio * 3.8);
        const beat2 = Math.sin(tAudio * 2.1 + 0.9);
        headPitch = -0.02 + beat * 0.042 * (0.4 + actor.armState.speakEnergy * 0.6);
        headYaw = beat2 * 0.055;
        headRoll = (intent.isQuestion ? 0.065 : intent.isEmpathy ? -0.055 : 0.025) + Math.sin(tAudio * 1.7) * 0.032;
      } else {
        // Alive attentive classmate listening to the learner: gentle periodic encouraging nod every ~4.6s!
        const nodPhase = nowSec % 4.6;
        const nodPulse = nodPhase < 0.75 ? Math.sin((nodPhase / 0.75) * Math.PI) * 0.068 : 0;
        headPitch = -0.015 + nodPulse + Math.sin(nowSec * 0.9) * 0.014;
        headYaw = Math.sin(nowSec * 0.42) * 0.032;
        headRoll = 0.028 + Math.sin(nowSec * 0.61) * 0.020;
      }
    }

    if (neckBone) {
      _qB.setFromEuler(new THREE.Euler(headPitch * 0.35, headYaw * 0.35, headRoll * 0.35));
      neckBone.quaternion.multiply(_qB);
    }
    if (headBone) {
      _qB.setFromEuler(new THREE.Euler(headPitch * 0.65, headYaw * 0.65, headRoll * 0.65));
      headBone.quaternion.multiply(_qB);
    }

    // Subtle living eye micro-saccades (keeps warm eye contact directly on the learner!)
    if (!reducedMotion) {
      const eyeYaw = Math.sin(nowSec * 0.73) * 0.018 - headYaw * 0.38;
      const eyePitch = Math.sin(nowSec * 0.51 + 1.2) * 0.012 - headPitch * 0.32;
      for (const en of ['eye.L', 'eye.R'] as const) {
        const eb = lookupBone(actor.bones, en);
        if (!eb) continue;
        _qB.setFromEuler(new THREE.Euler(eyePitch, eyeYaw, 0));
        eb.quaternion.multiply(_qB);
      }
    }

    actor.root.updateMatrixWorld(true);

    // 5) Two-bone world-space arm IK + expressive hand gestures!
    const hw = actor.shoulderHalfW;
    const goalL = new THREE.Vector3(hw + 0.015, DESK_TOP_Y + 0.032, 0.26);
    const goalR = new THREE.Vector3(-(hw + 0.015), DESK_TOP_Y + 0.032, 0.26);
    let goalCurlL = 0.28;
    let goalCurlR = 0.28;
    let goalPalmL = 0.14;
    let goalPalmR = 0.14;
    let waveZ_R = 0;

    if (speaking && !reducedMotion) {
      const e = actor.armState.speakEnergy;
      if (intent.isGreeting && tAudio < 1.35) {
        // Friendly warm classroom greeting wave with classmate's right hand (viewer's left!)
        const waveBlend = THREE.MathUtils.smoothstep(tAudio, 0.02, 0.20) * (1 - THREE.MathUtils.smoothstep(tAudio, 0.98, 1.35));
        goalR.set(-(hw + 0.09), 1.19 + Math.sin(tAudio * 6.5) * 0.016, 0.26);
        goalR.lerp(new THREE.Vector3(-(hw + 0.02), DESK_TOP_Y + 0.065, 0.28), 1 - waveBlend);
        goalCurlR = THREE.MathUtils.lerp(0.24, 0.05, waveBlend);
        goalPalmR = THREE.MathUtils.lerp(0.25, 0.95, waveBlend);
        waveZ_R = Math.sin(tAudio * 9.5) * 0.24 * waveBlend;
        // Left hand lifts softly in supportive conversational rest
        goalL.set(hw + 0.015, DESK_TOP_Y + 0.055, 0.28);
        goalCurlL = 0.22;
        goalPalmL = 0.35;
      } else if (intent.isEmpathy) {
        // Warm softening/empathetic gesture: right hand near upper chest / open gentle palm
        const lift = 0.45 + 0.55 * e;
        goalR.set(-0.08, DESK_TOP_Y + 0.16 + Math.sin(tAudio * 2.8) * 0.02 * lift, 0.27);
        goalL.set(hw + 0.02, DESK_TOP_Y + 0.075 + Math.cos(tAudio * 2.3) * 0.018 * lift, 0.28);
        goalCurlR = 0.16;
        goalCurlL = 0.22;
        goalPalmR = 0.65;
        goalPalmL = 0.45;
      } else {
        // Natural conversational open-palm speaking beats clearly visible above the oak desk!
        const phase = tAudio * 2.7 + turnIndex * 1.4;
        const rBeat = 0.5 + 0.5 * Math.sin(phase);
        const lBeat = 0.5 + 0.5 * Math.sin(phase + 2.4);
        const amp = 0.40 + 0.60 * e;

        goalR.set(
          -(hw + 0.02 + rBeat * 0.045 * amp),
          DESK_TOP_Y + 0.085 + rBeat * 0.090 * amp,
          0.29 + rBeat * 0.050 * amp
        );
        goalL.set(
          hw + 0.02 + lBeat * 0.040 * amp,
          DESK_TOP_Y + 0.075 + lBeat * 0.078 * amp,
          0.28 + lBeat * 0.045 * amp
        );
        goalCurlR = 0.14 + (1 - rBeat) * 0.12;
        goalCurlL = 0.16 + (1 - lBeat) * 0.12;
        goalPalmR = 0.60 + rBeat * 0.32;
        goalPalmL = 0.50 + lBeat * 0.32;
      }
    } else if (!reducedMotion) {
      // Subtle calm desk rest micro-motion while listening to learner
      goalL.y += breath * 0.004;
      goalR.y += breath * 0.004;
    }

    const armSpeed = speaking ? 7.2 : 4.2;
    dampVec3(actor.armState.leftTarget, goalL, armSpeed, dt);
    dampVec3(actor.armState.rightTarget, goalR, armSpeed, dt);
    actor.armState.leftCurl = damp(actor.armState.leftCurl, goalCurlL, 6.5, dt);
    actor.armState.rightCurl = damp(actor.armState.rightCurl, goalCurlR, 6.5, dt);
    actor.armState.leftPalmUp = damp(actor.armState.leftPalmUp, goalPalmL, 6.5, dt);
    actor.armState.rightPalmUp = damp(actor.armState.rightPalmUp, goalPalmR, 6.5, dt);

    solveArmIK(actor, 'L', actor.armState.leftTarget, actor.armState.leftPalmUp, 0, actor.armState.leftCurl);
    solveArmIK(actor, 'R', actor.armState.rightTarget, actor.armState.rightPalmUp, waveZ_R, actor.armState.rightCurl);
  }

  public dispose(): void {
    this.disposed = true;
    this.envRT.dispose();
    this.pmrem.dispose();
    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        for (const m of mats) m?.dispose();
      }
    });
    this.renderer.dispose();
  }
}
