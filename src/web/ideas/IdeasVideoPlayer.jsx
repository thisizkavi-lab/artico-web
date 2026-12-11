import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import {
  buildYouTubeEmbedUrl,
  buildYouTubeWatchUrl,
  formatTimestamp,
  getIdeasVideo,
} from './videoRegistry'

const ANALYSIS_TABS = [
  {
    id: 'mechanism',
    step: '01',
    en: 'Move & Structure',
    ja: '思考の動きと構造',
  },
  {
    id: 'language',
    step: '02',
    en: 'Expression Craft',
    ja: '言語と表現のクラフト',
  },
  {
    id: 'soundness',
    step: '03',
    en: 'Soundness Audit',
    ja: '妥当性と前提の検証',
  },
  {
    id: 'transfer',
    step: '04',
    en: 'Transfer Drill',
    ja: '自分の言葉への転用',
  },
]

function formatDurationLabel(startSec, endSec, isJa) {
  const durationSec = Math.max(1, Math.floor((Number(endSec) || 0) - (Number(startSec) || 0)))
  const mins = Math.floor(durationSec / 60)
  const secs = durationSec % 60
  if (isJa) {
    return mins > 0 ? `${mins}分${String(secs).padStart(2, '0')}秒` : `${secs}秒`
  }
  return mins > 0 ? `${mins}m ${String(secs).padStart(2, '0')}s` : `${secs}s`
}

function splitWeakAlternative(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    return { draft: '', diagnosis: '' }
  }
  const match = rawText.match(/\s*(Why this fails:|Why this is weaker:)\s*/i)
  if (!match || typeof match.index !== 'number') {
    return { draft: rawText.trim(), diagnosis: '' }
  }
  const draft = rawText.slice(0, match.index).trim()
  const diagnosis = rawText.slice(match.index + match[0].length).trim()
  return { draft, diagnosis }
}

export default function IdeasVideoPlayer({
  video,
  compact = false,
  isWatched = false,
  onMarkWatched,
}) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const tx = (en, ja) => (isJa ? ja : en)

  const resolvedVideo = typeof video === 'string' ? getIdeasVideo(video) : video

  const [reloadKey, setReloadKey] = useState(0)
  const [activeTab, setActiveTab] = useState('mechanism')
  const tabRefs = useRef({})

  useEffect(() => {
    setReloadKey(0)
    setActiveTab('mechanism')
  }, [resolvedVideo?.id])

  const handleTabKeyDown = (event, index) => {
    const count = ANALYSIS_TABS.length
    let nextIndex = null
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % count
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + count) % count
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = count - 1
    } else {
      return
    }
    event.preventDefault()
    const nextTab = ANALYSIS_TABS[nextIndex]
    if (!nextTab) return
    setActiveTab(nextTab.id)
    const nextButton = tabRefs.current[nextTab.id]
    if (nextButton && typeof nextButton.focus === 'function') {
      nextButton.focus()
    }
  }

  if (!resolvedVideo) return null

  const startLabel = formatTimestamp(resolvedVideo.startSec)
  const endLabel = formatTimestamp(resolvedVideo.endSec)
  const durationLabel = formatDurationLabel(resolvedVideo.startSec, resolvedVideo.endSec, isJa)
  const embedUrl = buildYouTubeEmbedUrl(
    resolvedVideo.videoId,
    resolvedVideo.startSec,
    resolvedVideo.endSec,
  )
  const watchUrl = buildYouTubeWatchUrl(resolvedVideo.videoId, resolvedVideo.startSec)

  const isVerbatimVerified =
    !resolvedVideo.summaryOnly &&
    resolvedVideo.verificationStatus === 'verified-oembed-chapters-transcript'

  const verificationLabel = isVerbatimVerified
    ? tx('Transcript + timestamps', 'トランスクリプト・区間検証済み')
    : tx('Chapter summary', 'チャプター要約')

  const excerptLines =
    typeof resolvedVideo.verifiedExcerpt === 'string'
      ? resolvedVideo.verifiedExcerpt.split('\n').filter((line) => line.trim().length > 0)
      : []

  const thoughtSteps = Array.isArray(resolvedVideo.thoughtOrganization)
    ? resolvedVideo.thoughtOrganization
    : []

  const keyStructures = Array.isArray(resolvedVideo.keyLanguageAndStructures)
    ? resolvedVideo.keyLanguageAndStructures
    : []

  const weakParts = splitWeakAlternative(resolvedVideo.lessEffectiveAlternative)

  const tabIdPrefix = `id2-vid-${resolvedVideo.id}`

  const handleReplay = () => {
    setReloadKey((prev) => prev + 1)
  }

  return (
    <article
      className={`id2-video-card${compact ? ' is-compact' : ''}${isWatched ? ' is-studied' : ''}`}
      aria-label={`${resolvedVideo.speaker}: ${resolvedVideo.title}`}
    >
      {/* 1. Clean Metadata Header */}
      <header className="id2-video-header">
        <div className="id2-row-between">
          <div className="id2-meta-line">
            {resolvedVideo.partLabel && (
              <>
                <span className="id2-kicker" lang="en">
                  {resolvedVideo.partLabel}
                </span>
                <span className="id2-meta-dot" aria-hidden="true">·</span>
              </>
            )}
            <span className="id2-mono">
              {startLabel} - {endLabel} ({durationLabel})
            </span>
            <span className="id2-meta-dot" aria-hidden="true">·</span>
            <span>{verificationLabel}</span>
          </div>

          {isWatched && (
            <span className="id2-tag is-sage">
              {tx('Studied', '学習済み')}
            </span>
          )}
        </div>

        <h3 className="id2-video-title" lang="en">
          {resolvedVideo.title}
        </h3>

        <dl className="id2-video-meta-grid">
          <div className="id2-video-meta-item">
            <dt>{tx('Speaker', '話し手')}</dt>
            <dd lang="en">{resolvedVideo.speaker}</dd>
          </div>
          <div className="id2-video-meta-item">
            <dt>{tx('Domain', '専門領域')}</dt>
            <dd lang="en">{resolvedVideo.speakerDomain}</dd>
          </div>
          <div className="id2-video-meta-item">
            <dt>{tx('Source', '番組・出典')}</dt>
            <dd lang="en">{resolvedVideo.sourceShow}</dd>
          </div>
          <div className="id2-video-meta-item">
            <dt>{tx('Accent & Style', '英語の背景・話し方')}</dt>
            <dd lang="en">{resolvedVideo.accentBackground}</dd>
          </div>
        </dl>
      </header>

      {/* 2. Privacy-Enhanced YouTube Embed + Controls */}
      <div className="id2-video-stage">
        <div className="id2-video-frame-wrap">
          <iframe
            key={`${resolvedVideo.id}-${reloadKey}`}
            className="id2-video-iframe"
            src={embedUrl}
            loading="lazy"
            title={`${resolvedVideo.speaker}: ${resolvedVideo.title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>

        <div className="id2-video-controls">
          <div className="id2-video-controls-group">
            <button
              type="button"
              className="id2-video-btn id2-video-btn-primary"
              onClick={handleReplay}
            >
              {tx(
                `Replay (${startLabel} - ${endLabel})`,
                `最初から再生 (${startLabel} - ${endLabel})`,
              )}
            </button>

            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="id2-video-btn"
            >
              {tx('YouTube ↗', 'YouTubeで開く ↗')}
            </a>
          </div>

          {typeof onMarkWatched === 'function' && (
            <button
              type="button"
              className={`id2-video-btn id2-video-btn-toggle${isWatched ? ' is-active' : ''}`}
              aria-pressed={Boolean(isWatched)}
              onClick={() => onMarkWatched(resolvedVideo.id)}
            >
              {isWatched
                ? tx('Studied (Undo)', '学習済み（解除）')
                : tx('Mark as Studied', '学習済みにする')}
            </button>
          )}
        </div>
      </div>

      {/* 3. Verbatim Excerpt (Serif) or Chapter Summary */}
      <div className="id2-video-excerpt-band">
        {!resolvedVideo.summaryOnly ? (
          <div>
            <span className="id2-video-excerpt-label">
              {tx('Transcript Excerpt', 'トランスクリプト抜粋')}
            </span>
            <blockquote className="id2-video-excerpt-quote" lang="en">
              {excerptLines.length > 1
                ? excerptLines.map((line, index) => (
                    <p key={index} className="id2-video-excerpt-line">
                      {line}
                    </p>
                  ))
                : resolvedVideo.verifiedExcerpt}
            </blockquote>
          </div>
        ) : (
          <div>
            <span className="id2-video-excerpt-label">
              {tx('Chapter Summary', 'チャプター要約')}
            </span>
            <p className="id2-video-summary-text" lang="en">
              {resolvedVideo.verifiedExcerpt}
            </p>
          </div>
        )}
      </div>

      {/* 4. Analytical Decoding Tabs */}
      <div className="id2-video-analysis">
        <div
          className="id2-video-tablist"
          role="tablist"
          aria-label={tx('Analytical decoding lenses', '動画分析タブ')}
        >
          {ANALYSIS_TABS.map((tab, index) => {
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el
                }}
                type="button"
                role="tab"
                id={`${tabIdPrefix}-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`${tabIdPrefix}-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                className={`id2-video-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                <span className="id2-video-tab-step" aria-hidden="true">
                  {tab.step}
                </span>
                <span>{tx(tab.en, tab.ja)}</span>
              </button>
            )
          })}
        </div>

        {/* Tab 1: Move & Structure */}
        {activeTab === 'mechanism' && (
          <div
            role="tabpanel"
            id={`${tabIdPrefix}-panel-mechanism`}
            aria-labelledby={`${tabIdPrefix}-tab-mechanism`}
            className="id2-video-tabpanel"
          >
            <div className="id2-video-panel-block">
              <h4 className="id2-video-subhead">
                {tx('What the Speaker Communicates', '話し手が伝えている核心')}
              </h4>
              <p className="id2-video-prose" lang="en">
                {resolvedVideo.whatSpeakerCommunicates}
              </p>
            </div>

            <div className="id2-video-panel-block">
              <h4 className="id2-video-subhead">
                {tx('Core Intellectual Move', '核となる思考のムーブ')}
              </h4>
              <p className="id2-video-prose" lang="en">
                {resolvedVideo.intellectualMove}
              </p>
            </div>

            {thoughtSteps.length > 0 && (
              <div className="id2-video-panel-block">
                <h4 className="id2-video-subhead">
                  {tx('How the Thought Is Organized', '思考の組み立て手順')}
                </h4>
                <ol className="id2-video-steps">
                  {thoughtSteps.map((step, index) => (
                    <li key={index} className="id2-video-step-item" lang="en">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {resolvedVideo.lessonMapping && (
              <p className="id2-video-mapping-note">
                <strong>{tx('Curriculum link:', '対応レッスン:')}</strong>{' '}
                <span lang="en">{resolvedVideo.lessonMapping}</span>
              </p>
            )}
          </div>
        )}

        {/* Tab 2: Expression Craft */}
        {activeTab === 'language' && (
          <div
            role="tabpanel"
            id={`${tabIdPrefix}-panel-language`}
            aria-labelledby={`${tabIdPrefix}-tab-language`}
            className="id2-video-tabpanel"
          >
            <div className="id2-video-compare-grid">
              <div className="id2-video-compare-col">
                <h4 className="id2-video-subhead">
                  {tx('Why This Expression Works', 'なぜこの表現が機能するのか')}
                </h4>
                <p className="id2-video-prose" lang="en">
                  {resolvedVideo.whyExpressionWorks}
                </p>
              </div>

              <div className="id2-video-compare-col is-weak">
                <h4 className="id2-video-subhead">
                  {tx('Less Effective Alternative', '効果が弱い言い換え例')}
                </h4>
                <p className="id2-video-weak-draft" lang="en">
                  {weakParts.draft}
                </p>
                {weakParts.diagnosis && (
                  <p className="id2-video-weak-diagnosis">
                    <strong>{tx('Why it weakens:', '弱くなる理由:')}</strong>{' '}
                    <span lang="en">{weakParts.diagnosis}</span>
                  </p>
                )}
              </div>
            </div>

            {keyStructures.length > 0 && (
              <div className="id2-video-panel-block">
                <h4 className="id2-video-subhead">
                  {tx('Key Language & Discourse Structures', '注目すべき表現と談話構造')}
                </h4>
                <ul className="id2-video-structures">
                  {keyStructures.map((item, index) => (
                    <li key={index} className="id2-video-structure-item" lang="en">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Critical Soundness Audit (No Duplicate Neutrality Banner) */}
        {activeTab === 'soundness' && (
          <div
            role="tabpanel"
            id={`${tabIdPrefix}-panel-soundness`}
            aria-labelledby={`${tabIdPrefix}-tab-soundness`}
            className="id2-video-tabpanel"
          >
            <div className="id2-video-panel-block">
              <h4 className="id2-video-subhead">
                {tx('Soundness Evaluation & Boundary Limits', '妥当性の検証と適用限界')}
              </h4>
              <p className="id2-video-prose" lang="en">
                {resolvedVideo.criticalSoundnessEvaluation}
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Independent Transfer Drill */}
        {activeTab === 'transfer' && (
          <div
            role="tabpanel"
            id={`${tabIdPrefix}-panel-transfer`}
            aria-labelledby={`${tabIdPrefix}-tab-transfer`}
            className="id2-video-tabpanel"
          >
            <div className="id2-video-panel-block">
              <h4 className="id2-video-subhead">
                {tx('Apply the Move to Your Own Thinking', '自分のテーマに転用する')}
              </h4>
              <p className="id2-video-prose" lang="en">
                {resolvedVideo.transferExercise}
              </p>
            </div>

            <div className="id2-video-transfer-actions">
              <a
                href="#/application/ideas/speak"
                className="id2-video-btn id2-video-btn-primary"
              >
                {tx('Practice Aloud in Spoken Studio →', '即興発話スタジオで練習 →')}
              </a>
              <a
                href="#/application/ideas/lab"
                className="id2-video-btn"
              >
                {tx('Develop in Ideas Lab →', 'アイデア・ラボで展開 →')}
              </a>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
