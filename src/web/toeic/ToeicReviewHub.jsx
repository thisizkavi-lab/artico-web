import { useMemo } from 'react'
import ToeicIcon from './components/ToeicIcons'
import { getAllActiveMistakes, getDueMistakes } from './toeicState'
import { toeicHash } from './toeicNavigation'

export default function ToeicReviewHub({ state, onMarkReviewed, language = 'en' }) {
  const ja = language === 'ja'
  const dueMistakes = useMemo(() => getDueMistakes(state), [state])
  const allMistakes = useMemo(() => getAllActiveMistakes(state), [state])
  const dueIds = useMemo(() => new Set(dueMistakes.map((m) => m.itemId)), [dueMistakes])

  return (
    <div>
      <a href={toeicHash('mocks')} className="back">
        <ToeicIcon name="chevron-left" />
        <span>{ja ? '模擬試験' : 'Mock tests'}</span>
      </a>

      <div className="split late">
        <h1>{ja ? '間違いノート' : 'Review'}</h1>
        <span className="mute sm">
          {ja
            ? `復習対象 ${dueMistakes.length} 問 / 記録 ${allMistakes.length} 問`
            : `${dueMistakes.length} due · ${allMistakes.length} saved`}
        </span>
      </div>

      <p className="late mute">
        {ja
          ? '演習や模擬試験で間違えた問題が 1日・3日・7日・14日 の間隔で復習リストに入ります。'
          : 'Items missed in Practice, the 30-question check, or Mock tests return here on a 1, 3, 7, and 14-day schedule.'}
      </p>

      {allMistakes.length === 0 ? (
        <div className="callout late">
          <h3>{ja ? '記録された間違いはまだありません' : 'Nothing due for review yet'}</h3>
          <p>
            {ja
              ? '演習セットや模擬試験を提出すると、間違えた設問が自動的にここへ追加されます。'
              : 'Submit any Practice set or Mock test and missed items will appear here automatically.'}
          </p>
          <div className="studyFoot">
            <a className="action" href={toeicHash('listening', { mode: 'practice', part: 2 })}>
              <span>{ja ? 'Part 2 を練習する' : 'Practice Part 2'}</span>
              <ToeicIcon name="arrow-right" />
            </a>
          </div>
        </div>
      ) : (
        <div className="late">
          {allMistakes.map((item) => {
            const isDue = dueIds.has(item.itemId)
            const sourceHref =
              item.sourceKind === 'practice' && item.sourceId
                ? toeicHash(item.section, { mode: 'practice', task: item.sourceId })
                : item.remedialLessonId
                  ? toeicHash(item.section, { mode: 'study', lesson: item.remedialLessonId })
                  : toeicHash(item.section, { mode: 'study', part: item.part })

            return (
              <div key={item.itemId} className="ansReview">
                <div className="split">
                  <div className="line">
                    <b>Part {item.part}</b>
                    <span className={isDue ? 'miss' : 'mute sm'}>
                      {isDue ? (ja ? '復習期日' : 'Due now') : `${item.nextDueAt.slice(0, 10)} (${item.intervalDays}d)`}
                    </span>
                    <span className="mute sm">
                      {ja ? `選択 ${item.userChoice || '-'} / 正解 ${item.correctKey}` : `Yours ${item.userChoice || '-'} · Key ${item.correctKey}`}
                    </span>
                  </div>
                  <div className="line">
                    <a href={sourceHref} className="bare">
                      <span>{ja ? '元を開く' : 'Open'}</span>
                    </a>
                    {onMarkReviewed && (
                      <button type="button" className="bare" onClick={() => onMarkReviewed(item)}>
                        <ToeicIcon name="check" />
                        <span>{ja ? '確認済み' : 'Reviewed'}</span>
                      </button>
                    )}
                  </div>
                </div>
                <p lang="en">{item.promptPreview}</p>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
