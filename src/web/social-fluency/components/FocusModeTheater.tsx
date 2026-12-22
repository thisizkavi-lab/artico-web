import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { LessonData, SectionAccent, StudyBlock, SupportLang } from '../types/course';
import { resolveText } from '../lib/i18n';
import { useLessonWording } from '../lib/socialWording';
import { stopSpeech } from '../lib/speech';
import {
  buildStudyFocusSlides,
  findSlideIndexForBlockOrSection,
  type StudyFocusSlide,
} from '../lib/focusSlides';
import { socialChapterTitle } from '../navigationLabels';
import { CoffeeShopMenu } from './study/cafe/CoffeeShopMenu';
import {
  ConversationCard,
  GuideCalloutCard,
  InteractiveFlowCard,
  PhraseClustersCard,
  PhraseShelfCard,
  QAPairsCard,
  SectionZeroSurface,
  SituationTableCard,
  VocabCardsCard,
  VocabPrepCard,
} from './study/StudyBlocks';
import { PracticeLessonView, type PracticeFocusStage } from './PracticeLessonView';
import { isTextMessageScene } from './study/stage3d/sceneMedium';
import { setIOSChromeHidden, triggerIOSHaptic } from '../../iosCourseHost';
import './focus-mode.css';

export const FOCUS_UI_COPY: Record<
  SupportLang,
  {
    focusButton: string;
    focusButtonTitle: string;
    exitFocus: string;
    exitFocusTitle: string;
    previous: string;
    next: string;
    prevSection: string;
    nextSection: string;
    studyLabel: string;
    practiceLabel: string;
    jumpToCard: string;
    handoffBadge: string;
    handoffTitle: string;
    handoffSub: (count: number) => string;
    practiceInFocus: string;
    backToLesson: string;
    stepShadowing: string;
    stepRehearsal: string;
    stepSituations: string;
    practiceFocusAria: string;
    studyFocusAria: string;
  }
> = {
  en: {
    focusButton: 'Focus',
    focusButtonTitle: 'Focus mode — study one card at a time',
    exitFocus: 'Exit focus',
    exitFocusTitle: 'Exit focus for this session (Esc)',
    previous: 'Previous',
    next: 'Next',
    prevSection: 'Previous section',
    nextSection: 'Next section',
    studyLabel: 'Study',
    practiceLabel: 'Practice',
    jumpToCard: 'Jump to card',
    handoffBadge: 'Study complete',
    handoffTitle: 'Ready to try it out loud?',
    handoffSub: (n) =>
      `You moved through all ${n} cards in this chapter. Switch to Practice to shadow key phrases, rehearse scenes, and check real situations.`,
    practiceInFocus: 'Start Practice in Focus',
    backToLesson: 'Return to scroll view',
    stepShadowing: 'Shadowing',
    stepRehearsal: 'Rehearsal',
    stepSituations: 'Situations',
    practiceFocusAria: 'Practice Focus Mode',
    studyFocusAria: 'Study Focus Mode',
  },
  ja: {
    focusButton: '集中',
    focusButtonTitle: 'フォーカスモード — 1枚ずつ集中して学習',
    exitFocus: '集中を終了',
    exitFocusTitle: '今回の集中モードを終了 (Esc)',
    previous: '前へ',
    next: '次へ',
    prevSection: '前のセクション',
    nextSection: '次のセクション',
    studyLabel: '学習',
    practiceLabel: '練習',
    jumpToCard: 'カードを選ぶ',
    handoffBadge: '学習完了',
    handoffTitle: '声に出して練習しましょう',
    handoffSub: (n) =>
      `この章の全 ${n} 枚のカードを確認しました。練習モードでシャドーイング、リハーサル、場面チェックに進めます。`,
    practiceInFocus: 'フォーカスで練習をはじめる',
    backToLesson: '通常のスクロール表示に戻る',
    stepShadowing: 'シャドーイング',
    stepRehearsal: 'リハーサル',
    stepSituations: '場面チェック',
    practiceFocusAria: '練習フォーカスモード',
    studyFocusAria: '学習フォーカスモード',
  },
  ne: {
    focusButton: 'फोकस',
    focusButtonTitle: 'फोकस मोड — एकपटकमा एउटा कार्डमा केन्द्रित',
    exitFocus: 'फोकस बन्द',
    exitFocusTitle: 'यो सत्रको फोकस बन्द गर्नुहोस् (Esc)',
    previous: 'अघिल्लो',
    next: 'अर्को',
    prevSection: 'अघिल्लो खण्ड',
    nextSection: 'अर्को खण्ड',
    studyLabel: 'अध्ययन',
    practiceLabel: 'अभ्यास',
    jumpToCard: 'कार्ड छान्नुहोस्',
    handoffBadge: 'अध्ययन पूरा भयो',
    handoffTitle: 'अब बोलेर अभ्यास गर्ने?',
    handoffSub: (n) =>
      `तपाईंले यस अध्यायका सबै ${n} कार्डहरू पूरा गर्नुभयो। अब अभ्यासमा गएर वाक्यांश दोहोर्‍याउनुहोस् र वास्तविक परिस्थिति जाँच्नुहोस्।`,
    practiceInFocus: 'फोकसमा अभ्यास सुरु गर्नुहोस्',
    backToLesson: 'सामान्य दृश्यमा फर्कनुहोस्',
    stepShadowing: 'दोहोर्‍याउने',
    stepRehearsal: 'रिहर्सल',
    stepSituations: 'परिस्थिति',
    practiceFocusAria: 'अभ्यास फोकस मोड',
    studyFocusAria: 'अध्ययन फोकस मोड',
  },
  zh: {
    focusButton: '专注',
    focusButtonTitle: '专注模式 — 逐张卡片沉浸学习',
    exitFocus: '退出专注',
    exitFocusTitle: '退出本次专注模式 (Esc)',
    previous: '上一张',
    next: '下一张',
    prevSection: '上一部分',
    nextSection: '下一部分',
    studyLabel: '学习',
    practiceLabel: '练习',
    jumpToCard: '跳转卡片',
    handoffBadge: '学习完成',
    handoffTitle: '准备好开口练习了吗？',
    handoffSub: (n) =>
      `你已完成本章全部 ${n} 张卡片。切换到练习模式进行跟读、情景排练和真实情境测试。`,
    practiceInFocus: '在专注模式中开始练习',
    backToLesson: '返回滚动视图',
    stepShadowing: '跟读练习',
    stepRehearsal: '情景排练',
    stepSituations: '真实情境',
    practiceFocusAria: '练习专注模式',
    studyFocusAria: '学习专注模式',
  },
  ko: {
    focusButton: '집중',
    focusButtonTitle: '집중 모드 — 한 번에 한 카드씩 학습',
    exitFocus: '집중 종료',
    exitFocusTitle: '이번 세션 집중 모드 종료 (Esc)',
    previous: '이전',
    next: '다음',
    prevSection: '이전 섹션',
    nextSection: '다음 섹션',
    studyLabel: '학습',
    practiceLabel: '연습',
    jumpToCard: '카드로 이동',
    handoffBadge: '학습 완료',
    handoffTitle: '이제 소리 내어 연습해 볼까요?',
    handoffSub: (n) =>
      `이 장의 카드 ${n}장을 모두 살펴봤어요. 연습 모드에서 섀도잉, 리허설, 실전 상황 퀴즈를 이어가 보세요.`,
    practiceInFocus: '집중 모드에서 연습 시작',
    backToLesson: '스크롤 보기로 돌아가기',
    stepShadowing: '섀도잉',
    stepRehearsal: '리허설',
    stepSituations: '실전 상황',
    practiceFocusAria: '연습 집중 모드',
    studyFocusAria: '학습 집중 모드',
  },
};

const ACCENT_PALETTES: Record<SectionAccent, Record<string, string>> = {
  blue: {
    '--ar-section-top': '#edf3fe',
    '--ar-section-bottom': '#f8faff',
    '--ar-section-accent': '#5c7fbe',
  },
  teal: {
    '--ar-section-top': '#eaf6f4',
    '--ar-section-bottom': '#f8fbfa',
    '--ar-section-accent': '#4a988c',
  },
  purple: {
    '--ar-section-top': '#f0eef9',
    '--ar-section-bottom': '#faf9fd',
    '--ar-section-accent': '#8b7ab6',
  },
  warm: {
    '--ar-section-top': '#faf2ea',
    '--ar-section-bottom': '#fdfaf7',
    '--ar-section-accent': '#bc8b68',
  },
};

export interface FocusModeTheaterProps {
  lesson: LessonData;
  mode: 'study' | 'practice';
  lang: SupportLang;
  initialTargetId?: string | null;
  focusedLineId?: string | null;
  onExit: (lastSectionId?: string) => void;
  onGoToPracticeInFocus: () => void;
  onVisited?: (lessonNumber: number) => void;
  onPracticed?: (lessonNumber: number) => void;
  onSyncSave?: (item: { id: string; en: string; ja: string; chapter: string }) => void;
}

export const FocusIconSvg: React.FC<{ size?: number }> = ({ size = 15 }) => (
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
    <path d="M4 9V6a2 2 0 0 1 2-2h3" />
    <path d="M15 4h3a2 2 0 0 1 2 2v3" />
    <path d="M20 15v3a2 2 0 0 1-2 2h-3" />
    <path d="M9 20H6a2 2 0 0 1-2-2v-3" />
    <circle cx="12" cy="12" r="2.2" />
  </svg>
);

export const FocusModeTheater: React.FC<FocusModeTheaterProps> = ({
  lesson,
  mode,
  lang,
  initialTargetId,
  focusedLineId,
  onExit,
  onGoToPracticeInFocus,
  onVisited,
  onPracticed,
  onSyncSave,
}) => {
  const copy = FOCUS_UI_COPY[lang] ?? FOCUS_UI_COPY.en;
  const ui = useLessonWording(lang);
  const chapterTitle = socialChapterTitle(lesson.lessonNumber, lang);
  const chapterNum = String(lesson.lessonNumber).padStart(2, '0');

  const studySlides = useMemo(
    () => buildStudyFocusSlides(lesson, lang),
    [lesson, lang]
  );

  const [slideIdx, setSlideIdx] = useState<number>(() =>
    findSlideIndexForBlockOrSection(studySlides, initialTargetId)
  );
  const [jumpOpen, setJumpOpen] = useState(false);

  const hasSpokenScenes = useMemo(
    () =>
      lesson.sections
        .flatMap((sec) => sec.blocks)
        .some(
          (b) =>
            b.kind === 'conversation' &&
            b.mode === 'spoken' &&
            !isTextMessageScene(b.id) &&
            b.turns.length > 0
        ),
    [lesson]
  );

  const practiceStages = useMemo<
    Array<{ id: PracticeFocusStage; label: string }>
  >(() => {
    const out: Array<{ id: PracticeFocusStage; label: string }> = [
      { id: 'picker', label: copy.stepShadowing },
    ];
    if (hasSpokenScenes) {
      out.push({ id: 'rehearsal', label: copy.stepRehearsal });
    }
    if ((lesson.situationalQuestions?.length ?? 0) > 0) {
      out.push({ id: 'quiz', label: copy.stepSituations });
    }
    return out;
  }, [copy.stepRehearsal, copy.stepShadowing, copy.stepSituations, hasSpokenScenes, lesson.situationalQuestions]);

  const [practiceStageIdx, setPracticeStageIdx] = useState(0);
  const [shadowingSessionActive, setShadowingSessionActive] = useState(false);

  const stageScrollRef = useRef<HTMLDivElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  // Reset indices when switching chapters or modes
  useEffect(() => {
    setSlideIdx(findSlideIndexForBlockOrSection(studySlides, initialTargetId));
    setPracticeStageIdx(0);
    setShadowingSessionActive(false);
    setJumpOpen(false);
  }, [lesson.lessonNumber, mode, initialTargetId, studySlides]);

  useEffect(() => {
    if (mode === 'study') {
      onVisited?.(lesson.lessonNumber);
    }
  }, [lesson.lessonNumber, mode, onVisited]);

  // Lock background viewport scroll while Focus Theater is mounted
  useEffect(() => {
    const prevBodyOverflow = document.body.style.overflow;
    const viewport = document.querySelector<HTMLElement>('.aw-viewport');
    const prevViewportOverflow = viewport ? viewport.style.overflow : '';
    document.body.style.overflow = 'hidden';
    if (viewport) viewport.style.overflow = 'hidden';
    document.documentElement.dataset.articoFocus = 'active';
    setIOSChromeHidden(true);
    return () => {
      stopSpeech();
      setIOSChromeHidden(false);
      document.body.style.overflow = prevBodyOverflow;
      if (viewport) viewport.style.overflow = prevViewportOverflow;
      delete document.documentElement.dataset.articoFocus;
    };
  }, []);

  const currentStudySlide: StudyFocusSlide =
    studySlides[Math.min(slideIdx, studySlides.length - 1)] ?? studySlides[0];
  const currentPracticeStage =
    practiceStages[Math.min(practiceStageIdx, practiceStages.length - 1)] ??
    practiceStages[0];

  const scrollStageTop = useCallback(() => {
    stageScrollRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const goToStudySlide = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(studySlides.length - 1, nextIndex));
      if (clamped === slideIdx) {
        setJumpOpen(false);
        return;
      }
      stopSpeech();
      triggerIOSHaptic('selection');
      setJumpOpen(false);
      setSlideIdx(clamped);
      scrollStageTop();
    },
    [scrollStageTop, slideIdx, studySlides.length]
  );

  const goToPracticeStage = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(practiceStages.length - 1, nextIndex));
      if (clamped === practiceStageIdx) return;
      stopSpeech();
      setShadowingSessionActive(false);
      setPracticeStageIdx(clamped);
      scrollStageTop();
    },
    [practiceStageIdx, practiceStages.length, scrollStageTop]
  );

  const handleExit = useCallback(() => {
    stopSpeech();
    let targetSection: string | undefined;
    if (mode === 'study' && currentStudySlide) {
      targetSection = currentStudySlide.sectionId;
    } else if (mode === 'practice' && currentPracticeStage) {
      targetSection =
        currentPracticeStage.id === 'quiz'
          ? 'ip-situations'
          : currentPracticeStage.id === 'rehearsal'
            ? 'scene-rehearsal'
            : 'practice-entry-heading';
    }
    onExit(targetSection);
  }, [currentPracticeStage, currentStudySlide, mode, onExit]);

  // Keyboard navigation: Esc exits, ArrowLeft / ArrowRight steps slides
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (document.querySelector('dialog[open], .ob-backdrop, .ac-modal-backdrop')) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const inEditable = Boolean(
        target &&
          (target.tagName === 'INPUT' ||
            target.tagName === 'TEXTAREA' ||
            target.tagName === 'SELECT' ||
            target.isContentEditable)
      );

      if (e.key === 'Escape') {
        e.preventDefault();
        if (jumpOpen) {
          setJumpOpen(false);
        } else {
          handleExit();
        }
        return;
      }

      if (inEditable) return;
      if (target?.closest('.pia-player')) return;

      if (mode === 'study') {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          if (slideIdx < studySlides.length - 1) goToStudySlide(slideIdx + 1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          if (slideIdx > 0) goToStudySlide(slideIdx - 1);
        }
      } else if (!shadowingSessionActive) {
        if (e.key === 'ArrowRight' && practiceStageIdx < practiceStages.length - 1) {
          e.preventDefault();
          goToPracticeStage(practiceStageIdx + 1);
        } else if (e.key === 'ArrowLeft' && practiceStageIdx > 0) {
          e.preventDefault();
          goToPracticeStage(practiceStageIdx - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    goToPracticeStage,
    goToStudySlide,
    handleExit,
    jumpOpen,
    mode,
    practiceStageIdx,
    practiceStages.length,
    shadowingSessionActive,
    slideIdx,
    studySlides.length,
  ]);

  const renderStudyBlock = (
    block: StudyBlock,
    slide: Extract<StudyFocusSlide, { kind: 'block' }>
  ) => {
    const hideSubheading =
      slide.singleBlockInSection ||
      (slide.usesSingleHeader &&
        (block.kind === 'phrase-clusters' || block.kind === 'vocab-prep'));

    switch (block.kind) {
      case 'phrase-shelf':
        return (
          <PhraseShelfCard
            key={block.id}
            block={block}
            lang={lang}
            focusedLineId={focusedLineId}
            highlightedLineId={focusedLineId}
            hideTitle={hideSubheading}
          />
        );
      case 'qa-pairs':
        return (
          <QAPairsCard
            key={block.id}
            block={block}
            lang={lang}
            highlightedLineId={focusedLineId}
            hideTitle={hideSubheading}
          />
        );
      case 'guide-callout':
        return (
          <GuideCalloutCard
            key={block.id}
            block={block}
            lang={lang}
            highlightedLineId={focusedLineId}
          />
        );
      case 'flow-card':
        return (
          <InteractiveFlowCard
            key={block.id}
            block={block}
            lang={lang}
            focusedLineId={focusedLineId}
            highlightedLineId={focusedLineId}
          />
        );
      case 'situation-table':
        return (
          <SituationTableCard
            key={block.id}
            block={block}
            lang={lang}
            highlightedLineId={focusedLineId}
            hideTitle={hideSubheading}
          />
        );
      case 'phrase-clusters':
        return (
          <PhraseClustersCard
            key={block.id}
            block={block}
            lang={lang}
            highlightedLineId={focusedLineId}
            hideTitle={hideSubheading}
            spatialVariant="option-b"
          />
        );
      case 'vocab-cards':
        return (
          <VocabCardsCard
            key={block.id}
            block={block}
            lang={lang}
            lessonNumber={lesson.lessonNumber}
            highlightedLineId={focusedLineId}
            hideTitle={slide.singleBlockInSection}
          />
        );
      case 'vocab-prep': {
        const Prep = block.id === 'l42-vocab-prep' ? CoffeeShopMenu : VocabPrepCard;
        return (
          <Prep
            key={block.id}
            block={block}
            lang={lang}
            highlightedLineId={focusedLineId}
            hideTitle={hideSubheading}
          />
        );
      }
      case 'conversation':
        return (
          <ConversationCard
            key={block.id}
            block={block}
            lesson={lesson}
            lang={lang}
            highlightedLineId={focusedLineId}
            exampleIndex={slide.conversationIndex}
            totalExamples={slide.totalConversationsInSection}
            showInActionBadge={
              !slide.singleBlockInSection && slide.totalConversationsInSection === 1
            }
          />
        );
    }
  };

  const progressPct =
    mode === 'study'
      ? Math.round(((slideIdx + 1) / Math.max(1, studySlides.length)) * 100)
      : Math.round(((practiceStageIdx + 1) / Math.max(1, practiceStages.length)) * 100);

  const portalHost =
    (typeof document !== 'undefined' && document.querySelector('.aw-app')) ||
    (typeof document !== 'undefined' ? document.body : null);

  if (!portalHost) return null;

  return createPortal(
    <div
      ref={dialogRef}
      className="fm-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'study' ? copy.studyFocusAria : copy.practiceFocusAria}
      lang={lang}
      onClick={(e) => {
        if (e.target === e.currentTarget) handleExit();
      }}
    >
      {/* Top minimal distraction-free header */}
      <header className="fm-topbar">
        <div className="fm-topbar-inner">
          <div className="fm-topbar-meta">
            <span className="fm-mode-chip">
              <FocusIconSvg size={13} />
              <span>{mode === 'study' ? copy.studyLabel : copy.practiceLabel}</span>
            </span>
            <span className="fm-chapter-label">
              {chapterNum} · {chapterTitle}
            </span>
          </div>

          <div className="fm-topbar-right">
            {mode === 'study' ? (
              <span className="fm-counter" aria-live="polite">
                {slideIdx + 1} / {studySlides.length}
              </span>
            ) : (
              !shadowingSessionActive &&
              practiceStages.length > 1 && (
                <div className="fm-practice-tabs" role="tablist" aria-label={copy.practiceLabel}>
                  {practiceStages.map((stage, i) => (
                    <button
                      key={stage.id}
                      type="button"
                      role="tab"
                      aria-selected={i === practiceStageIdx}
                      className={`fm-practice-tab${i === practiceStageIdx ? ' is-active' : ''}`}
                      onClick={() => goToPracticeStage(i)}
                    >
                      {stage.label}
                    </button>
                  ))}
                </div>
              )
            )}
            <button
              type="button"
              className="fm-exit-btn"
              onClick={handleExit}
              aria-label={copy.exitFocus}
              title={copy.exitFocusTitle}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="m5 5 10 10M5 15 15 5" />
              </svg>
              <span>{copy.exitFocus}</span>
            </button>
          </div>
        </div>

        {mode === 'study' && (
          <div className="fm-progress-track" aria-hidden="true">
            <div className="fm-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        )}
      </header>

      {/* Center elevated card stage */}
      <div
        ref={stageScrollRef}
        className="fm-stage-scroll"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            if (jumpOpen) setJumpOpen(false);
          }
        }}
      >
        <div className="fm-stage-inner ip-page sfv5-page">
          {mode === 'study' ? (
            <div
              key={currentStudySlide.id}
              className="fm-slide-frame ip-reading ar-page ar-compact-study-notes"
            >
              {currentStudySlide.kind === 'start' && (
                <SectionZeroSurface sectionZero={lesson.sectionZero} lang={lang} />
              )}

              {currentStudySlide.kind === 'block' &&
                (currentStudySlide.block.kind === 'conversation' ? (
                  <div className="fm-scene-slide">
                    <div className="fm-slide-kicker">
                      <span>{currentStudySlide.sectionNumber}</span>
                      <strong>{currentStudySlide.sectionTitle}</strong>
                    </div>
                    {renderStudyBlock(currentStudySlide.block, currentStudySlide)}
                  </div>
                ) : (
                  <section
                    className="ar-section fm-focus-section"
                    style={ACCENT_PALETTES[currentStudySlide.accent] as React.CSSProperties}
                  >
                    <header className="ar-section-heading">
                      <div className="ar-section-heading-copy">
                        <h2>
                          <span>{currentStudySlide.sectionNumber}</span>{' '}
                          {currentStudySlide.sectionTitle}
                        </h2>
                        {currentStudySlide.sectionLead && (
                          <p>{currentStudySlide.sectionLead}</p>
                        )}
                      </div>
                    </header>
                    {renderStudyBlock(currentStudySlide.block, currentStudySlide)}
                  </section>
                ))}

              {currentStudySlide.kind === 'handoff' && (
                <section className="fm-handoff-card">
                  <span className="fm-handoff-badge">{copy.handoffBadge}</span>
                  <h2>{copy.handoffTitle}</h2>
                  <p>{copy.handoffSub(currentStudySlide.totalTeachingCards)}</p>
                  <div className="fm-handoff-actions">
                    <button
                      type="button"
                      className="ip-primary fm-handoff-primary"
                      onClick={() => {
                        stopSpeech();
                        onGoToPracticeInFocus();
                      }}
                    >
                      {copy.practiceInFocus} →
                    </button>
                    <button
                      type="button"
                      className="ip-secondary fm-handoff-secondary"
                      onClick={handleExit}
                    >
                      {copy.backToLesson}
                    </button>
                  </div>
                </section>
              )}
            </div>
          ) : (
            <div
              key={`practice-${currentPracticeStage.id}`}
              className={`fm-slide-frame fm-practice-frame${shadowingSessionActive ? ' is-shadowing' : ''}`}
            >
              <PracticeLessonView
                key={`focus-practice-${lesson.lessonNumber}`}
                lesson={lesson}
                lang={lang}
                initialLineId={focusedLineId}
                focusStage={currentPracticeStage.id}
                onSessionActiveChange={setShadowingSessionActive}
                onPracticed={onPracticed}
                onSyncSave={onSyncSave}
              />
            </div>
          )}
        </div>
      </div>

      {/* Bottom slim presentation navigation dock */}
      {mode === 'study' && (
        <footer className="fm-footer">
          <div className="fm-footer-inner">
            <button
              type="button"
              className="fm-nav-btn"
              disabled={slideIdx === 0}
              onClick={() => goToStudySlide(slideIdx - 1)}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5 5.5 8 10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{copy.previous}</span>
            </button>

            <div className="fm-jump-wrap">
              <button
                type="button"
                className="fm-jump-trigger"
                aria-expanded={jumpOpen}
                aria-label={copy.jumpToCard}
                onClick={() => setJumpOpen((v) => !v)}
              >
                <span className="fm-jump-count">
                  {slideIdx + 1}/{studySlides.length}
                </span>
                <span className="fm-jump-label">{currentStudySlide.label}</span>
                <svg
                  className={jumpOpen ? 'is-open' : undefined}
                  width="13"
                  height="13"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="m4 10 4-4 4 4"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {jumpOpen && (
                <div className="fm-jump-popover" role="menu" aria-label={copy.jumpToCard}>
                  {studySlides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      role="menuitemradio"
                      aria-checked={idx === slideIdx}
                      className={`fm-jump-item${idx === slideIdx ? ' is-current' : ''}`}
                      onClick={() => goToStudySlide(idx)}
                    >
                      <span className="fm-jump-item-num">
                        {s.sectionNumber || '→'}
                      </span>
                      <span className="fm-jump-item-title">{s.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {slideIdx < studySlides.length - 1 ? (
              <button
                type="button"
                className="fm-nav-btn is-primary"
                onClick={() => goToStudySlide(slideIdx + 1)}
              >
                <span>{copy.next}</span>
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M6 3.5 10.5 8 6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ) : (
              <button
                type="button"
                className="fm-nav-btn is-primary"
                onClick={() => {
                  stopSpeech();
                  onGoToPracticeInFocus();
                }}
              >
                <span>{ui.practice}</span>
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M6 3.5 10.5 8 6 12.5"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            )}
          </div>
        </footer>
      )}

      {mode === 'practice' && !shadowingSessionActive && practiceStages.length > 1 && (
        <footer className="fm-footer">
          <div className="fm-footer-inner">
            <button
              type="button"
              className="fm-nav-btn"
              disabled={practiceStageIdx === 0}
              onClick={() => goToPracticeStage(practiceStageIdx - 1)}
            >
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M10 3.5 5.5 8 10 12.5"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{copy.prevSection}</span>
            </button>

            <span className="fm-practice-step-indicator">
              {practiceStageIdx + 1} / {practiceStages.length} · {currentPracticeStage.label}
            </span>

            <button
              type="button"
              className="fm-nav-btn is-primary"
              disabled={practiceStageIdx >= practiceStages.length - 1}
              onClick={() => goToPracticeStage(practiceStageIdx + 1)}
            >
              <span>{copy.nextSection}</span>
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
        </footer>
      )}
    </div>,
    portalHost
  );
};
