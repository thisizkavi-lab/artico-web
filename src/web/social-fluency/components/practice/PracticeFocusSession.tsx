import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { triggerIOSHaptic } from '../../../iosCourseHost';
import type {
  AdjacentLessonLink,
  PhraseRating,
  PracticePhraseItem,
  SpotSceneKey,
  SupportLang,
} from '../../types/course';
import { rememberPractice } from '../../lib/resume.js';
import PracticeSpeedControl, { clampPracticeRate } from './PracticeSpeedControl';
import { useLessonWording } from '../../lib/socialWording';
import { createPracticeVoice, emptyVoice } from '../../lib/practiceVoice';
import {
  createPracticePlayback, idle, practiceRecordingText, preparePracticeRecording,
} from '../../lib/practicePlayback';
import { useLearnerVoiceGender } from '../../../voicePreference';
import { adaptTextForVoice } from '../../../voiceGenderText';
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
  sourceLineId?: string | null;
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

const SPEED_STORAGE_KEY = 'artico-practice-speed:v1';
function readInitialRate(): number {
  if (typeof window === 'undefined') return 1.0;
  try {
    const raw = window.localStorage.getItem(SPEED_STORAGE_KEY);
    if (!raw) return 1.0;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? clampPracticeRate(parsed) : 1.0;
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

const PlaybackSvg: React.FC<{ stop: boolean }> = ({ stop }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
    {stop ? <rect x="1.5" y="1.5" width="9" height="9" rx="1.25" /> : <path d="M1.5.5v11L11 6Z" />}
  </svg>
);

const MicSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <rect x="8.5" y="2" width="7" height="12" rx="3.5" />
    <path d="M5 10.5a7 7 0 0 0 14 0M12 18v4M9 22h6" />
  </svg>
);

export const PracticeFocusSession: React.FC<PracticeFocusSessionProps> = ({
  lessonNumber,
  lang,
  sessionItems,
  initialIndex = 0,
  sourceLineId,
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
  const ui = useLessonWording(lang);
  const [learnerVoiceGender] = useLearnerVoiceGender();
  const safeInitialIndex =
    initialIndex >= 0 && initialIndex < sessionItems.length ? initialIndex : 0;

  const [index, setIndex] = useState<number>(safeInitialIndex);
  const phraseId = React.useId();
  const [hidden, setHidden] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const [audio, setAudio] = useState(idle);
  const [voice, setVoice] = useState(emptyVoice);
  const [speakingPause, setSpeakingPause] = useState(false);

  const [speechRate, setSpeechRate] = useState<number>(readInitialRate);
  const [speedOpen, setSpeedOpen] = useState<boolean>(false);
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
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SPEED_STORAGE_KEY, speechRate.toFixed(2));
      } catch {
        /* ignore localStorage quota errors */
      }
    }
  }, [speechRate]);

  useEffect(() => {
    const clamped =
      initialIndex >= 0 && initialIndex < sessionItems.length ? initialIndex : 0;
    setIndex(clamped);
    setCompleted(false);
    setSpeedOpen(false);
  }, [lessonNumber, initialIndex, sessionItems]);

  const item = sessionItems[index] ?? sessionItems[0];
  useEffect(() => {
    rememberPractice(lessonNumber, sourceLineId, completed ? null : item?.id);
  }, [lessonNumber, sourceLineId, completed, item?.id]);

  const isVocabItem = item?.practiceKind === 'vocab';
  const targetText = item
    ? isVocabItem
      ? item.vocabWord || item.en
      : adaptTextForVoice(item.id, learnerVoiceGender, item.en)
    : '';
  const targetSpoken = item ? practiceRecordingText(item, learnerVoiceGender) : '';

  const player = useMemo(
    () => createPracticePlayback(`practice-${item?.id}`, targetSpoken, setAudio),
    [item?.id, targetSpoken]
  );
  const recorder = useMemo(() => createPracticeVoice(player.stop, setVoice), [player]);
  const stopAllAudio = useCallback(() => {
    player.stop();
    recorder.clear();
  }, [player, recorder]);

  useEffect(() => {
    player.configure(speechRate, speakingPause);
  }, [player, speechRate, speakingPause]);

  useEffect(() => {
    if (completed) return;
    const stopWhenHidden = () => {
      if (document.hidden) {
        player.stop();
        recorder.interrupt();
      }
    };
    document.addEventListener('visibilitychange', stopWhenHidden);
    window.addEventListener('pagehide', stopAllAudio);
    if (targetSpoken) player.toggleListen(true);
    return () => {
      document.removeEventListener('visibilitychange', stopWhenHidden);
      window.removeEventListener('pagehide', stopAllAudio);
      stopAllAudio();
    };
  }, [player, recorder, completed, targetSpoken, stopAllAudio]);

  const nextItem = completed ? undefined : sessionItems[index + 1];
  useEffect(() => preparePracticeRecording(nextItem), [nextItem]);

  const handleToggleListen = useCallback(() => {
    recorder.interrupt();
    player.toggleListen();
  }, [recorder, player]);

  const handleToggleLoop = () => {
    recorder.interrupt();
    player.toggleLoop();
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
      const checkbox = target instanceof HTMLInputElement && target.type === 'checkbox';
      if (
        (tag === 'INPUT' && !checkbox) ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }

      if (e.code === 'Space' || e.key === ' ') {
        // Let Space activate the focused control, including Hide / Show English.
        if (tag === 'BUTTON' || checkbox) return;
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
    let comfortableCount = 0;
    let practicingCount = 0;
    let hardCount = 0;
    for (const entry of sessionItems) {
      const r = phraseRatings[entry.id];
      if (r === 'comfortable') comfortableCount += 1;
      else if (r === 'practicing') practicingCount += 1;
      else if (r === 'needs-work') hardCount += 1;
    }
    const allComfortable =
      sessionItems.length > 0 && comfortableCount === sessionItems.length;
    const summaryHeading =
      lang === 'ja'
        ? allComfortable
          ? 'すべて言えるようになりました！'
          : '練習おつかれさまでした'
        : lang === 'ne'
          ? allComfortable
            ? 'सबै सहज भयो!'
            : 'अभ्यास पूरा भयो'
          : lang === 'zh'
            ? allComfortable
              ? '全部都掌握了！'
              : '本轮练习完成'
            : lang === 'ko'
              ? allComfortable
                ? '모두 편하게 말할 수 있어요!'
                : '연습을 마쳤어요'
              : allComfortable
                ? 'All phrases comfortable!'
                : 'Session complete';
    const practicedLabel =
      lang === 'ja'
        ? `${sessionItems.length}件を練習`
        : lang === 'ne'
          ? `${sessionItems.length} वाक्यांश अभ्यास गरियो`
          : lang === 'zh'
            ? `已练习 ${sessionItems.length} 条表达`
            : lang === 'ko'
              ? `${sessionItems.length}개 표현 연습`
              : `Practiced ${sessionItems.length} ${sessionItems.length === 1 ? 'phrase' : 'phrases'}`;
    const breakdownParts: string[] = [];
    if (comfortableCount > 0) breakdownParts.push(`${ui.comfortable}: ${comfortableCount}`);
    if (practicingCount > 0) breakdownParts.push(`${ui.practicing}: ${practicingCount}`);
    if (hardCount > 0) breakdownParts.push(`${ui.needsWork}: ${hardCount}`);

    return (
      <div className="ip-session">
        <section className="ip-complete" aria-labelledby="ip-complete-heading">
          <div className="ip-complete-icon" aria-hidden="true">
            <CompleteBadgeSvg />
          </div>
          <h2 id="ip-complete-heading">{summaryHeading}</h2>
          <p>{practicedLabel}</p>
          {breakdownParts.length > 0 && (
            <p className="prac-complete-breakdown">{breakdownParts.join(' · ')}</p>
          )}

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
  const recording = voice.status === 'recordingVoice';
  const requesting = voice.status === 'micRequest';
  const playingVoice = voice.status === 'playingVoice';
  const cue = voice.status !== 'idle' ? ui[voice.status]
    : audio.yourTurn ? ui.repeatNow
    : audio.mode === 'loop' ? ui.listeningLoop
    : audio.mode === 'listen' ? ui.playingAudio : '';
  const tone = playingVoice || audio.yourTurn ? 'repeat'
    : voice.status === 'idle' || requesting ? 'listen' : 'record';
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
            aria-expanded={!hidden}
            aria-controls={phraseId}
            aria-keyshortcuts="H"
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

        {/* The cue stays legible when the learner hides the English. */}
        <div className="prac-phrase-body">
          <div className="prac-cue-slot" role="status" aria-atomic="true" lang={lang}>
            {cue && (
              <span className={`prac-cue is-${tone}`}>
                <span className="prac-cue-dot" aria-hidden="true" />
                {cue}
              </span>
            )}
          </div>
          <h2
            key={item.id}
            id={phraseId}
            className={`ip-focus-phrase prac-focus-phrase${
              isVocabItem ? ' is-vocab-word' : ''
            }`}
            lang="en"
            aria-hidden={hidden}
            inert={hidden}
          >
            {targetText}
          </h2>
        </div>

        {/* Essential Audio Controls */}
        <div className="ip-session-audio ar-practice-controls prac-audio-row">
          <button type="button" className="ip-listen" onClick={handleToggleListen}>
            <PlaybackSvg stop={audio.mode === 'listen'} />
            {audio.mode === 'listen' ? ui.stopAudio : ui.listen}
          </button>

          <button
            type="button"
            className={`ip-secondary ar-loop-btn${
              audio.mode === 'loop' ? ' is-active' : ''
            }`}
            aria-pressed={audio.mode === 'loop'}
            onClick={handleToggleLoop}
          >
            {audio.mode === 'loop' ? <PlaybackSvg stop /> : <LoopArrowsSvg />}
            <span>{audio.mode === 'loop' ? ui.stopLoop : ui.shadowLoop}</span>
          </button>

          <PracticeSpeedControl ui={ui} rate={speechRate} setRate={setSpeechRate}
            open={speedOpen} onOpenChange={setSpeedOpen} />
          <div className="prac-voice-controls">
            <button type="button" className="ip-secondary prac-record" aria-pressed={recording}
              onClick={recorder.toggleRecord}>
              {recording ? <PlaybackSvg stop /> : <MicSvg />}
              {recording ? ui.stopRecording : requesting ? ui.cancelRecording : ui.recordVoice}
            </button>
            {voice.hasClip && (
              <button type="button" className="ip-secondary prac-my-voice" aria-pressed={playingVoice}
                disabled={recording || requesting} onClick={recorder.togglePlayback}>
                <PlaybackSvg stop={playingVoice} />
                {playingVoice ? ui.stopAudio : ui.playMyVoice}
              </button>
            )}
          </div>
        </div>

        {audio.mode === 'loop' && (
          <div className="ar-loop-status">
            <span className="ar-loop-count">
              {audio.yourTurn ? ui.shadowYourTurn : ui.shadowLoop} ×{audio.count}
            </span>
            <label>
              <input
                type="checkbox"
                checked={speakingPause}
                onChange={(event) => setSpeakingPause(event.target.checked)}
              />
              {ui.pauseForMe}
            </label>
          </div>
        )}
        {audio.failed && <p role="status">{ui.audioUnavailable}</p>}

        {/* Compact Self-Rating Pills Inside the Same Clean Card */}
        <div className="prac-rating-bar" role="group" aria-label={ui.rateHowItFelt}>
          <button
            type="button"
            className="prac-rate-pill is-needs-work"
            aria-pressed={currentRating === 'needs-work'}
            onClick={() => {
              triggerIOSHaptic('light');
              onRatePhrase(
                item.id,
                currentRating === 'needs-work' ? null : 'needs-work'
              );
            }}
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.needsWork}</span>
          </button>

          <button
            type="button"
            className="prac-rate-pill is-practicing"
            aria-pressed={currentRating === 'practicing'}
            onClick={() => {
              triggerIOSHaptic('selection');
              onRatePhrase(
                item.id,
                currentRating === 'practicing' ? null : 'practicing'
              );
            }}
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.practicing}</span>
          </button>

          <button
            type="button"
            className="prac-rate-pill is-comfortable"
            aria-pressed={currentRating === 'comfortable'}
            onClick={() => {
              triggerIOSHaptic('success');
              onRatePhrase(
                item.id,
                currentRating === 'comfortable' ? null : 'comfortable'
              );
            }}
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
