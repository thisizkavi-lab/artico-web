/**
 * Sunlit Cozy Cafe 3D Stage Prototype ("Cinema Cafe" + "Pure-Code Cozy 3D")
 *
 * Combines a 100% procedural sunlit architectural cafe room (oak floorboards,
 * plaster walls, beadboard wainscoting, tall multi-pane backlit window with
 * swaying exterior trees & volumetric golden sunbeams, fluted oak counter,
 * espresso machine with rising steam, pastel canisters, hand-drawn chalk menu,
 * scalloped Monstera plant, glowing brass pendant lamp, foreground framing
 * bentwood chairs, and floating dust motes) with two switchable character modes:
 * - `cinema-glb`: Real rigged Emma & Sakura GLB actors with warm IBL lighting,
 *   soft 2048px directional morning shadows, contact shadow grounding, natural
 *   contrapposto + expressive gestures, blinking, and 15-viseme lip-sync.
 * - `cozy-code`: 100% zero-GLB stylized Koharu-inspired characters with clear
 *   blinking Canvas2D eyes, rosy cheeks, and phoneme-synced smiling mouths.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { getLiveSpeechSync } from '../../../lib/speech';
import {
  createCastActor3D,
  resolveCachedPoseGrounding,
  type InstantiatedActor3D,
} from './castRegistry';
import {
  buildVisemeTimeline,
  OCULUS_VISEME_KEYS,
  sampleVisemeWeights,
  type OculusViseme,
} from './lipsyncEn';
import {
  applyCompiledPoseToRig,
  compilePose,
  POSE_SEATED_TABLE,
  POSE_STANDING_CHAT_OPEN,
  POSE_STANDING_STRAIGHT,
  type CompiledPose,
} from './poses';
import type { ActorScreenAnchor3D, Stage3DWorldProps } from './Stage3DWorld';

export type CafeProtoVariant = 'cinema-glb' | 'cozy-code';

export interface CafePixarPrototypeProps extends Stage3DWorldProps {
  variant?: CafeProtoVariant;
}

/* --------------------------------------------------------------------------
   1. Procedural Canvas2D PBR Texture Generators
   -------------------------------------------------------------------------- */

function makeOakFloorTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e5d4bf';
  ctx.fillRect(0, 0, 1024, 1024);

  const plankH = 128;
  const tones = ['#e6d5c0', '#e0ccb4', '#eadbc8', '#dcc6ac', '#e3d0ba'];
  for (let row = 0; row < 8; row++) {
    const y = row * plankH;
    const offset = (row % 2) * 260;
    for (let col = -1; col < 3; col++) {
      const x = col * 512 + offset;
      ctx.fillStyle = tones[(row * 3 + col + 8) % tones.length]!;
      ctx.fillRect(x, y, 512, plankH);

      ctx.strokeStyle = 'rgba(148, 108, 70, 0.08)';
      ctx.lineWidth = 1.5;
      for (let g = 0; g < 18; g++) {
        const gy = y + 6 + g * 7;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(
          x + 170,
          gy + Math.sin(row + g) * 3,
          x + 340,
          gy - Math.cos(col + g) * 3,
          x + 512,
          gy
        );
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(130, 96, 64, 0.14)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x + 0.5, y + 0.5, 511, plankH - 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.2, 2.8);
  tex.anisotropy = 4;
  return tex;
}

function makePlasterWallTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#f7ece0');
  grad.addColorStop(0.55, '#eedfce');
  grad.addColorStop(1, '#e4d2bc');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 380; i++) {
    const x = (i * 197) % 512;
    const y = (i * 313) % 512;
    const r = 10 + (i % 24);
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(255, 251, 246, 0.08)' : 'rgba(176, 146, 118, 0.04)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFlutedWoodTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#d3a374';
  ctx.fillRect(0, 0, 512, 256);

  const slatW = 16;
  for (let x = 0; x < 512; x += slatW) {
    const g = ctx.createLinearGradient(x, 0, x + slatW, 0);
    g.addColorStop(0, '#a67446');
    g.addColorStop(0.2, '#d4a06e');
    g.addColorStop(0.68, '#c58f5c');
    g.addColorStop(1, '#9b683b');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, slatW, 256);

    ctx.fillStyle = 'rgba(110, 72, 38, 0.07)';
    ctx.fillRect(x + 4 + ((x / slatW) % 4), 0, 1.5, 256);
    ctx.fillRect(x + 10, 0, 1, 256);
  }
  const topShade = ctx.createLinearGradient(0, 0, 0, 38);
  topShade.addColorStop(0, 'rgba(72, 44, 22, 0.32)');
  topShade.addColorStop(1, 'rgba(72, 44, 22, 0)');
  ctx.fillStyle = topShade;
  ctx.fillRect(0, 0, 512, 38);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(3.4, 1);
  return tex;
}

function makeWainscotingTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f4ebe0';
  ctx.fillRect(0, 0, 512, 256);

  for (let x = 0; x < 512; x += 24) {
    ctx.fillStyle = 'rgba(155, 130, 105, 0.15)';
    ctx.fillRect(x, 0, 2, 256);
    ctx.fillStyle = 'rgba(255, 253, 249, 0.55)';
    ctx.fillRect(x + 2, 0, 2, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(6, 1);
  return tex;
}

function makeChalkboardTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 384;
  const ctx = c.getContext('2d')!;
  const bg = ctx.createRadialGradient(256, 170, 20, 256, 192, 310);
  bg.addColorStop(0, '#495b4e');
  bg.addColorStop(1, '#324137');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 384);

  for (let i = 0; i < 120; i++) {
    ctx.fillStyle = 'rgba(245, 242, 232, 0.025)';
    ctx.beginPath();
    ctx.arc((i * 89) % 512, (i * 53) % 384, 14 + (i % 18), 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(247, 242, 230, 0.9)';
  ctx.fillStyle = 'rgba(247, 242, 230, 0.84)';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(212, 92);
  ctx.lineTo(294, 92);
  ctx.quadraticCurveTo(292, 148, 253, 150);
  ctx.quadraticCurveTo(214, 148, 212, 92);
  ctx.closePath();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(298, 114, 15, -Math.PI * 0.45, Math.PI * 0.48);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(194, 160);
  ctx.quadraticCurveTo(253, 174, 312, 160);
  ctx.stroke();

  ctx.lineWidth = 4.5;
  for (const sx of [234, 253, 272]) {
    ctx.beginPath();
    ctx.moveTo(sx, 78);
    ctx.quadraticCurveTo(sx - 6, 64, sx + 3, 52);
    ctx.quadraticCurveTo(sx + 8, 42, sx, 34);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(245, 239, 226, 0.72)';
  const rows = [
    [98, 212, 198, 11],
    [336, 212, 74, 11],
    [98, 252, 240, 10],
    [358, 252, 52, 10],
    [98, 290, 172, 10],
    [328, 290, 82, 10],
    [136, 328, 236, 9],
  ];
  for (const [rx, ry, rw, rh] of rows) {
    ctx.beginPath();
    ctx.roundRect(rx!, ry!, rw!, rh!, 5);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRibKnitTexture(baseHex: string, grooveHex: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 8) {
    ctx.fillStyle = grooveHex;
    ctx.fillRect(x, 0, 3, 256);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(x + 3, 0, 2, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 2);
  return tex;
}

function makeDenimTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#476282';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(210, 226, 245, 0.09)';
  ctx.lineWidth = 1.2;
  for (let i = -256; i < 512; i += 5) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 5);
  return tex;
}

function makeSoftShadowBlobTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const g = ctx.createRadialGradient(64, 64, 8, 64, 64, 60);
  g.addColorStop(0, 'rgba(72, 50, 34, 0.36)');
  g.addColorStop(0.55, 'rgba(72, 50, 34, 0.14)');
  g.addColorStop(1, 'rgba(72, 50, 34, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* --------------------------------------------------------------------------
   2. Expressive Cozy-3D Face Canvas (Crisp Visible Eyes, Brows, Blinks, Smiles)
   -------------------------------------------------------------------------- */

interface FaceConfig {
  skinHex: string;
  irisHex: string;
  browHex: string;
  lipHex: string;
  blushHex: string;
}

interface LiveFaceRig {
  texture: THREE.CanvasTexture;
  draw: (state: {
    blink: number;
    mouthOpen: number;
    mouthRound: number;
    smile: number;
    browLift: number;
    gazeX: number;
  }) => void;
  dispose: () => void;
}

function createLiveFaceCanvas(cfg: FaceConfig): LiveFaceRig {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  let lastKey = '';

  const draw = ({
    blink,
    mouthOpen,
    mouthRound,
    smile,
    browLift,
    gazeX,
  }: {
    blink: number;
    mouthOpen: number;
    mouthRound: number;
    smile: number;
    browLift: number;
    gazeX: number;
  }) => {
    const key = [
      Math.round(blink * 12),
      Math.round(mouthOpen * 14),
      Math.round(mouthRound * 10),
      Math.round(smile * 10),
      Math.round(browLift * 10),
      Math.round(gazeX * 10),
    ].join('|');
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = cfg.skinHex;
    ctx.fillRect(0, 0, 512, 256);

    // Lower eye baseline (y=138) so forehead bangs sit well ABOVE eyebrows!
    const cx = 256;
    const eyeY = 138;
    const eyeSep = 38;

    // Warm peach cheek blush
    for (const side of [-1, 1]) {
      const bx = cx + side * (eyeSep + 14);
      const by = eyeY + 24;
      const g = ctx.createRadialGradient(bx, by, 2, bx, by, 26);
      g.addColorStop(0, cfg.blushHex);
      g.addColorStop(1, 'rgba(244, 154, 134, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(bx, by, 26, 0, Math.PI * 2);
      ctx.fill();
    }

    // Curved eyebrows
    ctx.strokeStyle = cfg.browHex;
    ctx.lineWidth = 4.8;
    ctx.lineCap = 'round';
    const browDy = -browLift * 6;
    for (const side of [-1, 1]) {
      const x0 = cx + side * (eyeSep - 15);
      const xMid = cx + side * (eyeSep + 2);
      const x1 = cx + side * (eyeSep + 18);
      ctx.beginPath();
      ctx.moveTo(x0, eyeY - 22 + browDy);
      ctx.quadraticCurveTo(xMid, eyeY - 29 + browDy, x1, eyeY - 20 + browDy * 0.7);
      ctx.stroke();
    }

    // Large expressive warm stylized eyes + twin catchlights
    const openScale = Math.max(0.06, 1 - blink);
    for (const side of [-1, 1]) {
      const ex = cx + side * eyeSep;
      ctx.save();
      ctx.translate(ex, eyeY);

      if (openScale < 0.16) {
        ctx.strokeStyle = '#33221d';
        ctx.lineWidth = 4.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-15, 2);
        ctx.quadraticCurveTo(0, 7, 15, 2);
        ctx.stroke();
      } else {
        ctx.save();
        ctx.scale(1, openScale);
        ctx.fillStyle = '#fffdf9';
        ctx.beginPath();
        ctx.ellipse(0, 0, 15.5, 14.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.clip();

        const gx = gazeX * 4.5;
        const irisG = ctx.createRadialGradient(gx, 2, 2, gx, 0, 12);
        irisG.addColorStop(0, cfg.irisHex);
        irisG.addColorStop(1, '#261812');
        ctx.fillStyle = irisG;
        ctx.beginPath();
        ctx.arc(gx, 0.5, 10.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#17110f';
        ctx.beginPath();
        ctx.arc(gx, 0.8, 5.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(gx - 3.8, -3.8, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(gx + 3.6, 3.4, 1.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.strokeStyle = '#2d1e19';
        ctx.lineWidth = 4.8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-16.5, -2 * openScale);
        ctx.quadraticCurveTo(
          0,
          -16 * openScale,
          16.5 + side * 3,
          -3.5 * openScale
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    // Phoneme-reactive mouth
    const my = eyeY + 36;
    const width = (18 + smile * 7) * (1 - mouthRound * 0.36);
    const openH = mouthOpen * (14 + mouthRound * 4);

    if (openH < 1.6) {
      ctx.strokeStyle = cfg.lipHex;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - width, my - smile * 3.5);
      ctx.quadraticCurveTo(cx, my + 6.5 + smile * 4.5, cx + width, my - smile * 3.5);
      ctx.stroke();
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx - width, my - smile * 3);
      ctx.quadraticCurveTo(cx, my - 3, cx + width, my - smile * 3);
      ctx.quadraticCurveTo(cx + width * 0.72, my + openH + 5, cx, my + openH + 6);
      ctx.quadraticCurveTo(cx - width * 0.72, my + openH + 5, cx - width, my - smile * 3);
      ctx.closePath();
      ctx.fillStyle = '#8d3a3c';
      ctx.fill();
      ctx.clip();
      ctx.fillStyle = '#fffaf5';
      ctx.fillRect(cx - width * 0.75, my - 5, width * 1.5, Math.min(6.2, openH * 0.46 + 2.5));
      ctx.fillStyle = '#d36f6e';
      ctx.beginPath();
      ctx.ellipse(cx, my + openH + 5, width * 0.55, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = cfg.lipHex;
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - width, my - smile * 3);
      ctx.quadraticCurveTo(cx, my - 3, cx + width, my - smile * 3);
      ctx.stroke();
    }

    texture.needsUpdate = true;
  };

  draw({ blink: 0, mouthOpen: 0, mouthRound: 0, smile: 0.85, browLift: 0.15, gazeX: 0 });
  return { texture, draw, dispose: () => texture.dispose() };
}

/* --------------------------------------------------------------------------
   3. Pure-Code Cozy Stylized Actor Builder (Koharu-Inspired Proportions!)
   -------------------------------------------------------------------------- */

interface CozyActorRig {
  root: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  leftShoulder: THREE.Group;
  leftElbow: THREE.Group;
  rightShoulder: THREE.Group;
  rightElbow: THREE.Group;
  face: LiveFaceRig;
  crownLocalY: number;
  side: 'left' | 'right';
  baseYaw: number;
  dispose: () => void;
}

function addHairStrand(
  parent: THREE.Object3D,
  points: [number, number, number][],
  radiusStart: number,
  radiusEnd: number,
  mat: THREE.Material
) {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  const segs = 14;
  const geo = new THREE.TubeGeometry(curve, segs, radiusStart, 9, false);
  const pos = geo.attributes.position!;
  const center = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    const ring = Math.floor(i / 10);
    const t = Math.min(1, ring / segs);
    const scale = (radiusStart * (1 - t) + radiusEnd * t) / radiusStart;
    curve.getPointAt(t, center);
    v.fromBufferAttribute(pos, i).sub(center).multiplyScalar(scale).add(center);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  parent.add(mesh);
}

function buildCozyStylizedActor(
  variant: 'emma' | 'sakura',
  shadowBlobTex: THREE.CanvasTexture,
  disposables: { dispose: () => void }[]
): CozyActorRig {
  const isEmma = variant === 'emma';
  const root = new THREE.Group();

  const blobMat = new THREE.MeshBasicMaterial({
    map: shadowBlobTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.72,
  });
  disposables.push(blobMat);
  const shadowBlob = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.44), blobMat);
  shadowBlob.rotation.x = -Math.PI / 2;
  shadowBlob.position.y = 0.004;
  root.add(shadowBlob);

  const skinHex = isEmma ? '#f8d9c3' : '#f9dfcb';
  const skinMat = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.52 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: '#faf8f4', roughness: 0.44 });
  const hairMat = new THREE.MeshStandardMaterial({
    color: isEmma ? '#ad5a35' : '#3a2923',
    roughness: 0.4,
    metalness: 0.06,
  });
  disposables.push(skinMat, shoeMat, hairMat);

  let topMat: THREE.MeshStandardMaterial;
  let bottomMat: THREE.MeshStandardMaterial;
  let accentMat: THREE.MeshStandardMaterial;

  if (isEmma) {
    topMat = new THREE.MeshStandardMaterial({ color: '#6b8399', roughness: 0.68 });
    bottomMat = new THREE.MeshStandardMaterial({ color: '#637b92', roughness: 0.7 });
    accentMat = new THREE.MeshStandardMaterial({ color: '#f6f0e7', roughness: 0.74 });
  } else {
    const knitTex = makeRibKnitTexture('#8ea17a', '#7c9068');
    const denimTex = makeDenimTexture();
    disposables.push(knitTex, denimTex);
    topMat = new THREE.MeshStandardMaterial({ map: knitTex, roughness: 0.84 });
    bottomMat = new THREE.MeshStandardMaterial({ map: denimTex, roughness: 0.82 });
    accentMat = new THREE.MeshStandardMaterial({ color: '#34475e', roughness: 0.85 });
  }
  disposables.push(topMat, bottomMat, accentMat);

  // Cozy stylized proportions (charming Nintendo / Koharu balance: slightly larger expressive head + soft rounded silhouette)
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.064, 0.48, 8, 14), bottomMat);
    leg.position.set(s * 0.092, 0.34, 0);
    leg.castShadow = true;
    root.add(leg);

    const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.09, 6, 12), shoeMat);
    shoe.rotation.x = Math.PI / 2;
    shoe.scale.set(1, 1, 0.68);
    shoe.position.set(s * 0.092, 0.044, 0.032);
    shoe.castShadow = true;
    root.add(shoe);
  }

  const torso = new THREE.Group();
  torso.position.y = 0.64;
  root.add(torso);

  const bodyMesh = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.15, 0.0),
        new THREE.Vector2(0.145, 0.14),
        new THREE.Vector2(0.155, 0.32),
        new THREE.Vector2(0.142, 0.44),
        new THREE.Vector2(0.072, 0.49),
      ],
      22
    ),
    isEmma ? accentMat : topMat
  );
  bodyMesh.scale.set(1.06, 1, 0.78);
  bodyMesh.castShadow = true;
  torso.add(bodyMesh);

  if (isEmma) {
    const blazer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.154, 0.162, 0.46, 20, 1, false, Math.PI * 0.24, Math.PI * 1.52),
      topMat
    );
    blazer.scale.set(1.09, 1, 0.82);
    blazer.position.y = 0.21;
    blazer.castShadow = true;
    torso.add(blazer);
  }

  // Smooth rounded arms
  const makeArm = (s: number) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 0.185, 0.41, 0);
    torso.add(shoulder);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.18, 6, 12), topMat);
    upper.position.y = -0.11;
    upper.castShadow = true;
    shoulder.add(upper);

    const elbow = new THREE.Group();
    elbow.position.y = -0.22;
    shoulder.add(elbow);

    const fore = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.038, 0.16, 6, 12),
      isEmma ? topMat : skinMat
    );
    fore.position.y = -0.09;
    fore.castShadow = true;
    elbow.add(fore);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 10), skinMat);
    hand.position.y = -0.19;
    hand.castShadow = true;
    elbow.add(hand);

    return { shoulder, elbow };
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  // Expressive Cozy Stylized Head (generous, cute, crisp visible eyes!)
  const head = new THREE.Group();
  head.position.set(0, 0.5, 0.01);
  torso.add(head);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.056, 0.08, 14), skinMat);
  neck.position.y = 0.03;
  head.add(neck);

  const face = createLiveFaceCanvas({
    skinHex,
    irisHex: isEmma ? '#6e472d' : '#3a241c',
    browHex: isEmma ? '#7c3e24' : '#33221c',
    lipHex: isEmma ? '#c96f66' : '#c8736e',
    blushHex: isEmma ? 'rgba(244, 142, 122, 0.34)' : 'rgba(246, 150, 136, 0.38)',
  });
  const headMat = new THREE.MeshStandardMaterial({ map: face.texture, roughness: 0.48 });
  disposables.push(headMat);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.188, 32, 24), headMat);
  cranium.scale.set(0.98, 1.02, 0.94);
  cranium.rotation.y = -Math.PI / 2;
  cranium.position.y = 0.21;
  cranium.castShadow = true;
  head.add(cranium);

  // Ears
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 10), skinMat);
    ear.scale.set(0.5, 1.0, 0.72);
    ear.position.set(s * 0.178, 0.195, -0.01);
    head.add(ear);
  }

  // Hair cap angled BACK so the ENTIRE forehead, eyebrows & eyes are 100% UNOBSTRUCTED!
  const hairGroup = new THREE.Group();
  head.add(hairGroup);

  const crownCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.198, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.54),
    hairMat
  );
  crownCap.scale.set(1.01, 1.03, 1.02);
  crownCap.position.set(0, 0.228, -0.038);
  crownCap.rotation.x = -0.52; // Tilted cleanly behind the brow line!
  crownCap.castShadow = true;
  hairGroup.add(crownCap);

  // High swept fringe strictly ABOVE the eyebrows (y >= 0.31)
  if (isEmma) {
    addHairStrand(
      hairGroup,
      [
        [-0.04, 0.39, 0.08],
        [0.06, 0.365, 0.145],
        [0.165, 0.285, 0.11],
        [0.2, 0.14, 0.035],
        [0.185, -0.02, 0.04],
      ],
      0.048,
      0.03,
      hairMat
    );
    addHairStrand(
      hairGroup,
      [
        [-0.05, 0.388, 0.085],
        [-0.145, 0.345, 0.12],
        [-0.205, 0.23, 0.055],
        [-0.215, 0.07, 0.02],
        [-0.19, -0.07, 0.035],
      ],
      0.046,
      0.028,
      hairMat
    );
    for (const bx of [-0.14, -0.05, 0.05, 0.14]) {
      addHairStrand(
        hairGroup,
        [
          [bx, 0.28, -0.14],
          [bx * 1.15, 0.12, -0.195],
          [bx * 1.1, -0.05, -0.165],
        ],
        0.056,
        0.034,
        hairMat
      );
    }
  } else {
    // Sakura: neat parted bangs high above brows + cute half-up back bun
    addHairStrand(
      hairGroup,
      [
        [0.015, 0.39, 0.09],
        [-0.075, 0.355, 0.155],
        [-0.168, 0.26, 0.095],
        [-0.195, 0.11, 0.02],
      ],
      0.042,
      0.024,
      hairMat
    );
    addHairStrand(
      hairGroup,
      [
        [-0.015, 0.39, 0.09],
        [0.075, 0.355, 0.155],
        [0.168, 0.26, 0.095],
        [0.195, 0.11, 0.02],
      ],
      0.042,
      0.024,
      hairMat
    );
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.074, 16, 14), hairMat);
    bun.position.set(0, 0.25, -0.22);
    bun.castShadow = true;
    hairGroup.add(bun);

    for (const bx of [-0.12, 0, 0.12]) {
      addHairStrand(
        hairGroup,
        [
          [bx, 0.25, -0.15],
          [bx * 1.12, 0.1, -0.195],
          [bx * 1.05, -0.03, -0.165],
        ],
        0.052,
        0.03,
        hairMat
      );
    }
  }

  return {
    root,
    torso,
    head,
    leftShoulder: leftArm.shoulder,
    leftElbow: leftArm.elbow,
    rightShoulder: rightArm.shoulder,
    rightElbow: rightArm.elbow,
    face,
    crownLocalY: 1.56,
    side: isEmma ? 'left' : 'right',
    baseYaw: isEmma ? 0.36 : -0.36,
    dispose: () => face.dispose(),
  };
}

/* --------------------------------------------------------------------------
   4. Sunlit Cozy Corner Cafe Environment Builder (100% Pure Three.js Code)
   -------------------------------------------------------------------------- */

interface AnimatedEnvRefs {
  motes: THREE.Points;
  steamPuffs: THREE.Mesh[];
  treesOutside: THREE.Group[];
}

function buildSunlitCafeEnvironment(
  scene: THREE.Scene,
  disposables: { dispose: () => void }[]
): AnimatedEnvRefs {
  const floorTex = makeOakFloorTexture();
  const plasterTex = makePlasterWallTexture();
  const flutedWoodTex = makeFlutedWoodTexture();
  const wainscotTex = makeWainscotingTexture();
  const chalkTex = makeChalkboardTexture();
  disposables.push(floorTex, plasterTex, flutedWoodTex, wainscotTex, chalkTex);

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTex,
    roughness: 0.72,
    metalness: 0.02,
  });
  const wallMat = new THREE.MeshStandardMaterial({ map: plasterTex, roughness: 0.92 });
  const wainscotMat = new THREE.MeshStandardMaterial({ map: wainscotTex, roughness: 0.82 });
  const oakTrimMat = new THREE.MeshStandardMaterial({ color: '#c49566', roughness: 0.56 });
  const darkOakMat = new THREE.MeshStandardMaterial({ color: '#8f653f', roughness: 0.62 });
  const counterFrontMat = new THREE.MeshStandardMaterial({ map: flutedWoodTex, roughness: 0.62 });
  const marbleTopMat = new THREE.MeshStandardMaterial({ color: '#f9f3eb', roughness: 0.36 });
  const chalkMat = new THREE.MeshStandardMaterial({ map: chalkTex, roughness: 0.88 });
  const creamCeramicMat = new THREE.MeshStandardMaterial({ color: '#f0e7da', roughness: 0.42 });
  const goldCanisterMat = new THREE.MeshStandardMaterial({ color: '#dbb370', roughness: 0.44 });
  const sageCanisterMat = new THREE.MeshStandardMaterial({ color: '#8ca289', roughness: 0.46 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#d0d6dd', roughness: 0.28, metalness: 0.66 });
  const espressoAccentMat = new THREE.MeshStandardMaterial({ color: '#5a5f66', roughness: 0.42, metalness: 0.36 });
  const leafMat = new THREE.MeshStandardMaterial({ color: '#4d7e4b', roughness: 0.38, side: THREE.DoubleSide });
  const brassMat = new THREE.MeshStandardMaterial({ color: '#d2a660', roughness: 0.32, metalness: 0.72 });

  disposables.push(
    floorMat,
    wallMat,
    wainscotMat,
    oakTrimMat,
    darkOakMat,
    counterFrontMat,
    marbleTopMat,
    chalkMat,
    creamCeramicMat,
    goldCanisterMat,
    sageCanisterMat,
    steelMat,
    espressoAccentMat,
    leafMat,
    brassMat
  );

  // Floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(11, 9), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Back wall split around tall sunlit architectural window opening
  const addWallBox = (w: number, h: number, x: number, y: number, z = -2.05) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), wallMat);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    scene.add(m);
  };
  addWallBox(6.8, 4.2, 2.52, 2.1);
  addWallBox(2.4, 4.2, -3.5, 2.1);
  addWallBox(1.5, 0.82, -1.58, 0.41);
  addWallBox(1.5, 0.9, -1.58, 3.65);

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(9, 4), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-3.6, 2, 1.4);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(9, 4), wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(3.6, 2, 1.4);
  rightWall.receiveShadow = true;
  scene.add(rightWall);

  // Wainscoting + Honey Oak Chair Rail
  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.92, 0.04), wainscotMat);
  wainscot.position.set(0.4, 0.46, -1.96);
  wainscot.receiveShadow = true;
  scene.add(wainscot);

  const chairRail = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.055, 0.075), oakTrimMat);
  chairRail.position.set(0.4, 0.94, -1.95);
  chairRail.castShadow = true;
  chairRail.receiveShadow = true;
  scene.add(chairRail);

  // Tall Multi-Pane Sunlit Window + Exterior Courtyard Backdrop
  const winGroup = new THREE.Group();
  winGroup.position.set(-1.58, 1.98, -1.98);
  scene.add(winGroup);

  const frameThick = 0.08;
  const winW = 1.42;
  const winH = 2.44;
  for (const sy of [-winH / 2, winH / 2]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(winW + frameThick, frameThick, 0.14), oakTrimMat);
    bar.position.set(0, sy, 0);
    winGroup.add(bar);
  }
  for (const sx of [-winW / 2, winW / 2]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(frameThick, winH + frameThick, 0.14), oakTrimMat);
    bar.position.set(sx, 0, 0);
    winGroup.add(bar);
  }
  for (const mx of [-winW / 6, winW / 6]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.04, winH, 0.06), oakTrimMat);
    m.position.set(mx, 0, 0);
    winGroup.add(m);
  }
  for (const my of [-winH * 0.3, -winH * 0.08, winH * 0.14, winH * 0.34]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(winW, 0.04, 0.06), oakTrimMat);
    m.position.set(0, my, 0);
    winGroup.add(m);
  }

  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 256;
  skyCanvas.height = 256;
  const sctx = skyCanvas.getContext('2d')!;
  const sg = sctx.createLinearGradient(0, 0, 0, 256);
  sg.addColorStop(0, '#fffbf0');
  sg.addColorStop(0.45, '#f7f0e2');
  sg.addColorStop(1, '#eae8dc');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 256);
  sctx.fillStyle = 'rgba(205, 206, 198, 0.52)';
  sctx.fillRect(28, 130, 56, 126);
  sctx.fillRect(102, 108, 62, 148);
  sctx.fillRect(182, 145, 52, 111);
  const skyTex = new THREE.CanvasTexture(skyCanvas);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex });
  disposables.push(skyTex, skyMat);
  const skyPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.2), skyMat);
  skyPlane.position.set(-1.7, 1.7, -3.5);
  scene.add(skyPlane);

  const treesOutside: THREE.Group[] = [];
  const outdoorLeafMat = new THREE.MeshBasicMaterial({ color: '#9bb97c' });
  const outdoorLeafBrightMat = new THREE.MeshBasicMaterial({ color: '#c0d69a' });
  const trunkMat = new THREE.MeshBasicMaterial({ color: '#9c8671' });
  disposables.push(outdoorLeafMat, outdoorLeafBrightMat, trunkMat);

  for (let ti = 0; ti < 2; ti++) {
    const tree = new THREE.Group();
    tree.position.set(-2.05 + ti * 0.72, 0.7, -2.75 - ti * 0.22);
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 1.4, 8), trunkMat);
    trunk.position.y = 0.7;
    trunk.rotation.z = ti === 0 ? -0.08 : 0.1;
    tree.add(trunk);

    const puffs: [number, number, number, number, boolean][] = [
      [-0.12, 1.48, 0, 0.28, true],
      [0.14, 1.35, 0.06, 0.25, false],
      [0.02, 1.66, -0.04, 0.24, true],
      [-0.18, 1.22, 0.04, 0.21, false],
      [0.18, 1.56, 0, 0.2, true],
    ];
    for (const [px, py, pz, pr, bright] of puffs) {
      const puff = new THREE.Mesh(
        new THREE.IcosahedronGeometry(pr, 1),
        bright ? outdoorLeafBrightMat : outdoorLeafMat
      );
      puff.position.set(px, py, pz);
      tree.add(puff);
    }
    scene.add(tree);
    treesOutside.push(tree);
  }

  // Volumetric Morning Sunbeams
  const sunbeamMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uColor: { value: new THREE.Color('#ffdfa6') },
      uOpacity: { value: 0.15 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float edgeX = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x);
        float fadeY = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.12, vUv.y);
        gl_FragColor = vec4(uColor, edgeX * fadeY * uOpacity);
      }
    `,
  });
  disposables.push(sunbeamMat);
  for (let i = 0; i < 3; i++) {
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 3.2), sunbeamMat);
    beam.position.set(-1.35 + i * 0.42, 1.38 - i * 0.08, -1.2 + i * 0.38);
    beam.rotation.z = -0.52;
    beam.rotation.y = 0.26;
    scene.add(beam);
  }

  // Fluted Oak Cafe Counter
  const counterGroup = new THREE.Group();
  counterGroup.position.set(0, 0, -0.92);
  scene.add(counterGroup);

  const counterBody = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.84, 0.68), counterFrontMat);
  counterBody.position.y = 0.48;
  counterBody.castShadow = true;
  counterBody.receiveShadow = true;
  counterGroup.add(counterBody);

  const toeKick = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.09, 0.6), darkOakMat);
  toeKick.position.y = 0.045;
  counterGroup.add(toeKick);

  const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.075, 0.8), marbleTopMat);
  counterTop.position.y = 0.925;
  counterTop.castShadow = true;
  counterTop.receiveShadow = true;
  counterGroup.add(counterTop);

  // Espresso Machine + Steam
  const espresso = new THREE.Group();
  espresso.position.set(-0.04, 0.96, -0.96);
  scene.add(espresso);

  const espBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.045, 0.34), steelMat);
  espBase.position.y = 0.022;
  espresso.add(espBase);

  const espBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.3), creamCeramicMat);
  espBody.position.y = 0.22;
  espBody.castShadow = true;
  espresso.add(espBody);

  const espBand = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.055, 0.31), espressoAccentMat);
  espBand.position.y = 0.25;
  espresso.add(espBand);

  const espHead = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.05, 14), steelMat);
  espHead.position.set(0, 0.19, 0.14);
  espresso.add(espHead);

  const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.026, 0.055, 14), creamCeramicMat);
  cup.position.set(0, 0.075, 0.13);
  espresso.add(cup);

  const steamMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
  });
  disposables.push(steamMat);
  const steamPuffs: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), steamMat);
    puff.position.set(-0.04, 1.1 + i * 0.08, -0.82);
    scene.add(puff);
    steamPuffs.push(puff);
  }

  // Wall Shelf + 3 Ceramic Canisters
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.038, 0.18), oakTrimMat);
  shelf.position.set(0.04, 1.62, -1.91);
  shelf.castShadow = true;
  scene.add(shelf);

  const jars: [number, number, THREE.Material][] = [
    [-0.18, 0.135, creamCeramicMat],
    [0.03, 0.165, goldCanisterMat],
    [0.24, 0.145, sageCanisterMat],
  ];
  for (const [jx, jh, jmat] of jars) {
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, jh, 18), jmat);
    jar.position.set(0.04 + jx, 1.64 + jh / 2, -1.9);
    jar.castShadow = true;
    scene.add(jar);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.022, 18), oakTrimMat);
    lid.position.set(0.04 + jx, 1.64 + jh + 0.01, -1.9);
    scene.add(lid);
  }

  // Chalkboard
  const boardGroup = new THREE.Group();
  boardGroup.position.set(1.48, 1.68, -1.97);
  scene.add(boardGroup);
  const boardFrame = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.72, 0.042), oakTrimMat);
  boardFrame.castShadow = true;
  boardGroup.add(boardFrame);
  const boardFace = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.62), chalkMat);
  boardFace.position.z = 0.023;
  boardGroup.add(boardFace);

  // Brass & Cream Pendant Lamp (warm golden dome nestled between the two speakers)
  const lampGroup = new THREE.Group();
  lampGroup.position.set(0.36, 2.0, -0.36);
  scene.add(lampGroup);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1.1, 8), espressoAccentMat);
  cord.position.y = 0.62;
  lampGroup.add(cord);
  const lampNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.07, 14), brassMat);
  lampNeck.position.y = 0.1;
  lampGroup.add(lampNeck);
  const shadeMat = new THREE.MeshStandardMaterial({
    color: '#ebd0a6',
    emissive: '#f5be6e',
    emissiveIntensity: 0.36,
    roughness: 0.36,
    side: THREE.DoubleSide,
  });
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#fff6da' });
  disposables.push(shadeMat, bulbMat);
  const shade = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.04, 0.08),
        new THREE.Vector2(0.14, 0.05),
        new THREE.Vector2(0.22, -0.02),
        new THREE.Vector2(0.24, -0.07),
      ],
      24
    ),
    shadeMat
  );
  shade.castShadow = true;
  lampGroup.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), bulbMat);
  bulb.position.y = -0.025;
  lampGroup.add(bulb);

  // Monstera Plant
  const plantGroup = new THREE.Group();
  plantGroup.position.set(-1.62, 0, -0.58);
  scene.add(plantGroup);

  const pot = new THREE.Mesh(
    new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0),
        new THREE.Vector2(0.14, 0),
        new THREE.Vector2(0.175, 0.14),
        new THREE.Vector2(0.195, 0.36),
        new THREE.Vector2(0.18, 0.38),
      ],
      22
    ),
    creamCeramicMat
  );
  pot.castShadow = true;
  pot.receiveShadow = true;
  plantGroup.add(pot);

  const soilMat = new THREE.MeshStandardMaterial({ color: '#594230', roughness: 0.95 });
  disposables.push(soilMat);
  const soil = new THREE.Mesh(new THREE.CircleGeometry(0.17, 18), soilMat);
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = 0.34;
  plantGroup.add(soil);

  const leafShape = new THREE.Shape();
  leafShape.moveTo(0, 0);
  leafShape.bezierCurveTo(-0.14, 0.04, -0.17, 0.16, -0.12, 0.24);
  leafShape.lineTo(-0.07, 0.21);
  leafShape.lineTo(-0.11, 0.27);
  leafShape.bezierCurveTo(-0.08, 0.34, -0.03, 0.39, 0, 0.42);
  leafShape.bezierCurveTo(0.03, 0.39, 0.08, 0.34, 0.11, 0.27);
  leafShape.lineTo(0.07, 0.21);
  leafShape.lineTo(0.12, 0.24);
  leafShape.bezierCurveTo(0.17, 0.16, 0.14, 0.04, 0, 0);
  const leafGeo = new THREE.ShapeGeometry(leafShape, 12);
  disposables.push(leafGeo);

  const fronds: [number, number, number, number, number][] = [
    [-0.18, 0.72, 0.1, 0.45, -0.55],
    [0.14, 0.78, 0.08, 0.35, 0.5],
    [-0.04, 0.92, -0.04, 0.22, -0.15],
    [-0.24, 0.56, 0.16, 0.62, -0.82],
    [0.2, 0.58, 0.16, 0.58, 0.78],
    [0.06, 0.86, 0.12, 0.42, 0.22],
    [-0.12, 0.66, -0.12, 0.38, -0.45],
  ];
  for (const [fx, fy, fz, rx, ry] of fronds) {
    const stemCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0, 0.34, 0),
      new THREE.Vector3(fx * 0.5, fy * 0.85, fz * 0.5),
      new THREE.Vector3(fx, fy, fz)
    );
    plantGroup.add(new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 10, 0.01, 6, false), leafMat));
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(fx, fy, fz);
    leaf.rotation.set(rx, ry, -fx * 1.1);
    leaf.scale.setScalar(0.82);
    leaf.castShadow = true;
    plantGroup.add(leaf);
  }

  // Foreground Framing Bentwood Chairs & Tables
  const addForegroundTableSet = (x: number, z: number, chairOffsetX: number, withVase: boolean) => {
    const set = new THREE.Group();
    set.position.set(x, 0, z);
    const tabletop = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.045, 24), oakTrimMat);
    tabletop.position.y = 0.68;
    set.add(tabletop);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.66, 14), darkOakMat);
    pedestal.position.y = 0.33;
    set.add(pedestal);

    const chair = new THREE.Group();
    chair.position.set(chairOffsetX, 0, -0.12);
    chair.rotation.y = chairOffsetX < 0 ? 0.48 : -0.48;
    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.21, 0.036, 20), oakTrimMat);
    seat.position.y = 0.45;
    chair.add(seat);
    const backMat = new THREE.MeshStandardMaterial({
      color: '#c49566',
      roughness: 0.56,
      side: THREE.DoubleSide,
    });
    disposables.push(backMat);
    const backrest = new THREE.Mesh(
      new THREE.CylinderGeometry(0.23, 0.22, 0.24, 18, 1, true, Math.PI * 0.68, Math.PI * 0.64),
      backMat
    );
    backrest.position.y = 0.72;
    chair.add(backrest);
    for (const [lx, lz] of [[-0.14, -0.14], [0.14, -0.14], [-0.14, 0.14], [0.14, 0.14]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.45, 8), darkOakMat);
      leg.position.set(lx!, 0.225, lz!);
      chair.add(leg);
    }
    set.add(chair);

    if (withVase) {
      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.12, 14), creamCeramicMat);
      vase.position.set(-0.08, 0.76, -0.05);
      set.add(vase);
      const blossomMat = new THREE.MeshStandardMaterial({ color: '#fff9f2', roughness: 0.5 });
      disposables.push(blossomMat);
      for (const [bx, by, bz] of [[-0.11, 0.87, -0.04], [-0.05, 0.9, -0.07], [-0.07, 0.85, -0.01]]) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), blossomMat);
        b.position.set(bx!, by!, bz!);
        set.add(b);
      }
    }
    scene.add(set);
  };

  addForegroundTableSet(-1.9, 1.88, 0.28, false);
  addForegroundTableSet(1.9, 1.82, -0.26, true);

  // Floating Golden Dust Motes
  const moteCount = 26;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = -1.9 + ((i * 37) % 100) * 0.036;
    motePos[i * 3 + 1] = 0.45 + ((i * 53) % 100) * 0.018;
    motePos[i * 3 + 2] = -1.4 + ((i * 29) % 100) * 0.028;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteMat = new THREE.PointsMaterial({
    color: '#fff2d2',
    size: 0.03,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(moteGeo, moteMat);
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  return { motes, steamPuffs, treesOutside };
}

/* --------------------------------------------------------------------------
   5. Helper Utilities for Rigged GLB Cinema Actors
   -------------------------------------------------------------------------- */

const _tmpEuler = new THREE.Euler();
const _tmpQuat = new THREE.Quaternion();

function applyAdditiveBoneEuler(
  bone: THREE.Bone | undefined,
  baseQuat: THREE.Quaternion | undefined,
  rx: number,
  ry: number,
  rz: number
) {
  if (!bone || !baseQuat) return;
  _tmpEuler.set(rx, ry, rz, 'XYZ');
  _tmpQuat.setFromEuler(_tmpEuler);
  bone.quaternion.copy(baseQuat).multiply(_tmpQuat);
}

function setMorphByName(meshes: THREE.Mesh[], morphName: string, weight: number) {
  for (let i = 0; i < meshes.length; i++) {
    const m = meshes[i]!;
    const idx = m.morphTargetDictionary?.[morphName];
    if (idx !== undefined && m.morphTargetInfluences) {
      m.morphTargetInfluences[idx] = weight;
    }
  }
}

interface CinemaGlbRuntime {
  instance: InstantiatedActor3D;
  basePose: CompiledPose;
  crownWorldY: number;
  side: 'left' | 'right';
  gesture: number;
  blinkAt: number;
  blinkStart: number;
  visemes: Record<OculusViseme, number>;
  jaw: number;
  smile: number;
}

function makeEmptyVisemes(): Record<OculusViseme, number> {
  const out = {} as Record<OculusViseme, number>;
  for (const k of OCULUS_VISEME_KEYS) out[k] = 0;
  return out;
}

/* --------------------------------------------------------------------------
   6. React Stage Component
   -------------------------------------------------------------------------- */

export const CafePixarPrototype3D: React.FC<CafePixarPrototypeProps> = ({
  variant = 'cinema-glb',
  leftActors,
  rightActors,
  activeSpokenText,
  activeTurnKey,
  isSpeechActive,
  turnProgress,
  onActorAnchors,
  onReadyChange,
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  const liveStateRef = useRef({
    leftActors,
    rightActors,
    activeSpokenText,
    activeTurnKey,
    isSpeechActive,
    turnProgress: turnProgress ?? null,
    onActorAnchors,
  });
  liveStateRef.current = {
    leftActors,
    rightActors,
    activeSpokenText,
    activeTurnKey,
    isSpeechActive,
    turnProgress: turnProgress ?? null,
    onActorAnchors,
  };

  const timeline = useMemo(
    () => buildVisemeTimeline(activeSpokenText || ''),
    [activeSpokenText]
  );
  const timelineRef = useRef(timeline);
  timelineRef.current = timeline;

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;

    const disposables: { dispose: () => void }[] = [];

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.01;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#f2e6d8');
    scene.fog = new THREE.FogExp2('#f4e8da', 0.03);

    // Warm studio IBL reflections (balanced so golden sunlight & shadows stay rich)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.34;
    roomEnv.dispose();
    pmrem.dispose();
    disposables.push(envTarget);

    const camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.1, 35);
    camera.position.set(0, 1.18, 4.44);
    camera.lookAt(0, 1.1, -0.15);

    // Cinema Sunlit Morning Lighting Rig (rich golden key + warm oak bounce)
    const hemi = new THREE.HemisphereLight('#fff4e2', '#c89f78', 0.58);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight('#ffda9e', 2.45);
    sun.position.set(-4.6, 4.7, 3.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = 16;
    sun.shadow.camera.left = -4.2;
    sun.shadow.camera.right = 4.2;
    sun.shadow.camera.top = 3.6;
    sun.shadow.camera.bottom = -1.2;
    sun.shadow.bias = -0.0004;
    sun.shadow.radius = 2.8;
    scene.add(sun);

    const pendantLight = new THREE.PointLight('#ffca78', 2.1, 5.4, 1.5);
    pendantLight.position.set(0.36, 1.88, -0.36);
    scene.add(pendantLight);

    const softFrontFill = new THREE.DirectionalLight('#fff2e0', 0.24);
    softFrontFill.position.set(1.2, 2.1, 4.2);
    scene.add(softFrontFill);

    const env = buildSunlitCafeEnvironment(scene, disposables);
    const shadowBlobTex = makeSoftShadowBlobTexture();
    disposables.push(shadowBlobTex);

    // Build either Cozy Procedural Actors OR Load Cinema-Lit Rigged GLB Actors
    let cozyEmma: CozyActorRig | null = null;
    let cozySakura: CozyActorRig | null = null;
    let glbEmma: CinemaGlbRuntime | null = null;
    let glbSakura: CinemaGlbRuntime | null = null;

    if (variant === 'cozy-code') {
      cozyEmma = buildCozyStylizedActor('emma', shadowBlobTex, disposables);
      cozyEmma.root.position.set(-0.6, 0, 0.28);
      cozyEmma.root.rotation.y = cozyEmma.baseYaw;
      scene.add(cozyEmma.root);

      cozySakura = buildCozyStylizedActor('sakura', shadowBlobTex, disposables);
      cozySakura.root.position.set(0.6, 0, 0.28);
      cozySakura.root.rotation.y = cozySakura.baseYaw;
      scene.add(cozySakura.root);
    } else {
      const placeShadowBlob = (x: number, z: number) => {
        const bm = new THREE.MeshBasicMaterial({
          map: shadowBlobTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.68,
        });
        disposables.push(bm);
        const blob = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.42), bm);
        blob.rotation.x = -Math.PI / 2;
        blob.position.set(x, 0.004, z);
        scene.add(blob);
      };
      placeShadowBlob(-0.52, 0.24);
      placeShadowBlob(0.52, 0.24);

      Promise.all([
        createCastActor3D('emma', 'Emma', 0),
        createCastActor3D('sara', 'Sakura', 1),
      ])
        .then(([emmaInst, sakuraInst]) => {
          if (disposed) {
            return;
          }
          const mountGlb = (
            inst: InstantiatedActor3D,
            side: 'left' | 'right',
            x: number,
            yaw: number,
            poseDef: typeof POSE_STANDING_CHAT_OPEN,
            mirror: boolean
          ): CinemaGlbRuntime => {
            const poseKind = side === 'left' ? 'standing-open' : 'standing';
            const compiled = compilePose(poseDef, mirror);
            applyCompiledPoseToRig(inst.armature, compiled, inst.restHipsY);
            inst.group.position.set(x, 0, 0.24);
            inst.group.rotation.y = yaw;
            inst.group.updateMatrixWorld(true);
            const g = resolveCachedPoseGrounding(
              inst.key,
              poseKind,
              mirror,
              inst.group,
              inst.armature
            );
            inst.group.traverse((obj) => {
              if ((obj as THREE.Mesh).isMesh) {
                const mesh = obj as THREE.Mesh;
                mesh.castShadow = true;
                mesh.receiveShadow = true;
              }
            });
            scene.add(inst.group);
            return {
              instance: inst,
              basePose: compiled,
              crownWorldY: g.crownWorldY,
              side,
              gesture: 0,
              blinkAt: side === 'left' ? 1.8 : 3.2,
              blinkStart: -10,
              visemes: makeEmptyVisemes(),
              jaw: 0,
              smile: 0.25,
            };
          };

          // Emma (left): unmirrored open pose (sleek blazer shoulders, casual right hand near waist)
          // while her LEFT arm slerps cleanly to a conversational forward gesture when speaking;
          // Sakura (right): poised standing straight stance with relaxed arms at hips.
          glbEmma = mountGlb(emmaInst, 'left', -0.52, 0.44, POSE_STANDING_CHAT_OPEN, false);
          glbSakura = mountGlb(sakuraInst, 'right', 0.52, -0.44, POSE_STANDING_STRAIGHT, false);
          projectAnchors();
          setReady(true);
          onReadyChange?.(true);
        })
        .catch((err) => {
          console.error('Cinema Cafe GLB mount failed:', err);
          setReady(true);
          onReadyChange?.(true);
        });
    }

    const syncSize = () => {
      const w = Math.max(320, host.clientWidth || 760);
      const h = Math.max(240, host.clientHeight || 452);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(host);

    const projectAnchors = () => {
      const { leftActors: la, rightActors: ra, onActorAnchors: emit } = liveStateRef.current;
      if (!emit) return;
      const anchors: Record<string, ActorScreenAnchor3D> = {};
      const tmp = new THREE.Vector3();
      const mapPoint = (key: string, rootObj: THREE.Object3D, crownY: number) => {
        rootObj.updateWorldMatrix(true, false);
        tmp.set(rootObj.position.x, crownY, rootObj.position.z).project(camera);
        const headXPct = (tmp.x * 0.5 + 0.5) * 100;
        const headTopYPct = (-tmp.y * 0.5 + 0.5) * 100;
        tmp.set(rootObj.position.x, 0, rootObj.position.z).project(camera);
        const footXPct = (tmp.x * 0.5 + 0.5) * 100;
        anchors[key] = {
          headXPct: Number(headXPct.toFixed(1)),
          headTopYPct: Number(headTopYPct.toFixed(1)),
          footXPct: Number(footXPct.toFixed(1)),
        };
      };

      if (variant === 'cozy-code' && cozyEmma && cozySakura) {
        if (la[0]) mapPoint(la[0].key, cozyEmma.root, cozyEmma.crownLocalY);
        if (ra[0]) mapPoint(ra[0].key, cozySakura.root, cozySakura.crownLocalY);
      } else if (glbEmma && glbSakura) {
        if (la[0]) mapPoint(la[0].key, glbEmma.instance.group, glbEmma.crownWorldY);
        if (ra[0]) mapPoint(ra[0].key, glbSakura.instance.group, glbSakura.crownWorldY);
      }
      if (Object.keys(anchors).length > 0) emit(anchors);
    };

    projectAnchors();
    setReady(true);
    onReadyChange?.(true);

    const sampledVisemes = makeEmptyVisemes();
    const gestureRefPose = compilePose(POSE_SEATED_TABLE, false);
    const cozyAnim = {
      emma: { gesture: 0, blinkAt: 2.1, blinkStart: -10, mouthOpen: 0, mouthRound: 0 },
      sakura: { gesture: 0, blinkAt: 3.4, blinkStart: -10, mouthOpen: 0, mouthRound: 0 },
    };

    let rafId = 0;
    const startTime = performance.now();
    let lastAnchorEmit = 0;

    const animate = (nowMs: number) => {
      rafId = window.requestAnimationFrame(animate);
      const t = (nowMs - startTime) * 0.001;
      const state = liveStateRef.current;

      const emmaIsCurrent = Boolean(state.leftActors[0]?.isCurrentSpeaker);
      const sakuraIsCurrent = Boolean(state.rightActors[0]?.isCurrentSpeaker);
      const speaking = state.isSpeechActive;

      let speechFrac = state.turnProgress ?? 0;
      if (speaking) {
        const sync = getLiveSpeechSync();
        if (sync && sync.durationSec > 0.05) {
          speechFrac = Math.min(1, Math.max(0, sync.currentSec / sync.durationSec));
        }
      }
      const jawTarget = speaking
        ? sampleVisemeWeights(timelineRef.current, speechFrac, sampledVisemes)
        : 0;

      // Subtle living camera micro-drift
      camera.position.x = Math.sin(t * 0.28) * 0.024;
      camera.position.y = 1.18 + Math.sin(t * 0.42) * 0.008;
      camera.lookAt(0, 1.1, -0.15);

      // Animate Environment
      env.treesOutside.forEach((tree, idx) => {
        tree.rotation.z = Math.sin(t * 0.9 + idx * 1.7) * 0.028;
      });
      env.steamPuffs.forEach((puff, idx) => {
        const phase = (t * 0.42 + idx * 0.25) % 1;
        puff.position.y = 1.06 + phase * 0.34;
        puff.position.x = -0.04 + Math.sin(t * 1.6 + idx) * 0.025 * phase;
        puff.scale.setScalar(0.55 + phase * 1.15);
      });
      const moteAttr = env.motes.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < moteAttr.count; i++) {
        let my = moteAttr.getY(i) + 0.00055;
        if (my > 2.35) my = 0.45;
        moteAttr.setY(i, my);
      }
      moteAttr.needsUpdate = true;

      if (variant === 'cozy-code' && cozyEmma && cozySakura) {
        const targetOpen = speaking
          ? Math.min(
              1,
              (sampledVisemes.aa || 0) * 1.05 +
                (sampledVisemes.E || 0) * 0.65 +
                (sampledVisemes.O || 0) * 0.85 +
                jawTarget * 0.6 +
                0.12
            )
          : 0;
        const targetRound = speaking
          ? Math.min(1, (sampledVisemes.O || 0) + (sampledVisemes.U || 0) * 0.9)
          : 0;

        const updateCozy = (
          rig: CozyActorRig,
          st: typeof cozyAnim.emma,
          isCurrent: boolean,
          phaseShift: number
        ) => {
          const speakingNow = isCurrent && speaking;
          const targetGesture = isCurrent ? (speaking ? 1.0 : 0.72) : 0.0;
          st.gesture += (targetGesture - st.gesture) * 0.08;

          if (t >= st.blinkAt) {
            st.blinkStart = t;
            st.blinkAt = t + 2.8 + (Math.sin(t * 11.3 + phaseShift) + 1) * 1.4;
          }
          const blinkElapsed = t - st.blinkStart;
          const blink =
            blinkElapsed >= 0 && blinkElapsed < 0.16
              ? Math.sin((blinkElapsed / 0.16) * Math.PI)
              : 0;

          st.mouthOpen += ((speakingNow ? targetOpen : 0) - st.mouthOpen) * 0.28;
          st.mouthRound += ((speakingNow ? targetRound : 0) - st.mouthRound) * 0.25;

          rig.torso.position.y = 0.64 + Math.sin(t * 1.85 + phaseShift) * 0.005;
          rig.head.rotation.x = speakingNow
            ? Math.sin(t * 5.2 + phaseShift) * 0.045
            : !isCurrent && speaking
              ? Math.sin(t * 2.1 + phaseShift) * 0.032
              : Math.sin(t * 0.9 + phaseShift) * 0.015;
          rig.head.rotation.y =
            (rig.side === 'left' ? 0.16 : -0.16) + Math.sin(t * 0.7 + phaseShift) * 0.04;

          const wave = speakingNow
            ? Math.sin(t * 4.4 + phaseShift)
            : Math.sin(t * 1.2 + phaseShift) * 0.2;
          if (rig.side === 'left') {
            rig.leftShoulder.rotation.set(0.08, 0.1, -0.22);
            rig.leftElbow.rotation.set(-0.45, 0.12, 0.34);
            rig.rightShoulder.rotation.set(
              -0.22 - st.gesture * (0.45 + wave * 0.08),
              0.14,
              0.14 + st.gesture * (0.36 + wave * 0.07)
            );
            rig.rightElbow.rotation.set(-0.24 - st.gesture * (0.62 - wave * 0.09), 0, -0.12);
          } else {
            rig.rightShoulder.rotation.set(0.05, -0.06, 0.14);
            rig.rightElbow.rotation.set(-0.18, 0, -0.06);
            rig.leftShoulder.rotation.set(
              -0.12 - st.gesture * (0.46 + wave * 0.08),
              -0.12,
              -0.12 - st.gesture * (0.34 + wave * 0.07)
            );
            rig.leftElbow.rotation.set(-0.18 - st.gesture * (0.66 - wave * 0.09), 0, 0.1);
          }

          rig.face.draw({
            blink,
            mouthOpen: st.mouthOpen,
            mouthRound: st.mouthRound,
            smile: isCurrent ? 0.95 : 0.76,
            browLift: speakingNow ? 0.35 : isCurrent ? 0.18 : 0.08,
            gazeX: rig.side === 'left' ? 0.42 : -0.42,
          });
        };

        updateCozy(cozyEmma, cozyAnim.emma, emmaIsCurrent, 0);
        updateCozy(cozySakura, cozyAnim.sakura, sakuraIsCurrent, 2.3);
      } else if (glbEmma && glbSakura) {
        const updateGlb = (
          actor: CinemaGlbRuntime,
          isCurrent: boolean,
          phaseShift: number
        ) => {
          const isSpeakingNow = isCurrent && speaking;
          const isListening = !isCurrent && speaking;
          const { bones, morphMeshes } = actor.instance;
          const baseQ = actor.basePose.quaternions;
          const tt = t + phaseShift;

          // Natural breathing & weight sway
          const breath = Math.sin(tt * 1.65) * 0.012;
          applyAdditiveBoneEuler(bones.Spine1, baseQ.Spine1, breath, Math.sin(tt * 0.7) * 0.008, 0);
          applyAdditiveBoneEuler(
            bones.Spine2,
            baseQ.Spine2,
            breath * 0.8,
            isSpeakingNow ? Math.sin(tt * 2.4) * 0.02 : 0,
            0
          );

          // Head eye-contact toward partner + expressive nods
          const inward = actor.side === 'left' ? 1 : -1;
          const yaw = inward * 0.18 + (isSpeakingNow ? Math.sin(tt * 2.0) * 0.035 : 0);
          const pitch = isSpeakingNow
            ? -0.015 + Math.sin(tt * 4.2) * 0.028
            : isListening
              ? -0.01 + Math.sin(tt * 2.3) * 0.032
              : -0.012;
          const roll = isCurrent ? -inward * 0.028 + Math.sin(tt * 1.8) * 0.018 : 0;

          applyAdditiveBoneEuler(bones.Neck, baseQ.Neck, pitch * 0.42, yaw * 0.45, roll * 0.35);
          applyAdditiveBoneEuler(bones.Head, baseQ.Head, pitch * 0.58, yaw * 0.55, roll * 0.65);

          // Smooth anatomical quaternion SLERP toward calibrated forward forearm gesture:
          // Left speaker (Emma) gestures with her LEFT forearm toward Sakura;
          // Right speaker (Sakura) gestures with her RIGHT forearm toward Emma.
          const targetG = isCurrent ? (speaking ? 1.0 : 0.78) : 0.0;
          actor.gesture += (targetG - actor.gesture) * 0.09;
          const gw = actor.gesture;
          const beatA = speaking ? 0.5 + 0.5 * Math.sin(tt * 3.8) : 0.35 + 0.1 * Math.sin(tt * 1.2);
          const blend = Math.min(1, gw * (0.72 + beatA * 0.25));
          const gQ = gestureRefPose.quaternions;

          if (gw > 0.005) {
            if (actor.side === 'left') {
              if (bones.LeftArm && baseQ.LeftArm && gQ.LeftArm) {
                bones.LeftArm.quaternion.copy(baseQ.LeftArm).slerp(gQ.LeftArm, blend * 0.78);
              }
              if (bones.LeftForeArm && baseQ.LeftForeArm && gQ.LeftForeArm) {
                bones.LeftForeArm.quaternion.copy(baseQ.LeftForeArm).slerp(gQ.LeftForeArm, blend);
              }
              if (bones.LeftHand && baseQ.LeftHand && gQ.LeftHand) {
                bones.LeftHand.quaternion.copy(baseQ.LeftHand).slerp(gQ.LeftHand, blend);
              }
              if (bones.RightArm && baseQ.RightArm) bones.RightArm.quaternion.copy(baseQ.RightArm);
              if (bones.RightForeArm && baseQ.RightForeArm) bones.RightForeArm.quaternion.copy(baseQ.RightForeArm);
            } else {
              if (bones.RightArm && baseQ.RightArm && gQ.RightArm) {
                bones.RightArm.quaternion.copy(baseQ.RightArm).slerp(gQ.RightArm, blend * 0.78);
              }
              if (bones.RightForeArm && baseQ.RightForeArm && gQ.RightForeArm) {
                bones.RightForeArm.quaternion.copy(baseQ.RightForeArm).slerp(gQ.RightForeArm, blend);
              }
              if (bones.RightHand && baseQ.RightHand && gQ.RightHand) {
                bones.RightHand.quaternion.copy(baseQ.RightHand).slerp(gQ.RightHand, blend);
              }
              if (bones.LeftArm && baseQ.LeftArm) bones.LeftArm.quaternion.copy(baseQ.LeftArm);
              if (bones.LeftForeArm && baseQ.LeftForeArm) bones.LeftForeArm.quaternion.copy(baseQ.LeftForeArm);
            }
          } else {
            if (bones.LeftArm && baseQ.LeftArm) bones.LeftArm.quaternion.copy(baseQ.LeftArm);
            if (bones.LeftForeArm && baseQ.LeftForeArm) bones.LeftForeArm.quaternion.copy(baseQ.LeftForeArm);
            if (bones.LeftHand && baseQ.LeftHand) bones.LeftHand.quaternion.copy(baseQ.LeftHand);
            if (bones.RightArm && baseQ.RightArm) bones.RightArm.quaternion.copy(baseQ.RightArm);
            if (bones.RightForeArm && baseQ.RightForeArm) bones.RightForeArm.quaternion.copy(baseQ.RightForeArm);
            if (bones.RightHand && baseQ.RightHand) bones.RightHand.quaternion.copy(baseQ.RightHand);
          }

          // 15-viseme Oculus lip-sync + natural smile + blinking
          for (let vIdx = 0; vIdx < OCULUS_VISEME_KEYS.length; vIdx++) {
            const vk = OCULUS_VISEME_KEYS[vIdx]!;
            const targetV = isSpeakingNow ? sampledVisemes[vk] : 0;
            actor.visemes[vk] += (targetV - actor.visemes[vk]) * 0.32;
            setMorphByName(morphMeshes, `viseme_${vk}`, actor.visemes[vk]);
          }
          actor.jaw += ((isSpeakingNow ? jawTarget * 0.58 : 0) - actor.jaw) * 0.3;
          setMorphByName(morphMeshes, 'jawOpen', actor.jaw);
          setMorphByName(morphMeshes, 'mouthOpen', actor.jaw * 0.85);

          const targetSmile = isCurrent ? 0.24 : 0.2;
          actor.smile += (targetSmile - actor.smile) * 0.08;
          setMorphByName(morphMeshes, 'mouthSmile', actor.smile);
          setMorphByName(morphMeshes, 'mouthSmileLeft', actor.smile);
          setMorphByName(morphMeshes, 'mouthSmileRight', actor.smile);

          if (t >= actor.blinkAt) {
            actor.blinkStart = t;
            actor.blinkAt = t + 2.8 + (Math.sin(t * 9.7 + phaseShift) + 1) * 1.4;
          }
          const bElapsed = t - actor.blinkStart;
          const blink =
            bElapsed >= 0 && bElapsed < 0.15 ? Math.sin((bElapsed / 0.15) * Math.PI) : 0;
          setMorphByName(morphMeshes, 'eyeBlinkLeft', blink);
          setMorphByName(morphMeshes, 'eyeBlinkRight', blink);
        };

        updateGlb(glbEmma, emmaIsCurrent, 0);
        updateGlb(glbSakura, sakuraIsCurrent, 1.9);
      }

      if (nowMs - lastAnchorEmit > 350) {
        projectAnchors();
        lastAnchorEmit = nowMs;
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      cozyEmma?.dispose();
      cozySakura?.dispose();
      if (glbEmma) scene.remove(glbEmma.instance.group);
      if (glbSakura) scene.remove(glbSakura.instance.group);
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).geometry) {
          (obj as THREE.Mesh).geometry.dispose();
        }
      });
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [variant, onReadyChange]);

  return (
    <div
      ref={hostRef}
      className={`pia-stage3d-mount pia-cafe-proto-stage${ready ? ' is-ready' : ''}`}
      aria-hidden="true"
    />
  );
};

export default CafePixarPrototype3D;
