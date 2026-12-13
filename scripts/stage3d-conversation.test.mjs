import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const modelIds = ['cedar', 'indigo', 'ink', 'linen', 'oat', 'rose', 'sage', 'slate']

test('the eight wardrobe variants, poses and model license ship with the site', () => {
  for (const file of [...modelIds.map(id => `${id}.glb`), 'female.json', 'male.json', 'LICENSE-ROCKETBOX.md']) {
    const url = new URL(`../public/models/studio/${file}`, import.meta.url)
    assert.ok(existsSync(url), `missing ${file}`)
    assert.ok(statSync(url).size > 100, `${file} must be non-empty`)
  }
})

for (const base of ['/', '/artico-web/']) {
  test(`cast model URLs respect the Vite base ${base}`, async () => {
    const vite = await createServer({ base, appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
    try {
      const { castModelURL } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/castRegistry.ts')
      for (const id of modelIds) {
        assert.equal(castModelURL(id), `${base}models/studio/${id}.glb`)
      }
    } finally {
      await vite.close()
    }
  })
}

test('3D situation-adaptive blocking director, personalized props, poses, and Other Half editorial visuals work cleanly', async () => {
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  try {
    const THREE = await vite.ssrLoadModule('three')
    const { CAST_SPECS, motionForPose } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/castRegistry.ts')
    const { resolveBackdropTheme } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/StageCharacters.tsx')
    const { getLiveSpeechSync } = await vite.ssrLoadModule('/src/web/social-fluency/lib/speech.ts')
    const { resolveStageDirectorPlan, populateEnvironment3D } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/environments3d.ts')
    const { buildVisemeTimeline, sampleVisemeWeights, OCULUS_VISEME_KEYS } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/lipsyncEn.ts')
    const { PhrasesInActionPlayer } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/PhrasesInActionPlayer.tsx')
    const { OhSceneArt, OhAvatar } = await vite.ssrLoadModule('/src/web/other-half/OhBookVisuals.jsx')

    // Every course identity has its own outfit and a consistent adult scale.
    assert.deepEqual(Object.values(CAST_SPECS).map(spec => spec.model).sort(), modelIds)
    for (const key of ['alex', 'sam', 'sara', 'ben', 'emma', 'leo', 'maya', 'dan']) {
      const spec = CAST_SPECS[key]
      assert.ok(spec.height >= 1.60 && spec.height <= 1.80, key)
    }
    assert.ok(CAST_SPECS.emma.height < CAST_SPECS.sara.height)
    assert.equal(CAST_SPECS.ben.glasses, true)
    assert.equal(CAST_SPECS.maya.glasses, true)

    // 1b. Venue-first backdrop resolution across edge-case Social Fluency scenes
    assert.equal(
      resolveBackdropTheme(undefined, "Loud Cafe: Catching Tonight's Street Name", 'Lunchtime at a noisy cafe. Jake tells Sabina where their dinner is tonight over the espresso machine.'),
      'cafe-interior'
    )
    assert.equal(
      resolveBackdropTheme(undefined, 'Same Cafe Table: Roommates & Family Boundaries', 'A few minutes later at the same cafe table. Rohan asks about his roommates.'),
      'cafe-interior'
    )
    assert.equal(
      resolveBackdropTheme(undefined, 'Morning Coffee Counter & Sold-Out Pivot', 'Tuesday morning at a neighborhood coffee shop.'),
      'cafe-interior'
    )
    assert.equal(
      resolveBackdropTheme(undefined, 'Friday Dinner at the Bistro: Ordering Appetizers & Entrees', 'Friday evening at a neighborhood bistro. Raju and his coworker Emma have just sat down for dinner.'),
      'evening-bistro-street'
    )
    assert.equal(
      resolveBackdropTheme(undefined, 'Late Afternoon: Emma Invites Wei to Happy Hour', "Late that same Wednesday afternoon as folks wrap up at their desks. Emma swings back by Wei's desk to invite him to happy hour on the patio."),
      'office-meeting'
    )

    // 1c. Live speech sync snapshot starts idle & viseme timeline respects leading/trailing silence padding
    const idleSync = getLiveSpeechSync()
    assert.equal(idleSync.isSpeaking, false)
    assert.equal(idleSync.progress, null)

    assert.equal(motionForPose('standing'), 'idle_breathe')
    assert.equal(motionForPose('standing-open'), 'idle_breathe')
    assert.equal(motionForPose('seated-desk'), 'sit_table_idle')
    assert.equal(motionForPose('seated-table'), 'sit_table_idle')
    assert.equal(motionForPose('seated-lounge'), 'sit_chair_idle')

    // 3. Situation-adaptive blocking: Elevator -> standing-close + insideElevator props
    const elevatorPlan = resolveStageDirectorPlan(
      'elevator-lobby',
      'Morning in the Apartment Elevator',
      'Sakura steps into the elevator and trades a quick hello with her neighbor.',
      1,
      1
    )
    assert.equal(elevatorPlan.blocking, 'standing-close')
    assert.equal(elevatorPlan.storyProps.insideElevator, true)
    const standDist = elevatorPlan.rightSlots[0].x - elevatorPlan.leftSlots[0].x
    assert.ok(standDist > 0.8 && standDist < 1.25, `expected conversational proximity ~1m, got ${standDist}`)
    assert.notEqual(
      elevatorPlan.leftSlots[0].poseKind,
      elevatorPlan.rightSlots[0].poseKind,
      'standing speakers use complementary poses rather than identical mirrored statues'
    )

    // 4. Lobby carrying boxes -> standing-close + deliveryBoxes props
    const lobbyBoxesPlan = resolveStageDirectorPlan(
      'elevator-lobby',
      'Helping a Neighbor in the Lobby',
      'Leo holds the lobby door while Maya comes in carrying boxes.',
      1,
      1
    )
    assert.equal(lobbyBoxesPlan.blocking, 'standing-close')
    assert.equal(lobbyBoxesPlan.storyProps.insideElevator, false)
    assert.equal(lobbyBoxesPlan.storyProps.deliveryBoxes, true)

    // 5. Office kitchen -> promotes to office-meeting + counter-chat (standing at coffee counter!)
    const officeKitchenPlan = resolveStageDirectorPlan(
      'home-cozy',
      'Catching Up by the Coffee Maker',
      'Late morning in the office kitchen.',
      1,
      1
    )
    assert.equal(officeKitchenPlan.envTheme, 'office-meeting')
    assert.equal(officeKitchenPlan.blocking, 'counter-chat')
    assert.equal(officeKitchenPlan.storyProps.kitchenCounter, true)

    // 6. Home kitchen stove -> counter-chat (standing at stove/cutting board, NOT sitting in living room!)
    const homeCookingPlan = resolveStageDirectorPlan(
      'home-cozy',
      'Prepping Dinner: Jumping In to Chop Veggies',
      'Evening in the apartment kitchen by the stove.',
      1,
      1
    )
    assert.equal(homeCookingPlan.blocking, 'counter-chat')
    assert.equal(homeCookingPlan.storyProps.cookingStove, true)

    // 7. Apartment doorway -> standing-close + apartmentDoorway props (NOT sitting!)
    const doorwayPlan = resolveStageDirectorPlan(
      'home-cozy',
      "Arriving at a Friend's Apartment",
      "Emma arrives at Minho's apartment door, dropping her coat.",
      1,
      1
    )
    assert.equal(doorwayPlan.blocking, 'standing-close')
    assert.equal(doorwayPlan.storyProps.apartmentDoorway, true)

    // 8. Coworker desk drop-by -> seats the actual desk owner (Rohan on right) while visitor (Jake on left) stands!
    const deskDropByPlan = resolveStageDirectorPlan(
      'office-meeting',
      'Quick Desk Check-In',
      "Jake stops by Rohan's desk with an extra iced latte.",
      1,
      1,
      'Jake',
      'Rohan'
    )
    assert.equal(deskDropByPlan.blocking, 'desk-dropby')
    assert.equal(deskDropByPlan.deskOwnerSide, 'right')
    assert.equal(deskDropByPlan.leftSlots[0].poseKind, 'standing-open')
    assert.equal(deskDropByPlan.rightSlots[0].poseKind, 'seated-desk')

    // 9. Explicit cafe table sit-down on rainy morning -> seated-table + rainyOutside
    const cafeTablePlan = resolveStageDirectorPlan(
      'cafe-interior',
      'Morning Coffee: Trading Stories with Hannah',
      'Hannah sits down across from Kenji and shares how chaotic her rainy commute was.',
      1,
      1
    )
    assert.equal(cafeTablePlan.blocking, 'seated-table')
    assert.equal(cafeTablePlan.storyProps.rainyOutside, true)

    // 10. Cafe waiting in line -> counter-chat + espressoBar (kept standing!)
    const cafeLinePlan = resolveStageDirectorPlan(
      'cafe-interior',
      'Running Into Emma at the Cafe',
      'While waiting in line for her coffee, Sakura spots her friend Emma.',
      1,
      1
    )
    assert.equal(cafeLinePlan.blocking, 'counter-chat')
    assert.equal(cafeLinePlan.storyProps.espressoBar, true)

    // 11. Explicit living-room couch -> seated-lounge
    const loungePlan = resolveStageDirectorPlan(
      'home-cozy',
      "At Jake's Watch Party",
      'Sabina arrives with snacks and sits on the living room couch.',
      1,
      1
    )
    assert.equal(loungePlan.blocking, 'seated-lounge')

    // 12. Shared park bench -> seated-bench
    const benchPlan = resolveStageDirectorPlan(
      'park-outdoors',
      'Catching Up on a Park Bench',
      'They sit on a park bench under the shade trees.',
      1,
      1
    )
    assert.equal(benchPlan.blocking, 'seated-bench')

    // 13. Park run-club water station -> standing-close + waterStation
    const triadPlan = resolveStageDirectorPlan(
      'park-outdoors',
      'After the Run: Introducing Sam to Maya',
      'Raju and Maya cool down near the water table when Sam walks up.',
      2,
      1
    )
    assert.equal(triadPlan.blocking, 'standing-close')
    assert.equal(triadPlan.storyProps.waterStation, true)
    assert.equal(triadPlan.leftSlots.length, 2)
    assert.equal(triadPlan.rightSlots.length, 1)

    // 14. Build 3D Three.js environment groups for all specialized plans cleanly
    for (const plan of [
      elevatorPlan,
      lobbyBoxesPlan,
      officeKitchenPlan,
      homeCookingPlan,
      doorwayPlan,
      deskDropByPlan,
      cafeTablePlan,
      cafeLinePlan,
      loungePlan,
      benchPlan,
      triadPlan,
    ]) {
      const scene = new THREE.Scene()
      const group = populateEnvironment3D(scene, plan)
      assert.ok(group.children.length >= 6, `expected populated 3D environment for ${plan.blocking}`)
    }

    // 15. All 18 Other Half editorial scenes & avatars render cleanly without generic desk-bust regressions
    const ohScenes = [
      'start', 'moment-1', 'moment-2', 'moment-3', 'moment-4', 'habits',
      'ch-01', 'ch-02', 'ch-04', 'ch-05', 'ch-06', 'ch-07',
      'ch-09', 'ch-10', 'ch-11', 'ch-12', 'ch-13',
    ]
    for (const sc of ohScenes) {
      const svg = renderToStaticMarkup(createElement(OhSceneArt, { scene: sc }))
      assert.ok(svg.includes('<svg') && svg.length > 800, `scene ${sc} rendered rich editorial SVG`)
    }
    for (const av of ['maya', 'you', 'jordan', 'sam', 'priya', 'alex', 'devon', 'chris', 'omar']) {
      const avSvg = renderToStaticMarkup(createElement(OhAvatar, { avatar: av }))
      assert.ok(avSvg.includes('<svg'), `avatar ${av} rendered cleanly`)
    }

    // 16. English viseme lip-sync + SSR fallback
    const tl = buildVisemeTimeline("Hey, how's it going? Pretty good, thanks!")
    assert.ok(tl.events.length >= 10)
    const weights = Object.fromEntries(OCULUS_VISEME_KEYS.map((k) => [k, 0]))
    let maxJaw = 0
    for (let u = 0.05; u <= 0.95; u += 0.05) {
      maxJaw = Math.max(maxJaw, sampleVisemeWeights(tl, u, weights))
    }
    assert.ok(maxJaw > 0.2, `expected active jaw opening during speech, got ${maxJaw}`)

    const html = renderToStaticMarkup(
      createElement(PhrasesInActionPlayer, {
        lang: 'ja',
        block: {
          kind: 'conversation',
          id: 'test-conv-1',
          title: { en: 'Morning in the Apartment Elevator', ja: '朝のマンションのエレベーターで' },
          setting: { en: 'Morning in the apartment lobby.', ja: '朝のマンションのロビーにて。' },
          turns: [
            { id: 't1', who: 'Neighbor', avatar: 'ben', speakerIndex: 0, side: 'left', en: "Hey, how's it going?", spokenText: "Hey, how's it going?" },
            { id: 't2', who: 'Sakura', avatar: 'sara', speakerIndex: 1, side: 'right', en: 'Good, thanks! How about you?', spokenText: 'Good, thanks! How about you?' },
          ],
        },
      })
    )
    assert.ok(html.includes('朝のマンションのエレベーターで'))
    assert.ok(html.includes('data-backdrop-theme="elevator-lobby"'), 'Japanese UI mode still resolves canonical English environment theme')
    assert.ok(html.includes('Neighbor') && html.includes('Sakura'))
  } finally {
    await vite.close()
  }
})

test('all 145 Social Fluency lessons open with playable dialogue and no stand-in cast, with safe 3D spacing and pooled resources for spoken scenes', async () => {
  const vite = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  try {
    const THREE = await vite.ssrLoadModule('three')
    const { resolveBackdropTheme } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/StageCharacters.tsx')
    const { CHAPTER_SCENES_01_TO_46 } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes01To46.ts')
    const { ConversationCard } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/StudyBlocks.tsx')
    const { resolveStageDirectorPlan, populateEnvironment3D } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/environments3d.ts')
    const { getPoolStats } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/geoMatPool.ts')

    const { castForScene, CAST_SPECS } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/castRegistry.ts')
    let directedScenes = 0
    const emailThreads = []
    const threeSpeakerScenes = []
    let totalMeshesBuilt = 0
    const plansById = new Map()

    for (let ch = 1; ch <= 145; ch++) {
      const lessonUrl = new URL(`../public/social-fluency/lessons/lesson-${ch}.json`, import.meta.url)
      assert.ok(existsSync(lessonUrl), `missing lesson-${ch}.json`)
      const lesson = JSON.parse(readFileSync(lessonUrl, 'utf8'))
      const convBlocks = []
      for (const sec of lesson.sections || []) {
        for (const block of sec.blocks || []) {
          if (block.kind === 'conversation') convBlocks.push(block)
        }
      }
      assert.ok(convBlocks.length >= 2, `lesson ${ch} should have at least 2 conversation blocks`)

      for (const block of convBlocks) {
        // Render the same entry point as the lesson, before any 3D imports or model downloads.
        const html = renderToStaticMarkup(createElement(ConversationCard, { lesson, block, lang: 'en' }))
        if (block.mode === 'email-thread') {
          emailThreads.push(block.id)
          assert.ok(html.includes('ar-email-thread') && !html.includes('pia-scene-world'), block.id)
          assert.ok(block.emails.length > 0, `missing messages in ${block.id}`)
          for (const email of block.emails) assert.ok(html.includes(`id="line-${email.id}"`), email.id)
          continue
        }
        if (ch <= 46) {
          directedScenes += 1
          assert.ok(CHAPTER_SCENES_01_TO_46[block.id], `missing explicit director blueprint for ${block.id}`)
        }
        assert.doesNotMatch(html, /pia-backdrop-svg|pia-fullbody-svg|<img\b/, block.id)
        assert.equal(html.match(/class="pia-dialogue-turn"/g)?.length, block.turns.length, block.id)
        assert.equal(html.match(/aria-current="true"/g)?.length, 1, block.id)
        assert.ok(html.includes('ar-play-progress'), block.id)
        assert.ok(html.includes('pia-bubble-lines') && html.includes('pia-floating-stepper'), block.id)
        for (const turn of block.turns) assert.ok(html.includes(`id="line-${turn.id}"`), turn.id)

        // Derive left/right actor counts matching PhrasesInActionPlayer
        const actorMap = new Map()
        for (const t of block.turns || []) {
          const k = `${t.speakerIndex}:${t.who}`
          if (!actorMap.has(k)) {
            actorMap.set(k, { who: t.who, side: t.side, avatar: t.avatar, speakerIndex: t.speakerIndex })
          }
        }
        const all = Array.from(actorMap.values())
        const portraits = castForScene(all).map(key => CAST_SPECS[key].portrait)
        assert.equal(new Set(portraits).size, all.length, 'duplicate actor in ' + block.id)
        if (all.length === 3) threeSpeakerScenes.push(block.id)
        for (const actor of all) assert.ok(html.includes(actor.who), `missing speaker in ${block.id}`)
        const left = all.filter((a) => a.side === 'left')
        const right = all.filter((a) => a.side === 'right')
        if (left.length === 0 && right.length >= 2) left.push(right.shift())
        else if (right.length === 0 && left.length >= 2) right.push(left.pop())

        const titleEn = typeof block.title === 'string' ? block.title : (block.title?.en || '')
        const settingEn = typeof block.setting === 'string' ? block.setting : (block.setting?.en || '')
        const backdropTheme = resolveBackdropTheme(block.scene, titleEn, settingEn)

        const plan = resolveStageDirectorPlan(
          backdropTheme,
          titleEn,
          settingEn,
          left.length,
          right.length,
          left[0]?.who || '',
          right[0]?.who || '',
          block.id
        )
        plansById.set(block.id, plan)
        assert.equal(plan.leftSlots.length, left.length, `left actor slots in ${block.id}`)
        assert.equal(plan.rightSlots.length, right.length, `right actor slots in ${block.id}`)

        // Verify pairwise horizontal actor separation >= 0.50m (and >= 0.72m for 2-actor scenes)
        const allSlots = [...plan.leftSlots, ...plan.rightSlots]
        const minRequiredDist = allSlots.length >= 3 ? 0.5 : 0.72
        for (let i = 0; i < allSlots.length; i++) {
          for (let j = i + 1; j < allSlots.length; j++) {
            const dx = allSlots[i].x - allSlots[j].x
            const dz = allSlots[i].z - allSlots[j].z
            const dist = Math.hypot(dx, dz)
            assert.ok(
              dist >= minRequiredDist,
              `scene ${block.id} (${plan.blocking}) actors ${i}&${j} too close: ${dist.toFixed(2)}m`
            )
          }
        }

        // Populate full 3D environment and verify 100% pooled geometries & materials
        const scene = new THREE.Scene()
        const envGroup = populateEnvironment3D(scene, plan)
        assert.ok(envGroup.children.length >= 5, `scene ${block.id} (${plan.envTheme}) rendered empty environment`)

        let meshCount = 0
        envGroup.traverse((obj) => {
          if (!obj.isMesh) return
          meshCount += 1
          assert.equal(
            obj.geometry?.userData?.isPooled,
            true,
            `unpooled geometry found in ${block.id} (${plan.envTheme})`
          )
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material]
          for (const m of mats) {
            assert.equal(
              m?.userData?.isPooled,
              true,
              `unpooled material found in ${block.id} (${plan.envTheme})`
            )
          }
        })
        assert.ok(meshCount >= 5, `scene ${block.id} should contain >= 5 3D meshes, got ${meshCount}`)
        totalMeshesBuilt += meshCount
      }
    }

    assert.equal(directedScenes, 92, 'expected exactly 92 directed scenes across Chapters 1-46')
    assert.equal(plansById.size, 289, 'expected 289 distinct spoken scenes across Chapters 1-145')
    assert.deepEqual(threeSpeakerScenes, ['l2-conv-2'])
    assert.deepEqual(emailThreads, ['l74-conv-1'])

    // Verify pool efficiency across all spoken environments combined
    const stats = getPoolStats()
    assert.ok(
      stats.materials <= 460,
      `material pool should stay bounded across all scenes, got ${stats.materials}`
    )
    assert.ok(
      totalMeshesBuilt / stats.materials >= 10,
      `expected >=10x material reuse across all scenes (${totalMeshesBuilt} meshes / ${stats.materials} mats)`
    )
    assert.ok(
      stats.cylinders <= 45,
      `cylinder geometry pool should stay compact across all scenes, got ${stats.cylinders}`
    )

    // Spot-check signature scene directions across Chapters 1-46
    assert.equal(plansById.get('l1-conv-1').blocking, 'standing-tight')
    assert.equal(plansById.get('l1-conv-1').storyProps.insideElevator, true)
    assert.equal(plansById.get('l5-conv-1').blocking, 'table-dropby')
    assert.equal(plansById.get('l5-conv-1').leftSlots[0].poseKind, 'seated-table')
    assert.equal(plansById.get('l5-conv-1').rightSlots[0].poseKind, 'standing-open')
    assert.equal(plansById.get('l8-conv-1').blocking, 'desk-dropby')
    assert.equal(plansById.get('l9-conv-1').envTheme, 'grocery-aisle')
    assert.equal(plansById.get('l9-conv-1').storyProps.shoppingCart, true)
    assert.equal(plansById.get('l16-conv-1').envTheme, 'split-call')
    assert.equal(plansById.get('l16-conv-1').blocking, 'split-call')
    assert.equal(plansById.get('l27-conv-1').storyProps.rescueDog, true)
    assert.equal(plansById.get('l27-conv-2').storyProps.petCat, true)
    assert.equal(plansById.get('l36-conv-1').envTheme, 'gym-weight-room')
    assert.equal(plansById.get('l36-conv-1').blocking, 'table-dropby')
    assert.equal(plansById.get('l36-conv-2').envTheme, 'rec-court')
    assert.equal(plansById.get('l37-conv-1').storyProps.watchPartyTv, true)
    assert.equal(plansById.get('l37-conv-2').storyProps.cardGameDeck, true)
    assert.equal(plansById.get('l38-conv-1').envTheme, 'concert-venue')
    assert.equal(plansById.get('l38-conv-2').envTheme, 'cinema-theater')
    assert.equal(plansById.get('l42-conv-1').blocking, 'service-counter')
    assert.equal(plansById.get('l42-conv-2').envTheme, 'drive-thru-lane')
    assert.equal(plansById.get('l43-conv-1').envTheme, 'fast-casual-counter')
    assert.equal(plansById.get('l43-conv-1').storyProps.grainBowlLine, true)
    assert.equal(plansById.get('l43-conv-2').storyProps.pickupShelf, true)
    assert.equal(plansById.get('l44-conv-1').envTheme, 'restaurant-dining')
    assert.equal(plansById.get('l44-conv-1').storyProps.hostPodium, true)
    assert.equal(plansById.get('l45-conv-1').blocking, 'table-service')
    assert.equal(plansById.get('l45-conv-1').storyProps.dinnerTableSet, true)
    assert.equal(plansById.get('l46-conv-2').blocking, 'table-service')
    assert.equal(plansById.get('l46-conv-2').storyProps.toGoBox, true)
  } finally {
    await vite.close()
  }
})

test('3D cards sleep between turns, respect the display budget, and settle after playback', async (t) => {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false }, logLevel: 'error' })
  const originalWindow = globalThis.window
  const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
  try {
    const { stage3DRenderHub } = await vite.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/renderHub.ts')
    for (const cores of [8, 2]) {
      let pending = null
      globalThis.window = {
        devicePixelRatio: 2,
        requestAnimationFrame(callback) {
          assert.equal(pending, null, 'only one render loop may run')
          pending = callback
          return 1
        },
        cancelAnimationFrame() { pending = null },
      }
      const tick = (time) => {
        const render = pending
        pending = null
        assert.ok(render, 'expected a scheduled frame')
        render(time)
      }

      Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { hardwareConcurrency: cores } })
      const hub = new stage3DRenderHub.constructor()
      let frames = 0, shadows = 0
      let moving = false, visible = true, settled
      const targetCanvas = {}
      const renderer = {
        shadowMap: {},
        getContext: () => ({ isContextLost: () => false }),
        setDrawingBufferSize() {},
        render() {
          frames++
          if (this.shadowMap.needsUpdate) shadows++
        },
      }
      t.mock.method(hub, 'ensureRenderer', () => ({ renderer }))
      const id = hub.register({
        targetCanvas, ctx2d: { drawImage() {} },
        isVisible: () => visible,
        isAnimating: () => moving,
        animate: (_, __, still) => { settled = still },
        getSize: () => ({ width: 800, height: 450 }),
        onRenderError: () => assert.fail('frame failed'),
      })
      tick(0)
      assert.equal(frames, 1)
      assert.equal(settled, true)
      assert.equal(pending, null)
      assert.equal(targetCanvas.width, cores === 2 ? 800 : 1200)
      assert.equal(hub.shadowSize, cores === 2 ? 512 : 1024)

      moving = true
      hub.markDirty(id)
      for (let i = 0; i < 120; i++) tick(1000 + i * 1000 / 120)
      assert.equal(frames - 1, cores === 2 ? 30 : 60)
      assert.ok(shadows < frames / 2 && shadows > 1)
      assert.equal(settled, false)
      moving = false
      tick(2000)
      assert.equal(settled, true)
      assert.equal(pending, null, 'settled cards must stop requesting frames')

      visible = false
      moving = true
      const before = frames
      hub.markDirty(id)
      tick(2100)
      assert.equal(frames, before)
      assert.equal(pending, null)
      visible = true
      hub.markDirty(id)
      tick(2200)
      assert.equal(frames, before + 1)
      // Sustained frame misses should engage the smaller pixel budget
      // even on a computer with many CPU cores.
      for (let i = 1; i <= 8; i++) tick(2200 + i * 50)
      assert.equal(targetCanvas.width, 800)
      hub.unregister(id)
      assert.equal(pending, null)
    }
  } finally {
    if (originalWindow === undefined) delete globalThis.window
    else globalThis.window = originalWindow
    if (originalNavigator) Object.defineProperty(globalThis, 'navigator', originalNavigator)
    else delete globalThis.navigator
    await vite.close()
  }
})
