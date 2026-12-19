import React, { useEffect, useMemo, useState } from 'react';
import type {
  PhraseRating,
  PracticePhraseItem,
  SpotSceneKey,
  StudySection,
  SupportLang,
} from '../../types/course';
import { useLessonWording } from '../../lib/socialWording';
import { speak } from '../../lib/speech';
import { useSpeechIntent } from '../../lib/useSpeechIntent';
import { resolveRoleVoiceGender, useLearnerVoiceGender } from '../../../voicePreference';
import { adaptTextForVoice } from '../../../voiceGenderText';
import { practiceRecordingText, preparePracticeRecording } from '../../lib/practicePlayback';
import {
  buildPracticeVocabSceneMap,
  PracticeItemArtwork,
  resolvePhraseSpotVisual,
} from './practiceVisuals';

export interface PhrasePickerGridProps {
  lessonNumber: number;
  lang: SupportLang;
  sections: StudySection[];
  phrases: PracticePhraseItem[];
  selectedIds: string[];
  phraseRatings: Record<string, PhraseRating>;
  onTogglePhrase: (phraseId: string) => void;
  onSelectAll: (phraseIds: string[]) => void;
  onSelectCoreStarters: () => void;
  onClearSelection: () => void;
  onStartSession: () => void;
}

type ScopeFilter = 'essential' | 'all' | 'vocab' | PhraseRating;

const ESSENTIAL_LABEL: Record<SupportLang, string> = {
  en: 'Essential',
  ja: '基本フレーズ',
  ne: 'मुख्य',
  zh: '核心表达',
  ko: '핵심 표현',
};

const SHORT_SEARCH_PLACEHOLDER: Record<SupportLang, string> = {
  en: 'Filter phrases...',
  ja: 'フレーズを検索...',
  ne: 'खोज्नुहोस्...',
  zh: '搜索表达...',
  ko: '표현 검색...',
};

const HIDDEN_SELECTION_COPY: Record<
  SupportLang,
  {
    summary: (visible: number, hidden: number) => string;
    keepVisible: string;
    showAllSelected: string;
  }
> = {
  en: {
    summary: (v, h) => `${v} shown · +${h} more selected in other tabs`,
    keepVisible: 'Keep visible only',
    showAllSelected: 'View all',
  },
  ja: {
    summary: (v, h) => `表示中 ${v}件 · 他のタブで +${h}件選択中`,
    keepVisible: '表示中だけにする',
    showAllSelected: 'すべて表示',
  },
  ne: {
    summary: (v, h) => `${v} देखाइएको · अन्य ट्याबमा +${h} छानिएका`,
    keepVisible: 'देखिएका मात्र राख्नुहोस्',
    showAllSelected: 'सबै हेर्नुहोस्',
  },
  zh: {
    summary: (v, h) => `当前显示 ${v} 条 · 其他分组另有 ${h} 条已选`,
    keepVisible: '仅保留当前显示',
    showAllSelected: '查看全部',
  },
  ko: {
    summary: (v, h) => `${v}개 표시 중 · 다른 탭에서 +${h}개 선택됨`,
    keepVisible: '표시된 것만 유지',
    showAllSelected: '전체 보기',
  },
};

function ratingDotClass(rating: PhraseRating): string {
  switch (rating) {
    case 'needs-work':
      return 'is-needs-work';
    case 'practicing':
      return 'is-practicing';
    case 'comfortable':
      return 'is-comfortable';
  }
}

const SearchMagnifierSvg: React.FC = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.3-4.3" />
  </svg>
);

const SpeakerSmallSvg: React.FC = () => (
  <svg
    width="15"
    height="15"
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

const CheckTickSvg: React.FC = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3.2 8.4 6.5 11.6 12.8 4.8" />
  </svg>
);

export const PhrasePickerGrid: React.FC<PhrasePickerGridProps> = ({
  lessonNumber,
  lang,
  phrases,
  selectedIds,
  phraseRatings,
  onTogglePhrase,
  onSelectAll,
  onSelectCoreStarters,
  onClearSelection,
  onStartSession,
}) => {
  const ui = useLessonWording(lang);
  const [learnerVoiceGender] = useLearnerVoiceGender();
  const warm = useSpeechIntent();
  const [scope, setScope] = useState<ScopeFilter>('essential');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setScope('essential');
    setSearchQuery('');
  }, [lessonNumber]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);
  const firstSelected = phrases.find(item => item.id === selectedIds[0]);
  useEffect(() => preparePracticeRecording(firstSelected), [firstSelected]);

  const counts = useMemo(() => {
    let essential = 0;
    let vocab = 0;
    let needsWork = 0;
    let practicing = 0;
    let comfortable = 0;

    for (const item of phrases) {
      if (item.isCoreStarter) essential += 1;
      if (item.practiceKind === 'vocab') vocab += 1;
      const r = phraseRatings[item.id];
      if (r === 'needs-work') needsWork += 1;
      else if (r === 'practicing') practicing += 1;
      else if (r === 'comfortable') comfortable += 1;
    }

    return {
      essential: essential > 0 ? essential : Math.min(8, phrases.length),
      all: phrases.length,
      vocab,
      needsWork,
      practicing,
      comfortable,
    };
  }, [phrases, phraseRatings]);

  const essentialIdSet = useMemo(() => {
    const core = phrases.filter((p) => p.isCoreStarter).map((p) => p.id);
    if (core.length > 0) return new Set(core);
    return new Set(phrases.slice(0, Math.min(8, phrases.length)).map((p) => p.id));
  }, [phrases]);

  const vocabSceneMap = useMemo(() => buildPracticeVocabSceneMap(phrases), [phrases]);

  const spotVisualById = useMemo(() => {
    const used = new Set<SpotSceneKey>();
    const map = new Map<string, { scene: SpotSceneKey; seed: number }>();
    // First assign distinct visuals to essential items so the default view has maximum variety
    phrases.forEach((item, idx) => {
      if (essentialIdSet.has(item.id) && item.practiceKind !== 'vocab') {
        map.set(item.id, resolvePhraseSpotVisual(item, idx, lessonNumber, used));
      }
    });
    phrases.forEach((item, idx) => {
      if (!map.has(item.id) && item.practiceKind !== 'vocab') {
        map.set(item.id, resolvePhraseSpotVisual(item, idx, lessonNumber));
      }
    });
    return map;
  }, [phrases, essentialIdSet, lessonNumber]);

  const filteredPhrases = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return phrases.filter((item) => {
      // If actively searching by text, search across the whole lesson
      if (q) {
        const wordStr = (item.vocabWord ?? '').toLowerCase();
        return item.en.toLowerCase().includes(q) || wordStr.includes(q);
      }

      if (scope === 'essential') {
        return essentialIdSet.has(item.id);
      }
      if (scope === 'vocab') {
        return item.practiceKind === 'vocab';
      }
      if (scope === 'needs-work' || scope === 'practicing' || scope === 'comfortable') {
        return phraseRatings[item.id] === scope;
      }
      return true;
    });
  }, [phrases, searchQuery, scope, essentialIdSet, phraseRatings]);

  const getRatingText = (rating: PhraseRating): string => {
    switch (rating) {
      case 'needs-work':
        return ui.needsWork;
      case 'practicing':
        return ui.practicing;
      case 'comfortable':
        return ui.comfortable;
    }
  };

  const visibleSelectedIds = useMemo(
    () => filteredPhrases.filter((item) => selectedSet.has(item.id)).map((item) => item.id),
    [filteredPhrases, selectedSet]
  );
  const hiddenSelectedCount = Math.max(0, selectedIds.length - visibleSelectedIds.length);
  const hiddenCopy = HIDDEN_SELECTION_COPY[lang] ?? HIDDEN_SELECTION_COPY.en;

  const handleSelectVisible = () => {
    if (scope === 'essential' && !searchQuery.trim()) {
      onSelectCoreStarters();
      return;
    }
    const merged = new Set(selectedIds);
    for (const item of filteredPhrases) {
      merged.add(item.id);
    }
    const ordered = phrases.filter((p) => merged.has(p.id)).map((p) => p.id);
    onSelectAll(ordered);
  };

  const handleKeepVisibleOnly = () => {
    onSelectAll(visibleSelectedIds);
  };

  return (
    <section className="prac-picker-card" aria-labelledby="practice-entry-heading">
      {/* Clean Header: Title on Left, Primary Start Button on Right */}
      <div className="prac-picker-header">
        <div className="prac-picker-title-wrap">
          <h2 id="practice-entry-heading">{ui.chooseExpressionsHeading}</h2>
        </div>

        <button
          type="button"
          className="ip-primary prac-start-btn"
          disabled={selectedIds.length === 0}
          onClick={onStartSession}
        >
          <span>{ui.practiceSelected}</span>
          <span className="ip-button-count">{selectedIds.length}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>

      {/* Compact Single-Row Toolbar: Scope Pills + Search + Quick Selection */}
      <div className="prac-toolbar">
        <div className="prac-scope-pills" role="group" aria-label="Filter phrases">
          <button
            type="button"
            className={`prac-pill${scope === 'essential' && !searchQuery ? ' is-active' : ''}`}
            aria-pressed={scope === 'essential' && !searchQuery}
            onClick={() => {
              setSearchQuery('');
              setScope('essential');
            }}
          >
            {ESSENTIAL_LABEL[lang]} <span>{counts.essential}</span>
          </button>

          {phrases.length > counts.essential && (
            <button
              type="button"
              className={`prac-pill${scope === 'all' && !searchQuery ? ' is-active' : ''}`}
              aria-pressed={scope === 'all' && !searchQuery}
              onClick={() => {
                setSearchQuery('');
                setScope('all');
              }}
            >
              {ui.practiceFilterAll} <span>{counts.all}</span>
            </button>
          )}

          {counts.vocab > 0 && (
            <button
              type="button"
              className={`prac-pill${scope === 'vocab' && !searchQuery ? ' is-active' : ''}`}
              aria-pressed={scope === 'vocab' && !searchQuery}
              onClick={() => {
                setSearchQuery('');
                setScope('vocab');
              }}
            >
              {ui.practiceFilterWords} <span>{counts.vocab}</span>
            </button>
          )}

          {counts.needsWork > 0 && (
            <button
              type="button"
              className={`prac-pill${scope === 'needs-work' && !searchQuery ? ' is-active' : ''}`}
              aria-pressed={scope === 'needs-work' && !searchQuery}
              onClick={() => {
                setSearchQuery('');
                setScope('needs-work');
              }}
            >
              {ui.needsWork} <span>{counts.needsWork}</span>
            </button>
          )}

          {counts.practicing > 0 && (
            <button
              type="button"
              className={`prac-pill${scope === 'practicing' && !searchQuery ? ' is-active' : ''}`}
              aria-pressed={scope === 'practicing' && !searchQuery}
              onClick={() => {
                setSearchQuery('');
                setScope('practicing');
              }}
            >
              {ui.practicing} <span>{counts.practicing}</span>
            </button>
          )}

          {counts.comfortable > 0 && (
            <button
              type="button"
              className={`prac-pill${scope === 'comfortable' && !searchQuery ? ' is-active' : ''}`}
              aria-pressed={scope === 'comfortable' && !searchQuery}
              onClick={() => {
                setSearchQuery('');
                setScope('comfortable');
              }}
            >
              {ui.comfortable} <span>{counts.comfortable}</span>
            </button>
          )}
        </div>

        <div className="prac-toolbar-right">
          <label className="prac-search">
            <SearchMagnifierSvg />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={SHORT_SEARCH_PLACEHOLDER[lang]}
              aria-label={SHORT_SEARCH_PLACEHOLDER[lang]}
            />
          </label>

          <div className="prac-quick-links">
            <button
              type="button"
              onClick={handleSelectVisible}
              disabled={filteredPhrases.length === 0}
            >
              {ui.selectAll}
            </button>
            <button
              type="button"
              onClick={onClearSelection}
              disabled={selectedIds.length === 0}
            >
              {ui.clearSelection}
            </button>
          </div>
        </div>
      </div>

      {hiddenSelectedCount > 0 && (
        <div className="prac-hidden-sel-bar" role="status">
          <span>{hiddenCopy.summary(visibleSelectedIds.length, hiddenSelectedCount)}</span>
          <div className="prac-hidden-sel-actions">
            {visibleSelectedIds.length > 0 && (
              <button type="button" onClick={handleKeepVisibleOnly}>
                {hiddenCopy.keepVisible}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setScope('all');
              }}
            >
              {hiddenCopy.showAllSelected}
            </button>
          </div>
        </div>
      )}

      {/* Clean Visual Card Grid: Picture + Phrase Only (Zero Redundant Study Explanations) */}
      {filteredPhrases.length === 0 ? (
        <div className="ip-empty prac-empty">
          <h3>{ui.searchEmpty}</h3>
          <button
            type="button"
            className="ip-secondary"
            onClick={() => {
              setSearchQuery('');
              setScope('essential');
            }}
          >
            {ESSENTIAL_LABEL[lang]}
          </button>
        </div>
      ) : (
        <div className="prac-visual-grid">
          {filteredPhrases.map((item) => {
            const isSelected = selectedSet.has(item.id);
            const rating = phraseRatings[item.id];
            const isVocabItem = item.practiceKind === 'vocab';
            const primaryText = isVocabItem
              ? item.vocabWord || item.en
              : adaptTextForVoice(item.id, learnerVoiceGender, item.en);
            const audioText = practiceRecordingText(item, learnerVoiceGender);
            const audioLabel = isVocabItem ? ui.hearWordLabel : ui.listen;
            const spotInfo = spotVisualById.get(item.id) ?? {
              scene: item.scene ?? 'hello-wave',
              seed: item.seed ?? lessonNumber * 31,
            };

            return (
              <article
                key={item.id}
                className={`prac-phrase-tile${isSelected ? ' is-selected' : ''}`}
                onClick={() => onTogglePhrase(item.id)}
              >
                <div className="prac-tile-media">
                  <PracticeItemArtwork
                    item={item}
                    scene={spotInfo.scene}
                    seed={spotInfo.seed}
                    vocabScene={vocabSceneMap.get(item.id)}
                  />

                  {rating && (
                    <span
                      className={`prac-tile-status-dot ${ratingDotClass(rating)}`}
                      title={getRatingText(rating)}
                      aria-label={getRatingText(rating)}
                    />
                  )}

                  <label
                    className="prac-tile-check-wrap"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onTogglePhrase(item.id)}
                      aria-label={primaryText}
                    />
                    <span className="prac-tile-check" aria-hidden="true">
                      {isSelected && <CheckTickSvg />}
                    </span>
                  </label>
                </div>

                <div className="prac-tile-body">
                  <span className="prac-tile-phrase" lang="en">
                    {primaryText}
                  </span>

                  <button
                    type="button"
                    className="prac-tile-audio"
                    {...warm(`practice-${item.id}`, audioText, resolveRoleVoiceGender('you'))}
                    onClick={(e) => {
                      e.stopPropagation();
                      const vg = resolveRoleVoiceGender('you');
                      speak(audioText, {
                        recordingId: `practice-${item.id}`,
                        voiceGender: vg,
                        speakerIndex: vg === 'male' ? 1 : 0,
                      });
                    }}
                    title={audioLabel}
                    aria-label={`${audioLabel}: ${primaryText}`}
                  >
                    <SpeakerSmallSvg />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
