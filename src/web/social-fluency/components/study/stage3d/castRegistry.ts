import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { resolveAvatarKey } from '../../PersonAvatar';
import type { AvatarKey } from '../../../types/course';
import type { ActorPoseKind3D } from './environments3d';
import { fitSneakers } from './sceneFootwear';

type Wardrobe = 'linen' | 'rose' | 'sage' | 'indigo' | 'ink' | 'oat' | 'slate' | 'cedar';
type Rig = 'female' | 'male';
type Motion = 'idle_breathe' | 'sit_chair_idle' | 'sit_table_idle' | 'talk';
type ExtraMotion='stroll'|'wave'|'phone_talk'|'phone_text';
type Motions = Record<Motion, THREE.AnimationClip>;
type Profile = {
  model: Wardrobe;
  portrait: string;
  rig: Rig;
  height: number; // metres from floor to crown in the relaxed standing pose
  glasses?: boolean;
};

// The eight curriculum keys stay stable across lessons and languages.
// Cast and wardrobe are prepared offline, without runtime texture processing.
export const CAST_SPECS: Record<AvatarKey, Profile> = {
  sara: { model: 'linen', portrait: 'f003', rig: 'female', height: 1.66 },
  emma: { model: 'rose', portrait: 'f013', rig: 'female', height: 1.62 },
  maya: { model: 'sage', portrait: 'f003', rig: 'female', height: 1.68, glasses: true },
  ben:  { model: 'ink', portrait: 'm008', rig: 'male', height: 1.74, glasses: true },
  alex: { model: 'oat', portrait: 'm017', rig: 'male', height: 1.73 },
  leo:  { model: 'cedar', portrait: 'm017', rig: 'male', height: 1.71 },
  sam:  { model: 'slate', portrait: 'm024', rig: 'male', height: 1.75 },
  dan:  { model: 'indigo', portrait: 'm008', rig: 'male', height: 1.76 },
};

type Speaker = { avatar?: AvatarKey; who: string; speakerIndex: number };

export function castForScene(speakers: Speaker[]): AvatarKey[] {
  // Jake and Rohan recur together. Give Jake the same distinct look even
  // when he is talking to somebody else. Keep course IDs and voices intact.
  const roles = speakers.map(({ avatar, who, speakerIndex }) =>
    who === 'Jake' ? 'sam' : resolveAvatarKey(avatar, who, speakerIndex)
  );
  // A guest role can share a portrait with a regular in another lesson,
  // but never with the person standing opposite. Order must not depend on
  // who speaks first (e.g. Server and Raju alternate in Lessons 45 and 46).
  return roles.map(role => {
    if (role === 'alex' && roles.includes('leo')) return 'dan';
    if (role === 'sara' && roles.includes('maya')) return 'emma';
    if (role === 'ben' && roles.includes('dan')) return 'sam';
    return role;
  });
}

const root = `${import.meta.env?.BASE_URL ?? '/'}models/studio/`;
export const castModelURL = (model: Wardrobe) => root + model + '.glb';

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const models = new Map<AvatarKey, Promise<{ source: THREE.Group; clips: Motions; scale: number }>>();
const motionSets = new Map<Rig, Promise<Motions>>();
const extraMotionSets=new Map<Rig,Promise<Record<ExtraMotion,THREE.AnimationClip>>>();

// Reuse immutable assets, while allowing a retry on the next mount after a network error.
function cached<K, T>(cache: Map<K, Promise<T>>, id: K, load: () => Promise<T>): Promise<T> {
  const existing = cache.get(id);
  if (existing) return existing;
  const pending = load().catch(error => {
    cache.delete(id);
    throw error;
  });
  cache.set(id, pending);
  return pending;
}

function loadMotion(rig: Rig) {
  return cached(motionSets, rig, async () => {
    const response = await fetch(root + rig + '.json');
    if (!response.ok) throw new Error(`Could not load ${rig} motion (${response.status})`);
    const data = await response.json();
    return Object.fromEntries(Object.keys(data).map(name =>
      [name, THREE.AnimationClip.parse(data[name])]
    )) as Motions;
  });
}

function loadExtraMotion(rig:Rig){
  return cached(extraMotionSets,rig,async()=>{
    const response=await fetch(root+'locomotion-'+rig+'.json');
    if(!response.ok)throw Error('Could not load '+rig+' locomotion ('+response.status+')');
    const raw=await response.json();
    return Object.fromEntries(Object.entries(raw).map(([name,data])=>[name,THREE.AnimationClip.parse(data as THREE.AnimationClipJSON)])) as Record<ExtraMotion,THREE.AnimationClip>;
  });
}

// Local axes on the Rocketbox head bone are up, forward, and left, respectively.
function addFrames(head: THREE.Object3D, rig: Rig) {
  const material = new THREE.MeshStandardMaterial({ color: '#302925', roughness: 0.46, metalness: 0.36 });
  const x = rig === 'male' ? 0.111 : 0.102;
  const y = rig === 'male' ? 0.103 : 0.099;
  function frame(points: THREE.Vector3[], closed = false) {
    const curve = new THREE.CatmullRomCurve3(points, closed);
    head.add(new THREE.Mesh(new THREE.TubeGeometry(curve, closed ? 32 : 12, 0.00165, 6, closed), material));
  }
  for (const side of [-1, 1]) {
    frame(Array.from({ length: 16 }, (_, i) => {
      const t = i * Math.PI / 8;
      return new THREE.Vector3(x + 0.018 * Math.sin(t), y - 0.004 * Math.cos(t),
        side * (0.035 + 0.027 * Math.cos(t)));
    }), true);
    frame([new THREE.Vector3(x + 0.005, y - 0.004, side * 0.061),
      new THREE.Vector3(x + 0.004, 0.072, side * 0.071),
      new THREE.Vector3(x + 0.002, 0.005, side * 0.077)]);
  }
  frame([new THREE.Vector3(x, y + 0.004, -0.008), new THREE.Vector3(x + 0.004, y + 0.008, 0),
    new THREE.Vector3(x, y + 0.004, 0.008)]);
}

function heightRange(root: THREE.Object3D) {
  root.updateMatrixWorld(true);
  const point = new THREE.Vector3();
  let min = Infinity, max = -Infinity;
  root.traverse(object => {
    const mesh = object as THREE.SkinnedMesh;
    if (!mesh.isSkinnedMesh) return;
    mesh.skeleton.update();
    for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
      mesh.getVertexPosition(i, point).applyMatrix4(mesh.matrixWorld);
      min = Math.min(min, point.y);
      max = Math.max(max, point.y);
    }
  });
  return { min, max };
}

function template(key: AvatarKey) {
  return cached(models, key, async () => {
    const spec = CAST_SPECS[key];
    const [{ scene: source }, clips] = await Promise.all([
      loader.loadAsync(castModelURL(spec.model)), loadMotion(spec.rig),
    ]);
    if (spec.glasses) addFrames(source.getObjectByName('Bip01_Head')!, spec.rig);
    source.traverse(object => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.frustumCulled = false;
      mesh.castShadow = true;
      mesh.geometry.userData.isPooled = true;
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.userData.isPooled = true;
      if (material.transparent) {
        material.alphaTest = 0.22;
        material.depthWrite = false;
      }
    });
    const reference = new THREE.AnimationMixer(source);
    reference.clipAction(clips.idle_breathe).play();
    reference.update(0);
    const { min, max } = heightRange(source);
    reference.stopAllAction();
    if (!(max - min > 1.4 && max - min < 2.1)) throw new Error('Invalid standing bounds for ' + key);
    return { source, clips, scale: spec.height / (max - min) };
  });
}

export function motionForPose(pose: ActorPoseKind3D): Motion {
  if (pose === 'seated-lounge') return 'sit_chair_idle';
  if (pose === 'seated-table' || pose === 'seated-desk') return 'sit_table_idle';
  return 'idle_breathe';
}

export type InstantiatedActor3D = Awaited<ReturnType<typeof createCastActor3D>>;

export async function createCastActor3D(
  key: AvatarKey, pose: ActorPoseKind3D, phase: number, wardrobeKey: AvatarKey = key, footwear?: 'sneakers'
) {
  const { source, clips, scale } = await template(key);
  const rig = clone(source);
  if (wardrobeKey !== key) {
    // The eight committed GLBs use identical bone names within each sex-specific rig.
    // Transfer only the skinned outfit, preserving the original portrait, voice,
    // facial morphs and glasses. Keep the donor's inverse bind matrices.
    if (CAST_SPECS[wardrobeKey].rig !== CAST_SPECS[key].rig) {
      throw new Error('Incompatible wardrobe: ' + key + ' / ' + wardrobeKey);
    }
    const donor = (await template(wardrobeKey)).source;
    const oldBody = rig.getObjectByName('Wardrobe') as THREE.SkinnedMesh | undefined;
    const donorBody = donor.getObjectByName('Wardrobe') as THREE.SkinnedMesh | undefined;
    if (!oldBody?.isSkinnedMesh || !oldBody.parent || !donorBody?.isSkinnedMesh) {
      throw new Error('Missing skinned wardrobe for ' + key);
    }
    const bones = donorBody.skeleton.bones.map(bone => {
      const mapped = rig.getObjectByName(bone.name) as THREE.Bone | undefined;
      if (!mapped?.isBone) throw new Error('Missing wardrobe bone: ' + bone.name);
      return mapped;
    });
    const replacement = donorBody.clone();
    replacement.bindMode = donorBody.bindMode;
    replacement.bind(new THREE.Skeleton(bones, donorBody.skeleton.boneInverses.map(m => m.clone())), donorBody.bindMatrix.clone());
    const parent = oldBody.parent;
    oldBody.removeFromParent();
    oldBody.skeleton.dispose();
    parent.add(replacement);
  }
  const group = new THREE.Group();
  group.add(rig);
  group.scale.setScalar(scale);
  const head = rig.getObjectByName('Bip01_Head')!;
  const morphMeshes: THREE.Mesh[] = [];
  rig.traverse(object => {
    const mesh = object as THREE.Mesh;
    if (!mesh.morphTargetDictionary || !mesh.morphTargetInfluences) return;
    // A cloned actor must never share expression state with another conversation.
    mesh.morphTargetDictionary = { ...mesh.morphTargetDictionary };
    mesh.morphTargetInfluences = [...mesh.morphTargetInfluences];
    for (const [name, index] of Object.entries(mesh.morphTargetDictionary)) {
      const expression = name.replace(/^AK_\d+_/, '');
      const label = name.startsWith('AA_VI_')
        ? 'viseme_' + name.slice(9).replace('KK', 'kk').replace('Sil', 'sil')
        : expression[0].toLowerCase() + expression.slice(1);
      mesh.morphTargetDictionary[label] = index;
    }
    morphMeshes.push(mesh);
  });
  const mixer = new THREE.AnimationMixer(rig);
  const walking=pose==='standing-walk';
  const extra=walking?await loadExtraMotion(CAST_SPECS[key].rig):undefined;
  const rest = mixer.clipAction(extra?.stroll??clips[motionForPose(pose)]).play();
  // Pace both walkers together; source strolls are 0.93 m/s (female),
  // 0.69 m/s (male). Preserve the licensed gait rather than synthesizing it.
  if(walking)rest.timeScale=.82/(CAST_SPECS[key].rig==='female'?.93:.69);
  rest.time = walking?0:phase % rest.getClip().duration;
  const talk = mixer.clipAction(clips.talk).setEffectiveWeight(0).play();
  talk.time = phase % clips.talk.duration;
  mixer.update(0);
  const { min, max } = heightRange(group);
  rig.position.y = -min / scale;
  if(walking){rest.time=phase%rest.getClip().duration;mixer.update(0);}
  if (footwear === 'sneakers') fitSneakers(group);
  // Restore the unmodified animation pose before advancing the mixer. Its
  // property bindings skip writes on constant tracks, so deltas must not accumulate.
  const neutral = head.quaternion.clone();
  const offset = new THREE.Euler();
  const arms = (['L','R'] as const).map(side => {
    const upper=rig.getObjectByName('Bip01_'+side+'_UpperArm');
    const fore=rig.getObjectByName('Bip01_'+side+'_Forearm');
    const hand=rig.getObjectByName('Bip01_'+side+'_Hand');
    if(!upper || !fore || !hand) return undefined;
    return {side,upper,fore,hand,upperNeutral:upper.quaternion.clone(),foreNeutral:fore.quaternion.clone()};
  });
  const shoulderPos=new THREE.Vector3(), elbowPos=new THREE.Vector3(), handPos=new THREE.Vector3();
  const targetDir=new THREE.Vector3(), elbowDir=new THREE.Vector3(), elbowTarget=new THREE.Vector3(), wristTarget=new THREE.Vector3();
  const fromDir=new THREE.Vector3(),toDir=new THREE.Vector3(),parentQ=new THREE.Quaternion(),worldQ=new THREE.Quaternion(),aimQ=new THREE.Quaternion();
  function aimBone(bone:THREE.Object3D,child:THREE.Object3D,target:THREE.Vector3){
    bone.getWorldPosition(shoulderPos); child.getWorldPosition(handPos);
    fromDir.subVectors(handPos,shoulderPos).normalize();
    toDir.subVectors(target,shoulderPos).normalize();
    bone.getWorldQuaternion(worldQ);
    aimQ.setFromUnitVectors(fromDir,toDir).multiply(worldQ);
    bone.parent!.getWorldQuaternion(parentQ).invert();
    bone.quaternion.copy(parentQ.multiply(aimQ)).normalize();
    bone.updateWorldMatrix(false,true);
  }
  function reachHand(side:'L'|'R',target:THREE.Vector3){
    const arm=arms.find(a=>a?.side===side);
    if(!arm)return;
    group.updateMatrixWorld(true);
    arm.upper.getWorldPosition(shoulderPos); arm.fore.getWorldPosition(elbowPos); arm.hand.getWorldPosition(handPos);
    const a=shoulderPos.distanceTo(elbowPos),b=elbowPos.distanceTo(handPos);
    if(a<.01||b<.01)return;
    targetDir.subVectors(target,shoulderPos);
    const dist=THREE.MathUtils.clamp(targetDir.length(),Math.abs(a-b)+.003,a+b-.003);
    targetDir.normalize();
    // Preserve the elbow's natural bending plane, with gravity as a fallback.
    elbowDir.subVectors(elbowPos,shoulderPos);
    elbowDir.addScaledVector(targetDir,-elbowDir.dot(targetDir));
    if(elbowDir.lengthSq()<.00001){
      elbowDir.set(0,-1,0).addScaledVector(targetDir,targetDir.y);
      if(elbowDir.lengthSq()<.00001)elbowDir.set(1,0,0);
    }
    elbowDir.normalize();
    const along=(a*a-b*b+dist*dist)/(2*dist);
    elbowTarget.copy(shoulderPos).addScaledVector(targetDir,along).addScaledVector(elbowDir,Math.sqrt(Math.max(0,a*a-along*along)));
    wristTarget.copy(shoulderPos).addScaledVector(targetDir,dist);
    aimBone(arm.upper,arm.fore,elbowTarget);
    aimBone(arm.fore,arm.hand,wristTarget);
  }
  function animate(dt: number, gesture: number, yaw: number, pitch: number, roll: number) {
    head.quaternion.copy(neutral);
    for(const arm of arms)if(arm){arm.upper.quaternion.copy(arm.upperNeutral);arm.fore.quaternion.copy(arm.foreNeutral);}

    // Keep the base legs fully weighted. The talk clip only keys the upper body.
    const weight = gesture * (walking?.10:rest.getClip() === clips.sit_table_idle ? 0.08 : pose === 'seated-lounge' ? 0.25 : 0.8);
    talk.setEffectiveWeight(weight / (1 - weight));
    mixer.update(dt);
    neutral.copy(head.quaternion);
    for(const arm of arms)if(arm){arm.upperNeutral.copy(arm.upper.quaternion);arm.foreNeutral.copy(arm.fore.quaternion);}
    head.quaternion.multiply(delta.setFromEuler(offset.set(yaw, roll, pitch)));
  }
  const delta = new THREE.Quaternion();
  return { key, wardrobeKey, group, head, morphMeshes, animate, reachHand, crownWorldY: max - min };
}
