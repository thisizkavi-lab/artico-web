import { useEffect, useRef, useState } from 'react'
import { foundationCopy, useFoundationLanguage } from './useFoundationLanguage'
import Glyph from './Glyph'
import {
  GUIDES, LETTERS, getLetterStrokes, getStartPosition, strokeLabelPosition,
} from './handwritingStrokes.js'
import './handwriting-animator.css'

const strings = {
  en: {
    title: 'Watch how to write',
    intro: 'Choose a letter. Watch the pen strokes, then try them on paper.',
    capital: 'Capital',
    small: 'Small',
    play: 'Play strokes',
    replay: 'Replay',
    choose: 'Choose a letter',
    print: 'Open printable worksheets',
    lines: 'The two middle guides are dotted. Watch where each stroke starts.',
    graphic: 'Stroke-order guide for',
  },
  ja: {
    title: '文字の書き方を見る',
    intro: '文字を選び、線を書く順番を見ましょう。そのあと紙で試してください。',
    capital: '大文字',
    small: '小文字',
    play: '書き順を見る',
    replay: 'もう一度見る',
    choose: '文字を選ぶ',
    print: '印刷用ワークシートを開く',
    lines: '真ん中の２本は点線です。書き始めの位置も見てください。',
    graphic: '書き順のガイド：',
  },
}

// Measure the real centreline, so the moving tip stays attached to the ink
// through curves and corners. Only the active path and tip change each frame.
function drawStrokes(svg) {
  const paths = [...svg.querySelectorAll('.hw-animator-stroke')]
  const labels = svg.querySelectorAll('.hw-animator-start')
  const tip = svg.querySelector('.hw-animator-tip')
  const lengths = paths.map(path => path.getTotalLength())
  let index = 0
  let started
  let frame

  function draw(now) {
    started ??= now
    const elapsed = now - started
    if (elapsed >= 0) {
      const length = lengths[index]
      const progress = Math.min(1, elapsed / Math.max(210, length * 11))
      const path = paths[index]
      const point = path.getPointAtLength(length * progress)
      path.style.strokeDashoffset = 1 - progress
      path.style.visibility = 'visible'
      labels[index].classList.toggle('is-drawing', progress < 1)
      tip.setAttribute('transform', `translate(${point.x} ${point.y})`)
      tip.style.visibility = progress < 1 ? 'visible' : 'hidden'
      if (progress === 1) {
        index += 1
        if (index === paths.length) return
        started = now + 210 // lift the pen before the next stroke
      }
    }
    frame = requestAnimationFrame(draw)
  }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    frame = requestAnimationFrame(draw)
  }
  return () => {
    cancelAnimationFrame(frame)
    labels.forEach(label => label.classList.remove('is-drawing'))
  }
}

export default function HandwritingAnimator() {
  const { language, t } = useFoundationLanguage()
  const l = foundationCopy(strings, language, t)
  const [letter, setLetter] = useState('A')
  const [form, setForm] = useState('capital')
  const [playRun, setPlayRun] = useState(0)
  const strokes = getLetterStrokes(letter, form)
  const displayLetter = form === 'small' ? letter.toLowerCase() : letter
  const chooseLetter = value => { setLetter(value); setPlayRun(0) }
  const chooseForm = value => { setForm(value); setPlayRun(0) }
  const svg = useRef(null)
  useEffect(() => {
    if (playRun > 0) return drawStrokes(svg.current)
  }, [playRun, displayLetter])

  return (
    <div className="hw-animator" aria-label={l.title}>
      <div className="hw-animator-heading">
        <div>
          <h3>{l.title}</h3>
          <p>{l.intro}</p>
        </div>
        <div className="hw-animator-forms" role="group" aria-label={l.choose}>
          {[
            { id: 'capital', label: l.capital },
            { id: 'small', label: l.small },
          ].map(item => (
            <button type="button" key={item.id} aria-pressed={form === item.id}
              onClick={() => chooseForm(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hw-animator-stage">
        <svg ref={svg} viewBox="0 -6 160 174" role="img"
          aria-label={`${l.graphic} ${displayLetter}`} className="hw-animator-svg">
          {GUIDES.map((y, index) =>
            <line key={y} x1="12" x2="148" y1={y} y2={y}
              className={index === 0 || index === 3
                ? 'hw-animator-guide-outer'
                : 'hw-animator-guide-middle'}/>
          )}
          {strokes.map((d, index) =>
            <path key={`ghost-${index}`} d={d} className="hw-animator-ghost" />
          )}
          {playRun > 0 && (
            <g key={playRun}>
              {strokes.map((d, index) =>
                <path key={index} d={d} pathLength={1} className="hw-animator-stroke"/>
              )}
            </g>
          )}
          {strokes.map((d, index) => {
            const [x, y] = getStartPosition(d)
            const [cx, cy] = strokeLabelPosition(displayLetter, index, x, y)
            return <g key={index} className="hw-animator-start">
              <line x1={cx} y1={cy} x2={x} y2={y}/>
              <circle className="hw-animator-origin" cx={x} cy={y} r="1.9"/>
              <circle className="hw-animator-order" cx={cx} cy={cy} r="5.75"/>
              <text x={cx} y={cy + 2.45} textAnchor="middle">{index + 1}</text>
            </g>
          })}
          {playRun > 0 && <g key={`tip-${playRun}`} className="hw-animator-tip">
            <circle r="6" fill="#285bcc" fillOpacity=".16"/>
            <circle r="2.5" fill="#285bcc" stroke="white" strokeWidth="1"/>
          </g>}
        </svg>
      </div>
      <div className="hw-animator-actions">
        <button type="button" className="ip-primary" onClick={() => setPlayRun(value => value + 1)}>
          <Glyph name="play" size={18}/>
          {playRun ? l.replay : l.play}
        </button>
        <p>{l.lines}</p>
      </div>

      <div className="hw-animator-select">
        <p className="ip-kicker">{l.choose}</p>
        <div className="hw-animator-letters" role="group" aria-label={l.choose}>
          {LETTERS.map(value =>
            <button key={value} type="button" aria-pressed={letter === value}
              onClick={() => chooseLetter(value)}>
              {form === 'small' ? value.toLowerCase() : value}
            </button>
          )}
        </div>
      </div>
      <a className="hw-animator-print" href="#/foundation/write/practice">
        {l.print} <Glyph name="arrow" size={16}/>
      </a>
    </div>
  )
}
