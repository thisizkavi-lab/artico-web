import React, { useCallback, useEffect, useRef, useState } from 'react';
import '../chapter.css';
import '../readable-course.css';
import '../social-reference-study.css';
import '../phrase-study-context.css';
import '../introductions.css';
import '../learning-flow.css';
import '../lesson-navigation.css';
import '../social-study-surfaces.css';
import './social-fluency-v5.css';
import '../social-study-notes.css';

import { useLanguage } from '../Language';
import { isArticoIOS, triggerIOSHaptic } from '../iosCourseHost';
import { loadRecordingGroup, socialRecordingGroup } from '../recordedCourseAudio';
import type { LessonData, SupportLang } from './types/course';
import {
  DATA_SCHEMA_VERSION,
  fetchLesson,
  getCachedLesson,
} from './lib/data';
import { isSupportLang, resolveText } from './lib/i18n';
import { useLessonWording, SocialWordingProvider } from './lib/socialWording';
import { directoryHref, lessonPracticeHref, lessonStudyHref } from './lib/route';
import { stopSpeech } from './lib/speech';
import {
  enrollMemoryPhrases,
  markCompleted,
  markPracticed,
  markVisited,
  setLastLesson,
  useLearnerStore,
} from './lib/store';
import { playCompletionChime } from '../completionFeedback';
import { ChapterCompleteModal } from './components/ChapterCompleteModal';
import { buildSocialMilestonePayload } from '../milestoneCatalog';
import { StudyLessonView } from './components/StudyLessonView';
import { PracticeLessonView } from './components/PracticeLessonView';
import { preloadLessonStageHint, preloadLessonStages } from './components/study/PhrasesInActionPlayer';
import { PragmaticPrototypeBar } from './components/PragmaticPrototypeBar';
import { GUIDE_BUTTON_LABEL, LessonWalkthroughTour } from './components/LessonWalkthroughTour';
import {
  FOCUS_UI_COPY,
  FocusIconSvg,
  FocusModeTheater,
} from './components/FocusModeTheater';
import { readFocusModePreference, readGuideModePreference } from '../ProfileDialog';
import { AlertIcon, GlyphSvg } from './components/Icons';
import LessonModeSwitch, { lessonModeLabel } from '../LessonModeSwitch';
import PathArtwork from '../PathArtwork';
import { socialChapterTitle } from './navigationLabels';
import {
  TOTAL_SOCIAL_LESSONS,
  VOCABULARY_CHAPTER_ID,
} from './catalog';

export interface SocialFluencyLessonProps {
  route: {
    path: string;
    page: string;
    id: string;
    view?: string;
    line?: string;
  };
  save?: (item: { id: string; en: string; ja: string; chapter: string }) => void;
}

const VOCAB_LINK_TITLE: Record<SupportLang, string> = {
  en: 'Vocabulary · 78 topics',
  ja: '語彙 · 78テーマ',
  ne: 'शब्दकोश · ७८ विषय',
  zh: '词汇 · 78个主题',
  ko: '어휘 · 78개 주제',
};

const LEVEL_ZERO_PREV_TITLE: Record<SupportLang, string> = {
  en: 'Level Zero · Tongue Twisters',
  ja: 'レベルゼロ · 早口言葉',
  ne: 'Level Zero · Tongue Twisters',
  zh: 'Level Zero · 绕口令',
  ko: 'Level Zero · 혀 꼬이는 문장',
};

const BACK_TO_SOCIAL: Record<SupportLang, [string, string]> = {
  en: ['Back to course', 'Social Fluency'],
  ja: ['コースに戻る', '日常のやりとり'],
  ne: ['कोर्समा फर्कनुहोस्', 'दैनिक कुराकानी'],
  zh: ['返回课程', '日常会话'],
  ko: ['코스로 돌아가기', '일상 회화'],
};

const COMPLETE_UI_COPY: Record<
  SupportLang,
  {
    markComplete: string;
    completed: string;
    finishHeading: string;
    finishSub: string;
    completedSub: string;
    finishAndContinue: string;
    completedNext: string;
    continueNext: string;
  }
> = {
  en: {
    markComplete: 'Mark as complete',
    completed: 'Chapter completed',
    finishHeading: 'Finished this chapter?',
    finishSub: 'Mark it complete to celebrate and keep these phrases in your review schedule on Home.',
    completedSub: 'You have completed this chapter. Ready for the next one?',
    finishAndContinue: 'Finish chapter',
    completedNext: 'Completed · Next lesson',
    continueNext: 'Continue',
  },
  ja: {
    markComplete: '完了にする',
    completed: 'チャプター完了',
    finishHeading: 'このチャプターは終わりましたか？',
    finishSub: '完了にすると、学んだ表現がホームの記憶スケジュールに反映されて次へ進めます。',
    completedSub: 'このチャプターは完了しています。次のレッスンへ進みましょう。',
    finishAndContinue: 'チャプターを完了',
    completedNext: '完了済み · 次のレッスン',
    continueNext: '次へ進む',
  },
  ne: {
    markComplete: 'पूरा भएको चिन्ह लगाउनुहोस्',
    completed: 'अध्याय पूरा भयो',
    finishHeading: 'यो अध्याय सकियो?',
    finishSub: 'पूरा भएको चिन्ह लगाउनुहोस् र होमको स्मरण तालिकामा यी वाक्यांश सुरक्षित गर्नुहोस्।',
    completedSub: 'तपाईंले यो अध्याय पूरा गरिसक्नुभयो। अर्को पाठमा जान तयार हुनुहुन्छ?',
    finishAndContinue: 'अध्याय पूरा गर्नुहोस्',
    completedNext: 'पूरा भयो · अर्को पाठ',
    continueNext: 'अर्को पाठ',
  },
  zh: {
    markComplete: '标记为完成',
    completed: '本课已完成',
    finishHeading: '完成本课了吗？',
    finishSub: '标记完成后即可庆祝进展，并将本课表达加入主页的记忆复习计划。',
    completedSub: '你已完成这一课，准备好继续下一课了吗？',
    finishAndContinue: '完成本课',
    completedNext: '已完成 · 下一课',
    continueNext: '继续下一课',
  },
  ko: {
    markComplete: '완료로 표시',
    completed: '챕터 완료됨',
    finishHeading: '이 챕터를 마치셨나요?',
    finishSub: '완료로 표시하면 완주를 축하하고 홈의 기억 예보에 표현을 등록해 드려요.',
    completedSub: '이미 완료한 챕터예요. 다음 레슨으로 이어가 볼까요?',
    finishAndContinue: '챕터 완료하기',
    completedNext: '완료됨 · 다음 레슨',
    continueNext: '계속하기',
  },
};

const FOCUS_HANDOFF_KEY = 'artico.focus.handoff.v1';

function writeFocusHandoff(lessonNumber: number): void {
  try {
    window.sessionStorage?.setItem(
      FOCUS_HANDOFF_KEY,
      JSON.stringify({ lessonNumber, ts: Date.now() })
    );
  } catch {
    // Ignore storage restriction in private windows
  }
}

function peekFocusHandoff(lessonNumber: number): boolean {
  try {
    const raw = window.sessionStorage?.getItem(FOCUS_HANDOFF_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { lessonNumber?: number; ts?: number };
    if (parsed.lessonNumber !== lessonNumber) return false;
    return typeof parsed.ts === 'number' && Date.now() - parsed.ts < 15_000;
  } catch {
    return false;
  }
}

function clearFocusHandoff(): void {
  try {
    window.sessionStorage?.removeItem(FOCUS_HANDOFF_KEY);
  } catch {
    // Ignore storage restriction
  }
}

function SocialFluencyLesson({
  route,
  save,
}: SocialFluencyLessonProps) {
  const { activeLanguage, t } = useLanguage();
  const supportLang: SupportLang = isSupportLang(activeLanguage)
    ? activeLanguage
    : 'en';
  const ui = useLessonWording(supportLang);

  const lessonNumber = Number.parseInt(route.id, 10);
  const mode = route.view === 'practice' ? 'practice' : 'study';
  const lineId = route.line ?? null;

  const [activeLesson, setActiveLesson] = useState<LessonData | null>(
    () => getCachedLesson(lessonNumber) ?? null
  );
  const [loading, setLoading] = useState<boolean>(
    () => !getCachedLesson(lessonNumber)
  );
  const [error, setError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [tourNonce, setTourNonce] = useState(0);
  const [completeModalOpen, setCompleteModalOpen] = useState(false);
  const [stampingComplete, setStampingComplete] = useState(false);
  const stampTimerRef = useRef<number | null>(null);
  const { completedLessons, practiceSelectedByLesson } = useLearnerStore();
  const [guideMode, setGuideMode] = useState<boolean>(() => readGuideModePreference());
  const [focusModePref, setFocusModePref] = useState<boolean>(() => readFocusModePreference());
  const [focusOpen, setFocusOpen] = useState<boolean>(
    () => readFocusModePreference() || peekFocusHandoff(lessonNumber)
  );
  const handoffAppliedRef = useRef<boolean>(false);
  const contentsDetailsRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    const syncPrefs = (ev: Event) => {
      const detail = (ev as CustomEvent<{ guideMode?: boolean; focusMode?: boolean }>).detail;
      if (detail && typeof detail.guideMode === 'boolean') {
        setGuideMode(detail.guideMode);
      } else {
        setGuideMode(readGuideModePreference());
      }
      if (detail && typeof detail.focusMode === 'boolean') {
        setFocusModePref(detail.focusMode);
        setFocusOpen(detail.focusMode);
      } else {
        const nextFocus = readFocusModePreference();
        setFocusModePref((prev) => {
          if (prev !== nextFocus) setFocusOpen(nextFocus);
          return nextFocus;
        });
      }
    };
    window.addEventListener('artico:preferences-change', syncPrefs);
    window.addEventListener('storage', syncPrefs);
    return () => {
      window.removeEventListener('artico:preferences-change', syncPrefs);
      window.removeEventListener('storage', syncPrefs);
    };
  }, []);

  useEffect(() => {
    stopSpeech();
    if (lessonNumber >= 1 && lessonNumber <= TOTAL_SOCIAL_LESSONS) {
      void loadRecordingGroup(socialRecordingGroup(lessonNumber));
      if (mode === 'study') {
        preloadLessonStageHint(lessonNumber);
      }
    }
    if (contentsDetailsRef.current) {
      contentsDetailsRef.current.open = false;
    }
    if (handoffAppliedRef.current || peekFocusHandoff(lessonNumber)) {
      handoffAppliedRef.current = true;
      clearFocusHandoff();
      setFocusOpen(true);
    } else {
      setFocusOpen(readFocusModePreference());
    }
    return () => {
      stopSpeech();
    };
  }, [lessonNumber, mode]);

  useEffect(() => {
    if (
      !Number.isInteger(lessonNumber) ||
      lessonNumber < 1 ||
      lessonNumber > TOTAL_SOCIAL_LESSONS
    ) {
      setError(`Lesson ${route.id} was not found.`);
      setLoading(false);
      return;
    }

    const cached = getCachedLesson(lessonNumber);
    let cancelled = false;
    setActiveLesson(cached ?? null);
    setLoading(!cached);
    setError(null);

    if (cached && mode === 'study') {
      preloadLessonStages(cached);
    }

    void fetchLesson(lessonNumber)
      .then((data) => {
        if (cancelled) return;
        setActiveLesson(data);
        setLoading(false);
        setLastLesson(data.lessonNumber);
        if (mode === 'study') preloadLessonStages(data);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setLoading(false);
        setError(
          err instanceof Error
            ? err.message
            : `Unable to load Lesson ${lessonNumber}.`
        );
      });

    return () => {
      cancelled = true;
    };
  }, [lessonNumber, route.id, reloadNonce, DATA_SCHEMA_VERSION]);

  const scrollToStudySection = useCallback(
    (sectionDomId: string, fallbackId?: string) => {
      if (contentsDetailsRef.current) {
        contentsDetailsRef.current.open = false;
      }
      const el =
        document.getElementById(sectionDomId) ??
        (fallbackId ? document.getElementById(fallbackId) : null);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  useEffect(() => {
    setCompleteModalOpen(false);
    setStampingComplete(false);
    if (stampTimerRef.current !== null) {
      window.clearTimeout(stampTimerRef.current);
      stampTimerRef.current = null;
    }
    return () => {
      if (stampTimerRef.current !== null) {
        window.clearTimeout(stampTimerRef.current);
        stampTimerRef.current = null;
      }
    };
  }, [lessonNumber]);

  const lessonReady =
    activeLesson !== null && activeLesson.lessonNumber === lessonNumber;

  if (error) {
    return (
      <div className="ip-page sfv5-page" lang={supportLang}>
        <div className="aw-status-card is-error" role="alert">
          <AlertIcon size={22} />
          <div>
            <h2>Could not load Lesson {route.id}</h2>
            <p>{error}</p>
            <div className="aw-status-actions">
              <button
                type="button"
                className="ip-primary"
                onClick={() => setReloadNonce((n) => n + 1)}
              >
                {ui.retryLoad}
              </button>
              <a className="ip-secondary" href="#/courses?social">
                {ui.allLessons}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading || !lessonReady || !activeLesson) {
    return (
      <div
        className="ip-page sfv5-page"
        lang={supportLang}
        aria-busy="true"
        aria-label={`Loading Lesson ${lessonNumber}`}
      >
        <div className="aw-lesson-skeleton">
          <div className="aw-skeleton-heading" />
          <div className="aw-skeleton-bar" />
          <div className="aw-skeleton-section" />
        </div>
      </div>
    );
  }

  const lesson = activeLesson;
  const showGuide = lesson.lessonNumber === 1 || guideMode;
  const focusCopy = FOCUS_UI_COPY[supportLang] ?? FOCUS_UI_COPY.en;
  const completeCopy = COMPLETE_UI_COPY[supportLang] ?? COMPLETE_UI_COPY.en;
  const isChapterCompleted = completedLessons.includes(lesson.lessonNumber);
  const currentTitle = socialChapterTitle(lesson.lessonNumber, supportLang);
  const prevTitle = lesson.prevLesson && socialChapterTitle(lesson.prevLesson.lessonNumber, supportLang);
  const nextTitle = lesson.nextLesson
    ? socialChapterTitle(lesson.nextLesson.lessonNumber, supportLang)
    : VOCAB_LINK_TITLE[supportLang];
  const lessonHref = mode === 'practice' ? lessonPracticeHref : lessonStudyHref;
  const nextHref = lesson.nextLesson
    ? lessonHref(lesson.nextLesson.lessonNumber)
    : `#/lesson/${VOCABULARY_CHAPTER_ID}/study`;
  const nextStudyHref = lesson.nextLesson
    ? lessonStudyHref(lesson.nextLesson.lessonNumber)
    : `#/lesson/${VOCABULARY_CHAPTER_ID}/study`;
  const nextDisplayLabel = lesson.nextLesson
    ? `${t('Lesson {id}', { id: lesson.nextLesson.lessonNumber })} · ${nextTitle}`
    : `${t('Chapter {id}', { id: VOCABULARY_CHAPTER_ID })} · ${nextTitle}`;
  const milestonePayload = buildSocialMilestonePayload({
    lessonNumber: lesson.lessonNumber,
    chapterTitle: currentTitle,
    nextDisplayLabel,
    nextStudyHref,
    lang: supportLang,
  });

  const openMilestoneNow = () => {
    stopSpeech();
    playCompletionChime(milestonePayload.tier);
    markCompleted(lesson.lessonNumber);
    const storedSelection = practiceSelectedByLesson[lesson.lessonNumber];
    const seedIds =
      storedSelection && storedSelection.length > 0
        ? storedSelection
        : lesson.practicePhrases
            .filter((p) => p.isCoreStarter)
            .map((p) => p.id)
            .slice(0, 12);
    if (seedIds.length > 0) {
      enrollMemoryPhrases(seedIds, lesson.lessonNumber);
    }
    setStampingComplete(false);
    setCompleteModalOpen(true);
  };

  const handleMarkChapterComplete = () => {
    if (isChapterCompleted) {
      openMilestoneNow();
      return;
    }
    if (stampingComplete) return;
    stopSpeech();
    triggerIOSHaptic('medium');
    playCompletionChime(milestonePayload.tier);
    setStampingComplete(true);
    stampTimerRef.current = window.setTimeout(() => {
      stampTimerRef.current = null;
      markCompleted(lesson.lessonNumber);
      const storedSelection = practiceSelectedByLesson[lesson.lessonNumber];
      const seedIds =
        storedSelection && storedSelection.length > 0
          ? storedSelection
          : lesson.practicePhrases
              .filter((p) => p.isCoreStarter)
              .map((p) => p.id)
              .slice(0, 12);
      if (seedIds.length > 0) {
        enrollMemoryPhrases(seedIds, lesson.lessonNumber);
      }
      setStampingComplete(false);
      setCompleteModalOpen(true);
    }, 420);
  };

  return (
    <div
      className={`ip-page sfv5-page${focusOpen ? ' is-focus-dimmed' : ''}`}
      lang={supportLang}
      key={`lesson-${lesson.lessonNumber}-${reloadNonce}`}
    >
      <PragmaticPrototypeBar
        lessonNumber={lesson.lessonNumber}
        onModeChanged={() => setReloadNonce((n) => n + 1)}
      />
      <header className="ip-lesson-heading ip-lesson-heading-social">
        <div className="ip-heading-title">
          <div className="ip-heading-title-stack">
            <h1 lang={supportLang}>{socialChapterTitle(lesson.lessonNumber, supportLang)}</h1>
          </div>
        </div>
        <p className="ip-lesson-goal">{resolveText(lesson.goal, supportLang)}</p>
        <PathArtwork name="social" />
      </header>

      <div className="ip-mode-bar">
        <LessonModeSwitch studyHref={lessonStudyHref(lesson.lessonNumber)}
          practiceHref={lessonPracticeHref(lesson.lessonNumber)} mode={mode}
          study={ui.study} practice={ui.practice} label={lessonModeLabel(supportLang)} />

        <nav className="sfv5-phone-adjacent" aria-label={supportLang === 'ja' ? 'レッスンの切り替え' : 'Browse lessons'}>
          {lesson.prevLesson ? (
            <a href={lessonHref(lesson.prevLesson.lessonNumber)} rel="prev"
              aria-label={ui.prevLesson} title={prevTitle}>
              <GlyphSvg name="chevron-left" size={22} />
            </a>
          ) : (
            <span aria-hidden="true"><GlyphSvg name="chevron-left" size={22} /></span>
          )}
          <a href={nextHref} rel="next" aria-label={ui.nextLesson}
            title={nextTitle}>
            <GlyphSvg name="chevron-right" size={22} />
          </a>
        </nav>

        <div className="ip-mode-bar-actions">
          <button
            type="button"
            className={`fm-trigger-btn${focusOpen ? ' is-active' : ''}`}
            aria-pressed={focusOpen}
            aria-label={focusCopy.focusButtonTitle}
            title={focusCopy.focusButtonTitle}
            onClick={() => {
              if (contentsDetailsRef.current) contentsDetailsRef.current.open = false;
              stopSpeech();
              setFocusOpen((v) => !v);
            }}
          >
            <FocusIconSvg size={15} />
            <span className="fm-trigger-btn-label">{focusCopy.focusButton}</span>
          </button>

          {showGuide && (
            <button
              type="button"
              className="lwt-trigger-btn"
              onClick={() => {
                if (contentsDetailsRef.current) contentsDetailsRef.current.open = false;
                setTourNonce((n) => n + 1);
              }}
              aria-label={GUIDE_BUTTON_LABEL[supportLang]}
              title={GUIDE_BUTTON_LABEL[supportLang]}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="9.2" />
                <polygon points="15.8 8.2 13.7 13.7 8.2 15.8 10.3 10.3 15.8 8.2" />
              </svg>
              <span className="lwt-trigger-btn-label">{GUIDE_BUTTON_LABEL[supportLang]}</span>
            </button>
          )}

          {mode === 'study' && (
            <details ref={contentsDetailsRef} className="ip-contents">
              <summary aria-label={ui.inThisLesson} title={ui.inThisLesson}>
                <span>{ui.inThisLesson}</span>
                <GlyphSvg name="chevron" size={16} className="ip-contents-chevron" />
                <GlyphSvg name="list" size={20} className="sfv5-phone-contents" />
              </summary>
              <nav aria-label={ui.inThisLesson}>
                <button
                  type="button"
                  onClick={() => scrollToStudySection('study-00', 'study-intro')}
                >
                  00
                  <span>
                    {resolveText(lesson.sectionZero.title, supportLang) ||
                      ui.startSectionTitle}
                  </span>
                </button>
                {lesson.sections.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollToStudySection(`study-${sec.id}`, sec.id)}
                  >
                    {sec.number}
                    <span>{resolveText(sec.shortTitle, supportLang)}</span>
                  </button>
                ))}
              </nav>
            </details>
          )}
        </div>
      </div>

      {showGuide && !focusOpen && (
        <LessonWalkthroughTour
          lessonNumber={lesson.lessonNumber}
          mode={mode}
          lang={supportLang}
          triggerNonce={tourNonce}
          onGoToPractice={() => {
            window.location.hash = lessonPracticeHref(lesson.lessonNumber);
          }}
        />
      )}

      {focusOpen ? (
        <FocusModeTheater
          lesson={lesson}
          mode={mode}
          lang={supportLang}
          focusedLineId={lineId}
          onExit={(lastSectionId) => {
            handoffAppliedRef.current = false;
            setFocusOpen(false);
            if (lastSectionId) {
              window.requestAnimationFrame(() => {
                const target = document.getElementById(lastSectionId);
                target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              });
            }
          }}
          onGoToPracticeInFocus={() => {
            writeFocusHandoff(lesson.lessonNumber);
            window.location.hash = lessonPracticeHref(lesson.lessonNumber);
          }}
          onVisited={markVisited}
          onPracticed={markPracticed}
          onSyncSave={save}
        />
      ) : mode === 'study' ? (
        <StudyLessonView
          key={`study-${lesson.lessonNumber}`}
          lesson={lesson}
          lang={supportLang}
          focusedLineId={lineId}
          onVisited={markVisited}
        />
      ) : (
        <PracticeLessonView
          key={`practice-${lesson.lessonNumber}`}
          lesson={lesson}
          lang={supportLang}
          initialLineId={lineId}
          onPracticed={markPracticed}
          onSyncSave={save}
        />
      )}

      {completeModalOpen && (
        <ChapterCompleteModal
          payload={milestonePayload}
          lang={supportLang}
          onClose={() => setCompleteModalOpen(false)}
        />
      )}

      <footer className="ln-footer">
        {mode === 'study' ? (
          <div className="ip-study-end">
            <div>
              <h2>{ui.tryOutLoudHeading}</h2>
              <p>{ui.tryOutLoudSub}</p>
            </div>
            <a
              className="ip-primary"
              href={lessonPracticeHref(lesson.lessonNumber)}
            >
              {ui.goToPractice} →
            </a>
          </div>
        ) : (
          <div className={`sf-complete-bar${isChapterCompleted ? ' is-completed' : ''}`}>
            <div className="sf-complete-copy">
              <h2>
                {isChapterCompleted && (
                  <button
                    type="button"
                    className="sf-complete-check-badge"
                    onClick={handleMarkChapterComplete}
                    aria-label={completeCopy.completed}
                  >
                    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" aria-hidden="true">
                      <path d="M4.5 10.5L8.2 14.2L15.6 6.4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                )}
                <span>{isChapterCompleted ? completeCopy.completed : completeCopy.finishHeading}</span>
              </h2>
              <p>{isChapterCompleted ? completeCopy.completedSub : completeCopy.finishSub}</p>
            </div>
            {isChapterCompleted ? (
              <a className="ip-primary" href={nextStudyHref}>
                {completeCopy.continueNext} →
              </a>
            ) : (
              <button
                type="button"
                className={`sf-complete-btn${stampingComplete ? ' is-stamping' : ''}`}
                onClick={handleMarkChapterComplete}
                disabled={stampingComplete}
              >
                <span className="sf-stamp-seal" aria-hidden="true">
                  <span className="sf-stamp-pulse" />
                  {stampingComplete && (
                    <span className="sf-stamp-sparks">
                      {[['-20px','-22px','#22a56b','0ms'],['20px','-22px','#3b6de0','30ms'],['-28px','-2px','#eab308','50ms'],['28px','-2px','#de6b54','65ms'],['-16px','20px','#3b6de0','80ms'],['16px','20px','#22a56b','95ms']].map(([sx, sy, sc, sd], idx) => (
                        <span key={idx} className="sf-stamp-spark" style={{ '--sx': sx, '--sy': sy, '--sc': sc, '--sd': sd } as React.CSSProperties} />
                      ))}
                    </span>
                  )}
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <circle className="sf-stamp-ring" cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path className="sf-stamp-check" d="M8.4 12.4 L10.9 14.8 L15.8 9.6" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="sf-complete-label">{completeCopy.markComplete}</span>
              </button>
            )}
          </div>
        )}

        <nav className="ln-navigation" aria-label="Lesson navigation">
          {lesson.prevLesson ? (
            <a
              href={lessonStudyHref(lesson.prevLesson.lessonNumber)}
              rel="prev"
            >
              <GlyphSvg name="chevron-left" size={18} />
              <span>
                <span>{ui.prevLesson}</span>
                <strong lang={supportLang}>
                  {t('Lesson {id}', { id: lesson.prevLesson.lessonNumber })} · {prevTitle}
                </strong>
              </span>
            </a>
          ) : (
            <a href={isArticoIOS ? '#/foundation/tongue-intro/study' : directoryHref()} rel="prev">
              <GlyphSvg name="chevron-left" size={18} />
              <span>
                <span>{isArticoIOS ? ui.prevLesson : BACK_TO_SOCIAL[supportLang][0]}</span>
                <strong>{isArticoIOS ? LEVEL_ZERO_PREV_TITLE[supportLang] : BACK_TO_SOCIAL[supportLang][1]}</strong>
              </span>
            </a>
          )}

          {mode === 'study' && !isChapterCompleted ? (
            <button
              type="button"
              className={`sf-nav-complete-btn${stampingComplete ? ' is-stamping' : ''}`}
              onClick={handleMarkChapterComplete}
              disabled={stampingComplete}
            >
              <span className="sf-stamp-seal" aria-hidden="true">
                <span className="sf-stamp-pulse" />
                {stampingComplete && (
                  <span className="sf-stamp-sparks">
                    {[['-20px','-22px','#22a56b','0ms'],['20px','-22px','#3b6de0','30ms'],['-28px','-2px','#eab308','50ms'],['28px','-2px','#de6b54','65ms'],['-16px','20px','#3b6de0','80ms'],['16px','20px','#22a56b','95ms']].map(([sx, sy, sc, sd], idx) => (
                      <span key={idx} className="sf-stamp-spark" style={{ '--sx': sx, '--sy': sy, '--sc': sc, '--sd': sd } as React.CSSProperties} />
                    ))}
                  </span>
                )}
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                  <circle className="sf-stamp-ring" cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <path className="sf-stamp-check" d="M8.4 12.4 L10.9 14.8 L15.8 9.6" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="sf-complete-label">{completeCopy.markComplete}</span>
            </button>
          ) : (
            <a href={nextStudyHref} rel="next">
              <span>
                <span>{isChapterCompleted ? completeCopy.completedNext : ui.nextLesson}</span>
                <strong lang={supportLang}>{nextDisplayLabel}</strong>
              </span>
              <GlyphSvg name="chevron-right" size={18} />
            </a>
          )}
        </nav>
      </footer>
    </div>
  );
}

// Saving a scroll position in the shell must not re-render every study block.
export default React.memo(function SocialFluencyWithWording(props: React.ComponentProps<typeof SocialFluencyLesson>) {
  return <SocialWordingProvider><SocialFluencyLesson {...props} /></SocialWordingProvider>;
});
