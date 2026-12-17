import { useId, useState } from 'react'
import { OhToneSwitchArt } from './OhBookVisuals'

const scenes = [
  { name: 'goodNews', setup: 'They found us a table.', clue: 'warmCue', meaning: 'warmMeaning' },
  { name: 'badNews', setup: 'They gave our table away.', clue: 'dryCue', meaning: 'dryMeaning' },
]

export function ToneScene({ label }) {
  const [current, setCurrent] = useState(0)
  const [animated, setAnimated] = useState(false)
  const scene = scenes[current]
  const title = useId()
  const example = useId()

  return (
    <section className="ohb-tone-demo" data-scene={current ? 'setback' : 'good-news'} aria-labelledby={title}>
      <header>
        <h2 id={title}>{label('sameWords')}</h2>
        <div role="group" className="ohb-tone-choices" aria-label={label('chooseScene')}>
          {scenes.map(({ name }, index) => (
            <button type="button" key={name} aria-pressed={index === current} aria-controls={example}
              onClick={() => {
                if (index === current) return
                setCurrent(index)
                setAnimated(true)
              }}>{label(name)}</button>
          ))}
        </div>
      </header>
      <div className="ohb-tone-stage">
        <OhToneSwitchArt key={current} setback={current === 1} animated={animated} />
        <div className="ohb-tone-lines" lang="en" id={example}>
          <p>{scene.setup}</p>
          <strong>Great.</strong>
        </div>
      </div>
      <div className="ohb-tone-caption" aria-live="polite" aria-atomic="true">
        <span className="ohb-tone-clue">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M1 8h2l1.5-3L7 11l2-7 2 7 1.5-3H15" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {label(scene.clue)}
        </span>
        <p>{label(scene.meaning)}</p>
      </div>
    </section>
  )
}

export function jumpToGuide(id) {
  const target = document.getElementById(id)
  if (!target) return
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: 'start' })
}
