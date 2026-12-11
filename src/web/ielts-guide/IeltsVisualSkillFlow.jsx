import { useEffect, useState } from 'react'
import { ieltsPath } from '../ieltsNavigation'
import { hasSeenTask } from '../ieltsState'
import { STUDY_UNIT_BY_ID } from '../ielts-study/units'
import { StudyBlock } from '../ielts-study/IeltsStudyBlocks'
import '../ielts-study/ielts-study.css'
import {
  SKILL_TITLES,
  VG_ITEMS_BY_ID,
  getPartPracticeTasks,
  getSkillParts,
  resolvePartContextForUnit,
} from './ieltsVisualGuideData'
import { ChevronRightIcon, SkillActivitySwitch } from './IeltsVisualActivities'

export function buildIeltsSkillHref(area, mode = 'study', opts = {}) {
  const qs = new URLSearchParams()
  if (opts.track === 'gt') qs.set('track', 'gt')
  if (opts.part) qs.set('part', String(opts.part))
  if (opts.lesson) qs.set('lesson', String(opts.lesson))
  if (opts.unit) qs.set('unit', String(opts.unit))
  return `#/application/tests/ielts/${area}/${mode}${qs.size ? `?${qs}` : ''}`
}

export default function IeltsVisualSkillFlow({ route, store }) {
  const area = route.area
  const mode = route.view === 'practice' ? 'practice' : 'study'
  const skillTitle = SKILL_TITLES[area] || 'Listening'
  const hasTrackChoice = area === 'reading' || area === 'writing'

  const unitContext = route.unit
    ? resolvePartContextForUnit(area, route.unit, route.track || 'academic')
    : null

  const track = unitContext?.track || (route.track === 'gt' ? 'gt' : 'academic')
  const parts = getSkillParts(area, track)

  const inPartShell = Boolean(route.part || route.lesson || unitContext)
  const requestedPartNum = unitContext?.partNum || route.part || 1
  const currentPart = parts.find((p) => p.num === requestedPartNum) || parts[0]

  const [checkedSelfChecks, setCheckedSelfChecks] = useState({})
  const toggleSelfCheck = (key) => {
    setCheckedSelfChecks((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const activeUnit = route.unit && STUDY_UNIT_BY_ID[route.unit]?.area === area
    ? STUDY_UNIT_BY_ID[route.unit]
    : null

  useEffect(() => {
    if (activeUnit && store?.change) {
      store.change((prev) => ({
        ...prev,
        notes: { ...prev.notes, 'study-last-unit': activeUnit.id },
      }))
    }
  }, [activeUnit?.id, store?.change])

  const changeTrack = (nextTrack) => {
    const nextHref = buildIeltsSkillHref(area, mode, {
      track: nextTrack,
      ...(inPartShell ? { part: 1 } : {}),
    })
    window.location.hash = nextHref.slice(1)
  }

  // =========================================================================
  // Screen A: Skill Index (Listening / Reading / Writing / Speaking)
  // =========================================================================
  if (!inPartShell) {
    return (
      <div className="ivg-navwrap">
        <a className="ivg-backlink" href={`#${ieltsPath('home', mode)}`}>
          ← IELTS
        </a>

        <h1>{skillTitle}</h1>

        <div className="ivg-toggle" role="group" aria-label={`${skillTitle} Study or Practice`}>
          <a
            className={mode === 'study' ? 'on' : ''}
            href={buildIeltsSkillHref(area, 'study', { track })}
          >
            Study
          </a>
          <a
            className={mode === 'practice' ? 'on' : ''}
            href={buildIeltsSkillHref(area, 'practice', { track })}
          >
            Practice
          </a>
        </div>

        {hasTrackChoice && (
          <div className="ivg-track-inline">
            <select
              className="ivg-track-select"
              aria-label="Test type"
              value={track}
              onChange={(e) => changeTrack(e.target.value)}
            >
              <option value="academic">Academic</option>
              <option value="gt">General Training</option>
            </select>
          </div>
        )}

        <div className="ivg-partlist">
          {parts.map((p) => (
            <a
              key={p.num}
              className="ivg-navtile"
              href={buildIeltsSkillHref(area, mode, { track, part: p.num })}
            >
              <span className="ivg-glyph">{String(p.num).padStart(2, '0')}</span>
              <span className="ivg-grow">
                <strong>{p.label}</strong>
                <span className="ivg-caption" style={{ display: 'block' }}>
                  {p.subtitle}
                </span>
              </span>
              <ChevronRightIcon size={18} />
            </a>
          ))}
        </div>
      </div>
    )
  }

  // =========================================================================
  // Screen B: Persistent Two-Column Part Shell
  // =========================================================================
  const workedItems = currentPart.workedIds.map((id) => VG_ITEMS_BY_ID[id]).filter(Boolean)
  const partUnits = currentPart.unitIds.map((id) => STUDY_UNIT_BY_ID[id]).filter(Boolean)
  const quickPracticeItem = VG_ITEMS_BY_ID[currentPart.quickPracticeId]
  const partPracticeTasks = getPartPracticeTasks(area, currentPart)

  const activeWorkedIdx =
    mode === 'study' && route.lesson
      ? workedItems.findIndex((it) => it.id === route.lesson)
      : -1
  const activeWorkedItem = activeWorkedIdx >= 0 ? workedItems[activeWorkedIdx] : null
  const isQuickPractice = mode === 'practice' && route.lesson === 'quick' && Boolean(quickPracticeItem)
  const isPartIndex = !activeWorkedItem && !activeUnit && !isQuickPractice

  const activeUnitIdx = activeUnit ? partUnits.findIndex((u) => u.id === activeUnit.id) : -1
  const isUnitRead = activeUnit ? Boolean(store?.state?.notes?.[`study-read-${activeUnit.id}`]) : false

  return (
    <div className="ivg-shell">
      <aside className="ivg-aside" aria-label={`${skillTitle} ${currentPart.label} navigation`}>
        <div className="ivg-aside-inner">
          <a className="ivg-backlink" href={buildIeltsSkillHref(area, mode, { track })}>
            ← {skillTitle}
          </a>

          <h2 className="ivg-aside-title">{currentPart.label}</h2>

          <div className="ivg-toggle" role="group" aria-label="Study or Practice">
            <a
              className={mode === 'study' ? 'on' : ''}
              href={buildIeltsSkillHref(area, 'study', { track, part: currentPart.num })}
            >
              Study
            </a>
            <a
              className={mode === 'practice' ? 'on' : ''}
              href={buildIeltsSkillHref(area, 'practice', { track, part: currentPart.num })}
            >
              Practice
            </a>
          </div>

          {hasTrackChoice && (
            <div className="ivg-aside-track">
              <select
                className="ivg-track-select"
                aria-label="Test type"
                value={track}
                onChange={(e) => changeTrack(e.target.value)}
              >
                <option value="academic">Academic</option>
                <option value="gt">General Training</option>
              </select>
            </div>
          )}

          {mode === 'study' ? (
            <>
              <div className="ivg-side-label">Lessons</div>
              <div className="ivg-side-list">
                <a
                  className={`ivg-navitem ${isPartIndex ? 'on' : ''}`.trim()}
                  href={buildIeltsSkillHref(area, 'study', { track, part: currentPart.num })}
                >
                  <span className="ivg-grow">Overview</span>
                </a>
                {workedItems.map((it) => (
                  <a
                    key={it.id}
                    className={`ivg-navitem ${activeWorkedItem?.id === it.id ? 'on' : ''}`.trim()}
                    href={buildIeltsSkillHref(area, 'study', {
                      track,
                      part: currentPart.num,
                      lesson: it.id,
                    })}
                  >
                    <span className="ivg-grow">{it.title}</span>
                  </a>
                ))}
              </div>

              {partUnits.length > 0 && (
                <>
                  <div className="ivg-side-label">Reference guides</div>
                  <div className="ivg-side-list">
                    {partUnits.map((u) => {
                      const readMark = Boolean(store?.state?.notes?.[`study-read-${u.id}`])
                      return (
                        <a
                          key={u.id}
                          className={`ivg-navitem ${activeUnit?.id === u.id ? 'on' : ''}`.trim()}
                          href={buildIeltsSkillHref(area, 'study', {
                            track,
                            part: currentPart.num,
                            unit: u.id,
                          })}
                        >
                          <span className="ivg-grow">{u.title.replace(/^\[GT\]\s*/, '')}</span>
                          {readMark && <span aria-label="Read">✓</span>}
                        </a>
                      )
                    })}
                  </div>
                </>
              )}
            </>
          ) : (
            <>
              <div className="ivg-side-label">Practice sets</div>
              <div className="ivg-side-list">
                <a
                  className={`ivg-navitem ${isPartIndex ? 'on' : ''}`.trim()}
                  href={buildIeltsSkillHref(area, 'practice', { track, part: currentPart.num })}
                >
                  <span className="ivg-grow">Question bank</span>
                </a>
                {quickPracticeItem && (
                  <a
                    className={`ivg-navitem ${isQuickPractice ? 'on' : ''}`.trim()}
                    href={buildIeltsSkillHref(area, 'practice', {
                      track,
                      part: currentPart.num,
                      lesson: 'quick',
                    })}
                  >
                    <span className="ivg-grow">Practice 01 · Quick check</span>
                  </a>
                )}
                {partPracticeTasks.map((task) => (
                  <a
                    key={task.id}
                    className="ivg-navitem"
                    href={`#${ieltsPath(area, 'practice', task.id)}`}
                  >
                    <span className="ivg-grow">{task.title.replace(/^\[GT\]\s*/, '')}</span>
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </aside>

      <div className="ivg-main">
        {/* 1. STUDY PART OVERVIEW */}
        {mode === 'study' && isPartIndex && (
          <div className="ivg-content narrow">
            <div className="ivg-meta">
              <span>
                {skillTitle} / {currentPart.label} / Study
              </span>
              {hasTrackChoice && <span>{track === 'gt' ? 'General Training' : 'Academic'}</span>}
            </div>

            <h1>{currentPart.overviewTitle || currentPart.subtitle}</h1>
            <p className="ivg-lead">{currentPart.lead}</p>

            <div className="ivg-overstats">
              {currentPart.stats.map(([big, sub]) => (
                <div key={`${big}-${sub}`}>
                  <b>{big}</b>
                  <span>{sub}</span>
                </div>
              ))}
            </div>

            <h2>{currentPart.formatsHeading}</h2>
            <ul className="ivg-overlist">
              {currentPart.formats.map((fmt) => (
                <li key={fmt}>{fmt}</li>
              ))}
            </ul>
            {(area === 'listening' || area === 'reading') && (
              <p className="ivg-caption" style={{ marginTop: -12, marginBottom: 24 }}>
                Examples of likely formats, not a fixed distribution. Question types can vary across parts.
              </p>
            )}

            <h2>What you will learn</h2>
            <div className="ivg-paper">
              {currentPart.learnGoals.map((goal, idx) => (
                <div key={goal} className="ivg-minirow">
                  <span>{goal}</span>
                  <span className="ivg-caption">{String(idx + 1).padStart(2, '0')}</span>
                </div>
              ))}
            </div>

            <h2 style={{ marginTop: 26 }}>Start learning</h2>
            <div className="ivg-lessonindex">
              {workedItems.map((it, idx) => (
                <a
                  key={it.id}
                  className="ivg-lessonrow"
                  href={buildIeltsSkillHref(area, 'study', {
                    track,
                    part: currentPart.num,
                    lesson: it.id,
                  })}
                >
                  <span className="ivg-num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="ivg-grow">
                    <strong>{it.title}</strong>
                  </span>
                  <ChevronRightIcon size={16} />
                </a>
              ))}
            </div>

            {partUnits.length > 0 && (
              <>
                <h2 style={{ marginTop: 28 }}>In-depth reference guides</h2>
                <div className="ivg-lessonindex">
                  {partUnits.map((u, idx) => {
                    const readMark = Boolean(store?.state?.notes?.[`study-read-${u.id}`])
                    return (
                      <a
                        key={u.id}
                        className="ivg-lessonrow"
                        href={buildIeltsSkillHref(area, 'study', {
                          track,
                          part: currentPart.num,
                          unit: u.id,
                        })}
                      >
                        <span className="ivg-num">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="ivg-grow">
                          <strong>{u.title.replace(/^\[GT\]\s*/, '')}</strong>
                          <span className="ivg-caption" style={{ display: 'block' }}>
                            {u.minutes} min study guide{readMark ? ' · Read' : ''}
                          </span>
                        </span>
                        <ChevronRightIcon size={16} />
                      </a>
                    )
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* 2. STUDY WORKED INTERACTIVE LESSON */}
        {mode === 'study' && activeWorkedItem && (
          <div className={`ivg-content ${area === 'reading' || area === 'writing' ? '' : 'narrow'}`.trim()}>
            <div className="ivg-meta">
              <span>
                {skillTitle} / {currentPart.label} / Study · Lesson{' '}
                {String(activeWorkedIdx + 1).padStart(2, '0')}
              </span>
            </div>

            <h1>{activeWorkedItem.title}</h1>
            {activeWorkedItem.intro && <p className="ivg-lead">{activeWorkedItem.intro}</p>}

            <SkillActivitySwitch
              key={`${activeWorkedItem.id}-study`}
              skill={area}
              item={activeWorkedItem}
              mode="study"
              store={store}
            />

            <div className="ivg-detail-nav">
              <a
                className="ivg-secondary"
                href={buildIeltsSkillHref(area, 'study', { track, part: currentPart.num })}
              >
                ← All lessons
              </a>
              {activeWorkedIdx + 1 < workedItems.length ? (
                <a
                  className="ivg-btn"
                  href={buildIeltsSkillHref(area, 'study', {
                    track,
                    part: currentPart.num,
                    lesson: workedItems[activeWorkedIdx + 1].id,
                  })}
                >
                  Next lesson →
                </a>
              ) : (
                <a
                  className="ivg-btn"
                  href={buildIeltsSkillHref(area, 'practice', { track, part: currentPart.num })}
                >
                  Try this part →
                </a>
              )}
            </div>
          </div>
        )}

        {/* 3. STUDY IN-DEPTH REFERENCE GUIDE UNIT */}
        {mode === 'study' && activeUnit && (
          <div className="ivg-content narrow ivg-unit-article">
            <div className="ivg-meta">
              <span>
                {skillTitle} / {currentPart.label} / Study · {activeUnit.minutes} min
              </span>
              {activeUnit.track !== 'shared' && (
                <span>{activeUnit.track === 'gt' ? 'General Training' : 'Academic'}</span>
              )}
            </div>

            <h1>{activeUnit.title}</h1>

            <div className="ies-unit-blocks">
              {activeUnit.blocks.map((block, idx) => (
                <StudyBlock
                  key={`${activeUnit.id}-${idx}`}
                  block={block}
                  store={store}
                  unitId={activeUnit.id}
                  blockIdx={idx}
                  checkedItems={checkedSelfChecks}
                  onToggleItem={toggleSelfCheck}
                />
              ))}
            </div>

            <div style={{ marginTop: 22 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13 }}>
                <input
                  type="checkbox"
                  checked={isUnitRead}
                  style={{ accentColor: 'var(--ivg-blue)' }}
                  onChange={(e) => {
                    const checked = e.target.checked
                    store?.change?.((prev) => ({
                      ...prev,
                      notes: {
                        ...prev.notes,
                        [`study-read-${activeUnit.id}`]: checked ? 'true' : '',
                      },
                    }))
                  }}
                />
                <span>Mark guide as read</span>
              </label>
            </div>

            <div className="ivg-detail-nav">
              <a
                className="ivg-secondary"
                href={buildIeltsSkillHref(area, 'study', { track, part: currentPart.num })}
              >
                ← All lessons
              </a>
              {activeUnitIdx >= 0 && activeUnitIdx + 1 < partUnits.length ? (
                <a
                  className="ivg-btn"
                  href={buildIeltsSkillHref(area, 'study', {
                    track,
                    part: currentPart.num,
                    unit: partUnits[activeUnitIdx + 1].id,
                  })}
                >
                  Next guide →
                </a>
              ) : (
                <a
                  className="ivg-btn"
                  href={buildIeltsSkillHref(area, 'practice', { track, part: currentPart.num })}
                >
                  Try this part →
                </a>
              )}
            </div>
          </div>
        )}

        {/* 4. PRACTICE QUESTION BANK */}
        {mode === 'practice' && isPartIndex && (
          <div className="ivg-content narrow">
            <div className="ivg-meta">
              <span>
                {skillTitle} / {currentPart.label} / Practice
              </span>
              {hasTrackChoice && <span>{track === 'gt' ? 'General Training' : 'Academic'}</span>}
            </div>

            <h1>{currentPart.label}</h1>
            <p className="ivg-lead">{currentPart.overviewTitle || currentPart.subtitle}</p>

            <div className="ivg-lessonindex">
              {quickPracticeItem && (
                <a
                  className="ivg-lessonrow"
                  href={buildIeltsSkillHref(area, 'practice', {
                    track,
                    part: currentPart.num,
                    lesson: 'quick',
                  })}
                >
                  <span className="ivg-num">01</span>
                  <span className="ivg-grow">
                    <strong>Practice 01 · Quick check</strong>
                    <span className="ivg-caption" style={{ display: 'block' }}>
                      {area === 'listening'
                        ? `${quickPracticeItem.context} · Single playback`
                        : area === 'reading'
                        ? `${quickPracticeItem.heading} · Passage and question`
                        : area === 'writing'
                        ? `Task ${quickPracticeItem.task} focused prompt`
                        : `Part ${quickPracticeItem.part} speaking prompt`}
                    </span>
                  </span>
                  <ChevronRightIcon size={17} />
                </a>
              )}

              {partPracticeTasks.map((task, idx) => {
                const seen = hasSeenTask(store.state, task)
                const num = (quickPracticeItem ? 2 : 1) + idx
                return (
                  <a
                    key={task.id}
                    className="ivg-lessonrow"
                    href={`#${ieltsPath(area, 'practice', task.id)}`}
                  >
                    <span className="ivg-num">{String(num).padStart(2, '0')}</span>
                    <span className="ivg-grow">
                      <strong>{task.title.replace(/^\[GT\]\s*/, '')}</strong>
                      <span className="ivg-caption" style={{ display: 'block' }}>
                        {task.label} · {task.minutes} min
                      </span>
                    </span>
                    <span className="ivg-badge-pill">{seen ? 'Seen' : 'Unseen'}</span>
                    <ChevronRightIcon size={17} />
                  </a>
                )
              })}
            </div>
          </div>
        )}

        {/* 5. PRACTICE QUICK INTERACTIVE ATTEMPT */}
        {mode === 'practice' && isQuickPractice && (
          <div className={`ivg-content ${area === 'reading' || area === 'writing' ? '' : 'narrow'}`.trim()}>
            <div className="ivg-meta">
              <span>
                {skillTitle} / {currentPart.label} / Practice · Practice 01
              </span>
            </div>

            <h1>Practice 01</h1>

            <SkillActivitySwitch
              key={`${quickPracticeItem.id}-practice`}
              skill={area}
              item={quickPracticeItem}
              mode="practice"
              store={store}
            />

            <div className="ivg-detail-nav">
              <a
                className="ivg-secondary"
                href={buildIeltsSkillHref(area, 'practice', { track, part: currentPart.num })}
              >
                ← Question bank
              </a>
              <a
                className="ivg-secondary"
                href={buildIeltsSkillHref(area, 'study', { track, part: currentPart.num })}
              >
                Return to Study
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
