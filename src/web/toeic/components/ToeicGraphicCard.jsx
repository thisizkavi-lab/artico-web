export default function ToeicGraphicCard({ graphic, showBridge = false, language = 'en' }) {
  if (!graphic) return null
  const ja = language === 'ja'
  const colsClass =
    graphic.columns === 2
      ? ' cols-2'
      : graphic.columns === 4
        ? ' cols-4'
        : ''

  return (
    <div className="tc-doc" aria-label={graphic.title}>
      <div className="tc-doc-header">
        <span className="tc-doc-type-tag">{graphic.badge || 'GRAPHIC REFERENCE'}</span>
        <h3 className="tc-doc-title" lang="en">{graphic.title}</h3>
        {graphic.subtitle && (
          <p className="tc-doc-subtitle" lang="en">{graphic.subtitle}</p>
        )}
      </div>

      <div className="tc-doc-body">
        {graphic.type === 'table' && (
          <div className="tc-table-wrap">
            <table className="tc-table">
              <thead>
                <tr>
                  {graphic.headers.map((header) => (
                    <th key={header} lang="en">{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {graphic.rows.map((row, idx) => (
                  <tr
                    key={`${row[0]}-${idx}`}
                    className={showBridge && graphic.highlightRow === idx ? 'is-highlight' : ''}
                  >
                    {row.map((cell, cellIdx) => (
                      <td key={`${idx}-${cellIdx}`} lang="en">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {graphic.type === 'barchart' && (
          <div className="tc-chart-wrap">
            <svg
              className="tc-chart-svg"
              viewBox="0 0 420 210"
              width="100%"
              role="img"
              aria-label={graphic.title}
            >
              <line x1="48" y1="20" x2="48" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
              <line x1="48" y1="170" x2="405" y2="170" stroke="#94a3b8" strokeWidth="1.5" />
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = 170 - frac * 140
                const val = Math.round((graphic.maxValue || 50) * frac)
                return (
                  <g key={frac}>
                    <line x1="48" y1={y} x2="405" y2={y} stroke="#e8eef5" strokeDasharray="3 3" />
                    <text x="40" y={y + 4} textAnchor="end" fontSize="11" fill="#64748b">
                      {val}
                    </text>
                  </g>
                )
              })}
              {graphic.bars.map((bar, idx) => {
                const count = graphic.bars.length
                const slot = 340 / count
                const width = Math.min(54, slot * 0.58)
                const x = 60 + idx * slot + (slot - width) / 2
                const h = ((bar.value || 0) / (graphic.maxValue || 50)) * 140
                const y = 170 - h
                const highlighted = showBridge && graphic.highlightBar === idx
                return (
                  <g key={bar.label}>
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={h}
                      rx="5"
                      fill={highlighted ? '#285bcc' : '#475569'}
                      opacity={showBridge && !highlighted ? 0.45 : 1}
                    />
                    <text x={x + width / 2} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#182433">
                      {bar.value}
                    </text>
                    <text x={x + width / 2} y="188" textAnchor="middle" fontSize="11" fill="#3f5168">
                      {bar.label}
                    </text>
                  </g>
                )
              })}
            </svg>
            {graphic.unit && (
              <p className="tc-chart-caption" lang="en">{graphic.unit}</p>
            )}
          </div>
        )}

        {graphic.type === 'floorplan' && (
          <div className={`tc-floorplan${colsClass}`}>
            {graphic.cells.map((cell, idx) => {
              const highlighted = showBridge && graphic.highlightCell === idx
              return (
                <div
                  key={`${cell.code}-${idx}`}
                  className={`tc-floorplan-cell${cell.corridor ? ' is-corridor' : ''}${highlighted ? ' is-highlight' : ''}`}
                >
                  <div className="tc-floorplan-code" lang="en">{cell.code}</div>
                  <div className="tc-floorplan-label" lang="en">{cell.label}</div>
                </div>
              )
            })}
          </div>
        )}

        {graphic.type === 'coupon' && (
          <div className="tc-coupon">
            {graphic.lines.map((line, idx) => (
              <p
                key={idx}
                lang="en"
                className={`tc-coupon-line${showBridge && graphic.highlightLine === idx ? ' is-highlight' : ''}`}
              >
                {line}
              </p>
            ))}
          </div>
        )}

        {graphic.footnote && (
          <p className="tc-doc-footer" lang="en">{graphic.footnote}</p>
        )}

        {showBridge && (graphic.bridgeNote || graphic.jaBridgeNote) && (
          <div className="tc-inline-note">
            <span className="tc-note-label">
              {ja ? '音声と図表の照合ポイント' : 'Audio & Graphic Match'}
            </span>
            <p className="tc-note-copy">
              {ja ? graphic.jaBridgeNote || graphic.bridgeNote : graphic.bridgeNote}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
