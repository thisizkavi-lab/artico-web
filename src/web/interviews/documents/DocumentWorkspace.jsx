// Left editor / right live Typst PDF document workspace for Résumé/CV, Cover letter, and SOP.

import { useCallback, useEffect, useRef } from 'react'
import { articoDocumentTemplates } from './documentTemplates'
import { articoDocLexicon } from './documentLexiconData'
import { articoDocumentTypstSource } from './documentTypstSource'
import { articoReadyDocumentPdf, articoSetDocumentPdf } from './documentPdfController'
import DocumentExampleView from './DocumentExampleView'

export default function DocumentWorkspace({ kind, japanese, career, updateCareer, questionHref, canSave }) {
  const ja = japanese
  const tr = (en, jp) => (ja ? jp : en)
  const pdfHostRef = useRef(null)

  const base = `articoDoc.v1.${kind}.`
  const read = (key) => (typeof career?.[key] === 'string' ? String(career[key]) : '')
  const put = (key, value) => updateCareer({ [key]: value })

  const choices = articoDocumentTemplates[kind]
  const selected = choices?.find((t) => t.id === read(base + 'format')) ?? choices?.[0]
  if (!selected) {
    return <p>{tr('No templates are available.', 'テンプレートがありません。')}</p>
  }

  const template = selected
  const prefix = `${base}${template.id}.`
  const fieldKey = (id) => `${prefix}field.${id}`
  const update = (key) => (e) => put(key, e.currentTarget.value)
  const pre = `adoc-${kind}-${template.id}`
  const target = read(prefix + 'target')
  const formats = [
    { id: 'classic', label: tr('Classic', 'クラシック'), description: tr('Serif · generous spacing', '明朝系・ゆとりのある余白') },
    { id: 'modern', label: tr('Modern', 'モダン'), description: tr('Sans-serif · quiet rules', 'ゴシック系・控えめな罫線') },
    { id: 'compact', label: tr('Compact', 'コンパクト'), description: tr('Sans-serif · tighter spacing', 'ゴシック系・コンパクトな行間') },
  ]
  const styleId = formats.find((f) => f.id === read(prefix + 'style'))?.id ?? 'classic'
  const statusKey = prefix + 'requirement'
  const requirements = [
    { id: '', text: tr('Not checked', '未確認') },
    { id: 'required', text: tr('Required', '必須') },
    { id: 'optional', text: tr('Optional', '任意') },
    { id: 'not-mentioned', text: tr('Not mentioned', '記載なし') },
    { id: 'do-not-send', text: tr('Do not send / a form instead', '提出不要・フォームに入力') },
  ]
  const requirement = read(statusKey)

  const displayHeading = (f) => {
    const names = {
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      skills: 'Skills',
      research: 'Research Experience',
      outputs: 'Publications & Presentations',
      teaching: 'Teaching, Service & Awards',
    }
    return names[f.id] ?? f.label
  }

  const jumpTo = (id) => () => {
    const x = document.getElementById(id)
    if (!x) return
    x.focus({ preventScroll: true })
    x.scrollIntoView({ block: 'start', behavior: 'instant' })
  }

  const splitBounds = (w) => [Math.max(32, (206 / w) * 100), Math.min(64, ((w - 230) / w) * 100)]
  const resizeSplit = (handle, pct) => {
    const pane = handle.closest('.adoc-workbench')
    if (!pane) return
    const w = pane.getBoundingClientRect().width
    if (w < 460) return
    const [lo, hi] = splitBounds(w)
    const value = Math.round(Math.min(Math.max(pct, lo), Math.max(lo, hi)) * 10) / 10
    pane.style.setProperty('--adoc-split', `${value}%`)
    handle.setAttribute('aria-valuemin', String(Math.round(lo)))
    handle.setAttribute('aria-valuemax', String(Math.round(Math.max(lo, hi))))
    handle.setAttribute('aria-valuenow', String(Math.round(value)))
    handle.setAttribute('aria-valuetext', `${tr('Editor width: ', '編集欄の幅：')}${Math.round(value)}%`)
  }

  const dragSplit = (e) => {
    const h = e.currentTarget
    const pane = h.closest('.adoc-workbench')
    if (!pane) return
    const rect = pane.getBoundingClientRect()
    if (rect.width > 0) resizeSplit(h, ((e.clientX - rect.left) / rect.width) * 100)
  }

  const splitKey = (e) => {
    const h = e.currentTarget
    const n = Number(h.getAttribute('aria-valuenow')) || 46
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Enter'].includes(e.key)) return
    e.preventDefault()
    resizeSplit(h, e.key === 'Home' ? 0 : e.key === 'End' ? 100 : e.key === 'Enter' ? 46 : n + (e.key === 'ArrowRight' ? 3 : -3))
  }

  const textField = (id) => read(fieldKey(id))
  const orderKey = prefix + 'section-order'
  const alternateOrder = template.id === 'professional-resume'
  const order = read(orderKey) === 'alternate' ? 'alternate' : 'default'
  const sections = template.fields
    .map((f) => ({
      id: f.id,
      text: textField(f.id).trim(),
      heading: kind === 'cv' && f.id !== 'contact' ? displayHeading(f) : '',
    }))
    .filter((section) => section.text)
  if (kind === 'cv' && order === 'alternate') {
    const ids = alternateOrder
      ? ['contact', 'education', 'experience', 'projects', 'skills']
      : ['contact', 'research', 'education', 'outputs', 'teaching']
    sections.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
  }
  const generated = sections
    .map((section) => (section.heading ? `${section.heading}\n${section.text}` : section.text))
    .join('\n\n')
  const manualKey = prefix + 'manual'
  const hasManual =
    Object.prototype.hasOwnProperty.call(career || {}, manualKey) && typeof career[manualKey] === 'string'
  const manual = hasManual ? read(manualKey) : generated
  const useManual = read(prefix + 'mode') === 'edited' && hasManual
  const out = useManual ? manual : generated
  const enterManual = () =>
    updateCareer({ [prefix + 'mode']: 'edited', ...(!hasManual ? { [manualKey]: generated } : {}) })
  const fileTitle = template.title
  const pageFormat = read(prefix + 'paper-size') === 'letter' ? 'letter' : 'a4'
  const legacy = kind === 'cv' || kind === 'letter' ? read(kind).trim() : ''
  const noticeId = `${pre}-notice`

  const togglePanel = (which) => (ev) => {
    const targetEl =
      which === 'example'
        ? document.getElementById(`adex-${pre}-outline-example`)
        : document.getElementById(`${pre}-brief`)
    if (!(targetEl instanceof HTMLDetailsElement)) return
    const otherEl =
      which === 'example'
        ? document.getElementById(`${pre}-brief`)
        : document.getElementById(`adex-${pre}-outline-example`)
    if (otherEl instanceof HTMLDetailsElement) otherEl.open = false
    targetEl.open = !targetEl.open
    ev.currentTarget.setAttribute('aria-expanded', String(targetEl.open))
  }

  const insertPhrase = (field, id, phrase) => {
    const input = document.getElementById(id)
    if (!(input instanceof HTMLTextAreaElement)) return
    const original = input.value
    const at = input.selectionEnd ?? original.length
    const before = original.slice(0, at)
    const after = original.slice(at)
    const left = before && !/\s$/.test(before) && !/^\p{P}/u.test(phrase) ? ' ' : ''
    const right = after && !/^\s|^[.,;:!?)]/.test(after) && !/[\s-]$/.test(phrase) ? ' ' : ''
    const inserted = left + phrase + right
    put(fieldKey(field), before + inserted + after)
    requestAnimationFrame(() => {
      if (input.isConnected) {
        input.focus({ preventScroll: true })
        input.setSelectionRange(at + inserted.length, at + inserted.length)
      }
    })
    const status = document.getElementById(`${id}-lex-status`)
    if (status) {
      status.textContent = tr(
        'Inserted. Adjust the wording to your own facts.',
        '挿入しました。自分の経験に合わせて調整してください。',
      )
    }
  }

  const notify = (msg) => {
    const n = document.getElementById(noticeId)
    if (n) n.textContent = msg
  }

  const download = () => {
    if (!out.trim()) return
    try {
      if (typeof URL.createObjectURL !== 'function') throw new Error('No object URLs')
      const a = document.createElement('a')
      if (!('download' in a)) throw new Error('No download support')
      const blob = new Blob([out], { type: 'text/plain;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      a.href = url
      a.download = `${fileTitle}.txt`
      a.hidden = true
      document.body.appendChild(a)
      try {
        a.click()
      } finally {
        a.remove()
        window.setTimeout(() => URL.revokeObjectURL(url), 30000)
      }
      notify(
        tr(
          'Download requested. If it didn’t open, use Copy text.',
          'ダウンロードを開始しました。開かない場合は「コピー」をお試しください。',
        ),
      )
    } catch {
      notify(
        tr(
          "This browser couldn't start a download. Select or copy the text instead.",
          'ダウンロードできませんでした。本文を選択してコピーしてください。',
        ),
      )
    }
  }

  const paperBlocks = useManual
    ? out
        .split(/\n[ \t]*\n/)
        .filter(Boolean)
        .map((text) => ({ id: '', heading: '', text }))
    : sections
  const pdfKey = pre + (useManual ? '-edited' : '-live')
  const pdfSource = articoDocumentTypstSource({
    kind,
    style: styleId,
    format: pageFormat,
    sections: paperBlocks,
    editedText: useManual ? out : undefined,
  })
  const isEmpty = !out.trim()

  useEffect(() => {
    const host = pdfHostRef.current
    if (!host) return
    articoSetDocumentPdf(host, {
      source: pdfSource,
      documentKey: pdfKey,
      japanese: ja,
      empty: isEmpty,
    })
  }, [pdfSource, pdfKey, ja, isEmpty])

  const setPdfHost = useCallback((node) => {
    pdfHostRef.current = node
  }, [])

  const savePdf = () => {
    if (!out.trim()) return
    const bytes = articoReadyDocumentPdf(pdfHostRef.current, pdfSource, pdfKey)
    if (!bytes) {
      notify(tr('Wait for the current PDF preview to finish.', 'PDFの作成が終わるまでお待ちください。'))
      return
    }
    try {
      const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'application/pdf' }))
      const a = document.createElement('a')
      a.href = url
      a.download = `${fileTitle}.pdf`
      a.hidden = true
      document.body.appendChild(a)
      try {
        a.click()
      } finally {
        a.remove()
        window.setTimeout(() => URL.revokeObjectURL(url), 30000)
      }
      notify(tr('PDF download requested.', 'PDFのダウンロードを開始しました。'))
    } catch {
      notify(tr('This browser could not download the PDF.', 'PDFをダウンロードできませんでした。'))
    }
  }

  const copy = async () => {
    if (!out.trim()) return
    try {
      if (!navigator.clipboard?.writeText) throw new Error('No Clipboard API')
      await navigator.clipboard.writeText(out)
      notify(tr('Text copied.', '本文をコピーしました。'))
    } catch {
      const field = document.getElementById(`${pre}-output`)
      if (field instanceof HTMLTextAreaElement) {
        field.focus()
        field.select()
      } else if (field) {
        const range = document.createRange()
        range.selectNodeContents(field)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
      } else {
        download()
        return
      }
      notify(
        tr(
          'Use your browser’s Copy command for the selected text.',
          '選択した本文をブラウザーのコピー操作でコピーしてください。',
        ),
      )
    }
  }

  const guidanceLinks =
    kind === 'cv'
      ? [
          [
            'https://www.ox.ac.uk/admissions/graduate/application-guide/supporting-documents/cv-resume',
            'Oxford admissions: CV instructions differ by programme',
          ],
          [
            'https://www.jobbank.gc.ca/findajob/resources/write-good-resume',
            'Canada Job Bank: résumé guidance',
          ],
        ]
      : kind === 'letter'
        ? [
            [
              'https://www.ox.ac.uk/careers/careers-guidance/job-search-and-applications/writing-applications/cover-letters',
              'Oxford Careers: cover letters',
            ],
            [
              'https://usajobshelp.opm.gov/hc/en-us/articles/52840076907923-What-documents-do-I-need-to-provide-when-I-apply',
              'USAJOBS: required application documents',
            ],
          ]
        : [
            ['https://gradadmissions.stanford.edu/apply/statements', 'Stanford: separate application statements'],
            [
              'https://www.chevening.org/faqs/can-i-use-ai-to-help-me-write-my-application/',
              "Chevening: applicants' authorship rules",
            ],
          ]

  return (
    <div className="adoc" data-document={kind}>
      <div className="adoc-tool-rail">
        <div className="adoc-kind">
          <label id={`${pre}-format-label`} htmlFor={`${pre}-format`} className="adoc-sr-only">
            {tr('Document type', '書類の種類')}
          </label>
          <select id={`${pre}-format`} value={template.id} onChange={update(base + 'format')}>
            {choices.map((t) => (
              <option key={t.id} value={t.id}>
                {ja ? t.titleJa : t.title}
              </option>
            ))}
          </select>
        </div>
        <div className="adoc-rail-actions">
          <button
            type="button"
            id={`${pre}-example-toggle`}
            aria-expanded={false}
            aria-controls={`adex-${pre}-outline-example`}
            onClick={togglePanel('example')}
          >
            {tr('Example', '見本')}
            <span aria-hidden="true">↗</span>
          </button>
          <button
            type="button"
            id={`${pre}-brief-toggle`}
            aria-expanded={false}
            aria-controls={`${pre}-brief`}
            onClick={togglePanel('brief')}
          >
            {tr('Application details', '応募の詳細')}
          </button>
        </div>
      </div>

      <div className="adoc-context-panels">
        <DocumentExampleView template={template} ja={ja} openDefault={false} editorId={`${pre}-outline`} />
        <details
          className="adoc-brief adoc-optional-panel"
          id={`${pre}-brief`}
          onToggle={(e) =>
            document
              .getElementById(`${pre}-brief-toggle`)
              ?.setAttribute('aria-expanded', String(e.currentTarget.open))
          }
        >
          <summary>{tr('Check the application instructions', '応募先の指示を確認する')}</summary>
          <label htmlFor={`${pre}-target`}>{tr('Application (optional)', '応募先（任意）')}</label>
          <input
            id={`${pre}-target`}
            placeholder={tr('A role, team or programme', '職種・チーム・課程名など')}
            value={target}
            onChange={update(prefix + 'target')}
            maxLength={160}
          />
          <small>{tr('Private note; not exported.', '自分用のメモ。書類には入りません。')}</small>
          <p>
            {tr(
              'Follow the actual application instructions, not a general template. Some applications need no attachment, a different length, or an anonymous document. Check whether writing assistance is permitted.',
              '一般的なテンプレートより、応募先の指示を優先しましょう。添付不要、字数制限、匿名の書類など、指定はさまざまです。文章作成の支援が許可されているかも確認しましょう。',
            )}
          </p>
          <label htmlFor={`${pre}-requirement`}>
            {tr('Is this document requested?', 'この書類の提出が求められていますか？')}
          </label>
          <select id={`${pre}-requirement`} value={requirement} onChange={update(statusKey)}>
            {requirements.map((r) => (
              <option key={r.id} value={r.id}>
                {r.text}
              </option>
            ))}
          </select>
          <label htmlFor={`${pre}-instruction`}>
            {tr('Length, format or exact prompt (optional notes)', '字数・形式・設問（任意のメモ）')}
          </label>
          <textarea
            id={`${pre}-instruction`}
            rows={2}
            value={read(prefix + 'instructions')}
            onChange={update(prefix + 'instructions')}
            placeholder={tr(
              'e.g. Two pages maximum; PDF; no identifying information',
              '例：2ページ以内、PDF、個人を特定できる情報は不要',
            )}
          />
          <small>
            {tr(
              'Notes stay separate from the document. If the instructions forbid assistance, complete the work independently.',
              'メモは書類の本文に入りません。支援ツールの使用が禁止されている場合は、自分で作成してください。',
            )}
          </small>
          <div className="adoc-source-links">
            <small>{tr('Examples of public guidance', '公開ガイドの例')}</small>
            {guidanceLinks.map(([url, label]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" lang="en">
                {label}
              </a>
            ))}
          </div>
        </details>
        {legacy && (
          <details className="adoc-legacy">
            <summary>{tr('Earlier notes', '以前のメモ')}</summary>
            <textarea readOnly rows={4} value={legacy} aria-label={tr('Earlier notes', '以前のメモ')} />
          </details>
        )}
      </div>

      {requirement === 'do-not-send' && (
        <p className="adoc-requirement-warning" role="status">
          {tr(
            'Keep this as preparation only. Do not attach it unless the application asks for it.',
            '準備用のメモとして使い、応募先から求められない限り提出しないでください。',
          )}
        </p>
      )}

      <div className="adoc-workbench">
        <div className="adoc-edit-column">
          <div className="adoc-editor-nav">
            <button type="button" className="adoc-jump-preview" onClick={jumpTo(`${pre}-output-title`)}>
              {tr('Go to preview', 'プレビューへ')}
              <span aria-hidden="true">↓</span>
            </button>
          </div>
          <section className="adoc-prompt-group" aria-labelledby={`${pre}-outline`}>
            <div className="adoc-pane-heading">
              <h2 id={`${pre}-outline`} tabIndex={-1}>
                {tr('Draft', '下書き')}
              </h2>
              <span className="adoc-save-tag">
                {canSave ? tr('On this device', 'この端末に保存') : tr('Not saved', '未保存')}
              </span>
            </div>
            {template.fields.map((f, index) => {
              const id = `${pre}-f-${f.id}`
              const text = textField(f.id)
              const suggestions = articoDocLexicon[template.id]?.find((g) => g.field === f.id)?.items ?? []
              return (
                <details key={id} className="adoc-edit-section" name={`${pre}-field`} open={index === 0}>
                  <summary>
                    <span>{ja ? f.labelJa : f.label}</span>
                    <small className="adoc-field-state">
                      {text.trim() ? tr('Drafted', '入力あり') : tr('Add', '追加')}
                    </small>
                    <span className="adoc-field-chevron" aria-hidden="true">⌄</span>
                  </summary>
                  <div className="adoc-field-body">
                    <label htmlFor={id} className="adoc-sr-only">
                      {ja ? f.labelJa : f.label}
                    </label>
                    <textarea
                      id={id}
                      rows={5}
                      value={text}
                      onChange={update(fieldKey(f.id))}
                      placeholder={f.placeholder || undefined}
                    />
                    <div className="adoc-field-tools">
                      <details className="adoc-writing-tip">
                        <summary>{tr('Writing tip', '書き方のヒント')}</summary>
                        <p>{ja ? f.hintJa : f.hint}</p>
                      </details>
                      {suggestions.length > 0 && (
                        <details className="adoc-lexicon">
                          <summary>{tr('Lexicon', '表現ノート')}</summary>
                          <p className="adoc-lex-caption">
                            {tr(
                              'Choose a phrase only if it fits what you want to say.',
                              '自分が伝えたい内容に合う表現だけ使いましょう。',
                            )}
                          </p>
                          <div className="adoc-lex-list">
                            {suggestions.map((item, i) => (
                              <div key={i} className="adoc-lex-item">
                                <div>
                                  <strong lang="en">{item.phrase}</strong>
                                  <small>{ja ? item.ja : item.en}</small>
                                </div>
                                <button
                                  type="button"
                                  className="adoc-lex-insert"
                                  aria-label={`${tr('Insert ', '挿入：')}${item.phrase}`}
                                  onMouseDown={(e) => e.preventDefault()}
                                  onClick={() => insertPhrase(f.id, id, item.phrase)}
                                >
                                  <span aria-hidden="true">+</span>
                                </button>
                              </div>
                            ))}
                          </div>
                        </details>
                      )}
                    </div>
                    <span id={`${id}-lex-status`} className="adoc-sr-only" role="status" aria-live="polite" />
                  </div>
                </details>
              )
            })}
          </section>
        </div>

        <div
          className="adoc-split-handle"
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label={tr('Resize editor and preview', '編集欄とプレビューの幅を変更')}
          aria-valuemin={32}
          aria-valuemax={64}
          aria-valuenow={46}
          title={tr('Drag or use ← → to resize; Enter resets', 'ドラッグまたは左右キーで調整、Enterでリセット')}
          onPointerDown={(e) => {
            if (e.button !== 0) return
            const h = e.currentTarget
            try { h.setPointerCapture(e.pointerId) } catch { /* ignore */ }
            h.focus({ preventScroll: true })
            h.closest('.adoc-workbench')?.setAttribute('data-resizing', 'true')
            dragSplit(e)
            e.preventDefault()
          }}
          onPointerMove={(e) => {
            const h = e.currentTarget
            if (h.hasPointerCapture(e.pointerId)) dragSplit(e)
          }}
          onPointerUp={(e) => {
            e.currentTarget.closest('.adoc-workbench')?.removeAttribute('data-resizing')
          }}
          onPointerCancel={(e) => {
            e.currentTarget.closest('.adoc-workbench')?.removeAttribute('data-resizing')
          }}
          onLostPointerCapture={(e) => {
            e.currentTarget.closest('.adoc-workbench')?.removeAttribute('data-resizing')
          }}
          onKeyDown={splitKey}
          onDoubleClick={(e) => resizeSplit(e.currentTarget, 46)}
        >
          <span className="adoc-split-grip" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>

        <section className="adoc-output" aria-labelledby={`${pre}-output-title`}>
          <div className="adoc-output-head">
            <h2 id={`${pre}-output-title`} tabIndex={-1}>
              {useManual ? tr('Edited copy', '編集用コピー') : tr('Live preview', 'プレビュー')}
            </h2>
          </div>
          <p id={`${pre}-output-hint`} className={useManual ? 'adoc-copy-note' : 'adoc-sr-only'}>
            {useManual
              ? tr("Changes on the left won't update this copy.", '左側の変更はこのコピーには反映されません。')
              : tr(
                  'Typeset PDF preview updates as you type. Download matches the preview.',
                  '入力に合わせてPDFが更新され、同じPDFをダウンロードできます。',
                )}
          </p>
          <details className="adoc-layout-tools">
            <summary>
              <span>{tr('Layout', 'レイアウト')}</span>
              <strong>{formats.find((f) => f.id === styleId)?.label ?? styleId}</strong>
            </summary>
            {kind === 'cv' && !useManual && (
              <div className="adoc-order">
                <label htmlFor={`${pre}-order`}>{tr('Section order', '項目の順序')}</label>
                <select id={`${pre}-order`} value={order} onChange={update(orderKey)}>
                  <option value="default">
                    {alternateOrder ? tr('Experience first', '経験を先に') : tr('Education first', '学歴を先に')}
                  </option>
                  <option value="alternate">
                    {alternateOrder ? tr('Education first', '学歴を先に') : tr('Research first', '研究経験を先に')}
                  </option>
                </select>
              </div>
            )}
            <div className="adoc-order">
              <label htmlFor={`${pre}-style`}>{tr('Style', 'スタイル')}</label>
              <select id={`${pre}-style`} value={styleId} onChange={update(prefix + 'style')}>
                {formats.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="adoc-order">
              <label htmlFor={`${pre}-paper-size`}>{tr('Paper size', '用紙サイズ')}</label>
              <select id={`${pre}-paper-size`} value={pageFormat} onChange={update(prefix + 'paper-size')}>
                <option value="a4">A4</option>
                <option value="letter">US Letter</option>
              </select>
            </div>
          </details>

          <div className="adoc-bottom-rail">
            <button
              type="button"
              className="adoc-text-button"
              disabled={!useManual && !hasManual && !generated.trim()}
              onClick={useManual ? () => put(prefix + 'mode', 'outline') : enterManual}
            >
              {useManual
                ? tr('Back to live preview', 'プレビューに戻る')
                : hasManual
                  ? tr('Edited copy', '編集用コピー')
                  : tr('Edit a copy', 'コピーを編集')}
            </button>
            <details
              className="adoc-export-menu"
              data-empty={isEmpty}
              onKeyDown={(ev) => {
                if (ev.key === 'Escape') {
                  const d = ev.currentTarget
                  if (d.open) {
                    d.open = false
                    d.querySelector('summary')?.focus()
                    ev.preventDefault()
                  }
                }
              }}
            >
              <summary
                aria-disabled={isEmpty}
                onClick={(ev) => {
                  if (isEmpty) ev.preventDefault()
                }}
              >
                {tr('Export', '書き出し')}
                <span aria-hidden="true">⌄</span>
              </summary>
              <div className="adoc-export-actions">
                <button type="button" data-adoc-download-pdf="true" disabled={isEmpty} onClick={savePdf}>
                  {tr('Download PDF', 'PDFを保存')}
                </button>
                <button type="button" disabled={isEmpty} onClick={download}>
                  {tr('Download .txt', 'テキストを保存')}
                </button>
                <button type="button" disabled={isEmpty} onClick={copy}>
                  {tr('Copy text', '本文をコピー')}
                </button>
              </div>
            </details>
          </div>

          {useManual && (
            <textarea
              id={`${pre}-output`}
              className="adoc-preview"
              data-doc-style={styleId}
              rows={Math.min(14, Math.max(6, out.split('\n').length + 2))}
              value={out}
              onChange={update(manualKey)}
              aria-labelledby={`${pre}-output-title`}
              aria-describedby={`${pre}-output-hint`}
              placeholder={tr('Write your edited version here.', '編集用の本文を書いてください。')}
            />
          )}

          <div
            id={`${pre}-pdf`}
            className="adoc-pdf-host"
            ref={setPdfHost}
            aria-label={tr('Your typeset PDF', '組版済みのPDF')}
          />
          <span className="adoc-status" id={noticeId} role="status" aria-live="polite" />
          <button type="button" className="adoc-jump-edit" onClick={jumpTo(`${pre}-outline`)}>
            {tr('Back to editing', '編集へ戻る')}
            <span aria-hidden="true">↑</span>
          </button>
        </section>
      </div>

      <aside className="adoc-to-interview">
        <p>
          {tr(
            'Pick one detail you could explain aloud. Use it when you build your next answer.',
            '口頭で説明できる具体例を一つ選び、次の面接回答に生かしましょう。',
          )}
        </p>
        <a href={questionHref}>{tr('Practise talking about this →', 'この内容を話す練習へ →')}</a>
      </aside>

      {!canSave && (
        <p className="adoc-warning" role="status">
          {tr(
            "This browser can't save changes. Download or copy your draft before leaving.",
            'このブラウザーには保存できません。ページを離れる前に本文を保存またはコピーしてください。',
          )}
        </p>
      )}
    </div>
  )
}
