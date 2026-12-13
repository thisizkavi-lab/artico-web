import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { Texture } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { createServer } from 'vite'

const directory = new URL('../public/models/studio/', import.meta.url)

test('every studio actor can speak, listen and sit with independent facial animation', async (t) => {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  const previousSelf = globalThis.self
  globalThis.self = globalThis
  try {
    // Exercise the real decoder and mixer. Replace only network I/O and the
    // browser-only WebP decoder. Each GLB still needs its embedded image data.
    const loadCount = new Map()
    t.mock.method(GLTFLoader.prototype, 'loadAsync', async function (path) {
      loadCount.set(path, (loadCount.get(path) ?? 0) + 1)
      const bytes = readFileSync(new URL(path.split('/').pop(), directory))
      const loader = new GLTFLoader().setMeshoptDecoder(this.meshoptDecoder)
      loader.register(() => ({
        name: 'EXT_texture_webp',
        loadTexture: async () => new Texture(),
      }))
      const gltf = await loader.parseAsync(
        bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
        ''
      )
      for (const image of gltf.parser.json.images) {
        assert.equal(image.mimeType, 'image/webp')
        assert.ok((await gltf.parser.getDependency('bufferView', image.bufferView)).byteLength > 0)
      }
      return gltf
    })
    t.mock.method(
      globalThis,
      'fetch',
      async (url) => new Response(readFileSync(new URL(url.split('/').pop(), directory)))
    )
    const { CAST_SPECS, createCastActor3D } = await vite.ssrLoadModule(
      '/src/web/social-fluency/components/study/stage3d/castRegistry.ts'
    )
    for (const [key, profile] of Object.entries(CAST_SPECS)) {
      const standing = await createCastActor3D(key, 'standing', 0.4)
      assert.ok(Math.abs(standing.crownWorldY - profile.height) < 0.03, key)
      const face = standing.morphMeshes.find((mesh) => mesh.morphTargetDictionary.viseme_aa !== undefined)
      assert.ok(face, key)
      assert.ok(face.material.name.startsWith(profile.portrait + '_'), key)
      const shapes = face.morphTargetDictionary
      for (const name of [
        'sil',
        'PP',
        'FF',
        'TH',
        'DD',
        'kk',
        'CH',
        'SS',
        'nn',
        'RR',
        'aa',
        'E',
        'I',
        'O',
        'U',
      ]) {
        assert.ok(shapes['viseme_' + name] >= 0, key + ' ' + name)
      }
      for (const name of [
        'eyeBlinkLeft',
        'eyeBlinkRight',
        'jawOpen',
        'browInnerUp',
        'mouthSmileLeft',
        'mouthSmileRight',
      ]) {
        assert.ok(shapes[name] >= 0, key + ' ' + name)
      }
      face.morphTargetInfluences[shapes.viseme_aa] = 0.75
      for (const pose of ['seated-table', 'seated-lounge']) {
        const partner = await createCastActor3D(key, pose, 1)
        assert.ok(partner.crownWorldY < standing.crownWorldY - 0.2, key)
        for (const mesh of partner.morphMeshes)
          assert.ok(mesh.morphTargetInfluences.every((value) => value === 0))
        const wrist = partner.group.getObjectByName('Bip01_L_Forearm')
        const initial = wrist.quaternion.clone()
        for (let i = 0; i < 90; i++) partner.animate(1 / 30, 1, 0.1, 0.03, 0)
        assert.ok(wrist.quaternion.angleTo(initial) > 0.001)
        assert.ok(Math.abs(partner.head.quaternion.length() - 1) < 0.001)
      }
    }
    assert.equal(loadCount.size, 8)
    assert.ok([...loadCount.values()].every((value) => value === 1))
  } finally {
    if (previousSelf === undefined) delete globalThis.self
    else globalThis.self = previousSelf
    await vite.close()
  }
})
