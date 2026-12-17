/**
 * Interactive 3D Environment Prototype for Artico Chapter 01 (`l1-conv-1` & `l1-conv-2`)
 * powered by Microsoft Rocketbox (`lod=full`, 175 blendshapes, MIT) + shared mocap clips.
 *
 * Demonstrates modular 3D sets with real interactive doors (sliding elevator doors &
 * swinging café entrance door), world-space blocking, walk/wave/talk/listen mocap,
 * background extras, motivated camera cuts, and audio-synced 15-viseme + ARKit lip-sync.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Track } from '../ink/direction';
import {
  loadRocketboxActor,
  updateRocketboxFace,
  type RocketboxActor,
  type RocketboxGender,
} from './rocketboxRuntime';

export type RocketboxStorySceneId = 'l1-conv-1' | 'l1-conv-2';

export interface StoryFrameInput {
  turnIndex: number; // 0..3
  activeSpeakerSide: 'left' | 'right' | null;
  spokenText: string;
  isSpeechActive: boolean;
  turnProgress: number; // 0..1
  track?: Track;
  reducedMotion: boolean;
}

export interface ActorAnchor2D {
  footXPct: number;
  headYPct: number;
}

interface InteractiveRoomRig {
  group: THREE.Group;
  setDoorOpen: (amount: number) => void; // 0 = closed, 1 = fully open
  setElevatorFloorLight?: (arriving: boolean) => void;
}

function mat(color: number, roughness = 0.82, metalness = 0.0): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function box(w: number, h: number, d: number, material: THREE.Material): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

/**
 * SCENE A (`l1-conv-1`): Warm Apartment Lobby & Brushed-Steel Elevator with Sliding Doors.
 */
function buildElevatorLobbySet(): InteractiveRoomRig {
  const group = new THREE.Group();

  const floorMat = mat(0xd8cfc2, 0.72, 0.04);
  const wallMat = mat(0xebe3d5, 0.92);
  const baseboardMat = mat(0x7c5a3d, 0.76);
  const steelMat = mat(0x6e7884, 0.34, 0.65);
  const doorSteelMat = mat(0x8893a0, 0.28, 0.72);
  const cabWoodMat = mat(0x9a6d44, 0.64);
  const brassMat = mat(0xd2a854, 0.26, 0.78);

  // Lobby stone floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 7), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Subtle floor tile grid lines
  const groutMat = mat(0xc2b7a7, 0.90);
  for (let gx = -3; gx <= 3; gx += 0.75) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.014, 6), groutMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(gx, 0.002, 0.5);
    group.add(strip);
  }
  for (let gz = -1.5; gz <= 2.5; gz += 0.75) {
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(7, 0.014), groutMat);
    strip.rotation.x = -Math.PI / 2;
    strip.position.set(0, 0.002, gz);
    group.add(strip);
  }

  // Lobby wall panels flanking the elevator opening (opening width = 1.24m centered at x = -0.20, z = -0.45)
  const liftX = -0.20;
  const liftZ = -0.45;
  const wallLeft = box(2.8, 3.2, 0.14, wallMat);
  wallLeft.position.set(liftX - 0.62 - 1.4, 1.6, liftZ);
  group.add(wallLeft);

  const wallRight = box(3.4, 3.2, 0.14, wallMat);
  wallRight.position.set(liftX + 0.62 + 1.7, 1.6, liftZ);
  group.add(wallRight);

  const wallHeader = box(1.3, 1.0, 0.14, wallMat);
  wallHeader.position.set(liftX, 2.7, liftZ);
  group.add(wallHeader);

  // Side walls for depth
  const sideL = box(0.14, 3.2, 5.2, wallMat);
  sideL.position.set(-2.9, 1.6, 1.2);
  group.add(sideL);

  const sideR = box(0.14, 3.2, 5.2, wallMat);
  sideR.position.set(2.9, 1.6, 1.2);
  group.add(sideR);

  // Warm oak baseboards
  const baseL = box(2.7, 0.13, 0.03, baseboardMat);
  baseL.position.set(liftX - 0.62 - 1.35, 0.065, liftZ + 0.085);
  group.add(baseL);
  const baseR = box(3.3, 0.13, 0.03, baseboardMat);
  baseR.position.set(liftX + 0.62 + 1.65, 0.065, liftZ + 0.085);
  group.add(baseR);

  // Brushed-steel elevator outer doorframe
  const jambL = box(0.10, 2.26, 0.18, steelMat);
  jambL.position.set(liftX - 0.65, 1.13, liftZ + 0.01);
  group.add(jambL);
  const jambR = box(0.10, 2.26, 0.18, steelMat);
  jambR.position.set(liftX + 0.65, 1.13, liftZ + 0.01);
  group.add(jambR);
  const lintel = box(1.40, 0.12, 0.18, steelMat);
  lintel.position.set(liftX, 2.24, liftZ + 0.01);
  group.add(lintel);

  // Illuminated floor indicator panel above the elevator
  const indicatorBox = box(0.32, 0.11, 0.035, mat(0x232a32, 0.4, 0.4));
  indicatorBox.position.set(liftX, 2.40, liftZ + 0.08);
  group.add(indicatorBox);
  const indicatorGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xffb340,
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });
  const indicatorLamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.042, 0.01), indicatorGlowMat);
  indicatorLamp.position.set(liftX, 2.40, liftZ + 0.098);
  group.add(indicatorLamp);

  // Call button plate on right jamb
  const callPlate = box(0.08, 0.16, 0.02, steelMat);
  callPlate.position.set(liftX + 0.80, 1.12, liftZ + 0.08);
  group.add(callPlate);
  const callBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.015, 14), indicatorGlowMat);
  callBtn.rotation.x = Math.PI / 2;
  callBtn.position.set(liftX + 0.80, 1.12, liftZ + 0.095);
  group.add(callBtn);

  // Elevator interior cab behind the doors
  const cabBack = box(1.42, 2.35, 0.06, cabWoodMat);
  cabBack.position.set(liftX, 1.18, liftZ - 1.32);
  group.add(cabBack);
  const cabWallL = box(0.06, 2.35, 1.34, cabWoodMat);
  cabWallL.position.set(liftX - 0.68, 1.18, liftZ - 0.66);
  group.add(cabWallL);
  const cabWallR = box(0.06, 2.35, 1.34, cabWoodMat);
  cabWallR.position.set(liftX + 0.68, 1.18, liftZ - 0.66);
  group.add(cabWallR);
  const cabCeiling = box(1.42, 0.06, 1.34, mat(0xf6eedf, 0.6));
  cabCeiling.position.set(liftX, 2.34, liftZ - 0.66);
  group.add(cabCeiling);
  const cabLight = new THREE.PointLight(0xfff1d6, 1.8, 3.6);
  cabLight.position.set(liftX, 2.18, liftZ - 0.65);
  group.add(cabLight);

  // Brass handrail inside cab
  const railBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.18, 14), brassMat);
  railBar.rotation.z = Math.PI / 2;
  railBar.position.set(liftX, 0.94, liftZ - 1.22);
  group.add(railBar);

  // REAL ANIMATED SLIDING ELEVATOR DOORS!
  const doorL = box(0.62, 2.18, 0.045, doorSteelMat);
  doorL.position.set(liftX - 0.31, 1.09, liftZ - 0.04);
  group.add(doorL);

  const doorR = box(0.62, 2.18, 0.045, doorSteelMat);
  doorR.position.set(liftX + 0.31, 1.09, liftZ - 0.04);
  group.add(doorR);

  // Apartment lobby details: potted ficus tree on left + framed hallway art on right
  const planter = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.15, 0.34, 18), mat(0xc77d56, 0.80));
  planter.position.set(liftX - 1.16, 0.17, liftZ + 0.32);
  planter.castShadow = true;
  group.add(planter);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.032, 0.72, 10), mat(0x6e4e35, 0.90));
  trunk.position.set(liftX - 1.16, 0.62, liftZ + 0.32);
  group.add(trunk);
  const foliageMat = mat(0x4a7452, 0.72);
  for (const [fx, fy, fz, r] of [
    [0, 1.04, 0, 0.24],
    [-0.14, 0.94, 0.08, 0.18],
    [0.14, 0.98, -0.06, 0.19],
    [0.04, 1.16, 0.06, 0.16],
  ] as const) {
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), foliageMat);
    bush.position.set(liftX - 1.16 + fx, fy, liftZ + 0.32 + fz);
    bush.castShadow = true;
    group.add(bush);
  }

  // Lobby mailboxes / directory frame on right wall
  const noticeFrame = box(0.66, 0.48, 0.03, mat(0x9a714a, 0.72));
  noticeFrame.position.set(liftX + 1.48, 1.50, liftZ + 0.085);
  group.add(noticeFrame);
  const noticeCanvas = box(0.58, 0.40, 0.02, mat(0xf6f0e3, 0.90));
  noticeCanvas.position.set(liftX + 1.48, 1.50, liftZ + 0.095);
  group.add(noticeCanvas);

  return {
    group,
    setDoorOpen(amount: number) {
      const open = THREE.MathUtils.clamp(amount, 0, 1);
      const slide = open * 0.56;
      doorL.position.x = liftX - 0.31 - slide;
      doorR.position.x = liftX + 0.31 + slide;
    },
    setElevatorFloorLight(arriving: boolean) {
      indicatorGlowMat.emissive.setHex(arriving ? 0x5ee68a : 0xffb340);
      indicatorGlowMat.color.setHex(arriving ? 0xbef8d0 : 0xffd27a);
    },
  };
}

/**
 * SCENE B (`l1-conv-2`): Sunlit Neighborhood Café with Swinging Wooden Entrance Door,
 * Espresso Counter, Pastry Case, Chalkboard Menu, Pendant Lights & Bistro Table.
 */
function buildCafeSet(): InteractiveRoomRig {
  const group = new THREE.Group();

  const floorMat = mat(0xb58559, 0.68);
  const wallMat = mat(0xf2eadc, 0.92);
  const sageWallMat = mat(0xcfd9ce, 0.88);
  const woodDarkMat = mat(0x6c4a30, 0.68);
  const woodWarmMat = mat(0xa87648, 0.65);
  const counterTopMat = mat(0xefe6d8, 0.42);
  const steelMat = mat(0x9aa4b0, 0.25, 0.78);
  const brassMat = mat(0xd5a852, 0.30, 0.75);

  // Warm oak café floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(9, 8), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  group.add(floor);

  // Back wall behind espresso counter (z = -2.45)
  const backWall = box(9, 3.4, 0.14, sageWallMat);
  backWall.position.set(0, 1.7, -2.52);
  group.add(backWall);

  // Right wall (z-running)
  const rightWall = box(0.14, 3.4, 7.0, wallMat);
  rightWall.position.set(2.85, 1.7, 0.4);
  group.add(rightWall);

  // Left storefront wall with doorway opening (z from -1.42 to -0.46) & sunlit street window!
  const frontWallL = box(0.16, 3.4, 1.35, wallMat);
  frontWallL.position.set(-2.15, 1.7, -2.10);
  group.add(frontWallL);
  const frontWallR = box(0.16, 3.4, 3.2, wallMat);
  frontWallR.position.set(-2.15, 1.7, 1.15);
  group.add(frontWallR);
  const doorHeader = box(0.16, 1.15, 1.05, wallMat);
  doorHeader.position.set(-2.15, 2.82, -0.94);
  group.add(doorHeader);

  // Warm sunlight glow outside the café doorway & storefront window
  const outsideBackdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(4.2, 3.4),
    new THREE.MeshStandardMaterial({
      color: 0xfff5df,
      emissive: 0xffe4b2,
      emissiveIntensity: 0.72,
      roughness: 0.3,
    })
  );
  outsideBackdrop.rotation.y = Math.PI / 2;
  outsideBackdrop.position.set(-2.95, 1.7, -0.8);
  group.add(outsideBackdrop);

  // REAL ANIMATED SWINGING WOODEN CAFÉ ENTRANCE DOOR (hinged at x = -2.10, z = -1.42)
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-2.10, 0, -1.42);
  const doorLeaf = new THREE.Group();
  // Door extends along +Z from hinge (0 .. 0.94m)
  const lowerPanel = box(0.055, 0.92, 0.92, woodDarkMat);
  lowerPanel.position.set(0, 0.46, 0.46);
  doorLeaf.add(lowerPanel);
  const railTop = box(0.055, 0.14, 0.92, woodDarkMat);
  railTop.position.set(0, 2.15, 0.46);
  doorLeaf.add(railTop);
  const stileNear = box(0.055, 2.22, 0.11, woodDarkMat);
  stileNear.position.set(0, 1.11, 0.055);
  doorLeaf.add(stileNear);
  const stileFar = box(0.055, 2.22, 0.11, woodDarkMat);
  stileFar.position.set(0, 1.11, 0.865);
  doorLeaf.add(stileFar);
  const glassPane = new THREE.Mesh(
    new THREE.BoxGeometry(0.015, 1.18, 0.72),
    new THREE.MeshStandardMaterial({ color: 0xe6f2f8, roughness: 0.12, transparent: true, opacity: 0.42 })
  );
  glassPane.position.set(0, 1.50, 0.46);
  doorLeaf.add(glassPane);
  // Brass push handle
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.24, 10), brassMat);
  handle.position.set(0.05, 1.04, 0.78);
  doorLeaf.add(handle);
  doorPivot.add(doorLeaf);
  group.add(doorPivot);

  // Espresso Counter in background (z = -1.55)
  const counterBase = box(3.4, 0.94, 0.64, woodDarkMat);
  counterBase.position.set(0.45, 0.47, -1.55);
  group.add(counterBase);
  const counterTop = box(3.48, 0.06, 0.70, counterTopMat);
  counterTop.position.set(0.45, 0.97, -1.55);
  group.add(counterTop);

  // Brushed-steel espresso machine on counter left
  const espresso = box(0.56, 0.42, 0.36, steelMat);
  espresso.position.set(-0.55, 1.21, -1.58);
  group.add(espresso);
  // Glass pastry display case on counter right
  const pastryGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.32, 0.38),
    new THREE.MeshStandardMaterial({ color: 0xf4f8fa, roughness: 0.15, transparent: true, opacity: 0.38 })
  );
  pastryGlass.position.set(1.22, 1.16, -1.54);
  group.add(pastryGlass);
  // Warm golden croissants inside pastry case
  for (const px of [1.06, 1.22, 1.36]) {
    const croissant = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.022, 8, 12, Math.PI * 1.35), mat(0xd4964c, 0.75));
    croissant.rotation.x = Math.PI / 2;
    croissant.position.set(px, 1.03, -1.54);
    group.add(croissant);
  }

  // Chalkboard Café Menu on back wall
  const menuFrame = box(1.72, 0.88, 0.04, woodWarmMat);
  menuFrame.position.set(0.45, 1.96, -2.43);
  group.add(menuFrame);
  const menuBoard = box(1.60, 0.76, 0.03, mat(0x283230, 0.92));
  menuBoard.position.set(0.45, 1.96, -2.41);
  group.add(menuBoard);
  // Subtle chalk menu lines
  const chalkMat = mat(0xeae3d2, 0.95);
  for (let row = 0; row < 4; row++) {
    const lineL = box(0.48 - (row % 2) * 0.1, 0.022, 0.008, chalkMat);
    lineL.position.set(0.08, 2.16 - row * 0.14, -2.39);
    group.add(lineL);
    const lineR = box(0.42, 0.022, 0.008, chalkMat);
    lineR.position.set(0.84, 2.16 - row * 0.14, -2.39);
    group.add(lineR);
  }

  // Two warm brass pendant lights hanging above the espresso bar
  for (const lx of [-0.25, 1.15]) {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.95, 8), mat(0x282828, 0.6));
    cord.position.set(lx, 2.95, -1.55);
    group.add(cord);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.18, 18, 1, true), brassMat);
    shade.position.set(lx, 2.42, -1.55);
    group.add(shade);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xfff5d6, emissive: 0xffd27d, emissiveIntensity: 1.5 })
    );
    bulb.position.set(lx, 2.36, -1.55);
    group.add(bulb);
  }

  // Cozy round café bistro table on viewer-right foreground/midground with coffee cups
  const tableX = 1.48;
  const tableZ = -0.35;
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.40, 0.04, 24), woodWarmMat);
  tableTop.position.set(tableX, 0.74, tableZ);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  group.add(tableTop);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.72, 12), mat(0x2d3236, 0.45, 0.5));
  tableLeg.position.set(tableX, 0.36, tableZ);
  group.add(tableLeg);
  const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.03, 18), mat(0x2d3236, 0.45, 0.5));
  tableBase.position.set(tableX, 0.015, tableZ);
  group.add(tableBase);
  for (const [cx, cz] of [
    [-0.14, 0.08],
    [0.12, -0.10],
  ] as const) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.030, 0.075, 14), mat(0xf6efe6, 0.4));
    cup.position.set(tableX + cx, 0.798, tableZ + cz);
    group.add(cup);
  }

  return {
    group,
    setDoorOpen(amount: number) {
      const open = THREE.MathUtils.clamp(amount, 0, 1);
      // Swings inward smoothly into the sunlit café (0° -> 76°)
      doorPivot.rotation.y = open * 1.32;
    },
  };
}

interface SceneCastSpec {
  left: { avatarId: string; gender: RocketboxGender };
  right: { avatarId: string; gender: RocketboxGender };
  extra?: { avatarId: string; gender: RocketboxGender };
}

const SCENE_CAST: Record<RocketboxStorySceneId, SceneCastSpec> = {
  'l1-conv-1': {
    left: { avatarId: 'Business_Male_02', gender: 'male' }, // Kavi's suited Neighbor
    right: { avatarId: 'Female_Adult_11', gender: 'female' }, // Sakura
  },
  'l1-conv-2': {
    left: { avatarId: 'Female_Adult_15', gender: 'female' }, // Emma
    right: { avatarId: 'Female_Adult_11', gender: 'female' }, // Sakura (identity continuity!)
    extra: { avatarId: 'Chef_Female_01', gender: 'female' }, // Background Barista
  },
};

const _proj = new THREE.Vector3();

export class RocketboxStoryController {
  private readonly sceneId: RocketboxStorySceneId;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly camera: THREE.PerspectiveCamera;
  private readonly pmrem: THREE.PMREMGenerator;
  private readonly envRT: THREE.WebGLRenderTarget;
  private readonly room: InteractiveRoomRig;

  private leftActor: RocketboxActor | null = null;
  private rightActor: RocketboxActor | null = null;
  private extraActor: RocketboxActor | null = null;
  private disposed = false;

  private lastSec = performance.now() / 1000;
  private elapsedSec = 0;

  // Smooth camera interpolation state
  private camPos = new THREE.Vector3(0, 1.55, 2.85);
  private camTarget = new THREE.Vector3(0, 1.24, -0.1);
  private camGoalPos = new THREE.Vector3(0, 1.55, 2.85);
  private camGoalTarget = new THREE.Vector3(0, 1.24, -0.1);
  private camInitialized = false;

  // Current door open factor (0..1)
  private doorAmount = 0.85;
  private lastLeftClip = '';
  private lastRightClip = '';

  constructor(canvas: HTMLCanvasElement, sceneId: RocketboxStorySceneId) {
    this.sceneId = sceneId;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(sceneId === 'l1-conv-1' ? 0xe8e0d4 : 0xf1e6d5);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.72;

    // Warm daylight studio lighting tuned so Rocketbox faces and outfits read brightly & clearly
    const hemi = new THREE.HemisphereLight(0xfff9f0, 0xd4c3ab, 1.08);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff3df, 2.05);
    key.position.set(-1.8, 3.3, 3.0);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 10;
    key.shadow.camera.left = -3.2;
    key.shadow.camera.right = 3.2;
    key.shadow.camera.top = 3.2;
    key.shadow.camera.bottom = -1.5;
    key.shadow.bias = -0.0005;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0xedf4ff, 1.02);
    fill.position.set(1.6, 2.1, 2.9);
    this.scene.add(fill);

    this.camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 25);

    this.room = sceneId === 'l1-conv-1' ? buildElevatorLobbySet() : buildCafeSet();
    this.scene.add(this.room.group);
    this.room.setDoorOpen(0.85);
  }

  public async load(): Promise<void> {
    const spec = SCENE_CAST[this.sceneId];
    const [left, right, extra] = await Promise.all([
      loadRocketboxActor(spec.left.avatarId, spec.left.gender),
      loadRocketboxActor(spec.right.avatarId, spec.right.gender),
      spec.extra ? loadRocketboxActor(spec.extra.avatarId, spec.extra.gender) : Promise.resolve(null),
    ]);

    if (this.disposed) {
      left.dispose();
      right.dispose();
      extra?.dispose();
      return;
    }

    this.leftActor = left;
    this.rightActor = right;
    this.extraActor = extra;

    if (this.sceneId === 'l1-conv-1') {
      left.root.position.set(-0.48, 0, -0.05);
      left.root.rotation.y = 0.58;
      right.root.position.set(0.46, 0, 0.18);
      right.root.rotation.y = -0.78;
    } else {
      left.root.position.set(-0.52, 0, 0.14);
      left.root.rotation.y = 0.85;
      right.root.position.set(0.46, 0, 0.16);
      right.root.rotation.y = -0.82;
      if (extra) {
        extra.root.position.set(0.32, 0, -2.02);
        extra.root.rotation.y = 0.12;
        extra.crossfadeTo('work_table', 0, true, 2.0);
        extra.update(0.016);
        this.scene.add(extra.root);
      }
    }

    left.crossfadeTo('idle_breathe', 0, true, 0.4);
    right.crossfadeTo('listen', 0, true, 1.2);
    left.update(0.016);
    right.update(0.016);

    this.scene.add(left.root);
    this.scene.add(right.root);
  }

  public resize(cssW: number, cssH: number): void {
    const w = Math.max(2, Math.floor(cssW));
    const h = Math.max(2, Math.floor(cssH));
    this.renderer.setSize(w, h, false);
    const aspect = w / h;
    this.camera.aspect = aspect;
    // Widen horizontal framing gracefully in narrower side-by-side panes so doors & both actors fit cleanly
    this.camera.fov = aspect < 1.05 ? 48 : aspect < 1.32 ? 44 : 36;
    this.camera.updateProjectionMatrix();
  }

  public projectAnchors(): { left?: ActorAnchor2D; right?: ActorAnchor2D } {
    const out: { left?: ActorAnchor2D; right?: ActorAnchor2D } = {};
    const projectActor = (actor: RocketboxActor | null): ActorAnchor2D | undefined => {
      if (!actor) return undefined;
      _proj.set(actor.root.position.x, 0.05, actor.root.position.z).project(this.camera);
      const footXPct = ((_proj.x + 1) * 0.5) * 100;
      _proj.set(actor.root.position.x, actor.eyeHeight + 0.16, actor.root.position.z).project(this.camera);
      const headYPct = ((1 - _proj.y) * 0.5) * 100;
      return {
        footXPct: THREE.MathUtils.clamp(footXPct, 14, 86),
        headYPct: THREE.MathUtils.clamp(headYPct, 8, 60),
      };
    };
    out.left = projectActor(this.leftActor);
    out.right = projectActor(this.rightActor);
    return out;
  }

  public render(input: StoryFrameInput): void {
    if (this.disposed) return;

    const now = performance.now() / 1000;
    const dt = Math.min(0.05, Math.max(0.001, now - this.lastSec));
    this.lastSec = now;
    this.elapsedSec += dt;

    const left = this.leftActor;
    const right = this.rightActor;
    if (!left || !right) {
      this.renderer.render(this.scene, this.camera);
      return;
    }

    const u = THREE.MathUtils.clamp(input.turnProgress, 0, 1);
    const turn = input.turnIndex;
    const leftSpeaking = input.isSpeechActive && input.activeSpeakerSide === 'left';
    const rightSpeaking = input.isSpeechActive && input.activeSpeakerSide === 'right';

    let targetDoor = 0.92;
    let desiredLeftClip = leftSpeaking ? 'talk' : 'listen';
    let desiredRightClip = rightSpeaking ? 'talk' : 'listen';

    if (this.sceneId === 'l1-conv-1') {
      // --- SCENE A: Apartment Elevator (sliding doors + Neighbor stepping out of cab) ---
      if (turn === 0) {
        if (input.isSpeechActive && u < 0.34) {
          const stepT = THREE.MathUtils.smoothstep(u / 0.34, 0, 1);
          targetDoor = THREE.MathUtils.lerp(0.22, 1.0, THREE.MathUtils.smoothstep(u / 0.24, 0, 1));
          left.root.position.set(
            THREE.MathUtils.lerp(-0.22, -0.48, stepT),
            0,
            THREE.MathUtils.lerp(-0.62, -0.02, stepT)
          );
          left.root.rotation.y = THREE.MathUtils.lerp(0.18, 0.62, stepT);
          desiredLeftClip = 'walk';
        } else {
          targetDoor = 1.0;
          left.root.position.set(-0.48, 0, -0.02);
          left.root.rotation.y = 0.62;
        }
        right.root.position.set(0.46, 0, 0.16);
        right.root.rotation.y = -0.82;
        this.room.setElevatorFloorLight?.(false);
        this.camGoalPos.set(0.02, 1.48, 2.72);
        this.camGoalTarget.set(-0.02, 1.24, -0.12);
      } else if (turn === 1) {
        // Medium shot favoring Sakura replying warmly
        targetDoor = 1.0;
        left.root.position.set(-0.48, 0, -0.02);
        left.root.rotation.y = 0.68;
        right.root.position.set(0.46, 0, 0.16);
        right.root.rotation.y = -0.85;
        this.room.setElevatorFloorLight?.(false);
        this.camGoalPos.set(-0.24, 1.50, 1.98);
        this.camGoalTarget.set(0.24, 1.36, 0.08);
      } else if (turn === 2) {
        // Medium shot favoring Neighbor explaining his early meeting
        targetDoor = 1.0;
        left.root.position.set(-0.48, 0, -0.02);
        left.root.rotation.y = 0.66;
        right.root.position.set(0.46, 0, 0.16);
        right.root.rotation.y = -0.85;
        this.room.setElevatorFloorLight?.(false);
        this.camGoalPos.set(0.28, 1.54, 2.02);
        this.camGoalTarget.set(-0.28, 1.40, -0.02);
      } else {
        // Turn 4: Warm two-shot; elevator arrives & doors begin sliding shut near the end
        const closing = input.isSpeechActive && u > 0.68 ? (u - 0.68) / 0.32 : 0;
        targetDoor = THREE.MathUtils.lerp(1.0, 0.28, closing);
        this.room.setElevatorFloorLight?.(closing > 0.15);
        left.root.position.set(-0.48, 0, -0.02);
        left.root.rotation.y = 0.64;
        right.root.position.set(0.46, 0, 0.16);
        right.root.rotation.y = -0.82;
        this.camGoalPos.set(0.0, 1.50, 2.45);
        this.camGoalTarget.set(-0.02, 1.30, 0.04);
      }
    } else {
      // --- SCENE B: Sunlit Café (swinging wooden door + Emma walking in & waving to Sakura) ---
      if (turn === 0) {
        if (input.isSpeechActive && u < 0.42) {
          const walkT = THREE.MathUtils.smoothstep(u / 0.42, 0, 1);
          // Door swings wide open as Emma enters, then starts closing behind her
          targetDoor = u < 0.28 ? THREE.MathUtils.smoothstep(u / 0.16, 0, 1) : THREE.MathUtils.lerp(1.0, 0.18, (u - 0.28) / 0.14);
          left.root.position.set(
            THREE.MathUtils.lerp(-1.58, -0.52, walkT),
            0,
            THREE.MathUtils.lerp(-0.78, 0.12, walkT)
          );
          left.root.rotation.y = THREE.MathUtils.lerp(1.02, 0.86, walkT);
          desiredLeftClip = 'walk';
          right.root.position.set(0.48, 0, 0.16);
          right.root.rotation.y = THREE.MathUtils.lerp(-2.2, -0.86, walkT);
        } else {
          targetDoor = input.isSpeechActive ? 0.12 : 0.72;
          left.root.position.set(-0.52, 0, 0.12);
          left.root.rotation.y = 0.86;
          right.root.position.set(0.48, 0, 0.16);
          right.root.rotation.y = -0.86;
          if (leftSpeaking && u < 0.78) {
            desiredLeftClip = 'wave';
          }
        }
        this.camGoalPos.set(-0.08, 1.50, 3.12);
        this.camGoalTarget.set(-0.22, 1.24, -0.22);
      } else if (turn === 1) {
        targetDoor = 0.06;
        left.root.position.set(-0.52, 0, 0.12);
        left.root.rotation.y = 0.86;
        right.root.position.set(0.48, 0, 0.16);
        right.root.rotation.y = -0.88;
        this.camGoalPos.set(-0.26, 1.48, 1.92);
        this.camGoalTarget.set(0.28, 1.36, 0.12);
      } else if (turn === 2) {
        targetDoor = 0.06;
        left.root.position.set(-0.52, 0, 0.12);
        left.root.rotation.y = 0.88;
        right.root.position.set(0.48, 0, 0.16);
        right.root.rotation.y = -0.88;
        this.camGoalPos.set(0.28, 1.48, 1.92);
        this.camGoalTarget.set(-0.30, 1.36, 0.10);
      } else {
        targetDoor = 0.06;
        left.root.position.set(-0.52, 0, 0.12);
        left.root.rotation.y = 0.84;
        right.root.position.set(0.48, 0, 0.16);
        right.root.rotation.y = -0.84;
        this.camGoalPos.set(0.0, 1.49, 2.38);
        this.camGoalTarget.set(0.0, 1.32, 0.06);
      }
    }

    // Smooth door motion
    this.doorAmount = THREE.MathUtils.lerp(
      this.doorAmount,
      targetDoor,
      input.reducedMotion ? 1 : 1 - Math.exp(-6.5 * dt)
    );
    this.room.setDoorOpen(this.doorAmount);

    // Smooth cinematic camera glide
    if (!this.camInitialized || input.reducedMotion) {
      this.camPos.copy(this.camGoalPos);
      this.camTarget.copy(this.camGoalTarget);
      this.camInitialized = true;
    } else {
      const alpha = 1 - Math.exp(-4.2 * dt);
      this.camPos.lerp(this.camGoalPos, alpha);
      this.camTarget.lerp(this.camGoalTarget, alpha);
    }
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camTarget);

    // Crossfade body animations
    const leftKey = `${desiredLeftClip}:${turn}`;
    if (leftKey !== this.lastLeftClip) {
      this.lastLeftClip = leftKey;
      const offset = desiredLeftClip === 'talk' ? ((turn * 4.3) % 16) : 0;
      left.crossfadeTo(desiredLeftClip, 0.30, desiredLeftClip !== 'wave', desiredLeftClip === 'wave' ? 0 : offset);
    }
    const rightKey = `${desiredRightClip}:${turn}`;
    if (rightKey !== this.lastRightClip) {
      this.lastRightClip = rightKey;
      const offset = desiredRightClip === 'talk' ? ((turn * 5.1) % 16) : 1.4;
      right.crossfadeTo(desiredRightClip, 0.30, true, offset);
    }

    const animDt = input.reducedMotion ? dt * 0.25 : dt;
    left.update(animDt);
    right.update(animDt);
    this.extraActor?.update(animDt * 0.85);

    // Drive real 15-viseme + ARKit lip-sync & attentive listener faces
    const approxDur = input.track?.duration ?? Math.max(1.4, input.spokenText.split(/\s+/).length * 0.36 + 0.35);
    const tAudio = u * approxDur;

    updateRocketboxFace(
      left,
      {
        speaking: leftSpeaking,
        spokenText: leftSpeaking ? input.spokenText : '',
        tAudio: leftSpeaking ? tAudio : 0,
        audioDuration: approxDur,
        track: leftSpeaking ? input.track : undefined,
        elapsed: this.elapsedSec,
        warmth: this.sceneId === 'l1-conv-2' ? 0.48 : 0.34,
        browExpressive: leftSpeaking ? 0.35 : 0.14,
        reducedMotion: input.reducedMotion,
        seedOffset: 0.2,
      },
      dt
    );

    updateRocketboxFace(
      right,
      {
        speaking: rightSpeaking,
        spokenText: rightSpeaking ? input.spokenText : '',
        tAudio: rightSpeaking ? tAudio : 0,
        audioDuration: approxDur,
        track: rightSpeaking ? input.track : undefined,
        elapsed: this.elapsedSec,
        warmth: this.sceneId === 'l1-conv-2' ? 0.50 : 0.40,
        browExpressive: rightSpeaking ? 0.36 : 0.18,
        reducedMotion: input.reducedMotion,
        seedOffset: 1.9,
      },
      dt
    );

    if (this.extraActor) {
      updateRocketboxFace(
        this.extraActor,
        {
          speaking: false,
          spokenText: '',
          tAudio: 0,
          audioDuration: 1,
          elapsed: this.elapsedSec,
          warmth: 0.25,
          browExpressive: 0.08,
          reducedMotion: input.reducedMotion,
          seedOffset: 3.1,
        },
        dt
      );
    }

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    this.disposed = true;
    this.leftActor?.dispose();
    this.rightActor?.dispose();
    this.extraActor?.dispose();
    this.envRT.dispose();
    this.renderer.dispose();
  }
}
