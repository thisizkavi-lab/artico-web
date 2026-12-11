/**
 * Calibrated full-body humanoid poses and procedural animation curves for
 * Mixamo / Ready Player Me 3D skeletons (standing, seated at table, seated lounge,
 * conversational speaking gestures, thinking poses, and listener nods).
 */
import * as THREE from 'three';

export interface Vec3Spec {
  x: number;
  y: number;
  z: number;
}

export interface PoseTemplate {
  hipsPosition: Vec3Spec;
  rotations: Record<string, Vec3Spec>;
}

/** Natural relaxed standing pose (reference baseline, curved fingers, relaxed shoulders). */
export const POSE_STANDING_STRAIGHT: PoseTemplate = {
  hipsPosition: { x: 0, y: 0.989, z: 0.001 },
  rotations: {
    Hips: { x: 0.047, y: 0.007, z: -0.007 },
    Spine: { x: -0.143, y: -0.007, z: 0.005 },
    Spine1: { x: -0.043, y: -0.014, z: 0.012 },
    Spine2: { x: 0.072, y: -0.013, z: 0.013 },
    Neck: { x: 0.048, y: -0.003, z: 0.012 },
    Head: { x: 0.03, y: -0.01, z: -0.01 },
    LeftShoulder: { x: 1.62, y: -0.166, z: -1.605 },
    LeftArm: { x: 1.275, y: 0.544, z: -0.092 },
    LeftForeArm: { x: 0, y: 0, z: 0.302 },
    LeftHand: { x: -0.225, y: -0.154, z: 0.11 },
    LeftHandThumb1: { x: 0.435, y: -0.044, z: 0.457 },
    LeftHandThumb2: { x: -0.028, y: 0.002, z: -0.246 },
    LeftHandThumb3: { x: -0.236, y: -0.025, z: 0.113 },
    LeftHandIndex1: { x: 0.218, y: 0.008, z: -0.081 },
    LeftHandIndex2: { x: 0.165, y: -0.001, z: -0.017 },
    LeftHandIndex3: { x: 0.165, y: -0.001, z: -0.017 },
    LeftHandMiddle1: { x: 0.235, y: -0.011, z: -0.065 },
    LeftHandMiddle2: { x: 0.182, y: -0.002, z: -0.019 },
    LeftHandMiddle3: { x: 0.182, y: -0.002, z: -0.019 },
    LeftHandRing1: { x: 0.316, y: -0.017, z: 0.008 },
    LeftHandRing2: { x: 0.253, y: -0.003, z: -0.026 },
    LeftHandRing3: { x: 0.255, y: -0.003, z: -0.026 },
    LeftHandPinky1: { x: 0.336, y: -0.062, z: 0.088 },
    LeftHandPinky2: { x: 0.276, y: -0.004, z: -0.028 },
    LeftHandPinky3: { x: 0.276, y: -0.004, z: -0.028 },
    RightShoulder: { x: 1.615, y: 0.064, z: 1.53 },
    RightArm: { x: 1.313, y: -0.424, z: 0.131 },
    RightForeArm: { x: 0, y: 0, z: -0.317 },
    RightHand: { x: -0.158, y: -0.639, z: -0.196 },
    RightHandThumb1: { x: 0.44, y: 0.048, z: -0.549 },
    RightHandThumb2: { x: -0.056, y: -0.008, z: 0.274 },
    RightHandThumb3: { x: -0.258, y: 0.031, z: -0.095 },
    RightHandIndex1: { x: 0.169, y: -0.011, z: 0.105 },
    RightHandIndex2: { x: 0.134, y: 0.001, z: 0.011 },
    RightHandIndex3: { x: 0.134, y: 0.001, z: 0.011 },
    RightHandMiddle1: { x: 0.288, y: 0.014, z: 0.092 },
    RightHandMiddle2: { x: 0.248, y: 0.003, z: 0.02 },
    RightHandMiddle3: { x: 0.249, y: 0.003, z: 0.02 },
    RightHandRing1: { x: 0.369, y: 0.019, z: 0.006 },
    RightHandRing2: { x: 0.321, y: 0.004, z: 0.026 },
    RightHandRing3: { x: 0.323, y: 0.004, z: 0.026 },
    RightHandPinky1: { x: 0.468, y: 0.085, z: -0.03 },
    RightHandPinky2: { x: 0.427, y: 0.007, z: 0.034 },
    RightHandPinky3: { x: 0.142, y: 0.001, z: 0.012 },
    LeftUpLeg: { x: -0.077, y: -0.058, z: 3.126 },
    LeftLeg: { x: -0.252, y: 0.001, z: -0.018 },
    LeftFoot: { x: 1.315, y: -0.064, z: 0.315 },
    LeftToeBase: { x: 0.577, y: -0.07, z: -0.009 },
    RightUpLeg: { x: -0.083, y: -0.032, z: 3.124 },
    RightLeg: { x: -0.272, y: -0.003, z: 0.021 },
    RightFoot: { x: 1.342, y: 0.076, z: -0.222 },
    RightToeBase: { x: 0.44, y: 0.069, z: 0.016 },
  },
};

/** Casual weight-shifted conversational standing pose (natural contrapposto). */
export const POSE_STANDING_RELAXED: PoseTemplate = {
  hipsPosition: { x: 0, y: 0.995, z: 0 },
  rotations: {
    ...POSE_STANDING_STRAIGHT.rotations,
    Hips: { x: -0.003, y: -0.017, z: 0.055 },
    Spine: { x: -0.103, y: -0.002, z: -0.035 },
    Spine1: { x: 0.032, y: -0.015, z: -0.038 },
    Spine2: { x: 0.105, y: -0.01, z: -0.035 },
    Neck: { x: 0.025, y: 0.006, z: 0 },
    Head: { x: 0.04, y: -0.02, z: 0 },
    LeftShoulder: { x: 1.599, y: 0.084, z: -1.73 },
    LeftArm: { x: 1.33, y: 0.12, z: -0.044 },
    LeftForeArm: { x: 0.002, y: -0.007, z: 0.34 },
    LeftHand: { x: 0.08, y: -0.067, z: -0.14 },
    RightShoulder: { x: 1.55, y: 0.16, z: 1.73 },
    RightArm: { x: 1.29, y: -0.34, z: -0.05 },
    RightForeArm: { x: -0.011, y: -0.031, z: -0.36 },
    RightHand: { x: -0.01, y: 0.25, z: -0.03 },
    LeftUpLeg: { x: 0.04, y: 0.14, z: 3.03 },
    LeftLeg: { x: -0.09, y: 0.03, z: -0.015 },
    LeftFoot: { x: 1.16, y: 0.1, z: 0.04 },
    LeftToeBase: { x: 0.47, y: -0.05, z: -0.01 },
    RightUpLeg: { x: -0.22, y: -0.16, z: 2.98 },
    RightLeg: { x: -0.31, y: 0.11, z: 0.015 },
    RightFoot: { x: 1.11, y: 0.08, z: 0.01 },
    RightToeBase: { x: 0.47, y: 0.05, z: 0.01 },
  },
};

/**
 * Complementary open conversational standing pose: relaxed weight shift with one
 * upstage forearm casually bent at waist height so paired speakers look natural
 * and distinct rather than mirrored statues.
 */
export const POSE_STANDING_CHAT_OPEN: PoseTemplate = {
  hipsPosition: { x: 0, y: 0.994, z: 0 },
  rotations: {
    ...POSE_STANDING_RELAXED.rotations,
    Hips: { x: 0.004, y: 0.022, z: 0.042 },
    Spine: { x: -0.098, y: 0.014, z: -0.028 },
    Spine1: { x: 0.03, y: 0.018, z: -0.03 },
    Spine2: { x: 0.096, y: 0.02, z: -0.028 },
    Neck: { x: 0.022, y: 0.012, z: 0.008 },
    Head: { x: 0.032, y: 0.015, z: -0.012 },
    RightShoulder: { x: 1.59, y: 0.08, z: 1.58 },
    RightArm: { x: 1.18, y: -0.26, z: -0.22 },
    RightForeArm: { x: -0.32, y: -0.34, z: -0.78 },
    RightHand: { x: -0.06, y: -0.08, z: -0.08 },
  },
};

/**
 * Desk-seated coworker pose for asymmetric desk drop-by scenes (one seated at desk,
 * one standing beside the desk chatting).
 */
export const POSE_SEATED_DESK: PoseTemplate = {
  hipsPosition: { x: 0, y: 0.525, z: -0.04 },
  rotations: {
    ...POSE_STANDING_STRAIGHT.rotations,
    Hips: { x: 0.025, y: 0.04, z: 0 },
    Spine: { x: -0.035, y: 0.05, z: 0 },
    Spine1: { x: 0.025, y: 0.06, z: 0 },
    Spine2: { x: 0.048, y: 0.07, z: 0 },
    Neck: { x: 0.022, y: 0.05, z: 0 },
    Head: { x: 0.016, y: 0.04, z: 0 },
    LeftUpLeg: { x: -1.56, y: 0.07, z: 3.126 },
    RightUpLeg: { x: -1.56, y: -0.07, z: 3.124 },
    LeftLeg: { x: -1.51, y: 0, z: 0 },
    RightLeg: { x: -1.51, y: 0, z: 0 },
    LeftFoot: { x: 1.52, y: 0, z: 0.05 },
    RightFoot: { x: 1.52, y: 0, z: -0.05 },
    LeftToeBase: { x: 0.1, y: 0, z: 0 },
    RightToeBase: { x: 0.1, y: 0, z: 0 },
    LeftShoulder: { x: 1.62, y: -0.12, z: -1.58 },
    LeftArm: { x: 1.14, y: 0.28, z: 0.34 },
    LeftForeArm: { x: -0.38, y: 0.36, z: 0.82 },
    LeftHand: { x: -0.1, y: 0.08, z: 0.1 },
    RightShoulder: { x: 1.615, y: 0.06, z: 1.53 },
    RightArm: { x: 1.16, y: -0.26, z: -0.32 },
    RightForeArm: { x: -0.36, y: -0.34, z: -0.8 },
    RightHand: { x: -0.1, y: -0.08, z: -0.1 },
  },
};

/**
 * Upright-relaxed chair sitting pose for cafe tables, bistro dinners, and office tables.
 * Seat cushion top ~0.475m, table top ~0.70m, forearms & hands relaxed naturally near lap/table edge.
 */
export const POSE_SEATED_TABLE: PoseTemplate = {
  hipsPosition: { x: 0, y: 0.525, z: -0.04 },
  rotations: {
    ...POSE_STANDING_STRAIGHT.rotations,
    Hips: { x: 0.03, y: 0, z: 0 },
    Spine: { x: -0.04, y: 0, z: 0 },
    Spine1: { x: 0.025, y: 0, z: 0 },
    Spine2: { x: 0.05, y: 0, z: 0 },
    Neck: { x: 0.024, y: 0, z: 0 },
    Head: { x: 0.018, y: 0, z: 0 },
    LeftUpLeg: { x: -1.56, y: 0.075, z: 3.126 },
    RightUpLeg: { x: -1.56, y: -0.075, z: 3.124 },
    LeftLeg: { x: -1.51, y: 0, z: 0 },
    RightLeg: { x: -1.51, y: 0, z: 0 },
    LeftFoot: { x: 1.52, y: 0, z: 0.05 },
    RightFoot: { x: 1.52, y: 0, z: -0.05 },
    LeftToeBase: { x: 0.1, y: 0, z: 0 },
    RightToeBase: { x: 0.1, y: 0, z: 0 },
    LeftShoulder: { x: 1.62, y: -0.12, z: -1.58 },
    LeftArm: { x: 1.15, y: 0.3, z: 0.34 },
    LeftForeArm: { x: -0.36, y: 0.34, z: 0.84 },
    LeftHand: { x: -0.12, y: 0.06, z: 0.12 },
    RightShoulder: { x: 1.615, y: 0.06, z: 1.53 },
    RightArm: { x: 1.17, y: -0.32, z: -0.3 },
    RightForeArm: { x: -0.32, y: -0.28, z: -0.78 },
    RightHand: { x: -0.12, y: -0.06, z: -0.12 },
  },
};

/**
 * Relaxed sofa / armchair lounge sitting pose for home living rooms and park benches.
 * Hands rest naturally on lap / thighs.
 */
export const POSE_SEATED_LOUNGE: PoseTemplate = {
  hipsPosition: { x: 0, y: 0.505, z: -0.045 },
  rotations: {
    ...POSE_SEATED_TABLE.rotations,
    Hips: { x: -0.035, y: 0, z: 0 },
    Spine: { x: -0.01, y: 0, z: 0 },
    Spine1: { x: 0.038, y: 0, z: 0 },
    Spine2: { x: 0.055, y: 0, z: 0 },
    LeftArm: { x: 1.16, y: 0.35, z: 0.28 },
    LeftForeArm: { x: -0.28, y: 0.22, z: 0.76 },
    LeftHand: { x: -0.12, y: -0.12, z: 0.08 },
    RightArm: { x: 1.16, y: -0.35, z: -0.28 },
    RightForeArm: { x: -0.28, y: -0.22, z: -0.76 },
    RightHand: { x: -0.12, y: 0.12, z: -0.08 },
  },
};

export type CompiledQuatMap = Record<string, THREE.Quaternion>;

export interface CompiledPose {
  hipsPosition: THREE.Vector3;
  quaternions: Record<string, THREE.Quaternion>;
}

const _euler = new THREE.Euler(0, 0, 0, 'XYZ');

export function compilePose(template: PoseTemplate, mirrorLeftRight = false): CompiledPose {
  const quaternions: Record<string, THREE.Quaternion> = {};
  for (const [boneName, rot] of Object.entries(template.rotations)) {
    _euler.set(rot.x, rot.y, rot.z, 'XYZ');
    const q = new THREE.Quaternion().setFromEuler(_euler);
    if (!mirrorLeftRight) {
      quaternions[boneName] = q;
    } else {
      let targetKey = boneName;
      if (boneName.startsWith('Left')) {
        targetKey = 'Right' + boneName.slice(4);
      } else if (boneName.startsWith('Right')) {
        targetKey = 'Left' + boneName.slice(5);
      }
      q.x *= -1;
      q.w *= -1;
      quaternions[targetKey] = q;
    }
  }
  return {
    hipsPosition: new THREE.Vector3(
      mirrorLeftRight ? -template.hipsPosition.x : template.hipsPosition.x,
      template.hipsPosition.y,
      template.hipsPosition.z
    ),
    quaternions,
  };
}

export function applyCompiledPoseToRig(
  root: THREE.Object3D,
  pose: CompiledPose,
  restHipsY?: number
): void {
  const hips = root.getObjectByName('Hips');
  if (hips) {
    const legScale =
      typeof restHipsY === 'number' && restHipsY > 0.4 ? restHipsY / 1.005 : 1;
    hips.position.set(
      pose.hipsPosition.x,
      pose.hipsPosition.y * legScale,
      pose.hipsPosition.z
    );
  }
  for (const [boneName, quat] of Object.entries(pose.quaternions)) {
    const bone = root.getObjectByName(boneName);
    if (bone) {
      bone.quaternion.copy(quat);
    }
  }
}
