/**
 * Real-time Three.js 3D Language-Institute Classroom & Microsoft Rocketbox Animation Engine
 * for Artico's Rehearsal Studio.
 *
 * - Seats Kavi's curated Microsoft Rocketbox (`lod=full`, 175 blendshapes, MIT) classmates
 *   in a wooden classroom chair at a warm oak study table with an open Artico English
 *   textbook, pen, notebook, and subtle per-scene contextual props (`cafe`, `office`,
 *   `dining`, `transit`, `clinic`, `home`).
 * - Uses layered seated mocap (`sit_table_idle` lower-body seated base + upper-body
 *   `sit_table_idle`, `talk`, and `wave` gestures) so the classmate stays comfortably
 *   seated at the table while gesturing naturally.
 * - Synchronizes all 15 Oculus visemes (`AA_VI_*`) + ARKit jaw/lips/smile/brows/blinks (`AK_*`)
 *   to Artico's recorded Gemini TTS audio + forced-aligned timings.
 */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Track } from '../study/ink/direction';
import {
  aimActorEyesAtTarget,
  aimActorHeadAtTarget,
  applyActorSpaceBoneRotation,
  boneKey,
  loadRocketboxActor,
  updateRocketboxFace,
  type BonePoseSnapshot,
  type RocketboxActor,
} from '../study/stage3d/rocketboxRuntime';
import {
  CLASSMATES,
  classifyTurnTone,
  type ClassmateId,
  type ClassroomMood,
} from './rehearsalCast';

export interface RehearsalFrameInput {
  speaking: boolean;
  spokenText: string;
  turnIndex: number;
  totalTurns?: number;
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

const SEATED_EYE_TARGET_Y = 1.26;
const DESK_TOP_Y = 0.720;

const AXIS_PITCH = new THREE.Vector3(1, 0, 0);
const AXIS_YAW = new THREE.Vector3(0, 1, 0);
const AXIS_ROLL = new THREE.Vector3(0, 0, 1);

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
  const hemiLight = new THREE.HemisphereLight(0xfff8ee, 0xd4c2aa, 0.96);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff3e2, 2.05);
  keyLight.position.set(-1.1, 2.25, 2.25);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.4;
  keyLight.shadow.camera.far = 6.5;
  keyLight.shadow.camera.left = -1.3;
  keyLight.shadow.camera.right = 1.3;
  keyLight.shadow.camera.top = 1.3;
  keyLight.shadow.camera.bottom = -1.3;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.022;
  keyLight.shadow.radius = 3.5;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xeef3fc, 0.92);
  fillLight.position.set(1.4, 1.55, 1.95);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xffe6c2, 0.92);
  rimLight.position.set(0.6, 2.15, -1.2);
  scene.add(rimLight);

  const room = new THREE.Group();
  scene.add(room);

  const wallMat = makeMat(0xefe6d7, 0.94);
  const wainscotMat = makeMat(0xcfa980, 0.80);
  const oakMat = makeMat(0xc19263, 0.66);
  const oakEdgeMat = makeMat(0xa5764a, 0.70);
  const oakDarkMat = makeMat(0x8a613c, 0.74);
  const frameMat = makeMat(0xded3c1, 0.82);

  // Back wall + wainscot + chair rail (proportioned to seated classroom eye level)
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 3.6), wallMat);
  backWall.position.set(0, 1.55, -1.28);
  backWall.receiveShadow = true;
  room.add(backWall);

  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.84, 0.04), wainscotMat);
  wainscot.position.set(0, 0.42, -1.26);
  wainscot.receiveShadow = true;
  room.add(wainscot);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.045, 0.065), oakMat);
  rail.position.set(0, 0.84, -1.25);
  room.add(rail);

  // Sunlit classroom window on viewer-left
  const winGroup = new THREE.Group();
  winGroup.position.set(-1.08, 1.38, -1.24);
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
  shelfGroup.position.set(-0.62, 0.86, -1.14);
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
  boardGroup.position.set(0.72, 1.36, -1.24);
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

  // Warm wooden classroom chair behind the seated classmate (visible backrest cues seated posture)
  const chair = new THREE.Group();
  chair.position.set(0, 0, -0.16);
  const chairSeat = makeRoundedBox(0.46, 0.036, 0.42, oakEdgeMat);
  chairSeat.position.set(0, 0.44, 0.06);
  chair.add(chairSeat);
  for (const px of [-0.21, 0.21]) {
    const post = makeRoundedBox(0.034, 0.56, 0.034, oakDarkMat);
    post.position.set(px, 0.70, -0.12);
    post.rotation.x = -0.06;
    chair.add(post);
  }
  const topRail = makeRoundedBox(0.46, 0.072, 0.030, oakDarkMat);
  topRail.position.set(0, 0.94, -0.138);
  chair.add(topRail);
  const midRail = makeRoundedBox(0.42, 0.042, 0.024, oakDarkMat);
  midRail.position.set(0, 0.72, -0.122);
  chair.add(midRail);
  for (const sx of [-0.11, 0, 0.11]) {
    const slat = makeRoundedBox(0.038, 0.24, 0.018, oakEdgeMat);
    slat.position.set(sx, 0.83, -0.13);
    chair.add(slat);
  }
  room.add(chair);

  // Shared warm oak classroom study table directly in front of the seated classmate
  const desk = makeRoundedBox(2.3, 0.044, 0.74, oakMat);
  desk.position.set(0, DESK_TOP_Y - 0.022, 0.49);
  room.add(desk);

  const deskEdge = makeRoundedBox(2.3, 0.044, 0.018, oakEdgeMat);
  deskEdge.position.set(0, DESK_TOP_Y - 0.022, 0.125);
  room.add(deskEdge);

  const deskApron = makeRoundedBox(2.16, 0.075, 0.62, oakDarkMat);
  deskApron.position.set(0, DESK_TOP_Y - 0.082, 0.49);
  room.add(deskApron);

  // Hero open Artico English textbook + highlighter accent + pen right on the table in front of them
  const textbook = new THREE.Group();
  textbook.position.set(0.18, DESK_TOP_Y, 0.36);
  textbook.rotation.y = -0.14;
  const cover = makeRoundedBox(0.36, 0.012, 0.25, makeMat(0x27456c, 0.78));
  cover.position.y = 0.006;
  textbook.add(cover);
  const spine = makeRoundedBox(0.016, 0.014, 0.252, makeMat(0x1d3454, 0.82));
  spine.position.y = 0.008;
  textbook.add(spine);
  const pageL = makeRoundedBox(0.164, 0.013, 0.232, makeMat(0xfaf5eb, 0.92));
  pageL.position.set(-0.086, 0.016, 0);
  pageL.rotation.z = 0.032;
  textbook.add(pageL);
  const pageR = makeRoundedBox(0.164, 0.013, 0.232, makeMat(0xf7f1e4, 0.92));
  pageR.position.set(0.086, 0.016, 0);
  pageR.rotation.z = -0.032;
  textbook.add(pageR);
  const inkMat = makeMat(0x6e7b8b, 0.95);
  const highlightMat = makeMat(0xf3cf72, 0.86);
  for (let i = 0; i < 6; i++) {
    const lineL = new THREE.Mesh(new THREE.BoxGeometry(0.118 - (i % 2) * 0.018, 0.0016, 0.0065), inkMat);
    lineL.position.set(-0.086, 0.0235, -0.072 + i * 0.027);
    textbook.add(lineL);
    const lineR = new THREE.Mesh(new THREE.BoxGeometry(0.112 - ((i + 1) % 2) * 0.020, 0.0016, 0.0065), i === 2 ? highlightMat : inkMat);
    lineR.position.set(0.086, 0.0235, -0.072 + i * 0.027);
    textbook.add(lineR);
  }
  const bookmark = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.002, 0.09), makeMat(0xc95f4a, 0.8));
  bookmark.position.set(0.004, 0.023, 0.095);
  bookmark.rotation.y = 0.14;
  textbook.add(bookmark);
  const pen = new THREE.Mesh(new THREE.CylinderGeometry(0.0052, 0.0052, 0.155, 10), makeMat(0x2c425c, 0.42, 0.18));
  pen.rotation.set(Math.PI / 2, 0, 0.28);
  pen.position.set(0.215, 0.006, 0.02);
  textbook.add(pen);
  room.add(textbook);

  // Second compact study notebook near the front-left of the table for a shared-desk classroom feel
  const notebook = new THREE.Group();
  notebook.position.set(-0.24, DESK_TOP_Y, 0.45);
  notebook.rotation.y = 0.20;
  const nbCover = makeRoundedBox(0.16, 0.010, 0.21, makeMat(0x527162, 0.84));
  nbCover.position.y = 0.005;
  notebook.add(nbCover);
  const nbPage = makeRoundedBox(0.146, 0.006, 0.196, makeMat(0xf8f4ec, 0.94));
  nbPage.position.y = 0.011;
  notebook.add(nbPage);
  room.add(notebook);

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
      g.add(makeMug(0xf4ece0, -0.42, 0.34));
      const card = makeRoundedBox(0.09, 0.11, 0.008, makeMat(0xd4b68c, 0.85));
      card.position.set(-0.52, DESK_TOP_Y + 0.052, 0.29);
      card.rotation.set(-0.18, 0.38, 0);
      g.add(card);
    } else if (kind === 'office') {
      const lap = new THREE.Group();
      lap.position.set(-0.46, DESK_TOP_Y, 0.33);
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
      saucer.position.set(-0.42, DESK_TOP_Y + 0.005, 0.34);
      g.add(saucer);
      const cup = makeMug(0xc97b58, -0.42, 0.34);
      cup.scale.set(0.86, 0.72, 0.86);
      cup.position.y = DESK_TOP_Y + 0.008;
      g.add(cup);
    } else if (kind === 'transit') {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.037, 0.028, 0.112, 16), makeMat(0xf4efe8, 0.80));
      cup.position.set(-0.42, DESK_TOP_Y + 0.056, 0.34);
      g.add(cup);
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.033, 0.042, 16), makeMat(0xbc9163, 0.88));
      sleeve.position.set(-0.42, DESK_TOP_Y + 0.052, 0.34);
      g.add(sleeve);
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.040, 0.038, 0.014, 16), makeMat(0xf7f5f0, 0.50));
      lid.position.set(-0.42, DESK_TOP_Y + 0.118, 0.34);
      g.add(lid);
      // Transit pass card beside takeaway cup
      const pass = makeRoundedBox(0.085, 0.004, 0.054, makeMat(0x3a6a9c, 0.45));
      pass.position.set(-0.52, DESK_TOP_Y + 0.002, 0.42);
      pass.rotation.y = 0.28;
      g.add(pass);
    } else if (kind === 'clinic') {
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.027, 0.095, 16),
        new THREE.MeshStandardMaterial({ color: 0xd9eef5, roughness: 0.18, transparent: true, opacity: 0.72 })
      );
      glass.position.set(-0.42, DESK_TOP_Y + 0.048, 0.34);
      g.add(glass);
      // Sleek clinic clipboard beside water glass
      const clipBoard = makeRoundedBox(0.16, 0.008, 0.22, makeMat(0x4b6377, 0.72));
      clipBoard.position.set(-0.54, DESK_TOP_Y + 0.004, 0.36);
      clipBoard.rotation.y = 0.22;
      g.add(clipBoard);
      const clipSheet = makeRoundedBox(0.135, 0.004, 0.185, makeMat(0xf9f8f4, 0.94));
      clipSheet.position.set(-0.54, DESK_TOP_Y + 0.009, 0.365);
      clipSheet.rotation.y = 0.22;
      g.add(clipSheet);
    } else if (kind === 'campus') {
      // Stacked university textbooks + highlighter on desk left
      const bookA = makeRoundedBox(0.19, 0.024, 0.24, makeMat(0x43607e, 0.80));
      bookA.position.set(-0.45, DESK_TOP_Y + 0.012, 0.34);
      bookA.rotation.y = 0.18;
      g.add(bookA);
      const bookB = makeRoundedBox(0.17, 0.020, 0.21, makeMat(0xc07a52, 0.82));
      bookB.position.set(-0.44, DESK_TOP_Y + 0.034, 0.33);
      bookB.rotation.y = 0.30;
      g.add(bookB);
      const highlighter = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.12, 10), makeMat(0xf0c954, 0.50));
      highlighter.rotation.set(Math.PI / 2, 0, -0.35);
      highlighter.position.set(-0.34, DESK_TOP_Y + 0.007, 0.39);
      g.add(highlighter);
    } else if (kind === 'remote') {
      // Sleek upright smartphone on wooden dock for phone & video-call rehearsal scenes
      const dock = makeRoundedBox(0.072, 0.020, 0.056, oakDarkMat);
      dock.position.set(-0.42, DESK_TOP_Y + 0.010, 0.35);
      dock.rotation.y = 0.36;
      g.add(dock);
      const phoneBody = makeRoundedBox(0.068, 0.132, 0.009, makeMat(0x232b36, 0.35, 0.45));
      phoneBody.position.set(-0.42, DESK_TOP_Y + 0.076, 0.345);
      phoneBody.rotation.set(-0.20, 0.36, 0);
      g.add(phoneBody);
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.058, 0.116),
        new THREE.MeshStandardMaterial({ color: 0xe7f0fb, emissive: 0xbfd4f4, emissiveIntensity: 0.42, roughness: 0.2 })
      );
      screen.position.set(-0.418, DESK_TOP_Y + 0.077, 0.351);
      screen.rotation.set(-0.20, 0.36, 0);
      g.add(screen);
      g.add(makeMug(0xeae4da, -0.54, 0.30));
    } else {
      g.add(makeMug(0xd9e1d8, -0.42, 0.34));
    }
    g.visible = false;
    room.add(g);
    return g;
  };

  const moods: Record<ClassroomMood, MoodRig> = {
    home: { keyColor: 0xfff2df, keyIntensity: 2.02, fillColor: 0xeef3fc, fillIntensity: 0.90, bgColor: 0xe6dccb, windowTint: 0xffe9c4, props: makeProps('home') },
    cafe: { keyColor: 0xffebd0, keyIntensity: 2.08, fillColor: 0xf0eff8, fillIntensity: 0.88, bgColor: 0xe9dbc8, windowTint: 0xffe2b5, props: makeProps('cafe') },
    office: { keyColor: 0xfff7ec, keyIntensity: 2.00, fillColor: 0xe6effc, fillIntensity: 0.94, bgColor: 0xe3e0d8, windowTint: 0xfff2dc, props: makeProps('office') },
    dining: { keyColor: 0xffe5c2, keyIntensity: 2.04, fillColor: 0xebeef8, fillIntensity: 0.86, bgColor: 0xe6d6c3, windowTint: 0xffd9a3, props: makeProps('dining') },
    transit: { keyColor: 0xfff6e8, keyIntensity: 2.02, fillColor: 0xe6f0fc, fillIntensity: 0.92, bgColor: 0xe2dfd7, windowTint: 0xfff0d6, props: makeProps('transit') },
    clinic: { keyColor: 0xfff9f0, keyIntensity: 1.98, fillColor: 0xe6f4fb, fillIntensity: 0.96, bgColor: 0xe4e6e3, windowTint: 0xf6f9fc, props: makeProps('clinic') },
    campus: { keyColor: 0xfff4e2, keyIntensity: 2.04, fillColor: 0xebf1fc, fillIntensity: 0.92, bgColor: 0xe7dfd0, windowTint: 0xffecd0, props: makeProps('campus') },
    remote: { keyColor: 0xfff6ea, keyIntensity: 2.02, fillColor: 0xe7f0fc, fillIntensity: 0.94, bgColor: 0xe4dfd6, windowTint: 0xfff1dc, props: makeProps('remote') },
  };

  return { keyLight, fillLight, hemiLight, windowGlowMat, moods };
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
  private activeSeatedPose: BonePoseSnapshot[] | null = null;
  private actorCache = new Map<ClassmateId, { actor: RocketboxActor; seatedPose: BonePoseSnapshot[] }>();
  private loadingPromises = new Map<ClassmateId, Promise<{ actor: RocketboxActor; seatedPose: BonePoseSnapshot[] } | null>>();
  private loadingId: ClassmateId | null = null;
  private disposed = false;

  private lastTimeSec = performance.now() / 1000;
  private elapsedSec = 0;
  private speakClockSec = 0;
  private wasSpeaking = false;
  private speakBlend = 0;
  private greetBlend = 0;
  private readonly eyeTargetPos = new THREE.Vector3();

  // Critically damped joint angles so hands, head, and torso NEVER flicker or snap
  private curLean = 0;
  private curHeadPitch = 0;
  private curHeadYaw = 0;
  private curHeadRoll = 0;
  private curRUpperPitch = 0;
  private curRUpperRoll = 0;
  private curRForearmPitch = 0;
  private curRForearmYaw = 0;
  private curRForearmRoll = 0;
  private curRHandRoll = 0;
  private curLForearmPitch = 0;
  private curLForearmYaw = 0;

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
    this.renderer.toneMappingExposure = 1.09;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xe6dccb);

    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envRT = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.64;

    this.camera = new THREE.PerspectiveCamera(35, 16 / 10, 0.1, 18);
    this.camera.position.set(0, 1.26, 1.60);
    this.camera.lookAt(0, 1.03, 0.10);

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

    // Seated eye-level classroom framing: centered directly across the oak study table for natural eye contact!
    if (isNarrowSplit || aspect < 1.15) {
      this.camera.fov = 39;
      this.camera.position.set(0, 1.26, 1.76);
      this.camera.lookAt(0, 1.02, 0.10);
    } else if (aspect < 1.42) {
      this.camera.fov = 37;
      this.camera.position.set(0, 1.26, 1.66);
      this.camera.lookAt(0, 1.03, 0.10);
    } else {
      this.camera.fov = 35;
      this.camera.position.set(0, 1.26, 1.60);
      this.camera.lookAt(0, 1.03, 0.10);
    }
    this.camera.updateProjectionMatrix();
  }

  private async loadAndCacheClassmate(
    id: ClassmateId
  ): Promise<{ actor: RocketboxActor; seatedPose: BonePoseSnapshot[] } | null> {
    const existing = this.actorCache.get(id);
    if (existing) return existing;
    const inflight = this.loadingPromises.get(id);
    if (inflight) return inflight;

    const req = (async () => {
      const meta = CLASSMATES[id] ?? CLASSMATES.Male_Adult_04;
      const actor = await loadRocketboxActor(meta.id, meta.gender);
      if (this.disposed) {
        actor.dispose();
        return null;
      }
      // Sample the cleanest hands-clasped-at-table seated pose from `sit_table_idle` once,
      // then snapshot it so raw 30fps optical-mocap micro-jitter never causes body shaking!
      actor.root.position.set(0, 0, -0.06);
      actor.root.rotation.y = 0;
      actor.crossfadeTo('sit_table_idle', 0, true, 1.2);
      actor.update(0.016);
      actor.root.updateMatrixWorld(true);

      const seatedPose = actor.capturePoseSnapshot();

      // Gently level seated eye height across all 25 male & female avatars while keeping hands cleanly above desk
      const leftEye = actor.bones.get(boneKey('Bip01 LEye')) ?? actor.bones.get(boneKey('Bip01 Head'));
      if (leftEye) {
        const wp = new THREE.Vector3();
        leftEye.getWorldPosition(wp);
        const yOffset = THREE.MathUtils.clamp(SEATED_EYE_TARGET_Y - wp.y, -0.038, 0.045);
        actor.root.position.y = yOffset;
      }
      const entry = { actor, seatedPose };
      this.actorCache.set(id, entry);
      return entry;
    })().finally(() => {
      this.loadingPromises.delete(id);
    });

    this.loadingPromises.set(id, req);
    return req;
  }

  public hasClassmate(id: ClassmateId): boolean {
    return this.actorCache.has(id);
  }

  /** Preload other cast members in the active scene so role swaps & 3-person scenes swap in 0ms. */
  public preloadClassmates(ids: ClassmateId[]): void {
    for (const id of ids) {
      if (!this.actorCache.has(id) && !this.loadingPromises.has(id)) {
        void this.loadAndCacheClassmate(id).catch(() => {});
      }
    }
  }

  public async setClassmate(id: ClassmateId): Promise<void> {
    if (this.activeId === id && this.activeActor) return;
    this.loadingId = id;

    const entry = await this.loadAndCacheClassmate(id);
    if (!entry || this.disposed || this.loadingId !== id) return;
    if (this.activeActor) {
      this.actorContainer.remove(this.activeActor.root);
    }
    this.activeId = id;
    this.activeActor = entry.actor;
    this.activeSeatedPose = entry.seatedPose;
    this.speakClockSec = 0;
    this.wasSpeaking = false;
    this.speakBlend = 0;
    this.greetBlend = 0;
    this.curLean = 0;
    this.curHeadPitch = 0;
    this.curHeadYaw = 0;
    this.curHeadRoll = 0;
    this.curRUpperPitch = 0;
    this.curRUpperRoll = 0;
    this.curRForearmPitch = 0;
    this.curRForearmYaw = 0;
    this.curRForearmRoll = 0;
    this.curRHandRoll = 0;
    this.curLForearmPitch = 0;
    this.curLForearmYaw = 0;
    this.actorContainer.add(entry.actor.root);
  }

  public render(input: RehearsalFrameInput): void {
    if (this.disposed) return;

    const nowSec = performance.now() / 1000;
    const dt = Math.min(0.05, Math.max(0.001, nowSec - this.lastTimeSec));
    this.lastTimeSec = nowSec;
    this.elapsedSec += dt;

    const actor = this.activeActor;
    const seatedPose = this.activeSeatedPose;
    if (actor && seatedPose) {
      // 1) Restore rock-steady seated pose snapshot (0% raw mocap tremor, 0% desk clipping!)
      actor.restorePoseSnapshot(seatedPose);

      // 2) Maintain a silky-smooth monotonic speaking clock (never stutters or snaps on audioEl.currentTime!)
      if (input.speaking) {
        if (!this.wasSpeaking) {
          this.speakClockSec = 0;
        }
        this.speakClockSec += dt;
      }
      this.wasSpeaking = input.speaking;

      const tone = classifyTurnTone(input.spokenText, input.turnIndex, input.totalTurns ?? 4);
      const targetSpeak = input.speaking ? 1 : 0;
      const isFriendlyLift =
        input.speaking &&
        !input.reducedMotion &&
        (tone === 'greeting' || tone === 'farewell') &&
        this.speakClockSec < 1.65;
      const targetGreet = isFriendlyLift ? 1 : 0;

      const motionScale = input.reducedMotion ? 0.2 : 1.0;
      const kBlend = input.reducedMotion ? 1 : 1 - Math.exp(-4.8 * dt);
      const kJoint = input.reducedMotion ? 1 : 1 - Math.exp(-5.4 * dt);
      const kHead = input.reducedMotion ? 1 : 1 - Math.exp(-5.0 * dt);

      this.speakBlend = THREE.MathUtils.lerp(this.speakBlend, targetSpeak, kBlend);
      this.greetBlend = THREE.MathUtils.lerp(this.greetBlend, targetGreet, kBlend);

      const t = this.elapsedSec;
      const ts = this.speakClockSec;

      // Ultra-smooth C-infinity human breathing (0.23 Hz chest rise) + tone-aware forward lean
      const breath = Math.sin(t * 1.45) * 0.008 * motionScale;
      const leanAmount = tone === 'empathy' || tone === 'apology' ? 0.048 : tone === 'enthusiastic' ? 0.042 : 0.034;
      const goalLean = (leanAmount * this.speakBlend + breath) * motionScale;
      this.curLean = THREE.MathUtils.lerp(this.curLean, goalLean, kJoint);
      applyActorSpaceBoneRotation(actor, 'Bip01 Spine1', AXIS_PITCH, breath * 0.55);
      applyActorSpaceBoneRotation(actor, 'Bip01 Spine2', AXIS_PITCH, this.curLean);

      // 3) True eye-level head orientation directly toward the learner (rock-steady, zero shake!)
      this.eyeTargetPos.set(this.camera.position.x, this.camera.position.y + 0.04, this.camera.position.z);
      aimActorHeadAtTarget(actor, this.eyeTargetPos, 0.40, 1.0);

      // Smoothly damped conversational head nods & pragmatic social tilts
      const nodAmp = tone === 'enthusiastic' ? 0.042 : tone === 'hesitant' ? 0.022 : 0.032;
      const pitchBias = tone === 'question' ? -0.022 : tone === 'apology' ? 0.024 : 0.0;
      const speakNod = Math.sin(ts * 2.4 + 0.2) * nodAmp + pitchBias;
      const listenNod = Math.pow(Math.max(0, Math.sin(t * 1.05)), 10) * 0.026;
      const goalHeadPitch = (speakNod * this.speakBlend + listenNod * (1 - this.speakBlend)) * motionScale;
      const goalHeadYaw = Math.sin(ts * 1.15 + input.turnIndex) * 0.030 * this.speakBlend * motionScale;
      const toneRoll =
        tone === 'question'
          ? 0.046
          : tone === 'apology' || tone === 'empathy'
            ? -0.048
            : tone === 'hesitant'
              ? 0.040
              : Math.sin(ts * 0.95 + 0.7) * 0.022;
      const goalHeadRoll = toneRoll * this.speakBlend * motionScale;

      this.curHeadPitch = THREE.MathUtils.lerp(this.curHeadPitch, goalHeadPitch, kHead);
      this.curHeadYaw = THREE.MathUtils.lerp(this.curHeadYaw, goalHeadYaw, kHead);
      this.curHeadRoll = THREE.MathUtils.lerp(this.curHeadRoll, goalHeadRoll, kHead);

      applyActorSpaceBoneRotation(actor, 'Bip01 Head', AXIS_PITCH, this.curHeadPitch);
      applyActorSpaceBoneRotation(actor, 'Bip01 Head', AXIS_YAW, this.curHeadYaw);
      applyActorSpaceBoneRotation(actor, 'Bip01 Head', AXIS_ROLL, this.curHeadRoll);

      // 4) Lock both eyeballs straight onto the learner's eye line
      aimActorEyesAtTarget(actor, this.eyeTargetPos, 1.0);

      // 5) Calm, graceful, critically-damped seated tabletop hand gestures (zero flicker, zero snapping!)
      const talkBlend = this.speakBlend * (1 - this.greetBlend) * motionScale;
      const greet = this.greetBlend * motionScale;
      const gestureEnergy = tone === 'enthusiastic' ? 1.18 : tone === 'apology' || tone === 'empathy' ? 0.78 : 1.0;

      const phraseWaveR = 0.5 + 0.5 * Math.sin(ts * 1.75 - 0.5);
      const phraseWaveL = 0.5 + 0.5 * Math.sin(ts * 1.35 + 1.4);
      const gentleGreetSway = Math.sin(ts * 3.0) * 0.08 * greet;

      const goalRUpperPitch = -0.22 * greet;
      const goalRUpperRoll = -0.14 * greet;
      const goalRForearmPitch = -(0.09 + phraseWaveR * 0.14) * gestureEnergy * talkBlend - 0.34 * greet;
      const goalRForearmYaw = -(0.05 + phraseWaveR * 0.07) * gestureEnergy * talkBlend;
      const goalRForearmRoll = gentleGreetSway * 0.55;
      const goalRHandRoll = -(0.04 + phraseWaveR * 0.05) * gestureEnergy * talkBlend + gentleGreetSway;

      const goalLForearmPitch = -(0.05 + phraseWaveL * 0.10) * gestureEnergy * this.speakBlend * motionScale;
      const goalLForearmYaw = (0.04 + phraseWaveL * 0.06) * gestureEnergy * this.speakBlend * motionScale;

      this.curRUpperPitch = THREE.MathUtils.lerp(this.curRUpperPitch, goalRUpperPitch, kJoint);
      this.curRUpperRoll = THREE.MathUtils.lerp(this.curRUpperRoll, goalRUpperRoll, kJoint);
      this.curRForearmPitch = THREE.MathUtils.lerp(this.curRForearmPitch, goalRForearmPitch, kJoint);
      this.curRForearmYaw = THREE.MathUtils.lerp(this.curRForearmYaw, goalRForearmYaw, kJoint);
      this.curRForearmRoll = THREE.MathUtils.lerp(this.curRForearmRoll, goalRForearmRoll, kJoint);
      this.curRHandRoll = THREE.MathUtils.lerp(this.curRHandRoll, goalRHandRoll, kJoint);
      this.curLForearmPitch = THREE.MathUtils.lerp(this.curLForearmPitch, goalLForearmPitch, kJoint);
      this.curLForearmYaw = THREE.MathUtils.lerp(this.curLForearmYaw, goalLForearmYaw, kJoint);

      applyActorSpaceBoneRotation(actor, 'Bip01 R UpperArm', AXIS_PITCH, this.curRUpperPitch);
      applyActorSpaceBoneRotation(actor, 'Bip01 R UpperArm', AXIS_ROLL, this.curRUpperRoll);
      applyActorSpaceBoneRotation(actor, 'Bip01 R Forearm', AXIS_PITCH, this.curRForearmPitch);
      applyActorSpaceBoneRotation(actor, 'Bip01 R Forearm', AXIS_YAW, this.curRForearmYaw);
      applyActorSpaceBoneRotation(actor, 'Bip01 R Forearm', AXIS_ROLL, this.curRForearmRoll);
      applyActorSpaceBoneRotation(actor, 'Bip01 R Hand', AXIS_ROLL, this.curRHandRoll);
      applyActorSpaceBoneRotation(actor, 'Bip01 L Forearm', AXIS_PITCH, this.curLForearmPitch);
      applyActorSpaceBoneRotation(actor, 'Bip01 L Forearm', AXIS_YAW, this.curLForearmYaw);

      // 6) Pragmatic tone-aware facial acting + 15-viseme lip-sync
      const speakWarmth =
        tone === 'enthusiastic'
          ? 0.58
          : tone === 'greeting' || tone === 'farewell'
            ? 0.52
            : tone === 'apology'
              ? 0.22
              : tone === 'empathy'
                ? 0.28
                : tone === 'hesitant'
                  ? 0.34
                  : 0.45;
      const empathyAmt = input.speaking ? (tone === 'empathy' ? 0.55 : tone === 'apology' ? 0.45 : 0) : 0;
      const browAmt = input.speaking
        ? tone === 'question' || tone === 'enthusiastic'
          ? 0.28
          : tone === 'hesitant'
            ? 0.22
            : 0.16
        : 0.05;

      updateRocketboxFace(
        actor,
        {
          speaking: input.speaking,
          spokenText: input.spokenText,
          tAudio: input.tAudio,
          audioDuration: input.audioDuration,
          track: input.track,
          elapsed: this.elapsedSec,
          warmth: input.speaking ? speakWarmth : 0.54,
          browExpressive: browAmt,
          empathy: empathyAmt,
          reducedMotion: input.reducedMotion,
        },
        dt
      );
    }

    this.renderer.render(this.scene, this.camera);
  }

  public dispose(): void {
    this.disposed = true;
    for (const entry of this.actorCache.values()) {
      entry.actor.dispose();
    }
    this.actorCache.clear();
    this.envRT.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
  }
}
