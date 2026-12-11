import IeltsHomeDirectory from '../IeltsHomeDirectory'
/**
 * Artico IELTS Study View Component (`artico-ielts-study-v1`)
 * Renders:
 * - Screen A: IELTS Study Manual Landing (#/application/tests/ielts/home/study)
 * - Screen B: Two-Column Skill Study Reader (#/application/tests/ielts/<area>/study?unit=<unitId>)
 *   - >= 960px: Sticky 250px unit rail with search & Part groupings alongside <article className="ies-article">
 *   - < 960px: Collapsible <details className="ies-contents"> drawer above <article className="ies-article">
 */

import React, { useState, useEffect } from 'react'
import CurriculumIcon from '../CurriculumIcon'
import {
  MODULE_METADATA,
  STUDY_UNIT_BY_ID,
  getUnitsForArea,
  getNextUnit,
  getPrevUnit,
} from './units'
import { StudyBlock } from './IeltsStudyBlocks'
import { ieltsStudyPath, ieltsPath } from '../ieltsNavigation'
import './ielts-study.css'

const partLabel = (title) => title.replace(/^Part [\d.]+ · /, '').replace('[GT] ', '')

export function StudyHome() {
  return <IeltsHomeDirectory mode="study" />
}

export function StudyReader({ area, unitId, store, toolbar }) {
  const modMeta = MODULE_METADATA.find((m) => m.id === area) || MODULE_METADATA[0]
  const areaUnits = getUnitsForArea(area)
  const requestedUnit = unitId && STUDY_UNIT_BY_ID[unitId]
  const currentUnit = (requestedUnit?.area === area ? requestedUnit : null) || areaUnits[0] || null

  const [filterQuery, setFilterQuery] = useState('')
  const [contentsOpen, setContentsOpen] = useState(false)
  const [checkedSelfChecks, setCheckedSelfChecks] = useState({})

  useEffect(() => {
    setFilterQuery('')
    setContentsOpen(false)
  }, [currentUnit?.id])

  const toggleSelfCheck = (itemKey) => {
    setCheckedSelfChecks((prev) => ({
      ...prev,
      [itemKey]: !prev[itemKey],
    }))
  }

  // Persist last-read unit in store notes
  useEffect(() => {
    if (currentUnit && store?.change) {
      store.change((prev) => ({
        ...prev,
        notes: {
          ...prev.notes,
          'study-last-unit': currentUnit.id,
        },
      }))
    }
  }, [currentUnit?.id, store?.change])

  const filteredUnits = filterQuery.trim()
    ? areaUnits.filter((u) => u.title.toLowerCase().includes(filterQuery.toLowerCase()))
    : areaUnits

  const prevUnit = currentUnit ? getPrevUnit(currentUnit.id) : null
  const nextUnit = currentUnit ? getNextUnit(currentUnit.id) : null
  const unitIndex = currentUnit ? areaUnits.findIndex((u) => u.id === currentUnit.id) : -1
  const isLastInModule = unitIndex >= 0 && unitIndex === areaUnits.length - 1
  const isRead = currentUnit ? Boolean(store?.state?.notes?.[`study-read-${currentUnit.id}`]) : false

  const renderTocParts = () =>
    modMeta.parts.map((part) => {
      const partUnits = filteredUnits.filter((u) => u.partId === part.id)
      if (partUnits.length === 0 && filterQuery.trim()) return null

      return (
        <div key={part.id} className={`ies-toc-part ${part.isGt ? 'ies-toc-part-gt' : ''}`}>
          <div className="ies-toc-part-title">
            {part.isGt && <span className="ies-badge ies-badge-gt">GT</span>}
            <span>{partLabel(part.title)}</span>
          </div>
          <ul className="ies-toc-list">
            {partUnits.map((u) => {
              const isActive = currentUnit && currentUnit.id === u.id
              const unitRead = Boolean(store?.state?.notes?.[`study-read-${u.id}`])

              return (
                <li key={u.id} className={`ies-toc-item ${isActive ? 'ies-active' : ''}`}>
                  <a
                    href={`#${ieltsStudyPath(area, u.id)}`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{u.title}</span>
                    {unitRead && (
                      <span className="ies-toc-read-mark" title="Marked read" aria-label="Marked read">
                        ✓
                      </span>
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )
    })

  return (
    <div className="ies-reader">
      <header className="ie-module-bar">
        <div className="ie-module-bar-left">
          <span className="ie-module-icon" aria-hidden="true">
            <CurriculumIcon name={modMeta.icon} size={20} />
          </span>
          <div className="ie-module-titles">
            <strong className="ie-module-title">{modMeta.title}</strong>
            {currentUnit && (
              <span className="ie-module-meta">
                Unit {unitIndex + 1} of {areaUnits.length} · {currentUnit.minutes} min
              </span>
            )}
          </div>
        </div>
        {toolbar}
      </header>

      <details
        className="ies-contents"
        open={contentsOpen}
        onToggle={(event) => setContentsOpen(event.currentTarget.open)}
      >
        <summary>
          <span>Units in {modMeta.title === 'Everything about IELTS' ? 'this section' : modMeta.title}</span>
          <span>{unitIndex + 1} / {areaUnits.length}</span>
        </summary>
        <nav aria-label={`${modMeta.title} study units`}>
          <label className="ies-filter-label">
            Filter units
            <input
              type="search"
              className="ies-toc-filter"
              placeholder="Search unit titles…"
              value={filterQuery}
              onChange={(event) => setFilterQuery(event.target.value)}
            />
          </label>
          {filteredUnits.length ? (
            <div className="ies-contents-parts">{renderTocParts()}</div>
          ) : (
            <p className="ies-empty-filter" role="status">
              No units match “{filterQuery}”.
            </p>
          )}
        </nav>
      </details>

      <div className="ies-reader-grid">
        <aside className="ies-rail" aria-label={`${modMeta.title} study units`}>
          <div className="ies-rail-search">
            <input
              type="search"
              className="ies-toc-filter"
              placeholder="Filter units…"
              aria-label={`Filter ${modMeta.title} units`}
              value={filterQuery}
              onChange={(event) => setFilterQuery(event.target.value)}
            />
          </div>
          {filteredUnits.length ? (
            renderTocParts()
          ) : (
            <p className="ies-empty-filter" role="status">
              No units match “{filterQuery}”.
            </p>
          )}
        </aside>

        <div className="ies-main-content">
          {currentUnit ? (
            <article className="ies-article" aria-labelledby={`ies-unit-h2-${currentUnit.id}`}>
              <header className="ies-unit-header">
                <div className="ies-unit-kicker">
                  <span>{partLabel(currentUnit.partTitle)}</span>
                  {currentUnit.track !== 'shared' && (
                    <>
                      <span>·</span>
                      <span
                        className={`ies-badge ${
                          currentUnit.track === 'gt' ? 'ies-badge-gt' : 'ies-badge-academic'
                        }`}
                      >
                        {currentUnit.track === 'gt' ? 'General Training' : 'Academic'}
                      </span>
                    </>
                  )}
                </div>

                <h1 id={`ies-unit-h2-${currentUnit.id}`} className="ies-unit-title">
                  {currentUnit.title}
                </h1>

                {currentUnit.track === 'gt' && (
                  <div className="ies-gt-banner" role="region" aria-label="General Training track distinction">
                    <strong>General Training Track.</strong> This unit covers General Training tasks.{' '}
                    {area === 'writing' && (
                      <a href={`#${ieltsStudyPath('writing', 'w-a1-reporting-principle-and-jobs')}`}>
                        Preparing for IELTS Academic? Go to Academic Task 1: Reporting Visuals →
                      </a>
                    )}
                    {area === 'reading' && (
                      <a href={`#${ieltsStudyPath('reading', 'r-task-and-five-operations')}`}>
                        Preparing for IELTS Academic? Go to Academic Reading Operations →
                      </a>
                    )}
                  </div>
                )}
              </header>

              <div className="ies-unit-blocks">
                {currentUnit.blocks.map((block, idx) => (
                  <StudyBlock
                    key={`${currentUnit.id}-${idx}`}
                    block={block}
                    store={store}
                    unitId={currentUnit.id}
                    blockIdx={idx}
                    checkedItems={checkedSelfChecks}
                    onToggleItem={toggleSelfCheck}
                  />
                ))}
              </div>

              <footer className="ies-unit-footer">
                <label className="ies-unit-read-toggle">
                  <input
                    type="checkbox"
                    checked={isRead}
                    onChange={(e) => {
                      const checked = e.target.checked
                      store?.change?.((prev) => ({
                        ...prev,
                        notes: {
                          ...prev.notes,
                          [`study-read-${currentUnit.id}`]: checked ? 'true' : '',
                        },
                      }))
                    }}
                  />
                  <span>Mark unit as read</span>
                </label>

                <div className="ies-nav-cards">
                  {prevUnit ? (
                    <a className="ies-nav-card ies-nav-card-prev" href={`#${ieltsStudyPath(prevUnit.area, prevUnit.id)}`}>
                      <span className="ies-nav-card-label">← Previous unit</span>
                      <span className="ies-nav-card-title">{prevUnit.title}</span>
                    </a>
                  ) : (
                    <div />
                  )}

                  {nextUnit ? (
                    <a className="ies-nav-card ies-nav-card-next" href={`#${ieltsStudyPath(nextUnit.area, nextUnit.id)}`}>
                      <span className="ies-nav-card-label">
                        {nextUnit.area !== area ? 'Next section →' : 'Next unit →'}
                      </span>
                      <span className="ies-nav-card-title">{nextUnit.title}</span>
                    </a>
                  ) : (
                    <a className="ies-nav-card ies-nav-card-next" href={`#${ieltsPath(area, 'practice')}`}>
                      <span className="ies-nav-card-label">Practice →</span>
                      <span className="ies-nav-card-title">Practise {modMeta.title}</span>
                    </a>
                  )}
                </div>

                {isLastInModule && area !== 'overview' && nextUnit && (
                  <div className="ies-module-practice-bridge">
                    <span>Ready to apply {modMeta.title} under timed conditions?</span>
                    <a href={`#${ieltsPath(area, 'practice')}`}>Open {modMeta.title} practice →</a>
                  </div>
                )}
              </footer>
            </article>
          ) : (
            <article className="ies-article">
              <header className="ies-unit-header">
                <h1 className="ies-unit-title">{modMeta.title} Study Units</h1>
                <p className="ies-lead-summary">{modMeta.scope}</p>
              </header>
              <div className="ies-prose">
                <p>
                  This module contains {modMeta.parts.reduce((sum, p) => sum + p.count, 0)} units structured across{' '}
                  {modMeta.parts.length} parts. Select a unit from the list to begin reading.
                </p>
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  )
}

export default function IeltsStudyView({ route, store, toolbar }) {
  if (route.area === 'home') {
    return <StudyHome store={store} toolbar={toolbar} />
  }

  return <StudyReader area={route.area} unitId={route.unit} store={store} toolbar={toolbar} />
}
