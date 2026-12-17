import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Glyph from './Glyph'
import { vocabularyDropdownPosition } from './vocabularyDropdownPosition'
import './vocabulary-group-chooser.css'

const fold = text => String(text ?? '').normalize('NFKD').toLocaleLowerCase().replace(/\p{Diacritic}/gu, '')
const keyTargets = 'a[href],button,input,select,textarea,[tabindex]'

export default function VocabularyGroupChooser({
  groups, value, onChange, fmt, label, searchLabel, noResults, dismissLabel,
  className = '', triggerClassName = '', preferWidth = 320, icon, searchable = true, placeholder,
}) {
  const id = useId()
  const root = useRef(null), trigger = useRef(null), panel = useRef(null), input = useRef(null)
  const dismiss = useRef(null), list = useRef(null), toolbar = useRef(null), empty = useRef(null)
  const rowRefs = useRef(new Map())
  const initialFocus = useRef('option')
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(value)
  const [position, setPosition] = useState(null)
  const visible = Boolean(position)
  const world = root.current?.closest('.aw-app')
  const selected = groups.find(group => group.id === value) || groups[0]
  const triggerTitle = !selected?.id && placeholder ? placeholder : selected?.title
  const search = fold(query.trim())
  const filtered = useMemo(() => groups.filter(group => !search
    || fold([group.title, group.original, group.groupLabel].filter(Boolean).join(' ')).includes(search)),[groups,search])
  const results = filtered.reduce((rows, option) => {
    const last = rows[rows.length-1]
    if (last && last.label === option.groupLabel) last.items.push(option)
    else rows.push({label:option.groupLabel, items:[option]})
    return rows
  },[])
  const activeId = filtered.some(option => option.id===active) ? active : filtered[0]?.id

  function close(restore = false) {
    setOpen(false)
    if (restore) trigger.current?.focus({ preventScroll: true })
  }
  function openChooser(focus = 'option') {
    initialFocus.current = focus
    setQuery('')
    setActive(value)
    setPosition(null)
    setOpen(true)
  }
  function choose(option) {
    onChange(option.id)
    close(true)
  }
  function focusOption(key) {
    const row = rowRefs.current.get(key)
    const viewport = list.current
    if (!row || !viewport) return
    row.focus({ preventScroll: true })
    const bounds = viewport.getBoundingClientRect(), target = row.getBoundingClientRect()
    if (target.top < bounds.top + 2) viewport.scrollTop -= bounds.top + 2 - target.top
    if (target.bottom > bounds.bottom - 2) viewport.scrollTop += target.bottom - (bounds.bottom - 2)
  }
  function move(index) {
    if (!filtered.length) return
    const option = filtered[(index+filtered.length)%filtered.length]
    setActive(option.id)
    focusOption(option.id)
  }
  function tabBeyond(delta) {
    const elements = [...(world?.querySelectorAll(keyTargets) || [])].filter(el => el.tabIndex>=0
      && !el.disabled && !panel.current?.contains(el) && el.getClientRects().length
      && getComputedStyle(el).visibility!=='hidden' && !el.closest('[inert]'))
    const next = elements[elements.indexOf(trigger.current)+delta]
    close(!next)
    if (next) requestAnimationFrame(()=>next.focus({preventScroll:true}))
  }
  function keys(event) {
    if (event.nativeEvent.isComposing || event.keyCode===229 || event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      close(true)
      return
    }
    const index = filtered.findIndex(option => option.id === activeId)
    const isSearch = event.target === input.current
    if(event.key==='Tab'){
      const chain=[...(searchable ? [input.current] : []), rowRefs.current.get(activeId), dismiss.current].filter(Boolean)
      const next=chain.indexOf(event.target)+(event.shiftKey?-1:1)
      if(next>=0 && next<chain.length) chain[next].focus({preventScroll:true})
      else tabBeyond(event.shiftKey?-1:1)
      event.preventDefault()
      return
    }
    let next
    if (event.key === 'ArrowDown') next = isSearch ? Math.max(0,index) : index+1
    if (event.key === 'ArrowUp') next = isSearch ? filtered.length-1 : index-1
    if (!isSearch && event.key === 'Home') next=0
    if (!isSearch && event.key === 'End') next=filtered.length-1
    if (next!==undefined) {
      event.preventDefault()
      move(next)
    } else if (isSearch && event.key==='Enter' && filtered.length) {
      event.preventDefault()
      choose(filtered[Math.max(index,0)])
    } else if (searchable && !isSearch && event.key.length===1 && /[^\s]/u.test(event.key)) {
      event.preventDefault()
      setQuery(event.key)
      input.current?.focus({preventScroll:true})
    }
  }

  useLayoutEffect(() => {
    if (!open) return
    let frame=0
    function layout() {
      const anchor=trigger.current?.getBoundingClientRect()
      if (!anchor || !world) return
      const vp=window.visualViewport
      const viewport={
        left:vp?.offsetLeft || 0,
        top:vp?.offsetTop || 0,
        right:(vp?.offsetLeft || 0)+(vp?.width || window.innerWidth),
        bottom:(vp?.offsetTop || 0)+(vp?.height || window.innerHeight),
      }
      // Use the actual bars, including device safe-area padding. A software
      // keyboard can cover the bottom bar, in which case the viewport wins.
      const start=world.querySelector('.aw-topbar')?.getBoundingClientRect()
      const end=world.querySelector('.aw-mobile-nav')?.getBoundingClientRect()
      if(start?.height && start.top<viewport.bottom) viewport.top=Math.max(viewport.top,start.bottom)
      if(end?.height && end.top>viewport.top) viewport.bottom=Math.min(viewport.bottom,end.top)
      const chrome=(toolbar.current?.offsetHeight || 0)+14
      const natural=chrome+(list.current?.scrollHeight || 0)+(empty.current?.offsetHeight || 0)+6
      setPosition(old=>{
        const next=vocabularyDropdownPosition(anchor,viewport,natural,preferWidth,old?.side)
        return old && Object.keys(next).every(key=>next[key]===old[key]) ? old : next
      })
    }
    const schedule=()=>{
      if(!frame) frame=requestAnimationFrame(()=>{frame=0;layout()})
    }
    layout()
    const observer=typeof ResizeObserver==='function' ? new ResizeObserver(schedule) : null
    if(trigger.current) observer?.observe(trigger.current)
    if(list.current) observer?.observe(list.current)
    window.addEventListener('resize',schedule)
    window.visualViewport?.addEventListener('resize',schedule)
    window.visualViewport?.addEventListener('scroll',schedule)
    window.addEventListener('scroll',schedule,true)
    return ()=>{
      cancelAnimationFrame(frame)
      observer?.disconnect()
      window.removeEventListener('resize',schedule)
      window.visualViewport?.removeEventListener('resize',schedule)
      window.visualViewport?.removeEventListener('scroll',schedule)
      window.removeEventListener('scroll',schedule,true)
    }
  },[open,world,search,filtered.length,preferWidth])

  useLayoutEffect(() => {
    if (!open || !visible) return
    if(initialFocus.current==='search' && input.current) input.current.focus({preventScroll:true})
    else focusOption(initialFocus.current==='last' ? filtered.at(-1)?.id : activeId)
    // Opening takes focus once; after that search and arrows own focus.
  },[open,visible])

  useEffect(() => {
    if (!open) return
    function outside(event) {
      if (!root.current?.contains(event.target) && !panel.current?.contains(event.target)) close()
    }
    window.document.addEventListener('pointerdown',outside)
    window.document.addEventListener('focusin',outside)
    return ()=>{
      window.document.removeEventListener('pointerdown',outside)
      window.document.removeEventListener('focusin',outside)
    }
  },[open])

  function optionRows(options){
    return options.map(option=>(
      <button type="button" role="option" tabIndex={activeId===option.id ? 0 : -1} key={option.id}
        ref={node=>{if(node) rowRefs.current.set(option.id,node); else rowRefs.current.delete(option.id)}}
        data-option-id={option.id} aria-selected={option.id===value}
        onFocus={()=>setActive(option.id)} onClick={()=>choose(option)}>
        <span className="vpr-group-check">{option.id===value && <Glyph name="check" size={16}/>}</span>
        <span className="vpr-group-option-title">{option.title}</span>
        {option.count!=null && fmt && <span className="vpr-group-count">{fmt(option.count)}</span>}
      </button>
    ))
  }

  return (
    <div className={`vpr-group-choice ${className}`} ref={root}>
      <button ref={trigger} type="button" className={`prac-pill vpr-group-filter ${triggerClassName}${open ? ' is-active' : ''}`}
        data-choice={selected?.id || undefined}
        aria-label={triggerTitle===label ? label : label+': '+(triggerTitle || '')}
        aria-haspopup="dialog" aria-expanded={open} aria-controls={open?id:undefined}
        onClick={event=>open ? close() : openChooser(searchable && event.detail!==0 &&
          !window.matchMedia('(pointer:coarse)').matches ? 'search':'option')}
        onKeyDown={event=>{
          if(!open && (event.key==='ArrowDown'||event.key==='ArrowUp')){
            event.preventDefault()
            openChooser(event.key==='ArrowUp'?'last':'option')
          }
        }}>
        {icon && <Glyph name={icon} size={16}/>}
        <span className="vpr-selected-group">{triggerTitle}</span><Glyph name="chevron" size={14}/>
      </button>
      {open && world && createPortal(
        <div ref={panel} id={id} className="vpr-group-popover" role="dialog" aria-label={label}
          data-side={position?.side} data-searchable={searchable}
          style={position ? {top:position.top,left:position.left,width:position.width,maxHeight:position.maxHeight}
            : {visibility:'hidden',width:`min(${preferWidth}px,calc(100vw - 20px))`}}
          onKeyDown={keys}>
          <div className="vpr-group-popover-toolbar" ref={toolbar}>
            {searchable ? <label className="vpr-group-search">
              <Glyph name="search" size={16}/>
              <input ref={input} type="search" aria-label={searchLabel} placeholder={searchLabel}
                value={query} onChange={event=>setQuery(event.target.value)}/>
            </label> : <strong className="vpr-group-caption">{label}</strong>}
            <button type="button" className="vpr-group-dismiss" ref={dismiss} onClick={()=>close(true)} aria-label={dismissLabel}>
              <svg viewBox="0 0 20 20" width="17" height="17" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="m5 5 10 10M15 5 5 15"/></svg>
            </button>
          </div>
          <div className="vpr-group-options" role="listbox" aria-label={label} ref={list}>
            {results.map(group=>group.label ?
              <div className="vpr-group-section" role="group" aria-label={group.label} key={group.label}>
                <div className="vpr-group-section-label" aria-hidden="true">{group.label}</div>
                {optionRows(group.items)}
              </div> : optionRows(group.items))}
          </div>
          {!filtered.length && <p ref={empty} className="vpr-group-empty" role="status">{noResults}</p>}
        </div>,world)}
    </div>
  )
}
