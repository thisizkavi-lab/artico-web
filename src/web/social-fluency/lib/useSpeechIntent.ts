import { useEffect, useRef } from 'react';
import { canWarmPronunciation, pronunciationIntent } from '../../pronunciationAudio';
import type { VoiceGender } from '../../voicePreference';
import { prepareRecordedSpeech } from './speech';

// Share one speculative request across a group of controls. Playback takes
// ownership of the element, so leaving the control cannot cut off speech.
export function useSpeechIntent() {
  const pending = useRef<{ id: string; release: () => void } | null>(null);
  useEffect(() => () => {
    pending.current?.release();
    pending.current = null;
  }, []);

  return (id: string, text?: string, voiceGender?: VoiceGender) => {
    const cacheKey = voiceGender ? `${id}__${voiceGender}` : id;
    const prepare = () => {
      if (!text || !canWarmPronunciation() || pending.current?.id === cacheKey) return;
      pending.current?.release();
      pending.current = { id: cacheKey, release: prepareRecordedSpeech(id, text, voiceGender) };
    };
    const release = () => {
      if (pending.current?.id !== cacheKey) return;
      pending.current.release();
      pending.current = null;
    };
    return { ...pronunciationIntent(prepare), onBlur: release, onPointerLeave: release };
  };
}
