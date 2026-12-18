import React from 'react';
import type { SupportLang } from '../social-fluency/types/course';
import {
  buildMemoryForecast,
  summarizeMemory,
  type FsrsCard,
  type FsrsPaceProfile,
} from './fsrs';
import './memory-focus-review.css';

export const MEMORY_FORECAST_COPY: Record<
  SupportLang,
  {
    title: string;
    subtitle: string;
    today: string;
    tomorrow: string;
    enrolled: string;
    dueNow: string;
    strong: string;
    avgStability: string;
    daysShort: (d: number) => string;
    paceLabels: Record<FsrsPaceProfile['status'], string>;
    paceHints: Record<FsrsPaceProfile['status'], string>;
    emptyHint: string;
    openReview: string;
    previewTomorrow: string;
    allClear: string;
    minutesEst: (m: number) => string;
  }
> = {
  en: {
    title: '7-Day Memory Horizon',
    subtitle: 'Adaptive FSRS intervals — each phrase returns right before you would forget it.',
    today: 'Today',
    tomorrow: 'Tmrw',
    enrolled: 'In deck',
    dueNow: 'Due now',
    strong: 'Long-term',
    avgStability: 'Avg stability',
    daysShort: (d) => `${d}d`,
    paceLabels: {
      calibrating: 'Calibrating pace',
      reinforcing: 'Reinforcing pace',
      steady: 'Steady pace',
      fast: 'Fast pace',
    },
    paceHints: {
      calibrating: 'Complete 5+ recalls so Artico can tune spacing to your memory curve.',
      reinforcing: 'Intervals are staying compact until tricky phrases feel automatic.',
      steady: 'Strong retention — intervals are expanding steadily across days and weeks.',
      fast: 'High effortless recall — Artico is widening gaps automatically so reviews stay light.',
    },
    emptyHint: 'Select or rate phrases in Practice to enroll them in your personal spaced repetition deck.',
    openReview: 'Start Focus Review',
    previewTomorrow: 'Preview Day-1 recall',
    allClear: 'All caught up today',
    minutesEst: (m) => `~${m} min`,
  },
  ja: {
    title: '7日間の記憶スケジュール',
    subtitle: 'FSRS 適応アルゴリズムが、忘れかける直前の最適なタイミングで復習を提案します。',
    today: '今日',
    tomorrow: '明日',
    enrolled: '登録中',
    dueNow: '今日の復習',
    strong: '長期定着',
    avgStability: '平均定着日数',
    daysShort: (d) => `${d}日`,
    paceLabels: {
      calibrating: 'ペース調整中',
      reinforcing: 'じっくり定着',
      steady: '安定したペース',
      fast: 'ハイペース定着',
    },
    paceHints: {
      calibrating: '5回以上復習すると、あなたの記憶カーブに合わせて間隔が自動調整されます。',
      reinforcing: '定着するまで少し短めの間隔で無理なく繰り返します。',
      steady: '良好な定着率です。間隔が日・週単位へ自然に広がっています。',
      fast: 'スムーズに思い出せています。復習負担が増えないよう間隔を自動で広げています。',
    },
    emptyHint: '練習でフレーズを選ぶか評価すると、あなた専用の分散学習デッキに追加されます。',
    openReview: 'フォーカス復習をはじめる',
    previewTomorrow: '翌日の復習をプレビュー',
    allClear: '今日の復習は完了しています',
    minutesEst: (m) => `約${m}分`,
  },
  ne: {
    title: '७-दिने स्मरण तालिका',
    subtitle: 'FSRS एल्गोरिदमले बिर्सनुअघि नै सही समयमा दोहोर्‍याउन सम्झाउँछ।',
    today: 'आज',
    tomorrow: 'भोलि',
    enrolled: 'डेकमा',
    dueNow: 'आजको पालो',
    strong: 'बलियो स्मरण',
    avgStability: 'औसत स्थिरता',
    daysShort: (d) => `${d} दिन`,
    paceLabels: {
      calibrating: 'गति मापन हुँदै',
      reinforcing: 'थप अभ्यास गति',
      steady: 'स्थिर गति',
      fast: 'छिटो गति',
    },
    paceHints: {
      calibrating: '५+ पटक दोहोर्‍याएपछि तपाईंको गतिअनुसार अन्तराल मिलाइन्छ।',
      reinforcing: 'कठिन वाक्यांश सहज नभएसम्म अन्तराल छोटो राखिएको छ।',
      steady: 'राम्रो स्मरण छ — अन्तराल बिस्तारै विस्तार हुँदैछ।',
      fast: 'सहजै सम्झिरहनुभएको छ — दोहोर्‍याउने अन्तराल स्वतः फराकिलो हुँदैछ।',
    },
    emptyHint: 'अभ्यासमा वाक्यांश छान्नुहोस् वा मूल्याङ्कन गर्नुहोस्, ती तपाईंको रिभ्यु डेकमा थपिन्छन्।',
    openReview: 'फोकस रिभ्यु सुरु गर्नुहोस्',
    previewTomorrow: 'भोलिको रिभ्यु हेर्नुहोस्',
    allClear: 'आजको रिभ्यु पूरा भयो',
    minutesEst: (m) => `करिब ${m} मिनेट`,
  },
  zh: {
    title: '未来 7 天记忆预测',
    subtitle: 'FSRS 自适应算法会在你即将遗忘的最佳窗口提醒复习。',
    today: '今天',
    tomorrow: '明天',
    enrolled: '已加入',
    dueNow: '今日待复习',
    strong: '长期稳固',
    avgStability: '平均稳定度',
    daysShort: (d) => `${d}天`,
    paceLabels: {
      calibrating: '节奏校准中',
      reinforcing: '强化巩固',
      steady: '稳定节奏',
      fast: '高效节奏',
    },
    paceHints: {
      calibrating: '完成 5 次以上回忆后，系统会根据你的记忆曲线自动调整间隔。',
      reinforcing: '较难表达会保持紧凑间隔，直到自然脱口而出。',
      steady: '记忆保持良好，间隔正稳步拉长。',
      fast: '回忆非常轻松，系统已自动拉宽间隔以保持轻量负担。',
    },
    emptyHint: '在练习中选择或评价表达后，它们会进入你的个人间隔重复队列。',
    openReview: '开始专注复习',
    previewTomorrow: '预览明日复习',
    allClear: '今天的复习已完成',
    minutesEst: (m) => `约 ${m} 分钟`,
  },
  ko: {
    title: '7일 기억 예보',
    subtitle: 'FSRS 적응형 알고리즘이 잊어버리기 직전의 최적 시점에 복습을 안내합니다.',
    today: '오늘',
    tomorrow: '내일',
    enrolled: '등록됨',
    dueNow: '오늘 복습',
    strong: '장기 정착',
    avgStability: '평균 안정도',
    daysShort: (d) => `${d}일`,
    paceLabels: {
      calibrating: '속도 보정 중',
      reinforcing: '집중 보강',
      steady: '안정적인 속도',
      fast: '빠른 정착',
    },
    paceHints: {
      calibrating: '5회 이상 회상을 마치면 기억 곡선에 맞춰 간격이 자동 조정됩니다.',
      reinforcing: '어려운 표현이 자연스러워질 때까지 간격을 촘촘하게 유지합니다.',
      steady: '기억 유지율이 좋아 간격이 차근차근 넓어지고 있습니다.',
      fast: '수월하게 떠올리고 있어 부담이 쌓이지 않게 간격을 자동으로 넓힙니다.',
    },
    emptyHint: '연습에서 표현을 선택하거나 평가하면 개인 간격 반복 덱에 추가됩니다.',
    openReview: '집중 복습 시작',
    previewTomorrow: '내일 복습 미리보기',
    allClear: '오늘 복습을 마쳤어요',
    minutesEst: (m) => `약 ${m}분`,
  },
};

export interface MemoryForecastCardProps {
  cards: Record<string, FsrsCard>;
  today: string;
  lang: SupportLang;
  lessonFilter?: number;
  compact?: boolean;
  onStartReview?: () => void;
  onPreviewTomorrow?: () => void;
}

function shortWeekdayLabel(dayKey: string, offset: number, lang: SupportLang, copy: typeof MEMORY_FORECAST_COPY.en): string {
  if (offset === 0) return copy.today;
  if (offset === 1) return copy.tomorrow;
  const date = new Date(`${dayKey}T12:00:00`);
  return date.toLocaleDateString(lang, { weekday: 'short' });
}

export const MemoryForecastCard: React.FC<MemoryForecastCardProps> = ({
  cards,
  today,
  lang,
  lessonFilter,
  compact = false,
  onStartReview,
  onPreviewTomorrow,
}) => {
  const copy = MEMORY_FORECAST_COPY[lang] ?? MEMORY_FORECAST_COPY.en;
  const summary = summarizeMemory(cards, today, lessonFilter);
  const forecast = buildMemoryForecast(cards, today, 7, lessonFilter);
  const maxDayCount = Math.max(1, ...forecast.map((d) => d.count));

  return (
    <section
      className={`mfc-card${compact ? ' is-compact' : ''}`}
      aria-label={copy.title}
    >
      <div className="mfc-head">
        <div className="mfc-head-copy">
          <div className="mfc-title-row">
            <h3>{copy.title}</h3>
            <span className={`mfc-pace-pill is-${summary.pace.status}`}>
              {copy.paceLabels[summary.pace.status]}
            </span>
          </div>
          {!compact && <p className="mfc-sub">{copy.subtitle}</p>}
        </div>

        {(onStartReview || onPreviewTomorrow) && summary.enrolledCount > 0 && (
          <div className="mfc-actions">
            {summary.dueTodayCount > 0 && onStartReview ? (
              <button
                type="button"
                className="mfc-btn-primary"
                onClick={onStartReview}
              >
                <span>{copy.openReview}</span>
                <span className="mfc-btn-count">{summary.dueTodayCount}</span>
              </button>
            ) : onPreviewTomorrow ? (
              <button
                type="button"
                className="mfc-btn-secondary"
                onClick={onPreviewTomorrow}
              >
                {copy.previewTomorrow}
              </button>
            ) : null}
          </div>
        )}
      </div>

      {summary.enrolledCount === 0 ? (
        <p className="mfc-empty">{copy.emptyHint}</p>
      ) : (
        <>
          <div className="mfc-stats">
            <div className="mfc-stat">
              <span>{copy.enrolled}</span>
              <strong>{summary.enrolledCount}</strong>
            </div>
            <div className="mfc-stat">
              <span>{copy.dueNow}</span>
              <strong className={summary.dueTodayCount > 0 ? 'is-accent' : undefined}>
                {summary.dueTodayCount}
              </strong>
            </div>
            <div className="mfc-stat">
              <span>{copy.strong}</span>
              <strong>{summary.strongCount}</strong>
            </div>
            <div className="mfc-stat">
              <span>{copy.avgStability}</span>
              <strong>{copy.daysShort(Math.max(1, Math.round(summary.avgStabilityDays)))}</strong>
            </div>
          </div>

          <div className="mfc-bars" role="list" aria-label={copy.title}>
            {forecast.map((day) => {
              const heightPct =
                day.count > 0 ? Math.max(18, Math.round((day.count / maxDayCount) * 100)) : 6;
              return (
                <div
                  key={day.day}
                  role="listitem"
                  className={`mfc-day${day.offsetDays === 0 ? ' is-today' : ''}${
                    day.count > 0 ? ' has-due' : ''
                  }`}
                  title={
                    day.count > 0
                      ? `${shortWeekdayLabel(day.day, day.offsetDays, lang, copy)}: ${day.count} (${copy.minutesEst(day.estimatedMinutes)})`
                      : `${shortWeekdayLabel(day.day, day.offsetDays, lang, copy)}: 0`
                  }
                >
                  <span className="mfc-day-count">{day.count > 0 ? day.count : '·'}</span>
                  <div className="mfc-bar-track" aria-hidden="true">
                    <div className="mfc-bar-fill" style={{ height: `${heightPct}%` }} />
                  </div>
                  <span className="mfc-day-label">
                    {shortWeekdayLabel(day.day, day.offsetDays, lang, copy)}
                  </span>
                </div>
              );
            })}
          </div>

          {!compact && (
            <p className="mfc-pace-note">{copy.paceHints[summary.pace.status]}</p>
          )}
        </>
      )}
    </section>
  );
};
