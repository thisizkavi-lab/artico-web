import React, { useEffect, useRef, useState } from 'react';
import type {
  ConversationCardBlock,
  FlowChoiceItem,
  GuideCalloutBlock,
  InteractiveFlowBlock,
  LessonData,
  PhraseClustersBlock,
  PhraseShelfBlock,
  QAPairsBlock,
  SectionZeroIntro,
  SituationTableBlock,
  SupportLang,
  VocabCardItem,
  VocabCardsBlock,
  VocabPrepBlock,
  VocabPrepItem,
} from '../../types/course';
import { resolveText } from '../../lib/i18n';
import { useLessonWording } from '../../lib/socialWording';
import { recordedSpeechPosition, speak, speakSequence, stopSpeech } from '../../lib/speech';
import { useSpeechIntent } from '../../lib/useSpeechIntent';
import {
  resolveRoleVoiceGender,
  useLearnerVoiceGender,
  type VoiceGender,
} from '../../../voicePreference';
import { adaptTextForVoice } from '../../../voiceGenderText';
import { groupForSocialRecording, recordedClip } from '../../../recordedCourseAudio';
import { PersonAvatar } from '../PersonAvatar';
import { SpotArtwork } from '../SpotArtwork';
import {
  resolveDistinctVocabScenes,
  VocabIllustration,
  type VocabSceneKind,
} from '../VocabIllustration';
import { PhrasesInActionPlayer } from './PhrasesInActionPlayer';

export const PlayOrSpeakerSvg: React.FC<{ full?: boolean }> = ({
  full = false,
}) =>
  full ? (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 5.2v13.6L19 12z" />
    </svg>
  ) : (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.95"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H3v6h3l5 4V5Z" />
      <path d="M15 9a5 5 0 0 1 0 6" />
      <path d="M18 6a9 9 0 0 1 0 12" />
    </svg>
  );

const StopSquareSvg: React.FC = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <rect x="6" y="6" width="12" height="12" rx="2.2" />
  </svg>
);

export const GlyphSvg: React.FC<{
  name:
    | 'book'
    | 'headphones'
    | 'chevron'
    | 'speaker'
    | 'greeting'
    | 'user'
    | 'mail';
  size?: number;
}> = ({ name, size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {name === 'book' && (
      <path d="M12 6C8 3 4 4 3 5v14c3-2 6-1 9 1 3-2 6-3 9-1V5c-1-1-5-2-9 1Zm0 0v14" />
    )}
    {name === 'headphones' && (
      <>
        <path d="M4 14v-3a8 8 0 0 1 16 0v3" />
        <rect x="3" y="12" width="4" height="8" rx="2" />
        <rect x="17" y="12" width="4" height="8" rx="2" />
      </>
    )}
    {name === 'chevron' && <path d="m8 10 4 4 4-4" />}
    {name === 'speaker' && (
      <>
        <path d="M11 5 6 9H3v6h3l5 4V5Z" />
        <path d="M15 9a4 4 0 0 1 0 6" />
        <path d="M18 6a8 8 0 0 1 0 12" />
      </>
    )}
    {name === 'greeting' && (
      <path d="M4 21v-6a4 4 0 0 1 4-4h5a4 4 0 0 1 4 4v6M10.5 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM18 4l2-2M19 8h3M18 12l2 2" />
    )}
    {name === 'user' && (
      <path d="M20 21v-2a6 6 0 0 0-6-6h-4a6 6 0 0 0-6 6v2M12 9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
    )}
    {name === 'mail' && (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </>
    )}
  </svg>
);

function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function renderHighlightedEnglish(
  text: string,
  highlights?: string[]
): React.ReactNode {
  if (!text || !highlights || highlights.length === 0) {
    return text;
  }

  const cleaned = Array.from(
    new Set(
      highlights
        .map((h) => h.trim())
        .filter((h) => h.length > 0)
    )
  ).sort((a, b) => b.length - a.length);

  if (cleaned.length === 0) {
    return text;
  }

  const pattern = new RegExp(`(${cleaned.map(escapeRegex).join('|')})`, 'gi');
  const parts = text.split(pattern);
  if (parts.length <= 1) {
    return text;
  }

  const lowerSet = new Set(cleaned.map((c) => c.toLowerCase()));

  return parts.map((part, idx) => {
    if (!part) return null;
    if (lowerSet.has(part.toLowerCase())) {
      return (
        <mark key={idx} className="ar-key-highlight">
          {part}
        </mark>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export function renderRichInline(text: string): React.ReactNode {
  if (!text || !text.includes('**')) {
    return text;
  }

  const parts = text.split(/(\*\*(?:(?!\*\*).)+\*\*)/g);
  if (parts.length <= 1) {
    return text;
  }

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/* --------------------------------------------------------------------------
   00 Start (`SectionZeroSurface`)
   -------------------------------------------------------------------------- */

export interface SectionZeroProps {
  sectionZero: SectionZeroIntro;
  lang: SupportLang;
}

export const SectionZeroSurface: React.FC<SectionZeroProps> = ({
  sectionZero,
  lang,
}) => {
  const ui = useLessonWording(lang);
  const framing = sectionZero.sceneFraming ?? 'spot';
  const hasScene = Boolean(sectionZero.scene);
  const headingText =
    resolveText(sectionZero.title, lang) || ui.startSectionTitle;

  return (
    <section
      id="study-00"
      className={`ar-section ar-section-zero${hasScene ? ' has-spot-art' : ''}`}
      aria-labelledby="ar-head-0"
      style={
        {
          '--ar-section-top': '#f3f5f9',
          '--ar-section-bottom': '#fbfcfd',
          '--ar-section-accent': '#647792',
        } as React.CSSProperties
      }
    >
      <div className="ar-section-zero-layout">
        <header id="study-intro" className="ar-section-heading">
          <h2 id="ar-head-0">
            <span>00</span> {headingText}
          </h2>
          {sectionZero.paragraphs.map((paragraph, idx) => (
            <p key={idx} style={{ marginTop: idx === 0 ? '8px' : '10px' }}>
              {resolveText(paragraph, lang)}
            </p>
          ))}
        </header>

        {sectionZero.scene && (
          <div
            className={
              framing === 'framed'
                ? 'ar-framed-art ar-zero-art'
                : 'ar-spot-art ar-zero-art'
            }
            aria-hidden="true"
          >
            <SpotArtwork
              scene={sectionZero.scene}
              framing={framing}
              seed={sectionZero.seed}
            />
          </div>
        )}
      </div>
    </section>
  );
};

/* --------------------------------------------------------------------------
   Phrase Shelf (`PhraseShelfCard`)
   -------------------------------------------------------------------------- */

export interface PhraseShelfProps {
  block: PhraseShelfBlock;
  lang: SupportLang;
  focusedLineId?: string | null;
  highlightedLineId?: string | null;
  hideTitle?: boolean;
}

export const PhraseShelfCard: React.FC<PhraseShelfProps> = ({
  block,
  lang,
  focusedLineId,
  highlightedLineId,
  hideTitle = false,
}) => {
  const ui = useLessonWording(lang);
  const initialIdx = focusedLineId
    ? Math.max(
        0,
        block.options.findIndex((o) => o.id === focusedLineId)
      )
    : 0;
  const [selectedIdx, setSelectedIdx] = useState<number>(initialIdx);

  useEffect(() => {
    if (focusedLineId) {
      const matchIdx = block.options.findIndex((o) => o.id === focusedLineId);
      if (matchIdx >= 0) {
        setSelectedIdx(matchIdx);
        return;
      }
    }
    setSelectedIdx(0);
  }, [block.id, block.options, focusedLineId]);

  const selectedOption = block.options[selectedIdx] ?? block.options[0];
  const cardHasHighlight =
    Boolean(highlightedLineId) &&
    block.options.some((o) => o.id === highlightedLineId);

  const hasScene = Boolean(block.scene);
  const framing = block.sceneFraming ?? 'spot';

  const selectedContext = selectedOption
    ? resolveText(selectedOption.context, lang).trim()
    : '';
  const selectedMeaning =
    lang !== 'en' && selectedOption?.meaning
      ? resolveText(selectedOption.meaning, lang).trim()
      : '';
  const showMeaning =
    Boolean(selectedMeaning) &&
    selectedMeaning !== selectedOption?.en &&
    selectedMeaning !== selectedContext;
  const fallbackEnMeaning =
    lang === 'en' && !selectedContext && selectedOption?.meaning
      ? resolveText(selectedOption.meaning, 'en').trim()
      : '';
  const contextLine = selectedContext || fallbackEnMeaning;
  const hasContextContent =
    showMeaning || Boolean(contextLine) || Boolean(selectedOption?.replySample);
  const noteText = block.note ? resolveText(block.note, lang).trim() : '';

  return (
    <article
      id={block.id}
      className={`ar-card ar-phrase-shelf ${
        hasScene
          ? framing === 'framed'
            ? 'has-framed-scene'
            : 'has-spot-scene'
          : 'is-no-scene'
      }${cardHasHighlight ? ' is-highlighted-block' : ''}`}
    >
      {block.scene && (
        <div
          className={`ar-scene ${
            framing === 'framed' ? 'ar-framed-art' : 'ar-spot-art'
          }`}
          aria-hidden="true"
        >
          <SpotArtwork
            scene={block.scene}
            framing={framing}
            seed={block.seed}
          />
        </div>
      )}

      <div className="ar-shelf-body">
        {!hideTitle && resolveText(block.title, lang).trim() && (
          <div className="ar-shelf-heading">
            <h3>{resolveText(block.title, lang)}</h3>
          </div>
        )}

        <div className="ar-speech-choices">
          {block.options.map((opt, idx) => {
            const isSelected = idx === selectedIdx;
            const isTargetLine = highlightedLineId === opt.id;
            return (
              <button
                key={opt.id}
                id={`line-${opt.id}`}
                type="button"
                className={`ar-speech${isSelected ? ' ar-selected' : ''}${
                  isTargetLine ? ' is-focused-line' : ''
                }`}
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedIdx(idx);
                  speak(opt.spokenText, { speakerIndex: 0 });
                }}
              >
                <span className="ar-choice-content">
                  <span lang="en" className="ar-target-en">
                    {opt.en}
                  </span>
                </span>
                <PlayOrSpeakerSvg />
                <span className="ar-tail" aria-hidden="true" />
              </button>
            );
          })}
        </div>

        {selectedOption && hasContextContent && (
          <div className="ar-context ar-v3-context" aria-live="polite">
            {lang === 'en' ? (
              contextLine && (
                <p className="ar-selected-when">{contextLine}</p>
              )
            ) : (
              <>
                {showMeaning && (
                  <p className="ar-selected-meaning">{selectedMeaning}</p>
                )}
                {contextLine && (
                  <p
                    className={`ar-selected-when${
                      showMeaning ? ' is-quiet-sub' : ''
                    }`}
                  >
                    {contextLine}
                  </p>
                )}
              </>
            )}

            {selectedOption.replySample && (
              <div className="ar-reply-pill-row">
                <button
                  type="button"
                  className="ar-reply-pill"
                  onClick={() => {
                    if (selectedOption.replySample) {
                      speak(selectedOption.replySample.spokenText, {
                        speakerIndex: 1,
                      });
                    }
                  }}
                  aria-label={`${ui.replyLabel}: ${selectedOption.replySample.en}`}
                >
                  <span className="ar-reply-pill-label">{ui.replyLabel}:</span>
                  <span lang="en" className="ar-reply-pill-en">
                    {selectedOption.replySample.en}
                  </span>
                  <GlyphSvg name="speaker" size={14} />
                </button>
                {lang !== 'en' && selectedOption.replySample.meaning && (
                  <span className="ar-reply-pill-meaning">
                    {resolveText(selectedOption.replySample.meaning, lang)}
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {noteText && (
        <aside className="ar-note ar-shelf-note">
          <span className="ar-note-label">{ui.noteLabel}</span>
          <p className="ar-note-copy">{renderRichInline(noteText)}</p>
        </aside>
      )}
    </article>
  );
};

/* --------------------------------------------------------------------------
   NEW Coupled Question ↔ Reply (`QAPairsCard`)
   -------------------------------------------------------------------------- */

export interface QAPairsProps {
  block: QAPairsBlock;
  lang: SupportLang;
  highlightedLineId?: string | null;
  hideTitle?: boolean;
  embedded?: boolean;
}

export const QAPairsCard: React.FC<QAPairsProps> = ({
  block,
  lang,
  highlightedLineId,
  hideTitle = false,
  embedded = false,
}) => {
  const ui = useLessonWording(lang);
  const [playingPairId, setPlayingPairId] = useState<string | null>(null);
  const [playingSide, setPlayingSide] = useState<'q' | 'r' | null>(null);

  useEffect(() => {
    setPlayingPairId(null);
    setPlayingSide(null);
  }, [block.id]);

  const handlePlayPair = (
    pairId: string,
    qText: string,
    rText: string
  ): void => {
    if (playingPairId === pairId) {
      stopSpeech();
      setPlayingPairId(null);
      setPlayingSide(null);
      return;
    }

    setPlayingPairId(pairId);
    speakSequence(
      [
        { text: qText, speakerIndex: 0 },
        { text: rText, speakerIndex: 1 },
      ],
      {
        gapMs: 260,
        onItemStart: (idx) => {
          setPlayingSide(idx === 0 ? 'q' : 'r');
        },
        onDone: () => {
          setPlayingPairId(null);
          setPlayingSide(null);
        },
      }
    );
  };

  const framing = block.sceneFraming ?? 'spot';
  const noteText = block.note ? resolveText(block.note, lang).trim() : '';

  return (
    <article
      id={block.id}
      className={
        embedded
          ? 'ar-qa-pairs-card is-embedded-subblock'
          : 'ar-card ar-qa-pairs-card'
      }
    >
      {(!hideTitle || block.scene) && (
        <div
          className={`ar-qa-card-header${block.scene ? ' has-spot-art' : ''}${
            hideTitle ? ' is-art-only' : ''
          }`}
        >
          {!hideTitle ? (
            <div className="ar-qa-header-copy">
              <h3>{resolveText(block.title, lang)}</h3>
            </div>
          ) : (
            <span />
          )}

          {block.scene && (
            <div
              className={
                framing === 'framed'
                  ? 'ar-framed-art ar-qa-header-art'
                  : 'ar-spot-art ar-qa-header-art'
              }
              aria-hidden="true"
            >
              <SpotArtwork
                scene={block.scene}
                framing={framing}
                seed={block.seed}
              />
            </div>
          )}
        </div>
      )}

      <div className="ar-qa-list">
        {block.pairs.map((pair) => {
          const isPairPlaying = playingPairId === pair.id;
          const isFocused = highlightedLineId === pair.id;
          const pairLabel = pair.label ? resolveText(pair.label, lang) : '';
          const qMeaning =
            lang !== 'en' && pair.question.meaning
              ? resolveText(pair.question.meaning, lang)
              : '';
          const rMeaning =
            lang !== 'en' && pair.reply.meaning
              ? resolveText(pair.reply.meaning, lang)
              : '';
          const altMeaning =
            lang !== 'en' && pair.altReply?.meaning
              ? resolveText(pair.altReply.meaning, lang)
              : '';
          const altTag = pair.altReply?.tag
            ? resolveText(pair.altReply.tag, lang)
            : ui.altReplyLabel;

          return (
            <div
              key={pair.id}
              id={`line-${pair.id}`}
              className={`ar-qa-row${isFocused ? ' is-focused-line' : ''}`}
            >
              <div className="ar-qa-row-top">
                {pairLabel ? (
                  <span className="ar-qa-pair-badge">{pairLabel}</span>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  className={`ar-qa-play-btn${isPairPlaying ? ' is-playing' : ''}`}
                  aria-pressed={isPairPlaying}
                  onClick={() =>
                    handlePlayPair(
                      pair.id,
                      pair.question.spokenText,
                      pair.reply.spokenText
                    )
                  }
                >
                  {isPairPlaying ? (
                    <>
                      <span className="ar-qa-play-circle" aria-hidden="true">
                        <StopSquareSvg />
                      </span>
                      <span>{ui.stopAudio}</span>
                    </>
                  ) : (
                    <>
                      <span className="ar-qa-play-circle" aria-hidden="true">
                        <PlayOrSpeakerSvg full />
                      </span>
                      <span>{ui.playPair}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="ar-qa-exchange">
                {/* Left: Question */}
                <div className="ar-qa-side is-question">
                  <PersonAvatar
                    avatar={pair.question.avatar}
                    who={pair.question.who}
                    speakerIndex={0}
                    size={34}
                    className="ar-person-avatar"
                  />
                  <div className="ar-qa-bubble-col">
                    {pair.question.who && (
                      <small className="ar-qa-who" lang="en">
                        {pair.question.who}
                      </small>
                    )}
                    <button
                      type="button"
                      className={`ar-qa-bubble is-question-bubble${
                        isPairPlaying && playingSide === 'q' ? ' is-speaking' : ''
                      }`}
                      onClick={() => {
                        setPlayingPairId(null);
                        setPlayingSide(null);
                        speak(pair.question.spokenText, { speakerIndex: 0 });
                      }}
                    >
                      <span lang="en" className="ar-target-en">
                        {pair.question.en}
                      </span>
                      <PlayOrSpeakerSvg />
                    </button>
                    {qMeaning && (
                      <small className="ar-qa-meaning">{qMeaning}</small>
                    )}
                  </div>
                </div>

                {/* Coupled Arrow Connector */}
                <div className="ar-qa-connector" aria-hidden="true">
                  <span className="ar-qa-arrow-desktop">→</span>
                  <span className="ar-qa-arrow-mobile">↓</span>
                </div>

                {/* Right: Coupled Reply */}
                <div className="ar-qa-side is-reply">
                  <PersonAvatar
                    avatar={pair.reply.avatar}
                    who={pair.reply.who}
                    speakerIndex={1}
                    size={34}
                    className="ar-person-avatar"
                  />
                  <div className="ar-qa-bubble-col">
                    {pair.reply.who && (
                      <small className="ar-qa-who" lang="en">
                        {pair.reply.who}
                      </small>
                    )}
                    <button
                      type="button"
                      className={`ar-qa-bubble is-reply-bubble${
                        isPairPlaying && playingSide === 'r' ? ' is-speaking' : ''
                      }`}
                      onClick={() => {
                        setPlayingPairId(null);
                        setPlayingSide(null);
                        speak(pair.reply.spokenText, { speakerIndex: 1 });
                      }}
                    >
                      <span lang="en" className="ar-target-en">
                        {pair.reply.en}
                      </span>
                      <PlayOrSpeakerSvg />
                    </button>
                    {rMeaning && (
                      <small className="ar-qa-meaning">{rMeaning}</small>
                    )}

                    {pair.altReply && (
                      <div className="ar-qa-alt-wrap">
                        <button
                          type="button"
                          className="ar-qa-alt-chip"
                          onClick={() => {
                            setPlayingPairId(null);
                            setPlayingSide(null);
                            if (pair.altReply) {
                              speak(pair.altReply.spokenText, {
                                speakerIndex: 1,
                              });
                            }
                          }}
                        >
                          <span className="ar-qa-alt-tag">{altTag}:</span>
                          <span lang="en" className="ar-qa-alt-en">
                            {pair.altReply.en}
                          </span>
                          <GlyphSvg name="speaker" size={13} />
                        </button>
                        {altMeaning && (
                          <small className="ar-qa-meaning">{altMeaning}</small>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {pair.tip && resolveText(pair.tip, lang).trim() && (
                <p className="ar-qa-tip">
                  {resolveText(pair.tip, lang).trim()}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {noteText && (
        <aside className="ar-note ar-shelf-note" style={{ marginTop: '14px' }}>
          <span className="ar-note-label">{ui.noteLabel}</span>
          <p className="ar-note-copy">{renderRichInline(noteText)}</p>
        </aside>
      )}
    </article>
  );
};

/* --------------------------------------------------------------------------
   NEW Self-Study Convention / Contrast Card (`GuideCalloutCard`)
   -------------------------------------------------------------------------- */

export interface GuideCalloutProps {
  block: GuideCalloutBlock;
  lang: SupportLang;
  highlightedLineId?: string | null;
}

export const GuideCalloutCard: React.FC<GuideCalloutProps> = ({
  block,
  lang,
  highlightedLineId,
}) => {
  const ui = useLessonWording(lang);
  const framing = block.sceneFraming ?? 'spot';

  return (
    <article id={block.id} className="ar-card ar-guide-callout">
      <div className={`ar-guide-top${block.scene ? ' has-spot-art' : ''}`}>
        <div className="ar-guide-copy">
          <h3>{resolveText(block.title, lang)}</h3>
          <p className="ar-guide-body">{resolveText(block.body, lang)}</p>
        </div>

        {block.scene && (
          <div
            className={
              framing === 'framed'
                ? 'ar-framed-art ar-guide-art'
                : 'ar-spot-art ar-guide-art'
            }
            aria-hidden="true"
          >
            <SpotArtwork
              scene={block.scene}
              framing={framing}
              seed={block.seed}
            />
          </div>
        )}
      </div>

      {block.items && block.items.length > 0 && (
        <div className="ar-guide-grid">
          {block.items.map((item) => {
            const isTarget = highlightedLineId === item.id;
            return (
              <div
                key={item.id}
                id={`line-${item.id}`}
                className={`ar-guide-item is-tone-${item.tone}${
                  isTarget ? ' is-focused-line' : ''
                }`}
              >
                <span className={`ar-guide-badge is-${item.tone}`}>
                  {resolveText(item.badge, lang)}
                </span>

                <button
                  type="button"
                  className="ar-guide-phrase-btn"
                  onClick={() => speak(item.spokenText, { speakerIndex: 0 })}
                >
                  <span lang="en" className="ar-target-en">
                    {item.en}
                  </span>
                  <PlayOrSpeakerSvg />
                </button>

                {item.replyEn && (
                  <button
                    type="button"
                    className="ar-guide-reply-btn"
                    onClick={() =>
                      speak(item.replySpokenText || item.replyEn!, {
                        speakerIndex: 1,
                      })
                    }
                  >
                    <span className="ar-guide-reply-arrow" aria-hidden="true">
                      ↪
                    </span>
                    <span lang="en">{item.replyEn}</span>
                    <GlyphSvg name="speaker" size={14} />
                  </button>
                )}

                <p className="ar-guide-explanation">
                  {resolveText(item.explanation, lang)}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {block.note && resolveText(block.note, lang).trim() && (
        <aside className="ar-note ar-shelf-note" style={{ marginTop: '14px' }}>
          <span className="ar-note-label">{ui.noteLabel}</span>
          <p className="ar-note-copy">
            {renderRichInline(resolveText(block.note, lang).trim())}
          </p>
        </aside>
      )}
    </article>
  );
};

/* --------------------------------------------------------------------------
   Interactive Flow Builder (`InteractiveFlowCard`)
   -------------------------------------------------------------------------- */

export interface InteractiveFlowProps {
  block: InteractiveFlowBlock;
  lang: SupportLang;
  focusedLineId?: string | null;
  highlightedLineId?: string | null;
}

export const InteractiveFlowCard: React.FC<InteractiveFlowProps> = ({
  block,
  lang,
  focusedLineId,
  highlightedLineId,
}) => {
  const ui = useLessonWording(lang);
  const allOpeners = block.promptSide.groups.flatMap((g) => g.items);
  const allAnswers = block.replySide.answerGroups.flatMap((g) => g.items);
  const followUps = block.replySide.followUps;

  const [openerId, setOpenerId] = useState<string>(allOpeners[0]?.id ?? '');
  const [answerId, setAnswerId] = useState<string>(allAnswers[0]?.id ?? '');
  const [followUpId, setFollowUpId] = useState<string>(followUps[0]?.id ?? '');
  const [focusedId, setFocusedId] = useState<string>(
    allAnswers[0]?.id ?? allOpeners[0]?.id ?? ''
  );
  const [playingStepIdx, setPlayingStepIdx] = useState<number | null>(null);

  useEffect(() => {
    setPlayingStepIdx(null);
    const nextOpener = allOpeners[0]?.id ?? '';
    const nextAnswer = allAnswers[0]?.id ?? '';
    const nextFollowUp = followUps[0]?.id ?? '';

    if (focusedLineId) {
      if (allOpeners.some((i) => i.id === focusedLineId)) {
        setOpenerId(focusedLineId);
        setAnswerId(nextAnswer);
        setFollowUpId(nextFollowUp);
        setFocusedId(focusedLineId);
        return;
      }
      if (allAnswers.some((i) => i.id === focusedLineId)) {
        setOpenerId(nextOpener);
        setAnswerId(focusedLineId);
        setFollowUpId(nextFollowUp);
        setFocusedId(focusedLineId);
        return;
      }
      if (followUps.some((i) => i.id === focusedLineId)) {
        setOpenerId(nextOpener);
        setAnswerId(nextAnswer);
        setFollowUpId(focusedLineId);
        setFocusedId(focusedLineId);
        return;
      }
    }

    setOpenerId(nextOpener);
    setAnswerId(nextAnswer);
    setFollowUpId(nextFollowUp);
    setFocusedId(nextAnswer || nextOpener);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block.id, focusedLineId]);

  const selectedOpener =
    allOpeners.find((i) => i.id === openerId) ?? allOpeners[0];
  const selectedAnswer =
    allAnswers.find((i) => i.id === answerId) ?? allAnswers[0];
  const selectedFollowUp =
    followUps.find((i) => i.id === followUpId) ?? followUps[0];

  const allItems: FlowChoiceItem[] = [
    ...allOpeners,
    ...allAnswers,
    ...followUps,
  ];
  const focusedItem =
    allItems.find((i) => i.id === focusedId) ??
    selectedAnswer ??
    selectedOpener;

  const isPlayingExchange = playingStepIdx !== null;
  const cardTitle = resolveText(block.title, lang);

  const togglePlayExchange = () => {
    if (isPlayingExchange) {
      stopSpeech();
      setPlayingStepIdx(null);
      return;
    }

    const sequence: { text: string; speakerIndex: number }[] = [];
    const stepIds: string[] = [];
    if (selectedOpener) {
      sequence.push({ text: selectedOpener.spokenText, speakerIndex: 0 });
      stepIds.push(selectedOpener.id);
    }
    if (selectedAnswer) {
      sequence.push({ text: selectedAnswer.spokenText, speakerIndex: 1 });
      stepIds.push(selectedAnswer.id);
    }
    if (selectedFollowUp) {
      sequence.push({ text: selectedFollowUp.spokenText, speakerIndex: 1 });
      stepIds.push(selectedFollowUp.id);
    }

    if (sequence.length === 0) return;

    speakSequence(sequence, {
      onItemStart: (idx) => {
        setPlayingStepIdx(idx);
        const activeId = stepIds[idx];
        if (activeId) {
          setFocusedId(activeId);
        }
      },
      onDone: () => {
        setPlayingStepIdx(null);
      },
    });
  };

  return (
    <article id={block.id} className="ar-card ar-flow-card">
      <div className="ar-flow-header">
        <div>
          <p className="ar-overline">{cardTitle}</p>
          {block.builderLabel && (
            <p className="ar-flow-builder-sub">
              {resolveText(block.builderLabel, lang)}
            </p>
          )}
        </div>
        <button
          className="ar-play"
          type="button"
          title={isPlayingExchange ? ui.stopAudio : ui.flowPlayExchange}
          aria-label={isPlayingExchange ? ui.stopAudio : ui.flowPlayExchange}
          aria-pressed={isPlayingExchange}
          onClick={togglePlayExchange}
        >
          {isPlayingExchange ? <StopSquareSvg /> : <PlayOrSpeakerSvg full />}
        </button>
      </div>

      <div className="ar-flow-layout">
        <div className="ar-flow-question-side">
          <div className="ar-flow-avatar">
            <PersonAvatar
              avatar="alex"
              speakerIndex={0}
              size={38}
              className="ar-person-avatar"
            />
            <b>{resolveText(block.promptSide.heading, lang)}</b>
          </div>

          <div className="ar-flow-question-stack">
            <div className="ar-flow-group ar-flow-blue">
              {block.promptSide.groups.map((grp, gIdx) =>
                grp.items.map((item, iIdx) => {
                  const isSelected = openerId === item.id;
                  const isTarget = highlightedLineId === item.id;
                  const itemMeaning =
                    lang !== 'en' && item.meaning
                      ? resolveText(item.meaning, lang)
                      : '';
                  return (
                    <div
                      key={item.id}
                      className={
                        gIdx > 0 && iIdx === 0
                          ? 'ar-flow-category-break'
                          : undefined
                      }
                    >
                      {iIdx === 0 && (
                        <p className="ar-flow-label">
                          {resolveText(grp.label, lang)}
                        </p>
                      )}
                      <button
                        id={`line-${item.id}`}
                        className={`ar-flow-choice${
                          isSelected ? ' ar-on' : ''
                        }${isTarget ? ' is-focused-line' : ''}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setPlayingStepIdx(null);
                          setOpenerId(item.id);
                          setFocusedId(item.id);
                          speak(item.spokenText, { speakerIndex: 0 });
                        }}
                      >
                        <span className="ar-choice-content">
                          <span lang="en" className="ar-target-en">
                            {item.en}
                          </span>
                          {itemMeaning && <small>{itemMeaning}</small>}
                        </span>
                        <PlayOrSpeakerSvg />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        <div className="ar-flow-arrow" aria-hidden="true">
          ↓
        </div>

        <div
          className="ar-flow-reply-side"
          style={
            !block.note ? { gridTemplateColumns: 'minmax(0, 1fr)' } : undefined
          }
        >
          <div className="ar-flow-response">
            <div className="ar-flow-stacked">
              <div className="ar-flow-group ar-flow-coral">
                {block.replySide.answerGroups.map((grp, gIdx) =>
                  grp.items.map((item, iIdx) => {
                    const isSelected = answerId === item.id;
                    const isTarget = highlightedLineId === item.id;
                    const itemMeaning =
                      lang !== 'en' && item.meaning
                        ? resolveText(item.meaning, lang)
                        : '';
                    return (
                      <div
                        key={item.id}
                        className={
                          gIdx > 0 && iIdx === 0
                            ? 'ar-flow-category-break'
                            : undefined
                        }
                      >
                        {iIdx === 0 && (
                          <p className="ar-flow-label">
                            {resolveText(grp.label, lang)}
                          </p>
                        )}
                        <button
                          id={`line-${item.id}`}
                          className={`ar-flow-choice${
                            isSelected ? ' ar-on' : ''
                          }${isTarget ? ' is-focused-line' : ''}`}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setPlayingStepIdx(null);
                            setAnswerId(item.id);
                            setFocusedId(item.id);
                            speak(item.spokenText, { speakerIndex: 1 });
                          }}
                        >
                          <span className="ar-choice-content">
                            <span lang="en" className="ar-target-en">
                              {item.en}
                            </span>
                            {itemMeaning && <small>{itemMeaning}</small>}
                          </span>
                          <PlayOrSpeakerSvg />
                        </button>
                      </div>
                    );
                  })
                )}
              </div>

              {followUps.length > 0 && (
                <div className="ar-flow-group ar-flow-coral">
                  {followUps.map((item, iIdx) => {
                    const isSelected = followUpId === item.id;
                    const isTarget = highlightedLineId === item.id;
                    const itemMeaning =
                      lang !== 'en' && item.meaning
                        ? resolveText(item.meaning, lang)
                        : '';
                    return (
                      <div key={item.id}>
                        {iIdx === 0 && (
                          <p className="ar-flow-label">
                            {block.replySide.followUpLabel
                              ? resolveText(block.replySide.followUpLabel, lang)
                              : ui.replyLabel}
                          </p>
                        )}
                        <button
                          id={`line-${item.id}`}
                          className={`ar-flow-choice${
                            isSelected ? ' ar-on' : ''
                          }${isTarget ? ' is-focused-line' : ''}`}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setPlayingStepIdx(null);
                            setFollowUpId(item.id);
                            setFocusedId(item.id);
                            speak(item.spokenText, { speakerIndex: 1 });
                          }}
                        >
                          <span className="ar-choice-content">
                            <span lang="en" className="ar-target-en">
                              {item.en}
                            </span>
                            {itemMeaning && <small>{itemMeaning}</small>}
                          </span>
                          <PlayOrSpeakerSvg />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="ar-flow-avatar">
              <b>{resolveText(block.replySide.heading, lang)}</b>
              <PersonAvatar
                avatar="sara"
                speakerIndex={1}
                size={38}
                className="ar-person-avatar"
              />
            </div>
          </div>

          {block.note && resolveText(block.note, lang).trim() && (
            <aside className="ar-note ar-honest">
              <span className="ar-note-label">{ui.noteLabel}</span>
              <p className="ar-note-copy">
                {renderRichInline(resolveText(block.note, lang).trim())}
              </p>
            </aside>
          )}
        </div>
      </div>

      {focusedItem && (
        <div className="ar-context ar-flow-context" aria-live="polite">
          <strong lang="en">{focusedItem.en}</strong>{' '}
          {resolveText(focusedItem.cue, lang)}
        </div>
      )}
    </article>
  );
};

/* --------------------------------------------------------------------------
   Situation Table (`SituationTableCard`)
   -------------------------------------------------------------------------- */

export interface SituationTableProps {
  block: SituationTableBlock;
  lang: SupportLang;
  highlightedLineId?: string | null;
  hideTitle?: boolean;
  embedded?: boolean;
}

export const SituationTableCard: React.FC<SituationTableProps> = ({
  block,
  lang,
  highlightedLineId,
  hideTitle = false,
  embedded = false,
}) => {
  const ui = useLessonWording(lang);
  const tableTitle = resolveText(block.title, lang);

  return (
    <section
      id={block.id}
      className={`ar-ch02-reference${
        embedded
          ? ' is-embedded-subblock'
          : !hideTitle
          ? ' is-situation-subcard'
          : ''
      }`}
      aria-label={tableTitle}
    >
      {!hideTitle && tableTitle.trim() && (
        <h3 className="ip-small-heading">{tableTitle}</h3>
      )}
      <div className="ar-ch02-table-scroll">
        <table className="ar-ch02-table ar-ch02-situation-table">
          <thead>
            <tr>
              <th scope="col">{resolveText(block.columns[0], lang)}</th>
              <th scope="col">{resolveText(block.columns[1], lang)}</th>
              <th scope="col">{resolveText(block.columns[2], lang)}</th>
            </tr>
          </thead>
          {block.rows.map((row, rIdx) => (
            <tbody key={rIdx}>
              {row.phrases.map((phrase, pIdx) => {
                const isTarget = highlightedLineId === phrase.id;
                const phraseMeaning =
                  lang !== 'en' && phrase.meaning
                    ? resolveText(phrase.meaning, lang)
                    : '';
                return (
                  <tr
                    key={phrase.id || pIdx}
                    id={`line-${phrase.id}`}
                    className={isTarget ? 'is-focused-line' : undefined}
                  >
                    {pIdx === 0 && (
                      <th
                        scope="rowgroup"
                        rowSpan={row.phrases.length}
                        className="ar-ch02-situation-cell"
                      >
                        <span>{resolveText(row.situation, lang)}</span>
                      </th>
                    )}
                    <td className="ar-ch02-phrase-cell">
                      <div className="ar-ch02-expression">
                        <span lang="en" className="ar-ch02-english ar-target-en">
                          {phrase.en}
                        </span>
                        <button
                          type="button"
                          className="ip-audio"
                          title={ui.listen}
                          aria-label={`${ui.listen}: ${phrase.en}`}
                          onClick={() =>
                            speak(phrase.spokenText, { speakerIndex: 0 })
                          }
                        >
                          <GlyphSvg name="speaker" size={18} />
                        </button>
                      </div>
                      {phraseMeaning && (
                        <small className="ar-table-meaning">
                          {phraseMeaning}
                        </small>
                      )}
                    </td>
                    {pIdx === 0 && (
                      <td
                        rowSpan={row.phrases.length}
                        className="ar-ch02-explanation-cell"
                      >
                        {resolveText(row.tip, lang)}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          ))}
        </table>
      </div>
      {block.note && resolveText(block.note, lang).trim() && (
        <aside className="ar-note ar-shelf-note">
          <span className="ar-note-label">{ui.noteLabel}</span>
          <p className="ar-note-copy">
            {renderRichInline(resolveText(block.note, lang).trim())}
          </p>
        </aside>
      )}
    </section>
  );
};

/* --------------------------------------------------------------------------
   Clustered iMessage Arrow Exchanges (`PhraseClustersCard`)
   -------------------------------------------------------------------------- */

export interface PhraseClustersProps {
  block: PhraseClustersBlock;
  lang: SupportLang;
  highlightedLineId?: string | null;
  hideTitle?: boolean;
  embedded?: boolean;
  spatialVariant?: 'option-b';
}

export const PhraseClustersCard: React.FC<PhraseClustersProps> = ({
  block,
  lang,
  highlightedLineId,
  hideTitle = false,
  embedded = false,
  spatialVariant,
}) => {
  const warm = useSpeechIntent();
  const [learnerVoiceGender] = useLearnerVoiceGender();
  const ui = useLessonWording(lang);
  const [playingLineId, setPlayingLineId] = useState<string | null>(null);
  const pausedLine = useRef<{ id: string; position: number } | null>(null);

  useEffect(() => {
    setPlayingLineId(null);
    pausedLine.current = null;
  }, [block.id, learnerVoiceGender]);

  const titleText = resolveText(block.title, lang);
  const noteText = block.note ? resolveText(block.note, lang).trim() : '';

  const playSingleClusterLine = (
    lineId: string,
    spokenText: string,
    speakerIndex: number,
    voiceGender: VoiceGender
  ) => {
    if (playingLineId === lineId) {
      pausedLine.current = { id: lineId, position: recordedSpeechPosition(lineId) };
      stopSpeech();
      setPlayingLineId(null);
      return;
    }
    const startAt = pausedLine.current?.id === lineId ? pausedLine.current.position : 0;
    pausedLine.current = null;
    setPlayingLineId(lineId);
    speak(spokenText, {
      recordingId: lineId,
      voiceGender,
      startAt,
      speakerIndex,
      onCancel: () => {
        setPlayingLineId((prev) => (prev === lineId ? null : prev));
      },
      onEnd: () => {
        setPlayingLineId((prev) => (prev === lineId ? null : prev));
      },
      onError: () => {
        setPlayingLineId((prev) => (prev === lineId ? null : prev));
      },
    });
  };

  if (spatialVariant === 'option-b') {
    return (
      <section
        id={block.id}
        className="ar-card ar-clusters-wrap is-spatial-b"
        aria-label={titleText}
      >
        {!hideTitle && titleText.trim() && (
          <h3 className="ar-clusters-heading">{titleText}</h3>
        )}

        <div className="ar-spatial-list">
          {block.clusters.map((cluster, cIdx) => {
            const situationLabel = resolveText(cluster.situation, lang);
            const tipText = cluster.tip ? resolveText(cluster.tip, lang).trim() : '';
            const isYouFirst = cluster.promptSpeaker === 'you';
            const bandClass = cIdx % 2 === 0 ? 'is-band-a' : 'is-band-b';

            const partnerGender = resolveRoleVoiceGender('partner', learnerVoiceGender);
            const youGender = resolveRoleVoiceGender('you', learnerVoiceGender);
            const themTurn = {
              side: 'left' as const,
              avatar: (partnerGender === 'male' ? 'leo' : 'sara') as 'leo' | 'sara',
              speakerIdx: partnerGender === 'male' ? 1 : 0,
              voiceGender: partnerGender,
              isYou: false,
              lines: isYouFirst ? cluster.replies : cluster.prompts,
            };
            const youTurn = {
              side: 'right' as const,
              avatar: (youGender === 'male' ? 'leo' : 'sara') as 'leo' | 'sara',
              speakerIdx: youGender === 'male' ? 1 : 0,
              voiceGender: youGender,
              isYou: true,
              lines: isYouFirst ? cluster.prompts : cluster.replies,
            };
            const orderedTurns = (
              isYouFirst ? [youTurn, themTurn] : [themTurn, youTurn]
            ).filter((turn) => turn.lines.length > 0);

            return (
              <div
                key={cluster.id}
                className={`ar-spatial-group ${bandClass}`}
              >
                <h4 className="ar-spatial-title">{situationLabel}</h4>

                <div className="ar-spatial-turns">
                  {orderedTurns.map((turn, tIdx) => {
                    const avatarNode = (
                      <PersonAvatar
                        avatar={turn.avatar}
                        speakerIndex={turn.speakerIdx}
                        size={34}
                        className="ar-spatial-avatar"
                      />
                    );

                    return (
                      <div
                        key={`${cluster.id}-${turn.side}-${tIdx}`}
                        className={`ar-spatial-turn is-${turn.side}`}
                      >
                        {turn.side === 'left' && avatarNode}

                        <div className="ar-spatial-stack">
                          {turn.lines.map((line, lIdx) => {
                            const isLinePlaying = playingLineId === line.id;
                            const isTarget = highlightedLineId === line.id;
                            const displayEn = adaptTextForVoice(line.id, turn.voiceGender, line.en);
                            const spokenForVoice = adaptTextForVoice(line.id, turn.voiceGender, line.spokenText);
                            const rawMeaning =
                              lang !== 'en' && line.meaning
                                ? resolveText(line.meaning, lang).trim()
                                : '';
                            const lineMeaning = rawMeaning
                              ? adaptTextForVoice(line.id, turn.voiceGender, rawMeaning)
                              : '';

                            return (
                              <div
                                key={line.id}
                                className={`ar-spatial-line-item${
                                  lIdx === 0 ? ' is-primary' : ' is-alt'
                                }`}
                              >
                                <div className="ar-spatial-pill-row">
                                  {lIdx > 0 && (
                                    <span className="ar-spatial-or">
                                      {ui.clusterOrConnector}
                                    </span>
                                  )}
                                  <button
                                    id={`line-${line.id}`}
                                    type="button"
                                    className={`ar-spatial-pill ${
                                      turn.isYou ? 'is-you' : 'is-them'
                                    } ${lIdx === 0 ? 'is-primary' : 'is-alt'}${
                                      isLinePlaying ? ' is-playing' : ''
                                    }${isTarget ? ' is-focused-line' : ''}`}
                                    {...warm(line.id, spokenForVoice, turn.voiceGender)}
                                    aria-label={`${ui.listen}: ${displayEn}`}
                                    onClick={() =>
                                      playSingleClusterLine(
                                        line.id,
                                        spokenForVoice,
                                        turn.speakerIdx,
                                        turn.voiceGender
                                      )
                                    }
                                  >
                                    <span className="ar-spatial-copy">
                                      <span lang="en" className="ar-spatial-text">
                                        {displayEn}
                                      </span>
                                      {lineMeaning && (
                                        <span className="ar-spatial-meaning">
                                          {lineMeaning}
                                        </span>
                                      )}
                                    </span>
                                    <span
                                      className={`ar-spatial-speaker${isLinePlaying ? ' is-animating' : ''}`}
                                      aria-hidden="true"
                                    >
                                      {isLinePlaying ? (
                                        <span className="ar-sound-wave">
                                          <i /><i /><i />
                                        </span>
                                      ) : (
                                        <GlyphSvg name="speaker" size={14} />
                                      )}
                                    </span>
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {turn.side === 'right' && avatarNode}
                      </div>
                    );
                  })}
                </div>

                {tipText && (
                  <aside className="ar-spatial-note">
                    <span className="ar-spatial-note-prefix">
                      {ui.noteLabel}:
                    </span>{' '}
                    <span>{renderRichInline(tipText)}</span>
                  </aside>
                )}
              </div>
            );
          })}
        </div>

        {noteText && (
          <aside className="ar-spatial-note" style={{ marginTop: '14px' }}>
            <span className="ar-spatial-note-prefix">{ui.noteLabel}:</span>{' '}
            <span>{renderRichInline(noteText)}</span>
          </aside>
        )}
      </section>
    );
  }

  return (
    <section
      id={block.id}
      className={
        embedded
          ? 'ar-clusters-wrap is-embedded-subblock'
          : 'ar-card ar-clusters-wrap is-situation-subcard'
      }
      aria-label={titleText}
    >
      {!hideTitle && titleText.trim() && (
        <h3 className="ar-clusters-heading">{titleText}</h3>
      )}

      <div className="ar-imsg-legend">
        <span className="ar-imsg-legend-item">
          <span className="ar-imsg-dot is-you" aria-hidden="true" />
          <span>{ui.clusterSpeakerYou}</span>
        </span>
        <span className="ar-imsg-legend-item">
          <span className="ar-imsg-dot is-them" aria-hidden="true" />
          <span>{ui.clusterSpeakerThem}</span>
        </span>
      </div>

      <div className="ar-exchange-list">
        {block.clusters.map((cluster) => {
          const situationLabel = resolveText(cluster.situation, lang);
          const tipText = cluster.tip ? resolveText(cluster.tip, lang).trim() : '';
          const promptTone =
            cluster.promptSpeaker === 'you' ? 'is-you' : 'is-them';
          const replyTone = promptTone === 'is-you' ? 'is-them' : 'is-you';
          const promptVoiceGender = resolveRoleVoiceGender(
            promptTone === 'is-you' ? 'you' : 'partner',
            learnerVoiceGender
          );
          const replyVoiceGender = resolveRoleVoiceGender(
            replyTone === 'is-you' ? 'you' : 'partner',
            learnerVoiceGender
          );
          const promptSpeakerIdx = promptVoiceGender === 'male' ? 1 : 0;
          const replySpeakerIdx = replyVoiceGender === 'male' ? 1 : 0;

          const renderBubblePill = (
            line: {
              id: string;
              en: string;
              spokenText: string;
              tag?: PhraseClustersBlock['title'];
              meaning?: PhraseClustersBlock['title'];
            },
            tone: 'is-you' | 'is-them',
            speakerIdx: number,
            voiceGender: VoiceGender
          ) => {
            const isLinePlaying = playingLineId === line.id;
            const isTarget = highlightedLineId === line.id;
            const displayEn = adaptTextForVoice(line.id, voiceGender, line.en);
            const spokenForVoice = adaptTextForVoice(line.id, voiceGender, line.spokenText);
            const rawMeaning =
              lang !== 'en' && line.meaning
                ? resolveText(line.meaning, lang).trim()
                : '';
            const lineMeaning = rawMeaning
              ? adaptTextForVoice(line.id, voiceGender, rawMeaning)
              : '';
            const lineTag = line.tag ? resolveText(line.tag, lang).trim() : '';

            return (
              <div key={line.id} className="ar-imsg-pill-wrap">
                <button
                  id={`line-${line.id}`}
                  type="button"
                  className={`ar-imsg-pill ${tone}${
                    isLinePlaying ? ' is-playing' : ''
                  }${isTarget ? ' is-focused-line' : ''}`}
                  {...warm(line.id, spokenForVoice, voiceGender)}
                  aria-label={`${ui.listen}: ${displayEn}`}
                  onClick={() =>
                    playSingleClusterLine(line.id, spokenForVoice, speakerIdx, voiceGender)
                  }
                >
                  <span lang="en" className="ar-imsg-text">
                    {displayEn}
                  </span>
                  {lineTag && <span className="ar-imsg-tag">{lineTag}</span>}
                  <span className={`ar-imsg-speaker${isLinePlaying ? ' is-animating' : ''}`} aria-hidden="true">
                    {isLinePlaying ? (
                      <span className="ar-sound-wave">
                        <i /><i /><i />
                      </span>
                    ) : (
                      <GlyphSvg name="speaker" size={14} />
                    )}
                  </span>
                </button>
                {lineMeaning && (
                  <small className="ar-imsg-meaning">{lineMeaning}</small>
                )}
              </div>
            );
          };

          return (
            <div key={cluster.id} className="ar-exchange-group">
              <div className="ar-exchange-meta">
                <span className="ar-exchange-situation">{situationLabel}</span>
              </div>

              {cluster.prompts.length > 0 && (
                <div className="ar-exchange-pills is-prompts">
                  {cluster.prompts.map((line) =>
                    renderBubblePill(line, promptTone, promptSpeakerIdx, promptVoiceGender)
                  )}
                </div>
              )}

              <div className="ar-exchange-replies-row">
                <span className="ar-exchange-arrow" aria-hidden="true">
                  <svg
                    width="15"
                    height="17"
                    viewBox="0 0 15 17"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.85"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 2v7a3 3 0 0 0 3 3h7" />
                    <path d="m9.5 8.5 3.5 3.5-3.5 3.5" />
                  </svg>
                </span>
                <div className="ar-exchange-pills is-replies">
                  {cluster.replies.map((line) =>
                    renderBubblePill(line, replyTone, replySpeakerIdx, replyVoiceGender)
                  )}
                </div>
              </div>

              {tipText && <p className="ar-exchange-tip">{tipText}</p>}
            </div>
          );
        })}
      </div>

      {noteText && (
        <aside className="ar-note ar-shelf-note" style={{ marginTop: '12px' }}>
          <span className="ar-note-label">{ui.noteLabel}</span>
          <p className="ar-note-copy">{renderRichInline(noteText)}</p>
        </aside>
      )}
    </section>
  );
};

/* --------------------------------------------------------------------------
   Compact Vocabulary Cards + Bridge Link (`VocabCardsCard`)
   -------------------------------------------------------------------------- */

export function renderUnderlinedExample(
  example: string,
  underlineSpan?: string,
  headwordFallback?: string
): React.ReactNode {
  if (!example) return null;
  const target = (underlineSpan ?? '').trim() || (headwordFallback ?? '').trim();
  if (!target) return example;

  const pattern = new RegExp(`(${escapeRegex(target)})`, 'i');
  const match = pattern.exec(example);
  if (!match || match.index === undefined) {
    return example;
  }

  const start = match.index;
  const matchedText = match[1] ?? match[0];
  if (!matchedText) {
    return example;
  }
  const before = example.slice(0, start);
  const after = example.slice(start + matchedText.length);

  return (
    <>
      {before}
      <u className="ar-vocab-target-underline">{matchedText}</u>
      {after}
    </>
  );
}

export interface VocabCardsProps {
  block: VocabCardsBlock;
  lang: SupportLang;
  lessonNumber?: number;
  highlightedLineId?: string | null;
  hideTitle?: boolean;
}

export const VocabCardsCard: React.FC<VocabCardsProps> = ({
  block,
  lang,
  highlightedLineId,
  hideTitle = false,
}) => {
  const warm = useSpeechIntent();
  const [voiceGender] = useLearnerVoiceGender();
  const ui = useLessonWording(lang);
  const cardTitle = resolveText(block.title, lang);
  const noteText = block.note ? resolveText(block.note, lang).trim() : '';

  const effectiveUpfront =
    typeof block.upfrontCount === 'number' && block.upfrontCount > 0
      ? Math.min(block.upfrontCount, block.items.length)
      : block.items.length > 4
      ? 3
      : block.items.length;

  const upfrontItems = block.items.slice(0, effectiveUpfront);
  const moreItems = block.items.slice(effectiveUpfront);
  const hasMoreItems = moreItems.length > 0;

  const highlightInMore = Boolean(
    highlightedLineId && moreItems.some((it) => it.id === highlightedLineId)
  );
  const [expanded, setExpanded] = useState<boolean>(highlightInMore);
  const [activeAudioKey, setActiveAudioKey] = useState<string | null>(null);

  useEffect(() => {
    setExpanded(highlightInMore);
    setActiveAudioKey(null);
  }, [block.id, highlightInMore]);

  const resolvedScenes = resolveDistinctVocabScenes(
    block.items.map((it) => ({
      word: it.en,
      meaningEn: resolveText(it.meaning, 'en'),
    })),
    block.topicSlug
  );

  const playWord = (item: VocabCardItem) => {
    const key = `word:${item.id}`;
    setActiveAudioKey(key);
    speak(item.spokenText, {
      recordingId: `${item.id}-word`,
      voiceGender,
      onEnd: () => {
        setActiveAudioKey((prev) => (prev === key ? null : prev));
      },
    });
  };

  const playExample = (item: VocabCardItem) => {
    if (!item.example) return;
    const key = `ex:${item.id}`;
    setActiveAudioKey(key);
    const spokenExample = adaptTextForVoice(
      `${item.id}-example`,
      voiceGender,
      item.exampleSpokenText || item.example
    );
    speak(spokenExample, {
      recordingId: `${item.id}-example`,
      voiceGender,
      onEnd: () => {
        setActiveAudioKey((prev) => (prev === key ? null : prev));
      },
    });
  };

  const renderWordCard = (item: VocabCardItem, globalIdx: number) => {
    const isFocused = highlightedLineId === item.id;
    const isSpeakingWord = activeAudioKey === `word:${item.id}`;
    const isSpeakingEx = activeAudioKey === `ex:${item.id}`;

    return (
      <article
        key={item.id}
        id={`line-${item.id}`}
        className={`ar-vocab-word-card${isFocused ? ' is-focused-line' : ''}${
          isSpeakingWord || isSpeakingEx ? ' is-speaking' : ''
        }`}
      >
        <button
          type="button"
          className={`ar-vocab-word-main-btn${isSpeakingWord ? ' is-playing' : ''}`}
          {...warm(item.id + '-word', item.spokenText, voiceGender)}
          onClick={() => playWord(item)}
          aria-label={`${ui.hearWordLabel}: ${item.en}`}
        >
          <div className="ar-vocab-word-art" aria-hidden="true">
            <VocabIllustration
              word={item.en}
              meaningEn={resolveText(item.meaning, 'en')}
              topicSlug={block.topicSlug}
              itemId={item.id}
              sceneOverride={resolvedScenes[globalIdx]}
            />
          </div>
          <div className="ar-vocab-word-copy">
            <div className="ar-vocab-word-top">
              <strong lang="en" className="ar-target-en">
                {item.en}
              </strong>
              <span className="ar-vocab-speaker" aria-hidden="true">
                <GlyphSvg name="speaker" size={16} />
              </span>
            </div>
            <span className="ar-vocab-word-meaning">
              {resolveText(item.meaning, lang)}
            </span>
          </div>
        </button>

        {item.example && (() => {
          const exDisplay = adaptTextForVoice(`${item.id}-example`, voiceGender, item.example);
          const exSpoken = adaptTextForVoice(
            `${item.id}-example`,
            voiceGender,
            item.exampleSpokenText || item.example
          );
          return (
            <button
              type="button"
              className={`ar-vocab-example-btn${isSpeakingEx ? ' is-playing' : ''}`}
              {...warm(item.id + '-example', exSpoken, voiceGender)}
              onClick={() => playExample(item)}
              aria-label={`${ui.hearSentenceLabel}: ${exDisplay}`}
            >
              <span lang="en" className="ar-vocab-word-example">
                &ldquo;
                {renderUnderlinedExample(
                  exDisplay,
                  item.exampleUnderline,
                  item.en
                )}
                &rdquo;
              </span>
              <span className="ar-vocab-example-speaker" aria-hidden="true">
                <GlyphSvg name="speaker" size={14} />
              </span>
            </button>
          );
        })()}
      </article>
    );
  };

  const toggleLabel = expanded
    ? ui.vocabShowLess
    : ui.vocabShowMore.replace('{count}', String(moreItems.length));

  return (
    <article id={block.id} className="ar-card ar-vocab-study-card">
      {!hideTitle && cardTitle.trim() && (
        <div className="ar-vocab-card-head">
          <h3>{cardTitle}</h3>
        </div>
      )}

      <div
        className="ar-vocab-cards-grid"
        data-cols={upfrontItems.length === 3 ? '3' : '2'}
      >
        {upfrontItems.map((item, idx) => renderWordCard(item, idx))}
      </div>

      {hasMoreItems && (
        <div className={`ar-vocab-more-drawer${expanded ? ' is-open' : ''}`}>
          {expanded && (
            <div
              className="ar-vocab-cards-grid is-more-grid"
              data-cols={moreItems.length === 3 ? '3' : '2'}
            >
              {moreItems.map((item, idx) =>
                renderWordCard(item, effectiveUpfront + idx)
              )}
            </div>
          )}

          <div className="ar-vocab-more-bar">
            <button
              type="button"
              className={`ar-vocab-more-toggle${expanded ? ' is-open' : ''}`}
              aria-expanded={expanded}
              onClick={() => setExpanded((prev) => !prev)}
            >
              <span>{toggleLabel}</span>
              <span className="ar-vocab-more-chevron" aria-hidden="true">
                <GlyphSvg name="chevron" size={16} />
              </span>
            </button>
          </div>
        </div>
      )}

      {noteText && (
        <aside className="ar-note ar-shelf-note" style={{ marginTop: '12px' }}>
          <span className="ar-note-label">{ui.noteLabel}</span>
          <p className="ar-note-copy">{renderRichInline(noteText)}</p>
        </aside>
      )}
    </article>
  );
};

/* --------------------------------------------------------------------------
   Ordered Vocabulary Prep Menu (`VocabPrepCard`)
   -------------------------------------------------------------------------- */

export interface VocabPrepProps {
  block: VocabPrepBlock;
  lang: SupportLang;
  highlightedLineId?: string | null;
  hideTitle?: boolean;
}

export const VocabPrepCard: React.FC<VocabPrepProps> = ({
  block,
  lang,
  highlightedLineId,
  hideTitle = false,
}) => {
  const warm = useSpeechIntent();
  const [voiceGender] = useLearnerVoiceGender();
  const ui = useLessonWording(lang);
  const titleText = resolveText(block.title, lang);
  const noteText = block.note ? resolveText(block.note, lang).trim() : '';

  const allItems: VocabPrepItem[] = block.groups.flatMap((g) => g.items);
  const resolvedScenes = resolveDistinctVocabScenes(
    allItems.map((it) => ({
      word: it.en,
      meaningEn: resolveText(it.meaning, 'en'),
    })),
    block.topicSlug
  );
  const sceneById = new Map<string, VocabSceneKind>();
  allItems.forEach((it, idx) => {
    const scene = resolvedScenes[idx];
    if (scene) {
      sceneById.set(it.id, scene);
    }
  });

  const findHighlighted = (id?: string | null): string | null =>
    id && allItems.some((it) => it.id === id) ? id : null;

  const [selectedId, setSelectedId] = useState<string | null>(() =>
    findHighlighted(highlightedLineId)
  );
  const [activeAudioKey, setActiveAudioKey] = useState<string | null>(null);

  useEffect(() => {
    setActiveAudioKey(null);
  }, [block.id]);

  useEffect(() => {
    const match = allItems.find((it) => it.id === highlightedLineId);
    if (match) {
      setSelectedId(match.id);
    }
  }, [block.id, block.groups, highlightedLineId]);

  const selectedItem =
    allItems.find((it) => it.id === selectedId) ?? null;

  const playWord = (item: VocabPrepItem) => {
    const key = `word:${item.id}`;
    setSelectedId(item.id);
    setActiveAudioKey(key);
    speak(item.spokenText, {
      recordingId: `${item.id}-word`,
      voiceGender,
      onEnd: () => {
        setActiveAudioKey((prev) => (prev === key ? null : prev));
      },
    });
  };

  const playExample = (item: VocabPrepItem) => {
    const key = `ex:${item.id}`;
    setActiveAudioKey(key);
    speak(item.exampleSpokenText || item.example, {
      recordingId: `${item.id}-example`,
      voiceGender,
      onEnd: () => {
        setActiveAudioKey((prev) => (prev === key ? null : prev));
      },
    });
  };

  return (
    <section
      id={block.id}
      className="ar-card ar-vocab-prep-card"
      aria-label={titleText}
    >
      {!hideTitle && titleText.trim() && (
        <h3 className="ar-vocab-prep-heading">{titleText}</h3>
      )}

      <div className="ar-vocab-prep-groups">
        {block.groups.map((group) => (
          <div key={group.id} className="ar-vocab-prep-group">
            <div className="ar-vocab-prep-group-title">
              {resolveText(group.title, lang)}
            </div>
            <div className="ar-vocab-prep-pills">
              {group.items.map((item) => {
                const isSelected = selectedItem?.id === item.id;
                const isFocused = highlightedLineId === item.id;
                const isPlayingWord = activeAudioKey === `word:${item.id}`;
                const gloss =
                  lang !== 'en' && item.shortGloss
                    ? resolveText(item.shortGloss, lang).trim()
                    : '';

                return (
                  <button
                    key={item.id}
                    id={`line-${item.id}`}
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`${ui.hearWordLabel}: ${item.en}`}
                    className={`ar-vocab-prep-pill${
                      isSelected ? ' is-selected' : ''
                    }${isPlayingWord ? ' is-playing' : ''}${
                      isFocused ? ' is-focused-line' : ''
                    }`}
                    {...warm(item.id + '-word', item.spokenText, voiceGender)}
                    onClick={() => playWord(item)}
                  >
                    <span lang="en" className="ar-vocab-prep-en">
                      {item.en}
                    </span>
                    {gloss && <span className="ar-vocab-prep-gloss">{gloss}</span>}
                    <span className="ar-vocab-prep-speaker" aria-hidden="true">
                      <GlyphSvg name="speaker" size={13} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {selectedItem ? (
        <div className="ar-vocab-prep-detail" aria-live="polite">
          <div className="ar-vocab-prep-detail-art" aria-hidden="true">
            <VocabIllustration
              word={selectedItem.en}
              meaningEn={resolveText(selectedItem.meaning, 'en')}
              topicSlug={block.topicSlug}
              itemId={selectedItem.id}
              sceneOverride={sceneById.get(selectedItem.id)}
            />
          </div>

          <div className="ar-vocab-prep-detail-body">
            <div className="ar-vocab-prep-detail-head">
              <button
                type="button"
                className={`ar-vocab-prep-detail-word-btn${
                  activeAudioKey === `word:${selectedItem.id}` ? ' is-playing' : ''
                }`}
                aria-label={`${ui.hearWordLabel}: ${selectedItem.en}`}
                {...warm(selectedItem.id + '-word', selectedItem.spokenText, voiceGender)}
                onClick={() => playWord(selectedItem)}
              >
                <strong lang="en">{selectedItem.en}</strong>
                <GlyphSvg name="speaker" size={14} />
              </button>
              <span className="ar-vocab-prep-detail-meaning">
                {resolveText(selectedItem.meaning, lang)}
              </span>
            </div>

            <button
              type="button"
              className={`ar-vocab-prep-detail-ex${
                activeAudioKey === `ex:${selectedItem.id}` ? ' is-playing' : ''
              }`}
              aria-label={`${ui.hearSentenceLabel}: ${selectedItem.example}`}
              {...warm(selectedItem.id + '-example', selectedItem.exampleSpokenText || selectedItem.example, voiceGender)}
              onClick={() => playExample(selectedItem)}
            >
              <span lang="en">
                &ldquo;
                {renderUnderlinedExample(
                  selectedItem.example,
                  selectedItem.exampleUnderline,
                  selectedItem.en
                )}
                &rdquo;
              </span>
              <span className="ar-vocab-prep-detail-ex-speaker" aria-hidden="true">
                <GlyphSvg name="speaker" size={13} />
              </span>
            </button>

            {selectedItem.usageNote && (
              <p className="ar-vocab-prep-detail-note">
                <span className="ar-vocab-prep-detail-note-label">{ui.tipLabel}:</span>{' '}
                <span>{resolveText(selectedItem.usageNote, lang)}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            className="ar-vocab-prep-detail-close"
            aria-label={ui.close}
            title={ui.close}
            onClick={() => setSelectedId(null)}
          >
            <span aria-hidden="true">&times;</span>
          </button>
        </div>
      ) : (
        <p className="ar-vocab-prep-hint">{ui.vocabPrepTapHint}</p>
      )}

      {noteText && (
        <aside className="ar-note ar-shelf-note" style={{ marginTop: '12px' }}>
          <span className="ar-note-label">{ui.noteLabel}</span>
          <p className="ar-note-copy">{renderRichInline(noteText)}</p>
        </aside>
      )}
    </section>
  );
};

/* --------------------------------------------------------------------------
   Upgraded Conversation Card (`ConversationCard`)
   -------------------------------------------------------------------------- */

const PLAY_RING_RADIUS = 20;
const PLAY_RING_CIRCUMFERENCE = 2 * Math.PI * PLAY_RING_RADIUS;

export interface ConversationCardProps {
  block: ConversationCardBlock;
  lesson?: LessonData;
  lang: SupportLang;
  highlightedLineId?: string | null;
  exampleIndex?: number;
  totalExamples?: number;
  showInActionBadge?: boolean;
}

export const ConversationCard: React.FC<ConversationCardProps> = ({
  block,
  lesson,
  lang,
  highlightedLineId,
  exampleIndex = 0,
  totalExamples = 1,
  showInActionBadge = false,
}) => {
  if (block.mode !== 'email-thread' && block.turns && block.turns.length > 0) {
    return (
      <PhrasesInActionPlayer
        block={block}
        lesson={lesson}
        lang={lang}
        highlightedLineId={highlightedLineId}
        exampleIndex={exampleIndex}
        totalExamples={totalExamples}
        showInActionBadge={showInActionBadge}
      />
    );
  }
  const ui = useLessonWording(lang);
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const [playProgress, setPlayProgress] = useState<number>(0);
  const rafRef = useRef<number | null>(null);
  const finishTimerRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0);
  const nextIndex = useRef(0);
  const resumePoint = useRef<{ index: number; seconds: number } | null>(null);
  const cancelSequence = useRef<(() => void) | null>(null);

  const clearProgressTimers = () => {
    if (rafRef.current !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (finishTimerRef.current !== null && typeof window !== 'undefined') {
      window.clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
  };

  const resetPlayback = () => {
    clearProgressTimers();
    progressRef.current = 0;
    resumePoint.current = null;
    setPlayProgress(0);
    setPlayingIdx(null);
  };

  useEffect(() => () => {
    cancelSequence.current?.();
    clearProgressTimers();
  }, []);

  useEffect(() => {
    resetPlayback();
  }, [block.id]);

  const isPlayingAll = playingIdx !== null;
  const titleText = resolveText(block.title, lang);
  const storyPartText = block.storyPart
    ? resolveText(block.storyPart, lang).trim()
    : '';
  const settingText = block.setting ? resolveText(block.setting, lang).trim() : '';
  const noteText = block.note ? resolveText(block.note, lang).trim() : '';
  const isStoryCard = Boolean(settingText);
  const showExampleBadge = totalExamples > 1;
  const exampleVariant = (exampleIndex % 3) + 1;

  const togglePlayAll = () => {
    const sequence =
      block.mode === 'email-thread' && block.emails && block.emails.length > 0
        ? block.emails.map((email, idx) => ({
            text: email.spokenText,
            recordingId: email.id,
            speakerIndex: idx % 2,
          }))
        : block.turns.map((turn) => ({
            text: turn.spokenText,
            recordingId: turn.id,
            speakerIndex: turn.speakerIndex,
          }));

    if (sequence.length === 0) return;

    if (isPlayingAll) {
      const index = Math.min(nextIndex.current, sequence.length - 1);
      if (nextIndex.current >= sequence.length) {
        resetPlayback();
      } else {
        resumePoint.current = {
          index,
          seconds: recordedSpeechPosition(sequence[index]!.recordingId),
        };
        clearProgressTimers();
        setPlayingIdx(null);
      }
      cancelSequence.current?.();
      return;
    }

    const startAt = resumePoint.current ?? { index: 0, seconds: 0 };
    resumePoint.current = null;
    const lengths = sequence.map(({ recordingId }) => {
      const group = groupForSocialRecording(recordingId);
      return group ? recordedClip(group, recordingId)?.seconds : undefined;
    });
    const recorded = lengths.every((seconds) => seconds !== undefined);
    const gapMs = 280;
    const weights = sequence.map((item, index) => {
      if (recorded) {
        return lengths[index]! * 1000 + (index + 1 < sequence.length ? gapMs : 0);
      }
      const words = item.text.trim().split(/\s+/).filter(Boolean).length;
      return Math.max(1200, Math.round(words * 390 + 480));
    });
    const totalWeight = weights.reduce((acc, w) => acc + w, 0) || 1;
    let elapsed = 0;
    const ranges = weights.map((w) => {
      const start = elapsed / totalWeight;
      elapsed += w;
      const end = elapsed / totalWeight;
      return { start, end, durationMs: w };
    });

    clearProgressTimers();
    nextIndex.current = startAt.index;

    cancelSequence.current = speakSequence(
      sequence.slice(startAt.index).map((item, index) =>
        index === 0 ? { ...item, startAt: startAt.seconds } : item
      ),
      {
        gapMs,
        onItemStart: (index) => {
          const idx = startAt.index + index;
          nextIndex.current = idx;
          setPlayingIdx(idx);
          clearProgressTimers();
          const range = ranges[idx];
          if (recorded || !range || typeof window === 'undefined') return;
          const startVal = Math.max(progressRef.current, range.start);
          const endTarget =
            idx === ranges.length - 1
              ? 0.96
              : Math.max(startVal, range.end - 0.015);
          const startTime = window.performance.now();

          const tick = (now: number) => {
            const elapsedMs = now - startTime;
            const frac = Math.min(1, elapsedMs / range.durationMs);
            const eased = 1 - Math.pow(1 - frac, 1.35);
            const nextVal = startVal + (endTarget - startVal) * eased;
            progressRef.current = nextVal;
            setPlayProgress(nextVal);
            if (frac < 1) {
              rafRef.current = window.requestAnimationFrame(tick);
            } else {
              rafRef.current = null;
            }
          };
          rafRef.current = window.requestAnimationFrame(tick);
        },
        onItemEnd: (index) => {
          nextIndex.current = startAt.index + index + 1;
        },
        onProgress: (index, seconds) => {
          if (!recorded) return;
          const idx = startAt.index + index;
          const range = ranges[idx];
          if (!range) return;
          progressRef.current = Math.min(range.end, range.start + seconds * 1000 / totalWeight);
          setPlayProgress(progressRef.current);
        },
        onDone: () => {
          clearProgressTimers();
          progressRef.current = 1;
          setPlayProgress(1);
          if (typeof window !== 'undefined') {
            finishTimerRef.current = window.setTimeout(() => {
              finishTimerRef.current = null;
              progressRef.current = 0;
              setPlayProgress(0);
              setPlayingIdx(null);
            }, 260);
          } else {
            progressRef.current = 0;
            setPlayProgress(0);
            setPlayingIdx(null);
          }
        },
      }
    );
  };

  const playTitle = isPlayingAll ? 'Pause' : resumePoint.current ? 'Continue' : ui.playAll;
  const framing = block.sceneFraming ?? 'spot';
  const hasScene = Boolean(block.scene);

  return (
    <article
      id={block.id}
      data-example-variant={showExampleBadge ? exampleVariant : undefined}
      className={`ar-card ar-conversation ar-v3-conversation${
        hasScene ? ' has-scene' : ' is-full-dialogue'
      }${showExampleBadge ? ` is-multi-example is-example-${exampleVariant}` : ''}${
        showInActionBadge ? ' is-in-action' : ''
      }${isStoryCard ? ' is-story-card' : ''}`}
    >
      <div className="ar-conversation-heading">
        <div className="ar-conversation-title-group">
          {showExampleBadge && (
            <span className={`ar-example-pill is-variant-${exampleVariant}`}>
              <span className="ar-example-dot" aria-hidden="true" />
              <span>
                {ui.exampleTagPrefix} {exampleIndex + 1}
              </span>
            </span>
          )}
          {!showExampleBadge && showInActionBadge && (
            <span
              className={`ar-example-pill ${
                isStoryCard ? 'is-story-pill' : 'is-in-action'
              }`}
            >
              <span className="ar-example-dot" aria-hidden="true" />
              <span>{storyPartText || ui.inActionBadge}</span>
            </span>
          )}
          <p className="ar-overline">{titleText}</p>
          {settingText && (
            <p className="pia-topic-subtext">{settingText}</p>
          )}
        </div>
        <button
          type="button"
          className={`ar-play ar-play-progress${isPlayingAll ? ' is-playing' : ''}`}
          title={playTitle}
          aria-label={`${playTitle}: ${titleText}`}
          aria-pressed={isPlayingAll}
          data-progress={Math.round(playProgress * 100)}
          onClick={togglePlayAll}
        >
          <svg className="ar-play-ring" viewBox="0 0 44 44" aria-hidden="true">
            <circle
              className="ar-play-ring-track"
              cx="22"
              cy="22"
              r={PLAY_RING_RADIUS}
            />
            <circle
              className="ar-play-ring-arc"
              cx="22"
              cy="22"
              r={PLAY_RING_RADIUS}
              strokeDasharray={PLAY_RING_CIRCUMFERENCE}
              strokeDashoffset={PLAY_RING_CIRCUMFERENCE * (1 - playProgress)}
              style={{ opacity: playProgress > 0.001 ? 1 : 0 }}
            />
          </svg>
          <span className="ar-play-core" aria-hidden="true">
            {isPlayingAll ? (
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 5h3v14H7zm7 0h3v14h-3z" />
              </svg>
            ) : <PlayOrSpeakerSvg full />}
          </span>
        </button>
      </div>

      <div
        className={`ar-conversation-content${
          hasScene ? '' : ' is-full-dialogue'
        }`}
      >
        {block.scene && (
          <div
            className={`ar-scene ${
              framing === 'framed' ? 'ar-framed-art' : 'ar-spot-art'
            }`}
            aria-hidden="true"
          >
            <SpotArtwork
              scene={block.scene}
              framing={framing}
              seed={block.seed}
            />
          </div>
        )}

        <div className="ar-dialogue">
          {block.mode === 'email-thread' &&
          block.emails &&
          block.emails.length > 0 ? (
            <div className="ar-email-thread">
              {block.emails.map((email, idx) => {
                const isSpeaking = playingIdx === idx;
                const isTarget = highlightedLineId === email.id;
                const emailMeaning =
                  lang !== 'en' && email.meaning
                    ? resolveText(email.meaning, lang)
                    : '';
                return (
                  <article
                    key={email.id}
                    id={`line-${email.id}`}
                    className={`email-card ar-email-card${
                      isSpeaking ? ' is-speaking' : ''
                    }${isTarget ? ' is-focused-line' : ''}`}
                  >
                    <div className="ar-email-card-head">
                      <div className="ar-email-meta">
                        <div className="ar-email-from">
                          <span>{ui.emailFromLabel}: </span>
                          <strong lang="en">{email.from}</strong>
                          {email.to ? (
                            <span className="ar-email-to">
                              {ui.emailToLabel}: <span lang="en">{email.to}</span>
                            </span>
                          ) : null}
                        </div>
                        <div className="ar-email-subject">
                          <span>{ui.emailSubjectLabel}: </span>
                          <strong lang="en">{email.subject}</strong>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="ip-audio"
                        title={ui.listen}
                        aria-label={`${ui.listen}: ${email.from}`}
                        onClick={() => {
                          resetPlayback();
                          speak(email.spokenText, { recordingId: email.id, speakerIndex: idx % 2 });
                        }}
                      >
                        <GlyphSvg name="speaker" size={18} />
                      </button>
                    </div>
                    <p lang="en" className="ar-email-body">
                      {renderHighlightedEnglish(email.body, email.highlights)}
                    </p>
                    {emailMeaning && (
                      <p className="ar-turn-meaning">{emailMeaning}</p>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="ar-turns">
              {block.turns.map((turn, idx) => {
                const isRight = turn.side === 'right';
                const isSpeaking = playingIdx === idx;
                const isTarget = highlightedLineId === turn.id;
                const turnMeaning =
                  lang !== 'en' && turn.meaning
                    ? resolveText(turn.meaning, lang)
                    : '';
                return (
                  <div
                    key={turn.id || idx}
                    className={`ar-turn ar-v3-turn${
                      isRight ? ' ar-right' : ''
                    }${isSpeaking ? ' is-speaking' : ''}`}
                  >
                    <PersonAvatar
                      avatar={turn.avatar}
                      who={turn.who}
                      speakerIndex={turn.speakerIndex}
                      size={34}
                      className="ar-person-avatar"
                    />
                    <div className="ar-line-body">
                      <small className="ar-turn-who" lang="en">
                        {turn.who}
                      </small>
                      <button
                        type="button"
                        id={`line-${turn.id}`}
                        className={`ar-dialogue-bubble ar-v3-bubble${
                          isRight ? ' is-right-bubble' : ' is-left-bubble'
                        }${isSpeaking ? ' is-speaking' : ''}${
                          isTarget ? ' is-focused-line' : ''
                        }`}
                        onClick={() => {
                          resetPlayback();
                          speak(turn.spokenText, {
                            recordingId: turn.id,
                            speakerIndex: turn.speakerIndex,
                          });
                        }}
                      >
                        <span className="ar-bubble-copy">
                          <span lang="en" className="ar-bubble-en">
                            {renderHighlightedEnglish(turn.en, turn.highlights)}
                          </span>
                          {isStoryCard && turnMeaning && (
                            <span className="ar-bubble-meaning">
                              {turnMeaning}
                            </span>
                          )}
                        </span>
                        <span className="ar-bubble-audio-icon" aria-hidden="true">
                          <GlyphSvg name="speaker" size={14} />
                        </span>
                      </button>
                      {!isStoryCard && turnMeaning && (
                        <small className="ar-turn-meaning">{turnMeaning}</small>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {noteText && (
            <aside className="ar-note ar-conversation-note">
              <span className="ar-note-label">{ui.noteLabel}</span>
              <p className="ar-note-copy">{renderRichInline(noteText)}</p>
            </aside>
          )}
        </div>
      </div>
    </article>
  );
};
