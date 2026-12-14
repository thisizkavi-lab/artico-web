import { useId, useLayoutEffect, useRef, useState } from 'react'
import { formatLessonId, resolveLocalized, socialUnits, unitIcon } from './catalog'
import { navigationLabel, unitLabels } from './navigationLabels'
import CurriculumIcon from '../CurriculumIcon'
import Glyph from '../Glyph'

const unitLabelsByLanguage = { en: 'Unit', ja: 'ユニット', ko: '단원', zh: '单元', ne: 'एकाइ' }
const range = item => formatLessonId(item.lessonStart) + '–' + formatLessonId(item.lessonEnd)

function UnitPicker({ unit, compact, lang, onSelect }) {
  const label = unitLabelsByLanguage[lang] ?? 'Unit'
  const title = item => resolveLocalized(item.localizedTitle, lang) || item.title
  const [active, setActive] = useState(-1)
  const opened = active >= 0
  const picker = useRef(null)
  const trigger = useRef(null)
  const list = useRef(null)
  const id = useId()
  const index = socialUnits.indexOf(unit)

  useLayoutEffect(() => {
    if (!opened) return
    const position = () => {
      const bounds = trigger.current.getBoundingClientRect()
      const bottom = Math.min(window.innerHeight, picker.current.closest('main')?.getBoundingClientRect().bottom ?? innerHeight)
      const above = bounds.top - 72
      const below = bottom - bounds.bottom - 14
      const up = below < 338 && above > below
      list.current.dataset.side = up ? 'above' : 'below'
      list.current.style.maxHeight = Math.max(114, up ? above : below) + 'px'
    }
    position()
    const closeOutside = event => {
      if (!picker.current?.contains(event.target)) setActive(-1)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('scroll', position, true)
    window.addEventListener('resize', position)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('scroll', position, true)
      window.removeEventListener('resize', position)
    }
  }, [opened])

  useLayoutEffect(() => {
    if (!opened) return
    const option = list.current.children[active]
    option.focus({ preventScroll: true })
    const panel = list.current
    if (option.offsetTop < panel.scrollTop) panel.scrollTop = option.offsetTop
    const bottom = option.offsetTop + option.offsetHeight
    if (bottom > panel.scrollTop + panel.clientHeight) panel.scrollTop = bottom - panel.clientHeight
  }, [active, opened])

  function close() {
    setActive(-1)
    trigger.current.focus({ preventScroll: true })
  }
  function choose(item) {
    close()
    onSelect(item.roman)
    const main = picker.current.closest('main')
    if (main && main.scrollTop > 0) {
      const marker = picker.current.parentElement
      const offset = marker.getBoundingClientRect().top - main.getBoundingClientRect().top
      if (offset <= 1) {
        // Use the non-sticky section to recover its natural offset even at lesson 41.
        main.scrollTop += marker.parentElement.getBoundingClientRect().top - main.getBoundingClientRect().top
      }
    }
  }
  function keys(event) {
    const last = socialUnits.length - 1
    if (event.key === 'Escape' && opened) close()
    else if (event.key === 'Home') setActive(0)
    else if (event.key === 'End') setActive(last)
    else if (event.key === 'ArrowDown') setActive(opened ? Math.min(active + 1, last) : index)
    else if (event.key === 'ArrowUp') setActive(opened ? Math.max(active - 1, 0) : index)
    else return
    event.preventDefault()
  }

  return (
    <div className="rl-picker" ref={picker} onKeyDown={keys}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(-1) }}>
      <button ref={trigger} type="button" className="rl-unit-trigger" aria-haspopup="listbox"
        aria-controls={opened ? id : undefined} aria-expanded={opened}
        onClick={() => opened ? close() : setActive(index)}>
        <span>{label} {unit.roman}</span>
        <strong>{compact ? navigationLabel(unitLabels[unit.roman], lang, title(unit)) : title(unit)}</strong>
        <Glyph name="chevron" size={20} />
      </button>
      {opened && <div ref={list} className="rl-unit-list" role="listbox" aria-label={label} id={id}>
        {socialUnits.map((item, i) => (
          <button key={item.roman} role="option" type="button" tabIndex={i === active ? 0 : -1}
            aria-selected={item === unit} onClick={() => choose(item)}>
            <span className="rl-unit-art"><CurriculumIcon name={unitIcon(item.roman)} size={21} /></span>
            <span><small>{label} {item.roman}</small><strong>{title(item)}</strong></span>
            <span className="rl-unit-range">{range(item)}</span>
            {item === unit && <Glyph name="check" size={19} />}
          </button>
        ))}
      </div>}
    </div>
  )
}

export default function SocialMap({ compact, socialLang, selectedUnit, onUnitChange, lessonRows }) {
  const unit = socialUnits.find(item => item.roman === selectedUnit) ?? socialUnits[0]
  return (
    <section aria-label={resolveLocalized(unit.localizedTitle, socialLang) || unit.title}>
      <div className="rl-unit-bar">
        <UnitPicker unit={unit} compact={compact} lang={socialLang} onSelect={onUnitChange} />
        <span className="rl-unit-range">{range(unit)}</span>
      </div>
      <div id="rl-chapters">{lessonRows(unit.subunits.flatMap(group => group.lessons))}</div>
    </section>
  )
}
