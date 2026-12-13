import { formatLessonId, resolveLocalized, socialUnits } from './catalog'
import { navigationLabel, unitLabels } from './navigationLabels'

const unitLabelsByLanguage = { en: 'Unit', ja: 'ユニット', ko: '단원', zh: '单元', ne: 'एकाइ' }

export default function SocialMap({ compact, socialLang, selectedUnit, onUnitChange, lessonRows }) {
  const unit = socialUnits.find(item => item.roman === selectedUnit) ?? socialUnits[0]
  const label = unitLabelsByLanguage[socialLang] ?? unitLabelsByLanguage.en
  const titleOf = item => resolveLocalized(item.localizedTitle, socialLang) || item.title
  const range = item => formatLessonId(item.lessonStart) + '–' + formatLessonId(item.lessonEnd)

  return (
    <section aria-label={titleOf(unit)}>
      <div className="rl-unit-bar">
        <label className="rl-picker rl-unit-picker">
          <span>{label} {unit.roman}</span>
          <strong>
            {compact ? navigationLabel(unitLabels[unit.roman], socialLang, titleOf(unit)) : titleOf(unit)}
            <i className="rl-vertical-chevron" aria-hidden="true" />
          </strong>
          <select value={unit.roman} onChange={e => onUnitChange(e.target.value)}>
            {socialUnits.map(u => (
              <option value={u.roman} key={u.roman}>{u.roman} · {titleOf(u)} ({range(u)})</option>
            ))}
          </select>
        </label>
        <span className="rl-unit-range">{range(unit)}</span>
      </div>
      <div id="rl-chapters">{lessonRows(unit.subunits.flatMap(group => group.lessons))}</div>
    </section>
  )
}
