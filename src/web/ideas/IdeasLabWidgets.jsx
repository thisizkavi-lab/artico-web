import { useId, useState } from 'react'
import { useLanguage } from '../Language'

export const SUPPORTED_LAB_KINDS = [
  'epistemic-ladder',
  'idea-quality-matrix',
  'reasoning-flaw-lab',
  'disagreement-classifier',
  'soundness-quadrant',
  'mechanism-probe',
  'implication-chain',
  'concreteness-fading',
  'audience-diagnosis',
  'assumption-xray',
  'claim-surgery',
  'precision-surgery',
  'rhetoric-guardrail',
  'question-refiner',
  'reframing-studio',
  'thought-experiment',
  'removal-test',
  'compression-studio',
  'distinction-matrix',
  'analogy-boundary-map',
  'audience-scaler',
  'aphorism-stress-test',
  'argument-steelman-map',
  'calibration-lab',
  'realtime-response-lab',
  'followup-inquiry-lab',
  'voice-comparison-lab',
]

const KIND_LABELS = {
  'epistemic-ladder': { en: 'Epistemic Classifier', ja: '認識レベル分類' },
  'idea-quality-matrix': { en: 'Idea Quality Profiler', ja: '思考品質プロファイラ' },
  'reasoning-flaw-lab': { en: 'Reasoning Flaw Lab', ja: '推論の欠陥ラボ' },
  'disagreement-classifier': { en: 'Disagreement Classifier', ja: '意見対立の層分類' },
  'soundness-quadrant': { en: 'Persuasion vs. Soundness', ja: '説得力と妥当性の仕分け' },
  'mechanism-probe': { en: 'Mechanism & IOED Probe', ja: '仕組み分解と理解度検証' },
  'implication-chain': { en: 'Implication Chain Unpacker', ja: '帰結の連鎖アンパッカー' },
  'concreteness-fading': { en: 'Concreteness Fading Stepper', ja: '具体から抽象への段階化' },
  'audience-diagnosis': { en: 'Audience Model Diagnosis', ja: '聞き手の前提モデル診断' },
  'assumption-xray': { en: 'Assumption X-Ray', ja: '隠れた前提のX線診断' },
  'claim-surgery': { en: 'Claim Surgery Workbench', ja: '主張の精密修正ワークベンチ' },
  'precision-surgery': { en: 'Precision Surgery Workbench', ja: '語彙・構文の精密修正' },
  'rhetoric-guardrail': { en: 'Rhetoric Guardrail X-Ray', ja: '修辞と破綻境界の診断' },
  'question-refiner': { en: 'Question Refiner Studio', ja: '問いの再設計スタジオ' },
  'reframing-studio': { en: 'Premise-Flip Reframing', ja: '前提反転リフレーミング' },
  'thought-experiment': { en: 'Turn-the-Knobs Lab', ja: '思考実験ノブ検証ラボ' },
  'removal-test': { en: 'Sentence Removal Test', ja: '文削除による構造テスト' },
  'compression-studio': { en: '4-Stage Compression Workbench', ja: '4段階圧縮ワークベンチ' },
  'distinction-matrix': { en: 'Conceptual Distinction Matrix', ja: '概念の境界比較マトリクス' },
  'analogy-boundary-map': { en: 'Analogy Boundary & Depth Map', ja: '比喩の限界と深さ調整マップ' },
  'audience-scaler': { en: '3-Depth Audience Scaler', ja: '3段階の対象者スケーラー' },
  'aphorism-stress-test': { en: 'Aphorism Stress-Tester', ja: '警句・名言の耐久テスト' },
  'argument-steelman-map': { en: 'Toulmin & Steelman Map', ja: 'トゥールミン構造とスティールマン' },
  'calibration-lab': { en: 'Calibration & Scoping Lab', ja: '確信度と範囲限定の調整ラボ' },
  'realtime-response-lab': { en: 'Real-Time Spoken Scaffolds', ja: '即興発話の思考フレーム' },
  'followup-inquiry-lab': { en: 'Follow-Up Inquiry Lab', ja: '深掘り質問ラボ' },
  'voice-comparison-lab': { en: 'Voice & Mimicry Stripper', ja: '借り物表現の削ぎ落とし' },
}

const asArray = (value) => (Array.isArray(value) ? value : [])
const hasText = (value) => typeof value === 'string' && value.trim().length > 0
const textOf = (value, fallback = '') => (typeof value === 'string' ? value : value == null ? fallback : String(value))
const padTwo = (index) => String(index + 1).padStart(2, '0')

function countWords(text) {
  if (!hasText(text)) return 0
  return text.trim().split(/\s+/).filter(Boolean).length
}

function handleTablistKeyDown(event, ids, activeId, onSelect) {
  if (!Array.isArray(ids) || ids.length === 0) return
  const currentIdx = ids.indexOf(activeId)
  const safeCurrent = currentIdx === -1 ? 0 : currentIdx
  let nextIdx = null
  if (event.key === 'ArrowRight') {
    nextIdx = (safeCurrent + 1) % ids.length
  } else if (event.key === 'ArrowLeft') {
    nextIdx = (safeCurrent - 1 + ids.length) % ids.length
  } else if (event.key === 'Home') {
    nextIdx = 0
  } else if (event.key === 'End') {
    nextIdx = ids.length - 1
  } else {
    return
  }
  event.preventDefault()
  event.stopPropagation()
  const nextId = ids[nextIdx]
  if (nextId === activeId) return
  onSelect(nextId)
  const tablist = event.currentTarget?.closest?.('[role="tablist"]')
  if (tablist) {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]')).filter(
      (el) => el.closest('[role="tablist"]') === tablist,
    )
    const targetTab = tabs[nextIdx]
    if (targetTab && typeof targetTab.focus === 'function') {
      targetTab.focus()
    }
  }
}

function EmptyNotice({ tx }) {
  return (
    <p className="id2-muted">
      {tx(
        'No interactive items are loaded for this exercise yet.',
        'このラボの表示データはまだ読み込まれていません。',
      )}
    </p>
  )
}

/* -------------------------------------------------------------------------
 * 1. Classifier Widget (+ Optional Galef 5-Test Switcher for Lesson 23)
 * ---------------------------------------------------------------------- */
function ClassifierWidget({ data, tx }) {
  const categories = asArray(data?.categories)
  const items = asArray(data?.items)
  const galefTests = asArray(data?.galefTests)
  const [selections, setSelections] = useState({})
  const [galefIdx, setGalefIdx] = useState(0)
  const galefIdPrefix = useId()

  if (categories.length === 0 || items.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const categoryById = Object.fromEntries(categories.map((cat, i) => [cat.id || `cat-${i}`, cat]))
  const exploredCount = items.filter((item, i) => Boolean(selections[item.id || `item-${i}`])).length
  const safeGalefIdx = galefTests.length > 0 ? Math.min(galefIdx, galefTests.length - 1) : 0
  const galefIds = galefTests.map((_, idx) => idx)
  const activeGalef = galefTests.length > 0 ? galefTests[safeGalefIdx] : null

  return (
    <div className="id2-stack">
      <div className="id2-classify-grid" role="region" aria-label={tx('Category reference', '分類の基準')}>
        {categories.map((cat, idx) => {
          const catId = cat.id || `cat-${idx}`
          const hint = cat.hint || cat.description || ''
          return (
            <div key={catId} className="id2-classify-item">
              <strong lang="en">{textOf(cat.label)}</strong>
              {hasText(hint) && <span className="id2-muted" lang="en">{hint}</span>}
            </div>
          )
        })}
      </div>

      <div className="id2-row-between">
        <span className="id2-muted" aria-live="polite">
          {tx(
            `Explored ${exploredCount} of ${items.length} items`,
            `${items.length}件中 ${exploredCount}件を検討済み`,
          )}
        </span>
        <button
          type="button"
          className="id2-btn id2-btn-sm"
          onClick={() => setSelections({})}
          disabled={exploredCount === 0}
        >
          {tx('Reset choices', '選択をリセット')}
        </button>
      </div>

      <div className="id2-stack-sm">
        {items.map((item, idx) => {
          const itemKey = item.id || `item-${idx}`
          const contextTag = item.context || item.deviceTag || ''
          const prompt = item.prompt || item.text || item.statement || ''
          const correctId = item.correctCategory || item.answer || item.correct || ''
          const explanation = item.explanation || item.rationale || ''
          const countermeasure = item.countermeasure || item.repair || ''
          const picked = selections[itemKey]
          const isMatch = Boolean(picked && correctId && picked === correctId)
          const correctCat = categoryById[correctId]

          return (
            <article key={itemKey} className="id2-classify-item">
              <div className="id2-stack-xs">
                <div className="id2-meta-line">
                  <span className="id2-mono">{padTwo(idx)}</span>
                  {hasText(contextTag) && (
                    <>
                      <span className="id2-meta-dot" aria-hidden="true">·</span>
                      <span lang="en">{contextTag}</span>
                    </>
                  )}
                </div>
                <p className="id2-prose-text" lang="en">{prompt}</p>
              </div>

              <div className="id2-chip-row" role="group" aria-label={tx('Select a category', '分類を選択')}>
                {categories.map((cat, cIdx) => {
                  const catId = cat.id || `cat-${cIdx}`
                  const active = picked === catId
                  let chipClass = 'id2-chip'
                  if (active) {
                    chipClass += isMatch ? ' is-correct' : ' is-selected'
                  } else if (picked && catId === correctId) {
                    chipClass += ' is-correct'
                  }
                  return (
                    <button
                      key={catId}
                      type="button"
                      className={chipClass}
                      aria-pressed={active}
                      onClick={() => setSelections((prev) => ({ ...prev, [itemKey]: catId }))}
                      lang="en"
                    >
                      {textOf(cat.shortLabel || cat.label)}
                    </button>
                  )
                })}
              </div>

              {picked && (
                <div
                  className={`id2-callout ${isMatch ? 'is-sage' : 'is-epistemic'}`}
                  aria-live="polite"
                >
                  <div className="id2-badge-row">
                    <span className={`id2-tag ${isMatch ? 'is-sage' : 'is-accent'}`}>
                      {isMatch ? tx('Matches', '一致') : tx('Closer look', '再確認')}
                    </span>
                    {!isMatch && correctCat && (
                      <span className="id2-muted">
                        {tx('Best fit:', '最も近い分類:')}{' '}
                        <strong lang="en">{textOf(correctCat.label)}</strong>
                      </span>
                    )}
                  </div>
                  {hasText(explanation) && <p lang="en">{explanation}</p>}
                  {hasText(countermeasure) && (
                    <p>
                      <strong>{tx('Countermeasure:', '実践的な対策:')}</strong>{' '}
                      <span lang="en">{countermeasure}</span>
                    </p>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>

      {galefTests.length > 0 && activeGalef && (
        <div className="id2-lab-subpanel">
          <span className="id2-overline">
            {tx('Scout Mindset Bias Checks (Julia Galef)', 'スカウト思考のバイアス点検テスト')}
          </span>
          <div className="id2-task-tabs" role="tablist" aria-label={tx('Bias audit tests', 'バイアス検証テスト')}>
            {galefTests.map((gt, idx) => {
              const isSelected = idx === safeGalefIdx
              return (
                <button
                  key={gt.id || `gt-${idx}`}
                  type="button"
                  role="tab"
                  id={`${galefIdPrefix}-tab-${idx}`}
                  aria-selected={isSelected}
                  aria-controls={`${galefIdPrefix}-panel-${idx}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`id2-task-tab${isSelected ? ' is-active' : ''}`}
                  onClick={() => setGalefIdx(idx)}
                  onKeyDown={(e) => handleTablistKeyDown(e, galefIds, safeGalefIdx, setGalefIdx)}
                  lang="en"
                >
                  {gt.name || `Test ${idx + 1}`}
                </button>
              )
            })}
          </div>
          <div
            className="id2-stack-sm"
            role="tabpanel"
            id={`${galefIdPrefix}-panel-${safeGalefIdx}`}
            aria-labelledby={`${galefIdPrefix}-tab-${safeGalefIdx}`}
            aria-live="polite"
          >
            {hasText(activeGalef.prompt) && (
              <div className="id2-callout">
                <span className="id2-overline">{tx('Diagnostic question', '自問する問い')}</span>
                <p className="id2-quote-excerpt" lang="en">{activeGalef.prompt}</p>
              </div>
            )}
            {hasText(activeGalef.biasExposed) && (
              <p className="id2-muted">
                <strong>{tx('Bias exposed:', 'あぶり出すバイアス:')}</strong>{' '}
                <span lang="en">{activeGalef.biasExposed}</span>
              </p>
            )}
            {hasText(activeGalef.scenario) && (
              <div className="id2-panel">
                <span className="id2-overline">{tx('Applied scenario', '適用例')}</span>
                <p className="id2-prose-text" lang="en">{activeGalef.scenario}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 2. Step-by-Step Unpacker / IOED Probe
 * ---------------------------------------------------------------------- */
function StepUnpackerWidget({ data, tx }) {
  const scenario = data?.scenario || data?.prompt || ''
  const initialConfidencePrompt = data?.initialConfidencePrompt || ''
  const steps = asArray(data?.steps)
  const takeaway = data?.takeaway || ''
  const hasCalibration = hasText(initialConfidencePrompt)

  const [preRating, setPreRating] = useState(null)
  const [skippedPre, setSkippedPre] = useState(false)
  const [postRating, setPostRating] = useState(null)
  const [activeStep, setActiveStep] = useState(0)
  const [showAllSteps, setShowAllSteps] = useState(false)
  const [revealedSteps, setRevealedSteps] = useState({})
  const [hiddenNotes, setHiddenNotes] = useState({})
  const [reachedEnd, setReachedEnd] = useState(steps.length <= 1)
  const stepIdPrefix = useId()

  if (steps.length === 0 && !hasText(scenario)) {
    return <EmptyNotice tx={tx} />
  }

  const stepsReady = !hasCalibration || preRating !== null || skippedPre
  const safeIndex = steps.length > 0 ? Math.min(activeStep, steps.length - 1) : 0
  const stepIds = steps.map((_, idx) => idx)
  const currentStep = steps[safeIndex]
  const ratingScale = [1, 2, 3, 4, 5, 6, 7]
  const shift = preRating !== null && postRating !== null ? postRating - preRating : null

  const goToStep = (nextIdx) => {
    if (steps.length === 0) return
    const clamped = Math.max(0, Math.min(nextIdx, steps.length - 1))
    setActiveStep(clamped)
    if (clamped === steps.length - 1) setReachedEnd(true)
  }

  const renderStepBody = (step, idx, forceReveal = false) => {
    const tagText = step.tag || step.badge || ''
    const mainBody = step.content || step.summary || step.text || step.body || ''
    const probePrompt = step.prompt || ''
    const probeReveal = step.reveal || ''
    const exampleText = step.example || ''
    const diagNote = step.diagnosticNote || step.note || ''
    const pitfallText = step.pitfall || ''
    const revealOpen = forceReveal || Boolean(revealedSteps[idx])

    return (
      <>
        <div className="id2-row-between">
          <div className="id2-badge-row">
            <span className="id2-tag is-accent id2-mono">{padTwo(idx)}</span>
            <strong lang="en">
              {step.label || step.title || `Step ${idx + 1}`}
            </strong>
          </div>
          {hasText(tagText) && <span className="id2-tag" lang="en">{tagText}</span>}
        </div>

        {hasText(probePrompt) && (
          <div className="id2-panel">
            <span className="id2-overline">{tx('Self-test probe', '自分の言葉で考える問い')}</span>
            <p className="id2-prose-text" lang="en"><strong>{probePrompt}</strong></p>
          </div>
        )}

        {hasText(mainBody) && (
          <p className="id2-prose-text" lang="en">{mainBody}</p>
        )}

        {hasText(probeReveal) && (
          <div className="id2-stack-xs">
            {!forceReveal && (
              <div>
                <button
                  type="button"
                  className="id2-btn id2-btn-secondary id2-btn-sm"
                  aria-expanded={revealOpen}
                  onClick={() => setRevealedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                >
                  {revealOpen
                    ? tx('Hide mechanism detail', '仕組みの解説を隠す')
                    : tx('Reveal mechanism detail', '仕組みの解説を確認する')}
                </button>
              </div>
            )}
            {revealOpen && (
              <div className="id2-callout" aria-live="polite">
                <span className="id2-overline">
                  {tx('Mechanism unpacked', '分解された仕組み')}
                </span>
                <p lang="en">{probeReveal}</p>
              </div>
            )}
          </div>
        )}

        {hasText(exampleText) && (
          <div className="id2-callout">
            <span className="id2-overline">
              {tx('Concrete example', '具体例')}
            </span>
            <p lang="en">{exampleText}</p>
          </div>
        )}

        {hasText(diagNote) && (!hasText(probeReveal) || revealOpen) && (
          <div className="id2-stack-xs">
            {!forceReveal && (
              <div>
                <button
                  type="button"
                  className="id2-btn id2-btn-ghost id2-btn-sm"
                  aria-expanded={!hiddenNotes[idx]}
                  onClick={() => setHiddenNotes((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                >
                  {hiddenNotes[idx]
                    ? tx('Show diagnostic note', '診断ノートを表示')
                    : tx('Hide diagnostic note', '診断ノートを折りたたむ')}
                </button>
              </div>
            )}
            {(forceReveal || !hiddenNotes[idx]) && (
              <div className="id2-callout is-epistemic">
                <span className="id2-overline">
                  {tx('Diagnostic note', '診断ノート')}
                </span>
                <p lang="en">{diagNote}</p>
              </div>
            )}
          </div>
        )}

        {hasText(pitfallText) && (
          <div className="id2-trap-box">
            <h4>{tx('Common pitfall at this stage', 'この段階で陥りやすい罠')}</h4>
            <p lang="en">{pitfallText}</p>
          </div>
        )}
      </>
    )
  }

  return (
    <div className="id2-stack">
      {hasText(scenario) && (
        <div className="id2-panel">
          <span className="id2-overline">{tx('Scenario', '対象シナリオ')}</span>
          <p className="id2-prose-text" lang="en">{scenario}</p>
        </div>
      )}

      {hasCalibration && (
        <div className="id2-lab-subpanel">
          <div className="id2-row-between">
            <span className="id2-overline">
              {tx('Before unpacking: Self-calibration (1 to 7)', '分解前の理解度チェック (1-7)')}
            </span>
            {preRating !== null && (
              <span className="id2-tag is-accent id2-mono">
                {tx(`Initial: ${preRating} / 7`, `初期評価: ${preRating} / 7`)}
              </span>
            )}
          </div>
          <p className="id2-prose-text" lang="en">{initialConfidencePrompt}</p>
          <div className="id2-chip-row" role="group" aria-label={tx('Initial confidence 1 to 7', '分解前の確信度 1から7')}>
            <span className="id2-muted">{tx('1: Hazy', '1: 曖昧')}</span>
            {ratingScale.map((n) => (
              <button
                key={n}
                type="button"
                className={`id2-chip id2-mono${preRating === n ? ' is-selected' : ''}`}
                aria-pressed={preRating === n}
                onClick={() => setPreRating(n)}
              >
                {n}
              </button>
            ))}
            <span className="id2-muted">{tx('7: Full mechanism', '7: 完全に説明可')}</span>
          </div>
          {!stepsReady && (
            <div className="id2-row-between">
              <span className="id2-muted">
                {tx(
                  'Pick a rating above to open the unpacking sequence, or jump straight into the steps.',
                  '上の数字を選ぶと分解ステップが開きます。そのまま進むこともできます。',
                )}
              </span>
              <button
                type="button"
                className="id2-btn id2-btn-ghost id2-btn-sm"
                onClick={() => setSkippedPre(true)}
              >
                {tx('Inspect steps without rating', '評価せずステップを見る')}
              </button>
            </div>
          )}
        </div>
      )}

      {stepsReady && steps.length > 0 && (
        <div className="id2-lab-subpanel">
          <div className="id2-row-between">
            <span className="id2-muted">
              {showAllSteps
                ? tx(`Viewing all ${steps.length} steps`, `全${steps.length}ステップを表示中`)
                : tx(`Step ${safeIndex + 1} of ${steps.length}`, `ステップ ${safeIndex + 1} / ${steps.length}`)}
            </span>
            <button
              type="button"
              className="id2-btn id2-btn-sm"
              aria-pressed={showAllSteps}
              onClick={() => {
                setShowAllSteps((prev) => {
                  const next = !prev
                  if (next) setReachedEnd(true)
                  return next
                })
              }}
            >
              {showAllSteps ? tx('Focus one step', '1ステップずつ見る') : tx('Show all steps', '全ステップ一覧')}
            </button>
          </div>

          {!showAllSteps && (
            <>
              <div className="id2-task-tabs" role="tablist" aria-label={tx('Unpacking steps', '分解ステップ')}>
                {steps.map((step, idx) => {
                  const active = idx === safeIndex
                  const label = step.label || step.title || `Step ${idx + 1}`
                  return (
                    <button
                      key={step.id || `step-tab-${idx}`}
                      type="button"
                      role="tab"
                      id={`${stepIdPrefix}-tab-${idx}`}
                      aria-selected={active}
                      aria-controls={`${stepIdPrefix}-panel-${idx}`}
                      tabIndex={active ? 0 : -1}
                      className={`id2-task-tab${active ? ' is-active' : ''}${idx < safeIndex ? ' is-done' : ''}`}
                      onClick={() => goToStep(idx)}
                      onKeyDown={(e) => handleTablistKeyDown(e, stepIds, safeIndex, goToStep)}
                    >
                      <span className="id2-mono">{padTwo(idx)}</span>{' '}
                      <span lang="en">{label}</span>
                    </button>
                  )
                })}
              </div>

              {currentStep && (
                <div
                  className="id2-panel id2-stack-sm"
                  role="tabpanel"
                  id={`${stepIdPrefix}-panel-${safeIndex}`}
                  aria-labelledby={`${stepIdPrefix}-tab-${safeIndex}`}
                  aria-live="polite"
                >
                  {renderStepBody(currentStep, safeIndex, false)}
                </div>
              )}

              <div className="id2-row-between">
                <button
                  type="button"
                  className="id2-btn id2-btn-secondary id2-btn-sm"
                  onClick={() => goToStep(safeIndex - 1)}
                  disabled={safeIndex === 0}
                >
                  {tx('← Previous', '← 前へ')}
                </button>
                <button
                  type="button"
                  className="id2-btn id2-btn-primary id2-btn-sm"
                  onClick={() => goToStep(safeIndex + 1)}
                  disabled={safeIndex >= steps.length - 1}
                >
                  {tx('Next →', '次へ →')}
                </button>
              </div>
            </>
          )}

          {showAllSteps && (
            <div className="id2-stack-sm">
              {steps.map((step, idx) => (
                <article key={step.id || `step-all-${idx}`} className="id2-panel id2-stack-sm">
                  {renderStepBody(step, idx, true)}
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {stepsReady && (reachedEnd || showAllSteps || safeIndex === steps.length - 1) && (
        <>
          {hasText(takeaway) && (
            <div className="id2-callout">
              <span className="id2-overline">
                {tx('Synthesis takeaway', '要点のまとめ')}
              </span>
              <p lang="en">{takeaway}</p>
            </div>
          )}

          {hasCalibration && (
            <div className="id2-lab-subpanel">
              <div className="id2-row-between">
                <span className="id2-overline">
                  {tx('After unpacking: Re-rate your understanding (1 to 7)', '分解後の再評価 (1-7)')}
                </span>
                {postRating !== null && (
                  <span className="id2-tag is-accent id2-mono">
                    {tx(`Post: ${postRating} / 7`, `分解後: ${postRating} / 7`)}
                  </span>
                )}
              </div>
              <p className="id2-prose-text">
                {tx(
                  'After walking through each link, how clearly could you explain this mechanism from memory without notes?',
                  '各ステップを確認した今、メモを見ずに仕組みを説明できる度合いは1から7でどのくらいですか？',
                )}
              </p>
              <div className="id2-chip-row" role="group" aria-label={tx('Post-unpacking confidence 1 to 7', '分解後の確信度 1から7')}>
                <span className="id2-muted">{tx('1: Hazy', '1: 曖昧')}</span>
                {ratingScale.map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={`id2-chip id2-mono${postRating === n ? ' is-selected' : ''}`}
                    aria-pressed={postRating === n}
                    onClick={() => setPostRating(n)}
                  >
                    {n}
                  </button>
                ))}
                <span className="id2-muted">{tx('7: Clear', '7: 明確')}</span>
              </div>

              {shift !== null && (
                <div className="id2-callout is-epistemic" aria-live="polite">
                  <div className="id2-badge-row">
                    <span className="id2-tag id2-mono">
                      {tx(`Before: ${preRating}/7`, `前: ${preRating}/7`)} → {tx(`After: ${postRating}/7`, `後: ${postRating}/7`)}
                    </span>
                    <span className="id2-tag is-accent id2-mono">
                      {tx('Shift:', '変化:')} {shift > 0 ? `+${shift}` : `${shift}`}
                    </span>
                  </div>
                  <p>
                    {shift < 0
                      ? tx(
                          'Your rating dropped after unpacking. That is the Illusion of Explanatory Depth (Rozenblit & Keil) dissolving: spotting hidden causal gaps is the beginning of real clarity.',
                          '分解後に評価が下がりました。これこそ「説明深度の錯覚」が解けたサインです。曖昧なつなぎ目に気づくことが本当の理解の出発点になります。',
                        )
                      : shift === 0
                        ? tx(
                            'Your estimate held steady. Pick the single middle link that feels easiest to gloss over aloud, and try explaining it in plain speech.',
                            '評価は変わりませんでした。声に出すと曖昧になりやすい途中のステップを1つ選び、自分の言葉で説明してみてください。',
                          )
                        : tx(
                            'Your confidence rose after inspecting the chain. Guard against reading fluency by closing the steps and reconstructing the middle transition aloud.',
                            '確認後に理解の手応えが上がりました。読んだ直後の流暢さの錯覚を防ぐため、画面を閉じて途中の因果を声に出して再現してみましょう。',
                          )}
                  </p>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 3. Layered X-Ray / Surgery Workbench
 * ---------------------------------------------------------------------- */
function LayeredXrayWidget({ data, tx }) {
  const cases = asArray(data?.cases).length > 0
    ? asArray(data.cases)
    : hasText(data?.original || data?.statement || data?.surface)
      ? [data]
      : []

  const [activeCaseIdx, setActiveCaseIdx] = useState(0)
  const [revealedLayers, setRevealedLayers] = useState({})
  const [revealedUpgrades, setRevealedUpgrades] = useState({})

  if (cases.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeIdx = Math.min(activeCaseIdx, cases.length - 1)
  const current = cases[safeIdx]
  const caseKey = current.id || `case-${safeIdx}`
  const layers = asArray(current.layers)
  const openSet = revealedLayers[caseKey] || {}
  const openCount = layers.filter((_, i) => Boolean(openSet[i])).length
  const allOpen = layers.length > 0 && openCount === layers.length
  const upgradeOpen = Boolean(revealedUpgrades[caseKey])

  const originalText = current.original || current.statement || current.surface || ''
  const upgradedText = current.upgraded || current.recalibratedStatement || current.refined || ''
  const boundaryText = current.boundaryNote || current.takeaway || ''

  const toggleLayer = (idx) => {
    setRevealedLayers((prev) => ({
      ...prev,
      [caseKey]: { ...(prev[caseKey] || {}), [idx]: !(prev[caseKey] || {})[idx] },
    }))
  }

  const toggleAllLayers = () => {
    const nextState = {}
    if (!allOpen) layers.forEach((_, i) => { nextState[i] = true })
    setRevealedLayers((prev) => ({ ...prev, [caseKey]: nextState }))
  }

  return (
    <div className="id2-stack">
      {cases.length > 1 && (
        <div className="id2-task-tabs" role="group" aria-label={tx('Select case', 'ケースを選択')}>
          {cases.map((item, idx) => (
            <button
              key={item.id || `case-pill-${idx}`}
              type="button"
              className={`id2-task-tab${idx === safeIdx ? ' is-active' : ''}`}
              aria-pressed={idx === safeIdx}
              onClick={() => setActiveCaseIdx(idx)}
              lang="en"
            >
              {item.title || `Case ${idx + 1}`}
            </button>
          ))}
        </div>
      )}

      <div className="id2-panel id2-stack-xs">
        <div className="id2-row-between">
          <span className="id2-overline">{tx('Original statement', '元の表現・主張')}</span>
          {hasText(current.method) && <span className="id2-tag" lang="en">{current.method}</span>}
        </div>
        <p className="id2-quote-excerpt" lang="en">{originalText}</p>
      </div>

      {layers.length > 0 && (
        <div className="id2-stack-sm">
          <div className="id2-row-between">
            <span className="id2-muted">
              {tx(
                `Diagnostic layers peeled: ${openCount} of ${layers.length}`,
                `開いた診断レイヤー: ${layers.length}層中 ${openCount}層`,
              )}
            </span>
            <button type="button" className="id2-btn id2-btn-sm" onClick={toggleAllLayers}>
              {allOpen ? tx('Collapse all layers', 'すべて閉じる') : tx('Reveal all layers', '全レイヤーを開く')}
            </button>
          </div>

          <div className="id2-step-list">
            {layers.map((layer, idx) => {
              const isOpen = Boolean(openSet[idx])
              const label = layer.label || layer.name || `Layer ${idx + 1}`
              const finding = layer.finding || layer.issue || layer.diagnosis || ''
              const fix = layer.fix || layer.repair || layer.action || ''
              const question = layer.question || layer.auditQuestion || ''
              const content = layer.content || layer.text || ''
              const insight = layer.insight || ''
              const tone = layer.tone || ''
              const toneBadgeClass = tone === 'warn' ? 'is-crimson' : tone === 'good' ? 'is-sage' : 'is-accent'

              return (
                <div key={layer.id || `layer-${caseKey}-${idx}`} className="id2-step-item">
                  <button
                    type="button"
                    className="id2-step-toggle"
                    aria-expanded={isOpen}
                    onClick={() => toggleLayer(idx)}
                  >
                    <div className="id2-step-toggle-head">
                      <div className="id2-badge-row">
                        <span className={`id2-tag id2-mono ${tone ? toneBadgeClass : ''}`}>{padTwo(idx)}</span>
                        <strong lang="en">{label}</strong>
                        {hasText(layer.badge) && <span className="id2-tag" lang="en">{layer.badge}</span>}
                      </div>
                      <span className="id2-step-toggle-action">
                        {isOpen ? tx('Hide', '閉じる') : tx('Peel layer', 'レイヤーを開く')}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="id2-step-why id2-stack-sm">
                      {hasText(question) && (
                        <p className="id2-prose-text" lang="en">
                          <strong>{question}</strong>
                        </p>
                      )}

                      {(hasText(finding) || hasText(fix)) && (
                        <div className={hasText(finding) && hasText(fix) ? 'id2-quadrant-grid' : undefined}>
                          {hasText(finding) && (
                            <div className="id2-quadrant-cell is-trap">
                              <span className="id2-overline">
                                {tx('X-ray finding', '診断で見える問題')}
                              </span>
                              <p className="id2-prose-text" lang="en">{finding}</p>
                            </div>
                          )}
                          {hasText(fix) && (
                            <div className="id2-quadrant-cell is-sound">
                              <span className="id2-overline">
                                {tx('Targeted fix', '具体的な修正')}
                              </span>
                              <p className="id2-prose-text" lang="en">{fix}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {hasText(content) && (
                        <div
                          className={`id2-callout ${
                            tone === 'warn' ? 'is-warning' : tone === 'good' ? 'is-sage' : 'is-epistemic'
                          }`}
                        >
                          <p lang="en">{content}</p>
                        </div>
                      )}

                      {hasText(insight) && (
                        <div className="id2-callout">
                          <span className="id2-overline">
                            {tx('Diagnostic insight', '見えてくる本質')}
                          </span>
                          <p lang="en">{insight}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {(hasText(upgradedText) || hasText(boundaryText)) && (
        <div className="id2-stack-sm">
          <div>
            <button
              type="button"
              className={`id2-btn id2-btn-sm ${allOpen ? 'id2-btn-primary' : 'id2-btn-secondary'}`}
              aria-expanded={upgradeOpen}
              onClick={() => setRevealedUpgrades((prev) => ({ ...prev, [caseKey]: !prev[caseKey] }))}
            >
              {upgradeOpen
                ? tx('Hide upgraded formulation', '改善案を隠す')
                : tx('Reveal upgraded formulation & guardrail', '改善案と境界条件を見る')}
            </button>
          </div>

          {upgradeOpen && (
            <div className="id2-stack-sm" aria-live="polite">
              {hasText(upgradedText) && (
                <div className="id2-callout">
                  <span className="id2-overline">{tx('Upgraded formulation', '改善された表現')}</span>
                  <p lang="en">{upgradedText}</p>
                </div>
              )}
              {hasText(boundaryText) && (
                <div className="id2-callout is-warning">
                  <span className="id2-overline">
                    {tx('Boundary guardrail', '適用境界・注意点')}
                  </span>
                  <p lang="en">{boundaryText}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 4. Premise-Flip Question & Reframing Studio
 * ---------------------------------------------------------------------- */
function ReframingStudioWidget({ data, tx }) {
  const cases = asArray(data?.cases)
  const [activeIdx, setActiveIdx] = useState(0)
  const [compareAll, setCompareAll] = useState(false)
  const [stageByCase, setStageByCase] = useState({})
  const reframeIdPrefix = useId()

  if (cases.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeIdx = Math.min(activeIdx, cases.length - 1)
  const caseIds = cases.map((_, idx) => idx)
  const item = cases[safeIdx]
  const caseKey = item.id || `reframe-${safeIdx}`
  const stage = stageByCase[caseKey] ?? 1
  const flawed = item.flawedQuestion || item.originalQuestion || item.original || ''
  const reframed = item.reframedQuestion || item.reframed || ''
  const openedPaths = asArray(item.unlockedOptions)
  const diagnosticQuestions = asArray(item.diagnosticQuestions)
  const showPremise = compareAll || stage >= 2
  const showReframe = compareAll || stage >= 3

  const setStage = (next) => setStageByCase((prev) => ({ ...prev, [caseKey]: next }))

  return (
    <div className="id2-stack">
      <div className="id2-row-between">
        {cases.length > 1 ? (
          <div className="id2-task-tabs" role="tablist" aria-label={tx('Reframing cases', 'リフレーミング事例')}>
            {cases.map((c, idx) => {
              const isSelected = idx === safeIdx
              return (
                <button
                  key={c.id || `rf-${idx}`}
                  type="button"
                  role="tab"
                  id={`${reframeIdPrefix}-tab-${idx}`}
                  aria-selected={isSelected}
                  aria-controls={`${reframeIdPrefix}-panel-${idx}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`id2-task-tab${isSelected ? ' is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleTablistKeyDown(e, caseIds, safeIdx, setActiveIdx)}
                  lang="en"
                >
                  {c.title || c.domain || `Case ${idx + 1}`}
                </button>
              )
            })}
          </div>
        ) : (
          <span
            className="id2-tag is-accent"
            lang={hasText(item.title || item.domain) ? 'en' : undefined}
          >
            {item.title || item.domain || tx('Case study', '事例')}
          </span>
        )}

        <button
          type="button"
          className="id2-btn id2-btn-sm"
          aria-pressed={compareAll}
          onClick={() => setCompareAll((prev) => !prev)}
        >
          {compareAll
            ? tx('Step through progressively', '段階表示に戻す')
            : tx('Show all 3 stages', '3段階をすべて表示')}
        </button>
      </div>

      <div
        className="id2-stack-sm"
        role={cases.length > 1 ? 'tabpanel' : undefined}
        id={cases.length > 1 ? `${reframeIdPrefix}-panel-${safeIdx}` : undefined}
        aria-labelledby={cases.length > 1 ? `${reframeIdPrefix}-tab-${safeIdx}` : undefined}
      >
        <div className="id2-panel id2-stack-xs">
          <div className="id2-row-between">
            <span className="id2-overline">{tx('1. Original frame', '1. 元の問い・枠組み')}</span>
            <div className="id2-badge-row">
              {hasText(item.domain) && <span className="id2-tag" lang="en">{item.domain}</span>}
              {hasText(item.flawType) && <span className="id2-tag is-crimson" lang="en">{item.flawType}</span>}
            </div>
          </div>
          <p className="id2-quote-excerpt" lang="en">{flawed}</p>
          {!compareAll && stage === 1 && (
            <div>
              <button type="button" className="id2-btn id2-btn-primary id2-btn-sm" onClick={() => setStage(2)}>
                {tx('Expose hidden premise', '隠れた前提を暴く')}
              </button>
            </div>
          )}
        </div>

        {showPremise && (
          <div className="id2-callout is-epistemic id2-stack-xs" aria-live="polite">
            <span className="id2-overline">
              {tx('2. Hidden premise exposed', '2. 隠れた前提の露出')}
            </span>
            {hasText(item.hiddenPremise) && (
              <p><strong lang="en">{item.hiddenPremise}</strong></p>
            )}
            {hasText(item.whyItFails) && <p lang="en">{item.whyItFails}</p>}
            {diagnosticQuestions.length > 0 && (
              <div className="id2-stack-xs">
                <span className="id2-overline">
                  {tx('Diagnostic questions', '前提を揺さぶる検証質問')}
                </span>
                <ul className="id2-clean-list">
                  {diagnosticQuestions.map((q, idx) => (
                    <li key={`dq-${caseKey}-${idx}`} lang="en">{textOf(q)}</li>
                  ))}
                </ul>
              </div>
            )}
            {!compareAll && stage === 2 && (
              <div>
                <button type="button" className="id2-btn id2-btn-primary id2-btn-sm" onClick={() => setStage(3)}>
                  {tx('Flip the premise → Reframed question', '前提を反転して問いを再設計 →')}
                </button>
              </div>
            )}
          </div>
        )}

        {showReframe && (
          <div className="id2-stack-sm" aria-live="polite">
            <div className="id2-callout id2-stack-xs">
              <span className="id2-overline">{tx('3. Reframed question', '3. 再設計された問い')}</span>
              <p className="id2-quote-excerpt" lang="en">{reframed}</p>
              {hasText(item.whyItWorks) && (
                <p className="id2-prose-text" lang="en">{item.whyItWorks}</p>
              )}
            </div>

            {hasText(item.alternativeReframe) && (
              <div className="id2-panel">
                <span className="id2-overline">{tx('Alternative reframe angle', '別の角度からの再設計')}</span>
                <p className="id2-prose-text" lang="en">{item.alternativeReframe}</p>
              </div>
            )}

            {openedPaths.length > 0 && (
              <div className="id2-panel">
                <span className="id2-overline">{tx('Newly opened solution paths', '新しく開かれた解決の道筋')}</span>
                <ul className="id2-clean-list">
                  {openedPaths.map((opt, idx) => (
                    <li key={`opt-${caseKey}-${idx}`} lang="en">{textOf(opt)}</li>
                  ))}
                </ul>
              </div>
            )}

            {hasText(item.caution) && (
              <div className="id2-trap-box">
                <h4>{tx('Reframing guardrail', '注意点（過剰適用を防ぐ）')}</h4>
                <p lang="en">{item.caution}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 5. Dennett "Turn the Knobs" Thought Experiment Lab
 * ---------------------------------------------------------------------- */
function ThoughtExperimentWidget({ data, tx }) {
  const experiments = asArray(data?.experiments).length > 0
    ? asArray(data.experiments)
    : asArray(data?.cases)

  const [activeIdx, setActiveIdx] = useState(0)
  const [turnedKnobs, setTurnedKnobs] = useState({})

  if (experiments.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeIdx = Math.min(activeIdx, experiments.length - 1)
  const exp = experiments[safeIdx]
  const expKey = exp.id || `exp-${safeIdx}`
  const knobs = asArray(exp.knobs)
  const activeMap = turnedKnobs[expKey] || {}
  const activeKnobs = knobs
    .map((knob, idx) => ({ knob, idx }))
    .filter(({ idx }) => Boolean(activeMap[idx]))

  const sourceLabel = exp.source || exp.thinker || ''
  const baselineText = exp.baselineIntuition || exp.defaultIntuition || ''
  const takeawayText = exp.dennettTakeaway || exp.takeaway || ''

  const toggleKnob = (idx) => {
    setTurnedKnobs((prev) => ({
      ...prev,
      [expKey]: { ...(prev[expKey] || {}), [idx]: !(prev[expKey] || {})[idx] },
    }))
  }

  return (
    <div className="id2-stack">
      {experiments.length > 1 && (
        <div className="id2-task-tabs" role="group" aria-label={tx('Select thought experiment', '思考実験を選択')}>
          {experiments.map((item, idx) => (
            <button
              key={item.id || `exp-pill-${idx}`}
              type="button"
              className={`id2-task-tab${idx === safeIdx ? ' is-active' : ''}`}
              aria-pressed={idx === safeIdx}
              onClick={() => setActiveIdx(idx)}
              lang="en"
            >
              {item.title || `Experiment ${idx + 1}`}
            </button>
          ))}
        </div>
      )}

      <div className="id2-panel id2-stack-sm">
        <div className="id2-row-between">
          <strong className="id2-subhead" lang="en">{exp.title || ''}</strong>
          <div className="id2-badge-row">
            {hasText(sourceLabel) && <span className="id2-tag" lang="en">{sourceLabel}</span>}
            {hasText(exp.targetConcept) && <span className="id2-tag is-accent" lang="en">{exp.targetConcept}</span>}
          </div>
        </div>
        {hasText(exp.setup) && (
          <div className="id2-stack-xs">
            <span className="id2-overline">{tx('The setup', '思考実験の設定')}</span>
            <p className="id2-prose-text" lang="en">{exp.setup}</p>
          </div>
        )}
        {hasText(baselineText) && (
          <div className="id2-callout">
            <span className="id2-overline">{tx('Baseline intuition', '初期直感')}</span>
            <p lang="en">{baselineText}</p>
          </div>
        )}
        {hasText(exp.hiddenAssumption) && (
          <p className="id2-muted">
            <strong>{tx('Target assumption under test:', '検証対象の隠れた前提:')}</strong>{' '}
            <span lang="en">{exp.hiddenAssumption}</span>
          </p>
        )}
      </div>

      {knobs.length > 0 && (
        <div className="id2-stack-sm">
          <div className="id2-row-between">
            <span className="id2-overline">
              {tx('Turn the parameter knobs (click to toggle)', '条件ノブを回して直感の耐久性を試す')}
            </span>
            <button
              type="button"
              className="id2-btn id2-btn-sm"
              onClick={() => setTurnedKnobs((prev) => ({ ...prev, [expKey]: {} }))}
              disabled={activeKnobs.length === 0}
            >
              {tx('Reset knobs', 'ノブを戻す')}
            </button>
          </div>

          <div className="id2-knob-grid">
            {knobs.map((knob, idx) => {
              const isOn = Boolean(activeMap[idx])
              return (
                <button
                  key={knob.id || `knob-${expKey}-${idx}`}
                  type="button"
                  className={`id2-knob-card${isOn ? ' is-active' : ''}`}
                  aria-pressed={isOn}
                  onClick={() => toggleKnob(idx)}
                >
                  <span className={`id2-tag id2-mono ${isOn ? 'is-accent' : ''}`}>
                    {isOn ? tx('Active', 'オン') : tx('Baseline', 'オフ')}
                  </span>
                  <strong lang="en">{knob.label || knob.name || `Knob ${idx + 1}`}</strong>
                </button>
              )
            })}
          </div>

          <div className="id2-stack-sm" aria-live="polite">
            {activeKnobs.length === 0 ? (
              <p className="id2-muted">
                {tx(
                  'Toggle any parameter knob above to see how the intuition flips and what hidden premise was doing the work.',
                  '上の条件ノブを1つ以上オンにすると、どの直感が反転し、どんな隠れた前提が働いていたかが表示されます。',
                )}
              </p>
            ) : (
              activeKnobs.map(({ knob, idx }) => {
                const changeText = knob.change || knob.setting || knob.tweak || ''
                const flipsText = knob.whatFlips || knob.effect || knob.result || ''
                const exposedText = knob.hiddenAssumptionExposed || knob.premiseExposed || knob.assumption || ''
                return (
                  <article key={knob.id || `readout-${expKey}-${idx}`} className="id2-panel id2-stack-xs">
                    <strong lang="en">{knob.label || knob.name}</strong>
                    {hasText(changeText) && (
                      <p className="id2-prose-text">
                        <strong>{tx('Parameter change:', '変更条件:')}</strong>{' '}
                        <span lang="en">{changeText}</span>
                      </p>
                    )}
                    {hasText(flipsText) && (
                      <p className="id2-prose-text">
                        <strong>{tx('What flips:', '反転する直感:')}</strong>{' '}
                        <span lang="en">{flipsText}</span>
                      </p>
                    )}
                    {hasText(exposedText) && (
                      <div className="id2-callout is-epistemic">
                        <span className="id2-overline">
                          {tx('Hidden assumption exposed', '露呈した隠れた前提')}
                        </span>
                        <p lang="en">{exposedText}</p>
                      </div>
                    )}
                  </article>
                )
              })
            )}
          </div>
        </div>
      )}

      {hasText(takeawayText) && (
        <div className="id2-callout">
          <span className="id2-overline">
            {tx('Dennett intuition-pump takeaway', 'デネット式ノブ検証の要点')}
          </span>
          <p lang="en">{takeawayText}</p>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 6. Interactive Sentence Removal Test
 * ---------------------------------------------------------------------- */
function RemovalTestWidget({ data, tx }) {
  const sentences = asArray(data?.sentences)
  const [removedMap, setRemovedMap] = useState({})
  const [lastTouchedId, setLastTouchedId] = useState(null)

  if (sentences.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const toggleSentence = (id) => {
    setRemovedMap((prev) => ({ ...prev, [id]: !prev[id] }))
    setLastTouchedId(id)
  }

  const removedList = sentences.filter((s, idx) => Boolean(removedMap[s.id || `s-${idx}`]))
  const brokenList = removedList.filter((s) => Boolean(s.loadBearing))
  const trimmedList = removedList.filter((s) => !s.loadBearing)
  const activeCount = sentences.length - removedList.length
  const lastSentence = lastTouchedId
    ? sentences.find((s, idx) => (s.id || `s-${idx}`) === lastTouchedId)
    : null
  const lastIsRemoved = lastTouchedId ? Boolean(removedMap[lastTouchedId]) : false

  return (
    <div className="id2-stack">
      {(hasText(data?.passageTitle) || hasText(data?.intro)) && (
        <div className="id2-stack-xs">
          {hasText(data?.passageTitle) && (
            <strong className="id2-subhead" lang="en">{data.passageTitle}</strong>
          )}
          {hasText(data?.intro) && <p className="id2-muted" lang="en">{data.intro}</p>}
        </div>
      )}

      <div className="id2-row-between">
        <span className="id2-muted">
          {tx(
            `Active: ${activeCount} of ${sentences.length} (${removedList.length} removed)`,
            `有効な文: ${sentences.length}文中 ${activeCount}文 (${removedList.length}文を削除中)`,
          )}
        </span>
        <button
          type="button"
          className="id2-btn id2-btn-sm"
          onClick={() => { setRemovedMap({}); setLastTouchedId(null) }}
          disabled={removedList.length === 0}
        >
          {tx('Restore all sentences', 'すべての文を戻す')}
        </button>
      </div>

      <div className="id2-stack-xs" role="group" aria-label={tx('Click sentences to toggle removal', '文をクリックして削除を切り替え')}>
        {sentences.map((s, idx) => {
          const sId = s.id || `s-${idx}`
          const isRemoved = Boolean(removedMap[sId])
          let cls = 'id2-removal-sentence'
          if (isRemoved) {
            cls += s.loadBearing ? ' is-removed is-load-bearing' : ' is-removed is-trim'
          }
          return (
            <button
              key={sId}
              type="button"
              className={cls}
              aria-pressed={isRemoved}
              onClick={() => toggleSentence(sId)}
            >
              <span className="id2-removal-copy">
                <span className="id2-mono">
                  {s.number != null ? String(s.number).padStart(2, '0') : padTwo(idx)}
                </span>
                <span lang="en">{textOf(s.text)}</span>
              </span>
              {isRemoved && (
                <span className={`id2-tag ${s.loadBearing ? 'is-crimson' : 'is-sage'}`}>
                  {s.loadBearing ? tx('Load-bearing removed', '支柱欠落') : tx('Optional trimmed', '補助削除')}
                </span>
              )}
            </button>
          )
        })}
      </div>

      <div
        className={`id2-callout ${
          brokenList.length > 0 ? 'is-warning' : trimmedList.length > 0 ? 'is-sage' : 'is-epistemic'
        }`}
        aria-live="polite"
      >
        <span className="id2-overline">
          {tx('Live structural readout', '論理構造のリアルタイム診断')}
        </span>
        <p>
          <strong>
            {brokenList.length > 0
              ? tx(
                  `Load-bearing chain broken (${brokenList.length} essential link${brokenList.length > 1 ? 's' : ''} removed).`,
                  `論理の支柱が欠落しています (必須要素 ${brokenList.length}件が欠如)。`,
                )
              : trimmedList.length > 0
                ? tx(
                    `Argument chain intact (${trimmedList.length} optional support sentence${trimmedList.length > 1 ? 's' : ''} trimmed without breaking logical validity).`,
                    `論理の連鎖は維持されています (任意の補強文 ${trimmedList.length}件のみ削除)。`,
                  )
                : tx(
                    'All sentences active. Click any sentence above to test whether removing it breaks the argument or only trims optional support.',
                    'すべての文が有効です。上の文をクリックし、削っても論理が保たれるか試してみましょう。',
                  )}
          </strong>
        </p>

        {lastSentence && (
          <div className="id2-hairline-section id2-stack-xs">
            <div className="id2-badge-row">
              <span className="id2-tag" lang="en">
                {lastSentence.roleLabel || lastSentence.role || tx('Role', '役割')}
              </span>
              <span className={`id2-tag ${lastSentence.loadBearing ? 'is-crimson' : 'is-sage'}`}>
                {lastSentence.loadBearing
                  ? tx('Load-bearing', '必須の支柱')
                  : tx('Optional support', '任意の補強')}
              </span>
              <span className="id2-muted">
                {lastIsRemoved ? tx('Removed', '削除中') : tx('Restored', '復元済み')}
              </span>
            </div>
            {hasText(lastSentence.removalEffect || lastSentence.ifRemoved || lastSentence.effect) && (
              <p lang="en">{lastSentence.removalEffect || lastSentence.ifRemoved || lastSentence.effect}</p>
            )}
          </div>
        )}

        {brokenList.length > 1 && (
          <ul className="id2-clean-list">
            {brokenList.map((s, idx) => (
              <li key={`broken-${s.id || idx}`}>
                <strong lang="en">{s.roleLabel || s.role || `Sentence ${idx + 1}`}:</strong>{' '}
                <span lang="en">{s.removalEffect || s.ifRemoved || s.effect || ''}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 7. 4-Stage Progressive Compression Workbench
 * ---------------------------------------------------------------------- */
function CompressionStudioWidget({ data, tx }) {
  const walkthroughs = asArray(data?.walkthroughs).length > 0
    ? asArray(data.walkthroughs)
    : asArray(data?.cases)

  const [activeWalkthrough, setActiveWalkthrough] = useState(0)
  const [activeStage, setActiveStage] = useState(0)
  const [compareDraft0, setCompareDraft0] = useState(false)
  const compIdPrefix = useId()

  if (walkthroughs.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeW = Math.min(activeWalkthrough, walkthroughs.length - 1)
  const wt = walkthroughs[safeW]
  const stages = asArray(wt.stages)

  if (stages.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeS = Math.min(activeStage, stages.length - 1)
  const wtIds = walkthroughs.map((_, idx) => idx)
  const stageIds = stages.map((_, idx) => idx)
  const selectWalkthrough = (idx) => {
    setActiveWalkthrough(idx)
    setActiveStage(0)
  }
  const draft0 = stages[0]
  const stage = stages[safeS]
  const baseWords = Number(draft0.wordCount) || countWords(draft0.text) || 1
  const currWords = Number(stage.wordCount) || countWords(stage.text)
  const pct = Math.max(4, Math.min(100, Math.round((currWords / baseWords) * 100)))
  const isOver = Boolean(stage.isOverCompressed)
  const analysisText = stage.analysis || stage.note || ''

  return (
    <div className="id2-stack">
      {walkthroughs.length > 1 && (
        <div className="id2-task-tabs" role="tablist" aria-label={tx('Compression walkthroughs', '圧縮ウォークスルー')}>
          {walkthroughs.map((w, idx) => {
            const isSelected = idx === safeW
            return (
              <button
                key={w.id || `wt-${idx}`}
                type="button"
                role="tab"
                id={`${compIdPrefix}-wt-tab-${idx}`}
                aria-selected={isSelected}
                aria-controls={`${compIdPrefix}-wt-panel-${idx}`}
                tabIndex={isSelected ? 0 : -1}
                className={`id2-task-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => selectWalkthrough(idx)}
                onKeyDown={(e) => handleTablistKeyDown(e, wtIds, safeW, selectWalkthrough)}
                lang="en"
              >
                {w.domain ? `${w.domain}: ${w.title || ''}` : w.title || `Walkthrough ${idx + 1}`}
              </button>
            )
          })}
        </div>
      )}

      <div
        className="id2-stack-sm"
        role={walkthroughs.length > 1 ? 'tabpanel' : undefined}
        id={walkthroughs.length > 1 ? `${compIdPrefix}-wt-panel-${safeW}` : undefined}
        aria-labelledby={walkthroughs.length > 1 ? `${compIdPrefix}-wt-tab-${safeW}` : undefined}
      >
        {hasText(wt.anchor) && (
          <div className="id2-badge-row">
            <span className="id2-tag" lang="en">{wt.anchor}</span>
          </div>
        )}

        <div className="id2-chip-row" role="tablist" aria-label={tx('Compression stages', '圧縮ステージ')}>
          {stages.map((st, idx) => {
            const active = idx === safeS
            const warn = Boolean(st.isOverCompressed)
            let cls = 'id2-chip'
            if (active) cls += warn ? ' is-caution' : ' is-selected'
            else if (warn) cls += ' is-caution'
            return (
              <button
                key={st.id || `stage-${idx}`}
                type="button"
                role="tab"
                id={`${compIdPrefix}-stage-tab-${idx}`}
                aria-selected={active}
                aria-controls={`${compIdPrefix}-stage-panel-${idx}`}
                tabIndex={active ? 0 : -1}
                className={cls}
                onClick={() => setActiveStage(idx)}
                onKeyDown={(e) => handleTablistKeyDown(e, stageIds, safeS, setActiveStage)}
              >
                <span lang="en">{st.label || `Stage ${idx}`}</span>{' '}
                <span className="id2-mono">({Number(st.wordCount) || countWords(st.text)}{tx('w', '語')})</span>
              </button>
            )
          })}
        </div>

        <div
          className="id2-stack-sm"
          role="tabpanel"
          id={`${compIdPrefix}-stage-panel-${safeS}`}
          aria-labelledby={`${compIdPrefix}-stage-tab-${safeS}`}
        >
          <div className="id2-compression-bar" aria-label={tx('Proportional word count bar', '初稿比の語数バー')}>
            <div className="id2-row-between">
              <span className="id2-muted">
                {tx(`Length vs. Draft 0 (${baseWords} words)`, `初稿 (${baseWords}語) に対する長さ`)}
              </span>
              <span className={`id2-tag id2-mono ${isOver ? 'is-crimson' : 'is-accent'}`}>
                {currWords} {tx('words', '語')}{hasText(stage.delta) ? ` (${stage.delta})` : ''}
              </span>
            </div>
            <progress
              className="id2-progress-meter"
              value={pct}
              max={100}
              aria-hidden="true"
            />
          </div>

          <div className="id2-stack-sm" aria-live="polite">
            {isOver && (
              <div className="id2-overcompress-alert" role="alert">
                <strong>
                  {tx('Over-Compression Distortion Alert: ', '過剰圧縮による歪み警告: ')}
                </strong>
                <span>
                  {tx(
                    'This pass crossed the boundary from earned simplicity into distortion. Crucial scope, mechanism, or trade-offs were stripped away.',
                    '重要な適用範囲・仕組み・トレードオフまで削り落としています。',
                  )}
                </span>
              </div>
            )}

            <div className="id2-row-between">
              <strong className="id2-subhead" lang="en">{stage.label || ''}</strong>
              {safeS > 0 && (
                <button
                  type="button"
                  className="id2-btn id2-btn-sm"
                  aria-pressed={compareDraft0}
                  onClick={() => setCompareDraft0((prev) => !prev)}
                >
                  {compareDraft0 ? tx('Hide Draft 0', '初稿を隠す') : tx('Compare with Draft 0', '初稿と比較')}
                </button>
              )}
            </div>

            <div className={compareDraft0 && safeS > 0 ? 'id2-quadrant-grid' : undefined}>
              {compareDraft0 && safeS > 0 && (
                <div className="id2-quadrant-cell">
                  <span className="id2-overline">
                    <span lang="en">{draft0.label || 'Draft 0'}</span> ({baseWords} {tx('words', '語')})
                  </span>
                  <p className="id2-prose-text" lang="en">{textOf(draft0.text)}</p>
                </div>
              )}
              <div className={`id2-quadrant-cell${isOver ? ' is-trap' : ' is-sound'}`}>
                <span className="id2-overline">
                  {tx('Formulation at this pass', 'この段階の表現')}
                </span>
                <p className="id2-quote-excerpt" lang="en">{textOf(stage.text)}</p>
              </div>
            </div>

            {hasText(analysisText) && (
              <div className={`id2-callout ${isOver ? 'is-warning' : 'is-epistemic'}`}>
                <span className="id2-overline">
                  {isOver
                    ? tx('What truth, scope, or trade-off broke', '何が削れて歪んだか')
                    : tx('What changed and why', '変更点とその理由')}
                </span>
                <p lang="en">{analysisText}</p>
              </div>
            )}
          </div>
        </div>

        <div className="id2-row-between">
          <button
            type="button"
            className="id2-btn id2-btn-secondary id2-btn-sm"
            onClick={() => setActiveStage(Math.max(0, safeS - 1))}
            disabled={safeS === 0}
          >
            {tx('← Previous pass', '← 前の段階')}
          </button>
          <button
            type="button"
            className="id2-btn id2-btn-primary id2-btn-sm"
            onClick={() => setActiveStage(Math.min(stages.length - 1, safeS + 1))}
            disabled={safeS >= stages.length - 1}
          >
            {tx('Next pass →', '次の段階 →')}
          </button>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 8. Conceptual Distinction Matrix
 * ---------------------------------------------------------------------- */
function DistinctionMatrixWidget({ data, tx }) {
  const pairs = asArray(data?.pairs).length > 0 ? asArray(data.pairs) : asArray(data?.items)
  const [activeIdx, setActiveIdx] = useState(0)
  const [openTraps, setOpenTraps] = useState({})

  if (pairs.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeIdx = Math.min(activeIdx, pairs.length - 1)
  const pair = pairs[safeIdx]
  const pairKey = pair.id || `pair-${safeIdx}`
  const trapOpen = Boolean(openTraps[pairKey])
  const criterionText = pair.criterion || pair.axis || ''
  const trapText = pair.confusionTrap || pair.trap || ''

  return (
    <div className="id2-stack">
      {pairs.length > 1 && (
        <div className="id2-chip-row" role="group" aria-label={tx('Select conceptual pair', '概念ペアを選択')}>
          {pairs.map((p, idx) => (
            <button
              key={p.id || `pair-chip-${idx}`}
              type="button"
              className={`id2-chip${idx === safeIdx ? ' is-selected' : ''}`}
              aria-pressed={idx === safeIdx}
              onClick={() => setActiveIdx(idx)}
              lang="en"
            >
              {textOf(p.left)} vs. {textOf(p.right)}
            </button>
          ))}
        </div>
      )}

      <div className="id2-stack-sm" aria-live="polite">
        <div className="id2-distinction-grid">
          <div className="id2-quadrant-cell">
            <span className="id2-overline">{tx('Concept A', '概念 A')}</span>
            <strong className="id2-subhead" lang="en">{textOf(pair.left)}</strong>
            {hasText(pair.leftDef) && (
              <p className="id2-prose-text" lang="en">{pair.leftDef}</p>
            )}
          </div>
          <div className="id2-quadrant-cell">
            <span className="id2-overline">{tx('Concept B', '概念 B')}</span>
            <strong className="id2-subhead" lang="en">{textOf(pair.right)}</strong>
            {hasText(pair.rightDef) && (
              <p className="id2-prose-text" lang="en">{pair.rightDef}</p>
            )}
          </div>
        </div>

        {hasText(pair.anchor) && (
          <div className="id2-badge-row">
            <span className="id2-tag" lang="en">{pair.anchor}</span>
          </div>
        )}

        {hasText(criterionText) && (
          <div className="id2-panel">
            <span className="id2-overline">{tx('Operational criterion', '見分ける実践基準')}</span>
            <p className="id2-prose-text" lang="en">{criterionText}</p>
          </div>
        )}

        {hasText(pair.example) && (
          <div className="id2-callout">
            <span className="id2-overline">
              {tx('Example in action', '具体例での違い')}
            </span>
            <p lang="en">{pair.example}</p>
          </div>
        )}

        {hasText(trapText) && (
          <div className="id2-stack-xs">
            <div>
              <button
                type="button"
                className="id2-btn id2-btn-secondary id2-btn-sm"
                aria-expanded={trapOpen}
                onClick={() => setOpenTraps((prev) => ({ ...prev, [pairKey]: !prev[pairKey] }))}
              >
                {trapOpen
                  ? tx('Hide confusion trap', '混同の罠を閉じる')
                  : tx('Inspect confusion trap', '混同の罠を確認')}
              </button>
            </div>
            {trapOpen && (
              <div className="id2-trap-box">
                <h4>{tx('Common confusion trap', '混同しやすい落とし穴')}</h4>
                <p lang="en">{trapText}</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 9. Analogy Breakdown Boundary Map + 3-Depth Audience Scaler
 * ---------------------------------------------------------------------- */
function AnalogyAndScalerWidget({ data, kind, tx }) {
  const analogies = asArray(data?.analogies)
  const scalingDemos = asArray(data?.scalingDemos).length > 0
    ? asArray(data.scalingDemos)
    : asArray(data?.levels).length > 0
      ? [{ id: 'demo-0', topic: data.topic || '', levels: data.levels }]
      : []

  const hasAnalogies = analogies.length > 0
  const hasScalers = scalingDemos.length > 0
  const initialMode = kind === 'audience-scaler' && hasScalers
    ? 'scaler'
    : hasAnalogies
      ? 'analogy'
      : 'scaler'

  const [mode, setMode] = useState(initialMode)
  const [analogyIdx, setAnalogyIdx] = useState(0)
  const [demoIdx, setDemoIdx] = useState(0)
  const [levelIdx, setLevelIdx] = useState(0)
  const [compareLevels, setCompareLevels] = useState(false)
  const analogyIdPrefix = useId()

  if (!hasAnalogies && !hasScalers) {
    return <EmptyNotice tx={tx} />
  }

  const activeAnalogy = hasAnalogies ? analogies[Math.min(analogyIdx, analogies.length - 1)] : null
  const activeDemo = hasScalers ? scalingDemos[Math.min(demoIdx, scalingDemos.length - 1)] : null
  const demoLevels = activeDemo ? asArray(activeDemo.levels) : []
  const safeLevelIdx = demoLevels.length > 0 ? Math.min(levelIdx, demoLevels.length - 1) : 0
  const activeLevel = demoLevels.length > 0 ? demoLevels[safeLevelIdx] : null
  const modeIds = ['analogy', 'scaler']
  const levelIds = demoLevels.map((_, idx) => idx)

  return (
    <div className="id2-stack">
      {hasAnalogies && hasScalers && (
        <div className="id2-task-tabs" role="tablist" aria-label={tx('Lab mode', 'モード切替')}>
          <button
            type="button"
            role="tab"
            id={`${analogyIdPrefix}-mode-tab-analogy`}
            aria-selected={mode === 'analogy'}
            aria-controls={`${analogyIdPrefix}-mode-panel-analogy`}
            tabIndex={mode === 'analogy' ? 0 : -1}
            className={`id2-task-tab${mode === 'analogy' ? ' is-active' : ''}`}
            onClick={() => setMode('analogy')}
            onKeyDown={(e) => handleTablistKeyDown(e, modeIds, mode, setMode)}
          >
            {tx('Analogy Breakdown Map', '比喩の限界マップ')}
          </button>
          <button
            type="button"
            role="tab"
            id={`${analogyIdPrefix}-mode-tab-scaler`}
            aria-selected={mode === 'scaler'}
            aria-controls={`${analogyIdPrefix}-mode-panel-scaler`}
            tabIndex={mode === 'scaler' ? 0 : -1}
            className={`id2-task-tab${mode === 'scaler' ? ' is-active' : ''}`}
            onClick={() => setMode('scaler')}
            onKeyDown={(e) => handleTablistKeyDown(e, modeIds, mode, setMode)}
          >
            {tx('3-Depth Audience Scaler', '3段階の対象者スケーラー')}
          </button>
        </div>
      )}

      {mode === 'analogy' && activeAnalogy && (
        <div
          className="id2-stack-sm"
          role={hasAnalogies && hasScalers ? 'tabpanel' : undefined}
          id={hasAnalogies && hasScalers ? `${analogyIdPrefix}-mode-panel-analogy` : undefined}
          aria-labelledby={hasAnalogies && hasScalers ? `${analogyIdPrefix}-mode-tab-analogy` : undefined}
        >
          {analogies.length > 1 && (
            <div className="id2-chip-row" role="group" aria-label={tx('Select analogy', '比喩を選択')}>
              {analogies.map((a, idx) => (
                <button
                  key={a.id || `an-${idx}`}
                  type="button"
                  className={`id2-chip${idx === Math.min(analogyIdx, analogies.length - 1) ? ' is-selected' : ''}`}
                  aria-pressed={idx === Math.min(analogyIdx, analogies.length - 1)}
                  onClick={() => setAnalogyIdx(idx)}
                  lang="en"
                >
                  {a.title || `Analogy ${idx + 1}`}
                </button>
              ))}
            </div>
          )}

          <div className="id2-stack-sm">
            <div className="id2-row-between">
              <strong className="id2-subhead" lang="en">{activeAnalogy.title || ''}</strong>
              {hasText(activeAnalogy.source || activeAnalogy.anchor) && (
                <span className="id2-tag" lang="en">{activeAnalogy.source || activeAnalogy.anchor}</span>
              )}
            </div>

            <div className="id2-quadrant-grid">
              <div className="id2-quadrant-cell is-sound">
                <span className="id2-overline">
                  {tx('Positive analogy (Where it illuminates)', '有効な対応（どこが照らされるか）')}
                </span>
                <ul className="id2-clean-list">
                  {asArray(activeAnalogy.positive).map((pt, i) => (
                    <li key={`pos-${i}`} lang="en">{textOf(pt)}</li>
                  ))}
                </ul>
              </div>
              <div className="id2-quadrant-cell is-trap">
                <span className="id2-overline">
                  {tx('Negative analogy (Where it breaks down)', '破綻する境界（どこで崩れるか）')}
                </span>
                <ul className="id2-clean-list">
                  {asArray(activeAnalogy.negative).map((pt, i) => (
                    <li key={`neg-${i}`} lang="en">{textOf(pt)}</li>
                  ))}
                </ul>
              </div>
            </div>

            {hasText(activeAnalogy.misleadingInference) && (
              <div className="id2-trap-box">
                <h4>{tx('Misleading inference to guard against', '警戒すべき誤った推論')}</h4>
                <p lang="en">{activeAnalogy.misleadingInference}</p>
              </div>
            )}

            {hasText(activeAnalogy.markLimitAloud || activeAnalogy.spokenBoundary) && (
              <div className="id2-callout">
                <span className="id2-overline">
                  {tx('Mark the limit aloud', '限界を声に出して明示する言い方')}
                </span>
                <p className="id2-quote-excerpt" lang="en">
                  {activeAnalogy.markLimitAloud || activeAnalogy.spokenBoundary}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {mode === 'scaler' && activeDemo && (
        <div
          className="id2-stack-sm"
          role={hasAnalogies && hasScalers ? 'tabpanel' : undefined}
          id={hasAnalogies && hasScalers ? `${analogyIdPrefix}-mode-panel-scaler` : undefined}
          aria-labelledby={hasAnalogies && hasScalers ? `${analogyIdPrefix}-mode-tab-scaler` : undefined}
        >
          <div className="id2-row-between">
            {scalingDemos.length > 1 ? (
              <div className="id2-chip-row" role="group" aria-label={tx('Select topic', 'トピックを選択')}>
                {scalingDemos.map((d, idx) => (
                  <button
                    key={d.id || `demo-${idx}`}
                    type="button"
                    className={`id2-chip${idx === Math.min(demoIdx, scalingDemos.length - 1) ? ' is-selected' : ''}`}
                    aria-pressed={idx === Math.min(demoIdx, scalingDemos.length - 1)}
                    onClick={() => { setDemoIdx(idx); setLevelIdx(0) }}
                    lang="en"
                  >
                    {d.topic || d.title || `Topic ${idx + 1}`}
                  </button>
                ))}
              </div>
            ) : (
              hasText(activeDemo.topic || activeDemo.title) && (
                <div className="id2-badge-row">
                  <strong className="id2-subhead" lang="en">{activeDemo.topic || activeDemo.title}</strong>
                  {hasText(activeDemo.domain) && <span className="id2-tag" lang="en">{activeDemo.domain}</span>}
                </div>
              )
            )}

            {demoLevels.length > 1 && (
              <button
                type="button"
                className="id2-btn id2-btn-sm"
                aria-pressed={compareLevels}
                onClick={() => setCompareLevels((prev) => !prev)}
              >
                {compareLevels ? tx('Inspect one level', '1段階ずつ見る') : tx('Compare all levels', '全段階を比較')}
              </button>
            )}
          </div>

          {!compareLevels && demoLevels.length > 0 && (
            <>
              <div className="id2-task-tabs" role="tablist" aria-label={tx('Audience depth', '聞き手の専門度')}>
                {demoLevels.map((lvl, idx) => {
                  const active = idx === safeLevelIdx
                  return (
                    <button
                      key={lvl.id || `lvl-${idx}`}
                      type="button"
                      role="tab"
                      id={`${analogyIdPrefix}-level-tab-${idx}`}
                      aria-selected={active}
                      aria-controls={`${analogyIdPrefix}-level-panel-${idx}`}
                      tabIndex={active ? 0 : -1}
                      className={`id2-task-tab${active ? ' is-active' : ''}`}
                      onClick={() => setLevelIdx(idx)}
                      onKeyDown={(e) => handleTablistKeyDown(e, levelIds, safeLevelIdx, setLevelIdx)}
                    >
                      <span className="id2-mono">L{lvl.level ?? idx + 1}</span>{' '}
                      <span lang="en">{lvl.label || `Level ${idx + 1}`}</span>
                    </button>
                  )
                })}
              </div>

              {activeLevel && (
                <div
                  className="id2-panel id2-stack-sm"
                  role="tabpanel"
                  id={`${analogyIdPrefix}-level-panel-${safeLevelIdx}`}
                  aria-labelledby={`${analogyIdPrefix}-level-tab-${safeLevelIdx}`}
                  aria-live="polite"
                >
                  <strong className="id2-subhead" lang="en">
                    Level {activeLevel.level ?? levelIdx + 1}: {activeLevel.label || ''}
                  </strong>
                  {hasText(activeLevel.schemaAssumed || activeLevel.goal) && (
                    <p className="id2-muted">
                      <strong>{tx('Schema & goal:', '前提知識とねらい:')}</strong>{' '}
                      <span lang="en">{activeLevel.schemaAssumed || activeLevel.goal}</span>
                    </p>
                  )}
                  <p className="id2-prose-text" lang="en">{textOf(activeLevel.text)}</p>
                  {hasText(activeLevel.calibrationNote || activeLevel.audit) && (
                    <div className="id2-callout is-epistemic">
                      <span className="id2-overline">
                        {tx('Calibration note', '比喩と精密さの調整メモ')}
                      </span>
                      <p lang="en">{activeLevel.calibrationNote || activeLevel.audit}</p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {compareLevels && (
            <div className="id2-stack-sm">
              {demoLevels.map((lvl, idx) => (
                <article key={lvl.id || `lvl-all-${idx}`} className="id2-panel id2-stack-xs">
                  <strong className="id2-subhead" lang="en">
                    Level {lvl.level ?? idx + 1}: {lvl.label || ''}
                  </strong>
                  {hasText(lvl.schemaAssumed || lvl.goal) && (
                    <p className="id2-muted">
                      <strong>{tx('Schema & goal:', '前提知識とねらい:')}</strong>{' '}
                      <span lang="en">{lvl.schemaAssumed || lvl.goal}</span>
                    </p>
                  )}
                  <p className="id2-prose-text" lang="en">{textOf(lvl.text)}</p>
                  {hasText(lvl.calibrationNote || lvl.audit) && (
                    <div className="id2-callout is-epistemic">
                      <span className="id2-overline">
                        {tx('Calibration note', '調整メモ')}
                      </span>
                      <p lang="en">{lvl.calibrationNote || lvl.audit}</p>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 10. Aphorism & Soundbite Stress-Tester
 * ---------------------------------------------------------------------- */
function AphorismStressTestWidget({ data, tx }) {
  const items = asArray(data?.items).length > 0 ? asArray(data.items) : asArray(data?.quotes)
  const [activeIdx, setActiveIdx] = useState(0)
  const [openFields, setOpenFields] = useState({})
  const aphIdPrefix = useId()

  if (items.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeIdx = Math.min(activeIdx, items.length - 1)
  const itemIds = items.map((_, idx) => idx)
  const item = items[safeIdx]
  const itemKey = item.id || `aph-${safeIdx}`
  const cardOpen = openFields[itemKey] || {}

  const fields = [
    { key: 'fluencyDriver', val: item.fluencyDriver, en: 'Surface Fluency Driver', ja: '表面的流暢さの仕掛け', tone: 'epistemic' },
    { key: 'decompressedClaim', val: item.decompressedClaim, en: 'Decompressed Literal Claim', ja: '圧縮を解いた実質的主張', tone: 'neutral' },
    { key: 'failureMode', val: item.failureMode, en: 'Hidden Failure Mode', ja: '隠れた破綻モード', tone: 'warning' },
    { key: 'falsificationTest', val: item.falsificationTest || item.falsifiabilityTest, en: 'Falsification Test', ja: '反証テスト', tone: 'epistemic' },
    { key: 'verdict', val: item.verdict, en: 'Soundness Verdict', ja: '妥当性の評価', tone: item.verdictTone === 'warn' ? 'warning' : 'sage' },
    { key: 'repairedForm', val: item.repairedForm, en: 'Scoped / Repaired Formulation', ja: '範囲を補った表現案', tone: 'sage' },
  ].filter((f) => hasText(f.val))

  const openCount = fields.filter((f) => Boolean(cardOpen[f.key])).length
  const allRevealed = fields.length > 0 && openCount === fields.length

  const toggleField = (fieldKey) => {
    setOpenFields((prev) => ({
      ...prev,
      [itemKey]: { ...(prev[itemKey] || {}), [fieldKey]: !(prev[itemKey] || {})[fieldKey] },
    }))
  }

  const toggleAllFields = () => {
    const next = {}
    if (!allRevealed) fields.forEach((f) => { next[f.key] = true })
    setOpenFields((prev) => ({ ...prev, [itemKey]: next }))
  }

  const attributionText = item.attribution || item.source || ''

  return (
    <div className="id2-stack">
      {items.length > 1 && (
        <div className="id2-task-tabs" role="tablist" aria-label={tx('Aphorisms to stress-test', '検証する警句')}>
          {items.map((it, idx) => {
            const isSelected = idx === safeIdx
            return (
              <button
                key={it.id || `aph-tab-${idx}`}
                type="button"
                role="tab"
                id={`${aphIdPrefix}-tab-${idx}`}
                aria-selected={isSelected}
                aria-controls={`${aphIdPrefix}-panel-${idx}`}
                tabIndex={isSelected ? 0 : -1}
                className={`id2-task-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => handleTablistKeyDown(e, itemIds, safeIdx, setActiveIdx)}
              >
                <span className="id2-mono">{padTwo(idx)}</span>
                {hasText(it.category) && <span lang="en"> {it.category}</span>}
              </button>
            )
          })}
        </div>
      )}

      <div
        className="id2-stack-sm"
        role={items.length > 1 ? 'tabpanel' : undefined}
        id={items.length > 1 ? `${aphIdPrefix}-panel-${safeIdx}` : undefined}
        aria-labelledby={items.length > 1 ? `${aphIdPrefix}-tab-${safeIdx}` : undefined}
        aria-live="polite"
      >
        <div className="id2-row-between">
          <span className="id2-muted">
            {tx(`Quote ${safeIdx + 1} of ${items.length}`, `${items.length}件中 ${safeIdx + 1}件目`)}
          </span>
          <div className="id2-badge-row">
            {hasText(item.category) && <span className="id2-tag is-accent" lang="en">{item.category}</span>}
            {hasText(item.morsonType) && <span className="id2-tag" lang="en">{item.morsonType}</span>}
          </div>
        </div>

        <div className="id2-panel id2-stack-xs">
          <blockquote className="id2-quote-excerpt" lang="en">
            {textOf(item.quote)}
          </blockquote>
          {hasText(attributionText) && (
            <p className="id2-muted" lang="en">{attributionText}</p>
          )}
        </div>

        <div className="id2-row-between">
          <span className="id2-muted">
            {tx(`Inspected ${openCount} of ${fields.length} audit lenses`, `${fields.length}項目中 ${openCount}項目を表示`)}
          </span>
          <button type="button" className="id2-btn id2-btn-sm" onClick={toggleAllFields}>
            {allRevealed ? tx('Collapse audit', '診断を閉じる') : tx('Reveal full stress-test', '全診断を開く')}
          </button>
        </div>

        <div className="id2-step-list">
          {fields.map((f) => {
            const isOpen = Boolean(cardOpen[f.key])
            return (
              <div key={`${itemKey}-${f.key}`} className="id2-step-item">
                <button
                  type="button"
                  className="id2-step-toggle"
                  aria-expanded={isOpen}
                  onClick={() => toggleField(f.key)}
                >
                  <div className="id2-step-toggle-head">
                    <strong>{tx(f.en, f.ja)}</strong>
                    <span className="id2-step-toggle-action">
                      {isOpen ? tx('Hide', '閉じる') : tx('Inspect', '確認')}
                    </span>
                  </div>
                </button>
                {isOpen && (
                  <div className="id2-step-why">
                    <p className="id2-prose-text" lang="en">{f.val}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {items.length > 1 && (
        <div className="id2-row-between">
          <button
            type="button"
            className="id2-btn id2-btn-secondary id2-btn-sm"
            onClick={() => setActiveIdx(Math.max(0, safeIdx - 1))}
            disabled={safeIdx === 0}
          >
            {tx('← Previous quote', '← 前の警句')}
          </button>
          <button
            type="button"
            className="id2-btn id2-btn-primary id2-btn-sm"
            onClick={() => setActiveIdx(Math.min(items.length - 1, safeIdx + 1))}
            disabled={safeIdx >= items.length - 1}
          >
            {tx('Next quote →', '次の警句 →')}
          </button>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 11. Toulmin + Rapoport Steelman Map
 * ---------------------------------------------------------------------- */
function ArgumentSteelmanMapWidget({ data, tx }) {
  const topic = data?.topic || ''
  const rawToulmin = data?.toulmin
  const rapoportRules = asArray(data?.rapoportRules)
  const ladder = asArray(data?.ladder)
  const motteBailey = data?.motteBailey || {}

  const [activeTab, setActiveTab] = useState('toulmin')
  const [focusedKey, setFocusedKey] = useState('warrant')
  const [activeRung, setActiveRung] = useState(0)
  const [compareRungs, setCompareRungs] = useState(false)
  const argIdPrefix = useId()

  const defaultRoleNotes = {
    claim: { en: 'The conclusion you ask the listener to accept.', ja: '聞き手に受け入れてほしい結論。' },
    grounds: { en: 'The observations, evidence, or cases supporting the claim.', ja: '主張を支える具体的な事実・データ・事例。' },
    warrant: { en: 'The often unspoken inferential bridge linking grounds to claim. Most arguments silently break here.', ja: '根拠と主張をつなぐ暗黙の橋渡し。議論の多くはここで無自覚に破綻します。' },
    backing: { en: 'Evidence or principles justifying why the warrant holds.', ja: '論拠そのものが成り立つ理由や背景知識。' },
    qualifier: { en: 'Exact calibration of scope, probability, or condition.', ja: '適用範囲・確率・条件の正確な限定。' },
    rebuttal: { en: 'The concrete exception or counter-evidence that would defeat or narrow the claim.', ja: '主張を覆す、または狭める具体的な例外・反証条件。' },
  }

  let toulminParts = []
  if (Array.isArray(rawToulmin)) {
    toulminParts = rawToulmin
      .filter((item) => item && hasText(item.text))
      .map((item, idx) => {
        const key = item.id || `t-${idx}`
        const isStress = key === 'warrant' || key === 'rebuttal'
        return {
          key,
          label: item.element || item.label || key,
          text: item.text,
          question: item.question || defaultRoleNotes[key]?.en || '',
          highlight: isStress,
          isLocalized: false,
        }
      })
  } else if (rawToulmin && typeof rawToulmin === 'object') {
    const order = [
      { key: 'claim', en: 'Claim', ja: '主張 (Claim)' },
      { key: 'grounds', en: 'Grounds', ja: '根拠 (Grounds)' },
      { key: 'warrant', en: 'Hidden Warrant', ja: '隠れた論拠 (Warrant)', highlight: true },
      { key: 'backing', en: 'Backing', ja: '裏付け (Backing)' },
      { key: 'qualifier', en: 'Qualifier', ja: '限定詞 (Qualifier)' },
      { key: 'rebuttal', en: 'Rebuttal', ja: '反証条件 (Rebuttal)', highlight: true },
    ]
    toulminParts = order
      .filter((p) => hasText(rawToulmin[p.key]))
      .map((p) => ({
        key: p.key,
        label: tx(p.en, p.ja),
        text: rawToulmin[p.key],
        question: tx(defaultRoleNotes[p.key].en, defaultRoleNotes[p.key].ja),
        highlight: Boolean(p.highlight),
        isLocalized: true,
      }))
  }

  const hasToulmin = toulminParts.length > 0
  const hasLadder = ladder.length > 0
  const motteGuardrail = motteBailey.guardrail || motteBailey.pinMove || ''
  const hasMotte = hasText(motteBailey.bailey) || hasText(motteBailey.motte) || hasText(motteGuardrail)

  if (!hasToulmin && !hasLadder && !hasMotte) {
    return <EmptyNotice tx={tx} />
  }

  const tabs = [
    hasToulmin && { id: 'toulmin', en: '1. Toulmin 6-Part X-Ray', ja: '1. Toulmin 6要素X線' },
    hasLadder && { id: 'ladder', en: '2. Steelman Ladder', ja: '2. スティールマン階段' },
    hasMotte && { id: 'motte', en: '3. Motte-and-Bailey Pin', ja: '3. モット＆ベイリー対策' },
  ].filter(Boolean)

  const currentTab = tabs.some((t) => t.id === activeTab) ? activeTab : tabs[0].id
  const tabIds = tabs.map((t) => t.id)
  const activeRungItem = hasLadder ? ladder[Math.min(activeRung, ladder.length - 1)] : null
  const activePartMeta = toulminParts.find((p) => p.key === focusedKey) || toulminParts[0]

  return (
    <div className="id2-stack">
      {hasText(topic) && (
        <div className="id2-panel">
          <span className="id2-overline">{tx('Debated proposition', '検討する論題')}</span>
          <p className="id2-prose-text" lang="en"><strong>{topic}</strong></p>
        </div>
      )}

      <div className="id2-task-tabs" role="tablist" aria-label={tx('Argument map views', '議論分析の視点')}>
        {tabs.map((tab) => {
          const isSelected = currentTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${argIdPrefix}-tab-${tab.id}`}
              aria-selected={isSelected}
              aria-controls={`${argIdPrefix}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              className={`id2-task-tab${isSelected ? ' is-active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(e) => handleTablistKeyDown(e, tabIds, currentTab, setActiveTab)}
            >
              {tx(tab.en, tab.ja)}
            </button>
          )
        })}
      </div>

      {currentTab === 'toulmin' && hasToulmin && (
        <div
          className="id2-stack-sm"
          role="tabpanel"
          id={`${argIdPrefix}-panel-toulmin`}
          aria-labelledby={`${argIdPrefix}-tab-toulmin`}
        >
          <div className="id2-toulmin-grid">
            {toulminParts.map((part) => {
              const selected = activePartMeta && activePartMeta.key === part.key
              return (
                <button
                  key={part.key}
                  type="button"
                  className={`id2-toulmin-cell${selected ? ' is-selected' : ''}${part.highlight ? ' is-stress' : ''}`}
                  aria-pressed={selected}
                  onClick={() => setFocusedKey(part.key)}
                >
                  <div className="id2-row-between">
                    <span
                      className="id2-overline"
                      lang={part.isLocalized ? undefined : 'en'}
                    >
                      {part.label}
                    </span>
                    {part.highlight && <span className="id2-tag is-crimson">{tx('Stress point', '要確認')}</span>}
                  </div>
                  <span className="id2-prose-text" lang="en">{part.text}</span>
                </button>
              )
            })}
          </div>
          {activePartMeta && hasText(activePartMeta.question) && (
            <div className="id2-callout is-epistemic" aria-live="polite">
              <span
                className="id2-overline"
                lang={activePartMeta.isLocalized ? undefined : 'en'}
              >
                {activePartMeta.label}
              </span>
              <p lang={activePartMeta.isLocalized ? undefined : 'en'}>{activePartMeta.question}</p>
            </div>
          )}
        </div>
      )}

      {currentTab === 'ladder' && hasLadder && (
        <div
          className="id2-stack-sm"
          role="tabpanel"
          id={`${argIdPrefix}-panel-ladder`}
          aria-labelledby={`${argIdPrefix}-tab-ladder`}
        >
          {hasText(data?.ladderTopic) && (
            <div className="id2-panel">
              <span className="id2-overline">{tx('Steelmanning scenario', '比較シナリオ')}</span>
              <p className="id2-prose-text" lang="en"><strong>{data.ladderTopic}</strong></p>
            </div>
          )}

          <div className="id2-row-between">
            <span className="id2-muted">
              {tx(
                'Compare how the same opposing view changes from Strawman to Rapoport Steelman.',
                '同じ反対意見がストローマンからスティールマンへどう変わるか比較します。',
              )}
            </span>
            <button
              type="button"
              className="id2-btn id2-btn-sm"
              aria-pressed={compareRungs}
              onClick={() => setCompareRungs((prev) => !prev)}
            >
              {compareRungs ? tx('Inspect one rung', '1段ずつ見る') : tx('Compare all rungs', '全段階を比較')}
            </button>
          </div>

          {!compareRungs && (
            <>
              <div className="id2-chip-row" role="group" aria-label={tx('Steelman ladder rungs', '表現の公正さレベル')}>
                {ladder.map((rung, idx) => (
                  <button
                    key={rung.id || `rung-${idx}`}
                    type="button"
                    className={`id2-chip${idx === Math.min(activeRung, ladder.length - 1) ? ' is-selected' : ''}`}
                    aria-pressed={idx === Math.min(activeRung, ladder.length - 1)}
                    onClick={() => setActiveRung(idx)}
                  >
                    <span className="id2-mono">{padTwo(idx)}</span>{' '}
                    <span lang="en">{rung.label || rung.level || `Rung ${idx + 1}`}</span>
                  </button>
                ))}
              </div>
              {activeRungItem && (
                <div className="id2-panel id2-stack-xs" aria-live="polite">
                  <strong className="id2-subhead" lang="en">
                    {activeRungItem.label || activeRungItem.level || ''}
                  </strong>
                  {hasText(activeRungItem.definition) && (
                    <p className="id2-muted" lang="en">{activeRungItem.definition}</p>
                  )}
                  <p className="id2-quote-excerpt" lang="en">{textOf(activeRungItem.text || activeRungItem.example)}</p>
                  {hasText(activeRungItem.effect) && (
                    <div className={`id2-callout ${activeRungItem.tone === 'warn' ? 'is-warning' : activeRungItem.tone === 'good' ? 'is-sage' : 'is-epistemic'}`}>
                      <span className="id2-overline">
                        {tx('Effect on inquiry', '議論に与える影響')}
                      </span>
                      <p lang="en">{activeRungItem.effect}</p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}

          {compareRungs && (
            <div className="id2-stack-sm">
              {ladder.map((rung, idx) => (
                <article key={rung.id || `rung-all-${idx}`} className="id2-panel id2-stack-xs">
                  <strong lang="en">{rung.label || rung.level || `Rung ${idx + 1}`}</strong>
                  {hasText(rung.definition) && <p className="id2-muted" lang="en">{rung.definition}</p>}
                  <p className="id2-prose-text" lang="en">{textOf(rung.text || rung.example)}</p>
                  {hasText(rung.effect) && <p className="id2-muted" lang="en">{rung.effect}</p>}
                </article>
              ))}
            </div>
          )}

          {rapoportRules.length > 0 && (
            <div className="id2-panel">
              <span className="id2-overline">{tx("Rapoport's Rules (via Daniel Dennett)", 'ラパポートの4原則')}</span>
              <ul className="id2-clean-list">
                {rapoportRules.map((rule, idx) => (
                  <li key={`rap-${idx}`} lang="en">{textOf(rule)}</li>
                ))}
              </ul>
            </div>
          )}

          {hasText(data?.hallucinatedCharityWarning) && (
            <div className="id2-trap-box">
              <h4>{tx('Guardrail: Avoid hallucinated charity', '注意点: 過剰な善意の捏造を避ける')}</h4>
              <p lang="en">{data.hallucinatedCharityWarning}</p>
            </div>
          )}
        </div>
      )}

      {currentTab === 'motte' && hasMotte && (
        <div
          className="id2-stack-sm"
          role="tabpanel"
          id={`${argIdPrefix}-panel-motte`}
          aria-labelledby={`${argIdPrefix}-tab-motte`}
        >
          {hasText(motteBailey.scholar) && (
            <div className="id2-badge-row">
              <span className="id2-tag" lang="en">{motteBailey.scholar}</span>
            </div>
          )}
          <div className="id2-quadrant-grid">
            {hasText(motteBailey.bailey) && (
              <div className="id2-quadrant-cell is-trap">
                <span className="id2-overline">
                  {tx('The Bailey (Bold, vulnerable claim)', 'ベイリー（大胆で反論されやすい主張）')}
                </span>
                <p className="id2-prose-text" lang="en">{motteBailey.bailey}</p>
              </div>
            )}
            {hasText(motteBailey.motte) && (
              <div className="id2-quadrant-cell">
                <span className="id2-overline">
                  {tx('The Motte (Safe, uncontroversial retreat)', 'モット（安全な後退先）')}
                </span>
                <p className="id2-prose-text" lang="en">{motteBailey.motte}</p>
              </div>
            )}
          </div>
          {hasText(motteGuardrail) && (
            <div className="id2-callout">
              <span className="id2-overline">
                {tx('Defense pin (Calmly separate the two claims)', 'すり替えを穏やかに切り分ける一言')}
              </span>
              <p className="id2-quote-excerpt" lang="en">{motteGuardrail}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 12. Calibration & Scoping Lab
 * ---------------------------------------------------------------------- */
function CalibrationLabWidget({ data, tx }) {
  const comparisons = asArray(data?.comparisons)
  const updateDemo = data?.updateDemo || {}
  const darkPatterns = asArray(data?.darkPatterns)

  const updateMoves = Array.isArray(updateDemo.moves) && updateDemo.moves.length > 0
    ? updateDemo.moves.map((m, idx) => ({
        key: `mv-${idx}`,
        label: m.step || m.label || `Move ${idx + 1}`,
        text: m.example || m.text || '',
        why: m.why || '',
        isLocalized: false,
      }))
    : [
        { key: 'prior', label: tx('Move 1: Name your prior view', '手順1: 以前の見解を明示'), text: updateDemo.prior || '', why: '', isLocalized: true },
        { key: 'evidence', label: tx('Move 2: Cite the new evidence', '手順2: 具体的な新根拠を示す'), text: updateDemo.evidence || '', why: '', isLocalized: true },
        { key: 'update', label: tx('Move 3: State calibrated update', '手順3: 調整後の見解を述べる'), text: updateDemo.update || '', why: '', isLocalized: true },
      ].filter((m) => hasText(m.text))

  const hasComparisons = comparisons.length > 0
  const hasUpdate = updateMoves.length > 0
  const hasDarkPatterns = darkPatterns.length > 0

  const [activeTab, setActiveTab] = useState('comparisons')
  const [flippedMap, setFlippedMap] = useState({})
  const [updateStep, setUpdateStep] = useState(0)
  const [openPatterns, setOpenPatterns] = useState({})
  const calIdPrefix = useId()

  if (!hasComparisons && !hasUpdate && !hasDarkPatterns) {
    return <EmptyNotice tx={tx} />
  }

  const tabs = [
    hasComparisons && { id: 'comparisons', en: '1. Hedge vs. Scope', ja: '1. 曖昧回避と範囲限定' },
    hasUpdate && { id: 'update', en: '2. 3-Move Public Update', ja: '2. 3段階の意見更新' },
    hasDarkPatterns && { id: 'patterns', en: '3. Epistemic Dark Patterns', ja: '3. 認識の悪手パターン' },
  ].filter(Boolean)

  const currentTab = tabs.some((t) => t.id === activeTab) ? activeTab : tabs[0].id
  const tabIds = tabs.map((t) => t.id)
  const safeUpdateStep = updateMoves.length > 0 ? Math.min(updateStep, updateMoves.length - 1) : 0
  const moveIds = updateMoves.map((_, idx) => idx)
  const allFlipped = hasComparisons && comparisons.every((c, i) => Boolean(flippedMap[c.id || `cmp-${i}`]))

  const toggleAllFlips = () => {
    const next = {}
    if (!allFlipped) comparisons.forEach((c, i) => { next[c.id || `cmp-${i}`] = true })
    setFlippedMap(next)
  }

  return (
    <div className="id2-stack">
      {tabs.length > 1 && (
        <div className="id2-task-tabs" role="tablist" aria-label={tx('Calibration sections', 'キャリブレーション領域')}>
          {tabs.map((tab) => {
            const isSelected = currentTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`${calIdPrefix}-tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`${calIdPrefix}-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                className={`id2-task-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleTablistKeyDown(e, tabIds, currentTab, setActiveTab)}
              >
                {tx(tab.en, tab.ja)}
              </button>
            )
          })}
        </div>
      )}

      {currentTab === 'comparisons' && hasComparisons && (
        <div
          className="id2-stack-sm"
          role={tabs.length > 1 ? 'tabpanel' : undefined}
          id={tabs.length > 1 ? `${calIdPrefix}-panel-comparisons` : undefined}
          aria-labelledby={tabs.length > 1 ? `${calIdPrefix}-tab-comparisons` : undefined}
        >
          <div className="id2-row-between">
            <span className="id2-muted">
              {tx(
                'Contrast defensive social hedging against clear epistemic scoping.',
                '自己防衛的な曖昧表現と明確な範囲限定の違いを比べます。',
              )}
            </span>
            <button type="button" className="id2-btn id2-btn-sm" onClick={toggleAllFlips}>
              {allFlipped ? tx('Hide strong scopes', '限定表現を隠す') : tx('Reveal all', 'すべて表示')}
            </button>
          </div>

          {comparisons.map((cmp, idx) => {
            const key = cmp.id || `cmp-${idx}`
            const isOpen = Boolean(flippedMap[key])
            const weakText = cmp.weakHedge || cmp.weakHedging || ''
            const strongText = cmp.strongScope || cmp.strongScoping || ''
            const whyText = cmp.whyBetter || cmp.whyStronger || ''

            return (
              <article key={key} className="id2-panel id2-stack-sm">
                {hasText(cmp.context) && (
                  <div className="id2-badge-row">
                    <span className="id2-tag" lang="en">{cmp.context}</span>
                  </div>
                )}
                <div className="id2-quadrant-cell is-trap">
                  <span className="id2-overline">{tx('Weak social hedge', '弱い自己防衛ヘッジ')}</span>
                  <p className="id2-prose-text" lang="en">{weakText}</p>
                </div>
                <div>
                  <button
                    type="button"
                    className="id2-btn id2-btn-secondary id2-btn-sm"
                    aria-expanded={isOpen}
                    onClick={() => setFlippedMap((prev) => ({ ...prev, [key]: !prev[key] }))}
                  >
                    {isOpen
                      ? tx('Hide strong scope', '強い限定表現を隠す')
                      : tx('Compare strong epistemic scope', '明確な範囲限定と比較する')}
                  </button>
                </div>
                {isOpen && (
                  <div className="id2-stack-xs" aria-live="polite">
                    <div className="id2-quadrant-cell is-sound">
                      <span className="id2-overline">{tx('Strong epistemic scope', '明確な根拠と範囲の限定')}</span>
                      <p className="id2-prose-text" lang="en">{strongText}</p>
                    </div>
                    {hasText(whyText) && (
                      <div className="id2-callout is-epistemic">
                        <span className="id2-overline">
                          {tx('Why this is stronger', 'なぜこちらが誠実で強いのか')}
                        </span>
                        <p lang="en">{whyText}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}

      {currentTab === 'update' && hasUpdate && (
        <div
          className="id2-stack-sm"
          role={tabs.length > 1 ? 'tabpanel' : undefined}
          id={tabs.length > 1 ? `${calIdPrefix}-panel-update` : undefined}
          aria-labelledby={tabs.length > 1 ? `${calIdPrefix}-tab-update` : undefined}
        >
          {hasText(updateDemo.title) && (
            <strong className="id2-subhead" lang="en">{updateDemo.title}</strong>
          )}
          <div className="id2-chip-row" role="tablist" aria-label={tx('3-Move public update', '意見更新の3ステップ')}>
            {updateMoves.map((m, idx) => {
              const isSelected = idx === safeUpdateStep
              return (
                <button
                  key={m.key}
                  type="button"
                  role="tab"
                  id={`${calIdPrefix}-move-tab-${idx}`}
                  aria-selected={isSelected}
                  aria-controls={`${calIdPrefix}-move-panel-${idx}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={`id2-chip${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setUpdateStep(idx)}
                  onKeyDown={(e) => handleTablistKeyDown(e, moveIds, safeUpdateStep, setUpdateStep)}
                  lang={m.isLocalized ? undefined : 'en'}
                >
                  {m.label}
                </button>
              )
            })}
          </div>

          <div
            className="id2-stack-xs"
            role="tabpanel"
            id={`${calIdPrefix}-move-panel-${safeUpdateStep}`}
            aria-labelledby={`${calIdPrefix}-move-tab-${safeUpdateStep}`}
            aria-live="polite"
          >
            {updateMoves.map((m, idx) => {
              const active = idx === safeUpdateStep
              return (
                <div
                  key={`upd-${m.key}`}
                  className={active ? 'id2-callout' : 'id2-panel'}
                >
                  <span
                    className="id2-overline"
                    lang={m.isLocalized ? undefined : 'en'}
                  >
                    {m.label}
                  </span>
                  <p className="id2-prose-text" lang="en">{m.text}</p>
                  {hasText(m.why) && (
                    <p className="id2-muted" lang="en">{m.why}</p>
                  )}
                </div>
              )
            })}
          </div>

          <div className="id2-row-between">
            <button
              type="button"
              className="id2-btn id2-btn-secondary id2-btn-sm"
              onClick={() => setUpdateStep(Math.max(0, safeUpdateStep - 1))}
              disabled={safeUpdateStep === 0}
            >
              {tx('← Previous move', '← 前の手順')}
            </button>
            <button
              type="button"
              className="id2-btn id2-btn-primary id2-btn-sm"
              onClick={() => setUpdateStep(Math.min(updateMoves.length - 1, safeUpdateStep + 1))}
              disabled={safeUpdateStep >= updateMoves.length - 1}
            >
              {tx('Next move →', '次の手順 →')}
            </button>
          </div>
        </div>
      )}

      {currentTab === 'patterns' && hasDarkPatterns && (
        <div
          className="id2-step-list"
          role={tabs.length > 1 ? 'tabpanel' : undefined}
          id={tabs.length > 1 ? `${calIdPrefix}-panel-patterns` : undefined}
          aria-labelledby={tabs.length > 1 ? `${calIdPrefix}-tab-patterns` : undefined}
        >
          {darkPatterns.map((pat, idx) => {
            const isOpen = Boolean(openPatterns[idx])
            const defenseText = pat.defense || pat.guardrail || ''
            return (
              <div key={pat.id || `dp-${idx}`} className="id2-step-item">
                <button
                  type="button"
                  className="id2-step-toggle"
                  aria-expanded={isOpen}
                  onClick={() => setOpenPatterns((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                >
                  <div className="id2-step-toggle-head">
                    <div className="id2-badge-row">
                      <span className="id2-tag is-crimson id2-mono">{padTwo(idx)}</span>
                      <strong lang="en">{textOf(pat.name)}</strong>
                    </div>
                    <span className="id2-step-toggle-action">
                      {isOpen ? tx('Hide', '閉じる') : tx('Spot & defend', '例と対処を見る')}
                    </span>
                  </div>
                </button>
                {isOpen && (
                  <div className="id2-step-why id2-stack-sm">
                    <div className="id2-quadrant-grid">
                      {hasText(pat.example) && (
                        <div className="id2-quadrant-cell is-trap">
                          <span className="id2-overline">
                            {tx('How it sounds', '典型的な言い回し')}
                          </span>
                          <p className="id2-prose-text" lang="en">{pat.example}</p>
                        </div>
                      )}
                      {hasText(defenseText) && (
                        <div className="id2-quadrant-cell is-sound">
                          <span className="id2-overline">
                            {tx('Calm defense', '穏やかな対処法')}
                          </span>
                          <p className="id2-prose-text" lang="en">{defenseText}</p>
                        </div>
                      )}
                    </div>
                    {hasText(pat.trap) && (
                      <p className="id2-muted">
                        <strong>{tx('Why it misleads:', '何が問題か:')}</strong>{' '}
                        <span lang="en">{pat.trap}</span>
                      </p>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 13. Real-Time Spoken Scaffolds Lab
 * ---------------------------------------------------------------------- */
function RealtimeResponseLabWidget({ data, tx }) {
  const scaffolds = asArray(data?.scaffolds)
  const repairs = asArray(data?.repairs)
  const [activeIdx, setActiveIdx] = useState(0)
  const [showSample, setShowSample] = useState(true)
  const [repairsOpen, setRepairsOpen] = useState(false)
  const rtIdPrefix = useId()

  if (scaffolds.length === 0 && repairs.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeIdx = scaffolds.length > 0 ? Math.min(activeIdx, scaffolds.length - 1) : 0
  const scaffoldIds = scaffolds.map((_, idx) => idx)
  const activeScaffold = scaffolds.length > 0 ? scaffolds[safeIdx] : null
  const beats = activeScaffold ? asArray(activeScaffold.beats) : []
  const triggerText = activeScaffold ? (activeScaffold.trigger || activeScaffold.triggerPhrase || '') : ''
  const questionText = activeScaffold ? (activeScaffold.sampleQuestion || activeScaffold.question || '') : ''
  const answerText = activeScaffold ? (activeScaffold.sampleAnswer || activeScaffold.sampleResponse || '') : ''

  return (
    <div className="id2-stack">
      {scaffolds.length > 1 && (
        <div className="id2-task-tabs" role="tablist" aria-label={tx('Spoken scaffolds', '即興発話の骨格')}>
          {scaffolds.map((sc, idx) => {
            const isSelected = idx === safeIdx
            return (
              <button
                key={sc.id || `sc-${idx}`}
                type="button"
                role="tab"
                id={`${rtIdPrefix}-tab-${idx}`}
                aria-selected={isSelected}
                aria-controls={`${rtIdPrefix}-panel-${idx}`}
                tabIndex={isSelected ? 0 : -1}
                className={`id2-task-tab${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                onKeyDown={(e) => handleTablistKeyDown(e, scaffoldIds, safeIdx, setActiveIdx)}
                lang="en"
              >
                {sc.name || `Scaffold ${idx + 1}`}
              </button>
            )
          })}
        </div>
      )}

      {activeScaffold && (
        <div
          className="id2-stack-sm"
          role={scaffolds.length > 1 ? 'tabpanel' : undefined}
          id={scaffolds.length > 1 ? `${rtIdPrefix}-panel-${safeIdx}` : undefined}
          aria-labelledby={scaffolds.length > 1 ? `${rtIdPrefix}-tab-${safeIdx}` : undefined}
          aria-live="polite"
        >
          <div className="id2-row-between">
            <strong className="id2-subhead" lang="en">{activeScaffold.name || ''}</strong>
            {hasText(activeScaffold.bestFor) && (
              <span className="id2-tag is-accent" lang="en">{activeScaffold.bestFor}</span>
            )}
          </div>

          {hasText(triggerText) && (
            <div className="id2-callout">
              <span className="id2-overline">{tx('Opening trigger phrase', '話し出しの起動フレーズ')}</span>
              <p className="id2-quote-excerpt" lang="en">{triggerText}</p>
            </div>
          )}

          {beats.length > 0 && (
            <div className="id2-stack-xs">
              <span className="id2-overline">
                {tx('Beat-by-beat live architecture', '発話のステップ構造')}
              </span>
              <div className="id2-scaffold-grid">
                {beats.map((beat, i) => (
                  <div key={`beat-${i}`} className="id2-scaffold-card">
                    <div className="id2-badge-row">
                      <span className="id2-tag is-accent id2-mono">{padTwo(i)}</span>
                      <strong lang="en">{beat.label || `Beat ${i + 1}`}</strong>
                    </div>
                    <span className="id2-prose-text" lang="en">
                      {textOf(beat.text)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(hasText(questionText) || hasText(answerText)) && (
            <div className="id2-stack-xs">
              {hasText(questionText) && (
                <div className="id2-panel">
                  <span className="id2-overline">{tx('Live question', '想定される質問')}</span>
                  <p className="id2-prose-text" lang="en"><strong>{questionText}</strong></p>
                </div>
              )}
              {hasText(answerText) && (
                <>
                  <div>
                    <button
                      type="button"
                      className="id2-btn id2-btn-ghost id2-btn-sm"
                      aria-expanded={showSample}
                      onClick={() => setShowSample((prev) => !prev)}
                    >
                      {showSample
                        ? tx('Hide spoken sample', 'サンプルを隠す')
                        : tx('Show live-speech sample', '発話サンプルを見る')}
                    </button>
                  </div>
                  {showSample && (
                    <div className="id2-callout">
                      <span className="id2-overline">
                        {tx('Live-speech sample', '発話サンプル')}
                      </span>
                      <p lang="en">{answerText}</p>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {hasText(activeScaffold.failureMode) && (
            <div className="id2-trap-box">
              <h4>{tx('Failure mode to avoid', '避けるべき失敗パターン')}</h4>
              <p lang="en">{activeScaffold.failureMode}</p>
            </div>
          )}
        </div>
      )}

      {repairs.length > 0 && (
        <div className="id2-step-list">
          <div className="id2-step-item">
            <button
              type="button"
              className="id2-step-toggle"
              aria-expanded={repairsOpen}
              onClick={() => setRepairsOpen((prev) => !prev)}
            >
              <div className="id2-step-toggle-head">
                <strong>
                  {tx(
                    `Live Repair Quick-Reference (${repairs.length} phrases)`,
                    `会話中の言い直し・軌道修正リファレンス (${repairs.length}件)`,
                  )}
                </strong>
                <span className="id2-step-toggle-action">
                  {repairsOpen ? tx('Close', '閉じる') : tx('Open drawer', '開く')}
                </span>
              </div>
            </button>
            {repairsOpen && (
              <div className="id2-step-why">
                <div className="id2-scaffold-grid">
                  {repairs.map((rep, idx) => {
                    const typeLabel = rep.type || rep.name || ''
                    const phraseText = rep.phrase || rep.repairPhrase || ''
                    const detailText = rep.example || rep.mechanism || ''
                    return (
                      <article key={rep.id || `rep-${idx}`} className="id2-scaffold-card">
                        {hasText(typeLabel) && <span className="id2-tag" lang="en">{typeLabel}</span>}
                        {hasText(rep.slip) && (
                          <p className="id2-muted">
                            <strong>{tx('Slip:', 'つまずき:')}</strong> <span lang="en">{rep.slip}</span>
                          </p>
                        )}
                        {hasText(phraseText) && <strong lang="en">{phraseText}</strong>}
                        {hasText(detailText) && <p className="id2-muted" lang="en">{detailText}</p>}
                      </article>
                    )
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 14. High-Leverage Follow-Up Inquiry Lab
 * ---------------------------------------------------------------------- */
function FollowupInquiryLabWidget({ data, tx }) {
  const moves = asArray(data?.moves)
  const [activeIdx, setActiveIdx] = useState(0)
  const [showAll, setShowAll] = useState(false)

  if (moves.length === 0) {
    return <EmptyNotice tx={tx} />
  }

  const safeIdx = Math.min(activeIdx, moves.length - 1)
  const visibleMoves = showAll ? moves : [moves[safeIdx]]

  const renderExchange = (exchange) => {
    if (Array.isArray(exchange)) {
      return (
        <div className="id2-stack-xs">
          {exchange.map((turn, i) => (
            <p key={`turn-${i}`} className="id2-prose-text" lang="en">
              {typeof turn === 'string'
                ? turn
                : `${turn.speaker ? `${turn.speaker}: ` : ''}${turn.text || ''}`}
            </p>
          ))}
        </div>
      )
    }
    const lines = textOf(exchange).split('\n').filter((line) => line.trim().length > 0)
    return (
      <div className="id2-stack-xs">
        {lines.map((line, i) => (
          <p key={`line-${i}`} className="id2-prose-text" lang="en">{line}</p>
        ))}
      </div>
    )
  }

  return (
    <div className="id2-stack">
      <div className="id2-row-between">
        {moves.length > 1 ? (
          <div className="id2-task-tabs" role="group" aria-label={tx('Follow-up inquiry moves', '深掘り質問の技')}>
            {moves.map((mv, idx) => (
              <button
                key={mv.id || `mv-${idx}`}
                type="button"
                className={`id2-task-tab${!showAll && idx === safeIdx ? ' is-active' : ''}`}
                aria-pressed={!showAll && idx === safeIdx}
                onClick={() => { setShowAll(false); setActiveIdx(idx) }}
                lang="en"
              >
                {mv.name || `Move ${idx + 1}`}
              </button>
            ))}
          </div>
        ) : <span />}

        {moves.length > 1 && (
          <button
            type="button"
            className="id2-btn id2-btn-sm"
            aria-pressed={showAll}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? tx('Focus one move', '1つずつ見る') : tx('View all moves', '全ムーブ一覧')}
          </button>
        )}
      </div>

      <div className="id2-stack-sm" aria-live="polite">
        {visibleMoves.map((mv, idx) => (
          <article key={mv.id || `move-card-${idx}`} className="id2-panel id2-stack-sm">
            <strong className="id2-subhead" lang="en">{mv.name || ''}</strong>

            {hasText(mv.template) && (
              <div className="id2-callout">
                <span className="id2-overline">{tx('Natural phrasing template', '自然な切り出しフレーズ')}</span>
                <p className="id2-quote-excerpt" lang="en">{mv.template}</p>
              </div>
            )}

            {hasText(mv.mechanism) && (
              <div className="id2-stack-xs">
                <span className="id2-overline">{tx('Cognitive mechanism triggered', '相手に起こる思考の変化')}</span>
                <p className="id2-prose-text" lang="en">{mv.mechanism}</p>
              </div>
            )}

            {hasText(mv.speakerClaim) && (
              <div className="id2-stack-xs">
                <span className="id2-overline">{tx('Speaker statement', '相手の発言')}</span>
                <p className="id2-prose-text" lang="en"><strong>{mv.speakerClaim}</strong></p>
              </div>
            )}

            {(hasText(mv.weakFollowUp) || hasText(mv.strongFollowUp)) && (
              <div className="id2-quadrant-grid">
                {hasText(mv.weakFollowUp) && (
                  <div className="id2-quadrant-cell is-trap">
                    <span className="id2-overline">
                      {tx('Generic / flat follow-up', '平板で広がらない質問')}
                    </span>
                    <p className="id2-prose-text" lang="en">{mv.weakFollowUp}</p>
                  </div>
                )}
                {hasText(mv.strongFollowUp) && (
                  <div className="id2-quadrant-cell is-sound">
                    <span className="id2-overline">
                      {tx('High-leverage follow-up', '思考を深める質問')}
                    </span>
                    <p className="id2-prose-text" lang="en">{mv.strongFollowUp}</p>
                  </div>
                )}
              </div>
            )}

            {(hasText(mv.exampleExchange) || Array.isArray(mv.exampleExchange)) && (
              <div className="id2-callout is-epistemic">
                <span className="id2-overline">
                  {tx('Realistic dialogue snippet', '会話でのやり取り例')}
                </span>
                {renderExchange(mv.exampleExchange)}
              </div>
            )}

            {hasText(mv.failureMode) && (
              <div className="id2-trap-box">
                <h4>{tx('Failure mode', 'やってはいけない失敗例')}</h4>
                <p lang="en">{mv.failureMode}</p>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------
 * 15. Voice Comparison & Mimicry Stripper Lab
 * ---------------------------------------------------------------------- */
function VoiceComparisonLabWidget({ data, tx }) {
  const translations = asArray(data?.translations)
  const domainSamples = asArray(data?.domainSamples)
  const hasTranslations = translations.length > 0
  const hasDomains = domainSamples.length > 0

  const [mode, setMode] = useState(hasTranslations ? 'stripper' : 'domains')
  const [transIdx, setTransIdx] = useState(0)
  const [viewMode, setViewMode] = useState('before')
  const [domainIdx, setDomainIdx] = useState(0)
  const [showAllDomains, setShowAllDomains] = useState(false)
  const [showFlatCompare, setShowFlatCompare] = useState(false)
  const voiceIdPrefix = useId()

  if (!hasTranslations && !hasDomains) {
    return <EmptyNotice tx={tx} />
  }

  const labelOf = (enKey, jaKey, defaultEn, defaultJa) =>
    tx(
      hasText(data?.[enKey]) ? data[enKey] : defaultEn,
      hasText(data?.[jaKey]) ? data[jaKey] : hasText(data?.[enKey]) ? data[enKey] : defaultJa,
    )

  const stripperTabLabel = labelOf(
    'stripperTabLabel',
    'stripperTabLabelJa',
    'Mimicry Stripper',
    '借り物表現の削ぎ落とし',
  )
  const domainsTabLabel = labelOf(
    'domainsTabLabel',
    'domainsTabLabelJa',
    '4-Domain Modulation Gallery',
    '4領域のボイス調整ギャラリー',
  )
  const beforeLabel = labelOf(
    'beforeLabel',
    'beforeLabelJa',
    'Before: Borrowed persona phrasing',
    '改善前: 借り物の話し方',
  )
  const afterLabel = labelOf(
    'afterLabel',
    'afterLabelJa',
    'After: Living, authentic voice',
    '改善後: 自分の自然な声',
  )
  const beforeChipLabel = labelOf(
    'beforeChipLabel',
    'beforeChipLabelJa',
    'Borrowed persona',
    '借り物表現',
  )
  const afterChipLabel = labelOf(
    'afterChipLabel',
    'afterChipLabelJa',
    'Living voice',
    '生きた声',
  )
  const noteLabel = labelOf(
    'noteLabel',
    'noteLabelJa',
    'Voice modulation note',
    'ボイス調整の解説',
  )
  const allDomainsLabel = labelOf(
    'allDomainsLabel',
    'allDomainsLabelJa',
    'View all domains',
    '全領域を並べて見る',
  )
  const oneDomainLabel = labelOf(
    'oneDomainLabel',
    'oneDomainLabelJa',
    'Focus one domain',
    '1領域ずつ見る',
  )

  const modeIds = ['stripper', 'domains']
  const activeTrans = hasTranslations
    ? translations[Math.min(transIdx, translations.length - 1)]
    : null
  const activeDomain = hasDomains
    ? domainSamples[Math.min(domainIdx, domainSamples.length - 1)]
    : null

  return (
    <div className="id2-stack">
      {hasTranslations && hasDomains && (
        <div className="id2-task-tabs" role="tablist" aria-label={tx('Voice studio modes', 'ボイス演習モード')}>
          <button
            type="button"
            role="tab"
            id={`${voiceIdPrefix}-tab-stripper`}
            aria-selected={mode === 'stripper'}
            aria-controls={`${voiceIdPrefix}-panel-stripper`}
            tabIndex={mode === 'stripper' ? 0 : -1}
            className={`id2-task-tab${mode === 'stripper' ? ' is-active' : ''}`}
            onClick={() => setMode('stripper')}
            onKeyDown={(e) => handleTablistKeyDown(e, modeIds, mode, setMode)}
          >
            {stripperTabLabel}
          </button>
          <button
            type="button"
            role="tab"
            id={`${voiceIdPrefix}-tab-domains`}
            aria-selected={mode === 'domains'}
            aria-controls={`${voiceIdPrefix}-panel-domains`}
            tabIndex={mode === 'domains' ? 0 : -1}
            className={`id2-task-tab${mode === 'domains' ? ' is-active' : ''}`}
            onClick={() => setMode('domains')}
            onKeyDown={(e) => handleTablistKeyDown(e, modeIds, mode, setMode)}
          >
            {domainsTabLabel}
          </button>
        </div>
      )}

      {mode === 'stripper' && activeTrans && (
        <div
          className="id2-stack-sm"
          role={hasTranslations && hasDomains ? 'tabpanel' : undefined}
          id={hasTranslations && hasDomains ? `${voiceIdPrefix}-panel-stripper` : undefined}
          aria-labelledby={hasTranslations && hasDomains ? `${voiceIdPrefix}-tab-stripper` : undefined}
        >
          {translations.length > 1 && (
            <div className="id2-chip-row" role="group" aria-label={tx('Borrowed registers', '借り物スタイルを選択')}>
              {translations.map((tr, idx) => (
                <button
                  key={tr.id || `tr-${idx}`}
                  type="button"
                  className={`id2-chip${idx === Math.min(transIdx, translations.length - 1) ? ' is-selected' : ''}`}
                  aria-pressed={idx === Math.min(transIdx, translations.length - 1)}
                  onClick={() => setTransIdx(idx)}
                  lang="en"
                >
                  {tr.register || `Register ${idx + 1}`}
                </button>
              ))}
            </div>
          )}

          <div className="id2-stack-sm" aria-live="polite">
            <div className="id2-row-between">
              <span className="id2-tag is-accent" lang="en">{activeTrans.register || ''}</span>
              <div className="id2-chip-row" role="group" aria-label={tx('Before or after view', '表示モード')}>
                <button
                  type="button"
                  className={`id2-chip${viewMode === 'before' ? ' is-selected' : ''}`}
                  aria-pressed={viewMode === 'before'}
                  onClick={() => setViewMode('before')}
                >
                  {beforeChipLabel}
                </button>
                <button
                  type="button"
                  className={`id2-chip${viewMode === 'after' ? ' is-selected' : ''}`}
                  aria-pressed={viewMode === 'after'}
                  onClick={() => setViewMode('after')}
                >
                  {afterChipLabel}
                </button>
                <button
                  type="button"
                  className={`id2-chip${viewMode === 'both' ? ' is-selected' : ''}`}
                  aria-pressed={viewMode === 'both'}
                  onClick={() => setViewMode('both')}
                >
                  {tx('Side by side', '並べて比較')}
                </button>
              </div>
            </div>

            <div className={viewMode === 'both' ? 'id2-quadrant-grid' : undefined}>
              {(viewMode === 'before' || viewMode === 'both') && (
                <div className="id2-quadrant-cell is-trap">
                  <span className="id2-overline">{beforeLabel}</span>
                  <p className="id2-quote-excerpt" lang="en">{textOf(activeTrans.inauthentic || activeTrans.inflated)}</p>
                  {hasText(activeTrans.flaw) && (
                    <p className="id2-muted">
                      <strong>{tx('Why it rings hollow:', '不自然に響く理由:')}</strong>{' '}
                      <span lang="en">{activeTrans.flaw}</span>
                    </p>
                  )}
                </div>
              )}

              {(viewMode === 'after' || viewMode === 'both') && (
                <div className="id2-quadrant-cell is-sound">
                  <span className="id2-overline">{afterLabel}</span>
                  <p className="id2-quote-excerpt" lang="en">{textOf(activeTrans.authentic)}</p>
                  {hasText(activeTrans.extractedMechanism) && (
                    <p className="id2-muted">
                      <strong>{tx('Transferable mechanism:', '取り出せる技の核:')}</strong>{' '}
                      <span lang="en">{activeTrans.extractedMechanism}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {mode === 'domains' && hasDomains && (
        <div
          className="id2-stack-sm"
          role={hasTranslations && hasDomains ? 'tabpanel' : undefined}
          id={hasTranslations && hasDomains ? `${voiceIdPrefix}-panel-domains` : undefined}
          aria-labelledby={hasTranslations && hasDomains ? `${voiceIdPrefix}-tab-domains` : undefined}
        >
          <div className="id2-row-between">
            {domainSamples.length > 1 ? (
              <div className="id2-chip-row" role="group" aria-label={tx('Select domain', '領域を選択')}>
                {domainSamples.map((ds, idx) => (
                  <button
                    key={ds.id || `dom-${idx}`}
                    type="button"
                    className={`id2-chip${!showAllDomains && idx === Math.min(domainIdx, domainSamples.length - 1) ? ' is-selected' : ''}`}
                    aria-pressed={!showAllDomains && idx === Math.min(domainIdx, domainSamples.length - 1)}
                    onClick={() => { setShowAllDomains(false); setDomainIdx(idx) }}
                    lang="en"
                  >
                    {ds.domain || `Domain ${idx + 1}`}
                  </button>
                ))}
              </div>
            ) : <span />}

            <div className="id2-btn-row">
              {domainSamples.some((ds) => hasText(ds.flatVersion)) && (
                <button
                  type="button"
                  className="id2-btn id2-btn-sm"
                  aria-pressed={showFlatCompare}
                  onClick={() => setShowFlatCompare((prev) => !prev)}
                >
                  {showFlatCompare ? tx('Hide flat draft', '平坦な下書きを隠す') : tx('Compare flat draft', '平坦な下書きと比較')}
                </button>
              )}
              {domainSamples.length > 1 && (
                <button
                  type="button"
                  className="id2-btn id2-btn-sm"
                  aria-pressed={showAllDomains}
                  onClick={() => setShowAllDomains((prev) => !prev)}
                >
                  {showAllDomains ? oneDomainLabel : allDomainsLabel}
                </button>
              )}
            </div>
          </div>

          <div className="id2-stack-sm" aria-live="polite">
            {(showAllDomains ? domainSamples : activeDomain ? [activeDomain] : []).map((sample, idx) => {
              const noteText = sample.note || sample.whyItWorks || ''
              return (
                <article key={sample.id || `sample-${idx}`} className="id2-panel id2-stack-sm">
                  <div className="id2-row-between">
                    <strong className="id2-subhead" lang="en">{sample.domain || ''}</strong>
                    {hasText(sample.voiceQualities) && (
                      <span className="id2-tag is-accent" lang="en">{sample.voiceQualities}</span>
                    )}
                  </div>
                  {showFlatCompare && hasText(sample.flatVersion) ? (
                    <div className="id2-quadrant-grid">
                      <div className="id2-quadrant-cell is-trap">
                        <span className="id2-overline">
                          {tx('Flat generic draft', '個性の抜けた平坦な文')}
                        </span>
                        <p className="id2-prose-text" lang="en">{sample.flatVersion}</p>
                      </div>
                      <div className="id2-quadrant-cell is-sound">
                        <span className="id2-overline">{afterChipLabel}</span>
                        <p className="id2-prose-text" lang="en">{textOf(sample.text)}</p>
                      </div>
                    </div>
                  ) : (
                    <p className="id2-prose-text" lang="en">{textOf(sample.text)}</p>
                  )}
                  {hasText(noteText) && (
                    <div className="id2-callout is-epistemic">
                      <span className="id2-overline">{noteLabel}</span>
                      <p lang="en">{noteText}</p>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------
 * Dispatcher & Top-Level Export
 * ---------------------------------------------------------------------- */
function renderLabByKind(kind, data, tx) {
  switch (kind) {
    case 'epistemic-ladder':
    case 'idea-quality-matrix':
    case 'reasoning-flaw-lab':
    case 'disagreement-classifier':
    case 'soundness-quadrant':
      return <ClassifierWidget data={data} tx={tx} />

    case 'mechanism-probe':
    case 'implication-chain':
    case 'concreteness-fading':
    case 'audience-diagnosis':
      return <StepUnpackerWidget data={data} tx={tx} />

    case 'assumption-xray':
    case 'claim-surgery':
    case 'precision-surgery':
    case 'rhetoric-guardrail':
      return <LayeredXrayWidget data={data} tx={tx} />

    case 'question-refiner':
    case 'reframing-studio':
      return <ReframingStudioWidget data={data} tx={tx} />

    case 'thought-experiment':
      return <ThoughtExperimentWidget data={data} tx={tx} />

    case 'removal-test':
      return <RemovalTestWidget data={data} tx={tx} />

    case 'compression-studio':
      return <CompressionStudioWidget data={data} tx={tx} />

    case 'distinction-matrix':
      return <DistinctionMatrixWidget data={data} tx={tx} />

    case 'analogy-boundary-map':
    case 'audience-scaler':
      return <AnalogyAndScalerWidget data={data} kind={kind} tx={tx} />

    case 'aphorism-stress-test':
      return <AphorismStressTestWidget data={data} tx={tx} />

    case 'argument-steelman-map':
      return <ArgumentSteelmanMapWidget data={data} tx={tx} />

    case 'calibration-lab':
      return <CalibrationLabWidget data={data} tx={tx} />

    case 'realtime-response-lab':
      return <RealtimeResponseLabWidget data={data} tx={tx} />

    case 'followup-inquiry-lab':
      return <FollowupInquiryLabWidget data={data} tx={tx} />

    case 'voice-comparison-lab':
      return <VoiceComparisonLabWidget data={data} tx={tx} />

    default:
      return (
        <p className="id2-muted">
          {tx(
            'This interactive studio module is not configured for the requested lab type.',
            'この対話ラボの種類はまだ設定されていません。',
          )}
        </p>
      )
  }
}

export default function IdeasLabWidget({ lab }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'
  const tx = (en, ja) => (isJa ? ja : en)

  if (!lab || typeof lab !== 'object') {
    return null
  }

  const kind = lab.kind || ''
  const data = lab.data && typeof lab.data === 'object' ? lab.data : {}
  const kindMeta = KIND_LABELS[kind]
  const badgeText = hasText(lab.badge) || hasText(lab.badgeJa)
    ? tx(hasText(lab.badge) ? lab.badge : kindMeta?.en || '', hasText(lab.badgeJa) ? lab.badgeJa : lab.badge || kindMeta?.ja || '')
    : kindMeta ? tx(kindMeta.en, kindMeta.ja) : ''
  const labKey = `${kind}:${lab.title || ''}`
  const titleText = isJa && hasText(lab.titleJa) ? lab.titleJa : lab.title
  const instructionsText = isJa && hasText(lab.instructionsJa) ? lab.instructionsJa : lab.instructions

  return (
    <section
      className="id2-lab-box"
      data-lab-kind={kind || 'unknown'}
      aria-label={lab.title || tx('Interactive Lab', '対話ラボ')}
    >
      <header className="id2-stack-xs">
        <div className="id2-meta-line">
          <span className="id2-kicker">
            {hasText(badgeText) ? badgeText : tx('Interactive Lab', '対話ラボ')}
          </span>
        </div>
        {hasText(titleText) && (
          <h3 lang={isJa && hasText(lab.titleJa) ? 'ja' : 'en'}>
            {titleText}
          </h3>
        )}
        {hasText(instructionsText) && (
          <p className="id2-muted" lang={isJa && hasText(lab.instructionsJa) ? 'ja' : 'en'}>
            {instructionsText}
          </p>
        )}
      </header>

      <div key={labKey} className="id2-lab-subpanel">
        {renderLabByKind(kind, data, tx)}
      </div>
    </section>
  )
}
