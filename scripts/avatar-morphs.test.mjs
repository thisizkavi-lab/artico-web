import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { build } from 'vite'

const stage = readFileSync(new URL('../src/web/social-fluency/components/study/stage3d/Stage3DWorld.tsx', import.meta.url), 'utf8')
const used = new Set(Array.from(stage.matchAll(/setMorphByName\(morphMeshes, '([^']+)'/g), match => match[1]))

async function parse(bytes) {
  assert.equal(bytes.readUInt32LE(8), bytes.length)
  // Node has no browser image decoder. Compare the embedded image bytes separately.
  const loader = new GLTFLoader().register(() => ({
    name: 'test-textures',
    loadTexture: async () => new Texture(),
  }))
  const { scene, parser } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), '')
  const { nodes, materials, textures, images } = parser.json
  const imageBytes = await Promise.all(images.map(image => parser.getDependency('bufferView', image.bufferView)))
  const meshes = []
  scene.traverse(node => { if (node.isMesh) meshes.push(node) })
  return { meshes, unchanged: { nodes, materials, textures, imageBytes } }
}

test('Vite prunes only unused morphs from the four known avatar copies and Three loads the result', async t => {
  const root = mkdtempSync(join(tmpdir(), 'artico-avatars-'))
  t.after(() => rmSync(root, { recursive: true, force: true }))
  const input = join(root, 'public/models/avatars')
  const output = join(root, 'dist/models/avatars')
  const fixtures = new URL('../public/models/avatars/', import.meta.url)
  cpSync(fixtures, input, { recursive: true })
  writeFileSync(join(root, 'index.html'), '<title>Avatar test</title>')
  const run = () => build({ root, configFile: fileURLToPath(new URL('../vite.config.js', import.meta.url)), logLevel: 'error' })
  await run()

  let saved = 0
  for (const file of ['avatarsdk.glb', 'avaturn.glb', 'brunette.glb', 'david.glb']) {
    const original = readFileSync(new URL(file, fixtures))
    const built = readFileSync(join(output, file))
    assert.ok(original.equals(readFileSync(join(input, file))), `${file} source changed`)
    assert.ok(built.length < original.length, `${file} was not optimized`)
    saved += original.length - built.length
    const before = await parse(original)
    const after = await parse(built)
    assert.deepEqual(after.unchanged, before.unchanged)
    assert.equal(after.meshes.length, before.meshes.length)
    for (const [index, mesh] of before.meshes.entries()) {
      const copy = after.meshes[index]
      assert.equal(copy.name, mesh.name)
      assert.deepEqual(copy.skeleton?.boneInverses, mesh.skeleton?.boneInverses)
      assert.deepEqual(copy.geometry.index?.array, mesh.geometry.index?.array)
      for (const [key, attribute] of Object.entries(mesh.geometry.attributes)) {
        assert.deepEqual(copy.geometry.attributes[key].array, attribute.array)
      }
      for (const [name, i] of Object.entries(mesh.morphTargetDictionary ?? {})) {
        const j = copy.morphTargetDictionary?.[name]
        const needed = used.has(name) || name.startsWith('viseme_') || mesh.morphTargetInfluences[i] !== 0
        assert.equal(j !== undefined, needed, `${file} ${mesh.name} ${name}`)
        if (!needed) continue
        assert.equal(copy.morphTargetInfluences[j], mesh.morphTargetInfluences[i])
        for (const [key, targets] of Object.entries(mesh.geometry.morphAttributes)) {
          assert.deepEqual(copy.geometry.morphAttributes[key][j].array, targets[i].array)
        }
      }
    }
  }
  assert.ok(saved > 7_000_000, `expected >7 MB saved, got ${saved} bytes`)
  t.diagnostic(`Saved ${saved} bytes across four avatars`)

  const replacement = Buffer.from('unrecognized replacement')
  writeFileSync(join(input, 'david.glb'), replacement)
  await run()
  assert.deepEqual(readFileSync(join(output, 'david.glb')), replacement)
})
