import { useEffect, useId, useState } from 'react'
import { useLanguage } from '../Language.jsx'
import {
  buildYouTubeEmbedUrl,
  buildYouTubeWatchUrl,
  formatTimestamp,
  getWritingVideo,
} from './verifiedSources.js'

function formatDurationLabel(seconds, isJa) {
  const safe = Math.max(1, Math.round(Number(seconds) || 0))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  if (mins <= 0) return isJa ? `${secs}秒` : `${secs}s`
  if (secs === 0) return isJa ? `${mins}分` : `${mins}m`
  return isJa ? `${mins}分${String(secs).padStart(2, '0')}秒` : `${mins}m ${String(secs).padStart(2, '0')}s`
}

export default function WritingVideoPlayer({
  id,
  videoId,
  segmentId,
  video: directVideo,
  segment: directSegment,
  startSec: startOverride,
  endSec: endOverride,
  isJa: isJaProp,
}) {
  const { language } = useLanguage()
  const isJa = typeof isJaProp === 'boolean' ? isJaProp : language === 'ja'
  const afterPanelId = useId()

  const lookupKey = segmentId || id || videoId
  const seg = directVideo || directSegment || (lookupKey ? getWritingVideo(lookupKey) : null)

  const baseStart = Number.isFinite(Number(startOverride))
    ? Math.max(0, Math.floor(Number(startOverride)))
    : Number.isFinite(Number(seg?.startSec))
      ? Math.max(0, Math.floor(Number(seg.startSec)))
      : 0

  const baseEnd = Number.isFinite(Number(endOverride))
    ? Math.max(baseStart + 1, Math.floor(Number(endOverride)))
    : Number.isFinite(Number(seg?.endSec))
      ? Math.max(baseStart + 1, Math.floor(Number(seg.endSec)))
      : Number.isFinite(Number(seg?.totalDurationSec))
        ? Math.max(baseStart + 1, Math.floor(Number(seg.totalDurationSec)))
        : baseStart + 180

  const [loaded, setLoaded] = useState(false)
  const [replayNonce, setReplayNonce] = useState(0)
  const [activeStart, setActiveStart] = useState(baseStart)
  const [activeEnd, setActiveEnd] = useState(baseEnd)
  const [showAfter, setShowAfter] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setReplayNonce(0)
    setActiveStart(baseStart)
    setActiveEnd(baseEnd)
    setShowAfter(false)
  }, [seg?.id, seg?.videoId, baseStart, baseEnd])

  if (!seg || !seg.videoId) return null

  const rangeText = `${formatTimestamp(baseStart)} - ${formatTimestamp(baseEnd)}`
  const activeRangeText = `${formatTimestamp(activeStart)} - ${formatTimestamp(activeEnd)}`
  const durationSec = Math.max(1, baseEnd - baseStart)
  const embedSrc = buildYouTubeEmbedUrl(seg, {
    startSec: activeStart,
    endSec: activeEnd,
    autoplay: loaded && replayNonce > 0,
  })
  const watchHref = buildYouTubeWatchUrl(seg, activeStart)
  const thumbUrl = `https://i.ytimg.com/vi/${seg.videoId}/hqdefault.jpg`

  const purposeText = isJa ? seg.jaTeachingPurpose || seg.teachingPurpose : seg.teachingPurpose
  const beforeText = isJa ? seg.jaBeforeWatching || seg.beforeWatching : seg.beforeWatching
  const afterText = isJa ? seg.jaAfterWatching || seg.afterWatching : seg.afterWatching
  const chapters = Array.isArray(seg.verifiedChapters) ? seg.verifiedChapters : []

  const handleLoadOrReplay = () => {
    setActiveStart(baseStart)
    setActiveEnd(baseEnd)
    setLoaded(true)
    setReplayNonce((n) => n + 1)
  }

  const handleChapterJump = (chapterSec) => {
    const nextStart = Math.max(0, Math.floor(Number(chapterSec) || 0))
    const nextEnd =
      Number.isFinite(Number(seg.totalDurationSec)) && seg.totalDurationSec > nextStart
        ? seg.totalDurationSec
        : undefined
    setActiveStart(nextStart)
    setActiveEnd(nextEnd)
    setLoaded(true)
    setReplayNonce((n) => n + 1)
  }

  return (
    <article
      className="wr2-video-card"
      aria-label={isJa ? `講義動画: ${seg.title}` : `Craft talk: ${seg.title}`}
    >
      <div className="wr2-video-head">
        <span className="wr2-kicker">
          {isJa ? '作家・講師クラフト講義' : 'Craft lecture'}
        </span>
        <h3 className="wr2-video-title" lang="en">
          {seg.title}
        </h3>
        <p className="wr2-video-meta">
          <strong>{seg.speaker}</strong>
          <span aria-hidden="true"> · </span>
          <span>{seg.channel}</span>
          <span aria-hidden="true"> · </span>
          <span className="wr2-mono">
            {rangeText} ({formatDurationLabel(durationSec, isJa)})
          </span>
        </p>
      </div>

      <div className="wr2-video-body">
        {beforeText && (
          <p className="wr2-video-note">
            <strong>{isJa ? '視聴のポイント: ' : 'What to notice: '}</strong>
            {beforeText}
          </p>
        )}

        <div className="wr2-video-frame-wrap">
          {!loaded ? (
            <div className="wr2-video-poster">
              <img
                src={thumbUrl}
                alt={isJa ? `${seg.title} のサムネイル` : `Preview frame for ${seg.title}`}
                className="wr2-video-poster-img"
                loading="lazy"
              />
              <div className="wr2-video-poster-overlay">
                {purposeText && <p className="wr2-video-poster-purpose">{purposeText}</p>}
                <button
                  type="button"
                  className="wr2-btn wr2-btn-primary"
                  onClick={handleLoadOrReplay}
                >
                  {isJa
                    ? `再生する (${rangeText})`
                    : `Play segment (${rangeText})`}
                </button>
              </div>
            </div>
          ) : (
            <iframe
              key={`${seg.id}-${activeStart}-${replayNonce}`}
              src={embedSrc}
              title={`${seg.title} (${activeRangeText})`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </div>

        <div className="wr2-video-controls">
          <div className="wr2-btn-group">
            <button
              type="button"
              className="wr2-btn wr2-btn-sm wr2-btn-primary"
              onClick={handleLoadOrReplay}
            >
              {loaded
                ? isJa
                  ? `最初から再生 (${rangeText})`
                  : `Replay (${rangeText})`
                : isJa
                  ? `再生 (${rangeText})`
                  : `Play (${rangeText})`}
            </button>

            {afterText && (
              <button
                type="button"
                className="wr2-btn wr2-btn-sm"
                aria-expanded={showAfter}
                aria-controls={afterPanelId}
                onClick={() => setShowAfter((prev) => !prev)}
              >
                {showAfter
                  ? isJa
                    ? '視聴後の課題を閉じる'
                    : 'Hide reflection'
                  : isJa
                    ? '視聴後の課題'
                    : 'After watching'}
              </button>
            )}
          </div>

          <a
            href={watchHref}
            target="_blank"
            rel="noopener noreferrer"
            className="wr2-text-link"
          >
            {isJa ? 'YouTubeで開く ↗' : 'Watch on YouTube ↗'}
          </a>
        </div>

        {showAfter && afterText && (
          <div id={afterPanelId} className="wr2-video-after">
            <p className="wr2-video-note">
              <strong>{isJa ? '実践タスク: ' : 'Application: '}</strong>
              {afterText}
            </p>

            {chapters.length > 0 && (
              <div>
                <span className="wr2-field-label">
                  {isJa ? 'チャプター:' : 'Chapters:'}
                </span>
                <div className="wr2-chapter-list">
                  {chapters.map((ch) => (
                    <button
                      key={`${ch.sec}-${ch.label}`}
                      type="button"
                      className={`wr2-chapter-btn${loaded && activeStart === ch.sec ? ' is-active' : ''}`}
                      onClick={() => handleChapterJump(ch.sec)}
                    >
                      <span className="wr2-mono">{formatTimestamp(ch.sec)}</span>
                      <span>{ch.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
