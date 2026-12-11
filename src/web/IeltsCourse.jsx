import EnglishTestsDirectory from './EnglishTestsDirectory'
import IeltsCourseV2 from './ielts/index.jsx'

export default function IeltsCourse({ route }) {
  if (route.exam !== 'ielts') return <EnglishTestsDirectory />

  return (
    <div className="aw-page" lang="en" style={{ padding: 0, maxWidth: 'none' }}>
      <IeltsCourseV2 route={route} />
    </div>
  )
}
