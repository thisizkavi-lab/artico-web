// Answer Builder Writing Desk: ruled-line editor, optional Freeform / Guided / Custom outline,
// collapsible contextual Lexicon with caret insertion, Sketchpad, and Save note / Rehearse actions.

import { articoDeskGuidance } from './deskGuidance'
import { articoInterviewLanguage } from './interviewLanguage'
import { spaceText } from './MySpaceWorkspace'
import DeskLexicon from './DeskLexicon'
import DeskSketch from './DeskSketch'

export default function WritingDesk({
  question,
  pathwayName,
  pathway,
  aim,
  japanese,
  draft,
  draftRef,
  headingRef,
  family,
  notes,
  outlines,
  savedPhrases,
  suggestedPhrases,
  deskMode,
  lexiconMode,
  sketchOpen,
  sketchStrokes,
  customLabels,
  customNotes,
  setDraft,
  setNote,
  setCustomLabel,
  setCustomNote,
  setDeskMode,
  setLexiconMode,
  setSketchOpen,
  setSketchStrokes,
  insertPhrase,
  saveSelection,
  savePhrase,
  removePhrase,
  rehearse,
  rehearseWithout,
  canSave,
  status,
  backHref,
  notesHref,
  savedNote,
  saveNote,
}) {
  const t = (en, ja) => (japanese ? ja : en)
  const icon = (path, size = 18) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      stroke="currentColor"
      fill="none"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} />
    </svg>
  )
  const arrow = 'M4 12h15m-6-6 6 6-6 6'
  const pen = 'm14 5 5 5m-15 10 4.7-1 11.1-11.1a2.4 2.4 0 0 0-3.4-3.4L5.3 15.6 4 20Z'
  const layers = 'M6 3.8h9.5L19 7.3v12.9H6z M14.9 3.8v4h4 M9.2 11.8h6.6m-6.6 3.7h4.6'
  const sketch =
    'm3.7 15.3 4.9-9.1c1.6-2.8 3.8-.4 2.4 2.1l-3.5 7.1c-.9 1.8.6 2.5 2 .9l4.6-5.4c1.2-1.5 2.9-.6 2.2 1.2l-1 2.7c-.6 1.5.1 2.2 1.4 1.4l3.7-2.4'
  const back = 'M19 12H5m6 6-6-6 6-6'
  const bookmark = 'M6 3.7h12v16.6l-6-4.1-6 4.1V3.7Z'

  const guide = articoDeskGuidance(family, japanese)
  const language = articoInterviewLanguage(pathway, family, question, japanese)
  const count = (draft.trim().match(/\S+/g) || []).length
  const custom = deskMode === 'custom'
  const customAvailable = Boolean(setCustomLabel && setCustomNote)
  const labels = custom ? Array.from({ length: 3 }, (_, i) => customLabels?.[i] ?? '') : outlines
  const activeNotes = custom ? customNotes ?? [] : notes
  const hasDraft = Boolean(draft.trim())
  const hasCues = activeNotes.some((note) => Boolean(note?.trim()))
  const hasWork =
    hasDraft ||
    hasCues ||
    sketchStrokes.length > 0 ||
    notes.some((v) => Boolean(v?.trim())) ||
    Boolean(customNotes?.some((v) => Boolean(v?.trim())))
  const help =
    (!canSave
      ? t(
          'This browser can’t save edits. Copy your answer before closing.',
          'このブラウザーでは保存できません。閉じる前に回答をコピーしてください。',
        )
      : status) || ''

  const jumpTo = (id) => {
    const target = document.getElementById(id)
    if (target) {
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'nearest' })
    }
  }

  const onMode = (event) => {
    const v = event.currentTarget.value
    if (v === 'freeform' || v === 'outline' || (customAvailable && v === 'custom')) {
      setDeskMode(v)
    }
  }

  return (
    <section className="awd-desk" aria-labelledby="awd-question">
      <header className="awd-header">
        <div className="awd-where">
          <a className="awd-back" href={backHref}>
            {icon(back, 15)}
            {t('Change question', '質問を選び直す')}
          </a>
          <span className="awd-divider" aria-hidden="true"> / </span>
          <span className="awd-path">
            {t('Answer Builder', '回答づくり')} · {spaceText(japanese, pathwayName)}
          </span>
        </div>
        <h1 id="awd-question" lang="en" ref={headingRef} tabIndex={-1}>
          {question}
        </h1>
        {aim && (
          <p className="awd-aim" lang="en">
            {aim}
          </p>
        )}
      </header>

      <div className="awd-body" data-pad={lexiconMode}>
        <div className="awd-main">
          <details className="awd-guideline" open>
            <summary>
              {icon(layers, 16)}
              {t('What to cover', '答えに入れる要点')}
            </summary>
            <ol>
              {language.guideline.map((point, i) => (
                <li key={i}>
                  <span className="awd-guide-index" aria-hidden="true">
                    {String(i + 1)}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ol>
          </details>

          <div className="awd-paper">
            <div className="awd-paper-top">
              <label htmlFor="iar-draft">
                {icon(pen, 16)}
                {t('Your answer', '自分の回答')}
              </label>
              <div className="awd-select-wrap">
                <select
                  id="awd-outline-mode"
                  className="awd-select"
                  value={deskMode}
                  onChange={onMode}
                  aria-label={t('Choose an outline or write freeform', 'アウトラインを選ぶ、または自由に書く')}
                >
                  <option value="freeform">{t('Freeform', '自由に書く')}</option>
                  <option value="outline">{t('Guided outline', 'ガイドを使う')}</option>
                  {customAvailable && <option value="custom">{t('My own outline', '自分のアウトライン')}</option>}
                </select>
                {icon('m6 9 6 6 6-6', 14)}
              </div>
            </div>

            <textarea
              id="iar-draft"
              className="awd-draft"
              dir="auto"
              ref={draftRef}
              rows={7}
              spellCheck
              value={draft}
              placeholder={guide.freeformHint || t('How would you say it in person?', '実際の面接なら、どう答えますか？')}
              onChange={(e) => setDraft(e.currentTarget.value)}
            />

            <div className="awd-paper-foot">
              <button
                type="button"
                className="awd-sketch-toggle"
                aria-controls="awd-sketch-area"
                aria-expanded={sketchOpen}
                onClick={() => setSketchOpen(!sketchOpen)}
              >
                {icon(sketch, 19)}
                {t('Sketchpad', 'スケッチ')}
                {sketchStrokes.length > 0 && (
                  <span className="awd-ink-dot" aria-label={t('Contains a sketch', 'スケッチあり')} />
                )}
                {icon(sketchOpen ? 'm7 14 5-5 5 5' : 'm7 10 5 5 5-5', 13)}
              </button>

              {saveSelection && hasDraft && (
                <button
                  type="button"
                  className="awd-save-selection"
                  title={t('Add the selected words to your Lexicon', '選んだ言葉を表現ノートに追加')}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={saveSelection}
                >
                  {icon(bookmark, 15)}
                  {t('Save selected words', '選んだ表現を保存')}
                </button>
              )}

              <div className="awd-mobile-tools">
                <button
                  type="button"
                  onClick={() => {
                    if (lexiconMode === 'closed') setLexiconMode('compact')
                    requestAnimationFrame(() => jumpTo('awd-lex'))
                  }}
                >
                  {t('Lexicon', '表現ノート')}
                </button>
                {deskMode !== 'freeform' && (
                  <button type="button" onClick={() => jumpTo('awd-outline-title')}>
                    {t('Edit outline', '構成を編集')}
                  </button>
                )}
              </div>
            </div>
          </div>

          <div id="awd-sketch-area" className="awd-sketch-slot" hidden={!sketchOpen}>
            {sketchOpen && (
              <DeskSketch japanese={japanese} strokes={sketchStrokes} setStrokes={setSketchStrokes} />
            )}
          </div>

          <div className="awd-action-row">
            <button type="button" className="awd-primary" onClick={hasDraft || hasCues ? rehearse : rehearseWithout}>
              {hasDraft
                ? t('Rehearse now', '今すぐ練習する')
                : hasCues
                  ? t('Rehearse from cues', 'ヒントで練習する')
                  : t('Try it aloud', '声に出してみる')}
              {icon(arrow, 16)}
            </button>

            {hasWork && (
              <button type="button" className="awd-note-save" onClick={saveNote}>
                {icon(bookmark, 16)}
                {savedNote ? t('Saved note', '保存済みのノート') : t('Save note', 'ノートを保存')}
              </button>
            )}

            {(hasDraft || hasCues) && (
              <button type="button" className="awd-secondary" onClick={rehearseWithout}>
                {t('Without notes', 'メモなしで')}
              </button>
            )}

            {hasDraft && (
              <span className="awd-word-count" aria-live="off">
                {t(`${count} ${count === 1 ? 'word' : 'words'}`, `${count} 語`)}
              </span>
            )}
          </div>

          <p className={!canSave ? 'awd-status awd-warning' : 'awd-status'} role="status">
            {help}
          </p>

          {savedNote && (
            <a className="awd-notes-link" href={notesHref}>
              {t('View my notes', 'マイノートを見る')}
              {icon(arrow, 14)}
            </a>
          )}
        </div>

        <aside className="awd-side" aria-label={t('Writing tools', '回答づくりのツール')}>
          <div id="awd-lex" className="awd-lex-slot" tabIndex={-1}>
            <DeskLexicon
              japanese={japanese}
              mode={lexiconMode}
              phrases={savedPhrases}
              suggestions={suggestedPhrases}
              groups={language.groups}
              setMode={setLexiconMode}
              insertPhrase={insertPhrase}
              savePhrase={savePhrase}
              removePhrase={removePhrase}
            />
          </div>

          {deskMode !== 'freeform' && (
            <section className="awd-outline" aria-labelledby="awd-outline-title">
              <div className="awd-outline-head">
                {icon(layers, 17)}
                <h2 id="awd-outline-title" tabIndex={-1}>
                  {custom ? t('My outline', '自分のアウトライン') : guide.label}
                </h2>
              </div>
              <div className="awd-cues">
                <p className="awd-outline-hint">
                  {custom ? t('Name each step. Jot a cue beneath it.', '各ステップに名前をつけ、その下にヒントを書きましょう。') : guide.description}
                </p>
                {labels.map((label, i) => {
                  const id = `awd-cue-${i}`
                  const promptId = `awd-prompt-${i}`
                  return (
                    <div key={`${custom ? 'custom-' : 'guided-'}${i}`} className="awd-cue">
                      <div className="awd-cue-title">
                        <span className="awd-cue-number" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {custom ? (
                          <input
                            id={promptId}
                            type="text"
                            className="awd-cue-name"
                            value={label}
                            autoComplete="off"
                            maxLength={100}
                            aria-label={`${t('Name for outline step ', 'ステップ名 ')}${i + 1}`}
                            placeholder={t('Name this step', 'ステップ名')}
                            onChange={(e) => setCustomLabel?.(i, e.currentTarget.value)}
                          />
                        ) : (
                          <label lang="en" htmlFor={id}>
                            {label}
                          </label>
                        )}
                      </div>
                      <textarea
                        id={id}
                        dir="auto"
                        rows={2}
                        value={activeNotes[i] ?? ''}
                        placeholder={t('A few cue words…', 'キーワードをメモ…')}
                        aria-label={custom ? `${label.trim() || `${t('Step ', 'ステップ ')}${i + 1}`}${t(' – cue', 'のヒント')}` : undefined}
                        onChange={(e) => {
                          const val = e.currentTarget.value
                          if (custom) setCustomNote?.(i, val)
                          else setNote(i, val)
                        }}
                      />
                    </div>
                  )
                })}
              </div>
            </section>
          )}
        </aside>
      </div>
    </section>
  )
}
