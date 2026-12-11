import { useEffect, useState } from 'react'
import { useLanguage } from '../Language'
import {
  VIDEO_ROLE_LABELS,
  buildYouTubeEmbedUrl,
  buildYouTubeWatchUrl,
  formatTimestamp,
  getVideoSegment,
} from './videoRegistry.js'

export default function YouTubeSegmentPlayer({ segmentId, segment: directSegment }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const seg = directSegment || getVideoSegment(segmentId)

  const [loaded, setLoaded] = useState(false)
  const [replayNonce, setReplayNonce] = useState(0)
  const [activeWindow, setActiveWindow] = useState('primary')
  const [showAnalysis, setShowAnalysis] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setReplayNonce(0)
    setActiveWindow('primary')
    setShowAnalysis(false)
  }, [seg?.id])

  if (!seg) return null

  const roleMeta = VIDEO_ROLE_LABELS[seg.role] || VIDEO_ROLE_LABELS.principle
  const usingCompanion = activeWindow === 'companion' && Number.isFinite(seg.companionStartSec)
  const startSec = usingCompanion ? seg.companionStartSec : seg.startSec
  const endSec = usingCompanion ? seg.companionEndSec : seg.endSec
  const durationSec = Math.max(1, endSec - startSec)
  const embedSrc = buildYouTubeEmbedUrl(seg, {
    startSec,
    endSec,
    autoplay: loaded && replayNonce > 0,
  })
  const watchHref = buildYouTubeWatchUrl(seg, startSec)
  const thumbUrl = `https://i.ytimg.com/vi/${seg.videoId}/hqdefault.jpg`

  const handlePlayOrReplay = (windowChoice = activeWindow) => {
    setActiveWindow(windowChoice)
    setLoaded(true)
    setReplayNonce((n) => n + 1)
  }

  return (
    <article className="pr2-video-card" aria-label={`Video demonstration: ${seg.title}`}>
      <div className="pr2-video-head">
        <div className="pr2-meta-inline" style={{ marginBottom: '0.28rem' }}>
          <strong style={{ color: 'var(--p-brand)' }}>
            {isJa ? roleMeta.ja : roleMeta.en}
          </strong>
          <span aria-hidden="true">·</span>
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>
            {formatTimestamp(startSec)} - {formatTimestamp(endSec)} ({durationSec}s)
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {seg.captionStatus === 'manual-en'
              ? isJa ? '英語字幕 (CC)' : 'English CC'
              : isJa ? '英語自動字幕' : 'Auto EN CC'}
          </span>
        </div>
        <h3 style={{ margin: '0 0 0.18rem', fontSize: '1.03rem', fontWeight: 700, color: 'var(--p-heading)' }}>
          {seg.title}
        </h3>
        <div style={{ fontSize: '0.82rem', color: 'var(--p-muted)' }}>
          <strong style={{ color: 'var(--p-ink-soft)', fontWeight: 600 }}>{seg.speaker}</strong> · {seg.source}
        </div>
      </div>

      <div className="pr2-video-body">
        <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.58, color: 'var(--p-body)' }}>
          <strong style={{ color: 'var(--p-heading)' }}>
            {isJa ? '視聴前の着眼点: ' : 'Before watching: '}
          </strong>
          {isJa && seg.jaBeforeWatching ? seg.jaBeforeWatching : seg.beforeWatching}
        </p>

        <div className="pr2-video-frame-wrap">
          {!loaded ? (
            <div className="pr2-video-poster">
              <img
                src={thumbUrl}
                alt={`Preview frame for ${seg.title}`}
                className="pr2-video-poster-bg"
                loading="lazy"
              />
              <div className="pr2-video-poster-inner">
                <span style={{ fontSize: '0.78rem', fontWeight: 650, opacity: 0.9, letterSpacing: '0.03em' }}>
                  {formatTimestamp(startSec)} - {formatTimestamp(endSec)}
                </span>
                <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.5 }}>
                  {isJa && seg.jaTeachingObjective ? seg.jaTeachingObjective : seg.teachingObjective}
                </p>
                <button
                  type="button"
                  className="pr2-btn pr2-btn-primary"
                  onClick={() => handlePlayOrReplay('primary')}
                >
                  {isJa
                    ? `▶ 区間を再生 (${formatTimestamp(startSec)} - ${formatTimestamp(endSec)})`
                    : `▶ Play Segment (${formatTimestamp(startSec)} - ${formatTimestamp(endSec)})`}
                </button>
              </div>
            </div>
          ) : (
            <iframe
              key={`${seg.id}-${activeWindow}-${replayNonce}`}
              src={embedSrc}
              title={`${seg.title} (${formatTimestamp(startSec)} to ${formatTimestamp(endSec)})`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </div>

        <div className="pr2-video-controls">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem' }}>
            <button
              type="button"
              className="pr2-btn pr2-btn-sm pr2-btn-primary"
              onClick={() => handlePlayOrReplay('primary')}
            >
              {loaded && activeWindow === 'primary'
                ? isJa ? `↺ 最初から再生 (${formatTimestamp(seg.startSec)})` : `↺ Replay (${formatTimestamp(seg.startSec)}-${formatTimestamp(seg.endSec)})`
                : isJa ? `▶ 本編区間 (${formatTimestamp(seg.startSec)}-${formatTimestamp(seg.endSec)})` : `▶ Play (${formatTimestamp(seg.startSec)}-${formatTimestamp(seg.endSec)})`}
            </button>
            {Number.isFinite(seg.companionStartSec) && (
              <button
                type="button"
                className={`pr2-btn pr2-btn-sm ${activeWindow === 'companion' && loaded ? 'pr2-btn-soft' : ''}`}
                onClick={() => handlePlayOrReplay('companion')}
              >
                {seg.companionLabel || `Companion (${formatTimestamp(seg.companionStartSec)}-${formatTimestamp(seg.companionEndSec)})`}
              </button>
            )}
            <button
              type="button"
              className={`pr2-btn pr2-btn-sm ${showAnalysis ? 'pr2-btn-soft' : ''}`}
              aria-expanded={showAnalysis}
              onClick={() => setShowAnalysis((v) => !v)}
            >
              {showAnalysis
                ? isJa ? '解説を閉じる' : 'Hide Takeaway'
                : isJa ? '視聴後の分析を見る' : 'After-Watching Takeaway'}
            </button>
          </div>
          <a
            href={watchHref}
            target="_blank"
            rel="noopener noreferrer"
            className="pr2-btn pr2-btn-sm"
          >
            YouTube ↗
          </a>
        </div>

        {showAnalysis && (
          <div style={{ paddingTop: '0.85rem', borderTop: '1px solid var(--p-hairline)', display: 'grid', gap: '0.5rem' }}>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--p-body)' }}>
              <strong style={{ color: 'var(--p-heading)' }}>
                {isJa ? '何が機能したか: ' : 'What worked: '}
              </strong>
              {isJa && seg.jaAfterWatching ? seg.jaAfterWatching : seg.afterWatching}
            </p>
            {seg.reproduceTip && (
              <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--p-brand-deep)' }}>
                <strong>{isJa ? '自分の発表への応用: ' : 'How to apply it: '}</strong>
                {seg.reproduceTip}
              </p>
            )}
            {seg.verifiedExcerpt && (
              <blockquote
                style={{
                  margin: 0,
                  padding: '0.5rem 0.85rem',
                  borderLeft: '3px solid var(--p-brand)',
                  background: 'var(--p-canvas)',
                  borderRadius: '0 8px 8px 0',
                  fontSize: '0.84rem',
                  color: 'var(--p-ink-soft)',
                  fontStyle: 'italic',
                }}
              >
                "{seg.verifiedExcerpt}"
              </blockquote>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
