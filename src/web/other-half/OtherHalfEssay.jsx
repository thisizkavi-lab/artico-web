import { Fragment, useEffect } from 'react'
import { useLanguage } from '../Language'
import { otherHalfEssay } from './otherHalfEssayText'
import './other-half-essay.css'

function EssayParagraph({ text }) {
  return (
    <p>{
      text.split(/\[\[([^\]]+)\]\]/g).map((segment, i) => i % 2
        ? <q key={i} lang="en">{segment}</q>
        : <Fragment key={i}>{segment}</Fragment>)
    }</p>
  )
}

const formerly = {
  '01': 'opening',
  '02': 'tone-and-uncertainty',
  '03': 'meaning-in-context',
  '04': 'meaning-in-context',
  '05': 'tone-and-uncertainty',
  '06': 'tone-and-uncertainty',
}

export default function OtherHalfEssay({ route }) {
  const { activeLanguage } = useLanguage()
  const lang = otherHalfEssay[activeLanguage] ? activeLanguage : 'en'
  const text = otherHalfEssay[lang]
  const oldLocation = formerly[route?.pathLesson]
  useEffect(() => {
    if (!oldLocation || oldLocation === 'opening') return
    const frame = requestAnimationFrame(() => {
      document.getElementById(oldLocation)?.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
    return () => cancelAnimationFrame(frame)
  }, [oldLocation])

  return (
    <article className="oh-essay" lang={lang} aria-labelledby="oh-essay-title">
      <header id="opening">
        <h1 id="oh-essay-title">{text.title}</h1>
      </header>
      {text.opening.map((paragraph, i) => <EssayParagraph text={paragraph} key={i} />)}
      <section id="meaning-in-context">
        <h2>{text.context}</h2>
        {text.meaning.map((paragraph, i) => <EssayParagraph text={paragraph} key={i} />)}
      </section>
      <section id="tone-and-uncertainty">
        <h2>{text.uncertainty}</h2>
        {text.nuance.map((paragraph, i) => <EssayParagraph text={paragraph} key={i} />)}
      </section>
    </article>
  )
}

