/**
 * Pure-white IELTS Course Entrance (Home).
 * Keeps track selection (Academic / General Training) in one clear place at entry,
 * followed by Everything about IELTS, the 4 pastel skill tiles, and Mock tests.
 */
import React from 'react'
import { useLanguage } from '../../Language'
import { IELTS_UI, normalizeIeltsLang } from '../i18n/ui'
import { REF_ART_SVG } from './refArtSvg.js'
import { REF_SKILL_CATALOG } from './data/refGuideData.js'
import {
  refMocksHubHref,
  refOverviewHref,
  refSkillHref,
} from './refRoutes.js'
import {
  IconArrowRight,
  IconBookOpen,
  IconClipboardCheck,
  IconCompass,
  IconNotebook,
} from './RefIcons.jsx'
import { RefTrackSwitch } from './RefSkillGuide.jsx'

export function RefHomeView({ track, mode = 'study', onChangeTrack }) {
  const isGt = track === 'gt'
  const { activeLanguage } = useLanguage()
  const lang = normalizeIeltsLang(activeLanguage)
  const ui = IELTS_UI[lang]
  const showSupport = lang !== 'en'
  const foundationSupport = {
    ja: { g: '文法', v: '語彙' },
    ne: { g: 'व्याकरण', v: 'शब्दभण्डार' },
    zh: { g: '语法', v: '词汇' },
    ko: { g: '문법', v: '어휘' },
  }[lang] || null

  return (
    <div className="home-page">
      <div className="page-title">
        <h1 aria-label={isGt ? 'IELTS General Training' : 'IELTS Academic'}>IELTS</h1>
        <RefTrackSwitch isGt={isGt} onChange={(gt) => onChangeTrack(gt ? 'gt' : 'academic')} />
      </div>

      <a className="ie2-hub-card home-row" href={refOverviewHref(1, track)}>
        <IconCompass size={25} />
        <div className="ie2-bilingual-copy">
          <strong lang="en">Everything about IELTS</strong>
          {showSupport && <span className="ie2-support-sub" lang={lang}>{ui.everythingAboutIelts}</span>}
        </div>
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
              <h2 lang="en">{info.name}</h2>
              {showSupport && ui.skills[skillId] && ui.skills[skillId] !== info.name && (
                <span className="ie2-tile-support" lang={lang}>{ui.skills[skillId]}</span>
              )}
              <IconArrowRight size={23} />
            </div>
            <img alt="" src={REF_ART_SVG[info.imageKey]} />
          </a>
        ))}
      </div>

      <a className="ie2-hub-card home-row" href={refMocksHubHref(track)}>
        <IconClipboardCheck size={25} />
        <div className="ie2-bilingual-copy">
          <strong lang="en">Mock tests</strong>
          {showSupport && <span className="ie2-support-sub" lang={lang}>{ui.mockTests}</span>}
        </div>
        <span lang="en">Guided &amp; simulated</span>
        <IconArrowRight size={20} />
      </a>

      <div className="ie2-foundation-grid" aria-label="Grammar and vocabulary foundations">
        <a className="ie2-hub-card home-row ie2-foundation-card" href="#/grammar?from=ielts">
          <IconNotebook size={22} />
          <div className="ie2-foundation-copy">
            <strong lang="en">Grammar</strong>
            <span>{foundationSupport ? `${foundationSupport.g} · Essential Grammar · IELTS focus` : 'Essential Grammar · IELTS focus'}</span>
          </div>
          <IconArrowRight size={19} />
        </a>

        <a className="ie2-hub-card home-row ie2-foundation-card" href="#/lesson/146/study?from=ielts">
          <IconBookOpen size={22} />
          <div className="ie2-foundation-copy">
            <strong lang="en">Vocabulary</strong>
            <span>{foundationSupport ? `${foundationSupport.v} · Core + Academic` : 'Core + Academic'}</span>
          </div>
          <IconArrowRight size={19} />
        </a>
      </div>
    </div>
  )
}
