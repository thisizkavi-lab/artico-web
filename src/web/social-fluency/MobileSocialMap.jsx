import { formatLessonId, resolveLocalized } from './catalog'
import { chapterLabels, navigationLabel, topicLabels, unitLabels } from './navigationLabels'
import './mobile-map.css'

function topicKey(unit, topic) {
  return `${unit.roman}.${topic.letter}`
}

function LessonRows({ lessons, language, currentLesson }) {
  return (
    <ul className="rl-phone-lessons">
      {lessons.map((lesson) => {
        const fullTitle = resolveLocalized(lesson.localizedTitle, language) || lesson.title
        const current = lesson.lessonNumber === currentLesson
        return (
          <li key={lesson.id}>
            <a href={`#/lesson/${lesson.id}/study`} title={fullTitle}
              aria-current={current ? 'location' : undefined}>
              <span className="rl-phone-ordinal">{lesson.id}</span>
              <span>{navigationLabel(chapterLabels[lesson.lessonNumber], language, fullTitle)}</span>
              <span className="rl-phone-row-arrow" aria-hidden="true">›</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export default function MobileSocialMap({
  language, units, searching, selectedUnit, selectedTopic, currentLesson, vocabularyMatches, onUnitChange, onTopicChange,
}) {
  const japanese = language === 'ja'
  const unitName = (unit) => navigationLabel(unitLabels[unit.roman], language,
    resolveLocalized(unit.localizedTitle, language) || unit.title)
  const topicName = (unit, topic) => navigationLabel(topicLabels[topicKey(unit, topic)], language,
    resolveLocalized(topic.localizedTitle, language) || topic.title)

  if (searching) {
    return (
      <div className="rl-phone-results">
        {units.map((unit) => (
          <section key={unit.roman} className="rl-phone-unit" data-unit={unit.roman}>
            <h2 className="rl-phone-unit-heading">
              <span className="rl-phone-unit-number">{unit.roman}</span>
              {unitName(unit)}
            </h2>
            {unit.subunits.map((topic) => (
              <section key={topic.letter} className="rl-phone-result-topic">
                <h3>{topic.letter} · {topicName(unit, topic)}</h3>
                <LessonRows lessons={topic.lessons} language={language} currentLesson={currentLesson} />
              </section>
            ))}
          </section>
        ))}
        {!units.length && !vocabularyMatches && <p className="rl-vertical-empty" role="status">
          {japanese ? '該当するチャプターがありません。' : 'No chapters match. Try a shorter search.'}
        </p>}
      </div>
    )
  }

  const unit = units.find(({ roman }) => roman === selectedUnit) ?? units[0]
  const topic = unit.subunits.find((candidate) => topicKey(unit, candidate) === selectedTopic) ?? unit.subunits[0]

  return (
    <div className="rl-phone-map">
      <div className="rl-phone-units" role="group" aria-label={japanese ? 'ユニット' : 'Units'}>
        {units.map((candidate) => (
          <button type="button" key={candidate.roman} data-unit={candidate.roman}
            aria-label={`${japanese ? 'ユニット' : 'Unit'} ${candidate.roman} · ${unitName(candidate)}`}
            aria-pressed={unit.roman === candidate.roman} aria-controls="rl-phone-active-unit"
            onClick={() => {
              if (unit !== candidate) onUnitChange(candidate)
            }}>
            {candidate.roman}
          </button>
        ))}
      </div>
      <section className="rl-phone-unit" data-unit={unit.roman} id="rl-phone-active-unit"
        aria-labelledby="rl-phone-active-unit-title">
        <h2 className="rl-phone-unit-heading" id="rl-phone-active-unit-title"
          title={resolveLocalized(unit.localizedTitle, language) || unit.title}>
          <span className="rl-phone-unit-number">{japanese ? 'ユニット' : 'Unit'} {unit.roman}</span>
          <span>{unitName(unit)}</span>
          <span className="rl-phone-unit-range">{formatLessonId(unit.lessonStart)}–{formatLessonId(unit.lessonEnd)}</span>
        </h2>
        <label className="rl-phone-topic">
          <span>{japanese ? 'トピック' : 'Topic'}</span>
          <select value={topicKey(unit, topic)} onChange={(event) => onTopicChange(event.target.value)}>
            {unit.subunits.map((candidate) => (
              <option key={candidate.letter} value={topicKey(unit, candidate)}>
                {candidate.letter} · {topicName(unit, candidate)}
              </option>
            ))}
          </select>
          <span className="rl-vertical-chevron" aria-hidden="true" />
        </label>
        <LessonRows lessons={topic.lessons} language={language} currentLesson={currentLesson} />
      </section>
    </div>
  )
}
