import { GlyphSvg } from './social-fluency/components/Icons'
import './lesson-mode-switch.css'

export const lessonModeLabel = lang => ({
  en:'Lesson mode', ja:'学習モード', ne:'पाठको मोड', zh:'课程模式', ko:'학습 모드',
})[lang] || 'Lesson mode'

/** Shared Study/Practice navigation: links keep the exact lesson/deep-link URL. */
export default function LessonModeSwitch({ studyHref, practiceHref, mode, study, practice, label, className = '' }) {
  return (
    <nav className={`ip-mode-switch lesson-mode-switch${className ? ' ' + className : ''}`} aria-label={label}>
      <a href={studyHref} aria-current={mode === 'study' ? 'page' : undefined}>
        <GlyphSvg name="book" size={18} /><span>{study}</span>
      </a>
      <a href={practiceHref} aria-current={mode === 'practice' ? 'page' : undefined}>
        <GlyphSvg name="headphones" size={18} /><span>{practice}</span>
      </a>
    </nav>
  )
}
