import React, { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../../Language'
import { IeltsVisual } from '../ieltsVisuals.jsx'
import { IconLightbulb } from '../ref/RefIcons.jsx'
import { PART_PLAYBOOKS } from './data/skillMethods'
import { TASK1_ACADEMIC_MODELS, TASK1_GT_LETTER_MODELS } from './data/writingTask1Models'
import { TASK2_ESSAY_MODELS, TASK2_TYPE_BLUEPRINTS } from './data/writingTask2Models'
import { getStudyV3Ui } from './studyI18n'
import {
  AnnotatedInlineText,
  CompactMethodSteps,
  LexiconStrip,
  TimedWritingScratchpad,
} from './StudyPrimitives'
import type { AnnotatedParagraph, GtRegister, Task2EssayType, TextAnnotation } from './types'
import './ielts-study-v3.css'

function firstAnnotation(paragraphs: AnnotatedParagraph[]): { key: string; ann: TextAnnotation } | null {
  for (let i = 0; i < paragraphs.length; i++) {
    const anns = paragraphs[i].annotations
    if (anns && anns.length > 0) return { key: `${i}-0`, ann: anns[0] }
  }
  return null
}

function countParagraphWords(paragraphs: AnnotatedParagraph[]): number {
  return paragraphs
    .map((p) => p.text)
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
}

function CompactWritingModelPane({
  paragraphs,
  showMarks,
  selected,
  onSelect,
}: {
  paragraphs: AnnotatedParagraph[]
  showMarks: boolean
  selected: { key: string; ann: TextAnnotation } | null
  onSelect: (sel: { key: string; ann: TextAnnotation }) => void
}) {
  return (
    <div className="is3-open-scroll is3-write-model-scroll">
      {paragraphs.map((para, pIdx) => (
        <div key={para.role} className="is3-compact-para">
          <span className="is3-compact-para-role">{para.role}</span>
          <p lang="en">
            <AnnotatedInlineText
              text={para.text}
              annotations={para.annotations}
              showMarks={showMarks}
              activeKey={selected?.key ?? null}
              keyPrefix={`${pIdx}-`}
              onSelectAnnotation={(key, ann) => onSelect({ key, ann })}
            />
          </p>
        </div>
      ))}
    </div>
  )
}

function WritingTask1AcademicCard() {
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])

  const [selectedId, setSelectedId] = useState(TASK1_ACADEMIC_MODELS[0]?.id ?? '')
  const [leftTab, setLeftTab] = useState<'prompt' | 'plan'>('prompt')
  const [rightTab, setRightTab] = useState<'model' | 'phrases' | 'draft'>('model')
  const [showMarks, setShowMarks] = useState(true)

  const active =
    TASK1_ACADEMIC_MODELS.find((m) => m.id === selectedId) || TASK1_ACADEMIC_MODELS[0]
  const [selectedAnn, setSelectedAnn] = useState<{ key: string; ann: TextAnnotation } | null>(() =>
    active ? firstAnnotation(active.paragraphs) : null,
  )

  useEffect(() => {
    setSelectedAnn(active ? firstAnnotation(active.paragraphs) : null)
    setLeftTab('prompt')
    setRightTab('model')
  }, [active?.id])

  if (!active) return null
  const wordCount = countParagraphWords(active.paragraphs)

  return (
    <section className="iec-card is3-walk-card is3-studio-card" aria-label="Band 9 Academic Task 1 Models">
      <header className="is3-walk-header">
        <h2>Band 9 Task 1 Models</h2>
        <span className="is3-walk-accent">7 Visual Types · {wordCount} {ui.wordsLabel}</span>
      </header>

      <div className="is3-strip-scroll" role="group" aria-label="Choose visual type">
        {TASK1_ACADEMIC_MODELS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="is3-filter-pill is-compact"
            aria-pressed={item.id === active.id}
            onClick={() => setSelectedId(item.id)}
          >
            {item.typeLabel}
          </button>
        ))}
      </div>

      <div className="spread listen-body is3-listen-spread is3-open-spread">
        <section className="is3-open-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === 'prompt'}
                className={leftTab === 'prompt' ? 'is-active' : ''}
                onClick={() => setLeftTab('prompt')}
              >
                Prompt
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === 'plan'}
                className={leftTab === 'plan' ? 'is-active' : ''}
                onClick={() => setLeftTab('plan')}
              >
                Plan
              </button>
            </div>
          </div>

          {leftTab === 'prompt' ? (
            <div className="is3-open-scroll is3-prompt-pane">
              <p className="is3-compact-prompt" lang="en">{active.prompt}</p>
              <div className="is3-compact-visual">
                <IeltsVisual visual={active.visual} />
              </div>
            </div>
          ) : (
            <div className="is3-open-scroll is3-plan-pane">
              <dl className="is3-dl is-compact">
                <div>
                  <dt>{ui.visualJob}</dt>
                  <dd>{active.plan.visualJob}</dd>
                </div>
                <div>
                  <dt>{ui.overviewAngles}</dt>
                  <dd>
                    1. {active.plan.overviewPoints[0]}
                    <br />
                    2. {active.plan.overviewPoints[1]}
                  </dd>
                </div>
                <div>
                  <dt>{ui.body1}</dt>
                  <dd>{active.plan.body1Grouping}</dd>
                </div>
                <div>
                  <dt>{ui.body2}</dt>
                  <dd>{active.plan.body2Grouping}</dd>
                </div>
              </dl>
              <p className="is3-compact-trap">
                <strong>{ui.pitfallToAvoid}:</strong> {active.avoidTrap}
              </p>
            </div>
          )}
        </section>

        <section className="is3-open-col is-right-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'model'}
                className={rightTab === 'model' ? 'is-active' : ''}
                onClick={() => setRightTab('model')}
              >
                Model
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'phrases'}
                className={rightTab === 'phrases' ? 'is-active' : ''}
                onClick={() => setRightTab('phrases')}
              >
                Phrases
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'draft'}
                className={rightTab === 'draft' ? 'is-active' : ''}
                onClick={() => setRightTab('draft')}
              >
                Draft
              </button>
            </div>
            {rightTab === 'model' && (
              <button
                type="button"
                className="is3-inline-toggle"
                aria-pressed={showMarks}
                onClick={() => setShowMarks((v) => !v)}
              >
                <span className="slider-dot" />
                Marks
              </button>
            )}
          </div>

          {rightTab === 'model' && (
            <CompactWritingModelPane
              paragraphs={active.paragraphs}
              showMarks={showMarks}
              selected={selectedAnn}
              onSelect={setSelectedAnn}
            />
          )}
          {rightTab === 'phrases' && (
            <div className="is3-open-scroll">
              <LexiconStrip title={ui.keyPhrases} items={active.lexicon} />
            </div>
          )}
          {rightTab === 'draft' && (
            <div className="is3-open-scroll">
              <TimedWritingScratchpad
                storageKey={`artico.ielts.study.v3.${active.id}`}
                minutes={20}
                minWords={150}
                ui={ui}
              />
            </div>
          )}
        </section>
      </div>

      {showMarks && selectedAnn && (
        <div className="is3-exam-explain" aria-live="polite">
          <div className="is3-exam-explain-row">
            <IconLightbulb size={15} className="is3-exam-explain-icon" />
            <p>
              <span className={`is3-legend-chip is-tag-${selectedAnn.ann.tag}`} style={{ marginRight: 6 }}>
                {ui.tags[selectedAnn.ann.tag]}
              </span>
              <strong lang="en">&ldquo;{selectedAnn.ann.phrase}&rdquo;</strong> {selectedAnn.ann.note}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

function WritingTask1GtCard() {
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])

  const [filter, setFilter] = useState<'all' | GtRegister>('all')
  const visible = useMemo(
    () =>
      filter === 'all'
        ? TASK1_GT_LETTER_MODELS
        : TASK1_GT_LETTER_MODELS.filter((m) => m.register === filter),
    [filter],
  )
  const [selectedId, setSelectedId] = useState(TASK1_GT_LETTER_MODELS[0]?.id ?? '')
  const [leftTab, setLeftTab] = useState<'prompt' | 'plan'>('prompt')
  const [rightTab, setRightTab] = useState<'model' | 'phrases' | 'draft'>('model')
  const [showMarks, setShowMarks] = useState(true)

  const active = visible.find((m) => m.id === selectedId) || visible[0]
  const [selectedAnn, setSelectedAnn] = useState<{ key: string; ann: TextAnnotation } | null>(() =>
    active ? firstAnnotation(active.paragraphs) : null,
  )

  useEffect(() => {
    setSelectedAnn(active ? firstAnnotation(active.paragraphs) : null)
    setLeftTab('prompt')
    setRightTab('model')
  }, [active?.id])

  if (!active) return null
  const wordCount = countParagraphWords(active.paragraphs)

  return (
    <section className="iec-card is3-walk-card is3-studio-card" aria-label="Band 9 General Training Letters">
      <header className="is3-walk-header">
        <h2>Band 9 GT Letters</h2>
        <div className="is3-mini-tabs" role="group" aria-label="Filter letter register">
          {(
            [
              ['all', ui.allTypes],
              ['formal', 'Formal'],
              ['semi-formal', 'Semi-formal'],
              ['informal', 'Informal'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              className={filter === val ? 'is-active' : ''}
              onClick={() => setFilter(val)}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="is3-strip-scroll" role="group" aria-label="Choose letter">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            className="is3-filter-pill is-compact"
            aria-pressed={item.id === active.id}
            onClick={() => setSelectedId(item.id)}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="spread listen-body is3-listen-spread is3-open-spread">
        <section className="is3-open-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === 'prompt'}
                className={leftTab === 'prompt' ? 'is-active' : ''}
                onClick={() => setLeftTab('prompt')}
              >
                Prompt
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === 'plan'}
                className={leftTab === 'plan' ? 'is-active' : ''}
                onClick={() => setLeftTab('plan')}
              >
                Plan
              </button>
            </div>
            <span className="is3-walk-accent">{active.registerLabel} · {wordCount}w</span>
          </div>

          {leftTab === 'prompt' ? (
            <div className="is3-open-scroll is3-prompt-pane" lang="en">
              <p className="is3-compact-prompt">{active.scenario}</p>
              <ul className="is3-compact-bullets">
                {active.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="is3-compact-meta">
                <strong>{ui.salutation} / {ui.signOff}:</strong> {active.plan.salutation} ... {active.plan.signOff}
              </p>
            </div>
          ) : (
            <div className="is3-open-scroll is3-plan-pane">
              <dl className="is3-dl is-compact">
                <div>
                  <dt>{ui.toneRule}</dt>
                  <dd>{active.plan.toneRule}</dd>
                </div>
                {active.plan.bulletMap.map((note, idx) => (
                  <div key={idx}>
                    <dt>Bullet {idx + 1}</dt>
                    <dd>{note}</dd>
                  </div>
                ))}
              </dl>
              <p className="is3-compact-trap">
                <strong>{ui.pitfallToAvoid}:</strong> {active.avoidTrap}
              </p>
            </div>
          )}
        </section>

        <section className="is3-open-col is-right-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'model'}
                className={rightTab === 'model' ? 'is-active' : ''}
                onClick={() => setRightTab('model')}
              >
                Model
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'phrases'}
                className={rightTab === 'phrases' ? 'is-active' : ''}
                onClick={() => setRightTab('phrases')}
              >
                Phrases
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'draft'}
                className={rightTab === 'draft' ? 'is-active' : ''}
                onClick={() => setRightTab('draft')}
              >
                Draft
              </button>
            </div>
            {rightTab === 'model' && (
              <button
                type="button"
                className="is3-inline-toggle"
                aria-pressed={showMarks}
                onClick={() => setShowMarks((v) => !v)}
              >
                <span className="slider-dot" />
                Marks
              </button>
            )}
          </div>

          {rightTab === 'model' && (
            <CompactWritingModelPane
              paragraphs={active.paragraphs}
              showMarks={showMarks}
              selected={selectedAnn}
              onSelect={setSelectedAnn}
            />
          )}
          {rightTab === 'phrases' && (
            <div className="is3-open-scroll">
              <LexiconStrip title={ui.keyPhrases} items={active.lexicon} />
            </div>
          )}
          {rightTab === 'draft' && (
            <div className="is3-open-scroll">
              <TimedWritingScratchpad
                storageKey={`artico.ielts.study.v3.${active.id}`}
                minutes={20}
                minWords={150}
                ui={ui}
              />
            </div>
          )}
        </section>
      </div>

      {showMarks && selectedAnn && (
        <div className="is3-exam-explain" aria-live="polite">
          <div className="is3-exam-explain-row">
            <IconLightbulb size={15} className="is3-exam-explain-icon" />
            <p>
              <span className={`is3-legend-chip is-tag-${selectedAnn.ann.tag}`} style={{ marginRight: 6 }}>
                {ui.tags[selectedAnn.ann.tag]}
              </span>
              <strong lang="en">&ldquo;{selectedAnn.ann.phrase}&rdquo;</strong> {selectedAnn.ann.note}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

function WritingTask2Card() {
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])

  const [typeFilter, setTypeFilter] = useState<'all' | Task2EssayType>('all')
  const visibleEssays = useMemo(
    () =>
      typeFilter === 'all'
        ? TASK2_ESSAY_MODELS
        : TASK2_ESSAY_MODELS.filter((e) => e.essayType === typeFilter),
    [typeFilter],
  )
  const [selectedId, setSelectedId] = useState(TASK2_ESSAY_MODELS[0]?.id ?? '')
  const [leftTab, setLeftTab] = useState<'prompt' | 'plan'>('prompt')
  const [rightTab, setRightTab] = useState<'model' | 'phrases' | 'draft'>('model')
  const [showMarks, setShowMarks] = useState(true)

  const active = visibleEssays.find((e) => e.id === selectedId) || visibleEssays[0]
  const activeBlueprint = TASK2_TYPE_BLUEPRINTS.find((b) => b.id === active?.essayType)
  const [selectedAnn, setSelectedAnn] = useState<{ key: string; ann: TextAnnotation } | null>(() =>
    active ? firstAnnotation(active.paragraphs) : null,
  )

  useEffect(() => {
    setSelectedAnn(active ? firstAnnotation(active.paragraphs) : null)
    setLeftTab('prompt')
    setRightTab('model')
  }, [active?.id])

  if (!active) return null
  const wordCount = countParagraphWords(active.paragraphs)

  return (
    <section className="iec-card is3-walk-card is3-studio-card" aria-label="Curated Band 9 Task 2 Essay Library">
      <header className="is3-walk-header">
        <h2>Band 9 Task 2 Essays</h2>
        <div className="is3-mini-tabs is3-tabs-nowrap" role="group" aria-label="Filter by Task 2 essay type">
          <button
            type="button"
            className={typeFilter === 'all' ? 'is-active' : ''}
            onClick={() => setTypeFilter('all')}
          >
            All ({TASK2_ESSAY_MODELS.length})
          </button>
          {TASK2_TYPE_BLUEPRINTS.map((bp) => {
            const shortLabels: Record<Task2EssayType, string> = {
              opinion: 'Opinion',
              discussion: 'Discussion',
              'adv-disadv': 'Adv / Disadv',
              'problem-solution': 'Problem',
              'two-part': 'Two-Part',
            }
            return (
              <button
                key={bp.id}
                type="button"
                className={typeFilter === bp.id ? 'is-active' : ''}
                onClick={() => setTypeFilter(bp.id)}
              >
                {shortLabels[bp.id]}
              </button>
            )
          })}
        </div>
      </header>

      <div className="is3-strip-scroll" role="group" aria-label="Choose essay topic">
        {visibleEssays.map((essay) => (
          <button
            key={essay.id}
            type="button"
            className="is3-filter-pill is-compact"
            aria-pressed={essay.id === active.id}
            onClick={() => setSelectedId(essay.id)}
          >
            {essay.title}
          </button>
        ))}
      </div>

      <div className="spread listen-body is3-listen-spread is3-open-spread">
        <section className="is3-open-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === 'prompt'}
                className={leftTab === 'prompt' ? 'is-active' : ''}
                onClick={() => setLeftTab('prompt')}
              >
                Prompt
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={leftTab === 'plan'}
                className={leftTab === 'plan' ? 'is-active' : ''}
                onClick={() => setLeftTab('plan')}
              >
                Plan
              </button>
            </div>
            <span className="is3-walk-accent">{active.typeLabel} · {wordCount}w</span>
          </div>

          {leftTab === 'prompt' ? (
            <div className="is3-open-scroll is3-prompt-pane">
              <p className="is3-compact-prompt" lang="en">{active.prompt}</p>
              <dl className="is3-dl is-compact">
                <div>
                  <dt>{ui.microTopic}</dt>
                  <dd>{active.analysis.microTopic}</dd>
                </div>
                <div>
                  <dt>{ui.instruction}</dt>
                  <dd>{active.analysis.instruction}</dd>
                </div>
              </dl>
              <p className="is3-compact-trap">
                <strong>{ui.ifMisread}:</strong> {active.analysis.trapIfMisread}
              </p>
            </div>
          ) : (
            <div className="is3-open-scroll is3-plan-pane">
              <dl className="is3-dl is-compact">
                <div>
                  <dt>{ui.position}</dt>
                  <dd>{active.plan.position}</dd>
                </div>
                <div>
                  <dt>{ui.body1}</dt>
                  <dd>{active.plan.body1Idea} (e.g., {active.plan.body1Example})</dd>
                </div>
                <div>
                  <dt>{ui.body2}</dt>
                  <dd>{active.plan.body2Idea} (e.g., {active.plan.body2Example})</dd>
                </div>
              </dl>
              {activeBlueprint && (
                <p className="is3-compact-meta">
                  <strong>4-para map:</strong> {activeBlueprint.introMove} / {activeBlueprint.body1Move} / {activeBlueprint.body2Move} / {activeBlueprint.conclusionMove}
                </p>
              )}
            </div>
          )}
        </section>

        <section className="is3-open-col is-right-col">
          <div className="is3-open-col-head">
            <div className="is3-mini-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'model'}
                className={rightTab === 'model' ? 'is-active' : ''}
                onClick={() => setRightTab('model')}
              >
                Model
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'phrases'}
                className={rightTab === 'phrases' ? 'is-active' : ''}
                onClick={() => setRightTab('phrases')}
              >
                Phrases
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={rightTab === 'draft'}
                className={rightTab === 'draft' ? 'is-active' : ''}
                onClick={() => setRightTab('draft')}
              >
                Draft
              </button>
            </div>
            {rightTab === 'model' && (
              <button
                type="button"
                className="is3-inline-toggle"
                aria-pressed={showMarks}
                onClick={() => setShowMarks((v) => !v)}
              >
                <span className="slider-dot" />
                Marks
              </button>
            )}
          </div>

          {rightTab === 'model' && (
            <CompactWritingModelPane
              paragraphs={active.paragraphs}
              showMarks={showMarks}
              selected={selectedAnn}
              onSelect={setSelectedAnn}
            />
          )}
          {rightTab === 'phrases' && (
            <div className="is3-open-scroll">
              <LexiconStrip title={ui.keyPhrases} items={active.lexicon} />
            </div>
          )}
          {rightTab === 'draft' && (
            <div className="is3-open-scroll">
              <TimedWritingScratchpad
                storageKey={`artico.ielts.study.v3.${active.id}`}
                minutes={40}
                minWords={250}
                ui={ui}
              />
            </div>
          )}
        </section>
      </div>

      {showMarks && selectedAnn && (
        <div className="is3-exam-explain" aria-live="polite">
          <div className="is3-exam-explain-row">
            <IconLightbulb size={15} className="is3-exam-explain-icon" />
            <p>
              <span className={`is3-legend-chip is-tag-${selectedAnn.ann.tag}`} style={{ marginRight: 6 }}>
                {ui.tags[selectedAnn.ann.tag]}
              </span>
              <strong lang="en">&ldquo;{selectedAnn.ann.phrase}&rdquo;</strong> {selectedAnn.ann.note}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}

export function WritingMethodCard({ part, track = 'academic' }: { part: number; track?: string }) {
  const isGt = track === 'gt'
  const { activeLanguage } = useLanguage()
  const ui = useMemo(() => getStudyV3Ui(activeLanguage), [activeLanguage])
  const skillKey = isGt ? 'writing-gt' : 'writing-ac'
  const playbook = useMemo(
    () => PART_PLAYBOOKS.find((p) => p.skill === skillKey && p.part === part),
    [skillKey, part],
  )
  if (!playbook) return null
  return (
    <CompactMethodSteps
      title={ui.howToTacklePart}
      timing={playbook.timing}
      steps={playbook.steps}
      skill={skillKey}
    />
  )
}

export function WritingModelsCard({ part, track = 'academic' }: { part: number; track?: string }) {
  const isGt = track === 'gt'
  if (part === 2) return <WritingTask2Card />
  if (isGt) return <WritingTask1GtCard />
  return <WritingTask1AcademicCard />
}

export function WritingStudyHub({ part, track = 'academic' }: { part: number; track?: string }) {
  return (
    <div className="is3-hub">
      <WritingMethodCard part={part} track={track} />
      <WritingModelsCard part={part} track={track} />
    </div>
  )
}
