/**
 * Pure-white IELTS Course Entrance (Home).
 * Keeps track selection (Academic / General Training) in one clear place at entry,
 * followed by Everything about IELTS, the 4 pastel skill tiles, and Mock tests.
 */
import React from 'react'
import { REF_ART_SVG } from './refArtSvg.js'
import { REF_SKILL_CATALOG } from './data/refGuideData.js'
import {
  refMocksHubHref,
  refOverviewHref,
  refSkillHref,
} from './refRoutes.js'
import {
  IconArrowRight,
  IconClipboardCheck,
  IconCompass,
} from './RefIcons.jsx'
import { RefTrackSwitch } from './RefSkillGuide.jsx'

export function RefHomeView({ track, mode = 'study', onChangeTrack }) {
  const isGt = track === 'gt'

  return (
    <div className="home-page">
      <div className="page-title">
        <h1 aria-label={isGt ? 'IELTS General Training' : 'IELTS Academic'}>IELTS</h1>
        <RefTrackSwitch isGt={isGt} onChange={(gt) => onChangeTrack(gt ? 'gt' : 'academic')} />
      </div>

      <a className="ie2-hub-card home-row" href={refOverviewHref(1, track)}>
        <IconCompass size={25} />
        <strong>Everything about IELTS</strong>
        <IconArrowRight size={20} />
      </a>

      <div className="skill-grid">
        {Object.entries(REF_SKILL_CATALOG).map(([skillId, info]) => (
          <a
            key={skillId}
            className={`ie2-hub-card tile ${skillId}`}
            href={refSkillHref(skillId, mode, { track })}
          >
            <div>
              <h2>{info.name}</h2>
              <IconArrowRight size={23} />
            </div>
            <img alt="" src={REF_ART_SVG[info.imageKey]} />
          </a>
        ))}
      </div>

      <a className="ie2-hub-card home-row" href={refMocksHubHref(track)}>
        <IconClipboardCheck size={25} />
        <strong>Mock tests</strong>
        <span>Guided &amp; simulated</span>
        <IconArrowRight size={20} />
      </a>
    </div>
  )
}
