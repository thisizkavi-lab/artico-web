/**
 * Mixamo / Ready Player Me skeleton retargeter (adapted from met4citizen/TalkingHead, MIT License).
 * Aligns distinct full-body rigged character GLBs onto a unified bone & height frame.
 */
import * as THREE from 'three';

const HIPS_HEIGHT_M = 1.037;
const EYE_HEIGHT_M = 1.634;

export const MIXAMO_BONES = [
  'Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head',
  'LeftShoulder', 'LeftArm', 'LeftForeArm', 'LeftHand',
  'RightShoulder', 'RightArm', 'RightForeArm', 'RightHand',
  'LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase',
  'RightUpLeg', 'RightLeg', 'RightFoot', 'RightToeBase',
  'LeftHandThumb1', 'LeftHandThumb2', 'LeftHandThumb3',
  'LeftHandIndex1', 'LeftHandIndex2', 'LeftHandIndex3',
  'LeftHandMiddle1', 'LeftHandMiddle2', 'LeftHandMiddle3',
  'LeftHandRing1', 'LeftHandRing2', 'LeftHandRing3',
  'LeftHandPinky1', 'LeftHandPinky2', 'LeftHandPinky3',
  'RightHandThumb1', 'RightHandThumb2', 'RightHandThumb3',
  'RightHandIndex1', 'RightHandIndex2', 'RightHandIndex3',
  'RightHandMiddle1', 'RightHandMiddle2', 'RightHandMiddle3',
  'RightHandRing1', 'RightHandRing2', 'RightHandRing3',
  'RightHandPinky1', 'RightHandPinky2', 'RightHandPinky3',
] as const;

export interface BoneRetargetDelta {
  x?: number;
  y?: number;
  z?: number;
  rx?: number;
  ry?: number;
  rz?: number;
}

export interface RetargetConfig {
  scaleToHipsLevel?: number;
  scaleToEyesLevel?: number;
  origin?: { x?: number; y?: number; z?: number };
  bones?: Record<string, BoneRetargetDelta>;
}

function isMixamoSkeleton(skeleton: THREE.Skeleton): boolean {
  const boneNames = new Set(skeleton.bones.map((b) => b.name));
  return MIXAMO_BONES.every((name) => boneNames.has(name));
}

function findMixamoSkeletons(root: THREE.Object3D): THREE.Skeleton[] {
  const skeletons = new Set<THREE.Skeleton>();
  root.traverse((obj) => {
    const skinned = obj as THREE.SkinnedMesh;
    if (skinned.isSkinnedMesh && skinned.skeleton && isMixamoSkeleton(skinned.skeleton)) {
      skeletons.add(skinned.skeleton);
    }
  });
  return Array.from(skeletons);
}

function rebindSkeleton(skeleton: THREE.Skeleton, root: THREE.Object3D): void {
  const originalScale = root.scale.clone();
  root.scale.set(1, 1, 1);
  root.updateMatrixWorld(true);
  skeleton.bones.forEach((b) => b.updateMatrixWorld(true));

  const oldBoneWorldMatrices = skeleton.bones.map((b) => b.matrixWorld.clone());
  const meshes: THREE.SkinnedMesh[] = [];
  root.traverse((obj) => {
    const skinned = obj as THREE.SkinnedMesh;
    if (skinned.isSkinnedMesh && skinned.skeleton === skeleton) {
      meshes.push(skinned);
    }
  });

  const vertex = new THREE.Vector3();
  const skinnedWorld = new THREE.Vector3();
  const tempMat = new THREE.Matrix4();
  const v = new THREE.Vector3();

  meshes.forEach((mesh) => {
    // Clone geometry before mutating vertex positions so cached GLTF template stays pristine
    mesh.geometry = mesh.geometry.clone();
    const posAttr = mesh.geometry.attributes.position as THREE.BufferAttribute;
    const skinIndex = mesh.geometry.attributes.skinIndex as THREE.BufferAttribute;
    const skinWeight = mesh.geometry.attributes.skinWeight as THREE.BufferAttribute;

    for (let i = 0; i < posAttr.count; i++) {
      vertex.fromBufferAttribute(posAttr, i);
      skinnedWorld.set(0, 0, 0);

      const bIndices = [
        skinIndex.getX(i),
        skinIndex.getY(i),
        skinIndex.getZ(i),
        skinIndex.getW(i),
      ];
      const weights = [
        skinWeight.getX(i),
        skinWeight.getY(i),
        skinWeight.getZ(i),
        skinWeight.getW(i),
      ];

      for (let j = 0; j < 4; j++) {
        const bIndex = bIndices[j];
        const weight = weights[j];
        if (!weight || bIndex === undefined) continue;
        const oldMat = oldBoneWorldMatrices[bIndex];
        const invMat = skeleton.boneInverses[bIndex];
        if (!oldMat || !invMat) continue;

        tempMat.multiplyMatrices(oldMat, invMat);
        v.copy(vertex).applyMatrix4(tempMat).multiplyScalar(weight);
        skinnedWorld.add(v);
      }

      posAttr.setXYZ(i, skinnedWorld.x, skinnedWorld.y, skinnedWorld.z);
    }

    posAttr.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  });

  skeleton.boneInverses = skeleton.bones.map((b) =>
    new THREE.Matrix4().copy(b.matrixWorld).invert()
  );
  skeleton.pose();

  root.scale.copy(originalScale);
  root.updateMatrixWorld(true);
}

function transformBone(
  boneName: string,
  skeleton: THREE.Skeleton,
  delta: BoneRetargetDelta
): void {
  const bone = skeleton.bones.find((b) => b.name === boneName);
  if (!bone) return;

  const mixamoSet = new Set<string>(MIXAMO_BONES);
  const savedWorldTransforms: Array<{ bone: THREE.Bone; matrixWorld: THREE.Matrix4 }> = [];

  function saveWorld(b: THREE.Bone) {
    b.updateWorldMatrix(true, false);
    savedWorldTransforms.push({ bone: b, matrixWorld: b.matrixWorld.clone() });
    b.children.forEach((c) => {
      if ((c as THREE.Bone).isBone && mixamoSet.has(c.name)) {
        saveWorld(c as THREE.Bone);
      }
    });
  }
  saveWorld(bone);

  bone.position.x += delta.x || 0;
  bone.position.y += delta.y || 0;
  bone.position.z += delta.z || 0;
  bone.rotation.x += delta.rx || 0;
  bone.rotation.y += delta.ry || 0;
  bone.rotation.z += delta.rz || 0;
  bone.updateMatrixWorld(true);

  const parentWorldMatrix = new THREE.Matrix4();
  const localMatrix = new THREE.Matrix4();

  savedWorldTransforms.forEach(({ bone: desc, matrixWorld }) => {
    if (desc === bone) return;
    if (desc.parent) {
      desc.parent.updateWorldMatrix(true, false);
      parentWorldMatrix.copy(desc.parent.matrixWorld).invert();
    } else {
      parentWorldMatrix.identity();
    }
    localMatrix.multiplyMatrices(parentWorldMatrix, matrixWorld);
    localMatrix.decompose(desc.position, desc.quaternion, desc.scale);
    desc.updateMatrixWorld(true);
  });
}

function scaleToBoneHeight(
  root: THREE.Object3D,
  boneName: string,
  targetHeight: number
): void {
  root.updateWorldMatrix(true, true);
  let found: THREE.Bone | null = null;
  root.traverse((obj) => {
    if ((obj as THREE.Bone).isBone && obj.name === boneName) {
      found = obj as THREE.Bone;
    }
  });
  if (!found) return;
  const boneWorldPos = new THREE.Vector3();
  (found as THREE.Bone).getWorldPosition(boneWorldPos);
  if (Math.abs(boneWorldPos.y) < 1e-4) return;
  const scaleFactor = targetHeight / boneWorldPos.y;
  root.scale.multiplyScalar(scaleFactor);
  root.updateMatrixWorld(true);
}

export function retargetRig(root: THREE.Object3D, config?: RetargetConfig): void {
  if (!config) return;
  const skeletons = findMixamoSkeletons(root);
  if (skeletons.length === 0) return;

  skeletons.forEach((skeleton) => {
    skeleton.pose();
    const boneNames = new Set(skeleton.bones.map((b) => b.name));
    let didTransform = false;

    if (config.bones) {
      for (const [key, delta] of Object.entries(config.bones)) {
        if (boneNames.has(key)) {
          transformBone(key, skeleton, delta);
          didTransform = true;
        }
      }
    }

    if (didTransform) {
      rebindSkeleton(skeleton, root);
    }

    if (typeof config.scaleToEyesLevel === 'number') {
      scaleToBoneHeight(root, 'LeftEye', EYE_HEIGHT_M * config.scaleToEyesLevel);
    } else if (typeof config.scaleToHipsLevel === 'number') {
      scaleToBoneHeight(root, 'Hips', HIPS_HEIGHT_M * config.scaleToHipsLevel);
    }

    if (config.origin) {
      root.position.x += config.origin.x || 0;
      root.position.y += config.origin.y || 0;
      root.position.z += config.origin.z || 0;
      root.updateMatrixWorld(true);
    }
  });
}
