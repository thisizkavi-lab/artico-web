import type { ReactNode, Ref } from 'react'
import type { ToeicDocument } from '../types/toeic'

function renderHighlightedText(text: string, highlights: readonly string[] = [], allowHighlights = false): ReactNode {
  if (!allowHighlights || !highlights.length || typeof text !== 'string') return text
  const valid = Array.from(
    new Set(
      highlights
        .filter((phrase) => typeof phrase === 'string' && phrase.trim().length >= 2)
        .map((phrase) => phrase.trim()),
    ),
  ).sort((a, b) => b.length - a.length)
  if (!valid.length) return text
  const escaped = valid.map((p) => {
    const safe = p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    return p.length <= 3 && /^[a-zA-Z0-9]+$/.test(p) ? `\\b${safe}\\b` : safe
  })
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi')
  const parts = text.split(regex)
  return parts.map((part, idx) =>
    valid.some((phrase) => phrase.toLowerCase() === part.toLowerCase())
      ? <mark key={idx} className="tc-clue">{part}</mark>
      : part,
  )
}

function rowMatchesHighlight(row: readonly (string | number)[], highlights: readonly string[] = [], allowHighlights = false): boolean {
  if (!allowHighlights || !highlights.length || !Array.isArray(row)) return false
  const joined = row.join(' ').toLowerCase()
  return highlights.some((h) => typeof h === 'string' && h.trim().length >= 2 && joined.includes(h.trim().toLowerCase()))
}

const GENRE_LABELS: Record<string, string> = {
  email: 'E-MAIL MESSAGE',
  memo: 'INTERNAL MEMORANDUM',
  notice: 'OFFICIAL NOTICE',
  chat: 'TEXT MESSAGE CHAIN',
  invoice: 'INVOICE / RECEIPT',
  schedule: 'SCHEDULE / ITINERARY',
  article: 'NEWS & BUSINESS ARTICLE',
  review: 'CUSTOMER REVIEW',
  ad: 'ADVERTISEMENT / FLYER',
  form: 'ONLINE FORM / ORDER',
  letter: 'BUSINESS LETTER',
  'press-release': 'PRESS RELEASE',
  'job-posting': 'CAREER OPENING',
}

export interface ToeicPaperDocProps {
  readonly doc?: (ToeicDocument & { readonly badge?: string }) | null
  readonly evidenceHighlights?: readonly string[]
  readonly allowHighlights?: boolean
  readonly zeroMarkExam?: boolean
  readonly docRef?: Ref<HTMLElement> | null
}

export default function ToeicPaperDoc({
  doc,
  evidenceHighlights = [],
  allowHighlights = false,
  zeroMarkExam = false,
  docRef = null,
}: ToeicPaperDocProps) {
  if (!doc) return null
  const label = doc.badge || (doc.genre ? GENRE_LABELS[doc.genre] : undefined) || 'WORKPLACE DOCUMENT'

  return (
    <article
      ref={docRef}
      className={`tc-paper-doc${zeroMarkExam ? ' tc-zero-mark' : ''}`}
      lang="en"
    >
      <header className="tc-paper-doc-head">
        <span className="tc-paper-doc-tag">{label}</span>
        <h3 className="tc-paper-doc-title">{doc.title}</h3>
        {doc.subtitle && <p className="tc-paper-doc-sub">{doc.subtitle}</p>}
        {doc.meta && doc.meta.length > 0 && (
          <dl className="tc-paper-meta">
            {doc.meta.map(([key, val]) => (
              <div key={key} className="tc-paper-meta-row">
                <dt>{key}:</dt>
                <dd>{renderHighlightedText(val, evidenceHighlights, allowHighlights)}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      {doc.genre === 'chat' && Array.isArray(doc.messages) ? (
        <div className="tc-chat-chain">
          {doc.messages.map((msg, idx) => (
            <div
              key={`${msg.sender}-${msg.time}-${idx}`}
              className={`tc-chat-msg${(msg as { readonly alt?: boolean }).alt ? ' is-alt' : ''}`}
            >
              <div className="tc-chat-head">
                <strong>{msg.sender}</strong>
                <span>{msg.time}</span>
              </div>
              <div>{renderHighlightedText(msg.text, evidenceHighlights, allowHighlights)}</div>
            </div>
          ))}
        </div>
      ) : (
        <div className="tc-paper-body">
          {doc.paragraphs?.map((para, idx) => (
            <p key={idx}>
              {typeof para === 'string'
                ? renderHighlightedText(para, evidenceHighlights, allowHighlights)
                : para.map((seg, sIdx) =>
                    typeof seg === 'string'
                      ? renderHighlightedText(seg, evidenceHighlights, allowHighlights)
                      : seg.text || '',
                  )}
            </p>
          ))}

          {doc.table && (
            <div className="tc-paper-table-wrap">
              <table className="tc-paper-table">
                {doc.table.headers && (
                  <thead>
                    <tr>
                      {doc.table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody>
                  {doc.table.rows.map((row, rIdx) => {
                    const focused = rowMatchesHighlight(row, evidenceHighlights, allowHighlights)
                    return (
                      <tr key={rIdx} className={focused ? 'is-focus' : undefined}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{renderHighlightedText(String(cell), evidenceHighlights, allowHighlights)}</td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {doc.bullets && doc.bullets.length > 0 && (
            <ul style={{ margin: '8px 0', paddingLeft: 20 }}>
              {doc.bullets.map((bullet, idx) => (
                <li key={idx} style={{ marginBottom: 4 }}>
                  {renderHighlightedText(bullet, evidenceHighlights, allowHighlights)}
                </li>
              ))}
            </ul>
          )}

          {doc.footerNote && (
            <p style={{ marginTop: 10, fontSize: '12.5px', color: '#4b5563' }}>
              {renderHighlightedText(doc.footerNote, evidenceHighlights, allowHighlights)}
            </p>
          )}
        </div>
      )}
    </article>
  )
}
