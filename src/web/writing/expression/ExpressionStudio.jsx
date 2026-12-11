import { useEffect, useId, useMemo, useState } from 'react'
import { CourseOutline } from '../../ApplicationCourseHeader'
import { useLanguage } from '../../Language.jsx'
import {
  WRITING_DRAFT_LIMIT,
  downloadTextFile,
  readSnapshots,
  readWritingDraft,
  saveSnapshot,
  saveWritingDraft,
  saveWritingMeta,
  writingWordCount,
} from '../../writingDrafts.js'
import { computeWordDiff, summarizeDiff } from '../textDiff.js'
import {
  EXPRESSIVE_DIAGNOSTIC_NOTE,
  EXPRESSIVE_DIAGNOSTIC_NOTE_JA,
  analyzeExpressiveDraft,
} from '../expressiveDiagnostics.js'
import { getLiteraryExcerpt, getWritingVideo } from '../verifiedSources.js'
import { getPromptMeta } from '../prompts/taxonomy.js'
import WritingVideoPlayer from '../WritingVideoPlayer.jsx'
import {
  EXPRESSION_ARCS,
  EXPRESSION_LESSONS,
  getExpressionArc,
  getExpressionLesson,
} from './expressionData.js'

const LAB_LABELS = {
  'abstraction-elevator': { en: 'Abstraction Elevator', ja: '抽象のはしごラボ' },
  'annotated-contrast': { en: 'Contrast Lens', ja: '表現対比ラボ' },
  'idea-deepener': { en: 'Idea Deepener', ja: '思考を深める4段階ラボ' },
  'emotion-spectrometer': { en: 'Emotion Spectrometer', ja: '感情の粒度マトリクス' },
  'revision-walkthrough': { en: 'Progressive Revision Diff', ja: '段階推敲ディフ・ラボ' },
  'word-calibrator': { en: 'Exact-Word Calibrator', ja: '語彙精度キャリブレーター' },
  'cadence-lab': { en: 'Cadence & Rhythm Lab', ja: '文のリズム可視化ラボ' },
  'transition-detox': { en: 'Transition Detox Lab', ja: '接続語デトックス・ラボ' },
  'cliche-detox': { en: 'Clutter & Voice Pin Lab', ja: '贅肉除去・声の保護ラボ' },
  'voice-synthesis': { en: 'Voice Synthesis & Rubric', ja: '声の統合・6軸ルーブリック' },
}

const FONT_OPTIONS = [
  { id: 'literata', label: 'Literata', className: 'wr2-font-book' },
  { id: 'newsreader', label: 'Newsreader', className: '' },
  { id: 'sans', label: 'Sans', className: 'wr2-font-sans' },
]

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

function formatSecondsCompact(sec, isJa) {
  const safe = Math.max(0, Math.round(Number(sec) || 0))
  if (safe <= 0) return isJa ? '0秒' : '0s'
  if (safe < 60) return isJa ? `${safe}秒` : `${safe}s`
  const mins = Math.floor(safe / 60)
  const rem = safe % 60
  if (rem === 0) return isJa ? `約${mins}分` : `~${mins}m`
  return isJa ? `${mins}分${rem}秒` : `${mins}m ${rem}s`
}

function NavLink({ href, onNavigate, className, children, ariaCurrent }) {
  return (
    <a
      href={href}
      className={className}
      aria-current={ariaCurrent}
      onClick={(e) => {
        if (typeof onNavigate !== 'function') return
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        onNavigate(href)
      }}
    >
      {children}
    </a>
  )
}

function DiffInlineView({ oldText, newText, isJa }) {
  const tokens = useMemo(() => computeWordDiff(oldText, newText), [oldText, newText])
  const stats = useMemo(() => summarizeDiff(tokens), [tokens])

  return (
    <div className="wr2-rail-section">
      <div className="wr2-metrics-line">
        <span>+{stats.addedWords} {isJa ? '追加' : 'added'}</span>
        <span>-{stats.removedWords} {isJa ? '削除' : 'cut'}</span>
        <span>{stats.unchangedWords} {isJa ? '維持' : 'kept'}</span>
      </div>
      <div className="wr2-diff-view" lang="en">
        {tokens.map((tok, i) => {
          if (tok.type === 'add') {
            return (
              <ins key={i} className="wr2-diff-add">
                {tok.text}
              </ins>
            )
          }
          if (tok.type === 'del') {
            return (
              <del key={i} className="wr2-diff-del">
                {tok.text}
              </del>
            )
          }
          return <span key={i}>{tok.text}</span>
        })}
      </div>
    </div>
  )
}

// ===========================================================================
// INTERACTIVE LAB WIDGETS (Single-Surface Hairline Design)
// ===========================================================================

function AbstractionElevatorLab({ labData, isJa }) {
  const scenarios = labData?.scenarios || []
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [activeRung, setActiveRung] = useState(5)
  const [showWoven, setShowWoven] = useState(false)

  const current = scenarios[scenarioIdx] || scenarios[0]
  if (!current) return null

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      <div
        className="wr2-segmented"
        role="tablist"
        aria-label={isJa ? '抽象語の例を選ぶ' : 'Choose an abstract phrase'}
      >
        {scenarios.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={scenarioIdx === idx}
            className={scenarioIdx === idx ? 'is-active' : ''}
            onClick={() => {
              setScenarioIdx(idx)
              setActiveRung(5)
              setShowWoven(false)
            }}
          >
            &ldquo;{sc.abstractSeed}&rdquo;
          </button>
        ))}
      </div>

      <div className="wr2-choice-list">
        {current.rungs.map((rung) => {
          const isSelected = activeRung === rung.level
          const depthPct = ((6 - rung.level) / 5) * 100
          return (
            <button
              key={rung.level}
              type="button"
              aria-pressed={isSelected}
              className={`wr2-choice-row${isSelected ? ' is-selected' : ''}`}
              onClick={() => setActiveRung(rung.level)}
            >
              <div className="wr2-snapshot-head">
                <strong className="wr2-lex-term">{rung.label}</strong>
                <span className="wr2-mono wr2-muted">
                  {isJa ? `具体度 ${Math.round(depthPct)}%` : `${Math.round(depthPct)}% concrete`}
                </span>
              </div>
              <div className="wr2-meter-track" aria-hidden="true">
                <div className="wr2-meter-fill" style={{ width: `${depthPct}%` }} />
              </div>
              <p className="wr2-prose-body" lang="en">
                {rung.text}
              </p>
            </button>
          )
        })}
      </div>

      <div className="wr2-btn-group">
        <button
          type="button"
          className="wr2-btn wr2-btn-sm wr2-btn-primary"
          aria-expanded={showWoven}
          onClick={() => setShowWoven((prev) => !prev)}
        >
          {showWoven
            ? isJa
              ? '織り込んだ完成例を閉じる'
              : 'Hide woven sentence'
            : isJa
              ? '上段の洞察と下段の具体を1文に織り込む例を見る'
              : 'Weave Rung 5 + Rung 1-2 into one sentence'}
        </button>
      </div>

      {showWoven && (
        <blockquote className="wr2-prose-quote" lang="en">
          &ldquo;{current.wovenSentence}&rdquo;
        </blockquote>
      )}
    </>
  )
}

function EmotionSpectrometerLab({ labData, isJa }) {
  const matrices = labData?.matrices || []
  const drills = labData?.drills || []
  const [matrixIdx, setMatrixIdx] = useState(0)
  const [selectedWord, setSelectedWord] = useState(matrices[0]?.entries?.[0]?.word || '')
  const [drillAnswers, setDrillAnswers] = useState({})

  const activeMatrix = matrices[matrixIdx] || matrices[0]
  if (!activeMatrix) return null

  const activeEntry =
    activeMatrix.entries.find((e) => e.word === selectedWord) || activeMatrix.entries[0]

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      <div
        className="wr2-chip-row"
        role="tablist"
        aria-label={isJa ? '感情の粒度マトリクス' : 'Emotional granularity matrices'}
      >
        {matrices.map((mat, idx) => (
          <button
            key={mat.id}
            type="button"
            role="tab"
            aria-selected={matrixIdx === idx}
            className={`wr2-style-chip${matrixIdx === idx ? ' is-active' : ''}`}
            onClick={() => {
              setMatrixIdx(idx)
              setSelectedWord(mat.entries[0]?.word || '')
            }}
          >
            {isJa ? mat.jaTitle : mat.title}
          </button>
        ))}
      </div>

      <div className="wr2-hairline-block">
        <div className="wr2-snapshot-head">
          <h3 className="wr2-lex-group-title">
            {activeMatrix.title}{' '}
            <span className="wr2-muted">
              ({isJa ? activeMatrix.jaCoarseLabel : activeMatrix.coarseLabel})
            </span>
          </h3>
        </div>
        <p className="wr2-small">{activeMatrix.summary}</p>

        <div className="wr2-chip-row">
          {activeMatrix.entries.map((entry) => {
            const isActive = activeEntry?.word === entry.word
            return (
              <button
                key={entry.word}
                type="button"
                aria-pressed={isActive}
                className={`wr2-style-chip${isActive ? ' is-active' : ''}`}
                onClick={() => setSelectedWord(entry.word)}
              >
                {entry.word}
              </button>
            )
          })}
        </div>

        {activeEntry && (
          <div className="wr2-hairline-block">
            <div className="wr2-snapshot-head">
              <strong className="wr2-section-heading" lang="en">
                {activeEntry.word}
              </strong>
              <span className="wr2-small">
                {isJa ? '強度:' : 'Intensity:'}{' '}
                <strong aria-label={`${activeEntry.intensity} / 5`}>
                  {'●'.repeat(activeEntry.intensity)}
                  {'○'.repeat(Math.max(0, 5 - activeEntry.intensity))}
                </strong>
                {' · '}
                {isJa ? '持続:' : 'Duration:'} <strong>{activeEntry.duration}</strong>
              </span>
            </div>
            <p className="wr2-prose-body">
              <strong>{isJa ? '心理的特徴: ' : 'Distinction: '}</strong>
              {activeEntry.distinction}
            </p>
            <p className="wr2-small">
              <strong>{isJa ? '典型的な場面: ' : 'Typical trigger: '}</strong>
              {activeEntry.trigger}
            </p>
            <div className="wr2-chip-row">
              <span className="wr2-small">{isJa ? '自然な連語:' : 'Collocations:'}</span>
              {activeEntry.collocations.map((col) => (
                <span key={col} className="wr2-tag wr2-tag-blue" lang="en">
                  {col}
                </span>
              ))}
            </div>
            <blockquote className="wr2-prose-quote" lang="en">
              &ldquo;{activeEntry.example}&rdquo;
            </blockquote>
          </div>
        )}

        <div className="wr2-table-wrap">
          <table className="wr2-table">
            <thead>
              <tr>
                <th>{isJa ? '語' : 'Word'}</th>
                <th>{isJa ? '心理的な違い' : 'Psychological distinction'}</th>
                <th>{isJa ? '例文' : 'Example'}</th>
              </tr>
            </thead>
            <tbody>
              {activeMatrix.entries.map((entry) => (
                <tr
                  key={entry.word}
                  className={activeEntry?.word === entry.word ? 'is-selected' : ''}
                >
                  <td lang="en">
                    <strong>{entry.word}</strong>
                  </td>
                  <td>{entry.distinction}</td>
                  <td className="wr2-serif" lang="en">
                    &ldquo;{entry.example}&rdquo;
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {drills.length > 0 && (
        <div className="wr2-hairline-block">
          <h3 className="wr2-lex-group-title">
            {isJa
              ? '場面に最も合う陰影を選ぶ'
              : 'Pick the sharpest shade for each scene'}
          </h3>
          <div className="wr2-lex-list">
            {drills.map((drill, idx) => {
              const chosen = drillAnswers[drill.id]
              const isCorrect = chosen === drill.answer
              return (
                <div key={drill.id} className="wr2-worksheet-step">
                  <p className="wr2-prose-body" lang="en">
                    <strong>{idx + 1}.</strong> {drill.scene}{' '}
                    <span className="wr2-muted">
                      ({isJa ? '元の語:' : 'instead of'} &ldquo;{drill.coarse}&rdquo;)
                    </span>
                  </p>
                  <div className="wr2-chip-row">
                    {drill.options.map((opt) => {
                      const selected = chosen === opt
                      return (
                        <button
                          key={opt}
                          type="button"
                          aria-pressed={selected}
                          className={`wr2-style-chip${selected ? ' is-active' : ''}`}
                          onClick={() => setDrillAnswers((prev) => ({ ...prev, [drill.id]: opt }))}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                  {chosen && (
                    <div
                      role="status"
                      className={`wr2-feedback-note${isCorrect ? ' is-match' : ''}`}
                    >
                      <strong>
                        {isCorrect
                          ? isJa
                            ? `的確です ("${drill.answer}"): `
                            : `Exact fit ("${drill.answer}"): `
                          : isJa
                            ? `最も的確なのは "${drill.answer}": `
                            : `"${drill.answer}" fits sharpest here: `}
                      </strong>
                      {drill.why}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

function ProgressiveRevisionLab({ labData, isJa }) {
  const cases = labData?.cases || []
  const voicePins = labData?.voicePins || []
  const [caseIdx, setCaseIdx] = useState(0)
  const [stageKey, setStageKey] = useState('stage2')
  const [showDiff, setShowDiff] = useState(true)
  const [pinnedIds, setPinnedIds] = useState(() => voicePins.map((p) => p.id))

  const current = cases[caseIdx] || cases[0]
  if (!current) return null

  const stages = [
    { key: 'stage0', label: isJa ? '初稿' : 'Stage 0: Original', text: current.stage0, note: '' },
    { key: 'pretentiousTrap', label: isJa ? '罠1: 背伸び難語' : 'Trap 1: Over-elevated', text: current.pretentiousTrap, note: current.pretentiousNote },
    { key: 'sterileTrap', label: isJa ? '罠2: 無機質な要約' : 'Trap 2: Sterile summary', text: current.sterileTrap, note: current.sterileNote },
    { key: 'stage1', label: isJa ? '第1推敲' : 'Stage 1: Grounded', text: current.stage1, note: current.stage1Note },
    { key: 'stage2', label: isJa ? '完成形' : 'Stage 2: Living voice', text: current.stage2, note: current.stage2Note },
  ].filter((s) => Boolean(s.text))

  const activeStage = stages.find((s) => s.key === stageKey) || stages[stages.length - 1]

  const togglePin = (pinId) => {
    setPinnedIds((prev) =>
      prev.includes(pinId) ? prev.filter((id) => id !== pinId) : [...prev, pinId],
    )
  }

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      {cases.length > 1 && (
        <div className="wr2-segmented" role="tablist" aria-label={isJa ? '事例を選ぶ' : 'Select case'}>
          {cases.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={caseIdx === idx}
              className={caseIdx === idx ? 'is-active' : ''}
              onClick={() => {
                setCaseIdx(idx)
                setStageKey('stage2')
              }}
            >
              {isJa ? c.jaTitle || c.title : c.title}
            </button>
          ))}
        </div>
      )}

      {voicePins.length > 0 && (
        <div className="wr2-hairline-block">
          <span className="wr2-field-label">
            {isJa
              ? '保護するフレーズ（Voice Pins）をクリック:'
              : 'Protected Voice Pins (phrases to keep alive across edits):'}
          </span>
          <div className="wr2-chip-row">
            {voicePins.map((pin) => {
              const pinned = pinnedIds.includes(pin.id)
              return (
                <button
                  key={pin.id}
                  type="button"
                  aria-pressed={pinned}
                  className={`wr2-style-chip${pinned ? ' is-active' : ''}`}
                  onClick={() => togglePin(pin.id)}
                >
                  {pinned ? '★ ' : '☆ '}
                  <span lang="en">&ldquo;{pin.phrase}&rdquo;</span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div
        className="wr2-chip-row"
        role="tablist"
        aria-label={isJa ? '推敲の段階を比較' : 'Compare revision versions'}
      >
        {stages.map((s) => (
          <button
            key={s.key}
            type="button"
            role="tab"
            aria-selected={activeStage.key === s.key}
            className={`wr2-style-chip${activeStage.key === s.key ? ' is-active' : ''}`}
            onClick={() => setStageKey(s.key)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="wr2-hairline-block">
        <div className="wr2-snapshot-head">
          <strong className="wr2-lex-term">{activeStage.label}</strong>
          <div className="wr2-btn-group">
            <span className="wr2-tag">
              {writingWordCount(activeStage.text)} {isJa ? '語' : 'words'}
            </span>
            {activeStage.key !== 'stage0' && (
              <button
                type="button"
                className="wr2-btn wr2-btn-xs"
                aria-pressed={showDiff}
                onClick={() => setShowDiff((prev) => !prev)}
              >
                {showDiff
                  ? isJa
                    ? '差分を隠す'
                    : 'Hide diff'
                  : isJa
                    ? '初稿との差分を表示'
                    : 'Show diff vs. Stage 0'}
              </button>
            )}
          </div>
        </div>

        {activeStage.key !== 'stage0' && showDiff ? (
          <DiffInlineView oldText={current.stage0} newText={activeStage.text} isJa={isJa} />
        ) : (
          <blockquote className="wr2-prose-quote" lang="en">
            {activeStage.text}
          </blockquote>
        )}

        {activeStage.key === 'stage0' && Array.isArray(current.diagnosis) && current.diagnosis.length > 0 && (
          <div className="wr2-lex-list">
            {current.diagnosis.map((line) => (
              <div key={line} className="wr2-obs-row">
                {line}
              </div>
            ))}
          </div>
        )}

        {activeStage.note && (
          <p className="wr2-takeaway-line">
            <strong>{isJa ? '編集メモ: ' : 'Note: '}</strong>
            {activeStage.note}
          </p>
        )}
      </div>
    </>
  )
}

function WordCalibratorLab({ labData, isJa }) {
  const triplets = labData?.triplets || []
  const [idx, setIdx] = useState(0)
  const [selectedKind, setSelectedKind] = useState(null)

  const current = triplets[idx] || triplets[0]
  if (!current) return null

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      <div className="wr2-chip-row" role="tablist" aria-label={isJa ? '比較セットを選ぶ' : 'Select calibration set'}>
        {triplets.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={idx === i}
            className={`wr2-style-chip${idx === i ? ' is-active' : ''}`}
            onClick={() => {
              setIdx(i)
              setSelectedKind(null)
            }}
          >
            {i + 1}. {t.situation}
          </button>
        ))}
      </div>

      <div className="wr2-choice-list">
        {current.cards.map((card, cIdx) => {
          const picked = selectedKind === card.kind
          return (
            <button
              key={card.kind}
              type="button"
              aria-pressed={picked}
              className={`wr2-choice-row${picked ? ' is-selected' : ''}`}
              onClick={() => setSelectedKind(card.kind)}
            >
              <span className="wr2-kicker">
                {selectedKind !== null
                  ? card.label
                  : isJa
                    ? `選択肢 ${String.fromCharCode(65 + cIdx)}`
                    : `Option ${String.fromCharCode(65 + cIdx)}`}
              </span>
              <p className="wr2-prose-body" lang="en">
                &ldquo;{card.text}&rdquo;
              </p>
            </button>
          )
        })}
      </div>

      {selectedKind && (
        <div
          role="status"
          className={`wr2-feedback-note${selectedKind === 'exact' ? ' is-match' : ''}`}
        >
          <strong>
            {selectedKind === 'exact'
              ? isJa
                ? '的確な日常語: '
                : 'Exact everyday word: '
              : selectedKind === 'pretentious'
                ? isJa
                  ? '過剰に飾った語彙: '
                  : 'Over-elevated wording: '
                : isJa
                  ? 'やや曖昧な表現: '
                  : 'Too vague: '}
          </strong>
          {current.explanation}
        </div>
      )}
    </>
  )
}

function CadenceLab({ labData, isJa }) {
  const versions = labData?.versions || []
  const [verIdx, setVerIdx] = useState(1)
  const [highlightStress, setHighlightStress] = useState(true)
  const [speaking, setSpeaking] = useState(false)

  const current = versions[verIdx] || versions[0]
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        try {
          window.speechSynthesis.cancel()
        } catch {
          // Ignore synthesis cancel failure.
        }
      }
    }
  }, [verIdx])

  if (!current) return null
  const maxWords = Math.max(28, ...current.sentences.map((s) => s.words))

  const handleReadAloud = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      return
    }
    try {
      window.speechSynthesis.cancel()
      if (speaking) {
        setSpeaking(false)
        return
      }
      const fullText = current.sentences.map((s) => s.text).join(' ')
      const utter = new SpeechSynthesisUtterance(fullText)
      utter.lang = 'en-US'
      utter.rate = 0.96
      utter.onend = () => setSpeaking(false)
      utter.onerror = () => setSpeaking(false)
      setSpeaking(true)
      window.speechSynthesis.speak(utter)
    } catch {
      setSpeaking(false)
    }
  }

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      <div className="wr2-snapshot-head">
        <div className="wr2-segmented" role="tablist" aria-label={isJa ? 'リズム比較' : 'Compare cadence'}>
          {versions.map((v, i) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={verIdx === i}
              className={verIdx === i ? 'is-active' : ''}
              onClick={() => setVerIdx(i)}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="wr2-btn-group">
          <button
            type="button"
            className="wr2-btn wr2-btn-xs"
            aria-pressed={highlightStress}
            onClick={() => setHighlightStress((prev) => !prev)}
          >
            {highlightStress
              ? isJa
                ? '文末アクセント: ON'
                : 'End stress: ON'
              : isJa
                ? '文末アクセント: OFF'
                : 'End stress: OFF'}
          </button>
          {typeof window !== 'undefined' && window.speechSynthesis && (
            <button
              type="button"
              className="wr2-btn wr2-btn-xs"
              onClick={handleReadAloud}
            >
              {speaking
                ? isJa
                  ? '停止'
                  : 'Stop'
                : isJa
                  ? '読み上げ'
                  : 'Read aloud'}
            </button>
          )}
        </div>
      </div>

      <p className="wr2-small">{current.summary}</p>

      <div className="wr2-lex-list">
        {current.sentences.map((s, idx) => {
          const pct = Math.max(10, Math.round((s.words / maxWords) * 100))
          const isShort = s.words <= 8
          const isLong = s.words >= 22
          const barClass = isShort ? 'is-short' : isLong ? 'is-long' : ''
          const endIndex = s.text.lastIndexOf(s.stressEnd)
          const prefix = endIndex >= 0 ? s.text.slice(0, endIndex) : s.text
          const tail = endIndex >= 0 ? s.text.slice(endIndex) : ''

          return (
            <div key={idx} className="wr2-lex-item">
              <div className="wr2-rhythm-row">
                <span className="wr2-mono">S{idx + 1}</span>
                <div className="wr2-rhythm-track" aria-hidden="true">
                  <div className={`wr2-rhythm-bar ${barClass}`.trim()} style={{ width: `${pct}%` }} />
                </div>
                <span className="wr2-mono">{s.words}w</span>
              </div>
              <p className="wr2-prose-body wr2-serif" lang="en">
                {highlightStress && tail ? (
                  <>
                    {prefix}
                    <mark className="wr2-highlight">{tail}</mark>
                  </>
                ) : (
                  s.text
                )}
              </p>
              {s.verbNote && <span className="wr2-small">{s.verbNote}</span>}
            </div>
          )
        })}
      </div>
    </>
  )
}

function TransitionDetoxLab({ labData, isJa }) {
  const [view, setView] = useState('before')
  const beforeSentences = labData?.beforeSentences || []
  const afterBridges = labData?.afterBridges || []

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      <div className="wr2-segmented" role="tablist" aria-label={isJa ? '接続語デトックス表示' : 'Transition modes'}>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'before'}
          className={view === 'before' ? 'is-active' : ''}
          onClick={() => setView('before')}
        >
          {isJa ? '1. 接続語を確認' : '1. Connectors'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'stripped'}
          className={view === 'stripped' ? 'is-active' : ''}
          onClick={() => setView('stripped')}
        >
          {isJa ? '2. 接続語を外す' : '2. Strip connectors'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === 'cohesion'}
          className={view === 'cohesion' ? 'is-active' : ''}
          onClick={() => setView('cohesion')}
        >
          {isJa ? '3. 旧情報→新情報の連鎖' : '3. Old-to-new links'}
        </button>
      </div>

      {view !== 'cohesion' ? (
        <div className="wr2-hairline-block">
          <blockquote className="wr2-prose-quote" lang="en">
            {beforeSentences.map((s, i) => (
              <span key={i}>
                {view === 'before' ? (
                  <mark className="wr2-highlight">{s.crutch}</mark>
                ) : (
                  <del className="wr2-diff-del">{s.crutch}</del>
                )}{' '}
                {s.body}{' '}
              </span>
            ))}
          </blockquote>
          <p className="wr2-small">
            {view === 'before'
              ? isJa
                ? '6つの定型接続語が機械的なリズムを生んでいます。'
                : 'Six mechanical connectors give the paragraph an exam-essay cadence.'
              : isJa
                ? '接続語を外すと文同士のつながりの弱さが見えます。タブ3で自然な連鎖を確認しましょう。'
                : 'Removing the connectors reveals where sentences were listed rather than linked.'}
          </p>
        </div>
      ) : (
        <div className="wr2-lex-list">
          {afterBridges.map((item, idx) => (
            <div key={idx} className="wr2-lex-item">
              <div className="wr2-chip-row">
                <span className="wr2-tag">
                  {isJa ? '旧情報:' : 'Old:'} {item.oldAnchor}
                </span>
                <span className="wr2-tag wr2-tag-blue">
                  {isJa ? '新情報:' : 'New:'} {item.newWeight}
                </span>
              </div>
              <p className="wr2-prose-body wr2-serif" lang="en">
                {item.sentence}
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

function ClicheDetoxLab({ labData, isJa }) {
  const tokens = labData?.tokens || []
  const [activeId, setActiveId] = useState(tokens[0]?.id || null)
  const [showClean, setShowClean] = useState(false)

  const selected = tokens.find((t) => t.id === activeId) || tokens[0]
  const kindLabels = {
    filler: isJa ? '前置き・冗長語' : 'Filler',
    cliche: isJa ? '定型句' : 'Stock cliché',
    inflated: isJa ? '硬すぎる語彙' : 'Inflated diction',
    voice: isJa ? '★ 残すべき声' : '★ Voice pin (keep)',
  }

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      <div className="wr2-chip-row">
        {tokens.map((tok) => {
          const active = selected?.id === tok.id
          return (
            <button
              key={tok.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveId(tok.id)}
              lang="en"
              className={`wr2-style-chip${active ? ' is-active' : ''}`}
            >
              {tok.kind === 'voice' ? '★ ' : ''}
              {tok.text}
            </button>
          )
        })}
      </div>

      {selected && (
        <div
          role="status"
          className={`wr2-feedback-note${selected.kind === 'voice' ? ' is-match' : ''}`}
        >
          <strong>
            {kindLabels[selected.kind] || kindLabels.filler}: <span lang="en">&ldquo;{selected.text}&rdquo;</span>
          </strong>
          <p className="wr2-small">{selected.diagnosis}</p>
          <p className="wr2-small">
            <strong>{isJa ? '処置: ' : 'Move: '}</strong>
            <code className="wr2-inline-code">{selected.fix}</code>
          </p>
        </div>
      )}

      <div>
        <button
          type="button"
          className="wr2-btn wr2-btn-sm wr2-btn-primary"
          aria-expanded={showClean}
          onClick={() => setShowClean((prev) => !prev)}
        >
          {showClean
            ? isJa
              ? '推敲後の文章を閉じる'
              : 'Hide tightened version'
            : isJa
              ? '贅肉を削り、声のピンを残した完成形を見る'
              : 'Show tightened version (voice pins preserved)'}
        </button>
      </div>

      {showClean && (
        <blockquote className="wr2-prose-quote" lang="en">
          {labData.cleanVersion}
        </blockquote>
      )}
    </>
  )
}

function IdeaDeepenerLab({ labData, isJa }) {
  const tracks = labData?.tracks || []
  const [trackIdx, setTrackIdx] = useState(0)
  const [revealedCount, setRevealedCount] = useState(2)

  const current = tracks[trackIdx] || tracks[0]
  if (!current) return null

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      <div className="wr2-segmented" role="tablist" aria-label={isJa ? '思考テーマを選ぶ' : 'Select topic'}>
        {tracks.map((tr, i) => (
          <button
            key={tr.id}
            type="button"
            role="tab"
            aria-selected={trackIdx === i}
            className={trackIdx === i ? 'is-active' : ''}
            onClick={() => {
              setTrackIdx(i)
              setRevealedCount(2)
            }}
          >
            {tr.label}
          </button>
        ))}
      </div>

      <div className="wr2-lex-list">
        {current.turns.slice(0, revealedCount).map((turn) => (
          <div key={turn.step} className="wr2-worksheet-step">
            <span className="wr2-kicker">{turn.step}</span>
            <span className="wr2-small">{turn.prompt}</span>
            <blockquote className="wr2-prose-quote" lang="en">
              &ldquo;{turn.text}&rdquo;
            </blockquote>
            <p className="wr2-small">{turn.note}</p>
          </div>
        ))}
      </div>

      <div className="wr2-btn-group">
        {revealedCount < current.turns.length ? (
          <button
            type="button"
            className="wr2-btn wr2-btn-sm wr2-btn-primary"
            onClick={() => setRevealedCount((c) => Math.min(current.turns.length, c + 1))}
          >
            {isJa
              ? `次の問いへ進む (${revealedCount + 1} / ${current.turns.length}) →`
              : `Next turn (${revealedCount + 1} of ${current.turns.length}) →`}
          </button>
        ) : (
          <button
            type="button"
            className="wr2-btn wr2-btn-sm"
            onClick={() => setRevealedCount(1)}
          >
            {isJa ? '最初から見直す' : 'Reset to Turn 1'}
          </button>
        )}
      </div>
    </>
  )
}

function AnnotatedContrastLab({ labData, isJa }) {
  const cards = labData?.cards || []
  const [selectedId, setSelectedId] = useState(cards[cards.length - 1]?.id || cards[0]?.id)
  const active = cards.find((c) => c.id === selectedId) || cards[0]
  if (!active) return null

  return (
    <>
      <p className="wr2-small">{labData.prompt}</p>

      <div className="wr2-chip-row" role="tablist" aria-label={isJa ? '表現を比較' : 'Compare versions'}>
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            role="tab"
            aria-selected={active.id === card.id}
            className={`wr2-style-chip${active.id === card.id ? ' is-active' : ''}`}
            onClick={() => setSelectedId(card.id)}
          >
            {card.badge}
          </button>
        ))}
      </div>

      <div className="wr2-hairline-block">
        <strong className="wr2-lex-term">{active.badge}</strong>
        <blockquote className="wr2-prose-quote" lang="en">
          {active.text}
        </blockquote>
        {Array.isArray(active.annotations) && active.annotations.length > 0 && (
          <div className="wr2-lex-list">
            {active.annotations.map((note) => (
              <div key={note} className="wr2-obs-row">
                {note}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function VoiceSynthesisLab({ labData, isJa }) {
  const triad = labData?.registerTriad || []
  const rubric = labData?.rubric || []
  const [regId, setRegId] = useState(triad[0]?.id || '')
  const activeReg = triad.find((r) => r.id === regId) || triad[0]

  return (
    <>
      <p className="wr2-small">{labData.instruction}</p>

      {activeReg && (
        <div className="wr2-hairline-block">
          <span className="wr2-field-label">
            {isJa
              ? '同じ題材を3つのレジスターで書き分ける:'
              : 'One subject across three registers:'}
          </span>
          <div className="wr2-segmented" role="tablist" aria-label={isJa ? 'レジスター選択' : 'Choose register'}>
            {triad.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeReg.id === item.id}
                className={activeReg.id === item.id ? 'is-active' : ''}
                onClick={() => setRegId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <blockquote className="wr2-prose-quote" lang="en">
            {activeReg.text}
          </blockquote>
          <p className="wr2-takeaway-line">
            <strong>{isJa ? '技法: ' : 'Craft move: '}</strong>
            {activeReg.craftMove}
          </p>
        </div>
      )}

      {rubric.length > 0 && (
        <div className="wr2-hairline-block">
          <h3 className="wr2-lex-group-title">
            {isJa ? '6軸エクスプレッシブ・ルーブリック' : 'Six-dimension expressive rubric'}
          </h3>
          <div className="wr2-table-wrap">
            <table className="wr2-table">
              <thead>
                <tr>
                  <th>{isJa ? '評価軸' : 'Dimension'}</th>
                  <th>{isJa ? '平板・曖昧な習慣' : 'Flat or vague habit'}</th>
                  <th>{isJa ? '豊かな表現' : 'Clear & expressive'}</th>
                </tr>
              </thead>
              <tbody>
                {rubric.map((row) => (
                  <tr key={row.dimension}>
                    <td>
                      <strong>{row.dimension}</strong>
                      <div className="wr2-small">{row.anchors}</div>
                    </td>
                    <td className="wr2-muted">{row.flat}</td>
                    <td>{row.expressive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  )
}

function ExpressionLabRenderer({ lesson, isJa }) {
  switch (lesson.labKind) {
    case 'abstraction-elevator':
      return <AbstractionElevatorLab labData={lesson.labData} isJa={isJa} />
    case 'emotion-spectrometer':
      return <EmotionSpectrometerLab labData={lesson.labData} isJa={isJa} />
    case 'revision-walkthrough':
      return <ProgressiveRevisionLab labData={lesson.labData} isJa={isJa} />
    case 'word-calibrator':
      return <WordCalibratorLab labData={lesson.labData} isJa={isJa} />
    case 'cadence-lab':
      return <CadenceLab labData={lesson.labData} isJa={isJa} />
    case 'transition-detox':
      return <TransitionDetoxLab labData={lesson.labData} isJa={isJa} />
    case 'cliche-detox':
      return <ClicheDetoxLab labData={lesson.labData} isJa={isJa} />
    case 'idea-deepener':
      return <IdeaDeepenerLab labData={lesson.labData} isJa={isJa} />
    case 'annotated-contrast':
      return <AnnotatedContrastLab labData={lesson.labData} isJa={isJa} />
    case 'voice-synthesis':
      return <VoiceSynthesisLab labData={lesson.labData} isJa={isJa} />
    default:
      return null
  }
}

// ===========================================================================
// SHARED STUDY SECTIONS: CONTRAST, LITERARY EXCERPTS, LINKED LAB PROMPTS
// ===========================================================================

function QuickContrastCard({ contrasts, isJa }) {
  const [lens, setLens] = useState('livingVoice')
  if (!contrasts) return null

  const tabs = [
    { key: 'weak', label: isJa ? '漠然とした草稿' : 'Vague draft', text: contrasts.weak },
    contrasts.pretentiousTrap && {
      key: 'pretentiousTrap',
      label: isJa ? '背伸び難語' : 'Over-elevated',
      text: contrasts.pretentiousTrap,
    },
    contrasts.sterileTrap && {
      key: 'sterileTrap',
      label: isJa ? '無機質な要約' : 'Sterile summary',
      text: contrasts.sterileTrap,
    },
    { key: 'livingVoice', label: isJa ? '生きた声' : 'Living voice', text: contrasts.livingVoice },
  ].filter(Boolean)

  const current = tabs.find((t) => t.key === lens) || tabs[tabs.length - 1]

  return (
    <section className="wr2-surface" aria-label={isJa ? '表現対比サンプル' : 'Voice contrast'}>
      <div className="wr2-surface-head">
        <div>
          <span className="wr2-kicker">{isJa ? '表現の対比' : 'Side-by-side contrast'}</span>
          <h3 className="wr2-surface-title">{contrasts.context}</h3>
        </div>
        <div className="wr2-segmented" role="tablist" aria-label={isJa ? '比較バージョン' : 'Contrast versions'}>
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={current.key === tab.key}
              className={current.key === tab.key ? 'is-active' : ''}
              onClick={() => setLens(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="wr2-surface-body">
        <blockquote className="wr2-prose-quote" lang="en">
          {current.text}
        </blockquote>
        {contrasts.editorialNote && (
          <p className="wr2-takeaway-line">
            <strong>{isJa ? 'ポイント: ' : 'Why it works: '}</strong>
            {contrasts.editorialNote}
          </p>
        )}
      </div>
    </section>
  )
}

function MasterworkSpotlightCard({ excerptId, isJa }) {
  const excerpt = getLiteraryExcerpt(excerptId)
  if (!excerpt) return null

  return (
    <article className="wr2-excerpt-card">
      <div className="wr2-excerpt-head">
        <div>
          <span className="wr2-kicker">
            {isJa ? '名文の精読' : 'Literary exemplar'}
          </span>
          <h3 className="wr2-excerpt-title">
            {isJa && excerpt.jaTitle ? `${excerpt.title} (${excerpt.jaTitle})` : excerpt.title}
          </h3>
        </div>
        <span className="wr2-mono wr2-muted">
          {excerpt.year} · {excerpt.wordCount}w
        </span>
      </div>

      <div className="wr2-excerpt-source">
        <span>
          <strong>{excerpt.author}</strong> · <em>{excerpt.work}</em>
        </span>
        {excerpt.sourceUrl && (
          <a href={excerpt.sourceUrl} target="_blank" rel="noopener noreferrer">
            {excerpt.sourceLabel || (isJa ? '原典を開く' : 'Primary source')} ↗
          </a>
        )}
      </div>

      <blockquote className="wr2-excerpt-quote" lang="en">
        &ldquo;{excerpt.text}&rdquo;
      </blockquote>

      <div className="wr2-excerpt-analysis">
        <p className="wr2-prose-body">{excerpt.craftAnalysis}</p>
        {isJa && excerpt.jaCraftAnalysis && (
          <p className="wr2-jp" lang="ja">
            {excerpt.jaCraftAnalysis}
          </p>
        )}
      </div>
    </article>
  )
}

function ApplyInWritingLabStrip({ linkedPromptIds, isJa, onNavigate }) {
  const prompts = useMemo(
    () => (linkedPromptIds || []).map((pid) => getPromptMeta(pid)).filter(Boolean),
    [linkedPromptIds],
  )
  if (prompts.length === 0) return null

  return (
    <section className="wr2-topic-section" aria-label={isJa ? 'ライティング・ラボで書く' : 'Practice with Writing Lab prompts'}>
      <div>
        <span className="wr2-kicker">{isJa ? 'ライティング・ラボ連携' : 'Writing Lab'}</span>
        <h2 className="wr2-section-heading">
          {isJa ? 'この技法を活かせるテーマ' : 'Matched Writing Lab prompts'}
        </h2>
      </div>

      <div className="wr2-linked-list">
        {prompts.map((p) => {
          const href = `#/application/writing/lab?prompt=${encodeURIComponent(p.id)}`
          return (
            <NavLink
              key={p.id}
              href={href}
              onNavigate={onNavigate}
              className="wr2-linked-row"
            >
              <span className="wr2-topic-copy">
                <strong className="wr2-topic-title" lang="en">{p.title}</strong>
                <span className="wr2-topic-tagline" lang="en">
                  {p.prompt.length > 130 ? `${p.prompt.slice(0, 127).trim()}...` : p.prompt}
                </span>
              </span>
              <span className="wr2-topic-arrow" aria-hidden="true">→</span>
            </NavLink>
          )
        })}
      </div>
    </section>
  )
}

// ===========================================================================
// PRACTICE MODE WORKSPACE (Unified 68ch Writing Sheet)
// ===========================================================================

function ExpressionPracticeWorkspace({ lesson, isJa, onNavigate }) {
  const storage = useMemo(() => getSafeStorage(), [])
  const draftId = `exp-${lesson.id}`
  const editorId = useId()
  const modelsId = useId()

  const [draft, setDraft] = useState(() => readWritingDraft(storage, draftId))
  const [fontId, setFontId] = useState('literata')
  const [snapshots, setSnapshots] = useState(() => readSnapshots(storage, draftId))
  const [compareSnapId, setCompareSnapId] = useState('')
  const [showCraftCheck, setShowCraftCheck] = useState(false)
  const [showSnapshots, setShowSnapshots] = useState(false)
  const [showModels, setShowModels] = useState(false)
  const [checkedCriteria, setCheckedCriteria] = useState({})
  const [statusMsg, setStatusMsg] = useState('')
  const [confirmLoadSource, setConfirmLoadSource] = useState(false)

  useEffect(() => {
    setDraft(readWritingDraft(storage, draftId))
    setSnapshots(readSnapshots(storage, draftId))
    setCompareSnapId('')
    setShowCraftCheck(false)
    setShowSnapshots(false)
    setShowModels(false)
    setCheckedCriteria({})
    setStatusMsg('')
    setConfirmLoadSource(false)
  }, [storage, draftId])

  const handleDraftChange = (nextText) => {
    const clipped = String(nextText ?? '').slice(0, WRITING_DRAFT_LIMIT)
    setDraft(clipped)
    setConfirmLoadSource(false)
    saveWritingDraft(storage, draftId, clipped)
    if (clipped.trim()) {
      saveWritingMeta(storage, {
        lastId: draftId,
        lastStream: 'expression',
        lastTitle: `Lesson ${lesson.id}: ${lesson.title}`,
      })
    }
    setStatusMsg('')
  }

  const handleLoadSourceDraft = () => {
    if (!lesson.exercise?.sourceDraft) return
    if (draft.trim() && !confirmLoadSource) {
      setConfirmLoadSource(true)
      return
    }
    handleDraftChange(lesson.exercise.sourceDraft)
    setConfirmLoadSource(false)
    setStatusMsg(isJa ? '元の草稿を読み込みました' : 'Loaded source draft.')
  }

  const handleSaveSnapshot = () => {
    if (!draft.trim()) return
    const saved = saveSnapshot(storage, draftId, draft, `Lesson ${lesson.id} - Rev ${snapshots.length + 1}`)
    if (saved) {
      setSnapshots(readSnapshots(storage, draftId))
      setShowSnapshots(true)
      setStatusMsg(isJa ? `スナップショット保存 (${saved.words}語)` : `Saved snapshot (${saved.words}w).`)
    }
  }

  const handleCopy = async () => {
    if (!draft.trim()) return
    try {
      await navigator.clipboard.writeText(draft)
      setStatusMsg(isJa ? 'コピーしました' : 'Copied.')
    } catch {
      setStatusMsg(isJa ? 'コピーできませんでした' : 'Clipboard unavailable.')
    }
  }

  const handleDownload = () => {
    if (!draft.trim()) return
    const header = `The Art of Expression - Lesson ${lesson.id}: ${lesson.title}\n\n`
    downloadTextFile(`artico-expression-${lesson.id}.txt`, header + draft)
    setStatusMsg(isJa ? '.txtを書き出しました' : 'Downloaded .txt.')
  }

  const wordCount = useMemo(() => writingWordCount(draft), [draft])
  const activeFont = FONT_OPTIONS.find((f) => f.id === fontId) || FONT_OPTIONS[0]
  const craftReport = useMemo(
    () => (showCraftCheck ? analyzeExpressiveDraft(draft) : null),
    [showCraftCheck, draft],
  )
  const compareSnap = snapshots.find((s) => s.id === compareSnapId) || null

  return (
    <div className="wr2-stack">
      <section className="wr2-writing-sheet" aria-label={isJa ? '実践ライティング・シート' : 'Practice writing sheet'}>
        <div className="wr2-sheet-body">
          <div className="wr2-sheet-meta">
            <span>
              {isJa ? `レッスン ${lesson.id} 実践課題` : `Lesson ${lesson.id} practice`}
            </span>
            <div className="wr2-segmented" role="group" aria-label={isJa ? '書体' : 'Typeface'}>
              {FONT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={fontId === opt.id ? 'is-active' : ''}
                  aria-pressed={fontId === opt.id}
                  onClick={() => setFontId(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <p className="wr2-prose-body" lang="en">
            {lesson.exercise.prompt}
          </p>
          {isJa && lesson.exercise.jaPrompt && (
            <p className="wr2-jp" lang="ja">
              {lesson.exercise.jaPrompt}
            </p>
          )}

          {lesson.exercise.sourceDraft && (
            <div className="wr2-whisper-strip">
              <div className="wr2-whisper-header">
                <span className="wr2-whisper-title">
                  {isJa ? '書き直し用のベース草稿' : 'Source draft to revise'}
                </span>
                <button
                  type="button"
                  className="wr2-btn wr2-btn-xs"
                  onClick={handleLoadSourceDraft}
                >
                  {confirmLoadSource
                    ? isJa
                      ? '上書きして読み込む'
                      : 'Confirm replace'
                    : isJa
                      ? 'シートへ読み込む'
                      : 'Load into sheet'}
                </button>
              </div>
              <blockquote className="wr2-prose-quote" lang="en">
                {lesson.exercise.sourceDraft}
              </blockquote>
            </div>
          )}

          <div className="wr2-canvas-wrap">
            <label htmlFor={editorId} className="wr2-sr-only">
              {isJa ? '英文下書き' : 'Your expressive draft'}
            </label>
            <textarea
              id={editorId}
              lang="en"
              className={`wr2-canvas-textarea ${activeFont.className}`.trim()}
              value={draft}
              maxLength={WRITING_DRAFT_LIMIT}
              onChange={(e) => handleDraftChange(e.target.value)}
              rows={12}
              placeholder={
                isJa
                  ? 'まずは自分の言葉で英語を書いてみましょう...'
                  : 'Write freely in your own voice...'
              }
            />
          </div>

          <div className="wr2-sheet-footer">
            <div className="wr2-draft-status" role="status" aria-live="polite">
              <span>
                <strong>{wordCount}</strong> {isJa ? '語' : wordCount === 1 ? 'word' : 'words'}
              </span>
              {wordCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {formatSecondsCompact(Math.ceil((wordCount / 183) * 60), isJa)}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{isJa ? '自動保存' : 'Saved locally'}</span>
              {statusMsg && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="wr2-status-notice">{statusMsg}</span>
                </>
              )}
            </div>

            <div className="wr2-btn-group">
              <button
                type="button"
                className={`wr2-btn wr2-btn-xs${showCraftCheck ? ' wr2-btn-primary' : ''}`}
                aria-pressed={showCraftCheck}
                onClick={() => setShowCraftCheck((prev) => !prev)}
              >
                {isJa ? '点検' : 'Craft Check'}
              </button>
              <button
                type="button"
                className="wr2-btn wr2-btn-xs"
                disabled={!draft.trim()}
                onClick={handleSaveSnapshot}
              >
                {isJa ? '履歴保存' : 'Save Snapshot'}
              </button>
              {snapshots.length > 0 && (
                <button
                  type="button"
                  className={`wr2-btn wr2-btn-xs${showSnapshots ? ' wr2-btn-primary' : ''}`}
                  aria-expanded={showSnapshots}
                  onClick={() => setShowSnapshots((prev) => !prev)}
                >
                  {isJa ? `履歴 (${snapshots.length})` : `Snapshots (${snapshots.length})`}
                </button>
              )}
              <button type="button" className="wr2-btn wr2-btn-xs" disabled={!draft.trim()} onClick={handleCopy}>
                {isJa ? 'コピー' : 'Copy'}
              </button>
              <button type="button" className="wr2-btn wr2-btn-xs" disabled={!draft.trim()} onClick={handleDownload}>
                .txt
              </button>
            </div>
          </div>

          {showSnapshots && snapshots.length > 0 && (
            <div className="wr2-sheet-drawer">
              <div className="wr2-snapshot-head">
                <strong className="wr2-lex-term">
                  {isJa ? `スナップショット (${snapshots.length})` : `Revision snapshots (${snapshots.length})`}
                </strong>
                <button
                  type="button"
                  className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                  onClick={() => setShowSnapshots(false)}
                >
                  {isJa ? '閉じる' : 'Close'}
                </button>
              </div>
              <div className="wr2-chip-row">
                {snapshots.map((snap) => {
                  const active = compareSnapId === snap.id
                  return (
                    <button
                      key={snap.id}
                      type="button"
                      aria-pressed={active}
                      className={`wr2-style-chip${active ? ' is-active' : ''}`}
                      onClick={() => setCompareSnapId(active ? '' : snap.id)}
                    >
                      {snap.label} ({snap.words}w)
                    </button>
                  )
                })}
              </div>
              {compareSnap && (
                <DiffInlineView oldText={compareSnap.text} newText={draft} isJa={isJa} />
              )}
            </div>
          )}

          {showCraftCheck && craftReport && (
            <div className="wr2-sheet-drawer" aria-label={isJa ? 'クラフト点検' : 'Craft Check'}>
              <p className="wr2-small">
                {isJa ? EXPRESSIVE_DIAGNOSTIC_NOTE_JA : EXPRESSIVE_DIAGNOSTIC_NOTE}
              </p>
              <div className="wr2-metrics-line">
                <span>
                  <strong>{craftReport.words}</strong> {isJa ? '語' : 'words'}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong>{craftReport.sentences}</strong> {isJa ? '文' : 'sentences'}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong>{craftReport.avgSentenceLength}w</strong> {isJa ? '平均' : 'avg'}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong>{craftReport.sensoryAnchors.activeChannels.length}/5</strong> {isJa ? '五感' : 'sensory'}
                </span>
              </div>

              {craftReport.sentenceLengths.length > 0 && (
                <div className="wr2-rhythm-strip">
                  {craftReport.sentenceLengths.slice(0, 18).map((len, i) => {
                    const pct = Math.min(100, Math.max(8, Math.round((len / 36) * 100)))
                    const barClass = len <= 8 ? 'is-short' : len >= 25 ? 'is-long' : ''
                    return (
                      <div key={i} className="wr2-rhythm-row">
                        <span className="wr2-mono">S{i + 1}</span>
                        <div className="wr2-rhythm-track" aria-hidden="true">
                          <div className={`wr2-rhythm-bar ${barClass}`.trim()} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="wr2-mono">{len}w</span>
                      </div>
                    )
                  })}
                </div>
              )}

              <div>
                {craftReport.observations.map((obs, idx) => (
                  <div key={idx} className="wr2-obs-row">
                    <strong>{isJa ? obs.jaTitle || obs.title : obs.title}</strong>
                    <span>{isJa ? obs.jaDetail || obs.detail : obs.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="wr2-reading-col">
        <section className="wr2-surface">
          <div className="wr2-surface-head">
            <h2 className="wr2-surface-title">
              {isJa ? '自己推敲チェックポイント' : 'Self-review criteria'}
            </h2>
          </div>
          <div className="wr2-surface-body">
            <div>
              {(lesson.exercise.criteria || []).map((criterion, idx) => {
                const checked = Boolean(checkedCriteria[idx])
                return (
                  <label key={idx} className="wr2-checklist-check">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() =>
                        setCheckedCriteria((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                    />
                    <span>{criterion}</span>
                  </label>
                )
              })}
            </div>
          </div>
        </section>

        <section className="wr2-surface">
          <div className="wr2-surface-head">
            <div>
              <h2 className="wr2-surface-title">
                {isJa ? '2つの実践モデル' : 'Two worked approaches'}
              </h2>
              <p className="wr2-small">
                {isJa
                  ? '自分の下書きを書いたあとで、異なる2つの語り口を見比べてみましょう。'
                  : 'Compare two distinct voices responding to this exercise after drafting your own.'}
              </p>
            </div>
            <button
              type="button"
              className="wr2-btn wr2-btn-sm"
              aria-expanded={showModels}
              aria-controls={modelsId}
              onClick={() => setShowModels((prev) => !prev)}
            >
              {showModels
                ? isJa
                  ? '閉じる'
                  : 'Hide'
                : isJa
                  ? '2つのモデルを見る'
                  : 'Show 2 models'}
            </button>
          </div>

          {showModels && (
            <div id={modelsId} className="wr2-surface-body">
              {(lesson.exercise.workedModels || []).map((model, idx) => (
                <article key={model.label} className={idx > 0 ? 'wr2-hairline-block' : ''}>
                  <strong className="wr2-lex-term">{model.label}</strong>
                  {model.voiceNote && <p className="wr2-small">{model.voiceNote}</p>}
                  <blockquote className="wr2-prose-quote" lang="en">
                    {model.text}
                  </blockquote>
                  <p className="wr2-takeaway-line">
                    <strong>{isJa ? 'なぜ響くのか: ' : 'Why this works: '}</strong>
                    {model.whyItWorks}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>

        <ApplyInWritingLabStrip
          linkedPromptIds={lesson.linkedPromptIds}
          isJa={isJa}
          onNavigate={onNavigate}
        />
      </div>
    </div>
  )
}

// ===========================================================================
// ROADMAP VIEW (Clean Collapsible Arc Outline)
// ===========================================================================

function ExpressionRoadmap({ isJa, invalidLessonRequested }) {
  const storage = useMemo(() => getSafeStorage(), [])

  const draftStats = useMemo(() => {
    const map = {}
    let draftedCount = 0
    for (const lesson of EXPRESSION_LESSONS) {
      const text = readWritingDraft(storage, `exp-${lesson.id}`)
      const words = writingWordCount(text)
      map[lesson.id] = words
      if (words > 0) draftedCount += 1
    }
    return { map, draftedCount }
  }, [storage])

  const outlineGroups = useMemo(
    () =>
      EXPRESSION_ARCS.map((arc, idx) => {
        const arcLessons = arc.lessonIds.map((id) => getExpressionLesson(id)).filter(Boolean)
        return {
          id: arc.id,
          open: idx === 0,
          title: isJa ? `アーク ${arc.number}: ${arc.jaTitle}` : `Arc ${arc.number}: ${arc.title}`,
          detail: isJa ? `${arcLessons.length}レッスン` : `${arcLessons.length} lessons`,
          description: isJa ? arc.jaSubtitle : arc.subtitle,
          items: arcLessons.map((lesson) => {
            const words = draftStats.map[lesson.id] || 0
            return {
              href: `#/application/writing/expression/${lesson.id}/study`,
              number: lesson.id,
              title: isJa ? lesson.jaTitle || lesson.title : lesson.title,
              titleLang: isJa && lesson.jaTitle ? 'ja' : 'en',
              description: isJa ? lesson.jaSubtitle : lesson.subtitle,
              detail:
                words > 0
                  ? isJa
                    ? `約${lesson.estMinutes}分 · 下書き ${words}語`
                    : `~${lesson.estMinutes} min · ${words}w drafted`
                  : isJa
                    ? `約${lesson.estMinutes}分`
                    : `~${lesson.estMinutes} min`,
              secondary: {
                href: `#/application/writing/expression/${lesson.id}/practice`,
                label: isJa ? '実践' : 'Practice',
              },
            }
          }),
        }
      }),
    [isJa, draftStats],
  )

  return (
    <div className="wr2-page ac-home ac-guide">
      {invalidLessonRequested && (
        <p role="status" className="wr2-feedback-note">
          {isJa
            ? '指定されたレッスンが見つかりませんでした。下のアウトラインから選んでください。'
            : 'Lesson not found. Choose a lesson from the outline below.'}
        </p>
      )}

      <header className="wr2-lesson-header">
        <span className="wr2-kicker">
          {isJa ? '表現の技法 · 5アーク・全15レッスン' : '5 Arcs · 15 Lessons'}
        </span>
        <h1 className="wr2-lesson-title">
          {isJa ? '表現の技法 (The Art of Expression)' : 'The Art of Expression'}
        </h1>
        <p className="wr2-lesson-subtitle">
          {isJa
            ? '平板・曖昧・背伸びした英語から抜け出し、具体的な観察、繊細な感情語彙、文のリズム、そして自分自身の声で書く力を磨きます。'
            : 'Move past flat or stiff phrasing into clear observation, emotional precision, natural sentence cadence, and revision that keeps your voice intact.'}
        </p>
        <div className="wr2-btn-group">
          <a href="#/application/writing/expression/01/study" className="wr2-btn wr2-btn-primary">
            {isJa ? 'レッスン 01 から始める →' : 'Start Lesson 01 →'}
          </a>
        </div>
      </header>

      <CourseOutline
        title={isJa ? 'カリキュラム一覧' : 'Course outline'}
        detail={
          draftStats.draftedCount > 0
            ? isJa
              ? `${draftStats.draftedCount} / ${EXPRESSION_LESSONS.length} 実践済み`
              : `${draftStats.draftedCount} of ${EXPRESSION_LESSONS.length} practiced`
            : isJa
              ? '全15レッスン'
              : '15 lessons'
        }
        groups={outlineGroups}
      />
    </div>
  )
}

// ===========================================================================
// MAIN EXPORT: EXPRESSION STUDIO
// ===========================================================================

export default function ExpressionStudio({ activeLessonId, mode = 'study', onNavigate }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const lesson = activeLessonId ? getExpressionLesson(activeLessonId) : null
  const invalidLessonRequested = Boolean(activeLessonId && !lesson)

  if (!lesson) {
    return (
      <ExpressionRoadmap
        isJa={isJa}
        invalidLessonRequested={invalidLessonRequested}
      />
    )
  }

  const arc = getExpressionArc(lesson.arcId)
  const activeMode = mode === 'practice' ? 'practice' : 'study'
  const currentIdx = EXPRESSION_LESSONS.findIndex((item) => item.id === lesson.id)
  const prevLesson = currentIdx > 0 ? EXPRESSION_LESSONS[currentIdx - 1] : null
  const nextLesson =
    currentIdx >= 0 && currentIdx < EXPRESSION_LESSONS.length - 1
      ? EXPRESSION_LESSONS[currentIdx + 1]
      : null

  const labMeta = LAB_LABELS[lesson.labKind] || { en: 'Interactive Lab', ja: 'インタラクティブ・ラボ' }
  const studyHref = `#/application/writing/expression/${lesson.id}/study`
  const practiceHref = `#/application/writing/expression/${lesson.id}/practice`

  const showSeparateContrast =
    lesson.labKind !== 'annotated-contrast' && lesson.labKind !== 'revision-walkthrough'

  return (
    <div className="wr2-page wr2-reader wr2-stack">
      {/* Compact Lesson Bar */}
      <div className="wr2-lesson-top">
        <span className="wr2-small">
          {arc
            ? isJa
              ? `アーク ${arc.number} · レッスン ${lesson.id} / 15`
              : `Arc ${arc.number}: ${arc.title} · Lesson ${lesson.id} of 15`
            : `Lesson ${lesson.id} of 15`}
        </span>

        <nav className="wr2-segmented" aria-label={isJa ? 'モード切替' : 'Lesson mode'}>
          <NavLink
            href={studyHref}
            onNavigate={onNavigate}
            ariaCurrent={activeMode === 'study' ? 'page' : undefined}
            className={activeMode === 'study' ? 'is-active' : ''}
          >
            {isJa ? '学ぶ' : 'Study'}
          </NavLink>
          <NavLink
            href={practiceHref}
            onNavigate={onNavigate}
            ariaCurrent={activeMode === 'practice' ? 'page' : undefined}
            className={activeMode === 'practice' ? 'is-active' : ''}
          >
            {isJa ? '実践' : 'Practice'}
          </NavLink>
        </nav>
      </div>

      {/* Lesson Header in 68ch Column */}
      <div className="wr2-reading-col">
        <header className="wr2-lesson-header">
          <h1 className="wr2-lesson-title">{lesson.title}</h1>
          {isJa && lesson.jaTitle && (
            <p className="wr2-jp" lang="ja">
              {lesson.jaTitle}
            </p>
          )}
          <p className="wr2-lesson-subtitle">
            {isJa ? lesson.jaSubtitle : lesson.subtitle}
          </p>

          <div className="wr2-guiding-note">
            <strong>{isJa ? '中心の問い' : 'Guiding question'}</strong>
            <span>{isJa ? lesson.jaGuidingQuestion : lesson.guidingQuestion}</span>
          </div>
        </header>
      </div>

      {activeMode === 'study' ? (
        <div className="wr2-reading-col">
          {/* 1. Core Principles */}
          <section className="wr2-surface" aria-label={isJa ? '基本原則' : 'Core principles'}>
            <div className="wr2-surface-head">
              <h2 className="wr2-surface-title">
                {isJa ? '基本原則とバランス' : 'Core principles'}
              </h2>
            </div>
            <div className="wr2-surface-body">
              <div className="wr2-principles-list">
                <div className="wr2-principle-row">
                  <span className="wr2-principle-label">
                    {isJa ? '核となる考え方' : 'Core idea'}
                  </span>
                  <p className="wr2-prose-body">{lesson.principles.coreIdea}</p>
                </div>
                <div className="wr2-principle-row">
                  <span className="wr2-principle-label">
                    {isJa ? 'なぜ効くのか' : 'Why it matters'}
                  </span>
                  <p className="wr2-prose-body">{lesson.principles.whyItMatters}</p>
                </div>
                <div className="wr2-principle-row">
                  <span className="wr2-principle-label">
                    {isJa ? '実践の手順' : 'How it works'}
                  </span>
                  <p className="wr2-prose-body">{lesson.principles.howItWorks}</p>
                </div>
                {lesson.principles.guardrail && (
                  <div className="wr2-principle-row">
                    <span className="wr2-principle-label">
                      {isJa ? 'バランスと例外' : 'When to ease off'}
                    </span>
                    <p className="wr2-prose-body">{lesson.principles.guardrail}</p>
                  </div>
                )}
              </div>
              {isJa && lesson.jaSummary && (
                <p className="wr2-jp" lang="ja">{lesson.jaSummary}</p>
              )}
            </div>
          </section>

          {/* 2. Single-Column 68ch Teaching Sections */}
          <section aria-label={isJa ? '解説' : 'Craft reading'}>
            {(lesson.sections || []).map((sec, idx) => (
              <article key={sec.heading} className="wr2-prose-section">
                <span className="wr2-kicker">0{idx + 1}</span>
                <h2 className="wr2-section-heading">{sec.heading}</h2>
                {isJa && sec.jaHeading && (
                  <p className="wr2-jp" lang="ja">
                    {sec.jaHeading}
                  </p>
                )}
                <p className="wr2-prose-body">{sec.body}</p>
                {sec.craftMove && (
                  <p className="wr2-takeaway-line">
                    <strong>{isJa ? '実践の一手: ' : 'Craft move: '}</strong>
                    {sec.craftMove}
                  </p>
                )}
              </article>
            ))}
          </section>

          {/* 3. Interactive Craft Lab */}
          <section className="wr2-surface" aria-label={isJa ? labMeta.ja : labMeta.en}>
            <div className="wr2-surface-head">
              <div>
                <span className="wr2-kicker">{isJa ? 'インタラクティブ実習' : 'Interactive lab'}</span>
                <h2 className="wr2-surface-title">{isJa ? labMeta.ja : labMeta.en}</h2>
              </div>
            </div>
            <div className="wr2-surface-body">
              <ExpressionLabRenderer key={lesson.id} lesson={lesson} isJa={isJa} />
            </div>
          </section>

          {/* 4. Optional Separate Contrast */}
          {showSeparateContrast && (
            <QuickContrastCard key={lesson.id} contrasts={lesson.contrasts} isJa={isJa} />
          )}

          {/* 5. Literary Exemplars */}
          {Array.isArray(lesson.excerptIds) &&
            lesson.excerptIds.map((eid) => (
              <MasterworkSpotlightCard key={eid} excerptId={eid} isJa={isJa} />
            ))}

          {/* 6. Curated Craft Talks */}
          {Array.isArray(lesson.videoIds) &&
            lesson.videoIds
              .filter((vid) => Boolean(getWritingVideo(vid)))
              .map((vid) => <WritingVideoPlayer key={vid} id={vid} isJa={isJa} />)}

          {/* 7. Matched Writing Lab Prompts */}
          <ApplyInWritingLabStrip
            linkedPromptIds={lesson.linkedPromptIds}
            isJa={isJa}
            onNavigate={onNavigate}
          />
        </div>
      ) : (
        <ExpressionPracticeWorkspace
          key={lesson.id}
          lesson={lesson}
          isJa={isJa}
          onNavigate={onNavigate}
        />
      )}

      {/* Lesson Sequence Footer */}
      <footer className="wr2-lesson-footer">
        <div>
          {prevLesson ? (
            <NavLink
              href={`#/application/writing/expression/${prevLesson.id}/study`}
              onNavigate={onNavigate}
              className="wr2-btn wr2-btn-sm"
            >
              ← {isJa ? `レッスン ${prevLesson.id}` : `Lesson ${prevLesson.id}`}
            </NavLink>
          ) : (
            <NavLink
              href="#/application/writing/expression"
              onNavigate={onNavigate}
              className="wr2-btn wr2-btn-sm"
            >
              ← {isJa ? '一覧へ' : 'Outline'}
            </NavLink>
          )}
        </div>

        <div>
          {activeMode === 'study' ? (
            <NavLink
              href={practiceHref}
              onNavigate={onNavigate}
              className="wr2-btn wr2-btn-primary wr2-btn-sm"
            >
              {isJa ? `レッスン ${lesson.id} を実践する →` : `Practice Lesson ${lesson.id} →`}
            </NavLink>
          ) : (
            <NavLink
              href={studyHref}
              onNavigate={onNavigate}
              className="wr2-btn wr2-btn-sm"
            >
              {isJa ? '解説へ戻る' : 'Back to Study'}
            </NavLink>
          )}
        </div>

        <div>
          {nextLesson ? (
            <NavLink
              href={`#/application/writing/expression/${nextLesson.id}/study`}
              onNavigate={onNavigate}
              className="wr2-btn wr2-btn-sm"
            >
              {isJa ? `レッスン ${nextLesson.id}` : `Lesson ${nextLesson.id}`} →
            </NavLink>
          ) : (
            <NavLink
              href="#/application/writing/portfolio"
              onNavigate={onNavigate}
              className="wr2-btn wr2-btn-sm"
            >
              {isJa ? '自分の作品集 →' : 'My Writing →'}
            </NavLink>
          )}
        </div>
      </footer>
    </div>
  )
}
