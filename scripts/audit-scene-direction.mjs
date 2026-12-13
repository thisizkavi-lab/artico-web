import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' });
try {
  const { isTextMessageScene, remoteSceneMedium } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/sceneMedium.ts');
  const { SCENE_DIRECTIONS, sceneActorCue, sceneWardrobe } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/sceneDirection.ts');
  const { CHAPTER_SCENES_116_TO_145 } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes116To145.ts');
  const { CHAPTER_SCENES_101_TO_115 } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes101To115.ts');
  const { CHAPTER_SCENES_86_TO_100 } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes86To100.ts');
  const { CHAPTER_SCENES_71_TO_85 } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes71To85.ts');
  const { CHAPTER_SCENES_57_TO_70 } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes57To70.ts');
  const { CHAPTER_SCENES_47_TO_56 } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes47To56.ts');
  const { CHAPTER_SCENES_01_TO_46 } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/chapterScenes01To46.ts');
  const { CAST_SPECS, castForScene } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/castRegistry.ts');
  const { resolveBackdropTheme } = await server.ssrLoadModule('/src/web/social-fluency/components/study/StageCharacters.tsx');
  const { resolveStageDirectorPlan, populateEnvironment3D } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/environments3d.ts');
  const THREE = await server.ssrLoadModule('three');
  const entries = [], seen = new Set();
  for (let lesson = 1; lesson <= 145; lesson++) {
    const data = JSON.parse(readFileSync(new URL('../public/social-fluency/lessons/lesson-' + lesson + '.json', import.meta.url), 'utf8'));
    for (const block of data.sections.flatMap(s => s.blocks || []).filter(b => b.kind === 'conversation' && b.mode !== 'email-thread')) {
      const direction = SCENE_DIRECTIONS[block.id];
      const actors = Array.from(new Map(block.turns.map(t => [t.who, t])).values());
      const names = actors.map(t => t.who);
      if (direction) {
        seen.add(block.id);
        assert.deepEqual(Object.keys(direction.turns).sort(), block.turns.map(t => t.id).sort(), block.id + ' turn coverage');
        assert.ok(direction.facts && direction.pending.length, block.id);
        for (const [turn, cues] of Object.entries(direction.turns)) {
          for (const [who, cue] of Object.entries(cues)) {
            assert.ok(names.includes(who), block.id + ': unknown actor ' + who);
            for (const [key, value] of Object.entries(cue)) assert.ok(Number.isFinite(value) && (key === 'pitch' || key === 'roll' ? Math.abs(value) <= .6 : value >= 0 && value <= 1));
            const {focus,...resolved}=sceneActorCue(block.id, block.id + ':' + turn, who);
            assert.deepEqual(resolved, cue);
            if(focus)assert.equal(typeof focus,'string');
          }
        }
        const roles = castForScene(actors);
        for (const [who, wardrobe] of Object.entries(direction.wardrobe || {})) {
          assert.ok(names.includes(who) && CAST_SPECS[wardrobe], block.id);
          assert.equal(CAST_SPECS[roles[names.indexOf(who)]].rig, CAST_SPECS[wardrobe].rig);
        }
      }
      entries.push({
        lesson, id: block.id, title: block.title?.en || block.title, setting: block.setting?.en || block.setting,
        actors: actors.map(t => ({who:t.who, avatar:t.avatar, side:t.side})),
        dialogue: block.turns.map(t => ({id:t.id, who:t.who, en:t.en})),
        environmentBlueprint: CHAPTER_SCENES_01_TO_46[block.id] || CHAPTER_SCENES_47_TO_56[block.id] || CHAPTER_SCENES_57_TO_70[block.id] || CHAPTER_SCENES_71_TO_85[block.id] || CHAPTER_SCENES_86_TO_100[block.id] || CHAPTER_SCENES_101_TO_115[block.id] || CHAPTER_SCENES_116_TO_145[block.id] || null,
        medium: isTextMessageScene(block.id) ? 'text-message' : (remoteSceneMedium(block.id) || 'spoken'),
        direction: direction || null,
        status: direction ? 'authored-needs-visual-review' : 'needs-scene-direction',
      });
    }
  }
  assert.equal(entries.length, 289);
  assert.equal(seen.size, Object.keys(SCENE_DIRECTIONS).length);
  assert.equal(seen.size, entries.length, 'every spoken conversation must have individually authored directions');
  assert.ok(entries.every(e=>e.environmentBlueprint), 'every spoken scene must have an explicit staging blueprint');
  assert.equal(sceneWardrobe('l8-conv-2', 'Rohan'), 'sam');
  assert.equal(sceneWardrobe('l8-conv-2', 'Jake'), 'ben');
  assert.equal(sceneWardrobe('l50-conv-1', 'Minho'), 'sam');
  assert.equal(sceneWardrobe('l21-conv-2', 'Mei'), 'sara');
  assert.ok(sceneActorCue('l8-conv-2','l8-conv-2:l8-c2-t3','Jake').pitch > sceneActorCue('l8-conv-2','l8-conv-2:l8-c2-t1','Jake').pitch);
  // Check actual dedicated set geometry for every newly authored set.
  const expectedSets = {"l47-conv-1":"pub","l47-conv-2":"pub","l48-conv-1":"home-goods","l49-conv-1":"deli","l49-conv-2":"checkout","l50-conv-1":"fitting-room","l50-conv-2":"shoe-store","l51-conv-1":"clothing-return","l51-conv-2":"parcel-counter","l52-conv-1":"hair-salon","l52-conv-2":"hair-salon","l53-conv-1":"market-stall","l54-conv-1":"bank","l56-conv-1":"apartment-tour","l56-conv-2":"leasing"};
  Object.assign(expectedSets,{"l57-conv-1":"leasing","l57-conv-2":"move-in","l58-conv-2":"maintenance-kitchen","l59-conv-2":"maintenance-kitchen","l60-conv-2":"building-lobby","l61-conv-1":"subway-platform","l61-conv-2":"subway-platform","l62-conv-1":"car-pickup","l62-conv-2":"car-ride","l63-conv-1":"gas-station","l64-conv-1":"airport-checkin","l64-conv-2":"plane-row","l65-conv-1":"border-booth","l65-conv-2":"rental-counter","l66-conv-1":"hotel-desk","l67-conv-1":"airport-gate","l67-conv-2":"baggage-desk","l68-conv-1":"pharmacy","l68-conv-2":"pharmacy","l70-conv-1":"exam-room","l70-conv-2":"exam-room"});
  Object.assign(expectedSets,{"l71-conv-1":"clinic-reception","l72-conv-1":"document-desk","l72-conv-2":"document-desk","l76-conv-1":"parking-lot","l77-conv-2":"storm-apartment","l78-conv-1":"faculty-office","l78-conv-2":"lecture-hall","l79-conv-1":"lecture-hall","l79-conv-2":"seminar-room","l80-conv-1":"lecture-hall","l80-conv-2":"library-table","l81-conv-1":"faculty-office","l81-conv-2":"faculty-office","l82-conv-1":"lecture-hall","l82-conv-2":"faculty-office","l85-conv-1":"interview-room"});
  Object.assign(expectedSets,{"l87-conv-1":"standup-board","l88-conv-2":"faculty-office","l89-conv-1":"standup-board","l89-conv-2":"standup-board","l91-conv-1":"cafe-pickup","l92-conv-2":"faculty-office","l95-conv-2":"standup-board","l96-conv-1":"presentation-room","l96-conv-2":"presentation-room","l99-conv-1":"faculty-office","l99-conv-2":"faculty-office","l100-conv-2":"faculty-office"});
  Object.assign(expectedSets,{"l105-conv-1":"restaurant-street","l105-conv-2":"changing-street","l108-conv-2":"compost-kitchen","l110-conv-1":"car-ride","l110-conv-2":"bookstore-street","l112-conv-1":"phone-cafe","l113-conv-2":"phone-cafe","l114-conv-1":"photo-patio","l115-conv-2":"phone-lounge"});
  Object.assign(expectedSets,{"l116-conv-1":"matcha-counter","l117-conv-1":"sandwich-tip-counter","l117-conv-2":"grocery-kitchen","l118-conv-1":"backyard-patio","l119-conv-1":"secondhand-living-room","l119-conv-2":"market-stall","l120-conv-2":"riverfront-park","l121-conv-2":"iced-coffee-table","l124-conv-1":"packed-trip-room","l125-conv-2":"tea-kitchen","l126-conv-1":"iced-coffee-table","l129-conv-2":"moving-kitchen","l132-conv-1":"iced-coffee-table","l132-conv-2":"iced-coffee-table","l133-conv-2":"stapler-breakroom","l134-conv-2":"iced-coffee-table","l135-conv-1":"ramen-counter","l136-conv-2":"backyard-patio","l137-conv-2":"move-in","l138-conv-2":"subway-entrance","l140-conv-1":"camera-cafe","l141-conv-1":"precall-office","l141-conv-2":"summit-lobby","l143-conv-1":"paint-sample-street","l143-conv-2":"paint-test-room","l144-conv-1":"rainy-office-lobby","l145-conv-2":"standup-board"});
  Object.assign(expectedSets,{'l118-conv-2':'walking-park','l125-conv-1':'walking-park','l135-conv-2':'walking-park'});
  for (const [id,kind] of Object.entries(expectedSets)) {
    const item=entries.find(e=>e.id===id);
    const left=item.actors.filter(a=>a.side==='left'), right=item.actors.filter(a=>a.side==='right');
    const plan=resolveStageDirectorPlan(resolveBackdropTheme(undefined,item.title,item.setting),item.title,item.setting,left.length,right.length,left[0]?.who,right[0]?.who,id);
    const scene=new THREE.Scene(), env=populateEnvironment3D(scene,plan);
    assert.equal(plan.setKind,kind,id);
    assert.ok(env.getObjectByName('set-'+kind),id);
    for(const turn of item.dialogue)for(const actor of item.actors){
      const cue=sceneActorCue(id, id+':'+turn.id, actor.who);
      if(cue?.focus)assert.ok(env.getObjectByName(cue.focus),id+': missing gaze object '+cue.focus);
    }
    if(kind==='walking-park'){
      assert.ok(env.getObjectByName('walking-scenery'),id);
      assert.equal(plan.leftSlots[0].poseKind,'standing-walk',id);
      assert.equal(plan.rightSlots[0].poseKind,'standing-walk',id);
    }
    if(kind==='hair-salon') assert.ok(env.getObjectByName('salon-chair'),id);
    if(kind==='apartment-tour') assert.ok(env.getObjectByName('in-unit-washer'),id);
    if(kind==='deli') assert.ok(env.getObjectByName('sliced-turkey'),id);
    if(kind==='pub') assert.ok(env.getObjectByName('beer-tap'),id);
    if(kind==='car-ride'){
      assert.ok(env.getObjectByName('moving-roadside')||env.getObjectByName('front-car-roadside'),id);
      assert.equal(plan.leftSlots[0].rotY,plan.rightSlots[0].rotY);
      assert.ok(env.getObjectByName('driver-grip-L')&&env.getObjectByName('driver-grip-R'),id);
      if(id==='l110-conv-1'){
        assert.equal(plan.leftSlots[0].z,plan.rightSlots[0].z,'same front row');
        assert.equal(plan.leftSlots[0].rotY,0);
        assert.ok(env.getObjectByName('front-row-floor'));
      }else assert.ok(plan.leftSlots[0].x<plan.rightSlots[0].x,'rideshare rear passenger');
    }
    if(kind==='plane-row'){
      assert.ok(env.getObjectByName('overhead-bin'),id);
      assert.ok(env.getObjectByName('aircraft-cabin-floor')&&env.getObjectByName('seat-floor-support'),id);
    }
    if(kind==='exam-room'){
      assert.ok(env.getObjectByName('exam-table'),id);
      assert.equal(!!env.getObjectByName('ankle-film'),id==='l70-conv-2','radiograph only after imaging');
    }
    if(kind==='baggage-desk')assert.ok(!env.getObjectByName('checked-suitcase'),id);
    if(kind==='move-in'){
      assert.equal(!!env.getObjectByName('wifi-router'),id==='l57-conv-2','router belongs only in its installation scene');
      if(id==='l57-conv-2')assert.ok(env.getObjectByName('router-cable')&&!env.getObjectByName('router-cable').visible,id);
      else assert.ok(env.getObjectByName('coffee-table'),id);
    }
    if(kind==='subway-platform')assert.ok(env.getObjectByName('platform-safety-strip'),id);
    if(kind==='clinic-reception')assert.ok(env.getObjectByName('insurance-card-reader'),id);
    if(kind==='presentation-room')assert.ok(env.getObjectByName('may-spike'),id);
    if(kind==='compost-kitchen')assert.ok(env.getObjectByName('green-compost-bin'),id);
    const requiredObjects = {'matcha-counter':['iced-matcha'],'sandwich-tip-counter':['tip-tablet-pivot','twenty-dollar-sandwich'],'grocery-kitchen':['small-chip-packet'],'secondhand-living-room':['secondhand-coffee-table','pasta-maker'],'riverfront-park':['river'],'packed-trip-room':['packed-weekend-bag'],'stapler-breakroom':['sakura-stapler'],'ramen-counter':['ramen-bowl'],'camera-cafe':['vintage-camera'],'summit-lobby':['sign-302'],'paint-sample-street':['paint-sample-can'],'paint-test-room':['neon-lime-test-patch','sage-green-sample'],'rainy-office-lobby':['broken-umbrella']};
    for(const name of requiredObjects[kind]||[]) assert.ok(env.getObjectByName(name),id+': '+name);
    if(kind==='changing-street')assert.ok(env.getObjectByName('closed-storefront'),id);
    if(kind==='bookstore-street')assert.ok(env.getObjectByName('display-book'),id);
    if(kind==='phone-cafe'||kind==='photo-patio'||kind==='phone-lounge')assert.ok(env.getObjectByName('phone'),id);
    if(kind==='cafe-pickup')assert.equal(env.getObjectByName('delivered-panini').visible,false,id);
    if(kind==='matcha-counter'||kind==='sandwich-tip-counter'){
      const solid=env.getObjectByName('counter-solid');
      env.updateMatrixWorld(true);
      const bounds=new THREE.Box3().setFromObject(solid);
      for(const slot of [...plan.leftSlots,...plan.rightSlots]){
        assert.ok(slot.x<bounds.min.x-.20||slot.x>bounds.max.x+.20,id+': body clears counter');
      }
    }
    if(id==='l72-conv-1')assert.ok(env.getObjectByName('sign-4'),id);
    if(id==='l82-conv-1')assert.ok(env.getObjectByName('blue-book') && env.getObjectByName('scantron'),id);
  }
  for(const item of entries.filter(e=>e.medium==='phone'||e.medium==='video')){
    const l=item.actors.filter(a=>a.side==='left'),r=item.actors.filter(a=>a.side==='right');
    const plan=resolveStageDirectorPlan(resolveBackdropTheme(undefined,item.title,item.setting),item.title,item.setting,l.length,r.length,l[0]?.who,r[0]?.who,item.id);
    assert.equal(plan.blocking,'split-call',item.id);
    const group=populateEnvironment3D(new THREE.Scene(),plan);
    assert.ok(group.getObjectByName('remote-'+item.medium),item.id);
    if(item.medium==='video')assert.ok(group.getObjectByName('video-call-laptop'),item.id);
    if(item.id==='l59-conv-1')assert.ok(group.getObjectByName('turnable-shut-off-valve')&&group.getObjectByName('leak-puddle'));
    if(item.id==='l75-conv-1')assert.ok(group.getObjectByName('found-earbuds-case'));
  }
  const bakery = entries.find(e => e.id === 'l8-conv-2');
  const plan = resolveStageDirectorPlan(resolveBackdropTheme(undefined,bakery.title,bakery.setting),bakery.title,bakery.setting,1,1,'Jake','Rohan',bakery.id);
  const scene = new THREE.Scene();
  const env = populateEnvironment3D(scene, plan);
  assert.ok(env.getObjectByName('bakery-bread-display'), 'bakery must actually render bread display');
  assert.ok(CHAPTER_SCENES_01_TO_46['l8-conv-1'].props.icedLatte);
  mkdirSync('reports/scene-direction', {recursive:true});
  writeFileSync('reports/scene-direction/inventory.json', JSON.stringify({spokenScenes:entries.length, authored:seen.size, awaitingDirection:entries.length-seen.size, entries},null,2));
  console.log('Scene inventory: ' + entries.length + ' spoken scenes; ' + seen.size + ' authored; ' + (entries.length-seen.size) + ' awaiting scene direction; visual approval remains separate.');
} finally {
  await server.close();
}
