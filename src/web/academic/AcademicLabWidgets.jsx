import { useEffect, useId, useMemo, useState } from 'react'
import { getVerifiedPaper } from './sourceRegistry.js'

const OKABE_ITO = ['#0072b2', '#d55e00', '#009e73', '#cc79a7', '#e69f00', '#56b4e9']
const normalizeArrows = (s) => (typeof s === 'string' ? s.replace(/->/g, '→').replace(/<-/g, '←') : s)

const MOVE_META = {
  territory: { en: 'Territory / Background', ja: '研究領域・背景', swatch: '#6b99d4' },
  background: { en: 'Background', ja: '背景', swatch: '#6b99d4' },
  gap: { en: 'Gap / Niche', ja: '研究ギャップ', swatch: '#dc6b6b' },
  claim: { en: 'Central Claim', ja: '中心主張', swatch: '#6c7ee1' },
  evidence: { en: 'Evidence / Data', ja: '根拠・データ', swatch: '#349b76' },
  data: { en: 'Data / Grounds', ja: '根拠データ', swatch: '#349b76' },
  grounds: { en: 'Data / Grounds', ja: '根拠データ', swatch: '#349b76' },
  warrant: { en: 'Warrant', ja: '論拠 (Warrant)', swatch: '#9b7ed9' },
  backing: { en: 'Backing', ja: '裏付け (Backing)', swatch: '#6da56f' },
  qualifier: { en: 'Qualifier', ja: '限定詞 (Qualifier)', swatch: '#d98236' },
  hedge: { en: 'Hedge / Calibration', ja: 'ヘッジ・限定', swatch: '#d98236' },
  rebuttal: { en: 'Rebuttal / Condition', ja: '反論・例外条件', swatch: '#d96b7e' },
  limitation: { en: 'Limitation', ja: '研究の限界', swatch: '#d96b7e' },
  method: { en: 'Method / Design', ja: '手法・設計', swatch: '#3c9d96' },
  result: { en: 'Empirical Result', ja: '実証結果', swatch: '#3b9c73' },
  implication: { en: 'Implication', ja: '学術的含意', swatch: '#5899b8' },
  topic: { en: 'Topic Position', ja: 'トピック位置', swatch: '#5b9bd5' },
  bridge: { en: 'Subject-Verb Bridge', ja: '主語・動詞の橋渡し', swatch: '#94a3b8' },
  stress: { en: 'Stress Position', ja: 'ストレス位置 (焦点)', swatch: '#d98236' },
}

const DEFAULT_AI_MARKERS = [
  'delve',
  'delves',
  'delving',
  'tapestry',
  'pivotal',
  'underscores',
  'underscore',
  'underscoring',
  'intricate',
  'meticulous',
  'meticulously',
  'realm',
  'testament',
  'commendable',
  'multifaceted',
  'ever-evolving',
  'groundbreaking',
  'foster',
  'fostering',
  'harness',
  'leveraging',
  'nuanced',
]

function normalizeMoveKey(raw) {
  if (!raw) return 'neutral'
  const key = String(raw).toLowerCase().trim().replace(/[^a-z]+/g, '-')
  if (key.includes('territory')) return 'territory'
  if (key.includes('background') || key.includes('opening')) return 'territory'
  if (key.includes('gap') || key.includes('niche') || key.includes('problem')) return 'gap'
  if (key.includes('claim') || key.includes('thesis') || key.includes('purpose') || key.includes('occupy')) return 'claim'
  if (key.includes('ground') || key.includes('data') || key.includes('evidence')) return 'evidence'
  if (key.includes('warrant')) return 'warrant'
  if (key.includes('backing')) return 'backing'
  if (key.includes('qualif') || key.includes('hedge')) return 'hedge'
  if (key.includes('rebuttal') || key.includes('limit') || key.includes('caveat')) return 'limitation'
  if (key.includes('method') || key.includes('design')) return 'method'
  if (key.includes('result') || key.includes('finding')) return 'result'
  if (key.includes('implic') || key.includes('conclu') || key.includes('resolution')) return 'implication'
  if (key.includes('topic')) return 'topic'
  if (key.includes('stress')) return 'stress'
  if (key.includes('bridge') || key.includes('verb') || key === 'sv') return 'bridge'
  return 'neutral'
}

function moveLabel(moveKey, isJa) {
  const norm = normalizeMoveKey(moveKey)
  const meta = MOVE_META[norm]
  if (!meta) return String(moveKey || '')
  return isJa ? meta.ja : meta.en
}

function moveSwatch(moveKey) {
  const norm = normalizeMoveKey(moveKey)
  return MOVE_META[norm]?.swatch || '#94a3b8'
}

function lookupPaper(paperId) {
  if (!paperId) return null
  return getVerifiedPaper(paperId) || null
}

function countWords(text) {
  if (!text || typeof text !== 'string') return 0
  const trimmed = text.trim()
  return trimmed ? trimmed.split(/\s+/u).length : 0
}

function escapeRegExp(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function highlightPhrases(text, phrases, className = 'aw2-diff-del') {
  if (!text || !Array.isArray(phrases) || phrases.length === 0) return text
  const cleaned = phrases
    .map((p) => (typeof p === 'string' ? p.trim() : String(p?.phrase || p?.text || '').trim()))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
  if (cleaned.length === 0) return text
  const regex = new RegExp(`(${cleaned.map(escapeRegExp).join('|')})`, 'gi')
  const parts = String(text).split(regex)
  return parts.map((part, idx) => {
    const matched = cleaned.some((p) => p.toLowerCase() === part.toLowerCase())
    if (!matched) return <span key={idx}>{part}</span>
    return (
      <mark key={idx} className={className}>
        {part}
      </mark>
    )
  })
}

function computeOverlapPhrases(sourceText, draftText, minWords = 3) {
  if (!sourceText || !draftText) return []
  const normalize = (s) =>
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9\s'-]/g, ' ')
      .split(/\s+/)
      .filter(Boolean)
  const srcTokens = normalize(sourceText)
  const draftTokens = normalize(draftText)
  if (srcTokens.length < minWords || draftTokens.length < minWords) return []

  const srcNgrams = new Set()
  for (let i = 0; i <= srcTokens.length - minWords; i += 1) {
    srcNgrams.add(srcTokens.slice(i, i + minWords).join(' '))
  }

  const hits = new Set()
  for (let i = 0; i <= draftTokens.length - minWords; i += 1) {
    const gram = draftTokens.slice(i, i + minWords).join(' ')
    if (srcNgrams.has(gram)) {
      let end = i + minWords
      while (end < draftTokens.length) {
        const nextGram = draftTokens.slice(end - minWords + 1, end + 1).join(' ')
        if (srcNgrams.has(nextGram)) end += 1
        else break
      }
      hits.add(draftTokens.slice(i, end).join(' '))
      i = end - 1
    }
  }
  return Array.from(hits)
}

function highlightWordMarkers(text, wordList, className = 'aw2-move-ai-marker') {
  if (!text) return { nodes: null, count: 0 }
  const words = (Array.isArray(wordList) && wordList.length > 0 ? wordList : DEFAULT_AI_MARKERS)
    .map((w) => String(w || '').trim())
    .filter(Boolean)
  if (words.length === 0) return { nodes: text, count: 0 }
  const regex = new RegExp(`\\b(${words.map(escapeRegExp).join('|')})\\b`, 'gi')
  const parts = String(text).split(regex)
  let count = 0
  const nodes = parts.map((part, idx) => {
    const hit = words.some((w) => w.toLowerCase() === part.toLowerCase())
    if (!hit) return <span key={idx}>{part}</span>
    count += 1
    return (
      <mark key={idx} className={className}>
        {part}
      </mark>
    )
  })
  return { nodes, count }
}

export function renderInlineCode(text) {
  if (text === null || text === undefined || typeof text !== 'string') return text
  const cleaned = text
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
  if (!cleaned.includes('`')) return cleaned
  const parts = cleaned.split(/`([^`]+)`/g)
  if (parts.length === 1) return cleaned
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <code key={idx} className="aw2-mono">
        {part}
      </code>
    ) : (
      part
    ),
  )
}

function wrapSvgLabel(rawLabel, maxLineChars = 24) {
  const text = String(rawLabel || '').trim()
  if (text.length < 18) return [text]
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length <= 1) {
    if (text.length <= maxLineChars) return [text]
    const mid = Math.ceil(text.length / 2)
    return [text.slice(0, mid), text.slice(mid)]
  }
  let bestSplit = 1
  let bestScore = Infinity
  for (let i = 1; i < words.length; i += 1) {
    const l1 = words.slice(0, i).join(' ')
    const l2 = words.slice(i).join(' ')
    const maxLen = Math.max(l1.length, l2.length)
    const parenBonus = words[i].startsWith('(') && maxLen <= maxLineChars ? -4 : 0
    const score = maxLen + Math.abs(l1.length - l2.length) * 0.15 + parenBonus
    if (score < bestScore) {
      bestScore = score
      bestSplit = i
    }
  }
  let line1 = words.slice(0, bestSplit).join(' ')
  let line2 = words.slice(bestSplit).join(' ')
  if (line1.length > maxLineChars + 4) line1 = `${line1.slice(0, maxLineChars + 1)}...`
  if (line2.length > maxLineChars + 4) line2 = `${line2.slice(0, maxLineChars + 1)}...`
  return [line1, line2]
}

function buildNumericTicks(min, max, count = 5) {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0, 1]
  const span = max - min
  if (span <= 0) return [+min.toFixed(1)]
  const ticks = []
  for (let i = 0; i < count; i += 1) {
    const raw = min + (span * i) / (count - 1)
    const rounded = Math.abs(raw - Math.round(raw)) < 0.04 ? Math.round(raw) : +raw.toFixed(1)
    if (ticks.length === 0 || Math.abs(ticks[ticks.length - 1] - rounded) > 1e-6) {
      ticks.push(rounded)
    }
  }
  return ticks
}

/* ==========================================================================
   Reusable Primitive 1: InlineDiffView
   ========================================================================== */
export function InlineDiffView({ segments, showEdits = true }) {
  if (!Array.isArray(segments) || segments.length === 0) return null
  return (
    <div className="aw2-diff-box">
      {segments.map((seg, idx) => {
        const type = seg?.type || 'same'
        const content = renderInlineCode(seg?.text ?? '')
        if (type === 'del') {
          if (!showEdits) return null
          return (
            <del key={idx} className="aw2-diff-del">
              {content}
            </del>
          )
        }
        if (type === 'add') {
          if (!showEdits) return <span key={idx}>{content}</span>
          return (
            <ins key={idx} className="aw2-diff-add">
              {content}
            </ins>
          )
        }
        return <span key={idx}>{content}</span>
      })}
    </div>
  )
}

/* ==========================================================================
   Reusable Primitive 2: ManuscriptPaperSurface
   ========================================================================== */
export function ManuscriptPaperSurface({
  title,
  venue,
  citation,
  doi,
  license,
  simulatedNote,
  paragraphs = [],
  activeMoves,
  showOverlays = true,
  selectedSpanId,
  onSelectSpan,
  isJa = false,
}) {
  return (
    <div className="aw2-manuscript-sheet">
      {(title || venue || citation || license || simulatedNote) && (
        <header className="aw2-manuscript-header">
          <div className="aw2-manuscript-meta" style={{ marginBottom: title ? '0.25rem' : 0 }}>
            {[
              venue,
              license,
              simulatedNote ? (isJa ? '模擬教材抜粋' : 'Simulated teaching excerpt') : null,
              citation,
            ]
              .filter(Boolean)
              .map((part, idx) => (
                <span key={idx}>
                  {idx > 0 ? '· ' : ''}
                  {part}
                </span>
              ))}
            {doi && (
              <span className="aw2-mono">
                · DOI:{' '}
                {String(doi).startsWith('http') ? (
                  <a href={doi} target="_blank" rel="noopener noreferrer">
                    {doi}
                  </a>
                ) : (
                  <a href={`https://doi.org/${doi}`} target="_blank" rel="noopener noreferrer">
                    {doi}
                  </a>
                )}
              </span>
            )}
          </div>
          {title && <h4 className="aw2-manuscript-title" style={{ marginBottom: 0 }}>{title}</h4>}
        </header>
      )}

      {paragraphs.map((para, pIdx) => {
        const spans = Array.isArray(para?.spans)
          ? para.spans
          : para?.text
            ? [{ text: para.text, move: para.move || 'neutral', note: para.note }]
            : []
        return (
          <div key={para?.id || pIdx} className="aw2-manuscript-section">
            {para?.heading && <h5 className="aw2-manuscript-subhead">{para.heading}</h5>}
            <p className="aw2-manuscript-prose">
              {spans.map((sp, sIdx) => {
                const spanId = sp?.id || `${pIdx}-${sIdx}`
                const moveKey = normalizeMoveKey(sp?.move || sp?.role)
                const isAnnotated = moveKey !== 'neutral' || Boolean(sp?.note)
                const isVisible =
                  showOverlays &&
                  isAnnotated &&
                  (!activeMoves || activeMoves.has('all') || activeMoves.has(moveKey))
                const isSelected = selectedSpanId === spanId

                if (!isAnnotated) {
                  return <span key={spanId}>{sp?.text || ''} </span>
                }

                return (
                  <span
                    key={spanId}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={[
                      'aw2-move-span',
                      'is-interactive',
                      isVisible ? `aw2-move-${moveKey}` : 'is-dimmed',
                      isSelected ? 'is-selected' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    onClick={() => onSelectSpan?.({ ...sp, id: spanId, moveKey, section: para?.heading })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectSpan?.({ ...sp, id: spanId, moveKey, section: para?.heading })
                      }
                    }}
                  >
                    {sp?.text || ''}
                  </span>
                )
              })}
            </p>
          </div>
        )
      })}
    </div>
  )
}

/* ==========================================================================
   Reusable Primitive 3: ScientificSvgChart (Okabe-Ito Colorblind-Safe)
   ========================================================================== */
export function ScientificSvgChart({ chartSpec, isJa = false }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [excludeOutlier, setExcludeOutlier] = useState(false)

  useEffect(() => {
    setSelectedIdx(0)
    setExcludeOutlier(false)
  }, [chartSpec])

  if (!chartSpec) return null

  const kind = chartSpec.kind || chartSpec.type || 'bar-ci'
  const width = 640
  const height = 310
  const pad = { left: 68, right: 28, top: 34, bottom: 54 }
  const plotW = width - pad.left - pad.right
  const plotH = height - pad.top - pad.bottom

  if (kind === 'bar-ci') {
    const barHeight = 336
    const barPad = { left: 68, right: 28, top: 32, bottom: 76 }
    const barPlotW = width - barPad.left - barPad.right
    const barPlotH = barHeight - barPad.top - barPad.bottom
    const rawBars = chartSpec.bars || chartSpec.series || chartSpec.data || []
    const bars = Array.isArray(rawBars) && rawBars.length > 0
      ? rawBars.map((b, idx) => {
          const val = Number(b.value ?? b.mean ?? 0)
          const err = Number(b.ci ?? b.se ?? 0)
          const ciLow = Number.isFinite(Number(b.ciLow)) ? Number(b.ciLow) : val - err
          const ciHigh = Number.isFinite(Number(b.ciHigh)) ? Number(b.ciHigh) : val + err
          return {
            label: b.label || b.name || `Group ${idx + 1}`,
            group: b.group || '',
            value: val,
            ciLow,
            ciHigh,
            n: b.n,
            pValue: b.pValue || '',
            note: b.note || '',
            color: b.color || OKABE_ITO[idx % OKABE_ITO.length],
          }
        })
      : [
          { label: 'Control', value: 18.2, ciLow: 15.6, ciHigh: 20.8, n: 64, color: OKABE_ITO[0] },
          { label: 'Intervention', value: 24.7, ciLow: 22.1, ciHigh: 27.3, n: 64, color: OKABE_ITO[2] },
        ]

    const minVal = Math.min(...bars.map((b) => Math.min(b.value, b.ciLow)))
    const maxVal = Math.max(...bars.map((b) => Math.max(b.value, b.ciHigh)))
    const configuredYMin = Number.isFinite(Number(chartSpec.yMin))
      ? Number(chartSpec.yMin)
      : minVal < 0
        ? Math.floor(minVal * 1.15 * 10) / 10
        : 0
    const yMin = Math.min(configuredYMin, minVal)
    const configuredYMax = Number.isFinite(Number(chartSpec.yMax))
      ? Number(chartSpec.yMax)
      : Math.max(yMin + 1, +(maxVal * 1.2).toFixed(2))
    const preliminarySpan = Math.max(configuredYMax - yMin, maxVal - yMin, 0.1)
    const yMax = Math.ceil(Math.max(configuredYMax, maxVal + preliminarySpan * 0.16) * 100) / 100
    const span = yMax - yMin || 1
    const ticks = [0, 0.25, 0.5, 0.75, 1].map((f) => +(yMin + span * f).toFixed(2))
    const toY = (v) => barPad.top + barPlotH - ((v - yMin) / span) * barPlotH
    const usePointWhiskers = yMin > 0 || chartSpec.unit === 'ratio'
    const barAnchorVal = yMin < 0 && yMax > 0 ? 0 : yMin
    const yBarAnchor = toY(barAnchorVal)
    const hasBaseline = Number.isFinite(Number(chartSpec.baselineValue))
    const baselineVal = hasBaseline ? Number(chartSpec.baselineValue) : null
    const slotW = barPlotW / bars.length
    const barW = Math.min(76, slotW * 0.48)
    const maxLineChars = Math.max(20, Math.floor(slotW / 6.2))
    const wrappedLabels = bars.map((b) => wrapSvgLabel(b.label, maxLineChars))
    const hasWrappedLabels = wrappedLabels.some((lines) => lines.length > 1)
    const activeBar = bars[selectedIdx] || bars[0]

    return (
      <figure className="aw2-svg-figure" style={{ margin: 0 }}>
        <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.35rem' }}>
          <strong style={{ fontSize: '0.94rem', color: 'var(--aw2-ink)' }}>
            {chartSpec.title || (isJa ? '95%信頼区間付き比較グラフ' : 'Group Comparison with 95% Confidence Intervals')}
          </strong>
          {chartSpec.simulatedNote && (
            <span className="aw2-badge aw2-badge-amber">{chartSpec.simulatedNote}</span>
          )}
        </div>
        {chartSpec.subtitle && (
          <p style={{ margin: '0 0 0.45rem', fontSize: '0.82rem', color: 'var(--aw2-muted)' }}>
            {renderInlineCode(chartSpec.subtitle)}
          </p>
        )}
        {hasBaseline && chartSpec.baselineLabel && (
          <div className="aw2-svg-legend" aria-label={isJa ? '基準線凡例' : 'Reference baseline legend'}>
            <span className="aw2-svg-legend-pill">
              <span className="aw2-svg-dash-swatch" aria-hidden="true" />
              <span>{chartSpec.baselineLabel}</span>
            </span>
          </div>
        )}
        <svg
          viewBox={`0 0 ${width} ${barHeight}`}
          role="img"
          aria-label={chartSpec.title || (usePointWhiskers ? 'Scientific point estimate and 95% confidence interval chart' : 'Scientific bar chart')}
        >
          {ticks.map((t, i) => {
            const y = toY(t)
            return (
              <g key={i}>
                <line x1={barPad.left} y1={y} x2={width - barPad.right} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                <text x={barPad.left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#475569">
                  {t}
                </text>
              </g>
            )
          })}
          <line x1={barPad.left} y1={barPad.top} x2={barPad.left} y2={barPad.top + barPlotH} stroke="#334155" strokeWidth="1.5" />
          <line x1={barPad.left} y1={barPad.top + barPlotH} x2={width - barPad.right} y2={barPad.top + barPlotH} stroke="#334155" strokeWidth="1.5" />

          {hasBaseline && baselineVal >= yMin && baselineVal <= yMax && (
            <g>
              {chartSpec.baselineLabel && <title>{chartSpec.baselineLabel}</title>}
              <line
                x1={barPad.left}
                y1={toY(baselineVal)}
                x2={width - barPad.right}
                y2={toY(baselineVal)}
                stroke="#991b1b"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />
            </g>
          )}

          {bars.map((b, idx) => {
            const cx = barPad.left + slotW * idx + slotW / 2
            const yVal = toY(b.value)
            const rectY = Math.min(yVal, yBarAnchor)
            const rectH = Math.max(3, Math.abs(yBarAnchor - yVal))
            const yLo = toY(b.ciLow)
            const yHi = toY(b.ciHigh)
            const isSel = idx === selectedIdx
            const labelLines = wrappedLabels[idx]
            const valueLabelY = Math.max(barPad.top + 12, yHi - 10)
            return (
              <g
                key={idx}
                style={{ cursor: 'pointer' }}
                tabIndex={0}
                role="button"
                aria-label={`${b.label}: ${b.value} (95% CI ${b.ciLow} to ${b.ciHigh})`}
                onClick={() => setSelectedIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedIdx(idx)
                  }
                }}
              >
                {usePointWhiskers ? (
                  <>
                    <rect
                      x={cx - slotW * 0.36}
                      y={barPad.top}
                      width={slotW * 0.72}
                      height={barPlotH}
                      fill="transparent"
                    />
                    {isSel && (
                      <rect
                        x={cx - 24}
                        y={Math.max(barPad.top + 2, yHi - 4)}
                        width={48}
                        height={Math.max(12, yLo - yHi + 8)}
                        fill={b.color}
                        fillOpacity="0.1"
                        rx="8"
                      />
                    )}
                    <line x1={cx} y1={yHi} x2={cx} y2={yLo} stroke={b.color} strokeWidth="2.8" />
                    <line x1={cx - 10} y1={yHi} x2={cx + 10} y2={yHi} stroke={b.color} strokeWidth="2.2" />
                    <line x1={cx - 10} y1={yLo} x2={cx + 10} y2={yLo} stroke={b.color} strokeWidth="2.2" />
                    {isSel && (
                      <circle
                        cx={cx}
                        cy={yVal}
                        r="11.5"
                        fill="none"
                        stroke="#17212f"
                        strokeWidth="1.4"
                        strokeDasharray="3 2"
                      />
                    )}
                    <circle
                      cx={cx}
                      cy={yVal}
                      r={isSel ? 7.5 : 6.5}
                      fill={b.color}
                      stroke="#17212f"
                      strokeWidth={isSel ? 2.2 : 1.5}
                    />
                  </>
                ) : (
                  <>
                    <rect
                      x={cx - barW / 2}
                      y={rectY}
                      width={barW}
                      height={rectH}
                      fill={b.color}
                      fillOpacity={isSel ? 0.92 : 0.72}
                      stroke={isSel ? '#17212f' : b.color}
                      strokeWidth={isSel ? 2 : 1}
                      rx="3"
                    />
                    <line x1={cx} y1={yHi} x2={cx} y2={yLo} stroke="#17212f" strokeWidth="2" />
                    <line x1={cx - 8} y1={yHi} x2={cx + 8} y2={yHi} stroke="#17212f" strokeWidth="2" />
                    <line x1={cx - 8} y1={yLo} x2={cx + 8} y2={yLo} stroke="#17212f" strokeWidth="2" />
                  </>
                )}
                <text x={cx} y={valueLabelY} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#17212f">
                  {b.value}
                  {chartSpec.unit && chartSpec.unit !== 'ratio' && chartSpec.unit !== 'd' ? ` ${chartSpec.unit}` : ''}
                </text>
                <text x={cx} y={barPad.top + barPlotH + 16} textAnchor="middle" fontSize="10.6" fill="#17212f">
                  {labelLines.map((line, lIdx) => (
                    <tspan key={lIdx} x={cx} dy={lIdx === 0 ? 0 : 13}>
                      {line}
                    </tspan>
                  ))}
                </text>
                {(b.pValue || b.n) && (
                  <text
                    x={cx}
                    y={barPad.top + barPlotH + (hasWrappedLabels ? 45 : 32)}
                    textAnchor="middle"
                    fontSize="10.2"
                    fill="#475569"
                  >
                    {b.pValue || `n = ${b.n}`}
                  </text>
                )}
              </g>
            )
          })}

          {chartSpec.yLabel && (
            <text
              x="16"
              y={barPad.top + barPlotH / 2}
              transform={`rotate(-90 16 ${barPad.top + barPlotH / 2})`}
              textAnchor="middle"
              fontSize="11"
              fontWeight="600"
              fill="#334155"
            >
              {chartSpec.yLabel}
            </text>
          )}
          {chartSpec.xLabel && (
            <text x={barPad.left + barPlotW / 2} y={barHeight - 8} textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
              {chartSpec.xLabel}
            </text>
          )}
        </svg>

        {activeBar && (
          <div className="aw2-callout aw2-callout-blue" style={{ marginTop: '0.65rem', padding: '0.65rem 0.9rem' }}>
            <div style={{ fontSize: '0.86rem' }}>
              <strong>{activeBar.label}</strong>
              {activeBar.group ? ` (${activeBar.group})` : ''}:{' '}
              <span className="aw2-mono">
                {activeBar.value}
                {chartSpec.unit && chartSpec.unit !== 'ratio' ? ` ${chartSpec.unit}` : ''} · 95% CI [{activeBar.ciLow}, {activeBar.ciHigh}]
                {activeBar.pValue ? ` · ${activeBar.pValue}` : ''}
                {activeBar.n ? ` · n = ${activeBar.n}` : ''}
              </span>
            </div>
            {activeBar.note && (
              <p style={{ margin: '0.3rem 0 0', fontSize: '0.84rem', color: 'var(--aw2-ink-soft)' }}>
                {renderInlineCode(activeBar.note)}
              </p>
            )}
          </div>
        )}
        {chartSpec.caption && <figcaption className="aw2-svg-caption">{renderInlineCode(chartSpec.caption)}</figcaption>}
        {chartSpec.sourceNote && (
          <p style={{ margin: '0.4rem 0 0', fontSize: '0.78rem', color: 'var(--aw2-muted)' }}>
            {renderInlineCode(chartSpec.sourceNote)}
          </p>
        )}
      </figure>
    )
  }

  if (kind === 'scatter-reg') {
    const rawPts = Array.isArray(chartSpec.points) && chartSpec.points.length > 0
      ? chartSpec.points
      : [
          { x: 1, y: 14 },
          { x: 2, y: 18 },
          { x: 3, y: 21 },
          { x: 4, y: 25 },
          { x: 5, y: 27 },
          { x: 6, y: 31 },
          { x: 7, y: 33 },
          { x: 8, y: 58, outlier: true, label: 'Influential outlier' },
        ]
    const hasOutlier = rawPts.some((p) => p.outlier)
    const activePts = excludeOutlier ? rawPts.filter((p) => !p.outlier) : rawPts
    const xs = rawPts.map((p) => Number(p.x))
    const ys = rawPts.map((p) => Number(p.y))
    const xMin = Math.min(0, ...xs)
    const xMax = Math.max(1, ...xs) * 1.08
    const yMin = Math.min(0, ...ys)
    const yMax = Math.max(1, ...ys) * 1.12

    const toX = (x) => pad.left + ((x - xMin) / (xMax - xMin || 1)) * plotW
    const toY = (y) => pad.top + plotH - ((y - yMin) / (yMax - yMin || 1)) * plotH

    const meanX = activePts.reduce((s, p) => s + Number(p.x), 0) / Math.max(1, activePts.length)
    const meanY = activePts.reduce((s, p) => s + Number(p.y), 0) / Math.max(1, activePts.length)
    let num = 0
    let denX = 0
    let denY = 0
    for (const p of activePts) {
      const dx = Number(p.x) - meanX
      const dy = Number(p.y) - meanY
      num += dx * dy
      denX += dx * dx
      denY += dy * dy
    }
    const slope = denX > 0 ? num / denX : 0
    const intercept = meanY - slope * meanX
    const rVal = denX > 0 && denY > 0 ? num / Math.sqrt(denX * denY) : 0

    const x1 = Math.min(...xs)
    const x2 = Math.max(...xs)
    const y1 = intercept + slope * x1
    const y2 = intercept + slope * x2
    const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => +(yMin + (yMax - yMin) * f).toFixed(1))
    const xTicks = buildNumericTicks(xMin, xMax, 5)

    return (
      <figure className="aw2-svg-figure" style={{ margin: 0 }}>
        <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.55rem' }}>
          <strong style={{ fontSize: '0.94rem' }}>
            {chartSpec.title || (isJa ? '散布図と線形回帰・外れ値感度分析' : 'Scatter Plot, Linear Fit & Outlier Sensitivity')}
          </strong>
          {hasOutlier && (
            <button
              type="button"
              className={`aw2-btn aw2-btn-sm ${excludeOutlier ? 'aw2-btn-primary' : ''}`}
              aria-pressed={excludeOutlier}
              onClick={() => setExcludeOutlier((v) => !v)}
            >
              {excludeOutlier
                ? isJa ? '外れ値を除外中 (元に戻す)' : 'Outlier Excluded (Include All)'
                : isJa ? '感度分析: 外れ値を除外して比較' : 'Sensitivity Check: Exclude Outlier'}
            </button>
          )}
        </div>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={chartSpec.title || 'Scientific scatter plot'}>
          {yTicks.map((t, i) => {
            const y = toY(t)
            return (
              <g key={i}>
                <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#e2e8f0" strokeWidth="1" />
                <text x={pad.left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#475569">
                  {t}
                </text>
              </g>
            )
          })}
          {xTicks.map((t, i) => {
            const x = toX(t)
            return (
              <g key={`xt-${i}`}>
                {i > 0 && <line x1={x} y1={pad.top} x2={x} y2={pad.top + plotH} stroke="#eef2f7" strokeWidth="1" />}
                <line x1={x} y1={pad.top + plotH} x2={x} y2={pad.top + plotH + 6} stroke="#334155" strokeWidth="1.2" />
                <text x={x} y={pad.top + plotH + 20} textAnchor="middle" fontSize="11" fill="#475569">
                  {t}
                </text>
              </g>
            )
          })}
          <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} stroke="#334155" strokeWidth="1.5" />
          <line x1={pad.left} y1={pad.top + plotH} x2={width - pad.right} y2={pad.top + plotH} stroke="#334155" strokeWidth="1.5" />

          <line
            x1={toX(x1)}
            y1={toY(y1)}
            x2={toX(x2)}
            y2={toY(y2)}
            stroke={OKABE_ITO[0]}
            strokeWidth="2.4"
            strokeDasharray="6 4"
          />

          {rawPts.map((p, idx) => {
            const cx = toX(Number(p.x))
            const cy = toY(Number(p.y))
            const muted = excludeOutlier && p.outlier
            return (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={p.outlier ? 7 : 5}
                  fill={p.outlier ? OKABE_ITO[1] : OKABE_ITO[2]}
                  fillOpacity={muted ? 0.25 : 0.9}
                  stroke="#17212f"
                  strokeWidth={p.outlier ? 1.8 : 1}
                />
                {p.outlier && (
                  <text x={cx - 10} y={Math.max(18, cy - 12)} textAnchor="end" fontSize="11" fontWeight="700" fill="#991b1b">
                    {p.label || 'Outlier'}
                  </text>
                )}
              </g>
            )
          })}

          {chartSpec.yLabel && (
            <text
              x="18"
              y={pad.top + plotH / 2}
              transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#334155"
            >
              {chartSpec.yLabel}
            </text>
          )}
          {chartSpec.xLabel && (
            <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">
              {chartSpec.xLabel}
            </text>
          )}
        </svg>
        <div className="aw2-callout aw2-callout-blue" style={{ marginTop: '0.65rem', padding: '0.65rem 0.9rem' }}>
          <span className="aw2-mono" style={{ fontSize: '0.84rem' }}>
            n = {activePts.length} · slope = {slope.toFixed(2)} · r = {rVal.toFixed(2)} (r² = {(rVal * rVal).toFixed(2)})
          </span>
        </div>
        {chartSpec.caption && <figcaption className="aw2-svg-caption">{renderInlineCode(chartSpec.caption)}</figcaption>}
      </figure>
    )
  }

  // dose-curve (two-arm comparison curve)
  const rawCurves = chartSpec.curves || chartSpec.series || [
    {
      name: 'Treatment Arm',
      points: [
        { x: 0, y: 12 },
        { x: 2, y: 24 },
        { x: 4, y: 39 },
        { x: 6, y: 47 },
        { x: 8, y: 50 },
      ],
    },
    {
      name: 'Control Arm',
      points: [
        { x: 0, y: 12 },
        { x: 2, y: 15 },
        { x: 4, y: 18 },
        { x: 6, y: 19 },
        { x: 8, y: 21 },
      ],
    },
  ]
  const allPts = rawCurves.flatMap((c) => (Array.isArray(c.points) ? c.points : []))
  const xs = allPts.map((p) => Number(p.x)).filter(Number.isFinite)
  const ys = allPts.map((p) => Number(p.y)).filter(Number.isFinite)
  const xMin = xs.length ? Math.min(...xs) : 0
  const xMax = xs.length ? Math.max(...xs) : 10
  const yMin = 0
  const yMax = Math.max(1, ...ys) * 1.18
  const toX = (x) => pad.left + ((x - xMin) / (xMax - xMin || 1)) * plotW
  const toY = (y) => pad.top + plotH - ((y - yMin) / (yMax - yMin || 1)) * plotH
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => +(yMax * f).toFixed(1))
  const uniqueSortedXs = Array.from(new Set(xs)).sort((a, b) => a - b)
  const xTicks =
    uniqueSortedXs.length >= 2 && uniqueSortedXs.length <= 7
      ? uniqueSortedXs
      : buildNumericTicks(xMin, xMax, 5)

  return (
    <figure className="aw2-svg-figure" style={{ margin: 0 }}>
      <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.55rem' }}>
        <strong style={{ fontSize: '0.94rem' }}>
          {chartSpec.title || (isJa ? '2群経時・用量反応曲線' : 'Two-Arm Comparison Curve')}
        </strong>
        {chartSpec.simulatedNote && (
          <span className="aw2-badge aw2-badge-amber">{chartSpec.simulatedNote}</span>
        )}
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={chartSpec.title || 'Two-arm comparison curve'}>
        {yTicks.map((t, i) => {
          const y = toY(t)
          return (
            <g key={i}>
              <line x1={pad.left} y1={y} x2={width - pad.right} y2={y} stroke="#e2e8f0" strokeWidth="1" />
              <text x={pad.left - 10} y={y + 4} textAnchor="end" fontSize="11" fill="#475569">
                {t}
              </text>
            </g>
          )
        })}
        {xTicks.map((t, i) => {
          const x = toX(t)
          return (
            <g key={`dxt-${i}`}>
              {i > 0 && <line x1={x} y1={pad.top} x2={x} y2={pad.top + plotH} stroke="#eef2f7" strokeWidth="1" />}
              <line x1={x} y1={pad.top + plotH} x2={x} y2={pad.top + plotH + 6} stroke="#334155" strokeWidth="1.2" />
              <text x={x} y={pad.top + plotH + 20} textAnchor="middle" fontSize="11" fill="#475569">
                {t}
              </text>
            </g>
          )
        })}
        <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} stroke="#334155" strokeWidth="1.5" />
        <line x1={pad.left} y1={pad.top + plotH} x2={width - pad.right} y2={pad.top + plotH} stroke="#334155" strokeWidth="1.5" />

        {rawCurves.map((curve, cIdx) => {
          const color = curve.color || OKABE_ITO[cIdx % OKABE_ITO.length]
          const pts = Array.isArray(curve.points) ? curve.points : []
          const d = pts
            .map((p, i) => `${i === 0 ? 'M' : 'L'} ${toX(Number(p.x)).toFixed(1)} ${toY(Number(p.y)).toFixed(1)}`)
            .join(' ')
          return (
            <g key={cIdx}>
              <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth="2.6"
                strokeDasharray={cIdx % 2 === 1 ? '7 4' : undefined}
              />
              {pts.map((p, pIdx) => {
                const cx = toX(Number(p.x))
                const cy = toY(Number(p.y))
                return cIdx % 2 === 0 ? (
                  <circle key={pIdx} cx={cx} cy={cy} r="4.5" fill={color} stroke="#ffffff" strokeWidth="1.5" />
                ) : (
                  <rect key={pIdx} x={cx - 4} y={cy - 4} width="8" height="8" fill={color} stroke="#ffffff" strokeWidth="1.5" />
                )
              })}
              <g transform={`translate(${pad.left + 12 + cIdx * 185}, ${pad.top - 14})`}>
                <line
                  x1="0"
                  y1="0"
                  x2="20"
                  y2="0"
                  stroke={color}
                  strokeWidth="2.6"
                  strokeDasharray={cIdx % 2 === 1 ? '6 3' : undefined}
                />
                <text x="26" y="4" fontSize="11.5" fontWeight="600" fill="#17212f">
                  {curve.name || `Series ${cIdx + 1}`}
                </text>
              </g>
            </g>
          )
        })}

        {chartSpec.yLabel && (
          <text
            x="18"
            y={pad.top + plotH / 2}
            transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
            textAnchor="middle"
            fontSize="11.5"
            fontWeight="600"
            fill="#334155"
          >
            {chartSpec.yLabel}
          </text>
        )}
        {chartSpec.xLabel && (
          <text x={pad.left + plotW / 2} y={height - 8} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#334155">
            {chartSpec.xLabel}
          </text>
        )}
      </svg>
      {chartSpec.caption && <figcaption className="aw2-svg-caption">{renderInlineCode(chartSpec.caption)}</figcaption>}
    </figure>
  )
}

/* ==========================================================================
   Lab 1: register-lab (4-Register Live Translator)
   ========================================================================== */
export function RegisterLab({ labData, isJa = false }) {
  const registers = useMemo(
    () => (Array.isArray(labData?.registers) ? labData.registers : []),
    [labData],
  )
  const [activeIdx, setActiveIdx] = useState(0)
  const [showTable, setShowTable] = useState(false)

  useEffect(() => {
    setActiveIdx(0)
    setShowTable(false)
  }, [labData])

  if (registers.length === 0) return null
  const current = registers[activeIdx] || registers[0]
  const notesList = Array.isArray(current.notes)
    ? current.notes
    : current.notes
      ? [current.notes]
      : []

  return (
    <section className="aw2-lab" aria-label={isJa ? '4レジスター変換ラボ' : 'Four-Register Live Translator'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? 'インタラクティブ実験室 · レジスター比較' : 'Interactive Lab · Register Shift'}</span>
          <h3>{labData?.title || (isJa ? '同じ実証知見の4レジスター変換' : 'One Empirical Finding Across Four Registers')}</h3>
        </div>
        <button
          type="button"
          className="aw2-btn aw2-btn-sm"
          aria-expanded={showTable}
          onClick={() => setShowTable((v) => !v)}
        >
          {showTable
            ? isJa ? '比較表を閉じる' : 'Hide Comparison Matrix'
            : isJa ? '全レジスター比較表を見る' : 'Compare All Registers'}
        </button>
      </div>

      <div className="aw2-lab-body">
        {(labData?.finding || labData?.sourceNote) && (
          <div className="aw2-callout aw2-callout-blue">
            <strong className="aw2-callout-title">
              {labData?.finding
                ? isJa ? '元の実証データ (共通の事実)' : 'Underlying Empirical Finding'
                : isJa ? '検証・教材ノート' : 'Contextual Source Note'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.92rem' }}>{labData.finding || labData.sourceNote}</p>
          </div>
        )}

        <div className="aw2-segmented" role="tablist" aria-label={isJa ? 'レジスター選択' : 'Select register'}>
          {registers.map((reg, idx) => (
            <button
              key={reg.id || idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIdx}
              className={idx === activeIdx ? 'is-active' : ''}
              onClick={() => setActiveIdx(idx)}
            >
              {reg.label || reg.name}
            </button>
          ))}
        </div>

        <div className="aw2-lab-panel" role="tabpanel">
          <div className="aw2-meta-line" style={{ marginBottom: '0.65rem' }}>
            <span>
              <strong>{isJa ? '想定読者:' : 'Audience:'}</strong> {current.audience || 'General'}
            </span>
            {(current.contract || current.epistemicContract) && (
              <>
                <span>·</span>
                <span>{current.contract || current.epistemicContract}</span>
              </>
            )}
          </div>

          <blockquote
            className="aw2-serif"
            style={{
              margin: '0 0 0.9rem',
              padding: '1rem 1.2rem',
              background: 'var(--aw2-paper)',
              border: '1px solid var(--aw2-border)',
              borderLeft: '4px solid var(--aw2-accent)',
              borderRadius: '4px 9px 9px 4px',
              fontSize: '1.08rem',
              lineHeight: 1.78,
            }}
          >
            {Array.isArray(current.markers) && current.markers.length > 0
              ? highlightPhrases(current.text, current.markers, 'aw2-move-territory')
              : current.text}
          </blockquote>

          {notesList.length > 0 && (
            <div>
              <strong className="aw2-kicker" style={{ display: 'block' }}>
                {isJa ? '語彙・統語・認識契約の観察ポイント' : 'Register Markers & Epistemic Contract'}
              </strong>
              <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.2rem', fontSize: '0.9rem', color: 'var(--aw2-ink-soft)' }}>
                {notesList.map((n, i) => (
                  <li key={i} style={{ marginBottom: '0.3rem' }}>
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {showTable && (
          <div className="aw2-table-wrap">
            <table className="aw2-table">
              <thead>
                <tr>
                  <th>{isJa ? 'レジスター' : 'Register'}</th>
                  <th>{isJa ? '想定読者' : 'Reader'}</th>
                  <th>{isJa ? '文体・認識契約の特徴' : 'Syntactic & Epistemic Profile'}</th>
                </tr>
              </thead>
              <tbody>
                {registers.map((reg, idx) => (
                  <tr key={reg.id || idx}>
                    <td><strong>{reg.label || reg.name}</strong></td>
                    <td>{reg.audience || '-'}</td>
                    <td>
                      {Array.isArray(reg.notes) ? reg.notes.join(' / ') : reg.notes || reg.contract || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 2: toulmin-lab (Toulmin 6-Component X-Ray + Peircean Inference Modes)
   ========================================================================== */
export function ToulminLab({ labData, isJa = false }) {
  const argument = labData?.argument || labData?.toulmin || {}
  const components = useMemo(
    () => (Array.isArray(argument.components) ? argument.components : Array.isArray(labData?.components) ? labData.components : []),
    [argument, labData],
  )
  const inferences = useMemo(
    () => (Array.isArray(labData?.inferences) ? labData.inferences : []),
    [labData],
  )

  const [selectedRoleIdx, setSelectedRoleIdx] = useState(0)
  const [highlightAll, setHighlightAll] = useState(true)
  const [activeInfIdx, setActiveInfIdx] = useState(0)

  useEffect(() => {
    setSelectedRoleIdx(0)
    setHighlightAll(true)
    setActiveInfIdx(0)
  }, [labData])

  if (components.length === 0 && inferences.length === 0) return null
  const activeComp = components[selectedRoleIdx] || components[0]
  const activeInf = inferences[activeInfIdx] || inferences[0]

  return (
    <section className="aw2-lab" aria-label={isJa ? 'トゥールミン論証X線ラボ' : 'Toulmin Argument X-Ray & Inference Lab'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '論証構造X線 · トゥールミンとパース推論' : 'Argument X-Ray · Toulmin & Peircean Inference'}</span>
          <h3>{argument.title || labData?.title || (isJa ? '6要素で学術主張を解剖する' : 'Dissecting a Scholarly Argument into Six Toulmin Roles')}</h3>
        </div>
        {components.length > 0 && (
          <button
            type="button"
            className={`aw2-btn aw2-btn-sm ${highlightAll ? 'aw2-btn-primary' : ''}`}
            aria-pressed={highlightAll}
            onClick={() => setHighlightAll((v) => !v)}
          >
            {highlightAll
              ? isJa ? '全ロールを色分け表示中' : 'Showing All Roles'
              : isJa ? '選択ロールのみ強調中' : 'Focused on Selected Role'}
          </button>
        )}
      </div>

      <div className="aw2-lab-body">
        {argument.context && (
          <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--aw2-muted)' }}>{argument.context}</p>
        )}

        {components.length > 0 && (
          <>
            <div className="aw2-move-legend" role="group" aria-label={isJa ? 'トゥールミン要素の選択' : 'Select Toulmin component'}>
              {components.map((comp, idx) => {
                const key = normalizeMoveKey(comp.role)
                return (
                  <button
                    key={comp.role || idx}
                    type="button"
                    className={`aw2-move-chip ${idx === selectedRoleIdx ? 'is-active' : ''}`}
                    aria-pressed={idx === selectedRoleIdx}
                    onClick={() => setSelectedRoleIdx(idx)}
                  >
                    <span className="aw2-swatch" style={{ background: moveSwatch(key) }} />
                    {comp.role}
                  </button>
                )
              })}
            </div>

            <div className="aw2-manuscript-layout">
              <div className="aw2-manuscript-sheet">
                <p className="aw2-manuscript-prose">
                  {components.map((comp, idx) => {
                    const key = normalizeMoveKey(comp.role)
                    const isSel = idx === selectedRoleIdx
                    const showColor = highlightAll || isSel
                    return (
                      <span
                        key={idx}
                        role="button"
                        tabIndex={0}
                        aria-pressed={isSel}
                        className={[
                          'aw2-move-span',
                          'is-interactive',
                          showColor ? `aw2-move-${key}` : 'is-dimmed',
                          isSel ? 'is-selected' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={() => setSelectedRoleIdx(idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setSelectedRoleIdx(idx)
                          }
                        }}
                      >
                        {comp.text}{' '}
                      </span>
                    )
                  })}
                </p>
              </div>

              {activeComp && (
                <aside className="aw2-drawer" aria-live="polite">
                  <span className="aw2-kicker" style={{ display: 'block', marginBottom: '0.35rem' }}>
                    {activeComp.role}
                  </span>
                  <p className="aw2-serif" style={{ margin: '0 0 0.6rem', fontSize: '0.98rem', color: 'var(--aw2-ink)' }}>
                    "{activeComp.text}"
                  </p>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-ink-soft)', lineHeight: 1.62 }}>
                    {activeComp.analysis}
                  </p>
                </aside>
              )}
            </div>
          </>
        )}

        {inferences.length > 0 && (
          <div className="aw2-lab-panel">
            <span className="aw2-kicker" style={{ display: 'block' }}>
              {isJa ? 'パースの3つの推論様式 (演繹・帰納・アブダクション)' : 'Peircean Modes of Inference (Deduction · Induction · Abduction)'}
            </span>
            <div className="aw2-tabs" role="tablist">
              {inferences.map((inf, idx) => (
                <button
                  key={inf.id || inf.mode || idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeInfIdx}
                  className={`aw2-tab ${idx === activeInfIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveInfIdx(idx)}
                >
                  {inf.mode || inf.name || inf.title}
                </button>
              ))}
            </div>
            {activeInf && (
              <div className="aw2-grid-2">
                <div>
                  {activeInf.label && (
                    <p style={{ margin: '0 0 0.4rem', fontWeight: 700, color: 'var(--aw2-accent-deep)', fontSize: '0.92rem' }}>
                      {activeInf.label}
                    </p>
                  )}
                  <p style={{ margin: '0 0 0.45rem', fontSize: '0.91rem' }}>
                    <strong>{isJa ? '論理構造:' : 'Logical Pattern:'}</strong>{' '}
                    {renderInlineCode(activeInf.direction || activeInf.structure || activeInf.description || activeInf.premise || activeInf.observation)}
                  </p>
                  {activeInf.truthPreserving && (
                    <p style={{ margin: '0 0 0.45rem', fontSize: '0.86rem', color: 'var(--aw2-muted)' }}>
                      <strong>{isJa ? '真理保存性:' : 'Truth Preservation:'}</strong> {activeInf.truthPreserving}
                    </p>
                  )}
                  {(activeInf.example || activeInf.conclusion) && (
                    <p className="aw2-serif" style={{ margin: '0 0 0.45rem', fontSize: '0.98rem', color: 'var(--aw2-ink)' }}>
                      {activeInf.example || activeInf.conclusion}
                    </p>
                  )}
                  {activeInf.markers && (
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--aw2-accent-deep)' }}>
                      <strong>{isJa ? '典型的な言語マーカー:' : 'Linguistic Markers:'}</strong>{' '}
                      {Array.isArray(activeInf.markers) ? activeInf.markers.join(', ') : activeInf.markers}
                    </p>
                  )}
                </div>
                <div className="aw2-callout aw2-callout-amber">
                  <strong className="aw2-callout-title">
                    {isJa ? '認識強度と誤用リスク' : 'Epistemic Strength & Prose Risk'}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.88rem' }}>
                    {activeInf.proseRisk || activeInf.strength || activeInf.analysis || activeInf.risk || activeInf.verdict}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 3: revision-diff (Progressive Inline Diff Workbench)
   ========================================================================== */
export function RevisionDiffLab({ labData, isJa = false }) {
  const steps = useMemo(() => {
    if (Array.isArray(labData?.steps) && labData.steps.length > 0) return labData.steps
    if (Array.isArray(labData?.segments)) {
      return [{ label: 'Revision Pass', segments: labData.segments, rationale: labData.rationale }]
    }
    return []
  }, [labData])

  const [stepIdx, setStepIdx] = useState(0)
  const [showEdits, setShowEdits] = useState(true)

  useEffect(() => {
    setStepIdx(0)
    setShowEdits(true)
  }, [labData])

  if (steps.length === 0) return null
  const current = steps[stepIdx] || steps[0]
  const segs = Array.isArray(current.segments) ? current.segments : []

  const beforeText = segs
    .filter((s) => s.type !== 'add')
    .map((s) => s.text)
    .join('')
  const afterText = segs
    .filter((s) => s.type !== 'del')
    .map((s) => s.text)
    .join('')
  const beforeWords = countWords(beforeText)
  const afterWords = countWords(afterText)
  const delta = afterWords - beforeWords
  const whenNot = current.whenNot || labData?.whenNot

  return (
    <section className="aw2-lab" aria-label={isJa ? '段階的リビジョン差分ラボ' : 'Progressive Inline Revision Workbench'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '段階的推敲差分 · Inline Revision Diff' : 'Progressive Revision Workbench'}</span>
          <h3>{labData?.title || (isJa ? '初稿から完成稿への推敲プロセス' : 'Step-by-Step Editorial Revision')}</h3>
        </div>
        <div className="aw2-segmented" role="group" aria-label={isJa ? '表示切替' : 'Diff display mode'}>
          <button
            type="button"
            className={showEdits ? 'is-active' : ''}
            aria-pressed={showEdits}
            onClick={() => setShowEdits(true)}
          >
            {isJa ? '差分を表示 (削除/追加)' : 'Show Inline Edits'}
          </button>
          <button
            type="button"
            className={!showEdits ? 'is-active' : ''}
            aria-pressed={!showEdits}
            onClick={() => setShowEdits(false)}
          >
            {isJa ? 'クリーン表示' : 'Clean Text'}
          </button>
        </div>
      </div>

      <div className="aw2-lab-body">
        {labData?.context && (
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(labData.context)}</p>
        )}
        <div className="aw2-stepper" role="tablist" aria-label={isJa ? '推敲ステップ' : 'Revision passes'}>
          {steps.map((st, idx) => (
            <button
              key={st.id || st.label || idx}
              type="button"
              role="tab"
              aria-selected={idx === stepIdx}
              className={`aw2-step-btn ${idx === stepIdx ? 'is-active' : ''}`}
              onClick={() => setStepIdx(idx)}
            >
              <span className="aw2-step-num">{idx + 1}</span>
              {st.label || `Pass ${idx + 1}`}
            </button>
          ))}
        </div>

        <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
          <div className="aw2-meta-line">
            {current.summary && <strong style={{ color: 'var(--aw2-ink)' }}>{renderInlineCode(current.summary)}</strong>}
            {segs.length > 0 && (
              <span className="aw2-mono">
                {current.summary ? '· ' : ''}{beforeWords}w → {afterWords}w ({delta > 0 ? `+${delta}` : delta}w)
              </span>
            )}
          </div>
          {showEdits && (
            <div className="aw2-flex-row" style={{ gap: '0.5rem', fontSize: '0.78rem' }}>
              <span className="aw2-diff-del">{isJa ? '削除' : 'Removed'}</span>
              <span className="aw2-diff-add">{isJa ? '追加' : 'Inserted'}</span>
            </div>
          )}
        </div>

        {segs.length > 0 ? (
          <InlineDiffView segments={segs} showEdits={showEdits} />
        ) : (
          <div className="aw2-diff-box">{renderInlineCode(current.text || current.revised || current.draft)}</div>
        )}

        {current.rationale && (
          <div className="aw2-callout aw2-callout-sage">
            <strong className="aw2-callout-title">
              {isJa ? 'この修正が機能する理由 (Editorial Rationale)' : 'Editorial Rationale'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.92rem' }}>{renderInlineCode(current.rationale)}</p>
          </div>
        )}

        {whenNot && (
          <div className="aw2-callout aw2-callout-amber">
            <strong className="aw2-callout-title">
              {isJa ? 'この修正を適用すべきでない場面 (When NOT to Apply)' : 'When NOT to Apply This Edit'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>
              {renderInlineCode(typeof whenNot === 'string' ? whenNot : whenNot.body || whenNot.text)}
            </p>
          </div>
        )}

        {steps.length > 1 && (
          <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
            <button
              type="button"
              className="aw2-btn aw2-btn-sm"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              {isJa ? '← 前のステップ' : '← Previous Pass'}
            </button>
            <button
              type="button"
              className="aw2-btn aw2-btn-sm aw2-btn-primary"
              disabled={stepIdx === steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            >
              {isJa ? '次の推敲へ →' : 'Next Pass →'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 4: grammar-lab (Tabbed L2 Academic Grammar Diagnostic Sandbox)
   ========================================================================== */
export function GrammarLab({ labData, isJa = false }) {
  const topics = useMemo(
    () => (Array.isArray(labData?.topics) ? labData.topics : []),
    [labData],
  )
  const [topicIdx, setTopicIdx] = useState(0)
  const [revealed, setRevealed] = useState({})

  useEffect(() => {
    setTopicIdx(0)
    setRevealed({})
  }, [labData])

  if (topics.length === 0) return null
  const active = topics[topicIdx] || topics[0]
  const examples = Array.isArray(active.examples) ? active.examples : []

  const toggleAll = (open) => {
    const next = { ...revealed }
    examples.forEach((_, idx) => {
      next[`${topicIdx}-${idx}`] = open
    })
    setRevealed(next)
  }

  return (
    <section className="aw2-lab" aria-label={isJa ? '学術英文法診断サンドボックス' : 'L2 Academic Grammar Diagnostic Sandbox'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? 'L2学術英文法 · 意思決定ラボ' : 'L2 Academic Grammar · Diagnostic Sandbox'}</span>
          <h3>{labData?.title || (isJa ? '高頻度学術文法の診断と修正ルール' : 'High-Stakes Academic Grammar Diagnostics')}</h3>
        </div>
        <div className="aw2-flex-row" style={{ gap: '0.4rem' }}>
          <button type="button" className="aw2-btn aw2-btn-sm" onClick={() => toggleAll(true)}>
            {isJa ? '修正例をすべて表示' : 'Reveal All Fixes'}
          </button>
          <button type="button" className="aw2-btn aw2-btn-sm" onClick={() => toggleAll(false)}>
            {isJa ? 'すべて隠す' : 'Hide Fixes'}
          </button>
        </div>
      </div>

      <div className="aw2-lab-body">
        {labData?.intro && (
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(labData.intro)}</p>
        )}
        <div className="aw2-tabs" role="tablist">
          {topics.map((tp, idx) => (
            <button
              key={tp.id || tp.title || idx}
              type="button"
              role="tab"
              aria-selected={idx === topicIdx}
              className={`aw2-tab ${idx === topicIdx ? 'is-active' : ''}`}
              onClick={() => setTopicIdx(idx)}
            >
              {tp.title}
            </button>
          ))}
        </div>

        <div className="aw2-callout aw2-callout-blue">
          <strong className="aw2-callout-title">{isJa ? '判断ルール (Decision Rule)' : 'Decision Rule'}</strong>
          <p style={{ margin: 0, fontSize: '0.92rem' }}>{renderInlineCode(active.rule)}</p>
          {Array.isArray(active.decisionSteps) && active.decisionSteps.length > 0 && (
            <ol style={{ margin: '0.55rem 0 0', paddingLeft: '1.25rem', fontSize: '0.88rem' }}>
              {active.decisionSteps.map((step, sIdx) => (
                <li key={sIdx} style={{ marginBottom: '0.2rem' }}>{renderInlineCode(step)}</li>
              ))}
            </ol>
          )}
        </div>

        <div className="aw2-stack" style={{ gap: '0.85rem' }}>
          {examples.map((ex, idx) => {
            const key = `${topicIdx}-${idx}`
            const isOpen = Boolean(revealed[key])
            return (
              <div key={key} className="aw2-lab-panel">
                <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                  <span className="aw2-kicker" style={{ color: 'var(--aw2-rose)', margin: 0 }}>
                    {isJa ? `診断 ${idx + 1} · 誤用例` : `Case ${idx + 1} · Avoid`}
                  </span>
                  <button
                    type="button"
                    className={`aw2-btn aw2-btn-sm ${isOpen ? '' : 'aw2-btn-primary'}`}
                    aria-expanded={isOpen}
                    onClick={() => setRevealed((prev) => ({ ...prev, [key]: !prev[key] }))}
                  >
                    {isOpen
                      ? isJa ? '修正案を隠す' : 'Hide revision'
                      : isJa ? '修正案と根拠を見る' : 'Show revision'}
                  </button>
                </div>
                <p className="aw2-serif" style={{ margin: 0, fontSize: '1.02rem', color: 'var(--aw2-rose)' }}>
                  {renderInlineCode(ex.flawed)}
                </p>
                {isOpen && (
                  <div style={{ marginTop: '0.65rem', paddingTop: '0.65rem', borderTop: '1px solid var(--aw2-hairline)' }}>
                    <span className="aw2-kicker" style={{ color: 'var(--aw2-sage)', display: 'block', marginBottom: '0.25rem' }}>
                      {isJa ? '推奨される修正文' : 'Prefer'}
                    </span>
                    <p className="aw2-serif" style={{ margin: '0 0 0.4rem', fontSize: '1.03rem', color: 'var(--aw2-ink)' }}>
                      {renderInlineCode(ex.fixed)}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(ex.why)}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {(active.exception || active.whenNot) && (
          <div className="aw2-callout aw2-callout-amber">
            <strong className="aw2-callout-title">
              {isJa ? '例外と分野差 (Important Exception)' : 'Exception & Disciplinary Boundary'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>{renderInlineCode(active.exception || active.whenNot)}</p>
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 5: topic-stress-lab (Gopen & Swan Inspector + Claim-Strength Hedge Slider)
   ========================================================================== */
export function TopicStressLab({ labData, isJa = false }) {
  const sentences = useMemo(
    () => (Array.isArray(labData?.sentences) ? labData.sentences : []),
    [labData],
  )
  const hedgeScale = useMemo(
    () => (Array.isArray(labData?.hedgeScale) ? labData.hedgeScale : []),
    [labData],
  )

  const [sentIdx, setSentIdx] = useState(0)
  const [viewMode, setViewMode] = useState('draft')
  const [hedgeIdx, setHedgeIdx] = useState(Math.min(2, Math.max(0, hedgeScale.length - 1)))
  const sliderId = useId()

  useEffect(() => {
    setSentIdx(0)
    setViewMode('draft')
    setHedgeIdx(Math.min(2, Math.max(0, hedgeScale.length - 1)))
  }, [labData, hedgeScale.length])

  if (sentences.length === 0 && hedgeScale.length === 0) return null
  const currentSent = sentences[sentIdx] || sentences[0]
  const currentHedge = hedgeScale[hedgeIdx] || hedgeScale[0]

  const renderZones = (zones) => {
    if (!Array.isArray(zones)) return <p className="aw2-manuscript-prose">{String(zones || '')}</p>
    return (
      <p className="aw2-manuscript-prose">
        {zones.map((z, idx) => {
          const zKey = normalizeMoveKey(z.zone || z.role)
          const cls = zKey === 'neutral' ? '' : `aw2-move-span aw2-move-${zKey}`
          return (
            <span key={idx} className={cls}>
              {z.text}{' '}
            </span>
          )
        })}
      </p>
    )
  }

  return (
    <section className="aw2-lab" aria-label={isJa ? '読者期待構造とヘッジ調整ラボ' : 'Reader-Expectation & Hedge Calibrator Lab'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? 'Gopen & Swan 読者期待理論 · ヘッジ較正' : 'Gopen & Swan Reader Expectations · Hedge Calibration'}</span>
          <h3>{labData?.title || (isJa ? 'トピック位置・ストレス位置と主張強度の設計' : 'Topic Position, Stress Position & Epistemic Calibration')}</h3>
        </div>
      </div>

      <div className="aw2-lab-body">
        {sentences.length > 0 && currentSent && (
          <div className="aw2-stack" style={{ gap: '0.85rem' }}>
            {sentences.length > 1 && (
              <div className="aw2-tabs" role="tablist">
                {sentences.map((s, idx) => (
                  <button
                    key={s.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === sentIdx}
                    className={`aw2-tab ${idx === sentIdx ? 'is-active' : ''}`}
                    onClick={() => setSentIdx(idx)}
                  >
                    {s.label || `Example ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}

            <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
              <div className="aw2-segmented" role="group" aria-label={isJa ? '表示モード' : 'Sentence view mode'}>
                <button
                  type="button"
                  className={viewMode === 'draft' ? 'is-active' : ''}
                  aria-pressed={viewMode === 'draft'}
                  onClick={() => setViewMode('draft')}
                >
                  {isJa ? '初稿 (焦点が埋没)' : 'Draft'}
                </button>
                <button
                  type="button"
                  className={viewMode === 'revised' ? 'is-active' : ''}
                  aria-pressed={viewMode === 'revised'}
                  onClick={() => setViewMode('revised')}
                >
                  {isJa ? '再構成後 (読者期待に一致)' : 'Restructured'}
                </button>
                <button
                  type="button"
                  className={viewMode === 'both' ? 'is-active' : ''}
                  aria-pressed={viewMode === 'both'}
                  onClick={() => setViewMode('both')}
                >
                  {isJa ? '並列比較' : 'Side-by-Side'}
                </button>
              </div>

              <div className="aw2-flex-row" style={{ gap: '0.45rem', fontSize: '0.78rem' }}>
                <span className="aw2-move-span aw2-move-topic">{isJa ? 'トピック位置' : 'Topic Position'}</span>
                <span className="aw2-move-span aw2-move-bridge">{isJa ? '主語-動詞' : 'Subject-Verb Bridge'}</span>
                <span className="aw2-move-span aw2-move-gap">{isJa ? '主語-動詞の分断' : 'S-V Interruption Gap'}</span>
                <span className="aw2-move-span aw2-move-stress">{isJa ? 'ストレス位置' : 'Stress Position'}</span>
              </div>
            </div>

            {viewMode === 'both' ? (
              <div className="aw2-grid-2">
                <div className="aw2-manuscript-sheet">
                  <h5 className="aw2-manuscript-subhead">{isJa ? '初稿 (Draft)' : 'Draft'}</h5>
                  {renderZones(currentSent.draft)}
                </div>
                <div className="aw2-manuscript-sheet">
                  <h5 className="aw2-manuscript-subhead">{isJa ? '再構成後 (Restructured)' : 'Restructured'}</h5>
                  {renderZones(currentSent.revised)}
                </div>
              </div>
            ) : (
              <div className="aw2-manuscript-sheet">
                <h5 className="aw2-manuscript-subhead">
                  {viewMode === 'draft'
                    ? isJa ? '初稿 (Draft)' : 'Draft'
                    : isJa ? '再構成後 (Restructured)' : 'Restructured'}
                </h5>
                {renderZones(viewMode === 'draft' ? currentSent.draft : currentSent.revised)}
              </div>
            )}

            {currentSent.note && (
              <div className="aw2-callout aw2-callout-blue">
                <strong className="aw2-callout-title">{isJa ? '構造が意味を変える理由' : 'Why Structural Placement Shifts Meaning'}</strong>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>{currentSent.note}</p>
              </div>
            )}
          </div>
        )}

        {hedgeScale.length > 0 && currentHedge && (
          <div className="aw2-lab-panel">
            <div className="aw2-range-wrap">
              <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
                <label htmlFor={sliderId} className="aw2-kicker" style={{ margin: 0 }}>
                  {isJa ? '主張強度・ヘッジ較正スライダー' : 'Claim-Strength Hedge Calibrator'}
                </label>
                <span className="aw2-badge aw2-badge-blue">
                  {currentHedge.level || currentHedge.label}
                </span>
              </div>

              <input
                id={sliderId}
                type="range"
                className="aw2-range"
                min={0}
                max={Math.max(0, hedgeScale.length - 1)}
                step={1}
                value={hedgeIdx}
                aria-valuetext={currentHedge.level || currentHedge.label}
                onChange={(e) => setHedgeIdx(Number(e.target.value))}
              />

              <div className="aw2-hedge-stops">
                {hedgeScale.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`aw2-hedge-stop ${idx === hedgeIdx ? 'is-active' : ''}`}
                    aria-pressed={idx === hedgeIdx}
                    onClick={() => setHedgeIdx(idx)}
                  >
                    {item.level || item.label}
                  </button>
                ))}
              </div>

              <div className="aw2-manuscript-sheet" style={{ padding: '1.1rem 1.25rem' }}>
                <p className="aw2-manuscript-prose">{currentHedge.sentence}</p>
              </div>

              <div className="aw2-grid-2">
                {currentHedge.stance && (
                  <div className="aw2-callout aw2-callout-neutral">
                    <strong className="aw2-callout-title">{isJa ? '認識論的スタンス' : 'Epistemic Stance'}</strong>
                    <p style={{ margin: 0, fontSize: '0.88rem' }}>{currentHedge.stance}</p>
                  </div>
                )}
                {currentHedge.verdict && (
                  <div className="aw2-callout aw2-callout-sage">
                    <strong className="aw2-callout-title">{isJa ? '査読者の評価' : 'Reviewer Verdict'}</strong>
                    <p style={{ margin: 0, fontSize: '0.88rem' }}>{currentHedge.verdict}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 6: paragraph-architect (Reorderer + Given-to-New + Delete-the-Linker)
   ========================================================================== */
export function ParagraphArchitectLab({ labData, isJa = false }) {
  const sentences = useMemo(
    () => (Array.isArray(labData?.sentences) ? labData.sentences : []),
    [labData],
  )

  const correctIndices = useMemo(() => {
    if (!Array.isArray(labData?.correctOrder) || labData.correctOrder.length !== sentences.length) {
      return sentences.map((_, i) => i)
    }
    return labData.correctOrder.map((entry) => {
      if (typeof entry === 'number') return entry
      const found = sentences.findIndex((s) => s.id === entry)
      return found >= 0 ? found : 0
    })
  }, [labData, sentences])

  const initialOrder = useMemo(() => {
    if (Array.isArray(labData?.initialOrder) && labData.initialOrder.length === sentences.length) {
      return labData.initialOrder
    }
    const base = sentences.map((_, i) => i)
    if (base.length <= 1) return base
    const matchesCorrect = base.every((val, idx) => val === correctIndices[idx])
    if (!matchesCorrect) return base
    // Deterministic scramble so learners always start with a meaningful sequence task
    const scrambled = [...base]
    const last = scrambled.pop()
    scrambled.splice(1, 0, last)
    if (scrambled.length >= 3) {
      const tmp = scrambled[0]
      scrambled[0] = scrambled[2]
      scrambled[2] = tmp
    }
    return scrambled
  }, [labData, sentences, correctIndices])

  const [order, setOrder] = useState(initialOrder)
  const [checked, setChecked] = useState(false)
  const [showChain, setShowChain] = useState(false)
  const [linkerMode, setLinkerMode] = useState('overstuffed')

  useEffect(() => {
    setOrder(initialOrder)
    setChecked(false)
    setShowChain(false)
    setLinkerMode('overstuffed')
  }, [initialOrder])

  const move = (pos, delta) => {
    const nextPos = pos + delta
    if (nextPos < 0 || nextPos >= order.length) return
    setOrder((prev) => {
      const copy = [...prev]
      const tmp = copy[pos]
      copy[pos] = copy[nextPos]
      copy[nextPos] = tmp
      return copy
    })
    setChecked(false)
  }

  const allCorrect = order.length > 0 && order.every((sentIdx, i) => sentIdx === correctIndices[i])
  const linkerComp = labData?.linkerComparison

  if (sentences.length === 0 && !linkerComp) return null

  return (
    <section className="aw2-lab" aria-label={isJa ? 'パラグラフ設計と結束性ラボ' : 'Paragraph Architecture & Cohesion Lab'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? 'パラグラフ構造 · Given-to-New 連鎖' : 'Paragraph Architecture · Given-to-New Flow'}</span>
          <h3>{labData?.title || (isJa ? '文の並べ替えと論理連鎖の検証' : 'Sentence Reorderer, Given-to-New Chain & Linker Audit')}</h3>
        </div>
      </div>

      <div className="aw2-lab-body">
        {sentences.length > 0 && (
          <div className="aw2-stack" style={{ gap: '0.85rem' }}>
            <div className="aw2-order-list" role="list" aria-label={isJa ? '並べ替える文のリスト' : 'Paragraph sentences to order'}>
              {order.map((sentIdx, pos) => {
                const item = sentences[sentIdx]
                if (!item) return null
                const isSlotCorrect = checked && sentIdx === correctIndices[pos]
                const isSlotWrong = checked && sentIdx !== correctIndices[pos]
                return (
                  <div
                    key={item.id || sentIdx}
                    role="listitem"
                    className={`aw2-order-row ${isSlotCorrect ? 'is-correct' : isSlotWrong ? 'is-wrong' : ''}`}
                  >
                    <span className="aw2-order-idx">{pos + 1}</span>
                    <div>
                      <p className="aw2-serif" style={{ margin: 0, fontSize: '1.01rem', lineHeight: 1.68 }}>
                        {item.text}
                      </p>
                      {(showChain || isSlotCorrect) && (item.role || item.given || item.newInfo) && (
                        <div className="aw2-chain-meta">
                          {item.role && (
                            <div>
                              <strong>{isJa ? '役割:' : 'Role:'}</strong>
                              <span>{renderInlineCode(item.role)}</span>
                            </div>
                          )}
                          {item.given && (
                            <div>
                              <strong>{isJa ? '旧情報 (Given):' : 'Given:'}</strong>
                              <span>{renderInlineCode(item.given)}</span>
                            </div>
                          )}
                          {item.newInfo && (
                            <div>
                              <strong>{isJa ? '新情報 (New):' : 'New:'}</strong>
                              <span>{renderInlineCode(item.newInfo)}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="aw2-order-actions">
                      <button
                        type="button"
                        className="aw2-btn aw2-btn-sm"
                        disabled={pos === 0}
                        aria-label={`${isJa ? '上へ移動' : 'Move up'}: ${item.text.slice(0, 40)}`}
                        onClick={() => move(pos, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="aw2-btn aw2-btn-sm"
                        disabled={pos === order.length - 1}
                        aria-label={`${isJa ? '下へ移動' : 'Move down'}: ${item.text.slice(0, 40)}`}
                        onClick={() => move(pos, 1)}
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="aw2-flex-row">
              <button type="button" className="aw2-btn aw2-btn-primary aw2-btn-sm" onClick={() => setChecked(true)}>
                {isJa ? '順序を確認する' : 'Check Sequence'}
              </button>
              <button
                type="button"
                className="aw2-btn aw2-btn-sm"
                onClick={() => {
                  setOrder(correctIndices)
                  setChecked(true)
                  setShowChain(true)
                }}
              >
                {isJa ? '論理順序と Given-to-New 連鎖を表示' : 'Reveal Logic & Given-to-New Chain'}
              </button>
              <button
                type="button"
                className="aw2-btn aw2-btn-sm"
                onClick={() => setShowChain((v) => !v)}
              >
                {showChain
                  ? isJa ? '旧/新情報ラベルを隠す' : 'Hide Given/New Tags'
                  : isJa ? '旧/新情報連鎖を検証' : 'Inspect Given-to-New Chain'}
              </button>
            </div>

            {checked && (
              <div
                role="status"
                className={`aw2-callout ${allCorrect ? 'aw2-callout-sage' : 'aw2-callout-amber'}`}
              >
                <strong className="aw2-callout-title">
                  {allCorrect
                    ? isJa ? '論理連鎖が完全に一致しました' : 'Coherent Sequence Verified'
                    : isJa ? 'まだ改善できる位置があります' : 'Some Sentences Break the Given-to-New Chain'}
                </strong>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                  {allCorrect
                    ? isJa
                      ? '各文末の新情報 (Stress) が次の文頭の旧情報 (Topic) へ自然に引き継がれています。'
                      : 'Each sentence now hands its closing New information cleanly into the opening Topic slot of the next sentence.'
                    : isJa
                      ? '赤枠の文を確認し、前の文末で導入された概念を文頭で受けるように並べ替えてください。'
                      : 'Inspect the highlighted rows: check whether the opening anchor of each sentence connects back to concepts already introduced.'}
                </p>
              </div>
            )}
          </div>
        )}

        {linkerComp && (
          <div className="aw2-lab-panel">
            <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <span className="aw2-kicker" style={{ margin: 0 }}>
                {isJa ? '接続副詞削除テスト (Delete-the-Linker Test)' : 'Delete-the-Linker Diagnostic'}
              </span>
              <div className="aw2-segmented" role="group">
                <button
                  type="button"
                  className={linkerMode === 'overstuffed' ? 'is-active' : ''}
                  aria-pressed={linkerMode === 'overstuffed'}
                  onClick={() => setLinkerMode('overstuffed')}
                >
                  {isJa ? '接続語過多の初稿' : 'Connector-Stuffed Draft'}
                </button>
                <button
                  type="button"
                  className={linkerMode === 'clean' ? 'is-active' : ''}
                  aria-pressed={linkerMode === 'clean'}
                  onClick={() => setLinkerMode('clean')}
                >
                  {isJa ? '構造結束による改善稿' : 'Structurally Coherent Prose'}
                </button>
              </div>
            </div>

            <div className="aw2-manuscript-sheet" style={{ padding: '1.1rem 1.25rem', marginBottom: '0.75rem' }}>
              <p className="aw2-manuscript-prose">
                {linkerMode === 'overstuffed'
                  ? highlightPhrases(
                      linkerComp.overstuffed,
                      linkerComp.deletedLinkers || ['Moreover,', 'Furthermore,', 'Additionally,', 'In addition,', 'However,', 'Therefore,', 'In conclusion,'],
                      'aw2-diff-del',
                    )
                  : linkerComp.clean}
              </p>
            </div>
            {linkerComp.why && (
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-ink-soft)' }}>{linkerComp.why}</p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 7: fallacy-lab (Argument & Fallacy Repair Studio)
   ========================================================================== */
export function FallacyLab({ labData, isJa = false }) {
  const cases = useMemo(
    () => (Array.isArray(labData?.cases) ? labData.cases : []),
    [labData],
  )
  const [caseIdx, setCaseIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [showRepair, setShowRepair] = useState(false)

  useEffect(() => {
    setCaseIdx(0)
    setPicked(null)
    setShowRepair(false)
  }, [labData])

  if (cases.length === 0) return null
  const active = cases[caseIdx] || cases[0]
  const options = Array.isArray(active.options) && active.options.length > 0
    ? active.options
    : cases.map((c) => c.fallacy).filter(Boolean)

  const selectCase = (idx) => {
    setCaseIdx(idx)
    setPicked(null)
    setShowRepair(false)
  }

  return (
    <section className="aw2-lab" aria-label={isJa ? '論理誤謬の診断と修復スタジオ' : 'Argument & Fallacy Repair Studio'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '論理誤謬の診断と反論の強化' : 'Fallacy Diagnosis & Steelmanning Studio'}</span>
          <h3>{labData?.title || (isJa ? '学術議論の論理破綻を診断・修復する' : 'Diagnose & Repair Flawed Scholarly Arguments')}</h3>
        </div>
      </div>

      <div className="aw2-lab-body">
        {labData?.intro && (
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{labData.intro}</p>
        )}
        <div className="aw2-tabs" role="tablist">
          {cases.map((c, idx) => (
            <button
              key={c.id || idx}
              type="button"
              role="tab"
              aria-selected={idx === caseIdx}
              className={`aw2-tab ${idx === caseIdx ? 'is-active' : ''}`}
              onClick={() => selectCase(idx)}
            >
              {isJa ? `ケース ${idx + 1}` : `Case ${idx + 1}`}
              {showRepair && idx === caseIdx ? `: ${c.fallacy}` : ''}
            </button>
          ))}
        </div>

        <div className="aw2-callout aw2-callout-rose">
          <strong className="aw2-callout-title">
            {isJa ? '問題のある学術主張 (Flawed Argument)' : 'Flawed Scholarly Argument'}
          </strong>
          <p className="aw2-serif" style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.72, color: 'var(--aw2-ink)' }}>
            "{active.flawedClaim}"
          </p>
        </div>

        {options.length > 1 && (
          <div>
            <p style={{ margin: '0 0 0.5rem', fontSize: '0.88rem', fontWeight: 700, color: 'var(--aw2-ink-soft)' }}>
              {isJa ? 'どの論理的欠陥に該当するか診断してください:' : 'Diagnose the logical defect before revealing the repair:'}
            </p>
            <div className="aw2-flex-row" style={{ gap: '0.45rem' }}>
              {options.map((opt, idx) => {
                const isChosen = picked === opt
                const isCorrect = opt === active.fallacy
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`aw2-btn aw2-btn-sm ${isChosen ? 'aw2-btn-primary' : ''}`}
                    aria-pressed={isChosen}
                    onClick={() => {
                      setPicked(opt)
                      setShowRepair(true)
                    }}
                  >
                    {opt}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="aw2-flex-row">
          <button
            type="button"
            className="aw2-btn aw2-btn-primary aw2-btn-sm"
            aria-expanded={showRepair}
            onClick={() => setShowRepair((v) => !v)}
          >
            {showRepair
              ? isJa ? '診断と修復案を隠す' : 'Hide Diagnosis & Repair'
              : isJa ? '診断とエビデンス整合型の修復案を見る' : 'Reveal Diagnosis & Calibrated Repair'}
          </button>
        </div>

        {showRepair && (
          <div className="aw2-stack" style={{ gap: '0.85rem' }} role="status">
            <div className={`aw2-callout ${picked && picked !== active.fallacy ? 'aw2-callout-amber' : 'aw2-callout-blue'}`}>
              <strong className="aw2-callout-title">
                {active.fallacy}
                {picked && picked === active.fallacy ? (isJa ? ' · 正解' : ' · Exact Match') : ''}
              </strong>
              <p style={{ margin: 0, fontSize: '0.91rem' }}>{renderInlineCode(active.diagnosis)}</p>
            </div>

            <div className="aw2-callout aw2-callout-sage">
              <strong className="aw2-callout-title">
                {isJa ? '修復後の主張 (Evidence-Calibrated Claim)' : 'Repaired Evidence-Calibrated Claim'}
              </strong>
              <p className="aw2-serif" style={{ margin: 0, fontSize: '1.04rem', color: 'var(--aw2-ink)' }}>
                "{active.repairedClaim}"
              </p>
            </div>

            {(active.steelman || active.counterargument) && (
              <div className="aw2-callout aw2-callout-blue">
                <strong className="aw2-callout-title">
                  {isJa ? '強化された反論 (Steelmanned Counterargument)' : 'Steelmanned Counterargument'}
                </strong>
                <p className="aw2-serif" style={{ margin: 0, fontSize: '1.01rem' }}>
                  "{active.steelman || active.counterargument}"
                </p>
              </div>
            )}

            {active.principle && (
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-muted)' }}>
                <strong>{isJa ? '原則:' : 'Scholarly Principle:'}</strong> {active.principle}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 8: manuscript-xray & manuscript-reader (Continuous Archival Paper X-Ray)
   ========================================================================== */
export function ManuscriptXrayLab({ labData, paperIds, isReaderMode = false, isJa = false }) {
  const paragraphs = useMemo(() => {
    if (Array.isArray(labData?.paragraphs) && labData.paragraphs.length > 0) return labData.paragraphs
    if (Array.isArray(labData?.sections) && labData.sections.length > 0) return labData.sections
    return []
  }, [labData])

  const linkedPaper = useMemo(() => {
    const pid = labData?.paperId || (Array.isArray(paperIds) ? paperIds[0] : null)
    return pid ? lookupPaper(pid) : null
  }, [labData, paperIds])

  const availableMoves = useMemo(() => {
    const found = new Set()
    for (const p of paragraphs) {
      const spans = Array.isArray(p?.spans) ? p.spans : []
      for (const sp of spans) {
        const k = normalizeMoveKey(sp?.move || sp?.role)
        if (k !== 'neutral') found.add(k)
      }
    }
    return Array.from(found)
  }, [paragraphs])

  const [showOverlays, setShowOverlays] = useState(true)
  const [selectedMoveFilter, setSelectedMoveFilter] = useState('all')
  const [sectionFilter, setSectionFilter] = useState('all')
  const [selectedSpan, setSelectedSpan] = useState(null)
  const [checkedAlign, setCheckedAlign] = useState({})
  const alignIdPrefix = useId()

  useEffect(() => {
    setShowOverlays(true)
    setSelectedMoveFilter('all')
    setSectionFilter('all')
    setSelectedSpan(null)
    setCheckedAlign({})
  }, [labData])

  const activeMovesSet = useMemo(() => {
    if (selectedMoveFilter === 'all') return new Set(['all'])
    return new Set([selectedMoveFilter])
  }, [selectedMoveFilter])

  if (paragraphs.length === 0) return null

  const sectionHeadings = paragraphs
    .map((p, idx) => ({ id: p.id || `sec-${idx}`, heading: p.heading }))
    .filter((s) => Boolean(s.heading))

  const visibleParagraphs =
    sectionFilter === 'all'
      ? paragraphs
      : paragraphs.filter((p, idx) => (p.id || `sec-${idx}`) === sectionFilter)

  const alignmentItems = Array.isArray(labData?.alignmentChecklist)
    ? labData.alignmentChecklist
    : Array.isArray(labData?.alignment)
      ? labData.alignment
      : isReaderMode
        ? [
            isJa ? 'タイトルの主張範囲が研究課題 (RQ) と一致している' : 'Title scope matches the Research Question (RQ)',
            isJa ? '手法 (Methods) が結果 (Results) の各主張を再現可能に支えている' : 'Methods reproducibly support every claim reported in Results',
            isJa ? '考察 (Discussion) が結果の範囲を超えた過剰主張をしていない' : 'Discussion interprets Results without overclaiming beyond the design',
          ]
        : []

  return (
    <section className="aw2-lab" aria-label={isJa ? '論文原稿の修辞構造X線ビュー' : 'Continuous Manuscript Rhetorical X-Ray'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">
            {isReaderMode
              ? isJa ? '通読マニュスクリプト・ウォークスルー' : 'Full Manuscript Walkthrough'
              : isJa ? '連続原稿サーフェス · 修辞ムーブX線' : 'Continuous Manuscript Surface · Rhetorical X-Ray'}
          </span>
          <h3>{labData?.labTitle || labData?.title || (isJa ? '実際の学術文章で修辞構造を解剖する' : 'Inspecting Rhetorical Moves on Continuous Prose')}</h3>
        </div>

        <button
          type="button"
          className={`aw2-btn aw2-btn-sm ${showOverlays ? 'aw2-btn-primary' : ''}`}
          aria-pressed={showOverlays}
          onClick={() => setShowOverlays((v) => !v)}
        >
          {showOverlays
            ? isJa ? 'オーバーレイ表示中 (素の原稿に戻す)' : 'Overlays On (Read Clean Paper)'
            : isJa ? '修辞オーバーレイを表示' : 'Enable Rhetorical Overlays'}
        </button>
      </div>

      <div className="aw2-lab-body">
        {sectionHeadings.length > 1 && (
          <div className="aw2-flex-row" style={{ gap: '0.55rem' }}>
            <label htmlFor={`${alignIdPrefix}-sec`} style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--aw2-ink-soft)' }}>
              {isJa ? '表示セクション:' : 'Manuscript section:'}
            </label>
            <select
              id={`${alignIdPrefix}-sec`}
              className="aw2-select"
              style={{ width: 'auto', flex: '1 1 260px', maxWidth: '560px', padding: '0.44rem 0.78rem', minHeight: '38px' }}
              value={sectionFilter}
              onChange={(e) => setSectionFilter(e.target.value)}
            >
              <option value="all">
                {isJa ? '全セクション通読 (連続表示)' : 'All Sections (Continuous View)'}
              </option>
              {sectionHeadings.map((sec) => (
                <option key={sec.id} value={sec.id}>
                  {normalizeArrows(sec.heading)}
                </option>
              ))}
            </select>
          </div>
        )}

        {availableMoves.length > 0 && showOverlays && (
          <div className="aw2-move-legend" role="group" aria-label={isJa ? '修辞ムーブで絞り込み' : 'Filter rhetorical move overlays'}>
            <button
              type="button"
              className={`aw2-move-chip ${selectedMoveFilter === 'all' ? 'is-active' : ''}`}
              aria-pressed={selectedMoveFilter === 'all'}
              onClick={() => setSelectedMoveFilter('all')}
            >
              {isJa ? 'すべてのムーブ' : 'All Moves'}
            </button>
            {availableMoves.map((mv) => (
              <button
                key={mv}
                type="button"
                className={`aw2-move-chip ${selectedMoveFilter === mv ? 'is-active' : ''}`}
                aria-pressed={selectedMoveFilter === mv}
                onClick={() => setSelectedMoveFilter((prev) => (prev === mv ? 'all' : mv))}
              >
                <span className="aw2-swatch" style={{ background: moveSwatch(mv) }} />
                {moveLabel(mv, isJa)}
              </button>
            ))}
          </div>
        )}

        <div className="aw2-manuscript-layout">
          <ManuscriptPaperSurface
            title={labData?.manuscriptTitle || labData?.title || linkedPaper?.title}
            venue={labData?.venue || linkedPaper?.venue || linkedPaper?.journal}
            citation={labData?.citation || linkedPaper?.citation}
            doi={labData?.doi || linkedPaper?.doi}
            license={labData?.license || linkedPaper?.license}
            simulatedNote={labData?.simulatedNote}
            paragraphs={visibleParagraphs}
            activeMoves={activeMovesSet}
            showOverlays={showOverlays}
            selectedSpanId={selectedSpan?.id}
            onSelectSpan={setSelectedSpan}
            isJa={isJa}
          />

          <aside className="aw2-drawer" aria-live="polite">
            <h4>{isJa ? '修辞機能アノテーション' : 'Rhetorical Function Note'}</h4>
            {selectedSpan ? (
              <div>
                <div className="aw2-meta-line" style={{ marginBottom: '0.45rem' }}>
                  <strong style={{ color: 'var(--aw2-accent)' }}>{moveLabel(selectedSpan.moveKey, isJa)}</strong>
                  {selectedSpan.section && (
                    <>
                      <span>·</span>
                      <span>{selectedSpan.section}</span>
                    </>
                  )}
                </div>
                <p className="aw2-serif" style={{ margin: '0 0 0.65rem', fontSize: '0.96rem', color: 'var(--aw2-ink)' }}>
                  "{selectedSpan.text}"
                </p>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-ink-soft)', lineHeight: 1.62 }}>
                  {renderInlineCode(selectedSpan.note) || (isJa ? 'この箇所は該当の修辞ムーブを担っています。' : 'This span executes the highlighted rhetorical move within the continuous paragraph.')}
                </p>
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-muted)', lineHeight: 1.6 }}>
                {isJa
                  ? '原稿内のハイライトされた語句をクリックすると、その修辞的機能と書き手の意図がここに表示されます。'
                  : 'Select any highlighted span in the manuscript paper to inspect its exact rhetorical function and structural role.'}
              </p>
            )}
          </aside>
        </div>

        {alignmentItems.length > 0 && (
          <div className="aw2-lab-panel">
            <strong className="aw2-kicker" style={{ display: 'block' }}>
              {isJa ? '論文全体の一貫性チェック (Title ↔ RQ ↔ Methods ↔ Results ↔ Discussion)' : 'Manuscript Alignment Audit (Title ↔ RQ ↔ Methods ↔ Results ↔ Discussion)'}
            </strong>
            <ul className="aw2-check-list">
              {alignmentItems.map((item, idx) => {
                const label = typeof item === 'string' ? item : item.check || item.label || item.text
                const note = typeof item === 'object' ? item.note || item.evidence : null
                const checkboxId = `${alignIdPrefix}-align-${idx}`
                return (
                  <li key={idx} className="aw2-check-item">
                    <input
                      type="checkbox"
                      id={checkboxId}
                      checked={Boolean(checkedAlign[idx])}
                      onChange={() => setCheckedAlign((p) => ({ ...p, [idx]: !p[idx] }))}
                    />
                    <label htmlFor={checkboxId} style={{ cursor: 'pointer' }}>
                      <strong style={{ fontWeight: 600 }}>{renderInlineCode(label)}</strong>
                      {note && <span style={{ display: 'block', fontSize: '0.84rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(note)}</span>}
                    </label>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 9: synthesis-lab (Patchwriting vs. Paraphrase + Concept Synthesis Matrix)
   ========================================================================== */
export function SynthesisLab({ labData, isJa = false }) {
  const pw = labData?.patchwritingLab || labData?.patchwriting || null
  const matrix = labData?.matrix || null
  const summaryParade = labData?.summaryParade || null
  const trueSynthesis = labData?.trueSynthesis || null

  const [pwView, setPwView] = useState('patchwritten')
  const [pwModeIdx, setPwModeIdx] = useState(0)
  const [synView, setSynView] = useState('parade')

  useEffect(() => {
    setPwView('patchwritten')
    setPwModeIdx(0)
    setSynView(summaryParade ? 'parade' : matrix ? 'matrix' : 'synthesis')
  }, [labData, summaryParade, matrix])

  const sourcePassage = pw?.original || pw?.sourceText || pw?.source || ''
  const pwModes = Array.isArray(pw?.modes) ? pw.modes : []
  const activePwMode = pwModes[pwModeIdx] || null

  const overlaps = useMemo(() => {
    if (!pw) return []
    if (Array.isArray(pw.overlappedPhrases) && pw.overlappedPhrases.length > 0) return pw.overlappedPhrases
    if (Array.isArray(pw.overlaps) && pw.overlaps.length > 0) return pw.overlaps
    const targetDraft = pw.patchwritten || pwModes.find((m) => m.verdict === 'fail')?.text || ''
    return computeOverlapPhrases(sourcePassage, targetDraft, 3)
  }, [pw, sourcePassage, pwModes])

  if (!pw && !matrix && !summaryParade && !trueSynthesis) return null

  return (
    <section className="aw2-lab" aria-label={isJa ? '文献統合とパラフレーズ診断ラボ' : 'Literature Integration & Synthesis Lab'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '先行研究の統合 · パッチライティング検出と概念マトリクス' : 'Literature Integration · Paraphrase & Concept Synthesis'}</span>
          <h3>{labData?.title || (isJa ? 'パッチライティング回避と概念中心シンセシス' : 'Patchwriting Audit & Concept-Centric Synthesis')}</h3>
        </div>
      </div>

      <div className="aw2-lab-body">
        {pw && (
          <div className="aw2-lab-panel">
            <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.7rem' }}>
              <strong className="aw2-kicker" style={{ margin: 0 }}>
                {isJa ? 'Part A: パッチライティング vs. 概念的パラフレーズ' : 'Part A: Patchwriting vs. Conceptual Paraphrase & Integration Modes'}
              </strong>
              {pwModes.length === 0 && (
                <div className="aw2-segmented" role="group">
                  <button
                    type="button"
                    className={pwView === 'patchwritten' ? 'is-active' : ''}
                    aria-pressed={pwView === 'patchwritten'}
                    onClick={() => setPwView('patchwritten')}
                  >
                    {isJa ? 'パッチライティング (危険)' : 'Patchwriting (Flawed)'}
                  </button>
                  <button
                    type="button"
                    className={pwView === 'paraphrase' ? 'is-active' : ''}
                    aria-pressed={pwView === 'paraphrase'}
                    onClick={() => setPwView('paraphrase')}
                  >
                    {isJa ? '概念的パラフレーズ (適切)' : 'Conceptual Paraphrase'}
                  </button>
                </div>
              )}
            </div>

            {sourcePassage && (
              <div className="aw2-callout aw2-callout-neutral" style={{ marginBottom: '0.8rem' }}>
                <strong className="aw2-callout-title">
                  {isJa ? '原典テキスト (Verified Source Excerpt)' : 'Original Source Excerpt'}
                  {pw.sourceCitation ? ` · ${pw.sourceCitation}` : ''}
                </strong>
                <p className="aw2-serif" style={{ margin: 0, fontSize: '1rem', lineHeight: 1.72 }}>
                  {sourcePassage}
                </p>
              </div>
            )}

            {pwModes.length > 0 && activePwMode ? (
              <div className="aw2-stack" style={{ gap: '0.75rem' }}>
                <div className="aw2-tabs" role="tablist" style={{ marginBottom: 0 }}>
                  {pwModes.map((m, idx) => (
                    <button
                      key={m.id || idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === pwModeIdx}
                      className={`aw2-tab ${idx === pwModeIdx ? 'is-active' : ''}`}
                      onClick={() => setPwModeIdx(idx)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className={`aw2-callout ${activePwMode.verdict === 'fail' ? 'aw2-callout-rose' : 'aw2-callout-sage'}`}>
                  <strong className="aw2-callout-title">
                    {activePwMode.label}
                    {activePwMode.verdict === 'fail'
                      ? isJa ? ' · 構文引き写し検出' : ' · Lifted Overlap Highlighted'
                      : isJa ? ' · 学術的に適切' : ' · Scholarly Integration Valid'}
                  </strong>
                  <p className="aw2-serif" style={{ margin: '0 0 0.55rem', fontSize: '1.02rem', lineHeight: 1.78, color: 'var(--aw2-ink)' }}>
                    {activePwMode.verdict === 'fail'
                      ? highlightPhrases(activePwMode.text, overlaps, 'aw2-diff-del')
                      : activePwMode.text}
                  </p>
                  {activePwMode.diagnosis && (
                    <p style={{ margin: 0, fontSize: '0.88rem' }}>{renderInlineCode(activePwMode.diagnosis)}</p>
                  )}
                </div>
              </div>
            ) : pwView === 'patchwritten' ? (
              <div className="aw2-callout aw2-callout-rose">
                <strong className="aw2-callout-title">
                  {isJa ? 'パッチライティング例 (語順・表現の引き写しを強調)' : 'Patchwritten Attempt (Verbatim Lifted Spans Highlighted)'}
                </strong>
                <p className="aw2-serif" style={{ margin: '0 0 0.55rem', fontSize: '1.02rem', lineHeight: 1.78, color: 'var(--aw2-ink)' }}>
                  {highlightPhrases(pw.patchwritten, overlaps, 'aw2-diff-del')}
                </p>
                <p style={{ margin: 0, fontSize: '0.88rem' }}>
                  {renderInlineCode(pw.patchwrittenDiagnosis || pw.patchExplanation || pw.explanation || (isJa ? '数語を類義語に置き換えても、元の構文と連続表現を温存したままではパッチライティングになります。' : 'Swapping isolated synonyms while preserving the source syntax and multi-word strings remains patchwriting.'))}
                </p>
              </div>
            ) : (
              <div className="aw2-callout aw2-callout-sage">
                <strong className="aw2-callout-title">
                  {isJa ? '構造を組み替えた概念的パラフレーズ' : 'Valid Conceptual Paraphrase (Restructured from Memory)'}
                </strong>
                <p className="aw2-serif" style={{ margin: '0 0 0.55rem', fontSize: '1.02rem', lineHeight: 1.78, color: 'var(--aw2-ink)' }}>
                  {pw.paraphrase}
                </p>
                <p style={{ margin: 0, fontSize: '0.88rem' }}>
                  {renderInlineCode(pw.paraphraseDiagnosis || pw.why || pw.explanation)}
                </p>
              </div>
            )}
          </div>
        )}

        {(summaryParade || matrix || trueSynthesis) && (
          <div className="aw2-stack" style={{ gap: '0.85rem' }}>
            <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
              <strong className="aw2-kicker" style={{ margin: 0 }}>
                {isJa ? 'Part B: 著者羅列 (アンチパターン) vs. 概念中心シンセシス' : 'Part B: Sequence of Summaries vs. Concept-Centric Synthesis'}
              </strong>
              <div className="aw2-segmented" role="tablist">
                {summaryParade && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={synView === 'parade'}
                    className={synView === 'parade' ? 'is-active' : ''}
                    onClick={() => setSynView('parade')}
                  >
                    {isJa ? '著者羅列 (非推奨)' : 'Summary Parade (Anti-Pattern)'}
                  </button>
                )}
                {matrix && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={synView === 'matrix'}
                    className={synView === 'matrix' ? 'is-active' : ''}
                    onClick={() => setSynView('matrix')}
                  >
                    {isJa ? '概念統合マトリクス' : 'Synthesis Matrix'}
                  </button>
                )}
                {trueSynthesis && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={synView === 'synthesis'}
                    className={synView === 'synthesis' ? 'is-active' : ''}
                    onClick={() => setSynView('synthesis')}
                  >
                    {isJa ? '概念中心シンセシス稿' : 'Concept-Centric Synthesis'}
                  </button>
                )}
              </div>
            </div>

            {synView === 'parade' && summaryParade && (
              <div className="aw2-callout aw2-callout-rose">
                <strong className="aw2-callout-title">
                  {isJa ? 'アンチパターン: 1文1論文の「著者パレード」' : 'Anti-Pattern: Sequence of Summaries ("Author Parade")'}
                </strong>
                {Array.isArray(summaryParade) ? (
                  <div className="aw2-stack" style={{ gap: '0.45rem' }}>
                    {summaryParade.map((item, idx) => (
                      <p key={idx} className="aw2-serif" style={{ margin: 0, fontSize: '1rem', color: 'var(--aw2-ink)' }}>
                        {typeof item === 'string' ? item : item.text}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="aw2-serif" style={{ margin: 0, fontSize: '1.01rem', lineHeight: 1.75, color: 'var(--aw2-ink)' }}>
                    {summaryParade}
                  </p>
                )}
              </div>
            )}

            {synView === 'matrix' && matrix && (
              <div className="aw2-table-wrap">
                <table className="aw2-table">
                  <thead>
                    <tr>
                      {(matrix.columns || []).map((col, idx) => (
                        <th key={idx}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {(matrix.rows || []).map((row, rIdx) => (
                      <tr key={rIdx}>
                        {Array.isArray(row)
                          ? row.map((cell, cIdx) => <td key={cIdx}>{cell}</td>)
                          : (matrix.columns || Object.keys(row)).map((col, cIdx) => (
                              <td key={cIdx}>{row[col] ?? Object.values(row)[cIdx] ?? '-'}</td>
                            ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {synView === 'synthesis' && trueSynthesis && (
              <div className="aw2-manuscript-sheet">
                <p className="aw2-manuscript-subhead">
                  {isJa ? 'メカニズム・結果別に統合された先行研究レビュー' : 'Synthesized Around Mechanisms, Outcomes & Boundary Conditions'}
                </p>
                {Array.isArray(trueSynthesis) ? (
                  trueSynthesis.map((p, idx) => (
                    <p key={idx} className="aw2-manuscript-prose" style={{ marginBottom: '0.75rem' }}>
                      {renderInlineCode(typeof p === 'string' ? p : p.text)}
                    </p>
                  ))
                ) : (
                  <p className="aw2-manuscript-prose">{renderInlineCode(trueSynthesis)}</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 10: citation-lab (Multi-Style Formatter + Integral vs. Non-Integral Stance)
   ========================================================================== */
export function CitationLab({ labData, isJa = false }) {
  const styles = useMemo(
    () => (Array.isArray(labData?.styles) ? labData.styles : []),
    [labData],
  )
  const integralPairs = useMemo(
    () => (Array.isArray(labData?.integralPairs) ? labData.integralPairs : []),
    [labData],
  )

  const [styleIdx, setStyleIdx] = useState(0)
  const [compareAll, setCompareAll] = useState(false)
  const [pairIdx, setPairIdx] = useState(0)
  const [stanceMode, setStanceMode] = useState('non-integral')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    setStyleIdx(0)
    setCompareAll(false)
    setPairIdx(0)
    setStanceMode('non-integral')
    setCopied(false)
  }, [labData])

  if (styles.length === 0 && integralPairs.length === 0) return null
  const activeStyle = styles[styleIdx] || styles[0]
  const activePair = integralPairs[pairIdx] || integralPairs[0]

  const copyReference = async (text) => {
    try {
      await navigator.clipboard?.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="aw2-lab" aria-label={isJa ? '引用スタイルと帰属スタンスラボ' : 'Multi-Style Citation & Attribution Stance Lab'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '引用形式比較 · APA / IEEE / Vancouver / Chicago / MLA' : 'Citation Styles & Rhetorical Stance'}</span>
          <h3>{labData?.title || (isJa ? '同一論文の5大引用形式と著者前景化スイッチ' : 'Multi-Style Citation Formatter & Stance Switcher')}</h3>
        </div>
        {styles.length > 1 && (
          <button
            type="button"
            className="aw2-btn aw2-btn-sm"
            aria-pressed={compareAll}
            onClick={() => setCompareAll((v) => !v)}
          >
            {compareAll
              ? isJa ? '個別表示に戻る' : 'Single Style View'
              : isJa ? '全スタイル一覧表' : 'Compare All Styles'}
          </button>
        )}
      </div>

      <div className="aw2-lab-body">
        {labData?.sourceMeta && (
          <div className="aw2-callout aw2-callout-neutral">
            <strong className="aw2-callout-title">{isJa ? '対象論文メタデータ' : 'Verified Source Metadata'}</strong>
            <p style={{ margin: 0, fontSize: '0.88rem' }}>
              <strong>{labData.sourceMeta.title}</strong> ({labData.sourceMeta.year}) · {labData.sourceMeta.authors} ·{' '}
              <em>{labData.sourceMeta.journal}</em>
              {labData.sourceMeta.doi ? (
                <>
                  {' '}· <span className="aw2-mono">DOI: {labData.sourceMeta.doi}</span>
                </>
              ) : null}
            </p>
          </div>
        )}

        {styles.length > 0 && !compareAll && activeStyle && (
          <div className="aw2-stack" style={{ gap: '0.8rem' }}>
            <div className="aw2-tabs" role="tablist">
              {styles.map((st, idx) => (
                <button
                  key={st.id || st.name || idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === styleIdx}
                  className={`aw2-tab ${idx === styleIdx ? 'is-active' : ''}`}
                  onClick={() => {
                    setStyleIdx(idx)
                    setCopied(false)
                  }}
                >
                  {st.name}
                </button>
              ))}
            </div>

            <div className="aw2-lab-panel">
              <div className="aw2-grid-2" style={{ marginBottom: '0.85rem' }}>
                <div>
                  <span className="aw2-kicker" style={{ display: 'block' }}>
                    {isJa ? '本文中引用 (In-Text Citation)' : 'In-Text Citation'}
                  </span>
                  {activeStyle.inTextIntegral || activeStyle.inTextNonIntegral ? (
                    <div style={{ display: 'grid', gap: '0.35rem' }}>
                      {activeStyle.inTextIntegral && (
                        <p className="aw2-serif" style={{ margin: 0, fontSize: '0.99rem' }}>
                          <strong>Integral:</strong> {activeStyle.inTextIntegral}
                        </p>
                      )}
                      {activeStyle.inTextNonIntegral && (
                        <p className="aw2-serif" style={{ margin: 0, fontSize: '0.99rem' }}>
                          <strong>Non-integral:</strong> {activeStyle.inTextNonIntegral}
                        </p>
                      )}
                    </div>
                  ) : (
                    <p className="aw2-serif" style={{ margin: 0, fontSize: '1.03rem' }}>
                      {activeStyle.inText || activeStyle.parenthetical}
                    </p>
                  )}
                  {activeStyle.narrative && (
                    <p className="aw2-serif" style={{ margin: '0.35rem 0 0', fontSize: '0.96rem', color: 'var(--aw2-muted)' }}>
                      {activeStyle.narrative}
                    </p>
                  )}
                </div>
                <div>
                  <span className="aw2-kicker" style={{ display: 'block' }}>
                    {isJa ? '主な適用分野・規約' : 'Discipline & Rules'}
                  </span>
                  {(activeStyle.disciplines || activeStyle.discipline) && (
                    <p style={{ margin: '0 0 0.35rem', fontSize: '0.84rem', fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>
                      {activeStyle.disciplines || activeStyle.discipline}
                    </p>
                  )}
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink-soft)' }}>
                    {activeStyle.notes}
                  </p>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--aw2-border)', paddingTop: '0.8rem' }}>
                <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span className="aw2-kicker" style={{ margin: 0 }}>
                    {isJa ? '参考文献リスト表記 (Reference Entry)' : 'Reference List Entry'}
                  </span>
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    onClick={() => copyReference(activeStyle.reference)}
                  >
                    {copied ? (isJa ? 'コピーしました' : 'Copied') : isJa ? '書誌をコピー' : 'Copy Entry'}
                  </button>
                </div>
                <p
                  className="aw2-serif"
                  style={{
                    margin: 0,
                    paddingLeft: '1.6rem',
                    textIndent: '-1.6rem',
                    fontSize: '0.98rem',
                    lineHeight: 1.68,
                  }}
                >
                  {activeStyle.reference}
                </p>
              </div>
            </div>
          </div>
        )}

        {styles.length > 0 && compareAll && (
          <div className="aw2-table-wrap">
            <table className="aw2-table">
              <thead>
                <tr>
                  <th>{isJa ? '形式' : 'Style'}</th>
                  <th>{isJa ? '本文引用' : 'In-Text'}</th>
                  <th>{isJa ? '参考文献表記' : 'Reference Entry'}</th>
                </tr>
              </thead>
              <tbody>
                {styles.map((st, idx) => {
                  const rawParenthetical = st.inText || st.inTextNonIntegral || st.parenthetical
                  const rawNarrative = st.narrative || st.inTextIntegral
                  const cleanParenthetical = typeof rawParenthetical === 'string'
                    ? rawParenthetical.replace(/^(?:non-integral|parenthetical):\s*/i, '')
                    : rawParenthetical
                  const cleanNarrative = typeof rawNarrative === 'string'
                    ? rawNarrative.replace(/^(?:integral|narrative):\s*/i, '')
                    : rawNarrative
                  return (
                    <tr key={st.id || idx}>
                      <td><strong>{st.name}</strong></td>
                      <td className="aw2-serif">
                        {cleanParenthetical && (
                          <div className="aw2-cite-form-row">
                            <span className="aw2-cite-micro-label">
                              {isJa ? 'カッコ内 (非統合):' : 'Parenthetical:'}
                            </span>
                            <span>{renderInlineCode(cleanParenthetical)}</span>
                          </div>
                        )}
                        {cleanNarrative && (
                          <div className="aw2-cite-form-row" style={{ color: 'var(--aw2-ink-soft)' }}>
                            <span className="aw2-cite-micro-label">
                              {isJa ? '文脈統合:' : 'Narrative:'}
                            </span>
                            <span>{renderInlineCode(cleanNarrative)}</span>
                          </div>
                        )}
                      </td>
                      <td className="aw2-serif">{st.reference}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        {integralPairs.length > 0 && activePair && (
          <div className="aw2-lab-panel">
            <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.7rem' }}>
              <span className="aw2-kicker" style={{ margin: 0 }}>
                {isJa ? 'Integral (著者前景化) vs. Non-Integral (知見前景化)' : 'Integral vs. Non-Integral Citation Stance'}
              </span>
              <div className="aw2-segmented" role="group">
                <button
                  type="button"
                  className={stanceMode === 'non-integral' ? 'is-active' : ''}
                  aria-pressed={stanceMode === 'non-integral'}
                  onClick={() => setStanceMode('non-integral')}
                >
                  {isJa ? 'Non-Integral (知見重視)' : 'Non-Integral (Finding Focus)'}
                </button>
                <button
                  type="button"
                  className={stanceMode === 'integral' ? 'is-active' : ''}
                  aria-pressed={stanceMode === 'integral'}
                  onClick={() => setStanceMode('integral')}
                >
                  {isJa ? 'Integral (著者重視)' : 'Integral (Author Focus)'}
                </button>
              </div>
            </div>

            {integralPairs.length > 1 && (
              <div className="aw2-flex-row" style={{ marginBottom: '0.65rem', gap: '0.4rem' }}>
                {integralPairs.map((pair, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`aw2-pill ${idx === pairIdx ? 'is-active' : ''}`}
                    onClick={() => setPairIdx(idx)}
                  >
                    {pair.label || `Example ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}

            <div className="aw2-manuscript-sheet" style={{ padding: '1rem 1.2rem', marginBottom: '0.65rem' }}>
              <p className="aw2-manuscript-prose">
                {stanceMode === 'integral' ? activePair.integral : activePair.nonIntegral}
              </p>
            </div>
            <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink-soft)' }}>
              {activePair.why || activePair.stance}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 11: genre-blueprint (Academic Genre Macro-Structure Explorer)
   ========================================================================== */
export function GenreBlueprintLab({ labData, isJa = false }) {
  const genres = useMemo(
    () => (Array.isArray(labData?.genres) ? labData.genres : []),
    [labData],
  )
  const [genreIdx, setGenreIdx] = useState(0)

  useEffect(() => {
    setGenreIdx(0)
  }, [labData])

  if (genres.length === 0) return null
  const active = genres[genreIdx] || genres[0]
  const moves = Array.isArray(active.moves) ? active.moves : []

  return (
    <section className="aw2-lab" aria-label={isJa ? '学術ジャンル構造エクスプローラー' : 'Academic Genre Macro-Structure Explorer'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? 'IMRaD以外の学術ジャンル設計図' : 'Academic Genre Blueprint Explorer'}</span>
          <h3>{labData?.title || (isJa ? 'ジャンル別の読者契約と修辞ムーブ構造' : 'Macro-Structure, Reader Contract & Delta from IMRaD')}</h3>
        </div>
      </div>

      <div className="aw2-lab-body">
        {labData?.intro && (
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{labData.intro}</p>
        )}
        <div className="aw2-tabs" role="tablist">
          {genres.map((g, idx) => (
            <button
              key={g.id || g.name || idx}
              type="button"
              role="tab"
              aria-selected={idx === genreIdx}
              className={`aw2-tab ${idx === genreIdx ? 'is-active' : ''}`}
              onClick={() => setGenreIdx(idx)}
            >
              {g.name}
            </button>
          ))}
        </div>

        <div className="aw2-grid-2">
          <div className="aw2-callout aw2-callout-neutral">
            <strong className="aw2-callout-title">{isJa ? '想定読者と評価基準 (Reader Contract)' : 'Reader Contract'}</strong>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>{active.reader}</p>
          </div>
          <div className="aw2-callout aw2-callout-blue">
            <strong className="aw2-callout-title">{isJa ? 'このジャンルの核心目的' : 'Core Rhetorical Purpose'}</strong>
            <p style={{ margin: 0, fontSize: '0.9rem' }}>{active.purpose}</p>
          </div>
        </div>

        {moves.length > 0 && (
          <div>
            <span className="aw2-kicker" style={{ display: 'block' }}>
              {isJa ? '標準的な修辞ムーブ・パイプライン' : 'Rhetorical-Move Pipeline'}
            </span>
            <div className="aw2-pipeline">
              {moves.map((mv, idx) => (
                <div key={idx} className="aw2-pipeline-node">
                  <span className="aw2-pipeline-step">
                    {isJa ? `ムーブ ${idx + 1}` : `Move ${idx + 1}`}
                  </span>
                  <strong style={{ display: 'block', fontSize: '0.93rem', marginBottom: '0.25rem' }}>
                    {renderInlineCode(mv.name || mv.title)}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--aw2-ink-soft)', lineHeight: 1.5 }}>
                    {renderInlineCode(mv.role || mv.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="aw2-grid-3">
          {(active.linguistics || active.tense || active.voice) && (
            <div className="aw2-callout aw2-callout-neutral">
              <strong className="aw2-callout-title">{isJa ? '時制・態・文体プロファイル' : 'Tense, Voice & Linguistic Profile'}</strong>
              <p style={{ margin: 0, fontSize: '0.88rem' }}>
                {renderInlineCode(active.linguistics || [active.tense, active.voice].filter(Boolean).join(' · '))}
              </p>
            </div>
          )}
          {active.failureMode && (
            <div className="aw2-callout aw2-callout-rose">
              <strong className="aw2-callout-title">{isJa ? '典型的な失敗パターン' : 'Classic Failure Mode'}</strong>
              <p style={{ margin: 0, fontSize: '0.88rem' }}>{renderInlineCode(active.failureMode)}</p>
            </div>
          )}
          {active.deltaFromImrad && (
            <div className="aw2-callout aw2-callout-sage">
              <strong className="aw2-callout-title">{isJa ? 'IMRaDとの構造的差異' : 'Structural Delta from IMRaD'}</strong>
              <p style={{ margin: 0, fontSize: '0.88rem' }}>{renderInlineCode(active.deltaFromImrad)}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 12: stats-prose-lab (SVG Figure + Spin vs. Calibrated Prose + Equation)
   ========================================================================== */
export function StatsProseLab({ labData, isJa = false }) {
  const comparisons = useMemo(
    () => (Array.isArray(labData?.comparisons) ? labData.comparisons : []),
    [labData],
  )
  const eq = labData?.equationWalkthrough || labData?.equation || null

  const [compModes, setCompModes] = useState({})
  const [selectedSymbolIdx, setSelectedSymbolIdx] = useState(0)
  const [eqMode, setEqMode] = useState('flawed')

  useEffect(() => {
    setCompModes({})
    setSelectedSymbolIdx(0)
    setEqMode('flawed')
  }, [labData])

  if (!labData?.chartSpec && comparisons.length === 0 && !eq) return null
  const symbols = Array.isArray(eq?.symbols) ? eq.symbols : []
  const activeSymbol = symbols[selectedSymbolIdx] || symbols[0]
  const eqRules = Array.isArray(eq?.rulesChecked) ? eq.rulesChecked : []

  return (
    <section className="aw2-lab" aria-label={isJa ? '定量報告と図表・数式の文章化ラボ' : 'Quantitative, Visual & Equation Prose Lab'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '定量報告 · Okabe-Ito科学図表 · スピン検出' : 'Quantitative & Visual Reporting Lab'}</span>
          <h3>{labData?.title || (isJa ? 'データ・図表・数式を誇張なく厳密に記述する' : 'Calibrated Statistical Prose, Honest Figures & Equation Grammar')}</h3>
        </div>
      </div>

      <div className="aw2-lab-body">
        {labData?.instructions && (
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{labData.instructions}</p>
        )}
        {labData?.chartSpec && <ScientificSvgChart chartSpec={labData.chartSpec} isJa={isJa} />}

        {comparisons.length > 0 && (
          <div className="aw2-stack" style={{ gap: '0.85rem' }}>
            <span className="aw2-kicker" style={{ margin: 0 }}>
              {isJa ? 'スピン報告 vs. 較正された統計記述' : 'Flawed Statistical Spin vs. Calibrated Quantitative Prose'}
            </span>
            {comparisons.map((comp, idx) => {
              const mode = compModes[idx] || 'spin'
              return (
                <div key={idx} className="aw2-lab-panel">
                  <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                    <div className="aw2-flex-row" style={{ gap: '0.4rem' }}>
                      <strong>{comp.label || `Case ${idx + 1}`}</strong>
                      {comp.spinType && <span className="aw2-badge aw2-badge-rose">{comp.spinType}</span>}
                    </div>
                    <div className="aw2-segmented" role="group">
                      <button
                        type="button"
                        className={mode === 'spin' ? 'is-active' : ''}
                        aria-pressed={mode === 'spin'}
                        onClick={() => setCompModes((p) => ({ ...p, [idx]: 'spin' }))}
                      >
                        {isJa ? 'スピン例 (誤導)' : 'Flawed Spin'}
                      </button>
                      <button
                        type="button"
                        className={mode === 'calibrated' ? 'is-active' : ''}
                        aria-pressed={mode === 'calibrated'}
                        onClick={() => setCompModes((p) => ({ ...p, [idx]: 'calibrated' }))}
                      >
                        {isJa ? '厳密な記述' : 'Calibrated Prose'}
                      </button>
                    </div>
                  </div>

                  {mode === 'spin' ? (
                    <div className="aw2-callout aw2-callout-rose" style={{ marginBottom: '0.55rem' }}>
                      <p className="aw2-serif" style={{ margin: 0, fontSize: '1.01rem', color: 'var(--aw2-ink)' }}>
                        "{renderInlineCode(comp.flawedSpin)}"
                      </p>
                    </div>
                  ) : (
                    <div className="aw2-callout aw2-callout-sage" style={{ marginBottom: '0.55rem' }}>
                      <p className="aw2-serif" style={{ margin: 0, fontSize: '1.01rem', color: 'var(--aw2-ink)' }}>
                        "{renderInlineCode(comp.calibrated)}"
                      </p>
                    </div>
                  )}
                  {comp.why && <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(comp.why)}</p>}
                </div>
              )
            })}
          </div>
        )}

        {eq && (
          <div className="aw2-lab-panel">
            <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.65rem' }}>
              <span className="aw2-kicker" style={{ margin: 0 }}>
                {isJa ? '数式の文中文法インスペクター (Higham / Halmos 規約)' : 'Equation-in-Prose Grammar Inspector'}
              </span>
              {(eq.flawedVersion || eq.calibratedVersion) && (
                <div className="aw2-segmented" role="group">
                  <button
                    type="button"
                    className={eqMode === 'flawed' ? 'is-active' : ''}
                    aria-pressed={eqMode === 'flawed'}
                    onClick={() => setEqMode('flawed')}
                  >
                    {isJa ? '未整備の初稿' : 'Flawed Bare-Symbol Draft'}
                  </button>
                  <button
                    type="button"
                    className={eqMode === 'calibrated' ? 'is-active' : ''}
                    aria-pressed={eqMode === 'calibrated'}
                    onClick={() => setEqMode('calibrated')}
                  >
                    {isJa ? '文中文法準拠の完成稿' : 'Calibrated Prose + Equation'}
                  </button>
                </div>
              )}
            </div>

            {eq.source && (
              <p style={{ margin: '0 0 0.65rem', fontSize: '0.82rem', color: 'var(--aw2-muted)' }}>{eq.source}</p>
            )}

            {(eq.flawedVersion || eq.calibratedVersion) ? (
              <div className="aw2-stack" style={{ gap: '0.7rem' }}>
                <div className={`aw2-callout ${eqMode === 'flawed' ? 'aw2-callout-rose' : 'aw2-callout-sage'}`}>
                  <strong className="aw2-callout-title">
                    {eqMode === 'flawed'
                      ? isJa ? '未整備例 (句読点・記号定義・物理的翻訳の欠如)' : 'Flawed Draft (Unpunctuated, Undefined Bare Symbols)'
                      : isJa ? '較正済み (句読点・記号定義・物理的解釈を統合)' : 'Calibrated Equation-in-Prose (Punctuated & Interpreted)'}
                  </strong>
                  <p className="aw2-serif" style={{ margin: 0, fontSize: '1.01rem', lineHeight: 1.75, color: 'var(--aw2-ink)' }}>
                    {eqMode === 'flawed' ? eq.flawedVersion : eq.calibratedVersion}
                  </p>
                </div>

                {eqRules.length > 0 && (
                  <div className="aw2-table-wrap">
                    <table className="aw2-table">
                      <thead>
                        <tr>
                          <th>{isJa ? '数式ライティング原則' : 'Equation Grammar Rule'}</th>
                          <th>{isJa ? '適用内容' : 'Verified Implementation'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {eqRules.map((r, idx) => (
                          <tr key={idx}>
                            <td><strong>{r.rule}</strong></td>
                            <td>{r.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : (
              <>
                <p className="aw2-serif" style={{ margin: '0 0 0.65rem', fontSize: '1.01rem' }}>
                  {eq.leadIn || (isJa ? 'モデルは次式で定義される:' : 'The standardized effect is modeled as')}
                </p>
                <div className="aw2-equation-box">
                  <div className="aw2-mono" style={{ marginBottom: symbols.length > 0 ? '0.65rem' : 0 }}>
                    {eq.equation}
                  </div>
                  {symbols.length > 0 && (
                    <div className="aw2-flex-row" style={{ justifyContent: 'center', gap: '0.4rem' }}>
                      {symbols.map((sym, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`aw2-eq-token ${idx === selectedSymbolIdx ? 'is-active' : ''}`}
                          aria-pressed={idx === selectedSymbolIdx}
                          onClick={() => setSelectedSymbolIdx(idx)}
                        >
                          {sym.symbol}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {eq.continuation && (
                  <p className="aw2-serif" style={{ margin: '0.65rem 0 0', fontSize: '0.98rem', color: 'var(--aw2-ink-soft)' }}>
                    {eq.continuation}
                  </p>
                )}
                {activeSymbol && (
                  <div className="aw2-callout aw2-callout-blue" style={{ marginTop: '0.7rem' }}>
                    <strong className="aw2-callout-title">
                      <span className="aw2-mono">{activeSymbol.symbol}</span> · {activeSymbol.name}
                      {activeSymbol.unit ? ` (${activeSymbol.unit})` : ''}
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.89rem' }}>{activeSymbol.meaning}</p>
                  </div>
                )}
                {eq.proseNote && (
                  <p style={{ margin: '0.6rem 0 0', fontSize: '0.86rem', color: 'var(--aw2-muted)' }}>{eq.proseNote}</p>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 13: discipline-comparator (7-Field Disciplinary Lens Comparator)
   ========================================================================== */
export function DisciplineComparatorLab({ labData, isJa = false }) {
  const disciplines = useMemo(
    () => (Array.isArray(labData?.disciplines) ? labData.disciplines : []),
    [labData],
  )
  const [primaryIdx, setPrimaryIdx] = useState(0)
  const [compareIdx, setCompareIdx] = useState(disciplines.length > 1 ? 1 : 0)
  const [sideBySide, setSideBySide] = useState(false)

  useEffect(() => {
    setPrimaryIdx(0)
    setCompareIdx(disciplines.length > 1 ? 1 : 0)
    setSideBySide(false)
  }, [labData, disciplines.length])

  if (disciplines.length === 0) return null

  const renderDisciplineCard = (disc) => {
    if (!disc) return null
    const primaryPaperId = disc.paperId || (Array.isArray(disc.paperIds) ? disc.paperIds[0] : null)
    const paper = primaryPaperId ? lookupPaper(primaryPaperId) : null
    const secondaryPapers = Array.isArray(disc.paperIds)
      ? disc.paperIds
          .filter((pid) => pid && pid !== primaryPaperId)
          .map((pid) => lookupPaper(pid))
          .filter(Boolean)
      : []
    const excerptText =
      disc.excerptPreview ||
      disc.excerpt ||
      paper?.excerpts?.[0]?.text ||
      paper?.excerpt ||
      null
    const venueLabel = paper?.venue || paper?.journal

    return (
      <div className="aw2-lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
        <h4 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.1rem' }}>{disc.name}</h4>

        <dl style={{ margin: 0, display: 'grid', gap: '0.5rem', fontSize: '0.89rem' }}>
          <div>
            <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? '根拠基盤 (Evidence Basis)' : 'Evidence Basis'}</dt>
            <dd style={{ margin: '0.1rem 0 0', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(disc.evidence)}</dd>
          </div>
          <div>
            <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? 'マクロ構造 (Macro-Structure)' : 'Macro-Structure'}</dt>
            <dd style={{ margin: '0.1rem 0 0', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(disc.structure)}</dd>
          </div>
          <div>
            <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? '人称・態の規範 (Voice & Pronouns)' : 'Voice & Pronoun Norms'}</dt>
            <dd style={{ margin: '0.1rem 0 0', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(disc.voice)}</dd>
          </div>
          <div>
            <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? 'ヘッジ・確信度規範' : 'Hedging & Epistemic Norms'}</dt>
            <dd style={{ margin: '0.1rem 0 0', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(disc.hedging)}</dd>
          </div>
          {disc.citation && (
            <div>
              <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? '引用・出典様式 (Citation Convention)' : 'Citation Convention'}</dt>
              <dd style={{ margin: '0.1rem 0 0', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(disc.citation)}</dd>
            </div>
          )}
          {disc.notationVisuals && (
            <div>
              <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? '記法・図表規約' : 'Notation & Visual Conventions'}</dt>
              <dd style={{ margin: '0.1rem 0 0', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(disc.notationVisuals)}</dd>
            </div>
          )}
        </dl>

        {disc.hallmark && (
          <div className="aw2-callout aw2-callout-sage" style={{ padding: '0.7rem 0.9rem' }}>
            <strong className="aw2-callout-title">{isJa ? 'この分野特有の文章特徴' : 'Disciplinary Hallmark'}</strong>
            <p style={{ margin: 0, fontSize: '0.87rem' }}>{renderInlineCode(disc.hallmark)}</p>
          </div>
        )}

        {disc.pitfall && (
          <div className="aw2-callout aw2-callout-rose" style={{ padding: '0.7rem 0.9rem' }}>
            <strong className="aw2-callout-title">{isJa ? '分野特有の典型的な落とし穴' : 'Signature Pitfall'}</strong>
            <p style={{ margin: 0, fontSize: '0.87rem' }}>{renderInlineCode(disc.pitfall)}</p>
          </div>
        )}

        {(paper || excerptText) && (
          <div className="aw2-manuscript-sheet" style={{ padding: '0.9rem 1.05rem' }}>
            <div className="aw2-manuscript-meta" style={{ marginBottom: '0.35rem' }}>
              <span>{paper?.license || 'CC BY 4.0'}</span>
              {venueLabel && (
                <>
                  <span>·</span>
                  <span>{venueLabel}</span>
                </>
              )}
              {paper?.doi && (
                <>
                  <span>·</span>
                  <a
                    href={String(paper.doi).startsWith('http') ? paper.doi : `https://doi.org/${paper.doi}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aw2-mono"
                  >
                    DOI: {paper.doi} ↗
                  </a>
                </>
              )}
            </div>
            {paper?.title && (
              <p style={{ margin: '0 0 0.35rem', fontSize: '0.86rem', fontWeight: 700, color: 'var(--aw2-ink)' }}>
                {paper.title} ({paper.year})
              </p>
            )}
            {excerptText && (
              <p className="aw2-serif" style={{ margin: 0, fontSize: '0.95rem', lineHeight: 1.68 }}>
                {excerptText}
              </p>
            )}
          </div>
        )}

        {secondaryPapers.length > 0 && (
          <div className="aw2-secondary-papers">
            <span className="aw2-kicker" style={{ display: 'block', marginBottom: '0.35rem' }}>
              {isJa
                ? 'この分野の追加検証済み実例論文'
                : secondaryPapers.length > 1
                  ? 'Additional Verified Field Exemplars'
                  : 'Additional Verified Field Exemplar'}
            </span>
            <div className="aw2-flex-row" style={{ gap: '0.45rem', flexWrap: 'wrap' }}>
              {secondaryPapers.map((sp) => {
                const href = sp.doi
                  ? String(sp.doi).startsWith('http')
                    ? sp.doi
                    : `https://doi.org/${sp.doi}`
                  : sp.url || null
                const chipContent = (
                  <>
                    <span style={{ fontWeight: 600, color: 'var(--aw2-ink)' }}>
                      {sp.title} ({sp.year})
                    </span>
                    <span style={{ color: 'var(--aw2-muted)', fontSize: '0.78rem' }}>
                      · {(sp.venue || sp.journal) ? `${sp.venue || sp.journal} · ` : ''}{sp.license || 'CC BY 4.0'}
                    </span>
                    {sp.doi && (
                      <span className="aw2-mono" style={{ color: 'var(--aw2-accent)', fontSize: '0.75rem' }}>
                        · DOI: {sp.doi} ↗
                      </span>
                    )}
                  </>
                )
                return href ? (
                  <a
                    key={sp.id}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aw2-paper-chip"
                  >
                    {chipContent}
                  </a>
                ) : (
                  <span key={sp.id} className="aw2-paper-chip">
                    {chipContent}
                  </span>
                )
              })}
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <section className="aw2-lab" aria-label={isJa ? '分野別学術ライティング比較ラボ' : 'Disciplinary Writing Comparator'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '分野別の認識論・構造・文体比較' : 'Cross-Disciplinary Writing Comparator'}</span>
          <h3>{labData?.title || (isJa ? '7つの学術分野で規範を比較する' : 'Compare Conventions Across Academic Disciplines')}</h3>
        </div>
        {disciplines.length > 1 && (
          <button
            type="button"
            className={`aw2-btn aw2-btn-sm ${sideBySide ? 'aw2-btn-primary' : ''}`}
            aria-pressed={sideBySide}
            onClick={() => setSideBySide((v) => !v)}
          >
            {sideBySide
              ? isJa ? '1分野集中表示へ' : 'Single Field View'
              : isJa ? '2分野を並列比較' : 'Compare Side-by-Side'}
          </button>
        )}
      </div>

      <div className="aw2-lab-body">
        {!sideBySide ? (
          <>
            <div className="aw2-tabs" role="tablist">
              {disciplines.map((d, idx) => (
                <button
                  key={d.id || d.name || idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === primaryIdx}
                  className={`aw2-tab ${idx === primaryIdx ? 'is-active' : ''}`}
                  onClick={() => setPrimaryIdx(idx)}
                >
                  {d.name}
                </button>
              ))}
            </div>
            {renderDisciplineCard(disciplines[primaryIdx])}
          </>
        ) : (
          <>
            <div className="aw2-grid-2">
              <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                {isJa ? '分野 A:' : 'Discipline A:'}
                <select
                  className="aw2-select"
                  style={{ marginTop: '0.3rem' }}
                  value={primaryIdx}
                  onChange={(e) => setPrimaryIdx(Number(e.target.value))}
                >
                  {disciplines.map((d, idx) => (
                    <option key={d.id || idx} value={idx}>{d.name}</option>
                  ))}
                </select>
              </label>
              <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>
                {isJa ? '分野 B:' : 'Discipline B:'}
                <select
                  className="aw2-select"
                  style={{ marginTop: '0.3rem' }}
                  value={compareIdx}
                  onChange={(e) => setCompareIdx(Number(e.target.value))}
                >
                  {disciplines.map((d, idx) => (
                    <option key={d.id || idx} value={idx}>{d.name}</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="aw2-grid-2">
              {renderDisciplineCard(disciplines[primaryIdx])}
              {renderDisciplineCard(disciplines[compareIdx])}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 14: publishing-triage (3 Modes: predatory | rebuttal | ethics-ai)
   ========================================================================== */
export function PublishingTriageLab({ labData, isJa = false }) {
  const inferredMode =
    labData?.mode ||
    (labData?.scenarios || labData?.critiques || labData?.comments || labData?.rebuttals
      ? 'rebuttal'
      : labData?.guidelineCases || labData?.guidelines || labData?.aiPolicyMatrix || labData?.aiPolicies || labData?.scrubberCases || labData?.aiScrubber
        ? 'ethics-ai'
        : 'predatory')

  const [itemIdx, setItemIdx] = useState(0)
  const [verdictPicks, setVerdictPicks] = useState({})
  const [revealed, setRevealed] = useState({})
  const [replyMode, setReplyMode] = useState('trap')
  const [subTab, setSubTab] = useState('main')
  const [ethicsTab, setEthicsTab] = useState('equator')
  const [scrubberIdx, setScrubberIdx] = useState(0)
  const [scrubberView, setScrubberView] = useState('flagged')

  useEffect(() => {
    setItemIdx(0)
    setVerdictPicks({})
    setRevealed({})
    setReplyMode('trap')
    setSubTab('main')
    setEthicsTab('equator')
    setScrubberIdx(0)
    setScrubberView('flagged')
  }, [labData, inferredMode])

  if (!labData) return null

  // MODE 1: Predatory Journal Think. Check. Submit. Triage
  if (inferredMode === 'predatory') {
    const profiles = labData.journals || labData.profiles || labData.cases || []
    const tcs = Array.isArray(labData.thinkCheckSubmit) ? labData.thinkCheckSubmit : []
    const oaModels = Array.isArray(labData.oaModels) ? labData.oaModels : []
    const coverMoves = Array.isArray(labData.coverLetterMoves) ? labData.coverLetterMoves : []
    if (!Array.isArray(profiles) || profiles.length === 0) return null
    const active = profiles[itemIdx] || profiles[0]
    const pick = verdictPicks[itemIdx]
    const isRev = Boolean(revealed[itemIdx])
    const rawClues = active.clues || active.details || active.signals || []
    const predTabs = [
      { id: 'main', en: 'Journal Profile Audit', ja: '投稿誌トリアージ' },
      tcs.length > 0 && { id: 'tcs', en: 'Think. Check. Submit.', ja: '7項目検証リスト' },
      oaModels.length > 0 && { id: 'oa', en: 'OA Models Matrix', ja: 'OAモデル比較' },
      coverMoves.length > 0 && { id: 'cover', en: 'Cover Letter Moves', ja: 'カバーレター5要素' },
    ].filter(Boolean)

    const triageChoices = [
      { id: 'legitimate', en: 'Legitimate Venue', ja: '正当な投稿誌' },
      { id: 'predatory', en: 'Predatory / Deceptive', ja: 'ハゲタカ・詐欺的' },
      { id: 'verify', en: 'Verify Further', ja: '要追加確認' },
    ]
    const verdictTone = (() => {
      const v = String(active.verdict || '').toLowerCase()
      if (v.includes('predatory') || v.includes('deceptive') || v.includes('do not submit')) return 'aw2-callout-rose'
      if (v.includes('verify')) return 'aw2-callout-amber'
      if (v.includes('legit')) return 'aw2-callout-sage'
      return 'aw2-callout-rose'
    })()

    return (
      <section className="aw2-lab" aria-label={isJa ? '投稿誌トリアージ監査ラボ' : 'Predatory Journal Triage Studio'}>
        <div className="aw2-lab-head">
          <div>
            <span className="aw2-kicker">{isJa ? 'Think. Check. Submit. 投稿誌監査' : 'Publishing Triage · Think. Check. Submit.'}</span>
            <h3>{labData.title || (isJa ? '正当な投稿誌とハゲタカ誌の兆候を見抜く' : 'Audit Journal Profiles: Legitimate Venues vs. Predatory Signals')}</h3>
          </div>
        </div>
        <div className="aw2-lab-body">
          {labData.instructions && (
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(labData.instructions)}</p>
          )}

          {predTabs.length > 1 && (
            <div className="aw2-tabs" role="tablist">
              {predTabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={subTab === t.id}
                  className={`aw2-tab ${subTab === t.id ? 'is-active' : ''}`}
                  onClick={() => setSubTab(t.id)}
                >
                  {isJa ? t.ja : t.en}
                </button>
              ))}
            </div>
          )}

          {subTab === 'main' && (
            <>
              <div className="aw2-flex-row" style={{ gap: '0.55rem' }}>
                <label style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--aw2-ink-soft)', display: 'inline-flex', alignItems: 'center', gap: '0.55rem', flex: '1 1 280px' }}>
                  <span>{isJa ? '対象ジャーナル:' : 'Journal profile:'}</span>
                  <select
                    className="aw2-select"
                    style={{ width: 'auto', flex: '1 1 240px', maxWidth: '520px', padding: '0.44rem 0.78rem', minHeight: '38px' }}
                    value={itemIdx}
                    onChange={(e) => setItemIdx(Number(e.target.value))}
                  >
                    {profiles.map((p, idx) => (
                      <option key={p.id || idx} value={idx}>
                        {idx + 1}. {p.name || p.title || `Journal ${idx + 1}`}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="aw2-lab-panel">
                <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.55rem' }}>
                  <strong style={{ fontSize: '1.05rem' }}>{active.name || active.title}</strong>
                </div>
                {active.claimBanner && (
                  <div className="aw2-callout aw2-callout-neutral" style={{ marginBottom: '0.65rem', padding: '0.6rem 0.85rem' }}>
                    <span className="aw2-mono" style={{ fontSize: '0.84rem' }}>{active.claimBanner}</span>
                  </div>
                )}
                {(active.emailSnippet || active.pitch) && (
                  <p className="aw2-serif" style={{ margin: '0 0 0.7rem', fontSize: '1rem', fontStyle: 'italic' }}>
                    "{renderInlineCode(active.emailSnippet || active.pitch)}"
                  </p>
                )}
                {(active.apcPolicy || active.indexingClaim || active.peerReviewClaim) && (
                  <dl style={{ margin: '0 0 0.85rem', display: 'grid', gap: '0.45rem', fontSize: '0.88rem' }}>
                    {active.indexingClaim && (
                      <div>
                        <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? '索引・登録の主張:' : 'Indexing Claim:'}</dt>
                        <dd style={{ margin: '0.1rem 0 0' }}>{renderInlineCode(active.indexingClaim)}</dd>
                      </div>
                    )}
                    {active.peerReviewClaim && (
                      <div>
                        <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? '査読プロセス:' : 'Peer Review Claim:'}</dt>
                        <dd style={{ margin: '0.1rem 0 0' }}>{renderInlineCode(active.peerReviewClaim)}</dd>
                      </div>
                    )}
                    {active.apcPolicy && (
                      <div>
                        <dt style={{ fontWeight: 700, color: 'var(--aw2-accent-deep)' }}>{isJa ? '掲載料 (APC) の透明性:' : 'APC & Fee Policy:'}</dt>
                        <dd style={{ margin: '0.1rem 0 0' }}>{renderInlineCode(active.apcPolicy)}</dd>
                      </div>
                    )}
                  </dl>
                )}

                {Array.isArray(rawClues) && rawClues.length > 0 && (
                  <ul style={{ margin: '0 0 0.9rem', paddingLeft: '1.2rem', fontSize: '0.9rem' }}>
                    {rawClues.map((cl, i) =>
                      typeof cl === 'string' ? (
                        <li key={i} style={{ marginBottom: '0.28rem' }}>{renderInlineCode(cl)}</li>
                      ) : (
                        <li key={i} style={{ marginBottom: '0.4rem' }}>
                          <span className={`aw2-badge ${isRev ? (cl.redFlag ? 'aw2-badge-rose' : 'aw2-badge-sage') : 'aw2-badge-neutral'}`} style={{ marginRight: '0.4rem' }}>
                            {cl.label}
                          </span>
                          <span>{renderInlineCode(cl.detail)}</span>
                        </li>
                      ),
                    )}
                  </ul>
                )}

                <div className="aw2-flex-row" style={{ gap: '0.45rem' }}>
                  {triageChoices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      className={`aw2-btn aw2-btn-sm ${pick === choice.id ? 'aw2-btn-primary' : ''}`}
                      aria-pressed={pick === choice.id}
                      onClick={() => {
                        setVerdictPicks((p) => ({ ...p, [itemIdx]: choice.id }))
                        setRevealed((r) => ({ ...r, [itemIdx]: true }))
                      }}
                    >
                      {isJa ? choice.ja : choice.en}
                    </button>
                  ))}
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    aria-expanded={isRev}
                    onClick={() => setRevealed((r) => ({ ...r, [itemIdx]: !r[itemIdx] }))}
                  >
                    {isRev ? (isJa ? '監査結果を閉じる' : 'Hide Audit') : isJa ? '監査結果を見る' : 'Reveal Editorial Audit'}
                  </button>
                </div>
              </div>

              {isRev && (
                <div
                  role="status"
                  className={`aw2-callout ${verdictTone}`}
                >
                  <strong className="aw2-callout-title">
                    {isJa ? '監査判定:' : 'Audit Verdict:'} {active.verdict}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.91rem' }}>{renderInlineCode(active.explanation || active.analysis || active.rationale)}</p>
                </div>
              )}
            </>
          )}

          {subTab === 'tcs' && tcs.length > 0 && (
            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? 'ステップ' : 'Step'}</th>
                    <th>{isJa ? '確認すべき問い' : 'Audit Question'}</th>
                    <th>{isJa ? '検証アクション' : 'Verification Action'}</th>
                  </tr>
                </thead>
                <tbody>
                  {tcs.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{row.step}</strong></td>
                      <td>{renderInlineCode(row.question)}</td>
                      <td>{renderInlineCode(row.verificationAction)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {subTab === 'oa' && oaModels.length > 0 && (
            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? 'モデル' : 'OA Model'}</th>
                    <th>{isJa ? '読者負担' : 'Reader Cost'}</th>
                    <th>{isJa ? '著者負担 (APC)' : 'Author Fee'}</th>
                    <th>{isJa ? '公開時期・版' : 'Version & Timing'}</th>
                    <th>{isJa ? 'ライセンス・例' : 'License / Example'}</th>
                  </tr>
                </thead>
                <tbody>
                  {oaModels.map((m, idx) => (
                    <tr key={m.id || idx}>
                      <td><strong>{m.name}</strong></td>
                      <td>{renderInlineCode(m.readerCost)}</td>
                      <td>{renderInlineCode(m.authorFee)}</td>
                      <td>{renderInlineCode(m.versionTiming)}</td>
                      <td>{renderInlineCode(m.licenseRisk)} {m.example ? `(${m.example})` : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {subTab === 'cover' && coverMoves.length > 0 && (
            <div className="aw2-stack" style={{ gap: '0.7rem' }}>
              {coverMoves.map((cm, idx) => (
                <div key={idx} className="aw2-lab-panel">
                  <strong>{cm.move}</strong>
                  <p style={{ margin: '0.25rem 0 0.45rem', fontSize: '0.88rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(cm.purpose)}</p>
                  <p className="aw2-serif" style={{ margin: '0 0 0.4rem', fontSize: '0.96rem', color: 'var(--aw2-sage)' }}>
                    {renderInlineCode(cm.goodExample)}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--aw2-rose)' }}>
                    <strong>{isJa ? '避けるべき罠:' : 'Pitfall:'}</strong> {renderInlineCode(cm.pitfall)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  // MODE 2: Point-by-Point Reviewer Response Builder
  if (inferredMode === 'rebuttal') {
    const critiques = labData.scenarios || labData.critiques || labData.comments || labData.rebuttals || labData.cases || []
    const decisions = Array.isArray(labData.decisions) ? labData.decisions : []
    const prModels = Array.isArray(labData.peerReviewModels) ? labData.peerReviewModels : []
    if (!Array.isArray(critiques) || critiques.length === 0) return null
    const active = critiques[itemIdx] || critiques[0]
    const proObj = typeof active.professionalRebuttal === 'object' && active.professionalRebuttal !== null
      ? active.professionalRebuttal
      : null
    const directAnswer = proObj?.directReply || active.upfrontAnswer || active.response || (typeof active.professionalRebuttal === 'string' ? active.professionalRebuttal : active.professionalReply)
    const locRef = proObj?.location || active.location || active.lineRef
    const revExcerpt = proObj?.revisedText || active.revisedText
    const rebTabs = [
      { id: 'main', en: '4-Part Rebuttal Builder', ja: '査読リバッタル演習' },
      decisions.length > 0 && { id: 'decisions', en: 'Editorial Decisions', ja: '編集判定タクソノミ' },
      prModels.length > 0 && { id: 'models', en: 'Peer Review Models', ja: '査読モデル比較' },
    ].filter(Boolean)

    return (
      <section className="aw2-lab" aria-label={isJa ? '査読リバッタル作成スタジオ' : 'Point-by-Point Reviewer Response Studio'}>
        <div className="aw2-lab-head">
          <div>
            <span className="aw2-kicker">{isJa ? '査読コメント応答 · 4部構成リバッタル' : 'Peer Review Rebuttal Builder'}</span>
            <h3>{labData.title || (isJa ? '査読コメントへのプロフェッショナルな応答設計' : 'Defensive Trap vs. 4-Part Professional Rebuttal')}</h3>
          </div>
          {subTab === 'main' && (
            <div className="aw2-segmented" role="group">
              <button
                type="button"
                className={replyMode === 'trap' ? 'is-active' : ''}
                aria-pressed={replyMode === 'trap'}
                onClick={() => setReplyMode('trap')}
              >
                {isJa ? '防衛的なNG応答' : 'Defensive Trap'}
              </button>
              <button
                type="button"
                className={replyMode === 'professional' ? 'is-active' : ''}
                aria-pressed={replyMode === 'professional'}
                onClick={() => setReplyMode('professional')}
              >
                {isJa ? '4部構成プロ応答' : '4-Part Professional Rebuttal'}
              </button>
            </div>
          )}
        </div>

        <div className="aw2-lab-body">
          {labData.instructions && (
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(labData.instructions)}</p>
          )}

          {rebTabs.length > 1 && (
            <div className="aw2-tabs" role="tablist">
              {rebTabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={subTab === t.id}
                  className={`aw2-tab ${subTab === t.id ? 'is-active' : ''}`}
                  onClick={() => setSubTab(t.id)}
                >
                  {isJa ? t.ja : t.en}
                </button>
              ))}
            </div>
          )}

          {subTab === 'main' && (
            <>
              <div className="aw2-stepper" role="tablist" aria-label={isJa ? '査読コメント切替' : 'Select reviewer comment'}>
                {critiques.map((c, idx) => {
                  const rawLabel = c.archetype || c.label || c.type || `Reviewer Comment ${idx + 1}`
                  const cleanLabel = String(rawLabel).replace(/^\d+\.\s*/, '')
                  return (
                    <button
                      key={c.id || idx}
                      type="button"
                      role="tab"
                      aria-selected={idx === itemIdx}
                      className={`aw2-step-btn ${idx === itemIdx ? 'is-active' : ''}`}
                      onClick={() => {
                        setItemIdx(idx)
                        setReplyMode('trap')
                      }}
                    >
                      <span className="aw2-step-num">{idx + 1}</span>
                      <span>{cleanLabel}</span>
                    </button>
                  )
                })}
              </div>

              <div className="aw2-callout aw2-callout-neutral">
                <strong className="aw2-callout-title">
                  {isJa ? '1. 査読者コメント原文 (Verbatim Quote)' : '1. Verbatim Reviewer Quote'}
                </strong>
                <p className="aw2-serif" style={{ margin: 0, fontSize: '1rem', fontStyle: 'italic' }}>
                  {renderInlineCode(active.reviewerComment || active.reviewerQuote || active.quote || active.comment)}
                </p>
              </div>

              {replyMode === 'trap' ? (
                <div className="aw2-callout aw2-callout-rose">
                  <strong className="aw2-callout-title">
                    {isJa ? '防衛的トラップ (リジェクトを招く応答)' : 'Defensive Trap (Erodes Editorial Goodwill)'}
                  </strong>
                  <p className="aw2-serif" style={{ margin: '0 0 0.5rem', fontSize: '1rem', color: 'var(--aw2-ink)' }}>
                    "{renderInlineCode(active.defensiveDraft || active.defensiveTrap || active.weakReply)}"
                  </p>
                  {active.trapWhy && <p style={{ margin: 0, fontSize: '0.88rem' }}>{renderInlineCode(active.trapWhy)}</p>}
                </div>
              ) : (
                <div className="aw2-stack" style={{ gap: '0.7rem' }}>
                  {directAnswer && (
                    <div className="aw2-callout aw2-callout-blue">
                      <strong className="aw2-callout-title">
                        {isJa ? '2. 結論先行の直接回答 (Upfront Answer)' : '2. Upfront Direct Answer'}
                      </strong>
                      <p className="aw2-serif" style={{ margin: 0, fontSize: '1rem' }}>{renderInlineCode(directAnswer)}</p>
                    </div>
                  )}
                  {locRef && (
                    <div className="aw2-callout aw2-callout-neutral">
                      <strong className="aw2-callout-title">
                        {isJa ? '3. 原稿内の正確な修正箇所 (Line Reference)' : '3. Exact Manuscript Location / Line Reference'}
                      </strong>
                      <p className="aw2-mono" style={{ margin: 0, fontSize: '0.86rem' }}>{renderInlineCode(locRef)}</p>
                    </div>
                  )}
                  {revExcerpt && (
                    <div className="aw2-callout aw2-callout-sage">
                      <strong className="aw2-callout-title">
                        {isJa ? '4. 修正済み本文の引用 (Revised Manuscript Text)' : '4. Revised Manuscript Excerpt'}
                      </strong>
                      <p className="aw2-serif" style={{ margin: 0, fontSize: '1rem', color: 'var(--aw2-ink)' }}>
                        {renderInlineCode(revExcerpt)}
                      </p>
                    </div>
                  )}
                  {Array.isArray(active.nobleRulesApplied) && active.nobleRulesApplied.length > 0 && (
                    <div className="aw2-flex-row" style={{ gap: '0.4rem' }}>
                      {active.nobleRulesApplied.map((rule, rIdx) => (
                        <span key={rIdx} className="aw2-badge aw2-badge-teal">{rule}</span>
                      ))}
                    </div>
                  )}
                  {active.whyItWorks && (
                    <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink-soft)' }}>
                      <strong>{isJa ? 'なぜ有効か:' : 'Why this works:'}</strong> {renderInlineCode(active.whyItWorks)}
                    </p>
                  )}
                </div>
              )}
            </>
          )}

          {subTab === 'decisions' && decisions.length > 0 && (
            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? '判定' : 'Decision'}</th>
                    <th>{isJa ? '編集シグナル' : 'Editorial Signal'}</th>
                    <th>{isJa ? '戦略的対応' : 'Recommended Action'}</th>
                    <th>{isJa ? '避けるべき失敗' : 'Mistake to Avoid'}</th>
                  </tr>
                </thead>
                <tbody>
                  {decisions.map((d, idx) => (
                    <tr key={d.id || idx}>
                      <td><strong>{d.label}</strong></td>
                      <td>{renderInlineCode(d.signal)}</td>
                      <td>{renderInlineCode(d.typicalAction)}</td>
                      <td>{renderInlineCode(d.mistakeToAvoid)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {subTab === 'models' && prModels.length > 0 && (
            <div className="aw2-grid-2">
              {prModels.map((m, idx) => (
                <div key={m.id || idx} className="aw2-lab-panel">
                  <strong style={{ display: 'block', marginBottom: '0.3rem' }}>{m.name}</strong>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink-soft)' }}>{renderInlineCode(m.rule)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    )
  }

  // MODE 3: ethics-ai (EQUATOR + ICMJE/CRediT + AI Policies + AI Scenarios + AI Excess-Vocab Scrubber)
  const guidelines = labData.guidelineCases || labData.guidelines || labData.equator || []
  const authorship = labData.authorshipCases || labData.authorship || labData.authorshipScenarios || []
  const aiPolicies = labData.aiPolicyMatrix || labData.aiPolicies || labData.policyMatrix || []
  const aiScenarios = Array.isArray(labData.aiScenarios) ? labData.aiScenarios : []
  const scrubberList = Array.isArray(labData.scrubberCases) && labData.scrubberCases.length > 0
    ? labData.scrubberCases
    : labData.aiScrubber || labData.scrubber
      ? [labData.aiScrubber || labData.scrubber]
      : []

  const availableTabs = [
    guidelines.length > 0 && { id: 'equator', en: 'EQUATOR Matcher', ja: 'EQUATOR指針' },
    authorship.length > 0 && { id: 'authorship', en: 'ICMJE & CRediT', ja: '著者資格・CRediT' },
    (aiPolicies.length > 0 || aiScenarios.length > 0) && { id: 'ai-policies', en: '2024-2026 AI Policies', ja: '出版社AI規程' },
    scrubberList.length > 0 && { id: 'scrubber', en: 'AI Vocabulary Scrubber', ja: 'AI過剰語彙スクラバー' },
  ].filter(Boolean)

  const currentTab = availableTabs.some((t) => t.id === ethicsTab)
    ? ethicsTab
    : availableTabs[0]?.id || 'equator'

  const activeScrubber = scrubberList[scrubberIdx] || scrubberList[0] || null
  const customMarkerTokens = (() => {
    if (!activeScrubber) return DEFAULT_AI_MARKERS
    const extra = []
    if (Array.isArray(activeScrubber.markers)) extra.push(...activeScrubber.markers)
    if (Array.isArray(activeScrubber.flaggedWords)) {
      for (const fw of activeScrubber.flaggedWords) {
        const raw = typeof fw === 'string' ? fw : fw?.word || ''
        raw.split(/[\s/,;]+/).forEach((tok) => {
          const clean = tok.trim()
          if (clean.length >= 3) extra.push(clean)
        })
      }
    }
    return extra.length > 0 ? Array.from(new Set([...extra, ...DEFAULT_AI_MARKERS])) : DEFAULT_AI_MARKERS
  })()

  const scrubbed = activeScrubber
    ? highlightWordMarkers(
        activeScrubber.inflatedDraft || activeScrubber.aiDraft || activeScrubber.draft,
        customMarkerTokens,
      )
    : { nodes: null, count: 0 }

  return (
    <section className="aw2-lab" aria-label={isJa ? '研究倫理・報告指針・責任あるAIスタジオ' : 'Ethics, Reporting Standards & Responsible AI Studio'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? 'EQUATOR · ICMJE/CRediT · 責任あるAI' : 'EQUATOR · ICMJE/CRediT · Responsible AI'}</span>
          <h3>{labData.title || (isJa ? '報告ガイドライン・著者資格・AI規程の実務判断' : 'Reporting Standards, Authorship Integrity & AI Policy Lab')}</h3>
        </div>
      </div>

      <div className="aw2-lab-body">
        {labData.instructions && (
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(labData.instructions)}</p>
        )}

        {availableTabs.length > 1 && (
          <div className="aw2-tabs" role="tablist">
            {availableTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={currentTab === t.id}
                className={`aw2-tab ${currentTab === t.id ? 'is-active' : ''}`}
                onClick={() => setEthicsTab(t.id)}
              >
                {isJa ? t.ja : t.en}
              </button>
            ))}
          </div>
        )}

        {currentTab === 'equator' && guidelines.length > 0 && (
          <div className="aw2-table-wrap">
            <table className="aw2-table">
              <thead>
                <tr>
                  <th>{isJa ? '研究デザイン / 概要' : 'Study Design / Brief'}</th>
                  <th>{isJa ? '現行ガイドライン' : 'Current Guideline'}</th>
                  <th>{isJa ? '必須報告事項・根拠' : 'Core Mandate & Citation'}</th>
                </tr>
              </thead>
              <tbody>
                {guidelines.map((g, idx) => (
                  <tr key={g.id || idx}>
                    <td><strong>{renderInlineCode(g.studyBrief || g.studyDesign || g.design)}</strong></td>
                    <td>
                      <span className="aw2-badge aw2-badge-blue">{g.correctGuideline || g.guideline || g.name}</span>
                      {g.items && <div style={{ fontSize: '0.78rem', color: 'var(--aw2-muted)', marginTop: '0.25rem' }}>{renderInlineCode(g.items)}</div>}
                    </td>
                    <td>
                      <div>{renderInlineCode(g.why || g.focus || g.mandate || g.notes)}</div>
                      {g.versionCitation && (
                        <div className="aw2-mono" style={{ fontSize: '0.76rem', color: 'var(--aw2-muted)', marginTop: '0.25rem' }}>
                          {g.versionCitation}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {currentTab === 'authorship' && authorship.length > 0 && (
          <div className="aw2-stack" style={{ gap: '0.8rem' }}>
            {authorship.map((sc, idx) => {
              const isOpen = Boolean(revealed[`auth-${idx}`])
              const rolesText = Array.isArray(sc.creditRoles) ? sc.creditRoles.join(', ') : sc.creditRoles
              const rulingNorm = String(sc.verdict || sc.ruling || '').toLowerCase()
              const isNonAuthorAck =
                rulingNorm.includes('acknowledg') ||
                rulingNorm.includes('non-author') ||
                rulingNorm.includes('not an author') ||
                rulingNorm.includes('no authorship')
              return (
                <div key={sc.id || idx} className="aw2-lab-panel">
                  <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                    <strong>{sc.title || sc.role || `Scenario ${idx + 1}`}</strong>
                    <button
                      type="button"
                      className="aw2-btn aw2-btn-sm aw2-btn-primary"
                      aria-expanded={isOpen}
                      onClick={() => setRevealed((r) => ({ ...r, [`auth-${idx}`]: !r[`auth-${idx}`] }))}
                    >
                      {isOpen ? (isJa ? '判定を隠す' : 'Hide Ruling') : isJa ? 'ICMJE/CRediT判定を見る' : 'Reveal ICMJE / CRediT Ruling'}
                    </button>
                  </div>
                  {(sc.scenario || sc.description) && (
                    <p style={{ margin: 0, fontSize: '0.92rem' }}>{renderInlineCode(sc.scenario || sc.description)}</p>
                  )}
                  {isOpen && (
                    <div
                      className={`aw2-callout ${isNonAuthorAck ? 'aw2-callout-amber' : 'aw2-callout-sage'}`}
                      style={{ marginTop: '0.7rem' }}
                    >
                      <strong className="aw2-callout-title">{sc.verdict || sc.ruling}</strong>
                      {rolesText && (
                        <p style={{ margin: '0 0 0.35rem', fontSize: '0.84rem' }}>
                          <strong>CRediT:</strong> {rolesText}
                        </p>
                      )}
                      <p style={{ margin: 0, fontSize: '0.89rem' }}>{renderInlineCode(sc.explanation || sc.rationale)}</p>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {currentTab === 'ai-policies' && (
          <div className="aw2-stack" style={{ gap: '0.9rem' }}>
            {aiPolicies.length > 0 && (
              <div className="aw2-table-wrap">
                <table className="aw2-table">
                  <thead>
                    <tr>
                      <th>{isJa ? '出版社・機関' : 'Publisher / Body'}</th>
                      <th>{isJa ? 'AI著者資格' : 'AI Authorship'}</th>
                      <th>{isJa ? '本文編集の開示義務' : 'Disclosure & Permitted Use'}</th>
                      <th>{isJa ? '査読でのAI利用' : 'Peer Review Rule'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {aiPolicies.map((pol, idx) => (
                      <tr key={idx}>
                        <td><strong>{pol.publisher || pol.name}</strong></td>
                        <td>{renderInlineCode(pol.authorship || 'Prohibited')}</td>
                        <td>
                          {renderInlineCode(pol.disclosure || pol.writingRule)}
                          {pol.figures ? ` (Figures: ${pol.figures})` : ''}
                        </td>
                        <td>{renderInlineCode(pol.peerReviewRule || pol.peerReview || pol.reviewRule || 'Confidentiality prohibits upload')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {aiScenarios.length > 0 && (
              <div className="aw2-grid-2">
                {aiScenarios.map((sc, idx) => {
                  const tier = String(sc.tier || '').toLowerCase()
                  const cls = tier.includes('prohibit') || tier.includes('red')
                    ? 'aw2-callout-rose'
                    : tier.includes('disclos') || tier.includes('amber')
                      ? 'aw2-callout-amber'
                      : 'aw2-callout-sage'
                  return (
                    <div key={sc.id || idx} className={`aw2-callout ${cls}`}>
                      <strong className="aw2-callout-title">{sc.tier}</strong>
                      <p style={{ margin: '0 0 0.35rem', fontWeight: 700, fontSize: '0.9rem' }}>{renderInlineCode(sc.action)}</p>
                      <p style={{ margin: 0, fontSize: '0.86rem' }}>{renderInlineCode(sc.rationale)}</p>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {currentTab === 'scrubber' && activeScrubber && (
          <div className="aw2-stack" style={{ gap: '0.85rem' }}>
            {scrubberList.length > 1 && (
              <div className="aw2-flex-row" style={{ gap: '0.4rem' }}>
                {scrubberList.map((sc, idx) => (
                  <button
                    key={sc.id || idx}
                    type="button"
                    className={`aw2-pill ${idx === scrubberIdx ? 'is-active' : ''}`}
                    onClick={() => {
                      setScrubberIdx(idx)
                      setScrubberView('flagged')
                    }}
                  >
                    {isJa ? `スクラバー事例 ${idx + 1}` : `Draft Sample ${idx + 1}`}
                  </button>
                ))}
              </div>
            )}

            <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
              <span className="aw2-badge aw2-badge-rose">
                {isJa
                  ? `Kobak (2025) 過剰語彙マーカー検出: ${scrubbed.count}件`
                  : `Kobak et al. (2025) Excess Markers Detected: ${scrubbed.count}`}
              </span>
              <div className="aw2-segmented" role="group">
                <button
                  type="button"
                  className={scrubberView === 'flagged' ? 'is-active' : ''}
                  aria-pressed={scrubberView === 'flagged'}
                  onClick={() => setScrubberView('flagged')}
                >
                  {isJa ? 'AI過剰表現を強調' : 'Highlight Excess Markers'}
                </button>
                <button
                  type="button"
                  className={scrubberView === 'human' ? 'is-active' : ''}
                  aria-pressed={scrubberView === 'human'}
                  onClick={() => setScrubberView('human')}
                >
                  {isJa ? '人間の推敲後テキスト' : 'Human-Edited Replacement'}
                </button>
              </div>
            </div>

            {scrubberView === 'flagged' ? (
              <div className="aw2-manuscript-sheet">
                <h5 className="aw2-manuscript-subhead">
                  {isJa ? 'LLM特有の過剰装飾テキスト (学習用サンプル)' : 'LLM-Inflated Draft (Excess Markers Flagged)'}
                </h5>
                <p className="aw2-manuscript-prose">{scrubbed.nodes}</p>
              </div>
            ) : (
              <div className="aw2-manuscript-sheet">
                <h5 className="aw2-manuscript-subhead">
                  {isJa ? '具体化・簡潔化された学術記述' : 'Crisp Human-Edited Scholarly Prose'}
                </h5>
                <p className="aw2-manuscript-prose">
                  {renderInlineCode(activeScrubber.calibratedRevision || activeScrubber.humanRevised || activeScrubber.revised)}
                </p>
              </div>
            )}

            {Array.isArray(activeScrubber.flaggedWords) && activeScrubber.flaggedWords.length > 0 && (
              <div className="aw2-table-wrap">
                <table className="aw2-table">
                  <thead>
                    <tr>
                      <th>{isJa ? '検出された過剰語彙' : 'Flagged Excess Marker'}</th>
                      <th>{isJa ? '実証データ (Kobak 2025 / Liang 2025)' : 'Empirical Excess Signal'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeScrubber.flaggedWords.map((fw, idx) => (
                      <tr key={idx}>
                        <td><span className="aw2-move-span aw2-move-ai-marker">{fw.word}</span></td>
                        <td>{renderInlineCode(fw.ratioOrNote)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {(activeScrubber.why || activeScrubber.rationale) && (
              <div className="aw2-callout aw2-callout-blue">
                <strong className="aw2-callout-title">{isJa ? 'なぜAI調の過剰語彙が信頼性を損なうか' : 'Why Excess LLM Vocabulary Erodes Scholarly Credibility'}</strong>
                <p style={{ margin: 0, fontSize: '0.9rem' }}>{renderInlineCode(activeScrubber.why || activeScrubber.rationale)}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Lab 15: four-pass-workbench (4-Pass Revision Protocol + Authoring Toolchains)
   ========================================================================== */
export function FourPassWorkbenchLab({ labData, isJa = false }) {
  const passes = useMemo(
    () => (Array.isArray(labData?.passes) ? labData.passes : []),
    [labData],
  )
  const toolchains = useMemo(
    () => (Array.isArray(labData?.toolchains) ? labData.toolchains : []),
    [labData],
  )

  const [passIdx, setPassIdx] = useState(0)
  const [showEdits, setShowEdits] = useState(true)
  const [checkedItems, setCheckedItems] = useState({})
  const [toolIdx, setToolIdx] = useState(0)
  const passChkIdPrefix = useId()

  useEffect(() => {
    setPassIdx(0)
    setShowEdits(true)
    setCheckedItems({})
    setToolIdx(0)
  }, [labData])

  if (passes.length === 0 && toolchains.length === 0) return null
  const activePass = passes[passIdx] || passes[0]
  const activeTool = toolchains[toolIdx] || toolchains[0]
  const beforeBlock = activePass?.beforeText || activePass?.before
  const afterBlock = activePass?.afterText || activePass?.after
  const diagnostics = Array.isArray(activePass?.diagnostics) ? activePass.diagnostics : []

  return (
    <section className="aw2-lab" aria-label={isJa ? '4パス推敲プロトコル・ワークベンチ' : 'Four-Pass Progressive Revision Workbench'}>
      <div className="aw2-lab-head">
        <div>
          <span className="aw2-kicker">{isJa ? '反復4パス推敲 · 数値とDOIの最終関門' : 'Iterative 4-Pass Revision Protocol'}</span>
          <h3>{renderInlineCode(labData?.title) || (isJa ? '構造 → 結束 → 文の明晰性 → 数値・引用整合の4段階監査' : 'From Global Logic to Numerical & DOI Proofing Gate')}</h3>
        </div>
        {activePass?.segments && (
          <div className="aw2-segmented" role="group">
            <button
              type="button"
              className={showEdits ? 'is-active' : ''}
              aria-pressed={showEdits}
              onClick={() => setShowEdits(true)}
            >
              {isJa ? '差分を表示' : 'Show Inline Edits'}
            </button>
            <button
              type="button"
              className={!showEdits ? 'is-active' : ''}
              aria-pressed={!showEdits}
              onClick={() => setShowEdits(false)}
            >
              {isJa ? 'クリーン表示' : 'Clean Text'}
            </button>
          </div>
        )}
      </div>

      <div className="aw2-lab-body">
        {labData?.instructions && (
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>{renderInlineCode(labData.instructions)}</p>
        )}

        {passes.length > 0 && activePass && (
          <div className="aw2-stack" style={{ gap: '0.9rem' }}>
            <div className="aw2-stepper" role="tablist">
              {passes.map((p, idx) => (
                <button
                  key={p.id || idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === passIdx}
                  className={`aw2-step-btn ${idx === passIdx ? 'is-active' : ''}`}
                  onClick={() => setPassIdx(idx)}
                >
                  <span className="aw2-step-num">{p.passNumber || idx + 1}</span>
                  {p.name || p.title || `Pass ${idx + 1}`}
                </button>
              ))}
            </div>

            {(activePass.focus || activePass.cognitiveBasis) && (
              <div className="aw2-callout aw2-callout-blue">
                <strong className="aw2-callout-title">{isJa ? 'このパスの診断焦点' : 'Pass Diagnostic Focus'}</strong>
                {activePass.focus && <p style={{ margin: 0, fontSize: '0.91rem' }}>{renderInlineCode(activePass.focus)}</p>}
                {activePass.cognitiveBasis && (
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.84rem', color: 'var(--aw2-muted)' }}>
                    <strong>{isJa ? '認知的根拠:' : 'Cognitive Basis:'}</strong> {renderInlineCode(activePass.cognitiveBasis)}
                  </p>
                )}
              </div>
            )}

            {Array.isArray(activePass.segments) && activePass.segments.length > 0 ? (
              <InlineDiffView segments={activePass.segments} showEdits={showEdits} />
            ) : (beforeBlock || afterBlock) ? (
              <div className="aw2-grid-2">
                {beforeBlock && (
                  <div className="aw2-callout aw2-callout-rose">
                    <strong className="aw2-callout-title">{isJa ? '監査前の記述' : 'Before Pass'}</strong>
                    <p
                      className="aw2-serif"
                      style={{ margin: 0, fontSize: '0.97rem', color: 'var(--aw2-ink)', whiteSpace: 'pre-line', lineHeight: 1.68 }}
                    >
                      {renderInlineCode(beforeBlock)}
                    </p>
                  </div>
                )}
                {afterBlock && (
                  <div className="aw2-callout aw2-callout-sage">
                    <strong className="aw2-callout-title">{isJa ? '監査後の修正' : 'After Pass'}</strong>
                    <p
                      className="aw2-serif"
                      style={{ margin: 0, fontSize: '0.97rem', color: 'var(--aw2-ink)', whiteSpace: 'pre-line', lineHeight: 1.68 }}
                    >
                      {renderInlineCode(afterBlock)}
                    </p>
                  </div>
                )}
              </div>
            ) : null}

            {(activePass.defectFound || activePass.catchNote) && (
              <div className="aw2-callout aw2-callout-amber">
                <strong className="aw2-callout-title">
                  {isJa ? 'この関門で捕捉した重大エラー' : 'Critical Integrity Defect Caught'}
                </strong>
                <p style={{ margin: 0, fontSize: '0.91rem' }}>
                  {renderInlineCode(activePass.defectFound || activePass.catchNote)}
                </p>
              </div>
            )}

            {diagnostics.length > 0 && (
              <div className="aw2-stack" style={{ gap: '0.6rem' }}>
                {diagnostics.map((diag, dIdx) => (
                  <div key={dIdx} className="aw2-callout aw2-callout-amber">
                    <strong className="aw2-callout-title">
                      {renderInlineCode(diag.principle) || (isJa ? `診断ポイント ${dIdx + 1}` : `Diagnostic Catch ${dIdx + 1}`)}
                    </strong>
                    <p style={{ margin: '0 0 0.3rem', fontSize: '0.89rem' }}>
                      <strong>{isJa ? '検出された欠陥:' : 'Defect:'}</strong> {renderInlineCode(diag.issue)}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-sage)' }}>
                      <strong>{isJa ? '修復処置:' : 'Fix:'}</strong> {renderInlineCode(diag.fix)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {Array.isArray(activePass.checklist) && activePass.checklist.length > 0 && (
              <div>
                <span className="aw2-kicker" style={{ display: 'block' }}>
                  {isJa ? 'パス監査チェックリスト' : 'Pass Audit Checklist'}
                </span>
                <ul className="aw2-check-list">
                  {activePass.checklist.map((item, cIdx) => {
                    const key = `${passIdx}-${cIdx}`
                    const checkboxId = `${passChkIdPrefix}-chk-${key}`
                    return (
                      <li key={key} className="aw2-check-item">
                        <input
                          type="checkbox"
                          id={checkboxId}
                          checked={Boolean(checkedItems[key])}
                          onChange={() => setCheckedItems((p) => ({ ...p, [key]: !p[key] }))}
                        />
                        <label htmlFor={checkboxId} style={{ cursor: 'pointer' }}>{renderInlineCode(item)}</label>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        )}

        {toolchains.length > 0 && activeTool && (
          <div className="aw2-lab-panel">
            <span className="aw2-kicker" style={{ display: 'block' }}>
              {isJa ? '執筆ツールチェーン比較 (Word / LaTeX / Quarto)' : 'Authoring Toolchain Selector (Word · LaTeX · Quarto)'}
            </span>
            <div className="aw2-tabs" role="tablist">
              {toolchains.map((tc, idx) => (
                <button
                  key={tc.id || tc.name || idx}
                  type="button"
                  role="tab"
                  aria-selected={idx === toolIdx}
                  className={`aw2-tab ${idx === toolIdx ? 'is-active' : ''}`}
                  onClick={() => setToolIdx(idx)}
                >
                  {tc.name}
                </button>
              ))}
            </div>
            <div className="aw2-grid-2">
              <div>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.9rem' }}>
                  <strong>{isJa ? '最適な用途:' : 'Best For:'}</strong> {renderInlineCode(activeTool.bestFor)}
                </p>
                <p style={{ margin: '0 0 0.45rem', fontSize: '0.9rem' }}>
                  <strong>{isJa ? '強み:' : 'Strengths:'}</strong> {renderInlineCode(activeTool.strengths)}
                </p>
                {(activeTool.tradeoffs || activeTool.pitfalls) && (
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-muted)' }}>
                    <strong>{isJa ? '制約・注意点:' : 'Tradeoffs & Pitfalls:'}</strong>{' '}
                    {renderInlineCode(activeTool.tradeoffs || activeTool.pitfalls)}
                  </p>
                )}
              </div>
              <div className="aw2-stack" style={{ gap: '0.55rem' }}>
                {(activeTool.workflow || activeTool.diffWorkflow) && (
                  <div className="aw2-callout aw2-callout-neutral">
                    <strong className="aw2-callout-title">{isJa ? '共著・差分管理フロー' : 'Collaboration & Diff Workflow'}</strong>
                    <p style={{ margin: 0, fontSize: '0.87rem' }}>{renderInlineCode(activeTool.workflow || activeTool.diffWorkflow)}</p>
                  </div>
                )}
                {(activeTool.citationSetup || activeTool.citationTool) && (
                  <div className="aw2-callout aw2-callout-blue">
                    <strong className="aw2-callout-title">{isJa ? '文献管理連携' : 'Reference Manager Setup'}</strong>
                    <p style={{ margin: 0, fontSize: '0.87rem' }}>{renderInlineCode(activeTool.citationSetup || activeTool.citationTool)}</p>
                  </div>
                )}
                {activeTool.diffCommand && (
                  <pre className="aw2-code-block">{renderInlineCode(activeTool.diffCommand)}</pre>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

/* ==========================================================================
   Master Default Router: AcademicLabRenderer
   ========================================================================== */
export default function AcademicLabRenderer({ labKind, labData, paperIds, isJa = false }) {
  if (!labKind || !labData) return null

  switch (labKind) {
    case 'register-lab':
      return <RegisterLab labData={labData} isJa={isJa} />
    case 'toulmin-lab':
      return <ToulminLab labData={labData} isJa={isJa} />
    case 'revision-diff':
      return <RevisionDiffLab labData={labData} isJa={isJa} />
    case 'grammar-lab':
      return <GrammarLab labData={labData} isJa={isJa} />
    case 'topic-stress-lab':
      return <TopicStressLab labData={labData} isJa={isJa} />
    case 'paragraph-architect':
      return <ParagraphArchitectLab labData={labData} isJa={isJa} />
    case 'fallacy-lab':
      return <FallacyLab labData={labData} isJa={isJa} />
    case 'manuscript-xray':
      return <ManuscriptXrayLab labData={labData} paperIds={paperIds} isReaderMode={false} isJa={isJa} />
    case 'manuscript-reader':
      return <ManuscriptXrayLab labData={labData} paperIds={paperIds} isReaderMode={true} isJa={isJa} />
    case 'synthesis-lab':
      return <SynthesisLab labData={labData} isJa={isJa} />
    case 'citation-lab':
      return <CitationLab labData={labData} isJa={isJa} />
    case 'genre-blueprint':
      return <GenreBlueprintLab labData={labData} isJa={isJa} />
    case 'stats-prose-lab':
      return <StatsProseLab labData={labData} isJa={isJa} />
    case 'discipline-comparator':
      return <DisciplineComparatorLab labData={labData} isJa={isJa} />
    case 'publishing-triage':
      return <PublishingTriageLab labData={labData} isJa={isJa} />
    case 'four-pass-workbench':
      return <FourPassWorkbenchLab labData={labData} isJa={isJa} />
    default:
      return null
  }
}
