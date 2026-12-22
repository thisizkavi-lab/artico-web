import React, {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type {
  ConversationCardBlock,
  LessonData,
  NuanceBreakdownItem,
  SupportLang,
} from '../../types/course';
import { resolveText } from '../../lib/i18n';
import { useLessonWording } from '../../lib/socialWording';
import {
  getLiveSpeechSync,
  isRecordedSpeechStarting,
  prepareRecordedSpeech,
  recordedSpeechPosition,
  speak,
  stopSpeech,
} from '../../lib/speech';
import { useSpeechIntent } from '../../lib/useSpeechIntent';
import {
  preloadSceneAmbience,
  startSceneAmbience,
  stopSceneAmbience,
  useSceneAmbienceEnabled,
} from '../../lib/sceneAmbience';
import {
  getSeamlessMasterPosition,
  getSeamlessTurnStartSec,
  playSeamlessScene,
  playSeamlessSingleTurn,
  preloadSeamlessScene,
  stopSeamlessScene,
  type SeamlessTurnSpec,
} from '../../lib/seamlessSceneAudio';
import {
  groupForSocialRecording,
  loadRecordingGroup,
  recordedSceneAmbienceUrl,
} from '../../../recordedCourseAudio';
import { PlayOrSpeakerSvg, renderRichInline } from './StudyBlocks';
import { resolveBackdropTheme, type CharacterPose } from './StageCharacters';
import type { ActorScreenAnchor3D, Stage3DWorldProps } from './stage3d/Stage3DWorld';
import {
  isArticoIOS,
  subscribeIOSMediaCommand,
  triggerIOSHaptic,
  updateIOSNowPlaying,
} from '../../../iosCourseHost';
import './phrases-in-action-player.css';
import './conversation-captions.css';
import { isTextMessageScene } from './stage3d/sceneMedium';
import { conversationStageActors } from './conversationStageActors';
import {
  readSceneNuancePreference,
} from '../../../ProfileDialog';

// Keep the dialogue and audio controls usable even if the stage chunk fails.
const MissingStage = ({ onLoadError }: Stage3DWorldProps) => {
  useEffect(() => { onLoadError?.(); }, [onLoadError]);
  return null;
};
const loadHybridStage = () => import('./little-prince/HybridLittlePrinceStage');
const LazyLittlePrinceStage = React.lazy(() =>
  loadHybridStage().catch(() => ({ default: MissingStage }))
);

/**
 * Warm the InkStage chunk (and optionally Scene 1's public WebP art) in parallel
 * with lesson JSON fetching so the first scene paints with near-zero waterfall.
 */
export function preloadLessonStageHint(lessonNumber: number): void {
  if (!Number.isInteger(lessonNumber) || lessonNumber < 1) return;
  const firstBlockId = `l${lessonNumber}-conv-1`;
  void loadHybridStage()
    .then((mod) => {
      void mod.preloadInkStageBlock?.(firstBlockId, 'high');
    })
    .catch(() => {});
}

export function preloadLessonStages(lesson?: LessonData): void {
  if (!lesson?.sections?.length) return;
  const blockIds: string[] = [];
  for (const sec of lesson.sections) {
    for (const blk of sec.blocks || []) {
      if (blk.kind === 'conversation' && blk.mode !== 'email-thread' && !isTextMessageScene(blk.id)) {
        blockIds.push(blk.id);
      }
    }
  }
  if (!blockIds.length) return;
  void loadHybridStage()
    .then(async (mod) => {
      const [first, ...rest] = blockIds.slice(0, 3);
      if (first) {
        await mod.preloadInkStageBlock?.(first, 'high');
      }
      // Load Scene 2 & 3 at low priority AFTER Scene 1 finishes so Scene 1 never shares bandwidth.
      for (const id of rest) {
        void mod.preloadInkStageBlock?.(id, 'low');
      }
    })
    .catch(() => {});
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

const captionLabels = {
  en: ['Replay line', 'Previous line', 'Next line', 'Conversation lines', 'Full transcript', 'The scene image could not load. The dialogue is below.', 'Loading scene', 'Conversation messages', 'Pause', 'Continue', 'Audio could not play. You can still read this line.'],
  ja: ['もう一度聞く', '前のセリフ', '次のセリフ', '会話のセリフ', '会話の全文', '場面の画像を表示できません。セリフは下にあります。', '場面を読み込み中', 'メッセージの会話', '一時停止', '再開', '音声を再生できませんでした。セリフは読めます。'],
  ne: ['फेरि सुन्नुहोस्', 'अघिल्लो भनाइ', 'अर्को भनाइ', 'कुराकानीका भनाइहरू', 'पूरा कुराकानी', 'दृश्यको चित्र खुलेन। कुराकानी तल छ।', 'दृश्य लोड हुँदै छ', 'सन्देशको कुराकानी', 'रोक्नुहोस्', 'जारी राख्नुहोस्', 'अडियो बजेन। यो भनाइ अझै पढ्न सकिन्छ।'],
  zh: ['重听这句', '上一句', '下一句', '对话句子', '完整对话', '场景图片未能加载。对话在下方。', '正在加载场景', '对话消息', '暂停', '继续', '音频无法播放。仍可阅读这句话。'],
  ko: ['다시 듣기', '이전 대사', '다음 대사', '대화 대사', '전체 대화', '장면 이미지를 불러오지 못했어요. 대사는 아래에 있습니다.', '장면 불러오는 중', '대화 메시지', '일시 정지', '계속 듣기', '소리를 재생하지 못했어요. 대사는 읽을 수 있습니다.'],
} satisfies Record<SupportLang, readonly string[]>;

const NUANCE_BUTTON_COPY: Record<
  SupportLang,
  {
    label: string;
    showTitle: string;
    hideTitle: string;
    closeTitle: string;
  }
> = {
  en: {
    label: 'Nuance',
    showTitle: 'Show nuance breakdown',
    hideTitle: 'Close nuance breakdown',
    closeTitle: 'Close',
  },
  ja: {
    label: 'ニュアンス',
    showTitle: 'ニュアンス解説を見る',
    hideTitle: 'ニュアンス解説を閉じる',
    closeTitle: '閉じる',
  },
  ne: {
    label: 'भावार्थ',
    showTitle: 'भावार्थ व्याख्या हेर्नुहोस्',
    hideTitle: 'भावार्थ व्याख्या बन्द गर्नुहोस्',
    closeTitle: 'बन्द गर्नुहोस्',
  },
  zh: {
    label: '语气解读',
    showTitle: '查看整句语气解读',
    hideTitle: '关闭语气解读',
    closeTitle: '关闭',
  },
  ko: {
    label: '뉘앙스',
    showTitle: '문장 뉘앙스 보기',
    hideTitle: '뉘앙스 닫기',
    closeTitle: '닫기',
  },
};

function renderNuanceColorCodedSentence(
  sentence: string,
  items: readonly NuanceBreakdownItem[],
  hoveredIdx: number | null,
  onHoverChange?: (idx: number | null) => void
): React.ReactNode {
  if (!sentence || items.length === 0) return sentence;
  const indexed = items
    .map((item, idx) => ({ idx, phrase: item.phrase.trim(), color: item.color }))
    .filter((entry) => entry.phrase.length > 0);
  if (indexed.length === 0) return sentence;

  // Match longest phrases first so overlapping tokens resolve cleanly
  const sorted = [...indexed].sort((a, b) => b.phrase.length - a.phrase.length);
  const pattern = new RegExp(`(${sorted.map((s) => escapeRegExp(s.phrase)).join('|')})`, 'gi');
  const parts = sentence.split(pattern);
  if (parts.length <= 1) return sentence;

  const lookup = new Map<string, { idx: number; color: NuanceBreakdownItem['color'] }>();
  for (const entry of indexed) {
    lookup.set(entry.phrase.toLowerCase(), { idx: entry.idx, color: entry.color });
  }

  return parts.map((part, i) => {
    if (!part) return null;
    const hit = lookup.get(part.toLowerCase());
    if (!hit) return <React.Fragment key={i}>{part}</React.Fragment>;
    const isHovered = hoveredIdx === hit.idx;
    const isDimmed = hoveredIdx !== null && hoveredIdx !== hit.idx;
    return (
      <span
        key={i}
        className={`pia-nuance-span is-tone-${hit.color}${isHovered ? ' is-spotlight' : ''}${isDimmed ? ' is-softened' : ''}`}
        onMouseEnter={() => onHoverChange?.(hit.idx)}
        onMouseLeave={() => onHoverChange?.(null)}
      >
        {part}
      </span>
    );
  });
}

const CloseCrossSvg: React.FC = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="m4 4 8 8M12 4l-8 8" />
  </svg>
);

const NuanceSparkSvg: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3.5c.8 4 2.5 5.7 6.5 6.5-4 .8-5.7 2.5-6.5 6.5-.8-4-2.5-5.7-6.5-6.5 4-.8 5.7-2.5 6.5-6.5Z" />
    <path d="M18.5 15.5c.35 1.5 1 2.15 2.5 2.5-1.5.35-2.15 1-2.5 2.5-.35-1.5-1-2.15-2.5-2.5 1.5-.35 2.15-1 2.5-2.5Z" />
  </svg>
);

const ReplayLineSvg: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3.5 6a5 5 0 1 1 .1 4.3M3.5 6V2.7M3.5 6h3.3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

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

const AmbienceWaveSvg: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M2 12h2.5l2-5 3 10 3-8 2.5 5 2-2H22" />
    {!active && <path d="M4 4 20 20" />}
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
  const ui = useLessonWording(lang);
  const warm = useSpeechIntent();
  const turns = block.turns;
  const [replayLabel, previousLabel, nextLabel, linesLabel, transcriptLabel, unavailableLabel,
    loadingLabel, messagesLabel, pauseLabel, continueLabel, audioUnavailableLabel] = captionLabels[lang];

  const [status, setStatus] = useState<PlaybackStatus>('idle');
  // Deep links have a real caption target from the first render, before the stage loads.
  const initialLineIndex = () => Math.max(0, turns.findIndex((turn) => turn.id === highlightedLineId));
  const [currentTurnIdx, setCurrentTurnIdx] = useState(initialLineIndex);
  const [isSpeechActive, setIsSpeechActive] = useState<boolean>(false);
  const [audioUnavailable, setAudioUnavailable] = useState(false);
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const liveTurnRef = useRef(0);
  const syncBarRef = useRef<HTMLSpanElement>(null);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const [mount3DStage, setMount3DStage] = useState(() => !isTextMessageScene(block.id) && exampleIndex < 2);
  const [stageReady, setStageReady] = useState(false);
  const [stageUnavailable, setStageUnavailable] = useState(false);
  const handleStageReady = useCallback((ready: boolean) => {
    setStageReady(ready);
    if (ready) setStageUnavailable(false);
  }, []);
  const handleStageError = useCallback(() => {
    setStageReady(false);
    setStageUnavailable(true);
  }, []);
  const [actorAnchors, setActorAnchors] = useState<
    Record<string, ActorScreenAnchor3D>
  >({});
  const sceneWorldRef = useRef<HTMLDivElement>(null);
  const textMessage = isTextMessageScene(block.id);
  const use3DStage = !textMessage && mount3DStage && stageReady;
  const [ambienceEnabled, setAmbienceEnabled] = useSceneAmbienceEnabled();
  const recordingGroup = useMemo(() => groupForSocialRecording(block.id), [block.id]);
  const [ambienceUrl, setAmbienceUrl] = useState<string | null>(() =>
    !textMessage && recordingGroup ? recordedSceneAmbienceUrl(recordingGroup, block.id) : null
  );
  const ambienceUrlRef = useRef<string | null>(ambienceUrl);
  ambienceUrlRef.current = ambienceUrl;

  useEffect(() => {
    if (textMessage || !recordingGroup) {
      setAmbienceUrl(null);
      return;
    }
    let cancelled = false;
    const cached = recordedSceneAmbienceUrl(recordingGroup, block.id);
    setAmbienceUrl(cached);
    if (!cached) {
      void loadRecordingGroup(recordingGroup).then(() => {
        if (cancelled) return;
        setAmbienceUrl(recordedSceneAmbienceUrl(recordingGroup, block.id));
      });
    }
    return () => {
      cancelled = true;
    };
  }, [block.id, recordingGroup, textMessage]);

  useEffect(() => {
    if (ambienceUrl && ambienceEnabled) {
      preloadSceneAmbience(ambienceUrl);
    }
  }, [ambienceUrl, ambienceEnabled]);

  const { leftActors, rightActors } = useMemo(() => conversationStageActors(turns), [turns]);
  const seamlessTurns = useMemo<SeamlessTurnSpec[]>(() => {
    const leftSet = new Set(leftActors.map((a) => a.who));
    const rightSet = new Set(rightActors.map((a) => a.who));
    return turns.map((t) => ({
      id: t.id,
      spokenText: t.spokenText,
      side: leftSet.has(t.who) ? 'left' : rightSet.has(t.who) ? 'right' : 'center',
    }));
  }, [turns, leftActors, rightActors]);

  const sentenceBoundariesByTurn = useMemo(
    () =>
      turns.map((turn) => {
        const sentences = splitSentencesForBubble(turn.en ?? '');
        const weights = sentences.map((s) => Math.max(4, s.length));
        const total = weights.reduce((sum, weight) => sum + weight, 0) || 1;
        let cumulative = 0;
        return weights.slice(0, -1).map((weight) => (cumulative += weight) / total);
      }),
    [turns]
  );

  // Quietly prefetch the entire scene's audio bundle (1 request on Vercel, parallel CDN on static)
  // once the stage mounts so Play starts seamlessly with zero per-turn gaps.
  useEffect(() => {
    if (textMessage || !recordingGroup || !mount3DStage) return;
    preloadSeamlessScene(block.id, recordingGroup, seamlessTurns);
  }, [block.id, recordingGroup, seamlessTurns, textMessage, mount3DStage]);

  // Keep single-clip warming only for text-message threads (spoken scenes use the seamless bundle).
  const [warmTurnIdx, setWarmTurnIdx] = useState(initialLineIndex);
  const warmTurn = turns[warmTurnIdx] ?? turns[0];
  useEffect(() => {
    if (textMessage && warmTurn) return prepareRecordedSpeech(warmTurn.id, warmTurn.spokenText);
  }, [textMessage, warmTurn?.id, warmTurn?.spokenText]);

  useEffect(() => {
    const scene = sceneWorldRef.current;
    if (textMessage || !scene) return;
    // Mount the first two spoken conversations immediately so they paint without any scroll/timer delay.
    if (typeof IntersectionObserver === 'undefined' || (typeof exampleIndex === 'number' && exampleIndex < 2)) {
      setMount3DStage(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        observer.disconnect();
        setMount3DStage(true);
      }
    }, {
      root: scene.closest('main'),
      rootMargin: isArticoIOS ? '600px 0px' : '1600px 0px',
    });
    observer.observe(scene);
    return () => {
      observer.disconnect();
    };
  }, [block.id, textMessage, exampleIndex]);

  const playSessionRef = useRef<number>(0);
  const advanceTimerRef = useRef<number | null>(null);
  const finishResetTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0);
  const resumeAtRef = useRef<number>(0);
  const resumeMasterSecRef = useRef<number>(0);
  const lastSentenceRef = useRef<number>(0);

  // Only these two small indicators change on audio ticks. Keeping the clock
  // out of React state avoids reconciling actors, text and controls every frame.
  const paintRing = useCallback((value: number) => {
    progressRef.current = value;
    const arc = ringRef.current;
    if (arc) {
      arc.style.strokeDashoffset = String(PLAY_RING_CIRCUMFERENCE * (1 - value));
      arc.style.opacity = value > 0.001 ? '1' : '0';
    }
    if (playButtonRef.current) playButtonRef.current.dataset.progress = String(Math.round(value * 100));
  }, []);

  const resetTurn = useCallback(() => {
    liveTurnRef.current = 0;
    lastSentenceRef.current = 0;
    setSentenceIndex(0);
  }, []);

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
      stopSeamlessScene();
      stopSpeech();
      stopSceneAmbience();
    };
  }, [clearTimers]);

  // Reset cleanly when block changes
  useEffect(() => {
    playSessionRef.current += 1;
    clearTimers();
    stopSeamlessScene();
    stopSpeech();
    stopSceneAmbience();
    setIsSpeechActive(false);
    resetTurn();
    setStatus('idle');
    setAudioUnavailable(false);
    setCurrentTurnIdx(0);
    setWarmTurnIdx(0);
    resumeAtRef.current = 0;
    resumeMasterSecRef.current = 0;
    paintRing(0);
  }, [block.id, turns.length, clearTimers, paintRing, resetTurn]);

  // Jump stage to deep-linked highlightedLineId if triggered from a phrase shelf
  useEffect(() => {
    if (!highlightedLineId) return;
    const matchIdx = turns.findIndex((t) => t.id === highlightedLineId);
    if (matchIdx >= 0) {
      setCurrentTurnIdx(matchIdx);
      setWarmTurnIdx(matchIdx);
    }
  }, [highlightedLineId, turns]);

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
      const sentences = splitSentencesForBubble(turns[idx]?.en ?? '');
      const weights = sentences.map(sentence => Math.max(4, sentence.length));
      const total = weights.reduce((sum, weight) => sum + weight, 0);
      let cumulative = 0;
      const boundaries = weights.slice(0, -1).map(weight => (cumulative += weight) / total);
      let currentSentence = 0;
      let lastReportedFrac = -1;
      let lastUpdate = 0;

      const tick = (now: number) => {
        if (playSessionRef.current !== sessionToken) return;
        rafRef.current = window.requestAnimationFrame(tick);
        if (now - lastUpdate < (isArticoIOS ? 48 : 30)) return;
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
          liveTurnRef.current = frac;
          const bar = syncBarRef.current;
          if (bar) bar.style.transform = `scaleX(${Math.max(0.04, frac)})`;
          if (boundaries.length) {
            let next = 0;
            while (next < boundaries.length && frac > boundaries[next]!) next++;
            if (next !== currentSentence) {
              currentSentence = next;
              setSentenceIndex(next);
            }
          }
          if (updateGlobalRing && range) {
            const ringVal = range.start + (range.end - range.start) * frac;
            paintRing(ringVal);
          }
        }
      };

      rafRef.current = window.requestAnimationFrame(tick);
    },
    [turnRanges, turns, paintRing]
  );

  const applyTurnProgressVisual = useCallback(
    (turnIdx: number, turnFrac: number) => {
      const clamped = Math.min(1, Math.max(0, turnFrac));
      liveTurnRef.current = clamped;
      const bar = syncBarRef.current;
      if (bar) bar.style.transform = `scaleX(${Math.max(0.04, clamped)})`;
      const boundaries = sentenceBoundariesByTurn[turnIdx];
      if (boundaries && boundaries.length) {
        let next = 0;
        while (next < boundaries.length && clamped > boundaries[next]!) next++;
        if (next !== lastSentenceRef.current) {
          lastSentenceRef.current = next;
          setSentenceIndex(next);
        }
      }
    },
    [sentenceBoundariesByTurn]
  );

  const speakSingleTurn = useCallback(
    (turnIdx: number) => {
      playSessionRef.current += 1;
      const token = playSessionRef.current;
      clearTimers();
      stopSeamlessScene();
      stopSpeech();
      stopSceneAmbience();
      setIsSpeechActive(false);
      resetTurn();

      const turn = turns[turnIdx];
      if (!turn) return;
      setAudioUnavailable(false);

      const finish = () => {
        if (playSessionRef.current !== token) return;
        clearTimers();
        setIsSpeechActive(false);
        resetTurn();
      };

      const runFallback = () => {
        if (playSessionRef.current !== token) return;
        speak(turn.spokenText, {
          analyse: !textMessage,
          recordingId: turn.id,
          speakerIndex: turn.speakerIndex,
          onStart: () => {
            if (playSessionRef.current !== token) return;
            setIsSpeechActive(true);
            setWarmTurnIdx((turnIdx + 1) % turns.length);
            startLiveSyncLoop(turnIdx, token, false);
          },
          onEnd: finish,
          onError: () => {
            if (playSessionRef.current !== token) return;
            setAudioUnavailable(true);
            finish();
          },
          onCancel: finish,
        });
      };

      if (!textMessage && recordingGroup) {
        void playSeamlessSingleTurn(block.id, recordingGroup, seamlessTurns, turnIdx, {
          onSpeakingChange: (speaking) => {
            if (playSessionRef.current !== token) return;
            setIsSpeechActive(speaking);
          },
          onProgress: (_masterSec, _totalSec, idx, turnFrac) => {
            if (playSessionRef.current !== token) return;
            applyTurnProgressVisual(idx, turnFrac);
          },
          onComplete: finish,
          onCancel: finish,
        }).then((started) => {
          if (!started && playSessionRef.current === token) {
            runFallback();
          }
        });
        return;
      }

      runFallback();
    },
    [
      turns,
      clearTimers,
      startLiveSyncLoop,
      textMessage,
      resetTurn,
      recordingGroup,
      block.id,
      seamlessTurns,
      applyTurnProgressVisual,
    ]
  );

  // Auto-play conversation from startIdx with sound-locked ring & turn advancement
  const runFromTurn = useCallback(
    (startIdx: number, resumeAt = 0) => {
      clearTimers();
      stopSpeech();
      setIsSpeechActive(false);
      resetTurn();

      if (startIdx >= turns.length) {
        stopSceneAmbience();
        setStatus('completed');
        paintRing(0);
        return;
      }

      const startRange = turnRanges[startIdx];
      const baseProgress = startRange ? Math.max(0.01, startRange.start) : 0.01;
      if (startIdx === 0 || progressRef.current >= 0.98) {
        paintRing(baseProgress);
      }

      setCurrentTurnIdx(startIdx);
      setStatus('playing');
      if (ambienceUrlRef.current) {
        startSceneAmbience(ambienceUrlRef.current);
      }

      const sessionToken = playSessionRef.current + 1;
      playSessionRef.current = sessionToken;
      const turn = turns[startIdx]!;

      const handleTurnFinished = () => {
        if (playSessionRef.current !== sessionToken) return;
        clearTimers();
        setIsSpeechActive(false);
        resetTurn();

        const range = turnRanges[startIdx];
        if (range) {
          paintRing(range.end);
        }

        if (startIdx + 1 < turns.length) {
          advanceTimerRef.current = window.setTimeout(() => {
            if (playSessionRef.current !== sessionToken) return;
            runFromTurn(startIdx + 1);
          }, 220);
        } else {
          stopSceneAmbience();
          paintRing(1);
          setStatus('completed');
          if (typeof window !== 'undefined') {
            finishResetTimerRef.current = window.setTimeout(() => {
              finishResetTimerRef.current = null;
              paintRing(0);
            }, 340);
          }
        }
      };

      speak(turn.spokenText, {
        analyse: !textMessage,
        recordingId: turn.id,
        startAt: resumeAt,
        speakerIndex: turn.speakerIndex,
        onStart: () => {
          if (playSessionRef.current !== sessionToken) return;
          setAudioUnavailable(false);
          setIsSpeechActive(true);
          setWarmTurnIdx((startIdx + 1) % turns.length);
          startLiveSyncLoop(startIdx, sessionToken, true);
        },
        onEnd: handleTurnFinished,
        onError: () => {
          if (playSessionRef.current !== sessionToken) return;
          setAudioUnavailable(true);
          handleTurnFinished();
        },
        onCancel: () => {
          // Another player took the shared audio channel. Stop animating
          // this speaker and make their interrupted turn ready to retry.
          if (playSessionRef.current !== sessionToken) return;
          clearTimers();
          stopSceneAmbience();
          setStatus('paused');
          setWarmTurnIdx(startIdx);
          setIsSpeechActive(false);
          resetTurn();
        },
      });
    },
    [turns, turnRanges, clearTimers, startLiveSyncLoop, textMessage, resetTurn, paintRing]
  );

  // Seamless continuous conversation playback: stitches all turns into one Web Audio
  // take with natural turn-taking cadence and shared room glue; falls back cleanly to runFromTurn.
  const startSeamlessConversation = useCallback(
    (startIdx: number, resumeMasterSec: number, fallbackResumeAt: number) => {
      if (textMessage || !recordingGroup) {
        runFromTurn(startIdx, fallbackResumeAt);
        return;
      }

      clearTimers();
      stopSeamlessScene();
      stopSpeech();
      setIsSpeechActive(false);
      resetTurn();

      const sessionToken = playSessionRef.current + 1;
      playSessionRef.current = sessionToken;

      const startRange = turnRanges[startIdx];
      const baseProgress = startRange ? Math.max(0.01, startRange.start) : 0.01;
      if (startIdx === 0 || progressRef.current >= 0.98) {
        paintRing(baseProgress);
      }

      setCurrentTurnIdx(startIdx);
      setStatus('playing');
      setAudioUnavailable(false);
      if (ambienceUrlRef.current) {
        startSceneAmbience(ambienceUrlRef.current);
      }

      const initialOffset =
        resumeMasterSec > 0
          ? resumeMasterSec
          : startIdx > 0
            ? getSeamlessTurnStartSec(block.id, recordingGroup, seamlessTurns, startIdx)
            : 0;

      void playSeamlessScene(block.id, recordingGroup, seamlessTurns, initialOffset, {
        onTurnChange: (idx) => {
          if (playSessionRef.current !== sessionToken) return;
          lastSentenceRef.current = 0;
          setSentenceIndex(0);
          setCurrentTurnIdx(idx);
        },
        onSpeakingChange: (speaking) => {
          if (playSessionRef.current !== sessionToken) return;
          setIsSpeechActive(speaking);
        },
        onProgress: (masterSec, totalSec, turnIdx, turnFrac) => {
          if (playSessionRef.current !== sessionToken) return;
          applyTurnProgressVisual(turnIdx, turnFrac);
          if (totalSec > 0.05) {
            paintRing(Math.min(1, Math.max(0.01, masterSec / totalSec)));
          }
        },
        onComplete: () => {
          if (playSessionRef.current !== sessionToken) return;
          clearTimers();
          stopSceneAmbience();
          setIsSpeechActive(false);
          resetTurn();
          resumeMasterSecRef.current = 0;
          resumeAtRef.current = 0;
          paintRing(1);
          setStatus('completed');
          if (typeof window !== 'undefined') {
            finishResetTimerRef.current = window.setTimeout(() => {
              finishResetTimerRef.current = null;
              paintRing(0);
            }, 340);
          }
        },
        onCancel: () => {
          if (playSessionRef.current !== sessionToken) return;
          clearTimers();
          stopSceneAmbience();
          setStatus('paused');
          setIsSpeechActive(false);
          resetTurn();
        },
      }, startIdx).then((started) => {
        if (!started && playSessionRef.current === sessionToken) {
          runFromTurn(startIdx, fallbackResumeAt);
        }
      });
    },
    [
      textMessage,
      recordingGroup,
      runFromTurn,
      clearTimers,
      resetTurn,
      turnRanges,
      paintRing,
      block.id,
      seamlessTurns,
      applyTurnProgressVisual,
    ]
  );

  const pausePlayback = useCallback(() => {
    const seamlessPos = !textMessage && recordingGroup
      ? getSeamlessMasterPosition(block.id, recordingGroup, seamlessTurns)
      : 0;
    if (seamlessPos > 0) {
      resumeMasterSecRef.current = seamlessPos;
      resumeAtRef.current = 0;
    } else {
      const turn = turns[currentTurnIdx];
      if (advanceTimerRef.current !== null && currentTurnIdx + 1 < turns.length) {
        setCurrentTurnIdx(currentTurnIdx + 1);
        resumeAtRef.current = 0;
      } else {
        resumeAtRef.current = turn ? recordedSpeechPosition(turn.id) : 0;
        setWarmTurnIdx(currentTurnIdx);
      }
    }
    playSessionRef.current += 1;
    clearTimers();
    stopSeamlessScene();
    stopSpeech();
    stopSceneAmbience();
    setIsSpeechActive(false);
    resetTurn();
    setStatus('paused');
  }, [clearTimers, currentTurnIdx, turns, resetTurn, textMessage, recordingGroup, block.id, seamlessTurns]);

  const handleTogglePlay = useCallback(() => {
    triggerIOSHaptic('selection');
    if (status === 'playing') {
      pausePlayback();
      return;
    }
    if (status === 'paused') {
      const resumeAt = resumeAtRef.current;
      const resumeMaster = resumeMasterSecRef.current;
      resumeAtRef.current = 0;
      resumeMasterSecRef.current = 0;
      startSeamlessConversation(currentTurnIdx, resumeMaster, resumeAt);
      return;
    }
    setAudioUnavailable(false);
    resumeMasterSecRef.current = 0;
    resumeAtRef.current = 0;
    paintRing(0.01);
    startSeamlessConversation(0, 0, 0);
  }, [status, pausePlayback, currentTurnIdx, startSeamlessConversation, paintRing]);

  const handleStepToTurn = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= turns.length) return;
      triggerIOSHaptic('selection');
      playSessionRef.current += 1;
      clearTimers();
      stopSeamlessScene();
      stopSpeech();
      stopSceneAmbience();
      resumeAtRef.current = 0;
      resumeMasterSecRef.current =
        !textMessage && recordingGroup
          ? getSeamlessTurnStartSec(block.id, recordingGroup, seamlessTurns, targetIdx)
          : 0;
      setCurrentTurnIdx(targetIdx);
      const nextProgress = turnRanges[targetIdx]?.start ?? 0;
      paintRing(nextProgress);
      setStatus('paused');
      speakSingleTurn(targetIdx);
    },
    [
      turns.length,
      clearTimers,
      turnRanges,
      speakSingleTurn,
      paintRing,
      textMessage,
      recordingGroup,
      block.id,
      seamlessTurns,
    ]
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

  useEffect(() => {
    if (!isArticoIOS) return;
    if (status === 'playing') {
      updateIOSNowPlaying({
        title: titleText,
        subtitle: 'artico · Social Fluency',
        playing: true,
      });
    } else if (status === 'paused') {
      updateIOSNowPlaying({
        title: titleText,
        subtitle: 'artico · Social Fluency',
        playing: false,
      });
    }
  }, [status, titleText]);

  useEffect(() => {
    if (!isArticoIOS) return () => {};
    return () => {
      updateIOSNowPlaying({ title: '', playing: false });
    };
  }, []);

  useEffect(() => {
    if (!isArticoIOS || (status !== 'playing' && status !== 'paused')) return () => {};
    return subscribeIOSMediaCommand((command) => {
      if (command === 'pause' && status === 'playing') {
        pausePlayback();
      } else if (command === 'play' && status === 'paused') {
        handleTogglePlay();
      } else if (command === 'toggle') {
        handleTogglePlay();
      } else if (command === 'next' && currentTurnIdx + 1 < turns.length) {
        handleStepToTurn(currentTurnIdx + 1);
      } else if (command === 'previous' && currentTurnIdx > 0) {
        handleStepToTurn(currentTurnIdx - 1);
      }
    });
  }, [status, pausePlayback, handleTogglePlay, handleStepToTurn, currentTurnIdx, turns.length]);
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
  const activeTurnMeaning =
    lang !== 'en' && activeTurn?.meaning
      ? resolveText(activeTurn.meaning, lang)
      : '';
  const hasSceneNuance = useMemo(
    () =>
      turns.some(
        (t) =>
          Boolean(t.nuanceItems && t.nuanceItems.length > 0) ||
          Boolean(t.nuance && resolveText(t.nuance, lang).trim())
      ),
    [turns, lang]
  );
  const activeTurnNuance = activeTurn?.nuance
    ? resolveText(activeTurn.nuance, lang).trim()
    : '';
  const activeTurnNuanceItems = useMemo(
    () =>
      (activeTurn?.nuanceItems ?? [])
        .map((item) => ({
          phrase: item.phrase,
          color: item.color,
          text: resolveText(item.note, lang).trim(),
          example: item.example?.trim() ?? '',
          exampleMeaning:
            lang !== 'en' && item.exampleMeaning
              ? resolveText(item.exampleMeaning, lang).trim()
              : '',
        }))
        .filter((item) => item.phrase && item.text),
    [activeTurn, lang]
  );
  const hasActiveNuance =
    activeTurnNuanceItems.length > 0 || Boolean(activeTurnNuance);
  const [nuanceOpen, setNuanceOpen] = useState<boolean>(false);
  const [hoveredNuanceIdx, setHoveredNuanceIdx] = useState<number | null>(null);
  const nuanceBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setHoveredNuanceIdx(null);
  }, [activeTurn?.id, nuanceOpen]);

  const handleCloseNuance = useCallback(() => {
    setNuanceOpen(false);
  }, []);

  const handleToggleNuance = useCallback(() => {
    setNuanceOpen((prev) => !prev);
  }, []);

  useEffect(() => {
    const syncNuance = (ev: Event) => {
      const detail = (ev as CustomEvent<{ sceneNuance?: boolean }>).detail;
      if (detail && typeof detail.sceneNuance === 'boolean') {
        if (!detail.sceneNuance) setNuanceOpen(false);
      } else if (!readSceneNuancePreference()) {
        setNuanceOpen(false);
      }
    };
    window.addEventListener('artico:preferences-change', syncNuance);
    window.addEventListener('storage', syncNuance);
    return () => {
      window.removeEventListener('artico:preferences-change', syncNuance);
      window.removeEventListener('storage', syncNuance);
    };
  }, []);

  const nuanceCopy = NUANCE_BUTTON_COPY[lang] ?? NUANCE_BUTTON_COPY.en;

  const getActorPose = (actor: { who: string }): CharacterPose => {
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

  // Sentence-level active spoken focus when a turn spans multiple sentences
  const bubbleSentences = useMemo(
    () => splitSentencesForBubble(activeTurn?.en ?? ''),
    [activeTurn?.en]
  );

  const activeSentenceIdx = isSpeechActive && bubbleSentences.length > 1 ? sentenceIndex : -1;

  const playBtnTitle = isPlaying ? pauseLabel : status === 'paused' ? continueLabel : ui.playAll;

  const lineStepper = turns.length > 1 && (
    <div
      className="pia-floating-stepper"
      role="group"
      aria-label={linesLabel}
      lang={lang}
    >
      <button
        type="button"
        className="pia-step-arrow"
        disabled={currentTurnIdx === 0}
        onClick={() => handleStepToTurn(currentTurnIdx - 1)}
        aria-label={previousLabel}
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
        aria-label={nextLabel}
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
  );

  const captionId = `pia-caption-${block.id}`;
  const renderTranscript = (messages = false) => (
    <div className={`pia-dialogue${messages ? ' pia-message-thread' : ''}`}
      aria-label={messages ? messagesLabel : undefined}>
      {turns.map((turn, index) => {
        const current = turn === activeTurn;
        return (
          <button key={turn.id} type="button"
            id={messages && current ? `line-${turn.id}` : undefined}
            className={`pia-dialogue-turn${messages && current && isSpeechActive ? ' is-speaking-now' : ''}${messages && highlightedLineId === turn.id ? ' is-focused-line' : ''}`}
            {...warm(turn.id, turn.spokenText)}
            data-side={messages ? turn.side : undefined}
            aria-current={current ? 'true' : undefined}
            onClick={current ? handleReplayCurrentLine : () => handleStepToTurn(index)}>
            <span className="pia-dialogue-speaker" lang="en">{turn.who}</span>
            <span className="pia-bubble-lines">
              <span lang="en">
                {current
                  ? messages && nuanceOpen && turn.nuanceItems?.length
                    ? renderNuanceColorCodedSentence(
                        turn.en,
                        turn.nuanceItems,
                        hoveredNuanceIdx,
                        setHoveredNuanceIdx
                      )
                    : renderSubtleHighlights(turn.en, turn.highlights)
                  : turn.en}
              </span>
            </span>
            <PlayOrSpeakerSvg />
          </button>
        );
      })}
    </div>
  );

  return (
    <article
      id={block.id}
      tabIndex={0}
      onKeyDown={handleCardKeyDown}
      data-example-variant={showExampleBadge ? exampleVariant : undefined}
      className="ar-v3-conversation pia-player"
      data-cinema-caption={textMessage ? 'messages' : 'scene'}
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

        <div className="pia-controls">
          {!textMessage && ambienceUrl && (
            <button
              type="button"
              className={`pia-ambience-toggle${ambienceEnabled ? ' is-on' : ''}`}
              aria-pressed={ambienceEnabled}
              aria-label={lang === 'ja' ? 'シーン環境音' : 'Scene ambience'}
              title={
                lang === 'ja'
                  ? `シーン環境音: ${ambienceEnabled ? 'オン' : 'オフ'}`
                  : `Scene ambience: ${ambienceEnabled ? 'On' : 'Off'}`
              }
              onClick={() => setAmbienceEnabled(!ambienceEnabled)}
            >
              <AmbienceWaveSvg active={ambienceEnabled} />
              <span className="pia-ambience-label">
                {lang === 'ja' ? '環境音' : 'Ambience'}
              </span>
            </button>
          )}
          <button
            type="button"
            className={`ar-play ar-play-progress${isPlaying ? ' is-playing' : ''}`}
            title={playBtnTitle}
            aria-label={`${playBtnTitle}: ${titleText}`}
            aria-pressed={isPlaying}
            ref={playButtonRef}
            data-progress="0"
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
                ref={ringRef}
                className="ar-play-ring-arc"
                cx="22"
                cy="22"
                r={PLAY_RING_RADIUS}
                strokeDasharray={PLAY_RING_CIRCUMFERENCE}
                strokeDashoffset={PLAY_RING_CIRCUMFERENCE}
                style={{ opacity: 0 }}
              />
            </svg>
            <span className="ar-play-core" aria-hidden="true">
              {isPlaying ? <PauseBarsSvg /> : <PlayOrSpeakerSvg full />}
            </span>
          </button>
        </div>
      </div>

      {/* Reserve the frame while the original scene renderer loads. The caption never remounts. */}
      <div
        ref={sceneWorldRef}
        className={`pia-scene-world${textMessage ? ' is-text-message' : stageUnavailable ? ' is-stage-unavailable' : use3DStage ? ' is-stage-3d' : ' is-stage-pending'}`}
        data-backdrop-theme={backdropTheme}
      >
        {!textMessage && mount3DStage && (
          <Suspense fallback={null}>
            <LazyLittlePrinceStage
              blockId={block.id}
              backdropTheme={backdropTheme}
              titleText={sceneTitleEn}
              settingText={sceneSettingEn}
              leftActors={leftActors3D}
              rightActors={rightActors3D}
              activeSpokenText={activeTurn?.spokenText || activeTurn?.en || ''}
              activeTurnKey={`${block.id}:${activeTurn?.id ?? currentTurnIdx}`}
              isSpeechActive={isSpeechActive}
              turnProgressRef={liveTurnRef}
              onActorAnchors={setActorAnchors}
              onReadyChange={handleStageReady}
              onLoadError={handleStageError}
            />
          </Suspense>
        )}

        {use3DStage && [leftActors, rightActors].map((actors, side) => (
          <div className={`pia-actors-side is-${side ? 'right' : 'left'}-side`} key={side}>
            {actors.map((actor) => {
              const isCurrent = activeTurn?.who === actor.who;
              const anchor = actorAnchors[actor.key];
              const x = anchor
                ? Math.max(12, Math.min(88, anchor.footXPct))
                : undefined;
              return (
                <button
                  key={actor.key}
                  type="button"
                  className={`pia-standing-actor${isCurrent ? ' is-active-speaker' : ''}`}
                  style={x !== undefined ? { '--pia-actor-x': `${x}%` } as React.CSSProperties : undefined}
                  onClick={() => handleClickActor(actor.who)}
                  title={actor.who}
                >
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
        ))}

        {textMessage ? renderTranscript(true) : stageUnavailable ? (
          <p className="pia-scene-notice" role="status">{unavailableLabel}</p>
        ) : !use3DStage ? (
          <div className="pia-scene-placeholder" role="img" aria-label={loadingLabel}>
            <svg viewBox="0 0 24 24" width="25" height="25" fill="none" aria-hidden="true">
              <rect x="2.75" y="4.5" width="18.5" height="15" rx="2" stroke="currentColor" strokeWidth="1.3" />
              <path d="m5.5 16 4.8-4.5 3.6 3 2.4-2.1 2.2 2.3" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ) : null}
      </div>

      {activeTurn && (
        <div
          className="pia-caption-dock"
          data-nuance-open={nuanceOpen && hasActiveNuance ? 'true' : undefined}
        >
          {nuanceOpen && hasActiveNuance && (
            <aside
              key={activeTurn.id}
              id={`${captionId}-nuance-card`}
              className="pia-nuance-popup"
              role="region"
              aria-label={nuanceCopy.label}
              aria-live="polite"
              tabIndex={0}
              lang={lang}
              onMouseDown={(e) => {
                if (e.detail >= 2) e.preventDefault();
              }}
              onDoubleClick={handleCloseNuance}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  e.stopPropagation();
                  handleCloseNuance();
                  nuanceBtnRef.current?.focus();
                }
              }}
            >
              <button
                type="button"
                className="pia-nuance-close"
                aria-label={nuanceCopy.closeTitle}
                title={nuanceCopy.closeTitle}
                onClick={(e) => {
                  e.stopPropagation();
                  handleCloseNuance();
                }}
                onDoubleClick={(e) => e.stopPropagation()}
              >
                <CloseCrossSvg />
              </button>

              {activeTurnNuanceItems.length > 0 ? (
                <ul className="pia-nuance-list">
                  {activeTurnNuanceItems.map((item, idx) => (
                    <li
                      key={`${activeTurn.id}-${idx}`}
                      className={`pia-nuance-item is-tone-${item.color}${hoveredNuanceIdx === idx ? ' is-hovered' : ''}`}
                      onMouseEnter={() => setHoveredNuanceIdx(idx)}
                      onMouseLeave={() => setHoveredNuanceIdx(null)}
                    >
                      <span className="pia-nuance-chip" lang="en">
                        {item.phrase}
                      </span>
                      <p className="pia-nuance-item-note">{item.text}</p>
                      {item.example && (
                        <p className="pia-nuance-item-example">
                          <span className="pia-nuance-ex-arrow" aria-hidden="true">→</span>
                          <span className="pia-nuance-ex-en" lang="en">{item.example}</span>
                          {item.exampleMeaning && (
                            <span className="pia-nuance-ex-sub" lang={lang}>
                              {item.exampleMeaning}
                            </span>
                          )}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="pia-nuance-popup-text">
                  {renderRichInline(activeTurnNuance)}
                </p>
              )}
            </aside>
          )}
          {isSpeechActive && (
            <span
              ref={syncBarRef}
              className="pia-caption-progress"
              style={{ transform: 'scaleX(0.04)' }}
              aria-hidden="true"
            />
          )}
          {!textMessage ? (
            <button
              id={`line-${activeTurn.id}`}
              type="button"
              className={`pia-cinema-caption${isSpeechActive ? ' is-speaking-now' : ''}${highlightedLineId === activeTurn.id ? ' is-focused-line' : ''}`}
              data-speaker-side={activeTurn.side}
              aria-labelledby={`${captionId}-speaker ${captionId}-en`}
              aria-describedby={activeTurnMeaning ? `${captionId}-meaning` : undefined}
              {...warm(activeTurn.id, activeTurn.spokenText)}
              onClick={handleReplayCurrentLine}
            >
              <span className="pia-caption-speaker" id={`${captionId}-speaker`} lang="en">{activeTurn.who}</span>
              <span className="pia-caption-english" id={`${captionId}-en`} lang="en">
                {bubbleSentences.map((sentence, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && ' '}
                    <span className={index === activeSentenceIdx ? 'is-current-sentence' : undefined}>
                      {nuanceOpen && activeTurn.nuanceItems?.length
                        ? renderNuanceColorCodedSentence(
                            sentence,
                            activeTurn.nuanceItems,
                            hoveredNuanceIdx,
                            setHoveredNuanceIdx
                          )
                        : renderSubtleHighlights(sentence, activeTurn.highlights)}
                    </span>
                  </React.Fragment>
                ))}
              </span>
              {activeTurnMeaning && (
                <span className="pia-caption-meaning" id={`${captionId}-meaning`} lang={lang}>
                  {activeTurnMeaning}
                </span>
              )}
            </button>
          ) : (
            activeTurnMeaning && (
              <p className="pia-caption-meaning pia-message-meaning" id={`${captionId}-meaning`} lang={lang}>
                {activeTurnMeaning}
              </p>
            )
          )}
          <div className="pia-caption-controls">
            <button
              type="button"
              className="pia-caption-replay"
              id={`${captionId}-replay`}
              lang={lang}
              {...warm(activeTurn.id, activeTurn.spokenText)}
              onClick={handleReplayCurrentLine}
            >
              <ReplayLineSvg />
              <span className="pia-caption-replay-copy">{replayLabel}</span>
            </button>
            {hasSceneNuance && (
              <button
                ref={nuanceBtnRef}
                type="button"
                className={`pia-caption-replay pia-caption-nuance-btn${nuanceOpen ? ' is-active' : ''}`}
                id={`${captionId}-nuance`}
                lang={lang}
                aria-pressed={nuanceOpen}
                aria-expanded={nuanceOpen}
                aria-controls={nuanceOpen && hasActiveNuance ? `${captionId}-nuance-card` : undefined}
                aria-label={nuanceOpen ? nuanceCopy.hideTitle : nuanceCopy.showTitle}
                title={nuanceOpen ? nuanceCopy.hideTitle : nuanceCopy.showTitle}
                onClick={handleToggleNuance}
              >
                <NuanceSparkSvg size={14} />
                <span className="pia-caption-nuance-copy">{nuanceCopy.label}</span>
              </button>
            )}
            {lineStepper}
          </div>
        </div>
      )}

      {audioUnavailable && <p className="pia-caption-audio-notice" role="status">{audioUnavailableLabel}</p>}
      {!textMessage && (
        <details className="pia-caption-transcript">
          <summary>
            <span>{transcriptLabel}</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </summary>
          {renderTranscript()}
        </details>
      )}
      {noteText && (
        <p className="pia-clean-note">
          <strong>{ui.noteLabel}:</strong> {renderRichInline(noteText)}
        </p>
      )}
    </article>
  );
};
