import React, { useEffect, useId, useRef, useState } from 'react'
import { useFoundationLanguage } from './useFoundationLanguage'

const media = `${import.meta.env.BASE_URL}assets/alphabet/`

export function AlphabetSongPlayer({ fallback }) {
  const { language } = useFoundationLanguage()
  const videoRef = useRef(null)
  const titleId = useId()
  const detailId = useId()
  const [failed, setFailed] = useState(false)
  const japanese = language === 'ja'

  useEffect(() => {
    const video = videoRef.current
    if (failed || !video) return
    const floating = () =>
      document.fullscreenElement ||
      document.pictureInPictureElement === video ||
      video.webkitDisplayingFullscreen ||
      video.webkitPresentationMode === 'picture-in-picture'
    const pause = () => {
      if (!video.paused && !floating()) video.pause()
    }
    const observer = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver(([entry]) => {
          if (entry && !entry.isIntersecting) pause()
        }, { threshold: 0 })
      : null
    observer?.observe(video)
    const onVisibility = () => {
      if (document.hidden) pause()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      observer?.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      if (!video.paused) video.pause()
    }
  }, [failed])

  if (failed) {
    return (
      <div className="rf-alphabet-video-fallback">
        <p className="ip-context" role="status">
          {japanese
            ? '動画を再生できませんでした。下のお手本で練習できます。'
            : 'This video couldn’t play. You can still practice with the reference below.'}
        </p>
        {fallback}
      </div>
    )
  }

  return (
    <figure className="rf-alphabet-video" aria-labelledby={titleId}>
      <div className="rf-alphabet-video-frame">
        <video
          ref={videoRef}
          aria-labelledby={titleId}
          aria-describedby={detailId}
          controls
          playsInline
          preload="metadata"
          poster={`${media}abc-sing-along.jpg`}
          width={1280}
          height={720}
          onError={() => setFailed(true)}
        >
          <source
            src={`${media}abc-sing-along.mp4`}
            type="video/mp4"
            onError={() => setFailed(true)}
          />
          <track
            kind="captions"
            src={`${media}abc-sing-along.en.vtt`}
            srcLang="en"
            label="English"
          />
        </video>
      </div>
      <figcaption>
        <strong id={titleId} lang="en">ABC sing-along</strong>
        <span id={detailId}>
          {japanese ? '2:40 · 最後はひとりで歌ってみよう' : '2:40 · Sing on your own in the last round'}
        </span>
      </figcaption>
    </figure>
  )
}
