import { useEffect, useId, useMemo, useState } from 'react'
import { useLanguage } from '../Language'
import {
  ACADEMIC_DRAFT_LIMIT,
  downloadAcademicDraft,
  readAcademicDraft,
  saveAcademicDraft,
} from '../academicDrafts'
import { ACADEMIC_LESSONS, ACADEMIC_PARTS, getAcademicPart } from './curriculum/index.js'
import { getVerifiedPaper } from './sourceRegistry.js'
import { getLanguageFunction } from './languageData.js'
import { analyzeAcademicDraft } from './writingDiagnostics.js'
import AcademicLabRenderer from './AcademicLabWidgets.jsx'
import AcademicVideoPlayer from './AcademicVideoPlayer.jsx'

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

export function isLessonCompleted(lesson, responses) {
  if (!lesson || !responses) return false
  if (responses[`application-academic-done-${lesson.id}`] === '1') return true
  if (Array.isArray(lesson.legacyIds)) {
    return lesson.legacyIds.some((legacyId) => responses[`application-academic-done-${legacyId}`] === '1')
  }
  return false
}

function sumHits(hits) {
  if (!Array.isArray(hits)) return 0
  return hits.reduce((acc, item) => acc + (Number.isFinite(item?.count) ? item.count : 1), 0)
}

function normalizeArrows(str) {
  return str
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
}

function renderInlineCode(text) {
  if (typeof text !== 'string') return text
  const cleaned = normalizeArrows(text)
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

function extractSurname(fullName) {
  const parts = String(fullName || '').trim().split(/\s+/).filter(Boolean)
  return parts.length > 0 ? parts[parts.length - 1] : ''
}

function formatShortCitation(paper) {
  const authors = String(paper?.authors || '')
    .split(',')
    .map((a) => a.trim())
    .filter(Boolean)
  const year = paper?.year || ''
  if (authors.length === 0) return year ? `(${year})` : paper?.title || ''
  if (authors.length === 1) return `${extractSurname(authors[0])} (${year})`
  if (authors.length === 2) return `${extractSurname(authors[0])} & ${extractSurname(authors[1])} (${year})`
  return `${extractSurname(authors[0])} et al. (${year})`
}

function AuthenticPaperSpotlight({ paperIds, isJa }) {
  const selectId = useId()
  const papers = useMemo(
    () => (Array.isArray(paperIds) ? paperIds.map((id) => getVerifiedPaper(id)).filter(Boolean) : []),
    [paperIds],
  )
  const [selectedId, setSelectedId] = useState(papers[0]?.id || '')

  useEffect(() => {
    setSelectedId(papers[0]?.id || '')
  }, [papers])

  if (papers.length === 0) return null

  const activePaper = papers.find((p) => p.id === selectedId) || papers[0]
  const firstExcerpt =
    Array.isArray(activePaper.excerpts) && activePaper.excerpts.length > 0
      ? activePaper.excerpts[0]
      : null

  return (
    <section
      className="aw2-stack"
      style={{ gap: '0.85rem' }}
      aria-label={isJa ? '実在オープンアクセス論文の精読例' : 'Authentic Published Exemplar Spotlight'}
    >
      <div className="aw2-flex-row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div>
          <p className="aw2-kicker" style={{ marginBottom: '0.2rem' }}>
            {isJa ? '検証済みオープンアクセス論文 · CC BY 4.0' : 'Published Scholarship · CC BY 4.0'}
          </p>
          <h2 className="aw2-section-heading" style={{ borderBottom: 0, paddingBottom: 0, marginBottom: 0 }}>
            {isJa ? '実在の査読論文にみる修辞設計' : 'Published Paper Spotlight'}
          </h2>
        </div>
        <a href="#/application/academic/sources?tab=papers" className="aw2-btn aw2-btn-sm">
          {isJa ? '全18本の論文一覧 →' : 'All 18 Verified Papers →'}
        </a>
      </div>

      {papers.length > 4 ? (
        <div className="aw2-flex-row" style={{ gap: '0.55rem' }}>
          <label htmlFor={selectId} style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--aw2-ink-soft)' }}>
            {isJa ? '論文を切り替え:' : 'Featured paper:'}
          </label>
          <select
            id={selectId}
            className="aw2-select"
            style={{ width: 'auto', flex: '1 1 260px', maxWidth: '520px', padding: '0.44rem 0.78rem', minHeight: '38px' }}
            value={activePaper.id}
            onChange={(e) => setSelectedId(e.target.value)}
          >
            {papers.map((paper) => (
              <option key={paper.id} value={paper.id}>
                {formatShortCitation(paper)} · {paper.venue}
              </option>
            ))}
          </select>
        </div>
      ) : (
        papers.length > 1 && (
          <div className="aw2-flex-row" role="tablist" aria-label={isJa ? '論文を切り替え' : 'Switch featured paper'}>
            {papers.map((paper) => (
              <button
                key={paper.id}
                type="button"
                role="tab"
                aria-selected={activePaper.id === paper.id}
                className={`aw2-pill${activePaper.id === paper.id ? ' is-active' : ''}`}
                onClick={() => setSelectedId(paper.id)}
              >
                {formatShortCitation(paper)}
              </button>
            ))}
          </div>
        )
      )}

      <article className="aw2-manuscript-sheet">
        <header className="aw2-manuscript-header">
          <div className="aw2-manuscript-meta">
            <span>{activePaper.disciplineLabel}</span>
            <span>·</span>
            <span>{activePaper.authors} ({activePaper.year})</span>
            <span>·</span>
            <strong>{activePaper.venue}</strong>
            <span>·</span>
            <a href={activePaper.licenseUrl} target="_blank" rel="noopener noreferrer">
              {activePaper.license || 'CC BY 4.0'}
            </a>
            <span>·</span>
            <a href={activePaper.url} target="_blank" rel="noopener noreferrer" className="aw2-mono">
              DOI: {activePaper.doi}
            </a>
            {activePaper.pmcid && (
              <>
                <span>·</span>
                <span className="aw2-mono">{activePaper.pmcid}</span>
              </>
            )}
          </div>
          <h3 className="aw2-manuscript-title" style={{ marginBottom: 0 }}>
            {activePaper.title}
          </h3>
        </header>

        {firstExcerpt && (
          <div className="aw2-manuscript-section">
            <p className="aw2-manuscript-subhead">
              {renderInlineCode(firstExcerpt.section)}
              {Array.isArray(firstExcerpt.moveLabels) && firstExcerpt.moveLabels.length > 0
                ? ` · ${normalizeArrows(firstExcerpt.moveLabels.join(' · '))}`
                : ''}
            </p>
            <blockquote className="aw2-manuscript-prose" style={{ margin: 0 }} lang="en">
              &ldquo;{firstExcerpt.text}&rdquo;
            </blockquote>
          </div>
        )}

        <div className="aw2-manuscript-note">
          <p style={{ margin: firstExcerpt?.rhetoricalAnalysis ? '0 0 0.45rem' : 0 }}>
            <strong>{isJa ? '着眼点:' : 'Why this paper matters here:'}</strong>{' '}
            {isJa && activePaper.jaTeachingPurpose ? activePaper.jaTeachingPurpose : activePaper.teachingPurpose}
          </p>
          {firstExcerpt?.rhetoricalAnalysis && (
            <p style={{ margin: 0 }}>
              <strong>{isJa ? '修辞分析:' : 'Rhetorical analysis:'}</strong>{' '}
              {renderInlineCode(firstExcerpt.rhetoricalAnalysis)}
            </p>
          )}
        </div>
      </article>
    </section>
  )
}

function IntegratedLanguageDrawer({ functionIds, isJa }) {
  const functions = useMemo(
    () => (Array.isArray(functionIds) ? functionIds.map((id) => getLanguageFunction(id)).filter(Boolean) : []),
    [functionIds],
  )
  const [activeId, setActiveId] = useState(functions[0]?.id || '')
  const [copiedId, setCopiedId] = useState('')

  useEffect(() => {
    setActiveId(functions[0]?.id || '')
    setCopiedId('')
  }, [functions])

  if (functions.length === 0) return null

  const activeFn = functions.find((fn) => fn.id === activeId) || functions[0]
  const previewFrames = (activeFn.frames || []).slice(0, 6)
  const topTrap = activeFn.traps?.[0] || null

  const handleCopyFrame = async (frameId, text) => {
    try {
      await navigator.clipboard?.writeText(text)
      setCopiedId(frameId)
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === frameId ? '' : prev))
      }, 1800)
    } catch {
      setCopiedId('')
    }
  }

  return (
    <details className="aw2-lang-drawer">
      <summary>
        <span>
          {isJa
            ? `このレッスンで使う学術表現フレーム (${activeFn.jaTitle || activeFn.title})`
            : `Phrasebank Frames for This Lesson: ${activeFn.title}`}
        </span>
        <span className="aw2-meta-line" style={{ fontSize: '0.8rem', color: 'var(--aw2-accent)' }}>
          {isJa ? '開く / 閉じる' : 'Show frames'}
        </span>
      </summary>

      <div className="aw2-lang-drawer-body">
        {functions.length > 1 && (
          <div className="aw2-tabs" role="tablist" aria-label={isJa ? '言語機能を選択' : 'Select language function'} style={{ marginBottom: 0 }}>
            {functions.map((fn) => (
              <button
                key={fn.id}
                type="button"
                role="tab"
                aria-selected={activeFn.id === fn.id}
                className={`aw2-tab${activeFn.id === fn.id ? ' is-active' : ''}`}
                onClick={() => setActiveId(fn.id)}
              >
                {isJa ? fn.jaTitle : fn.title}
              </button>
            ))}
          </div>
        )}

        <div className="aw2-flex-row" style={{ justifyContent: 'space-between', alignItems: 'baseline' }}>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-ink-soft)', maxWidth: '64ch' }}>
            {isJa && activeFn.jaGoal ? activeFn.jaGoal : activeFn.goal}
          </p>
          <a href={`#/application/academic/language?fn=${activeFn.id}`} className="aw2-btn aw2-btn-sm">
            {isJa ? `全${activeFn.frames.length}フレームを見る →` : `All ${activeFn.frames.length} frames →`}
          </a>
        </div>

        <div className="aw2-frame-grid">
          {previewFrames.map((frame) => {
            const isCopied = copiedId === frame.id
            return (
              <div key={frame.id} className="aw2-frame-item">
                <div className="aw2-frame-head">
                  <span className="aw2-stance-label">{frame.stanceLabel}</span>
                  <button
                    type="button"
                    className={`aw2-copy-btn${isCopied ? ' is-copied' : ''}`}
                    onClick={() => handleCopyFrame(frame.id, frame.pattern)}
                  >
                    {isCopied ? (isJa ? 'コピー済 ✓' : 'Copied ✓') : (isJa ? 'コピー' : 'Copy')}
                  </button>
                </div>
                <p className="aw2-frame-pattern" lang="en">{frame.pattern}</p>
                <p className="aw2-frame-example" lang="en">&ldquo;{frame.example}&rdquo;</p>
                <p className="aw2-frame-notes">{renderInlineCode(frame.grammarNote)}</p>
              </div>
            )
          })}
        </div>

        {topTrap && (
          <div className="aw2-callout aw2-callout-rose">
            <strong className="aw2-callout-title">
              {isJa ? `定型化の罠: ${topTrap.label}` : `Common Pitfall: ${topTrap.label}`}
            </strong>
            <div className="aw2-avoid-prefer" style={{ borderTop: 0, paddingTop: 0 }}>
              <div className="aw2-ap-row">
                <span className="aw2-ap-tag aw2-ap-avoid">{isJa ? '避ける' : 'Avoid'}</span>
                <span lang="en">{topTrap.flawed}</span>
              </div>
              <div className="aw2-ap-row">
                <span className="aw2-ap-tag aw2-ap-prefer">{isJa ? '推奨' : 'Prefer'}</span>
                <span lang="en">{topTrap.repair}</span>
              </div>
            </div>
            <p style={{ margin: '0.3rem 0 0', fontSize: '0.83rem', color: 'var(--aw2-muted)' }}>
              {renderInlineCode(topTrap.whyItFails)}
            </p>
          </div>
        )}
      </div>
    </details>
  )
}

function DiagnosticDrill({ diagnostic, isJa }) {
  const [selectedIdx, setSelectedIdx] = useState(null)
  const [showAllRationales, setShowAllRationales] = useState(false)
  const [orderItems, setOrderItems] = useState(() =>
    diagnostic?.kind === 'order' && Array.isArray(diagnostic.items)
      ? diagnostic.items.map((text, origIdx) => ({ text, origIdx }))
      : [],
  )
  const [orderChecked, setOrderChecked] = useState(false)
  const [showTargetOrder, setShowTargetOrder] = useState(false)

  if (!diagnostic) return null

  const validIndices = Array.isArray(diagnostic.validIndices) && diagnostic.validIndices.length > 0
    ? diagnostic.validIndices
    : Number.isInteger(diagnostic.correctIndex)
      ? [diagnostic.correctIndex]
      : []

  const moveItem = (index, delta) => {
    const target = index + delta
    if (target < 0 || target >= orderItems.length) return
    setOrderItems((prev) => {
      const next = [...prev]
      const temp = next[index]
      next[index] = next[target]
      next[target] = temp
      return next
    })
    setOrderChecked(false)
  }

  const resetOrder = () => {
    setOrderItems((diagnostic.items || []).map((text, origIdx) => ({ text, origIdx })))
    setOrderChecked(false)
    setShowTargetOrder(false)
  }

  const isOrderCorrect =
    diagnostic.kind === 'order' &&
    Array.isArray(diagnostic.correctOrder) &&
    orderItems.length === diagnostic.correctOrder.length &&
    orderItems.every((item, idx) => item.origIdx === diagnostic.correctOrder[idx])

  const selectedOption =
    selectedIdx !== null && Array.isArray(diagnostic.options) ? diagnostic.options[selectedIdx] : null
  const selectedIsValid = selectedIdx !== null && validIndices.includes(selectedIdx)

  return (
    <section className="aw2-card aw2-stack" style={{ gap: '1rem' }} aria-label={isJa ? 'パートA: 分析診断ドリル' : 'Part A: Analytical Diagnostic Drill'}>
      <div>
        <p className="aw2-kicker">
          {isJa ? 'パートA · 分析チェック' : 'Part A · Analytical Check'}
        </p>
        <h2 className="aw2-heading-display" style={{ margin: '0 0 0.45rem', fontSize: '1.22rem' }}>
          {renderInlineCode(diagnostic.title)}
        </h2>
        <p className="aw2-prose" style={{ marginBottom: isJa && diagnostic.jaPrompt ? '0.45rem' : 0 }}>
          {renderInlineCode(diagnostic.prompt)}
        </p>
        {isJa && diagnostic.jaPrompt && (
          <p lang="ja" className="aw2-ja" style={{ margin: 0 }}>
            {renderInlineCode(diagnostic.jaPrompt)}
          </p>
        )}
      </div>

      {diagnostic.kind === 'spot-flaw' && diagnostic.passage && (
        <div className="aw2-manuscript-sheet" aria-label={isJa ? '診断対象の文章' : 'Passage under review'}>
          <p className="aw2-manuscript-subhead">
            {isJa ? '診断対象パッセージ' : 'Passage Under Audit'}
          </p>
          <p className="aw2-manuscript-prose" lang="en">
            {renderInlineCode(diagnostic.passage)}
          </p>
        </div>
      )}

      {(diagnostic.kind === 'choice' || diagnostic.kind === 'spot-flaw') && Array.isArray(diagnostic.options) && (
        <div className="aw2-stack" style={{ gap: '0.65rem' }}>
          <div className="aw2-stack" style={{ gap: '0.5rem' }} role="group" aria-label={diagnostic.title}>
            {diagnostic.options.map((opt, idx) => {
              const isPicked = selectedIdx === idx
              const isValid = validIndices.includes(idx)
              let stateClass = ''
              if (selectedIdx !== null) {
                if (isPicked && isValid) stateClass = ' is-correct'
                else if (isPicked && !isValid) stateClass = ' is-wrong'
                else if (showAllRationales && isValid) stateClass = ' is-correct'
              }

              return (
                <button
                  key={idx}
                  type="button"
                  aria-pressed={isPicked}
                  className={`aw2-option-btn${stateClass}`}
                  onClick={() => setSelectedIdx(idx)}
                >
                  <span className="aw2-fn-num" aria-hidden="true">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span style={{ flex: 1 }}>
                    <span lang="en">{renderInlineCode(opt.label)}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {selectedOption && (
            <div
              className={`aw2-callout ${selectedIsValid ? 'aw2-callout-sage' : 'aw2-callout-rose'}`}
              role="status"
            >
              <strong className="aw2-callout-title">
                {selectedIsValid
                  ? (isJa ? '的確な判断です' : 'Sound Judgment')
                  : (isJa ? '再検討のポイント' : 'Re-examine This Option')}
                {selectedOption.flawType ? ` · ${selectedOption.flawType}` : ''}
                {validIndices.length > 1
                  ? ` · ${isJa ? `妥当解 ${validIndices.length}件` : `${validIndices.length} valid options`}`
                  : ''}
              </strong>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-ink)' }}>
                {renderInlineCode(selectedOption.rationale)}
              </p>
              <div style={{ marginTop: '0.55rem' }}>
                <button
                  type="button"
                  className="aw2-btn aw2-btn-sm"
                  onClick={() => setShowAllRationales((prev) => !prev)}
                >
                  {showAllRationales
                    ? (isJa ? '全選択肢の解説を閉じる' : 'Hide all rationales')
                    : (isJa ? '全選択肢の解説を比較する' : 'Compare all rationales')}
                </button>
              </div>
            </div>
          )}

          {showAllRationales && selectedIdx !== null && (
            <div className="aw2-stack" style={{ gap: '0.55rem', paddingTop: '0.55rem', borderTop: '1px solid var(--aw2-hairline)' }}>
              {diagnostic.options.map((opt, idx) => {
                const isValid = validIndices.includes(idx)
                return (
                  <div
                    key={idx}
                    style={{
                      paddingBottom: '0.55rem',
                      borderBottom: idx < diagnostic.options.length - 1 ? '1px solid var(--aw2-hairline)' : 'none',
                    }}
                  >
                    <p style={{ margin: '0 0 0.2rem', fontSize: '0.8rem', fontWeight: 700, color: isValid ? 'var(--aw2-sage)' : 'var(--aw2-muted)' }}>
                      {String.fromCharCode(65 + idx)} · {isValid ? (isJa ? '妥当' : 'Valid') : (isJa ? '不適合' : 'Distractor')}
                      {opt.flawType ? ` (${opt.flawType})` : ''}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--aw2-ink-soft)' }}>
                      {renderInlineCode(opt.rationale)}
                    </p>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}

      {diagnostic.kind === 'order' && (
        <div className="aw2-stack" style={{ gap: '0.85rem' }}>
          <div className="aw2-order-list" role="list" aria-label={diagnostic.title}>
            {orderItems.map((item, idx) => {
              const rowCorrect =
                orderChecked && Array.isArray(diagnostic.correctOrder) && item.origIdx === diagnostic.correctOrder[idx]
              const rowClass = orderChecked ? (rowCorrect ? ' is-correct' : ' is-wrong') : ''

              return (
                <div key={item.origIdx} role="listitem" className={`aw2-order-row${rowClass}`}>
                  <span className="aw2-order-idx">{idx + 1}</span>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--aw2-ink)' }} lang="en">
                    {renderInlineCode(item.text)}
                  </p>
                  <div className="aw2-order-actions">
                    <button
                      type="button"
                      className="aw2-btn aw2-btn-sm"
                      disabled={idx === 0}
                      aria-label={isJa ? `項目 ${idx + 1} を上へ移動` : `Move item ${idx + 1} up`}
                      onClick={() => moveItem(idx, -1)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="aw2-btn aw2-btn-sm"
                      disabled={idx === orderItems.length - 1}
                      aria-label={isJa ? `項目 ${idx + 1} を下へ移動` : `Move item ${idx + 1} down`}
                      onClick={() => moveItem(idx, 1)}
                    >
                      ↓
                    </button>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="aw2-flex-row">
            <button
              type="button"
              className="aw2-btn aw2-btn-primary"
              onClick={() => setOrderChecked(true)}
            >
              {isJa ? '順序を確認する' : 'Check Sequence'}
            </button>
            <button type="button" className="aw2-btn" onClick={resetOrder}>
              {isJa ? '初期順に戻す' : 'Reset'}
            </button>
            {orderChecked && !isOrderCorrect && (
              <button
                type="button"
                className="aw2-btn"
                onClick={() => setShowTargetOrder((prev) => !prev)}
              >
                {showTargetOrder
                  ? (isJa ? '推奨順序を隠す' : 'Hide recommended order')
                  : (isJa ? '推奨順序を表示する' : 'Show recommended order')}
              </button>
            )}
          </div>

          {orderChecked && (
            <div className={`aw2-callout ${isOrderCorrect ? 'aw2-callout-sage' : 'aw2-callout-amber'}`} role="status">
              <strong className="aw2-callout-title">
                {isOrderCorrect
                  ? (isJa ? '論理順序が一致しました' : 'Sequence Aligned')
                  : (isJa ? '順序を再調整できます' : 'Adjust Sequence')}
              </strong>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--aw2-ink)' }}>
                {renderInlineCode(diagnostic.rationale)}
              </p>
            </div>
          )}

          {orderChecked && showTargetOrder && Array.isArray(diagnostic.correctOrder) && (
            <div style={{ paddingTop: '0.6rem', borderTop: '1px solid var(--aw2-hairline)' }}>
              <p className="aw2-kicker" style={{ marginBottom: '0.45rem' }}>
                {isJa ? '推奨される論理順序' : 'Recommended Sequence'}
              </p>
              <ol style={{ margin: 0, paddingLeft: '1.25rem', display: 'grid', gap: '0.4rem', fontSize: '0.9rem' }}>
                {diagnostic.correctOrder.map((origIdx, pos) => (
                  <li key={`${origIdx}-${pos}`} lang="en">
                    {renderInlineCode(diagnostic.items?.[origIdx])}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </section>
  )
}

function PracticeWorkspace({ lesson, isJa, isDone, onMarkDone }) {
  const [draft, setDraft] = useState(() => readAcademicDraft(getSafeStorage(), lesson.id))
  const [storageOk, setStorageOk] = useState(true)
  const [checks, setChecks] = useState(() =>
    (lesson.practice?.writingTask?.criteria || []).map(() => false),
  )
  const [showDiagDetails, setShowDiagDetails] = useState(false)
  const [showSolutions, setShowSolutions] = useState(false)
  const [completionAlert, setCompletionAlert] = useState('')
  const [confirmClear, setConfirmClear] = useState(false)
  const textareaId = useId()

  const task = lesson.practice?.writingTask
  const diagnostics = useMemo(() => analyzeAcademicDraft(draft), [draft])

  const clutterCount = sumHits(diagnostics.clutterHits)
  const nomCount = sumHits(diagnostics.nominalizationHits)
  const aiCount = sumHits(diagnostics.aiExcessHits)
  const absCount = sumHits(diagnostics.absoluteHits)
  const passiveCount = sumHits(diagnostics.passiveHits)
  const hedgeCount = sumHits(diagnostics.hedgeHits)
  const longCount = diagnostics.longSentences?.length || 0
  const totalFlags = clutterCount + nomCount + aiCount + absCount + longCount

  const handleDraftChange = (value) => {
    setDraft(value)
    setCompletionAlert('')
    setConfirmClear(false)
    const storage = getSafeStorage()
    if (storage) {
      const ok = saveAcademicDraft(storage, lesson.id, value)
      setStorageOk(ok)
    } else {
      setStorageOk(false)
    }
  }

  const handleClearDraft = () => {
    handleDraftChange('')
    setShowSolutions(false)
    setConfirmClear(false)
  }

  const toggleCheck = (index) => {
    setCompletionAlert('')
    setChecks((prev) => prev.map((v, i) => (i === index ? !v : v)))
  }

  const allChecked = checks.length > 0 && checks.every(Boolean)

  const handleComplete = () => {
    if (!draft.trim()) {
      setCompletionAlert(
        isJa
          ? '完了として記録する前に、まずご自身のドラフトを記入してください。'
          : 'Write a draft response before marking this lesson practiced.',
      )
      return
    }
    if (!allChecked) {
      setCompletionAlert(
        isJa
          ? '完了前に、自己点検リストの全項目を確認してください。'
          : 'Check every self-review criterion before marking this lesson practiced.',
      )
      return
    }
    setCompletionAlert('')
    onMarkDone()
  }

  return (
    <div className="aw2-stack" style={{ gap: '1.35rem' }}>
      <DiagnosticDrill diagnostic={lesson.practice?.diagnostic} isJa={isJa} />

      {task && (
        <section className="aw2-card aw2-stack" style={{ gap: '1.15rem' }} aria-label={isJa ? 'パートB: 学術ライティング＆推敲ベンチ' : 'Part B: Writing & Revision Bench'}>
          <div>
            <p className="aw2-kicker">
              {isJa ? 'パートB · 記述・推敲ベンチ' : 'Part B · Writing & Revision Bench'}
              {task.targetWords ? ` · ${isJa ? '目安' : 'Target'}: ${task.targetWords}` : ''}
            </p>
            <h2 className="aw2-heading-display" style={{ margin: '0 0 0.45rem', fontSize: '1.22rem' }}>
              {renderInlineCode(task.title)}
            </h2>
            <p className="aw2-prose" style={{ marginBottom: isJa && task.jaPrompt ? '0.45rem' : 0 }}>
              {renderInlineCode(task.prompt)}
            </p>
            {isJa && task.jaPrompt && (
              <p lang="ja" className="aw2-ja" style={{ margin: 0 }}>
                {renderInlineCode(task.jaPrompt)}
              </p>
            )}
          </div>

          {task.sourceMaterial && (
            <div>
              <p className="aw2-kicker" style={{ marginBottom: '0.35rem' }}>
                {isJa ? '参照データ・素材' : 'Source Material'}
              </p>
              <div className="aw2-source-box" lang="en">
                {renderInlineCode(task.sourceMaterial)}
              </div>
            </div>
          )}

          <div className="aw2-stack" style={{ gap: '0.5rem' }}>
            <div className="aw2-flex-row" style={{ justifyContent: 'space-between' }}>
              <label htmlFor={textareaId} style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--aw2-ink)' }}>
                {isJa ? 'ドラフト原稿' : 'Your Draft'}
              </label>
              <span className="aw2-muted" style={{ fontSize: '0.8rem' }} role="status">
                {storageOk
                  ? (isJa ? 'ブラウザに自動保存' : 'Saved locally')
                  : (isJa ? '保存制限あり · 移動前に書き出してください' : 'Storage restricted; export before leaving')}
              </span>
            </div>

            <textarea
              id={textareaId}
              className="aw2-textarea"
              rows={9}
              maxLength={ACADEMIC_DRAFT_LIMIT}
              value={draft}
              onChange={(e) => handleDraftChange(e.target.value)}
              placeholder={
                isJa
                  ? '根拠・論理・読み手の期待に沿って自分の言葉でドラフトを執筆してください...'
                  : 'Draft in your own words with exact evidence, clear syntax, and calibrated scope...'
              }
            />

            {/* Sleek 1-Line Live Metrics Bar (Expands on Click) */}
            <div style={{ border: '1px solid var(--aw2-border)', borderRadius: '9px', background: 'var(--aw2-warm)', overflow: 'hidden' }}>
              <div className="aw2-metrics-bar" style={{ border: 0, borderRadius: 0 }}>
                <div className="aw2-metrics-stats">
                  <span><strong>{diagnostics.words}</strong> {isJa ? '語' : 'words'}</span>
                  <span>·</span>
                  <span>
                    <strong>{diagnostics.sentences}</strong> {isJa ? '文' : 'sentences'}
                    {diagnostics.sentences > 0 ? ` (${diagnostics.avgSentenceLength}w avg)` : ''}
                  </span>
                  <span>·</span>
                  <span><strong>{hedgeCount}</strong> {isJa ? 'ヘッジ' : 'hedges'}</span>
                  <span>·</span>
                  <span><strong>{passiveCount}</strong> {isJa ? '受動態' : 'passives'}</span>
                  <span>·</span>
                  <span style={{ color: totalFlags > 0 ? 'var(--aw2-amber)' : 'var(--aw2-muted)' }}>
                    <strong>{totalFlags}</strong> {isJa ? '確認ポイント' : 'surface notes'}
                  </span>
                </div>
                <button
                  type="button"
                  className="aw2-btn aw2-btn-sm"
                  aria-expanded={showDiagDetails}
                  onClick={() => setShowDiagDetails((prev) => !prev)}
                >
                  {showDiagDetails
                    ? (isJa ? '詳細を閉じる' : 'Hide check')
                    : (isJa ? '文体チェック詳細' : 'Surface check')}
                </button>
              </div>

              {showDiagDetails && (
                <div className="aw2-metrics-drawer" style={{ background: 'var(--aw2-paper)' }}>
                  {diagnostics.words === 0 ? (
                    <p style={{ margin: 0, color: 'var(--aw2-muted)' }}>
                      {isJa
                        ? '英文を入力すると、冗長表現・動詞の名詞化・断定語・35語以上の長文をリアルタイムで一覧表示します。'
                        : 'Start drafting above to inspect wordy phrases, buried verbs, absolute claims, and 35+ word sentences.'}
                    </p>
                  ) : (
                    <>
                      {(clutterCount + nomCount > 0 || aiCount + absCount > 0 || longCount > 0) ? (
                        <ul className="aw2-metrics-list">
                          {diagnostics.clutterHits.map((h) => (
                            <li key={`clut-${h.match}`}>
                              <strong>{isJa ? '冗長表現:' : 'Wordy phrase:'}</strong> <code>{h.match}</code> ({h.count}) → {normalizeArrows(h.suggestion)}
                            </li>
                          ))}
                          {diagnostics.nominalizationHits.map((h) => (
                            <li key={`nom-${h.match}`}>
                              <strong>{isJa ? '動詞の名詞化:' : 'Buried verb:'}</strong> <code>{h.match}</code> ({h.count}) → {normalizeArrows(h.suggestion)}
                            </li>
                          ))}
                          {diagnostics.aiExcessHits.map((h) => (
                            <li key={`ai-${h.match}`}>
                              <strong>{isJa ? 'AI過剰語彙 (Kobak 2025):' : 'LLM-excess marker (Kobak 2025):'}</strong> <code>{h.match}</code> ({h.count})
                            </li>
                          ))}
                          {diagnostics.absoluteHits.map((h) => (
                            <li key={`abs-${h.match}`}>
                              <strong>{isJa ? '強い断定:' : 'Unhedged absolute:'}</strong> <code>{h.match}</code> ({h.count}) - {normalizeArrows(h.note)}
                            </li>
                          ))}
                          {diagnostics.longSentences.map((s) => (
                            <li key={`long-${s.index}`}>
                              <strong>{isJa ? `長文 (${s.wordCount}語):` : `Long sentence (${s.wordCount} words):`}</strong> &ldquo;{s.preview}&rdquo;
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p style={{ margin: 0, color: 'var(--aw2-sage)' }}>
                          {isJa
                            ? '典型的な冗長句・動詞埋没・過度な断定語・35語以上の長文は検出されませんでした。'
                            : 'No common clutter phrases, buried verbs, overclaiming absolutes, or 35+ word sentences detected.'}
                        </p>
                      )}
                      {(diagnostics.hedgeHits.length > 0 || diagnostics.passiveHits.length > 0) && (
                        <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--aw2-muted)' }}>
                          {diagnostics.hedgeHits.length > 0 && (
                            <>
                              <strong>{isJa ? 'ヘッジ:' : 'Hedges:'}</strong>{' '}
                              {diagnostics.hedgeHits.map((h) => `${h.match} (${h.count})`).join(', ')}
                              {diagnostics.passiveHits.length > 0 ? ' · ' : ''}
                            </>
                          )}
                          {diagnostics.passiveHits.length > 0 && (
                            <>
                              <strong>{isJa ? '受動態:' : 'Passives:'}</strong>{' '}
                              {diagnostics.passiveHits.map((h) => `${h.match} (${h.count})`).join(', ')}
                            </>
                          )}
                        </p>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            <div className="aw2-flex-row" style={{ justifyContent: 'flex-end' }}>
              <div className="aw2-flex-row" style={{ gap: '0.4rem' }}>
                <button
                  type="button"
                  className="aw2-btn aw2-btn-sm"
                  disabled={!draft.trim()}
                  onClick={() => downloadAcademicDraft(lesson, draft)}
                >
                  {isJa ? '書き出す (.txt)' : 'Export (.txt)'}
                </button>
                {draft.trim() && !confirmClear && (
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    onClick={() => setConfirmClear(true)}
                  >
                    {isJa ? '消去' : 'Clear'}
                  </button>
                )}
                {confirmClear && (
                  <>
                    <button
                      type="button"
                      className="aw2-btn aw2-btn-sm"
                      style={{ borderColor: 'var(--aw2-rose)', color: 'var(--aw2-rose)' }}
                      onClick={handleClearDraft}
                    >
                      {isJa ? '消去を確定' : 'Confirm Clear'}
                    </button>
                    <button
                      type="button"
                      className="aw2-btn aw2-btn-sm"
                      onClick={() => setConfirmClear(false)}
                    >
                      {isJa ? 'キャンセル' : 'Cancel'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Self-Review Checklist */}
          {Array.isArray(task.criteria) && task.criteria.length > 0 && (
            <div className="aw2-stack" style={{ gap: '0.5rem' }}>
              <h3 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.02rem' }}>
                {isJa ? '自己点検チェックリスト' : 'Self-Review Criteria'}
              </h3>
              <ul className="aw2-check-list">
                {task.criteria.map((criterion, idx) => (
                  <li key={idx}>
                    <label className="aw2-check-item" style={{ cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        checked={Boolean(checks[idx])}
                        onChange={() => toggleCheck(idx)}
                      />
                      <span>{renderInlineCode(criterion)}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Worked Exemplars on Side-by-Side Manuscript Sheets */}
          {Array.isArray(task.workedSolutions) && task.workedSolutions.length > 0 && (
            <div className="aw2-stack" style={{ gap: '0.85rem', paddingTop: '0.75rem', borderTop: '1px solid var(--aw2-hairline)' }}>
              <div className="aw2-flex-row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 className="aw2-heading-display" style={{ margin: '0 0 0.15rem', fontSize: '1.02rem' }}>
                    {isJa ? '複数の妥当な回答例と比較する' : 'Compare Worked Exemplars'}
                  </h3>
                  {!draft.trim() && (
                    <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--aw2-muted)' }}>
                      {isJa
                        ? 'まずご自身の初稿を書いてから回答例を開いて比較してください。'
                        : 'Write a first draft above before comparing worked exemplars.'}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  className="aw2-btn aw2-btn-sm"
                  disabled={!draft.trim()}
                  aria-expanded={showSolutions}
                  onClick={() => setShowSolutions((prev) => !prev)}
                >
                  {showSolutions
                    ? (isJa ? '回答例を閉じる' : 'Hide exemplars')
                    : (isJa ? `回答例を表示 (${task.workedSolutions.length}案)` : `Compare exemplars (${task.workedSolutions.length})`)}
                </button>
              </div>

              {showSolutions && draft.trim() && (
                <div className="aw2-grid-2">
                  {task.workedSolutions.map((sol, idx) => (
                    <article key={idx} className="aw2-manuscript-sheet" style={{ padding: '1.25rem 1.4rem' }}>
                      <p className="aw2-manuscript-subhead">{renderInlineCode(sol.label)}</p>
                      <p className="aw2-manuscript-prose" style={{ whiteSpace: 'pre-line', fontSize: '0.99rem' }} lang="en">
                        {renderInlineCode(sol.text)}
                      </p>
                      <div className="aw2-manuscript-note">
                        <strong>{isJa ? '機能する理由:' : 'Why it works:'}</strong>{' '}
                        {renderInlineCode(sol.whyItWorks)}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {completionAlert && (
            <div className="aw2-callout aw2-callout-rose" role="alert">
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-rose)', fontWeight: 600 }}>
                {completionAlert}
              </p>
            </div>
          )}

          <div className="aw2-flex-row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <button
              type="button"
              className="aw2-btn aw2-btn-primary"
              onClick={handleComplete}
            >
              {isDone
                ? (isJa ? '✓ 練習済みとして記録済み' : '✓ Marked Practiced')
                : (isJa ? 'このレッスンを練習済みにする' : 'Mark Lesson Practiced')}
            </button>
          </div>
        </section>
      )}
    </div>
  )
}

export default function AcademicLessonStudio({ lesson, mode = 'study', learning, update }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const responses = learning?.responses || {}
  const currentStoredLocation = responses['application-academic-location']

  useEffect(() => {
    if (!lesson?.id || typeof update !== 'function') return
    if (currentStoredLocation === lesson.id) return
    update((prev) => {
      if (prev?.responses?.['application-academic-location'] === lesson.id) return prev
      return {
        ...prev,
        responses: {
          ...(prev?.responses || {}),
          'application-academic-location': lesson.id,
        },
      }
    })
  }, [lesson?.id, currentStoredLocation, update])

  if (!lesson) return null

  const part = getAcademicPart(lesson.partId) || ACADEMIC_PARTS[0]
  const lessonIndex = ACADEMIC_LESSONS.findIndex((l) => l.id === lesson.id)
  const prevLesson = lessonIndex > 0 ? ACADEMIC_LESSONS[lessonIndex - 1] : null
  const nextLesson = lessonIndex >= 0 && lessonIndex < ACADEMIC_LESSONS.length - 1 ? ACADEMIC_LESSONS[lessonIndex + 1] : null
  const isDone = isLessonCompleted(lesson, responses)
  const activeMode = mode === 'practice' ? 'practice' : 'study'

  const handleMarkDone = () => {
    if (typeof update !== 'function') return
    const key = `application-academic-done-${lesson.id}`
    update((prev) => ({
      ...prev,
      responses: {
        ...(prev?.responses || {}),
        [key]: '1',
      },
    }))
  }

  return (
    <div className="aw2-page aw2-stack" style={{ gap: '1.65rem' }}>
      {/* Clean Open Masthead with Inline Study / Practice Switch */}
      <header className="aw2-hero">
        <div className="aw2-masthead-top">
          <div className="aw2-meta-line">
            <span style={{ color: 'var(--aw2-accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.75rem' }}>
              {isJa ? `第${part?.roman}部 · レッスン ${lesson.id}/${ACADEMIC_LESSONS.length}` : `Part ${part?.roman} · Lesson ${lesson.id} of ${ACADEMIC_LESSONS.length}`}
            </span>
            {lesson.estMinutes && (
              <>
                <span>·</span>
                <span>{isJa ? `約${lesson.estMinutes}分` : `${lesson.estMinutes} min`}</span>
              </>
            )}
            {isDone && (
              <>
                <span>·</span>
                <span style={{ color: 'var(--aw2-sage)', fontWeight: 650 }}>
                  ✓ {isJa ? '練習済み' : 'Practiced'}
                </span>
              </>
            )}
          </div>

          <div className="aw2-segmented" role="group" aria-label={isJa ? '学習モード切替' : 'Study and practice modes'}>
            <a
              href={`#/application/academic/lesson/${lesson.id}/study`}
              className={activeMode === 'study' ? 'is-active' : ''}
              aria-current={activeMode === 'study' ? 'page' : undefined}
            >
              {isJa ? '学ぶ' : 'Study'}
            </a>
            <a
              href={`#/application/academic/lesson/${lesson.id}/practice`}
              className={activeMode === 'practice' ? 'is-active' : ''}
              aria-current={activeMode === 'practice' ? 'page' : undefined}
            >
              {isJa ? '実践' : 'Practice'}
              {isDone && <span aria-hidden="true">✓</span>}
            </a>
          </div>
        </div>

        <h1 lang={isJa && lesson.jaTitle ? 'ja' : 'en'}>
          {isJa && lesson.jaTitle ? lesson.jaTitle : lesson.title}
        </h1>
        {isJa && lesson.jaTitle && (
          <p lang="en" style={{ fontSize: '0.9rem', color: 'var(--aw2-muted)', marginBottom: '0.35rem' }}>
            {lesson.title}
          </p>
        )}
        <p>{renderInlineCode(isJa && lesson.jaSubtitle ? lesson.jaSubtitle : lesson.subtitle)}</p>

        {activeMode === 'study' && lesson.guidingQuestion && (
          <div className="aw2-guiding-question">
            <span className="aw2-kicker" style={{ marginBottom: '0.18rem' }}>
              {isJa ? '中心の問い' : 'Guiding Question'}
            </span>
            <p>{renderInlineCode(isJa && lesson.jaGuidingQuestion ? lesson.jaGuidingQuestion : lesson.guidingQuestion)}</p>
          </div>
        )}
      </header>

      {/* Main Content: Study Mode vs Practice Mode */}
      {activeMode === 'study' ? (
        <div className="aw2-stack" style={{ gap: '2rem' }}>
          {/* 1. Interactive Writing Lab (Above the Fold) */}
          {lesson.labKind && lesson.labData && (
            <section aria-label={isJa ? 'インタラクティブ実習ラボ' : 'Interactive Writing Lab'}>
              <AcademicLabRenderer
                key={lesson.id}
                labKind={lesson.labKind}
                labData={lesson.labData}
                paperIds={lesson.paperIds}
                isJa={isJa}
              />
            </section>
          )}

          {/* 2. Japanese ESL Scaffolding + De-Boxed 2x2 Hairline Pillars Grid */}
          {lesson.pillars && (
            <section className="aw2-stack" style={{ gap: '0.95rem' }} aria-label={isJa ? '4つの原則' : 'Core Framework'}>
              {isJa && lesson.jaSummary && (
                <div className="aw2-callout aw2-callout-blue">
                  <strong className="aw2-callout-title">日本語要約</strong>
                  <p lang="ja" className="aw2-ja" style={{ margin: 0, color: 'var(--aw2-ink)' }}>
                    {renderInlineCode(lesson.jaSummary)}
                  </p>
                </div>
              )}

              <div className="aw2-pillars-grid">
                <article className="aw2-pillar">
                  <h4>{isJa ? '定義 (What It Is)' : 'What It Is'}</h4>
                  <p>{renderInlineCode(lesson.pillars.what)}</p>
                </article>
                <article className="aw2-pillar">
                  <h4>{isJa ? '意義 (Why It Matters)' : 'Why It Matters'}</h4>
                  <p>{renderInlineCode(lesson.pillars.why)}</p>
                </article>
                <article className="aw2-pillar">
                  <h4>{isJa ? '実践法 (How It Works)' : 'How It Works'}</h4>
                  <p>{renderInlineCode(lesson.pillars.how)}</p>
                </article>
                <article className="aw2-pillar aw2-pillar-caution">
                  <h4>{isJa ? '適用境界 (When Not to Apply)' : 'When Not to Apply'}</h4>
                  <p>{renderInlineCode(lesson.pillars.whenNot)}</p>
                </article>
              </div>
            </section>
          )}

          {/* 3. Continuous 68ch Conceptual Prose Stream */}
          {Array.isArray(lesson.sections) && lesson.sections.length > 0 && (
            <section className="aw2-reader-stream" aria-label={isJa ? '概念解説' : 'Core Scholarly Concepts'}>
              {lesson.sections.map((section, idx) => (
                <article key={idx} className="aw2-reader-section">
                  <h2>{renderInlineCode(section.heading)}</h2>
                  <div>
                    {(section.body || []).map((para, pIdx) => (
                      <p key={pIdx} className="aw2-prose">
                        {renderInlineCode(para)}
                      </p>
                    ))}
                  </div>
                  {section.keyTakeaway && (
                    <div className="aw2-callout aw2-callout-blue">
                      <strong className="aw2-callout-title">
                        {isJa ? '要点' : 'Key Takeaway'}
                      </strong>
                      <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--aw2-ink)' }}>
                        {renderInlineCode(section.keyTakeaway)}
                      </p>
                    </div>
                  )}
                </article>
              ))}
            </section>
          )}

          {/* 4. Single-Sheet Authentic Published Exemplar Spotlight */}
          <AuthenticPaperSpotlight paperIds={lesson.paperIds} isJa={isJa} />

          {/* 5. Collapsed-by-Default Integrated Academic Language Drawer */}
          <IntegratedLanguageDrawer functionIds={lesson.languageFunctionIds} isJa={isJa} />

          {/* 6. Curated Video Lecture */}
          {Array.isArray(lesson.videoIds) && lesson.videoIds.length > 0 && (
            <section className="aw2-stack" style={{ gap: '0.85rem' }} aria-label={isJa ? '厳選大学講義動画' : 'Curated University Lecture'}>
              <div>
                <p className="aw2-kicker" style={{ marginBottom: '0.15rem' }}>
                  {isJa ? '大学講義セグメント' : 'University Lecture Segment'}
                </p>
              </div>
              {lesson.videoIds.map((vid) => (
                <AcademicVideoPlayer key={vid} videoId={vid} isJa={isJa} />
              ))}
            </section>
          )}

          {/* 7. Clean Practice Prompt Row */}
          <section
            className="aw2-flex-row"
            style={{
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1.1rem 1.25rem',
              borderRadius: '12px',
              background: 'var(--aw2-accent-soft)',
              border: '1px solid var(--aw2-accent-border)',
            }}
          >
            <div>
              <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--aw2-ink)' }}>
                {isJa ? '学んだ原則を自分の原稿で試す' : 'Test this principle in Practice'}
              </strong>
              <span style={{ fontSize: '0.88rem', color: 'var(--aw2-ink-soft)' }}>
                {isJa
                  ? '分析チェックと自由記述ベンチでドラフトを作成・比較します。'
                  : 'Complete the analytical check, write a short draft, and compare worked exemplars.'}
              </span>
            </div>
            <a
              href={`#/application/academic/lesson/${lesson.id}/practice`}
              className="aw2-btn aw2-btn-primary"
            >
              {isJa ? '実践へ進む →' : 'Open Practice →'}
            </a>
          </section>
        </div>
      ) : (
        <PracticeWorkspace
          key={lesson.id}
          lesson={lesson}
          isJa={isJa}
          isDone={isDone}
          onMarkDone={handleMarkDone}
        />
      )}

      {/* Previous / Next Lesson Footer */}
      <footer className="aw2-nav-footer" aria-label={isJa ? '前後のレッスン移動' : 'Previous and next lessons'}>
        <div>
          {prevLesson ? (
            <a
              href={`#/application/academic/lesson/${prevLesson.id}/${activeMode}`}
              className="aw2-btn"
            >
              ← {isJa ? `${prevLesson.id} ${prevLesson.jaTitle || prevLesson.title}` : `${prevLesson.id} · ${prevLesson.title}`}
            </a>
          ) : (
            <a href="#/application/academic" className="aw2-btn">
              ← {isJa ? 'カリキュラム一覧' : 'Course Outline'}
            </a>
          )}
        </div>

        <div className="aw2-flex-row" style={{ gap: '0.5rem' }}>
          {activeMode === 'practice' && (
            <a href={`#/application/academic/lesson/${lesson.id}/study`} className="aw2-btn">
              {isJa ? '解説に戻る' : 'Back to Study'}
            </a>
          )}
          {nextLesson ? (
            <a
              href={`#/application/academic/lesson/${nextLesson.id}/study`}
              className="aw2-btn aw2-btn-primary"
            >
              {isJa ? `${nextLesson.id} ${nextLesson.jaTitle || nextLesson.title}` : `${nextLesson.id} · ${nextLesson.title}`} →
            </a>
          ) : (
            <a href="#/application/academic/workshops" className="aw2-btn aw2-btn-primary">
              {isJa ? '論文執筆ワークショップへ →' : 'Continue to Workshops →'}
            </a>
          )}
        </div>
      </footer>
    </div>
  )
}
