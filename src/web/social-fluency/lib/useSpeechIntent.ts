import { useEffect, useRef } from 'react';
import { canWarmPronunciation, pronunciationIntent } from '../../pronunciationAudio';
import { prepareRecordedSpeech } from './speech';

// Share one speculative request across a group of controls. Playback takes
// ownership of the element, so leaving the control cannot cut off speech.
export function useSpeechIntent() {
  const pending = useRef<{ id: string; release: () => void } | null>(null);
  useEffect(() => () => {
    pending.current?.release();
    pending.current = null;
  }, []);

  return (id: string, text?: string) => {
    const prepare = () => {
      if (!text || !canWarmPronunciation() || pending.current?.id === id) return;
      pending.current?.release();
      pending.current = { id, release: prepareRecordedSpeech(id, text) };
    };
    const release = () => {
      if (pending.current?.id !== id) return;
      pending.current.release();
      pending.current = null;
    };
    return { ...pronunciationIntent(prepare), onBlur: release, onPointerLeave: release };
  };
}
