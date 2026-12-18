import type {
  LessonData,
  SectionAccent,
  StudyBlock,
  StudySection,
  SupportLang,
} from '../types/course';
import { resolveText } from './i18n';

export type StudyFocusSlide =
  | {
      kind: 'start';
      id: string;
      sectionId: string;
      sectionNumber: string;
      label: string;
      accent: SectionAccent;
    }
  | {
      kind: 'block';
      id: string;
      sectionId: string;
      sectionNumber: string;
      sectionTitle: string;
      sectionLead: string;
      label: string;
      accent: SectionAccent;
      section: StudySection;
      block: StudyBlock;
      isFirstInSection: boolean;
      singleBlockInSection: boolean;
      usesSingleHeader: boolean;
      conversationIndex: number;
      totalConversationsInSection: number;
    }
  | {
      kind: 'handoff';
      id: string;
      sectionId: string;
      sectionNumber: string;
      label: string;
      accent: SectionAccent;
      totalTeachingCards: number;
    };

const FALLBACK_ACCENTS: readonly SectionAccent[] = ['blue', 'teal', 'purple', 'warm'];

const START_LABEL: Record<SupportLang, string> = {
  en: 'Start',
  ja: 'はじめに',
  ne: 'सुरुवात',
  zh: '开始',
  ko: '시작',
};

const PRACTICE_HANDOFF_LABEL: Record<SupportLang, string> = {
  en: 'Move to Practice',
  ja: '練習へ進む',
  ne: 'अभ्यासमा जानुहोस्',
  zh: '进入练习',
  ko: '연습으로 이동',
};

function labelForBlock(
  block: StudyBlock,
  section: StudySection,
  lang: SupportLang,
  conversationIndex: number,
  totalConversationsInSection: number
): string {
  if (block.kind === 'conversation') {
    const title = resolveText(block.title, lang);
    if (title) return title;
    return totalConversationsInSection > 1
      ? `Scene ${String(conversationIndex + 1).padStart(2, '0')}`
      : 'Scene';
  }
  const blockTitle = 'title' in block && block.title ? resolveText(block.title, lang) : '';
  if (blockTitle) return blockTitle;
  return resolveText(section.shortTitle, lang) || resolveText(section.title, lang);
}

/**
 * Builds an ordered card-by-card presentation deck for Social Fluency Study Focus Mode:
 * 00 Start -> each teaching/scene block across sections -> Practice handoff card.
 */
export function buildStudyFocusSlides(
  lesson: LessonData,
  lang: SupportLang
): StudyFocusSlide[] {
  const slides: StudyFocusSlide[] = [];

  const startTitle =
    resolveText(lesson.sectionZero.title, lang) || START_LABEL[lang] || START_LABEL.en;

  slides.push({
    kind: 'start',
    id: 'focus-start',
    sectionId: 'study-00',
    sectionNumber: '00',
    label: startTitle,
    accent: 'blue',
  });

  lesson.sections.forEach((section, secIdx) => {
    const accent =
      section.accent ?? FALLBACK_ACCENTS[secIdx % FALLBACK_ACCENTS.length] ?? 'blue';
    const sectionTitle = resolveText(section.title, lang);
    const sectionLead = resolveText(section.lead, lang);
    const blocks = section.blocks || [];
    const singleBlockInSection = blocks.length === 1;
    const usesSingleHeader = blocks.some(
      (b) => b.kind === 'phrase-clusters' || b.kind === 'vocab-prep'
    );
    const totalConversationsInSection = blocks.filter(
      (b) => b.kind === 'conversation'
    ).length;

    let convCounter = 0;
    blocks.forEach((block, blockIdx) => {
      const conversationIndex = block.kind === 'conversation' ? convCounter : 0;
      if (block.kind === 'conversation') convCounter += 1;

      slides.push({
        kind: 'block',
        id: `focus-${block.id}`,
        sectionId: `study-${section.id}`,
        sectionNumber: section.number,
        sectionTitle,
        sectionLead,
        label: labelForBlock(
          block,
          section,
          lang,
          conversationIndex,
          totalConversationsInSection
        ),
        accent,
        section,
        block,
        isFirstInSection: blockIdx === 0,
        singleBlockInSection,
        usesSingleHeader,
        conversationIndex,
        totalConversationsInSection,
      });
    });
  });

  slides.push({
    kind: 'handoff',
    id: 'focus-practice-handoff',
    sectionId: 'study-end',
    sectionNumber: '',
    label: PRACTICE_HANDOFF_LABEL[lang] || PRACTICE_HANDOFF_LABEL.en,
    accent: 'blue',
    totalTeachingCards: slides.length,
  });

  return slides;
}

export function findSlideIndexForBlockOrSection(
  slides: readonly StudyFocusSlide[],
  targetId: string | null | undefined
): number {
  if (!targetId) return 0;
  const normalized = targetId.replace(/^#/, '');
  const exact = slides.findIndex(
    (s) =>
      s.id === normalized ||
      s.sectionId === normalized ||
      (s.kind === 'block' && s.block.id === normalized)
  );
  return exact >= 0 ? exact : 0;
}
