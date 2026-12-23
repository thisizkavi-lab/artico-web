// Contextual side lexicon notebook for Answer Builder.

export default function DeskLexicon({
  japanese,
  mode,
  phrases,
  suggestions,
  groups,
  setMode,
  insertPhrase,
  savePhrase,
  removePhrase,
}) {
  const t = (en, ja) => (japanese ? ja : en)
  const glyph = (d, n = 17) => (
    <svg
      width={n}
      height={n}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.65}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={d} />
    </svg>
  )
  const notebook =
    'M6.5 3.5h11.2a1.8 1.8 0 0 1 1.8 1.8v13.2H7.2a2.3 2.3 0 0 0 0 4h12.3M5 19.2V5.1a1.6 1.6 0 0 1 1.5-1.6Zm4-0.1V4m3 3h4m-4 3h3'
  const bookmark = 'M7 4h10v16l-5-3.3L7 20V4Z'
  const expand = 'M13 5h6v6m0-6-6 6M5 13v6h6m-6 0 6-6'
  const shrink = 'M19 11h-6V5m0 6 6-6M5 13h6v6m-6 0 6-6'
  const folded = mode === 'closed'
  const large = mode === 'expanded'
  const norm = (v) => v.trim().replace(/\s+/g, ' ').toLocaleLowerCase('en')
  const distinct = (a) => {
    const seen = new Set()
    return a.filter((v) => {
      const k = norm(v)
      if (!k || seen.has(k)) return false
      seen.add(k)
      return true
    })
  }
  const saved = distinct(phrases)
  const keys = new Set(saved.map(norm))
  const suggested = distinct(suggestions).filter((v) => !keys.has(norm(v)))
  const context = (groups || [])
    .map((group) => ({ label: group.label, items: distinct(group.items).filter((v) => !keys.has(norm(v))) }))
    .filter((g) => g.items.length)

  const renderRow = (v, isSaved) => (
    <li key={norm(v)} className="dl-row">
      <button
        type="button"
        className="dl-insert"
        title={t('Insert into answer', '回答に挿入')}
        aria-label={`${t('Insert into answer: ', '回答に挿入：')}${v}`}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => insertPhrase(v)}
      >
        <span dir="auto">{v}</span>
        <span className="dl-insertmark" aria-hidden="true">↗</span>
      </button>
      <button
        type="button"
        className="dl-icon dl-bookmark"
        data-saved={isSaved}
        aria-label={`${isSaved ? t('Remove saved phrase: ', '保存した表現を削除：') : t('Save to Lexicon: ', '表現ノートに保存：')}${v}`}
        title={`${isSaved ? t('Remove saved phrase: ', '保存した表現を削除：') : t('Save to Lexicon: ', '表現ノートに保存：')}${v}`}
        onClick={() => (isSaved ? removePhrase(v) : savePhrase(v))}
      >
        {glyph(bookmark)}
      </button>
    </li>
  )

  const renderGroup = (values, label, isSaved) => {
    const limit = large ? 7 : isSaved ? 3 : 2
    return (
      <div key={label} className="dl-group">
        <h4>
          {label}
          {isSaved && <span className="dl-count">{String(values.length)}</span>}
        </h4>
        {values.length ? (
          <ul>{values.slice(0, limit).map((v) => renderRow(v, isSaved))}</ul>
        ) : (
          <p className="dl-empty">
            {t('Keep a phrase you’d like to use again.', 'また使いたい表現をここに保存できます。')}
          </p>
        )}
        {values.length > limit && (
          <details className="dl-more">
            <summary>
              {t(`Show ${values.length - limit} more`, `残り${values.length - limit}件を表示`)}
            </summary>
            <ul>{values.slice(limit).map((v) => renderRow(v, isSaved))}</ul>
          </details>
        )}
      </div>
    )
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const input = form.elements.namedItem('phrase')
    const value = String(new FormData(form).get('phrase') ?? '').trim()
    if (!value) {
      input?.focus()
      return
    }
    if (keys.has(norm(value))) {
      input?.setCustomValidity(t('Already in your Lexicon.', 'この表現はすでに保存されています。'))
      input?.reportValidity()
      return
    }
    savePhrase(value)
    form.reset()
    input?.focus()
  }

  const toggleLabel = folded ? t('Open Lexicon', '表現ノートを開く') : t('Minimize Lexicon', '表現ノートを閉じる')
  const resizeLabel = large ? t('Use compact notebook', '小さく表示') : t('Expand notebook', '大きく表示')

  return (
    <aside className="desk-lexicon" data-mode={mode} aria-label={t('Lexicon', '表現ノート')}>
      <div className="dl-head">
        <button
          className="dl-toggle"
          type="button"
          aria-label={toggleLabel}
          aria-expanded={!folded}
          aria-controls="artico-lexicon-body"
          title={toggleLabel}
          onClick={() => setMode(folded ? 'compact' : 'closed')}
        >
          {glyph(notebook, 20)}
          <span>{t('Lexicon', '表現ノート')}</span>
          {glyph(folded ? 'm9 6 6 6-6 6' : 'm7 14 5-5 5 5', 13)}
        </button>
        {!folded && (
          <button
            type="button"
            className="dl-icon"
            aria-label={resizeLabel}
            title={resizeLabel}
            aria-pressed={large}
            onClick={() => setMode(large ? 'compact' : 'expanded')}
          >
            {glyph(large ? shrink : expand)}
          </button>
        )}
      </div>
      <div id="artico-lexicon-body" className="dl-body" hidden={folded}>
        <p className="dl-hint">
          {t('Pick a phrase to insert it where you’re writing.', '表現を選ぶと、回答のカーソル位置に挿入されます。')}
        </p>
        {context.length ? (
          <section className="dl-context" aria-label={t('For this question', 'この質問で使える表現')}>
            <h3>
              {t('For this question', 'この質問で使える表現')}
              <span className="dl-count">
                {String(context.reduce((n, g) => n + g.items.length, 0))}
              </span>
            </h3>
            {context.map((g) => renderGroup(g.items, g.label, false))}
          </section>
        ) : suggested.length ? (
          renderGroup(suggested, t('For this question', 'この質問で使える表現'), false)
        ) : null}
        {renderGroup(saved, t('Saved phrases', '保存した表現'), true)}
      </div>
      <form className="dl-form dl-foot" onSubmit={onSubmit} hidden={folded}>
        <label htmlFor="artico-lexicon-custom">{t('Add your own phrase', '表現を追加する')}</label>
        <div className="dl-field">
          <input
            id="artico-lexicon-custom"
            type="text"
            name="phrase"
            maxLength={240}
            required
            autoComplete="off"
            placeholder={t('A word or phrase…', '単語やフレーズ…')}
            onInput={(e) => e.currentTarget.setCustomValidity('')}
          />
          <button
            type="submit"
            aria-label={t('Save phrase', '表現を保存')}
            title={t('Save phrase', '表現を保存')}
          >
            {glyph('M5 12h14m-7-7v14', 17)}
          </button>
        </div>
      </form>
    </aside>
  )
}
