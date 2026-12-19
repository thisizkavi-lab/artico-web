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
    today: string;
    tomorrow: string;
    tomorrowInline: string;
    paceLabels: Record<FsrsPaceProfile['status'], string>;
    dueLine: (due: number, total: number) => string;
    clearUpcomingLine: (count: number, dayLabel: string) => string;
    clearWeekLine: (total: number) => string;
    emptyHint: string;
    openReview: string;
    previewNext: string;
    minutesEst: (m: number) => string;
  }
> = {
  en: {
    title: 'Memory review',
    today: 'Today',
    tomorrow: 'Tmrw',
    tomorrowInline: 'tomorrow',
    paceLabels: {
      calibrating: 'Calibrating',
      reinforcing: 'Reinforcing',
      steady: 'Steady',
      fast: 'Fast',
    },
    dueLine: (due, total) => `${due} due today · ${total} saved`,
    clearUpcomingLine: (count, dayLabel) => `All clear today · ${count} returning ${dayLabel}`,
    clearWeekLine: (total) => `All clear this week · ${total} saved`,
    emptyHint: 'Rate phrases in Practice to schedule effortless reviews.',
    openReview: 'Review now',
    previewNext: 'Preview',
    minutesEst: (m) => `~${m} min`,
  },
  ja: {
    title: '記憶レビュー',
    today: '今日',
    tomorrow: '明日',
    tomorrowInline: '明日',
    paceLabels: {
      calibrating: 'ペース調整中',
      reinforcing: 'じっくり定着',
      steady: '安定したペース',
      fast: 'ハイペース定着',
    },
    dueLine: (due, total) => `今日 ${due}件 · 登録 ${total}表現`,
    clearUpcomingLine: (count, dayLabel) => `今日は完了 · ${dayLabel} ${count}件`,
    clearWeekLine: (total) => `今週は完了 · 登録 ${total}表現`,
    emptyHint: '練習で表現を評価すると、忘れかける前に復習が届きます。',
    openReview: '復習する',
    previewNext: 'プレビュー',
    minutesEst: (m) => `約${m}分`,
  },
  ne: {
    title: 'स्मरण रिभ्यु',
    today: 'आज',
    tomorrow: 'भोलि',
    tomorrowInline: 'भोलि',
    paceLabels: {
      calibrating: 'गति मापन',
      reinforcing: 'थप अभ्यास',
      steady: 'स्थिर गति',
      fast: 'छिटो गति',
    },
    dueLine: (due, total) => `आज ${due} बाँकी · कुल ${total}`,
    clearUpcomingLine: (count, dayLabel) => `आज पूरा छ · ${dayLabel} ${count} आउँदै`,
    clearWeekLine: (total) => `यो हप्ता पूरा छ · कुल ${total}`,
    emptyHint: 'अभ्यासमा वाक्यांश मूल्याङ्कन गरेपछि रिभ्यु तालिका बन्छ।',
    openReview: 'रिभ्यु सुरु',
    previewNext: 'पूर्वावलोकन',
    minutesEst: (m) => `करिब ${m} मिनेट`,
  },
  zh: {
    title: '记忆复习',
    today: '今天',
    tomorrow: '明天',
    tomorrowInline: '明天',
    paceLabels: {
      calibrating: '校准中',
      reinforcing: '巩固中',
      steady: '稳定节奏',
      fast: '高效节奏',
    },
    dueLine: (due, total) => `今日待复习 ${due} 条 · 共 ${total} 条`,
    clearUpcomingLine: (count, dayLabel) => `今日已完成 · ${dayLabel}待复习 ${count} 条`,
    clearWeekLine: (total) => `本周已完成 · 共 ${total} 条`,
    emptyHint: '在练习中评价表达后，系统会在遗忘前自动安排复习。',
    openReview: '开始复习',
    previewNext: '预览',
    minutesEst: (m) => `约 ${m} 分钟`,
  },
  ko: {
    title: '기억 복습',
    today: '오늘',
    tomorrow: '내일',
    tomorrowInline: '내일',
    paceLabels: {
      calibrating: '보정 중',
      reinforcing: '집중 보강',
      steady: '안정적',
      fast: '빠른 정착',
    },
    dueLine: (due, total) => `오늘 ${due}개 복습 · 전체 ${total}개`,
    clearUpcomingLine: (count, dayLabel) => `오늘 완료 · ${dayLabel} ${count}개 예정`,
    clearWeekLine: (total) => `이번 주 완료 · 전체 ${total}개`,
    emptyHint: '연습에서 표현을 평가하면 잊기 전에 맞춰 복습이 예약됩니다.',
    openReview: '복습 시작',
    previewNext: '미리보기',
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

function shortWeekdayLabel(
  dayKey: string,
  offset: number,
  lang: SupportLang,
  copy: typeof MEMORY_FORECAST_COPY.en
): string {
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

  const nextUpcoming = forecast.find((d) => d.offsetDays > 0 && d.count > 0);
  const statusText = (() => {
    if (summary.enrolledCount === 0) return copy.emptyHint;
    if (summary.dueTodayCount > 0) return copy.dueLine(summary.dueTodayCount, summary.enrolledCount);
    if (nextUpcoming) {
      const nextLabel =
        nextUpcoming.offsetDays === 1
          ? copy.tomorrowInline
          : shortWeekdayLabel(nextUpcoming.day, nextUpcoming.offsetDays, lang, copy);
      return copy.clearUpcomingLine(nextUpcoming.count, nextLabel);
    }
    return copy.clearWeekLine(summary.enrolledCount);
  })();

  return (
    <section
      className={`mfc-card${compact ? ' is-compact' : ''}`}
      aria-label={copy.title}
    >
      <div className="mfc-head">
        <div className="mfc-head-copy">
          <h3>{copy.title}</h3>
          <p className="mfc-status">{statusText}</p>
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
                <span>{copy.previewNext}</span>
                <svg className="mfc-btn-arrow" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3.5 8h9m-3.5-3.5L12.5 8 9 11.5" />
                </svg>
              </button>
            ) : null}
          </div>
        )}
      </div>

      {summary.enrolledCount > 0 && (
        <div className="mfc-bars" role="list" aria-label={copy.title}>
          {forecast.map((day) => {
            const label = shortWeekdayLabel(day.day, day.offsetDays, lang, copy);
            const barPx = day.count > 0 ? Math.max(14, Math.round((day.count / maxDayCount) * 50)) : 7;
            return (
              <div
                key={day.day}
                role="listitem"
                className={`mfc-day${day.offsetDays === 0 ? ' is-today' : ''}${
                  day.count > 0 ? ' has-due' : ''
                }`}
                title={
                  day.count > 0
                    ? `${label}: ${day.count} (${copy.minutesEst(day.estimatedMinutes)})`
                    : `${label}: 0`
                }
              >
                <span className="mfc-day-count" aria-hidden={day.count === 0 || undefined}>
                  {day.count > 0 ? day.count : ''}
                </span>
                <div className="mfc-stem-slot" aria-hidden="true">
                  <span
                    className={`mfc-stem${day.count > 0 ? ' is-active' : ''}`}
                    style={day.count > 0 ? { height: `${barPx}px` } : undefined}
                  />
                </div>
                <span className="mfc-day-label">{label}</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
