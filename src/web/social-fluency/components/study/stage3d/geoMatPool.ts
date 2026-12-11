/**
 * Shared Geometry & Material Pool for Social Fluency 3D Stage Environments.
 *
 * Eliminates thousands of redundant BufferGeometry & MeshStandardMaterial
 * allocations across multi-scene lessons and chapter navigation, keeping GPU
 * memory flat and shader compilation near-zero.
 */
import * as THREE from 'three';

const materialPool = new Map<string, THREE.MeshStandardMaterial>();
const cylGeoPool = new Map<string, THREE.CylinderGeometry>();
const sphereGeoPool = new Map<string, THREE.SphereGeometry>();
const coneGeoPool = new Map<number, THREE.ConeGeometry>();

let sharedBoxGeo: THREE.BoxGeometry | null = null;
let sharedPlaneGeo: THREE.PlaneGeometry | null = null;
let sharedHemiGeo: THREE.SphereGeometry | null = null;

function markPooled<T extends { userData: Record<string, unknown> }>(obj: T): T {
  obj.userData.isPooled = true;
  return obj;
}

export function getUnitBoxGeo(): THREE.BoxGeometry {
  if (!sharedBoxGeo) {
    sharedBoxGeo = markPooled(new THREE.BoxGeometry(1, 1, 1));
  }
  return sharedBoxGeo;
}

export function getUnitPlaneGeo(): THREE.PlaneGeometry {
  if (!sharedPlaneGeo) {
    sharedPlaneGeo = markPooled(new THREE.PlaneGeometry(1, 1));
  }
  return sharedPlaneGeo;
}

export function getUnitSphereGeo(
  widthSegments = 14,
  heightSegments = 10
): THREE.SphereGeometry {
  const key = `${widthSegments}x${heightSegments}`;
  let geo = sphereGeoPool.get(key);
  if (!geo) {
    geo = markPooled(new THREE.SphereGeometry(1, widthSegments, heightSegments));
    sphereGeoPool.set(key, geo);
  }
  return geo;
}

export function getUnitHemiGeo(): THREE.SphereGeometry {
  if (!sharedHemiGeo) {
    sharedHemiGeo = markPooled(
      new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5)
    );
  }
  return sharedHemiGeo;
}

export function getUnitConeGeo(radialSegments = 14): THREE.ConeGeometry {
  let geo = coneGeoPool.get(radialSegments);
  if (!geo) {
    geo = markPooled(new THREE.ConeGeometry(1, 1, radialSegments));
    coneGeoPool.set(radialSegments, geo);
  }
  return geo;
}

/**
 * Pooled unit-height cylinder normalized by radius ratio (`top/bottom`) so
 * tapered pots, cups, legs, and lamps reuse a tiny handful of GPU vertex buffers.
 */
export function getNormalizedCylGeo(
  radiusTop: number,
  radiusBottom: number,
  radialSegments = 14
): { geo: THREE.CylinderGeometry; scaleR: number } {
  const maxR = Math.max(0.0001, Math.abs(radiusTop), Math.abs(radiusBottom));
  const normTop = Math.round((radiusTop / maxR) * 20) / 20;
  const normBot = Math.round((radiusBottom / maxR) * 20) / 20;
  const seg = radialSegments <= 8 ? 8 : radialSegments <= 14 ? 14 : 22;
  const key = `${normTop}:${normBot}:${seg}`;
  let geo = cylGeoPool.get(key);
  if (!geo) {
    geo = markPooled(new THREE.CylinderGeometry(normTop, normBot, 1, seg));
    cylGeoPool.set(key, geo);
  }
  return { geo, scaleR: maxR };
}

export function getPooledStdMat(
  color: string,
  roughness = 0.82,
  metalness = 0.04,
  emissive?: string,
  emissiveIntensity = 0,
  opacity = 1
): THREE.MeshStandardMaterial {
  const rQ = Math.round(roughness * 20);
  const mQ = Math.round(metalness * 20);
  const eQ = Math.round(emissiveIntensity * 20);
  const oQ = Math.round(opacity * 20);
  const key = `${color.toLowerCase()}|${rQ}|${mQ}|${(emissive ?? '').toLowerCase()}|${eQ}|${oQ}`;
  let mat = materialPool.get(key);
  if (!mat) {
    mat = new THREE.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      transparent: opacity < 0.99,
      opacity,
    });
    if (emissive) {
      mat.emissive = new THREE.Color(emissive);
      mat.emissiveIntensity = emissiveIntensity;
    }
    markPooled(mat);
    materialPool.set(key, mat);
  }
  return mat;
}

export function addPooledBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  cast = true,
  receive = true
): THREE.Mesh {
  const m = new THREE.Mesh(getUnitBoxGeo(), mat);
  m.scale.set(w, h, d);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function addPooledPlane(
  parent: THREE.Object3D,
  w: number,
  h: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  receive = true
): THREE.Mesh {
  const m = new THREE.Mesh(getUnitPlaneGeo(), mat);
  m.scale.set(w, h, 1);
  m.position.set(x, y, z);
  m.castShadow = false;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function addPooledCyl(
  parent: THREE.Object3D,
  rTop: number,
  rBot: number,
  h: number,
  segs: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  cast = true,
  receive = true
): THREE.Mesh {
  const { geo, scaleR } = getNormalizedCylGeo(rTop, rBot, segs);
  const m = new THREE.Mesh(geo, mat);
  m.scale.set(scaleR, h, scaleR);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function addPooledSphere(
  parent: THREE.Object3D,
  r: number,
  wSeg: number,
  hSeg: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  cast = true,
  receive = true
): THREE.Mesh {
  const m = new THREE.Mesh(getUnitSphereGeo(wSeg, hSeg), mat);
  m.scale.set(r, r, r);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function addPooledCone(
  parent: THREE.Object3D,
  r: number,
  h: number,
  segs: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  cast = true,
  receive = true
): THREE.Mesh {
  const m = new THREE.Mesh(getUnitConeGeo(segs), mat);
  m.scale.set(r, h, r);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function addPooledHemi(
  parent: THREE.Object3D,
  r: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
  cast = false,
  receive = false
): THREE.Mesh {
  const m = new THREE.Mesh(getUnitHemiGeo(), mat);
  m.scale.set(r, r, r);
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = receive;
  parent.add(m);
  return m;
}

export function getPoolStats(): {
  materials: number;
  cylinders: number;
  spheres: number;
} {
  return {
    materials: materialPool.size,
    cylinders: cylGeoPool.size,
    spheres: sphereGeoPool.size,
  };
}
