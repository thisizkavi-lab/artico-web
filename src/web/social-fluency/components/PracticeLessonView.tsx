import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LessonData, PracticePhraseItem, SupportLang } from '../types/course';
import { rememberPractice } from '../lib/resume.js';
import { stopSpeech } from '../lib/speech';
import { recordRecall } from '../../planner/schedule';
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

  return (
    <div id="ip-practice-start" className="ip-practice-content prac-clean-root">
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
