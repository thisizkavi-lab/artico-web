import { resolveLocalized, socialUnits } from './catalog'
import { navigationLabel, topicLabels, unitLabels } from './navigationLabels'

const pickerNames = {
  en: ['Unit', 'Topic'],
  ja: ['ユニット', 'トピック'],
  ko: ['단원', '주제'],
  zh: ['单元', '主题'],
  ne: ['एकाइ', 'विषय'],
}

export default function SocialMap({ compact, socialLang, selectedUnit, selectedTopic, onUnitChange, onTopicChange, lessonRows }) {
  const [unitLabel, topicLabel] = pickerNames[socialLang] ?? pickerNames.en
  const titleOf = (item) => resolveLocalized(item.localizedTitle, socialLang) || item.title
  const unit = socialUnits.find(item => item.roman === selectedUnit) ?? socialUnits[0]
  const topic = unit.subunits.find(item => unit.roman + '.' + item.letter === selectedTopic) ?? unit.subunits[0]

  return (
    <div className="rl-catalog">
      <label className="rl-picker rl-unit-picker">
        <span>{unitLabel} {unit.roman}</span>
        <strong>{compact ? navigationLabel(unitLabels[unit.roman], socialLang, titleOf(unit)) : titleOf(unit)}<i className="rl-vertical-chevron" aria-hidden="true" /></strong>
        <select value={unit.roman} onChange={e => onUnitChange(socialUnits.find(u => u.roman === e.target.value))}>
          {socialUnits.map(u => <option value={u.roman} key={u.roman}>{u.roman} · {titleOf(u)}</option>)}
        </select>
      </label>
      <div className="rl-topic-list" role="group" aria-label={titleOf(unit)}>
        {unit.subunits.map(item => {
          const key = unit.roman + '.' + item.letter
          return (
            <button type="button" key={key} onClick={() => onTopicChange(key)}
              aria-pressed={selectedTopic === key} aria-controls="rl-chapters" title={titleOf(item)}>
              <span>{item.letter}</span>
              {navigationLabel(topicLabels[key], socialLang, titleOf(item))}
            </button>
          )
        })}
      </div>
      <label className="rl-picker rl-topic-picker">
        <span>{topicLabel} {topic.letter}</span>
        <strong>{compact ? navigationLabel(topicLabels[selectedTopic], socialLang, titleOf(topic)) : titleOf(topic)}<i className="rl-vertical-chevron" aria-hidden="true" /></strong>
        <select value={selectedTopic} onChange={e => onTopicChange(e.target.value)}>
          {unit.subunits.map(item => (
            <option value={unit.roman + '.' + item.letter} key={item.letter}>
              {item.letter} · {titleOf(item)}
            </option>
          ))}
        </select>
      </label>
      <section id="rl-chapters" aria-label={titleOf(topic)}>{lessonRows(topic)}</section>
    </div>
  )
}
