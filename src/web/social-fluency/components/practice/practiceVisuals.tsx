import React from 'react';
import type { PracticePhraseItem, SpotSceneKey } from '../../types/course';
import { resolveText } from '../../lib/i18n';
import { SpotArtwork } from '../SpotArtwork';
import {
  resolveDistinctVocabScenes,
  VocabIllustration,
  type VocabSceneKind,
} from '../VocabIllustration';

const SOCIAL_FALLBACK_ROTATION: readonly SpotSceneKey[] = [
  'hello-wave',
  'morning-street',
  'reunion-smile',
  'listening-nod',
  'afternoon-park',
  'opinion-table-chat',
  'compliment-smile',
  'cafe-counter',
  'thank-you-cup',
  'choice-coffee-tea',
  'group-gathering',
];

/**
 * Picks a contextually fitting SpotSceneKey + varied character seed from the
 * phrase text itself so adjacent phrase cards show distinct, natural scenes.
 */
export function resolvePhraseSpotVisual(
  item: PracticePhraseItem,
  index: number,
  lessonNumber: number,
  usedScenes?: Set<SpotSceneKey>
): { scene: SpotSceneKey; seed: number } {
  const combined = item.en.toLowerCase();

  const candidates: SpotSceneKey[] = [];

  if (
    combined.includes('coffee') ||
    combined.includes('tea') ||
    combined.includes('cafe') ||
    combined.includes('latte')
  ) {
    candidates.push('cafe-counter', 'choice-coffee-tea');
  }
  if (combined.includes('morning')) {
    candidates.push('morning-street', 'hello-wave');
  }
  if (
    combined.includes('evening') ||
    combined.includes('night') ||
    combined.includes('tonight') ||
    combined.includes('late')
  ) {
    candidates.push('evening-night', 'goodbye-doorway-wave');
  }
  if (
    combined.includes('long time') ||
    combined.includes('good to see you') ||
    combined.includes('been a while') ||
    combined.includes("how've you been") ||
    combined.includes('how have you been') ||
    combined.includes('bump')
  ) {
    candidates.push('reunion-smile', 'reunion-hug');
  }
  if (combined.includes('thank') || combined.includes('appreciate')) {
    candidates.push('thank-you-cup', 'compliment-smile');
  }
  if (
    combined.includes('sorry') ||
    combined.includes('excuse') ||
    combined.includes('my bad') ||
    combined.includes('apolog')
  ) {
    candidates.push('excuse-vs-sorry', 'apology-spill');
  }
  if (
    combined.includes('bye') ||
    combined.includes('see you') ||
    combined.includes('take care') ||
    combined.includes('head out') ||
    combined.includes('get going')
  ) {
    candidates.push('goodbye-doorway-wave', 'morning-street');
  }
  if (combined.includes('meet') || combined.includes('name is') || combined.includes("i'm ")) {
    candidates.push('self-intro-handshake', 'group-intro-three');
  }
  if (
    combined.includes('pardon') ||
    combined.includes('catch that') ||
    combined.includes('say that again') ||
    combined.includes('repeat')
  ) {
    candidates.push('pardon-lean-in', 'listening-nod');
  }
  if (
    combined.includes('busy') ||
    combined.includes('work') ||
    combined.includes('meeting') ||
    combined.includes('office') ||
    combined.includes('email')
  ) {
    candidates.push('office-desk', 'meeting-board', 'texting-email');
  }
  if (
    combined.includes('lunch') ||
    combined.includes('dinner') ||
    combined.includes('eat') ||
    combined.includes('restaurant') ||
    combined.includes('table')
  ) {
    candidates.push('restaurant-table', 'opinion-table-chat');
  }
  if (
    combined.includes('help') ||
    combined.includes('hand') ||
    combined.includes('favor') ||
    combined.includes('seat')
  ) {
    candidates.push('offer-carry-box', 'favor-empty-chair');
  }
  if (
    combined.includes('think') ||
    combined.includes('let me see') ||
    combined.includes('not sure')
  ) {
    candidates.push('thinking-pause', 'thinking-choice');
  }
  if (combined.includes('phone') || combined.includes('call')) {
    candidates.push('phone-call', 'video-call');
  }
  if (
    combined.includes('train') ||
    combined.includes('bus') ||
    combined.includes('station')
  ) {
    candidates.push('transit-train', 'directions-map');
  }
  if (
    combined.includes('doctor') ||
    combined.includes('feel well') ||
    combined.includes('sick') ||
    combined.includes('pharmacy')
  ) {
    candidates.push('doctor-clinic', 'pharmacy-wellness');
  }

  if (item.scene) {
    candidates.push(item.scene);
  }

  for (const fallback of SOCIAL_FALLBACK_ROTATION) {
    candidates.push(fallback);
  }

  let chosen = candidates[0] ?? 'hello-wave';
  if (usedScenes) {
    const unused = candidates.find((sc) => !usedScenes.has(sc));
    if (unused) {
      chosen = unused;
    }
    usedScenes.add(chosen);
  }

  const seed = (item.seed ?? lessonNumber * 41) + index * 29 + item.en.length * 7;
  return { scene: chosen, seed };
}

/**
 * Resolves a matching SpotArtwork scene + seed for a situational quiz prompt.
 */
export function resolveQuizPromptVisual(
  promptEn: string,
  questionIndex: number,
  lessonNumber = 1
): { scene: SpotSceneKey; seed: number } {
  const p = promptEn.toLowerCase();
  let scene: SpotSceneKey = 'opinion-table-chat';

  if (
    p.includes('call ') ||
    p.includes('phone') ||
    p.includes('dial') ||
    p.includes('rings') ||
    p.includes('voicemail') ||
    p.includes('texted')
  ) {
    scene = 'phone-call';
  } else if (p.includes('video') || p.includes('zoom') || p.includes('camera')) {
    scene = 'video-call';
  } else if (p.includes('email') || p.includes('slack') || p.includes('message')) {
    scene = 'texting-email';
  } else if (
    p.includes('coffee') ||
    p.includes('cafe') ||
    p.includes('barista') ||
    p.includes('bakery')
  ) {
    scene = 'cafe-counter';
  } else if (
    p.includes('restaurant') ||
    p.includes('host') ||
    p.includes('server') ||
    p.includes('waiter') ||
    p.includes('dinner') ||
    p.includes('lunch') ||
    p.includes('booth')
  ) {
    scene = 'restaurant-table';
  } else if (p.includes('grocery') || p.includes('cashier') || p.includes('checkout') || p.includes('aisle')) {
    scene = 'grocery-checkout';
  } else if (
    p.includes('front desk') ||
    p.includes('clerk') ||
    p.includes('bank') ||
    p.includes('post office') ||
    p.includes('dmv') ||
    p.includes('police') ||
    p.includes('counter')
  ) {
    scene = 'bank-post-desk';
  } else if (p.includes('pharmacy') || p.includes('pharmacist') || p.includes('prescription') || p.includes('medicine')) {
    scene = 'pharmacy-wellness';
  } else if (p.includes('doctor') || p.includes('clinic') || p.includes('nurse') || p.includes('dentist')) {
    scene = 'doctor-clinic';
  } else if (p.includes('airport') || p.includes('flight') || p.includes('gate') || p.includes('hotel') || p.includes('baggage')) {
    scene = 'airport-hotel';
  } else if (p.includes('train') || p.includes('subway') || p.includes('bus') || p.includes('station')) {
    scene = 'transit-train';
  } else if (p.includes('interview') || p.includes('recruiter') || p.includes('hiring')) {
    scene = 'job-interview';
  } else if (p.includes('meeting') || p.includes('presentation') || p.includes('slides')) {
    scene = 'meeting-board';
  } else if (p.includes('manager') || p.includes('coworker') || p.includes('colleague') || p.includes('office') || p.includes('desk')) {
    scene = 'office-desk';
  } else if (p.includes('professor') || p.includes('lecture') || p.includes('class') || p.includes('campus')) {
    scene = 'classroom-campus';
  } else if (p.includes('park') || p.includes('trail') || p.includes('run') || p.includes('gym')) {
    scene = 'afternoon-park';
  } else if (p.includes('kitchen') || p.includes('cook')) {
    scene = 'kitchen-cooking';
  } else if (p.includes('roommate') || p.includes('apartment') || p.includes('couch') || p.includes('neighbor')) {
    scene = 'home-living';
  } else if (p.includes('morning') || p.includes('sidewalk') || p.includes('street')) {
    scene = 'morning-street';
  }

  const seed = lessonNumber * 53 + questionIndex * 37 + promptEn.length * 5;
  return { scene, seed };
}

export function buildPracticeVocabSceneMap(
  phrases: PracticePhraseItem[]
): Map<string, VocabSceneKind> {
  const vocabItems = phrases.filter((p) => p.practiceKind === 'vocab');
  if (vocabItems.length === 0) return new Map();

  const slug = vocabItems.find((v) => v.vocabTopicSlug)?.vocabTopicSlug ?? '';
  const scenes = resolveDistinctVocabScenes(
    vocabItems.map((v) => ({
      word: v.vocabWord || v.en,
      meaningEn:
        v.vocabMeaningEn ||
        (v.meaning ? resolveText(v.meaning, 'en') : ''),
    })),
    slug
  );

  const map = new Map<string, VocabSceneKind>();
  vocabItems.forEach((v, idx) => {
    const sc = scenes[idx];
    if (sc) map.set(v.id, sc);
  });
  return map;
}

export interface PracticeItemArtworkProps {
  item: PracticePhraseItem;
  scene: SpotSceneKey;
  seed: number;
  vocabScene?: VocabSceneKind;
  className?: string;
}

export const PracticeItemArtwork: React.FC<PracticeItemArtworkProps> = ({
  item,
  scene,
  seed,
  vocabScene,
  className,
}) => {
  if (item.practiceKind === 'vocab') {
    const word = item.vocabWord || item.en;
    const meaningEn =
      item.vocabMeaningEn || (item.meaning ? resolveText(item.meaning, 'en') : '');
    return (
      <div
        className={`prac-art-wrap is-vocab-art${className ? ` ${className}` : ''}`}
        aria-hidden="true"
      >
        <VocabIllustration
          word={word}
          meaningEn={meaningEn}
          topicSlug={item.vocabTopicSlug}
          itemId={item.id}
          sceneOverride={vocabScene}
        />
      </div>
    );
  }

  return (
    <div
      className={`prac-art-wrap is-spot-art${className ? ` ${className}` : ''}`}
      aria-hidden="true"
    >
      <SpotArtwork scene={scene} framing="spot" seed={seed} />
    </div>
  );
};
