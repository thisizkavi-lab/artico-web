/**
 * Reusable Three.js Speaking examination room.
 * Renders the warm daylight interview room, table, chairs, plants, props,
 * Part 2 cue card handover, animated keyword writing on paper,
 * 7 camera shots + Auto director, and solo first-person examiner view.
 */
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { clamp01, loadSpeakingActor, smoothstep } from './actors.js'

const PI = Math.PI
const v3 = (...args) => new THREE.Vector3(...args)
const lerp = THREE.MathUtils.lerp

function makeCanvasTexture(width, height, drawFn) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  drawFn(canvas.getContext('2d'), width, height)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function disposeSceneTree(scene) {
  scene.traverse((obj) => {
    if (!obj.isMesh) return
    obj.geometry?.dispose()
    const mat = obj.material
    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        m.map?.dispose()
        m.map?.image?.close?.()
        m.dispose()
      })
    } else if (mat) {
      mat.map?.dispose()
      mat.map?.image?.close?.()
      mat.dispose()
    }
  })
}

export async function createSpeakingRoom(canvas, candidate = 'luke', solo = false) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'low-power',
  })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap

  const scene = new THREE.Scene()
  scene.background = new THREE.Color('#e6e3dd')

  const camera = new THREE.PerspectiveCamera(32, 1, 0.035, 20)

  const keyLight = new THREE.DirectionalLight(0xfff9e9, 1.62)
  keyLight.position.set(-1.75, 3, 2.1)
  keyLight.castShadow = true
  keyLight.target.position.set(0, 0.77, 0)
  Object.assign(keyLight.shadow.camera, {
    left: -1.9,
    right: 1.9,
    top: 1.7,
    bottom: -1.7,
    near: 0.35,
    far: 7,
  })
  keyLight.shadow.mapSize.set(1024, 1024)
  keyLight.shadow.normalBias = 0.003
  keyLight.shadow.bias = -0.0003

  const hemiLight = new THREE.HemisphereLight(0xfffef5, 0xe4e0da, 1.72)
  const fillLight = new THREE.DirectionalLight(0xe2f0ff, 1.05)
  fillLight.position.set(2, 2, -2)
  scene.add(keyLight, keyLight.target, hemiLight, fillLight)

  function addMesh(geo, materialOrColor, x, y, z, cast = false) {
    const mat = materialOrColor.isMaterial
      ? materialOrColor
      : new THREE.MeshStandardMaterial(
          typeof materialOrColor === 'string'
            ? { color: materialOrColor, roughness: 0.84 }
            : { map: materialOrColor, roughness: 0.85 }
        )
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(x, y, z)
    mesh.castShadow = cast
    mesh.receiveShadow = true
    scene.add(mesh)
    return mesh
  }

  function addBox(x, y, z, w, h, d, mat, radius = 0, cast = false) {
    const geo = radius ? new RoundedBoxGeometry(w, h, d, 2, radius) : new THREE.BoxGeometry(w, h, d)
    return addMesh(geo, mat, x, y, z, cast)
  }

  function addCyl(x, y, z, rt, rb, h, mat) {
    return addMesh(new THREE.CylinderGeometry(rt, rb, h, 24), mat, x, y, z, true)
  }

  function addPlane(x, y, z, w, h, mat, flat = false) {
    const mesh = addMesh(new THREE.PlaneGeometry(w, h), mat, x, y, z)
    if (flat) mesh.rotation.x = -PI / 2
    return mesh
  }

  // Deterministic PRNG for procedural wood grain & plant leaves
  let seed = 371
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646

  const woodTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#cfa581'
    ctx.fillRect(0, 0, w, h)
    for (let i = 0; i < 1200; i++) {
      ctx.strokeStyle = rand() > 0.45 ? 'rgba(96,46,10,.065)' : 'rgba(255,245,223,.14)'
      const y = rand() * h
      const x = rand() * w - 120
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.quadraticCurveTo(x + 75, y + 12 * (rand() - 0.5), x + rand() * 420, y)
      ctx.stroke()
    }
  })

  const shadowTex = makeCanvasTexture(128, 128, (ctx) => {
    const grad = ctx.createRadialGradient(64, 64, 1, 64, 64, 64)
    grad.addColorStop(0, '#22150ed0')
    grad.addColorStop(1, '#170e0100')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 128, 128)
  })

  function addSoftShadow(x, y, z, w, h, opacity) {
    return addPlane(
      x,
      y,
      z,
      w,
      h,
      new THREE.MeshBasicMaterial({ map: shadowTex, opacity, transparent: true, depthWrite: false }),
      true
    )
  }

  // Room architecture: floor, walls, wainscoting, window panes, slatted acoustic feature wall
  addBox(0, 0, 0, 8, 0.02, 7, '#818586')
  addBox(0, 1.55, -2.45, 8, 3.1, 0.1, '#e4e1d9')
  addBox(0, 0.08, -2.38, 8, 0.14, 0.04, '#b7b6ae')
  addBox(3.04, 1.55, 0, 0.1, 3.1, 5, '#e7e5db')
  addBox(-3.04, 1.55, 0, 0.1, 3.1, 5, '#c7d4d8')

  for (const side of [-1, 1]) {
    addBox(side * 2.976, 0.55, 0, 0.048, 1.1, 5, woodTex)
    addBox(side * 2.95, 0.99, 0, 0.12, 0.025, 5, '#997253')
  }
  for (let i = 0; i < 3; i++) {
    addBox(-2.95, 1.96, -1.2 + i * 1.24, 0.045, 1.84, 1.2, new THREE.MeshBasicMaterial({ color: '#f6fcff' }))
  }
  for (let i = 0; i < 28; i++) {
    addBox(1.13 + i * 0.068, 1.54, -2.36, 0.048, 3.05, 0.06, woodTex)
  }

  // Framed coastal landscape art on back wall
  const artTex = makeCanvasTexture(900, 560, (ctx, w, h) => {
    ctx.fillStyle = '#eee4cd'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#dc754c'
    ctx.beginPath()
    ctx.arc(600, 167, 86, 0, PI * 2)
    ctx.fill()
    for (const [idx, color] of ['#b1c5c2', '#769da4', '#3b7075', '#1d4b54'].entries()) {
      ctx.beginPath()
      ctx.moveTo(0, h)
      for (let x = 0; x <= w; x += 2) {
        ctx.lineTo(
          x,
          255 + idx * 73 + Math.sin(x / 167 + 2.1 * idx) * 65 + Math.sin(x / 75 + idx) * 14 + rand() * 5
        )
      }
      ctx.lineTo(w, h)
      ctx.fillStyle = color
      ctx.fill()
    }
  })

  addBox(-0.15, 1.64, -2.35, 1.49, 0.98, 0.056, '#514b42', 0.01, true)
  addBox(-0.15, 1.64, -2.319, 1.45, 0.94, 0.01, '#fffef6')
  addPlane(-0.15, 1.64, -2.312, 1.24, 0.76, artTex)

  // Credenza & book stack
  addBox(-0.2, 0.38, -2.05, 2.38, 0.73, 0.51, woodTex, 0.018, true)
  for (let i = 0; i < 4; i++) addBox(-1.1 + 0.6 * i, 0.394, -1.782, 0.59, 0.64, 0.023, '#e9e8df', 0.009)
  for (let i = 0; i < 5; i++) {
    addBox(
      0.52,
      0.77 + i * 0.044,
      -2,
      0.38,
      0.043,
      0.24,
      ['#325358', '#ccbea9', '#985537', '#f5f4f1', '#363e4d'][i],
      0.004
    ).rotation.y = rand() * 0.28
  }

  // Three potted plants
  for (const [px, pz, py, sc] of [
    [-1.91, -1.88, 0, 1],
    [2.28, -1.88, 0, 0.78],
    [-0.91, -2, 0.75, 0.31],
  ]) {
    addCyl(px, py + 0.22 * sc, pz, 0.246 * sc, 0.185 * sc, 0.44 * sc, '#e5dfd6')
    for (let k = 0; k < 22; k++) {
      const ang = 2.4 * k
      const rad = (0.32 + 0.47 * rand()) * sc
      const rise = (0.47 + rand() * 0.74) * sc
      const stemBase = v3(px, py + 0.36 * sc, pz)
      const leafTip = v3(px + Math.sin(ang) * rad * 0.66, py + 0.37 * sc + rise, pz + Math.cos(ang) * rad * 0.66)
      const mid = stemBase.clone().lerp(leafTip, 0.5)
      addCyl(mid.x, mid.y, mid.z, 0.005 * sc, 0.009 * sc, leafTip.distanceTo(stemBase), '#57664a')
        .quaternion.setFromUnitVectors(v3(0, 1, 0), leafTip.clone().sub(stemBase).normalize())
      const leaf = addMesh(
        new THREE.SphereGeometry(1, 10, 7),
        ['#42694d', '#536b3d', '#42604e', '#758150'][k % 4],
        leafTip.x,
        leafTip.y,
        leafTip.z
      )
      leaf.scale.set(0.089 * sc, 0.024 * sc, rad * 0.53)
      leaf.rotation.order = 'YXZ'
      leaf.rotation.y = ang
      leaf.rotation.x = (rand() - 0.7) * 1.4
    }
  }

  // Chairs and central desk
  for (const side of [-1, 1]) {
    addSoftShadow(0.72 * side, 0.014, 0, 1.38, 1.11, 0.5)
    addBox(0.744 * side, 0.401, 0, 0.51, 0.107, 0.5, '#375561', 0.05, true)
    addBox(0.922 * side, 0.698, 0, 0.11, 0.63, 0.488, '#375561', 0.054, true).rotation.z = -side * 0.09
    for (const lx of [-1, 1]) {
      for (const lz of [-1, 1]) {
        addBox(0.727 * side + lx * 0.177, 0.194, lz * 0.196, 0.029, 0.374, 0.03, '#303839', 0.007)
      }
    }
  }

  addSoftShadow(0, 0.013, 0, 2.56, 2.2, 0.32)
  addBox(0, 0.713, 0, 1.02, 0.065, 1.43, woodTex, 0.027, true)
  for (const lx of [-0.45, 0.45]) {
    for (const lz of [-0.64, 0.64]) {
      addBox(lx, 0.36, lz, 0.058, 0.705, 0.058, '#39464a')
    }
  }

  // Examiner desk props: prompt sheet, pen, digital audio recorder, coffee mug
  const scriptTex = makeCanvasTexture(420, 560, (ctx, w, h) => {
    ctx.fillStyle = '#f9faf8'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#50667b'
    ctx.fillRect(34, 44, 108, 15)
    for (let i = 0; i < 17; i++) ctx.fillRect(34, 90 + 23 * i, 340, 2)
  })
  addPlane(-0.288, 0.747, 0.224, 0.222, 0.29, scriptTex, true).rotation.z = -1.46
  addBox(-0.296, 0.753, 0.39, 0.165, 0.012, 0.01, '#254164', 0.004)
  addBox(-0.116, 0.76, 0.246, 0.06, 0.03, 0.125, '#344253', 0.008, true)
  addBox(-0.116, 0.777, 0.257, 0.043, 0.006, 0.07, '#19212b')
  addCyl(-0.113, 0.782, 0.242, 0.008, 0.008, 0.003, '#bd4e3d')
  addCyl(-0.338, 0.797, -0.395, 0.041, 0.035, 0.102, '#fbfffc')
  addCyl(-0.338, 0.849, -0.395, 0.034, 0.034, 0.002, '#5e402e')
  addSoftShadow(-0.338, 0.747, -0.4, 0.22, 0.2, 0.31)

  // Part 2 cue card, notepad, pencil, and progressively revealed handwritten keywords
  const cardTex = makeCanvasTexture(740, 480, (ctx, w, h) => {
    ctx.fillStyle = '#fcfaf0'
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = '#152e49'
    ctx.font = 'bold 26px Arial'
    ctx.fillText('Speaking    /    Part 2', 45, 67)
    ctx.fillRect(45, 91, 645, 2)
    ctx.font = 'bold 34px Arial'
    ctx.fillText('Describe a skill you learned', 45, 164)
    ctx.fillText('from another person.', 45, 207)
    ctx.font = '28px Arial'
    ;['What the skill was', 'Who taught you', 'How you learned it', 'How you use it now'].forEach(
      (bullet, idx) => ctx.fillText(`•   ${bullet}`, 54, 276 + idx * 49)
    )
  })
  const cardBack = addBox(0, 0.749, 0, 0.177, 0.003, 0.263, '#ded9ce', 0.001, true)
  const cardFace = addPlane(0, 0.751, 0, 0.176, 0.26, cardTex, true)
  cardFace.rotation.z = PI / 2

  const notePaper = addPlane(0.275, 0.7475, -0.106, 0.19, 0.237, '#fafafa', true)
  const pencilShaft = addCyl(0.3, 0.763, -0.24, 0.0045, 0.0045, 0.171, '#ef9e29')
  const pencilTip = addMesh(new THREE.ConeGeometry(0.0045, 0.02, 12), '#5a3825', 0, 0, 0)

  const keywords = candidate === 'sam' ? ['bike', 'Dad', 'park', 'alone'] : ['winter', 'brother', 'flour', 'Sunday']
  const noteLines = keywords.map((word) => {
    const tex = makeCanvasTexture(360, 68, (ctx) => {
      ctx.font = 'italic 48px Georgia'
      ctx.fillStyle = '#495267'
      ctx.fillText(word, 0, 53)
    })
    const plane = addPlane(
      0,
      0.7486,
      0,
      0.112,
      0.022,
      new THREE.MeshBasicMaterial({ map: tex, transparent: true }),
      true
    )
    plane.rotation.z = PI / 2
    return plane
  })

  const actors = await Promise.all([
    loadSpeakingActor('examiner'),
    ...(solo ? [] : [loadSpeakingActor(candidate)]),
  ])
  actors.forEach((actor) => scene.add(actor.root))

  let lastShot = ''
  let lastT = 0
  const lookTarget = v3()

  function draw(state) {
    const { t, phase, prep = 0, part, view, position, reduced } = state
    const prepSec = phase === 'prep' ? prep : part === 2 && phase !== 'question' ? 60 : 0
    const slide1 = smoothstep(prepSec, 0.15, 2.3)
    const slide2 = smoothstep(prepSec, 2.3, 4.6)
    const writing = smoothstep(prepSec, 5, 6) * (1 - smoothstep(prepSec, 56, 58))
    const lineIdx = Math.max(0, Math.min(3, Math.floor((prepSec - 7) / 12)))
    const strokeProg = clamp01((prepSec - 7 - lineIdx * 12) / 4)
    const penX = 0.211 + lineIdx * 0.034 + Math.sin(prepSec * 21) * 0.003
    const penZ = -0.021 - strokeProg * 0.103
    const lift = writing * (1 - strokeProg) * (strokeProg > 0 ? 0 : 0.85)

    const cues = {
      give: smoothstep(prepSec, 0, 0.8) * (1 - smoothstep(prepSec, 2.26, 3.15)),
      take: smoothstep(prepSec, 1.89, 2.6) * (1 - smoothstep(prepSec, 4.07, 5.18)),
      write: writing,
      x: lerp(0.283, penX, writing),
      z: lerp(-0.155, penZ, writing),
      card: -0.247 + 0.258 * slide1 + 0.229 * slide2,
    }

    for (const actor of actors) actor.update(state, cues)

    const showProps = part === 2 && !solo
    cardBack.visible = cardFace.visible = notePaper.visible = pencilShaft.visible = pencilTip.visible = showProps
    cardBack.position.x = cardFace.position.x = cues.card
    cardBack.position.z = cardFace.position.z = 0.038 + 0.103 * slide2
    notePaper.position.x = cues.card + 0.035

    const tipPos = v3(cues.x + cues.card - 0.24, 0.752 + 0.016 * lift, cues.z)
    const shaftDir = v3(0.25 * writing, 0.014 + 0.71 * writing, -0.39 * writing - 0.84 * (1 - writing)).normalize()
    pencilShaft.position.copy(tipPos).addScaledVector(shaftDir, 0.104)
    pencilShaft.quaternion.setFromUnitVectors(v3(0, 1, 0), shaftDir)
    pencilTip.position.copy(tipPos).addScaledVector(shaftDir, 0.009)
    pencilTip.quaternion.setFromUnitVectors(v3(0, -1, 0), shaftDir)

    noteLines.forEach((mesh, idx) => {
      const reveal = clamp01((prepSec - 7 - idx * 12) / 4)
      mesh.visible = notePaper.visible && reveal > 0.01
      mesh.position.set(0.211 + idx * 0.034, 0.7486, -0.021 - 0.056 * reveal)
      mesh.scale.x = reveal
      mesh.material.map.repeat.x = reveal
    })

    const w = canvas.clientWidth
    const h = canvas.clientHeight
    if (!w || !h) return
    const dpr = Math.min(1.65, window.devicePixelRatio || 1, 1280 / w)
    const targetW = Math.floor(w * dpr)
    const targetH = Math.floor(h * dpr)
    if (canvas.width !== targetW || canvas.height !== targetH) {
      renderer.setSize(targetW, targetH, false)
    }
    camera.aspect = w / h

    const sideZ = solo ? 0 : Math.min(0.58, 0.42 * camera.aspect)
    const prepShot =
      prepSec < 5
        ? 'card'
        : prepSec < 13 || (prepSec > 29 && prepSec < 37)
          ? 'pencil'
          : prepSec < 20 || prepSec > 51
            ? 'candidate'
            : 'wide'

    const shot = solo
      ? 'examiner'
      : view !== 'director'
        ? view
        : reduced
          ? 'wide'
          : phase === 'prep'
            ? prepShot
            : phase === 'question'
              ? position < 0.67
                ? 'wide'
                : position > 3.1
                  ? 'reverse'
                  : 'examiner'
              : position < 9
                ? 'candidate'
                : ['shoulder', 'wide', 'candidate', 'reverse', 'candidate'][Math.floor(position / 7) % 5]

    const presets = {
      wide: [[0.08, 1.272, Math.max(2.18, 3.7 / camera.aspect)], [0, 0.956, 0], 32],
      examiner: [[0.565, 1.211, sideZ], [-0.698, 1.112, 0], 27],
      candidate: [[-0.535, 1.225, sideZ], [0.685, 1.151, 0], 27.4],
      shoulder: [[-1.184, 1.25, 0.207], [0.58, 1.098, 0], 25.2],
      reverse: [[1.184, 1.25, 0.207], [-0.59, 1.067, 0], 25.2],
      card: [[0.537, 1.468, 0.27], [cues.card, 0.75, 0.047], 34],
      pencil: [[0.377, 1.398, -0.117], [0.25, 0.751, -0.079], 34],
    }

    const [camArr, lookArr, fov] = presets[shot] || presets.wide
    const goalPos = v3(...camArr)
    const goalLook = v3(...lookArr)
    if (!reduced) goalPos.lerp(goalLook, 0.019 * Math.sin(0.43 * t))

    const blend = lastShot !== shot || reduced ? 1 : 1 - Math.exp(-Math.abs(t - lastT) * 9)
    camera.position.lerp(goalPos, blend)
    lookTarget.lerp(goalLook, blend)
    camera.lookAt(lookTarget)
    camera.fov = fov
    camera.updateProjectionMatrix()

    lastT = t
    lastShot = shot
    renderer.render(scene, camera)
  }

  return {
    draw,
    dispose() {
      disposeSceneTree(scene)
      keyLight.shadow?.dispose?.()
      renderer.dispose()
      renderer.forceContextLoss?.()
    },
  }
}
