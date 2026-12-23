// Original, read-only worked examples for Résumé/CV, Cover letter, and Statement of purpose.

import { articoDocExamples } from './documentExampleData'

export default function DocumentExampleView({ template, ja, openDefault = false, editorId }) {
  const example = articoDocExamples[template.id]
  if (!example) return null

  const t = (en, jp) => (ja ? jp : en)
  const local = (p) => (ja ? p.ja : p.en)
  const lang = ja ? 'ja' : 'en'
  const id = 'adex-' + editorId.replace(/[^A-Za-z0-9_-]/g, '-')
  const numbered = (i) => String(i).padStart(2, '0')

  const select = (event, n) => {
    const trigger = event.currentTarget
    const root = trigger.closest('.adex-root')
    if (!root) return
    root.querySelectorAll('.adex-line-button').forEach((b) =>
      b.setAttribute('aria-pressed', String(b.dataset.adexIndex === String(n))),
    )
    root.querySelectorAll('.adex-note').forEach((note) => {
      note.hidden = note.dataset.adexIndex !== String(n)
    })
    const visible = root.querySelector('.adex-note:not([hidden])')
    const announce = root.querySelector('.adex-announcement')
    if (announce && visible) announce.textContent = visible.textContent || ''
  }

  const start = (event) => {
    const root = event.currentTarget.closest('.adex-root')
    const heading = document.getElementById(editorId)
    if (!heading) return
    if (root) root.open = false
    for (let el = heading.parentElement; el; el = el.parentElement) {
      if (el instanceof HTMLDetailsElement) el.open = true
    }
    if (!heading.hasAttribute('tabindex') && !heading.matches('input,textarea,select,button,a[href]')) {
      heading.tabIndex = -1
    }
    window.requestAnimationFrame(() => {
      if (!heading.isConnected) return
      heading.focus({ preventScroll: true })
      heading.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
  }

  let count = 0
  const hasNotes = example.groups.some((g) => g.lines.some((line) => Boolean(line.note)))

  return (
    <details
      key={template.id}
      className="adex-root"
      id={`${id}-example`}
      open={openDefault}
      onToggle={(e) =>
        document
          .getElementById(editorId.replace(/-outline$/, '') + '-example-toggle')
          ?.setAttribute('aria-expanded', String(e.currentTarget.open))
      }
    >
      <summary className="adex-summary">
        <span className="adex-summary-glyph" aria-hidden="true" />
        <span>{t('An annotated example', '注釈つきの見本')}</span>
      </summary>
      <div className="adex-body">
        <div className="adex-intro">
          <div>
            <p className="adex-kicker">{t('The situation', '応募の場面')}</p>
            <p className="adex-context">{local(example.context)}</p>
          </div>
          <button type="button" className="adex-start" onClick={start}>
            {t('Start my own', '自分の書類を書く')}
            <span aria-hidden="true">→</span>
          </button>
        </div>
        {hasNotes && (
          <p className="adex-direction">
            {t('Select an underlined line to read its note.', '下線のある箇所を選ぶと、その表現のねらいが読めます。')}
          </p>
        )}
        <article className="adex-mat" aria-label={t('Example document', '書類の見本')}>
          <div className="adex-doc-head" lang="en">
            <h3 className="adex-doc-name">{example.name}</h3>
            {example.contact && <p className="adex-doc-contact">{example.contact}</p>}
          </div>
          {example.groups.map((g, gi) => (
            <section key={`g${gi}`} className="adex-group">
              {g.heading && (
                <h4 className="adex-group-heading" lang="en">
                  {g.heading}
                </h4>
              )}
              {g.lines.map((line, li) => {
                if (!line.note) {
                  return (
                    <p key={`l${li}`} className="adex-plain" lang="en">
                      {line.text}
                    </p>
                  )
                }
                const n = ++count
                const bi = `${id}-passage-${n}`
                const ni = `${id}-note-${n}`
                const label = line.label ? local(line.label) : t('Why this line works', 'この一文の役割')
                return (
                  <div key={`l${li}`} className="adex-annotated">
                    <p className="adex-passage" lang="en">
                      <button
                        type="button"
                        id={bi}
                        className="adex-line-button"
                        data-adex-index={n}
                        aria-pressed={n === 1}
                        aria-controls={ni}
                        aria-label={`${line.text} (${t('Note ', '注釈 ')}${n})`}
                        onClick={(e) => select(e, n)}
                      >
                        <span className="adex-ink">{line.text}</span>
                        <sup aria-hidden="true">{String(n)}</sup>
                      </button>
                    </p>
                    <aside
                      id={ni}
                      className="adex-note"
                      data-adex-index={n}
                      hidden={n !== 1}
                      lang={lang}
                      aria-label={`${t('Margin note ', '注釈 ')}${n}`}
                    >
                      <div className="adex-note-body">
                        <div className="adex-note-title">
                          <span aria-hidden="true">{numbered(n)}</span>
                          <strong>{label}</strong>
                        </div>
                        <p>{local(line.note)}</p>
                      </div>
                    </aside>
                  </div>
                )
              })}
            </section>
          ))}
        </article>
        <span className="adex-announcement" role="status" aria-live="polite" aria-atomic="true" lang={lang} />
        {example.facts.length > 0 && (
          <details className="adex-facts">
            <summary>{t('The facts behind this example', 'この見本の前提')}</summary>
            <ul lang="en">
              {example.facts.map((fact, i) => (
                <li key={i}>{fact}</li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </details>
  )
}
