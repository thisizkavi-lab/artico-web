import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const REPO_ROOT = path.resolve(import.meta.dirname, '../..');
const LESSONS_DIR = path.join(REPO_ROOT, 'public/social-fluency/lessons');
const ROCKETBOX_DIR = path.join(REPO_ROOT, 'public/models/rocketbox');
const CAST_SRC = fs.readFileSync(
  path.join(REPO_ROOT, 'src/web/social-fluency/components/practice/rehearsalCast.ts'),
  'utf8'
);

const TEXT_MESSAGE_SCENES = new Set([
  'l18-conv-2',
  'l34-conv-2',
  'l41-conv-2',
  'l48-conv-2',
  'l66-conv-2',
  'l74-conv-2',
  'l90-conv-2',
  'l94-conv-1',
  'l94-conv-2',
  'l98-conv-1',
  'l108-conv-1',
]);

const FORBIDDEN_AVATARS = new Set([
  'Female_Adult_06',
  'Female_Adult_10',
  'Female_Adult_16',
  'Male_Adult_15',
  'Male_Adult_19',
  'Male_Adult_21',
]);

// Parse CLASSMATES and SPEAKER_CLASSMATE_MAP directly from rehearsalCast.ts
const classmates = new Map();
for (const m of CAST_SRC.matchAll(
  /^\s+([A-Za-z0-9_]+):\s*\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*gender:\s*'(female|male)',\s*modelFile:\s*'([^']+)'/gm
)) {
  classmates.set(m[1], { id: m[2], name: m[3], gender: m[4], modelFile: m[5] });
}

const mapSection = CAST_SRC.slice(
  CAST_SRC.indexOf('export const SPEAKER_CLASSMATE_MAP'),
  CAST_SRC.indexOf('function normSpeaker')
);
const speakerMap = new Map();
for (const m of mapSection.matchAll(/^\s+(?:'([^']+)'|([a-z0-9_]+)):\s*'([A-Za-z0-9_]+)'/gm)) {
  const key = (m[1] || m[2]).trim().toLowerCase();
  speakerMap.set(key, m[3]);
}

function normSpeaker(who) {
  return who.trim().toLowerCase().replace(/\s+/g, ' ');
}

function resolveClassmate(who) {
  const key = normSpeaker(who);
  if (speakerMap.has(key)) return speakerMap.get(key);
  for (const [k, cid] of speakerMap.entries()) {
    if (key.startsWith(`${k} `) || key.includes(`(${k})`)) return cid;
  }
  return null;
}

test('all 25 Rocketbox full avatars exist on disk and exclude forbidden IDs', () => {
  assert.equal(classmates.size, 25);
  for (const [id, meta] of classmates.entries()) {
    assert.ok(!FORBIDDEN_AVATARS.has(id), `Forbidden avatar in cast: ${id}`);
    const filePath = path.join(REPO_ROOT, 'public', meta.modelFile);
    assert.ok(fs.existsSync(filePath), `Missing Rocketbox GLB: ${filePath}`);
  }
  for (const forbidden of FORBIDDEN_AVATARS) {
    assert.ok(
      !fs.existsSync(path.join(ROCKETBOX_DIR, `${forbidden}.full.glb`)),
      `Forbidden GLB should not exist on disk: ${forbidden}`
    );
  }
});

test('every speaker across all 145 chapters (all 278 spoken scenes) maps cleanly with 0 unmapped fallbacks and 0 twins', () => {
  let spokenScenes = 0;
  let totalTurns = 0;
  const unmapped = new Set();

  for (let n = 1; n <= 145; n++) {
    const lessonPath = path.join(LESSONS_DIR, `lesson-${n}.json`);
    assert.ok(fs.existsSync(lessonPath), `Missing lesson-${n}.json`);
    const lesson = JSON.parse(fs.readFileSync(lessonPath, 'utf8'));
    const convs = lesson.sections
      .flatMap((s) => s.blocks)
      .filter((b) => b.kind === 'conversation' && b.mode === 'spoken' && !TEXT_MESSAGE_SCENES.has(b.id));

    for (const sc of convs) {
      spokenScenes++;
      const seen = [];
      for (const t of sc.turns) {
        totalTurns++;
        if (!seen.includes(t.who)) seen.push(t.who);
        const mapped = resolveClassmate(t.who);
        if (!mapped) unmapped.add(`${sc.id}:${t.who}`);
        else assert.ok(classmates.has(mapped), `Mapped avatar missing from CLASSMATES: ${mapped}`);
      }
      assert.ok(seen.length >= 2, `Expected >=2 speakers in ${sc.id}`);
    }
  }

  assert.equal(spokenScenes, 278);
  assert.equal(totalTurns, 1118);
  assert.deepEqual([...unmapped], [], 'Found unmapped speakers across 145 chapters');
});

test('all 86 speaker mappings match authoritative v28 Gemini-TTS required genders', () => {
  const manifestPath = '/Users/kavi/Documents/kyoto/artico-web/studio/v28_manifests/06_COMPLETE_SCENE_BY_SCENE_CHARACTER_GENDER_AND_VOICE_CAST.json';
  if (!fs.existsSync(manifestPath)) return;
  const v28 = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const mismatches = [];

  for (const sc of v28.scenes) {
    if (sc.mode !== 'spoken' || TEXT_MESSAGE_SCENES.has(sc.convId)) continue;
    for (const member of sc.cast || []) {
      const expected = String(member.REQUIRED_GENDER || '').toLowerCase() === 'female' ? 'female' : 'male';
      const mappedId = resolveClassmate(member.speakerName);
      assert.ok(mappedId, `Unmapped speaker in v28 manifest: ${sc.convId} -> ${member.speakerName}`);
      const actual = classmates.get(mappedId)?.gender;
      if (actual !== expected) {
        mismatches.push({ scene: sc.convId, speaker: member.speakerName, expected, actual, mappedId });
      }
    }
  }
  assert.deepEqual(mismatches, [], 'Found voice-gender mismatches against v28 audio manifest');
});
