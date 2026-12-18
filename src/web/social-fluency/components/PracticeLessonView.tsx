import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LessonData, PracticePhraseItem, SupportLang } from '../types/course';
import { rememberPractice } from '../lib/resume.js';
import { stopSpeech } from '../lib/speech';
import { recordRecall } from '../../planner/schedule';
import {
  localDayKey,
  prioritizeDueCards,
  shiftDayKey,
  summarizeMemory,
} from '../../planner/fsrs';
import { MemoryForecastCard } from '../../planner/MemoryForecastCard';
import { MemoryFocusReview } from '../../planner/MemoryFocusReview';
import { useLearnerStore } from '../lib/store';
import { PhrasePickerGrid } from './practice/PhrasePickerGrid';
import { PracticeFocusSession } from './practice/PracticeFocusSession';
import { SceneRehearsalStudio } from './practice/SceneRehearsalStudio';
import { ScenarioCheckQuiz } from './practice/ScenarioCheckQuiz';
import { isTextMessageScene } from './study/stage3d/sceneMedium';
import './practice/practice-clean.css';

export type PracticeFocusStage = 'picker' | 'rehearsal' | 'quiz';

export interface PracticeLessonViewProps {
  lesson: LessonData;
  lang: SupportLang;
  initialLineId?: string | null;
  focusStage?: PracticeFocusStage;
  onSessionActiveChange?: (active: boolean) => void;
  onPracticed?: (lessonNumber: number) => void;
  onSyncSave?: (item: { id: string; en: string; ja: string; chapter: string }) => void;
}

function getCoreStarterIds(phrases: PracticePhraseItem[]): string[] {
  const core = phrases.filter((p) => p.isCoreStarter).map((p) => p.id);
  if (core.length > 0) return core;
  return phrases.slice(0, Math.min(8, phrases.length)).map((p) => p.id);
}

function buildInitialSessionState(
  lesson: LessonData,
  initialLineId: string | null | undefined,
  storedIds: string[] | undefined
): { active: boolean; phraseIds: string[]; startIndex: number } {
  const phrases = lesson.practicePhrases;
  const validIds = new Set(phrases.map((p) => p.id));
  const starterFallback = getCoreStarterIds(phrases);

  if (initialLineId) {
    const target = phrases.find((p) => p.id === initialLineId);
    if (target) {
      const baseIds = (storedIds !== undefined ? storedIds : starterFallback).filter(
        (id) => validIds.has(id)
      );
      const merged = new Set(baseIds);
      merged.add(target.id);
      const ordered = phrases.filter((p) => merged.has(p.id)).map((p) => p.id);
      return {
        active: true,
        phraseIds: ordered,
        startIndex: Math.max(0, ordered.indexOf(target.id)),
      };
    }
  }

  return {
    active: false,
    phraseIds: [],
    startIndex: 0,
  };
}

export const PracticeLessonView: React.FC<PracticeLessonViewProps> = ({
  lesson,
  lang,
  initialLineId,
  focusStage,
  onSessionActiveChange,
  onPracticed,
  onSyncSave,
}) => {
  const {
    phraseRatings,
    practiceSelectedByLesson,
    memoryCards,
    setPhraseRating,
    toggleSavedPhrase,
    isPhraseSaved,
    setPracticeSelected,
    enrollMemoryPhrases,
    markPracticed,
  } = useLearnerStore();

  const phrases = lesson.practicePhrases;

  const spokenScenes = useMemo(
    () =>
      lesson.sections
        .flatMap((sec) => sec.blocks)
        .filter(
          (block): block is Extract<typeof block, { kind: 'conversation' }> =>
            block.kind === 'conversation' &&
            block.mode === 'spoken' &&
            !isTextMessageScene(block.id) &&
            block.turns.length > 0
        ),
    [lesson]
  );

  const phraseById = useMemo(() => {
    const map = new Map<string, PracticePhraseItem>();
    for (const p of phrases) {
      map.set(p.id, p);
    }
    return map;
  }, [phrases]);

  const defaultStarterIds = useMemo(() => getCoreStarterIds(phrases), [phrases]);

  const selectedIds = useMemo(() => {
    const stored = practiceSelectedByLesson[lesson.lessonNumber];
    if (stored !== undefined) {
      const validStored = stored.filter((id) => phraseById.has(id));
      if (stored.length > 0 && validStored.length === 0) {
        return defaultStarterIds;
      }
      const validSet = new Set(validStored);
      return phrases.filter((p) => validSet.has(p.id)).map((p) => p.id);
    }
    const starterSet = new Set(defaultStarterIds);
    return phrases.filter((p) => starterSet.has(p.id)).map((p) => p.id);
  }, [
    defaultStarterIds,
    lesson.lessonNumber,
    phrases,
    phraseById,
    practiceSelectedByLesson,
  ]);

  const initialSession = useMemo(
    () =>
      buildInitialSessionState(
        lesson,
        initialLineId,
        practiceSelectedByLesson[lesson.lessonNumber]
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const [sessionActive, setSessionActive] = useState<boolean>(initialSession.active);
  const [sessionPhraseIds, setSessionPhraseIds] = useState<string[]>(
    initialSession.phraseIds
  );
  const [sessionStartIndex, setSessionStartIndex] = useState<number>(
    initialSession.startIndex
  );
  const [sessionRunKey, setSessionRunKey] = useState<number>(0);
  const [memoryReviewState, setMemoryReviewState] = useState<{
    phraseIds: string[];
    reviewDay: string;
    previewMode: boolean;
  } | null>(null);
  const lastRouteKeyRef = useRef<string>(
    `${lesson.lessonNumber}:${initialLineId ?? ''}`
  );

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    const routeKey = `${lesson.lessonNumber}:${initialLineId ?? ''}`;
    if (lastRouteKeyRef.current === routeKey) {
      return;
    }
    lastRouteKeyRef.current = routeKey;
    stopSpeech();

    const next = buildInitialSessionState(
      lesson,
      initialLineId,
      practiceSelectedByLesson[lesson.lessonNumber]
    );
    setSessionPhraseIds(next.phraseIds);
    setSessionStartIndex(next.startIndex);
    setSessionActive(next.active);
    setSessionRunKey((k) => k + 1);
  }, [lesson, initialLineId, practiceSelectedByLesson]);

  useEffect(() => {
    if (!sessionActive) rememberPractice(lesson.lessonNumber, initialLineId, null);
  }, [lesson.lessonNumber, initialLineId, sessionActive]);

  useEffect(() => {
    if (initialLineId) {
      document.getElementById('ip-practice-start')?.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  }, [initialLineId]);

  const handlePracticed = useCallback(
    (lessonNum: number) => {
      markPracticed(lessonNum);
      onPracticed?.(lessonNum);
    },
    [markPracticed, onPracticed]
  );

  const handleTogglePhrase = useCallback(
    (phraseId: string) => {
      const nextSet = new Set(selectedIds);
      if (nextSet.has(phraseId)) {
        nextSet.delete(phraseId);
      } else {
        nextSet.add(phraseId);
      }
      const ordered = phrases.filter((p) => nextSet.has(p.id)).map((p) => p.id);
      setPracticeSelected(lesson.lessonNumber, ordered);
    },
    [lesson.lessonNumber, phrases, selectedIds, setPracticeSelected]
  );

  const handleSelectAll = useCallback(
    (phraseIds: string[]) => {
      const nextSet = new Set(phraseIds);
      const ordered = phrases.filter((p) => nextSet.has(p.id)).map((p) => p.id);
      setPracticeSelected(lesson.lessonNumber, ordered);
    },
    [lesson.lessonNumber, phrases, setPracticeSelected]
  );

  const handleSelectCoreStarters = useCallback(() => {
    setPracticeSelected(lesson.lessonNumber, defaultStarterIds);
  }, [defaultStarterIds, lesson.lessonNumber, setPracticeSelected]);

  const handleClearSelection = useCallback(() => {
    setPracticeSelected(lesson.lessonNumber, []);
  }, [lesson.lessonNumber, setPracticeSelected]);

  const handleStartSession = useCallback(() => {
    if (selectedIds.length === 0) return;
    stopSpeech();
    // Strictly enroll only the phrases the learner explicitly selected for Practice
    enrollMemoryPhrases(selectedIds, lesson.lessonNumber);
    setSessionPhraseIds(selectedIds);
    setSessionStartIndex(0);
    setSessionRunKey((k) => k + 1);
    setSessionActive(true);
    if (typeof window !== 'undefined') {
      document.getElementById('ip-practice-start')?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [enrollMemoryPhrases, lesson.lessonNumber, selectedIds]);

  const needsWorkIdsInLesson = useMemo(
    () =>
      phrases
        .filter((p) => phraseRatings[p.id] === 'needs-work')
        .map((p) => p.id),
    [phrases, phraseRatings]
  );

  const handlePracticeNeedsWork = useCallback(() => {
    if (needsWorkIdsInLesson.length === 0) return;
    stopSpeech();
    setPracticeSelected(lesson.lessonNumber, needsWorkIdsInLesson);
    setSessionPhraseIds(needsWorkIdsInLesson);
    setSessionStartIndex(0);
    setSessionRunKey((k) => k + 1);
    setSessionActive(true);
  }, [lesson.lessonNumber, needsWorkIdsInLesson, setPracticeSelected]);

  const sessionItems = useMemo(() => {
    const out: PracticePhraseItem[] = [];
    for (const id of sessionPhraseIds) {
      const found = phraseById.get(id);
      if (found) out.push(found);
    }
    return out;
  }, [phraseById, sessionPhraseIds]);

  const handleToggleSave = useCallback(
    (phraseId: string) => {
      toggleSavedPhrase(phraseId);
      const item = phraseById.get(phraseId);
      if (item && onSyncSave) {
        const support =
          item.meaning?.[lang] || item.meaning?.ja || item.meaning?.en || '';
        onSyncSave({
          id: item.id,
          en: item.en,
          ja: support,
          chapter: String(lesson.lessonNumber).padStart(2, '0'),
        });
      }
    },
    [lang, lesson.lessonNumber, onSyncSave, phraseById, toggleSavedPhrase]
  );

  const isShadowing = sessionActive && sessionItems.length > 0;

  useEffect(() => {
    onSessionActiveChange?.(isShadowing);
  }, [isShadowing, onSessionActiveChange]);

  const showPicker = !focusStage || focusStage === 'picker';
  const showRehearsal = (!focusStage || focusStage === 'rehearsal') && spokenScenes.length > 0;
  const showQuiz = !focusStage || focusStage === 'quiz';
  const isCh01Prototype = lesson.lessonNumber === 1;
  const todayKey = localDayKey();
  const ch01MemorySummary = useMemo(
    () => (isCh01Prototype ? summarizeMemory(memoryCards, todayKey, 1) : null),
    [isCh01Prototype, memoryCards, todayKey]
  );

  const openCh01MemoryReview = useCallback(
    (previewTomorrow: boolean) => {
      stopSpeech();
      // If learner has not enrolled any Ch. 01 phrase yet, enroll their current manual selection first
      const currentEnrolled = Object.values(memoryCards).filter((c) => c.lesson === 1);
      if (currentEnrolled.length === 0 && selectedIds.length > 0) {
        enrollMemoryPhrases(selectedIds, 1, todayKey);
      }
      const reviewDay = previewTomorrow ? shiftDayKey(todayKey, 1) : todayKey;
      const prioritized = prioritizeDueCards(memoryCards, reviewDay, {
        lessonFilter: 1,
        maxCount: 10,
        includeUpcoming: previewTomorrow,
      }).map((c) => c.id);
      const ids =
        prioritized.length > 0
          ? prioritized
          : selectedIds.slice(0, 10);
      if (ids.length === 0) return;
      setMemoryReviewState({
        phraseIds: ids,
        reviewDay,
        previewMode: previewTomorrow,
      });
    },
    [enrollMemoryPhrases, memoryCards, selectedIds, todayKey]
  );

  return (
    <div id="ip-practice-start" className="ip-practice-content prac-clean-root">
      {memoryReviewState && (
        <MemoryFocusReview
          phraseIds={memoryReviewState.phraseIds}
          reviewDay={memoryReviewState.reviewDay}
          previewMode={memoryReviewState.previewMode}
          lessonNumber={lesson.lessonNumber}
          lang={lang}
          onClose={() => setMemoryReviewState(null)}
        />
      )}
      {isShadowing && showPicker ? (
        <PracticeFocusSession
          key={`${lesson.lessonNumber}-${sessionRunKey}`}
          lessonNumber={lesson.lessonNumber}
          lang={lang}
          sessionItems={sessionItems}
          initialIndex={sessionStartIndex}
          sourceLineId={initialLineId}
          needsWorkCount={needsWorkIdsInLesson.length}
          nextLesson={lesson.nextLesson}
          phraseRatings={phraseRatings}
          isPhraseSaved={isPhraseSaved}
          onRatePhrase={(id, rating) => {
            setPhraseRating(id, rating);
            recordRecall(id, rating);
          }}
          onToggleSave={handleToggleSave}
          onExitToPicker={() => {
            stopSpeech();
            setSessionActive(false);
          }}
          onPracticeNeedsWork={handlePracticeNeedsWork}
          onPracticed={handlePracticed}
        />
      ) : (
        <>
          {showPicker && (
            <>
              <PhrasePickerGrid
                lessonNumber={lesson.lessonNumber}
                lang={lang}
                sections={lesson.sections}
                phrases={phrases}
                selectedIds={selectedIds}
                phraseRatings={phraseRatings}
                onTogglePhrase={handleTogglePhrase}
                onSelectAll={handleSelectAll}
                onSelectCoreStarters={handleSelectCoreStarters}
                onClearSelection={handleClearSelection}
                onStartSession={handleStartSession}
              />
              {isCh01Prototype && ch01MemorySummary && (
                <div className="mfc-ch01-strip">
                  <MemoryForecastCard
                    cards={memoryCards}
                    today={todayKey}
                    lang={lang}
                    lessonFilter={1}
                    onStartReview={
                      ch01MemorySummary.dueTodayCount > 0
                        ? () => openCh01MemoryReview(false)
                        : undefined
                    }
                    onPreviewTomorrow={() => openCh01MemoryReview(true)}
                  />
                  {ch01MemorySummary.enrolledCount === 0 && selectedIds.length > 0 && (
                    <div className="mfc-actions">
                      <button
                        type="button"
                        className="mfc-btn-secondary"
                        onClick={() => openCh01MemoryReview(true)}
                      >
                        {lang === 'ja'
                          ? `選択中の ${selectedIds.length} フレーズで翌日フォーカス復習をプレビュー`
                          : lang === 'ne'
                            ? `छानिएका ${selectedIds.length} वाक्यांशको फोकस रिभ्यु हेर्नुहोस्`
                            : lang === 'zh'
                              ? `用已选的 ${selectedIds.length} 条表达预览专注复习`
                              : lang === 'ko'
                                ? `선택한 ${selectedIds.length}개 표현으로 집중 복습 미리보기`
                                : `Enroll ${selectedIds.length} selected & preview Focus Review`}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
          {showRehearsal && (
            <SceneRehearsalStudio
              key={lesson.lessonNumber}
              lessonNumber={lesson.lessonNumber}
              scenes={spokenScenes}
              lang={lang}
              onComplete={handlePracticed}
            />
          )}
          {showQuiz && (
            <ScenarioCheckQuiz
              questions={lesson.situationalQuestions}
              lang={lang}
              lessonNumber={lesson.lessonNumber}
              onPracticed={handlePracticed}
            />
          )}
        </>
      )}
    </div>
  );
};
