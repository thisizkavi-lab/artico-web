import { useEffect, useId, useMemo, useState } from 'react'
import { useLanguage } from '../Language'
import {
  ACADEMIC_COLLOCATIONS,
  ACADEMIC_CONFUSABLE_PAIRS,
  ACADEMIC_LANGUAGE_FUNCTIONS,
  ACADEMIC_PHRASE_REUSE_GUARDRAIL,
  REPORTING_VERB_SPECTRUM,
  getLanguageFunction,
} from './languageData.js'

const STANCE_FILTERS = [
  { id: 'all', en: 'All', ja: 'すべて' },
  { id: 'neutral', en: 'Neutral', ja: '中立' },
  { id: 'calibrated', en: 'Calibrated', ja: '限定・慎重' },
  { id: 'strong', en: 'Strong', ja: '強い主張' },
  { id: 'contrastive', en: 'Contrastive', ja: '対比' },
]

function normalizeTab(tab) {
  if (tab === 'verbs' || tab === 'collocations' || tab === 'functions') return tab
  return 'functions'
}

function normalizeFnId(fnId) {
  return getLanguageFunction(fnId)?.id || ACADEMIC_LANGUAGE_FUNCTIONS[0]?.id || 'fn-01'
}

function normalizeArrows(str) {
  if (typeof str !== 'string') return str
  return str
    .replace(/<->/g, '↔')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
}

function frameMatchesQuery(frame, q) {
  if (!q) return true
  const haystack = `${frame.pattern} ${frame.example} ${frame.grammarNote} ${frame.registerNote} ${frame.stanceLabel}`.toLowerCase()
  return haystack.includes(q)
}

function functionMatchCount(fn, q, stance) {
  return (fn.frames || []).filter((frame) => {
    if (stance !== 'all' && frame.stance !== stance) return false
    return frameMatchesQuery(frame, q)
  }).length
}

function highlightVerbInSentence(sentence, verb) {
  if (!sentence || !verb) return sentence
  const regex = new RegExp(`(\\b${verb.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b)`, 'i')
  const parts = sentence.split(regex)
  if (parts.length < 3) return sentence
  return parts.map((part, idx) =>
    idx % 2 === 1 ? (
      <mark
        key={idx}
        style={{
          background: 'var(--aw2-accent-soft)',
          color: 'var(--aw2-accent)',
          padding: '0.06em 0.32em',
          borderRadius: '4px',
          borderBottom: '2px solid var(--aw2-accent)',
          fontWeight: 700,
        }}
      >
        {part}
      </mark>
    ) : (
      <span key={idx}>{part}</span>
    ),
  )
}

export default function AcademicLanguageStudio({ initialFunctionId, initialTab }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const [activeTab, setActiveTab] = useState(() => normalizeTab(initialTab))
  const [activeFnId, setActiveFnId] = useState(() => normalizeFnId(initialFunctionId))
  const [fnQuery, setFnQuery] = useState('')
  const [stanceFilter, setStanceFilter] = useState('all')
  const [copiedFrameKey, setCopiedFrameKey] = useState('')
  const [selectedVerb, setSelectedVerb] = useState(
    () => REPORTING_VERB_SPECTRUM.stanceShiftDemo.variants[2]?.verb || 'reported',
  )
  const [colQuery, setColQuery] = useState('')
  const [activeCluster, setActiveCluster] = useState('all')

  const fnSearchId = useId()
  const colSearchId = useId()

  useEffect(() => {
    setActiveTab(normalizeTab(initialTab))
  }, [initialTab])

  useEffect(() => {
    if (initialFunctionId) {
      const resolved = getLanguageFunction(initialFunctionId)
      if (resolved) {
        setActiveFnId(resolved.id)
        if (!initialTab) setActiveTab('functions')
      }
    }
  }, [initialFunctionId, initialTab])

  const normalizedFnQuery = fnQuery.trim().toLowerCase()
  const activeFn = getLanguageFunction(activeFnId) || ACADEMIC_LANGUAGE_FUNCTIONS[0]

  const fnMatchCounts = useMemo(() => {
    const map = {}
    for (const fn of ACADEMIC_LANGUAGE_FUNCTIONS) {
      map[fn.id] = functionMatchCount(fn, normalizedFnQuery, stanceFilter)
    }
    return map
  }, [normalizedFnQuery, stanceFilter])

  const totalMatchingFrames = useMemo(
    () => Object.values(fnMatchCounts).reduce((sum, n) => sum + n, 0),
    [fnMatchCounts],
  )

  const filteredFrames = useMemo(
    () =>
      (activeFn?.frames || []).filter((frame) => {
        if (stanceFilter !== 'all' && frame.stance !== stanceFilter) return false
        return frameMatchesQuery(frame, normalizedFnQuery)
      }),
    [activeFn, stanceFilter, normalizedFnQuery],
  )

  const firstMatchingFn = useMemo(
    () => ACADEMIC_LANGUAGE_FUNCTIONS.find((fn) => (fnMatchCounts[fn.id] || 0) > 0) || null,
    [fnMatchCounts],
  )

  const clusters = useMemo(
    () => [...new Set(ACADEMIC_COLLOCATIONS.map((c) => c.cluster))],
    [],
  )

  const normalizedColQuery = colQuery.trim().toLowerCase()

  const filteredCollocations = useMemo(
    () =>
      ACADEMIC_COLLOCATIONS.filter((item) => {
        if (activeCluster !== 'all' && item.cluster !== activeCluster) return false
        if (!normalizedColQuery) return true
        return `${item.cluster} ${item.collocation} ${item.trap} ${item.example} ${item.note}`
          .toLowerCase()
          .includes(normalizedColQuery)
      }),
    [activeCluster, normalizedColQuery],
  )

  const filteredConfusables = useMemo(
    () =>
      ACADEMIC_CONFUSABLE_PAIRS.filter((item) => {
        if (!normalizedColQuery) return true
        return `${item.pair} ${item.distinction} ${item.flawed} ${item.calibrated} ${item.sourceNote}`
          .toLowerCase()
          .includes(normalizedColQuery)
      }),
    [normalizedColQuery],
  )

  const activeVariant =
    REPORTING_VERB_SPECTRUM.stanceShiftDemo.variants.find((v) => v.verb === selectedVerb) ||
    REPORTING_VERB_SPECTRUM.stanceShiftDemo.variants[0]

  const handleCopyFrame = async (key, pattern) => {
    try {
      await navigator.clipboard?.writeText(pattern)
      setCopiedFrameKey(key)
      window.setTimeout(() => {
        setCopiedFrameKey((prev) => (prev === key ? '' : prev))
      }, 1800)
    } catch {
      setCopiedFrameKey('')
    }
  }

  return (
    <div className="aw2-page aw2-wide aw2-stack" style={{ gap: '1.45rem' }}>
      {/* Clean Open Masthead */}
      <header className="aw2-hero">
        <p className="aw2-eyebrow">
          {isJa ? '学術表現・フレーズバンク' : 'Scholarly Phrasebank & Register'}
        </p>
        <h1 lang={isJa ? 'ja' : 'en'}>
          {isJa ? '学術英語の表現スタジオ' : 'Academic Language Studio'}
        </h1>
        {isJa && (
          <p lang="en" style={{ fontSize: '0.88rem', color: 'var(--aw2-muted)', marginBottom: '0.35rem' }}>
            Academic Language Studio
          </p>
        )}
        <p>
          {isJa
            ? '根拠の強さと分野の規範に合わせて、主張・引用・対比の修辞フレーム、報告動詞、コロケーションを選び分けます。'
            : 'Choose rhetorical frames, reporting verbs, and academic collocations calibrated to the exact strength of your evidence.'}
        </p>
      </header>

      {/* Studio Primary Tabs (Keeps 'Reporting Verb' visible in initial SSR) */}
      <div className="aw2-tabs" role="tablist" aria-label={isJa ? '言語スタジオのセクション' : 'Language Studio Sections'} style={{ marginBottom: 0 }}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'functions'}
          className={`aw2-tab${activeTab === 'functions' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('functions')}
        >
          {isJa ? '機能別フレーズ' : 'Communicative Functions'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'verbs'}
          className={`aw2-tab${activeTab === 'verbs' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('verbs')}
        >
          {isJa ? '報告動詞スペクトル (Reporting Verb)' : 'Reporting Verb Spectrum'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'collocations'}
          className={`aw2-tab${activeTab === 'collocations' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('collocations')}
        >
          {isJa ? 'コロケーション・混同語' : 'Collocations & Confusables'}
        </button>
      </div>

      {/* TAB 1: Communicative Functions */}
      {activeTab === 'functions' && (
        <section className="aw2-stack" style={{ gap: '1.25rem' }} aria-label={isJa ? '機能別フレーズ' : 'Communicative Functions'}>
          {/* Compact Search & Stance Filter Bar */}
          <div className="aw2-filter-bar">
            <div className="aw2-search-toolbar">
              <div>
                <label htmlFor={fnSearchId} className="aw2-sr-only">
                  {isJa ? '表現パターン・例文・文法ノートを検索' : 'Search frames, examples, or grammar notes'}
                </label>
                <input
                  id={fnSearchId}
                  type="search"
                  className="aw2-input"
                  value={fnQuery}
                  onChange={(e) => setFnQuery(e.target.value)}
                  placeholder={
                    isJa
                      ? '構文・動詞・文法注記を検索 (例: however, hypothesis, consistent, whereas)...'
                      : 'Search patterns, examples, or grammar notes (e.g., however, hypothesis, consistent, whereas)...'
                  }
                />
              </div>
              <div className="aw2-flex-row" style={{ gap: '0.5rem' }}>
                <span className="aw2-meta-line">
                  {totalMatchingFrames} {isJa ? '件一致' : 'frames'}
                </span>
                {(fnQuery || stanceFilter !== 'all') && (
                  <button
                    type="button"
                    className="aw2-btn aw2-btn-sm"
                    onClick={() => {
                      setFnQuery('')
                      setStanceFilter('all')
                    }}
                  >
                    {isJa ? 'リセット' : 'Reset'}
                  </button>
                )}
              </div>
            </div>

            <div className="aw2-flex-row" role="group" aria-label={isJa ? '主張の強さで絞り込む' : 'Filter by claim strength'}>
              <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--aw2-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {isJa ? 'スタンス:' : 'Stance:'}
              </span>
              {STANCE_FILTERS.map((sf) => (
                <button
                  key={sf.id}
                  type="button"
                  aria-pressed={stanceFilter === sf.id}
                  className={`aw2-pill${stanceFilter === sf.id ? ' is-active' : ''}`}
                  onClick={() => setStanceFilter(sf.id)}
                >
                  {isJa ? sf.ja : sf.en}
                </button>
              ))}
            </div>
          </div>

          <div className="aw2-lang-layout">
            {/* Function Sidebar Selector */}
            <aside className="aw2-fn-sidebar" aria-label={isJa ? '機能一覧' : 'Communicative Functions'}>
              {ACADEMIC_LANGUAGE_FUNCTIONS.map((fn) => {
                const count = fnMatchCounts[fn.id] ?? 0
                const isSelected = activeFn.id === fn.id
                return (
                  <button
                    key={fn.id}
                    type="button"
                    className={`aw2-fn-nav-btn${isSelected ? ' is-active' : ''}`}
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={() => setActiveFnId(fn.id)}
                  >
                    <span className="aw2-fn-num">{String(fn.number).padStart(2, '0')}</span>
                    <span style={{ flex: 1 }}>
                      <span style={{ display: 'block' }}>{isJa ? fn.jaTitle : fn.title}</span>
                      {isJa && (
                        <span lang="en" style={{ display: 'block', fontSize: '0.75rem', color: 'var(--aw2-muted)', marginTop: '0.08rem' }}>
                          {fn.title}
                        </span>
                      )}
                    </span>
                    <span
                      className="aw2-mono"
                      style={{
                        fontSize: '0.74rem',
                        color: count === 0 ? 'var(--aw2-muted)' : 'var(--aw2-accent)',
                        opacity: count === 0 ? 0.5 : 1,
                      }}
                    >
                      {count}
                    </span>
                  </button>
                )
              })}
            </aside>

            {/* Active Function Content Panel */}
            <div className="aw2-stack" style={{ gap: '1.35rem' }}>
              <header className="aw2-stack" style={{ gap: '0.55rem', paddingBottom: '1rem', borderBottom: '1px solid var(--aw2-border)' }}>
                <div className="aw2-meta-line">
                  <span style={{ color: 'var(--aw2-accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', fontSize: '0.75rem' }}>
                    Function {String(activeFn.number).padStart(2, '0')}
                  </span>
                  {Array.isArray(activeFn.manuscriptLocations) && activeFn.manuscriptLocations.length > 0 && (
                    <>
                      <span>·</span>
                      <span>{activeFn.manuscriptLocations.join(' · ')}</span>
                    </>
                  )}
                </div>

                <h2 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.35rem' }}>
                  {isJa ? activeFn.jaTitle : activeFn.title}
                </h2>
                {isJa && (
                  <p lang="en" style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-muted)' }}>
                    {activeFn.title}
                  </p>
                )}

                <p className="aw2-prose" style={{ margin: 0 }}>
                  {isJa && activeFn.jaGoal ? activeFn.jaGoal : activeFn.goal}
                </p>

                {activeFn.swalesHylandNote && (
                  <div className="aw2-callout aw2-callout-blue" style={{ marginTop: '0.2rem' }}>
                    <strong className="aw2-callout-title">
                      {isJa ? 'ジャンル分析ノート (Swales / Hyland)' : 'Genre & Metadiscourse Note'}
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--aw2-ink-soft)' }}>
                      {normalizeArrows(activeFn.swalesHylandNote)}
                    </p>
                  </div>
                )}
              </header>

              {/* Flattened Rhetorical Frames Grid with Copy Frame Buttons */}
              {filteredFrames.length === 0 ? (
                <div className="aw2-callout aw2-callout-neutral">
                  <p style={{ margin: '0 0 0.5rem', fontSize: '0.92rem', color: 'var(--aw2-ink-soft)' }}>
                    {isJa
                      ? 'この機能内には現在の検索・スタンス条件に一致するフレームがありません。'
                      : 'No frames in this function match the current search and stance filter.'}
                  </p>
                  <div className="aw2-flex-row">
                    {firstMatchingFn && firstMatchingFn.id !== activeFn.id && (
                      <button
                        type="button"
                        className="aw2-btn aw2-btn-primary aw2-btn-sm"
                        onClick={() => setActiveFnId(firstMatchingFn.id)}
                      >
                        {isJa
                          ? `一致する機能へ移動: ${firstMatchingFn.jaTitle || firstMatchingFn.title}`
                          : `Jump to ${firstMatchingFn.title}`}
                      </button>
                    )}
                    <button
                      type="button"
                      className="aw2-btn aw2-btn-sm"
                      onClick={() => {
                        setFnQuery('')
                        setStanceFilter('all')
                      }}
                    >
                      {isJa ? '絞り込み解除' : 'Reset filters'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="aw2-frame-grid">
                  {filteredFrames.map((frame, idx) => {
                    const copyKey = `${activeFn.id}-${idx}`
                    const isCopied = copiedFrameKey === copyKey
                    return (
                      <article key={copyKey} className="aw2-frame-item">
                        <div className="aw2-frame-head">
                          <span className="aw2-stance-label">{frame.stanceLabel}</span>
                          <button
                            type="button"
                            className={`aw2-copy-btn${isCopied ? ' is-copied' : ''}`}
                            onClick={() => handleCopyFrame(copyKey, frame.pattern)}
                          >
                            {isCopied
                              ? (isJa ? 'コピー済 ✓' : 'Copied ✓')
                              : (isJa ? 'フレームをコピー' : 'Copy frame')}
                          </button>
                        </div>

                        <p className="aw2-frame-pattern" lang="en">
                          {frame.pattern}
                        </p>

                        <p className="aw2-frame-example" lang="en">
                          &ldquo;{frame.example}&rdquo;
                        </p>

                        <div className="aw2-frame-notes">
                          <p style={{ margin: '0 0 0.25rem' }}>
                            <strong>{isJa ? '語法:' : 'Grammar:'}</strong> {normalizeArrows(frame.grammarNote)}
                          </p>
                          <p style={{ margin: 0 }}>
                            <strong>{isJa ? '分野適性:' : 'Register:'}</strong> {normalizeArrows(frame.registerNote)}
                          </p>
                        </div>
                      </article>
                    )
                  })}
                </div>
              )}

              {/* Verified CC BY 4.0 Corpus Exemplar */}
              {activeFn.verifiedCorpusNote && (
                <div className="aw2-callout aw2-callout-sage">
                  <strong className="aw2-callout-title">
                    {isJa ? '検証済み CC BY 4.0 論文コーパス実例' : 'Verified CC BY 4.0 Corpus Exemplar'}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink)' }}>
                    {normalizeArrows(activeFn.verifiedCorpusNote)}
                  </p>
                </div>
              )}

              {/* Formulaic Traps Repair Table */}
              {Array.isArray(activeFn.traps) && activeFn.traps.length > 0 && (
                <div className="aw2-stack" style={{ gap: '0.65rem' }}>
                  <h3 className="aw2-section-heading" style={{ marginBottom: 0 }}>
                    {isJa ? '定型化の罠と修正例' : 'Formulaic Traps & Calibrated Repairs'}
                  </h3>

                  <div className="aw2-table-wrap">
                    <table className="aw2-table">
                      <thead>
                        <tr>
                          <th>{isJa ? 'パターン' : 'Pitfall'}</th>
                          <th>{isJa ? '避ける表現 (Avoid)' : 'Avoid'}</th>
                          <th>{isJa ? '問題点' : 'Why It Fails'}</th>
                          <th>{isJa ? '推奨表現 (Prefer)' : 'Prefer'}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {activeFn.traps.map((trap, idx) => (
                          <tr key={idx}>
                            <td><strong>{trap.label}</strong></td>
                            <td style={{ color: 'var(--aw2-rose)' }} lang="en">{trap.flawed}</td>
                            <td>{normalizeArrows(trap.whyItFails)}</td>
                            <td style={{ color: 'var(--aw2-sage)', fontWeight: 550 }} lang="en">{trap.repair}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: Reporting Verb Stance Spectrum */}
      {activeTab === 'verbs' && (
        <section className="aw2-stack" style={{ gap: '1.5rem' }} aria-label={isJa ? '報告動詞スタンススペクトル' : 'Reporting Verb Stance Spectrum'}>
          <div className="aw2-callout aw2-callout-blue">
            <strong className="aw2-callout-title">
              {isJa ? '理論的背景' : 'Scholarly Basis'}
            </strong>
            <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink-soft)' }}>
              {normalizeArrows(REPORTING_VERB_SPECTRUM.scholarlyBasis)}
            </p>
          </div>

          {/* Interactive Single-Sentence Stance Shifter */}
          <article className="aw2-lab">
            <div className="aw2-lab-head">
              <div>
                <span className="aw2-kicker">
                  {isJa ? '報告動詞スタンス比較' : 'Single-Sentence Stance Shifter'}
                </span>
                <h3>
                  {isJa
                    ? '動詞1語の選択で変わる認識論的コミットメント'
                    : 'How One Reporting Verb Rewrites Epistemic Stance'}
                </h3>
              </div>
            </div>

            <div className="aw2-lab-body">
              <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--aw2-muted)' }}>
                {isJa
                  ? REPORTING_VERB_SPECTRUM.stanceShiftDemo.jaDisclaimer
                  : REPORTING_VERB_SPECTRUM.stanceShiftDemo.disclaimer}
              </p>

              <div className="aw2-flex-row" role="tablist" aria-label={isJa ? '報告動詞を選択' : 'Select reporting verb'}>
                {REPORTING_VERB_SPECTRUM.stanceShiftDemo.variants.map((variant) => (
                  <button
                    key={variant.verb}
                    type="button"
                    role="tab"
                    aria-selected={activeVariant.verb === variant.verb}
                    className={`aw2-pill${activeVariant.verb === variant.verb ? ' is-active' : ''}`}
                    onClick={() => setSelectedVerb(variant.verb)}
                  >
                    {variant.verb}
                  </button>
                ))}
              </div>

              <div className="aw2-manuscript-sheet">
                <p className="aw2-manuscript-subhead">
                  {activeVariant.category} · {activeVariant.verb}
                </p>
                <p className="aw2-manuscript-prose" lang="en" style={{ fontSize: '1.12rem' }}>
                  {highlightVerbInSentence(activeVariant.sentence, activeVariant.verb)}
                </p>
              </div>

              <div className="aw2-grid-2">
                <div className="aw2-callout aw2-callout-blue">
                  <strong className="aw2-callout-title">
                    {isJa ? '査読者に伝わるスタンス' : 'Implied Stance to Reviewers'}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink)' }}>
                    {normalizeArrows(activeVariant.impliedStance)}
                  </p>
                </div>
                <div className="aw2-callout aw2-callout-amber">
                  <strong className="aw2-callout-title">
                    {isJa ? '使用適性と注意点' : 'Editorial Fit'}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.89rem', color: 'var(--aw2-ink)' }}>
                    {normalizeArrows(activeVariant.appropriateness)}
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 5 Scannable Horizontal Reporting Verb Rows */}
          <div className="aw2-stack" style={{ gap: '0.75rem' }}>
            <h2 className="aw2-section-heading" style={{ marginBottom: 0 }}>
              {isJa ? '5段階 報告動詞スペクトル' : 'Five-Band Reporting Verb Spectrum'}
            </h2>
            <div className="aw2-verb-spectrum">
              {REPORTING_VERB_SPECTRUM.bands.map((band) => (
                <article key={band.id} className="aw2-verb-row">
                  <div className="aw2-verb-row-meta">
                    <span className="aw2-kicker" style={{ margin: 0 }}>
                      {band.factivity}
                    </span>
                    <h3>{isJa ? band.jaLabel : band.label}</h3>
                    {isJa && (
                      <p lang="en" style={{ margin: '0 0 0.3rem', fontSize: '0.78rem', color: 'var(--aw2-muted)' }}>
                        {band.label}
                      </p>
                    )}
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--aw2-ink-soft)', lineHeight: 1.55 }}>
                      {normalizeArrows(band.signalToReviewers)}
                    </p>
                  </div>

                  <div className="aw2-verb-groups">
                    {band.researchActs.length > 0 && (
                      <div className="aw2-verb-group-row">
                        <span className="aw2-verb-group-label">
                          {isJa ? '研究行為' : 'Research acts'}
                        </span>
                        <span className="aw2-verb-list" lang="en">
                          {band.researchActs.join(', ')}
                        </span>
                      </div>
                    )}

                    {band.cognitionActs.length > 0 && (
                      <div className="aw2-verb-group-row">
                        <span className="aw2-verb-group-label">
                          {isJa ? '認知・判断' : 'Cognition acts'}
                        </span>
                        <span className="aw2-verb-list" lang="en">
                          {band.cognitionActs.join(', ')}
                        </span>
                      </div>
                    )}

                    {band.discourseActs.length > 0 && (
                      <div className="aw2-verb-group-row">
                        <span className="aw2-verb-group-label">
                          {isJa ? '言述・主張' : 'Discourse acts'}
                        </span>
                        <span className="aw2-verb-list" lang="en">
                          {band.discourseActs.join(', ')}
                        </span>
                      </div>
                    )}

                    <p style={{ margin: 0, paddingTop: '0.4rem', borderTop: '1px solid var(--aw2-hairline)', fontSize: '0.81rem', color: 'var(--aw2-muted)' }}>
                      <strong>{isJa ? '留意点:' : 'Note:'}</strong> {normalizeArrows(band.cautionNote)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Complementation Rules */}
          <article className="aw2-stack" style={{ gap: '0.75rem' }}>
            <h2 className="aw2-section-heading" style={{ marginBottom: 0 }}>
              {isJa ? '報告動詞の補文構造ルール' : 'Reporting Verb Complementation Rules'}
            </h2>
            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? '構文パターン' : 'Pattern'}</th>
                    <th>{isJa ? '代表的な動詞' : 'Valid Verbs'}</th>
                    <th>{isJa ? '避ける例 (Avoid)' : 'Avoid'}</th>
                    <th>{isJa ? '推奨例 (Prefer)' : 'Prefer'}</th>
                    <th>{isJa ? '解説' : 'Rule Note'}</th>
                  </tr>
                </thead>
                <tbody>
                  {REPORTING_VERB_SPECTRUM.complementationRules.map((rule, idx) => (
                    <tr key={idx}>
                      <td><strong className="aw2-mono">{normalizeArrows(rule.pattern)}</strong></td>
                      <td>{rule.validVerbs.join(', ')}</td>
                      <td style={{ color: 'var(--aw2-rose)' }} lang="en">{rule.flawedExample}</td>
                      <td style={{ color: 'var(--aw2-sage)' }} lang="en">{rule.correctedExample}</td>
                      <td>{normalizeArrows(rule.ruleNote)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Citation Tense Rules */}
          <article className="aw2-stack" style={{ gap: '0.75rem' }}>
            <h2 className="aw2-section-heading" style={{ marginBottom: 0 }}>
              {isJa ? '先行研究引用における時制の使い分け' : 'Academic Citation Tense Conventions'}
            </h2>
            <div className="aw2-grid-3">
              {REPORTING_VERB_SPECTRUM.tenseRules.map((tr, idx) => (
                <div key={idx} className="aw2-callout aw2-callout-blue">
                  <strong className="aw2-callout-title" style={{ textTransform: 'none', fontSize: '0.92rem', letterSpacing: 0 }}>
                    {tr.tense}
                  </strong>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--aw2-ink-soft)' }}>
                    {normalizeArrows(tr.usage)}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </section>
      )}

      {/* TAB 3: Collocations & Confusable Pairs */}
      {activeTab === 'collocations' && (
        <section className="aw2-stack" style={{ gap: '1.5rem' }} aria-label={isJa ? 'コロケーションと混同語対' : 'Collocations and Confusable Pairs'}>
          {/* Davis & Morley (2015) Phrase Reuse Guardrail */}
          <article className="aw2-stack" style={{ gap: '0.75rem' }}>
            <div>
              <p className="aw2-kicker" style={{ marginBottom: '0.2rem' }}>
                {isJa ? 'フレーズ再利用の境界線 (Davis & Morley, 2015)' : 'Phrase Reuse Boundary (Davis & Morley, 2015)'}
              </p>
              <h2 className="aw2-section-heading" style={{ borderBottom: 0, paddingBottom: 0, marginBottom: '0.35rem' }}>
                {isJa ? '正当な修辞フレームとパッチライティングの区別' : 'Legitimate Rhetorical Framing vs. Patchwriting'}
              </h2>
              <p className="aw2-prose" style={{ marginBottom: '0.35rem' }}>
                {isJa ? ACADEMIC_PHRASE_REUSE_GUARDRAIL.jaSummary : ACADEMIC_PHRASE_REUSE_GUARDRAIL.summary}
              </p>
              <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--aw2-muted)' }}>
                {ACADEMIC_PHRASE_REUSE_GUARDRAIL.citation}{' '}
                <a
                  href={`https://doi.org/${ACADEMIC_PHRASE_REUSE_GUARDRAIL.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--aw2-accent)', fontWeight: 600 }}
                >
                  DOI: {ACADEMIC_PHRASE_REUSE_GUARDRAIL.doi}
                </a>
              </p>
            </div>

            <div className="aw2-table-wrap">
              <table className="aw2-table">
                <thead>
                  <tr>
                    <th>{isJa ? '判断基準' : 'Criterion'}</th>
                    <th>{isJa ? '推奨される再利用 (Prefer)' : 'Safe Phrasal Framing'}</th>
                    <th>{isJa ? '避けるべき流用 (Avoid)' : 'Patchwriting Risk'}</th>
                  </tr>
                </thead>
                <tbody>
                  {ACADEMIC_PHRASE_REUSE_GUARDRAIL.criteria.map((row, idx) => (
                    <tr key={idx}>
                      <td><strong>{row.criterion}</strong></td>
                      <td style={{ color: 'var(--aw2-sage)' }}>{row.safe}</td>
                      <td style={{ color: 'var(--aw2-rose)' }}>{row.unsafe}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>

          {/* Compact Search & Cluster Filter Bar */}
          <div className="aw2-filter-bar">
            <div className="aw2-search-toolbar">
              <div>
                <label htmlFor={colSearchId} className="aw2-sr-only">
                  {isJa ? 'コロケーションと混同語対を検索' : 'Search collocations and confusable pairs'}
                </label>
                <input
                  id={colSearchId}
                  type="search"
                  className="aw2-input"
                  value={colQuery}
                  onChange={(e) => setColQuery(e.target.value)}
                  placeholder={
                    isJa
                      ? '語彙・コロケーションを検索 (例: significant, comprise, draw a conclusion, replicate)...'
                      : 'Search collocations & confusables (e.g., significant, comprise, draw a conclusion, replicate)...'
                  }
                />
              </div>
              {(colQuery || activeCluster !== 'all') && (
                <button
                  type="button"
                  className="aw2-btn aw2-btn-sm"
                  onClick={() => {
                    setColQuery('')
                    setActiveCluster('all')
                  }}
                >
                  {isJa ? 'リセット' : 'Reset'}
                </button>
              )}
            </div>

            <div className="aw2-flex-row" role="group" aria-label={isJa ? 'コロケーション群で絞り込み' : 'Filter by collocation cluster'}>
              <button
                type="button"
                aria-pressed={activeCluster === 'all'}
                className={`aw2-pill${activeCluster === 'all' ? ' is-active' : ''}`}
                onClick={() => setActiveCluster('all')}
              >
                {isJa ? 'すべて' : 'All Clusters'}
              </button>
              {clusters.map((cluster) => (
                <button
                  key={cluster}
                  type="button"
                  aria-pressed={activeCluster === cluster}
                  className={`aw2-pill${activeCluster === cluster ? ' is-active' : ''}`}
                  onClick={() => setActiveCluster(cluster)}
                >
                  {cluster}
                </button>
              ))}
            </div>
          </div>

          {/* Academic Collocation Clusters */}
          <article className="aw2-stack" style={{ gap: '0.75rem' }}>
            <h2 className="aw2-section-heading" style={{ marginBottom: 0 }}>
              {isJa ? '学術コロケーション一覧' : 'Academic Collocation Clusters'} ({filteredCollocations.length})
            </h2>
            {filteredCollocations.length === 0 ? (
              <p className="aw2-muted" style={{ margin: 0 }}>
                {isJa ? '一致するコロケーションがありません。' : 'No collocations match your search.'}
              </p>
            ) : (
              <div className="aw2-table-wrap">
                <table className="aw2-table">
                  <thead>
                    <tr>
                      <th>{isJa ? 'クラスター' : 'Cluster'}</th>
                      <th>{isJa ? '推奨コロケーション (Prefer)' : 'Prefer'}</th>
                      <th>{isJa ? '不自然な直訳・軽動詞 (Avoid)' : 'Avoid'}</th>
                      <th>{isJa ? '例文と注記' : 'Example & Note'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCollocations.map((item, idx) => (
                      <tr key={idx}>
                        <td style={{ color: 'var(--aw2-muted)', fontWeight: 600 }}>{item.cluster}</td>
                        <td style={{ fontWeight: 700, color: 'var(--aw2-sage)' }} lang="en">{item.collocation}</td>
                        <td style={{ color: 'var(--aw2-rose)' }} lang="en">{item.trap}</td>
                        <td>
                          <p style={{ margin: '0 0 0.2rem', fontFamily: 'var(--aw2-serif)', fontSize: '0.95rem' }} lang="en">
                            &ldquo;{item.example}&rdquo;
                          </p>
                          <p style={{ margin: 0, fontSize: '0.81rem', color: 'var(--aw2-muted)' }}>
                            {normalizeArrows(item.note)}
                          </p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </article>

          {/* Flattened Confusable Pairs into Clean Avoid / Prefer Rows */}
          <article className="aw2-stack" style={{ gap: '0.75rem' }}>
            <h2 className="aw2-section-heading" style={{ marginBottom: 0 }}>
              {isJa ? '査読で問われる混同しやすい語彙対' : 'High-Stakes Confusable Pairs'} ({filteredConfusables.length})
            </h2>
            {filteredConfusables.length === 0 ? (
              <p className="aw2-muted" style={{ margin: 0 }}>
                {isJa ? '一致する混同語対がありません。' : 'No confusable pairs match your search.'}
              </p>
            ) : (
              <div className="aw2-confusable-list">
                {filteredConfusables.map((item, idx) => (
                  <article key={idx} className="aw2-confusable-item">
                    <h3 className="aw2-heading-display" style={{ margin: 0, fontSize: '1.04rem' }} lang="en">
                      {item.pair}
                    </h3>
                    <p style={{ margin: 0, fontSize: '0.87rem', color: 'var(--aw2-ink-soft)' }}>
                      {normalizeArrows(item.distinction)}
                    </p>
                    <div className="aw2-avoid-prefer">
                      <div className="aw2-ap-row">
                        <span className="aw2-ap-tag aw2-ap-avoid">{isJa ? '避ける' : 'Avoid'}</span>
                        <span lang="en" style={{ color: 'var(--aw2-ink)' }}>{item.flawed}</span>
                      </div>
                      <div className="aw2-ap-row">
                        <span className="aw2-ap-tag aw2-ap-prefer">{isJa ? '推奨' : 'Prefer'}</span>
                        <span lang="en" style={{ color: 'var(--aw2-ink)', fontWeight: 550 }}>{item.calibrated}</span>
                      </div>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--aw2-muted)' }}>
                      {normalizeArrows(item.sourceNote)}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </article>
        </section>
      )}
    </div>
  )
}
