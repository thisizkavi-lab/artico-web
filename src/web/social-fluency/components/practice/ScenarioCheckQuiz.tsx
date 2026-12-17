import React, { useEffect, useState } from 'react';
import type { SituationalQuestion, SupportLang } from '../../types/course';
import { quizPlace, rememberQuiz } from '../../lib/resume.js';
import { resolveText } from '../../lib/i18n';
import { useLessonWording } from '../../lib/socialWording';
import { speak, stopSpeech } from '../../lib/speech';
import {
  loadRecordingGroup,
  recordedClip,
  socialRecordingGroup,
} from '../../../recordedCourseAudio';
import { resolveRoleVoiceGender } from '../../../voicePreference';
import { SpotArtwork } from '../SpotArtwork';
import { resolveQuizPromptVisual } from './practiceVisuals';

export interface ScenarioCheckQuizProps {
  questions: SituationalQuestion[];
  lang: SupportLang;
  lessonNumber?: number;
  onPracticed?: (lessonNumber: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface FeedbackCopy {
  correctBadge: string;
  wrongBadge: string;
  yourPickLabel: (letter: string) => string;
  otherPickLabel: (letter: string) => string;
  bestReplyLabel: (letter: string) => string;
  inspectHint: string;
  listenOption: (letter: string) => string;
  finishBtn: string;
}

const FEEDBACK_COPY: Record<SupportLang, FeedbackCopy> = {
  en: {
    correctBadge: 'Natural choice',
    wrongBadge: 'Not quite',
    yourPickLabel: (l) => `Why ${l} feels off`,
    otherPickLabel: (l) => `Why ${l} feels off`,
    bestReplyLabel: (l) => `Why ${l} works best`,
    inspectHint: 'Tap any other option to see why it fits or feels off, or tap the speaker to hear it.',
    listenOption: (l) => `Listen to option ${l}`,
    finishBtn: 'See score',
  },
  ja: {
    correctBadge: '自然です',
    wrongBadge: '惜しい！',
    yourPickLabel: (l) => `${l} が少しズレる理由`,
    otherPickLabel: (l) => `${l} が少しズレる理由`,
    bestReplyLabel: (l) => `${l} がいちばん自然な理由`,
    inspectHint: '他の選択肢をタップすると理由を確認できます。スピーカーで音声も聞き比べられます。',
    listenOption: (l) => `選択肢 ${l} を聞く`,
    finishBtn: '結果を見る',
  },
  ne: {
    correctBadge: 'स्वाभाविक जवाफ',
    wrongBadge: 'अलि मिलेन',
    yourPickLabel: (l) => `${l} किन अलि मिलेन`,
    otherPickLabel: (l) => `${l} किन अलि मिलेन`,
    bestReplyLabel: (l) => `${l} किन सबैभन्दा राम्रो छ`,
    inspectHint: 'अरू विकल्प किन मिल्दैनन् हेर्न तिनमा ट्याप गर्नुहोस्, वा स्पिकर थिचेर सुन्नुहोस्।',
    listenOption: (l) => `विकल्प ${l} सुन्नुहोस्`,
    finishBtn: 'नतिजा हेर्नुहोस्',
  },
  zh: {
    correctBadge: '很自然',
    wrongBadge: '差一点',
    yourPickLabel: (l) => `为什么 ${l} 不太合适`,
    otherPickLabel: (l) => `为什么 ${l} 不太合适`,
    bestReplyLabel: (l) => `为什么 ${l} 最自然`,
    inspectHint: '点击其他选项可查看原因，点右侧小喇叭还能对比发音。',
    listenOption: (l) => `听选项 ${l}`,
    finishBtn: '查看得分',
  },
  ko: {
    correctBadge: '자연스러워요',
    wrongBadge: '아쉬워요',
    yourPickLabel: (l) => `${l}가 어색한 이유`,
    otherPickLabel: (l) => `${l}가 어색한 이유`,
    bestReplyLabel: (l) => `${l}가 가장 자연스러운 이유`,
    inspectHint: '다른 보기를 눌러 이유를 확인하거나 스피커 버튼으로 발음을 비교해 보세요.',
    listenOption: (l) => `보기 ${l} 듣기`,
    finishBtn: '결과 보기',
  },
};

const OptionCheckSvg: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m4.2 10.4 3.6 3.6L15.8 6" />
  </svg>
);

const OptionCrossSvg: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />
  </svg>
);

const FinishedCheckSvg: React.FC = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

const SpeakerMiniSvg: React.FC = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.85"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M11 5 6 9H3v6h3l5 4V5Z" />
    <path d="M15 9a4 4 0 0 1 0 6" />
    <path d="M18 6.5a8 8 0 0 1 0 11" />
  </svg>
);

function resolveOptionRecordingId(
  group: string,
  question: SituationalQuestion,
  optionIndex: number,
  voiceGender: 'female' | 'male',
): string | null {
  const optText = question.options[optionIndex];
  if (!optText) return null;
  const perOptionId = `quiz-${question.id}-opt${optionIndex}`;
  if (recordedClip(group, perOptionId, optText, voiceGender)) {
    return perOptionId;
  }
  if (optionIndex === question.correctIndex) {
    const legacyId = `quiz-${question.id}`;
    if (recordedClip(group, legacyId, optText, voiceGender)) {
      return legacyId;
    }
  }
  return null;
}

export const ScenarioCheckQuiz: React.FC<ScenarioCheckQuizProps> = ({
  questions,
  lang,
  lessonNumber = 1,
  onPracticed,
}) => {
  const ui = useLessonWording(lang);
  const fb = FEEDBACK_COPY[lang] ?? FEEDBACK_COPY.en;
  const [place] = useState(() => quizPlace(lessonNumber, questions));
  const [currentIndex, setCurrentIndex] = useState<number>(place?.currentIndex ?? 0);
  const [answersByIdx, setAnswersByIdx] = useState<Record<number, number>>(place?.answers ?? {});
  const [inspectedByIdx, setInspectedByIdx] = useState<Record<number, number>>({});
  const [playingOptIdx, setPlayingOptIdx] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [, setAudioRev] = useState(0);

  const recordingGroup = socialRecordingGroup(lessonNumber);

  useEffect(() => {
    let active = true;
    void loadRecordingGroup(recordingGroup).then(() => {
      if (active) setAudioRev((v) => v + 1);
    });
    return () => {
      active = false;
    };
  }, [recordingGroup]);

  useEffect(() => {
    rememberQuiz(lessonNumber, questions, currentIndex, answersByIdx, finished);
  }, [lessonNumber, questions, currentIndex, answersByIdx, finished]);

  useEffect(() => {
    setPlayingOptIdx(null);
    return () => {
      stopSpeech();
    };
  }, [currentIndex, finished]);

  if (questions.length === 0) {
    return null;
  }

  const currentQuestion = questions[currentIndex] ?? questions[0]!;
  const selectedOption =
    answersByIdx[currentIndex] !== undefined ? answersByIdx[currentIndex]! : null;
  const isRevealed = selectedOption !== null;
  const isSelectedCorrect = isRevealed && selectedOption === currentQuestion.correctIndex;
  const hasOptionExplanations =
    Array.isArray(currentQuestion.optionExplanations) &&
    currentQuestion.optionExplanations.length === currentQuestion.options.length;

  // Which option's note is currently inspected in the feedback card (defaults to the learner's pick)
  const inspectedOption =
    isRevealed
      ? inspectedByIdx[currentIndex] ?? selectedOption
      : null;

  const voiceGender = resolveRoleVoiceGender('you');
  const optionRecordingIds = currentQuestion.options.map((_, idx) =>
    resolveOptionRecordingId(recordingGroup, currentQuestion, idx, voiceGender),
  );
  const allOptionsHaveAudio = optionRecordingIds.every(Boolean);

  const correctCount = Object.entries(answersByIdx).reduce((sum, [qIdxStr, chosen]) => {
    const q = questions[Number(qIdxStr)];
    return q && q.correctIndex === chosen ? sum + 1 : sum;
  }, 0);

  const promptEn = resolveText(currentQuestion.prompt, 'en');
  const promptText = resolveText(currentQuestion.prompt, lang);
  const visual = resolveQuizPromptVisual(promptEn, currentIndex, lessonNumber);

  const playOption = (optionIndex: number) => {
    const text = currentQuestion.options[optionIndex];
    if (!text) return;
    const vg = resolveRoleVoiceGender('you');
    const recId =
      resolveOptionRecordingId(recordingGroup, currentQuestion, optionIndex, vg) ??
      (optionIndex === currentQuestion.correctIndex ? `quiz-${currentQuestion.id}` : undefined);
    if (!recId) return;
    setPlayingOptIdx(optionIndex);
    speak(text, {
      recordingId: recId,
      voiceGender: vg,
      speakerIndex: vg === 'male' ? 1 : 0,
      onStart: () => setPlayingOptIdx(optionIndex),
      onEnd: () => setPlayingOptIdx((cur) => (cur === optionIndex ? null : cur)),
      onCancel: () => setPlayingOptIdx((cur) => (cur === optionIndex ? null : cur)),
      onError: () => setPlayingOptIdx((cur) => (cur === optionIndex ? null : cur)),
    });
  };

  const handleOptionMainClick = (optionIndex: number) => {
    if (!isRevealed) {
      setAnswersByIdx((prev) => ({ ...prev, [currentIndex]: optionIndex }));
      setInspectedByIdx((prev) => ({ ...prev, [currentIndex]: optionIndex }));
      // Auto-play the natural right reply so the learner hears the target phrasing immediately
      playOption(currentQuestion.correctIndex);
      return;
    }
    // After revealing, tapping any other option lets the learner inspect why it fits or feels off
    if (hasOptionExplanations) {
      setInspectedByIdx((prev) => ({ ...prev, [currentIndex]: optionIndex }));
    }
  };

  const handleNext = () => {
    stopSpeech();
    setPlayingOptIdx(null);
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setFinished(true);
      onPracticed?.(lessonNumber);
    }
  };

  const handleRestart = () => {
    stopSpeech();
    setPlayingOptIdx(null);
    setCurrentIndex(0);
    setAnswersByIdx({});
    setInspectedByIdx({});
    setFinished(false);
  };

  const correctLetter = OPTION_LETTERS[currentQuestion.correctIndex] ?? String(currentQuestion.correctIndex + 1);
  const inspectedLetter =
    inspectedOption !== null
      ? OPTION_LETTERS[inspectedOption] ?? String(inspectedOption + 1)
      : null;

  const generalExplanation = currentQuestion.explanation
    ? resolveText(currentQuestion.explanation, lang)
    : '';
  const bestOptionExplanation =
    hasOptionExplanations && currentQuestion.optionExplanations?.[currentQuestion.correctIndex]
      ? resolveText(currentQuestion.optionExplanations[currentQuestion.correctIndex]!, lang)
      : generalExplanation;
  const inspectedWrongExplanation =
    inspectedOption !== null &&
    inspectedOption !== currentQuestion.correctIndex &&
    hasOptionExplanations &&
    currentQuestion.optionExplanations?.[inspectedOption]
      ? resolveText(currentQuestion.optionExplanations[inspectedOption]!, lang)
      : '';

  return (
    <section
      id="ip-situations"
      className="prac-quiz-card"
      role="region"
      aria-labelledby="sq-quiz-heading"
    >
      {/* Clean Header: Title on Left, Segmented Step Dots + Counter on Right */}
      <div className="prac-quiz-head">
        <h2 id="sq-quiz-heading">{ui.testYourselfHeading}</h2>

        {!finished && (
          <div className="prac-quiz-meta">
            <div className="prac-quiz-dots" role="tablist" aria-label="Situation steps">
              {questions.map((q, idx) => {
                const ans = answersByIdx[idx];
                const isAnswered = ans !== undefined;
                const isRight = isAnswered && ans === q.correctIndex;
                const isCurrent = idx === currentIndex;
                const canJump = isAnswered || idx <= Object.keys(answersByIdx).length;
                return (
                  <button
                    key={q.id || idx}
                    type="button"
                    disabled={!canJump}
                    aria-label={`Situation ${idx + 1}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`prac-quiz-dot${isCurrent ? ' is-current' : ''}${
                      isAnswered ? (isRight ? ' is-right' : ' is-wrong') : ''
                    }`}
                    onClick={() => {
                      stopSpeech();
                      setCurrentIndex(idx);
                    }}
                  />
                );
              })}
            </div>

            <span className="prac-quiz-count">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
        )}
      </div>

      {finished ? (
        <div className="prac-quiz-finished">
          <div className="prac-quiz-finish-badge" aria-hidden="true">
            <FinishedCheckSvg />
          </div>
          <strong className="prac-quiz-score">
            {correctCount} / {questions.length}
          </strong>
          <button
            type="button"
            className="ip-primary prac-quiz-next-btn"
            onClick={handleRestart}
          >
            {ui.resetQuiz}
          </button>
        </div>
      ) : (
        <>
          {/* Visual Situation Banner: Scene Artwork + Clean Situation Prompt */}
          <div className="prac-scenario-banner">
            <div className="prac-scenario-art" aria-hidden="true">
              <SpotArtwork scene={visual.scene} framing="spot" seed={visual.seed} />
            </div>
            <p className="prac-scenario-prompt">{promptText}</p>
          </div>

          {/* Spacious, Tactile Choice Rows with Individual Studio Audio */}
          <div
            className="prac-quiz-options"
            role="group"
            aria-label={ui.testYourselfHeading}
          >
            {currentQuestion.options.map((opt, idx) => {
              const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
              const isAnswer = idx === currentQuestion.correctIndex;
              const isChosenWrong = isRevealed && idx === selectedOption && !isAnswer;
              const isInspected = isRevealed && hasOptionExplanations && inspectedOption === idx && !isAnswer && !isChosenWrong;
              const isDimmed = isRevealed && !isAnswer && !isChosenWrong && !isInspected;
              const isPlaying = playingOptIdx === idx;

              // Show audio button on all 4 options whenever all 4 have studio recordings (zero spoilers);
              // on legacy chapters with only correct-option audio, reveal its speaker after answering.
              const showAudioBtn = allOptionsHaveAudio
                ? true
                : isRevealed && Boolean(optionRecordingIds[idx]);

              let rowState = '';
              if (isRevealed && isAnswer) {
                rowState = ' is-correct';
              } else if (isChosenWrong) {
                rowState = ' is-incorrect';
              } else if (isInspected) {
                rowState = ' is-inspected';
              } else if (isDimmed) {
                rowState = ' is-dimmed';
              }

              const canClickMain = !isRevealed || hasOptionExplanations;

              return (
                <div
                  key={`${currentQuestion.id}-opt-${idx}`}
                  className={`prac-quiz-option-row${rowState}${isPlaying ? ' is-playing' : ''}`}
                >
                  <button
                    type="button"
                    className={`prac-quiz-option${rowState}`}
                    disabled={!canClickMain}
                    aria-pressed={isRevealed && hasOptionExplanations ? inspectedOption === idx : undefined}
                    onClick={() => handleOptionMainClick(idx)}
                  >
                    <span className="prac-quiz-badge" lang="en">
                      {isRevealed && isAnswer ? (
                        <OptionCheckSvg />
                      ) : isChosenWrong ? (
                        <OptionCrossSvg />
                      ) : (
                        letter
                      )}
                    </span>

                    <span lang="en" className="prac-quiz-option-text">
                      {opt}
                    </span>
                  </button>

                  {showAudioBtn && (
                    <button
                      type="button"
                      className={`prac-quiz-opt-audio${isPlaying ? ' is-playing' : ''}`}
                      aria-label={fb.listenOption(letter)}
                      title={fb.listenOption(letter)}
                      onClick={(e) => {
                        e.stopPropagation();
                        playOption(idx);
                      }}
                    >
                      <SpeakerMiniSvg />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Clear "Why right / Why wrong" Explanation Card */}
          {isRevealed && (generalExplanation || bestOptionExplanation || inspectedWrongExplanation) && (
            <div
              className={`prac-quiz-feedback ${
                isSelectedCorrect && !inspectedWrongExplanation ? 'is-correct' : 'is-review'
              }`}
              role="status"
              aria-live="polite"
            >
              <div className="prac-quiz-feedback-head">
                <span className={`prac-quiz-verdict ${isSelectedCorrect ? 'is-correct' : 'is-wrong'}`}>
                  {isSelectedCorrect ? <OptionCheckSvg /> : <OptionCrossSvg />}
                  <span>{isSelectedCorrect ? fb.correctBadge : fb.wrongBadge}</span>
                </span>
              </div>

              {inspectedWrongExplanation && inspectedLetter && (
                <div className="prac-quiz-feedback-block is-wrong-note">
                  <strong className="prac-quiz-feedback-label">
                    {inspectedOption === selectedOption
                      ? fb.yourPickLabel(inspectedLetter)
                      : fb.otherPickLabel(inspectedLetter)}
                  </strong>
                  <p>{inspectedWrongExplanation}</p>
                </div>
              )}

              {bestOptionExplanation && (
                <div className="prac-quiz-feedback-block is-right-note">
                  <strong className="prac-quiz-feedback-label">
                    {fb.bestReplyLabel(correctLetter)}
                  </strong>
                  <p>{bestOptionExplanation}</p>
                </div>
              )}

              {hasOptionExplanations && (
                <p className="prac-quiz-inspect-hint">{fb.inspectHint}</p>
              )}
            </div>
          )}

          {isRevealed && (
            <div className="prac-quiz-footer">
              {!allOptionsHaveAudio && !optionRecordingIds[currentQuestion.correctIndex] && (
                <button
                  type="button"
                  className="prac-quiz-listen-btn"
                  onClick={() => playOption(currentQuestion.correctIndex)}
                >
                  <SpeakerMiniSvg />
                  <span>{ui.listen}</span>
                </button>
              )}

              <button
                type="button"
                className="ip-primary prac-quiz-next-btn"
                onClick={handleNext}
              >
                <span>{currentIndex + 1 < questions.length ? ui.nextCard : fb.finishBtn}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
