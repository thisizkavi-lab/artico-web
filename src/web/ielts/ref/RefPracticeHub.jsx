/**
 * Adaptive IELTS Practice Hub ("Choose an exercise") across all 4 skills.
 * Adapts to how each skill is best practiced:
 * - Reading: By question type (all 12 official formats) + By passage/section toggle
 * - Listening: By mini-part (Parts 1-4) + By question type (all 6 official formats) toggle
 * - Writing: Task 1 (visual/letter types) | Task 2 (essay types) segmented switcher
 * - Speaking: Part 1 Conversation, Part 2 Presentation, Part 3 Discussion with topic sets
 *
 * Clicking any set launches directly into the unified British Council CDI exam UI.
 */
import React, { useMemo, useState } from 'react'
import { REF_ART_SVG } from './refArtSvg.js'
import { getSkillMeta } from './data/refGuideData.js'
import {
  getUnifiedListeningSets,
  getUnifiedReadingSets,
  getUnifiedSpeakingSets,
  getUnifiedWritingSets,
} from './data/refUnifiedBank.js'
import { refSkillHref } from './refRoutes.js'
import {
  IconBookOpen,
  IconCheck,
  IconChevronDown,
  IconChevronRight,
  IconClipboardCheck,
  IconCompass,
  IconHeadphones,
  IconMic,
  IconPenLine,
} from './RefIcons.jsx'

const LISTENING_Q_TYPES = [
  {
    id: 'note-form',
    label: 'Note & form completion',
    desc: 'Fill missing details, names, dates, and figures within strict word limits.',
    match: (s) => /form|note/i.test(s.category || ''),
  },
  {
    id: 'matching',
    label: 'Matching information to categories',
    desc: 'Match speakers, opinions, or features to a lettered list of options.',
    match: (s) => /match/i.test(s.category || '') || /match/i.test(s.formats || ''),
  },
  {
    id: 'mcq',
    label: 'Multiple choice',
    desc: 'Single-choice and Choose TWO questions testing paraphrased detail and attitude.',
    match: (s) => /multiple/i.test(s.category || ''),
  },
  {
    id: 'table',
    label: 'Table completion',
    desc: 'Track row and column headers in sequence while filtering distractors.',
    match: (s) => /table/i.test(s.category || ''),
  },
  {
    id: 'flowchart',
    label: 'Flow chart completion',
    desc: 'Follow stages of a procedure or study step by step as speakers describe it.',
    match: (s) => /flow/i.test(s.category || '') || /flow/i.test(s.formats || ''),
  },
  {
    id: 'map',
    label: 'Map & plan labelling',
    desc: 'Follow spoken spatial directions across clean architectural plans and maps.',
    match: (s) => /map|plan|diagram/i.test(s.category || ''),
  },
]

const READING_Q_TYPES = [
  {
    id: 'tfng',
    label: 'True / False / Not Given',
    desc: 'Verify factual statements against the text without assuming unstated details.',
    match: (s) => /true\s*\/\s*false/i.test(s.category || ''),
  },
  {
    id: 'match-info',
    label: 'Matching information to paragraphs',
    desc: 'Locate which labelled paragraph or text contains a specific detail or example.',
    match: (s) => /matching information/i.test(s.category || ''),
  },
  {
    id: 'mcq',
    label: 'Multiple choice',
    desc: 'Distinguish precise main ideas and implications from close distractors.',
    match: (s) => /multiple/i.test(s.category || ''),
  },
  {
    id: 'note',
    label: 'Note completion',
    desc: 'Complete structured exam notes using exact words from the passage.',
    match: (s) => /note|form/i.test(s.category || ''),
  },
  {
    id: 'ynng',
    label: 'Yes / No / Not Given',
    desc: "Judge whether claims agree with the writer's views and attitudes.",
    match: (s) => /yes\s*\/\s*no/i.test(s.category || ''),
  },
  {
    id: 'headings',
    label: 'Matching headings to paragraphs',
    desc: 'Match Roman numeral headings (i-viii) to the central idea of each paragraph.',
    match: (s) => /heading/i.test(s.category || ''),
  },
  {
    id: 'match-cat',
    label: 'Matching information to categories',
    desc: 'Link theories, findings, or attributes to specific researchers, dates, or groups.',
    match: (s) => /feature|categor/i.test(s.category || ''),
  },
  {
    id: 'summary',
    label: 'Summary completion',
    desc: 'Fill gaps in a condensed summary using passage words or a lettered word bank.',
    match: (s) => /summary/i.test(s.category || ''),
  },
  {
    id: 'sentence',
    label: 'Sentence completion',
    desc: 'Complete unfinished statements grammatically with exact words from the text.',
    match: (s) => /sentence completion/i.test(s.category || ''),
  },
  {
    id: 'short',
    label: 'Short answer',
    desc: 'Answer direct factual questions within a strict word or number limit.',
    match: (s) => /short answer/i.test(s.category || ''),
  },
  {
    id: 'diagram',
    label: 'Diagram labelling',
    desc: 'Match technical descriptions in the passage to labelled parts of a schematic.',
    match: (s) => /diagram/i.test(s.category || ''),
  },
  {
    id: 'endings',
    label: 'Matching sentence endings',
    desc: 'Pair sentence stems with the only ending that stays true to the text.',
    match: (s) => /ending/i.test(s.category || ''),
  },
]

const WRITING_T1_AC_TYPES = [
  { id: 'bar', label: 'Bar chart', desc: 'Compare discrete categories or grouped trends clearly.', match: (s) => /bar/i.test(s.category || '') },
  { id: 'line', label: 'Line graph', desc: 'Summarise trajectories, crossovers, and turning points over time.', match: (s) => /line/i.test(s.category || '') },
  { id: 'table', label: 'Table', desc: 'Group highs, lows, and contrasting patterns across rows and columns.', match: (s) => /table/i.test(s.category || '') },
  { id: 'pie', label: 'Pie chart', desc: 'Compare proportional shares and percentage shifts cleanly.', match: (s) => /pie/i.test(s.category || '') },
  { id: 'mixed', label: 'Two sets of data', desc: 'Synthesize relationships across combined charts or tables.', match: (s) => /mixed|two/i.test(s.category || '') },
  { id: 'map', label: 'Map comparison', desc: 'Describe spatial redevelopment and key transformations clearly.', match: (s) => /map/i.test(s.category || '') },
  { id: 'process', label: 'Process diagram', desc: 'Explain linear or cyclical stages using passive sequencing.', match: (s) => /process/i.test(s.category || '') },
]

const WRITING_T1_GT_TYPES = [
  { id: 'formal', label: 'Formal letter', desc: 'Official requests, complaints, or applications with formal register.', match: (s) => /^formal/i.test(s.category || '') },
  { id: 'semi', label: 'Semi-formal letter', desc: 'Polite, practical letters to landlords, managers, or colleagues.', match: (s) => /semi/i.test(s.category || '') },
  { id: 'informal', label: 'Informal letter', desc: 'Warm, natural everyday letters to friends or family.', match: (s) => /informal/i.test(s.category || '') },
]

const WRITING_T2_TYPES = [
  { id: 'discussion', label: 'Discussion', desc: 'Evaluate both perspectives before presenting your own justified view.', match: (s) => /discuss/i.test(s.category || '') },
  { id: 'opinion', label: 'Opinion (Agree / Disagree)', desc: 'Take a clear, consistent position and defend it with developed reasons.', match: (s) => /opinion|agree/i.test(s.category || '') },
  { id: 'adv', label: 'Advantages and disadvantages', desc: 'Weigh benefits against drawbacks and decide which side carries more weight.', match: (s) => /advantage/i.test(s.category || '') },
  { id: 'prob', label: 'Problems and solutions', desc: 'Diagnose root causes and propose concrete, workable remedies.', match: (s) => /problem|cause/i.test(s.category || '') },
  { id: 'direct', label: 'Direct / Two-part question', desc: 'Answer both direct questions evenly with clear paragraph separation.', match: (s) => /two-part|direct/i.test(s.category || '') },
]

const SPEAKING_PART_META = [
  { part: 1, label: 'Part 1 - A conversation', desc: 'Familiar questions about everyday life, home, work, study, and routines.' },
  { part: 2, label: 'Part 2 - A presentation', desc: 'One-minute cue-card preparation followed by a 1-2 minute uninterrupted talk.' },
  { part: 3, label: 'Part 3 - A discussion', desc: 'Abstract follow-up questions testing analysis, comparison, and speculation.' },
]

function buildPracticeSetHref(skill, part, setId, track) {
  const params = new URLSearchParams()
  params.set('part', String(part))
  if (setId) params.set('set', setId)
  if (track === 'gt') params.set('track', 'gt')
  return `#/application/tests/ielts/${skill}/practice?${params.toString()}`
}

function ExerciseCategoryCard({ icon: IconComp, label, desc, sets, skill, track, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen)
  const hasSets = sets.length > 0

  return (
    <div className={`cdi-ex-card${open ? ' is-open' : ''}${!hasSets ? ' is-empty' : ''}`}>
      <button
        type="button"
        className="cdi-ex-head"
        disabled={!hasSets}
        aria-expanded={hasSets ? open : undefined}
        onClick={() => hasSets && setOpen((v) => !v)}
      >
        <span className="cdi-ex-icon" aria-hidden="true">
          <IconComp size={19} />
        </span>
        <span className="cdi-ex-main">
          <span className="cdi-ex-title-row">
            <strong>{label}</strong>
            <span className={`cdi-ex-count${hasSets ? '' : ' is-pending'}`}>
              {hasSets ? `${sets.length} ${sets.length === 1 ? 'set' : 'sets'}` : 'Content next'}
            </span>
          </span>
          {desc && <span className="cdi-ex-desc">{desc}</span>}
          <span className="cdi-ex-bar" aria-hidden="true">
            <span style={{ width: hasSets ? `${Math.min(100, Math.max(12, sets.length * 14))}%` : '0%' }} />
          </span>
        </span>
        {hasSets && (
          <span className={`cdi-acc-chev${open ? ' is-open' : ''}`} aria-hidden="true">
            <IconChevronDown size={18} />
          </span>
        )}
      </button>

      {hasSets && open && (
        <div className="cdi-ex-set-list">
          {sets.map((s) => (
            <a
              key={`${s.part}-${s.id}`}
              className="cdi-ex-set-row"
              href={buildPracticeSetHref(skill, s.part || 1, s.id, track)}
            >
              <div>
                <strong>{s.title || s.category}</strong>
                <span>
                  {skill === 'listening'
                    ? `Part ${s.part} · ${s.items?.length || 10} questions · ${s.category}`
                    : skill === 'reading'
                      ? `${track === 'gt' ? 'Section' : 'Passage'} ${s.part} · ${s.items?.length || 13} questions · ${s.category}`
                      : skill === 'writing'
                        ? `Task ${s.part} · ${s.minWords || 150}+ words · ${s.minutes || 20} min`
                        : `Part ${s.part} · ${s.category}`}
                </span>
              </div>
              <span className="cdi-ex-launch">
                Start <IconChevronRight size={15} />
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

export function RefPracticeHub({ skill, track }) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  const [viewMode, setViewMode] = useState(
    skill === 'reading' ? 'types' : skill === 'listening' ? 'parts' : 'default'
  )
  const [writingTask, setWritingTask] = useState(1)

  const allSets = useMemo(() => {
    if (skill === 'listening') {
      return [1, 2, 3, 4].flatMap((p) => getUnifiedListeningSets(p).map((s) => ({ ...s, part: p })))
    }
    if (skill === 'reading') {
      return [1, 2, 3].flatMap((p) => getUnifiedReadingSets(p, isGt).map((s) => ({ ...s, part: p })))
    }
    if (skill === 'writing') {
      return [1, 2].flatMap((p) => getUnifiedWritingSets(p, isGt).map((s) => ({ ...s, part: p })))
    }
    return [1, 2, 3].flatMap((p) => getUnifiedSpeakingSets(p).map((s) => ({ ...s, part: p })))
  }, [skill, isGt])

  if (!meta) return null

  const SkillIcon =
    skill === 'listening'
      ? IconHeadphones
      : skill === 'reading'
        ? IconBookOpen
        : skill === 'writing'
          ? IconPenLine
          : IconMic

  const { name, unit, parts, imageKey } = meta

  return (
    <div className="index-page cdi-practice-hub">
      <div className={`skill-title ${skill}`}>
        <div>
          <h1>{name} Practice</h1>
        </div>
        <img src={REF_ART_SVG[imageKey]} alt="" />
      </div>

      <div className="cdi-hub-intro-row">
        <p className="cdi-hub-sub">
          {skill === 'reading'
            ? 'Drill one question type at a time in the exact computer-delivered exam layout, or switch to full mini-passages.'
            : skill === 'listening'
              ? 'Practice by exam part (Parts 1-4) with authentic question sheets, or filter directly by question format.'
              : skill === 'writing'
                ? 'Choose a Task 1 or Task 2 prompt type, write in the exam split-screen editor, and self-assess against IELTS Band Descriptors.'
                : 'Choose Part 1, 2, or 3, speak facing the 3D examiner, and self-assess your recordings against Band Descriptors.'}
        </p>

        {(skill === 'reading' || skill === 'listening') && (
          <div className="cdi-hub-toggle" role="tablist" aria-label="Practice organization">
            {skill === 'reading' ? (
              <>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'types'}
                  onClick={() => setViewMode('types')}
                >
                  By question type
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'parts'}
                  onClick={() => setViewMode('parts')}
                >
                  By {unit.toLowerCase()} (1-3)
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'parts'}
                  onClick={() => setViewMode('parts')}
                >
                  By part (1-4)
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'types'}
                  onClick={() => setViewMode('types')}
                >
                  By question type
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* WRITING: Task 1 | Task 2 British Council-style segmented switcher */}
      {skill === 'writing' && (
        <>
          <div className="cdi-fb-pill-switch is-hub" role="tablist" aria-label="Choose writing task">
            <button
              type="button"
              role="tab"
              aria-selected={writingTask === 1}
              onClick={() => setWritingTask(1)}
            >
              Task 1 · {isGt ? 'Letters' : 'Visual Reports'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={writingTask === 2}
              onClick={() => setWritingTask(2)}
            >
              Task 2 · Essays
            </button>
          </div>

          <div className="cdi-ex-list">
            {(writingTask === 1
              ? isGt
                ? WRITING_T1_GT_TYPES
                : WRITING_T1_AC_TYPES
              : WRITING_T2_TYPES
            ).map((cat, idx) => {
              const matched = allSets.filter((s) => s.part === writingTask && cat.match(s))
              return (
                <ExerciseCategoryCard
                  key={cat.id}
                  icon={IconPenLine}
                  label={cat.label}
                  desc={cat.desc}
                  sets={matched}
                  skill="writing"
                  track={track}
                  defaultOpen={idx === 0 && matched.length > 0}
                />
              )
            })}
          </div>
        </>
      )}

      {/* SPEAKING: Part 1 / Part 2 / Part 3 British Council exercise rows */}
      {skill === 'speaking' && (
        <div className="cdi-ex-list">
          {SPEAKING_PART_META.map((item, idx) => {
            const matched = allSets.filter((s) => s.part === item.part)
            return (
              <ExerciseCategoryCard
                key={item.part}
                icon={IconMic}
                label={item.label}
                desc={item.desc}
                sets={matched}
                skill="speaking"
                track={track}
                defaultOpen={idx === 0}
              />
            )
          })}
        </div>
      )}

      {/* LISTENING & READING: By Question Type view */}
      {(skill === 'reading' || skill === 'listening') && viewMode === 'types' && (
        <div className="cdi-ex-list">
          {(skill === 'reading' ? READING_Q_TYPES : LISTENING_Q_TYPES).map((cat, idx) => {
            const matched = allSets.filter((s) => cat.match(s))
            return (
              <ExerciseCategoryCard
                key={cat.id}
                icon={SkillIcon}
                label={cat.label}
                desc={cat.desc}
                sets={matched}
                skill={skill}
                track={track}
                defaultOpen={idx === 0 && matched.length > 0}
              />
            )
          })}
        </div>
      )}

      {/* LISTENING & READING: By Mini-Part / Passage view */}
      {(skill === 'reading' || skill === 'listening') && viewMode === 'parts' && (
        <div className="cdi-ex-list">
          {parts.map(([title, summary], idx) => {
            const partNum = idx + 1
            const matched = allSets.filter((s) => s.part === partNum)
            return (
              <ExerciseCategoryCard
                key={partNum}
                icon={SkillIcon}
                label={`${unit} ${partNum} · ${title}`}
                desc={summary}
                sets={matched}
                skill={skill}
                track={track}
                defaultOpen={idx === 0}
              />
            )
          })}
        </div>
      )}

      <div className="cdi-hub-foot-note">
        <IconClipboardCheck size={16} />
        <span>
          Want full timed exam practice across all parts?{' '}
          <a href={refSkillHref('mock', 'practice', { track })}>Open Simulated Tests</a>.
        </span>
      </div>
    </div>
  )
}

export function RefPartPracticePicker({ skill, part, track, sets = [] }) {
  const isGt = track === 'gt'
  const meta = getSkillMeta(skill, isGt)
  if (!meta) return null

  const partEntry = meta.parts[part - 1]
  const partTitle = partEntry ? partEntry[0] : `${meta.unit} ${part}`
  const partSummary = partEntry ? partEntry[1] : ''
  const showTypeLink = skill === 'listening' || skill === 'reading'

  return (
    <section className={`cdi-part-picker ${skill}`} aria-label={`${meta.unit} ${part} practice sets`}>
      <header className="cdi-part-picker-head">
        <p className="eyebrow">
          {meta.unit} {part} · {sets.length} {sets.length === 1 ? 'practice set' : 'practice sets'}
        </p>
        <h1>{partTitle}</h1>
        {partSummary && <p className="cdi-part-picker-sub">{partSummary}</p>}
      </header>

      <div className="cdi-part-picker-list">
        {sets.map((s, idx) => {
          const metaLine =
            skill === 'listening'
              ? `${s.items?.length || 10} questions · ${s.category}`
              : skill === 'reading'
                ? `${s.items?.length || 13} questions · ${s.category}`
                : skill === 'writing'
                  ? `${s.category} · ${s.minWords || (part === 2 ? 250 : 150)}+ words · ${s.minutes || (part === 2 ? 40 : 20)} min`
                  : `${s.category}`
          return (
            <a
              key={s.id}
              className="cdi-ex-set-row is-part-row"
              href={buildPracticeSetHref(skill, part, s.id, track)}
            >
              <span className="cdi-part-set-num">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <strong>{s.title || s.category}</strong>
                <span>{metaLine}</span>
              </div>
              <span className="cdi-ex-launch">
                Start <IconChevronRight size={15} />
              </span>
            </a>
          )
        })}
      </div>

      {showTypeLink && (
        <div className="cdi-part-picker-more">
          <a href={refSkillHref(skill, 'practice', { track })}>
            Browse all {meta.name.toLowerCase()} question types <IconChevronRight size={15} />
          </a>
        </div>
      )}
    </section>
  )
}
