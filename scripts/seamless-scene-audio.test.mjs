import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from 'vite';

const vite = await createServer({
  root: new URL('..', import.meta.url).pathname,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

test.after(async () => {
  await vite.close();
});

function makeSyntheticTone(sr, leadSilenceSec, voiceSec, trailSilenceSec, freq = 220, amp = 0.45) {
  const lead = Math.round(sr * leadSilenceSec);
  const voice = Math.round(sr * voiceSec);
  const trail = Math.round(sr * trailSilenceSec);
  const out = new Float32Array(lead + voice + trail);
  for (let i = 0; i < voice; i++) {
    out[lead + i] = Math.sin((2 * Math.PI * freq * i) / sr) * amp;
  }
  return out;
}

test('detectSpeechBounds trims leading encoder silence and trailing digital zero while preserving natural breath pads', async () => {
  const mod = await vite.ssrLoadModule('/src/web/social-fluency/lib/seamlessSceneAudio.ts');
  const sr = 24000;
  // 80ms lead silence + 500ms voice + 150ms trail digital silence
  const pcm = makeSyntheticTone(sr, 0.08, 0.5, 0.15);
  const bounds = mod.detectSpeechBounds(pcm, sr);

  // Should trim at least 40ms of the 80ms lead while preserving ~25ms pre-pad
  assert.ok(bounds.trimStartSec >= 0.045 && bounds.trimStartSec <= 0.065, `unexpected trimStartSec=${bounds.trimStartSec}`);
  // Should preserve ~55ms post-pad after 0.58s voice end (0.635s) and strip trailing dead zero
  assert.ok(bounds.trimEndSec >= 0.625 && bounds.trimEndSec <= 0.655, `unexpected trimEndSec=${bounds.trimEndSec}`);
});

test('computeNaturalTurnGapSec adapts naturally to questions and quick replies', async () => {
  const mod = await vite.ssrLoadModule('/src/web/social-fluency/lib/seamlessSceneAudio.ts');
  const quickReplyAfterQ = mod.computeNaturalTurnGapSec('Is it cool if I plug my charger in here?', 'Yeah, go for it!');
  const quickReplyAfterStmt = mod.computeNaturalTurnGapSec('That end chair is open though!', 'Awesome, thanks!');
  const normalAfterQ = mod.computeNaturalTurnGapSec('Hey, is anyone sitting here?', "Sorry, someone's actually sitting there. That end chair is open though!");
  const normalExchange = mod.computeNaturalTurnGapSec('Good morning, Maya.', 'Hey Wei, how is your week going so far?');

  assert.ok(quickReplyAfterStmt < normalExchange, 'short reply after statement should pick up tighter');
  assert.ok(quickReplyAfterQ < normalAfterQ, 'short reply after question should pick up tighter than long reply');
  assert.ok(normalAfterQ > normalExchange, 'question followed by full answer gets a natural thinking beat');
  assert.ok(quickReplyAfterStmt >= 0.11 && normalAfterQ <= 0.22, 'all gaps stay in human conversational range');
});

test('parsePackedSceneBundle unpacks binary length-prefixed MP3 payloads and rejects corruption', async () => {
  const mod = await vite.ssrLoadModule('/src/web/social-fluency/lib/seamlessSceneAudio.ts');
  const sliceA = new Uint8Array([0x49, 0x44, 0x33, 0x01, 0x02]);
  const sliceB = new Uint8Array([0xff, 0xfb, 0x90, 0x04, 0x05, 0x06]);
  const header = new TextEncoder().encode(
    JSON.stringify({
      turns: [
        { id: 'l5-c1-t1', byteLength: sliceA.byteLength },
        { id: 'l5-c1-t2', byteLength: sliceB.byteLength },
      ],
    }),
  );
  const packed = new Uint8Array(4 + header.byteLength + sliceA.byteLength + sliceB.byteLength);
  new DataView(packed.buffer).setUint32(0, header.byteLength, false);
  packed.set(header, 4);
  packed.set(sliceA, 4 + header.byteLength);
  packed.set(sliceB, 4 + header.byteLength + sliceA.byteLength);

  const parsed = mod.parsePackedSceneBundle(packed.buffer);
  assert.ok(parsed, 'valid packed scene bundle should parse');
  assert.deepEqual(Array.from(new Uint8Array(parsed.get('l5-c1-t1'))), Array.from(sliceA));
  assert.deepEqual(Array.from(new Uint8Array(parsed.get('l5-c1-t2'))), Array.from(sliceB));

  // Truncated payload must return null
  assert.equal(mod.parsePackedSceneBundle(packed.buffer.slice(0, packed.byteLength - 2)), null);
});

test('stitchSceneSamples creates click-free stereo master with subtle staging and sample-accurate viseme mapping', async () => {
  const mod = await vite.ssrLoadModule('/src/web/social-fluency/lib/seamlessSceneAudio.ts');
  const sr = 24000;
  const t1 = makeSyntheticTone(sr, 0.09, 0.6, 0.12, 210, 0.4);
  const t2 = makeSyntheticTone(sr, 0.08, 0.7, 0.12, 310, 0.4);
  const t3 = makeSyntheticTone(sr, 0.07, 0.4, 0.11, 220, 0.4);

  const stitched = mod.stitchSceneSamples(
    [
      { id: 'l5-c1-t1', spokenText: 'Hey, is anyone sitting here?', side: 'right', pcm: t1, sourceDurationSec: t1.length / sr },
      { id: 'l5-c1-t2', spokenText: "Sorry, someone's sitting there. That end chair is open!", side: 'left', pcm: t2, sourceDurationSec: t2.length / sr },
      { id: 'l5-c1-t3', spokenText: 'Awesome, thanks!', side: 'right', pcm: t3, sourceDurationSec: t3.length / sr },
    ],
    sr,
  );

  assert.equal(stitched.segments.length, 3);
  const [s0, s1, s2] = stitched.segments;
  assert.equal(s0.masterStartSec, 0);
  assert.ok(s1.masterStartSec > s0.masterEndSec, 'natural breath gap sits between turn 1 and turn 2');
  assert.ok(s1.masterStartSec - s0.masterEndSec >= 0.14 && s1.masterStartSec - s0.masterEndSec <= 0.22);
  assert.ok(s2.masterStartSec - s1.masterEndSec <= 0.14, 'short reply picks up crisply');

  // Verify fade-in/fade-out prevents clicks at turn boundaries
  const s1StartIdx = Math.round(s1.masterStartSec * sr);
  assert.ok(Math.abs(stitched.left[s1StartIdx]) < 0.001, 'turn 2 starts at zero amplitude (click-free)');

  // Verify subtle cinema spatial staging: left actor slightly louder in left channel, right actor in right
  const midT1 = Math.round(((s0.masterStartSec + s0.masterEndSec) * 0.5) * sr);
  const midT2 = Math.round(((s1.masterStartSec + s1.masterEndSec) * 0.5) * sr);
  let rmsT1L = 0, rmsT1R = 0, rmsT2L = 0, rmsT2R = 0;
  for (let i = -200; i < 200; i++) {
    rmsT1L += stitched.left[midT1 + i] ** 2;
    rmsT1R += stitched.right[midT1 + i] ** 2;
    rmsT2L += stitched.left[midT2 + i] ** 2;
    rmsT2R += stitched.right[midT2 + i] ** 2;
  }
  assert.ok(rmsT1R > rmsT1L, 'right-stage speaker leans gently right');
  assert.ok(rmsT2L > rmsT2R, 'left-stage speaker leans gently left');

  // Verify resolveMasterClockTurn maps master clock back to original clip time accurately
  const midHit = mod.resolveMasterClockTurn(stitched.segments, s1.masterStartSec + 0.25);
  assert.equal(midHit.turnIndex, 1);
  assert.equal(midHit.turnId, 'l5-c1-t2');
  assert.equal(midHit.activeSpeaking, true);
  assert.ok(Math.abs(midHit.sourceTimeSec - (s1.sourceTrimStartSec + 0.25)) < 1e-4);

  // During the inter-turn breath between Turn 0 and Turn 1, mouth closes cleanly on Turn 0
  const gapMid = (s0.masterEndSec + s1.masterStartSec) * 0.5;
  const gapHit = mod.resolveMasterClockTurn(stitched.segments, gapMid);
  assert.equal(gapHit.turnIndex, 0);
  assert.equal(gapHit.activeSpeaking, false);
});
