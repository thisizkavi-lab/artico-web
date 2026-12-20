import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'vite';

// Parse VP8 / VP8L / VP8X WebP dimensions directly from file header bytes.
function readWebpDimensions(filePath) {
  const buf = readFileSync(filePath);
  assert.equal(buf.toString('ascii', 0, 4), 'RIFF', `${filePath} missing RIFF header`);
  assert.equal(buf.toString('ascii', 8, 12), 'WEBP', `${filePath} missing WEBP signature`);
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    const width = 1 + buf.readUIntLE(24, 3);
    const height = 1 + buf.readUIntLE(27, 3);
    return { width, height };
  }
  if (chunk === 'VP8L') {
    const b0 = buf[21], b1 = buf[22], b2 = buf[23], b3 = buf[24];
    const width = 1 + (((b1 & 0x3f) << 8) | b0);
    const height = 1 + (((b3 & 0x0f) << 10) | (b2 << 2) | ((b1 & 0xc0) >> 6));
    return { width, height };
  }
  if (chunk === 'VP8 ') {
    const width = buf.readUInt16LE(26) & 0x3fff;
    const height = buf.readUInt16LE(28) & 0x3fff;
    return { width, height };
  }
  throw new Error(`Unsupported WebP chunk ${chunk} in ${filePath}`);
}

test('drawn-stage atlases and neural MMS_FA timing tracks exist and match local audio recordings', () => {
  const expectedAtlases = [
    'ted-lift', 'ted-cafe', 'ted-nook', 'ted-office', 'ted-seminar', 'ted-ramen', 'ted-street',
    'ted-park', 'ted-park-runclub', 'ted-lobby', 'ted-breakroom', 'ted-hallway', 'ted-party', 'ted-grocery',
    'ted-apartment', 'ted-kitchen', 'ted-diner', 'ted-gym', 'ted-venue',
    'ted-store', 'ted-clinic', 'ted-transit', 'ted-salon', 'ted-desk-lobby', 'ted-campus', 'ted-bookstore', 'ted-patio',
    'ted-pair', 'ted-emma', 'ted-emma-box', 'ted-sakura', 'ted-sakura-extra', 'ted-sakura-coffee',
    'ted-sakura-seat', 'ted-emma-seat', 'ted-jisoo', 'ted-wei',
    'ted-sam-seat', 'ted-raju-seat', 'ted-hannah-seat', 'ted-kenji-seat',
    'ted-hannah-stand', 'ted-kenji-stand', 'ted-raju-stand', 'ted-sam-stand',
    'ted-asha-stand', 'ted-asha-seat', 'ted-wei-stand',
    'ted-jake-stand', 'ted-jake-seat', 'ted-sabina-stand', 'ted-sabina-seat',
    'ted-minho-stand', 'ted-momo-stand', 'ted-rohan-stand', 'ted-rohan-seat',
    'ted-jisoo-stand', 'ted-shopper-stand', 'ted-mei-stand',
    'ted-minho-seat', 'ted-momo-seat', 'ted-mei-seat', 'ted-sara-stand', 'ted-luke-stand',
    'ted-staff-stand', 'ted-agent-stand', 'ted-clinician-stand', 'ted-senior-seat',
    'ted-props', 'ted-work-props',
  ];
  for (const name of expectedAtlases) {
    const fileUrl = new URL(`../public/ink-stage/${name}.webp`, import.meta.url);
    assert.ok(existsSync(fileUrl), `missing public/ink-stage/${name}.webp`);
    assert.ok(statSync(fileUrl).size > 20_000, `${name}.webp unexpectedly small`);
    const dims = readWebpDimensions(fileUrl);
    assert.ok(dims.width >= 2600 && dims.height >= 1500, `${name}.webp must be 2x Retina (>=2600x1500), got ${dims.width}x${dims.height}`);
  }

  const audioIndexUrl = new URL('../public/audio/artico-course/v1/index.json', import.meta.url);
  const audioIndex = existsSync(audioIndexUrl)
    ? JSON.parse(readFileSync(audioIndexUrl, 'utf8'))
    : null;

  const expectedBlocks = [
    // Complete Unit I (Lessons 1–15: all 30/30 spoken scenes!)
    'l1-conv-1', 'l1-conv-2', 'l2-conv-1', 'l2-conv-2',
    'l3-conv-1', 'l3-conv-2', 'l4-conv-1', 'l4-conv-2',
    'l5-conv-1', 'l5-conv-2', 'l6-conv-1', 'l6-conv-2',
    'l7-conv-1', 'l7-conv-2', 'l8-conv-1', 'l8-conv-2',
    'l9-conv-1', 'l9-conv-2', 'l10-conv-1', 'l10-conv-2',
    'l11-conv-1', 'l11-conv-2', 'l12-conv-1', 'l12-conv-2',
    'l13-conv-1', 'l13-conv-2', 'l14-conv-1', 'l14-conv-2',
    'l15-conv-1', 'l15-conv-2',
    // Extended Batch/POC scenes across Units II–IX
    'l35-conv-1', 'l79-conv-2', 'l80-conv-2', 'l102-conv-2',
    'l111-conv-2', 'l112-conv-1', 'l113-conv-2', 'l123-conv-1',
    'l126-conv-1', 'l134-conv-2', 'l135-conv-1', 'l144-conv-2', 'l145-conv-1', 'l145-conv-2',
  ];
  for (const blockId of expectedBlocks) {
    const timingUrl = new URL(`../public/ink-stage/timings/${blockId}.json`, import.meta.url);
    assert.ok(existsSync(timingUrl), `missing public/ink-stage/timings/${blockId}.json`);
    const pack = JSON.parse(readFileSync(timingUrl, 'utf8'));
    const turnIds = Object.keys(pack.turns ?? {});
    assert.equal(turnIds.length, 4, `${blockId} should have 4 aligned turns`);
    for (const turnId of turnIds) {
      const tr = pack.turns[turnId];
      assert.ok(tr.durationSec > 0.6, `${turnId} invalid durationSec`);
      assert.ok(tr.voiceStartSec >= 0 && tr.voiceEndSec > tr.voiceStartSec, `${turnId} invalid voice bounds`);
      assert.ok(tr.voiceEndSec <= tr.durationSec + 0.05, `${turnId} voiceEnd exceeds duration`);
      assert.ok(Array.isArray(tr.track24fps) && tr.track24fps.length >= 5, `${turnId} missing track24fps`);
      for (let i = 1; i < tr.track24fps.length; i++) {
        assert.ok(tr.track24fps[i].t >= tr.track24fps[i - 1].t, `${turnId} non-monotonic track24fps`);
      }
      if (audioIndex?.items?.[turnId]?.file) {
        const mp3Url = new URL(`../public/audio/artico-course/v1/${audioIndex.items[turnId].file}`, import.meta.url);
        assert.ok(existsSync(mp3Url), `missing MP3 for ${turnId}`);
      }
    }
  }
});

test('drawn-stage routing, cast uniqueness, cel coordinates, exposure sheets, and canvas rendering hold across desktop and phone', async () => {
  globalThis.Path2D = class Path2D {
    constructor(d = '') { this.d = d; }
  };

  const vite = await createServer({
    appType: 'custom',
    server: { middlewareMode: true, hmr: false },
    logLevel: 'error',
  });

  try {
    const dir = await vite.ssrLoadModule('/src/web/social-fluency/components/study/ink/direction.ts');
    const celsMod = await vite.ssrLoadModule('/src/web/social-fluency/components/study/ink/cels.ts');
    const stageMod = await vite.ssrLoadModule('/src/web/social-fluency/components/study/ink/stage.ts');

    // 1. Strict opt-in route gating: ?stage=drawn and ?stage=drawn-seated only activate supported scenes.
    assert.equal(dir.resolveInkStaging('l1-conv-1', null), null);
    assert.equal(dir.resolveInkStaging('l1-conv-1', 'drawn'), 'l1-conv-1');
    assert.equal(dir.resolveInkStaging('l1-conv-2', 'drawn'), 'l1-conv-2');
    assert.equal(dir.resolveInkStaging('l1-conv-2', 'drawn-seated'), 'l1-conv-2:seated');
    assert.equal(dir.resolveInkStaging('l1-conv-1', 'drawn-seated'), 'l1-conv-1');
    assert.equal(dir.resolveInkStaging('l111-conv-2', 'drawn'), 'l111-conv-2');
    assert.equal(dir.resolveInkStaging('l144-conv-2', 'drawn'), 'l144-conv-2');
    assert.equal(dir.resolveInkStaging('l9-conv-2', 'drawn'), 'l9-conv-2');
    assert.equal(dir.resolveInkStaging('l126-conv-1', 'drawn'), 'l126-conv-1');
    assert.equal(dir.resolveInkStaging('l145-conv-1', 'drawn'), 'l145-conv-1');
    assert.equal(dir.resolveInkStaging('l145-conv-2', 'drawn'), 'l145-conv-2');
    assert.equal(dir.resolveInkStaging('l134-conv-2', 'drawn'), 'l134-conv-2');
    assert.equal(dir.resolveInkStaging('l35-conv-1', 'drawn'), 'l35-conv-1');
    assert.equal(dir.resolveInkStaging('l3-conv-1', 'drawn'), 'l3-conv-1');
    assert.equal(dir.resolveInkStaging('l3-conv-2', 'drawn'), 'l3-conv-2');
    assert.equal(dir.resolveInkStaging('l14-conv-2', 'drawn'), 'l14-conv-2');
    assert.equal(dir.resolveInkStaging('l79-conv-2', 'drawn'), 'l79-conv-2');
    assert.equal(dir.resolveInkStaging('l102-conv-2', 'drawn'), 'l102-conv-2');
    assert.equal(dir.resolveInkStaging('l135-conv-1', 'drawn'), 'l135-conv-1');
    // Distinct bespoke rooms for zero-shortcut POC & Wave 1 scenes
    assert.equal(dir.STAGINGS['l2-conv-1'].room, 'park');
    assert.equal(dir.STAGINGS['l2-conv-2'].room, 'park');
    assert.deepEqual(dir.STAGINGS['l2-conv-2'].cast, ['sam', 'raju', 'maya']);
    assert.equal(dir.STAGINGS['l11-conv-1'].room, 'lobby_rain');
    assert.equal(dir.STAGINGS['l12-conv-1'].room, 'party');
    assert.equal(dir.STAGINGS['l12-conv-2'].room, 'hallway');
    assert.equal(dir.STAGINGS['l14-conv-1'].room, 'breakroom');
    assert.equal(dir.STAGINGS['l4-conv-2'].room, 'street_evening');
    assert.equal(dir.STAGINGS['l5-conv-1'].room, 'cafe_mixed');
    assert.equal(dir.STAGINGS['l5-conv-2'].room, 'lobby');
    assert.equal(dir.STAGINGS['l15-conv-1'].room, 'lobby');
    assert.equal(dir.STAGINGS['l15-conv-2'].room, 'lunch');
    assert.equal(dir.STAGINGS['l6-conv-1'].room, 'breakroom');
    assert.equal(dir.STAGINGS['l6-conv-2'].room, 'street');
    assert.equal(dir.STAGINGS['l7-conv-1'].room, 'hallway');
    assert.equal(dir.STAGINGS['l7-conv-2'].room, 'street_evening');
    assert.equal(dir.STAGINGS['l8-conv-1'].room, 'desk_right');
    assert.equal(dir.STAGINGS['l8-conv-2'].room, 'cafe');
    assert.equal(dir.STAGINGS['l9-conv-1'].room, 'market');
    assert.equal(dir.STAGINGS['l10-conv-1'].room, 'street');
    assert.equal(dir.STAGINGS['l10-conv-2'].room, 'street_evening');
    // Verify 100% COURSE COVERAGE: EVERY SINGLE spoken Lesson 1..145 conversation (282/282 incl. phone & video split calls)
    // resolves under ?stage=drawn, while ALL 7 text-message scenes & 1 email block (l74-conv-1) remain untouched!
    const nonSpokenAll = new Set([
      'l41-conv-2', 'l48-conv-2', 'l66-conv-2', 'l74-conv-1', 'l74-conv-2',
      'l94-conv-1', 'l94-conv-2', 'l98-conv-1',
    ]);
    let spokenCount = 0;
    for (let l = 1; l <= 145; l++) {
      for (const c of [1, 2]) {
        const bid = `l${l}-conv-${c}`;
        if (nonSpokenAll.has(bid)) {
          assert.equal(dir.resolveInkStaging(bid, 'drawn'), null, `Text/email scene ${bid} must remain untouched`);
          assert.equal(dir.resolveInkStaging(bid, 'drawn-seated'), null);
        } else {
          assert.equal(dir.resolveInkStaging(bid, 'drawn'), bid, `Course scene ${bid} must resolve under ?stage=drawn`);
          spokenCount++;
        }
      }
    }
    assert.equal(spokenCount, 282, 'All 282 spoken conversations across Lessons 1..145 must resolve under ?stage=drawn');
    assert.equal(dir.STAGINGS['l18-conv-2'].room, 'phone_split');
    assert.equal(dir.STAGINGS['l34-conv-2'].room, 'phone_split');
    assert.equal(dir.STAGINGS['l90-conv-2'].room, 'desk_right');
    assert.equal(dir.STAGINGS['l108-conv-1'].room, 'phone_split');
    assert.equal(dir.STAGINGS['l45-conv-1'].room, 'bistro_server_l');
    assert.equal(dir.STAGINGS['l52-conv-1'].room, 'salon_mixed_l');
    assert.equal(dir.STAGINGS['l64-conv-1'].room, 'transit');
    assert.equal(dir.STAGINGS['l68-conv-1'].room, 'clinic');
    assert.equal(dir.STAGINGS['l54-conv-2'].room, 'phone_split');
    assert.equal(dir.STAGINGS['l71-conv-2'].room, 'video_split');
    assert.equal(dir.STAGINGS['l78-conv-1'].room, 'campus_seat');
    assert.equal(dir.STAGINGS['l87-conv-1'].room, 'office_stand');
    assert.equal(dir.STAGINGS['l110-conv-2'].room, 'bookstore');
    assert.equal(dir.STAGINGS['l114-conv-1'].room, 'patio_table');
    assert.equal(dir.STAGINGS['l144-conv-1'].room, 'lobby_rain');
    assert.equal(dir.STAGINGS['l3-conv-2'].room, 'street');
    assert.equal(dir.STAGINGS['l14-conv-2'].room, 'desk');
    assert.equal(dir.STAGINGS['l20-conv-1'].room, 'apartment');
    assert.equal(dir.STAGINGS['l29-conv-1'].room, 'kitchen');
    assert.equal(dir.STAGINGS['l21-conv-2'].room, 'diner');
    assert.equal(dir.STAGINGS['l36-conv-1'].room, 'gym');
    assert.equal(dir.STAGINGS['l38-conv-1'].room, 'venue');
    assert.equal(dir.STAGINGS['l79-conv-2'].room, 'seminar');
    assert.equal(dir.STAGINGS['l135-conv-1'].room, 'ramen');

    // 2. Verify distinct cast identities (no duplicate-Emma collision in l9-conv-2 or l126-conv-1).
    assert.deepEqual(dir.STAGINGS['l9-conv-2'].cast, ['jisoo', 'emma']);
    assert.deepEqual(dir.STAGINGS['l126-conv-1'].cast, ['emma', 'wei']);
    for (const [id, spec] of Object.entries(dir.STAGINGS)) {
      assert.notEqual(spec.cast[0], spec.cast[1], `${id} has duplicate cast identity`);
    }

    // 3. Validate every Cel box against actual WebP pixel dimensions.
    const atlasSizes = {};
    for (const cel of Object.values(celsMod.cels)) {
      if (!atlasSizes[cel.atlas]) {
        const fileUrl = new URL(`../public/ink-stage/${cel.atlas}.webp`, import.meta.url);
        atlasSizes[cel.atlas] = readWebpDimensions(fileUrl);
      }
      const { width, height } = atlasSizes[cel.atlas];
      const r = height / 768;
      const logicalW = Math.round(width / r);
      const [a, b, origin, top, sole] = cel.box;
      assert.ok(a >= 0 && a < b && b <= logicalW, `cel box x [${a},${b}] out of bounds for ${cel.atlas} (${logicalW})`);
      assert.ok(origin >= a && origin <= b, `cel origin ${origin} outside [${a},${b}]`);
      assert.ok(top >= 0 && top < sole && sole <= 768, `cel box y [${top},${sole}] out of bounds for ${cel.atlas} (768)`);
      assert.ok((sole - top) * r >= 1100, `2x source character height must be >=1100px for crisp Retina near shots`);
    }

    // Verify Wei cels preserve eyeglasses safety flag and Raju cels preserve beard safety flag.
    for (const pose of ['wei_listen', 'wei_wraps', 'wei_good_news', 'wei_appreciate']) {
      assert.equal(celsMod.cels[pose].glasses, true, `${pose} must enforce glasses-safe eye patches`);
    }
    for (const pose of ['raju_seat_listen', 'raju_seat_search', 'raju_seat_snap', 'raju_seat_explain']) {
      assert.equal(celsMod.cels[pose].beard, true, `${pose} must enforce beard-safe mouth patches`);
    }

    // 4. Story-critical acting beats & silent readability checks.
    // l111-conv-2: Sakura hesitates after "sci-fi show", softens, then shrugs sheepishly.
    assert.equal(dir.evaluateStaging('l111-conv-2', 1, 2.0).right, 'hesitate');
    assert.equal(dir.evaluateStaging('l111-conv-2', 1, 2.5).left, 'ask');
    assert.equal(dir.evaluateStaging('l111-conv-2', 2, 1.0).right, 'soften');
    assert.equal(dir.evaluateStaging('l111-conv-2', 2, 2.8).right, 'sheepish');

    // l144-conv-2: Emma lifts cup in Turn 2, sets it back on saucer in Turn 3, Sakura reaches and lifts cup in Turn 4.
    const l144T2 = dir.evaluateStaging('l144-conv-2', 2, 1.8);
    assert.equal(l144T2.cupLeftHeld, true);
    assert.equal(l144T2.cupRightHeld, false);
    const l144T3Set = dir.evaluateStaging('l144-conv-2', 3, 2.2);
    assert.equal(l144T3Set.cupLeftHeld, false);
    assert.equal(dir.evaluateStaging('l144-conv-2', 3, 4.1).right, 'sakura_reach');
    const l144T4 = dir.evaluateStaging('l144-conv-2', 4, 0.8);
    assert.equal(l144T4.cupRightHeld, true);

    // l9-conv-2: Grocery bag bump + water ripple -> planted floor bag -> Turn 3 simultaneous false-start overlap.
    const l9Bump = dir.evaluateStaging('l9-conv-2', 1, 0.7);
    assert.equal(l9Bump.left, 'jisoo_bag_bump');
    assert.equal(l9Bump.bagPlanted, false);
    assert.equal(l9Bump.glassBumped, true);
    const l9SetDown = dir.evaluateStaging('l9-conv-2', 1, 1.6);
    assert.equal(l9SetDown.left, 'jisoo_apologize');
    assert.equal(l9SetDown.bagPlanted, true);
    assert.equal(l9SetDown.glassBumped, false);
    assert.equal(dir.evaluateStaging('l9-conv-2', 4, 0).bagPlanted, true, 'jumping directly to Turn 4 preserves planted grocery bag');
    const l9Overlap = dir.evaluateStaging('l9-conv-2', 3, 1.15);
    assert.equal(l9Overlap.left, 'jisoo_yield');
    assert.equal(l9Overlap.right, 'emma_seat_left_reassure');
    assert.equal(l9Overlap.listenerViseme, 'EH');

    // l126-conv-1: Wei discrete "under wraps" -> "good news" -> grateful "appreciate you".
    assert.equal(dir.evaluateStaging('l126-conv-1', 2, 1.1).right, 'wei_wraps');
    assert.equal(dir.evaluateStaging('l126-conv-1', 2, 2.9).right, 'wei_good_news');
    assert.equal(dir.evaluateStaging('l126-conv-1', 4, 0.7).right, 'wei_appreciate');

    // l145-conv-1 & l145-conv-2: Raju word-search -> Sam light-bulb snap -> Raju warm confirmation.
    assert.equal(dir.evaluateStaging('l145-conv-1', 2, 1.5).right, 'raju_seat_search');
    assert.equal(dir.evaluateStaging('l145-conv-1', 3, 0.8).left, 'sam_seat_realize');
    assert.equal(dir.evaluateStaging('l145-conv-1', 4, 0.8).right, 'raju_seat_snap');
    assert.equal(dir.evaluateStaging('l145-conv-2', 2, 1.0).right, 'raju_seat_search');
    assert.equal(dir.evaluateStaging('l145-conv-2', 3, 1.2).left, 'sam_seat_realize');
    assert.equal(dir.evaluateStaging('l145-conv-2', 3, 3.8).left, 'sam_seat_reassure');

    // Verify key visual-continuity & turn-by-turn handoff fixes across Units I-V
    assert.ok(dir.STAGINGS['l5-conv-1'].props?.includes('cafe_chairs_outlet'), 'l5-conv-1 must render reserved chair, open end chair, and wall outlet');
    assert.equal(dir.evaluateStaging('l5-conv-1', 1, 0.5).right, 'wei_stand_ask', 'l5-conv-1 T1 Wei stands asking for open chair');
    assert.equal(dir.evaluateStaging('l5-conv-1', 3, 2.0).right, 'wei_good_news', 'l5-conv-1 T3 Wei sits down in open end chair');
    assert.equal(dir.evaluateStaging('l5-conv-1', 4, 0.5).right, 'wei_appreciate', 'l5-conv-1 T4 Wei remains seated with charger plugged in');
    assert.equal(dir.evaluateStaging('l5-conv-2', 1, 0.5).right, 'wei_stand_boxes_hold', 'l5-conv-2 T1 Wei holds 2 stacked boxes');
    assert.equal(dir.evaluateStaging('l5-conv-2', 3, 0.5).left, 'emma_stand_box_hold', 'l5-conv-2 T3 Emma holds top cardboard box');
    assert.equal(dir.evaluateStaging('l5-conv-2', 3, 2.0).left, 'emma_stand_box_door', 'l5-conv-2 T3b Emma cradles box and offers to get the door');
    assert.equal(dir.evaluateStaging('l5-conv-2', 4, 0.5).left, 'emma_stand_box_door', 'l5-conv-2 T4 Emma keeps holding top box');
    assert.equal(dir.STAGINGS['l16-conv-1'].room, 'video_split', 'l16-conv-1 WFH call must use video_split');
    assert.ok(!dir.STAGINGS['l61-conv-2'].atlases.includes('ted-shopper-stand'), 'l61-conv-2 subway rider must not carry supermarket basket/glove');
    assert.equal(dir.STAGINGS['l70-conv-1'].room, 'clinic_mixed', 'l70-conv-1 twisted ankle patient must be seated in clinic_mixed');
    assert.deepEqual(dir.STAGINGS['l73-conv-2'].splitCall?.right.weakSignalTurns, [1, 2], 'l73-conv-2 weak signal clears on T3-T4');
    assert.equal(dir.STAGINGS['l80-conv-2'].room, 'campus_seat', 'l80-conv-2 library study review must use campus_seat');
    assert.equal(dir.STAGINGS['l95-conv-1'].splitCall?.screenShareFromTurn, 2, 'l95-conv-1 Zoom screen share starts on T2');
    assert.ok(dir.STAGINGS['l96-conv-2'].props?.includes('q2_qa_slides_screen'), 'l96-conv-2 Q&A must switch back from Overview to Q4 Retention on T3');
    assert.ok(dir.STAGINGS['l143-conv-2'].props?.includes('neon_lime_wall_patch'), 'l143-conv-2 must render neon lime paint wall patch');

    // 5. Exercise 24fps sampling + full canvas paint() across all stagings on desktop & mobile viewports.
    const mockArt = {};
    for (const [name, dims] of Object.entries(atlasSizes)) {
      mockArt[name] = { width: dims.width, height: dims.height };
    }
    for (const spec of Object.values(dir.STAGINGS)) {
      for (const name of spec.atlases) {
        if (!mockArt[name]) {
          const dims = readWebpDimensions(new URL(`../public/ink-stage/${name}.webp`, import.meta.url));
          mockArt[name] = { width: dims.width, height: dims.height };
        }
      }
    }

    let drawImageCount = 0;
    const mockGrad = { addColorStop() {} };
    const ctx = {
      save() {}, restore() {}, translate() {}, scale() {}, rotate() {}, setTransform() {},
      beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {},
      arc() {}, ellipse() {}, rect() {}, roundRect() {}, fillRect() {},
      fill() {}, stroke() {}, clip() {},
      drawImage() { drawImageCount++; },
      createRadialGradient() { return mockGrad; },
    };

    for (const [stagingId, spec] of Object.entries(dir.STAGINGS)) {
      if (spec.room === 'phone_split' || spec.room === 'video_split') {
        assert.ok(spec.splitCall, `${stagingId} split-screen call must define explicit splitCall config`);
        assert.ok(spec.atlases.includes(spec.splitCall.left.bg), `${stagingId} missing left splitCall bg ${spec.splitCall.left.bg}`);
        assert.ok(spec.atlases.includes(spec.splitCall.right.bg), `${stagingId} missing right splitCall bg ${spec.splitCall.right.bg}`);
        if (spec.room === 'phone_split' && (spec.splitCall.left.surface !== 'none' || spec.splitCall.right.surface !== 'none')) {
          assert.ok(spec.atlases.includes('ted-call-props'), `${stagingId} phone_split must include ted-call-props atlas`);
        }
      }
      const pack = JSON.parse(
        readFileSync(new URL(`../public/ink-stage/timings/${spec.blockId}.json`, import.meta.url), 'utf8')
      );
      const turnEntries = Object.entries(pack.turns);
      for (let idx = 0; idx < turnEntries.length; idx++) {
        const [, track] = turnEntries[idx];
        const turnNum = idx + 1;
        // Mouth must always close when paused.
        assert.equal(dir.mouthAt(track, (track.voiceStartSec + track.voiceEndSec) * 0.5, false), 'sil');
        for (const reduced of [false, true]) {
          for (let t = 0; t <= track.durationSec; t += 0.25) {
            const beat = dir.evaluateStaging(stagingId, turnNum, t, reduced);
            assert.ok(celsMod.cels[beat.left], `unknown left pose ${beat.left} in ${stagingId}`);
            if (beat.mid) assert.ok(celsMod.cels[beat.mid], `unknown mid pose ${beat.mid} in ${stagingId}`);
            assert.ok(celsMod.cels[beat.right], `unknown right pose ${beat.right} in ${stagingId}`);
            const m = dir.mouthAt(track, t, true);
            for (const [vw, vh] of [[960, 540], [358, 420]]) {
              const layout = stageMod.paint(ctx, mockArt, vw, vh, spec.room, beat, idx % 2 === 0, m, beat.listenerViseme ?? 'sil', 1, 110, Math.floor(t * 8) % 3, m, spec.splitCall, turnNum, undefined, spec.props, spec.mood);
              assert.ok(layout.left > 4 && layout.left < 96, `${stagingId} left head off-screen (${layout.left}%) at ${vw}x${vh}`);
              assert.ok(layout.right > 4 && layout.right < 96, `${stagingId} right head off-screen (${layout.right}%) at ${vw}x${vh}`);
              assert.ok(layout.left < layout.right, `${stagingId} actors crossed sides at ${vw}x${vh}`);
              if (beat.mid) {
                assert.ok(layout.mid > layout.left && layout.mid < layout.right, `${stagingId} mid actor out of order at ${vw}x${vh}`);
              }
            }
          }
        }
      }
    }
    assert.ok(drawImageCount > 1000, 'canvas paint loop should issue drawImage calls');
  } finally {
    await vite.close();
  }
});
