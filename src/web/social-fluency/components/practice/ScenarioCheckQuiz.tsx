import React, { useEffect, useState } from 'react';
import type { SituationalQuestion, SupportLang } from '../../types/course';
import { quizPlace, rememberQuiz } from '../../lib/resume.js';
import { resolveText } from '../../lib/i18n';
import { useLessonWording } from '../../lib/socialWording';
import { speak } from '../../lib/speech';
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

export const ScenarioCheckQuiz: React.FC<ScenarioCheckQuizProps> = ({
  questions,
  lang,
  lessonNumber = 1,
  onPracticed,
}) => {
  const ui = useLessonWording(lang);
  const [place] = useState(() => quizPlace(lessonNumber, questions));
  const [currentIndex, setCurrentIndex] = useState<number>(place?.currentIndex ?? 0);
  const [answersByIdx, setAnswersByIdx] = useState<Record<number, number>>(place?.answers ?? {});
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    rememberQuiz(lessonNumber, questions, currentIndex, answersByIdx, finished);
  }, [lessonNumber, questions, currentIndex, answersByIdx, finished]);

  if (questions.length === 0) {
    return null;
  }

  const currentQuestion = questions[currentIndex] ?? questions[0]!;
  const selectedOption =
    answersByIdx[currentIndex] !== undefined ? answersByIdx[currentIndex]! : null;
  const rightOption = currentQuestion.options[currentQuestion.correctIndex];

  const correctCount = Object.entries(answersByIdx).reduce((sum, [qIdxStr, chosen]) => {
    const q = questions[Number(qIdxStr)];
    return q && q.correctIndex === chosen ? sum + 1 : sum;
  }, 0);

  const promptEn = resolveText(currentQuestion.prompt, 'en');
  const promptText = resolveText(currentQuestion.prompt, lang);
  const visual = resolveQuizPromptVisual(promptEn, currentIndex, lessonNumber);

  const handleSelectOption = (optionIndex: number) => {
    if (selectedOption !== null) return;
    setAnswersByIdx((prev) => ({ ...prev, [currentIndex]: optionIndex }));
    const targetOption = currentQuestion.options[currentQuestion.correctIndex];
    if (targetOption) {
      const vg = resolveRoleVoiceGender('you');
      speak(targetOption, {
        recordingId: `quiz-${currentQuestion.id}`,
        voiceGender: vg,
        speakerIndex: vg === 'male' ? 1 : 0,
      });
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setFinished(true);
      onPracticed?.(lessonNumber);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswersByIdx({});
    setFinished(false);
  };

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
                    onClick={() => setCurrentIndex(idx)}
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

          {/* Spacious, Tactile Choice Cards */}
          <div
            className="prac-quiz-options"
            role="group"
            aria-label={ui.testYourselfHeading}
          >
            {currentQuestion.options.map((opt, idx) => {
              const isRevealed = selectedOption !== null;
              const isAnswer = idx === currentQuestion.correctIndex;
              const isChosenWrong =
                isRevealed && idx === selectedOption && !isAnswer;
              const isDimmed = isRevealed && !isAnswer && !isChosenWrong;

              let stateClass = '';
              if (isRevealed && isAnswer) {
                stateClass = ' is-correct';
              } else if (isChosenWrong) {
                stateClass = ' is-incorrect';
              } else if (isDimmed) {
                stateClass = ' is-dimmed';
              }

              return (
                <button
                  key={`${currentQuestion.id}-opt-${idx}`}
                  type="button"
                  className={`prac-quiz-option${stateClass}`}
                  disabled={isRevealed}
                  onClick={() => handleSelectOption(idx)}
                >
                  <span className="prac-quiz-badge" lang="en">
                    {isRevealed && isAnswer ? (
                      <OptionCheckSvg />
                    ) : isChosenWrong ? (
                      <OptionCrossSvg />
                    ) : (
                      OPTION_LETTERS[idx] ?? String(idx + 1)
                    )}
                  </span>

                  <span lang="en" className="prac-quiz-option-text">
                    {opt}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedOption !== null && (
            <div className="prac-quiz-footer">
              {rightOption && (
                <button
                  type="button"
                  className="prac-quiz-listen-btn"
                  onClick={() => {
                    const vg = resolveRoleVoiceGender('you');
                    speak(rightOption, {
                      recordingId: `quiz-${currentQuestion.id}`,
                      voiceGender: vg,
                      speakerIndex: vg === 'male' ? 1 : 0,
                    });
                  }}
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
                <span>{ui.nextCard}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
