import type { ToeicGraphic, ToeicLanguage } from '../types/toeic'

export interface ToeicGraphicCardProps {
  readonly graphic?: ToeicGraphic | null
  readonly showBridge?: boolean
  readonly language?: ToeicLanguage | string
}

export default function ToeicGraphicCard({ graphic, showBridge = false, language = 'en' }: ToeicGraphicCardProps) {
  if (!graphic) return null
  const ja = language === 'ja'
  const colsClass =
    graphic.type === 'floorplan'
      ? graphic.columns === 2
        ? ' cols-2'
        : graphic.columns === 4
          ? ' cols-4'
          : ''
      : ''
  const isTable = graphic.type === 'table'

  return (
    <div className={`ets-graphic-frame${isTable ? ' is-table-mat' : ''}`} aria-label={graphic.title} lang="en">
      <div className="ets-graphic-inner">
        {graphic.title && <h3 className="ets-graphic-title">{graphic.title}</h3>}
        {graphic.subtitle && <p className="ets-graphic-sub">{graphic.subtitle}</p>}

        {graphic.type === 'table' && (
          <table className="ets-graphic-table">
            <thead>
              <tr>
                {graphic.headers.map((header) => (
                  <th key={header}>{header}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {graphic.rows.map((row, idx) => (
                <tr
                  key={`${String(row[0])}-${idx}`}
                  className={showBridge && graphic.highlightRow === idx ? 'markrow' : undefined}
                >
                  {row.map((cell, cellIdx) => (
                    <td key={`${idx}-${cellIdx}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {graphic.type === 'barchart' && (
          <div>
            <svg viewBox="0 0 420 210" width="100%" role="img" aria-label={graphic.title}>
              <line x1="48" y1="20" x2="48" y2="170" stroke="#17191b" strokeWidth="1.4" />
              <line x1="48" y1="170" x2="405" y2="170" stroke="#17191b" strokeWidth="1.4" />
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = 170 - frac * 140
                const val = Math.round((graphic.maxValue || 50) * frac)
                return (
                  <g key={frac}>
                    <line x1="48" y1={y} x2="405" y2={y} stroke="#d0d4d8" strokeDasharray="3 3" />
                    <text x="40" y={y + 4} textAnchor="end" fontSize="11" fill="#17191b">{val}</text>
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
                      fill={highlighted ? '#2455cc' : '#3a3e44'}
                      stroke="#17191b"
                      strokeWidth="1"
                      opacity={showBridge && !highlighted ? 0.4 : 1}
                    />
                    <text x={x + width / 2} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#17191b">
                      {bar.value}
                    </text>
                    <text x={x + width / 2} y="188" textAnchor="middle" fontSize="11" fill="#17191b">
                      {bar.label}
                    </text>
                  </g>
                )
              })}
            </svg>
            {graphic.unit && (
              <p className="ets-graphic-sub" style={{ margin: '4px 0 0' }}>{graphic.unit}</p>
            )}
          </div>
        )}

        {graphic.type === 'floorplan' && (
          <div className={`tc-floorplan ets-floorplan${colsClass}`}>
            {graphic.cells.map((cell, idx) => {
              const highlighted = showBridge && graphic.highlightCell === idx
              return (
                <div key={`${cell.code}-${idx}`} className={`tc-floorplan-cell${highlighted ? ' is-highlight' : ''}`}>
                  <div style={{ fontWeight: 700, fontSize: 13 }}>{cell.code}</div>
                  <div style={{ fontSize: 13 }}>{cell.label}</div>
                </div>
              )
            })}
          </div>
        )}

        {graphic.type === 'coupon' && (
          <div className="tc-coupon ets-coupon">
            {graphic.lines.map((line, idx) => (
              <p key={idx} className={`tc-coupon-line${showBridge && graphic.highlightLine === idx ? ' is-highlight' : ''}`}>
                {line}
              </p>
            ))}
          </div>
        )}

        {graphic.footnote && (
          <p className="ets-graphic-foot">{graphic.footnote}</p>
        )}

        {showBridge && (graphic.bridgeNote || graphic.jaBridgeNote) && (
          <p className="sm" style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid #c5c9cd' }} lang={ja ? 'ja' : 'en'}>
            <b>{ja ? '音声と図表の照合: ' : 'Audio and graphic link: '}</b>
            {ja ? graphic.jaBridgeNote || graphic.bridgeNote : graphic.bridgeNote}
          </p>
        )}
      </div>
    </div>
  )
}
