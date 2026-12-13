import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ appType: 'custom', server: { middlewareMode: true, hmr: false }, logLevel: 'error' });
try {
  const { isTextMessageScene } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/sceneMedium.ts');
  const { SCENE_DIRECTIONS, sceneActorCue, sceneWardrobe } = await server.ssrLoadModule('/src/web/social-fluency/components/study/stage3d/sceneDirection.ts');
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
            assert.deepEqual(sceneActorCue(block.id, block.id + ':' + turn, who), cue);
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
        environmentBlueprint: CHAPTER_SCENES_01_TO_46[block.id] || CHAPTER_SCENES_47_TO_56[block.id] || null,
        medium: isTextMessageScene(block.id) ? 'text-message' : 'spoken',
        direction: direction || null,
        status: direction ? 'authored-needs-visual-review' : 'needs-scene-direction',
      });
    }
  }
  assert.equal(entries.length, 289);
  assert.equal(seen.size, Object.keys(SCENE_DIRECTIONS).length);
  assert.equal(sceneWardrobe('l8-conv-2', 'Rohan'), 'sam');
  assert.equal(sceneWardrobe('l8-conv-2', 'Jake'), 'ben');
  assert.ok(sceneActorCue('l8-conv-2','l8-conv-2:l8-c2-t3','Jake').pitch > sceneActorCue('l8-conv-2','l8-conv-2:l8-c2-t1','Jake').pitch);
  // Check actual dedicated set geometry for every newly authored set.
  const expectedSets = {"l47-conv-1":"pub","l47-conv-2":"pub","l48-conv-1":"home-goods","l49-conv-1":"deli","l49-conv-2":"checkout","l50-conv-1":"fitting-room","l50-conv-2":"shoe-store","l51-conv-1":"clothing-return","l51-conv-2":"parcel-counter","l52-conv-1":"hair-salon","l52-conv-2":"hair-salon","l53-conv-1":"market-stall","l54-conv-1":"bank","l56-conv-1":"apartment-tour","l56-conv-2":"leasing"};
  for (const [id,kind] of Object.entries(expectedSets)) {
    const item=entries.find(e=>e.id===id);
    const left=item.actors.filter(a=>a.side==='left'), right=item.actors.filter(a=>a.side==='right');
    const plan=resolveStageDirectorPlan(resolveBackdropTheme(undefined,item.title,item.setting),item.title,item.setting,left.length,right.length,left[0]?.who,right[0]?.who,id);
    const scene=new THREE.Scene(), env=populateEnvironment3D(scene,plan);
    assert.equal(plan.setKind,kind,id);
    assert.ok(env.getObjectByName('set-'+kind),id);
    if(kind==='hair-salon') assert.ok(env.getObjectByName('salon-chair'),id);
    if(kind==='apartment-tour') assert.ok(env.getObjectByName('in-unit-washer'),id);
    if(kind==='deli') assert.ok(env.getObjectByName('sliced-turkey'),id);
    if(kind==='pub') assert.ok(env.getObjectByName('beer-tap'),id);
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
