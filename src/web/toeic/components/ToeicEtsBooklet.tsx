import React, { type ReactNode } from 'react'
import type { ToeicDocument, ToeicOption, ToeicPart6Blank } from '../types/toeic'

export const ETS_SECTION_INTROS: Record<string, { readonly heading: string; readonly body: string }> = {
  listening: {
    heading: 'LISTENING TEST',
    body: 'In the Listening test, you will demonstrate how well you understand spoken English. The Listening section lasts approximately 45 minutes across four parts, with directions given for each part. Mark all answers on the separate answer sheet without writing in the test book.',
  },
  reading: {
    heading: 'READING TEST',
    body: 'In the Reading test, you will read a variety of workplace texts and answer comprehension questions. The Reading section lasts 75 minutes across three parts, and you manage your own pace across Parts 5, 6, and 7. Mark all answers on the separate answer sheet.',
  },
}

export const ETS_PART_DIRECTIONS: Record<number, string> = {
  1: 'For each question in this part, you will hear four short statements about a photograph in your test book. Select the one statement that best describes what you see in the picture and mark (A), (B), (C), or (D) on your answer sheet. The statements are not printed and are spoken once.',
  2: 'You will hear a question or statement and three responses spoken in English. They are not printed in your test book and are spoken only once. Select the best response and mark (A), (B), or (C) on your answer sheet.',
  3: 'You will hear conversations between two or more speakers. Answer three questions about what the speakers say in each conversation, using any accompanying graphic where shown. Select the best response and mark (A), (B), (C), or (D) on your answer sheet. Each conversation is spoken once.',
  4: 'You will hear talks given by a single speaker. Answer three questions about what the speaker says in each talk, using any accompanying graphic where shown. Select the best response and mark (A), (B), (C), or (D) on your answer sheet. Each talk is spoken once.',
  5: 'A word or phrase is missing in each sentence below. Four answer choices follow each sentence. Select the best answer to complete the sentence and mark (A), (B), (C), or (D) on your answer sheet.',
  6: 'Read the texts that follow. A word, phrase, or sentence is missing in parts of each text. Four answer choices for each numbered blank appear below the text. Select the best answer to complete the text and mark (A), (B), (C), or (D) on your answer sheet.',
  7: 'In this part you will read single and linked texts, such as articles, advertisements, e-mails, forms, and text message chains. Each text or set of texts is followed by questions. Select the best answer and mark (A), (B), (C), or (D) on your answer sheet.',
}

const GENRE_REFERENCE_NOUNS: Record<string, string> = {
  ad: 'advertisement',
  article: 'article',
  chat: 'text message chain',
  email: 'e-mail',
  form: 'online form',
  invoice: 'invoice',
  'job-posting': 'job posting',
  letter: 'letter',
  memo: 'memo',
  notice: 'notice',
  'press-release': 'press release',
  review: 'customer review',
  schedule: 'schedule',
  webpage: 'Web page',
}

export function formatDocReferenceNoun(doc?: ToeicDocument | null): string {
  if (!doc) return 'document'
  if (doc.genre && GENRE_REFERENCE_NOUNS[doc.genre]) {
    const base = GENRE_REFERENCE_NOUNS[doc.genre]
    if (doc.genre === 'form' && /cart|order|receipt/i.test(`${doc.title || ''} ${doc.tabLabel || ''}`)) {
      return 'order summary'
    }
    return base
  }
  if (doc.tabLabel) return doc.tabLabel.toLowerCase()
  const titleText = `${doc.title || ''} ${doc.subtitle || ''}`
  if (/memo/i.test(titleText)) return 'memo'
  if (/notice|announcement/i.test(titleText)) return 'notice'
  if (/article|news/i.test(titleText)) return 'article'
  if (/letter/i.test(titleText)) return 'letter'
  if (/advert|promo|sale/i.test(titleText)) return 'advertisement'
  if (Array.isArray(doc.meta) && doc.meta.length > 0) {
    const metaJoined = doc.meta.map(([k, v]) => `${k} ${v}`).join(' ')
    if (/@/.test(metaJoined) || /\bSubject\b/i.test(metaJoined)) return 'e-mail'
    if (/\bTo\b.*\bFrom\b/i.test(metaJoined)) return 'memo'
  }
  return 'document'
}

export function formatDocsReferenceList(docs: readonly (ToeicDocument | null | undefined)[] = []): string {
  const list = docs.filter((d): d is ToeicDocument => Boolean(d)).map(formatDocReferenceNoun)
  if (!list.length) return 'document'
  if (list.length === 1) return list[0]
  if (list.length === 2) return `${list[0]} and ${list[1]}`
  return `${list.slice(0, -1).join(', ')}, and ${list[list.length - 1]}`
}

export function renderEtsInlineText(
  text: string,
  highlights: readonly string[] = [],
  showMarks = false,
): ReactNode {
  if (typeof text !== 'string') return text

  const applyHighlights = (str: string, keyPrefix: string): ReactNode => {
    if (!showMarks || !highlights.length) return str
    const valid = Array.from(
      new Set(
        highlights
          .filter((h) => typeof h === 'string' && h.trim().length >= 2)
          .map((h) => h.trim()),
      ),
    ).sort((a, b) => b.length - a.length)
    if (!valid.length) return str
    const escaped = valid.map((p) => {
      const safe = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      return p.length <= 3 && /^[a-zA-Z0-9]+$/.test(p) ? `\\b${safe}\\b` : safe
    })
    const regex = new RegExp(`(${escaped.join('|')})`, 'gi')
    return str.split(regex).map((chunk, i) =>
      valid.some((v) => v.toLowerCase() === chunk.toLowerCase()) ? (
        <mark key={`${keyPrefix}-m-${i}`}>{chunk}</mark>
      ) : (
        chunk
      ),
    )
  }

  // Format ETS Part 7 sentence insertion brackets [1]..[4] cleanly
  const slotRegex = /(\[[1-4]\])/g
  if (slotRegex.test(text)) {
    return text.split(slotRegex).map((seg, i) => {
      if (/^\[[1-4]\]$/.test(seg)) {
        return (
          <span key={`slot-${i}`} className="ets-insert-slot">
            {seg}
          </span>
        )
      }
      return <React.Fragment key={`seg-${i}`}>{applyHighlights(seg, `s${i}`)}</React.Fragment>
    })
  }

  return applyHighlights(text, 't')
}

export function renderPart5Sentence(sentence = ''): ReactNode {
  if (typeof sentence !== 'string') return sentence
  const parts = sentence.split(/(_{3,}|-{4,})/g)
  return parts.map((chunk, idx) =>
    /^(_{3,}|-{4,})$/.test(chunk) ? (
      <span key={idx} className="ets-p5-blank" aria-label="blank">
        -------
      </span>
    ) : (
      <React.Fragment key={idx}>{chunk}</React.Fragment>
    ),
  )
}

function rowHasClue(
  row: readonly (string | number)[],
  highlights: readonly string[] = [],
  showMarks = false,
): boolean {
  if (!showMarks || !highlights.length || !Array.isArray(row)) return false
  const text = row.join(' ').toLowerCase()
  return highlights.some((h) => typeof h === 'string' && h.trim().length >= 2 && text.includes(h.trim().toLowerCase()))
}

function inferDocUrl(doc: ToeicDocument): string {
  if (doc.url) return doc.url
  const paras = (doc.paragraphs || []).map((p) => (typeof p === 'string' ? p : '')).join(' ')
  const source = `${doc.title || ''} ${doc.subtitle || ''} ${paras}`
  const found = source.match(/https?:\/\/[^\s),]+|www\.[a-z0-9.-]+\.[a-z]{2,}(?:\/[^\s),]*)?/i)
  if (found) {
    return found[0].startsWith('http') ? found[0] : `http://${found[0]}`
  }
  const slug =
    (doc.title || 'portal')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 18) || 'workplace'
  if (doc.genre === 'form') return `http://www.${slug}.com/order`
  if (doc.genre === 'review') return `http://www.${slug}.com/reviews`
  if (doc.genre === 'job-posting') return `http://www.${slug}.com/careers`
  return `http://www.${slug}.com`
}

export interface EtsDirectionsBoxProps {
  readonly part: number
  readonly sectionStart?: string | null
  readonly directions?: string | null
}

export function EtsDirectionsBox({ part, sectionStart = null, directions = null }: EtsDirectionsBoxProps) {
  const sec = sectionStart ? ETS_SECTION_INTROS[sectionStart] : null
  const text = directions || ETS_PART_DIRECTIONS[part]
  return (
    <div className="ets-dir-box" lang="en">
      {sec && (
        <div className="ets-section-intro">
          <div className="ets-section-head">{sec.heading}</div>
          <p>{sec.body}</p>
        </div>
      )}
      <div className="ets-part-head">PART {part}</div>
      <p className="ets-dir-text">
        <b>Directions:</b> {text}
      </p>
    </div>
  )
}

export interface EtsReferenceLineProps {
  readonly range?: readonly [number, number] | number | null
  readonly docs?: readonly (ToeicDocument | null | undefined)[]
}

export function EtsReferenceLine({ range, docs = [] }: EtsReferenceLineProps) {
  if (!range) return null
  const [start, end] = Array.isArray(range) ? range : [range, range]
  const label = start === end ? `Question ${start}` : `Questions ${start}-${end}`
  return (
    <p className="ets-ref-line" lang="en">
      <b>{label}</b> refer to the following {formatDocsReferenceList(docs)}.
    </p>
  )
}

export interface EtsQuestionItemProps {
  readonly number: number
  readonly prompt?: string | null
  readonly sentence?: string | null
  readonly options?: readonly ToeicOption[]
  readonly endRule?: boolean
}

export function EtsQuestionItem({
  number,
  prompt = null,
  sentence = null,
  options = [],
  endRule = false,
}: EtsQuestionItemProps) {
  return (
    <div className={`ets-q-item${endRule ? ' has-end-rule' : ''}`} lang="en">
      <b className="ets-q-num">{number}.</b>
      <div className="ets-q-body">
        {sentence && <div className="ets-q-stem">{renderPart5Sentence(sentence)}</div>}
        {prompt && <div className="ets-q-stem">{prompt}</div>}
        <div className="ets-q-opts">
          {options.map((o) => (
            <div key={o.key} className="ets-q-opt">
              <span className="ets-opt-key">({o.key})</span>
              <span className="ets-opt-text">{o.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export interface EtsDocumentProps {
  readonly doc?: ToeicDocument | null
  readonly highlights?: readonly string[]
  readonly showMarks?: boolean
  readonly isPart6?: boolean
  readonly blanks?: readonly ToeicPart6Blank[]
}

export function EtsDocument({
  doc,
  highlights = [],
  showMarks = false,
  isPart6 = false,
  blanks = [],
}: EtsDocumentProps) {
  if (!doc) return null

  const renderParagraph = (p: string | readonly unknown[], i: number) => (
    <p key={i}>
      {typeof p === 'string'
        ? renderEtsInlineText(p, highlights, showMarks)
        : (p as readonly any[]).map((seg, si) =>
            typeof seg === 'string'
              ? <React.Fragment key={si}>{renderEtsInlineText(seg, highlights, showMarks)}</React.Fragment>
              : <React.Fragment key={si}>{seg?.text || ''}</React.Fragment>,
          )}
    </p>
  )

  // 1. Part 6 crisp black-bordered text completion sheet (ETS page 13)
  if (isPart6) {
    return (
      <div className="ets-doc ets-doc-p6" lang="en">
        {doc.meta && doc.meta.length > 0 && (
          <div className="ets-p6-meta">
            {doc.meta.map(([k, v]) => (
              <div key={k}>
                {k}: {v}
              </div>
            ))}
          </div>
        )}
        {doc.title && !doc.meta?.length && <div className="ets-doc-title-sans">{doc.title}</div>}
        <div className="ets-p6-body">
          {(doc.paragraphs || []).map((para, pi) => (
            <p key={pi}>
              {(Array.isArray(para) ? para : [para]).map((seg, si) => {
                if (typeof seg === 'string') return <React.Fragment key={si}>{seg}</React.Fragment>
                if (seg && typeof seg === 'object' && 'blank' in seg && seg.blank) {
                  const b = blanks.find((x) => x.number === seg.blank)
                  if (showMarks && b) {
                    const ans = b.options.find((o) => o.key === b.correctKey)?.text || ''
                    return <mark key={si}>{ans}</mark>
                  }
                  return (
                    <span key={si} className="ets-p6-gap">
                      <span className="ets-p6-dashes">-------</span>
                      <span className="ets-p6-num">{seg.blank}.</span>
                    </span>
                  )
                }
                return <React.Fragment key={si}>{(seg as { readonly text?: string })?.text || ''}</React.Fragment>
              })}
            </p>
          ))}
        </div>
      </div>
    )
  }

  // 2. Text message chain inside authentic ETS monochrome smartphone bezel (ETS page 16)
  if (doc.genre === 'chat' && Array.isArray(doc.messages)) {
    return (
      <div className="ets-phone-wrap" lang="en">
        <div className="ets-phone-bezel">
          <div className="ets-phone-top">
            <span className="ets-phone-speaker" aria-hidden="true" />
            <span className="ets-phone-dots" aria-hidden="true">
              <i />
              <i />
              <i className="is-dim" />
            </span>
          </div>
          <div className="ets-phone-screen">
            {doc.messages.map((m, i) => (
              <div key={i} className="ets-phone-msg">
                <div className="ets-phone-msg-head">
                  <strong>{String(m.sender || '').toUpperCase()}</strong>
                  <span>{m.time}</span>
                </div>
                <p>{renderEtsInlineText(m.text, highlights, showMarks)}</p>
              </div>
            ))}
            <div className="ets-phone-composer" aria-hidden="true">
              <span className="ets-phone-input">|</span>
              <span className="ets-phone-send">Send</span>
            </div>
          </div>
          <div className="ets-phone-bottom" aria-hidden="true">
            <span className="ets-phone-home" />
          </div>
        </div>
      </div>
    )
  }

  // 3. E-mail client window with silver bezel, boxed From/To/Date/Subject rows, and scrollbar rail
  if (doc.genre === 'email') {
    const metaRows: readonly (readonly [string, string])[] = doc.meta?.length
      ? doc.meta
      : doc.title
        ? [['Subject', doc.title]]
        : []
    return (
      <div className="ets-doc ets-doc-email" lang="en">
        {metaRows.length > 0 && (
          <div className="ets-email-headers">
            {metaRows.map(([k, v]) => (
              <div key={k} className="ets-email-row">
                <span className="ets-email-label">{k}:</span>
                <span className="ets-email-val">{renderEtsInlineText(v, highlights, showMarks)}</span>
              </div>
            ))}
          </div>
        )}
        <div className="ets-email-pane">
          <div className="ets-email-body">
            {doc.subtitle && <p className="ets-doc-sub">{renderEtsInlineText(doc.subtitle, highlights, showMarks)}</p>}
            {doc.paragraphs?.map(renderParagraph)}
            {doc.table && <EtsDocTable table={doc.table} highlights={highlights} showMarks={showMarks} />}
            {doc.bullets && doc.bullets.length > 0 && (
              <ul className="ets-doc-bullets">
                {doc.bullets.map((b, i) => (
                  <li key={i}>{renderEtsInlineText(b, highlights, showMarks)}</li>
                ))}
              </ul>
            )}
            {doc.footerNote && <p className="ets-doc-foot">{renderEtsInlineText(doc.footerNote, highlights, showMarks)}</p>}
          </div>
          <div className="ets-email-scroll" aria-hidden="true">
            <span>&#9650;</span>
            <span className="ets-email-track" />
            <span>&#9660;</span>
          </div>
        </div>
      </div>
    )
  }

  // 4. Web / Online Form / Order / Customer Review / Job Posting inside ETS monochrome browser chrome
  if (doc.genre && ['form', 'review', 'job-posting', 'webpage'].includes(doc.genre)) {
    const url = inferDocUrl(doc)
    return (
      <div className="ets-doc ets-doc-browser" lang="en">
        <div className="ets-browser-bar" aria-hidden="true">
          <span className="ets-browser-url">{url}</span>
          <span className="ets-browser-go">&#9654;</span>
        </div>
        {doc.title && (
          <div className="ets-browser-masthead">
            <h3>{doc.title}</h3>
            {doc.subtitle && <p>{doc.subtitle}</p>}
          </div>
        )}
        <div className="ets-browser-body">
          {doc.meta && doc.meta.length > 0 && (
            <div className="ets-doc-meta-inline">
              {doc.meta.map(([k, v]) => (
                <div key={k}>
                  <b>{k}:</b> {renderEtsInlineText(v, highlights, showMarks)}
                </div>
              ))}
            </div>
          )}
          {doc.paragraphs?.map(renderParagraph)}
          {doc.table && <EtsDocTable table={doc.table} highlights={highlights} showMarks={showMarks} />}
          {doc.bullets && doc.bullets.length > 0 && (
            <ul className="ets-doc-bullets">
              {doc.bullets.map((b, i) => (
                <li key={i}>{renderEtsInlineText(b, highlights, showMarks)}</li>
              ))}
            </ul>
          )}
          {doc.footerNote && <p className="ets-doc-foot">{renderEtsInlineText(doc.footerNote, highlights, showMarks)}</p>}
        </div>
      </div>
    )
  }

  // 5. Article / Press Release: top and bottom 2px solid black rules, classic serif column
  if (doc.genre === 'article' || doc.genre === 'press-release') {
    return (
      <div className="ets-doc ets-doc-article" lang="en">
        {doc.title && <h3 className="ets-article-head">{doc.title}</h3>}
        {doc.subtitle && <p className="ets-article-byline">{renderEtsInlineText(doc.subtitle, highlights, showMarks)}</p>}
        {doc.meta && doc.meta.length > 0 && (
          <div className="ets-doc-meta-inline">
            {doc.meta.map(([k, v]) => (
              <div key={k}>
                <b>{k}:</b> {renderEtsInlineText(v, highlights, showMarks)}
              </div>
            ))}
          </div>
        )}
        {doc.paragraphs?.map(renderParagraph)}
        {doc.table && <EtsDocTable table={doc.table} highlights={highlights} showMarks={showMarks} />}
        {doc.bullets && doc.bullets.length > 0 && (
          <ul className="ets-doc-bullets">
            {doc.bullets.map((b, i) => (
              <li key={i}>{renderEtsInlineText(b, highlights, showMarks)}</li>
            ))}
          </ul>
        )}
        {doc.footerNote && <p className="ets-doc-foot">{renderEtsInlineText(doc.footerNote, highlights, showMarks)}</p>}
      </div>
    )
  }

  // 6. Advertisement / Flyer: crisp bordered card with subtle paper shadow
  if (doc.genre === 'ad') {
    const isShortPinCard = (doc.paragraphs?.length || 0) <= 2 && !doc.table && !doc.bullets?.length
    return (
      <div className={`ets-doc ets-doc-ad${isShortPinCard ? ' is-pin' : ''}`} lang="en">
        {isShortPinCard && (
          <span className="ets-ad-pin" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="5" fill="#ffffff" stroke="#55585c" strokeWidth="1.6" />
              <circle cx="12" cy="14" r="3.4" fill="#ffffff" stroke="#55585c" strokeWidth="1.4" />
              <path d="M12 17.4L12 22" stroke="#55585c" strokeWidth="1.6" />
            </svg>
          </span>
        )}
        {doc.title && <h3 className="ets-ad-head">{doc.title}</h3>}
        {doc.subtitle && <p className="ets-ad-sub">{renderEtsInlineText(doc.subtitle, highlights, showMarks)}</p>}
        {doc.meta && doc.meta.length > 0 && (
          <div className="ets-doc-meta-inline">
            {doc.meta.map(([k, v]) => (
              <div key={k}>
                <b>{k}:</b> {renderEtsInlineText(v, highlights, showMarks)}
              </div>
            ))}
          </div>
        )}
        {doc.paragraphs?.map(renderParagraph)}
        {doc.table && <EtsDocTable table={doc.table} highlights={highlights} showMarks={showMarks} />}
        {doc.bullets && doc.bullets.length > 0 && (
          <ul className="ets-doc-bullets">
            {doc.bullets.map((b, i) => (
              <li key={i}>{renderEtsInlineText(b, highlights, showMarks)}</li>
            ))}
          </ul>
        )}
        {doc.footerNote && <p className="ets-doc-foot">{renderEtsInlineText(doc.footerNote, highlights, showMarks)}</p>}
      </div>
    )
  }

  // 7. Notice / Memo / Letter / Invoice / Schedule: crisp ETS print rectangle with serif body
  return (
    <div className={`ets-doc ets-doc-box${doc.genre === 'invoice' || doc.genre === 'schedule' ? ' is-tabular' : ''}`} lang="en">
      {doc.meta && doc.meta.length > 0 && (
        <div className="ets-doc-meta-block">
          {doc.meta.map(([k, v]) => (
            <div key={k}>
              <b>{k}:</b> {renderEtsInlineText(v, highlights, showMarks)}
            </div>
          ))}
        </div>
      )}
      {doc.title && <h3 className="ets-box-head">{doc.title}</h3>}
      {doc.subtitle && <p className="ets-doc-sub">{renderEtsInlineText(doc.subtitle, highlights, showMarks)}</p>}
      {doc.paragraphs?.map(renderParagraph)}
      {doc.table && <EtsDocTable table={doc.table} highlights={highlights} showMarks={showMarks} />}
      {doc.bullets && doc.bullets.length > 0 && (
        <ul className="ets-doc-bullets">
          {doc.bullets.map((b, i) => (
            <li key={i}>{renderEtsInlineText(b, highlights, showMarks)}</li>
          ))}
        </ul>
      )}
      {doc.footerNote && <p className="ets-doc-foot">{renderEtsInlineText(doc.footerNote, highlights, showMarks)}</p>}
    </div>
  )
}

function EtsDocTable({
  table,
  highlights,
  showMarks,
}: {
  readonly table?: ToeicDocument['table']
  readonly highlights: readonly string[]
  readonly showMarks: boolean
}) {
  if (!table) return null
  return (
    <table className="ets-doc-table">
      {table.headers && table.headers.length > 0 && (
        <thead>
          <tr>
            {table.headers.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
      )}
      <tbody>
        {(table.rows || []).map((row, ri) => (
          <tr key={ri} className={rowHasClue(row, highlights, showMarks) ? 'markrow' : undefined}>
            {row.map((cell, ci) => (
              <td key={ci}>{renderEtsInlineText(String(cell), highlights, showMarks)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export interface EtsBookletFooterProps {
  readonly pageNumber?: number | string | null
  readonly showPrev?: boolean
  readonly onPrev?: (() => void) | null
  readonly prevLabel?: string
  readonly showGoOn?: boolean
  readonly onGoOn?: (() => void) | null
  readonly goOnLabel?: string
  readonly endBanner?: 'listening' | 'reading' | null
}

export function EtsBookletFooter({
  pageNumber = null,
  showPrev = false,
  onPrev = null,
  prevLabel = 'PREVIOUS PAGE',
  showGoOn = false,
  onGoOn = null,
  goOnLabel = 'GO ON TO THE NEXT PAGE',
  endBanner = null,
}: EtsBookletFooterProps) {
  return (
    <div className="ets-page-foot" lang="en">
      {endBanner === 'listening' && (
        <p className="ets-end-banner">
          This is the end of the Listening test. Turn to Part 5 in your test book.
        </p>
      )}
      {endBanner === 'reading' && (
        <p className="ets-end-banner">
          Stop! This is the end of the test. If you finish before time is called, you may go back to Parts 5, 6, and 7 and check your work.
        </p>
      )}
      <div className="ets-foot-bar">
        <div className="ets-foot-left">
          {showPrev && onPrev ? (
            <button type="button" className="ets-go-prev" onClick={onPrev}>
              <span>{prevLabel}</span>
              <svg width="76" height="10" viewBox="0 0 76 10" fill="none" aria-hidden="true">
                <path d="M12 5H76" stroke="#4b525c" strokeWidth="2" />
                <path d="M14 1L1 5L14 9Z" fill="#4b525c" />
              </svg>
            </button>
          ) : (
            <span className="ets-page-num">{pageNumber ? String(pageNumber) : ''}</span>
          )}
        </div>

        {showPrev && onPrev && pageNumber ? (
          <span className="ets-page-num">{String(pageNumber)}</span>
        ) : null}

        <div className="ets-foot-right">
          {showGoOn && onGoOn && (
            <button type="button" className="ets-go-on" onClick={onGoOn}>
              <span>{goOnLabel}</span>
              <svg width="98" height="10" viewBox="0 0 98 10" fill="none" aria-hidden="true">
                <path d="M0 5H88" stroke="#17191b" strokeWidth="2.4" />
                <path d="M84 1L97 5L84 9Z" fill="#17191b" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
