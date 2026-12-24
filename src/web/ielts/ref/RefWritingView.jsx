/**
 * Writing Worked Examples (Study) & Categorized Practice Bank (Practice).
 * Study retains the clean Line graph / Bar chart toggle, GT tone-aware Letter,
 * and Essay structure.
 * Practice unifies ALL writing prompts organized by clean visual/letter/essay
 * categories with per-prompt autosave and complete Band 8 model comparison.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { REF_WRITING_DATA } from './data/refWritingData.js'
import { getUnifiedWritingSets } from './data/refUnifiedBank.js'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import {
  IconAlertCircle,
  IconArrowDown,
  IconArrowLeft,
  IconArrowRight,
  IconBarChart,
  IconCheck,
  IconLightbulb,
  IconPenLine,
  IconTrendingUp,
} from './RefIcons.jsx'

const { pc: CHART_COLORS, ug: LINE_DATA, BM: WRITING_LESSONS } = REF_WRITING_DATA

export function RefLineChart({ practice = false, step = 0 }) {
  const data = practice ? LINE_DATA.practice : LINE_DATA.study
  const xPos = (idx) => 42 + 79 * idx
  const yPos = (val) => 226 - val * 3.25
  const focusCols = step === 1 ? [0] : step === 2 ? [3, 5] : []

  const ariaLabel = data.labels
    .map(
      (label, sIdx) =>
        `${label} ${data.years.map((yr, i) => `${yr} - ${data.values[sIdx][i]}`).join(', ')}`
    )
    .join('. ')

  return (
    <figure className="writing-chart">
      <h3>{data.title}</h3>
      <p>{data.units}</p>
      <div className="writing-key">
        {data.labels.map((label, sIdx) => (
          <span key={label}>
            <i style={{ borderColor: CHART_COLORS[sIdx] }} />
            {label}
          </span>
        ))}
      </div>
      <svg viewBox="0 0 478 265" role="img" aria-label={ariaLabel}>
        {[0, 10, 20, 30, 40, 50, 60].map((tick) => (
          <g key={tick}>
            <path
              d={`M42 ${yPos(tick)} H437`}
              stroke={tick === 0 ? 'var(--ui-muted, #b0bdce)' : 'var(--ui-rule, #e3e9ef)'}
              strokeOpacity={tick === 0 ? 0.55 : 0.85}
            />
            <text x={29} y={yPos(tick) + 5} textAnchor="end">
              {tick}
            </text>
          </g>
        ))}

        {data.years.map((yr, idx) => (
          <g key={yr}>
            {focusCols.includes(idx) && (
              <rect
                x={xPos(idx) - 13}
                width="26"
                y="16"
                height="210"
                fill="var(--ui-selected, #edf3ff)"
                rx="5"
              />
            )}
            <text x={xPos(idx)} y="251" textAnchor="middle">
              {yr}
            </text>
          </g>
        ))}

        {data.values.map((series, sIdx) => (
          <g key={sIdx} stroke={CHART_COLORS[sIdx]} fill={CHART_COLORS[sIdx]}>
            <polyline
              points={series.map((val, idx) => `${xPos(idx)},${yPos(val)}`).join(' ')}
              strokeWidth="3.7"
              strokeDasharray={sIdx ? '8 6' : undefined}
              fill="none"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            {series.map((val, idx) => {
              const highlighted = focusCols.includes(idx)
              const below = practice ? val < data.values[1 - sIdx][idx] : val < 32
              if (sIdx && val === data.values[0][idx]) return null
              return (
                <g key={idx} transform={`translate(${xPos(idx)} ${yPos(val)})`}>
                  {highlighted && <circle r="12" opacity=".15" />}
                  <circle r={highlighted ? 5.5 : 3.7} strokeWidth="2.3" fill="var(--ui-sheet, #ffffff)" />
                  {(highlighted || practice) && (
                    <text
                      className="writing-label"
                      stroke="var(--ui-sheet, #ffffff)"
                      strokeWidth="6"
                      paintOrder="stroke"
                      textAnchor="middle"
                      y={below ? 26 : -15}
                    >
                      {val}
                      {practice ? '' : '%'}
                    </text>
                  )}
                </g>
              )
            })}
          </g>
        ))}

        {step === 2 && !practice && (
          <g fill="var(--ink)">
            <path d="M427 72 H411 V132 H427" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text className="writing-label" x="403" y="107" textAnchor="end">
              29 pts
            </text>
          </g>
        )}
      </svg>
    </figure>
  )
}

export function RefBarChart({ practice = false, step = 0 }) {
  const groups = practice ? ['Oakfield', 'Milltown'] : ['Students', 'Workers']
  const rows = practice
    ? [
        ['Borrowing books', 45, 25],
        ['Studying', 30, 45],
        ['Using computers', 15, 20],
        ['Other', 10, 10],
      ]
    : [
        ['Cost', 45, 20],
        ['Health', 25, 50],
        ['Speed', 20, 20],
        ['Other', 10, 10],
      ]

  return (
    <figure className="writing-chart">
      <h3>{practice ? 'Why residents use their library' : 'Why people cycle'}</h3>
      <p>Main reason given by respondents (%)</p>
      <div className="writing-key">
        {groups.map((label, idx) => (
          <span key={label}>
            <b style={{ background: CHART_COLORS[idx] }} />
            {label}
          </span>
        ))}
      </div>
      <div className="writing-pairs">
        {rows.map(([label, a, b], rIdx) => (
          <div
            key={label}
            className="writing-pair"
            data-focus={!practice && step > 0 && step === rIdx}
          >
            <strong>{label}</strong>
            {[a, b].map((val, cIdx) => (
              <div key={cIdx} style={{ color: CHART_COLORS[cIdx] }}>
                <span className="sr-only">{groups[cIdx]}</span>
                <i
                  style={{
                    width: `${val * 1.7}%`,
                    opacity: practice || (step === 0 ? rIdx === cIdx : step === rIdx) ? 1 : 0.35,
                  }}
                />
                {val}%
              </div>
            ))}
          </div>
        ))}
      </div>
    </figure>
  )
}

const CHART_COMPONENTS = {
  report: RefLineChart,
  comparison: RefBarChart,
}

const TASK1_VISUAL_ARCHETYPES = [
  {
    id: 'line',
    label: 'Line Graph',
    overview: 'Lead with overall direction, crossover points, and largest vs. smallest gap across the time span (no raw figures in the overview).',
    tense: 'Past simple for completed years; future projection verbs ("is projected to") if dates extend ahead.',
    pitfall: 'Listing every data point chronologically year by year instead of grouping rising vs. falling lines.',
  },
  {
    id: 'bar',
    label: 'Bar Chart',
    overview: 'Distinguish dynamic (two+ years: trends & reversals) from static (one year: top vs. bottom categories and widest gaps).',
    tense: 'Present simple for timeless static snapshots; past simple when survey years are named.',
    pitfall: 'Using change verbs ("increased", "grew") on a single-year static bar chart.',
  },
  {
    id: 'pie',
    label: 'Pie Chart',
    overview: 'Name the dominant slice(s) and the biggest share gain or loss between the two charts.',
    tense: 'Proportion verbs ("accounted for", "made up", "represented") + fractions ("just over a third").',
    pitfall: 'Repeating "%" in every clause instead of combining shares and proportions.',
  },
  {
    id: 'table',
    label: 'Data Table',
    overview: 'Group rows/columns by extremes (highest, lowest, outliers) rather than reciting every cell.',
    tense: 'Comparatives and superlatives ("more than double", "the lowest figure across all five cities").',
    pitfall: 'Copying every cell mechanically until you run out of time before Task 2.',
  },
  {
    id: 'process',
    label: 'Process Diagram',
    overview: 'State total stages, starting raw material, final output, and whether the process is linear or cyclical.',
    tense: 'Present simple passive ("are crushed", "is heated", "is then filtered") with clean sequencers.',
    pitfall: 'Skipping an intermediate stage or writing in active personal commands ("First, you wash...").',
  },
  {
    id: 'map',
    label: 'Before / After Map',
    overview: 'Summarise the main transformation (e.g. industrial -> residential/leisure) and what stayed unchanged.',
    tense: 'Past simple / present perfect passive ("was demolished", "has been replaced by") + compass bearings.',
    pitfall: 'Describing the two maps separately without explicitly stating what replaced what.',
  },
  {
    id: 'mixed',
    label: 'Mixed Visuals',
    overview: 'Write one unified two-sentence overview connecting the headline trend of Visual 1 with Visual 2.',
    tense: 'Match each visual\'s time frame; dedicate Body 1 cleanly to Visual 1 and Body 2 to Visual 2.',
    pitfall: 'Writing an overview that covers only the first chart and ignores the second visual.',
  },
]

function Task1ArchetypeStrip() {
  const [picked, setPicked] = useState('line')
  const cur = TASK1_VISUAL_ARCHETYPES.find((a) => a.id === picked) || TASK1_VISUAL_ARCHETYPES[0]
  return (
    <aside className="iec-study-callout" aria-label="All 7 Academic Task 1 visual archetypes">
      <h3>All 7 Academic Task 1 visual types</h3>
      <div className="iec-archetype-pills" role="tablist" aria-label="Choose visual archetype">
        {TASK1_VISUAL_ARCHETYPES.map((a) => (
          <button
            key={a.id}
            type="button"
            role="tab"
            aria-selected={picked === a.id}
            onClick={() => setPicked(a.id)}
          >
            {a.label}
          </button>
        ))}
      </div>
      <dl className="iec-archetype-dl">
        <div>
          <dt>Overview formula</dt>
          <dd>{cur.overview}</dd>
        </div>
        <div>
          <dt>Grammar &amp; tense</dt>
          <dd>{cur.tense}</dd>
        </div>
        <div>
          <dt>Band 6 pitfall to avoid</dt>
          <dd>{cur.pitfall}</dd>
        </div>
      </dl>
    </aside>
  )
}

function WritingStudyView({ kind, lesson }) {
  const sampleRef = useRef(null)
  const [step, setStep] = useState(0)
  const [formal, setFormal] = useState(false)
  const isLetter = kind === 'letter'
  const ChartComp = CHART_COMPONENTS[kind]

  return (
    <>
      <div className="lesson-intro">
        <h2>{lesson.title}</h2>
        <p>{lesson.intro}</p>
        <button type="button" className="text-link part-mobile-jump" onClick={() => {
          sampleRef.current?.focus({ preventScroll: true })
          sampleRef.current?.scrollIntoView({ block: 'start' })
        }}>
          Go to the model response <IconArrowDown size={16} />
        </button>
      </div>

      <div className="spread writing-layout">
        <div className="sheet writing-source">
          {ChartComp ? (
            <ChartComp step={step} />
          ) : (
            <>
              <div className="eyebrow">{isLetter ? 'The situation' : 'Essay question'}</div>
              <p className="writing-question">{lesson.scenario}</p>
              {isLetter && (
                <div className="writing-recipient">
                  {['A friend', 'A hire company'].map((label, idx) => (
                    <button
                      key={label}
                      type="button"
                      aria-pressed={formal === Boolean(idx)}
                      onClick={() => setFormal(Boolean(idx))}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              )}
              <ol>
                {lesson.points.map((pt, idx) => (
                  <li key={pt}>
                    <button
                      type="button"
                      onClick={() => setStep(idx)}
                      aria-pressed={step === idx}
                    >
                      {pt} <IconArrowRight size={17} />
                    </button>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>

        <div className="writing-sample" tabIndex={-1} ref={sampleRef}>
          <h3>{lesson.sample}</h3>
          {isLetter && (
            <p className="writing-greeting">{formal ? 'Dear Sir or Madam,' : 'Hi Anna,'}</p>
          )}
          {lesson.steps.map(([label, text], idx) => (
            <button
              key={label}
              type="button"
              className="writing-step"
              onClick={() => setStep(idx)}
              aria-pressed={idx === step}
            >
              <span>{label}</span>
              {formal && lesson.formal ? lesson.formal[idx] : text}
            </button>
          ))}
          <aside className="note writing-tip" aria-live="polite">
            <IconLightbulb size={19} />
            {lesson.steps[step][2]}
          </aside>
        </div>
      </div>
    </>
  )
}

function WritingPracticeEditor({ promptItem, isGt }) {
  const storageKey = `artico.ielts.writing.draft.${isGt ? 'general' : 'academic'}.${promptItem.id}`
  const [draft, setDraft] = useState(() => {
    try {
      return typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) || '' : ''
    } catch {
      return ''
    }
  })
  const [savedOk, setSavedOk] = useState(true)
  const [reviewing, setReviewing] = useState(false)
  const textRef = useRef(null)

  useEffect(() => {
    try {
      setDraft(typeof window !== 'undefined' ? window.localStorage.getItem(storageKey) || '' : '')
    } catch {
      setDraft('')
    }
    setReviewing(false)
  }, [storageKey])

  const targetWords = promptItem.minWords || 150
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0
  const RefChartComp = promptItem.refChart ? CHART_COMPONENTS[promptItem.refChart] : null

  function updateDraft(val) {
    setDraft(val)
    try {
      window.localStorage.setItem(storageKey, val)
      setSavedOk(true)
    } catch {
      setSavedOk(false)
    }
  }

  function returnToEdit() {
    setReviewing(false)
    requestAnimationFrame(() => textRef.current?.focus())
  }

  return (
    <>
      <div className="lesson-intro">
        <h2>{reviewing ? 'Review your draft' : promptItem.title}</h2>
        <p>
          Allow about {promptItem.minutes || (targetWords === 250 ? 40 : 20)} minutes. Write at least{' '}
          {targetWords} words.
        </p>
      </div>

      <div className="spread writing-layout">
        <div className="sheet writing-source">
          <div className="eyebrow">{promptItem.category}</div>
          <p className="writing-question">{promptItem.prompt}</p>
          {RefChartComp && <RefChartComp practice />}
          {promptItem.visual && (
            <div style={{ marginTop: 14 }}>
              <IeltsVisual visual={promptItem.visual} />
            </div>
          )}
          {promptItem.tasks && (
            <ul>
              {promptItem.tasks.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>

        <section className="writing-draft">
          <div className="writing-row">
            <h3>
              <IconPenLine size={19} /> Your response
            </h3>
            <span aria-live="polite">
              {words} {words === 1 ? 'word' : 'words'}{' '}
              {words >= targetWords && <IconCheck size={16} />}
            </span>
          </div>

          <textarea
            aria-label="Your response"
            ref={textRef}
            value={draft}
            readOnly={reviewing}
            onChange={(e) => updateDraft(e.target.value)}
            placeholder="Start writing here..."
            spellCheck={false}
          />

          <div className="writing-row">
            <small>
              {savedOk ? (
                draft ? (
                  'Saved on this device'
                ) : (
                  ''
                )
              ) : (
                <>
                  <IconAlertCircle size={16} /> Saving unavailable
                </>
              )}
            </small>
            {reviewing ? (
              <button type="button" className="secondary" onClick={returnToEdit}>
                <IconArrowLeft size={16} /> Edit draft
              </button>
            ) : (
              <button
                type="button"
                className="primary"
                disabled={!words}
                onClick={() => setReviewing(true)}
              >
                Review draft <IconArrowRight size={17} />
              </button>
            )}
          </div>

          {reviewing && (
            <div className="writing-review" aria-live="polite">
              <h3>Check your work</h3>
              {(promptItem.checks || []).map((item) => (
                <label key={item}>
                  <input type="checkbox" />
                  {item}
                </label>
              ))}
              {promptItem.excerpt && (
                <aside className="note">
                  <strong>Model response</strong>
                  <p>{promptItem.excerpt}</p>
                </aside>
              )}
            </div>
          )}
        </section>
      </div>
    </>
  )
}

function WritingCategorizedPractice({ part, isGt }) {
  const allSets = useMemo(() => getUnifiedWritingSets(part, isGt), [part, isGt])
  const categories = useMemo(
    () => [...new Set(allSets.map((s) => s.category))],
    [allSets]
  )
  const [activeCategory, setActiveCategory] = useState(categories[0] || '')
  const [selectedId, setSelectedId] = useState(allSets[0]?.id || '')

  useEffect(() => {
    setActiveCategory(categories[0] || '')
    setSelectedId(allSets[0]?.id || '')
  }, [part, isGt])

  const inCategory = allSets.filter((s) => s.category === activeCategory)
  const activePrompt = inCategory.find((s) => s.id === selectedId) || inCategory[0] || allSets[0]

  if (!activePrompt) return null

  return (
    <>
      {categories.length > 1 && (
        <nav className="ie2-ref-cat-strip" aria-label="Writing categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={cat === activeCategory}
              onClick={() => {
                setActiveCategory(cat)
                const first = allSets.find((s) => s.category === cat)
                if (first) setSelectedId(first.id)
              }}
            >
              <span>{cat}</span>
              <small>{allSets.filter((s) => s.category === cat).length}</small>
            </button>
          ))}
        </nav>
      )}

      {inCategory.length > 1 && (
        <div className="ie2-ref-sub-pills" role="group" aria-label="Choose prompt">
          {inCategory.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === activePrompt.id}
              onClick={() => setSelectedId(item.id)}
            >
              Prompt {idx + 1}: {item.title}
            </button>
          ))}
        </div>
      )}

      <WritingPracticeEditor key={activePrompt.id} promptItem={activePrompt} isGt={isGt} />
    </>
  )
}

export function RefWritingView({ part, practice = false, track = 'academic' }) {
  const isGt = track === 'gt'
  const [chartType, setChartType] = useState(() => {
    try {
      return typeof window !== 'undefined' &&
        window.sessionStorage.getItem('artico.writing.chart') === 'comparison'
        ? 'comparison'
        : 'report'
    } catch {
      return 'report'
    }
  })

  function changeChart(next) {
    setChartType(next)
    try {
      window.sessionStorage.setItem('artico.writing.chart', next)
    } catch {
      /* ignore */
    }
  }

  if (practice) {
    return <WritingCategorizedPractice part={part} isGt={isGt} />
  }

  const kind = part === 2 ? 'essay' : isGt ? 'letter' : chartType

  return (
    <>
      {CHART_COMPONENTS[kind] && (
        <div className="writing-switch" role="group" aria-label="Chart type">
          <button
            type="button"
            aria-pressed={kind === 'report'}
            onClick={() => changeChart('report')}
          >
            <IconTrendingUp size={17} />
            Line graph
          </button>
          <button
            type="button"
            aria-pressed={kind === 'comparison'}
            onClick={() => changeChart('comparison')}
          >
            <IconBarChart size={17} />
            Bar chart
          </button>
        </div>
      )}
      <WritingStudyView key={`${kind}-${isGt}`} kind={kind} lesson={WRITING_LESSONS[kind]} />
      {part === 1 && !isGt && <Task1ArchetypeStrip />}
    </>
  )
}
