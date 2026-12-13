// Standalone asset preparation, see public/models/studio/CREDITS.md.
// Run from a separate directory with the listed converter dependencies.
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'
import { copyToDocument, prune } from '@gltf-transform/functions'
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer'
import { join } from 'node:path'
import { mkdirSync } from 'node:fs'
const [source, output] = process.argv.slice(2)
if (!source || !output) throw new Error('Expected input and output directories')
await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready])
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'meshopt.decoder': MeshoptDecoder,
  'meshopt.encoder': MeshoptEncoder,
})
mkdirSync(output, { recursive: true })
const wardrobe = [
  ['linen', 'Female_Adult_03', 'Female_Adult_14'],
  ['rose', 'Sports_Female_02', 'Female_Adult_05'],
  ['indigo', 'Business_Male_02', 'Male_Adult_08'],
  ['oat', 'Male_Adult_09', 'Male_Adult_02'],
  ['slate', 'Male_Adult_10', 'Male_Adult_07'],
  ['sage', 'Female_Adult_03', 'Female_Adult_09'],
  ['ink', 'Business_Male_02', 'Male_Adult_02'],
  ['cedar', 'Male_Adult_09', 'Male_Adult_20'],
]
const expressions = new Set([
  'BrowInnerUp',
  'EyeBlinkLeft',
  'EyeBlinkRight',
  'EyeLookInLeft',
  'EyeLookInRight',
  'EyeLookOutLeft',
  'EyeLookOutRight',
  'JawOpen',
  'MouthSmileLeft',
  'MouthSmileRight',
])
const body = (p) => p.getMaterial().getName().endsWith('_body')
const read = (name) => io.read(join(source, name + '.mid.glb'))
for (const [name, portrait, look] of wardrobe) {
  const actor = await read(portrait)
  const costume = await read(look)
  const nodes = actor.getRoot().listNodes()
  const bones = new Map(nodes.map((n) => [n.getName(), n]))
  for (const node of nodes) {
    const mesh = node.getMesh()
    if (!mesh) continue
    const names = mesh.getExtras().targetNames
    const keep = (x, i) => names[i].startsWith('AA_VI_') || expressions.has(names[i].slice(6))
    for (const p of mesh.listPrimitives()) {
      if (body(p)) {
        mesh.removePrimitive(p)
        continue
      }
      p.listTargets().forEach((t, i) => {
        if (!keep(t, i)) p.removeTarget(t)
      })
    }
    if (!mesh.listPrimitives().length) node.dispose()
    else if (names) {
      mesh.setExtras({ targetNames: names.filter(keep) })
      mesh.setWeights(mesh.getWeights().filter(keep))
    }
  }
  // The uniforms share a skeleton, but each mesh has its own quantization
  // transform in the inverse bind matrices. Preserve it when fitting clothes.
  const garment = costume
    .getRoot()
    .listNodes()
    .find((n) => n.getMesh()?.listPrimitives().some(body))
  const skin = garment.getSkin()
  const prim = garment.getMesh().listPrimitives().find(body)
  const transfer = copyToDocument(actor, costume, [prim, skin.getInverseBindMatrices()])
  const newSkin = actor.createSkin().setInverseBindMatrices(transfer.get(skin.getInverseBindMatrices()))
  for (const bone of skin.listJoints()) newSkin.addJoint(bones.get(bone.getName()))
  const outfit = actor.createMesh('Wardrobe').addPrimitive(transfer.get(prim))
  const outfitNode = actor.createNode('Wardrobe').setMesh(outfit).setSkin(newSkin)
  bones.get('Bip01').addChild(outfitNode)
  const buffer = actor.getRoot().listBuffers()[0]
  for (const accessor of actor.getRoot().listAccessors()) accessor.setBuffer(buffer)
  await actor.transform(prune({ keepAttributes: true }))
  actor
    .createExtension(EXTMeshoptCompression)
    .setRequired(true)
    .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.FILTER })
  actor.getRoot().getAsset().copyright = 'Copyright (c) 2020 Microsoft, MIT License'
  await io.write(join(output, name + '.glb'), actor)
  console.log(
    name,
    actor
      .getRoot()
      .listMeshes()
      .map((m) => m.getExtras().targetNames?.length)
  )
}
