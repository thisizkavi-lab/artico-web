function renderHighlightedText(text, highlights = [], allowHighlights = false) {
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
      ? <mark key={idx} className="tc-evidence-mark">{part}</mark>
      : part,
  )
}

const GENRE_LABELS = {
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

export default function RealisticDocumentCard({
  doc,
  evidenceHighlights = [],
  allowHighlights = false,
  zeroMarkExam = false,
}) {
  if (!doc) return null
  const label = doc.badge || GENRE_LABELS[doc.genre] || 'WORKPLACE DOCUMENT'

  return (
    <article className={`tc-doc${zeroMarkExam ? ' tc-zero-mark' : ''}`} lang="en">
      <header className="tc-doc-header">
        <span className="tc-doc-type-tag">{label}</span>
        <h3 className="tc-doc-title">{doc.title}</h3>
        {doc.subtitle && (
          <p className="tc-doc-subtitle">{doc.subtitle}</p>
        )}
        {doc.meta?.length > 0 && (
          <dl className="tc-doc-meta">
            {doc.meta.map(([key, val]) => (
              <div key={key} className="tc-doc-meta-pair">
                <dt>{key}:</dt>
                <dd>{renderHighlightedText(val, evidenceHighlights, allowHighlights)}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      {doc.genre === 'chat' && Array.isArray(doc.messages) ? (
        <div className="tc-chat-list">
          {doc.messages.map((msg, idx) => (
            <div key={`${msg.sender}-${msg.time}-${idx}`} className={`tc-chat-msg${msg.alt ? ' is-alt' : ''}`}>
              <div className="tc-chat-meta">
                <strong>{msg.sender}</strong>
                <span>{msg.time}</span>
              </div>
              <div className="tc-chat-text">
                {renderHighlightedText(msg.text, evidenceHighlights, allowHighlights)}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="tc-doc-body">
          {doc.paragraphs?.map((para, idx) => (
            <p key={idx}>{renderHighlightedText(para, evidenceHighlights, allowHighlights)}</p>
          ))}

          {doc.table && (
            <div className="tc-table-wrap">
              <table className="tc-table">
                <thead>
                  <tr>
                    {doc.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {doc.table.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx}>{renderHighlightedText(cell, evidenceHighlights, allowHighlights)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {doc.bullets?.length > 0 && (
            <ul className="tc-doc-bullets">
              {doc.bullets.map((bullet, idx) => (
                <li key={idx}>
                  {renderHighlightedText(bullet, evidenceHighlights, allowHighlights)}
                </li>
              ))}
            </ul>
          )}

          {doc.footerNote && (
            <p className="tc-doc-footer">
              {renderHighlightedText(doc.footerNote, evidenceHighlights, allowHighlights)}
            </p>
          )}
        </div>
      )}
    </article>
  )
}
