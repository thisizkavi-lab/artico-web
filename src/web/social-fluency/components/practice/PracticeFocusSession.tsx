import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  AdjacentLessonLink,
  PhraseRating,
  PracticePhraseItem,
  SpotSceneKey,
  SupportLang,
} from '../../types/course';
import { UI_STRINGS } from '../../lib/i18n';
import { gapForSpoken, speak, stopSpeech } from '../../lib/speech';
import {
  buildPracticeVocabSceneMap,
  PracticeItemArtwork,
  resolvePhraseSpotVisual,
} from './practiceVisuals';

export interface PracticeFocusSessionProps {
  lessonNumber: number;
  lang: SupportLang;
  sessionItems: PracticePhraseItem[];
  initialIndex?: number;
  needsWorkCount: number;
  nextLesson: AdjacentLessonLink | null;
  nextLessonHref?: string;
  allLessonsHref?: string;
  phraseRatings: Record<string, PhraseRating>;
  isPhraseSaved: (phraseId: string) => boolean;
  onRatePhrase: (phraseId: string, rating: PhraseRating | null) => void;
  onToggleSave: (phraseId: string) => void;
  onExitToPicker: () => void;
  onPracticeNeedsWork: () => void;
  onPracticed?: (lessonNumber: number) => void;
}

type AudioMode = 'idle' | 'listen' | 'shadow';

const SPEED_STORAGE_KEY = 'artico-practice-speed:v1';
const SPEED_PRESETS: readonly number[] = [0.75, 1.0, 1.25, 1.5];

function clampRate(value: number): number {
  if (!Number.isFinite(value)) return 1.0;
  return Math.round(Math.min(2.0, Math.max(0.5, value)) * 100) / 100;
}

function readInitialRate(): number {
  if (typeof window === 'undefined') return 1.0;
  try {
    const raw = window.localStorage.getItem(SPEED_STORAGE_KEY);
    if (!raw) return 1.0;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? clampRate(parsed) : 1.0;
  } catch {
    return 1.0;
  }
}

const BookmarkSvg: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 4.5h12a1.5 1.5 0 0 1 1.5 1.5v14.5L12 16l-7.5 4.5V6A1.5 1.5 0 0 1 6 4.5Z" />
  </svg>
);

const CompleteBadgeSvg: React.FC = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const LoopArrowsSvg: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M17 2.5 21 6.5l-4 4" />
    <path d="M3 11.5v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 21.5-4-4 4-4" />
    <path d="M21 12.5v1a4 4 0 0 1-4 4H3" />
  </svg>
);

const SpeedGaugeSvg: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 14l4-4" />
    <path d="M3.34 17a10 10 0 1 1 17.32 0" />
  </svg>
);

const ChevronSmallSvg: React.FC = () => (
  <svg
    className="ar-speed-chevron"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const PracticeFocusSession: React.FC<PracticeFocusSessionProps> = ({
  lessonNumber,
  lang,
  sessionItems,
  initialIndex = 0,
  needsWorkCount,
  nextLesson,
  nextLessonHref,
  allLessonsHref,
  phraseRatings,
  isPhraseSaved,
  onRatePhrase,
  onToggleSave,
  onExitToPicker,
  onPracticeNeedsWork,
  onPracticed,
}) => {
  const ui = UI_STRINGS[lang];
  const safeInitialIndex =
    initialIndex >= 0 && initialIndex < sessionItems.length ? initialIndex : 0;

  const [index, setIndex] = useState<number>(safeInitialIndex);
  const [hidden, setHidden] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [audioMode, setAudioMode] = useState<AudioMode>('idle');
  const [shadowWaitingForUser, setShadowWaitingForUser] = useState<boolean>(false);
  const [loopCount, setLoopCount] = useState<number>(0);

  const [speechRate, setSpeechRate] = useState<number>(readInitialRate);
  const speechRateRef = useRef<number>(speechRate);
  const [speedOpen, setSpeedOpen] = useState<boolean>(false);
  const [speedPlacement, setSpeedPlacement] = useState<'up' | 'down'>('up');

  const loopRunIdRef = useRef<number>(0);
  const shadowTimerRef = useRef<number | null>(null);
  const speedWrapRef = useRef<HTMLDivElement | null>(null);
  const speedTriggerRef = useRef<HTMLButtonElement | null>(null);

  const vocabSceneMap = useMemo(
    () => buildPracticeVocabSceneMap(sessionItems),
    [sessionItems]
  );

  const spotVisualById = useMemo(() => {
    const used = new Set<SpotSceneKey>();
    const map = new Map<string, { scene: SpotSceneKey; seed: number }>();
    sessionItems.forEach((it, idx) => {
      if (it.practiceKind !== 'vocab') {
        map.set(it.id, resolvePhraseSpotVisual(it, idx, lessonNumber, used));
      }
    });
    return map;
  }, [sessionItems, lessonNumber]);

  useEffect(() => {
    speechRateRef.current = speechRate;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SPEED_STORAGE_KEY, speechRate.toFixed(2));
      } catch {
        /* ignore localStorage quota errors */
      }
    }
  }, [speechRate]);

  useEffect(() => {
    if (!speedOpen || typeof window === 'undefined') return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        speedWrapRef.current &&
        e.target instanceof Node &&
        !speedWrapRef.current.contains(e.target)
      ) {
        setSpeedOpen(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSpeedOpen(false);
        speedTriggerRef.current?.focus();
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [speedOpen]);

  const stopAllAudio = useCallback(() => {
    loopRunIdRef.current += 1;
    if (shadowTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(shadowTimerRef.current);
      shadowTimerRef.current = null;
    }
    stopSpeech();
    setAudioMode('idle');
    setShadowWaitingForUser(false);
  }, []);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  useEffect(() => {
    const clamped =
      initialIndex >= 0 && initialIndex < sessionItems.length ? initialIndex : 0;
    setIndex(clamped);
    setCompleted(false);
    setSpeedOpen(false);
  }, [lessonNumber, initialIndex, sessionItems]);

  const item = sessionItems[index] ?? sessionItems[0];
  const isVocabItem = item?.practiceKind === 'vocab';
  const targetText = item
    ? isVocabItem
      ? item.vocabWord || item.en
      : item.en
    : '';
  const targetSpoken = item
    ? isVocabItem
      ? item.vocabWordSpoken || item.vocabWord || item.spokenText
      : item.spokenText
    : '';

  useEffect(() => {
    if (completed || !item || !targetSpoken) {
      return;
    }
    if (shadowTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(shadowTimerRef.current);
      shadowTimerRef.current = null;
    }
    const runId = ++loopRunIdRef.current;
    setAudioMode('listen');
    setShadowWaitingForUser(false);

    speak(targetSpoken, {
      recordingId: `practice-${item.id}`,
      speakerIndex: 0,
      rate: speechRateRef.current,
      onEnd: () => {
        if (loopRunIdRef.current === runId) {
          setAudioMode('idle');
        }
      },
    });
  }, [completed, item, targetSpoken]);

  const handleToggleListen = useCallback(() => {
    if (!item || !targetSpoken) return;
    if (audioMode === 'listen') {
      stopAllAudio();
      return;
    }
    stopAllAudio();
    const runId = ++loopRunIdRef.current;
    setAudioMode('listen');
    speak(targetSpoken, {
      recordingId: `practice-${item.id}`,
      speakerIndex: 0,
      rate: speechRateRef.current,
      onEnd: () => {
        if (loopRunIdRef.current === runId) {
          setAudioMode('idle');
        }
      },
    });
  }, [audioMode, item, stopAllAudio, targetSpoken]);

  const handleToggleShadowLoop = useCallback(() => {
    if (!item || !targetSpoken) return;
    if (audioMode === 'shadow') {
      stopAllAudio();
      return;
    }
    stopAllAudio();
    const runId = ++loopRunIdRef.current;
    setAudioMode('shadow');
    setLoopCount(1);

    const runCycle = () => {
      if (loopRunIdRef.current !== runId) return;
      setShadowWaitingForUser(false);
      const activeRate = speechRateRef.current;
      speak(targetSpoken, {
        recordingId: `practice-${item.id}`,
        speakerIndex: 0,
        rate: activeRate,
        onEnd: () => {
          if (loopRunIdRef.current !== runId) return;
          setShadowWaitingForUser(true);
          const waitMs = gapForSpoken(targetSpoken, speechRateRef.current);
          shadowTimerRef.current = window.setTimeout(() => {
            shadowTimerRef.current = null;
            if (loopRunIdRef.current !== runId) return;
            setLoopCount((c) => c + 1);
            runCycle();
          }, waitMs);
        },
      });
    };

    runCycle();
  }, [audioMode, item, stopAllAudio, targetSpoken]);

  const toggleSpeedPopover = () => {
    if (!speedOpen && typeof window !== 'undefined') {
      const rect = speedTriggerRef.current?.getBoundingClientRect();
      if (rect) {
        const spaceAbove = rect.top;
        const spaceBelow = window.innerHeight - rect.bottom;
        setSpeedPlacement(
          spaceBelow >= 165 || spaceBelow >= spaceAbove ? 'down' : 'up'
        );
      }
    }
    setSpeedOpen((open) => !open);
  };

  const nudgeRate = (delta: number) => {
    setSpeechRate((prev) => clampRate(prev + delta));
  };

  const handlePrev = useCallback(() => {
    if (index <= 0) return;
    stopAllAudio();
    setSpeedOpen(false);
    setIndex((prev) => Math.max(0, prev - 1));
  }, [index, stopAllAudio]);

  const handleNextOrFinish = useCallback(() => {
    stopAllAudio();
    setSpeedOpen(false);
    if (index + 1 < sessionItems.length) {
      setIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
      onPracticed?.(lessonNumber);
    }
  }, [index, lessonNumber, onPracticed, sessionItems.length, stopAllAudio]);

  const handleExit = useCallback(() => {
    stopAllAudio();
    setSpeedOpen(false);
    onExitToPicker();
  }, [onExitToPicker, stopAllAudio]);

  useEffect(() => {
    if (completed || !item) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault();
        handleToggleListen();
        return;
      }

      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        setHidden((prev) => !prev);
        return;
      }

      if (e.key === '1') {
        e.preventDefault();
        onRatePhrase(item.id, 'needs-work');
        return;
      }

      if (e.key === '2') {
        e.preventDefault();
        onRatePhrase(item.id, 'practicing');
        return;
      }

      if (e.key === '3') {
        e.preventDefault();
        onRatePhrase(item.id, 'comfortable');
        return;
      }

      if (e.key === 'ArrowLeft') {
        if (index > 0) {
          e.preventDefault();
          handlePrev();
        }
        return;
      }

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNextOrFinish();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    completed,
    handleNextOrFinish,
    handlePrev,
    handleToggleListen,
    index,
    item,
    onRatePhrase,
  ]);

  if (!item) {
    return null;
  }

  if (completed) {
    return (
      <div className="ip-session">
        <section className="ip-complete" aria-labelledby="ip-complete-heading">
          <div className="ip-complete-icon" aria-hidden="true">
            <CompleteBadgeSvg />
          </div>
          <h2 id="ip-complete-heading">{ui.comfortable}</h2>
          <p>
            {sessionItems.length} {ui.expressionsLabel}
          </p>

          <div className="ip-complete-actions">
            <button
              type="button"
              className="ip-secondary"
              disabled={needsWorkCount === 0}
              onClick={() => {
                stopAllAudio();
                onPracticeNeedsWork();
              }}
            >
              {ui.needsWork}
              {needsWorkCount > 0 ? ` (${needsWorkCount})` : ''}
            </button>
            <button type="button" className="ip-secondary" onClick={handleExit}>
              {ui.changeSelection}
            </button>
          </div>

          {nextLesson ? (
            <a
              className="ip-primary"
              href={nextLessonHref ?? `#/lesson/${nextLesson.lessonNumber}/study`}
              onClick={() => stopAllAudio()}
            >
              {ui.nextLesson} →
            </a>
          ) : (
            <a className="ip-primary" href={allLessonsHref ?? '#/courses?social'} onClick={() => stopAllAudio()}>
              {ui.allLessons} →
            </a>
          )}
        </section>
      </div>
    );
  }

  const saved = isPhraseSaved(item.id);
  const currentRating = phraseRatings[item.id];
  const progressPercent = Math.min(100, ((index + 1) / sessionItems.length) * 100);
  const speedPct = `${((speechRate - 0.5) / 1.5) * 100}%`;
  const spotInfo = spotVisualById.get(item.id) ?? {
    scene: item.scene ?? 'hello-wave',
    seed: item.seed ?? lessonNumber * 31,
  };

  return (
    <div className="ip-session prac-focus-wrap">
      <div className="ip-session-top">
        <button type="button" className="ip-text-button" onClick={handleExit}>
          ← {ui.changeSelection}
        </button>
        <span className="prac-focus-counter">
          {index + 1} / {sessionItems.length}
        </span>
      </div>

      <div className="ip-session-position" aria-hidden="true">
        <span style={{ width: `${progressPercent}%` }} />
      </div>

      {/* Single Clean Focus Card: Picture + Phrase + Essential Audio & Rating */}
      <div className="ip-focus-card ar-v3-focus-card prac-focus-card">
        <div className="prac-focus-top-row">
          <button
            type="button"
            className="prac-hide-pill"
            aria-pressed={hidden}
            onClick={() => setHidden((h) => !h)}
          >
            {hidden ? ui.showExpression : ui.hideExpression}
          </button>

          <button
            type="button"
            className={`ip-save${saved ? ' is-saved' : ''}`}
            aria-pressed={saved}
            onClick={() => onToggleSave(item.id)}
          >
            <BookmarkSvg />
            <span lang="en">{saved ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {/* Centered Picture */}
        <PracticeItemArtwork
          item={item}
          scene={spotInfo.scene}
          seed={spotInfo.seed}
          vocabScene={vocabSceneMap.get(item.id)}
          className="prac-focus-artwork"
        />

        {/* Clean Target Phrase (No redundant explanation paragraphs) */}
        <h2
          className={`ip-focus-phrase prac-focus-phrase${
            isVocabItem ? ' is-vocab-word' : ''
          }${hidden ? ' is-covered' : ''}`}
          lang={hidden ? lang : 'en'}
        >
          {hidden
            ? isVocabItem
              ? ui.sayWordFromMemory
              : ui.sayFromMemory
            : targetText}
        </h2>

        {/* Essential Audio Controls */}
        <div className="ip-session-audio ar-practice-controls prac-audio-row">
          <button type="button" className="ip-listen" onClick={handleToggleListen}>
            {audioMode === 'listen' ? `■ ${ui.stopAudio}` : `▶ ${ui.listen}`}
          </button>

          <button
            type="button"
            className={`ip-secondary ar-loop-btn${
              audioMode === 'shadow' ? ' is-active' : ''
            }`}
            aria-pressed={audioMode === 'shadow'}
            onClick={handleToggleShadowLoop}
          >
            {audioMode === 'shadow' ? (
              <span>■ {ui.stopLoop}</span>
            ) : (
              <>
                <LoopArrowsSvg />
                <span>{ui.shadowLoop}</span>
              </>
            )}
          </button>

          <div className="ar-speed-control" ref={speedWrapRef}>
            <button
              ref={speedTriggerRef}
              type="button"
              className={`ip-secondary ar-speed-trigger${speedOpen ? ' is-open' : ''}${
                speechRate !== 1 ? ' is-custom' : ''
              }`}
              aria-expanded={speedOpen}
              aria-haspopup="dialog"
              aria-label={`${ui.speedLabel}: ${speechRate.toFixed(2)}×`}
              onClick={toggleSpeedPopover}
            >
              <SpeedGaugeSvg />
              <span className="ar-speed-value">{speechRate.toFixed(2)}×</span>
              <ChevronSmallSvg />
            </button>

            {speedOpen && (
              <div
                className={`ar-speed-popover is-pop-${speedPlacement}`}
                role="dialog"
                aria-label={ui.speedLabel}
              >
                <div className="ar-speed-head">
                  <span className="ar-speed-title">{ui.speedLabel}</span>
                  <strong className="ar-speed-readout">
                    {speechRate.toFixed(2)}×
                  </strong>
                  <button
                    type="button"
                    className="ar-speed-reset"
                    disabled={speechRate === 1}
                    onClick={() => setSpeechRate(1.0)}
                  >
                    {ui.resetSpeed}
                  </button>
                </div>

                <div className="ar-speed-slider-row">
                  <button
                    type="button"
                    className="ar-speed-step"
                    aria-label="Decrease speed by 0.01"
                    disabled={speechRate <= 0.5}
                    onClick={() => nudgeRate(-0.01)}
                  >
                    &minus;
                  </button>
                  <input
                    type="range"
                    className="ar-speed-range"
                    min={0.5}
                    max={2.0}
                    step={0.01}
                    value={speechRate}
                    aria-label={ui.speedLabel}
                    style={{ '--speed-pct': speedPct } as React.CSSProperties}
                    onChange={(e) => setSpeechRate(clampRate(Number(e.target.value)))}
                  />
                  <button
                    type="button"
                    className="ar-speed-step"
                    aria-label="Increase speed by 0.01"
                    disabled={speechRate >= 2.0}
                    onClick={() => nudgeRate(0.01)}
                  >
                    +
                  </button>
                </div>

                <div className="ar-speed-presets">
                  {SPEED_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`ar-speed-chip${
                        Math.abs(speechRate - preset) < 0.001 ? ' is-selected' : ''
                      }`}
                      onClick={() => setSpeechRate(preset)}
                    >
                      {preset.toFixed(2)}×
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {audioMode === 'shadow' && (
          <p className="ip-repeat-count ar-loop-status" role="status" aria-live="polite">
            {shadowWaitingForUser ? `🎤 ${ui.shadowYourTurn}...` : `🔊 ${ui.listen}...`}{' '}
            <span className="ar-loop-count">×{loopCount}</span>
          </p>
        )}

        {/* Compact Self-Rating Pills Inside the Same Clean Card */}
        <div className="prac-rating-bar" role="group" aria-label={ui.rateHowItFelt}>
          <button
            type="button"
            className="prac-rate-pill is-needs-work"
            aria-pressed={currentRating === 'needs-work'}
            onClick={() =>
              onRatePhrase(
                item.id,
                currentRating === 'needs-work' ? null : 'needs-work'
              )
            }
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.needsWork}</span>
          </button>

          <button
            type="button"
            className="prac-rate-pill is-practicing"
            aria-pressed={currentRating === 'practicing'}
            onClick={() =>
              onRatePhrase(
                item.id,
                currentRating === 'practicing' ? null : 'practicing'
              )
            }
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.practicing}</span>
          </button>

          <button
            type="button"
            className="prac-rate-pill is-comfortable"
            aria-pressed={currentRating === 'comfortable'}
            onClick={() =>
              onRatePhrase(
                item.id,
                currentRating === 'comfortable' ? null : 'comfortable'
              )
            }
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.comfortable}</span>
          </button>
        </div>
      </div>

      <div className="ip-session-nav prac-session-nav">
        <button
          type="button"
          className="ip-secondary"
          disabled={index === 0}
          onClick={handlePrev}
        >
          ← {ui.prevCard}
        </button>

        <button type="button" className="ip-primary" onClick={handleNextOrFinish}>
          {ui.nextCard} →
        </button>
      </div>
    </div>
  );
};
