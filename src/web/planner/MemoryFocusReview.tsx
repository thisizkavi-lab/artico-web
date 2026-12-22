import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type {
  LessonData,
  PracticePhraseItem,
  SpotSceneKey,
  SupportLang,
} from '../social-fluency/types/course';
import { fetchLesson } from '../social-fluency/lib/data';
import { socialChapterTitle } from '../social-fluency/navigationLabels';
import {
  loadRecordingGroup,
  socialRecordingGroup,
} from '../recordedCourseAudio';
import {
  createPracticePlayback,
  idle,
  practiceRecordingText,
  preparePracticeRecording,
} from '../social-fluency/lib/practicePlayback';
import { createPracticeVoice, emptyVoice } from '../social-fluency/lib/practiceVoice';
import {
  PracticeItemArtwork,
  resolvePhraseSpotVisual,
} from '../social-fluency/components/practice/practiceVisuals';
import { setIOSChromeHidden, triggerIOSHaptic } from '../iosCourseHost';
import { useLearnerStore } from '../social-fluency/lib/store';
import { useLearnerVoiceGender } from '../voicePreference';
import { adaptTextForVoice } from '../voiceGenderText';
import { recordRecall } from './schedule';
import {
  cardRetrievability,
  computePaceProfile,
  diffDayKeys,
  formatIntervalDays,
  fsrsRatingToLegacy,
  lessonNumberFromPhraseId,
  localDayKey,
  previewFsrsRatings,
  type FsrsCard,
  type FsrsRating,
} from './fsrs';
import { MemoryForecastCard, MEMORY_FORECAST_COPY } from './MemoryForecastCard';
import { LanguageSelector } from '../Language';
import './memory-focus-review.css';

export interface MemoryFocusReviewProps {
  /** Ordered phrase IDs to review in this session */
  phraseIds: string[];
  /** Calendar date used for review scheduling (defaults to local today; prototype preview can pass tomorrow) */
  reviewDay?: string;
  /** Optional label badge when running an early prototype preview */
  previewMode?: boolean;
  /** Optional lesson number context if single-chapter review */
  lessonNumber?: number;
  lang: SupportLang;
  onClose: () => void;
}

const REVIEW_COPY: Record<
  SupportLang,
  {
    badge: string;
    previewBadge: string;
    exit: string;
    promptInstruction: string;
    showAnswer: string;
    hintButton: string;
    listen: string;
    stop: string;
    slow: string;
    recordVoice: string;
    stopRecording: string;
    playMyVoice: string;
    typicalReply: string;
    howDidItFeel: string;
    ratings: Record<FsrsRating, { label: string; sub: string }>;
    newConsolidation: string;
    recallWindow: (daysAgo: number, pct: number) => string;
    doneTitle: string;
    doneSub: (reviewed: number, clean: number) => string;
    reviewedLabel: string;
    cleanRecallLabel: string;
    paceLabel: string;
    doneButton: string;
    loading: string;
    loadError: string;
    retry: string;
    dialogAria: string;
  }
> = {
  en: {
    badge: 'Memory Review',
    previewBadge: 'Day-1 Preview',
    exit: 'Exit review',
    promptInstruction: 'Say the natural English expression aloud from memory, then check.',
    showAnswer: 'Show answer',
    hintButton: 'Hint',
    listen: 'Listen',
    stop: 'Stop',
    slow: '0.8×',
    recordVoice: 'Record',
    stopRecording: 'Stop rec',
    playMyVoice: 'My voice',
    typicalReply: 'Natural reply',
    howDidItFeel: 'How did it feel to say?',
    ratings: {
      1: { label: 'Needs practice', sub: 'Review soon' },
      2: { label: 'Getting closer', sub: 'Keep building' },
      3: { label: 'Getting closer', sub: 'Steady pace' },
      4: { label: 'Easy to say', sub: 'Feels natural' },
    },
    newConsolidation: 'Day-1 consolidation',
    recallWindow: (d, pct) =>
      d <= 0 ? `Stability check · ${pct}% recall` : `Last seen ${d}d ago · ${pct}% recall`,
    doneTitle: 'Recall session complete',
    doneSub: (reviewed, clean) =>
      `You retrieved ${reviewed} expressions (${clean} recalled cleanly). Your schedule has adjusted to your pace.`,
    reviewedLabel: 'Reviewed',
    cleanRecallLabel: 'Clean recall',
    paceLabel: 'Memory pace',
    doneButton: 'Done',
    loading: 'Preparing your recall card…',
    loadError: 'Could not load this phrase right now.',
    retry: 'Try again',
    dialogAria: 'Spaced Repetition Focus Review',
  },
  ja: {
    badge: '記憶レビュー',
    previewBadge: '翌日プレビュー',
    exit: '終了',
    promptInstruction: 'まず記憶を頼りに英語で声に出してから、答えを確認しましょう。',
    showAnswer: '答えを見る',
    hintButton: 'ヒント',
    listen: '聞く',
    stop: '停止',
    slow: '0.8倍',
    recordVoice: '録音',
    stopRecording: '録音停止',
    playMyVoice: '自分の声',
    typicalReply: '自然な返答例',
    howDidItFeel: '声に出してみてどうでしたか？',
    ratings: {
      1: { label: 'まだ難しい', sub: '早めに復習' },
      2: { label: 'もう少し', sub: '定着させる' },
      3: { label: 'もう少し', sub: 'いいペース' },
      4: { label: '言える！', sub: '自然に出た' },
    },
    newConsolidation: '初回定着チェック',
    recallWindow: (d, pct) =>
      d <= 0 ? `記憶定着チェック · 推定${pct}%` : `${d}日ぶり · 推定記憶率 ${pct}%`,
    doneTitle: '記憶レビュー完了',
    doneSub: (reviewed, clean) =>
      `${reviewed}フレーズを復習しました（スムーズに想起：${clean}件）。あなたのペースに合わせて次回間隔を更新しました。`,
    reviewedLabel: '復習数',
    cleanRecallLabel: 'スムーズ想起',
    paceLabel: '定着ペース',
    doneButton: '完了',
    loading: 'カードを準備しています…',
    loadError: 'このフレーズを読み込めませんでした。',
    retry: '再試行',
    dialogAria: 'フォーカス記憶レビュー',
  },
  ne: {
    badge: 'स्मरण रिभ्यु',
    previewBadge: 'पहिलो दिनको पूर्वावलोकन',
    exit: 'बन्द गर्नुहोस्',
    promptInstruction: 'पहिले सम्झेर अङ्ग्रेजीमा स्वरले बोल्नुहोस्, अनि उत्तर हेर्नुहोस्।',
    showAnswer: 'उत्तर हेर्नुहोस्',
    hintButton: 'सङ्केत',
    listen: 'सुन्नुहोस्',
    stop: 'रोक्नुहोस्',
    slow: '0.8×',
    recordVoice: 'रेकर्ड',
    stopRecording: 'रोक्नुहोस्',
    playMyVoice: 'मेरो आवाज',
    typicalReply: 'स्वाभाविक जवाफ',
    howDidItFeel: 'भन्न कस्तो लाग्यो?',
    ratings: {
      1: { label: 'अझै अभ्यास चाहिन्छ', sub: 'फेरि छिट्टै' },
      2: { label: 'बानी पर्दैछ', sub: 'स्थिर गति' },
      3: { label: 'बानी पर्दैछ', sub: 'राम्रो सुधार' },
      4: { label: 'सजिलै भन्न सक्छु', sub: 'स्वाभाविक भयो' },
    },
    newConsolidation: 'पहिलो दिनको अभ्यास',
    recallWindow: (d, pct) =>
      d <= 0 ? `स्मरण जाँच · ${pct}%` : `${d} दिनअघि · स्मरण ${pct}%`,
    doneTitle: 'स्मरण सत्र पूरा भयो',
    doneSub: (reviewed, clean) =>
      `${reviewed} वाक्यांश दोहोर्‍याइयो (${clean} सहजै सम्झियो)। तपाईंको गतिअनुसार अर्को मिति अद्यावधिक भयो।`,
    reviewedLabel: 'दोहोर्‍याइएको',
    cleanRecallLabel: 'सहज स्मरण',
    paceLabel: 'गति',
    doneButton: 'सकियो',
    loading: 'कार्ड लोड हुँदैछ…',
    loadError: 'यो वाक्यांश लोड हुन सकेन।',
    retry: 'फेरि प्रयास',
    dialogAria: 'फोकस स्मरण रिभ्यु',
  },
  zh: {
    badge: '记忆复习',
    previewBadge: '次日预览',
    exit: '退出复习',
    promptInstruction: '先凭记忆大声说出自然的英语表达，再核对答案。',
    showAnswer: '查看答案',
    hintButton: '提示',
    listen: '收听',
    stop: '停止',
    slow: '0.8×',
    recordVoice: '录音',
    stopRecording: '停止录音',
    playMyVoice: '我的声音',
    typicalReply: '常见回应',
    howDidItFeel: '说起来感觉怎么样？',
    ratings: {
      1: { label: '还要多练', sub: '尽快巩固' },
      2: { label: '快熟悉了', sub: '稳步加深' },
      3: { label: '快熟悉了', sub: '节奏刚好' },
      4: { label: '很顺口！', sub: '自然脱口而出' },
    },
    newConsolidation: '首日巩固回忆',
    recallWindow: (d, pct) =>
      d <= 0 ? `稳定度检测 · 记忆率 ${pct}%` : `${d} 天前看过 · 记忆率 ${pct}%`,
    doneTitle: '本次记忆复习已完成',
    doneSub: (reviewed, clean) =>
      `共复习 ${reviewed} 条表达（顺利回忆 ${clean} 条）。系统已按你的节奏更新下次复习间隔。`,
    reviewedLabel: '已复习',
    cleanRecallLabel: '顺利回忆',
    paceLabel: '记忆节奏',
    doneButton: '完成',
    loading: '正在加载复习卡片…',
    loadError: '暂时无法加载该表达。',
    retry: '重试',
    dialogAria: '专注间隔重复复习',
  },
  ko: {
    badge: '기억 복습',
    previewBadge: '다음 날 미리보기',
    exit: '종료',
    promptInstruction: '먼저 기억으로 영어를 소리 내어 말한 뒤 정답을 확인해 보세요.',
    showAnswer: '정답 보기',
    hintButton: '힌트',
    listen: '듣기',
    stop: '정지',
    slow: '0.8×',
    recordVoice: '녹음',
    stopRecording: '녹음 정지',
    playMyVoice: '내 목소리',
    typicalReply: '자연스러운 대답',
    howDidItFeel: '말해 보니 어땠나요?',
    ratings: {
      1: { label: '더 연습할래요', sub: '곧 다시 복습' },
      2: { label: '익숙해지는 중', sub: '꾸준히 익히기' },
      3: { label: '익숙해지는 중', sub: '좋은 속도' },
      4: { label: '편하게 말해요!', sub: '자연스러워요' },
    },
    newConsolidation: '첫날 정착 복습',
    recallWindow: (d, pct) =>
      d <= 0 ? `기억 점검 · 유지율 ${pct}%` : `${d}일 전 학습 · 유지율 ${pct}%`,
    doneTitle: '기억 복습 완료',
    doneSub: (reviewed, clean) =>
      `${reviewed}개 표현을 복습했어요 (${clean}개 자연스럽게 회상). 내 속도에 맞춰 다음 간격이 조정되었습니다.`,
    reviewedLabel: '복습함',
    cleanRecallLabel: '자연 회상',
    paceLabel: '기억 속도',
    doneButton: '완료',
    loading: '복습 카드를 준비 중…',
    loadError: '이 표현을 불러올 수 없었습니다.',
    retry: '다시 시도',
    dialogAria: '집중 간격 반복 복습',
  },
};

function redactTargetPhrase(cue: string, target: string): string {
  if (!cue || !target) return cue;
  const escaped = target.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return cue
    .replace(new RegExp(`["“']?${escaped}["”']?`, 'gi'), '“___”')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const SHORT_GLUE = new Set(['a', 'an', 'the', 'to', 'of', 'in', 'on', 'at', 'i', 'it', 'is', 'be', 'do', 'so', 'or', 'my', 'me', 'up']);

function maskWord(token: string): string {
  const lead = token.match(/^[^A-Za-z0-9']+/)?.[0] ?? '';
  const trail = token.match(/[^A-Za-z0-9']+$/)?.[0] ?? '';
  return `${lead}___${trail}`;
}

function buildScaffoldHint(target: string): string {
  const words = target.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  if (words.length === 1) {
    const w = words[0]!;
    const trail = w.match(/[^A-Za-z0-9']+$/)?.[0] ?? '';
    const core = trail ? w.slice(0, -trail.length) : w;
    const keep = Math.max(2, Math.ceil(core.length * 0.4));
    return `${core.slice(0, keep)}___${trail}`;
  }
  if (words.length === 2) {
    return `${words[0]} ${maskWord(words[1]!)}`;
  }
  if (words.length <= 4) {
    return words.map((w, i) => (i === 0 || i === words.length - 1 ? w : maskWord(w))).join(' ');
  }
  // 5+ words: show start word, a meaningful middle anchor word, and ending word
  const midTarget = Math.floor(words.length / 2);
  let midIdx = midTarget;
  const cleanWord = (w: string) => w.toLowerCase().replace(/[^a-z']/g, '');
  if (SHORT_GLUE.has(cleanWord(words[midIdx]!))) {
    const candidates = [midTarget - 1, midTarget + 1, midTarget - 2, midTarget + 2].filter(
      (i) => i > 0 && i < words.length - 1
    );
    const better = candidates.find((i) => !SHORT_GLUE.has(cleanWord(words[i]!)));
    if (better !== undefined) midIdx = better;
  }
  return words
    .map((w, i) => (i === 0 || i === midIdx || i === words.length - 1 ? w : maskWord(w)))
    .join(' ');
}

function buildCuePrompt(
  phrase: PracticePhraseItem,
  lang: SupportLang,
  revealed: boolean,
  voiceGender: 'female' | 'male'
): { primary: string; secondary: string | null; firstWordHint: string } {
  const target =
    phrase.practiceKind === 'vocab'
      ? phrase.vocabWord || phrase.en
      : adaptTextForVoice(phrase.id, voiceGender, phrase.en);
  const firstWordHint = buildScaffoldHint(target);

  const localizedMeaning = phrase.meaning?.[lang]?.trim() || '';
  const localizedCue = phrase.contextCue?.[lang]?.trim() || phrase.contextCue?.en?.trim() || '';
  const safeCue = revealed ? localizedCue : redactTargetPhrase(localizedCue, target);

  if (lang !== 'en' && localizedMeaning && localizedMeaning.toLowerCase() !== target.toLowerCase()) {
    return {
      primary: localizedMeaning,
      secondary: safeCue || null,
      firstWordHint,
    };
  }

  // English-only mode: avoid leaking the target phrase verbatim before reveal
  const safeMeaningEn =
    phrase.meaning?.en &&
    phrase.meaning.en.trim().toLowerCase() !== target.trim().toLowerCase()
      ? phrase.meaning.en.trim()
      : '';
  const safeCueEn = safeCue;

  if (safeMeaningEn) {
    const rest =
      safeCueEn && !safeCueEn.toLowerCase().startsWith(safeMeaningEn.toLowerCase())
        ? safeCueEn
        : safeCueEn.slice(safeMeaningEn.length).replace(/^[\s\-–—:]+/, '').trim();
    return {
      primary: safeMeaningEn,
      secondary: rest || null,
      firstWordHint,
    };
  }

  return {
    primary: safeCueEn || phrase.sectionLabel?.[lang] || phrase.sectionLabel?.en || 'Recall the expression',
    secondary: null,
    firstWordHint,
  };
}

export const MemoryFocusReview: React.FC<MemoryFocusReviewProps> = ({
  phraseIds,
  reviewDay,
  previewMode = false,
  lessonNumber,
  lang,
  onClose,
}) => {
  const copy = REVIEW_COPY[lang] ?? REVIEW_COPY.en;
  const forecastCopy = MEMORY_FORECAST_COPY[lang] ?? MEMORY_FORECAST_COPY.en;
  const { memoryCards, recordMemoryReview } = useLearnerStore();
  const [learnerVoiceGender] = useLearnerVoiceGender();

  // Freeze queue at session start so updating a card's due date never shifts mid-session indices
  const [queue] = useState<string[]>(() => [...phraseIds]);
  const effectiveDay = reviewDay || localDayKey();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [hintShown, setHintShown] = useState(false);
  const [slowMode, setSlowMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryNonce, setRetryNonce] = useState(0);

  const [phrase, setPhrase] = useState<PracticePhraseItem | null>(null);
  const [nextPhrase, setNextPhrase] = useState<PracticePhraseItem | null>(null);
  const [audio, setAudio] = useState(idle);
  const [voice, setVoice] = useState(emptyVoice);
  const [sessionStats, setSessionStats] = useState<{ reviewed: number; clean: number }>({
    reviewed: 0,
    clean: 0,
  });

  const lessonCacheRef = useRef<Map<number, LessonData>>(new Map());
  const isComplete = index >= queue.length;
  const currentId = !isComplete ? queue[index] : null;
  const currentChapter = currentId ? lessonNumberFromPhraseId(currentId) ?? lessonNumber ?? 1 : lessonNumber ?? 1;

  // Lock background scroll & apply full-shell frosted blur cleanly
  useEffect(() => {
    const hadFocusAttr = document.documentElement.dataset.articoFocus === 'active';
    const prevBodyOverflow = document.body.style.overflow;
    const viewport = document.querySelector<HTMLElement>('.aw-viewport');
    const prevViewportOverflow = viewport ? viewport.style.overflow : '';

    document.body.style.overflow = 'hidden';
    if (viewport) viewport.style.overflow = 'hidden';
    document.documentElement.dataset.articoFocus = 'active';

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      if (viewport) viewport.style.overflow = prevViewportOverflow;
      if (!hadFocusAttr && !document.querySelector('.fm-overlay')) {
        delete document.documentElement.dataset.articoFocus;
      }
    };
  }, []);

  // Load current phrase + preload studio audio group + next card audio
  useEffect(() => {
    if (!currentId) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setLoadFailed(false);
    setRevealed(false);
    setHintShown(false);

    const loadLesson = async (num: number): Promise<LessonData> => {
      const cached = lessonCacheRef.current.get(num);
      if (cached) return cached;
      const fetched = await fetchLesson(num);
      lessonCacheRef.current.set(num, fetched);
      return fetched;
    };

    void Promise.all([
      loadRecordingGroup(socialRecordingGroup(currentChapter)),
      loadLesson(currentChapter),
    ])
      .then(([, lessonData]) => {
        if (cancelled) return;
        const found = lessonData.practicePhrases.find((p) => p.id === currentId) ?? null;
        if (!found) {
          setLoadFailed(true);
          setPhrase(null);
        } else {
          setPhrase(found);
          preparePracticeRecording(found);
        }
        setLoading(false);

        // Preload next card in queue
        const nextId = queue[index + 1];
        if (nextId) {
          const nextCh = lessonNumberFromPhraseId(nextId);
          if (nextCh) {
            void loadRecordingGroup(socialRecordingGroup(nextCh));
            void loadLesson(nextCh).then((nextLesson) => {
              if (cancelled) return;
              const nf = nextLesson.practicePhrases.find((p) => p.id === nextId) ?? null;
              setNextPhrase(nf);
              if (nf) preparePracticeRecording(nf);
            });
          }
        } else {
          setNextPhrase(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoadFailed(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [currentId, currentChapter, index, queue, retryNonce]);

  const targetSpoken = phrase ? practiceRecordingText(phrase, learnerVoiceGender) : '';

  const player = useMemo(
    () => createPracticePlayback(`practice-${phrase?.id ?? 'none'}`, targetSpoken, setAudio),
    [phrase?.id, targetSpoken]
  );
  const recorder = useMemo(() => createPracticeVoice(player.stop, setVoice), [player]);

  const stopAllAudio = useCallback(() => {
    player.stop();
    recorder.clear();
  }, [player, recorder]);

  useEffect(() => {
    player.configure(slowMode ? 0.8 : 1.0, false);
  }, [player, slowMode]);

  useEffect(() => {
    return () => {
      stopAllAudio();
    };
  }, [stopAllAudio]);

  // Auto-play studio audio once on reveal for natural ear-to-voice calibration
  useEffect(() => {
    if (revealed && targetSpoken) {
      recorder.interrupt();
      player.toggleListen(true);
    }
  }, [revealed, targetSpoken, player, recorder]);

  useEffect(() => {
    if (nextPhrase) preparePracticeRecording(nextPhrase);
  }, [nextPhrase]);

  const pace = useMemo(() => computePaceProfile(memoryCards), [memoryCards]);
  const currentCard: FsrsCard | undefined = currentId ? memoryCards[currentId] : undefined;

  const ratingPreviews = useMemo(() => {
    if (!currentId) return null;
    return previewFsrsRatings(
      currentCard,
      currentId,
      currentChapter,
      effectiveDay,
      pace.multiplier
    );
  }, [currentCard, currentId, currentChapter, effectiveDay, pace.multiplier]);

  const handleRate = useCallback(
    (rating: FsrsRating) => {
      if (!currentId) return;
      triggerIOSHaptic(rating >= 4 ? 'success' : rating >= 3 ? 'selection' : 'light');
      stopAllAudio();
      recordMemoryReview(currentId, rating, currentChapter, effectiveDay);
      recordRecall(currentId, fsrsRatingToLegacy(rating), effectiveDay);
      setSessionStats((prev) => ({
        reviewed: prev.reviewed + 1,
        clean: prev.clean + (rating >= 3 ? 1 : 0),
      }));
      setRevealed(false);
      setHintShown(false);
      setPhrase(null);
      setIndex((i) => i + 1);
    },
    [currentId, currentChapter, effectiveDay, recordMemoryReview, stopAllAudio]
  );

  // Hide native iOS bottom tab bar while full-screen Memory Review is open
  useEffect(() => {
    setIOSChromeHidden(true);
    return () => setIOSChromeHidden(false);
  }, []);

  // Keyboard shortcuts: Esc closes, Space/Enter reveals, 1-4 rates after reveal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        stopAllAudio();
        onClose();
        return;
      }

      if (isComplete || loading || !phrase) return;

      if (!revealed && (e.code === 'Space' || e.key === 'Enter')) {
        if (target?.tagName === 'BUTTON') return;
        e.preventDefault();
        setRevealed(true);
        return;
      }

      if (revealed) {
        if (e.key === '1') {
          e.preventDefault();
          handleRate(1);
        } else if (e.key === '2') {
          e.preventDefault();
          handleRate(3);
        } else if (e.key === '3') {
          e.preventDefault();
          handleRate(4);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleRate, isComplete, loading, onClose, phrase, revealed, stopAllAudio]);

  const portalHost =
    (typeof document !== 'undefined' && document.querySelector('.aw-app')) ||
    (typeof document !== 'undefined' ? document.body : null);

  if (!portalHost) return null;

  const progressPct = isComplete
    ? 100
    : Math.round(((index + (revealed ? 0.5 : 0)) / Math.max(1, queue.length)) * 100);

  const chapterLabel = `${String(currentChapter).padStart(2, '0')} · ${socialChapterTitle(
    currentChapter,
    lang
  )}`;

  const promptInfo = phrase ? buildCuePrompt(phrase, lang, revealed, learnerVoiceGender) : null;
  const spotVisual = phrase
    ? resolvePhraseSpotVisual(phrase, index, currentChapter, new Set<SpotSceneKey>())
    : null;

  const memoryStateLabel = (() => {
    if (!currentCard || currentCard.reps === 0) return copy.newConsolidation;
    const daysAgo = Math.max(0, diffDayKeys(currentCard.last, effectiveDay));
    const pct = Math.round(cardRetrievability(currentCard, effectiveDay) * 100);
    return copy.recallWindow(daysAgo, pct);
  })();

  const recording = voice.status === 'recordingVoice';
  const requesting = voice.status === 'micRequest';
  const playingVoice = voice.status === 'playingVoice';
  const isPlayingModel = audio.mode === 'listen';

  return createPortal(
    <div
      className="mfr-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={copy.dialogAria}
      lang={lang}
    >
      <header className="mfr-topbar">
        <div className="mfr-topbar-inner">
          <div className="mfr-topbar-left">
            <span className="mfr-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
              <span>{copy.badge}</span>
            </span>
            {previewMode && <span className="mfr-preview-chip">{copy.previewBadge}</span>}
            {!isComplete && <span className="mfr-chapter-name">{chapterLabel}</span>}
          </div>

          <div className="mfr-topbar-right">
            <LanguageSelector />
            {!isComplete && (
              <span className="mfr-counter" aria-live="polite">
                {index + 1} / {queue.length}
              </span>
            )}
            <button
              type="button"
              className="mfr-exit-btn"
              onClick={() => {
                stopAllAudio();
                onClose();
              }}
              title={`${copy.exit} (Esc)`}
            >
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="m5 5 10 10M5 15 15 5" />
              </svg>
              <span>{copy.exit}</span>
            </button>
          </div>
        </div>
        <div className="mfr-progress-track" aria-hidden="true">
          <div className="mfr-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </header>

      <div className="mfr-stage-scroll">
        <div className="mfr-stage-inner">
          {isComplete ? (
            <section className="mfr-card mfr-summary-card">
              <div className="mfr-done-icon" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </div>
              <h2>{copy.doneTitle}</h2>
              <p className="mfr-done-sub">
                {copy.doneSub(sessionStats.reviewed, sessionStats.clean)}
              </p>

              <div className="mfr-summary-stats">
                <div>
                  <span>{copy.reviewedLabel}</span>
                  <strong>{sessionStats.reviewed}</strong>
                </div>
                <div>
                  <span>{copy.cleanRecallLabel}</span>
                  <strong>
                    {sessionStats.reviewed > 0
                      ? `${Math.round((sessionStats.clean / sessionStats.reviewed) * 100)}%`
                      : '—'}
                  </strong>
                </div>
                <div>
                  <span>{copy.paceLabel}</span>
                  <strong>{forecastCopy.paceLabels[pace.status]}</strong>
                </div>
              </div>

              <MemoryForecastCard
                cards={memoryCards}
                today={localDayKey()}
                lang={lang}
                lessonFilter={lessonNumber}
                compact
              />

              <button
                type="button"
                className="mfr-primary-btn mfr-done-btn"
                onClick={onClose}
              >
                {copy.doneButton}
              </button>
            </section>
          ) : loading ? (
            <section className="mfr-card mfr-loading-card" role="status">
              <p>{copy.loading}</p>
            </section>
          ) : loadFailed || !phrase || !promptInfo ? (
            <section className="mfr-card mfr-loading-card" role="alert">
              <p>{copy.loadError}</p>
              <button
                type="button"
                className="mfr-secondary-btn"
                onClick={() => setRetryNonce((n) => n + 1)}
              >
                {copy.retry}
              </button>
            </section>
          ) : (
            <article key={phrase.id} className="mfr-card mfr-recall-card">
              <div className="mfr-card-meta">
                <span className="mfr-section-tag">
                  {phrase.sectionNumber ? `${phrase.sectionNumber} · ` : ''}
                  {phrase.sectionLabel?.[lang] || phrase.sectionLabel?.en || chapterLabel}
                </span>
                <span className="mfr-memory-pill">{memoryStateLabel}</span>
              </div>

              {spotVisual && (
                <div className="mfr-art-wrap" aria-hidden="true">
                  <PracticeItemArtwork
                    item={phrase}
                    scene={spotVisual.scene}
                    seed={spotVisual.seed}
                    className="mfr-artwork"
                  />
                </div>
              )}

              <div className="mfr-prompt-block">
                <p className="mfr-prompt-primary">{promptInfo.primary}</p>
                {promptInfo.secondary && (
                  <p className="mfr-prompt-secondary">{promptInfo.secondary}</p>
                )}
              </div>

              {!revealed ? (
                <div className="mfr-pre-reveal">
                  <p className="mfr-instruction">{copy.promptInstruction}</p>

                  {hintShown && (
                    <p className="mfr-hint-chip" lang="en">
                      {promptInfo.firstWordHint}
                    </p>
                  )}

                  <div className="mfr-pre-actions">
                    {!hintShown && (
                      <button
                        type="button"
                        className="mfr-ghost-btn"
                        onClick={() => setHintShown(true)}
                      >
                        {copy.hintButton}
                      </button>
                    )}

                    <button
                      type="button"
                      className={`mfr-secondary-btn${recording ? ' is-recording' : ''}`}
                      aria-pressed={recording}
                      onClick={recorder.toggleRecord}
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                        <rect x="8.5" y="2" width="7" height="12" rx="3.5" />
                        <path d="M5 10.5a7 7 0 0 0 14 0M12 18v4M9 22h6" />
                      </svg>
                      <span>{recording || requesting ? copy.stopRecording : copy.recordVoice}</span>
                    </button>

                    <button
                      type="button"
                      className="mfr-primary-btn"
                      onClick={() => setRevealed(true)}
                    >
                      <span>{copy.showAnswer}</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mfr-revealed">
                  <div className="mfr-answer-box">
                    <h2 className="mfr-answer-en" lang="en">
                      {phrase.practiceKind === 'vocab'
                        ? phrase.vocabWord || phrase.en
                        : adaptTextForVoice(phrase.id, learnerVoiceGender, phrase.en)}
                    </h2>
                    {phrase.coupledReply?.en && (
                      <p className="mfr-coupled-reply">
                        <span>{copy.typicalReply}:</span>{' '}
                        <strong lang="en">“{phrase.coupledReply.en}”</strong>
                      </p>
                    )}
                  </div>

                  <div className="mfr-audio-bar">
                    <button
                      type="button"
                      className={`mfr-audio-btn is-main${isPlayingModel ? ' is-playing' : ''}`}
                      onClick={() => {
                        recorder.interrupt();
                        player.toggleListen();
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
                        {isPlayingModel ? (
                          <rect x="1.5" y="1.5" width="9" height="9" rx="1.25" />
                        ) : (
                          <path d="M1.5.5v11L11 6Z" />
                        )}
                      </svg>
                      <span>{isPlayingModel ? copy.stop : copy.listen}</span>
                    </button>

                    <button
                      type="button"
                      className={`mfr-audio-btn${slowMode ? ' is-active' : ''}`}
                      aria-pressed={slowMode}
                      aria-label={slowMode ? 'Speed 0.8x' : 'Speed 1x'}
                      onClick={() => setSlowMode((v) => !v)}
                    >
                      {slowMode ? copy.slow : '1×'}
                    </button>

                    <button
                      type="button"
                      className={`mfr-audio-btn${recording ? ' is-recording' : ''}`}
                      aria-pressed={recording}
                      onClick={recorder.toggleRecord}
                    >
                      <span>{recording || requesting ? copy.stopRecording : copy.recordVoice}</span>
                    </button>

                    {voice.hasClip && (
                      <button
                        type="button"
                        className={`mfr-audio-btn${playingVoice ? ' is-playing' : ''}`}
                        disabled={recording || requesting}
                        onClick={recorder.togglePlayback}
                      >
                        <span>{playingVoice ? copy.stop : copy.playMyVoice}</span>
                      </button>
                    )}
                  </div>

                  <div className="mfr-rating-section">
                    <p className="mfr-rating-prompt">{copy.howDidItFeel}</p>
                    <div className="mfr-rating-grid" role="group" aria-label={copy.howDidItFeel}>
                      {(
                        [
                          { rating: 1 as FsrsRating, keyNum: 1, tone: 'needs-work' },
                          { rating: 3 as FsrsRating, keyNum: 2, tone: 'practicing' },
                          { rating: 4 as FsrsRating, keyNum: 3, tone: 'comfortable' },
                        ] as const
                      ).map(({ rating: r, keyNum, tone }) => {
                        const preview = ratingPreviews?.[r];
                        const intervalLabel = preview
                          ? formatIntervalDays(preview.intervalDays, lang)
                          : '';
                        return (
                          <button
                            key={r}
                            type="button"
                            className={`mfr-rate-btn is-rate-${r} is-tone-${tone}`}
                            onClick={() => handleRate(r)}
                          >
                            <span className="mfr-rate-top">
                              <span className={`mfr-rate-dot is-${tone}`} aria-hidden="true" />
                              <strong>{copy.ratings[r].label}</strong>
                              <kbd className="mfr-rate-key" aria-hidden="true">{keyNum}</kbd>
                            </span>
                            <span className="mfr-rate-interval">{intervalLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </article>
          )}
        </div>
      </div>
    </div>,
    portalHost
  );
};
