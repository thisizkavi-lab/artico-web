import React, { useCallback, useEffect, useRef, useState } from 'react';
import '../chapter.css';
import '../readable-course.css';
import '../social-reference-study.css';
import '../phrase-study-context.css';
import '../introductions.css';
import '../learning-flow.css';
import '../lesson-navigation.css';
import '../social-study-notes.css';
import '../social-study-surfaces.css';
import './social-fluency-v5.css';

import { useLanguage } from '../Language';
import { loadRecordingGroup, socialRecordingGroup } from '../recordedCourseAudio';
import type { LessonData, SupportLang } from './types/course';
import {
  DATA_SCHEMA_VERSION,
  fetchLesson,
  getCachedLesson,
} from './lib/data';
import { isSupportLang, resolveText, UI_STRINGS } from './lib/i18n';
import { lessonPracticeHref, lessonStudyHref } from './lib/route';
import { stopSpeech } from './lib/speech';
import { setLastLesson, useLearnerStore } from './lib/store';
import { StudyLessonView } from './components/StudyLessonView';
import { PracticeLessonView } from './components/PracticeLessonView';
import { AlertIcon, CurriculumGlyph, GlyphSvg } from './components/Icons';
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
  ne: 'शब्दावली · ७८ विषय',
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

export default function SocialFluencyLesson({
  route,
  save,
}: SocialFluencyLessonProps) {
  const { activeLanguage } = useLanguage();
  const supportLang: SupportLang = isSupportLang(activeLanguage)
    ? activeLanguage
    : 'en';
  const ui = UI_STRINGS[supportLang];
  const { actions } = useLearnerStore();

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
  const contentsDetailsRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    stopSpeech();
    if (lessonNumber >= 1 && lessonNumber <= TOTAL_SOCIAL_LESSONS) {
      void loadRecordingGroup(socialRecordingGroup(lessonNumber));
    }
    if (contentsDetailsRef.current) {
      contentsDetailsRef.current.open = false;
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

    void fetchLesson(lessonNumber)
      .then((data) => {
        if (cancelled) return;
        setActiveLesson(data);
        setLoading(false);
        setLastLesson(data.lessonNumber);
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

  const handleLessonVisited = useCallback(
    (num: number) => {
      actions.markVisited(num);
    },
    [actions]
  );

  const handleLessonPracticed = useCallback(
    (num: number) => {
      actions.markPracticed(num);
    },
    [actions]
  );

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
  const localizedLessonSubtitle =
    supportLang !== 'en' && lesson.localizedTitle
      ? resolveText(lesson.localizedTitle, supportLang)
      : '';
  const prevLocTitle =
    supportLang !== 'en' && lesson.prevLesson?.localizedTitle
      ? resolveText(lesson.prevLesson.localizedTitle, supportLang)
      : '';
  const nextLocTitle =
    supportLang !== 'en' && lesson.nextLesson?.localizedTitle
      ? resolveText(lesson.nextLesson.localizedTitle, supportLang)
      : '';
  const lessonHref = mode === 'practice' ? lessonPracticeHref : lessonStudyHref;
  const nextHref = lesson.nextLesson
    ? lessonHref(lesson.nextLesson.lessonNumber)
    : `#/lesson/${VOCABULARY_CHAPTER_ID}/study`;

  return (
    <div className="ip-page sfv5-page" lang={supportLang}>
      <header className="ip-lesson-heading ip-lesson-heading-social">
        <div className="ip-heading-title">
          <CurriculumGlyph unitRoman={lesson.unitRoman} size={30} />
          <div className="ip-heading-title-stack">
            <h1 lang="en">{lesson.title}</h1>
            {localizedLessonSubtitle && (
              <p className="ip-lesson-localized-title" lang={supportLang}>
                {localizedLessonSubtitle}
              </p>
            )}
          </div>
        </div>
        <p className="ip-lesson-goal">{resolveText(lesson.goal, supportLang)}</p>
      </header>

      <div className="ip-mode-bar">
        <nav className="ip-mode-switch" aria-label="Lesson mode">
          <a
            href={lessonStudyHref(lesson.lessonNumber)}
            aria-current={mode === 'study' ? 'page' : undefined}
          >
            <GlyphSvg name="book" size={18} />
            <span>{ui.study}</span>
          </a>
          <a
            href={lessonPracticeHref(lesson.lessonNumber)}
            aria-current={mode === 'practice' ? 'page' : undefined}
          >
            <GlyphSvg name="headphones" size={18} />
            <span>{ui.practice}</span>
          </a>
        </nav>

        <nav className="sfv5-phone-adjacent" aria-label={supportLang === 'ja' ? 'レッスンの切り替え' : 'Browse lessons'}>
          {lesson.prevLesson ? (
            <a href={lessonHref(lesson.prevLesson.lessonNumber)} rel="prev"
              aria-label={ui.prevLesson} title={prevLocTitle || lesson.prevLesson.title}>
              <GlyphSvg name="chevron-left" size={22} />
            </a>
          ) : (
            <span aria-hidden="true"><GlyphSvg name="chevron-left" size={22} /></span>
          )}
          <a href={nextHref} rel="next" aria-label={ui.nextLesson}
            title={nextLocTitle || lesson.nextLesson?.title || VOCAB_LINK_TITLE[supportLang]}>
            <GlyphSvg name="chevron-right" size={22} />
          </a>
        </nav>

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

      {mode === 'study' ? (
        <StudyLessonView
          key={`study-${lesson.lessonNumber}`}
          lesson={lesson}
          lang={supportLang}
          focusedLineId={lineId}
          onVisited={handleLessonVisited}
        />
      ) : (
        <PracticeLessonView
          key={`practice-${lesson.lessonNumber}`}
          lesson={lesson}
          lang={supportLang}
          initialLineId={lineId}
          onPracticed={handleLessonPracticed}
          onSyncSave={save}
        />
      )}

      <footer className="ln-footer">
        {mode === 'study' && (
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
                <strong lang="en">
                  Lesson {lesson.prevLesson.lessonNumber} ·{' '}
                  {lesson.prevLesson.title}
                </strong>
                {prevLocTitle && (
                  <small className="ln-nav-localized" lang={supportLang}>
                    {prevLocTitle}
                  </small>
                )}
              </span>
            </a>
          ) : (
            <a href="#/foundation/tongue-intro/study" rel="prev">
              <GlyphSvg name="chevron-left" size={18} />
              <span>
                <span>{ui.prevLesson}</span>
                <strong>{LEVEL_ZERO_PREV_TITLE[supportLang]}</strong>
              </span>
            </a>
          )}

          {lesson.nextLesson ? (
            <a
              href={lessonStudyHref(lesson.nextLesson.lessonNumber)}
              rel="next"
            >
              <span>
                <span>{ui.nextLesson}</span>
                <strong lang="en">
                  Lesson {lesson.nextLesson.lessonNumber} ·{' '}
                  {lesson.nextLesson.title}
                </strong>
                {nextLocTitle && (
                  <small className="ln-nav-localized" lang={supportLang}>
                    {nextLocTitle}
                  </small>
                )}
              </span>
              <GlyphSvg name="chevron-right" size={18} />
            </a>
          ) : (
            <a href={`#/lesson/${VOCABULARY_CHAPTER_ID}/study`} rel="next">
              <span>
                <span>{ui.nextLesson}</span>
                <strong>
                  Chapter {VOCABULARY_CHAPTER_ID} ·{' '}
                  {VOCAB_LINK_TITLE[supportLang]}
                </strong>
              </span>
              <GlyphSvg name="chevron-right" size={18} />
            </a>
          )}
        </nav>
      </footer>
    </div>
  );
}
