import React, { useEffect, useMemo, useRef, useState } from 'react';
import type {
  LessonData,
  SectionAccent,
  StudyBlock,
  SupportLang,
} from '../types/course';
import { resolveText } from '../lib/i18n';
import { useLessonWording } from '../lib/socialWording';
import { studyPlace, trackStudy } from '../lib/resume.js';
import { stopSpeech } from '../lib/speech';
import { SpotArtwork } from './SpotArtwork';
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

export interface StudyLessonViewProps {
  lesson: LessonData;
  lang: SupportLang;
  focusedLineId?: string | null;
  onVisited?: (lessonNumber: number) => void;
}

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

const FALLBACK_ACCENTS: readonly SectionAccent[] = ['blue', 'teal', 'purple', 'warm'];

function blockContainsLineId(block: StudyBlock, lineId: string): boolean {
  switch (block.kind) {
    case 'phrase-shelf':
      return block.options.some((opt) => opt.id === lineId);
    case 'qa-pairs':
      return block.pairs.some((pair) => pair.id === lineId);
    case 'guide-callout':
      return Boolean(block.items?.some((item) => item.id === lineId));
    case 'flow-card':
      return (
        block.promptSide.groups.some((g) =>
          g.items.some((item) => item.id === lineId)
        ) ||
        block.replySide.answerGroups.some((g) =>
          g.items.some((item) => item.id === lineId)
        ) ||
        block.replySide.followUps.some((item) => item.id === lineId)
      );
    case 'situation-table':
      return block.rows.some((row) =>
        row.phrases.some((phrase) => phrase.id === lineId)
      );
    case 'phrase-clusters':
      return (
        block.clusters.some(
          (cluster) =>
            cluster.prompts.some((line) => line.id === lineId) ||
            cluster.replies.some((line) => line.id === lineId)
        ) || Boolean(block.inlineVocab?.some((item) => item.id === lineId))
      );
    case 'vocab-cards':
      return block.items.some((item) => item.id === lineId);
    case 'vocab-prep':
      return block.groups.some((group) =>
        group.items.some((item) => item.id === lineId)
      );
    case 'conversation':
      return (
        block.turns.some((turn) => turn.id === lineId) ||
        Boolean(block.emails?.some((email) => email.id === lineId))
      );
  }
}

function findBlockIdForLine(lesson: LessonData, lineId: string): string | null {
  for (const sec of lesson.sections) {
    for (const block of sec.blocks) {
      if (blockContainsLineId(block, lineId)) {
        return block.id;
      }
    }
  }
  return null;
}

function normalizePhraseText(text?: string): string {
  return (text ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function findMatchingIdInBlock(block: StudyBlock, normEn: string): string | null {
  if (!normEn) return null;
  switch (block.kind) {
    case 'phrase-shelf': {
      for (const opt of block.options) {
        if (
          normalizePhraseText(opt.en) === normEn ||
          normalizePhraseText(opt.replySample?.en) === normEn
        ) {
          return opt.id;
        }
      }
      return null;
    }
    case 'qa-pairs': {
      for (const pair of block.pairs) {
        if (
          normalizePhraseText(pair.question.en) === normEn ||
          normalizePhraseText(pair.reply.en) === normEn ||
          normalizePhraseText(pair.altReply?.en) === normEn
        ) {
          return pair.id;
        }
      }
      return null;
    }
    case 'guide-callout': {
      for (const item of block.items ?? []) {
        if (
          normalizePhraseText(item.en) === normEn ||
          normalizePhraseText(item.replyEn) === normEn
        ) {
          return item.id;
        }
      }
      return null;
    }
    case 'flow-card': {
      for (const g of block.promptSide.groups) {
        for (const item of g.items) {
          if (normalizePhraseText(item.en) === normEn) return item.id;
        }
      }
      for (const g of block.replySide.answerGroups) {
        for (const item of g.items) {
          if (normalizePhraseText(item.en) === normEn) return item.id;
        }
      }
      for (const item of block.replySide.followUps) {
        if (normalizePhraseText(item.en) === normEn) return item.id;
      }
      return null;
    }
    case 'situation-table': {
      for (const row of block.rows) {
        for (const phrase of row.phrases) {
          if (normalizePhraseText(phrase.en) === normEn) return phrase.id;
        }
      }
      return null;
    }
    case 'phrase-clusters': {
      for (const item of block.inlineVocab ?? []) {
        if (normalizePhraseText(item.en) === normEn) return item.id;
      }
      for (const cluster of block.clusters) {
        for (const line of cluster.prompts) {
          if (normalizePhraseText(line.en) === normEn) return line.id;
        }
        for (const line of cluster.replies) {
          if (normalizePhraseText(line.en) === normEn) return line.id;
        }
      }
      return null;
    }
    case 'vocab-cards': {
      for (const item of block.items) {
        if (normalizePhraseText(item.en) === normEn) return item.id;
      }
      return null;
    }
    case 'vocab-prep': {
      for (const group of block.groups) {
        for (const item of group.items) {
          if (normalizePhraseText(item.en) === normEn) return item.id;
        }
      }
      return null;
    }
    case 'conversation': {
      for (const turn of block.turns) {
        if (normalizePhraseText(turn.en) === normEn) return turn.id;
      }
      for (const turn of block.turns) {
        if (normalizePhraseText(turn.en).includes(normEn)) return turn.id;
      }
      return null;
    }
  }
}

export function resolveStudyLineId(
  lesson: LessonData,
  rawLineId?: string | null
): string | null {
  if (!rawLineId) return null;

  // 1. Exact Study line ID match
  if (findBlockIdForLine(lesson, rawLineId) !== null) {
    return rawLineId;
  }

  // 2. Prefix match for coupled reply / alt-reply / chunked shadowing IDs (e.g. l5-qa-1-r, l353-c1-t2-chunk1)
  const stripped = rawLineId.replace(/-(?:r|reply|alt\d*|chunk\d+|part\d+)$/i, '');
  if (stripped !== rawLineId && findBlockIdForLine(lesson, stripped) !== null) {
    return stripped;
  }

  // 3. Match via PracticePhraseItem English text (reply / altReply / replyEn / replySample)
  const practiceItem = lesson.practicePhrases.find((p) => p.id === rawLineId);
  const normEn = normalizePhraseText(practiceItem?.en);
  if (normEn) {
    if (practiceItem?.sectionNumber) {
      const targetSec = lesson.sections.find(
        (s) => s.number === practiceItem.sectionNumber
      );
      if (targetSec) {
        for (const block of targetSec.blocks) {
          const hit = findMatchingIdInBlock(block, normEn);
          if (hit) return hit;
        }
      }
    }
    for (const sec of lesson.sections) {
      for (const block of sec.blocks) {
        const hit = findMatchingIdInBlock(block, normEn);
        if (hit) return hit;
      }
    }
  }

  return rawLineId;
}

export const StudyLessonView: React.FC<StudyLessonViewProps> = ({
  lesson,
  lang,
  focusedLineId,
  onVisited,
}) => {
  const ui = useLessonWording(lang);
  const onVisitedRef = useRef(onVisited);
  onVisitedRef.current = onVisited;

  const studyRoot = useRef<HTMLDivElement>(null);
  const [place] = useState(() => focusedLineId ? null : studyPlace(lesson.lessonNumber));
  const resolvedLineId = useMemo(
    () => resolveStudyLineId(lesson, focusedLineId || place?.line),
    [lesson, focusedLineId, place]
  );
  React.useLayoutEffect(() => {
    if (studyRoot.current) {
      return trackStudy(studyRoot.current, lesson.lessonNumber, focusedLineId, place);
    }
  }, [lesson.lessonNumber, focusedLineId, place]);

  const [highlightedLineId, setHighlightedLineId] = useState<string | null>(
    resolvedLineId
  );

  useEffect(() => {
    stopSpeech();
    onVisitedRef.current?.(lesson.lessonNumber);
    return () => {
      stopSpeech();
    };
  }, [lesson.lessonNumber]);

  useEffect(() => {
    if (!resolvedLineId) {
      setHighlightedLineId(null);
      return;
    }

    setHighlightedLineId(resolvedLineId);

    const frameId = focusedLineId && window.requestAnimationFrame(() => {
      const directEl = document.getElementById(`line-${resolvedLineId}`);
      if (directEl) {
        directEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const parentBlockId = findBlockIdForLine(lesson, resolvedLineId);
      if (parentBlockId) {
        const blockEl = document.getElementById(parentBlockId);
        blockEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    const clearTimer = window.setTimeout(() => {
      setHighlightedLineId((prev) => (prev === resolvedLineId ? null : prev));
    }, 4500);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.clearTimeout(clearTimer);
    };
  }, [lesson, resolvedLineId, focusedLineId]);

  return (
    <div ref={studyRoot} className="ip-reading ar-page ar-compact-study-notes">
      <SectionZeroSurface sectionZero={lesson.sectionZero} lang={lang} />

      {lesson.sections.map((sec, idx) => {
        const accentKey =
          sec.accent ?? FALLBACK_ACCENTS[idx % FALLBACK_ACCENTS.length] ?? 'blue';
        const palette = ACCENT_PALETTES[accentKey];
        const usesSingleHeader = sec.blocks.some(
          (b) => b.kind === 'phrase-clusters' || b.kind === 'vocab-prep'
        );

        return (
          <section
            key={sec.id}
            id={`study-${sec.id}`}
            className="ar-section"
            aria-labelledby={`ar-head-${sec.number}`}
            style={palette as React.CSSProperties}
          >
            <header
              id={sec.id !== `study-${sec.id}` ? sec.id : undefined}
              className="ar-section-heading"
              style={{ scrollMarginTop: '110px' }}
            >
              <div className="ar-section-heading-copy">
                <h2 id={`ar-head-${sec.number}`}>
                  <span>{sec.number}</span> {resolveText(sec.title, lang)}
                </h2>
                <p>{resolveText(sec.lead, lang)}</p>
              </div>
            </header>

            {(() => {
              const singleBlock = sec.blocks.length === 1;
              const totalConvs = sec.blocks.filter(
                (b) => b.kind === 'conversation'
              ).length;
              let convCounter = 0;

              const renderSingleBlock = (
                block: StudyBlock,
                embedded = false,
                hideSubheading = false
              ): React.ReactNode => {
                switch (block.kind) {
                  case 'phrase-shelf':
                    return (
                      <PhraseShelfCard
                        key={block.id}
                        block={block}
                        lang={lang}
                        focusedLineId={resolvedLineId}
                        highlightedLineId={highlightedLineId}
                        hideTitle={singleBlock || hideSubheading}
                      />
                    );
                  case 'qa-pairs':
                    return (
                      <QAPairsCard
                        key={block.id}
                        block={block}
                        lang={lang}
                        highlightedLineId={highlightedLineId}
                        hideTitle={singleBlock || hideSubheading}
                        embedded={embedded}
                      />
                    );
                  case 'guide-callout':
                    return (
                      <GuideCalloutCard
                        key={block.id}
                        block={block}
                        lang={lang}
                        highlightedLineId={highlightedLineId}
                      />
                    );
                  case 'flow-card':
                    return (
                      <InteractiveFlowCard
                        key={block.id}
                        block={block}
                        lang={lang}
                        focusedLineId={resolvedLineId}
                        highlightedLineId={highlightedLineId}
                      />
                    );
                  case 'situation-table':
                    return (
                      <SituationTableCard
                        key={block.id}
                        block={block}
                        lang={lang}
                        highlightedLineId={highlightedLineId}
                        hideTitle={singleBlock || hideSubheading}
                        embedded={embedded}
                      />
                    );
                  case 'phrase-clusters':
                    return (
                      <PhraseClustersCard
                        key={block.id}
                        block={block}
                        lang={lang}
                        highlightedLineId={highlightedLineId}
                        hideTitle={singleBlock || hideSubheading}
                        embedded={embedded}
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
                        highlightedLineId={highlightedLineId}
                        hideTitle={singleBlock}
                      />
                    );
                  case 'vocab-prep': {
                    const Prep = block.id === 'l42-vocab-prep' ? CoffeeShopMenu : VocabPrepCard;
                    return (
                      <Prep
                        key={block.id}
                        block={block}
                        lang={lang}
                        highlightedLineId={highlightedLineId}
                        hideTitle={singleBlock || hideSubheading}
                      />
                    );
                  }
                  case 'conversation': {
                    const currentIdx = convCounter;
                    convCounter += 1;
                    return (
                      <ConversationCard
                        key={block.id}
                        block={block}
                        lesson={lesson}
                        lang={lang}
                        highlightedLineId={highlightedLineId}
                        exampleIndex={currentIdx}
                        totalExamples={totalConvs}
                        showInActionBadge={!singleBlock && totalConvs === 1}
                      />
                    );
                  }
                }
              };

              if (usesSingleHeader) {
                return sec.blocks.map((block) =>
                  renderSingleBlock(
                    block,
                    false,
                    block.kind === 'phrase-clusters' || block.kind === 'vocab-prep'
                  )
                );
              }

              if (!sec.phraseScene || singleBlock) {
                return sec.blocks.map((block) => renderSingleBlock(block, false));
              }

              const out: React.ReactNode[] = [];
              let bIdx = 0;
              let renderedPhraseScene = false;

              while (bIdx < sec.blocks.length) {
                const cur = sec.blocks[bIdx];
                if (!cur) {
                  bIdx += 1;
                  continue;
                }
                const isPhraseKind =
                  cur.kind === 'qa-pairs' ||
                  cur.kind === 'situation-table' ||
                  cur.kind === 'phrase-clusters';

                if (isPhraseKind && !renderedPhraseScene) {
                  renderedPhraseScene = true;
                  const grouped: StudyBlock[] = [];
                  while (bIdx < sec.blocks.length) {
                    const nextBlock = sec.blocks[bIdx];
                    if (
                      !nextBlock ||
                      (nextBlock.kind !== 'qa-pairs' &&
                        nextBlock.kind !== 'situation-table' &&
                        nextBlock.kind !== 'phrase-clusters')
                    ) {
                      break;
                    }
                    grouped.push(nextBlock);
                    bIdx += 1;
                  }
                  const captionText = sec.phraseSceneCaption
                    ? resolveText(sec.phraseSceneCaption, lang)
                    : '';

                  out.push(
                    <div
                      key={`phrases-stage-${sec.id}`}
                      className="ar-card ar-situation-phrases-card"
                    >
                      <div className="ar-phrases-scene-header">
                        <div className="ar-phrases-scene-copy">
                          <h3>{ui.phrasesStageTitle}</h3>
                          {captionText && <p>{captionText}</p>}
                        </div>
                        <div
                          className="ar-spot-art ar-phrases-scene-art"
                          aria-hidden="true"
                        >
                          <SpotArtwork
                            scene={sec.phraseScene}
                            framing="spot"
                            seed={
                              sec.phraseSeed ??
                              lesson.lessonNumber * 10 + (idx + 1)
                            }
                          />
                        </div>
                      </div>
                      <div className="ar-phrases-stage-body">
                        {grouped.map((gBlock) =>
                          renderSingleBlock(gBlock, true, grouped.length === 1)
                        )}
                      </div>
                    </div>
                  );
                } else {
                  out.push(renderSingleBlock(cur, false));
                  bIdx += 1;
                }
              }

              return out;
            })()}
          </section>
        );
      })}
    </div>
  );
};
