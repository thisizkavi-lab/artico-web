import { ApplicationCourseHeader, CourseLinks } from './ApplicationCourseHeader'
import { useLanguage } from './Language'
import { ieltsPath } from './ieltsNavigation'

export default function EnglishTestsDirectory() {
  const { t } = useLanguage()
  return (
    <div className="ac-home ac-tests">
      <ApplicationCourseHeader trackId="tests" />
      <CourseLinks title={t('Choose your exam')} items={[
        { href: '#' + ieltsPath('home', 'study'), title: 'IELTS',
          description: t('Prepare for listening, reading, writing, and speaking in Academic or General Training.') },
        { href: '#/application/tests/toeic/home', title: 'TOEIC Listening & Reading',
          description: t('Practise listening and reading in workplace situations across the seven test parts.') },
      ]} />
    </div>
  )
}
