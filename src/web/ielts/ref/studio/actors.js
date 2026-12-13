/**
 * Rigged adult actors for the IELTS Speaking examination room.
 * Loads local Rocketbox GLBs lazily (and caches fetched buffers across views),
 * solves seated legs and two-bone arms with finger curl, drives eye shifts,
 * breathing, nods, and 25fps mouth cues from REF_SPEECH_CUES.
 */
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { resolveIeltsAudioUrl } from '../../ieltsAudio.js'
import { REF_SPEECH_CUES } from '../refSpeechCues.js'

const v3 = (...args) => new THREE.Vector3(...args)
const worldPos = (obj) => obj.getWorldPosition(v3())
const boneDir = (from, to) => worldPos(to).sub(worldPos(from)).normalize()

function basisQuat(rightHint, upVec) {
  const zAxis = v3().crossVectors(rightHint, upVec).normalize()
  const xAxis = v3().crossVectors(upVec, zAxis).normalize()
  return new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(xAxis, upVec, zAxis)
  )
}

function applyWorldDelta(bone, worldQuat) {
  const parentWorld = bone.parent.getWorldQuaternion(new THREE.Quaternion())
  bone.quaternion.premultiply(parentWorld.clone().invert().multiply(worldQuat).multiply(parentWorld))
}

function aimBone(bone, child, targetWorld) {
  applyWorldDelta(
    bone,
    new THREE.Quaternion().setFromUnitVectors(
      boneDir(bone, child),
      targetWorld.clone().sub(worldPos(bone)).normalize()
    )
  )
}

export const clamp01 = (val) => Math.min(1, Math.max(0, val))
export const smoothstep = (val, min, max) => THREE.MathUtils.smoothstep(val, min, max)
const bell = (t, center, width) => Math.exp(-Math.pow((t - center) / width, 2))

function solveArm(rig, side, localTarget, wristRoll, wristPitch, grip) {
  const sign = side === 'L' ? 1 : -1
  const b = (part) => rig.b[side + part]
  const upper = b('UpperArm')
  const fore = b('Forearm')
  const hand = b('Hand')
  const shoulderPos = worldPos(upper)
  const upperLen = shoulderPos.distanceTo(worldPos(fore))
  const foreLen = worldPos(fore).distanceTo(worldPos(hand))

  const reachVec = rig.root.localToWorld(localTarget.clone()).sub(shoulderPos)
  const dist = Math.min(upperLen + foreLen - 0.001, reachVec.length())
  const dir = reachVec.normalize()
  const pole = v3(sign * 0.58, -0.95, -0.48).transformDirection(rig.root.matrixWorld)
  const bend = pole.addScaledVector(dir, -pole.dot(dir)).normalize()
  const along = (dist * dist + upperLen * upperLen - foreLen * foreLen) / (2 * dist)
  const elbowPos = shoulderPos
    .clone()
    .addScaledVector(dir, along)
    .addScaledVector(bend, Math.sqrt(Math.max(0, upperLen * upperLen - along * along)))

  aimBone(upper, fore, elbowPos)
  aimBone(fore, hand, shoulderPos.clone().addScaledVector(dir, dist))

  const handForward = boneDir(hand, b('Finger2'))
  const handAcross = boneDir(b('Finger1'), b('Finger4')).multiplyScalar(sign)
  const goalForward = v3(
    -sign * Math.sin(wristRoll),
    -0.014 + grip * 0.15,
    Math.cos(wristRoll)
  ).transformDirection(rig.root.matrixWorld)
  const goalAcross = v3(
    Math.cos(wristRoll),
    -sign * wristPitch,
    sign * Math.sin(wristRoll)
  ).transformDirection(rig.root.matrixWorld)

  applyWorldDelta(
    hand,
    basisQuat(goalAcross, goalForward).multiply(basisQuat(handAcross, handForward).invert())
  )

  if (grip > 0) {
    for (const fIdx of [0, 1, 2, 3, 4]) {
      const f0 = b(`Finger${fIdx}`)
      const f1 = b(`Finger${fIdx}1`)
      const f2 = b(`Finger${fIdx}2`)
      const tip1 = worldPos(f0)
        .addScaledVector(goalForward, 0.035)
        .addScaledVector(goalAcross, fIdx === 0 ? sign * 0.018 : 0)
      tip1.y -= grip * (fIdx < 2 ? 0.009 : 0.028)
      aimBone(f0, f1, tip1)
      const tip2 = worldPos(f1).addScaledVector(goalForward, 0.018)
      tip2.y -= grip * 0.035
      aimBone(f1, f2, tip2)
    }
  }
}

const bufferCache = new Map()

function fetchActorBuffer(role) {
  if (!bufferCache.has(role)) {
    const url = resolveIeltsAudioUrl(`models/ielts-studio/${role}.glb`)
    const pending = fetch(url).then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${role}.glb (${res.status})`)
      return res.arrayBuffer()
    })
    bufferCache.set(role, pending)
  }
  return bufferCache.get(role).then((buf) => buf.slice(0))
}

export async function loadSpeakingActor(role) {
  const buf = await fetchActorBuffer(role)
  const gltf = await new GLTFLoader().parseAsync(buf, '')
  const scene = gltf.scene
  const bones = {}
  const morphMeshes = []

  scene.traverse((node) => {
    if (node.isBone) {
      bones[node.name.replace(/^Bip01/, '').replace(/[ _]/g, '')] = node
    }
    if (node.isMesh) {
      node.frustumCulled = false
      const mat = node.material
      if (mat.name.includes('opacity')) {
        mat.transparent = false
        mat.alphaTest = 0.39
        mat.side = THREE.DoubleSide
      } else {
        mat.side = THREE.FrontSide
      }
      mat.roughness = 0.93
      if (node.morphTargetDictionary) morphMeshes.push(node)
      node.castShadow = true
      node.receiveShadow = false
    }
  })

  const isExaminer = role === 'examiner'
  const root = new THREE.Group()
  root.add(scene)

  const targetEyeHeight = isExaminer ? 0.685 : 0.733
  const scale = targetEyeHeight / (worldPos(bones.LEye).y - worldPos(bones.Pelvis).y)
  scene.scale.setScalar(scale)
  scene.position.y = 0.51 - worldPos(bones.Pelvis).y
  root.position.x = isExaminer ? -0.715 : 0.715
  root.rotation.y = isExaminer ? Math.PI / 2 : -Math.PI / 2
  root.updateMatrixWorld(true)

  for (const [side, sign] of [
    ['L', 1],
    ['R', -1],
  ]) {
    const calf = bones[`${side}Calf`]
    const foot = bones[`${side}Foot`]
    aimBone(bones[`${side}Thigh`], calf, root.localToWorld(v3(sign * 0.119, 0.485, 0.435)))
    aimBone(calf, foot, root.localToWorld(v3(sign * 0.125, 0.07, 0.47)))
  }

  const restPose = Object.values(bones).map((bone) => [bone, bone.quaternion.clone()])
  const rig = { b: bones, root }
  const phaseOffset = isExaminer ? 0 : 2.4

  function update({ t, phase, active, id, position }, cues) {
    for (const [bone, q] of restPose) bone.quaternion.copy(q)
    const clock = t + phaseOffset
    const isSpeaking = active === (isExaminer ? 'examiner' : 'candidate')
    const isPrep = phase === 'prep'
    const handover = isExaminer ? cues.give : cues.take
    const lookDown = isPrep ? (isExaminer ? 0.22 : 1) : 0
    const sway = Math.sin(1.43 * clock) * 0.012 + Math.sin(2.07 * clock) * 0.01
    const nod = bell((clock + 1) % 4.9, 1.3, 0.23)
    const lean = 0.035 + 0.012 * Math.sin(1.6 * clock) + lookDown * 0.19 + handover * 0.24
    const rot = (bone, rx, ry, rz) =>
      applyWorldDelta(bone, new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')))
    const dirSign = isExaminer ? 1 : -1

    rot(bones.Spine1, 0, sway * 0.65, -dirSign * lean * 0.57)
    rot(bones.Spine2, 0, sway + 0.09 * handover, -dirSign * lean * 0.43)

    const headPitch =
      sway +
      (isSpeaking ? 0.038 * Math.sin(clock * 4) : 0.048 * nod) +
      lookDown * 0.39 +
      handover * 0.16 +
      (isExaminer ? -0.047 : 0.045)
    rot(
      bones.Head,
      Math.sin(clock * 1.8) * 0.023,
      0.04 * Math.sin(clock * 1.3) + lookDown * 0.15,
      -dirSign * headPitch
    )
    for (const eye of [bones.LEye, bones.REye]) {
      rot(eye, 0, -0.01 + Math.sin(clock * 2) * 0.027, -dirSign * (lookDown * 0.115 + handover * 0.12))
    }

    const gesture = isSpeaking && !isPrep ? Math.pow(Math.max(0, Math.sin(clock * 2.22)), 2) : 0
    const writeAmt = isExaminer ? 0 : cues.write

    for (const [side, sign] of [
      ['L', 1],
      ['R', -1],
    ]) {
      const lift = sign === -1 ? gesture : 0.11 * gesture
      const target = v3(sign * (0.152 + 0.033 * lift), 0.78 + 0.088 * lift, 0.307 + 0.035 * lift)
      let roll = 0.44 + 0.08 * Math.sin(clock * 0.75)
      let pitch = 0.28 + 0.45 * lift
      let grip = 0

      if (sign === -1 && isExaminer) {
        target.lerp(v3(-0.055, 0.772, 0.715 + cues.card - 0.183), handover)
        roll *= 1 - handover
      }
      if (sign === 1 && !isExaminer) {
        target.lerp(v3(0.056, 0.773, 0.715 - cues.card - 0.144), handover)
        roll *= 1 - handover
      }
      if (!isExaminer && sign === -1) {
        target.lerp(v3(cues.z - 0.053, 0.805, 0.715 - cues.x - 0.103), writeAmt)
        grip = writeAmt
        roll = 0.49 + 0.15 * writeAmt
        pitch = 0.35 + writeAmt * 0.78
      }
      solveArm(rig, side, target, roll, pitch, grip)
    }

    const blink = bell(clock % 3.81, 1.61, 0.061) + bell(clock % 7.4, 4.02, 0.063)
    const trackCues = REF_SPEECH_CUES[id] || []
    const weights = new Float32Array(11)
    if (isSpeaking) {
      const samplePos = position * 25
      for (let k = -1; k <= 2; k++) {
        const idx = Math.floor(samplePos) + k
        const falloff = Math.max(0, 1 - Math.abs(idx - samplePos) / 1.85) * 0.54
        const packed = trackCues[idx] || 0
        const strength = (packed % 100) / 97
        const viseme = [0, 4, 7, 8, 6][Math.floor(packed / 100)]
        if (viseme !== undefined) weights[viseme] += strength * falloff
      }
    }

    for (const mesh of morphMeshes) {
      const inf = mesh.morphTargetInfluences
      for (let mIdx = 0; mIdx < 10; mIdx++) {
        inf[mIdx] = weights[mIdx] * (mIdx === 6 ? 0.83 : 0.94)
      }
      inf[10] = 0.13 + (isSpeaking ? 0.23 * nod : 0)
      inf[11] = inf[12] = Math.min(1, blink)
      inf[13] = 0.07 * (weights[6] + weights[7])
      inf[14] = inf[15] = isSpeaking ? 0.055 : 0.09 + 0.09 * nod
    }
  }

  return { root, update }
}
