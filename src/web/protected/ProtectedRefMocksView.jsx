/**
 * Protected build replacement for src/web/ielts/ref/RefMocksView.jsx.
 * Preserves the exact origin/main RefMocksHub UI (Guided test + 25 Simulated Tests catalog)
 * while excluding RefSimulatedTest, SpeakingStudio3D, Three.js, and all exam banks from public dist/.
 */
import React, { useMemo } from 'react'
import { getUnifiedMockTests } from '../ielts/ref/data/refUnifiedBank.js'
import { refGuidedHref, refSimulationHref } from '../ielts/ref/refRoutes.js'
import { IconChevronRight } from '../ielts/ref/RefIcons.jsx'

export function RefMocksHub({ track }) {
  const isGt = track === 'gt'
  const tests = useMemo(() => getUnifiedMockTests(isGt), [isGt])

  return (
    <section className="index-page mocks" aria-label="CD-IELTS Mock Tests">
      <h1>Mock tests</h1>
      <p>{isGt ? 'General Training' : 'Academic'} · All four skills</p>

      <div className="part-list">
        <a href={refGuidedHref(track)}>
          <div>
            <strong>Guided test</strong>
            <p>
              Work through a complete four-skill exam at your own pace with live pauses, hints and
              annotated evidence.
            </p>
          </div>
          <small>Full exam · Guided</small>
          <IconChevronRight size={20} />
        </a>

        {tests.map((test) => {
          const href =
            test.number === 1
              ? refSimulationHref(track)
              : `#/application/tests/ielts/simulation/practice?set=${test.id}${isGt ? '&track=gt' : ''}`
          return (
            <a key={test.id} href={href}>
              <div>
                <strong>{test.title}</strong>
                <p>{test.subtitle}</p>
              </div>
              <small>{test.durationLabel}</small>
              <IconChevronRight size={20} />
            </a>
          )
        })}
      </div>
    </section>
  )
}

export function RefSimulatedTest() {
  return null
}

export default RefMocksHub
