import type { PracticePhraseItem } from '../types/course';
import { resolveRoleVoiceGender, type VoiceGender } from '../../voicePreference';
import { adaptTextForVoice } from '../../voiceGenderText';
import { prepareRecordedSpeech, speak, type SpeakOptions } from './speech';

export function practiceRecordingText(
  item: PracticePhraseItem,
  voiceGender: VoiceGender = resolveRoleVoiceGender('you')
): string {
  const raw =
    item.practiceKind === 'vocab'
      ? item.vocabWordSpoken || item.vocabWord || item.spokenText
      : item.spokenText;
  return item.practiceKind === 'vocab'
    ? raw
    : adaptTextForVoice(item.id, voiceGender, raw);
}

export function preparePracticeRecording(item?: PracticePhraseItem) {
  if (!item || typeof document === 'undefined' || document.hidden) return;
  const voiceGender = resolveRoleVoiceGender('you');
  const release = prepareRecordedSpeech(
    `practice-${item.id}`,
    practiceRecordingText(item, voiceGender),
    voiceGender
  );
  // React cleans up the previous card's effect before starting the next one.
  // Give the incoming card a chance to take its buffered clip in this same turn.
  return () => queueMicrotask(release);
}

export interface PracticeAudioState {
  mode: 'idle' | 'listen' | 'loop';
  count: number;
  yourTurn: boolean;
  failed?: boolean;
}

export const idle: PracticeAudioState = { mode: 'idle', count: 0, yourTurn: false };

// Just a breath between repetitions. Speaking practice gets a full turn on request.
const QUICK_GAP_MS = 240;

type ExplicitClip = Pick<SpeakOptions, 'audioUrl' | 'fallbackUrl'> & { audioUrl: string };

export function createPracticePlayback(
  recordingId: string,
  text: string,
  update: (state: PracticeAudioState) => void,
  resolveClip?: () => ExplicitClip | undefined | Promise<ExplicitClip | undefined>,
) {
  const replay: NonNullable<SpeakOptions['replay']> = {};
  let state = idle;
  let rate = 1;
  let speakingPause = false;
  let cancel: (() => void) | undefined;
  let timer: number | undefined;
  let endedAt = 0;
  let spokenMs = 0;
  let generation = 0;

  function publish(next: PracticeAudioState) {
    state = next;
    update(state);
  }

  function stop() {
    generation++;
    window.clearTimeout(timer);
    timer = undefined;
    cancel?.();
    cancel = undefined;
    publish(idle);
  }

  function scheduleRepeat() {
    window.clearTimeout(timer);
    const duration = replay.element?.duration;
    const lineMs = duration && Number.isFinite(duration) ? duration * 1000 / rate : spokenMs;
    const gap = speakingPause ? Math.max(700, lineMs + 200) : QUICK_GAP_MS;
    // Changing speed or the pause during a gap must not restart the wait.
    const remaining = Math.max(0, gap - (performance.now() - endedAt));
    publish({ ...state, yourTurn: speakingPause });
    timer = window.setTimeout(() => {
      timer = undefined;
      if (state.mode === 'loop') play('loop', state.count + 1);
    }, remaining);
  }

  function play(mode: 'listen' | 'loop', count: number, auto = false) {
    if (document.hidden) return;
    const run = ++generation;
    let startedAt = performance.now();
    publish({ mode, count, yourTurn: false });
    const fail = () => {
      // A blocked auto-play should simply leave Listen available to the learner.
      if (run === generation) publish({ ...idle, failed: !auto || state.mode === 'loop' });
    };
    const begin = (clip?: ExplicitClip) => {
      if (run !== generation) return;
      if (resolveClip && !clip) return fail();
      cancel = speak(text, {
        recordingId,
        ...clip,
        voiceGender: resolveRoleVoiceGender('you'),
        replay,
        rate,
        onStart: () => {
          startedAt = performance.now();
          // A new speed may have been selected while the recording index was loading.
          if (replay.element && replay.element.playbackRate !== rate) replay.element.playbackRate = rate;
        },
        onEnd: () => {
          if (run !== generation) return;
          if (state.mode !== 'loop') {
            publish(idle);
            return;
          }
          endedAt = performance.now();
          spokenMs = endedAt - startedAt;
          scheduleRepeat();
        },
        onCancel: () => {
          if (run === generation) publish(idle);
        },
        onError: fail,
      });
    };
    if (!resolveClip) { begin(); return; }
    // The vocabulary bank may resolve a deliberately identical recording from
    // an earlier topic. Preserve user gesture with a synchronous cache hit, and
    // never substitute TTS/unrelated speech for a requested explicit clip.
    try {
      const result = resolveClip();
      if (result && 'then' in result) void result.then(begin, fail);
      else begin(result);
    } catch {
      fail();
    }

  }

  function configure(speed: number, pause: boolean) {
    rate = speed;
    speakingPause = pause;
    if (replay.element) replay.element.playbackRate = rate;
    if (timer !== undefined) scheduleRepeat();
  }

  function toggleLoop() {
    if (state.mode === 'loop') stop();
    else if (state.mode === 'listen') {
      // Count the phrase already playing, without interrupting it mid-sentence.
      publish({ ...state, mode: 'loop', count: 1 });
    } else play('loop', 1);
  }

  function toggleListen(auto = false) {
    if (state.mode === 'listen') stop();
    else {
      if (state.mode === 'loop') stop();
      play('listen', 0, auto);
    }
  }

  return { configure, toggleLoop, toggleListen, stop };
}
