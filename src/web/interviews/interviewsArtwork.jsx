// Original editorial illustrations for Artico Interviews: finite replayable WebM motion
// over crisp WebP plates, respecting prefers-reduced-motion and Artico's motion preference.

import { useCallback, useEffect, useRef } from 'react'
import { INTERVIEW_CARD_ASSETS, INTERVIEW_HERO_ASSET } from './interviewsAssetManifest'

const heroMounts = new WeakMap()
export const cardArtPlayers = new WeakMap()

export function attachInterviewHero(card, entryThreshold = 0.15) {
  const art = card.querySelector('.aih-art')
  const vid = card.querySelector('.aih-film')
  const app = card.closest('.aw-app')
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const reduced = () => motion.matches || Boolean(app?.matches('[data-motion="reduced"]'))
  const cleanup = new AbortController()
  let active = false
  let finished = false
  let started = false
  let disposed = false
  let failed = false
  let visible = false
  let observer

  function wake(force = false) {
    if (disposed || !art) return
    const can = (visible || force) && !document.hidden && !reduced() && !failed
    if (!can) {
      vid?.pause()
      art.dataset.running = 'false'
      if (reduced()) {
        art.removeAttribute('data-playing')
        art.dataset.film = 'poster'
      }
      return
    }
    art.dataset.running = 'true'
    if (force) {
      finished = false
      started = false
    }
    if (finished) return
    if (!vid) {
      if (started && !force) return
      started = true
      art.dataset.playing = 'true'
      if (force) {
        for (const a of art.getAnimations?.({ subtree: true }) ?? []) {
          a.currentTime = 0
          try { a.play() } catch { /* static fallback */ }
        }
      }
      return
    }
    if (force && vid.readyState > 0) {
      try { vid.currentTime = 0 } catch { /* unloaded film */ }
    }
    started = true
    if (vid.paused || force) {
      const play = vid.play()
      if (play) {
        void play.catch(() => {
          if (!disposed && vid.paused) art.dataset.film = 'poster'
        })
      }
    }
  }

  if (vid) {
    vid.muted = true
    let checkedInk = false
    vid.addEventListener(
      'playing',
      () => {
        if (!art || disposed) return
        if (!checkedInk && vid.readyState >= 2 && vid.videoWidth > 1) {
          checkedInk = true
          try {
            const swatch = document.createElement('canvas')
            swatch.width = 2
            swatch.height = 1
            const ctx = swatch.getContext('2d', { willReadFrequently: true })
            if (ctx) {
              ctx.drawImage(vid, 0, 0, 1, 1, 0, 0, 1, 1)
              ctx.drawImage(vid, vid.videoWidth - 1, vid.videoHeight - 1, 1, 1, 1, 0, 1, 1)
              const p = ctx.getImageData(0, 0, 2, 1).data
              if ([0, 4].every((i) => p[i + 3] > 240 && Math.max(p[i], p[i + 1], p[i + 2]) < 24)) {
                failed = true
                card.dataset.filmFailed = 'true'
                vid.pause()
                art.dataset.film = 'poster'
                return
              }
            }
          } catch {
            // Canvas readback disabled: keep playing normally.
          }
        }
        if (!failed && !reduced()) art.dataset.film = 'playing'
      },
      { signal: cleanup.signal },
    )
    vid.addEventListener(
      'ended',
      () => {
        finished = true
        if (art) art.dataset.film = 'held'
      },
      { signal: cleanup.signal },
    )
    vid.addEventListener(
      'error',
      () => {
        failed = true
        card.dataset.filmFailed = 'true'
        if (art) art.dataset.film = 'poster'
      },
      { signal: cleanup.signal },
    )
  }

  const sync = () => wake()
  motion.addEventListener('change', sync, { signal: cleanup.signal })
  document.addEventListener('visibilitychange', sync, { signal: cleanup.signal })
  const theme = new MutationObserver(sync)
  if (app) theme.observe(app, { attributes: true, attributeFilter: ['data-motion'] })
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1]
        visible = Boolean(entry?.isIntersecting && entry.intersectionRatio >= entryThreshold)
        wake()
      },
      { threshold: [0, entryThreshold] },
    )
    observer.observe(card)
  } else {
    visible = true
    wake()
  }
  active = true
  return {
    replay: () => wake(true),
    dispose: () => {
      if (!active) return
      active = false
      disposed = true
      observer?.disconnect()
      theme.disconnect()
      cleanup.abort()
      vid?.pause()
      heroMounts.delete(card)
    },
  }
}

export function InterviewHero({ ja, focusRef, asset = INTERVIEW_HERO_ASSET }) {
  const hostRef = useRef(null)
  const animated = Boolean(asset?.videoSrc || asset?.layers?.length)

  useEffect(() => {
    const node = hostRef.current
    if (!node || !animated) return undefined
    const player = attachInterviewHero(node)
    heroMounts.set(node, player)
    return () => {
      player.dispose()
      heroMounts.delete(node)
    }
  }, [animated])

  const replayLabel = ja ? 'イラストの動きをもう一度見る' : 'Replay illustration'

  return (
    <header
      className="ac-intro aih-hero"
      data-track="interviews"
      aria-labelledby="aih-heading"
      data-medium={asset?.bleed ? 'bleed' : asset ? 'print' : 'text'}
      ref={animated ? hostRef : undefined}
      lang={ja ? 'ja' : 'en'}
    >
      <div className="ac-title aih-copy">
        <h1 id="aih-heading" tabIndex={focusRef ? -1 : undefined} ref={focusRef}>
          {ja ? '面接' : 'Interviews'}
        </h1>
        {ja && (
          <p className="ac-original-title" lang="en">
            Interviews
          </p>
        )}
        <p className="ac-deck aih-deck">
          <span>{ja ? '面接を理解する。' : 'Understand interviews.'}</span>
          {ja ? null : ' '}
          <span>{ja ? '自分の答えを考える。' : 'Develop your own answers.'}</span>
          {ja ? null : ' '}
          <span>{ja ? '自然に話せるまで練習する。' : 'Rehearse until speaking feels natural.'}</span>
        </p>
      </div>
      {asset && (
        <div className="aih-stage" aria-hidden="true">
          <div className="aih-art">
            <span className="aih-poster" style={{ aspectRatio: `${asset.width} / ${asset.height}` }}>
              <img
                src={asset.src}
                alt=""
                draggable={false}
                decoding="async"
                width={asset.width}
                height={asset.height}
                className="aih-base"
              />
              {(asset.layers ?? []).map((layer, i) => (
                <img
                  key={i}
                  className="aih-overlay"
                  src={layer.src}
                  alt=""
                  data-role={layer.role}
                  draggable={false}
                  width={asset.width}
                  height={asset.height}
                />
              ))}
              {asset.videoSrc && (
                <video
                  className="aih-film"
                  src={asset.videoSrc}
                  muted
                  playsInline
                  preload="none"
                  disablePictureInPicture
                  disableRemotePlayback
                  tabIndex={-1}
                  aria-hidden="true"
                />
              )}
            </span>
          </div>
        </div>
      )}
      {animated && (
        <button
          type="button"
          className="aih-replay"
          aria-label={replayLabel}
          title={replayLabel}
          onClick={(ev) => {
            const card = ev.currentTarget.closest('.aih-hero')
            if (card) heroMounts.get(card)?.replay()
          }}
        >
          <svg
            width={17}
            height={17}
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M4 8.8a6.2 6.2 0 1 1 .8 4.6M4 4.5v4.6h4.6" />
          </svg>
        </button>
      )}
    </header>
  )
}

export function InterviewCardArt({ artKey, fallback = null }) {
  const asset = INTERVIEW_CARD_ASSETS[artKey]
  const nodeRef = useRef(null)

  const attach = useCallback(
    (node) => {
      if (!node || !asset?.videoSrc) return undefined
      const player = attachInterviewHero(node, artKey === 'rehearse' ? 0.85 : 0.15)
      const link = node.closest('a')
      const aborter = new AbortController()
      const replay = () => {
        const video = node.querySelector('video')
        if (video?.ended) player.replay()
      }
      link?.addEventListener(
        'pointerenter',
        (e) => {
          if (e.pointerType !== 'touch') replay()
        },
        { signal: aborter.signal },
      )
      link?.addEventListener('focusin', replay, { signal: aborter.signal })
      const handle = {
        replay: player.replay,
        dispose: () => {
          aborter.abort()
          player.dispose()
          cardArtPlayers.delete(node)
        },
      }
      cardArtPlayers.set(node, handle)
      return () => handle.dispose()
    },
    [artKey, asset?.videoSrc],
  )

  useEffect(() => {
    const node = nodeRef.current
    if (!node || !asset?.videoSrc) return undefined
    return attach(node)
  }, [attach, asset?.videoSrc])

  if (!asset) return fallback

  const tone = artKey === 'jobs' ? 'job' : artKey === 'academia' ? 'phd' : artKey

  return (
    <span
      className="iar-illustration aic-card-art"
      data-art={artKey}
      data-tone={tone}
      aria-hidden="true"
      ref={asset.videoSrc ? nodeRef : undefined}
    >
      <span className="aih-art">
        <span className="aih-poster">
          <img
            src={asset.src}
            alt=""
            width={asset.width}
            height={asset.height}
            className="aih-base"
            draggable={false}
            decoding="async"
            loading="lazy"
          />
          {asset.videoSrc && (
            <video
              className="aih-film"
              src={asset.videoSrc}
              muted
              playsInline
              preload="none"
              disablePictureInPicture
              disableRemotePlayback
              tabIndex={-1}
              aria-hidden="true"
            />
          )}
        </span>
      </span>
    </span>
  )
}
