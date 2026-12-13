// Usage: node scripts/build-studio-motion.mjs <directory containing the two GLBs>
// Source: https://github.com/ch-bas/rocketbox-threejs/releases/tag/v0.1.2
// rocketbox-threejs-animations.zip, Microsoft Rocketbox (MIT).
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { AnimationClip, Quaternion, Vector3 } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'

const source = process.argv[2]
if (!source) throw new Error('Expected a directory containing the original Rocketbox animation GLBs')
const output = new URL('../public/models/studio/', import.meta.url)
mkdirSync(output, { recursive: true })

const fps = 12
// Hand-picked spans in seconds: quiet forward gazes for listening and one
// complete gestural phrase per speaking loop. Breathe uses its whole cycle.
const rigs = {
  female: {
    sha256: '27a7c5b08461ce8c714f4377c0464efb49f9240f8cb609933fc07d65c110f389',
    windows: { idle_breathe: [0, 3.5], sit_chair_idle: [25, 5], sit_table_idle: [14, 5], talk: [5.25, 5.5] },
  },
  male: {
    sha256: '10d4eafc626f2791940b88f623143c50ee03769095601f5177f6b361b3574583',
    windows: { idle_breathe: [0, 3.75], sit_chair_idle: [5, 5], sit_table_idle: [1, 5.5], talk: [6, 5] },
  },
}

// Keep rotation interpolation on the unit sphere, including across the seam.
function mix(a, b, t) {
  return a.isQuaternion ? a.clone().slerp(b, t) : a.clone().lerp(b, t)
}

// Recursively retain only keys needed to reconstruct the sampled curve to
// within 0.2 mm in translation and ~0.1 degrees in local rotation.
function reduceKeys(samples) {
  const last = samples.length - 1
  const keys = [0]
  function visit(a, b) {
    let worst = samples[a].isQuaternion ? 0.0018 : 0.0002
    let split = null
    for (let i = a + 1; i < b; i++) {
      const predicted = mix(samples[a], samples[b], (i - a) / (b - a))
      const error = predicted.isQuaternion
        ? predicted.angleTo(samples[i])
        : predicted.distanceTo(samples[i])
      if (error > worst) {
        worst = error
        split = i
      }
    }
    if (split !== null) {
      visit(a, split)
      keys.push(split)
      visit(split, b)
    }
  }
  visit(0, last)
  if (keys.length > 1) keys.push(last)
  return keys
}

function sampleTrack(track, start, duration, sourceDuration) {
  const rotation = track.name.endsWith('.quaternion')
  const interpolant = track.createInterpolant()
  function at(time) {
    const value = interpolant.evaluate(time)
    return rotation ? new Quaternion().fromArray(value).normalize() : new Vector3().fromArray(value)
  }
  const samples = []
  const frames = duration * fps
  const fade = 6
  for (let i = 0; i < frames; i++) {
    const pose = at(start + sourceDuration * i / frames)
    // Crossfade toward the lead-in of the same take. This preserves motion
    // through the seam instead of stopping each bone at its starting pose.
    const t = (i - frames + fade) / fade
    if (t > 0) {
      const incoming = at(start + sourceDuration * (i / frames - 1) + (start === 0 ? sourceDuration : 0))
      samples.push(mix(pose, incoming, t * t * (3 - 2 * t)))
    } else {
      samples.push(pose)
    }
  }
  samples.push(samples[0])
  const times = reduceKeys(samples)
  const values = times.flatMap(i => samples[i].toArray().map(v => +v.toFixed(5)))
  return { name: track.name, type: rotation ? 'quaternion' : 'vector', times, values }
}

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
for (const [rig, { sha256, windows }] of Object.entries(rigs)) {
  const data = readFileSync(join(source, `rocketbox-anims-${rig}.glb`))
  if (createHash('sha256').update(data).digest('hex') !== sha256) throw new Error('Unexpected source for ' + rig)
  const { animations } = await loader.parseAsync(data.buffer.slice(data.byteOffset, data.byteOffset + data.length), '')
  const result = {}
  for (const [name, [start, duration]] of Object.entries(windows)) {
    const clip = animations.find(c => c.name === name)
    // No eye, jaw or face tracks: the live speech layer owns those.
    // Talk overlaps only upper-body tracks, so seated actors keep their footing.
    const channels = clip.tracks.filter(({ name: channel }) => {
      if (/^Bip01_(Spine2|[LR]_(Clavicle|UpperArm|Forearm|Hand|Finger\d+))\.quaternion$/.test(channel)) return true
      if (name === 'talk') return false
      return channel === 'Bip01_Pelvis.position'
        || /^Bip01_(Pelvis|Spine1?|Neck|Head|[LR]_(Thigh|Calf|Foot|Toe0))\.quaternion$/.test(channel)
    })
    const span = name === 'idle_breathe' ? clip.duration : duration
    const tracks = channels.map(track => sampleTrack(track, start, duration, span))
    result[name] = { name, uuid: `artico-${rig}-${name}`, duration, fps, tracks }
    if (!AnimationClip.parse(result[name]).validate()) throw new Error('Invalid clip ' + name)
  }
  const json = JSON.stringify(result) + '\n'
  writeFileSync(new URL(rig + '.json', output), json)
  console.log(rig, json.length, 'bytes')
}
