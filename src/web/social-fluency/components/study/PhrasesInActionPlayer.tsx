import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  AvatarKey,
  ConversationCardBlock,
  LessonData,
  SupportLang,
} from '../../types/course';
import { resolveText, UI_STRINGS } from '../../lib/i18n';
import {
  getLiveSpeechSync,
  isRecordedSpeechStarting,
  prepareRecordedSpeech,
  recordedSpeechPosition,
  speak,
  stopSpeech,
} from '../../lib/speech';
import { PlayOrSpeakerSvg, renderRichInline } from './StudyBlocks';
import {
  resolveBackdropTheme,
  StageBackdropSvg,
  StageCharacterSvg,
  type CharacterPose,
} from './StageCharacters';
import type { ActorScreenAnchor3D } from './stage3d/Stage3DWorld';
import { isArticoIOS } from '../../../iosCourseHost';
import './phrases-in-action-player.css';

const LazyStage3DWorld = React.lazy(() => import('./stage3d/Stage3DWorld'));

let cachedClientWebGL: boolean | null = null;

function detectClientWebGL(): boolean {
  if (cachedClientWebGL !== null) return cachedClientWebGL;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl =
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'));
    cachedClientWebGL = Boolean(gl);
    if (gl && 'getExtension' in gl) {
      const loseCtx = (gl as WebGLRenderingContext).getExtension(
        'WEBGL_lose_context'
      );
      loseCtx?.loseContext();
    }
    return cachedClientWebGL;
  } catch {
    cachedClientWebGL = false;
    return false;
  }
}

export interface PhrasesInActionPlayerProps {
  block: ConversationCardBlock;
  lesson?: LessonData;
  lang: SupportLang;
  highlightedLineId?: string | null;
  exampleIndex?: number;
  totalExamples?: number;
  showInActionBadge?: boolean;
}

type PlaybackStatus = 'idle' | 'playing' | 'paused' | 'completed';

interface StageActor {
  key: string;
  who: string;
  avatar?: AvatarKey;
  speakerIndex: number;
  side: 'left' | 'right';
}

const PLAY_RING_RADIUS = 20;
const PLAY_RING_CIRCUMFERENCE = 2 * Math.PI * PLAY_RING_RADIUS;

const PauseBarsSvg: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="6" y="5" width="4.2" height="14" rx="1.4" />
    <rect x="13.8" y="5" width="4.2" height="14" rx="1.4" />
  </svg>
);

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function splitSentencesForBubble(text: string): string[] {
  const parts = text
    .trim()
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

function renderSubtleHighlights(
  sentence: string,
  rawHighlights: string[] | undefined
): React.ReactNode {
  if (!sentence || !rawHighlights || rawHighlights.length === 0) {
    return sentence;
  }
  const cleaned = Array.from(
    new Set(rawHighlights.map((h) => h.trim()).filter((h) => h.length > 0))
  ).sort((a, b) => b.length - a.length);

  if (cleaned.length === 0) return sentence;

  const pattern = new RegExp(`(${cleaned.map(escapeRegExp).join('|')})`, 'gi');
  const parts = sentence.split(pattern);
  if (parts.length <= 1) return sentence;

  const lowerSet = new Set(cleaned.map((c) => c.toLowerCase()));
  return parts.map((part, idx) => {
    if (!part) return null;
    if (lowerSet.has(part.toLowerCase())) {
      return (
        <mark key={idx} className="pia-phrase-mark">
          {part}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const PhrasesInActionPlayer: React.FC<PhrasesInActionPlayerProps> = ({
  block,
  lang,
  highlightedLineId,
  exampleIndex = 0,
  totalExamples = 1,
  showInActionBadge = false,
}) => {
  const ui = UI_STRINGS[lang];
  const turns = block.turns;

  const [status, setStatus] = useState<PlaybackStatus>('idle');
  const [currentTurnIdx, setCurrentTurnIdx] = useState<number>(0);
  const [isSpeechActive, setIsSpeechActive] = useState<boolean>(false);
  const [liveTurnFrac, setLiveTurnFrac] = useState<number>(0);
  const [playProgress, setPlayProgress] = useState<number>(0);
  const [mount3DStage, setMount3DStage] = useState(false);
  const [nativeStageReady, setNativeStageReady] = useState(false);
  const [actorAnchors, setActorAnchors] = useState<
    Record<string, ActorScreenAnchor3D>
  >({});
  const sceneWorldRef = useRef<HTMLDivElement>(null);
  const use3DStage = mount3DStage && (!isArticoIOS || nativeStageReady);

  useEffect(() => {
    const scene = sceneWorldRef.current;
    if (!isArticoIOS || !scene || typeof IntersectionObserver === 'undefined') {
      setMount3DStage(detectClientWebGL());
      return;
    }

    const viewport = scene.closest('main');
    const scrollTarget = viewport ?? window;
    let nearViewport = false;
    let timer: number | undefined;
    let releasePreparedSpeech: (() => void) | undefined;
    const prepareStage = () => {
      window.clearTimeout(timer);
      if (!nearViewport) return;
      timer = window.setTimeout(() => {
        if (isRecordedSpeechStarting()) {
          prepareStage();
          return;
        }
        observer.disconnect();
        scrollTarget.removeEventListener('scroll', prepareStage);
        setMount3DStage(true);
      }, 120);
    };
    const observer = new IntersectionObserver(([entry]) => {
      const first = turns[0];
      if (entry.isIntersecting && !nearViewport && first) {
        releasePreparedSpeech = prepareRecordedSpeech(first.id, first.spokenText);
      } else if (!entry.isIntersecting && nearViewport) {
        releasePreparedSpeech?.();
        releasePreparedSpeech = undefined;
      }
      nearViewport = entry.isIntersecting;
      prepareStage();
    }, { root: viewport, rootMargin: '240px 0px' });
    observer.observe(scene);
    scrollTarget.addEventListener('scroll', prepareStage, { passive: true });
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      scrollTarget.removeEventListener('scroll', prepareStage);
      releasePreparedSpeech?.();
    };
  }, [turns]);

  const playSessionRef = useRef<number>(0);
  const advanceTimerRef = useRef<number | null>(null);
  const finishResetTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0);
  const resumeAtRef = useRef<number>(0);

  // Weighted turn progress intervals for top-right circular ring
  const turnRanges = useMemo(() => {
    const weights = turns.map((t) => {
      const words = t.spokenText.trim().split(/\s+/).filter(Boolean).length;
      return Math.max(1100, Math.round(words * 370 + 420));
    });
    const total = weights.reduce((acc, w) => acc + w, 0) || 1;
    let acc = 0;
    return weights.map((w) => {
      const start = acc / total;
      acc += w;
      const end = acc / total;
      return { start, end, durationMs: w };
    });
  }, [turns]);

  const clearTimers = useCallback(() => {
    if (typeof window === 'undefined') return;
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (finishResetTimerRef.current !== null) {
      window.clearTimeout(finishResetTimerRef.current);
      finishResetTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      playSessionRef.current += 1;
      clearTimers();
      stopSpeech();
    };
  }, [clearTimers]);

  // Reset cleanly when block changes
  useEffect(() => {
    playSessionRef.current += 1;
    clearTimers();
    stopSpeech();
    setIsSpeechActive(false);
    setLiveTurnFrac(0);
    setStatus('idle');
    setCurrentTurnIdx(0);
    resumeAtRef.current = 0;
    progressRef.current = 0;
    setPlayProgress(0);
  }, [block.id, turns.length, clearTimers]);

  // Jump stage to deep-linked highlightedLineId if triggered from a phrase shelf
  useEffect(() => {
    if (!highlightedLineId) return;
    const matchIdx = turns.findIndex((t) => t.id === highlightedLineId);
    if (matchIdx >= 0) {
      setCurrentTurnIdx(matchIdx);
    }
  }, [highlightedLineId, turns]);

  // Group characters on left & right sides of the environment
  const { leftActors, rightActors } = useMemo(() => {
    const map = new Map<string, StageActor>();
    turns.forEach((t) => {
      const k = `${t.speakerIndex}:${t.who}`;
      if (!map.has(k) && map.size < 3) {
        map.set(k, {
          key: k,
          who: t.who,
          avatar: t.avatar,
          speakerIndex: t.speakerIndex,
          side: t.side,
        });
      }
    });
    const all = Array.from(map.values());
    const left = all.filter((a) => a.side === 'left');
    const right = all.filter((a) => a.side === 'right');
    if (left.length === 0 && right.length >= 2) {
      const moved = right.shift()!;
      left.push({ ...moved, side: 'left' });
    } else if (right.length === 0 && left.length >= 2) {
      const moved = left.pop()!;
      right.push({ ...moved, side: 'right' });
    }
    return { leftActors: left, rightActors: right };
  }, [turns]);

  /**
   * The progress controls follow the audio clock after playback begins.
   * The 3D stage samples that clock separately for lip sync.
   */
  const startLiveSyncLoop = useCallback(
    (idx: number, sessionToken: number, updateGlobalRing: boolean) => {
      if (typeof window === 'undefined') return;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      const range = turnRanges[idx];
      const fallbackDurationMs = range?.durationMs ?? 1600;
      const startedAt = window.performance.now();
      let lastReportedFrac = -1;
      let lastUpdate = 0;

      const tick = (now: number) => {
        if (playSessionRef.current !== sessionToken) return;
        rafRef.current = window.requestAnimationFrame(tick);
        if (isArticoIOS && now - lastUpdate < 48) return;
        lastUpdate = now;
        const snap = getLiveSpeechSync(false);
        let frac: number;
        if (
          snap.isSpeaking &&
          typeof snap.progress === 'number' &&
          Number.isFinite(snap.progress)
        ) {
          frac = Math.min(1, Math.max(0, snap.progress));
        } else {
          frac = Math.min(0.98, (now - startedAt) / fallbackDurationMs);
        }

        if (Math.abs(frac - lastReportedFrac) >= 0.014) {
          lastReportedFrac = frac;
          setLiveTurnFrac(frac);
          if (updateGlobalRing && range) {
            const ringVal = range.start + (range.end - range.start) * frac;
            progressRef.current = ringVal;
            setPlayProgress(ringVal);
          }
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [turnRanges]
  );

  const speakSingleTurn = useCallback(
    (turnIdx: number) => {
      playSessionRef.current += 1;
      const token = playSessionRef.current;
      clearTimers();
      stopSpeech();
      setIsSpeechActive(false);
      setLiveTurnFrac(0);

      const turn = turns[turnIdx];
      if (!turn) return;

      speak(turn.spokenText, {
        recordingId: turn.id,
        speakerIndex: turn.speakerIndex,
        onStart: () => {
          if (playSessionRef.current !== token) return;
          setIsSpeechActive(true);
          startLiveSyncLoop(turnIdx, token, false);
        },
        onEnd: () => {
          if (playSessionRef.current !== token) return;
          clearTimers();
          setIsSpeechActive(false);
          setLiveTurnFrac(0);
        },
        onError: () => {
          if (playSessionRef.current !== token) return;
          clearTimers();
          setIsSpeechActive(false);
          setLiveTurnFrac(0);
        },
      });
    },
    [turns, clearTimers, startLiveSyncLoop]
  );

  // Auto-play conversation from startIdx with sound-locked ring & turn advancement
  const runFromTurn = useCallback(
    (startIdx: number, resumeAt = 0) => {
      clearTimers();
      stopSpeech();
      setIsSpeechActive(false);
      setLiveTurnFrac(0);

      if (startIdx >= turns.length) {
        setStatus('completed');
        progressRef.current = 0;
        setPlayProgress(0);
        return;
      }

      const startRange = turnRanges[startIdx];
      const baseProgress = startRange ? Math.max(0.01, startRange.start) : 0.01;
      if (startIdx === 0 || progressRef.current >= 0.98) {
        progressRef.current = baseProgress;
        setPlayProgress(baseProgress);
      }

      setCurrentTurnIdx(startIdx);
      setStatus('playing');

      const sessionToken = playSessionRef.current + 1;
      playSessionRef.current = sessionToken;
      const turn = turns[startIdx]!;

      const handleTurnFinished = () => {
        if (playSessionRef.current !== sessionToken) return;
        clearTimers();
        setIsSpeechActive(false);
        setLiveTurnFrac(0);

        const range = turnRanges[startIdx];
        if (range) {
          progressRef.current = range.end;
          setPlayProgress(range.end);
        }

        if (startIdx + 1 < turns.length) {
          advanceTimerRef.current = window.setTimeout(() => {
            if (playSessionRef.current !== sessionToken) return;
            runFromTurn(startIdx + 1);
          }, 220);
        } else {
          progressRef.current = 1;
          setPlayProgress(1);
          setStatus('completed');
          if (typeof window !== 'undefined') {
            finishResetTimerRef.current = window.setTimeout(() => {
              finishResetTimerRef.current = null;
              progressRef.current = 0;
              setPlayProgress(0);
            }, 340);
          }
        }
      };

      speak(turn.spokenText, {
        recordingId: turn.id,
        startAt: resumeAt,
        speakerIndex: turn.speakerIndex,
        onStart: () => {
          if (playSessionRef.current !== sessionToken) return;
          setIsSpeechActive(true);
          startLiveSyncLoop(startIdx, sessionToken, true);
        },
        onEnd: handleTurnFinished,
        onError: handleTurnFinished,
      });
    },
    [turns, turnRanges, clearTimers, startLiveSyncLoop]
  );

  const pausePlayback = useCallback(() => {
    const turn = turns[currentTurnIdx];
    if (advanceTimerRef.current !== null && currentTurnIdx + 1 < turns.length) {
      setCurrentTurnIdx(currentTurnIdx + 1);
      resumeAtRef.current = 0;
    } else {
      resumeAtRef.current = turn ? recordedSpeechPosition(turn.id) : 0;
    }
    playSessionRef.current += 1;
    clearTimers();
    stopSpeech();
    setIsSpeechActive(false);
    setLiveTurnFrac(0);
    setStatus('paused');
  }, [clearTimers, currentTurnIdx, turns]);

  const handleTogglePlay = useCallback(() => {
    if (status === 'playing') {
      pausePlayback();
      return;
    }
    if (status === 'paused') {
      const resumeAt = resumeAtRef.current;
      resumeAtRef.current = 0;
      runFromTurn(currentTurnIdx, resumeAt);
      return;
    }
    progressRef.current = 0.01;
    setPlayProgress(0.01);
    runFromTurn(0);
  }, [status, pausePlayback, currentTurnIdx, runFromTurn]);

  const handleStepToTurn = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= turns.length) return;
      playSessionRef.current += 1;
      clearTimers();
      stopSpeech();
      resumeAtRef.current = 0;
      setCurrentTurnIdx(targetIdx);
      const nextProgress = turnRanges[targetIdx]?.start ?? 0;
      progressRef.current = nextProgress;
      setPlayProgress(nextProgress);
      setStatus('paused');
      speakSingleTurn(targetIdx);
    },
    [turns.length, clearTimers, turnRanges, speakSingleTurn]
  );

  const handleReplayCurrentLine = useCallback(() => {
    if (status === 'playing') {
      pausePlayback();
    }
    speakSingleTurn(currentTurnIdx);
  }, [status, pausePlayback, currentTurnIdx, speakSingleTurn]);

  const handleClickActor = useCallback(
    (actorWho: string) => {
      const curTurn = turns[currentTurnIdx];
      if (curTurn?.who === actorWho) {
        handleReplayCurrentLine();
        return;
      }
      // Find next turn by clicked actor (or first turn by them) so clicking any character makes them talk
      const nextMatch = turns.findIndex(
        (t, idx) => idx > currentTurnIdx && t.who === actorWho
      );
      const targetIdx =
        nextMatch >= 0
          ? nextMatch
          : turns.findIndex((t) => t.who === actorWho);
      if (targetIdx >= 0) {
        handleStepToTurn(targetIdx);
      } else {
        handleReplayCurrentLine();
      }
    },
    [turns, currentTurnIdx, handleReplayCurrentLine, handleStepToTurn]
  );

  const handleCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    const isInteractiveChild =
      target &&
      target !== event.currentTarget &&
      (target.tagName === 'BUTTON' || target.tagName === 'A');

    if ((event.code === 'Space' || event.key === ' ') && !isInteractiveChild) {
      event.preventDefault();
      handleTogglePlay();
    } else if (
      event.key === 'ArrowRight' &&
      currentTurnIdx + 1 < turns.length
    ) {
      event.preventDefault();
      handleStepToTurn(currentTurnIdx + 1);
    } else if (event.key === 'ArrowLeft' && currentTurnIdx > 0) {
      event.preventDefault();
      handleStepToTurn(currentTurnIdx - 1);
    }
  };

  const titleText = resolveText(block.title, lang);
  const storyPartText = block.storyPart
    ? resolveText(block.storyPart, lang).trim()
    : '';
  const settingText = block.setting
    ? resolveText(block.setting, lang).trim()
    : '';
  const noteText = block.note ? resolveText(block.note, lang).trim() : '';
  const showExampleBadge = totalExamples > 1;
  const exampleVariant = (exampleIndex % 3) + 1;

  const sceneTitleEn = resolveText(block.title, 'en');
  const sceneSettingEn = block.setting
    ? resolveText(block.setting, 'en').trim()
    : '';

  const backdropTheme = useMemo(
    () => resolveBackdropTheme(block.scene, sceneTitleEn, sceneSettingEn),
    [block.scene, sceneTitleEn, sceneSettingEn]
  );

  const activeTurn = turns[currentTurnIdx] ?? turns[0]!;
  const isBubblePointingRight = activeTurn?.side === 'right';
  const activeTurnMeaning =
    lang !== 'en' && activeTurn?.meaning
      ? resolveText(activeTurn.meaning, lang)
      : '';

  const getActorPose = (actor: StageActor): CharacterPose => {
    const isCurrentSpeaker = activeTurn?.who === actor.who;
    if (!isCurrentSpeaker) return 'idle';
    const lowerEn = (activeTurn?.en ?? '').toLowerCase();
    if (
      lowerEn.includes('let me think') ||
      lowerEn.includes('hmm') ||
      lowerEn.includes('wonder') ||
      lowerEn.includes('why don')
    ) {
      return 'thinking';
    }
    return 'speaking';
  };

  const isPlaying = status === 'playing';

  const leftActors3D = useMemo(
    () =>
      leftActors.map((actor) => ({
        ...actor,
        pose: getActorPose(actor),
        isCurrentSpeaker: activeTurn?.who === actor.who,
      })),
    [leftActors, activeTurn]
  );

  const rightActors3D = useMemo(
    () =>
      rightActors.map((actor) => ({
        ...actor,
        pose: getActorPose(actor),
        isCurrentSpeaker: activeTurn?.who === actor.who,
      })),
    [rightActors, activeTurn]
  );

  // Resolve exact 3D-projected screen anchor for active speaker's chat bubble & tail
  const activeStageActor = useMemo(
    () =>
      [...leftActors, ...rightActors].find((a) => a.who === activeTurn?.who),
    [leftActors, rightActors, activeTurn]
  );

  const bubble3DStyle = useMemo<React.CSSProperties | undefined>(() => {
    if (!use3DStage) return undefined;
    const anchor = activeStageActor
      ? actorAnchors[activeStageActor.key]
      : undefined;
    const rawHeadX = anchor?.headXPct ?? (isBubblePointingRight ? 61.5 : 38.5);
    const rawHeadTopY = anchor?.headTopYPct ?? 27.5;
    // In asymmetric standing+seated scenes, clear the tallest head on stage so a
    // seated speaker's wide bubble never overlaps a standing partner's face.
    const allHeadTops = Object.values(actorAnchors).map((a) => a.headTopYPct);
    const tallestHeadTopY =
      allHeadTops.length > 0 ? Math.min(...allHeadTops) : rawHeadTopY;
    const effectiveHeadTopY = Math.min(rawHeadTopY, tallestHeadTopY + 1.2);

    // Sub-pixel invariant tail formula: left = headX%, translateX(-bias%), tail left = bias%
    const clampedX = Math.max(18, Math.min(82, rawHeadX));
    const bottomPct = Math.max(61, Math.min(77, 100 - effectiveHeadTopY + 1.8));

    return {
      '--pia-bubble-x': `${clampedX}%`,
      '--pia-bubble-bias': `-${clampedX}%`,
      '--pia-tail-x': `${clampedX}%`,
      '--pia-bubble-bottom': `${bottomPct}%`,
    } as React.CSSProperties;
  }, [use3DStage, activeStageActor, actorAnchors, isBubblePointingRight]);

  // Sentence-level active spoken focus when a turn spans multiple sentences
  const bubbleSentences = useMemo(
    () => splitSentencesForBubble(activeTurn?.en ?? ''),
    [activeTurn?.en]
  );

  const activeSentenceIdx = useMemo(() => {
    if (!isSpeechActive || bubbleSentences.length <= 1) return -1;
    const lengths = bubbleSentences.map((s) => Math.max(4, s.length));
    const totalLen = lengths.reduce((a, b) => a + b, 0) || 1;
    let acc = 0;
    for (let i = 0; i < lengths.length; i++) {
      acc += lengths[i]!;
      if (liveTurnFrac <= acc / totalLen || i === lengths.length - 1) {
        return i;
      }
    }
    return 0;
  }, [isSpeechActive, bubbleSentences, liveTurnFrac]);

  const playBtnTitle = isPlaying
    ? 'Pause'
    : status === 'paused'
      ? 'Continue'
      : ui.playAll;

  return (
    <article
      id={block.id}
      tabIndex={0}
      onKeyDown={handleCardKeyDown}
      data-example-variant={showExampleBadge ? exampleVariant : undefined}
      className="ar-v3-conversation pia-player"
      aria-label={titleText}
    >
      {/* Hidden deep-link anchors so StudyLessonView line scrolling always resolves */}
      <div className="pia-hidden-anchors" aria-hidden="true">
        {turns.map((t) =>
          t.id === activeTurn?.id ? null : (
            <span key={t.id} id={`line-${t.id}`} />
          )
        )}
      </div>

      {/* Clean Header: Topic + Subtext on Left, Circular Ring-Progress Play Button on Right */}
      <div className="ar-conversation-heading pia-clean-header">
        <div className="pia-header-copy">
          {(storyPartText || showExampleBadge || showInActionBadge) && (
            <span className="pia-eyebrow">
              {storyPartText ||
                (showExampleBadge
                  ? `${ui.exampleTagPrefix} ${exampleIndex + 1}`
                  : ui.inActionBadge)}
            </span>
          )}
          <h3 className="pia-topic-title">{titleText}</h3>
          {settingText && <p className="pia-topic-subtext">{settingText}</p>}
        </div>

        <button
          type="button"
          className={`ar-play ar-play-progress${isPlaying ? ' is-playing' : ''}`}
          title={playBtnTitle}
          aria-label={`${playBtnTitle}: ${titleText}`}
          aria-pressed={isPlaying}
          data-progress={Math.round(playProgress * 100)}
          onClick={handleTogglePlay}
        >
          <svg className="ar-play-ring" viewBox="0 0 44 44" aria-hidden="true">
            <circle
              className="ar-play-ring-track"
              cx="22"
              cy="22"
              r={PLAY_RING_RADIUS}
            />
            <circle
              className="ar-play-ring-arc"
              cx="22"
              cy="22"
              r={PLAY_RING_RADIUS}
              strokeDasharray={PLAY_RING_CIRCUMFERENCE}
              strokeDashoffset={PLAY_RING_CIRCUMFERENCE * (1 - playProgress)}
              style={{ opacity: playProgress > 0.001 ? 1 : 0 }}
            />
          </svg>
          <span className="ar-play-core" aria-hidden="true">
            {isPlaying ? <PauseBarsSvg /> : <PlayOrSpeakerSvg full />}
          </span>
        </button>
      </div>

      {/* Single Immersive Environment Stage (3D WebGL Cast + Graceful 2D Fallback) */}
      <div
        ref={sceneWorldRef}
        className={`pia-scene-world${use3DStage ? ' is-stage-3d' : isArticoIOS ? ' is-stage-pending' : ''}${
          rightActors.length >= 2 ? ' has-two-right' : ''
        }${leftActors.length >= 2 ? ' has-two-left' : ''}`}
        data-backdrop-theme={backdropTheme}
      >
        {!use3DStage && <StageBackdropSvg theme={backdropTheme} />}
        {mount3DStage && (
          <Suspense fallback={null}>
            <LazyStage3DWorld
              blockId={block.id}
              backdropTheme={backdropTheme}
              titleText={sceneTitleEn}
              settingText={sceneSettingEn}
              leftActors={leftActors3D}
              rightActors={rightActors3D}
              activeSpokenText={activeTurn?.spokenText || activeTurn?.en || ''}
              activeTurnKey={`${block.id}:${activeTurn?.id ?? currentTurnIdx}`}
              isSpeechActive={isSpeechActive}
              turnProgress={isSpeechActive ? liveTurnFrac : null}
              onActorAnchors={setActorAnchors}
              onReadyChange={isArticoIOS ? setNativeStageReady : undefined}
            />
          </Suspense>
        )}

        {/* Left Character(s) Hit-Target & Name Label */}
        <div className="pia-actors-side is-left-side">
          {leftActors.map((actor) => {
            const isCurrent = activeTurn?.who === actor.who;
            const anchor = use3DStage ? actorAnchors[actor.key] : undefined;
            const actorStyle =
              use3DStage && anchor
                ? ({
                    '--pia-actor-x': `${Math.min(37, Math.max(15, anchor.footXPct - 1.8))}%`,
                  } as React.CSSProperties)
                : undefined;
            return (
              <button
                key={actor.key}
                type="button"
                className={`pia-standing-actor${
                  isCurrent ? ' is-active-speaker' : ''
                }${isCurrent && isSpeechActive ? ' is-speaking-live' : ''}${
                  anchor ? ' is-projected-3d' : ''
                }`}
                style={actorStyle}
                onClick={() => handleClickActor(actor.who)}
                title={actor.who}
              >
                {!use3DStage && (
                  <StageCharacterSvg
                    avatar={actor.avatar}
                    who={actor.who}
                    speakerIndex={actor.speakerIndex}
                    side="left"
                    pose={getActorPose(actor)}
                    isAudioPlaying={isCurrent && isSpeechActive}
                  />
                )}
                <span className="pia-standing-label" lang="en">
                  {isCurrent && isSpeechActive && (
                    <span className="pia-live-dot" aria-hidden="true" />
                  )}
                  {actor.who}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Character(s) Hit-Target & Name Label */}
        <div className="pia-actors-side is-right-side">
          {rightActors.map((actor) => {
            const isCurrent = activeTurn?.who === actor.who;
            const anchor = use3DStage ? actorAnchors[actor.key] : undefined;
            const actorStyle =
              use3DStage && anchor
                ? ({
                    '--pia-actor-x': `${Math.max(63, Math.min(85, anchor.footXPct + 1.8))}%`,
                  } as React.CSSProperties)
                : undefined;
            return (
              <button
                key={actor.key}
                type="button"
                className={`pia-standing-actor${
                  isCurrent ? ' is-active-speaker' : ''
                }${isCurrent && isSpeechActive ? ' is-speaking-live' : ''}${
                  anchor ? ' is-projected-3d' : ''
                }`}
                style={actorStyle}
                onClick={() => handleClickActor(actor.who)}
                title={actor.who}
              >
                {!use3DStage && (
                  <StageCharacterSvg
                    avatar={actor.avatar}
                    who={actor.who}
                    speakerIndex={actor.speakerIndex}
                    side="right"
                    pose={getActorPose(actor)}
                    isAudioPlaying={isCurrent && isSpeechActive}
                  />
                )}
                <span className="pia-standing-label" lang="en">
                  {isCurrent && isSpeechActive && (
                    <span className="pia-live-dot" aria-hidden="true" />
                  )}
                  {actor.who}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D-Head-Anchored Speech Bubble with Live Voice Sync */}
        {activeTurn && (
          <div
            className={`pia-stage-bubble-zone ${
              isBubblePointingRight ? 'points-right' : 'points-left'
            }${use3DStage ? ' is-anchored-3d' : ''}`}
            style={bubble3DStyle}
          >
            <button
              key={activeTurn.id || currentTurnIdx}
              id={`line-${activeTurn.id}`}
              type="button"
              className={`pia-stage-bubble${
                isSpeechActive ? ' is-speaking-now' : ''
              }${highlightedLineId === activeTurn.id ? ' is-focused-line' : ''}`}
              onClick={handleReplayCurrentLine}
              aria-label={`${activeTurn.who}: ${activeTurn.en}`}
            >
              {use3DStage ? (
                <svg
                  className="pia-bubble-tail is-tail-down"
                  viewBox="0 0 24 14"
                  aria-hidden="true"
                >
                  <polygon points="3,0 21,0 12,13" className="pia-tail-fill" />
                  <polyline
                    points="3.5,0.5 12,13 20.5,0.5"
                    className="pia-tail-stroke"
                  />
                </svg>
              ) : !isBubblePointingRight ? (
                <svg
                  className="pia-bubble-tail is-tail-left"
                  viewBox="0 0 22 22"
                  aria-hidden="true"
                >
                  <polygon points="22,2 3,5 22,19" className="pia-tail-fill" />
                  <polyline
                    points="20,3.2 3,5 20,17.8"
                    className="pia-tail-stroke"
                  />
                </svg>
              ) : (
                <svg
                  className="pia-bubble-tail is-tail-right"
                  viewBox="0 0 22 22"
                  aria-hidden="true"
                >
                  <polygon points="0,2 19,5 0,19" className="pia-tail-fill" />
                  <polyline
                    points="2,3.2 19,5 2,17.8"
                    className="pia-tail-stroke"
                  />
                </svg>
              )}

              <span className="pia-bubble-body-row">
                <span className="pia-bubble-lines" lang="en">
                  {bubbleSentences.map((sentence, sIdx) => {
                    const isDimmed =
                      activeSentenceIdx >= 0 && activeSentenceIdx !== sIdx;
                    return (
                      <span
                        key={sIdx}
                        className={`pia-bubble-sentence${
                          isDimmed ? ' is-sentence-muted' : ''
                        }`}
                      >
                        {renderSubtleHighlights(sentence, activeTurn.highlights)}
                      </span>
                    );
                  })}
                </span>

                {isSpeechActive && (
                  <span className="pia-voice-wave" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </span>

              {activeTurnMeaning && (
                <span className="pia-bubble-translation">
                  {activeTurnMeaning}
                </span>
              )}

              {isSpeechActive && (
                <span
                  className="pia-bubble-sync-bar"
                  style={{
                    transform: `scaleX(${Math.min(1, Math.max(0.04, liveTurnFrac))})`,
                  }}
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        )}

        {/* Whisper-Minimal Floating Step Pill inside bottom edge of scene */}
        {turns.length > 1 && (
          <div
            className="pia-floating-stepper"
            role="group"
            aria-label="Conversation lines"
          >
            <button
              type="button"
              className="pia-step-arrow"
              disabled={currentTurnIdx === 0}
              onClick={() => handleStepToTurn(currentTurnIdx - 1)}
              aria-label="Previous line"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M10 3.5 5.5 8 10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <span className="pia-step-count">
              {currentTurnIdx + 1} / {turns.length}
            </span>
            <button
              type="button"
              className="pia-step-arrow"
              disabled={currentTurnIdx >= turns.length - 1}
              onClick={() => handleStepToTurn(currentTurnIdx + 1)}
              aria-label="Next line"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 3.5 10.5 8 6 12.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        )}
      </div>

      {noteText && (
        <p className="pia-clean-note">
          <strong>{ui.noteLabel}:</strong> {renderRichInline(noteText)}
        </p>
      )}
    </article>
  );
};
