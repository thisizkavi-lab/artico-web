// Interview Rehearsal Studio room: seated 3D interviewer, question prompt & follow-up,
// optional collapsible personal cue card, and local-only audio/video recording controls.

import StudioAvatar from './StudioAvatar'
import StudioMedia from './StudioMedia'

export default function RehearsalStudio({
  japanese,
  question,
  pathwayName,
  followUp,
  followUpAudioSrc,
  draft,
  cues: rawCues,
  headingRef,
  backHref,
  notesHref,
  sessionKey,
  audioSrc,
  initialCueMode = 'draft',
}) {
  const t = (en, ja) => (japanese ? ja : en)
  const icon = (d, size = 18) => (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      stroke="currentColor"
      strokeWidth={1.65}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  )
  const back = 'M19 12H5m6-6-6 6 6 6'
  const folder = 'M3.5 7V5.5h6l2.2 2H20v11.8H3.5z'
  const notes = 'M6 3.5h12.5v17H6zM3.8 7h4m-4 4h4m-4 4h4M10 8h5.3m-5.3 4h5.3'
  const eye = 'M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6ZM14.2 12a2.2 2.2 0 1 0-4.4 0 2.2 2.2 0 0 0 4.4 0Z'
  const arrow = 'M4 12h15m-6-6 6 6-6 6'

  const text = draft || ''
  const hasDraft = Boolean(text.trim())
  const cues = (rawCues || []).filter((c) => typeof c === 'string' && c.trim().length > 0)
  const hasCues = cues.length > 0
  const mode = initialCueMode === 'cues' && hasCues ? 'cues' : hasDraft ? 'draft' : 'cues'
  const open = initialCueMode !== 'hidden' && (hasDraft || hasCues)

  const hideInterviewer = (ev) => {
    const btn = ev.currentTarget
    const stage = btn.closest('.ars-stage')
    if (!stage) return
    const hidden = stage.dataset.visual !== 'off'
    stage.dataset.visual = hidden ? 'off' : 'on'
    const scene = stage.querySelector('[data-ars-interviewer]')
    const quiet = stage.querySelector('.ars-audio-scene')
    if (scene) scene.hidden = hidden
    if (quiet) quiet.hidden = !hidden
    btn.setAttribute('aria-expanded', String(!hidden))
    const label = btn.querySelector('[data-ars-toggle-label]')
    if (label) label.textContent = hidden ? t('Show interviewer', '面接官を表示') : t('Hide interviewer', '面接官を非表示')
  }

  const chooseMode = (ev) => {
    const input = ev.currentTarget
    const pad = input.closest('.ars-pad')
    if (!pad || !input.checked) return
    pad.dataset.mode = input.value
    pad.querySelectorAll('[data-ars-mode-panel]').forEach((el) => {
      el.hidden = el.dataset.arsModePanel !== input.value
    })
  }

  return (
    <section
      key={sessionKey}
      className="ars-room"
      data-studio-room="true"
      aria-labelledby="ars-room-title"
    >
      <div className="ars-room-inner">
        <header className="ars-room-heading">
          <div className="ars-title-block">
            <p className="ars-track">{pathwayName}</p>
            <h1 id="ars-room-title" ref={headingRef} tabIndex={-1}>
              {t('Rehearsal Studio', 'リハーサルスタジオ')}
            </h1>
          </div>
          <nav className="ars-route" aria-label={t('Leave the studio', 'スタジオを退出')}>
            <a href={backHref}>
              {icon(back, 15)}
              {t('Edit my answer', '回答を編集')}
            </a>
            <a href={notesHref}>
              {icon(folder, 16)}
              {t('My answer notes', '回答ノート')}
            </a>
          </nav>
        </header>

        <div className="ars-layout">
          <div className="ars-main">
            <div className="ars-stage" data-visual="on">
              <div className="ars-stage-frame" data-split="false">
                <figure className="ars-partner-pane">
                  <div className="ars-stage-scene" id="ars-interviewer-view" data-ars-interviewer="true">
                    <StudioAvatar japanese={japanese} sessionKey={sessionKey} />
                  </div>
                  <div className="ars-audio-scene" hidden>
                    <div className="ars-wave" aria-hidden="true">
                      {Array.from({ length: 9 }, (_, i) => (
                        <i key={i} />
                      ))}
                    </div>
                    <span>{t('Voice only', '音声のみ')}</span>
                  </div>
                  <figcaption className="ars-speaker-name">
                    <i aria-hidden="true" />
                    {t('Interviewer', '面接官')}
                  </figcaption>
                </figure>
                <figure className="ars-self-pane" hidden>
                  <video
                    className="ars-self-video"
                    data-ars-self-video="true"
                    autoPlay
                    muted
                    playsInline
                    aria-label={t('Your camera preview', '自分の映像')}
                  />
                  <figcaption className="ars-speaker-name">{t('You', 'あなた')}</figcaption>
                </figure>
                <button
                  type="button"
                  className="ars-visual-switch"
                  aria-expanded={true}
                  aria-controls="ars-interviewer-view"
                  onClick={hideInterviewer}
                >
                  {icon(eye, 16)}
                  <span data-ars-toggle-label="true">{t('Hide interviewer', '面接官を非表示')}</span>
                </button>
              </div>
            </div>

            <div className="ars-caption" id="ars-active-prompt">
              <span className="ars-caption-label">{t('Your question', '今回の質問')}</span>
              <p lang="en" dir="auto">{question}</p>
            </div>

            <StudioMedia
              japanese={japanese}
              question={question}
              sessionKey={sessionKey}
              audioSrc={audioSrc}
              followUp={followUp}
              followUpAudioSrc={followUpAudioSrc}
            />
          </div>

          <aside className="ars-aside" aria-label={t('Notes for this question', 'この質問用のメモ')}>
            <details className="ars-pad" open={open || undefined} data-mode={mode}>
              <summary className="ars-pad-head">
                <span className="ars-pad-title">
                  {icon(notes, 19)}
                  {t('My cue card', 'ヒントカード')}
                </span>
                <span className="ars-pad-toggle" aria-hidden="true">
                  {icon('m7 10 5 5 5-5', 17)}
                </span>
              </summary>
              <div className="ars-pad-inside">
                {hasDraft && hasCues && (
                  <div
                    className="ars-pad-tabs"
                    role="group"
                    aria-label={t('What to show on the cue card', 'ヒントカードに表示するもの')}
                  >
                    {['draft', 'cues'].map((v) => (
                      <label key={v} className="ars-mode">
                        <input
                          type="radio"
                          name="ars-note-view"
                          value={v}
                          defaultChecked={mode === v}
                          onChange={chooseMode}
                        />
                        <span>{v === 'draft' ? t('Full answer', '回答全文') : t('Cue words', 'ヒント')}</span>
                      </label>
                    ))}
                  </div>
                )}

                {!hasDraft && !hasCues && (
                  <div className="ars-blank">
                    <p>
                      {t(
                        'No notes for this question yet. You can still practise aloud.',
                        'この質問にはまだメモがありません。そのまま声に出して練習できます。',
                      )}
                    </p>
                    <a href={backHref}>
                      {t('Write an answer', '回答を書く')}
                      {icon(arrow, 15)}
                    </a>
                  </div>
                )}

                {hasDraft && (
                  <div
                    className="ars-writing"
                    data-ars-mode-panel="draft"
                    hidden={mode !== 'draft'}
                    tabIndex={0}
                    aria-label={t('Your saved answer', '保存した回答')}
                  >
                    <p dir="auto">{text}</p>
                  </div>
                )}

                {hasCues && (
                  <div
                    className="ars-writing"
                    data-ars-mode-panel="cues"
                    hidden={mode !== 'cues'}
                    tabIndex={0}
                    aria-label={t('Your saved cue words', '保存したヒント')}
                  >
                    <ol className="ars-cues">
                      {cues.map((c, i) => (
                        <li key={`cue-${i}`} dir="auto">
                          {c}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </details>
          </aside>
        </div>
      </div>
    </section>
  )
}
