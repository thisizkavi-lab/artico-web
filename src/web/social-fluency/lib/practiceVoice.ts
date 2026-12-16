// One controller per practice card. Only the browser owns the take.
type VoiceStatus =
  | 'idle' | 'micRequest' | 'recordingVoice' | 'playingVoice'
  | 'micDenied' | 'micUnavailable' | 'recordingFailed' | 'voiceFailed';

export interface PracticeVoiceState {
  status: VoiceStatus;
  hasClip: boolean;
}

export const emptyVoice: PracticeVoiceState = { status: 'idle', hasClip: false };

function release(stream: MediaStream) {
  stream.getTracks().forEach(track => track.stop());
}

export function createPracticeVoice(
  stopNative: () => void,
  update: (state: PracticeVoiceState) => void
) {
  let status: VoiceStatus = 'idle';
  let generation = 0;
  let take: { recorder: MediaRecorder; stream: MediaStream } | undefined;
  let clip: string | undefined;
  let playback: HTMLAudioElement | undefined;
  let messageTimer: number | undefined;

  function publish(next: VoiceStatus) {
    window.clearTimeout(messageTimer);
    status = next;
    update({ status, hasClip: !!clip });
  }

  function error(message: VoiceStatus) {
    publish(message);
    messageTimer = window.setTimeout(() => publish('idle'), 3500);
  }

  function dropClip() {
    if (clip) URL.revokeObjectURL(clip);
    clip = undefined;
  }

  function endPlayback() {
    if (!playback) return;
    playback.onended = playback.onerror = null;
    playback.pause();
    playback.removeAttribute('src');
    playback = undefined;
  }

  // stop() queues the last dataavailable and stop events. Release the mic now,
  // without waiting for the encoder or losing its last chunk.
  function finish() {
    const current = take;
    if (!current) return;
    take = undefined;
    try {
      if (current.recorder.state !== 'inactive') current.recorder.stop();
    } catch {
      generation++;
      error('recordingFailed');
    } finally {
      release(current.stream);
    }
  }

  function interrupt() {
    if (status === 'idle') return;
    if (status === 'micRequest') generation++;
    endPlayback();
    // Keep the previous clip disabled until onstop replaces it.
    if (status === 'recordingVoice') return finish();
    publish('idle');
  }

  function clear() {
    // Invalidate even a pending permission prompt or an already queued onstop.
    generation++;
    endPlayback();
    finish();
    dropClip();
    publish('idle');
  }

  async function toggleRecord() {
    if (status === 'recordingVoice' || status === 'micRequest') {
      interrupt();
      return;
    }
    stopNative();
    endPlayback();
    const run = ++generation;
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      error('micUnavailable');
      return;
    }
    publish('micRequest');
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (cause) {
      if (run !== generation) return;
      const name = (cause as DOMException)?.name;
      error(name === 'NotAllowedError' || name === 'SecurityError' ? 'micDenied' : 'micUnavailable');
      return;
    }
    if (run !== generation) {
      release(stream);
      return;
    }

    try {
      // Let each browser select its supported format (including Safari's MP4).
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      recorder.ondataavailable = ({ data }) => {
        if (run === generation && data.size) chunks.push(data);
      };
      recorder.onerror = () => {
        if (run !== generation) return;
        generation++;
        finish();
        error('recordingFailed');
      };
      recorder.onstop = () => {
        if (run !== generation) return;
        if (take) {
          // The input device itself may have stopped the recording.
          take = undefined;
          release(stream);
        }
        if (!chunks.length) return error('recordingFailed');
        try {
          const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0].type });
          const next = URL.createObjectURL(blob);
          dropClip();
          clip = next;
          publish('idle');
        } catch {
          error('recordingFailed');
        }
      };
      recorder.start();
      take = { recorder, stream };
      publish('recordingVoice');
    } catch {
      generation++;
      release(stream);
      error('micUnavailable');
    }
  }

  function togglePlayback() {
    if (playback) return interrupt();
    if (!clip || status === 'recordingVoice' || status === 'micRequest') return;
    stopNative();
    try {
      const audio = new Audio(clip);
      playback = audio;
      const failed = () => {
        if (playback !== audio) return;
        endPlayback();
        error('voiceFailed');
      };
      audio.onended = () => {
        if (playback === audio) interrupt();
      };
      audio.onerror = failed;
      publish('playingVoice');
      audio.play().catch(failed);
    } catch {
      endPlayback();
      error('voiceFailed');
    }
  }

  return { toggleRecord, togglePlayback, interrupt, clear };
}
