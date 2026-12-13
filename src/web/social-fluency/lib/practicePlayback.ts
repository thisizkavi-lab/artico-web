import type { PracticePhraseItem } from '../types/course';
import { prepareRecordedSpeech, speak, type SpeakOptions } from './speech';

export function practiceRecordingText(item: PracticePhraseItem): string {
  return item.practiceKind === 'vocab'
    ? item.vocabWordSpoken || item.vocabWord || item.spokenText
    : item.spokenText;
}

export function preparePracticeRecording(item?: PracticePhraseItem) {
  if (!item || typeof document === 'undefined' || document.hidden) return;
  const release = prepareRecordedSpeech(`practice-${item.id}`, practiceRecordingText(item));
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

export function createPracticePlayback(
  recordingId: string,
  text: string,
  update: (state: PracticeAudioState) => void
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
    cancel = speak(text, {
      recordingId, replay, rate,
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
      onError: () => {
        // A blocked auto-play should simply leave Listen available to the learner.
        if (run === generation) publish({ ...idle, failed: !auto || state.mode === 'loop' });
      },
    });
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
