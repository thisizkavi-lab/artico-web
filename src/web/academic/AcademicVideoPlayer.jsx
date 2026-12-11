import { useEffect, useId, useState } from 'react'
import { useLanguage } from '../Language'
import {
  buildYouTubeEmbedUrl,
  buildYouTubeWatchUrl,
  formatTimestamp,
  getAcademicVideo,
} from './sourceRegistry.js'

function normalizeArrows(str) {
  if (typeof str !== 'string') return str
  return str
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
}

function formatDurationLabel(seconds) {
  const safe = Math.max(1, Math.round(Number(seconds) || 0))
  const mins = Math.floor(safe / 60)
  const secs = safe % 60
  if (mins <= 0) return `${secs}s`
  return `${mins}m ${String(secs).padStart(2, '0')}s`
}

function safeTimestamp(sec) {
  if (typeof formatTimestamp === 'function') {
    return formatTimestamp(sec)
  }
  const safe = Math.max(0, Math.floor(Number(sec) || 0))
  const m = Math.floor(safe / 60)
  const s = safe % 60
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

function resolveEmbedUrl(seg, startSec, endSec, autoplay) {
  if (typeof buildYouTubeEmbedUrl === 'function') {
    const built = buildYouTubeEmbedUrl(seg, { startSec, endSec, autoplay })
    if (built) {
      try {
        const parsed = new URL(built)
        if (!parsed.searchParams.has('cc_load_policy')) {
          parsed.searchParams.set('cc_load_policy', '1')
        }
        if (autoplay && !parsed.searchParams.has('autoplay')) {
          parsed.searchParams.set('autoplay', '1')
        }
        return parsed.toString()
      } catch {
        return built
      }
    }
  }
  const params = new URLSearchParams({
    start: String(Math.max(0, Math.floor(startSec || 0))),
    end: String(Math.max(1, Math.floor(endSec || 0))),
    cc_load_policy: '1',
    rel: '0',
    modestbranding: '1',
  })
  if (autoplay) params.set('autoplay', '1')
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(seg.videoId)}?${params.toString()}`
}

function resolveWatchUrl(seg, startSec) {
  if (typeof buildYouTubeWatchUrl === 'function') {
    const built = buildYouTubeWatchUrl(seg, startSec)
    if (built) return built
  }
  if (seg.url) return seg.url
  const t = Math.max(0, Math.floor(startSec || 0))
  return `https://www.youtube.com/watch?v=${encodeURIComponent(seg.videoId)}${t > 0 ? `&t=${t}s` : ''}`
}

export default function AcademicVideoPlayer({
  videoId,
  segmentId,
  video: directVideo,
  segment: directSegment,
  isJa: isJaProp,
}) {
  const { language } = useLanguage()
  const isJa = typeof isJaProp === 'boolean' ? isJaProp : language === 'ja'
  const afterPanelId = useId()

  const lookupKey = segmentId || videoId
  const seg = directVideo || directSegment || (lookupKey ? getAcademicVideo?.(lookupKey) : null)

  const [loaded, setLoaded] = useState(false)
  const [replayNonce, setReplayNonce] = useState(0)
  const [showAfter, setShowAfter] = useState(false)

  useEffect(() => {
    setLoaded(false)
    setReplayNonce(0)
    setShowAfter(false)
  }, [seg?.id, seg?.videoId])

  if (!seg || !seg.videoId) return null

  const startSec = Number.isFinite(Number(seg.startSec)) ? Number(seg.startSec) : 0
  const endSec = Number.isFinite(Number(seg.endSec)) ? Number(seg.endSec) : startSec + 180
  const durationSec = Math.max(1, endSec - startSec)
  const rangeText = `${safeTimestamp(startSec)} - ${safeTimestamp(endSec)}`
  const embedSrc = resolveEmbedUrl(seg, startSec, endSec, loaded && replayNonce > 0)
  const watchHref = resolveWatchUrl(seg, startSec)
  const thumbUrl = `https://i.ytimg.com/vi/${seg.videoId}/hqdefault.jpg`
  const channelName = seg.channel || seg.source || 'University Lecture'
  const purposeText = isJa
    ? seg.jaTeachingPurpose || seg.jaTeachingObjective || seg.teachingPurpose || seg.teachingObjective
    : seg.teachingPurpose || seg.teachingObjective
  const beforeText = isJa
    ? seg.jaBeforeWatching || seg.beforeWatching
    : seg.beforeWatching
  const afterText = isJa
    ? seg.jaAfterWatching || seg.afterWatching
    : seg.afterWatching

  const handleLoadOrReplay = () => {
    setLoaded(true)
    setReplayNonce((n) => n + 1)
  }

  return (
    <article
      className="aw2-video-card"
      aria-label={isJa ? `講義動画: ${seg.title}` : `Lecture segment: ${seg.title}`}
    >
      <div className="aw2-video-head">
        <div className="aw2-video-meta">
          <span>
            <strong>{seg.speaker}</strong> · {channelName} · <span className="aw2-mono">{rangeText}</span> ({formatDurationLabel(durationSec)}) · CC
          </span>
          {seg.courseMapping && <span>{seg.courseMapping}</span>}
        </div>
        <h4 className="aw2-video-title">{seg.title}</h4>
      </div>

      <div className="aw2-video-body">
        {beforeText && (
          <div className="aw2-callout aw2-callout-blue">
            <strong className="aw2-callout-title">
              {isJa ? '視聴前の着眼点' : 'Before Watching'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.6 }}>{normalizeArrows(beforeText)}</p>
          </div>
        )}

        <div className="aw2-video-frame-wrap">
          {!loaded ? (
            <div className="aw2-video-poster">
              <img
                src={thumbUrl}
                alt={isJa ? `${seg.title} のプレビュー画像` : `Preview frame for ${seg.title}`}
                className="aw2-video-poster-bg"
                loading="lazy"
              />
              <div className="aw2-video-poster-inner">
                {purposeText && <p>{normalizeArrows(purposeText)}</p>}
                <button
                  type="button"
                  className="aw2-btn aw2-btn-primary"
                  onClick={handleLoadOrReplay}
                >
                  {isJa
                    ? `▶ 区間を再生 (${rangeText})`
                    : `▶ Play Segment (${rangeText})`}
                </button>
              </div>
            </div>
          ) : (
            <iframe
              key={`${seg.id || seg.videoId}-${replayNonce}`}
              src={embedSrc}
              title={`${seg.title} (${rangeText})`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          )}
        </div>

        <div className="aw2-video-controls">
          <div className="aw2-flex-row" style={{ gap: '0.45rem' }}>
            <button
              type="button"
              className="aw2-btn aw2-btn-sm aw2-btn-primary"
              onClick={handleLoadOrReplay}
            >
              {loaded
                ? isJa
                  ? `↺ 区間を最初から再生 (${safeTimestamp(startSec)})`
                  : `↺ Replay Segment (${rangeText})`
                : isJa
                  ? `▶ 講義区間を再生 (${rangeText})`
                  : `▶ Play Segment (${rangeText})`}
            </button>

            {afterText && (
              <button
                type="button"
                className="aw2-btn aw2-btn-sm"
                aria-expanded={showAfter}
                aria-controls={afterPanelId}
                onClick={() => setShowAfter((prev) => !prev)}
              >
                {showAfter
                  ? isJa
                    ? '視聴後タスクを閉じる'
                    : 'Hide follow-up task'
                  : isJa
                    ? '視聴後のライティング応用'
                    : 'After-watching task'}
              </button>
            )}
          </div>

          <a
            href={watchHref}
            target="_blank"
            rel="noopener noreferrer"
            className="aw2-btn aw2-btn-sm"
          >
            {isJa ? 'YouTubeで開く ↗' : 'YouTube ↗'}
          </a>
        </div>

        {showAfter && afterText && (
          <div id={afterPanelId} className="aw2-callout aw2-callout-sage">
            <strong className="aw2-callout-title">
              {isJa ? '視聴後のテキスト応用タスク' : 'After Watching: Writing Application'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: 1.62 }}>{normalizeArrows(afterText)}</p>
            {(seg.verifiedChapters || seg.verifiedChaptersInSegment) && (
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.81rem', color: 'var(--aw2-muted)' }}>
                <strong>{isJa ? 'チャプター:' : 'Chapters:'}</strong>{' '}
                {Array.isArray(seg.verifiedChapters || seg.verifiedChaptersInSegment)
                  ? (seg.verifiedChapters || seg.verifiedChaptersInSegment)
                      .map((c) => (typeof c === 'string' ? c : c?.title || c?.label || ''))
                      .filter(Boolean)
                      .join(' · ')
                  : seg.verifiedChapters || seg.verifiedChaptersInSegment}
              </p>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
