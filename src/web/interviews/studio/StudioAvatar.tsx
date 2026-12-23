// Artico Interviews 3D interviewer stage reusing Artico's existing Social Fluency
// RehearsalClassroomController (Business_Male_02, office mood, full facial rig).
// Never requests camera, microphone, or external network resources.

import { useEffect, useRef } from 'react'
import { RehearsalClassroomController } from '../../social-fluency/components/practice/rehearsalClassroom3d'
import { STUDIO_AVATAR_POSTER } from '../interviewsAssetManifest'

type PromptState = {
  speaking: boolean
  question: string
  audio: HTMLAudioElement | null
}

interface StudioAvatarProps {
  japanese: boolean
  sessionKey: string
}

export default function StudioAvatar({ japanese, sessionKey }: StudioAvatarProps) {
  const hostRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return undefined

    let live = true
    let room: RehearsalClassroomController | undefined
    let pending = false
    let lost = false
    let seen = false
    let frame = 0
    let last = -100
    let first = true
    let w = 0
    let h = 0

    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;visibility:hidden;'
    canvas.setAttribute('aria-hidden', 'true')
    host.append(canvas)

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const roomNode = host.closest('.ars-room') as (HTMLElement & { __articoPrompt?: PromptState }) | null
    let prompt: PromptState | undefined = roomNode?.__articoPrompt
    let began = performance.now()
    let settle = 0

    const status = host.querySelector<HTMLElement>('[data-studio-avatar-status]')

    function showPoster(reason: string) {
      canvas.style.visibility = 'hidden'
      host!.dataset.avatarState = reason
      if (status) status.hidden = reason === 'loading' || reason === 'ready'
    }

    function stop() {
      if (frame) window.cancelAnimationFrame(frame)
      frame = 0
    }

    const available = () =>
      live && !lost && seen && !document.hidden && host!.isConnected && Boolean(host!.offsetWidth) && Boolean(host!.offsetHeight)

    function fail() {
      stop()
      lost = true
      showPoster('still')
    }

    function draw(stamp: number) {
      frame = 0
      if (!available() || !room) return
      if (!first && stamp - last < 1000 / 30) {
        frame = requestAnimationFrame(draw)
        return
      }
      last = stamp
      const state = roomNode?.__articoPrompt ?? prompt
      const speaking = state?.speaking === true
      const sound = state?.audio
      const text = state?.question || ''
      const ts = speaking ? (sound ? Math.max(0, sound.currentTime) : (stamp - began) / 1000) : 0
      const duration = sound && Number.isFinite(sound.duration) ? sound.duration : 0
      try {
        if (w !== canvas.clientWidth || h !== canvas.clientHeight) {
          w = canvas.clientWidth
          h = canvas.clientHeight
          room.resize(w, h, w / h < 1.15)
        }
        room.render({
          speaking,
          spokenText: text,
          turnIndex: 1,
          totalTurns: 4,
          tAudio: ts,
          audioDuration: duration,
          reducedMotion: motion.matches,
        })
        first = false
        host!.dataset.avatarState = 'ready'
        canvas.style.visibility = 'visible'
        if (status) status.hidden = true
      } catch {
        fail()
        return
      }
      if (!motion.matches || speaking || stamp < settle) {
        frame = requestAnimationFrame(draw)
      }
    }

    function wake() {
      if (!available()) {
        stop()
        return
      }
      if (room) {
        if (!frame) frame = requestAnimationFrame(draw)
        return
      }
      if (pending) return
      pending = true
      ;(async () => {
        const value = new RehearsalClassroomController(canvas)
        try {
          value.setMood('office')
          await value.setClassmate('Business_Male_02')
        } catch (error) {
          value.dispose()
          throw error
        }
        if (!live || lost) {
          value.dispose()
          return
        }
        room = value
        wake()
      })().catch((error) => {
        if (live) {
          console.warn('Artico interview practice room unavailable:', error)
          fail()
        }
      })
    }

    const onPrompt = (ev: Event) => {
      prompt = (ev as CustomEvent<PromptState>).detail
      if (prompt?.speaking) began = performance.now()
      else settle = performance.now() + 360
      wake()
    }
    const onLoss = (ev: Event) => {
      if (!live) return
      ev.preventDefault()
      fail()
    }

    roomNode?.addEventListener('artico-interviewer-speaking', onPrompt)
    canvas.addEventListener('webglcontextlost', onLoss)
    const observer =
      typeof IntersectionObserver === 'function'
        ? new IntersectionObserver((items) => {
            seen = items.some((entry) => entry.isIntersecting && entry.intersectionRatio > 0)
            wake()
          })
        : null
    if (observer) observer.observe(host)
    else seen = true
    const sizer = typeof ResizeObserver === 'function' ? new ResizeObserver(wake) : null
    sizer?.observe(host)
    document.addEventListener('visibilitychange', wake)
    motion.addEventListener('change', wake)
    wake()

    return () => {
      live = false
      roomNode?.removeEventListener('artico-interviewer-speaking', onPrompt)
      stop()
      observer?.disconnect()
      sizer?.disconnect()
      document.removeEventListener('visibilitychange', wake)
      motion.removeEventListener('change', wake)
      canvas.removeEventListener('webglcontextlost', onLoss)
      room?.dispose()
      room = undefined
      canvas.remove()
    }
  }, [sessionKey, japanese])

  const title = japanese ? '面接官と向かい合う練習室' : 'The interviewer seated across from you'
  const still = japanese ? '静止画' : 'Still image'

  return (
    <div
      key={`${sessionKey}|${Number(japanese)}`}
      ref={hostRef}
      className="ars-3d-interviewer"
      data-rig="social-fluency/Business_Male_02"
      role="img"
      aria-label={title}
      style={{
        position: 'relative',
        isolation: 'isolate',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        backgroundColor: '#e6e3dd',
      }}
    >
      {STUDIO_AVATAR_POSTER && (
        <img
          src={STUDIO_AVATAR_POSTER}
          alt=""
          aria-hidden="true"
          draggable={false}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        />
      )}
      <span
        data-studio-avatar-status="true"
        hidden
        style={{
          position: 'absolute',
          right: '12px',
          bottom: '10px',
          zIndex: 1,
          padding: '3px 8px',
          borderRadius: '12px',
          background: '#fffef9df',
          color: '#33404a',
          font: '500 11px system-ui',
          pointerEvents: 'none',
        }}
      >
        {still}
      </span>
    </div>
  )
}
