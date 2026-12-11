import { useEffect, useId, useMemo, useState } from 'react'
import { CourseLinks, CourseOutline } from '../../ApplicationCourseHeader'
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
  CREATIVE_LESSONS,
  CREATIVE_MODULES,
  getCreativeLesson,
  getCreativeModule,
} from './creativeData.js'

const LAB_LABELS = {
  'premise-lab': { en: 'Premise & Reader Contract Lab', ja: '前提・約束と回収ラボ' },
  'craft-contrast': { en: 'Craft Contrast Inspector', ja: '表現技法・比較ラボ' },
  'character-lab': { en: 'Character Psychology & Arc Lab', ja: '人物造形・アークラボ' },
  'structure-matrix': { en: 'Narrative Structure Comparator', ja: '物語構造・比較マトリクス' },
  'psychic-distance-dial': { en: 'Psychic Distance Dial (1-5)', ja: '心的距離ダイヤル (1-5)' },
  'pacing-lab': { en: 'Scene, Summary & Pacing Console', ja: '時間伸縮・ペース配分ラボ' },
  'subtext-xray': { en: 'Dialogue Subtext X-Ray', ja: '会話サブテキストX線ラボ' },
  'worldbuilding-iceberg': { en: 'Worldbuilding Iceberg Lab', ja: '世界観・氷山理論ラボ' },
  'genre-explorer': { en: 'Form & Genre Conventions Lab', ja: 'ジャンル・形式エクスプローラー' },
  'novel-scaling-lab': { en: 'Novel Scaling & Process Lab', ja: '長編設計・執筆プロセスラボ' },
  'revision-pass-lab': { en: '4-Pass Revision & Beta Lab', ja: '4パス推敲・批評解読ラボ' },
  'publishing-lab': { en: 'Manuscript, Query & Publishing Lab', ja: '原稿書式・クエリ・出版実務ラボ' },
}

const FONT_CHOICES = [
  { id: 'book', label: 'Literata', className: 'wr2-font-book' },
  { id: 'serif', label: 'Newsreader', className: '' },
  { id: 'sans', label: 'Sans', className: 'wr2-font-sans' },
]

const WORKSHOP_LINKS = [
  {
    slug: 'short-story',
    stages: 9,
    title: 'Short Story Workshop',
    jaTitle: '短編小説ワークショップ',
    summary: 'Take a short story from opening premise to formatted manuscript across 9 stages.',
    jaSummary: '着想から原稿書式の仕上げまで、9段階で短編を完成させます。',
  },
  {
    slug: 'novel',
    stages: 9,
    title: 'Novel Architecture & Manuscript',
    jaTitle: '長編小説ワークショップ',
    summary: 'Plan and draft Act I through Act III milestones, multi-pass revision, and query prep.',
    jaSummary: '長編設計、各幕の執筆、段階推敲、出版準備まで9段階で進めます。',
  },
  {
    slug: 'memoir-cnf',
    stages: 6,
    title: 'Memoir & Creative Nonfiction',
    jaTitle: 'メモワール・ノンフィクション',
    summary: 'Shape lived experience into a focused six-stage personal essay or memoir.',
    jaSummary: '実体験を作品へ昇華する6段階のノンフィクション制作室です。',
  },
]

function getSafeStorage() {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null
  } catch {
    return null
  }
}

function resolveExcerptSafe(id) {
  if (!id) return null
  const direct = getLiteraryExcerpt(id)
  if (direct) return direct
  const normalized = String(id).replace(/^crv-(?!lit-)/, 'crv-lit-')
  return getLiteraryExcerpt(normalized)
}

function makeNavHandler(hashPath, onNavigate) {
  return (event) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return
    }
    if (typeof onNavigate === 'function') {
      event.preventDefault()
      onNavigate(hashPath)
    }
  }
}

function formatReadTime(sec, isJa) {
  const safe = Math.max(0, Math.round(Number(sec) || 0))
  if (safe < 60) return isJa ? '1分未満' : '< 1 min'
  const mins = Math.ceil(safe / 60)
  return isJa ? `約${mins}分` : `~${mins} min`
}

function formatSnapshotTime(isoString, isJa) {
  if (!isoString) return ''
  try {
    const date = new Date(isoString)
    if (Number.isNaN(date.getTime())) return ''
    return date.toLocaleString(isJa ? 'ja-JP' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return ''
  }
}

const INLINE_RICH_RE = /(`[^`]+`|\*\*[^*\n]+?\*\*|\*[^*\s][^*\n]*?[^*\s]\*|\*[^*\s]\*)/g

function renderInlineRichText(text) {
  if (typeof text !== 'string' || !text) return text
  if (!text.includes('`') && !text.includes('*')) return text
  const parts = text.split(INLINE_RICH_RE)
  if (parts.length <= 1) return text
  return parts.map((part, idx) => {
    if (!part) return null
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code key={idx} className="wr2-inline-code">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={idx}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

// ===========================================================================
// INTERACTIVE LABS (Single-Surface Hairline Design)
// ===========================================================================

function PremiseLab({ data, isJa }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [activeLensIdx, setActiveLensIdx] = useState(0)
  const [showBroken, setShowBroken] = useState(false)
  const [showTwoPlusTwo, setShowTwoPlusTwo] = useState(true)

  useEffect(() => {
    setSelectedIdx(0)
    setActiveLensIdx(0)
    setShowBroken(false)
    setShowTwoPlusTwo(true)
  }, [data])

  if (!data) return null

  if (data.mode === 'collision') {
    const collisions = data.collisions || []
    const current = collisions[selectedIdx] || collisions[0]
    if (!current) return null
    const lenses = current.lenses || []
    const activeLens = lenses[activeLensIdx] || lenses[0]

    return (
      <>
        <p className="wr2-small">{data.intro}</p>

        <div className="wr2-segmented" role="tablist" aria-label={isJa ? '種あわせの例' : 'Seed collisions'}>
          {collisions.map((col, idx) => (
            <button
              key={col.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIdx}
              className={idx === selectedIdx ? 'is-active' : ''}
              onClick={() => {
                setSelectedIdx(idx)
                setActiveLensIdx(0)
              }}
            >
              {col.label}
            </button>
          ))}
        </div>

        <div className="wr2-split-cols">
          <div className="wr2-split-pane">
            <span className="wr2-kicker">{isJa ? '観察の種 A' : 'Ordinary seed A'}</span>
            <p className="wr2-prose-body" lang="en">{current.seedA}</p>
          </div>
          <div className="wr2-split-pane is-strong">
            <span className="wr2-kicker">{isJa ? '衝突する種 B' : 'Destabilizing seed B'}</span>
            <p className="wr2-prose-body" lang="en">{current.seedB}</p>
          </div>
        </div>

        <div className="wr2-hairline-block">
          <span className="wr2-field-label">
            {isJa ? 'M.I.C.E. 主軸レンズ:' : 'Lead M.I.C.E. narrative lens:'}
          </span>
          <div className="wr2-chip-row" role="tablist" aria-label="M.I.C.E. lens">
            {lenses.map((lens, idx) => (
              <button
                key={lens.key}
                type="button"
                role="tab"
                aria-selected={idx === activeLensIdx}
                className={`wr2-style-chip${idx === activeLensIdx ? ' is-active' : ''}`}
                onClick={() => setActiveLensIdx(idx)}
              >
                {lens.key}
              </button>
            ))}
          </div>

          {activeLens && (
            <div className="wr2-hairline-block">
              <blockquote className="wr2-prose-quote" lang="en">
                {activeLens.hook}
              </blockquote>
              <p className="wr2-prose-body" lang="en">
                <strong>{isJa ? '中心の問い: ' : 'Dramatic question: '}</strong>
                {activeLens.question}
              </p>
              <p className="wr2-small" lang="en">
                <strong>{isJa ? '冒頭の一手: ' : 'Opening move: '}</strong>
                {activeLens.openingMove}
              </p>
            </div>
          )}
        </div>
      </>
    )
  }

  const contracts = data.contracts || []
  const current = contracts[selectedIdx] || contracts[0]
  if (!current) return null

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-segmented" role="tablist" aria-label={isJa ? '物語契約の例' : 'Story contracts'}>
        {contracts.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === selectedIdx}
            className={idx === selectedIdx ? 'is-active' : ''}
            onClick={() => setSelectedIdx(idx)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="wr2-principles-list">
        <div className="wr2-principle-row">
          <span className="wr2-principle-label">{isJa ? '1. トーンの約束' : '1. Tone promise'}</span>
          <p className="wr2-prose-body" lang="en">{current.tonePromise}</p>
        </div>
        <div className="wr2-principle-row">
          <span className="wr2-principle-label">{isJa ? '2. プロットの約束' : '2. Plot promise'}</span>
          <p className="wr2-prose-body" lang="en">{current.plotPromise}</p>
        </div>
        <div className="wr2-principle-row">
          <span className="wr2-principle-label">{isJa ? '3. 人物の約束' : '3. Character promise'}</span>
          <p className="wr2-prose-body" lang="en">{current.characterPromise}</p>
        </div>
      </div>

      <div className="wr2-hairline-block">
        <span className="wr2-kicker">{isJa ? '中盤の進展マーカー' : 'Middle progress markers'}</span>
        <div className="wr2-lex-list">
          {(current.progressMarkers || []).map((step, i) => (
            <div key={i} className="wr2-obs-row" lang="en">
              <span className="wr2-mono">{i + 1}. </span>
              {step}
            </div>
          ))}
        </div>
      </div>

      <div className="wr2-hairline-block">
        <div className="wr2-snapshot-head">
          <span className="wr2-kicker">{isJa ? '回収の比較' : 'Payoff comparison'}</span>
          <div className="wr2-segmented">
            <button
              type="button"
              className={!showBroken ? 'is-active' : ''}
              onClick={() => setShowBroken(false)}
            >
              {isJa ? '誠実な回収' : 'Earned payoff'}
            </button>
            <button
              type="button"
              className={showBroken ? 'is-active' : ''}
              onClick={() => setShowBroken(true)}
            >
              {isJa ? '契約違反の結末' : 'Broken promise'}
            </button>
          </div>
        </div>
        <blockquote className="wr2-prose-quote" lang="en">
          {showBroken ? current.brokenPayoff : current.earnedPayoff}
        </blockquote>
        <p className="wr2-small">{current.whyItWorks}</p>
      </div>

      {current.twoPlusTwo && (
        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-lex-term">
              {isJa ? 'スタントンの「2 + 2」原則' : 'Andrew Stanton\'s "2 + 2" deduction'}
            </strong>
            <button
              type="button"
              className="wr2-btn wr2-btn-xs"
              onClick={() => setShowTwoPlusTwo((v) => !v)}
            >
              {showTwoPlusTwo
                ? isJa ? '直接「4」を言う例' : 'Show explicit "4"'
                : isJa ? '「2 + 2」の描写を見る' : 'Show "2 + 2"'}
            </button>
          </div>
          <blockquote className="wr2-prose-quote" lang="en">
            {showTwoPlusTwo ? current.twoPlusTwo.givenTwoPlusTwo : current.twoPlusTwo.givenFour}
          </blockquote>
        </div>
      )}
    </>
  )
}

function CraftContrastLab({ data, isJa }) {
  const [caseIdx, setCaseIdx] = useState(0)
  const [viewMode, setViewMode] = useState('both')

  useEffect(() => {
    setCaseIdx(0)
    setViewMode('both')
  }, [data])

  const cases = data?.cases || []
  const current = cases[caseIdx] || cases[0]
  if (!current) return null

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-snapshot-head">
        <div className="wr2-chip-row" role="tablist" aria-label={isJa ? '比較ケース' : 'Comparison cases'}>
          {cases.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === caseIdx}
              className={`wr2-style-chip${idx === caseIdx ? ' is-active' : ''}`}
              onClick={() => setCaseIdx(idx)}
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="wr2-segmented">
          {[
            { id: 'both', label: isJa ? '並べて比較' : 'Side by side' },
            { id: 'weak', label: isJa ? '改善前' : 'Draft' },
            { id: 'strong', label: isJa ? '推敲後' : 'Crafted' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={viewMode === opt.id ? 'is-active' : ''}
              onClick={() => setViewMode(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {current.moralQuestion && (
        <p className="wr2-takeaway-line" lang="en">
          <strong>{isJa ? '焦点: ' : 'Focus: '}</strong>
          {current.moralQuestion}
        </p>
      )}

      <div className={viewMode === 'both' ? 'wr2-split-cols' : 'wr2-stack'}>
        {(viewMode === 'both' || viewMode === 'weak') && (
          <div className="wr2-split-pane">
            <span className="wr2-kicker">{current.weakLabel}</span>
            <p className="wr2-prose-body wr2-serif" lang="en">
              {current.weakText}
            </p>
            <p className="wr2-small">
              <strong>{isJa ? '診断: ' : 'Diagnosis: '}</strong>
              {current.weakDiagnosis}
            </p>
          </div>
        )}

        {(viewMode === 'both' || viewMode === 'strong') && (
          <div className="wr2-split-pane is-strong">
            <span className="wr2-kicker">{current.strongLabel}</span>
            <p className="wr2-prose-body wr2-serif" lang="en">
              {current.strongText}
            </p>
            <p className="wr2-small">
              <strong>{isJa ? '効いている技: ' : 'Why it works: '}</strong>
              {current.strongDiagnosis}
            </p>
          </div>
        )}
      </div>
    </>
  )
}

function CharacterLab({ data, isJa }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [sliders, setSliders] = useState({ proactivity: 8, relatability: 7, capability: 9 })
  const [activeChannel, setActiveChannel] = useState('appearance')

  useEffect(() => {
    setSelectedIdx(0)
    setActiveChannel('appearance')
    if (data?.mode === 'psychology' && data.profiles?.[0]?.sliders) {
      setSliders({ ...data.profiles[0].sliders })
    }
  }, [data])

  if (!data) return null

  if (data.mode === 'psychology') {
    const profiles = data.profiles || []
    const profile = profiles[selectedIdx] || profiles[0]
    if (!profile) return null

    const sliderDiagnostic = (() => {
      if (sliders.proactivity <= 3) {
        return isJa
          ? '能動性が低めです。小さな決断でも自分から行動を起こさせると中盤が動き出します。'
          : 'Low proactivity can stall Act II if events merely happen to the protagonist. Give them an active choice or risk.'
      }
      if (sliders.relatability <= 4 && (sliders.proactivity >= 7 || sliders.capability >= 7)) {
        return isJa
          ? '共感度は低めですが、高い能動性と有能さが読者を強く引き込みます。'
          : 'Low likability still holds attention when proactivity and capability stay high.'
      }
      if (sliders.capability >= 9 && sliders.proactivity >= 8) {
        return isJa
          ? '高い有能さに対して、明確な制約（ハンディキャップ）や倫理的コストが緊張感を支えます。'
          : 'High competence works best against real limitations and moral costs that skill alone cannot solve.'
      }
      return isJa
        ? 'バランスの取れた設計です。外的な欲求と内的な矛盾が衝突する場面で人物が際立ちます。'
        : 'Balanced profile with steady reader investment and room for dramatic pressure.'
    })()

    const channelMeta = [
      { key: 'appearance', label: isJa ? '外見' : 'Appearance' },
      { key: 'speech', label: isJa ? '話し方' : 'Speech' },
      { key: 'action', label: isJa ? '行動' : 'Action' },
      { key: 'thought', label: isJa ? '思考' : 'Thought' },
    ]

    return (
      <>
        <p className="wr2-small">{data.intro}</p>

        <div className="wr2-segmented" role="tablist" aria-label={isJa ? '人物プロフィール' : 'Character profiles'}>
          {profiles.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIdx}
              className={idx === selectedIdx ? 'is-active' : ''}
              onClick={() => {
                setSelectedIdx(idx)
                setSliders({ ...p.sliders })
              }}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="wr2-principles-list">
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? '外的な欲求 (Want)' : 'External want'}</span>
            <p className="wr2-prose-body" lang="en">{profile.want}</p>
          </div>
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? '内的な必要 (Need)' : 'Internal need'}</span>
            <p className="wr2-prose-body" lang="en">{profile.need}</p>
          </div>
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? '自己防衛の思い込み' : 'Protective misbelief'}</span>
            <p className="wr2-prose-body" lang="en">{profile.misbelief}</p>
          </div>
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? '矛盾' : 'Contradiction'}</span>
            <p className="wr2-prose-body" lang="en">{profile.contradiction}</p>
          </div>
        </div>

        <div className="wr2-hairline-block">
          <span className="wr2-kicker">
            {isJa ? 'サンダーソンの人物スライダー' : 'Sanderson character sliders'}
          </span>
          {[
            { key: 'proactivity', label: isJa ? '能動性' : 'Proactivity' },
            { key: 'relatability', label: isJa ? '共感性' : 'Relatability' },
            { key: 'capability', label: isJa ? '有能さ' : 'Capability' },
          ].map((item) => (
            <label key={item.key} className="wr2-slider-row">
              <span>{item.label}</span>
              <input
                type="range"
                min="1"
                max="10"
                value={sliders[item.key]}
                onChange={(e) =>
                  setSliders((prev) => ({ ...prev, [item.key]: Number(e.target.value) }))
                }
              />
              <span className="wr2-mono">{sliders[item.key]}/10</span>
            </label>
          ))}
          <div className="wr2-feedback-note">{sliderDiagnostic}</div>
          <p className="wr2-small" lang="en">
            <strong>{isJa ? '制約: ' : 'Handicap: '}</strong>
            {profile.handicap}
          </p>
        </div>

        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <span className="wr2-kicker">
              {isJa ? '4つの直接描写チャネル' : 'Direct presentation channels'}
            </span>
            <div className="wr2-segmented" role="tablist">
              {channelMeta.map((ch) => (
                <button
                  key={ch.key}
                  type="button"
                  role="tab"
                  aria-selected={activeChannel === ch.key}
                  className={activeChannel === ch.key ? 'is-active' : ''}
                  onClick={() => setActiveChannel(ch.key)}
                >
                  {ch.label}
                </button>
              ))}
            </div>
          </div>
          <blockquote className="wr2-prose-quote" lang="en">
            {profile.channels?.[activeChannel]}
          </blockquote>
        </div>
      </>
    )
  }

  const arcs = data.arcs || []
  const activeArc = arcs[selectedIdx] || arcs[0]
  if (!activeArc) return null

  return (
    <>
      <p className="wr2-small">{data.intro}</p>
      <p className="wr2-takeaway-line" lang="en">
        <strong>{isJa ? '共通の主人公: ' : 'Starting seed: '}</strong>
        {data.seedCharacter}
      </p>

      <div className="wr2-chip-row" role="tablist" aria-label={isJa ? 'アークの種類' : 'Character arcs'}>
        {arcs.map((arc, idx) => (
          <button
            key={arc.id}
            type="button"
            role="tab"
            aria-selected={idx === selectedIdx}
            className={`wr2-style-chip${idx === selectedIdx ? ' is-active' : ''}`}
            onClick={() => setSelectedIdx(idx)}
          >
            {isJa ? arc.jaType : arc.type}
          </button>
        ))}
      </div>

      <div className="wr2-hairline-block">
        <div className="wr2-snapshot-head">
          <strong className="wr2-lex-term">{isJa ? activeArc.jaType || activeArc.type : activeArc.type}</strong>
          <span className="wr2-tag wr2-tag-blue">{activeArc.formula}</span>
        </div>
        <div className="wr2-principles-list">
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? 'ビート 1 (起点)' : 'Beat 1'}</span>
            <p className="wr2-prose-body" lang="en">{activeArc.beat1}</p>
          </div>
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? 'ビート 2 (圧力)' : 'Beat 2'}</span>
            <p className="wr2-prose-body" lang="en">{activeArc.beat2}</p>
          </div>
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? 'ビート 3 (帰結)' : 'Beat 3'}</span>
            <p className="wr2-prose-body" lang="en">{activeArc.beat3}</p>
          </div>
        </div>
        <p className="wr2-small">
          <strong>{isJa ? '要点: ' : 'Craft note: '}</strong>
          {activeArc.craftNote}
        </p>
      </div>
    </>
  )
}

function StructureMatrixComparator({ data, isJa }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [showTable, setShowTable] = useState(false)
  const [tryFailMode, setTryFailMode] = useState('yesBut')

  useEffect(() => {
    setSelectedIdx(0)
    setShowTable(false)
    setTryFailMode('yesBut')
  }, [data])

  if (!data) return null

  if (data.mode === 'seven-structures') {
    const list = data.structures || []
    const current = list[selectedIdx] || list[0]
    if (!current) return null
    const tf = data.tryFailSample

    return (
      <>
        <p className="wr2-small">{data.intro}</p>

        <div className="wr2-chip-row" role="tablist" aria-label={isJa ? '7つの物語構造' : 'Seven narrative structures'}>
          {list.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIdx}
              className={`wr2-style-chip${idx === selectedIdx ? ' is-active' : ''}`}
              onClick={() => setSelectedIdx(idx)}
            >
              {isJa ? `${idx + 1}. ${st.jaName}` : st.name}
            </button>
          ))}
        </div>

        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-section-heading">{current.name}</strong>
            <span className="wr2-small">{current.jaName}</span>
          </div>
          <p className="wr2-small">
            <strong>{isJa ? '背景: ' : 'Origin: '}</strong>
            {current.origin}
          </p>

          <div className="wr2-chip-row">
            {(current.phases || []).map((phase, i) => (
              <span key={i} className="wr2-tag wr2-tag-blue">
                {phase}
              </span>
            ))}
          </div>

          <div className="wr2-principles-list">
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '強み' : 'Strengths'}</span>
              <p className="wr2-prose-body">{current.strengths}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '限界' : 'Limitations'}</span>
              <p className="wr2-prose-body">{current.limitations}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '無理に使わない場面' : 'When not to force it'}</span>
              <p className="wr2-prose-body">{current.whenNotToUse}</p>
            </div>
          </div>

          <blockquote className="wr2-prose-quote" lang="en">
            {current.miniExample}
          </blockquote>
        </div>

        <div>
          <button
            type="button"
            className="wr2-btn wr2-btn-sm"
            aria-expanded={showTable}
            onClick={() => setShowTable((v) => !v)}
          >
            {showTable
              ? isJa ? '7構造の比較表を閉じる' : 'Hide 7-structure table'
              : isJa ? '7構造の比較表を開く' : 'Compare all 7 structures'}
          </button>
        </div>

        {showTable && (
          <div className="wr2-table-wrap">
            <table className="wr2-table">
              <thead>
                <tr>
                  <th>{isJa ? '構造' : 'Structure'}</th>
                  <th>{isJa ? '強み' : 'Strengths'}</th>
                  <th>{isJa ? '限界' : 'Limitations'}</th>
                  <th>{isJa ? '避ける場面' : 'Avoid when'}</th>
                </tr>
              </thead>
              <tbody>
                {list.map((st) => (
                  <tr key={st.id}>
                    <td><strong>{st.name}</strong></td>
                    <td>{st.strengths}</td>
                    <td>{st.limitations}</td>
                    <td>{st.whenNotToUse}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tf && (
          <div className="wr2-hairline-block">
            <span className="wr2-kicker">
              {isJa ? 'Yes, But / No, And サイクル' : 'Try-fail cycle ("Yes, but / No, and")'}
            </span>
            <p className="wr2-small" lang="en">
              <strong>{isJa ? '目標: ' : 'Goal: '}</strong>
              {tf.goal}
            </p>
            <div className="wr2-segmented">
              {[
                { id: 'flatYes', label: isJa ? '平坦な Yes' : 'Flat "Yes"' },
                { id: 'yesBut', label: '"Yes, but..."' },
                { id: 'noAnd', label: '"No, and..."' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={tryFailMode === opt.id ? 'is-active' : ''}
                  onClick={() => setTryFailMode(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <blockquote className="wr2-prose-quote" lang="en">
              {tf[tryFailMode]}
            </blockquote>
          </div>
        )}
      </>
    )
  }

  const threads = data.nestedThreads || []
  const active = threads[selectedIdx] || threads[0]
  if (!active) return null

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-segmented" role="tablist">
        {threads.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === selectedIdx}
            className={idx === selectedIdx ? 'is-active' : ''}
            onClick={() => setSelectedIdx(idx)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="wr2-feedback-note is-match">
        <span className="wr2-kicker">{isJa ? '入れ子ブラケット' : 'Nested M.I.C.E. brackets'}</span>
        <span className="wr2-mono" lang="en">{active.bracketView}</span>
      </div>

      <div className="wr2-principles-list">
        <div className="wr2-principle-row">
          <span className="wr2-principle-label">{isJa ? 'Aプロット' : 'A-plot'}</span>
          <p className="wr2-prose-body" lang="en">{active.aPlot}</p>
        </div>
        <div className="wr2-principle-row">
          <span className="wr2-principle-label">{isJa ? 'Bサブプロット' : 'B-subplot'}</span>
          <p className="wr2-prose-body" lang="en">{active.bPlot}</p>
        </div>
        {active.cThread && (
          <div className="wr2-principle-row">
            <span className="wr2-principle-label">{isJa ? '内面の糸' : 'Inner thread'}</span>
            <p className="wr2-prose-body" lang="en">{active.cThread}</p>
          </div>
        )}
        <div className="wr2-principle-row">
          <span className="wr2-principle-label">{isJa ? '衝突点' : 'Climax collision'}</span>
          <p className="wr2-prose-body" lang="en">{active.collision}</p>
        </div>
      </div>

      <div className="wr2-hairline-block">
        <span className="wr2-kicker">{isJa ? 'クローズ順 (First-In, Last-Out)' : 'Mirror closure sequence'}</span>
        <div className="wr2-lex-list">
          {(active.closureOrder || []).map((step, i) => (
            <div key={i} className="wr2-obs-row" lang="en">
              {step}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

function PsychicDistanceDial({ data, isJa }) {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [level, setLevel] = useState(1)
  const [showUnreliable, setShowUnreliable] = useState(false)
  const dialId = useId()

  useEffect(() => {
    setScenarioIdx(0)
    setLevel(1)
    setShowUnreliable(false)
  }, [data])

  const scenarios = data?.scenarios || []
  const scenario = scenarios[scenarioIdx] || scenarios[0]
  if (!scenario) return null
  const levelData = (scenario.levels || []).find((item) => item.level === level) || scenario.levels?.[0]

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-segmented" role="tablist" aria-label={isJa ? '場面選択' : 'Scenarios'}>
        {scenarios.map((sc, idx) => (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={idx === scenarioIdx}
            className={idx === scenarioIdx ? 'is-active' : ''}
            onClick={() => setScenarioIdx(idx)}
          >
            {sc.title}
          </button>
        ))}
      </div>

      <div className="wr2-hairline-block">
        <div className="wr2-snapshot-head">
          <label htmlFor={dialId} className="wr2-lex-term">
            {isJa ? '心的距離ダイヤル (1-5)' : 'Psychic Distance Dial (1-5)'}
          </label>
          <span className="wr2-tag wr2-tag-blue">
            {isJa
              ? `距離 ${level} / 5`
              : `Level ${level} of 5`}
          </span>
        </div>

        <input
          id={dialId}
          type="range"
          className="wr2-range"
          min="1"
          max="5"
          step="1"
          value={level}
          onChange={(e) => setLevel(Number(e.target.value))}
        />

        <div className="wr2-segmented">
          {[1, 2, 3, 4, 5].map((lv) => (
            <button
              key={lv}
              type="button"
              className={level === lv ? 'is-active' : ''}
              onClick={() => setLevel(lv)}
            >
              {isJa ? `距離 ${lv}` : `Level ${lv}`}
            </button>
          ))}
        </div>

        {levelData && (
          <div className="wr2-hairline-block">
            <blockquote className="wr2-prose-quote" lang="en">
              {levelData.passage}
            </blockquote>
            <div className="wr2-principles-list">
              <div className="wr2-principle-row">
                <span className="wr2-principle-label">{isJa ? 'カメラ位置' : 'Camera posture'}</span>
                <p className="wr2-prose-body">
                  {levelData.posture}
                  {isJa && levelData.jaPosture ? ` (${levelData.jaPosture})` : ''}
                </p>
              </div>
              <div className="wr2-principle-row">
                <span className="wr2-principle-label">{isJa ? '言語マーカー' : 'Linguistic markers'}</span>
                <p className="wr2-prose-body">{levelData.markers}</p>
              </div>
              <div className="wr2-principle-row">
                <span className="wr2-principle-label">{isJa ? '使いどころ' : 'Best craft use'}</span>
                <p className="wr2-prose-body">{levelData.bestUse}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {data.whiplashWarning && (
        <p className="wr2-takeaway-line">
          <strong>{isJa ? '距離の移動ルール: ' : 'Modulation rule: '}</strong>
          {data.whiplashWarning}
        </p>
      )}

      {data.unreliableExample && (
        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-lex-term">
              {isJa ? '信頼できない語り手: 主張と証拠のズレ' : 'Unreliable narrator: claim vs. evidence'}
            </strong>
            <button
              type="button"
              className="wr2-btn wr2-btn-xs"
              aria-expanded={showUnreliable}
              onClick={() => setShowUnreliable((v) => !v)}
            >
              {showUnreliable ? (isJa ? '閉じる' : 'Hide') : (isJa ? '比較する' : 'Inspect gap')}
            </button>
          </div>
          {showUnreliable && (
            <div className="wr2-split-cols">
              <div className="wr2-split-pane">
                <span className="wr2-kicker">{isJa ? '語り手の主張' : 'Narrator\'s claim'}</span>
                <p className="wr2-prose-body wr2-serif" lang="en">{data.unreliableExample.claim}</p>
              </div>
              <div className="wr2-split-pane is-strong">
                <span className="wr2-kicker">{isJa ? '行間の証拠' : 'Subtextual evidence'}</span>
                <p className="wr2-prose-body wr2-serif" lang="en">{data.unreliableExample.subtextualEvidence}</p>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}

function PacingLab({ data, isJa }) {
  const [gearIdx, setGearIdx] = useState(2)
  const [showSequel, setShowSequel] = useState(false)

  useEffect(() => {
    setGearIdx(2)
    setShowSequel(false)
  }, [data])

  const gears = data?.gears || []
  const active = gears[gearIdx] || gears[0]
  if (!active) return null

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-chip-row" role="tablist" aria-label={isJa ? '時間伸縮ギア' : 'Pacing gears'}>
        {gears.map((g, idx) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={idx === gearIdx}
            className={`wr2-style-chip${idx === gearIdx ? ' is-active' : ''}`}
            onClick={() => setGearIdx(idx)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="wr2-hairline-block">
        <div className="wr2-snapshot-head">
          <strong className="wr2-lex-term">{active.speed}</strong>
          <span className="wr2-tag wr2-mono">{active.ratio}</span>
        </div>
        <blockquote className="wr2-prose-quote" lang="en">
          {active.text}
        </blockquote>
        <p className="wr2-small">
          <strong>{isJa ? '使いどころ: ' : 'When to use: '}</strong>
          {active.whenToUse}
        </p>
      </div>

      {data.sceneSequel && (
        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-lex-term">
              {showSequel ? data.sceneSequel.sequelTitle : data.sceneSequel.sceneTitle}
            </strong>
            <button
              type="button"
              className="wr2-btn wr2-btn-xs"
              onClick={() => setShowSequel((v) => !v)}
            >
              {showSequel
                ? isJa ? '外的シーンを見る' : 'Show external scene'
                : isJa ? '内的シークエルを見る' : 'Show internal sequel'}
            </button>
          </div>
          <div className="wr2-lex-list">
            {(showSequel ? data.sceneSequel.sequelBeats : data.sceneSequel.sceneBeats).map((beat, i) => (
              <div key={i} className="wr2-obs-row" lang="en">
                {beat}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

function SubtextDialogueXRay({ data, isJa }) {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [revealedIds, setRevealedIds] = useState(() => new Set(['b1']))

  useEffect(() => {
    setSceneIdx(0)
    const firstId = data?.scenes?.[0]?.beats?.[0]?.id
    setRevealedIds(firstId ? new Set([firstId]) : new Set())
  }, [data])

  const scenes = data?.scenes || []
  const scene = scenes[sceneIdx] || scenes[0]
  if (!scene) return null
  const beats = scene.beats || []

  const toggleBeat = (id) => {
    setRevealedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const revealAll = () => setRevealedIds(new Set(beats.map((b) => b.id)))
  const hideAll = () => setRevealedIds(new Set())

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-snapshot-head">
        <div className="wr2-segmented" role="tablist">
          {scenes.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              role="tab"
              aria-selected={idx === sceneIdx}
              className={idx === sceneIdx ? 'is-active' : ''}
              onClick={() => {
                setSceneIdx(idx)
                const first = sc.beats?.[0]?.id
                setRevealedIds(first ? new Set([first]) : new Set())
              }}
            >
              {sc.title}
            </button>
          ))}
        </div>
        <div className="wr2-btn-group">
          <button type="button" className="wr2-btn wr2-btn-xs" onClick={revealAll}>
            {isJa ? 'すべて開く' : 'Reveal all'}
          </button>
          <button type="button" className="wr2-btn wr2-btn-xs wr2-btn-ghost" onClick={hideAll}>
            {isJa ? '隠す' : 'Hide all'}
          </button>
        </div>
      </div>

      <p className="wr2-takeaway-line" lang="en">
        <strong>{isJa ? '前提: ' : 'Context: '}</strong>
        {scene.context}
      </p>

      <div className="wr2-choice-list">
        {beats.map((beat) => {
          const isOpen = revealedIds.has(beat.id)
          return (
            <div key={beat.id} className="wr2-lex-item">
              <button
                type="button"
                className={`wr2-choice-row${isOpen ? ' is-selected' : ''}`}
                aria-expanded={isOpen}
                onClick={() => toggleBeat(beat.id)}
              >
                <div className="wr2-snapshot-head">
                  <strong className="wr2-lex-term">{beat.speaker}</strong>
                  <span className="wr2-small">
                    {isOpen
                      ? isJa ? '行間を閉じる' : 'Hide subtext'
                      : isJa ? '行間を読む' : 'Show subtext'}
                  </span>
                </div>
                <span className="wr2-prose-body" lang="en">
                  {beat.surface}
                </span>
              </button>

              {isOpen && (
                <div className="wr2-feedback-note is-match">
                  <p className="wr2-small" lang="en">
                    <strong>{isJa ? '隠された本音: ' : 'Subtext: '}</strong>
                    {beat.subtext}
                  </p>
                  <p className="wr2-small">
                    <strong>{isJa ? '戦術: ' : 'Tactic: '}</strong>
                    {beat.tactic}
                  </p>
                  <p className="wr2-small" lang="en">
                    <strong>{isJa ? '避けた直接表現: ' : 'On-the-nose avoided: '}</strong>
                    <em>{beat.onTheNose}</em>
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </>
  )
}

function WorldbuildingIceberg({ data, isJa }) {
  const [selectedCueIdx, setSelectedCueIdx] = useState(0)
  const [showInfoDump, setShowInfoDump] = useState(false)

  useEffect(() => {
    setSelectedCueIdx(0)
    setShowInfoDump(false)
  }, [data])

  const cues = data?.cues || []
  const activeCue = cues[selectedCueIdx] || cues[0]
  if (!activeCue) return null

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-snapshot-head">
        <strong className="wr2-lex-term">{data.worldTitle}</strong>
        <span className="wr2-tag wr2-tag-blue">
          {isJa ? '水面上の10%' : 'Visible 10% on the page'}
        </span>
      </div>

      <div className="wr2-choice-list" role="tablist" aria-label={isJa ? '水面上の描写' : 'Surface scene cues'}>
        {cues.map((cue, idx) => {
          const isActive = idx === selectedCueIdx
          return (
            <button
              key={cue.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`wr2-choice-row${isActive ? ' is-selected' : ''}`}
              onClick={() => setSelectedCueIdx(idx)}
              lang="en"
            >
              <span className="wr2-prose-body">{cue.aboveWater}</span>
            </button>
          )
        })}
      </div>

      <div className="wr2-hairline-block">
        <div className="wr2-snapshot-head">
          <span className="wr2-kicker">
            {isJa ? '水面下の90%' : 'Submerged 90% beneath the scene'}
          </span>
          <span className="wr2-tag">{activeCue.pyramidLevel}</span>
        </div>
        <p className="wr2-prose-body" lang="en">{activeCue.belowWater}</p>
        <p className="wr2-small">
          <strong>{isJa ? '効果: ' : 'Reader effect: '}</strong>
          {activeCue.consequence}
        </p>
      </div>

      {data.diseaseComparison && (
        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-lex-term">
              {isJa ? '設定解説 vs. 氷山シーン' : 'Info-dump vs. iceberg scene'}
            </strong>
            <button
              type="button"
              className="wr2-btn wr2-btn-xs"
              onClick={() => setShowInfoDump((v) => !v)}
            >
              {showInfoDump
                ? isJa ? '氷山シーンを見る' : 'Show iceberg scene'
                : isJa ? '説明過多の例を見る' : 'Show info-dump'}
            </button>
          </div>
          <blockquote className="wr2-prose-quote" lang="en">
            {showInfoDump ? data.diseaseComparison.infoDump : data.diseaseComparison.icebergScene}
          </blockquote>
        </div>
      )}
    </>
  )
}

function GenreConventionsExplorer({ data, isJa }) {
  const [selectedIdx, setSelectedIdx] = useState(0)
  const [causalityMode, setCausalityMode] = useState('because')
  const [crossTab, setCrossTab] = useState('poetry')
  const [lineMode, setLineMode] = useState('enjambed')
  const [memoirMode, setMemoirMode] = useState('story')

  useEffect(() => {
    setSelectedIdx(0)
    setCausalityMode('because')
    setCrossTab('poetry')
    setLineMode('enjambed')
    setMemoirMode('story')
  }, [data])

  if (!data) return null

  if (data.mode === 'short-forms') {
    const forms = data.forms || []
    const current = forms[selectedIdx] || forms[0]
    if (!current) return null

    return (
      <>
        <p className="wr2-small">{data.intro}</p>

        <div className="wr2-segmented" role="tablist">
          {forms.map((f, idx) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIdx}
              className={idx === selectedIdx ? 'is-active' : ''}
              onClick={() => setSelectedIdx(idx)}
            >
              {isJa ? f.jaName : f.name}
            </button>
          ))}
        </div>

        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-section-heading">{current.name}</strong>
            <span className="wr2-tag wr2-mono">{current.wordRange}</span>
          </div>
          <div className="wr2-principles-list">
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '物語予算' : 'Story budget'}</span>
              <p className="wr2-prose-body">{current.scopeBudget}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '強み' : 'Strength'}</span>
              <p className="wr2-prose-body">{current.strength}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '落とし穴' : 'Pitfall'}</span>
              <p className="wr2-prose-body">{current.pitfall}</p>
            </div>
          </div>
          <p className="wr2-small">
            <strong>{isJa ? '戦略: ' : 'Strategy: '}</strong>
            {current.craftTip}
          </p>
        </div>

        {data.causalityContrast && (
          <div className="wr2-hairline-block">
            <div className="wr2-snapshot-head">
              <strong className="wr2-lex-term">
                {isJa ? 'サンダースの因果テスト' : 'George Saunders causality test'}
              </strong>
              <div className="wr2-segmented">
                <button
                  type="button"
                  className={causalityMode === 'andThen' ? 'is-active' : ''}
                  onClick={() => setCausalityMode('andThen')}
                >
                  &ldquo;And then...&rdquo;
                </button>
                <button
                  type="button"
                  className={causalityMode === 'because' ? 'is-active' : ''}
                  onClick={() => setCausalityMode('because')}
                >
                  &ldquo;Because...&rdquo;
                </button>
              </div>
            </div>
            <blockquote className="wr2-prose-quote" lang="en">
              {causalityMode === 'because' ? data.causalityContrast.because : data.causalityContrast.andThen}
            </blockquote>
          </div>
        )}
      </>
    )
  }

  if (data.mode === 'five-genres') {
    const genres = data.genres || []
    const current = genres[selectedIdx] || genres[0]
    if (!current) return null

    return (
      <>
        <p className="wr2-small">{data.intro}</p>

        <div className="wr2-chip-row" role="tablist" aria-label={isJa ? '5つのジャンル' : 'Five genres'}>
          {genres.map((g, idx) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={idx === selectedIdx}
              className={`wr2-style-chip${idx === selectedIdx ? ' is-active' : ''}`}
              onClick={() => setSelectedIdx(idx)}
            >
              {isJa ? g.jaName : g.name}
            </button>
          ))}
        </div>

        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-section-heading">{isJa ? current.jaName || current.name : current.name}</strong>
            <span className="wr2-tag wr2-tag-blue">{current.elementalPair}</span>
          </div>
          <p className="wr2-prose-body" lang="en">{current.corePromise}</p>

          <div className="wr2-lex-list">
            {(current.conventions || []).map((item, i) => (
              <div key={i} className="wr2-obs-row" lang="en">
                {item}
              </div>
            ))}
          </div>

          <div className="wr2-split-cols">
            <div className="wr2-split-pane">
              <span className="wr2-kicker">{isJa ? '定型の罠' : 'Cliché trap'}</span>
              <p className="wr2-prose-body" lang="en">{current.clicheTrap}</p>
            </div>
            <div className="wr2-split-pane is-strong">
              <span className="wr2-kicker">{isJa ? '鮮やかな反転' : 'Smart subversion'}</span>
              <p className="wr2-prose-body" lang="en">{current.smartSubversion}</p>
            </div>
          </div>
        </div>
      </>
    )
  }

  const poetry = data.poetryDemo
  const memoir = data.memoirDemo

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-segmented" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={crossTab === 'poetry'}
          className={crossTab === 'poetry' ? 'is-active' : ''}
          onClick={() => setCrossTab('poetry')}
        >
          {isJa ? '詩の改行と音響' : 'Poetry line breaks'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={crossTab === 'memoir'}
          className={crossTab === 'memoir' ? 'is-active' : ''}
          onClick={() => setCrossTab('memoir')}
        >
          {isJa ? 'メモワール: 状況 vs. 物語' : 'Memoir: situation vs. story'}
        </button>
      </div>

      {crossTab === 'poetry' && poetry && (
        <div className="wr2-hairline-block">
          <div className="wr2-snapshot-head">
            <strong className="wr2-lex-term">{poetry.title}</strong>
            <div className="wr2-segmented">
              <button
                type="button"
                className={lineMode === 'endStopped' ? 'is-active' : ''}
                onClick={() => setLineMode('endStopped')}
              >
                {isJa ? '行末完結' : 'End-stopped'}
              </button>
              <button
                type="button"
                className={lineMode === 'enjambed' ? 'is-active' : ''}
                onClick={() => setLineMode('enjambed')}
              >
                {isJa ? '行またぎ' : 'Enjambed'}
              </button>
            </div>
          </div>

          <blockquote className="wr2-prose-quote is-verse" lang="en">
            {(lineMode === 'enjambed' ? poetry.enjambed.lines : poetry.endStopped.lines).join('\n')}
          </blockquote>

          <p className="wr2-takeaway-line">
            <strong>{lineMode === 'enjambed' ? poetry.enjambed.label : poetry.endStopped.label}: </strong>
            {lineMode === 'enjambed' ? poetry.enjambed.effect : poetry.endStopped.effect}
          </p>

          <div className="wr2-lex-list">
            {(poetry.acousticGlossary || []).map((item) => (
              <div key={item.term} className="wr2-obs-row">
                <strong>{item.term}</strong>
                <span>{item.note}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {crossTab === 'memoir' && memoir && (
        <div className="wr2-hairline-block">
          <div className="wr2-segmented">
            <button
              type="button"
              className={memoirMode === 'situation' ? 'is-active' : ''}
              onClick={() => setMemoirMode('situation')}
            >
              {memoir.situationTitle}
            </button>
            <button
              type="button"
              className={memoirMode === 'story' ? 'is-active' : ''}
              onClick={() => setMemoirMode('story')}
            >
              {memoir.storyTitle}
            </button>
          </div>

          <blockquote className="wr2-prose-quote" lang="en">
            {memoirMode === 'story' ? memoir.storyText : memoir.situationText}
          </blockquote>

          <div className="wr2-lex-list">
            {(memoir.ethicsRules || []).map((rule, i) => (
              <div key={i} className="wr2-obs-row">
                {rule}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

function NovelScalingLab({ data, isJa }) {
  const [tab, setTab] = useState('process')
  const [procIdx, setProcIdx] = useState(2)
  const [actIdx, setActIdx] = useState(2)

  useEffect(() => {
    setTab('process')
    setProcIdx(2)
    setActIdx(2)
  }, [data])

  const processes = data?.processes || []
  const acts = data?.actMap || []
  const activeProc = processes[procIdx] || processes[0]
  const activeAct = acts[actIdx] || acts[0]

  return (
    <>
      <p className="wr2-small">{data?.intro}</p>

      <div className="wr2-segmented" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'process'}
          className={tab === 'process' ? 'is-active' : ''}
          onClick={() => setTab('process')}
        >
          {isJa ? '1. 設計・発見・ハイブリッド' : '1. Architect vs. discovery'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'acts'}
          className={tab === 'acts' ? 'is-active' : ''}
          onClick={() => setTab('acts')}
        >
          {isJa ? '2. 長編ペース配分' : '2. Macro act pacing'}
        </button>
      </div>

      {tab === 'process' && activeProc && (
        <div className="wr2-hairline-block">
          <div className="wr2-chip-row">
            {processes.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                className={`wr2-style-chip${idx === procIdx ? ' is-active' : ''}`}
                onClick={() => setProcIdx(idx)}
              >
                {isJa ? p.jaName : p.name}
              </button>
            ))}
          </div>
          <div className="wr2-principles-list">
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{activeProc.name}</span>
              <p className="wr2-prose-body">{activeProc.workflow}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '強み' : 'Strengths'}</span>
              <p className="wr2-prose-body">{activeProc.strengths}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? 'リスク' : 'Risk'}</span>
              <p className="wr2-prose-body">{activeProc.risk}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '対策' : 'Remedy'}</span>
              <p className="wr2-prose-body">{activeProc.remedy}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'acts' && activeAct && (
        <div className="wr2-hairline-block">
          <div className="wr2-chip-row">
            {acts.map((item, idx) => (
              <button
                key={item.quarter}
                type="button"
                className={`wr2-style-chip${idx === actIdx ? ' is-active' : ''}`}
                onClick={() => setActIdx(idx)}
              >
                {item.quarter.split('|')[0].trim()}
              </button>
            ))}
          </div>
          <span className="wr2-tag wr2-tag-blue wr2-mono">{activeAct.quarter}</span>
          <div className="wr2-principles-list">
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '構造の焦点' : 'Structural focus'}</span>
              <p className="wr2-prose-body">{activeAct.focus}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '主人公の姿勢' : 'Protagonist stance'}</span>
              <p className="wr2-prose-body">{activeAct.protagonistMode}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '失速リスク' : 'Sag risk'}</span>
              <p className="wr2-prose-body">{activeAct.sagRisk}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function RevisionPassLab({ data, isJa }) {
  const [tab, setTab] = useState('passes')
  const [passIdx, setPassIdx] = useState(0)
  const [betaIdx, setBetaIdx] = useState(0)

  useEffect(() => {
    setTab('passes')
    setPassIdx(0)
    setBetaIdx(0)
  }, [data])

  const passes = data?.passes || []
  const betas = data?.betaTranslator || []
  const activePass = passes[passIdx] || passes[0]
  const activeBeta = betas[betaIdx] || betas[0]

  return (
    <>
      <p className="wr2-small">{data?.intro}</p>

      <div className="wr2-segmented" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'passes'}
          className={tab === 'passes' ? 'is-active' : ''}
          onClick={() => setTab('passes')}
        >
          {isJa ? '1. 4パス段階推敲' : '1. Four-pass cascade'}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'beta'}
          className={tab === 'beta' ? 'is-active' : ''}
          onClick={() => setTab('beta')}
        >
          {isJa ? '2. ベータ読者コメント解読' : '2. Beta-reader translator'}
        </button>
      </div>

      {tab === 'passes' && activePass && (
        <div className="wr2-hairline-block">
          <div className="wr2-chip-row">
            {passes.map((p, idx) => (
              <button
                key={p.pass}
                type="button"
                className={`wr2-style-chip${idx === passIdx ? ' is-active' : ''}`}
                onClick={() => setPassIdx(idx)}
              >
                {isJa ? `パス ${p.pass}` : `Pass ${p.pass}`}
              </button>
            ))}
          </div>
          <strong className="wr2-lex-term">{activePass.name}</strong>
          <p className="wr2-small">{activePass.focus}</p>
          <div className="wr2-split-cols">
            <div className="wr2-split-pane">
              <span className="wr2-kicker">{isJa ? '改稿前' : 'Before pass'}</span>
              <p className="wr2-prose-body wr2-serif" lang="en">{activePass.before}</p>
            </div>
            <div className="wr2-split-pane is-strong">
              <span className="wr2-kicker">{isJa ? '改稿後' : 'After pass'}</span>
              <p className="wr2-prose-body wr2-serif" lang="en">{activePass.after}</p>
            </div>
          </div>
          <p className="wr2-small">
            <strong>{isJa ? '変更点: ' : 'What changed: '}</strong>
            {activePass.whatChanged}
          </p>
        </div>
      )}

      {tab === 'beta' && activeBeta && (
        <div className="wr2-hairline-block">
          <div className="wr2-chip-row">
            {betas.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                className={`wr2-style-chip${idx === betaIdx ? ' is-active' : ''}`}
                onClick={() => setBetaIdx(idx)}
              >
                {isJa ? `感想 #${idx + 1}` : `Note #${idx + 1}`}
              </button>
            ))}
          </div>
          <blockquote className="wr2-prose-quote" lang="en">
            {activeBeta.rawComment}
          </blockquote>
          <div className="wr2-principles-list">
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '処方箋の罠' : 'Prescriptive trap'}</span>
              <p className="wr2-prose-body">{activeBeta.prescriptiveTrap}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '隠れた本当の症状' : 'Real symptom'}</span>
              <p className="wr2-prose-body">{activeBeta.realSymptom}</p>
            </div>
            <div className="wr2-principle-row">
              <span className="wr2-principle-label">{isJa ? '本来の声を守る修正策' : 'Craft fix'}</span>
              <p className="wr2-prose-body">{activeBeta.smartFix}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function PublishingAndQueryLab({ data, isJa }) {
  const [tab, setTab] = useState('shunn')
  const [activeQueryPart, setActiveQueryPart] = useState('q1')
  const [openScamId, setOpenScamId] = useState('scam-1')

  useEffect(() => {
    setTab('shunn')
    setActiveQueryPart('q1')
    setOpenScamId('scam-1')
  }, [data])

  if (!data) return null

  const queryParts = data.queryParts || []
  const currentQuery = queryParts.find((p) => p.id === activeQueryPart) || queryParts[0]

  return (
    <>
      <p className="wr2-small">{data.intro}</p>

      <div className="wr2-chip-row" role="tablist" aria-label={isJa ? '出版実務タブ' : 'Publishing tabs'}>
        {[
          { id: 'shunn', label: isJa ? '1. シュン標準書式' : '1. Shunn format' },
          { id: 'query', label: isJa ? '2. クエリレター' : '2. Query letter' },
          { id: 'pathways', label: isJa ? '3. 出版経路・語数' : '3. Pathways & word counts' },
          { id: 'scams', label: isJa ? '4. Writer Beware' : '4. Writer Beware' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className={`wr2-style-chip${tab === item.id ? ' is-active' : ''}`}
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'shunn' && (
        <div className="wr2-hairline-block">
          <div className="wr2-manuscript-sample" lang="en">
            <div className="wr2-manuscript-head">
              <div>
                Aiko Sato<br />
                142 Cedar Lane, Kyoto<br />
                aiko.sato@example.com
              </div>
              <div>about 84,000 words</div>
            </div>
            <div className="wr2-manuscript-title">
              <strong>THE SALT CISTERN</strong>
              <div>by Aiko Sato</div>
            </div>
            <p className="wr2-manuscript-para">
              Every roofline along the lower terrace tilted inward toward brass gutters, leaving the cobbled alleys dry even during November squalls.
            </p>
            <p className="wr2-manuscript-para">
              Rina wiped sea grit off her copper thumb-band before stepping into the awning shade, noticing zero extra blank lines between standard paragraphs.
            </p>
            <div className="wr2-manuscript-break">#</div>
            <p className="wr2-manuscript-para">
              A single centered hash marks a clean scene break. Page 2 carries the upper-right header: <span className="wr2-mono">SATO / CISTERN / 2</span>.
            </p>
          </div>

          <div className="wr2-table-wrap">
            <table className="wr2-table">
              <thead>
                <tr>
                  <th>{isJa ? '項目' : 'Element'}</th>
                  <th>{isJa ? '標準仕様' : 'Submission spec'}</th>
                </tr>
              </thead>
              <tbody>
                {(data.shunnSpecs || []).map((row) => (
                  <tr key={row.label}>
                    <td><strong>{row.label}</strong></td>
                    <td>{renderInlineRichText(row.spec)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'query' && currentQuery && (
        <div className="wr2-hairline-block">
          <div className="wr2-chip-row">
            {queryParts.map((part) => (
              <button
                key={part.id}
                type="button"
                className={`wr2-style-chip${activeQueryPart === part.id ? ' is-active' : ''}`}
                onClick={() => setActiveQueryPart(part.id)}
              >
                {part.step}
              </button>
            ))}
          </div>

          <div className="wr2-choice-list">
            {queryParts.map((part) => {
              const selected = part.id === activeQueryPart
              return (
                <button
                  key={part.id}
                  type="button"
                  className={`wr2-choice-row${selected ? ' is-selected' : ''}`}
                  onClick={() => setActiveQueryPart(part.id)}
                  lang="en"
                >
                  <span className="wr2-prose-body">{part.sample}</span>
                </button>
              )
            })}
          </div>

          <div className="wr2-feedback-note is-match">
            <strong>{currentQuery.step}: </strong>
            {currentQuery.annotation}
          </div>
        </div>
      )}

      {tab === 'pathways' && (
        <div className="wr2-hairline-block">
          <div className="wr2-principles-list">
            {(data.pathways || []).map((path) => (
              <div key={path.id} className="wr2-principle-row">
                <span className="wr2-principle-label">{path.name}</span>
                <p className="wr2-small">
                  <strong>{isJa ? '主体: ' : 'Players: '}</strong>{path.players} ·{' '}
                  <strong>{isJa ? '収益: ' : 'Economics: '}</strong>{path.economics}
                </p>
                <p className="wr2-prose-body">{path.pros}</p>
                <p className="wr2-small">
                  <strong>{isJa ? 'トレードオフ: ' : 'Trade-offs: '}</strong>{path.tradeoffs}
                </p>
              </div>
            ))}
          </div>

          <div className="wr2-table-wrap">
            <table className="wr2-table">
              <thead>
                <tr>
                  <th>{isJa ? 'ジャンル' : 'Genre'}</th>
                  <th>{isJa ? '目安語数' : 'Debut word count'}</th>
                  <th>{isJa ? '実務メモ' : 'Editorial note'}</th>
                </tr>
              </thead>
              <tbody>
                {(data.wordCountNorms || []).map((row) => (
                  <tr key={row.category}>
                    <td><strong>{row.category}</strong></td>
                    <td className="wr2-mono">{row.range}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'scams' && (
        <div className="wr2-hairline-block">
          <p className="wr2-takeaway-line">
            <strong>Yog&apos;s Law (SFWA / Writer Beware): </strong>
            {isJa
              ? 'お金は常に著者側へ流れます。査読料を請求するエージェントや高額パッケージ契約は避けましょう。'
              : 'Money flows toward the author. Legitimate agents and traditional publishers earn from book sales, never reading fees or paid packages.'}
          </p>

          <div className="wr2-choice-list">
            {(data.scamCards || []).map((card) => {
              const open = openScamId === card.id
              return (
                <div key={card.id} className="wr2-lex-item">
                  <button
                    type="button"
                    className={`wr2-choice-row${open ? ' is-selected' : ''}`}
                    aria-expanded={open}
                    onClick={() => setOpenScamId(open ? '' : card.id)}
                  >
                    <div className="wr2-snapshot-head">
                      <strong className="wr2-lex-term">{card.redFlag}</strong>
                      <span className="wr2-tag">{card.verdict}</span>
                    </div>
                    <span className="wr2-prose-body" lang="en">{card.pitch}</span>
                  </button>
                  {open && <div className="wr2-feedback-note">{card.explanation}</div>}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}

function CreativeCraftLab({ lesson, isJa }) {
  const label = LAB_LABELS[lesson.labKind] || { en: 'Interactive Craft Lab', ja: 'クラフト実習ラボ' }

  const renderLab = () => {
    switch (lesson.labKind) {
      case 'premise-lab':
        return <PremiseLab data={lesson.labData} isJa={isJa} />
      case 'craft-contrast':
        return <CraftContrastLab data={lesson.labData} isJa={isJa} />
      case 'character-lab':
        return <CharacterLab data={lesson.labData} isJa={isJa} />
      case 'structure-matrix':
        return <StructureMatrixComparator data={lesson.labData} isJa={isJa} />
      case 'psychic-distance-dial':
        return <PsychicDistanceDial data={lesson.labData} isJa={isJa} />
      case 'pacing-lab':
        return <PacingLab data={lesson.labData} isJa={isJa} />
      case 'subtext-xray':
        return <SubtextDialogueXRay data={lesson.labData} isJa={isJa} />
      case 'worldbuilding-iceberg':
        return <WorldbuildingIceberg data={lesson.labData} isJa={isJa} />
      case 'genre-explorer':
        return <GenreConventionsExplorer data={lesson.labData} isJa={isJa} />
      case 'novel-scaling-lab':
        return <NovelScalingLab data={lesson.labData} isJa={isJa} />
      case 'revision-pass-lab':
        return <RevisionPassLab data={lesson.labData} isJa={isJa} />
      case 'publishing-lab':
        return <PublishingAndQueryLab data={lesson.labData} isJa={isJa} />
      default:
        return null
    }
  }

  return (
    <section className="wr2-surface" aria-label={isJa ? label.ja : label.en}>
      <div className="wr2-surface-head">
        <div>
          <span className="wr2-kicker">{isJa ? 'インタラクティブ実習' : 'Interactive lab'}</span>
          <h2 className="wr2-surface-title">{isJa ? label.ja : label.en}</h2>
        </div>
      </div>
      <div className="wr2-surface-body">{renderLab()}</div>
    </section>
  )
}

function LiteraryExemplarCard({ excerpt, isJa }) {
  if (!excerpt) return null
  return (
    <article className="wr2-excerpt-card" aria-label={`${excerpt.author} - ${excerpt.work}`}>
      <div className="wr2-excerpt-head">
        <div>
          <span className="wr2-kicker">
            {isJa ? '名作の精読' : 'Literary exemplar'}
          </span>
          <h3 className="wr2-excerpt-title" lang="en">
            {excerpt.author}: <em>{excerpt.work}</em> ({excerpt.year})
          </h3>
        </div>
        <span className="wr2-mono wr2-muted">{excerpt.wordCount}w</span>
      </div>

      <blockquote className={`wr2-excerpt-quote${excerpt.isVerse ? ' is-verse' : ''}`} lang="en">
        {excerpt.text}
      </blockquote>

      <div className="wr2-excerpt-source">
        <span>{excerpt.pdBasis}</span>
        {excerpt.sourceUrl && (
          <a href={excerpt.sourceUrl} target="_blank" rel="noopener noreferrer">
            {excerpt.sourceLabel || (isJa ? '原典を開く' : 'Primary archive')} ↗
          </a>
        )}
      </div>

      <div className="wr2-excerpt-analysis">
        <p className="wr2-prose-body" lang="en">{excerpt.craftAnalysis}</p>
        {isJa && excerpt.jaCraftAnalysis && (
          <p className="wr2-jp" lang="ja">{excerpt.jaCraftAnalysis}</p>
        )}
      </div>
    </article>
  )
}

// ===========================================================================
// PRACTICE MODE: UNIFIED 68ch WRITING SHEET
// ===========================================================================

function CreativePracticePanel({ lesson, isJa }) {
  const draftId = `crv-${lesson.id}`
  const textareaId = useId()

  const [draft, setDraft] = useState('')
  const [fontId, setFontId] = useState('book')
  const [savedNotice, setSavedNotice] = useState('')
  const [copyNotice, setCopyNotice] = useState('')
  const [showCraftCheck, setShowCraftCheck] = useState(false)
  const [showSnapshots, setShowSnapshots] = useState(false)
  const [compareSnapId, setCompareSnapId] = useState('')
  const [checkedCriteria, setCheckedCriteria] = useState(() => new Set())
  const [openModels, setOpenModels] = useState(false)
  const [activeModelIdx, setActiveModelIdx] = useState(0)
  const [snapshots, setSnapshots] = useState([])

  useEffect(() => {
    const store = getSafeStorage()
    setDraft(readWritingDraft(store, draftId))
    setSnapshots(readSnapshots(store, draftId))
    setShowCraftCheck(false)
    setShowSnapshots(false)
    setCompareSnapId('')
    setCheckedCriteria(new Set())
    setOpenModels(false)
    setActiveModelIdx(0)
    setSavedNotice('')
    setCopyNotice('')
  }, [draftId])

  const handleDraftChange = (nextValue) => {
    if (nextValue.length > WRITING_DRAFT_LIMIT) return
    setDraft(nextValue)
    const store = getSafeStorage()
    saveWritingDraft(store, draftId, nextValue)
    if (nextValue.trim().length > 0) {
      saveWritingMeta(store, {
        lastId: draftId,
        lastStream: 'creative',
        lastTitle: `Lesson ${lesson.id}: ${lesson.title}`,
        updatedAt: new Date().toISOString(),
      })
    }
    setSavedNotice('')
    setCopyNotice('')
  }

  const handleSaveSnapshot = () => {
    if (!draft.trim()) return
    const store = getSafeStorage()
    const label = isJa
      ? `レッスン ${lesson.id} 改訂 ${snapshots.length + 1}`
      : `Lesson ${lesson.id} pass ${snapshots.length + 1}`
    const saved = saveSnapshot(store, draftId, draft, label)
    if (saved) {
      setSnapshots(readSnapshots(store, draftId))
      setShowSnapshots(true)
      setSavedNotice(isJa ? `履歴保存 (${saved.words}語)` : `Saved snapshot (${saved.words}w)`)
    }
  }

  const handleRestoreSnapshot = (snap) => {
    if (!snap || typeof snap.text !== 'string') return
    const store = getSafeStorage()
    if (draft.trim() && draft.trim() !== snap.text.trim()) {
      saveSnapshot(
        store,
        draftId,
        draft,
        isJa ? '復元前の自動保存' : 'Auto-saved before restore',
      )
    }
    setDraft(snap.text)
    saveWritingDraft(store, draftId, snap.text)
    if (snap.text.trim().length > 0) {
      saveWritingMeta(store, {
        lastId: draftId,
        lastStream: 'creative',
        lastTitle: `Lesson ${lesson.id}: ${lesson.title}`,
        updatedAt: new Date().toISOString(),
      })
    }
    setSnapshots(readSnapshots(store, draftId))
    setCompareSnapId('')
    setSavedNotice(isJa ? `「${snap.label}」を復元しました` : `Restored "${snap.label}"`)
  }

  const handleCopy = async () => {
    if (!draft.trim()) return
    try {
      await navigator.clipboard.writeText(draft)
      setCopyNotice(isJa ? 'コピーしました' : 'Copied')
    } catch {
      setCopyNotice(isJa ? 'コピー不可' : 'Copy unavailable')
    }
  }

  const handleDownload = () => {
    if (!draft.trim()) return
    downloadTextFile(`artico-creative-lesson-${lesson.id}.txt`, draft)
  }

  const words = writingWordCount(draft)
  const report = useMemo(() => {
    if (!showCraftCheck || !draft.trim()) return null
    return analyzeExpressiveDraft(draft, { archetype: 'fiction' })
  }, [showCraftCheck, draft])

  const compareSnap = useMemo(
    () => snapshots.find((s) => s.id === compareSnapId) || null,
    [snapshots, compareSnapId],
  )

  const diffResult = useMemo(() => {
    if (!compareSnap) return null
    const tokens = computeWordDiff(compareSnap.text, draft)
    return { tokens, summary: summarizeDiff(tokens) }
  }, [compareSnap, draft])

  const fontChoice = FONT_CHOICES.find((f) => f.id === fontId) || FONT_CHOICES[0]
  const models = lesson.exercise?.workedModels || []
  const activeModel = models[activeModelIdx] || models[0]
  const maxSentenceLen = Math.max(1, ...(report?.sentenceLengths || [1]))

  return (
    <div className="wr2-stack">
      <section className="wr2-writing-sheet" aria-label={isJa ? '創作ライティング・シート' : 'Creative writing sheet'}>
        <div className="wr2-sheet-body">
          <div className="wr2-sheet-meta">
            <span>
              {isJa ? `レッスン ${lesson.id} 創作課題` : `Lesson ${lesson.id} practice`}
            </span>
            <div className="wr2-segmented" role="group" aria-label={isJa ? '書体' : 'Typeface'}>
              {FONT_CHOICES.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={fontId === f.id ? 'is-active' : ''}
                  aria-pressed={fontId === f.id}
                  onClick={() => setFontId(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <p className="wr2-prose-body" lang="en">
            {renderInlineRichText(lesson.exercise?.prompt)}
          </p>
          {isJa && lesson.exercise?.jaPrompt && (
            <p className="wr2-jp" lang="ja">{lesson.exercise.jaPrompt}</p>
          )}

          <div className="wr2-canvas-wrap">
            <label htmlFor={textareaId} className="wr2-sr-only">
              {isJa ? '英語で創作課題を書く' : 'Write your creative exercise response'}
            </label>
            <textarea
              id={textareaId}
              lang="en"
              className={`wr2-canvas-textarea ${fontChoice.className}`.trim()}
              value={draft}
              onChange={(e) => handleDraftChange(e.target.value)}
              rows={13}
              placeholder={
                isJa
                  ? '英語で自由に書き始めましょう...'
                  : 'Begin drafting in English...'
              }
            />
          </div>

          <div className="wr2-sheet-footer">
            <div className="wr2-draft-status" role="status" aria-live="polite">
              <span><strong>{words}</strong> {isJa ? '語' : words === 1 ? 'word' : 'words'}</span>
              <span aria-hidden="true">·</span>
              <span>{formatReadTime(Math.ceil((words / 240) * 60), isJa)}</span>
              <span aria-hidden="true">·</span>
              <span>{isJa ? '自動保存' : 'Saved locally'}</span>
              {(savedNotice || copyNotice) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="wr2-status-notice">{copyNotice || savedNotice}</span>
                </>
              )}
            </div>

            <div className="wr2-btn-group">
              <button
                type="button"
                className={`wr2-btn wr2-btn-xs${showCraftCheck ? ' wr2-btn-primary' : ''}`}
                aria-expanded={showCraftCheck}
                onClick={() => setShowCraftCheck((v) => !v)}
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
                  onClick={() => setShowSnapshots((v) => !v)}
                >
                  {isJa ? `履歴 (${snapshots.length})` : `Snapshots (${snapshots.length})`}
                </button>
              )}
              <button
                type="button"
                className="wr2-btn wr2-btn-xs"
                disabled={!draft.trim()}
                onClick={handleCopy}
              >
                {isJa ? 'コピー' : 'Copy'}
              </button>
              <button
                type="button"
                className="wr2-btn wr2-btn-xs"
                disabled={!draft.trim()}
                onClick={handleDownload}
              >
                .txt
              </button>
            </div>
          </div>

          {showSnapshots && snapshots.length > 0 && (
            <div className="wr2-sheet-drawer">
              <div className="wr2-snapshot-head">
                <strong className="wr2-lex-term">
                  {isJa ? 'リビジョン履歴' : 'Revision snapshots'}
                </strong>
                <button
                  type="button"
                  className="wr2-btn wr2-btn-xs wr2-btn-ghost"
                  onClick={() => setShowSnapshots(false)}
                >
                  {isJa ? '閉じる' : 'Close'}
                </button>
              </div>
              <div>
                {snapshots.map((snap) => {
                  const isComparing = compareSnapId === snap.id
                  return (
                    <div key={snap.id} className="wr2-snapshot-item">
                      <div className="wr2-snapshot-head">
                        <strong className="wr2-lex-term">{snap.label}</strong>
                        <span className="wr2-mono wr2-muted">
                          {snap.words}w
                          {snap.savedAt ? ` · ${formatSnapshotTime(snap.savedAt, isJa)}` : ''}
                        </span>
                      </div>
                      <div className="wr2-btn-group">
                        <button
                          type="button"
                          className={`wr2-btn wr2-btn-xs${isComparing ? ' wr2-btn-primary' : ''}`}
                          onClick={() => setCompareSnapId((prev) => (prev === snap.id ? '' : snap.id))}
                        >
                          {isComparing
                            ? isJa ? '差分を隠す' : 'Hide diff'
                            : isJa ? '差分を見る' : 'Compare'}
                        </button>
                        <button
                          type="button"
                          className="wr2-btn wr2-btn-xs"
                          onClick={() => handleRestoreSnapshot(snap)}
                        >
                          {isJa ? '復元' : 'Restore'}
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              {compareSnap && diffResult && (
                <div className="wr2-rail-section">
                  <strong className="wr2-lex-term">
                    {isJa
                      ? `差分: 「${compareSnap.label}」 → 現在`
                      : `Diff: "${compareSnap.label}" → Current`}
                  </strong>
                  <div className="wr2-metrics-line">
                    <span>+{diffResult.summary.addedWords} {isJa ? '追加' : 'added'}</span>
                    <span>-{diffResult.summary.removedWords} {isJa ? '削除' : 'cut'}</span>
                    <span>{diffResult.summary.unchangedWords} {isJa ? '維持' : 'kept'}</span>
                  </div>
                  <div className="wr2-diff-view" lang="en">
                    {diffResult.tokens.map((tok, i) => {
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
              )}
            </div>
          )}

          {showCraftCheck && (
            <div className="wr2-sheet-drawer" aria-label={isJa ? 'クラフト点検' : 'Craft Check'}>
              <p className="wr2-small">
                {isJa ? EXPRESSIVE_DIAGNOSTIC_NOTE_JA : EXPRESSIVE_DIAGNOSTIC_NOTE}
              </p>
              {!report ? (
                <p className="wr2-small">
                  {isJa ? '数文書いてから点検を開いてください。' : 'Write a few sentences to inspect cadence and sensory detail.'}
                </p>
              ) : (
                <>
                  <div className="wr2-metrics-line">
                    <span><strong>{report.words}</strong> {isJa ? '語' : 'words'}</span>
                    <span aria-hidden="true">·</span>
                    <span><strong>{report.sentences}</strong> {isJa ? '文' : 'sentences'}</span>
                    <span aria-hidden="true">·</span>
                    <span><strong>{report.avgSentenceLength}w</strong> {isJa ? '平均' : 'avg'}</span>
                    <span aria-hidden="true">·</span>
                    <span><strong>{report.sensoryAnchors?.activeChannels?.length || 0}/5</strong> {isJa ? '五感' : 'sensory'}</span>
                  </div>

                  {Array.isArray(report.sentenceLengths) && report.sentenceLengths.length > 0 && (
                    <div className="wr2-rhythm-strip">
                      {report.sentenceLengths.slice(0, 14).map((len, idx) => {
                        const pct = Math.max(8, Math.round((len / maxSentenceLen) * 100))
                        const cls = len >= 33 ? 'is-long' : len <= 8 ? 'is-short' : ''
                        return (
                          <div key={idx} className="wr2-rhythm-row">
                            <span className="wr2-mono">S{idx + 1}</span>
                            <div className="wr2-rhythm-track" aria-hidden="true">
                              <div className={`wr2-rhythm-bar ${cls}`.trim()} style={{ width: `${pct}%` }} />
                            </div>
                            <span className="wr2-mono">{len}w</span>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <div>
                    {(report.observations || []).map((obs, i) => (
                      <div key={i} className="wr2-obs-row">
                        <strong>{isJa ? obs.jaTitle || obs.title : obs.title}</strong>
                        <span>{isJa ? obs.jaDetail || obs.detail : obs.detail}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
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
              {(lesson.exercise?.criteria || []).map((criterion, idx) => {
                const checked = checkedCriteria.has(idx)
                return (
                  <label key={idx} className="wr2-checklist-check">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        setCheckedCriteria((prev) => {
                          const next = new Set(prev)
                          if (next.has(idx)) next.delete(idx)
                          else next.add(idx)
                          return next
                        })
                      }}
                    />
                    <span lang="en">{criterion}</span>
                  </label>
                )
              })}
            </div>
          </div>
        </section>

        {models.length > 0 && (
          <section className="wr2-surface">
            <div className="wr2-surface-head">
              <div>
                <h2 className="wr2-surface-title">
                  {isJa ? '2つの異なる作例' : 'Two worked models'}
                </h2>
                <p className="wr2-small">
                  {isJa
                    ? '自分のドラフトを書いたあとで、異なる2つの声とアプローチを見比べてみましょう。'
                    : 'Compare two distinct creative realizations of this prompt after drafting your own.'}
                </p>
              </div>
              <button
                type="button"
                className="wr2-btn wr2-btn-sm"
                aria-expanded={openModels}
                onClick={() => setOpenModels((v) => !v)}
              >
                {openModels
                  ? isJa ? '閉じる' : 'Hide'
                  : isJa ? `作例を読む (${models.length})` : `Show ${models.length} models`}
              </button>
            </div>

            {openModels && activeModel && (
              <div className="wr2-surface-body">
                <div className="wr2-segmented" role="tablist">
                  {models.map((m, idx) => (
                    <button
                      key={m.label}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeModelIdx}
                      className={idx === activeModelIdx ? 'is-active' : ''}
                      onClick={() => setActiveModelIdx(idx)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <p className="wr2-small">{activeModel.note}</p>
                <blockquote className="wr2-prose-quote" lang="en">
                  {renderInlineRichText(activeModel.text)}
                </blockquote>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  )
}

// ===========================================================================
// LESSON STUDIO VIEW (Single 68ch Reading Column + Unified Practice)
// ===========================================================================

function CreativeLessonView({ lesson, mode, onNavigate, isJa }) {
  const activeMode = mode === 'practice' ? 'practice' : 'study'
  const mod = getCreativeModule(lesson.moduleId)
  const lessonIdx = CREATIVE_LESSONS.findIndex((item) => item.id === lesson.id)
  const prevLesson = lessonIdx > 0 ? CREATIVE_LESSONS[lessonIdx - 1] : null
  const nextLesson = lessonIdx >= 0 && lessonIdx < CREATIVE_LESSONS.length - 1 ? CREATIVE_LESSONS[lessonIdx + 1] : null

  const excerpts = useMemo(
    () => (lesson.excerptIds || []).map((id) => resolveExcerptSafe(id)).filter(Boolean),
    [lesson.excerptIds],
  )
  const videos = useMemo(
    () => (lesson.videoIds || []).map((id) => getWritingVideo(id)).filter(Boolean),
    [lesson.videoIds],
  )
  const promptLinks = useMemo(
    () => (lesson.linkedPromptIds || []).map((id) => getPromptMeta(id)).filter(Boolean),
    [lesson.linkedPromptIds],
  )

  const studyHref = `#/application/writing/creative/${lesson.id}/study`
  const practiceHref = `#/application/writing/creative/${lesson.id}/practice`
  const workshopHref = lesson.linkedWorkshop
    ? `#/application/writing/workshops?project=${lesson.linkedWorkshop.project}&stage=${lesson.linkedWorkshop.stage || 1}`
    : '#/application/writing/workshops'

  return (
    <div className="wr2-page wr2-reader wr2-stack">
      {/* Compact Lesson Bar */}
      <div className="wr2-lesson-top">
        <span className="wr2-small">
          {mod
            ? isJa
              ? `モジュール ${mod.number} · レッスン ${lesson.id} / 20`
              : `Module ${mod.number}: ${mod.title} · Lesson ${lesson.id} of 20`
            : `Lesson ${lesson.id} of 20`}
        </span>

        <nav className="wr2-segmented" aria-label={isJa ? 'モード切替' : 'Lesson mode'}>
          <a
            href={studyHref}
            onClick={makeNavHandler(studyHref, onNavigate)}
            className={activeMode === 'study' ? 'is-active' : ''}
            aria-current={activeMode === 'study' ? 'page' : undefined}
          >
            {isJa ? '学ぶ' : 'Study'}
          </a>
          <a
            href={practiceHref}
            onClick={makeNavHandler(practiceHref, onNavigate)}
            className={activeMode === 'practice' ? 'is-active' : ''}
            aria-current={activeMode === 'practice' ? 'page' : undefined}
          >
            {isJa ? '実践' : 'Practice'}
          </a>
        </nav>
      </div>

      {/* Lesson Header in 68ch Column */}
      <div className="wr2-reading-col">
        <header className="wr2-lesson-header">
          <h1 className="wr2-lesson-title" lang="en">
            {lesson.title}
          </h1>
          {isJa && lesson.jaTitle && (
            <p className="wr2-jp" lang="ja">
              {lesson.jaTitle}
            </p>
          )}
          <p className="wr2-lesson-subtitle" lang="en">
            {lesson.subtitle}
          </p>
          {isJa && lesson.jaSubtitle && (
            <p className="wr2-jp" lang="ja">{lesson.jaSubtitle}</p>
          )}

          <div className="wr2-guiding-note">
            <strong>{isJa ? '中心の問い' : 'Guiding question'}</strong>
            <span lang={isJa && lesson.jaGuidingQuestion ? 'ja' : 'en'}>
              {isJa && lesson.jaGuidingQuestion ? lesson.jaGuidingQuestion : lesson.guidingQuestion}
            </span>
          </div>
        </header>
      </div>

      {activeMode === 'study' ? (
        <div className="wr2-reading-col">
          {/* Core Principles */}
          <section className="wr2-surface" aria-label={isJa ? '中核原則' : 'Core principles'}>
            <div className="wr2-surface-head">
              <h2 className="wr2-surface-title">
                {isJa ? '基本原則と射程' : 'Core principles & scope'}
              </h2>
            </div>
            <div className="wr2-surface-body">
              <div className="wr2-principles-list">
                <div className="wr2-principle-row">
                  <span className="wr2-principle-label">{isJa ? '核となる考え方' : 'Core idea'}</span>
                  <p className="wr2-prose-body" lang="en">{lesson.principles.coreIdea}</p>
                </div>
                <div className="wr2-principle-row">
                  <span className="wr2-principle-label">{isJa ? 'なぜ効くのか' : 'Why it matters'}</span>
                  <p className="wr2-prose-body" lang="en">{lesson.principles.whyItMatters}</p>
                </div>
                <div className="wr2-principle-row">
                  <span className="wr2-principle-label">{isJa ? '実践の仕組み' : 'How it works'}</span>
                  <p className="wr2-prose-body" lang="en">{lesson.principles.howItWorks}</p>
                </div>
                {lesson.principles.antiDogma && (
                  <div className="wr2-principle-row">
                    <span className="wr2-principle-label">
                      {isJa ? '限界と別解' : 'Scope & alternatives'}
                    </span>
                    <p className="wr2-prose-body" lang="en">{lesson.principles.antiDogma}</p>
                  </div>
                )}
              </div>
              {isJa && lesson.jaSummary && (
                <p className="wr2-jp" lang="ja">{lesson.jaSummary}</p>
              )}
            </div>
          </section>

          {/* Single 68ch Reading Column for Lesson Sections */}
          <section aria-label={isJa ? '解説' : 'Craft reading'}>
            {(lesson.sections || []).map((sec, idx) => (
              <article key={idx} className="wr2-prose-section">
                <span className="wr2-kicker">0{idx + 1}</span>
                <h2 className="wr2-section-heading" lang="en">{sec.heading}</h2>
                <p className="wr2-prose-body" lang="en">
                  {renderInlineRichText(sec.body)}
                </p>
                {sec.takeaway && (
                  <p className="wr2-takeaway-line" lang="en">
                    <strong>{isJa ? '要点: ' : 'Takeaway: '}</strong>
                    {sec.takeaway}
                  </p>
                )}
              </article>
            ))}
          </section>

          {/* Domain-Matched Interactive Craft Lab */}
          <CreativeCraftLab lesson={lesson} isJa={isJa} />

          {/* Literary Exemplars */}
          {excerpts.map((ex) => (
            <LiteraryExemplarCard key={ex.id} excerpt={ex} isJa={isJa} />
          ))}

          {/* Curated Craft Talks */}
          {videos.map((vid) => (
            <WritingVideoPlayer key={vid.id} id={vid.id} isJa={isJa} />
          ))}

          {/* Connected Workshop & Writing Lab Prompts */}
          {(lesson.linkedWorkshop || promptLinks.length > 0) && (
            <section className="wr2-topic-section" aria-label={isJa ? '関連演習' : 'Connected practice'}>
              <h2 className="wr2-section-heading">
                {isJa ? '実践へつなぐ' : 'Apply in workshops & prompts'}
              </h2>
              <div className="wr2-linked-list">
                {lesson.linkedWorkshop && (
                  <a
                    href={workshopHref}
                    onClick={makeNavHandler(workshopHref, onNavigate)}
                    className="wr2-linked-row"
                  >
                    <span className="wr2-topic-copy">
                      <strong className="wr2-topic-title">
                        {isJa ? '創作ワークショップ' : 'Writing workshop'}
                      </strong>
                      <span className="wr2-topic-tagline">{lesson.linkedWorkshop.label}</span>
                    </span>
                    <span className="wr2-topic-arrow" aria-hidden="true">→</span>
                  </a>
                )}
                {promptLinks.map((pm) => {
                  const promptHref = `#/application/writing/lab?cat=${pm.category}&prompt=${pm.id}`
                  return (
                    <a
                      key={pm.id}
                      href={promptHref}
                      onClick={makeNavHandler(promptHref, onNavigate)}
                      className="wr2-linked-row"
                    >
                      <span className="wr2-topic-copy">
                        <strong className="wr2-topic-title" lang="en">{pm.title}</strong>
                        <span className="wr2-topic-tagline" lang="en">
                          {pm.prompt.length > 120 ? `${pm.prompt.slice(0, 117).trim()}...` : pm.prompt}
                        </span>
                      </span>
                      <span className="wr2-topic-arrow" aria-hidden="true">→</span>
                    </a>
                  )
                })}
              </div>
            </section>
          )}
        </div>
      ) : (
        <CreativePracticePanel lesson={lesson} isJa={isJa} />
      )}

      {/* Lesson Sequence Footer */}
      <footer className="wr2-lesson-footer">
        <div>
          {prevLesson ? (
            <a
              href={`#/application/writing/creative/${prevLesson.id}/study`}
              onClick={makeNavHandler(`#/application/writing/creative/${prevLesson.id}/study`, onNavigate)}
              className="wr2-btn wr2-btn-sm"
            >
              ← {isJa ? `レッスン ${prevLesson.id}` : `Lesson ${prevLesson.id}`}
            </a>
          ) : (
            <a
              href="#/application/writing/creative"
              onClick={makeNavHandler('#/application/writing/creative', onNavigate)}
              className="wr2-btn wr2-btn-sm"
            >
              ← {isJa ? '一覧へ' : 'Outline'}
            </a>
          )}
        </div>

        <div>
          {activeMode === 'study' ? (
            <a
              href={practiceHref}
              onClick={makeNavHandler(practiceHref, onNavigate)}
              className="wr2-btn wr2-btn-sm wr2-btn-primary"
            >
              {isJa ? `レッスン ${lesson.id} を実践する →` : `Practice Lesson ${lesson.id} →`}
            </a>
          ) : (
            <a
              href={studyHref}
              onClick={makeNavHandler(studyHref, onNavigate)}
              className="wr2-btn wr2-btn-sm"
            >
              {isJa ? '解説へ戻る' : 'Back to Study'}
            </a>
          )}
        </div>

        <div>
          {nextLesson ? (
            <a
              href={`#/application/writing/creative/${nextLesson.id}/study`}
              onClick={makeNavHandler(`#/application/writing/creative/${nextLesson.id}/study`, onNavigate)}
              className="wr2-btn wr2-btn-sm"
            >
              {isJa ? `レッスン ${nextLesson.id}` : `Lesson ${nextLesson.id}`} →
            </a>
          ) : (
            <a
              href="#/application/writing/workshops"
              onClick={makeNavHandler('#/application/writing/workshops', onNavigate)}
              className="wr2-btn wr2-btn-sm"
            >
              {isJa ? 'ワークショップへ →' : 'Writing workshops →'}
            </a>
          )}
        </div>
      </footer>
    </div>
  )
}

// ===========================================================================
// ROADMAP VIEW (Clean Collapsible Module Outline + Workshops Links)
// ===========================================================================

function CreativeRoadmapView({ isJa }) {
  const draftStats = useMemo(() => {
    const store = getSafeStorage()
    const draftedIds = new Set()
    for (const lesson of CREATIVE_LESSONS) {
      const txt = readWritingDraft(store, `crv-${lesson.id}`)
      if (txt.trim()) {
        draftedIds.add(lesson.id)
      }
    }
    return { draftedIds }
  }, [])

  const outlineGroups = useMemo(
    () =>
      CREATIVE_MODULES.map((mod, idx) => {
        const modLessons = mod.lessonIds.map((id) => getCreativeLesson(id)).filter(Boolean)
        return {
          id: mod.id,
          open: idx === 0,
          title: isJa ? `モジュール ${mod.number}: ${mod.jaTitle}` : `Module ${mod.number}: ${mod.title}`,
          detail: isJa ? `${modLessons.length}レッスン` : `${modLessons.length} lessons`,
          description: isJa ? mod.jaSubtitle : mod.subtitle,
          items: modLessons.map((lesson) => {
            const hasDraft = draftStats.draftedIds.has(lesson.id)
            return {
              href: `#/application/writing/creative/${lesson.id}/study`,
              number: lesson.id,
              title: isJa ? lesson.jaTitle || lesson.title : lesson.title,
              titleLang: isJa && lesson.jaTitle ? 'ja' : 'en',
              description: isJa && lesson.jaSubtitle ? lesson.jaSubtitle : lesson.subtitle,
              detail: hasDraft
                ? isJa
                  ? `約${lesson.estMinutes}分 · 下書きあり`
                  : `~${lesson.estMinutes} min · Drafted`
                : isJa
                  ? `約${lesson.estMinutes}分`
                  : `~${lesson.estMinutes} min`,
              secondary: {
                href: `#/application/writing/creative/${lesson.id}/practice`,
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
      <header className="wr2-lesson-header">
        <span className="wr2-kicker">
          {isJa ? '創作とストーリーテリング · 6モジュール・全20レッスン' : '6 Modules · 20 Lessons'}
        </span>
        <h1 className="wr2-lesson-title">
          {isJa ? '創作とストーリーテリング (Creative Writing)' : 'Creative Writing & Storytelling'}
        </h1>
        <p className="wr2-lesson-subtitle">
          {isJa
            ? '着想と前提設計、人物の心理、起承転結を含む物語構造、心的距離、会話の行間、世界観の氷山理論、詩やメモワール、推敲と出版実務までを段階的に学びます。'
            : 'Build premises, dimensional characters, narrative structures including Kishōtenketsu, psychic distance, dialogue subtext, worldbuilding, poetry, memoir, revision passes, and manuscript submission.'}
        </p>
        <div className="wr2-btn-group">
          <a href="#/application/writing/creative/01/study" className="wr2-btn wr2-btn-primary">
            {isJa ? 'レッスン 01 から始める →' : 'Start Lesson 01 →'}
          </a>
        </div>
      </header>

      <CourseOutline
        title={isJa ? 'カリキュラム一覧' : 'Course outline'}
        detail={
          draftStats.draftedIds.size > 0
            ? isJa
              ? `${draftStats.draftedIds.size} / 20 実践済み`
              : `${draftStats.draftedIds.size} of 20 practiced`
            : isJa
              ? '全20レッスン'
              : '20 lessons'
        }
        groups={outlineGroups}
      />

      <CourseLinks
        title={isJa ? '長期創作ワークショップ' : 'Writing workshops'}
        items={WORKSHOP_LINKS.map((ws) => ({
          href: `#/application/writing/workshops?project=${ws.slug}&stage=1`,
          title: isJa ? ws.jaTitle : ws.title,
          description: isJa ? ws.jaSummary : ws.summary,
          detail: isJa ? `${ws.stages}ステージ` : `${ws.stages} stages`,
        }))}
      />
    </div>
  )
}

export default function CreativeStudio({ activeLessonId, mode = 'study', onNavigate }) {
  const { language } = useLanguage()
  const isJa = language === 'ja'

  const resolvedLesson = useMemo(() => {
    if (!activeLessonId) return null
    return getCreativeLesson(activeLessonId)
  }, [activeLessonId])

  if (resolvedLesson) {
    return (
      <CreativeLessonView
        lesson={resolvedLesson}
        mode={mode}
        onNavigate={onNavigate}
        isJa={isJa}
      />
    )
  }

  return <CreativeRoadmapView isJa={isJa} />
}
