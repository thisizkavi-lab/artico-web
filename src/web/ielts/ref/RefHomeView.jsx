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
  const foundationCopy = {
    en: { aria: 'Grammar and vocabulary foundations', gTitle: 'Grammar', gSub: 'Essential + IELTS', vTitle: 'Vocabulary', vSub: 'Core + Academic' },
    ja: { aria: '文法と語彙', gTitle: '文法', gSub: '基礎文法 + IELTS文法', vTitle: '語彙', vSub: '基本語彙 + アカデミック語彙' },
    ne: { aria: 'व्याकरण र शब्दभण्डार', gTitle: 'व्याकरण', gSub: 'आधारभूत + IELTS', vTitle: 'शब्दभण्डार', vSub: 'मूल + शैक्षिक' },
    zh: { aria: '语法与词汇基础', gTitle: '语法', gSub: '核心语法 + IELTS语法', vTitle: '词汇', vSub: '核心词汇 + 学术词汇' },
    ko: { aria: '문법과 어휘 기초', gTitle: '문법', gSub: '핵심 문법 + IELTS 문법', vTitle: '어휘', vSub: '기초 어휘 + 아카데믹 어휘' },
  }[lang]

  return (
    <div className="home-page">
      <div className="page-title">
        <h1 aria-label={isGt ? 'IELTS General Training' : 'IELTS Academic'}>IELTS</h1>
        <RefTrackSwitch isGt={isGt} onChange={(gt) => onChangeTrack(gt ? 'gt' : 'academic')} />
      </div>

      <a className="ie2-hub-card home-row" href={refOverviewHref(1, track)}>
        <IconCompass size={25} />
        <strong>{ui.everythingAboutIelts}</strong>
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
              <h2>{ui.skills[skillId] || info.name}</h2>
              <IconArrowRight size={23} />
            </div>
            <img alt="" src={REF_ART_SVG[info.imageKey]} />
          </a>
        ))}
      </div>

      <a className="ie2-hub-card home-row" href={refMocksHubHref(track)}>
        <IconClipboardCheck size={25} />
        <strong>{ui.mockTests}</strong>
        <span>{ui.guidedAndSimulated}</span>
        <IconArrowRight size={20} />
      </a>

      <div className="ie2-foundation-grid" aria-label={foundationCopy.aria}>
        <a className="ie2-hub-card home-row ie2-foundation-card" href="#/grammar?from=ielts">
          <IconNotebook size={22} />
          <div className="ie2-foundation-copy">
            <strong>{foundationCopy.gTitle}</strong>
            <span>{foundationCopy.gSub}</span>
          </div>
          <IconArrowRight size={19} />
        </a>

        <a className="ie2-hub-card home-row ie2-foundation-card" href="#/lesson/146/study?from=ielts">
          <IconBookOpen size={22} />
          <div className="ie2-foundation-copy">
            <strong>{foundationCopy.vTitle}</strong>
            <span>{foundationCopy.vSub}</span>
          </div>
          <IconArrowRight size={19} />
        </a>
      </div>

      {lang !== 'en' && (
        <aside className="iec-study-callout" aria-label={ui.l1CoachTitle}>
          <h3>{ui.l1CoachTitle}</h3>
          <p>{ui.l1CoachNote}</p>
        </aside>
      )}
    </div>
  )
}
