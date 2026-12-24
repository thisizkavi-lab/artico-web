// Workplace UI Templates (Brand-free Team Chat, Mail, Light In-Person Room, Remote Call)
// Plus Essential-Grammar Hero Sentences with curved SVG micro-arrows and Plug-and-Play Spoken Formulas.

import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PersonAvatar } from '../social-fluency/components/PersonAvatar'
import type { UseBusinessAudioResult } from './businessAudio'
import { BUSINESS_UI, type BusinessUiCopy } from './i18n/ui'
import type { BusinessFormulaLocale } from './i18n/types'
import type {
  CallParticipant,
  DialogueTurn,
  EmailMessage,
  HeroAnnotatedLine,
  InlineRun,
  SlackMessage,
  SpokenFormula,
} from './types'

export function InlineRuns({ runs }: { runs: InlineRun[] }) {
  return (
    <>
      {runs.map((r, idx) => {
        const cls = [
          r.tone ? `bz-tone-${r.tone}` : '',
          r.underline ? 'bz-underline' : '',
        ]
          .filter(Boolean)
          .join(' ')
        return cls ? (
          <span key={idx} className={cls}>
            {r.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{r.text}</React.Fragment>
        )
      })}
    </>
  )
}

export function StudioAudioBtn({
  cueId,
  label,
  size = 'md',
  audio,
}: {
  cueId?: string
  label: string
  size?: 'sm' | 'md'
  audio: UseBusinessAudioResult
}) {
  if (!audio.hasCue(cueId)) return null
  const playing = audio.activeCueId === cueId
  const iconPx = size === 'sm' ? 12 : 14
  return (
    <button
      type="button"
      className={`bz-audio-btn is-${size}${playing ? ' is-playing' : ''}`}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      onClick={() => audio.playCue(cueId)}
    >
      {playing ? (
        <svg viewBox="0 0 18 18" width={iconPx - 2} height={iconPx - 2} fill="currentColor" aria-hidden="true">
          <rect x="4" y="4" width="10" height="10" rx="2" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width={iconPx} height={iconPx} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.8a4.8 4.8 0 0 1 0 6.4" />
          <path d="M18.8 6a8.6 8.6 0 0 1 0 12" />
        </svg>
      )}
    </button>
  )
}

function CurvedArrow({
  dir,
  pos = 'bottom',
}: {
  dir: 'left' | 'center' | 'right'
  pos?: 'top' | 'bottom'
}) {
  if (pos === 'top') {
    return (
      <svg className="bz-arrow-svg is-top" viewBox="0 0 22 18" width="19" height="15" fill="none" aria-hidden="true">
        <path d="M18 3C11 3 8 8 8 15" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M5 11.5L8 15.5L11.2 11.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (dir === 'left') {
    return (
      <svg className="bz-arrow-svg" viewBox="0 0 22 18" width="19" height="15" fill="none" aria-hidden="true">
        <path d="M19 15C11 15 8 10 8 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M5 6.5L8 2.5L11.2 6.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (dir === 'right') {
    return (
      <svg className="bz-arrow-svg" viewBox="0 0 22 18" width="19" height="15" fill="none" aria-hidden="true">
        <path d="M3 15C11 15 14 10 14 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M10.8 6.2L14 2.5L17 6.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg className="bz-arrow-svg" viewBox="0 0 22 18" width="19" height="15" fill="none" aria-hidden="true">
      <path d="M18 15C11 15 9 10 9 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M6 6.5L9 2.5L12.2 6.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* --- Essential-Grammar-Style Giant Hero Sentence with Direct Curved Micro-Arrows --- */
export function HeroArrowSentence({
  line,
  audio,
}: {
  line: HeroAnnotatedLine
  audio: UseBusinessAudioResult
}) {
  const hasTop = line.parts.some((p) => p.arrow && p.pos === 'top')
  const hasBottom = line.parts.some((p) => p.arrow && p.pos !== 'top')
  const lineRef = useRef<HTMLParagraphElement | null>(null)
  const canPlay = audio.hasCue(line.cueId)
  const isPlaying = Boolean(line.cueId && audio.activeCueId === line.cueId)

  useLayoutEffect(() => {
    const el = lineRef.current
    if (!el) return undefined
    const clamp = () => {
      const card = el.closest('.bz-dk-main') as HTMLElement | null
      if (!card) return
      const cardRect = card.getBoundingClientRect()
      const minX = cardRect.left + 14
      const maxX = cardRect.right - 14
      el.querySelectorAll<HTMLElement>('.bz-callout').forEach((node) => {
        node.style.setProperty('--bz-shift-x', '0px')
        const rect = node.getBoundingClientRect()
        if (rect.left < minX) node.style.setProperty('--bz-shift-x', `${Math.ceil(minX - rect.left)}px`)
        else if (rect.right > maxX) node.style.setProperty('--bz-shift-x', `${-Math.ceil(rect.right - maxX)}px`)
      })
    }
    clamp()
    window.addEventListener('resize', clamp)
    return () => window.removeEventListener('resize', clamp)
  }, [line])

  return (
    <div className={`bz-hero-block${isPlaying ? ' is-speaking' : ''}`}>
      <div className="bz-hero-row">
        {canPlay && (
          <div
            className={
              'bz-hero-audio-slot' +
              (hasTop ? ' has-top-arrow' : '') +
              (hasBottom ? ' has-bottom-arrow' : '')
            }
          >
            <StudioAudioBtn cueId={line.cueId} label="Listen to model sentence" size="md" audio={audio} />
          </div>
        )}
        <p
          ref={lineRef}
          lang="en"
          className={
            'bz-hero-line' +
            (hasTop ? ' has-top-arrow' : '') +
            (hasBottom ? ' has-bottom-arrow' : '')
          }
        >
          {line.parts.map((part, idx) => {
            if (!part.arrow) {
              return part.tone ? (
                <span key={idx} className={`bz-tone-${part.tone}`}>
                  {part.text}
                </span>
              ) : (
                <React.Fragment key={idx}>{part.text}</React.Fragment>
              )
            }
            const dir = part.align ?? 'right'
            const pos = part.pos ?? 'bottom'
            return (
              <span key={idx} className={`bz-annotated-tok bz-tone-${part.tone ?? 'a'}`}>
                {part.text}
                <span className={`bz-callout is-${pos} is-${dir}`} aria-label={part.arrow}>
                  {pos === 'top' ? (
                    <>
                      <CurvedArrow dir="center" pos="top" />
                      <span className="bz-callout-text">{part.arrow}</span>
                    </>
                  ) : dir === 'left' ? (
                    <>
                      <span className="bz-callout-text">{part.arrow}</span>
                      <CurvedArrow dir="right" pos="bottom" />
                    </>
                  ) : (
                    <>
                      <CurvedArrow dir="left" pos="bottom" />
                      <span className="bz-callout-text">{part.arrow}</span>
                    </>
                  )}
                </span>
              </span>
            )
          })}
        </p>
      </div>
    </div>
  )
}

/* --- Interactive Reusable Spoken Pattern (Slot-and-Frame Formula Builder) --- */
export function buildFormulaText(
  formula: SpokenFormula,
  slotValues?: Record<string, string>,
): string {
  const slotMap = new Map(formula.slots.map((s) => [s.id, s]))
  return formula.segments
    .map((seg) => {
      if (seg.kind === 'fixed') return seg.text
      const slot = slotMap.get(seg.slotId)
      const val = slotValues?.[seg.slotId]?.trim()
      return val || slot?.options[0] || `[${slot?.label ?? seg.slotId}]`
    })
    .join('')
}

export function isFormulaAtDefault(
  formula: SpokenFormula,
  slotValues: Record<string, string>,
): boolean {
  return formula.slots.every(
    (s) => (slotValues[s.id] ?? '').trim() === (s.options[0] ?? '').trim(),
  )
}

export function SpokenFormulaRow({
  formula,
  audio,
  compact = false,
  masked = false,
  defaultOpen = false,
  externalSlotInject = null,
  onMatchesRecordedChange,
  ui = BUSINESS_UI.en,
  locale,
}: {
  formula: SpokenFormula
  audio: UseBusinessAudioResult
  compact?: boolean
  masked?: boolean
  defaultOpen?: boolean
  externalSlotInject?: { value: string; seq: number } | null
  onMatchesRecordedChange?: (matchesRecorded: boolean) => void
  ui?: BusinessUiCopy
  locale?: BusinessFormulaLocale
}) {
  const [slotValues, setSlotValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(formula.slots.map((s) => [s.id, s.options[0] ?? ''])),
  )
  const [openSlotId, setOpenSlotId] = useState<string | null>(() =>
    defaultOpen ? (formula.slots[0]?.id ?? null) : null,
  )
  const slotMap = new Map(formula.slots.map((s) => [s.id, s]))
  const activeSlot = openSlotId ? slotMap.get(openSlotId) ?? null : null
  const matchesRecorded = isFormulaAtDefault(formula, slotValues)
  const playing = Boolean(matchesRecorded && formula.cueId && audio.activeCueId === formula.cueId)
  const situationText = locale?.situation || formula.situation

  useEffect(() => {
    if (!externalSlotInject?.value || !formula.slots.length) return
    const targetId = openSlotId || formula.slots[0].id
    setSlotValues((prev) => ({ ...prev, [targetId]: externalSlotInject.value }))
    setOpenSlotId(targetId)
  }, [externalSlotInject?.seq])

  useEffect(() => {
    onMatchesRecordedChange?.(matchesRecorded)
    if (!matchesRecorded && formula.cueId && audio.activeCueId === formula.cueId) {
      audio.stop()
    }
  }, [matchesRecorded, formula.cueId, audio, onMatchesRecordedChange])

  const setSlot = (slotId: string, val: string) => {
    setSlotValues((prev) => ({ ...prev, [slotId]: val }))
  }

  return (
    <div className={`bz-formula-row${playing ? ' is-speaking' : ''}${compact ? ' is-compact' : ''}`}>
      <div className="bz-formula-top">
        <span className="bz-formula-sit">{situationText}</span>
        {!compact && matchesRecorded && (
          <StudioAudioBtn
            cueId={formula.cueId}
            label={`Listen to pattern: ${situationText}`}
            size="sm"
            audio={audio}
          />
        )}
      </div>

      <p className="bz-formula-line" lang="en">
        {formula.segments.map((seg, idx) => {
          if (seg.kind === 'fixed') {
            if (masked) {
              return (
                <span key={idx} className="bz-formula-mask" aria-hidden="true">
                  {seg.text.replace(/[A-Za-z0-9']+/g, '___')}
                </span>
              )
            }
            if (seg.stress) {
              const m = seg.text.match(/^(\s*)([\s\S]*?)(\s*)$/)
              const [, lead = '', core = seg.text, trail = ''] = m ?? []
              return (
                <React.Fragment key={idx}>
                  {lead}
                  <span className="bz-formula-stress">{core}</span>
                  {trail}
                </React.Fragment>
              )
            }
            return <React.Fragment key={idx}>{seg.text}</React.Fragment>
          }
          const slot = slotMap.get(seg.slotId)
          if (!slot) return null
          const isOpen = openSlotId === slot.id
          const currentVal = slotValues[slot.id] || slot.options[0] || slot.label
          const toneIdx = formula.slots.findIndex((s) => s.id === slot.id) % 2
          return (
            <button
              key={idx}
              type="button"
              className={`bz-slot-pill is-slot-${toneIdx}${isOpen ? ' is-open' : ''}`}
              aria-pressed={isOpen}
              title={`Edit "${slot.label}"`}
              onClick={() => setOpenSlotId(isOpen ? null : slot.id)}
            >
              <span>{currentVal}</span>
            </button>
          )
        })}
      </p>

      {activeSlot && (
        <div className="bz-slot-tray" role="group" aria-label={`Plug in ${activeSlot.label}`}>
          <span className="bz-slot-tray-label">{activeSlot.label}:</span>
          {activeSlot.options.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`bz-slot-chip${slotValues[activeSlot.id] === opt ? ' is-picked' : ''}`}
              onClick={() => setSlot(activeSlot.id, opt)}
            >
              {opt}
            </button>
          ))}
          <input
            type="text"
            className="bz-slot-custom"
            value={
              activeSlot.options.includes(slotValues[activeSlot.id] ?? '')
                ? ''
                : (slotValues[activeSlot.id] ?? '')
            }
            placeholder={ui.yourOwnWords}
            aria-label={`Type your own ${activeSlot.label}`}
            onChange={(e) => setSlot(activeSlot.id, e.target.value || activeSlot.options[0] || '')}
          />
        </div>
      )}
    </div>
  )
}

export function SpokenFormulasCard({
  formulas,
  audio,
  ui = BUSINESS_UI.en,
  formulaLocales,
  externalSlotInject = null,
}: {
  formulas: SpokenFormula[]
  audio: UseBusinessAudioResult
  ui?: BusinessUiCopy
  formulaLocales?: Record<string, BusinessFormulaLocale>
  externalSlotInject?: { value: string; seq: number } | null
}) {
  if (!formulas.length) return null
  return (
    <section className="bz-dk-main" aria-label={ui.patternsTitle}>
      <div className="bz-dk-head">
        <span className="bz-step-num" aria-hidden="true">2</span>
        <h2>{ui.patternsTitle}</h2>
      </div>
      <p className="bz-dk-explain">{ui.patternsSub}</p>
      <div className="bz-formula-list">
        {formulas.map((f, idx) => (
          <SpokenFormulaRow
            key={f.id}
            formula={f}
            audio={audio}
            defaultOpen={idx === 0}
            externalSlotInject={idx === 0 ? externalSlotInject : null}
            ui={ui}
            locale={formulaLocales?.[f.id]}
          />
        ))}
      </div>
    </section>
  )
}

/* --- Clean Brand-Free Team Chat UI Template (works for Teams, Discord, Chat, Slack) --- */
export function TeamChatTemplate({
  channel,
  messages,
  audio,
  footerNote,
  ui = BUSINESS_UI.en,
}: {
  channel: string
  messages: SlackMessage[]
  audio: UseBusinessAudioResult
  footerNote?: string
  ui?: BusinessUiCopy
}) {
  const isDm = channel.startsWith('@')
  const channels = ['# launch-ops', '# client-care', '# finance']

  return (
    <div className="bz-app-frame bz-chat-app" role="region" aria-label={`${ui.teamChat} ${channel}`}>
      <aside className="bz-chat-rail" aria-hidden="true">
        <div className="bz-chat-ws">
          <span className="bz-chat-ws-icon">N</span>
          <span>Northline</span>
        </div>
        <div className="bz-chat-nav">
          {channels.map((ch) => (
            <span
              key={ch}
              className={`bz-chat-ch${channel.includes(ch.slice(2)) ? ' is-cur' : ''}`}
            >
              {ch}
            </span>
          ))}
        </div>
      </aside>

      <div className="bz-chat-main">
        <header className="bz-chat-topbar">
          <div className="bz-chat-ch-title">
            <strong>{channel}</strong>
            <span className="bz-chat-presence">{isDm ? ui.directMessage : ui.teamChannel}</span>
          </div>
          <span className="bz-chat-app-mark" aria-hidden="true">{ui.teamChat}</span>
        </header>

        <div className="bz-chat-stream">
          {messages.map((m, idx) => (
            <div key={idx} className={`bz-sl-row${m.highlight ? ` is-${m.highlight}` : ''}`}>
              <span className={`bz-sl-avatar is-${m.avatarTone}`} aria-hidden="true">
                {m.initials}
                <i className="bz-sl-dot" />
              </span>
              <div className="bz-sl-content">
                <div className="bz-sl-meta">
                  <strong>{m.sender}</strong>
                  <time>{m.time}</time>
                </div>
                <p className="bz-sl-text" lang="en">
                  {m.runs ? <InlineRuns runs={m.runs} /> : m.text}
                </p>
                {m.reactions && m.reactions.length > 0 && (
                  <div className="bz-sl-reactions">
                    {m.reactions.map((rx) => (
                      <span key={rx} className="bz-sl-rx">{rx}</span>
                    ))}
                  </div>
                )}
              </div>
              {m.cueId && (
                <StudioAudioBtn cueId={m.cueId} label={`Listen to ${m.sender}`} size="sm" audio={audio} />
              )}
            </div>
          ))}
        </div>

        <div className="bz-chat-composer" aria-hidden="true">
          <span>Message {channel}</span>
          <span className="bz-chat-send-pill">Send</span>
        </div>
        {footerNote && <div className="bz-app-foot-note">{footerNote}</div>}
      </div>
    </div>
  )
}

// Compatibility alias
export const SlackAppTemplate = TeamChatTemplate

/* --- Clean Mail Client UI Template --- */
export function EmailAppTemplate({
  email,
  audio,
  footerNote,
  ui = BUSINESS_UI.en,
}: {
  email: EmailMessage
  audio: UseBusinessAudioResult
  footerNote?: string
  ui?: BusinessUiCopy
}) {
  return (
    <div className="bz-app-frame bz-mail-app" role="region" aria-label={`Email: ${email.subject}`}>
      <header className="bz-mail-chrome">
        <div className="bz-window-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="bz-mail-chrome-label">{ui.mail}</span>
        <div className="bz-mail-chrome-right">
          <time>{email.time}</time>
          {email.cueId && (
            <StudioAudioBtn cueId={email.cueId} label="Listen to email" size="sm" audio={audio} />
          )}
        </div>
      </header>

      <div className="bz-mail-headers">
        <div className="bz-mail-row">
          <span>From</span>
          <strong>{email.from}</strong>
        </div>
        <div className="bz-mail-row">
          <span>To</span>
          <span>{email.to}</span>
        </div>
        <div className="bz-mail-row is-subject">
          <span>Subject</span>
          <strong>{email.subject}</strong>
        </div>
      </div>

      <div className="bz-mail-body" lang="en">
        {email.lines.map((line, idx) => (
          <p key={idx}>
            <InlineRuns runs={line} />
          </p>
        ))}
        {email.attachment && (
          <div className="bz-mail-attach">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M13.5 6.5 7.7 12.3a2 2 0 1 0 2.8 2.8l6.2-6.2a3.5 3.5 0 0 0-5-5L5.3 10.3a5 5 0 0 0 7.1 7.1l5.1-5.1" />
            </svg>
            <span>{email.attachment}</span>
          </div>
        )}
      </div>

      <footer className="bz-mail-bar" aria-hidden="true">
        <span className="bz-mail-action">Reply</span>
        <span className="bz-mail-action">Forward</span>
      </footer>
      {footerNote && <div className="bz-app-foot-note">{footerNote}</div>}
    </div>
  )
}

/* --- Social Fluency Style Two-Person Back-and-Forth Spoken Conversation Card --- */
export function SpokenSceneTemplate({
  title,
  setting = 'call',
  participants,
  turns,
  groupCueId,
  showSubtext,
  audio,
  footerNote,
  ui = BUSINESS_UI.en,
}: {
  title: string
  setting?: 'room' | 'desk' | 'client' | 'call'
  participants: CallParticipant[]
  turns: DialogueTurn[]
  groupCueId?: string
  showSubtext?: boolean
  audio: UseBusinessAudioResult
  footerNote?: string
  ui?: BusinessUiCopy
}) {
  const turnCueIds = turns.map((t) => t.cueId).filter((id): id is string => Boolean(id))
  const hasFull = Boolean(groupCueId && turnCueIds.some((id) => audio.hasCue(id)))
  const fullPlaying = Boolean(groupCueId && audio.activeGroupId === groupCueId)
  const pauseMap: Record<number, number> = {}
  turns.forEach((t, i) => {
    if (t.pauseAfter) pauseMap[i] = 2600
  })

  const settingLabel =
    setting === 'room'
      ? ui.settingRoom
      : setting === 'desk'
        ? ui.settingDesk
        : setting === 'client'
          ? ui.settingClient
          : ui.settingCall

  // Keep each speaker consistently on one side (Speaker 1 = left, Responder = right), just like Social Fluency
  const speakerOrder: string[] = []
  for (const p of participants) {
    if (!speakerOrder.includes(p.speaker)) speakerOrder.push(p.speaker)
  }
  for (const t of turns) {
    if (!speakerOrder.includes(t.speaker)) speakerOrder.push(t.speaker)
  }
  const leftSpeaker = speakerOrder[0]

  return (
    <div className="bz-app-frame bz-conv-app" role="region" aria-label={title}>
      <header className="bz-conv-top">
        <span className="bz-room-badge">{settingLabel}</span>
        <span className="bz-room-title">{title}</span>
        {hasFull && groupCueId && (
          <button
            type="button"
            className={`bz-room-play-btn${fullPlaying ? ' is-playing' : ''}`}
            onClick={() => audio.playSequence(groupCueId, turnCueIds, pauseMap)}
          >
            {fullPlaying ? ui.stop : ui.playConversation}
          </button>
        )}
      </header>

      <div className="bz-conv-stream">
        {turns.map((turn, idx) => {
          const isRight = turn.speaker !== leftSpeaker
          const playing = Boolean(turn.cueId && audio.activeCueId === turn.cueId)
          const speakerIdx = Math.max(0, speakerOrder.indexOf(turn.speaker))
          return (
            <div
              key={turn.id || idx}
              className={`bz-conv-turn ${isRight ? 'is-right' : 'is-left'}${playing ? ' is-playing' : ''}`}
            >
              <div className="bz-conv-avatar" aria-hidden="true">
                <PersonAvatar who={turn.name} speakerIndex={speakerIdx} size={36} />
              </div>

              <div className="bz-conv-bubble-col">
                <div className="bz-conv-who">
                  <span>{turn.name}</span>
                  <span className="bz-conv-accent">{turn.accent}</span>
                </div>
                <div className={`bz-bubble ${isRight ? 'is-outgoing' : 'is-incoming'}`}>
                  <p lang="en">{turn.text}</p>
                  <StudioAudioBtn
                    cueId={turn.cueId}
                    label={`Listen to ${turn.name}`}
                    size="sm"
                    audio={audio}
                  />
                </div>
                {turn.pauseAfter && <span className="bz-pause-cue">{turn.pauseAfter}</span>}
                {showSubtext && turn.subtext && (
                  <div className="bz-call-xray">
                    <strong>{ui.realMeaning}:</strong> {turn.subtext}
                    {turn.safeReply && (
                      <span className="bz-call-reply" lang="en">
                        {ui.replyLabel} &ldquo;{turn.safeReply}&rdquo;
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {footerNote && <div className="bz-app-foot-note">{footerNote}</div>}
    </div>
  )
}

export const VideoCallTemplate = SpokenSceneTemplate
