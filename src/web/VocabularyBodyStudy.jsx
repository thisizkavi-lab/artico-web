import { useEffect, useId, useMemo, useRef, useState } from 'react'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import { useLanguage } from './Language'
import { vocabularyStudyGloss } from './vocabularyStudyLocale'
import useAtlasCamera from './useAtlasCamera'
import VocabularyBodyFigure, { BodyPalette, BODY_HEIGHT, BODY_WIDTH } from './VocabularyBodyFigure'
import { atlasCopy, availableBodyTerms, bodyAreas, bodyCloseUps, bodyCloseTags, bodyGroups, displayBodyTerm } from './vocabularyBodyAtlas'
import './vocabulary-body-atlas.css'

const anatomyAreas = [...bodyAreas, ...bodyCloseUps]
const overviewTags = {
  head: [179, 68], shoulder: [457, 185], chest: [158, 227],
  hand: [142, 414], leg: [179, 480], knee: [455, 516], foot: [145, 696],
}
const mapDimensions = { width: BODY_WIDTH, height: BODY_HEIGHT }
const labelKind = { zoomin:'increase', zoomout:'decrease', reset:'reset', touch:'touch', forward:'arrow' }
function MapIcon({ name }) {
  const paths = {
    increase:'M6 12h12m-6-6v12', decrease:'M6 12h12',
    reset:'M5 10a7 7 0 1 1 0 4M5 6v4h4',
    touch:'M12 3v18m-9-9h18M9 6l3-3 3 3m-6 12 3 3 3-3M6 9l-3 3 3 3m12-6 3 3-3 3',
    arrow:'M6 12h12m-5-5 5 5-5 5',
  }
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none"
    stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[labelKind[name]]} />
  </svg>
}

function mapPoint(item, area) {
  return item.close?.[0] === area ? item.close.slice(1) : [item.x,item.y]
}
function inArea(terms, area) {
  if (area === 'overview') return bodyAreas[0].markers.map(id => terms.find(word => word.id === id)).filter(Boolean)
  if (bodyCloseUps.some(row => row.id === area)) return terms.filter(term => term.close?.[0] === area)
  return terms.filter(term => term.zone === area || (area === 'upper' && term.id === 'wrist'))
}
const areaDefault = index => bodyGroups[index] || 'overview'
const plateKind = area => ['eye','mouth','hand','foot'].includes(area) ? area : 'body'

function ReaderWord({ item, japanese, lang, labels, detailId, onCloser }) {
  const display = item && displayBodyTerm(item)
  const gloss = item && vocabularyStudyGloss(item.word,14,lang)
  return <div className="vba-detail" id={detailId}>
    {item ? <>
      <div className="vba-word-header">
        <div className="vba-word-copy" aria-live="polite" aria-atomic="true">
          <h4 lang="en">{display}</h4>
          {gloss && <span lang={lang}>{gloss}</span>}
        </div>
        <RecordedVocabularyButton text={item.word} topic={14} japanese={japanese} className="vba-audio" />
      </div>
      <p lang={japanese ? 'ja' : 'en'}>{japanese ? item.ja : item.note}</p>
      {item.sourceNote && <p className="vba-source" lang="en">{item.sourceNote}</p>}
      {onCloser && <button type="button" className="vba-closer" onClick={onCloser}>{labels.seeCloser}<MapIcon name="forward"/></button>}
    </> : <p className="vba-empty">{labels.select}</p>}
  </div>
}

function BodyAtlas({ groups, groupIndex = -1, japanese = false }) {
  const { activeLanguage } = useLanguage()
  const labels = useMemo(() => atlasCopy(activeLanguage), [activeLanguage])
  const [areaId, setArea] = useState(() => areaDefault(groupIndex))
  const [current, setCurrent] = useState('leg')
  const frame = useRef(0)
  const slug = useId().replace(/[^a-z0-9]+/gi,'')
  const detailId = 'vba-detail-' + slug, helpId = 'vba-help-' + slug
  const prefix = 'vba-plate-' + slug
  const { mapped, extra } = useMemo(() => availableBodyTerms(groups), [groups])
  const byId = useMemo(() => new Map(mapped.map(term => [term.id, term])),[mapped])
  const area = anatomyAreas.find(row => row.id === areaId) || bodyAreas[0]
  const selected = byId.get(current)
  const rig = useAtlasCamera({
    ...mapDimensions, anchor:null,
    dismiss: () => {},
    select(id) {
      if (id && byId.has(id)) setCurrent(id)
      else goArea('overview','leg')
    },
  })
  const rigLatest = useRef(rig)
  rigLatest.current = rig

  function advanceCamera(target) {
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => rigLatest.current.focus(target?.bounds ? target : null))
  }
  function goArea(id, pending) {
    const target = anatomyAreas.find(row => row.id === id)
    if (!target) return
    setArea(id)
    setCurrent(pending || (inArea(mapped,id)[0]?.id ?? null))
    advanceCamera(target)
  }
  useEffect(() => {
    const next = areaDefault(groupIndex)
    goArea(next,next==='overview'?'leg':undefined)
    return () => cancelAnimationFrame(frame.current)
    // The external filter tells the independently navigable atlas where to start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  },[groupIndex,mapped])
  function chooseTerm(item) {
    if (areaId === 'overview' && !area.markers.includes(item.id)) goArea(item.zone,item.id)
    else if (areaId === 'head' && item.close) goArea(item.close[0],item.id)
    else if (areaId === 'lower' && item.id === 'toe') goArea('foot',item.id)
    else setCurrent(item.id)
  }

  const onPlate = inArea(mapped,areaId)
  const shown = areaId === 'overview' ? onPlate : (areaId==='upper'
    ? [...onPlate,...mapped.filter(word => word.zone==='hand' && word.id!=='wrist')] : onPlate)
  const markers = [...new Set([...area.markers,...Object.keys(bodyCloseTags[areaId]||{}), ...(selected ? [selected.id] : [])])]
    .map(id => byId.get(id)).filter(item => item && (areaId === 'overview' || inArea(mapped,areaId).some(word => word.id===item.id)))
  const tagPositions=areaId==='overview'?overviewTags:(bodyCloseTags[areaId]||{})
  const currentHasDetail = selected?.close && selected.close[0] !== areaId
  const alt = areaId === 'overview' ? labels.overview : labels[areaId]
  const pickPin = (item, event) => {
    if (!['Enter',' '].includes(event.key)) return
    event.preventDefault()
    event.stopPropagation()
    setCurrent(item.id)
  }
  const renderMarker = item => {
    const [x,y] = mapPoint(item,areaId)
    const active = selected?.id===item.id
    const pin = areaId==='overview' ? overviewTags[item.id] : bodyCloseTags[areaId]?.[item.id]
    const isClose=Boolean(bodyCloseTags[areaId]&&pin)
    const [px,py] = pin || [x,y]
    const name = displayBodyTerm(item)
    return <g key={item.id} className="vba-hot" role="button" tabIndex={0}
      aria-label={name} aria-pressed={active} aria-controls={detailId} lang="en"
      data-atlas-feature={item.id} data-close-tag={isClose||undefined} data-atlas-point={x+','+y} data-body-map-term={item.word}
      style={{'--vba-marker-x':px+'px','--vba-marker-y':py+'px'}} onKeyDown={event => pickPin(item,event)}>
      <circle r={isClose ? 52 : pin ? 26 : 20} className="vba-hit"/>
      {pin ? <>
        <circle r="6" className="vba-pin"/>
        <text y="-12" textAnchor={px < x ? 'end' : 'start'} x={px < x ? -1 : 1} className="vba-marker-text">{name}</text>
      </> : <circle r={active ? 7 : 4.5} className="vba-pin" />}
    </g>
  }

  if (!mapped.length) return null
  return <section className="vba-atlas" ref={rig.root} data-body-plate={areaId}
    data-body-word-count={mapped.length} aria-labelledby={prefix+'-title'}>
    <header className="vba-heading">
      <div>
        <h3 id={prefix+'-title'}>{labels.title}</h3>
        <p>{labels.description}</p>
      </div>
    </header>
    <div className="vba-areas" role="group" aria-label={labels.turn}>
      {bodyAreas.map(section => <button key={section.id} type="button" aria-pressed={area.id === section.id}
        data-body-region={section.id} onClick={() => goArea(section.id,section.id==='overview'?'leg':undefined)}>{labels[section.id]}</button>)}
    </div>
    <div className="vba-layout">
      <div className="vba-stage">
        <div className="vba-tools" role="group" aria-label={labels.title}>
          <div className="vba-adjust">
            <button type="button" title={labels.enlarge} aria-label={labels.enlarge} data-body-zoom="in" onClick={() => rig.zoomBy(1.4)}><MapIcon name="zoomin"/></button>
            <span className="vba-multiple" aria-hidden="true">{Number(rig.zoom.toFixed(1))}×</span>
            <button type="button" title={labels.shrink} aria-label={labels.shrink} data-body-zoom="out" disabled={rig.zoom <= 1.01} onClick={() => rig.zoomBy(1/1.4)}><MapIcon name="zoomout"/></button>
            <button type="button" title={labels.reset} aria-label={labels.reset} onClick={() => advanceCamera(area)} data-body-reset><MapIcon name="reset"/></button>
          </div>
          <button className="vba-touch" type="button" aria-pressed={rig.touchMode} onClick={() => rig.setTouchMode(!rig.touchMode)}>
            <MapIcon name="touch"/>{rig.touchMode ? labels.done : labels.move}
          </button>
        </div>
        <div className="vba-diagram">
          <svg className="vba-map" viewBox={'0 0 '+BODY_WIDTH+' '+BODY_HEIGHT} ref={rig.map} role="region"
            tabIndex={0} aria-label={alt} aria-describedby={helpId} data-touch-pan={rig.touchMode ? 'yes' : undefined}
            {...rig.handlers}>
            <BodyPalette prefix={prefix}/>
            <defs>
              <pattern id={prefix+'-grid'} width="38" height="38" patternUnits="userSpaceOnUse">
                <circle cx="19" cy="19" r="1.1" className="vba-grid-dot" />
              </pattern>
            </defs>
            <rect width={BODY_WIDTH} height={BODY_HEIGHT} fill={'url(#'+prefix+'-grid)'} aria-hidden="true"/>
            <g className="vba-canvas" aria-hidden="true">
              <VocabularyBodyFigure prefix={prefix} plate={plateKind(areaId)}/>
              {markers.filter(term => tagPositions[term.id]).map(term => {
                const [x,y] = mapPoint(term,areaId), [end,ey] = tagPositions[term.id]
                return <g key={term.id} className={'vba-leader'+(term.id===current?' is-picked':'')}>
                  <path d={'M'+x+' '+y+' L'+(x+(end-x)*.4)+' '+ey+' H'+end}/>
                  <circle cx={x} cy={y} r="3.4" />
                </g>
              })}
            </g>
            <g className="vba-spots" role="group" aria-label={labels.meanings}>{markers.map(renderMarker)}</g>
          </svg>
        </div>
        <p className="vba-help" id={helpId}>{labels.help}</p>
      </div>
      <div className="vba-guide">
        <ReaderWord detailId={detailId} item={selected} japanese={japanese} lang={activeLanguage} labels={labels}
          onCloser={currentHasDetail ? () => goArea(selected.close[0],selected.id) : null}/>
        <section className="vba-key" aria-label={labels.meanings}>
          <h4>{labels.meanings}</h4>
          <div className="vba-index-terms">
            {shown.map(item => <button type="button" key={item.id} data-body-index-term={item.word}
              aria-pressed={current===item.id} aria-controls={detailId} onClick={() => chooseTerm(item)}>
              <span lang="en">{displayBodyTerm(item)}</span>
            </button>)}
          </div>
        </section>
        <div className="vba-closeups" role="group" aria-label={labels.closeups}>
          {bodyCloseUps.map(detail => <button key={detail.id} type="button" data-body-region={detail.id}
            aria-pressed={areaId===detail.id} onClick={() => goArea(detail.id)}>{labels[detail.id]}<MapIcon name="forward"/></button>)}
        </div>
        {extra.length > 0 && <section className="vba-extra" aria-label={labels.readMore}>
          <h4>{labels.readMore}</h4>
          <ul>{extra.map(([word,note]) => {
            const gloss = vocabularyStudyGloss(word,14,activeLanguage)
            return <li key={word} data-unmapped-body-term={word}>
              <span><strong lang="en">{word}</strong>{gloss && <span lang={activeLanguage}>{gloss}</span>}{note && <small lang="en">{note}</small>}</span>
              <RecordedVocabularyButton text={word} topic={14} japanese={japanese}/>
            </li>
          })}</ul>
        </section>}
      </div>
    </div>
  </section>
}

const categories = ['gestures','functions','symptoms']
function MotionExplorer({ groups, groupIndex, japanese, renderVisual }) {
  const { activeLanguage } = useLanguage()
  const labels = useMemo(() => atlasCopy(activeLanguage),[activeLanguage])
  const [choice,setChoice] = useState(3)
  const [picked,setPicked] = useState(null)
  const index = groupIndex >= 3 ? groupIndex : choice
  const items = groups[index]?.items || []
  const entry = items.find(([word]) => word === picked) || items[0]
  const term = entry?.[0]
  const uid = useId()
  if (!entry) return null
  const translation = vocabularyStudyGloss(term,14,activeLanguage)
  return <section className="vba-actions" aria-labelledby={uid+'-title'} data-body-motion-group={index}
    data-body-motion-count={groups.slice(3).reduce((sum,group) => sum + group.items.length,0)}>
    <header className="vba-actions-heading">
      <h4 id={uid+'-title'}>{labels.motionTitle}</h4>
      <p>{labels.motionHelp}</p>
    </header>
    {groupIndex < 0 && <div className="vba-actions-tabs" role="group" aria-label={labels.motionTitle}>
      {categories.map((key,i) => <button type="button" key={key} aria-pressed={index===i+3}
        onClick={() => {setChoice(i+3);setPicked(null)}}>{labels[key]}</button>)}
    </div>}
    <div className="vba-action-layout">
      <div className="vba-motion-wrap" id={uid+'-motion'}>
        <div className="vba-motion-stage" data-body-active-motion={term}>
          <span className="vlt-visual" key={term}>{renderVisual?.(entry)}</span>
        </div>
        <div className="vba-detail">
          <div className="vba-word-header">
            <div className="vba-word-copy" aria-live="polite" aria-atomic="true">
              <h4 lang="en">{term.replace(/ \((?:gesture|action)\)$/,'')}</h4>
              {translation && <span lang={activeLanguage}>{translation}</span>}
            </div>
            <RecordedVocabularyButton key={term} text={term} topic={14} japanese={japanese} className="vba-audio"/>
          </div>
          {entry[1] && <p lang="en">{entry[1]}</p>}
        </div>
      </div>
      <ul className="vba-action-list">
        {items.map(([word]) => <li key={word}><button type="button" aria-controls={uid+'-motion'} aria-pressed={word===term}
          onClick={() => setPicked(word)} data-body-motion-term={word} lang="en">{word.replace(/ \((?:gesture|action)\)$/,'')}</button></li>)}
      </ul>
    </div>
  </section>
}

export default function VocabularyBodyStudy({ groups, groupIndex = -1, japanese = false, renderVisual }) {
  return <>
    {groupIndex < 3 && <BodyAtlas groups={groups} groupIndex={groupIndex} japanese={japanese} />}
    {(groupIndex < 0 || groupIndex >= 3) && <MotionExplorer groups={groups} groupIndex={groupIndex}
      japanese={japanese} renderVisual={renderVisual}/>}
  </>
}
