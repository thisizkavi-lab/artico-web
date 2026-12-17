/**
 * Real-time Three.js 3D Language-Institute Classroom & Microsoft Rocketbox Animation Engine
 * for Artico's Rehearsal Studio (Step 1 Prototype).
 *
 * - Preserves the warm, sunlit language-school study desk & cozy classroom background with
 *   subtle per-scene contextual cues (`cafe`, `office`, `dining`, `transit`, `clinic`, `home`).
 * - Loads Kavi's curated Microsoft Rocketbox (`lod=full`, 175 blendshapes, MIT) lifelike
 *   human classmates with memory caching so role swaps are instant.
 * - Drives natural human body & hand gestures via Rocketbox's shared mocap clips
 *   (`wave`, `talk`, `listen`, `idle_breathe`) with smooth crossfades.
 * - Synchronizes all 15 Oculus visemes (`AA_VI_*`) + ARKit jaw/lips/smile/brows/blinks (`AK_*`)
 *   to Artico's recorded Gemini TTS audio + forced-aligned timings.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Track } from '../study/ink/direction';
import {
  loadRocketboxActor,
  updateRocketboxFace,
  type RocketboxActor,
} from '../study/stage3d/rocketboxRuntime';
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

interface MoodRig {
  keyColor: number;
  keyIntensity: number;
  fillColor: number;
  fillIntensity: number;
  bgColor: number;
  windowTint: number;
  props: THREE.Group;
}

const EYE_TARGET_Y = 1.38;
const DESK_TOP_Y = 0.86;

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
 * Shared warm sunlit language-institute classroom studio AND 6 subtle contextual desk prop sets.
 */
function buildClassroomEnvironment(scene: THREE.Scene): {
  keyLight: THREE.DirectionalLight;
  fillLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  windowGlowMat: THREE.MeshStandardMaterial;
  moods: Record<ClassroomMood, MoodRig>;
} {
  // Warm 3-point daylight portrait lighting tuned for realistic Rocketbox PBR skin & fabric
  const hemiLight = new THREE.HemisphereLight(0xfff7ec, 0xcab69b, 0.82);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff2df, 1.95);
  keyLight.position.set(-1.3, 2.3, 2.05);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.4;
  keyLight.shadow.camera.far = 6.5;
  keyLight.shadow.camera.left = -1.3;
  keyLight.shadow.camera.right = 1.3;
  keyLight.shadow.camera.top = 1.3;
  keyLight.shadow.camera.bottom = -1.3;
  keyLight.shadow.bias = -0.0004;
  keyLight.shadow.radius = 3.5;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdde9fa, 0.72);
  fillLight.position.set(1.65, 1.65, 1.55);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe6c2, 0.88);
  rimLight.position.set(0.6, 2.15, -1.2);
  scene.add(rimLight);

  const room = new THREE.Group();
  scene.add(room);

  const wallMat = makeMat(0xefe6d7, 0.94);
  const wainscotMat = makeMat(0xcfa980, 0.80);
  const oakMat = makeMat(0xb98a5b, 0.68);
  const oakDarkMat = makeMat(0x8c623d, 0.74);
  const frameMat = makeMat(0xded3c1, 0.82);

  // Back wall + wainscot + chair rail
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.6), wallMat);
  backWall.position.set(0, 1.65, -1.24);
  backWall.receiveShadow = true;
  room.add(backWall);

  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.96, 0.04), wainscotMat);
  wainscot.position.set(0, 0.48, -1.22);
  wainscot.receiveShadow = true;
  room.add(wainscot);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.045, 0.065), oakMat);
  rail.position.set(0, 0.96, -1.21);
  room.add(rail);

  // Sunlit classroom window on viewer-left
  const winGroup = new THREE.Group();
  winGroup.position.set(-1.02, 1.54, -1.20);
  const windowGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfff8ea,
    emissive: 0xffe9c4,
    emissiveIntensity: 0.74,
    roughness: 0.25,
  });
  winGroup.add(new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.08), windowGlowMat));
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

  // Oak bookshelf with textbooks & potted plant
  const shelfGroup = new THREE.Group();
  shelfGroup.position.set(-0.58, 1.00, -1.10);
  for (const sy of [0.22, 0.54]) {
    const plank = makeRoundedBox(0.56, 0.026, 0.18, oakMat);
    plank.position.set(0, sy, 0);
    shelfGroup.add(plank);
  }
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
  const stackA = makeRoundedBox(0.16, 0.026, 0.12, makeMat(0xdfe4e8, 0.85));
  stackA.position.set(-0.11, 0.566, 0.01);
  shelfGroup.add(stackA);
  const stackB = makeRoundedBox(0.14, 0.022, 0.11, makeMat(0xd6a154, 0.82));
  stackB.position.set(-0.10, 0.590, 0.01);
  stackB.rotation.y = 0.08;
  shelfGroup.add(stackB);
  room.add(shelfGroup);

  // Classroom cork pinboard on viewer-right
  const boardGroup = new THREE.Group();
  boardGroup.position.set(0.68, 1.50, -1.20);
  boardGroup.add(makeRoundedBox(0.68, 0.50, 0.032, oakMat));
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

  // Warm oak study desk positioned cleanly in foreground with generous 36cm arm clearance
  const desk = makeRoundedBox(2.4, 0.050, 0.64, oakMat);
  desk.position.set(0, DESK_TOP_Y - 0.025, 0.58);
  room.add(desk);

  const deskApron = makeRoundedBox(2.3, 0.44, 0.56, oakDarkMat);
  deskApron.position.set(0, DESK_TOP_Y - 0.27, 0.58);
  room.add(deskApron);

  // Open Artico English textbook + pen (viewer-right foreground)
  const textbook = new THREE.Group();
  textbook.position.set(0.32, DESK_TOP_Y, 0.48);
  textbook.rotation.y = -0.18;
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

  // Subtle contextual props on viewer-left of desk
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
      g.add(makeMug(0xf4ece0, -0.32, 0.44));
      const card = makeRoundedBox(0.09, 0.11, 0.008, makeMat(0xd4b68c, 0.85));
      card.position.set(-0.43, DESK_TOP_Y + 0.052, 0.39);
      card.rotation.set(-0.18, 0.38, 0);
      g.add(card);
    } else if (kind === 'office') {
      const lap = new THREE.Group();
      lap.position.set(-0.37, DESK_TOP_Y, 0.43);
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
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.044, 0.010, 18), makeMat(0xf4efe7, 0.40));
      saucer.position.set(-0.33, DESK_TOP_Y + 0.005, 0.44);
      g.add(saucer);
      const cup = makeMug(0xc97b58, -0.33, 0.44);
      cup.scale.set(0.86, 0.72, 0.86);
      cup.position.y = DESK_TOP_Y + 0.008;
      g.add(cup);
    } else if (kind === 'transit') {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.028, 0.112, 16), makeMat(0xf4efe8, 0.80));
      cup.position.set(-0.33, DESK_TOP_Y + 0.056, 0.44);
      g.add(cup);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.033, 0.042, 16), makeMat(0xbc9163, 0.88));
      sleeve.position.set(-0.33, DESK_TOP_Y + 0.052, 0.44);
      g.add(sleeve);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.038, 0.014, 16), makeMat(0xf7f5f0, 0.50));
      lid.position.set(-0.33, DESK_TOP_Y + 0.118, 0.44);
      g.add(lid);
    } else if (kind === 'clinic') {
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.027, 0.095, 16),
        new THREE.MeshStandardMaterial({ color: 0xd9eef5, roughness: 0.18, transparent: true, opacity: 0.72 })
      );
      glass.position.set(-0.32, DESK_TOP_Y + 0.048, 0.44);
      g.add(glass);
    } else {
      g.add(makeMug(0xd9e1d8, -0.33, 0.44));
    }
    g.visible = false;
    room.add(g);
    return g;
  };

  const moods: Record<ClassroomMood, MoodRig> = {
    home: { keyColor: 0xfff2df, keyIntensity: 1.95, fillColor: 0xdde9fa, fillIntensity: 0.72, bgColor: 0xe6dccb, windowTint: 0xffe9c4, props: makeProps('home') },
    cafe: { keyColor: 0xffebd0, keyIntensity: 2.02, fillColor: 0xe4e8f4, fillIntensity: 0.68, bgColor: 0xe9dbc8, windowTint: 0xffe2b5, props: makeProps('cafe') },
    office: { keyColor: 0xfff7ec, keyIntensity: 1.92, fillColor: 0xd8e8fa, fillIntensity: 0.78, bgColor: 0xe3e0d8, windowTint: 0xfff2dc, props: makeProps('office') },
    dining: { keyColor: 0xffe5c2, keyIntensity: 1.98, fillColor: 0xdfe4f2, fillIntensity: 0.66, bgColor: 0xe6d6c3, windowTint: 0xffd9a3, props: makeProps('dining') },
    transit: { keyColor: 0xfff6e8, keyIntensity: 1.95, fillColor: 0xd6e8fb, fillIntensity: 0.74, bgColor: 0xe2dfd7, windowTint: 0xfff0d6, props: makeProps('transit') },
    clinic: { keyColor: 0xfff9f0, keyIntensity: 1.88, fillColor: 0xd9eef7, fillIntensity: 0.80, bgColor: 0xe4e6e3, windowTint: 0xf6f9fc, props: makeProps('clinic') },
  };

  return { keyLight, fillLight, hemiLight, windowGlowMat, moods };
}

function isGreetingTurn(text: string, turnIndex: number): boolean {
  if (turnIndex > 1) return false;
  return /\b(morning|good morning|afternoon|evening|hi\b|hey\b|hello|how'?s it going|how are you|good to see|nice to meet|long time)\b/i.test(
    text
  );
}

export class RehearsalClassroomController {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly pmrem: THREE.PMREMGenerator;
  private readonly envRT: THREE.WebGLRenderTarget;
  private readonly envRig: ReturnType<typeof buildClassroomEnvironment>;
  private readonly actorContainer = new THREE.Group();

  private activeId: ClassmateId | null = null;
  private activeActor: RocketboxActor | null = null;
  private actorCache = new Map<ClassmateId, RocketboxActor>();
  private loadingId: ClassmateId | null = null;
  private disposed = false;

  private lastTimeSec = performance.now() / 1000;
  private elapsedSec = 0;
  private lastModeKey = '';

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true, // required for RehearsalRecorder composite video capture
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xe6dccb);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.52;

    this.camera = new THREE.PerspectiveCamera(34, 16 / 10, 0.1, 18);
    this.camera.position.set(0, 1.34, 1.56);
    this.camera.lookAt(0, 1.16, 0.04);

    this.envRig = buildClassroomEnvironment(this.scene);
    this.scene.add(this.actorContainer);
    this.setMood('home');
  }

  public setMood(mood: ClassroomMood): void {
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

    // Warm waist-up portrait framing: eyes at upper third, full mocap hand gestures & desk props clear!
    if (isNarrowSplit || aspect < 1.15) {
      this.camera.fov = 38;
      this.camera.position.set(0, 1.33, 1.72);
      this.camera.lookAt(0, 1.14, 0.06);
    } else if (aspect < 1.42) {
      this.camera.fov = 36;
      this.camera.position.set(0, 1.34, 1.62);
      this.camera.lookAt(0, 1.15, 0.06);
    } else {
      this.camera.fov = 35;
      this.camera.position.set(0, 1.34, 1.54);
      this.camera.lookAt(0, 1.16, 0.06);
    }
    this.camera.updateProjectionMatrix();
  }

  public async setClassmate(id: ClassmateId): Promise<void> {
    if (this.activeId === id && this.activeActor) return;
    this.loadingId = id;

    let actor = this.actorCache.get(id);
    if (!actor) {
      const meta = CLASSMATES[id] ?? CLASSMATES.Male_Adult_04;
      actor = await loadRocketboxActor(meta.id, meta.gender);
      if (this.disposed) {
        actor.dispose();
        return;
      }
      // Align eyes across every male & female Rocketbox model to the exact same flattering height!
      actor.root.position.set(0, EYE_TARGET_Y - actor.eyeHeight, -0.06);
      actor.crossfadeTo('listen', 0, true, 1.2);
      actor.update(0.016);
      this.actorCache.set(id, actor);
    }

    if (this.disposed || this.loadingId !== id) return;
    if (this.activeActor) {
      this.actorContainer.remove(this.activeActor.root);
    }
    this.activeId = id;
    this.activeActor = actor;
    this.lastModeKey = '';
    this.actorContainer.add(actor.root);
  }

  public render(input: RehearsalFrameInput): void {
    if (this.disposed) return;

    const nowSec = performance.now() / 1000;
    const dt = Math.min(0.05, Math.max(0.001, nowSec - this.lastTimeSec));
    this.lastTimeSec = nowSec;
    this.elapsedSec += dt;

    const actor = this.activeActor;
    if (actor) {
      // 1) Mocap body & hand gesture state machine
      const greetWave =
        input.speaking &&
        !input.reducedMotion &&
        isGreetingTurn(input.spokenText, input.turnIndex) &&
        input.tAudio < 2.25;

      const desiredClip = input.reducedMotion
        ? 'idle_breathe'
        : greetWave
          ? 'wave'
          : input.speaking
            ? 'talk'
            : 'listen';

      const modeKey = `${this.activeId}:${desiredClip}:${input.speaking ? input.turnIndex : 'idle'}`;
      if (modeKey !== this.lastModeKey) {
        this.lastModeKey = modeKey;
        const offset = desiredClip === 'talk' ? ((input.turnIndex * 4.7) % 18) : desiredClip === 'listen' ? 1.5 : 0;
        actor.crossfadeTo(desiredClip, 0.32, desiredClip !== 'wave', desiredClip === 'wave' ? 0 : offset);
      }

      actor.update(input.reducedMotion ? dt * 0.25 : dt);

      // 2) Full 15-Oculus-viseme + ARKit facial animation synced to our Gemini TTS audio
      updateRocketboxFace(
        actor,
        {
          speaking: input.speaking,
          spokenText: input.spokenText,
          tAudio: input.tAudio,
          audioDuration: input.audioDuration,
          track: input.track,
          elapsed: this.elapsedSec,
          warmth: input.speaking ? 0.36 : 0.44,
          browExpressive: input.speaking ? 0.35 : 0.16,
          reducedMotion: input.reducedMotion,
        },
        dt
      );
    }

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    this.disposed = true;
    for (const actor of this.actorCache.values()) {
      actor.dispose();
    }
    this.actorCache.clear();
    this.envRT.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
  }
}
