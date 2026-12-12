import { createHash } from 'node:crypto'
import { existsSync, readFileSync, realpathSync, writeFileSync } from 'node:fs'
import { join, sep } from 'node:path'

// Only these audited GLB 2 files have the layout handled below (one BIN chunk,
// one primitive per mesh, no animations or node weights). Pass replacements through.
const avatars = {
  avatarsdk: 'a2f401a6cf2ec6899050cf619ac073763a68e017f9fb14e4d7edb1b3f739c41d',
  avaturn: '55c702901e0f265434e9acb5a4a86e81f801c843798446d033c69b195f93e0a1',
  brunette: '8864c504b5c11daa2f0037afffdc0815bb0fa2e6062e37a584746116a3c2f538',
  david: '2875f23a2da5960fd860b0a1106e309a027226367e6c48761868426d16502b8e',
}

// Keep in sync with Stage3DWorld.tsx. The build test checks every setMorphByName call.
const expressions = new Set([
  'eyeLookInLeft', 'eyeLookInRight', 'eyeLookOutLeft', 'eyeLookOutRight',
  'jawOpen', 'mouthOpen', 'mouthSmile', 'mouthSmileLeft', 'mouthSmileRight',
  'browInnerUp', 'eyeBlinkLeft', 'eyeBlinkRight', 'eyesClosed',
])

// Reindex only referenced entries. Shared accessors and views stay shared.
function compact(entries, references) {
  const indices = new Map()
  for (const [object, key] of references) {
    const index = object[key]
    if (index == null) continue
    if (!indices.has(index)) indices.set(index, indices.size)
    object[key] = indices.get(index)
  }
  return Array.from(indices.keys(), index => entries[index])
}

function pruneMorphs(source) {
  const jsonEnd = 20 + source.readUInt32LE(12)
  const gltf = JSON.parse(source.toString('utf8', 20, jsonEnd))
  const accessors = gltf.skins.map(skin => [skin, 'inverseBindMatrices'])
  for (const mesh of gltf.meshes) {
    const [primitive] = mesh.primitives
    if (primitive.targets) {
      const names = mesh.extras.targetNames
      const keep = (_, i) => mesh.weights[i] !== 0 || names[i].startsWith('viseme_') || expressions.has(names[i])
      primitive.targets = primitive.targets.filter(keep)
      mesh.extras.targetNames = names.filter(keep)
      mesh.weights = mesh.weights.filter(keep)
      if (!primitive.targets.length) {
        delete primitive.targets
        delete mesh.extras.targetNames
        delete mesh.weights
      }
    }
    accessors.push([primitive, 'indices'])
    for (const attrs of [primitive.attributes, ...(primitive.targets ?? [])]) {
      for (const key of Object.keys(attrs)) accessors.push([attrs, key])
    }
  }
  gltf.accessors = compact(gltf.accessors, accessors)
  const views = gltf.images.map(image => [image, 'bufferView'])
  for (const a of gltf.accessors) {
    views.push([a, 'bufferView'])
    if (a.sparse) views.push([a.sparse.indices, 'bufferView'], [a.sparse.values, 'bufferView'])
  }
  gltf.bufferViews = compact(gltf.bufferViews, views)

  // Copy each surviving view byte-for-byte, preserving GLB's four-byte alignment.
  const binary = Buffer.alloc(gltf.buffers[0].byteLength)
  let size = 0
  for (const view of gltf.bufferViews) {
    const start = jsonEnd + 8 + (view.byteOffset ?? 0)
    source.copy(binary, size, start, start + view.byteLength)
    view.byteOffset = size
    size += (view.byteLength + 3) & ~3
  }
  gltf.buffers[0].byteLength = size
  const json = Buffer.from(JSON.stringify(gltf))
  const padded = Buffer.alloc((json.length + 3) & ~3, 0x20)
  json.copy(padded)
  const header = Buffer.from(source.subarray(0, 20))
  const binHeader = Buffer.from(source.subarray(jsonEnd, jsonEnd + 8))
  header.writeUInt32LE(28 + padded.length + size, 8)
  header.writeUInt32LE(padded.length, 12)
  binHeader.writeUInt32LE(size, 0)
  return Buffer.concat([header, padded, binHeader, binary.subarray(0, size)])
}

export function avatarMorphs() {
  let publicDir
  return {
    name: 'artico-avatar-morphs',
    apply: 'build',
    configResolved(config) {
      if (config.build.copyPublicDir && config.publicDir && existsSync(config.publicDir)) {
        publicDir = realpathSync(config.publicDir) + sep
      }
    },
    writeBundle({ dir }) {
      if (!dir || !publicDir) return
      const output = realpathSync(dir) + sep
      for (const [name, hash] of Object.entries(avatars)) {
        const path = join(output, 'models', 'avatars', `${name}.glb`)
        if (!existsSync(path)) continue
        const file = realpathSync(path)
        if (!file.startsWith(output) || file.startsWith(publicDir)) continue
        const source = readFileSync(file)
        if (createHash('sha256').update(source).digest('hex') === hash) {
          writeFileSync(file, pruneMorphs(source))
        }
      }
    },
  }
}
