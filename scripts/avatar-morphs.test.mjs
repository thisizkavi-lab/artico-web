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
    // The walking pilot must actually animate leg joints using the licensed clip.
    for(const key of ['emma','ben']){
      const walker=await createCastActor3D(key,'standing-walk',.2);
      const leg=walker.group.getObjectByName('Bip01_L_Thigh');
      const initial=leg.quaternion.clone();
      walker.animate(.35,0,0,0,0);
      assert.ok(leg.quaternion.angleTo(initial)>.03,'real locomotion '+key);
    }
    // Real wrist targeting changes joint positions, not just a gesture weight.
    const driver=await createCastActor3D('emma','seated-lounge',.4);
    const hand=driver.group.getObjectByName('Bip01_L_Hand');
    const elbow=driver.group.getObjectByName('Bip01_L_Forearm');
    const target=hand.getWorldPosition(hand.position.clone()).lerp(elbow.getWorldPosition(hand.position.clone()),.18);
    driver.reachHand('L',target);
    assert.ok(hand.getWorldPosition(hand.position.clone()).distanceTo(target)<.035,'reachable wrist target');
    for(let i=0;i<30;i++){driver.animate(1/30,0,0,0,0);driver.reachHand('L',target);}
    assert.ok(hand.getWorldPosition(hand.position.clone()).distanceTo(target)<.055,'stable wrist target across mixer frames');
    // A scene may change the outfit without changing a character's portrait or animation rig.
    const original = await createCastActor3D('ben', 'standing', .4)
    const clothed = await createCastActor3D('ben', 'standing', .4, 'sam')
    const jacketDonor = await createCastActor3D('sam', 'standing', .4)
    assert.equal(clothed.wardrobeKey, 'sam')
    assert.equal(clothed.key, 'ben')
    const body = clothed.group.getObjectByName('Wardrobe')
    assert.equal(body.geometry, jacketDonor.group.getObjectByName('Wardrobe').geometry)
    assert.notEqual(body.geometry, original.group.getObjectByName('Wardrobe').geometry)
    assert.ok(clothed.morphMeshes.some(mesh => mesh.material.name.startsWith(CAST_SPECS.ben.portrait + '_')))
    for (const bone of body.skeleton.bones) assert.equal(clothed.group.getObjectByName(bone.name), bone)
    for (let i=0; i<30; i++) clothed.animate(1/30, .7, .15, .42, 0)
    assert.ok(Number.isFinite(clothed.crownWorldY) && clothed.crownWorldY > 1.4 && clothed.crownWorldY < 2.1)
    const sneakerActor = await createCastActor3D('ben','standing',.4,'sam','sneakers')
    for (const side of ['L','R']) {
      const shoe = sneakerActor.group.getObjectByName('directed-sneaker-' + side)
      assert.ok(shoe && shoe.children.length >= 6)
      assert.equal(shoe.parent.name,'Bip01_' + side + '_Foot')
    }
    assert.notEqual(sneakerActor.group.getObjectByName('Wardrobe').geometry, jacketDonor.group.getObjectByName('Wardrobe').geometry)
    for (const pose of ['standing','seated-table']) {
      const runner=await createCastActor3D('leo',pose,.4,'leo','sneakers')
      assert.ok(runner.group.getObjectByName('directed-sneaker-L'))
    }
    await assert.rejects(() => createCastActor3D('ben', 'standing', .4, 'sara'), /Incompatible wardrobe/)
    assert.equal(loadCount.size, 8)
    assert.ok([...loadCount.values()].every((value) => value === 1))
  } finally {
    if (previousSelf === undefined) delete globalThis.self
    else globalThis.self = previousSelf
    await vite.close()
  }
})
