// Select-and-Speak Mouth-Movement & Pattern Practice Studio for Artico Business English.
// Includes Dual-Coding situational illustration beside the drill card so visual context
// triggers spoken recall even when Hide text is enabled.

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { buildFormulaText, InlineRuns, SpokenFormulaRow, StudioAudioBtn } from './AppTemplates'
import type { BusinessPlaybackRate, UseBusinessAudioResult } from './businessAudio'
import { createBusinessVoice, EMPTY_VOICE_STATE, type BusinessVoiceState } from './businessVoice'
import type { BusinessCourseState } from './businessState'
import type { BusinessLessonLocale } from './i18n/types'
import { BUSINESS_UI, type BusinessUiCopy } from './i18n/ui'
import type { BusinessLessonData, SpokenFormula, UsefulPhrase } from './types'

type DrillItem =
  | { id: string; kind: 'formula'; formula: SpokenFormula; cueId?: string; preview: string; cueLabel: string }
  | { id: string; kind: 'phrase'; phrase: UsefulPhrase; cueId?: string; preview: string; cueLabel: string }

type DrillRating = 'repeat' | 'smoother' | 'ready'

const RATES: { value: BusinessPlaybackRate; label: string }[] = [
  { value: 0.75, label: '0.75x' },
  { value: 0.85, label: '0.85x' },
  { value: 1, label: '1.0x' },
]

function resolveAsset(rel: string): string {
  const base =
    (typeof import.meta !== 'undefined' &&
      (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL) ||
    './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}${rel.replace(/^\/+/, '')}`
}

export function SpeakingPracticeStudio({
  lesson,
  audio,
  state,
  updateState,
  ui = BUSINESS_UI.en,
  lessonLocale,
}: {
  lesson: BusinessLessonData
  audio: UseBusinessAudioResult
  state: BusinessCourseState
  updateState: (fn: (prev: BusinessCourseState) => BusinessCourseState) => void
  ui?: BusinessUiCopy
  lessonLocale?: BusinessLessonLocale
}) {
  const allDrills = useMemo<DrillItem[]>(() => {
    const formulaDrills: DrillItem[] = (lesson.formulas ?? []).map((f) => ({
      id: f.id,
      kind: 'formula',
      formula: f,
      cueId: f.cueId,
      preview: buildFormulaText(f),
      cueLabel: lessonLocale?.formulas?.[f.id]?.situation || f.situation,
    }))
    const phraseDrills: DrillItem[] = lesson.phrases.map((p) => ({
      id: p.id,
      kind: 'phrase',
      phrase: p,
      cueId: p.cueId,
      preview: p.runs.map((r) => r.text).join(''),
      cueLabel: p.intent,
    }))
    return [...formulaDrills, ...phraseDrills]
  }, [lesson, lessonLocale])

  const [selectedIds, setSelectedIds] = useState<string[]>(() => allDrills.map((d) => d.id))
  const [drilling, setDrilling] = useState(false)
  const [cursor, setCursor] = useState(0)
  const [hideText, setHideText] = useState(false)
  const [formulaMatchesAudio, setFormulaMatchesAudio] = useState(true)
  const [ratings, setRatings] = useState<Record<string, DrillRating>>({})
  const [voiceState, setVoiceState] = useState<BusinessVoiceState>(EMPTY_VOICE_STATE)

  const voiceRef = useRef<ReturnType<typeof createBusinessVoice> | null>(null)
  if (!voiceRef.current) {
    voiceRef.current = createBusinessVoice(() => audio.stop(), setVoiceState)
  }

  useEffect(() => {
    setSelectedIds(allDrills.map((d) => d.id))
    setDrilling(false)
    setCursor(0)
    setHideText(false)
    voiceRef.current?.clear()
  }, [lesson.id])

  useEffect(() => () => voiceRef.current?.clear(), [])

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds])
  const activeDeck = useMemo(
    () => allDrills.filter((d) => selectedSet.has(d.id)),
    [allDrills, selectedSet],
  )
  const safeCursor = Math.min(cursor, Math.max(0, activeDeck.length - 1))
  const current = activeDeck[safeCursor] ?? null

  useEffect(() => {
    audio.stop()
    setFormulaMatchesAudio(true)
    voiceRef.current?.clear()
  }, [safeCursor, drilling])

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  const quickChecks = useMemo(
    () => lesson.practice.filter((q) => q.kind === 'choice').slice(0, 2),
    [lesson.practice],
  )

  const canPlayCurrent = Boolean(
    audio.hasCue(current?.cueId) && (current?.kind !== 'formula' || formulaMatchesAudio),
  )
  const isLooping = Boolean(canPlayCurrent && current?.cueId && audio.loopingCueId === current.cueId)
  const isPlaying = Boolean(canPlayCurrent && current?.cueId && audio.activeCueId === current.cueId)

  return (
    <div className="bz-prac-wrap">
      {!drilling ? (
        <section className="bz-dk-main" aria-label={ui.choosePatternsTitle}>
          <div className="bz-prac-head">
            <div>
              <h2>{ui.choosePatternsTitle}</h2>
              <p className="bz-dk-explain">{ui.choosePatternsSub}</p>
            </div>
            <button
              type="button"
              className="bz-primary-btn"
              disabled={selectedIds.length === 0}
              onClick={() => {
                audio.stop()
                setCursor(0)
                setDrilling(true)
              }}
            >
              <span>{ui.practiceSelected(selectedIds.length)}</span>
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 10h10M11 6l4 4-4 4" />
              </svg>
            </button>
          </div>

          <div className="bz-prac-bar">
            <span className="bz-prac-count">
              {ui.selectedCount(selectedIds.length, allDrills.length)}
            </span>
            <div className="bz-prac-bar-links">
              <button
                type="button"
                className="bz-text-link"
                onClick={() => setSelectedIds(allDrills.map((d) => d.id))}
              >
                {ui.selectAll}
              </button>
              <button
                type="button"
                className="bz-text-link"
                onClick={() => setSelectedIds(allDrills.filter((d) => d.kind === 'formula').map((d) => d.id))}
              >
                {ui.patternsOnly}
              </button>
              <button
                type="button"
                className="bz-text-link"
                disabled={selectedIds.length === 0}
                onClick={() => setSelectedIds([])}
              >
                {ui.clear}
              </button>
            </div>
          </div>

          <div className="bz-prac-grid">
            {allDrills.map((item) => {
              const checked = selectedSet.has(item.id)
              const rated = ratings[item.id]
              return (
                <article
                  key={item.id}
                  className={`bz-prac-tile${checked ? ' is-selected' : ''}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <div className="bz-prac-tile-top">
                    <span className={`bz-prac-tag${item.kind === 'formula' ? ' is-pattern' : ''}`}>
                      {item.kind === 'formula' ? ui.tagPattern : ui.tagSpokenLine}
                    </span>
                    <div className="bz-prac-tile-right" onClick={(e) => e.stopPropagation()}>
                      {rated && <span className={`bz-rate-dot is-${rated}`} title={rated} />}
                      <StudioAudioBtn
                        cueId={item.cueId}
                        label={`Listen: ${item.preview}`}
                        size="sm"
                        audio={audio}
                      />
                      <span
                        className={`bz-check-box${checked ? ' is-checked' : ''}`}
                        role="checkbox"
                        aria-checked={checked}
                        tabIndex={0}
                        onClick={() => toggleItem(item.id)}
                        onKeyDown={(e) => {
                          if (e.key === ' ' || e.key === 'Enter') {
                            e.preventDefault()
                            toggleItem(item.id)
                          }
                        }}
                      >
                        {checked && (
                          <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M3.2 8.4 6.5 11.6 12.8 4.8" />
                          </svg>
                        )}
                      </span>
                    </div>
                  </div>
                  <p className="bz-prac-tile-text" lang="en">{item.preview}</p>
                  <span className="bz-prac-tile-cue">{item.cueLabel}</span>
                </article>
              )
            })}
          </div>
        </section>
      ) : (
        current && (
          <section className="bz-dk-main bz-drill-card" aria-label="Spoken mouth-movement drill">
            <div className="bz-drill-top">
              <button
                type="button"
                className="bz-text-link"
                onClick={() => {
                  audio.stop()
                  setDrilling(false)
                }}
              >
                &lt; {ui.changeSelection}
              </button>
              <span className="bz-part-badge">
                {safeCursor + 1} / {activeDeck.length}
              </span>
            </div>

            <div className="bz-drill-body has-art">
              <div className="bz-drill-stage">
                {current.kind === 'formula' ? (
                  <SpokenFormulaRow
                    key={current.id}
                    formula={current.formula}
                    audio={audio}
                    compact
                    masked={hideText}
                    onMatchesRecordedChange={setFormulaMatchesAudio}
                    ui={ui}
                    locale={lessonLocale?.formulas?.[current.id]}
                  />
                ) : (
                  <div className="bz-formula-row is-compact">
                    <div className="bz-formula-top">
                      <span className="bz-formula-sit">{current.cueLabel}</span>
                    </div>
                    <p className="bz-formula-line" lang="en">
                      {hideText ? (
                        <span className="bz-formula-mask">{ui.hideTextHint}</span>
                      ) : (
                        <InlineRuns runs={current.phrase.runs} />
                      )}
                    </p>
                  </div>
                )}
              </div>

              <figure className={`bz-dk-art bz-drill-art is-tone-${lesson.illustration.tone}`}>
                <img
                  src={resolveAsset(lesson.illustration.src)}
                  alt={lesson.illustration.alt}
                  loading="eager"
                />
              </figure>
            </div>

            <div className="bz-drill-controls">
              {canPlayCurrent && (
                <>
                  <button
                    type="button"
                    className={`bz-drill-btn${isPlaying && !isLooping ? ' is-active' : ''}`}
                    onClick={() => audio.playCue(current.cueId)}
                  >
                    <span>{isPlaying && !isLooping ? ui.stop : ui.listen}</span>
                  </button>
                  <button
                    type="button"
                    className={`bz-drill-btn${isLooping ? ' is-active' : ''}`}
                    aria-pressed={isLooping}
                    onClick={() => audio.toggleLoopCue(current.cueId, 1800)}
                  >
                    <span>{isLooping ? ui.looping : ui.loopShadow}</span>
                  </button>

                  <div className="bz-speed-group" role="group" aria-label="Speech speed">
                    {RATES.map((r) => (
                      <button
                        key={r.value}
                        type="button"
                        className={audio.rate === r.value ? 'is-active' : ''}
                        onClick={() => audio.setRate(r.value)}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </>
              )}

              <button
                type="button"
                className={`bz-drill-btn${hideText ? ' is-active' : ''}`}
                aria-pressed={hideText}
                onClick={() => setHideText((v) => !v)}
              >
                {hideText ? ui.showText : ui.hideText}
              </button>

              <button
                type="button"
                className={`bz-drill-btn bz-rec-btn${voiceState.status === 'recording' ? ' is-rec' : ''}`}
                onClick={() => void voiceRef.current?.toggleRecord()}
              >
                {voiceState.status === 'recording'
                  ? ui.stopRecording
                  : voiceState.status === 'micRequest'
                    ? ui.allowMic
                    : ui.recordVoice}
              </button>

              {voiceState.hasClip && (
                <button
                  type="button"
                  className={`bz-drill-btn${voiceState.status === 'playing' ? ' is-active' : ''}`}
                  onClick={() => voiceRef.current?.togglePlayback()}
                >
                  {voiceState.status === 'playing' ? ui.stopTake : ui.hearYourVoice}
                </button>
              )}
            </div>

            {voiceState.status === 'micDenied' && (
              <p className="bz-voice-msg">{ui.micDenied}</p>
            )}
            {voiceState.status === 'micUnavailable' && (
              <p className="bz-voice-msg">{ui.micUnavailable}</p>
            )}

            <div className="bz-drill-foot">
              <div className="bz-rating-bar" role="group" aria-label="Self-check rating">
                {(
                  [
                    ['repeat', ui.rateRepeat],
                    ['smoother', ui.rateSmoother],
                    ['ready', ui.rateReady],
                  ] as const
                ).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    className={`bz-rate-pill is-${val}${ratings[current.id] === val ? ' is-picked' : ''}`}
                    onClick={() => setRatings((prev) => ({ ...prev, [current.id]: val }))}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="bz-footer-actions">
                <button
                  type="button"
                  className="bz-secondary-btn"
                  disabled={safeCursor === 0}
                  onClick={() => setCursor((i) => Math.max(0, i - 1))}
                >
                  {ui.previous}
                </button>
                {safeCursor < activeDeck.length - 1 ? (
                  <button
                    type="button"
                    className="bz-primary-btn"
                    onClick={() => setCursor((i) => Math.min(activeDeck.length - 1, i + 1))}
                  >
                    {ui.next}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="bz-primary-btn"
                    onClick={() => setDrilling(false)}
                  >
                    {ui.doneDrilling}
                  </button>
                )}
              </div>
            </div>
          </section>
        )
      )}

      {quickChecks.length > 0 && (
        <section className="bz-dk-main" aria-label={ui.quickCheckTitle}>
          <div className="bz-dk-head">
            <span className="bz-step-num" aria-hidden="true">?</span>
            <h2>{ui.quickCheckTitle}</h2>
          </div>
          <div className="bz-quick-checks">
            {quickChecks.map((q) => {
              const picked = state.choicePicks[q.id]
              return (
                <div key={q.id} className="bz-quick-q">
                  <p className="bz-dk-explain">{q.context}</p>
                  <strong className="bz-quick-prompt">{q.question}</strong>
                  <div className="bz-q-options">
                    {(q.options ?? []).map((opt) => {
                      const selected = picked === opt.id
                      const cls = selected
                        ? opt.correct
                          ? 'bz-q-opt is-right'
                          : 'bz-q-opt is-wrong'
                        : 'bz-q-opt'
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          className={cls}
                          onClick={() =>
                            updateState((prev) => ({
                              ...prev,
                              choicePicks: { ...prev.choicePicks, [q.id]: opt.id },
                            }))
                          }
                        >
                          <span lang="en">{opt.text}</span>
                          {selected && <span className="bz-q-feedback">{opt.feedback}</span>}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
