import { createElement } from 'react'
import { vocabularyTopicStamps } from './vocabularyTopicStamps'

export default function VocabularyTopicStamp({ number }) {
  const art = vocabularyTopicStamps[number]
  if (!art) return null
  return (
    <span className="vl-lesson-icon vl-topic-stamp" aria-hidden="true" data-stamp={art.name} data-tone={art.tone}>
      <svg viewBox="0 0 48 48" focusable="false" aria-hidden="true" fill="none"
        stroke="#263643" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {art.shapes.map(([tag, attributes], index) => createElement(tag, { key: index, ...attributes }))}
      </svg>
    </span>
  )
}
