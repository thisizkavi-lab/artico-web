import { useId, useLayoutEffect, useRef, useState } from 'react'
import { formatLessonId, socialUnits } from './catalog'
import { socialPartLabel, socialPartsName, socialUnitTitle } from './navigationLabels'
import PartArtwork from './PartArtwork'
import Glyph from '../Glyph'

const range = item => formatLessonId(item.lessonStart) + '–' + formatLessonId(item.lessonEnd)

function revealOption(panel, option) {
  if (!option || !panel.contains(option)) return
  if (option.offsetTop < panel.scrollTop) panel.scrollTop = option.offsetTop
  const bottom = option.offsetTop + option.offsetHeight
  if (bottom > panel.scrollTop + panel.clientHeight) panel.scrollTop = bottom - panel.clientHeight
}

function UnitPicker({ unit, lang, onSelect }) {
  const label = socialPartsName[lang] ?? socialPartsName.en
  const title = item => socialUnitTitle(item.roman, lang)
  const [active, setActive] = useState(-1)
  const opened = active >= 0
  const picker = useRef(null)
  const trigger = useRef(null)
  const list = useRef(null)
  const id = useId()
  const index = socialUnits.indexOf(unit)

  useLayoutEffect(() => {
    if (!opened) return
    const viewport = picker.current.closest('main')
    const visualViewport = window.visualViewport
    const position = () => {
      const panel = list.current
      const bar = picker.current?.parentElement?.getBoundingClientRect()
      if (!panel || !bar) return
      const frame = viewport?.getBoundingClientRect()
      const visibleTop = visualViewport?.offsetTop ?? 0
      const visibleBottom = visibleTop + (visualViewport?.height ?? window.innerHeight)
      const above = bar.top - Math.max(visibleTop, frame?.top ?? 0) - 6
      const below = Math.min(visibleBottom, frame?.bottom ?? visibleBottom) - bar.bottom - 6
      const up = below < 334 && above > below
      const side = up ? 'above' : 'below'
      const maxHeight = Math.max(44, Math.floor(up ? above : below)) + 'px'
      if (panel.dataset.side === side && panel.style.maxHeight === maxHeight) return
      panel.dataset.side = side
      panel.style.maxHeight = maxHeight
      revealOption(panel, document.activeElement)
    }
    position()
    const closeOutside = event => {
      if (!picker.current?.contains(event.target)) setActive(-1)
    }
    // The app's scrollable frame can change height after a phone resize or
    // before the bottom navigation finishes laying out.
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(position) : null
    if (viewport) observer?.observe(viewport)
    observer?.observe(picker.current.parentElement)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('scroll', position, true)
    window.addEventListener('resize', position)
    visualViewport?.addEventListener('resize', position)
    return () => {
      observer?.disconnect()
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('scroll', position, true)
      window.removeEventListener('resize', position)
      visualViewport?.removeEventListener('resize', position)
    }
  }, [opened])

  useLayoutEffect(() => {
    if (!opened) return
    const panel = list.current
    const option = panel.children[active]
    option.focus({ preventScroll: true })
    revealOption(panel, option)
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
        <PartArtwork part={unit.roman} />
        <span className="rl-part-caption">
          <span className="rl-part-badge">{socialPartLabel(unit.roman, lang)}</span>
          <strong>{title(unit)}</strong>
        </span>
        <Glyph name="chevron" size={20} />
      </button>
      {opened && <div ref={list} className="rl-unit-list" role="listbox" aria-label={label} id={id}>
        {socialUnits.map((item, i) => (
          <button key={item.roman} role="option" type="button" tabIndex={i === active ? 0 : -1}
            aria-selected={item === unit} onClick={() => choose(item)}>
            <PartArtwork part={item.roman} />
            <span className="rl-option-caption"><small>{socialPartLabel(item.roman, lang)}</small><strong>{title(item)}</strong></span>
            <span className="rl-unit-range">{range(item)}</span>
            {item === unit && <Glyph name="check" size={19} />}
          </button>
        ))}
      </div>}
    </div>
  )
}

export default function SocialMap({ socialLang, selectedUnit, onUnitChange, lessonRows }) {
  const unit = socialUnits.find(item => item.roman === selectedUnit) ?? socialUnits[0]
  return (
    <section aria-label={socialUnitTitle(unit.roman, socialLang)}>
      <div className="rl-unit-bar">
        <UnitPicker unit={unit} lang={socialLang} onSelect={onUnitChange} />
        <span className="rl-unit-range">{range(unit)}</span>
      </div>
      <div id="rl-chapters">{lessonRows(unit.subunits.flatMap(group => group.lessons))}</div>
    </section>
  )
}
