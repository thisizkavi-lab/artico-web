import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { readAcademicDraft, saveAcademicDraft } from '../academicDrafts'
import { analyzeAcademicDraft } from './writingDiagnostics.js'
import {
  WORKSHOPS,
  MANUSCRIPT_WORKSHOPS,
  GENRE_WORKSHOPS,
  WORKSHOP_DISCLAIMER,
  getWorkshopBySlug,
  getWorkshopDraftId,
} from './workshopsData.js'

const MAX_DRAFT_LENGTH = 16000

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

function normalizeArrows(str) {
  if (typeof str !== 'string') return str
  return str
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
}

function normalizeStageNumber(value) {
  if (typeof value === 'number') {
    return Number.isInteger(value) && value >= 1 ? value : null
  }
  if (typeof value === 'string') {
    const cleaned = value.trim().replace(/^[sS]/, '')
    if (!/^\d+$/.test(cleaned)) return null
    const parsed = Number.parseInt(cleaned, 10)
    return Number.isInteger(parsed) && parsed >= 1 ? parsed : null
  }
  return null
}

function parseWorkshopQuery() {
  if (typeof window === 'undefined') return { caseSlug: '', stageNum: null }
  try {
    const hash = window.location.hash || ''
    const qIdx = hash.indexOf('?')
    const search = qIdx >= 0 ? hash.slice(qIdx + 1) : (window.location.search || '').replace(/^\?/, '')
    if (!search) return { caseSlug: '', stageNum: null }
    const params = new URLSearchParams(search)
    const caseSlug = (params.get('case') || '').trim().toLowerCase()
    const rawStage = params.get('stage')
    return {
      caseSlug,
      stageNum: normalizeStageNumber(rawStage),
    }
  } catch {
    return { caseSlug: '', stageNum: null }
  }
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatDiagnosticItem(item) {
  if (typeof item === 'string') return normalizeArrows(item)
  if (!item || typeof item !== 'object') return ''
  if (item.preview && Number.isFinite(item.wordCount)) {
    const prefix = item.index ? `Sentence #${item.index} (${item.wordCount} words): ` : `(${item.wordCount} words): `
    return `${prefix}"${item.preview}"`
  }
  if (item.title && item.detail) return normalizeArrows(`${item.title}: ${item.detail}`)
  const term = item.match || item.phrase || item.term || item.word || item.label || item.sentence || item.text || ''
  const countSuffix = item.count && item.count > 1 ? ` (${item.count})` : ''
  const suggestion = item.suggestion || item.fix || item.replacement || item.hint || ''
  if (term && suggestion && suggestion !== term) return `${term}${countSuffix} → ${normalizeArrows(suggestion)}`
  if (term && item.note) return `${term}${countSuffix} - ${normalizeArrows(item.note)}`
  return `${term}${countSuffix}` || normalizeArrows(String(item.detail || item.note || ''))
}

function sumDiagnosticHits(hits) {
  if (!Array.isArray(hits)) return 0
  return hits.reduce((sum, item) => sum + (item && typeof item === 'object' && Number.isFinite(item.count) ? item.count : 1), 0)
}

function triggerMarkdownDownload(filename, content) {
  if (typeof document === 'undefined' || typeof URL === 'undefined') return false
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return true
}

/**
 * Safari-safe hidden same-origin iframe PDF print with idempotent onafterprint cleanup
 * and a 60s safety fallback timer.
 */
function printHtmlViaHiddenIframe(html) {
  if (typeof document === 'undefined') return false
  const iframe = document.createElement('iframe')
  iframe.setAttribute('aria-hidden', 'true')
  iframe.style.position = 'fixed'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = '0'
  iframe.style.right = '0'
  iframe.style.bottom = '0'
  document.body.appendChild(iframe)

  const win = iframe.contentWindow
  if (!win) {
    iframe.remove()
    return false
  }

  win.document.open()
  win.document.write(html)
  win.document.close()

  let cleaned = false
  let fallbackTimer = null
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    if (fallbackTimer) window.clearTimeout(fallbackTimer)
    iframe.remove()
  }

  win.onafterprint = cleanup
  fallbackTimer = window.setTimeout(cleanup, 60000)

  window.setTimeout(() => {
    try {
      win.focus()
      win.print()
    } catch {
      cleanup()
    }
  }, 150)

  return true
}

function buildCompiledMarkdown(workshop, stageDraftMap) {
  const lines = [
    `# ${workshop.title}`,
    '',
    `> **Simulated Dossier:** ${WORKSHOP_DISCLAIMER.en}`,
    '',
    `- **Workshop Track:** ${workshop.discipline}`,
    `- **Simulated Venue / Framework:** ${workshop.targetVenue}`,
    `- **Reporting Standard:** ${workshop.reportingStandard}`,
    '',
    '## Simulated Research Dossier Summary',
    '',
    workshop.studySummary,
    '',
    '---',
    '',
  ]

  for (const stage of workshop.stages) {
    const draftId = getWorkshopDraftId(workshop.slug, stage.id)
    const text = (stageDraftMap[draftId] || '').trim()
    lines.push(`## Stage ${stage.step}: ${stage.title}`)
    lines.push('')
    lines.push(text || '_[Not yet drafted]_')
    lines.push('')
  }

  return lines.join('\n')
}

function buildCompiledPrintHtml(workshop, stageDraftMap) {
  const sectionsHtml = workshop.stages
    .map((stage) => {
      const draftId = getWorkshopDraftId(workshop.slug, stage.id)
      const text = (stageDraftMap[draftId] || '').trim()
      const bodyHtml = text
        ? text
            .split(/\n{2,}/)
            .map((para) => `<p>${escapeHtml(para).replace(/\n/g, '<br />')}</p>`)
            .join('')
        : '<p class="empty-stage">[Not yet drafted]</p>'
      return `
        <section class="stage-section">
          <h2>Stage ${stage.step}: ${escapeHtml(stage.title)}</h2>
          ${bodyHtml}
        </section>
      `
    })
    .join('')

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(workshop.shortTitle)} - artico Academic Writing Workshop</title>
  <style>
    @page { margin: 18mm 18mm 20mm; }
    body {
      font-family: 'Newsreader', Georgia, 'Times New Roman', serif;
      color: #1b2d45;
      background: #ffffff;
      line-height: 1.65;
      font-size: 11pt;
      margin: 0;
    }
    header {
      border-bottom: 1.5px solid #1b2d45;
      padding-bottom: 12px;
      margin-bottom: 18px;
    }
    .kicker {
      font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 8.5pt;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #285bcc;
      margin: 0 0 6px;
    }
    h1 {
      font-size: 17pt;
      line-height: 1.25;
      font-weight: 600;
      margin: 0 0 8px;
    }
    .meta {
      font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 9pt;
      color: #4b5e76;
      margin: 0;
    }
    .notice {
      font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 8.5pt;
      border-left: 3px solid #285bcc;
      color: #4b5e76;
      padding: 4px 0 4px 10px;
      margin: 12px 0 18px;
    }
    .stage-section {
      margin-bottom: 18px;
      page-break-inside: avoid;
    }
    h2 {
      font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 11pt;
      font-weight: 700;
      color: #1b2d45;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      margin: 0 0 8px;
    }
    p {
      margin: 0 0 9px;
      text-align: left;
    }
    .empty-stage {
      font-style: italic;
      color: #64748b;
    }
    footer {
      margin-top: 24px;
      padding-top: 8px;
      border-top: 1px solid #e2e8f0;
      font-family: 'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: 8pt;
      color: #64748b;
    }
  </style>
</head>
<body>
  <header>
    <p class="kicker"><span style="text-transform: none">artico</span> Academic &amp; Research Writing - Manuscript Workshop</p>
    <h1>${escapeHtml(workshop.title)}</h1>
    <p class="meta">${escapeHtml(workshop.discipline)} | ${escapeHtml(workshop.reportingStandard)}</p>
  </header>
  <div class="notice"><strong>Simulated Dossier:</strong> ${escapeHtml(WORKSHOP_DISCLAIMER.en)}</div>
  ${sectionsHtml}
  <footer>Compiled locally in browser via artico Academic &amp; Research Writing. Simulated practice dataset; do not cite as published research.</footer>
</body>
</html>`
}

function GroupedCiChart({ chartData }) {
  const titleId = useId()
  const panelOrigins = [52, 374]
  const panelWidth = 240
  const yTop = 44
  const yBottom = 198
  const plotH = yBottom - yTop

  return (
    <svg viewBox="0 0 640 232" role="img" aria-labelledby={titleId} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <title id={titleId}>{chartData.title}</title>
      {chartData.panels.map((panel, pIdx) => {
        const x0 = panelOrigins[pIdx] ?? 52
        const range = panel.max - panel.min || 1
        const yMap = (val) => {
          const clamped = Math.max(panel.min, Math.min(panel.max, val))
          return yBottom - ((clamped - panel.min) / range) * plotH
        }
        const pointCenters = [x0 + 62, x0 + 178]

        return (
          <g key={panel.id}>
            <text
              x={x0 + panelWidth / 2}
              y={22}
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1b2d45"
            >
              {panel.label}
            </text>

            {panel.ticks.map((tick) => {
              const ty = yMap(tick)
              return (
                <g key={tick}>
                  <line
                    x1={x0}
                    x2={x0 + panelWidth}
                    y1={ty}
                    y2={ty}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x0 - 7}
                    y={ty + 3.5}
                    textAnchor="end"
                    fontSize="10"
                    fill="#64748b"
                  >
                    {tick}
                  </text>
                </g>
              )
            })}

            <line x1={x0} x2={x0} y1={yTop} y2={yBottom} stroke="#94a3b8" strokeWidth="1.2" />
            <line x1={x0} x2={x0 + panelWidth} y1={yBottom} y2={yBottom} stroke="#94a3b8" strokeWidth="1.2" />

            {panel.bars.map((bar, bIdx) => {
              const cx = pointCenters[bIdx] ?? x0 + 62
              const pointY = yMap(bar.value)
              const ciHighY = yMap(bar.ciHigh)
              const ciLowY = yMap(bar.ciLow)
              const isPrimary = bar.tone === 'primary'
              const fill = isPrimary ? '#0072b2' : '#4b5e76'
              const whiskerStroke = isPrimary ? '#285bcc' : '#4b5e76'
              const formatted = Number.isFinite(bar.value) ? bar.value.toFixed(1) : String(bar.value)
              const valueLabel = panel.unit === '%' ? `${formatted}%` : formatted

              return (
                <g key={bar.label}>
                  <line
                    x1={cx}
                    x2={cx}
                    y1={ciHighY}
                    y2={ciLowY}
                    stroke={whiskerStroke}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1={cx - 9}
                    x2={cx + 9}
                    y1={ciHighY}
                    y2={ciHighY}
                    stroke={whiskerStroke}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1={cx - 9}
                    x2={cx + 9}
                    y1={ciLowY}
                    y2={ciLowY}
                    stroke={whiskerStroke}
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle
                    cx={cx}
                    cy={pointY}
                    r="6.5"
                    fill={fill}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={cx}
                    y={Math.max(yTop - 4, ciHighY - 9)}
                    textAnchor="middle"
                    fontSize="10.8"
                    fontWeight="700"
                    fill="#1b2d45"
                  >
                    {valueLabel}
                  </text>
                  <text
                    x={cx}
                    y={yBottom + 18}
                    textAnchor="middle"
                    fontSize="10.2"
                    fontWeight="600"
                    fill="#4b5e76"
                  >
                    {bar.label}
                  </text>
                </g>
              )
            })}
          </g>
        )
      })}
    </svg>
  )
}

function LatencyScatterChart({ chartData }) {
  const titleId = useId()
  const xLeft = 66
  const xRight = 602
  const yTop = 42
  const yBottom = 232
  const plotW = xRight - xLeft
  const plotH = yBottom - yTop
  const xTicks = [4, 6, 8, 10, 12, 14, 16]
  const yTicks = [2.2, 2.5, 2.8, 3.1, 3.4]

  const xMap = (val) => xLeft + ((val - chartData.xMin) / (chartData.xMax - chartData.xMin)) * plotW
  const yMap = (val) => yBottom - ((val - chartData.yMin) / (chartData.yMax - chartData.yMin)) * plotH
  const budgetPx = xMap(chartData.budgetX)

  const toneColor = (tone) => {
    if (tone === 'primary') return '#0072b2'
    if (tone === 'secondary') return '#009e73'
    return '#4b5e76'
  }

  return (
    <svg viewBox="0 0 640 306" role="img" aria-labelledby={titleId} style={{ width: '100%', height: 'auto', display: 'block' }}>
      <title id={titleId}>{chartData.title}</title>

      <rect
        x={xLeft}
        y={yTop}
        width={Math.max(0, budgetPx - xLeft)}
        height={plotH}
        fill="#009e73"
        fillOpacity="0.06"
      />

      {yTicks.map((t) => {
        const py = yMap(t)
        return (
          <g key={t}>
            <line x1={xLeft} x2={xRight} y1={py} y2={py} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3 3" />
            <text x={xLeft - 9} y={py + 3.5} textAnchor="end" fontSize="10" fill="#64748b">
              {t.toFixed(1)}
            </text>
          </g>
        )
      })}

      {xTicks.map((t) => {
        const px = xMap(t)
        return (
          <g key={t}>
            <line x1={px} x2={px} y1={yTop} y2={yBottom} stroke="#eef2f7" strokeWidth="1" />
            <text x={px} y={yBottom + 16} textAnchor="middle" fontSize="10" fill="#64748b">
              {t} ms
            </text>
          </g>
        )
      })}

      <line x1={xLeft} x2={xLeft} y1={yTop} y2={yBottom} stroke="#94a3b8" strokeWidth="1.2" />
      <line x1={xLeft} x2={xRight} y1={yBottom} y2={yBottom} stroke="#94a3b8" strokeWidth="1.2" />

      <line
        x1={budgetPx}
        x2={budgetPx}
        y1={yTop}
        y2={yBottom}
        stroke="#009e73"
        strokeWidth="1.8"
        strokeDasharray="5 4"
      />
      <text x={budgetPx + 6} y={yBottom - 8} fontSize="10" fontWeight="700" fill="#0f766e">
        10 ms real-time budget
      </text>

      <text x={(xLeft + xRight) / 2} y={266} textAnchor="middle" fontSize="10.8" fontWeight="600" fill="#4b5e76">
        {chartData.xLabel}
      </text>
      <text
        x={18}
        y={(yTop + yBottom) / 2}
        textAnchor="middle"
        fontSize="10.8"
        fontWeight="600"
        fill="#4b5e76"
        transform={`rotate(-90 18 ${(yTop + yBottom) / 2})`}
      >
        {chartData.yLabel}
      </text>

      {chartData.points.map((pt) => {
        const px = xMap(pt.latency)
        const pyLow = yMap(pt.pesqLow)
        const pyHeavy = yMap(pt.pesqHeavy)
        const color = toneColor(pt.tone)
        const isProposed = pt.tone === 'primary'
        const nearBudget = Math.abs(px - budgetPx) < 44
        const labelX = nearBudget ? px - 12 : px + 11
        const labelAnchor = nearBudget ? 'end' : 'start'

        return (
          <g key={pt.id}>
            <line
              x1={px}
              x2={px}
              y1={pyLow}
              y2={pyHeavy}
              stroke={isProposed ? '#d55e00' : color}
              strokeWidth={isProposed ? '2.2' : '1.5'}
              strokeDasharray="3 3"
            />
            <circle cx={px} cy={pyLow} r="6.5" fill={color} stroke="#ffffff" strokeWidth="1.5" />
            <rect
              x={px - 5.5}
              y={pyHeavy - 5.5}
              width="11"
              height="11"
              fill="#ffffff"
              stroke={isProposed ? '#d55e00' : color}
              strokeWidth="2.2"
            />
            {nearBudget ? (
              <text x={px - 12} y={pyLow - 24} textAnchor="end" fontSize="10.2" fontWeight="700" fill="#1b2d45">
                <tspan x={px - 12} dy="0">{pt.label}</tspan>
                <tspan x={px - 12} dy="12" fontSize="9.6" fontWeight="600" fill="#64748b">({pt.latency} ms)</tspan>
              </text>
            ) : (
              <text x={px} y={pyLow - 13} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="#1b2d45">
                {pt.label} ({pt.latency} ms)
              </text>
            )}
            <text x={labelX} y={pyLow + 3.5} textAnchor={labelAnchor} fontSize="10" fontWeight="600" fill={color}>
              {pt.pesqLow.toFixed(2)}
            </text>
            <text x={labelX} y={pyHeavy + 3.5} textAnchor={labelAnchor} fontSize="10" fontWeight="600" fill={isProposed ? '#b91c1c' : '#64748b'}>
              {pt.pesqHeavy.toFixed(2)}
            </text>
            {isProposed && (
              <text x={labelX} y={(pyLow + pyHeavy) / 2 + 4} textAnchor={labelAnchor} fontSize="9.8" fontWeight="700" fill="#b91c1c">
                -0.41 PESQ vs. FP16
              </text>
            )}
          </g>
        )
      })}

      <g transform="translate(68, 286)">
        <circle cx="6" cy="0" r="5" fill="#0072b2" />
        <text x="16" y="3.5" fontSize="10" fill="#4b5e76">Low/Mod Reverb (RT60 ≤ 0.4s)</text>

        <rect x="202" y="-5" width="10" height="10" fill="#ffffff" stroke="#d55e00" strokeWidth="2" />
        <text x="218" y="3.5" fontSize="10" fill="#4b5e76">Heavy Reverb (RT60 ≥ 0.8s)</text>

        <line x1="398" x2="418" y1="0" y2="0" stroke="#009e73" strokeWidth="2" strokeDasharray="4 3" />
        <text x="424" y="3.5" fontSize="10" fill="#4b5e76">Real-Time Ceiling (10 ms)</text>
      </g>
    </svg>
  )
}

function WorkshopChart({ chartData }) {
  if (!chartData) return null
  const panelAnnotations =
    chartData.kind !== 'latency-scatter' && Array.isArray(chartData.panels)
      ? chartData.panels.filter((panel) => panel.annotation)
      : []

  return (
    <figure style={{ margin: 0 }}>
      <p className="aw2-kicker" style={{ marginBottom: '0.2rem' }}>{chartData.title}</p>
      <p className="aw2-muted" style={{ margin: '0 0 0.7rem', fontSize: '0.84rem' }}>{chartData.subtitle}</p>
      {chartData.kind === 'latency-scatter' ? (
        <LatencyScatterChart chartData={chartData} />
      ) : (
        <GroupedCiChart chartData={chartData} />
      )}
      {panelAnnotations.length > 0 && (
        <div className="aw2-grid-2" style={{ marginTop: '0.65rem', gap: '0.65rem' }}>
          {panelAnnotations.map((panel) => (
            <div key={panel.id} className="aw2-callout aw2-callout-blue">
              <span className="aw2-callout-title" style={{ marginBottom: '0.1rem' }}>
                {panel.label}
              </span>
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--aw2-ink)' }}>
                {panel.annotation}
              </span>
            </div>
          ))}
        </div>
      )}
      <figcaption className="aw2-svg-caption">{chartData.caption}</figcaption>
    </figure>
  )
}

function DiagnosticBulletList({ title, items }) {
  if (!Array.isArray(items) || items.length === 0) return null
  const formatted = items.map(formatDiagnosticItem).filter(Boolean)
  if (formatted.length === 0) return null
  return (
    <div>
      <strong style={{ fontSize: '0.78rem', color: 'var(--aw2-ink)', display: 'block', marginBottom: '0.2rem' }}>
        {title} ({formatted.length})
      </strong>
      <ul className="aw2-metrics-list">
        {formatted.slice(0, 10).map((label, idx) => (
          <li key={`${title}-${idx}`}>{label}</li>
        ))}
      </ul>
    </div>
  )
}

export default function AcademicWorkshopStudio({
  initialCase = '',
  initialStage = null,
  learning = null,
  update = null,
  onSelectWorkshop = null,
}) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const studioTopRef = useRef(null)
  const editorId = useId()
  const switcherId = useId()
  const isFirstPropSyncRef = useRef(true)

  const normalizedInitialCase = typeof initialCase === 'string' ? initialCase.trim().toLowerCase() : ''
  const normalizedInitialStage = normalizeStageNumber(initialStage)

  const [selection, setSelection] = useState(() => {
    const query = parseWorkshopQuery()
    const targetSlug = normalizedInitialCase || query.caseSlug
    const ws = getWorkshopBySlug(targetSlug)
    const desiredStep = normalizedInitialStage ?? query.stageNum
    const stageObj = ws.stages.find((s) => s.step === desiredStep) || ws.stages[0]
    return { slug: ws.slug, stageId: stageObj.id }
  })
  const activeSlug = selection.slug
  const activeStageId = selection.stageId

  const [draftsByKey, setDraftsByKey] = useState(() => {
    const storage = getSafeStorage()
    const initialMap = {}
    for (const ws of WORKSHOPS) {
      for (const st of ws.stages) {
        const draftId = getWorkshopDraftId(ws.slug, st.id)
        initialMap[draftId] = readAcademicDraft(storage, draftId)
      }
    }
    return initialMap
  })
  const [storageOk, setStorageOk] = useState(true)
  const [criteriaChecks, setCriteriaChecks] = useState({})
  const [localReviewed, setLocalReviewed] = useState({})
  const [showModel, setShowModel] = useState(false)
  const [showDetailsDiag, setShowDetailsDiag] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [exportStatus, setExportStatus] = useState('')
  const [openHints, setOpenHints] = useState({})

  useEffect(() => {
    if (isFirstPropSyncRef.current) {
      isFirstPropSyncRef.current = false
      return
    }
    if (!normalizedInitialCase && !normalizedInitialStage) return
    setSelection((prev) => {
      const nextWs = getWorkshopBySlug(normalizedInitialCase || prev.slug)
      const slugChanged = Boolean(normalizedInitialCase) && nextWs.slug !== prev.slug
      let nextStageId = prev.stageId
      if (slugChanged) {
        const targetStage = normalizedInitialStage
          ? nextWs.stages.find((s) => s.step === normalizedInitialStage) || nextWs.stages[0]
          : nextWs.stages[0]
        nextStageId = targetStage.id
      } else if (normalizedInitialStage) {
        const targetStage = nextWs.stages.find((s) => s.step === normalizedInitialStage)
        if (targetStage) {
          nextStageId = targetStage.id
        }
      }
      if (nextWs.slug === prev.slug && nextStageId === prev.stageId) {
        return prev
      }
      return { slug: nextWs.slug, stageId: nextStageId }
    })
    setShowModel(false)
    setShowDetailsDiag(false)
    setOpenHints({})
    setConfirmClear(false)
    setExportStatus('')
  }, [normalizedInitialCase, normalizedInitialStage])

  const workshop = useMemo(() => getWorkshopBySlug(activeSlug), [activeSlug])
  const stageIndex = useMemo(() => {
    const idx = workshop.stages.findIndex((s) => s.id === activeStageId)
    return idx >= 0 ? idx : 0
  }, [workshop, activeStageId])
  const stage = workshop.stages[stageIndex]
  const currentDraftId = getWorkshopDraftId(workshop.slug, stage.id)
  const currentDraft = draftsByKey[currentDraftId] || ''
  const responses = learning?.responses || {}

  const isStageReviewed = useCallback(
    (wsSlug, stId) => {
      const respKey = `application-academic-workshop-${wsSlug}-${stId}`
      return responses[respKey] === '1' || localReviewed[respKey] === true
    },
    [responses, localReviewed],
  )

  const wordCountByDraftId = useMemo(() => {
    const counts = {}
    for (const [draftId, raw] of Object.entries(draftsByKey)) {
      const trimmed = (raw || '').trim()
      if (!trimmed) {
        counts[draftId] = 0
      } else {
        try {
          counts[draftId] = analyzeAcademicDraft(trimmed).words
        } catch {
          counts[draftId] = 0
        }
      }
    }
    return counts
  }, [draftsByKey])

  const getWorkshopProgress = useCallback(
    (ws) => {
      let drafted = 0
      let reviewed = 0
      let totalWords = 0
      for (const st of ws.stages) {
        const dId = getWorkshopDraftId(ws.slug, st.id)
        const text = (draftsByKey[dId] || '').trim()
        if (text) {
          drafted += 1
          totalWords += wordCountByDraftId[dId] ?? 0
        }
        if (isStageReviewed(ws.slug, st.id)) reviewed += 1
      }
      return { drafted, reviewed, total: ws.stages.length, totalWords }
    },
    [draftsByKey, wordCountByDraftId, isStageReviewed],
  )

  const activeProgress = useMemo(() => getWorkshopProgress(workshop), [getWorkshopProgress, workshop])

  const diagnostics = useMemo(() => {
    try {
      return analyzeAcademicDraft(currentDraft)
    } catch {
      return {
        words: 0,
        sentences: 0,
        avgSentenceLength: 0,
        longSentences: [],
        nominalizationHits: [],
        clutterHits: [],
        aiExcessHits: [],
        absoluteHits: [],
        passiveHits: [],
        hedgeHits: [],
        summaryHints: [],
      }
    }
  }, [currentDraft])

  const currentCriteria = criteriaChecks[currentDraftId] || stage.criteria.map(() => false)
  const checkedCount = currentCriteria.filter(Boolean).length
  const currentReviewed = isStageReviewed(workshop.slug, stage.id)

  const scrollStudioIntoView = () => {
    if (studioTopRef.current && typeof studioTopRef.current.scrollIntoView === 'function') {
      studioTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectWorkshop = (slug) => {
    const nextWs = getWorkshopBySlug(slug)
    const firstStage = nextWs.stages[0]
    setSelection({ slug: nextWs.slug, stageId: firstStage.id })
    setShowModel(false)
    setShowDetailsDiag(false)
    setOpenHints({})
    setConfirmClear(false)
    setExportStatus('')
    onSelectWorkshop?.(nextWs.slug, firstStage.step)
  }

  const handleSelectStage = (st) => {
    setSelection({ slug: workshop.slug, stageId: st.id })
    setShowModel(false)
    setShowDetailsDiag(false)
    setOpenHints({})
    setConfirmClear(false)
    setExportStatus('')
    onSelectWorkshop?.(workshop.slug, st.step)
    scrollStudioIntoView()
  }

  const handleDraftChange = (nextValue) => {
    const clipped = String(nextValue ?? '').slice(0, MAX_DRAFT_LENGTH)
    setDraftsByKey((prev) => ({ ...prev, [currentDraftId]: clipped }))
    const storage = getSafeStorage()
    const saved = saveAcademicDraft(storage, currentDraftId, clipped)
    setStorageOk(saved)
    if (confirmClear) setConfirmClear(false)
    if (exportStatus) setExportStatus('')
  }

  const handleClearStage = () => {
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    handleDraftChange('')
    setConfirmClear(false)
  }

  const handleToggleCriterion = (index) => {
    setCriteriaChecks((prev) => {
      const existing = prev[currentDraftId] || stage.criteria.map(() => false)
      const next = existing.map((val, idx) => (idx === index ? !val : val))
      return { ...prev, [currentDraftId]: next }
    })
  }

  const handleToggleReviewed = () => {
    const respKey = `application-academic-workshop-${workshop.slug}-${stage.id}`
    const nextValue = !currentReviewed
    setLocalReviewed((prev) => ({ ...prev, [respKey]: nextValue }))
    if (typeof update === 'function') {
      update((prev) => ({
        ...prev,
        responses: {
          ...(prev?.responses || {}),
          [respKey]: nextValue ? '1' : '',
        },
      }))
    }
  }

  const handleDownloadMarkdown = () => {
    const md = buildCompiledMarkdown(workshop, draftsByKey)
    const ok = triggerMarkdownDownload(`artico-academic-${workshop.slug}.md`, md)
    setExportStatus(
      ok
        ? isJa
          ? `統合ファイル (artico-academic-${workshop.slug}.md) をダウンロードしました。`
          : `Downloaded compiled manuscript: artico-academic-${workshop.slug}.md`
        : isJa
          ? '書き出しに失敗しました。テキストをコピーしてください。'
          : 'Browser download unavailable; please copy your text directly.',
    )
  }

  const handlePrintPdf = () => {
    const html = buildCompiledPrintHtml(workshop, draftsByKey)
    const ok = printHtmlViaHiddenIframe(html)
    setExportStatus(
      ok
        ? isJa
          ? '印刷 / PDF保存ダイアログを開きました。'
          : 'Opened print / Save as PDF dialog.'
        : isJa
          ? '印刷プレビューを開けませんでした。Markdown書き出しをご利用ください。'
          : 'Print preview unavailable; use Markdown export instead.',
    )
  }

  const clutterTotal = sumDiagnosticHits(diagnostics.clutterHits)
  const nomTotal = sumDiagnosticHits(diagnostics.nominalizationHits)
  const aiTotal = sumDiagnosticHits(diagnostics.aiExcessHits)
  const absTotal = sumDiagnosticHits(diagnostics.absoluteHits)
  const passiveTotal = sumDiagnosticHits(diagnostics.passiveHits)
  const hedgeTotal = sumDiagnosticHits(diagnostics.hedgeHits)

  const totalMechanicalFlags =
    clutterTotal +
    nomTotal +
    aiTotal +
    absTotal +
    (diagnostics.longSentences?.length || 0)

  const hasReviewerComments = Array.isArray(workshop.reviewerComments) && workshop.reviewerComments.length > 0
  const isRebuttalStage = stage.id === 's8' && hasReviewerComments

  return (
    <div className="aw2-page aw2-wide aw2-stack" style={{ gap: '1.25rem' }}>
      {/* Compact Above-the-Fold Workshop & Stage Bar */}
      <header ref={studioTopRef} className="aw2-workshop-bar" aria-label={isJa ? 'ワークショップとステージ選択' : 'Workshop and stage controls'}>
        <div className="aw2-workshop-bar-top">
          <div className="aw2-workshop-picker">
            <label htmlFor={switcherId} style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--aw2-accent)' }}>
              {isJa ? 'ワークショップ' : 'Workshop'}
            </label>
            <select
              id={switcherId}
              className="aw2-select"
              value={workshop.slug}
              onChange={(e) => handleSelectWorkshop(e.target.value)}
            >
              <optgroup label={isJa ? '8段階フル論文トラック (3分野)' : '8-Stage Full Manuscripts'}>
                {MANUSCRIPT_WORKSHOPS.map((ws) => {
                  const prog = getWorkshopProgress(ws)
                  return (
                    <option key={ws.slug} value={ws.slug}>
                      {isJa ? ws.jaShortTitle : ws.shortTitle} ({prog.drafted}/{prog.total})
                    </option>
                  )
                })}
              </optgroup>
              <optgroup label={isJa ? '4段階専門ジャンルトラック (3種)' : '4-Stage Genre Studios'}>
                {GENRE_WORKSHOPS.map((ws) => {
                  const prog = getWorkshopProgress(ws)
                  return (
                    <option key={ws.slug} value={ws.slug}>
                      {isJa ? ws.jaShortTitle : ws.shortTitle} ({prog.drafted}/{prog.total})
                    </option>
                  )
                })}
              </optgroup>
            </select>

            <span className="aw2-badge aw2-badge-blue">
              {isJa ? '模擬研究データ (Simulated)' : 'Simulated Dossier'}
            </span>

            <span className="aw2-meta-line">
              {activeProgress.drafted}/{activeProgress.total} {isJa ? '下書済' : 'drafted'}
              {activeProgress.totalWords > 0 ? ` · ${activeProgress.totalWords} ${isJa ? '語' : 'words'}` : ''}
            </span>
          </div>

          <div className="aw2-flex-row" style={{ gap: '0.45rem' }}>
            <button
              type="button"
              className="aw2-btn aw2-btn-sm"
              disabled={activeProgress.drafted === 0}
              onClick={handleDownloadMarkdown}
            >
              {isJa ? '統合書き出し (.md)' : 'Export .md'}
            </button>
            <button
              type="button"
              className="aw2-btn aw2-btn-sm"
              disabled={activeProgress.drafted === 0}
              onClick={handlePrintPdf}
            >
              {isJa ? '印刷 / PDF' : 'Print PDF'}
            </button>
          </div>
        </div>

        <nav aria-label={isJa ? '執筆ステージ進行' : 'Stage progression'}>
          <div className="aw2-stepper">
            {workshop.stages.map((st) => {
              const isCurrent = st.id === stage.id
              const dId = getWorkshopDraftId(workshop.slug, st.id)
              const hasDraft = Boolean((draftsByKey[dId] || '').trim())
              const reviewed = isStageReviewed(workshop.slug, st.id)
              return (
                <button
                  key={st.id}
                  type="button"
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`aw2-step-btn ${isCurrent ? 'is-active' : ''}`}
                  onClick={() => handleSelectStage(st)}
                >
                  <span className="aw2-step-num">{reviewed ? '✓' : st.step}</span>
                  <span>{isJa && st.jaTitle ? st.jaTitle : st.title}</span>
                  {hasDraft && !reviewed && (
                    <span
                      className="aw2-step-dot"
                      title={isJa ? '下書きあり' : 'Draft saved'}
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </nav>

        {exportStatus && (
          <p role="status" aria-live="polite" style={{ margin: 0, fontSize: '0.82rem', color: 'var(--aw2-sage)', fontWeight: 600 }}>
            {exportStatus}
          </p>
        )}
      </header>

      {/* Above-the-Fold Split Workspace: Research Dossier + Drafting Bench */}
      <div className="aw2-split">
        {/* LEFT COLUMN: Single-Surface Research Dossier */}
        <aside className="aw2-dossier-sheet" aria-label={isJa ? '模擬研究データ・ブリーフ' : 'Simulated research dossier and stage brief'}>
          <div className="aw2-dossier-zone">
            <div className="aw2-meta-line" style={{ marginBottom: '0.35rem' }}>
              <strong style={{ color: 'var(--aw2-accent)' }}>
                {isJa ? workshop.jaDiscipline : workshop.discipline}
              </strong>
            </div>

            <h1 className="aw2-heading-display" style={{ fontSize: '1.22rem', margin: '0 0 0.45rem' }}>
              {isJa ? workshop.jaTitle : workshop.title}
            </h1>
            {isJa && (
              <p lang="en" style={{ margin: '0 0 0.45rem', fontSize: '0.84rem', color: 'var(--aw2-muted)' }}>
                {workshop.title}
              </p>
            )}

            <p style={{ margin: '0 0 0.65rem', fontSize: '0.9rem', color: 'var(--aw2-ink-soft)', lineHeight: 1.62 }}>
              {normalizeArrows(isJa ? workshop.jaStudySummary : workshop.studySummary)}
            </p>

            <div style={{ fontSize: '0.8rem', color: 'var(--aw2-muted)', display: 'grid', gap: '0.2rem' }}>
              <div><strong>{isJa ? '想定フォーマット:' : 'Venue / Framework:'}</strong> {normalizeArrows(workshop.targetVenue)}</div>
              <div><strong>{isJa ? '準拠基準:' : 'Reporting Standard:'}</strong> {normalizeArrows(workshop.reportingStandard)}</div>
            </div>
          </div>

          {/* Active Stage Source Brief */}
          <div className="aw2-dossier-zone">
            <div className="aw2-callout aw2-callout-blue">
              <span className="aw2-callout-title">
                {stage.sourceBrief.heading} ({isJa ? `ステージ ${stage.step}` : `Stage ${stage.step}`})
              </span>
              <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.15rem', fontSize: '0.88rem', color: 'var(--aw2-ink-soft)', display: 'grid', gap: '0.35rem' }}>
                {stage.sourceBrief.points.map((pt, idx) => (
                  <li key={idx}>{normalizeArrows(pt)}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Peer Reviewer Comments */}
          {hasReviewerComments && (
            <div className="aw2-dossier-zone">
              {isRebuttalStage ? (
                <div className="aw2-stack" style={{ gap: '0.75rem' }}>
                  <p className="aw2-kicker" style={{ marginBottom: 0 }}>
                    {isJa ? 'ステージ8 対応必須: 模擬査読レポート' : 'Stage 8 Action: Simulated Peer Review Critiques'}
                  </p>
                  {workshop.reviewerComments.map((comment, cIdx) => {
                    const hintKey = `hint-${cIdx}`
                    const hintOpen = Boolean(openHints[hintKey])
                    return (
                      <div key={hintKey} className="aw2-callout aw2-callout-rose">
                        <div className="aw2-meta-line" style={{ marginBottom: '0.25rem' }}>
                          <strong style={{ color: 'var(--aw2-rose)' }}>{comment.reviewer}</strong>
                          <span>·</span>
                          <span>{comment.severity}</span>
                        </div>
                        <blockquote style={{ margin: '0 0 0.5rem', fontFamily: 'var(--aw2-serif)', fontSize: '0.96rem', color: 'var(--aw2-ink)' }}>
                          &ldquo;{normalizeArrows(comment.quote)}&rdquo;
                        </blockquote>
                        <button
                          type="button"
                          className="aw2-btn aw2-btn-sm"
                          aria-expanded={hintOpen}
                          onClick={() => setOpenHints((prev) => ({ ...prev, [hintKey]: !prev[hintKey] }))}
                        >
                          {hintOpen
                            ? isJa ? '回答戦略を閉じる' : 'Hide strategy hint'
                            : isJa ? '回答戦略を見る (Noble 2017)' : 'Strategy hint (Noble 2017)'}
                        </button>
                        {hintOpen && (
                          <p style={{ margin: '0.45rem 0 0', fontSize: '0.84rem', color: 'var(--aw2-ink-soft)' }}>
                            {normalizeArrows(comment.editorialHint)}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <details className="aw2-flat-details" style={{ borderTop: 0, paddingTop: 0 }}>
                  <summary>
                    {isJa
                      ? `模擬査読コメント (${workshop.reviewerComments.length}件・ステージ8で使用) を確認する`
                      : `Preview ${workshop.reviewerComments.length} simulated reviewer critiques (used in Stage 8)`}
                  </summary>
                  <div className="aw2-stack" style={{ gap: '0.65rem' }}>
                    {workshop.reviewerComments.map((comment, cIdx) => (
                      <div key={cIdx} className="aw2-callout aw2-callout-neutral">
                        <div className="aw2-meta-line" style={{ marginBottom: '0.18rem' }}>
                          <strong style={{ color: 'var(--aw2-ink)' }}>{comment.reviewer}</strong>
                          <span>·</span>
                          <span>{comment.severity}</span>
                        </div>
                        <p style={{ margin: 0, fontFamily: 'var(--aw2-serif)', fontSize: '0.92rem', color: 'var(--aw2-ink-soft)' }}>
                          &ldquo;{normalizeArrows(comment.quote)}&rdquo;
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
          )}

          {/* Inline SVG Scientific Figure */}
          {workshop.chartData && (
            <div className="aw2-dossier-zone">
              <WorkshopChart chartData={workshop.chartData} />
            </div>
          )}

          {/* Structured Simulated Dataset Table */}
          {workshop.datasetTable && (
            <div className="aw2-dossier-zone">
              <p className="aw2-kicker" style={{ marginBottom: '0.45rem' }}>
                {workshop.datasetTable.caption}
              </p>
              <div className="aw2-table-wrap">
                <table className="aw2-table">
                  <thead>
                    <tr>
                      {workshop.datasetTable.columns.map((col, idx) => (
                        <th key={idx} scope="col">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {workshop.datasetTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) =>
                          cIdx === 0 ? (
                            <th key={cIdx} scope="row" style={{ fontWeight: 600, color: 'var(--aw2-ink)' }}>{normalizeArrows(cell)}</th>
                          ) : (
                            <td key={cIdx}>{normalizeArrows(cell)}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {workshop.datasetTable.footnote && (
                <p className="aw2-muted" style={{ margin: '0.5rem 0 0', fontSize: '0.78rem', lineHeight: 1.5 }}>
                  {normalizeArrows(workshop.datasetTable.footnote)}
                </p>
              )}
            </div>
          )}

          {/* Background Context & Study Limitations */}
          <div className="aw2-dossier-zone">
            <details className="aw2-flat-details" style={{ borderTop: 0, paddingTop: 0 }}>
              <summary>
                {isJa ? '研究背景ノートと明示的な限界・交絡条件' : 'Background Context & Explicit Study Limitations'}
              </summary>
              <div className="aw2-stack" style={{ gap: '0.8rem' }}>
                <div>
                  <span className="aw2-kicker" style={{ marginBottom: '0.25rem' }}>
                    {isJa ? '背景コンテキスト' : 'Background Context'}
                  </span>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.86rem', color: 'var(--aw2-ink-soft)', display: 'grid', gap: '0.3rem' }}>
                    {workshop.backgroundNotes.map((note, idx) => (
                      <li key={idx}>{normalizeArrows(note)}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ borderTop: '1px solid var(--aw2-hairline)', paddingTop: '0.65rem' }}>
                  <span className="aw2-kicker" style={{ color: 'var(--aw2-amber)', marginBottom: '0.25rem' }}>
                    {isJa ? '明示的な限界・交絡要因' : 'Study Limitations & Confounders'}
                  </span>
                  <ul style={{ margin: 0, paddingLeft: '1.15rem', fontSize: '0.86rem', color: 'var(--aw2-ink-soft)', display: 'grid', gap: '0.3rem' }}>
                    {workshop.limitations.map((lim, idx) => (
                      <li key={idx}>{normalizeArrows(lim)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          </div>
        </aside>

        {/* RIGHT COLUMN: Single-Surface Drafting Bench */}
        <section className="aw2-lab" aria-label={isJa ? 'ドラフティング・ベンチ' : 'Stage drafting bench'}>
          <div className="aw2-lab-head">
            <div>
              <div className="aw2-meta-line" style={{ marginBottom: '0.2rem' }}>
                <strong style={{ color: 'var(--aw2-accent)' }}>
                  {isJa ? `ステージ ${stage.step} / ${workshop.stages.length}` : `Stage ${stage.step} of ${workshop.stages.length}`}
                </strong>
                <span>·</span>
                <span>{stage.targetWords}</span>
                {currentReviewed && (
                  <>
                    <span>·</span>
                    <span style={{ color: 'var(--aw2-sage)', fontWeight: 650 }}>
                      ✓ {isJa ? '自己確認済' : 'Reviewed'}
                    </span>
                  </>
                )}
              </div>
              <h3>{isJa && stage.jaTitle ? stage.jaTitle : stage.title}</h3>
              {isJa && stage.jaTitle && (
                <p lang="en" style={{ margin: '0.15rem 0 0', fontSize: '0.81rem', color: 'var(--aw2-muted)' }}>
                  {stage.title}
                </p>
              )}
            </div>
          </div>

          <div className="aw2-lab-body">
            {/* Stage Objective & Writing Prompt */}
            <div className="aw2-lab-panel">
              <p style={{ margin: '0 0 0.45rem', fontSize: '0.86rem', color: 'var(--aw2-muted)' }}>
                <strong>{isJa ? '目的:' : 'Goal:'}</strong> {normalizeArrows(stage.goal)}
              </p>
              <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--aw2-ink)', whiteSpace: 'pre-line', lineHeight: 1.65 }}>
                {normalizeArrows(stage.prompt)}
              </p>
              {isJa && stage.jaPrompt && (
                <p className="aw2-ja" lang="ja" style={{ margin: '0.55rem 0 0', paddingTop: '0.5rem', borderTop: '1px solid var(--aw2-hairline)' }}>
                  {normalizeArrows(stage.jaPrompt)}
                </p>
              )}
            </div>

            {/* Autosaving Textarea + Clean 1-Line Live Metrics Bar */}
            <div className="aw2-lab-panel">
              <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                <label htmlFor={editorId} style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--aw2-ink)' }}>
                  {isJa ? 'ステージ草稿' : 'Stage Draft'}
                </label>
                <span className="aw2-muted" style={{ fontSize: '0.79rem' }} role="status">
                  {storageOk
                    ? isJa ? '自動保存済' : 'Saved locally'
                    : isJa ? '保存制限あり · 書き出してください' : 'Export before leaving'}
                </span>
              </div>

              <textarea
                id={editorId}
                className="aw2-textarea"
                rows={12}
                maxLength={MAX_DRAFT_LENGTH}
                value={currentDraft}
                onChange={(e) => handleDraftChange(e.target.value)}
                placeholder={
                  isJa
                    ? '左の模擬データ・査読コメントを参照し、正確な数値と限界条件を明示して自分の言葉で執筆してください...'
                    : 'Draft using exact values and explicit scope bounds from the simulated research dossier on the left...'
                }
              />

              {/* Clean Text Metrics Bar + Expandable Bullet Breakdown (Zero Rainbow Badges) */}
              <div style={{ marginTop: '0.5rem', border: '1px solid var(--aw2-border)', borderRadius: '9px', background: 'var(--aw2-warm)', overflow: 'hidden' }}>
                <div className="aw2-metrics-bar" style={{ border: 0, borderRadius: 0 }}>
                  <div className="aw2-metrics-stats">
                    <span><strong>{diagnostics.words ?? 0}</strong> {isJa ? '語' : 'words'}</span>
                    <span>·</span>
                    <span>
                      <strong>{diagnostics.sentences ?? 0}</strong> {isJa ? '文' : 'sentences'}
                      {(diagnostics.sentences || 0) > 0 ? ` (${Number(diagnostics.avgSentenceLength || 0).toFixed(1)}w avg)` : ''}
                    </span>
                    <span>·</span>
                    <span><strong>{hedgeTotal}</strong> {isJa ? 'ヘッジ' : 'hedges'}</span>
                    <span>·</span>
                    <span><strong>{passiveTotal}</strong> {isJa ? '受動態' : 'passives'}</span>
                    <span>·</span>
                    <span style={{ color: totalMechanicalFlags > 0 ? 'var(--aw2-amber)' : 'var(--aw2-muted)' }}>
                      <strong>{totalMechanicalFlags}</strong> {isJa ? '確認ポイント' : 'flags'}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    aria-expanded={showDetailsDiag}
                    onClick={() => setShowDetailsDiag((prev) => !prev)}
                  >
                    {showDetailsDiag
                      ? isJa ? '詳細を閉じる' : 'Hide check'
                      : isJa ? `文体チェック (${totalMechanicalFlags})` : `Surface check (${totalMechanicalFlags})`}
                  </button>
                </div>

                {showDetailsDiag && (
                  <div className="aw2-metrics-drawer" style={{ background: 'var(--aw2-paper)' }}>
                    {!currentDraft.trim() ? (
                      <p style={{ margin: 0, color: 'var(--aw2-muted)' }}>
                        {isJa
                          ? '草稿を入力すると、冗長表現・動詞の名詞化・AI過剰語彙・断定語・35語以上の長文を検出します。'
                          : 'Draft above to inspect clutter phrases, buried verbs, LLM-excess terms, overclaiming absolutes, and 35+ word sentences.'}
                      </p>
                    ) : (
                      <>
                        <DiagnosticBulletList
                          title={isJa ? 'AI過剰語彙マーカー (Kobak 2025)' : 'LLM-Excess Vocabulary (Kobak 2025)'}
                          items={diagnostics.aiExcessHits}
                        />
                        <DiagnosticBulletList
                          title={isJa ? '強い断定・過剰主張' : 'Overclaiming Absolutes'}
                          items={diagnostics.absoluteHits}
                        />
                        <DiagnosticBulletList
                          title={isJa ? '冗長表現' : 'Wordy Clutter'}
                          items={diagnostics.clutterHits}
                        />
                        <DiagnosticBulletList
                          title={isJa ? '動詞の名詞化' : 'Buried-Verb Nominalizations'}
                          items={diagnostics.nominalizationHits}
                        />
                        <DiagnosticBulletList
                          title={isJa ? '35語以上の長文' : 'Long Sentences (35+ words)'}
                          items={diagnostics.longSentences}
                        />
                        <DiagnosticBulletList
                          title={isJa ? '受動態・ヘッジ確認' : 'Passives & Hedges'}
                          items={[...(diagnostics.passiveHits || []), ...(diagnostics.hedgeHits || [])]}
                        />
                        {totalMechanicalFlags === 0 && passiveTotal === 0 && hedgeTotal === 0 && (
                          <p style={{ margin: 0, color: 'var(--aw2-sage)' }}>
                            {isJa
                              ? '機械的フラグは検出されませんでした。下のチェックリストで数値と論証を確認してください。'
                              : 'No surface flags detected. Verify numerical accuracy and scope with the checklist below.'}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="aw2-flex-row" style={{ justifyContent: 'flex-end', marginTop: '0.45rem', fontSize: '0.79rem' }}>
                <div className="aw2-flex-row" style={{ gap: '0.4rem' }}>
                  {confirmClear && (
                    <button type="button" className="aw2-btn aw2-btn-sm" onClick={() => setConfirmClear(false)}>
                      {isJa ? 'キャンセル' : 'Cancel'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    disabled={!currentDraft}
                    onClick={handleClearStage}
                    style={confirmClear ? { borderColor: 'var(--aw2-rose)', color: 'var(--aw2-rose)' } : undefined}
                  >
                    {confirmClear
                      ? isJa ? '消去を確定' : 'Confirm Clear'
                      : isJa ? 'ステージを消去' : 'Clear Stage'}
                  </button>
                </div>
              </div>
            </div>

            {/* Self-Review Checklist */}
            <div className="aw2-lab-panel" aria-label={isJa ? '自己確認チェックリスト' : 'Stage self-review checklist'}>
              <div className="aw2-flex-row" style={{ justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                <h4 style={{ margin: 0, fontSize: '0.92rem', color: 'var(--aw2-ink)' }}>
                  {isJa ? '自己点検チェックリスト' : 'Self-Review Checklist'}
                </h4>
                <span className="aw2-meta-line">
                  {checkedCount}/{stage.criteria.length} {isJa ? '確認' : 'checked'}
                </span>
              </div>
              <ul className="aw2-check-list">
                {stage.criteria.map((criterion, idx) => (
                  <li key={idx}>
                    <label className="aw2-check-item" style={{ cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={Boolean(currentCriteria[idx])}
                        onChange={() => handleToggleCriterion(idx)}
                      />
                      <span>{normalizeArrows(criterion)}</span>
                    </label>
                  </li>
                ))}
              </ul>

              <div className="aw2-flex-row" style={{ marginTop: '0.7rem', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  className="aw2-btn aw2-btn-primary"
                  disabled={!currentDraft.trim()}
                  onClick={handleToggleReviewed}
                >
                  {currentReviewed
                    ? isJa ? '✓ ステージ確認済（解除可）' : '✓ Stage Reviewed'
                    : isJa ? 'このステージを確認済みにする' : 'Mark Stage Reviewed'}
                </button>
                {!currentDraft.trim() && (
                  <span className="aw2-muted" style={{ fontSize: '0.8rem' }}>
                    {isJa ? '草稿を入力すると記録できます。' : 'Enter a draft to mark this stage reviewed.'}
                  </span>
                )}
              </div>
            </div>

            {/* Worked Stage Model */}
            <div className="aw2-lab-panel" aria-label={isJa ? 'モデル回答と編集解説' : 'Worked stage model'}>
              <div className="aw2-flex-row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.92rem', color: 'var(--aw2-ink)' }}>
                    {isJa ? '編集リファレンス例と比較する' : 'Worked Stage Exemplar'}
                  </strong>
                  <span className="aw2-muted" style={{ fontSize: '0.81rem' }}>
                    {isJa
                      ? '自分の草稿と突き合わせ、数値整合・主張範囲・論理接続を比較します。'
                      : 'Compare claim scope, numerical precision, and transitions against your draft.'}
                  </span>
                </div>
                <button
                  type="button"
                  className="aw2-btn aw2-btn-sm"
                  aria-expanded={showModel}
                  onClick={() => setShowModel((prev) => !prev)}
                >
                  {showModel
                    ? isJa ? 'モデル例を閉じる' : 'Hide exemplar'
                    : isJa ? 'モデル例を開く' : 'Show exemplar'}
                </button>
              </div>

              {showModel && (
                <div className="aw2-stack" style={{ gap: '0.75rem', marginTop: '0.85rem' }}>
                  <div className="aw2-manuscript-sheet" style={{ padding: '1.15rem 1.3rem' }}>
                    <p className="aw2-manuscript-subhead">{normalizeArrows(stage.workedModel.label)}</p>
                    <p className="aw2-manuscript-prose" style={{ whiteSpace: 'pre-line', fontSize: '0.99rem' }} lang="en">
                      {normalizeArrows(stage.workedModel.text)}
                    </p>
                  </div>
                  <div>
                    <span className="aw2-kicker" style={{ marginBottom: '0.25rem' }}>
                      {isJa ? '編集上の判断ポイント' : 'Why These Choices Work'}
                    </span>
                    <ul className="aw2-metrics-list">
                      {stage.workedModel.editorialNotes.map((note, idx) => (
                        <li key={idx}>{normalizeArrows(note)}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Stage Navigation Footer */}
            <div className="aw2-lab-panel">
              <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
                <button
                  type="button"
                  className="aw2-btn"
                  disabled={stageIndex === 0}
                  onClick={() => stageIndex > 0 && handleSelectStage(workshop.stages[stageIndex - 1])}
                >
                  ← {stageIndex > 0 ? `Stage ${workshop.stages[stageIndex - 1].step}: ${workshop.stages[stageIndex - 1].title}` : isJa ? '最初のステージ' : 'First Stage'}
                </button>
                <button
                  type="button"
                  className="aw2-btn aw2-btn-primary"
                  disabled={stageIndex >= workshop.stages.length - 1}
                  onClick={() => stageIndex < workshop.stages.length - 1 && handleSelectStage(workshop.stages[stageIndex + 1])}
                >
                  {stageIndex < workshop.stages.length - 1
                    ? `Next: Stage ${workshop.stages[stageIndex + 1].step} →`
                    : isJa ? '最終ステージ' : 'Final Stage'}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
